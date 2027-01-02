// Shared GoMazee bottom navigation
(() => {
  const saved = new URLSearchParams(location.search).get('saved') === '1';
  const page = location.pathname.split('/').pop();
  const items = [
    ['Saved','explore.html?saved=1','bookmark',saved],
    ['Explore','explore.html','compass',page === 'explore.html' && !saved],
    ['Add Spot','add.html','plus-circle',page === 'add.html'],
    ['Profile','profile.html','user',page === 'profile.html']
  ];
  const style = document.createElement('style');
  style.textContent = `
    .gm-bottom-nav{position:fixed;bottom:0;left:0;right:0;z-index:9999;display:flex;background:#fff;border-top:1px solid #e7e5e4;box-shadow:0 -3px 12px #00000012;padding:8px 0 calc(8px + env(safe-area-inset-bottom));}
    .gm-bottom-nav a{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;color:#78716c;font:600 12px system-ui;text-decoration:none;padding:4px 0;}
    .gm-bottom-nav a[aria-current="page"]{color:#ea580c;}
    .gm-bottom-nav svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
    body{padding-bottom:calc(82px + env(safe-area-inset-bottom)) !important;}
  `;
  document.head.appendChild(style);
  const icons = {
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
    'plus-circle':'<circle cx="12" cy="12" r="9"/><path d="M12 8v8m-4-4h8"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'
  };
  const nav = document.createElement('nav');
  nav.className = 'gm-bottom-nav';
  nav.setAttribute('aria-label','Bottom navigation');
  items.forEach(([label,href,icon,active]) => {
    const a = document.createElement('a');
    a.href = href;
    if(active) a.setAttribute('aria-current','page');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[icon]+'</svg><span>'+label+'</span>';
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();
