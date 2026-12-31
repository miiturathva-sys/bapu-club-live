/* =========================================================
   BAPU CLUB - 5-BANNER RED & PINK SLIDER (custom-3.js)
   Replaces old 15 orange banners completely (No yellow/orange!)
   5-second auto-slide + swipe + per-poster click action
   ========================================================= */
(function () {
    if (window.location.search.indexOf("support=1") !== -1) return;
    if (window._bapuRpSliderLoaded) return;
    window._bapuRpSliderLoaded = true;

    /* =====================================================
       SETTINGS:
       - AUTO_SLIDE_SECONDS: 5 ya 10 rakh sakte hain
       - action options:
         "iphone"        -> Super Jackpot / Lucky Roulette
         "cricket"       -> WinGo / Cricket Game
         "deposit"       -> Deposit Page (3%-8% Bonus)
         "first_deposit" -> First Deposit Bonus (₹488)
         "withdraw"      -> Withdraw Page
         "wallet"        -> AR Wallet Page
         "checkin"       -> 7 Days Daily Check-In (₹7,000)
         "invite"        -> Invite Friends / Partner Rewards
         "promotion"     -> Promotion / Agency Page
         "vip"           -> VIP Card Modal
         "rebate"        -> Slots / Loss Betting Rebate
         "activity"      -> Activity Award / 10-Day Recharge
         "wingo"         -> WinGo Game
       ===================================================== */
    var AUTO_SLIDE_SECONDS = 5;

    var SLIDES = [
        { img: "1798713856014.png", action: "iphone",  alt: "Bapu Club Offer 1" },
        { img: "1798713769626.png", action: "cricket", alt: "Bapu Club Offer 2" },
        { img: "1798713731877.png", action: "deposit", alt: "Bapu Club Offer 3" },
        { img: "1798713685556.png", action: "invite",  alt: "Bapu Club Offer 4" },
        { img: "1798713620377.png", action: "checkin", alt: "Bapu Club Offer 5" }
    ];

    function runSlideAction(action) {
        var map = {
            iphone: function () {
                if (typeof window.openSuperJackpotModal === "function") window.openSuperJackpotModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("activity");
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
            withdraw: function () {
                if (typeof window.openWithdrawPage === "function") window.openWithdrawPage();
            },
            wallet: function () {
                if (typeof window.switchNavTab === "function") window.switchNavTab("wallet");
            },
            checkin: function () {
                if (typeof window.openAttendanceModal === "function") window.openAttendanceModal();
            },
            invite: function () {
                if (typeof window.openPartnerRewardsModal === "function") window.openPartnerRewardsModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("promotion");
            },
            promotion: function () {
                if (typeof window.switchNavTab === "function") window.switchNavTab("promotion");
            },
            vip: function () {
                if (typeof window.openVipInfoModal === "function") window.openVipInfoModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("account");
            },
            rebate: function () {
                if (typeof window.openBettingRebateModal === "function") window.openBettingRebateModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("activity");
            },
            activity: function () {
                if (typeof window.openActivityAwardModal === "function") window.openActivityAwardModal();
                else if (typeof window.switchNavTab === "function") window.switchNavTab("activity");
            }
        };

        var fn = map[action];
        if (typeof fn === "function") {
            fn();
        } else if (typeof window.switchNavTab === "function") {
            window.switchNavTab("activity");
        }
    }

    function injectStyles() {
        if (document.getElementById("bapu-rp-slider-css")) return;
        var css = ""
            + "#bapuBannerSlider{display:none!important;}"
            + ".bapu-rp-slider-box{position:relative;width:100%;margin:6px auto 12px auto;border-radius:14px;overflow:hidden;border:1.5px solid #ff2a6d;box-shadow:0 4px 18px rgba(255,42,109,0.42);aspect-ratio:16/9;background:#1a070e;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;}"
            + ".bapu-rp-track{display:flex;width:100%;height:100%;transition:transform 0.5s ease-in-out;will-change:transform;}"
            + ".bapu-rp-slide{min-width:100%;width:100%;height:100%;flex-shrink:0;position:relative;}"
            + ".bapu-rp-slide img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;}"
            + ".bapu-rp-counter{position:absolute;bottom:8px;right:10px;background:rgba(24,6,12,0.82);color:#ffd700;font-size:11px;font-weight:800;padding:3px 9px;border-radius:12px;border:1px solid #ff2a6d;z-index:3;pointer-events:none;}"
            + ".bapu-rp-dots{position:absolute;bottom:9px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:3;}"
            + ".bapu-rp-dot{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,0.42);transition:all 0.25s ease;cursor:pointer;}"
            + ".bapu-rp-dot.active{width:18px;border-radius:999px;background:linear-gradient(90deg,#ff2a6d,#ffd700);}";

        var st = document.createElement("style");
        st.id = "bapu-rp-slider-css";
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    function initSlider() {
        var oldSlider = document.getElementById("bapuBannerSlider");
        var dash = document.getElementById("dashboard-page");
        if (!oldSlider && !dash) return;
        if (document.getElementById("bapuRpSlider")) return;

        injectStyles();

        var total = SLIDES.length;
        var current = 0;
        var autoTimer = null;
        var lastSwipeAt = 0;

        var box = document.createElement("div");
        box.className = "bapu-rp-slider-box";
        box.id = "bapuRpSlider";

        var track = document.createElement("div");
        track.className = "bapu-rp-track";

        var dotsWrap = document.createElement("div");
        dotsWrap.className = "bapu-rp-dots";

        var counter = document.createElement("div");
        counter.className = "bapu-rp-counter";
        counter.innerText = "1 / " + total;

        var dotEls = [];

        for (var i = 0; i < total; i++) {
            (function (idx) {
                var slide = document.createElement("div");
                slide.className = "bapu-rp-slide";

                var img = document.createElement("img");
                img.src = SLIDES[idx].img + "?v=1";
                img.alt = SLIDES[idx].alt;
                img.loading = idx === 0 ? "eager" : "lazy";
                slide.appendChild(img);

                slide.addEventListener("click", function () {
                    if (Date.now() - lastSwipeAt < 350) return;
                    runSlideAction(SLIDES[idx].action);
                });

                track.appendChild(slide);

                var dot = document.createElement("span");
                dot.className = "bapu-rp-dot" + (idx === 0 ? " active" : "");
                dot.addEventListener("click", function (e) {
                    e.stopPropagation();
                    goTo(idx);
                    restartAuto();
                });
                dotsWrap.appendChild(dot);
                dotEls.push(dot);
            })(i);
        }

        box.appendChild(track);
        box.appendChild(dotsWrap);
        box.appendChild(counter);

        // Remove old 15-banner orange slider completely so its 10s interval can never interfere
        if (oldSlider && oldSlider.parentNode) {
            oldSlider.parentNode.insertBefore(box, oldSlider);
            oldSlider.parentNode.removeChild(oldSlider);
        } else if (dash) {
            dash.insertBefore(box, dash.firstChild);
        }

        function goTo(idx) {
            current = (idx + total) % total;
            track.style.transform = "translateX(-" + (current * 100) + "%)";
            counter.innerText = (current + 1) + " / " + total;
            for (var d = 0; d < dotEls.length; d++) {
                dotEls[d].classList.toggle("active", d === current);
            }
        }

        function restartAuto() {
            if (autoTimer) clearInterval(autoTimer);
            autoTimer = setInterval(function () {
                goTo(current + 1);
            }, AUTO_SLIDE_SECONDS * 1000);
        }

        // Smooth Touch Swipe
        var startX = 0;
        var startY = 0;
        box.addEventListener("touchstart", function (e) {
            if (!e.touches || !e.touches[0]) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        box.addEventListener("touchend", function (e) {
            if (!e.changedTouches || !e.changedTouches[0]) return;
            var diffX = startX - e.changedTouches[0].clientX;
            var diffY = Math.abs(startY - e.changedTouches[0].clientY);
            if (Math.abs(diffX) > 38 && Math.abs(diffX) > diffY) {
                lastSwipeAt = Date.now();
                goTo(diffX > 0 ? current + 1 : current - 1);
                restartAuto();
            }
        }, { passive: true });

        restartAuto();
    }

    initSlider();
})();
