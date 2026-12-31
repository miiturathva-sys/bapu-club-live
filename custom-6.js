/* =========================================================
   BAPU CLUB - CUSTOM 6 (custom-6.js) - AUTH & NAV CLICK ONLY
   - NO trigger on slow network / fetch / XHR / Firebase
   - NO loader on Splash / Poster screens
   - NO loader while playing inside WinGo / Betting Sheet
   - Shows Red + Pink rotating ring (Jai Club size) for >= 3000ms
     on Auth (Register/Login) & outside navigation clicks
   ========================================================= */
(function () {
  if (window._bapuCustom6Loaded) return;
  window._bapuCustom6Loaded = true;

  var CFG = {
    LOGO_URL: "",          // अपनी PNG लोगो इमेज का नाम/लिंक चाहो तो यहाँ डालो
    MIN_SHOW_MS: 3000,     // कम से कम 3 सेकंड
    MAX_SHOW_MS: 6000,     // सेफ़्टी कैप (ताकि कभी अटका न रहे)
    COOLDOWN_MS: 1200      // तेज़ डबल-टैप से बचने के लिए
  };

  var STYLE_ID = "bapu-custom6-loader-css";
  var OVERLAY_ID = "bapu-c6-loader-overlay";

  var isVisible = false;
  var hideTimer = null;
  var maxTimer = null;
  var lastTriggerAt = 0;

  var overlayEl = null;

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
      "}"
    ].join("\n");

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function ensureDOM() {
    if (overlayEl && document.body && document.body.contains(overlayEl)) return true;
    if (!document.body) return false;
    injectCSS();

    var existing = document.getElementById(OVERLAY_ID);
    if (existing) {
      overlayEl = existing;
      return true;
    }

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

  function forceHide() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
    if (overlayEl) overlayEl.classList.remove("is-open");
    isVisible = false;
  }

  function showForThreeSec() {
    if (isPosterOrSplashActive()) return;
    if (!ensureDOM()) return;

    var now = Date.now();
    if (isVisible && (now - lastTriggerAt < CFG.COOLDOWN_MS)) return;
    lastTriggerAt = now;

    if (hideTimer) clearTimeout(hideTimer);
    if (maxTimer) clearTimeout(maxTimer);

    overlayEl.classList.add("is-open");
    isVisible = true;

    hideTimer = setTimeout(forceHide, CFG.MIN_SHOW_MS);
    maxTimer = setTimeout(forceHide, CFG.MAX_SHOW_MS);
  }

  function isOutsideNavAction(target) {
    if (!target || !target.closest) return false;
    var el = target.closest("button, a, [onclick], [role='tab'], .nav-item, .bottom-nav > div, #bottom-nav-bar > div, nav.bottom-nav > div");
    if (!el) return false;
    if (el.closest && el.closest("#" + OVERLAY_ID)) return false;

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

  // Auth (Register / Login) clicks -> 3 sec loader
  document.addEventListener("click", function (ev) {
    var target = ev.target;
    if (isPosterOrSplashActive()) return;
    if (isInsideGamePlay(target)) return;

    var authPage = document.getElementById("auth-page");
    var onAuth = isElementVisible(authPage) && target && target.closest && target.closest("#auth-page");

    if (onAuth) {
      var btn = target.closest("button, a, [onclick], [type='submit']");
      if (btn) showForThreeSec();
      return;
    }

    if (isOutsideNavAction(target)) {
      showForThreeSec();
    }
  }, true);

  // Hook switchNavTab only when NOT on poster/splash or inside game
  var hookTries = 0;
  function hookNav() {
    if (typeof window.switchNavTab === "function" && !window.switchNavTab._bapuC6AuthNavHooked) {
      var orig = window.switchNavTab;
      window.switchNavTab = function () {
        var res = orig.apply(this, arguments);
        if (!isPosterOrSplashActive() && !isElementVisible(document.getElementById("color-game-page"))) {
          showForThreeSec();
        }
        return res;
      };
      window.switchNavTab._bapuC6AuthNavHooked = true;
      return true;
    }
    return false;
  }
  if (!hookNav()) {
    var poll = setInterval(function () {
      if (hookNav() || ++hookTries >= 20) clearInterval(poll);
    }, 500);
  }

  window.showBapuLoader6 = function () { showForThreeSec(); };
  window.hideBapuLoader6 = forceHide;
})();
