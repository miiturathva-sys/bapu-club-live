(function () {
  // 1. फुल-स्क्रीन ओरिजिनल पेजों का CSS (बापू क्लब: काला + गोल्डन/केसरी थीम)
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

  // ==================== 1. BONUS DETAILS ====================
  window.openBonusDetailsModal = function () {
    const records = getHistory("bapu_bonus_records", [
      { title: "VIP monthly reward", amt: "₹9.00", time: "2026-12-06 10:53:41", status: "Received" },
      { title: "Washing Code Rebate", amt: "₹1.30", time: "2026-11-22 01:00:40", status: "Received" },
      { title: "Super Jackpot", amt: "₹55.00", time: "2026-11-21 17:56:55", status: "Received" }
    ]);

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
      { target: "30000", reward: "₹25.00" },
      { target: "80000", reward: "₹50.00" },
      { target: "180000", reward: "₹150.00" },
      { target: "300000", reward: "₹500.00" },
      { target: "450000", reward: "₹700.00" },
      { target: "900000", reward: "₹1,500.00" }
    ];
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
        ${tasks.map(t => `
          <div class="bfp-card">
            <div class="bfp-pill-row">
              <span class="bfp-tag">weekly tasks</span>
              <span class="bfp-status">Unfinished</span>
            </div>
            <div style="font-size:14px; font-weight:700; display:flex; justify-content:space-between;">
              <span>🎰 Weekly Slots Betting Task</span>
              <span style="color:#ff5252;">0/${t.target}</span>
            </div>
            <div class="bfp-desc-box">Member must place bets on "SLOTS" or "WINGO" game and reach the minimum requirement betting amount in a week to receive the reward.</div>
            <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:13px;">
              <span style="color:#aaa;">Award amount</span>
              <span style="color:#ffd700; font-weight:900;">💰 ${t.reward}</span>
            </div>
            <button class="bfp-btn-outline" onclick="closeBapuFullPage(); if(typeof openWingoGame==='function') openWingoGame();">to complete</button>
          </div>
        `).join("")}
      </div>
    `);
  };

  // ==================== 3. INVITATION BONUS ====================
  window.openPartnerRewardsModal = function () {
    const tiers = [
      { id: 1, inv: 1, dep: "₹300.00", reward: "₹38.00" },
      { id: 2, inv: 3, dep: "₹300.00", reward: "₹158.00" },
      { id: 3, inv: 10, dep: "₹300.00", reward: "₹555.00" },
      { id: 4, inv: 30, dep: "₹500.00", reward: "₹1,555.00" },
      { id: 5, inv: 70, dep: "₹500.00", reward: "₹3,555.00" },
      { id: 6, inv: 200, dep: "₹800.00", reward: "₹10,555.00" },
      { id: 11, inv: 2000, dep: "₹1,200.00", reward: "₹118,000.00" },
      { id: 12, inv: 5000, dep: "₹1,200.00", reward: "₹300,000.00" }
    ];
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
          <div class="bfp-mini-box" onclick="alert('Invite friends with your referral link. When they deposit the required amount, your bonus unlocks automatically!')">
            <div style="font-size:24px;">📘</div>
            <div style="font-size:12px; margin-top:6px; color:#ffd700;">Invitation reward rules</div>
          </div>
          <div class="bfp-mini-box" onclick="openBonusDetailsModal()">
            <div style="font-size:24px;">📋</div>
            <div style="font-size:12px; margin-top:6px; color:#ffd700;">Invitation record</div>
          </div>
        </div>
        ${tiers.map(t => `
          <div class="bfp-card">
            <div class="bfp-pill-row">
              <span class="bfp-tag green">Bonus ${t.id}</span>
              <span style="color:#ffd700; font-weight:900; font-size:15px;">${t.reward}</span>
            </div>
            <div class="bfp-desc-box" style="margin:6px 0;">
              <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span>Number of invitees</span><b>${t.inv}</b></div>
              <div style="display:flex; justify-content:space-between;"><span>Recharge per people</span><b style="color:#ff9900;">${t.dep}</b></div>
            </div>
            <div class="bfp-two-grid" style="margin:10px 0;">
              <div style="text-align:center;"><div style="color:#ffd700; font-weight:900;">0 / ${t.inv}</div><div style="font-size:11px; color:#888;">Number of invitees</div></div>
              <div style="text-align:center;"><div style="color:#ff5252; font-weight:900;">0 / ${t.inv}</div><div style="font-size:11px; color:#888;">Deposit number</div></div>
            </div>
            <button class="bfp-btn-grey" onclick="alert('Invite ${t.inv} friends with ${t.dep} deposit to unlock ${t.reward}!')">Unfinished</button>
          </div>
        `).join("")}
      </div>
    `);
  };

  // ==================== 4. BETTING REBATE ====================
  window.openBettingRebateModal = function () {
    let rebateAmt = parseFloat(localStorage.getItem("bapu_rebate_avail") || "18.96");
    let totalRebate = parseFloat(localStorage.getItem("bapu_rebate_total") || "1.62");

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
            <div style="font-size:14px; font-weight:800;">${tab}-Total betting rebate</div>
            <div style="font-size:24px; font-weight:900; color:#ffd700; margin:8px 0;">🪙 ₹${rebateAmt.toFixed(2)}</div>
            <div class="bfp-two-grid">
              <div class="bfp-mini-box"><div style="font-size:11px; color:#aaa;">Today rebate</div><div style="color:#ff9900; font-weight:900; font-size:16px; margin-top:4px;">0</div></div>
              <div class="bfp-mini-box"><div style="font-size:11px; color:#aaa;">Total rebate</div><div style="color:#ffd700; font-weight:900; font-size:16px; margin-top:4px;">₹${totalRebate.toFixed(2)}</div></div>
            </div>
            <div style="font-size:11px; color:#999; margin-bottom:12px;">Automatic code washing at 01:00:00 every morning</div>
            <button class="bfp-btn-gold" onclick="window._claimRebateNow()">One-Click Rebate</button>
          </div>
          <div style="font-size:15px; font-weight:900; color:#ffd700; margin:14px 0 8px 0;">| Rebate history</div>
          <div class="bfp-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;"><b>Lottery</b><span style="color:#00b894; font-size:12px;">Completed</span></div>
            <div style="font-size:12px; color:#bbb; display:flex; justify-content:space-between;"><span>Betting rebate: 121</span><span>Rate: 0.04%</span><span style="color:#ffd700;">₹0.05</span></div>
          </div>
          <div class="bfp-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;"><b>Slots</b><span style="color:#00b894; font-size:12px;">Completed</span></div>
            <div style="font-size:12px; color:#bbb; display:flex; justify-content:space-between;"><span>Betting rebate: 310.08</span><span>Rate: 0.04%</span><span style="color:#ffd700;">₹0.12</span></div>
          </div>
          <button class="bfp-btn-outline" onclick="openBonusDetailsModal()">All history</button>
        </div>
      `);
    }
    window._bfpRebTab = render;
    window._claimRebateNow = function () {
      if (rebateAmt <= 0) return alert("No rebate available right now!");
      totalRebate += rebateAmt;
      alert("₹" + rebateAmt.toFixed(2) + " Rebate claimed successfully!");
      rebateAmt = 0;
      localStorage.setItem("bapu_rebate_avail", "0");
      localStorage.setItem("bapu_rebate_total", totalRebate.toFixed(2));
      render("All");
    };
    render("All");
  };

  // ==================== 5. SUPER JACKPOT ====================
  window.openSuperJackpotModal = function () {
    openFullPage(`
      <div class="bfp-header">
        <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
        <span class="bfp-title">Super Jackpot</span>
        <span style="width:24px;"></span>
      </div>
      <div class="bfp-banner">
        <h2>Super Jackpot</h2>
        <p>When you get the Super Jackpot in 【Slots】 or 【WinGo】, you can get 1 additional bonus. Valid for 1 day!</p>
      </div>
      <div class="bfp-container">
        <button class="bfp-btn-grey" style="margin-bottom:12px;" onclick="alert('No pending jackpot bonuses to receive in batches.')">Receive in batches</button>
        <div class="bfp-two-grid">
          <div class="bfp-mini-box" onclick="alert('Win 20X or more in a single bet to unlock Super Jackpot extra cash!')">📋 Rule</div>
          <div class="bfp-mini-box" onclick="alert('Top Winner: Member BAPU***730 - Won ₹5,500 Jackpot!')">👑 Winning star</div>
        </div>
        <div class="bfp-card">
          <div class="bfp-pill-row">
            <span class="bfp-tag green">Received</span>
            <span style="font-size:11px; color:#aaa;">2026-11-21 10:20:00</span>
          </div>
          <div style="font-weight:800; margin-bottom:8px;">🎮 Chicken Shoot / WinGo</div>
          <div class="bfp-two-grid">
            <div style="text-align:center;"><div style="color:#ffd700; font-weight:900; font-size:16px;">24X</div><div style="font-size:11px; color:#888;">Number of wins</div></div>
            <div style="text-align:center;"><div style="color:#ff5252; font-weight:900; font-size:16px;">₹55.00</div><div style="font-size:11px; color:#888;">Additional rewards</div></div>
          </div>
          <button class="bfp-btn-grey">Received</button>
        </div>
        <button class="bfp-btn-gold" onclick="closeBapuFullPage(); if(typeof openWingoGame==='function') openWingoGame();">Go bet</button>
      </div>
    `);
  };

  // ==================== 6. FIRST GIFT ====================
  window.openFirstDepositModal = function () {
    const applied = localStorage.getItem("bapu_first_gift_applied") === "1";
    openFullPage(`
      <div class="bfp-header">
        <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
        <span class="bfp-title">Activity details</span>
        <span style="width:24px;"></span>
      </div>
      <div class="bfp-banner">
        <h2>First gift</h2>
        <p>1. Bonus for first deposit negative profit</p>
        <p>2. Play games and get bonuses only for new members</p>
      </div>
      <div class="bfp-container">
        <div class="bfp-card" style="text-align:center;">
          <div style="font-size:13px; color:#ffd700; font-weight:800;">Event start time</div>
          <div style="font-size:16px; color:#ff5252; font-weight:900; margin-top:4px;">2026-03-26 00:00:00</div>
        </div>
        <table class="bfp-table">
          <tr><th>Conditions of participation</th><th>Get Compensation Bonus</th><th>Bonus limit</th></tr>
          <tr><td>First deposit for new users</td><td>Total <b style="color:#ff9900;">35%</b> compensation from First Deposit Amount</td><td style="color:#ffd700; font-weight:900;">₹150.00</td></tr>
        </table>
        <button class="${applied ? 'bfp-btn-grey' : 'bfp-btn-gold'}" onclick="localStorage.setItem('bapu_first_gift_applied','1'); alert('Application successful! Bonus will be credited after verification.'); openFirstDepositModal();">
          ${applied ? 'Application successful' : 'Apply Now'}
        </button>
      </div>
    `);
  };

  // ==================== 7. GIFTS (REDEMPTION CODE) ====================
  window.openGiftModal = function () {
    const hist = getHistory("bapu_gift_hist", []);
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
      if (!code) return alert("Please enter a valid gift code!");
      const used = getHistory("bapu_gift_hist", []);
      if (used.some(u => u.code === code)) return alert("You have already claimed this gift code!");
      const defaultCodes = { "BAPU50": 50, "BAPU100": 100, "VIP2027": 200 };
      const amt = defaultCodes[code];
      if (!amt) return alert("Invalid or expired gift code!");
      used.unshift({ code: code, amt: amt, time: new Date().toLocaleString() });
      saveHistory("bapu_gift_hist", used);
      alert("Congratulations! ₹" + amt + " Gift received!");
      openGiftModal();
    };
  };

  // ==================== 8. ATTENDANCE BONUS ====================
  window.openAttendanceModal = function () {
    let days = parseInt(localStorage.getItem("bapu_att_days") || "0", 10);
    let acc = parseFloat(localStorage.getItem("bapu_att_acc") || "0");
    const rewards = [5, 18, 100, 200, 400, 3000, 7000];

    openFullPage(`
      <div class="bfp-header">
        <span class="bfp-back" onclick="closeBapuFullPage()">❮</span>
        <span class="bfp-title">Attendance</span>
        <span style="width:24px;"></span>
      </div>
      <div class="bfp-banner">
        <h2>Attendance bonus</h2>
        <p>Get rewards based on consecutive login days</p>
        <div style="background:#fff; color:#b33c00; display:inline-block; padding:4px 12px; border-radius:8px; font-weight:900; font-size:12px; margin:8px 0;">
          Attended consecutively ${days} Day
        </div>
        <div style="font-size:11px;">Accumulated</div>
        <div style="font-size:22px; font-weight:900; color:#ffd700;">₹${acc.toFixed(2)}</div>
        <div class="bfp-two-grid" style="margin-top:10px; margin-bottom:0;">
          <button class="bfp-btn-gold" style="padding:8px; font-size:12px;" onclick="alert('Sign in daily consecutively for 7 days to win up to ₹7,000!')">Game Rules</button>
          <button class="bfp-btn-gold" style="padding:8px; font-size:12px;" onclick="openBonusDetailsModal()">Attendance history</button>
        </div>
      </div>
      <div class="bfp-container">
        <div class="bfp-att-grid">
          ${rewards.slice(0, 6).map((r, i) => `
            <div class="bfp-att-card ${i < days ? 'done' : ''}">
              <div style="color:#ffd700; font-weight:900; font-size:14px;">₹${r.toFixed(2)}</div>
              <div style="font-size:28px; margin:6px 0;">${i < days ? '✅' : '🪙'}</div>
              <div style="font-size:12px; color:#ccc;">${i + 1} Day</div>
            </div>`).join("")}
        </div>
        <div class="bfp-card" style="display:flex; align-items:center; justify-content:space-around;">
          <div style="font-size:48px;">🎁</div>
          <div style="text-align:center;">
            <div style="color:#ffd700; font-size:20px; font-weight:900;">— ₹7,000.00 —</div>
            <div style="font-size:13px; color:#ccc; margin-top:4px;">7 Day</div>
          </div>
        </div>
        <button class="bfp-btn-gold" onclick="window._claimAttendance()">Attendance</button>
      </div>
    `);

    window._claimAttendance = function () {
      const today = new Date().toDateString();
      if (localStorage.getItem("bapu_att_last") === today) {
        return alert("You have already checked in today! Come back tomorrow.");
      }
      const nextDay = days < 7 ? days : 0;
      const winAmt = rewards[nextDay];
      days = nextDay + 1;
      acc += winAmt;
      localStorage.setItem("bapu_att_days", String(days));
      localStorage.setItem("bapu_att_acc", String(acc));
      localStorage.setItem("bapu_att_last", today);
      alert("Day " + days + " Attendance Successful! You won ₹" + winAmt.toFixed(2));
      openAttendanceModal();
    };
  };
})();
