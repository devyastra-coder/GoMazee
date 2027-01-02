// Shared GoMazee top navigation — consistent across every page.
(() => {
  const oldHeader = document.querySelector('body > header');
  if (!oldHeader) return;

  // Keep page-specific controls and live labels intact when rebuilding the shell.
  const cityLabel = oldHeader.querySelector('#locText');
  const authControl = oldHeader.querySelector('#authBtn');
  const ownerControls = oldHeader.querySelector('#ownerControls');
  const pageTitle = oldHeader.querySelector('#pageTitle, #title');
  const page = location.pathname.split('/').pop() || 'index.html';
  const saved = page === 'explore.html' && new URLSearchParams(location.search).get('saved') === '1';

  const header = document.createElement('header');
  header.className = 'gm-topbar';
  header.innerHTML = `
    <div class="gm-topbar-inner">
      <div class="gm-brand-group">
        <a class="gm-brand" href="index.html" aria-label="GoMazee home"><span class="gm-brand-mark">G</span><span>GoMazee</span></a>
        <a class="gm-city" href="cities.html" aria-label="Choose city">📍 <span>Choose City</span> <span aria-hidden="true">▾</span></a>
      </div>
      <nav class="gm-main-links" aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="explore.html" ${page === 'explore.html' && !saved ? 'aria-current="page"' : ''}>Explore</a>
        <a href="about.html">About us</a>
      </nav>
      <div class="gm-top-actions">
        <a class="gm-login" href="login.html">Log in</a>
        ${page === 'shorts.html' ? '<button class="gm-add" id="openUpload" type="button">＋ Upload</button>' : '<a class="gm-add" href="add.html">＋ Add a spot</a>'}
      </div>
      <button class="gm-menu" type="button" aria-label="Open navigation" aria-expanded="false">☰</button>
    </div>
    <div class="gm-mobile-links" hidden>
      <a href="index.html">Home</a><a href="explore.html">Explore</a><a href="about.html">About us</a>
      <a href="cities.html">Choose city</a><a href="add.html">＋ Add a spot</a><a href="profile.html">Profile</a>
    </div>`;
  oldHeader.replaceWith(header);

  const citySlot = header.querySelector('.gm-city');
  if (cityLabel) {
    cityLabel.className = 'gm-city-live';
    citySlot.replaceWith(cityLabel);
  }

  const login = header.querySelector('.gm-login');
  if (authControl) {
    authControl.className = 'gm-login';
    login.replaceWith(authControl);
  }

  if (ownerControls) {
    ownerControls.classList.remove('hidden');
    ownerControls.classList.add('gm-owner-controls');
    header.querySelector('.gm-top-actions').appendChild(ownerControls);
  }

  if (pageTitle) {
    pageTitle.classList.add('gm-page-context');
    header.querySelector('.gm-topbar-inner').appendChild(pageTitle);
  }

  // Render a compact identity chip for signed-in users.
  const loginLink = header.querySelector('.gm-login');
  const mobileProfileLink = header.querySelector('.gm-mobile-links a[href="profile.html"]');
  const escapeHTML = (value) => String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const syncAuthNavigation = async (session) => {
    const signedIn = Boolean(session && session.user);
    if (!loginLink) return;
    loginLink.href = signedIn ? 'profile.html' : 'login.html';
    loginLink.classList.toggle('gm-user-chip', signedIn);
    if (!signedIn) {
      loginLink.textContent = 'Log in';
      loginLink.removeAttribute('aria-label');
      return;
    }
    const user = session.user;
    const client = window.supabaseClient;
    let profile = null;
    let badge = null;
    if (client) {
      const [{ data: profileData }, { data: earned }] = await Promise.all([
        client.from('user_profiles').select('display_name,avatar_url').eq('user_id', user.id).maybeSingle(),
        client.from('user_badges').select('badge_id').eq('user_id', user.id).limit(1)
      ]);
      profile = profileData;
      if (earned && earned.length) {
        const { data: badgeData } = await client.from('badge_definitions').select('name,icon').eq('id', earned[0].badge_id).maybeSingle();
        badge = badgeData;
      }
    }
    const name = profile?.display_name || user.user_metadata?.display_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'Foodie';
    const avatar = profile?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture || '';
    const initial = escapeHTML(name.trim().charAt(0).toUpperCase() || 'F');
    const avatarMarkup = avatar
      ? '<img class="gm-user-avatar" src="'+escapeHTML(avatar)+'" alt="" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\'"> <span class="gm-user-avatar gm-user-avatar-fallback" style="display:none">'+initial+'</span>'
      : '<span class="gm-user-avatar gm-user-avatar-fallback">'+initial+'</span>';
    const badgeMarkup = badge ? '<span class="gm-user-badge" title="'+escapeHTML(badge.name)+'">'+escapeHTML(badge.icon || '🏅')+'</span>' : '';
    loginLink.innerHTML = avatarMarkup+'<span class="gm-user-name">'+escapeHTML(name)+'</span>'+badgeMarkup;
    loginLink.setAttribute('aria-label', 'Open '+name+' profile');
    if (mobileProfileLink) mobileProfileLink.textContent = '👤 '+name+' · Profile';
  };
  const connectAuthNavigation = () => {
    const client = window.supabaseClient;
    if (!client || !client.auth) return false;
    client.auth.getSession().then(({ data, error }) => {
      if (!error) syncAuthNavigation(data?.session || null);
    }).catch(() => {});
    client.auth.onAuthStateChange((_event, session) => syncAuthNavigation(session || null));
    return true;
  };
  if (!connectAuthNavigation()) {
    window.addEventListener('gomazee:supabase-ready', connectAuthNavigation, { once: true });
  }

  const menu = header.querySelector('.gm-menu');
  const mobile = header.querySelector('.gm-mobile-links');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!open));
    mobile.hidden = open;
  });

  const style = document.createElement('style');
  style.textContent = `
    .gm-topbar{position:sticky;top:0;z-index:1000;width:100%;background:rgba(255,250,244,.94);color:#211b16;border-bottom:1px solid #f0e7dd;box-shadow:0 5px 22px rgba(47,32,20,.06);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);font-family:'DM Sans',system-ui,sans-serif}
    .gm-topbar *{box-sizing:border-box}
    .gm-topbar-inner{width:min(1160px,calc(100% - 40px));min-height:72px;margin:auto;display:flex;align-items:center;gap:22px}
    .gm-brand-group{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;flex:0 0 auto}
    .gm-brand{display:flex;align-items:center;gap:10px;color:#211b16;text-decoration:none;font:800 23px Manrope,'DM Sans',system-ui,sans-serif;letter-spacing:-1px;white-space:nowrap}
    .gm-brand-mark{width:36px;height:36px;border-radius:12px;background:#ef6b2e;color:#fff;display:grid;place-items:center;font-size:19px;box-shadow:0 6px 15px #ef6b2e30}
    .gm-city,.gm-city-live{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid #f0e2d5;border-radius:999px;background:#fff;color:#8e431f;text-decoration:none;font-size:12px;font-weight:800;white-space:nowrap}
    .gm-main-links{display:flex;align-items:center;justify-content:center;gap:26px;flex:1}
    .gm-main-links a,.gm-mobile-links a{color:#655b52;text-decoration:none;font-size:13px;font-weight:700}
    .gm-main-links a:hover,.gm-main-links a[aria-current="page"]{color:#d95019}
    .gm-top-actions{display:flex;align-items:center;gap:9px}
    .gm-login,.gm-add{display:inline-flex;align-items:center;justify-content:center;padding:10px 15px;border-radius:12px;text-decoration:none;font-size:12px;font-weight:800;white-space:nowrap}
    .gm-login{background:#fff;border:1px solid #f0e7dd;color:#51473f}
    .gm-login.gm-user-chip{gap:8px;padding:5px 10px 5px 5px;border-radius:999px;max-width:220px}
    .gm-user-avatar{width:32px;height:32px;flex:0 0 32px;object-fit:cover;border-radius:50%;background:#ffeadc;color:#a84417;display:grid;place-items:center;font-size:13px;font-weight:900}
    .gm-user-avatar-fallback{display:grid}
    .gm-user-name{max-width:112px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .gm-user-badge{width:23px;height:23px;flex:0 0 23px;display:grid;place-items:center;border-radius:50%;background:#fff0c7;border:1px solid #f3d58a;font-size:13px}
    .gm-add{background:#ef6b2e;color:#fff;box-shadow:0 7px 16px #ef6b2e30;border:0;cursor:pointer}
    .gm-menu{display:none;border:1px solid #f0e7dd;background:#fff;color:#211b16;border-radius:11px;padding:8px 11px;font-size:18px}
    .gm-mobile-links{width:min(1160px,calc(100% - 40px));margin:0 auto;padding:0 0 14px;gap:9px;flex-wrap:wrap}
    .gm-mobile-links:not([hidden]){display:flex}
    .gm-mobile-links a{padding:8px 11px;background:#fff;border:1px solid #f0e7dd;border-radius:10px}
    .gm-owner-controls{display:flex;align-items:center;gap:6px}
    .gm-page-context{font-size:13px;font-weight:800;color:#655b52;min-width:0}
    @media(max-width:760px){
      .gm-topbar-inner{width:calc(100% - 28px);min-height:72px;gap:9px}
      .gm-brand{font-size:20px;gap:7px}.gm-brand-mark{width:32px;height:32px}
      .gm-city,.gm-city-live{font-size:10px;padding:5px 8px}
      .gm-main-links{display:none}.gm-top-actions{margin-left:auto;gap:6px}
      .gm-login,.gm-add{padding:9px 10px;font-size:11px}.gm-login.gm-user-chip{padding:4px 7px 4px 4px;max-width:145px}.gm-user-name{max-width:68px}.gm-user-avatar{width:28px;height:28px;flex-basis:28px}
      .gm-menu{display:block}
      .gm-mobile-links{width:calc(100% - 28px)}
      .gm-page-context{display:none}
    }
    @media(max-width:390px){.gm-topbar-inner{gap:6px}.gm-brand{font-size:18px}.gm-city,.gm-city-live{padding:4px 7px;font-size:10px}.gm-top-actions .gm-add{padding:8px}.gm-login{padding:8px}}
  `;
  document.head.appendChild(style);
})();
