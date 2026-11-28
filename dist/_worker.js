const encoder = new TextEncoder();
async function sessionValue(secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode('nao-esquece-admin')));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function cookie(request) { return request.headers.get('Cookie')?.match(/nao_esquece_session=([^;]+)/)?.[1]; }
async function isAdmin(request, env) {
  if (!env.ADMIN_SESSION_SECRET) return false;
  return cookie(request) === await sessionValue(env.ADMIN_SESSION_SECRET);
}
function validUrl(value) {
  try { const host = new URL(value).hostname.replace(/^www\./, ''); return ['meli.la','mercadolivre.com.br','mercadolivre.com'].some(d => host === d || host.endsWith(`.${d}`)); } catch { return false; }
}
async function api(request, env, url) {
  if (url.pathname === '/api/products' && request.method === 'GET') {
    if (!env.DB) return Response.json({ error: 'Banco D1 não configurado.' }, { status: 503 });
    const { results } = await env.DB.prepare("SELECT id,name,category,description,url FROM products WHERE status='published' ORDER BY created_at DESC").all();
    return Response.json(results);
  }
  if (url.pathname === '/api/admin/login' && request.method === 'POST') {
    const body = await request.json().catch(() => null);
    if (!env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET || body?.password !== env.ADMIN_PASSWORD) return Response.json({ error: 'Senha inválida.' }, { status: 401 });
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Set-Cookie': `nao_esquece_session=${await sessionValue(env.ADMIN_SESSION_SECRET)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800` } });
  }
  if (url.pathname === '/api/admin/products' && request.method === 'POST') {
    if (!await isAdmin(request, env)) return Response.json({ error: 'Não autorizado.' }, { status: 401 });
    if (!env.DB) return Response.json({ error: 'Banco D1 não configurado.' }, { status: 503 });
    const body = await request.json().catch(() => null);
    if (!body || !validUrl(body.url)) return Response.json({ error: 'Link inválido do Mercado Livre ou meli.la.' }, { status: 400 });
    const id = body.id || `produto-${crypto.randomUUID()}`;
    await env.DB.prepare("INSERT INTO products (id,name,category,description,url,status) VALUES (?,?,?,?,?,'published') ON CONFLICT(id) DO UPDATE SET name=excluded.name,category=excluded.category,description=excluded.description,url=excluded.url,status='published',updated_at=CURRENT_TIMESTAMP").bind(id, body.name || 'Produto para revisar', body.category || 'Outros', body.description || 'Confira as informações e condições no anúncio.', body.url).run();
    return Response.json({ ok: true, id, status: 'published' }, { status: 201 });
  }
  return null;
}
export default { async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === '/admin.html' && !(await isAdmin(request, env))) return Response.redirect(new URL('/login.html', request.url), 302);
  const result = await api(request, env, url); if (result) return result;
  return env.ASSETS.fetch(request);
} };
