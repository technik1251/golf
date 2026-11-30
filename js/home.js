/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v65.0 — PURE BOTTLE GREEN & BRUSHED GOLD
   - Zero białej czcionki: ciepła paleta szampańskiego złota (#e6cf98 / #f4d992)
     oraz zgaszonej szałwii (#95ae9f) na głębokiej butelkowej zieleni
   - Przygaszona, ciemno-oliwkowa strefa studyjna zdjęć kijów (koniec z jasnymi prostokątami)
   - Zachowany układ 3 szerokich kart (kompaktowy PC) / 4 kart (szeroki monitor) + dynamiczne CTA
   ========================================================================= */

(function loadPremiumFontsAndStylesV65() {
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
    'tgnHomeV65Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV65Styles';
  style.textContent = `
    :root {
      --tgn-bg-bottle: #04150e;
      --tgn-bottle-deep: #07281c;
      --tgn-bottle-mid: #0c3d2b;
      --tgn-bottle-rich: #12563e;
      --tgn-gold-bright: #f4d992;
      --tgn-champagne: #e5ce96;
      --tgn-champagne-soft: #c7b485;
      --tgn-gold-mid: #cfa756;
      --tgn-gold-deep: #9e782e;
      --tgn-sage-muted: #94ac9e;
      --tgn-sage-dim: #738c7e;
      --tgn-panel-border: rgba(207, 167, 86, 0.25);
      --tgn-hairline: rgba(207, 167, 86, 0.14);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-140%) skewX(-22deg); }
      45%, 100% { transform: translateX(260%) skewX(-22deg); }
    }

    body:has(.tgn-v65-wrap),
    body:has(.tgn-v65-wrap) button,
    body:has(.tgn-v65-wrap) input,
    body:has(.tgn-v65-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    body:has(.tgn-v65-wrap) {
      background-color: var(--tgn-bg-bottle) !important;
      color: var(--tgn-champagne) !important;
      background-image:
        radial-gradient(ellipse 85% 48% at 50% 0%, rgba(20, 108, 76, 0.42) 0%, transparent 65%),
        radial-gradient(ellipse 55% 42% at 92% 36%, rgba(207, 167, 86, 0.12) 0%, transparent 60%),
        radial-gradient(ellipse 65% 48% at 10% 86%, rgba(13, 72, 51, 0.4) 0%, transparent 66%) !important;
    }

    /* Zharmonizowanie górnego paska — czyste szampańskie złoto i butelka */
    body:has(.tgn-v65-wrap) #tgnMainHeader.tgn-hdr-3d {
      background:
        radial-gradient(ellipse 40% 130% at 8% 0%, rgba(22, 114, 80, 0.3), transparent 70%),
        rgba(4, 21, 14, 0.9) !important;
      border-bottom: 1px solid rgba(207, 167, 86, 0.22) !important;
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.5) !important;
    }
    body:has(.tgn-v65-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(207, 167, 86, 0.34), rgba(8, 41, 29, 0.98)) !important;
      border-color: rgba(207, 167, 86, 0.65) !important;
      box-shadow: 0 0 18px rgba(207, 167, 86, 0.22), 0 4px 14px rgba(0, 0, 0, 0.45) !important;
    }
    body:has(.tgn-v65-wrap) .tgn-hdr-brand strong,
    body:has(.tgn-v65-wrap) .tgn-hdr-user-meta strong {
      color: var(--tgn-champagne) !important;
    }
    body:has(.tgn-v65-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v65-wrap) .tgn-hdr-user-meta span:not(.admin-tag) {
      color: var(--tgn-gold-mid) !important;
    }
    body:has(.tgn-v65-wrap) .tgn-hdr-brand span { letter-spacing: 2px !important; }
    body:has(.tgn-v65-wrap) .tgn-hdr-avatar-ring:not(.is-admin) { border-color: rgba(207, 167, 86, 0.72) !important; }
    body:has(.tgn-v65-wrap) .tgn-hdr-online-dot { background: #28c28a !important; }
    body:has(.tgn-v65-wrap) .tgn-hdr-search-box {
      background: rgba(12, 61, 43, 0.42) !important;
      border-color: rgba(207, 167, 86, 0.26) !important;
    }
    body:has(.tgn-v65-wrap) .tgn-hdr-search-box input { color: var(--tgn-champagne) !important; }
    body:has(.tgn-v65-wrap) .tgn-hdr-search-box input::placeholder { color: var(--tgn-sage-dim) !important; }
    body:has(.tgn-v65-wrap) .tgn-hdr-icon-btn {
      color: var(--tgn-champagne-soft) !important;
      border-color: rgba(207, 167, 86, 0.24) !important;
    }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn { color: var(--tgn-sage-muted) !important; }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn svg { color: var(--tgn-sage-dim) !important; }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn:hover { color: var(--tgn-champagne) !important; }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active { color: var(--tgn-gold-bright) !important; }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-bright) !important;
      filter: drop-shadow(0 0 6px rgba(207, 167, 86, 0.55)) !important;
    }
    body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-bright), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 12px rgba(207, 167, 86, 0.75) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-bright), var(--tgn-gold-mid)) !important;
        color: #062117 !important;
        border-color: var(--tgn-gold-bright) !important;
      }
      body:has(.tgn-v65-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #062117 !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v65-wrap) {
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 clamp(0.75rem, 1.6vw, 1.35rem) 1.5rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v65-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 2.5rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: clamp(0.85rem, 1.3vh, 1.15rem);
      position: relative;
      z-index: 2;
    }

    /* 0. DELIKATNA POŚWIATA W TLE */
    .tgn-v65-bg-fx {
      position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
    }
    .tgn-v65-orb { position: absolute; border-radius: 50%; filter: blur(95px); }
    .tgn-v65-orb.orb-1 {
      width: 620px; height: 460px; top: 8%; left: -120px;
      background: radial-gradient(circle, rgba(22, 122, 84, 0.42), transparent 72%);
    }
    .tgn-v65-orb.orb-2 {
      width: 520px; height: 420px; top: 38%; right: -120px;
      background: radial-gradient(circle, rgba(207, 167, 86, 0.14), transparent 70%);
    }
    .tgn-v65-orb.orb-3 {
      width: 640px; height: 400px; bottom: -80px; left: 22%;
      background: radial-gradient(circle, rgba(22, 126, 88, 0.32), transparent 72%);
    }
    .tgn-v65-bg-waves { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.38; }

    /* =====================================================================
       1. KINOWY HERO FLAGOWY — SZAMPAŃSKIE ZŁOTO BEZ BIELI
       ===================================================================== */
    .tgn-v65-hero {
      position: relative;
      overflow: hidden;
      min-height: clamp(295px, 23vh, 380px);
      display: flex;
      align-items: center;
      background: #051d14;
    }
    @media (min-width: 769px) {
      .tgn-v65-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: clamp(1.6rem, 2.3vh, 2.35rem) clamp(1rem, 2vw, 1.5rem) clamp(3.75rem, 4.5vh, 4.7rem);
      }
    }

    .tgn-v65-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 64% 34%;
      filter: contrast(1.06) saturate(1.06) brightness(0.92); z-index: 0;
    }
    .tgn-v65-hero-light {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 36%, rgba(232, 194, 118, 0.26) 0%, transparent 65%),
        radial-gradient(ellipse 40% 55% at 12% 20%, rgba(20, 110, 76, 0.36) 0%, transparent 68%);
    }
    .tgn-v65-hero-vignette {
      position: absolute; inset: 0; z-index: 2; pointer-events: none;
      background:
        linear-gradient(96deg, rgba(4, 21, 14, 0.94) 0%, rgba(5, 25, 17, 0.78) 38%, rgba(5, 25, 17, 0.14) 68%, rgba(4, 21, 14, 0.46) 100%),
        linear-gradient(180deg, rgba(4, 21, 14, 0.35) 0%, transparent 22%, rgba(4, 21, 14, 0.16) 64%, rgba(4, 21, 14, 0.99) 100%);
    }

    .tgn-v65-hero-inner {
      position: relative; z-index: 4; width: 100%; max-width: 1420px; margin: 0 auto;
      padding: 0 0.4rem;
      display: flex; align-items: flex-end; justify-content: space-between; gap: 1.2rem;
      box-sizing: border-box;
    }
    .tgn-v65-hero-content { max-width: 660px; min-width: 0; }

    .tgn-v65-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.7rem; font-weight: 700; letter-spacing: 3.1px;
      text-transform: uppercase; color: var(--tgn-gold-mid); margin-bottom: 0.45rem;
    }
    .tgn-v65-eyebrow::before {
      content: ""; width: 22px; height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-deep), var(--tgn-gold-bright));
    }
    /* Szampańsko-złoty tytuł Hero zamiast zimnej bieli */
    .tgn-v65-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.25rem, 3.8vw, 3.6rem);
      font-weight: 700; line-height: 1.06; letter-spacing: -0.4px;
      color: var(--tgn-gold-bright);
      background: linear-gradient(180deg, #f7e3ad 0%, #dfc078 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 1.2rem 0; text-transform: none !important;
      filter: drop-shadow(0 6px 20px rgba(0, 0, 0, 0.75));
    }
    .tgn-v65-hero-actions {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.1rem;
    }

    .tgn-v65-cta-gold {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #f4db99 0%, #cfa552 52%, #a67d30 100%);
      color: #062117; border: 1px solid rgba(244, 217, 146, 0.75);
      border-radius: 999px; padding: 0.76rem 1.65rem;
      font-size: 0.85rem; font-weight: 800; letter-spacing: 0.25px;
      cursor: pointer; display: inline-flex; align-items: center; gap: 9px;
      box-shadow: 0 0 28px rgba(207, 167, 86, 0.38), 0 12px 26px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 240, 200, 0.65);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v65-cta-gold::after {
      content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 242, 204, 0.45), transparent);
      animation: tgnGoldShimmer 5.5s infinite ease-in-out; pointer-events: none;
    }
    .tgn-v65-cta-gold:hover {
      transform: translateY(-2px); filter: brightness(1.06);
      box-shadow: 0 0 38px rgba(244, 217, 146, 0.55), 0 14px 30px rgba(0, 0, 0, 0.55);
    }

    .tgn-v65-members {
      display: inline-flex; align-items: center; gap: 0.6rem;
      background: rgba(6, 28, 20, 0.72); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(207, 167, 86, 0.34);
      padding: 0.28rem 0.9rem 0.28rem 0.34rem; border-radius: 999px;
    }
    .tgn-v65-avatars { display: flex; align-items: center; }
    .tgn-v65-avatars img {
      width: 29px; height: 29px; border-radius: 50%; object-fit: cover;
      border: 2px solid var(--tgn-gold-mid); margin-left: -8px; background: #0d402e;
    }
    .tgn-v65-avatars img:first-child { margin-left: 0; }
    .tgn-v65-members span { font-size: 0.75rem; font-weight: 600; color: var(--tgn-champagne); }

    .tgn-v65-trust-row {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1.15rem;
      padding-top: 0.68rem; border-top: 1px solid rgba(207, 167, 86, 0.2);
    }
    .tgn-v65-trust-item { display: inline-flex; align-items: center; gap: 6px; font-size: 0.73rem; color: var(--tgn-champagne-soft); font-weight: 500; }
    .tgn-v65-trust-item strong { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v65-trust-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--tgn-gold-mid); opacity: 0.8; }

    .tgn-v65-script-quote {
      font-family: var(--tgn-font-display) !important; font-style: italic; font-weight: 500;
      font-size: clamp(1.25rem, 1.9vw, 1.75rem); letter-spacing: 0.35px;
      color: rgba(235, 206, 138, 0.92);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85); pointer-events: none;
      margin-bottom: 0.25rem; padding-right: 0.5rem; white-space: nowrap; flex-shrink: 0;
    }

    /* =====================================================================
       2. LEWITUJĄCY PASEK 5 MODUŁÓW
       ===================================================================== */
    .tgn-v65-dock {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: clamp(0.6rem, 1vw, 0.9rem);
      position: relative; z-index: 5;
    }
    @media (min-width: 769px) { .tgn-v65-dock { margin-top: clamp(-3.25rem, -3.5vh, -2.55rem); } }

    .tgn-v65-dock-card {
      position: relative;
      background:
        radial-gradient(circle at 15% 50%, rgba(28, 138, 96, 0.22), transparent 62%),
        linear-gradient(158deg, rgba(12, 54, 38, 0.9), rgba(5, 27, 19, 0.97));
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(207, 167, 86, 0.26); border-top-color: rgba(244, 217, 146, 0.36);
      border-radius: 15px; padding: clamp(0.7rem, 1vh, 0.92rem) clamp(0.75rem, 1vw, 1.05rem);
      display: flex; align-items: center; justify-content: space-between; gap: 0.65rem;
      cursor: pointer; min-width: 0;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(20, 118, 82, 0.16), inset 0 1px 0 rgba(244, 217, 146, 0.14);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
    }
    .tgn-v65-dock-card:hover {
      transform: translateY(-3px); border-color: rgba(244, 217, 146, 0.72);
      background:
        radial-gradient(circle at 18% 50%, rgba(207, 167, 86, 0.2), transparent 65%),
        linear-gradient(158deg, rgba(16, 72, 51, 0.96), rgba(7, 37, 26, 0.98));
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.58), 0 0 26px rgba(207, 167, 86, 0.22);
    }
    .tgn-v65-dock-left { display: flex; align-items: center; gap: 0.72rem; min-width: 0; }
    .tgn-v65-dock-ico {
      width: 37px; height: 37px; border-radius: 10px;
      background: rgba(207, 167, 86, 0.1); border: 1px solid rgba(207, 167, 86, 0.42);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      box-shadow: 0 0 14px rgba(207, 167, 86, 0.15), inset 0 1px 0 rgba(244, 217, 146, 0.18);
    }
    .tgn-v65-dock-ico svg { width: 19px; height: 19px; }
    .tgn-v65-dock-txt { min-width: 0; }
    .tgn-v65-dock-txt strong { display: block; font-size: 0.85rem; font-weight: 700; color: var(--tgn-champagne); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-dock-txt span { display: block; font-size: 0.67rem; color: var(--tgn-sage-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-dock-chev { color: rgba(207, 167, 86, 0.72); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v65-dock-card:hover .tgn-v65-dock-chev { color: var(--tgn-gold-bright); transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO
       ===================================================================== */
    .tgn-v65-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.08fr) minmax(0, 1fr);
      grid-template-areas:
        "c2c calendar"
        "shop ranking"
        "forum forum";
      gap: clamp(0.85rem, 1.3vh, 1.15rem);
      align-items: stretch;
      position: relative;
      z-index: 3;
    }
    .tgn-area-c2c      { grid-area: c2c; }
    .tgn-area-shop     { grid-area: shop; }
    .tgn-area-calendar { grid-area: calendar; }
    .tgn-area-ranking  { grid-area: ranking; }
    .tgn-area-forum    { grid-area: forum; }

    .tgn-v65-mob-subbar { display: none; }
    .tgn-v65-desk-only  { display: inline-flex; }

    .tgn-v65-panel {
      position: relative;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(28, 138, 96, 0.2), transparent 58%),
        linear-gradient(166deg, rgba(11, 49, 35, 0.9) 0%, rgba(5, 25, 18, 0.96) 100%);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(207, 167, 86, 0.22); border-top-color: rgba(244, 217, 146, 0.32);
      border-radius: 18px; padding: 1.15rem 1.28rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(20, 118, 82, 0.14), inset 0 1px 0 rgba(244, 217, 146, 0.1);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;
    }
    .tgn-v65-panel::before,
    .tgn-v65-cal-card::before,
    .tgn-v65-feature-card::before {
      content: ""; position: absolute; top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(207, 167, 86, 0.55), rgba(244, 217, 146, 0.85), rgba(207, 167, 86, 0.55), transparent);
      z-index: 4; pointer-events: none;
    }
    .tgn-v65-panel.gold-accent {
      border-color: var(--tgn-panel-border);
      background:
        radial-gradient(ellipse 55% 48% at 0% 0%, rgba(207, 167, 86, 0.14), transparent 56%),
        linear-gradient(166deg, rgba(11, 49, 35, 0.92) 0%, rgba(5, 25, 18, 0.97) 100%);
    }
    .tgn-v65-panel.rank-rich {
      background:
        radial-gradient(ellipse 80% 70% at 96% 96%, rgba(26, 134, 94, 0.34) 0%, transparent 72%),
        radial-gradient(ellipse 50% 45% at 0% 0%, rgba(207, 167, 86, 0.12), transparent 55%),
        linear-gradient(166deg, rgba(11, 49, 35, 0.92) 0%, rgba(5, 25, 18, 0.97) 100%);
    }

    .tgn-v65-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.5rem; flex-wrap: nowrap; margin-bottom: 0.88rem; min-width: 0;
    }
    .tgn-v65-head-right { display: inline-flex; align-items: center; gap: 0.45rem; flex-shrink: 0; }
    .tgn-v65-panel-title {
      display: inline-flex; align-items: center; gap: 0.5rem;
      font-size: 1.02rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: var(--tgn-gold-bright) !important; margin: 0 !important;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
    }
    .tgn-v65-panel-title .ico { color: var(--tgn-gold-mid); display: inline-flex; flex-shrink: 0; }
    .tgn-v65-panel-title .ico.gold { color: var(--tgn-gold-bright); filter: drop-shadow(0 0 8px rgba(207, 167, 86, 0.45)); }
    .tgn-v65-panel-title small { font-size: 0.78rem; font-weight: 400; color: var(--tgn-sage-muted); }

    .tgn-v65-pill-btn {
      background: rgba(207, 167, 86, 0.08); border: 1px solid rgba(207, 167, 86, 0.36);
      color: var(--tgn-champagne); border-radius: 999px; padding: 0.32rem 0.82rem;
      font-size: 0.72rem; font-weight: 600; cursor: pointer; flex-shrink: 0;
      display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s, box-shadow 0.18s;
    }
    .tgn-v65-pill-btn:hover { background: var(--tgn-gold-bright); color: #062117; border-color: var(--tgn-gold-bright); box-shadow: 0 0 18px rgba(207, 167, 86, 0.38); }
    .tgn-v65-pill-btn.gold {
      background: rgba(207, 167, 86, 0.18); border-color: rgba(244, 217, 146, 0.55); color: var(--tgn-gold-bright);
    }
    .tgn-v65-pill-btn.gold:hover {
      background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; border-color: #f4db99;
      box-shadow: 0 0 20px rgba(207, 167, 86, 0.45);
    }

    .tgn-v65-switch {
      display: inline-flex; background: rgba(4, 21, 14, 0.72);
      border: 1px solid rgba(207, 167, 86, 0.28); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v65-sw-btn {
      background: transparent; border: none; color: var(--tgn-sage-muted); font-size: 0.7rem;
      font-weight: 700; padding: 0.26rem 0.78rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v65-sw-btn.active {
      background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; font-weight: 800;
    }

    /* =====================================================================
       4. KARTY GIEŁDY C2C I SKLEPU — CIEMNA STREFA STUDYJNA + ZŁOTA TYPOGRAFIA
       ===================================================================== */
    .tgn-v65-track-wrap { position: relative; display: flex; align-items: stretch; flex: 1; }
    .tgn-v65-track {
      display: flex; gap: 0.85rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 3px 2px 5px;
    }
    .tgn-v65-track::-webkit-scrollbar { display: none; }

    .tgn-v65-card {
      flex: 0 0 calc((100% - 2.55rem) / 4);
      min-width: 175px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, #0c3c2a 0%, #051d14 100%);
      border: 1px solid rgba(207, 167, 86, 0.26);
      border-radius: 15px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.5);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v65-card:hover {
      transform: translateY(-4px);
      border-color: rgba(244, 217, 146, 0.75);
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.62), 0 0 24px rgba(207, 167, 86, 0.24);
    }

    /* Ciemny, oliwkowo-szmaragdowy reflektor studyjny — ZERO białego prostokąta! */
    .tgn-v65-img-stage {
      width: 100%; height: clamp(134px, 14vh, 158px);
      background:
        radial-gradient(ellipse 68% 64% at 50% 44%, #959882 0%, #526254 56%, #132c21 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(207, 167, 86, 0.28);
      box-shadow: inset 0 0 34px rgba(3, 18, 12, 0.72);
    }
    .tgn-v65-img-stage::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(4, 21, 14, 0.24) 0%, transparent 32%, rgba(5, 26, 18, 0.45) 100%);
      pointer-events: none;
    }
    .tgn-v65-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 11px;
      mix-blend-mode: multiply; filter: contrast(1.12); transition: transform 0.3s ease;
    }
    .tgn-v65-card:hover .tgn-v65-img-stage img { transform: scale(1.07); }

    .tgn-v65-badge {
      position: absolute; top: 8px; left: 8px; z-index: 2;
      background: rgba(5, 26, 18, 0.92); color: var(--tgn-gold-bright);
      border: 1px solid rgba(207, 167, 86, 0.5);
      font-size: 0.6rem; font-weight: 700; padding: 2px 8px; border-radius: 6px;
      backdrop-filter: blur(6px);
    }
    .tgn-v65-badge.gold {
      background: linear-gradient(135deg, #f4db99, #cfa756);
      color: #062117; border: none; font-weight: 800;
    }
    .tgn-v65-unpin {
      position: absolute; top: 8px; right: 8px; z-index: 2;
      background: rgba(185, 28, 28, 0.92); color: #f4db99; border: none;
      border-radius: 6px; padding: 2px 6px; font-size: 0.56rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v65-card-body { padding: 0.76rem 0.84rem 0.82rem; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .tgn-v65-card-kicker {
      font-size: 0.59rem; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase;
      color: var(--tgn-sage-muted); margin-bottom: 0.22rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    /* Nazwa produktu w ciepłym szampańskim złocie zamiast bieli */
    .tgn-v65-card-title {
      font-size: 0.83rem; font-weight: 600; color: var(--tgn-champagne); line-height: 1.32;
      margin-bottom: 0.52rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2.55em;
    }
    .tgn-v65-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.4rem;
      padding-top: 0.54rem; border-top: 1px solid rgba(207, 167, 86, 0.16); margin-top: auto;
    }
    .tgn-v65-price {
      display: flex; flex-direction: column; align-items: flex-start; gap: 1px; line-height: 1.12; min-width: 0;
    }
    .tgn-v65-price strong { font-size: 1rem; font-weight: 800; color: var(--tgn-gold-bright); letter-spacing: -0.2px; white-space: nowrap; }
    .tgn-v65-price span { font-size: 0.65rem; color: var(--tgn-sage-dim); text-decoration: line-through; white-space: nowrap; }

    .tgn-v65-circle-act {
      width: 33px; height: 33px; border-radius: 50%;
      background: rgba(207, 167, 86, 0.14); border: 1px solid rgba(244, 217, 146, 0.52);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.32); transition: 0.18s;
    }
    .tgn-v65-circle-act:hover {
      background: linear-gradient(135deg, #f4db99, #cfa756); border-color: #f4db99;
      color: #062117; transform: scale(1.08);
    }

    .tgn-v65-next-btn {
      position: absolute; right: -6px; top: 50%; transform: translateY(-50%);
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(6, 30, 21, 0.95); border: 1px solid rgba(244, 217, 146, 0.65);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 0 18px rgba(0, 0, 0, 0.58), 0 0 14px rgba(207, 167, 86, 0.28);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v65-next-btn:hover { background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; transform: translateY(-50%) scale(1.06); }

    /* =====================================================================
       5. KALENDARZ 2027
       ===================================================================== */
    .tgn-v65-cal-card {
      position: relative;
      border: 1px solid rgba(207, 167, 86, 0.25); border-top-color: rgba(244, 217, 146, 0.34);
      border-radius: 18px; padding: 1.15rem 1.28rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(20, 118, 82, 0.16);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.88rem;
      overflow: hidden; box-sizing: border-box; background: #07281c;
    }
    .tgn-v65-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.08) saturate(1.04) brightness(0.84); z-index: 0;
    }
    .tgn-v65-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(207, 167, 86, 0.16), transparent 52%),
        linear-gradient(110deg, rgba(5, 27, 19, 0.96) 0%, rgba(8, 41, 29, 0.87) 52%, rgba(8, 41, 29, 0.42) 100%);
    }
    .tgn-v65-cal-card > *:not(.tgn-v65-cal-bg):not(.tgn-v65-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v65-cal-body { display: flex; align-items: flex-start; gap: 0.92rem; }
    .tgn-v65-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: linear-gradient(180deg, rgba(8, 41, 29, 0.95), rgba(4, 21, 14, 0.97));
      border: 1px solid rgba(207, 167, 86, 0.48);
      padding: 0.54rem 0.28rem; text-align: center;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.42), 0 0 16px rgba(207, 167, 86, 0.14);
    }
    .tgn-v65-date-dow { font-size: 0.58rem; font-weight: 700; letter-spacing: 0.8px; color: var(--tgn-sage-muted); }
    .tgn-v65-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.7rem; font-weight: 700; color: var(--tgn-gold-bright); line-height: 1.05; margin: 2px 0; }
    .tgn-v65-date-mon { font-size: 0.65rem; font-weight: 800; color: var(--tgn-gold-mid); }

    .tgn-v65-cal-info { flex: 1; min-width: 0; }
    .tgn-v65-cal-title { font-size: 1rem; font-weight: 700; color: var(--tgn-champagne); line-height: 1.28; margin: 0 0 0.34rem 0; }
    .tgn-v65-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.74rem; color: var(--tgn-champagne-soft); margin-bottom: 0.88rem; line-height: 1.35; }
    .tgn-v65-cal-loc svg { color: var(--tgn-gold-bright); flex-shrink: 0; margin-top: 2px; }
    .tgn-v65-cal-btn {
      background: linear-gradient(135deg, #f4db99, #cfa756);
      color: #062117; border: none; border-radius: 999px;
      padding: 0.52rem 1.15rem; font-size: 0.75rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 0 18px rgba(207, 167, 86, 0.35), 0 8px 18px rgba(0, 0, 0, 0.35);
      transition: 0.18s;
    }
    .tgn-v65-cal-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }

    .tgn-v65-cal-next {
      background: rgba(4, 21, 14, 0.68); backdrop-filter: blur(10px);
      border: 1px solid rgba(207, 167, 86, 0.28); border-radius: 12px; padding: 0.66rem 0.82rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v65-cal-next:hover { border-color: var(--tgn-gold-bright); background: rgba(12, 61, 43, 0.74); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v65-rank-list { display: flex; flex-direction: column; margin-bottom: 0.85rem; }
    .tgn-v65-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      padding: 0.68rem 0.36rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v65-rank-row:first-child { border-top: none; }
    .tgn-v65-rank-row.me {
      margin-top: 0.34rem; padding: 0.62rem 0.72rem; border-top: none; border-radius: 11px;
      background: rgba(207, 167, 86, 0.13); border: 1px solid rgba(207, 167, 86, 0.4);
    }
    .tgn-v65-rank-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .tgn-v65-rank-num { font-size: 0.84rem; font-weight: 700; color: var(--tgn-sage-muted); width: 20px; text-align: center; }
    .tgn-v65-rank-name { font-size: 0.86rem; font-weight: 600; color: var(--tgn-champagne); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-rank-pts { font-size: 0.8rem; font-weight: 700; color: var(--tgn-gold-bright); white-space: nowrap; }
    .tgn-v65-rank-cta {
      width: 100%; background: rgba(207, 167, 86, 0.12); border: 1px solid rgba(244, 217, 146, 0.42);
      color: var(--tgn-gold-bright); border-radius: 999px; padding: 0.56rem; font-size: 0.77rem; font-weight: 700;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v65-rank-cta:hover { background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; border-color: #f4db99; }

    /* 7. FORUM GOLFOWE */
    .tgn-v65-ftabs { display: flex; align-items: center; gap: 0.42rem; overflow-x: auto; scrollbar-width: none; margin-bottom: 0.55rem; }
    .tgn-v65-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v65-ftab {
      background: transparent; border: 1px solid transparent; color: var(--tgn-sage-muted);
      border-radius: 999px; padding: 0.3rem 0.86rem; font-size: 0.73rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: 0.18s;
    }
    .tgn-v65-ftab:hover { color: var(--tgn-champagne); background: rgba(207, 167, 86, 0.1); }
    .tgn-v65-ftab.active {
      background: linear-gradient(135deg, #f4db99, #cfa756);
      color: #062117; font-weight: 800; box-shadow: 0 0 14px rgba(207, 167, 86, 0.35);
    }

    .tgn-v65-flist { display: flex; flex-direction: column; }
    .tgn-v65-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.8rem; padding: 0.58rem 0.46rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v65-frow:first-child { border-top: none; }
    .tgn-v65-frow:hover { background: rgba(207, 167, 86, 0.08); }
    .tgn-v65-frow-left { display: flex; align-items: center; gap: 0.78rem; min-width: 0; flex: 1; }
    .tgn-v65-fthumb { width: 56px; height: 36px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(207, 167, 86, 0.3); }
    .tgn-v65-fbody { min-width: 0; flex: 1; }
    .tgn-v65-ftitle { font-size: 0.85rem; font-weight: 600; color: var(--tgn-champagne); line-height: 1.28; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-fmeta { font-size: 0.68rem; color: var(--tgn-sage-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-fmeta strong { color: var(--tgn-gold-mid); font-weight: 600; }
    .tgn-v65-frow-right { display: flex; align-items: center; gap: 0.85rem; flex-shrink: 0; }
    .tgn-v65-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.71rem; color: var(--tgn-sage-muted); font-weight: 500; }
    .tgn-v65-fbadge { font-size: 0.64rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 64px; text-align: center; }
    .tgn-v65-fbadge.hot { background: linear-gradient(135deg, #c9682a, #964112); color: var(--tgn-gold-bright); }
    .tgn-v65-fbadge.new { background: #12563e; color: var(--tgn-gold-bright); border: 1px solid rgba(207, 167, 86, 0.48); }
    .tgn-v65-fbadge.std { background: rgba(207, 167, 86, 0.14); color: var(--tgn-champagne-soft); }

    /* =====================================================================
       8. ZWARTE DOLNE BLOKI (TRADE-IN CPO + MODRY LAS) + PASEK GWARANCJI
       ===================================================================== */
    .tgn-v65-bottom-duo {
      display: grid;
      grid-template-columns: 1.22fr 1fr;
      gap: clamp(0.85rem, 1.3vh, 1.15rem);
      position: relative;
      z-index: 3;
      flex: 0 0 auto;
    }

    .tgn-v65-feature-card {
      position: relative;
      border-radius: 16px;
      padding: 0.88rem 1.12rem;
      overflow: hidden;
      border: 1px solid rgba(207, 167, 86, 0.28);
      border-top-color: rgba(244, 217, 146, 0.42);
      background:
        radial-gradient(ellipse 65% 70% at 95% 15%, rgba(207, 167, 86, 0.18), transparent 62%),
        radial-gradient(ellipse 60% 60% at 10% 95%, rgba(20, 118, 82, 0.34), transparent 65%),
        linear-gradient(160deg, rgba(11, 54, 38, 0.94) 0%, rgba(5, 24, 17, 0.98) 100%);
      box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.7), 0 0 22px rgba(207, 167, 86, 0.1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.56rem;
      min-width: 0;
    }

    .tgn-v65-feat-kicker {
      display: inline-flex; align-items: center; gap: 5px;
      font-size: 0.6rem; font-weight: 800; letter-spacing: 1.7px;
      text-transform: uppercase; color: var(--tgn-gold-mid);
      margin-bottom: 0.16rem;
    }
    .tgn-v65-feat-h3 {
      font-family: var(--tgn-font-display) !important;
      font-size: 1.2rem; font-weight: 700; color: var(--tgn-gold-bright); line-height: 1.14;
      margin: 0 0 0.22rem 0;
    }
    .tgn-v65-feat-p {
      font-size: 0.72rem; color: var(--tgn-champagne-soft); line-height: 1.36; margin: 0;
    }

    .tgn-v65-steps {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.45rem;
    }
    .tgn-v65-step-box {
      background: rgba(4, 21, 14, 0.62);
      border: 1px solid rgba(207, 167, 86, 0.24);
      border-radius: 9px;
      padding: 0.44rem 0.56rem;
    }
    .tgn-v65-step-box strong {
      display: block; font-size: 0.69rem; color: var(--tgn-gold-bright);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v65-step-box span {
      display: block; font-size: 0.6rem; color: var(--tgn-sage-muted); line-height: 1.22;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      margin-top: 1px;
    }

    .tgn-v65-course-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center 45%;
      filter: contrast(1.08) saturate(1.06) brightness(0.82); z-index: 0;
    }
    .tgn-v65-course-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(108deg, rgba(4, 22, 15, 0.95) 0%, rgba(6, 30, 21, 0.84) 56%, rgba(6, 30, 21, 0.38) 100%);
    }
    .tgn-v65-feature-card > *:not(.tgn-v65-course-bg):not(.tgn-v65-course-overlay) {
      position: relative; z-index: 2;
    }
    .tgn-v65-course-pills { display: flex; flex-wrap: wrap; gap: 0.38rem; }
    .tgn-v65-course-pill {
      background: rgba(4, 21, 14, 0.76); backdrop-filter: blur(8px);
      border: 1px solid rgba(207, 167, 86, 0.36);
      color: var(--tgn-champagne); font-size: 0.63rem; font-weight: 700;
      padding: 0.22rem 0.6rem; border-radius: 999px;
    }

    .tgn-v65-guarantees {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: clamp(0.6rem, 1vw, 0.85rem);
      position: relative;
      z-index: 3;
      flex: 0 0 auto;
    }
    .tgn-v65-guar-item {
      background: linear-gradient(160deg, rgba(10, 46, 33, 0.86), rgba(5, 24, 17, 0.96));
      border: 1px solid rgba(207, 167, 86, 0.24);
      border-radius: 13px;
      padding: 0.64rem 0.82rem;
      display: flex;
      align-items: center;
      gap: 0.62rem;
      min-width: 0;
    }
    .tgn-v65-guar-ico {
      width: 32px; height: 32px; border-radius: 9px;
      background: rgba(207, 167, 86, 0.14); border: 1px solid rgba(207, 167, 86, 0.42);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v65-guar-ico svg { width: 15px; height: 15px; }
    .tgn-v65-guar-txt { min-width: 0; }
    .tgn-v65-guar-txt strong { display: block; font-size: 0.74rem; color: var(--tgn-champagne); margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v65-guar-txt span { display: block; font-size: 0.62rem; color: var(--tgn-sage-muted); line-height: 1.22; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* 9. MODAL WYRÓŻNIANIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(2, 14, 10, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #07281c; border: 1px solid rgba(207, 167, 86, 0.48);
      border-radius: 18px; padding: 1.25rem 1.35rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9), 0 0 32px rgba(207, 167, 86, 0.18);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(4, 21, 14, 0.65); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: var(--tgn-sage-muted); padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.8rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: var(--tgn-sage-muted); text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(207, 167, 86, 0.08); border: 1px solid rgba(207, 167, 86, 0.26); border-radius: 8px; padding: 0.46rem 0.6rem; color: var(--tgn-champagne); font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #07281c; color: var(--tgn-champagne); }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(207, 167, 86, 0.07); border: 1px solid rgba(207, 167, 86, 0.18); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 10. PŁYWAJĄCY DYMEK AI & CZAT */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 12px !important; left: 12px !important;
      background: linear-gradient(135deg, #0c3d2b, #051e14) !important; color: var(--tgn-champagne) !important;
      border: 1px solid rgba(207, 167, 86, 0.52) !important; border-radius: 999px !important;
      padding: 0.46rem 0.9rem !important; font-size: 0.73rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 6px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 0 18px rgba(207, 167, 86, 0.22), 0 8px 22px rgba(0, 0, 0, 0.55) !important;
      transition: transform 0.18s, box-shadow 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-bright) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tgn-gold-bright); box-shadow: 0 0 8px rgba(244, 217, 146, 0.9); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 60px !important; left: 12px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #07281c; border: 1px solid rgba(207, 167, 86, 0.45);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.88);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(4, 21, 14, 0.65); border-bottom: 1px solid rgba(207, 167, 86, 0.16); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(207, 167, 86, 0.08); border: 1px solid rgba(207, 167, 86, 0.18); color: var(--tgn-sage-muted); border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(135deg, #f4db99, #cfa756); color: #062117; border-color: var(--tgn-gold-bright); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: var(--tgn-champagne); color: #062117; border-color: var(--tgn-champagne); font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.4; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(207, 167, 86, 0.1); border-left: 3px solid var(--tgn-gold-bright); color: var(--tgn-champagne); align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(148, 172, 158, 0.1); border-left: 3px solid var(--tgn-sage-muted); color: var(--tgn-champagne); align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(207, 167, 86, 0.22); border-right: 3px solid var(--tgn-gold-bright); color: var(--tgn-gold-bright); align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(4, 21, 14, 0.65); border-top: 1px solid rgba(207, 167, 86, 0.16); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(207, 167, 86, 0.09); border: 1px solid rgba(207, 167, 86, 0.25); border-radius: 8px; padding: 0.44rem 0.6rem; color: var(--tgn-champagne); font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* KOMPAKTOWY DESKTOP (861px – 1240px — 3 szerokie karty na rząd) */
    @media (max-width: 1240px) and (min-width: 861px) {
      #appContainer:has(.tgn-v65-wrap) { padding: 0 0.85rem 1.4rem !important; }
      .tgn-v65-wrap { gap: 0.86rem; padding: 0 0 2.4rem !important; }
      .tgn-v65-hero { min-height: 305px; padding: 1.65rem 0.85rem 3.7rem; }
      .tgn-v65-dock { margin-top: -2.75rem; gap: 0.6rem; }
      .tgn-v65-dock-card { padding: 0.7rem 0.76rem; }
      .tgn-v65-dock-ico { width: 33px; height: 33px; }
      .tgn-v65-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v65-dock-txt strong { font-size: 0.79rem; }
      .tgn-v65-dock-txt span { font-size: 0.62rem; }

      .tgn-v65-bento { grid-template-columns: minmax(0, 2.02fr) minmax(0, 1fr); gap: 0.86rem; }
      .tgn-v65-panel, .tgn-v65-cal-card { padding: 1.05rem 1.12rem; }
      .tgn-v65-panel-title { font-size: 0.96rem !important; }
      .tgn-v65-panel-title small { font-size: 0.74rem; }

      .tgn-v65-track { gap: 0.78rem; }
      .tgn-v65-card {
        flex: 0 0 calc((100% - 1.56rem) / 3);
        min-width: 170px;
      }
      .tgn-v65-img-stage { height: 142px; }
      .tgn-v65-card-body { padding: 0.72rem 0.78rem 0.76rem; }
      .tgn-v65-card-title { font-size: 0.82rem; }
      .tgn-v65-price strong { font-size: 0.98rem; }

      .tgn-v65-frow { padding: 0.56rem 0.4rem; }
      .tgn-v65-fthumb { width: 54px; height: 34px; }

      .tgn-v65-bottom-duo { gap: 0.86rem; }
      .tgn-v65-feature-card { padding: 0.82rem 1rem; gap: 0.5rem; }
      .tgn-v65-feat-h3 { font-size: 1.14rem; margin-bottom: 0.16rem; }
      .tgn-v65-feat-p { font-size: 0.7rem; line-height: 1.32; }
      .tgn-v65-step-box { padding: 0.4rem 0.5rem; }
      .tgn-v65-step-box strong { font-size: 0.67rem; }
      .tgn-v65-step-box span { font-size: 0.59rem; }

      .tgn-v65-guarantees { gap: 0.62rem; }
      .tgn-v65-guar-item { padding: 0.6rem 0.74rem; gap: 0.54rem; }
      .tgn-v65-guar-ico { width: 30px; height: 30px; }
      .tgn-v65-guar-txt strong { font-size: 0.72rem; }
      .tgn-v65-guar-txt span { font-size: 0.6rem; }
    }

    @media (max-width: 860px) {
      .tgn-v65-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v65-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.68rem; flex-wrap: wrap;
      }
      .tgn-v65-desk-only { display: none !important; }
      .tgn-v65-mob-hidden { display: none !important; }
      .tgn-v65-rank-row.me { display: none; }
      .tgn-v65-card { flex: 0 0 47%; min-width: 158px; }
      .tgn-v65-bottom-duo { grid-template-columns: 1fr; }
      .tgn-v65-guarantees { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v65-wrap) { padding: 0.45rem 0.65rem 2rem !important; }
      .tgn-v65-wrap { gap: 0.78rem; padding: 0 0 4.4rem !important; }
      .tgn-v65-bento { gap: 0.78rem; }

      .tgn-v65-hero {
        min-height: 176px; padding: 1.12rem 1.08rem 1.18rem;
        border-radius: 16px; border: 1px solid rgba(207, 167, 86, 0.28);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .tgn-v65-eyebrow { font-size: 0.58rem; letter-spacing: 2px; margin-bottom: 0.28rem; }
      .tgn-v65-eyebrow::before { width: 14px; }
      .tgn-v65-hero-h1 { font-size: 1.62rem; margin-bottom: 0.85rem; }
      .tgn-v65-hero-actions { gap: 0.58rem; margin-bottom: 0.72rem; }
      .tgn-v65-cta-gold { padding: 0.52rem 1.08rem; font-size: 0.74rem; gap: 6px; }
      .tgn-v65-members { padding: 0.2rem 0.62rem 0.2rem 0.24rem; }
      .tgn-v65-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v65-members span { font-size: 0.64rem; }
      .tgn-v65-trust-row { gap: 0.55rem; padding-top: 0.52rem; }
      .tgn-v65-trust-item { font-size: 0.61rem; }
      .tgn-v65-script-quote { display: none; }

      .tgn-v65-dock { grid-template-columns: repeat(5, 1fr); gap: 0.38rem; margin-top: 0; }
      .tgn-v65-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.54rem 0.2rem; border-radius: 12px; gap: 0.26rem;
      }
      .tgn-v65-dock-left { flex-direction: column; gap: 0.26rem; align-items: center; width: 100%; }
      .tgn-v65-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v65-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v65-dock-txt { width: 100%; }
      .tgn-v65-dock-txt strong { font-size: 0.63rem; }
      .tgn-v65-dock-txt span, .tgn-v65-dock-chev { display: none; }

      .tgn-v65-panel, .tgn-v65-cal-card, .tgn-v65-feature-card { padding: 0.9rem; border-radius: 15px; }
      .tgn-v65-panel-head { margin-bottom: 0.6rem; }
      .tgn-v65-panel-title { font-size: 0.9rem !important; }
      .tgn-v65-panel-title small { display: none; }
      .tgn-v65-pill-btn { padding: 0.26rem 0.68rem; font-size: 0.65rem; }

      .tgn-v65-track { gap: 0.58rem; }
      .tgn-v65-card { flex: 0 0 47.5%; min-width: 154px; border-radius: 13px; }
      .tgn-v65-img-stage { height: 112px; }
      .tgn-v65-card-body { padding: 0.62rem 0.64rem 0.68rem; }
      .tgn-v65-card-kicker { font-size: 0.54rem; }
      .tgn-v65-card-title { font-size: 0.76rem; }
      .tgn-v65-price strong { font-size: 0.88rem; }
      .tgn-v65-circle-act { width: 28px; height: 28px; }
      .tgn-v65-next-btn { display: none; }

      .tgn-v65-ftabs { margin-bottom: 0.45rem; gap: 0.26rem; }
      .tgn-v65-ftab { padding: 0.24rem 0.62rem; font-size: 0.64rem; }
      .tgn-v65-fthumb { display: none; }
      .tgn-v65-frow { padding: 0.52rem 0.15rem; gap: 0.45rem; }
      .tgn-v65-ftitle { font-size: 0.76rem; }
      .tgn-v65-fmeta { font-size: 0.6rem; }
      .tgn-v65-fstat.views { display: none; }
      .tgn-v65-fbadge { min-width: auto; font-size: 0.58rem; padding: 2px 7px; }

      .tgn-v65-date-box { width: 56px; min-width: 56px; padding: 0.38rem 0.2rem; }
      .tgn-v65-date-num { font-size: 1.32rem; }
      .tgn-v65-cal-title { font-size: 0.86rem; }
      .tgn-v65-cal-loc { font-size: 0.67rem; margin-bottom: 0.55rem; }
      .tgn-v65-cal-btn { padding: 0.4rem 0.88rem; font-size: 0.68rem; }
      .tgn-v65-cal-next { display: none; }

      .tgn-v65-feat-h3 { font-size: 1.08rem; }
      .tgn-v65-feat-p { font-size: 0.69rem; }
      .tgn-v65-steps { grid-template-columns: 1fr; gap: 0.38rem; }
      .tgn-v65-guarantees { grid-template-columns: 1fr 1fr; gap: 0.5rem; }
      .tgn-v65-guar-item { padding: 0.6rem; gap: 0.48rem; }
      .tgn-v65-guar-ico { width: 28px; height: 28px; }
      .tgn-v65-guar-txt strong { font-size: 0.68rem; }
      .tgn-v65-guar-txt span { font-size: 0.57rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 10px !important; left: 10px !important; padding: 0.44rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 54px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v65Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v65StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v65GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v65GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v65Icons = {
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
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
  chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  truck: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
  bolt: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  award: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`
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
      ? `<p style="font-size:0.76rem; color:var(--tgn-sage-muted); text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.78rem; color:var(--tgn-champagne); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v65Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:var(--tgn-sage-muted);">${_v65Esc(c.loft)} • Stan: ${_v65Esc(c.cond)} • ${_v65Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v65-pill-btn gold" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-gold-bright); font-size:0.92rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:var(--tgn-sage-muted);">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
          </div>
          <button type="button" style="background:rgba(207,167,86,0.14); border:none; color:var(--tgn-champagne); width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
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
              <input type="text" id="promAdCity" value="${_v65Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v65-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v65Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v65Esc(m.sender)}:</strong> ${_v65Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v65Esc(m.sender)}:</strong> ${_v65Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.82rem; color:var(--tgn-gold-bright);">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
        </div>
        <button type="button" style="background:rgba(207,167,86,0.14); border:none; color:var(--tgn-champagne); width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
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
        <button type="button" style="background:${isAi ? '#cfa756' : '#e5ce96'}; color:#062117;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v65.0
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
      { tab: 'sklep', icon: _v65Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v65Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v65Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v65Icons.flag, title: 'Pola', sub: 'Atlas pól w Polsce' },
      { tab: 'profile', icon: _v65Icons.bag, title: 'Moja Torba 3D', sub: 'Sprawdź swój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v65-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v65-dock-left">
          <span class="tgn-v65-dock-ico">${item.icon}</span>
          <div class="tgn-v65-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v65-dock-chev">${_v65Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v65GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v65GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v65-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v65-img-stage">
            <img src="${_v65Esc(imgUrl)}" alt="${_v65Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v65Esc(fallbackUrl)}';">
            <span class="tgn-v65-badge gold">${_v65Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v65-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v65-card-body">
            <div>
              <div class="tgn-v65-card-kicker">${_v65Esc(ad.city)} • ${_v65Esc(ad.seller)}</div>
              <div class="tgn-v65-card-title">${_v65Esc(ad.title)}</div>
            </div>
            <div class="tgn-v65-card-foot">
              <div class="tgn-v65-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v65-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v65Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v65GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v65GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v65-card" onclick="${openFn}">
          <div class="tgn-v65-img-stage">
            <img src="${_v65Esc(imgUrl)}" alt="${_v65Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v65Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v65-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v65-badge gold">CPO</span>` : '')}
          </div>
          <div class="tgn-v65-card-body">
            <div>
              <div class="tgn-v65-card-kicker">${_v65Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v65Esc(prod.loft) : ''}</div>
              <div class="tgn-v65-card-title">${_v65Esc(prod.name)}</div>
            </div>
            <div class="tgn-v65-card-foot">
              <div class="tgn-v65-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v65-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v65Icons.cartSm}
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
      const cleanCat = _v65StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v65-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v65-fbadge new">Nowy</span>`
          : `<span class="tgn-v65-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v65-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v65-frow-left">
            <img class="tgn-v65-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v65-fbody">
              <div class="tgn-v65-ftitle">${_v65Esc(post.title)}</div>
              <div class="tgn-v65-fmeta">
                <strong>${_v65Esc(cleanCat)}</strong> • ${_v65Esc(post.date || 'Dzisiaj')} • przez ${_v65Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v65-frow-right">
            <span class="tgn-v65-fstat">${_v65Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v65-fstat views">${_v65Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v65StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v65StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#f4d992' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#c9c0aa' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#c78c57' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v65-rank-row">
        <div class="tgn-v65-rank-left">
          <span class="tgn-v65-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v65Icons.crown}</span>
          <span class="tgn-v65-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v65-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v65-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v65-rank-left">
          <span class="tgn-v65-rank-num" style="color:var(--tgn-gold-bright);">#14</span>
          <span class="tgn-v65-rank-name">${_v65Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v65-rank-pts" style="color:var(--tgn-gold-bright);">HCP ${_v65Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <!-- Głębokie butelkowe tło ze złotą poświatą -->
      <div class="tgn-v65-bg-fx" aria-hidden="true">
        <div class="tgn-v65-orb orb-1"></div>
        <div class="tgn-v65-orb orb-2"></div>
        <div class="tgn-v65-orb orb-3"></div>
        <svg class="tgn-v65-bg-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="tgnGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#cfa756" stop-opacity="0"/>
              <stop offset="38%" stop-color="#e6cf98" stop-opacity="0.3"/>
              <stop offset="72%" stop-color="#cfa756" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#cfa756" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M-80,230 C260,360 540,120 940,260 C1180,345 1320,245 1520,170" fill="none" stroke="url(#tgnGoldWave)" stroke-width="1.4"/>
          <path d="M-60,640 C300,510 680,770 1080,595 C1280,505 1400,565 1520,515" fill="none" stroke="url(#tgnGoldWave)" stroke-width="1.2"/>
        </svg>
      </div>

      <div class="tgn-v65-wrap">

        <!-- 1. KINOWY HERO FLAGOWY -->
        <section class="tgn-v65-hero">
          <img
            class="tgn-v65-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v65-hero-light"></div>
          <div class="tgn-v65-hero-vignette"></div>

          <div class="tgn-v65-hero-inner">
            <div class="tgn-v65-hero-content">
              <span class="tgn-v65-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v65-hero-h1">Pasja. Sprzęt. Społeczność.</h1>

              <div class="tgn-v65-hero-actions">
                <button type="button" class="tgn-v65-cta-gold" onclick="${heroCtaAction}">
                  ${heroCtaLabel} ${_v65Icons.arrow}
                </button>
                <div class="tgn-v65-members">
                  <div class="tgn-v65-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>

              <div class="tgn-v65-trust-row">
                <span class="tgn-v65-trust-item"><strong>Trade-In</strong> wycena online</span>
                <span class="tgn-v65-trust-dot"></span>
                <span class="tgn-v65-trust-item"><strong>CPO</strong> 12 mies. gwarancji</span>
                <span class="tgn-v65-trust-dot"></span>
                <span class="tgn-v65-trust-item"><strong>Weryfikacja</strong> PGA Pro</span>
              </div>
            </div>

            <div class="tgn-v65-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. LEWITUJĄCY PASEK 5 MODUŁÓW -->
        <section class="tgn-v65-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v65-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v65-panel gold-accent tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v65-mob-hidden'}">
            <div>
              <div class="tgn-v65-panel-head">
                <h2 class="tgn-v65-panel-title">
                  <span class="ico gold">${_v65Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v65-head-right">
                  <button type="button" class="tgn-v65-pill-btn gold tgn-v65-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
                  <button type="button" class="tgn-v65-pill-btn" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v65Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v65-mob-subbar">
                <div class="tgn-v65-switch">
                  <button type="button" class="tgn-v65-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v65-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v65-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v65-track-wrap">
              <div class="tgn-v65-track" id="tgnV65C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v65-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV65C2cTrack')">
                ${_v65Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 -->
          <section class="tgn-v65-cal-card tgn-area-calendar">
            <img class="tgn-v65-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v65-cal-overlay"></div>

            <div>
              <div class="tgn-v65-panel-head" style="margin-bottom:0.75rem;">
                <h2 class="tgn-v65-panel-title">
                  <span class="ico gold">${_v65Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v65-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v65Icons.arrow}
                </button>
              </div>

              <div class="tgn-v65-cal-body">
                <div class="tgn-v65-date-box">
                  <div class="tgn-v65-date-dow">SOB</div>
                  <div class="tgn-v65-date-num">${_v65Esc(evDayNum)}</div>
                  <div class="tgn-v65-date-mon">${_v65Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v65-cal-info">
                  <h3 class="tgn-v65-cal-title">${_v65Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v65-cal-loc">
                    ${_v65Icons.pin}
                    <span>${_v65Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v65-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v65Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v65-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:700; text-transform:uppercase; letter-spacing:0.7px; color:var(--tgn-gold-mid);">Następny turniej</span>
                <strong style="display:block; font-size:0.78rem; color:var(--tgn-champagne); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v65Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.65rem; color:var(--tgn-sage-muted);">${_v65Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-gold-bright); flex-shrink:0; display:inline-flex;">${_v65Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v65-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v65-mob-hidden' : ''}">
            <div>
              <div class="tgn-v65-panel-head">
                <h2 class="tgn-v65-panel-title">
                  <span class="ico">${_v65Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v65-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v65Icons.arrow}
                </button>
              </div>

              <div class="tgn-v65-mob-subbar">
                <div class="tgn-v65-switch">
                  <button type="button" class="tgn-v65-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v65-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v65-track-wrap">
              <div class="tgn-v65-track" id="tgnV65ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v65-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV65ShopTrack')">
                ${_v65Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v65-panel rank-rich tgn-area-ranking">
            <div>
              <div class="tgn-v65-panel-head" style="margin-bottom:0.65rem;">
                <h2 class="tgn-v65-panel-title">
                  <span class="ico gold">${_v65Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v65-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v65-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v65Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v65-panel tgn-area-forum">
            <div>
              <div class="tgn-v65-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v65-panel-title">
                  <span class="ico">${_v65Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v65-pill-btn" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v65Icons.arrow}
                </button>
              </div>

              <div class="tgn-v65-ftabs">
                <button type="button" class="tgn-v65-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v65-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v65-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v65-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v65-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>

        <!-- 4. ZWARTE DOLNE BLOKI: TRADE-IN CPO + POLE MIESIĄCA -->
        <section class="tgn-v65-bottom-duo">

          <!-- Program Trade-In & Skup CPO -->
          <div class="tgn-v65-feature-card">
            <div>
              <span class="tgn-v65-feat-kicker">${_v65Icons.bolt} TGN CERTIFIED PRE-OWNED</span>
              <h3 class="tgn-v65-feat-h3">Wymień stare kije na nowy sezon</h3>
              <p class="tgn-v65-feat-p">Wycena online w minutę, odbiór kurierem DPD i przelew 24h lub rabat na nowy sprzęt.</p>
            </div>

            <div class="tgn-v65-steps">
              <div class="tgn-v65-step-box">
                <strong>01 • Wycena 60 s</strong>
                <span>Wybierz kij z torby</span>
              </div>
              <div class="tgn-v65-step-box">
                <strong>02 • Odbiór DPD</strong>
                <span>Etykieta i serwis</span>
              </div>
              <div class="tgn-v65-step-box">
                <strong>03 • Gotówka / rabat</strong>
                <span>Przelew lub voucher</span>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
              <button type="button" class="tgn-v65-cta-gold" style="padding:0.46rem 1.1rem; font-size:0.73rem;" onclick="window.app.switchTab('cpo')">
                Wyceń swój kij (CPO) ${_v65Icons.arrow}
              </button>
              <button type="button" class="tgn-v65-pill-btn" style="padding:0.32rem 0.82rem; font-size:0.7rem;" onclick="window.app.switchTab('profile')">
                Moja Torba 3D
              </button>
            </div>
          </div>

          <!-- Pole Miesiąca — Atlas Pól -->
          <div class="tgn-v65-feature-card">
            <img class="tgn-v65-course-bg" src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1000&q=80" alt="Modry Las Golf Resort">
            <div class="tgn-v65-course-overlay"></div>

            <div>
              <span class="tgn-v65-feat-kicker">${_v65Icons.flag} POLE MIESIĄCA • ATLAS TGN</span>
              <h3 class="tgn-v65-feat-h3">Modry Las Golf Resort</h3>
              <p class="tgn-v65-feat-p">Mistrzowskie pole Gary'ego Playera — sprawdź raport greenów i zarezerwuj Tee Time.</p>
            </div>

            <div class="tgn-v65-course-pills">
              <span class="tgn-v65-course-pill">18 dołków • Par 72</span>
              <span class="tgn-v65-course-pill">Stimp 10.5 ft</span>
              <span class="tgn-v65-course-pill">Choszczno</span>
            </div>

            <div>
              <button type="button" class="tgn-v65-cta-gold" style="padding:0.46rem 1.1rem; font-size:0.73rem;" onclick="window.app.switchTab('pola')">
                Otwórz Atlas Pól ${_v65Icons.arrow}
              </button>
            </div>
          </div>

        </section>

        <!-- 5. PASEK GWARANCJI TGN PRO SHOP -->
        <section class="tgn-v65-guarantees">
          <div class="tgn-v65-guar-item">
            <span class="tgn-v65-guar-ico">${_v65Icons.shield}</span>
            <div class="tgn-v65-guar-txt">
              <strong>12 mies. gwarancji CPO</strong>
              <span>Pełny przegląd serwisowy</span>
            </div>
          </div>
          <div class="tgn-v65-guar-item">
            <span class="tgn-v65-guar-ico">${_v65Icons.award}</span>
            <div class="tgn-v65-guar-txt">
              <strong>Weryfikacja PGA Pro</strong>
              <span>100% oryginalny sprzęt</span>
            </div>
          </div>
          <div class="tgn-v65-guar-item">
            <span class="tgn-v65-guar-ico">${_v65Icons.truck}</span>
            <div class="tgn-v65-guar-txt">
              <strong>Wysyłka 24h Dłużyca</strong>
              <span>Tuby DPD i InPost</span>
            </div>
          </div>
          <div class="tgn-v65-guar-item">
            <span class="tgn-v65-guar-ico">${_v65Icons.trade}</span>
            <div class="tgn-v65-guar-txt">
              <strong>Dopłata w Trade-In</strong>
              <span>Oddaj stary kij w rozliczeniu</span>
            </div>
          </div>
        </section>

      </div>
    `;
  }
};
