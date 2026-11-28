const encoder = new TextEncoder();
async function signature(secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode('nao-esquece-admin')));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  if (!env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET || !body?.password || body.password !== env.ADMIN_PASSWORD) return Response.json({ error: 'Senha inválida.' }, { status: 401 });
  const value = await signature(env.ADMIN_SESSION_SECRET);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Set-Cookie': `nao_esquece_session=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800` } });
}
