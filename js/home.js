/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v79.0 — FULL-VIEWPORT BALANCE & AUTO-TRANSLATED FORUM
   - Dopełnienie pełnej wysokości ekranu (100dvh flex) bez pustej przerwy nad stopką
   - Stopka zharmonizowana z butelkową zielenią + wolna przestrzeń dla Czat Live
   - Automatyczne tłumaczenie wątków Forum na Stronie Głównej (PL / EN / DE)
   ========================================================================= */

(function loadPremiumFontsAndStylesV79() {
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
    'tgnHomeV71Styles', 'tgnHomeV72Styles', 'tgnHomeV73Styles',
    'tgnHomeV74Styles', 'tgnHomeV75Styles', 'tgnHomeV76Styles',
    'tgnHomeV77Styles', 'tgnHomeV78Styles', 'tgnHomeV781Styles',
    'tgnHomeV79Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV79Styles';
  style.textContent = `
    :root {
      --tgn-bg-bottle: #04140e;
      --tgn-surface-top: rgba(11, 46, 33, 0.9);
      --tgn-surface-bot: rgba(5, 24, 17, 0.97);
      --tgn-card-top: #10422f;
      --tgn-card-bot: #061f15;
      --tgn-pearl: #f3f6f4;
      --tgn-satin-ivory: #ede7d8;
      --tgn-satin-hover: #f9f5eb;
      --tgn-platinum: #dce5e0;
      --tgn-silver-soft: #c2d4cb;
      --tgn-sage-muted: #95ada1;
      --tgn-sage-dim: #779084;
      --tgn-mint-accent: #7fd1ae;
      --tgn-gold-bright: #f5df9e;
      --tgn-gold-price: #f2da96;
      --tgn-gold-mid: #cca454;
      --tgn-gold-deep: #9b762d;
      --tgn-panel-border: rgba(223, 232, 227, 0.16);
      --tgn-hairline: rgba(223, 232, 227, 0.11);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-150%) skewX(-22deg); }
      48%, 100% { transform: translateX(270%) skewX(-22deg); }
    }

    body:has(.tgn-v79-wrap),
    body:has(.tgn-v79-wrap) button,
    body:has(.tgn-v79-wrap) input,
    body:has(.tgn-v79-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    /* Pełna wysokość ekranu (100dvh) bez pustej przestrzeni nad stopką */
    body:has(.tgn-v79-wrap) {
      min-height: 100dvh !important;
      display: flex !important;
      flex-direction: column !important;
      background-color: var(--tgn-bg-bottle) !important;
      color: var(--tgn-platinum) !important;
      background-image:
        radial-gradient(ellipse 82% 46% at 50% 0%, rgba(18, 102, 72, 0.4) 0%, transparent 65%),
        radial-gradient(ellipse 52% 40% at 92% 38%, rgba(204, 164, 84, 0.08) 0%, transparent 60%),
        radial-gradient(ellipse 62% 46% at 8% 88%, rgba(13, 72, 51, 0.38) 0%, transparent 66%) !important;
    }

    body:has(.tgn-v79-wrap) #tgnMainHeader.tgn-hdr-3d {
      background:
        radial-gradient(ellipse 40% 130% at 8% 0%, rgba(20, 108, 76, 0.3), transparent 70%),
        rgba(4, 20, 14, 0.92) !important;
      border-bottom: 1px solid rgba(223, 232, 227, 0.14) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.52) !important;
    }
    body:has(.tgn-v79-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(204, 164, 84, 0.28), rgba(7, 38, 27, 0.98)) !important;
      border-color: rgba(204, 164, 84, 0.58) !important;
      box-shadow: 0 0 14px rgba(204, 164, 84, 0.16) !important;
    }
    body:has(.tgn-v79-wrap) .tgn-hdr-brand strong,
    body:has(.tgn-v79-wrap) .tgn-hdr-user-meta strong { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-brand span,
    body:has(.tgn-v79-wrap) .tgn-hdr-user-meta span:not(.admin-tag) { color: var(--tgn-gold-bright) !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-brand span { letter-spacing: 2px !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-avatar-ring:not(.is-admin) { border-color: rgba(204, 164, 84, 0.65) !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-online-dot { background: #26b880 !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-search-box {
      background: rgba(12, 58, 41, 0.44) !important;
      border-color: rgba(223, 232, 227, 0.18) !important;
    }
    body:has(.tgn-v79-wrap) .tgn-hdr-search-box input { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-search-box input::placeholder { color: var(--tgn-sage-muted) !important; }
    body:has(.tgn-v79-wrap) .tgn-hdr-icon-btn {
      color: var(--tgn-platinum) !important;
      border-color: rgba(223, 232, 227, 0.18) !important;
      background: rgba(255, 255, 255, 0.05) !important;
    }
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn { color: var(--tgn-silver-soft) !important; }
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn svg { color: var(--tgn-sage-muted) !important; }
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn:hover,
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active { color: var(--tgn-pearl) !important; }
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-bright) !important;
      filter: drop-shadow(0 0 6px rgba(204, 164, 84, 0.45)) !important;
    }
    body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-bright), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 10px rgba(204, 164, 84, 0.65) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-bright), var(--tgn-gold-mid)) !important;
        color: #061d14 !important;
        border-color: var(--tgn-gold-bright) !important;
      }
      body:has(.tgn-v79-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #061d14 !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v79-wrap) {
      flex: 1 0 auto !important;
      display: flex !important;
      flex-direction: column !important;
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 clamp(0.75rem, 1.5vw, 1.35rem) 1.35rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v79-wrap {
      flex: 1 0 auto;
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0 !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.05rem;
      position: relative;
      z-index: 2;
    }

    /* Zharmonizowana stopka bez przerwy i bez kolizji z Czat Live */
    body:has(.tgn-v79-wrap) #mainFooter {
      margin-top: 0 !important;
      background: linear-gradient(180deg, rgba(4, 21, 15, 0.96), rgba(3, 15, 10, 0.99)) !important;
      border-top: 1px solid rgba(204, 164, 84, 0.22) !important;
      padding: 1.1rem 1.5rem 1.1rem 8.4rem !important;
      color: var(--tgn-silver-soft) !important;
    }
    body:has(.tgn-v79-wrap) #mainFooter strong {
      color: var(--tgn-pearl) !important;
    }
    body:has(.tgn-v79-wrap) #mainFooter a {
      color: var(--tgn-gold-bright) !important;
    }

    /* 1. HERO */
    .tgn-v79-hero {
      position: relative;
      overflow: hidden;
      min-height: 315px;
      display: flex;
      align-items: center;
      background: #051b12;
    }
    @media (min-width: 769px) {
      .tgn-v79-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 2rem 1.35rem 4rem;
      }
    }
    .tgn-v79-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 65% 33%;
      filter: contrast(1.06) saturate(1.06) brightness(0.94); z-index: 0;
    }
    .tgn-v79-hero-light {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 35%, rgba(235, 200, 130, 0.24) 0%, transparent 65%),
        radial-gradient(ellipse 40% 55% at 12% 20%, rgba(18, 102, 72, 0.34) 0%, transparent 68%);
    }
    .tgn-v79-hero-vignette {
      position: absolute; inset: 0; z-index: 2; pointer-events: none;
      background:
        linear-gradient(96deg, rgba(4, 20, 14, 0.95) 0%, rgba(5, 24, 17, 0.78) 38%, rgba(5, 24, 17, 0.14) 68%, rgba(4, 20, 14, 0.45) 100%),
        linear-gradient(180deg, rgba(4, 20, 14, 0.34) 0%, transparent 22%, rgba(4, 20, 14, 0.18) 64%, rgba(4, 20, 14, 0.99) 100%);
    }
    .tgn-v79-hero-inner {
      position: relative; z-index: 4; width: 100%; max-width: 1420px; margin: 0 auto;
      padding: 0 0.35rem;
      display: flex; align-items: flex-end; justify-content: space-between; gap: 1.2rem;
      box-sizing: border-box;
    }
    .tgn-v79-hero-content { max-width: 660px; min-width: 0; }
    .tgn-v79-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.74rem; font-weight: 700; letter-spacing: 3.1px;
      text-transform: uppercase; color: var(--tgn-gold-mid); margin-bottom: 0.45rem;
    }
    .tgn-v79-eyebrow::before {
      content: ""; width: 22px; height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-deep), var(--tgn-gold-bright));
    }
    .tgn-v79-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.1rem, 3.7vw, 3.45rem);
      font-weight: 700; line-height: 1.08; letter-spacing: -0.4px;
      color: var(--tgn-pearl);
      margin: 0 0 1.25rem 0; text-transform: none !important;
      text-shadow: 0 5px 24px rgba(0, 0, 0, 0.76);
    }
    .tgn-v79-hero-actions {
      display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 0.1rem;
    }

    .tgn-v79-cta-gold {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #f6e3ac 0%, #d3ab59 48%, #a37b2e 100%);
      color: #061d14; border: 1px solid rgba(255, 245, 214, 0.8);
      border-radius: 999px; padding: 0.76rem 1.65rem;
      font-size: 0.88rem; font-weight: 800; letter-spacing: 0.2px;
      cursor: pointer; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
      box-shadow: 0 0 26px rgba(211, 171, 89, 0.36), 0 10px 24px rgba(0, 0, 0, 0.46), inset 0 1px 1px rgba(255, 250, 232, 0.78);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v79-cta-gold::after {
      content: ""; position: absolute; top: -10%; bottom: -10%; left: 0; width: 44%;
      background: linear-gradient(90deg, transparent, rgba(255, 252, 238, 0.56), transparent);
      animation: tgnGoldShimmer 4.8s infinite ease-in-out; pointer-events: none;
    }
    .tgn-v79-cta-gold:hover {
      transform: translateY(-2px); filter: brightness(1.07);
      box-shadow: 0 0 36px rgba(246, 227, 172, 0.55), 0 14px 28px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 250, 232, 0.85);
    }
    .tgn-v79-cta-gold.sm { padding: 0.54rem 1.26rem; font-size: 0.79rem; gap: 6px; }

    .tgn-v79-members {
      display: inline-flex; align-items: center; gap: 0.58rem;
      background: rgba(5, 24, 17, 0.74); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(223, 232, 227, 0.22);
      padding: 0.28rem 0.92rem 0.28rem 0.34rem; border-radius: 999px;
    }
    .tgn-v79-avatars { display: flex; align-items: center; }
    .tgn-v79-avatars img {
      width: 29px; height: 29px; border-radius: 50%; object-fit: cover;
      border: 2px solid rgba(223, 232, 227, 0.5); margin-left: -8px; background: #0c3b2a;
    }
    .tgn-v79-avatars img:first-child { margin-left: 0; }
    .tgn-v79-members span { font-size: 0.79rem; font-weight: 700; color: var(--tgn-pearl); }

    .tgn-v79-script-quote {
      font-family: var(--tgn-font-display) !important; font-style: italic; font-weight: 500;
      font-size: clamp(1.25rem, 1.85vw, 1.72rem); letter-spacing: 0.35px;
      color: rgba(245, 223, 158, 0.9);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85); pointer-events: none;
      margin-bottom: 0.1rem; padding-right: 0.45rem; white-space: nowrap; flex-shrink: 0;
    }

    /* 2. STAŁY PASEK 5 MODUŁÓW */
    .tgn-v79-dock {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.78rem;
      position: relative; z-index: 5;
    }
    @media (min-width: 769px) { .tgn-v79-dock { margin-top: -2.95rem; } }

    .tgn-v79-dock-card {
      position: relative;
      background:
        radial-gradient(circle at 15% 50%, rgba(24, 128, 90, 0.24), transparent 62%),
        linear-gradient(158deg, rgba(12, 55, 39, 0.94), rgba(5, 25, 18, 0.98));
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(223, 232, 227, 0.2); border-top-color: rgba(223, 232, 227, 0.3);
      border-radius: 14px; padding: 0.82rem 0.94rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.52rem;
      cursor: pointer; min-width: 0;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.52), 0 0 20px rgba(18, 108, 76, 0.16), inset 0 1px 0 rgba(223, 232, 227, 0.1);
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v79-dock-card:hover {
      transform: translateY(-3px);
      border-color: rgba(245, 223, 158, 0.7);
      background:
        radial-gradient(circle at 18% 50%, rgba(204, 164, 84, 0.16), transparent 65%),
        linear-gradient(158deg, rgba(16, 72, 52, 0.96), rgba(7, 34, 24, 0.98));
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.6), 0 0 22px rgba(204, 164, 84, 0.18);
    }
    .tgn-v79-dock-left { display: flex; align-items: center; gap: 0.68rem; min-width: 0; }
    .tgn-v79-dock-ico {
      width: 36px; height: 36px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(204, 164, 84, 0.38);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v79-dock-ico svg { width: 18px; height: 18px; }
    .tgn-v79-dock-txt { min-width: 0; }
    .tgn-v79-dock-txt strong { display: block; font-size: 0.89rem; font-weight: 700; color: var(--tgn-pearl); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-dock-txt span { display: block; font-size: 0.72rem; color: var(--tgn-silver-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-dock-chev { color: var(--tgn-sage-muted); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v79-dock-card:hover .tgn-v79-dock-chev { color: var(--tgn-gold-bright); transform: translateX(3px); }

    /* 3. SIATKA BENTO — ROZCIĄGNIĘTA DO DOPEŁNIENIA WYSOKOŚCI EKRANU */
    .tgn-v79-bento {
      flex: 1 0 auto;
      display: grid;
      grid-template-columns: minmax(0, 2.18fr) minmax(0, 0.98fr);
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

    .tgn-v79-mob-subbar { display: none; }
    .tgn-v79-desk-only  { display: inline-flex; }

    .tgn-v79-panel {
      position: relative;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(24, 128, 90, 0.18), transparent 58%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-panel-border); border-top-color: rgba(223, 232, 227, 0.24);
      border-radius: 18px; padding: 1.25rem 1.35rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(18, 108, 76, 0.14), inset 0 1px 0 rgba(223, 232, 227, 0.08);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;
    }
    .tgn-v79-panel.showcase-featured {
      border-color: rgba(204, 164, 84, 0.34);
      box-shadow: 0 22px 46px -14px rgba(0, 0, 0, 0.72), 0 0 28px rgba(204, 164, 84, 0.12), inset 0 1px 0 rgba(245, 223, 158, 0.22);
    }
    .tgn-v79-panel::before,
    .tgn-v79-cal-card::before,
    .tgn-v79-feature-card::before {
      content: ""; position: absolute; top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(204, 164, 84, 0.5), rgba(243, 246, 244, 0.62), rgba(204, 164, 84, 0.5), transparent);
      z-index: 4; pointer-events: none;
    }
    .tgn-v79-panel.rank-rich {
      background:
        radial-gradient(ellipse 80% 70% at 96% 96%, rgba(24, 128, 90, 0.32) 0%, transparent 72%),
        linear-gradient(166deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
    }

    .tgn-v79-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.6rem; flex-wrap: nowrap; margin-bottom: 0.9rem; min-width: 0;
    }
    .tgn-v79-head-right { display: inline-flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }
    .tgn-v79-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1.15rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: var(--tgn-pearl) !important; margin: 0 !important;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
    }
    .tgn-v79-panel-title .ico { color: var(--tgn-gold-bright); display: inline-flex; flex-shrink: 0; }
    .tgn-v79-panel-title small { font-size: 0.84rem; font-weight: 500; color: var(--tgn-gold-bright); opacity: 0.9; }

    .tgn-v79-glass-pill {
      background: rgba(255, 255, 255, 0.06);
      color: var(--tgn-pearl);
      border: 1px solid rgba(223, 232, 227, 0.24);
      border-radius: 999px;
      padding: 0.4rem 1rem;
      font-size: 0.77rem;
      font-weight: 700;
      letter-spacing: 0.1px;
      cursor: pointer;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
    }
    .tgn-v79-glass-pill:hover {
      background: linear-gradient(135deg, #f5df9e, #cca454);
      color: #061d14;
      border-color: #f5df9e;
      transform: translateY(-1px);
    }

    .tgn-v79-switch {
      display: inline-flex; background: rgba(4, 20, 14, 0.74);
      border: 1px solid rgba(223, 232, 227, 0.2); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v79-sw-btn {
      background: transparent; border: none; color: var(--tgn-silver-soft); font-size: 0.75rem;
      font-weight: 700; padding: 0.3rem 0.86rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v79-sw-btn.active {
      background: var(--tgn-satin-ivory); color: #061d14; font-weight: 800;
    }

    /* 4. KARTY WYRÓŻNIONYCH C2C I SKLEPU */
    .tgn-v79-track-wrap { position: relative; display: flex; align-items: stretch; flex: 1; }
    .tgn-v79-track {
      display: flex; gap: 0.92rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 4px 2px 7px;
    }
    .tgn-v79-track::-webkit-scrollbar { display: none; }

    .tgn-v79-card {
      flex: 0 0 calc((100% - 2.76rem) / 4);
      min-width: 205px;
      scroll-snap-align: start;
      background:
        radial-gradient(ellipse 90% 55% at 50% 0%, rgba(245, 223, 158, 0.09), transparent 70%),
        linear-gradient(180deg, var(--tgn-card-top) 0%, var(--tgn-card-bot) 100%);
      border: 1px solid rgba(204, 164, 84, 0.42);
      border-top-color: rgba(245, 223, 158, 0.65);
      border-radius: 16px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.56), 0 0 18px rgba(204, 164, 84, 0.12), inset 0 1px 0 rgba(255, 248, 224, 0.18);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v79-card:hover {
      transform: translateY(-4px);
      border-color: var(--tgn-gold-bright);
      box-shadow: 0 20px 42px rgba(0, 0, 0, 0.68), 0 0 26px rgba(245, 223, 158, 0.24);
    }

    .tgn-v79-img-stage {
      width: 100%; height: 205px;
      background:
        radial-gradient(ellipse 72% 68% at 50% 45%, #b6c4bd 0%, #6f887c 56%, #1f3c30 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(204, 164, 84, 0.34);
      box-shadow: inset 0 0 28px rgba(4, 20, 14, 0.58);
    }
    .tgn-v79-img-stage::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(4, 20, 14, 0.16) 0%, transparent 32%, rgba(5, 24, 17, 0.36) 100%);
      pointer-events: none;
    }
    .tgn-v79-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 8px;
      mix-blend-mode: multiply;
      filter: contrast(1.13) brightness(1.05);
      transition: transform 0.3s ease;
    }
    .tgn-v79-card:hover .tgn-v79-img-stage img { transform: scale(1.08); }

    .tgn-v79-badge-left {
      position: absolute; top: 9px; left: 9px; z-index: 2;
      background: linear-gradient(135deg, #f6e3ac 0%, #cca454 100%);
      color: #061d14;
      border: 1px solid rgba(255, 250, 232, 0.8);
      font-size: 0.68rem; font-weight: 900; letter-spacing: 0.35px;
      padding: 4px 10px; border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.38);
      white-space: nowrap;
    }
    .tgn-v79-badge-right {
      position: absolute; top: 9px; right: 9px; z-index: 2;
      background: rgba(5, 24, 17, 0.94);
      color: var(--tgn-gold-bright);
      border: 1px solid rgba(204, 164, 84, 0.62);
      font-size: 0.7rem; font-weight: 800;
      padding: 4px 9px; border-radius: 999px;
      backdrop-filter: blur(6px);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
      white-space: nowrap;
    }
    .tgn-v79-unpin {
      position: absolute; bottom: 8px; right: 8px; z-index: 2;
      background: rgba(185, 28, 28, 0.92); color: #fff; border: none;
      border-radius: 6px; padding: 3px 8px; font-size: 0.64rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v79-card-body {
      padding: 0.92rem 0.96rem 0.96rem;
      display: flex; flex-direction: column; justify-content: space-between; flex: 1;
    }
    .tgn-v79-card-kicker {
      font-size: 0.7rem; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase;
      color: var(--tgn-gold-bright); margin-bottom: 0.26rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v79-card-title {
      font-size: 0.98rem; font-weight: 700; color: var(--tgn-satin-ivory); line-height: 1.32;
      margin-bottom: 0.56rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2.55em;
      transition: color 0.18s ease;
    }
    .tgn-v79-card:hover .tgn-v79-card-title { color: var(--tgn-satin-hover); }

    .tgn-v79-specs {
      display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.7rem;
      flex-wrap: nowrap; overflow: hidden;
    }
    .tgn-v79-spec {
      font-size: 0.72rem; font-weight: 600; color: var(--tgn-silver-soft);
      background: rgba(4, 20, 14, 0.68);
      border: 1px solid rgba(223, 232, 227, 0.16);
      border-radius: 7px; padding: 3px 9px; white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v79-spec.highlight {
      color: var(--tgn-satin-ivory);
      background: rgba(18, 94, 66, 0.48);
      border-color: rgba(127, 209, 174, 0.4);
      font-weight: 700;
      flex-shrink: 0;
    }

    .tgn-v79-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;
      padding-top: 0.64rem; border-top: 1px solid rgba(204, 164, 84, 0.22); margin-top: auto;
    }
    .tgn-v79-price {
      display: flex; flex-direction: column; align-items: flex-start; gap: 2px; line-height: 1.1; min-width: 0;
    }
    .tgn-v79-price strong { font-size: 1.22rem; font-weight: 800; color: var(--tgn-gold-price); letter-spacing: -0.25px; white-space: nowrap; }
    .tgn-v79-price span { font-size: 0.77rem; color: var(--tgn-sage-muted); text-decoration: line-through; white-space: nowrap; }

    .tgn-v79-act-btn {
      background: rgba(204, 164, 84, 0.14); border: 1px solid rgba(245, 223, 158, 0.48);
      color: var(--tgn-satin-ivory); border-radius: 999px;
      padding: 0.44rem 0.9rem; font-size: 0.77rem; font-weight: 700;
      display: inline-flex; align-items: center; gap: 5px;
      cursor: pointer; flex-shrink: 0; white-space: nowrap;
      transition: 0.18s;
    }
    .tgn-v79-act-btn svg { color: var(--tgn-gold-bright); transition: 0.18s; }
    .tgn-v79-act-btn:hover {
      background: linear-gradient(135deg, #f5df9e, #cca454); border-color: #f5df9e;
      color: #061d14; transform: translateY(-1px);
    }
    .tgn-v79-act-btn:hover svg { color: #061d14; }

    .tgn-v79-next-btn {
      position: absolute; right: -6px; top: 50%; transform: translateY(-50%);
      width: 38px; height: 38px; border-radius: 50%;
      background: rgba(5, 24, 17, 0.95); border: 1px solid rgba(245, 223, 158, 0.45);
      color: var(--tgn-gold-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v79-next-btn:hover {
      background: linear-gradient(135deg, #f5df9e, #cca454);
      border-color: #f5df9e; color: #061d14;
      transform: translateY(-50%) scale(1.07);
    }

    /* 5. KALENDARZ 2027 */
    .tgn-v79-cal-card {
      position: relative;
      border: 1px solid var(--tgn-panel-border); border-top-color: rgba(223, 232, 227, 0.26);
      border-radius: 18px; padding: 1.25rem 1.32rem;
      box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.68), 0 0 24px rgba(18, 108, 76, 0.15);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.95rem;
      overflow: hidden; box-sizing: border-box; background: #07261b;
    }
    .tgn-v79-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.08) saturate(1.02) brightness(0.78); z-index: 0;
    }
    .tgn-v79-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(204, 164, 84, 0.1), transparent 52%),
        linear-gradient(112deg, rgba(5, 25, 18, 0.96) 0%, rgba(8, 38, 27, 0.88) 58%, rgba(8, 38, 27, 0.48) 100%);
    }
    .tgn-v79-cal-card > *:not(.tgn-v79-cal-bg):not(.tgn-v79-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v79-cal-body { display: flex; align-items: flex-start; gap: 0.9rem; }
    .tgn-v79-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: rgba(4, 20, 14, 0.94); border: 1px solid rgba(223, 232, 227, 0.24);
      padding: 0.54rem 0.26rem; text-align: center;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.42);
    }
    .tgn-v79-date-dow { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.8px; color: var(--tgn-silver-soft); }
    .tgn-v79-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.82rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.05; margin: 2px 0; }
    .tgn-v79-date-mon { font-size: 0.7rem; font-weight: 800; color: var(--tgn-gold-bright); }

    .tgn-v79-cal-info { flex: 1; min-width: 0; }
    .tgn-v79-cal-title { font-size: 1.08rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.28; margin: 0 0 0.36rem 0; }
    .tgn-v79-cal-loc { display: flex; align-items: flex-start; gap: 6px; font-size: 0.8rem; color: var(--tgn-platinum); margin-bottom: 0.6rem; line-height: 1.36; }
    .tgn-v79-cal-loc svg { color: var(--tgn-gold-bright); flex-shrink: 0; margin-top: 2px; }
    .tgn-v79-cal-meta { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.85rem; }

    .tgn-v79-cal-next {
      background: rgba(4, 20, 14, 0.74); backdrop-filter: blur(10px);
      border: 1px solid rgba(223, 232, 227, 0.16); border-radius: 12px; padding: 0.74rem 0.88rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v79-cal-next:hover { border-color: rgba(245, 223, 158, 0.55); background: rgba(11, 52, 37, 0.8); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v79-rank-list { display: flex; flex-direction: column; margin-bottom: 0.95rem; }
    .tgn-v79-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      padding: 0.82rem 0.38rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v79-rank-row:first-child { border-top: none; }
    .tgn-v79-rank-row.me {
      margin-top: 0.42rem; padding: 0.74rem 0.82rem; border-top: none; border-radius: 11px;
      background: rgba(204, 164, 84, 0.11); border: 1px solid rgba(204, 164, 84, 0.38);
    }
    .tgn-v79-rank-left { display: flex; align-items: center; gap: 0.58rem; min-width: 0; }
    .tgn-v79-rank-num { font-size: 0.88rem; font-weight: 700; color: var(--tgn-silver-soft); width: 22px; text-align: center; }
    .tgn-v79-rank-name { font-size: 0.94rem; font-weight: 600; color: var(--tgn-pearl); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-rank-pts { font-size: 0.88rem; font-weight: 700; color: var(--tgn-platinum); white-space: nowrap; }

    /* 7. FORUM */
    .tgn-v79-ftabs {
      display: flex; align-items: center; gap: 1.35rem; overflow-x: auto; scrollbar-width: none;
      margin-bottom: 0.55rem; border-bottom: 1px solid var(--tgn-hairline); padding-bottom: 0.12rem;
    }
    .tgn-v79-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v79-ftab {
      position: relative; background: transparent; border: none; color: var(--tgn-silver-soft);
      padding: 0.3rem 0.08rem 0.5rem; font-size: 0.85rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: color 0.18s;
    }
    .tgn-v79-ftab:hover { color: var(--tgn-pearl); }
    .tgn-v79-ftab.active { color: var(--tgn-pearl); font-weight: 700; }
    .tgn-v79-ftab.active::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px;
      background: linear-gradient(90deg, var(--tgn-gold-mid), var(--tgn-gold-bright));
      border-radius: 2px;
    }

    .tgn-v79-flist { display: flex; flex-direction: column; }
    .tgn-v79-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.85rem; padding: 0.72rem 0.5rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v79-frow:first-child { border-top: none; }
    .tgn-v79-frow:hover { background: rgba(223, 232, 227, 0.06); }
    .tgn-v79-frow-left { display: flex; align-items: center; gap: 0.85rem; min-width: 0; flex: 1; }
    .tgn-v79-fthumb { width: 60px; height: 39px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(223, 232, 227, 0.22); }
    .tgn-v79-fbody { min-width: 0; flex: 1; }
    .tgn-v79-ftitle { font-size: 0.94rem; font-weight: 600; color: var(--tgn-pearl); line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-fmeta { font-size: 0.75rem; color: var(--tgn-silver-soft); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-fmeta strong { color: var(--tgn-mint-accent); font-weight: 600; }
    .tgn-v79-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v79-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.78rem; color: var(--tgn-silver-soft); font-weight: 600; }
    .tgn-v79-fbadge { font-size: 0.69rem; font-weight: 700; padding: 3px 11px; border-radius: 999px; white-space: nowrap; min-width: 68px; text-align: center; }
    .tgn-v79-fbadge.hot { background: linear-gradient(135deg, #c9682a, #964112); color: var(--tgn-pearl); }
    .tgn-v79-fbadge.new { background: rgba(18, 94, 66, 0.55); color: var(--tgn-pearl); border: 1px solid rgba(127, 209, 174, 0.45); }
    .tgn-v79-fbadge.std { background: rgba(223, 232, 227, 0.12); color: var(--tgn-pearl); }

    /* 8. DOLNA SEKCJA: GIEŁDA GRACZY C2C + POLE MIESIĄCA */
    .tgn-v79-bottom-duo {
      display: grid; grid-template-columns: 1.22fr 1fr; gap: 1.05rem;
      position: relative; z-index: 3;
    }
    .tgn-v79-feature-card {
      position: relative; border-radius: 18px; padding: 1.2rem 1.35rem; overflow: hidden;
      border: 1px solid var(--tgn-panel-border); border-top-color: rgba(223, 232, 227, 0.26);
      background:
        radial-gradient(ellipse 65% 70% at 95% 15%, rgba(204, 164, 84, 0.1), transparent 62%),
        radial-gradient(ellipse 60% 60% at 10% 95%, rgba(18, 108, 76, 0.32), transparent 65%),
        linear-gradient(160deg, var(--tgn-surface-top) 0%, var(--tgn-surface-bot) 100%);
      box-shadow: 0 18px 38px -14px rgba(0, 0, 0, 0.7);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem; min-width: 0;
    }
    .tgn-v79-feat-kicker {
      display: inline-flex; align-items: center; gap: 5px;
      font-size: 0.68rem; font-weight: 800; letter-spacing: 1.7px;
      text-transform: uppercase; color: var(--tgn-gold-mid); margin-bottom: 0.16rem;
    }
    .tgn-v79-feat-h3 {
      font-family: var(--tgn-font-display) !important;
      font-size: 1.32rem; font-weight: 700; color: var(--tgn-pearl); line-height: 1.15;
      margin: 0 0 0.24rem 0;
    }
    .tgn-v79-feat-p { font-size: 0.81rem; color: var(--tgn-platinum); line-height: 1.38; margin: 0; }

    .tgn-v79-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.55rem; }
    .tgn-v79-step-box {
      background: rgba(4, 20, 14, 0.65); border: 1px solid rgba(223, 232, 227, 0.16);
      border-radius: 10px; padding: 0.56rem 0.68rem;
    }
    .tgn-v79-step-box strong { display: block; font-size: 0.77rem; color: var(--tgn-pearl); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v79-step-box strong em { font-style: normal; color: var(--tgn-gold-bright); }
    .tgn-v79-step-box span { display: block; font-size: 0.69rem; color: var(--tgn-silver-soft); line-height: 1.24; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }

    .tgn-v79-course-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center 45%;
      filter: contrast(1.08) saturate(1.04) brightness(0.78); z-index: 0;
    }
    .tgn-v79-course-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(108deg, rgba(4, 21, 15, 0.96) 0%, rgba(6, 29, 20, 0.85) 58%, rgba(6, 29, 20, 0.38) 100%);
    }
    .tgn-v79-feature-card > *:not(.tgn-v79-course-bg):not(.tgn-v79-course-overlay) { position: relative; z-index: 2; }
    .tgn-v79-course-pills { display: flex; flex-wrap: wrap; gap: 0.44rem; }
    .tgn-v79-course-pill {
      background: rgba(4, 20, 14, 0.78); backdrop-filter: blur(8px);
      border: 1px solid rgba(223, 232, 227, 0.22); color: var(--tgn-pearl);
      font-size: 0.73rem; font-weight: 700; padding: 0.3rem 0.78rem; border-radius: 999px;
    }

    /* 9. MODAL & CZAT LIVE POPUP */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(2, 12, 8, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #07261b; border: 1px solid rgba(204, 164, 84, 0.48);
      border-radius: 18px; padding: 1.25rem 1.35rem; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(4, 20, 14, 0.68); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: var(--tgn-sage-muted); padding: 0.48rem; border-radius: 7px; font-size: 0.75rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(135deg, #f5df9e, #cca454); color: #061d14; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.58rem; margin-bottom: 0.82rem; }
    .tgn-prom-grid label { display: block; font-size: 0.65rem; color: var(--tgn-sage-muted); text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(223, 232, 227, 0.08); border: 1px solid rgba(223, 232, 227, 0.2); border-radius: 8px; padding: 0.48rem 0.62rem; color: var(--tgn-pearl); font-size: 0.78rem; outline: none; }
    .tgn-prom-grid select option { background: #07261b; color: var(--tgn-pearl); }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(223, 232, 227, 0.06); border: 1px solid rgba(223, 232, 227, 0.14); border-radius: 10px; padding: 0.62rem 0.78rem; margin-bottom: 0.45rem; }

    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 14px !important; left: 14px !important;
      background: linear-gradient(135deg, #0b3828, #051c13) !important; color: var(--tgn-pearl) !important;
      border: 1px solid rgba(223, 232, 227, 0.28) !important; border-radius: 999px !important;
      padding: 0.5rem 0.96rem !important; font-size: 0.76rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 6px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.6) !important;
      transition: transform 0.18s, border-color 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-bright) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: #26b880; box-shadow: 0 0 8px rgba(38, 184, 128, 0.9); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 62px !important; left: 14px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #07261b; border: 1px solid rgba(204, 164, 84, 0.45);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(4, 20, 14, 0.68); border-bottom: 1px solid var(--tgn-hairline); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-msgs { height: 225px; overflow-y: auto; padding: 0.75rem 0.85rem; display: flex; flex-direction: column; gap: 0.48rem; }
    .tgn-pop-msg { font-size: 0.75rem; line-height: 1.42; padding: 0.48rem 0.72rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.incoming { background: rgba(223, 232, 227, 0.08); border-left: 3px solid var(--tgn-mint-accent); color: var(--tgn-platinum); align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(204, 164, 84, 0.2); border-right: 3px solid var(--tgn-gold-bright); color: var(--tgn-pearl); align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(4, 20, 14, 0.68); border-top: 1px solid var(--tgn-hairline); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(223, 232, 227, 0.08); border: 1px solid rgba(223, 232, 227, 0.2); border-radius: 8px; padding: 0.44rem 0.62rem; color: var(--tgn-pearl); font-size: 0.76rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; }

    /* RESPONSYWNOŚĆ */
    @media (max-width: 1260px) and (min-width: 861px) {
      #appContainer:has(.tgn-v79-wrap) { padding: 0 0.8rem 1.2rem !important; }
      .tgn-v79-wrap { gap: 0.9rem; padding: 0 !important; }
      .tgn-v79-hero { min-height: 268px; padding: 1.55rem 0.8rem 3.5rem; }
      .tgn-v79-hero-h1 { margin-bottom: 1rem; }

      .tgn-v79-dock { margin-top: -2.6rem; gap: 0.54rem; }
      .tgn-v79-dock-card { padding: 0.68rem 0.74rem; gap: 0.4rem; }
      .tgn-v79-dock-left { gap: 0.54rem; }
      .tgn-v79-dock-ico { width: 32px; height: 32px; border-radius: 8px; }
      .tgn-v79-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v79-dock-txt strong { font-size: 0.83rem; }
      .tgn-v79-dock-txt span { font-size: 0.68rem; }
      .tgn-v79-dock-chev { display: none; }

      .tgn-v79-bento { grid-template-columns: minmax(0, 2.18fr) minmax(0, 0.98fr); gap: 0.9rem; }
      .tgn-v79-panel, .tgn-v79-cal-card { padding: 1.05rem 1.15rem; }
      .tgn-v79-panel-head { margin-bottom: 0.78rem; }
      .tgn-v79-panel-title { font-size: 1.06rem !important; }
      .tgn-v79-panel-title small { font-size: 0.78rem; }
      .tgn-v79-glass-pill { padding: 0.36rem 0.88rem; font-size: 0.74rem; }

      .tgn-v79-track { gap: 0.82rem; }
      .tgn-v79-card { flex: 0 0 calc((100% - 1.64rem) / 3); min-width: 192px; }
      .tgn-v79-img-stage { height: 184px; }
      .tgn-v79-badge-left { font-size: 0.63rem; padding: 3px 8px; }
      .tgn-v79-badge-right { font-size: 0.66rem; padding: 3px 8px; }
      .tgn-v79-card-body { padding: 0.8rem 0.86rem 0.84rem; }
      .tgn-v79-card-kicker { font-size: 0.67rem; }
      .tgn-v79-card-title { font-size: 0.93rem; margin-bottom: 0.46rem; }
      .tgn-v79-specs { gap: 0.34rem; margin-bottom: 0.58rem; }
      .tgn-v79-spec { font-size: 0.69rem; padding: 3px 8px; }
      .tgn-v79-price strong { font-size: 1.15rem; }
      .tgn-v79-price span { font-size: 0.73rem; }
      .tgn-v79-act-btn { padding: 0.38rem 0.76rem; font-size: 0.73rem; }

      .tgn-v79-cal-title { font-size: 1.02rem; }
      .tgn-v79-cal-loc { font-size: 0.76rem; margin-bottom: 0.55rem; }
      .tgn-v79-cal-meta { margin-bottom: 0.75rem; }
      .tgn-v79-cal-next { padding: 0.64rem 0.8rem; }

      .tgn-v79-rank-row { padding: 0.72rem 0.36rem; }
      .tgn-v79-rank-row.me { margin-top: 0.34rem; padding: 0.62rem 0.72rem; }
      .tgn-v79-rank-name { font-size: 0.9rem; }
      .tgn-v79-rank-pts { font-size: 0.85rem; }

      .tgn-v79-frow { padding: 0.64rem 0.44rem; }
      .tgn-v79-fthumb { width: 56px; height: 37px; }
      .tgn-v79-ftitle { font-size: 0.9rem; }
      .tgn-v79-fmeta { font-size: 0.72rem; }

      .tgn-v79-bottom-duo { gap: 0.9rem; }
      .tgn-v79-feature-card { padding: 1.05rem 1.2rem; gap: 0.68rem; }
      .tgn-v79-feat-h3 { font-size: 1.22rem; margin-bottom: 0.18rem; }
      .tgn-v79-feat-p { font-size: 0.77rem; line-height: 1.35; }
      .tgn-v79-step-box { padding: 0.5rem 0.6rem; }
      .tgn-v79-step-box strong { font-size: 0.74rem; }
      .tgn-v79-step-box span { font-size: 0.66rem; }
    }

    @media (max-width: 860px) {
      .tgn-v79-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v79-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.75rem; flex-wrap: wrap;
      }
      .tgn-v79-desk-only { display: none !important; }
      .tgn-v79-mob-hidden { display: none !important; }
      .tgn-v79-rank-row.me { display: none; }
      .tgn-v79-card { flex: 0 0 70%; min-width: 220px; }
      .tgn-v79-bottom-duo { grid-template-columns: 1fr; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v79-wrap) { padding: 0.5rem 0.68rem 1.6rem !important; }
      .tgn-v79-wrap { gap: 0.88rem; padding: 0 !important; }
      .tgn-v79-bento { gap: 0.88rem; }
      body:has(.tgn-v79-wrap) #mainFooter { padding: 1rem 1rem 4.2rem !important; }

      .tgn-v79-hero {
        min-height: 165px; padding: 1.15rem 1.12rem 1.2rem;
        border-radius: 16px; border: 1px solid var(--tgn-panel-border);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .tgn-v79-eyebrow { font-size: 0.62rem; letter-spacing: 2px; margin-bottom: 0.3rem; }
      .tgn-v79-eyebrow::before { width: 14px; }
      .tgn-v79-hero-h1 { font-size: 1.65rem; margin-bottom: 0.85rem; }
      .tgn-v79-hero-actions { gap: 0.6rem; }
      .tgn-v79-cta-gold { padding: 0.56rem 1.15rem; font-size: 0.78rem; gap: 6px; }
      .tgn-v79-cta-gold.sm { padding: 0.46rem 0.98rem; font-size: 0.75rem; }
      .tgn-v79-members { padding: 0.22rem 0.66rem 0.22rem 0.26rem; }
      .tgn-v79-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v79-members span { font-size: 0.69rem; }
      .tgn-v79-script-quote { display: none; }

      .tgn-v79-dock { grid-template-columns: repeat(5, 1fr); gap: 0.4rem; margin-top: 0; }
      .tgn-v79-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.58rem 0.2rem; border-radius: 12px; gap: 0.28rem;
      }
      .tgn-v79-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v79-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v79-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v79-dock-txt { width: 100%; }
      .tgn-v79-dock-txt strong { font-size: 0.66rem; }
      .tgn-v79-dock-txt span, .tgn-v79-dock-chev { display: none; }

      .tgn-v79-panel, .tgn-v79-cal-card, .tgn-v79-feature-card { padding: 0.98rem; border-radius: 15px; }
      .tgn-v79-panel-head { margin-bottom: 0.68rem; }
      .tgn-v79-panel-title { font-size: 0.98rem !important; }
      .tgn-v79-panel-title small { display: none; }
      .tgn-v79-glass-pill { padding: 0.3rem 0.76rem; font-size: 0.7rem; }

      .tgn-v79-track { gap: 0.72rem; }
      .tgn-v79-card { flex: 0 0 76%; min-width: 230px; border-radius: 14px; }
      .tgn-v79-img-stage { height: 175px; }
      .tgn-v79-badge-left { font-size: 0.64rem; padding: 3px 9px; }
      .tgn-v79-badge-right { font-size: 0.68rem; padding: 3px 9px; }
      .tgn-v79-card-body { padding: 0.78rem 0.84rem 0.84rem; }
      .tgn-v79-card-title { font-size: 0.92rem; }
      .tgn-v79-spec { font-size: 0.7rem; }
      .tgn-v79-price strong { font-size: 1.1rem; }
      .tgn-v79-next-btn { display: none; }

      .tgn-v79-ftabs { gap: 0.95rem; margin-bottom: 0.48rem; }
      .tgn-v79-ftab { font-size: 0.77rem; padding: 0.3rem 0.05rem 0.48rem; }
      .tgn-v79-fthumb { display: none; }
      .tgn-v79-frow { padding: 0.58rem 0.18rem; gap: 0.48rem; }
      .tgn-v79-ftitle { font-size: 0.86rem; }
      .tgn-v79-fmeta { font-size: 0.68rem; }
      .tgn-v79-fstat.views { display: none; }
      .tgn-v79-fbadge { min-width: auto; font-size: 0.64rem; padding: 2px 8px; }

      .tgn-v79-date-box { width: 60px; min-width: 60px; padding: 0.44rem 0.22rem; }
      .tgn-v79-date-num { font-size: 1.48rem; }
      .tgn-v79-cal-title { font-size: 0.96rem; }
      .tgn-v79-cal-loc { font-size: 0.74rem; margin-bottom: 0.55rem; }
      .tgn-v79-cal-next { display: none; }

      .tgn-v79-feat-h3 { font-size: 1.18rem; }
      .tgn-v79-feat-p { font-size: 0.75rem; }
      .tgn-v79-steps { grid-template-columns: 1fr; gap: 0.42rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 10px !important; left: 10px !important; padding: 0.45rem 0.85rem !important; font-size: 0.71rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 54px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v79T = (key, fallback) => (window.TGN_I18N && typeof window.TGN_I18N.t === 'function')
  ? window.TGN_I18N.t(key, fallback)
  : (fallback || key);

const _v79Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v79StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v79GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v79GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v79Icons = {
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
  chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`
};

// =========================================================================
// 1. WYRÓŻNIONE OGŁOSZENIA Z MARKETPLACE C2C
// =========================================================================
window.HomeFeaturedC2C = {
  storageKey: 'tgn_home_featured_c2c_v41',
  modalTab: 'NEW',

  defaultAds: [
    { id: 9001, title: 'Scotty Cameron Phantom X 5.5 (34")', category: 'Putter', price: 1550, cond: '9.5/10', seller: 'Krzysztof_SZ', city: 'Szczecin', imgUrl: '' },
    { id: 9002, title: 'Callaway Paradym Ai Smoke Max 10.5° Stiff', category: 'Driver', price: 1790, cond: '9/10', seller: 'Michal_WWA', city: 'Warszawa', imgUrl: '' },
    { id: 9003, title: 'Titleist Players 4 StaDry Golf Bag', category: 'Bag', price: 780, cond: '9/10', seller: 'Anna_Golf', city: 'Gdańsk', imgUrl: '' },
    { id: 9004, title: 'Bushnell Tour V6 Shift Slope Rangefinder', category: 'GPS / Laser', price: 1390, cond: '9.5/10', seller: 'Piotr_Krk', city: 'Kraków', imgUrl: '' }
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
    if (window.app) window.app.switchTab('home');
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
      id: Date.now(), title: `${club.name} (${club.loft || 'Standard'})`, category: '3D Bag',
      price: numPrice, cond: club.cond || '9/10', seller: u.name || 'Gracz TGN', city: u.city || 'Polska', imgUrl: club.imgUrl || ''
    });
    this.saveAds(list);
    this.closeModal();
    window.HomeComponent.showcaseTab = 'C2C';
    if (window.app) window.app.switchTab('home');
  },

  submitNewAd: function() {
    const title = document.getElementById('promAdTitle')?.value.trim();
    const price = parseInt(document.getElementById('promAdPrice')?.value, 10);
    const category = document.getElementById('promAdCat')?.value || 'Golf';
    const cond = document.getElementById('promAdCond')?.value || '9/10';
    const city = document.getElementById('promAdCity')?.value.trim() || (window.AppData?.user?.city || 'Polska');
    const imgUrl = document.getElementById('promAdImg')?.value.trim() || '';

    if (!title || !price) return;

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || {});
    const list = this.getAds();
    list.unshift({ id: Date.now(), title, category, price, cond, seller: u.name || 'Gracz TGN', city, imgUrl });
    this.saveAds(list);
    this.closeModal();
    window.HomeComponent.showcaseTab = 'C2C';
    if (window.app) window.app.switchTab('home');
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
      ? `<p style="font-size:0.78rem; color:var(--tgn-sage-muted); text-align:center; padding:1rem 0;">3D Bag empty</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.8rem; color:var(--tgn-pearl); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v79Esc(c.name)}</strong>
              <span style="font-size:0.67rem; color:var(--tgn-sage-muted);">${_v79Esc(c.loft)} • ${_v79T('c2c_cond', 'Stan')}: ${_v79Esc(c.cond)} • ${_v79Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v79-glass-pill" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">→</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-pearl); font-size:0.94rem;">${_v79T('c2c_tab', 'Wyróżnione C2C')}</strong>
          </div>
          <button type="button" style="background:rgba(223,232,227,0.12); border:none; color:var(--tgn-pearl); width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
        </div>
        <div class="tgn-prom-tabs">
          <button type="button" class="tgn-prom-tab ${isNew ? 'active' : ''}" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ New</button>
          <button type="button" class="tgn-prom-tab ${!isNew ? 'active' : ''}" onclick="window.HomeFeaturedC2C.openModal('BAG')">${_v79T('dock_bag_title', 'Moja Torba 3D')} (${bag.length})</button>
        </div>
        ${isNew ? `
          <div class="tgn-prom-grid">
            <div style="grid-column:span 2;"><label>Model *</label><input type="text" id="promAdTitle" placeholder="Titleist TSR3 10° Ventus Blue 6S"></div>
            <div><label>Category</label><select id="promAdCat"><option value="Driver">Driver</option><option value="Irons">Irons</option><option value="Wedge">Wedge</option><option value="Putter">Putter</option><option value="Bag">Bag</option></select></div>
            <div><label>PLN *</label><input type="number" id="promAdPrice" placeholder="1450"></div>
            <div><label>${_v79T('c2c_cond', 'Stan')}</label><select id="promAdCond"><option value="10/10">10/10</option><option value="9.5/10" selected>9.5/10</option><option value="9/10">9/10</option><option value="8/10">8/10</option></select></div>
            <div><label>City</label><input type="text" id="promAdCity" value="${_v79Esc(u.city || 'Szczecin')}"></div>
            <div style="grid-column:span 2;"><label>Image URL</label><input type="text" id="promAdImg" placeholder="https://..."></div>
          </div>
          <button type="button" class="tgn-v79-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">OK</button>
        ` : bagHTML}
      </div>
    `;
    ov.style.display = 'flex';
  }
};

// =========================================================================
// 2. PŁYWAJĄCY DYMEK CZAT LIVE
// =========================================================================
window.FloatingAiWidget = {
  isOpen: false,

  ensureState: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') window.ensureAllPortalDataReady();
    if (!window.AppData) window.AppData = {};
    if (!Array.isArray(window.AppData.chatMessages)) {
      window.AppData.chatMessages = [];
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v79Icons.msgSm}<span>${_v79T('chat_btn', 'Czat Live')}</span>`;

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
  open: function() { this.ensureState(); this.isOpen = true; this.sync(); },
  close: function() { this.isOpen = false; this.sync(); },

  sendQuick: function(text) {
    this.pushChatMessage(text);
  },

  pushChatMessage: function(text) {
    this.ensureState();
    const userName = (window.AppData.user && window.AppData.user.name) ? String(window.AppData.user.name).split(' ')[0] : 'Marek';
    window.AppData.chatMessages.push({ sender: userName, text, type: 'outgoing' });
    this.renderPopup();

    setTimeout(() => {
      const lang = window.TGN_I18N ? window.TGN_I18N.getLang() : 'pl';
      const reply = lang === 'de'
        ? 'Danke für deine Nachricht! Wir sind online und melden uns gleich.'
        : lang === 'en'
          ? 'Thanks for your message! Our team is online and will reply shortly.'
          : 'Dzięki za wiadomość! Jesteśmy online — za chwilę odpiszemy.';
      window.AppData.chatMessages.push({ sender: 'Tomek_PGA (Support)', text: reply, type: 'incoming' });
      if (window.FloatingAiWidget.isOpen) window.FloatingAiWidget.renderPopup();
    }, 850);
  },

  submitInput: function() {
    this.ensureState();
    const inp = document.getElementById('tgnAiPopInput');
    if (!inp || !inp.value.trim()) return;
    this.pushChatMessage(inp.value.trim());
  },

  renderPopup: function() {
    this.ensureState();
    const popup = document.getElementById('tgnFloatingAiPopup');
    if (!popup) return;

    const baseMsgs = (window.AppData.chatMessages && window.AppData.chatMessages.length > 0)
      ? window.AppData.chatMessages
      : [{ sender: 'Tomek_PGA (Support)', text: _v79T('chat_welcome'), type: 'incoming' }];

    const msgsHTML = baseMsgs.map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v79Esc(m.sender)}:</strong> ${_v79Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.84rem; color:var(--tgn-pearl);">${_v79T('chat_head')}</strong>
        </div>
        <button type="button" style="background:rgba(223,232,227,0.12); border:none; color:var(--tgn-pearl); width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
      </div>
      <div class="tgn-ai-pop-msgs" id="tgnAiPopMsgs">${msgsHTML}</div>
      <div class="tgn-ai-pop-chips">
        <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('${_v79Esc(_v79T('chat_chip_1'))}')">${_v79T('chat_chip_1')}</button>
        <button type="button" class="btn-mini-tool" onclick="window.FloatingAiWidget.sendQuick('${_v79Esc(_v79T('chat_chip_2'))}')">${_v79T('chat_chip_2')}</button>
      </div>
      <div class="tgn-ai-pop-input">
        <input type="text" id="tgnAiPopInput" placeholder="${_v79T('chat_ph')}" onkeypress="if(event.key==='Enter'){ window.FloatingAiWidget.submitInput(); }">
        <button type="button" style="background:#cca454; color:#061d14;" onclick="window.FloatingAiWidget.submitInput()">${_v79T('send_btn')}</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v79.0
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
    if (window.TGN_I18N && typeof window.TGN_I18N.applyToChrome === 'function') {
      window.TGN_I18N.applyToChrome();
    }

    const lang = window.TGN_I18N ? window.TGN_I18N.getLang() : 'pl';
    const savedSession = localStorage.getItem('tgn_user');
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || { name: 'Marek', hcp: 12.4, role: 'CLIENT' });
    const isGuest = !savedSession || Boolean(u.isGuest);
    const isAdmin = !isGuest && u.role === 'ADMIN';
    const userFirstName = String(u.name || 'Marek').split(' ')[0];

    const heroCtaLabel = isGuest ? _v79T('hero_cta_guest') : _v79T('hero_cta_user');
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
      { tab: 'sklep', icon: _v79Icons.cart, title: _v79T('dock_shop_title'), sub: _v79T('dock_shop_sub') },
      { tab: 'marketplace', icon: _v79Icons.trade, title: _v79T('dock_c2c_title'), sub: _v79T('dock_c2c_sub') },
      { tab: 'forum', icon: _v79Icons.forum, title: _v79T('dock_forum_title'), sub: _v79T('dock_forum_sub') },
      { tab: 'pola', icon: _v79Icons.flag, title: _v79T('dock_courses_title'), sub: _v79T('dock_courses_sub') },
      { tab: 'profile', icon: _v79Icons.bag, title: _v79T('dock_bag_title'), sub: _v79T('dock_bag_sub') }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v79-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v79-dock-left">
          <span class="tgn-v79-dock-ico">${item.icon}</span>
          <div class="tgn-v79-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v79-dock-chev">${_v79Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v79GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v79GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Seller').replace(/['"\\]/g, '');
      const condText = ad.cond || '9/10';
      const condLabel = `${_v79T('c2c_cond')} ${_v79Esc(condText)}`;

      return `
        <div class="tgn-v79-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v79-img-stage">
            <img src="${_v79Esc(imgUrl)}" alt="${_v79Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v79Esc(fallbackUrl)}';">
            <span class="tgn-v79-badge-left">${_v79T('c2c_badge_feat')}</span>
            <span class="tgn-v79-badge-right">${condLabel}</span>
            ${isAdmin ? `<button type="button" class="tgn-v79-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v79-card-body">
            <div>
              <div class="tgn-v79-card-kicker">${_v79Esc(ad.category || 'Golf')} • ${_v79Esc(ad.city)}</div>
              <div class="tgn-v79-card-title">${_v79Esc(ad.title)}</div>
              <div class="tgn-v79-specs">
                <span class="tgn-v79-spec highlight">${condLabel}</span>
                <span class="tgn-v79-spec">${_v79Esc(ad.seller)}</span>
              </div>
            </div>
            <div class="tgn-v79-card-foot">
              <div class="tgn-v79-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v79-act-btn" title="${_v79T('c2c_msg_tip')}" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v79Icons.msgSm} ${_v79T('c2c_msg_btn')}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v79GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v79GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;
      const specLoft = prod.loft ? _v79Esc(prod.loft) : (prod.category ? _v79Esc(prod.category) : 'Pro Spec');

      const promoBadge = discPct > 0
        ? `-${discPct}% ${_v79T('shop_badge_promo')}`
        : _v79T('shop_badge_spec');

      return `
        <div class="tgn-v79-card" onclick="${openFn}">
          <div class="tgn-v79-img-stage">
            <img src="${_v79Esc(imgUrl)}" alt="${_v79Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v79Esc(fallbackUrl)}';">
            <span class="tgn-v79-badge-left">${promoBadge}</span>
            <span class="tgn-v79-badge-right">${_v79T('shop_ship_24')}</span>
          </div>
          <div class="tgn-v79-card-body">
            <div>
              <div class="tgn-v79-card-kicker">${_v79Esc(prod.brand || 'Pro Shop')}</div>
              <div class="tgn-v79-card-title">${_v79Esc(prod.name)}</div>
              <div class="tgn-v79-specs">
                <span class="tgn-v79-spec">${specLoft}</span>
                <span class="tgn-v79-spec highlight">${_v79T('shop_tag_pro')}</span>
              </div>
            </div>
            <div class="tgn-v79-card-foot">
              <div class="tgn-v79-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v79-act-btn" title="${_v79T('shop_cart_tip')}" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v79Icons.cartSm} ${_v79T('shop_cart_btn')}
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
      const cleanCat = _v79StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v79-fbadge hot">${_v79T('forum_badge_hot')}</span>`
        : idx === 1
          ? `<span class="tgn-v79-fbadge new">${_v79T('forum_badge_new')}</span>`
          : `<span class="tgn-v79-fbadge std">${_v79T('forum_badge_std')}</span>`;

      return `
        <div class="tgn-v79-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v79-frow-left">
            <img class="tgn-v79-fthumb" src="${thumb}" alt="Thread">
            <div class="tgn-v79-fbody">
              <div class="tgn-v79-ftitle" data-tgn-auto-tr="1">${_v79Esc(post.title)}</div>
              <div class="tgn-v79-fmeta">
                <strong>${_v79Esc(cleanCat)}</strong> • ${_v79Esc(post.date || 'Today')} • ${_v79T('forum_by')} ${_v79Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v79-frow-right">
            <span class="tgn-v79-fstat">${_v79Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v79-fstat views">${_v79Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const monthMaps = {
      pl: { STY: 'STY', LUT: 'LUT', MAR: 'MAR', KWI: 'KWI', MAJ: 'MAJ', CZE: 'CZE', LIP: 'LIP', SIE: 'SIE', WRZ: 'WRZ', PAŹ: 'PAŹ', LIS: 'LIS', GRU: 'GRU' },
      en: { STY: 'JAN', LUT: 'FEB', MAR: 'MAR', KWI: 'APR', MAJ: 'MAY', CZE: 'JUN', LIP: 'JUL', SIE: 'AUG', WRZ: 'SEP', PAŹ: 'OCT', LIS: 'NOV', GRU: 'DEC' },
      de: { STY: 'JAN', LUT: 'FEB', MAR: 'MÄR', KWI: 'APR', MAJ: 'MAI', CZE: 'JUN', LIP: 'JUL', SIE: 'AUG', WRZ: 'SEP', PAŹ: 'OKT', LIS: 'NOV', GRU: 'DEZ' }
    };

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const rawMon = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const evMonthShort = (monthMaps[lang] && monthMaps[lang][rawMon]) ? monthMaps[lang][rawMon] : rawMon;
    const cleanEvTitle = _v79StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v79StripEmoji(secondEvent.title);

    const ptsLabel = _v79T('rank_pts');
    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: `12 450 ${ptsLabel}`, crownColor: '#f5df9e' },
      { rank: 2, name: 'BirdiePL', pts: `10 780 ${ptsLabel}`, crownColor: '#dfe8e3' },
      { rank: 3, name: 'TGN_Pro', pts: `9 230 ${ptsLabel}`, crownColor: '#cc915c' },
      { rank: 4, name: 'EagleHunter', pts: `8 640 ${ptsLabel}`, crownColor: '' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v79-rank-row">
        <div class="tgn-v79-rank-left">
          <span class="tgn-v79-rank-num">${item.rank}</span>
          ${item.crownColor ? `<span style="color:${item.crownColor}; display:inline-flex;">${_v79Icons.crown}</span>` : `<span style="width:16px; display:inline-block;"></span>`}
          <span class="tgn-v79-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v79-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v79-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v79-rank-left">
          <span class="tgn-v79-rank-num" style="color:var(--tgn-gold-bright);">#14</span>
          <span class="tgn-v79-rank-name">${_v79Esc(userFirstName)} ${_v79T('rank_you')}</span>
        </div>
        <span class="tgn-v79-rank-pts" style="color:var(--tgn-pearl);">HCP ${_v79Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => {
      if (window.FloatingAiWidget) window.FloatingAiWidget.sync();
      if (window.TGN_I18N) window.TGN_I18N.autoTranslateForumDOM();
    }, 30);

    return `
      <div class="tgn-v79-wrap">

        <!-- 1. HERO -->
        <section class="tgn-v79-hero">
          <img
            class="tgn-v79-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v79-hero-light"></div>
          <div class="tgn-v79-hero-vignette"></div>

          <div class="tgn-v79-hero-inner">
            <div class="tgn-v79-hero-content">
              <span class="tgn-v79-eyebrow">${_v79T('hero_eyebrow')}</span>
              <h1 class="tgn-v79-hero-h1">${_v79T('hero_title')}</h1>

              <div class="tgn-v79-hero-actions">
                <button type="button" class="tgn-v79-cta-gold" onclick="${heroCtaAction}">
                  ${heroCtaLabel} ${_v79Icons.arrow}
                </button>
                <div class="tgn-v79-members">
                  <div class="tgn-v79-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Member 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Member 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Member 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Member 4">
                  </div>
                  <span>${_v79T('hero_members')}</span>
                </div>
              </div>
            </div>

            <div class="tgn-v79-script-quote">${_v79T('hero_quote')}</div>
          </div>
        </section>

        <!-- 2. STAŁY PASEK 5 MODUŁÓW -->
        <section class="tgn-v79-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v79-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v79-panel showcase-featured tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v79-mob-hidden'}">
            <div>
              <div class="tgn-v79-panel-head">
                <h2 class="tgn-v79-panel-title">
                  <span class="ico">${_v79Icons.trade}</span>
                  ${_v79T('c2c_title')} <small>${_v79T('c2c_sub')}</small>
                </h2>
                <div class="tgn-v79-head-right">
                  <button type="button" class="tgn-v79-glass-pill" onclick="window.app.switchTab('marketplace')">
                    ${_v79T('c2c_all_btn')} ${_v79Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v79-mob-subbar">
                <div class="tgn-v79-switch">
                  <button type="button" class="tgn-v79-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">${_v79T('c2c_tab')}</button>
                  <button type="button" class="tgn-v79-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">${_v79T('shop_tab')}</button>
                </div>
              </div>
            </div>

            <div class="tgn-v79-track-wrap">
              <div class="tgn-v79-track" id="tgnV79C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v79-next-btn" aria-label="Next" onclick="window.HomeComponent.scrollTrack('tgnV79C2cTrack')">
                ${_v79Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 -->
          <section class="tgn-v79-cal-card tgn-area-calendar">
            <img class="tgn-v79-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Golf Tournament">
            <div class="tgn-v79-cal-overlay"></div>

            <div>
              <div class="tgn-v79-panel-head" style="margin-bottom:0.75rem;">
                <h2 class="tgn-v79-panel-title">
                  <span class="ico">${_v79Icons.calendar}</span>
                  ${_v79T('cal_title')}
                </h2>
                <button type="button" class="tgn-v79-glass-pill" onclick="window.app.switchTab('wydarzenia')">
                  ${_v79T('cal_all_btn')} ${_v79Icons.arrow}
                </button>
              </div>

              <div class="tgn-v79-cal-body">
                <div class="tgn-v79-date-box">
                  <div class="tgn-v79-date-dow">${_v79T('cal_dow_sat')}</div>
                  <div class="tgn-v79-date-num">${_v79Esc(evDayNum)}</div>
                  <div class="tgn-v79-date-mon">${_v79Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v79-cal-info">
                  <h3 class="tgn-v79-cal-title">${_v79Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v79-cal-loc">
                    ${_v79Icons.pin}
                    <span>${_v79Esc(nextEvent.location)}</span>
                  </div>
                  <div class="tgn-v79-cal-meta">
                    <span class="tgn-v79-spec highlight">${_v79T('cal_spots')} ${nextEvent.spotsLeft || 8}</span>
                    <span class="tgn-v79-spec">TrackMan Live</span>
                  </div>
                  <button type="button" class="tgn-v79-cta-gold sm" onclick="window.app.switchTab('wydarzenia')">
                    ${_v79Icons.calSm} ${_v79T('cal_add_btn')}
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v79-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.62rem; font-weight:800; text-transform:uppercase; letter-spacing:0.75px; color:var(--tgn-gold-mid);">${_v79T('cal_next_label')}</span>
                <strong style="display:block; font-size:0.84rem; color:var(--tgn-pearl); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v79Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.7rem; color:var(--tgn-silver-soft);">${_v79Esc(secondEvent.date)} • ${_v79T('cal_spots')} ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-silver-soft); flex-shrink:0; display:inline-flex;">${_v79Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v79-panel showcase-featured tgn-area-shop ${isC2cActiveMobile ? 'tgn-v79-mob-hidden' : ''}">
            <div>
              <div class="tgn-v79-panel-head">
                <h2 class="tgn-v79-panel-title">
                  <span class="ico">${_v79Icons.cart}</span>
                  ${_v79T('shop_title')} <small>${_v79T('shop_sub')}</small>
                </h2>
                <button type="button" class="tgn-v79-glass-pill" onclick="window.app.switchTab('sklep')">
                  ${_v79T('shop_all_btn')} ${_v79Icons.arrow}
                </button>
              </div>

              <div class="tgn-v79-mob-subbar">
                <div class="tgn-v79-switch">
                  <button type="button" class="tgn-v79-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">${_v79T('c2c_tab')}</button>
                  <button type="button" class="tgn-v79-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">${_v79T('shop_tab')}</button>
                </div>
              </div>
            </div>

            <div class="tgn-v79-track-wrap">
              <div class="tgn-v79-track" id="tgnV79ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v79-next-btn" aria-label="Next" onclick="window.HomeComponent.scrollTrack('tgnV79ShopTrack')">
                ${_v79Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v79-panel rank-rich tgn-area-ranking">
            <div>
              <div class="tgn-v79-panel-head" style="margin-bottom:0.65rem;">
                <h2 class="tgn-v79-panel-title">
                  <span class="ico">${_v79Icons.trophy}</span>
                  ${_v79T('rank_title')}
                </h2>
              </div>
              <div class="tgn-v79-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v79-glass-pill" style="width:100%; justify-content:center; padding:0.56rem;" onclick="window.app.switchTab('forum')">
              ${_v79T('rank_all_btn')} ${_v79Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v79-panel tgn-area-forum">
            <div>
              <div class="tgn-v79-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v79-panel-title">
                  <span class="ico">${_v79Icons.forum}</span>
                  ${_v79T('forum_title')}
                </h2>
                <button type="button" class="tgn-v79-glass-pill" onclick="window.app.switchTab('forum')">
                  ${_v79T('forum_all_btn')} ${_v79Icons.arrow}
                </button>
              </div>

              <div class="tgn-v79-ftabs">
                <button type="button" class="tgn-v79-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">${_v79T('forum_tab_new')}</button>
                <button type="button" class="tgn-v79-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">${_v79T('forum_tab_pop')}</button>
                <button type="button" class="tgn-v79-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">${_v79T('forum_tab_mine')}</button>
                <button type="button" class="tgn-v79-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">${_v79T('forum_tab_rep')}</button>
              </div>

              <div class="tgn-v79-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>

        <!-- 4. DOLNA SEKCJA FLAGOWA: GIEŁDA GRACZY C2C + POLE MIESIĄCA -->
        <section class="tgn-v79-bottom-duo">

          <!-- Giełda Graczy C2C -->
          <div class="tgn-v79-feature-card">
            <div>
              <span class="tgn-v79-feat-kicker">${_v79Icons.trade} ${_v79T('mkt_kicker')}</span>
              <h3 class="tgn-v79-feat-h3">${_v79T('mkt_title')}</h3>
              <p class="tgn-v79-feat-p">${_v79T('mkt_desc')}</p>
            </div>

            <div class="tgn-v79-steps">
              <div class="tgn-v79-step-box">
                <strong><em>01 •</em> ${_v79T('mkt_s1_t')}</strong>
                <span>${_v79T('mkt_s1_s')}</span>
              </div>
              <div class="tgn-v79-step-box">
                <strong><em>02 •</em> ${_v79T('mkt_s2_t')}</strong>
                <span>${_v79T('mkt_s2_s')}</span>
              </div>
              <div class="tgn-v79-step-box">
                <strong><em>03 •</em> ${_v79T('mkt_s3_t')}</strong>
                <span>${_v79T('mkt_s3_s')}</span>
              </div>
            </div>

            <div>
              <button type="button" class="tgn-v79-cta-gold sm" onclick="window.app.switchTab('marketplace')">
                ${_v79T('mkt_btn')} ${_v79Icons.arrow}
              </button>
            </div>
          </div>

          <!-- Pole Miesiąca — Atlas Pól -->
          <div class="tgn-v79-feature-card">
            <img class="tgn-v79-course-bg" src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1000&q=80" alt="Modry Las Golf Resort">
            <div class="tgn-v79-course-overlay"></div>

            <div>
              <span class="tgn-v79-feat-kicker">${_v79Icons.flag} ${_v79T('course_kicker')}</span>
              <h3 class="tgn-v79-feat-h3">Modry Las Golf Resort</h3>
              <p class="tgn-v79-feat-p">${_v79T('course_desc')}</p>
            </div>

            <div class="tgn-v79-course-pills">
              <span class="tgn-v79-course-pill">${_v79T('course_holes')}</span>
              <span class="tgn-v79-course-pill">Stimp 10.5 ft</span>
              <span class="tgn-v79-course-pill">Choszczno</span>
            </div>

            <div>
              <button type="button" class="tgn-v79-cta-gold sm" onclick="window.app.switchTab('pola')">
                ${_v79T('course_btn')} ${_v79Icons.arrow}
              </button>
            </div>
          </div>

        </section>

      </div>
    `;
  }
};
