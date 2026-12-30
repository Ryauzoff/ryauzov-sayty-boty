// Временный запасной вход для загрузки одного фото Артели через Vercel.
export const config = { runtime: 'edge' };

const UPSTREAM = 'https://artel-zayavka-test-28-12.zhivye-cvety.workers.dev/v2/photo';

export default async function handler(request) {
  const incoming = new URL(request.url);
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('content-length');
  const target = new URL(UPSTREAM + incoming.search);
  const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body;
  const response = await fetch(target.toString(), {
    method: request.method,
    headers,
    body,
    redirect: 'manual',
  });
  return response;
}
