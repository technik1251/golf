/* =========================================================================
   MODUŁ PROFILU GRACZA & TORBY 3D TGN v55.0 — REFINED SPATIAL GLASS HUD
   - Wyeliminowana pusta przestrzeń w lewym panelu (szeroki wykres swingu +
     4 kafelki Statystyk Sezonu nad kartą Gapping AI)
   - Jednoliniowe nagłówki obu paneli, czytelne etykiety telemetrii bez ucinania
   - Poprawne formatowanie kwot (6 400 PLN) i sanityzacja starych danych puttera
   - Szklane, półprzezroczyste panele 3D w lekkiej perspektywie nad łukiem HUD
   ========================================================================= */

(function injectProfile3DHudV55Styles() {
  ['tgnProfileV33Styles', 'tgnProfileHudV54Styles', 'tgnProfileHudV55Styles'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnProfileHudV55Styles';
  style.textContent = `
    #appContainer:has(.tgn-hud-stage) {
      grid-template-columns: 1fr !important;
      max-width: 1520px !important;
      width: 100% !important;
      padding: 0.7rem 1.15rem 3.5rem !important;
      margin: 0 auto !important;
    }

    .tgn-hud-stage {
      grid-column: 1 / -1;
      max-width: 1460px;
      width: 100%;
      margin: 0 auto;
      position: relative;
      padding: 0.45rem 0.2rem 3.8rem;
      box-sizing: border-box;
      perspective: 2200px;
    }

    /* Świetlny łuk podłogi symulatora HUD */
    .tgn-hud-floor-arc {
      position: relative;
      height: 30px;
      margin: 0.75rem auto 0;
      width: 86%;
      border-top: 1.5px solid rgba(126, 242, 73, 0.34);
      border-radius: 50% 50% 0 0 / 100% 100% 0 0;
      background: radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.16) 0%, rgba(126, 242, 73, 0.08) 44%, transparent 76%);
      pointer-events: none;
    }
    .tgn-hud-floor-arc::after {
      content: "";
      position: absolute;
      left: 20%;
      right: 20%;
      top: -1.5px;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(163, 255, 110, 0.9), rgba(56, 189, 248, 0.9), transparent);
      filter: blur(0.4px);
    }

    /* Siatka 2 paneli HUD */
    .tgn-hud-grid {
      display: grid;
      grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.38fr);
      gap: 1.25rem;
      align-items: stretch;
      transform-style: preserve-3d;
    }

    /* Szklany Panel 3D (bardziej przejrzyste, eleganckie szkło HUD) */
    .tgn-hud-panel {
      position: relative;
      background:
        radial-gradient(ellipse at 10% 0%, rgba(56, 189, 248, 0.13), transparent 46%),
        radial-gradient(ellipse at 90% 100%, rgba(126, 242, 73, 0.11), transparent 50%),
        linear-gradient(166deg, rgba(15, 33, 30, 0.82) 0%, rgba(7, 17, 18, 0.9) 58%, rgba(5, 12, 14, 0.94) 100%);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(160, 210, 225, 0.24);
      border-top-color: rgba(215, 250, 255, 0.44);
      border-radius: 22px;
      padding: 1.15rem 1.25rem;
      box-shadow:
        0 28px 60px -12px rgba(0, 0, 0, 0.88),
        0 0 30px rgba(56, 189, 248, 0.08),
        0 4px 0 rgba(3, 10, 9, 0.95),
        inset 0 1.5px 1px rgba(255, 255, 255, 0.22);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.85rem;
      min-width: 0;
      box-sizing: border-box;
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s, box-shadow 0.25s;
    }

    @media (min-width: 1080px) {
      .tgn-hud-panel.hud-left { transform: rotateY(3.2deg); transform-origin: right center; }
      .tgn-hud-panel.hud-right { transform: rotateY(-3deg); transform-origin: left center; }
      .tgn-hud-panel.hud-left:hover,
      .tgn-hud-panel.hud-right:hover {
        transform: rotateY(0deg) translateY(-3px);
        border-color: rgba(126, 242, 73, 0.5);
      }
    }

    /* Jednoliniowy nagłówek panelu (zero spadania przycisków w dół) */
    .tgn-hud-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.65rem;
      padding-bottom: 0.72rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      flex-wrap: nowrap;
      min-width: 0;
    }
    .tgn-hud-title-wrap {
      display: flex;
      align-items: baseline;
      gap: 0.45rem;
      min-width: 0;
      overflow: hidden;
    }
    .tgn-hud-title {
      font-size: 0.94rem;
      font-weight: 900;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      color: #f8fafc;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-hud-title .accent { color: #a3ff6e; }
    .tgn-hud-count-pill {
      background: rgba(126, 242, 73, 0.14);
      border: 1px solid rgba(126, 242, 73, 0.38);
      color: #a3ff6e;
      font-size: 0.64rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .tgn-hud-head-actions {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      flex-shrink: 0;
    }
    .tgn-pl-flag {
      width: 26px;
      height: 17px;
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

    .tgn-hud-btn-lime {
      background: linear-gradient(180deg, #a3ff6e 0%, #6ce842 52%, #3bc224 100%);
      color: #041d0a;
      border: 1px solid rgba(217, 255, 194, 0.7);
      border-radius: 999px;
      padding: 0.36rem 0.85rem;
      font-size: 0.7rem;
      font-weight: 900;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 5px 14px rgba(88, 224, 54, 0.34), 0 2px 0 #1f6e13, inset 0 1.5px 1px rgba(255, 255, 255, 0.65);
      transition: transform 0.16s, filter 0.16s;
      white-space: nowrap;
    }
    .tgn-hud-btn-lime:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .tgn-hud-btn-ghost {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(160, 210, 225, 0.3);
      color: #cbd5e1;
      border-radius: 999px;
      padding: 0.28rem 0.68rem;
      font-size: 0.66rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
      transition: 0.16s;
    }
    .tgn-hud-btn-ghost:hover { border-color: #7ef249; color: #a3ff6e; background: rgba(126, 242, 73, 0.1); }

    /* =====================================================================
       LEWY PANEL — PROFIL GRACZA (ZBALANSOWANY OD GÓRY DO DOŁU)
       ===================================================================== */
    .tgn-prof-top {
      display: grid;
      grid-template-columns: 146px minmax(0, 1fr);
      gap: 0.85rem;
      align-items: stretch;
    }

    .tgn-prof-avatar-card {
      position: relative;
      border-radius: 15px;
      overflow: hidden;
      min-height: 186px;
      background: linear-gradient(180deg, rgba(16, 36, 34, 0.9), rgba(6, 15, 16, 0.98));
      border: 1px solid rgba(160, 210, 225, 0.32);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.24);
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
      background: linear-gradient(180deg, rgba(6, 16, 18, 0.05) 0%, rgba(6, 16, 18, 0.12) 55%, rgba(4, 12, 13, 0.9) 100%);
      pointer-events: none;
    }
    .tgn-prof-cam-btn {
      position: absolute;
      top: 7px;
      right: 7px;
      z-index: 3;
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: rgba(5, 16, 18, 0.84);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(126, 242, 73, 0.48);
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
      padding: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .tgn-prof-hcp-pill {
      background: rgba(6, 22, 14, 0.9);
      border: 1px solid rgba(126, 242, 73, 0.55);
      color: #a3ff6e;
      font-size: 0.64rem;
      font-weight: 900;
      padding: 2px 8px;
      border-radius: 999px;
    }
    .tgn-prof-tgn-tag {
      font-size: 0.55rem;
      font-weight: 900;
      letter-spacing: 0.8px;
      color: #e2e8f0;
      background: rgba(56, 189, 248, 0.22);
      border: 1px solid rgba(56, 189, 248, 0.42);
      padding: 2px 5px;
      border-radius: 5px;
    }

    .tgn-prof-stats-col {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.42rem;
      min-width: 0;
    }
    .tgn-prof-stat-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.48rem 0.72rem;
      border-radius: 10px;
      background: linear-gradient(155deg, rgba(255, 255, 255, 0.06), rgba(4, 12, 14, 0.48));
      border: 1px solid rgba(160, 210, 225, 0.16);
      border-top-color: rgba(255, 255, 255, 0.16);
    }
    .tgn-prof-stat-lbl { font-size: 0.69rem; color: #94a3b8; font-weight: 600; white-space: nowrap; }
    .tgn-prof-stat-val { font-size: 0.76rem; font-weight: 800; color: #ffffff; text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-prof-stat-val.lime { color: #a3ff6e; font-size: 0.86rem; }

    /* Pełnoszerokościowy wykres swingu (wypełnia środek lewego panelu) */
    .tgn-swing-box {
      padding: 0.72rem 0.88rem 0.6rem;
      border-radius: 14px;
      background: linear-gradient(160deg, rgba(12, 29, 34, 0.76), rgba(4, 12, 15, 0.88));
      border: 1px solid rgba(56, 189, 248, 0.24);
      box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.48);
    }
    .tgn-swing-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.42rem;
    }
    .tgn-swing-head span { font-size: 0.72rem; font-weight: 700; color: #cbd5e1; }
    .tgn-swing-head strong {
      font-size: 0.9rem;
      font-weight: 900;
      color: #7dd3fc;
      text-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
    }
    .tgn-swing-svg { width: 100%; height: 74px; display: block; overflow: visible; }
    .tgn-swing-axis {
      display: flex;
      justify-content: space-between;
      font-size: 0.56rem;
      color: #64748b;
      font-weight: 700;
      margin-top: 4px;
    }

    /* 4 kafelki Statystyk Sezonu (wypełniają panel bez pustej przestrzeni) */
    .tgn-season-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.48rem;
    }
    .tgn-season-tile {
      background: linear-gradient(160deg, rgba(255, 255, 255, 0.055), rgba(4, 12, 14, 0.58));
      border: 1px solid rgba(160, 210, 225, 0.16);
      border-radius: 11px;
      padding: 0.52rem 0.4rem;
      text-align: center;
    }
    .tgn-season-tile span {
      display: block;
      font-size: 0.56rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      color: #94a3b8;
      margin-bottom: 2px;
    }
    .tgn-season-tile strong {
      font-size: 0.84rem;
      font-weight: 900;
      color: #f8fafc;
    }
    .tgn-season-tile strong.lime { color: #a3ff6e; }
    .tgn-season-tile strong.blue { color: #7dd3fc; }

    /* Karta Gapping AI */
    .tgn-gapping-card {
      background:
        radial-gradient(circle at 0% 50%, rgba(250, 204, 21, 0.15), transparent 55%),
        linear-gradient(155deg, rgba(48, 38, 12, 0.48), rgba(12, 16, 13, 0.88));
      border: 1px solid rgba(250, 204, 21, 0.42);
      border-top-color: rgba(254, 240, 138, 0.54);
      border-radius: 14px;
      padding: 0.78rem 0.9rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);
    }
    .tgn-gapping-left { min-width: 0; }
    .tgn-gapping-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      font-weight: 800;
      color: #fde047;
      margin-bottom: 2px;
    }
    .tgn-gapping-desc { font-size: 0.68rem; color: #cbd5e1; line-height: 1.38; margin: 0; }
    .tgn-gapping-btn {
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.24), rgba(161, 98, 7, 0.35));
      border: 1px solid rgba(250, 204, 21, 0.72);
      color: #fef08a;
      border-radius: 10px;
      padding: 0.44rem 0.9rem;
      font-size: 0.72rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: 0.18s;
    }
    .tgn-gapping-btn:hover { background: #facc15; color: #051b0c; }

    /* =====================================================================
       PRAWY PANEL — CYFROWA KOPIA TORBY (CZYSTA TELEMETRIA BEZ UCINANIA)
       ===================================================================== */
    .tgn-bag-list {
      display: flex;
      flex-direction: column;
      gap: 0.68rem;
    }

    .tgn-club-hud-row {
      display: grid;
      grid-template-columns: 74px minmax(0, 1fr) 244px;
      gap: 0.78rem;
      align-items: center;
      padding: 0.68rem 0.78rem;
      border-radius: 15px;
      background: linear-gradient(158deg, rgba(20, 39, 37, 0.74), rgba(7, 16, 18, 0.9));
      border: 1px solid rgba(160, 210, 225, 0.19);
      border-top-color: rgba(210, 245, 255, 0.28);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    }
    .tgn-club-hud-row:hover {
      transform: translateY(-2px);
      border-color: rgba(126, 242, 73, 0.48);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.62), 0 0 16px rgba(126, 242, 73, 0.1);
    }

    .tgn-club-pod {
      width: 74px;
      height: 74px;
      border-radius: 12px;
      background: radial-gradient(circle at 50% 42%, #ffffff 55%, #dbe5ee 100%);
      border: 1.5px solid rgba(160, 210, 225, 0.46);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5), inset 0 2px 6px rgba(15, 23, 42, 0.15);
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
      padding: 5px;
      filter: drop-shadow(0 4px 6px rgba(15, 23, 42, 0.24));
      transition: transform 0.25s;
    }
    .tgn-club-hud-row:hover .tgn-club-pod img { transform: scale(1.06); }
    .tgn-club-pod-tools {
      position: absolute;
      bottom: 3px;
      right: 3px;
      display: flex;
      gap: 2px;
    }
    .tgn-club-pod-mini {
      width: 19px;
      height: 19px;
      border-radius: 5px;
      background: rgba(5, 16, 18, 0.86);
      border: 1px solid rgba(255, 255, 255, 0.24);
      color: #a3ff6e;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }
    .tgn-club-pod-mini:hover { background: #7ef249; color: #041d0a; }

    .tgn-club-info { min-width: 0; }
    .tgn-club-name {
      font-size: 0.78rem;
      font-weight: 900;
      color: #ffffff;
      line-height: 1.22;
      margin: 0 0 2px 0;
      text-transform: uppercase;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-club-spec {
      font-size: 0.65rem;
      color: #94a3b8;
      margin-bottom: 0.4rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tgn-club-val-grid { display: flex; flex-direction: column; gap: 0.24rem; }
    .tgn-club-val-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.64rem; gap: 6px; }
    .tgn-club-val-row span { color: #94a3b8; }
    .tgn-club-val-row strong.price { color: #fde047; font-size: 0.76rem; font-weight: 900; white-space: nowrap; }
    .tgn-club-val-row strong.cond { color: #a3ff6e; font-size: 0.7rem; font-weight: 800; white-space: nowrap; }

    .tgn-cond-bar {
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
    .tgn-cond-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #38bdf8 0%, #4ade80 65%, #a3ff6e 100%);
      box-shadow: 0 0 8px rgba(126, 242, 73, 0.6);
    }

    .tgn-club-right { display: flex; flex-direction: column; gap: 0.36rem; min-width: 0; }
    .tgn-club-actions-bar { display: flex; justify-content: flex-end; align-items: center; gap: 0.28rem; }
    .tgn-club-act-btn {
      height: 21px;
      padding: 0 7px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #cbd5e1;
      font-size: 0.6rem;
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
    .tgn-club-act-btn.del { width: 21px; padding: 0; justify-content: center; color: #94a3b8; }
    .tgn-club-act-btn.del:hover { background: rgba(239, 68, 68, 0.85); color: #fff; border-color: #ef4444; }

    /* 3 kafelki telemetrii — krótkie etykiety, zero ucinania */
    .tgn-tele-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.36rem;
    }
    .tgn-tele-box {
      background: rgba(3, 10, 13, 0.72);
      border: 1px solid rgba(160, 210, 225, 0.15);
      border-radius: 9px;
      padding: 0.34rem 0.3rem 0.26rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      min-width: 0;
    }
    .tgn-tele-lbl {
      font-size: 0.51rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.2px;
      color: #94a3b8;
      white-space: nowrap;
    }
    .tgn-tele-val {
      font-size: 0.7rem;
      font-weight: 900;
      color: #7dd3fc;
      margin: 1px 0 2px;
      white-space: nowrap;
    }
    .tgn-tele-val.lime { color: #a3ff6e; }
    .tgn-tele-val.gold { color: #fde047; }
    .tgn-tele-svg { width: 100%; height: 22px; display: block; }

    /* =====================================================================
       DOLNA SEKCJA WYCENY & TRADE-IN (BEZ ŁAMANIA KWOTY)
       ===================================================================== */
    .tgn-bag-footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 0.85rem;
      display: grid;
      grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.14fr);
      gap: 0.9rem;
      align-items: stretch;
    }
    .tgn-voucher-hud {
      background: rgba(4, 13, 15, 0.72);
      border: 1px solid rgba(250, 204, 21, 0.25);
      border-left: 3px solid #facc15;
      border-radius: 13px;
      padding: 0.68rem 0.82rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.38rem;
      position: relative;
    }
    .tgn-voucher-hud::after {
      content: "";
      position: absolute;
      right: -0.9rem;
      top: 50%;
      width: 0.9rem;
      height: 1px;
      background: linear-gradient(90deg, rgba(250, 204, 21, 0.65), rgba(126, 242, 73, 0.65));
    }
    .tgn-voucher-lbl { font-size: 0.6rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #fde047; }
    .tgn-voucher-val { font-size: 1.05rem; font-weight: 900; color: #ffffff; white-space: nowrap; }
    .tgn-voucher-sub { font-size: 0.62rem; color: #94a3b8; line-height: 1.32; }
    .tgn-c2c-foot-btn {
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.38);
      color: #7dd3fc;
      border-radius: 8px;
      padding: 0.4rem 0.65rem;
      font-size: 0.67rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      transition: 0.18s;
      white-space: nowrap;
    }
    .tgn-c2c-foot-btn:hover { background: #38bdf8; color: #041e2b; }

    .tgn-bag-cta-col { display: flex; flex-direction: column; justify-content: space-between; gap: 0.45rem; }
    .tgn-bag-total-line {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.5rem;
    }
    .tgn-bag-total-line span {
      font-size: 0.63rem;
      font-weight: 800;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      color: #94a3b8;
      white-space: nowrap;
    }
    .tgn-bag-total-line strong {
      font-size: 1.35rem;
      font-weight: 900;
      color: #ffffff;
      white-space: nowrap;
      text-shadow: 0 0 16px rgba(126, 242, 73, 0.32);
    }

    .tgn-hud-cta-gold {
      width: 100%;
      background: linear-gradient(180deg, rgba(114, 86, 16, 0.52), rgba(42, 30, 6, 0.85));
      border: 1.5px solid rgba(250, 204, 21, 0.78);
      color: #fef08a;
      border-radius: 11px;
      padding: 0.56rem 0.8rem;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.35px;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.22);
      transition: 0.18s;
    }
    .tgn-hud-cta-gold:hover { background: linear-gradient(180deg, #fde047, #eab308); color: #051b0c; transform: translateY(-1px); }

    .tgn-hud-cta-lime {
      width: 100%;
      background: linear-gradient(180deg, rgba(24, 78, 36, 0.62), rgba(8, 32, 16, 0.9));
      border: 1.5px solid rgba(126, 242, 73, 0.78);
      color: #a3ff6e;
      border-radius: 11px;
      padding: 0.56rem 0.8rem;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.35px;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.22);
      transition: 0.18s;
    }
    .tgn-hud-cta-lime:hover { background: linear-gradient(180deg, #a3ff6e, #4ade42); color: #041d0a; transform: translateY(-1px); }

    /* KREATOR DODAWANIA KIJA & MODAL EDYCJI */
    .tgn-add-club-drawer {
      background: rgba(4, 14, 15, 0.9);
      border: 1px solid rgba(126, 242, 73, 0.42);
      border-radius: 14px;
      padding: 0.85rem 0.95rem;
      margin-bottom: 0.75rem;
      display: none;
    }
    .tgn-add-club-grid { display: grid; grid-template-columns: 86px repeat(2, minmax(0, 1fr)); gap: 0.6rem; align-items: start; }
    .tgn-add-preview { width: 86px; height: 86px; border-radius: 11px; background: #fff; display: flex; align-items: center; justify-content: center; overflow: hidden; border: 1.5px solid rgba(126, 242, 73, 0.5); }
    .tgn-add-preview img { width: 100%; height: 100%; object-fit: contain; padding: 5px; }
    .tgn-hud-field label { display: block; font-size: 0.59rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 3px; }
    .tgn-hud-field input, .tgn-hud-field select { width: 100%; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 8px; padding: 0.42rem 0.58rem; color: #fff; font-size: 0.74rem; outline: none; box-sizing: border-box; }
    .tgn-hud-field input:focus, .tgn-hud-field select:focus { border-color: #7ef249; }
    .tgn-hud-field select option { background: #071414; color: #fff; }

    #tgnEditProfileOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9995; display: none; align-items: center; justify-content: center; padding: 0.85rem;
    }
    .tgn-edit-prof-modal {
      width: 100%; max-width: 460px; background: linear-gradient(165deg, #102a24, #061012);
      border: 1.5px solid #7ef249; border-radius: 18px; padding: 1.15rem 1.25rem;
      box-shadow: 0 28px 65px rgba(0, 0, 0, 0.94);
    }

    /* COMPACT DESKTOP (861px–1180px, np. tryb "Wersja na komputer" 980px) */
    @media (max-width: 1180px) and (min-width: 861px) {
      #appContainer:has(.tgn-hud-stage) { padding: 0.5rem 0.75rem 2.5rem !important; }
      .tgn-hud-grid { grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.38fr); gap: 0.85rem; }
      .tgn-hud-panel { padding: 0.92rem 0.98rem; border-radius: 18px; gap: 0.72rem; }
      .tgn-hud-title { font-size: 0.82rem; }
      .tgn-prof-top { grid-template-columns: 118px minmax(0, 1fr); gap: 0.65rem; }
      .tgn-prof-avatar-card { min-height: 164px; }
      .tgn-prof-stat-row { padding: 0.38rem 0.56rem; }
      .tgn-prof-stat-lbl { font-size: 0.62rem; }
      .tgn-prof-stat-val { font-size: 0.69rem; }
      .tgn-club-hud-row { grid-template-columns: 62px minmax(0, 1fr) 210px; gap: 0.58rem; padding: 0.58rem 0.64rem; }
      .tgn-club-pod { width: 62px; height: 62px; }
      .tgn-club-name { font-size: 0.72rem; }
      .tgn-tele-lbl { font-size: 0.47rem; }
      .tgn-tele-val { font-size: 0.64rem; }
      .tgn-bag-total-line strong { font-size: 1.16rem; }
      .tgn-hud-cta-gold, .tgn-hud-cta-lime { font-size: 0.66rem; padding: 0.5rem 0.65rem; }
    }

    /* TELEFON & TABLET (<= 860px) */
    @media (max-width: 860px) {
      #appContainer:has(.tgn-hud-stage) { padding: 0.55rem 0.65rem 4.2rem !important; }
      .tgn-hud-stage { padding: 0.2rem 0 2rem; perspective: none; }
      .tgn-hud-grid { grid-template-columns: 1fr; gap: 0.9rem; }
      .tgn-hud-floor-arc { display: none; }
      .tgn-hud-panel { padding: 0.95rem 0.88rem; border-radius: 17px; }
      .tgn-hud-title { font-size: 0.84rem; }

      .tgn-prof-top { grid-template-columns: 114px minmax(0, 1fr); gap: 0.65rem; }
      .tgn-prof-avatar-card { min-height: 172px; border-radius: 13px; }
      .tgn-prof-stat-row { padding: 0.38rem 0.55rem; }
      .tgn-prof-stat-lbl { font-size: 0.64rem; }
      .tgn-prof-stat-val { font-size: 0.71rem; }
      .tgn-season-grid { grid-template-columns: repeat(2, 1fr); }
      .tgn-gapping-card { flex-direction: column; align-items: stretch; gap: 0.55rem; }
      .tgn-gapping-btn { width: 100%; text-align: center; }

      .tgn-club-hud-row { grid-template-columns: 66px minmax(0, 1fr); gap: 0.62rem; padding: 0.62rem; }
      .tgn-club-pod { width: 66px; height: 66px; }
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

const _v55Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const _v55FmtPLN = (num) => {
  const n = Math.max(0, Math.round(Number(num) || 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' PLN';
};

const _v55Icons = {
  cam: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  edit: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  warn: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>`,
  plus: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  bolt: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  trade: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  zoom: `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  refresh: `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`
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
      speed: '31.8 / r',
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
    try { localStorage.setItem(this.bagStorageKey, JSON.stringify(window.AppData.bag || [])); } catch (e) {}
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
        let w = img.width, h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        try { localStorage.setItem(this.avatarStorageKey, canvas.toDataURL('image/jpeg', 0.82)); } catch (err) {}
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
    const prefix = rawName.includes(':') ? '' : `${type}: `;
    const finalName = (prefix + rawName).toUpperCase();
    const finalImg = customImg || (typeof ClubImageEngine !== 'undefined' && ClubImageEngine.buildDirectSearchPhotoUrl
      ? ClubImageEngine.buildDirectSearchPhotoUrl(rawName, ClubImageEngine.searchVariantIndex || 0) : '');

    const defaultsByType = {
      DRIVER: { speed: '142 mph', smash: '1.46', attack: '+2.8°' },
      WOOD:   { speed: '134 mph', smash: '1.43', attack: '-0.8°' },
      IRON:   { speed: '116 mph', smash: '1.38', spin: '6300 RPM', attack: '-4.0°' },
      WEDGE:  { speed: '94 mph',  smash: '1.26', spin: '8900 RPM', attack: '-5.2°' },
      PUTTER: { speed: '31.8 / r', smash: '88%', attack: '+1.2°' }
    };

    window.AppData.bag.unshift({
      id: Date.now(),
      type,
      name: finalName,
      loft: spec,
      val: _v55FmtPLN(numVal),
      cpoOffer: _v55FmtPLN(numVal * 0.76),
      cond,
      imgUrl: finalImg,
      ...(defaultsByType[type] || defaultsByType.DRIVER)
    });

    this.saveBag();
    if (window.app) {
      window.app.switchTab('profile');
      window.app.showToast('Dodano do Cyfrowej Torby: ' + rawName);
    }
  },

  publishBagToC2C: function(clubId) {
    if (window.HomeFeaturedC2C) {
      if (clubId) window.HomeFeaturedC2C.promoteFromBag(clubId);
      else window.HomeFeaturedC2C.openModal('BAG');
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
            <input type="text" id="editProfName" value="${_v55Esc(u.name)}">
          </div>
          <div class="tgn-hud-field">
            <label>Handicap Index (HCP)</label>
            <input type="number" step="0.1" id="editProfHcp" value="${_v55Esc(u.hcp)}">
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
            <input type="text" id="editProfCity" value="${_v55Esc(u.city)}">
          </div>
          <div class="tgn-hud-field">
            <label>Prędkość Swingu</label>
            <input type="text" id="editProfSwing" value="${_v55Esc(u.swingSpeed || '96 mph')}">
          </div>
          <div class="tgn-hud-field" style="grid-column:span 2;">
            <label>Ostatnia Runda</label>
            <input type="text" id="editProfRound" value="${_v55Esc(u.lastRound || '82 (Modry Las)')}">
          </div>
        </div>
        <button type="button" class="tgn-hud-btn-lime" style="width:100%; justify-content:center; padding:0.6rem;" onclick="ProfileAndBagComponent.saveProfileEdits()">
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
    const rawSpeed = String(club.speed || '');
    const rawSmash = String(club.smash || '');

    // Sanityzacja starych wartości puttera z cache (np. "Green" / "1.02")
    const speed = _v55Esc(
      clubType === 'PUTTER'
        ? (!rawSpeed || rawSpeed.toLowerCase() === 'green' ? '31.8 / r' : rawSpeed)
        : (rawSpeed || (clubType === 'IRON' ? '118 mph' : '145 mph'))
    );
    const smash = _v55Esc(
      clubType === 'PUTTER'
        ? (!rawSmash || rawSmash === '1.02' ? '88%' : rawSmash)
        : (rawSmash || '1.44')
    );
    const attack = _v55Esc(club.attack || '+2.5°');
    const spin = _v55Esc(club.spin || (clubType === 'WEDGE' ? '8900 RPM' : '6500 RPM'));

    const sparkBlue = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 24" preserveAspectRatio="none">
        <defs><linearGradient id="tgB_${club.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>
        <path d="M2,20 Q18,15 34,10 T64,8 T88,5 L88,23 L2,23 Z" fill="url(#tgB_${club.id})"/>
        <path d="M2,20 Q18,15 34,10 T64,8 T88,5" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="88" cy="5" r="2.2" fill="#a3ff6e"/>
      </svg>`;

    const sparkLime = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 24" preserveAspectRatio="none">
        <defs><linearGradient id="tgL_${club.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7ef249" stop-opacity="0.4"/><stop offset="100%" stop-color="#7ef249" stop-opacity="0"/></linearGradient></defs>
        <path d="M2,19 L24,16 L48,13 L70,10 L88,7 L88,23 L2,23 Z" fill="url(#tgL_${club.id})"/>
        <path d="M2,19 L24,16 L48,13 L70,10 L88,7" fill="none" stroke="#7ef249" stroke-width="2" stroke-linecap="round"/>
      </svg>`;

    const angleSvg = `
      <svg class="tgn-tele-svg" viewBox="0 0 90 24">
        <line x1="12" y1="18" x2="78" y2="18" stroke="rgba(148,163,184,0.35)" stroke-width="1.3" stroke-dasharray="3 2"/>
        <path d="M20,18 Q46,15 74,6" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
        <circle cx="74" cy="6" r="2.2" fill="#fde047"/>
      </svg>`;

    const gaugeSvg = `
      <svg class="tgn-tele-svg" viewBox="0 0 60 26">
        <path d="M12,22 A18,18 0 0,1 48,22" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M12,22 A18,18 0 0,1 43,10" fill="none" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="30" y1="22" x2="41" y2="11" stroke="#a3ff6e" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="30" cy="22" r="2" fill="#fff"/>
      </svg>`;

    if (clubType === 'IRON' || clubType === 'WEDGE') {
      return `
        <div class="tgn-tele-grid">
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Ball Speed</span>
            <strong class="tgn-tele-val">${speed}</strong>
            ${sparkBlue}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Smash</span>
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
            <span class="tgn-tele-lbl">Putty / r</span>
            <strong class="tgn-tele-val lime">${speed}</strong>
            ${sparkLime}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Celność</span>
            <strong class="tgn-tele-val">${smash}</strong>
            ${gaugeSvg}
          </div>
          <div class="tgn-tele-box">
            <span class="tgn-tele-lbl">Start</span>
            <strong class="tgn-tele-val gold">${attack}</strong>
            ${angleSvg}
          </div>
        </div>
      `;
    }

    return `
      <div class="tgn-tele-grid">
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Ball Speed</span>
          <strong class="tgn-tele-val">${speed}</strong>
          ${sparkBlue}
        </div>
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Smash</span>
          <strong class="tgn-tele-val lime">${smash}</strong>
          ${sparkLime}
        </div>
        <div class="tgn-tele-box">
          <span class="tgn-tele-lbl">Attack</span>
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

    const totalValNum = bag.reduce((sum, c) => {
      const n = parseInt(String(c.val || '0').replace(/\D/g, ''), 10) || 0;
      return sum + n;
    }, 0);
    const voucherEstNum = Math.round(totalValNum * 0.78);

    const clubsHTML = bag.length === 0
      ? `<div style="padding:1.5rem; text-align:center; border:1px dashed rgba(160,210,225,0.28); border-radius:14px; color:#94a3b8; font-size:0.78rem;">
           Twoja cyfrowa torba jest pusta. Kliknij <strong>+ Dodaj kij</strong> u góry, aby dodać swój sprzęt.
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
          const numVal = parseInt(String(club.val || '0').replace(/\D/g, ''), 10) || 0;
          const cleanVal = numVal > 0 ? _v55FmtPLN(numVal) : _v55Esc(club.val);
          const safeNameJs = String(club.name || '').replace(/['"\\]/g, '');
          const safeMetaJs = `${String(club.loft || '').replace(/['"\\]/g, '')} • Stan: ${String(club.cond || '9/10').replace(/['"\\]/g, '')} • ${cleanVal}`;

          return `
            <div class="tgn-club-hud-row">
              <div class="tgn-club-pod" onclick="window.app && window.app.openPhotoZoom('${safeNameJs}', document.getElementById('${imgId}').src, '${safeMetaJs}')">
                <img id="${imgId}" src="${_v55Esc(imgUrl)}" alt="${_v55Esc(club.name)}" onerror="this.onerror=null; this.src='${_v55Esc(fallbackUrl)}';">
                <div class="tgn-club-pod-tools" onclick="event.stopPropagation()">
                  <button type="button" class="tgn-club-pod-mini" title="Inne zdjęcie" onclick="window.app && window.app.nextWebSearchPhoto('${imgId}', '${safeNameJs}')">${_v55Icons.refresh}</button>
                  <button type="button" class="tgn-club-pod-mini" title="Powiększ HD" onclick="window.app && window.app.openPhotoZoom('${safeNameJs}', document.getElementById('${imgId}').src, '${safeMetaJs}')">${_v55Icons.zoom}</button>
                </div>
              </div>

              <div class="tgn-club-info">
                <h4 class="tgn-club-name" title="${_v55Esc(club.name)}">${_v55Esc(club.name)}</h4>
                <div class="tgn-club-spec" title="${_v55Esc(club.loft)}">${_v55Esc(club.loft)}</div>
                <div class="tgn-club-val-grid">
                  <div class="tgn-club-val-row">
                    <span>Wartość:</span>
                    <strong class="price">${cleanVal}</strong>
                  </div>
                  <div class="tgn-club-val-row">
                    <span>Stan:</span>
                    <strong class="cond">${_v55Esc(club.cond || '9/10')}</strong>
                  </div>
                  <div class="tgn-cond-bar">
                    <div class="tgn-cond-fill" style="width:${condPct}%;"></div>
                  </div>
                </div>
              </div>

              <div class="tgn-club-right">
                <div class="tgn-club-actions-bar">
                  <button type="button" class="tgn-club-act-btn c2c" title="Wyróżnij na Giełdzie C2C" onclick="ProfileAndBagComponent.publishBagToC2C(${Number(club.id)})">C2C</button>
                  <button type="button" class="tgn-club-act-btn cpo" title="Wyceń w Skupie CPO" onclick="window.app && window.app.switchTab('cpo')">${_v55Icons.bolt} CPO</button>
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
               LEWY PANEL 3D: PROFIL GRACZA + STATYSTYKI SEZONU
               ========================================================= -->
          <section class="tgn-hud-panel hud-left">
            <div class="tgn-hud-head">
              <div class="tgn-hud-title-wrap">
                <h2 class="tgn-hud-title">PROFIL: <span class="accent">${_v55Esc(u.name || 'MAREK KOWALSKI')}</span></h2>
              </div>
              <div class="tgn-hud-head-actions">
                <button type="button" class="tgn-hud-btn-ghost" onclick="ProfileAndBagComponent.openEditProfileModal()">
                  ${_v55Icons.edit} Edytuj
                </button>
                <span class="tgn-pl-flag" title="Polska"><i></i><i></i></span>
              </div>
            </div>

            <!-- Góra: Portret + 4 parametry gracza -->
            <div class="tgn-prof-top">
              <div class="tgn-prof-avatar-card">
                <img src="${_v55Esc(avatarUrl)}" alt="${_v55Esc(u.name)}">
                <div class="tgn-prof-avatar-grad"></div>
                <label class="tgn-prof-cam-btn" title="Zmień zdjęcie profilowe">
                  ${_v55Icons.cam}
                  <input type="file" accept="image/*" style="display:none;" onchange="ProfileAndBagComponent.handleAvatarUpload(event)">
                </label>
                <div class="tgn-prof-avatar-foot">
                  <span class="tgn-prof-hcp-pill">HCP ${_v55Esc(u.hcp || 12.4)}</span>
                  <span class="tgn-prof-tgn-tag">TGN</span>
                </div>
              </div>

              <div class="tgn-prof-stats-col">
                <div class="tgn-prof-stat-row">
                  <span class="tgn-prof-stat-lbl">Handicap Index</span>
                  <strong class="tgn-prof-stat-val lime">${_v55Esc(u.hcp || 12.4)}</strong>
                </div>
                <div class="tgn-prof-stat-row">
                  <span class="tgn-prof-stat-lbl">Poziom</span>
                  <strong class="tgn-prof-stat-val">${_v55Esc(u.level || 'Średniozaawansowany')}</strong>
                </div>
                <div class="tgn-prof-stat-row">
                  <span class="tgn-prof-stat-lbl">Lokalizacja</span>
                  <strong class="tgn-prof-stat-val">${_v55Esc(u.city || 'Warszawa')}</strong>
                </div>
                <div class="tgn-prof-stat-row">
                  <span class="tgn-prof-stat-lbl">Ostatnia Runda</span>
                  <strong class="tgn-prof-stat-val">${_v55Esc(u.lastRound || '82 (Modry Las)')}</strong>
                </div>
              </div>
            </div>

            <!-- Środek 1: Pełnoszerokościowy wykres prędkości swingu -->
            <div class="tgn-swing-box">
              <div class="tgn-swing-head">
                <span>Średnia Prędkość Swingu (TrackMan)</span>
                <strong>${_v55Esc(u.swingSpeed || '96 mph')}</strong>
              </div>
              <svg class="tgn-swing-svg" viewBox="0 0 340 74" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="tgnSwingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.42"/>
                    <stop offset="65%" stop-color="#7ef249" stop-opacity="0.14"/>
                    <stop offset="100%" stop-color="#7ef249" stop-opacity="0"/>
                  </linearGradient>
                  <linearGradient id="tgnSwingLineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#38bdf8"/>
                    <stop offset="55%" stop-color="#7ef249"/>
                    <stop offset="100%" stop-color="#38bdf8"/>
                  </linearGradient>
                </defs>
                <line x1="0" y1="16" x2="340" y2="16" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                <line x1="0" y1="38" x2="340" y2="38" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                <line x1="0" y1="60" x2="340" y2="60" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
                <path d="M4,58 L60,48 L118,40 L174,44 L230,22 L286,28 L336,15 L336,72 L4,72 Z" fill="url(#tgnSwingAreaGrad)"/>
                <path d="M4,58 L60,48 L118,40 L174,44 L230,22 L286,28 L336,15" fill="none" stroke="url(#tgnSwingLineGrad)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="118" cy="40" r="3" fill="#38bdf8"/>
                <circle cx="230" cy="22" r="3.8" fill="#a3ff6e" stroke="#061414" stroke-width="1.5"/>
                <circle cx="336" cy="15" r="3.2" fill="#38bdf8"/>
              </svg>
              <div class="tgn-swing-axis">
                <span>MAJ</span><span>CZE</span><span>LIP</span><span>SIE</span><span>WRZ</span><span>PAŹ</span><span>LIS</span>
              </div>
            </div>

            <!-- Środek 2: 4 kafelki Statystyk Sezonu -->
            <div class="tgn-season-grid">
              <div class="tgn-season-tile">
                <span>Rundy 2026</span>
                <strong>18</strong>
              </div>
              <div class="tgn-season-tile">
                <span>Śr. wynik</span>
                <strong class="lime">84.2</strong>
              </div>
              <div class="tgn-season-tile">
                <span>Fairways</span>
                <strong class="blue">64%</strong>
              </div>
              <div class="tgn-season-tile">
                <span>GIR</span>
                <strong>48%</strong>
              </div>
            </div>

            <!-- Dół: Gapping AI Alert -->
            <div class="tgn-gapping-card">
              <div class="tgn-gapping-left">
                <div class="tgn-gapping-kicker">
                  ${_v55Icons.warn}
                  <span>Gapping AI: Sprawdź Gap Wedge (52°)</span>
                </div>
                <p class="tgn-gapping-desc">
                  Wykryto lukę 15 m między PW a SW. Zobacz rekomendację i dopłatę Trade-In.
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
            <div style="display:flex; flex-direction:column; gap:0.78rem;">
              <div class="tgn-hud-head">
                <div class="tgn-hud-title-wrap">
                  <h2 class="tgn-hud-title">MOJA TORBA: <span class="accent">CYFROWA KOPIA</span></h2>
                  <span class="tgn-hud-count-pill">${bag.length}/14 kijów</span>
                </div>
                <div class="tgn-hud-head-actions">
                  <button type="button" class="tgn-hud-btn-lime" onclick="window.app && window.app.toggleAddClubLive()">
                    ${_v55Icons.plus} Dodaj kij
                  </button>
                </div>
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
                      <img id="livePreviewClubImg" src="${_v55Esc(defaultPreviewImg)}" alt="Podgląd">
                    </div>
                    <button type="button" class="tgn-hud-btn-ghost" style="width:100%; justify-content:center; margin-top:4px; padding:0.2rem;" onclick="window.app && window.app.updateLiveClubPreview(document.getElementById('hudClubName').value, true)">
                      Inne foto
                    </button>
                  </div>

                  <div style="display:flex; flex-direction:column; gap:0.48rem;">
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

                  <div style="display:flex; flex-direction:column; gap:0.48rem;">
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
                <button type="button" class="tgn-hud-btn-lime" style="width:100%; justify-content:center; margin-top:0.75rem; padding:0.52rem;" onclick="ProfileAndBagComponent.addClubFromHud()">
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
                <div>
                  <span class="tgn-voucher-lbl">Trade-In Voucher Value</span>
                  <div class="tgn-voucher-val">~ ${_v55FmtPLN(voucherEstNum)}</div>
                  <div class="tgn-voucher-sub">Szacowany rabat przy wymianie zestawu na modele 2026/27 w Pro Shopie.</div>
                </div>
                <button type="button" class="tgn-c2c-foot-btn" onclick="ProfileAndBagComponent.publishBagToC2C()">
                  ${_v55Icons.trade} Wystaw kij na Giełdzie C2C
                </button>
              </div>

              <div class="tgn-bag-cta-col">
                <div class="tgn-bag-total-line">
                  <span>Całkowita wartość torby</span>
                  <strong>${_v55FmtPLN(totalValNum)}</strong>
                </div>
                <button type="button" class="tgn-hud-cta-gold" onclick="window.app && window.app.switchTab('sklep')">
                  ${_v55Icons.trade} Zamień na nowe (model 2026/27)
                </button>
                <button type="button" class="tgn-hud-cta-lime" onclick="window.app && window.app.switchTab('cpo')">
                  ${_v55Icons.bolt} Sprzedaj do TGN CPO
                </button>
              </div>
            </div>
          </section>

        </div>

        <div class="tgn-hud-floor-arc" aria-hidden="true"></div>
      </div>
    `;
  }
};

var ProfileAndBagComponent = window.ProfileAndBagComponent;
