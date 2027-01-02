(function () {
    if (window._bapuCustom8Applied) return;
    window._bapuCustom8Applied = true;

    var DEFAULT_AVATAR = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces";

    // VIP 1 - 10 Config (EXP & Rewards matching screenshots)
    var VIP_TIERS = [
        { level: 1, exp: 3000, levelUp: 60, monthly: 3, rebate: "0.04%", grad: "linear-gradient(135deg,#6e3b4d,#b5657d)" },
        { level: 2, exp: 30000, levelUp: 180, monthly: 9, rebate: "0.04%", grad: "linear-gradient(135deg,#9e1b46,#e0527c)" },
        { level: 3, exp: 400000, levelUp: 690, monthly: 29, rebate: "0.1%", grad: "linear-gradient(135deg,#7d0626,#d91b4c)" },
        { level: 4, exp: 4000000, levelUp: 1690, monthly: 69, rebate: "0.1%", grad: "linear-gradient(135deg,#5c0521,#b81448)" },
        { level: 5, exp: 20000000, levelUp: 6900, monthly: 1690, rebate: "0.1%", grad: "linear-gradient(135deg,#8f0a38,#ff4d8d)" },
        { level: 6, exp: 80000000, levelUp: 16900, monthly: 6900, rebate: "0.15%", grad: "linear-gradient(135deg,#6b0729,#c81d4e)" },
        { level: 7, exp: 300000000, levelUp: 69000, monthly: 16900, rebate: "0.15%", grad: "linear-gradient(135deg,#590622,#d42458)" },
        { level: 8, exp: 1000000000, levelUp: 169000, monthly: 69000, rebate: "0.15%", grad: "linear-gradient(135deg,#47041b,#e03e70)" },
        { level: 9, exp: 5000000000, levelUp: 690000, monthly: 169000, rebate: "0.2%", grad: "linear-gradient(135deg,#3b0316,#ff2a6d)" },
        { level: 10, exp: 10000000000, levelUp: 1690000, monthly: 690000, rebate: "0.3%", grad: "linear-gradient(135deg,#7a0026,#ff75a0)" }
    ];

    // Local state for VIP / Gift / Bank (keeps working even without changing game.js)
    function loadJSON(key, fallback) {
        try {
            var v = localStorage.getItem(key);
            return v ? JSON.parse(v) : fallback;
        } catch (e) { return fallback; }
    }
    function saveJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    var vipState = loadJSON("bapu_vip_state", { exp: 0, claimedLevelUp: {}, claimedMonthly: {}, history: [] });
    var giftHistory = loadJSON("bapu_gift_history", []);
    var bankInfo = loadJSON("bapu_bank_info", null);

    // 1. Master Red-Pink Theme CSS for ALL screens & boxes
    var styleId = "bapu-custom8-master-ui";
    if (!document.getElementById(styleId)) {
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            :root {
                --rp-bg: #16040c;
                --rp-card: linear-gradient(145deg, #2e0717 0%, #17040d 100%);
                --rp-hero: linear-gradient(135deg, #690829 0%, #d91b4c 52%, #ff5c94 100%);
                --rp-btn: linear-gradient(90deg, #ff2a6d 0%, #ff75a0 100%);
                --rp-border: rgba(255, 130, 176, 0.45);
                --rp-glow: 0 6px 20px rgba(255, 42, 109, 0.36);
            }

            /* Account Profile & Cards */
            #account-page-view .acc-profile-top-card {
                background: var(--rp-hero) !important;
                border: 1.5px solid #ffc2d6 !important;
                border-radius: 16px !important;
                box-shadow: var(--rp-glow) !important;
                position: relative !important;
                overflow: hidden !important;
            }
            #account-page-view .acc-avatar,
            #account-page-view .acc-profile-top-card img {
                width: 62px !important;
                height: 62px !important;
                border-radius: 50% !important;
                object-fit: cover !important;
                border: 2.5px solid #ffd6e4 !important;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35) !important;
            }
            #account-page-view .acc-uid-tag {
                background: rgba(25, 3, 12, 0.58) !important;
                border: 1px solid rgba(255, 194, 214, 0.8) !important;
                color: #ffe6ef !important;
                border-radius: 999px !important;
                padding: 2px 10px !important;
            }
            #account-page-view .acc-bal-card,
            #account-page-view .acc-service-center-box,
            #account-page-view .acc-menu-list {
                background: var(--rp-card) !important;
                border: 1px solid var(--rp-border) !important;
                border-radius: 14px !important;
                box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45) !important;
            }
            #account-page-view .acc-actions-grid > div,
            #account-page-view .acc-2x2-grid > div {
                background: linear-gradient(145deg, #3c091e 0%, #1d050f 100%) !important;
                border: 1px solid rgba(255, 130, 176, 0.45) !important;
                border-radius: 12px !important;
                color: #fff2f7 !important;
            }

            /* Custom Modal Overlay (VIP / Gift / Stats / Notification / Settings / Guide) */
            #bapu-c8-overlay {
                position: fixed;
                inset: 0;
                z-index: 100050;
                background: rgba(8, 1, 5, 0.86);
                display: flex;
                align-items: flex-end;
                justify-content: center;
                font-family: system-ui, -apple-system, sans-serif;
            }
            #bapu-c8-sheet {
                width: 100%;
                max-width: 480px;
                height: 92vh;
                background: var(--rp-bg);
                border-top: 2px solid #ff5c94;
                border-radius: 20px 20px 0 0;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                color: #fff;
            }
            .c8-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 13px 16px;
                background: linear-gradient(90deg, #3d071d 0%, #7d0d36 100%);
                border-bottom: 1.5px solid rgba(255, 153, 186, 0.5);
                font-weight: 900;
                font-size: 16px;
            }
            .c8-back {
                width: 30px;
                height: 30px;
                border-radius: 50%;
                border: 1px solid rgba(255, 194, 214, 0.65);
                background: rgba(20, 3, 10, 0.55);
                color: #fff;
                font-size: 16px;
                cursor: pointer;
            }
            .c8-body {
                flex: 1;
                overflow-y: auto;
                padding: 12px 14px 28px 14px;
            }
            .c8-card {
                background: var(--rp-card);
                border: 1px solid var(--rp-border);
                border-radius: 14px;
                padding: 13px;
                margin-bottom: 12px;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
            }
            .c8-hero {
                background: var(--rp-hero);
                border: 1.5px solid #ffc2d6;
                border-radius: 16px;
                padding: 14px;
                margin-bottom: 12px;
                box-shadow: var(--rp-glow);
            }
            .c8-tabs {
                display: flex;
                gap: 8px;
                margin-bottom: 12px;
                background: #240613;
                padding: 4px;
                border-radius: 999px;
                border: 1px solid var(--rp-border);
            }
            .c8-tab {
                flex: 1;
                text-align: center;
                padding: 8px 6px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 800;
                color: #ffc2d6;
                cursor: pointer;
            }
            .c8-tab.active {
                background: var(--rp-btn);
                color: #fff;
                box-shadow: 0 2px 10px rgba(255, 42, 109, 0.5);
            }
            .c8-btn {
                width: 100%;
                padding: 11px 14px;
                border: none;
                border-radius: 999px;
                background: var(--rp-btn);
                color: #fff;
                font-weight: 900;
                font-size: 14px;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(255, 42, 109, 0.45);
            }
            .c8-btn:disabled {
                opacity: 0.55;
                background: #4a2333;
                box-shadow: none;
            }
            .c8-input {
                width: 100%;
                box-sizing: border-box;
                padding: 11px 12px;
                border-radius: 12px;
                border: 1px solid var(--rp-border);
                background: #1a040e;
                color: #fff;
                font-size: 13px;
                margin-bottom: 10px;
                outline: none;
            }
            .c8-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 9px 0;
                border-bottom: 1px solid rgba(255, 130, 176, 0.16);
                font-size: 13px;
            }
            .c8-row:last-child { border-bottom: none; }
            .c8-badge {
                padding: 3px 9px;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 800;
                background: rgba(255, 77, 141, 0.22);
                border: 1px solid #ff99ba;
                color: #ffe6ef;
            }
            .c8-vip-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                margin-top: 8px;
            }
            .c8-vip-scroll {
                display: flex;
                gap: 10px;
                overflow-x: auto;
                padding-bottom: 8px;
                scroll-snap-type: x mandatory;
            }
            .c8-vip-slide {
                min-width: 86%;
                scroll-snap-align: center;
                border-radius: 16px;
                padding: 14px;
                border: 1.5px solid #ffc2d6;
                color: #fff;
                box-shadow: var(--rp-glow);
            }
            .c8-progress {
                height: 8px;
                border-radius: 999px;
                background: rgba(0, 0, 0, 0.35);
                overflow: hidden;
                margin: 8px 0 4px 0;
            }
            .c8-progress > div {
                height: 100%;
                background: linear-gradient(90deg, #ffe066, #ff99ba);
                border-radius: 999px;
            }
        `;
        document.head.appendChild(style);
    }

    // 2. Modal Helper
    function openC8Modal(title, renderFn) {
        var old = document.getElementById("bapu-c8-overlay");
        if (old) old.remove();

        var overlay = document.createElement("div");
        overlay.id = "bapu-c8-overlay";
        overlay.innerHTML =
            '<div id="bapu-c8-sheet">' +
                '<div class="c8-header">' +
                    '<button type="button" class="c8-back" id="c8-close-btn">❮</button>' +
                    '<span>' + title + '</span>' +
                    '<span style="width:30px;"></span>' +
                '</div>' +
                '<div class="c8-body" id="c8-modal-body"></div>' +
            '</div>';

        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) overlay.remove();
        });
        document.body.appendChild(overlay);
        document.getElementById("c8-close-btn").onclick = function () { overlay.remove(); };
        renderFn(document.getElementById("c8-modal-body"));
    }

    // 3. Screens matching all user screenshots
    function openVIPModal() {
        var activeLevelIdx = 0;
        var activeSubTab = "history";

        openC8Modal("VIP", function (body) {
            function draw() {
                var tier = VIP_TIERS[activeLevelIdx];
                var pct = Math.min(100, (vipState.exp / tier.exp) * 100).toFixed(2);
                var unlocked = vipState.exp >= tier.exp;
                var claimedUp = !!vipState.claimedLevelUp[tier.level];
                var claimedMo = !!vipState.claimedMonthly[tier.level];

                var slidesHtml = VIP_TIERS.map(function (t, i) {
                    var p = Math.min(100, (vipState.exp / t.exp) * 100).toFixed(1);
                    var need = Math.max(0, t.exp - vipState.exp);
                    return (
                        '<div class="c8-vip-slide" data-vip-idx="' + i + '" style="background:' + t.grad + ';border-width:' + (i === activeLevelIdx ? '2.5px' : '1px') + ';">' +
                            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                                '<b style="font-size:20px;">👑 VIP' + t.level + '</b>' +
                                '<span class="c8-badge">' + (vipState.exp >= t.exp ? "✓ Achieved" : "🔒 Not open yet") + '</span>' +
                            '</div>' +
                            '<div style="font-size:12px;opacity:0.9;margin:6px 0;">Upgrading VIP' + t.level + ' requires <b>' + need.toLocaleString() + ' EXP</b></div>' +
                            '<div style="font-size:11px;display:inline-block;padding:2px 8px;border-radius:999px;background:rgba(0,0,0,0.3);">Bet ₹1 = 1 EXP</div>' +
                            '<div class="c8-progress"><div style="width:' + p + '%;"></div></div>' +
                            '<div style="font-size:11px;display:flex;justify-content:space-between;"><span>' + vipState.exp.toLocaleString() + ' / ' + t.exp.toLocaleString() + '</span><span>' + p + '%</span></div>' +
                        '</div>'
                    );
                }).join("");

                var histHtml = vipState.history.length
                    ? vipState.history.map(function (h) {
                        return '<div class="c8-row"><div><b style="color:#ff99ba;">' + h.title + '</b><div style="font-size:11px;opacity:0.75;">' + h.time + '</div></div><span class="c8-badge">' + h.amount + '</span></div>';
                    }).join("")
                    : '<div style="text-align:center;opacity:0.65;padding:18px 0;font-size:13px;">No VIP reward history yet</div>';

                body.innerHTML =
                    '<div class="c8-hero" style="display:flex;align-items:center;gap:12px;">' +
                        '<img src="' + DEFAULT_AVATAR + '" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #ffe6ef;">' +
                        '<div><div style="font-weight:900;font-size:15px;">VIP Member</div><div style="font-size:12px;opacity:0.9;">Experience: <b>' + vipState.exp.toLocaleString() + ' EXP</b> • Payout: 7 Days</div></div>' +
                    '</div>' +
                    '<div class="c8-card" style="font-size:12px;text-align:center;color:#ffd6e4;">VIP level rewards are settled at 2:00 AM on the 1st of every month</div>' +
                    '<div class="c8-vip-scroll">' + slidesHtml + '</div>' +
                    '<div class="c8-card">' +
                        '<div style="font-weight:900;font-size:15px;margin-bottom:8px;">💎 VIP' + tier.level + ' Benefits level</div>' +
                        '<div class="c8-row"><div><b>🎁 Level up rewards</b><div style="font-size:11px;opacity:0.75;">Each account can only receive 1 time</div></div><span class="c8-badge">₹' + tier.levelUp.toLocaleString() + '</span></div>' +
                        '<div class="c8-row"><div><b>⭐ Monthly reward</b><div style="font-size:11px;opacity:0.75;">Each account can only receive 1 time per month</div></div><span class="c8-badge">₹' + tier.monthly.toLocaleString() + '</span></div>' +
                        '<div class="c8-row"><div><b>🪙 Rebate rate</b><div style="font-size:11px;opacity:0.75;">Increase income of rebate</div></div><span class="c8-badge">' + tier.rebate + '</span></div>' +
                    '</div>' +
                    '<div class="c8-card">' +
                        '<div style="font-weight:900;font-size:15px;margin-bottom:6px;">👑 My benefits</div>' +
                        '<div class="c8-vip-grid">' +
                            '<div style="background:rgba(255,42,109,0.14);border:1px solid rgba(255,153,186,0.4);border-radius:12px;padding:10px;text-align:center;">' +
                                '<div style="font-size:22px;">🎁</div><div style="font-weight:800;font-size:12px;margin:4px 0;">Level up (₹' + tier.levelUp.toLocaleString() + ')</div>' +
                                '<button class="c8-btn" id="c8-claim-up" style="padding:7px;font-size:12px;" ' + (!unlocked || claimedUp ? "disabled" : "") + '>' + (claimedUp ? "Received" : (unlocked ? "Claim" : "Locked")) + '</button>' +
                            '</div>' +
                            '<div style="background:rgba(255,42,109,0.14);border:1px solid rgba(255,153,186,0.4);border-radius:12px;padding:10px;text-align:center;">' +
                                '<div style="font-size:22px;">🪙</div><div style="font-weight:800;font-size:12px;margin:4px 0;">Monthly (₹' + tier.monthly.toLocaleString() + ')</div>' +
                                '<button class="c8-btn" id="c8-claim-mo" style="padding:7px;font-size:12px;" ' + (!unlocked || claimedMo ? "disabled" : "") + '>' + (claimedMo ? "Received" : (unlocked ? "Claim" : "Locked")) + '</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="c8-tabs">' +
                        '<div class="c8-tab ' + (activeSubTab === "history" ? "active" : "") + '" id="c8-vip-tab-h">History</div>' +
                        '<div class="c8-tab ' + (activeSubTab === "rules" ? "active" : "") + '" id="c8-vip-tab-r">Rules</div>' +
                    '</div>' +
                    '<div class="c8-card">' +
                        (activeSubTab === "history"
                            ? histHtml
                            : '<div style="font-size:12px;line-height:1.6;color:#ffe6ef;">• Every ₹1 valid bet gives <b>1 EXP</b>.<br>• Reaching target EXP unlocks Level up reward (1 time) and Monthly reward.<br>• Level maintenance rewards are checked monthly.</div>') +
                    '</div>';

                body.querySelectorAll(".c8-vip-slide").forEach(function (el) {
                    el.onclick = function () {
                        activeLevelIdx = Number(el.dataset.vipIdx);
                        draw();
                    };
                });
                document.getElementById("c8-vip-tab-h").onclick = function () { activeSubTab = "history"; draw(); };
                document.getElementById("c8-vip-tab-r").onclick = function () { activeSubTab = "rules"; draw(); };

                var upBtn = document.getElementById("c8-claim-up");
                if (upBtn && unlocked && !claimedUp) {
                    upBtn.onclick = function () {
                        vipState.claimedLevelUp[tier.level] = true;
                        vipState.history.unshift({ title: "VIP" + tier.level + " Level up reward", time: new Date().toLocaleString(), amount: "+₹" + tier.levelUp });
                        saveJSON("bapu_vip_state", vipState);
                        draw();
                    };
                }
                var moBtn = document.getElementById("c8-claim-mo");
                if (moBtn && unlocked && !claimedMo) {
                    moBtn.onclick = function () {
                        vipState.claimedMonthly[tier.level] = true;
                        vipState.history.unshift({ title: "VIP" + tier.level + " Monthly reward", time: new Date().toLocaleString(), amount: "+₹" + tier.monthly });
                        saveJSON("bapu_vip_state", vipState);
                        draw();
                    };
                }
            }
            draw();
        });
    }

    function openNotificationModal() {
        var tab = "info";
        openC8Modal("Notification", function (body) {
            function draw() {
                body.innerHTML =
                    '<div class="c8-tabs">' +
                        '<div class="c8-tab ' + (tab === "notif" ? "active" : "") + '" id="c8-nt-1">Notification</div>' +
                        '<div class="c8-tab ' + (tab === "info" ? "active" : "") + '" id="c8-nt-2">Information</div>' +
                    '</div>' +
                    (tab === "notif"
                        ? '<div class="c8-card" style="text-align:center;padding:30px 12px;opacity:0.7;">No data</div>'
                        : '<div class="c8-card"><b>📢 Deposit Service Upgrade</b><p style="font-size:12px;opacity:0.85;margin:6px 0;">To make depositing faster, choose your preferred payment method, enter the amount, and submit.</p></div>' +
                          '<div class="c8-card"><b>🔒 Official Security Notice</b><p style="font-size:12px;opacity:0.85;margin:6px 0;">Customer service never sends suspicious links. Always use the official Bapu Club app.</p></div>' +
                          '<div class="c8-card"><b>🎉 Welcome To Bapu Club</b><p style="font-size:12px;opacity:0.85;margin:6px 0;">Enjoy WinGo, Aviator, Dragon vs Tiger and instant red-pink rewards.</p></div>');
                document.getElementById("c8-nt-1").onclick = function () { tab = "notif"; draw(); };
                document.getElementById("c8-nt-2").onclick = function () { tab = "info"; draw(); };
            }
            draw();
        });
    }

    function openStatsModal() {
        var period = "Today";
        openC8Modal("Game statistics", function (body) {
            function draw() {
                var cats = [
                    { name: "Lottery (WinGo)", bet: "₹0.00", count: 0, win: "₹0.00" },
                    { name: "Video", bet: "₹0.00", count: 0, win: "₹0.00" },
                    { name: "Slot", bet: "₹0.00", count: 0, win: "₹0.00" },
                    { name: "Fish", bet: "₹0.00", count: 0, win: "₹0.00" }
                ];
                body.innerHTML =
                    '<div class="c8-tabs">' +
                        ["Today", "Yesterday", "This week", "This month"].map(function (p) {
                            return '<div class="c8-tab ' + (period === p ? "active" : "") + '" data-p="' + p + '">' + p + '</div>';
                        }).join("") +
                    '</div>' +
                    '<div class="c8-hero" style="text-align:center;"><div style="font-size:26px;font-weight:900;">₹0.00</div><div style="font-size:12px;opacity:0.9;">Total bet (' + period + ')</div></div>' +
                    '<div class="c8-card">' +
                        cats.map(function (c) {
                            return '<div style="margin-bottom:10px;"><b style="color:#ff99ba;">' + c.name + '</b>' +
                                '<div class="c8-row"><span>Total bet</span><b>' + c.bet + '</b></div>' +
                                '<div class="c8-row"><span>Number of bets</span><b>' + c.count + '</b></div>' +
                                '<div class="c8-row"><span>Winning amount</span><b style="color:#ffe066;">' + c.win + '</b></div></div>';
                        }).join("") +
                    '</div>';
                body.querySelectorAll(".c8-tab").forEach(function (el) {
                    el.onclick = function () { period = el.dataset.p; draw(); };
                });
            }
            draw();
        });
    }

    function openGiftModal() {
        openC8Modal("Gift", function (body) {
            function draw() {
                var h = giftHistory.length
                    ? giftHistory.map(function (g) {
                        return '<div class="c8-row"><div><b>' + g.code + '</b><div style="font-size:11px;opacity:0.75;">' + g.time + '</div></div><span class="c8-badge">' + g.status + '</span></div>';
                    }).join("")
                    : '<div style="text-align:center;opacity:0.7;padding:14px;">No data</div>';

                body.innerHTML =
                    '<div class="c8-hero"><b>Hi, We have a gift for you 🎁</b><div style="font-size:12px;margin-top:4px;">Please enter the gift code below</div></div>' +
                    '<div class="c8-card">' +
                        '<input class="c8-input" id="c8-gift-code" placeholder="Please enter gift code">' +
                        '<button class="c8-btn" id="c8-gift-btn">Receive</button>' +
                    '</div>' +
                    '<div class="c8-card"><b>History</b>' + h + '</div>' +
                    '<div class="c8-card" style="font-size:12px;line-height:1.5;opacity:0.9;"><b>Redemption Notes</b><br>• One code claims one gift. Cash is credited directly.<br>• Coupons go to My Top-Up Coupons.</div>';

                document.getElementById("c8-gift-btn").onclick = function () {
                    var code = (document.getElementById("c8-gift-code").value || "").trim();
                    if (!code) return alert("Please enter gift code");
                    giftHistory.unshift({ code: code.toUpperCase(), time: new Date().toLocaleString(), status: "Submitted" });
                    saveJSON("bapu_gift_history", giftHistory);
                    draw();
                };
            }
            draw();
        });
    }

    function openBankBindModal() {
        openC8Modal("Add a bank account number", function (body) {
            var b = bankInfo || { bank: "", name: "", acc: "", phone: "", email: "", ifsc: "" };
            body.innerHTML =
                '<div class="c8-card" style="font-size:12px;color:#ffc2d6;">To ensure the safety of your funds, please bind your bank account.</div>' +
                '<div class="c8-card">' +
                    '<label style="font-size:12px;">Choose a bank</label>' +
                    '<input class="c8-input" id="c8-bk-name" value="' + b.bank + '" placeholder="SBI / HDFC / ICICI / Axis / BOB">' +
                    '<label style="font-size:12px;">Full recipient name</label>' +
                    '<input class="c8-input" id="c8-bk-holder" value="' + b.name + '" placeholder="Please enter the recipient name">' +
                    '<label style="font-size:12px;">Bank account number</label>' +
                    '<input class="c8-input" id="c8-bk-acc" value="' + b.acc + '" placeholder="Please enter your bank account number">' +
                    '<label style="font-size:12px;">Phone number</label>' +
                    '<input class="c8-input" id="c8-bk-phone" value="' + b.phone + '" placeholder="Please enter your phone number">' +
                    '<label style="font-size:12px;">Email</label>' +
                    '<input class="c8-input" id="c8-bk-mail" value="' + b.email + '" placeholder="Please input your email">' +
                    '<label style="font-size:12px;">IFSC code</label>' +
                    '<input class="c8-input" id="c8-bk-ifsc" value="' + b.ifsc + '" placeholder="Please enter IFSC code">' +
                    '<button class="c8-btn" id="c8-bk-save">Save</button>' +
                '</div>';

            document.getElementById("c8-bk-save").onclick = function () {
                bankInfo = {
                    bank: document.getElementById("c8-bk-name").value.trim(),
                    name: document.getElementById("c8-bk-holder").value.trim(),
                    acc: document.getElementById("c8-bk-acc").value.trim(),
                    phone: document.getElementById("c8-bk-phone").value.trim(),
                    email: document.getElementById("c8-bk-mail").value.trim(),
                    ifsc: document.getElementById("c8-bk-ifsc").value.trim()
                };
                if (!bankInfo.bank || !bankInfo.acc || !bankInfo.ifsc) return alert("Please fill bank, account number and IFSC.");
                saveJSON("bapu_bank_info", bankInfo);
                alert("Bank account saved!");
            };
        });
    }

    function openSettingsModal() {
        openC8Modal("Settings Center", function (body) {
            var uidEl = document.querySelector("#account-page-view .acc-uid-tag");
            var uidTxt = uidEl ? uidEl.textContent : "UID";
            body.innerHTML =
                '<div class="c8-hero" style="display:flex;align-items:center;gap:12px;">' +
                    '<img src="' + DEFAULT_AVATAR + '" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid #fff;">' +
                    '<div><b>Bapu Club Member</b><div style="font-size:12px;">' + uidTxt + '</div></div>' +
                '</div>' +
                '<div class="c8-card">' +
                    '<div class="c8-row" id="c8-set-pwd" style="cursor:pointer;"><span>🔒 Login password</span><span class="c8-badge">Edit ❯</span></div>' +
                    '<div class="c8-row" id="c8-set-bank" style="cursor:pointer;"><span>🏦 Bank Account</span><span class="c8-badge">Bind ❯</span></div>' +
                    '<div class="c8-row"><span>ℹ️ Updated version</span><span class="c8-badge">2027.2</span></div>' +
                '</div>';

            document.getElementById("c8-set-bank").onclick = openBankBindModal;
            document.getElementById("c8-set-pwd").onclick = function () {
                openC8Modal("Change login password", function (b) {
                    b.innerHTML =
                        '<div class="c8-card">' +
                            '<input class="c8-input" type="password" placeholder="Login password">' +
                            '<input class="c8-input" type="password" placeholder="New login password">' +
                            '<input class="c8-input" type="password" placeholder="Confirm new password">' +
                            '<button class="c8-btn" onclick="alert(\'Password updated!\')">Save Changes</button>' +
                        '</div>';
                });
            };
        });
    }

    function openGuideModal() {
        openC8Modal("Beginner's Guide", function (body) {
            var steps = [
                { n: "1", t: "How to Register", d: "Fill phone number, set password (8+ chars), confirm password, add invite code, agree to Privacy Policy and tap Register." },
                { n: "2", t: "How to Bet on WinGo", d: "Choose 30s, 1m, 3m or 5m. Green (1,3,7,9), Red (2,4,6,8), Violet (0,5), Small (0-4), Big (5-9)." },
                { n: "3", t: "How to Deposit", d: "Go to Deposit, pick UPI-QR, Paytm, ARPay or USDT, enter amount and submit payment." },
                { n: "4", t: "How to Withdraw", d: "Select Bank Card, UPI or USDT, make sure total bet requirement is 0, enter amount and confirm." },
                { n: "5", t: "Promotion & Agency", d: "Share your invitation code to earn rebates (Level 1: 0.7%, Level 2: 0.75%)." },
                { n: "6", t: "Change Password & Bind Bank", d: "Use Settings Center to update password or bind your bank account securely." },
                { n: "7", t: "App Download & About Us", d: "Tap the Download icon in the top header to get the APK, or tap About Us for policy details." }
            ];
            body.innerHTML = steps.map(function (s) {
                return '<div class="c8-card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span class="c8-badge">' + s.n + '</span><b>' + s.t + '</b></div><div style="font-size:12px;opacity:0.88;line-height:1.5;">' + s.d + '</div></div>';
            }).join("");
        });
    }

    // 4. Wire Profile Avatar & Click Handlers safely
    function applyAccountEnhancements() {
        var acc = document.getElementById("account-page-view");
        if (!acc) return;

        // Ensure circular girl avatar on top profile board
        var avatar = acc.querySelector(".acc-avatar");
        if (avatar && !avatar.querySelector("img")) {
            avatar.innerHTML = '<img src="' + DEFAULT_AVATAR + '" alt="Avatar">';
        }

        // Delegate clicks cleanly without breaking core app
        if (!acc.dataset.c8Wired) {
            acc.dataset.c8Wired = "1";
            acc.addEventListener("click", function (e) {
                var txt = (e.target.textContent || "").trim().toLowerCase();
                if (txt === "vip" || e.target.closest("[data-open='vip']")) {
                    e.stopPropagation();
                    openVIPModal();
                } else if (txt === "notification") {
                    e.stopPropagation();
                    openNotificationModal();
                } else if (txt === "game statistics") {
                    e.stopPropagation();
                    openStatsModal();
                } else if (txt === "gifts" || txt === "gift") {
                    e.stopPropagation();
                    openGiftModal();
                } else if (txt === "settings") {
                    e.stopPropagation();
                    openSettingsModal();
                } else if (txt.indexOf("beginner") !== -1) {
                    e.stopPropagation();
                    openGuideModal();
                }
            }, true);
        }
    }

    // Export quick triggers
    window.bapuOpenVIP = openVIPModal;
    window.bapuOpenGift = openGiftModal;
    window.bapuOpenStats = openStatsModal;
    window.bapuOpenNotifications = openNotificationModal;
    window.bapuOpenSettings = openSettingsModal;
    window.bapuOpenGuide = openGuideModal;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyAccountEnhancements);
    } else {
        applyAccountEnhancements();
    }
    if (window.MutationObserver) {
        var obs = new MutationObserver(applyAccountEnhancements);
        obs.observe(document.body, { childList: true, subtree: true });
    }
})();
