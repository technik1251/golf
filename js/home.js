/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v67.1 — REFINED OBSIDIAN & BRUSHED GOLD
   - Zbalansowana skala (lżejszy Hero, kompaktowe odstępy, brak wypchniętego dołu)
   - Złota, jednoliniowa pigułka CTA w Kalendarzu 2027 (spójna z resztą portalu)
   - Jednolita estetyka: matowy obsydian + platyna + szczotkowane złoto (zero gryzącej zieleni)
   - Pełny napis „Moja Torba 3D” bez ucinania + 3 szerokie karty na kompaktowym PC / 4 na szerokim
   ========================================================================= */

(function loadPremiumFontsAndStylesV67() {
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
    'tgnHomeV65Styles', 'tgnHomeV66Styles', 'tgnHomeV67Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV67Styles';
  style.textContent = `
    :root {
      --tgn-obsidian: #090c0b;
      --tgn-surface: #121615;
      --tgn-surface-elev: #171c1a;
      --tgn-surface-hover: #1d2421;
      --tgn-gold-bright: #eed79e;
      --tgn-gold-mid: #caa355;
      --tgn-gold-deep: #9b7730;
      --tgn-text-main: #ebefed;
      --tgn-text-soft: #c4ceca;
      --tgn-text-muted: #8a9590;
      --tgn-text-dim: #64706b;
      --tgn-border: rgba(255, 255, 255, 0.08);
      --tgn-border-strong: rgba(255, 255, 255, 0.14);
      --tgn-border-gold: rgba(202, 163, 85, 0.38);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-140%) skewX(-22deg); }
      45%, 100% { transform: translateX(260%) skewX(-22deg); }
    }

    body:has(.tgn-v67-wrap),
    body:has(.tgn-v67-wrap) button,
    body:has(.tgn-v67-wrap) input,
    body:has(.tgn-v67-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    body:has(.tgn-v67-wrap) {
      background-color: var(--tgn-obsidian) !important;
      color: var(--tgn-text-main) !important;
      background-image:
        radial-gradient(ellipse 75% 40% at 50% 0%, rgba(16, 86, 60, 0.2) 0%, transparent 64%),
        radial-gradient(ellipse 46% 34% at 92% 40%, rgba(202, 163, 85, 0.06) 0%, transparent 60%),
        radial-gradient(ellipse 52% 38% at 8% 88%, rgba(16, 86, 60, 0.12) 0%, transparent 64%) !important;
    }

    /* Górny pasek nawigacji dopasowany 1:1 do obsydianu + złota */
    body:has(.tgn-v67-wrap) #tgnMainHeader.tgn-hdr-3d {
      background: rgba(9, 12, 11, 0.88) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.55) !important;
    }
    body:has(.tgn-v67-wrap) .tgn-hdr-emblem {
      background: linear-gradient(145deg, #1b2220, #0d1110) !important;
      border-color: rgba(202, 163, 85, 0.6) !important;
      box-shadow: 0 0 14px rgba(202, 163, 85, 0.16) !important;
    }
    body:has(.tgn-v67-wrap) .tgn-hdr-brand strong,
    body:has(.tgn-v67-wrap) .tgn-hdr-user-meta strong { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v67-wrap) .tgn-hdr-user-meta span:not(.admin-tag) { color: var(--tgn-gold-bright) !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-brand span { letter-spacing: 2px !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-avatar-ring:not(.is-admin) { border-color: rgba(202, 163, 85, 0.68) !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-online-dot { background: #caa355 !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-search-box {
      background: rgba(255, 255, 255, 0.05) !important;
      border-color: rgba(255, 255, 255, 0.12) !important;
    }
    body:has(.tgn-v67-wrap) .tgn-hdr-search-box input { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-search-box input::placeholder { color: var(--tgn-text-dim) !important; }
    body:has(.tgn-v67-wrap) .tgn-hdr-icon-btn {
      color: var(--tgn-text-soft) !important;
      border-color: rgba(255, 255, 255, 0.11) !important;
      background: rgba(255, 255, 255, 0.04) !important;
    }
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn { color: var(--tgn-text-muted) !important; }
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn svg { color: var(--tgn-text-dim) !important; }
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn:hover,
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active { color: var(--tgn-text-main) !important; }
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-bright) !important;
      filter: drop-shadow(0 0 6px rgba(202, 163, 85, 0.5)) !important;
    }
    body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-bright), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 10px rgba(202, 163, 85, 0.7) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-bright), var(--tgn-gold-mid)) !important;
        color: #0b110f !important;
        border-color: var(--tgn-gold-bright) !important;
      }
      body:has(.tgn-v67-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #0b110f !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v67-wrap) {
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 clamp(0.75rem, 1.5vw, 1.35rem) 1.6rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v67-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 2.2rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      position: relative;
      z-index: 2;
    }

    /* =====================================================================
       1. KINOWY HERO FLAGOWY — WYWAŻONA WYSOKOŚĆ
       ===================================================================== */
    .tgn-v67-hero {
      position: relative;
      overflow: hidden;
      min-height: 345px;
      display: flex;
      align-items: center;
      background: #0a0d0c;
    }
    @media (min-width: 769px) {
      .tgn-v67-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 1.95rem 1.3rem 4.1rem;
      }
    }

    .tgn-v67-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 64% 32%;
      filter: contrast(1.08) saturate(1.04) brightness(0.92); z-index: 0;
    }
    .tgn-v67-hero-light {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 34%, rgba(236, 200, 128, 0.22) 0%, transparent 65%),
        radial-gradient(ellipse 38% 52% at 12% 20%, rgba(16, 86, 60, 0.2) 0%, transparent 66%);
    }
    .tgn-v67-hero-vignette {
      position: absolute; inset: 0; z-index: 2; pointer-events: none;
      background:
        linear-gradient(95deg, rgba(9, 12, 11, 0.96) 0%, rgba(9, 12, 11, 0.8) 38%, rgba(9, 12, 11, 0.14) 68%, rgba(9, 12, 11, 0.45) 100%),
        linear-gradient(180deg, rgba(9, 12, 11, 0.35) 0%, transparent 22%, rgba(9, 12, 11, 0.22) 64%, rgba(9, 12, 11, 1) 100%);
    }

    .tgn-v67-hero-inner {
      position: relative; z-index: 4; width: 100%; max-width: 1420px; margin: 0 auto;
      padding: 0 0.4rem;
      display: flex; align-items: flex-end; justify-content: space-between; gap: 1.2rem;
      box-sizing: border-box;
    }
    .tgn-v67-hero-content { max-width: 650px; min-width: 0; }

    .tgn-v67-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.68rem; font-weight: 700; letter-spacing: 3px;
      text-transform: uppercase; color: var(--tgn-gold-bright); margin-bottom: 0.45rem;
    }
    .tgn-v67-eyebrow::before {
      content: ""; width: 20px; height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-deep), var(--tgn-gold-bright));
    }
    .tgn-v67-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.2rem, 3.6vw, 3.45rem);
      font-weight: 700; line-height: 1.06; letter-spacing: -0.45px;
      color: var(--tgn-text-main);
      margin: 0 0 1.15rem 0; text-transform: none !important;
      text-shadow: 0 6px 26px rgba(0, 0, 0, 0.78);
    }
    .tgn-v67-hero-actions {
      display: flex; align-items: center; flex-wrap: wrap; gap: 0.95rem; margin-bottom: 1.05rem;
    }

    .tgn-v67-cta-gold {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #f2dd9f 0%, #caa254 55%, #a17b2f 100%);
      color: #0b110f; border: 1px solid rgba(242, 221, 159, 0.72);
      border-radius: 999px; padding: 0.72rem 1.55rem;
      font-size: 0.84rem; font-weight: 800; letter-spacing: 0.2px;
      cursor: pointer; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
      box-shadow: 0 0 24px rgba(202, 163, 85, 0.32), 0 10px 22px rgba(0, 0, 0, 0.48), inset 0 1px 1px rgba(255, 245, 215, 0.65);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v67-cta-gold::after {
      content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 248, 224, 0.45), transparent);
      animation: tgnGoldShimmer 5.5s infinite ease-in-out; pointer-events: none;
    }
    .tgn-v67-cta-gold:hover {
      transform: translateY(-2px); filter: brightness(1.06);
      box-shadow: 0 0 34px rgba(238, 215, 158, 0.48), 0 12px 26px rgba(0, 0, 0, 0.58);
    }

    .tgn-v67-members {
      display: inline-flex; align-items: center; gap: 0.55rem;
      background: rgba(18, 22, 21, 0.78); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 0.28rem 0.88rem 0.28rem 0.32rem; border-radius: 999px;
    }
    .tgn-v67-avatars { display: flex; align-items: center; }
    .tgn-v67-avatars img {
      width: 28px; height: 28px; border-radius: 50%; object-fit: cover;
      border: 2px solid var(--tgn-gold-mid); margin-left: -8px; background: #1b2220;
    }
    .tgn-v67-avatars img:first-child { margin-left: 0; }
    .tgn-v67-members span { font-size: 0.75rem; font-weight: 600; color: var(--tgn-text-main); }

    .tgn-v67-trust-row {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1.1rem;
      padding-top: 0.65rem; border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .tgn-v67-trust-item { display: inline-flex; align-items: center; gap: 5px; font-size: 0.73rem; color: var(--tgn-text-soft); font-weight: 500; }
    .tgn-v67-trust-item strong { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v67-trust-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--tgn-gold-mid); opacity: 0.8; }

    .tgn-v67-script-quote {
      font-family: var(--tgn-font-display) !important; font-style: italic; font-weight: 500;
      font-size: clamp(1.25rem, 1.8vw, 1.7rem); letter-spacing: 0.35px;
      color: rgba(238, 215, 158, 0.9);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.88); pointer-events: none;
      margin-bottom: 0.2rem; padding-right: 0.45rem; white-space: nowrap; flex-shrink: 0;
    }

    /* =====================================================================
       2. PASEK 5 MODUŁÓW — CZYSTE RAMKI BEZ UCINANIA „MOJA TORBA 3D”
       ===================================================================== */
    .tgn-v67-dock {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.75rem;
      position: relative; z-index: 5;
    }
    @media (min-width: 769px) { .tgn-v67-dock { margin-top: -2.85rem; } }

    .tgn-v67-dock-card {
      position: relative;
      background: rgba(18, 22, 21, 0.94);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-border-strong);
      border-radius: 13px; padding: 0.78rem 0.9rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; min-width: 0;
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.52);
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v67-dock-card:hover {
      transform: translateY(-2px);
      border-color: var(--tgn-border-gold);
      background: var(--tgn-surface-hover);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.62), 0 0 18px rgba(202, 163, 85, 0.14);
    }
    .tgn-v67-dock-left { display: flex; align-items: center; gap: 0.68rem; min-width: 0; }
    .tgn-v67-dock-ico {
      width: 35px; height: 35px; border-radius: 9px;
      background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(202, 163, 85, 0.34);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v67-dock-ico svg { width: 18px; height: 18px; }
    .tgn-v67-dock-txt { min-width: 0; }
    .tgn-v67-dock-txt strong { display: block; font-size: 0.84rem; font-weight: 700; color: var(--tgn-text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-dock-txt span { display: block; font-size: 0.67rem; color: var(--tgn-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-dock-chev { color: var(--tgn-text-dim); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v67-dock-card:hover .tgn-v67-dock-chev { color: var(--tgn-gold-bright); transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO — DOPASOWANA, ZWARTA I LUKSUSOWA
       ===================================================================== */
    .tgn-v67-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr);
      grid-template-areas:
        "c2c calendar"
        "shop ranking"
        "forum forum";
      gap: 0.95rem;
      align-items: stretch;
      position: relative;
      z-index: 3;
    }
    .tgn-area-c2c      { grid-area: c2c; }
    .tgn-area-shop     { grid-area: shop; }
    .tgn-area-calendar { grid-area: calendar; }
    .tgn-area-ranking  { grid-area: ranking; }
    .tgn-area-forum    { grid-area: forum; }

    .tgn-v67-mob-subbar { display: none; }
    .tgn-v67-desk-only  { display: inline-flex; }

    .tgn-v67-panel {
      position: relative;
      background: linear-gradient(170deg, #151a18 0%, #101413 100%);
      border: 1px solid var(--tgn-border-strong);
      border-radius: 16px;
      padding: 1.05rem 1.18rem;
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;
    }
    .tgn-v67-panel::before,
    .tgn-v67-cal-card::before,
    .tgn-v67-feature-card::before {
      content: ""; position: absolute; top: 0; left: 18%; right: 18%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(202, 163, 85, 0.46), rgba(255, 255, 255, 0.3), rgba(202, 163, 85, 0.46), transparent);
      z-index: 4; pointer-events: none;
    }
    .tgn-v67-panel.gold-accent {
      border-color: rgba(202, 163, 85, 0.24);
    }

    .tgn-v67-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.55rem; flex-wrap: nowrap; margin-bottom: 0.8rem; min-width: 0;
    }
    .tgn-v67-head-right { display: inline-flex; align-items: center; gap: 0.45rem; flex-shrink: 0; }
    .tgn-v67-panel-title {
      display: inline-flex; align-items: center; gap: 0.5rem;
      font-size: 1.02rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: var(--tgn-text-main) !important; margin: 0 !important;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
    }
    .tgn-v67-panel-title .ico { color: var(--tgn-gold-bright); display: inline-flex; flex-shrink: 0; }
    .tgn-v67-panel-title small { font-size: 0.8rem; font-weight: 400; color: var(--tgn-text-muted); }

    .tgn-v67-pill-btn {
      background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.15);
      color: var(--tgn-text-soft); border-radius: 999px; padding: 0.32rem 0.84rem;
      font-size: 0.72rem; font-weight: 600; cursor: pointer; flex-shrink: 0;
      display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s;
    }
    .tgn-v67-pill-btn:hover { background: var(--tgn-gold-bright); color: #0b110f; border-color: var(--tgn-gold-bright); }
    .tgn-v67-pill-btn.gold {
      background: rgba(202, 163, 85, 0.14); border-color: rgba(238, 215, 158, 0.45); color: var(--tgn-gold-bright);
    }
    .tgn-v67-pill-btn.gold:hover {
      background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; border-color: #f2dd9f;
    }

    .tgn-v67-switch {
      display: inline-flex; background: rgba(9, 12, 11, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v67-sw-btn {
      background: transparent; border: none; color: var(--tgn-text-muted); font-size: 0.72rem;
      font-weight: 700; padding: 0.28rem 0.8rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v67-sw-btn.active {
      background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; font-weight: 800;
    }

    /* =====================================================================
       4. ELEGANCKIE KARTY PRODUKTÓW & GIEŁDY C2C (SPÓJNE ZŁOTO + OBSYDIAN)
       ===================================================================== */
    .tgn-v67-track-wrap { position: relative; display: flex; align-items: stretch; flex: 1; }
    .tgn-v67-track {
      display: flex; gap: 0.8rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 2px 2px 4px;
    }
    .tgn-v67-track::-webkit-scrollbar { display: none; }

    .tgn-v67-card {
      flex: 0 0 calc((100% - 2.4rem) / 4);
      min-width: 175px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, #191e1c 0%, #111514 100%);
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 13px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.46);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v67-card:hover {
      transform: translateY(-3px);
      border-color: var(--tgn-border-gold);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.62), 0 0 18px rgba(202, 163, 85, 0.16);
    }

    /* Czysta, gładka strefa studyjna w neutralnym srebrze z winietą */
    .tgn-v67-img-stage {
      width: 100%; height: 132px;
      background:
        radial-gradient(ellipse 74% 70% at 50% 44%, #ccd2cf 0%, #929b97 58%, #262c2a 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 0 28px rgba(9, 12, 11, 0.56);
    }
    .tgn-v67-img-stage::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(9, 12, 11, 0.12) 0%, transparent 32%, rgba(9, 12, 11, 0.34) 100%);
      pointer-events: none;
    }
    .tgn-v67-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 10px;
      mix-blend-mode: multiply; filter: contrast(1.08); transition: transform 0.3s ease;
    }
    .tgn-v67-card:hover .tgn-v67-img-stage img { transform: scale(1.07); }

    /* Spójne ciemno-złote plakietki rabatów i złote plakietki stanu (zero gryzącej zieleni) */
    .tgn-v67-badge {
      position: absolute; top: 8px; left: 8px; z-index: 2;
      background: rgba(11, 15, 14, 0.9); color: var(--tgn-gold-bright);
      border: 1px solid rgba(202, 163, 85, 0.52);
      font-size: 0.59rem; font-weight: 700; padding: 2px 8px; border-radius: 999px;
      backdrop-filter: blur(6px);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.38);
    }
    .tgn-v67-badge.gold {
      background: linear-gradient(135deg, #f2dd9f, #caa254);
      color: #0b110f; border: none; font-weight: 800;
    }
    .tgn-v67-unpin {
      position: absolute; top: 8px; right: 8px; z-index: 2;
      background: rgba(185, 28, 28, 0.92); color: #fff; border: none;
      border-radius: 6px; padding: 2px 6px; font-size: 0.56rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v67-card-body { padding: 0.7rem 0.78rem 0.74rem; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .tgn-v67-card-kicker {
      font-size: 0.59rem; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase;
      color: var(--tgn-text-muted); margin-bottom: 0.2rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v67-card-title {
      font-size: 0.82rem; font-weight: 600; color: var(--tgn-text-main); line-height: 1.3;
      margin-bottom: 0.5rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2.5em;
    }
    .tgn-v67-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.4rem;
      padding-top: 0.5rem; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: auto;
    }
    .tgn-v67-price {
      display: flex; flex-direction: column; align-items: flex-start; gap: 1px; line-height: 1.12; min-width: 0;
    }
    .tgn-v67-price strong { font-size: 0.96rem; font-weight: 800; color: var(--tgn-gold-bright); letter-spacing: -0.2px; white-space: nowrap; }
    .tgn-v67-price span { font-size: 0.64rem; color: var(--tgn-text-dim); text-decoration: line-through; white-space: nowrap; }

    .tgn-v67-circle-act {
      width: 31px; height: 31px; border-radius: 50%;
      background: rgba(202, 163, 85, 0.12); border: 1px solid rgba(238, 215, 158, 0.48);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0; transition: 0.18s;
    }
    .tgn-v67-circle-act:hover {
      background: linear-gradient(135deg, #f2dd9f, #caa254); border-color: #f2dd9f;
      color: #0b110f; transform: scale(1.08);
    }

    .tgn-v67-next-btn {
      position: absolute; right: -6px; top: 50%; transform: translateY(-50%);
      width: 34px; height: 34px; border-radius: 50%;
      background: rgba(18, 22, 21, 0.96); border: 1px solid rgba(238, 215, 158, 0.55);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.68);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v67-next-btn:hover { background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; transform: translateY(-50%) scale(1.06); }

    /* =====================================================================
       5. KALENDARZ 2027 — ZŁOTY PRZYCISK W 1 LINII + OBSYDIAN
       ===================================================================== */
    .tgn-v67-cal-card {
      position: relative;
      border: 1px solid var(--tgn-border-strong);
      border-radius: 16px; padding: 1.05rem 1.18rem;
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.8rem;
      overflow: hidden; box-sizing: border-box; background: var(--tgn-surface);
    }
    .tgn-v67-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.06) saturate(0.7) brightness(0.42); z-index: 0;
    }
    .tgn-v67-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(120deg, rgba(18, 22, 21, 0.96) 0%, rgba(18, 22, 21, 0.86) 60%, rgba(202, 163, 85, 0.14) 100%);
    }
    .tgn-v67-cal-card > *:not(.tgn-v67-cal-bg):not(.tgn-v67-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v67-cal-body { display: flex; align-items: flex-start; gap: 0.85rem; }
    .tgn-v67-date-box {
      width: 64px; min-width: 64px; border-radius: 12px;
      background: #0d1110; border: 1px solid rgba(202, 163, 85, 0.36);
      padding: 0.5rem 0.26rem; text-align: center;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.45);
    }
    .tgn-v67-date-dow { font-size: 0.57rem; font-weight: 700; letter-spacing: 0.8px; color: var(--tgn-text-muted); }
    .tgn-v67-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.62rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.05; margin: 2px 0; }
    .tgn-v67-date-mon { font-size: 0.63rem; font-weight: 800; color: var(--tgn-gold-bright); }

    .tgn-v67-cal-info { flex: 1; min-width: 0; }
    .tgn-v67-cal-title { font-size: 0.96rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.28; margin: 0 0 0.3rem 0; }
    .tgn-v67-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.72rem; color: var(--tgn-text-soft); margin-bottom: 0.78rem; line-height: 1.34; }
    .tgn-v67-cal-loc svg { color: var(--tgn-gold-bright); flex-shrink: 0; margin-top: 2px; }

    /* Złoty, jednoliniowy przycisk pigułkowy spójny z całym portalem */
    .tgn-v67-cal-btn {
      background: linear-gradient(135deg, #f2dd9f 0%, #caa254 55%, #a88134 100%);
      color: #0b110f; border: 1px solid rgba(242, 221, 159, 0.68);
      border-radius: 999px; padding: 0.46rem 1.05rem; font-size: 0.73rem; font-weight: 800;
      cursor: pointer; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
      box-shadow: 0 0 18px rgba(202, 163, 85, 0.28), 0 6px 14px rgba(0, 0, 0, 0.42);
      transition: transform 0.18s, filter 0.18s, box-shadow 0.18s;
    }
    .tgn-v67-cal-btn:hover {
      filter: brightness(1.07); transform: translateY(-1px);
      box-shadow: 0 0 24px rgba(238, 215, 158, 0.44), 0 8px 18px rgba(0, 0, 0, 0.5);
    }

    .tgn-v67-cal-next {
      background: rgba(9, 12, 11, 0.74);
      border: 1px solid rgba(255, 255, 255, 0.09); border-radius: 11px; padding: 0.58rem 0.78rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v67-cal-next:hover { border-color: var(--tgn-border-gold); background: rgba(255, 255, 255, 0.05); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v67-rank-list { display: flex; flex-direction: column; margin-bottom: 0.75rem; }
    .tgn-v67-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      padding: 0.58rem 0.36rem; border-top: 1px solid var(--tgn-border);
    }
    .tgn-v67-rank-row:first-child { border-top: none; }
    .tgn-v67-rank-row.me {
      margin-top: 0.3rem; padding: 0.54rem 0.68rem; border-top: none; border-radius: 10px;
      background: rgba(202, 163, 85, 0.1); border: 1px solid rgba(202, 163, 85, 0.36);
    }
    .tgn-v67-rank-left { display: flex; align-items: center; gap: 0.58rem; min-width: 0; }
    .tgn-v67-rank-num { font-size: 0.82rem; font-weight: 700; color: var(--tgn-text-muted); width: 20px; text-align: center; }
    .tgn-v67-rank-name { font-size: 0.84rem; font-weight: 600; color: var(--tgn-text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-rank-pts { font-size: 0.78rem; font-weight: 700; color: var(--tgn-gold-bright); white-space: nowrap; }
    .tgn-v67-rank-cta {
      width: 100%; background: rgba(202, 163, 85, 0.09); border: 1px solid rgba(238, 215, 158, 0.34);
      color: var(--tgn-gold-bright); border-radius: 999px; padding: 0.5rem; font-size: 0.76rem; font-weight: 700;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v67-rank-cta:hover { background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; border-color: #f2dd9f; }

    /* =====================================================================
       7. FORUM GOLFOWE — ZAKŁADKI Z ZŁOTYM PODKREŚLENIEM, ZWARTE WIERSZE
       ===================================================================== */
    .tgn-v67-ftabs {
      display: flex; align-items: center; gap: 1.25rem; overflow-x: auto; scrollbar-width: none;
      margin-bottom: 0.5rem; border-bottom: 1px solid var(--tgn-border); padding-bottom: 0.1rem;
    }
    .tgn-v67-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v67-ftab {
      position: relative; background: transparent; border: none; color: var(--tgn-text-muted);
      padding: 0.32rem 0.08rem 0.5rem; font-size: 0.77rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: color 0.18s;
    }
    .tgn-v67-ftab:hover { color: var(--tgn-text-main); }
    .tgn-v67-ftab.active { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v67-ftab.active::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px;
      background: linear-gradient(90deg, var(--tgn-gold-mid), var(--tgn-gold-bright));
      border-radius: 2px;
    }

    .tgn-v67-flist { display: flex; flex-direction: column; }
    .tgn-v67-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.8rem; padding: 0.58rem 0.45rem; border-top: 1px solid var(--tgn-border);
      cursor: pointer; border-radius: 9px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v67-frow:first-child { border-top: none; }
    .tgn-v67-frow:hover { background: rgba(255, 255, 255, 0.04); }
    .tgn-v67-frow-left { display: flex; align-items: center; gap: 0.78rem; min-width: 0; flex: 1; }
    .tgn-v67-fthumb { width: 54px; height: 35px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.12); }
    .tgn-v67-fbody { min-width: 0; flex: 1; }
    .tgn-v67-ftitle { font-size: 0.84rem; font-weight: 600; color: var(--tgn-text-main); line-height: 1.28; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-fmeta { font-size: 0.68rem; color: var(--tgn-text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-fmeta strong { color: var(--tgn-gold-mid); font-weight: 600; }
    .tgn-v67-frow-right { display: flex; align-items: center; gap: 0.85rem; flex-shrink: 0; }
    .tgn-v67-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.71rem; color: var(--tgn-text-muted); font-weight: 500; }
    .tgn-v67-fbadge { font-size: 0.63rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 62px; text-align: center; }
    .tgn-v67-fbadge.hot { background: linear-gradient(135deg, #c9682a, #964112); color: #fff; }
    .tgn-v67-fbadge.new { background: rgba(202, 163, 85, 0.18); color: var(--tgn-gold-bright); border: 1px solid rgba(238, 215, 158, 0.42); }
    .tgn-v67-fbadge.std { background: rgba(255, 255, 255, 0.08); color: var(--tgn-text-soft); }

    /* =====================================================================
       8. DOLNA SEKCJA FLAGOWA: TGN CERTIFIED PRE-OWNED + POLE MIESIĄCA
       ===================================================================== */
    .tgn-v67-bottom-duo {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 0.95rem;
      position: relative;
      z-index: 3;
    }

    .tgn-v67-feature-card {
      position: relative;
      border-radius: 16px;
      padding: 1rem 1.2rem;
      overflow: hidden;
      border: 1px solid var(--tgn-border-strong);
      background:
        radial-gradient(ellipse 60% 65% at 96% 12%, rgba(202, 163, 85, 0.1), transparent 62%),
        linear-gradient(165deg, #161c1a 0%, #0f1312 100%);
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.65rem;
      min-width: 0;
    }

    .tgn-v67-feat-kicker {
      display: inline-flex; align-items: center; gap: 5px;
      font-size: 0.6rem; font-weight: 800; letter-spacing: 1.7px;
      text-transform: uppercase; color: var(--tgn-gold-bright);
      margin-bottom: 0.18rem;
    }
    .tgn-v67-feat-h3 {
      font-family: var(--tgn-font-display) !important;
      font-size: 1.2rem; font-weight: 700; color: var(--tgn-text-main); line-height: 1.15;
      margin: 0 0 0.24rem 0;
    }
    .tgn-v67-feat-p {
      font-size: 0.73rem; color: var(--tgn-text-soft); line-height: 1.36; margin: 0;
    }

    .tgn-v67-steps {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.48rem;
    }
    .tgn-v67-step-box {
      background: rgba(9, 12, 11, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 9px;
      padding: 0.46rem 0.58rem;
    }
    .tgn-v67-step-box strong {
      display: block; font-size: 0.7rem; color: var(--tgn-gold-bright);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v67-step-box span {
      display: block; font-size: 0.61rem; color: var(--tgn-text-muted); line-height: 1.22;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      margin-top: 1px;
    }

    .tgn-v67-course-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center 45%;
      filter: contrast(1.06) saturate(0.82) brightness(0.5); z-index: 0;
    }
    .tgn-v67-course-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(108deg, rgba(15, 19, 18, 0.96) 0%, rgba(15, 19, 18, 0.85) 56%, rgba(18, 36, 28, 0.42) 100%);
    }
    .tgn-v67-feature-card > *:not(.tgn-v67-course-bg):not(.tgn-v67-course-overlay) {
      position: relative; z-index: 2;
    }
    .tgn-v67-course-pills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .tgn-v67-course-pill {
      background: rgba(9, 12, 11, 0.78); backdrop-filter: blur(8px);
      border: 1px solid rgba(202, 163, 85, 0.3);
      color: var(--tgn-text-soft); font-size: 0.64rem; font-weight: 700;
      padding: 0.24rem 0.64rem; border-radius: 999px;
    }

    /* Pasek 4 gwarancji u dołu */
    .tgn-v67-guarantees {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.75rem;
      position: relative;
      z-index: 3;
    }
    .tgn-v67-guar-item {
      background: var(--tgn-surface);
      border: 1px solid var(--tgn-border-strong);
      border-radius: 13px;
      padding: 0.68rem 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.65rem;
      min-width: 0;
    }
    .tgn-v67-guar-ico {
      width: 32px; height: 32px; border-radius: 9px;
      background: rgba(202, 163, 85, 0.12); border: 1px solid rgba(202, 163, 85, 0.34);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v67-guar-ico svg { width: 15px; height: 15px; }
    .tgn-v67-guar-txt { min-width: 0; }
    .tgn-v67-guar-txt strong { display: block; font-size: 0.74rem; color: var(--tgn-text-main); margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v67-guar-txt span { display: block; font-size: 0.62rem; color: var(--tgn-text-muted); line-height: 1.22; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* 9. MODAL WYRÓŻNIANIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #131816; border: 1px solid rgba(202, 163, 85, 0.44);
      border-radius: 18px; padding: 1.3rem 1.4rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.92);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: #0a0d0c; padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: var(--tgn-text-muted); padding: 0.5rem; border-radius: 7px; font-size: 0.76rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-bottom: 0.85rem; }
    .tgn-prom-grid label { display: block; font-size: 0.64rem; color: var(--tgn-text-muted); text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 0.5rem 0.65rem; color: var(--tgn-text-main); font-size: 0.78rem; outline: none; }
    .tgn-prom-grid select option { background: #131816; color: var(--tgn-text-main); }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 0.65rem 0.8rem; margin-bottom: 0.5rem; }

    /* 10. PŁYWAJĄCY DYMEK AI & CZAT */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 12px !important; left: 12px !important;
      background: #141918 !important; color: var(--tgn-text-main) !important;
      border: 1px solid rgba(202, 163, 85, 0.48) !important; border-radius: 999px !important;
      padding: 0.46rem 0.92rem !important; font-size: 0.73rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 6px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65) !important;
      transition: transform 0.18s, border-color 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-bright) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tgn-gold-bright); box-shadow: 0 0 8px rgba(238, 215, 158, 0.85); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 60px !important; left: 12px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #131816; border: 1px solid rgba(202, 163, 85, 0.42);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.78rem 0.98rem; background: #0c100e; border-bottom: 1px solid var(--tgn-border); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.05); border: 1px solid var(--tgn-border); color: var(--tgn-text-muted); border-radius: 8px; padding: 0.4rem; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(135deg, #f2dd9f, #caa254); color: #0b110f; border-color: var(--tgn-gold-bright); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: rgba(255, 255, 255, 0.14); color: var(--tgn-text-main); border-color: rgba(255, 255, 255, 0.25); font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.48rem; }
    .tgn-pop-msg { font-size: 0.75rem; line-height: 1.42; padding: 0.48rem 0.72rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(255, 255, 255, 0.06); border-left: 3px solid var(--tgn-gold-bright); color: var(--tgn-text-main); align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.05); border-left: 3px solid var(--tgn-text-muted); color: var(--tgn-text-main); align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(202, 163, 85, 0.18); border-right: 3px solid var(--tgn-gold-bright); color: var(--tgn-text-main); align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: #0c100e; border-top: 1px solid var(--tgn-border); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 0.46rem 0.65rem; color: var(--tgn-text-main); font-size: 0.76rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.9rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; }

    /* =====================================================================
       KOMPAKTOWY DESKTOP (861px – 1280px — idealne proporcje w 1 widoku)
       ===================================================================== */
    @media (max-width: 1280px) and (min-width: 861px) {
      #appContainer:has(.tgn-v67-wrap) { padding: 0 0.8rem 1.4rem !important; }
      .tgn-v67-wrap { gap: 0.78rem; padding: 0 0 2.2rem !important; }
      .tgn-v67-hero { min-height: 282px; padding: 1.5rem 0.8rem 3.45rem; }
      .tgn-v67-hero-h1 { font-size: clamp(2rem, 3.2vw, 2.85rem); margin-bottom: 0.95rem; }
      .tgn-v67-hero-actions { margin-bottom: 0.85rem; }

      /* 5 kafelków bez ucinania „Moja Torba 3D” */
      .tgn-v67-dock { margin-top: -2.55rem; gap: 0.52rem; }
      .tgn-v67-dock-card { padding: 0.62rem 0.66rem; gap: 0.4rem; }
      .tgn-v67-dock-left { gap: 0.52rem; }
      .tgn-v67-dock-ico { width: 30px; height: 30px; border-radius: 8px; }
      .tgn-v67-dock-ico svg { width: 15px; height: 15px; }
      .tgn-v67-dock-txt strong { font-size: 0.75rem; }
      .tgn-v67-dock-txt span { font-size: 0.6rem; }
      .tgn-v67-dock-chev { display: none; }

      .tgn-v67-bento { grid-template-columns: minmax(0, 2.02fr) minmax(0, 1fr); gap: 0.78rem; }
      .tgn-v67-panel, .tgn-v67-cal-card { padding: 0.92rem 1.02rem; }
      .tgn-v67-panel-head { margin-bottom: 0.65rem; }
      .tgn-v67-panel-title { font-size: 0.94rem !important; }
      .tgn-v67-panel-title small { font-size: 0.73rem; }

      /* 3 szerokie, wyważone karty na rząd */
      .tgn-v67-track { gap: 0.7rem; }
      .tgn-v67-card {
        flex: 0 0 calc((100% - 1.4rem) / 3);
        min-width: 165px;
      }
      .tgn-v67-img-stage { height: 118px; }
      .tgn-v67-card-body { padding: 0.62rem 0.68rem 0.66rem; }
      .tgn-v67-card-kicker { font-size: 0.56rem; }
      .tgn-v67-card-title { font-size: 0.78rem; margin-bottom: 0.42rem; }
      .tgn-v67-price strong { font-size: 0.92rem; }
      .tgn-v67-circle-act { width: 29px; height: 29px; }

      .tgn-v67-date-box { width: 58px; min-width: 58px; padding: 0.42rem 0.22rem; }
      .tgn-v67-date-num { font-size: 1.48rem; }
      .tgn-v67-cal-title { font-size: 0.9rem; }
      .tgn-v67-cal-loc { font-size: 0.68rem; margin-bottom: 0.68rem; }
      .tgn-v67-cal-btn { padding: 0.42rem 0.92rem; font-size: 0.7rem; }

      .tgn-v67-rank-row { padding: 0.5rem 0.3rem; }
      .tgn-v67-rank-row.me { padding: 0.46rem 0.6rem; }
      .tgn-v67-rank-name { font-size: 0.8rem; }
      .tgn-v67-rank-pts { font-size: 0.74rem; }

      .tgn-v67-frow { padding: 0.48rem 0.36rem; }
      .tgn-v67-fthumb { width: 50px; height: 32px; }
      .tgn-v67-ftitle { font-size: 0.8rem; }

      .tgn-v67-bottom-duo { gap: 0.78rem; }
      .tgn-v67-feature-card { padding: 0.82rem 1rem; gap: 0.5rem; }
      .tgn-v67-feat-h3 { font-size: 1.1rem; margin-bottom: 0.16rem; }
      .tgn-v67-feat-p { font-size: 0.69rem; line-height: 1.3; }
      .tgn-v67-step-box { padding: 0.38rem 0.48rem; }
      .tgn-v67-step-box strong { font-size: 0.66rem; }
      .tgn-v67-step-box span { font-size: 0.58rem; }

      .tgn-v67-guarantees { gap: 0.58rem; }
      .tgn-v67-guar-item { padding: 0.56rem 0.7rem; gap: 0.52rem; }
      .tgn-v67-guar-ico { width: 29px; height: 29px; }
      .tgn-v67-guar-txt strong { font-size: 0.7rem; }
      .tgn-v67-guar-txt span { font-size: 0.59rem; }
    }

    @media (max-width: 860px) {
      .tgn-v67-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v67-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.72rem; flex-wrap: wrap;
      }
      .tgn-v67-desk-only { display: none !important; }
      .tgn-v67-mob-hidden { display: none !important; }
      .tgn-v67-rank-row.me { display: none; }
      .tgn-v67-card { flex: 0 0 54%; min-width: 175px; }
      .tgn-v67-bottom-duo { grid-template-columns: 1fr; }
      .tgn-v67-guarantees { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v67-wrap) { padding: 0.5rem 0.65rem 2rem !important; }
      .tgn-v67-wrap { gap: 0.82rem; padding: 0 0 4.4rem !important; }
      .tgn-v67-bento { gap: 0.82rem; }

      .tgn-v67-hero {
        min-height: 185px; padding: 1.15rem 1.08rem 1.2rem;
        border-radius: 15px; border: 1px solid var(--tgn-border-strong);
      }
      .tgn-v67-eyebrow { font-size: 0.58rem; letter-spacing: 2px; margin-bottom: 0.28rem; }
      .tgn-v67-eyebrow::before { width: 14px; }
      .tgn-v67-hero-h1 { font-size: 1.66rem; margin-bottom: 0.88rem; }
      .tgn-v67-hero-actions { gap: 0.58rem; margin-bottom: 0.75rem; }
      .tgn-v67-cta-gold { padding: 0.54rem 1.12rem; font-size: 0.76rem; gap: 6px; }
      .tgn-v67-members { padding: 0.2rem 0.65rem 0.2rem 0.24rem; }
      .tgn-v67-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v67-members span { font-size: 0.65rem; }
      .tgn-v67-trust-row { gap: 0.55rem; padding-top: 0.52rem; }
      .tgn-v67-trust-item { font-size: 0.62rem; }
      .tgn-v67-script-quote { display: none; }

      .tgn-v67-dock { grid-template-columns: repeat(5, 1fr); gap: 0.38rem; margin-top: 0; }
      .tgn-v67-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.56rem 0.2rem; border-radius: 12px; gap: 0.28rem;
      }
      .tgn-v67-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v67-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v67-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v67-dock-txt { width: 100%; }
      .tgn-v67-dock-txt strong { font-size: 0.63rem; }
      .tgn-v67-dock-txt span, .tgn-v67-dock-chev { display: none; }

      .tgn-v67-panel, .tgn-v67-cal-card, .tgn-v67-feature-card { padding: 0.92rem; border-radius: 14px; }
      .tgn-v67-panel-head { margin-bottom: 0.65rem; }
      .tgn-v67-panel-title { font-size: 0.92rem !important; }
      .tgn-v67-panel-title small { display: none; }
      .tgn-v67-pill-btn { padding: 0.26rem 0.7rem; font-size: 0.66rem; }

      .tgn-v67-track { gap: 0.62rem; }
      .tgn-v67-card { flex: 0 0 54%; min-width: 170px; border-radius: 13px; }
      .tgn-v67-img-stage { height: 118px; }
      .tgn-v67-card-body { padding: 0.65rem 0.7rem 0.7rem; }
      .tgn-v67-card-title { font-size: 0.8rem; }
      .tgn-v67-price strong { font-size: 0.92rem; }
      .tgn-v67-circle-act { width: 30px; height: 30px; }
      .tgn-v67-next-btn { display: none; }

      .tgn-v67-ftabs { gap: 0.85rem; margin-bottom: 0.45rem; }
      .tgn-v67-ftab { font-size: 0.71rem; padding: 0.3rem 0.05rem 0.46rem; }
      .tgn-v67-fthumb { display: none; }
      .tgn-v67-frow { padding: 0.54rem 0.18rem; gap: 0.48rem; }
      .tgn-v67-ftitle { font-size: 0.8rem; }
      .tgn-v67-fmeta { font-size: 0.63rem; }
      .tgn-v67-fstat.views { display: none; }
      .tgn-v67-fbadge { min-width: auto; font-size: 0.6rem; padding: 2px 8px; }

      .tgn-v67-date-box { width: 56px; min-width: 56px; padding: 0.4rem 0.2rem; }
      .tgn-v67-date-num { font-size: 1.38rem; }
      .tgn-v67-cal-title { font-size: 0.9rem; }
      .tgn-v67-cal-loc { font-size: 0.69rem; margin-bottom: 0.6rem; }
      .tgn-v67-cal-btn { padding: 0.44rem 0.92rem; font-size: 0.72rem; }
      .tgn-v67-cal-next { display: none; }

      .tgn-v67-feat-h3 { font-size: 1.12rem; }
      .tgn-v67-feat-p { font-size: 0.72rem; }
      .tgn-v67-steps { grid-template-columns: 1fr; gap: 0.4rem; }
      .tgn-v67-guarantees { grid-template-columns: 1fr 1fr; gap: 0.52rem; }
      .tgn-v67-guar-item { padding: 0.64rem; gap: 0.5rem; }
      .tgn-v67-guar-ico { width: 30px; height: 30px; }
      .tgn-v67-guar-txt strong { font-size: 0.7rem; }
      .tgn-v67-guar-txt span { font-size: 0.59rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 10px !important; left: 10px !important; padding: 0.44rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 54px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v67Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v67StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v67GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v67GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v67Icons = {
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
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
      ? `<p style="font-size:0.78rem; color:var(--tgn-text-muted); text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.82rem; color:var(--tgn-text-main); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v67Esc(c.name)}</strong>
              <span style="font-size:0.68rem; color:var(--tgn-text-muted);">${_v67Esc(c.loft)} • Stan: ${_v67Esc(c.cond)} • ${_v67Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v67-pill-btn gold" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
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
              <input type="text" id="promAdCity" value="${_v67Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v67-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v67Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v67Esc(m.sender)}:</strong> ${_v67Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v67Esc(m.sender)}:</strong> ${_v67Esc(m.text)}</div>`).join('');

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
        <button type="button" style="background:${isAi ? '#caa355' : '#ebefed'}; color:#0b110f;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v67.1 (REFINED OBSIDIAN & BRUSHED GOLD)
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
      { tab: 'sklep', icon: _v67Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v67Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v67Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v67Icons.flag, title: 'Pola', sub: 'Atlas pól' },
      { tab: 'profile', icon: _v67Icons.bag, title: 'Moja Torba 3D', sub: 'Twój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v67-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v67-dock-left">
          <span class="tgn-v67-dock-ico">${item.icon}</span>
          <div class="tgn-v67-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v67-dock-chev">${_v67Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v67GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v67GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v67-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v67-img-stage">
            <img src="${_v67Esc(imgUrl)}" alt="${_v67Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v67Esc(fallbackUrl)}';">
            <span class="tgn-v67-badge gold">${_v67Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v67-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v67-card-body">
            <div>
              <div class="tgn-v67-card-kicker">${_v67Esc(ad.city)} • ${_v67Esc(ad.seller)}</div>
              <div class="tgn-v67-card-title">${_v67Esc(ad.title)}</div>
            </div>
            <div class="tgn-v67-card-foot">
              <div class="tgn-v67-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v67-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v67Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v67GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v67GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v67-card" onclick="${openFn}">
          <div class="tgn-v67-img-stage">
            <img src="${_v67Esc(imgUrl)}" alt="${_v67Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v67Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v67-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v67-badge gold">CPO</span>` : '')}
          </div>
          <div class="tgn-v67-card-body">
            <div>
              <div class="tgn-v67-card-kicker">${_v67Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v67Esc(prod.loft) : ''}</div>
              <div class="tgn-v67-card-title">${_v67Esc(prod.name)}</div>
            </div>
            <div class="tgn-v67-card-foot">
              <div class="tgn-v67-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v67-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v67Icons.cartSm}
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
      const cleanCat = _v67StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v67-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v67-fbadge new">Nowy</span>`
          : `<span class="tgn-v67-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v67-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v67-frow-left">
            <img class="tgn-v67-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v67-fbody">
              <div class="tgn-v67-ftitle">${_v67Esc(post.title)}</div>
              <div class="tgn-v67-fmeta">
                <strong>${_v67Esc(cleanCat)}</strong> • ${_v67Esc(post.date || 'Dzisiaj')} • przez ${_v67Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v67-frow-right">
            <span class="tgn-v67-fstat">${_v67Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v67-fstat views">${_v67Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v67StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v67StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#eed79e' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#c4ceca' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#cc915c' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v67-rank-row">
        <div class="tgn-v67-rank-left">
          <span class="tgn-v67-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v67Icons.crown}</span>
          <span class="tgn-v67-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v67-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v67-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v67-rank-left">
          <span class="tgn-v67-rank-num" style="color:var(--tgn-gold-bright);">#14</span>
          <span class="tgn-v67-rank-name">${_v67Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v67-rank-pts" style="color:var(--tgn-text-main);">HCP ${_v67Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <div class="tgn-v67-wrap">

        <!-- 1. KINOWY HERO FLAGOWY -->
        <section class="tgn-v67-hero">
          <img
            class="tgn-v67-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v67-hero-light"></div>
          <div class="tgn-v67-hero-vignette"></div>

          <div class="tgn-v67-hero-inner">
            <div class="tgn-v67-hero-content">
              <span class="tgn-v67-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v67-hero-h1">Pasja. Sprzęt. Społeczność.</h1>

              <div class="tgn-v67-hero-actions">
                <button type="button" class="tgn-v67-cta-gold" onclick="${heroCtaAction}">
                  ${heroCtaLabel} ${_v67Icons.arrow}
                </button>
                <div class="tgn-v67-members">
                  <div class="tgn-v67-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>

              <div class="tgn-v67-trust-row">
                <span class="tgn-v67-trust-item"><strong>Trade-In</strong> wycena online</span>
                <span class="tgn-v67-trust-dot"></span>
                <span class="tgn-v67-trust-item"><strong>CPO</strong> 12 mies. gwarancji</span>
                <span class="tgn-v67-trust-dot"></span>
                <span class="tgn-v67-trust-item"><strong>Weryfikacja</strong> PGA Pro</span>
              </div>
            </div>

            <div class="tgn-v67-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. PASEK 5 MODUŁÓW -->
        <section class="tgn-v67-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v67-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v67-panel gold-accent tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v67-mob-hidden'}">
            <div>
              <div class="tgn-v67-panel-head">
                <h2 class="tgn-v67-panel-title">
                  <span class="ico">${_v67Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v67-head-right">
                  <button type="button" class="tgn-v67-pill-btn gold tgn-v67-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
                  <button type="button" class="tgn-v67-pill-btn" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v67Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v67-mob-subbar">
                <div class="tgn-v67-switch">
                  <button type="button" class="tgn-v67-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v67-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v67-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v67-track-wrap">
              <div class="tgn-v67-track" id="tgnV67C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v67-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV67C2cTrack')">
                ${_v67Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 (ZŁOTY PRZYCISK W 1 LINII) -->
          <section class="tgn-v67-cal-card tgn-area-calendar">
            <img class="tgn-v67-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v67-cal-overlay"></div>

            <div>
              <div class="tgn-v67-panel-head" style="margin-bottom:0.7rem;">
                <h2 class="tgn-v67-panel-title">
                  <span class="ico">${_v67Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v67-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v67Icons.arrow}
                </button>
              </div>

              <div class="tgn-v67-cal-body">
                <div class="tgn-v67-date-box">
                  <div class="tgn-v67-date-dow">SOB</div>
                  <div class="tgn-v67-date-num">${_v67Esc(evDayNum)}</div>
                  <div class="tgn-v67-date-mon">${_v67Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v67-cal-info">
                  <h3 class="tgn-v67-cal-title">${_v67Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v67-cal-loc">
                    ${_v67Icons.pin}
                    <span>${_v67Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v67-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v67Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v67-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:700; text-transform:uppercase; letter-spacing:0.7px; color:var(--tgn-gold-bright);">Następny turniej</span>
                <strong style="display:block; font-size:0.78rem; color:var(--tgn-text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v67Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.65rem; color:var(--tgn-text-muted);">${_v67Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-gold-bright); flex-shrink:0; display:inline-flex;">${_v67Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v67-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v67-mob-hidden' : ''}">
            <div>
              <div class="tgn-v67-panel-head">
                <h2 class="tgn-v67-panel-title">
                  <span class="ico">${_v67Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v67-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v67Icons.arrow}
                </button>
              </div>

              <div class="tgn-v67-mob-subbar">
                <div class="tgn-v67-switch">
                  <button type="button" class="tgn-v67-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v67-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v67-track-wrap">
              <div class="tgn-v67-track" id="tgnV67ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v67-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV67ShopTrack')">
                ${_v67Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v67-panel tgn-area-ranking">
            <div>
              <div class="tgn-v67-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v67-panel-title">
                  <span class="ico">${_v67Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v67-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v67-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v67Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v67-panel tgn-area-forum">
            <div>
              <div class="tgn-v67-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v67-panel-title">
                  <span class="ico">${_v67Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v67-pill-btn" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v67Icons.arrow}
                </button>
              </div>

              <div class="tgn-v67-ftabs">
                <button type="button" class="tgn-v67-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v67-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v67-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v67-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v67-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>

        <!-- 4. DOLNA SEKCJA FLAGOWA: TGN CERTIFIED PRE-OWNED + POLE MIESIĄCA -->
        <section class="tgn-v67-bottom-duo">

          <!-- Program Trade-In & Skup CPO -->
          <div class="tgn-v67-feature-card">
            <div>
              <span class="tgn-v67-feat-kicker">${_v67Icons.bolt} TGN CERTIFIED PRE-OWNED</span>
              <h3 class="tgn-v67-feat-h3">Wymień stare kije na nowy sezon</h3>
              <p class="tgn-v67-feat-p">Wycena online w minutę, odbiór kurierem DPD i przelew 24h lub rabat na nowy sprzęt.</p>
            </div>

            <div class="tgn-v67-steps">
              <div class="tgn-v67-step-box">
                <strong>01 • Wycena 60 s</strong>
                <span>Wybierz kij z torby</span>
              </div>
              <div class="tgn-v67-step-box">
                <strong>02 • Odbiór DPD</strong>
                <span>Etykieta i serwis</span>
              </div>
              <div class="tgn-v67-step-box">
                <strong>03 • Gotówka / rabat</strong>
                <span>Przelew lub voucher</span>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
              <button type="button" class="tgn-v67-cta-gold" style="padding:0.46rem 1.12rem; font-size:0.73rem;" onclick="window.app.switchTab('cpo')">
                Wyceń swój kij (CPO) ${_v67Icons.arrow}
              </button>
              <button type="button" class="tgn-v67-pill-btn" onclick="window.app.switchTab('profile')">
                Moja Torba 3D
              </button>
            </div>
          </div>

          <!-- Pole Miesiąca — Atlas Pól -->
          <div class="tgn-v67-feature-card">
            <img class="tgn-v67-course-bg" src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1000&q=80" alt="Modry Las Golf Resort">
            <div class="tgn-v67-course-overlay"></div>

            <div>
              <span class="tgn-v67-feat-kicker">${_v67Icons.flag} POLE MIESIĄCA • ATLAS TGN</span>
              <h3 class="tgn-v67-feat-h3">Modry Las Golf Resort</h3>
              <p class="tgn-v67-feat-p">Mistrzowskie pole Gary'ego Playera — sprawdź raport greenów i zarezerwuj Tee Time.</p>
            </div>

            <div class="tgn-v67-course-pills">
              <span class="tgn-v67-course-pill">18 dołków • Par 72</span>
              <span class="tgn-v67-course-pill">Stimp 10.5 ft</span>
              <span class="tgn-v67-course-pill">Choszczno</span>
            </div>

            <div>
              <button type="button" class="tgn-v67-cta-gold" style="padding:0.46rem 1.12rem; font-size:0.73rem;" onclick="window.app.switchTab('pola')">
                Otwórz Atlas Pól ${_v67Icons.arrow}
              </button>
            </div>
          </div>

        </section>

        <!-- 5. PASEK GWARANCJI TGN PRO SHOP -->
        <section class="tgn-v67-guarantees">
          <div class="tgn-v67-guar-item">
            <span class="tgn-v67-guar-ico">${_v67Icons.shield}</span>
            <div class="tgn-v67-guar-txt">
              <strong>12 mies. gwarancji CPO</strong>
              <span>Pełny przegląd serwisowy</span>
            </div>
          </div>
          <div class="tgn-v67-guar-item">
            <span class="tgn-v67-guar-ico">${_v67Icons.award}</span>
            <div class="tgn-v67-guar-txt">
              <strong>Weryfikacja PGA Pro</strong>
              <span>100% oryginalny sprzęt</span>
            </div>
          </div>
          <div class="tgn-v67-guar-item">
            <span class="tgn-v67-guar-ico">${_v67Icons.truck}</span>
            <div class="tgn-v67-guar-txt">
              <strong>Wysyłka 24h Dłużyca</strong>
              <span>Tuby DPD i InPost</span>
            </div>
          </div>
          <div class="tgn-v67-guar-item">
            <span class="tgn-v67-guar-ico">${_v67Icons.trade}</span>
            <div class="tgn-v67-guar-txt">
              <strong>Dopłata w Trade-In</strong>
              <span>Oddaj stary kij w rozliczeniu</span>
            </div>
          </div>
        </section>

      </div>
    `;
  }
};
