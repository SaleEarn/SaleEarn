/* Sale Earn readable URL adapter. The application continues using its original
   internal route IDs. No private account data is encoded in public links. */
(function () {
  'use strict';
  const readableRoutes = {
    home:'/', market:'/Marketplace', cart:'/Cart', account:'/Account',
    'dashboard/overview':'/Seller Dashboard/Overview', 'dashboard/products':'/Seller Dashboard/Products',
    'dashboard/drafts':'/Seller Dashboard/Drafts', 'dashboard/recycle':'/Seller Dashboard/Recycle Bin',
    'dashboard/orders':'/Seller Dashboard/Orders', 'dashboard/payouts':'/Seller Dashboard/Payouts',
    'dashboard/partner':'/Seller Dashboard/Partner Earnings', 'dashboard/subscription':'/Seller Dashboard/Subscription',
    'dashboard/ads':'/Seller Dashboard/My Ads', 'dashboard/followers':'/Seller Dashboard/Followers',
    'dashboard/referral':'/Seller Dashboard/Referral Program', 'dashboard/settings':'/Seller Dashboard/Store Settings',
    'dashboard/growth':'/Seller Dashboard/Growth', 'dashboard/warnings':'/Seller Dashboard/Warnings',
    'dashboard/add':'/Seller Dashboard/Add Product', 'dashboard/add2':'/Seller Dashboard/Add Product Step 2',
    'dashboard/add3':'/Seller Dashboard/Add Product Step 3', 'dashboard/messages':'/Seller Dashboard/Messages',
    admin:'/Admin', manager:'/Manager', contact:'/Contact',
    'policy/about':'/Information/About', 'policy/contact':'/Information/Contact',
    'policy/faq':'/Information/FAQ', 'policy/pricing':'/Information/Pricing',
    'policy/privacy':'/Information/Privacy', 'policy/prohibited':'/Information/Prohibited Products',
    'policy/refund':'/Information/Refund', 'policy/sellerGuidelines':'/Information/Seller Guidelines',
    'policy/sellerPayouts':'/Information/Seller Payouts', 'policy/shipping':'/Information/Delivery',
    'policy/sitemap':'/Information/Sitemap', 'policy/terms':'/Information/Terms'
  };
  for (const name of ['home','appearance','files','library','messages','orders','saved','security']) {
    readableRoutes['account/'+name]='/Account/'+name[0].toUpperCase()+name.slice(1);
  }
  for (const name of ['analytics','audit','commission','control','coupons','deleted','emergency','growth','mail','managers','messages','money','orders','overview','payouts','product-check','products','ranking','reviews','risk','sales','security','seller','smartreviews','system','users','warnings']) {
    readableRoutes['admin/'+name]='/Admin/'+({'product-check':'Product Check',smartreviews:'Smart Reviews'}[name] || name[0].toUpperCase()+name.slice(1));
  }
  // Keep the previously shared, space-containing addresses working.
  const legacyRoutes = { ...readableRoutes };
  for (const key of Object.keys(readableRoutes)) {
    readableRoutes[key] = readableRoutes[key].split('/').map(segment => segment.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')).join('/');
  }
  const dec = s => { try { return decodeURIComponent(s); } catch (_) { return String(s || ''); } };
  const encPath = s => s.split('/').map(encodeURIComponent).join('/');
  const normalized = s => String(s||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLocaleLowerCase();
  const oldSlug = s => String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/g,'');
  const display = s => {
    const name=String(s||'').normalize('NFC').replace(/[\/\\?#%\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,100).trim();
    return name ? name.charAt(0).toLocaleUpperCase()+name.slice(1) : '';
  };
  const state = () => { try { return typeof S !== 'undefined' && S ? S : {}; } catch (_) { return {}; } };
  function products() {
    const byId=new Map(), app=state();
    try { if(typeof SE_PUBLIC_CATALOG!=='undefined' && Array.isArray(SE_PUBLIC_CATALOG)) SE_PUBLIC_CATALOG.forEach(p=>{if(p?.id)byId.set(String(p.id),p)}); } catch (_) {}
    try { if(typeof window.studioVisibleProducts==='function') (window.studioVisibleProducts()||[]).forEach(p=>{if(p?.id&&!byId.has(String(p.id)))byId.set(String(p.id),p)}); } catch (_) {}
    (Array.isArray(app.products)?app.products:[]).forEach(p=>{if(p?.id&&!byId.has(String(p.id)))byId.set(String(p.id),p)});
    return [...byId.values()].filter(p=>String(p.status||'active').toLowerCase()==='active' && !p.hiddenByAdmin && (String(p.approvalStatus||'APPROVED').toUpperCase()==='APPROVED'||p.publicLive===true) && !(window.seIsDeletedProduct?.(p))).map(p=>({id:String(p.id),name:display(p.title)})).filter(p=>p.name);
  }
  function sellers() {
    const app=state(), ids=new Set(Object.keys(app.sellers||{}));
    try { if(typeof SE_PUBLIC_CATALOG!=='undefined'&&Array.isArray(SE_PUBLIC_CATALOG)) SE_PUBLIC_CATALOG.forEach(p=>{if(p?.sellerId)ids.add(String(p.sellerId));}); } catch (_) {}
    try { if(typeof window.studioVisibleProducts==='function') (window.studioVisibleProducts()||[]).forEach(p=>{if(p?.sellerId)ids.add(String(p.sellerId));}); } catch (_) {}
    (Array.isArray(app.products)?app.products:[]).forEach(p=>{if(p?.sellerId)ids.add(String(p.sellerId));});
    if(app.currentUser?.sellerId)ids.add(String(app.currentUser.sellerId));
    return [...ids].map(id=>{let view={};try{view=typeof window.publicSellerView==='function'?window.publicSellerView(id)||{}:{}}catch(_){}; const row=app.sellers?.[id]||{};const raw=view.name||row.store_name||row.name||row.storeName||view.handle||row.handle||'';return {id,name:display(raw)};}).filter(x=>x.name&&!/^(creator store|seller|creator|user|store)$/i.test(x.name));
  }
  function hashId(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
  function entries(kind) {
    const rows=kind==='seller'?sellers():products(), counts=new Map();
    rows.forEach(x=>counts.set(normalized(x.name),(counts.get(normalized(x.name))||0)+1));
    const slugCounts=new Map();
    rows.forEach(x=>{const slug=oldSlug(x.name);slugCounts.set(slug,(slugCounts.get(slug)||0)+1)});
    return rows.map(x=>({...x, urlName:counts.get(normalized(x.name))>1?`${x.name} (${hashId(x.id)})`:x.name, slug:oldSlug(x.name)+(slugCounts.get(oldSlug(x.name))>1?'-'+hashId(x.id):'')}));
  }
  function publicPath(route) {
    const m=String(route||'').match(/^(seller|product)\/([^/?]+)$/);
    if(!m)return null;
    const id=dec(m[2]), entry=entries(m[1]).find(x=>x.id===id);
    // Until public data is available, preserve the original ID rather than guessing.
    return '/'+m[1]+'/'+encodeURIComponent(entry?(entry.slug||entry.id):id);
  }
  function splitRoute(route) { const i=String(route).indexOf('?');return i<0?[String(route),'']:[route.slice(0,i),route.slice(i+1)]; }
  function pathForRoute(route){
    const [base,query]=splitRoute(String(route||'home').replace(/^#\/?/,''));
    let path=publicPath(base) || (readableRoutes[base] ? encPath(readableRoutes[base]) : null);
    if(!path){
      const parts=base.split('/'); const known=parts.length>1&&readableRoutes[parts.slice(0,-1).join('/')];
      path=known?encPath(known)+'/'+encodeURIComponent(parts[parts.length-1]):'/'+parts.map((s,i)=>encodeURIComponent(i===0?s.charAt(0).toUpperCase()+s.slice(1):s)).join('/');
    }
    return path+(query?'?'+query:'');
  }
  function routeFromPath(pathname,search){
    const path=String(pathname||'/').split('/').map(dec).join('/').replace(/\/+$/,'')||'/';
    const pub=path.match(/^\/(product|seller)\/(.+)$/i);
    if(pub){const kind=pub[1].toLowerCase(), key=normalized(pub[2]), list=entries(kind);
      const exact=list.filter(x=>normalized(x.urlName)===key || normalized(x.slug)===key || x.id===pub[2]);
      if(exact.length===1)return kind+'/'+exact[0].id;
      const legacy=list.filter(x=>oldSlug(x.name)===oldSlug(pub[2]));
      if(legacy.length===1)return kind+'/'+legacy[0].id;
      return kind+'/'+pub[2];
    }
    const exact=Object.entries(readableRoutes).find(([,p])=>normalized(p)===normalized(path)) || Object.entries(legacyRoutes).find(([,p])=>normalized(p)===normalized(path));
    let route=exact?exact[0]:null;
    if(!route){
      const segments=path.replace(/^\//,'').split('/'), parent='/'+segments.slice(0,-1).join('/');
      const match=Object.entries(readableRoutes).find(([,p])=>normalized(p)===normalized(parent)) || Object.entries(legacyRoutes).find(([,p])=>normalized(p)===normalized(parent));
      route=match?match[0]+'/'+segments.at(-1):segments.map((s,i)=>i===0?s.toLowerCase():s).join('/')||'home';
    }
    const params=new URLSearchParams(search||'');
    if(/^dashboard\/(?:add2|add3)$/.test(route) && params.has('edit')) route+='?edit='+encodeURIComponent(params.get('edit'));
    if(route==='dashboard/add' && params.has('draft')) route+='?draft='+encodeURIComponent(params.get('draft'));
    return route;
  }
  function routeNow(){
    const hash=location.hash.replace(/^#\/?/,'');
    // OAuth and password-recovery fragments are not application routes.
    if(hash && !/^(?:access_token|refresh_token|error|type)=/.test(hash)) return hash;
    return routeFromPath(location.pathname,location.search);
  }
  function cleanAddress(){
    const hash=location.hash.replace(/^#\/?/,'');
    if(hash && /^(?:access_token|refresh_token|error|type)=/.test(hash))return;
    const route=routeNow(), desired=pathForRoute(route);
    // Keep unrelated query parameters such as referral codes.
    const u=new URL(desired,location.origin), current=new URLSearchParams(location.search);
    for(const [k,v] of current)if(!u.searchParams.has(k)&&!['edit','draft'].includes(k))u.searchParams.append(k,v);
    const target=u.pathname+u.search;
    if(target!==location.pathname+location.search || location.hash)try{history.replaceState(history.state,'',target)}catch(_){}
  }
  window.seCleanRouteNow=routeNow;
  window.seCleanPathForRoute=pathForRoute;
  window.sePrettyUrlForRoute=r=>new URL(pathForRoute(r),location.origin).href;
  window.seCleanNormalizeAddress=cleanAddress;
  window.addEventListener('hashchange',()=>{cleanAddress();try{window.render?.()}catch(_){}});
})();
