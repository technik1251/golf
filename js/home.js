/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v51.0 — ADAPTIVE DESKTOP + MOBILE 3D GLASS
   - Komputer (>860px): Giełda C2C i Pro Shop jako DWA OSOBNE panele
     (Wiersz 1: Giełda + Kalendarz | Wiersz 2: Sklep + Ranking | Wiersz 3: Forum 100%)
   - Telefon (<=860px): Kompaktowy 1 panel z przełącznikiem Giełda C2C / Pro Shop
   - 5 równych kafelków 3D (Sklep, Giełda, Forum, Pola, Torba 3D) + Dymek AI & Czat
   ========================================================================= */

(function injectHomeV51Styles() {
  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles',
    'tgnHomeV46Styles', 'tgnHomeV47Styles', 'tgnHomeV48Styles',
    'tgnHomeV49Styles', 'tgnHomeV50Styles', 'tgnHomeV51Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV51Styles';
  style.textContent = `
    :root {
      --tgn-lime: #7ef249;
      --tgn-lime-deep: #39b524;
      --tgn-gold: #facc15;
      --tgn-glass-top: rgba(20, 44, 32, 0.86);
      --tgn-glass-bot: rgba(6, 15, 11, 0.96);
    }

    #appContainer:has(.tgn-v50-wrap) {
      max-width: 1520px !important;
      width: 100% !important;
      padding: 0.75rem 1.15rem 2.5rem !important;
      margin: 0 auto !important;
    }

    .tgn-v50-wrap {
      max-width: 1480px;
      width: 100%;
      margin: 0 auto;
      padding: 0 0 3.2rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      position: relative;
    }

    /* 1. HERO BANNER 3D */
    .tgn-v50-hero {
      position: relative;
      border-radius: 22px;
      overflow: hidden;
      min-height: 270px;
      padding: 2rem 2.4rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border: 1px solid rgba(126, 242, 73, 0.38);
      background:
        radial-gradient(ellipse at 12% 14%, rgba(126, 242, 73, 0.32) 0%, transparent 45%),
        radial-gradient(ellipse at 84% 86%, rgba(74, 222, 128, 0.22) 0%, transparent 48%),
        linear-gradient(96deg, rgba(4, 15, 10, 0.96) 0%, rgba(6, 20, 14, 0.8) 42%, rgba(8, 24, 16, 0.22) 72%, rgba(4, 14, 10, 0.56) 100%),
        url('https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1600&q=85') center 28%/cover no-repeat;
      box-shadow:
        0 26px 58px -12px rgba(0, 0, 0, 0.85),
        0 0 34px rgba(126, 242, 73, 0.14),
        inset 0 1.5px 1px rgba(255, 255, 255, 0.26),
        inset 0 -2px 0 rgba(0, 0, 0, 0.55);
    }
    .tgn-v50-hero::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 34%, rgba(0, 0, 0, 0.3) 100%);
      pointer-events: none;
    }
    .tgn-v50-hero-content { position: relative; z-index: 2; max-width: 600px; }
    .tgn-v50-eyebrow {
      display: inline-block; font-size: 0.72rem; font-weight: 800; letter-spacing: 2.6px;
      text-transform: uppercase; color: var(--tgn-lime);
      text-shadow: 0 0 14px rgba(126, 242, 73, 0.65); margin-bottom: 0.42rem;
    }
    .tgn-v50-hero-h1 {
      font-size: clamp(2rem, 3.2vw, 2.85rem); font-weight: 900; line-height: 1.06;
      letter-spacing: -0.6px; color: #ffffff; margin: 0 0 0.5rem 0;
      text-transform: none !important; text-shadow: 0 6px 22px rgba(0, 0, 0, 0.75);
    }
    .tgn-v50-hero-h1 span { color: var(--tgn-lime); text-shadow: 0 0 24px rgba(126, 242, 73, 0.45), 0 4px 16px rgba(0, 0, 0, 0.65); }
    .tgn-v50-hero-sub { font-size: 1rem; font-weight: 600; color: #e2e8f0; letter-spacing: 0.35px; margin: 0 0 1.25rem 0; text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8); }
    .tgn-v50-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 0.95rem; }

    .tgn-v50-btn3d {
      background: linear-gradient(180deg, #a3ff6e 0%, #6ce842 52%, #3bc224 100%);
      color: #041d0a; border: 1px solid rgba(217, 255, 194, 0.65); border-radius: 999px;
      padding: 0.7rem 1.45rem; font-size: 0.85rem; font-weight: 900; cursor: pointer;
      display: inline-flex; align-items: center; gap: 8px;
      box-shadow: 0 10px 24px rgba(88, 224, 54, 0.42), 0 4px 0 #1f6e13, inset 0 2px 1px rgba(255, 255, 255, 0.65);
      transition: transform 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease;
    }
    .tgn-v50-btn3d:hover { transform: translateY(-2px); filter: brightness(1.06); box-shadow: 0 14px 30px rgba(126, 242, 73, 0.55), 0 5px 0 #1f6e13, inset 0 2px 1px rgba(255, 255, 255, 0.75); }
    .tgn-v50-btn3d:active { transform: translateY(2px); box-shadow: 0 4px 12px rgba(88, 224, 54, 0.35), 0 1px 0 #1f6e13; }

    .tgn-v50-members {
      display: inline-flex; align-items: center; gap: 0.55rem;
      background: rgba(5, 16, 11, 0.6); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      padding: 0.3rem 0.8rem 0.3rem 0.35rem; border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16);
    }
    .tgn-v50-avatars { display: flex; align-items: center; }
    .tgn-v50-avatars img {
      width: 28px; height: 28px; border-radius: 50%; object-fit: cover;
      border: 2px solid #091d13; margin-left: -8px; background: #1e293b;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
    }
    .tgn-v50-avatars img:first-child { margin-left: 0; }
    .tgn-v50-members span { font-size: 0.75rem; font-weight: 800; color: #f8fafc; }
    .tgn-v50-script-quote {
      position: absolute; right: 2.2rem; bottom: 1.45rem;
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', cursive;
      font-style: italic; font-size: 2.1rem; color: rgba(255, 255, 255, 0.94);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85), 0 0 16px rgba(126, 242, 73, 0.35);
      transform: rotate(-7deg); pointer-events: none; z-index: 2;
    }

    /* 2. PASEK 5 KAFELKÓW 3D */
    .tgn-v50-dock { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.75rem; }
    .tgn-v50-dock-card {
      position: relative;
      background: linear-gradient(165deg, rgba(22, 49, 36, 0.88) 0%, rgba(9, 22, 16, 0.96) 55%, rgba(5, 13, 10, 0.98) 100%);
      border: 1px solid rgba(126, 242, 73, 0.24); border-top-color: rgba(187, 255, 160, 0.38);
      border-radius: 16px; padding: 0.82rem 0.95rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
      cursor: pointer; min-width: 0;
      box-shadow: 0 14px 28px -8px rgba(0, 0, 0, 0.78), 0 3px 0 rgba(4, 12, 8, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.2);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .tgn-v50-dock-card:hover {
      transform: translateY(-4px); border-color: rgba(126, 242, 73, 0.75);
      box-shadow: 0 20px 36px -8px rgba(0, 0, 0, 0.85), 0 0 24px rgba(126, 242, 73, 0.22), 0 4px 0 rgba(18, 56, 28, 0.9), inset 0 1.5px 1px rgba(255, 255, 255, 0.32);
    }
    .tgn-v50-dock-left { display: flex; align-items: center; gap: 0.7rem; min-width: 0; }
    .tgn-v50-dock-ico {
      width: 40px; height: 40px; border-radius: 12px;
      background: radial-gradient(circle at 30% 25%, rgba(163, 255, 110, 0.34), rgba(22, 68, 36, 0.75));
      border: 1px solid rgba(126, 242, 73, 0.48); color: #a3ff6e;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.55), 0 0 14px rgba(126, 242, 73, 0.25), inset 0 1.5px 1px rgba(255, 255, 255, 0.35);
    }
    .tgn-v50-dock-ico svg { filter: drop-shadow(0 2px 5px rgba(126, 242, 73, 0.5)); }
    .tgn-v50-dock-txt { min-width: 0; }
    .tgn-v50-dock-txt strong { display: block; font-size: 0.86rem; font-weight: 800; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-dock-txt span { display: block; font-size: 0.67rem; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-dock-chev { color: #94a3b8; flex-shrink: 0; display: flex; transition: 0.2s; }
    .tgn-v50-dock-card:hover .tgn-v50-dock-chev { color: var(--tgn-lime); transform: translateX(3px); }

    /* =====================================================================
       3. SIATKA BENTO v51.0 — DESKTOP: GIEŁDA I SKLEP OSOBNO + FORUM 100%
       ===================================================================== */
    .tgn-v50-bento {
      display: grid;
      grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr);
      grid-template-areas:
        "c2c calendar"
        "shop ranking"
        "forum forum";
      gap: 0.95rem;
      align-items: stretch;
    }
    .tgn-area-c2c      { grid-area: c2c; }
    .tgn-area-shop     { grid-area: shop; }
    .tgn-area-calendar { grid-area: calendar; }
    .tgn-area-ranking  { grid-area: ranking; }
    .tgn-area-forum    { grid-area: forum; }

    /* Na komputerze oba panele są widoczne osobno, więc przełącznik mobilny jest ukryty */
    .tgn-v51-mob-subbar { display: none; }
    .tgn-v51-desk-only  { display: inline-flex; }

    /* 3D Szklany Panel Sekcji */
    .tgn-v50-panel {
      position: relative;
      background:
        radial-gradient(circle at 0% 0%, rgba(126, 242, 73, 0.11), transparent 45%),
        linear-gradient(168deg, var(--tgn-glass-top) 0%, rgba(9, 21, 16, 0.94) 50%, var(--tgn-glass-bot) 100%);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(126, 242, 73, 0.24);
      border-top-color: rgba(190, 255, 165, 0.34);
      border-radius: 20px;
      padding: 1.1rem 1.2rem;
      box-shadow:
        0 22px 46px -10px rgba(0, 0, 0, 0.82),
        0 4px 0 rgba(3, 10, 7, 0.95),
        inset 0 1.5px 1px rgba(255, 255, 255, 0.18),
        inset 0 -1px 0 rgba(126, 242, 73, 0.1);
      min-width: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-sizing: border-box;
    }
    .tgn-v50-panel.c2c-accent {
      background:
        radial-gradient(circle at 0% 0%, rgba(250, 204, 21, 0.1), transparent 45%),
        linear-gradient(168deg, rgba(24, 42, 30, 0.88) 0%, rgba(9, 21, 16, 0.94) 50%, var(--tgn-glass-bot) 100%);
      border-color: rgba(250, 204, 21, 0.26);
      border-top-color: rgba(254, 240, 138, 0.38);
    }

    .tgn-v50-panel-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.55rem;
      flex-wrap: wrap;
      margin-bottom: 0.78rem;
    }
    .tgn-v50-head-right {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
    }
    .tgn-v50-panel-title {
      display: inline-flex;
      align-items: center;
      gap: 0.52rem;
      font-size: 0.98rem !important;
      font-weight: 800 !important;
      text-transform: none !important;
      letter-spacing: -0.2px !important;
      color: #ffffff !important;
      margin: 0 !important;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
    }
    .tgn-v50-panel-title .ico {
      width: 28px; height: 28px; border-radius: 8px;
      background: radial-gradient(circle at 30% 25%, rgba(126, 242, 73, 0.3), rgba(16, 48, 28, 0.7));
      border: 1px solid rgba(126, 242, 73, 0.45); color: var(--tgn-lime);
      display: inline-flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.25);
    }
    .tgn-v50-panel-title .ico.gold {
      background: radial-gradient(circle at 30% 25%, rgba(250, 204, 21, 0.32), rgba(58, 42, 10, 0.7));
      border-color: rgba(250, 204, 21, 0.5); color: var(--tgn-gold);
    }
    .tgn-v50-panel-title small { font-size: 0.75rem; font-weight: 500; color: #94a3b8; }

    .tgn-v50-pill-btn {
      background: linear-gradient(180deg, rgba(32, 68, 46, 0.78), rgba(12, 28, 19, 0.92));
      border: 1px solid rgba(126, 242, 73, 0.4); border-top-color: rgba(190, 255, 165, 0.5);
      color: #e2f9d4; border-radius: 999px; padding: 0.32rem 0.82rem;
      font-size: 0.71rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.22);
      transition: transform 0.16s, background 0.16s, color 0.16s;
    }
    .tgn-v50-pill-btn:hover { transform: translateY(-1px); background: linear-gradient(180deg, #98ff60, #52d634); color: #041d0a; }
    .tgn-v50-pill-btn.gold {
      background: linear-gradient(180deg, rgba(92, 70, 18, 0.72), rgba(38, 28, 8, 0.92));
      border-color: rgba(250, 204, 21, 0.5); color: var(--tgn-gold);
    }
    .tgn-v50-pill-btn.gold:hover { background: linear-gradient(180deg, #fde047, #eab308); color: #041d0a; }

    /* Przełącznik (widoczny wyłącznie na telefonie <= 860px) */
    .tgn-v50-switch {
      display: inline-flex;
      background: rgba(3, 9, 6, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      padding: 3px;
      gap: 3px;
      box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.75);
    }
    .tgn-v50-sw-btn {
      background: transparent; border: none; color: #94a3b8;
      font-size: 0.71rem; font-weight: 800; padding: 0.3rem 0.82rem;
      border-radius: 999px; cursor: pointer; transition: 0.18s; white-space: nowrap;
    }
    .tgn-v50-sw-btn.active {
      background: linear-gradient(180deg, #9eff69 0%, #58d636 100%);
      color: #041d0a;
      box-shadow: 0 4px 12px rgba(126, 242, 73, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.65);
    }

    /* 4. KARTY PRODUKTÓW I OGŁOSZEŃ C2C (4 W RZĘDZIE NA PC) */
    .tgn-v50-track-wrap { position: relative; display: flex; align-items: center; flex: 1; }
    .tgn-v50-track {
      display: flex; gap: 0.68rem; overflow-x: auto; scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; padding: 2px 2px 6px;
    }
    .tgn-v50-track::-webkit-scrollbar { display: none; }

    .tgn-v50-item-card {
      flex: 0 0 calc((100% - 2.04rem) / 4);
      min-width: 140px;
      scroll-snap-align: start;
      background: linear-gradient(165deg, rgba(24, 48, 36, 0.94) 0%, rgba(10, 22, 17, 0.98) 65%, rgba(6, 14, 10, 1) 100%);
      border: 1px solid rgba(126, 242, 73, 0.24); border-top-color: rgba(190, 255, 165, 0.38);
      border-radius: 15px; padding: 0.58rem;
      display: flex; flex-direction: column; justify-content: space-between;
      cursor: pointer; position: relative; box-sizing: border-box;
      box-shadow: 0 14px 26px -8px rgba(0, 0, 0, 0.8), 0 3px 0 rgba(3, 10, 7, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.2);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .tgn-v50-item-card:hover {
      transform: translateY(-4px); border-color: rgba(126, 242, 73, 0.75);
      box-shadow: 0 22px 34px -8px rgba(0, 0, 0, 0.9), 0 0 20px rgba(126, 242, 73, 0.22);
    }
    .tgn-v50-item-card.is-c2c { border-color: rgba(250, 204, 21, 0.3); border-top-color: rgba(254, 240, 138, 0.45); }
    .tgn-v50-item-card.is-c2c:hover { border-color: var(--tgn-gold); box-shadow: 0 22px 34px -8px rgba(0, 0, 0, 0.9), 0 0 20px rgba(250, 204, 21, 0.22); }

    .tgn-v50-img-stage {
      width: 100%; height: 108px; border-radius: 10px;
      background: radial-gradient(circle at 50% 42%, #ffffff 55%, #dbe4ee 100%);
      display: flex; align-items: center; justify-content: center;
      position: relative; margin-bottom: 0.5rem; overflow: hidden;
      box-shadow: inset 0 2px 6px rgba(15, 23, 42, 0.16), 0 4px 10px rgba(0, 0, 0, 0.42);
    }
    .tgn-v50-img-stage img {
      width: 100%; height: 100%; object-fit: contain; padding: 6px;
      filter: drop-shadow(0 5px 7px rgba(15, 23, 42, 0.22));
      transition: transform 0.28s ease;
    }
    .tgn-v50-item-card:hover .tgn-v50-img-stage img { transform: scale(1.06); }

    .tgn-v50-badge {
      position: absolute; top: 5px; left: 5px;
      background: linear-gradient(180deg, #9eff69, #4dd42f); color: #041d0a;
      font-size: 0.54rem; font-weight: 900; padding: 2px 6px; border-radius: 5px;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.65);
    }
    .tgn-v50-badge.gold { background: linear-gradient(180deg, #fef08a, #eab308); color: #051b0c; }
    .tgn-v50-unpin {
      position: absolute; top: 5px; right: 5px;
      background: linear-gradient(180deg, #ef4444, #b91c1c); color: #fff;
      border: none; border-radius: 5px; padding: 2px 6px; font-size: 0.55rem; font-weight: 800; cursor: pointer;
    }

    .tgn-v50-item-kicker { display: flex; justify-content: space-between; align-items: center; gap: 4px; font-size: 0.58rem; font-weight: 700; color: #94a3b8; margin-bottom: 0.16rem; }
    .tgn-v50-item-kicker span:first-child { color: var(--tgn-lime); text-transform: uppercase; }
    .is-c2c .tgn-v50-item-kicker span:first-child { color: var(--tgn-gold); }

    .tgn-v50-item-title {
      font-size: 0.74rem; font-weight: 700; color: #f8fafc; line-height: 1.26;
      margin-bottom: 0.18rem; display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden; min-height: 2em;
    }
    .tgn-v50-item-sub { font-size: 0.61rem; color: #94a3b8; margin-bottom: 0.4rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-item-foot { display: flex; justify-content: space-between; align-items: center; gap: 0.3rem; padding-top: 0.42rem; border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .tgn-v50-item-price { display: flex; align-items: baseline; gap: 0.28rem; flex-wrap: wrap; }
    .tgn-v50-item-price strong { font-size: 0.86rem; font-weight: 900; color: var(--tgn-lime); }
    .is-c2c .tgn-v50-item-price strong { color: var(--tgn-gold); }
    .tgn-v50-item-price span { font-size: 0.62rem; color: #64748b; text-decoration: line-through; }

    .tgn-v50-action-ic {
      width: 28px; height: 28px; border-radius: 50%;
      background: linear-gradient(180deg, #9eff69, #4dd42f); border: 1px solid rgba(220, 255, 200, 0.65);
      color: #041d0a; display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0;
      box-shadow: 0 4px 10px rgba(88, 224, 54, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.65);
      transition: transform 0.16s;
    }
    .tgn-v50-action-ic:hover { transform: scale(1.1); }
    .tgn-v50-chat-pill {
      background: linear-gradient(180deg, rgba(56, 189, 248, 0.24), rgba(14, 116, 144, 0.32));
      border: 1px solid rgba(125, 211, 252, 0.5); color: #e0f2fe;
      border-radius: 7px; padding: 3px 8px; font-size: 0.62rem; font-weight: 800;
      cursor: pointer; flex-shrink: 0; transition: 0.18s;
    }
    .tgn-v50-chat-pill:hover { background: linear-gradient(180deg, #7dd3fc, #0284c7); color: #041e2b; }

    .tgn-v50-next-btn {
      position: absolute; right: -4px; width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(180deg, rgba(24, 54, 38, 0.96), rgba(8, 20, 14, 0.98));
      border: 1.5px solid rgba(126, 242, 73, 0.65); color: var(--tgn-lime);
      display: flex; align-items: center; justify-content: center; cursor: pointer;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.8), 0 0 14px rgba(126, 242, 73, 0.25);
      z-index: 3; transition: 0.18s;
    }
    .tgn-v50-next-btn:hover { background: linear-gradient(180deg, #9eff69, #4dd42f); color: #041d0a; }

    /* 5. KALENDARZ 2027 3D (WIERSZ 1 PRAWA) */
    .tgn-v50-cal-card {
      position: relative;
      background:
        radial-gradient(circle at 92% 76%, rgba(126, 242, 73, 0.24), transparent 52%),
        linear-gradient(148deg, rgba(14, 34, 24, 0.95) 30%, rgba(8, 20, 14, 0.76) 100%),
        url('https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80') right bottom/cover no-repeat;
      border: 1px solid rgba(126, 242, 73, 0.3); border-top-color: rgba(190, 255, 165, 0.42);
      border-radius: 20px; padding: 1.1rem 1.2rem;
      box-shadow: 0 22px 46px -10px rgba(0, 0, 0, 0.82), 0 4px 0 rgba(3, 10, 7, 0.95), inset 0 1.5px 1px rgba(255, 255, 255, 0.22);
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;
      overflow: hidden; box-sizing: border-box;
    }
    .tgn-v50-cal-body { display: flex; align-items: flex-start; gap: 0.85rem; }
    .tgn-v50-date-badge {
      width: 64px; min-width: 64px; border-radius: 14px;
      background: linear-gradient(180deg, rgba(16, 36, 26, 0.96), rgba(4, 12, 8, 0.98));
      border: 1px solid rgba(126, 242, 73, 0.42); border-top-color: rgba(200, 255, 175, 0.55);
      padding: 0.48rem 0.25rem; text-align: center;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.65), 0 3px 0 rgba(2, 8, 5, 1), inset 0 1px 1px rgba(255, 255, 255, 0.25);
    }
    .tgn-v50-date-dow { font-size: 0.58rem; font-weight: 800; letter-spacing: 0.8px; color: #94a3b8; }
    .tgn-v50-date-num { font-size: 1.45rem; font-weight: 900; color: #fff; line-height: 1.08; margin: 2px 0; }
    .tgn-v50-date-mon { font-size: 0.65rem; font-weight: 900; color: var(--tgn-lime); }
    .tgn-v50-cal-info { flex: 1; min-width: 0; }
    .tgn-v50-cal-title { font-size: 0.95rem; font-weight: 800; color: #fff; line-height: 1.26; margin: 0 0 0.32rem 0; }
    .tgn-v50-cal-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.71rem; color: #e2e8f0; margin-bottom: 0.75rem; line-height: 1.32; }
    .tgn-v50-cal-loc svg { color: var(--tgn-lime); flex-shrink: 0; margin-top: 1px; }
    .tgn-v50-cal-btn {
      background: linear-gradient(180deg, #a3ff6e 0%, #6ce842 52%, #3bc224 100%);
      color: #041d0a; border: 1px solid rgba(217, 255, 194, 0.65); border-radius: 999px;
      padding: 0.45rem 0.98rem; font-size: 0.73rem; font-weight: 900; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 8px 18px rgba(88, 224, 54, 0.36), 0 3px 0 #1f6e13, inset 0 1.5px 1px rgba(255, 255, 255, 0.6);
      transition: transform 0.16s, filter 0.16s;
    }
    .tgn-v50-cal-btn:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .tgn-v50-cal-next {
      background: rgba(4, 14, 10, 0.72); border: 1px solid rgba(126, 242, 73, 0.22);
      border-radius: 12px; padding: 0.6rem 0.75rem;
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      cursor: pointer; transition: border-color 0.2s, background 0.2s;
    }
    .tgn-v50-cal-next:hover { border-color: rgba(126, 242, 73, 0.55); background: rgba(8, 24, 16, 0.85); }

    /* 6. TOP UŻYTKOWNICY 3D (WIERSZ 2 PRAWA — WYRÓWNANY ZE SKLEPEM) */
    .tgn-v50-rank-list { display: flex; flex-direction: column; gap: 0.42rem; margin-bottom: 0.75rem; }
    .tgn-v50-rank-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.55rem;
      padding: 0.48rem 0.65rem; border-radius: 11px;
      background: linear-gradient(160deg, rgba(255, 255, 255, 0.055), rgba(0, 0, 0, 0.28));
      border: 1px solid rgba(255, 255, 255, 0.08); border-top-color: rgba(255, 255, 255, 0.15);
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.38);
    }
    .tgn-v50-rank-row.me {
      background: linear-gradient(160deg, rgba(126, 242, 73, 0.14), rgba(6, 18, 12, 0.8));
      border-color: rgba(126, 242, 73, 0.32);
    }
    .tgn-v50-rank-left { display: flex; align-items: center; gap: 0.52rem; min-width: 0; }
    .tgn-v50-rank-num { font-size: 0.8rem; font-weight: 900; color: #e2e8f0; width: 18px; text-align: center; }
    .tgn-v50-rank-name { font-size: 0.8rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-rank-pts { font-size: 0.74rem; font-weight: 800; color: #d9f99d; white-space: nowrap; }
    .tgn-v50-rank-cta {
      width: 100%;
      background: linear-gradient(180deg, rgba(30, 62, 42, 0.72), rgba(10, 24, 16, 0.92));
      border: 1px solid rgba(126, 242, 73, 0.36); border-top-color: rgba(190, 255, 165, 0.48);
      color: #f1f5f9; border-radius: 999px; padding: 0.48rem; font-size: 0.74rem; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.2);
      transition: 0.18s; margin-top: auto;
    }
    .tgn-v50-rank-cta:hover { background: linear-gradient(180deg, #9eff69, #4dd42f); color: #041d0a; }

    /* 7. FORUM GOLFOWE 3D (WIERSZ 3 — PEŁNA SZEROKOŚĆ NA PC) */
    .tgn-v50-forum-panel { padding: 1rem 1.2rem; }
    .tgn-v50-ftabs { display: flex; align-items: center; gap: 0.38rem; overflow-x: auto; scrollbar-width: none; margin-bottom: 0.65rem; }
    .tgn-v50-ftabs::-webkit-scrollbar { display: none; }
    .tgn-v50-ftab {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02));
      border: 1px solid rgba(255, 255, 255, 0.1); color: #cbd5e1; border-radius: 999px;
      padding: 0.28rem 0.78rem; font-size: 0.68rem; font-weight: 700; cursor: pointer;
      white-space: nowrap; transition: 0.18s;
    }
    .tgn-v50-ftab:hover { color: #fff; border-color: rgba(126, 242, 73, 0.45); }
    .tgn-v50-ftab.active {
      background: linear-gradient(180deg, #9eff69, #52d634);
      border-color: rgba(217, 255, 194, 0.7); color: #041d0a; font-weight: 900;
      box-shadow: 0 5px 14px rgba(126, 242, 73, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.65);
    }
    .tgn-v50-flist { display: flex; flex-direction: column; gap: 0.42rem; }
    .tgn-v50-frow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 0.75rem; padding: 0.56rem 0.72rem;
      background: linear-gradient(160deg, rgba(255, 255, 255, 0.045), rgba(0, 0, 0, 0.24));
      border: 1px solid rgba(255, 255, 255, 0.07); border-top-color: rgba(255, 255, 255, 0.13);
      border-radius: 12px; cursor: pointer;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
      transition: transform 0.18s, border-color 0.18s, background 0.18s; min-width: 0;
    }
    .tgn-v50-frow:hover { transform: translateX(3px); background: linear-gradient(160deg, rgba(126, 242, 73, 0.1), rgba(8, 20, 14, 0.65)); border-color: rgba(126, 242, 73, 0.38); }
    .tgn-v50-frow-left { display: flex; align-items: center; gap: 0.72rem; min-width: 0; flex: 1; }
    .tgn-v50-fthumb { width: 52px; height: 34px; border-radius: 7px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.18); }
    .tgn-v50-fbody { min-width: 0; flex: 1; }
    .tgn-v50-ftitle { font-size: 0.82rem; font-weight: 700; color: #f8fafc; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-fmeta { font-size: 0.65rem; color: #94a3b8; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v50-fmeta strong { color: #cbd5e1; font-weight: 600; }
    .tgn-v50-frow-right { display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }
    .tgn-v50-fstat { display: inline-flex; align-items: center; gap: 4px; font-size: 0.69rem; color: #cbd5e1; font-weight: 600; }
    .tgn-v50-fbadge { font-size: 0.62rem; font-weight: 900; padding: 3px 9px; border-radius: 999px; white-space: nowrap; }
    .tgn-v50-fbadge.hot { background: linear-gradient(180deg, #fb923c, #ea580c); color: #fff; }
    .tgn-v50-fbadge.new { background: linear-gradient(180deg, #86ef4c, #22c55e); color: #041d0a; }
    .tgn-v50-fbadge.std { background: rgba(255, 255, 255, 0.1); color: #cbd5e1; }

    /* 8. MODAL WYRÓŻNIANIA OGŁOSZENIA C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: linear-gradient(165deg, #102a1e, #06100c);
      border: 1.5px solid var(--tgn-lime); border-radius: 20px; padding: 1.15rem 1.25rem;
      box-shadow: 0 28px 65px rgba(0, 0, 0, 0.92), inset 0 1px 1px rgba(255, 255, 255, 0.22);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(0, 0, 0, 0.48); padding: 0.26rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #94a3b8; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 800; cursor: pointer; }
    .tgn-prom-tab.active { background: linear-gradient(180deg, #9eff69, #4dd42f); color: #041d0a; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.75rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #94a3b8; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 8px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #091612; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 9. PŁYWAJĄCY DYMEK AI & CZAT 3D */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 16px !important; left: 16px !important;
      background: linear-gradient(180deg, rgba(22, 52, 36, 0.96), rgba(8, 20, 14, 0.98)) !important;
      color: #f8fafc !important; border: 1.5px solid rgba(126, 242, 73, 0.72) !important;
      border-radius: 999px !important; padding: 0.54rem 0.95rem !important;
      font-size: 0.76rem !important; font-weight: 800 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.85), 0 0 18px rgba(126, 242, 73, 0.25), inset 0 1.5px 1px rgba(255, 255, 255, 0.28) !important;
      transition: transform 0.18s !important;
    }
    #tgnFloatingAiBtn:hover { transform: translateY(-2px) scale(1.03) !important; }
    .tgn-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--tgn-lime); box-shadow: 0 0 10px var(--tgn-lime); flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 68px !important; left: 16px !important;
      width: 360px; max-width: calc(100vw - 24px);
      background: linear-gradient(165deg, #102a1e, #06100c);
      border: 1.5px solid rgba(126, 242, 73, 0.6); border-radius: 18px;
      box-shadow: 0 26px 65px rgba(0, 0, 0, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.22);
      z-index: 9500 !important; display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.75rem 0.95rem; background: rgba(0, 0, 0, 0.45); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.5rem 0.75rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #94a3b8; border-radius: 8px; padding: 0.38rem; font-size: 0.72rem; font-weight: 800; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: linear-gradient(180deg, #9eff69, #4dd42f); color: #041d0a; border-color: var(--tgn-lime); }
    .tgn-ai-pop-tab.active.chat { background: linear-gradient(180deg, #7dd3fc, #0ea5e9); color: #041e2b; border-color: #38bdf8; }
    .tgn-ai-pop-msgs { height: 220px; overflow-y: auto; padding: 0.7rem 0.8rem; display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-pop-msg { font-size: 0.73rem; line-height: 1.38; padding: 0.45rem 0.68rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(126, 242, 73, 0.12); border-left: 3px solid var(--tgn-lime); color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.07); border-left: 3px solid #facc15; color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(56, 189, 248, 0.16); border-right: 3px solid #38bdf8; color: #e0f2fe; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.8rem 0.5rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.6rem 0.8rem; background: rgba(0, 0, 0, 0.4); border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 8px; padding: 0.44rem 0.6rem; color: #fff; font-size: 0.74rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.85rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; }

    /* =====================================================================
       RESPONSYWNOŚĆ:
       - 861px–1120px: zwarty Desktop 2-kolumnowy (oba panele C2C i Sklep osobno)
       - <=860px (Telefon): aktywny przełącznik C2C / Pro Shop (1 panel naraz)
       ===================================================================== */
    @media (max-width: 1120px) and (min-width: 861px) {
      #appContainer:has(.tgn-v50-wrap) { padding: 0.6rem 0.75rem 2rem !important; }
      .tgn-v50-dock-card { padding: 0.68rem 0.72rem; }
      .tgn-v50-dock-ico { width: 34px; height: 34px; }
      .tgn-v50-dock-txt strong { font-size: 0.78rem; }
      .tgn-v50-bento { grid-template-columns: minmax(0, 1.95fr) minmax(0, 1fr); gap: 0.8rem; }
      .tgn-v50-item-card { padding: 0.5rem; min-width: 132px; }
      .tgn-v50-img-stage { height: 92px; }
      .tgn-v50-item-title { font-size: 0.7rem; }
    }

    @media (max-width: 860px) {
      .tgn-v50-bento {
        grid-template-columns: 1fr;
        grid-template-areas:
          "c2c"
          "shop"
          "forum"
          "calendar"
          "ranking";
      }
      /* Na telefonie pokazujemy przełącznik i ukrywamy nieaktywną zakładkę */
      .tgn-v51-mob-subbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.65rem;
        flex-wrap: wrap;
      }
      .tgn-v51-desk-only { display: none !important; }
      .tgn-v51-mob-hidden { display: none !important; }
      .tgn-v50-rank-row.me { display: none; }
      .tgn-v50-item-card { flex: 0 0 46%; min-width: 152px; }
    }

    @media (max-width: 768px) {
      #appContainer:has(.tgn-v50-wrap) { padding: 0.55rem 0.6rem 2rem !important; }
      .tgn-v50-wrap { gap: 0.68rem; padding: 0 0 4.6rem !important; }
      .tgn-v50-bento { gap: 0.68rem; }

      .tgn-v50-hero { min-height: 142px; padding: 0.95rem 1rem; border-radius: 16px; }
      .tgn-v50-eyebrow { font-size: 0.56rem; letter-spacing: 1.5px; margin-bottom: 0.2rem; }
      .tgn-v50-hero-h1 { font-size: 1.32rem; margin-bottom: 0.24rem; }
      .tgn-v50-hero-sub { font-size: 0.71rem; margin-bottom: 0.7rem; }
      .tgn-v50-hero-actions { gap: 0.55rem; }
      .tgn-v50-btn3d { padding: 0.44rem 0.92rem; font-size: 0.72rem; gap: 5px; box-shadow: 0 6px 16px rgba(88, 224, 54, 0.35), 0 3px 0 #1f6e13, inset 0 1.5px 1px rgba(255, 255, 255, 0.6); }
      .tgn-v50-members { padding: 0.2rem 0.55rem 0.2rem 0.22rem; }
      .tgn-v50-avatars img { width: 22px; height: 22px; margin-left: -6px; }
      .tgn-v50-members span { font-size: 0.64rem; }
      .tgn-v50-script-quote { display: none; }

      /* 5 RÓWNYCH IKON 3D W JEDNYM RZĘDZIE NA TELEFONIE */
      .tgn-v50-dock { grid-template-columns: repeat(5, 1fr); gap: 0.36rem; }
      .tgn-v50-dock-card {
        flex-direction: column; justify-content: center; align-items: center;
        text-align: center; padding: 0.52rem 0.2rem; border-radius: 13px; gap: 0.28rem;
      }
      .tgn-v50-dock-left { flex-direction: column; gap: 0.28rem; align-items: center; width: 100%; }
      .tgn-v50-dock-ico { width: 32px; height: 32px; border-radius: 10px; }
      .tgn-v50-dock-ico svg { width: 15px; height: 15px; }
      .tgn-v50-dock-txt { width: 100%; }
      .tgn-v50-dock-txt strong { font-size: 0.63rem; }
      .tgn-v50-dock-txt span, .tgn-v50-dock-chev { display: none; }

      .tgn-v50-panel, .tgn-v50-cal-card { padding: 0.85rem; border-radius: 16px; }
      .tgn-v50-panel-head { margin-bottom: 0.58rem; }
      .tgn-v50-panel-title { font-size: 0.86rem !important; }
      .tgn-v50-panel-title .ico { width: 24px; height: 24px; border-radius: 7px; }
      .tgn-v50-panel-title .ico svg { width: 13px; height: 13px; }
      .tgn-v50-panel-title small { display: none; }
      .tgn-v50-pill-btn { padding: 0.26rem 0.65rem; font-size: 0.64rem; }

      .tgn-v51-mob-subbar { margin-bottom: 0.55rem; }
      .tgn-v50-sw-btn { font-size: 0.64rem; padding: 0.24rem 0.64rem; }
      .tgn-v50-track { gap: 0.55rem; padding-bottom: 6px; }
      .tgn-v50-item-card { flex: 0 0 46.5%; min-width: 150px; padding: 0.52rem; border-radius: 13px; }
      .tgn-v50-img-stage { height: 88px; margin-bottom: 0.42rem; }
      .tgn-v50-item-title { font-size: 0.71rem; min-height: 1.9em; }
      .tgn-v50-item-sub { font-size: 0.58rem; margin-bottom: 0.3rem; }
      .tgn-v50-item-price strong { font-size: 0.82rem; }
      .tgn-v50-next-btn { display: none; }

      .tgn-v50-forum-panel { padding: 0.78rem 0.82rem; }
      .tgn-v50-ftabs { margin-bottom: 0.45rem; gap: 0.28rem; }
      .tgn-v50-ftab { padding: 0.22rem 0.58rem; font-size: 0.62rem; }
      .tgn-v50-fthumb { display: none; }
      .tgn-v50-frow { padding: 0.46rem 0.52rem; gap: 0.45rem; border-radius: 10px; }
      .tgn-v50-ftitle { font-size: 0.73rem; }
      .tgn-v50-fmeta { font-size: 0.58rem; }
      .tgn-v50-fstat.views { display: none; }
      .tgn-v50-fbadge { font-size: 0.56rem; padding: 2px 6px; }

      .tgn-v50-date-badge { width: 54px; min-width: 54px; padding: 0.36rem 0.2rem; border-radius: 11px; }
      .tgn-v50-date-num { font-size: 1.15rem; }
      .tgn-v50-cal-title { font-size: 0.82rem; }
      .tgn-v50-cal-loc { font-size: 0.65rem; margin-bottom: 0.55rem; }
      .tgn-v50-cal-btn { padding: 0.36rem 0.8rem; font-size: 0.66rem; }
      .tgn-v50-cal-next { display: none; }

      .tgn-v50-rank-row { padding: 0.4rem 0.52rem; }
      .tgn-v50-rank-num, .tgn-v50-rank-name { font-size: 0.74rem; }
      .tgn-v50-rank-pts { font-size: 0.69rem; }
      .tgn-prom-grid { grid-template-columns: 1fr; }

      #tgnFloatingAiBtn { bottom: 12px !important; left: 12px !important; padding: 0.46rem 0.84rem !important; font-size: 0.7rem !important; }
      #tgnFloatingAiPopup { left: 10px !important; right: 10px !important; bottom: 58px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v50Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const _v50StripEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v50GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v50GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v50Icons = {
  cart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  cartSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  forum: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  msgSm: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  eye: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trade: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  flag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  calendar: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  calSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 3l5.5 7L23 6l-2 10H3z"/></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`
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
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v50Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#94a3b8;">${_v50Esc(c.loft)} • Stan: ${_v50Esc(c.cond)} • ${_v50Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v50-pill-btn" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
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
              <input type="text" id="promAdCity" value="${_v50Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="tgn-v50-btn3d" style="width:100%; justify-content:center;" onclick="window.HomeFeaturedC2C.submitNewAd()">
            Opublikuj wyróżnione ogłoszenie
          </button>
        ` : bagHTML}
      </div>
    `;
    ov.style.display = 'flex';
  }
};

// =========================================================================
// 2. PŁYWAJĄCY DYMEK AI & CZAT 3D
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v50Icons.msgSm}<span>AI & Czat</span>`;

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
            <strong>${_v50Esc(m.sender)}:</strong> ${_v50Esc(m.text)}
          </div>
        `).join('')
      : (window.AppData.chatMessages || []).map(m => `
          <div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}">
            <strong>${_v50Esc(m.sender)}:</strong> ${_v50Esc(m.text)}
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
// 3. RENDERER STRONY GŁÓWNEJ v51.0 (ADAPTIVE DESKTOP + MOBILE)
// =========================================================================
window.HomeComponent = {
  forumTab: 'NEW',
  showcaseTab: 'C2C', // Używane na telefonie (<=860px) do przełączania C2C / Pro Shop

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
      id: 1,
      title: 'Wielki Finał Zimowej Ligi TGN 2027',
      date: '23–24 Stycznia 2027',
      location: 'Warszawa / Szczecin / Kraków',
      spotsLeft: 8
    };
    const secondEvent = events[1] || {
      title: 'TGN Spring Open — Modry Las',
      date: '15–17 Maja 2027',
      spotsLeft: 14
    };

    // 5 kafelków 3D (z Polami golfowymi)
    const dockItems = [
      { tab: 'sklep', icon: _v50Icons.cart, title: 'Sklep', sub: 'Najlepszy sprzęt' },
      { tab: 'marketplace', icon: _v50Icons.trade, title: 'Giełda', sub: 'Kupuj i sprzedawaj' },
      { tab: 'forum', icon: _v50Icons.forum, title: 'Forum', sub: 'Dyskutuj z nami' },
      { tab: 'pola', icon: _v50Icons.flag, title: 'Pola', sub: 'Atlas 25 pól' },
      { tab: 'profile', icon: _v50Icons.bag, title: 'Torba 3D', sub: 'Sprawdź swój sprzęt' }
    ];

    const dockHTML = dockItems.map(item => `
      <div class="tgn-v50-dock-card" onclick="window.app.switchTab('${item.tab}')">
        <div class="tgn-v50-dock-left">
          <span class="tgn-v50-dock-ico">${item.icon}</span>
          <div class="tgn-v50-dock-txt">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
        </div>
        <span class="tgn-v50-dock-chev">${_v50Icons.chevron}</span>
      </div>
    `).join('');

    // 1) Karty Wyróżnione C2C
    const c2cCardsHTML = featuredAds.slice(0, 8).map(ad => {
      const imgUrl = _v50GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v50GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v50-item-card is-c2c" onclick="window.app.switchTab('marketplace')">
          <div>
            <div class="tgn-v50-img-stage">
              <img src="${_v50Esc(imgUrl)}" alt="${_v50Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v50Esc(fallbackUrl)}';">
              <span class="tgn-v50-badge gold">Wyróżnione</span>
              ${isAdmin ? `<button type="button" class="tgn-v50-unpin" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕</button>` : ''}
            </div>
            <div class="tgn-v50-item-kicker">
              <span>${_v50Esc(ad.category || 'Sprzęt')}</span>
              <span>${_v50Esc(ad.cond || '9/10')}</span>
            </div>
            <div class="tgn-v50-item-title">${_v50Esc(ad.title)}</div>
            <div class="tgn-v50-item-sub">${_v50Esc(ad.seller)} • ${_v50Esc(ad.city)}</div>
          </div>
          <div class="tgn-v50-item-foot">
            <div class="tgn-v50-item-price">
              <strong>${ad.price} zł</strong>
            </div>
            <button type="button" class="tgn-v50-chat-pill" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}');">
              Napisz
            </button>
          </div>
        </div>
      `;
    }).join('');

    // 2) Karty Sklep Golfowy (Pro Shop)
    const shopCardsHTML = products.slice(0, 8).map(prod => {
      const imgUrl = _v50GetImg(prod.name, prod.imgUrl);
      const fallbackUrl = _v50GetFallback(prod.name);
      const discPct = (prod.oldPrice && prod.oldPrice > prod.price)
        ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
        : 0;
      const openFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(prod.id)})`
        : `window.app.switchTab('sklep')`;

      return `
        <div class="tgn-v50-item-card" onclick="${openFn}">
          <div>
            <div class="tgn-v50-img-stage">
              <img src="${_v50Esc(imgUrl)}" alt="${_v50Esc(prod.name)}" onerror="this.onerror=null; this.src='${_v50Esc(fallbackUrl)}';">
              ${discPct > 0 ? `<span class="tgn-v50-badge">-${discPct}%</span>` : (prod.section === 'USED' ? `<span class="tgn-v50-badge gold">CPO</span>` : `<span class="tgn-v50-badge">Nowy</span>`)}
            </div>
            <div class="tgn-v50-item-kicker">
              <span>${_v50Esc(prod.brand || 'Pro Shop')}</span>
              <span>${_v50Esc(prod.loft || '')}</span>
            </div>
            <div class="tgn-v50-item-title">${_v50Esc(prod.name)}</div>
          </div>
          <div class="tgn-v50-item-foot">
            <div class="tgn-v50-item-price">
              <strong>${prod.price} zł</strong>
              ${prod.oldPrice && prod.oldPrice > prod.price ? `<span>${prod.oldPrice} zł</span>` : ''}
            </div>
            <button type="button" class="tgn-v50-action-ic" title="Dodaj do koszyka" onclick="event.stopPropagation(); window.StoreComponent && window.StoreComponent.addItem(${Number(prod.id)}, false);">
              ${_v50Icons.cartSm}
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Wątki Forum
    let visiblePosts = [...allPosts];
    if (this.forumTab === 'POPULAR') {
      visiblePosts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (this.forumTab === 'MINE') {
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
      const cleanCat = _v50StripEmoji(post.category || 'Forum');
      const repliesCount = (post.comments || []).length || (idx === 0 ? 62 : idx === 1 ? 21 : 15);
      const viewsTxt = post.views || (idx === 0 ? '4.8k' : idx === 1 ? '1.2k' : '912');
      const badgeHTML = idx === 0
        ? `<span class="tgn-v50-fbadge hot">Gorący</span>`
        : idx === 1
          ? `<span class="tgn-v50-fbadge new">Nowy</span>`
          : `<span class="tgn-v50-fbadge std">Wątek</span>`;

      return `
        <div class="tgn-v50-frow" onclick="window.app.switchTab('forum')">
          <div class="tgn-v50-frow-left">
            <img class="tgn-v50-fthumb" src="${thumb}" alt="Wątek">
            <div class="tgn-v50-fbody">
              <div class="tgn-v50-ftitle">${_v50Esc(post.title)}</div>
              <div class="tgn-v50-fmeta">
                <strong>${_v50Esc(cleanCat)}</strong> • ${_v50Esc(post.date || 'Dzisiaj')} • przez ${_v50Esc(post.author || 'Gracz TGN')}
              </div>
            </div>
          </div>
          <div class="tgn-v50-frow-right">
            <span class="tgn-v50-fstat">${_v50Icons.msgSm} ${repliesCount}</span>
            <span class="tgn-v50-fstat views">${_v50Icons.eye} ${viewsTxt}</span>
            ${badgeHTML}
          </div>
        </div>
      `;
    }).join('');

    // Data wydarzenia
    const dateTokens = String(nextEvent.date || '24 Kwietnia 2027').trim().split(/\s+/);
    const evDayNum = (dateTokens[0] || '24').split(/[–-]/)[0];
    const evMonthShort = (dateTokens[1] || 'KWI').slice(0, 3).toUpperCase();
    const cleanEvTitle = _v50StripEmoji(nextEvent.title);
    const cleanSecondTitle = _v50StripEmoji(secondEvent.title);

    // Top Użytkownicy + pozycja gracza (na PC idealnie wyrównuje wysokość ze Sklepem)
    const topUsers = [
      { rank: 1, name: 'GolfMaster', pts: '12 450 pkt', crownColor: '#facc15' },
      { rank: 2, name: 'BirdiePL', pts: '10 780 pkt', crownColor: '#e2e8f0' },
      { rank: 3, name: 'TGN_Pro', pts: '9 230 pkt', crownColor: '#fb923c' }
    ];

    const leaderboardHTML = topUsers.map(item => `
      <div class="tgn-v50-rank-row">
        <div class="tgn-v50-rank-left">
          <span class="tgn-v50-rank-num">${item.rank}</span>
          <span style="color:${item.crownColor}; display:inline-flex; filter:drop-shadow(0 2px 6px ${item.crownColor}66);">${_v50Icons.crown}</span>
          <span class="tgn-v50-rank-name">${item.name}</span>
        </div>
        <span class="tgn-v50-rank-pts">${item.pts}</span>
      </div>
    `).join('') + `
      <div class="tgn-v50-rank-row me" onclick="window.app.switchTab('profile')" style="cursor:pointer;">
        <div class="tgn-v50-rank-left">
          <span class="tgn-v50-rank-num" style="color:var(--tgn-lime);">#14</span>
          <span class="tgn-v50-rank-name">${_v50Esc(userFirstName)} (Ty)</span>
        </div>
        <span class="tgn-v50-rank-pts">HCP ${_v50Esc(u.hcp || 12.4)}</span>
      </div>
    `;

    const isC2cActiveMobile = this.showcaseTab === 'C2C';

    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <div class="tgn-v50-wrap">

        <!-- 1. HERO BANNER 3D -->
        <section class="tgn-v50-hero">
          <div class="tgn-v50-hero-content">
            <span class="tgn-v50-eyebrow">TGN GLOBAL GOLF</span>
            <h1 class="tgn-v50-hero-h1">Pasja. Sprzęt. <span>Społeczność.</span></h1>
            <p class="tgn-v50-hero-sub">Giełda C2C • Pro Shop • Forum • Pola</p>
            <div class="tgn-v50-hero-actions">
              <button type="button" class="tgn-v50-btn3d" onclick="window.app.switchTab('marketplace')">
                Przeglądaj giełdę ${_v50Icons.arrow}
              </button>
              <div class="tgn-v50-members">
                <div class="tgn-v50-avatars">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Gracz 1">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Gracz 2">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Gracz 3">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Gracz 4">
                </div>
                <span>+12k członków</span>
              </div>
            </div>
          </div>
          <div class="tgn-v50-script-quote">Golf łączy ludzi</div>
        </section>

        <!-- 2. PASEK 5 KAFELKÓW 3D -->
        <section class="tgn-v50-dock">
          ${dockHTML}
        </section>

        <!-- 3. SIATKA BENTO v51.0 -->
        <div class="tgn-v50-bento">

          <!-- PANEL A: WYRÓŻNIONE — GIEŁDA C2C (Zawsze widoczny na PC; na mobile widoczny gdy aktywna zakładka C2C) -->
          <section class="tgn-v50-panel c2c-accent tgn-area-c2c ${isC2cActiveMobile ? '' : 'tgn-v51-mob-hidden'}">
            <div>
              <div class="tgn-v50-panel-head">
                <h2 class="tgn-v50-panel-title">
                  <span class="ico gold">${_v50Icons.trade}</span>
                  Wyróżnione <small>— Giełda C2C</small>
                </h2>
                <div class="tgn-v50-head-right">
                  <button type="button" class="tgn-v50-pill-btn gold tgn-v51-desk-only" onclick="window.HomeFeaturedC2C.openModal('NEW')">
                    + Wyróżnij
                  </button>
                  <button type="button" class="tgn-v50-pill-btn gold" onclick="window.app.switchTab('marketplace')">
                    Cała giełda ${_v50Icons.arrow}
                  </button>
                </div>
              </div>

              <!-- Przełącznik widoczny TYLKO na telefonie -->
              <div class="tgn-v51-mob-subbar">
                <div class="tgn-v50-switch">
                  <button type="button" class="tgn-v50-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v50-sw-btn" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
                <button type="button" class="tgn-v50-pill-btn gold" onclick="window.HomeFeaturedC2C.openModal('NEW')">+ Wyróżnij</button>
              </div>
            </div>

            <div class="tgn-v50-track-wrap">
              <div class="tgn-v50-track" id="tgnV51C2cTrack">
                ${c2cCardsHTML}
              </div>
              <button type="button" class="tgn-v50-next-btn" aria-label="Przewiń giełdę w prawo" onclick="window.HomeComponent.scrollTrack('tgnV51C2cTrack')">
                ${_v50Icons.arrow}
              </button>
            </div>
          </section>

          <!-- PANEL B: KALENDARZ 2027 (WIERSZ 1 PRAWA NA PC) -->
          <section class="tgn-v50-cal-card tgn-area-calendar">
            <div>
              <div class="tgn-v50-panel-head" style="margin-bottom:0.75rem;">
                <h2 class="tgn-v50-panel-title">
                  <span class="ico">${_v50Icons.calendar}</span>
                  Kalendarz 2027
                </h2>
                <button type="button" class="tgn-v50-pill-btn" onclick="window.app.switchTab('wydarzenia')">
                  Pełny ${_v50Icons.arrow}
                </button>
              </div>

              <div class="tgn-v50-cal-body">
                <div class="tgn-v50-date-badge">
                  <div class="tgn-v50-date-dow">SOB</div>
                  <div class="tgn-v50-date-num">${_v50Esc(evDayNum)}</div>
                  <div class="tgn-v50-date-mon">${_v50Esc(evMonthShort)}</div>
                </div>
                <div class="tgn-v50-cal-info">
                  <h3 class="tgn-v50-cal-title">${_v50Esc(cleanEvTitle)}</h3>
                  <div class="tgn-v50-cal-loc">
                    ${_v50Icons.pin}
                    <span>${_v50Esc(nextEvent.location)}</span>
                  </div>
                  <button type="button" class="tgn-v50-cal-btn" onclick="window.app.switchTab('wydarzenia')">
                    ${_v50Icons.calSm} Dodaj do kalendarza
                  </button>
                </div>
              </div>
            </div>

            <div class="tgn-v50-cal-next" onclick="window.app.switchTab('wydarzenia')">
              <div style="min-width:0;">
                <span style="display:block; font-size:0.58rem; font-weight:800; text-transform:uppercase; letter-spacing:0.6px; color:var(--tgn-lime);">Następny turniej</span>
                <strong style="display:block; font-size:0.76rem; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v50Esc(cleanSecondTitle)}</strong>
                <span style="font-size:0.64rem; color:#94a3b8;">${_v50Esc(secondEvent.date)} • Wolne miejsca: ${secondEvent.spotsLeft || 12}</span>
              </div>
              <span style="color:var(--tgn-lime); flex-shrink:0; display:inline-flex;">${_v50Icons.chevron}</span>
            </div>
          </section>

          <!-- PANEL C: SKLEP GOLFOWY — PRO SHOP (Zawsze widoczny OSOBNO na PC; na mobile gdy wybrano Pro Shop) -->
          <section class="tgn-v50-panel tgn-area-shop ${isC2cActiveMobile ? 'tgn-v51-mob-hidden' : ''}">
            <div>
              <div class="tgn-v50-panel-head">
                <h2 class="tgn-v50-panel-title">
                  <span class="ico">${_v50Icons.cart}</span>
                  Sklep Golfowy <small>— Wybrane produkty</small>
                </h2>
                <button type="button" class="tgn-v50-pill-btn" onclick="window.app.switchTab('sklep')">
                  Zobacz sklep ${_v50Icons.arrow}
                </button>
              </div>

              <!-- Przełącznik widoczny TYLKO na telefonie -->
              <div class="tgn-v51-mob-subbar">
                <div class="tgn-v50-switch">
                  <button type="button" class="tgn-v50-sw-btn" onclick="window.HomeComponent.setShowcaseTab('C2C')">Wyróżnione C2C</button>
                  <button type="button" class="tgn-v50-sw-btn active" onclick="window.HomeComponent.setShowcaseTab('SHOP')">Pro Shop</button>
                </div>
              </div>
            </div>

            <div class="tgn-v50-track-wrap">
              <div class="tgn-v50-track" id="tgnV51ShopTrack">
                ${shopCardsHTML}
              </div>
              <button type="button" class="tgn-v50-next-btn" aria-label="Przewiń sklep w prawo" onclick="window.HomeComponent.scrollTrack('tgnV51ShopTrack')">
                ${_v50Icons.arrow}
              </button>
            </div>
          </section>

          <!-- PANEL D: TOP UŻYTKOWNICY (WIERSZ 2 PRAWA NA PC) -->
          <section class="tgn-v50-panel tgn-area-ranking">
            <div>
              <div class="tgn-v50-panel-head" style="margin-bottom:0.65rem;">
                <h2 class="tgn-v50-panel-title">
                  <span class="ico gold">${_v50Icons.trophy}</span>
                  Top Użytkownicy
                </h2>
              </div>

              <div class="tgn-v50-rank-list">
                ${leaderboardHTML}
              </div>
            </div>

            <button type="button" class="tgn-v50-rank-cta" onclick="window.app.switchTab('forum')">
              Zobacz ranking ${_v50Icons.arrow}
            </button>
          </section>

          <!-- PANEL E: FORUM GOLFOWE (WIERSZ 3 — PEŁNA SZEROKOŚĆ NA PC) -->
          <section class="tgn-v50-panel tgn-v50-forum-panel tgn-area-forum">
            <div>
              <div class="tgn-v50-panel-head" style="margin-bottom:0.55rem;">
                <h2 class="tgn-v50-panel-title">
                  <span class="ico">${_v50Icons.forum}</span>
                  Forum Golfowe
                </h2>
                <button type="button" class="tgn-v50-pill-btn" onclick="window.app.switchTab('forum')">
                  Wszystkie ${_v50Icons.arrow}
                </button>
              </div>

              <div class="tgn-v50-ftabs">
                <button type="button" class="tgn-v50-ftab ${this.forumTab === 'NEW' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('NEW')">Najnowsze</button>
                <button type="button" class="tgn-v50-ftab ${this.forumTab === 'POPULAR' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('POPULAR')">Popularne</button>
                <button type="button" class="tgn-v50-ftab ${this.forumTab === 'MINE' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('MINE')">Moje</button>
                <button type="button" class="tgn-v50-ftab ${this.forumTab === 'REPLIES' ? 'active' : ''}" onclick="window.HomeComponent.setForumTab('REPLIES')">Odpowiedzi</button>
              </div>

              <div class="tgn-v50-flist">
                ${forumRowsHTML}
              </div>
            </div>
          </section>

        </div>
      </div>
    `;
  }
};
