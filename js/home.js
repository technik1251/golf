/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v71.0 — HIGH-CLARITY ROYAL BOTTLE & GOLD
   - Usunięty przycisk „+ Wyróżnij” z Giełdy C2C
   - Jednolite, szczotkowane złote przyciski dla wszystkich sekcji (Cała giełda,
     Zobacz sklep, Pełny, Zobacz ranking, Zobacz wszystkie)
   - Powiększone sekcje Giełdy C2C i Sklepu (dopełnienie wysokości ekranu)
   - Wyższy kontrast i większa typografia dla natychmiastowej czytelności
   ========================================================================= */

(function loadPremiumFontsAndStylesV71() {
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
    'tgnHomeV68Styles', 'tgnHomeV69Styles', 'tgnHomeV70Styles',
    'tgnHomeV71Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV71Styles';
  style.textContent = `
    :root {
      --tgn-bg-bottle: #04140e;
      --tgn-surface-top: rgba(12, 50, 36, 0.9);
      --tgn-surface-bot: rgba(5, 25, 18, 0.97);
      --tgn-card-top: #0d3a29;
      --tgn-card-bot: #051d14;
      --tgn-pearl: #f3f7f5;
      --tgn-platinum: #dce5e0;
      --tgn-silver-soft: #c0d1c8;
      --tgn-sage-muted: #9eb5a9;
      --tgn-sage-dim: #8aa396;
      --tgn-gold-bright: #f3dc9e;
      --tgn-gold-mid: #cca454;
      --tgn-gold-deep: #9e792e;
      --tgn-panel-border: rgba(204, 164, 84, 0.28);
      --tgn-border-soft: rgba(220, 229, 224, 0.16);
      --tgn-hairline: rgba(220, 229, 224, 0.11);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-140%) skewX(-22deg); }
      45%, 100% { transform: translateX(260%) skewX(-22deg); }
    }

    body:has(.tgn-v71-wrap),
    body:has(.tgn-v71-wrap) button,
    body:has(.tgn-v71-wrap) input,
    body:has(.tgn-v71-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    body:has(.tgn-v71-wrap) {
      background-color: var(--tgn-bg-bottle) !important;
      color: var(--tgn-platinum) !important;
      background-image:
        radial-gradient(ellipse 82% 46% at 50% 0%, rgba(18, 102, 72, 0.4) 0%, transparent 65%),
        radial-gradient(ellipse 52% 40% at 92% 38%, rgba(204, 164, 84, 0.1) 0%, transparent 60%),
        radial-gradient(ellipse 62% 46% at 8% 88%, rgba(13, 72, 51, 0.38) 0%, transparent 66%) !important;
    }

    /* Zharmonizowanie górnego paska */
    body:has(.tgn-v71-wrap) #tgnMainHeader.tgn-hdr-3d {
      background:
        radial-gradient(ellipse 40% 130% at 8% 0%, rgba(20, 108, 76, 0.3), transparent 70%),
        rgba(4, 20, 14, 0.92) !important;
      border-bottom: 1px solid rgba(204, 164, 84, 0.22) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.52) !important;
    }
    body:has(.tgn-v71-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(204, 164, 84, 0.32), rgba(7, 38, 27, 0.98)) !important;
      border-color: rgba(204, 164, 84, 0.65) !important;
      box-shadow: 0 0 16px rgba(204, 164, 84, 0.2) !important;
    }
    body:has(.tgn-v71-wrap) .tgn-hdr-brand strong,
    body:has(.tgn-v71-wrap) .tgn-hdr-user-meta strong { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v71-wrap) .tgn-hdr-user-meta span:not(.admin-tag) { color: var(--tgn-gold-bright) !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-brand span { letter-spacing: 2px !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-avatar-ring:not(.is-admin) { border-color: rgba(204, 164, 84, 0.72) !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-online-dot { background: #26b880 !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-search-box {
      background: rgba(12, 58, 41, 0.44) !important;
      border-color: rgba(220, 229, 224, 0.18) !important;
    }
    body:has(.tgn-v71-wrap) .tgn-hdr-search-box input { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-search-box input::placeholder { color: var(--tgn-sage-muted) !important; }
    body:has(.tgn-v71-wrap) .tgn-hdr-icon-btn {
      color: var(--tgn-platinum) !important;
      border-color: rgba(220, 229, 224, 0.18) !important;
      background: rgba(255, 255, 255, 0.05) !important;
    }
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn { color: var(--tgn-silver-soft) !important; }
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn svg { color: var(--tgn-sage-muted) !important; }
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn:hover,
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-bright) !important;
      filter: drop-shadow(0 0 6px rgba(204, 164, 84, 0.55)) !important;
    }
    body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-bright), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 10px rgba(204, 164, 84, 0.72) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-bright), var(--tgn-gold-mid)) !important;
        color: #061d14 !important;
        border-color: var(--tgn-gold-bright) !important;
      }
      body:has(.tgn-v71-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #061d14 !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v71-wrap) {
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 clamp(0.75rem, 1.5vw, 1.35rem) 1.5rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v71-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 1.8rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      position: relative;
      z-index: 2;
    }

    /* =====================================================================
       1. KINOWY HERO FLAGOWY
       ===================================================================== */
    .tgn-v71-hero {
      position: relative;
      overflow: hidden;
      min-height: 350px;
      display: flex;
      align-items: center;
      background: #051b12;
    }
    @media (min-width: 769px) {
      .tgn-v71-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 1.9rem 1.35rem 4.15rem;
      }
    }

    .tgn-v71-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 65% 33%;
      filter: contrast(1.06) saturate(1.06) brightness(0.94); z-index: 0;
    }
    .tgn-v71-hero-light {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 35%, rgba(235, 200, 130, 0.25) 0%, transparent 65%),
        radial-gradient(ellipse 40% 55% at 12% 20%, rgba(18, 102, 72, 0.34) 0%, transparent 68%);
    }
    .tgn-v71-hero-vignette {
      position: absolute; inset: 0; z-index: 2; pointer-events: none;
      background:
        linear-gradient(96deg, rgba(4, 20, 14, 0.95) 0%, rgba(5, 24, 17, 0.78) 38%, rgba(5, 24, 17, 0.14) 68%, rgba(4, 20, 14, 0.45) 100%),
        linear-gradient(180deg, rgba(4, 20, 14, 0.34) 0%, transparent 22%, rgba(4, 20, 14, 0.18) 64%, rgba(4, 20, 14, 0.99) 100%);
    }

    .tgn-v71-hero-inner {
      position: relative; z-index: 4; width: 100%; max-width: 1420px; margin: 0 auto;
      padding: 0 0.35rem;
      display: flex; align-items: flex-end; justify-content: space-between; gap: 1.2rem;
      box-sizing: border-box;
    }
    .tgn-v71-hero-content { max-width: 660px; min-width: 0; }

    .tgn-v71-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.72rem; font-weight: 700; letter-spacing: 3.1px;
      text-transform: uppercase; color: var(--tgn-gold-bright); margin-bottom: 0.45rem;
    }
    .tgn-v71-eyebrow::before {
      content: ""; width: 22px; height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-deep), var(--tgn-gold-bright));
    }

    .tgn-v71-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.3rem, 3.85vw, 3.6rem);
      font-weight: 700; line-height: 1.06; letter-spacing: -0.4px;
      color: var(--tgn-pearl);
      margin: 0 0 1.18rem 0; text-transform: none !important;
      text-shadow: 0 5px 24px rgba(0, 0, 0, 0.76);
    }

    .tgn-v71-hero-actions {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.08rem;
    }

    /* Flagowy przycisk CTA ze szczotkowanego złota */
    .tgn-v71-cta-gold {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #f4dfa6 0%, #cca454 54%, #a17b2f 100%);
      color: #061d14; border: 1px solid rgba(244, 223, 166, 0.78);
      border-radius: 999px; padding: 0.76rem 1.65rem;
      font-size: 0.86rem; font-weight: 800; letter-spacing: 0.2px;
      cursor: pointer; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
      box-shadow: 0 0 26px rgba(204, 164, 84, 0.34), 0 10px 24px rgba(0, 0, 0, 0.46), inset 0 1px 1px rgba(255, 246, 220, 0.68);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v71-cta-gold::after {
      content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 248, 225, 0.45), transparent);
      animation: tgnGoldShimmer 5.5s infinite ease-in-out; pointer-events: none;
    }
    .tgn-v71-cta-gold:hover {
      transform: translateY(-2px); filter: brightness(1.06);
      box-shadow: 0 0 36px rgba(243, 220, 158, 0.54), 0 14px 28px rgba(0, 0, 0, 0.55);
    }

    .tgn-v71-members {
      display: inline-flex; align-items: center; gap: 0.58rem;
      background: rgba(5, 24, 17, 0.74); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(220, 229, 224, 0.22);
      padding: 0.28rem 0.92rem 0.28rem 0.34rem; border-radius: 999px;
    }
    .tgn-v71-avatars { display: flex; align-items: center; }
    .tgn-v71-avatars img {
      width: 29px; height: 29px; border-radius: 50%; object-fit: cover;
      border: 2px solid var(--tgn-gold-mid); margin-left: -8px; background: #0c3b2a;
    }
    .tgn-v71-avatars img:first-child { margin-left: 0; }
    .tgn-v71-members span { font-size: 0.77rem; font-weight: 700; color: var(--tgn-pearl); }

    .tgn-v71-trust-row {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1.15rem;
      padding-top: 0.68rem; border-top: 1px solid rgba(220, 229, 224, 0.16);
    }
    .tgn-v71-trust-item { display: inline-flex; align-items: center; gap: 6px; font-size: 0.75rem; color: var(--tgn-platinum); font-weight: 500; }
    .tgn-v71-trust-item strong { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v71-trust-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--tgn-gold-mid); opacity: 0.85; }

    .tgn-v71-script-quote {
      font-family: var(--tgn-font-display) !important; font-style: italic; font-weight: 500;
      font-size: clamp(1.25rem, 1.85vw, 1.72rem); letter-spacing: 0.35px;
      color: rgba(243, 220, 158, 0.92);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85); pointer-events: none;
      margin-bottom: 0.2rem; padding-right: 0.45rem; white-space: nowrap; flex-shrink: 0;
    }

    /* =====================================================================
       2. LEWITUJĄCY PASEK 5 MODUŁÓW
       ===================================================================== */
    .tgn-v71-dock {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.8rem;
      position: relative; z-index: 5;
    }
    @media (min-width: 769px) { .tgn-v71-dock { margin-top: -2.95rem; } }

    .tgn-v71-dock-card {
      position: relative;
      background:
        radial-gradient(circle at 15% 50%, rgba(24, 128, 90, 0.24), transparent 62%),
        linear-gradient(158deg, rgba(12, 55, 39, 0.94), rgba(5, 25, 18, 0.98));
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(204, 164, 84, 0.3); border-top-color: rgba(220, 229, 224, 0.28);
      border-radius: 14px; padding: 0.8rem 0.95rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; min-width: 0;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.52), 0 0 20px rgba(18, 108, 76, 0.16), inset 0 1px 0 rgba(220, 229, 224, 0.1);
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v71-dock-card:hover {
      transform: translateY(-3px);
      border-color: rgba(243, 220, 158, 0.78);
      background:
        radial-gradient(circle at 18% 50%, rgba(204, 164, 84, 0.2), transparent 65%),
        linear-gradient(158deg, rgba(16, 72, 52, 0.96), rgba(7, 34, 24, 0.98));
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.6), 0 0 24px rgba(204, 164, 84, 0.22);
    }
    .tgn-v71-dock-left { display: flex; align-items: center; gap: 0.7rem; min-width: 0; }
    .tgn-v71-dock-ico {
      width: 36px; height: 36px; border-radius: 10px;
      background: rgba(204, 164, 84, 0.12); border: 1px solid rgba(204, 164, 84, 0.45);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v71-dock-ico svg { width: 18px; height: 18px; }
    .tgn-v71-dock-txt { min-width: 0; }
    .tgn-v71-dock-txt strong { display: block; font-size: 0.87rem; font-weight: 700; color: var(--tgn-pearl); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v71-dock-txt span { display: block; font-size: 0.69rem; color: var(--tgn-silver-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v71-dock-chev { color: rgba(204, 164, 84, 0.75); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v71-dock-card:hover .tgn-v71-dock-chev { color: var(--tgn-gold-bright); transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO — PRZESTRONNA GIEŁDA C2C I SKLEP + CZYTELNA PRAWA KOLUMNA
       ===================================================================== */
    .tgn-v71-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.15fr) minmax(0, 1fr);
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

    .tgn-v71-mob-subbar { display: none; }
    .tgn-v71-desk-only  { display: inline-flex; }

    .tgn-v71-panel {
      position: relative;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(24, 128, 90, 0.18), transparent 58%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-border-soft); border-top-color: rgba(220, 229, 224, 0.24);
      border-radius: 18px; padding: 1.25rem 1.35rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(18, 108, 76, 0.14), inset 0 1px 0 rgba(220, 229, 224, 0.08);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;
    }
    .tgn-v71-panel::before,
    .tgn-v71-cal-card::before,
    .tgn-v71-feature-card::before {
      content: ""; position: absolute; top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(204, 164, 84, 0.58), rgba(243, 247, 245, 0.65), rgba(204, 164, 84, 0.58), transparent);
      z-index: 4; pointer-events: none;
    }
    .tgn-v71-panel.gold-accent {
      border-color: var(--tgn-panel-border);
      background:
        radial-gradient(ellipse 55% 48% at 0% 0%, rgba(204, 164, 84, 0.12), transparent 56%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
    }
    .tgn-v71-panel.rank-rich {
      background:
        radial-gradient(ellipse 80% 70% at 96% 96%, rgba(24, 128, 90, 0.32) 0%, transparent 72%),
        radial-gradient(ellipse 50% 45% at 0% 0%, rgba(204, 164, 84, 0.1), transparent 55%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
    }

    .tgn-v71-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.6rem; flex-wrap: nowrap; margin-bottom: 0.95rem; min-width: 0;
    }
    .tgn-v71-head-right { display: inline-flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }
    .tgn-v71-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1.12rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: var(--tgn-pearl) !important; margin: 0 !important;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
    }
    .tgn-v71-panel-title .ico { color: var(--tgn-gold-bright); display: inline-flex; flex-shrink: 0; }
    .tgn-v71-panel-title small { font-size: 0.84rem; font-weight: 400; color: var(--tgn-silver-soft); }

    /* Jednolite szczotkowane złote przyciski dla wszystkich sekcji (Cała giełda, Zobacz sklep, Pełny, Zobacz wszystkie) */
    .tgn-v71-gold-pill {
      background: linear-gradient(135deg, #f4dfa6 0%, #cca454 55%, #a88032 100%);
      color: #061d14;
      border: 1px solid rgba(244, 223, 166, 0.75);
      border-radius: 999px;
      padding: 0.38rem 0.98rem;
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.1px;
      cursor: pointer;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      box-shadow: 0 0 16px rgba(204, 164, 84, 0.24), 0 5px 14px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 248, 224, 0.65);
      transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
    }
    .tgn-v71-gold-pill:hover {
      transform: translateY(-1px);
      filter: brightness(1.07);
      box-shadow: 0 0 24px rgba(243, 220, 158, 0.44), 0 8px 18px rgba(0, 0, 0, 0.44);
    }

    .tgn-v71-outline-pill {
      background: rgba(204, 164, 84, 0.12);
      border: 1px solid rgba(243, 220, 158, 0.46);
      color: var(--tgn-gold-bright);
      border-radius: 999px;
      padding: 0.4rem 0.95rem;
      font-size: 0.75rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: 0.18s;
    }
    .tgn-v71-outline-pill:hover {
      background: linear-gradient(135deg, #f4dfa6, #cca454);
      color: #061d14;
      border-color: #f4dfa6;
    }

    .tgn-v71-switch {
      display: inline-flex; background: rgba(4, 20, 14, 0.74);
      border: 1px solid rgba(204, 164, 84, 0.32); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v71-sw-btn {
      background: transparent; border: none; color: var(--tgn-silver-soft); font-size: 0.74rem;
      font-weight: 700; padding: 0.3rem 0.86rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v71-sw-btn.active {
      background: linear-gradient(135deg, #f4dfa6, #cca454); color: #061d14; font-weight: 800;
    }

    /* =====================================================================
       4. POWIĘKSZONE, ULTRA-CZYTELNE KARTY GIEŁDY C2C I SKLEPU GOLFOWEGO
       ===================================================================== */
    .tgn-v71-track-wrap { position: relative; display: flex; align-items: stretch; flex: 1; }
    .tgn-v71-track {
      display: flex; gap: 0.92rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 3px 2px 6px;
    }
    .tgn-v71-track::-webkit-scrollbar { display: none; }

    .tgn-v71-card {
      flex: 0 0 calc((100% - 2.76rem) / 4);
      min-width: 205px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, var(--tgn-card-top) 0%, var(--tgn-card-bot) 100%);
      border: 1px solid rgba(220, 229, 224, 0.18);
      border-radius: 16px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.52);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v71-card:hover {
      transform: translateY(-4px);
      border-color: rgba(243, 220, 158, 0.76);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.66), 0 0 26px rgba(204, 164, 84, 0.22);
    }

    /* Większe, czystsze okno zdjęcia — sprzęt prezentuje się wyraźnie od razu */
    .tgn-v71-img-stage {
      width: 100%; height: 200px;
      background:
        radial-gradient(ellipse 78% 74% at 50% 44%, #dce3df 0%, #aebcb5 58%, #63796f 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(220, 229, 224, 0.18);
      box-shadow: inset 0 0 20px rgba(4, 20, 14, 0.36);
    }
    .tgn-v71-img-stage::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(4, 20, 14, 0.08) 0%, transparent 32%, rgba(5, 24, 17, 0.22) 100%);
      pointer-events: none;
    }
    .tgn-v71-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 8px;
      mix-blend-mode: multiply; filter: contrast(1.06); transition: transform 0.3s ease;
    }
    .tgn-v71-card:hover .tgn-v71-img-stage img { transform: scale(1.07); }

    .tgn-v71-badge {
      position: absolute; top: 9px; left: 9px; z-index: 2;
      background: rgba(5, 24, 17, 0.94); color: var(--tgn-gold-bright);
      border: 1px solid rgba(204, 164, 84, 0.6);
      font-size: 0.66rem; font-weight: 800; padding: 3px 10px; border-radius: 999px;
      backdrop-filter: blur(6px);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.32);
    }
    .tgn-v71-badge.gold {
      background: linear-gradient(135deg, #f4dfa6, #cca454);
      color: #061d14; border: none; font-weight: 800;
    }
    .tgn-v71-unpin {
      position: absolute; top: 9px; right: 9px; z-index: 2;
      background: rgba(185, 28, 28, 0.92); color: #fff; border: none;
      border-radius: 6px; padding: 2px 7px; font-size: 0.6rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v71-card-body {
      padding: 0.92rem 0.96rem 0.96rem;
      display: flex; flex-direction: column; justify-content: space-between; flex: 1;
    }
    .tgn-v71-card-kicker {
      font-size: 0.67rem; font-weight: 800; letter-spacing: 0.85px; text-transform: uppercase;
      color: var(--tgn-gold-bright); margin-bottom: 0.28rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v71-card-title {
      font-size: 0.95rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.32;
      margin-bottom: 0.56rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2.6em;
    }

    /* Czysta, jednoliniowa belka szczegółów — ZERO zwalonych, podwójnych rzędów */
    .tgn-v71-specs {
      display: flex; align-items: center; gap: 0.38rem; margin-bottom: 0.72rem;
      flex-wrap: nowrap; overflow: hidden;
    }
    .tgn-v71-spec {
      font-size: 0.67rem; font-weight: 600; color: var(--tgn-platinum);
      background: rgba(4, 20, 14, 0.62);
      border: 1px solid rgba(220, 229, 224, 0.16);
      border-radius: 6px; padding: 3px 8px; white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v71-spec.gold {
      color: var(--tgn-gold-bright);
      background: rgba(204, 164, 84, 0.13);
      border-color: rgba(204, 164, 84, 0.38);
      flex-shrink: 0;
    }

    .tgn-v71-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;
      padding-top: 0.66rem; border-top: 1px solid var(--tgn-hairline); margin-top: auto;
    }
    .tgn-v71-price {
      display: flex; flex-direction: column; align-items: flex-start; gap: 2px; line-height: 1.1; min-width: 0;
    }
    .tgn-v71-price strong { font-size: 1.16rem; font-weight: 800; color: var(--tgn-gold-bright); letter-spacing: -0.25px; white-space: nowrap; }
    .tgn-v71-price span { font-size: 0.73rem; color: var(--tgn-sage-muted); text-decoration: line-through; white-space: nowrap; }

    .tgn-v71-act-btn {
      background: rgba(204, 164, 84, 0.16); border: 1px solid rgba(243, 220, 158, 0.58);
      color: var(--tgn-gold-bright); border-radius: 999px;
      padding: 0.42rem 0.84rem; font-size: 0.74rem; font-weight: 800;
      display: inline-flex; align-items: center; gap: 5px;
      cursor: pointer; flex-shrink: 0; white-space: nowrap;
      transition: 0.18s;
    }
    .tgn-v71-act-btn:hover {
      background: linear-gradient(135deg, #f4dfa6, #cca454); border-color: #f4dfa6;
      color: #061d14; transform: translateY(-1px);
    }

    .tgn-v71-next-btn {
      position: absolute; right: -6px; top: 50%; transform: translateY(-50%);
      width: 38px; height: 38px; border-radius: 50%;
      background: linear-gradient(135deg, #f4dfa6, #cca454); border: 1px solid rgba(255, 248, 224, 0.7);
      color: #061d14; display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v71-next-btn:hover { filter: brightness(1.08); transform: translateY(-50%) scale(1.07); }

    /* =====================================================================
       5. KALENDARZ 2027 (PEŁNA CZYTELNOŚĆ + ZŁOTE PRZYCISKI)
       ===================================================================== */
    .tgn-v71-cal-card {
      position: relative;
      border: 1px solid var(--tgn-panel-border); border-top-color: rgba(220, 229, 224, 0.26);
      border-radius: 18px; padding: 1.25rem 1.3rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(18, 108, 76, 0.15);
      display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;
      overflow: hidden; box-sizing: border-box; background: #07261b;
    }
    .tgn-v71-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.08) saturate(1.02) brightness(0.78); z-index: 0;
    }
    .tgn-v71-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(204, 164, 84, 0.14), transparent 52%),
        linear-gradient(112deg, rgba(5, 25, 18, 0.96) 0%, rgba(8, 38, 27, 0.88) 58%, rgba(8, 38, 27, 0.48) 100%);
    }
    .tgn-v71-cal-card > *:not(.tgn-v71-cal-bg):not(.tgn-v71-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v71-cal-body { display: flex; align-items: flex-start; gap: 0.92rem; }
    .tgn-v71-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: rgba(4, 20, 14, 0.94); border: 1px solid rgba(204, 164, 84, 0.55);
      padding: 0.58rem 0.26rem; text-align: center;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.42);
    }
    .tgn-v71-date-dow { font-size: 0.6rem; font-weight: 700; letter-spacing: 0.8px; color: var(--tgn-silver-soft); }
    .tgn-v71-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.82rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.05; margin: 2px 0; }
    .tgn-v71-date-mon { font-size: 0.68rem; font-weight: 800; color: var(--tgn-gold-bright); }

    .tgn-v71-cal-info { flex: 1; min-width: 0; }
    .tgn-v71-cal-title { font-size: 1.08rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.3; margin: 0 0 0.4rem 0; }
    .tgn-v71-cal-loc { display: flex; align-items: flex-start; gap: 6px; font-size: 0.79rem; color: var(--tgn-platinum); margin-bottom: 0.65rem; line-height: 1.38; }
    .tgn-v71-cal-loc svg { color: var(--tgn-gold-bright); flex-shrink: 0; margin-top: 2px; }
    .tgn-v71-cal-meta { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.95rem; }

    .tgn-v71-cal-btn {
      background: linear-gradient(135deg, #f4dfa6 0%, #cca454 55%, #a17b2f 100%);
      color: #061d14; border: 1px solid rgba(244, 223, 166, 0.78);
      border-radius: 999px; padding: 0.56rem 1.24rem; font-size: 0.79rem; font-weight: 800;
      cursor: pointer; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      box-shadow: 0 0 20px rgba(204, 164, 84, 0.32), 0 8px 18px rgba(0, 0, 0, 0.38);
      transition: transform 0.18s, filter 0.18s;
    }
    .tgn-v71-cal-btn:hover { filter: brightness(1.07); transform: translateY(-1px); }

    .tgn-v71-cal-next {
      background: rgba(4, 20, 14, 0.74); backdrop-filter: blur(10px);
      border: 1px solid rgba(204, 164, 84, 0.32); border-radius: 12px; padding: 0.75rem 0.9rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v71-cal-next:hover { border-color: var(--tgn-gold-bright); background: rgba(11, 52, 37, 0.8); }

    /* 6. TOP UŻYTKOWNICY (ZŁOTY PRZYCISK RANKINGU + WYRÓWNANA WYSOKOŚĆ) */
    .tgn-v71-rank-list { display: flex; flex-direction: column; margin-bottom: 0.95rem; }
    .tgn-v71-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      padding: 0.78rem 0.38rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v71-rank-row:first-child { border-top: none; }
    .tgn-v71-rank-row.me {
      margin-top: 0.42rem; padding: 0.72rem 0.8rem; border-top: none; border-radius: 11px;
      background: rgba(204, 164, 84, 0.14); border: 1px solid rgba(204, 164, 84, 0.45);
    }
    .tgn-v71-rank-left { display: flex; align-items: center; gap: 0.58rem; min-width: 0; }
    .tgn-v71-rank-num { font-size: 0.88rem; font-weight: 700; color: var(--tgn-silver-soft); width: 22px; text-align: center; }
    .tgn-v71-rank-name { font-size: 0.92rem; font-weight: 600; color: var(--tgn-pearl); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v71-rank-pts { font-size: 0.86rem; font-weight: 700; color: var(--tgn-gold-bright); white-space: nowrap; }

    /* =====================================================================
       7. FORUM GOLFOWE — WYRAŹNA TYPOGRAFIA + ZŁOTY PRZYCISK
       ===================================================================== */
    .tgn-v71-ftabs {
      display: flex; align-items: center; gap: 1.35rem; overflow-x: auto; scrollbar-width: none;
      margin-bottom: 0.55rem; border-bottom: 1px solid var(--tgn-hairline); padding-bottom: 0.14rem;
    }
    .tgn-v71-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v71-ftab {
      position: relative; background: transparent; border: none; color: var(--tgn-silver-soft);
      padding: 0.3rem 0.08rem 0.52rem; font-size: 0.82rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: color 0.18s;
    }
    .tgn-v71-ftab:hover { color: var(--tgn-pearl); }
    .tgn-v71-ftab.active { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v71-ftab.active::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px;
      background: linear-gradient(90deg, var(--tgn-gold-mid), var(--tgn-gold-bright));
      border-radius: 2px;
    }

    .tgn-v71-flist { display: flex; flex-direction: column; }
    .tgn-v71-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.85rem; padding: 0.66rem 0.48rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v71-frow:first-child { border-top: none; }
    .tgn-v71-frow:hover { background: rgba(220, 229, 224, 0.06); }
    .tgn-v71-frow-left { display: flex; align-items: center; gap: 0.85rem; min-width: 0; flex: 1; }
    .tgn-v71-fthumb { width: 60px; height: 38px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(220, 229, 224, 0.22); }
    .tgn-v71-fbody { min-width: 0; flex: 1; }
    .tgn-v71-ftitle { font-size: 0.9rem; font-weight: 600; color: var(--tgn-pearl); line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v71-fmeta { font-size: 0.72rem; color: var(--tgn-silver-soft); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v71-fmeta strong { color: var(--tgn-gold-bright); font-weight: 700; }
    .tgn-v71-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v71-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.75rem; color: var(--tgn-silver-soft); font-weight: 600; }
    .tgn-v71-fbadge { font-size: 0.66rem; font-weight: 700; padding: 3px 11px; border-radius: 999px; white-space: nowrap; min-width: 66px; text-align: center; }
    .tgn-v71-fbadge.hot { background: linear-gradient(135deg, #c9682a, #964112); color: var(--tgn-pearl); }
    .tgn-v71-fbadge.new { background: rgba(204, 164, 84, 0.18); color: var(--tgn-gold-bright); border: 1px solid rgba(243, 220, 158, 0.48); }
    .tgn-v71-fbadge.std { background: rgba(220, 229, 224, 0.12); color: var(--tgn-pearl); }

    /* =====================================================================
       8. DOLNA SEKCJA: TGN CERTIFIED PRE-OWNED + POLE MIESIĄCA
       ===================================================================== */
    .tgn-v71-bottom-duo {
      display: grid;
      grid-template-columns: 1.22fr 1fr;
      gap: 1.05rem;
      position: relative;
      z-index: 3;
    }

    .tgn-v71-feature-card {
      position: relative;
      border-radius: 18px;
      padding: 1.12rem 1.3rem;
      overflow: hidden;
      border: 1px solid var(--tgn-panel-border);
      border-top-color: rgba(220, 229, 224, 0.26);
      background:
        radial-gradient(ellipse 65% 70% at 95% 15%, rgba(204, 164, 84, 0.15), transparent 62%),
        radial-gradient(ellipse 60% 60% at 10% 95%, rgba(18, 108, 76, 0.32), transparent 65%),
        linear-gradient(160deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      box-shadow: 0 18px 38px -14px rgba(0, 0, 0, 0.7), 0 0 22px rgba(204, 164, 84, 0.08);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.7rem;
      min-width: 0;
    }

    .tgn-v71-feat-kicker {
      display: inline-flex; align-items: center; gap: 5px;
      font-size: 0.64rem; font-weight: 800; letter-spacing: 1.7px;
      text-transform: uppercase; color: var(--tgn-gold-bright);
      margin-bottom: 0.18rem;
    }
    .tgn-v71-feat-h3 {
      font-family: var(--tgn-font-display) !important;
      font-size: 1.3rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.15;
      margin: 0 0 0.25rem 0;
    }
    .tgn-v71-feat-p {
      font-size: 0.78rem; color: var(--tgn-platinum); line-height: 1.38; margin: 0;
    }

    .tgn-v71-steps {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.52rem;
    }
    .tgn-v71-step-box {
      background: rgba(4, 20, 14, 0.65);
      border: 1px solid rgba(204, 164, 84, 0.26);
      border-radius: 10px; padding: 0.52rem 0.64rem;
    }
    .tgn-v71-step-box strong {
      display: block; font-size: 0.74rem; color: var(--tgn-gold-bright);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v71-step-box span {
      display: block; font-size: 0.65rem; color: var(--tgn-platinum); line-height: 1.24;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      margin-top: 2px;
    }

    .tgn-v71-course-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center 45%;
      filter: contrast(1.08) saturate(1.04) brightness(0.78); z-index: 0;
    }
    .tgn-v71-course-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(108deg, rgba(4, 21, 15, 0.96) 0%, rgba(6, 29, 20, 0.85) 58%, rgba(6, 29, 20, 0.38) 100%);
    }
    .tgn-v71-feature-card > *:not(.tgn-v71-course-bg):not(.tgn-v71-course-overlay) {
      position: relative; z-index: 2;
    }
    .tgn-v71-course-pills { display: flex; flex-wrap: wrap; gap: 0.44rem; }
    .tgn-v71-course-pill {
      background: rgba(4, 20, 14, 0.78); backdrop-filter: blur(8px);
      border: 1px solid rgba(204, 164, 84, 0.38);
      color: var(--tgn-pearl); font-size: 0.69rem; font-weight: 700;
      padding: 0.28rem 0.72rem; border-radius: 999px;
    }

    /* 9. MODAL WYRÓŻNIANIA C2C (API zachowane) & PŁYWAJĄCY DYMEK AI/CZAT */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(2, 12, 8, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #07261b; border: 1px solid rgba(204, 164, 84, 0.48);
      border-radius: 18px; padding: 1.25rem 1.35rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(4, 20, 14, 0.68); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: var(--tgn-sage-muted); padding: 0.48rem; border-radius: 7px; font-size: 0.75rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(135deg, #f4dfa6, #cca454); color: #061d14; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.58rem; margin-bottom: 0.82rem; }
    .tgn-prom-grid label { display: block; font-size: 0.63rem; color: var(--tgn-sage-muted); text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(220, 229, 224, 0.08); border: 1px solid rgba(220, 229, 224, 0.2); border-radius: 8px; padding: 0.48rem 0.62rem; color: var(--tgn-pearl); font-size: 0.77rem; outline: none; }
    .tgn-prom-grid select option { background: #07261b; color: var(--tgn-pearl); }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(220, 229, 224, 0.06); border: 1px solid rgba(220, 229, 224, 0.14); border-radius: 10px; padding: 0.62rem 0.78rem; margin-bottom: 0.45rem; }

    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 14px !important; left: 14px !important;
      background: linear-gradient(135deg, #0b3828, #051c13) !important; color: var(--tgn-pearl) !important;
      border: 1px solid rgba(204, 164, 84, 0.55) !important; border-radius: 999px !important;
      padding: 0.5rem 0.96rem !important; font-size: 0.75rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 6px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.6) !important;
      transition: transform 0.18s, border-color 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-bright) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tgn-gold-bright); box-shadow: 0 0 8px rgba(243, 220, 158, 0.9); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 62px !important; left: 14px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #07261b; border: 1px solid rgba(204, 164, 84, 0.45);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(4, 20, 14, 0.68); border-bottom: 1px solid var(--tgn-hairline); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(220, 229, 224, 0.07); border: 1px solid var(--tgn-hairline); color: var(--tgn-sage-muted); border-radius: 8px; padding: 0.38rem; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(135deg, #f4dfa6, #cca454); color: #061d14; border-color: var(--tgn-gold-bright); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: rgba(220, 229, 224, 0.16); color: var(--tgn-pearl); border-color: rgba(220, 229, 224, 0.28); font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.46rem; }
    .tgn-pop-msg { font-size: 0.74rem; line-height: 1.4; padding: 0.46rem 0.7rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(220, 229, 224, 0.08); border-left: 3px solid var(--tgn-gold-bright); color: var(--tgn-platinum); align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(158, 181, 169, 0.1); border-left: 3px solid var(--tgn-sage-muted); color: var(--tgn-platinum); align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(204, 164, 84, 0.2); border-right: 3px solid var(--tgn-gold-bright); color: var(--tgn-pearl); align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(4, 20, 14, 0.68); border-top: 1px solid var(--tgn-hairline); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(220, 229, 224, 0.08); border: 1px solid rgba(220, 229, 224, 0.2); border-radius: 8px; padding: 0.44rem 0.62rem; color: var(--tgn-pearl); font-size: 0.75rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.74rem; font-weight: 800; cursor: pointer; }

    /* =====================================================================
       KOMPAKTOWY DESKTOP (861px – 1260px) — DUŻY SKLEP I GIEŁDA DOPEŁNIAJĄ EKRAN
       ===================================================================== */
    @media (max-width: 1260px) and (min-width: 861px) {
      #appContainer:has(.tgn-v71-wrap) { padding: 0 0.82rem 1.4rem !important; }
      .tgn-v71-wrap { gap: 0.92rem; padding: 0 0 1.4rem !important; }
      .tgn-v71-hero { min-height: 300px; padding: 1.55rem 0.82rem 3.6rem; }

      .tgn-v71-dock { margin-top: -2.65rem; gap: 0.56rem; }
      .tgn-v71-dock-card { padding: 0.68rem 0.74rem; gap: 0.42rem; }
      .tgn-v71-dock-left { gap: 0.56rem; }
      .tgn-v71-dock-ico { width: 32px; height: 32px; border-radius: 8px; }
      .tgn-v71-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v71-dock-txt strong { font-size: 0.8rem; }
      .tgn-v71-dock-txt span { font-size: 0.63rem; }
      .tgn-v71-dock-chev { display: none; }

      .tgn-v71-bento { grid-template-columns: minmax(0, 2.15fr) minmax(0, 0.98fr); gap: 0.92rem; }
      .tgn-v71-panel, .tgn-v71-cal-card { padding: 1.08rem 1.15rem; }
      .tgn-v71-panel-head { margin-bottom: 0.8rem; }
      .tgn-v71-panel-title { font-size: 1.04rem !important; }
      .tgn-v71-panel-title small { font-size: 0.77rem; }
      .tgn-v71-gold-pill { padding: 0.34rem 0.88rem; font-size: 0.72rem; }

      /* 3 duże, przestronne karty dopełniające wysokość ekranu */
      .tgn-v71-track { gap: 0.82rem; }
      .tgn-v71-card {
        flex: 0 0 calc((100% - 1.64rem) / 3);
        min-width: 192px;
      }
      .tgn-v71-img-stage { height: 192px; }
      .tgn-v71-card-body { padding: 0.84rem 0.86rem 0.88rem; }
      .tgn-v71-card-kicker { font-size: 0.64rem; }
      .tgn-v71-card-title { font-size: 0.9rem; margin-bottom: 0.5rem; }
      .tgn-v71-specs { gap: 0.34rem; margin-bottom: 0.64rem; }
      .tgn-v71-spec { font-size: 0.64rem; padding: 3px 7px; }
      .tgn-v71-price strong { font-size: 1.1rem; }
      .tgn-v71-price span { font-size: 0.7rem; }
      .tgn-v71-act-btn { padding: 0.38rem 0.74rem; font-size: 0.7rem; }

      .tgn-v71-rank-row { padding: 0.74rem 0.34rem; }
      .tgn-v71-frow { padding: 0.58rem 0.4rem; }
      .tgn-v71-fthumb { width: 56px; height: 36px; }
      .tgn-v71-ftitle { font-size: 0.86rem; }

      .tgn-v71-bottom-duo { gap: 0.92rem; }
      .tgn-v71-feature-card { padding: 0.98rem 1.14rem; gap: 0.62rem; }
      .tgn-v71-feat-h3 { font-size: 1.2rem; }
      .tgn-v71-feat-p { font-size: 0.74rem; }
    }

    @media (max-width: 860px) {
      .tgn-v71-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v71-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.75rem; flex-wrap: wrap;
      }
      .tgn-v71-desk-only { display: none !important; }
      .tgn-v71-mob-hidden { display: none !important; }
      .tgn-v71-rank-row.me { display: none; }
      .tgn-v71-card { flex: 0 0 70%; min-width: 220px; }
      .tgn-v71-bottom-duo { grid-template-columns: 1fr; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v71-wrap) { padding: 0.5rem 0.68rem 2.2rem !important; }
      .tgn-v71-wrap { gap: 0.88rem; padding: 0 0 4.5rem !important; }
      .tgn-v71-bento { gap: 0.88rem; }

      .tgn-v71-hero {
        min-height: 188px; padding: 1.2rem 1.12rem 1.24rem;
        border-radius: 16px; border: 1px solid var(--tgn-panel-border);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .tgn-v71-eyebrow { font-size: 0.6rem; letter-spacing: 2px; margin-bottom: 0.3rem; }
      .tgn-v71-eyebrow::before { width: 14px; }
      .tgn-v71-hero-h1 { font-size: 1.72rem; margin-bottom: 0.9rem; }
      .tgn-v71-hero-actions { gap: 0.6rem; margin-bottom: 0.78rem; }
      .tgn-v71-cta-gold { padding: 0.56rem 1.15rem; font-size: 0.78rem; gap: 6px; }
      .tgn-v71-members { padding: 0.22rem 0.66rem 0.22rem 0.26rem; }
      .tgn-v71-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v71-members span { font-size: 0.67rem; }
      .tgn-v71-trust-row { gap: 0.58rem; padding-top: 0.55rem; }
      .tgn-v71-trust-item { font-size: 0.64rem; }
      .tgn-v71-script-quote { display: none; }

      .tgn-v71-dock { grid-template-columns: repeat(5, 1fr); gap: 0.4rem; margin-top: 0; }
      .tgn-v71-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.58rem 0.2rem; border-radius: 12px; gap: 0.28rem;
      }
      .tgn-v71-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v71-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v71-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v71-dock-txt { width: 100%; }
      .tgn-v71-dock-txt strong { font-size: 0.64rem; }
      .tgn-v71-dock-txt span, .tgn-v71-dock-chev { display: none; }

      .tgn-v71-panel, .tgn-v71-cal-card, .tgn-v71-feature-card { padding: 0.98rem; border-radius: 15px; }
      .tgn-v71-panel-head { margin-bottom: 0.68rem; }
      .tgn-v71-panel-title { font-size: 0.98rem !important; }
      .tgn-v71-panel-title small { display: none; }
      .tgn-v71-gold-pill { padding: 0.3rem 0.78rem; font-size: 0.69rem; }

      .tgn-v71-track { gap: 0.72rem; }
      .tgn-v71-card { flex: 0 0 76%; min-width: 230px; border-radius: 14px; }
      .tgn-v71-img-stage { height: 170px; }
      .tgn-v71-card-body { padding: 0.78rem 0.84rem 0.84rem; }
      .tgn-v71-card-title { font-size: 0.9rem; }
      .tgn-v71-price strong { font-size: 1.08rem; }
      .tgn-v71-next-btn { display: none; }

      .tgn-v71-ftabs { gap: 0.95rem; margin-bottom: 0.48rem; }
      .tgn-v71-ftab { font-size: 0.75rem; padding: 0.3rem 0.05rem 0.48rem; }
      .tgn-v71-fthumb { display: none; }
      .tgn-v71-frow { padding: 0.58rem 0.18rem; gap: 0.48rem; }
      .tgn-v71-ftitle { font-size: 0.84rem; }
      .tgn-v71-fmeta { font-size: 0.66rem; }
      .tgn-v71-fstat.views { display: none; }
      .tgn-v71-fbadge { min-width: auto; font-size: 0.62rem; padding: 2px 8px; }

      .tgn-v71-date-box { width: 60px; min-width: 60px; padding: 0.44rem 0.22rem; }
      .tgn-v71-date-num { font-size: 1.48rem; }
      .tgn-v71-cal-title { font-size: 0.95rem; }
      .tgn-v71-cal-loc { font-size: 0.72rem; margin-bottom: 0.55rem; }
      .tgn-v71-cal-btn { padding: 0.46rem 0.98rem; font-size: 0.74rem; }
      .tgn-v71-cal-next { display: none; }

      .tgn-v71-feat-h3 { font-size: 1.18rem; }
      .tgn-v71-feat-p { font-size: 0.74rem; }
      .tgn-v71-steps { grid-template-columns: 1fr; gap: 0.42rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 10px !important; left: 10px !important; padding: 0.45rem 0.85rem !important; font-size: 0.71rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 54px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v71Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v71StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v71GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v71GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v71Icons = {
  cart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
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
      ? `<p style="font-size:0.78rem; color:var(--tgn-sage-muted); text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.8rem; color:var(--tgn-pearl); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v71Esc(c.name)}</strong>
              <span style="font-size:0.67rem; color:var(--tgn-sage-muted);">${_v71Esc(c.loft)} • Stan: ${_v71Esc(c.cond)} • ${_v71Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v71-gold-pill" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-pearl); font-size:0.94rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.69rem; color:var(--tgn-sage-muted);">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
          </div>
          <button type="button" style="background:rgba(220,229,224,0.12); border:none; color:var(--tgn-pearl); width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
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
              <input type="text" id="promAdCity" value="${_v71Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v71-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v71Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v71Esc(m.sender)}:</strong> ${_v71Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v71Esc(m.sender)}:</strong> ${_v71Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.83rem; color:var(--tgn-pearl);">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
        </div>
        <button type="button" style="background:rgba(220,229,224,0.12); border:none; color:var(--tgn-pearl); width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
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
        <button type="button" style="background:${isAi ? '#cca454' : '#f3f7f5'}; color:#061d14;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v71.0 (HIGH-CLARITY ROYAL BOTTLE & GOLD)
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
      { tab: 'sklep', icon: _v71Icons.cart, title: 'Sklep', sub: 'Pro Shop & CPO' },
      { tab: 'marketplace', icon: _v71Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v71Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v71Icons.flag, title: 'Pola', sub: 'Atlas pól' },
      { tab: 'profile', icon: _v71Icons.bag, title: 'Moja Torba 3D', sub: 'Twój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v71-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v71-dock-left">
          <span class="tgn-v71-dock-ico">${item.icon}</span>
          <div class="tgn-v71-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v71-dock-chev">${_v71Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v71GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v71GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v71-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v71-img-stage">
            <img src="${_v71Esc(imgUrl)}" alt="${_v71Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v71Esc(fallbackUrl)}';">
            <span class="tgn-v71-badge gold">Stan ${_v71Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v71-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v71-card-body">
            <div>
              <div class="tgn-v71-card-kicker">${_v71Esc(ad.category || 'Sprzęt')} • ${_v71Esc(ad.city)}</div>
              <div class="tgn-v71-card-title">${_v71Esc(ad.title)}</div>
              <div class="tgn-v71-specs">
                <span class="tgn-v71-spec">${_v71Esc(ad.seller)}</span>
                <span class="tgn-v71-spec gold">C2C</span>
              </div>
            </div>
            <div class="tgn-v71-card-foot">
              <div class="tgn-v71-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v71-act-btn" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v71Icons.msgSm} Napisz
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v71GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v71GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;
      const isUsed = prod.section === 'USED';
      const specLoft = prod.loft ? _v71Esc(prod.loft) : (prod.category ? _v71Esc(prod.category) : 'Pro Spec');
      const specTag = isUsed ? 'CPO 12m' : 'Trade-In • 24h';

      return `
        <div class="tgn-v71-card" onclick="${openFn}">
          <div class="tgn-v71-img-stage">
            <img src="${_v71Esc(imgUrl)}" alt="${_v71Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v71Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v71-badge">-${discPct}%</span>` : (isUsed ? `<span class="tgn-v71-badge gold">CPO</span>` : '')}
          </div>
          <div class="tgn-v71-card-body">
            <div>
              <div class="tgn-v71-card-kicker">${_v71Esc(prod.brand || 'Pro Shop')}</div>
              <div class="tgn-v71-card-title">${_v71Esc(prod.name)}</div>
              <div class="tgn-v71-specs">
                <span class="tgn-v71-spec">${specLoft}</span>
                <span class="tgn-v71-spec gold">${specTag}</span>
              </div>
            </div>
            <div class="tgn-v71-card-foot">
              <div class="tgn-v71-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v71-act-btn" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v71Icons.cartSm} Koszyk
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
      const cleanCat = _v71StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v71-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v71-fbadge new">Nowy</span>`
          : `<span class="tgn-v71-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v71-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v71-frow-left">
            <img class="tgn-v71-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v71-fbody">
              <div class="tgn-v71-ftitle">${_v71Esc(post.title)}</div>
              <div class="tgn-v71-fmeta">
                <strong>${_v71Esc(cleanCat)}</strong> • ${_v71Esc(post.date || 'Dzisiaj')} • przez ${_v71Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v71-frow-right">
            <span class="tgn-v71-fstat">${_v71Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v71-fstat views">${_v71Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v71StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v71StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#f3dc9e' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#d4ded9' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#cc915c' },
      { rank: 4, name: 'EagleHunter', pts: '8 640 pkt', crownColor: '' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v71-rank-row">
        <div class="tgn-v71-rank-left">
          <span class="tgn-v71-rank-num">${item.rank}</span>
          ${item.crownColor ? `<span style="color:${item.crownColor}; display:inline-flex;">${_v71Icons.crown}</span>` : `<span style="width:16px; display:inline-block;"></span>`}
          <span class="tgn-v71-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v71-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v71-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v71-rank-left">
          <span class="tgn-v71-rank-num" style="color:var(--tgn-gold-bright);">#14</span>
          <span class="tgn-v71-rank-name">${_v71Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v71-rank-pts" style="color:var(--tgn-pearl);">HCP ${_v71Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <div class="tgn-v71-wrap">

        <!-- 1. KINOWY HERO FLAGOWY -->
        <section class="tgn-v71-hero">
          <img
            class="tgn-v71-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v71-hero-light"></div>
          <div class="tgn-v71-hero-vignette"></div>

          <div class="tgn-v71-hero-inner">
            <div class="tgn-v71-hero-content">
              <span class="tgn-v71-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v71-hero-h1">Pasja. Sprzęt. Społeczność.</h1>

              <div class="tgn-v71-hero-actions">
                <button type="button" class="tgn-v71-cta-gold" onclick="${heroCtaAction}">
                  ${heroCtaLabel} ${_v71Icons.arrow}
                </button>
                <div class="tgn-v71-members">
                  <div class="tgn-v71-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>

              <div class="tgn-v71-trust-row">
                <span class="tgn-v71-trust-item"><strong>Trade-In</strong> wycena online</span>
                <span class="tgn-v71-trust-dot"></span>
                <span class="tgn-v71-trust-item"><strong>CPO</strong> 12 mies. gwarancji</span>
                <span class="tgn-v71-trust-dot"></span>
                <span class="tgn-v71-trust-item"><strong>Weryfikacja</strong> PGA Pro</span>
                <span class="tgn-v71-trust-dot"></span>
                <span class="tgn-v71-trust-item"><strong>Wysyłka 24h</strong> tuby DPD</span>
              </div>
            </div>

            <div class="tgn-v71-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. LEWITUJĄCY PASEK 5 MODUŁÓW -->
        <section class="tgn-v71-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO (POWIĘKSZONA GIEŁDA C2C I SKLEP + ZŁOTE PRZYCISKI) -->
        <div class="tgn-v71-bento">

          <!-- WYRÓŻNIONE C2C (BEZ PRZYCISKU WYRÓŻNIJ) -->
          <section class="tgn-v71-panel gold-accent tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v71-mob-hidden'}">
            <div>
              <div class="tgn-v71-panel-head">
                <h2 class="tgn-v71-panel-title">
                  <span class="ico">${_v71Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v71-head-right">
                  <button type="button" class="tgn-v71-gold-pill" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v71Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v71-mob-subbar">
                <div class="tgn-v71-switch">
                  <button type="button" class="tgn-v71-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v71-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v71-track-wrap">
              <div class="tgn-v71-track" id="tgnV71C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v71-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV71C2cTrack')">
                ${_v71Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 -->
          <section class="tgn-v71-cal-card tgn-area-calendar">
            <img class="tgn-v71-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v71-cal-overlay"></div>

            <div>
              <div class="tgn-v71-panel-head" style="margin-bottom:0.85rem;">
                <h2 class="tgn-v71-panel-title">
                  <span class="ico">${_v71Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v71-gold-pill" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v71Icons.arrow}
                </button>
              </div>

              <div class="tgn-v71-cal-body">
                <div class="tgn-v71-date-box">
                  <div class="tgn-v71-date-dow">SOB</div>
                  <div class="tgn-v71-date-num">${_v71Esc(evDayNum)}</div>
                  <div class="tgn-v71-date-mon">${_v71Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v71-cal-info">
                  <h3 class="tgn-v71-cal-title">${_v71Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v71-cal-loc">
                    ${_v71Icons.pin}
                    <span>${_v71Esc(nextEvent.location)}</span>
                  </div>
                  <div class="tgn-v71-cal-meta">
                    <span class="tgn-v71-spec gold">Wolne miejsca: ${nextEvent.spotsLeft || 8}</span>
                    <span class="tgn-v71-spec">TrackMan Live</span>
                  </div>
                  <button type="button" class="tgn-v71-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v71Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v71-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.61rem; font-weight:800; text-transform:uppercase; letter-spacing:0.75px; color:var(--tgn-gold-bright);">Następny turniej</span>
                <strong style="display:block; font-size:0.84rem; color:var(--tgn-pearl); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v71Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.69rem; color:var(--tgn-silver-soft);">${_v71Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-gold-bright); flex-shrink:0; display:inline-flex;">${_v71Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v71-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v71-mob-hidden' : ''}">
            <div>
              <div class="tgn-v71-panel-head">
                <h2 class="tgn-v71-panel-title">
                  <span class="ico">${_v71Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v71-gold-pill" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v71Icons.arrow}
                </button>
              </div>

              <div class="tgn-v71-mob-subbar">
                <div class="tgn-v71-switch">
                  <button type="button" class="tgn-v71-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v71-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v71-track-wrap">
              <div class="tgn-v71-track" id="tgnV71ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v71-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV71ShopTrack')">
                ${_v71Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v71-panel rank-rich tgn-area-ranking">
            <div>
              <div class="tgn-v71-panel-head" style="margin-bottom:0.7rem;">
                <h2 class="tgn-v71-panel-title">
                  <span class="ico">${_v71Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v71-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v71-gold-pill" style="width:100%; justify-content:center; padding:0.58rem;" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v71Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v71-panel tgn-area-forum">
            <div>
              <div class="tgn-v71-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v71-panel-title">
                  <span class="ico">${_v71Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v71-gold-pill" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v71Icons.arrow}
                </button>
              </div>

              <div class="tgn-v71-ftabs">
                <button type="button" class="tgn-v71-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v71-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v71-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v71-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v71-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>

        <!-- 4. DOLNA SEKCJA FLAGOWA: TGN CERTIFIED PRE-OWNED + POLE MIESIĄCA -->
        <section class="tgn-v71-bottom-duo">

          <!-- Program Trade-In & Skup CPO -->
          <div class="tgn-v71-feature-card">
            <div>
              <span class="tgn-v71-feat-kicker">${_v71Icons.bolt} TGN CERTIFIED PRE-OWNED</span>
              <h3 class="tgn-v71-feat-h3">Wymień stare kije na nowy sezon</h3>
              <p class="tgn-v71-feat-p">Wycena online w minutę, odbiór kurierem DPD i przelew 24h lub wyższy rabat na nowy sprzęt.</p>
            </div>

            <div class="tgn-v71-steps">
              <div class="tgn-v71-step-box">
                <strong>01 • Wycena 60 s</strong>
                <span>Wybierz kij z torby</span>
              </div>
              <div class="tgn-v71-step-box">
                <strong>02 • Odbiór DPD</strong>
                <span>Etykieta i serwis</span>
              </div>
              <div class="tgn-v71-step-box">
                <strong>03 • Gotówka / rabat</strong>
                <span>Przelew lub voucher</span>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
              <button type="button" class="tgn-v71-cta-gold" style="padding:0.52rem 1.24rem; font-size:0.76rem;" onclick="window.app.switchTab('cpo')">
                Wyceń swój kij (CPO) ${_v71Icons.arrow}
              </button>
              <button type="button" class="tgn-v71-outline-pill" onclick="window.app.switchTab('profile')">
                Moja Torba 3D
              </button>
            </div>
          </div>

          <!-- Pole Miesiąca — Atlas Pól -->
          <div class="tgn-v71-feature-card">
            <img class="tgn-v71-course-bg" src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1000&q=80" alt="Modry Las Golf Resort">
            <div class="tgn-v71-course-overlay"></div>

            <div>
              <span class="tgn-v71-feat-kicker">${_v71Icons.flag} POLE MIESIĄCA • ATLAS TGN</span>
              <h3 class="tgn-v71-feat-h3">Modry Las Golf Resort</h3>
              <p class="tgn-v71-feat-p">Mistrzowskie pole Gary'ego Playera — sprawdź raport greenów i zarezerwuj Tee Time.</p>
            </div>

            <div class="tgn-v71-course-pills">
              <span class="tgn-v71-course-pill">18 dołków • Par 72</span>
              <span class="tgn-v71-course-pill">Stimp 10.5 ft</span>
              <span class="tgn-v71-course-pill">Choszczno</span>
            </div>

            <div>
              <button type="button" class="tgn-v71-cta-gold" style="padding:0.52rem 1.24rem; font-size:0.76rem;" onclick="window.app.switchTab('pola')">
                Otwórz Atlas Pól ${_v71Icons.arrow}
              </button>
            </div>
          </div>

        </section>

      </div>
    `;
  }
};
