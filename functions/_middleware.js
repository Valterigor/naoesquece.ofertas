const encoder = new TextEncoder();
async function signature(secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode('nao-esquece-admin')));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export async function onRequest(context) {
  const path = new URL(context.request.url).pathname;
  if (!path.endsWith('/admin.html')) return context.next();
  const secret = context.env.ADMIN_SESSION_SECRET;
  const cookie = context.request.headers.get('Cookie')?.match(/nao_esquece_session=([^;]+)/)?.[1];
  if (secret && cookie === await signature(secret)) return context.next();
  return Response.redirect(new URL('/login.html', context.request.url), 302);
}
