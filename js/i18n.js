/* =========================================================================
   MODUŁ WIELOJĘZYCZNOŚCI TGN v1.2 — PL / EN / DE + AUTO-TŁUMACZENIE FORUM
   - Przełącznik PL | EN | DE w pasku nawigacji oraz na ekranie logowania
   - Automatyczne tłumaczenie wątków i komentarzy użytkowników na Forum
     (z pamięcią cache w localStorage i przełącznikiem oryginału)
   ========================================================================= */

(function initTgnI18n() {
  const STORAGE_KEY = 'tgn_lang';
  const TR_CACHE_KEY = 'tgn_auto_tr_cache_v1';
  const SUPPORTED = ['pl', 'en', 'de'];

  let trCache = {};
  try {
    const raw = localStorage.getItem(TR_CACHE_KEY);
    if (raw) trCache = JSON.parse(raw) || {};
  } catch (e) {
    trCache = {};
  }

  const saveTrCache = () => {
    try {
      const keys = Object.keys(trCache);
      if (keys.length > 400) {
        keys.slice(0, 100).forEach(k => delete trCache[k]);
      }
      localStorage.setItem(TR_CACHE_KEY, JSON.stringify(trCache));
    } catch (e) {}
  };

  const inFlight = new Map();

  const DICT = {
    pl: {
      nav_home: 'Start',
      nav_sklep: 'Sklep',
      nav_forum: 'Forum',
      nav_marketplace: 'Giełda',
      nav_wydarzenia: 'Kalendarz',
      nav_more: 'Więcej',
      nav_pola: 'Pola',
      nav_pola_full: 'Pola w Polsce (Atlas 25)',
      hdr_guest_tag: 'Pro Shop & Społeczność',
      hdr_search_ph: 'Szukaj sprzętu, ogłoszeń, tematów...',

      auth_sub: 'Zaloguj się do portalu, sklepu oraz swojej cyfrowej torby',
      auth_tab_login: 'Logowanie',
      auth_tab_reg: 'Załóż konto',
      auth_email: 'Adres E-mail',
      auth_pass: 'Hasło',
      auth_btn_login: 'Zaloguj się',
      auth_demo_client: '👤 Wejdź jako Klient',
      auth_demo_admin: '🔑 Wejdź jako Właściciel (Admin)',
      auth_name: 'Imię i Nazwisko',
      auth_city: 'Miasto / Klub macierzysty',
      auth_btn_reg: 'Utwórz Konto Gracza',

      hero_eyebrow: 'TGN GLOBAL GOLF',
      hero_title: 'Pasja. Sprzęt. Społeczność.',
      hero_cta_guest: 'Dołącz do nas',
      hero_cta_user: 'Przeglądaj giełdę',
      hero_members: '+12k członków',
      hero_quote: 'Golf łączy ludzi',

      dock_shop_title: 'Sklep',
      dock_shop_sub: 'Oficjalny Pro Shop',
      dock_c2c_title: 'Giełda C2C',
      dock_c2c_sub: 'Kupuj i sprzedawaj',
      dock_forum_title: 'Forum',
      dock_forum_sub: 'Dyskutuj z nami',
      dock_courses_title: 'Pola',
      dock_courses_sub: 'Atlas pól w Polsce',
      dock_bag_title: 'Moja Torba 3D',
      dock_bag_sub: 'Twój sprzęt',

      c2c_title: 'Wyróżnione',
      c2c_sub: '— Promowane oferty C2C',
      c2c_all_btn: 'Cała giełda',
      c2c_tab: 'Wyróżnione C2C',
      c2c_badge_feat: '★ WYRÓŻNIONE',
      c2c_cond: 'Stan',
      c2c_msg_btn: 'Napisz',
      c2c_msg_tip: 'Napisz do sprzedawcy',

      shop_title: 'Oferty Specjalne',
      shop_sub: '— Promocje i nowości',
      shop_all_btn: 'Zobacz sklep',
      shop_tab: 'Promocje Sklepu',
      shop_badge_promo: 'PROMOCJA',
      shop_badge_new: 'NOWOŚĆ',
      shop_badge_spec: 'OFERTA SPECJALNA',
      shop_ship_24: 'Wysyłka 24h',
      shop_tag_pro: 'Pro Shop',
      shop_cart_btn: 'Koszyk',
      shop_cart_tip: 'Dodaj do koszyka',

      cal_title: 'Kalendarz 2027',
      cal_all_btn: 'Pełny',
      cal_dow_sat: 'SOB',
      cal_spots: 'Wolne miejsca:',
      cal_add_btn: 'Dodaj do kalendarza',
      cal_next_label: 'Następny turniej',

      rank_title: 'Top Użytkownicy',
      rank_all_btn: 'Zobacz ranking',
      rank_you: '(Ty)',
      rank_pts: 'pkt',

      forum_title: 'Forum Golfowe',
      forum_all_btn: 'Zobacz wszystkie',
      forum_tab_new: 'Najnowsze',
      forum_tab_pop: 'Popularne',
      forum_tab_mine: 'Moje tematy',
      forum_tab_rep: 'Odpowiedzi',
      forum_badge_hot: 'Gorący',
      forum_badge_new: 'Nowy',
      forum_badge_std: 'Wątek',
      forum_by: 'przez',
      forum_auto_badge: '🌐 Przetłumaczono (kliknij oryginał)',
      forum_orig_badge: '🌐 Oryginał (kliknij tłumaczenie)',

      mkt_kicker: 'GIEŁDA GRACZY C2C',
      mkt_title: 'Kupuj i sprzedawaj sprzęt bezpośrednio',
      mkt_desc: 'Wystaw swoje kije, torbę lub dalmierz w minutę i rozmawiaj bezpośrednio z innymi golfistami.',
      mkt_s1_t: 'Dodaj ofertę',
      mkt_s1_s: 'Zdjęcia i cena w 60 s',
      mkt_s2_t: 'Czat z graczem',
      mkt_s2_s: 'Szybkie ustalenia',
      mkt_s3_t: 'Wyróżnienie',
      mkt_s3_s: 'Promocja na głównej',
      mkt_btn: 'Przejdź do Giełdy C2C',

      course_kicker: 'POLE MIESIĄCA • ATLAS TGN',
      course_desc: "Mistrzowskie pole Gary'ego Playera — sprawdź raport greenów i zarezerwuj Tee Time.",
      course_holes: '18 dołków • Par 72',
      course_btn: 'Otwórz Atlas Pól',

      chat_btn: 'Czat Live',
      chat_head: 'Czat Graczy & Support',
      chat_welcome: 'Witamy na czacie TGN! Masz pytanie o ogłoszenie na giełdzie lub zamówienie ze sklepu?',
      chat_chip_1: 'Ktoś gra w weekend?',
      chat_chip_2: 'Pytanie o wysyłkę ze sklepu',
      chat_ph: 'Napisz wiadomość...',
      send_btn: 'Wyślij',

      foot_sub: 'Bezpieczne płatności: BLIK • Przelewy24 • Visa / Mastercard • Dostawa: Kurier DPD Dłużyca / InPost Paczkomaty',
      foot_terms: '📜 Regulamin Sklepu i Forum',
      foot_returns: '🔄 Zwroty i Reklamacje (14 dni)',
      foot_gdpr: '🔒 Polityka Prywatności (RODO)',
      foot_contact: '📞 Kontakt & Obsługa Sklepu'
    },

    en: {
      nav_home: 'Home',
      nav_sklep: 'Shop',
      nav_forum: 'Forum',
      nav_marketplace: 'Market',
      nav_wydarzenia: 'Calendar',
      nav_more: 'More',
      nav_pola: 'Courses',
      nav_pola_full: 'Golf Courses (Atlas 25)',
      hdr_guest_tag: 'Pro Shop & Community',
      hdr_search_ph: 'Search gear, listings, forum topics...',

      auth_sub: 'Sign in to the portal, Pro Shop, and your digital 3D golf bag',
      auth_tab_login: 'Sign In',
      auth_tab_reg: 'Create Account',
      auth_email: 'Email Address',
      auth_pass: 'Password',
      auth_btn_login: 'Sign In',
      auth_demo_client: '👤 Enter as Player',
      auth_demo_admin: '🔑 Enter as Owner (Admin)',
      auth_name: 'Full Name',
      auth_city: 'City / Home Club',
      auth_btn_reg: 'Create Player Account',

      hero_eyebrow: 'TGN GLOBAL GOLF',
      hero_title: 'Passion. Gear. Community.',
      hero_cta_guest: 'Join us',
      hero_cta_user: 'Browse market',
      hero_members: '+12k members',
      hero_quote: 'Golf connects people',

      dock_shop_title: 'Shop',
      dock_shop_sub: 'Official Pro Shop',
      dock_c2c_title: 'C2C Market',
      dock_c2c_sub: 'Buy & sell gear',
      dock_forum_title: 'Forum',
      dock_forum_sub: 'Join discussions',
      dock_courses_title: 'Courses',
      dock_courses_sub: 'Golf course atlas',
      dock_bag_title: 'My 3D Bag',
      dock_bag_sub: 'Your golf gear',

      c2c_title: 'Featured',
      c2c_sub: '— Promoted C2C listings',
      c2c_all_btn: 'Full market',
      c2c_tab: 'Featured C2C',
      c2c_badge_feat: '★ FEATURED',
      c2c_cond: 'Cond.',
      c2c_msg_btn: 'Message',
      c2c_msg_tip: 'Message the seller',

      shop_title: 'Special Offers',
      shop_sub: '— Deals & new arrivals',
      shop_all_btn: 'View shop',
      shop_tab: 'Shop Deals',
      shop_badge_promo: 'DEAL',
      shop_badge_new: 'NEW IN',
      shop_badge_spec: 'SPECIAL OFFER',
      shop_ship_24: '24h shipping',
      shop_tag_pro: 'Pro Shop',
      shop_cart_btn: 'Add',
      shop_cart_tip: 'Add to cart',

      cal_title: 'Calendar 2027',
      cal_all_btn: 'Full',
      cal_dow_sat: 'SAT',
      cal_spots: 'Spots left:',
      cal_add_btn: 'Add to calendar',
      cal_next_label: 'Next tournament',

      rank_title: 'Top Players',
      rank_all_btn: 'Leaderboard',
      rank_you: '(You)',
      rank_pts: 'pts',

      forum_title: 'Golf Forum',
      forum_all_btn: 'View all',
      forum_tab_new: 'Latest',
      forum_tab_pop: 'Popular',
      forum_tab_mine: 'My topics',
      forum_tab_rep: 'Replies',
      forum_badge_hot: 'Hot',
      forum_badge_new: 'New',
      forum_badge_std: 'Thread',
      forum_by: 'by',
      forum_auto_badge: '🌐 Auto-translated (show original)',
      forum_orig_badge: '🌐 Original (show translation)',

      mkt_kicker: 'PLAYER MARKETPLACE C2C',
      mkt_title: 'Buy and sell golf gear directly',
      mkt_desc: 'List your clubs, bag, or rangefinder in a minute and chat directly with fellow golfers.',
      mkt_s1_t: 'Post listing',
      mkt_s1_s: 'Photos & price in 60s',
      mkt_s2_t: 'Direct chat',
      mkt_s2_s: 'Talk to the buyer',
      mkt_s3_t: 'Promote ad',
      mkt_s3_s: 'Homepage spotlight',
      mkt_btn: 'Open C2C Market',

      course_kicker: 'COURSE OF THE MONTH • TGN ATLAS',
      course_desc: 'Gary Player championship course — check green speed reports and book your Tee Time.',
      course_holes: '18 holes • Par 72',
      course_btn: 'Open Course Atlas',

      chat_btn: 'Live Chat',
      chat_head: 'Players & Support Chat',
      chat_welcome: 'Welcome to TGN Live Chat! Have a question about a listing or shop order?',
      chat_chip_1: 'Anyone playing this weekend?',
      chat_chip_2: 'Shop shipping question',
      chat_ph: 'Write a message...',
      send_btn: 'Send',

      foot_sub: 'Secure payments: BLIK • Przelewy24 • Visa / Mastercard • Delivery: DPD Oversize Courier / InPost Lockers',
      foot_terms: '📜 Terms & Conditions',
      foot_returns: '🔄 Returns & Claims (14 days)',
      foot_gdpr: '🔒 Privacy Policy (GDPR)',
      foot_contact: '📞 Contact & Shop Support'
    },

    de: {
      nav_home: 'Start',
      nav_sklep: 'Shop',
      nav_forum: 'Forum',
      nav_marketplace: 'Börse',
      nav_wydarzenia: 'Kalender',
      nav_more: 'Mehr',
      nav_pola: 'Plätze',
      nav_pola_full: 'Golfplätze (Atlas 25)',
      hdr_guest_tag: 'Pro Shop & Community',
      hdr_search_ph: 'Ausrüstung, Inserate, Themen suchen...',

      auth_sub: 'Melde dich im Portal, Pro Shop und deinem digitalen 3D-Bag an',
      auth_tab_login: 'Anmelden',
      auth_tab_reg: 'Konto erstellen',
      auth_email: 'E-Mail-Adresse',
      auth_pass: 'Passwort',
      auth_btn_login: 'Anmelden',
      auth_demo_client: '👤 Als Spieler starten',
      auth_demo_admin: '🔑 Als Inhaber (Admin)',
      auth_name: 'Vor- und Nachname',
      auth_city: 'Stadt / Heimatclub',
      auth_btn_reg: 'Spielerkonto erstellen',

      hero_eyebrow: 'TGN GLOBAL GOLF',
      hero_title: 'Leidenschaft. Ausrüstung. Community.',
      hero_cta_guest: 'Jetzt beitreten',
      hero_cta_user: 'Börse entdecken',
      hero_members: '+12k Mitglieder',
      hero_quote: 'Golf verbindet Menschen',

      dock_shop_title: 'Shop',
      dock_shop_sub: 'Offizieller Pro Shop',
      dock_c2c_title: 'C2C-Börse',
      dock_c2c_sub: 'Kaufen & verkaufen',
      dock_forum_title: 'Forum',
      dock_forum_sub: 'Mitdiskutieren',
      dock_courses_title: 'Plätze',
      dock_courses_sub: 'Golfplatz-Atlas',
      dock_bag_title: 'Mein 3D-Bag',
      dock_bag_sub: 'Deine Ausrüstung',

      c2c_title: 'Top-Angebote',
      c2c_sub: '— Hervorgehobene C2C-Inserate',
      c2c_all_btn: 'Zur Börse',
      c2c_tab: 'C2C Top-Angebote',
      c2c_badge_feat: '★ EMPFOHLEN',
      c2c_cond: 'Zust.',
      c2c_msg_btn: 'Schreiben',
      c2c_msg_tip: 'Verkäufer kontaktieren',

      shop_title: 'Sonderangebote',
      shop_sub: '— Aktionen & Neuheiten',
      shop_all_btn: 'Zum Shop',
      shop_tab: 'Shop-Aktionen',
      shop_badge_promo: 'AKTION',
      shop_badge_new: 'NEUHEIT',
      shop_badge_spec: 'SONDERANGEBOT',
      shop_ship_24: '24h-Versand',
      shop_tag_pro: 'Pro Shop',
      shop_cart_btn: 'Warenkorb',
      shop_cart_tip: 'In den Warenkorb',

      cal_title: 'Kalender 2027',
      cal_all_btn: 'Alle',
      cal_dow_sat: 'SA',
      cal_spots: 'Freie Plätze:',
      cal_add_btn: 'Zum Kalender',
      cal_next_label: 'Nächstes Turnier',

      rank_title: 'Top-Spieler',
      rank_all_btn: 'Rangliste',
      rank_you: '(Du)',
      rank_pts: 'Pkt.',

      forum_title: 'Golf-Forum',
      forum_all_btn: 'Alle ansehen',
      forum_tab_new: 'Neueste',
      forum_tab_pop: 'Beliebt',
      forum_tab_mine: 'Meine Themen',
      forum_tab_rep: 'Antworten',
      forum_badge_hot: 'Heiß',
      forum_badge_new: 'Neu',
      forum_badge_std: 'Beitrag',
      forum_by: 'von',
      forum_auto_badge: '🌐 Automatisch übersetzt (Original)',
      forum_orig_badge: '🌐 Original (Übersetzung zeigen)',

      mkt_kicker: 'SPIELER-BÖRSE C2C',
      mkt_title: 'Golfausrüstung direkt kaufen & verkaufen',
      mkt_desc: 'Inseriere Schläger, Bag oder Entfernungsmesser in einer Minute und schreibe direkt mit anderen Golfern.',
      mkt_s1_t: 'Inserat erstellen',
      mkt_s1_s: 'Fotos & Preis in 60 Sek.',
      mkt_s2_t: 'Direkt-Chat',
      mkt_s2_s: 'Kontakt zum Käufer',
      mkt_s3_t: 'Hervorheben',
      mkt_s3_s: 'Startseiten-Spotlight',
      mkt_btn: 'Zur C2C-Börse',

      course_kicker: 'PLATZ DES MONATS • TGN ATLAS',
      course_desc: 'Gary-Player-Meisterschaftsplatz — Grün-Berichte prüfen und Tee Time buchen.',
      course_holes: '18 Löcher • Par 72',
      course_btn: 'Platz-Atlas öffnen',

      chat_btn: 'Live-Chat',
      chat_head: 'Spieler- & Support-Chat',
      chat_welcome: 'Willkommen im TGN Live-Chat! Fragen zu einem Inserat oder deiner Bestellung?',
      chat_chip_1: 'Spielt jemand am Wochenende?',
      chat_chip_2: 'Frage zum Versand',
      chat_ph: 'Nachricht schreiben...',
      send_btn: 'Senden',

      foot_sub: 'Sichere Zahlung: BLIK • Przelewy24 • Visa / Mastercard • Versand: DPD Sperrgut-Kurier / InPost',
      foot_terms: '📜 AGB & Forenregeln',
      foot_returns: '🔄 Rückgabe & Reklamation (14 Tage)',
      foot_gdpr: '🔒 Datenschutz (DSGVO)',
      foot_contact: '📞 Kontakt & Shop-Support'
    }
  };

  window.TGN_I18N = {
    _applying: false,

    getLang: function() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && SUPPORTED.includes(saved)) return saved;
      } catch (e) {}
      return 'pl';
    },

    t: function(key, fallback) {
      const lang = this.getLang();
      const pack = DICT[lang] || DICT.pl;
      if (Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
      if (Object.prototype.hasOwnProperty.call(DICT.pl, key)) return DICT.pl[key];
      return fallback !== undefined ? fallback : key;
    },

    /* Automatyczne tłumaczenie dowolnego tekstu (wątków i komentarzy) przez API + cache */
    translateText: async function(text, targetLang) {
      const clean = String(text || '').trim();
      const lang = targetLang || this.getLang();
      if (!clean || clean.length < 2) return clean;

      const cacheKey = `${lang}::${clean}`;
      if (Object.prototype.hasOwnProperty.call(trCache, cacheKey)) {
        return trCache[cacheKey];
      }
      if (inFlight.has(cacheKey)) {
        return inFlight.get(cacheKey);
      }

      const promise = (async () => {
        try {
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(clean)}`;
          const res = await fetch(url);
          if (!res.ok) return clean;
          const data = await res.json();
          if (Array.isArray(data) && Array.isArray(data[0])) {
            const translated = data[0].map(part => (Array.isArray(part) && part[0]) ? part[0] : '').join('').trim();
            if (translated) {
              trCache[cacheKey] = translated;
              saveTrCache();
              return translated;
            }
          }
        } catch (e) {}
        return clean;
      })();

      inFlight.set(cacheKey, promise);
      try {
        return await promise;
      } finally {
        inFlight.delete(cacheKey);
      }
    },

    /* Skanuje wyrenderowane treści Forum i automatycznie tłumaczy tytuły, opisy i komentarze */
    autoTranslateForumDOM: function(rootEl) {
      const lang = this.getLang();
      const container = rootEl || document.getElementById('appContainer');
      if (!container) return;

      const selectors = [
        '[data-tgn-auto-tr]',
        '.forum-post-title',
        '.forum-post-content',
        '.forum-post-body',
        '.forum-comment-text',
        '.comment-body',
        '.post-content',
        '.tgn-v79-ftitle'
      ].join(',');

      const nodes = container.querySelectorAll(selectors);
      nodes.forEach((el) => {
        if (!el || el.children.length > 0) return;
        const currentText = el.textContent.trim();
        if (!currentText || currentText.length < 3) return;

        if (!el.dataset.tgnOrigText) {
          el.dataset.tgnOrigText = currentText;
        }
        const origText = el.dataset.tgnOrigText;
        if (el.dataset.tgnLastLang === lang) return;
        el.dataset.tgnLastLang = lang;

        this.translateText(origText, lang).then((translated) => {
          if (!el.isConnected) return;
          if (this.getLang() !== lang) return;

          if (translated && translated.toLowerCase() !== origText.toLowerCase()) {
            el.textContent = translated;
            el.dataset.tgnShowingTranslated = '1';

            if (!el.classList.contains('tgn-v79-ftitle')) {
              let pill = el.parentElement && el.parentElement.querySelector('.tgn-auto-tr-pill');
              if (!pill && el.parentElement) {
                pill = document.createElement('span');
                pill.className = 'tgn-auto-tr-pill';
                pill.onclick = (ev) => {
                  ev.stopPropagation();
                  const isTr = el.dataset.tgnShowingTranslated === '1';
                  el.textContent = isTr ? origText : translated;
                  el.dataset.tgnShowingTranslated = isTr ? '0' : '1';
                  pill.textContent = isTr ? this.t('forum_orig_badge') : this.t('forum_auto_badge');
                };
                el.insertAdjacentElement('afterend', pill);
              }
              if (pill) pill.textContent = this.t('forum_auto_badge');
            }
          } else {
            el.textContent = origText;
            const oldPill = el.parentElement && el.parentElement.querySelector('.tgn-auto-tr-pill');
            if (oldPill) oldPill.remove();
          }
        });
      });
    },

    setLang: function(lang) {
      const next = SUPPORTED.includes(lang) ? lang : 'pl';
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      document.documentElement.lang = next;
      this.applyToChrome();

      if (window.FloatingAiWidget && window.FloatingAiWidget.isOpen) {
        window.FloatingAiWidget.renderPopup();
      }
      if (window.FloatingAiWidget) {
        window.FloatingAiWidget.sync();
      }

      if (window.app && typeof window.app.switchTab === 'function') {
        const activeBtn = document.querySelector('#mainNav .tgn-nav-btn.active[data-tab]');
        const currentTab = (window.app.currentTab) || (activeBtn ? activeBtn.getAttribute('data-tab') : 'home');
        window.app.switchTab(currentTab);
      }

      setTimeout(() => this.autoTranslateForumDOM(), 80);
    },

    buildSwitcherHTML: function(idAttr) {
      const cur = this.getLang();
      return `
        <div id="${idAttr}" class="tgn-lang-sw" role="group" aria-label="Language switcher">
          ${SUPPORTED.map(code => `
            <button type="button" class="tgn-lang-btn ${cur === code ? 'active' : ''}" onclick="event.stopPropagation(); window.TGN_I18N.setLang('${code}')">${code.toUpperCase()}</button>
          `).join('')}
        </div>
      `;
    },

    injectStyles: function() {
      if (document.getElementById('tgnI18nStyles')) return;
      const st = document.createElement('style');
      st.id = 'tgnI18nStyles';
      st.textContent = `
        .tgn-lang-sw {
          display: inline-flex;
          align-items: center;
          background: rgba(4, 20, 14, 0.78);
          border: 1px solid rgba(204, 164, 84, 0.34);
          border-radius: 999px;
          padding: 2px;
          gap: 2px;
          flex-shrink: 0;
        }
        .tgn-lang-btn {
          background: transparent;
          border: none;
          color: #b5c6bd;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.4px;
          padding: 0.24rem 0.52rem;
          border-radius: 999px;
          cursor: pointer;
          line-height: 1;
          transition: background 0.16s ease, color 0.16s ease;
        }
        .tgn-lang-btn:hover { color: #f3f6f4; }
        .tgn-lang-btn.active {
          background: linear-gradient(135deg, #f5df9e, #cca454);
          color: #061d14;
        }
        .tgn-auto-tr-pill {
          display: inline-block;
          margin-top: 4px;
          font-size: 0.66rem;
          font-weight: 700;
          color: #cca454;
          background: rgba(204, 164, 84, 0.1);
          border: 1px solid rgba(204, 164, 84, 0.28);
          border-radius: 999px;
          padding: 2px 8px;
          cursor: pointer;
        }
        .tgn-auto-tr-pill:hover {
          background: rgba(204, 164, 84, 0.22);
          color: #f5df9e;
        }
        #tgnLangSwitcherAuth {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 10;
        }
        #authScreen .auth-panel { position: relative; }
        @media (max-width: 600px) {
          .tgn-lang-btn { font-size: 0.6rem; padding: 0.22rem 0.42rem; }
        }
      `;
      document.head.appendChild(st);
    },

    applyToChrome: function() {
      if (this._applying) return;
      this._applying = true;
      try {
        this.injectStyles();
        const cur = this.getLang();
        document.documentElement.lang = cur;

        const hdrRight = document.getElementById('headerRightInfo');
        if (hdrRight) {
          let existing = document.getElementById('tgnLangSwitcherHeader');
          if (!existing) {
            hdrRight.insertAdjacentHTML('afterbegin', this.buildSwitcherHTML('tgnLangSwitcherHeader'));
          } else {
            existing.querySelectorAll('.tgn-lang-btn').forEach(b => {
              b.classList.toggle('active', b.textContent.trim().toLowerCase() === cur);
            });
          }
          const guestTag = hdrRight.querySelector('.tgn-hdr-guest-tag');
          if (guestTag) guestTag.textContent = this.t('hdr_guest_tag');

          hdrRight.querySelectorAll('input[type="text"]').forEach(inp => {
            inp.placeholder = this.t('hdr_search_ph');
          });
        }

        const authPanel = document.querySelector('#authScreen .auth-panel');
        if (authPanel) {
          let existingAuth = document.getElementById('tgnLangSwitcherAuth');
          if (!existingAuth) {
            authPanel.insertAdjacentHTML('afterbegin', this.buildSwitcherHTML('tgnLangSwitcherAuth'));
          } else {
            existingAuth.querySelectorAll('.tgn-lang-btn').forEach(b => {
              b.classList.toggle('active', b.textContent.trim().toLowerCase() === cur);
            });
          }
          const subP = authPanel.querySelector('p');
          if (subP) subP.textContent = this.t('auth_sub');
          const tLogin = document.getElementById('tabLoginBtn');
          if (tLogin) tLogin.textContent = this.t('auth_tab_login');
          const tReg = document.getElementById('tabRegisterBtn');
          if (tReg) tReg.textContent = this.t('auth_tab_reg');
          const bLogin = document.getElementById('btnLoginSubmit');
          if (bLogin) bLogin.textContent = this.t('auth_btn_login');
          const bClient = document.getElementById('btnLoginClient');
          if (bClient) bClient.textContent = this.t('auth_demo_client');
          const bAdmin = document.getElementById('btnLoginAdmin');
          if (bAdmin) bAdmin.textContent = this.t('auth_demo_admin');
          const bReg = document.getElementById('btnRegSubmit');
          if (bReg) bReg.textContent = this.t('auth_btn_reg');
        }

        const navMap = {
          home: 'nav_home',
          sklep: 'nav_sklep',
          forum: 'nav_forum',
          marketplace: 'nav_marketplace',
          wydarzenia: 'nav_wydarzenia',
          pola: 'nav_pola'
        };
        Object.keys(navMap).forEach(tab => {
          document.querySelectorAll(`#mainNav .tgn-nav-btn[data-tab="${tab}"] span`).forEach(sp => {
            sp.textContent = this.t(navMap[tab]);
          });
        });

        const moreSpan = document.querySelector('#tgnMoreToggleBtn span');
        if (moreSpan) moreSpan.textContent = this.t('nav_more');

        const ddPola = document.querySelector('#tgnMoreDropdown .tgn-dd-item[data-tab="pola"] span');
        if (ddPola) ddPola.textContent = this.t('nav_pola_full');

        const mobInp = document.getElementById('tgnMobSearchInput');
        if (mobInp) mobInp.placeholder = this.t('hdr_search_ph');

        const footer = document.getElementById('mainFooter');
        if (footer) {
          const spanSub = footer.querySelector('div > span');
          if (spanSub) spanSub.textContent = this.t('foot_sub');
          const links = footer.querySelectorAll('a');
          if (links[0]) links[0].textContent = this.t('foot_terms');
          if (links[1]) links[1].textContent = this.t('foot_returns');
          if (links[2]) links[2].textContent = this.t('foot_gdpr');
          if (links[3]) links[3].textContent = this.t('foot_contact');
        }
      } finally {
        this._applying = false;
      }
    }
  };

  window.t = function(key, fallback) {
    return window.TGN_I18N.t(key, fallback);
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.TGN_I18N.applyToChrome();

    const hdrRight = document.getElementById('headerRightInfo');
    if (hdrRight && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        if (!document.getElementById('tgnLangSwitcherHeader')) {
          window.TGN_I18N.applyToChrome();
        }
      });
      obs.observe(hdrRight, { childList: true });
    }

    // Automatyczne tłumaczenie nowych wątków i komentarzy na Forum po dodaniu lub zmianie języka
    const appCont = document.getElementById('appContainer');
    if (appCont && typeof MutationObserver !== 'undefined') {
      let trTimer = null;
      const forumObs = new MutationObserver(() => {
        clearTimeout(trTimer);
        trTimer = setTimeout(() => window.TGN_I18N.autoTranslateForumDOM(appCont), 120);
      });
      forumObs.observe(appCont, { childList: true, subtree: true });
    }
  });
})();
