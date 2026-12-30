// Боевой вход для формы Артели через Vercel.
// Пересылает заявки в боевой Worker, который отправляет их боту Ильдара.
export const config = { runtime: 'edge' };

const UPSTREAM = 'https://artel-zayavka.zhivye-cvety.workers.dev';
const PREFIX = '/api/artel-prod';

export default async function handler(request) {
  const incoming = new URL(request.url);
  const path = incoming.pathname.slice(PREFIX.length);
  if (path !== '/' && path !== '/v2') {
    return new Response('not found', { status: 404 });
  }
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('content-length');
  const target = new URL('/v2' + incoming.search, UPSTREAM);
  const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body;
  const response = await fetch(target.toString(), {
    method: request.method,
    headers,
    body,
    redirect: 'manual',
  });
  return response;
}
