document.addEventListener('DOMContentLoaded', () => {
  const all = [...(typeof PRODUCTS === 'undefined' ? [] : PRODUCTS), ...(typeof DRAFT_PRODUCTS === 'undefined' ? [] : DRAFT_PRODUCTS), ...JSON.parse(localStorage.getItem('nao-esquece-products') || '[]')];
  const update = () => document.querySelectorAll('#products .card').forEach(card => {
    if (card.querySelector('.visual img')) return;
    const name = card.querySelector('h3')?.textContent;
    const item = all.find(p => p.name === name && p.image);
    if (!item) return;
    const visual = card.querySelector('.visual');
    if (!visual) return;
    visual.textContent = '';
    const image = document.createElement('img');
    image.src = item.image; image.alt = item.name; image.loading = 'lazy';
    image.style.cssText = 'width:100%;height:100%;object-fit:contain;border-radius:14px';
    visual.append(image);
  });
  new MutationObserver(update).observe(document.body, { childList:true, subtree:true });
  document.addEventListener('DOMContentLoaded', update);
});
