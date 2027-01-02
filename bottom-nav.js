// Shared GoMazee bottom navigation
(() => {
  const saved = location.pathname.endsWith('/saved.html') || (location.pathname.endsWith('/explore.html') && new URLSearchParams(location.search).get('saved') === '1');
  const page = location.pathname.split('/').pop();
  const items = [
    ['Home','index.html','home',page === 'index.html' || page === ''],
    ['Saved','saved.html','bookmark',saved],
    ['Explore','explore.html','compass',page === 'explore.html' && !saved],
    ['Sizzlers','shorts.html','video',page === 'shorts.html'],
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

  // Site-wide motion layer: subtle entrance, scroll reveals and tactile interactions.
  const motion = document.createElement('style');
  motion.textContent = `
    html{scroll-behavior:smooth}
    body{animation:gmPageEnter .42s cubic-bezier(.2,.7,.2,1) both}
    @keyframes gmPageEnter{from{opacity:.72}to{opacity:1}}
    :where(button,.button,a[role="button"],input[type="submit"],.gm-add,.gm-login){transition:transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s ease,background-color .22s ease,border-color .22s ease,color .22s ease}
    :where(button,.button,a[role="button"],input[type="submit"],.gm-add,.gm-login):active{transform:translateY(1px) scale(.975)}
    :where(.card,.spot-card,.category-card,.creator-card,.notice,.profile-card,.feature-card){transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s ease,border-color .28s ease}
    @media(hover:hover){:where(.card,.spot-card,.category-card,.creator-card,.profile-card,.feature-card):hover{transform:translateY(-4px);box-shadow:0 14px 32px rgba(41,37,36,.10)}}
    :where(img,video){transition:filter .25s ease}
    .gm-reveal{opacity:1;transform:none}
    .gm-motion-ready .gm-reveal{transition:opacity .55s ease,transform .6s cubic-bezier(.2,.75,.25,1)}
    .gm-motion-ready .gm-reveal:not(.gm-in-view){opacity:0;transform:translateY(18px)}
    .gm-motion-ready .gm-reveal.gm-in-view{opacity:1;transform:translateY(0)}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}body{animation:none!important}*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.gm-motion-ready .gm-reveal,.gm-motion-ready .gm-reveal:not(.gm-in-view){opacity:1;transform:none}}
  `;
  document.head.appendChild(motion);

  const interactionMotion = document.createElement('style');
  interactionMotion.textContent = `
    /* Dialogs and bottom sheets: animate both the backdrop and the panel. */
    .modal,#moodLocationModal,[role="dialog"]{transition:opacity .26s ease,display .26s allow-discrete;transition-behavior:allow-discrete}
    .modal:not(.open),#moodLocationModal:not(.is-open){opacity:0}
    .modal.open,#moodLocationModal.is-open{opacity:1}
    .modal .sheet{opacity:0;transform:translate3d(0,28px,0) scale(.985);transition:transform .34s cubic-bezier(.2,.8,.2,1),opacity .28s ease}
    .modal.open .sheet{opacity:1;transform:translate3d(0,0,0) scale(1)}
    #moodLocationModal .mood-dialog{opacity:0;transform:translate3d(0,14px,0) scale(.97);transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .24s ease}
    #moodLocationModal.is-open .mood-dialog{opacity:1;transform:translate3d(0,0,0) scale(1)}
    /* Profile accordions and shared dropdown panels. */
    .profile-dropdown-content{transition:opacity .24s ease,transform .28s cubic-bezier(.2,.8,.2,1)}
    .profile-dropdown[open] .profile-dropdown-content{animation:gmPanelIn .28s cubic-bezier(.2,.8,.2,1) both}
    .dropdown-chevron{transition:transform .25s ease}
    .profile-dropdown[open] .dropdown-chevron{transform:rotate(180deg)}
    .gm-mobile-links{transform-origin:top;transition:opacity .22s ease,transform .25s ease}
    @keyframes gmPanelIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
    /* Menus, popovers and expandable controls. */
    [aria-expanded="true"] .dropdown-chevron{transform:rotate(180deg)}
    .notification-bell,.feed-switch,.sizzler-create{transition:transform .24s cubic-bezier(.2,.8,.2,1),background-color .24s ease,box-shadow .24s ease}
    .notification-bell:active,.sizzler-create:active{transform:scale(.94)}
    @starting-style{.modal.open{opacity:0}.modal.open .sheet{opacity:0;transform:translate3d(0,28px,0) scale(.985)}#moodLocationModal.is-open{opacity:0}#moodLocationModal.is-open .mood-dialog{opacity:0;transform:translate3d(0,14px,0) scale(.97)}}
    @media(prefers-reduced-motion:reduce){.modal,#moodLocationModal,.modal .sheet,#moodLocationModal .mood-dialog,.profile-dropdown-content,.gm-mobile-links{transition:none!important;animation:none!important;transform:none!important}}
  `;
  document.head.appendChild(interactionMotion);
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const revealTargets = document.querySelectorAll('main > section, main > article, section > .card, section > article, .spot-card, .category-card, .creator-card, .feature-card, .profile-card');
    revealTargets.forEach(el=>el.classList.add('gm-reveal'));
    if(revealTargets.length){
      document.body.classList.add('gm-motion-ready');
      const revealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){entry.target.classList.add('gm-in-view');revealObserver.unobserve(entry.target);}
        });
      },{threshold:.08,rootMargin:'0px 0px -28px 0px'});
      revealTargets.forEach(el=>revealObserver.observe(el));
    }
  }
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

  // Small site-wide feedback when the signed-in user earns Mazee Points.
  (async () => {
    const db = window.supabaseClient;
    if (!db || !db.auth) return;
    const toastStyle = document.createElement('style');
    toastStyle.textContent = `
      .gm-xp-toast{position:fixed;z-index:10020;left:50%;bottom:calc(91px + env(safe-area-inset-bottom));width:min(360px,calc(100vw - 28px));display:flex;align-items:center;gap:11px;padding:12px 14px;border:1px solid #fed7aa;border-radius:17px;background:rgba(255,255,255,.97);box-shadow:0 12px 36px rgba(68,36,16,.2);backdrop-filter:blur(14px);font-family:system-ui,sans-serif;color:#292524;opacity:0;pointer-events:none;transform:translate(-50%,14px) scale(.97);transition:opacity .28s ease,transform .34s cubic-bezier(.2,.8,.2,1)}
      .gm-xp-toast.gm-xp-visible{opacity:1;transform:translate(-50%,0) scale(1)}
      .gm-xp-icon{width:39px;height:39px;flex:none;display:grid;place-items:center;border-radius:13px;background:#fff1d6;font-size:20px}
      .gm-xp-copy{min-width:0;flex:1}.gm-xp-title{font-size:13px;font-weight:900;line-height:1.2}.gm-xp-description{margin-top:3px;font-size:11px;color:#78716c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .gm-xp-value{font-size:17px;font-weight:950;color:#c2410c;white-space:nowrap;font-variant-numeric:tabular-nums}
      .gm-xp-toast.gm-xp-top-toast{left:auto;right:14px;top:calc(14px + env(safe-area-inset-top));bottom:auto;width:auto;max-width:min(250px,calc(100vw - 28px));padding:9px 12px;border-radius:14px;gap:8px;transform:translateY(-12px) scale(.96);box-shadow:0 8px 26px rgba(68,36,16,.18)}
      .gm-xp-toast.gm-xp-top-toast.gm-xp-visible{transform:translateY(0) scale(1)}
      .gm-xp-toast.gm-xp-top-toast .gm-xp-icon{width:30px;height:30px;border-radius:10px;font-size:16px}
      .gm-xp-toast.gm-xp-top-toast .gm-xp-title{font-size:12px}
      .gm-xp-toast.gm-xp-top-toast .gm-xp-description{display:none}
      .gm-xp-toast.gm-xp-top-toast .gm-xp-value{font-size:14px}
      @media(prefers-reduced-motion:reduce){.gm-xp-toast{transition:none}}
    `;
    document.head.appendChild(toastStyle);
    let toast = null, toastTimer = null, lastSeenId = null, polling = false;
    function showXpToast(row) {
      if (Number(row.points) <= 0) return;
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'gm-xp-toast';
        toast.setAttribute('role','status');
        toast.setAttribute('aria-live','polite');
        toast.innerHTML = '<span class="gm-xp-icon" aria-hidden="true">✨</span><span class="gm-xp-copy"><span class="gm-xp-title">Mazee Points received!</span><span class="gm-xp-description"></span></span><span class="gm-xp-value"></span>';
        document.body.appendChild(toast);
      }
      toast.querySelector('.gm-xp-description').textContent = row.description || 'Your GoMazee activity earned you points.';
      toast.querySelector('.gm-xp-value').textContent = '+' + Number(row.points).toLocaleString('en-IN') + ' XP';
      toast.classList.remove('gm-xp-visible');
      requestAnimationFrame(() => requestAnimationFrame(() => toast && toast.classList.add('gm-xp-visible')));
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast && toast.classList.remove('gm-xp-visible'), 4300);

      // A second, compact XP chip appears at the top-right for quick feedback.
      let cornerToast = document.getElementById('gm-xp-corner-toast');
      if (!cornerToast) {
        cornerToast = document.createElement('div');
        cornerToast.id = 'gm-xp-corner-toast';
        cornerToast.className = 'gm-xp-toast gm-xp-top-toast';
        cornerToast.setAttribute('role','status');
        cornerToast.setAttribute('aria-live','polite');
        cornerToast.innerHTML = '<span class="gm-xp-icon" aria-hidden="true">⚡</span><span class="gm-xp-copy"><span class="gm-xp-title">XP added</span></span><span class="gm-xp-value"></span>';
        document.body.appendChild(cornerToast);
      }
      cornerToast.querySelector('.gm-xp-value').textContent = '+' + Number(row.points).toLocaleString('en-IN') + ' XP';
      cornerToast.classList.remove('gm-xp-visible');
      requestAnimationFrame(() => requestAnimationFrame(() => cornerToast && cornerToast.classList.add('gm-xp-visible')));
      clearTimeout(cornerToast._hideTimer);
      cornerToast._hideTimer = setTimeout(() => cornerToast && cornerToast.classList.remove('gm-xp-visible'), 3200);
    }
    try {
      const {data:{user},error:userError} = await db.auth.getUser();
      if (userError || !user) return;
      const {data:latest,error:latestError} = await db.from('point_transactions').select('id')
        .eq('user_id',user.id).order('id',{ascending:false}).limit(1).maybeSingle();
      if (latestError) return;
      lastSeenId = latest?.id == null ? '0' : String(latest.id);
      const checkForXp = async () => {
        if (polling || document.visibilityState === 'hidden') return;
        polling = true;
        try {
          const {data:rows,error} = await db.from('point_transactions')
            .select('id,points,action,description').eq('user_id',user.id)
            .gt('id',lastSeenId).order('id',{ascending:true}).limit(20);
          if (!error && rows?.length) {
            lastSeenId = String(rows[rows.length-1].id);
            rows.forEach(showXpToast);
          }
        } finally { polling = false; }
      };
      const xpPoll = setInterval(checkForXp,6500);
      window.addEventListener('beforeunload',() => { clearInterval(xpPoll); clearTimeout(toastTimer); });
    } catch (error) {
      console.warn('GoMazee XP toast unavailable:',error);
    }
  })();
})();
