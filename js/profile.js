/* =========================================================================
   MODUŁ PROFILU GRACZA & TORBY 3D TGN v54.0 — SPATIAL SIMULATOR HUD
   - Dwupanelowa scena 3D w perspektywie (PC >= 861px) + kompaktowy widok mobile
   - Edycja profilu i wgranie własnego zdjęcia (z kompresją canvas pod localStorage)
   - Telemetria SVG dla każdego kija (wykresy, kąt natarcia, zegar Spin RPM)
   - Synchronizacja z localStorage ('tgn_user_bag_v33') oraz Giełdą C2C / CPO
   ========================================================================= */

(function injectProfile3DHudStyles() {
  ['tgnProfileV33Styles', 'tgnProfileHudV54Styles'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnProfileHudV54Styles';
  style.textContent = `
    /* Pełna szerokość sceny 3D na zakładce Profil / Torba */
    #appContainer:has(.tgn-hud-stage) {
      grid-template-columns: 1fr !important;
      max-width: 1520px !important;
      width: 100% !important;
      padding: 0.75rem 1.15rem 3.5rem !important;
      margin: 0 auto !important;
    }

    /* 1. SCENA SYMULATORA 3D */
    .tgn-hud-stage {
      grid-column: 1 / -1;
      max-width: 1460px;
      width: 100%;
      margin: 0 auto;
      position: relative;
      padding: 0.6rem 0.25rem 3.8rem;
      box-sizing: border-box;
      perspective: 1900px;
    }

    /* Subtelny łuk podłogi symulatora pod panelami (jak na wizualizacji) */
    .tgn-hud-floor-arc {
      position: relative;
      height: 36px;
      margin: 0.9rem auto 0;
      width: 88%;
      border-top: 2px solid rgba(126, 242, 73, 0.32);
      border-radius: 50% 50% 0 0 / 100% 100% 0 0;
      background: radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.16) 0%, rgba(126, 242, 73, 0.08) 42%, transparent 74%);
      box-shadow: 0 -10px 30px rgba(56, 189, 248, 0.14);
      pointer-events: none;
    }
    .tgn-hud-floor-arc::after {
      content: "";
      position: absolute;
      left: 18%;
      right: 18%;
      top: -2px;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(163, 255, 110, 0.85), rgba(56, 189, 248, 0.85), transparent);
      filter: blur(0.5px);
    }

    /* Dwa główne panele HUD obok siebie */
    .tgn-hud-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.38fr);
      gap: 1.45rem;
      align-items: stretch;
      transform-style: preserve-3d;
    }

    /* Szklany Panel 3D HUD */
    .tgn-hud-panel {
      position: relative;
      background:
        radial-gradient(ellipse at 12% 0%, rgba(56, 189, 248, 0.14), transparent 48%),
        radial-gradient(ellipse at 88% 100%, rgba(126, 242, 73, 0.12), transparent 52%),
        linear-gradient(166deg, rgba(16, 35, 32, 0.9) 0%, rgba(8, 19, 19, 0.95) 55%, rgba(5, 13, 14, 0.98) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(148, 197, 215, 0.28);
      border-top-color: rgba(205, 245, 255, 0.46);
      border-radius: 22px;
      padding: 1.25rem 1.35rem;
      box-shadow:
        0 30px 65px -12px rgba(0, 0, 0, 0.9),
        0 0 36px rgba(56, 189, 248, 0.08),
        0 4px 0 rgba(3, 10, 9, 0.96),
        inset 0 1.5px 1px rgba(255, 255, 255, 0.24),
        inset 0 -1px 0 rgba(126, 242, 73, 0.14);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-width: 0;
      box-sizing: border-box;
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s, box-shadow 0.25s;
    }

    /* Pochylenie 3D w stronę środka ekranu na komputerze */
    @media (min-width: 861px) {
      .tgn-hud-panel.hud-left {
        transform: rotateY(4.5deg);
        transform-origin: right center;
      }
      .tgn-hud-panel.hud-right {
        transform: rotateY(-4deg);
        transform-origin: left center;
      }
      .tgn-hud-panel.hud-left:hover,
      .tgn-hud-panel.hud-right:hover {
        transform: rotateY(0deg) translateY(-3px);
        border-color: rgba(126, 242, 73, 0.52);
        box-shadow:
          0 34px 70px -10px rgba(0, 0, 0, 0.95),
          0 0 36px rgba(126, 242, 73, 0.14),
          inset 0 1.5px 1px rgba(255, 255, 255, 0.32);
      }
    }

    /* Nagłówek panelu HUD */
    .tgn-hud-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.7rem;
      padding-bottom: 0.78rem;
      margin-bottom: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      flex-wrap: wrap;
    }
    .tgn-hud-title {
      font-size: 1.02rem;
      font-weight: 900;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      color: #f8fafc;
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.75);
    }
    .tgn-hud-title span.accent { color: #a3ff6e; }
    .tgn-hud-head-actions {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    .tgn-pl-flag {
      width: 28px;
      height: 19px;
      border-radius: 4px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.25);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.5);
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
    }
    .tgn-pl-flag i:first-child { flex: 1; background: #ffffff; }
    .tgn-pl-flag i:last-child { flex: 1; background: #dc2626; }

    /* Przycisk Edytuj / Dodaj 3D */
    .tgn-hud-btn-lime {
      background: linear-gradient(180deg, #a3ff6e 0%, #6ce842 52%, #3bc224 100%);
      color: #041d0a;
      border: 1px solid rgba(217, 255, 194, 0.7);
      border-radius: 999px;
      padding: 0.4rem 0.95rem;
      font-size: 0.73rem;
      font-weight: 900;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 6px 16px rgba(88, 224, 54, 0.35), 0 2px 0 #1f6e13, inset 0 1.5px 1px rgba(255, 255, 255, 0.65);
      transition: transform 0.16s, filter 0.16s;
      white-space: nowrap;
    }
    .tgn-hud-btn-lime:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .tgn-hud-btn-ghost {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(148, 197, 215, 0.3);
      color: #cbd5e1;
      border-radius: 999px;
      padding: 0.32rem 0.72rem;
      font-size: 0.68rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: 0.16s;
    }
    .tgn-hud-btn-ghost:hover { border-color: #7ef249; color: #a3ff6e; background: rgba(126, 242, 73, 0.1); }

    /* =====================================================================
       2. LEWY PANEL — PROFIL GRACZA HUD
       ===================================================================== */
    .tgn-prof-body {
      display: grid;
      grid-template-columns: 165px minmax(0, 1fr);
      gap: 1.05rem;
      align-items: stretch;
      margin-bottom: 1rem;
    }

    /* Pionowy portret gracza 3D */
    .tgn-prof-avatar-card {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      min-height: 270px;
      background:
        radial-gradient(circle at 50% 25%, rgba(126, 242, 73, 0.2), transparent 62%),
        linear-gradient(180deg, rgba(16, 36, 34, 0.9), rgba(6, 15, 16, 0.98));
      border: 1px solid rgba(148, 197, 215, 0.32);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.24);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }
    .tgn-prof-avatar-card img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      transition: transform 0.3s ease;
    }
    .tgn-prof-avatar-card:hover img { transform: scale(1.03); }
    .tgn-prof-avatar-grad {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(6, 16, 18, 0.08) 0%, rgba(6, 16, 18, 0.15) 55%, rgba(4, 12, 13, 0.92) 100%);
      pointer-events: none;
    }
    .tgn-prof-cam-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 3;
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: rgba(5, 16, 18, 0.82);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(126, 242, 73, 0.45);
      color: #a3ff6e;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: 0.18s;
    }
    .tgn-prof-cam-btn:hover { background: #7ef249; color: #041d0a; }
    .tgn-prof-avatar-foot {
      position: relative;
      z-index: 2;
      padding: 0.6rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .tgn-prof-hcp-pill {
      background: rgba(6, 22, 14, 0.88);
      border: 1px solid rgba(126, 242, 73, 0.55);
      color: #a3ff6e;
      font-size: 0.67rem;
      font-weight: 900;
      padding: 3px 9px;
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.55);
    }
    .tgn-prof-tgn-tag {
      font-size: 0.58rem;
      font-weight: 900;
      letter-spacing: 1px;
      color: #e2e8f0;
      background: rgba(56, 189, 248, 0.2);
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 2px 6px;
      border-radius: 6px;
    }

    /* Kolumna danych po prawej od portretu */
    .tgn-prof-stats-col {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      min-width: 0;
    }
    .tgn-prof-stat-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.6rem;
      padding: 0.5rem 0.78rem;
      border-radius: 11px;
      background: linear-gradient(155deg, rgba(255, 255, 255, 0.065), rgba(4, 12, 14, 0.52));
      border: 1px solid rgba(148, 197, 215, 0.18);
      border-top-color: rgba(255, 255, 255, 0.18);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 5px 12px rgba(0, 0, 0, 0.3);
    }
    .tgn-prof-stat-lbl {
      font-size: 0.72rem;
      color: #94a3b8;
      font-weight: 600;
      white-space: nowrap;
    }
    .tgn-prof-stat-val {
      font-size: 0.78rem;
      font-weight: 800;
      color: #ffffff;
      text-align: right;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-prof-stat-val.lime { color: #a3ff6e; font-size: 0.88rem; }

    /* Wykres Średniej Prędkości Swingu */
    .tgn-swing-box {
      margin-top: 0.2rem;
      padding: 0.65rem 0.78rem 0.55rem;
      border-radius: 13px;
      background: linear-gradient(160deg, rgba(12, 29, 34, 0.82), rgba(4, 12, 15, 0.92));
      border: 1px solid rgba(56, 189, 248, 0.26);
      box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.55);
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .tgn-swing-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.5rem;
      margin-bottom: 0.35rem;
    }
    .tgn-swing-head span { font-size: 0.7rem; font-weight: 700; color: #cbd5e1; }
    .tgn-swing-head strong {
      font-size: 0.88rem;
      font-weight: 900;
      color: #7dd3fc;
      text-shadow: 0 0 12px rgba(56, 189, 248, 0.5);
    }
    .tgn-swing-svg { width: 100%; height: 64px; display: block; overflow: visible; }

    /* Karta Gapping AI na dole lewego panelu */
    .tgn-gapping-card {
      background:
        radial-gradient(circle at 0% 50%, rgba(250, 204, 21, 0.16), transparent 55%),
        linear-gradient(155deg, rgba(48, 38, 12, 0.52), rgba(14, 16, 12, 0.92));
      border: 1px solid rgba(250, 204, 21, 0.42);
      border-top-color: rgba(254, 240, 138, 0.55);
      border-radius: 15px;
      padding: 0.82rem 0.95rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.16);
    }
    .tgn-gapping-left { min-width: 0; }
    .tgn-gapping-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.78rem;
      font-weight: 800;
      color: #fde047;
      margin-bottom: 3px;
    }
    .tgn-gapping-desc {
      font-size: 0.7rem;
      color: #cbd5e1;
      line-height: 1.4;
      margin: 0;
    }
    .tgn-gapping-btn {
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.24), rgba(161, 98, 7, 0.35));
      border: 1px solid rgba(250, 204, 21, 0.7);
      color: #fef08a;
      border-radius: 10px;
      padding: 0.46rem 0.95rem;
      font-size: 0.74rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25);
      transition: 0.18s;
    }
    .tgn-gapping-btn:hover { background: #facc15; color: #051b0c; }

    /* =====================================================================
       3. PRAWY PANEL — CYFROWA KOPIA TORBY (TELEMETRIA HUD)
       ===================================================================== */
    .tgn-bag-list {
      display: flex;
      flex-direction: column;
      gap: 0.72rem;
      margin-bottom: 1rem;
    }

    .tgn-club-hud-row {
      display: grid;
      grid-template-columns: 82px minmax(0, 1.05fr) minmax(0, 1.35fr);
      gap: 0.85rem;
      align-items: center;
      padding: 0.72rem 0.85rem;
      border-radius: 15px;
      background: linear-gradient(158deg, rgba(22, 42, 40, 0.78), rgba(7, 16, 18, 0.94));
      border: 1px solid rgba(148, 197, 215, 0.2);
      border-top-color: rgba(205, 245, 255, 0.3);
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      position: relative;
      transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    }
    .tgn-club-hud-row:hover {
      transform: translateY(-2px);
      border-color: rgba(126, 242, 73, 0.5);
      box-shadow: 0 16px 30px rgba(0, 0, 0, 0.68), 0 0 18px rgba(126, 242, 73, 0.12);
    }

    /* Studyjna kapsuła zdjęcia kija */
    .tgn-club-pod {
      width: 82px;
      height: 82px;
      border-radius: 13px;
      background: radial-gradient(circle at 50% 42%, #ffffff 55%, #d6e2ec 100%);
      border: 1.5px solid rgba(148, 197, 215, 0.5);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.55), inset 0 2px 6px rgba(15, 23, 42, 0.18);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
      cursor: pointer;
    }
    .tgn-club-pod img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 6px;
      filter: drop-shadow(0 5px 7px rgba(15, 23, 42, 0.28));
      transition: transform 0.25s;
    }
    .tgn-club-hud-row:hover .tgn-club-pod img { transform: scale(1.07); }
    .tgn-club-pod-tools {
      position: absolute;
      bottom: 4px;
      right: 4px;
      display: flex;
      gap: 3px;
    }
    .tgn-club-pod-mini {
      width: 20px;
      height: 20px;
      border-radius: 5px;
      background: rgba(5, 16, 18, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #a3ff6e;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }
    .tgn-club-pod-mini:hover { background: #7ef249; color: #041d0a; }

    /* Środek wiersza: nazwa, specyfikacja, wartość, stan */
    .tgn-club-info { min-width: 0; }
    .tgn-club-top-line {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.4rem;
    }
    .tgn-club-name {
      font-size: 0.82rem;
      font-weight: 900;
      color: #ffffff;
      line-height: 1.24;
      letter-spacing: 0.2px;
      margin: 0 0 2px 0;
      text-transform: uppercase;
    }
    .tgn-club-spec {
      font-size: 0.67rem;
      color: #94a3b8;
      margin-bottom: 0.45rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-club-val-grid {
      display: flex;
      flex-direction: column;
      gap: 0.28rem;
    }
    .tgn-club-val-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.66rem;
    }
    .tgn-club-val-row span { color: #94a3b8; }
    .tgn-club-val-row strong.price { color: #fde047; font-size: 0.78rem; font-weight: 900; }
    .tgn-club-val-row strong.cond { color: #a3ff6e; font-size: 0.72rem; font-weight: 800; }

    .tgn-cond-bar {
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.65);
    }
    .tgn-cond-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #38bdf8 0%, #4ade80 65%, #a3ff6e 100%);
      box-shadow: 0 0 10px rgba(126, 242, 73, 0.65);
    }

    /* Prawa część wiersza: 3 mini-kafelki telemetrii + akcje */
    .tgn-club-right {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      min-width: 0;
    }
    .tgn-club-actions-bar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 0.32rem;
    }
    .tgn-club-act-btn {
      height: 22px;
      padding: 0 7px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #cbd5e1;
      font-size: 0.62rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      cursor: pointer;
      transition: 0.16s;
    }
    .tgn-club-act-btn.cpo { color: #fde047; border-color: rgba(250, 204, 21, 0.38); }
    .tgn-club-act-btn.cpo:hover { background: #facc15; color: #051b0c; }
    .tgn-club-act-btn.c2c { color: #7dd3fc; border-color: rgba(56, 189, 248, 0.35); }
    .tgn-club-act-btn.c2c:hover { background: #38bdf8; color: #041e2b; }
    .tgn-club-act-btn.del { width: 22px; padding: 0; justify-content: center; color: #94a3b8; }
    .tgn-club-act-btn.del:hover { background: rgba(239, 68, 68, 0.85); color: #fff; border-color: #ef4444; }

    .tgn-tele-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.42rem;
    }
    .tgn-tele-box {
      background: rgba(3, 10, 13, 0.72);
      border: 1px solid rgba(148, 197, 215, 0.16);
      border-radius: 10px;
      padding: 0.38rem 0.42rem 0.3rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      min-width: 0;
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.5);
    }
    .tgn-tele-lbl {
      font-size: 0.53rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .tgn-tele-val {
      font-size: 0.72rem;
      font-weight: 900;
      color: #7dd3fc;
      margin: 1px 0 2px;
      white-space: nowrap;
    }
    .tgn-tele-val.lime { color: #a3ff6e; }
    .tgn-tele-val.gold { color: #fde047; }
    .tgn-tele-svg { width: 100%; height: 24px; display: block; }

    /* =====================================================================
       4. DOLNA SEKCA WYCENY & TRADE-IN (NA WZÓR WIZUALIZACJI HUD)
       ===================================================================== */
    .tgn-bag-footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 0.9rem;
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: 1rem;
      align-items: end;
    }
    .tgn-voucher-hud {
      background: rgba(4, 13, 15, 0.74);
      border: 1px solid rgba(250, 204, 21, 0.26);
      border-left: 3px solid #facc15;
      border-radius: 13px;
      padding: 0.72rem 0.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      position: relative;
    }
    .tgn-voucher-hud::after {
      content: "";
      position: absolute;
      right: -1rem;
      top: 50%;
      width: 1rem;
      height: 1px;
      background: linear-gradient(90deg, rgba(250, 204, 21, 0.65), rgba(126, 242, 73, 0.65));
    }
    .tgn-voucher-lbl {
      font-size: 0.62rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: #fde047;
    }
    .tgn-voucher-val {
      font-size: 1.08rem;
      font-weight: 900;
      color: #ffffff;
    }
    .tgn-voucher-sub {
      font-size: 0.64rem;
      color: #94a3b8;
      line-height: 1.35;
    }
    .tgn-c2c-foot-btn {
      margin-top: 0.15rem;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.38);
      color: #7dd3fc;
      border-radius: 8px;
      padding: 0.42rem 0.7rem;
      font-size: 0.69rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: 0.18s;
    }
    .tgn-c2c-foot-btn:hover { background: #38bdf8; color: #041e2b; }

    .tgn-bag-cta-col {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .tgn-bag-total-line {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.5rem;
      margin-bottom: 0.15rem;
    }
    .tgn-bag-total-line span {
      font-size: 0.67rem;
      font-weight: 800;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      color: #94a3b8;
    }
    .tgn-bag-total-line strong {
      font-size: 1.45rem;
      font-weight: 900;
      color: #ffffff;
      text-shadow: 0 0 18px rgba(126, 242, 73, 0.35);
      letter-spacing: -0.3px;
    }

    .tgn-hud-cta-gold {
      width: 100%;
      background: linear-gradient(180deg, rgba(114, 86, 16, 0.52), rgba(42, 30, 6, 0.85));
      border: 1.5px solid rgba(250, 204, 21, 0.78);
      color: #fef08a;
      border-radius: 12px;
      padding: 0.62rem 0.9rem;
      font-size: 0.76rem;
      font-weight: 900;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55), 0 0 16px rgba(250, 204, 21, 0.16), inset 0 1px 1px rgba(255, 255, 255, 0.25);
      transition: 0.18s;
    }
    .tgn-hud-cta-gold:hover {
      background: linear-gradient(180deg, #fde047, #eab308);
      color: #051b0c;
      transform: translateY(-1px);
    }

    .tgn-hud-cta-lime {
      width: 100%;
      background: linear-gradient(180deg, rgba(24, 78, 36, 0.62), rgba(8, 32, 16, 0.9));
      border: 1.5px solid rgba(126, 242, 73, 0.78);
      color: #a3ff6e;
      border-radius: 12px;
      padding: 0.62rem 0.9rem;
      font-size: 0.76rem;
      font-weight: 900;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55), 0 0 16px rgba(126, 242, 73, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.25);
      transition: 0.18s;
    }
    .tgn-hud-cta-lime:hover {
      background: linear-gradient(180deg, #a3ff6e, #4ade42);
      color: #041d0a;
      transform: translateY(-1px);
    }

    /* 5. ROZWIJANY KREATOR DODAWANIA KIJA & MODAL EDYCJI PROFILU */
    .tgn-add-club-drawer {
      background: rgba(4, 14, 15, 0.88);
      border: 1px solid rgba(126, 242, 73, 0.42);
      border-radius: 15px;
      padding: 0.9rem 1rem;
      margin-bottom: 0.95rem;
      display: none;
      box-shadow: 0 16px 34px rgba(0, 0, 0, 0.65);
    }
    .tgn-add-club-grid {
      display: grid;
      grid-template-columns: 90px repeat(2, minmax(0, 1fr));
      gap: 0.65rem;
      align-items: start;
    }
    .tgn-add-preview {
      width: 90px;
      height: 90px;
      border-radius: 12px;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border: 1.5px solid rgba(126, 242, 73, 0.5);
    }
    .tgn-add-preview img { width: 100%; height: 100%; object-fit: contain; padding: 6px; }
    .tgn-hud-field label {
      display: block;
      font-size: 0.6rem;
      font-weight: 800;
      text-transform: uppercase;
      color: #94a3b8;
      margin-bottom: 3px;
    }
    .tgn-hud-field input,
    .tgn-hud-field select {
      width: 100%;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 8px;
      padding: 0.44rem 0.6rem;
      color: #fff;
      font-size: 0.75rem;
      outline: none;
      box-sizing: border-box;
    }
    .tgn-hud-field input:focus,
    .tgn-hud-field select:focus { border-color: #7ef249; }
    .tgn-hud-field select option { background: #071414; color: #fff; }

    #tgnEditProfileOverlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0.85rem;
    }
    .tgn-edit-prof-modal {
      width: 100%;
      max-width: 460px;
      background: linear-gradient(165deg, #102a24, #061012);
      border: 1.5px solid #7ef249;
      border-radius: 18px;
      padding: 1.15rem 1.25rem;
      box-shadow: 0 28px 65px rgba(0, 0, 0, 0.94);
    }

    /* =====================================================================
       6. RESPONSYWNOŚĆ — COMPACT DESKTOP (861–1160px) & MOBILE (<=860px)
       ===================================================================== */
    @media (max-width: 1180px) and (min-width: 861px) {
      #appContainer:has(.tgn-hud-stage) { padding: 0.55rem 0.75rem 2.5rem !important; }
      .tgn-hud-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.32fr); gap: 0.9rem; }
      .tgn-hud-panel { padding: 0.95rem 1rem; border-radius: 18px; }
      .tgn-prof-body { grid-template-columns: 128px minmax(0, 1fr); gap: 0.75rem; }
      .tgn-prof-avatar-card { min-height: 225px; }
      .tgn-club-hud-row { grid-template-columns: 64px minmax(0, 1fr) minmax(0, 1.25fr); gap: 0.6rem; padding: 0.6rem; }
      .tgn-club-pod { width: 64px; height: 64px; }
      .tgn-club-name { font-size: 0.74rem; }
      .tgn-tele-val { font-size: 0.66rem; }
      .tgn-bag-total-line strong { font-size: 1.2rem; }
    }

    @media (max-width: 860px) {
      #appContainer:has(.tgn-hud-stage) { padding: 0.55rem 0.65rem 4.2rem !important; }
      .tgn-hud-stage { padding: 0.2rem 0 2rem; perspective: none; }
      .tgn-hud-grid { grid-template-columns: 1fr; gap: 0.95rem; }
      .tgn-hud-floor-arc { display: none; }
      .tgn-hud-panel { padding: 0.95rem 0.9rem; border-radius: 17px; }
      .tgn-hud-title { font-size: 0.88rem; }

      .tgn-prof-body { grid-template-columns: 118px minmax(0, 1fr); gap: 0.7rem; }
      .tgn-prof-avatar-card { min-height: 215px; border-radius: 13px; }
      .tgn-prof-stat-row { padding: 0.42rem 0.6rem; }
      .tgn-prof-stat-lbl { font-size: 0.65rem; }
      .tgn-prof-stat-val { font-size: 0.72rem; }
      .tgn-gapping-card { flex-direction: column; align-items: stretch; gap: 0.6rem; }
      .tgn-gapping-btn { width: 100%; text-align: center; }

      .tgn-club-hud-row {
        grid-template-columns: 68px minmax(0, 1fr);
        gap: 0.65rem;
        padding: 0.65rem;
      }
      .tgn-club-pod { width: 68px; height: 68px; }
      .tgn-club-right { grid-column: 1 / -1; }
      .tgn-club-actions-bar { justify-content: space-between; }

      .tgn-bag-footer { grid-template-columns: 1fr; gap: 0.75rem; }
      .tgn-voucher-hud::after { display: none; }
      .tgn-add-club-grid { grid-template-columns: 1fr; }
      .tgn-add-preview { margin: 0 auto; }
    }
  `;
  document.head.appendChild(style);
})();

const _v54Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const _v54Icons = {
  cam: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  edit: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  warn: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>`,
  plus: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  bolt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  trade: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  zoom: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  refresh: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`
};

window.ProfileAndBagComponent = {
  bagStorageKey: 'tgn_user_bag_v33',
  avatarStorageKey: 'tgn_user_avatar_v54',

  defaultBag: [
    {
      id: 101,
      type: 'DRIVER',
      name: 'DRIVER: TAYLORMADE Qi10',
      loft: '10.5°, Shaft: VENTUS Blue 6S',
      val: '1 800 PLN',
      cpoOffer: '1 420 PLN',
      speed: '145 mph',
      smash: '1.48',
      attack: '+3.2°',
      cond: '9/10',
      imgUrl: ''
    },
    {
      id: 102,
      type: 'IRON',
      name: 'IRON: MIZUNO JPX 923 HOT METAL',
      loft: '7-Iron (5-PW), Steel Shaft DG 105 S',
      val: '3 400 PLN',
      cpoOffer: '2 650 PLN',
      speed: '118 mph',
      smash: '1.39',
      spin: '6500 RPM',
      attack: '-4.1°',
      cond: '9.5/10',
      imgUrl: ''
    },
    {
      id: 103,
      type: 'PUTTER',
      name: 'PUTTER: ODYSSEY AI-ONE #7',
      loft: '34", Grip: SUPERSTROKE Tour 2.0',
      val: '1 200 PLN',
      cpoOffer: '920 PLN',
      speed: '32.1 / r',
      smash: '88%',
      attack: '+1.0°',
      cond: '10/10',
      imgUrl: ''
    }
  ],

  initSavedBag: function() {
    if (!window.AppData) window.AppData = {};
    try {
      const saved = localStorage.getItem(this.bagStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          window.AppData.bag = parsed;
          return;
        }
      }
    } catch (e) {}
    if (!Array.isArray(window.AppData.bag) || window.AppData.bag.length === 0) {
      window.AppData.bag = this.defaultBag.map(c => ({ ...c }));
      this.saveBag();
    }
  },

  saveBag: function() {
    try {
      localStorage.setItem(this.bagStorageKey, JSON.stringify(window.AppData.bag || []));
    } catch (e) {}
  },

  getAvatarUrl: function() {
    try {
      const saved = localStorage.getItem(this.avatarStorageKey);
      if (saved) return saved;
    } catch (e) {}
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=85';
  },

  handleAvatarUpload: function(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 440;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        try { localStorage.setItem(this.avatarStorageKey, compressed); } catch (err) {}
        if (window.app) {
          window.app.switchTab('profile');
          window.app.showToast('Zaktualizowano zdjęcie profilowe!');
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  removeClub: function(clubId) {
    this.initSavedBag();
    window.AppData.bag = (window.AppData.bag || []).filter(c => Number(c.id) !== Number(clubId));
    this.saveBag();
    if (window.app) {
      window.app.switchTab('profile');
      window.app.showToast('Usunięto kij z Twojej torby.');
    }
  },

  addClubFromHud: function() {
    this.initSavedBag();
    const type = document.getElementById('hudClubType')?.value || 'DRIVER';
    const rawName = document.getElementById('hudClubName')?.value.trim();
    const spec = document.getElementById('hudClubSpec')?.value.trim() || 'Specyfikacja Custom Fit';
    const rawVal = document.getElementById('hudClubVal')?.value.trim() || '1600';
    const cond = document.getElementById('hudClubCond')?.value || '9.5/10';
    const customImg = document.getElementById('hudClubImg')?.value.trim() || '';

    if (!rawName) {
      if (window.app) window.app.showToast('Wpisz nazwę modelu kija!');
      return;
    }

    const numVal = parseInt(String(rawVal).replace(/\D/g, ''), 10) || 1600;
    const formattedVal = numVal.toLocaleString('pl-PL').replace(/,/g, ' ') + ' PLN';
    const cpoEst = Math.round(numVal * 0.76).toLocaleString('pl-PL').replace(/,/g, ' ') + ' PLN';
    const prefix = rawName.includes(':') ? '' : `${type}: `;
    const finalName = (prefix + rawName).toUpperCase();
    const finalImg = customImg || (typeof ClubImageEngine !== 'undefined' && ClubImageEngine.buildDirectSearchPhotoUrl
      ? ClubImageEngine.buildDirectSearchPhotoUrl(rawName, ClubImageEngine.searchVariantIndex || 0) : '');

    const defaultsByType = {
      DRIVER: { speed: '142 mph', smash: '1.46', attack: '+2.8°' },
      WOOD:   { speed: '134 mph', smash: '1.43', attack: '-0.8°' },
      IRON:   { speed: '116 mph', smash: '1.38', spin: '6300 RPM', attack: '-4.0°' },
      WEDGE:  { speed: '94 mph',  smash: '1.26', spin: '8900 RPM', attack: '-5.2°' },
      PUTTER: { speed: '31.8 / r', smash: '90%', attack: '+1.2°' }
    };
    const tele = defaultsByType[type] || defaultsByType.DRIVER;

    window.AppData.bag.unshift({
      id: Date.now(),
      type,
      name: finalName,
      loft: spec,
      val: formattedVal,
      cpoOffer: cpoEst,
      cond,
      imgUrl: finalImg,
      ...tele
    });

    this.saveBag();
    if (window.app) {
      window.app.switchTab('profile');
      window.app.showToast('Dodano do Cyfrowej Torby: ' + rawName);
    }
  },

  publishBagToC2C: function(clubId) {
    if (window.HomeFeaturedC2C) {
      if (clubId) {
        window.HomeFeaturedC2C.promoteFromBag(clubId);
      } else {
        window.HomeFeaturedC2C.openModal('BAG');
      }
    } else if (window.app) {
      window.app.switchTab('marketplace');
    }
  },

  openEditProfileModal: function() {
    let ov = document.getElementById('tgnEditProfileOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tgnEditProfileOverlay';
      ov.onclick = () => { ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : window.DefaultUser;

    ov.innerHTML = `
      <div class="tgn-edit-prof-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
          <strong style="color:#a3ff6e; font-size:0.9rem;">Edytuj Profil Gracza</strong>
          <button type="button" style="background:rgba(255,255,255,0.1); border:none; color:#fff; width:28px; height:28px; border-radius:50%; cursor:pointer;" onclick="document.getElementById('tgnEditProfileOverlay').style.display='none'">✕</button>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem; margin-bottom:0.85rem;">
          <div class="tgn-hud-field" style="grid-column:span 2;">
            <label>Imię i Nazwisko</label>
            <input type="text" id="editProfName" value="${_v54Esc(u.name)}">
          </div>
          <div class="tgn-hud-field">
            <label>Handicap Index (HCP)</label>
            <input type="number" step="0.1" id="editProfHcp" value="${_v54Esc(u.hcp)}">
          </div>
          <div class="tgn-hud-field">
            <label>Poziom</label>
            <select id="editProfLevel">
              <option value="Początkujący" ${u.level === 'Początkujący' ? 'selected' : ''}>Początkujący</option>
              <option value="Średniozaawansowany" ${u.level === 'Średniozaawansowany' ? 'selected' : ''}>Średniozaawansowany</option>
              <option value="Zaawansowany" ${u.level === 'Zaawansowany' ? 'selected' : ''}>Zaawansowany</option>
              <option value="Single HCP / Pro" ${u.level === 'Single HCP / Pro' ? 'selected' : ''}>Single HCP / Pro</option>
            </select>
          </div>
          <div class="tgn-hud-field">
            <label>Lokalizacja</label>
            <input type="text" id="editProfCity" value="${_v54Esc(u.city)}">
          </div>
          <div class="tgn-hud-field">
            <label>Prędkość Swingu</label>
            <input type="text" id="editProfSwing" value="${_v54Esc(u.swingSpeed || '96 mph')}">
          </div>
          <div class="tgn-hud-field" style="grid-column:span 2;">
            <label>Ostatnia Runda</label>
            <input type="text" id="editProfRound" value="${_v54Esc(u.lastRound || '82 (Modry Las)')}">
          </div>
        </div>
        <button type="button" class="tgn-hud-btn-lime" style="width:100%; justify-content:center; padding:0.62rem;" onclick="ProfileAndBagComponent.saveProfileEdits()">
          Zapisz profil gracza
        </button>
      </div>
    `;
    ov.style.display = 'flex';
  },

  saveProfileEdits: function() {
    const u = window.AppData.user || { ...window.DefaultUser };
    u.name = document.getElementById('editProfName')?.value.trim() || u.name;
    u.hcp = parseFloat(document.getElementById('editProfHcp')?.value) || u.hcp;
    u.level = document.getElementById('editProfLevel')?.value || u.level;
    u.city = document.getElementById('editProfCity')?.value.trim() || u.city;
    u.swingSpeed = document.getElementById('editProfSwing')?.value.trim() || u.swingSpeed;
    u.lastRound = document.getElementById('editProfRound')?.value.trim() || u.lastRound;

    window.AppData.user = u;
    try { localStorage.setItem('tgn_user', JSON.stringify(u)); } catch (e) {}
    const ov = document.getElementById('tgnEditProfileOverlay');
    if (ov) ov.style.display = 'none';
    if (window.auth) window.auth.updateHeaderBar();
    if (window.app) {
      window.app.switchTab('profile');
      window.app.showToast('Zapisano zmiany w profilu gracza!');
    }
  },

  parseCondPercent: function(condStr) {
    const s = String(condStr || '9/10').toLowerCase();
    if (s.includes('mint') || s.includes('nowy') || s.includes('10/10')) return 98;
    const m = s.match(/(\d+(?:\.\d+)?)\s*\/\s*10/);
    if (m) return Math.min(100, Math.max(25, Math.round(parseFloat(m[1]) * 10)));
    return 90;
  },

  detectClubType: function(club) {
    if (club.type) return club.type.toUpperCase();
    const n = String(club.name || '').toUpperCase();
    if (n.includes('PUTTER')) return 'PUTTER';
    if (n.includes('IRON') || n.includes('JPX') || n.includes('T200') || n.includes('P790')) return 'IRON';
    if (n.includes('WEDGE') || n.includes('VOKEY') || n.includes('SM10')) return 'WEDGE';
    return 'DRIVER';
  },

  buildTelemetryHTML: function(club, clubType) {
    const speed = _v54Esc(club.speed || (clubType === 'IRON' ? '118 mph' : clubType === 'PUTTER' ? '32.1 / r' : '145 mph'));
    const smash = _v54Esc(club.smash || (clubType === 'PUTTER' ? '88%' : '1.44'));
    const attack = _v54Esc(club.attack || '+2.5°');
    const spin = _v54Esc(club.spin || (clubType === 'WEDGE' ? '8900 RPM' : '6500 RPM'));

    const sparkBlue = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 26" preserveAspectRatio="none">
        <defs><linearGradient id="tgB_${club.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>
        <path d="M2,22 Q18,16 34,11 T64,9 T88,6 L88,25 L2,25 Z" fill="url(#tgB_${club.id})"/>
        <path d="M2,22 Q18,16 34,11 T64,9 T88,6" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="88" cy="6" r="2.2" fill="#a3ff6e"/>
      </svg>`;

    const sparkLime = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 26" preserveAspectRatio="none">
        <defs><linearGradient id="tgL_${club.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7ef249" stop-opacity="0.4"/><stop offset="100%" stop-color="#7ef249" stop-opacity="0"/></linearGradient></defs>
        <path d="M2,21 L24,18 L48,14 L70,11 L88,8 L88,25 L2,25 Z" fill="url(#tgL_${club.id})"/>
        <path d="M2,21 L24,18 L48,14 L70,11 L88,8" fill="none" stroke="#7ef249" stroke-width="2" stroke-linecap="round"/>
      </svg>`;

    const angleSvg = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 26">
        <line x1="12" y1="20" x2="78" y2="20" stroke="rgba(148,163,184,0.35)" stroke-width="1.3" stroke-dasharray="3 2"/>
        <path d="M20,20 Q46,16 74,7" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
        <circle cx="74" cy="7" r="2.2" fill="#fde047"/>
      </svg>`;

    const gaugeSvg = `
      <svg class="tgn-tele-svg" viewBox="0 0 60 28">
        <path d="M12,24 A18,18 0 0,1 48,24" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="4" stroke-linecap="round"/>
        <path d="M12,24 A18,18 0 0,1 43,12" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="24" x2="41" y2="13" stroke="#a3ff6e" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="30" cy="24" r="2.2" fill="#fff"/>
      </svg>`;

    if (clubType === 'IRON' || clubType === 'WEDGE') {
      return `
        <div class="tgn-tele-grid">
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Prędkość piłki</span>
            <strong class="tgn-tele-val">${speed}</strong>
            ${sparkBlue}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Smash Factor</span>
            <strong class="tgn-tele-val lime">${smash}</strong>
            ${sparkLime}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Spin</span>
            <strong class="tgn-tele-val">${spin}</strong>
            ${gaugeSvg}
          </div>
        </div>
      `;
    }

    if (clubType === 'PUTTER') {
      return `
        <div class="tgn-tele-grid">
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Śr. puttów</span>
            <strong class="tgn-tele-val lime">${speed}</strong>
            ${sparkLime}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Trafienia 2m</span>
            <strong class="tgn-tele-val">${smash}</strong>
            ${gaugeSvg}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Kąt startu</span>
            <strong class="tgn-tele-val gold">${attack}</strong>
            ${angleSvg}
          </div>
        </div>
      `;
    }

    return `
      <div class="tgn-tele-grid">
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Prędkość piłki</span>
          <strong class="tgn-tele-val">${speed}</strong>
          ${sparkBlue}
        </div>
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Smash Factor</span>
          <strong class="tgn-tele-val lime">${smash}</strong>
          ${sparkLime}
        </div>
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Kąt natarcia</span>
          <strong class="tgn-tele-val gold">${attack}</strong>
          ${angleSvg}
        </div>
      </div>
    `;
  },

  render: function() {
    this.initSavedBag();
    const u = (window.AppData && window.AppData.user) ? window.AppData.user : window.DefaultUser;
    const bag = window.AppData.bag || [];
    const avatarUrl = this.getAvatarUrl();

    // Dynamiczne podsumowanie wartości torby i Trade-In Voucher
    const totalValNum = bag.reduce((sum, c) => {
      const n = parseInt(String(c.val || '0').replace(/\D/g, ''), 10) || 0;
      return sum + n;
    }, 0);
    const voucherEstNum = Math.round(totalValNum * 0.78);
    const fmtPLN = (v) => v.toLocaleString('pl-PL').replace(/,/g, ' ') + ' PLN';

    const clubsHTML = bag.length === 0
      ? `<div style="padding:1.6rem; text-align:center; border:1px dashed rgba(148,197,215,0.28); border-radius:14px; color:#94a3b8; font-size:0.78rem;">
           Twoja cyfrowa torba jest pusta. Kliknij <strong>+ Dodaj sprzęt</strong> u góry, aby dodać swoje kije i wyliczyć ich wartość.
         </div>`
      : bag.map(club => {
          const clubType = this.detectClubType(club);
          const condPct = this.parseCondPercent(club.cond);
          const imgId = `hudClubImg_${club.id}`;
          const imgUrl = (typeof ClubImageEngine !== 'undefined' && ClubImageEngine.getClubVisualUrl)
            ? ClubImageEngine.getClubVisualUrl(club.name, club.imgUrl)
            : (club.imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=400&q=80');
          const fallbackUrl = (typeof ClubImageEngine !== 'undefined' && ClubImageEngine.getFallbackPhoto)
            ? ClubImageEngine.getFallbackPhoto(club.name)
            : 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=400&q=80';
          const safeNameJs = String(club.name || '').replace(/['"\\]/g, '');
          const safeMetaJs = `${String(club.loft || '').replace(/['"\\]/g, '')} • Stan: ${String(club.cond || '9/10').replace(/['"\\]/g, '')} • Wartość: ${String(club.val || '').replace(/['"\\]/g, '')}`;

          return `
            <div class="tgn-club-hud-row">
              <!-- Kapsuła zdjęcia 3D -->
              <div class="tgn-club-pod" onclick="window.app && window.app.openPhotoZoom('${safeNameJs}', document.getElementById('${imgId}').src, '${safeMetaJs}')">
                <img id="${imgId}" src="${_v54Esc(imgUrl)}" alt="${_v54Esc(club.name)}" onerror="this.onerror=null; this.src='${_v54Esc(fallbackUrl)}';">
                <div class="tgn-club-pod-tools" onclick="event.stopPropagation()">
                  <button type="button" class="tgn-club-pod-mini" title="Inne zdjęcie" onclick="window.app && window.app.nextWebSearchPhoto('${imgId}', '${safeNameJs}')">${_v54Icons.refresh}</button>
                  <button type="button" class="tgn-club-pod-mini" title="Powiększ HD" onclick="window.app && window.app.openPhotoZoom('${safeNameJs}', document.getElementById('${imgId}').src, '${safeMetaJs}')">${_v54Icons.zoom}</button>
                </div>
              </div>

              <!-- Dane kija, wartość i pasek stanu -->
              <div class="tgn-club-info">
                <h4 class="tgn-club-name">${_v54Esc(club.name)}</h4>
                <div class="tgn-club-spec">${_v54Esc(club.loft)}</div>
                <div class="tgn-club-val-grid">
                  <div class="tgn-club-val-row">
                    <span>Wartość:</span>
                    <strong class="price">${_v54Esc(club.val)}</strong>
                  </div>
                  <div class="tgn-club-val-row">
                    <span>Stan (Condition):</span>
                    <strong class="cond">${_v54Esc(club.cond || '9/10')}</strong>
                  </div>
                  <div class="tgn-cond-bar">
                    <div class="tgn-cond-fill" style="width:${condPct}%;"></div>
                  </div>
                </div>
              </div>

              <!-- Telemetria SVG + akcje -->
              <div class="tgn-club-right">
                <div class="tgn-club-actions-bar">
                  <button type="button" class="tgn-club-act-btn c2c" title="Wyróżnij na Giełdzie C2C" onclick="ProfileAndBagComponent.publishBagToC2C(${Number(club.id)})">C2C</button>
                  <button type="button" class="tgn-club-act-btn cpo" title="Wyceń w Skupie CPO" onclick="window.app && window.app.switchTab('cpo')">${_v54Icons.bolt} CPO</button>
                  <button type="button" class="tgn-club-act-btn del" title="Usuń z torby" onclick="ProfileAndBagComponent.removeClub(${Number(club.id)})">✕</button>
                </div>
                ${this.buildTelemetryHTML(club, clubType)}
              </div>
            </div>
          `;
        }).join('');

    const defaultPreviewImg = (typeof ClubImageEngine !== 'undefined' && ClubImageEngine.buildDirectSearchPhotoUrl)
      ? ClubImageEngine.buildDirectSearchPhotoUrl('Ping G430 Max Driver', 0)
      : 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=300&q=80';

    return `
      <div class="tgn-hud-stage">
        <div class="tgn-hud-grid">

          <!-- =========================================================
               LEWY PANEL 3D: PROFIL GRACZA
               ========================================================= -->
          <section class="tgn-hud-panel hud-left">
            <div>
              <div class="tgn-hud-head">
                <h2 class="tgn-hud-title">PROFIL GRACZA: <span class="accent">${_v54Esc(u.name || 'MAREK KOWALSKI')}</span></h2>
                <div class="tgn-hud-head-actions">
                  <button type="button" class="tgn-hud-btn-ghost" onclick="ProfileAndBagComponent.openEditProfileModal()">
                    ${_v54Icons.edit} Edytuj
                  </button>
                  <span class="tgn-pl-flag" title="Polska"><i></i><i></i></span>
                </div>
              </div>

              <div class="tgn-prof-body">
                <!-- Portret gracza + upload zdjęcia -->
                <div class="tgn-prof-avatar-card">
                  <img src="${_v54Esc(avatarUrl)}" alt="${_v54Esc(u.name)}">
                  <div class="tgn-prof-avatar-grad"></div>
                  <label class="tgn-prof-cam-btn" title="Zmień zdjęcie profilowe">
                    ${_v54Icons.cam}
                    <input type="file" accept="image/*" style="display:none;" onchange="ProfileAndBagComponent.handleAvatarUpload(event)">
                  </label>
                  <div class="tgn-prof-avatar-foot">
                    <span class="tgn-prof-hcp-pill">HCP ${_v54Esc(u.hcp || 12.4)}</span>
                    <span class="tgn-prof-tgn-tag">TGN</span>
                  </div>
                </div>

                <!-- Parametry gracza + Wykres prędkości swingu -->
                <div class="tgn-prof-stats-col">
                  <div class="tgn-prof-stat-row">
                    <span class="tgn-prof-stat-lbl">Handicap Index</span>
                    <strong class="tgn-prof-stat-val lime">${_v54Esc(u.hcp || 12.4)}</strong>
                  </div>
                  <div class="tgn-prof-stat-row">
                    <span class="tgn-prof-stat-lbl">Poziom</span>
                    <strong class="tgn-prof-stat-val">${_v54Esc(u.level || 'Średniozaawansowany')}</strong>
                  </div>
                  <div class="tgn-prof-stat-row">
                    <span class="tgn-prof-stat-lbl">Lokalizacja</span>
                    <strong class="tgn-prof-stat-val">${_v54Esc(u.city || 'Warszawa')}</strong>
                  </div>
                  <div class="tgn-prof-stat-row">
                    <span class="tgn-prof-stat-lbl">Ostatnia Runda</span>
                    <strong class="tgn-prof-stat-val">${_v54Esc(u.lastRound || '82 (Modry Las)')}</strong>
                  </div>

                  <div class="tgn-swing-box">
                    <div class="tgn-swing-head">
                      <span>Średnia Prędkość Swingu</span>
                      <strong>${_v54Esc(u.swingSpeed || '96 mph')}</strong>
                    </div>
                    <svg class="tgn-swing-svg" viewBox="0 0 280 68" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="tgnSwingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.42"/>
                          <stop offset="65%" stop-color="#7ef249" stop-opacity="0.14"/>
                          <stop offset="100%" stop-color="#7ef249" stop-opacity="0"/>
                        </linearGradient>
                        <linearGradient id="tgnSwingLineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#38bdf8"/>
                          <stop offset="60%" stop-color="#7ef249"/>
                          <stop offset="100%" stop-color="#38bdf8"/>
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="16" x2="280" y2="16" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                      <line x1="0" y1="36" x2="280" y2="36" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                      <line x1="0" y1="56" x2="280" y2="56" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                      <path d="M4,54 L48,46 L94,38 L142,42 L188,20 L234,26 L276,14 L276,66 L4,66 Z" fill="url(#tgnSwingAreaGrad)"/>
                      <path d="M4,54 L48,46 L94,38 L142,42 L188,20 L234,26 L276,14" fill="none" stroke="url(#tgnSwingLineGrad)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                      <circle cx="94" cy="38" r="3" fill="#38bdf8"/>
                      <circle cx="188" cy="20" r="3.6" fill="#a3ff6e" stroke="#061414" stroke-width="1.5"/>
                      <circle cx="276" cy="14" r="3.2" fill="#38bdf8"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <!-- Gapping AI Alert -->
            <div class="tgn-gapping-card">
              <div class="tgn-gapping-left">
                <div class="tgn-gapping-kicker">
                  ${_v54Icons.warn}
                  <span>Gapping AI: Sprawdź Gap Wedge (52°)</span>
                </div>
                <p class="tgn-gapping-desc">
                  Wykryto lukę dystansową 15 m między PW a SW. Zobacz kalkulację upgrade'u i dopłaty Trade-In 2026/27.
                </p>
              </div>
              <button type="button" class="tgn-gapping-btn" onclick="window.app && window.app.openAiModal()">
                Analizuj
              </button>
            </div>
          </section>

          <!-- =========================================================
               PRAWY PANEL 3D: MOJA TORBA — CYFROWA KOPIA
               ========================================================= -->
          <section class="tgn-hud-panel hud-right">
            <div>
              <div class="tgn-hud-head">
                <h2 class="tgn-hud-title">MOJA TORBA: <span class="accent">CYFROWA KOPIA (${bag.length}/14 KIJÓW)</span></h2>
                <button type="button" class="tgn-hud-btn-lime" onclick="window.app && window.app.toggleAddClubLive()">
                  ${_v54Icons.plus} Dodaj sprzęt
                </button>
              </div>

              <!-- Rozwijany kreator dodawania kija -->
              <div id="addClubLiveBox" class="tgn-add-club-drawer">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                  <strong style="font-size:0.78rem; color:#a3ff6e;">Dodaj posiadany kij do Cyfrowej Torby</strong>
                  <button type="button" style="background:none; border:none; color:#94a3b8; cursor:pointer; font-size:0.85rem;" onclick="window.app && window.app.toggleAddClubLive()">✕</button>
                </div>
                <div class="tgn-add-club-grid">
                  <div>
                    <div class="tgn-add-preview">
                      <img id="livePreviewClubImg" src="${_v54Esc(defaultPreviewImg)}" alt="Podgląd">
                    </div>
                    <button type="button" class="tgn-hud-btn-ghost" style="width:100%; justify-content:center; margin-top:4px; padding:0.2rem;" onclick="window.app && window.app.updateLiveClubPreview(document.getElementById('hudClubName').value, true)">
                      Inne foto
                    </button>
                  </div>

                  <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    <div class="tgn-hud-field">
                      <label>Typ kija</label>
                      <select id="hudClubType">
                        <option value="DRIVER">Driver</option>
                        <option value="WOOD">Fairway Wood / Hybryda</option>
                        <option value="IRON">Zestaw Ironów</option>
                        <option value="WEDGE">Wedge</option>
                        <option value="PUTTER">Putter</option>
                      </select>
                    </div>
                    <div class="tgn-hud-field">
                      <label>Model *</label>
                      <input type="text" id="hudClubName" placeholder="np. Titleist TSR3" oninput="window.app && window.app.updateLiveClubPreview(this.value)">
                    </div>
                    <div class="tgn-hud-field">
                      <label>Specyfikacja / Shaft</label>
                      <input type="text" id="hudClubSpec" placeholder="np. 10°, Tensei 1K Stiff">
                    </div>
                  </div>

                  <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    <div class="tgn-hud-field">
                      <label>Szacowana wartość (PLN)</label>
                      <input type="number" id="hudClubVal" placeholder="np. 1650">
                    </div>
                    <div class="tgn-hud-field">
                      <label>Stan (Condition)</label>
                      <select id="hudClubCond">
                        <option value="10/10 (Mint)">10/10 (Mint)</option>
                        <option value="9.5/10" selected>9.5/10</option>
                        <option value="9/10">9/10</option>
                        <option value="8/10">8/10</option>
                      </select>
                    </div>
                    <div class="tgn-hud-field">
                      <label>URL zdjęcia (opcjonalnie)</label>
                      <input type="text" id="hudClubImg" placeholder="https://...">
                    </div>
                  </div>
                </div>
                <button type="button" class="tgn-hud-btn-lime" style="width:100%; justify-content:center; margin-top:0.75rem; padding:0.54rem;" onclick="ProfileAndBagComponent.addClubFromHud()">
                  Dodaj kij do Torby 3D
                </button>
              </div>

              <!-- Lista kijów z telemetrią -->
              <div class="tgn-bag-list">
                ${clubsHTML}
              </div>
            </div>

            <!-- Dolny pasek: Trade-In Voucher + Całkowita Wartość + Akcje -->
            <div class="tgn-bag-footer">
              <div class="tgn-voucher-hud">
                <span class="tgn-voucher-lbl">Trade-In Voucher Value</span>
                <strong class="tgn-voucher-val">~ ${fmtPLN(voucherEstNum)}</strong>
                <span class="tgn-voucher-sub">Szacowany rabat przy wymianie zestawu na nowe modele 2026/27 w TGN Pro Shop.</span>
                <button type="button" class="tgn-c2c-foot-btn" onclick="ProfileAndBagComponent.publishBagToC2C()">
                  ${_v54Icons.trade} Wystaw kij na Giełdzie C2C
                </button>
              </div>

              <div class="tgn-bag-cta-col">
                <div class="tgn-bag-total-line">
                  <span>Całkowita wartość torby</span>
                  <strong>${fmtPLN(totalValNum)}</strong>
                </div>
                <button type="button" class="tgn-hud-cta-gold" onclick="window.app && window.app.switchTab('sklep')">
                  ${_v54Icons.trade} Zamień na nowe (model 2026/27)
                </button>
                <button type="button" class="tgn-hud-cta-lime" onclick="window.app && window.app.switchTab('cpo')">
                  ${_v54Icons.bolt} Sprzedaj do TGN CPO
                </button>
              </div>
            </div>
          </section>

        </div>

        <!-- Świetlny łuk podłogi symulatora 3D (PC) -->
        <div class="tgn-hud-floor-arc" aria-hidden="true"></div>
      </div>
    `;
  }
};

var ProfileAndBagComponent = window.ProfileAndBagComponent;
