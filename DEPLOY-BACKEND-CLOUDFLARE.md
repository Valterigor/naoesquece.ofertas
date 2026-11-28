# Ativar publicação real por link

O código agora contém uma API pública e uma API administrativa para salvar produtos em D1.

## Configuração única no Cloudflare

1. Crie um banco D1 chamado `naoesquece-ofertas-db`.
2. Copie o ID do banco para `wrangler.toml`, substituindo `PREENCHER_APOS_CRIAR_NO_CLOUDFLARE`.
3. Execute a migração `migrations/0001_products.sql` no D1.
4. Em **Settings > Variables and Secrets**, crie os segredos `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET`, ambos longos e aleatórios. `ADMIN_SESSION_SECRET` nunca deve ser compartilhado.
5. Faça commit e push dessas alterações.

Após o deploy, o endpoint público será `/api/products` e o endpoint de publicação será `/api/admin/products`. A publicação exige `Authorization: Bearer <ADMIN_TOKEN>`.

O painel ficará disponível em `/admin.html`, mas redirecionará visitantes não autenticados para `/login.html`. Enquanto o D1 e os segredos não estiverem configurados, a API retorna erro 503/401 por segurança; ela não finge persistência.
