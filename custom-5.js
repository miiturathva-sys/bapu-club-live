/* =========================================================
   BAPU CLUB - MASTER SOFT RED & PINK THEME (custom-5.js)
   1. Removes ALL black/charcoal backgrounds across entire game
   2. Balanced, subtle Red + Pink mix (not too bright, not dark)
   3. Auto-themes any new page/popup/widget added in the future
   4. Safely preserves QR Scanner white box & WinGo colors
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
            + "html body #withdraw-page,"
            + "html body #admin-panel-view,"
            + "html body #download-page,"
            + "html body #support-page,"
            + "html body #bapu-poster-splash,"
            + "html body .app-container,"
            + "html body .page-container{"
            +   "background-color:#360e20!important;"
            +   "background-image:var(--bapu-page-grad)!important;"
            + "}"

            /* Top Headers & Navigation Bars (Soft Red-Pink Mix) */
            + "html body .top-header,"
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

            /* Auth Inputs, Cards & Modals (Upgrade #120509 / #240c14 -> Soft Red-Pink) */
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

            /* Activity Page Cards & Bonus Details Button (Zero Black) */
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

            /* Inputs, Selects, Textareas Globally (Smooth Original Look) */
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
            + "html body #withdraw-page input:not([type='checkbox']):not([type='radio']),"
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
        // Pure black, near-black, dark charcoal, or dark grey (including #000..#262626 and old #120509..#240c14)
        if (max <= 38) return true;
        if (max <= 52 && (max - min) <= 14) return true;
        return false;
    }

    function isProtectedElement(el) {
        if (!el || el.nodeType !== 1) return true;
        if (SKIP_TAGS[el.tagName]) return true;
        var id = (el.id || "").toLowerCase();
        var cls = (typeof el.className === "string" ? el.className : "").toLowerCase();
        // Protect QR boxes & WinGo color indicators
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

        // If element already has a colorful gradient/image, don't overwrite it
        if (cs.backgroundImage && cs.backgroundImage !== "none") {
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        var c = parseColor(cs.backgroundColor);
        if (!isBlackOrTooDark(c)) return;

        // Semi-transparent modal/popup backdrop overlay (e.g. rgba(0,0,0,0.75))
        if (c.a < 0.94 && (cs.position === "fixed" || cs.position === "absolute")) {
            el.style.setProperty("background-color", "rgba(44, 8, 24, " + Math.min(0.78, Math.max(0.55, c.a)) + ")", "important");
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        // Inputs / form controls
        if (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA") {
            el.style.setProperty("background-color", "#3f1225", "important");
            el.setAttribute("data-bapu-rp-ok", "1");
            return;
        }

        // Full-width / large page containers vs normal cards/rows
        var rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0, height: 0 };
        var isLargePage = (rect.height > window.innerHeight * 0.72 && rect.width >= window.innerWidth * 0.9);

        if (isLargePage) {
            el.style.setProperty("background-color", "#360e20", "important");
            el.style.setProperty("background-image", "var(--bapu-page-grad)", "important");
        } else {
            el.style.setProperty("background-color", "#46142a", "important");
            if (cs.borderStyle === "none" || cs.borderWidth === "0px") {
                // Keep layout clean without adding unwanted borders to tiny wrappers
            } else {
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

    var scanTimer = null;
    function scheduleScan() {
        if (scanTimer) clearTimeout(scanTimer);
        scanTimer = setTimeout(function () {
            scanTree(document.body);
        }, 120);
    }

    function initMasterTheme() {
        setBrowserThemeColor();
        injectMasterCSS();
        if (document.body) {
            scanTree(document.body);
            if (window.MutationObserver) {
                var obs = new MutationObserver(function (mutations) {
                    var needsScan = false;
                    for (var i = 0; i < mutations.length; i++) {
                        if (mutations[i].addedNodes && mutations[i].addedNodes.length > 0) {
                            needsScan = true;
                            break;
                        }
                        if (mutations[i].type === "attributes" && mutations[i].target) {
                            var t = mutations[i].target;
                            if (t.nodeType === 1) {
                                t.removeAttribute("data-bapu-rp-ok");
                                needsScan = true;
                            }
                        }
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
        setTimeout(scheduleScan, 350);
    });
})();
