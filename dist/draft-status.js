(() => {
  const update = () => {
    const published = new Set(JSON.parse(localStorage.getItem('nao-esquece-products') || '[]').filter(p => p.status === 'published').map(p => p.url));
    document.querySelectorAll('#drafts .draft').forEach(draft => {
      const small = draft.querySelector('small');
      if (!small || draft.querySelector('[data-link-status]')) return;
      const url = small.textContent.match(/https?:\/\/\S+/)?.[0];
      const active = url && published.has(url);
      const status = document.createElement('span');
      status.dataset.linkStatus = 'true';
      status.textContent = active ? '● Ativo na página de produtos' : '○ Ainda não ativo na página de produtos';
      status.style.cssText = `display:block;margin-top:7px;font-size:13px;font-weight:700;color:${active ? '#287a19' : '#777'}`;
      draft.append(status);
    });
  };
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', update);
})();
