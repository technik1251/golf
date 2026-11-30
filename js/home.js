/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v61.0 — ROYAL HERITAGE & CHAMPAGNE GOLD EDITION
   - Typografia premium: Playfair Display (Hero) + Plus Jakarta Sans (UI)
   - Autorskie kinowe tło Hero (./hero-tgn.jpg) z bezpiecznym fallbackiem
   - Głęboka butelkowa zieleń + szczotkowane szampańskie złoto + czysta biel
   - Delikatne podświetlenie paneli, shimmer na CTA, zachowany cały układ PC/Mobile
   ========================================================================= */

(function loadPremiumFontsAndStylesV61() {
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
    'tgnHomeV59Styles', 'tgnHomeV60Styles', 'tgnHomeV61Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV61Styles';
  style.textContent = `
    :root {
      --tgn-bg-bottle: #03150e;
      --tgn-bottle-deep: #072c1f;
      --tgn-bottle-mid: #0c4430;
      --tgn-bottle-rich: #126145;
      --tgn-mint-soft: #9ce0c4;
      --tgn-gold-light: #f5e2b8;
      --tgn-gold-mid: #d6b267;
      --tgn-gold-deep: #ad8438;
      --tgn-white: #ffffff;
      --tgn-panel-border: rgba(214, 178, 103, 0.22);
      --tgn-hairline: rgba(255, 255, 255, 0.1);
      --tgn-font-ui: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      --tgn-font-display: 'Playfair Display', Georgia, serif;
    }

    @keyframes tgnGoldShimmer {
      0% { transform: translateX(-140%) skewX(-22deg); }
      45%, 100% { transform: translateX(260%) skewX(-22deg); }
    }

    /* Globalne zharmonizowanie fontu, tła i górnego paska na Stronie Głównej */
    body:has(.tgn-v61-wrap),
    body:has(.tgn-v61-wrap) button,
    body:has(.tgn-v61-wrap) input,
    body:has(.tgn-v61-wrap) select {
      font-family: var(--tgn-font-ui) !important;
    }

    body:has(.tgn-v61-wrap) {
      background-color: var(--tgn-bg-bottle) !important;
      background-image:
        radial-gradient(ellipse 85% 48% at 50% 0%, rgba(20, 114, 80, 0.44) 0%, transparent 65%),
        radial-gradient(ellipse 55% 42% at 92% 36%, rgba(214, 178, 103, 0.1) 0%, transparent 60%),
        radial-gradient(ellipse 65% 48% at 10% 86%, rgba(12, 74, 53, 0.42) 0%, transparent 66%) !important;
    }

    body:has(.tgn-v61-wrap) #tgnMainHeader.tgn-hdr-3d {
      background:
        radial-gradient(ellipse 40% 130% at 8% 0%, rgba(22, 122, 86, 0.32), transparent 70%),
        rgba(4, 23, 16, 0.84) !important;
      border-bottom: 1px solid rgba(214, 178, 103, 0.2) !important;
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.5) !important;
    }
    body:has(.tgn-v61-wrap) .tgn-hdr-emblem {
      background: radial-gradient(circle at 35% 25%, rgba(214, 178, 103, 0.32), rgba(7, 42, 30, 0.98)) !important;
      border-color: rgba(214, 178, 103, 0.65) !important;
      box-shadow: 0 0 18px rgba(214, 178, 103, 0.24), 0 4px 14px rgba(0, 0, 0, 0.45) !important;
    }
    body:has(.tgn-v61-wrap) .tgn-hdr-brand span {
      color: var(--tgn-gold-light) !important;
      letter-spacing: 2px !important;
    }
    body:has(.tgn-v61-wrap) .tgn-hdr-user-meta span:not(.admin-tag) {
      color: var(--tgn-gold-light) !important;
    }
    body:has(.tgn-v61-wrap) .tgn-hdr-avatar-ring:not(.is-admin) {
      border-color: rgba(214, 178, 103, 0.72) !important;
    }
    body:has(.tgn-v61-wrap) .tgn-hdr-online-dot {
      background: #28c28a !important;
    }
    body:has(.tgn-v61-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
      color: #ffffff !important;
    }
    body:has(.tgn-v61-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
      color: var(--tgn-gold-light) !important;
      filter: drop-shadow(0 0 6px rgba(214, 178, 103, 0.55)) !important;
    }
    body:has(.tgn-v61-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after {
      background: linear-gradient(90deg, transparent, var(--tgn-gold-mid), var(--tgn-gold-light), var(--tgn-gold-mid), transparent) !important;
      box-shadow: 0 0 12px rgba(214, 178, 103, 0.75) !important;
    }
    @media (max-width: 919px) {
      body:has(.tgn-v61-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active {
        background: linear-gradient(135deg, var(--tgn-gold-light), var(--tgn-gold-mid)) !important;
        color: #062117 !important;
        border-color: var(--tgn-gold-light) !important;
      }
      body:has(.tgn-v61-wrap) #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg {
        color: #062117 !important;
        filter: none !important;
      }
    }

    #appContainer:has(.tgn-v61-wrap) {
      max-width: 1460px !important;
      width: 100% !important;
      padding: 0 1.25rem 2.5rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v61-wrap {
      max-width: 1420px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 3.6rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
      position: relative;
      z-index: 2;
    }

    /* 0. DELIKATNA POŚWIATA W TLE */
    .tgn-v61-bg-fx {
      position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
    }
    .tgn-v61-orb { position: absolute; border-radius: 50%; filter: blur(95px); }
    .tgn-v61-orb.orb-1 {
      width: 620px; height: 460px; top: 8%; left: -120px;
      background: radial-gradient(circle, rgba(22, 128, 88, 0.44), transparent 72%);
    }
    .tgn-v61-orb.orb-2 {
      width: 520px; height: 420px; top: 38%; right: -120px;
      background: radial-gradient(circle, rgba(214, 178, 103, 0.14), transparent 70%);
    }
    .tgn-v61-orb.orb-3 {
      width: 640px; height: 400px; bottom: -80px; left: 22%;
      background: radial-gradient(circle, rgba(24, 134, 94, 0.32), transparent 72%);
    }
    .tgn-v61-bg-waves { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.42; }

    /* =====================================================================
       1. KINOWY HERO FLAGOWY (PLAYFAIR DISPLAY + SZCZOTKOWANE ZŁOTO)
       ===================================================================== */
    .tgn-v61-hero {
      position: relative;
      overflow: hidden;
      min-height: 410px;
      display: flex;
      align-items: center;
      background: #051f15;
    }
    @media (min-width: 769px) {
      .tgn-v61-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 2.6rem 1.25rem 5.2rem;
      }
    }

    .tgn-v61-hero-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 64% 35%;
      filter: contrast(1.06) saturate(1.08) brightness(0.96);
      z-index: 0;
    }
    .tgn-v61-hero-light {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        radial-gradient(ellipse 46% 62% at 68% 36%, rgba(245, 214, 152, 0.28) 0%, transparent 65%),
        radial-gradient(ellipse 40% 55% at 12% 20%, rgba(20, 114, 80, 0.36) 0%, transparent 68%);
    }
    .tgn-v61-hero-vignette {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background:
        linear-gradient(96deg, rgba(3, 21, 14, 0.94) 0%, rgba(4, 26, 18, 0.78) 38%, rgba(4, 26, 18, 0.14) 68%, rgba(3, 21, 14, 0.44) 100%),
        linear-gradient(180deg, rgba(3, 21, 14, 0.35) 0%, transparent 22%, rgba(3, 21, 14, 0.16) 64%, rgba(3, 21, 14, 0.99) 100%);
    }

    .tgn-v61-hero-inner {
      position: relative;
      z-index: 4;
      width: 100%;
      max-width: 1420px;
      margin: 0 auto;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .tgn-v61-hero-content { max-width: 660px; }

    .tgn-v61-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 3.2px;
      text-transform: uppercase;
      color: var(--tgn-gold-light);
      margin-bottom: 0.65rem;
    }
    .tgn-v61-eyebrow::before {
      content: "";
      width: 24px;
      height: 1px;
      background: linear-gradient(90deg, var(--tgn-gold-mid), var(--tgn-gold-light));
    }

    /* Szlachetny szeryfowy nagłówek — w całości biały z miękką poświatą */
    .tgn-v61-hero-h1 {
      font-family: var(--tgn-font-display) !important;
      font-size: clamp(2.4rem, 4.2vw, 3.75rem);
      font-weight: 700;
      line-height: 1.06;
      letter-spacing: -0.4px;
      color: #ffffff;
      margin: 0 0 1.55rem 0;
      text-transform: none !important;
      text-shadow: 0 0 32px rgba(245, 226, 184, 0.24), 0 6px 26px rgba(0, 0, 0, 0.72);
    }

    .tgn-v61-hero-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.1rem;
      margin-bottom: 1.4rem;
    }

    /* Flagowy przycisk CTA ze szczotkowanego złota + dyskretny shimmer */
    .tgn-v61-cta-gold {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #f6e4bc 0%, #d8b56c 52%, #b58d3d 100%);
      color: #062117;
      border: 1px solid rgba(255, 246, 224, 0.72);
      border-radius: 999px;
      padding: 0.82rem 1.75rem;
      font-size: 0.86rem;
      font-weight: 800;
      letter-spacing: 0.25px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      box-shadow:
        0 0 28px rgba(214, 178, 103, 0.42),
        0 12px 26px rgba(0, 0, 0, 0.45),
        inset 0 1px 1px rgba(255, 255, 255, 0.75);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .tgn-v61-cta-gold::after {
      content: "";
      position: absolute;
      top: 0; bottom: 0; left: 0;
      width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.48), transparent);
      animation: tgnGoldShimmer 5.5s infinite ease-in-out;
      pointer-events: none;
    }
    .tgn-v61-cta-gold:hover {
      transform: translateY(-2px);
      filter: brightness(1.06);
      box-shadow:
        0 0 38px rgba(245, 226, 184, 0.58),
        0 14px 30px rgba(0, 0, 0, 0.55);
    }

    .tgn-v61-members {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      background: rgba(6, 30, 21, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.22);
      padding: 0.3rem 0.92rem 0.3rem 0.35rem;
      border-radius: 999px;
    }
    .tgn-v61-avatars { display: flex; align-items: center; }
    .tgn-v61-avatars img {
      width: 30px; height: 30px; border-radius: 50%; object-fit: cover;
      border: 2px solid #f5e2b8; margin-left: -8px; background: #0c4430;
    }
    .tgn-v61-avatars img:first-child { margin-left: 0; }
    .tgn-v61-members span { font-size: 0.76rem; font-weight: 600; color: #ffffff; }

    /* Subtelny pasek prestiżu pod CTA */
    .tgn-v61-trust-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.25rem;
      padding-top: 0.85rem;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
    }
    .tgn-v61-trust-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.73rem;
      color: #d6e8e0;
      font-weight: 500;
    }
    .tgn-v61-trust-item strong { color: var(--tgn-gold-light); font-weight: 700; }
    .tgn-v61-trust-dot {
      width: 4px; height: 4px; border-radius: 50%; background: var(--tgn-gold-mid); opacity: 0.75;
    }

    .tgn-v61-script-quote {
      font-family: var(--tgn-font-display) !important;
      font-style: italic;
      font-weight: 500;
      font-size: 1.75rem;
      letter-spacing: 0.4px;
      color: rgba(245, 226, 184, 0.92);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85);
      pointer-events: none;
      margin-bottom: 0.3rem;
      white-space: nowrap;
    }

    /* =====================================================================
       2. LEWITUJĄCY PASEK 5 MODUŁÓW (PODŚWIETLENIE + ZŁOTY AKCENT HOVER)
       ===================================================================== */
    .tgn-v61-dock {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.9rem;
      position: relative;
      z-index: 5;
    }
    @media (min-width: 769px) {
      .tgn-v61-dock { margin-top: -3.55rem; }
    }

    .tgn-v61-dock-card {
      position: relative;
      background:
        radial-gradient(circle at 15% 50%, rgba(28, 146, 104, 0.24), transparent 62%),
        linear-gradient(158deg, rgba(11, 56, 40, 0.86), rgba(5, 29, 20, 0.95));
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(214, 178, 103, 0.24);
      border-top-color: rgba(255, 255, 255, 0.34);
      border-radius: 16px;
      padding: 0.95rem 1.05rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.7rem;
      cursor: pointer;
      min-width: 0;
      box-shadow:
        0 18px 36px rgba(0, 0, 0, 0.5),
        0 0 22px rgba(22, 128, 88, 0.18),
        inset 0 1px 0 rgba(255, 255, 255, 0.16);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
    }
    .tgn-v61-dock-card:hover {
      transform: translateY(-4px);
      border-color: rgba(245, 226, 184, 0.72);
      background:
        radial-gradient(circle at 18% 50%, rgba(214, 178, 103, 0.18), transparent 65%),
        linear-gradient(158deg, rgba(16, 76, 54, 0.94), rgba(7, 39, 28, 0.98));
      box-shadow:
        0 20px 38px rgba(0, 0, 0, 0.58),
        0 0 28px rgba(214, 178, 103, 0.22);
    }
    .tgn-v61-dock-left { display: flex; align-items: center; gap: 0.78rem; min-width: 0; }
    .tgn-v61-dock-ico {
      width: 40px; height: 40px; border-radius: 11px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(214, 178, 103, 0.38);
      color: var(--tgn-gold-light);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      box-shadow: 0 0 14px rgba(214, 178, 103, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    .tgn-v61-dock-ico svg { width: 20px; height: 20px; }
    .tgn-v61-dock-txt { min-width: 0; }
    .tgn-v61-dock-txt strong { display: block; font-size: 0.87rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-dock-txt span { display: block; font-size: 0.68rem; color: #bfd8ce; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-dock-chev { color: rgba(245, 226, 184, 0.65); flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v61-dock-card:hover .tgn-v61-dock-chev { color: #ffffff; transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO + SZLACHETNE SZKŁO Z PODŚWIETLONĄ KRAWĘDZIĄ
       ===================================================================== */
    .tgn-v61-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr);
      grid-template-areas:
        "c2c calendar"
        "shop ranking"
        "forum forum";
      gap: 1.15rem;
      align-items: stretch;
      position: relative;
      z-index: 3;
    }
    .tgn-area-c2c      { grid-area: c2c; }
    .tgn-area-shop     { grid-area: shop; }
    .tgn-area-calendar { grid-area: calendar; }
    .tgn-area-ranking  { grid-area: ranking; }
    .tgn-area-forum    { grid-area: forum; }

    .tgn-v61-mob-subbar { display: none; }
    .tgn-v61-desk-only  { display: inline-flex; }

    .tgn-v61-panel {
      position: relative;
      background:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(28, 146, 104, 0.22), transparent 58%),
        linear-gradient(166deg, rgba(10, 50, 36, 0.86) 0%, rgba(5, 26, 19, 0.94) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(156, 224, 196, 0.22);
      border-top-color: rgba(255, 255, 255, 0.28);
      border-radius: 20px;
      padding: 1.25rem 1.35rem;
      box-shadow:
        0 22px 46px -14px rgba(0, 0, 0, 0.68),
        0 0 26px rgba(22, 128, 88, 0.16),
        inset 0 1px 0 rgba(255, 255, 255, 0.14);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      box-sizing: border-box;
    }
    /* Subtelna świetlna linia na górnym rancie każdego panelu */
    .tgn-v61-panel::before,
    .tgn-v61-cal-card::before {
      content: "";
      position: absolute;
      top: 0; left: 16%; right: 16%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(214, 178, 103, 0.65), rgba(255, 255, 255, 0.85), rgba(214, 178, 103, 0.65), transparent);
      z-index: 4; pointer-events: none;
    }
    .tgn-v61-panel.gold-accent {
      border-color: var(--tgn-panel-border);
      background:
        radial-gradient(ellipse 55% 48% at 0% 0%, rgba(214, 178, 103, 0.14), transparent 56%),
        linear-gradient(166deg, rgba(10, 50, 36, 0.88) 0%, rgba(5, 26, 19, 0.95) 100%);
    }
    .tgn-v61-panel.rank-rich {
      background:
        radial-gradient(ellipse 80% 70% at 96% 96%, rgba(28, 146, 104, 0.36) 0%, transparent 72%),
        radial-gradient(ellipse 50% 45% at 0% 0%, rgba(214, 178, 103, 0.12), transparent 55%),
        linear-gradient(166deg, rgba(10, 50, 36, 0.88) 0%, rgba(5, 26, 19, 0.95) 100%);
    }

    .tgn-v61-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.95rem;
    }
    .tgn-v61-head-right { display: inline-flex; align-items: center; gap: 0.5rem; }
    .tgn-v61-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1.02rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: #ffffff !important; margin: 0 !important;
    }
    .tgn-v61-panel-title .ico { color: var(--tgn-mint-soft); display: inline-flex; }
    .tgn-v61-panel-title .ico.gold { color: var(--tgn-gold-light); filter: drop-shadow(0 0 8px rgba(214, 178, 103, 0.45)); }
    .tgn-v61-panel-title small { font-size: 0.8rem; font-weight: 400; color: #b7d6ca; }

    .tgn-v61-pill-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.28);
      color: #ffffff;
      border-radius: 999px;
      padding: 0.36rem 0.92rem;
      font-size: 0.73rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s, box-shadow 0.18s;
    }
    .tgn-v61-pill-btn:hover { background: #ffffff; color: #062117; border-color: #ffffff; box-shadow: 0 0 18px rgba(255, 255, 255, 0.35); }
    .tgn-v61-pill-btn.gold {
      background: rgba(214, 178, 103, 0.16);
      border-color: rgba(245, 226, 184, 0.52);
      color: var(--tgn-gold-light);
    }
    .tgn-v61-pill-btn.gold:hover {
      background: linear-gradient(135deg, #f5e2b8, #d6b267);
      color: #062117; border-color: #f5e2b8;
      box-shadow: 0 0 20px rgba(214, 178, 103, 0.45);
    }

    .tgn-v61-switch {
      display: inline-flex; background: rgba(3, 21, 14, 0.65);
      border: 1px solid rgba(214, 178, 103, 0.24); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v61-sw-btn {
      background: transparent; border: none; color: #bfd8ce; font-size: 0.7rem;
      font-weight: 700; padding: 0.28rem 0.82rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v61-sw-btn.active { background: #ffffff; color: #062117; font-weight: 800; }

    /* =====================================================================
       4. KARTY PRODUKTÓW & GIEŁDY C2C
       ===================================================================== */
    .tgn-v61-track-wrap { position: relative; display: flex; align-items: center; flex: 1; }
    .tgn-v61-track {
      display: flex; gap: 0.82rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 4px 2px 6px;
    }
    .tgn-v61-track::-webkit-scrollbar { display: none; }

    .tgn-v61-card {
      flex: 0 0 calc((100% - 2.46rem) / 4);
      min-width: 152px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, #0d4531 0%, #062318 100%);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 15px;
      overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.42);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v61-card:hover {
      transform: translateY(-4px);
      border-color: rgba(245, 226, 184, 0.65);
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.56), 0 0 24px rgba(214, 178, 103, 0.2);
    }

    .tgn-v61-img-stage {
      width: 100%; height: 116px;
      background: radial-gradient(circle at 50% 44%, #ffffff 42%, #e7f0ec 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    }
    .tgn-v61-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 10px;
      mix-blend-mode: multiply; transition: transform 0.3s ease;
    }
    .tgn-v61-card:hover .tgn-v61-img-stage img { transform: scale(1.07); }

    .tgn-v61-badge {
      position: absolute; top: 8px; left: 8px;
      background: #083324; color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.22);
      font-size: 0.58rem; font-weight: 700; padding: 2px 8px; border-radius: 6px;
    }
    .tgn-v61-badge.gold {
      background: linear-gradient(135deg, #f5e2b8, #d6b267);
      color: #062117; border: none; font-weight: 800;
    }
    .tgn-v61-unpin {
      position: absolute; top: 8px; right: 8px;
      background: rgba(185, 28, 28, 0.92); color: #fff; border: none;
      border-radius: 6px; padding: 2px 6px; font-size: 0.56rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v61-card-body { padding: 0.72rem 0.78rem 0.76rem; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .tgn-v61-card-title {
      font-size: 0.78rem; font-weight: 600; color: #ffffff; line-height: 1.32;
      margin-bottom: 0.22rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2em;
    }
    .tgn-v61-card-sub { font-size: 0.64rem; color: #b7d6ca; margin-bottom: 0.52rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.35rem;
      padding-top: 0.52rem; border-top: 1px solid rgba(255, 255, 255, 0.11); margin-top: auto;
    }
    .tgn-v61-price { display: flex; align-items: baseline; gap: 0.35rem; flex-wrap: wrap; }
    .tgn-v61-price strong { font-size: 0.95rem; font-weight: 800; color: #ffffff; letter-spacing: -0.2px; }
    .tgn-v61-price span { font-size: 0.65rem; color: #8fb8a8; text-decoration: line-through; }

    .tgn-v61-circle-act {
      width: 31px; height: 31px; border-radius: 50%;
      background: #ffffff; border: none; color: #072c1f;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      transition: 0.18s;
    }
    .tgn-v61-circle-act:hover {
      background: linear-gradient(135deg, #f5e2b8, #d6b267);
      color: #062117; transform: scale(1.08);
    }

    .tgn-v61-next-btn {
      position: absolute; right: -6px; width: 36px; height: 36px; border-radius: 50%;
      background: #ffffff; border: none; color: #072c1f;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 0 18px rgba(214, 178, 103, 0.32), 0 8px 20px rgba(0, 0, 0, 0.5);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v61-next-btn:hover { background: var(--tgn-gold-light); transform: scale(1.06); }

    /* =====================================================================
       5. KALENDARZ 2027
       ===================================================================== */
    .tgn-v61-cal-card {
      position: relative;
      border: 1px solid rgba(214, 178, 103, 0.24);
      border-top-color: rgba(255, 255, 255, 0.3);
      border-radius: 20px;
      padding: 1.25rem 1.35rem;
      box-shadow: 0 22px 46px -14px rgba(0, 0, 0, 0.68), 0 0 26px rgba(22, 128, 88, 0.18);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem;
      overflow: hidden; box-sizing: border-box;
      background: #072c1f;
    }
    .tgn-v61-cal-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: 82% 65%;
      filter: contrast(1.08) saturate(1.04) brightness(0.9); z-index: 0;
    }
    .tgn-v61-cal-overlay {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(214, 178, 103, 0.16), transparent 52%),
        linear-gradient(110deg, rgba(5, 29, 20, 0.95) 0%, rgba(8, 44, 31, 0.85) 52%, rgba(8, 44, 31, 0.38) 100%);
    }
    .tgn-v61-cal-card > *:not(.tgn-v61-cal-bg):not(.tgn-v61-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v61-cal-body { display: flex; align-items: flex-start; gap: 0.95rem; }
    .tgn-v61-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: #ffffff;
      padding: 0.54rem 0.3rem; text-align: center;
      box-shadow: 0 0 22px rgba(255, 255, 255, 0.22), 0 10px 22px rgba(0, 0, 0, 0.38);
    }
    .tgn-v61-date-dow { font-size: 0.58rem; font-weight: 800; letter-spacing: 0.8px; color: #547a6b; }
    .tgn-v61-date-num { font-family: var(--tgn-font-display) !important; font-size: 1.65rem; font-weight: 700; color: #062117; line-height: 1.05; margin: 1px 0; }
    .tgn-v61-date-mon { font-size: 0.65rem; font-weight: 800; color: #126145; }

    .tgn-v61-cal-info { flex: 1; min-width: 0; }
    .tgn-v61-cal-title { font-size: 0.98rem; font-weight: 700; color: #ffffff; line-height: 1.28; margin: 0 0 0.35rem 0; }
    .tgn-v61-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.73rem; color: #dceee7; margin-bottom: 0.88rem; line-height: 1.35; }
    .tgn-v61-cal-loc svg { color: var(--tgn-gold-light); flex-shrink: 0; margin-top: 2px; }
    .tgn-v61-cal-btn {
      background: linear-gradient(135deg, #f5e2b8, #d6b267);
      color: #062117; border: none; border-radius: 999px;
      padding: 0.52rem 1.12rem; font-size: 0.74rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 0 20px rgba(214, 178, 103, 0.35), 0 8px 18px rgba(0, 0, 0, 0.35);
      transition: 0.18s;
    }
    .tgn-v61-cal-btn:hover { background: #ffffff; color: #062117; transform: translateY(-1px); }

    .tgn-v61-cal-next {
      background: rgba(3, 21, 14, 0.62); backdrop-filter: blur(10px);
      border: 1px solid rgba(214, 178, 103, 0.26);
      border-radius: 12px; padding: 0.62rem 0.8rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.18s, background 0.18s;
    }
    .tgn-v61-cal-next:hover { border-color: var(--tgn-gold-light); background: rgba(12, 68, 48, 0.72); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v61-rank-list { display: flex; flex-direction: column; margin-bottom: 0.85rem; }
    .tgn-v61-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      padding: 0.6rem 0.35rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v61-rank-row:first-child { border-top: none; }
    .tgn-v61-rank-row.me {
      margin-top: 0.3rem; padding: 0.55rem 0.7rem; border-top: none; border-radius: 11px;
      background: rgba(214, 178, 103, 0.12); border: 1px solid rgba(214, 178, 103, 0.38);
    }
    .tgn-v61-rank-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .tgn-v61-rank-num { font-size: 0.84rem; font-weight: 700; color: #dceee7; width: 18px; text-align: center; }
    .tgn-v61-rank-name { font-size: 0.84rem; font-weight: 600; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-rank-pts { font-size: 0.78rem; font-weight: 700; color: var(--tgn-gold-light); white-space: nowrap; }
    .tgn-v61-rank-cta {
      width: 100%; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.28);
      color: #ffffff; border-radius: 999px; padding: 0.55rem; font-size: 0.76rem; font-weight: 600;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v61-rank-cta:hover { background: #ffffff; color: #062117; }

    /* 7. FORUM GOLFOWE */
    .tgn-v61-ftabs { display: flex; align-items: center; gap: 0.45rem; overflow-x: auto; scrollbar-width: none; margin-bottom: 0.75rem; }
    .tgn-v61-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v61-ftab {
      background: transparent; border: 1px solid transparent; color: #b7d6ca;
      border-radius: 999px; padding: 0.36rem 0.94rem; font-size: 0.74rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: 0.18s;
    }
    .tgn-v61-ftab:hover { color: #ffffff; background: rgba(255, 255, 255, 0.08); }
    .tgn-v61-ftab.active { background: #ffffff; color: #062117; font-weight: 800; box-shadow: 0 0 14px rgba(255, 255, 255, 0.3); }

    .tgn-v61-flist { display: flex; flex-direction: column; }
    .tgn-v61-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.85rem; padding: 0.75rem 0.5rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 11px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v61-frow:first-child { border-top: none; }
    .tgn-v61-frow:hover { background: rgba(255, 255, 255, 0.07); }
    .tgn-v61-frow-left { display: flex; align-items: center; gap: 0.85rem; min-width: 0; flex: 1; }
    .tgn-v61-fthumb { width: 62px; height: 40px; border-radius: 9px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.22); }
    .tgn-v61-fbody { min-width: 0; flex: 1; }
    .tgn-v61-ftitle { font-size: 0.87rem; font-weight: 600; color: #ffffff; line-height: 1.32; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-fmeta { font-size: 0.69rem; color: #b7d6ca; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v61-fmeta strong { color: #e8f5ef; font-weight: 600; }
    .tgn-v61-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v61-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; color: #c4dfd4; font-weight: 500; }
    .tgn-v61-fbadge { font-size: 0.65rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 66px; text-align: center; }
    .tgn-v61-fbadge.hot { background: linear-gradient(135deg, #d97736, #b8531b); color: #ffffff; }
    .tgn-v61-fbadge.new { background: #126145; color: #ffffff; border: 1px solid rgba(156, 224, 196, 0.55); }
    .tgn-v61-fbadge.std { background: rgba(255, 255, 255, 0.14); color: #ffffff; }

    /* 8. MODAL WYRÓŻNIANIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(2, 14, 10, 0.82);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #072c1f; border: 1px solid rgba(214, 178, 103, 0.48);
      border-radius: 18px; padding: 1.25rem 1.35rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9), 0 0 32px rgba(214, 178, 103, 0.18);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(3, 21, 14, 0.65); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #b7d6ca; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: #ffffff; color: #062117; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.8rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #b7d6ca; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.09); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 8px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #072c1f; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 9. PŁYWAJĄCY DYMEK AI & CZAT */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 16px !important; left: 16px !important;
      background: linear-gradient(135deg, #0c4430, #052016) !important; color: #ffffff !important;
      border: 1px solid rgba(214, 178, 103, 0.52) !important; border-radius: 999px !important;
      padding: 0.54rem 1rem !important; font-size: 0.75rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 0 22px rgba(214, 178, 103, 0.22), 0 10px 26px rgba(0, 0, 0, 0.55) !important;
      transition: transform 0.18s, box-shadow 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-gold-light) !important; }
    .tgn-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--tgn-gold-light); box-shadow: 0 0 8px rgba(245, 226, 184, 0.9); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 68px !important; left: 16px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #072c1f; border: 1px solid rgba(214, 178, 103, 0.45);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.88);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(3, 21, 14, 0.6); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); color: #c4dfd4; border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(135deg, #f5e2b8, #d6b267); color: #062117; border-color: var(--tgn-gold-light); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: #ffffff; color: #062117; border-color: #ffffff; font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.4; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(255, 255, 255, 0.09); border-left: 3px solid var(--tgn-gold-light); color: #ffffff; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.08); border-left: 3px solid var(--tgn-mint-soft); color: #ffffff; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(255, 255, 255, 0.18); border-right: 3px solid #ffffff; color: #ffffff; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(3, 21, 14, 0.6); border-top: 1px solid rgba(255, 255, 255, 0.1); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 8px; padding: 0.44rem 0.6rem; color: #fff; font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* RESPONSYWNOŚĆ */
    @media (max-width: 1120px) and (min-width: 861px) {
      #appContainer:has(.tgn-v61-wrap) { padding: 0 0.8rem 2rem !important; }
      .tgn-v61-hero { min-height: 335px; padding: 2rem 0.8rem 4.2rem; }
      .tgn-v61-dock { margin-top: -2.9rem; gap: 0.65rem; }
      .tgn-v61-dock-card { padding: 0.74rem 0.78rem; }
      .tgn-v61-dock-ico { width: 34px; height: 34px; }
      .tgn-v61-dock-ico svg { width: 17px; height: 17px; }
      .tgn-v61-dock-txt strong { font-size: 0.78rem; }
      .tgn-v61-bento { grid-template-columns: minmax(0, 1.95fr) minmax(0, 1fr); gap: 0.9rem; }
      .tgn-v61-card { min-width: 136px; }
      .tgn-v61-img-stage { height: 98px; }
      .tgn-v61-card-body { padding: 0.58rem 0.62rem 0.62rem; }
      .tgn-v61-card-title { font-size: 0.72rem; }
    }

    @media (max-width: 860px) {
      .tgn-v61-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v61-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.72rem; flex-wrap: wrap;
      }
      .tgn-v61-desk-only { display: none !important; }
      .tgn-v61-mob-hidden { display: none !important; }
      .tgn-v61-rank-row.me { display: none; }
      .tgn-v61-card { flex: 0 0 46%; min-width: 152px; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v61-wrap) { padding: 0.45rem 0.65rem 2rem !important; }
      .tgn-v61-wrap { gap: 0.78rem; padding: 0 0 4.6rem !important; }
      .tgn-v61-bento { gap: 0.78rem; }

      .tgn-v61-hero {
        min-height: 178px;
        padding: 1.15rem 1.08rem 1.2rem;
        border-radius: 17px;
        border: 1px solid rgba(214, 178, 103, 0.28);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .tgn-v61-eyebrow { font-size: 0.56rem; letter-spacing: 2px; margin-bottom: 0.32rem; }
      .tgn-v61-eyebrow::before { width: 14px; }
      .tgn-v61-hero-h1 { font-size: 1.62rem; margin-bottom: 0.9rem; }
      .tgn-v61-hero-actions { gap: 0.6rem; margin-bottom: 0.75rem; }
      .tgn-v61-cta-gold { padding: 0.52rem 1.08rem; font-size: 0.74rem; gap: 6px; }
      .tgn-v61-members { padding: 0.2rem 0.62rem 0.2rem 0.24rem; }
      .tgn-v61-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v61-members span { font-size: 0.64rem; }
      .tgn-v61-trust-row { gap: 0.6rem; padding-top: 0.55rem; }
      .tgn-v61-trust-item { font-size: 0.6rem; }
      .tgn-v61-script-quote { display: none; }

      .tgn-v61-dock { grid-template-columns: repeat(5, 1fr); gap: 0.38rem; margin-top: 0; }
      .tgn-v61-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.56rem 0.2rem; border-radius: 13px; gap: 0.28rem;
      }
      .tgn-v61-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v61-dock-ico { width: 33px; height: 33px; border-radius: 9px; }
      .tgn-v61-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v61-dock-txt { width: 100%; }
      .tgn-v61-dock-txt strong { font-size: 0.63rem; }
      .tgn-v61-dock-txt span, .tgn-v61-dock-chev { display: none; }

      .tgn-v61-panel, .tgn-v61-cal-card { padding: 0.92rem; border-radius: 16px; }
      .tgn-v61-panel-head { margin-bottom: 0.62rem; }
      .tgn-v61-panel-title { font-size: 0.88rem !important; }
      .tgn-v61-panel-title small { display: none; }
      .tgn-v61-pill-btn { padding: 0.26rem 0.7rem; font-size: 0.65rem; }

      .tgn-v61-track { gap: 0.56rem; }
      .tgn-v61-card { flex: 0 0 46.5%; min-width: 148px; border-radius: 12px; }
      .tgn-v61-img-stage { height: 92px; }
      .tgn-v61-card-body { padding: 0.56rem 0.6rem 0.62rem; }
      .tgn-v61-card-title { font-size: 0.72rem; }
      .tgn-v61-card-sub { font-size: 0.59rem; margin-bottom: 0.34rem; }
      .tgn-v61-price strong { font-size: 0.84rem; }
      .tgn-v61-circle-act { width: 27px; height: 27px; }
      .tgn-v61-next-btn { display: none; }

      .tgn-v61-ftabs { margin-bottom: 0.45rem; gap: 0.28rem; }
      .tgn-v61-ftab { padding: 0.24rem 0.64rem; font-size: 0.64rem; }
      .tgn-v61-fthumb { display: none; }
      .tgn-v61-frow { padding: 0.52rem 0.15rem; gap: 0.45rem; }
      .tgn-v61-ftitle { font-size: 0.75rem; }
      .tgn-v61-fmeta { font-size: 0.6rem; }
      .tgn-v61-fstat.views { display: none; }
      .tgn-v61-fbadge { min-width: auto; font-size: 0.58rem; padding: 2px 7px; }

      .tgn-v61-date-box { width: 56px; min-width: 56px; padding: 0.38rem 0.2rem; }
      .tgn-v61-date-num { font-size: 1.32rem; }
      .tgn-v61-cal-title { font-size: 0.86rem; }
      .tgn-v61-cal-loc { font-size: 0.67rem; margin-bottom: 0.55rem; }
      .tgn-v61-cal-btn { padding: 0.4rem 0.88rem; font-size: 0.68rem; }
      .tgn-v61-cal-next { display: none; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.46rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v61Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v61StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v61GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v61GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=500&q=80';
};

const _v61Icons = {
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
      ? `<p style="font-size:0.76rem; color:#b7d6ca; text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v61Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#b7d6ca;">${_v61Esc(c.loft)} • Stan: ${_v61Esc(c.cond)} • ${_v61Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v61-pill-btn gold" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:#ffffff; font-size:0.92rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:#b7d6ca;">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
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
              <input type="text" id="promAdCity" value="${_v61Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v61-cta-gold" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v61Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v61Esc(m.sender)}:</strong> ${_v61Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v61Esc(m.sender)}:</strong> ${_v61Esc(m.text)}</div>`).join('');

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
        <button type="button" style="background:${isAi ? '#d6b267' : '#ffffff'}; color:#062117;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v61.0 (ROYAL HERITAGE & CHAMPAGNE GOLD)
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
      { tab: 'sklep', icon: _v61Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v61Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v61Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v61Icons.flag, title: 'Pola', sub: 'Atlas 25 pól' },
      { tab: 'profile', icon: _v61Icons.bag, title: 'Moja Torba 3D', sub: 'Sprawdź swój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v61-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v61-dock-left">
          <span class="tgn-v61-dock-ico">${item.icon}</span>
          <div class="tgn-v61-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v61-dock-chev">${_v61Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v61GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v61GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v61-card" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v61-img-stage">
            <img src="${_v61Esc(imgUrl)}" alt="${_v61Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v61Esc(fallbackUrl)}';">
            <span class="tgn-v61-badge gold">${_v61Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v61-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v61-card-body">
            <div>
              <div class="tgn-v61-card-title">${_v61Esc(ad.title)}</div>
              <div class="tgn-v61-card-sub">${_v61Esc(ad.seller)} • ${_v61Esc(ad.city)}</div>
            </div>
            <div class="tgn-v61-card-foot">
              <div class="tgn-v61-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v61-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v61Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v61GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v61GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v61-card" onclick="${openFn}">
          <div class="tgn-v61-img-stage">
            <img src="${_v61Esc(imgUrl)}" alt="${_v61Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v61Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v61-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v61-badge gold">CPO</span>` : '')}
          </div>
          <div class="tgn-v61-card-body">
            <div>
              <div class="tgn-v61-card-title">${_v61Esc(prod.name)}</div>
              <div class="tgn-v61-card-sub">${_v61Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v61Esc(prod.loft) : ''}</div>
            </div>
            <div class="tgn-v61-card-foot">
              <div class="tgn-v61-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v61-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v61Icons.cartSm}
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
      const cleanCat = _v61StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v61-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v61-fbadge new">Nowy</span>`
          : `<span class="tgn-v61-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v61-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v61-frow-left">
            <img class="tgn-v61-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v61-fbody">
              <div class="tgn-v61-ftitle">${_v61Esc(post.title)}</div>
              <div class="tgn-v61-fmeta">
                <strong>${_v61Esc(cleanCat)}</strong> • ${_v61Esc(post.date || 'Dzisiaj')} • przez ${_v61Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v61-frow-right">
            <span class="tgn-v61-fstat">${_v61Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v61-fstat views">${_v61Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v61StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v61StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#f5e2b8' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#e5e7eb' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#d4a373' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v61-rank-row">
        <div class="tgn-v61-rank-left">
          <span class="tgn-v61-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v61Icons.crown}</span>
          <span class="tgn-v61-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v61-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v61-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v61-rank-left">
          <span class="tgn-v61-rank-num" style="color:var(--tgn-gold-light);">#14</span>
          <span class="tgn-v61-rank-name">${_v61Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v61-rank-pts" style="color:#ffffff;">HCP ${_v61Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <!-- Głębokie butelkowe tło z miękką poświatą -->
      <div class="tgn-v61-bg-fx" aria-hidden="true">
        <div class="tgn-v61-orb orb-1"></div>
        <div class="tgn-v61-orb orb-2"></div>
        <div class="tgn-v61-orb orb-3"></div>
        <svg class="tgn-v61-bg-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="tgnGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#d6b267" stop-opacity="0"/>
              <stop offset="38%" stop-color="#f5e2b8" stop-opacity="0.32"/>
              <stop offset="72%" stop-color="#9ce0c4" stop-opacity="0.26"/>
              <stop offset="100%" stop-color="#d6b267" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M-80,230 C260,360 540,120 940,260 C1180,345 1320,245 1520,170" fill="none" stroke="url(#tgnGoldWave)" stroke-width="1.4"/>
          <path d="M-60,640 C300,510 680,770 1080,595 C1280,505 1400,565 1520,515" fill="none" stroke="url(#tgnGoldWave)" stroke-width="1.2"/>
        </svg>
      </div>

      <div class="tgn-v61-wrap">

        <!-- 1. KINOWY HERO FLAGOWY (ładowany z ./hero-tgn.jpg + bezpieczny fallback) -->
        <section class="tgn-v61-hero">
          <img
            class="tgn-v61-hero-img"
            src="./hero-tgn.jpg"
            alt="TGN Global Golf"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1600&q=85';"
          >
          <div class="tgn-v61-hero-light"></div>
          <div class="tgn-v61-hero-vignette"></div>

          <div class="tgn-v61-hero-inner">
            <div class="tgn-v61-hero-content">
              <span class="tgn-v61-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v61-hero-h1">Pasja. Sprzęt. Społeczność.</h1>

              <div class="tgn-v61-hero-actions">
                <button type="button" class="tgn-v61-cta-gold" onclick="window.app.switchTab('marketplace')">
                  Przeglądaj giełdę ${_v61Icons.arrow}
                </button>
                <div class="tgn-v61-members">
                  <div class="tgn-v61-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>

              <div class="tgn-v61-trust-row">
                <span class="tgn-v61-trust-item"><strong>CPO</strong> 12 mies. gwarancji</span>
                <span class="tgn-v61-trust-dot"></span>
                <span class="tgn-v61-trust-item"><strong>25</strong> pól w Polsce</span>
                <span class="tgn-v61-trust-dot"></span>
                <span class="tgn-v61-trust-item"><strong>Trade-In</strong> wycena online</span>
              </div>
            </div>

            <div class="tgn-v61-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. LEWITUJĄCY PASEK 5 MODUŁÓW -->
        <section class="tgn-v61-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v61-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v61-panel gold-accent tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v61-mob-hidden'}">
            <div>
              <div class="tgn-v61-panel-head">
                <h2 class="tgn-v61-panel-title">
                  <span class="ico gold">${_v61Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v61-head-right">
                  <button type="button" class="tgn-v61-pill-btn gold tgn-v61-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
                  <button type="button" class="tgn-v61-pill-btn" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v61Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v61-mob-subbar">
                <div class="tgn-v61-switch">
                  <button type="button" class="tgn-v61-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v61-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v61-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v61-track-wrap">
              <div class="tgn-v61-track" id="tgnV61C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v61-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV61C2cTrack')">
                ${_v61Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 -->
          <section class="tgn-v61-cal-card tgn-area-calendar">
            <img class="tgn-v61-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v61-cal-overlay"></div>

            <div>
              <div class="tgn-v61-panel-head" style="margin-bottom:0.78rem;">
                <h2 class="tgn-v61-panel-title">
                  <span class="ico gold">${_v61Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v61-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Zobacz pełny ${_v61Icons.arrow}
                </button>
              </div>

              <div class="tgn-v61-cal-body">
                <div class="tgn-v61-date-box">
                  <div class="tgn-v61-date-dow">SOB</div>
                  <div class="tgn-v61-date-num">${_v61Esc(evDayNum)}</div>
                  <div class="tgn-v61-date-mon">${_v61Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v61-cal-info">
                  <h3 class="tgn-v61-cal-title">${_v61Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v61-cal-loc">
                    ${_v61Icons.pin}
                    <span>${_v61Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v61-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v61Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v61-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:700; text-transform:uppercase; letter-spacing:0.7px; color:var(--tgn-gold-light);">Następny turniej</span>
                <strong style="display:block; font-size:0.76rem; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v61Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.64rem; color:#c4dfd4;">${_v61Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-gold-light); flex-shrink:0; display:inline-flex;">${_v61Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v61-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v61-mob-hidden' : ''}">
            <div>
              <div class="tgn-v61-panel-head">
                <h2 class="tgn-v61-panel-title">
                  <span class="ico">${_v61Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v61-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v61Icons.arrow}
                </button>
              </div>

              <div class="tgn-v61-mob-subbar">
                <div class="tgn-v61-switch">
                  <button type="button" class="tgn-v61-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v61-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v61-track-wrap">
              <div class="tgn-v61-track" id="tgnV61ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v61-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV61ShopTrack')">
                ${_v61Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY -->
          <section class="tgn-v61-panel rank-rich tgn-area-ranking">
            <div>
              <div class="tgn-v61-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v61-panel-title">
                  <span class="ico gold">${_v61Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v61-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v61-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v61Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v61-panel tgn-area-forum">
            <div>
              <div class="tgn-v61-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v61-panel-title">
                  <span class="ico">${_v61Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v61-pill-btn" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v61Icons.arrow}
                </button>
              </div>

              <div class="tgn-v61-ftabs">
                <button type="button" class="tgn-v61-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v61-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v61-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v61-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v61-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>
      </div>
    `;
  }
};
