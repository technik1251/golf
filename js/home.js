/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v68.0 — FLAGSHIP EDITORIAL EDITION
   - Zero dublowania: usunięty zdublowany pasek 5 kafelków i dolny pasek gwarancji
   - Pełna szerokość dla Giełdy C2C i Pro Shopu (duże, czytelne karty z ramką studyjną)
   - Szlachetna butelkowa zieleń + szczotkowane szampańskie złoto + miękka perła
   - Wszystkie kluczowe moduły na stronie głównej: Hero, C2C, Sklep, Forum, Kalendarz,
     Trade-In CPO, Pole Miesiąca (Modry Las) oraz Top Użytkownicy
   ========================================================================= */

(function loadPremiumFontsAndStylesV68() {
  if (!document.getElementById('tgnPremiumGoogleFonts')) {
    const link = document.createElement('link');
    link.id = 'tgnPremiumGoogleFonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  }

  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles',
    'tgnHomeV46Styles', 'tgnHomeV47Styles', 'tgnHomeV48Styles',
    'tgnHomeV49Styles', 'tgnHomeV50Styles', 'tgnHomeV51Styles',
    'tgnHomeV56Styles', 'tgnHomeV57Styles', 'tgnHomeV58Styles',
    'tgnHomeV59Styles', 'tgnHomeV60Styles', 'tgnHomeV61Styles',
    'tgnHomeV62Styles', 'tgnHomeV63Styles', 'tgnHomeV64Styles',
    'tgnHomeV65Styles', 'tgnHomeV66Styles', 'tgnHomeV67Styles',
    'tgnHomeV68Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV68Styles';
  style.textContent = `
    :root {
      --tgn-bg: #04130d;
      --tgn-surface-top: rgba(11, 44, 32, 0.82);
      --tgn-surface-bot: rgba(5, 22, 16, 0.94);
      --tgn-card-top: #0b3022;
      --tgn-card-bot: #061b13;
      --tgn-gold-bright: #efd79c;
      --tgn-gold-mid: #caa353;
      --tgn-gold-deep: #9b772e;
      --tgn-text-main: #eff3f1;
      --tgn-text-soft: #c5d3cc;
      --tgn-text-muted: #8ea59a;
      --tgn-text-dim: #688075;
      --tgn-border: rgba(212, 178, 106, 0.18);
      --tgn-border-hover: rgba(239, 215, 156, 0.55);
      --tgn-hairline: rgba(239, 243, 241, 0.08);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-140%) skewX(-22deg); }
      45%, 100% { transform: translateX(260%) skewX(-22deg); }
    }

    body:has(.tgn-v68-wrap),
    body:has(.tgn-v68-wrap) button,
    body:has(.tgn-v68-wrap) input,
    body:has(.tgn-v68-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    body:has(.tgn-v68-wrap) {
      background-color: var(--tgn-bg) !important;
      color: var(--tgn-text-main) !important;
      background-image:
        radial-gradient(ellipse 80% 42% at 50% 0%, rgba(16, 94, 65, 0.34) 0%, transparent 65%),
        radial-gradient(ellipse 50% 38% at 92% 38%, rgba(202, 163, 83, 0.08) 0%, transparent 60%),
        radial-gradient(ellipse 60% 44% at 8% 88%, rgba(12, 72, 50, 0.3) 0%, transparent 66%) !important;
    }

    /* Zharmonizowanie górnego paska z głęboką butelkową zielenią i złotem */
    body:has(.tgn-v68-wrap) #tgnMainHeader.tgn-hdr-3d {
      background: rgba(4, 20, 14, 0.88) !important;
      border-bottom: 1px solid rgba(212, 178, 106, 0.18) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.52) !important;
    }
    body:has(.tgn-v68-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(202, 163, 83, 0.3), rgba(7, 36, 25, 0.98)) !important;
      border-color: rgba(202, 163, 83, 0.62) !important;
      box-shadow: 0 0 16px rgba(202, 163, 83, 0.18) !important;
    }
    body:has(.tgn-v68-wrap) .tgn-hdr-brand strong,
    body:has(.tgn-v68-wrap) .tgn-hdr-user-meta strong { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v68-wrap) .tgn-hdr-user-meta span:not(.admin-tag) { color: var(--tgn-gold-bright) !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-brand span { letter-spacing: 2px !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-avatar-ring:not(.is-admin) { border-color: rgba(202, 163, 83, 0.7) !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-online-dot { background: #26b880 !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-search-box {
      background: rgba(255, 255, 255, 0.05) !important;
      border-color: rgba(212, 178, 106, 0.2) !important;
    }
    body:has(.tgn-v68-wrap) .tgn-hdr-search-box input { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-search-box input::placeholder { color: var(--tgn-text-dim) !important; }
    body:has(.tgn-v68-wrap) .tgn-hdr-icon-btn {
      color: var(--tgn-text-soft) !important;
      border-color: rgba(212, 178, 106, 0.2) !important;
      background: rgba(255, 255, 255, 0.04) !important;
    }
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn { color: var(--tgn-text-muted) !important; }
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn svg { color: var(--tgn-text-dim) !important; }
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn:hover,
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-bright) !important;
      filter: drop-shadow(0 0 6px rgba(202, 163, 83, 0.5)) !important;
    }
    body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-bright), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 10px rgba(202, 163, 83, 0.7) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-bright), var(--tgn-gold-mid)) !important;
        color: #061b13 !important;
        border-color: var(--tgn-gold-bright) !important;
      }
      body:has(.tgn-v68-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #061b13 !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v68-wrap) {
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 clamp(0.85rem, 1.8vw, 1.5rem) 2.4rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v68-wrap {
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 2.5rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 1.45rem;
      position: relative;
      z-index: 2;
    }

    /* =====================================================================
       1. KINOWY HERO FLAGOWY — CZYSTY, BEZ ZDUBLOWANYCH KAFELKÓW POD SPODEM
       ===================================================================== */
    .tgn-v68-hero {
      position: relative;
      overflow: hidden;
      min-height: 390px;
      display: flex;
      align-items: center;
      background: #051911;
    }
    @media (min-width: 769px) {
      .tgn-v68-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border-bottom: 1px solid rgba(212, 178, 106, 0.16);
        padding: 2.6rem 1.5rem 3rem;
      }
    }

    .tgn-v68-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 66% 32%;
      filter: contrast(1.06) saturate(1.06) brightness(0.95); z-index: 0;
    }
    .tgn-v68-hero-light {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 34%, rgba(239, 206, 138, 0.25) 0%, transparent 65%),
        radial-gradient(ellipse 42% 55% at 12% 20%, rgba(16, 94, 65, 0.32) 0%, transparent 66%);
    }
    .tgn-v68-hero-vignette {
      position: absolute; inset: 0; z-index: 2; pointer-events: none;
      background:
        linear-gradient(96deg, rgba(4, 19, 13, 0.95) 0%, rgba(4, 22, 15, 0.78) 38%, rgba(4, 22, 15, 0.14) 68%, rgba(4, 19, 13, 0.44) 100%),
        linear-gradient(180deg, rgba(4, 19, 13, 0.32) 0%, transparent 22%, rgba(4, 19, 13, 0.18) 68%, rgba(4, 19, 13, 0.98) 100%);
    }

    .tgn-v68-hero-inner {
      position: relative; z-index: 4; width: 100%; max-width: 1400px; margin: 0 auto;
      display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem;
      box-sizing: border-box;
    }
    .tgn-v68-hero-content { max-width: 670px; min-width: 0; }

    .tgn-v68-eyebrow {
      display: inline-flex; align-items: center; gap: 9px;
      font-size: 0.72rem; font-weight: 700; letter-spacing: 3.2px;
      text-transform: uppercase; color: var(--tgn-gold-bright); margin-bottom: 0.6rem;
    }
    .tgn-v68-eyebrow::before {
      content: ""; width: 24px; height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-deep), var(--tgn-gold-bright));
    }

    .tgn-v68-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.45rem, 4.1vw, 3.8rem);
      font-weight: 700; line-height: 1.06; letter-spacing: -0.45px;
      color: var(--tgn-text-main);
      margin: 0 0 1.45rem 0; text-transform: none !important;
      text-shadow: 0 6px 28px rgba(0, 0, 0, 0.74);
    }

    .tgn-v68-hero-actions {
      display: flex; align-items: center; flex-wrap: wrap; gap: 0.9rem; margin-bottom: 1.5rem;
    }

    /* Flagowy przycisk CTA ze szczotkowanego złota */
    .tgn-v68-cta-gold {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #f3dea4 0%, #caa353 54%, #a17b2f 100%);
      color: #061b13; border: 1px solid rgba(243, 222, 164, 0.75);
      border-radius: 999px; padding: 0.82rem 1.75rem;
      font-size: 0.87rem; font-weight: 800; letter-spacing: 0.2px;
      cursor: pointer; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
      box-shadow: 0 0 26px rgba(202, 163, 83, 0.34), 0 12px 26px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 246, 220, 0.68);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v68-cta-gold::after {
      content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 249, 228, 0.45), transparent);
      animation: tgnGoldShimmer 5.5s infinite ease-in-out; pointer-events: none;
    }
    .tgn-v68-cta-gold:hover {
      transform: translateY(-2px); filter: brightness(1.06);
      box-shadow: 0 0 36px rgba(239, 215, 156, 0.52), 0 14px 30px rgba(0, 0, 0, 0.55);
    }

    .tgn-v68-cta-glass {
      background: rgba(7, 30, 21, 0.68);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(239, 215, 156, 0.32);
      color: var(--tgn-text-main); border-radius: 999px;
      padding: 0.8rem 1.45rem; font-size: 0.84rem; font-weight: 700;
      cursor: pointer; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.18s;
    }
    .tgn-v68-cta-glass:hover {
      background: rgba(202, 163, 83, 0.16);
      border-color: var(--tgn-gold-bright);
      color: var(--tgn-gold-bright);
      transform: translateY(-2px);
    }

    .tgn-v68-members {
      display: inline-flex; align-items: center; gap: 0.6rem;
      background: rgba(5, 24, 17, 0.68); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 0.3rem 0.92rem 0.3rem 0.36rem; border-radius: 999px;
    }
    .tgn-v68-avatars { display: flex; align-items: center; }
    .tgn-v68-avatars img {
      width: 29px; height: 29px; border-radius: 50%; object-fit: cover;
      border: 2px solid var(--tgn-gold-mid); margin-left: -8px; background: #0c3123;
    }
    .tgn-v68-avatars img:first-child { margin-left: 0; }
    .tgn-v68-members span { font-size: 0.76rem; font-weight: 600; color: var(--tgn-text-main); }

    /* Jedyny, czysty pasek zaufania na stronie (bez dublowania na dole) */
    .tgn-v68-trust-row {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1.25rem;
      padding-top: 0.85rem; border-top: 1px solid rgba(239, 243, 241, 0.12);
    }
    .tgn-v68-trust-item {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 0.76rem; color: var(--tgn-text-soft); font-weight: 500;
    }
    .tgn-v68-trust-item strong { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v68-trust-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--tgn-gold-mid); opacity: 0.8; }

    .tgn-v68-script-quote {
      font-family: var(--tgn-font-display) !important; font-style: italic; font-weight: 500;
      font-size: clamp(1.3rem, 1.9vw, 1.8rem); letter-spacing: 0.35px;
      color: rgba(239, 215, 156, 0.9);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85); pointer-events: none;
      margin-bottom: 0.2rem; padding-right: 0.4rem; white-space: nowrap; flex-shrink: 0;
    }

    /* =====================================================================
       2. WSPÓLNE PANELE ARCHITEKTONICZNE (BUTELKA + ZŁOTA KRAWĘDŹ)
       ===================================================================== */
    .tgn-v68-panel {
      position: relative;
      background: linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-border);
      border-radius: 20px;
      padding: 1.4rem 1.55rem;
      box-shadow: 0 22px 48px -16px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;
    }
    .tgn-v68-panel::before,
    .tgn-v68-cal-card::before,
    .tgn-v68-spot-card::before {
      content: ""; position: absolute; top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(202, 163, 83, 0.52), rgba(239, 243, 241, 0.48), rgba(202, 163, 83, 0.52), transparent);
      z-index: 4; pointer-events: none;
    }

    .tgn-v68-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.75rem; flex-wrap: nowrap; margin-bottom: 1.15rem; min-width: 0;
    }
    .tgn-v68-head-left { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .tgn-v68-kicker {
      font-size: 0.62rem; font-weight: 800; letter-spacing: 2px;
      text-transform: uppercase; color: var(--tgn-gold-mid);
    }
    .tgn-v68-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1.18rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.25px !important; color: var(--tgn-text-main) !important; margin: 0 !important;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v68-panel-title .ico { color: var(--tgn-gold-bright); display: inline-flex; flex-shrink: 0; }
    .tgn-v68-head-right { display: inline-flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }

    .tgn-v68-pill-btn {
      background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(239, 243, 241, 0.2);
      color: var(--tgn-text-soft); border-radius: 999px; padding: 0.42rem 1rem;
      font-size: 0.76rem; font-weight: 600; cursor: pointer; flex-shrink: 0;
      display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s;
    }
    .tgn-v68-pill-btn:hover { background: var(--tgn-gold-bright); color: #061b13; border-color: var(--tgn-gold-bright); }
    .tgn-v68-pill-btn.gold {
      background: rgba(202, 163, 83, 0.14); border-color: rgba(239, 215, 156, 0.48); color: var(--tgn-gold-bright);
    }
    .tgn-v68-pill-btn.gold:hover {
      background: linear-gradient(135deg, #f3dea4, #caa353); color: #061b13; border-color: #f3dea4;
    }

    /* =====================================================================
       3. PEŁNOSZEROKOŚCIOWE SEKCJE SPRZĘTU (GIEŁDA C2C + PRO SHOP)
          -> Duże karty + wewnętrzna ramka studyjna zamiast białych pudełek
       ===================================================================== */
    .tgn-v68-track-wrap { position: relative; display: flex; align-items: stretch; }
    .tgn-v68-track {
      display: flex; gap: 1.05rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 4px 2px 6px;
    }
    .tgn-v68-track::-webkit-scrollbar { display: none; }

    /* 4 duże, luksusowe karty na całej szerokości (3 na tabletach/mniejszych laptopach) */
    .tgn-v68-card {
      flex: 0 0 calc((100% - 3.15rem) / 4);
      min-width: 245px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, var(--tgn-card-top) 0%, var(--tgn-card-bot) 100%);
      border: 1px solid rgba(212, 178, 106, 0.2);
      border-radius: 16px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.48);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v68-card:hover {
      transform: translateY(-4px);
      border-color: var(--tgn-border-hover);
      box-shadow: 0 22px 42px rgba(0, 0, 0, 0.65), 0 0 24px rgba(202, 163, 83, 0.16);
    }

    /* Wewnętrzna ramka studyjna (butikowy efekt: czysty obraz bez białej naklejki od krawędzi do krawędzi) */
    .tgn-v68-stage-wrap {
      padding: 10px 10px 0 10px;
    }
    .tgn-v68-img-stage {
      width: 100%; height: 168px;
      border-radius: 11px;
      background: linear-gradient(180deg, #e7ece9 0%, #d4ddd8 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 0, 0, 0.24);
    }
    .tgn-v68-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 14px;
      mix-blend-mode: multiply; filter: contrast(1.04); transition: transform 0.32s ease;
    }
    .tgn-v68-card:hover .tgn-v68-img-stage img { transform: scale(1.07); }

    .tgn-v68-badge {
      position: absolute; top: 9px; left: 9px; z-index: 2;
      background: #07261b; color: var(--tgn-gold-bright);
      border: 1px solid rgba(202, 163, 83, 0.55);
      font-size: 0.64rem; font-weight: 700; padding: 3px 9px; border-radius: 999px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }
    .tgn-v68-badge.gold {
      background: linear-gradient(135deg, #f3dea4, #caa353);
      color: #061b13; border: none; font-weight: 800;
    }
    .tgn-v68-unpin {
      position: absolute; top: 9px; right: 9px; z-index: 2;
      background: rgba(185, 28, 28, 0.92); color: #fff; border: none;
      border-radius: 6px; padding: 2px 7px; font-size: 0.6rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v68-card-body {
      padding: 0.92rem 1rem 1rem;
      display: flex; flex-direction: column; justify-content: space-between; flex: 1;
    }
    .tgn-v68-card-kicker {
      font-size: 0.65rem; font-weight: 700; letter-spacing: 0.85px; text-transform: uppercase;
      color: var(--tgn-text-muted); margin-bottom: 0.32rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v68-card-title {
      font-size: 0.94rem; font-weight: 600; color: var(--tgn-text-main); line-height: 1.36;
      margin-bottom: 0.72rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2.65em;
    }
    .tgn-v68-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;
      padding-top: 0.68rem; border-top: 1px solid var(--tgn-hairline); margin-top: auto;
    }
    .tgn-v68-price {
      display: flex; align-items: baseline; gap: 0.45rem; flex-wrap: wrap; min-width: 0;
    }
    .tgn-v68-price strong { font-size: 1.12rem; font-weight: 800; color: var(--tgn-gold-bright); letter-spacing: -0.25px; white-space: nowrap; }
    .tgn-v68-price span { font-size: 0.72rem; color: var(--tgn-text-dim); text-decoration: line-through; white-space: nowrap; }

    .tgn-v68-circle-act {
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(202, 163, 83, 0.14); border: 1px solid rgba(239, 215, 156, 0.48);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0; transition: 0.18s;
    }
    .tgn-v68-circle-act:hover {
      background: linear-gradient(135deg, #f3dea4, #caa353); border-color: #f3dea4;
      color: #061b13; transform: scale(1.08);
    }

    .tgn-v68-next-btn {
      position: absolute; right: -8px; top: 50%; transform: translateY(-50%);
      width: 38px; height: 38px; border-radius: 50%;
      background: rgba(5, 24, 17, 0.96); border: 1px solid rgba(239, 215, 156, 0.58);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.65);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v68-next-btn:hover { background: linear-gradient(135deg, #f3dea4, #caa353); color: #061b13; transform: translateY(-50%) scale(1.06); }

    /* =====================================================================
       4. RZĄD SPOŁECZNOŚCI: FORUM GOLFOWE (LEWO) + KALENDARZ 2027 (PRAWO)
       ===================================================================== */
    .tgn-v68-comm-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
      gap: 1.35rem;
      align-items: stretch;
    }

    .tgn-v68-ftabs {
      display: flex; align-items: center; gap: 1.35rem; overflow-x: auto; scrollbar-width: none;
      margin-bottom: 0.7rem; border-bottom: 1px solid var(--tgn-hairline); padding-bottom: 0.15rem;
    }
    .tgn-v68-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v68-ftab {
      position: relative; background: transparent; border: none; color: var(--tgn-text-muted);
      padding: 0.35rem 0.1rem 0.6rem; font-size: 0.82rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: color 0.18s;
    }
    .tgn-v68-ftab:hover { color: var(--tgn-text-main); }
    .tgn-v68-ftab.active { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v68-ftab.active::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px;
      background: linear-gradient(90deg, var(--tgn-gold-mid), var(--tgn-gold-bright));
      border-radius: 2px;
    }

    .tgn-v68-flist { display: flex; flex-direction: column; }
    .tgn-v68-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.9rem; padding: 0.82rem 0.55rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v68-frow:first-child { border-top: none; }
    .tgn-v68-frow:hover { background: rgba(255, 255, 255, 0.04); }
    .tgn-v68-frow-left { display: flex; align-items: center; gap: 0.88rem; min-width: 0; flex: 1; }
    .tgn-v68-fthumb { width: 64px; height: 42px; border-radius: 9px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(212, 178, 106, 0.24); }
    .tgn-v68-fbody { min-width: 0; flex: 1; }
    .tgn-v68-ftitle { font-size: 0.9rem; font-weight: 600; color: var(--tgn-text-main); line-height: 1.32; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v68-fmeta { font-size: 0.72rem; color: var(--tgn-text-muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v68-fmeta strong { color: var(--tgn-gold-mid); font-weight: 600; }
    .tgn-v68-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v68-fstat { display: inline-flex; align-items: center; gap: 5px; font-size: 0.74rem; color: var(--tgn-text-muted); font-weight: 500; }
    .tgn-v68-fbadge { font-size: 0.66rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 64px; text-align: center; }
    .tgn-v68-fbadge.hot { background: linear-gradient(135deg, #c9682a, #964112); color: #fff; }
    .tgn-v68-fbadge.new { background: rgba(202, 163, 83, 0.16); color: var(--tgn-gold-bright); border: 1px solid rgba(239, 215, 156, 0.42); }
    .tgn-v68-fbadge.std { background: rgba(255, 255, 255, 0.08); color: var(--tgn-text-soft); }

    /* Kalendarz 2027 */
    .tgn-v68-cal-card {
      position: relative;
      border: 1px solid var(--tgn-border);
      border-radius: 20px; padding: 1.4rem 1.55rem;
      box-shadow: 0 22px 48px -16px rgba(0, 0, 0, 0.72);
      display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;
      overflow: hidden; box-sizing: border-box; background: #072217;
    }
    .tgn-v68-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.06) saturate(0.9) brightness(0.62); z-index: 0;
    }
    .tgn-v68-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(202, 163, 83, 0.14), transparent 52%),
        linear-gradient(115deg, rgba(5, 23, 16, 0.96) 0%, rgba(7, 32, 23, 0.86) 58%, rgba(7, 32, 23, 0.42) 100%);
    }
    .tgn-v68-cal-card > *:not(.tgn-v68-cal-bg):not(.tgn-v68-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v68-cal-body { display: flex; align-items: flex-start; gap: 1rem; }
    .tgn-v68-date-box {
      width: 72px; min-width: 72px; border-radius: 14px;
      background: rgba(4, 19, 13, 0.92); border: 1px solid rgba(202, 163, 83, 0.45);
      padding: 0.6rem 0.3rem; text-align: center;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.42);
    }
    .tgn-v68-date-dow { font-size: 0.6rem; font-weight: 700; letter-spacing: 0.8px; color: var(--tgn-text-muted); }
    .tgn-v68-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.8rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.05; margin: 2px 0; }
    .tgn-v68-date-mon { font-size: 0.66rem; font-weight: 800; color: var(--tgn-gold-bright); }

    .tgn-v68-cal-info { flex: 1; min-width: 0; }
    .tgn-v68-cal-title { font-size: 1.06rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.3; margin: 0 0 0.38rem 0; }
    .tgn-v68-cal-loc { display: flex; align-items: flex-start; gap: 6px; font-size: 0.78rem; color: var(--tgn-text-soft); margin-bottom: 1rem; line-height: 1.38; }
    .tgn-v68-cal-loc svg { color: var(--tgn-gold-bright); flex-shrink: 0; margin-top: 2px; }

    .tgn-v68-cal-btn {
      background: linear-gradient(135deg, #f3dea4 0%, #caa353 55%, #a17b2f 100%);
      color: #061b13; border: 1px solid rgba(243, 222, 164, 0.72);
      border-radius: 999px; padding: 0.56rem 1.25rem; font-size: 0.78rem; font-weight: 800;
      cursor: pointer; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      box-shadow: 0 0 20px rgba(202, 163, 83, 0.28), 0 8px 18px rgba(0, 0, 0, 0.4);
      transition: transform 0.18s, filter 0.18s;
    }
    .tgn-v68-cal-btn:hover { filter: brightness(1.07); transform: translateY(-1px); }

    .tgn-v68-cal-next {
      background: rgba(4, 19, 13, 0.7); backdrop-filter: blur(10px);
      border: 1px solid rgba(212, 178, 106, 0.24); border-radius: 12px; padding: 0.72rem 0.9rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v68-cal-next:hover { border-color: var(--tgn-gold-bright); background: rgba(11, 48, 34, 0.78); }

    /* =====================================================================
       5. DOLNY RZĄD SPOTLIGHT (3 UNIKALNE MODUŁY: TRADE-IN | MODRY LAS | RANKING)
       ===================================================================== */
    .tgn-v68-spotlight {
      display: grid;
      grid-template-columns: 1.22fr 1fr 0.88fr;
      gap: 1.35rem;
      align-items: stretch;
    }

    .tgn-v68-spot-card {
      position: relative;
      border-radius: 20px;
      padding: 1.35rem 1.45rem;
      overflow: hidden;
      border: 1px solid var(--tgn-border);
      background:
        radial-gradient(ellipse 65% 65% at 95% 12%, rgba(202, 163, 83, 0.12), transparent 60%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      box-shadow: 0 22px 48px -16px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.95rem;
      min-width: 0;
    }

    .tgn-v68-spot-h3 {
      font-family: var(--tgn-font-display) !important;
      font-size: 1.35rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.18;
      margin: 0.25rem 0 0.35rem 0;
    }
    .tgn-v68-spot-p {
      font-size: 0.79rem; color: var(--tgn-text-soft); line-height: 1.45; margin: 0;
    }

    .tgn-v68-steps {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.55rem;
    }
    .tgn-v68-step-box {
      background: rgba(4, 19, 13, 0.62);
      border: 1px solid rgba(212, 178, 106, 0.2);
      border-radius: 11px; padding: 0.58rem 0.65rem;
    }
    .tgn-v68-step-box strong {
      display: block; font-size: 0.72rem; color: var(--tgn-gold-bright);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v68-step-box span {
      display: block; font-size: 0.65rem; color: var(--tgn-text-muted); line-height: 1.25;
      margin-top: 2px;
    }

    /* Pole Miesiąca — Modry Las */
    .tgn-v68-course-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center 45%;
      filter: contrast(1.06) saturate(0.95) brightness(0.68); z-index: 0;
    }
    .tgn-v68-course-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(112deg, rgba(4, 20, 14, 0.96) 0%, rgba(6, 28, 20, 0.84) 58%, rgba(6, 28, 20, 0.36) 100%);
    }
    .tgn-v68-spot-card > *:not(.tgn-v68-course-bg):not(.tgn-v68-course-overlay) {
      position: relative; z-index: 2;
    }
    .tgn-v68-course-pills { display: flex; flex-wrap: wrap; gap: 0.42rem; }
    .tgn-v68-course-pill {
      background: rgba(4, 19, 13, 0.76); backdrop-filter: blur(8px);
      border: 1px solid rgba(239, 215, 156, 0.32);
      color: var(--tgn-text-soft); font-size: 0.68rem; font-weight: 700;
      padding: 0.28rem 0.7rem; border-radius: 999px;
    }

    /* Top Użytkownicy (Ranking) */
    .tgn-v68-rank-list { display: flex; flex-direction: column; }
    .tgn-v68-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      padding: 0.62rem 0.3rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v68-rank-row:first-child { border-top: none; }
    .tgn-v68-rank-row.me {
      margin-top: 0.35rem; padding: 0.58rem 0.72rem; border-top: none; border-radius: 11px;
      background: rgba(202, 163, 83, 0.12); border: 1px solid rgba(202, 163, 83, 0.38);
    }
    .tgn-v68-rank-left { display: flex; align-items: center; gap: 0.55rem; min-width: 0; }
    .tgn-v68-rank-num { font-size: 0.82rem; font-weight: 700; color: var(--tgn-text-muted); width: 20px; text-align: center; }
    .tgn-v68-rank-name { font-size: 0.86rem; font-weight: 600; color: var(--tgn-text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v68-rank-pts { font-size: 0.8rem; font-weight: 700; color: var(--tgn-gold-bright); white-space: nowrap; }

    /* =====================================================================
       6. MODAL WYRÓŻNIANIA C2C & DYMEK AI/CZAT
       ===================================================================== */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(2, 12, 8, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #072217; border: 1px solid rgba(202, 163, 83, 0.45);
      border-radius: 18px; padding: 1.3rem 1.4rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(4, 19, 13, 0.7); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: var(--tgn-text-muted); padding: 0.5rem; border-radius: 7px; font-size: 0.76rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(135deg, #f3dea4, #caa353); color: #061b13; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-bottom: 0.85rem; }
    .tgn-prom-grid label { display: block; font-size: 0.64rem; color: var(--tgn-text-muted); text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(212, 178, 106, 0.24); border-radius: 8px; padding: 0.5rem 0.65rem; color: var(--tgn-text-main); font-size: 0.78rem; outline: none; }
    .tgn-prom-grid select option { background: #072217; color: var(--tgn-text-main); }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 178, 106, 0.16); border-radius: 10px; padding: 0.65rem 0.8rem; margin-bottom: 0.5rem; }

    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 14px !important; left: 14px !important;
      background: linear-gradient(135deg, #0b3324, #051911) !important; color: var(--tgn-text-main) !important;
      border: 1px solid rgba(202, 163, 83, 0.5) !important; border-radius: 999px !important;
      padding: 0.5rem 0.98rem !important; font-size: 0.75rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.62) !important;
      transition: transform 0.18s, border-color 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-bright) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tgn-gold-bright); box-shadow: 0 0 8px rgba(239, 215, 156, 0.9); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 64px !important; left: 14px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #072217; border: 1px solid rgba(202, 163, 83, 0.45);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.78rem 0.98rem; background: rgba(4, 19, 13, 0.7); border-bottom: 1px solid var(--tgn-hairline); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.06); border: 1px solid var(--tgn-hairline); color: var(--tgn-text-muted); border-radius: 8px; padding: 0.4rem; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(135deg, #f3dea4, #caa353); color: #061b13; border-color: var(--tgn-gold-bright); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: rgba(255, 255, 255, 0.14); color: var(--tgn-text-main); border-color: rgba(255, 255, 255, 0.25); font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.48rem; }
    .tgn-pop-msg { font-size: 0.75rem; line-height: 1.42; padding: 0.48rem 0.72rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(255, 255, 255, 0.07); border-left: 3px solid var(--tgn-gold-bright); color: var(--tgn-text-main); align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.06); border-left: 3px solid #6ee7b7; color: var(--tgn-text-main); align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(202, 163, 83, 0.2); border-right: 3px solid var(--tgn-gold-bright); color: var(--tgn-text-main); align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(4, 19, 13, 0.7); border-top: 1px solid var(--tgn-hairline); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(212, 178, 106, 0.22); border-radius: 8px; padding: 0.46rem 0.65rem; color: var(--tgn-text-main); font-size: 0.76rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.9rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; }

    /* =====================================================================
       RESPONSYWNOŚĆ — NATURALNA SKALA NA LAPTOPIE, TABLECIE I TELEFONIE
       ===================================================================== */
    @media (max-width: 1180px) and (min-width: 861px) {
      .tgn-v68-wrap { gap: 1.15rem; }
      .tgn-v68-hero { min-height: 330px; padding: 2rem 1.2rem 2.3rem; }
      .tgn-v68-card {
        flex: 0 0 calc((100% - 2.1rem) / 3);
        min-width: 220px;
      }
      .tgn-v68-img-stage { height: 152px; }
      .tgn-v68-comm-grid { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 1.1rem; }
      .tgn-v68-spotlight { grid-template-columns: 1.18fr 1fr 0.86fr; gap: 1.1rem; }
      .tgn-v68-panel, .tgn-v68-cal-card, .tgn-v68-spot-card { padding: 1.15rem 1.25rem; }
      .tgn-v68-spot-h3 { font-size: 1.2rem; }
      .tgn-v68-steps { gap: 0.42rem; }
      .tgn-v68-step-box { padding: 0.48rem 0.52rem; }
    }

    @media (max-width: 860px) {
      .tgn-v68-comm-grid { grid-template-columns: 1fr; }
      .tgn-v68-spotlight { grid-template-columns: 1fr; }
      .tgn-v68-card { flex: 0 0 58%; min-width: 205px; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v68-wrap) { padding: 0.55rem 0.72rem 2.4rem !important; }
      .tgn-v68-wrap { gap: 0.95rem; padding: 0 0 4.5rem !important; }

      .tgn-v68-hero {
        min-height: 225px; padding: 1.35rem 1.15rem 1.4rem;
        border-radius: 18px; border: 1px solid var(--tgn-border);
      }
      .tgn-v68-eyebrow { font-size: 0.62rem; letter-spacing: 2.2px; margin-bottom: 0.35rem; }
      .tgn-v68-eyebrow::before { width: 16px; }
      .tgn-v68-hero-h1 { font-size: 1.85rem; margin-bottom: 1rem; }
      .tgn-v68-hero-actions { gap: 0.6rem; margin-bottom: 0.95rem; }
      .tgn-v68-cta-gold { padding: 0.62rem 1.22rem; font-size: 0.8rem; }
      .tgn-v68-cta-glass { padding: 0.6rem 1.05rem; font-size: 0.77rem; }
      .tgn-v68-members { padding: 0.24rem 0.72rem 0.24rem 0.28rem; }
      .tgn-v68-avatars img { width: 24px; height: 24px; margin-left: -6px; }
      .tgn-v68-members span { font-size: 0.68rem; }
      .tgn-v68-trust-row { gap: 0.65rem; padding-top: 0.65rem; }
      .tgn-v68-trust-item { font-size: 0.67rem; }
      .tgn-v68-script-quote { display: none; }

      .tgn-v68-panel, .tgn-v68-cal-card, .tgn-v68-spot-card { padding: 1.05rem; border-radius: 16px; }
      .tgn-v68-panel-head { margin-bottom: 0.85rem; }
      .tgn-v68-kicker { font-size: 0.56rem; }
      .tgn-v68-panel-title { font-size: 1.02rem !important; }
      .tgn-v68-pill-btn { padding: 0.34rem 0.78rem; font-size: 0.7rem; }
      .tgn-v68-desk-only { display: none !important; }

      .tgn-v68-track { gap: 0.75rem; }
      .tgn-v68-card { flex: 0 0 68%; min-width: 215px; border-radius: 15px; }
      .tgn-v68-img-stage { height: 145px; }
      .tgn-v68-card-body { padding: 0.78rem 0.85rem 0.85rem; }
      .tgn-v68-card-title { font-size: 0.88rem; }
      .tgn-v68-price strong { font-size: 1.02rem; }
      .tgn-v68-next-btn { display: none; }

      .tgn-v68-ftabs { gap: 0.95rem; margin-bottom: 0.5rem; }
      .tgn-v68-ftab { font-size: 0.75rem; padding: 0.32rem 0.05rem 0.5rem; }
      .tgn-v68-fthumb { display: none; }
      .tgn-v68-frow { padding: 0.64rem 0.2rem; gap: 0.55rem; }
      .tgn-v68-ftitle { font-size: 0.85rem; }
      .tgn-v68-fmeta { font-size: 0.67rem; }
      .tgn-v68-fstat.views { display: none; }
      .tgn-v68-fbadge { min-width: auto; font-size: 0.62rem; padding: 3px 8px; }

      .tgn-v68-date-box { width: 62px; min-width: 62px; padding: 0.48rem 0.24rem; }
      .tgn-v68-date-num { font-size: 1.5rem; }
      .tgn-v68-cal-title { font-size: 0.96rem; }
      .tgn-v68-cal-loc { font-size: 0.73rem; margin-bottom: 0.75rem; }
      .tgn-v68-cal-btn { padding: 0.5rem 1.05rem; font-size: 0.75rem; }

      .tgn-v68-spot-h3 { font-size: 1.22rem; }
      .tgn-v68-steps { grid-template-columns: 1fr; gap: 0.45rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.48rem 0.9rem !important; font-size: 0.73rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v68Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v68StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v68GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v68GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v68Icons = {
  cart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  bolt: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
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
      ? `<p style="font-size:0.78rem; color:var(--tgn-text-muted); text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.82rem; color:var(--tgn-text-main); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v68Esc(c.name)}</strong>
              <span style="font-size:0.68rem; color:var(--tgn-text-muted);">${_v68Esc(c.loft)} • Stan: ${_v68Esc(c.cond)} • ${_v68Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v68-pill-btn gold" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-text-main); font-size:0.96rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.7rem; color:var(--tgn-text-muted);">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
          </div>
          <button type="button" style="background:rgba(255,255,255,0.08); border:none; color:var(--tgn-text-main); width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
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
              <input type="text" id="promAdCity" value="${_v68Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v68-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v68Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v68Esc(m.sender)}:</strong> ${_v68Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v68Esc(m.sender)}:</strong> ${_v68Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.84rem; color:var(--tgn-text-main);">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
        </div>
        <button type="button" style="background:rgba(255,255,255,0.08); border:none; color:var(--tgn-text-main); width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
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
        <button type="button" style="background:${isAi ? '#caa353' : '#eff3f1'}; color:#061b13;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v68.0 (FLAGSHIP EDITORIAL EDITION)
// =========================================================================
window.HomeComponent = {
  forumTab: 'NEW',

  setForumTab: function(tab) {
    this.forumTab = tab;
    if (window.app) window.app.switchTab('home');
  },

  scrollTrack: function(trackId) {
    const track = document.getElementById(trackId);
    if (track) track.scrollBy({ left: 320, behavior: 'smooth' });
  },

  goToRegister: function() {
    const authScr = document.getElementById('authScreen');
    const appCont = document.getElementById('appContainer');
    const navBar = document.getElementById('mainNav');
    const footer = document.getElementById('mainFooter');
    if (authScr) authScr.style.display = 'flex';
    if (appCont) appCont.style.display = 'none';
    if (navBar) navBar.style.display = 'none';
    if (footer) footer.style.display = 'none';
    if (window.FloatingAiWidget) window.FloatingAiWidget.sync();
    if (window.auth && typeof window.auth.switchAuthMode === 'function') {
      window.auth.switchAuthMode('register');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  render: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }

    const savedSession = localStorage.getItem('tgn_user');
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || { name: 'Marek', hcp: 12.4, role: 'CLIENT' });
    const isGuest = !savedSession || Boolean(u.isGuest);
    const isAdmin = !isGuest && u.role === 'ADMIN';
    const userFirstName = String(u.name || 'Marek').split(' ')[0];

    const heroCtaLabel = isGuest ? 'Dołącz do nas' : 'Przeglądaj giełdę';
    const heroCtaAction = isGuest
      ? 'window.HomeComponent.goToRegister()'
      : "window.app.switchTab('marketplace')";

    const heroSecLabel = isGuest ? 'Zobacz sklep' : 'Moja Torba 3D';
    const heroSecAction = isGuest
      ? "window.app.switchTab('sklep')"
      : "window.app.switchTab('profile')";
    const heroSecIcon = isGuest ? _v68Icons.cartSm : _v68Icons.bag;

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

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v68GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v68GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v68-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v68-stage-wrap">
            <div class="tgn-v68-img-stage">
              <img src="${_v68Esc(imgUrl)}" alt="${_v68Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v68Esc(fallbackUrl)}';">
              <span class="tgn-v68-badge gold">${_v68Esc(ad.cond || '9/10')}</span>
              ${isAdmin ? `<button type="button" class="tgn-v68-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
            </div>
          </div>
          <div class="tgn-v68-card-body">
            <div>
              <div class="tgn-v68-card-kicker">${_v68Esc(ad.city)} • ${_v68Esc(ad.seller)}</div>
              <div class="tgn-v68-card-title">${_v68Esc(ad.title)}</div>
            </div>
            <div class="tgn-v68-card-foot">
              <div class="tgn-v68-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v68-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v68Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v68GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v68GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v68-card" onclick="${openFn}">
          <div class="tgn-v68-stage-wrap">
            <div class="tgn-v68-img-stage">
              <img src="${_v68Esc(imgUrl)}" alt="${_v68Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v68Esc(fallbackUrl)}';">
              ${discPct > 0 ? `<span class="tgn-v68-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v68-badge gold">CPO</span>` : '')}
            </div>
          </div>
          <div class="tgn-v68-card-body">
            <div>
              <div class="tgn-v68-card-kicker">${_v68Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v68Esc(prod.loft) : ''}</div>
              <div class="tgn-v68-card-title">${_v68Esc(prod.name)}</div>
            </div>
            <div class="tgn-v68-card-foot">
              <div class="tgn-v68-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v68-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v68Icons.cartSm}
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
      const cleanCat = _v68StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v68-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v68-fbadge new">Nowy</span>`
          : `<span class="tgn-v68-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v68-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v68-frow-left">
            <img class="tgn-v68-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v68-fbody">
              <div class="tgn-v68-ftitle">${_v68Esc(post.title)}</div>
              <div class="tgn-v68-fmeta">
                <strong>${_v68Esc(cleanCat)}</strong> • ${_v68Esc(post.date || 'Dzisiaj')} • przez ${_v68Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v68-frow-right">
            <span class="tgn-v68-fstat">${_v68Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v68-fstat views">${_v68Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v68StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v68StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#efd79c' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#c5d3cc' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#cc915c' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v68-rank-row">
        <div class="tgn-v68-rank-left">
          <span class="tgn-v68-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v68Icons.crown}</span>
          <span class="tgn-v68-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v68-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v68-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v68-rank-left">
          <span class="tgn-v68-rank-num" style="color:var(--tgn-gold-bright);">#14</span>
          <span class="tgn-v68-rank-name">${_v68Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v68-rank-pts" style="color:var(--tgn-text-main);">HCP ${_v68Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <div class="tgn-v68-wrap">

        <!-- 1. KINOWY HERO FLAGOWY (ZERO DUBLOWANIA NAWIGACJI) -->
        <section class="tgn-v68-hero">
          <img
            class="tgn-v68-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v68-hero-light"></div>
          <div class="tgn-v68-hero-vignette"></div>

          <div class="tgn-v68-hero-inner">
            <div class="tgn-v68-hero-content">
              <span class="tgn-v68-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v68-hero-h1">Pasja. Sprzęt. Społeczność.</h1>

              <div class="tgn-v68-hero-actions">
                <button type="button" class="tgn-v68-cta-gold" onclick="${heroCtaAction}">
                  ${heroCtaLabel} ${_v68Icons.arrow}
                </button>
                <button type="button" class="tgn-v68-cta-glass" onclick="${heroSecAction}">
                  ${heroSecIcon} ${heroSecLabel}
                </button>
                <div class="tgn-v68-members">
                  <div class="tgn-v68-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>

              <div class="tgn-v68-trust-row">
                <span class="tgn-v68-trust-item"><strong>Trade-In</strong> wycena online</span>
                <span class="tgn-v68-trust-dot"></span>
                <span class="tgn-v68-trust-item"><strong>CPO</strong> 12 mies. gwarancji</span>
                <span class="tgn-v68-trust-dot"></span>
                <span class="tgn-v68-trust-item"><strong>Weryfikacja</strong> PGA Pro</span>
                <span class="tgn-v68-trust-dot"></span>
                <span class="tgn-v68-trust-item"><strong>Wysyłka 24h</strong> tuby DPD</span>
              </div>
            </div>

            <div class="tgn-v68-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. WYRÓŻNIONE — GIEŁDA C2C (PEŁNA SZEROKOŚĆ, DUŻE BUTIKOWE KARTY) -->
        <section class="tgn-v68-panel">
          <div class="tgn-v68-panel-head">
            <div class="tgn-v68-head-left">
              <span class="tgn-v68-kicker">MARKETPLACE GRACZY</span>
              <h2 class="tgn-v68-panel-title">
                <span class="ico">${_v68Icons.trade}</span>
                Wyróżnione z Giełdy C2C
              </h2>
            </div>
            <div class="tgn-v68-head-right">
              <button type="button" class="tgn-v68-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              <button type="button" class="tgn-v68-pill-btn" onclick="window.app.switchTab('marketplace')">
                Cała giełda ${_v68Icons.arrow}
              </button>
            </div>
          </div>

          <div class="tgn-v68-track-wrap">
            <div class="tgn-v68-track" id="tgnV68C2cTrack">${c2cCardsHTML}</div>
            <button type="button" class="tgn-v68-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV68C2cTrack')">
              ${_v68Icons.arrow}
            </button>
          </div>
        </section>

        <!-- 3. SKLEP GOLFOWY — PRO SHOP (PEŁNA SZEROKOŚĆ, DUŻE BUTIKOWE KARTY) -->
        <section class="tgn-v68-panel">
          <div class="tgn-v68-panel-head">
            <div class="tgn-v68-head-left">
              <span class="tgn-v68-kicker">OFICJALNY PRO SHOP & CPO</span>
              <h2 class="tgn-v68-panel-title">
                <span class="ico">${_v68Icons.cart}</span>
                Sklep Golfowy — Polecane modele
              </h2>
            </div>
            <div class="tgn-v68-head-right">
              <button type="button" class="tgn-v68-pill-btn" onclick="window.app.switchTab('sklep')">
                Zobacz cały sklep ${_v68Icons.arrow}
              </button>
            </div>
          </div>

          <div class="tgn-v68-track-wrap">
            <div class="tgn-v68-track" id="tgnV68ShopTrack">${shopCardsHTML}</div>
            <button type="button" class="tgn-v68-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV68ShopTrack')">
              ${_v68Icons.arrow}
            </button>
          </div>
        </section>

        <!-- 4. SPOŁECZNOŚĆ I WYDARZENIA: FORUM GOLFOWE + KALENDARZ 2027 -->
        <section class="tgn-v68-comm-grid">

          <!-- Forum Golfowe -->
          <div class="tgn-v68-panel">
            <div>
              <div class="tgn-v68-panel-head" style="margin-bottom:0.75rem;">
                <div class="tgn-v68-head-left">
                  <span class="tgn-v68-kicker">DYSKUSJE I PORADNIKI PGA</span>
                  <h2 class="tgn-v68-panel-title">
                    <span class="ico">${_v68Icons.forum}</span>
                    Forum Golfowe
                  </h2>
                </div>
                <button type="button" class="tgn-v68-pill-btn" onclick="window.app.switchTab('forum')">
                  Wszystkie wątki ${_v68Icons.arrow}
                </button>
              </div>

              <div class="tgn-v68-ftabs">
                <button type="button" class="tgn-v68-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v68-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v68-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v68-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v68-flist">${forumRowsHTML}</div>
            </div>
          </div>

          <!-- Kalendarz 2027 -->
          <div class="tgn-v68-cal-card">
            <img class="tgn-v68-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v68-cal-overlay"></div>

            <div>
              <div class="tgn-v68-panel-head" style="margin-bottom:0.9rem;">
                <div class="tgn-v68-head-left">
                  <span class="tgn-v68-kicker">TURNIEJE I DEMO DAYS</span>
                  <h2 class="tgn-v68-panel-title">
                    <span class="ico">${_v68Icons.calendar}</span>
                    Kalendarz 2027
                  </h2>
                </div>
                <button type="button" class="tgn-v68-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v68Icons.arrow}
                </button>
              </div>

              <div class="tgn-v68-cal-body">
                <div class="tgn-v68-date-box">
                  <div class="tgn-v68-date-dow">SOB</div>
                  <div class="tgn-v68-date-num">${_v68Esc(evDayNum)}</div>
                  <div class="tgn-v68-date-mon">${_v68Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v68-cal-info">
                  <h3 class="tgn-v68-cal-title">${_v68Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v68-cal-loc">
                    ${_v68Icons.pin}
                    <span>${_v68Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v68-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v68Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v68-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.6rem; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; color:var(--tgn-gold-bright);">Następny turniej</span>
                <strong style="display:block; font-size:0.82rem; color:var(--tgn-text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v68Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.68rem; color:var(--tgn-text-muted);">${_v68Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-gold-bright); flex-shrink:0; display:inline-flex;">${_v68Icons.chevron}</span>
            </div>
          </div>

        </section>

        <!-- 5. DOLNY RZĄD SPOTLIGHT: TRADE-IN CPO | POLE MIESIĄCA | TOP UŻYTKOWNICY -->
        <section class="tgn-v68-spotlight">

          <!-- Program Trade-In & Skup CPO -->
          <div class="tgn-v68-spot-card">
            <div>
              <span class="tgn-v68-kicker" style="display:inline-flex; align-items:center; gap:5px;">${_v68Icons.bolt} TGN CERTIFIED PRE-OWNED</span>
              <h3 class="tgn-v68-spot-h3">Wymień stare kije na nowy sezon</h3>
              <p class="tgn-v68-spot-p">Wycena online w 60 sekund, bezpłatna etykieta DPD i przelew w 24h lub wyższy voucher na nowy sprzęt.</p>
            </div>

            <div class="tgn-v68-steps">
              <div class="tgn-v68-step-box">
                <strong>01 • Wycena</strong>
                <span>Z torby lub listy</span>
              </div>
              <div class="tgn-v68-step-box">
                <strong>02 • Odbiór</strong>
                <span>Kurier DPD</span>
              </div>
              <div class="tgn-v68-step-box">
                <strong>03 • Wypłata</strong>
                <span>Gotówka / rabat</span>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
              <button type="button" class="tgn-v68-cta-gold" style="padding:0.56rem 1.25rem; font-size:0.78rem;" onclick="window.app.switchTab('cpo')">
                Wyceń swój kij ${_v68Icons.arrow}
              </button>
            </div>
          </div>

          <!-- Pole Miesiąca — Atlas Pól -->
          <div class="tgn-v68-spot-card">
            <img class="tgn-v68-course-bg" src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1000&q=80" alt="Modry Las Golf Resort">
            <div class="tgn-v68-course-overlay"></div>

            <div>
              <span class="tgn-v68-kicker" style="display:inline-flex; align-items:center; gap:5px;">${_v68Icons.flag} POLE MIESIĄCA • ATLAS</span>
              <h3 class="tgn-v68-spot-h3">Modry Las Golf Resort</h3>
              <p class="tgn-v68-spot-p">Mistrzowskie pole Gary'ego Playera w Zachodniopomorskiem — sprawdź raport greenów i zarezerwuj Tee Time.</p>
            </div>

            <div class="tgn-v68-course-pills">
              <span class="tgn-v68-course-pill">18 dołków • Par 72</span>
              <span class="tgn-v68-course-pill">Stimp 10.5 ft</span>
              <span class="tgn-v68-course-pill">Choszczno</span>
            </div>

            <div>
              <button type="button" class="tgn-v68-cta-gold" style="padding:0.56rem 1.25rem; font-size:0.78rem;" onclick="window.app.switchTab('pola')">
                Otwórz Atlas Pól ${_v68Icons.arrow}
              </button>
            </div>
          </div>

          <!-- Top Użytkownicy -->
          <div class="tgn-v68-spot-card">
            <div>
              <span class="tgn-v68-kicker" style="display:inline-flex; align-items:center; gap:5px;">${_v68Icons.trophy} LIGA SPOŁECZNOŚCI</span>
              <h3 class="tgn-v68-spot-h3" style="margin-bottom:0.65rem;">Top Użytkownicy</h3>
              <div class="tgn-v68-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v68-pill-btn gold" style="width:100%; justify-content:center; padding:0.54rem;" onclick="window.app.switchTab('forum')">
              Pełny ranking ${_v68Icons.arrow}
            </button>
          </div>

        </section>

      </div>
    `;
  }
};
