export const prerender = false;

import type { APIRoute } from 'astro';
import {
  KV_REST_API_TOKEN,
  KV_REST_API_URL,
  UPSTASH_REDIS_REST_TOKEN,
  UPSTASH_REDIS_REST_URL,
} from 'astro:env/server';
import {
  createUpstashPokeStore,
  handlePokesGet,
  handlePokesPost,
  methodNotAllowedResponse,
  resolveUpstashConfig,
} from '../../../lib/pokes';

function getStore() {
  return createUpstashPokeStore(
    resolveUpstashConfig({
      UPSTASH_REDIS_REST_URL:
        UPSTASH_REDIS_REST_URL ?? process.env.UPSTASH_REDIS_REST_URL,
      UPSTASH_REDIS_REST_TOKEN:
        UPSTASH_REDIS_REST_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN,
      KV_REST_API_URL: KV_REST_API_URL ?? process.env.KV_REST_API_URL,
      KV_REST_API_TOKEN: KV_REST_API_TOKEN ?? process.env.KV_REST_API_TOKEN,
    }),
  );
}

export const GET: APIRoute = ({ request }) => {
  return handlePokesGet(request, getStore());
};

export const POST: APIRoute = ({ request }) => {
  return handlePokesPost(request, getStore());
};

export const ALL: APIRoute = () => {
  return methodNotAllowedResponse();
};
