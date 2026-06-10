// ── Rumify Shared Nav ────────────────────────────────────────────────────
// Session helpers
function getUser(){try{const s=localStorage.getItem('rsUser');return s?JSON.parse(s):null;}catch{return null;}}
function setUser(u){localStorage.setItem('rsUser',JSON.stringify(u));}
function clearUser(){localStorage.removeItem('rsUser');}

// Call from console to test: loginAs('admin') | loginAs('expert') | loginAs('user')
function loginAs(role){
  const map={
    admin:{name:'Admin User',email:'admin@rumify.com',role:'admin',initials:'A'},
    expert:{name:'Dr. Sarah K.',email:'sarah.k@example.com',role:'expert',initials:'SK'},
    user:{name:'Jane Doe',email:'jane@example.com',role:'user',initials:'JD'},
  };
  setUser(map[role]||map.user);location.reload();
}

// ── NAV BUILDER ─────────────────────────────────────────────────────────────
function injectNav(activePage){
  // CSS
  const css = document.createElement('style');
  css.textContent = `
  *,*::before,*::after{box-sizing:border-box}
  body{padding-top:56px !important}
  .rsn{
    position:fixed;top:0;left:0;right:0;height:56px;
    background:rgba(247,246,243,.96);backdrop-filter:blur(12px);
    border-bottom:1px solid #E2E0DB;
    display:flex;align-items:center;padding:0 40px;gap:4px;z-index:9999;
  }
  .rsn-logo{
    font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;
    letter-spacing:-.3px;color:#111110;text-decoration:none;margin-right:auto;
    flex-shrink:0;
  }
  .rsn-logo b{color:#C8281A}
  .rsn-link{
    font-size:.85rem;color:#888580;text-decoration:none;
    padding:6px 13px;border-radius:7px;transition:background .13s,color .13s;
    white-space:nowrap;cursor:pointer;background:none;border:none;
    font-family:'Inter',sans-serif;
  }
  .rsn-link:hover,.rsn-link.active{color:#111110;background:#ECEAE6;}

  /* ── DOTS MENU ── */
  .rsn-dots-wrap{position:relative;}
  .rsn-dots{
    width:34px;height:34px;border-radius:8px;border:none;
    background:none;cursor:pointer;display:flex;align-items:center;
    justify-content:center;color:#888580;transition:background .13s,color .13s;
  }
  .rsn-dots:hover,.rsn-dots.open{background:#ECEAE6;color:#111110;}
  .rsn-dots-drop{
    position:absolute;top:calc(100% + 8px);left:0;
    background:#fff;border:1px solid #E2E0DB;border-radius:10px;
    box-shadow:0 8px 24px rgba(0,0,0,.1);
    min-width:190px;padding:5px;
    opacity:0;transform:translateY(-6px);pointer-events:none;
    transition:opacity .15s,transform .15s;z-index:10000;
  }
  .rsn-dots-drop.open{opacity:1;transform:translateY(0);pointer-events:all;}

  /* ── PROFILE ── */
  .rsn-profile-wrap{position:relative;margin-left:6px;}
  .rsn-profile-btn{
    display:flex;align-items:center;gap:7px;
    background:#fff;border:1px solid #E2E0DB;
    border-radius:8px;padding:4px 11px 4px 5px;
    cursor:pointer;transition:border-color .13s,background .13s;
    font-family:'Inter',sans-serif;
  }
  .rsn-profile-btn:hover{border-color:#AAAAAA;background:#F7F6F3;}
  .rsn-avatar{
    width:28px;height:28px;border-radius:50%;
    background:#111110;color:#fff;
    display:flex;align-items:center;justify-content:center;
    font-size:.68rem;font-weight:700;flex-shrink:0;
    font-family:'Space Grotesk',sans-serif;
  }
  .rsn-avatar.guest{background:#E2E0DB;color:#888580;}
  .rsn-uname{font-size:.82rem;font-weight:500;color:#111110;max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .rsn-chevron{color:#888580;flex-shrink:0;transition:transform .15s;}
  .rsn-chevron.open{transform:rotate(180deg);}

  .rsn-pdrop{
    position:absolute;top:calc(100% + 8px);right:0;
    background:#fff;border:1px solid #E2E0DB;border-radius:10px;
    box-shadow:0 8px 24px rgba(0,0,0,.1);
    min-width:220px;padding:5px;
    opacity:0;transform:translateY(-6px);pointer-events:none;
    transition:opacity .15s,transform .15s;z-index:10000;
  }
  .rsn-pdrop.open{opacity:1;transform:translateY(0);pointer-events:all;}

  /* ── SHARED DROPDOWN ITEMS ── */
  .rsn-item{
    display:flex;align-items:center;gap:10px;
    font-size:.84rem;color:#111110;text-decoration:none;
    padding:8px 10px;border-radius:7px;
    transition:background .12s;cursor:pointer;
    border:none;background:none;width:100%;text-align:left;
    font-family:'Inter',sans-serif;white-space:nowrap;
  }
  .rsn-item:hover{background:#F7F6F3;}
  .rsn-item.bold{font-weight:700;}
  .rsn-item.danger{color:#C8281A;}
  .rsn-item .rsn-icon{font-size:.95rem;width:18px;text-align:center;flex-shrink:0;}
  .rsn-sep{height:1px;background:#E2E0DB;margin:4px 0;}
  .rsn-pdrop-head{
    padding:10px 10px 8px;border-bottom:1px solid #E2E0DB;margin-bottom:4px;
  }
  .rsn-pdrop-name{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:.92rem;margin-bottom:1px;}
  .rsn-pdrop-email{font-size:.74rem;color:#888580;}
  .rsn-badge{
    display:inline-block;font-size:.67rem;font-weight:700;
    text-transform:uppercase;letter-spacing:.5px;
    padding:2px 8px;border-radius:4px;margin-top:5px;
  }

  /* ── SIGN IN BUTTON (guest) ── */
  .rsn-signin{
    font-family:'Space Grotesk',sans-serif;font-size:.83rem;font-weight:600;
    background:#111110;color:#fff;border:none;
    padding:7px 18px;border-radius:7px;cursor:pointer;
    text-decoration:none;transition:opacity .15s;margin-left:8px;
    white-space:nowrap;
  }
  .rsn-signin:hover{opacity:.82;}

  @media(max-width:560px){
    .rsn{padding:0 16px;}
    .rsn-link-label{display:none;}
  }
  `;
  document.head.appendChild(css);

  const user = getUser();
  const role = user ? user.role : 'guest';

  // ── DOTS DROPDOWN ITEMS (secondary pages) ───────────────────────────────
  const dotsItems = [
    {icon:'📐', label:'How It Works',  href:'how.html'},
    {icon:'📄', label:'About',          href:'about.html'},
    {icon:'✉️', label:'Contact',        href:'contact.html'},
    {sep:true},
    {icon:'🎓', label:'Apply as Expert',href:'expert-apply.html'},
    {sep:true},
    {icon:'⚙️', label:'GitHub',         href:'https://github.com', target:'_blank'},
  ];

  // ── PROFILE DROPDOWN ITEMS ───────────────────────────────────────────────
  function buildProfileItems(){
    const rows = [];
    if(role==='admin'){
      rows.push({icon:'🛡️', label:'Admin Dashboard', href:'dashboard-admin.html', bold:true});
      rows.push({sep:true});
    }
    if(role==='expert'){
      rows.push({icon:'🎓', label:'Expert Dashboard', href:'dashboard-expert.html', bold:true});
      rows.push({sep:true});
    }
    rows.push({icon:'👤', label:'Edit Profile',   href:'#'});
    rows.push({icon:'⚙️', label:'Settings',        href:'#'});
    if(role==='user'){
      rows.push({icon:'🎓', label:'Apply as Expert', href:'expert-apply.html'});
    }
    rows.push({sep:true});
    rows.push({icon:'🚪', label:'Sign out', action:'signout', danger:true});
    return rows;
  }

  // ── BUILD HTML ─────────────────────────────────────────────────────────
  function itemHTML(it){
    if(it.sep) return '<div class="rsn-sep"></div>';
    const cls = ['rsn-item', it.bold?'bold':'', it.danger?'danger':''].filter(Boolean).join(' ');
    const attrs = it.href ? `href="${it.href}"${it.target?` target="${it.target}"`:''}` : '';
    const tag = it.href ? 'a' : 'button';
    const onclick = it.action ? `onclick="handleNavAction('${it.action}')"` : '';
    return `<${tag} class="${cls}" ${attrs} ${onclick}><span class="rsn-icon">${it.icon}</span>${it.label}</${tag}>`;
  }

  const dotsHTML = dotsItems.map(itemHTML).join('');

  let rightHTML = '';
  if(!user){
    rightHTML = `<a class="rsn-signin" href="login.html">Sign in</a>`;
  } else {
    const badgeCfg = {
      admin:  {label:'Admin',           bg:'#FDE8E7', color:'#C8281A'},
      expert: {label:'Verified Expert', bg:'#EEF3FF', color:'#3B5BDB'},
      user:   {label:'Member',          bg:'#EDF7F0', color:'#1F6B3A'},
    }[role] || null;

    const profileItemsHTML = buildProfileItems().map(itemHTML).join('');

    rightHTML = `
    <div class="rsn-profile-wrap" id="rsn-pw">
      <button class="rsn-profile-btn" id="rsn-pb" onclick="rsnTogglePdrop(event)">
        <div class="rsn-avatar">${user.initials||'U'}</div>
        <span class="rsn-uname">${user.name.split(' ')[0]}</span>
        <svg class="rsn-chevron" id="rsn-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="rsn-pdrop" id="rsn-pd">
        <div class="rsn-pdrop-head">
          <div class="rsn-pdrop-name">${user.name}</div>
          <div class="rsn-pdrop-email">${user.email||''}</div>
          ${badgeCfg?`<span class="rsn-badge" style="background:${badgeCfg.bg};color:${badgeCfg.color}">${badgeCfg.label}</span>`:''}
        </div>
        ${profileItemsHTML}
      </div>
    </div>`;
  }

  const nav = document.createElement('nav');
  nav.className = 'rsn';
  nav.innerHTML = `
    <a class="rsn-logo" href="index.html">Rumi<b>fy</b></a>
    <a class="rsn-link${activePage==='home'?' active':''}" href="index.html">Home</a>
    <a class="rsn-link${activePage==='browse'?' active':''}" href="results.html">Browse</a>
    <a class="rsn-link${activePage==='report'?' active':''}" href="report.html">Report a Rumor</a>
    <div class="rsn-dots-wrap" id="rsn-dw">
      <button class="rsn-dots" id="rsn-db" title="More pages" onclick="rsnToggleDots(event)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
      </button>
      <div class="rsn-dots-drop" id="rsn-dd">${dotsHTML}</div>
    </div>
    ${rightHTML}
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // ── DROPDOWN LOGIC ────────────────────────────────────────────────────
  window.rsnToggleDots = function(e){
    e.stopPropagation();
    const dd = document.getElementById('rsn-dd');
    const db = document.getElementById('rsn-db');
    const isOpen = dd.classList.contains('open');
    rsnCloseAll();
    if(!isOpen){dd.classList.add('open');db.classList.add('open');}
  };
  window.rsnTogglePdrop = function(e){
    e.stopPropagation();
    const pd = document.getElementById('rsn-pd');
    const chev = document.getElementById('rsn-chev');
    if(!pd) return;
    const isOpen = pd.classList.contains('open');
    rsnCloseAll();
    if(!isOpen){pd.classList.add('open');if(chev)chev.classList.add('open');}
  };
  window.rsnCloseAll = function(){
    document.querySelectorAll('.rsn-dots-drop,.rsn-pdrop').forEach(d=>d.classList.remove('open'));
    document.querySelectorAll('.rsn-dots').forEach(b=>b.classList.remove('open'));
    const chev = document.getElementById('rsn-chev');
    if(chev) chev.classList.remove('open');
  };
  document.addEventListener('click', window.rsnCloseAll);
}

window.handleNavAction = function(action){
  if(action==='signout'){clearUser();window.location.href='index.html';}
};
