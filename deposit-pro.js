/* =========================================================
   BAPU CLUB - FULLSCREEN PRO DEPOSIT PAGE (deposit-pro.js)
   Exact Original Layout + Live Balance + +6% Bonus UI + History Cards
   ========================================================= */
(function () {
  if (window._bapuDepositProLoaded) return;
  window._bapuDepositProLoaded = true;

  const css = `
    #bapu-dep-pro-overlay {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      background: #140309;
      color: #ffffff;
      z-index: 99992;
      overflow-y: auto;
      display: none;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
      padding-bottom: 92px;
      box-sizing: border-box;
    }
    .bdp-header {
      position: sticky;
      top: 0;
      background: linear-gradient(180deg, #4a0720 0%, #240410 100%);
      border-bottom: 1.5px solid #ff2a6d;
      padding: 13px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 20;
    }
    .bdp-back {
      font-size: 20px;
      color: #ffffff;
      cursor: pointer;
      padding: 2px 8px;
      font-weight: bold;
    }
    .bdp-title {
      font-size: 18px;
      font-weight: 800;
      color: #ffffff;
    }
    .bdp-hist-link {
      font-size: 13px;
      color: #ffd1e0;
      cursor: pointer;
      font-weight: 600;
    }
    .bdp-wrap {
      padding: 12px;
    }
    .bdp-bal-card {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 55%, #6b0020 100%);
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 14px;
      box-shadow: 0 6px 20px rgba(255, 42, 109, 0.35);
      border: 1px solid #ff85ad;
    }
    .bdp-bal-top {
      font-size: 13px;
      color: #ffe0ea;
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
    }
    .bdp-bal-amt {
      font-size: 28px;
      font-weight: 900;
      color: #ffffff;
      margin: 8px 0 12px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .bdp-bal-dots {
      text-align: right;
      font-size: 13px;
      letter-spacing: 3px;
      color: rgba(255, 255, 255, 0.75);
      font-weight: 800;
    }

    /* Payment Methods Grid */
    .bdp-pay-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }
    .bdp-pay-item {
      position: relative;
      background: #240712;
      border: 1.5px solid #5e1430;
      border-radius: 12px;
      padding: 14px 4px 10px 4px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s;
      overflow: hidden;
    }
    .bdp-pay-item.active {
      background: linear-gradient(135deg, #ff2a6d 0%, #b80032 100%);
      border-color: #ff99ba;
      box-shadow: 0 4px 14px rgba(255, 42, 109, 0.5);
    }
    .bdp-bonus-badge {
      position: absolute;
      top: 0;
      right: 0;
      background: linear-gradient(135deg, #ff4757, #d9003b);
      color: #fff;
      font-size: 9px;
      font-weight: 900;
      padding: 2px 5px;
      border-radius: 0 10px 0 8px;
      border-left: 1px solid #ff99ba;
      border-bottom: 1px solid #ff99ba;
    }
    .bdp-pay-icon {
      font-size: 22px;
      margin-bottom: 4px;
    }
    .bdp-pay-name {
      font-size: 10.5px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.2;
    }

    /* Section Card */
    .bdp-box {
      background: #220611;
      border: 1px solid #6b1535;
      border-radius: 16px;
      padding: 14px;
      margin-bottom: 14px;
    }
    .bdp-box-title {
      font-size: 15px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Select Channel */
    .bdp-chan-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .bdp-chan-card {
      background: #17040b;
      border: 1.5px solid #5e1430;
      border-radius: 12px;
      padding: 12px;
      cursor: pointer;
    }
    .bdp-chan-card.active {
      background: linear-gradient(135deg, #ff2a6d 0%, #a8002e 100%);
      border-color: #ff99ba;
      box-shadow: 0 4px 12px rgba(255, 42, 109, 0.4);
    }
    .bdp-chan-name {
      font-size: 14px;
      font-weight: 800;
      color: #fff;
    }
    .bdp-chan-sub {
      font-size: 11px;
      color: #ffd6e5;
      margin-top: 4px;
    }

    /* Amount Grid */
    .bdp-amt-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 9px;
      margin-bottom: 12px;
    }
    .bdp-amt-btn {
      background: #17040b;
      border: 1px solid #6b1535;
      border-radius: 10px;
      padding: 11px 6px;
      text-align: center;
      font-size: 15px;
      font-weight: 800;
      color: #ffd1e0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    .bdp-amt-btn.active {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 100%);
      border-color: #ffb3cc;
      color: #ffffff;
      box-shadow: 0 0 12px rgba(255, 42, 109, 0.5);
    }
    .bdp-input-wrap {
      display: flex;
      align-items: center;
      background: #120208;
      border: 1.5px solid #7a183b;
      border-radius: 26px;
      padding: 10px 14px;
      gap: 10px;
    }
    .bdp-input-wrap input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #ffffff;
      font-size: 15px;
      font-weight: 800;
    }
    .bdp-clear-btn {
      color: #ff85ad;
      font-size: 16px;
      cursor: pointer;
      font-weight: bold;
    }

    /* Instructions */
    .bdp-inst-list {
      background: #18040c;
      border: 1px solid #4d1026;
      border-radius: 12px;
      padding: 12px 14px;
      font-size: 12px;
      color: #e6c3d0;
      line-height: 1.55;
    }
    .bdp-inst-item {
      margin-bottom: 8px;
      display: flex;
      gap: 8px;
    }
    .bdp-inst-item:last-child {
      margin-bottom: 0;
    }

    /* Square Deposit History Cards */
    .bdp-hist-card {
      background: #220611;
      border: 1px solid #6b1535;
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }
    .bdp-hc-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 10px;
      margin-bottom: 10px;
      border-bottom: 1px solid rgba(255, 133, 173, 0.18);
    }
    .bdp-hc-badge {
      background: #00b894;
      color: #ffffff;
      font-size: 12px;
      font-weight: 800;
      padding: 4px 14px;
      border-radius: 6px;
    }
    .bdp-hc-status {
      font-size: 13px;
      font-weight: 800;
    }
    .bdp-hc-status.complete { color: #00e676; }
    .bdp-hc-status.pending { color: #ffd700; }
    .bdp-hc-status.failed { color: #ff5252; }
    .bdp-hc-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12.5px;
      margin-bottom: 8px;
      color: #d4aebc;
    }
    .bdp-hc-row:last-child {
      margin-bottom: 0;
    }
    .bdp-hc-val {
      color: #ffffff;
      font-weight: 700;
    }
    .bdp-hc-val.amt {
      color: #ff9f43;
      font-weight: 900;
      font-size: 14px;
    }
    .bdp-all-hist-btn {
      width: 100%;
      padding: 12px;
      border-radius: 26px;
      border: 1px solid #ff99ba;
      background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%);
      color: #ffffff;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      margin-top: 4px;
    }

    /* Sticky Bottom Bar */
    .bdp-sticky-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      background: #1d040e;
      border-top: 1.5px solid #ff2a6d;
      padding: 10px 14px;
      display: none;
      align-items: center;
      justify-content: space-between;
      z-index: 99993;
      box-shadow: 0 -4px 18px rgba(255, 42, 109, 0.3);
    }
    .bdp-sticky-btn {
      background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%);
      color: #ffffff;
      border: 1px solid #ff99ba;
      border-radius: 10px;
      padding: 12px 22px;
      font-size: 14px;
      font-weight: 900;
      cursor: pointer;
      min-width: 150px;
      box-shadow: 0 4px 14px rgba(255, 42, 109, 0.45);
    }
  `;
  const st = document.createElement("style");
  st.innerHTML = css;
  document.head.appendChild(st);

  const overlay = document.createElement("div");
  overlay.id = "bapu-dep-pro-overlay";
  document.body.appendChild(overlay);

  const stickyBar = document.createElement("div");
  stickyBar.id = "bapu-dep-pro-sticky";
  stickyBar.className = "bdp-sticky-bar";
  document.body.appendChild(stickyBar);

  let selectedMethod = "Phonepe_QR";
  let selectedAmt = 100;
  let showAllHistory = false;
  let depositsRefAttached = false;

  const payMethods = [
    { id: "UPI-QR", label: "UPI-QR", icon: "📱", bonus: "+6%", ch1: "Phonepe_QR", ch2: "GPay_QR" },
    { id: "Innate UPI-QR", label: "Innate UPI-QR", icon: "🔳", bonus: "+6%", ch1: "Innate_QR1", ch2: "Innate_QR2" },
    { id: "PAYTM", label: "PAYTM", icon: "💙", bonus: "+6%", ch1: "Paytm_QR", ch2: "Paytm_Fast" },
    { id: "Expert UPI-QR", label: "Expert UPI-QR", icon: "⚡", bonus: "+6%", ch1: "Expert_QR", ch2: "Expert_VIP" },
    { id: "ARPay", label: "ARPay", icon: "🅰️", bonus: "+6%", ch1: "ARPay_Direct", ch2: "ARPay_Fast" },
    { id: "USDT TRC20", label: "USDT TRC20", icon: "₮", bonus: "+2%", ch1: "USDT_TRC20", ch2: "USDT_Fast" }
  ];
  let activePayIdx = 0;

  function normalizePhone(v) {
    return String(v || "").replace(/[^0-9]/g, "").slice(-10);
  }

  function getUserIdentifiers() {
    const ids = new Set();
    try {
      if (window.currentUser) {
        if (window.currentUser.phone) ids.add(normalizePhone(window.currentUser.phone));
        if (window.currentUser.uid) ids.add(String(window.currentUser.uid));
      }
      ["bapu_logged_phone", "loggedInUser", "bapu_uid"].forEach(function (k) {
        const val = localStorage.getItem(k);
        if (val) {
          ids.add(String(val));
          const p = normalizePhone(val);
          if (p) ids.add(p);
        }
      });
    } catch (e) {}
    return ids;
  }

  function getLiveBalanceText() {
    const el = document.getElementById("top-bal-text") || document.getElementById("dep-card-bal");
    return el ? el.innerText.replace("🔄", "").trim() : "₹ 0.00";
  }

  function syncDepositMeta() {
    const curPay = payMethods[activePayIdx] || payMethods[0];
    window._bapuSelectedDepositMeta = {
      payMethod: curPay.id,
      channel: selectedMethod,
      amount: Number(selectedAmt || 0),
      bonus: curPay.bonus
    };
  }

  function updateStickyButton() {
    const btn = document.getElementById("bdp-submit-btn");
    const mEl = document.getElementById("bdp-method-label");
    if (mEl) mEl.innerText = selectedMethod;
    if (btn) {
      btn.innerText = selectedAmt > 0 ? ("Deposit ₹" + Number(selectedAmt).toFixed(2)) : "Deposit";
    }
    syncDepositMeta();
  }

  function parseDepositsSnapshot(snapVal) {
    const all = snapVal || {};
    const ids = getUserIdentifiers();
    const list = [];
    Object.keys(all).forEach(function (k) {
      const d = all[k] || {};
      const recPhone = normalizePhone(d.phone || d.user || d.mobile);
      const recUid = String(d.uid || d.userId || "");
      const matchesUser =
        ids.size === 0 ||
        (recPhone && ids.has(recPhone)) ||
        (recUid && ids.has(recUid)) ||
        ids.has(String(d.phone || "")) ||
        ids.has(String(d.user || ""));

      if (matchesUser) {
        list.push({
          id: k,
          amount: Number(d.amount || d.amt || 0),
          type: d.channel || d.method || "Phonepe_QR",
          time: d.time || d.date || d.createdAt || new Date().toLocaleString(),
          orderNo: d.utr ? ("RC" + String(d.utr).replace(/[^0-9A-Za-z]/g, "")) : ("RC" + k.replace(/[^0-9A-Za-z]/g, "").slice(-14)),
          status: d.status || "Pending",
          ts: Number(d.timestamp || d.ts || 0)
        });
      }
    });
    list.sort(function (a, b) {
      return (b.ts || 0) - (a.ts || 0);
    });
    if (!list.some(function (x) { return x.ts; })) {
      list.reverse();
    }
    return list;
  }

  function fetchDepositHistory(callback) {
    if (typeof firebase === "undefined" || !firebase.database) return callback([]);
    const ref = firebase.database().ref("deposits");
    ref.once("value").then(function (snap) {
      callback(parseDepositsSnapshot(snap.val()));
    }).catch(function () {
      callback([]);
    });

    if (!depositsRefAttached) {
      depositsRefAttached = true;
      ref.on("value", function (snap) {
        if (overlay.style.display === "block") {
          renderHistoryCards(parseDepositsSnapshot(snap.val()));
        }
      });
    }
  }

  function escapeAttr(str) {
    return String(str || "").replace(/['"\\]/g, "");
  }

  function renderHistoryCards(list) {
    const container = document.getElementById("bdp-history-list");
    if (!container) return;
    if (!list.length) {
      container.innerHTML = `<div style="text-align:center; color:#b88a9b; padding:20px 0; font-size:12px;">No deposit history yet.</div>`;
      return;
    }
    const items = showAllHistory ? list : list.slice(0, 4);
    container.innerHTML = items.map(function (item) {
      const stLow = String(item.status).toLowerCase();
      const stCls = stLow.includes("approv") || stLow.includes("comp") || stLow.includes("succ")
        ? "complete" : (stLow.includes("fail") || stLow.includes("rej") ? "failed" : "pending");
      const stTxt = stCls === "complete" ? "Complete ❯" : (stCls === "failed" ? "Failed" : "Pending");
      const safeOrder = escapeAttr(item.orderNo);
      return `
        <div class="bdp-hist-card">
          <div class="bdp-hc-top">
            <span class="bdp-hc-badge">Deposit</span>
            <span class="bdp-hc-status ${stCls}">${stTxt}</span>
          </div>
          <div class="bdp-hc-row"><span>Balance</span><span class="bdp-hc-val amt">₹${item.amount.toFixed(2)}</span></div>
          <div class="bdp-hc-row"><span>Type</span><span class="bdp-hc-val">${escapeAttr(item.type)}</span></div>
          <div class="bdp-hc-row"><span>Time</span><span class="bdp-hc-val">${escapeAttr(item.time)}</span></div>
          <div class="bdp-hc-row">
            <span>Order number</span>
            <span class="bdp-hc-val" style="cursor:pointer;" onclick="window._bdpCopyOrder('${safeOrder}')">${safeOrder} 📋</span>
          </div>
          ${stCls === "failed" ? `<button class="bdp-all-hist-btn" style="margin-top:10px; padding:9px;" onclick="window._bdpProceedGateway()">Submit Utr</button>` : ""}
        </div>
      `;
    }).join("") + (list.length > 4 && !showAllHistory ? `<button class="bdp-all-hist-btn" onclick="window._bdpToggleAllHist()">All history</button>` : "");
  }

  function renderDepositPro() {
    const curPay = payMethods[activePayIdx];
    const presets = [
      { v: 100, t: "100" }, { v: 300, t: "300" }, { v: 500, t: "500" },
      { v: 1000, t: "1K" }, { v: 2000, t: "2K" }, { v: 3000, t: "3K" },
      { v: 5000, t: "5K" }, { v: 10000, t: "10K" }
    ];

    overlay.innerHTML = `
      <div class="bdp-header">
        <span class="bdp-back" onclick="window.closeDepositPro()">❮</span>
        <span class="bdp-title">Deposit</span>
        <span class="bdp-hist-link" onclick="document.getElementById('bdp-hist-sec').scrollIntoView({behavior:'smooth'})">Deposit history</span>
      </div>

      <div class="bdp-wrap">
        <div class="bdp-bal-card">
          <div class="bdp-bal-top">👛 Balance</div>
          <div class="bdp-bal-amt">
            <span id="bdp-bal-val">${getLiveBalanceText()}</span>
            <span style="font-size:18px; cursor:pointer;" onclick="if(typeof updateAllBalanceDisplays==='function') updateAllBalanceDisplays(); var tb=document.getElementById('top-bal-text'); if(tb) document.getElementById('bdp-bal-val').innerText=tb.innerText;">🔄</span>
          </div>
          <div class="bdp-bal-dots">**** &nbsp; ****</div>
        </div>

        <div class="bdp-pay-grid">
          ${payMethods.map((p, i) => `
            <div class="bdp-pay-item ${i === activePayIdx ? 'active' : ''}" onclick="window._bdpSelectPay(${i})">
              <span class="bdp-bonus-badge">🎁 ${p.bonus}</span>
              <div class="bdp-pay-icon">${p.icon}</div>
              <div class="bdp-pay-name">${p.label}</div>
            </div>
          `).join("")}
        </div>

        <div class="bdp-box">
          <div class="bdp-box-title">💳 Select channel</div>
          <div class="bdp-chan-grid">
            <div class="bdp-chan-card ${selectedMethod === curPay.ch1 ? 'active' : ''}" onclick="window._bdpSelectChannel('${curPay.ch1}')">
              <div class="bdp-chan-name">${curPay.ch1}</div>
              <div class="bdp-chan-sub">Balance: 100 - 50K</div>
              <div class="bdp-chan-sub" style="color:#ffd700; font-weight:800;">${curPay.bonus.replace('+','')} bonus</div>
            </div>
            <div class="bdp-chan-card ${selectedMethod === curPay.ch2 ? 'active' : ''}" onclick="window._bdpSelectChannel('${curPay.ch2}')">
              <div class="bdp-chan-name">${curPay.ch2}</div>
              <div class="bdp-chan-sub">Balance: 100 - 10K</div>
              <div class="bdp-chan-sub" style="color:#ffd700; font-weight:800;">${curPay.bonus.replace('+','')} bonus</div>
            </div>
          </div>
        </div>

        <div class="bdp-box">
          <div class="bdp-box-title">💰 Deposit amount</div>
          <div class="bdp-amt-grid">
            ${presets.map(p => `
              <div class="bdp-amt-btn ${Number(selectedAmt) === p.v ? 'active' : ''}" onclick="window._bdpPickAmt(${p.v})">
                <span style="opacity:0.75;">₹</span> ${p.t}
              </div>
            `).join("")}
          </div>
          <div class="bdp-input-wrap">
            <span style="color:#ff85ad; font-weight:900; font-size:16px;">₹</span>
            <input type="number" id="bdp-amt-input" value="${selectedAmt || ''}" placeholder="₹100.00 - ₹50,000.00" oninput="window._bdpTypeAmt(this.value)">
            <span class="bdp-clear-btn" onclick="window._bdpTypeAmt('')">⊗</span>
          </div>
        </div>

        <div class="bdp-box">
          <div class="bdp-box-title">📘 Recharge instructions</div>
          <div class="bdp-inst-list">
            <div class="bdp-inst-item"><span>◆</span><span>If the transfer time is up, please fill out the deposit form again.</span></div>
            <div class="bdp-inst-item"><span>◆</span><span>The transfer amount must match the order you created, otherwise the money cannot be credited successfully.</span></div>
            <div class="bdp-inst-item"><span>◆</span><span>If you transfer the wrong amount, our company will not be responsible for the lost amount!</span></div>
            <div class="bdp-inst-item"><span>◆</span><span>Note: do not cancel the deposit order after the money has been transferred.</span></div>
          </div>
        </div>

        <div id="bdp-hist-sec" class="bdp-box-title" style="margin-top:6px;">📋 Deposit history</div>
        <div id="bdp-history-list">
          <div style="text-align:center; color:#b88a9b; padding:16px 0; font-size:12px;">Loading history...</div>
        </div>
      </div>
    `;

    stickyBar.innerHTML = `
      <div>
        <div style="font-size:11px; color:#d4aebc;">Recharge Method:</div>
        <div id="bdp-method-label" style="font-size:14px; font-weight:900; color:#ffffff;">${selectedMethod}</div>
      </div>
      <button id="bdp-submit-btn" class="bdp-sticky-btn" onclick="window._bdpProceedGateway()">
        Deposit ₹${Number(selectedAmt || 0).toFixed(2)}
      </button>
    `;

    syncDepositMeta();
    fetchDepositHistory(renderHistoryCards);
  }

  window._bdpCopyOrder = function (orderNo) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(orderNo).catch(function () {});
    }
    alert("Order Copied: " + orderNo);
  };

  window._bdpSelectPay = function (idx) {
    activePayIdx = idx;
    selectedMethod = payMethods[idx].ch1;
    renderDepositPro();
  };

  window._bdpSelectChannel = function (ch) {
    selectedMethod = ch;
    renderDepositPro();
  };

  window._bdpPickAmt = function (val) {
    selectedAmt = val;
    const origInp = document.getElementById("dep-custom-amount");
    if (origInp) origInp.value = val;
    renderDepositPro();
  };

  window._bdpTypeAmt = function (val) {
    selectedAmt = Number(val) || 0;
    const inp = document.getElementById("bdp-amt-input");
    if (inp && val === "") inp.value = "";
    const origInp = document.getElementById("dep-custom-amount");
    if (origInp) origInp.value = selectedAmt;
    updateStickyButton();
  };

  window._bdpToggleAllHist = function () {
    showAllHistory = true;
    fetchDepositHistory(renderHistoryCards);
  };

  window._bdpProceedGateway = function () {
    if (!selectedAmt || selectedAmt < 100) {
      return alert("कृपया कम से कम ₹100 का डिपॉज़िट अमाउंट चुनें!");
    }
    const origInp = document.getElementById("dep-custom-amount");
    if (origInp) origInp.value = selectedAmt;
    syncDepositMeta();
    window.closeDepositPro();
    if (typeof window.openArUpiPayGateway === "function") {
      window.openArUpiPayGateway();
    }
  };

  window.closeDepositPro = function () {
    overlay.style.display = "none";
    stickyBar.style.display = "none";
  };

  function hookDeposit() {
    window.openDepositPage = function () {
      showAllHistory = false;
      overlay.style.display = "block";
      stickyBar.style.display = "flex";
      overlay.scrollTop = 0;
      renderDepositPro();
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hookDeposit);
  } else {
    hookDeposit();
  }
})();
