/* =========================================================================
   MODUŁ MARKETPLACE C2C v50.1 — ROYAL BOTTLE & BRUSHED GOLD EDITION
   - Kompatybilność z MarketComponent oraz MarketplaceComponent w app.js
   - Spójna estetyka ze Stroną Główną: butelkowa zieleń, szczotkowane złoto,
     satynowa kość słoniowa i przydymione studio za sprzętem
   - Pełna obsługa języków PL / EN / DE oraz wyróżniania na Stronie Głównej
   ========================================================================= */

(function loadMarketStylesV501() {
  const old = document.getElementById('tgnMarketV50Styles') || document.getElementById('tgnMarketV501Styles');
  if (old) old.remove();

  const style = document.createElement('style');
  style.id = 'tgnMarketV501Styles';
  style.textContent = `
    body:has(.tgn-mkt-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
      background: linear-gradient(135deg, #f5df9e, #cca454) !important;
      color: #061d14 !important;
      border-color: #f5df9e !important;
      box-shadow: 0 4px 14px rgba(204, 164, 84, 0.35) !important;
    }
    body:has(.tgn-mkt-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: #061d14 !important;
      filter: none !important;
    }

    .tgn-mkt-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0.4rem 0 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.05rem;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      color: #dce5e0;
      box-sizing: border-box;
    }

    .tgn-mkt-hero {
      position: relative;
      background:
        radial-gradient(ellipse 65% 80% at 95% 10%, rgba(204, 164, 84, 0.14), transparent 60%),
        radial-gradient(ellipse 60% 70% at 5% 95%, rgba(18, 108, 76, 0.32), transparent 65%),
        linear-gradient(164deg, rgba(11, 46, 33, 0.92) 0%, rgba(5, 24, 17, 0.98) 100%);
      border: 1px solid rgba(204, 164, 84, 0.28);
      border-top-color: rgba(245, 223, 158, 0.36);
      border-radius: 18px;
      padding: 1.25rem 1.4rem;
      box-shadow: 0 20px 44px -14px rgba(0, 0, 0, 0.7);
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .tgn-mkt-hero::before {
      content: "";
      position: absolute;
      top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(204, 164, 84, 0.55), rgba(243, 246, 244, 0.65), rgba(204, 164, 84, 0.55), transparent);
      pointer-events: none;
    }

    .tgn-mkt-top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.9rem;
      flex-wrap: wrap;
    }
    .tgn-mkt-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #cca454;
      margin-bottom: 0.22rem;
    }
    .tgn-mkt-h1 {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: clamp(1.45rem, 2.5vw, 2rem);
      font-weight: 700;
      color: #f3f6f4;
      margin: 0;
      line-height: 1.15;
    }
    .tgn-mkt-sub {
      font-size: 0.8rem;
      color: #c2d4cb;
      margin: 0.25rem 0 0;
    }

    .tgn-mkt-gold-btn {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 50%, #a37b2e 100%);
      color: #061d14;
      border: 1px solid rgba(255, 245, 214, 0.8);
      border-radius: 999px;
      padding: 0.64rem 1.35rem;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      white-space: nowrap;
      box-shadow: 0 0 22px rgba(211, 171, 89, 0.3), 0 8px 20px rgba(0, 0, 0, 0.45);
      transition: transform 0.18s ease, filter 0.18s ease;
    }
    .tgn-mkt-gold-btn:hover {
      transform: translateY(-2px);
      filter: brightness(1.07);
    }

    .tgn-mkt-controls {
      display: grid;
      grid-template-columns: minmax(0, 1.8fr) minmax(0, 0.8fr);
      gap: 0.65rem;
    }
    .tgn-mkt-search {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      background: rgba(4, 20, 14, 0.72);
      border: 1px solid rgba(223, 232, 227, 0.2);
      border-radius: 12px;
      padding: 0.54rem 0.85rem;
      transition: border-color 0.18s;
    }
    .tgn-mkt-search:focus-within { border-color: #cca454; }
    .tgn-mkt-search svg { color: #cca454; flex-shrink: 0; }
    .tgn-mkt-search input {
      width: 100%;
      background: transparent;
      border: none;
      color: #f3f6f4;
      font-size: 0.82rem;
      outline: none;
    }
    .tgn-mkt-search input::placeholder { color: #95ada1; }

    .tgn-mkt-select {
      background: rgba(4, 20, 14, 0.78);
      border: 1px solid rgba(223, 232, 227, 0.2);
      border-radius: 12px;
      padding: 0.54rem 0.85rem;
      color: #f3f6f4;
      font-size: 0.8rem;
      font-weight: 600;
      outline: none;
      cursor: pointer;
    }
    .tgn-mkt-select option { background: #07261b; color: #f3f6f4; }

    .tgn-mkt-cats {
      display: flex;
      align-items: center;
      gap: 0.48rem;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 2px;
    }
    .tgn-mkt-cats::-webkit-scrollbar { display: none; }
    .tgn-mkt-cat-pill {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(223, 232, 227, 0.18);
      color: #c2d4cb;
      border-radius: 999px;
      padding: 0.36rem 0.92rem;
      font-size: 0.75rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: 0.16s;
    }
    .tgn-mkt-cat-pill:hover {
      color: #f3f6f4;
      border-color: rgba(245, 223, 158, 0.5);
    }
    .tgn-mkt-cat-pill.active {
      background: #ede7d8;
      color: #061d14;
      border-color: #ede7d8;
      font-weight: 800;
    }

    .tgn-mkt-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.05rem;
    }

    .tgn-mkt-card {
      background:
        radial-gradient(ellipse 90% 55% at 50% 0%, rgba(245, 223, 158, 0.08), transparent 70%),
        linear-gradient(180deg, #10422f 0%, #061f15 100%);
      border: 1px solid rgba(223, 232, 227, 0.18);
      border-radius: 17px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 16px 34px rgba(0, 0, 0, 0.54);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-mkt-card.is-featured {
      border-color: rgba(204, 164, 84, 0.58);
      box-shadow: 0 18px 38px rgba(0, 0, 0, 0.62), 0 0 22px rgba(204, 164, 84, 0.16);
    }
    .tgn-mkt-card:hover {
      transform: translateY(-4px);
      border-color: #f5df9e;
      box-shadow: 0 22px 44px rgba(0, 0, 0, 0.68), 0 0 26px rgba(245, 223, 158, 0.2);
    }

    .tgn-mkt-stage {
      position: relative;
      width: 100%;
      height: 215px;
      background: radial-gradient(ellipse 72% 68% at 50% 45%, #b6c4bd 0%, #6f887c 56%, #1f3c30 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1px solid rgba(204, 164, 84, 0.28);
      box-shadow: inset 0 0 28px rgba(4, 20, 14, 0.56);
      cursor: zoom-in;
    }
    .tgn-mkt-stage img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 12px;
      mix-blend-mode: multiply;
      filter: contrast(1.12) brightness(1.04);
      transition: transform 0.28s ease;
    }
    .tgn-mkt-card:hover .tgn-mkt-stage img { transform: scale(1.06); }

    .tgn-mkt-badge-cond {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(5, 24, 17, 0.94);
      color: #f5df9e;
      border: 1px solid rgba(204, 164, 84, 0.62);
      font-size: 0.72rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      backdrop-filter: blur(6px);
    }
    .tgn-mkt-badge-feat {
      position: absolute;
      top: 10px;
      left: 10px;
      background: linear-gradient(135deg, #f6e3ac 0%, #cca454 100%);
      color: #061d14;
      border: 1px solid rgba(255, 250, 232, 0.8);
      font-size: 0.68rem;
      font-weight: 900;
      padding: 4px 10px;
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    }
    .tgn-mkt-zoom-hint {
      position: absolute;
      bottom: 9px;
      right: 9px;
      background: rgba(4, 20, 14, 0.78);
      color: #ede7d8;
      border: 1px solid rgba(223, 232, 227, 0.24);
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 0.65rem;
      font-weight: 700;
      backdrop-filter: blur(6px);
    }

    .tgn-mkt-body {
      padding: 1rem 1.08rem 1.05rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      gap: 0.75rem;
    }
    .tgn-mkt-meta-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      font-size: 0.71rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: #cca454;
      margin-bottom: 0.25rem;
    }
    .tgn-mkt-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: #ede7d8;
      line-height: 1.32;
      margin: 0 0 0.42rem;
      word-break: break-word;
    }
    .tgn-mkt-desc {
      font-size: 0.81rem;
      color: #c2d4cb;
      line-height: 1.44;
      margin: 0 0 0.65rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .tgn-mkt-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.38rem;
    }
    .tgn-mkt-pill {
      font-size: 0.71rem;
      font-weight: 600;
      color: #dce5e0;
      background: rgba(4, 20, 14, 0.66);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-radius: 7px;
      padding: 3px 9px;
    }
    .tgn-mkt-pill.emerald {
      background: rgba(18, 94, 66, 0.48);
      border-color: rgba(127, 209, 174, 0.38);
      color: #ede7d8;
    }

    .tgn-mkt-foot {
      padding-top: 0.75rem;
      border-top: 1px solid rgba(223, 232, 227, 0.12);
      display: flex;
      flex-direction: column;
      gap: 0.62rem;
    }
    .tgn-mkt-price-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .tgn-mkt-price {
      font-size: 1.32rem;
      font-weight: 800;
      color: #f2da96;
      letter-spacing: -0.3px;
    }
    .tgn-mkt-seller {
      font-size: 0.75rem;
      color: #95ada1;
      font-weight: 600;
    }

    .tgn-mkt-actions {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 0.5rem;
    }
    .tgn-mkt-btn-chat {
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 55%, #a37b2e 100%);
      color: #061d14;
      border: 1px solid rgba(255, 245, 214, 0.78);
      border-radius: 999px;
      padding: 0.54rem 1rem;
      font-size: 0.8rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.16s, filter 0.16s;
    }
    .tgn-mkt-btn-chat:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
    }
    .tgn-mkt-btn-prom {
      background: rgba(255, 255, 255, 0.06);
      color: #f5df9e;
      border: 1px solid rgba(204, 164, 84, 0.45);
      border-radius: 999px;
      padding: 0.54rem 0.88rem;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      white-space: nowrap;
      transition: 0.16s;
    }
    .tgn-mkt-btn-prom:hover,
    .tgn-mkt-btn-prom.active {
      background: rgba(204, 164, 84, 0.22);
      border-color: #f5df9e;
    }

    #tgnMktAddModal {
      position: fixed;
      inset: 0;
      background: rgba(2, 12, 8, 0.86);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0.85rem;
    }
    .tgn-mkt-modal-card {
      width: 100%;
      max-width: 520px;
      max-height: 90dvh;
      overflow-y: auto;
      background: #07261b;
      border: 1px solid rgba(204, 164, 84, 0.5);
      border-radius: 18px;
      padding: 1.3rem 1.4rem;
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.92);
    }
    .tgn-mkt-form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.65rem;
      margin: 0.9rem 0;
    }
    .tgn-mkt-form-grid label {
      display: block;
      font-size: 0.66rem;
      font-weight: 700;
      text-transform: uppercase;
      color: #95ada1;
      margin-bottom: 4px;
    }
    .tgn-mkt-form-grid input,
    .tgn-mkt-form-grid select,
    .tgn-mkt-form-grid textarea {
      width: 100%;
      background: rgba(223, 232, 227, 0.08);
      border: 1px solid rgba(223, 232, 227, 0.22);
      border-radius: 9px;
      padding: 0.52rem 0.68rem;
      color: #f3f6f4;
      font-size: 0.8rem;
      outline: none;
      box-sizing: border-box;
    }
    .tgn-mkt-form-grid select option { background: #07261b; color: #f3f6f4; }
    .tgn-mkt-check-row {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(204, 164, 84, 0.12);
      border: 1px solid rgba(204, 164, 84, 0.36);
      border-radius: 10px;
      padding: 0.62rem 0.78rem;
      margin-bottom: 0.95rem;
      font-size: 0.78rem;
      color: #f5df9e;
      font-weight: 700;
      cursor: pointer;
    }

    @media (max-width: 1040px) {
      .tgn-mkt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 680px) {
      .tgn-mkt-hero { padding: 1.05rem; border-radius: 15px; }
      .tgn-mkt-controls { grid-template-columns: 1fr; }
      .tgn-mkt-grid { grid-template-columns: 1fr; gap: 0.9rem; }
      .tgn-mkt-stage { height: 205px; }
      .tgn-mkt-form-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
})();

const _mktEsc = (s) => String(s || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _mktImg = (name, url) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', url);
  }
  return url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80';
};

const _mktFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80';
};

const _mktTxt = (key) => {
  const lang = (window.TGN_I18N && window.TGN_I18N.getLang) ? window.TGN_I18N.getLang() : 'pl';
  const map = {
    pl: {
      kicker: 'GIEŁDA GRACZY C2C',
      title: 'TGN Marketplace — Sprzęt od Golfistów',
      sub: 'Kupuj i sprzedawaj kije bezpośrednio z innymi graczami bez prowizji pośredników.',
      add_btn: '+ Wystaw kij',
      search_ph: 'Szukaj modelu, marki, miasta lub sprzedawcy...',
      sort_new: 'Sortuj: Najnowsze',
      sort_asc: 'Cena: od najniższej',
      sort_desc: 'Cena: od najwyższej',
      cat_all: 'Wszystkie',
      cat_driver: 'Drivery i Wood',
      cat_irons: 'Irony',
      cat_wedge: 'Wedge',
      cat_putter: 'Puttery',
      cat_bag: 'Torby i GPS',
      cond: 'Stan',
      feat_badge: '★ WYRÓŻNIONE',
      zoom_hint: 'Powiększ HD',
      msg_btn: 'Napisz do sprzedawcy',
      prom_btn: '★ Wyróżnij',
      prom_active: '★ Na głównej',
      empty: 'Brak ogłoszeń spełniających wybrane kryteria.',
      modal_title: 'Wystaw ogłoszenie na Giełdzie C2C',
      f_name: 'Nazwa sprzętu (marka, model, loft, shaft) *',
      f_cat: 'Kategoria',
      f_price: 'Cena (PLN) *',
      f_cond: 'Stan wizualny i techniczny',
      f_city: 'Miasto odbioru / wysyłki',
      f_desc: 'Krótki opis dla kupującego',
      f_img: 'Link URL do zdjęcia (opcjonalnie)',
      f_feat: '★ Wyróżnij ogłoszenie również na Stronie Głównej TGN',
      f_submit: 'Opublikuj ogłoszenie'
    },
    en: {
      kicker: 'PLAYER MARKETPLACE C2C',
      title: 'TGN Marketplace — Pre-Owned Golf Gear',
      sub: 'Buy and sell golf clubs directly with fellow players with zero broker fees.',
      add_btn: '+ List a club',
      search_ph: 'Search model, brand, city, or seller...',
      sort_new: 'Sort: Latest',
      sort_asc: 'Price: Low to High',
      sort_desc: 'Price: High to Low',
      cat_all: 'All',
      cat_driver: 'Drivers & Woods',
      cat_irons: 'Irons',
      cat_wedge: 'Wedges',
      cat_putter: 'Putters',
      cat_bag: 'Bags & GPS',
      cond: 'Cond.',
      feat_badge: '★ FEATURED',
      zoom_hint: 'Zoom HD',
      msg_btn: 'Message seller',
      prom_btn: '★ Feature',
      prom_active: '★ On Home',
      empty: 'No listings match your current filters.',
      modal_title: 'Post a Listing on C2C Market',
      f_name: 'Club name (brand, model, loft, shaft) *',
      f_cat: 'Category',
      f_price: 'Price (PLN) *',
      f_cond: 'Condition',
      f_city: 'City',
      f_desc: 'Short description for buyers',
      f_img: 'Image URL (optional)',
      f_feat: '★ Feature this listing on the TGN Homepage as well',
      f_submit: 'Publish Listing'
    },
    de: {
      kicker: 'SPIELER-BÖRSE C2C',
      title: 'TGN Marketplace — Golfausrüstung von Spielern',
      sub: 'Kaufe und verkaufe Schläger direkt mit anderen Golfern ohne Vermittlungsgebühren.',
      add_btn: '+ Inserieren',
      search_ph: 'Modell, Marke, Stadt oder Verkäufer suchen...',
      sort_new: 'Sortierung: Neueste',
      sort_asc: 'Preis: aufsteigend',
      sort_desc: 'Preis: absteigend',
      cat_all: 'Alle',
      cat_driver: 'Driver & Hölzer',
      cat_irons: 'Eisen',
      cat_wedge: 'Wedges',
      cat_putter: 'Putter',
      cat_bag: 'Bags & GPS',
      cond: 'Zust.',
      feat_badge: '★ EMPFOHLEN',
      zoom_hint: 'HD-Zoom',
      msg_btn: 'Verkäufer kontaktieren',
      prom_btn: '★ Hervorheben',
      prom_active: '★ Startseite',
      empty: 'Keine Inserate für diese Filter gefunden.',
      modal_title: 'Inserat auf der C2C-Börse erstellen',
      f_name: 'Schlägerbezeichnung (Marke, Modell, Loft, Schaft) *',
      f_cat: 'Kategorie',
      f_price: 'Preis (PLN) *',
      f_cond: 'Zustand',
      f_city: 'Stadt',
      f_desc: 'Kurze Beschreibung für Käufer',
      f_img: 'Bild-URL (optional)',
      f_feat: '★ Inserat zusätzlich auf der TGN-Startseite hervorheben',
      f_submit: 'Inserat veröffentlichen'
    }
  };
  return (map[lang] && map[lang][key]) || map.pl[key] || key;
};

const _marketImpl = {
  storageKey: 'tgn_c2c_market_items_v50',
  category: 'ALL',
  searchQuery: '',
  sortBy: 'NEW',

  defaultItems: [
    {
      id: 501,
      title: 'Wilson Dynapower Carbon Driver 10.5°',
      category: 'DRIVER',
      price: 1150,
      cond: '9/10',
      seller: 'Janusz_G',
      hcp: '14.0',
      city: 'Poznań',
      desc: 'Znakomity driver z karbonową koroną, shaft Fujikura Ventus Regular, oryginalny headcover i klucz w zestawie.',
      imgUrl: ''
    },
    {
      id: 502,
      title: 'Mizuno JPX 923 Forged Irons (5–PW)',
      category: 'IRONS',
      price: 3690,
      cond: '9/10',
      seller: 'Kamil_Golf',
      hcp: '8.2',
      city: 'Warszawa',
      desc: 'Shaft Project X IO Stiff. Kute żelaza Chromoly z niesamowitym czuciem przy trafieniu i bardzo dobrym wybaczaniem.',
      imgUrl: ''
    },
    {
      id: 503,
      title: 'Scotty Cameron Special Select Newport 2 Putter',
      category: 'PUTTER',
      price: 1450,
      cond: '9.5/10',
      seller: 'Bartek_W',
      hcp: '11.0',
      city: 'Wrocław',
      desc: 'Długość 34 cale, oryginalny grip Pistolini Plus oraz czerwony pokrowiec kolekcjonerski w komplecie.',
      imgUrl: ''
    },
    {
      id: 504,
      title: 'Callaway Paradym Ai Smoke Max 10.5° Stiff',
      category: 'DRIVER',
      price: 1790,
      cond: '9/10',
      seller: 'Michal_WWA',
      hcp: '9.4',
      city: 'Warszawa',
      desc: 'Kupiony w polskim Pro Shopie, zagrane zaledwie kilkanaście rund. Shaft Mitsubishi Tensei AV Blue 55S.',
      imgUrl: ''
    },
    {
      id: 505,
      title: 'Titleist Vokey SM9 Tour Chrome 56° / 10S',
      category: 'WEDGE',
      price: 540,
      cond: '8.5/10',
      seller: 'Tomek_Gda',
      hcp: '15.2',
      city: 'Gdańsk',
      desc: 'Ostre rowki, shaft True Temper Dynamic Gold S200, grip Golf Pride Tour Velvet w świetnym stanie.',
      imgUrl: ''
    },
    {
      id: 506,
      title: 'Bushnell Tour V6 Shift Slope Rangefinder',
      category: 'BAG',
      price: 1390,
      cond: '9.5/10',
      seller: 'Piotr_Krk',
      hcp: '6.8',
      city: 'Kraków',
      desc: 'Dalmierz laserowy z funkcją Slope i wibracją JOLT, w zestawie oryginalne etui magnetyczne BITE.',
      imgUrl: ''
    }
  ],

  getItems: function() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}

    const legacy = (window.AppData && Array.isArray(window.AppData.marketItems)) ? window.AppData.marketItems : [];
    if (legacy.length > 0) {
      return legacy.map((it, idx) => ({
        id: it.id || (700 + idx),
        title: it.name || it.title || 'Sprzęt golfowy',
        category: window.MarketComponent.detectCategory(it.name || it.title || ''),
        price: parseInt(String(it.price || '990').replace(/\D/g, ''), 10) || 990,
        cond: String(it.cond || '9/10').replace(/^Stan:\s*/i, ''),
        seller: String(it.seller || 'Gracz_TGN').replace(/\s*\(HCP.*\)$/i, ''),
        hcp: (String(it.seller || '').match(/HCP\s*([\d.]+)/i) || [])[1] || '12.0',
        city: it.city || 'Polska',
        desc: it.desc || 'Sprzęt zadbany, gotowy do gry na sezon.',
        imgUrl: it.imgUrl || ''
      }));
    }
    return [...this.defaultItems];
  },

  saveItems: function(items) {
    try { localStorage.setItem(this.storageKey, JSON.stringify(items)); } catch (e) {}
  },

  detectCategory: function(name) {
    const n = String(name).toLowerCase();
    if (n.includes('putter') || n.includes('scotty') || n.includes('odyssey')) return 'PUTTER';
    if (n.includes('wedge') || n.includes('vokey') || n.includes('rtx')) return 'WEDGE';
    if (n.includes('iron') || n.includes('jpx') || n.includes('forged')) return 'IRONS';
    if (n.includes('torba') || n.includes('bag') || n.includes('bushnell') || n.includes('dalmierz') || n.includes('gps')) return 'BAG';
    return 'DRIVER';
  },

  setCategory: function(cat) {
    window.MarketComponent.category = cat;
    window.MarketComponent.refreshView();
  },

  onSearch: function(val) {
    window.MarketComponent.searchQuery = String(val || '');
    const grid = document.getElementById('tgnMktGridContainer');
    if (grid) {
      grid.innerHTML = window.MarketComponent.buildCardsHTML();
    }
  },

  setSort: function(val) {
    window.MarketComponent.sortBy = val;
    window.MarketComponent.refreshView();
  },

  refreshView: function() {
    if (window.app && typeof window.app.switchTab === 'function') {
      window.app.switchTab('marketplace');
      return;
    }
    const appCont = document.getElementById('appContainer');
    if (appCont) {
      appCont.innerHTML = window.MarketComponent.render();
    }
  },

  isPromotedOnHome: function(title) {
    if (!window.HomeFeaturedC2C || typeof window.HomeFeaturedC2C.getAds !== 'function') return false;
    const ads = window.HomeFeaturedC2C.getAds();
    return ads.some(a => String(a.title).toLowerCase() === String(title).toLowerCase());
  },

  togglePromoteOnHome: function(itemId) {
    const item = window.MarketComponent.getItems().find(i => Number(i.id) === Number(itemId));
    if (!item || !window.HomeFeaturedC2C) return;

    const ads = window.HomeFeaturedC2C.getAds();
    const exists = ads.some(a => String(a.title).toLowerCase() === String(item.title).toLowerCase());
    if (exists) {
      const next = ads.filter(a => String(a.title).toLowerCase() !== String(item.title).toLowerCase());
      window.HomeFeaturedC2C.saveAds(next.length > 0 ? next : window.HomeFeaturedC2C.defaultAds);
      if (window.app && window.app.showToast) window.app.showToast('Usunięto wyróżnienie ze Strony Głównej.');
    } else {
      ads.unshift({
        id: Date.now(),
        title: item.title,
        category: item.category || 'Sprzęt',
        price: item.price,
        cond: item.cond || '9/10',
        seller: item.seller,
        city: item.city || 'Polska',
        imgUrl: item.imgUrl || ''
      });
      window.HomeFeaturedC2C.saveAds(ads);
      if (window.app && window.app.showToast) window.app.showToast(`Wyróżniono na Stronie Głównej: ${item.title}`);
    }
    window.MarketComponent.refreshView();
  },

  zoomPhoto: function(itemId) {
    const item = window.MarketComponent.getItems().find(i => Number(i.id) === Number(itemId));
    if (!item) return;
    const imgUrl = _mktImg(item.title, item.imgUrl);
    if (window.app && typeof window.app.openPhotoZoom === 'function') {
      window.app.openPhotoZoom(item.title, imgUrl, `${_mktTxt('cond')}: ${item.cond} • ${item.city} • ${item.price} PLN`);
    }
  },

  openAddModal: function() {
    let ov = document.getElementById('tgnMktAddModal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tgnMktAddModal';
      ov.onclick = () => window.MarketComponent.closeAddModal();
      document.body.appendChild(ov);
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});

    ov.innerHTML = `
      <div class="tgn-mkt-modal-card" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="color:#f3f6f4; font-size:1rem;">${_mktTxt('modal_title')}</strong>
          <button type="button" style="background:rgba(223,232,227,0.12); border:none; color:#f3f6f4; width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.MarketComponent.closeAddModal()">✕</button>
        </div>

        <div class="tgn-mkt-form-grid">
          <div style="grid-column:span 2;">
            <label>${_mktTxt('f_name')}</label>
            <input type="text" id="mktNewTitle" placeholder="np. Titleist TSR2 10° Tensei Blue 55 Stiff">
          </div>
          <div>
            <label>${_mktTxt('f_cat')}</label>
            <select id="mktNewCat">
              <option value="DRIVER">${_mktTxt('cat_driver')}</option>
              <option value="IRONS">${_mktTxt('cat_irons')}</option>
              <option value="WEDGE">${_mktTxt('cat_wedge')}</option>
              <option value="PUTTER">${_mktTxt('cat_putter')}</option>
              <option value="BAG">${_mktTxt('cat_bag')}</option>
            </select>
          </div>
          <div>
            <label>${_mktTxt('f_price')}</label>
            <input type="number" id="mktNewPrice" placeholder="np. 1350">
          </div>
          <div>
            <label>${_mktTxt('f_cond')}</label>
            <select id="mktNewCond">
              <option value="10/10 (Mint)">10/10 (Mint)</option>
              <option value="9.5/10" selected>9.5/10</option>
              <option value="9/10">9/10</option>
              <option value="8.5/10">8.5/10</option>
              <option value="8/10">8/10</option>
            </select>
          </div>
          <div>
            <label>${_mktTxt('f_city')}</label>
            <input type="text" id="mktNewCity" value="${_mktEsc(u.city || 'Warszawa')}">
          </div>
          <div style="grid-column:span 2;">
            <label>${_mktTxt('f_desc')}</label>
            <textarea id="mktNewDesc" rows="2" placeholder="Stan główki, gripu, czy w zestawie jest headcover..."></textarea>
          </div>
          <div style="grid-column:span 2;">
            <label>${_mktTxt('f_img')}</label>
            <input type="text" id="mktNewImg" placeholder="https://...">
          </div>
        </div>

        <label class="tgn-mkt-check-row">
          <input type="checkbox" id="mktNewFeatureHome" checked style="accent-color:#cca454; width:16px; height:16px;">
          <span>${_mktTxt('f_feat')}</span>
        </label>

        <button type="button" class="tgn-mkt-gold-btn" style="width:100%; justify-content:center; padding:0.72rem;" onclick="window.MarketComponent.submitNewListing()">
          ${_mktTxt('f_submit')} →
        </button>
      </div>
    `;
    ov.style.display = 'flex';
  },

  closeAddModal: function() {
    const ov = document.getElementById('tgnMktAddModal');
    if (ov) ov.style.display = 'none';
  },

  submitNewListing: function() {
    const title = document.getElementById('mktNewTitle')?.value.trim();
    const category = document.getElementById('mktNewCat')?.value || 'DRIVER';
    const price = parseInt(document.getElementById('mktNewPrice')?.value, 10);
    const cond = document.getElementById('mktNewCond')?.value || '9/10';
    const city = document.getElementById('mktNewCity')?.value.trim() || 'Polska';
    const desc = document.getElementById('mktNewDesc')?.value.trim() || 'Sprzęt w świetnym stanie, gotowy na pole.';
    const imgUrl = document.getElementById('mktNewImg')?.value.trim() || '';
    const featureHome = Boolean(document.getElementById('mktNewFeatureHome')?.checked);

    if (!title || !price) {
      if (window.app && window.app.showToast) window.app.showToast('Uzupełnij nazwę sprzętu oraz cenę!');
      return;
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const sellerName = u.name || 'Marek';
    const hcpVal = u.hcp || '12.4';

    const list = window.MarketComponent.getItems();
    const newItem = {
      id: Date.now(),
      title,
      category,
      price,
      cond,
      seller: sellerName,
      hcp: String(hcpVal),
      city,
      desc,
      imgUrl
    };
    list.unshift(newItem);
    window.MarketComponent.saveItems(list);

    if (featureHome && window.HomeFeaturedC2C) {
      const ads = window.HomeFeaturedC2C.getAds();
      ads.unshift({
        id: newItem.id,
        title,
        category,
        price,
        cond,
        seller: sellerName,
        city,
        imgUrl
      });
      window.HomeFeaturedC2C.saveAds(ads);
    }

    window.MarketComponent.closeAddModal();
    if (window.app && window.app.showToast) window.app.showToast(`Dodano ogłoszenie: ${title}`);
    window.MarketComponent.refreshView();
  },

  buildCardsHTML: function() {
    let items = [...window.MarketComponent.getItems()];

    if (window.MarketComponent.category !== 'ALL') {
      items = items.filter(i => i.category === window.MarketComponent.category);
    }

    if (window.MarketComponent.searchQuery.trim()) {
      const q = window.MarketComponent.searchQuery.trim().toLowerCase();
      items = items.filter(i =>
        String(i.title).toLowerCase().includes(q) ||
        String(i.desc).toLowerCase().includes(q) ||
        String(i.city).toLowerCase().includes(q) ||
        String(i.seller).toLowerCase().includes(q)
      );
    }

    if (window.MarketComponent.sortBy === 'PRICE_ASC') items.sort((a, b) => a.price - b.price);
    else if (window.MarketComponent.sortBy === 'PRICE_DESC') items.sort((a, b) => b.price - a.price);

    if (items.length === 0) {
      return `<div style="grid-column:1/-1; text-align:center; padding:2.5rem 1rem; color:#95ada1; background:rgba(5,24,17,0.7); border-radius:16px; border:1px solid rgba(223,232,227,0.14);">${_mktTxt('empty')}</div>`;
    }

    return items.map(item => {
      const imgUrl = _mktImg(item.title, item.imgUrl);
      const fallbackUrl = _mktFallback(item.title);
      const isFeat = window.MarketComponent.isPromotedOnHome(item.title);
      const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');

      return `
        <article class="tgn-mkt-card ${isFeat ? 'is-featured' : ''}">
          <div>
            <div class="tgn-mkt-stage" onclick="window.MarketComponent.zoomPhoto(${Number(item.id)})">
              <img src="${_mktEsc(imgUrl)}" alt="${_mktEsc(item.title)}" onerror="this.onerror=null; this.src='${_mktEsc(fallbackUrl)}';">
              ${isFeat ? `<span class="tgn-mkt-badge-feat">${_mktTxt('feat_badge')}</span>` : ''}
              <span class="tgn-mkt-badge-cond">${_mktTxt('cond')}: ${_mktEsc(item.cond)}</span>
              <span class="tgn-mkt-zoom-hint">🔍 ${_mktTxt('zoom_hint')}</span>
            </div>

            <div class="tgn-mkt-body">
              <div>
                <div class="tgn-mkt-meta-top">
                  <span>${_mktEsc(item.category)} • ${_mktEsc(item.city)}</span>
                  <span>HCP ${_mktEsc(item.hcp || '12.0')}</span>
                </div>
                <h3 class="tgn-mkt-title">${_mktEsc(item.title)}</h3>
                <p class="tgn-mkt-desc">${_mktEsc(item.desc)}</p>
                <div class="tgn-mkt-pills">
                  <span class="tgn-mkt-pill emerald">${_mktTxt('cond')}: ${_mktEsc(item.cond)}</span>
                  <span class="tgn-mkt-pill">${_mktEsc(item.city)}</span>
                </div>
              </div>

              <div class="tgn-mkt-foot">
                <div class="tgn-mkt-price-row">
                  <span class="tgn-mkt-price">${item.price} PLN</span>
                  <span class="tgn-mkt-seller">${_mktEsc(item.seller)}</span>
                </div>

                <div class="tgn-mkt-actions">
                  <button type="button" class="tgn-mkt-btn-chat" onclick="window.app && window.app.openChat('${safeSeller}')">
                    💬 ${_mktTxt('msg_btn')}
                  </button>
                  <button type="button" class="tgn-mkt-btn-prom ${isFeat ? 'active' : ''}" onclick="window.MarketComponent.togglePromoteOnHome(${Number(item.id)})">
                    ${isFeat ? _mktTxt('prom_active') : _mktTxt('prom_btn')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  },

  render: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }
    if (window.TGN_I18N && typeof window.TGN_I18N.applyToChrome === 'function') {
      window.TGN_I18N.applyToChrome();
    }

    const cats = [
      { id: 'ALL', label: _mktTxt('cat_all') },
      { id: 'DRIVER', label: _mktTxt('cat_driver') },
      { id: 'IRONS', label: _mktTxt('cat_irons') },
      { id: 'WEDGE', label: _mktTxt('cat_wedge') },
      { id: 'PUTTER', label: _mktTxt('cat_putter') },
      { id: 'BAG', label: _mktTxt('cat_bag') }
    ];

    const catsHTML = cats.map(c => `
      <button type="button" class="tgn-mkt-cat-pill ${window.MarketComponent.category === c.id ? 'active' : ''}" onclick="window.MarketComponent.setCategory('${c.id}')">${c.label}</button>
    `).join('');

    return `
      <div class="tgn-mkt-wrap">

        <section class="tgn-mkt-hero">
          <div class="tgn-mkt-top-row">
            <div>
              <span class="tgn-mkt-kicker">${_mktTxt('kicker')}</span>
              <h1 class="tgn-mkt-h1">${_mktTxt('title')}</h1>
              <p class="tgn-mkt-sub">${_mktTxt('sub')}</p>
            </div>
            <button type="button" class="tgn-mkt-gold-btn" onclick="window.MarketComponent.openAddModal()">
              ${_mktTxt('add_btn')}
            </button>
          </div>

          <div class="tgn-mkt-controls">
            <div class="tgn-mkt-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" value="${_mktEsc(window.MarketComponent.searchQuery)}" placeholder="${_mktTxt('search_ph')}" oninput="window.MarketComponent.onSearch(this.value)">
            </div>

            <select class="tgn-mkt-select" onchange="window.MarketComponent.setSort(this.value)">
              <option value="NEW" ${window.MarketComponent.sortBy === 'NEW' ? 'selected' : ''}>${_mktTxt('sort_new')}</option>
              <option value="PRICE_ASC" ${window.MarketComponent.sortBy === 'PRICE_ASC' ? 'selected' : ''}>${_mktTxt('sort_asc')}</option>
              <option value="PRICE_DESC" ${window.MarketComponent.sortBy === 'PRICE_DESC' ? 'selected' : ''}>${_mktTxt('sort_desc')}</option>
            </select>
          </div>

          <div class="tgn-mkt-cats">
            ${catsHTML}
          </div>
        </section>

        <section class="tgn-mkt-grid" id="tgnMktGridContainer">
          ${window.MarketComponent.buildCardsHTML()}
        </section>

      </div>
    `;
  }
};

window.MarketComponent = _marketImpl;
window.MarketplaceComponent = _marketImpl;
