(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const top = document.querySelector('.top');
    if (!top || document.querySelector('[data-ml-connect]')) return;
    const button = document.createElement('button');
    button.dataset.mlConnect = 'true'; button.type = 'button'; button.textContent = 'Conectar com Mercado Livre';
    button.style.cssText = 'border:0;border-radius:10px;padding:10px 14px;background:#ffd600;font-weight:800;cursor:pointer';
    button.onclick = async () => { const response = await fetch('/api/mercadolivre/connect'); const data = await response.json(); if (data.authorization_url) location.href = data.authorization_url; else alert(data.error || 'Não foi possível iniciar a conexão.'); };
    top.append(button);
  });
})();
