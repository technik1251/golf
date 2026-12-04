/* =========================================================================
   MODUŁ MARKETPLACE C2C v53.0 — MATCHED ROYAL BOTTLE & SMOKED STUDIO EDITION
   - 100% wizualnej spójności ze Stroną Główną (home.js v79.0):
     * Przydymione studio szmaragdowo-platynowe za zdjęciami (zero białych kwadratów)
     * Górny refleks świetlny (::before) i wielotonowy gradient butelkowej zieleni
     * Animowany połysk (shimmer) na złotych przyciskach CTA
     * Wyłącznie eleganckie ikony wektorowe SVG zamiast surowych emoji
   - Zakładki Allegro/Vinted/OLX: Wszystkie oferty | ♥ Obserwowane | Moje ogłoszenia
   - Dopracowana karta ogłoszenia (bez ucinania przycisków na telefonie)
   ========================================================================= */

(function loadMarketStylesV53() {
  [
    'tgnMarketV50Styles',
    'tgnMarketV501Styles',
    'tgnMarketV51Styles',
    'tgnMarketV52Styles',
    'tgnMarketV53Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnMarketV53Styles';
  style.textContent = `
    @keyframes tgnExGoldShimmer {
      0% { transform: translateX(-150%) skewX(-22deg); }
      48%, 100% { transform: translateX(270%) skewX(-22deg); }
    }

    /* Zharmonizowanie aktywnej zakładki Giełda w górnym menu */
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
      gap: 0.95rem;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      color: #dce5e0;
      box-sizing: border-box;
    }

    /* =====================================================================
       1. BANER GIEŁDY + ZAKŁADKI (SPÓJNY Z PANELAMI STRONY GŁÓWNEJ)
       ===================================================================== */
    .tgn-ex-banner {
      position: relative;
      overflow: hidden;
      border-radius: 18px;
      padding: 1.25rem 1.5rem 1.1rem;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(24, 128, 90, 0.2), transparent 58%),
        radial-gradient(ellipse 55% 85% at 94% 15%, rgba(204, 164, 84, 0.14), transparent 62%),
        linear-gradient(166deg, rgba(11, 46, 33, 0.92) 0%, rgba(5, 24, 17, 0.98) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(204, 164, 84, 0.28);
      border-top-color: rgba(245, 223, 158, 0.38);
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(18, 108, 76, 0.14);
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
    }
    .tgn-ex-banner::before,
    .tgn-ex-sidebar::before,
    .tgn-ex-modal::before {
      content: "";
      position: absolute;
      top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(204, 164, 84, 0.55), rgba(243, 246, 244, 0.65), rgba(204, 164, 84, 0.55), transparent);
      z-index: 4;
      pointer-events: none;
    }

    .tgn-ex-banner-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .tgn-ex-banner-left { min-width: 0; flex: 1; }
    .tgn-ex-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 2.3px;
      text-transform: uppercase;
      color: #cca454;
      margin-bottom: 0.22rem;
    }
    .tgn-ex-eyebrow::before {
      content: "";
      width: 16px;
      height: 1px;
      background: linear-gradient(90deg, #9b762d, #f5df9e);
    }
    .tgn-ex-title {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: clamp(1.36rem, 2.4vw, 2rem);
      font-weight: 700;
      color: #f3f6f4;
      margin: 0;
      line-height: 1.14;
      letter-spacing: -0.3px;
    }
    .tgn-ex-sub {
      font-size: 0.79rem;
      color: #c2d4cb;
      margin: 0.28rem 0 0;
      line-height: 1.38;
    }

    /* Złoty przycisk CTA z animowanym połyskiem (identyczny z home.js) */
    .tgn-ex-cta-gold {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 48%, #a37b2e 100%);
      color: #061d14;
      border: 1px solid rgba(255, 245, 214, 0.8);
      border-radius: 999px;
      padding: 0.64rem 1.35rem;
      font-size: 0.82rem;
      font-weight: 800;
      letter-spacing: 0.15px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      white-space: nowrap;
      box-shadow: 0 0 24px rgba(211, 171, 89, 0.34), 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 250, 232, 0.78);
      transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
      flex-shrink: 0;
    }
    .tgn-ex-cta-gold::after {
      content: "";
      position: absolute;
      top: -10%; bottom: -10%; left: 0; width: 44%;
      background: linear-gradient(90deg, transparent, rgba(255, 252, 238, 0.56), transparent);
      animation: tgnExGoldShimmer 4.8s infinite ease-in-out;
      pointer-events: none;
    }
    .tgn-ex-cta-gold:hover {
      transform: translateY(-2px);
      filter: brightness(1.07);
      box-shadow: 0 0 34px rgba(246, 227, 172, 0.52), 0 12px 24px rgba(0, 0, 0, 0.52);
    }

    /* Zakładki widoku: Wszystkie | Obserwowane | Moje ogłoszenia */
    .tgn-ex-mode-tabs {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      border-top: 1px solid rgba(223, 232, 227, 0.11);
      padding-top: 0.78rem;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tgn-ex-mode-tabs::-webkit-scrollbar { display: none; }
    .tgn-ex-mode-btn {
      background: rgba(4, 20, 14, 0.66);
      border: 1px solid rgba(223, 232, 227, 0.18);
      color: #c2d4cb;
      border-radius: 999px;
      padding: 0.38rem 0.92rem;
      font-size: 0.76rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      white-space: nowrap;
      transition: 0.16s;
    }
    .tgn-ex-mode-btn:hover {
      color: #f3f6f4;
      border-color: rgba(245, 223, 158, 0.48);
    }
    .tgn-ex-mode-btn.active {
      background: #ede7d8;
      color: #061d14;
      border-color: #ede7d8;
      font-weight: 800;
    }
    .tgn-ex-mode-cnt {
      background: rgba(6, 29, 20, 0.18);
      border-radius: 999px;
      padding: 1px 7px;
      font-size: 0.68rem;
      font-weight: 800;
    }
    .tgn-ex-mode-btn:not(.active) .tgn-ex-mode-cnt {
      background: rgba(204, 164, 84, 0.18);
      color: #f5df9e;
    }

    /* =====================================================================
       2. UKŁAD 2-PANELOWY (LEWY PANEL FILTRÓW + GALERIA)
       ===================================================================== */
    .tgn-ex-layout {
      display: grid;
      grid-template-columns: 272px minmax(0, 1fr);
      gap: 1.05rem;
      align-items: start;
    }

    .tgn-ex-sidebar {
      position: sticky;
      top: 76px;
      overflow: hidden;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(24, 128, 90, 0.18), transparent 58%),
        linear-gradient(166deg, rgba(11, 46, 33, 0.9) 0%, rgba(5, 24, 17, 0.97) 100%);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-top-color: rgba(223, 232, 227, 0.24);
      border-radius: 18px;
      padding: 1.08rem;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      box-shadow: 0 18px 38px -12px rgba(0, 0, 0, 0.65);
    }
    .tgn-ex-side-sec h4 {
      font-size: 0.67rem;
      font-weight: 800;
      letter-spacing: 1.4px;
      text-transform: uppercase;
      color: #cca454;
      margin: 0 0 0.48rem;
    }
    .tgn-ex-side-list {
      display: flex;
      flex-direction: column;
      gap: 0.24rem;
    }
    .tgn-ex-side-btn {
      width: 100%;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 0.45rem 0.66rem;
      color: #c2d4cb;
      font-size: 0.79rem;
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
      font-size: 0.67rem;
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

    .tgn-ex-price-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.45rem;
    }
    .tgn-ex-price-inputs input {
      width: 100%;
      background: rgba(4, 20, 14, 0.76);
      border: 1px solid rgba(223, 232, 227, 0.2);
      border-radius: 9px;
      padding: 0.44rem 0.58rem;
      color: #f3f6f4;
      font-size: 0.76rem;
      outline: none;
      box-sizing: border-box;
    }
    .tgn-ex-price-inputs input:focus { border-color: #cca454; }
    .tgn-ex-price-inputs input::placeholder { color: #779084; }

    /* Toolbar nad ofertami */
    .tgn-ex-main {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      min-width: 0;
    }
    .tgn-ex-toolbar {
      display: flex;
      align-items: center;
      gap: 0.52rem;
      background: linear-gradient(166deg, rgba(11, 46, 33, 0.88) 0%, rgba(5, 24, 17, 0.95) 100%);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-radius: 14px;
      padding: 0.52rem 0.68rem;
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
       3. KARTY OGŁOSZEŃ C2C — SMOKED EMERALD STUDIO (IDENTYCZNE JAK HOME.JS)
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
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.54);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    .tgn-ex-card.is-featured {
      border-color: rgba(204, 164, 84, 0.55);
      border-top-color: rgba(245, 223, 158, 0.72);
      box-shadow: 0 16px 34px rgba(0, 0, 0, 0.6), 0 0 20px rgba(204, 164, 84, 0.14);
    }
    .tgn-ex-card:hover {
      transform: translateY(-4px);
      border-color: #f5df9e;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.66), 0 0 24px rgba(245, 223, 158, 0.2);
    }

    /* Przydymione studio szmaragdowo-platynowe (spójne z home.js v79) */
    .tgn-ex-stage {
      position: relative;
      width: 100%;
      height: 196px;
      background: radial-gradient(ellipse 72% 68% at 50% 45%, #b6c4bd 0%, #6f887c 56%, #1f3c30 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1px solid rgba(204, 164, 84, 0.3);
      box-shadow: inset 0 0 28px rgba(4, 20, 14, 0.58);
    }
    .tgn-ex-stage::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(4, 20, 14, 0.14) 0%, transparent 32%, rgba(5, 24, 17, 0.36) 100%);
      pointer-events: none;
    }
    .tgn-ex-stage img.studio-cutout {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 10px;
      mix-blend-mode: multiply;
      filter: contrast(1.13) brightness(1.05);
      transition: transform 0.28s ease;
    }
    .tgn-ex-stage img.photo-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.28s ease;
    }
    .tgn-ex-card:hover .tgn-ex-stage img { transform: scale(1.07); }

    .tgn-ex-badge-feat {
      position: absolute;
      top: 9px;
      left: 9px;
      z-index: 2;
      background: linear-gradient(135deg, #f6e3ac 0%, #cca454 100%);
      color: #061d14;
      border: 1px solid rgba(255, 250, 232, 0.85);
      font-size: 0.62rem;
      font-weight: 900;
      letter-spacing: 0.3px;
      padding: 3px 9px;
      border-radius: 999px;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
    }

    .tgn-ex-watch-fab {
      position: absolute;
      top: 9px;
      right: 9px;
      z-index: 3;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(5, 24, 17, 0.88);
      border: 1px solid rgba(223, 232, 227, 0.3);
      color: #f3f6f4;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      backdrop-filter: blur(6px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
      transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease;
    }
    .tgn-ex-watch-fab:hover {
      transform: scale(1.1);
      border-color: #f5df9e;
    }
    .tgn-ex-watch-fab.watched {
      background: rgba(24, 92, 64, 0.96);
      border-color: #f5df9e;
      color: #f5df9e;
    }

    .tgn-ex-cond-chip {
      position: absolute;
      bottom: 9px;
      left: 9px;
      z-index: 2;
      background: rgba(5, 24, 17, 0.92);
      color: #f5df9e;
      border: 1px solid rgba(204, 164, 84, 0.58);
      font-size: 0.65rem;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 999px;
      backdrop-filter: blur(6px);
    }

    .tgn-ex-body {
      padding: 0.84rem 0.94rem 0.9rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      gap: 0.5rem;
    }
    .tgn-ex-kicker {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.35rem;
      font-size: 0.66rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: #cca454;
      margin-bottom: 0.2rem;
    }
    .tgn-ex-kicker span:first-child {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-ex-card-title {
      font-size: 0.95rem;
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
    .tgn-ex-delivery-tag {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.68rem;
      color: #95ada1;
      margin-top: 0.3rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-ex-delivery-tag svg { color: #7fd1ae; flex-shrink: 0; }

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
      font-size: 1.16rem;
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
      background: rgba(204, 164, 84, 0.14);
      border: 1px solid rgba(245, 223, 158, 0.48);
      color: #ede7d8;
      border-radius: 999px;
      padding: 0.38rem 0.82rem;
      font-size: 0.73rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: 0.18s;
    }
    .tgn-ex-btn-msg svg { color: #f5df9e; transition: 0.18s; }
    .tgn-ex-btn-msg:hover {
      background: linear-gradient(135deg, #f5df9e, #cca454);
      border-color: #f5df9e;
      color: #061d14;
      transform: translateY(-1px);
    }
    .tgn-ex-btn-msg:hover svg { color: #061d14; }

    .tgn-ex-btn-boost {
      background: rgba(204, 164, 84, 0.14);
      border: 1px solid rgba(204, 164, 84, 0.48);
      color: #f5df9e;
      border-radius: 999px;
      padding: 0.34rem 0.68rem;
      font-size: 0.68rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .tgn-ex-btn-boost:hover { background: rgba(204, 164, 84, 0.28); }

    /* =====================================================================
       4. KARTA OGŁOSZENIA (MODAL DOPASOWANY 1:1 DO STYLU PORTALU)
       ===================================================================== */
    .tgn-ex-overlay {
      position: fixed;
      inset: 0;
      background: rgba(2, 12, 8, 0.86);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0.75rem;
    }
    .tgn-ex-modal {
      position: relative;
      width: 100%;
      max-width: 560px;
      max-height: 92dvh;
      overflow-y: auto;
      background:
        radial-gradient(ellipse 65% 45% at 0% 0%, rgba(24, 128, 90, 0.22), transparent 60%),
        radial-gradient(ellipse 60% 45% at 100% 0%, rgba(204, 164, 84, 0.14), transparent 60%),
        linear-gradient(166deg, #0b3424 0%, #041710 100%);
      border: 1px solid rgba(204, 164, 84, 0.44);
      border-top-color: rgba(245, 223, 158, 0.65);
      border-radius: 20px;
      padding: 1.15rem 1.3rem 1.3rem;
      box-shadow: 0 28px 68px rgba(0, 0, 0, 0.92), 0 0 32px rgba(18, 108, 76, 0.22);
      color: #dce5e0;
      box-sizing: border-box;
    }

    .tgn-ex-modal-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.6rem;
      margin-bottom: 0.65rem;
    }
    .tgn-ex-back-pill {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(223, 232, 227, 0.22);
      color: #ede7d8;
      border-radius: 999px;
      padding: 0.3rem 0.78rem;
      font-size: 0.72rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      transition: 0.16s;
    }
    .tgn-ex-back-pill:hover {
      border-color: #f5df9e;
      color: #f5df9e;
    }
    .tgn-ex-close-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(223, 232, 227, 0.24);
      color: #f3f6f4;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: 0.16s;
    }
    .tgn-ex-close-btn:hover {
      background: rgba(204, 164, 84, 0.24);
      border-color: #f5df9e;
      color: #f5df9e;
    }

    .tgn-ex-detail-title {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: clamp(1.22rem, 2.3vw, 1.52rem);
      font-weight: 700;
      color: #f3f6f4;
      margin: 0.2rem 0 0.75rem;
      line-height: 1.22;
    }

    /* Przydymione studio szmaragdowe również w widoku szczegółów! */
    .tgn-ex-detail-stage {
      position: relative;
      width: 100%;
      height: 235px;
      border-radius: 15px;
      background: radial-gradient(ellipse 72% 68% at 50% 45%, #b6c4bd 0%, #6f887c 56%, #1f3c30 100%);
      border: 1px solid rgba(204, 164, 84, 0.42);
      box-shadow: inset 0 0 32px rgba(4, 20, 14, 0.62), 0 12px 26px rgba(0, 0, 0, 0.45);
      overflow: hidden;
      margin-bottom: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tgn-ex-detail-stage img.studio-cutout {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 14px;
      mix-blend-mode: multiply;
      filter: contrast(1.13) brightness(1.05);
    }
    .tgn-ex-detail-stage img.photo-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .tgn-ex-price-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.6rem;
      padding-bottom: 0.78rem;
      border-bottom: 1px solid rgba(223, 232, 227, 0.12);
    }
    .tgn-ex-detail-price {
      font-size: 1.62rem;
      font-weight: 800;
      color: #f2da96;
      letter-spacing: -0.35px;
      white-space: nowrap;
    }

    .tgn-ex-watch-outline {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(223, 232, 227, 0.25);
      color: #ede7d8;
      border-radius: 999px;
      padding: 0.5rem 0.95rem;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      flex-shrink: 0;
      transition: 0.16s;
    }
    .tgn-ex-watch-outline:hover {
      border-color: #f5df9e;
      color: #f5df9e;
    }
    .tgn-ex-watch-outline.watched {
      background: rgba(18, 94, 66, 0.62);
      border-color: #f5df9e;
      color: #f5df9e;
    }

    .tgn-ex-specs-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
      margin: 0.82rem 0;
    }
    .tgn-ex-spec-box {
      background: rgba(4, 20, 14, 0.66);
      border: 1px solid rgba(223, 232, 227, 0.14);
      border-radius: 11px;
      padding: 0.52rem 0.68rem;
    }
    .tgn-ex-spec-box span {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.62rem;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: #95ada1;
      font-weight: 700;
    }
    .tgn-ex-spec-box span svg { color: #cca454; }
    .tgn-ex-spec-box strong {
      display: block;
      font-size: 0.81rem;
      color: #f3f6f4;
      margin-top: 3px;
      line-height: 1.28;
    }

    /* Pasek propozycji ceny w stylistyce butelkowej zieleni ze złotem */
    .tgn-ex-offer-bar {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      background: rgba(4, 20, 14, 0.74);
      border: 1px solid rgba(204, 164, 84, 0.28);
      border-radius: 12px;
      padding: 0.38rem 0.42rem 0.38rem 0.75rem;
      margin-bottom: 0.72rem;
    }
    .tgn-ex-offer-bar:focus-within { border-color: #f5df9e; }
    .tgn-ex-offer-bar input {
      flex: 1;
      background: transparent;
      border: none;
      color: #f3f6f4;
      font-size: 0.84rem;
      font-weight: 700;
      outline: none;
      min-width: 0;
    }
    .tgn-ex-offer-btn {
      background: rgba(204, 164, 84, 0.16);
      border: 1px solid rgba(245, 223, 158, 0.48);
      color: #f5df9e;
      border-radius: 9px;
      padding: 0.46rem 0.88rem;
      font-size: 0.75rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      transition: 0.16s;
    }
    .tgn-ex-offer-btn:hover {
      background: rgba(204, 164, 84, 0.3);
      border-color: #f5df9e;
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
    .tgn-ex-paid-boost {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: rgba(204, 164, 84, 0.12);
      border: 1px solid rgba(204, 164, 84, 0.38);
      border-radius: 11px;
      padding: 0.62rem 0.8rem;
      margin-bottom: 0.9rem;
      cursor: pointer;
    }

    @media (max-width: 1120px) {
      .tgn-ex-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 860px) {
      .tgn-ex-layout { grid-template-columns: 1fr; }
      .tgn-ex-sidebar { display: none; }
      .tgn-ex-mob-cats { display: flex; }
      .tgn-ex-view-toggle { display: inline-flex; }
    }
    @media (max-width: 640px) {
      .tgn-ex-wrap { gap: 0.72rem; padding: 0.2rem 0 4.8rem; }
      .tgn-ex-banner { padding: 0.88rem 0.95rem; border-radius: 14px; gap: 0.68rem; }
      .tgn-ex-eyebrow { font-size: 0.56rem; letter-spacing: 1.8px; margin-bottom: 0.15rem; }
      .tgn-ex-title { font-size: 1.24rem; }
      .tgn-ex-sub { display: none; }
      .tgn-ex-cta-gold { padding: 0.48rem 0.96rem; font-size: 0.74rem; }
      .tgn-ex-mode-tabs { padding-top: 0.62rem; }
      .tgn-ex-mode-btn { padding: 0.32rem 0.76rem; font-size: 0.71rem; }

      .tgn-ex-toolbar { padding: 0.44rem 0.52rem; gap: 0.42rem; border-radius: 12px; }
      .tgn-ex-search { padding: 0.38rem 0.58rem; }
      .tgn-ex-search input { font-size: 0.75rem; }
      .tgn-ex-sort { padding: 0.4rem 0.5rem; font-size: 0.7rem; max-width: 112px; }

      .tgn-ex-grid.cols-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.62rem;
      }
      .tgn-ex-grid.cols-2 .tgn-ex-stage { height: 136px; }
      .tgn-ex-grid.cols-2 .tgn-ex-badge-feat { top: 7px; left: 7px; font-size: 0.54rem; padding: 2px 6px; }
      .tgn-ex-grid.cols-2 .tgn-ex-watch-fab { top: 7px; right: 7px; width: 27px; height: 27px; }
      .tgn-ex-grid.cols-2 .tgn-ex-cond-chip { bottom: 7px; left: 7px; font-size: 0.56rem; padding: 2px 6px; }
      .tgn-ex-grid.cols-2 .tgn-ex-body { padding: 0.62rem 0.66rem 0.68rem; gap: 0.42rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-kicker { font-size: 0.56rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-kicker span:last-child { display: none; }
      .tgn-ex-grid.cols-2 .tgn-ex-card-title { font-size: 0.8rem; min-height: 2.55em; }
      .tgn-ex-grid.cols-2 .tgn-ex-delivery-tag { font-size: 0.61rem; margin-top: 0.18rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-foot { padding-top: 0.46rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-price { font-size: 0.94rem; }
      .tgn-ex-grid.cols-2 .tgn-ex-btn-msg { padding: 0.3rem 0.62rem; font-size: 0.66rem; }

      .tgn-ex-grid.cols-1 { grid-template-columns: 1fr; gap: 0.82rem; }
      .tgn-ex-grid.cols-1 .tgn-ex-stage { height: 195px; }

      .tgn-ex-modal { padding: 0.95rem 1rem 1.1rem; border-radius: 16px; }
      .tgn-ex-detail-stage { height: 195px; }
      .tgn-ex-detail-price { font-size: 1.38rem; }
      .tgn-ex-watch-outline { padding: 0.44rem 0.8rem; font-size: 0.72rem; }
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

/* Zdjęcia z katalogu bez własnego URL blendujemy w studio; zdjęcia z pleneru/telefonu pokazujemy naturalnie */
const _exImgClass = (item, resolvedUrl) => {
  const custom = String(item.imgUrl || '').trim();
  const url = String(resolvedUrl || '').toLowerCase();
  if (custom || url.includes('unsplash.com') || url.startsWith('data:')) {
    return 'photo-cover';
  }
  return 'studio-cutout';
};

const _exIcons = {
  msg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  handshake: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
  pkg: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  shield: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  user: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  back: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  close: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
};

const _exHeartSvg = (filled) => filled
  ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
  : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;

const _exTxt = (key) => {
  const lang = (window.TGN_I18N && window.TGN_I18N.getLang) ? window.TGN_I18N.getLang() : 'pl';
  const map = {
    pl: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'Giełda Sprzętu C2C',
      sub: 'Kupuj, sprzedawaj i negocjuj ceny bezpośrednio z golfistami — bez prowizji pośredników.',
      add_btn: '+ Wystaw ogłoszenie',
      tab_all: 'Wszystkie oferty',
      tab_watch: 'Obserwowane',
      tab_mine: 'Moje ogłoszenia',
      sec_cat: 'Kategorie sprzętu',
      sec_price: 'Cena (PLN)',
      price_from: 'Od zł',
      price_to: 'Do zł',
      sec_cond: 'Stan sprzętu',
      search_ph: 'Szukaj kija, marki, miasta...',
      sort_new: 'Najnowsze',
      sort_asc: 'Cena: od najniższej',
      sort_desc: 'Cena: od najwyższej',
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
      feat_badge: '★ WYRÓŻNIONE',
      delivery_tag: 'InPost / Kurier DPD • Odbiór',
      back_btn: 'Giełda C2C',
      watch_short: 'Obserwuj',
      watch_added: 'Obserwowane',
      msg_btn: 'Napisz',
      msg_full: 'Napisz wiadomość',
      offer_ph: 'Twoja propozycja (zł)...',
      offer_btn: 'Złóż ofertę',
      boost_buy: 'Wyróżnij (19 zł)',
      boost_active: '★ Wyróżnione',
      empty_watch: 'Nie masz jeszcze żadnych obserwowanych ogłoszeń. Kliknij serduszko przy wybranym kiju.',
      empty_mine: 'Nie wystawiłeś jeszcze żadnego sprzętu. Kliknij „+ Wystaw ogłoszenie”.',
      empty: 'Brak ogłoszeń spełniających wybrane kryteria.',
      d_cond: 'Stan',
      d_city: 'Lokalizacja',
      d_seller: 'Sprzedawca',
      d_delivery: 'Dostawa i odbiór',
      modal_title: 'Wystaw ogłoszenie na Giełdzie C2C',
      m_tab_new: 'Nowe ogłoszenie',
      m_tab_bag: 'Z Mojej Torby 3D',
      f_name: 'Tytuł ogłoszenia (marka, model, loft, shaft) *',
      f_cat: 'Kategoria',
      f_price: 'Cena (PLN) *',
      f_cond: 'Stan',
      f_city: 'Miasto',
      f_desc: 'Opis dla kupującego',
      f_img: 'Link URL zdjęcia (opcjonalnie)',
      f_boost_title: '★ Pakiet Wyróżnienie na Stronie Głównej (7 dni)',
      f_boost_sub: 'Twoja oferta trafi na samą górę portalu TGN',
      f_submit: 'Opublikuj ogłoszenie'
    },
    en: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'C2C Golf Marketplace',
      sub: 'Buy, sell, and negotiate prices directly with fellow golfers — 0% commission.',
      add_btn: '+ Post listing',
      tab_all: 'All listings',
      tab_watch: 'Watchlist',
      tab_mine: 'My listings',
      sec_cat: 'Categories',
      sec_price: 'Price (PLN)',
      price_from: 'From',
      price_to: 'To',
      sec_cond: 'Condition',
      search_ph: 'Search club, brand, city...',
      sort_new: 'Latest',
      sort_asc: 'Price: Low to High',
      sort_desc: 'Price: High to Low',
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
      feat_badge: '★ FEATURED',
      delivery_tag: 'Courier / Locker • Pickup',
      back_btn: 'C2C Market',
      watch_short: 'Watch',
      watch_added: 'Watching',
      msg_btn: 'Message',
      msg_full: 'Message seller',
      offer_ph: 'Your offer (PLN)...',
      offer_btn: 'Send offer',
      boost_buy: 'Boost (19 PLN)',
      boost_active: '★ Featured',
      empty_watch: 'Your watchlist is empty. Tap the heart icon on any listing to save it here.',
      empty_mine: 'You have not posted any listings yet. Tap "+ Post listing".',
      empty: 'No listings match your selected filters.',
      d_cond: 'Condition',
      d_city: 'Location',
      d_seller: 'Seller',
      d_delivery: 'Shipping & pickup',
      modal_title: 'Post a Listing on C2C Market',
      m_tab_new: 'New Listing',
      m_tab_bag: 'From My 3D Bag',
      f_name: 'Title (brand, model, loft, shaft) *',
      f_cat: 'Category',
      f_price: 'Price (PLN) *',
      f_cond: 'Condition',
      f_city: 'City',
      f_desc: 'Description',
      f_img: 'Photo URL (optional)',
      f_boost_title: '★ Homepage Spotlight Boost (7 days)',
      f_boost_sub: 'Pin your listing at the top of the TGN Homepage',
      f_submit: 'Publish Listing'
    },
    de: {
      eyebrow: 'TGN PRIVATE EXCHANGE',
      title: 'C2C Golf-Börse',
      sub: 'Kaufen, verkaufen und Preisvorschläge senden — 0% Provision unter Golfern.',
      add_btn: '+ Inserieren',
      tab_all: 'Alle Inserate',
      tab_watch: 'Merkliste',
      tab_mine: 'Meine Inserate',
      sec_cat: 'Kategorien',
      sec_price: 'Preis (PLN)',
      price_from: 'Von',
      price_to: 'Bis',
      sec_cond: 'Zustand',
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
      delivery_tag: 'Paketversand • Abholung',
      back_btn: 'C2C-Börse',
      watch_short: 'Merken',
      watch_added: 'Gemerkt',
      msg_btn: 'Nachricht',
      msg_full: 'Verkäufer kontaktieren',
      offer_ph: 'Preisvorschlag (PLN)...',
      offer_btn: 'Angebot senden',
      boost_buy: 'Highlight (19 PLN)',
      boost_active: '★ Hervorgehoben',
      empty_watch: 'Deine Merkliste ist noch leer. Klicke auf das Herz bei einem Inserat.',
      empty_mine: 'Du hast noch keine eigenen Inserate erstellt.',
      empty: 'Keine Inserate für diese Filter gefunden.',
      d_cond: 'Zustand',
      d_city: 'Standort',
      d_seller: 'Verkäufer',
      d_delivery: 'Versand & Abholung',
      modal_title: 'Inserat auf der C2C-Börse erstellen',
      m_tab_new: 'Neues Inserat',
      m_tab_bag: 'Aus meinem 3D-Bag',
      f_name: 'Titel (Marke, Modell, Loft, Schaft) *',
      f_cat: 'Kategorie',
      f_price: 'Preis (PLN) *',
      f_cond: 'Zustand',
      f_city: 'Stadt',
      f_desc: 'Beschreibung',
      f_img: 'Bild-URL (optional)',
      f_boost_title: '★ Startseiten-Highlight (7 Tage)',
      f_boost_sub: 'Platziere dein Inserat oben auf der TGN-Startseite',
      f_submit: 'Inserat veröffentlichen'
    }
  };
  return (map[lang] && map[lang][key]) || map.pl[key] || key;
};

const _marketImpl = {
  storageKey: 'tgn_c2c_market_items_v50',
  watchKey: 'tgn_c2c_watchlist_v52',
  viewMode: 'ALL',
  category: 'ALL',
  condFilter: 'ALL',
  priceMin: '',
  priceMax: '',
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

  getWatchlist: function() {
    try {
      const raw = localStorage.getItem(this.watchKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(Number);
      }
    } catch (e) {}
    return [];
  },

  isWatched: function(itemId) {
    return window.MarketComponent.getWatchlist().includes(Number(itemId));
  },

  toggleWatch: function(itemId) {
    const id = Number(itemId);
    const list = window.MarketComponent.getWatchlist();
    const exists = list.includes(id);
    const next = exists ? list.filter(x => x !== id) : [id, ...list];
    try { localStorage.setItem(this.watchKey, JSON.stringify(next)); } catch (e) {}

    if (window.app && window.app.showToast) {
      window.app.showToast(exists ? 'Usunięto z obserwowanych.' : 'Dodano do obserwowanych ♥');
    }
    window.MarketComponent.refreshView();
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

  setViewMode: function(mode) {
    window.MarketComponent.viewMode = mode;
    window.MarketComponent.refreshView();
  },

  setCategory: function(cat) {
    window.MarketComponent.category = cat;
    window.MarketComponent.refreshView();
  },

  setCondFilter: function(cf) {
    window.MarketComponent.condFilter = cf;
    window.MarketComponent.refreshView();
  },

  setPriceRange: function(minVal, maxVal) {
    window.MarketComponent.priceMin = String(minVal || '').replace(/\D/g, '');
    window.MarketComponent.priceMax = String(maxVal || '').replace(/\D/g, '');
    const grid = document.getElementById('tgnExGridContainer');
    if (grid) {
      grid.innerHTML = window.MarketComponent.buildCardsHTML();
    }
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

  buyBoostForListing: function(itemId) {
    const item = window.MarketComponent.getItems().find(i => Number(i.id) === Number(itemId));
    if (!item || !window.HomeFeaturedC2C) return;

    const ads = window.HomeFeaturedC2C.getAds();
    if (!ads.some(a => String(a.title).toLowerCase() === String(item.title).toLowerCase())) {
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
    }
    if (window.app && window.app.showToast) {
      window.app.showToast(`Aktywowano płatne wyróżnienie (7 dni): ${item.title}`);
    }
    window.MarketComponent.refreshView();
  },

  sendPriceOffer: function(itemId) {
    const item = window.MarketComponent.getItems().find(i => Number(i.id) === Number(itemId));
    const inp = document.getElementById('tgnExOfferInput');
    const proposed = parseInt(inp?.value, 10);
    if (!item || !proposed) {
      if (window.app && window.app.showToast) window.app.showToast('Wpisz proponowaną kwotę w PLN!');
      return;
    }
    const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');
    window.MarketComponent.closeDetailModal();

    if (window.FloatingAiWidget && typeof window.FloatingAiWidget.pushChatMessage === 'function') {
      window.FloatingAiWidget.open();
      window.FloatingAiWidget.pushChatMessage(`Propozycja ceny za „${item.title}”: ${proposed} zł (cena z ogłoszenia: ${item.price} zł).`);
    } else if (window.app && typeof window.app.openChat === 'function') {
      window.app.openChat(safeSeller);
    }
  },

  /* Karta ogłoszenia dopasowana 1:1 do estetyki portalu TGN */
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
    const imgCls = _exImgClass(item, imgUrl);
    const watched = window.MarketComponent.isWatched(item.id);
    const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');
    const suggestedOffer = Math.max(50, Math.round((item.price * 0.9) / 10) * 10);

    ov.innerHTML = `
      <div class="tgn-ex-modal" onclick="event.stopPropagation()">
        <div class="tgn-ex-modal-top">
          <button type="button" class="tgn-ex-back-pill" onclick="window.MarketComponent.closeDetailModal()">
            ${_exIcons.back} <span>${_exTxt('back_btn')}</span>
          </button>
          <span style="font-size:0.65rem; font-weight:800; letter-spacing:1.4px; text-transform:uppercase; color:#cca454;">${_exEsc(item.category)} • ${_exEsc(item.city)}</span>
          <button type="button" class="tgn-ex-close-btn" aria-label="Zamknij" onclick="window.MarketComponent.closeDetailModal()">
            ${_exIcons.close}
          </button>
        </div>

        <h3 class="tgn-ex-detail-title">${_exEsc(item.title)}</h3>

        <div class="tgn-ex-detail-stage">
          <img class="${imgCls}" src="${_exEsc(imgUrl)}" alt="${_exEsc(item.title)}" onerror="this.onerror=null; this.className='photo-cover'; this.src='${_exEsc(fallbackUrl)}';">
        </div>

        <div class="tgn-ex-price-bar">
          <strong class="tgn-ex-detail-price">${item.price} zł</strong>
          <button type="button" class="tgn-ex-watch-outline ${watched ? 'watched' : ''}" onclick="window.MarketComponent.toggleWatch(${Number(item.id)}); window.MarketComponent.openDetailModal(${Number(item.id)});">
            ${_exHeartSvg(watched)}
            <span>${watched ? _exTxt('watch_added') : _exTxt('watch_short')}</span>
          </button>
        </div>

        <div class="tgn-ex-specs-grid">
          <div class="tgn-ex-spec-box">
            <span>${_exIcons.shield} ${_exTxt('d_cond')}</span>
            <strong style="color:#f5df9e;">${_exEsc(item.cond)}</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exIcons.pin} ${_exTxt('d_city')}</span>
            <strong>${_exEsc(item.city)}</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exIcons.user} ${_exTxt('d_seller')}</span>
            <strong>${_exEsc(item.seller)} • HCP ${_exEsc(item.hcp || '12.0')} ★ 4.9</strong>
          </div>
          <div class="tgn-ex-spec-box">
            <span>${_exIcons.pkg} ${_exTxt('d_delivery')}</span>
            <strong>${_exTxt('delivery_tag')}</strong>
          </div>
        </div>

        <p style="font-size:0.82rem; color:#dce5e0; line-height:1.48; margin:0.45rem 0 0.85rem;">${_exEsc(item.desc)}</p>

        <div class="tgn-ex-offer-bar">
          <input type="number" id="tgnExOfferInput" value="${suggestedOffer}" placeholder="${_exTxt('offer_ph')}">
          <button type="button" class="tgn-ex-offer-btn" onclick="window.MarketComponent.sendPriceOffer(${Number(item.id)})">
            ${_exIcons.handshake} <span>${_exTxt('offer_btn')}</span>
          </button>
        </div>

        <button type="button" class="tgn-ex-cta-gold" style="width:100%; justify-content:center; padding:0.7rem 1.2rem;" onclick="window.MarketComponent.closeDetailModal(); window.app && window.app.openChat('${safeSeller}');">
          ${_exIcons.msg} <span>${_exTxt('msg_full')}</span>
        </button>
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
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem;">
          <strong style="color:#f3f6f4; font-size:0.98rem;">${_exTxt('modal_title')}</strong>
          <button type="button" class="tgn-ex-close-btn" onclick="window.MarketComponent.closeAddModal()">${_exIcons.close}</button>
        </div>

        <div class="tgn-ex-tabs">
          <button type="button" class="tgn-ex-tab ${isNew ? 'active' : ''}" onclick="window.MarketComponent.openAddModal('NEW')">${_exTxt('m_tab_new')}</button>
          <button type="button" class="tgn-ex-tab ${!isNew ? 'active' : ''}" onclick="window.MarketComponent.openAddModal('BAG')">${_exTxt('m_tab_bag')} (${bag.length})</button>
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

          <label class="tgn-ex-paid-boost">
            <div style="display:flex; align-items:center; gap:9px; min-width:0;">
              <input type="checkbox" id="mktNewPaidBoost" style="accent-color:#cca454; width:16px; height:16px; flex-shrink:0;">
              <div>
                <strong style="display:block; font-size:0.76rem; color:#f5df9e;">${_exTxt('f_boost_title')}</strong>
                <span style="display:block; font-size:0.66rem; color:#c2d4cb;">${_exTxt('f_boost_sub')}</span>
              </div>
            </div>
            <span style="font-size:0.78rem; font-weight:800; color:#f5df9e; white-space:nowrap;">+19 zł</span>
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
    window.MarketComponent.viewMode = 'MINE';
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
    const paidBoost = Boolean(document.getElementById('mktNewPaidBoost')?.checked);

    if (!title || !price) {
      if (window.app && window.app.showToast) window.app.showToast('Uzupełnij tytuł oraz cenę ogłoszenia!');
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

    if (paidBoost && window.HomeFeaturedC2C) {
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
    window.MarketComponent.viewMode = 'ALL';
    if (window.app && window.app.showToast) {
      window.app.showToast(paidBoost
        ? `Opublikowano i wyróżniono na Stronie Głównej: ${title}`
        : `Opublikowano ogłoszenie: ${title}`);
    }
    window.MarketComponent.refreshView();
  },

  buildCardsHTML: function() {
    let items = [...window.MarketComponent.getItems()];
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const myName = String(u.name || 'Marek').toLowerCase();

    if (window.MarketComponent.viewMode === 'WATCHLIST') {
      const watchIds = window.MarketComponent.getWatchlist();
      items = items.filter(i => watchIds.includes(Number(i.id)));
    } else if (window.MarketComponent.viewMode === 'MINE') {
      items = items.filter(i => String(i.seller || '').toLowerCase().includes(myName));
    }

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

    const pMin = parseInt(window.MarketComponent.priceMin, 10);
    if (!isNaN(pMin) && pMin > 0) {
      items = items.filter(i => Number(i.price) >= pMin);
    }
    const pMax = parseInt(window.MarketComponent.priceMax, 10);
    if (!isNaN(pMax) && pMax > 0) {
      items = items.filter(i => Number(i.price) <= pMax);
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
      const emptyMsg = window.MarketComponent.viewMode === 'WATCHLIST'
        ? _exTxt('empty_watch')
        : window.MarketComponent.viewMode === 'MINE'
          ? _exTxt('empty_mine')
          : _exTxt('empty');
      return `<div style="grid-column:1/-1; text-align:center; padding:2.5rem 1.2rem; color:#95ada1; background:rgba(5,24,17,0.72); border-radius:16px; border:1px solid rgba(223,232,227,0.14); font-size:0.84rem; line-height:1.5;">${emptyMsg}</div>`;
    }

    return items.map(item => {
      const imgUrl = _exImg(item.title, item.imgUrl);
      const fallbackUrl = _exFallback(item.title);
      const imgCls = _exImgClass(item, imgUrl);
      const isFeat = window.MarketComponent.isPromotedOnHome(item.title);
      const watched = window.MarketComponent.isWatched(item.id);
      const isMine = String(item.seller || '').toLowerCase().includes(myName);
      const safeSeller = String(item.seller || 'Gracz').replace(/['"\\]/g, '');

      return `
        <article class="tgn-ex-card ${isFeat ? 'is-featured' : ''}" onclick="window.MarketComponent.openDetailModal(${Number(item.id)})">
          <div class="tgn-ex-stage">
            <img class="${imgCls}" src="${_exEsc(imgUrl)}" alt="${_exEsc(item.title)}" onerror="this.onerror=null; this.className='photo-cover'; this.src='${_exEsc(fallbackUrl)}';">
            ${isFeat ? `<span class="tgn-ex-badge-feat">${_exTxt('feat_badge')}</span>` : ''}
            <button type="button" class="tgn-ex-watch-fab ${watched ? 'watched' : ''}" title="${watched ? _exTxt('watch_added') : _exTxt('watch_short')}" onclick="event.stopPropagation(); window.MarketComponent.toggleWatch(${Number(item.id)});">
              ${_exHeartSvg(watched)}
            </button>
            <span class="tgn-ex-cond-chip">${_exEsc(item.cond)}</span>
          </div>

          <div class="tgn-ex-body">
            <div>
              <div class="tgn-ex-kicker">
                <span>${_exEsc(item.city)}</span>
                <span>${_exEsc(item.seller)}</span>
              </div>
              <h3 class="tgn-ex-card-title">${_exEsc(item.title)}</h3>
              <div class="tgn-ex-delivery-tag">${_exIcons.pkg} <span>${_exTxt('delivery_tag')}</span></div>
            </div>

            <div class="tgn-ex-foot">
              <span class="tgn-ex-price">${item.price} zł</span>
              <div class="tgn-ex-card-btns">
                ${isMine
                  ? `<button type="button" class="tgn-ex-btn-boost" onclick="event.stopPropagation(); window.MarketComponent.buyBoostForListing(${Number(item.id)});">
                      ${isFeat ? _exTxt('boost_active') : _exTxt('boost_buy')}
                    </button>`
                  : `<button type="button" class="tgn-ex-btn-msg" onclick="event.stopPropagation(); window.app && window.app.openChat('${safeSeller}');">
                      ${_exIcons.msg} <span>${_exTxt('msg_btn')}</span>
                    </button>`
                }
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
    const watchCount = window.MarketComponent.getWatchlist().length;
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const myName = String(u.name || 'Marek').toLowerCase();
    const mineCount = allItems.filter(i => String(i.seller || '').toLowerCase().includes(myName)).length;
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
    const vm = window.MarketComponent.viewMode;

    return `
      <div class="tgn-ex-wrap">

        <!-- 1. BANER + ZAKŁADKI ALLEGRO / VINTED / OLX -->
        <section class="tgn-ex-banner">
          <div class="tgn-ex-banner-top">
            <div class="tgn-ex-banner-left">
              <span class="tgn-ex-eyebrow">${_exTxt('eyebrow')}</span>
              <h1 class="tgn-ex-title">${_exTxt('title')}</h1>
              <p class="tgn-ex-sub">${_exTxt('sub')}</p>
            </div>

            <button type="button" class="tgn-ex-cta-gold" onclick="window.MarketComponent.openAddModal('NEW')">
              ${_exTxt('add_btn')}
            </button>
          </div>

          <div class="tgn-ex-mode-tabs">
            <button type="button" class="tgn-ex-mode-btn ${vm === 'ALL' ? 'active' : ''}" onclick="window.MarketComponent.setViewMode('ALL')">
              <span>${_exTxt('tab_all')}</span>
              <span class="tgn-ex-mode-cnt">${allItems.length}</span>
            </button>
            <button type="button" class="tgn-ex-mode-btn ${vm === 'WATCHLIST' ? 'active' : ''}" onclick="window.MarketComponent.setViewMode('WATCHLIST')">
              <span>♥ ${_exTxt('tab_watch')}</span>
              <span class="tgn-ex-mode-cnt">${watchCount}</span>
            </button>
            <button type="button" class="tgn-ex-mode-btn ${vm === 'MINE' ? 'active' : ''}" onclick="window.MarketComponent.setViewMode('MINE')">
              <span>${_exTxt('tab_mine')}</span>
              <span class="tgn-ex-mode-cnt">${mineCount}</span>
            </button>
          </div>
        </section>

        <!-- 2. LEWY PANEL FILTRÓW + GALERIA OFERT -->
        <div class="tgn-ex-layout">

          <aside class="tgn-ex-sidebar">
            <div class="tgn-ex-side-sec">
              <h4>${_exTxt('sec_cat')}</h4>
              <div class="tgn-ex-side-list">${sideCatsHTML}</div>
            </div>

            <div class="tgn-ex-side-sec">
              <h4>${_exTxt('sec_price')}</h4>
              <div class="tgn-ex-price-inputs">
                <input type="text" id="tgnExPriceMin" value="${_exEsc(window.MarketComponent.priceMin)}" placeholder="${_exTxt('price_from')}" oninput="window.MarketComponent.setPriceRange(this.value, document.getElementById('tgnExPriceMax').value)">
                <input type="text" id="tgnExPriceMax" value="${_exEsc(window.MarketComponent.priceMax)}" placeholder="${_exTxt('price_to')}" oninput="window.MarketComponent.setPriceRange(document.getElementById('tgnExPriceMin').value, this.value)">
              </div>
            </div>

            <div class="tgn-ex-side-sec">
              <h4>${_exTxt('sec_cond')}</h4>
              <div class="tgn-ex-side-list">${sideCondsHTML}</div>
            </div>
          </aside>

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
