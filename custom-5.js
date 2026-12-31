/* =========================================================
   BAPU CLUB - MASTER SOFT RED & PINK THEME (custom-5.js)
   1. Removes ALL black/charcoal backgrounds across entire game
   2. Balanced, subtle Red + Pink mix (not too bright, not dark)
   3. Auto-themes any new page/popup/widget added in the future
   4. Safely preserves QR Scanner white box & WinGo colors
   5. Auto-hides floating Robot icon whenever Betting Sheet opens
   6. Auto-refreshes WinGo Betting Sheet back to ₹1 (1 / 1 / X1)
      after every bet & every time any number/color is tapped
   7. Smart Back Arrow Manager (v2):
      - Hides '<' back arrow on Login, Register & Home
        (including .top-navbar .nav-back-arrow on Home)
      - Shows '<' back arrow on Activity, Promotion, Wallet,
        Account, Forgot Password, Deposit, Withdraw & all inner pages
      - Includes automatic top-left fallback '<' for inner views
   ========================================================= */
(function () {
    if (window._bapuMasterThemeV1Loaded) return;
    window._bapuMasterThemeV1Loaded = true;

    /* ----- 1. Update Chrome / App Status Bar Color (No Black Top Bar) ----- */
    function setBrowserThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }
        meta.content = "#441227";
    }

    /* ----- 2. Global Soft Red + Pink Master CSS ----- */
    function injectMasterCSS() {
        if (document.getElementById("bapu-master-rp-theme-css")) return;

        var css = ""
            + ":root{"
            +   "--bapu-bg-base:#360e20;"
            +   "--bapu-bg-mid:#48142b;"
            +   "--bapu-bg-card:#47152b;"
            +   "--bapu-bg-card-2:#561a34;"
            +   "--bapu-bg-input:#3d1124;"
            +   "--bapu-bg-bar:#451228;"
            +   "--bapu-border:rgba(255,135,175,0.28);"
            +   "--bapu-border-strong:rgba(255,95,148,0.52);"
            +   "--bapu-accent-grad:linear-gradient(95deg,#ff2e73 0%,#e11d48 55%,#c81e45 100%);"
            +   "--bapu-page-grad:radial-gradient(circle at 14% 8%,rgba(255,95,150,0.22) 0%,transparent 46%),radial-gradient(circle at 86% 88%,rgba(225,29,72,0.20) 0%,transparent 50%),linear-gradient(165deg,#330d1e 0%,#48142b 50%,#350d1e 100%);"
            +   "--bapu-card-grad:linear-gradient(155deg,#4c162e 0%,#3e1124 100%);"
            + "}"

            /* Smart Back Arrow Rules */
            + "body [data-bapu-hide-auth-back='1']{"
            +   "visibility:hidden!important;"
            +   "pointer-events:none!important;"
            + "}"
            + "body.bapu-on-home .nav-back-arrow,"
            + "body.bapu-on-home .top-navbar .nav-back-arrow,"
            + "body.bapu-on-home [data-bapu-hide-home-back='1'],"
            + "body [data-bapu-hide-home-back='1']{"
            +   "display:none!important;"
            +   "visibility:hidden!important;"
            +   "opacity:0!important;"
            +   "pointer-events:none!important;"
            + "}"
            + ".bapu-smart-back-btn{"
            +   "position:absolute!important;"
            +   "left:10px!important;"
            +   "top:50%!important;"
            +   "transform:translateY(-50%)!important;"
            +   "width:36px!important;"
            +   "height:36px!important;"
            +   "border:none!important;"
            +   "background:transparent!important;"
            +   "color:#ffffff!important;"
            +   "display:flex!important;"
            +   "align-items:center!important;"
            +   "justify-content:center!important;"
            +   "padding:0!important;"
            +   "margin:0!important;"
            +   "cursor:pointer!important;"
            +   "z-index:9995!important;"
            +   "border-radius:10px!important;"
            +   "-webkit-tap-highlight-color:transparent;"
            + "}"
            + ".bapu-smart-back-btn:active{"
            +   "background:rgba(255,255,255,0.14)!important;"
            +   "transform:translateY(-50%) scale(0.92)!important;"
            + "}"
            + ".bapu-smart-back-btn.is-top-bar{"
            +   "top:8px!important;"
            +   "transform:none!important;"
            + "}"
            + ".bapu-smart-back-btn.is-top-bar:active{"
            +   "transform:scale(0.92)!important;"
            + "}"
            + "#bapu-global-back-float{"
            +   "position:fixed!important;"
            +   "top:8px!important;"
            +   "left:10px!important;"
            +   "width:36px!important;"
            +   "height:36px!important;"
            +   "border:none!important;"
            +   "border-radius:10px!important;"
            +   "background:rgba(54,14,32,0.58)!important;"
            +   "color:#ffffff!important;"
            +   "display:none;"
            +   "align-items:center!important;"
            +   "justify-content:center!important;"
            +   "padding:0!important;"
            +   "margin:0!important;"
            +   "cursor:pointer!important;"
            +   "z-index:9996!important;"
            +   "box-shadow:0 2px 8px rgba(0,0,0,0.28)!important;"
            +   "-webkit-tap-highlight-color:transparent;"
            + "}"
            + "#bapu-global-back-float:active{"
            +   "transform:scale(0.92)!important;"
            + "}"
            + "body.bapu-bet-open #bapu-global-back-float{"
            +   "display:none!important;"
            + "}"
            + ".bapu-acc-top-header{"
            +   "position:relative;"
            +   "z-index:30;"
            +   "height:48px;"
            +   "width:100%;"
            +   "background:linear-gradient(90deg,#431126 0%,#581833 50%,#431126 100%);"
            +   "border-bottom:1px solid rgba(255,125,168,0.28);"
            +   "display:flex;"
            +   "align-items:center;"
            +   "justify-content:center;"
            +   "color:#ffffff;"
            +   "font-size:17px;"
            +   "font-weight:800;"
            +   "letter-spacing:0.3px;"
            +   "margin-bottom:12px;"
            +   "box-sizing:border-box;"
            + "}"

            /* Auto-Hide Floating Robot Icon When Betting Sheet / Popup Is Open */
            + "body.bapu-bet-open [data-bapu-robot-float='1']{"
            +   "opacity:0!important;"
            +   "visibility:hidden!important;"
            +   "pointer-events:none!important;"
            +   "transform:scale(0.8)!important;"
            +   "transition:opacity 0.14s ease,transform 0.14s ease!important;"
            + "}"

            /* Whole App Base — Zero Black Anywhere */
            + "html,body{"
            +   "background-color:#360e20!important;"
            +   "background-image:var(--bapu-page-grad)!important;"
            +   "color:#ffffff;"
            + "}"

            /* All Main Views & Future Pages */
            + "html body #auth-page,"
            + "html body #dashboard-page,"
            + "html body #activity-page-view,"
            + "html body #promotion-page-view,"
            + "html body #wallet-page-view,"
            + "html body #account-page-view,"
            + "html body #color-game-page,"
            + "html body #deposit-page,"
            + "html body #deposit-page-view,"
            + "html body #withdraw-page,"
            + "html body #withdraw-page-view,"
            + "html body #admin-panel-view,"
            + "html body #download-page,"
            + "html body #download-page-view,"
            + "html body #support-page,"
            + "html body #bapu-poster-splash,"
            + "html body .app-container,"
            + "html body .page-container{"
            +   "background-color:#360e20!important;"
            +   "background-image:var(--bapu-page-grad)!important;"
            + "}"

            /* Top Headers & Navigation Bars (Soft Red-Pink Mix) */
            + "html body .top-header,"
            + "html body .top-navbar,"
            + "html body .main-header,"
            + "html body #main-top-header,"
            + "html body #auth-page .auth-nav-header,"
            + "html body .bapu-act-top-header,"
            + "html body .page-header,"
            + "html body .wingo-header{"
            +   "background:linear-gradient(90deg,#431126 0%,#581833 50%,#431126 100%)!important;"
            +   "border-bottom:1px solid rgba(255,125,168,0.28)!important;"
            + "}"

            /* Bottom Fixed Navigation Bar */
            + "html body .bottom-nav,"
            + "html body #bottom-nav-bar,"
            + "html body nav.bottom-nav{"
            +   "background:linear-gradient(180deg,#4f152e 0%,#3a0f22 100%)!important;"
            +   "border-top:1.2px solid rgba(255,115,160,0.42)!important;"
            +   "box-shadow:0 -4px 18px rgba(45,6,22,0.45)!important;"
            + "}"

            /* Auth Inputs, Cards & Modals */
            + "html body #auth-page .input-combo-box > div:first-child,"
            + "html body #auth-page .custom-input-field{"
            +   "background:#451429!important;"
            +   "border:1px solid rgba(255,130,170,0.34)!important;"
            + "}"
            + "html body #auth-page .custom-input-field:focus-within{"
            +   "border-color:#ff5c93!important;"
            +   "box-shadow:0 0 0 1.5px rgba(255,92,147,0.35)!important;"
            + "}"
            + "html body #bapu-lang-modal,"
            + "html body #bapu-privacy-modal,"
            + "html body #bapu-3pop-overlay{"
            +   "background:rgba(44,8,24,0.72)!important;"
            + "}"
            + "html body .bapu-lang-sheet,"
            + "html body .bapu-priv-card,"
            + "html body .bapu-3pop-card,"
            + "html body .bapu-3pop-body{"
            +   "background:#3d1124!important;"
            +   "border-color:rgba(255,115,160,0.48)!important;"
            + "}"
            + "html body .bapu-3pop-poster-wrap{"
            +   "background:#360e20!important;"
            + "}"
            + "html body .bapu-3pop-textblock{"
            +   "background:linear-gradient(180deg,#4c162e 0%,#3c1023 100%)!important;"
            + "}"
            + "html body .bapu-3pop-tile,"
            + "html body .bapu-3pop-sec{"
            +   "background:#4b162d!important;"
            +   "border:1px solid rgba(255,130,170,0.30)!important;"
            + "}"

            /* Activity Page Cards & Bonus Details Button */
            + "html body #activity-page-view .act-bonus-detail-btn{"
            +   "background:linear-gradient(90deg,#521530,#3d1024)!important;"
            +   "border:1px solid rgba(255,180,205,0.42)!important;"
            +   "color:#ffffff!important;"
            + "}"
            + "html body #activity-page-view .act-feature-card,"
            + "html body #activity-page-view .act-fc-body,"
            + "html body .bapu-act-hd-card,"
            + "html body .bapu-rp-slider-box{"
            +   "background:#46142a!important;"
            +   "border-color:rgba(255,120,165,0.35)!important;"
            + "}"
            + "html body .bapu-rp-counter{"
            +   "background:rgba(68,18,39,0.86)!important;"
            +   "border-color:rgba(255,120,165,0.55)!important;"
            + "}"

            /* Generic Cards, Modals, Boxes, Tables & Future Elements */
            + "html body .card,"
            + "html body .game-card,"
            + "html body .menu-card,"
            + "html body .wallet-card,"
            + "html body .promo-card,"
            + "html body .account-card,"
            + "html body .modal-content,"
            + "html body .modal-box,"
            + "html body .popup-content,"
            + "html body .popup-box,"
            + "html body .admin-card,"
            + "html body .history-card,"
            + "html body .wingo-card,"
            + "html body .wingo-history-box{"
            +   "background-color:#46142a!important;"
            +   "border-color:rgba(255,130,170,0.28)!important;"
            + "}"

            /* Inputs, Selects, Textareas Globally */
            + "html body input:not([type='checkbox']):not([type='radio']):not([type='range']):not([type='file']):not([type='submit']):not([type='button']),"
            + "html body select,"
            + "html body textarea{"
            +   "border-color:rgba(255,130,170,0.32);"
            + "}"
            + "html body #dashboard-page input:not([type='checkbox']):not([type='radio']),"
            + "html body #activity-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #promotion-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #wallet-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #account-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #deposit-page input:not([type='checkbox']):not([type='radio']),"
            + "html body #deposit-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #withdraw-page input:not([type='checkbox']):not([type='radio']),"
            + "html body #withdraw-page-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #admin-panel-view input:not([type='checkbox']):not([type='radio']),"
            + "html body #admin-panel-view select,"
            + "html body #admin-panel-view textarea{"
            +   "background-color:#3f1225!important;"
            +   "color:#ffffff!important;"
            +   "border:1px solid rgba(255,130,170,0.32)!important;"
            + "}"

            /* Keep Scrollbars Matching Soft Red-Pink */
            + "::-webkit-scrollbar{width:5px;height:5px;}"
            + "::-webkit-scrollbar-track{background:#360e20;}"
            + "::-webkit-scrollbar-thumb{background:rgba(255,95,148,0.5);border-radius:99px;}";

        var st = document.createElement("style");
        st.id = "bapu-master-rp-theme-css";
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    /* ----- 3. Smart Auto-Scanner: Replaces Any Hidden/Future Black Inline Backgrounds ----- */
    var SKIP_TAGS = {
        IMG: 1, SVG: 1, PATH: 1, CIRCLE: 1, RECT: 1, POLYGON: 1, LINE: 1, G: 1, DEFS: 1,
        CANVAS: 1, VIDEO: 1, AUDIO: 1, IFRAME: 1, SCRIPT: 1, STYLE: 1, LINK: 1, META: 1,
        OPTION: 1, BR: 1, HR: 1
    };

    function parseColor(str) {
        if (!str || str === "transparent" || str === "rgba(0, 0, 0, 0)") return null;
        var m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
        if (!m) return null;
        return {
            r: parseInt(m[1], 10),
            g: parseInt(m[2], 10),
            b: parseInt(m[3], 10),
            a: m[4] !== undefined ? parseFloat(m[4]) : 1
        };
    }

    function isBlackOrTooDark(c) {
        if (!c || c.a <= 0.15) return false;
        var max = Math.max(c.r, c.g, c.b);
        var min = Math.min(c.r, c.g, c.b);
        if (max <= 38) return true;
        if (max <= 52 && (max - min) <= 14) return true;
        return false;
    }

    function isProtectedElement(el) {
        if (!el || el.nodeType !== 1) return true;
        if (SKIP_TAGS[el.tagName]) return true;
        if (el.getAttribute("data-bapu-robot-float") === "1") return true;
        if (el.getAttribute("data-bapu-back-btn") === "1") return true;
        var id = (el.id || "").toLowerCase();
        var cls = (typeof el.className === "string" ? el.className : "").toLowerCase();
        if (id.indexOf("qr") !== -1 || cls.indexOf("qr") !== -1) return true;
        if (cls.indexOf("ball-") !== -1 || cls.indexOf("dot-") !== -1) return true;
        return false;
    }

    function themeSingleElement(el) {
        if (isProtectedElement(el)) return;
        if (el.getAttribute("data-bapu-rp-ok") === "1") return;

        var cs;
        try {
            cs = window.getComputedStyle(el);
        } catch (e) {
            return;
        }
        if (!cs) return;

        if (cs.backgroundImage && cs.backgroundImage !== "none") {
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        var c = parseColor(cs.backgroundColor);
        if (!isBlackOrTooDark(c)) return;

        if (c.a < 0.94 && (cs.position === "fixed" || cs.position === "absolute")) {
            el.style.setProperty("background-color", "rgba(44, 8, 24, " + Math.min(0.78, Math.max(0.55, c.a)) + ")", "important");
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        if (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA") {
            el.style.setProperty("background-color", "#3f1225", "important");
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        var rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0, height: 0 };
        var isLargePage = (rect.height > window.innerHeight * 0.72 && rect.width >= window.innerWidth * 0.9);

        if (isLargePage) {
            el.style.setProperty("background-color", "#360e20", "important");
            el.style.setProperty("background-image", "var(--bapu-page-grad)", "important");
        } else {
            el.style.setProperty("background-color", "#46142a", "important");
            if (cs.borderStyle !== "none" && cs.borderWidth !== "0px") {
                var bc = parseColor(cs.borderTopColor);
                if (isBlackOrTooDark(bc)) {
                    el.style.setProperty("border-color", "rgba(255, 130, 170, 0.28)", "important");
                }
            }
        }
        el.setAttribute("data-bapu-rp-ok", "1");
    }

    function scanTree(root) {
        if (!root) return;
        if (root.nodeType === 1) themeSingleElement(root);
        if (!root.querySelectorAll) return;
        var nodes = root.querySelectorAll("div, section, main, header, footer, nav, aside, article, ul, li, table, thead, tbody, tr, td, th, form, button, input, select, textarea");
        for (var i = 0; i < nodes.length; i++) {
            themeSingleElement(nodes[i]);
        }
    }

    /* ----- 4. Auto-Hide Floating Robot Icon Over Betting Sheet & Popups ----- */
    var cachedBetMarkers = null;
    var lastBetOpenState = false;

    function isElementVisibleOnScreen(el) {
        if (!el || !document.body || !document.body.contains(el)) return false;
        var rect = el.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return false;
        if (rect.bottom < 10 || rect.top > window.innerHeight - 10) return false;
        if (rect.right < 10 || rect.left > window.innerWidth - 10) return false;
        var cur = el;
        while (cur && cur !== document.body && cur.nodeType === 1) {
            var cs = window.getComputedStyle(cur);
            if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) {
                return false;
            }
            cur = cur.parentElement;
        }
        return true;
    }

    function isElementVisibleInLayout(el) {
        if (!el || !document.body || !document.body.contains(el)) return false;
        var rect = el.getBoundingClientRect();
        if (rect.width < 6 || rect.height < 6) return false;
        var cur = el;
        while (cur && cur !== document.body && cur.nodeType === 1) {
            var cs;
            try { cs = window.getComputedStyle(cur); } catch (e) { return false; }
            if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) {
                return false;
            }
            cur = cur.parentElement;
        }
        return true;
    }

    function tagRobotFloatButtons() {
        if (!document.body) return;
        var all = document.querySelectorAll("div, button, a, span");
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            if (el.getAttribute("data-bapu-robot-float") === "1") continue;
            if (el.getAttribute("data-bapu-back-btn") === "1") continue;
            var cs;
            try { cs = window.getComputedStyle(el); } catch (e) { continue; }
            if (cs.position !== "fixed") continue;

            var rect = el.getBoundingClientRect();
            if (rect.width < 28 || rect.width > 110 || rect.height < 28 || rect.height > 110) continue;
            if (el.closest && el.closest(".bottom-nav, #bottom-nav-bar, nav")) continue;

            var idCls = ((el.id || "") + " " + (typeof el.className === "string" ? el.className : "")).toLowerCase();
            var onclk = (el.getAttribute("onclick") || "").toLowerCase();
            var txt = (el.textContent || "").trim();

            var hasRobotImg = false;
            var imgs = el.querySelectorAll("img");
            for (var k = 0; k < imgs.length; k++) {
                var s = ((imgs[k].src || "") + " " + (imgs[k].alt || "")).toLowerCase();
                if (s.indexOf("robot") !== -1 || s.indexOf("bot") !== -1 || s.indexOf("support") !== -1 || s.indexOf("service") !== -1) {
                    hasRobotImg = true;
                    break;
                }
            }

            var isKnownRobot =
                txt.indexOf("\uD83E\uDD16") !== -1 ||
                hasRobotImg ||
                onclk.indexOf("selfservice") !== -1 ||
                onclk.indexOf("support") !== -1 ||
                idCls.indexOf("robot") !== -1 ||
                idCls.indexOf("support") !== -1 ||
                idCls.indexOf("service") !== -1 ||
                idCls.indexOf("cs-float") !== -1 ||
                idCls.indexOf("bot-float") !== -1 ||
                idCls.indexOf("float-bot") !== -1;

            var br = parseFloat(cs.borderTopLeftRadius) || 0;
            var isRightFloatCircle =
                br >= 20 &&
                rect.right > window.innerWidth * 0.65 &&
                rect.bottom > window.innerHeight * 0.45 &&
                rect.bottom < window.innerHeight - 30;

            if (isKnownRobot || isRightFloatCircle) {
                el.setAttribute("data-bapu-robot-float", "1");
            }
        }
    }

    function collectBetSheetMarkers() {
        var found = [];
        var candidates = document.querySelectorAll("label, span, button, div, p, a");
        for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (el.children && el.children.length > 3) continue;
            var txt = (el.textContent || "").trim().toLowerCase();
            if (!txt || txt.length > 55) continue;
            if (txt.indexOf("pre-sale rules") !== -1 || txt.indexOf("total amount") !== -1) {
                found.push(el);
            }
        }
        return found;
    }

    function isBetSheetOrPopupOpen() {
        var pop3 = document.getElementById("bapu-3pop-overlay");
        if (pop3 && pop3.classList.contains("open")) return true;
        var langM = document.getElementById("bapu-lang-modal");
        if (langM && langM.classList.contains("open")) return true;

        if (!cachedBetMarkers || cachedBetMarkers.length === 0 || !document.body.contains(cachedBetMarkers[0])) {
            cachedBetMarkers = collectBetSheetMarkers();
        }
        for (var i = 0; i < cachedBetMarkers.length; i++) {
            if (isElementVisibleOnScreen(cachedBetMarkers[i])) {
                return true;
            }
        }
        return false;
    }

    function syncRobotWithBetSheet() {
        if (!document.body) return;
        tagRobotFloatButtons();
        var openNow = isBetSheetOrPopupOpen();
        if (openNow !== lastBetOpenState) {
            lastBetOpenState = openNow;
            document.body.classList.toggle("bapu-bet-open", openNow);
        }
    }

    /* ----- 5. Auto-Refresh WinGo Betting Sheet (Always Fresh ₹1 / Qty 1 / X1) ----- */
    var lastBetSheetResetAt = 0;
    var lastBetSheetWasVisible = false;

    function isBetModalVisible() {
        var sheet = document.getElementById("bet-modal-sheet");
        if (!sheet) return false;
        var cs;
        try { cs = window.getComputedStyle(sheet); } catch (e) { return false; }
        return cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.05;
    }

    function resetBettingSheet() {
        var sheet = document.getElementById("bet-modal-sheet");
        if (!sheet) return;
        lastBetSheetResetAt = Date.now();

        var clickables = sheet.querySelectorAll("[onclick], button, div, span");

        var chip1 = null;
        for (var i = 0; i < clickables.length; i++) {
            var oc = clickables[i].getAttribute("onclick") || "";
            if (/setBaseBal\(\s*1\b/.test(oc)) {
                chip1 = clickables[i];
                break;
            }
        }
        if (!chip1) {
            for (var i2 = 0; i2 < clickables.length; i2++) {
                var t1 = (clickables[i2].textContent || "").trim();
                if (t1 === "1" && clickables[i2].children.length === 0 && clickables[i2].id !== "bet-qty") {
                    chip1 = clickables[i2];
                    break;
                }
            }
        }
        if (typeof window.setBaseBal === "function") {
            try {
                if (chip1) window.setBaseBal(1, chip1);
                else window.setBaseBal(1, document.createElement("span"));
            } catch (e) {}
        }

        var mult1 = null;
        for (var j = 0; j < clickables.length; j++) {
            var oc2 = clickables[j].getAttribute("onclick") || "";
            if (/setMult\(\s*1\b/.test(oc2)) {
                mult1 = clickables[j];
                break;
            }
        }
        if (!mult1) {
            for (var j2 = 0; j2 < clickables.length; j2++) {
                var t2 = (clickables[j2].textContent || "").trim().toUpperCase();
                if (t2 === "X1" && clickables[j2].children.length === 0) {
                    mult1 = clickables[j2];
                    break;
                }
            }
        }
        if (typeof window.setMult === "function") {
            try {
                if (mult1) window.setMult(1, mult1);
                else window.setMult(1, document.createElement("span"));
            } catch (e) {}
        }

        var qtyEl = document.getElementById("bet-qty");
        function readQty() {
            if (!qtyEl) return 1;
            var raw = (qtyEl.tagName === "INPUT") ? qtyEl.value : qtyEl.textContent;
            var n = parseInt(String(raw || "1").replace(/[^\d]/g, ""), 10);
            return isNaN(n) ? 1 : n;
        }
        if (typeof window.changeQty === "function") {
            var curQ = readQty();
            if (curQ > 1) {
                try { window.changeQty(-(curQ - 1)); } catch (e) {}
                var guard = 0;
                while (readQty() > 1 && guard < 200) {
                    try { window.changeQty(-1); } catch (e) { break; }
                    guard++;
                }
            }
        }

        var cbs = sheet.querySelectorAll('input[type="checkbox"]');
        for (var c = 0; c < cbs.length; c++) {
            cbs[c].checked = true;
        }

        if (typeof window.updateTotalBetCalc === "function") {
            try { window.updateTotalBetCalc(); } catch (e) {}
        }
    }

    function hookWinGoBettingReset() {
        if (typeof window.openBetSheet === "function" && !window.openBetSheet._bapuResetWrapped) {
            var origOpen = window.openBetSheet;
            var wrappedOpen = function () {
                var res = origOpen.apply(this, arguments);
                resetBettingSheet();
                lastBetSheetWasVisible = isBetModalVisible();
                syncRobotWithBetSheet();
                return res;
            };
            wrappedOpen._bapuResetWrapped = true;
            window.openBetSheet = wrappedOpen;
        }

        if (typeof window.confirmBetSubmit === "function" && !window.confirmBetSubmit._bapuResetWrapped) {
            var origConfirm = window.confirmBetSubmit;
            var wrappedConfirm = function () {
                var res = origConfirm.apply(this, arguments);
                if (!isBetModalVisible()) {
                    resetBettingSheet();
                    lastBetSheetWasVisible = false;
                }
                setTimeout(function () {
                    if (!isBetModalVisible()) {
                        resetBettingSheet();
                        lastBetSheetWasVisible = false;
                    }
                    syncRobotWithBetSheet();
                }, 80);
                return res;
            };
            wrappedConfirm._bapuResetWrapped = true;
            window.confirmBetSubmit = wrappedConfirm;
        }

        if (typeof window.closeBetSheet === "function" && !window.closeBetSheet._bapuResetWrapped) {
            var origClose = window.closeBetSheet;
            var wrappedClose = function () {
                var res = origClose.apply(this, arguments);
                resetBettingSheet();
                lastBetSheetWasVisible = false;
                syncRobotWithBetSheet();
                return res;
            };
            wrappedClose._bapuResetWrapped = true;
            window.closeBetSheet = wrappedClose;
        }
    }

    function watchBetSheetEdge() {
        hookWinGoBettingReset();
        var visNow = isBetModalVisible();
        if (visNow && !lastBetSheetWasVisible) {
            if (Date.now() - lastBetSheetResetAt > 350) {
                resetBettingSheet();
            }
        }
        lastBetSheetWasVisible = visNow;
    }

    /* ----- 6. Smart Back Arrow Manager (v2) ----- */
    var BACK_ARROW_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>';

    var OTHER_PAGES = [
        "auth-page",
        "splash-page",
        "bapu-poster-splash",
        "activity-page-view",
        "activity-page",
        "promotion-page-view",
        "promotion-page",
        "promo-page",
        "wallet-page-view",
        "wallet-page",
        "account-page-view",
        "account-page",
        "color-game-page",
        "deposit-page-view",
        "deposit-page",
        "withdraw-page-view",
        "withdraw-page",
        "admin-panel-view",
        "admin-page",
        "download-page-view",
        "download-page",
        "support-page",
        "support-page-view"
    ];

    var NON_HOME_MARKERS = [
        "today's bonus",
        "bonus details",
        "activity award",
        "betting rebate",
        "super jackpot",
        "yesterday's total commission",
        "direct subordinates",
        "team subordinates",
        "invitation link / qr code",
        "main wallet transfer",
        "3rd party wallet",
        "total withdrawal",
        "game statistics",
        "service center"
    ];

    var cachedTabMarkers = null;
    var lastHomeState = null;
    var lastGlobalBackState = false;

    function isPageVisible(id) {
        var el = document.getElementById(id);
        if (!el) return false;
        var cs;
        try { cs = window.getComputedStyle(el); } catch (e) { return false; }
        if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) return false;
        var r = el.getBoundingClientRect();
        return r.width > 10 && r.height > 10;
    }

    function collectTabTextMarkers() {
        var found = [];
        var nodes = document.querySelectorAll("div, span, button, p, a, h1, h2, h3, h4");
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.children && el.children.length > 2) continue;
            var txt = (el.textContent || "").trim().toLowerCase();
            if (!txt || txt.length > 48) continue;
            for (var m = 0; m < NON_HOME_MARKERS.length; m++) {
                if (txt === NON_HOME_MARKERS[m] || txt.indexOf(NON_HOME_MARKERS[m]) !== -1) {
                    found.push(el);
                    break;
                }
            }
        }
        return found;
    }

    function isNonHomeTabVisibleByContent() {
        if (!cachedTabMarkers || cachedTabMarkers.length === 0 || !document.body.contains(cachedTabMarkers[0])) {
            cachedTabMarkers = collectTabTextMarkers();
        }
        for (var i = 0; i < cachedTabMarkers.length; i++) {
            if (isElementVisibleInLayout(cachedTabMarkers[i])) {
                return true;
            }
        }
        return false;
    }

    function isNonHomeBottomNavActive() {
        var activeEls = document.querySelectorAll(".bottom-nav .active, #bottom-nav-bar .active, nav.bottom-nav .active");
        for (var i = 0; i < activeEls.length; i++) {
            var t = (activeEls[i].textContent || "").trim().toLowerCase();
            if (t === "activity" || t === "promotion" || t === "wallet" || t === "account") {
                return true;
            }
        }
        return false;
    }

    function isHomeActive() {
        if (!isPageVisible("dashboard-page")) return false;
        for (var i = 0; i < OTHER_PAGES.length; i++) {
            if (isPageVisible(OTHER_PAGES[i])) return false;
        }
        if (isNonHomeBottomNavActive()) return false;
        if (isNonHomeTabVisibleByContent()) return false;
        return true;
    }

    function isForgotPasswordView(authEl) {
        if (!authEl) return false;
        var authRect = authEl.getBoundingClientRect();
        var nodes = authEl.querySelectorAll("h1, h2, h3, .auth-title, .auth-heading, div, span, p");
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.children && el.children.length > 1) continue;
            if (el.tagName === "A" || el.tagName === "BUTTON") continue;
            if (el.closest && el.closest("a, button")) continue;
            if (el.getAttribute && el.getAttribute("onclick")) continue;
            var r = el.getBoundingClientRect();
            if (r.width < 10 || r.height < 10) continue;
            if (r.top - authRect.top > 190) continue;
            var fs = 0;
            try { fs = parseFloat(window.getComputedStyle(el).fontSize) || 0; } catch (e) {}
            if (fs < 15) continue;
            var txt = (el.textContent || "").trim().toLowerCase();
            if (!txt || txt.length > 40) continue;
            if (txt.indexOf("forgot password") !== -1 || txt.indexOf("reset password") !== -1) {
                return true;
            }
        }
        return false;
    }

    function clearHideAttr(attrName) {
        var prev = document.querySelectorAll("[" + attrName + "='1']");
        for (var i = 0; i < prev.length; i++) {
            prev[i].removeAttribute(attrName);
        }
    }

    function isBackArrowCandidate(el, containerRect) {
        if (!el || el.nodeType !== 1) return false;
        if (el.getAttribute("data-bapu-back-btn") === "1") return false;
        if (el.tagName === "IMG" || el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA") return false;

        var fullTxt = (el.textContent || "").replace(/\s+/g, "").toLowerCase();
        if (fullTxt.length > 3) return false;
        if (fullTxt.indexOf("\u20B9") !== -1 || fullTxt === "+" || fullTxt.indexOf("en") !== -1) return false;
        if (el.querySelector && el.querySelector("img")) return false;

        var r = el.getBoundingClientRect();
        if (r.width < 6 || r.height < 6 || r.width > 64 || r.height > 64) return false;
        if (r.left - containerRect.left > 75 || r.top - containerRect.top > 105) return false;

        var cls = (typeof el.className === "string" ? el.className : "").toLowerCase();
        var onclk = (el.getAttribute("onclick") || "").toLowerCase();
        if (cls.indexOf("back") !== -1 || onclk.indexOf("showsplash") !== -1 || onclk.indexOf("goback") !== -1 || onclk.indexOf("backto") !== -1) {
            return true;
        }

        if (
            fullTxt === "\u276E" || /* ❮ */
            fullTxt === "\u2039" || /* ‹ */
            fullTxt === "<" ||
            fullTxt === "\u2190" || /* ← */
            fullTxt === "\u25C0" || /* ◀ */
            fullTxt === "\u276C"    /* ❬ */
        ) {
            return true;
        }

        if ((el.tagName === "svg" || el.tagName === "SVG" || (el.querySelector && el.querySelector("svg"))) && r.width <= 54 && r.height <= 54 && fullTxt === "") {
            return true;
        }

        return false;
    }

    function tagBackArrowsInside(root, attrName) {
        if (!root) return;
        var rootRect = root.getBoundingClientRect();
        if (rootRect.width < 10 || rootRect.height < 10) return;
        var nodes = root.querySelectorAll(".nav-back-arrow, .auth-back-btn, [onclick*='showSplashPage'], [onclick*='goBack'], [onclick*='backTo'], span, button, a, div, svg");
        for (var i = 0; i < nodes.length; i++) {
            if (isBackArrowCandidate(nodes[i], rootRect)) {
                nodes[i].setAttribute(attrName, "1");
            }
        }
    }

    function goBackToHome() {
        if (typeof window.switchNavTab === "function") {
            window.switchNavTab("home");
            return;
        }
        var navEls = document.querySelectorAll(".bottom-nav button, .bottom-nav a, .bottom-nav div, #bottom-nav-bar *, nav.bottom-nav *");
        for (var i = 0; i < navEls.length; i++) {
            var t = (navEls[i].textContent || "").trim().toLowerCase();
            if (t === "home") {
                navEls[i].click();
                return;
            }
        }
    }

    function createSmartBackBtn(id, isTopBar) {
        var btn = document.createElement("button");
        btn.id = id;
        btn.type = "button";
        btn.setAttribute("data-bapu-back-btn", "1");
        btn.setAttribute("aria-label", "Back to Home");
        btn.className = "bapu-smart-back-btn" + (isTopBar ? " is-top-bar" : "");
        btn.innerHTML = BACK_ARROW_SVG;
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            goBackToHome();
        });
        return btn;
    }

    function ensureRelativeParent(el) {
        if (!el) return;
        try {
            if (window.getComputedStyle(el).position === "static") {
                el.style.position = "relative";
            }
        } catch (e) {}
    }

    function ensureGlobalBackFloat() {
        var btn = document.getElementById("bapu-global-back-float");
        if (!btn && document.body) {
            btn = document.createElement("button");
            btn.id = "bapu-global-back-float";
            btn.type = "button";
            btn.setAttribute("data-bapu-back-btn", "1");
            btn.setAttribute("aria-label", "Back to Home");
            btn.innerHTML = BACK_ARROW_SVG;
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                goBackToHome();
            });
            document.body.appendChild(btn);
        }
        return btn;
    }

    function hasAnyVisibleBackArrowInPage() {
        var ownIds = ["bapu-back-activity", "bapu-back-wallet", "bapu-back-promotion", "bapu-back-account"];
        for (var i = 0; i < ownIds.length; i++) {
            var ob = document.getElementById(ownIds[i]);
            if (ob && isElementVisibleInLayout(ob)) {
                return true;
            }
        }
        var nativeArrows = document.querySelectorAll(".nav-back-arrow, .auth-back-btn, [onclick*='goBack'], [onclick*='backTo']");
        for (var j = 0; j < nativeArrows.length; j++) {
            var nb = nativeArrows[j];
            if (nb.getAttribute("data-bapu-hide-home-back") === "1" || nb.getAttribute("data-bapu-hide-auth-back") === "1") {
                continue;
            }
            if (isElementVisibleInLayout(nb)) {
                var r = nb.getBoundingClientRect();
                if (r.left >= -5 && r.left <= 85 && r.top >= -5 && r.top <= 110) {
                    return true;
                }
            }
        }
        return false;
    }

    function ensureTabBackButtons() {
        // 1. Activity Page (check both ID and class for logo bar)
        var actPage = document.getElementById("activity-page-view") || document.getElementById("activity-page");
        if (actPage) {
            var actHeader = document.getElementById("bapu-act-top-header") || document.querySelector(".bapu-act-top-header");
            var actBtn = document.getElementById("bapu-back-activity");
            if (actHeader) {
                ensureRelativeParent(actHeader);
                if (!actBtn) {
                    actHeader.appendChild(createSmartBackBtn("bapu-back-activity", false));
                } else if (actBtn.parentNode !== actHeader) {
                    actBtn.classList.remove("is-top-bar");
                    actHeader.appendChild(actBtn);
                }
            } else if (!actBtn) {
                ensureRelativeParent(actPage);
                actPage.appendChild(createSmartBackBtn("bapu-back-activity", true));
            }
        }

        // 2. Wallet Page (top-left of pink Wallet header)
        var walletPage = document.getElementById("wallet-page-view") || document.getElementById("wallet-page");
        if (walletPage && !document.getElementById("bapu-back-wallet")) {
            ensureRelativeParent(walletPage);
            walletPage.appendChild(createSmartBackBtn("bapu-back-wallet", true));
        }

        // 3. Promotion / Agency Page (top-left of pink Agency header)
        var promoPage = document.getElementById("promotion-page-view") || document.getElementById("promotion-page") || document.getElementById("promo-page");
        if (promoPage && !document.getElementById("bapu-back-promotion")) {
            ensureRelativeParent(promoPage);
            promoPage.appendChild(createSmartBackBtn("bapu-back-promotion", true));
        }

        // 4. Account Page (clean top header bar with '<' + Account title)
        var accPage = document.getElementById("account-page-view") || document.getElementById("account-page");
        if (accPage) {
            var accHeader = document.getElementById("bapu-acc-top-header");
            if (!accHeader) {
                accHeader = document.createElement("div");
                accHeader.id = "bapu-acc-top-header";
                accHeader.className = "bapu-acc-top-header";
                accHeader.textContent = "Account";
                accHeader.appendChild(createSmartBackBtn("bapu-back-account", false));
                accPage.insertBefore(accHeader, accPage.firstChild);
            }
            if (!accHeader.getAttribute("data-bapu-sized") && isPageVisible(accPage.id)) {
                try {
                    var acs = window.getComputedStyle(accPage);
                    var pT = parseFloat(acs.paddingTop) || 0;
                    var pL = parseFloat(acs.paddingLeft) || 0;
                    var pR = parseFloat(acs.paddingRight) || 0;
                    if (pT > 0) accHeader.style.marginTop = "-" + pT + "px";
                    if (pL > 0) accHeader.style.marginLeft = "-" + pL + "px";
                    if (pR > 0) accHeader.style.marginRight = "-" + pR + "px";
                    if (pL > 0 || pR > 0) accHeader.style.width = "calc(100% + " + (pL + pR) + "px)";
                } catch (e) {}
                accHeader.setAttribute("data-bapu-sized", "1");
            }
        }

        ensureGlobalBackFloat();
    }

    function updateGlobalBackFloat(onAuth, onSplash, onHome) {
        var gBtn = ensureGlobalBackFloat();
        if (!gBtn) return;

        var modalBlocking = isBetSheetOrPopupOpen() || isBetModalVisible() || isPageVisible("bapu-privacy-modal");
        var shouldShow = !onAuth && !onSplash && !onHome && !modalBlocking && !hasAnyVisibleBackArrowInPage();

        if (shouldShow !== lastGlobalBackState) {
            lastGlobalBackState = shouldShow;
            gBtn.style.setProperty("display", shouldShow ? "flex" : "none", "important");
        }
    }

    function syncBackArrows() {
        if (!document.body) return;
        ensureTabBackButtons();

        var onSplash = isPageVisible("splash-page") || isPageVisible("bapu-poster-splash");
        var onAuth = isPageVisible("auth-page");

        if (onAuth || onSplash) {
            if (lastHomeState !== false) {
                lastHomeState = false;
                document.body.classList.remove("bapu-on-home");
            }
            clearHideAttr("data-bapu-hide-home-back");

            if (onAuth) {
                var authEl = document.getElementById("auth-page");
                if (isForgotPasswordView(authEl)) {
                    clearHideAttr("data-bapu-hide-auth-back");
                } else {
                    tagBackArrowsInside(authEl, "data-bapu-hide-auth-back");
                }
            }
            updateGlobalBackFloat(onAuth, onSplash, false);
            return;
        }

        clearHideAttr("data-bapu-hide-auth-back");

        var onHome = isHomeActive();
        if (onHome !== lastHomeState) {
            lastHomeState = onHome;
            document.body.classList.toggle("bapu-on-home", onHome);
        }

        if (onHome) {
            var homeContainers = document.querySelectorAll("#dashboard-page, #main-top-header, .top-navbar, .top-header, .main-header");
            for (var i = 0; i < homeContainers.length; i++) {
                tagBackArrowsInside(homeContainers[i], "data-bapu-hide-home-back");
            }
        } else {
            clearHideAttr("data-bapu-hide-home-back");
        }

        updateGlobalBackFloat(false, false, onHome);
    }

    var scanTimer = null;
    function scheduleScan() {
        if (scanTimer) clearTimeout(scanTimer);
        scanTimer = setTimeout(function () {
            cachedTabMarkers = null;
            scanTree(document.body);
            syncRobotWithBetSheet();
            watchBetSheetEdge();
            syncBackArrows();
        }, 120);
    }

    function initMasterTheme() {
        setBrowserThemeColor();
        injectMasterCSS();
        hookWinGoBettingReset();
        if (document.body) {
            scanTree(document.body);
            syncRobotWithBetSheet();
            watchBetSheetEdge();
            syncBackArrows();

            document.addEventListener("click", function () {
                setTimeout(function () {
                    syncRobotWithBetSheet();
                    watchBetSheetEdge();
                    syncBackArrows();
                }, 30);
                setTimeout(function () {
                    syncRobotWithBetSheet();
                    watchBetSheetEdge();
                    syncBackArrows();
                }, 180);
            }, true);

            setInterval(function () {
                syncRobotWithBetSheet();
                watchBetSheetEdge();
                syncBackArrows();
            }, 250);

            if (window.MutationObserver) {
                var obs = new MutationObserver(function (mutations) {
                    var needsScan = false;
                    var needsCheck = false;
                    for (var i = 0; i < mutations.length; i++) {
                        var m = mutations[i];
                        if (m.target === document.body && m.attributeName === "class") continue;
                        if (m.target && m.target.nodeType === 1) {
                            if (
                                m.target.id === "bapu-acc-top-header" ||
                                m.target.id === "bapu-global-back-float" ||
                                m.target.getAttribute("data-bapu-back-btn") === "1"
                            ) {
                                continue;
                            }
                        }
                        if (m.addedNodes && m.addedNodes.length > 0) {
                            needsScan = true;
                            needsCheck = true;
                            break;
                        }
                        if (m.type === "attributes" && m.target && m.target.nodeType === 1) {
                            m.target.removeAttribute("data-bapu-rp-ok");
                            needsScan = true;
                            needsCheck = true;
                        }
                    }
                    if (needsCheck) {
                        syncRobotWithBetSheet();
                        watchBetSheetEdge();
                        syncBackArrows();
                    }
                    if (needsScan) scheduleScan();
                });
                obs.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ["style", "class"]
                });
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMasterTheme);
    } else {
        initMasterTheme();
    }
    window.addEventListener("load", function () {
        hookWinGoBettingReset();
        syncBackArrows();
        setTimeout(scheduleScan, 350);
    });
})();
