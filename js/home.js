/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v59.0 — AUGUSTA EMERALD & CRISP WHITE EDITION
   - Ciemna, szlachetna zieleń + delikatna zieleń szałwiowa (zero jaskrawego neonu)
   - Więcej czystej bieli (biała karta daty, białe aktywne zakładki, przyciski i ceny)
   - Nagłówek: Pasja. (biały) Sprzęt. (ciemna zieleń) Społeczność. (biały)
   - Tymczasowe zharmonizowanie górnego paska na Stronie Głównej w 1 pliku
   ========================================================================= */

(function injectHomeV59Styles() {
  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles',
    'tgnHomeV46Styles', 'tgnHomeV47Styles', 'tgnHomeV48Styles',
    'tgnHomeV49Styles', 'tgnHomeV50Styles', 'tgnHomeV51Styles',
    'tgnHomeV56Styles', 'tgnHomeV57Styles', 'tgnHomeV58Styles',
    'tgnHomeV59Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV59Styles';
  style.textContent = `
    :root {
      --tgn-forest: #1e7041;
      --tgn-forest-dark: #14532d;
      --tgn-forest-text: #2e9458;
      --tgn-sage: #94cfa9;
      --tgn-sage-soft: rgba(148, 207, 169, 0.22);
      --tgn-white: #ffffff;
      --tgn-ivory: #f4f7f5;
      --tgn-panel-border: rgba(255, 255, 255, 0.14);
      --tgn-hairline: rgba(255, 255, 255, 0.1);
    }

    /* Stonowanie tła strony i górnego paska (bez jaskrawego neonu) */
    body:has(.tgn-v59-wrap) {
      background-color: #0c1510 !important;
      background-image:
        radial-gradient(ellipse 85% 45% at 50% 0%, rgba(30, 112, 65, 0.24) 0%, transparent 65%),
        radial-gradient(ellipse 60% 50% at 90% 45%, rgba(255, 255, 255, 0.04) 0%, transparent 60%),
        radial-gradient(ellipse 60% 45% at 12% 88%, rgba(20, 83, 45, 0.22) 0%, transparent 65%) !important;
    }

    body:has(.tgn-v59-wrap) #tgnMainHeader.tgn-hdr-3d {
      background: rgba(11, 20, 15, 0.84) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    }
    body:has(.tgn-v59-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(148, 207, 169, 0.28), rgba(16, 44, 28, 0.96)) !important;
      border-color: rgba(148, 207, 169, 0.55) !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35) !important;
    }
    body:has(.tgn-v59-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v59-wrap) .tgn-hdr-user-meta span:not(.admin-tag) {
      color: var(--tgn-sage) !important;
    }
    body:has(.tgn-v59-wrap) .tgn-hdr-avatar-ring:not(.is-admin) {
      border-color: rgba(255, 255, 255, 0.55) !important;
    }
    body:has(.tgn-v59-wrap) .tgn-hdr-online-dot {
      background: var(--tgn-sage) !important;
    }
    body:has(.tgn-v59-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
      color: #ffffff !important;
    }
    body:has(.tgn-v59-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-sage) !important;
      filter: none !important;
    }
    body:has(.tgn-v59-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: var(--tgn-sage) !important;
      box-shadow: 0 0 8px rgba(148, 207, 169, 0.55) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v59-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: #ffffff !important;
        color: #103821 !important;
        border-color: #ffffff !important;
      }
      body:has(.tgn-v59-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #103821 !important;
      }
    }

    #appContainer:has(.tgn-v59-wrap) {
      max-width: 1440px !important;
      width: 100% !important;
      padding: 0 1.2rem 2.5rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v59-wrap {
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 3.5rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 1.05rem;
      position: relative;
      z-index: 2;
    }

    /* 0. DELIKATNA WARSTWA ŚWIETLNA W TLE (SZMARAGD + BIAŁA MGŁA, ZERO NEONU) */
    .tgn-v59-bg-fx {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .tgn-v59-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(95px);
    }
    .tgn-v59-orb.orb-1 {
      width: 560px; height: 420px;
      top: 10%; left: -120px;
      background: radial-gradient(circle, rgba(28, 102, 59, 0.34), transparent 72%);
    }
    .tgn-v59-orb.orb-2 {
      width: 520px; height: 440px;
      top: 38%; right: -140px;
      background: radial-gradient(circle, rgba(235, 245, 239, 0.08), transparent 70%);
    }
    .tgn-v59-orb.orb-3 {
      width: 620px; height: 380px;
      bottom: -80px; left: 20%;
      background: radial-gradient(circle, rgba(22, 83, 47, 0.3), transparent 72%);
    }
    .tgn-v59-bg-waves {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.38;
    }

    /* 1. HERO — JAŚNIEJSZE, NATURALNE ŚWIATŁO I GŁĘBOKA ZIELEŃ */
    .tgn-v59-hero {
      position: relative;
      overflow: hidden;
      min-height: 350px;
      display: flex;
      align-items: center;
      background: #101c15;
    }
    @media (min-width: 769px) {
      .tgn-v59-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 2.2rem 1.2rem 4.4rem;
      }
    }

    .tgn-v59-hero-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 62% 28%;
      filter: contrast(1.08) saturate(0.95) brightness(1.02);
      transform: scale(1.02);
      z-index: 0;
    }
    .tgn-v59-hero-light {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 64% 34%, rgba(255, 244, 224, 0.34) 0%, transparent 66%),
        radial-gradient(ellipse 40% 48% at 12% 18%, rgba(30, 112, 65, 0.28) 0%, transparent 65%);
    }
    .tgn-v59-hero-vignette {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background:
        linear-gradient(96deg, rgba(10, 18, 14, 0.9) 0%, rgba(12, 22, 16, 0.72) 38%, rgba(12, 22, 16, 0.14) 68%, rgba(10, 18, 14, 0.42) 100%),
        linear-gradient(180deg, rgba(10, 18, 14, 0.32) 0%, transparent 26%, rgba(12, 21, 16, 0.18) 65%, rgba(12, 21, 16, 0.98) 100%);
    }
    .tgn-v59-hero-ribbon {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      width: 100%; height: 140px;
      z-index: 3; pointer-events: none;
    }

    .tgn-v59-hero-inner {
      position: relative;
      z-index: 4;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .tgn-v59-hero-content { max-width: 640px; }

    .tgn-v59-eyebrow {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 2.8px;
      text-transform: uppercase;
      color: var(--tgn-sage);
      margin-bottom: 0.5rem;
    }
    .tgn-v59-hero-h1 {
      font-size: clamp(2.15rem, 3.6vw, 3.2rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.7px;
      color: #ffffff;
      margin: 0 0 1.4rem 0;
      text-transform: none !important;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.65);
    }
    /* „Sprzęt.” — ciemniejsza, szlachetna zieleń bez jaskrawego neonu */
    .tgn-v59-hero-h1 span {
      color: var(--tgn-forest-text);
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.8);
    }
    .tgn-v59-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; }

    /* Główny przycisk — głęboka zieleń z czystym białym napisem */
    .tgn-v59-cta-pill {
      background: linear-gradient(135deg, #247c48, #165933);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.28);
      border-radius: 999px;
      padding: 0.76rem 1.55rem;
      font-size: 0.87rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42);
      transition: transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
    }
    .tgn-v59-cta-pill:hover {
      transform: translateY(-2px);
      background: linear-gradient(135deg, #2b8f54, #1b693c);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.5);
    }

    .tgn-v59-members {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      padding: 0.28rem 0.85rem 0.28rem 0.34rem;
      border-radius: 999px;
    }
    .tgn-v59-avatars { display: flex; align-items: center; }
    .tgn-v59-avatars img {
      width: 30px; height: 30px; border-radius: 50%; object-fit: cover;
      border: 2px solid #ffffff; margin-left: -8px; background: #1e293b;
    }
    .tgn-v59-avatars img:first-child { margin-left: 0; }
    .tgn-v59-members span { font-size: 0.76rem; font-weight: 600; color: #ffffff; }

    .tgn-v59-script-quote {
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', cursive;
      font-style: italic;
      font-size: 2.25rem;
      color: rgba(255, 255, 255, 0.92);
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65);
      transform: rotate(-7deg);
      pointer-events: none;
      margin-bottom: 0.4rem;
      white-space: nowrap;
    }

    /* 2. PASEK 5 MODUŁÓW — SZKLANE KARTY Z WIĘKSZĄ ILOŚCIĄ BIELI */
    .tgn-v59-dock {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.85rem;
      position: relative;
      z-index: 5;
    }
    @media (min-width: 769px) {
      .tgn-v59-dock { margin-top: -3.05rem; }
    }

    .tgn-v59-dock-card {
      background: linear-gradient(160deg, rgba(26, 44, 34, 0.86), rgba(14, 24, 19, 0.92));
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-top-color: rgba(255, 255, 255, 0.28);
      border-radius: 15px;
      padding: 0.9rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.7rem;
      cursor: pointer;
      min-width: 0;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.42);
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
    }
    .tgn-v59-dock-card:hover {
      transform: translateY(-3px);
      border-color: rgba(148, 207, 169, 0.65);
      background: linear-gradient(160deg, rgba(32, 56, 42, 0.92), rgba(16, 29, 22, 0.96));
    }
    .tgn-v59-dock-left { display: flex; align-items: center; gap: 0.75rem; min-width: 0; }
    .tgn-v59-dock-ico {
      width: 38px; height: 38px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(148, 207, 169, 0.35);
      color: var(--tgn-sage);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v59-dock-ico svg { width: 20px; height: 20px; }
    .tgn-v59-dock-txt { min-width: 0; }
    .tgn-v59-dock-txt strong { display: block; font-size: 0.87rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-dock-txt span { display: block; font-size: 0.68rem; color: #cbd5d0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-dock-chev { color: rgba(255, 255, 255, 0.55); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v59-dock-card:hover .tgn-v59-dock-chev { color: #ffffff; transform: translateX(3px); }

    /* 3. SIATKA BENTO */
    .tgn-v59-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr);
      grid-template-areas:
        "c2c calendar"
        "shop ranking"
        "forum forum";
      gap: 1.05rem;
      align-items: stretch;
      position: relative;
      z-index: 3;
    }
    .tgn-area-c2c      { grid-area: c2c; }
    .tgn-area-shop     { grid-area: shop; }
    .tgn-area-calendar { grid-area: calendar; }
    .tgn-area-ranking  { grid-area: ranking; }
    .tgn-area-forum    { grid-area: forum; }

    .tgn-v59-mob-subbar { display: none; }
    .tgn-v59-desk-only  { display: inline-flex; }

    /* Jaśniejsze, szlachetne szkło paneli z białym obrysem */
    .tgn-v59-panel {
      position: relative;
      background:
        radial-gradient(ellipse 65% 55% at 0% 0%, rgba(148, 207, 169, 0.09), transparent 58%),
        linear-gradient(168deg, rgba(23, 38, 30, 0.84) 0%, rgba(13, 22, 17, 0.92) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-panel-border);
      border-top-color: rgba(255, 255, 255, 0.22);
      border-radius: 18px;
      padding: 1.15rem 1.25rem;
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      box-sizing: border-box;
    }
    .tgn-v59-panel.rank-soft {
      background:
        radial-gradient(ellipse 80% 70% at 96% 96%, rgba(30, 112, 65, 0.34) 0%, transparent 72%),
        linear-gradient(168deg, rgba(23, 38, 30, 0.86) 0%, rgba(13, 22, 17, 0.94) 100%);
    }

    .tgn-v59-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.9rem;
    }
    .tgn-v59-head-right { display: inline-flex; align-items: center; gap: 0.5rem; }
    .tgn-v59-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: #ffffff !important; margin: 0 !important;
    }
    .tgn-v59-panel-title .ico { color: var(--tgn-sage); display: inline-flex; }
    .tgn-v59-panel-title .ico.warm { color: #e9d8a6; }
    .tgn-v59-panel-title small { font-size: 0.8rem; font-weight: 400; color: #b8c7be; }

    /* Czyste białe/szklane pigułki nawigacyjne (więcej bieli!) */
    .tgn-v59-pill-btn {
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.28);
      color: #ffffff;
      border-radius: 999px;
      padding: 0.34rem 0.88rem;
      font-size: 0.73rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s;
    }
    .tgn-v59-pill-btn:hover {
      background: #ffffff;
      color: #103821;
      border-color: #ffffff;
    }
    .tgn-v59-pill-btn.forest {
      background: rgba(30, 112, 65, 0.36);
      border-color: rgba(148, 207, 169, 0.45);
      color: #edf7f0;
    }
    .tgn-v59-pill-btn.forest:hover {
      background: var(--tgn-forest);
      color: #ffffff;
      border-color: var(--tgn-sage);
    }

    /* Przełącznik mobilny — biała aktywna pigułka */
    .tgn-v59-switch {
      display: inline-flex; background: rgba(0, 0, 0, 0.34);
      border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v59-sw-btn {
      background: transparent; border: none; color: #cbd5d0; font-size: 0.7rem;
      font-weight: 700; padding: 0.28rem 0.8rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v59-sw-btn.active { background: #ffffff; color: #103821; font-weight: 800; }

    /* 4. KARTY PRODUKTÓW & GIEŁDY C2C — JASNE STUDIO + ELEGANCKI DÓŁ Z BIAŁYMI AKCENTAMI */
    .tgn-v59-track-wrap { position: relative; display: flex; align-items: center; flex: 1; }
    .tgn-v59-track {
      display: flex; gap: 0.78rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 2px 2px 4px;
    }
    .tgn-v59-track::-webkit-scrollbar { display: none; }

    .tgn-v59-card {
      flex: 0 0 calc((100% - 2.34rem) / 4);
      min-width: 150px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, rgba(28, 46, 36, 0.9) 0%, rgba(16, 27, 21, 0.96) 100%);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      position: relative;
      box-sizing: border-box;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v59-card:hover {
      transform: translateY(-3px);
      border-color: rgba(255, 255, 255, 0.42);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.5);
    }

    /* Jasna, czysta strefa zdjęcia (daje świeży biały akcent bez rażenia) */
    .tgn-v59-img-stage {
      width: 100%; height: 112px;
      background: linear-gradient(180deg, #f8faf9 0%, #e7eee9 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }
    .tgn-v59-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 10px;
      mix-blend-mode: multiply; transition: transform 0.28s ease;
    }
    .tgn-v59-card:hover .tgn-v59-img-stage img { transform: scale(1.06); }

    /* Stonowane plakietki w głębokiej zieleni */
    .tgn-v59-badge {
      position: absolute; top: 7px; left: 7px;
      background: #165933;
      color: #ffffff;
      font-size: 0.58rem; font-weight: 700; padding: 2px 7px; border-radius: 6px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
    }
    .tgn-v59-badge.soft {
      background: rgba(16, 36, 25, 0.86);
      color: #d8f0e0;
      border: 1px solid rgba(148, 207, 169, 0.4);
    }
    .tgn-v59-unpin {
      position: absolute; top: 7px; right: 7px;
      background: rgba(185, 28, 28, 0.9); color: #fff; border: none;
      border-radius: 6px; padding: 2px 6px; font-size: 0.56rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v59-card-body { padding: 0.68rem 0.74rem 0.72rem; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .tgn-v59-card-title {
      font-size: 0.77rem; font-weight: 600; color: #ffffff; line-height: 1.3;
      margin-bottom: 0.22rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2em;
    }
    .tgn-v59-card-sub { font-size: 0.64rem; color: #b7c8be; margin-bottom: 0.5rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.35rem;
      padding-top: 0.5rem; border-top: 1px solid rgba(255, 255, 255, 0.1); margin-top: auto;
    }
    .tgn-v59-price { display: flex; align-items: baseline; gap: 0.35rem; flex-wrap: wrap; }
    .tgn-v59-price strong { font-size: 0.92rem; font-weight: 800; color: #ffffff; }
    .tgn-v59-price span { font-size: 0.65rem; color: #94a89d; text-decoration: line-through; }

    /* Czysty biały okrągły przycisk akcji z ciemnozieloną ikoną */
    .tgn-v59-circle-act {
      width: 30px; height: 30px; border-radius: 50%;
      background: #ffffff; border: none; color: #14532d;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      transition: 0.18s;
    }
    .tgn-v59-circle-act:hover { background: var(--tgn-sage); color: #0a2415; transform: scale(1.07); }

    .tgn-v59-next-btn {
      position: absolute; right: -6px; width: 34px; height: 34px; border-radius: 50%;
      background: #ffffff; border: none; color: #14532d;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45); z-index: 3; transition: 0.18s;
    }
    .tgn-v59-next-btn:hover { background: var(--tgn-sage); transform: scale(1.06); }

    /* 5. KALENDARZ 2027 — BIAŁY KAFELEK DATY + NATURALNA ZIELEŃ */
    .tgn-v59-cal-card {
      position: relative;
      border: 1px solid var(--tgn-panel-border);
      border-top-color: rgba(255, 255, 255, 0.24);
      border-radius: 18px;
      padding: 1.15rem 1.25rem;
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.6);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;
      overflow: hidden; box-sizing: border-box;
      background: #122118;
    }
    .tgn-v59-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.06) saturate(0.95) brightness(0.92);
      z-index: 0;
    }
    .tgn-v59-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(110deg, rgba(13, 24, 18, 0.93) 0%, rgba(16, 30, 22, 0.82) 52%, rgba(16, 30, 22, 0.35) 100%);
    }
    .tgn-v59-cal-card > *:not(.tgn-v59-cal-bg):not(.tgn-v59-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v59-cal-body { display: flex; align-items: flex-start; gap: 0.95rem; }
    /* Biały kafelek daty — elegancki, jasny punkt w prawej kolumnie */
    .tgn-v59-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: rgba(255, 255, 255, 0.95);
      padding: 0.52rem 0.3rem; text-align: center;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.35);
    }
    .tgn-v59-date-dow { font-size: 0.58rem; font-weight: 800; letter-spacing: 0.8px; color: #527360; }
    .tgn-v59-date-num { font-size: 1.55rem; font-weight: 900; color: #103821; line-height: 1.08; margin: 2px 0; }
    .tgn-v59-date-mon { font-size: 0.66rem; font-weight: 800; color: #1e7041; }

    .tgn-v59-cal-info { flex: 1; min-width: 0; }
    .tgn-v59-cal-title { font-size: 0.98rem; font-weight: 700; color: #ffffff; line-height: 1.28; margin: 0 0 0.35rem 0; }
    .tgn-v59-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.73rem; color: #dbe6df; margin-bottom: 0.85rem; line-height: 1.35; }
    .tgn-v59-cal-loc svg { color: var(--tgn-sage); flex-shrink: 0; margin-top: 2px; }
    .tgn-v59-cal-btn {
      background: linear-gradient(135deg, #247c48, #165933);
      color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.28); border-radius: 999px;
      padding: 0.5rem 1.08rem; font-size: 0.74rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35); transition: 0.18s;
    }
    .tgn-v59-cal-btn:hover { background: #ffffff; color: #103821; }

    .tgn-v59-cal-next {
      background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 12px; padding: 0.6rem 0.78rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v59-cal-next:hover { border-color: var(--tgn-sage); background: rgba(255, 255, 255, 0.12); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v59-rank-list { display: flex; flex-direction: column; margin-bottom: 0.85rem; }
    .tgn-v59-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      padding: 0.58rem 0.35rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v59-rank-row:first-child { border-top: none; }
    .tgn-v59-rank-row.me {
      margin-top: 0.25rem; padding: 0.52rem 0.65rem; border-top: none; border-radius: 10px;
      background: rgba(255, 255, 255, 0.09); border: 1px solid rgba(148, 207, 169, 0.35);
    }
    .tgn-v59-rank-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .tgn-v59-rank-num { font-size: 0.84rem; font-weight: 700; color: #dce7e0; width: 18px; text-align: center; }
    .tgn-v59-rank-name { font-size: 0.84rem; font-weight: 600; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-rank-pts { font-size: 0.78rem; font-weight: 700; color: var(--tgn-sage); white-space: nowrap; }
    .tgn-v59-rank-cta {
      width: 100%; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.26);
      color: #ffffff; border-radius: 999px; padding: 0.52rem; font-size: 0.76rem; font-weight: 600;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v59-rank-cta:hover { background: #ffffff; color: #103821; }

    /* 7. FORUM GOLFOWE */
    .tgn-v59-ftabs { display: flex; align-items: center; gap: 0.45rem; overflow-x: auto; scrollbar-width: none; margin-bottom: 0.7rem; }
    .tgn-v59-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v59-ftab {
      background: transparent; border: 1px solid transparent; color: #b7c8be;
      border-radius: 999px; padding: 0.34rem 0.9rem; font-size: 0.74rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: 0.18s;
    }
    .tgn-v59-ftab:hover { color: #ffffff; background: rgba(255, 255, 255, 0.08); }
    /* Aktywna zakładka biała z ciemnozielonym tekstem — świeży kontrast */
    .tgn-v59-ftab.active { background: #ffffff; color: #103821; font-weight: 800; }

    .tgn-v59-flist { display: flex; flex-direction: column; }
    .tgn-v59-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.85rem; padding: 0.72rem 0.48rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v59-frow:first-child { border-top: none; }
    .tgn-v59-frow:hover { background: rgba(255, 255, 255, 0.06); }
    .tgn-v59-frow-left { display: flex; align-items: center; gap: 0.82rem; min-width: 0; flex: 1; }
    .tgn-v59-fthumb { width: 60px; height: 38px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.22); }
    .tgn-v59-fbody { min-width: 0; flex: 1; }
    .tgn-v59-ftitle { font-size: 0.86rem; font-weight: 600; color: #ffffff; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-fmeta { font-size: 0.69rem; color: #b0c2b8; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v59-fmeta strong { color: #e2ece6; font-weight: 600; }
    .tgn-v59-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v59-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; color: #cbd5d0; font-weight: 500; }
    .tgn-v59-fbadge { font-size: 0.65rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 64px; text-align: center; }
    .tgn-v59-fbadge.hot { background: #c25e28; color: #ffffff; }
    .tgn-v59-fbadge.new { background: #1e7041; color: #ffffff; border: 1px solid rgba(148, 207, 169, 0.45); }
    .tgn-v59-fbadge.std { background: rgba(255, 255, 255, 0.12); color: #eef4f0; }

    /* 8. MODAL WYRÓŻNIANIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.78);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #132119; border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 18px; padding: 1.2rem 1.3rem; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(0, 0, 0, 0.35); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #b7c8be; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: #ffffff; color: #103821; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.75rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #b7c8be; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 8px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #132119; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 9. PŁYWAJĄCY DYMEK AI & CZAT (STONOWANY, Z BIAŁĄ RAMKĄ) */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 16px !important; left: 16px !important;
      background: rgba(19, 34, 26, 0.94) !important; color: #ffffff !important;
      border: 1px solid rgba(255, 255, 255, 0.28) !important; border-radius: 999px !important;
      padding: 0.52rem 0.98rem !important; font-size: 0.75rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55) !important;
      transition: transform 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: #ffffff !important; }
    .tgn-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--tgn-sage); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 68px !important; left: 16px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #132119; border: 1px solid rgba(255, 255, 255, 0.24);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(0, 0, 0, 0.35); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.14); color: #cbd5d0; border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: #1e7041; color: #ffffff; border-color: var(--tgn-sage); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: #ffffff; color: #103821; border-color: #ffffff; font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.4; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(148, 207, 169, 0.14); border-left: 3px solid var(--tgn-sage); color: #f8fafc; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.08); border-left: 3px solid #e9d8a6; color: #f8fafc; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(255, 255, 255, 0.16); border-right: 3px solid #ffffff; color: #ffffff; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(0, 0, 0, 0.35); border-top: 1px solid rgba(255, 255, 255, 0.1); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 8px; padding: 0.44rem 0.6rem; color: #fff; font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* RESPONSYWNOŚĆ */
    @media (max-width: 1120px) and (min-width: 861px) {
      #appContainer:has(.tgn-v59-wrap) { padding: 0 0.8rem 2rem !important; }
      .tgn-v59-hero { min-height: 300px; padding: 1.8rem 0.8rem 3.8rem; }
      .tgn-v59-dock { margin-top: -2.6rem; gap: 0.6rem; }
      .tgn-v59-dock-card { padding: 0.72rem 0.75rem; }
      .tgn-v59-dock-ico { width: 32px; height: 32px; }
      .tgn-v59-dock-ico svg { width: 17px; height: 17px; }
      .tgn-v59-dock-txt strong { font-size: 0.78rem; }
      .tgn-v59-bento { grid-template-columns: minmax(0, 1.95fr) minmax(0, 1fr); gap: 0.85rem; }
      .tgn-v59-card { min-width: 134px; }
      .tgn-v59-img-stage { height: 96px; }
      .tgn-v59-card-body { padding: 0.55rem 0.6rem 0.6rem; }
      .tgn-v59-card-title { font-size: 0.72rem; }
    }

    @media (max-width: 860px) {
      .tgn-v59-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v59-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.7rem; flex-wrap: wrap;
      }
      .tgn-v59-desk-only { display: none !important; }
      .tgn-v59-mob-hidden { display: none !important; }
      .tgn-v59-rank-row.me { display: none; }
      .tgn-v59-card { flex: 0 0 46%; min-width: 152px; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v59-wrap) { padding: 0.45rem 0.65rem 2rem !important; }
      .tgn-v59-wrap { gap: 0.72rem; padding: 0 0 4.6rem !important; }
      .tgn-v59-bento { gap: 0.72rem; }

      .tgn-v59-hero {
        min-height: 152px;
        padding: 1.05rem 1.05rem 1.15rem;
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.16);
      }
      .tgn-v59-hero-ribbon { height: 70px; }
      .tgn-v59-eyebrow { font-size: 0.58rem; letter-spacing: 1.6px; margin-bottom: 0.25rem; }
      .tgn-v59-hero-h1 { font-size: 1.44rem; margin-bottom: 0.85rem; }
      .tgn-v59-cta-pill { padding: 0.48rem 1rem; font-size: 0.74rem; gap: 5px; }
      .tgn-v59-members { padding: 0.2rem 0.6rem 0.2rem 0.24rem; }
      .tgn-v59-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v59-members span { font-size: 0.64rem; }
      .tgn-v59-script-quote { display: none; }

      .tgn-v59-dock { grid-template-columns: repeat(5, 1fr); gap: 0.38rem; margin-top: 0; }
      .tgn-v59-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.54rem 0.2rem; border-radius: 12px; gap: 0.28rem;
      }
      .tgn-v59-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v59-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v59-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v59-dock-txt { width: 100%; }
      .tgn-v59-dock-txt strong { font-size: 0.63rem; }
      .tgn-v59-dock-txt span, .tgn-v59-dock-chev { display: none; }

      .tgn-v59-panel, .tgn-v59-cal-card { padding: 0.88rem; border-radius: 15px; }
      .tgn-v59-panel-head { margin-bottom: 0.6rem; }
      .tgn-v59-panel-title { font-size: 0.88rem !important; }
      .tgn-v59-panel-title small { display: none; }
      .tgn-v59-pill-btn { padding: 0.26rem 0.68rem; font-size: 0.65rem; }

      .tgn-v59-track { gap: 0.55rem; }
      .tgn-v59-card { flex: 0 0 46.5%; min-width: 148px; border-radius: 12px; }
      .tgn-v59-img-stage { height: 90px; }
      .tgn-v59-card-body { padding: 0.55rem 0.58rem 0.6rem; }
      .tgn-v59-card-title { font-size: 0.72rem; }
      .tgn-v59-card-sub { font-size: 0.59rem; margin-bottom: 0.32rem; }
      .tgn-v59-price strong { font-size: 0.82rem; }
      .tgn-v59-circle-act { width: 26px; height: 26px; }
      .tgn-v59-next-btn { display: none; }

      .tgn-v59-ftabs { margin-bottom: 0.45rem; gap: 0.28rem; }
      .tgn-v59-ftab { padding: 0.24rem 0.62rem; font-size: 0.64rem; }
      .tgn-v59-fthumb { display: none; }
      .tgn-v59-frow { padding: 0.52rem 0.15rem; gap: 0.45rem; }
      .tgn-v59-ftitle { font-size: 0.75rem; }
      .tgn-v59-fmeta { font-size: 0.6rem; }
      .tgn-v59-fstat.views { display: none; }
      .tgn-v59-fbadge { min-width: auto; font-size: 0.58rem; padding: 2px 7px; }

      .tgn-v59-date-box { width: 56px; min-width: 56px; padding: 0.38rem 0.2rem; }
      .tgn-v59-date-num { font-size: 1.25rem; }
      .tgn-v59-cal-title { font-size: 0.85rem; }
      .tgn-v59-cal-loc { font-size: 0.67rem; margin-bottom: 0.55rem; }
      .tgn-v59-cal-btn { padding: 0.38rem 0.85rem; font-size: 0.68rem; }
      .tgn-v59-cal-next { display: none; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.46rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v59Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v59StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v59GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v59GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v59Icons = {
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`
};

// =========================================================================
// 1. WYRÓŻNIONE OGŁOSZENIA Z MARKETPLACE C2C
// =========================================================================
window.HomeFeaturedC2C = {
  storageKey: 'tgn_home_featured_c2c_v41',
  modalTab: 'NEW',

  defaultAds: [
    { id: 9001, title: 'Scotty Cameron Phantom X 5.5 (34 cali)', category: 'Putter', price: 1550, cond: '9.5/10', seller: 'Krzysztof_SZ', city: 'Szczecin', imgUrl: '' },
    { id: 9002, title: 'Callaway Paradym Ai Smoke Max 10.5° Stiff', category: 'Driver', price: 1790, cond: '9/10', seller: 'Michal_WWA', city: 'Warszawa', imgUrl: '' },
    { id: 9003, title: 'Torba Titleist Players 4 StaDry Wodoodporna', category: 'Torba', price: 780, cond: '9/10', seller: 'Anna_Golf', city: 'Gdańsk', imgUrl: '' },
    { id: 9004, title: 'Dalmierz Bushnell Tour V6 Shift Slope', category: 'Elektronika', price: 1390, cond: '9.5/10', seller: 'Piotr_Krk', city: 'Kraków', imgUrl: '' }
  ],

  getAds: function() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [...this.defaultAds];
  },

  saveAds: function(list) {
    try { localStorage.setItem(this.storageKey, JSON.stringify(list)); } catch (e) {}
  },

  removeAd: function(adId) {
    this.saveAds(this.getAds().filter(a => Number(a.id) !== Number(adId)));
    if (window.app) {
      window.app.switchTab('home');
      window.app.showToast('Usunięto ogłoszenie z wyróżnionych.');
    }
  },

  openModal: function(tab = 'NEW') {
    this.modalTab = tab;
    if (typeof ProfileAndBagComponent !== 'undefined' && ProfileAndBagComponent.initSavedBag) {
      ProfileAndBagComponent.initSavedBag();
    }
    this.renderModal();
  },

  closeModal: function() {
    const ov = document.getElementById('tgnPromoteC2cOverlay');
    if (ov) ov.style.display = 'none';
  },

  promoteFromBag: function(clubId) {
    const club = (window.AppData && window.AppData.bag ? window.AppData.bag : []).find(c => Number(c.id) === Number(clubId));
    if (!club) return;
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const numPrice = parseInt(String(club.val || '1200').replace(/\D/g, ''), 10) || 1200;

    const list = this.getAds();
    list.unshift({
      id: Date.now(), title: `${club.name} (${club.loft || 'Standard'})`, category: 'Z Torby 3D',
      price: numPrice, cond: club.cond || '9/10', seller: u.name || 'Gracz TGN', city: u.city || 'Polska', imgUrl: club.imgUrl || ''
    });
    this.saveAds(list);
    this.closeModal();
    window.HomeComponent.showcaseTab = 'C2C';
    if (window.app) {
      window.app.switchTab('home');
      window.app.showToast(`Wyróżniono ogłoszenie na stronie głównej: ${club.name}`);
    }
  },

  submitNewAd: function() {
    const title = document.getElementById('promAdTitle')?.value.trim();
    const price = parseInt(document.getElementById('promAdPrice')?.value, 10);
    const category = document.getElementById('promAdCat')?.value || 'Sprzęt';
    const cond = document.getElementById('promAdCond')?.value || '9/10';
    const city = document.getElementById('promAdCity')?.value.trim() || (window.AppData?.user?.city || 'Polska');
    const imgUrl = document.getElementById('promAdImg')?.value.trim() || '';

    if (!title || !price) {
      if (window.app) window.app.showToast('Wpisz nazwę sprzętu oraz cenę!');
      return;
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const list = this.getAds();
    list.unshift({ id: Date.now(), title, category, price, cond, seller: u.name || 'Gracz TGN', city, imgUrl });
    this.saveAds(list);
    this.closeModal();
    window.HomeComponent.showcaseTab = 'C2C';
    if (window.app) {
      window.app.switchTab('home');
      window.app.showToast(`Dodano wyróżnione ogłoszenie: ${title}`);
    }
  },

  renderModal: function() {
    let ov = document.getElementById('tgnPromoteC2cOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tgnPromoteC2cOverlay';
      ov.onclick = () => window.HomeFeaturedC2C.closeModal();
      document.body.appendChild(ov);
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const bag = (window.AppData && Array.isArray(window.AppData.bag)) ? window.AppData.bag : [];
    const isNew = this.modalTab === 'NEW';

    const bagHTML = bag.length === 0
      ? `<p style="font-size:0.76rem; color:#b7c8be; text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v59Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#b7c8be;">${_v59Esc(c.loft)} • Stan: ${_v59Esc(c.cond)} • ${_v59Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v59-pill-btn" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:#ffffff; font-size:0.92rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:#b7c8be;">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
          </div>
          <button type="button" style="background:rgba(255,255,255,0.12); border:none; color:#fff; width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
        </div>

        <div class="tgn-prom-tabs">
          <button type="button" class="tgn-prom-tab ${isNew ? 'active' : ''}" onclick="window.HomeFeaturedC2C.openModal('NEW')">Nowe ogłoszenie</button>
          <button type="button" class="tgn-prom-tab ${!isNew ? 'active' : ''}" onclick="window.HomeFeaturedC2C.openModal('BAG')">Z mojej Torby 3D (${bag.length})</button>
        </div>

        ${isNew ? `
          <div class="tgn-prom-grid">
            <div style="grid-column:span 2;">
              <label>Nazwa sprzętu *</label>
              <input type="text" id="promAdTitle" placeholder="np. Titleist TSR3 10° Ventus Blue 6S">
            </div>
            <div>
              <label>Kategoria</label>
              <select id="promAdCat">
                <option value="Driver">Driver</option>
                <option value="Irony">Zestaw Ironów</option>
                <option value="Wedge">Wedge</option>
                <option value="Putter">Putter</option>
                <option value="Torba">Torba / Wózek</option>
                <option value="Elektronika">Dalmierz / GPS</option>
              </select>
            </div>
            <div>
              <label>Cena (PLN) *</label>
              <input type="number" id="promAdPrice" placeholder="np. 1450">
            </div>
            <div>
              <label>Stan</label>
              <select id="promAdCond">
                <option value="10/10 (Mint)">10/10 (Mint)</option>
                <option value="9.5/10" selected>9.5/10</option>
                <option value="9/10">9/10</option>
                <option value="8/10">8/10</option>
              </select>
            </div>
            <div>
              <label>Miasto</label>
              <input type="text" id="promAdCity" value="${_v59Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v59-cta-pill" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
            Opublikuj wyróżnione ogłoszenie
          </button>
        ` : bagHTML}
      </div>
    `;
    ov.style.display = 'flex';
  }
};

// =========================================================================
// 2. PŁYWAJĄCY DYMEK AI & CZAT
// =========================================================================
window.FloatingAiWidget = {
  isOpen: false,

  ensureState: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') window.ensureAllPortalDataReady();
    if (!window.AppData) window.AppData = {};
    if (!window.AppData.homeHubState) {
      window.AppData.homeHubState = {
        activeMode: 'AI',
        aiMessages: [{ sender: 'TGN AI', type: 'bot', text: 'Cześć! Pomogę Ci dobrać sprzęt pod Twój swing, sprawdzić okazje CPO albo policzyć dopłatę w Trade-In.' }]
      };
    }
    if (!Array.isArray(window.AppData.chatMessages)) {
      window.AppData.chatMessages = [{ sender: 'Tomek_PGA (Support)', text: 'Witamy na czacie TGN! W czym możemy dziś pomóc?', type: 'incoming' }];
    }
  },

  sync: function() {
    this.ensureState();
    let btn = document.getElementById('tgnFloatingAiBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'tgnFloatingAiBtn';
      btn.type = 'button';
      btn.onclick = () => window.FloatingAiWidget.toggle();
      document.body.appendChild(btn);
    }
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v59Icons.msgSm}<span>AI & Czat</span>`;

    let popup = document.getElementById('tgnFloatingAiPopup');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'tgnFloatingAiPopup';
      document.body.appendChild(popup);
    }

    const navEl = document.getElementById('mainNav');
    const isLoggedIn = navEl && navEl.style.display !== 'none';
    btn.style.display = isLoggedIn ? 'flex' : 'none';

    if (!isLoggedIn) {
      this.isOpen = false;
      popup.style.display = 'none';
      return;
    }

    if (this.isOpen) {
      this.renderPopup();
      popup.style.display = 'flex';
    } else {
      popup.style.display = 'none';
    }
  },

  toggle: function() { this.isOpen = !this.isOpen; this.sync(); },
  open: function(mode) { this.ensureState(); if (mode) window.AppData.homeHubState.activeMode = mode; this.isOpen = true; this.sync(); },
  close: function() { this.isOpen = false; this.sync(); },
  setMode: function(mode) { this.ensureState(); window.AppData.homeHubState.activeMode = mode; this.renderPopup(); },

  sendQuick: function(keyOrText) {
    this.ensureState();
    const mode = window.AppData.homeHubState.activeMode;
    if (mode === 'AI') {
      const msgs = window.AppData.homeHubState.aiMessages;
      if (keyOrText === 'WEDGE_52') {
        msgs.push(
          { sender: 'Ty', type: 'user', text: 'Dobierz kij pod lukę 15m (Wedge 52°).' },
          { sender: 'TGN AI', type: 'bot', text: 'Pod Twój swing 96 mph polecam Titleist Vokey SM10 52°/12F. W sklepie wycenisz od razu dopłatę w Trade-In.' }
        );
      } else if (keyOrText === 'DRIVER_96') {
        msgs.push(
          { sender: 'Ty', type: 'user', text: 'Jaki driver pod 96 mph?' },
          { sender: 'TGN AI', type: 'bot', text: 'Najlepiej sprawdzi się TaylorMade Qi10 Max 10.5° lub Ping G430 Max 10K na shafcie Stiff (S).' }
        );
      } else if (keyOrText === 'CPO') {
        msgs.push(
          { sender: 'Ty', type: 'user', text: 'Jak działa wymiana Trade-In?' },
          { sender: 'TGN AI', type: 'bot', text: 'Kliknij „Kup w Trade-In” przy dowolnym kiju — system wyliczy wstępne widełki (+/-), a ostateczną kwotę potwierdzamy po oględzinach.' }
        );
      }
      this.renderPopup();
    } else {
      this.pushChatMessage(keyOrText);
    }
  },

  pushChatMessage: function(text) {
    this.ensureState();
    const userName = (window.AppData.user && window.AppData.user.name) ? String(window.AppData.user.name).split(' ')[0] : 'Marek';
    window.AppData.chatMessages.push({ sender: userName, text, type: 'outgoing' });
    this.renderPopup();

    setTimeout(() => {
      window.AppData.chatMessages.push({ sender: 'Tomek_PGA (Support)', text: 'Dzięki za wiadomość! Jesteśmy online — w czym możemy pomóc?', type: 'incoming' });
      if (window.FloatingAiWidget.isOpen) window.FloatingAiWidget.renderPopup();
    }, 850);
  },

  submitInput: function() {
    this.ensureState();
    const inp = document.getElementById('tgnAiPopInput');
    if (!inp || !inp.value.trim()) return;
    const text = inp.value.trim();
    const mode = window.AppData.homeHubState.activeMode;

    if (mode === 'AI') {
      const msgs = window.AppData.homeHubState.aiMessages;
      msgs.push({ sender: 'Ty', type: 'user', text });
      const lower = text.toLowerCase();
      let reply = 'Sprawdziłem ofertę TGN — otwórz Sklep lub Giełdę C2C, żeby sprawdzić dostępne warianty i wymianę Trade-In.';
      if (lower.includes('driver') || lower.includes('qi10') || lower.includes('ping')) {
        reply = 'Dla 96 mph sugeruję główkę 10K MOI (Qi10 Max lub Ping G430) na shafcie Stiff.';
      } else if (lower.includes('piłk') || lower.includes('pilk') || lower.includes('logo')) {
        reply = 'Mamy pakiety Lake Balls oraz nowe Titleist Pro V1 z trwałym nadrukiem UV Twojego logo.';
      } else if (lower.includes('trade') || lower.includes('wymian')) {
        reply = 'Kliknij „Kup w Trade-In” na dowolnym produkcie — system pokaże orientacyjne widełki dopłaty do potwierdzenia po oględzinach.';
      }
      msgs.push({ sender: 'TGN AI', type: 'bot', text: reply });
      this.renderPopup();
    } else {
      this.pushChatMessage(text);
    }
  },

  renderPopup: function() {
    this.ensureState();
    const popup = document.getElementById('tgnFloatingAiPopup');
    if (!popup) return;
    const isAi = window.AppData.homeHubState.activeMode === 'AI';

    const msgsHTML = isAi
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v59Esc(m.sender)}:</strong> ${_v59Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v59Esc(m.sender)}:</strong> ${_v59Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.82rem; color:#fff;">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
        </div>
        <button type="button" style="background:rgba(255,255,255,0.12); border:none; color:#fff; width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
      </div>
      <div class="tgn-ai-pop-tabs">
        <button type="button" class="tgn-ai-pop-tab ai ${isAi ? 'active' : ''}" onclick="window.FloatingAiWidget.setMode('AI')">Asystent AI</button>
        <button type="button" class="tgn-ai-pop-tab chat ${!isAi ? 'active' : ''}" onclick="window.FloatingAiWidget.setMode('CHAT')">Czat Live</button>
      </div>
      <div class="tgn-ai-pop-msgs" id="tgnAiPopMsgs">${msgsHTML}</div>
      <div class="tgn-ai-pop-chips">
        ${isAi ? `
          <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('WEDGE_52')">Wedge 52°</button>
          <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('DRIVER_96')">Driver 96 mph</button>
          <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('CPO')">Trade-In & CPO</button>
        ` : `
          <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('Ktoś gra w ten weekend?')">Gra w weekend?</button>
          <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('Mam pytanie o wycenę Trade-In.')">Pytanie o Trade-In</button>
        `}
      </div>
      <div class="tgn-ai-pop-input">
        <input type="text" id="tgnAiPopInput" placeholder="${isAi ? 'Zapytaj AI o sprzęt lub fitting...' : 'Napisz wiadomość...'}" onkeypress="if(event.key==='Enter'){ window.FloatingAiWidget.submitInput(); }">
        <button type="button" style="background:${isAi ? '#1e7041' : '#ffffff'}; color:${isAi ? '#ffffff' : '#103821'};" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v59.0
// =========================================================================
window.HomeComponent = {
  forumTab: 'NEW',
  showcaseTab: 'C2C',

  setForumTab: function(tab) {
    this.forumTab = tab;
    if (window.app) window.app.switchTab('home');
  },

  setShowcaseTab: function(tab) {
    this.showcaseTab = tab;
    if (window.app) window.app.switchTab('home');
  },

  scrollTrack: function(trackId) {
    const track = document.getElementById(trackId);
    if (track) track.scrollBy({ left: 260, behavior: 'smooth' });
  },

  render: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || { name: 'Marek', hcp: 12.4, role: 'CLIENT' });
    const isAdmin = u.role === 'ADMIN';
    const userFirstName = String(u.name || 'Marek').split(' ')[0];
    const products = (window.AppData && Array.isArray(window.AppData.storeProducts)) ? window.AppData.storeProducts : [];
    const allPosts = (window.AppData && Array.isArray(window.AppData.forumPosts)) ? [...window.AppData.forumPosts] : [];
    const featuredAds = window.HomeFeaturedC2C.getAds();
    const events = (window.AppData && Array.isArray(window.AppData.events2027)) ? window.AppData.events2027 : [];

    const nextEvent = events[0] || {
      id: 1, title: 'Wielki Finał Zimowej Ligi TGN 2027',
      date: '23–24 Stycznia 2027', location: 'Warszawa / Szczecin / Kraków', spotsLeft: 8
    };
    const secondEvent = events[1] || {
      title: 'TGN Spring Open — Modry Las', date: '15–17 Maja 2027', spotsLeft: 14
    };

    const dockItems = [
      { tab: 'sklep', icon: _v59Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v59Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v59Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v59Icons.flag, title: 'Pola', sub: 'Atlas 25 pól' },
      { tab: 'profile', icon: _v59Icons.bag, title: 'Moja Torba 3D', sub: 'Sprawdź swój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v59-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v59-dock-left">
          <span class="tgn-v59-dock-ico">${item.icon}</span>
          <div class="tgn-v59-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v59-dock-chev">${_v59Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v59GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v59GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v59-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v59-img-stage">
            <img src="${_v59Esc(imgUrl)}" alt="${_v59Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v59Esc(fallbackUrl)}';">
            <span class="tgn-v59-badge soft">${_v59Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v59-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v59-card-body">
            <div>
              <div class="tgn-v59-card-title">${_v59Esc(ad.title)}</div>
              <div class="tgn-v59-card-sub">${_v59Esc(ad.seller)} • ${_v59Esc(ad.city)}</div>
            </div>
            <div class="tgn-v59-card-foot">
              <div class="tgn-v59-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v59-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v59Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v59GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v59GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v59-card" onclick="${openFn}">
          <div class="tgn-v59-img-stage">
            <img src="${_v59Esc(imgUrl)}" alt="${_v59Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v59Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v59-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v59-badge soft">CPO</span>` : '')}
          </div>
          <div class="tgn-v59-card-body">
            <div>
              <div class="tgn-v59-card-title">${_v59Esc(prod.name)}</div>
              <div class="tgn-v59-card-sub">${_v59Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v59Esc(prod.loft) : ''}</div>
            </div>
            <div class="tgn-v59-card-foot">
              <div class="tgn-v59-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v59-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v59Icons.cartSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    let visiblePosts = [...allPosts];
    if (this.forumTab === 'POPULAR') visiblePosts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    else if (this.forumTab === 'MINE') {
      const mine = visiblePosts.filter(p => String(p.author || '').toLowerCase().includes(userFirstName.toLowerCase()));
      visiblePosts = mine.length > 0 ? mine : visiblePosts;
    } else if (this.forumTab === 'REPLIES') {
      visiblePosts.sort((a, b) => (b.comments || []).length - (a.comments || []).length);
    }

    const forumThumbs = [
      'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=200&q=75',
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=200&q=75',
      'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=200&q=75'
    ];

    const forumRowsHTML = visiblePosts.slice(0, 3).map((post, idx) => {
      const thumb = forumThumbs[idx % forumThumbs.length];
      const cleanCat = _v59StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v59-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v59-fbadge new">Nowy</span>`
          : `<span class="tgn-v59-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v59-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v59-frow-left">
            <img class="tgn-v59-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v59-fbody">
              <div class="tgn-v59-ftitle">${_v59Esc(post.title)}</div>
              <div class="tgn-v59-fmeta">
                <strong>${_v59Esc(cleanCat)}</strong> • ${_v59Esc(post.date || 'Dzisiaj')} • przez ${_v59Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v59-frow-right">
            <span class="tgn-v59-fstat">${_v59Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v59-fstat views">${_v59Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v59StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v59StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#e9d8a6' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#e5e7eb' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#d4a373' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v59-rank-row">
        <div class="tgn-v59-rank-left">
          <span class="tgn-v59-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v59Icons.crown}</span>
          <span class="tgn-v59-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v59-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v59-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v59-rank-left">
          <span class="tgn-v59-rank-num" style="color:#ffffff;">#14</span>
          <span class="tgn-v59-rank-name">${_v59Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v59-rank-pts" style="color:#ffffff;">HCP ${_v59Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <!-- Stonowane tło świetlne (głęboka zieleń + delikatna biała mgła) -->
      <div class="tgn-v59-bg-fx" aria-hidden="true">
        <div class="tgn-v59-orb orb-1"></div>
        <div class="tgn-v59-orb orb-2"></div>
        <div class="tgn-v59-orb orb-3"></div>
        <svg class="tgn-v59-bg-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="tgnSoftWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#94cfa9" stop-opacity="0"/>
              <stop offset="40%" stop-color="#94cfa9" stop-opacity="0.34"/>
              <stop offset="70%" stop-color="#ffffff" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#94cfa9" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M-80,230 C260,360 540,120 940,260 C1180,345 1320,245 1520,170" fill="none" stroke="url(#tgnSoftWave)" stroke-width="1.5"/>
          <path d="M-60,640 C300,510 680,770 1080,595 C1280,505 1400,565 1520,515" fill="none" stroke="url(#tgnSoftWave)" stroke-width="1.4"/>
        </svg>
      </div>

      <div class="tgn-v59-wrap">

        <!-- 1. HERO -->
        <section class="tgn-v59-hero">
          <img class="tgn-v59-hero-img" src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1600&q=85" alt="TGN Global Golf">
          <div class="tgn-v59-hero-light"></div>
          <div class="tgn-v59-hero-vignette"></div>
          <svg class="tgn-v59-hero-ribbon" viewBox="0 0 1440 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="tgnHeroSoftRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#94cfa9" stop-opacity="0.05"/>
                <stop offset="35%" stop-color="#94cfa9" stop-opacity="0.45"/>
                <stop offset="70%" stop-color="#ffffff" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#94cfa9" stop-opacity="0.1"/>
              </linearGradient>
            </defs>
            <path d="M-40,118 C280,145 560,34 980,94 C1200,125 1350,76 1480,44" fill="none" stroke="url(#tgnHeroSoftRib)" stroke-width="1.6"/>
          </svg>

          <div class="tgn-v59-hero-inner">
            <div class="tgn-v59-hero-content">
              <span class="tgn-v59-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v59-hero-h1">Pasja. <span>Sprzęt.</span> Społeczność.</h1>
              <div class="tgn-v59-hero-actions">
                <button type="button" class="tgn-v59-cta-pill" onclick="window.app.switchTab('marketplace')">
                  Przeglądaj giełdę ${_v59Icons.arrow}
                </button>
                <div class="tgn-v59-members">
                  <div class="tgn-v59-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>
            </div>
            <div class="tgn-v59-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. PASEK 5 MODUŁÓW -->
        <section class="tgn-v59-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v59-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v59-panel tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v59-mob-hidden'}">
            <div>
              <div class="tgn-v59-panel-head">
                <h2 class="tgn-v59-panel-title">
                  <span class="ico warm">${_v59Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v59-head-right">
                  <button type="button" class="tgn-v59-pill-btn forest tgn-v59-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
                  <button type="button" class="tgn-v59-pill-btn" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v59Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v59-mob-subbar">
                <div class="tgn-v59-switch">
                  <button type="button" class="tgn-v59-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v59-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v59-pill-btn forest" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v59-track-wrap">
              <div class="tgn-v59-track" id="tgnV59C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v59-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV59C2cTrack')">
                ${_v59Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 (Z BIAŁYM KAFELKIEM DATY) -->
          <section class="tgn-v59-cal-card tgn-area-calendar">
            <img class="tgn-v59-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v59-cal-overlay"></div>

            <div>
              <div class="tgn-v59-panel-head" style="margin-bottom:0.75rem;">
                <h2 class="tgn-v59-panel-title">
                  <span class="ico">${_v59Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v59-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Zobacz pełny ${_v59Icons.arrow}
                </button>
              </div>

              <div class="tgn-v59-cal-body">
                <div class="tgn-v59-date-box">
                  <div class="tgn-v59-date-dow">SOB</div>
                  <div class="tgn-v59-date-num">${_v59Esc(evDayNum)}</div>
                  <div class="tgn-v59-date-mon">${_v59Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v59-cal-info">
                  <h3 class="tgn-v59-cal-title">${_v59Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v59-cal-loc">
                    ${_v59Icons.pin}
                    <span>${_v59Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v59-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v59Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v59-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:700; text-transform:uppercase; letter-spacing:0.6px; color:var(--tgn-sage);">Następny turniej</span>
                <strong style="display:block; font-size:0.76rem; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v59Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.64rem; color:#d1ddd6;">${_v59Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:#ffffff; flex-shrink:0; display:inline-flex;">${_v59Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v59-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v59-mob-hidden' : ''}">
            <div>
              <div class="tgn-v59-panel-head">
                <h2 class="tgn-v59-panel-title">
                  <span class="ico">${_v59Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v59-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v59Icons.arrow}
                </button>
              </div>

              <div class="tgn-v59-mob-subbar">
                <div class="tgn-v59-switch">
                  <button type="button" class="tgn-v59-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v59-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v59-track-wrap">
              <div class="tgn-v59-track" id="tgnV59ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v59-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV59ShopTrack')">
                ${_v59Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v59-panel rank-soft tgn-area-ranking">
            <div>
              <div class="tgn-v59-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v59-panel-title">
                  <span class="ico warm">${_v59Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v59-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v59-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v59Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v59-panel tgn-area-forum">
            <div>
              <div class="tgn-v59-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v59-panel-title">
                  <span class="ico">${_v59Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v59-pill-btn" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v59Icons.arrow}
                </button>
              </div>

              <div class="tgn-v59-ftabs">
                <button type="button" class="tgn-v59-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v59-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v59-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v59-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v59-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>
      </div>
    `;
  }
};
