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
async function encrypted(value, secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), 'AES-GCM', false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, encoder.encode(value)));
  const bytes = new Uint8Array(iv.length + data.length); bytes.set(iv); bytes.set(data, iv.length);
  return btoa(String.fromCharCode(...bytes));
}
async function oauth(request, env, url) {
  if (url.pathname === '/api/mercadolivre/connect' && request.method === 'GET') {
    if (!await isAdmin(request, env)) return Response.json({ error:'Não autorizado.' }, { status:401 });
    if (!env.ML_CLIENT_ID) return Response.json({ error:'ML_CLIENT_ID não configurado.' }, { status:503 });
    const redirect = env.ML_REDIRECT_URI || `${url.origin}/api/mercadolivre/callback`;
    const state = crypto.randomUUID();
    const authorization = new URL('https://auth.mercadolivre.com.br/authorization');
    authorization.searchParams.set('response_type','code'); authorization.searchParams.set('client_id',env.ML_CLIENT_ID); authorization.searchParams.set('redirect_uri',redirect); authorization.searchParams.set('state',state);
    return new Response(JSON.stringify({ authorization_url: authorization.toString() }), { headers:{'Content-Type':'application/json','Set-Cookie':`ml_oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`} });
  }
  if (url.pathname === '/api/mercadolivre/callback' && request.method === 'GET') {
    const code=url.searchParams.get('code'),state=url.searchParams.get('state'),saved=request.headers.get('Cookie')?.match(/ml_oauth_state=([^;]+)/)?.[1];
    if (!code || !state || state !== saved) return new Response('OAuth inválido.',{status:400});
    if (!env.ML_CLIENT_ID || !env.ML_CLIENT_SECRET || !env.DB || !env.ML_TOKEN_ENCRYPTION_KEY) return new Response('OAuth não configurado no Cloudflare.',{status:503});
    const body=new URLSearchParams({grant_type:'authorization_code',client_id:env.ML_CLIENT_ID,client_secret:env.ML_CLIENT_SECRET,code,redirect_uri:env.ML_REDIRECT_URI||`${url.origin}/api/mercadolivre/callback`});
    const tokenResponse=await fetch('https://api.mercadolibre.com/oauth/token',{method:'POST',headers:{accept:'application/json','content-type':'application/x-www-form-urlencoded'},body});
    if(!tokenResponse.ok)return new Response('Falha ao trocar o código OAuth.',{status:502});
    const tokens=await tokenResponse.json();
    await env.DB.prepare("INSERT INTO oauth_tokens (provider,access_token,refresh_token,expires_at) VALUES ('mercadolivre',?,?,?) ON CONFLICT(provider) DO UPDATE SET access_token=excluded.access_token,refresh_token=excluded.refresh_token,expires_at=excluded.expires_at,updated_at=CURRENT_TIMESTAMP").bind(await encrypted(tokens.access_token,env.ML_TOKEN_ENCRYPTION_KEY),tokens.refresh_token?await encrypted(tokens.refresh_token,env.ML_TOKEN_ENCRYPTION_KEY):null,new Date(Date.now()+Number(tokens.expires_in||0)*1000).toISOString()).run();
    return Response.redirect(new URL('/admin.html?mercadolivre=conectado',request.url),302);
  }
  return null;
}
async function api(request, env, url) {
  const oauthResult = await oauth(request, env, url); if (oauthResult) return oauthResult;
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
