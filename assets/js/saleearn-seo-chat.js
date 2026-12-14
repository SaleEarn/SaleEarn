/* Public, static-page adapter for the shared help UI. Snapshot data is not a live catalog. */
(function () {
  'use strict';
  window.__seStaticHelp = true;
  let product = null;
  for (const tag of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const row = JSON.parse(tag.textContent);
      if (row['@type'] === 'Product' && row.sku && row.name) {
        product = {id: String(row.sku), title: String(row.name), description: String(row.description || ''), price: row.offers?.price ?? '', image: Array.isArray(row.image) ? row.image[0] : row.image || '', status: 'active', approvalStatus: 'APPROVED'};
        break;
      }
    } catch (_) {}
  }
  window.studioVisibleProducts = () => product ? [product] : [];
  window.routeNow = () => product ? 'product/' + encodeURIComponent(product.id) : 'market';
  window.seCleanPathForRoute = (route) => {
    if (route.startsWith('product/')) return '/product/' + route.slice(8);
    if (route === 'dashboard/overview') return '/seller-dashboard/overview';
    return '/';
  };
  window.go = (route) => { location.href = window.seCleanPathForRoute(route); };
  window.startSelling = () => { location.href = '/seller-dashboard/overview'; };
})();
