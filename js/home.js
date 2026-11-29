/* =========================================================================
   MODUŁ STRONY GŁÓWNEJ TGN v45.0 (js/home.js)
   - Jednoliniowa, kompaktowa karta "Oferta dnia • Pro Shop"
   - Pozioma karuzela (1 pasek) dla "Wyróżnionych na Giełdzie C2C"
   - Spójny dół: Forum + Kalendarz 2027 z kafelkiem daty
   - Samodzielny pływający dymek AI & Czat (lewy dolny róg)
   ========================================================================= */

(function injectHomeV45Styles() {
  [
    'tgnHomeV25Styles', 'tgnHomeV26Styles', 'tgnHomeV27Styles',
    'tgnCleanHomeV38Styles', 'tgnHomeV39Styles', 'tgnHomeV40Styles',
    'tgnHomeV401Styles', 'tgnHomeV41Styles', 'tgnHomeV42Styles',
    'tgnHomeV43Styles', 'tgnHomeV44Styles', 'tgnHomeV45Styles'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHomeV45Styles';
  style.textContent = `
    .panel-3d {
      background: linear-gradient(180deg, rgba(10, 20, 24, 0.94), rgba(6, 13, 17, 0.96)) !important;
      border: 1px solid rgba(148, 163, 184, 0.16) !important;
      border-radius: 20px !important;
      box-shadow: 0 24px 55px rgba(0, 0, 0, 0.62) !important;
    }

    .tgn-v42-shell {
      max-width: 1220px;
      width: 100%;
      margin: 0 auto;
      padding: 1.2rem 1.35rem 4.5rem !important;
      grid-column: 1 / -1;
      min-width: 0;
      box-sizing: border-box;
    }

    /* 1. Kompaktowy Hero */
    .tgn-v42-hero {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 1.25rem;
      padding: 0.9rem 1.2rem;
      margin-bottom: 0.9rem;
      border-radius: 15px;
      border: 1px solid rgba(74, 222, 128, 0.24);
      background:
        linear-gradient(120deg, rgba(6, 18, 22, 0.95) 35%, rgba(10, 34, 26, 0.82) 100%),
        url('https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;
    }
    .tgn-v42-eyebrow {
      display: block;
      font-size: 0.58rem;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.1rem;
    }
    .tgn-v42-title {
      font-size: 1.32rem;
      font-weight: 800;
      color: #f8fafc;
      letter-spacing: -0.3px;
      margin: 0;
      white-space: nowrap;
    }
    .tgn-v42-search-wrap {
      display: flex;
      justify-content: flex-end;
      width: 100%;
      min-width: 0;
    }
    .tgn-v42-search {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      width: 100%;
      max-width: 440px;
      background: rgba(5, 13, 17, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 10px;
      padding: 0.24rem 0.28rem 0.24rem 0.72rem;
      transition: border-color 0.2s;
    }
    .tgn-v42-search:focus-within { border-color: var(--accent); }
    .tgn-v42-search svg { color: #94a3b8; flex-shrink: 0; }
    .tgn-v42-search input {
      flex: 1; background: transparent; border: none; color: #f8fafc;
      font-size: 0.76rem; outline: none; min-width: 0;
    }
    .tgn-v42-search input::placeholder { color: #64748b; }
    .tgn-v42-search button {
      background: var(--accent); color: #052e16; border: none; border-radius: 7px;
      padding: 0.38rem 0.9rem; font-size: 0.73rem; font-weight: 800; cursor: pointer; white-space: nowrap;
    }

    /* 2. Pasek 6 działów */
    .tgn-v42-dock {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 0.6rem;
      margin-bottom: 1rem;
    }
    .tgn-v42-dock-item {
      background: linear-gradient(155deg, rgba(16, 30, 36, 0.9), rgba(8, 16, 20, 0.95));
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-radius: 12px;
      padding: 0.65rem 0.7rem;
      display: flex;
      align-items: center;
      gap: 0.55rem;
      cursor: pointer;
      transition: transform 0.2s, border-color 0.2s, background 0.2s;
      min-width: 0;
    }
    .tgn-v42-dock-item:hover { transform: translateY(-2px); background: rgba(20, 38, 45, 0.95); }
    .tgn-v42-dock-item.tone-green:hover { border-color: rgba(74, 222, 128, 0.65); }
    .tgn-v42-dock-item.tone-blue:hover { border-color: rgba(56, 189, 248, 0.65); }
    .tgn-v42-dock-item.tone-gold:hover { border-color: rgba(250, 204, 21, 0.65); }

    .tgn-v42-dock-ico {
      width: 32px; height: 32px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .tone-green .tgn-v42-dock-ico { background: rgba(74, 222, 128, 0.12); border: 1px solid rgba(74, 222, 128, 0.3); color: var(--accent); }
    .tone-blue .tgn-v42-dock-ico { background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.3); color: var(--blue); }
    .tone-gold .tgn-v42-dock-ico { background: rgba(250, 204, 21, 0.12); border: 1px solid rgba(250, 204, 21, 0.3); color: var(--gold); }

    .tgn-v42-dock-txt { min-width: 0; }
    .tgn-v42-dock-txt strong {
      display: block; font-size: 0.75rem; font-weight: 800; color: #f8fafc;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .tgn-v42-dock-txt span {
      display: block; font-size: 0.63rem; color: #94a3b8;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    /* 3. NOWY, ZWARCIUTKI PASEK "OFERTA DNIA • PRO SHOP" (1 rząd na PC i mobile) */
    .tgn-v45-deal {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      background: linear-gradient(135deg, rgba(14, 28, 30, 0.92), rgba(7, 15, 20, 0.96));
      border: 1px solid rgba(148, 163, 184, 0.18);
      border-left: 3px solid var(--accent);
      border-radius: 13px;
      padding: 0.55rem 0.85rem;
      margin-bottom: 1.25rem;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      min-width: 0;
    }
    .tgn-v45-deal:hover {
      border-color: rgba(74, 222, 128, 0.55);
      background: linear-gradient(135deg, rgba(16, 34, 34, 0.96), rgba(8, 18, 22, 0.98));
    }
    .tgn-v45-deal-thumb {
      width: 50px;
      height: 50px;
      border-radius: 9px;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
    .tgn-v45-deal-thumb img {
      width: 100%; height: 100%; object-fit: contain; padding: 3px;
    }
    .tgn-v45-deal-info {
      flex: 1;
      min-width: 0;
    }
    .tgn-v45-deal-kicker {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.58rem;
      font-weight: 800;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 2px;
    }
    .tgn-v45-deal-save {
      background: rgba(74, 222, 128, 0.14);
      border: 1px solid rgba(74, 222, 128, 0.35);
      color: var(--accent);
      padding: 0 5px;
      border-radius: 4px;
      font-size: 0.56rem;
    }
    .tgn-v45-deal-name {
      font-size: 0.84rem;
      font-weight: 800;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.25;
    }
    .tgn-v45-deal-spec {
      font-size: 0.66rem;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 1px;
    }
    .tgn-v45-deal-price-inline {
      display: none;
      align-items: baseline;
      gap: 0.4rem;
      margin-top: 2px;
    }
    .tgn-v45-deal-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-shrink: 0;
    }
    .tgn-v45-deal-price-desk {
      text-align: right;
      line-height: 1.15;
    }
    .tgn-v45-deal-arrow {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: rgba(74, 222, 128, 0.12);
      border: 1px solid rgba(74, 222, 128, 0.35);
      color: var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* 4. POZIOMA KARUZELA (1 PASEK) "WYRÓŻNIONE NA GIEŁDZIE C2C" */
    .tgn-v45-c2c-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.7rem;
      flex-wrap: wrap;
    }
    .tgn-v45-c2c-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 0;
    }
    .tgn-v45-c2c-title h3 {
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #e2e8f0;
      margin: 0;
    }
    .tgn-v45-c2c-controls {
      display: flex;
      align-items: center;
      gap: 0.45rem;
    }
    .tgn-v45-nav-arrows {
      display: inline-flex;
      gap: 0.25rem;
    }
    .tgn-v45-nav-btn {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: 0.18s;
    }
    .tgn-v45-nav-btn:hover {
      border-color: var(--gold);
      color: var(--gold);
      background: rgba(250, 204, 21, 0.1);
    }
    .tgn-v42-sec-link {
      background: none; border: none; color: var(--accent); font-size: 0.74rem;
      font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
    }
    .tgn-v42-sec-link:hover { text-decoration: underline; }
    .tgn-v42-promote-btn {
      background: rgba(250, 204, 21, 0.12); border: 1px solid rgba(250, 204, 21, 0.55);
      color: var(--gold); border-radius: 8px; padding: 0.3rem 0.68rem;
      font-size: 0.7rem; font-weight: 800; cursor: pointer; transition: 0.2s; white-space: nowrap;
    }
    .tgn-v42-promote-btn:hover { background: var(--gold); color: #052e16; }

    /* Pasek przewijany poziomo (3 karty na PC, 2 + krawędź 3. na telefonie) */
    .tgn-v45-c2c-track {
      display: flex;
      gap: 0.75rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding-bottom: 4px;
      margin-bottom: 1.25rem;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
    }
    .tgn-v45-c2c-track::-webkit-scrollbar { display: none; }

    .tgn-v45-c2c-card {
      flex: 0 0 calc((100% - 1.5rem) / 3.18);
      min-width: 240px;
      scroll-snap-align: start;
      background: linear-gradient(155deg, rgba(20, 28, 25, 0.9), rgba(8, 15, 19, 0.96));
      border: 1px solid rgba(250, 204, 21, 0.28);
      border-radius: 14px;
      padding: 0.7rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      position: relative;
      transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    .tgn-v45-c2c-card:hover {
      transform: translateY(-2px);
      border-color: var(--gold);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
    }
    .tgn-v42-img-box {
      width: 100%; height: 110px; background: radial-gradient(circle at center, #ffffff 68%, #eef2f6 100%);
      border-radius: 10px; display: flex; align-items: center; justify-content: center;
      overflow: hidden; margin-bottom: 0.5rem; position: relative;
    }
    .tgn-v42-img-box img { width: 100%; height: 100%; object-fit: contain; padding: 6px; }
    .tgn-v42-badge-prom {
      position: absolute; top: 6px; left: 6px; background: linear-gradient(90deg, #facc15, #f59e0b);
      color: #052e16; font-size: 0.52rem; font-weight: 800; padding: 2px 6px; border-radius: 5px; text-transform: uppercase;
    }
    .tgn-v42-unpin-btn {
      position: absolute; top: 6px; right: 6px; background: rgba(220, 38, 38, 0.92); color: #fff;
      border: none; border-radius: 5px; padding: 2px 6px; font-size: 0.58rem; font-weight: 800; cursor: pointer;
    }
    .tgn-v42-item-meta {
      font-size: 0.6rem; font-weight: 700; text-transform: uppercase; color: var(--gold);
      display: flex; justify-content: space-between; align-items: center; gap: 4px;
    }
    .tgn-v42-item-name {
      font-size: 0.77rem; font-weight: 700; color: #f8fafc; line-height: 1.28;
      margin: 0.2rem 0 0.35rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    .tgn-v42-seller-line { font-size: 0.64rem; color: #94a3b8; margin-bottom: 0.42rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v42-item-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 0.4rem;
      padding-top: 0.42rem; border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tgn-v42-chat-mini {
      background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.4);
      color: var(--blue); border-radius: 6px; padding: 3px 8px; font-size: 0.65rem; font-weight: 700; cursor: pointer;
    }
    .tgn-v42-chat-mini:hover { background: var(--blue); color: #041e2b; }

    /* 5. Dół: Forum + Kalendarz 2027 */
    .tgn-v44-bottom {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 0.9rem;
      align-items: stretch;
      width: 100%;
      max-width: 100%;
      min-width: 0;
    }
    .tgn-v44-bottom > * {
      min-width: 0 !important;
      max-width: 100% !important;
      box-sizing: border-box;
    }

    .tgn-v44-forum-box {
      background: linear-gradient(155deg, rgba(14, 27, 34, 0.92), rgba(7, 15, 20, 0.97));
      border: 1px solid rgba(148, 163, 184, 0.18);
      border-radius: 15px;
      padding: 0.95rem 1.05rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .tgn-v44-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.65rem;
      padding-bottom: 0.55rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tgn-v44-card-head-title {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #e2e8f0;
      min-width: 0;
    }
    .tgn-v44-forum-list { display: flex; flex-direction: column; gap: 0.45rem; }
    .tgn-v44-forum-row {
      display: flex; align-items: center; justify-content: space-between; gap: 0.65rem;
      padding: 0.55rem 0.65rem; background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06); border-left: 3px solid var(--blue);
      border-radius: 10px; cursor: pointer; transition: background 0.18s, border-color 0.18s; min-width: 0;
    }
    .tgn-v44-forum-row:hover { background: rgba(56, 189, 248, 0.09); border-color: rgba(56, 189, 248, 0.35); }
    .tgn-v44-forum-body { flex: 1; min-width: 0; }
    .tgn-v44-forum-title {
      font-size: 0.78rem; font-weight: 700; color: #f1f5f9; line-height: 1.32;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word;
    }
    .tgn-v44-forum-sub { font-size: 0.64rem; color: #94a3b8; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tgn-v44-forum-right { display: flex; align-items: center; gap: 0.35rem; flex-shrink: 0; color: #94a3b8; }
    .tgn-v44-reply-pill {
      display: inline-flex; align-items: center; background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.28); color: var(--blue); font-size: 0.65rem;
      font-weight: 800; padding: 2px 7px; border-radius: 999px; white-space: nowrap;
    }

    .tgn-v44-event-card {
      background: linear-gradient(155deg, rgba(14, 28, 36, 0.94), rgba(6, 14, 20, 0.98));
      border: 1px solid rgba(56, 189, 248, 0.32); border-radius: 15px; padding: 0.95rem 1.05rem;
      display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;
      cursor: pointer; transition: border-color 0.2s, transform 0.2s; overflow: hidden;
    }
    .tgn-v44-event-card:hover { border-color: var(--blue); transform: translateY(-2px); }
    .tgn-v44-spots-pill {
      background: rgba(74, 222, 128, 0.14); border: 1px solid rgba(74, 222, 128, 0.38);
      color: var(--accent); font-size: 0.62rem; font-weight: 800; padding: 2px 8px;
      border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }
    .tgn-v44-event-main { display: flex; align-items: flex-start; gap: 0.8rem; min-width: 0; }
    .tgn-v44-date-tile {
      width: 58px; min-width: 58px; border-radius: 11px; overflow: hidden;
      border: 1px solid rgba(56, 189, 248, 0.45); background: rgba(4, 12, 18, 0.85);
      text-align: center; flex-shrink: 0;
    }
    .tgn-v44-date-month { background: rgba(56, 189, 248, 0.22); color: var(--blue); font-size: 0.58rem; font-weight: 800; letter-spacing: 0.8px; padding: 3px 4px; text-transform: uppercase; }
    .tgn-v44-date-day { color: #ffffff; font-size: 0.82rem; font-weight: 900; padding: 6px 4px 2px; line-height: 1.1; }
    .tgn-v44-date-year { color: #64748b; font-size: 0.56rem; font-weight: 700; padding-bottom: 5px; }
    .tgn-v44-event-info { flex: 1; min-width: 0; }
    .tgn-v44-event-title { font-size: 0.92rem; font-weight: 800; color: #f8fafc; line-height: 1.3; margin: 0 0 0.35rem 0; word-break: break-word; }
    .tgn-v44-event-loc { display: flex; align-items: flex-start; gap: 5px; font-size: 0.72rem; color: #94a3b8; line-height: 1.35; }
    .tgn-v44-event-loc svg { flex-shrink: 0; margin-top: 2px; color: var(--blue); }
    .tgn-v44-event-cta {
      width: 100%; background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.45);
      color: var(--blue); border-radius: 9px; padding: 0.52rem 0.85rem; font-size: 0.75rem; font-weight: 800;
      display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; transition: background 0.2s, color 0.2s;
    }
    .tgn-v44-event-card:hover .tgn-v44-event-cta { background: var(--blue); color: #041e2b; }

    /* 6. Modal wyróżniania ogłoszenia C2C */
    #tgnPromoteC2cOverlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      z-index: 9996; display: none; align-items: center; justify-content: center; padding: 0.8rem;
    }
    .tgn-prom-modal {
      width: 100%; max-width: 500px; max-height: 90dvh; overflow-y: auto;
      background: linear-gradient(165deg, #0e2228, #061014);
      border: 1.5px solid var(--gold); border-radius: 18px; padding: 1.15rem 1.25rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
    }
    .tgn-prom-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; background: rgba(0, 0, 0, 0.45); padding: 0.26rem; border-radius: 10px; margin: 0.75rem 0 0.9rem; }
    .tgn-prom-tab { background: transparent; border: none; color: #94a3b8; padding: 0.46rem; border-radius: 7px; font-size: 0.74rem; font-weight: 800; cursor: pointer; }
    .tgn-prom-tab.active { background: var(--gold); color: #052e16; }
    .tgn-prom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; margin-bottom: 0.75rem; }
    .tgn-prom-grid label { display: block; font-size: 0.62rem; color: #94a3b8; text-transform: uppercase; margin-bottom: 3px; font-weight: 700; }
    .tgn-prom-grid input, .tgn-prom-grid select { width: 100%; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 7px; padding: 0.46rem 0.6rem; color: #fff; font-size: 0.76rem; outline: none; }
    .tgn-prom-grid select option { background: #09161b; color: #fff; }
    .tgn-prom-bag-row { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 0.6rem 0.75rem; margin-bottom: 0.45rem; }

    /* 7. Pływający dymek AI & Czat */
    #tgnFloatingAiBtn {
      position: fixed !important; bottom: 20px !important; left: 20px !important;
      background: rgba(8, 22, 30, 0.95) !important; color: #f8fafc !important;
      border: 1.5px solid rgba(56, 189, 248, 0.75) !important; border-radius: 30px !important;
      padding: 0.62rem 1.05rem !important; font-size: 0.8rem !important; font-weight: 800 !important;
      display: none; align-items: center !important; gap: 7px !important; cursor: pointer !important;
      z-index: 8600 !important; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.78), 0 0 16px rgba(56, 189, 248, 0.22) !important;
      transition: transform 0.2s !important;
    }
    #tgnFloatingAiBtn:hover { transform: scale(1.04) !important; }
    .tgn-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 8px #4ade80; flex-shrink: 0; }
    #tgnFloatingAiPopup {
      position: fixed !important; bottom: 76px !important; left: 20px !important;
      width: 370px; max-width: calc(100vw - 24px);
      background: linear-gradient(165deg, #0d1f26, #061014);
      border: 1.5px solid rgba(56, 189, 248, 0.65); border-radius: 18px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92); z-index: 9500 !important;
      display: none; flex-direction: column; overflow: hidden;
    }
    .tgn-ai-pop-head { padding: 0.8rem 1rem; background: rgba(0, 0, 0, 0.45); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .tgn-ai-pop-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; padding: 0.55rem 0.8rem 0; }
    .tgn-ai-pop-tab { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #94a3b8; border-radius: 8px; padding: 0.42rem; font-size: 0.74rem; font-weight: 800; cursor: pointer; }
    .tgn-ai-pop-tab.active.ai { background: var(--blue); color: #041e2b; border-color: var(--blue); }
    .tgn-ai-pop-tab.active.chat { background: var(--accent); color: #052e16; border-color: var(--accent); }
    .tgn-ai-pop-msgs { height: 230px; overflow-y: auto; padding: 0.75rem 0.85rem; display: flex; flex-direction: column; gap: 0.5rem; }
    .tgn-pop-msg { font-size: 0.74rem; line-height: 1.4; padding: 0.5rem 0.72rem; border-radius: 10px; max-width: 92%; }
    .tgn-pop-msg.bot { background: rgba(56, 189, 248, 0.12); border-left: 3px solid var(--blue); color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.incoming { background: rgba(255, 255, 255, 0.07); border-left: 3px solid var(--gold); color: #f1f5f9; align-self: flex-start; }
    .tgn-pop-msg.user { background: rgba(74, 222, 128, 0.16); border-right: 3px solid var(--accent); color: #dcfce7; align-self: flex-end; }
    .tgn-ai-pop-chips { display: flex; gap: 0.35rem; overflow-x: auto; padding: 0 0.85rem 0.55rem; white-space: nowrap; scrollbar-width: none; }
    .tgn-ai-pop-chips::-webkit-scrollbar { display: none; }
    .tgn-ai-pop-input { display: flex; gap: 0.4rem; padding: 0.65rem 0.85rem; background: rgba(0, 0, 0, 0.4); border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .tgn-ai-pop-input input { flex: 1; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 8px; padding: 0.48rem 0.65rem; color: #fff; font-size: 0.76rem; outline: none; min-width: 0; }
    .tgn-ai-pop-input button { border: none; border-radius: 8px; padding: 0 0.9rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; }

    @media (max-width: 960px) {
      .tgn-v42-dock { grid-template-columns: repeat(3, 1fr); }
      .tgn-v45-c2c-card { flex: 0 0 43%; min-width: 195px; }
      .tgn-v44-bottom { grid-template-columns: 1fr; }
    }
    @media (max-width: 768px) {
      .tgn-v42-shell { padding: 0.8rem 0.8rem 4.5rem !important; }
      .tgn-v42-hero { grid-template-columns: 1fr; gap: 0.65rem; padding: 0.85rem 0.9rem; }
      .tgn-v42-title { font-size: 1.18rem; }
      .tgn-v42-search { max-width: 100%; }
      .tgn-v42-dock { grid-template-columns: repeat(2, 1fr); gap: 0.5rem; margin-bottom: 0.85rem; }
      .tgn-v42-dock-item { padding: 0.6rem 0.65rem; gap: 0.5rem; }
      .tgn-v42-dock-ico { width: 30px; height: 30px; }
      .tgn-v42-dock-txt strong { font-size: 0.74rem; }
      .tgn-v42-dock-txt span { font-size: 0.61rem; }

      /* Mobile Oferta Dnia: nadal 1 zgrabny wiersz bez dzielenia w pionie */
      .tgn-v45-deal { padding: 0.55rem 0.68rem; gap: 0.65rem; margin-bottom: 1.05rem; }
      .tgn-v45-deal-thumb { width: 46px; height: 46px; }
      .tgn-v45-deal-name { font-size: 0.78rem; }
      .tgn-v45-deal-spec,
      .tgn-v45-deal-price-desk { display: none; }
      .tgn-v45-deal-price-inline { display: flex; }

      /* Mobile Karuzela C2C: 2 karty + wystająca krawędź 3. */
      .tgn-v45-nav-arrows { display: none; }
      .tgn-v45-c2c-track { gap: 0.55rem; margin-bottom: 1.1rem; }
      .tgn-v45-c2c-card { flex: 0 0 45.5%; min-width: 152px; padding: 0.58rem; }
      .tgn-v42-img-box { height: 88px; }
      .tgn-v42-item-name { font-size: 0.73rem; }

      .tgn-v44-forum-box,
      .tgn-v44-event-card { padding: 0.85rem; }
      .tgn-v44-forum-title { font-size: 0.75rem; }
      .tgn-v44-event-title { font-size: 0.86rem; }
      .tgn-prom-grid { grid-template-columns: 1fr; }

      #tgnFloatingAiBtn { bottom: 14px !important; left: 14px !important; padding: 0.55rem 0.9rem !important; font-size: 0.74rem !important; }
      #tgnFloatingAiPopup { left: 12px !important; right: 12px !important; bottom: 66px !important; width: auto !important; }
    }
  `;
  document.head.appendChild(style);
})();

const _v43Esc = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const _v44StripLeadingEmoji = (str) => String(str || '').replace(/^[^\p{L}\p{N}\[]+/u, '').trim();

const _v43GetImg = (name, imgUrl) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getClubVisualUrl === 'function') {
    return ClubImageEngine.getClubVisualUrl(name || 'Golf Club', imgUrl);
  }
  return imgUrl || 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v43GetFallback = (name) => {
  if (typeof ClubImageEngine !== 'undefined' && typeof ClubImageEngine.getFallbackPhoto === 'function') {
    return ClubImageEngine.getFallbackPhoto(name || 'Golf Club');
  }
  return 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=500&q=80';
};

const _v42Icons = {
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  shop: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  forum: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  bag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  flag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  trade: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  market: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  calendar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevronLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`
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

  scrollTrack: function(dir) {
    const track = document.getElementById('tgnC2cCarousel');
    if (track) track.scrollBy({ left: dir * 300, behavior: 'smooth' });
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
    if (window.app) {
      window.app.switchTab('home');
      window.app.showToast(`Wyróżniono na stronie głównej: ${club.name}`);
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
    list.unshift({
      id: Date.now(), title, category, price, cond,
      seller: u.name || 'Gracz TGN', city, imgUrl
    });
    this.saveAds(list);
    this.closeModal();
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
              <strong style="font-size:0.78rem; color:#fff; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${_v43Esc(c.name)}</strong>
              <span style="font-size:0.66rem; color:#94a3b8;">${_v43Esc(c.loft)} • Stan: ${_v43Esc(c.cond)} • ${_v43Esc(c.val)}</span>
            </div>
            <button type="button" class="tgn-v42-promote-btn" style="flex-shrink:0;" onclick="window.HomeFeaturedC2C.promoteFromBag(${c.id})">Wyróżnij →</button>
          </div>
        `).join('');

    ov.innerHTML = `
      <div class="tgn-prom-modal" onclick="event.stopPropagation()">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:var(--gold); font-size:0.9rem;">Wyróżnij ogłoszenie na Stronie Głównej</strong>
            <span style="display:block; font-size:0.68rem; color:#94a3b8;">Twoja oferta z Giełdy C2C trafi na ekran startowy TGN</span>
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
              <input type="text" id="promAdCity" value="${_v43Esc(u.city || 'Szczecin')}">
            </div>
            <div style="grid-column:span 2;">
              <label>Link URL zdjęcia (opcjonalnie — puste pobierze automatycznie)</label>
              <input type="text" id="promAdImg" placeholder="https://...">
            </div>
          </div>
          <button type="button" class="btn-primary" style="margin:0; padding:0.65rem;" onclick="window.HomeFeaturedC2C.submitNewAd()">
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
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }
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
    btn.innerHTML = `<span class="tgn-ai-dot"></span>${_v42Icons.forum}<span>AI & Czat</span>`;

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
      let reply = 'Sprawdziłem ofertę TGN — wpisz model w wyszukiwarkę u góry lub otwórz Sklep, żeby sprawdzić warianty i Trade-In.';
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
            <strong>${_v43Esc(m.sender)}:</strong> ${_v43Esc(m.text)}
          </div>
        `).join('')
      : (window.AppData.chatMessages || []).map(m => `
          <div class="tgn-pop-msg ${m.type === 'outgoing' ? 'user' : 'incoming'}">
            <strong>${_v43Esc(m.sender)}:</strong> ${_v43Esc(m.text)}
          </div>
        `).join('');

    popup.innerHTML = `
      <div class="tgn-ai-pop-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="tgn-ai-dot"></span>
          <strong style="font-size:0.84rem; color:#fff;">${isAi ? 'Asystent AI TGN' : 'Czat Graczy & Support'}</strong>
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
        <button type="button" style="background:${isAi ? 'var(--blue)' : 'var(--accent)'}; color:${isAi ? '#041e2b' : '#052e16'};" onclick="window.FloatingAiWidget.submitInput()">Wyślij</button>
      </div>
    `;

    const box = document.getElementById('tgnAiPopMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
};

// =========================================================================
// 3. RENDERER STRONY GŁÓWNEJ v45.0
// =========================================================================
window.HomeComponent = {
  render: function() {
    if (typeof window.ensureAllPortalDataReady === 'function') {
      window.ensureAllPortalDataReady();
    }

    const u = (window.AppData && window.AppData.user) ? window.AppData.user : (window.DefaultUser || { name: 'Marek', role: 'CLIENT' });
    const isAdmin = u.role === 'ADMIN';
    const firstName = String(u.name || 'Golfista').split(' ')[0];
    const products = (window.AppData && Array.isArray(window.AppData.storeProducts)) ? window.AppData.storeProducts : [];
    const forumPosts = (window.AppData && Array.isArray(window.AppData.forumPosts)) ? window.AppData.forumPosts : [];
    const bagCount = (window.AppData && Array.isArray(window.AppData.bag)) ? window.AppData.bag.length : 0;
    const featuredAds = window.HomeFeaturedC2C.getAds();
    const events = (window.AppData && Array.isArray(window.AppData.events2027)) ? window.AppData.events2027 : [];
    const nextEvent = events[0] || {
      title: 'TGN Polish Masters Open 2027',
      date: '15–17 Maja 2027',
      location: 'Modry Las Golf Resort',
      spotsLeft: 14
    };

    const dateTokens = String(nextEvent.date || '15–17 Maja 2027').trim().split(/\s+/);
    const evDay = dateTokens[0] || '2027';
    const evMonth = (dateTokens[1] || 'TGN').slice(0, 3).toUpperCase();
    const evYear = dateTokens[2] || '2027';
    const cleanEvTitle = _v44StripLeadingEmoji(nextEvent.title);

    // Zwarty, jednoliniowy pasek "Oferta dnia • Pro Shop"
    const dealProd = products.find(p => p && p.oldPrice && p.oldPrice > p.price) || products[0];
    let dealStripHTML = '';
    if (dealProd) {
      const dealImg = _v43GetImg(dealProd.name, dealProd.imgUrl);
      const dealFallback = _v43GetFallback(dealProd.name);
      const savings = dealProd.oldPrice && dealProd.oldPrice > dealProd.price ? (dealProd.oldPrice - dealProd.price) : 0;
      const openDealFn = (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage)
        ? `StoreComponent.openProductPage(${Number(dealProd.id)})`
        : `window.app.switchTab('sklep')`;

      dealStripHTML = `
        <div class="tgn-v45-deal" onclick="${openDealFn}">
          <div class="tgn-v45-deal-thumb">
            <img src="${_v43Esc(dealImg)}" alt="${_v43Esc(dealProd.name)}" onerror="this.onerror=null; this.src='${_v43Esc(dealFallback)}';">
          </div>
          <div class="tgn-v45-deal-info">
            <div class="tgn-v45-deal-kicker">
              <span>Oferta dnia • Pro Shop</span>
              ${savings > 0 ? `<span class="tgn-v45-deal-save">-${savings} zł</span>` : ''}
            </div>
            <div class="tgn-v45-deal-name">${_v43Esc(dealProd.name)}</div>
            <div class="tgn-v45-deal-spec">${_v43Esc(dealProd.brand)} • ${_v43Esc(dealProd.spec || dealProd.loft)}</div>
            <div class="tgn-v45-deal-price-inline">
              <strong style="font-size:0.84rem; color:#ffffff;">${dealProd.price} zł</strong>
              ${savings > 0 ? `<span style="font-size:0.68rem; color:#64748b; text-decoration:line-through;">${dealProd.oldPrice} zł</span>` : ''}
            </div>
          </div>
          <div class="tgn-v45-deal-right">
            <div class="tgn-v45-deal-price-desk">
              ${savings > 0 ? `<span style="display:block; font-size:0.66rem; color:#64748b; text-decoration:line-through;">${dealProd.oldPrice} zł</span>` : ''}
              <strong style="font-size:0.96rem; color:#ffffff;">${dealProd.price} zł</strong>
            </div>
            <span class="tgn-v45-deal-arrow">${_v42Icons.chevron}</span>
          </div>
        </div>
      `;
    }

    // 6 głównych działów
    const dockModules = [
      { tab: 'sklep', tone: 'tone-green', icon: _v42Icons.shop, title: 'Pro Shop & CPO', sub: `${products.length} ofert` },
      { tab: 'marketplace', tone: 'tone-gold', icon: _v42Icons.market, title: 'Giełda C2C', sub: 'Ogłoszenia graczy' },
      { tab: 'forum', tone: 'tone-blue', icon: _v42Icons.forum, title: 'Forum Golfowe', sub: `${forumPosts.length} tematów` },
      { tab: 'profile', tone: 'tone-gold', icon: _v42Icons.bag, title: 'Moja Torba 3D', sub: `${bagCount}/14 kijów` },
      { tab: 'pola', tone: 'tone-green', icon: _v42Icons.flag, title: 'Pola w Polsce', sub: '25 obiektów' },
      { tab: 'cpo', tone: 'tone-blue', icon: _v42Icons.trade, title: 'Skup CPO', sub: 'Wycena kijów' }
    ];

    const dockHTML = dockModules.map(m => `
      <div class="tgn-v42-dock-item ${m.tone}" onclick="window.app.switchTab('${m.tab}')">
        <span class="tgn-v42-dock-ico">${m.icon}</span>
        <div class="tgn-v42-dock-txt">
          <strong>${m.title}</strong>
          <span>${m.sub}</span>
        </div>
      </div>
    `).join('');

    // Pozioma karuzela Wyróżnionych ogłoszeń C2C (przewijana w prawo)
    const featuredC2cHTML = featuredAds.slice(0, 10).map(ad => {
      const imgUrl = _v43GetImg(ad.title, ad.imgUrl);
      const fallbackUrl = _v43GetFallback(ad.title);
      const safeSellerJs = String(ad.seller || 'Sprzedawca').replace(/['"\\]/g, '');

      return `
        <div class="tgn-v45-c2c-card" onclick="window.app.switchTab('marketplace')">
          <div>
            <div class="tgn-v42-img-box">
              <img src="${_v43Esc(imgUrl)}" alt="${_v43Esc(ad.title)}" onerror="this.onerror=null; this.src='${_v43Esc(fallbackUrl)}';">
              <span class="tgn-v42-badge-prom">Wyróżnione</span>
              ${isAdmin ? `<button type="button" class="tgn-v42-unpin-btn" onclick="event.stopPropagation(); window.HomeFeaturedC2C.removeAd(${Number(ad.id)})">✕ Odepnij</button>` : ''}
            </div>
            <div class="tgn-v42-item-meta">
              <span>${_v43Esc(ad.category || 'Sprzęt')}</span>
              <span style="color:#94a3b8; font-weight:600;">${_v43Esc(ad.cond || '9/10')}</span>
            </div>
            <div class="tgn-v42-item-name">${_v43Esc(ad.title)}</div>
            <div class="tgn-v42-seller-line">${_v43Esc(ad.seller || 'Gracz TGN')} • ${_v43Esc(ad.city || 'Polska')}</div>
          </div>
          <div class="tgn-v42-item-foot">
            <strong style="font-size:0.86rem; color:var(--gold);">${ad.price || 0} zł</strong>
            <button type="button" class="tgn-v42-chat-mini" onclick="event.stopPropagation(); window.app.openChat('${safeSellerJs}')">Napisz</button>
          </div>
        </div>
      `;
    }).join('');

    // Feed Forum (3 ostatnie wpisy)
    const borderColors = { EQUIPMENT: '#4ade80', COURSES: '#38bdf8', TECHNIQUE: '#facc15' };
    const forumRowsHTML = forumPosts.slice(0, 3).map(post => {
      const accentColor = borderColors[post.catKey] || '#38bdf8';
      const cleanCat = _v44StripLeadingEmoji(post.category || 'Społeczność');
      return `
        <div class="tgn-v44-forum-row" style="border-left-color:${accentColor};" onclick="window.app.switchTab('forum')">
          <div class="tgn-v44-forum-body">
            <div class="tgn-v44-forum-title">${_v43Esc(post.title)}</div>
            <div class="tgn-v44-forum-sub">${_v43Esc(cleanCat)} • ${_v43Esc(post.date || 'Dzisiaj')}</div>
          </div>
          <div class="tgn-v44-forum-right">
            <span class="tgn-v44-reply-pill">${(post.comments || []).length} odp.</span>
            ${_v42Icons.chevron}
          </div>
        </div>
      `;
    }).join('');

    setTimeout(() => window.FloatingAiWidget && window.FloatingAiWidget.sync(), 20);

    return `
      <section class="panel-3d tgn-v42-shell">
        
        <!-- 1. Hero z kompaktową wyszukiwarką -->
        <div class="tgn-v42-hero">
          <div>
            <span class="tgn-v42-eyebrow">TGN Global Golf</span>
            <h1 class="tgn-v42-title">Witaj, ${_v43Esc(firstName)}</h1>
          </div>
          <div class="tgn-v42-search-wrap">
            <div class="tgn-v42-search">
              ${_v42Icons.search}
              <input type="text" id="homeQuickSearch" placeholder="Szukaj sprzętu (np. Qi10, Vokey, Pro V1)..." onkeypress="if(event.key==='Enter'){ window.app.quickSearchFromHome(); }">
              <button type="button" onclick="window.app.quickSearchFromHome()">Szukaj</button>
            </div>
          </div>
        </div>

        <!-- 2. Pasek 6 działów -->
        <div class="tgn-v42-dock">
          ${dockHTML}
        </div>

        <!-- 3. Smukły pasek Oferty Dnia -->
        ${dealStripHTML}

        <!-- 4. Wyróżnione na Giełdzie C2C (1 pasek przewijany w prawo) -->
        <div class="tgn-v45-c2c-head">
          <div class="tgn-v45-c2c-title">
            <h3>Wyróżnione na Giełdzie C2C</h3>
          </div>
          <div class="tgn-v45-c2c-controls">
            <button type="button" class="tgn-v42-promote-btn" onclick="window.HomeFeaturedC2C.openModal('NEW')">
              + Wyróżnij
            </button>
            <div class="tgn-v45-nav-arrows">
              <button type="button" class="tgn-v45-nav-btn" aria-label="Przewiń w lewo" onclick="window.HomeFeaturedC2C.scrollTrack(-1)">${_v42Icons.chevronLeft}</button>
              <button type="button" class="tgn-v45-nav-btn" aria-label="Przewiń w prawo" onclick="window.HomeFeaturedC2C.scrollTrack(1)">${_v42Icons.chevron}</button>
            </div>
            <button type="button" class="tgn-v42-sec-link" style="color:var(--gold);" onclick="window.app.switchTab('marketplace')">
              Giełda ${_v42Icons.arrow}
            </button>
          </div>
        </div>
        <div class="tgn-v45-c2c-track" id="tgnC2cCarousel">
          ${featuredC2cHTML}
        </div>

        <!-- 5. Forum + Kalendarz 2027 -->
        <div class="tgn-v44-bottom">
          <div class="tgn-v44-forum-box">
            <div>
              <div class="tgn-v44-card-head">
                <span class="tgn-v44-card-head-title">
                  <span style="color:var(--blue); display:inline-flex;">${_v42Icons.forum}</span>
                  Ostatnio na forum
                </span>
                <button type="button" class="tgn-v42-sec-link" style="color:var(--blue);" onclick="window.app.switchTab('forum')">
                  Wszystkie ${_v42Icons.arrow}
                </button>
              </div>
              <div class="tgn-v44-forum-list">
                ${forumRowsHTML}
              </div>
            </div>
          </div>

          <div class="tgn-v44-event-card" onclick="window.app.switchTab('wydarzenia')">
            <div>
              <div class="tgn-v44-card-head">
                <span class="tgn-v44-card-head-title">
                  <span style="color:var(--blue); display:inline-flex;">${_v42Icons.calendar}</span>
                  Kalendarz 2027
                </span>
                <span class="tgn-v44-spots-pill">${nextEvent.spotsLeft || 0} wolnych miejsc</span>
              </div>

              <div class="tgn-v44-event-main">
                <div class="tgn-v44-date-tile">
                  <div class="tgn-v44-date-month">${_v43Esc(evMonth)}</div>
                  <div class="tgn-v44-date-day">${_v43Esc(evDay)}</div>
                  <div class="tgn-v44-date-year">${_v43Esc(evYear)}</div>
                </div>
                <div class="tgn-v44-event-info">
                  <h4 class="tgn-v44-event-title">${_v43Esc(cleanEvTitle)}</h4>
                  <div class="tgn-v44-event-loc">
                    ${_v42Icons.pin}
                    <span>${_v43Esc(nextEvent.location)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button type="button" class="tgn-v44-event-cta">
              Harmonogram i zapisy ${_v42Icons.arrow}
            </button>
          </div>
        </div>

      </section>
    `;
  }
};
