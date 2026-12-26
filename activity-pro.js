(function () {
  // 1. फुल-स्क्रीन ओरिजिनल पेजों का CSS (बापू क्लब)
  const css = `
    #bapu-fullpage-overlay {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      background: #0b0a09;
      color: #ffffff;
      z-index: 99995;
      overflow-y: auto;
      display: none;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
      padding-bottom: 40px;
      box-sizing: border-box;
    }
    .bfp-header {
      position: sticky;
      top: 0;
      background: #14110e;
      border-bottom: 1px solid #2e2418;
      padding: 13px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 10;
    }
    .bfp-back {
      font-size: 20px;
      color: #ffd700;
      cursor: pointer;
      padding: 2px 8px;
      font-weight: bold;
    }
    .bfp-title {
      font-size: 16px;
      font-weight: 800;
      color: #ffffff;
    }
    .bfp-right-action {
      font-size: 12px;
      color: #ffd700;
      cursor: pointer;
      font-weight: 600;
    }
    .bfp-banner {
      background: linear-gradient(135deg, #ff9900, #e65c00, #b33c00);
      padding: 18px 16px;
      color: #fff;
      position: relative;
      overflow: hidden;
    }
    .bfp-banner h2 {
      margin: 0 0 6px 0;
      font-size: 20px;
      font-weight: 900;
      color: #fff8d6;
    }
    .bfp-banner p {
      margin: 3px 0;
      font-size: 12px;
      line-height: 1.4;
      color: #fff3e0;
    }
    .bfp-container {
      padding: 12px;
    }
    .bfp-card {
      background: #171411;
      border: 1px solid #2e2418;
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 12px;
    }
    .bfp-pill-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .bfp-tag {
      background: linear-gradient(90deg, #ff7b00, #ff4500);
      color: #fff;
      font-size: 12px;
      font-weight: 800;
      padding: 5px 14px;
      border-radius: 0 14px 14px 0;
      margin-left: -14px;
    }
    .bfp-tag.green {
      background: linear-gradient(90deg, #00b894, #00897b);
    }
    .bfp-status {
      font-size: 12px;
      color: #aaa;
      font-weight: 600;
    }
    .bfp-desc-box {
      background: #221c15;
      border-radius: 10px;
      padding: 10px;
      font-size: 12px;
      color: #ddd;
      line-height: 1.45;
      margin: 8px 0 12px 0;
    }
    .bfp-btn-outline {
      width: 100%;
      padding: 10px;
      border-radius: 22px;
      border: 1.5px solid #ff9900;
      background: transparent;
      color: #ffd700;
      font-weight: 800;
      font-size: 14px;
      cursor: pointer;
    }
    .bfp-btn-gold {
      width: 100%;
      padding: 12px;
      border-radius: 24px;
      border: none;
      background: linear-gradient(90deg, #ffd700, #ff8800);
      color: #1a0d00;
      font-weight: 900;
      font-size: 15px;
      cursor: pointer;
    }
    .bfp-btn-grey {
      width: 100%;
      padding: 11px;
      border-radius: 24px;
      border: none;
      background: #3a3530;
      color: #bbb;
      font-weight: 800;
      font-size: 14px;
      cursor: pointer;
    }
    .bfp-two-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }
    .bfp-mini-box {
      background: #171411;
      border: 1px solid #2e2418;
      border-radius: 12px;
      padding: 12px;
      text-align: center;
      cursor: pointer;
    }
    .bfp-tabs {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 12px 12px 4px 12px;
    }
    .bfp-tab {
      flex: 1;
      min-width: 78px;
      text-align: center;
      padding: 10px 8px;
      border-radius: 12px;
      background: #1a1612;
      border: 1px solid #2e2418;
      color: #ccc;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .bfp-tab.active {
      background: linear-gradient(135deg, #ffd700, #ff7b00);
      color: #140a00;
      border-color: #ffd700;
    }
    .bfp-att-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 12px;
    }
    .bfp-att-card {
      background: #171411;
      border: 1px solid #382a18;
      border-radius: 12px;
      padding: 12px 6px;
      text-align: center;
    }
    .bfp-att-card.done {
      border-color: #ffd700;
      background: #241b0f;
    }
    .bfp-input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid #3d2e1a;
      background: #0d0b09;
      color: #ffd700;
      font-size: 14px;
      box-sizing: border-box;
      margin: 10px 0 14px 0;
    }
    .bfp-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 14px 0;
      font-size: 12px;
      text-align: center;
    }
    .bfp-table th {
      background: #2a2014;
      color: #ffd700;
      padding: 10px 6px;
      border: 1px solid #3a2c1c;
    }
    .bfp-table td {
      background: #171411;
      color: #fff;
      padding: 12px 6px;
      border: 1px solid #2e2418;
    }
  `;
  const styleEl = document.createElement("style");
  styleEl.innerHTML = css;
  document.head.appendChild(styleEl);

  // 2. फुल-स्क्रीन कंटेनर बनाना
  const overlay = document.createElement("div");
  overlay.id = "bapu-fullpage-overlay";
  document.body.appendChild(overlay);

  function openFullPage(html) {
    overlay.innerHTML = html;
    overlay.style.display = "block";
    overlay.scrollTop = 0;
  }

  window.closeBapuFullPage = function () {
    overlay.style.display = "none";
  };

  // लोकल हिस्ट्री हेल्पर्स
  function getHistory(key, def) {
    try { return JSON.parse(localStorage.getItem(key)) || def; } catch (e) { return def; }
  }
  function saveHistory(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // असली Firebase यूज़र व वॉलेट हेल्पर
  function getCurrentUser(callback) {
    if (typeof firebase === "undefined" || !firebase.database) {
      alert("सिस्टम लोड हो रहा है, कृपया 2 सेकंड बाद कोशिश करें।");
      return;
    }
    let phone = "";
    try {
      if (window.currentUser && window.currentUser.phone) phone = window.currentUser.phone;
      else if (localStorage.getItem("bapu_logged_phone")) phone = localStorage.getItem("bapu_logged_phone");
      else if (localStorage.getItem("loggedInUser")) phone = localStorage.getItem("loggedInUser");
    } catch (e) {}

    const uidEl = document.getElementById("acc-uid-val");
    const myUid = uidEl ? uidEl.innerText.trim() : "";

    const db = firebase.database();
    db.ref("users").once("value").then(function (snap) {
      const all = snap.val() || {};
      let foundKey = null;
      let foundUser = null;
      Object.keys(all).forEach(function (k) {
        const u = all[k] || {};
        if ((phone && (k === phone || u.phone === phone)) || (myUid && String(u.uid) === String(myUid))) {
          foundKey = k;
          foundUser = u;
        }
      });
      if (!foundKey || !foundUser) {
        alert("कृपया पहले लॉगिन करें।");
        return;
      }
      callback(db.ref("users/" + foundKey), foundUser, foundKey, all);
    }).catch(function () {
      alert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
    });
  }

  function creditUserWallet(userRef, userObj, amount, extraUpdates, recordTitle, successMsg) {
    const curBal = Number(userObj.balance || 0);
    const newBal = curBal + Number(amount);
    const updates = Object.assign({ balance: newBal }, extraUpdates || {});
    return userRef.update(updates).then(function () {
      if (window.currentUser) window.currentUser.balance = newBal;
      if (typeof window.updateAllBalanceDisplays === "function") {
        window.updateAllBalanceDisplays();
      }
      const records = getHistory("bapu_bonus_records", []);
      records.unshift({
        title: recordTitle || "Activity Bonus",
        amt: "₹" + Number(amount).toFixed(2),
        time: new Date().toLocaleString(),
        status: "Received"
      });
      saveHistory("bapu_bonus_records", records);
      alert(successMsg || ("🎉 बधाई हो! ₹" + Number(amount).toFixed(2) + " आपके वॉलेट में जुड़ गए हैं।"));
    });
  }

  // ==================== 1. BONUS DETAILS ====================
  window.openBonusDetailsModal = function () {
    const records = getHistory("bapu_bonus_records", []);

    function render(tab) {
      const list = records.filter(r => tab === "Received" ? r.status === "Received" : false);
      const cards = list.length ? list.map(r => `
        <div class="bfp-card" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="color:#ffd700; font-weight:900; font-size:15px;">🪙 ${r.amt}</div>
            <div style="font-size:13px; margin-top:4px;">${r.title}</div>
            <div style="font-size:11px; color:#888; margin-top:2px;">${r.time}</div>
          </div>
          <span style="background:#2e2418; color:#ffd700; padding:6px 14px; border-radius:16px; font-size:12px; font-weight:700;">Received</span>
        </div>`).join("") : `<div style="text-align:center; color:#777; padding:50px 0;">No data</div>`;

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Bonus details</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-tabs">
          <div class="bfp-tab ${tab==='Collect'?'active':''}" onclick="window._bfpBonusTab('Collect')">To be collected</div>
          <div class="bfp-tab ${tab==='Received'?'active':''}" onclick="window._bfpBonusTab('Received')">Received</div>
          <div class="bfp-tab ${tab==='Expired'?'active':''}" onclick="window._bfpBonusTab('Expired')">Expired</div>
        </div>
        <div class="bfp-container">${cards}</div>
      `);
    }
    window._bfpBonusTab = render;
    render("Received");
  };

  // ==================== 2. ACTIVITY AWARD ====================
  window.openActivityAwardModal = function () {
    const tasks = [
      { target: 30000, reward: 25 },
      { target: 80000, reward: 50 },
      { target: 180000, reward: 150 },
      { target: 300000, reward: 500 },
      { target: 450000, reward: 700 },
      { target: 900000, reward: 1500 }
    ];
    getCurrentUser(function (userRef, u) {
      const totalBet = Number(u.totalBet || u.totalWager || 0);
      const claimedMap = u.activityAwardsClaimed || {};

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Activity Award</span>
          <span class="bfp-right-action" onclick="openBonusDetailsModal()">🕒 Collection record</span>
        </div>
        <div class="bfp-banner">
          <h2>Activity Award</h2>
          <p>Complete weekly/daily tasks to receive rich rewards. Weekly rewards cannot be accumulated to the next week.</p>
        </div>
        <div class="bfp-container">
          ${tasks.map(t => {
            const done = totalBet >= t.target;
            const claimed = !!claimedMap["t_" + t.target];
            const btnHtml = claimed
              ? `<button class="bfp-btn-grey" disabled>Received ✓</button>`
              : (done
                ? `<button class="bfp-btn-gold" onclick="window._claimActAward(${t.target}, ${t.reward})">Claim ₹${t.reward}</button>`
                : `<button class="bfp-btn-outline" onclick="closeBapuFullPage(); if(typeof openWingoGame==='function') openWingoGame();">to complete</button>`);
            return `
              <div class="bfp-card">
                <div class="bfp-pill-row">
                  <span class="bfp-tag">weekly tasks</span>
                  <span class="bfp-status">${claimed ? "Completed" : (done ? "Ready to Claim" : "Unfinished")}</span>
                </div>
                <div style="font-size:14px; font-weight:700; display:flex; justify-content:space-between;">
                  <span>🎰 Weekly Betting Task</span>
                  <span style="color:${done ? '#00e676' : '#ff5252'};">${Math.min(totalBet, t.target).toFixed(0)}/${t.target}</span>
                </div>
                <div class="bfp-desc-box">Member must place bets on "SLOTS" or "WINGO" game and reach the minimum requirement betting amount to receive the reward.</div>
                <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:13px;">
                  <span style="color:#aaa;">Award amount</span>
                  <span style="color:#ffd700; font-weight:900;">💰 ₹${t.reward.toFixed(2)}</span>
                </div>
                ${btnHtml}
              </div>
            `;
          }).join("")}
        </div>
      `);

      window._claimActAward = function (target, reward) {
        if (claimedMap["t_" + target] || totalBet < target) return;
        const upd = {};
        upd["activityAwardsClaimed/t_" + target] = true;
        creditUserWallet(userRef, u, reward, upd, "Activity Award (Bet " + target + ")").then(function () {
          window.openActivityAwardModal();
        });
      };
    });
  };

  // ==================== 3. INVITATION BONUS (REAL FIREBASE TRACKING & WALLET CLAIM) ====================
  window.openPartnerRewardsModal = function () {
    const tiers = [
      { id: 1, inv: 1, minDep: 300, reward: 38 },
      { id: 2, inv: 3, minDep: 300, reward: 158 },
      { id: 3, inv: 10, minDep: 300, reward: 555 },
      { id: 4, inv: 30, minDep: 500, reward: 1555 },
      { id: 5, inv: 70, minDep: 500, reward: 3555 },
      { id: 6, inv: 200, minDep: 800, reward: 10555 },
      { id: 11, inv: 2000, minDep: 1200, reward: 118000 },
      { id: 12, inv: 5000, minDep: 1200, reward: 300000 }
    ];

    getCurrentUser(function (userRef, u, myKey, allUsers) {
      const inviteCodeEl = document.getElementById("promo-my-invite-code");
      let uiInviteCode = inviteCodeEl ? inviteCodeEl.innerText.trim() : "";
      if (uiInviteCode === "LOADING...") uiInviteCode = "";

      const myCodes = [
        String(u.inviteCode || ""),
        String(u.myInviteCode || ""),
        String(u.uid || ""),
        String(uiInviteCode || ""),
        String(myKey || "")
      ].filter(Boolean);

      const directMembers = [];
      Object.keys(allUsers || {}).forEach(function (k) {
        if (k === myKey) return;
        const m = allUsers[k] || {};
        const refBy = String(
          m.referredBy || m.refBy || m.invitedBy || m.referrer ||
          m.inviteCodeUsed || m.inviteBy || m.parent || m.upline ||
          m.referred_by || m.sponsor || ""
        ).trim();
        if (refBy && myCodes.indexOf(refBy) !== -1) {
          directMembers.push({
            key: k,
            depAmt: Number(m.totalDeposit || m.depositAmount || 0)
          });
        }
      });

      const uiRegEl = document.getElementById("direct-reg-count");
      const uiRegCount = uiRegEl ? (parseInt((uiRegEl.innerText || "0").replace(/[^0-9]/g, ""), 10) || 0) : 0;
      const totalInvitees = Math.max(directMembers.length, uiRegCount);
      const claimedMap = u.partnerRewardsClaimed || {};

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Invitation bonus</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-banner">
          <h2>Invite friends and deposit</h2>
          <p>Both parties can receive rewards. Invite friends to register and recharge to receive rewards.</p>
          <p style="font-weight:900; color:#ffd700; margin-top:6px;">2026-03-24 - 2099-01-01</p>
        </div>
        <div class="bfp-container">
          <div class="bfp-two-grid">
            <div class="bfp-mini-box" onclick="alert('अपनी Invitation Link से दोस्तों को जोड़ें। जब वे तय डिपॉज़िट पूरा करेंगे, तो यहीं से Claim बटन खुल जाएगा और पैसे सीधे वॉलेट में जुड़ेंगे!')">
              <div style="font-size:24px;">📘</div>
              <div style="font-size:12px; margin-top:6px; color:#ffd700;">Invitation reward rules</div>
            </div>
            <div class="bfp-mini-box" onclick="openBonusDetailsModal()">
              <div style="font-size:24px;">📋</div>
              <div style="font-size:12px; margin-top:6px; color:#ffd700;">Invitation record</div>
            </div>
          </div>
          ${tiers.map(t => {
            const depCount = directMembers.filter(m => m.depAmt >= t.minDep).length;
            const showInv = Math.min(totalInvitees, t.inv);
            const showDep = Math.min(depCount, t.inv);
            const isClaimed = !!claimedMap["b_" + t.id];
            const isReady = totalInvitees >= t.inv && depCount >= t.inv;

            const btnHtml = isClaimed
              ? `<button class="bfp-btn-grey" disabled>Received ✓</button>`
              : (isReady
                ? `<button class="bfp-btn-gold" onclick="window._claimPartnerBonus(${t.id}, ${t.reward}, ${t.inv}, ${t.minDep})">Claim ₹${t.reward.toLocaleString('en-IN')}.00</button>`
                : `<button class="bfp-btn-grey" onclick="alert('₹${t.reward.toLocaleString('en-IN')} पाने के लिए ${t.inv} दोस्त और हर दोस्त का कम से कम ₹${t.minDep} डिपॉज़िट ज़रूरी है। अभी: ${showInv}/${t.inv} दोस्त, ${showDep}/${t.inv} डिपॉज़िट।')">Unfinished</button>`);

            return `
              <div class="bfp-card">
                <div class="bfp-pill-row">
                  <span class="bfp-tag green">Bonus ${t.id}</span>
                  <span style="color:#ffd700; font-weight:900; font-size:15px;">₹${t.reward.toLocaleString('en-IN')}.00</span>
                </div>
                <div class="bfp-desc-box" style="margin:6px 0;">
                  <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span>Number of invitees</span><b>${t.inv}</b></div>
                  <div style="display:flex; justify-content:space-between;"><span>Recharge per people</span><b style="color:#ff9900;">₹${t.minDep.toLocaleString('en-IN')}.00</b></div>
                </div>
                <div class="bfp-two-grid" style="margin:10px 0;">
                  <div style="text-align:center;"><div style="color:${showInv >= t.inv ? '#00e676' : '#ffd700'}; font-weight:900;">${showInv} / ${t.inv}</div><div style="font-size:11px; color:#888;">Number of invitees</div></div>
                  <div style="text-align:center;"><div style="color:${showDep >= t.inv ? '#00e676' : '#ff5252'}; font-weight:900;">${showDep} / ${t.inv}</div><div style="font-size:11px; color:#888;">Deposit number</div></div>
                </div>
                ${btnHtml}
              </div>
            `;
          }).join("")}
        </div>
      `);

      window._claimPartnerBonus = function (tierId, rewardAmt, reqInv, reqDep) {
        if (claimedMap["b_" + tierId]) return alert("आप यह Bonus पहले ही क्लेम कर चुके हैं।");
        const depCount = directMembers.filter(m => m.depAmt >= reqDep).length;
        if (totalInvitees < reqInv || depCount < reqInv) {
          return alert("इस बोनस के लिए " + reqInv + " दोस्त और हर दोस्त का कम से कम ₹" + reqDep + " डिपॉज़िट ज़रूरी है।");
        }
        const upd = {};
        upd["partnerRewardsClaimed/b_" + tierId] = true;
        creditUserWallet(userRef, u, rewardAmt, upd, "Invitation Bonus " + tierId).then(function () {
          window.openPartnerRewardsModal();
        });
      };
    });
  };

  // ==================== 4. BETTING REBATE (REAL 0.1%) ====================
  window.openBettingRebateModal = function () {
    getCurrentUser(function (userRef, u) {
      const totalBet = Number(u.totalBet || u.totalWager || 0);
      const claimedBet = Number(u.rebateClaimedBet || 0);
      const pendingBet = Math.max(0, totalBet - claimedBet);
      const rebateAmt = Number((pendingBet * 0.001).toFixed(2));
      const totalRebate = Number(u.totalRebateEarned || 0);

      function render(tab) {
        openFullPage(`
          <div class="bfp-header">
            <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
            <span class="bfp-title">Rebate</span>
            <span style="width:24px;"></span>
          </div>
          <div class="bfp-tabs">
            <div class="bfp-tab ${tab==='All'?'active':''}" onclick="window._bfpRebTab('All')">All</div>
            <div class="bfp-tab ${tab==='Lottery'?'active':''}" onclick="window._bfpRebTab('Lottery')">Lottery</div>
            <div class="bfp-tab ${tab==='Casino'?'active':''}" onclick="window._bfpRebTab('Casino')">Casino</div>
            <div class="bfp-tab ${tab==='Slots'?'active':''}" onclick="window._bfpRebTab('Slots')">Slots</div>
          </div>
          <div class="bfp-container">
            <div class="bfp-card">
              <div style="font-size:14px; font-weight:800;">${tab}-Total betting rebate (0.1%)</div>
              <div style="font-size:24px; font-weight:900; color:#ffd700; margin:8px 0;">🪙 ₹${rebateAmt.toFixed(2)}</div>
              <div class="bfp-two-grid">
                <div class="bfp-mini-box"><div style="font-size:11px; color:#aaa;">Unclaimed Bet</div><div style="color:#ff9900; font-weight:900; font-size:16px; margin-top:4px;">₹${pendingBet.toFixed(0)}</div></div>
                <div class="bfp-mini-box"><div style="font-size:11px; color:#aaa;">Total rebate</div><div style="color:#ffd700; font-weight:900; font-size:16px; margin-top:4px;">₹${totalRebate.toFixed(2)}</div></div>
              </div>
              <div style="font-size:11px; color:#999; margin-bottom:12px;">Minimum claim ₹1.00 (₹1,000 betting volume)</div>
              <button class="bfp-btn-gold" onclick="window._claimRebateNow()">One-Click Rebate</button>
            </div>
            <button class="bfp-btn-outline" onclick="openBonusDetailsModal()">All history</button>
          </div>
        `);
      }

      window._bfpRebTab = render;
      window._claimRebateNow = function () {
        if (rebateAmt < 1) {
          return alert("Rebate क्लेम करने के लिए कम से कम ₹1.00 (₹1,000 बेटिंग) होना ज़रूरी है।");
        }
        creditUserWallet(userRef, u, rebateAmt, {
          rebateClaimedBet: totalBet,
          totalRebateEarned: totalRebate + rebateAmt
        }, "Betting Rebate").then(function () {
          window.openBettingRebateModal();
        });
      };
      render("All");
    });
  };

  // ==================== 5. SUPER JACKPOT (REAL 20+ WINS) ====================
  window.openSuperJackpotModal = function () {
    getCurrentUser(function (userRef, u) {
      const wins = Number(u.totalWins || 0);
      const today = getTodayKey();
      const claimedToday = u.lastJackpotClaimDate === today;
      const canClaim = wins >= 20 && !claimedToday;

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Super Jackpot</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-banner">
          <h2>Super Jackpot</h2>
          <p>When you get 20+ wins in 【Slots】 or 【WinGo】, you can claim ₹55 additional bonus. Valid once per day!</p>
        </div>
        <div class="bfp-container">
          <div class="bfp-two-grid">
            <div class="bfp-mini-box" onclick="alert('Win 20 or more rounds in WinGo to unlock ₹55 Super Jackpot bonus!')">📋 Rule</div>
            <div class="bfp-mini-box" onclick="alert('Top Winner: Member BAPU***730 - Won ₹5,500 Jackpot!')">👑 Winning star</div>
          </div>
          <div class="bfp-card">
            <div class="bfp-pill-row">
              <span class="bfp-tag green">${claimedToday ? 'Received' : (canClaim ? 'Ready' : 'In Progress')}</span>
              <span style="font-size:11px; color:#aaa;">${today}</span>
            </div>
            <div style="font-weight:800; margin-bottom:8px;">🎮 WinGo Super Jackpot</div>
            <div class="bfp-two-grid">
              <div style="text-align:center;"><div style="color:#ffd700; font-weight:900; font-size:16px;">${wins} / 20</div><div style="font-size:11px; color:#888;">Your Wins</div></div>
              <div style="text-align:center;"><div style="color:#ff5252; font-weight:900; font-size:16px;">₹55.00</div><div style="font-size:11px; color:#888;">Additional rewards</div></div>
            </div>
            <button class="${canClaim ? 'bfp-btn-gold' : 'bfp-btn-grey'}" onclick="window._claimSuperJackpot()">
              ${claimedToday ? 'Received Today ✓' : (canClaim ? 'Claim ₹55.00 Now' : 'Need 20 Wins')}
            </button>
          </div>
          <button class="bfp-btn-gold" onclick="closeBapuFullPage(); if(typeof openWingoGame==='function') openWingoGame();">Go bet</button>
        </div>
      `);

      window._claimSuperJackpot = function () {
        if (claimedToday) return alert("आप आज का Super Jackpot पहले ही ले चुके हैं।");
        if (wins < 20) return alert("Super Jackpot पाने के लिए कम से कम 20 बार WinGo जीतना ज़रूरी है। अभी आपकी जीत: " + wins);
        creditUserWallet(userRef, u, 55, { lastJackpotClaimDate: today }, "Super Jackpot").then(function () {
          window.openSuperJackpotModal();
        });
      };
    });
  };

  // ==================== 6. FIRST GIFT (REAL 35% UP TO ₹150) ====================
  window.openFirstDepositModal = function () {
    getCurrentUser(function (userRef, u) {
      const totalDep = Number(u.totalDeposit || u.depositAmount || 0);
      const claimed = !!u.firstGiftClaimed;
      const bonusAmt = Math.min(150, Math.floor(totalDep * 0.35));

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Activity details</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-banner">
          <h2>First gift</h2>
          <p>1. Bonus for first deposit (Min ₹100)</p>
          <p>2. Play games and get bonuses only for new members</p>
        </div>
        <div class="bfp-container">
          <div class="bfp-card" style="text-align:center;">
            <div style="font-size:13px; color:#ffd700; font-weight:800;">Your First Deposit: ₹${totalDep}</div>
            <div style="font-size:16px; color:#00e676; font-weight:900; margin-top:4px;">Eligible Bonus: ₹${totalDep >= 100 ? bonusAmt : 0}</div>
          </div>
          <table class="bfp-table">
            <tr><th>Conditions of participation</th><th>Get Compensation Bonus</th><th>Bonus limit</th></tr>
            <tr><td>First deposit (₹100+)</td><td>Total <b style="color:#ff9900;">35%</b> from First Deposit Amount</td><td style="color:#ffd700; font-weight:900;">₹150.00</td></tr>
          </table>
          <button class="${claimed ? 'bfp-btn-grey' : 'bfp-btn-gold'}" onclick="window._claimFirstGift()">
            ${claimed ? 'Already Claimed ✓' : 'Apply Now & Claim'}
          </button>
        </div>
      `);

      window._claimFirstGift = function () {
        if (claimed) return alert("आप First Gift बोनस पहले ही ले चुके हैं।");
        if (totalDep < 100) return alert("First Gift बोनस पाने के लिए कम से कम ₹100 का पहला डिपॉज़िट ज़रूरी है।");
        creditUserWallet(userRef, u, bonusAmt, { firstGiftClaimed: true }, "First Gift Bonus").then(function () {
          window.openFirstDepositModal();
        });
      };
    });
  };

  // ==================== 7. GIFTS (REAL REDEMPTION CODE) ====================
  window.openGiftModal = function () {
    getCurrentUser(function (userRef, u) {
      const hist = getHistory("bapu_gift_hist", []);
      const fbClaims = u.giftClaims || {};

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Gift</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-banner" style="text-align:center;">
          <div style="font-size:48px;">🎁✨</div>
          <h2>Bapu Club Gift Box</h2>
        </div>
        <div class="bfp-container">
          <div class="bfp-card">
            <div style="font-size:14px; font-weight:800; color:#ffd700;">Hi</div>
            <div style="font-size:13px; color:#ccc; margin-top:4px;">We have a gift for you. Please enter the gift code below:</div>
            <input type="text" id="bfp-gift-code-inp" class="bfp-input" placeholder="Please enter gift code">
            <button class="bfp-btn-gold" onclick="window._redeemBapuGift()">Receive</button>
          </div>
          <div class="bfp-card">
            <div style="font-size:14px; font-weight:800; color:#ffd700; margin-bottom:10px;">📋 History</div>
            ${hist.length ? hist.map(h => `
              <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #2a2014; font-size:12px;">
                <span>Code: <b>${h.code}</b><br><span style="color:#888; font-size:10px;">${h.time}</span></span>
                <span style="color:#00b894; font-weight:900;">+₹${h.amt}</span>
              </div>`).join("") : `<div style="text-align:center; color:#777; padding:24px 0;">No data</div>`}
          </div>
        </div>
      `);

      window._redeemBapuGift = function () {
        const code = (document.getElementById("bfp-gift-code-inp").value || "").trim().toUpperCase();
        if (!code) return alert("कृपया सही Gift Code डालें!");
        if (fbClaims[code]) return alert("आप यह Gift Code पहले ही इस्तेमाल कर चुके हैं!");
        const defaultCodes = { "BAPU50": 50, "BAPU100": 100, "VIP2027": 200 };
        const amt = defaultCodes[code];
        if (!amt) return alert("यह Gift Code गलत या एक्सपायर हो चुका है!");
        const upd = {};
        upd["giftClaims/" + code] = true;
        creditUserWallet(userRef, u, amt, upd, "Gift Code (" + code + ")").then(function () {
          const used = getHistory("bapu_gift_hist", []);
          used.unshift({ code: code, amt: amt, time: new Date().toLocaleString() });
          saveHistory("bapu_gift_hist", used);
          window.openGiftModal();
        });
      };
    });
  };

  // ==================== 8. ATTENDANCE BONUS (REAL DEPOSIT CHECK) ====================
  window.openAttendanceModal = function () {
    const tiers = [
      { day: 1, bonus: 5, reqDep: 100 },
      { day: 2, bonus: 18, reqDep: 300 },
      { day: 3, bonus: 100, reqDep: 2000 },
      { day: 4, bonus: 200, reqDep: 5000 },
      { day: 5, bonus: 400, reqDep: 10000 },
      { day: 6, bonus: 3000, reqDep: 50000 },
      { day: 7, bonus: 7000, reqDep: 100000 }
    ];

    getCurrentUser(function (userRef, u) {
      const totalDep = Number(u.totalDeposit || u.depositAmount || 0);
      const att = u.attendancePro || { streak: 0, lastDate: "", totalEarned: 0 };
      const days = Number(att.streak || 0);
      const acc = Number(att.totalEarned || 0);
      const today = getTodayKey();

      openFullPage(`
        <div class="bfp-header">
          <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
          <span class="bfp-title">Attendance</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bfp-banner">
          <h2>Attendance bonus</h2>
          <p>Get rewards based on consecutive login days & deposit targets</p>
          <div style="background:#fff; color:#b33c00; display:inline-block; padding:4px 12px; border-radius:8px; font-weight:900; font-size:12px; margin:8px 0;">
            Attended consecutively ${days} Day | Deposit: ₹${totalDep}
          </div>
          <div style="font-size:11px;">Accumulated</div>
          <div style="font-size:22px; font-weight:900; color:#ffd700;">₹${acc.toFixed(2)}</div>
          <div class="bfp-two-grid" style="margin-top:10px; margin-bottom:0;">
            <button class="bfp-btn-gold" style="padding:8px; font-size:12px;" onclick="alert('Day 1: ₹100 Dep | Day 2: ₹300 Dep | Day 3: ₹2,000 Dep | Day 4: ₹5,000 Dep | Day 5: ₹10,000 Dep | Day 6: ₹50,000 Dep | Day 7: ₹1,00,000 Dep')">Game Rules</button>
            <button class="bfp-btn-gold" style="padding:8px; font-size:12px;" onclick="openBonusDetailsModal()">Attendance history</button>
          </div>
        </div>
        <div class="bfp-container">
          <div class="bfp-att-grid">
            ${tiers.slice(0, 6).map((t, i) => `
              <div class="bfp-att-card ${i < days ? 'done' : ''}">
                <div style="color:#ffd700; font-weight:900; font-size:14px;">₹${t.bonus.toFixed(2)}</div>
                <div style="font-size:26px; margin:5px 0;">${i < days ? '✅' : '🪙'}</div>
                <div style="font-size:12px; color:#ccc;">${t.day} Day</div>
                <div style="font-size:9px; color:#ff9900; margin-top:2px;">Min Dep: ₹${t.reqDep}</div>
              </div>`).join("")}
          </div>
          <div class="bfp-card" style="display:flex; align-items:center; justify-content:space-around;">
            <div style="font-size:48px;">🎁</div>
            <div style="text-align:center;">
              <div style="color:#ffd700; font-size:20px; font-weight:900;">— ₹7,000.00 —</div>
              <div style="font-size:13px; color:#ccc; margin-top:4px;">7 Day (Min Dep: ₹1,00,000)</div>
            </div>
          </div>
          <button class="bfp-btn-gold" onclick="window._claimAttendance()">Attendance</button>
        </div>
      `);

      window._claimAttendance = function () {
        if (att.lastDate === today) {
          return alert("आप आज की Attendance पहले ही ले चुके हैं। कल फिर आएँ!");
        }
        const nextIdx = days < 7 ? days : 6;
        const tier = tiers[nextIdx];
        if (totalDep < tier.reqDep) {
          return alert("Day " + tier.day + " बोनस (₹" + tier.bonus + ") लेने के लिए कम से कम ₹" + tier.reqDep + " का डिपॉज़िट ज़रूरी है।\nआपका अभी का डिपॉज़िट: ₹" + totalDep);
        }
        const newAtt = {
          streak: nextIdx + 1,
          lastDate: today,
          totalEarned: acc + tier.bonus
        };
        creditUserWallet(userRef, u, tier.bonus, { attendancePro: newAtt }, "Attendance Day " + tier.day).then(function () {
          window.openAttendanceModal();
        });
      };
    });
  };
})();
