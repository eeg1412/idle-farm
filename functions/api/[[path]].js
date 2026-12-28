// Cloud save API entry (docs/tasks/2026-12-28-cloud-save.md). Setup: docs/cloudflare.md#云存档.
import { handlers } from '../_lib/saves.js';
import { ApiError, jsonResponse } from '../_lib/protocol.js';

const isListed = (origin, env) =>
  String(env.ALLOWED_ORIGINS ?? '').split(',').some((item) => item.trim() === origin);

async function handle(request, env, url, denied) {
  if (denied) throw new ApiError(403, 'origin-denied');
  // Answered before the service switch: a failed preflight would hide the 503 code from the page.
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        'Access-Control-Max-Age': '7200',
      },
    });
  }
  const handler = handlers.get(url.pathname);
  if (!handler) throw new ApiError(404, 'not-found');
  if (request.method !== 'POST') throw new ApiError(405, 'bad-request');
  if (env.CLOUD_SAVE_ENABLED !== '1' || !env.DB) throw new ApiError(503, 'disabled');
  return handler(request, env);
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  const listed = origin !== null && isListed(origin, env);
  let response;
  try {
    response = await handle(request, env, url, origin !== null && origin !== url.origin && !listed);
  } catch (error) {
    if (error instanceof ApiError) {
      response = jsonResponse({ ok: false, code: error.code, meta: error.meta }, error.status);
    } else {
      console.error('cloud save', url.pathname, error?.message);
      response = jsonResponse({ ok: false, code: 'server-error' }, 500);
    }
  }
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('Vary', 'Origin');
  if (listed) response.headers.set('Access-Control-Allow-Origin', origin);
  return response;
}
