/* =========================================================
   BAPU CLUB - CUSTOM 6 (custom-6.js)
   Global Red-Pink Rotating Ring Loader (Jai Club Size)
   - Center Logo: BAPU CLUB (uses LOGO_URL if uploaded, else crisp SVG)
   - Outer Ring: Red + Pink smooth rotating arc with dot
   - Minimum visible duration: 3000ms (3 seconds)
   - Auto-triggers everywhere: Start, Nav/Tab/Click, fetch, XHR, Firebase
   ========================================================= */
(function () {
  if (window._bapuCustom6Loaded) return;
  window._bapuCustom6Loaded = true;

  var CFG = {
    // अगर GitHub पर अपनी चुना हुआ PNG फ़ाइल (जैसे "bapu-logo-3.png") डालो तो यहाँ नाम लिख देना
    LOGO_URL: "",
    MIN_SHOW_MS: 3000,     // कम से कम 3 सेकंड तक दिखाई देगा
    MAX_SHOW_MS: 12000,    // स्लो नेट/हैंग से बचाने के लिए अधिकतम सीमा
    SHOW_ON_START: true,
    SHOW_ON_NAV_CLICK: true
  };

  var STYLE_ID = "bapu-custom6-loader-css";
  var OVERLAY_ID = "bapu-c6-loader-overlay";

  var pendingRequests = 0;
  var shownAt = 0;
  var isVisible = false;
  var isOffline = false;
  var manualLock = false;
  var hideTimer = null;
  var maxTimer = null;
  var closeBtnTimer = null;
  var lastNavTriggerAt = 0;

  var overlayEl = null;
  var statusEl = null;
  var closeBtnEl = null;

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
      "  transition:opacity 0.22s ease,visibility 0.22s ease;",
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
      ".bc6-logo img{",
      "  max-width:128px;max-height:96px;object-fit:contain;",
      "  filter:drop-shadow(0 2px 10px rgba(255,46,115,0.7));",
      "}",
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
      "#" + OVERLAY_ID + " .bc6-msg{",
      "  margin-top:10px;font-size:12.5px;font-weight:700;color:#ffe3ef;",
      "  text-shadow:0 1px 6px rgba(0,0,0,0.85);min-height:16px;",
      "}",
      "#" + OVERLAY_ID + " .bc6-dismiss{",
      "  display:none;margin-top:10px;padding:6px 18px;border-radius:999px;",
      "  border:1px solid rgba(255,140,185,0.75);background:rgba(90,18,48,0.92);",
      "  color:#fff;font-size:12px;font-weight:800;cursor:pointer;",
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
      statusEl = existing.querySelector(".bc6-msg");
      closeBtnEl = existing.querySelector(".bc6-dismiss");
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
    wrap.setAttribute("aria-live", "polite");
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
      '</div>',
      '<div class="bc6-msg" data-bapu-rp-ok="1"></div>',
      '<button type="button" class="bc6-dismiss" data-bapu-rp-ok="1">हटाएँ</button>'
    ].join("");

    document.body.appendChild(wrap);
    overlayEl = wrap;
    statusEl = wrap.querySelector(".bc6-msg");
    closeBtnEl = wrap.querySelector(".bc6-dismiss");

    if (closeBtnEl) {
      closeBtnEl.addEventListener("click", function () {
        isOffline = false;
        manualLock = false;
        pendingRequests = 0;
        forceHide();
      });
    }
    return true;
  }

  function clearTimers() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
    if (closeBtnTimer) { clearTimeout(closeBtnTimer); closeBtnTimer = null; }
  }

  function forceHide() {
    clearTimers();
    if (overlayEl) overlayEl.classList.remove("is-open");
    if (closeBtnEl) closeBtnEl.style.display = "none";
    isVisible = false;
  }

  function triggerLoader(minMs, message, lockUntilDone) {
    if (!ensureDOM()) return;
    var holdMs = typeof minMs === "number" && minMs > 0 ? minMs : CFG.MIN_SHOW_MS;
    if (lockUntilDone) manualLock = true;

    if (statusEl) statusEl.textContent = message || "";
    if (closeBtnEl && !isOffline) closeBtnEl.style.display = "none";

    if (!isVisible) {
      shownAt = Date.now();
      overlayEl.classList.add("is-open");
      isVisible = true;
    }

    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    hideTimer = setTimeout(function () {
      hideTimer = null;
      if (!isOffline && !manualLock && pendingRequests === 0) {
        forceHide();
      }
    }, holdMs);

    if (!maxTimer) {
      maxTimer = setTimeout(function () {
        maxTimer = null;
        if (!isOffline) {
          manualLock = false;
          pendingRequests = 0;
          forceHide();
        }
      }, CFG.MAX_SHOW_MS);
    }

    if (isOffline && !closeBtnTimer) {
      closeBtnTimer = setTimeout(function () {
        if (isVisible && closeBtnEl) closeBtnEl.style.display = "inline-block";
      }, 3000);
    }
  }

  function releaseLoaderAfterMin() {
    if (!isVisible || isOffline || manualLock || pendingRequests > 0) return;
    var elapsed = Date.now() - shownAt;
    var remaining = CFG.MIN_SHOW_MS - elapsed;
    if (remaining <= 0) {
      forceHide();
    } else {
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        hideTimer = null;
        if (!isOffline && !manualLock && pendingRequests === 0) forceHide();
      }, remaining);
    }
  }

  function shouldSkipUrl(url) {
    if (!url) return false;
    var s = String(url).toLowerCase();
    return s.indexOf(".lp") !== -1 ||
           s.indexOf("longpoll") !== -1 ||
           s.indexOf("websocket") !== -1 ||
           s.indexOf("sockjs") !== -1 ||
           s.indexOf("fonts.googleapis") !== -1 ||
           s.indexOf("fonts.gstatic") !== -1;
  }

  function trackAsyncTask() {
    pendingRequests++;
    triggerLoader(CFG.MIN_SHOW_MS, "", false);
    var doneOnce = false;
    var safety = setTimeout(finish, CFG.MAX_SHOW_MS);
    function finish() {
      if (doneOnce) return;
      doneOnce = true;
      clearTimeout(safety);
      pendingRequests = Math.max(0, pendingRequests - 1);
      releaseLoaderAfterMin();
    }
    return finish;
  }

  // Hook fetch()
  if (typeof window.fetch === "function" && !window.fetch._bapuC6Wrapped) {
    var origFetch = window.fetch;
    var wrappedFetch = function (input) {
      var url = typeof input === "string" ? input : (input && input.url ? input.url : "");
      if (shouldSkipUrl(url)) return origFetch.apply(this, arguments);
      var finish = trackAsyncTask();
      try {
        return origFetch.apply(this, arguments).then(
          function (res) { finish(); return res; },
          function (err) { finish(); throw err; }
        );
      } catch (e) {
        finish();
        throw e;
      }
    };
    wrappedFetch._bapuC6Wrapped = true;
    window.fetch = wrappedFetch;
  }

  // Hook XMLHttpRequest
  if (window.XMLHttpRequest && !XMLHttpRequest.prototype._bapuC6Wrapped) {
    XMLHttpRequest.prototype._bapuC6Wrapped = true;
    var origOpen = XMLHttpRequest.prototype.open;
    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this._bapuC6Url = url || "";
      return origOpen.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function () {
      if (!shouldSkipUrl(this._bapuC6Url)) {
        var finish = trackAsyncTask();
        this.addEventListener("loadend", finish, { once: true });
        this.addEventListener("error", finish, { once: true });
        this.addEventListener("abort", finish, { once: true });
      }
      return origSend.apply(this, arguments);
    };
  }

  // Hook Firebase Realtime Database .once()
  var fbAttempts = 0;
  function hookFirebase() {
    try {
      if (window.firebase && firebase.database && firebase.database.Reference && firebase.database.Reference.prototype) {
        var proto = firebase.database.Reference.prototype;
        if (!proto._bapuC6OnceWrapped) {
          var origOnce = proto.once;
          proto._bapuC6OnceWrapped = true;
          proto.once = function () {
            var finish = trackAsyncTask();
            try {
              var p = origOnce.apply(this, arguments);
              if (p && typeof p.then === "function") p.then(finish, finish);
              else finish();
              return p;
            } catch (e) {
              finish();
              throw e;
            }
          };
        }
        return true;
      }
    } catch (e) {}
    return false;
  }
  if (!hookFirebase()) {
    var fbPoll = setInterval(function () {
      fbAttempts++;
      if (hookFirebase() || fbAttempts >= 20) clearInterval(fbPoll);
    }, 600);
  }

  // Hook switchNavTab if available
  var tabAttempts = 0;
  function hookSwitchNavTab() {
    if (typeof window.switchNavTab === "function" && !window.switchNavTab._bapuC6Wrapped) {
      var origTab = window.switchNavTab;
      var wrappedTab = function () {
        lastNavTriggerAt = Date.now();
        triggerLoader(CFG.MIN_SHOW_MS, "", false);
        return origTab.apply(this, arguments);
      };
      wrappedTab._bapuC6Wrapped = true;
      window.switchNavTab = wrappedTab;
      return true;
    }
    return false;
  }
  if (!hookSwitchNavTab()) {
    var tabPoll = setInterval(function () {
      tabAttempts++;
      if (hookSwitchNavTab() || tabAttempts >= 20) clearInterval(tabPoll);
    }, 500);
  }

  // Trigger on bottom nav / page button clicks
  if (CFG.SHOW_ON_NAV_CLICK) {
    document.addEventListener("click", function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest("button, a, [onclick], .nav-item, .bottom-nav > div") : null;
      if (!target) return;
      if (target.closest && target.closest("#" + OVERLAY_ID)) return;
      var now = Date.now();
      if (now - lastNavTriggerAt < 450) return;
      var attr = (target.getAttribute("onclick") || "") + " " + (target.className || "");
      if (/switchNavTab|openWithdraw|openDeposit|openGift|showPage|startGame|enterGame|nav/i.test(attr)) {
        lastNavTriggerAt = now;
        triggerLoader(CFG.MIN_SHOW_MS, "", false);
      }
    }, true);
  }

  // Network offline / online states
  window.addEventListener("offline", function () {
    isOffline = true;
    triggerLoader(CFG.MAX_SHOW_MS, "नेटवर्क स्लो या बंद है...", true);
  });
  window.addEventListener("online", function () {
    isOffline = false;
    manualLock = false;
    releaseLoaderAfterMin();
  });

  // Manual controls for testing
  window.showBapuLoader6 = function (ms, text) {
    triggerLoader(ms || CFG.MIN_SHOW_MS, text || "", true);
    if (ms && ms > 0) {
      setTimeout(function () {
        manualLock = false;
        releaseLoaderAfterMin();
      }, ms);
    }
  };
  window.hideBapuLoader6 = function () {
    manualLock = false;
    pendingRequests = 0;
    forceHide();
  };

  // Initial 3-second intro on load
  function boot() {
    ensureDOM();
    if (navigator.onLine === false) {
      isOffline = true;
      triggerLoader(CFG.MAX_SHOW_MS, "नेटवर्क स्लो या बंद है...", true);
      return;
    }
    if (CFG.SHOW_ON_START) {
      triggerLoader(CFG.MIN_SHOW_MS, "", false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("pageshow", function () {
    if (CFG.SHOW_ON_START) triggerLoader(CFG.MIN_SHOW_MS, "", false);
  });
})();
