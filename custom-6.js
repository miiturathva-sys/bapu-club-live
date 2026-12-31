/* =========================================================
   BAPU CLUB - CUSTOM 6 (custom-6.js) - FULL FINAL
   1. Red-Pink Rotating Ring Loader (Jai Club size, >= 3000ms)
      - Shows on Auth (Register/Login) & outside Nav clicks
      - NO trigger on slow net / fetch / XHR / Firebase
      - NO loader on Splash/Poster or inside WinGo/Gameplay
   2. Small "COMING SOON" Sticker on pending 4 games & items
      - Active games allowed: WinGo, Aviator
      - Pending 4 games: Dragon vs Tiger, Mines, Dice/Keno, Sports/Cricket
   ========================================================= */
(function () {
  if (window._bapuCustom6Loaded) return;
  window._bapuCustom6Loaded = true;

  var CFG = {
    LOGO_URL: "",          // अपनी PNG लोगो इमेज का नाम/लिंक चाहो तो यहाँ डालो
    MIN_SHOW_MS: 3000,     // लोडर कम से कम 3 सेकंड
    MAX_SHOW_MS: 6000,     // सेफ़्टी कैप
    COOLDOWN_MS: 1200,     // डबल-टैप बचाव
    STICKER_MS: 1500       // छोटा Coming Soon स्टीकर दिखने का समय
  };

  // चालू गेम्स (इन पर Coming Soon नहीं आएगा)
  var ACTIVE_GAME_KEYWORDS = ["wingo", "win go", "aviator", "home", "activity", "promotion", "wallet", "account", "deposit", "withdraw", "login", "register"];

  // बाकी 4 गेम्स + पेंडिंग चीज़ें (इन पर छोटा Coming Soon स्टीकर आएगा)
  var PENDING_KEYWORDS = [
    "dragon vs tiger", "dragon tiger", "dvt",
    "mines", "mine",
    "dice", "keno", "limbo", "plinko",
    "sports", "cricket", "football",
    "coming soon 2027", "arpay", "usdt"
  ];

  var STYLE_ID = "bapu-custom6-loader-css";
  var OVERLAY_ID = "bapu-c6-loader-overlay";
  var STICKER_ID = "bapu-c6-cs-sticker";

  var isVisible = false;
  var hideTimer = null;
  var maxTimer = null;
  var stickerTimer = null;
  var lastTriggerAt = 0;

  var overlayEl = null;
  var stickerEl = null;

  function injectCSS() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      "@keyframes bapuC6Spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}",
      "@keyframes bapuC6Pulse{0%,100%{transform:scale(0.97);}50%{transform:scale(1.04);}}",
      "#" + OVERLAY_ID + "{",
      "  position:fixed;inset:0;width:100vw;height:100vh;",
      "  background:rgba(28,6,16,0.72);",
      "  backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);",
      "  display:flex;flex-direction:column;align-items:center;justify-content:center;",
      "  z-index:2147483640;opacity:0;visibility:hidden;pointer-events:none;",
      "  transition:opacity 0.2s ease,visibility 0.2s ease;",
      "  font-family:'Segoe UI',Roboto,Arial,sans-serif;",
      "}",
      "#" + OVERLAY_ID + ".is-open{opacity:1;visibility:visible;pointer-events:auto;}",
      ".bc6-stage{position:relative;width:186px;height:186px;display:flex;align-items:center;justify-content:center;}",
      ".bc6-ring{",
      "  position:absolute;inset:0;width:100%;height:100%;",
      "  will-change:transform;transform-origin:50% 50%;",
      "  animation:bapuC6Spin 1.05s linear infinite;",
      "  filter:drop-shadow(0 0 12px rgba(255,30,86,0.85));",
      "}",
      ".bc6-logo{",
      "  position:relative;z-index:2;width:128px;height:96px;",
      "  display:flex;flex-direction:column;align-items:center;justify-content:center;",
      "  text-align:center;animation:bapuC6Pulse 1.6s ease-in-out infinite;",
      "  user-select:none;pointer-events:none;",
      "}",
      ".bc6-logo img{max-width:128px;max-height:96px;object-fit:contain;filter:drop-shadow(0 2px 10px rgba(255,46,115,0.7));}",
      ".bc6-crown{width:54px;height:22px;margin-bottom:1px;filter:drop-shadow(0 0 8px rgba(255,90,150,0.9));}",
      ".bc6-title{",
      "  font-size:24px;font-weight:900;letter-spacing:1.2px;line-height:1;",
      "  background:linear-gradient(180deg,#ffffff 0%,#ff9ec9 45%,#ff1e56 100%);",
      "  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;",
      "  filter:drop-shadow(0 2px 8px rgba(255,30,86,0.85));",
      "}",
      ".bc6-sub{",
      "  font-size:12px;font-weight:900;letter-spacing:3.2px;line-height:1.2;margin-top:2px;",
      "  color:#ffd166;text-shadow:0 0 8px rgba(255,46,115,0.9),0 2px 4px rgba(0,0,0,0.85);",
      "}",
      "#" + STICKER_ID + "{",
      "  position:fixed;z-index:2147483646;pointer-events:none;",
      "  opacity:0;transform:translate(-50%,-100%) scale(0.88);",
      "  padding:6px 12px;border-radius:999px;",
      "  background:linear-gradient(135deg,#ff2e73 0%,#c80036 100%);",
      "  border:1.5px solid #ffd1e6;color:#fff;",
      "  font-size:11.5px;font-weight:900;letter-spacing:0.6px;white-space:nowrap;",
      "  box-shadow:0 6px 18px rgba(255,30,86,0.65);",
      "  transition:opacity 0.16s ease,transform 0.16s ease;",
      "  font-family:'Segoe UI',Roboto,Arial,sans-serif;",
      "}",
      "#" + STICKER_ID + ".show{opacity:1;transform:translate(-50%,-115%) scale(1);}"
    ].join("\n");

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function ensureDOM() {
    if (!document.body) return false;
    injectCSS();

    if (!overlayEl || !document.body.contains(overlayEl)) {
      overlayEl = document.getElementById(OVERLAY_ID);
      if (!overlayEl) {
        var logoContent = CFG.LOGO_URL
          ? '<img src="' + CFG.LOGO_URL + '" alt="BAPU CLUB">'
          : [
              '<svg class="bc6-crown" viewBox="0 0 64 28" fill="none">',
              '  <path d="M16 22 L12 8 L24 15 L32 3 L40 15 L52 8 L48 22 Z" fill="url(#bc6CrownGrad)" stroke="#ffe6f1" stroke-width="1.2"/>',
              '  <defs><linearGradient id="bc6CrownGrad" x1="12" y1="3" x2="52" y2="22" gradientUnits="userSpaceOnUse">',
              '    <stop offset="0%" stop-color="#ffe082"/><stop offset="55%" stop-color="#ff4f8d"/><stop offset="100%" stop-color="#d9003b"/>',
              '  </linearGradient></defs>',
              '</svg>',
              '<div class="bc6-title">BAPU</div>',
              '<div class="bc6-sub">★ CLUB</div>'
            ].join("");

        var wrap = document.createElement("div");
        wrap.id = OVERLAY_ID;
        wrap.setAttribute("data-bapu-rp-ok", "1");
        wrap.setAttribute("aria-hidden", "true");
        wrap.innerHTML = [
          '<div class="bc6-stage" data-bapu-rp-ok="1">',
          '  <svg class="bc6-ring" viewBox="0 0 186 186" aria-hidden="true">',
          '    <defs>',
          '      <linearGradient id="bc6RingGrad" x1="0%" y1="0%" x2="100%" y2="100%">',
          '        <stop offset="0%" stop-color="#ff1e56" stop-opacity="0.06"/>',
          '        <stop offset="45%" stop-color="#e11d48" stop-opacity="0.78"/>',
          '        <stop offset="82%" stop-color="#ff4fa3" stop-opacity="0.98"/>',
          '        <stop offset="100%" stop-color="#ff99d6" stop-opacity="1"/>',
          '      </linearGradient>',
          '    </defs>',
          '    <circle cx="93" cy="93" r="82" fill="none" stroke="rgba(255,46,115,0.16)" stroke-width="4"/>',
          '    <path d="M 93 11 A 82 82 0 1 1 15.5 119" fill="none" stroke="url(#bc6RingGrad)" stroke-width="5.5" stroke-linecap="round"/>',
          '    <circle cx="93" cy="11" r="6" fill="#ff85cb"/>',
          '  </svg>',
          '  <div class="bc6-logo" data-bapu-rp-ok="1">' + logoContent + '</div>',
          '</div>'
        ].join("");
        document.body.appendChild(wrap);
        overlayEl = wrap;
      }
    }

    if (!stickerEl || !document.body.contains(stickerEl)) {
      stickerEl = document.getElementById(STICKER_ID);
      if (!stickerEl) {
        var stDiv = document.createElement("div");
        stDiv.id = STICKER_ID;
        stDiv.setAttribute("data-bapu-rp-ok", "1");
        stDiv.textContent = "COMING SOON";
        document.body.appendChild(stDiv);
        stickerEl = stDiv;
      }
    }
    return true;
  }

  function isElementVisible(el) {
    if (!el) return false;
    var cs;
    try { cs = window.getComputedStyle(el); } catch (e) { return false; }
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) return false;
    var r = el.getBoundingClientRect();
    return r.width > 10 && r.height > 10;
  }

  function isPosterOrSplashActive() {
    return isElementVisible(document.getElementById("bapu-poster-splash")) ||
           isElementVisible(document.getElementById("splash-page"));
  }

  function isInsideGamePlay(target) {
    if (isElementVisible(document.getElementById("color-game-page"))) return true;
    if (isElementVisible(document.getElementById("bet-modal-sheet"))) return true;
    if (target && target.closest) {
      if (target.closest("#color-game-page, #bet-modal-sheet, #betting-controls-area, #admin-panel-view")) {
        return true;
      }
    }
    return false;
  }

  function forceHideLoader() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
    if (overlayEl) overlayEl.classList.remove("is-open");
    isVisible = false;
  }

  function showLoaderThreeSec() {
    if (isPosterOrSplashActive() || !ensureDOM()) return;
    var now = Date.now();
    if (isVisible && (now - lastTriggerAt < CFG.COOLDOWN_MS)) return;
    lastTriggerAt = now;

    if (hideTimer) clearTimeout(hideTimer);
    if (maxTimer) clearTimeout(maxTimer);

    overlayEl.classList.add("is-open");
    isVisible = true;

    hideTimer = setTimeout(forceHideLoader, CFG.MIN_SHOW_MS);
    maxTimer = setTimeout(forceHideLoader, CFG.MAX_SHOW_MS);
  }

  function showSmallStickerAt(el, ev) {
    if (!ensureDOM()) return;
    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;

    if (el && el.getBoundingClientRect) {
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        x = Math.min(window.innerWidth - 70, Math.max(70, r.left + r.width / 2));
        y = Math.min(window.innerHeight - 28, Math.max(48, r.top + r.height / 2));
      }
    } else if (ev && typeof ev.clientX === "number" && typeof ev.clientY === "number" && ev.clientX > 0) {
      x = ev.clientX;
      y = ev.clientY;
    }

    stickerEl.textContent = "COMING SOON";
    stickerEl.style.left = x + "px";
    stickerEl.style.top = y + "px";
    stickerEl.classList.add("show");

    if (stickerTimer) clearTimeout(stickerTimer);
    stickerTimer = setTimeout(function () {
      stickerEl.classList.remove("show");
    }, CFG.STICKER_MS);
  }

  function isPendingItem(el) {
    if (!el || !el.closest) return false;
    if (el.hasAttribute("data-coming-soon") || el.closest("[data-coming-soon]")) return true;

    var rawTxt = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    var attr = [
      el.id || "",
      typeof el.className === "string" ? el.className : "",
      el.getAttribute("onclick") || "",
      el.getAttribute("data-game") || "",
      el.getAttribute("data-tab") || ""
    ].join(" ").toLowerCase();

    var hay = rawTxt + " " + attr;
    if (ACTIVE_GAME_KEYWORDS.some(function (k) { return rawTxt === k || attr.indexOf(k) !== -1; })) {
      return false;
    }
    return PENDING_KEYWORDS.some(function (k) { return hay.indexOf(k) !== -1; });
  }

  function isOutsideNavAction(target) {
    var el = target && target.closest
      ? target.closest("button, a, [onclick], [role='tab'], .nav-item, .bottom-nav > div, #bottom-nav-bar > div, nav.bottom-nav > div")
      : null;
    if (!el || (el.closest && el.closest("#" + OVERLAY_ID))) return false;

    var attr = [
      el.id || "",
      typeof el.className === "string" ? el.className : "",
      el.getAttribute("onclick") || "",
      el.getAttribute("data-tab") || "",
      el.getAttribute("data-page") || ""
    ].join(" ").toLowerCase();

    if (/bet|qty|mult|basebal|wingo|ball-|dot-|confirmbet|submitbet|spin|dice|crash|aviator|dragon/.test(attr)) {
      return false;
    }
    var txt = (el.textContent || "").trim().toLowerCase();
    if (/^(home|activity|promotion|wallet|account|deposit|withdraw|login|register|sign in|sign up)$/.test(txt)) {
      return true;
    }
    return /switchnavtab|openwithdraw|opendeposit|opengift|showpage|openauth|showlogin|showregister|nav-item|bottom-nav/.test(attr);
  }

  document.addEventListener("click", function (ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    if (target.closest("#" + OVERLAY_ID) || target.closest("#" + STICKER_ID)) return;

    var cardOrBtn = target.closest("button, a, [onclick], [data-coming-soon], .game-card, .menu-card, .bwd-tab, .bwd-arpay, .nav-item");
    if (cardOrBtn && isPendingItem(cardOrBtn)) {
      ev.preventDefault();
      ev.stopPropagation();
      showSmallStickerAt(cardOrBtn, ev);
      return;
    }

    if (isPosterOrSplashActive() || isInsideGamePlay(target)) return;

    var authPage = document.getElementById("auth-page");
    var onAuth = isElementVisible(authPage) && target.closest("#auth-page");
    if (onAuth && target.closest("button, a, [onclick], [type='submit']")) {
      showLoaderThreeSec();
      return;
    }

    if (isOutsideNavAction(target)) {
      showLoaderThreeSec();
    }
  }, true);

  var hookTries = 0;
  function hookNav() {
    if (typeof window.switchNavTab === "function" && !window.switchNavTab._bapuC6Hooked) {
      var orig = window.switchNavTab;
      window.switchNavTab = function () {
        var res = orig.apply(this, arguments);
        if (!isPosterOrSplashActive() && !isElementVisible(document.getElementById("color-game-page"))) {
          showLoaderThreeSec();
        }
        return res;
      };
      window.switchNavTab._bapuC6Hooked = true;
      return true;
    }
    return false;
  }
  if (!hookNav()) {
    var poll = setInterval(function () { if (hookNav() || ++hookTries >= 20) clearInterval(poll); }, 500);
  }

  window.showBapuLoader6 = showLoaderThreeSec;
  window.hideBapuLoader6 = forceHideLoader;
  window.showBapuComingSoon = function (el) { showSmallStickerAt(el || null, null); };
})();
