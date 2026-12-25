/* =========================================================
   BAPU CLUB - PROMOTION & REFER CLAIM PRO (promotion-pro.js)
   Auto-Syncs with Firebase + Live Agency Page Counters
   ========================================================= */
(function () {
    "use strict";

    // 1. Inject Custom Styles
    function injectPromoStyles() {
        if (document.getElementById("bapu-promo-pro-style")) return;
        var css = `
            .bapu-refer-claim-btn {
                width: 100%;
                margin: 10px 0 12px 0;
                padding: 13px 16px;
                border-radius: 28px;
                border: 1.5px solid #ffd700;
                background: linear-gradient(135deg, #1a1200 0%, #3d2200 50%, #1a0d00 100%);
                color: #ffd700;
                font-size: 14px;
                font-weight: 900;
                display: flex;
                align-items: center;
                justify-content: space-between;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(255, 165, 0, 0.28);
                box-sizing: border-box;
                transition: transform 0.15s ease;
            }
            .bapu-refer-claim-btn:active { transform: scale(0.97); }
            .brc-left { display: flex; align-items: center; gap: 8px; }
            .brc-badge {
                background: linear-gradient(135deg, #ff9900, #ff4500);
                color: #ffffff;
                font-size: 11px;
                font-weight: 900;
                padding: 4px 10px;
                border-radius: 14px;
                box-shadow: 0 2px 8px rgba(255, 69, 0, 0.4);
            }
            #bapu-refer-claim-page {
                position: fixed;
                inset: 0;
                width: 100%;
                height: 100%;
                background: #080808;
                color: #ffffff;
                z-index: 99995;
                display: none;
                flex-direction: column;
                overflow-y: auto;
                box-sizing: border-box;
                font-family: 'Segoe UI', Roboto, Arial, sans-serif;
            }
            .brc-topbar {
                position: sticky;
                top: 0;
                background: #111111;
                border-bottom: 1px solid #2a1d00;
                padding: 14px 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                z-index: 10;
            }
            .brc-back { font-size: 20px; color: #ffd700; cursor: pointer; padding: 2px 8px; }
            .brc-title { font-size: 16px; font-weight: 900; color: #ffffff; }
            .brc-hero {
                background: linear-gradient(135deg, #ff9900 0%, #e85d04 100%);
                margin: 12px;
                padding: 16px;
                border-radius: 16px;
                color: #ffffff;
                box-shadow: 0 4px 16px rgba(232, 93, 4, 0.35);
            }
            .brc-hero-amt { font-size: 28px; font-weight: 900; margin: 4px 0; }
            .brc-rules-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
                margin: 0 12px 14px 12px;
            }
            .brc-rule-card {
                background: #141414;
                border: 1px solid #2e2000;
                border-radius: 12px;
                padding: 10px 6px;
                text-align: center;
            }
            .brc-rule-amt { font-size: 16px; font-weight: 900; color: #ffd700; }
            .brc-rule-txt { font-size: 10px; color: #cccccc; margin-top: 4px; line-height: 1.3; }
            .brc-section-head {
                font-size: 13px;
                font-weight: 800;
                color: #ffd700;
                margin: 6px 14px 8px 14px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .brc-list {
                padding: 0 12px 30px 12px;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .brc-member-card {
                background: #141414;
                border: 1px solid #2b2b2b;
                border-radius: 14px;
                padding: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            .brc-m-info { display: flex; flex-direction: column; gap: 3px; }
            .brc-m-uid { font-size: 13px; font-weight: 800; color: #ffffff; }
            .brc-m-sub { font-size: 11px; color: #a8a8a8; }
            .brc-claim-action {
                background: linear-gradient(135deg, #ffd700, #ff8c00);
                color: #000000;
                border: none;
                padding: 8px 14px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 900;
                cursor: pointer;
                white-space: nowrap;
            }
            .brc-claim-action.claimed {
                background: #2a2a2a;
                color: #888888;
                cursor: default;
            }
            .brc-empty {
                text-align: center;
                padding: 28px 16px;
                color: #888888;
                font-size: 12px;
                background: #121212;
                border-radius: 14px;
                border: 1px dashed #333;
            }
        `;
        var style = document.createElement("style");
        style.id = "bapu-promo-pro-style";
        style.innerHTML = css;
        document.head.appendChild(style);
    }

    function getTodayKey() {
        var d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }

    function getNumById(id) {
        var el = document.getElementById(id);
        if (!el) return 0;
        var n = parseFloat((el.innerText || "0").replace(/[^0-9.]/g, ""));
        return isNaN(n) ? 0 : n;
    }

    function getCurrentUserContext() {
        var inviteCodeEl = document.getElementById("promo-my-invite-code");
        var uidEl = document.getElementById("acc-uid-val");
        var myInviteCode = inviteCodeEl ? inviteCodeEl.innerText.trim() : "";
        if (myInviteCode === "LOADING...") myInviteCode = "";

        var myUid = uidEl ? uidEl.innerText.trim() : "";
        var phone = "";
        try {
            if (window.currentUser && window.currentUser.phone) phone = window.currentUser.phone;
            else if (localStorage.getItem("bapu_logged_phone")) phone = localStorage.getItem("bapu_logged_phone");
            else if (localStorage.getItem("loggedInUser")) phone = localStorage.getItem("loggedInUser");
            else if (localStorage.getItem("userPhone")) phone = localStorage.getItem("userPhone");
        } catch (e) {}

        return { phone: phone, uid: myUid, inviteCode: myInviteCode };
    }

    function mountReferClaimButton() {
        var qrBtn = document.querySelector("#promotion-page-view .agency-qr-cta-btn");
        if (!qrBtn || document.getElementById("bapu-refer-claim-btn")) return;

        var btn = document.createElement("button");
        btn.id = "bapu-refer-claim-btn";
        btn.className = "bapu-refer-claim-btn";
        btn.type = "button";
        btn.innerHTML = `
            <span class="brc-left"><span>🎁</span><span>Refer & Claim (₹5/User)</span></span>
            <span class="brc-badge" id="brc-ready-badge">Claim Bonus ❯</span>
        `;
        btn.onclick = openReferClaimPage;
        qrBtn.insertAdjacentElement("afterend", btn);
    }

    function mountReferClaimPage() {
        if (document.getElementById("bapu-refer-claim-page")) return;
        var div = document.createElement("div");
        div.id = "bapu-refer-claim-page";
        div.innerHTML = `
            <div class="brc-topbar">
                <span class="brc-back" id="brc-close-btn">❮</span>
                <span class="brc-title">Refer & Claim Bonus</span>
                <span style="width:28px;"></span>
            </div>
            <div class="brc-hero">
                <div style="font-size:12px; opacity:0.9;">Available to Claim</div>
                <div class="brc-hero-amt" id="brc-available-amt">₹0.00</div>
                <div style="font-size:11px; opacity:0.95;" id="brc-daily-limit-txt">Today's Register Claims: 0 / 5 (Max ₹25/day)</div>
            </div>
            <div class="brc-rules-grid">
                <div class="brc-rule-card">
                    <div class="brc-rule-amt">₹5</div>
                    <div class="brc-rule-txt">Per Register<br>(Max 5/Day)</div>
                </div>
                <div class="brc-rule-card">
                    <div class="brc-rule-amt">₹25</div>
                    <div class="brc-rule-txt">Friend First<br>Deposit ₹100+</div>
                </div>
                <div class="brc-rule-card">
                    <div class="brc-rule-amt">₹50</div>
                    <div class="brc-rule-txt">Friend First<br>Deposit ₹300+</div>
                </div>
            </div>
            <div class="brc-section-head">
                <span>👥 Direct Invited Members</span>
                <span id="brc-direct-count-pill" style="font-size:11px; color:#ccc;">0 Members</span>
            </div>
            <div class="brc-list" id="brc-members-list">
                <div class="brc-empty">Loading your invited members...</div>
            </div>
        `;
        document.body.appendChild(div);
        document.getElementById("brc-close-btn").onclick = function () {
            div.style.display = "none";
        };
    }

    var cachedDirectMembers = [];
    var cachedUserNodeKey = null;
    var cachedClaimedMap = {};
    var cachedDailyRegClaims = 0;

    function getLocalClaims(userKey) {
        try { return JSON.parse(localStorage.getItem("bapu_ref_claims_" + (userKey || "me")) || "{}"); } catch (e) { return {}; }
    }
    function saveLocalClaims(userKey, map) {
        try { localStorage.setItem("bapu_ref_claims_" + (userKey || "me"), JSON.stringify(map)); } catch (e) {}
    }

    function syncAgencyAndRewards(renderModal) {
        var ctx = getCurrentUserContext();
        var uiDirectReg = Math.floor(getNumById("direct-reg-count"));
        var uiDirectDepAmt = getNumById("direct-dep-amt");
        var uiDirectFirstDep = Math.floor(getNumById("direct-first-dep"));

        function finalizeWithData(myKey, myUser, directList) {
            cachedUserNodeKey = myKey;
            var todayKey = getTodayKey();
            var localMap = getLocalClaims(myKey || ctx.inviteCode);
            cachedClaimedMap = Object.assign({}, localMap, (myUser && myUser.referClaims) || {});
            cachedDailyRegClaims = Number((myUser && myUser.dailyRegClaims && myUser.dailyRegClaims[todayKey]) || localMap["daily_" + todayKey] || 0);

            // Fallback: Agar game.js ne Direct subordinates mein members dikhaye hain
            if (directList.length < uiDirectReg) {
                for (var i = directList.length + 1; i <= uiDirectReg; i++) {
                    var estDep = (i <= uiDirectFirstDep) ? Math.floor(uiDirectDepAmt / Math.max(1, uiDirectFirstDep)) : 0;
                    directList.push({
                        key: "member_" + i,
                        uid: "Invited Member #" + i,
                        depAmt: estDep
                    });
                }
            }

            cachedDirectMembers = directList;

            var readyAmt = 0;
            var remainingDailyReg = Math.max(0, 5 - cachedDailyRegClaims);
            directList.forEach(function (m) {
                if (!cachedClaimedMap["reg_" + m.key] && remainingDailyReg > 0) {
                    readyAmt += 5;
                    remainingDailyReg--;
                }
                if (m.depAmt >= 300 && !cachedClaimedMap["dep_" + m.key]) {
                    readyAmt += 50;
                } else if (m.depAmt >= 100 && !cachedClaimedMap["dep_" + m.key]) {
                    readyAmt += 25;
                }
            });

            var badge = document.getElementById("brc-ready-badge");
            if (badge) {
                badge.innerText = readyAmt > 0 ? "₹" + readyAmt + " Ready ❯" : "Claim Bonus ❯";
            }

            if (renderModal) {
                renderReferClaimList(readyAmt);
            }
        }

        if (typeof firebase === "undefined" || !firebase.database) {
            finalizeWithData(null, null, []);
            return;
        }

        var db = firebase.database();
        db.ref("users").once("value").then(function (snap) {
            var allUsers = snap.val() || {};
            var myKey = null;
            var myUser = null;

            Object.keys(allUsers).forEach(function (k) {
                var u = allUsers[k] || {};
                if ((ctx.phone && (k === ctx.phone || u.phone === ctx.phone)) ||
                    (ctx.uid && String(u.uid) === String(ctx.uid)) ||
                    (ctx.inviteCode && (String(u.inviteCode) === String(ctx.inviteCode) || String(u.myInviteCode) === String(ctx.inviteCode) || String(u.uid) === String(ctx.inviteCode)))) {
                    myKey = k;
                    myUser = u;
                }
            });

            var directList = [];
            if (myKey && myUser) {
                var myCodes = [
                    String(myUser.inviteCode || ""),
                    String(myUser.myInviteCode || ""),
                    String(myUser.uid || ""),
                    String(ctx.inviteCode || ""),
                    String(myKey)
                ].filter(Boolean);

                Object.keys(allUsers).forEach(function (k) {
                    if (k === myKey) return;
                    var u = allUsers[k] || {};
                    var refBy = String(
                        u.referredBy || u.refBy || u.invitedBy || u.referrer ||
                        u.inviteCodeUsed || u.inviteBy || u.parent || u.upline ||
                        u.referred_by || u.sponsor || ""
                    ).trim();
                    if (refBy && myCodes.indexOf(refBy) !== -1) {
                        var depAmt = Number(u.totalDeposit || u.depositAmount || 0);
                        directList.push({
                            key: k,
                            uid: u.uid || k,
                            depAmt: depAmt
                        });
                    }
                });
            }

            finalizeWithData(myKey, myUser, directList);
        }).catch(function () {
            finalizeWithData(null, null, []);
        });
    }

    function setTxt(id, val) {
        var el = document.getElementById(id);
        if (el) el.innerText = val;
    }

    function renderReferClaimList(readyAmt) {
        setTxt("brc-available-amt", "₹" + Number(readyAmt || 0).toFixed(2));
        setTxt("brc-daily-limit-txt", "Today's Register Claims: " + cachedDailyRegClaims + " / 5 (Max ₹25/day)");
        setTxt("brc-direct-count-pill", cachedDirectMembers.length + " Members");

        var listEl = document.getElementById("brc-members-list");
        if (!listEl) return;

        if (!cachedDirectMembers.length) {
            listEl.innerHTML = `<div class="brc-empty">अभी तक आपकी लिंक से कोई मेंबर नहीं जुड़ा है।<br><br>अपना <b>Invitation Link</b> दोस्तों को भेजें और हर रजिस्ट्रेशन पर <b>₹5</b> व पहले डिपॉज़िट पर <b>₹25–₹50</b> पाएँ!</div>`;
            return;
        }

        var html = "";
        cachedDirectMembers.forEach(function (m) {
            var regClaimed = !!cachedClaimedMap["reg_" + m.key];
            var depClaimed = !!cachedClaimedMap["dep_" + m.key];
            var depBonus = m.depAmt >= 300 ? 50 : (m.depAmt >= 100 ? 25 : 0);

            var regBtnHtml = regClaimed
                ? `<button class="brc-claim-action claimed" disabled>Claimed ✓</button>`
                : (cachedDailyRegClaims >= 5
                    ? `<button class="brc-claim-action claimed" disabled>Limit Full</button>`
                    : `<button class="brc-claim-action" onclick="window.__bapuClaimRefer('reg','${m.key}',5)">Claim ₹5</button>`);

            html += `
                <div class="brc-member-card">
                    <div class="brc-m-info">
                        <div class="brc-m-uid">👤 ${m.uid}</div>
                        <div class="brc-m-sub">Register Bonus • Deposit: ₹${m.depAmt}</div>
                    </div>
                    ${regBtnHtml}
                </div>
            `;

            if (depBonus > 0) {
                var depBtnHtml = depClaimed
                    ? `<button class="brc-claim-action claimed" disabled>Claimed ✓</button>`
                    : `<button class="brc-claim-action" onclick="window.__bapuClaimRefer('dep','${m.key}',${depBonus})">Claim ₹${depBonus}</button>`;

                html += `
                    <div class="brc-member-card" style="border-color:#ff9900;">
                        <div class="brc-m-info">
                            <div class="brc-m-uid">💰 First Deposit Reward (${m.uid})</div>
                            <div class="brc-m-sub">Friend Deposited ₹${m.depAmt}</div>
                        </div>
                        ${depBtnHtml}
                    </div>
                `;
            }
        });

        listEl.innerHTML = html;
    }

    window.__bapuClaimRefer = function (type, memberKey, amount) {
        var claimKey = type + "_" + memberKey;
        if (cachedClaimedMap[claimKey]) return;

        if (type === "reg" && cachedDailyRegClaims >= 5) {
            alert("आज की 5 रजिस्ट्रेशन बोनस (₹25) की लिमिट पूरी हो गई है। कल फिर क्लेम करें!");
            return;
        }

        var todayKey = getTodayKey();
        var ctx = getCurrentUserContext();
        var localKey = cachedUserNodeKey || ctx.inviteCode;
        var localMap = getLocalClaims(localKey);
        localMap[claimKey] = true;
        if (type === "reg") localMap["daily_" + todayKey] = cachedDailyRegClaims + 1;
        saveLocalClaims(localKey, localMap);

        if (cachedUserNodeKey && typeof firebase !== "undefined" && firebase.database) {
            var userRef = firebase.database().ref("users/" + cachedUserNodeKey);
            userRef.once("value").then(function (snap) {
                var u = snap.val() || {};
                var curBal = Number(u.balance || 0);
                var newBal = curBal + Number(amount);
                var updates = {};
                updates["balance"] = newBal;
                updates["referClaims/" + claimKey] = true;
                if (type === "reg") updates["dailyRegClaims/" + todayKey] = cachedDailyRegClaims + 1;

                return userRef.update(updates).then(function () {
                    if (window.currentUser) window.currentUser.balance = newBal;
                    if (typeof window.updateAllBalanceDisplays === "function") window.updateAllBalanceDisplays();
                    alert("🎉 बधाई हो! ₹" + amount + " आपके वॉलेट में जुड़ गए हैं।");
                    syncAgencyAndRewards(true);
                });
            }).catch(function () {
                alert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
            });
        } else {
            if (window.currentUser) {
                window.currentUser.balance = Number(window.currentUser.balance || 0) + Number(amount);
            }
            if (typeof window.updateAllBalanceDisplays === "function") window.updateAllBalanceDisplays();
            alert("🎉 बधाई हो! ₹" + amount + " आपके वॉलेट में जुड़ गए हैं।");
            syncAgencyAndRewards(true);
        }
    };

    function openReferClaimPage() {
        mountReferClaimPage();
        var page = document.getElementById("bapu-refer-claim-page");
        if (page) page.style.display = "flex";
        syncAgencyAndRewards(true);
    }

    function initPromoPro() {
        injectPromoStyles();
        mountReferClaimButton();
        mountReferClaimPage();
        syncAgencyAndRewards(false);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPromoPro);
    } else {
        initPromoPro();
    }

    setInterval(function () {
        mountReferClaimButton();
        var promoView = document.getElementById("promotion-page-view");
        if (promoView && getComputedStyle(promoView).display !== "none") {
            syncAgencyAndRewards(false);
        }
    }, 3000);
})();
