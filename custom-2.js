/* =========================================================
   BAPU CLUB - 3-STEP WELCOME POPUP FLOW (custom-2.js)
   Shows 3 sequential Red & Pink popups right after
   Register / Login completes (No index.html edit needed!)
   ========================================================= */
(function () {
    if (window.location.search.indexOf("support=1") !== -1) return;
    if (window._bapuTriplePopupLoaded) return;
    window._bapuTriplePopupLoaded = true;

    /* =====================================================
       EASY SETTINGS — Sirf yeh links apne hisaab se badlein
       ===================================================== */
    var CONFIG = {
        POSTER_1_URL: "1798711152902.png?v=1",      // GitHub par upload ki gayi 1st poster image
        POSTER_2_URL: "1798711182430.png?v=1",      // GitHub par upload ki gayi 2nd poster image
        TELEGRAM_URL: "https://t.me/+yNoqV4-94ck2ZTg1",
        WHATSAPP_URL: "",                           // Apna WhatsApp channel/group/wa.me link yahan dalein
        OFFICIAL_SITE_URL: "https://bapuu-club.vercel.app",
        OFFICIAL_SITE_LABEL: "bapuu-club.vercel.app",
        APK_URL: ""                                 // "bapu-club.apk" ya apna direct APK download link yahan dalein
    };

    var SESSION_KEY = "bapu_3popups_shown_v1";
    var currentStep = 0; // 0 = closed, 1, 2, 3
    var wasOnAuth = false;
    var overlayEl = null;

    /* ----- Crisp SVG Icons ----- */
    var SVG_TG = '<svg viewBox="0 0 24 24" width="22" height="22" style="flex-shrink:0;"><circle cx="12" cy="12" r="11" fill="#229ed9"/><path d="M17.2 7.6l-1.9 9.1c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2 0-.3-.4-.1l-6.6 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.2-4.3c.5-.2 1 .1.8.8z" fill="#fff"/></svg>';
    var SVG_WA = '<svg viewBox="0 0 24 24" width="22" height="22" style="flex-shrink:0;"><circle cx="12" cy="12" r="11" fill="#25d366"/><path d="M17.3 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1.1-.2.2-.3.2-.6.1-1.5-.7-2.5-1.4-3.5-3.1-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5-.1-.1-.6-1.5-.9-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z" fill="#fff"/></svg>';
    var SVG_WEB = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" style="flex-shrink:0;"><circle cx="12" cy="12" r="9.5" stroke="#ff89ac" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="#ff89ac" stroke-width="1.5"/><line x1="2.8" y1="9" x2="21.2" y2="9" stroke="#ff89ac" stroke-width="1.4"/><line x1="2.8" y1="15" x2="21.2" y2="15" stroke="#ff89ac" stroke-width="1.4"/></svg>';
    var SVG_DL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" style="flex-shrink:0;"><rect x="3" y="3" width="18" height="18" rx="5" fill="#ff2a6d"/><path d="M12 7v7.5m0 0l-3.2-3.2M12 14.5l3.2-3.2M7.5 17.5h9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    /* ----- Inject Styles (Red & Pink + Gold Theme) ----- */
    function injectStyles() {
        if (document.getElementById("bapu-3pop-css")) return;
        var css = ""
            + "#welcome-popmodal{display:none!important;}"
            + "#bapu-3pop-overlay{display:none;position:fixed;inset:0;width:100%;height:100%;background:rgba(0,0,0,0.78);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:100050;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:'Segoe UI',Roboto,Arial,sans-serif;}"
            + "#bapu-3pop-overlay.open{display:flex;}"
            + "#bapu-3pop-overlay *{box-sizing:border-box;}"
            + ".bapu-3pop-card{width:100%;max-width:348px;max-height:92vh;display:flex;flex-direction:column;background:#1a070e;border:1.5px solid rgba(255,77,125,0.55);border-radius:16px;overflow:hidden;box-shadow:0 16px 44px rgba(0,0,0,0.72),0 0 24px rgba(255,42,109,0.28);animation:bapuPopIn 0.22s ease-out;}"
            + "@keyframes bapuPopIn{from{transform:scale(0.92);opacity:0;}to{transform:scale(1);opacity:1;}}"
            + ".bapu-3pop-head{padding:13px 14px;text-align:center;font-size:17px;font-weight:900;color:#ffffff;letter-spacing:0.2px;background:linear-gradient(90deg,#ff2a6d 0%,#e11d48 55%,#b91c1c 100%);text-shadow:0 1px 4px rgba(0,0,0,0.35);flex-shrink:0;}"
            + ".bapu-3pop-body{overflow-y:auto;-webkit-overflow-scrolling:touch;background:#1a070e;color:#fff;flex:1;}"
            + ".bapu-3pop-poster-wrap{position:relative;width:100%;background:#120509;display:flex;align-items:center;justify-content:center;}"
            + ".bapu-3pop-poster-wrap img{width:100%;height:auto;display:block;object-fit:cover;}"
            + ".bapu-3pop-fallback{display:none;width:100%;padding:28px 18px;text-align:center;background:radial-gradient(circle at 50% 35%,#7c0d2e 0%,#260711 72%,#120509 100%);border-top:1px solid rgba(255,215,0,0.35);border-bottom:1px solid rgba(255,215,0,0.35);}"
            + ".bapu-3pop-fb-crown{font-size:32px;margin-bottom:4px;}"
            + ".bapu-3pop-fb-brand{font-size:18px;font-weight:900;color:#ffd700;letter-spacing:1px;}"
            + ".bapu-3pop-fb-big{font-size:28px;font-weight:900;color:#ffffff;margin:6px 0;text-shadow:0 2px 10px rgba(255,42,109,0.7);}"
            + ".bapu-3pop-fb-sub{display:inline-block;margin-top:6px;padding:5px 14px;border-radius:999px;background:linear-gradient(90deg,#ff2a6d,#b91c1c);color:#ffd700;font-size:13px;font-weight:800;}"
            + ".bapu-3pop-textblock{padding:16px 14px 14px;text-align:center;background:linear-gradient(180deg,#250a14 0%,#18060c 100%);}"
            + ".bapu-3pop-t1{font-size:17px;font-weight:800;color:#f8e8ee;line-height:1.35;margin-bottom:10px;letter-spacing:0.2px;}"
            + ".bapu-3pop-t2{font-size:14.5px;font-weight:600;color:#e6cfd8;line-height:1.4;margin-bottom:10px;}"
            + ".bapu-3pop-t3{font-size:13.5px;font-weight:600;color:#ff8fb3;line-height:1.45;}"
            + ".bapu-3pop-p3wrap{padding:14px 12px 12px;}"
            + ".bapu-3pop-welcome-line{text-align:center;font-size:13px;color:#ead4dc;margin-bottom:12px;}"
            + ".bapu-3pop-welcome-line b{color:#ff89ac;}"
            + ".bapu-3pop-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}"
            + ".bapu-3pop-tile{background:#260b15;border:1px solid #592033;border-radius:12px;padding:12px 8px 10px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;}"
            + ".bapu-3pop-tile-head{display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;font-weight:800;color:#ffffff;}"
            + ".bapu-3pop-tile-sub{font-size:10.5px;color:#c8a4b2;margin-bottom:8px;min-height:15px;word-break:break-all;}"
            + ".bapu-3pop-tile-btn{width:100%;height:34px;border:none;border-radius:8px;font-size:12px;font-weight:800;color:#ffffff;cursor:pointer;padding:0 6px;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;}"
            + ".bapu-3pop-tile-btn:active{transform:scale(0.96);}"
            + ".bapu-btn-tg{background:linear-gradient(90deg,#0284c7,#0ea5e9);}"
            + ".bapu-btn-wa{background:linear-gradient(90deg,#059669,#10b981);}"
            + ".bapu-btn-web{background:linear-gradient(90deg,#ff6b9d,#fda4af);color:#2b0612;}"
            + ".bapu-btn-apk{background:linear-gradient(90deg,#ff2a6d,#b91c1c);color:#ffffff;}"
            + ".bapu-3pop-sec{margin-top:12px;padding:10px 11px;border-radius:10px;background:#240a13;border:1px solid #4d1b2c;font-size:11.5px;line-height:1.45;color:#edd8df;text-align:left;}"
            + ".bapu-3pop-sec b{color:#fbbf24;}"
            + ".bapu-3pop-foot-msg{text-align:center;font-size:12px;color:#d6b8c3;margin-top:12px;margin-bottom:2px;}"
            + ".bapu-3pop-foot-msg b{color:#ffffff;}"
            + "#bapu-3pop-toast{display:none;margin:10px 0 0;padding:8px 10px;border-radius:8px;background:rgba(255,42,109,0.2);border:1px solid #ff5d8f;color:#ffd5e1;font-size:11.5px;line-height:1.4;text-align:center;}"
            + ".bapu-3pop-confirm{width:100%;height:50px;border:none;background:linear-gradient(90deg,#ff2a6d 0%,#e11d48 55%,#b91c1c 100%);color:#ffffff;font-size:17px;font-weight:900;letter-spacing:0.3px;cursor:pointer;flex-shrink:0;-webkit-tap-highlight-color:transparent;}"
            + ".bapu-3pop-confirm:active{filter:brightness(0.92);}";

        var st = document.createElement("style");
        st.id = "bapu-3pop-css";
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    /* ----- Helper Functions ----- */
    function isElVisible(id) {
        var el = document.getElementById(id);
        if (!el) return false;
        var cs = window.getComputedStyle(el);
        return cs.display !== "none" && cs.visibility !== "hidden";
    }

    function showToast(msg) {
        var t = document.getElementById("bapu-3pop-toast");
        if (!t) {
            alert(msg);
            return;
        }
        t.innerText = msg;
        t.style.display = "block";
        clearTimeout(t._timer);
        t._timer = setTimeout(function () {
            t.style.display = "none";
        }, 4500);
    }

    function openExternalUrl(url) {
        try {
            var win = window.open(url, "_blank", "noopener,noreferrer");
            if (!win) window.location.href = url;
        } catch (e) {
            window.location.href = url;
        }
    }

    function handleTelegramClick() {
        var url = (CONFIG.TELEGRAM_URL || "").trim();
        if (!url) {
            showToast("Telegram link abhi custom-2.js me set nahi hai.");
            return;
        }
        openExternalUrl(url);
    }

    function handleWhatsAppClick() {
        var url = (CONFIG.WHATSAPP_URL || "").trim();
        if (!url) {
            showToast("WhatsApp link lagane ke liye custom-2.js me CONFIG.WHATSAPP_URL me apna channel/group link dalein.");
            return;
        }
        openExternalUrl(url);
    }

    function handleSiteClick() {
        var url = (CONFIG.OFFICIAL_SITE_URL || "").trim();
        if (!url) return;
        openExternalUrl(url);
    }

    function handleApkDownloadClick() {
        var apk = (CONFIG.APK_URL || "").trim();
        if (!apk && typeof window.officialApkUrl === "string") {
            apk = window.officialApkUrl.trim();
        }
        if (apk) {
            var a = document.createElement("a");
            a.href = apk;
            a.setAttribute("download", "BapuClub.apk");
            a.setAttribute("target", "_blank");
            a.setAttribute("rel", "noopener");
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showToast("Bapu Club APK download shuru ho raha hai...");
            return;
        }
        closeAllPopups();
        if (typeof window.openDownloadPage === "function") {
            window.openDownloadPage();
        } else if (typeof window.triggerPWAInstall === "function") {
            window.triggerPWAInstall();
        } else {
            alert("APK download link abhi set nahi hai. custom-2.js me CONFIG.APK_URL dalein.");
        }
    }

    /* ----- Build Modal Container ----- */
    function ensureOverlay() {
        if (overlayEl && document.body.contains(overlayEl)) return overlayEl;
        overlayEl = document.createElement("div");
        overlayEl.id = "bapu-3pop-overlay";
        document.body.appendChild(overlayEl);
        return overlayEl;
    }

    function renderStep(step) {
        currentStep = step;
        var ov = ensureOverlay();

        if (step === 1) {
            ov.innerHTML = ''
                + '<div class="bapu-3pop-card">'
                +   '<div class="bapu-3pop-head">Deposit Now and Get 3% - 8%</div>'
                +   '<div class="bapu-3pop-body">'
                +     '<div class="bapu-3pop-poster-wrap">'
                +       '<img src="' + CONFIG.POSTER_1_URL + '" alt="Bapu Club Deposit Bonus" id="bapu-pop1-img">'
                +       '<div class="bapu-3pop-fallback" id="bapu-pop1-fb">'
                +         '<div class="bapu-3pop-fb-crown">👑</div>'
                +         '<div class="bapu-3pop-fb-brand">BAPU CLUB</div>'
                +         '<div class="bapu-3pop-fb-big">DEPOSIT BONUS</div>'
                +         '<div class="bapu-3pop-fb-big" style="color:#ffd700;">GET 3% - 8%</div>'
                +         '<div class="bapu-3pop-fb-sub">EXTRA BONUS • 2027</div>'
                +       '</div>'
                +     '</div>'
                +   '</div>'
                +   '<button type="button" class="bapu-3pop-confirm" id="bapu-3pop-next">Confirm</button>'
                + '</div>';

            var img1 = document.getElementById("bapu-pop1-img");
            if (img1) {
                img1.onerror = function () {
                    img1.style.display = "none";
                    var fb = document.getElementById("bapu-pop1-fb");
                    if (fb) fb.style.display = "block";
                };
            }
            document.getElementById("bapu-3pop-next").addEventListener("click", function () {
                renderStep(2);
            });
            ov.classList.add("open");
            return;
        }

        if (step === 2) {
            ov.innerHTML = ''
                + '<div class="bapu-3pop-card">'
                +   '<div class="bapu-3pop-head">🦋 Welcome to the New Bapu Club</div>'
                +   '<div class="bapu-3pop-body">'
                +     '<div class="bapu-3pop-textblock">'
                +       '<div class="bapu-3pop-t1">ENTER THE WORLD OF BAPU CLUB 📢</div>'
                +       '<div class="bapu-3pop-t2">Premium Gaming Experience With Bigger Rewards</div>'
                +       '<div class="bapu-3pop-t3">Exclusive Promotions • VIP Benefits<br>• Endless Fun</div>'
                +     '</div>'
                +     '<div class="bapu-3pop-poster-wrap">'
                +       '<img src="' + CONFIG.POSTER_2_URL + '" alt="Welcome to Bapu Club" id="bapu-pop2-img">'
                +       '<div class="bapu-3pop-fallback" id="bapu-pop2-fb">'
                +         '<div class="bapu-3pop-fb-brand">WELCOME!</div>'
                +         '<div class="bapu-3pop-fb-big" style="color:#ffd700;">BAPU CLUB</div>'
                +         '<div class="bapu-3pop-fb-sub">Bigger Rewards • VIP Perks • Jackpots</div>'
                +       '</div>'
                +     '</div>'
                +   '</div>'
                +   '<button type="button" class="bapu-3pop-confirm" id="bapu-3pop-next">Confirm</button>'
                + '</div>';

            var img2 = document.getElementById("bapu-pop2-img");
            if (img2) {
                img2.onerror = function () {
                    img2.style.display = "none";
                    var fb = document.getElementById("bapu-pop2-fb");
                    if (fb) fb.style.display = "block";
                };
            }
            document.getElementById("bapu-3pop-next").addEventListener("click", function () {
                renderStep(3);
            });
            ov.classList.add("open");
            return;
        }

        if (step === 3) {
            ov.innerHTML = ''
                + '<div class="bapu-3pop-card">'
                +   '<div class="bapu-3pop-head">Welcome To BAPU CLUB</div>'
                +   '<div class="bapu-3pop-body">'
                +     '<div class="bapu-3pop-p3wrap">'
                +       '<div class="bapu-3pop-welcome-line"><b>Welcome back!</b> Use the official links below.</div>'
                +       '<div class="bapu-3pop-grid">'
                +         '<div class="bapu-3pop-tile">'
                +           '<div class="bapu-3pop-tile-head">' + SVG_TG + '<span>Telegram</span></div>'
                +           '<div class="bapu-3pop-tile-sub">News &amp; updates</div>'
                +           '<button type="button" class="bapu-3pop-tile-btn bapu-btn-tg" id="bapu-p3-tg">Open Telegram</button>'
                +         '</div>'
                +         '<div class="bapu-3pop-tile">'
                +           '<div class="bapu-3pop-tile-head">' + SVG_WA + '<span>WhatsApp</span></div>'
                +           '<div class="bapu-3pop-tile-sub">Daily gift codes</div>'
                +           '<button type="button" class="bapu-3pop-tile-btn bapu-btn-wa" id="bapu-p3-wa">Join WhatsApp</button>'
                +         '</div>'
                +         '<div class="bapu-3pop-tile">'
                +           '<div class="bapu-3pop-tile-head">' + SVG_WEB + '<span>Official Site</span></div>'
                +           '<div class="bapu-3pop-tile-sub">' + CONFIG.OFFICIAL_SITE_LABEL + '</div>'
                +           '<button type="button" class="bapu-3pop-tile-btn bapu-btn-web" id="bapu-p3-web">Visit Website</button>'
                +         '</div>'
                +         '<div class="bapu-3pop-tile">'
                +           '<div class="bapu-3pop-tile-head">' + SVG_DL + '<span>BAPU CLUB</span></div>'
                +           '<div class="bapu-3pop-tile-sub">App for Android</div>'
                +           '<button type="button" class="bapu-3pop-tile-btn bapu-btn-apk" id="bapu-p3-apk">Download APK</button>'
                +         '</div>'
                +       '</div>'
                +       '<div id="bapu-3pop-toast"></div>'
                +       '<div class="bapu-3pop-sec"><b>Security:</b> Never share your OTP, password, or security codes.</div>'
                +       '<div class="bapu-3pop-foot-msg">Best of luck from the <b>BAPU CLUB</b> team!</div>'
                +     '</div>'
                +   '</div>'
                +   '<button type="button" class="bapu-3pop-confirm" id="bapu-3pop-next">Confirm</button>'
                + '</div>';

            document.getElementById("bapu-p3-tg").addEventListener("click", handleTelegramClick);
            document.getElementById("bapu-p3-wa").addEventListener("click", handleWhatsAppClick);
            document.getElementById("bapu-p3-web").addEventListener("click", handleSiteClick);
            document.getElementById("bapu-p3-apk").addEventListener("click", handleApkDownloadClick);
            document.getElementById("bapu-3pop-next").addEventListener("click", closeAllPopups);
            ov.classList.add("open");
        }
    }

    function startPopupSequence() {
        if (currentStep > 0) return;
        try {
            sessionStorage.setItem(SESSION_KEY, "1");
        } catch (e) {}
        var oldPop = document.getElementById("welcome-popmodal");
        if (oldPop) oldPop.style.display = "none";
        renderStep(1);
    }

    function closeAllPopups() {
        currentStep = 0;
        if (overlayEl) overlayEl.classList.remove("open");
        if (typeof window.closeWelcomePopup === "function") {
            try { window.closeWelcomePopup(); } catch (e) {}
        }
    }

    window.showBapuWelcomePopups = function () {
        currentStep = 0;
        renderStep(1);
    };

    function checkPopupTrigger() {
        var authOpen = isElVisible("auth-page");
        var splashOpen = isElVisible("bapu-poster-splash");
        var dashOpen = isElVisible("dashboard-page");
        var adminOpen = isElVisible("admin-panel-view");
        var gameOpen = isElVisible("color-game-page");

        if (authOpen) {
            wasOnAuth = true;
            try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
            if (currentStep > 0) closeAllPopups();
            return;
        }

        if (splashOpen || adminOpen || gameOpen || !dashOpen) return;

        var alreadyShown = false;
        try { alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1"; } catch (e) {}

        var oldPop = document.getElementById("welcome-popmodal");
        var oldPopTriggered = oldPop && (oldPop.style.display === "flex" || oldPop.style.display === "block");

        if (!alreadyShown && (wasOnAuth || oldPopTriggered || currentStep === 0)) {
            wasOnAuth = false;
            startPopupSequence();
        }
    }

    injectStyles();
    ensureOverlay();
    checkPopupTrigger();
    setInterval(checkPopupTrigger, 300);

    if (window.MutationObserver) {
        var obs = new MutationObserver(checkPopupTrigger);
        ["auth-page", "dashboard-page", "welcome-popmodal", "bapu-poster-splash"].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) obs.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
        });
    }
})();
