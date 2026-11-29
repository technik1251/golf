/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v48.0 (js/home.js)
   - Domyślnie: Wyróżnione C2C jako pierwsze, Pro Shop jako druga zakładka
   - Spójny ciemnoszmaragdowy design (bez gryzących białych prostokątów)
   - Równy pasek 5 ikon na telefonie (1 rząd) / 5 kart na komputerze
   - Naturalna typografia nagłówków + głębszy kontrast Hero
   - Samodzielny pływający dymek AI & Czat (lewy dolny róg)
   ========================================================================= */

(function injectHomeV48Styles() {
  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles',
    'tgnHomeV46Styles', 'tgnHomeV47Styles', 'tgnHomeV48Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV48Styles';
  style.textContent = `
    :root {
      --tgn-lime: #7ce846;
      --tgn-lime-soft: rgba(124, 232, 70, 0.14);
      --tgn-gold: #facc15;
      --tgn-surface: rgba(10, 21, 16, 0.92);
      --tgn-surface-2: rgba(15, 31, 23, 0.9);
      --tgn-border: rgba(148, 163, 184, 0.15);
      --tgn-border-lime: rgba(124, 232, 70, 0.24);
    }

    .tgn-v48-wrap {
      max-width: 1240px;
      width: 100%;
      margin: 0 auto;
      padding: 0.35rem 0 5rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
    }

    /* 1. HERO BANNER — głębszy, czysty kontrast bez szarej mgły */
    .tgn-v48-hero {
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      min-height: 245px;
      padding: 1.7rem 2rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border: 1px solid var(--tgn-border-lime);
      background:
        radial-gradient(circle at 14% 20%, rgba(124, 232, 70, 0.22), transparent 46%),
        linear-gradient(100deg, rgba(4, 12, 9, 0.97) 0%, rgba(6, 17, 13, 0.88) 48%, rgba(6, 16, 12, 0.55) 78%, rgba(4, 12, 9, 0.82) 100%),
        url('https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1500&q=85') center 45%/cover no-repeat;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .tgn-v48-hero-content {
      position: relative;
      z-index: 2;
      max-width: 540px;
    }
    .tgn-v48-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--tgn-lime);
      margin-bottom: 0.35rem;
    }
    .tgn-v48-hero-h1 {
      font-size: 2.35rem;
      font-weight: 900;
      line-height: 1.08;
      letter-spacing: -0.6px;
      color: #ffffff;
      margin: 0 0 0.45rem 0;
      text-transform: none !important;
    }
    .tgn-v48-hero-h1 span { color: var(--tgn-lime); }
    .tgn-v48-hero-sub {
      font-size: 0.9rem;
      font-weight: 500;
      color: #cbd5e1;
      margin: 0 0 1.15rem 0;
    }
    .tgn-v48-hero-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.9rem;
    }
    .tgn-v48-cta-lime {
      background: linear-gradient(135deg, #86ef4c, #4ade42);
      color: #041d0a;
      border: none;
      border-radius: 999px;
      padding: 0.62rem 1.25rem;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      box-shadow: 0 8px 22px rgba(124, 232, 70, 0.28);
      transition: transform 0.2s, filter 0.2s;
    }
    .tgn-v48-cta-lime:hover { transform: translateY(-2px); filter: brightness(1.06); }
    .tgn-v48-members {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    .tgn-v48-avatars { display: flex; align-items: center; }
    .tgn-v48-avatars img {
      width: 28px; height: 28px; border-radius: 50%; object-fit: cover;
      border: 2px solid #07150f; margin-left: -8px; background: #1e293b;
    }
    .tgn-v48-avatars img:first-child { margin-left: 0; }
    .tgn-v48-members span {
      font-size: 0.74rem; font-weight: 700; color: #e2e8f0;
    }
    .tgn-v48-script-quote {
      position: absolute; right: 2rem; bottom: 1.35rem;
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', cursive;
      font-style: italic; font-size: 1.85rem; color: rgba(255, 255, 255, 0.85);
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.75);
      transform: rotate(-7deg); pointer-events: none; z-index: 2;
    }

    /* 2. PASEK 5 DZIAŁÓW — IDENTYCZNA FORMA KAŻDEGO KAFELKA */
    .tgn-v48-dock {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.65rem;
    }
    .tgn-v48-dock-card {
      background: linear-gradient(160deg, rgba(14, 30, 22, 0.9), rgba(8, 17, 13, 0.96));
      border: 1px solid var(--tgn-border);
      border-radius: 14px;
      padding: 0.72rem 0.85rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.55rem;
      cursor: pointer;
      transition: transform 0.2s, border-color 0.2s, background 0.2s;
      min-width: 0;
    }
    .tgn-v48-dock-card:hover {
      transform: translateY(-2px);
      border-color: var(--tgn-lime);
      background: rgba(18, 38, 28, 0.95);
    }
    .tgn-v48-dock-left {
      display: flex;
      align-items: center;
      gap: 0.62rem;
      min-width: 0;
    }
    .tgn-v48-dock-ico {
      width: 36px; height: 36px; border-radius: 10px;
      background: var(--tgn-lime-soft);
      border: 1px solid rgba(124, 232, 70, 0.28);
      color: var(--tgn-lime);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tgn-v48-dock-txt { min-width: 0; }
    .tgn-v48-dock-txt strong {
      display: block; font-size: 0.82rem; font-weight: 700; color: #f8fafc;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v48-dock-txt span {
      display: block; font-size: 0.65rem; color: #94a3b8;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v48-dock-chev { color: #64748b; flex-shrink: 0; display: flex; transition: 0.2s; }
    .tgn-v48-dock-card:hover .tgn-v48-dock-chev { color: var(--tgn-lime); transform: translateX(2px); }

    /* 3. GŁÓWNA SIATKA 2-KOLUMNOWA */
    .tgn-v48-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr);
      gap: 0.95rem;
      align-items: start;
    }
    .tgn-v48-col {
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      min-width: 0;
    }

    /* Szklane panele — stonowane, spójne ramki */
    .tgn-v48-panel {
      background: linear-gradient(170deg, rgba(12, 24, 19, 0.92), rgba(7, 14, 11, 0.97));
      border: 1px solid var(--tgn-border);
      border-radius: 18px;
      padding: 1.05rem 1.15rem;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.48);
      min-width: 0;
      overflow: hidden;
    }
    .tgn-v48-panel-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.55rem;
      flex-wrap: wrap;
      margin-bottom: 0.72rem;
    }
    .tgn-v48-panel-title {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.96rem !important;
      font-weight: 800 !important;
      text-transform: none !important;
      letter-spacing: -0.2px !important;
      color: #f8fafc !important;
      margin: 0 !important;
    }
    .tgn-v48-panel-title .ico { color: var(--tgn-lime); display: inline-flex; }
    .tgn-v48-panel-title small { font-size: 0.76rem; font-weight: 500; color: #94a3b8; }

    .tgn-v48-pill-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(124, 232, 70, 0.32);
      color: #d9f99d;
      border-radius: 999px;
      padding: 0.3rem 0.75rem;
      font-size: 0.7rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
      transition: 0.2s;
    }
    .tgn-v48-pill-btn:hover { background: var(--tgn-lime); color: #05220c; border-color: var(--tgn-lime); }
    .tgn-v48-pill-btn.gold {
      background: rgba(250, 204, 21, 0.12);
      border-color: rgba(250, 204, 21, 0.45);
      color: var(--tgn-gold);
    }
    .tgn-v48-pill-btn.gold:hover { background: var(--tgn-gold); color: #05220c; }

    /* 4. SEKCJA WYRÓŻNIONE C2C / PRO SHOP — CIEMNE, SPÓJNE KARTY */
    .tgn-v48-subbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      flex-wrap: wrap;
    }
    .tgn-v48-switch {
      display: inline-flex;
      background: rgba(0, 0, 0, 0.38);
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 999px;
      padding: 3px;
      gap: 2px;
    }
    .tgn-v48-sw-btn {
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.28rem 0.75rem;
      border-radius: 999px;
      cursor: pointer;
      transition: 0.18s;
      white-space: nowrap;
    }
    .tgn-v48-sw-btn.active {
      background: var(--tgn-lime);
      color: #041d0a;
      font-weight: 800;
    }

    .tgn-v48-track-wrap { position: relative; display: flex; align-items: center; }
    .tgn-v48-track {
      display: flex;
      gap: 0.72rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      width: 100%;
      padding: 2px 0;
    }
    .tgn-v48-track::-webkit-scrollbar { display: none; }

    /* Elegancka ciemna karta ogłoszenia / produktu */
    .tgn-v48-item-card {
      flex: 0 0 calc((100% - 2.16rem) / 4);
      min-width: 175px;
      scroll-snap-align: start;
      background: linear-gradient(160deg, rgba(19, 36, 28, 0.92), rgba(9, 18, 14, 0.98));
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-radius: 14px;
      padding: 0.62rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      position: relative;
      transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    .tgn-v48-item-card:hover {
      transform: translateY(-2px);
      border-color: rgba(124, 232, 70, 0.55);
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
    }
    .tgn-v48-item-card.is-c2c {
      border-color: rgba(250, 204, 21, 0.26);
    }
    .tgn-v48-item-card.is-c2c:hover {
      border-color: rgba(250, 204, 21, 0.7);
    }

    .tgn-v48-img-frame {
      width: 100%;
      height: 112px;
      border-radius: 10px;
      background: linear-gradient(145deg, #f8fafc, #e2e8f0);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      margin-bottom: 0.55rem;
      overflow: hidden;
    }
    .tgn-v48-img-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.28s ease;
    }
    .tgn-v48-item-card:hover .tgn-v48-img-frame img { transform: scale(1.04); }

    .tgn-v48-badge {
      position: absolute;
      top: 6px;
      left: 6px;
      background: rgba(6, 17, 12, 0.88);
      backdrop-filter: blur(6px);
      color: var(--tgn-lime);
      border: 1px solid rgba(124, 232, 70, 0.45);
      font-size: 0.56rem;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 6px;
      letter-spacing: 0.3px;
    }
    .tgn-v48-badge.gold {
      color: var(--tgn-gold);
      border-color: rgba(250, 204, 21, 0.55);
    }
    .tgn-v48-unpin {
      position: absolute;
      top: 6px;
      right: 6px;
      background: rgba(220, 38, 38, 0.92);
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 2px 6px;
      font-size: 0.56rem;
      font-weight: 800;
      cursor: pointer;
    }

    .tgn-v48-item-kicker {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      font-size: 0.6rem;
      font-weight: 700;
      color: #94a3b8;
      margin-bottom: 0.18rem;
    }
    .tgn-v48-item-kicker span:first-child { color: var(--tgn-lime); }
    .is-c2c .tgn-v48-item-kicker span:first-child { color: var(--tgn-gold); }

    .tgn-v48-item-title {
      font-size: 0.77rem;
      font-weight: 700;
      color: #f8fafc;
      line-height: 1.28;
      margin-bottom: 0.22rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 2em;
    }
    .tgn-v48-item-sub {
      font-size: 0.63rem;
      color: #94a3b8;
      margin-bottom: 0.45rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-v48-item-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.35rem;
      padding-top: 0.45rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tgn-v48-item-price {
      display: flex;
      align-items: baseline;
      gap: 0.32rem;
      flex-wrap: wrap;
    }
    .tgn-v48-item-price strong {
      font-size: 0.88rem;
      font-weight: 800;
      color: #ffffff;
    }
    .is-c2c .tgn-v48-item-price strong { color: var(--tgn-gold); }
    .tgn-v48-item-price span {
      font-size: 0.64rem;
      color: #64748b;
      text-decoration: line-through;
    }
    .tgn-v48-action-ic {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--tgn-lime-soft);
      border: 1px solid rgba(124, 232, 70, 0.38);
      color: var(--tgn-lime);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: 0.18s;
    }
    .tgn-v48-action-ic:hover { background: var(--tgn-lime); color: #041d0a; }
    .tgn-v48-chat-pill {
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.38);
      color: #7dd3fc;
      border-radius: 7px;
      padding: 3px 8px;
      font-size: 0.64rem;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
      transition: 0.18s;
    }
    .tgn-v48-chat-pill:hover { background: #38bdf8; color: #041e2b; }

    .tgn-v48-next-btn {
      position: absolute;
      right: -6px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(8, 20, 15, 0.95);
      border: 1.5px solid rgba(124, 232, 70, 0.55);
      color: var(--tgn-lime);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.7);
      z-index: 3;
      transition: 0.18s;
    }
    .tgn-v48-next-btn:hover { background: var(--tgn-lime); color: #041d0a; }

    /* 5. KOMPAKTOWE FORUM GOLFOWE (NIŻEJ I MNIEJSZE) */
    .tgn-v48-forum-panel { padding: 0.9rem 1.05rem; }
    .tgn-v48-ftabs {
      display: flex; align-items: center; gap: 0.35rem;
      overflow-x: auto; scrollbar-width: none; margin-bottom: 0.5rem;
    }
    .tgn-v48-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v48-ftab {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #94a3b8;
      border-radius: 999px;
      padding: 0.24rem 0.68rem;
      font-size: 0.66rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: 0.18s;
    }
    .tgn-v48-ftab:hover { color: #fff; border-color: rgba(124, 232, 70, 0.4); }
    .tgn-v48-ftab.active { background: var(--tgn-lime); border-color: var(--tgn-lime); color: #041d0a; font-weight: 800; }

    .tgn-v48-flist { display: flex; flex-direction: column; }
    .tgn-v48-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.65rem; padding: 0.48rem 0.3rem;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      cursor: pointer; border-radius: 8px; transition: background 0.18s; min-width: 0;
    }
    .tgn-v48-frow:first-child { border-top: none; }
    .tgn-v48-frow:hover { background: rgba(124, 232, 70, 0.06); }
    .tgn-v48-frow-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; flex: 1; }
    .tgn-v48-fthumb {
      width: 42px; height: 28px; border-radius: 6px; object-fit: cover;
      flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .tgn-v48-fbody { min-width: 0; flex: 1; }
    .tgn-v48-ftitle {
      font-size: 0.77rem; font-weight: 600; color: #f1f5f9; line-height: 1.25;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v48-fmeta {
      font-size: 0.63rem; color: #64748b; margin-top: 1px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v48-fmeta strong { color: #94a3b8; font-weight: 600; }
    .tgn-v48-frow-right { display: flex; align-items: center; gap: 0.55rem; flex-shrink: 0; }
    .tgn-v48-fstat { display: inline-flex; align-items: center; gap: 3px; font-size: 0.66rem; color: #94a3b8; font-weight: 600; }
    .tgn-v48-fbadge { font-size: 0.59rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; white-space: nowrap; }
    .tgn-v48-fbadge.hot { background: rgba(249, 115, 22, 0.18); color: #fb923c; border: 1px solid rgba(249, 115, 22, 0.35); }
    .tgn-v48-fbadge.new { background: rgba(74, 222, 128, 0.16); color: #4ade80; border: 1px solid rgba(74, 222, 128, 0.35); }
    .tgn-v48-fbadge.std { background: rgba(255, 255, 255, 0.06); color: #94a3b8; }

    /* 6. PRAWA KOLUMNA: KALENDARZ 2027 + TOP UŻYTKOWNICY */
    .tgn-v48-cal-card {
      background:
        linear-gradient(155deg, rgba(11, 26, 20, 0.94) 35%, rgba(7, 17, 13, 0.8) 100%),
        url('https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80') right bottom/cover no-repeat;
      border: 1px solid var(--tgn-border);
      border-radius: 18px;
      padding: 1rem 1.1rem;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.48);
    }
    .tgn-v48-cal-body { display: flex; align-items: flex-start; gap: 0.8rem; }
    .tgn-v48-date-badge {
      width: 58px; min-width: 58px; border-radius: 12px;
      background: rgba(5, 14, 10, 0.88); border: 1px solid var(--tgn-border-lime);
      padding: 0.4rem 0.25rem; text-align: center;
    }
    .tgn-v48-date-dow { font-size: 0.56rem; font-weight: 800; letter-spacing: 0.7px; color: #94a3b8; }
    .tgn-v48-date-num { font-size: 1.25rem; font-weight: 900; color: #fff; line-height: 1.1; margin: 2px 0; }
    .tgn-v48-date-mon { font-size: 0.62rem; font-weight: 800; color: var(--tgn-lime); }
    .tgn-v48-cal-info { flex: 1; min-width: 0; }
    .tgn-v48-cal-title { font-size: 0.88rem; font-weight: 700; color: #fff; line-height: 1.28; margin: 0 0 0.28rem 0; }
    .tgn-v48-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.69rem; color: #cbd5e1; margin-bottom: 0.65rem; line-height: 1.3; }
    .tgn-v48-cal-loc svg { color: var(--tgn-lime); flex-shrink: 0; margin-top: 1px; }
    .tgn-v48-cal-btn {
      background: linear-gradient(135deg, #86ef4c, #4ade42); color: #041d0a; border: none;
      border-radius: 999px; padding: 0.4rem 0.88rem; font-size: 0.71rem; font-weight: 800;
      cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: 0.18s;
    }
    .tgn-v48-cal-btn:hover { filter: brightness(1.06); }

    .tgn-v48-rank-list { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 0.7rem; }
    .tgn-v48-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
      padding: 0.42rem 0.55rem; border-radius: 9px;
      background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.05);
    }
    .tgn-v48-rank-left { display: flex; align-items: center; gap: 0.5rem; min-width: 0; }
    .tgn-v48-rank-num { font-size: 0.76rem; font-weight: 800; color: #94a3b8; width: 14px; text-align: center; }
    .tgn-v48-rank-name { font-size: 0.77rem; font-weight: 700; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v48-rank-pts { font-size: 0.72rem; font-weight: 700; color: #d9f99d; white-space: nowrap; }
    .tgn-v48-rank-cta {
      width: 100%; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(124, 232, 70, 0.28);
      color: #cbd5e1; border-radius: 999px; padding: 0.42rem; font-size: 0.71rem; font-weight: 700;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; transition: 0.2s;
    }
    .tgn-v48-rank-cta:hover { background: var(--tgn-lime-soft); color: var(--tgn-lime); }

    /* 7. MODAL WYRÓŻNIANIA OGŁOSZENIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: linear-gradient(165deg, #0d2219, #06100c);
      border: 1.5px solid var(--tgn-lime); border-radius: 18px; padding: 1.15rem 1.25rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(0, 0, 0, 0.45); padding: 0.26rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #94a3b8; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 800; cursor: pointer; }
    .tgn-prom-tab.active { background: var(--tgn-lime); color: #05220c; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.75rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #94a3b8; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 7px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #091612; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 8. PŁYWAJĄCY DYMEK AI & CZAT (LEWY DOLNY RÓG) */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 16px !important; left: 16px !important;
      background: rgba(8, 20, 15, 0.94) !important; color: #f8fafc !important;
      border: 1.5px solid rgba(124, 232, 70, 0.65) !important; border-radius: 999px !important;
      padding: 0.52rem 0.9rem !important; font-size: 0.75rem !important; font-weight: 800 !important;
      display: none; align-items: center !important; gap: 6px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.75) !important;
      transition: transform 0.2s !important;
    }
    #tgnFloatingAiBtn:hover { transform: scale(1.04) !important; }
    .tgn-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tgn-lime); box-shadow: 0 0 8px var(--tgn-lime); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 66px !important; left: 16px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: linear-gradient(165deg, #0d2219, #06100c);
      border: 1.5px solid rgba(124, 232, 70, 0.55); border-radius: 16px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92); z-index: 9500 !important;
      display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(0, 0, 0, 0.45); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #94a3b8; border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 800; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: var(--tgn-lime); color: #05220c; border-color: var(--tgn-lime); }
    .tgn-ai-pop-tab.active.chat { background: #38bdf8; color: #041e2b; border-color: #38bdf8; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.38; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(124, 232, 70, 0.12); border-left: 3px solid var(--tgn-lime); color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.07); border-left: 3px solid #facc15; color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(56, 189, 248, 0.16); border-right: 3px solid #38bdf8; color: #e0f2fe; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(0, 0, 0, 0.4); border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 8px; padding: 0.44rem 0.6rem; color: #fff; font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* =====================================================================
       RESPONSYWNOŚĆ — TELEFON: 1 SYMETRYCZNY RZĄD 5 IKON + LEKKIE KARTY
       ===================================================================== */
    @media (max-width: 1080px) {
      .tgn-v48-dock { grid-template-columns: repeat(5, 1fr); }
      .tgn-v48-grid { grid-template-columns: 1fr; }
      .tgn-v48-item-card { flex: 0 0 31%; }
    }
    @media (max-width: 768px) {
      .tgn-v48-wrap { gap: 0.65rem; padding: 0 0 4.5rem !important; }
      .tgn-v48-grid, .tgn-v48-col { gap: 0.65rem; }

      /* Kompaktowy, czysty Hero */
      .tgn-v48-hero {
        min-height: 132px;
        padding: 0.9rem 0.95rem;
        border-radius: 15px;
      }
      .tgn-v48-eyebrow { font-size: 0.56rem; letter-spacing: 1.5px; margin-bottom: 0.18rem; }
      .tgn-v48-hero-h1 { font-size: 1.3rem; margin-bottom: 0.22rem; }
      .tgn-v48-hero-sub { font-size: 0.7rem; margin-bottom: 0.65rem; }
      .tgn-v48-hero-actions { gap: 0.55rem; }
      .tgn-v48-cta-lime { padding: 0.42rem 0.9rem; font-size: 0.72rem; gap: 5px; }
      .tgn-v48-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v48-members span { font-size: 0.65rem; }
      .tgn-v48-script-quote { display: none; }

      /* 5 IDEALNIE RÓWNYCH IKON W JEDNYM RZĘDZIE NA TELEFONIE */
      .tgn-v48-dock {
        grid-template-columns: repeat(5, 1fr);
        gap: 0.35rem;
      }
      .tgn-v48-dock-card {
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 0.52rem 0.2rem;
        border-radius: 12px;
        gap: 0.3rem;
      }
      .tgn-v48-dock-left {
        flex-direction: column;
        gap: 0.28rem;
        align-items: center;
        width: 100%;
      }
      .tgn-v48-dock-ico { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-v48-dock-ico svg { width: 15px; height: 15px; }
      .tgn-v48-dock-txt { width: 100%; }
      .tgn-v48-dock-txt strong { font-size: 0.63rem; font-weight: 700; }
      .tgn-v48-dock-txt span,
      .tgn-v48-dock-chev { display: none; }

      /* Panele na telefonie */
      .tgn-v48-panel, .tgn-v48-cal-card { padding: 0.8rem 0.82rem; border-radius: 14px; }
      .tgn-v48-panel-head { margin-bottom: 0.55rem; }
      .tgn-v48-panel-title { font-size: 0.84rem !important; }
      .tgn-v48-panel-title small { display: none; }
      .tgn-v48-pill-btn { padding: 0.24rem 0.62rem; font-size: 0.64rem; }

      /* Karuzela ciemnych kart C2C / Pro Shop */
      .tgn-v48-subbar { margin-bottom: 0.55rem; }
      .tgn-v48-sw-btn { font-size: 0.64rem; padding: 0.22rem 0.6rem; }
      .tgn-v48-track { gap: 0.52rem; }
      .tgn-v48-item-card { flex: 0 0 46%; min-width: 148px; padding: 0.5rem; border-radius: 12px; }
      .tgn-v48-img-frame { height: 84px; margin-bottom: 0.4rem; }
      .tgn-v48-item-title { font-size: 0.7rem; min-height: 1.9em; }
      .tgn-v48-item-sub { font-size: 0.58rem; margin-bottom: 0.3rem; }
      .tgn-v48-item-price strong { font-size: 0.8rem; }
      .tgn-v48-next-btn { display: none; }

      /* Ultra-kompaktowe Forum */
      .tgn-v48-forum-panel { padding: 0.72rem 0.8rem; }
      .tgn-v48-ftabs { margin-bottom: 0.42rem; gap: 0.28rem; }
      .tgn-v48-ftab { padding: 0.2rem 0.54rem; font-size: 0.62rem; }
      .tgn-v48-fthumb { display: none; }
      .tgn-v48-frow { padding: 0.42rem 0.1rem; gap: 0.45rem; }
      .tgn-v48-ftitle { font-size: 0.72rem; }
      .tgn-v48-fmeta { font-size: 0.58rem; }
      .tgn-v48-fstat.views { display: none; }
      .tgn-v48-fbadge { font-size: 0.55rem; padding: 1px 6px; }

      /* Kompaktowy Kalendarz i Ranking */
      .tgn-v48-date-badge { width: 50px; min-width: 50px; padding: 0.32rem 0.2rem; }
      .tgn-v48-date-num { font-size: 1.05rem; }
      .tgn-v48-cal-title { font-size: 0.8rem; }
      .tgn-v48-cal-loc { font-size: 0.64rem; margin-bottom: 0.5rem; }
      .tgn-v48-cal-btn { padding: 0.35rem 0.75rem; font-size: 0.66rem; }
      .tgn-v48-rank-row { padding: 0.36rem 0.48rem; }
      .tgn-v48-rank-num, .tgn-v48-rank-name { font-size: 0.72rem; }
      .tgn-v48-rank-pts { font-size: 0.68rem; }

      .tgn-prom-grid { grid-template-columns: 1fr; }

      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.46rem 0.82rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v48Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const _v48StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v48GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v48GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v48Icons = {
  cart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`
};

// =========================================================================
// 1. WYRÓŻNIONE OGŁOSZENIA Z MARKETPLACE C2C
// =========================================================================
window.HomeFeaturedC2C = {
  storageKey: 'tgn_home_featured_c2c_v41',
  modalTab: 'NEW',

  defaultAds: [
    {
      id: 9001, title: 'Scotty Cameron Phantom X 5.5 (34 cali)', category: 'Putter',
      price: 1550, cond: '9.5/10', seller: 'Krzysztof_SZ', city: 'Szczecin', imgUrl: ''
    },
    {
      id: 9002, title: 'Callaway Paradym Ai Smoke Max 10.5° Stiff', category: 'Driver',
      price: 1790, cond: '9/10', seller: 'Michal_WWA', city: 'Warszawa', imgUrl: ''
    },
    {
      id: 9003, title: 'Torba Titleist Players 4 StaDry Wodoodporna', category: 'Torba',
      price: 780, cond: '9/10', seller: 'Anna_Golf', city: 'Gdańsk', imgUrl: ''
    },
    {
      id: 9004, title: 'Dalmierz Bushnell Tour V6 Shift Slope', category: 'Elektronika',
      price: 1390, cond: '9.5/10', seller: 'Piotr_Krk', city: 'Kraków', imgUrl: ''
    }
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
    const updated = this.getAds().filter(a => Number(a.id) !== Number(adId));
    this.saveAds(updated);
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
      id: Date.now(),
      title: `${club.name} (${club.loft || 'Standard'})`,
      category: 'Z Torby 3D',
      price: numPrice,
      cond: club.cond || '9/10',
      seller: u.name || 'Gracz TGN',
      city: u.city || 'Polska',
      imgUrl: club.imgUrl || ''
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
      ? `<p style="font-size:0.76rem; color:#94a3b8; text-align:center; padding:1rem 0;">Brak kijów w Twojej Torbie 3D. Użyj zakładki „Nowe ogłoszenie”.</p>`
      : bag.map(c => `
          <div class="tgn-prom-bag-row">
            <div style="min-width:0;">
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v48Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#94a3b8;">${_v48Esc(c.loft)} • Stan: ${_v48Esc(c.cond)} • ${_v48Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v48-pill-btn" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--tgn-lime); font-size:0.92rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:#94a3b8;">Twoja oferta trafi prosto do sekcji Wyróżnione C2C</span>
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
              <input type="text" id="promAdCity" value="${_v48Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v48-cta-lime" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
        aiMessages: [
          {
            sender: 'TGN AI',
            type: 'bot',
            text: 'Cześć! Pomogę Ci dobrać sprzęt pod Twój swing, sprawdzić okazje CPO albo policzyć dopłatę w Trade-In.'
          }
        ]
      };
    }
    if (!Array.isArray(window.AppData.chatMessages)) {
      window.AppData.chatMessages = [
        { sender: 'Tomek_PGA (Support)', text: 'Witamy na czacie TGN! W czym możemy dziś pomóc?', type: 'incoming' }
      ];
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v48Icons.msgSm}<span>AI & Czat</span>`;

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
      window.AppData.chatMessages.push({
        sender: 'Tomek_PGA (Support)',
        text: 'Dzięki za wiadomość! Jesteśmy online — w czym możemy pomóc?',
        type: 'incoming'
      });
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
      ? (window.AppData.homeHubState.aiMessages || []).map(m => `
          <div class="tgn-pop-msg ${m.type === 'user' ? 'user' : 'bot'}">
            <strong>${_v48Esc(m.sender)}:</strong> ${_v48Esc(m.text)}
          </div>
        `).join('')
      : (window.AppData.chatMessages || []).map(m => `
          <div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}">
            <strong>${_v48Esc(m.sender)}:</strong> ${_v48Esc(m.text)}
          </div>
        `).join('');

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
        <button type="button" style="background:${isAi ? 'var(--tgn-lime)' : '#38bdf8'}; color:#05220c;" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v48.0
// =========================================================================
window.HomeComponent = {
  forumTab: 'NEW',    // 'NEW' | 'POPULAR' | 'MINE' | 'REPLIES'
  showcaseTab: 'C2C', // Domyślnie Wyróżnione C2C jako pierwsze!

  setForumTab: function(tab) {
    this.forumTab = tab;
    if (window.app) window.app.switchTab('home');
  },

  setShowcaseTab: function(tab) {
    this.showcaseTab = tab;
    if (window.app) window.app.switchTab('home');
  },

  scrollShowcase: function() {
    const track = document.getElementById('tgnV48Track');
    if (track) track.scrollBy({ left: 260, behavior: 'smooth' });
  },

  render: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || { name: 'Marek', role: 'CLIENT' });
    const isAdmin = u.role === 'ADMIN';
    const products = (window.AppData && Array.isArray(window.AppData.storeProducts)) ? window.AppData.storeProducts : [];
    const allPosts = (window.AppData && Array.isArray(window.AppData.forumPosts)) ? [...window.AppData.forumPosts] : [];
    const featuredAds = window.HomeFeaturedC2C.getAds();
    const events = (window.AppData && Array.isArray(window.AppData.events2027)) ? window.AppData.events2027 : [];
    const nextEvent = events[0] || {
      id: 1,
      title: 'Wielki Finał Zimowej Ligi TGN 2027',
      date: '24 Kwietnia 2027',
      location: 'Warszawa / Szczecin / Kraków',
      spotsLeft: 8
    };

    // 5 głównych działów — jednakowy kształt (1 rząd 5 ikon na mobile, 5 kart na PC)
    const dockItems = [
      { tab: 'sklep', icon: _v48Icons.cart, title: 'Sklep', sub: 'Pro Shop & CPO' },
      { tab: 'marketplace', icon: _v48Icons.trade, title: 'Giełda', sub: 'Ogłoszenia C2C' },
      { tab: 'forum', icon: _v48Icons.forum, title: 'Forum', sub: 'Dyskusje graczy' },
      { tab: 'wydarzenia', icon: _v48Icons.calendar, title: 'Kalendarz', sub: 'Turnieje 2027' },
      { tab: 'profile', icon: _v48Icons.bag, title: 'Torba 3D', sub: 'Twój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v48-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v48-dock-left">
          <span class="tgn-v48-dock-ico">${item.icon}</span>
          <div class="tgn-v48-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v48-dock-chev">${_v48Icons.chevron}</span>
      </div>
    `).join('');

    // Karty C2C (domyślne) lub Pro Shop — spójne, ciemne karty
    const isC2cMode = this.showcaseTab === 'C2C';
    const showcaseCardsHTML = isC2cMode
      ? featuredAds.slice(0, 8).map(ad => {
          const imgUrl = _v48GetImg(ad.title, ad.imgUrl);
          const fallbackUrl = _v48GetFallback(ad.title);
          const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

          return `
            <div class="tgn-v48-item-card is-c2c" onclick="window.app.switchTab('marketplace')">
              <div>
                <div class="tgn-v48-img-frame">
                  <img src="${_v48Esc(imgUrl)}" alt="${_v48Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v48Esc(fallbackUrl)}';">
                  <span class="tgn-v48-badge gold">Wyróżnione</span>
                  ${isAdmin ? `<button type="button" class="tgn-v48-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
                </div>
                <div class="tgn-v48-item-kicker">
                  <span>${_v48Esc(ad.category || 'Sprzęt')}</span>
                  <span>${_v48Esc(ad.cond || '9/10')}</span>
                </div>
                <div class="tgn-v48-item-title">${_v48Esc(ad.title)}</div>
                <div class="tgn-v48-item-sub">${_v48Esc(ad.seller)} • ${_v48Esc(ad.city)}</div>
              </div>
              <div class="tgn-v48-item-foot">
                <div class="tgn-v48-item-price">
                  <strong>${ad.price} zł</strong>
                </div>
                <button type="button" class="tgn-v48-chat-pill" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
                  Napisz
                </button>
              </div>
            </div>
          `;
        }).join('')
      : products.slice(0, 8).map(prod => {
          const imgUrl = _v48GetImg(prod.name, prod.imgUrl);
          const fallbackUrl = _v48GetFallback(prod.name);
          const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
            ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
            : 0;
          const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
            ? `StoreComponent.openProductPage(${Number(prod.id)})`
            : `window.app.switchTab('sklep')`;

          return `
            <div class="tgn-v48-item-card" onclick="${openFn}">
              <div>
                <div class="tgn-v48-img-frame">
                  <img src="${_v48Esc(imgUrl)}" alt="${_v48Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v48Esc(fallbackUrl)}';">
                  ${discPct > 0 ? `<span class="tgn-v48-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v48-badge gold">CPO</span>` : `<span class="tgn-v48-badge">Nowy</span>`)}
                </div>
                <div class="tgn-v48-item-kicker">
                  <span>${_v48Esc(prod.brand || 'Pro Shop')}</span>
                  <span>${_v48Esc(prod.loft || '')}</span>
                </div>
                <div class="tgn-v48-item-title">${_v48Esc(prod.name)}</div>
              </div>
              <div class="tgn-v48-item-foot">
                <div class="tgn-v48-item-price">
                  <strong>${prod.price} zł</strong>
                  ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
                </div>
                <button type="button" class="tgn-v48-action-ic" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
                  ${_v48Icons.cartSm}
                </button>
              </div>
            </div>
          `;
        }).join('');

    // Filtrowanie wątków Forum
    let visiblePosts = [...allPosts];
    if (this.forumTab === 'POPULAR') {
      visiblePosts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (this.forumTab === 'MINE') {
      const mine = visiblePosts.filter(p => String(p.author || '').toLowerCase().includes(String(u.name || '').split(' ')[0].toLowerCase()));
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
      const cleanCat = _v48StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v48-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v48-fbadge new">Nowy</span>`
          : `<span class="tgn-v48-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v48-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v48-frow-left">
            <img class="tgn-v48-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v48-fbody">
              <div class="tgn-v48-ftitle">${_v48Esc(post.title)}</div>
              <div class="tgn-v48-fmeta">
                <strong>${_v48Esc(cleanCat)}</strong> • ${_v48Esc(post.date || 'Dzisiaj')}
              </div>
            </div>
          </div>
          <div class="tgn-v48-frow-right">
            <span class="tgn-v48-fstat">${_v48Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v48-fstat views">${_v48Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    // Data wydarzenia
    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v48StripEmoji(nextEvent.title);

    // Top Użytkownicy
    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#facc15' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#cbd5e1' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#fb923c' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v48-rank-row">
        <div class="tgn-v48-rank-left">
          <span class="tgn-v48-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex;">${_v48Icons.crown}</span>
          <span class="tgn-v48-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v48-rank-pts">${item.pts}</span>
      </div>
    `).join('');

    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <div class="tgn-v48-wrap">

        <!-- 1. HERO BANNER -->
        <section class="tgn-v48-hero">
          <div class="tgn-v48-hero-content">
            <span class="tgn-v48-eyebrow">TGN GLOBAL GOLF</span>
            <h1 class="tgn-v48-hero-h1">Pasja. Sprzęt. <span>Społeczność.</span></h1>
            <p class="tgn-v48-hero-sub">Giełda C2C • Pro Shop • Forum • Kalendarz</p>
            <div class="tgn-v48-hero-actions">
              <button type="button" class="tgn-v48-cta-lime" onclick="window.app.switchTab('marketplace')">
                Przeglądaj giełdę ${_v48Icons.arrow}
              </button>
              <div class="tgn-v48-members">
                <div class="tgn-v48-avatars">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                </div>
                <span>+12k członków</span>
              </div>
            </div>
          </div>
          <div class="tgn-v48-script-quote">Golf łączy ludzi</div>
        </section>

        <!-- 2. SYMETRYCZNY PASEK 5 MODUŁÓW -->
        <section class="tgn-v48-dock">
          ${dockHTML}
        </section>

        <!-- 3. UKŁAD 2-KOLUMNOWY -->
        <div class="tgn-v48-grid">

          <!-- LEWA KOLUMNA: NAJPIERW WYRÓŻNIONE C2C / PRO SHOP, PONIŻEJ FORUM -->
          <div class="tgn-v48-col">

            <section class="tgn-v48-panel">
              <div class="tgn-v48-panel-head">
                <h2 class="tgn-v48-panel-title">
                  <span class="ico" style="color:${isC2cMode ? 'var(--tgn-gold)' : 'var(--tgn-lime)'};">${isC2cMode ? _v48Icons.trade : _v48Icons.cart}</span>
                  ${isC2cMode ? 'Wyróżnione <small>— Giełda C2C</small>' : 'Sklep Golfowy <small>— Pro Shop</small>'}
                </h2>
                <button type="button" class="tgn-v48-pill-btn ${isC2cMode ? 'gold' : ''}" onclick="window.app.switchTab('${isC2cMode ? 'marketplace' : 'sklep'}')">
                  ${isC2cMode ? 'Cała giełda' : 'Zobacz sklep'} ${_v48Icons.arrow}
                </button>
              </div>

              <div class="tgn-v48-subbar">
                <div class="tgn-v48-switch">
                  <button type="button" class="tgn-v48-sw-btn ${isC2cMode ? 'active' : ''}" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v48-sw-btn ${!isC2cMode ? 'active' : ''}" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                ${isC2cMode ? `<button type="button" class="tgn-v48-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>` : ''}
              </div>

              <div class="tgn-v48-track-wrap">
                <div class="tgn-v48-track" id="tgnV48Track">
                  ${showcaseCardsHTML}
                </div>
                <button type="button" class="tgn-v48-next-btn" aria-label="Przewiń w prawo" onclick="window.HomeComponent.scrollShowcase()">
                  ${_v48Icons.arrow}
                </button>
              </div>
            </section>

            <!-- Kompaktowe Forum Golfowe -->
            <section class="tgn-v48-panel tgn-v48-forum-panel">
              <div class="tgn-v48-panel-head" style="margin-bottom:0.5rem;">
                <h2 class="tgn-v48-panel-title">
                  <span class="ico">${_v48Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v48-pill-btn" onclick="window.app.switchTab('forum')">
                  Wszystkie ${_v48Icons.arrow}
                </button>
              </div>

              <div class="tgn-v48-ftabs">
                <button type="button" class="tgn-v48-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v48-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v48-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje</button>
                <button type="button" class="tgn-v48-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v48-flist">
                ${forumRowsHTML}
              </div>
            </section>

          </div>

          <!-- PRAWA KOLUMNA: KALENDARZ 2027 + TOP UŻYTKOWNICY -->
          <div class="tgn-v48-col">

            <section class="tgn-v48-cal-card">
              <div class="tgn-v48-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v48-panel-title">
                  <span class="ico">${_v48Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v48-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v48Icons.arrow}
                </button>
              </div>

              <div class="tgn-v48-cal-body">
                <div class="tgn-v48-date-badge">
                  <div class="tgn-v48-date-dow">SOB</div>
                  <div class="tgn-v48-date-num">${_v48Esc(evDayNum)}</div>
                  <div class="tgn-v48-date-mon">${_v48Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v48-cal-info">
                  <h3 class="tgn-v48-cal-title">${_v48Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v48-cal-loc">
                    ${_v48Icons.pin}
                    <span>${_v48Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v48-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v48Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </section>

            <section class="tgn-v48-panel">
              <div class="tgn-v48-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v48-panel-title">
                  <span class="ico" style="color:var(--tgn-gold);">${_v48Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>

              <div class="tgn-v48-rank-list">
                ${leaderboardHTML}
              </div>

              <button type="button" class="tgn-v48-rank-cta" onclick="window.app.switchTab('forum')">
                Zobacz ranking ${_v48Icons.arrow}
              </button>
            </section>

          </div>

        </div>
      </div>
    `;
  }
};
