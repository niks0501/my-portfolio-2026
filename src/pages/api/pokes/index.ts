export const prerender = false;

import type { APIRoute } from 'astro';
import {
  UPSTASH_REDIS_REST_TOKEN,
  UPSTASH_REDIS_REST_URL,
} from 'astro:env/server';
import {
  createUpstashPokeStore,
  handlePokesGet,
  handlePokesPost,
  methodNotAllowedResponse,
} from '../../../lib/pokes';

function getStore() {
  const url = UPSTASH_REDIS_REST_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token =
    UPSTASH_REDIS_REST_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return createUpstashPokeStore({ url, token });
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
