/* =========================================================================
   MODUŁ MARKETPLACE C2C v51.0 — PRIVATE EXCHANGE LUXURY EDITION
   - Mobile: kompaktowy pasek filtrów + butikowa siatka 2-kolumnowa (z przełącznikiem
     widoku 2-col / 1-col), pełne ceny i tytuły widoczne od razu na pierwszym ekranie
   - Desktop: układ 2-panelowy (lewy panel filtrów z licznikami + 3-kolumnowa galeria)
   - Naprawione ramki zdjęć (brak ciemnych kwadratów przy zdjęciach z ciemnym tłem)
   - Pełny modal szczegółów ogłoszenia po kliknięciu + import z Mojej Torby 3D
   - Pełna obsługa języków PL / EN / DE oraz wyróżniania na Stronie Głównej
   ========================================================================= */

(function loadMarketStylesV51() {
  [
    'tgnMarketV50Styles',
    'tgnMarketV501Styles',
    'tgnMarketV51Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnMarketV51Styles';
  style.textContent = `
    /* Zharmonizowanie aktywnej zakładki Giełda na mobile (szczotkowane złoto) */
    body:has(.tgn-ex-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
      background: linear-gradient(135deg, #f5df9e, #cca454) !important;
      color: #061d14 !important;
      border-color: #f5df9e !important;
      box-shadow: 0 4px 14px rgba(204, 164, 84, 0.35) !important;
    }
    body:has(.tgn-ex-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: #061d14 !important;
      filter: none !important;
    }

    .tgn-ex-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0.35rem 0 2.6rem;
      display: flex;
      flex-direction: column;
      gap: 1.05rem;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      color: #dce5e0;
      box-sizing: border-box;
    }

    /* =====================================================================
       1. ELEGANCKI NAGŁÓWEK REDAKCYJNY (KOMPAKTOWY I LUKSUSOWY)
       ===================================================================== */
    .tgn-ex-banner {
      position: relative;
      overflow: hidden;
      border-radius: 18px;
      padding: 1.3rem 1.55rem;
      background:
        radial-gradient(ellipse 55% 90% at 92% 20%, rgba(204, 164, 84, 0.16), transparent 62%),
        radial-gradient(ellipse 60% 80% at 8% 95%, rgba(18, 108, 76, 0.34), transparent 66%),
        linear-gradient(162deg, rgba(11, 46, 33, 0.94) 0%, rgba(4, 20, 14, 0.98) 100%);
      border: 1px solid rgba(204, 164, 84, 0.28);
      border-top-color: rgba(245, 223, 158, 0.4);
      box-shadow: 0 20px 44px -14px rgba(0, 0, 0, 0.72);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.2rem;
    }
    .tgn-ex-banner::before {
      content: "";
      position: absolute;
      top: 0; left: 15%; right: 15%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(204, 164, 84, 0.6), rgba(243, 246, 244, 0.7), rgba(204, 164, 84, 0.6), transparent);
      pointer-events: none;
    }

    .tgn-ex-banner-left { min-width: 0; flex: 1; }
    .tgn-ex-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.65rem;
      font-weight: 800;
      letter-spacing: 2.4px;
      text-transform: uppercase;
      color: #cca454;
      margin-bottom: 0.25rem;
    }
    .tgn-ex-eyebrow::before {
      content: "";
      width: 16px;
      height: 1px;
      background: #cca454;
    }
    .tgn-ex-title {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: clamp(1.38rem, 2.5vw, 2.05rem);
      font-weight: 700;
      color: #f3f6f4;
      margin: 0;
      line-height: 1.14;
      letter-spacing: -0.3px;
    }
    .tgn-ex-sub {
      font-size: 0.8rem;
      color: #c2d4cb;
      margin: 0.3rem 0 0;
      line-height: 1.38;
    }

    .tgn-ex-banner-right {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      flex-shrink: 0;
    }
    .tgn-ex-stats {
      display: flex;
      align-items: center;
      gap: 0.95rem;
      background: rgba(4, 20, 14, 0.66);
      border: 1px solid rgba(223, 232, 227, 0.14);
      border-radius: 13px;
      padding: 0.52rem 0.9rem;
    }
    .tgn-ex-stat strong {
      display: block;
      font-size: 0.92rem;
      font-weight: 800;
      color: #f5df9e;
      line-height: 1.1;
    }
    .tgn-ex-stat span {
      display: block;
      font-size: 0.64rem;
      color: #95ada1;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 2px;
    }
    .tgn-ex-stat-div {
      width: 1px;
      height: 24px;
      background: rgba(223, 232, 227, 0.14);
    }

    .tgn-ex-cta-gold {
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 50%, #a37b2e 100%);
      color: #061d14;
      border: 1px solid rgba(255, 245, 214, 0.82);
      border-radius: 999px;
      padding: 0.64rem 1.35rem;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      box-shadow: 0 0 22px rgba(211, 171, 89, 0.32), 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 250, 232, 0.78);
      transition: transform 0.18s ease, filter 0.18s ease;
    }
    .tgn-ex-cta-gold:hover {
      transform: translateY(-2px);
      filter: brightness(1.07);
    }

    /* =====================================================================
       2. UKŁAD GŁÓWNY: LEWY PANEL FILTRÓW (DESKTOP) + GALERIA OFERT
       ===================================================================== */
    .tgn-ex-layout {
      display: grid;
      grid-template-columns: 268px minmax(0, 1fr);
      gap: 1.1rem;
      align-items: start;
    }

    /* Lewy panel filtrów na komputer */
    .tgn-ex-sidebar {
      position: sticky;
      top: 76px;
      background: linear-gradient(166deg, rgba(11, 46, 33, 0.9) 0%, rgba(5, 24, 17, 0.97) 100%);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-top-color: rgba(223, 232, 227, 0.24);
      border-radius: 18px;
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 18px 38px -12px rgba(0, 0, 0, 0.65);
    }
    .tgn-ex-side-sec h4 {
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 1.4px;
      text-transform: uppercase;
      color: #cca454;
      margin: 0 0 0.52rem;
    }
    .tgn-ex-side-list {
      display: flex;
      flex-direction: column;
      gap: 0.28rem;
    }
    .tgn-ex-side-btn {
      width: 100%;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 0.48rem 0.68rem;
      color: #c2d4cb;
      font-size: 0.8rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      transition: 0.15s;
      text-align: left;
    }
    .tgn-ex-side-btn:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #f3f6f4;
    }
    .tgn-ex-side-btn.active {
      background: rgba(204, 164, 84, 0.14);
      border-color: rgba(204, 164, 84, 0.42);
      color: #f5df9e;
      font-weight: 700;
    }
    .tgn-ex-side-cnt {
      font-size: 0.68rem;
      font-weight: 700;
      background: rgba(4, 20, 14, 0.72);
      border: 1px solid rgba(223, 232, 227, 0.14);
      border-radius: 999px;
      padding: 1px 7px;
      color: #95ada1;
    }
    .tgn-ex-side-btn.active .tgn-ex-side-cnt {
      color: #f5df9e;
      border-color: rgba(204, 164, 84, 0.4);
    }

    .tgn-ex-promo-box {
      background:
        radial-gradient(ellipse 80% 70% at 90% 10%, rgba(204, 164, 84, 0.18), transparent 65%),
        rgba(4, 20, 14, 0.72);
      border: 1px solid rgba(204, 164, 84, 0.34);
      border-radius: 13px;
      padding: 0.85rem;
    }
    .tgn-ex-promo-box strong {
      display: block;
      font-size: 0.8rem;
      color: #f5df9e;
      margin-bottom: 0.25rem;
    }
    .tgn-ex-promo-box p {
      font-size: 0.71rem;
      color: #c2d4cb;
      line-height: 1.38;
      margin: 0 0 0.6rem;
    }

    /* Pasek narzędzi nad galerią (Search + Sort + Mobile Pills) */
    .tgn-ex-main {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      min-width: 0;
    }

    .tgn-ex-toolbar {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      background: rgba(11, 46, 33, 0.86);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-radius: 14px;
      padding: 0.55rem 0.7rem;
    }
    .tgn-ex-search {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 0.48rem;
      background: rgba(4, 20, 14, 0.74);
      border: 1px solid rgba(223, 232, 227, 0.18);
      border-radius: 10px;
      padding: 0.44rem 0.72rem;
      min-width: 0;
    }
    .tgn-ex-search:focus-within { border-color: #cca454; }
    .tgn-ex-search svg { color: #cca454; flex-shrink: 0; }
    .tgn-ex-search input {
      width: 100%;
      background: transparent;
      border: none;
      color: #f3f6f4;
      font-size: 0.8rem;
      outline: none;
      min-width: 0;
    }
    .tgn-ex-search input::placeholder { color: #95ada1; }

    .tgn-ex-sort {
      background: rgba(4, 20, 14, 0.82);
      border: 1px solid rgba(223, 232, 227, 0.2);
      border-radius: 10px;
      padding: 0.46rem 0.72rem;
      color: #ede7d8;
      font-size: 0.76rem;
      font-weight: 700;
      outline: none;
      cursor: pointer;
      flex-shrink: 0;
    }
    .tgn-ex-sort option { background: #07261b; color: #f3f6f4; }

    .tgn-ex-view-toggle {
      display: none;
      background: rgba(4, 20, 14, 0.82);
      border: 1px solid rgba(223, 232, 227, 0.2);
      border-radius: 10px;
      padding: 2px;
      gap: 2px;
      flex-shrink: 0;
    }
    .tgn-ex-vt-btn {
      background: transparent;
      border: none;
      color: #95ada1;
      width: 30px;
      height: 28px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .tgn-ex-vt-btn.active {
      background: #ede7d8;
      color: #061d14;
    }

    /* Poziomy pasek kategorii na mobile */
    .tgn-ex-mob-cats {
      display: none;
      gap: 0.42rem;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 2px;
    }
    .tgn-ex-mob-cats::-webkit-scrollbar { display: none; }
    .tgn-ex-cat-chip {
      background: rgba(11, 46, 33, 0.85);
      border: 1px solid rgba(223, 232, 227, 0.18);
      color: #c2d4cb;
      border-radius: 999px;
      padding: 0.34rem 0.82rem;
      font-size: 0.73rem;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
    }
    .tgn-ex-cat-chip.active {
      background: #ede7d8;
      color: #061d14;
      border-color: #ede7d8;
      font-weight: 800;
    }

    /* =====================================================================
       3. SIATKA KART OGŁOSZEŃ — PROPORCJONALNA, LUKSUSOWA, ZERO UCINANIA
       ===================================================================== */
    .tgn-ex-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.95rem;
    }

    .tgn-ex-card {
      background:
        radial-gradient(ellipse 90% 55% at 50% 0%, rgba(245, 223, 158, 0.08), transparent 70%),
        linear-gradient(180deg, #10422f 0%, #061f15 100%);
      border: 1px solid rgba(223, 232, 227, 0.18);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.52);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    .tgn-ex-card.is-featured {
      border-color: rgba(204, 164, 84, 0.55);
      box-shadow: 0 16px 34px rgba(0, 0, 0, 0.6), 0 0 20px rgba(204, 164, 84, 0.14);
    }
    .tgn-ex-card:hover {
      transform: translateY(-4px);
      border-color: #f5df9e;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.66), 0 0 24px rgba(245, 223, 158, 0.2);
    }

    /* Ramka ekspozycyjna zdjęcia — bez mix-blend-mode:multiply, dzięki czemu ciemne
       i jasne zdjęcia wyglądają równie czysto bez czarnych plam */
    .tgn-ex-stage {
      position: relative;
      width: 100%;
      height: 196px;
      padding: 10px;
      box-sizing: border-box;
      background: linear-gradient(180deg, rgba(16, 66, 47, 0.95) 0%, rgba(8, 36, 25, 0.98) 100%);
      border-bottom: 1px solid rgba(204, 164, 84, 0.24);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tgn-ex-photo-mat {
      width: 100%;
      height: 100%;
      border-radius: 11px;
      background: radial-gradient(circle at 50% 45%, #f4f6f5 0%, #dfe6e2 100%);
      border: 1px solid rgba(245, 223, 158, 0.35);
      box-shadow: inset 0 0 14px rgba(4, 20, 14, 0.12);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tgn-ex-photo-mat img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.28s ease;
    }
    .tgn-ex-card:hover .tgn-ex-photo-mat img {
      transform: scale(1.06);
    }

    .tgn-ex-badge-feat {
      position: absolute;
      top: 15px;
      left: 15px;
      z-index: 2;
      background: linear-gradient(135deg, #f6e3ac 0%, #cca454 100%);
      color: #061d14;
      border: 1px solid rgba(255, 250, 232, 0.85);
      font-size: 0.62rem;
      font-weight: 900;
      letter-spacing: 0.3px;
      padding: 3px 8px;
      border-radius: 999px;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
    }
    .tgn-ex-badge-cond {
      position: absolute;
      top: 15px;
      right: 15px;
      z-index: 2;
      background: rgba(5, 24, 17, 0.92);
      color: #f5df9e;
      border: 1px solid rgba(204, 164, 84, 0.58);
      font-size: 0.65rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 999px;
      backdrop-filter: blur(6px);
    }

    .tgn-ex-body {
      padding: 0.82rem 0.92rem 0.88rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      gap: 0.55rem;
    }
    .tgn-ex-kicker {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.35rem;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.65px;
      color: #cca454;
      margin-bottom: 0.2rem;
    }
    .tgn-ex-kicker span:first-child {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-ex-card-title {
      font-size: 0.93rem;
      font-weight: 700;
      color: #ede7d8;
      line-height: 1.3;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 2.55em;
    }
    .tgn-ex-seller-line {
      font-size: 0.7rem;
      color: #95ada1;
      margin-top: 0.28rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tgn-ex-foot {
      padding-top: 0.58rem;
      border-top: 1px solid rgba(223, 232, 227, 0.11);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.4rem;
      margin-top: auto;
    }
    .tgn-ex-price {
      font-size: 1.14rem;
      font-weight: 800;
      color: #f2da96;
      letter-spacing: -0.25px;
      white-space: nowrap;
    }
    .tgn-ex-card-btns {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      flex-shrink: 0;
    }
    .tgn-ex-btn-msg {
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 55%, #a37b2e 100%);
      color: #061d14;
      border: 1px solid rgba(255, 245, 214, 0.78);
      border-radius: 999px;
      padding: 0.36rem 0.76rem;
      font-size: 0.72rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }
    .tgn-ex-btn-star {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(204, 164, 84, 0.42);
      color: #c2d4cb;
      font-size: 0.78rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: 0.15s;
    }
    .tgn-ex-btn-star.active,
    .tgn-ex-btn-star:hover {
      background: rgba(204, 164, 84, 0.24);
      border-color: #f5df9e;
      color: #f5df9e;
    }

    /* =====================================================================
       4. MODALE: SZCZEGÓŁY OGŁOSZENIA + WYSTAWIANIE SPRZĘTU
       ===================================================================== */
    .tgn-ex-overlay {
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
    .tgn-ex-modal {
      width: 100%;
      max-width: 540px;
      max-height: 90dvh;
      overflow-y: auto;
      background: #07261b;
      border: 1px solid rgba(204, 164, 84, 0.52);
      border-radius: 18px;
      padding: 1.25rem 1.35rem;
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.92);
      color: #dce5e0;
    }
    .tgn-ex-detail-img {
      width: 100%;
      height: 240px;
      border-radius: 13px;
      background: radial-gradient(circle at 50% 45%, #f4f6f5 0%, #dfe6e2 100%);
      border: 1px solid rgba(204, 164, 84, 0.4);
      overflow: hidden;
      margin: 0.75rem 0 0.9rem;
    }
    .tgn-ex-detail-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .tgn-ex-specs-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.48rem;
      margin: 0.75rem 0;
    }
    .tgn-ex-spec-box {
      background: rgba(4, 20, 14, 0.68);
      border: 1px solid rgba(223, 232, 227, 0.14);
      border-radius: 10px;
      padding: 0.48rem 0.65rem;
    }
    .tgn-ex-spec-box span {
      display: block;
      font-size: 0.63rem;
      text-transform: uppercase;
      color: #95ada1;
      font-weight: 700;
    }
    .tgn-ex-spec-box strong {
      display: block;
      font-size: 0.82rem;
      color: #f3f6f4;
      margin-top: 2px;
    }

    .tgn-ex-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.35rem;
      background: rgba(4, 20, 14, 0.68);
      padding: 0.25rem;
      border-radius: 10px;
      margin: 0.75rem 0 0.85rem;
    }
    .tgn-ex-tab {
      background: transparent;
      border: none;
      color: #95ada1;
      padding: 0.46rem;
      border-radius: 7px;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
    }
    .tgn-ex-tab.active {
      background: linear-gradient(135deg, #f5df9e, #cca454);
      color: #061d14;
      font-weight: 800;
    }
    .tgn-ex-form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.6rem;
      margin-bottom: 0.85rem;
    }
    .tgn-ex-form-grid label {
      display: block;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      color: #95ada1;
      margin-bottom: 3px;
    }
    .tgn-ex-form-grid input,
    .tgn-ex-form-grid select,
    .tgn-ex-form-grid textarea {
      width: 100%;
      background: rgba(223, 232, 227, 0.08);
      border: 1px solid rgba(223, 232, 227, 0.22);
      border-radius: 9px;
      padding: 0.5rem 0.65rem;
      color: #f3f6f4;
      font-size: 0.8rem;
      outline: none;
      box-sizing: border-box;
    }
    .tgn-ex-form-grid select option { background: #07261b; color: #f3f6f4; }
    .tgn-ex-check-row {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(204, 164, 84, 0.12);
      border: 1px solid rgba(204, 164, 84, 0.36);
      border-radius: 10px;
      padding: 0.58rem 0.76rem;
      margin-bottom: 0.9rem;
      font-size: 0.76rem;
      color: #f5df9e;
      font-weight: 700;
      cursor: pointer;
    }

    /* =====================================================================
       5. RESPONSYWNOŚĆ (TABLET + TELEFON)
       ===================================================================== */
    @media (max-width: 1120px) {
      .tgn-ex-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .tgn-ex-stats { display: none; }
    }

    @media (max-width: 860px) {
      .tgn-ex-layout { grid-template-columns: 1fr; }
      .tgn-ex-sidebar { display: none; }
      .tgn-ex-mob-cats { display: flex; }
      .tgn-ex-view-toggle { display: inline-flex; }
    }

    @media (max-width: 640px) {
      .tgn-ex-wrap { gap: 0.72rem; padding: 0.2rem 0 4.8rem; }

      /* Kompaktowy nagłówek mobilny — oferty od razu na pierwszym ekranie */
      .tgn-ex-banner {
        padding: 0.88rem 0.95rem;
        border-radius: 14px;
        gap: 0.6rem;
      }
      .tgn-ex-eyebrow { font-size: 0.56rem; letter-spacing: 1.8px; margin-bottom: 0.15rem; }
      .tgn-ex-title { font-size: 1.24rem; }
      .tgn-ex-sub { display: none; }
      .tgn-ex-cta-gold { padding: 0.48rem 0.96rem; font-size: 0.74rem; }

      .tgn-ex-toolbar { padding: 0.44rem 0.52rem; gap: 0.42rem; border-radius: 12px; }
      .tgn-ex-search { padding: 0.38rem 0.58rem; }
      .tgn-ex-search input { font-size: 0.75rem; }
      .tgn-ex-sort { padding: 0.4rem 0.5rem; font-size: 0.7rem; max-width: 112px; }

      /* 2-kolumnowa siatka butikowa na telefonie */
      .tgn-ex-grid.cols-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.62rem;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-stage {
        height: 132px;
        padding: 7px;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-badge-feat {
        top: 11px; left: 11px;
        font-size: 0.54rem;
        padding: 2px 6px;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-badge-cond {
        top: 11px; right: 11px;
        font-size: 0.56rem;
        padding: 2px 6px;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-body {
        padding: 0.62rem 0.66rem 0.68rem;
        gap: 0.42rem;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-kicker { font-size: 0.56rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-kicker span:last-child { display: none; }
      .tgn-ex-grid.cols-2 .tgn-ex-card-title { font-size: 0.8rem; min-height: 2.55em; }
      .tgn-ex-grid.cols-2 .tgn-ex-seller-line { font-size: 0.62rem; margin-top: 0.18rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-foot { padding-top: 0.46rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-price { font-size: 0.94rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-btn-msg { padding: 0.3rem 0.56rem; font-size: 0.65rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-btn-star { width: 25px; height: 25px; font-size: 0.68rem; }

      /* Wariant 1-kolumnowy po przełączeniu przez użytkownika */
      .tgn-ex-grid.cols-1 {
        grid-template-columns: 1fr;
        gap: 0.82rem;
      }
      .tgn-ex-grid.cols-1 .tgn-ex-stage { height: 195px; }

      .tgn-ex-form-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
})();

const _exEsc = (s) => String(s || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _exImg = (name, url) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', url);
  }
  return url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80';
};

const _exFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80';
};

const _exTxt = (key) => {
  const lang = (window.TGN_I18N && window.TGN_I18N.getLang) ? window.TGN_I18N.getLang() : 'pl';
  const map = {
    pl: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'Giełda Sprzętu C2C',
      sub: 'Bezpośredni rynek golfistów — 0% prowizji, zweryfikowani gracze i natychmiastowy czat.',
      stat_ads: 'Ofert',
      stat_fee: 'Prowizji',
      stat_chat: 'Czat 1:1',
      add_btn: '+ Wystaw sprzęt',
      sec_cat: 'Kategorie sprzętu',
      sec_cond: 'Stan techniczny',
      promo_title: '★ Wyróżnij na Stronie Głównej',
      promo_desc: 'Kliknij gwiazdkę przy swoim ogłoszeniu, aby przypiąć je na samej górze portalu TGN.',
      search_ph: 'Szukaj kija, marki, miasta...',
      sort_new: 'Najnowsze',
      sort_asc: 'Cena rosnąco',
      sort_desc: 'Cena malejąco',
      cat_all: 'Wszystkie',
      cat_driver: 'Drivery i Wood',
      cat_irons: 'Zestawy Ironów',
      cat_wedge: 'Wedge',
      cat_putter: 'Puttery',
      cat_bag: 'Torby i Dalmierze',
      cond_all: 'Dowolny stan',
      cond_mint: '10/10 (Mint)',
      cond_95: '9.5/10 i wyżej',
      cond_90: '9/10 i wyżej',
      feat_badge: '★ TOP',
      msg_btn: 'Napisz',
      msg_full: 'Napisz do sprzedawcy',
      prom_btn: '★ Wyróżnij na głównej',
      prom_active: '★ Wyróżnione na głównej',
      empty: 'Brak ogłoszeń spełniających wybrane kryteria.',
      d_cat: 'Kategoria',
      d_cond: 'Stan sprzętu',
      d_city: 'Lokalizacja',
      d_seller: 'Sprzedawca',
      modal_title: 'Wystaw sprzęt na Giełdzie C2C',
      tab_new: 'Nowe ogłoszenie',
      tab_bag: 'Z Mojej Torby 3D',
      f_name: 'Model (marka, model, loft, shaft) *',
      f_cat: 'Kategoria',
      f_price: 'Cena (PLN) *',
      f_cond: 'Stan',
      f_city: 'Miasto',
      f_desc: 'Opis sprzętu',
      f_img: 'Link URL zdjęcia (opcjonalnie)',
      f_feat: '★ Wyróżnij od razu na Stronie Głównej TGN',
      f_submit: 'Opublikuj ogłoszenie'
    },
    en: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'C2C Golf Marketplace',
      sub: 'Direct player-to-player golf exchange — 0% commission, verified golfers, instant chat.',
      stat_ads: 'Listings',
      stat_fee: 'Fee',
      stat_chat: 'Live Chat',
      add_btn: '+ List gear',
      sec_cat: 'Categories',
      sec_cond: 'Condition',
      promo_title: '★ Homepage Spotlight',
      promo_desc: 'Tap the star icon on your listing to feature it right on the TGN Homepage.',
      search_ph: 'Search club, brand, city...',
      sort_new: 'Latest',
      sort_asc: 'Price: Low–High',
      sort_desc: 'Price: High–Low',
      cat_all: 'All Gear',
      cat_driver: 'Drivers & Woods',
      cat_irons: 'Iron Sets',
      cat_wedge: 'Wedges',
      cat_putter: 'Putters',
      cat_bag: 'Bags & GPS',
      cond_all: 'Any condition',
      cond_mint: '10/10 (Mint)',
      cond_95: '9.5/10 & up',
      cond_90: '9/10 & up',
      feat_badge: '★ TOP',
      msg_btn: 'Chat',
      msg_full: 'Message seller',
      prom_btn: '★ Feature on Home',
      prom_active: '★ Featured on Home',
      empty: 'No listings match your selected filters.',
      d_cat: 'Category',
      d_cond: 'Condition',
      d_city: 'Location',
      d_seller: 'Seller',
      modal_title: 'List Gear on C2C Market',
      tab_new: 'New Listing',
      tab_bag: 'From My 3D Bag',
      f_name: 'Club model (brand, loft, shaft) *',
      f_cat: 'Category',
      f_price: 'Price (PLN) *',
      f_cond: 'Condition',
      f_city: 'City',
      f_desc: 'Description',
      f_img: 'Photo URL (optional)',
      f_feat: '★ Feature immediately on TGN Homepage',
      f_submit: 'Publish Listing'
    },
    de: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'C2C Golf-Börse',
      sub: 'Direkter Marktplatz unter Golfern — 0% Provision, verifizierte Spieler, Direkt-Chat.',
      stat_ads: 'Inserate',
      stat_fee: 'Provision',
      stat_chat: 'Direkt-Chat',
      add_btn: '+ Inserieren',
      sec_cat: 'Kategorien',
      sec_cond: 'Zustand',
      promo_title: '★ Startseiten-Spotlight',
      promo_desc: 'Klicke auf den Stern bei deinem Inserat, um es auf der TGN-Startseite hervorzuheben.',
      search_ph: 'Schläger, Marke, Stadt suchen...',
      sort_new: 'Neueste',
      sort_asc: 'Preis aufsteigend',
      sort_desc: 'Preis absteigend',
      cat_all: 'Alle',
      cat_driver: 'Driver & Hölzer',
      cat_irons: 'Eisensätze',
      cat_wedge: 'Wedges',
      cat_putter: 'Putter',
      cat_bag: 'Bags & GPS',
      cond_all: 'Jeder Zustand',
      cond_mint: '10/10 (Mint)',
      cond_95: '9.5/10 & besser',
      cond_90: '9/10 & besser',
      feat_badge: '★ TOP',
      msg_btn: 'Chat',
      msg_full: 'Verkäufer kontaktieren',
      prom_btn: '★ Auf Startseite zeigen',
      prom_active: '★ Auf Startseite',
      empty: 'Keine Inserate für diese Filter gefunden.',
      d_cat: 'Kategorie',
      d_cond: 'Zustand',
      d_city: 'Standort',
      d_seller: 'Verkäufer',
      modal_title: 'Ausrüstung auf der C2C-Börse inserieren',
      tab_new: 'Neues Inserat',
      tab_bag: 'Aus meinem 3D-Bag',
      f_name: 'Modell (Marke, Loft, Schaft) *',
      f_cat: 'Kategorie',
      f_price: 'Preis (PLN) *',
      f_cond: 'Zustand',
      f_city: 'Stadt',
      f_desc: 'Beschreibung',
      f_img: 'Bild-URL (optional)',
      f_feat: '★ Sofort auf der TGN-Startseite hervorheben',
      f_submit: 'Inserat veröffentlichen'
    }
  };
  return (map[lang] && map[lang][key]) || map.pl[key] || key;
};

const _marketImpl = {
  storageKey: 'tgn_c2c_market_items_v50',
  category: 'ALL',
  condFilter: 'ALL',
  searchQuery: '',
  sortBy: 'NEW',
  mobileCols: 2,
  modalTab: 'NEW',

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
      title: 'Scotty Cameron Phantom X 5.5 Putter (34")',
      category: 'PUTTER',
      price: 1550,
      cond: '9.5/10',
      seller: 'Bartek_W',
      hcp: '11.0',
      city: 'Wrocław',
      desc: 'Długość 34 cale, oryginalny grip Pistolini Plus oraz oryginalny pokrowiec Scotty Cameron w komplecie.',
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

  parseCondScore: function(cond) {
    const m = String(cond || '').match(/(\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : 9.0;
  },

  setCategory: function(cat) {
    window.MarketComponent.category = cat;
    window.MarketComponent.refreshView();
  },

  setCondFilter: function(cf) {
    window.MarketComponent.condFilter = cf;
    window.MarketComponent.refreshView();
  },

  setMobileCols: function(cols) {
    window.MarketComponent.mobileCols = cols === 1 ? 1 : 2;
    window.MarketComponent.refreshView();
  },

  onSearch: function(val) {
    window.MarketComponent.searchQuery = String(val || '');
    const grid = document.getElementById('tgnExGridContainer');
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

  /* Pełny modal szczegółów ogłoszenia po kliknięciu karty */
  openDetailModal: function(itemId) {
    const item = window.MarketComponent.getItems().find(i => Number(i.id) === Number(itemId));
    if (!item) return;

    let ov = document.getElementById('tgnExDetailOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tgnExDetailOverlay';
      ov.className = 'tgn-ex-overlay';
      ov.onclick = () => window.MarketComponent.closeDetailModal();
      document.body.appendChild(ov);
    }

    const imgUrl = _exImg(item.title, item.imgUrl);
    const fallbackUrl = _exFallback(item.title);
    const isFeat = window.MarketComponent.isPromotedOnHome(item.title);
    const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');

    ov.innerHTML = `
      <div class="tgn-ex-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
          <div>
            <span style="font-size:0.65rem; font-weight:800; letter-spacing:1.5px; text-transform:uppercase; color:#cca454;">${_exEsc(item.category)} • ${_exEsc(item.city)}</span>
            <h3 style="font-family:'Playfair Display',Georgia,serif; font-size:1.25rem; color:#f3f6f4; margin:0.2rem 0 0; line-height:1.2;">${_exEsc(item.title)}</h3>
          </div>
          <button type="button" style="background:rgba(223,232,227,0.12); border:none; color:#f3f6f4; width:30px; height:30px; border-radius:50%; cursor:pointer; flex-shrink:0;" onclick="window.MarketComponent.closeDetailModal()">✕</button>
        </div>

        <div class="tgn-ex-detail-img">
          <img src="${_exEsc(imgUrl)}" alt="${_exEsc(item.title)}" onerror="this.onerror=null; this.src='${_exEsc(fallbackUrl)}';">
        </div>

        <div style="display:flex; align-items:baseline; justify-content:space-between; gap:0.5rem;">
          <strong style="font-size:1.55rem; font-weight:800; color:#f2da96;">${item.price} PLN</strong>
          <span style="font-size:0.76rem; color:#95ada1; font-weight:600;">${_exTxt('d_seller')}: ${_exEsc(item.seller)} (HCP ${_exEsc(item.hcp || '12.0')})</span>
        </div>

        <div class="tgn-ex-specs-grid">
          <div class="tgn-ex-spec-box">
            <span>${_exTxt('d_cond')}</span>
            <strong style="color:#f5df9e;">${_exEsc(item.cond)}</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exTxt('d_city')}</span>
            <strong>${_exEsc(item.city)}</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exTxt('d_cat')}</span>
            <strong>${_exEsc(item.category)}</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exTxt('d_seller')}</span>
            <strong>${_exEsc(item.seller)}</strong>
          </div>
        </div>

        <p style="font-size:0.83rem; color:#dce5e0; line-height:1.5; margin:0.6rem 0 1rem;">${_exEsc(item.desc)}</p>

        <div style="display:grid; grid-template-columns:1fr auto; gap:0.55rem;">
          <button type="button" class="tgn-ex-cta-gold" style="justify-content:center; padding:0.65rem 1.2rem;" onclick="window.MarketComponent.closeDetailModal(); window.app && window.app.openChat('${safeSeller}');">
            💬 ${_exTxt('msg_full')}
          </button>
          <button type="button" class="tgn-ex-sort" style="padding:0.6rem 0.95rem; border-color:${isFeat ? '#f5df9e' : 'rgba(204,164,84,0.45)'}; color:#f5df9e;" onclick="window.MarketComponent.togglePromoteOnHome(${Number(item.id)}); window.MarketComponent.openDetailModal(${Number(item.id)});">
            ${isFeat ? _exTxt('prom_active') : _exTxt('prom_btn')}
          </button>
        </div>
      </div>
    `;
    ov.style.display = 'flex';
  },

  closeDetailModal: function() {
    const ov = document.getElementById('tgnExDetailOverlay');
    if (ov) ov.style.display = 'none';
  },

  openAddModal: function(tab = 'NEW') {
    window.MarketComponent.modalTab = tab;
    if (typeof ProfileAndBagComponent !== 'undefined' && ProfileAndBagComponent.initSavedBag) {
      ProfileAndBagComponent.initSavedBag();
    }

    let ov = document.getElementById('tgnExAddOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tgnExAddOverlay';
      ov.className = 'tgn-ex-overlay';
      ov.onclick = () => window.MarketComponent.closeAddModal();
      document.body.appendChild(ov);
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const bag = (window.AppData && Array.isArray(window.AppData.bag)) ? window.AppData.bag : [];
    const isNew = tab === 'NEW';

    const bagHTML = bag.length === 0
      ? `<p style="font-size:0.8rem; color:#95ada1; text-align:center; padding:1.2rem 0;">Brak kijów w Mojej Torbie 3D.</p>`
      : bag.map(c => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; background:rgba(223,232,227,0.06); border:1px solid rgba(223,232,227,0.14); border-radius:11px; padding:0.62rem 0.78rem; margin-bottom:0.48rem;">
            <div style="min-width:0;">
              <strong style="font-size:0.82rem; color:#f3f6f4; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_exEsc(c.name)}</strong>
              <span style="font-size:0.68rem; color:#95ada1;">${_exEsc(c.loft || '')} • ${_exEsc(c.cond || '9/10')} • ${_exEsc(c.val || '1200 zł')}</span>
            </div>
            <button type="button" class="tgn-ex-btn-msg" onclick="window.MarketComponent.listFromBag(${Number(c.id)})">+ Wystaw</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-ex-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="color:#f3f6f4; font-size:0.98rem;">${_exTxt('modal_title')}</strong>
          <button type="button" style="background:rgba(223,232,227,0.12); border:none; color:#f3f6f4; width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.MarketComponent.closeAddModal()">✕</button>
        </div>

        <div class="tgn-ex-tabs">
          <button type="button" class="tgn-ex-tab ${isNew ? 'active' : ''}" onclick="window.MarketComponent.openAddModal('NEW')">${_exTxt('tab_new')}</button>
          <button type="button" class="tgn-ex-tab ${!isNew ? 'active' : ''}" onclick="window.MarketComponent.openAddModal('BAG')">${_exTxt('tab_bag')} (${bag.length})</button>
        </div>

        ${isNew ? `
          <div class="tgn-ex-form-grid">
            <div style="grid-column:span 2;">
              <label>${_exTxt('f_name')}</label>
              <input type="text" id="mktNewTitle" placeholder="np. Titleist TSR2 10° Tensei Blue 55 Stiff">
            </div>
            <div>
              <label>${_exTxt('f_cat')}</label>
              <select id="mktNewCat">
                <option value="DRIVER">${_exTxt('cat_driver')}</option>
                <option value="IRONS">${_exTxt('cat_irons')}</option>
                <option value="WEDGE">${_exTxt('cat_wedge')}</option>
                <option value="PUTTER">${_exTxt('cat_putter')}</option>
                <option value="BAG">${_exTxt('cat_bag')}</option>
              </select>
            </div>
            <div>
              <label>${_exTxt('f_price')}</label>
              <input type="number" id="mktNewPrice" placeholder="np. 1350">
            </div>
            <div>
              <label>${_exTxt('f_cond')}</label>
              <select id="mktNewCond">
                <option value="10/10 (Mint)">10/10 (Mint)</option>
                <option value="9.5/10" selected>9.5/10</option>
                <option value="9/10">9/10</option>
                <option value="8.5/10">8.5/10</option>
                <option value="8/10">8/10</option>
              </select>
            </div>
            <div>
              <label>${_exTxt('f_city')}</label>
              <input type="text" id="mktNewCity" value="${_exEsc(u.city || 'Warszawa')}">
            </div>
            <div style="grid-column:span 2;">
              <label>${_exTxt('f_desc')}</label>
              <textarea id="mktNewDesc" rows="2" placeholder="Stan główki, gripu, czy w zestawie jest headcover..."></textarea>
            </div>
            <div style="grid-column:span 2;">
              <label>${_exTxt('f_img')}</label>
              <input type="text" id="mktNewImg" placeholder="https://...">
            </div>
          </div>

          <label class="tgn-ex-check-row">
            <input type="checkbox" id="mktNewFeatureHome" checked style="accent-color:#cca454; width:16px; height:16px;">
            <span>${_exTxt('f_feat')}</span>
          </label>

          <button type="button" class="tgn-ex-cta-gold" style="width:100%; justify-content:center; padding:0.7rem;" onclick="window.MarketComponent.submitNewListing()">
            ${_exTxt('f_submit')} →
          </button>
        ` : bagHTML}
      </div>
    `;
    ov.style.display = 'flex';
  },

  closeAddModal: function() {
    const ov = document.getElementById('tgnExAddOverlay');
    if (ov) ov.style.display = 'none';
  },

  listFromBag: function(clubId) {
    const club = (window.AppData && window.AppData.bag ? window.AppData.bag : []).find(c => Number(c.id) === Number(clubId));
    if (!club) return;
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const price = parseInt(String(club.val || '1200').replace(/\D/g, ''), 10) || 1200;
    const title = `${club.name}${club.loft ? ` (${club.loft})` : ''}`;

    const list = window.MarketComponent.getItems();
    list.unshift({
      id: Date.now(),
      title,
      category: window.MarketComponent.detectCategory(title),
      price,
      cond: club.cond || '9/10',
      seller: u.name || 'Marek',
      hcp: String(u.hcp || '12.4'),
      city: u.city || 'Polska',
      desc: `Sprzęt z torby gracza ${u.name || 'TGN'}. Parametry: ${club.loft || 'Standard'}.`,
      imgUrl: club.imgUrl || ''
    });
    window.MarketComponent.saveItems(list);
    window.MarketComponent.closeAddModal();
    if (window.app && window.app.showToast) window.app.showToast(`Wystawiono z Torby 3D: ${title}`);
    window.MarketComponent.refreshView();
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

    if (window.MarketComponent.condFilter === 'MINT') {
      items = items.filter(i => window.MarketComponent.parseCondScore(i.cond) >= 9.9);
    } else if (window.MarketComponent.condFilter === '95') {
      items = items.filter(i => window.MarketComponent.parseCondScore(i.cond) >= 9.5);
    } else if (window.MarketComponent.condFilter === '90') {
      items = items.filter(i => window.MarketComponent.parseCondScore(i.cond) >= 9.0);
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
      return `<div style="grid-column:1/-1; text-align:center; padding:2.5rem 1rem; color:#95ada1; background:rgba(5,24,17,0.72); border-radius:16px; border:1px solid rgba(223,232,227,0.14);">${_exTxt('empty')}</div>`;
    }

    return items.map(item => {
      const imgUrl = _exImg(item.title, item.imgUrl);
      const fallbackUrl = _exFallback(item.title);
      const isFeat = window.MarketComponent.isPromotedOnHome(item.title);
      const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');

      return `
        <article class="tgn-ex-card ${isFeat ? 'is-featured' : ''}" onclick="window.MarketComponent.openDetailModal(${Number(item.id)})">
          <div class="tgn-ex-stage">
            <div class="tgn-ex-photo-mat">
              <img src="${_exEsc(imgUrl)}" alt="${_exEsc(item.title)}" onerror="this.onerror=null; this.src='${_exEsc(fallbackUrl)}';">
            </div>
            ${isFeat ? `<span class="tgn-ex-badge-feat">${_exTxt('feat_badge')}</span>` : ''}
            <span class="tgn-ex-badge-cond">${_exEsc(item.cond)}</span>
          </div>

          <div class="tgn-ex-body">
            <div>
              <div class="tgn-ex-kicker">
                <span>${_exEsc(item.category)} • ${_exEsc(item.city)}</span>
                <span>HCP ${_exEsc(item.hcp || '12.0')}</span>
              </div>
              <h3 class="tgn-ex-card-title">${_exEsc(item.title)}</h3>
              <div class="tgn-ex-seller-line">${_exEsc(item.seller)} • ${_exEsc(item.city)}</div>
            </div>

            <div class="tgn-ex-foot">
              <span class="tgn-ex-price">${item.price} zł</span>
              <div class="tgn-ex-card-btns">
                <button type="button" class="tgn-ex-btn-msg" onclick="event.stopPropagation(); window.app && window.app.openChat('${safeSeller}');">
                  ${_exTxt('msg_btn')}
                </button>
                <button type="button" class="tgn-ex-btn-star ${isFeat ? 'active' : ''}" title="${_exTxt('prom_btn')}" onclick="event.stopPropagation(); window.MarketComponent.togglePromoteOnHome(${Number(item.id)});">
                  ★
                </button>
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

    const allItems = window.MarketComponent.getItems();
    const countByCat = (id) => id === 'ALL' ? allItems.length : allItems.filter(i => i.category === id).length;

    const cats = [
      { id: 'ALL', label: _exTxt('cat_all') },
      { id: 'DRIVER', label: _exTxt('cat_driver') },
      { id: 'IRONS', label: _exTxt('cat_irons') },
      { id: 'WEDGE', label: _exTxt('cat_wedge') },
      { id: 'PUTTER', label: _exTxt('cat_putter') },
      { id: 'BAG', label: _exTxt('cat_bag') }
    ];

    const conds = [
      { id: 'ALL', label: _exTxt('cond_all') },
      { id: 'MINT', label: _exTxt('cond_mint') },
      { id: '95', label: _exTxt('cond_95') },
      { id: '90', label: _exTxt('cond_90') }
    ];

    const sideCatsHTML = cats.map(c => `
      <button type="button" class="tgn-ex-side-btn ${window.MarketComponent.category === c.id ? 'active' : ''}" onclick="window.MarketComponent.setCategory('${c.id}')">
        <span>${c.label}</span>
        <span class="tgn-ex-side-cnt">${countByCat(c.id)}</span>
      </button>
    `).join('');

    const sideCondsHTML = conds.map(cf => `
      <button type="button" class="tgn-ex-side-btn ${window.MarketComponent.condFilter === cf.id ? 'active' : ''}" onclick="window.MarketComponent.setCondFilter('${cf.id}')">
        <span>${cf.label}</span>
      </button>
    `).join('');

    const mobCatsHTML = cats.map(c => `
      <button type="button" class="tgn-ex-cat-chip ${window.MarketComponent.category === c.id ? 'active' : ''}" onclick="window.MarketComponent.setCategory('${c.id}')">${c.label} (${countByCat(c.id)})</button>
    `).join('');

    const colsClass = window.MarketComponent.mobileCols === 1 ? 'cols-1' : 'cols-2';

    return `
      <div class="tgn-ex-wrap">

        <!-- 1. KOMPAKTOWY BANER REDAKCYJNY -->
        <section class="tgn-ex-banner">
          <div class="tgn-ex-banner-left">
            <span class="tgn-ex-eyebrow">${_exTxt('eyebrow')}</span>
            <h1 class="tgn-ex-title">${_exTxt('title')}</h1>
            <p class="tgn-ex-sub">${_exTxt('sub')}</p>
          </div>

          <div class="tgn-ex-banner-right">
            <div class="tgn-ex-stats">
              <div class="tgn-ex-stat">
                <strong>${allItems.length}</strong>
                <span>${_exTxt('stat_ads')}</span>
              </div>
              <div class="tgn-ex-stat-div"></div>
              <div class="tgn-ex-stat">
                <strong>0%</strong>
                <span>${_exTxt('stat_fee')}</span>
              </div>
              <div class="tgn-ex-stat-div"></div>
              <div class="tgn-ex-stat">
                <strong>24/7</strong>
                <span>${_exTxt('stat_chat')}</span>
              </div>
            </div>

            <button type="button" class="tgn-ex-cta-gold" onclick="window.MarketComponent.openAddModal('NEW')">
              ${_exTxt('add_btn')}
            </button>
          </div>
        </section>

        <!-- 2. UKŁAD 2-PANELOWY (LEWY PANEL FILTRÓW + GALERIA) -->
        <div class="tgn-ex-layout">

          <!-- Lewy panel filtrów (Desktop) -->
          <aside class="tgn-ex-sidebar">
            <div class="tgn-ex-side-sec">
              <h4>${_exTxt('sec_cat')}</h4>
              <div class="tgn-ex-side-list">${sideCatsHTML}</div>
            </div>

            <div class="tgn-ex-side-sec">
              <h4>${_exTxt('sec_cond')}</h4>
              <div class="tgn-ex-side-list">${sideCondsHTML}</div>
            </div>

            <div class="tgn-ex-promo-box">
              <strong>${_exTxt('promo_title')}</strong>
              <p>${_exTxt('promo_desc')}</p>
              <button type="button" class="tgn-ex-cta-gold" style="width:100%; justify-content:center; padding:0.46rem 0.9rem; font-size:0.74rem;" onclick="window.MarketComponent.openAddModal('BAG')">
                ${_exTxt('tab_bag')} →
              </button>
            </div>
          </aside>

          <!-- Prawa kolumna: Toolbar + Siatka ofert -->
          <div class="tgn-ex-main">
            <div class="tgn-ex-toolbar">
              <div class="tgn-ex-search">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" value="${_exEsc(window.MarketComponent.searchQuery)}" placeholder="${_exTxt('search_ph')}" oninput="window.MarketComponent.onSearch(this.value)">
              </div>

              <select class="tgn-ex-sort" onchange="window.MarketComponent.setSort(this.value)">
                <option value="NEW" ${window.MarketComponent.sortBy === 'NEW' ? 'selected' : ''}>${_exTxt('sort_new')}</option>
                <option value="PRICE_ASC" ${window.MarketComponent.sortBy === 'PRICE_ASC' ? 'selected' : ''}>${_exTxt('sort_asc')}</option>
                <option value="PRICE_DESC" ${window.MarketComponent.sortBy === 'PRICE_DESC' ? 'selected' : ''}>${_exTxt('sort_desc')}</option>
              </select>

              <!-- Przełącznik 2 kolumny / 1 kolumna na mobile -->
              <div class="tgn-ex-view-toggle">
                <button type="button" class="tgn-ex-vt-btn ${window.MarketComponent.mobileCols === 2 ? 'active' : ''}" title="2 kolumny" onclick="window.MarketComponent.setMobileCols(2)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                </button>
                <button type="button" class="tgn-ex-vt-btn ${window.MarketComponent.mobileCols === 1 ? 'active' : ''}" title="1 kolumna" onclick="window.MarketComponent.setMobileCols(1)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/></svg>
                </button>
              </div>
            </div>

            <div class="tgn-ex-mob-cats">
              ${mobCatsHTML}
            </div>

            <section class="tgn-ex-grid ${colsClass}" id="tgnExGridContainer">
              ${window.MarketComponent.buildCardsHTML()}
            </section>
          </div>

        </div>

      </div>
    `;
  }
};

window.MarketComponent = _marketImpl;
window.MarketplaceComponent = _marketImpl;
