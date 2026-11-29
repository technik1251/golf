/* =========================================================================
   GŁÓWNY KONTROLER APLIKACJI TGN v53.0 (js/app.js)
   - Pływający pasek nawigacji 3D dopasowany szerokością i stylem do Hero
   - Wklęsły dok 3D na zakładki + wypukła aktywna pigułka (zero nachodzenia na logo)
   - Pigułka gracza z imieniem i HCP po prawej + wyszukiwarka live + powiadomienia
   - Koszyk widoczny wyłącznie w zakładce Sklep
   ========================================================================= */

(function injectHeader3DV53Styles() {
  ['tgnHeader3DStyles', 'tgnHeader3DV53Styles'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const style = document.createElement('style');
  style.id = 'tgnHeader3DV53Styles';
  style.textContent = `
    /* 1. ZEWNĘTRZNY KONTENER PASKA — NA PC PŁYWAJĄCA RAMKA 3D */
    #tgnMainHeader.tgn-hdr-3d {
      position: sticky !important;
      top: 0 !important;
      z-index: 8400 !important;
      width: 100% !important;
      padding: 0.65rem 1.15rem 0.35rem !important;
      background: linear-gradient(180deg, rgba(4, 11, 8, 0.92) 0%, rgba(4, 11, 8, 0.55) 75%, transparent 100%) !important;
      border: none !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-sizing: border-box !important;
    }

    /* WŁAŚCIWA PŁYWAJĄCA BELKA 3D (DOKŁADNA SZEROKOŚĆ HERO: 1480px) */
    .tgn-hdr-inner {
      max-width: 1480px;
      margin: 0 auto;
      padding: 0.48rem 0.95rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      min-height: 60px;
      box-sizing: border-box;
      border-radius: 18px;
      background:
        radial-gradient(ellipse at 10% 0%, rgba(126, 242, 73, 0.2), transparent 44%),
        radial-gradient(ellipse at 92% 100%, rgba(74, 222, 128, 0.1), transparent 45%),
        linear-gradient(180deg, rgba(18, 40, 29, 0.95) 0%, rgba(8, 20, 15, 0.98) 100%);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(126, 242, 73, 0.28);
      border-top-color: rgba(190, 255, 165, 0.42);
      box-shadow:
        0 18px 40px -8px rgba(0, 0, 0, 0.88),
        0 4px 0 rgba(3, 10, 7, 0.96),
        inset 0 1.5px 1px rgba(255, 255, 255, 0.22),
        inset 0 -1px 0 rgba(126, 242, 73, 0.12);
    }

    /* 2. LOGO 3D — SZTYWNE, NIGDY NIE NACHODZI NA NAWIGACJĘ */
    .tgn-hdr-logo {
      display: inline-flex;
      align-items: center;
      gap: 0.58rem;
      cursor: pointer;
      flex-shrink: 0;
      user-select: none;
      position: relative;
      z-index: 4;
      padding-right: 0.35rem;
      white-space: nowrap;
      transition: transform 0.18s ease;
    }
    .tgn-hdr-logo:hover { transform: translateY(-1px); }
    .tgn-hdr-emblem {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: radial-gradient(circle at 30% 25%, rgba(163, 255, 110, 0.36), rgba(10, 34, 20, 0.96));
      border: 1.5px solid rgba(126, 242, 73, 0.62);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow:
        0 6px 14px rgba(0, 0, 0, 0.65),
        0 0 14px rgba(126, 242, 73, 0.26),
        inset 0 1.5px 2px rgba(255, 255, 255, 0.42);
      flex-shrink: 0;
    }
    .tgn-hdr-brand {
      display: flex;
      flex-direction: column;
      line-height: 1.02;
      white-space: nowrap;
    }
    .tgn-hdr-brand strong {
      font-size: 1.2rem;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 0.6px;
      color: #ffffff;
      text-shadow: 0 3px 10px rgba(0, 0, 0, 0.75);
    }
    .tgn-hdr-brand span {
      font-size: 0.52rem;
      font-weight: 800;
      letter-spacing: 1.45px;
      color: #a3ff6e;
      margin-top: 2px;
      white-space: nowrap;
      text-shadow: 0 0 10px rgba(126, 242, 73, 0.45);
    }

    /* 3. ŚRODKOWY WKLĘSŁY DOK 3D NA ZAKŁADKI */
    #mainNav.tgn-hdr-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.16rem;
      padding: 4px !important;
      margin: 0 auto !important;
      background: rgba(3, 10, 7, 0.76) !important;
      border: 1px solid rgba(126, 242, 73, 0.16) !important;
      border-bottom-color: rgba(255, 255, 255, 0.1) !important;
      border-radius: 999px !important;
      box-shadow:
        inset 0 3px 9px rgba(0, 0, 0, 0.82),
        0 1px 0 rgba(255, 255, 255, 0.08) !important;
      overflow: visible !important;
      flex: 0 1 auto;
      min-width: 0;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 0.36rem;
      background: transparent !important;
      border: 1px solid transparent !important;
      color: #cbd5e1 !important;
      padding: 0.42rem 0.72rem !important;
      border-radius: 999px !important;
      font-size: 0.76rem !important;
      font-weight: 700 !important;
      cursor: pointer;
      white-space: nowrap;
      transition: color 0.16s, background 0.16s, transform 0.16s, box-shadow 0.16s !important;
      box-shadow: none !important;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn svg {
      color: #94a3b8;
      flex-shrink: 0;
      transition: color 0.16s;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn:hover {
      color: #ffffff !important;
      background: rgba(126, 242, 73, 0.11) !important;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn:hover svg {
      color: #7ef249;
    }

    /* Wypukła, świecąca aktywna pigułka 3D wewnątrz doku */
    #mainNav.tgn-hdr-nav .tgn-nav-btn.active,
    #mainNav.tgn-hdr-nav .tgn-more-trigger.has-active {
      color: #041d0a !important;
      font-weight: 900 !important;
      background: linear-gradient(180deg, #a3ff6e 0%, #6ce842 52%, #3bc224 100%) !important;
      border-color: rgba(217, 255, 194, 0.72) !important;
      box-shadow:
        0 6px 16px rgba(88, 224, 54, 0.42),
        0 2px 0 #1f6e13,
        inset 0 1.5px 1px rgba(255, 255, 255, 0.7) !important;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn.active svg,
    #mainNav.tgn-hdr-nav .tgn-more-trigger.has-active svg {
      color: #041d0a !important;
      filter: none !important;
    }
    #mainNav.tgn-hdr-nav .tgn-nav-btn.active::after,
    #mainNav.tgn-hdr-nav .tgn-more-trigger.has-active::after {
      display: none !important;
    }

    .tgn-mob-only-tab { display: none !important; }
    .tgn-nav-more-wrap { position: relative; }

    /* 4. PRAWA STRONA: WYSZUKIWARKA + KOSZYK (SKLEP) + DZWONEK + PIGUŁKA GRACZA */
    .tgn-hdr-right {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-shrink: 0;
      position: relative;
      z-index: 4;
    }
    .tgn-hdr-guest-tag {
      font-size: 0.72rem;
      color: #a3ff6e;
      font-weight: 700;
      padding: 0.34rem 0.8rem;
      border-radius: 999px;
      background: rgba(126, 242, 73, 0.1);
      border: 1px solid rgba(126, 242, 73, 0.3);
    }

    .tgn-hdr-search-wrap { position: relative; display: flex; align-items: center; }
    .tgn-hdr-search-box {
      display: flex;
      align-items: center;
      gap: 0.3rem;
      width: 175px;
      background: rgba(3, 10, 7, 0.86);
      border: 1px solid rgba(126, 242, 73, 0.22);
      border-radius: 999px;
      padding: 0.22rem 0.28rem 0.22rem 0.78rem;
      box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.1);
      transition: width 0.22s ease, border-color 0.2s, box-shadow 0.2s;
    }
    .tgn-hdr-search-box:focus-within {
      width: 225px;
      border-color: rgba(126, 242, 73, 0.72);
      box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.8), 0 0 14px rgba(126, 242, 73, 0.24);
    }
    .tgn-hdr-search-box input {
      flex: 1; background: transparent; border: none; color: #f8fafc;
      font-size: 0.73rem; outline: none; min-width: 0;
    }
    .tgn-hdr-search-box input::placeholder { color: #64748b; }
    .tgn-hdr-search-btn {
      width: 26px; height: 26px; border-radius: 50%; background: transparent; border: none;
      color: #94a3b8; display: flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0; transition: color 0.18s;
    }
    .tgn-hdr-search-btn:hover { color: #7ef249; }

    .tgn-hdr-icon-btn {
      position: relative;
      width: 36px; height: 36px; border-radius: 12px;
      background: linear-gradient(180deg, rgba(24, 52, 38, 0.92), rgba(8, 20, 14, 0.96));
      border: 1px solid rgba(126, 242, 73, 0.28);
      border-top-color: rgba(190, 255, 165, 0.44);
      color: #e2e8f0;
      display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.55), 0 2px 0 rgba(3, 10, 7, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.24);
      transition: transform 0.16s, border-color 0.16s, color 0.16s;
    }
    .tgn-hdr-icon-btn:hover { transform: translateY(-1px); border-color: #7ef249; color: #a3ff6e; }
    .tgn-hdr-mob-search-btn { display: none; }

    .tgn-notif-badge {
      position: absolute; top: -4px; right: -4px; min-width: 17px; height: 17px;
      padding: 0 4px; border-radius: 999px;
      background: linear-gradient(180deg, #f87171, #dc2626);
      color: #ffffff; font-size: 0.58rem; font-weight: 900;
      display: flex; align-items: center; justify-content: center;
      border: 1.5px solid #091811; box-shadow: 0 2px 8px rgba(220, 38, 38, 0.65);
    }

    .tgn-hdr-cart-pill {
      display: none; align-items: center; gap: 5px;
      background: linear-gradient(180deg, rgba(96, 74, 16, 0.88), rgba(44, 32, 6, 0.96));
      border: 1px solid rgba(250, 204, 21, 0.6); color: #fde047;
      border-radius: 12px; padding: 0.38rem 0.72rem; font-size: 0.72rem; font-weight: 800;
      cursor: pointer; white-space: nowrap;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.5), 0 2px 0 rgba(25, 18, 3, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.26);
      transition: transform 0.16s;
    }
    .tgn-hdr-cart-pill:hover { transform: translateY(-1px); }

    /* Osobista pigułka gracza 3D (Awatar + Imię + HCP) */
    .tgn-hdr-profile-wrap, .tgn-hdr-notif-wrap { position: relative; }
    .tgn-hdr-avatar-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background: linear-gradient(180deg, rgba(24, 52, 38, 0.92), rgba(8, 20, 14, 0.97));
      border: 1px solid rgba(126, 242, 73, 0.34);
      border-top-color: rgba(190, 255, 165, 0.5);
      border-radius: 13px;
      padding: 3px 9px 3px 4px;
      cursor: pointer;
      color: #cbd5e1;
      box-shadow:
        0 6px 16px rgba(0, 0, 0, 0.58),
        0 2px 0 rgba(3, 10, 7, 0.95),
        inset 0 1px 1px rgba(255, 255, 255, 0.26);
      transition: transform 0.16s, border-color 0.16s;
    }
    .tgn-hdr-avatar-btn:hover { transform: translateY(-1px); border-color: #7ef249; }
    .tgn-hdr-avatar-ring {
      position: relative; width: 30px; height: 30px; border-radius: 9px;
      overflow: hidden; border: 1.5px solid #7ef249; background: #142c20; flex-shrink: 0;
    }
    .tgn-hdr-avatar-ring.is-admin { border-color: #facc15; }
    .tgn-hdr-avatar-ring img { width: 100%; height: 100%; object-fit: cover; }
    .tgn-hdr-online-dot {
      position: absolute; bottom: 0; right: 0; width: 8px; height: 8px;
      border-radius: 50%; background: #7ef249; border: 1.5px solid #091811;
    }
    .tgn-hdr-user-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1.1;
      text-align: left;
    }
    .tgn-hdr-user-meta strong {
      font-size: 0.72rem;
      font-weight: 800;
      color: #ffffff;
      white-space: nowrap;
    }
    .tgn-hdr-user-meta span {
      font-size: 0.58rem;
      font-weight: 800;
      color: #a3ff6e;
      letter-spacing: 0.3px;
      white-space: nowrap;
    }
    .tgn-hdr-user-meta span.admin-tag { color: #facc15; }

    /* SZKLANE MENU ROZWIJANE 3D */
    .tgn-hdr-dropdown {
      position: absolute; top: calc(100% + 10px); right: 0; min-width: 235px;
      background: linear-gradient(168deg, rgba(17, 38, 28, 0.98), rgba(6, 15, 11, 0.99));
      border: 1px solid rgba(126, 242, 73, 0.36); border-top-color: rgba(190, 255, 165, 0.5);
      border-radius: 16px; padding: 0.45rem; display: none; flex-direction: column; gap: 0.22rem;
      z-index: 9200;
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.9), 0 4px 0 rgba(3, 10, 7, 0.98), inset 0 1px 1px rgba(255, 255, 255, 0.22);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    }
    .tgn-hdr-dropdown.open { display: flex; }

    .tgn-dd-item {
      width: 100%; background: transparent; border: 1px solid transparent; color: #e2e8f0;
      padding: 0.52rem 0.7rem; border-radius: 10px; font-size: 0.76rem; font-weight: 700;
      display: flex; align-items: center; gap: 0.55rem; cursor: pointer; text-align: left; transition: 0.16s;
    }
    .tgn-dd-item svg { color: #7ef249; flex-shrink: 0; }
    .tgn-dd-item:hover { background: rgba(126, 242, 73, 0.13); border-color: rgba(126, 242, 73, 0.3); color: #ffffff; }
    .tgn-dd-item.active { background: rgba(126, 242, 73, 0.18); color: #a3ff6e; }
    .tgn-dd-item.tgn-dd-admin { color: #fde047; }
    .tgn-dd-item.tgn-dd-admin svg { color: #facc15; }
    .tgn-dd-item.danger { color: #fca5a5; }
    .tgn-dd-item.danger svg { color: #f87171; }
    .tgn-dd-item.danger:hover { background: rgba(239, 68, 68, 0.16); border-color: rgba(239, 68, 68, 0.35); }
    .tgn-dd-head { padding: 0.5rem 0.65rem 0.55rem; border-bottom: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 0.2rem; }
    .tgn-dd-sep { height: 1px; background: rgba(255, 255, 255, 0.08); margin: 0.25rem 0.35rem; }

    .tgn-notif-row {
      padding: 0.5rem 0.6rem; border-radius: 10px; background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05); cursor: pointer; transition: 0.16s;
    }
    .tgn-notif-row:hover { background: rgba(126, 242, 73, 0.1); border-color: rgba(126, 242, 73, 0.3); }
    .tgn-notif-row strong { display: block; font-size: 0.73rem; color: #f8fafc; margin-bottom: 2px; }
    .tgn-notif-row span { display: block; font-size: 0.65rem; color: #94a3b8; line-height: 1.3; }

    .tgn-search-results {
      position: absolute; top: calc(100% + 10px); right: 0; width: 310px; max-height: 330px;
      overflow-y: auto; background: linear-gradient(168deg, rgba(17, 38, 28, 0.98), rgba(6, 15, 11, 0.99));
      border: 1px solid rgba(126, 242, 73, 0.4); border-radius: 16px; padding: 0.45rem;
      display: none; flex-direction: column; gap: 0.25rem; z-index: 9300;
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.92);
    }
    .tgn-sres-row {
      padding: 0.48rem 0.6rem; border-radius: 9px; cursor: pointer;
      display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; transition: 0.15s;
    }
    .tgn-sres-row:hover { background: rgba(126, 242, 73, 0.14); }
    .tgn-sres-tag {
      font-size: 0.56rem; font-weight: 800; text-transform: uppercase;
      padding: 2px 6px; border-radius: 5px; background: rgba(126, 242, 73, 0.16); color: #a3ff6e; flex-shrink: 0;
    }
    .tgn-sres-tag.gold { background: rgba(250, 204, 21, 0.18); color: #fde047; }
    .tgn-sres-tag.blue { background: rgba(56, 189, 248, 0.18); color: #7dd3fc; }

    .tgn-mob-search-bar { padding: 0.55rem 0.75rem 0.65rem; border-top: 1px solid rgba(255, 255, 255, 0.06); }
    .tgn-search-results-mob {
      margin-top: 0.45rem; background: rgba(4, 12, 8, 0.94);
      border: 1px solid rgba(126, 242, 73, 0.28); border-radius: 12px;
      padding: 0.35rem; max-height: 240px; overflow-y: auto;
    }

    /* COMPACT DESKTOP (920px – 1180px, np. tryb "Wersja na komputer" 980px) */
    @media (max-width: 1180px) and (min-width: 920px) {
      #tgnMainHeader.tgn-hdr-3d { padding: 0.5rem 0.75rem 0.25rem !important; }
      .tgn-hdr-inner { padding: 0.4rem 0.7rem; gap: 0.5rem; min-height: 54px; border-radius: 15px; }
      .tgn-hdr-emblem { width: 32px; height: 32px; border-radius: 9px; }
      .tgn-hdr-emblem svg { width: 19px; height: 19px; }
      .tgn-hdr-brand strong { font-size: 1.02rem; }
      .tgn-hdr-brand span { font-size: 0.46rem; letter-spacing: 1px; }
      #mainNav.tgn-hdr-nav { gap: 0.08rem; padding: 3px !important; }
      #mainNav.tgn-hdr-nav .tgn-nav-btn { padding: 0.36rem 0.5rem !important; font-size: 0.7rem !important; gap: 0.26rem; }
      #mainNav.tgn-hdr-nav .tgn-nav-btn svg { width: 13px; height: 13px; }
      .tgn-hdr-search-box { width: 122px; padding-left: 0.6rem; }
      .tgn-hdr-search-box:focus-within { width: 170px; }
      .tgn-hdr-search-box input { font-size: 0.68rem; }
      .tgn-hdr-icon-btn { width: 32px; height: 32px; border-radius: 10px; }
      .tgn-hdr-avatar-btn { padding: 2px 7px 2px 3px; border-radius: 10px; }
      .tgn-hdr-avatar-ring { width: 26px; height: 26px; border-radius: 7px; }
      .tgn-hdr-user-meta strong { font-size: 0.66rem; }
      .tgn-hdr-user-meta span { font-size: 0.54rem; }
    }

    /* TELEFON & TABLET (<= 919px) */
    @media (max-width: 919px) {
      #tgnMainHeader.tgn-hdr-3d {
        padding: 0 !important;
        background: transparent !important;
      }
      .tgn-hdr-inner {
        flex-wrap: wrap;
        border-radius: 0 0 16px 16px;
        border-left: none;
        border-right: none;
        border-top: none;
        padding: 0.48rem 0.72rem 0.45rem;
        gap: 0.45rem;
        min-height: auto;
      }
      .tgn-hdr-logo { order: 1; padding-right: 0; }
      .tgn-hdr-right { order: 2; gap: 0.4rem; }
      .tgn-hdr-search-wrap { display: none !important; }
      .tgn-hdr-mob-search-btn { display: inline-flex; }
      .tgn-hdr-user-meta { display: none; }

      .tgn-hdr-emblem { width: 33px; height: 33px; border-radius: 10px; }
      .tgn-hdr-emblem svg { width: 19px; height: 19px; }
      .tgn-hdr-brand strong { font-size: 1.08rem; }
      .tgn-hdr-brand span { font-size: 0.48rem; letter-spacing: 1.2px; }
      .tgn-hdr-icon-btn { width: 33px; height: 33px; border-radius: 10px; }
      .tgn-hdr-avatar-btn { padding: 2px 6px 2px 2px; border-radius: 10px; }
      .tgn-hdr-avatar-ring { width: 27px; height: 27px; border-radius: 8px; }

      /* Dolny wiersz zakładek na telefonie — wklęsły dok przewijany w bok */
      #mainNav.tgn-hdr-nav {
        order: 3;
        flex: 0 0 100%;
        width: 100%;
        justify-content: flex-start;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        gap: 0.25rem;
        padding: 3px !important;
        border-radius: 12px !important;
        margin-top: 0.15rem !important;
      }
      #mainNav.tgn-hdr-nav::-webkit-scrollbar { display: none; }
      #mainNav.tgn-hdr-nav .tgn-nav-btn {
        padding: 0.34rem 0.66rem !important;
        font-size: 0.71rem !important;
        border-radius: 9px !important;
      }
      .tgn-nav-more-wrap { display: none !important; }
      .tgn-mob-only-tab { display: inline-flex !important; }
      .tgn-mob-admin-tab {
        color: #fde047 !important;
        border-color: rgba(250, 204, 21, 0.4) !important;
        background: rgba(250, 204, 21, 0.12) !important;
      }
    }
  `;
  document.head.appendChild(style);
})();

window.DefaultUser = window.DefaultUser || {
  name: "Marek Kowalski",
  email: "marek.kowalski@tgngolf.pl",
  hcp: 12.4,
  level: "Średniozaawansowany",
  city: "Warszawa",
  swingSpeed: "96 mph",
  lastRound: "82 (Modry Las)",
  role: "CLIENT"
};

window.ensureAllPortalDataReady = function() {
  if (typeof AppData !== 'undefined') {
    window.AppData = AppData;
  } else if (typeof window.AppData === 'undefined') {
    window.AppData = {
      user: { ...window.DefaultUser },
      cart: [], storeProducts: [], forumPosts: [], events2027: [], bag: [], chatMessages: []
    };
  }

  if (!window.AppData.user || typeof window.AppData.user !== 'object') {
    window.AppData.user = { ...window.DefaultUser };
  }

  if (typeof StoreComponent !== 'undefined' && StoreComponent.ensureStoreDataInitialized) {
    try { StoreComponent.ensureStoreDataInitialized(); } catch (e) { console.error(e); }
  }

  if (!window.AppData.homeHubState) {
    window.AppData.homeHubState = {
      activeMode: 'AI',
      aiMessages: [
        {
          sender: "TGN AI",
          type: "bot",
          text: "Cześć! Pomogę Ci dobrać sprzęt pod Twój swing, sprawdzić okazje CPO albo policzyć dopłatę w Trade-In."
        }
      ]
    };
  }

  if (!Array.isArray(window.AppData.chatMessages) || window.AppData.chatMessages.length === 0) {
    window.AppData.chatMessages = [
      { sender: "Tomek_PGA (Support)", text: "Witamy na czacie TGN! W czym możemy dziś pomóc?", type: "incoming" },
      { sender: "Janusz_G (HCP 9.4)", text: "Ktoś gra w weekend na Modrym Lesie lub w Binowie?", type: "incoming" }
    ];
  }

  if (!Array.isArray(window.AppData.forumPosts) || window.AppData.forumPosts.length === 0) {
    window.AppData.forumPosts = [
      {
        id: 501, pinned: true, catKey: "EQUIPMENT", category: "Sprzęt & Fitting",
        title: "TaylorMade Qi10 Max vs Ping G430 Max 10K – testy przy 95-100 mph",
        author: "Tomek_PGA_Fitter", badge: "PRO FITTER", badgeClass: "badge-pro",
        date: "Dzisiaj", views: "1 420", likes: 38,
        content: "Przetestowaliśmy oba drivery 10K MOI na 25 graczach z HCP 8-18.",
        comments: [{ author: "Marek_WWA", badge: "HCP 12.4", badgeClass: "badge-vet", date: "Dzisiaj", text: "U mnie Qi10 dał +6m carry!" }]
      },
      {
        id: 502, pinned: false, catKey: "COURSES", category: "Pola w Polsce",
        title: "Stan greenów na Modrym Lesie i Binowo Park – raport (10.5 ft)",
        author: "Krzysztof_Szczecin", badge: "HCP 8.2", badgeClass: "badge-og",
        date: "Wczoraj", views: "890", likes: 24,
        content: "Greeny są w turniejowej kondycji.",
        comments: [{ author: "Anna_Golf", badge: "HCP 16.0", badgeClass: "badge-vet", date: "Wczoraj", text: "Potwierdzam!" }]
      },
      {
        id: 503, pinned: false, catKey: "TECHNIQUE", category: "Technika & WHS",
        title: "Jak zamknąć lukę między PW (43°) a SW (56°)? Dobór Gap Wedge 52°",
        author: "Michal_Coach", badge: "PGA COACH", badgeClass: "badge-pro",
        date: "2 dni temu", views: "640", likes: 19,
        content: "Brak kija 50-52° kosztuje średnio 3 uderzenia na rundę.",
        comments: []
      }
    ];
  }

  try {
    const savedForum = localStorage.getItem('tgn_forum_posts_db');
    if (savedForum) {
      const parsed = JSON.parse(savedForum);
      if (Array.isArray(parsed) && parsed.length > 0) window.AppData.forumPosts = parsed;
    }
    const savedCart = localStorage.getItem('tgn_persistent_cart');
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) window.AppData.cart = parsedCart;
    }
    const savedBag = localStorage.getItem('tgn_user_bag_v33');
    if (savedBag) {
      const parsedBag = JSON.parse(savedBag);
      if (Array.isArray(parsedBag) && parsedBag.length > 0) window.AppData.bag = parsedBag;
    }
  } catch (e) {}
};

window.saveForumToDB = function() {
  try {
    localStorage.setItem('tgn_forum_posts_db', JSON.stringify(window.AppData.forumPosts || []));
  } catch (e) {}
};

// =========================================================================
// KONTROLER GÓRNEGO PASKA 3D v53.0
// =========================================================================
window.HeaderUI = {
  unreadCount: 3,
  notifications: [
    { id: 1, title: 'Nowa oferta na Giełdzie C2C', desc: 'Scotty Cameron Phantom X 5.5 w Szczecinie (1550 zł)', tab: 'marketplace' },
    { id: 2, title: 'Kalendarz Turniejów 2027', desc: 'Zostało 8 wolnych miejsc na Finał Zimowej Ligi TGN', tab: 'wydarzenia' },
    { id: 3, title: 'Nowa odpowiedź na Forum', desc: 'Tomek_PGA odpowiedział w wątku o driverach 10K MOI', tab: 'forum' }
  ],

  normalizeNavLabels: function() {
    const compactMap = {
      home: 'Start',
      sklep: 'Sklep',
      forum: 'Forum',
      marketplace: 'Giełda',
      profile: 'Torba 3D',
      wydarzenia: 'Kalendarz'
    };
    document.querySelectorAll('#mainNav > .tgn-nav-btn[data-tab]').forEach(btn => {
      const key = btn.dataset.tab;
      if (compactMap[key]) {
        const span = btn.querySelector('span');
        if (span) span.textContent = compactMap[key];
      }
    });
  },

  closeAll: function() {
    ['tgnMoreDropdown', 'tgnNotifDropdown', 'tgnProfileDropdown'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('open');
    });
    ['tgnDeskSearchRes', 'tgnMobSearchRes'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  },

  toggleMenu: function(type) {
    const map = { more: 'tgnMoreDropdown', notif: 'tgnNotifDropdown', profile: 'tgnProfileDropdown' };
    const target = document.getElementById(map[type]);
    if (!target) return;
    const wasOpen = target.classList.contains('open');
    this.closeAll();
    if (!wasOpen) target.classList.add('open');
  },

  toggleMobileSearch: function() {
    const bar = document.getElementById('tgnMobSearchBar');
    if (!bar) return;
    const isHidden = bar.style.display === 'none' || !bar.style.display;
    this.closeAll();
    bar.style.display = isHidden ? 'block' : 'none';
    if (isHidden) {
      const inp = document.getElementById('tgnMobSearchInput');
      if (inp) setTimeout(() => inp.focus(), 40);
    }
  },

  goTab: function(tabName) {
    this.closeAll();
    const mobBar = document.getElementById('tgnMobSearchBar');
    if (mobBar) mobBar.style.display = 'none';
    if (window.app) window.app.switchTab(tabName);
  },

  openNotification: function(tabName) {
    if (this.unreadCount > 0) this.unreadCount -= 1;
    this.closeAll();
    if (window.auth) window.auth.updateHeaderBar();
    if (window.app) window.app.switchTab(tabName);
  },

  markAllRead: function() {
    this.unreadCount = 0;
    this.closeAll();
    if (window.auth) window.auth.updateHeaderBar();
    if (window.app) window.app.showToast('Oznaczono wszystkie powiadomienia jako przeczytane.');
  },

  onSearchInput: function(rawVal, resId) {
    const box = document.getElementById(resId);
    if (!box) return;
    const q = String(rawVal || '').trim().toLowerCase();
    if (q.length < 2) {
      box.style.display = 'none';
      return;
    }

    window.ensureAllPortalDataReady();
    const matches = [];

    (window.AppData.storeProducts || []).forEach(p => {
      if ((p.name + ' ' + p.brand).toLowerCase().includes(q)) {
        matches.push({
          title: p.name, meta: `${p.price} zł`, tag: 'Sklep', tagClass: '',
          action: `window.HeaderUI.openProduct(${Number(p.id)})`
        });
      }
    });

    const c2cAds = (window.HomeFeaturedC2C && window.HomeFeaturedC2C.getAds) ? window.HomeFeaturedC2C.getAds() : [];
    c2cAds.forEach(a => {
      if ((a.title + ' ' + a.city).toLowerCase().includes(q)) {
        matches.push({
          title: a.title, meta: `${a.price} zł • ${a.city}`, tag: 'Giełda', tagClass: 'gold',
          action: `window.HeaderUI.goTab('marketplace')`
        });
      }
    });

    (window.AppData.forumPosts || []).forEach(f => {
      if ((f.title + ' ' + f.category).toLowerCase().includes(q)) {
        matches.push({
          title: f.title, meta: f.date || 'Forum', tag: 'Forum', tagClass: 'blue',
          action: `window.HeaderUI.goTab('forum')`
        });
      }
    });

    if (matches.length === 0) {
      box.innerHTML = `<div style="padding:0.65rem; font-size:0.74rem; color:#94a3b8; text-align:center;">Brak wyników dla „${q}”. Naciśnij Enter, aby szukać w Sklepie.</div>`;
    } else {
      box.innerHTML = matches.slice(0, 6).map(m => `
        <div class="tgn-sres-row" onclick="${m.action}">
          <div style="min-width:0;">
            <strong style="display:block; font-size:0.74rem; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${m.title}</strong>
            <span style="font-size:0.63rem; color:#94a3b8;">${m.meta}</span>
          </div>
          <span class="tgn-sres-tag ${m.tagClass}">${m.tag}</span>
        </div>
      `).join('');
    }
    box.style.display = 'flex';
  },

  openProduct: function(prodId) {
    this.closeAll();
    const mobBar = document.getElementById('tgnMobSearchBar');
    if (mobBar) mobBar.style.display = 'none';
    if (typeof StoreComponent !== 'undefined' && StoreComponent.openProductPage) {
      StoreComponent.openProductPage(prodId);
    } else if (window.app) {
      window.app.switchTab('sklep');
    }
  },

  submitSearch: function(rawVal) {
    const q = String(rawVal || '').trim();
    this.closeAll();
    const mobBar = document.getElementById('tgnMobSearchBar');
    if (mobBar) mobBar.style.display = 'none';
    window.ensureAllPortalDataReady();
    if (window.AppData.storeState) {
      window.AppData.storeState.search = q;
      window.AppData.storeState.category = 'ALL';
      window.AppData.storeState.selectedProductId = null;
    }
    if (window.app) window.app.switchTab('sklep');
  }
};

// Panel Administratora (CMS)
window.AdminDashboardComponent = {
  render: function() {
    window.ensureAllPortalDataReady();
    const orders = JSON.parse(localStorage.getItem('tgn_orders_db') || '[]');
    const subscribers = JSON.parse(localStorage.getItem('tgn_newsletter_list') || '[]');
    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

    const ordersHTML = orders.length === 0 ? `
      <div style="font-size:0.8rem; color:var(--text-muted); padding:1.2rem; background:rgba(0,0,0,0.25); border-radius:10px; border:1px dashed rgba(255,255,255,0.12);">
        Brak złożonych zamówień w bazie. Dodaj dowolny produkt do koszyka w Sklepie i przejdź przez formularz zamówienia.
      </div>
    ` : orders.map((o, idx) => `
      <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:1rem; margin-bottom:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
          <strong style="color:var(--gold); font-size:0.9rem;">Zamówienie #${o.orderId} • ${o.date}</strong>
          <div style="display:flex; gap:0.4rem; align-items:center;">
            <span style="background:rgba(74,222,128,0.18); color:var(--accent); padding:3px 9px; border-radius:6px; font-size:0.72rem; font-weight:700;">${o.status}</span>
            <button type="button" class="btn-mini-tool" onclick="window.app.changeOrderStatus(${idx})">Zmień status</button>
          </div>
        </div>
        <p style="font-size:0.78rem; color:var(--text-main);"><strong>Klient:</strong> ${o.customerName} | <strong>Tel:</strong> ${o.phone} | <strong>E-mail:</strong> ${o.email}</p>
        <p style="font-size:0.76rem; color:var(--text-muted);"><strong>Adres dostawy:</strong> ${o.address} (${o.delivery}) | <strong>Faktura NIP:</strong> ${o.nip}</p>
        <div style="font-size:0.75rem; color:var(--accent); margin-top:0.45rem; background:rgba(0,0,0,0.3); padding:0.5rem 0.75rem; border-radius:8px;">
          <strong>Zakupione pozycje:</strong><br>
          ${(o.items || []).map(i => `• ${i.name} [${i.variant || 'Standard'}] ${i.modeLabel || ''} — ${i.qty || 1} szt. x ${i.price} PLN`).join('<br>')}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem; padding-top:0.4rem; border-top:1px solid rgba(255,255,255,0.06);">
          <span style="font-size:0.72rem; color:var(--text-muted);">Uwagi: ${o.notes}</span>
          <strong style="font-size:1.05rem; color:var(--gold);">Suma: ${o.total} PLN</strong>
        </div>
      </div>
    `).join('');

    return `
      <section class="panel-3d" style="grid-column: 1 / -1; max-width:1220px; width:100%; margin:0 auto; padding:1.35rem; border-color:var(--gold) !important;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.2rem;">
          <h2 style="margin:0; color:var(--gold);">PANEL ADMINISTRATORA SKLEPU & FORUM (TGN CMS)</h2>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; background:var(--accent); color:#052e16;" onclick="window.app.switchTab('sklep'); setTimeout(() => window.StoreComponent && window.StoreComponent.startAddNewProduct(), 60);">
              + Dodaj nowy produkt
            </button>
            <button type="button" class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; border-color:var(--gold); color:var(--gold);" onclick="window.app.exportDatabaseJson()">
              Eksportuj bazę JSON
            </button>
            <label class="btn-action" style="width:auto; margin:0; padding:0.45rem 0.9rem; border-color:#38bdf8; color:#38bdf8; cursor:pointer; display:inline-block;">
              Wgraj bazę JSON
              <input type="file" accept=".json" style="display:none;" onchange="window.app.importDatabaseJson(event)">
            </label>
          </div>
        </div>

        <div class="forum-stats-bar">
          <div><div class="forum-stat-num">${(window.AppData.storeProducts || []).length}</div><div class="forum-stat-lbl">Produktów w katalogu</div></div>
          <div><div class="forum-stat-num" style="color:var(--gold);">${orders.length}</div><div class="forum-stat-lbl">Złożonych zamówień</div></div>
          <div><div class="forum-stat-num">${totalRevenue} PLN</div><div class="forum-stat-lbl">Przychód ze sprzedaży</div></div>
          <div><div class="forum-stat-num" style="color:#38bdf8;">${subscribers.length}</div><div class="forum-stat-lbl">Subskrybentów</div></div>
        </div>

        <h3 style="color:var(--accent); font-size:0.88rem; margin-bottom:0.65rem; text-transform:uppercase;">Lista Zamówień Klientów (${orders.length})</h3>
        ${ordersHTML}

        <h3 style="color:var(--accent); font-size:0.88rem; margin:1.2rem 0 0.65rem; text-transform:uppercase;">Baza adresów E-mail (${subscribers.length})</h3>
        <div style="background:rgba(0,0,0,0.3); padding:0.85rem; border-radius:10px; font-size:0.78rem; color:var(--text-main);">
          ${subscribers.length > 0 ? subscribers.join(' • ') : 'Brak zapisanych subskrybentów.'}
        </div>
      </section>
    `;
  }
};

// Moduł Logowania i Autoryzacji (window.auth)
window.auth = {
  switchAuthMode: function(mode) {
    const loginBtn = document.getElementById('tabLoginBtn');
    const regBtn = document.getElementById('tabRegisterBtn');
    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('registerForm');
    if (loginBtn) loginBtn.classList.toggle('active', mode === 'login');
    if (regBtn) regBtn.classList.toggle('active', mode === 'register');
    if (loginForm) loginForm.style.display = mode === 'login' ? 'block' : 'none';
    if (regForm) regForm.style.display = mode === 'register' ? 'block' : 'none';
  },

  loginDemo: function() { window.auth.loginAsClient(); },

  loginAsClient: function() {
    window.ensureAllPortalDataReady();
    window.AppData.user = { ...window.DefaultUser, role: 'CLIENT' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Witaj w portalu TGN, ' + window.AppData.user.name + '!');
  },

  loginAsAdmin: function() {
    window.ensureAllPortalDataReady();
    window.AppData.user = { ...window.DefaultUser, name: "Właściciel TGN (Admin)", email: "admin@tgngolf.pl", role: 'ADMIN' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Zalogowano w trybie Właściciela / Administratora!');
  },

  handleLogin: function() {
    window.ensureAllPortalDataReady();
    const emailEl = document.getElementById('loginEmail');
    const passEl = document.getElementById('loginPass');
    const email = emailEl ? emailEl.value.trim() : 'marek.kowalski@tgngolf.pl';
    const pass = passEl ? passEl.value.trim() : '********';
    if (!email) {
      window.app.showToast('Wpisz adres e-mail!');
      return;
    }
    const isAdmin = email.toLowerCase().includes('admin') || pass === 'admin123';
    const nameFromEmail = email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
    window.AppData.user = {
      ...window.DefaultUser,
      name: isAdmin ? 'Administrator TGN' : (nameFromEmail || window.DefaultUser.name),
      email: email,
      role: isAdmin ? 'ADMIN' : 'CLIENT'
    };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Witaj w TGN Global Golf, ' + window.AppData.user.name + '!');
  },

  handleRegister: function() {
    window.ensureAllPortalDataReady();
    const name = document.getElementById('regName')?.value.trim() || 'Nowy Gracz';
    const hcp = parseFloat(document.getElementById('regHcp')?.value) || 24.0;
    const city = document.getElementById('regCity')?.value.trim() || 'Warszawa';
    const email = document.getElementById('regEmail')?.value.trim() || 'gracz@tgngolf.pl';

    const level = hcp <= 10 ? 'Zaawansowany' : (hcp <= 20 ? 'Średniozaawansowany' : 'Początkujący');
    window.AppData.user = { ...window.DefaultUser, name, email, hcp, level, city, role: 'CLIENT' };
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.auth.enterApp('Utworzono konto gracza: ' + name);
  },

  toggleAdminRoleQuick: function() {
    window.ensureAllPortalDataReady();
    if (!window.AppData.user) window.AppData.user = { ...window.DefaultUser };
    window.AppData.user.role = window.AppData.user.role === 'ADMIN' ? 'CLIENT' : 'ADMIN';
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.HeaderUI.closeAll();
    window.auth.updateHeaderBar();

    if (window.AppData.user.role === 'ADMIN') {
      window.app.switchTab('admin');
      window.app.showToast('Włączono tryb Administratora – otwarto Panel CMS!');
    } else {
      window.app.switchTab('home');
      window.app.showToast('Przełączono na widok Klienta.');
    }
  },

  enterApp: function(msg) {
    window.ensureAllPortalDataReady();
    if (window.HeaderUI) window.HeaderUI.normalizeNavLabels();

    const authScr = document.getElementById('authScreen');
    const navBar = document.getElementById('mainNav');
    const appCont = document.getElementById('appContainer');
    const footer = document.getElementById('mainFooter');

    if (authScr) authScr.style.display = 'none';
    if (navBar) navBar.style.display = 'flex';
    if (appCont) appCont.style.display = 'grid';
    if (footer) footer.style.display = 'block';

    window.auth.updateHeaderBar();

    const host = window.location.hostname.toLowerCase();
    const hash = window.location.hash.replace('#', '').toLowerCase();

    let startTab = 'home';
    if (host.startsWith('sklep.') || hash === 'sklep') startTab = 'sklep';
    else if (host.startsWith('forum.') || hash === 'forum') startTab = 'forum';
    else if (['home', 'sklep', 'forum', 'profile', 'pola', 'wydarzenia', 'cpo', 'marketplace', 'admin'].includes(hash)) {
      startTab = hash;
    }

    window.app.switchTab(startTab);
    if (msg) window.app.showToast(msg);
  },

  updateHeaderBar: function() {
    window.ensureAllPortalDataReady();
    const u = window.AppData.user || window.DefaultUser;
    const firstName = String(u.name || 'Marek').split(' ')[0];
    const cartCount = (window.AppData.cart || []).reduce((s, i) => s + (i.qty || 1), 0);
    const isAdmin = u.role === 'ADMIN';

    const adminNavBtn = document.getElementById('navAdminBtn');
    if (adminNavBtn) adminNavBtn.style.display = isAdmin ? 'flex' : 'none';
    const adminNavMob = document.getElementById('navAdminBtnMobile');
    if (adminNavMob) adminNavMob.style.display = isAdmin ? 'inline-flex' : 'none';

    const headerInfo = document.getElementById('headerRightInfo');
    if (headerInfo) {
      const notifCount = window.HeaderUI ? window.HeaderUI.unreadCount : 0;
      const notifRows = (window.HeaderUI ? window.HeaderUI.notifications : []).map(n => `
        <div class="tgn-notif-row" onclick="window.HeaderUI.openNotification('${n.tab}')">
          <strong>${n.title}</strong>
          <span>${n.desc}</span>
        </div>
      `).join('');

      headerInfo.innerHTML = `
        <!-- Wyszukiwarka 3D (Desktop) -->
        <div class="tgn-hdr-search-wrap" onclick="event.stopPropagation()">
          <div class="tgn-hdr-search-box">
            <input type="text" id="tgnDeskSearchInput" placeholder="Szukaj..." oninput="window.HeaderUI.onSearchInput(this.value, 'tgnDeskSearchRes')" onkeypress="if(event.key==='Enter'){ window.HeaderUI.submitSearch(this.value); }">
            <button type="button" class="tgn-hdr-search-btn" title="Szukaj" onclick="window.HeaderUI.submitSearch(document.getElementById('tgnDeskSearchInput').value)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
          </div>
          <div id="tgnDeskSearchRes" class="tgn-search-results"></div>
        </div>

        <!-- Lupa mobilna -->
        <button type="button" class="tgn-hdr-icon-btn tgn-hdr-mob-search-btn" title="Szukaj" onclick="event.stopPropagation(); window.HeaderUI.toggleMobileSearch()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>

        <!-- Koszyk (wyłącznie w zakładce Sklep) -->
        <button type="button" id="tgnHeaderCartBtn" class="tgn-hdr-cart-pill" onclick="window.StoreComponent && window.StoreComponent.openCartDrawer()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          <span>Koszyk (${cartCount})</span>
        </button>

        <!-- Powiadomienia 3D -->
        <div class="tgn-hdr-notif-wrap" onclick="event.stopPropagation()">
          <button type="button" class="tgn-hdr-icon-btn" title="Powiadomienia" onclick="window.HeaderUI.toggleMenu('notif')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
            ${notifCount > 0 ? `<span class="tgn-notif-badge">${notifCount}</span>` : ''}
          </button>
          <div id="tgnNotifDropdown" class="tgn-hdr-dropdown" style="min-width:270px;">
            <div class="tgn-dd-head" style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:0.78rem; color:#fff;">Powiadomienia</strong>
              ${notifCount > 0 ? `<button type="button" style="background:none; border:none; color:#7ef249; font-size:0.65rem; font-weight:800; cursor:pointer;" onclick="window.HeaderUI.markAllRead()">Oznacz przeczytane</button>` : `<span style="font-size:0.64rem; color:#64748b;">Wszystko przeczytane</span>`}
            </div>
            ${notifRows}
          </div>
        </div>

        <!-- Pigułka Gracza 3D (Awatar + Imię + HCP) -->
        <div class="tgn-hdr-profile-wrap" onclick="event.stopPropagation()">
          <button type="button" class="tgn-hdr-avatar-btn" title="Konto i ustawienia" onclick="window.HeaderUI.toggleMenu('profile')">
            <span class="tgn-hdr-avatar-ring ${isAdmin ? 'is-admin' : ''}">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=90&q=80" alt="Profil">
              <span class="tgn-hdr-online-dot"></span>
            </span>
            <div class="tgn-hdr-user-meta">
              <strong>${firstName}</strong>
              <span class="${isAdmin ? 'admin-tag' : ''}">${isAdmin ? 'ADMIN' : 'HCP ' + (u.hcp || 12.4)}</span>
            </div>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div id="tgnProfileDropdown" class="tgn-hdr-dropdown">
            <div class="tgn-dd-head">
              <strong style="display:block; font-size:0.82rem; color:#ffffff;">${u.name || 'Golfista'}</strong>
              <span style="display:block; font-size:0.66rem; color:#94a3b8; margin-top:2px;">
                HCP ${u.hcp || 12.4} • <strong style="color:${isAdmin ? '#facc15' : '#7ef249'};">${isAdmin ? 'Tryb: ADMIN' : 'Widok: KLIENT'}</strong>
              </span>
            </div>

            <button type="button" class="tgn-dd-item" onclick="window.HeaderUI.goTab('profile')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>Moje Konto & Torba 3D</span>
            </button>

            <button type="button" class="tgn-dd-item" onclick="window.auth.toggleAdminRoleQuick()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span>${isAdmin ? 'Przełącz na widok KLIENTA' : 'Przełącz na tryb ADMINA'}</span>
            </button>

            ${isAdmin ? `
              <button type="button" class="tgn-dd-item tgn-dd-admin" onclick="window.HeaderUI.goTab('admin')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                <span>Otwórz Panel CMS</span>
              </button>
            ` : ''}

            <div class="tgn-dd-sep"></div>

            <button type="button" class="tgn-dd-item danger" onclick="window.auth.logout()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
              <span>Wyloguj się</span>
            </button>
          </div>
        </div>
      `;
    }

    if (typeof window.StoreComponent !== 'undefined' && window.StoreComponent.syncGlobalCartDrawer) {
      try { window.StoreComponent.syncGlobalCartDrawer(); } catch (e) {}
    }
    if (window.app && typeof window.app.syncCartVisibility === 'function') {
      window.app.syncCartVisibility();
    }
  },

  logout: function() {
    try { localStorage.removeItem('tgn_user'); } catch (e) {}
    window.HeaderUI.closeAll();
    const mobBar = document.getElementById('tgnMobSearchBar');
    if (mobBar) mobBar.style.display = 'none';
    document.getElementById('authScreen').style.display = 'flex';
    document.getElementById('mainNav').style.display = 'none';
    document.getElementById('appContainer').style.display = 'none';
    const footer = document.getElementById('mainFooter');
    if (footer) footer.style.display = 'none';
    const promoOverlay = document.getElementById('tgnGlobalPromoOverlay');
    if (promoOverlay) promoOverlay.style.display = 'none';
    const cartBackdrop = document.getElementById('tgnCartDrawerBackdrop');
    if (cartBackdrop) cartBackdrop.style.display = 'none';
    const fab = document.getElementById('tgnFloatingCartBtn');
    if (fab) fab.style.display = 'none';
    if (window.FloatingAiWidget) window.FloatingAiWidget.sync();
    document.getElementById('headerRightInfo').innerHTML = `<span class="tgn-hdr-guest-tag">Pro Shop & Społeczność</span>`;
    window.app.showToast('Wylogowano z portalu TGN');
  }
};

// Główny router i akcje aplikacji (window.app)
window.app = {
  previewTimer: null,
  currentTab: 'home',

  syncCartVisibility: function() {
    const navEl = document.getElementById('mainNav');
    const isLoggedIn = navEl && navEl.style.display !== 'none';
    const showCart = isLoggedIn && this.currentTab === 'sklep';

    const fab = document.getElementById('tgnFloatingCartBtn');
    if (fab) fab.style.display = showCart ? 'flex' : 'none';

    const hdrCart = document.getElementById('tgnHeaderCartBtn');
    if (hdrCart) hdrCart.style.display = showCart ? 'inline-flex' : 'none';
  },

  quickSearchFromHome: function() {
    const q = document.getElementById('homeQuickSearch')?.value.trim() || '';
    window.HeaderUI.submitSearch(q);
  },

  ensureHomeLoaded: function(callback) {
    if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
      callback();
      return;
    }
    const existing = document.getElementById('tgnDynamicHomeLoader');
    if (existing) return;
    const s = document.createElement('script');
    s.id = 'tgnDynamicHomeLoader';
    s.src = './js/home.js?v=' + Date.now();
    s.onload = () => {
      if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
        callback();
      } else {
        const c = document.getElementById('appContainer');
        if (c) c.innerHTML = '<div class="panel-3d" style="padding:1.2rem; color:#fca5a5;">Plik js/home.js został pobrany, ale nie uruchomił HomeComponent.</div>';
      }
    };
    s.onerror = () => {
      const c = document.getElementById('appContainer');
      if (c) c.innerHTML = '<div class="panel-3d" style="padding:1.2rem; color:#fca5a5;">Nie znaleziono pliku ./js/home.js.</div>';
    };
    document.head.appendChild(s);
  },

  switchTab: function(tabName) {
    window.ensureAllPortalDataReady();
    this.currentTab = tabName;
    if (window.HeaderUI) window.HeaderUI.closeAll();

    const container = document.getElementById('appContainer');
    if (!container) return;

    const promoOverlay = document.getElementById('tgnGlobalPromoOverlay');
    if (promoOverlay && tabName !== 'sklep') promoOverlay.style.display = 'none';

    try {
      if (tabName === 'profile' && typeof ProfileAndBagComponent !== 'undefined') {
        container.style.gridTemplateColumns = "1fr 1.3fr";
        container.innerHTML = ProfileAndBagComponent.render();
      } else {
        container.style.gridTemplateColumns = "1fr";
        if (tabName === 'home') {
          if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
            container.innerHTML = window.HomeComponent.render();
          } else {
            container.innerHTML = '<div class="panel-3d" style="padding:1.5rem; text-align:center; color:var(--text-muted);">Ładowanie Strony Głównej...</div>';
            window.app.ensureHomeLoaded(() => window.app.switchTab('home'));
          }
        }
        else if (tabName === 'sklep' && typeof StoreComponent !== 'undefined') container.innerHTML = StoreComponent.render();
        else if (tabName === 'forum' && typeof ForumComponent !== 'undefined') container.innerHTML = ForumComponent.render();
        else if (tabName === 'pola' && typeof PolishCoursesComponent !== 'undefined') container.innerHTML = PolishCoursesComponent.render();
        else if (tabName === 'wydarzenia' && typeof Events2027Component !== 'undefined') container.innerHTML = Events2027Component.render();
        else if (tabName === 'cpo' && typeof CpoComponent !== 'undefined') container.innerHTML = CpoComponent.render();
        else if (tabName === 'marketplace' && typeof MarketplaceComponent !== 'undefined') container.innerHTML = MarketplaceComponent.render();
        else if (tabName === 'admin') container.innerHTML = window.AdminDashboardComponent.render();
        else if (tabName === 'chat' && typeof ChatComponent !== 'undefined') {
          container.innerHTML = ChatComponent.render();
          setTimeout(window.app.scrollChatToBottom, 50);
        } else if (window.HomeComponent && typeof window.HomeComponent.render === 'function') {
          container.innerHTML = window.HomeComponent.render();
        }
      }
    } catch (err) {
      console.error('Błąd renderowania zakładki:', err);
      container.innerHTML = `
        <div class="panel-3d" style="padding:1.3rem; max-width:640px; margin:1rem auto; border-color:#f87171 !important;">
          <strong style="color:#fca5a5; display:block; margin-bottom:0.4rem;">Wystąpił błąd podczas wyświetlania zakładki (${tabName})</strong>
          <p style="font-size:0.76rem; color:var(--text-muted); margin-bottom:0.8rem;">Szczegóły: ${err.message}</p>
          <button type="button" class="btn-mini-tool" style="border-color:var(--accent); color:var(--accent);" onclick="location.reload();">
            Odśwież stronę
          </button>
        </div>
      `;
    } finally {
      document.querySelectorAll('#mainNav [data-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
      const moreTrigger = document.getElementById('tgnMoreToggleBtn');
      if (moreTrigger) {
        moreTrigger.classList.toggle('has-active', ['pola', 'cpo', 'chat', 'admin'].includes(tabName));
      }
      if (typeof StoreComponent !== 'undefined' && StoreComponent.syncGlobalCartDrawer) {
        try { StoreComponent.syncGlobalCartDrawer(); } catch (e) {}
      }
      window.app.syncCartVisibility();
      if (window.FloatingAiWidget && typeof window.FloatingAiWidget.sync === 'function') {
        try { window.FloatingAiWidget.sync(); } catch (e) {}
      }
    }
  },

  changeOrderStatus: function(orderIdx) {
    try {
      const orders = JSON.parse(localStorage.getItem('tgn_orders_db') || '[]');
      if (!orders[orderIdx]) return;
      const statuses = ['Opłacone (W przygotowaniu)', 'Wysłane Kurierem DPD', 'Gotowe do odbioru (TrackMan)', 'Zrealizowane ✓'];
      const currIdx = statuses.indexOf(orders[orderIdx].status);
      orders[orderIdx].status = statuses[(currIdx + 1) % statuses.length];
      localStorage.setItem('tgn_orders_db', JSON.stringify(orders));
      window.app.switchTab('admin');
      window.app.showToast(`Zmieniono status zamówienia #${orders[orderIdx].orderId} na: ${orders[orderIdx].status}`);
    } catch (e) {}
  },

  exportDatabaseJson: function() {
    const dbDump = {
      exportedAt: new Date().toISOString(),
      products: window.AppData.storeProducts,
      forumPosts: window.AppData.forumPosts,
      orders: JSON.parse(localStorage.getItem('tgn_orders_db') || '[]'),
      newsletter: JSON.parse(localStorage.getItem('tgn_newsletter_list') || '[]')
    };
    const blob = new Blob([JSON.stringify(dbDump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tgn_baza_sklep_forum_${Date.now()}.json`;
    a.click();
    window.app.showToast('Pobrano pełną bazę danych (.json)!');
  },

  importDatabaseJson: function(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.products && Array.isArray(parsed.products)) {
          window.AppData.storeProducts = parsed.products;
          localStorage.setItem('tgn_custom_store_products', JSON.stringify(parsed.products));
        }
        if (parsed.forumPosts && Array.isArray(parsed.forumPosts)) {
          window.AppData.forumPosts = parsed.forumPosts;
          window.saveForumToDB();
        }
        if (parsed.orders && Array.isArray(parsed.orders)) {
          localStorage.setItem('tgn_orders_db', JSON.stringify(parsed.orders));
        }
        window.app.switchTab('admin');
        window.app.showToast('Pomyślnie wgrano bazę z pliku JSON!');
      } catch (err) {
        window.app.showToast('Błąd odczytu pliku JSON!');
      }
    };
    reader.readAsText(file);
  },

  openLegalModal: function(docType) {
    const titleEl = document.getElementById('legalModalTitle');
    const bodyEl = document.getElementById('legalModalBody');
    const modal = document.getElementById('legalModalOverlay');
    if (!titleEl || !bodyEl || !modal) return;

    if (docType === 'REGULAMIN') {
      titleEl.textContent = 'Regulamin Sklepu Internetowego i Forum TGN Global Golf';
      bodyEl.innerHTML = `<p><strong>§1. Postanowienia ogólne</strong><br>Sklep internetowy TGN Global Golf prowadzi sprzedaż fabrycznie nowego sprzętu golfowego, używanych kijów w programie CPO (Certified Pre-Owned) oraz piłek golfowych.</p><br><p><strong>§2. Gwarancja CPO</strong><br>Na każdy używany kij w dziale CPO udzielana jest 12-miesięczna rękojmia serwisowa TGN.</p>`;
    } else if (docType === 'ZWROTY') {
      titleEl.textContent = 'Prawo do odstąpienia od umowy (Zwroty 14 dni)';
      bodyEl.innerHTML = `<p>Konsument ma prawo odstąpić od umowy zakupu zawartej na odległość w terminie 14 dni od otrzymania przesyłki (z wyłączeniem produktów personalizowanych).</p>`;
    } else if (docType === 'RODO') {
      titleEl.textContent = 'Polityka Prywatności i Ochrony Danych (RODO)';
      bodyEl.innerHTML = `<p>Dane osobowe przetwarzane są wyłącznie w celu realizacji zamówień sklepowych, obsługi konta gracza na forum oraz wysyłki zamówionego Newslettera.</p>`;
    } else {
      titleEl.textContent = 'Kontakt, Serwis Golfowy & Centrum Fittingu';
      bodyEl.innerHTML = `<p><strong>Infolinia PGA Pro Shop:</strong><br>E-mail: sklep@tgngolf.pl | Tel.: +48 600 000 000 (Pon–Pt 9:00–18:00)</p>`;
    }
    modal.style.display = 'flex';
  },

  closeLegalModal: function() {
    const modal = document.getElementById('legalModalOverlay');
    if (modal) modal.style.display = 'none';
  },

  nextWebSearchPhoto: function(imgElementId, clubName) {
    const imgEl = document.getElementById(imgElementId);
    if (!imgEl || typeof ClubImageEngine === 'undefined') return;
    ClubImageEngine.searchVariantIndex += 1;
    const nextPhotoUrl = ClubImageEngine.buildDirectSearchPhotoUrl(clubName, ClubImageEngine.searchVariantIndex);
    ClubImageEngine.cache[clubName] = nextPhotoUrl;
    imgEl.src = nextPhotoUrl;
    window.app.showToast(`Pobrano kolejne zdjęcie dla: ${clubName}`);
  },

  openGoogleImages: function(clubName) {
    if (typeof ClubImageEngine === 'undefined') return;
    window.open(ClubImageEngine.getGoogleImagesUrl(clubName), '_blank', 'noopener,noreferrer');
  },

  updateLiveClubPreview: function(val, nextVariant = false) {
    clearTimeout(window.app.previewTimer);
    window.app.previewTimer = setTimeout(() => {
      const imgEl = document.getElementById('livePreviewClubImg');
      if (!imgEl || typeof ClubImageEngine === 'undefined') return;
      if (nextVariant) ClubImageEngine.searchVariantIndex += 1;
      const modelText = (val && val.trim().length > 2) ? val.trim() : "Ping G430 Max Driver";
      imgEl.src = ClubImageEngine.buildDirectSearchPhotoUrl(modelText, ClubImageEngine.searchVariantIndex);
    }, 250);
  },

  filterCourses: function(filterKey) {
    window.AppData.activeCourseFilter = filterKey;
    window.app.switchTab('pola');
  },

  searchCourses: function(val) {
    window.AppData.courseSearchQuery = val;
    window.app.switchTab('pola');
    const input = document.getElementById('courseSearchInput');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  },

  logRoundAndRedirect: function(courseName, bookingUrl) {
    const score = Math.floor(Math.random() * 6) + 79;
    window.AppData.user.lastRound = `${score} (${courseName})`;
    try { localStorage.setItem('tgn_user', JSON.stringify(window.AppData.user)); } catch (e) {}
    window.app.showToast(`Zapisano rundę (${score} ud.)! Przekierowanie do: ${courseName}...`);
    if (bookingUrl) window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  },

  openBookingSite: function(courseName, bookingUrl) {
    window.app.showToast(`Otwieranie rezerwacji Tee Time: ${courseName}...`);
    if (bookingUrl) window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  },

  filterEvents: function(cat) {
    window.AppData.activeEventFilter = cat;
    window.app.switchTab('wydarzenia');
  },

  toggleEventRegistration: function(evId) {
    const ev = (window.AppData.events2027 || []).find(e => e.id === evId);
    if (!ev) return;
    ev.registered = !ev.registered;
    ev.spotsLeft += ev.registered ? -1 : 1;
    window.auth.updateHeaderBar();
    window.app.switchTab('wydarzenia');
    window.app.showToast(ev.registered ? `Zapisano na: ${ev.title}` : `Wypisano z wydarzenia: ${ev.title}`);
  },

  filterStore: function(cat) {
    if (typeof StoreComponent !== 'undefined') StoreComponent.setCategory(cat);
  },
  addToCart: function(prodId, useTradeIn) {
    if (typeof StoreComponent !== 'undefined') StoreComponent.addItem(prodId, useTradeIn);
  },
  checkoutStore: function() {
    if (typeof StoreComponent !== 'undefined') StoreComponent.openCartDrawer();
  },

  toggleAddClubLive: function() {
    const box = document.getElementById('addClubLiveBox');
    if (box) box.style.display = box.style.display === 'block' ? 'none' : 'block';
  },

  addClubWithLivePhoto: function() {
    const nameInput = document.getElementById('newClubName');
    const specInput = document.getElementById('newClubSpec');
    const valInput = document.getElementById('newClubVal');
    const customImgInput = document.getElementById('newClubCustomImg');

    const name = nameInput ? nameInput.value.trim().toUpperCase() : '';
    if (!name) {
      window.app.showToast('Wpisz nazwę modelu kija!');
      return;
    }

    const loft = (specInput && specInput.value.trim()) ? specInput.value.trim() : "Specyfikacja Custom Fit";
    const val = (valInput && valInput.value.trim()) ? valInput.value.trim() : "1 950 PLN";
    const customUrl = (customImgInput && customImgInput.value.trim()) ? customImgInput.value.trim() : "";
    const finalImg = customUrl || (typeof ClubImageEngine !== 'undefined' ? ClubImageEngine.buildDirectSearchPhotoUrl(name, ClubImageEngine.searchVariantIndex) : '');

    window.AppData.bag.unshift({
      id: Date.now(), name, loft, val, cpoOffer: "1 500 PLN", speed: "126 mph", smash: "1.44", attack: "+1.5°", cond: "Nowy", imgUrl: finalImg
    });
    try { localStorage.setItem('tgn_user_bag_v33', JSON.stringify(window.AppData.bag)); } catch (e) {}
    window.app.switchTab('profile');
    window.app.showToast('Dodano kij do Twojej torby: ' + name);
  },

  openPhotoZoom: function(title, imgUrl, meta) {
    if (typeof ClubImageEngine !== 'undefined') ClubImageEngine.currentModalClub = title;
    document.getElementById('zoomClubTitle').textContent = title;
    document.getElementById('zoomClubImg').src = imgUrl;
    document.getElementById('zoomClubMeta').textContent = meta;
    document.getElementById('photoZoomModal').style.display = 'flex';
  },

  regenerateModalAiPhoto: function() {
    if (typeof ClubImageEngine === 'undefined' || !ClubImageEngine.currentModalClub) return;
    ClubImageEngine.searchVariantIndex += 1;
    const newUrl = ClubImageEngine.buildDirectSearchPhotoUrl(ClubImageEngine.currentModalClub, ClubImageEngine.searchVariantIndex);
    ClubImageEngine.cache[ClubImageEngine.currentModalClub] = newUrl;
    document.getElementById('zoomClubImg').src = newUrl;
    window.app.showToast('Załadowano kolejne zdjęcie tego modelu!');
  },

  openGoogleImagesForModal: function() {
    if (typeof ClubImageEngine === 'undefined' || !ClubImageEngine.currentModalClub) return;
    window.app.openGoogleImages(ClubImageEngine.currentModalClub);
  },

  closePhotoZoom: function() { document.getElementById('photoZoomModal').style.display = 'none'; },
  openAiModal: function() { document.getElementById('aiModalOverlay').style.display = 'flex'; },
  closeAiModal: function() { document.getElementById('aiModalOverlay').style.display = 'none'; },

  filterForum: function(catKey) {
    window.AppData.activeForumFilter = catKey;
    window.app.switchTab('forum');
  },

  toggleNewThread: function() {
    const box = document.getElementById('newThreadBox');
    if (box) box.style.display = box.style.display === 'block' ? 'none' : 'block';
  },

  createThread: function() {
    const catKey = document.getElementById('newThreadCat')?.value || 'EQUIPMENT';
    const title = document.getElementById('newThreadTitle')?.value.trim();
    const content = document.getElementById('newThreadContent')?.value.trim();
    if (!title || !content) return;

    window.AppData.forumPosts.unshift({
      id: Date.now(), pinned: false, catKey, category: "Dyskusja Społeczności TGN", title,
      author: window.AppData.user.name, badge: "HCP " + window.AppData.user.hcp, badgeClass: "badge-vet",
      date: new Date().toLocaleDateString('pl-PL'), views: "1", likes: 1, content, comments: []
    });
    window.saveForumToDB();
    window.AppData.activeForumFilter = "ALL";
    window.app.switchTab('forum');
    window.app.showToast('Opublikowano nowy wątek na forum!');
  },

  likePost: function(id) {
    const post = (window.AppData.forumPosts || []).find(p => p.id === id);
    if (post) {
      post.likes += 1;
      window.saveForumToDB();
      window.app.switchTab('forum');
      window.app.showToast('Doceniono wpis (+1 pkt reputacji)');
    }
  },

  addComment: function(id) {
    const input = document.getElementById('commInput_' + id);
    const text = input ? input.value.trim() : '';
    if (!text) return;
    const post = (window.AppData.forumPosts || []).find(p => p.id === id);
    if (post) {
      post.comments.push({
        author: window.AppData.user.name,
        badge: "HCP " + window.AppData.user.hcp,
        badgeClass: "badge-vet",
        date: "Dzisiaj",
        text
      });
      window.saveForumToDB();
      window.app.switchTab('forum');
      window.app.showToast('Dodano odpowiedź w wątku!');
    }
  },

  openChat: function(sellerName) {
    if (typeof ChatComponent !== 'undefined') {
      window.app.switchTab('chat');
    } else if (window.FloatingAiWidget) {
      window.FloatingAiWidget.open('CHAT');
    }
    window.app.showToast('Otwarto czat z: ' + sellerName);
  },

  sendChatMessage: function() {
    const input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;
    window.AppData.chatMessages.push({ sender: window.AppData.user.name, text: input.value.trim(), type: "outgoing" });
    input.value = '';
    if (typeof ChatComponent !== 'undefined') {
      document.getElementById('appContainer').innerHTML = ChatComponent.render();
      window.app.scrollChatToBottom();
    }
  },

  scrollChatToBottom: function() {
    const box = document.getElementById('chatMsgs');
    if (box) box.scrollTop = box.scrollHeight;
  },

  showToast: function(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2800);
  }
};

var auth = window.auth;
var app = window.app;
var AdminDashboardComponent = window.AdminDashboardComponent;

(function patchCartSyncForHeader3D() {
  if (window.StoreComponent && typeof window.StoreComponent.syncGlobalCartDrawer === 'function') {
    const _origSync = window.StoreComponent.syncGlobalCartDrawer;
    window.StoreComponent.syncGlobalCartDrawer = function() {
      _origSync();
      if (window.app && window.app.syncCartVisibility) window.app.syncCartVisibility();
    };
  }
})();

document.addEventListener('click', () => {
  if (window.HeaderUI) window.HeaderUI.closeAll();
});

document.addEventListener('DOMContentLoaded', () => {
  window.ensureAllPortalDataReady();
  if (window.HeaderUI) window.HeaderUI.normalizeNavLabels();

  document.querySelectorAll('#mainNav [data-tab]').forEach(btn => {
    btn.addEventListener('click', () => window.app.switchTab(btn.dataset.tab));
  });

  const logoBtn = document.getElementById('logoBtn');
  if (logoBtn) {
    logoBtn.addEventListener('click', () => {
      if (localStorage.getItem('tgn_user')) window.app.switchTab('home');
    });
  }

  const savedSession = localStorage.getItem('tgn_user');
  if (savedSession) {
    try {
      const parsedUser = JSON.parse(savedSession);
      if (parsedUser && typeof parsedUser === 'object') {
        window.AppData.user = parsedUser;
        if (!window.AppData.user.role) window.AppData.user.role = 'CLIENT';
        window.auth.enterApp();
      } else {
        localStorage.removeItem('tgn_user');
      }
    } catch (e) {
      console.error('Błąd odczytu sesji:', e);
      localStorage.removeItem('tgn_user');
    }
  }
});
