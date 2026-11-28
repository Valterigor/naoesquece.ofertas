(() => {
  const update = () => document.querySelectorAll('#drafts .draft').forEach(draft => {
    if (draft.querySelector('[data-draft-image]')) return;
    const url = draft.querySelector('small')?.textContent.match(/https?:\/\/\S+/)?.[0];
    const items = [...(typeof DRAFT_PRODUCTS === 'undefined' ? [] : DRAFT_PRODUCTS), ...JSON.parse(localStorage.getItem('nao-esquece-products') || '[]')];
    const item = items.find(p => p.url === url && p.image);
    if (!item) return;
    const image = document.createElement('img'); image.dataset.draftImage='true'; image.src=item.image; image.alt=item.name||'Imagem do produto'; image.style.cssText='width:90px;height:90px;object-fit:contain;border-radius:12px;margin:10px 0;background:#f6f6f3'; draft.prepend(image);
  });
  new MutationObserver(update).observe(document.body,{childList:true,subtree:true}); document.addEventListener('DOMContentLoaded',update);
})();
