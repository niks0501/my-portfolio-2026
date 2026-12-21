export const TOTAL_KEY = 'portfolio:pokes:total';
export const RECEIPT_PREFIX = 'portfolio:pokes:receipt:';
export const RECEIPT_TTL_SECONDS = 300;
export const REQUEST_KEY_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;
export const MAX_BODY_BYTES = 512;
export const UPSTASH_TIMEOUT_MS = 5000;

// Atomically deduplicates retries by receipt key, increments total once, and stores the receipt with a 5-minute TTL.
export const POKE_INCREMENT_SCRIPT = `
local receiptKey = KEYS[1]
local totalKey = KEYS[2]
local ttl = tonumber(ARGV[1])
local existing = redis.call('GET', receiptKey)
if existing then
  return { tonumber(existing), 0 }
end
local nextTotal = redis.call('INCR', totalKey)
redis.call('SET', receiptKey, tostring(nextTotal), 'EX', ttl)
return { nextTotal, 1 }
`.trim();

export type PokeIncrementResult = {
  count: number;
  duplicate: boolean;
};

export type PokeStore = {
  getCount(): Promise<number>;
  increment(requestKey: string): Promise<PokeIncrementResult>;
};

export class PokeStoreError extends Error {
  status: number;
  retryAfter?: string;

  constructor(message: string, status = 503, retryAfter?: string) {
    super(message);
    this.name = 'PokeStoreError';
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export type UpstashConfig = {
  url: string;
  token: string;
};

export type UpstashEnv = {
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  KV_REST_API_URL?: string;
  KV_REST_API_TOKEN?: string;
};

// The Vercel Marketplace Upstash integration injects only the KV_REST_API_* names,
// while a database connected by hand uses the UPSTASH_REDIS_REST_* names.
// Each name family is taken whole so a URL is never paired with another database's token.
export function resolveUpstashConfig(env: UpstashEnv): UpstashConfig | null {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    return {
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    };
  }
  if (env.KV_REST_API_URL && env.KV_REST_API_TOKEN) {
    return { url: env.KV_REST_API_URL, token: env.KV_REST_API_TOKEN };
  }
  return null;
}

type FetchLike = typeof fetch;

function parseCount(value: unknown): number {
  const num = typeof value === 'string' ? Number(value) : value;
  if (typeof num !== 'number' || !Number.isSafeInteger(num) || num < 0) {
    throw new PokeStoreError('Invalid counter value.', 503);
  }
  return num;
}

export function createUpstashPokeStore(
  config: UpstashConfig | null | undefined,
  fetchImpl: FetchLike = fetch,
): PokeStore | null {
  if (!config?.url || !config?.token) return null;
  const baseUrl = config.url.replace(/\/+$/, '');
  const headers = {
    Authorization: `Bearer ${config.token}`,
    'Content-Type': 'application/json',
  };

  async function requestJson(path: string, body: unknown): Promise<unknown> {
    let response: Response;
    try {
      response = await fetchImpl(`${baseUrl}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(UPSTASH_TIMEOUT_MS),
      });
    } catch {
      throw new PokeStoreError('Counter storage unreachable.', 503);
    }

    if (response.status === 429) {
      throw new PokeStoreError(
        'Too many pokes. Try again shortly.',
        429,
        response.headers.get('Retry-After') ?? undefined,
      );
    }

    if (!response.ok) {
      throw new PokeStoreError('Counter storage error.', 503);
    }

    try {
      return await response.json();
    } catch {
      throw new PokeStoreError('Invalid storage response.', 503);
    }
  }

  return {
    async getCount(): Promise<number> {
      const payload = (await requestJson('/pipeline', [
        ['SET', TOTAL_KEY, '0', 'NX'],
        ['GET', TOTAL_KEY],
      ])) as Array<{ result?: unknown; error?: string }>;

      if (!Array.isArray(payload) || payload.length < 2) {
        throw new PokeStoreError('Invalid storage pipeline response.', 503);
      }
      const setItem = payload[0];
      const getItem = payload[1];
      if (setItem?.error || getItem?.error) {
        throw new PokeStoreError('Counter storage command failed.', 503);
      }
      return parseCount(getItem?.result);
    },

    async increment(requestKey: string): Promise<PokeIncrementResult> {
      const receiptKey = `${RECEIPT_PREFIX}${requestKey}`;
      const payload = (await requestJson('', [
        'EVAL',
        POKE_INCREMENT_SCRIPT,
        '2',
        receiptKey,
        TOTAL_KEY,
        String(RECEIPT_TTL_SECONDS),
      ])) as { result?: unknown; error?: string };

      if (!payload || typeof payload !== 'object' || payload.error) {
        throw new PokeStoreError('Counter increment failed.', 503);
      }
      const result = payload.result;
      if (!Array.isArray(result) || result.length !== 2) {
        throw new PokeStoreError('Invalid increment response.', 503);
      }
      const count = parseCount(result[0]);
      const applied = Number(result[1]);
      if (applied !== 0 && applied !== 1) {
        throw new PokeStoreError('Invalid receipt status.', 503);
      }
      return { count, duplicate: applied === 0 };
    },
  };
}

export function isSameOriginRequest(
  request: Request,
  options?: { requireOrigin?: boolean; allowedOrigin?: string },
): boolean {
  const secFetchSite = request.headers.get('sec-fetch-site');
  if (
    secFetchSite &&
    secFetchSite !== 'same-origin' &&
    secFetchSite !== 'none'
  ) {
    return false;
  }

  const originHeader = request.headers.get('origin');
  if (!originHeader) {
    return !options?.requireOrigin;
  }

  let requestOrigin: string;
  try {
    requestOrigin = options?.allowedOrigin
      ? new URL(options.allowedOrigin).origin
      : new URL(request.url).origin;
  } catch {
    return false;
  }

  let headerOrigin: string;
  try {
    headerOrigin = new URL(originHeader).origin;
  } catch {
    return false;
  }

  return headerOrigin === requestOrigin;
}

export function parsePokePostBody(
  rawText: string,
): { ok: true; requestKey: string } | { ok: false; error: string } {
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength === 0 || byteLength > MAX_BODY_BYTES) {
    return { ok: false, error: 'Invalid request.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Invalid request.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Invalid request.' };
  }

  const keys = Object.keys(parsed);
  if (keys.length !== 1 || keys[0] !== 'requestKey') {
    return { ok: false, error: 'Invalid request.' };
  }

  const requestKey = (parsed as { requestKey: unknown }).requestKey;
  if (typeof requestKey !== 'string' || !REQUEST_KEY_PATTERN.test(requestKey)) {
    return { ok: false, error: 'Invalid request.' };
  }

  return { ok: true, requestKey };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  };
  return new Response(JSON.stringify(body), { status, headers });
}

function storeErrorResponse(error: unknown): Response {
  if (error instanceof PokeStoreError) {
    const extra: Record<string, string> = {};
    if (error.status === 429 && error.retryAfter) {
      extra['Retry-After'] = error.retryAfter;
    }
    return jsonResponse({ error: error.message }, error.status, extra);
  }
  return jsonResponse({ error: 'Count unavailable.' }, 503);
}

export async function handlePokesGet(
  request: Request,
  store: PokeStore | null,
  options?: { allowedOrigin?: string },
): Promise<Response> {
  if (
    !isSameOriginRequest(request, {
      requireOrigin: false,
      allowedOrigin: options?.allowedOrigin,
    })
  ) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403);
  }
  if (!store) {
    return jsonResponse({ error: 'Count unavailable.' }, 503);
  }
  try {
    const count = await store.getCount();
    return jsonResponse({ count }, 200);
  } catch (error) {
    return storeErrorResponse(error);
  }
}

export async function handlePokesPost(
  request: Request,
  store: PokeStore | null,
  options?: { allowedOrigin?: string },
): Promise<Response> {
  if (
    !isSameOriginRequest(request, {
      requireOrigin: true,
      allowedOrigin: options?.allowedOrigin,
    })
  ) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { error: 'Content-Type must be application/json.' },
      415,
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ error: 'Invalid request.' }, 400);
  }

  const parsed = parsePokePostBody(rawText);
  if (!parsed.ok) {
    return jsonResponse({ error: parsed.error }, 400);
  }

  if (!store) {
    return jsonResponse({ error: 'Count unavailable.' }, 503);
  }

  try {
    const result = await store.increment(parsed.requestKey);
    return jsonResponse(result, 200);
  } catch (error) {
    return storeErrorResponse(error);
  }
}

export function methodNotAllowedResponse(): Response {
  return jsonResponse({ error: 'Method not allowed.' }, 405, {
    Allow: 'GET, POST',
  });
}
