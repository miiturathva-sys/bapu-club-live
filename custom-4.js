/* =========================================================
   BAPU CLUB - ACTIVITY PAGE PRO REDESIGN (custom-4.js)
   Original-style layout in Red & Pink + Gold Theme
   Uses your 5 newly uploaded HD posters (No extra upload!)
   ========================================================= */
(function () {
    if (window.location.search.indexOf("support=1") !== -1) return;
    if (window._bapuActivityProV2Loaded) return;
    window._bapuActivityProV2Loaded = true;

    /* =====================================================
       5 HD POSTERS (Exact same 5 files uploaded on GitHub)
       Order ya action badalna ho to bas yahan change karein
       ===================================================== */
    var ACTIVITY_POSTERS = [
        { img: "1798713856014.png", action: "iphone",  alt: "Bapu Club Activity Offer 1" },
        { img: "1798713769626.png", action: "cricket", alt: "Bapu Club Activity Offer 2" },
        { img: "1798713731877.png", action: "deposit", alt: "Bapu Club Activity Offer 3" },
        { img: "1798713685556.png", action: "invite",  alt: "Bapu Club Activity Offer 4" },
        { img: "1798713620377.png", action: "checkin", alt: "Bapu Club Activity Offer 5" }
    ];

    function runPosterAction(action) {
        var actions = {
            iphone: function () {
                if (typeof window.openSuperJackpotModal === "function") window.openSuperJackpotModal();
            },
            cricket: function () {
                if (typeof window.openWingoGame === "function") window.openWingoGame();
            },
            wingo: function () {
                if (typeof window.openWingoGame === "function") window.openWingoGame();
            },
            deposit: function () {
                if (typeof window.openDepositPage === "function") window.openDepositPage();
            },
            first_deposit: function () {
                if (typeof window.openFirstDepositModal === "function") window.openFirstDepositModal();
                else if (typeof window.openDepositPage === "function") window.openDepositPage();
            },
            invite: function () {
                if (typeof window.openPartnerRewardsModal === "function") window.openPartnerRewardsModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("promotion");
            },
            checkin: function () {
                if (typeof window.openAttendanceModal === "function") window.openAttendanceModal();
            },
            vip: function () {
                if (typeof window.openVipInfoModal === "function") window.openVipInfoModal();
            },
            rebate: function () {
                if (typeof window.openBettingRebateModal === "function") window.openBettingRebateModal();
            },
            activity: function () {
                if (typeof window.openActivityAwardModal === "function") window.openActivityAwardModal();
            }
        };
        if (typeof actions[action] === "function") {
            actions[action]();
        }
    }

    /* ----- Brand Header SVG (Unique gradient ID) ----- */
    var BRAND_LOGO_SVG = ''
        + '<svg viewBox="0 0 240 76" xmlns="http://www.w3.org/2000/svg" class="bapu-act-logo-svg" aria-label="BAPU CLUB">'
        +   '<defs>'
        +     '<linearGradient id="bapuActGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">'
        +       '<stop offset="0%" stop-color="#fff07a"/>'
        +       '<stop offset="50%" stop-color="#ffb703"/>'
        +       '<stop offset="100%" stop-color="#e85d04"/>'
        +     '</linearGradient>'
        +   '</defs>'
        +   '<path d="M88 30 C66 24, 46 14, 24 6 C34 18, 48 25, 68 30 C50 28, 36 22, 22 16 C32 25, 48 31, 68 34 C54 34, 42 30, 30 26 C40 33, 55 37, 74 38 Z" fill="url(#bapuActGoldGrad)"/>'
        +   '<path d="M152 30 C174 24, 194 14, 216 6 C206 18, 192 25, 172 30 C190 28, 204 22, 218 16 C208 25, 192 31, 172 34 C186 34, 198 30, 210 26 C200 33, 185 37, 166 38 Z" fill="url(#bapuActGoldGrad)"/>'
        +   '<path d="M95 34 L90 15 L106 25 L120 8 L134 25 L150 15 L145 34 Z" fill="url(#bapuActGoldGrad)" stroke="#4a1c00" stroke-width="1.2"/>'
        +   '<rect x="95" y="35" width="50" height="5" rx="2" fill="url(#bapuActGoldGrad)"/>'
        +   '<polygon points="120,41 122,45 126,46 122,48 120,52 118,48 114,46 118,45" fill="#fff07a"/>'
        +   '<text x="120" y="70" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-weight="900" font-size="24" letter-spacing="1.2" fill="url(#bapuActGoldGrad)" stroke="#3b1500" stroke-width="0.8">BAPU CLUB</text>'
        + '</svg>';

    /* ----- 5 Glassy White Icons (Original Style) ----- */
    var ICON_SVGS = [
        /* 1. Activity Award (Medal) */
        '<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M11 6h14v7.5L18 18l-7-4.5V6z" fill="#fff" opacity="0.72"/><circle cx="18" cy="22.5" r="7.5" fill="#fff" opacity="0.96"/><path d="M18 18.2l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L18 18.2z" fill="#ff6b6b" opacity="0.75"/></svg>',
        /* 2. Invitation Bonus (User Plus) */
        '<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><circle cx="16" cy="13" r="5" fill="#fff" opacity="0.95"/><path d="M8.5 27c0-4.2 3.3-7 7.5-7s7.5 2.8 7.5 7v1.2h-15V27z" fill="#fff" opacity="0.82"/><circle cx="26" cy="23.5" r="4.5" fill="#fff"/><path d="M26 21.3v4.4M23.8 23.5h4.4" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round"/></svg>',
        /* 3. Betting Rebate (Wallet + Coin) */
        '<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><rect x="6.5" y="10" width="23" height="17" rx="4" fill="#fff" opacity="0.88"/><rect x="20" y="15.5" width="10" height="6" rx="2.5" fill="#fff"/><circle cx="23.5" cy="18.5" r="1.4" fill="#f59e0b"/><circle cx="13.5" cy="18.5" r="3.2" fill="#f59e0b" opacity="0.45"/></svg>',
        /* 4. Super Jackpot (Trophy) */
        '<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M12 8h12v7a6 6 0 0 1-12 0V8z" fill="#fff" opacity="0.96"/><path d="M12 10H8.5a3 3 0 0 0 3 4.8M24 10h3.5a3 3 0 0 1-3 4.8" stroke="#fff" stroke-width="2.1" stroke-linecap="round" opacity="0.85"/><rect x="16" y="20.5" width="4" height="4.5" fill="#fff" opacity="0.9"/><rect x="12" y="25" width="12" height="3" rx="1.5" fill="#fff"/></svg>',
        /* 5. First Gift (Gift Box) */
        '<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><rect x="7.5" y="14.5" width="21" height="5" rx="1.8" fill="#fff" opacity="0.96"/><rect x="9.5" y="20" width="17" height="9" rx="2" fill="#fff" opacity="0.82"/><rect x="16.5" y="14.5" width="3" height="14.5" fill="#ff2a6d" opacity="0.45"/><path d="M18 14.5c-2.8-3.8-6.5-3.2-6-1.2.4 1.5 3.2 1.2 6 1.2zm0 0c2.8-3.8 6.5-3.2 6-1.2-.4 1.5-3.2 1.2-6 1.2z" fill="#fff"/></svg>'
    ];

    /* ----- 3D-Style Vector Art for Gifts & Attendance Cards ----- */
    var GIFTS_ART_SVG = ''
        + '<svg viewBox="0 0 220 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
        +   '<defs>'
        +     '<linearGradient id="bapuGiftBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff4d7d"/><stop offset="55%" stop-color="#ff758c"/><stop offset="100%" stop-color="#ffb199"/></linearGradient>'
        +     '<linearGradient id="bapuEnvMain" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff1e56"/><stop offset="100%" stop-color="#a8072b"/></linearGradient>'
        +     '<linearGradient id="bapuEnvBack" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff5d8f"/><stop offset="100%" stop-color="#c9184a"/></linearGradient>'
        +     '<linearGradient id="bapuCoinG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff3b0"/><stop offset="50%" stop-color="#ffc300"/><stop offset="100%" stop-color="#d97706"/></linearGradient>'
        +   '</defs>'
        +   '<rect width="220" height="120" fill="url(#bapuGiftBg)"/>'
        +   '<circle cx="170" cy="24" r="46" fill="#fff" opacity="0.14"/>'
        +   '<circle cx="42" cy="96" r="34" fill="#ffe066" opacity="0.18"/>'
        /* Floating Coins */
        +   '<ellipse cx="52" cy="26" rx="11" ry="7" transform="rotate(-18 52 26)" fill="url(#bapuCoinG)" opacity="0.92"/>'
        +   '<ellipse cx="182" cy="86" rx="13" ry="8" transform="rotate(20 182 86)" fill="url(#bapuCoinG)" opacity="0.9"/>'
        +   '<circle cx="174" cy="34" r="6" fill="#fff3b0" opacity="0.85"/>'
        /* Back Envelope */
        +   '<g transform="translate(50,30) rotate(-22)">'
        +     '<rect x="0" y="0" width="54" height="72" rx="10" fill="url(#bapuEnvBack)" stroke="#ffd6e0" stroke-width="1" stroke-opacity="0.4"/>'
        +     '<path d="M0 16 Q27 36 54 16" fill="none" stroke="#ffd166" stroke-width="2.2"/>'
        +     '<circle cx="27" cy="26" r="7" fill="url(#bapuCoinG)"/>'
        +   '</g>'
        /* Front Envelope */
        +   '<g transform="translate(96,12) rotate(11)">'
        +     '<rect x="0" y="0" width="66" height="88" rx="12" fill="url(#bapuEnvMain)" stroke="#ffd166" stroke-width="1.2" stroke-opacity="0.6"/>'
        +     '<path d="M0 24 Q33 48 66 24" fill="none" stroke="#ffd166" stroke-width="2.6"/>'
        +     '<circle cx="33" cy="36" r="10.5" fill="url(#bapuCoinG)"/>'
        +     '<text x="33" y="40.5" text-anchor="middle" font-size="11" font-weight="900" fill="#991b1b">₹</text>'
        +   '</g>'
        /* Sparkles */
        +   '<path d="M38 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" opacity="0.85"/>'
        +   '<path d="M188 46l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#fff3b0"/>'
        + '</svg>';

    var ATTENDANCE_ART_SVG = ''
        + '<svg viewBox="0 0 220 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
        +   '<defs>'
        +     '<linearGradient id="bapuAttBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff5e7e"/><stop offset="55%" stop-color="#ff8c69"/><stop offset="100%" stop-color="#ffd166"/></linearGradient>'
        +     '<linearGradient id="bapuCalTop" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#e11d48"/><stop offset="100%" stop-color="#ff2a6d"/></linearGradient>'
        +     '<linearGradient id="bapuGoldC" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff3b0"/><stop offset="55%" stop-color="#ffb703"/><stop offset="100%" stop-color="#d97706"/></linearGradient>'
        +   '</defs>'
        +   '<rect width="220" height="120" fill="url(#bapuAttBg)"/>'
        +   '<circle cx="48" cy="24" r="42" fill="#fff" opacity="0.14"/>'
        /* Floating Coupons & Coins */
        +   '<g transform="translate(22,22) rotate(-18)"><rect width="34" height="20" rx="4" fill="#ffd166" opacity="0.92"/><text x="17" y="13.5" text-anchor="middle" font-size="9" font-weight="900" fill="#991b1b">₹100</text></g>'
        +   '<g transform="translate(166,24) rotate(18)"><rect width="34" height="20" rx="4" fill="#fff3b0" opacity="0.92"/><text x="17" y="13.5" text-anchor="middle" font-size="9" font-weight="900" fill="#991b1b">7 DAYS</text></g>'
        +   '<circle cx="38" cy="88" r="11" fill="url(#bapuGoldC)"/>'
        +   '<circle cx="186" cy="84" r="10" fill="url(#bapuGoldC)"/>'
        /* 3D Calendar Base */
        +   '<g transform="translate(68,16)">'
        +     '<rect x="2" y="12" width="84" height="82" rx="12" fill="#9f1239" opacity="0.35"/>'
        +     '<rect x="0" y="8" width="82" height="80" rx="12" fill="#fff8fa"/>'
        +     '<path d="M0 20a12 12 0 0 1 12-12h58a12 12 0 0 1 12 12v10H0V20z" fill="url(#bapuCalTop)"/>'
        /* Calendar Rings */
        +     '<rect x="16" y="1" width="8" height="16" rx="4" fill="#ffd166" stroke="#991b1b" stroke-width="1"/>'
        +     '<rect x="37" y="1" width="8" height="16" rx="4" fill="#ffd166" stroke="#991b1b" stroke-width="1"/>'
        +     '<rect x="58" y="1" width="8" height="16" rx="4" fill="#ffd166" stroke="#991b1b" stroke-width="1"/>'
        /* Grid Dots / Checkmarks */
        +     '<circle cx="18" cy="45" r="5" fill="#ff2a6d" opacity="0.25"/>'
        +     '<circle cx="41" cy="45" r="5" fill="#ff2a6d" opacity="0.25"/>'
        +     '<circle cx="64" cy="45" r="5" fill="#ffb703" opacity="0.45"/>'
        +     '<circle cx="18" cy="67" r="5" fill="#ff2a6d" opacity="0.25"/>'
        +     '<circle cx="41" cy="67" r="5" fill="#ff2a6d" opacity="0.9"/>'
        +     '<path d="M38.5 67l1.8 1.8 3.6-3.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>'
        +     '<circle cx="64" cy="67" r="5" fill="#ffd166"/>'
        +   '</g>'
        /* 3D Golden Pencil */
        +   '<g transform="translate(148,34) rotate(28)">'
        +     '<rect x="0" y="0" width="12" height="52" rx="3" fill="url(#bapuGoldC)"/>'
        +     '<polygon points="0,52 12,52 6,64" fill="#fde68a"/>'
        +     '<polygon points="4,60 8,60 6,64" fill="#4c0519"/>'
        +     '<rect x="0" y="0" width="12" height="9" rx="2" fill="#ff2a6d"/>'
        +   '</g>'
        + '</svg>';

    function injectStyles() {
        if (document.getElementById("bapu-act-pro-v2-css")) return;
        var css = ""
            /* Activity Page Full Reset to Match Original Pro Look */
            + "#activity-page-view{background:#120509!important;padding:0 0 118px 0!important;margin:0!important;min-height:100vh!important;width:100%!important;box-sizing:border-box!important;font-family:'Segoe UI',Roboto,Arial,sans-serif!important;}"
            + "#activity-page-view *{box-sizing:border-box;}"
            /* Clean Top Brand Bar (Logo Only) */
            + ".bapu-act-top-header{height:54px;width:100%;background:#1e0810;display:flex;align-items:center;justify-content:center;padding:4px 14px;border-bottom:1px solid rgba(255,42,109,0.16);}"
            + ".bapu-act-logo-svg{height:42px;width:auto;max-width:165px;display:block;}"
            /* Full-Width Bonus Banner (No Yellow Box Border!) */
            + "#activity-page-view .act-hero-bonus-card{width:100%!important;margin:0!important;border-radius:0!important;border:none!important;box-shadow:none!important;padding:18px 16px 20px!important;background:linear-gradient(100deg,#ff2a6d 0%,#e11d48 52%,#b91c1c 100%)!important;display:flex!important;flex-direction:column!important;align-items:center!important;}"
            + "#activity-page-view .act-bonus-cols{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-around!important;margin-bottom:16px!important;}"
            + "#activity-page-view .act-bonus-col{flex:1!important;text-align:center!important;}"
            + "#activity-page-view .act-bonus-lbl{font-size:13px!important;font-weight:500!important;color:rgba(255,255,255,0.88)!important;margin-bottom:6px!important;}"
            + "#activity-page-view .act-bonus-val{font-size:23px!important;font-weight:900!important;color:#ffffff!important;letter-spacing:0.3px!important;text-shadow:0 2px 6px rgba(0,0,0,0.22)!important;}"
            + "#activity-page-view .act-bonus-divider{width:1px!important;height:38px!important;background:rgba(255,255,255,0.28)!important;}"
            + "#activity-page-view .act-bonus-detail-btn{background:#1b070f!important;color:#ffffff!important;border:1px solid rgba(255,180,200,0.22)!important;border-radius:999px!important;padding:10px 34px!important;font-size:14.5px!important;font-weight:700!important;cursor:pointer!important;box-shadow:0 4px 12px rgba(0,0,0,0.35)!important;}"
            + "#activity-page-view .act-bonus-detail-btn:active{transform:scale(0.96);}"
            /* 5 Open Glossy Icons (No Outer Box) */
            + "#activity-page-view .act-icon-grid{background:transparent!important;border:none!important;box-shadow:none!important;border-radius:0!important;margin:0!important;padding:18px 12px 6px!important;display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:16px 8px!important;}"
            + "#activity-page-view .act-icon-item{display:flex!important;flex-direction:column!important;align-items:center!important;gap:7px!important;cursor:pointer!important;background:transparent!important;border:none!important;padding:0!important;text-align:center!important;}"
            + "#activity-page-view .act-icon-item span{font-size:12px!important;font-weight:500!important;color:#e6cfd8!important;line-height:1.25!important;max-width:78px!important;}"
            + "#activity-page-view .act-icon-box{width:50px!important;height:50px!important;border-radius:14px!important;display:flex!important;align-items:center!important;justify-content:center!important;border:1px solid rgba(255,255,255,0.24)!important;box-shadow:0 6px 14px rgba(0,0,0,0.38),inset 0 1px 1px rgba(255,255,255,0.45)!important;font-size:0!important;}"
            + "#activity-page-view .act-icon-box.ic-orange{background:linear-gradient(145deg,#ff9a76,#ff4d6d)!important;}"
            + "#activity-page-view .act-icon-box.ic-blue{background:linear-gradient(145deg,#7dd3fc,#3b82f6)!important;}"
            + "#activity-page-view .act-icon-box.ic-gold{background:linear-gradient(145deg,#fde047,#f59e0b)!important;}"
            + "#activity-page-view .act-icon-box.ic-green{background:linear-gradient(145deg,#6ee7b7,#10b981)!important;}"
            + "#activity-page-view .act-icon-box.ic-purple{background:linear-gradient(145deg,#f472b6,#9333ea)!important;}"
            /* Two Feature Cards (Gifts & Attendance Bonus) */
            + "#activity-page-view .act-two-cards-row{padding:14px 12px 0!important;margin:0!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;}"
            + "#activity-page-view .act-feature-card{background:#210a13!important;border:1px solid rgba(255,77,125,0.24)!important;border-radius:12px!important;overflow:hidden!important;box-shadow:0 6px 16px rgba(0,0,0,0.35)!important;display:flex!important;flex-direction:column!important;cursor:pointer!important;}"
            + "#activity-page-view .act-fc-banner{height:102px!important;width:100%!important;padding:0!important;margin:0!important;overflow:hidden!important;display:block!important;border:none!important;}"
            + "#activity-page-view .act-fc-body{padding:10px 10px 13px!important;background:#210a13!important;flex:1!important;text-align:left!important;}"
            + "#activity-page-view .act-fc-title{font-size:15px!important;font-weight:800!important;color:#ffffff!important;margin:0 0 5px 0!important;}"
            + "#activity-page-view .act-fc-desc{font-size:11.5px!important;line-height:1.38!important;color:#bfa0ad!important;margin:0!important;}"
            /* Bottom 5 HD Posters List */
            + "#activity-page-view .act-banners-list{padding:14px 12px 6px!important;margin:0!important;display:flex!important;flex-direction:column!important;gap:12px!important;}"
            + ".bapu-act-hd-card{width:100%;border-radius:14px;overflow:hidden;border:1.2px solid rgba(255,42,109,0.52);background:#1d070f;box-shadow:0 6px 18px rgba(0,0,0,0.48),0 0 12px rgba(255,42,109,0.16);cursor:pointer;transition:transform 0.15s ease;-webkit-tap-highlight-color:transparent;}"
            + ".bapu-act-hd-card:active{transform:scale(0.985);}"
            + ".bapu-act-hd-card img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;}";

        var st = document.createElement("style");
        st.id = "bapu-act-pro-v2-css";
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    function upgradeActivityPage() {
        var page = document.getElementById("activity-page-view");
        if (!page) return;

        injectStyles();

        // 1. Add Clean Top Logo Header (No ADMIN / No Balance)
        if (!document.getElementById("bapu-act-top-header")) {
            var topBar = document.createElement("div");
            topBar.id = "bapu-act-top-header";
            topBar.className = "bapu-act-top-header";
            topBar.innerHTML = BRAND_LOGO_SVG;
            page.insertBefore(topBar, page.firstChild);
        }

        // 2. Replace Emoji Icons with Glossy White SVG Icons
        var iconBoxes = page.querySelectorAll(".act-icon-grid .act-icon-box");
        for (var i = 0; i < iconBoxes.length && i < ICON_SVGS.length; i++) {
            iconBoxes[i].innerHTML = ICON_SVGS[i];
        }

        // 3. Replace Gifts & Attendance Emoji Banners with 3D-Style Art SVGs
        var giftBanner = page.querySelector(".act-fc-banner.fc-red");
        if (giftBanner) giftBanner.innerHTML = GIFTS_ART_SVG;
        var attBanner = page.querySelector(".act-fc-banner.fc-gold");
        if (attBanner) attBanner.innerHTML = ATTENDANCE_ART_SVG;

        // 4. Replace 6 Old Emoji Cards with Your 5 New Red-Pink HD Posters
        var list = page.querySelector(".act-banners-list");
        if (list) {
            list.innerHTML = "";
            for (var p = 0; p < ACTIVITY_POSTERS.length; p++) {
                (function (item) {
                    var card = document.createElement("div");
                    card.className = "bapu-act-hd-card";
                    var img = document.createElement("img");
                    img.src = item.img + "?v=1";
                    img.alt = item.alt;
                    img.loading = "lazy";
                    card.appendChild(img);
                    card.addEventListener("click", function () {
                        runPosterAction(item.action);
                    });
                    list.appendChild(card);
                })(ACTIVITY_POSTERS[p]);
            }
        }
    }

    upgradeActivityPage();
})();
