export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ error: 'Banco D1 não configurado.' }, { status: 503 });
  const { results } = await env.DB.prepare(
    "SELECT id,name,category,description,url FROM products WHERE status='published' ORDER BY created_at DESC"
  ).all();
  return Response.json(results);
}
