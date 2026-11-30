/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v58.0 — GOLDEN HOUR & LUMINOUS AURA EDITION
   - Pełnoszerokościowy Hero na PC ze złotą poświatą zachodu słońca i wstęgą światła
   - Świetlne fale SVG i szmaragdowe łuny w tle widoczne przez półprzezroczyste szkło
   - Lewitujący pasek 5 modułów nachodzący na Hero + żywszy Kalendarz i Ranking
   - Zachowane ciemne karty C2C/Sklepu oraz układ (PC osobno / Mobile przełącznik)
   ========================================================================= */

(function injectHomeV58Styles() {
  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles',
    'tgnHomeV46Styles', 'tgnHomeV47Styles', 'tgnHomeV48Styles',
    'tgnHomeV49Styles', 'tgnHomeV50Styles', 'tgnHomeV51Styles',
    'tgnHomeV56Styles', 'tgnHomeV57Styles', 'tgnHomeV58Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV58Styles';
  style.textContent = `
    :root {
      --tgn-lime: #7ef242;
      --tgn-lime-bright: #a3ff68;
      --tgn-gold: #facc15;
      --tgn-panel-border: rgba(126, 242, 66, 0.22);
      --tgn-hairline: rgba(255, 255, 255, 0.08);
    }

    /* Bardziej świetliste, przezroczyste połączenie nagłówka z Hero na Stronie Głównej */
    body:has(.tgn-v58-wrap) #tgnMainHeader.tgn-hdr-3d {
      background:
        radial-gradient(ellipse 45% 120% at 8% 0%, rgba(126, 242, 66, 0.22), transparent 68%),
        rgba(5, 11, 8, 0.72) !important;
      border-bottom-color: rgba(126, 242, 66, 0.14) !important;
    }

    #appContainer:has(.tgn-v58-wrap) {
      max-width: 1440px !important;
      width: 100% !important;
      padding: 0 1.2rem 2.5rem !important;
      margin: 0 auto !important;
      overflow: visible !important;
    }

    .tgn-v58-wrap {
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

    /* =====================================================================
       0. BOGATA WARSTWA ŚWIETLNA W TLE (ŁUKI ENERGII + SZMARAGDOWE ŁUNY)
       ===================================================================== */
    .tgn-v58-bg-fx {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .tgn-v58-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(85px);
      opacity: 0.72;
    }
    .tgn-v58-orb.orb-1 {
      width: 520px; height: 420px;
      top: 12%; left: -120px;
      background: radial-gradient(circle, rgba(96, 230, 52, 0.34), transparent 70%);
    }
    .tgn-v58-orb.orb-2 {
      width: 560px; height: 460px;
      top: 38%; right: -140px;
      background: radial-gradient(circle, rgba(74, 222, 128, 0.28), transparent 70%);
    }
    .tgn-v58-orb.orb-3 {
      width: 600px; height: 380px;
      bottom: -80px; left: 22%;
      background: radial-gradient(circle, rgba(34, 197, 94, 0.24), transparent 70%);
    }
    .tgn-v58-orb.orb-4 {
      width: 420px; height: 420px;
      bottom: 8%; right: -60px;
      background: radial-gradient(circle, rgba(163, 255, 104, 0.26), transparent 68%);
    }
    .tgn-v58-bg-waves {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.55;
    }

    /* =====================================================================
       1. PEŁNOSZEROKOŚCIOWY HERO „GOLDEN HOUR” (BEZ ZAMKNIĘTEJ RAMKI NA PC)
       ===================================================================== */
    .tgn-v58-hero {
      position: relative;
      overflow: hidden;
      min-height: 360px;
      display: flex;
      align-items: center;
      background: #060e09;
    }
    @media (min-width: 769px) {
      .tgn-v58-hero {
        width: 100vw;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        border: none;
        padding: 2.2rem 1.2rem 4.4rem;
      }
    }

    /* Podkręcone zdjęcie golfisty */
    .tgn-v58-hero-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 62% 28%;
      filter: contrast(1.22) saturate(1.42) brightness(1.06);
      transform: scale(1.03);
      z-index: 0;
    }

    /* Złota łuna zachodzącego słońca + szmaragdowy blask trawy (screen blend) */
    .tgn-v58-hero-sun {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      mix-blend-mode: screen;
      background:
        radial-gradient(ellipse 42% 62% at 62% 38%, rgba(255, 198, 92, 0.58) 0%, rgba(255, 152, 48, 0.24) 42%, transparent 72%),
        radial-gradient(ellipse 35% 45% at 14% 18%, rgba(126, 242, 66, 0.36) 0%, transparent 65%),
        radial-gradient(ellipse 46% 38% at 88% 85%, rgba(110, 240, 62, 0.34) 0%, transparent 68%);
    }

    /* Płynne wtopienie boków i dołu Hero w tło strony */
    .tgn-v58-hero-vignette {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background:
        linear-gradient(96deg, rgba(4, 10, 7, 0.94) 0%, rgba(5, 13, 9, 0.78) 36%, rgba(5, 13, 9, 0.16) 66%, rgba(4, 10, 7, 0.52) 100%),
        linear-gradient(180deg, rgba(4, 10, 7, 0.45) 0%, transparent 24%, rgba(6, 11, 8, 0.18) 64%, rgba(6, 11, 8, 0.98) 100%);
    }

    /* Neonowa wstęga świetlna przecinająca dół Hero */
    .tgn-v58-hero-ribbon {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 150px;
      z-index: 3;
      pointer-events: none;
    }

    .tgn-v58-hero-inner {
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
    .tgn-v58-hero-content { max-width: 590px; }

    .tgn-v58-eyebrow {
      display: inline-block;
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 2.8px;
      text-transform: uppercase;
      color: var(--tgn-lime-bright);
      text-shadow: 0 0 16px rgba(126, 242, 66, 0.75);
      margin-bottom: 0.45rem;
    }
    .tgn-v58-hero-h1 {
      font-size: clamp(2.15rem, 3.6vw, 3.2rem);
      font-weight: 800;
      line-height: 1.06;
      letter-spacing: -0.8px;
      color: #ffffff;
      margin: 0 0 0.55rem 0;
      text-transform: none !important;
      text-shadow: 0 6px 26px rgba(0, 0, 0, 0.75);
    }
    .tgn-v58-hero-h1 span {
      color: var(--tgn-lime);
      text-shadow: 0 0 26px rgba(126, 242, 66, 0.48), 0 4px 16px rgba(0, 0, 0, 0.65);
    }
    .tgn-v58-hero-sub {
      font-size: 1.04rem;
      font-weight: 600;
      color: #e5e7eb;
      letter-spacing: 0.3px;
      margin: 0 0 1.45rem 0;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
    }
    .tgn-v58-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; }

    .tgn-v58-cta-pill {
      background: linear-gradient(135deg, #9cf85c, #52d62e);
      color: #041a08;
      border: none;
      border-radius: 999px;
      padding: 0.76rem 1.55rem;
      font-size: 0.88rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 0 28px rgba(126, 242, 66, 0.48), 0 10px 24px rgba(0, 0, 0, 0.45);
      transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
    }
    .tgn-v58-cta-pill:hover {
      transform: translateY(-2px);
      filter: brightness(1.07);
      box-shadow: 0 0 36px rgba(126, 242, 66, 0.68), 0 12px 28px rgba(0, 0, 0, 0.5);
    }
    .tgn-v58-members { display: inline-flex; align-items: center; gap: 0.6rem; }
    .tgn-v58-avatars { display: flex; align-items: center; }
    .tgn-v58-avatars img {
      width: 32px; height: 32px; border-radius: 50%; object-fit: cover;
      border: 2px solid #09150d; margin-left: -9px; background: #1e293b;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
    }
    .tgn-v58-avatars img:first-child { margin-left: 0; }
    .tgn-v58-members span { font-size: 0.78rem; font-weight: 700; color: #f1f5f9; text-shadow: 0 2px 10px rgba(0,0,0,0.85); }

    .tgn-v58-script-quote {
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', cursive;
      font-style: italic;
      font-size: 2.3rem;
      color: rgba(255, 255, 255, 0.94);
      text-shadow: 0 4px 22px rgba(0, 0, 0, 0.85), 0 0 22px rgba(126, 242, 66, 0.4);
      transform: rotate(-7deg);
      pointer-events: none;
      margin-bottom: 0.4rem;
      white-space: nowrap;
    }

    /* =====================================================================
       2. LEWITUJĄCY PASEK 5 MODUŁÓW (NACHODZI NA DOLNĄ ŁUNĘ HERO)
       ===================================================================== */
    .tgn-v58-dock {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.85rem;
      position: relative;
      z-index: 5;
    }
    @media (min-width: 769px) {
      .tgn-v58-dock { margin-top: -3.15rem; }
    }

    .tgn-v58-dock-card {
      background:
        radial-gradient(circle at 12% 50%, rgba(126, 242, 66, 0.14), transparent 58%),
        rgba(10, 20, 15, 0.78);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(126, 242, 66, 0.26);
      border-top-color: rgba(185, 255, 155, 0.36);
      border-radius: 15px;
      padding: 0.92rem 1.05rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.7rem;
      cursor: pointer;
      min-width: 0;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    }
    .tgn-v58-dock-card:hover {
      transform: translateY(-3px);
      border-color: rgba(126, 242, 66, 0.72);
      background:
        radial-gradient(circle at 15% 50%, rgba(126, 242, 66, 0.26), transparent 62%),
        rgba(14, 28, 20, 0.88);
      box-shadow: 0 18px 36px rgba(0, 0, 0, 0.65), 0 0 24px rgba(126, 242, 66, 0.2);
    }
    .tgn-v58-dock-left { display: flex; align-items: center; gap: 0.78rem; min-width: 0; }
    .tgn-v58-dock-ico {
      width: 38px; height: 38px; border-radius: 10px;
      background: rgba(126, 242, 66, 0.12);
      color: var(--tgn-lime-bright);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v58-dock-ico svg { width: 21px; height: 21px; filter: drop-shadow(0 0 10px rgba(126, 242, 66, 0.65)); }
    .tgn-v58-dock-txt { min-width: 0; }
    .tgn-v58-dock-txt strong { display: block; font-size: 0.88rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-dock-txt span { display: block; font-size: 0.69rem; color: #9ca3af; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-dock-chev { color: #9ca3af; flex-shrink: 0; display: flex; transition: 0.18s; }
    .tgn-v58-dock-card:hover .tgn-v58-dock-chev { color: var(--tgn-lime-bright); transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO + PRZEZROCZYSTE SZKŁO PRZEPUSZCZAJĄCE ŚWIATŁO TŁA
       ===================================================================== */
    .tgn-v58-bento {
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

    .tgn-v58-mob-subbar { display: none; }
    .tgn-v58-desk-only  { display: inline-flex; }

    .tgn-v58-panel {
      position: relative;
      background:
        radial-gradient(ellipse 65% 55% at 0% 0%, rgba(126, 242, 66, 0.11), transparent 55%),
        linear-gradient(168deg, rgba(14, 26, 20, 0.78) 0%, rgba(7, 13, 10, 0.88) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--tgn-panel-border);
      border-top-color: rgba(180, 255, 150, 0.28);
      border-radius: 18px;
      padding: 1.15rem 1.25rem;
      box-shadow: 0 20px 44px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      min-width: 0; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
      box-sizing: border-box;
    }

    /* Charakterystyczna szmaragdowa łuna z wizualizacji w panelu Top Użytkownicy */
    .tgn-v58-panel.rank-glow {
      background:
        radial-gradient(ellipse 85% 75% at 96% 96%, rgba(110, 238, 56, 0.28) 0%, rgba(34, 197, 94, 0.1) 45%, transparent 72%),
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(250, 204, 21, 0.08), transparent 55%),
        linear-gradient(168deg, rgba(14, 26, 20, 0.8) 0%, rgba(7, 13, 10, 0.9) 100%);
    }

    .tgn-v58-panel-head {
      display: flex; justify-content: space-between; align-items: center;
      gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.9rem;
    }
    .tgn-v58-head-right { display: inline-flex; align-items: center; gap: 0.5rem; }
    .tgn-v58-panel-title {
      display: inline-flex; align-items: center; gap: 0.55rem;
      font-size: 1rem !important; font-weight: 700 !important; text-transform: none !important;
      letter-spacing: -0.2px !important; color: #ffffff !important; margin: 0 !important;
    }
    .tgn-v58-panel-title .ico { color: var(--tgn-lime); display: inline-flex; filter: drop-shadow(0 0 8px rgba(126, 242, 66, 0.45)); }
    .tgn-v58-panel-title .ico.gold { color: var(--tgn-gold); filter: drop-shadow(0 0 8px rgba(250, 204, 21, 0.45)); }
    .tgn-v58-panel-title small { font-size: 0.8rem; font-weight: 400; color: #9ca3af; }

    .tgn-v58-pill-btn {
      background: rgba(126, 242, 66, 0.1); border: 1px solid rgba(126, 242, 66, 0.36);
      color: #d9f99d; border-radius: 999px; padding: 0.34rem 0.88rem;
      font-size: 0.73rem; font-weight: 600; cursor: pointer;
      display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      transition: background 0.18s, color 0.18s, border-color 0.18s, box-shadow 0.18s;
    }
    .tgn-v58-pill-btn:hover { background: var(--tgn-lime); color: #051c09; border-color: var(--tgn-lime); box-shadow: 0 0 18px rgba(126, 242, 66, 0.4); }
    .tgn-v58-pill-btn.gold { background: rgba(250, 204, 21, 0.1); border-color: rgba(250, 204, 21, 0.4); color: #fde047; }
    .tgn-v58-pill-btn.gold:hover { background: var(--tgn-gold); color: #051c09; border-color: var(--tgn-gold); }

    .tgn-v58-switch {
      display: inline-flex; background: rgba(0, 0, 0, 0.48);
      border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 999px; padding: 3px; gap: 2px;
    }
    .tgn-v58-sw-btn {
      background: transparent; border: none; color: #9ca3af; font-size: 0.7rem;
      font-weight: 700; padding: 0.28rem 0.78rem; border-radius: 999px; cursor: pointer;
      transition: 0.18s; white-space: nowrap;
    }
    .tgn-v58-sw-btn.active { background: var(--tgn-lime); color: #051c09; font-weight: 800; }

    /* =====================================================================
       4. CIEMNE SZKLANE KARTY PRODUKTÓW & GIEŁDY C2C
       ===================================================================== */
    .tgn-v58-track-wrap { position: relative; display: flex; align-items: center; flex: 1; }
    .tgn-v58-track {
      display: flex; gap: 0.78rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 2px 2px 4px;
    }
    .tgn-v58-track::-webkit-scrollbar { display: none; }

    .tgn-v58-dark-card {
      flex: 0 0 calc((100% - 2.34rem) / 4);
      min-width: 150px;
      scroll-snap-align: start;
      background: linear-gradient(180deg, rgba(20, 35, 27, 0.9) 0%, rgba(9, 16, 12, 0.96) 100%);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-top-color: rgba(255, 255, 255, 0.18);
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      position: relative;
      box-sizing: border-box;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v58-dark-card:hover {
      transform: translateY(-3px);
      border-color: rgba(126, 242, 66, 0.55);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.62), 0 0 20px rgba(126, 242, 66, 0.14);
    }
    .tgn-v58-dark-card.is-c2c:hover {
      border-color: rgba(250, 204, 21, 0.55);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.62), 0 0 20px rgba(250, 204, 21, 0.14);
    }

    .tgn-v58-img-stage {
      width: 100%; height: 112px;
      background: radial-gradient(circle at 50% 42%, #eef4f0 0%, #d2ddd6 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tgn-v58-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 10px;
      mix-blend-mode: multiply; transition: transform 0.28s ease;
    }
    .tgn-v58-dark-card:hover .tgn-v58-img-stage img { transform: scale(1.06); }

    .tgn-v58-badge {
      position: absolute; top: 7px; left: 7px;
      background: rgba(7, 14, 10, 0.86); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      border: 1px solid rgba(126, 242, 66, 0.45); color: #a3ff68;
      font-size: 0.58rem; font-weight: 800; padding: 2px 7px; border-radius: 6px;
    }
    .tgn-v58-badge.gold { border-color: rgba(250, 204, 21, 0.48); color: #fde047; }
    .tgn-v58-unpin {
      position: absolute; top: 7px; right: 7px;
      background: rgba(220, 38, 38, 0.9); color: #fff; border: none;
      border-radius: 6px; padding: 2px 6px; font-size: 0.56rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v58-card-body { padding: 0.65rem 0.72rem 0.7rem; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .tgn-v58-card-title {
      font-size: 0.77rem; font-weight: 600; color: #f8fafc; line-height: 1.3;
      margin-bottom: 0.22rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2em;
    }
    .tgn-v58-card-sub { font-size: 0.64rem; color: #9ca3af; margin-bottom: 0.5rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-card-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.35rem;
      padding-top: 0.48rem; border-top: 1px solid rgba(255, 255, 255, 0.07); margin-top: auto;
    }
    .tgn-v58-price { display: flex; align-items: baseline; gap: 0.35rem; flex-wrap: wrap; }
    .tgn-v58-price strong { font-size: 0.9rem; font-weight: 800; color: var(--tgn-lime); }
    .is-c2c .tgn-v58-price strong { color: #fde047; }
    .tgn-v58-price span { font-size: 0.65rem; color: #6b7280; text-decoration: line-through; }

    .tgn-v58-circle-act {
      width: 30px; height: 30px; border-radius: 50%;
      background: rgba(126, 242, 66, 0.14); border: 1px solid rgba(126, 242, 66, 0.42);
      color: var(--tgn-lime-bright); display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0; transition: 0.18s;
    }
    .tgn-v58-circle-act:hover { background: var(--tgn-lime); color: #051c09; transform: scale(1.06); box-shadow: 0 0 14px rgba(126, 242, 66, 0.45); }
    .is-c2c .tgn-v58-circle-act { background: rgba(250, 204, 21, 0.12); border-color: rgba(250, 204, 21, 0.4); color: #fde047; }
    .is-c2c .tgn-v58-circle-act:hover { background: var(--tgn-gold); color: #051c09; }

    .tgn-v58-next-btn {
      position: absolute; right: -6px; width: 34px; height: 34px; border-radius: 50%;
      background: rgba(9, 18, 13, 0.94); border: 1px solid rgba(126, 242, 66, 0.52);
      color: var(--tgn-lime); display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65); z-index: 3; transition: 0.18s;
    }
    .tgn-v58-next-btn:hover { background: var(--tgn-lime); color: #051c09; }

    /* =====================================================================
       5. KALENDARZ 2027 — ŻYWE TŁO ZE SŁONECZNĄ PIŁKĄ GOLFOWĄ PO PRAWEJ
       ===================================================================== */
    .tgn-v58-cal-card {
      position: relative;
      border: 1px solid rgba(126, 242, 66, 0.28);
      border-top-color: rgba(185, 255, 155, 0.35);
      border-radius: 18px;
      padding: 1.15rem 1.25rem;
      box-shadow: 0 20px 44px -12px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;
      overflow: hidden; box-sizing: border-box;
      background: #0a1710;
    }
    .tgn-v58-cal-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 82% 65%;
      filter: contrast(1.16) saturate(1.38) brightness(0.95);
      z-index: 0;
    }
    .tgn-v58-cal-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        radial-gradient(circle at 86% 62%, rgba(126, 242, 66, 0.18), transparent 48%),
        linear-gradient(108deg, rgba(6, 15, 10, 0.94) 0%, rgba(7, 17, 12, 0.84) 48%, rgba(8, 19, 13, 0.32) 100%);
    }
    .tgn-v58-cal-card > *:not(.tgn-v58-cal-bg):not(.tgn-v58-cal-overlay) { position: relative; z-index: 2; }

    .tgn-v58-cal-body { display: flex; align-items: flex-start; gap: 0.95rem; }
    .tgn-v58-date-box {
      width: 68px; min-width: 68px; border-radius: 14px;
      background: rgba(6, 14, 10, 0.82); backdrop-filter: blur(10px);
      border: 1px solid rgba(126, 242, 66, 0.3);
      padding: 0.52rem 0.3rem; text-align: center;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
    }
    .tgn-v58-date-dow { font-size: 0.6rem; font-weight: 700; letter-spacing: 0.8px; color: #9ca3af; }
    .tgn-v58-date-num { font-size: 1.55rem; font-weight: 800; color: #ffffff; line-height: 1.1; margin: 2px 0; }
    .tgn-v58-date-mon { font-size: 0.68rem; font-weight: 800; color: var(--tgn-lime); }
    .tgn-v58-cal-info { flex: 1; min-width: 0; }
    .tgn-v58-cal-title { font-size: 0.98rem; font-weight: 700; color: #ffffff; line-height: 1.28; margin: 0 0 0.35rem 0; text-shadow: 0 2px 10px rgba(0,0,0,0.8); }
    .tgn-v58-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.73rem; color: #e5e7eb; margin-bottom: 0.82rem; line-height: 1.35; text-shadow: 0 2px 8px rgba(0,0,0,0.8); }
    .tgn-v58-cal-loc svg { color: var(--tgn-lime); flex-shrink: 0; margin-top: 2px; }
    .tgn-v58-cal-btn {
      background: linear-gradient(135deg, #9cf85c, #52d62e);
      color: #041a08; border: none; border-radius: 999px;
      padding: 0.5rem 1.08rem; font-size: 0.74rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 0 20px rgba(126, 242, 66, 0.38); transition: 0.18s;
    }
    .tgn-v58-cal-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }
    .tgn-v58-cal-next {
      background: rgba(5, 12, 8, 0.76); backdrop-filter: blur(10px);
      border: 1px solid rgba(126, 242, 66, 0.22);
      border-radius: 12px; padding: 0.6rem 0.78rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.18s;
    }
    .tgn-v58-cal-next:hover { border-color: rgba(126, 242, 66, 0.58); }

    /* 6. TOP UŻYTKOWNICY */
    .tgn-v58-rank-list { display: flex; flex-direction: column; margin-bottom: 0.85rem; }
    .tgn-v58-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      padding: 0.58rem 0.35rem; border-top: 1px solid var(--tgn-hairline);
    }
    .tgn-v58-rank-row:first-child { border-top: none; }
    .tgn-v58-rank-row.me {
      margin-top: 0.25rem; padding: 0.52rem 0.65rem; border-top: none; border-radius: 10px;
      background: rgba(126, 242, 66, 0.12); border: 1px solid rgba(126, 242, 66, 0.28);
    }
    .tgn-v58-rank-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .tgn-v58-rank-num { font-size: 0.84rem; font-weight: 700; color: #e5e7eb; width: 18px; text-align: center; }
    .tgn-v58-rank-name { font-size: 0.84rem; font-weight: 600; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-rank-pts { font-size: 0.78rem; font-weight: 700; color: #e5e7eb; white-space: nowrap; }
    .tgn-v58-rank-cta {
      width: 100%; background: rgba(10, 22, 14, 0.55); border: 1px solid rgba(126, 242, 66, 0.36);
      color: #f1f5f9; border-radius: 999px; padding: 0.52rem; font-size: 0.76rem; font-weight: 600;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v58-rank-cta:hover { background: var(--tgn-lime); color: #041a08; }

    /* 7. FORUM GOLFOWE */
    .tgn-v58-ftabs { display: flex; align-items: center; gap: 0.45rem; overflow-x: auto; scrollbar-width: none; margin-bottom: 0.7rem; }
    .tgn-v58-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v58-ftab {
      background: transparent; border: 1px solid transparent; color: #9ca3af;
      border-radius: 999px; padding: 0.34rem 0.9rem; font-size: 0.74rem; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: 0.18s;
    }
    .tgn-v58-ftab:hover { color: #ffffff; background: rgba(255, 255, 255, 0.06); }
    .tgn-v58-ftab.active { background: var(--tgn-lime); color: #041a08; font-weight: 800; box-shadow: 0 0 16px rgba(126, 242, 66, 0.38); }

    .tgn-v58-flist { display: flex; flex-direction: column; }
    .tgn-v58-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.85rem; padding: 0.72rem 0.48rem; border-top: 1px solid var(--tgn-hairline);
      cursor: pointer; border-radius: 10px; transition: background 0.16s; min-width: 0;
    }
    .tgn-v58-frow:first-child { border-top: none; }
    .tgn-v58-frow:hover { background: rgba(126, 242, 66, 0.08); }
    .tgn-v58-frow-left { display: flex; align-items: center; gap: 0.82rem; min-width: 0; flex: 1; }
    .tgn-v58-fthumb { width: 60px; height: 38px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.16); }
    .tgn-v58-fbody { min-width: 0; flex: 1; }
    .tgn-v58-ftitle { font-size: 0.86rem; font-weight: 600; color: #f8fafc; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-fmeta { font-size: 0.69rem; color: #9ca3af; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v58-fmeta strong { color: #d1d5db; font-weight: 600; }
    .tgn-v58-frow-right { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .tgn-v58-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; color: #9ca3af; font-weight: 500; }
    .tgn-v58-fbadge { font-size: 0.66rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; min-width: 64px; text-align: center; }
    .tgn-v58-fbadge.hot { background: linear-gradient(135deg, #fb923c, #ea580c); color: #fff; }
    .tgn-v58-fbadge.new { background: linear-gradient(135deg, #65f046, #16a34a); color: #041a08; }
    .tgn-v58-fbadge.std { background: rgba(255, 255, 255, 0.08); color: #d1d5db; }

    /* 8. MODAL WYRÓŻNIANIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.82);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: #0b140f; border: 1px solid rgba(126, 242, 66, 0.45);
      border-radius: 18px; padding: 1.2rem 1.3rem; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(0, 0, 0, 0.45); padding: 0.25rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #9ca3af; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
    .tgn-prom-tab.active { background: var(--tgn-lime); color: #041a08; font-weight: 800; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.75rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #9ca3af; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #0b140f; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 9. PŁYWAJĄCY DYMEK AI & CZAT */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 16px !important; left: 16px !important;
      background: rgba(10, 20, 15, 0.92) !important; color: #f8fafc !important;
      border: 1px solid rgba(126, 242, 66, 0.55) !important; border-radius: 999px !important;
      padding: 0.52rem 0.95rem !important; font-size: 0.75rem !important; font-weight: 700 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.7), 0 0 16px rgba(126, 242, 66, 0.16) !important;
      transition: transform 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) !important; border-color: var(--tgn-lime) !important; }
    .tgn-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--tgn-lime); box-shadow: 0 0 10px var(--tgn-lime); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 68px !important; left: 16px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: #0b140f; border: 1px solid rgba(126, 242, 66, 0.48);
      border-radius: 16px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(0, 0, 0, 0.45); border-bottom: 1px solid rgba(255, 255, 255, 0.08); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); color: #9ca3af; border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: var(--tgn-lime); color: #041a08; border-color: var(--tgn-lime); font-weight: 800; }
    .tgn-ai-pop-tab.active.chat { background: #38bdf8; color: #041e2b; border-color: #38bdf8; font-weight: 800; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.4; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(126, 242, 66, 0.12); border-left: 3px solid var(--tgn-lime); color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.06); border-left: 3px solid #facc15; color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(56, 189, 248, 0.15); border-right: 3px solid #38bdf8; color: #e0f2fe; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(0, 0, 0, 0.4); border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 0.44rem 0.6rem; color: #fff; font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* RESPONSYWNOŚĆ */
    @media (max-width: 1120px) and (min-width: 861px) {
      #appContainer:has(.tgn-v58-wrap) { padding: 0 0.8rem 2rem !important; }
      .tgn-v58-hero { min-height: 310px; padding: 1.8rem 0.8rem 3.8rem; }
      .tgn-v58-dock { margin-top: -2.6rem; gap: 0.6rem; }
      .tgn-v58-dock-card { padding: 0.72rem 0.75rem; }
      .tgn-v58-dock-ico { width: 32px; height: 32px; }
      .tgn-v58-dock-ico svg { width: 17px; height: 17px; }
      .tgn-v58-dock-txt strong { font-size: 0.78rem; }
      .tgn-v58-bento { grid-template-columns: minmax(0, 1.95fr) minmax(0, 1fr); gap: 0.85rem; }
      .tgn-v58-dark-card { min-width: 134px; }
      .tgn-v58-img-stage { height: 96px; }
      .tgn-v58-card-body { padding: 0.55rem 0.6rem 0.6rem; }
      .tgn-v58-card-title { font-size: 0.72rem; }
    }

    @media (max-width: 860px) {
      .tgn-v58-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      .tgn-v58-mob-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; margin-bottom: 0.7rem; flex-wrap: wrap;
      }
      .tgn-v58-desk-only { display: none !important; }
      .tgn-v58-mob-hidden { display: none !important; }
      .tgn-v58-rank-row.me { display: none; }
      .tgn-v58-dark-card { flex: 0 0 46%; min-width: 152px; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v58-wrap) { padding: 0.45rem 0.65rem 2rem !important; }
      .tgn-v58-wrap { gap: 0.72rem; padding: 0 0 4.6rem !important; }
      .tgn-v58-bento { gap: 0.72rem; }

      .tgn-v58-hero {
        min-height: 162px;
        padding: 1.05rem 1.05rem 1.15rem;
        border-radius: 16px;
        border: 1px solid rgba(126, 242, 66, 0.22);
      }
      .tgn-v58-hero-ribbon { height: 70px; }
      .tgn-v58-eyebrow { font-size: 0.58rem; letter-spacing: 1.6px; margin-bottom: 0.2rem; }
      .tgn-v58-hero-h1 { font-size: 1.42rem; margin-bottom: 0.25rem; }
      .tgn-v58-hero-sub { font-size: 0.73rem; margin-bottom: 0.8rem; }
      .tgn-v58-cta-pill { padding: 0.48rem 1rem; font-size: 0.74rem; gap: 5px; }
      .tgn-v58-avatars img { width: 24px; height: 24px; margin-left: -6px; }
      .tgn-v58-members span { font-size: 0.66rem; }
      .tgn-v58-script-quote { display: none; }

      .tgn-v58-dock { grid-template-columns: repeat(5, 1fr); gap: 0.38rem; margin-top: 0; }
      .tgn-v58-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.54rem 0.2rem; border-radius: 12px; gap: 0.28rem;
      }
      .tgn-v58-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v58-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v58-dock-ico svg { width: 16px; height: 16px; }
      .tgn-v58-dock-txt { width: 100%; }
      .tgn-v58-dock-txt strong { font-size: 0.63rem; }
      .tgn-v58-dock-txt span, .tgn-v58-dock-chev { display: none; }

      .tgn-v58-panel, .tgn-v58-cal-card { padding: 0.88rem; border-radius: 15px; }
      .tgn-v58-panel-head { margin-bottom: 0.6rem; }
      .tgn-v58-panel-title { font-size: 0.88rem !important; }
      .tgn-v58-panel-title small { display: none; }
      .tgn-v58-pill-btn { padding: 0.26rem 0.68rem; font-size: 0.65rem; }

      .tgn-v58-track { gap: 0.55rem; }
      .tgn-v58-dark-card { flex: 0 0 46.5%; min-width: 148px; border-radius: 12px; }
      .tgn-v58-img-stage { height: 90px; }
      .tgn-v58-card-body { padding: 0.55rem 0.58rem 0.6rem; }
      .tgn-v58-card-title { font-size: 0.72rem; }
      .tgn-v58-card-sub { font-size: 0.59rem; margin-bottom: 0.32rem; }
      .tgn-v58-price strong { font-size: 0.82rem; }
      .tgn-v58-circle-act { width: 26px; height: 26px; }
      .tgn-v58-next-btn { display: none; }

      .tgn-v58-ftabs { margin-bottom: 0.45rem; gap: 0.28rem; }
      .tgn-v58-ftab { padding: 0.24rem 0.62rem; font-size: 0.64rem; }
      .tgn-v58-fthumb { display: none; }
      .tgn-v58-frow { padding: 0.52rem 0.15rem; gap: 0.45rem; }
      .tgn-v58-ftitle { font-size: 0.75rem; }
      .tgn-v58-fmeta { font-size: 0.6rem; }
      .tgn-v58-fstat.views { display: none; }
      .tgn-v58-fbadge { min-width: auto; font-size: 0.58rem; padding: 2px 7px; }

      .tgn-v58-date-box { width: 56px; min-width: 56px; padding: 0.38rem 0.2rem; }
      .tgn-v58-date-num { font-size: 1.25rem; }
      .tgn-v58-cal-title { font-size: 0.85rem; }
      .tgn-v58-cal-loc { font-size: 0.67rem; margin-bottom: 0.55rem; }
      .tgn-v58-cal-btn { padding: 0.38rem 0.85rem; font-size: 0.68rem; }
      .tgn-v58-cal-next { display: none; }

      .tgn-prom-grid { grid-template-columns: 1fr; }
      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.46rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v58Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;');

const _v58StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v58GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v58GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v58Icons = {
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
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
      ? `<p style="font-size:0.76rem; color:#9ca3af; text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v58Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#9ca3af;">${_v58Esc(c.loft)} • Stan: ${_v58Esc(c.cond)} • ${_v58Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v58-pill-btn" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-lime); font-size:0.92rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:#9ca3af;">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
          </div>
          <button type="button" style="background:rgba(255,255,255,0.1); border:none; color:#fff; width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="window.HomeFeaturedC2C.closeModal()">✕</button>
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
              <input type="text" id="promAdCity" value="${_v58Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v58-cta-pill" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v58Icons.msgSm}<span>AI & Czat</span>`;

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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}"><strong>${_v58Esc(m.sender)}:</strong> ${_v58Esc(m.text)}</div>`).join('')
      : (window.AppData.chatMessages || []).map(m => `<div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}"><strong>${_v58Esc(m.sender)}:</strong> ${_v58Esc(m.text)}</div>`).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.82rem; color:#fff;">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
        </div>
        <button type="button" style="background:rgba(255,255,255,0.1); border:none; color:#fff; width:26px; height:26px; border-radius:50%; cursor:pointer;" onclick="window.FloatingAiWidget.close()">✕</button>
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
        <button type="button" style="background:${isAi ? 'var(--tgn-lime)' : '#38bdf8'}; color:#041a08;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v58.0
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
      { tab: 'sklep', icon: _v58Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v58Icons.trade, title: 'Giełda C2C', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v58Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v58Icons.flag, title: 'Pola', sub: 'Atlas 25 pól' },
      { tab: 'profile', icon: _v58Icons.bag, title: 'Moja Torba 3D', sub: 'Sprawdź swój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v58-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v58-dock-left">
          <span class="tgn-v58-dock-ico">${item.icon}</span>
          <div class="tgn-v58-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v58-dock-chev">${_v58Icons.chevron}</span>
      </div>
    `).join('');

    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v58GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v58GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v58-dark-card is-c2c" onclick="window.app.switchTab('marketplace')">
          <div class="tgn-v58-img-stage">
            <img src="${_v58Esc(imgUrl)}" alt="${_v58Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v58Esc(fallbackUrl)}';">
            <span class="tgn-v58-badge gold">${_v58Esc(ad.cond || '9/10')}</span>
            ${isAdmin ? `<button type="button" class="tgn-v58-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
          </div>
          <div class="tgn-v58-card-body">
            <div>
              <div class="tgn-v58-card-title">${_v58Esc(ad.title)}</div>
              <div class="tgn-v58-card-sub">${_v58Esc(ad.seller)} • ${_v58Esc(ad.city)}</div>
            </div>
            <div class="tgn-v58-card-foot">
              <div class="tgn-v58-price"><strong>${ad.price} zł</strong></div>
              <button type="button" class="tgn-v58-circle-act" title="Napisz do sprzedawcy" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                ${_v58Icons.msgSm}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v58GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v58GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v58-dark-card" onclick="${openFn}">
          <div class="tgn-v58-img-stage">
            <img src="${_v58Esc(imgUrl)}" alt="${_v58Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v58Esc(fallbackUrl)}';">
            ${discPct > 0 ? `<span class="tgn-v58-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v58-badge gold">CPO</span>` : '')}
          </div>
          <div class="tgn-v58-card-body">
            <div>
              <div class="tgn-v58-card-title">${_v58Esc(prod.name)}</div>
              <div class="tgn-v58-card-sub">${_v58Esc(prod.brand || 'Pro Shop')}${prod.loft ? ' • ' + _v58Esc(prod.loft) : ''}</div>
            </div>
            <div class="tgn-v58-card-foot">
              <div class="tgn-v58-price">
                <strong>${prod.price} zł</strong>
                ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
              </div>
              <button type="button" class="tgn-v58-circle-act" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                ${_v58Icons.cartSm}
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
      const cleanCat = _v58StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v58-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v58-fbadge new">Nowy</span>`
          : `<span class="tgn-v58-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v58-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v58-frow-left">
            <img class="tgn-v58-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v58-fbody">
              <div class="tgn-v58-ftitle">${_v58Esc(post.title)}</div>
              <div class="tgn-v58-fmeta">
                <strong>${_v58Esc(cleanCat)}</strong> • ${_v58Esc(post.date || 'Dzisiaj')} • przez ${_v58Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v58-frow-right">
            <span class="tgn-v58-fstat">${_v58Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v58-fstat views">${_v58Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v58StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v58StripEmoji(secondEvent.title);

    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#facc15' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#d1d5db' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#fb923c' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v58-rank-row">
        <div class="tgn-v58-rank-left">
          <span class="tgn-v58-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v58Icons.crown}</span>
          <span class="tgn-v58-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v58-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v58-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v58-rank-left">
          <span class="tgn-v58-rank-num" style="color:var(--tgn-lime);">#14</span>
          <span class="tgn-v58-rank-name">${_v58Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v58-rank-pts" style="color:var(--tgn-lime);">HCP ${_v58Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';
    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <!-- Świetlna scena w tle (łuki energii + szmaragdowe łuny za szkłem) -->
      <div class="tgn-v58-bg-fx" aria-hidden="true">
        <div class="tgn-v58-orb orb-1"></div>
        <div class="tgn-v58-orb orb-2"></div>
        <div class="tgn-v58-orb orb-3"></div>
        <div class="tgn-v58-orb orb-4"></div>
        <svg class="tgn-v58-bg-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="tgnWaveG1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#7ef242" stop-opacity="0"/>
              <stop offset="35%" stop-color="#7ef242" stop-opacity="0.55"/>
              <stop offset="70%" stop-color="#4ade80" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#7ef242" stop-opacity="0"/>
            </linearGradient>
            <filter id="tgnWaveBlur"><feGaussianBlur stdDeviation="5"/></filter>
          </defs>
          <path d="M-80,220 C260,360 520,110 920,260 C1180,350 1320,240 1520,160" fill="none" stroke="url(#tgnWaveG1)" stroke-width="5" filter="url(#tgnWaveBlur)"/>
          <path d="M-60,640 C300,500 680,780 1080,590 C1280,495 1400,560 1520,510" fill="none" stroke="url(#tgnWaveG1)" stroke-width="4" filter="url(#tgnWaveBlur)"/>
          <path d="M-80,232 C260,372 520,122 920,272 C1180,362 1320,252 1520,172" fill="none" stroke="url(#tgnWaveG1)" stroke-width="1.2"/>
        </svg>
      </div>

      <div class="tgn-v58-wrap">

        <!-- 1. PEŁNOSZEROKOŚCIOWY HERO „GOLDEN HOUR” -->
        <section class="tgn-v58-hero">
          <img class="tgn-v58-hero-img" src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1600&q=85" alt="TGN Global Golf">
          <div class="tgn-v58-hero-sun"></div>
          <div class="tgn-v58-hero-vignette"></div>
          <svg class="tgn-v58-hero-ribbon" viewBox="0 0 1440 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="tgnHeroRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#7ef242" stop-opacity="0.05"/>
                <stop offset="28%" stop-color="#8ef856" stop-opacity="0.72"/>
                <stop offset="68%" stop-color="#facc15" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#7ef242" stop-opacity="0.55"/>
              </linearGradient>
              <filter id="tgnRibGlow"><feGaussianBlur stdDeviation="4"/></filter>
            </defs>
            <path d="M-40,125 C280,155 560,30 980,98 C1200,132 1350,80 1480,42" fill="none" stroke="url(#tgnHeroRib)" stroke-width="6" filter="url(#tgnRibGlow)"/>
            <path d="M-40,125 C280,155 560,30 980,98 C1200,132 1350,80 1480,42" fill="none" stroke="url(#tgnHeroRib)" stroke-width="1.6"/>
          </svg>

          <div class="tgn-v58-hero-inner">
            <div class="tgn-v58-hero-content">
              <span class="tgn-v58-eyebrow">TGN GLOBAL GOLF</span>
              <h1 class="tgn-v58-hero-h1">Pasja. Sprzęt. <span>Społeczność.</span></h1>
              <p class="tgn-v58-hero-sub">Giełda C2C • Sklep • Forum • Pola</p>
              <div class="tgn-v58-hero-actions">
                <button type="button" class="tgn-v58-cta-pill" onclick="window.app.switchTab('marketplace')">
                  Przeglądaj giełdę ${_v58Icons.arrow}
                </button>
                <div class="tgn-v58-members">
                  <div class="tgn-v58-avatars">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                  </div>
                  <span>+12k członków</span>
                </div>
              </div>
            </div>
            <div class="tgn-v58-script-quote">Golf łączy ludzi</div>
          </div>
        </section>

        <!-- 2. LEWITUJĄCY PASEK 5 MODUŁÓW -->
        <section class="tgn-v58-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO -->
        <div class="tgn-v58-bento">

          <!-- WYRÓŻNIONE C2C -->
          <section class="tgn-v58-panel tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v58-mob-hidden'}">
            <div>
              <div class="tgn-v58-panel-head">
                <h2 class="tgn-v58-panel-title">
                  <span class="ico gold">${_v58Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v58-head-right">
                  <button type="button" class="tgn-v58-pill-btn gold tgn-v58-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
                  <button type="button" class="tgn-v58-pill-btn gold" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v58Icons.arrow}
                  </button>
                </div>
              </div>

              <div class="tgn-v58-mob-subbar">
                <div class="tgn-v58-switch">
                  <button type="button" class="tgn-v58-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v58-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v58-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v58-track-wrap">
              <div class="tgn-v58-track" id="tgnV58C2cTrack">${c2cCardsHTML}</div>
              <button type="button" class="tgn-v58-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV58C2cTrack')">
                ${_v58Icons.arrow}
              </button>
            </div>
          </section>

          <!-- KALENDARZ 2027 (Z WIDOCZNĄ SŁONECZNĄ PIŁKĄ GOLFOWĄ) -->
          <section class="tgn-v58-cal-card tgn-area-calendar">
            <img class="tgn-v58-cal-bg" src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80" alt="Turniej golfowy">
            <div class="tgn-v58-cal-overlay"></div>

            <div>
              <div class="tgn-v58-panel-head" style="margin-bottom:0.75rem;">
                <h2 class="tgn-v58-panel-title">
                  <span class="ico">${_v58Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v58-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Zobacz pełny ${_v58Icons.arrow}
                </button>
              </div>

              <div class="tgn-v58-cal-body">
                <div class="tgn-v58-date-box">
                  <div class="tgn-v58-date-dow">SOB</div>
                  <div class="tgn-v58-date-num">${_v58Esc(evDayNum)}</div>
                  <div class="tgn-v58-date-mon">${_v58Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v58-cal-info">
                  <h3 class="tgn-v58-cal-title">${_v58Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v58-cal-loc">
                    ${_v58Icons.pin}
                    <span>${_v58Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v58-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v58Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v58-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:700; text-transform:uppercase; letter-spacing:0.6px; color:var(--tgn-lime);">Następny turniej</span>
                <strong style="display:block; font-size:0.76rem; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v58Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.64rem; color:#d1d5db;">${_v58Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-lime); flex-shrink:0; display:inline-flex;">${_v58Icons.chevron}</span>
            </div>
          </section>

          <!-- SKLEP GOLFOWY -->
          <section class="tgn-v58-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v58-mob-hidden' : ''}">
            <div>
              <div class="tgn-v58-panel-head">
                <h2 class="tgn-v58-panel-title">
                  <span class="ico">${_v58Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v58-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v58Icons.arrow}
                </button>
              </div>

              <div class="tgn-v58-mob-subbar">
                <div class="tgn-v58-switch">
                  <button type="button" class="tgn-v58-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v58-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v58-track-wrap">
              <div class="tgn-v58-track" id="tgnV58ShopTrack">${shopCardsHTML}</div>
              <button type="button" class="tgn-v58-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollTrack('tgnV58ShopTrack')">
                ${_v58Icons.arrow}
              </button>
            </div>
          </section>

          <!-- TOP UŻYTKOWNICY (ZE SZMARAGDOWĄ ŁUNĄ W NAROŻNIKU) -->
          <section class="tgn-v58-panel rank-glow tgn-area-ranking">
            <div>
              <div class="tgn-v58-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v58-panel-title">
                  <span class="ico gold">${_v58Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>
              <div class="tgn-v58-rank-list">${leaderboardHTML}</div>
            </div>

            <button type="button" class="tgn-v58-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v58Icons.arrow}
            </button>
          </section>

          <!-- FORUM GOLFOWE -->
          <section class="tgn-v58-panel tgn-area-forum">
            <div>
              <div class="tgn-v58-panel-head" style="margin-bottom:0.6rem;">
                <h2 class="tgn-v58-panel-title">
                  <span class="ico">${_v58Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v58-pill-btn" onclick="window.app.switchTab('forum')">
                  Zobacz wszystkie ${_v58Icons.arrow}
                </button>
              </div>

              <div class="tgn-v58-ftabs">
                <button type="button" class="tgn-v58-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v58-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v58-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje tematy</button>
                <button type="button" class="tgn-v58-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v58-flist">${forumRowsHTML}</div>
            </div>
          </section>

        </div>
      </div>
    `;
  }
};
