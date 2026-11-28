(() => {
  const grid = document.querySelector('#products');
  if (!grid) return;
  const removeDuplicates = () => {
    const seen = new Set();
    grid.querySelectorAll('article').forEach(card => {
      const link = card.querySelector('a[href]');
      if (!link) return;
      if (seen.has(link.href)) card.remove();
      else seen.add(link.href);
    });
    const count = document.querySelector('#count');
    if (count) { const total = grid.querySelectorAll('article').length; count.textContent = `${total} produto${total === 1 ? '' : 's'}`; }
  };
  new MutationObserver(removeDuplicates).observe(grid, { childList: true });
  removeDuplicates();
})();
