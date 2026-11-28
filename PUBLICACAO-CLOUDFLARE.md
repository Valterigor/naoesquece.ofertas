# Publicação gratuita no Cloudflare Pages

O projeto está preparado para publicação estática. A pasta de saída é `dist/` e já contém `index.html`, `products.js`, `admin.html` e o logotipo.

## Opção recomendada: conexão com GitHub

1. Crie um repositório privado ou público no GitHub chamado `nao-esquece-ofertas`.
2. Envie os arquivos deste projeto para a raiz do repositório.
3. No Cloudflare Dashboard, abra **Workers & Pages > Create application > Pages > Connect to Git**.
4. Selecione o repositório.
5. Configure:
   - Framework preset: `None`;
   - Build command: deixe vazio;
   - Build output directory: `dist`.
6. Publique o projeto.

## Opção rápida: upload direto

No Cloudflare Pages, escolha **Direct Upload** e envie a pasta `dist/`.

## Limitação atual

O painel `admin.html` e os rascunhos funcionam localmente com `localStorage`. Antes de usar o painel publicamente, ainda é necessário implementar autenticação e banco D1 para que os dados sejam persistentes e compartilhados entre dispositivos.

Não configurei GitHub ou Cloudflare automaticamente porque isso exige login e autorização nas contas do proprietário.
