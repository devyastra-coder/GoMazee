// Shared GoMazee bottom navigation
(() => {
  const saved = location.pathname.endsWith('/explore.html') && new URLSearchParams(location.search).get('saved') === '1';
  const page = location.pathname.split('/').pop();
  const items = [
    ['Home','index.html','home',page === 'index.html' || page === ''],
    ['Saved','explore.html?saved=1','bookmark',saved],
    ['Explore','explore.html','compass',page === 'explore.html' && !saved],
    ['Sizzlers','shorts.html','video',page === 'shorts.html'],
    ['Add Spot','add.html','plus-circle',page === 'add.html'],
    ['Profile','profile.html','user',page === 'profile.html']
  ];
  const style = document.createElement('style');
  style.textContent = `
    .gm-bottom-nav{position:fixed;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:calc(100% - 24px);max-width:520px;box-sizing:border-box;z-index:9999;display:flex;align-items:center;gap:2px;padding:6px;background:rgba(255,255,255,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(231,229,228,.9);border-radius:24px;box-shadow:0 8px 28px rgba(41,37,36,.16),0 2px 8px rgba(41,37,36,.08);animation:gmNavIn .35s ease-out;}
    .gm-bottom-nav a{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#78716c;font:600 11px system-ui;text-decoration:none;padding:8px 1px;border-radius:18px;transition:background .2s,color .2s,transform .2s;-webkit-tap-highlight-color:transparent;white-space:nowrap;}
    .gm-bottom-nav a[aria-current="page"]{color:#c2410c;background:#ffedd5;}
    .gm-bottom-nav a:active{transform:scale(.94);}
    .gm-bottom-nav a:focus-visible{outline:2px solid #ea580c;outline-offset:2px;}
    .gm-bottom-nav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
    body{padding-bottom:calc(100px + env(safe-area-inset-bottom)) !important;}
    @keyframes gmNavIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}
    @media(prefers-reduced-motion:reduce){.gm-bottom-nav,.gm-bottom-nav a{animation:none;transition:none;}}
  `;
  document.head.appendChild(style);
  const icons = {
    home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
    'plus-circle':'<circle cx="12" cy="12" r="9"/><path d="M12 8v8m-4-4h8"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'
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
