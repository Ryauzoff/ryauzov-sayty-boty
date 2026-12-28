// Запасной вход для формы Артели через Vercel.
// Нужен для Chrome на Android, который зависает на HTTP/3 у Cloudflare.
export const config = { runtime: 'edge' };

const UPSTREAM = 'https://artel-zayavka-test2-28-12.zhivye-cvety.workers.dev';
const PREFIX = '/api/artel-relay';

export default async function handler(request) {
  const incoming = new URL(request.url);
  const path = incoming.pathname.slice(PREFIX.length);
  if (path !== '/' && path !== '/v2' && path !== '/v2/photo') {
    return new Response('not found', { status: 404 });
  }
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('content-length');
  const target = new URL(path + incoming.search, UPSTREAM);
  const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body;
  const response = await fetch(target.toString(), {
    method: request.method,
    headers,
    body,
    redirect: 'manual',
  });
  return response;
}
