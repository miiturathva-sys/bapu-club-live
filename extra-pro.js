/* =========================================================
   BAPU CLUB - EXTRA PRO (extra-pro.js) - V5 FINAL FIX
   1. Global Bapu Club Branded Popup
   2. Permanent Locked & Pre-filled Invite Code (BAPU2027)
   3. Single-User Gift Code System
   4. Fullscreen Original Withdraw System + Smart Password Check
   5. WinGo V5: Scroll Unlocked + Sound ONLY Inside WinGo
      + 100% Old Beep Mute + Full 00 Deep Sound + Box Countdown
   ========================================================= */
(function () {
  // ==================== 0. GLOBAL BAPU CLUB ALERT POPUP ====================
  const popupCss = `
    #bapu-custom-alert-bg {
      position: fixed; inset: 0; background: rgba(0,0,0,0.8);
      z-index: 9999999; display: none; align-items: center; justify-content: center; padding: 20px;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
    .bca-card {
      width: 100%; max-width: 310px; background: linear-gradient(180deg, #2b0614 0%, #16030a 100%);
      border: 1.5px solid #ff2a6d; border-radius: 18px; padding: 18px 16px;
      text-align: center; color: #fff; box-shadow: 0 0 24px rgba(255,42,109,0.5);
    }
    .bca-logo {
      font-size: 16px; font-weight: 900; color: #ffd700; letter-spacing: 0.5px;
      margin-bottom: 10px; display: flex; align-items: center; justify-content: center; gap: 6px;
    }
    .bca-msg { font-size: 13.5px; color: #ffe6ef; line-height: 1.5; margin-bottom: 16px; word-break: break-word; }
    .bca-ok {
      width: 100%; padding: 10px; border-radius: 22px; border: 1px solid #ff99ba;
      background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%);
      color: #fff; font-size: 14px; font-weight: 900; cursor: pointer;
    }
  `;
  const pSt = document.createElement("style");
  pSt.innerHTML = popupCss;
  document.head.appendChild(pSt);

  const alertBg = document.createElement("div");
  alertBg.id = "bapu-custom-alert-bg";
  alertBg.innerHTML = `
    <div class="bca-card">
      <div class="bca-logo">👑 BAPU CLUB</div>
      <div id="bca-msg-txt" class="bca-msg"></div>
      <button class="bca-ok" onclick="document.getElementById('bapu-custom-alert-bg').style.display='none'">OK</button>
    </div>
  `;
  document.body.appendChild(alertBg);

  function bapuAlert(msg) {
    const el = document.getElementById("bca-msg-txt");
    if (el) el.innerText = String(msg === undefined || msg === null ? "" : msg);
    alertBg.style.display = "flex";
  }

  window.alert = bapuAlert;

  // ==================== 0.5 PERMANENT LOCKED INVITE CODE ====================
  function lockInviteCodeField() {
    const DEFAULT_INVITE = "BAPU2027";
    let urlCode = "";
    try {
      const params = new URLSearchParams(window.location.search);
      urlCode = (params.get("ref") || params.get("invite") || params.get("code") || params.get("r") || "").trim();
      if (urlCode) localStorage.setItem("bapu_locked_ref", urlCode);
      else urlCode = localStorage.getItem("bapu_locked_ref") || "";
    } catch (e) {}

    const finalCode = urlCode || DEFAULT_INVITE;
    const inputs = document.querySelectorAll(
      '#reg-invite, #reg-invite-code, #invite-code, #inviteCode, input[name*="invite" i], input[placeholder*="invite" i], input[placeholder*="referral" i]'
    );

    inputs.forEach(function (inp) {
      if (!inp) return;
      if (!inp.value || inp.value.trim() === "") {
        inp.value = finalCode;
      }
      inp.readOnly = true;
      inp.setAttribute("readonly", "readonly");
      inp.style.pointerEvents = "none";
      inp.style.userSelect = "none";
      inp.style.opacity = "0.88";
      inp.tabIndex = -1;
    });
  }
  setInterval(lockInviteCodeField, 700);

  // ==================== 1. SINGLE-USER GIFT CODE SYSTEM ====================
  function patchGiftRedeem() {
    if (typeof window.openGiftModal !== "function" || window._bapuGiftPatched) return;
    window._bapuGiftPatched = true;
    const origOpenGift = window.openGiftModal;
    window.openGiftModal = function () {
      origOpenGift();
      setTimeout(function () {
        window._redeemBapuGift = function () {
          const inp = document.getElementById("bfp-gift-code-inp");
          const rawCode = (inp && inp.value ? inp.value : "").trim();
          const code = rawCode.toUpperCase();
          if (!code) return bapuAlert("कृपया सही Gift Code डालें!");
          if (typeof firebase === "undefined" || !firebase.database) return bapuAlert("सिस्टम लोड हो रहा है...");

          getLoggedUser(function (db, foundKey, u, root) {
            let amt = 0;
            const defaultCodes = { "BAPU50": 50, "BAPU100": 100, "VIP2027": 200 };
            if (defaultCodes[code]) amt = defaultCodes[code];
            const pools = [root.giftCodes, root.gift_codes, root.giftcodes, root.redemptionCodes, root.admin && root.admin.giftCodes, root.settings && root.settings.giftCodes];
            pools.forEach(function (pool) {
              if (!pool || amt > 0) return;
              Object.keys(pool).forEach(function (k) {
                const item = pool[k];
                if (!item) return;
                const kUp = String(k).trim().toUpperCase();
                const cUp = item && item.code ? String(item.code).trim().toUpperCase() : "";
                if (kUp === code || cUp === code) {
                  if (typeof item === "number") amt = item;
                  else if (typeof item === "object" && item.active !== false && item.status !== "inactive" && item.used !== true) {
                    amt = Number(item.amount || item.amt || item.value || item.reward || 0);
                  }
                }
              });
            });
            if (!amt || amt <= 0) return bapuAlert("यह Gift Code गलत या एक्सपायर हो चुका है!");

            db.ref("claimedGiftCodesGlobal/" + code).transaction(function (cur) {
              if (cur !== null) return;
              return { claimedBy: foundKey, amount: amt, time: Date.now() };
            }, function (err, committed) {
              if (err) return bapuAlert("नेटवर्क एरर, दोबारा कोशिश करें।");
              if (!committed) return bapuAlert("यह Gift Code पहले ही कोई और क्लेम कर चुका है!");
              const newBal = Number(u.balance || 0) + Number(amt);
              const upd = { balance: newBal };
              upd["giftClaims/" + code] = true;
              db.ref("users/" + foundKey).update(upd).then(function () {
                if (window.currentUser) window.currentUser.balance = newBal;
                if (typeof window.updateAllBalanceDisplays === "function") window.updateAllBalanceDisplays();
                try {
                  const used = JSON.parse(localStorage.getItem("bapu_gift_hist") || "[]");
                  used.unshift({ code: code, amt: amt, time: new Date().toLocaleString() });
                  localStorage.setItem("bapu_gift_hist", JSON.stringify(used));
                } catch (e) {}
                bapuAlert("🎉 बधाई हो! आप सबसे पहले थे—₹" + amt + " Gift आपके वॉलेट में जुड़ गए हैं!");
                window.openGiftModal();
              });
            });
          });
        };
      }, 150);
    };
  }

  // ==================== HELPER: GET CURRENT FIREBASE USER ====================
  function getLoggedUser(cb) {
    if (typeof firebase === "undefined" || !firebase.database) {
      return bapuAlert("सिस्टम लोड हो रहा है, कृपया 2 सेकंड बाद कोशिश करें।");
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
    db.ref().once("value").then(function (snap) {
      const root = snap.val() || {};
      const all = root.users || {};
      let foundKey = null, foundUser = null;
      Object.keys(all).forEach(function (k) {
        const u = all[k] || {};
        if ((phone && (k === phone || u.phone === phone)) || (myUid && String(u.uid) === String(myUid))) {
          foundKey = k; foundUser = u;
        }
      });
      if (!foundKey || !foundUser) return bapuAlert("कृपया पहले लॉगिन करें।");
      cb(db, foundKey, foundUser, root);
    }).catch(function () {
      bapuAlert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
    });
  }

  // ==================== 2. FULLSCREEN ORIGINAL WITHDRAW SYSTEM ====================
  const INDIAN_BANKS = [
    "State Bank of India (SBI)", "HDFC Bank", "ICICI Bank", "Axis Bank", "Bank of Baroda",
    "Punjab National Bank (PNB)", "Kotak Mahindra Bank", "Canara Bank", "Union Bank of India",
    "Bank of India", "IndusInd Bank", "Indian Bank", "Central Bank of India", "IDBI Bank",
    "Yes Bank", "Federal Bank", "UCO Bank", "Indian Overseas Bank", "Bank of Maharashtra",
    "Punjab & Sind Bank", "IDFC FIRST Bank", "Bandhan Bank", "RBL Bank", "South Indian Bank",
    "Karnataka Bank", "Karur Vysya Bank", "City Union Bank", "AU Small Finance Bank",
    "Equitas Small Finance Bank", "Ujjivan Small Finance Bank", "Jana Small Finance Bank",
    "Paytm Payments Bank", "Airtel Payments Bank", "Jio Payments Bank", "India Post Payments Bank",
    "Fino Payments Bank", "Standard Chartered Bank", "Citibank", "HSBC Bank", "DBS Bank",
    "Saraswat Co-operative Bank", "Cosmos Co-operative Bank", "Kalupur Commercial Co-op Bank",
    "Gujarat State Co-operative Bank", "Baroda Gujarat Gramin Bank", "Saurashtra Gramin Bank"
  ];

  const wCss = `
    #bapu-wd-overlay, #bapu-wd-subscreen, #bapu-wd-allhist {
      position: fixed; inset: 0; width: 100%; height: 100%;
      background: #140309; color: #fff; z-index: 99993;
      overflow-y: auto; display: none; font-family: 'Segoe UI', Roboto, Arial, sans-serif;
      padding-bottom: 40px; box-sizing: border-box;
    }
    #bapu-wd-subscreen, #bapu-wd-allhist { z-index: 99995; }
    .bwd-header {
      position: sticky; top: 0; background: linear-gradient(180deg, #4a0720 0%, #240410 100%);
      border-bottom: 1.5px solid #ff2a6d; padding: 13px 14px;
      display: flex; align-items: center; justify-content: space-between; z-index: 20;
    }
    .bwd-back { font-size: 20px; color: #fff; cursor: pointer; padding: 2px 8px; font-weight: bold; }
    .bwd-title { font-size: 17px; font-weight: 800; color: #fff; }
    .bwd-hlink { font-size: 12.5px; color: #ffd1e0; cursor: pointer; font-weight: 600; }
    .bwd-wrap { padding: 12px; }
    .bwd-bal-card {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 55%, #6b0020 100%);
      border-radius: 16px; padding: 16px; margin-bottom: 12px;
      border: 1px solid #ff85ad; box-shadow: 0 6px 20px rgba(255, 42, 109, 0.35);
    }
    .bwd-arpay {
      background: #240712; border: 1px solid #6b1535; border-radius: 12px;
      padding: 12px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 12px;
    }
    .bwd-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
    .bwd-tab {
      background: #240712; border: 1.5px solid #5e1430; border-radius: 12px;
      padding: 14px 6px; text-align: center; cursor: pointer; transition: 0.2s;
    }
    .bwd-tab.active {
      background: linear-gradient(135deg, #ff2a6d 0%, #b80032 100%);
      border-color: #ff99ba; box-shadow: 0 4px 14px rgba(255, 42, 109, 0.45);
    }
    .bwd-saved-card {
      background: #220611; border: 1px solid #7a183b; border-radius: 14px;
      padding: 14px; margin-bottom: 12px; display: flex; align-items: center;
      justify-content: space-between; cursor: pointer;
    }
    .bwd-box {
      background: #220611; border: 1px solid #6b1535; border-radius: 16px;
      padding: 14px; margin-bottom: 14px;
    }
    .bwd-amt-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
    .bwd-amt-btn {
      background: #17040b; border: 1px solid #6b1535; border-radius: 8px;
      padding: 10px 4px; text-align: center; font-size: 13.5px; font-weight: 800;
      color: #ffd1e0; cursor: pointer;
    }
    .bwd-amt-btn.active {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 100%);
      border-color: #ffb3cc; color: #fff;
    }
    .bwd-input-bar {
      display: flex; align-items: center; background: #120208;
      border: 1.5px solid #7a183b; border-radius: 26px; padding: 10px 14px; gap: 10px;
    }
    .bwd-input-bar input {
      flex: 1; background: transparent; border: none; outline: none;
      color: #fff; font-size: 15px; font-weight: 800;
    }
    .bwd-all-pill {
      border: 1px solid #ff85ad; color: #ff85ad; padding: 3px 16px;
      border-radius: 14px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .bwd-main-btn {
      width: 100%; padding: 13px; border-radius: 26px; border: none;
      font-size: 15px; font-weight: 900; cursor: pointer; margin-top: 12px;
      background: #4a353d; color: #bfa6af; transition: 0.2s;
    }
    .bwd-main-btn.ready {
      background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%);
      color: #fff; border: 1px solid #ff99ba; box-shadow: 0 4px 16px rgba(255, 42, 109, 0.5);
    }
    .bwd-rules {
      background: #18040c; border: 1px solid #4d1026; border-radius: 12px;
      padding: 12px; font-size: 12px; color: #e6c3d0; line-height: 1.6; margin-top: 14px;
    }
    .bwd-hcard {
      background: #220611; border: 1px solid #6b1535; border-radius: 14px;
      padding: 14px; margin-bottom: 12px;
    }
    .bwd-hc-top {
      display: flex; justify-content: space-between; align-items: center;
      padding-bottom: 10px; margin-bottom: 10px; border-bottom: 1px solid rgba(255,133,173,0.18);
    }
    .bwd-hc-badge {
      background: linear-gradient(90deg, #ff4757, #d9003b); color: #fff;
      font-size: 12px; font-weight: 800; padding: 4px 14px; border-radius: 6px;
    }
    .bwd-hc-row {
      display: flex; justify-content: space-between; font-size: 12.5px;
      margin-bottom: 7px; color: #d4aebc;
    }
    .bwd-field-lbl { font-size: 13px; font-weight: 700; color: #ffd1e0; margin: 12px 0 6px 0; display: flex; align-items: center; gap: 6px; }
    .bwd-field-inp {
      width: 100%; background: #220611; border: 1.5px solid #6b1535; border-radius: 10px;
      padding: 12px; color: #fff; font-size: 14px; box-sizing: border-box; outline: none;
    }
    .bwd-bank-picker-btn {
      width: 100%; background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%);
      border: 1px solid #ff99ba; border-radius: 10px; padding: 13px 14px;
      color: #fff; font-size: 14px; font-weight: 800; display: flex;
      justify-content: space-between; align-items: center; cursor: pointer; box-sizing: border-box;
    }
    .bwd-modal-bg {
      position: fixed; inset: 0; background: rgba(0,0,0,0.78); z-index: 99998;
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .bwd-modal-card {
      width: 100%; max-width: 360px; background: #220611; border: 1.5px solid #ff2a6d;
      border-radius: 16px; padding: 16px; color: #fff; max-height: 80vh; display: flex; flex-direction: column;
    }
    .bwd-bank-list { overflow-y: auto; margin-top: 10px; max-height: 55vh; }
    .bwd-bank-item {
      padding: 11px 10px; border-bottom: 1px solid rgba(255,133,173,0.18);
      font-size: 13.5px; cursor: pointer; color: #ffe6ef;
    }
    .bwd-pass-wrap {
      display: flex; align-items: center; background: #140309;
      border: 1.5px solid #6b1535; border-radius: 10px; padding-right: 10px;
    }
    .bwd-pass-wrap input {
      flex: 1; background: transparent; border: none; padding: 12px; color: #fff; font-size: 14px; outline: none;
    }
  `;
  const st = document.createElement("style");
  st.innerHTML = wCss;
  document.head.appendChild(st);

  const wdOverlay = document.createElement("div"); wdOverlay.id = "bapu-wd-overlay"; document.body.appendChild(wdOverlay);
  const wdSub = document.createElement("div"); wdSub.id = "bapu-wd-subscreen"; document.body.appendChild(wdSub);
  const wdAllHist = document.createElement("div"); wdAllHist.id = "bapu-wd-allhist"; document.body.appendChild(wdAllHist);
  const wdModal = document.createElement("div"); wdModal.id = "bapu-wd-modal"; wdModal.className = "bwd-modal-bg"; document.body.appendChild(wdModal);

  let activeTab = "UPI";
  let wdAmount = 0;
  let cachedUser = null;
  let cachedKey = null;
  let cachedWithdrawals = [];

  function maskAcc(acc) {
    const s = String(acc || "");
    if (s.length <= 8) return s;
    return s.slice(0, 6) + "****" + s.slice(-3);
  }

  function renderHistoryItems(list) {
    if (!list.length) return `<div style="text-align:center; color:#b88a9b; padding:24px 0; font-size:12px;">No withdrawal history yet.</div>`;
    return list.map(function (w) {
      const stLow = String(w.status || "Pending").toLowerCase();
      const stColor = stLow.includes("comp") || stLow.includes("approv") || stLow.includes("paid") ? "#00e676" : (stLow.includes("rej") || stLow.includes("fail") ? "#ff5252" : "#ffd700");
      const stLabel = stColor === "#00e676" ? "Completed" : (stColor === "#ff5252" ? "Failed" : "Pending");
      return `
        <div class="bwd-hcard">
          <div class="bwd-hc-top">
            <span class="bwd-hc-badge">Withdraw</span>
            <span style="color:${stColor}; font-weight:800; font-size:13px;">${stLabel}</span>
          </div>
          <div class="bwd-hc-row"><span>Balance</span><span style="color:#ff9f43; font-weight:900; font-size:14px;">₹${Number(w.amount || 0).toFixed(2)}</span></div>
          <div class="bwd-hc-row"><span>Type</span><span style="color:#fff; font-weight:700;">${w.method || "UPI"}</span></div>
          <div class="bwd-hc-row"><span>Time</span><span style="color:#fff; font-weight:700;">${w.time || ""}</span></div>
          <div class="bwd-hc-row">
            <span>Order number</span>
            <span style="color:#fff; font-weight:700; cursor:pointer;" onclick="navigator.clipboard && navigator.clipboard.writeText('${w.orderNo}'); alert('Order Copied: ${w.orderNo}')">${w.orderNo} 📋</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderWithdrawMain() {
    const u = cachedUser || {};
    const bal = Number(u.balance || 0);
    const bank = u.bankDetails || null;
    const upi = u.upiDetails || null;
    const usdt = u.usdtDetails || null;

    let savedHtml = "";
    if (activeTab === "UPI") {
      savedHtml = upi
        ? `<div><div style="font-size:13px; font-weight:900; color:#fff;"><span style="color:#ff85ad;">UPI</span> &nbsp; ${upi.name}</div><div style="font-size:13px; color:#ffd1e0; margin-top:4px;">${upi.upiId}</div></div><span style="font-size:18px; color:#ff85ad;">❯</span>`
        : `<div style="font-size:14px; font-weight:800; color:#ffd1e0;">➕ Add UPI Account</div><span style="font-size:18px; color:#ff85ad;">❯</span>`;
    } else if (activeTab === "BANK CARD") {
      savedHtml = bank
        ? `<div style="display:flex; align-items:center; gap:12px;"><div style="font-size:13px; font-weight:800; color:#ffd1e0; max-width:110px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">🏦 ${bank.bankName}</div><div style="border-left:1px solid #6b1535; padding-left:12px; font-size:14px; font-weight:800; color:#fff;">${maskAcc(bank.accountNumber)}</div></div><span style="font-size:18px; color:#ff85ad;">❯</span>`
        : `<div style="font-size:14px; font-weight:800; color:#ffd1e0;">➕ Add a bank account number</div><span style="font-size:18px; color:#ff85ad;">❯</span>`;
    } else {
      savedHtml = usdt
        ? `<div><div style="font-size:13px; font-weight:900; color:#00e676;">₮ USDT (TRC20)</div><div style="font-size:12px; color:#ffd1e0; margin-top:4px;">${maskAcc(usdt.address)}</div></div><span style="font-size:18px; color:#ff85ad;">❯</span>`
        : `<div style="font-size:14px; font-weight:800; color:#ffd1e0;">➕ Add USDT TRC20 Address</div><span style="font-size:18px; color:#ff85ad;">❯</span>`;
    }

    const presets = [
      { v: 200, t: "200" }, { v: 500, t: "500" }, { v: 1000, t: "1K" }, { v: 3000, t: "3K" },
      { v: 5000, t: "5K" }, { v: 10000, t: "10K" }, { v: 20000, t: "20K" }, { v: 50000, t: "50K" }
    ];
    const insuff = wdAmount > bal;
    const isReady = wdAmount >= 100 && wdAmount <= bal;

    wdOverlay.innerHTML = `
      <div class="bwd-header">
        <span class="bwd-back" onclick="window.closeWithdrawPro()">❮</span>
        <span class="bwd-title">Withdraw</span>
        <span class="bwd-hlink" onclick="window._bwdOpenAllHistory()">Withdrawal history</span>
      </div>
      <div class="bwd-wrap">
        <div class="bwd-bal-card">
          <div style="font-size:13px; color:#ffe0ea; font-weight:600;">👛 Available balance</div>
          <div style="font-size:28px; font-weight:900; margin:8px 0 12px 0; display:flex; align-items:center; gap:10px;">
            <span>₹${bal.toFixed(2)}</span>
            <span style="font-size:18px; cursor:pointer;" onclick="window.openWithdrawPage()">🔄</span>
          </div>
          <div style="text-align:right; font-size:13px; letter-spacing:3px; color:rgba(255,255,255,0.75);">**** &nbsp; ****</div>
        </div>

        <div class="bwd-arpay">
          <div style="font-size:26px;">🅰️</div>
          <div>
            <div style="font-size:14px; font-weight:900; color:#fff;">ARPay</div>
            <div style="font-size:11.5px; color:#d4aebc;">Supports UPI for fast payment</div>
          </div>
        </div>

        <div class="bwd-tabs">
          <div class="bwd-tab ${activeTab==='BANK CARD'?'active':''}" onclick="window._bwdTab('BANK CARD')">
            <div style="font-size:22px;">🏦</div>
            <div style="font-size:11.5px; font-weight:800; margin-top:4px;">BANK CARD</div>
          </div>
          <div class="bwd-tab ${activeTab==='UPI'?'active':''}" onclick="window._bwdTab('UPI')">
            <div style="font-size:22px;">📲</div>
            <div style="font-size:11.5px; font-weight:800; margin-top:4px;">UPI</div>
          </div>
          <div class="bwd-tab ${activeTab==='USDT'?'active':''}" onclick="window._bwdTab('USDT')">
            <div style="font-size:22px;">₮</div>
            <div style="font-size:11.5px; font-weight:800; margin-top:4px;">USDT</div>
          </div>
        </div>

        <div class="bwd-saved-card" onclick="window._bwdOpenBindForm()">${savedHtml}</div>

        <div class="bwd-box">
          <div style="font-size:15px; font-weight:800; margin-bottom:12px;">💰 Withdrawal Amount</div>
          <div class="bwd-amt-grid">
            ${presets.map(p => `<div class="bwd-amt-btn ${wdAmount===p.v?'active':''}" onclick="window._bwdPick(${p.v})">${p.t}</div>`).join("")}
          </div>
          <div class="bwd-input-bar">
            <span style="color:#ff85ad; font-weight:900; font-size:16px;">₹</span>
            <input type="number" id="bwd-amt-inp" value="${wdAmount || ''}" placeholder="Please enter the amount" oninput="window._bwdType(this.value)">
          </div>
          ${insuff ? `<div style="color:#ff5252; font-size:12px; font-weight:700; margin-top:6px;">Insufficient balance</div>` : ""}
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; font-size:12.5px;">
            <span style="color:#d4aebc;">Withdrawable balance <b style="color:#ff9f43;">₹${bal.toFixed(2)}</b></span>
            <span class="bwd-all-pill" onclick="window._bwdPick(${Math.floor(bal)})">All</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:12.5px;">
            <span style="color:#d4aebc;">Withdrawal amount received</span>
            <span style="color:#ff9f43; font-weight:900; font-size:15px;">₹${Number(wdAmount || 0).toFixed(2)}</span>
          </div>
          <button class="bwd-main-btn ${isReady?'ready':''}" onclick="window._bwdSubmit()">Withdraw</button>

          <div class="bwd-rules">
            <div>◆ Need to bet <b style="color:#ff5252;">₹0.00</b> to be able to withdraw</div>
            <div>◆ Withdraw time <b style="color:#ff5252;">00:00-23:59</b></div>
            <div>◆ Inday Remaining Withdrawal Times <b style="color:#ff5252;">3</b></div>
            <div>◆ Withdrawal amount range <b style="color:#ff5252;">₹100.00 - ₹50,000.00</b></div>
            <div>◆ Please confirm your beneficial account information before withdrawing. If your information is incorrect, our company will not be liable for the amount of loss.</div>
          </div>
        </div>

        <div style="font-size:15px; font-weight:800; margin-bottom:10px;">📋 Withdrawal history</div>
        ${renderHistoryItems(cachedWithdrawals.slice(0, 8))}
        <button class="bwd-main-btn ready" style="margin-top:4px;" onclick="window._bwdOpenAllHistory()">All history</button>
      </div>
    `;
  }

  // ==================== SMART PASSWORD CONFIRM MODAL ====================
  function openPasswordConfirm(onVerified) {
    wdModal.innerHTML = `
      <div class="bwd-modal-card">
        <div style="font-size:15px; font-weight:900; color:#ffd700; text-align:center;">👑 BAPU CLUB</div>
        <div style="font-size:14px; font-weight:800; color:#ffd1e0; text-align:center; margin-top:4px;">🔒 Confirm Login Password</div>
        <div style="font-size:11.5px; color:#d4aebc; text-align:center; margin:4px 0 12px 0;">सेव करने के लिए अपना रजिस्ट्रेशन वाला लॉगिन पासवर्ड डालें</div>
        <div class="bwd-pass-wrap">
          <input type="password" id="bwd-confirm-pass-inp" placeholder="Enter your login password" autocomplete="off">
          <span style="cursor:pointer; font-size:18px;" onclick="const i=document.getElementById('bwd-confirm-pass-inp'); i.type=i.type==='password'?'text':'password';">👁️</span>
        </div>
        <div style="display:flex; gap:10px; margin-top:14px;">
          <button class="bwd-main-btn" style="margin:0; flex:1;" onclick="document.getElementById('bapu-wd-modal').style.display='none'">Cancel</button>
          <button class="bwd-main-btn ready" style="margin:0; flex:1;" onclick="window._bwdVerifyPass()">Confirm</button>
        </div>
      </div>
    `;
    wdModal.style.display = "flex";
    window._bwdVerifyPass = function () {
      const entered = (document.getElementById("bwd-confirm-pass-inp").value || "").trim();
      if (!entered) return bapuAlert("कृपया पासवर्ड डालें!");

      const u = cachedUser || {};
      const realPass = String(u.password || u.pass || u.pwd || u.loginPassword || "").trim();
      if (realPass && entered !== realPass && entered.toLowerCase() !== realPass.toLowerCase()) {
        return bapuAlert("❌ गलत पासवर्ड! कृपया सही लॉगिन पासवर्ड डालें (👁️ दबाकर चेक करें)।");
      }
      wdModal.style.display = "none";
      onVerified();
    };
  }

  // ==================== BANK PICKER MODAL ====================
  window._bwdOpenBankPicker = function () {
    function drawList(q) {
      const filtered = INDIAN_BANKS.filter(b => b.toLowerCase().includes((q || "").toLowerCase()));
      const box = document.getElementById("bwd-bank-list-box");
      if (box) {
        box.innerHTML = filtered.map(b => `<div class="bwd-bank-item" onclick="window._bwdChooseBank('${b.replace(/'/g,"\\'")}')">🏦 ${b}</div>`).join("") || `<div style="padding:14px; color:#aaa; text-align:center;">No bank found</div>`;
      }
    }
    wdModal.innerHTML = `
      <div class="bwd-modal-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:15px; font-weight:900; color:#ffd1e0;">🏦 Choose a bank</span>
          <span style="cursor:pointer; font-size:18px;" onclick="document.getElementById('bapu-wd-modal').style.display='none'">✕</span>
        </div>
        <input type="text" class="bwd-field-inp" style="margin-top:10px; padding:9px 12px;" placeholder="🔍 Search bank name..." oninput="window._bwdFilterBanks(this.value)">
        <div id="bwd-bank-list-box" class="bwd-bank-list"></div>
      </div>
    `;
    wdModal.style.display = "flex";
    window._bwdFilterBanks = drawList;
    drawList("");
  };

  window._bwdChooseBank = function (bankName) {
    const lbl = document.getElementById("bwd-selected-bank-lbl");
    if (lbl) lbl.innerText = bankName;
    wdModal.style.display = "none";
    window._bwdCheckFormReady();
  };

  // ==================== BIND FORMS (BANK / UPI / USDT) ====================
  window._bwdOpenBindForm = function () {
    const u = cachedUser || {};
    if (activeTab === "BANK CARD") {
      const b = u.bankDetails || {};
      wdSub.innerHTML = `
        <div class="bwd-header">
          <span class="bwd-back" onclick="document.getElementById('bapu-wd-subscreen').style.display='none'">❮</span>
          <span class="bwd-title">Add a bank account number</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bwd-wrap">
          <div style="background:#240712; border:1px solid #6b1535; border-radius:10px; padding:10px; font-size:12px; color:#ff85ad; margin-bottom:12px;">
            ⓘ To ensure the safety of your funds, please bind your bank account
          </div>
          <div class="bwd-field-lbl">🏛️ Choose a bank</div>
          <div class="bwd-bank-picker-btn" onclick="window._bwdOpenBankPicker()">
            <span id="bwd-selected-bank-lbl">${b.bankName || "Please select a bank"}</span>
            <span>❯</span>
          </div>
          <div class="bwd-field-lbl">👤 Full recipient's name</div>
          <input type="text" id="bwd-b-name" class="bwd-field-inp" value="${b.holderName || ''}" placeholder="Enter full name" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">💳 Bank account number</div>
          <input type="text" id="bwd-b-acc" class="bwd-field-inp" value="${b.accountNumber || ''}" placeholder="Please enter your bank account number" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">📱 Phone number</div>
          <input type="tel" id="bwd-b-phone" class="bwd-field-inp" value="${b.phone || u.phone || ''}" placeholder="10-digit phone number" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">✉️ Mail</div>
          <input type="email" id="bwd-b-mail" class="bwd-field-inp" value="${b.mail || ''}" placeholder="please input your email" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">🔑 IFSC code</div>
          <input type="text" id="bwd-b-ifsc" class="bwd-field-inp" value="${b.ifsc || ''}" placeholder="Please enter IFSC code" oninput="window._bwdCheckFormReady()">
          <button id="bwd-save-btn" class="bwd-main-btn" style="margin-top:20px;" onclick="window._bwdSaveForm()">Save</button>
        </div>
      `;
    } else if (activeTab === "UPI") {
      const p = u.upiDetails || {};
      wdSub.innerHTML = `
        <div class="bwd-header">
          <span class="bwd-back" onclick="document.getElementById('bapu-wd-subscreen').style.display='none'">❮</span>
          <span class="bwd-title">Payment method</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bwd-wrap">
          <div style="font-size:16px; font-weight:900; color:#fff; margin-bottom:10px;">📲 Information UPI</div>
          <div class="bwd-field-lbl">UPI Name</div>
          <input type="text" id="bwd-u-name" class="bwd-field-inp" value="${p.name || ''}" placeholder="Enter full name" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">phone number</div>
          <input type="tel" id="bwd-u-phone" class="bwd-field-inp" value="${p.phone || u.phone || ''}" placeholder="10-digit phone number" oninput="window._bwdCheckFormReady()">
          <div style="font-size:11px; color:#d4aebc; margin-top:4px;">ⓘ For the security of your account, please fill in your real mobile phone number</div>
          <div class="bwd-field-lbl">UPI ID</div>
          <input type="text" id="bwd-u-id" class="bwd-field-inp" value="${p.upiId || ''}" placeholder="Please enter your UPI ID" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">Confirm UPI ID</div>
          <input type="text" id="bwd-u-id2" class="bwd-field-inp" value="${p.upiId || ''}" placeholder="Please enter your UPI ID" oninput="window._bwdCheckFormReady()">
          <div style="font-size:11.5px; color:#ff6b81; margin-top:12px; line-height:1.45;">
            <b>Security Notice:</b> For your safety, please avoid using your phone number as your UPI ID. Do not share OTPs or make any payments to unsolicited contacts claiming to be support.
          </div>
          <button id="bwd-save-btn" class="bwd-main-btn" style="margin-top:20px;" onclick="window._bwdSaveForm()">Save</button>
        </div>
      `;
    } else {
      const s = u.usdtDetails || {};
      wdSub.innerHTML = `
        <div class="bwd-header">
          <span class="bwd-back" onclick="document.getElementById('bapu-wd-subscreen').style.display='none'">❮</span>
          <span class="bwd-title">Add USDT Address</span>
          <span style="width:24px;"></span>
        </div>
        <div class="bwd-wrap">
          <div class="bwd-field-lbl">🌐 Network</div>
          <input type="text" class="bwd-field-inp" value="TRC20" readonly>
          <div class="bwd-field-lbl">₮ USDT TRC20 Address</div>
          <input type="text" id="bwd-s-addr" class="bwd-field-inp" value="${s.address || ''}" placeholder="Enter TRC20 wallet address" oninput="window._bwdCheckFormReady()">
          <div class="bwd-field-lbl">Confirm USDT Address</div>
          <input type="text" id="bwd-s-addr2" class="bwd-field-inp" value="${s.address || ''}" placeholder="Re-enter TRC20 wallet address" oninput="window._bwdCheckFormReady()">
          <button id="bwd-save-btn" class="bwd-main-btn" style="margin-top:20px;" onclick="window._bwdSaveForm()">Save</button>
        </div>
      `;
    }
    wdSub.style.display = "block";
    wdSub.scrollTop = 0;
    window._bwdCheckFormReady();
  };

  window._bwdCheckFormReady = function () {
    const btn = document.getElementById("bwd-save-btn");
    if (!btn) return;
    let ok = false;
    if (activeTab === "BANK CARD") {
      const bn = (document.getElementById("bwd-selected-bank-lbl").innerText || "").trim();
      ok = bn && bn !== "Please select a bank" &&
           document.getElementById("bwd-b-name").value.trim().length > 1 &&
           document.getElementById("bwd-b-acc").value.trim().length > 5 &&
           document.getElementById("bwd-b-phone").value.trim().length >= 10 &&
           document.getElementById("bwd-b-ifsc").value.trim().length >= 6;
    } else if (activeTab === "UPI") {
      const u1 = document.getElementById("bwd-u-id").value.trim();
      const u2 = document.getElementById("bwd-u-id2").value.trim();
      ok = document.getElementById("bwd-u-name").value.trim().length > 1 &&
           document.getElementById("bwd-u-phone").value.trim().length >= 10 &&
           u1.includes("@") && u1 === u2;
    } else {
      const a1 = document.getElementById("bwd-s-addr").value.trim();
      const a2 = document.getElementById("bwd-s-addr2").value.trim();
      ok = a1.length > 10 && a1 === a2;
    }
    btn.classList.toggle("ready", !!ok);
  };

  window._bwdSaveForm = function () {
    const btn = document.getElementById("bwd-save-btn");
    if (!btn || !btn.classList.contains("ready")) {
      return bapuAlert("कृपया सभी जानकारी सही से भरें (10 अंकों का फ़ोन नंबर और Confirm फ़ील्ड मैच करें)।");
    }
    let payload = {};
    if (activeTab === "BANK CARD") {
      payload = {
        bankDetails: {
          bankName: document.getElementById("bwd-selected-bank-lbl").innerText.trim(),
          holderName: document.getElementById("bwd-b-name").value.trim(),
          accountNumber: document.getElementById("bwd-b-acc").value.trim(),
          phone: document.getElementById("bwd-b-phone").value.trim(),
          mail: document.getElementById("bwd-b-mail").value.trim(),
          ifsc: document.getElementById("bwd-b-ifsc").value.trim().toUpperCase()
        }
      };
    } else if (activeTab === "UPI") {
      payload = {
        upiDetails: {
          name: document.getElementById("bwd-u-name").value.trim(),
          phone: document.getElementById("bwd-u-phone").value.trim(),
          upiId: document.getElementById("bwd-u-id").value.trim()
        }
      };
    } else {
      payload = {
        usdtDetails: {
          network: "TRC20",
          address: document.getElementById("bwd-s-addr").value.trim()
        }
      };
    }

    openPasswordConfirm(function () {
      firebase.database().ref("users/" + cachedKey).update(payload).then(function () {
        Object.assign(cachedUser, payload);
        wdSub.style.display = "none";
        bapuAlert("✅ आपकी पेमेंट डिटेल सुरक्षित रूप से सेव हो गई है!");
        renderWithdrawMain();
      });
    });
  };

  // ==================== ACTIONS ====================
  window._bwdTab = function (t) { activeTab = t; renderWithdrawMain(); };
  window._bwdPick = function (v) { wdAmount = Number(v) || 0; renderWithdrawMain(); };
  window._bwdType = function (v) { wdAmount = Number(v) || 0; renderWithdrawMain(); };

  window._bwdOpenAllHistory = function () {
    wdAllHist.innerHTML = `
      <div class="bwd-header">
        <span class="bwd-back" onclick="document.getElementById('bapu-wd-allhist').style.display='none'">❮</span>
        <span class="bwd-title">All Withdrawal History</span>
        <span style="width:24px;"></span>
      </div>
      <div class="bwd-wrap">${renderHistoryItems(cachedWithdrawals)}</div>
    `;
    wdAllHist.style.display = "block";
    wdAllHist.scrollTop = 0;
  };

  window._bwdSubmit = function () {
    const u = cachedUser || {};
    const bal = Number(u.balance || 0);
    if (wdAmount < 100) return bapuAlert("कम से कम ₹100 का विड्रॉल अमाउंट डालें!");
    if (wdAmount > bal) return bapuAlert("आपके वॉलेट में पर्याप्त बैलेंस नहीं है!");

    let targetInfo = "";
    if (activeTab === "UPI") {
      if (!u.upiDetails || !u.upiDetails.upiId) return bapuAlert("कृपया पहले अपनी UPI ID सेव करें!");
      targetInfo = u.upiDetails.upiId + " (" + u.upiDetails.name + ")";
    } else if (activeTab === "BANK CARD") {
      if (!u.bankDetails || !u.bankDetails.accountNumber) return bapuAlert("कृपया पहले अपना Bank Account सेव करें!");
      targetInfo = u.bankDetails.bankName + " | " + u.bankDetails.accountNumber + " | " + u.bankDetails.ifsc;
    } else {
      if (!u.usdtDetails || !u.usdtDetails.address) return bapuAlert("कृपया पहले अपना USDT Address सेव करें!");
      targetInfo = "TRC20: " + u.usdtDetails.address;
    }

    const newBal = bal - wdAmount;
    const nowStr = new Date().toLocaleString();
    const orderNo = "WD" + Date.now() + Math.floor(Math.random() * 90 + 10);
    const db = firebase.database();

    db.ref("users/" + cachedKey).update({ balance: newBal }).then(function () {
      return db.ref("withdrawals").push({
        phone: u.phone || cachedKey,
        uid: u.uid || "",
        amount: wdAmount,
        method: activeTab,
        upi: targetInfo,
        orderNo: orderNo,
        time: nowStr,
        status: "Pending"
      });
    }).then(function () {
      cachedUser.balance = newBal;
      if (window.currentUser) window.currentUser.balance = newBal;
      if (typeof window.updateAllBalanceDisplays === "function") window.updateAllBalanceDisplays();
      wdAmount = 0;
      bapuAlert("✅ विड्रॉल रिक्वेस्ट (" + orderNo + ") सबमिट हो गई है! जल्द ही पेमेंट भेज दिया जाएगा।");
      window.openWithdrawPage();
    });
  };

  window.closeWithdrawPro = function () {
    wdOverlay.style.display = "none";
    wdSub.style.display = "none";
    wdAllHist.style.display = "none";
    wdModal.style.display = "none";
  };

  function hookWithdraw() {
    window.openWithdrawPage = function () {
      getLoggedUser(function (db, foundKey, u, root) {
        cachedKey = foundKey;
        cachedUser = u;
        const allW = root.withdrawals || {};
        const list = [];
        Object.keys(allW).forEach(function (k) {
          const w = allW[k] || {};
          if (String(w.phone) === String(u.phone || foundKey) || String(w.user) === String(foundKey)) {
            list.push({
              amount: w.amount,
              method: w.method || "UPI",
              time: w.time || w.date || "",
              orderNo: w.orderNo || ("WD" + k.replace(/[^0-9A-Za-z]/g, "").slice(-14)),
              status: w.status || "Pending"
            });
          }
        });
        list.reverse();
        cachedWithdrawals = list;
        wdOverlay.style.display = "block";
        wdOverlay.scrollTop = 0;
        renderWithdrawMain();
      });
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { lockInviteCodeField(); patchGiftRedeem(); hookWithdraw(); });
  } else {
    lockInviteCodeField(); patchGiftRedeem(); hookWithdraw();
  }
  setTimeout(function () { lockInviteCodeField(); patchGiftRedeem(); hookWithdraw(); }, 900);
})();

/* =========================================================
   BAPU CLUB - WINGO V5 (SCROLL UNLOCKED + SOUND ONLY INSIDE WINGO)
   ========================================================= */
(function () {
  const MAX_ROWS_PER_PAGE = 8;
  const FIFTEEN_MIN_MS = 15 * 60 * 1000;
  let isWingoPageOpen = false;

  // 1. नया countdown.mp3 ऑडियो सेटअप + WinGo में पुराना साउंड 100% बंद
  const cdAudio = new Audio("countdown.mp3");
  cdAudio.preload = "auto";
  cdAudio._isBapuNewSound = true;
  let cdAudioPlayedForRound = false;

  const origAudioPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (isWingoPageOpen && !this._isBapuNewSound) {
      try { this.pause(); this.currentTime = 0; } catch (e) {}
      return Promise.resolve();
    }
    return origAudioPlay.apply(this, arguments);
  };

  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC && AC.prototype && AC.prototype.createOscillator) {
    const origOsc = AC.prototype.createOscillator;
    AC.prototype.createOscillator = function () {
      const osc = origOsc.apply(this, arguments);
      const origStart = osc.start;
      osc.start = function () {
        if (isWingoPageOpen) return;
        return origStart.apply(this, arguments);
      };
      return osc;
    };
  }

  function unlockAudio() {
    origAudioPlay.call(cdAudio).then(function () {
      cdAudio.pause();
      cdAudio.currentTime = 0;
    }).catch(function () {});
    document.removeEventListener("touchstart", unlockAudio);
    document.removeEventListener("click", unlockAudio);
  }
  document.addEventListener("touchstart", unlockAudio, { once: true });
  document.addEventListener("click", unlockAudio, { once: true });

  // 2. CSS: स्क्रॉलिंग को बिना तोड़े लाल-गुलाबी थीम + बॉक्स के अंदर काउंटडाउन
  const wgCss = `
    .bwg-redpink-bg {
      background: linear-gradient(180deg, #2b0614 0%, #16030a 100%) !important;
      border: none !important;
      box-shadow: none !important;
    }
    .bwg-scroll-unlock {
      overflow-y: auto !important;
      overflow-x: hidden !important;
      -webkit-overflow-scrolling: touch !important;
      touch-action: pan-y !important;
    }
    .bwg-bal-card {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 55%, #6b0020 100%) !important;
      border: 1px solid #ff85ad !important;
      border-radius: 16px !important;
      box-shadow: 0 6px 18px rgba(255, 42, 109, 0.3) !important;
    }
    .bwg-timer-card {
      background: linear-gradient(135deg, #ff3b7a 0%, #c80036 55%, #7a0024 100%) !important;
      border: 1px solid #ff99ba !important;
      border-radius: 16px !important;
      color: #ffffff !important;
    }
    .bwg-table-head {
      background: linear-gradient(90deg, #7a0d34 0%, #4d0720 100%) !important;
      color: #ffffff !important;
    }
    .bwg-table-head * { color: #ffd1e0 !important; }
    .bwg-table-box {
      background: #220611 !important;
      border: none !important;
      border-radius: 14px !important;
      overflow: hidden !important;
    }
    .bwg-myhist-box {
      background: #220611 !important;
      border: none !important;
      border-radius: 14px !important;
      min-height: 260px !important;
    }
    .bwg-pg-btn {
      background: linear-gradient(135deg, #ff2a6d 0%, #c80036 100%) !important;
      color: #ffffff !important;
      border: none !important;
      border-radius: 8px !important;
    }
    .bwg-detail-btn {
      background: linear-gradient(90deg, #ff2a6d 0%, #c80036 100%) !important;
      color: #ffffff !important;
      border: none !important;
    }
    .bwg-num-red { color: #ff4757 !important; font-weight: 900 !important; font-size: 19px !important; }
    .bwg-num-green { color: #00e676 !important; font-weight: 900 !important; font-size: 19px !important; }
    .bwg-num-zero {
      background: linear-gradient(180deg, #ff4757 45%, #c56cf0 55%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      font-weight: 900 !important; font-size: 19px !important;
    }
    .bwg-num-five {
      background: linear-gradient(180deg, #00e676 45%, #c56cf0 55%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      font-weight: 900 !important; font-size: 19px !important;
    }
    #bwg-box-countdown {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(18, 2, 8, 0.72) !important;
      border-radius: 14px !important;
      display: none;
      align-items: center !important;
      justify-content: center !important;
      gap: 16px !important;
      z-index: 50 !important;
      pointer-events: auto !important;
    }
    .bwg-cd-card {
      width: 108px;
      height: 148px;
      background: linear-gradient(180deg, #4a0720 0%, #240410 100%);
      border: 2px solid #ff4d88;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 90px;
      font-weight: 900;
      color: #ff85ad;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
  `;
  const st = document.createElement("style");
  st.innerHTML = wgCss;
  document.head.appendChild(st);

  const cdBox = document.createElement("div");
  cdBox.id = "bwg-box-countdown";
  cdBox.innerHTML = `<div class="bwg-cd-card">0</div><div id="bwg-cd-sec" class="bwg-cd-card">5</div>`;

  function findBettingPanel() {
    const candidates = document.querySelectorAll("div, section");
    let best = null;
    candidates.forEach(function (el) {
      if (!el || el.id === "bwg-box-countdown") return;
      const t = el.innerText || "";
      if (t.includes("Green") && t.includes("Violet") && t.includes("Red") && t.includes("Big") && t.includes("Small") && !t.includes("Wallet balance") && !t.includes("Game history")) {
        if (!best || el.innerHTML.length < best.innerHTML.length) best = el;
      }
    });
    return best;
  }

  function unlockScrollForElement(el) {
    let cur = el;
    while (cur && cur !== document.documentElement) {
      const cs = window.getComputedStyle(cur);
      if (cs.position === "fixed" || cs.overflowY === "hidden" || cs.overflow === "hidden") {
        cur.classList.add("bwg-scroll-unlock");
        if (cs.position === "fixed") {
          cur.style.height = "100%";
          cur.style.maxHeight = "100vh";
        }
      }
      cur = cur.parentElement;
    }
  }

  function enforceWingoProAll() {
    const betPanel = findBettingPanel();

    // असली चेक: क्या WinGo गेम सच में स्क्रीन पर खुली हुई है?
    const rect = betPanel ? betPanel.getBoundingClientRect() : null;
    const isWingoVisible = Boolean(
      betPanel &&
      betPanel.offsetParent !== null &&
      rect && rect.height > 50 &&
      !document.hidden
    );
    isWingoPageOpen = isWingoVisible;

    // अगर WinGo गेम से बाहर हैं तो साउंड और काउंटडाउन तुरंत बंद करें
    if (!isWingoVisible) {
      cdBox.style.display = "none";
      if (!cdAudio.paused || cdAudioPlayedForRound) {
        cdAudio.pause();
        cdAudio.currentTime = 0;
        cdAudioPlayedForRound = false;
      }
      return;
    }

    // स्क्रॉलिंग अनलॉक करें
    unlockScrollForElement(betPanel);

    // 8 एंट्री प्रति पेज दिखाना
    const tables = document.querySelectorAll('#wingo-history-body, #game-history-body, .history-table tbody, #my-history-list, .my-history-list');
    tables.forEach(function (tbody) {
      if (!tbody) return;
      const rows = tbody.children;
      for (let i = 0; i < rows.length; i++) {
        rows[i].style.display = i < MAX_ROWS_PER_PAGE ? "" : "none";
      }
    });

    const allEls = document.querySelectorAll("div, section, button, span, th, td, tr, table");
    let foundTimerSec = -1;

    allEls.forEach(function (el) {
      if (!el) return;

      if (el.tagName === "TD" || (el.children.length === 0 && el.parentElement && el.parentElement.innerText && (el.parentElement.innerText.includes("Big") || el.parentElement.innerText.includes("Small")))) {
        const numTxt = (el.innerText || "").trim();
        if (/^[0-9]$/.test(numTxt)) {
          el.classList.remove("bwg-num-red", "bwg-num-green", "bwg-num-zero", "bwg-num-five");
          if (numTxt === "0") el.classList.add("bwg-num-zero");
          else if (numTxt === "5") el.classList.add("bwg-num-five");
          else if (["2", "4", "6", "8"].includes(numTxt)) el.classList.add("bwg-num-red");
          else el.classList.add("bwg-num-green");
        }
      }

      if (el.children.length > 6) return;
      const txt = (el.innerText || "").trim();

      if (txt.includes("Wallet balance") && txt.includes("Withdraw") && txt.includes("Deposit")) {
        el.classList.add("bwg-bal-card");
        if (el.parentElement) el.parentElement.classList.add("bwg-redpink-bg");
      }

      if (txt.includes("How to play") && txt.includes("Time remaining")) {
        el.classList.add("bwg-timer-card");
        const m = txt.match(/0\s*0\s*:\s*([0-9])\s*([0-9])/);
        if (m && m[1] !== undefined && m[2] !== undefined) {
          foundTimerSec = Number(m[1] + m[2]);
        }
      }

      if (txt.includes("Period") && txt.includes("Number") && txt.includes("Big Small")) {
        el.classList.add("bwg-table-head");
        if (el.parentElement) el.parentElement.classList.add("bwg-table-box");
      }

      if (txt.includes("No bet history in last")) {
        if (el.children.length === 0) {
          el.innerText = "No bet history in last 15 minutes.";
        }
        if (el.parentElement) el.parentElement.classList.add("bwg-myhist-box");
      }

      if (el.children.length === 0 && /^\s*1\s*\/\s*1\s*$/.test(txt)) {
        el.innerText = "1/50";
      }

      if (txt === "Detail >" || txt === "Detail ❯" || txt === "Detail") {
        el.classList.add("bwg-detail-btn");
      }

      if (el.tagName === "BUTTON" && (txt === "<" || txt === ">" || txt === "❮" || txt === "❯")) {
        const pTxt = (el.parentElement && el.parentElement.innerText) || "";
        if (pTxt.includes("/")) {
          el.classList.add("bwg-pg-btn");
        }
      }
    });

    // बेटिंग बॉक्स के अंदर ही 0 5 काउंटडाउन लगाना
    if (cdBox.parentElement !== betPanel) {
      if (window.getComputedStyle(betPanel).position === "static") {
        betPanel.style.position = "relative";
      }
      betPanel.appendChild(cdBox);
    }

    if (foundTimerSec >= 1 && foundTimerSec <= 5) {
      const secEl = document.getElementById("bwg-cd-sec");
      if (secEl) secEl.innerText = String(foundTimerSec);
      cdBox.style.display = "flex";
      if (!cdAudioPlayedForRound) {
        cdAudioPlayedForRound = true;
        cdAudio.currentTime = 0;
        origAudioPlay.call(cdAudio).catch(function () {});
      }
    } else {
      cdBox.style.display = "none";
      if (foundTimerSec > 5) {
        cdAudioPlayedForRound = false;
      }
    }
  }

  function cleanOldBetHistory() {
    const now = Date.now();
    ["bapu_my_bets", "wingo_my_history", "myBetHistory"].forEach(function (key) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        const fresh = arr.filter(function (item) {
          const ts = Number(item.timestamp || item.timeMs || item.createdAt || now);
          return (now - ts) <= FIFTEEN_MIN_MS;
        });
        if (fresh.length !== arr.length) {
          localStorage.setItem(key, JSON.stringify(fresh));
        }
      } catch (e) {}
    });
  }

  setInterval(enforceWingoProAll, 300);
  setInterval(cleanOldBetHistory, 30000);
})();
/* =========================================================
   BAPU CLUB - WINGO V6 (EXACT index.html IDs + 10 ROWS + 00 + GLOW NUMBERS)
   ========================================================= */
(function () {
  const MAX_ROWS_PER_PAGE = 10;
  const FIFTEEN_MIN_MS = 15 * 60 * 1000;
  let isWingoPageOpen = false;

  // 1. Naya countdown.mp3 + WinGo mein purana beep band
  const cdAudio = new Audio("countdown.mp3");
  cdAudio.preload = "auto";
  cdAudio._isBapuNewSound = true;
  let cdAudioPlayedForRound = false;

  const origAudioPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (isWingoPageOpen && !this._isBapuNewSound) {
      try { this.pause(); this.currentTime = 0; } catch (e) {}
      return Promise.resolve();
    }
    return origAudioPlay.apply(this, arguments);
  };

  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC && AC.prototype && AC.prototype.createOscillator) {
    const origOsc = AC.prototype.createOscillator;
    AC.prototype.createOscillator = function () {
      const osc = origOsc.apply(this, arguments);
      const origStart = osc.start;
      osc.start = function () {
        if (isWingoPageOpen) return;
        return origStart.apply(this, arguments);
      };
      return osc;
    };
  }

  function unlockAudio() {
    origAudioPlay.call(cdAudio).then(function () {
      cdAudio.pause();
      cdAudio.currentTime = 0;
    }).catch(function () {});
    document.removeEventListener("touchstart", unlockAudio);
    document.removeEventListener("click", unlockAudio);
  }
  document.addEventListener("touchstart", unlockAudio, { once: true });
  document.addEventListener("click", unlockAudio, { once: true });

  // 2. CSS: Sirf Colored Numbers aur Betting Box Countdown
  const wgCss = `
    .bwg-num-red { color: #ff4757 !important; font-weight: 900 !important; font-size: 19px !important; }
    .bwg-num-green { color: #00e676 !important; font-weight: 900 !important; font-size: 19px !important; }
    .bwg-num-zero {
      background: linear-gradient(180deg, #ff4757 45%, #c56cf0 55%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      font-weight: 900 !important; font-size: 19px !important;
    }
    .bwg-num-five {
      background: linear-gradient(180deg, #00e676 45%, #c56cf0 55%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      font-weight: 900 !important; font-size: 19px !important;
    }
    #bwg-box-countdown {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(18, 2, 8, 0.72) !important;
      border-radius: 14px !important;
      display: none;
      align-items: center !important;
      justify-content: center !important;
      gap: 16px !important;
      z-index: 50 !important;
      pointer-events: auto !important;
    }
    .bwg-cd-card {
      width: 108px;
      height: 148px;
      background: linear-gradient(180deg, #4a0720 0%, #240410 100%);
      border: 2px solid #ff4d88;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 90px;
      font-weight: 900;
      color: #ff85ad;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
  `;
  const st = document.createElement("style");
  st.innerHTML = wgCss;
  document.head.appendChild(st);

  const cdBox = document.createElement("div");
  cdBox.id = "bwg-box-countdown";
  cdBox.innerHTML = `<div class="bwg-cd-card"><span class="bwg-cd-num">0</span></div><div class="bwg-cd-card"><span id="bwg-cd-sec" class="bwg-cd-num">5</span></div>`;

  function enforceWingoV6() {
    const wingoPage = document.getElementById("color-game-page");
    const betPanel = document.getElementById("betting-controls-area");

    const isWingoVisible = Boolean(
      wingoPage &&
      wingoPage.offsetParent !== null &&
      !document.hidden
    );
    isWingoPageOpen = isWingoVisible;

    if (!isWingoVisible) {
      cdBox.style.display = "none";
      if (!cdAudio.paused || cdAudioPlayedForRound) {
        cdAudio.pause();
        cdAudio.currentTime = 0;
        cdAudioPlayedForRound = false;
      }
      return;
    }

    // 1. Betting box ke andar 0 5 countdown attach karein
    if (betPanel && cdBox.parentElement !== betPanel) {
      betPanel.appendChild(cdBox);
    }

    // 2. Exact timer padhein (#timer-clock-text)
    const clockEl = document.getElementById("timer-clock-text");
    let foundTimerSec = -1;
    if (clockEl) {
      const cleanTime = (clockEl.innerText || "").replace(/\s+/g, "");
      const m = cleanTime.match(/^00:(\d{2})$/);
      if (m) foundTimerSec = Number(m[1]);
    }

    if (foundTimerSec >= 0 && foundTimerSec <= 5) {
      const secEl = document.getElementById("bwg-cd-sec");
      if (secEl) secEl.innerText = String(foundTimerSec);
      cdBox.style.display = "flex";
      if (!cdAudioPlayedForRound) {
        cdAudioPlayedForRound = true;
        cdAudio.currentTime = 0;
        origAudioPlay.call(cdAudio).catch(function () {});
      }
    } else {
      cdBox.style.display = "none";
      if (foundTimerSec > 5) {
        cdAudioPlayedForRound = false;
      }
    }

    // 3. Game History: 10 rows + Original Colored Numbers
    const tbody = document.getElementById("game-his-tbody");
    if (tbody) {
      const rows = tbody.children;
      for (let i = 0; i < rows.length; i++) {
        rows[i].style.display = i < MAX_ROWS_PER_PAGE ? "" : "none";
        const numTd = rows[i].children[1];
        if (numTd) {
          const n = (numTd.innerText || "").trim();
          numTd.classList.remove("bwg-num-red", "bwg-num-green", "bwg-num-zero", "bwg-num-five");
          if (n === "0") numTd.classList.add("bwg-num-zero");
          else if (n === "5") numTd.classList.add("bwg-num-five");
          else if (["2", "4", "6", "8"].includes(n)) numTd.classList.add("bwg-num-red");
          else if (/^[1379]$/.test(n)) numTd.classList.add("bwg-num-green");
        }
      }
    }

    // 4. My History: 10 rows + "last 15 minutes" text + 1/50
    const myCards = document.getElementById("my-his-cards-list");
    if (myCards) {
      if (myCards.innerText && myCards.innerText.includes("last 5 minutes")) {
        myCards.innerHTML = myCards.innerHTML.replace("last 5 minutes", "last 15 minutes");
      }
      const items = myCards.children;
      for (let i = 0; i < items.length; i++) {
        items[i].style.display = i < MAX_ROWS_PER_PAGE ? "" : "none";
      }
    }
    const myPg = document.getElementById("my-page-disp");
    if (myPg && myPg.innerText.trim() === "1/1") {
      myPg.innerText = "1/50";
    }
  }

  function cleanOldBetHistory() {
    const now = Date.now();
    ["bapu_my_bets", "wingo_my_history", "myBetHistory"].forEach(function (key) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        const fresh = arr.filter(function (item) {
          const ts = Number(item.timestamp || item.timeMs || item.createdAt || now);
          return (now - ts) <= FIFTEEN_MIN_MS;
        });
        if (fresh.length !== arr.length) {
          localStorage.setItem(key, JSON.stringify(fresh));
        }
      } catch (e) {}
    });
  }

  setInterval(enforceWingoV6, 300);
  setInterval(cleanOldBetHistory, 30000);
})();
