import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createUpstashPokeStore,
  handlePokesGet,
  handlePokesPost,
  isSameOriginRequest,
  methodNotAllowedResponse,
  parsePokePostBody,
  RECEIPT_PREFIX,
  RECEIPT_TTL_SECONDS,
  REQUEST_KEY_PATTERN,
  resolveUpstashConfig,
  TOTAL_KEY,
} from './pokes.ts';
import {
  changedDigitFlags,
  createRequestKey,
  formatPokeCount,
  formatPokeLabel,
  isReceiptExpired,
  RECEIPT_TTL_MS,
} from './pokeUi.ts';

// Simulates Upstash Redis REST endpoints atomically for isolated testing.
function createFakeUpstashFetch() {
  const data = new Map<string, string>();
  const expiries = new Map<string, number>();
  const recordedBodies: unknown[] = [];
  let nowMs = 1_700_000_000_000;
  let failure: {
    status?: number;
    retryAfter?: string;
    throw?: boolean;
  } | null = null;
  let invalidJson = false;

  const isExpired = (key: string) => {
    const exp = expiries.get(key);
    if (exp !== undefined && nowMs >= exp) {
      data.delete(key);
      expiries.delete(key);
      return true;
    }
    return false;
  };

  const get = (key: string) => {
    isExpired(key);
    return data.get(key) ?? null;
  };

  const fetchImpl = async (
    _input: string | URL | Request,
    init?: RequestInit,
  ) => {
    const body = JSON.parse(String(init?.body ?? 'null'));
    recordedBodies.push(body);

    if (failure?.throw) {
      throw new Error('network outage');
    }
    if (failure) {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (failure.retryAfter) headers['Retry-After'] = failure.retryAfter;
      return new Response(JSON.stringify({ error: 'failed' }), {
        status: failure.status ?? 503,
        headers,
      });
    }
    if (invalidJson) {
      return new Response('not-json', { status: 200 });
    }

    const url = String(_input);
    if (url.endsWith('/pipeline')) {
      const commands = body as string[][];
      const results = commands.map((cmd) => {
        if (cmd[0] === 'SET' && cmd[3] === 'NX') {
          if (get(cmd[1]!) === null) {
            data.set(cmd[1]!, cmd[2]!);
            return { result: 'OK' };
          }
          return { result: null };
        }
        if (cmd[0] === 'GET') {
          return { result: get(cmd[1]!) };
        }
        return { error: 'unsupported command' };
      });
      return new Response(JSON.stringify(results), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const evalCmd = body as string[];
    if (evalCmd[0] === 'EVAL') {
      const receiptKey = evalCmd[3]!;
      const totalKey = evalCmd[4]!;
      const ttl = Number(evalCmd[5]!);
      const existing = get(receiptKey);
      if (existing !== null) {
        return new Response(JSON.stringify({ result: [Number(existing), 0] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      const next = Number(get(totalKey) ?? '0') + 1;
      data.set(totalKey, String(next));
      data.set(receiptKey, String(next));
      expiries.set(receiptKey, nowMs + ttl * 1000);
      return new Response(JSON.stringify({ result: [next, 1] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'unexpected' }), {
      status: 400,
    });
  };

  return {
    fetchImpl: fetchImpl as typeof fetch,
    data,
    expiries,
    recordedBodies,
    advanceSeconds(seconds: number) {
      nowMs += seconds * 1000;
    },
    setFailure(next: typeof failure) {
      failure = next;
    },
    setInvalidJson(next: boolean) {
      invalidJson = next;
    },
  };
}

const origin = 'https://www.nikkocausapin.dev';
const apiUrl = `${origin}/api/pokes/`;

const intent = 'MYP2-50 visitor poke counter API';

test(`${intent}: rejects cross-origin and missing-origin POSTs`, () => {
  assert.equal(
    isSameOriginRequest(new Request(apiUrl, { method: 'GET' }), {
      requireOrigin: false,
    }),
    true,
  );
  assert.equal(
    isSameOriginRequest(
      new Request(apiUrl, {
        method: 'GET',
        headers: { 'sec-fetch-site': 'cross-site' },
      }),
      { requireOrigin: false },
    ),
    false,
  );
  assert.equal(
    isSameOriginRequest(new Request(apiUrl, { method: 'POST' }), {
      requireOrigin: true,
    }),
    false,
  );
  assert.equal(
    isSameOriginRequest(
      new Request(apiUrl, {
        method: 'POST',
        headers: { Origin: 'https://evil.example' },
      }),
      { requireOrigin: true },
    ),
    false,
  );
  assert.equal(
    isSameOriginRequest(
      new Request(apiUrl, {
        method: 'POST',
        headers: { Origin: origin, 'sec-fetch-site': 'same-origin' },
      }),
      { requireOrigin: true },
    ),
    true,
  );
});

test(`${intent}: validates strict POST body with only requestKey`, () => {
  const validKey = createRequestKey();
  assert.match(validKey, REQUEST_KEY_PATTERN);
  assert.deepEqual(
    parsePokePostBody(JSON.stringify({ requestKey: validKey })),
    {
      ok: true,
      requestKey: validKey,
    },
  );

  for (const bad of [
    '',
    'not-json',
    '[]',
    'null',
    JSON.stringify({}),
    JSON.stringify({ requestKey: 'short' }),
    JSON.stringify({ requestKey: validKey, amount: 5 }),
    JSON.stringify({ requestKey: validKey, count: 999 }),
    JSON.stringify({ requestKey: `${validKey}!invalid` }),
    JSON.stringify({ requestKey: 'a'.repeat(600) }),
  ]) {
    assert.equal(parsePokePostBody(bad).ok, false, bad);
  }
});

test(`${intent}: initializes at zero once and never overwrites existing count`, async () => {
  const fake = createFakeUpstashFetch();
  const store = createUpstashPokeStore(
    { url: 'https://redis.test', token: 'test-token' },
    fake.fetchImpl,
  );

  const r1 = await handlePokesGet(new Request(apiUrl), store);
  assert.equal(r1.status, 200);
  assert.equal(r1.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await r1.json(), { count: 0 });
  assert.equal(fake.data.get(TOTAL_KEY), '0');

  fake.data.set(TOTAL_KEY, '42');
  const r2 = await handlePokesGet(new Request(apiUrl), store);
  assert.deepEqual(await r2.json(), { count: 42 });
});

test(`${intent}: deduplicates retries within 5 minutes and increments again after expiry`, async () => {
  const fake = createFakeUpstashFetch();
  const store = createUpstashPokeStore(
    { url: 'https://redis.test', token: 'test-token' },
    fake.fetchImpl,
  );
  const key = createRequestKey();
  const makePost = (requestKey: string) =>
    new Request(apiUrl, {
      method: 'POST',
      headers: {
        Origin: origin,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '203.0.113.10',
        'User-Agent': 'Mozilla/5.0 TestBrowser',
      },
      body: JSON.stringify({ requestKey }),
    });

  const first = await handlePokesPost(makePost(key), store);
  assert.equal(first.status, 200);
  assert.equal(first.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await first.json(), { count: 1, duplicate: false });

  // Retry within 5 minutes returns the same total without double-counting.
  fake.advanceSeconds(RECEIPT_TTL_SECONDS - 1);
  const retry = await handlePokesPost(makePost(key), store);
  assert.equal(retry.status, 200);
  assert.deepEqual(await retry.json(), { count: 1, duplicate: true });

  // Never sends visitor IP or User-Agent to storage.
  const serialized = JSON.stringify(fake.recordedBodies);
  assert.equal(serialized.includes('203.0.113.10'), false);
  assert.equal(serialized.includes('TestBrowser'), false);
  assert.equal(fake.data.has(`${RECEIPT_PREFIX}${key}`), true);

  // After TTL expires, receipt is gone.
  fake.advanceSeconds(2);
  const afterExpiry = await handlePokesPost(makePost(key), store);
  assert.deepEqual(await afterExpiry.json(), { count: 2, duplicate: false });
});

test(`${intent}: handles concurrent distinct and duplicate POSTs accurately`, async () => {
  const fake = createFakeUpstashFetch();
  const store = createUpstashPokeStore(
    { url: 'https://redis.test', token: 'test-token' },
    fake.fetchImpl,
  );
  const sharedKey = createRequestKey();
  const keys = [
    sharedKey,
    sharedKey,
    ...Array.from({ length: 8 }, () => createRequestKey()),
  ];

  const responses = await Promise.all(
    keys.map((requestKey) =>
      handlePokesPost(
        new Request(apiUrl, {
          method: 'POST',
          headers: { Origin: origin, 'Content-Type': 'application/json' },
          body: JSON.stringify({ requestKey }),
        }),
        store,
      ),
    ),
  );

  const bodies = (await Promise.all(responses.map((r) => r.json()))) as Array<{
    count: number;
    duplicate: boolean;
  }>;
  assert.equal(
    bodies.filter((b) => b.duplicate).length,
    1,
    'expected exactly one duplicate response',
  );
  const finalGet = await handlePokesGet(new Request(apiUrl), store);
  assert.deepEqual(await finalGet.json(), { count: 9 });
});

test(`${intent}: returns uncached 503 on missing config/outages, 429 with Retry-After on rate limits, and 405 on unsupported methods`, async () => {
  const missingGet = await handlePokesGet(new Request(apiUrl), null);
  assert.equal(missingGet.status, 503);
  assert.equal(missingGet.headers.get('cache-control'), 'no-store');

  const fake = createFakeUpstashFetch();
  const store = createUpstashPokeStore(
    { url: 'https://redis.test', token: 'test-token' },
    fake.fetchImpl,
  );

  fake.setFailure({ status: 429, retryAfter: '10' });
  const limited = await handlePokesPost(
    new Request(apiUrl, {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestKey: createRequestKey() }),
    }),
    store,
  );
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '10');
  assert.equal(limited.headers.get('cache-control'), 'no-store');

  fake.setFailure({ throw: true });
  const outage = await handlePokesGet(new Request(apiUrl), store);
  assert.equal(outage.status, 503);
  assert.equal(outage.headers.get('cache-control'), 'no-store');

  fake.setFailure(null);
  fake.setInvalidJson(true);
  const corrupt = await handlePokesGet(new Request(apiUrl), store);
  assert.equal(corrupt.status, 503);

  // Recovery after outage restores live count.
  fake.setInvalidJson(false);
  const recovered = await handlePokesGet(new Request(apiUrl), store);
  assert.equal(recovered.status, 200);
  assert.deepEqual(await recovered.json(), { count: 0 });

  const notAllowed = methodNotAllowedResponse();
  assert.equal(notAllowed.status, 405);
  assert.equal(notAllowed.headers.get('allow'), 'GET, POST');
  assert.equal(notAllowed.headers.get('cache-control'), 'no-store');
});

test(`${intent}: rejects non-JSON content type and cross-origin POST`, async () => {
  const fake = createFakeUpstashFetch();
  const store = createUpstashPokeStore(
    { url: 'https://redis.test', token: 'test-token' },
    fake.fetchImpl,
  );
  const cross = await handlePokesPost(
    new Request(apiUrl, {
      method: 'POST',
      headers: {
        Origin: 'https://other.example',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requestKey: createRequestKey() }),
    }),
    store,
  );
  assert.equal(cross.status, 403);

  const wrongType = await handlePokesPost(
    new Request(apiUrl, {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'text/plain' },
      body: JSON.stringify({ requestKey: createRequestKey() }),
    }),
    store,
  );
  assert.equal(wrongType.status, 415);
});

test(`${intent}: formats counts, labels, receipt expiry, and carry digit flags`, () => {
  assert.equal(formatPokeCount(0), '0');
  assert.equal(formatPokeCount(1234), '1,234');
  assert.equal(formatPokeLabel(null), 'Pokes');
  assert.equal(formatPokeLabel(0), 'Pokes');
  assert.equal(formatPokeLabel(1), 'Poke');
  assert.equal(formatPokeLabel(2), 'Pokes');

  assert.equal(isReceiptExpired(1000, 1000 + RECEIPT_TTL_MS - 1), false);
  assert.equal(isReceiptExpired(1000, 1000 + RECEIPT_TTL_MS), true);

  assert.deepEqual(changedDigitFlags('162', '163'), [true, false, false]);
  assert.deepEqual(changedDigitFlags('169', '170'), [true, true, false]);
  assert.deepEqual(changedDigitFlags('999', '1,000'), [
    true,
    true,
    true,
    false,
    true,
  ]);
});

// The Vercel Marketplace Upstash integration sets only the KV_REST_API_* names;
// production answered 503 while the route read UPSTASH_REDIS_REST_* alone.
test('poke storage connects with the names the Vercel Upstash integration injects', () => {
  const marketplace = {
    KV_REST_API_URL: 'https://brave-pillow-41235.upstash.io',
    KV_REST_API_TOKEN: 'AaHTAAIjcDEkv-marketplace-token',
  };
  const manual = {
    UPSTASH_REDIS_REST_URL: 'https://calm-heron-20871.upstash.io',
    UPSTASH_REDIS_REST_TOKEN: 'AVEXAAIjcDFmanual-token',
  };

  assert.deepEqual(resolveUpstashConfig(marketplace), {
    url: 'https://brave-pillow-41235.upstash.io',
    token: 'AaHTAAIjcDEkv-marketplace-token',
  });
  assert.deepEqual(resolveUpstashConfig({ ...marketplace, ...manual }), {
    url: 'https://calm-heron-20871.upstash.io',
    token: 'AVEXAAIjcDFmanual-token',
  });
  assert.deepEqual(
    resolveUpstashConfig({
      UPSTASH_REDIS_REST_URL: 'https://calm-heron-20871.upstash.io',
      ...marketplace,
    }),
    {
      url: 'https://brave-pillow-41235.upstash.io',
      token: 'AaHTAAIjcDEkv-marketplace-token',
    },
  );
  assert.equal(resolveUpstashConfig({}), null);
});
