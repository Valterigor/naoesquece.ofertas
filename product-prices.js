const bannerScript=document.createElement('script');bannerScript.src='banners.js';document.head.append(bannerScript);const cardScript=document.createElement('script');cardScript.src='card-enhancements.js';document.head.append(cardScript);const shareFix=document.createElement('script');shareFix.src='share-fix.js';document.head.append(shareFix);document.addEventListener('DOMContentLoaded', () => {
  const items = [...(typeof PRODUCTS === 'undefined' ? [] : PRODUCTS), ...(typeof DRAFT_PRODUCTS === 'undefined' ? [] : DRAFT_PRODUCTS), ...JSON.parse(localStorage.getItem('nao-esquece-products') || '[]')];
  const update = () => document.querySelectorAll('#products .card').forEach(card => {
    if (card.querySelector('[data-product-price]')) return;
    const heading = card.querySelector('h3');
    const product = items.find(p => p.name === heading?.textContent);
    if (!product) return;
    const price = document.createElement('strong');
    price.dataset.productPrice = 'true'; price.textContent = product.price || 'Consultar preço';
    price.style.cssText = 'display:block;margin:0 0 8px;font-size:18px;color:#111';
    heading.after(price);
  });
  new MutationObserver(update).observe(document.body, { childList:true, subtree:true });
  document.addEventListener('DOMContentLoaded', update);
});
