/* =========================================================================
   GŁÓWNY KONTROLER APLIKACJI TGN v43.0 (js/app.js)
   - Bezpieczny router z obsługą błędów i auto-loaderem js/home.js
   - Synchronizacja Torby 3D, Koszyka i Forum z localStorage
   ========================================================================= */

window.DefaultUser = window.DefaultUser || {
  name: "Marek Kowalski",
  email: "marek.kowalski@tgngolf.pl",
  hcp: 12.4,
  level: "Średniozaawansowany",
  city: "Warszawa",
  swingSpeed: "96 mph",
  lastRound: "82 (Modry Las)",
  role: "CLIENT"
};

window.ensureAllPortalDataReady = function() {
  if (typeof AppData !== 'undefined') {
    window.AppData = AppData;
  } else if (typeof window.AppData === 'undefined') {
    window.AppData = {
      user: { ...window.DefaultUser },
      cart: [], storeProducts: [], forumPosts: [], events2027: [], bag: [], chatMessages: []
    };
  }

  if (!window.AppData.user || typeof window.AppData.user !== 'object') {
    window.AppData.user = { ...window.DefaultUser };
  }

  if (typeof StoreComponent !== 'undefined' && StoreComponent.ensureStoreDataInitialized) {
    try { StoreComponent.ensureStoreDataInitialized(); } catch (e) { console.error(e); }
  }

  if (!window.AppData.homeHubState) {
    window.AppData.homeHubState = {
      activeMode: 'AI',
      aiMessages: [
        {
          sender: "TGN AI",
          type: "bot",
          text: "Cześć! Pomogę Ci dobrać sprzęt pod Twój swing, sprawdzić okazje CPO albo policzyć dopłatę w Trade-In."
        }
      ]
    };
  }

  if (!Array.isArray(window.AppData.chatMessages) || window.AppData.chatMessages.length === 0) {
    window.AppData.chatMessages = [
      { sender: "Tomek_PGA (Support)", text: "Witamy na czacie TGN! W czym możemy dziś pomóc?", type: "incoming" },
      { sender: "Janusz_G (HCP 9.4)", text: "Ktoś gra w weekend na Modrym Lesie lub w Binowie?", type: "incoming" }
    ];
  }

  if (!Array.isArray(window.AppData.forumPosts) || window.AppData.forumPosts.length === 0) {
    window.AppData.forumPosts = [
      {
        id: 501, pinned: true, catKey: "EQUIPMENT", category: "Sprzęt & Fitting",
        title: "TaylorMade Qi10 Max vs Ping G430 Max 10K – testy przy 95-100 mph",
        author: "Tomek_PGA_Fitter", badge: "PRO FITTER", badgeClass: "badge-pro",
        date: "Dzisiaj", views: "1 420", likes: 38,
        content: "Przetestowaliśmy oba drivery 10K MOI na 25 graczach z HCP 8-18.",
        comments: [{ author: "Marek_WWA", badge: "HCP 12.4", badgeClass: "badge-vet", date: "Dzisiaj", text: "U mnie Qi10 dał +6m carry!" }]
      },
      {
        id: 502, pinned: false, catKey: "COURSES", category: "Pola w Polsce",
        title: "Stan greenów na Modrym Lesie i Binowo Park – raport (10.5 ft)",
        author: "Krzysztof_Szczecin", badge: "HCP 8.2", badgeClass: "badge-og",
        date: "Wczoraj", views: "890", likes: 24,
        content: "Greeny są w turniejowej kondycji.",
        comments: [{ author: "Anna_Golf", badge: "HCP 16.0", badgeClass: "badge-vet", date: "Wczoraj", text: "Potwierdzam!" }]
      },
      {
        id: 503, pinned: false, catKey: "TECHNIQUE", category: "Technika & WHS",
        title: "Jak zamknąć lukę między PW (43°) a SW (56°)? Dobór Gap Wedge 52°",
        author: "Michal_Coach", badge: "PGA COACH", badgeClass: "badge-pro",
        date: "2 dni temu", views: "640", likes: 19,
        content: "Brak kija 50-52° kosztuje średnio 3 uderzenia na rundę.",
        comments: []
      }
    ];
  }

  try {
    const savedForum = localStorage.getItem('tgn_forum_posts_db');
    if (savedForum) {
      const parsed = JSON.parse(savedForum);
      if (Array.isArray(parsed) && parsed.length > 0) window.AppData.forumPosts = parsed;
    }
    const savedCart = localStorage.getItem('tgn_persistent_cart');
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) window.AppData.cart = parsedCart;
    }
    const savedBag = localStorage.getItem('tgn_user_bag_v33');
    if (savedBag) {
      const parsedBag = JSON.parse(savedBag);
      if (Array.isArray(parsedBag) && parsedBag.length > 0) window.AppData.bag = parsedBag;
    }
  } catch (e) {}
};

window.saveForumToDB = function() {
  try {
    localStorage.setItem('tgn_forum_posts_db', JSON.stringify(window.AppData.forumPosts || []));
  } catch (e) {}
};

// Panel Administratora (CMS)
window.AdminDashboardComponent = {
  render: function() {
    window.ensureAllPortalDataReady();
    const orders = JSON.parse(localStorage.getItem('tgn_orders_db') || '[]');
    const subscribers = JSON.parse(localStorage.getItem('tgn_newsletter_list') || '[]');
    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

    const ordersHTML = orders.length === 0 ? `
      <div style="font-size:0.8rem; color:var(--text-muted); padding:1.2rem; background:rgba(0,0,0,0.25); border-radius:10px; border:1px dashed rgba(255,255,255,0.12);">
        Brak złożonych zamówień w bazie. Dodaj dowolny produkt do koszyka w Sklepie i przejdź przez formularz zamówienia.
      </div>
    ` : orders.map((o, idx) => `
      <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:1rem; margin-bottom:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
          <strong style="color:var(--gold); font-size:0.9rem;">Zamówienie #${o.orderId} • ${o.date}</strong>
          <div style="display:flex; gap:0.4rem; align-items:center;">
            <span style="background:rgba(74,222,128,0.18); color:var(--accent); padding:3px 9px; border-radius:6px; font-size:0.72rem; font-weight:700;">${o.status}</span>
            <button type="button" class="btn-mini-tool" onclick="window.app.changeOrderStatus(${idx})">Zmień status</button>
          </div>
        </div>
        <p style="font-size:0.78rem; color:var(--text-main);"><strong>Klient:</strong> ${o.customerName} | <strong>Tel:</strong> ${o.phone} | <strong>E-mail:</strong> ${o.email}</p>
        <p style="font-size:0.76rem; color:var(--text-muted);"><strong>Adres dostawy:</strong> ${o.address} (${o.delivery}) | <strong>Faktura NIP:</strong> ${o.nip}</p>
        <div style="font-size:0.75rem; color:var(--accent); margin-top:0.45rem; background:rgba(0,0,0,0.3); padding:0.5rem 0.75rem; border-radius:8px;">
          <strong>Zakupione pozycje:</strong><br>
          ${(o.items || []).map(i => `• ${i.name} [${i.variant || 'Standard'}] ${i.modeLabel || ''} — ${i.qty || 1} szt. x ${i.price} PLN`).join('<br>')}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem; padding-top:0.4rem; border-top:1px solid rgba(255,255,255,0.06);">
          <span style="font-size:0.72rem; color:var(--text-muted);">Uwagi: ${o.notes}</span>
          <strong style="font-size:1.05rem; color:var(--gold);">Suma: ${o.total} PLN</strong>
        </div>
      </div>
    `).join('');

    return `
      <section class="panel-3d" style="grid-column: 1 / -1; max-width:1220px; width:100%; margin:0 auto; padding:1.35rem; border-color:var(--gold) !important;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.2rem;">
          <h2 style="margin:0; color:var(--gold);">PANEL ADMINISTRATORA SKLEPU & FORUM (TGN CMS)</h2>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; background:var(--accent); color:#052e16;" onclick="window.app.switchTab('sklep'); setTimeout(() => window.StoreComponent && window.StoreComponent.startAddNewProduct(), 60);">
              + Dodaj nowy produkt
            </button>
            <button type="button" class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; border-color:var(--gold); color:var(--gold);" onclick="window.app.exportDatabaseJson()">
              Eksportuj bazę JSON
            </button>
            <label class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; border-color:#38bdf8; color:#38bdf8; cursor:pointer; display:inline-block;">
              Wgraj bazę JSON
              <input type="file" accept=".json" style="display:none;" onchange="window.app.importDatabaseJson(event)">
            </label>
          </div>
        </div>

        <div class="forum-stats-bar">
          <div><div class="forum-stat-num">${(window.AppData.storeProducts || []).length}</div><div class="forum-stat-lbl">Produktów w katalogu</div></div>
          <div><div class="forum-stat-num" style="color:var(--gold);">${orders.length}</div><div class="forum-stat-lbl">Złożonych zamówień</div></div>
          <div><div class="forum-stat-num">${totalRevenue} PLN</div><div class="forum-stat-lbl">Przychód ze sprzedaży</div></div>
          <div><div class="forum-stat-num" style="color:#38bdf8;">${subscribers.length}</div><div class="forum-stat-lbl">Subskrybentów</div></div>
        </div>

        <h3 style="color:var(--accent); font-size:0.88rem; margin-bottom:0.65rem; text-transform:uppercase;">Lista Zamówień Klientów (${orders.length})</h3>
        ${ordersHTML}

        <h3 style="color:var(--accent); font-size:0.88rem; margin:1.2rem 0 0.65rem; text-transform:uppercase;">Baza adresów E-mail (${subscribers.length})</h3>
        <div style="background:rgba(0,0,0,0.3); padding:0.85rem; border-radius:10px; font-size:0.78rem; color:var(--text-main);">
          ${subscribers.length > 0 ? subscribers.join(' • ') : 'Brak zapisanych subskrybentów.'}
        </div>
      </section>
    `;
  }
};

// Moduł Logowania i Autoryzacji (window.auth)
window.auth = {
  switchAuthMode: function(mode) {
    const loginBtn = document.getElementById('tabLoginBtn');
    const regBtn = document.getElementById('tabRegisterBtn');
    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('registerForm');
    if (loginBtn) loginBtn.classList.toggle('active', mode === 'login');
    if (regBtn) regBtn.classList.toggle('active', mode === 'register');
    if (loginForm) loginForm.style.display = mode === 'login' ? 'block' : 'none';
    if (regForm) regForm.style.display = mode === 'register' ? 'block' : 'none';
  },

  loginDemo: function() { window.auth.loginAsClient(); },

  loginAsClient: function() {
    window.ensureAllPortalDataReady();
    window.AppData.user = { ...window.DefaultUser, role: 'CLIENT' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Witaj w portalu TGN, ' + window.AppData.user.name + '!');
  },

  loginAsAdmin: function() {
    window.ensureAllPortalDataReady();
    window.AppData.user = { ...window.DefaultUser, name: "Właściciel TGN (Admin)", email: "admin@tgngolf.pl", role: 'ADMIN' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Zalogowano w trybie Właściciela / Administratora!');
  },

  handleLogin: function() {
    window.ensureAllPortalDataReady();
    const emailEl = document.getElementById('loginEmail');
    const passEl = document.getElementById('loginPass');
    const email = emailEl ? emailEl.value.trim() : 'marek.kowalski@tgngolf.pl';
    const pass = passEl ? passEl.value.trim() : '********';
    if (!email) {
      window.app.showToast('Wpisz adres e-mail!');
      return;
    }
    const isAdmin = email.toLowerCase().includes('admin') || pass === 'admin123';
    const nameFromEmail = email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
    window.AppData.user = {
      ...window.DefaultUser,
      name: isAdmin ? 'Administrator TGN' : (nameFromEmail || window.DefaultUser.name),
      email: email,
      role: isAdmin ? 'ADMIN' : 'CLIENT'
    };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Witaj w TGN Global Golf, ' + window.AppData.user.name + '!');
  },

  handleRegister: function() {
    window.ensureAllPortalDataReady();
    const name = document.getElementById('regName')?.value.trim() || 'Nowy Gracz';
    const hcp = parseFloat(document.getElementById('regHcp')?.value) || 24.0;
    const city = document.getElementById('regCity')?.value.trim() || 'Warszawa';
    const email = document.getElementById('regEmail')?.value.trim() || 'gracz@tgngolf.pl';

    const level = hcp <= 10 ? 'Zaawansowany' : (hcp <= 20 ? 'Średniozaawansowany' : 'Początkujący');
    window.AppData.user = { ...window.DefaultUser, name, email, hcp, level, city, role: 'CLIENT' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Utworzono konto gracza: ' + name);
  },

  toggleAdminRoleQuick: function() {
    window.ensureAllPortalDataReady();
    if (!window.AppData.user) window.AppData.user = { ...window.DefaultUser };
    window.AppData.user.role = window.AppData.user.role === 'ADMIN' ? 'CLIENT' : 'ADMIN';
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.updateHeaderBar();

    if (window.AppData.user.role === 'ADMIN') {
      window.app.switchTab('admin');
      window.app.showToast('Włączono tryb Administratora – otwarto Panel CMS!');
    } else {
      window.app.switchTab('home');
      window.app.showToast('Przełączono na widok Klienta.');
    }
  },

  enterApp: function(msg) {
    window.ensureAllPortalDataReady();
    const authScr = document.getElementById('authScreen');
    const navBar = document.getElementById('mainNav');
    const appCont = document.getElementById('appContainer');
    const footer = document.getElementById('mainFooter');

    if (authScr) authScr.style.display = 'none';
    if (navBar) navBar.style.display = 'flex';
    if (appCont) appCont.style.display = 'grid';
    if (footer) footer.style.display = 'block';

    window.auth.updateHeaderBar();

    const host = window.location.hostname.toLowerCase();
    const hash = window.location.hash.replace('#', '').toLowerCase();

    let startTab = 'home';
    if (host.startsWith('sklep.') || hash === 'sklep') startTab = 'sklep';
    else if (host.startsWith('forum.') || hash === 'forum') startTab = 'forum';
    else if (['home', 'sklep', 'forum', 'profile', 'pola', 'wydarzenia', 'cpo', 'marketplace', 'admin'].includes(hash)) {
      startTab = hash;
    }

    window.app.switchTab(startTab);
    if (msg) window.app.showToast(msg);
  },

  updateHeaderBar: function() {
    window.ensureAllPortalDataReady();
    const cartCount = (window.AppData.cart || []).reduce((s, i) => s + (i.qty || 1), 0);
    const isAdmin = window.AppData.user && window.AppData.user.role === 'ADMIN';
    const adminNavBtn = document.getElementById('navAdminBtn');
    if (adminNavBtn) adminNavBtn.style.display = isAdmin ? 'inline-block' : 'none';

    const userFirstName = (window.AppData.user && window.AppData.user.name) ? String(window.AppData.user.name).split(' ')[0] : 'Marek';
    const headerInfo = document.getElementById('headerRightInfo');
    if (headerInfo) {
      headerInfo.innerHTML = `
        <button type="button" class="btn-mini-tool" style="border-color:${isAdmin ? 'var(--gold)' : 'rgba(255,255,255,0.2)'}; color:${isAdmin ? 'var(--gold)' : 'var(--text-muted)'}; font-weight:800;" onclick="window.auth.toggleAdminRoleQuick()">
          ${isAdmin ? 'Tryb: ADMIN' : 'Widok: KLIENT'}
        </button>
        <span style="font-size: 0.76rem; color: var(--gold); font-weight:800; cursor:pointer; background:rgba(250,204,21,0.14); padding:4px 10px; border-radius:6px; border:1px solid rgba(250,204,21,0.45);" onclick="window.StoreComponent && window.StoreComponent.openCartDrawer()">
          Koszyk (${cartCount})
        </span>
        <span style="font-size: 0.72rem; color: var(--accent); font-weight:700;">● ${userFirstName}</span>
        <button type="button" class="btn-logout" onclick="window.auth.logout()">Wyloguj</button>
      `;
    }

    if (typeof window.StoreComponent !== 'undefined' && window.StoreComponent.syncGlobalCartDrawer) {
      try { window.StoreComponent.syncGlobalCartDrawer(); } catch (e) {}
    }
  },

  logout: function() {
    try { localStorage.removeItem('tgn_user'); } catch (e) {}
    document.getElementById('authScreen').style.display = 'flex';
    document.getElementById('mainNav').style.display = 'none';
    document.getElementById('appContainer').style.display = 'none';
    const footer = document.getElementById('mainFooter');
    if (footer) footer.style.display = 'none';
    const promoOverlay = document.getElementById('tgnGlobalPromoOverlay');
    if (promoOverlay) promoOverlay.style.display = 'none';
    const cartBackdrop = document.getElementById('tgnCartDrawerBackdrop');
    if (cartBackdrop) cartBackdrop.style.display = 'none';
    const fab = document.getElementById('tgnFloatingCartBtn');
    if (fab) fab.style.display = 'none';
    if (window.FloatingAiWidget) window.FloatingAiWidget.sync();
    document.getElementById('headerRightInfo').innerHTML = `<span style="font-size: 0.7rem; color: var(--text-muted);">Sklep Pro Shop & Społeczność</span>`;
    window.app.showToast('Wylogowano z portalu TGN');
  }
};

// Główny router i akcje aplikacji (window.app)
window.app = {
  previewTimer: null,

  quickSearchFromHome: function() {
    const q = document.getElementById('homeQuickSearch')?.value.trim() || '';
    window.ensureAllPortalDataReady();
    if (window.AppData.storeState) {
      window.AppData.storeState.search = q;
      window.AppData.storeState.category = 'ALL';
      window.AppData.storeState.selectedProductId = null;
    }
    window.app.switchTab('sklep');
  },

  ensureHomeLoaded: function(callback) {
    if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
      callback();
      return;
    }
    const existing = document.getElementById('tgnDynamicHomeLoader');
    if (existing) return;
    const s = document.createElement('script');
    s.id = 'tgnDynamicHomeLoader';
    s.src = './js/home.js?v=' + Date.now();
    s.onload = () => {
      if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
        callback();
      } else {
        const c = document.getElementById('appContainer');
        if (c) c.innerHTML = '<div class="panel-3d" style="padding:1.2rem; color:#fca5a5;">Plik js/home.js został pobrany, ale nie uruchomił HomeComponent (sprawdź składnię pliku).</div>';
      }
    };
    s.onerror = () => {
      const c = document.getElementById('appContainer');
      if (c) c.innerHTML = '<div class="panel-3d" style="padding:1.2rem; color:#fca5a5;">Nie znaleziono pliku ./js/home.js (sprawdź wielkość liter w nazwie pliku na GitHubie).</div>';
    };
    document.head.appendChild(s);
  },

  switchTab: function(tabName) {
    window.ensureAllPortalDataReady();
    const container = document.getElementById('appContainer');
    if (!container) return;

    const promoOverlay = document.getElementById('tgnGlobalPromoOverlay');
    if (promoOverlay && tabName !== 'sklep') promoOverlay.style.display = 'none';

    try {
      if (tabName === 'profile' && typeof ProfileAndBagComponent !== 'undefined') {
        container.style.gridTemplateColumns = "1fr 1.3fr";
        container.innerHTML = ProfileAndBagComponent.render();
      } else {
        container.style.gridTemplateColumns = "1fr";
        if (tabName === 'home') {
          if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
            container.innerHTML = window.HomeComponent.render();
          } else {
            container.innerHTML = '<div class="panel-3d" style="padding:1.5rem; text-align:center; color:var(--text-muted);">Ładowanie Strony Głównej...</div>';
            window.app.ensureHomeLoaded(() => window.app.switchTab('home'));
          }
        }
        else if (tabName === 'sklep' && typeof StoreComponent !== 'undefined') container.innerHTML = StoreComponent.render();
        else if (tabName === 'forum' && typeof ForumComponent !== 'undefined') container.innerHTML = ForumComponent.render();
        else if (tabName === 'pola' && typeof PolishCoursesComponent !== 'undefined') container.innerHTML = PolishCoursesComponent.render();
        else if (tabName === 'wydarzenia' && typeof Events2027Component !== 'undefined') container.innerHTML = Events2027Component.render();
        else if (tabName === 'cpo' && typeof CpoComponent !== 'undefined') container.innerHTML = CpoComponent.render();
        else if (tabName === 'marketplace' && typeof MarketplaceComponent !== 'undefined') container.innerHTML = MarketplaceComponent.render();
        else if (tabName === 'admin') container.innerHTML = window.AdminDashboardComponent.render();
        else if (tabName === 'chat' && typeof ChatComponent !== 'undefined') {
          container.innerHTML = ChatComponent.render();
          setTimeout(window.app.scrollChatToBottom, 50);
        } else if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
          container.innerHTML = window.HomeComponent.render();
        }
      }
    } catch (err) {
      console.error('Błąd renderowania zakładki:', err);
      container.innerHTML = `
        <div class="panel-3d" style="padding:1.3rem; max-width:640px; margin:1rem auto; border-color:#f87171 !important;">
          <strong style="color:#fca5a5; display:block; margin-bottom:0.4rem;">Wystąpił błąd podczas wyświetlania zakładki (${tabName})</strong>
          <p style="font-size:0.76rem; color:var(--text-muted); margin-bottom:0.8rem;">Szczegóły: ${err.message}</p>
          <button type="button" class="btn-mini-tool" style="border-color:var(--accent); color:var(--accent);" onclick="localStorage.removeItem('tgn_home_featured_c2c_v41'); location.reload();">
            Odśwież stronę
          </button>
        </div>
      `;
    } finally {
      document.querySelectorAll('#mainNav button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
      if (typeof StoreComponent !== 'undefined' && StoreComponent.syncGlobalCartDrawer) {
        try { StoreComponent.syncGlobalCartDrawer(); } catch (e) {}
      }
      if (window.FloatingAiWidget && typeof window.FloatingAiWidget.sync === 'function') {
        try { window.FloatingAiWidget.sync(); } catch (e) {}
      }
    }
  },

  changeOrderStatus: function(orderIdx) {
    try {
      const orders = JSON.parse(localStorage.getItem('tgn_orders_db') || '[]');
      if (!orders[orderIdx]) return;
      const statuses = ['Opłacone (W przygotowaniu)', 'Wysłane Kurierem DPD', 'Gotowe do odbioru (TrackMan)', 'Zrealizowane ✓'];
      const currIdx = statuses.indexOf(orders[orderIdx].status);
      orders[orderIdx].status = statuses[(currIdx + 1) % statuses.length];
      localStorage.setItem('tgn_orders_db', JSON.stringify(orders));
      window.app.switchTab('admin');
      window.app.showToast(`Zmieniono status zamówienia #${orders[orderIdx].orderId} na: ${orders[orderIdx].status}`);
    } catch (e) {}
  },

  exportDatabaseJson: function() {
    const dbDump = {
      exportedAt: new Date().toISOString(),
      products: window.AppData.storeProducts,
      forumPosts: window.AppData.forumPosts,
      orders: JSON.parse(localStorage.getItem('tgn_orders_db') || '[]'),
      newsletter: JSON.parse(localStorage.getItem('tgn_newsletter_list') || '[]')
    };
    const blob = new Blob([JSON.stringify(dbDump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tgn_baza_sklep_forum_${Date.now()}.json`;
    a.click();
    window.app.showToast('Pobrano pełną bazę danych (.json)!');
  },

  importDatabaseJson: function(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.products && Array.isArray(parsed.products)) {
          window.AppData.storeProducts = parsed.products;
          localStorage.setItem('tgn_custom_store_products', JSON.stringify(parsed.products));
        }
        if (parsed.forumPosts && Array.isArray(parsed.forumPosts)) {
          window.AppData.forumPosts = parsed.forumPosts;
          window.saveForumToDB();
        }
        if (parsed.orders && Array.isArray(parsed.orders)) {
          localStorage.setItem('tgn_orders_db', JSON.stringify(parsed.orders));
        }
        window.app.switchTab('admin');
        window.app.showToast('Pomyślnie wgrano bazę z pliku JSON!');
      } catch (err) {
        window.app.showToast('Błąd odczytu pliku JSON!');
      }
    };
    reader.readAsText(file);
  },

  openLegalModal: function(docType) {
    const titleEl = document.getElementById('legalModalTitle');
    const bodyEl = document.getElementById('legalModalBody');
    const modal = document.getElementById('legalModalOverlay');
    if (!titleEl || !bodyEl || !modal) return;

    if (docType === 'REGULAMIN') {
      titleEl.textContent = 'Regulamin Sklepu Internetowego i Forum TGN Global Golf';
      bodyEl.innerHTML = `<p><strong>§1. Postanowienia ogólne</strong><br>Sklep internetowy TGN Global Golf prowadzi sprzedaż fabrycznie nowego sprzętu golfowego, używanych kijów w programie CPO (Certified Pre-Owned) oraz piłek golfowych.</p><br><p><strong>§2. Gwarancja CPO</strong><br>Na każdy używany kij w dziale CPO udzielana jest 12-miesięczna rękojmia serwisowa TGN.</p>`;
    } else if (docType === 'ZWROTY') {
      titleEl.textContent = 'Prawo do odstąpienia od umowy (Zwroty 14 dni)';
      bodyEl.innerHTML = `<p>Konsument ma prawo odstąpić od umowy zakupu zawartej na odległość w terminie 14 dni od otrzymania przesyłki (z wyłączeniem produktów personalizowanych).</p>`;
    } else if (docType === 'RODO') {
      titleEl.textContent = 'Polityka Prywatności i Ochrony Danych (RODO)';
      bodyEl.innerHTML = `<p>Dane osobowe przetwarzane są wyłącznie w celu realizacji zamówień sklepowych, obsługi konta gracza na forum oraz wysyłki zamówionego Newslettera.</p>`;
    } else {
      titleEl.textContent = 'Kontakt, Serwis Golfowy & Centrum Fittingu';
      bodyEl.innerHTML = `<p><strong>Infolinia PGA Pro Shop:</strong><br>E-mail: sklep@tgngolf.pl | Tel.: +48 600 000 000 (Pon–Pt 9:00–18:00)</p>`;
    }
    modal.style.display = 'flex';
  },

  closeLegalModal: function() {
    const modal = document.getElementById('legalModalOverlay');
    if (modal) modal.style.display = 'none';
  },

  nextWebSearchPhoto: function(imgElementId, clubName) {
    const imgEl = document.getElementById(imgElementId);
    if (!imgEl || typeof ClubImageEngine === 'undefined') return;
    ClubImageEngine.searchVariantIndex += 1;
    const nextPhotoUrl = ClubImageEngine.buildDirectSearchPhotoUrl(clubName, ClubImageEngine.searchVariantIndex);
    ClubImageEngine.cache[clubName] = nextPhotoUrl;
    imgEl.src = nextPhotoUrl;
    window.app.showToast(`Pobrano kolejne zdjęcie dla: ${clubName}`);
  },

  openGoogleImages: function(clubName) {
    if (typeof ClubImageEngine === 'undefined') return;
    window.open(ClubImageEngine.getGoogleImagesUrl(clubName), '_blank', 'noopener,noreferrer');
  },

  updateLiveClubPreview: function(val, nextVariant = false) {
    clearTimeout(window.app.previewTimer);
    window.app.previewTimer = setTimeout(() => {
      const imgEl = document.getElementById('livePreviewClubImg');
      if (!imgEl || typeof ClubImageEngine === 'undefined') return;
      if (nextVariant) ClubImageEngine.searchVariantIndex += 1;
      const modelText = (val && val.trim().length > 2) ? val.trim() : "Ping G430 Max Driver";
      imgEl.src = ClubImageEngine.buildDirectSearchPhotoUrl(modelText, ClubImageEngine.searchVariantIndex);
    }, 250);
  },

  filterCourses: function(filterKey) {
    window.AppData.activeCourseFilter = filterKey;
    window.app.switchTab('pola');
  },

  searchCourses: function(val) {
    window.AppData.courseSearchQuery = val;
    window.app.switchTab('pola');
    const input = document.getElementById('courseSearchInput');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  },

  logRoundAndRedirect: function(courseName, bookingUrl) {
    const score = Math.floor(Math.random() * 6) + 79;
    window.AppData.user.lastRound = `${score} (${courseName})`;
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.app.showToast(`Zapisano rundę (${score} ud.)! Przekierowanie do: ${courseName}...`);
    if (bookingUrl) window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  },

  openBookingSite: function(courseName, bookingUrl) {
    window.app.showToast(`Otwieranie rezerwacji Tee Time: ${courseName}...`);
    if (bookingUrl) window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  },

  filterEvents: function(cat) {
    window.AppData.activeEventFilter = cat;
    window.app.switchTab('wydarzenia');
  },

  toggleEventRegistration: function(evId) {
    const ev = (window.AppData.events2027 || []).find(e => e.id === evId);
    if (!ev) return;
    ev.registered = !ev.registered;
    ev.spotsLeft += ev.registered ? -1 : 1;
    window.auth.updateHeaderBar();
    window.app.switchTab('wydarzenia');
    window.app.showToast(ev.registered ? `Zapisano na: ${ev.title}` : `Wypisano z wydarzenia: ${ev.title}`);
  },

  filterStore: function(cat) {
    if (typeof StoreComponent !== 'undefined') StoreComponent.setCategory(cat);
  },
  addToCart: function(prodId, useTradeIn) {
    if (typeof StoreComponent !== 'undefined') StoreComponent.addItem(prodId, useTradeIn);
  },
  checkoutStore: function() {
    if (typeof StoreComponent !== 'undefined') StoreComponent.openCartDrawer();
  },

  toggleAddClubLive: function() {
    const box = document.getElementById('addClubLiveBox');
    if (box) box.style.display = box.style.display === 'block' ? 'none' : 'block';
  },

  addClubWithLivePhoto: function() {
    const nameInput = document.getElementById('newClubName');
    const specInput = document.getElementById('newClubSpec');
    const valInput = document.getElementById('newClubVal');
    const customImgInput = document.getElementById('newClubCustomImg');

    const name = nameInput ? nameInput.value.trim().toUpperCase() : '';
    if (!name) {
      window.app.showToast('Wpisz nazwę modelu kija!');
      return;
    }

    const loft = (specInput && specInput.value.trim()) ? specInput.value.trim() : "Specyfikacja Custom Fit";
    const val = (valInput && valInput.value.trim()) ? valInput.value.trim() : "1 950 PLN";
    const customUrl = (customImgInput && customImgInput.value.trim()) ? customImgInput.value.trim() : "";
    const finalImg = customUrl || (typeof ClubImageEngine !== 'undefined' ? ClubImageEngine.buildDirectSearchPhotoUrl(name, ClubImageEngine.searchVariantIndex) : '');

    window.AppData.bag.unshift({
      id: Date.now(), name, loft, val, cpoOffer: "1 500 PLN", speed: "126 mph", smash: "1.44", attack: "+1.5°", cond: "Nowy", imgUrl: finalImg
    });
    try { localStorage.setItem('tgn_user_bag_v33', JSON.stringify(window.AppData.bag)); } catch (e) {}
    window.app.switchTab('profile');
    window.app.showToast('Dodano kij do Twojej torby: ' + name);
  },

  openPhotoZoom: function(title, imgUrl, meta) {
    if (typeof ClubImageEngine !== 'undefined') ClubImageEngine.currentModalClub = title;
    document.getElementById('zoomClubTitle').textContent = title;
    document.getElementById('zoomClubImg').src = imgUrl;
    document.getElementById('zoomClubMeta').textContent = meta;
    document.getElementById('photoZoomModal').style.display = 'flex';
  },

  regenerateModalAiPhoto: function() {
    if (typeof ClubImageEngine === 'undefined' || !ClubImageEngine.currentModalClub) return;
    ClubImageEngine.searchVariantIndex += 1;
    const newUrl = ClubImageEngine.buildDirectSearchPhotoUrl(ClubImageEngine.currentModalClub, ClubImageEngine.searchVariantIndex);
    ClubImageEngine.cache[ClubImageEngine.currentModalClub] = newUrl;
    document.getElementById('zoomClubImg').src = newUrl;
    window.app.showToast('Załadowano kolejne zdjęcie tego modelu!');
  },

  openGoogleImagesForModal: function() {
    if (typeof ClubImageEngine === 'undefined' || !ClubImageEngine.currentModalClub) return;
    window.app.openGoogleImages(ClubImageEngine.currentModalClub);
  },

  closePhotoZoom: function() { document.getElementById('photoZoomModal').style.display = 'none'; },
  openAiModal: function() { document.getElementById('aiModalOverlay').style.display = 'flex'; },
  closeAiModal: function() { document.getElementById('aiModalOverlay').style.display = 'none'; },

  filterForum: function(catKey) {
    window.AppData.activeForumFilter = catKey;
    window.app.switchTab('forum');
  },

  toggleNewThread: function() {
    const box = document.getElementById('newThreadBox');
    if (box) box.style.display = box.style.display === 'block' ? 'none' : 'block';
  },

  createThread: function() {
    const catKey = document.getElementById('newThreadCat')?.value || 'EQUIPMENT';
    const title = document.getElementById('newThreadTitle')?.value.trim();
    const content = document.getElementById('newThreadContent')?.value.trim();
    if (!title || !content) return;

    window.AppData.forumPosts.unshift({
      id: Date.now(), pinned: false, catKey, category: "Dyskusja Społeczności TGN", title,
      author: window.AppData.user.name, badge: "HCP " + window.AppData.user.hcp, badgeClass: "badge-vet",
      date: new Date().toLocaleDateString('pl-PL'), views: "1", likes: 1, content, comments: []
    });
    window.saveForumToDB();
    window.AppData.activeForumFilter = "ALL";
    window.app.switchTab('forum');
    window.app.showToast('Opublikowano nowy wątek na forum!');
  },

  likePost: function(id) {
    const post = (window.AppData.forumPosts || []).find(p => p.id === id);
    if (post) {
      post.likes += 1;
      window.saveForumToDB();
      window.app.switchTab('forum');
      window.app.showToast('Doceniono wpis (+1 pkt reputacji)');
    }
  },

  addComment: function(id) {
    const input = document.getElementById('commInput_' + id);
    const text = input ? input.value.trim() : '';
    if (!text) return;
    const post = (window.AppData.forumPosts || []).find(p => p.id === id);
    if (post) {
      post.comments.push({
        author: window.AppData.user.name,
        badge: "HCP " + window.AppData.user.hcp,
        badgeClass: "badge-vet",
        date: "Dzisiaj",
        text
      });
      window.saveForumToDB();
      window.app.switchTab('forum');
      window.app.showToast('Dodano odpowiedź w wątku!');
    }
  },

  openChat: function(sellerName) {
    if (typeof ChatComponent !== 'undefined') {
      window.app.switchTab('chat');
    } else if (window.FloatingAiWidget) {
      window.FloatingAiWidget.open('CHAT');
    }
    window.app.showToast('Otwarto czat z: ' + sellerName);
  },

  sendChatMessage: function() {
    const input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;
    window.AppData.chatMessages.push({ sender: window.AppData.user.name, text: input.value.trim(), type: "outgoing" });
    input.value = '';
    if (typeof ChatComponent !== 'undefined') {
      document.getElementById('appContainer').innerHTML = ChatComponent.render();
      window.app.scrollChatToBottom();
    }
  },

  scrollChatToBottom: function() {
    const box = document.getElementById('chatMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  },

  showToast: function(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2800);
  }
};

var auth = window.auth;
var app = window.app;
var AdminDashboardComponent = window.AdminDashboardComponent;

document.addEventListener('DOMContentLoaded', () => {
  window.ensureAllPortalDataReady();

  document.querySelectorAll('#mainNav button').forEach(btn => {
    btn.addEventListener('click', () => window.app.switchTab(btn.dataset.tab));
  });

  const logoBtn = document.getElementById('logoBtn');
  if (logoBtn) {
    logoBtn.addEventListener('click', () => {
      if (localStorage.getItem('tgn_user')) window.app.switchTab('home');
    });
  }

  const savedSession = localStorage.getItem('tgn_user');
  if (savedSession) {
    try {
      const parsedUser = JSON.parse(savedSession);
      if (parsedUser && typeof parsedUser === 'object') {
        window.AppData.user = parsedUser;
        if (!window.AppData.user.role) window.AppData.user.role = 'CLIENT';
        window.auth.enterApp();
      } else {
        localStorage.removeItem('tgn_user');
      }
    } catch (e) {
      console.error('Błąd odczytu sesji:', e);
      localStorage.removeItem('tgn_user');
    }
  }
});
/* =========================================================================
   KOSZYK WIDOCZNY WYŁĄCZNIE W ZAKŁADCE SKLEP v45.1
   ========================================================================= */
(function restrictCartToStoreOnly() {
  const isStoreActive = () => {
    const navEl = document.getElementById('mainNav');
    if (!navEl || navEl.style.display === 'none') return false;
    const activeBtn = navEl.querySelector('button.active');
    return !!(activeBtn && activeBtn.dataset.tab === 'sklep');
  };

  const syncCartVisibility = () => {
    const showCart = isStoreActive();
    const fab = document.getElementById('tgnFloatingCartBtn');
    if (fab) fab.style.display = showCart ? 'flex' : 'none';

    const headerCart = document.querySelector('#headerRightInfo span[onclick*="openCartDrawer"]');
    if (headerCart) headerCart.style.display = showCart ? 'inline-block' : 'none';
  };

  if (window.StoreComponent && typeof window.StoreComponent.syncGlobalCartDrawer === 'function') {
    const _origSyncCart = window.StoreComponent.syncGlobalCartDrawer;
    window.StoreComponent.syncGlobalCartDrawer = function() {
      _origSyncCart();
      syncCartVisibility();
    };
  }

  if (window.auth && typeof window.auth.updateHeaderBar === 'function') {
    const _origUpdateHeader = window.auth.updateHeaderBar;
    window.auth.updateHeaderBar = function() {
      _origUpdateHeader();
      syncCartVisibility();
    };
  }

  if (window.app && typeof window.app.switchTab === 'function') {
    const _origSwitchTab = window.app.switchTab;
    window.app.switchTab = function(tabName) {
      _origSwitchTab(tabName);
      syncCartVisibility();
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(syncCartVisibility, 50);
  });
})();
