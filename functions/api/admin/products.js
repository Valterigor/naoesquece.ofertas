function validAffiliateUrl(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, '');
    return ['meli.la', 'mercadolivre.com.br', 'mercadolivre.com'].some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch { return false; }
}

async function authorized(request, env) {
  const expected = env.ADMIN_TOKEN;
  const received = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (expected && received === expected) return true;
  const secret = env.ADMIN_SESSION_SECRET;
  const cookie = request.headers.get('Cookie')?.match(/nao_esquece_session=([^;]+)/)?.[1];
  if (!secret || !cookie) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('nao-esquece-admin')));
  const valid = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return cookie === valid;
}

export async function onRequestPost({ request, env }) {
  if (!await authorized(request, env)) return Response.json({ error: 'Não autorizado.' }, { status: 401 });
  if (!env.DB) return Response.json({ error: 'Banco D1 não configurado.' }, { status: 503 });
  const body = await request.json().catch(() => null);
  if (!body || !validAffiliateUrl(body.url)) return Response.json({ error: 'Informe um link válido do Mercado Livre ou meli.la.' }, { status: 400 });
  const id = body.id || `produto-${crypto.randomUUID()}`;
  await env.DB.prepare(`INSERT INTO products (id,name,category,description,url,status) VALUES (?,?,?,?,?,'published') ON CONFLICT(id) DO UPDATE SET name=excluded.name,category=excluded.category,description=excluded.description,url=excluded.url,status='published',updated_at=CURRENT_TIMESTAMP`)
    .bind(id, body.name || 'Produto para revisar', body.category || 'Outros', body.description || 'Confira as informações e condições no anúncio.', body.url).run();
  return Response.json({ ok: true, id, status: 'published' }, { status: 201 });
}
