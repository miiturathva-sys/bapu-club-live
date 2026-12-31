/* =========================================================
   BAPU CLUB - EXTRA PRO (extra-pro.js) - V6 FINAL CLEAN
   1. Global Bapu Club Branded Popup
   2. Permanent Locked & Pre-filled Invite Code (BAPU2027)
   3. Single-User Gift Code System
   4. Fullscreen Original Withdraw System + Smart Password Check
   5. WinGo V6 (Single Clean Block): Exact index.html IDs
      + 10 Rows + 05 to 00 Glowing Red-Pink Countdown
      + Sound ONLY Inside WinGo + Old Beep Mute + Smooth Scroll
   ========================================================= */
(function () {
  // ==================== 0. GLOBAL BAPU CLUB ALERT POPUP ====================
  const popupCss = `
    html, body { -webkit-tap-highlight-color: transparent; }
    #bapu-wd-overlay, #bapu-wd-subscreen, #bapu-wd-allhist, .bwd-bank-list {
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-y: contain;
    }
    #color-game-page, #dashboard-page, #activity-page-view, #promotion-page-view,
    #wallet-page-view, #account-page-view {
      -webkit-overflow-scrolling: touch;
    }
    button, .bwd-tab, .bwd-amt-btn, .bwd-main-btn, .bwd-saved-card, .bca-ok {
      touch-action: manipulation;
    }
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
  const DEFAULT_INVITE = "BAPU2027";
  let cachedInviteCode = "";
  try {
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get("ref") || params.get("invite") || params.get("code") || params.get("r") || "").trim();
    if (urlCode) {
      localStorage.setItem("bapu_locked_ref", urlCode);
      cachedInviteCode = urlCode;
    } else {
      cachedInviteCode = (localStorage.getItem("bapu_locked_ref") || "").trim() || DEFAULT_INVITE;
    }
  } catch (e) {
    cachedInviteCode = DEFAULT_INVITE;
  }

  function lockInviteCodeField(force) {
    if (document.hidden) return;
    if (!force) {
      const authEl = document.getElementById("auth-page");
      if (authEl && window.getComputedStyle(authEl).display === "none") return;
    }

    const inputs = document.querySelectorAll(
      '#reg-invite, #reg-invite-code, #invite-code, #inviteCode, input[name*="invite" i], input[placeholder*="invite" i], input[placeholder*="referral" i]'
    );

    inputs.forEach(function (inp) {
      if (!inp) return;
      if (!inp.value || inp.value.trim() === "") {
        inp.value = cachedInviteCode;
      }
      if (inp.getAttribute("data-bapu-inv-locked") !== "1" || !inp.readOnly) {
        inp.readOnly = true;
        inp.setAttribute("readonly", "readonly");
        inp.style.pointerEvents = "none";
        inp.style.userSelect = "none";
        inp.style.opacity = "0.88";
        inp.tabIndex = -1;
        inp.setAttribute("data-bapu-inv-locked", "1");
      }
    });
  }
  setInterval(function () { lockInviteCodeField(false); }, 1500);

  // ==================== HELPERS: NORMALIZE & SMART PASSWORD MATCH ====================
  const PASS_KEYS = {
    password: 1, pass: 1, pwd: 1,
    loginpassword: 1, loginpass: 1, login_password: 1, login_pass: 1,
    userpassword: 1, userpass: 1, user_password: 1, user_pass: 1,
    passwd: 1, regpassword: 1, regpass: 1, reg_password: 1, reg_pass: 1,
    accountpassword: 1, accountpass: 1, newpassword: 1, newpass: 1,
    hashpass: 1, passhash: 1, p: 1
  };

  function normPhone(p) {
    const d = String(p === undefined || p === null ? "" : p).replace(/\D/g, "");
    return d.length >= 10 ? d.slice(-10) : d;
  }

  function safeDbKey(str) {
    return Boolean(str && !/[.#$\[\]\/]/.test(str));
  }

  function normalizePass(v) {
    if (v === undefined || v === null) return "";
    return String(v)
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/\u00A0/g, " ")
      .trim();
  }

  function collectPassCandidates(obj, outSet) {
    if (!obj || typeof obj !== "object") return;
    Object.keys(obj).forEach(function (k) {
      const kl = String(k).toLowerCase();
      const val = obj[k];
      if (PASS_KEYS[kl] && (typeof val === "string" || typeof val === "number")) {
        const nv = normalizePass(val);
        if (nv) outSet.add(nv);
      } else if ((kl === "auth" || kl === "profile" || kl === "credentials" || kl === "account") && val && typeof val === "object") {
        collectPassCandidates(val, outSet);
      }
    });
  }

  function sha256Hex(str) {
    try {
      if (!window.crypto || !window.crypto.subtle || typeof TextEncoder === "undefined") {
        return Promise.resolve("");
      }
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
        return Array.from(new Uint8Array(buf)).map(function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
      }).catch(function () { return ""; });
    } catch (e) {
      return Promise.resolve("");
    }
  }

  function matchesCandidateSync(entered, set) {
    if (!set || set.size === 0) return false;
    const eLow = entered.toLowerCase();
    let b64 = "";
    try { b64 = btoa(unescape(encodeURIComponent(entered))); } catch (e) {}
    for (const cand of set) {
      if (entered === cand || eLow === cand.toLowerCase()) return true;
      if (b64 && b64 === cand) return true;
    }
    return false;
  }

  function matchesCandidateAsync(entered, set) {
    if (matchesCandidateSync(entered, set)) return Promise.resolve(true);
    if (!set || set.size === 0) return Promise.resolve(false);
    let hasHex64 = false;
    for (const cand of set) {
      if (/^[0-9a-f]{64}$/i.test(cand)) { hasHex64 = true; break; }
    }
    if (!hasHex64) return Promise.resolve(false);
    return Promise.all([sha256Hex(entered), sha256Hex(entered.toLowerCase())]).then(function (hashes) {
      for (const cand of set) {
        const cLow = cand.toLowerCase();
        if ((hashes[0] && hashes[0] === cLow) || (hashes[1] && hashes[1] === cLow)) return true;
      }
      return false;
    });
  }

  function extractSessionInfo() {
    let rawPhone = "", uid = "", email = "";
    function readObj(obj) {
      if (!obj || typeof obj !== "object") return;
      if (!rawPhone && (obj.phone || obj.mobile)) rawPhone = String(obj.phone || obj.mobile).trim();
      if (!uid && obj.uid) uid = String(obj.uid).trim();
      if (!email && obj.email) email = String(obj.email).trim().toLowerCase();
    }
    try {
      readObj(window.currentUser);
      ["bapu_logged_phone", "loggedInUser", "bapu_user", "currentUser"].forEach(function (k) {
        const val = localStorage.getItem(k);
        if (!val) return;
        const s = String(val).trim();
        if (s.charAt(0) === "{") {
          try { readObj(JSON.parse(s)); } catch (e) {}
        } else if (!rawPhone && s.indexOf("@") === -1) {
          rawPhone = s;
        } else if (!email && s.indexOf("@") !== -1) {
          email = s.toLowerCase();
        }
      });
    } catch (e) {}
    const uidEl = document.getElementById("acc-uid-val");
    if (!uid && uidEl) {
      const t = (uidEl.textContent || "").trim();
      if (/^[0-9A-Za-z_-]{3,}$/.test(t)) uid = t;
    }
    return { rawPhone: rawPhone, clean10: normPhone(rawPhone), uid: uid, email: email };
  }

  function scoreUserMatch(k, u, s) {
    if (!u || typeof u !== "object") return 0;
    let score = 0;
    if (s.rawPhone && k === s.rawPhone) score = Math.max(score, 5);
    if (s.clean10 && k === s.clean10) score = Math.max(score, 4);
    if (s.uid && u.uid !== undefined && String(u.uid).trim() === s.uid) score = Math.max(score, 4);
    const up = normPhone(u.phone || u.mobile || "");
    if (s.clean10 && up && up === s.clean10) score = Math.max(score, 3);
    const ue = String(u.email || "").trim().toLowerCase();
    if (s.email && ue && ue === s.email) score = Math.max(score, 2);
    return score;
  }

  // ==================== 1. SINGLE-USER GIFT CODE SYSTEM ====================
  function fetchGiftPools(db) {
    const paths = ["giftCodes", "gift_codes", "giftcodes", "redemptionCodes", "admin/giftCodes", "settings/giftCodes"];
    return Promise.all(paths.map(function (p) {
      return db.ref(p).once("value").then(function (s) { return s.val(); }).catch(function () { return null; });
    })).then(function (vals) {
      return {
        giftCodes: vals[0],
        gift_codes: vals[1],
        giftcodes: vals[2],
        redemptionCodes: vals[3],
        admin: { giftCodes: vals[4] },
        settings: { giftCodes: vals[5] }
      };
    });
  }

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
              }).catch(function () {
                bapuAlert("नेटवर्क एरर, दोबारा कोशिश करें।");
              });
            });
          }, { loadGiftPools: true });
        };
      }, 150);
    };
  }

  // ==================== HELPER: GET CURRENT FIREBASE USER (FAST TARGETED) ====================
  function getLoggedUser(cb, opts) {
    opts = opts || {};
    if (typeof firebase === "undefined" || !firebase.database) {
      return bapuAlert("सिस्टम लोड हो रहा है, कृपया 2 सेकंड बाद कोशिश करें।");
    }
    const session = extractSessionInfo();
    if (!session.rawPhone && !session.uid && !session.email) {
      return bapuAlert("कृपया पहले लॉगिन करें।");
    }

    const db = firebase.database();

    function findUserFast() {
      const keysToTry = [];
      if (safeDbKey(session.rawPhone)) keysToTry.push(session.rawPhone);
      if (safeDbKey(session.clean10) && keysToTry.indexOf(session.clean10) === -1) keysToTry.push(session.clean10);

      function tryNext(idx) {
        if (idx >= keysToTry.length) {
          return db.ref("users").once("value").then(function (snap) {
            const all = snap.val() || {};
            let bestKey = null, bestUser = null, bestScore = 0;
            Object.keys(all).forEach(function (k) {
              const u = all[k] || {};
              const sc = scoreUserMatch(k, u, session);
              if (sc > bestScore) {
                bestScore = sc;
                bestKey = k;
                bestUser = u;
              }
            });
            return bestKey && bestUser ? { key: bestKey, user: bestUser } : null;
          });
        }
        const k = keysToTry[idx];
        return db.ref("users/" + k).once("value").then(function (snap) {
          const val = snap.val();
          if (val && typeof val === "object") {
            const uidOk = !session.uid || val.uid === undefined || String(val.uid).trim() === session.uid;
            if (uidOk) return { key: k, user: val };
          }
          return tryNext(idx + 1);
        });
      }
      return tryNext(0);
    }

    const extraTask = opts.loadWithdrawals
      ? db.ref("withdrawals").once("value").then(function (s) { return { withdrawals: s.val() || {} }; })
      : opts.loadGiftPools
        ? fetchGiftPools(db)
        : Promise.resolve({});

    Promise.all([findUserFast(), extraTask]).then(function (res) {
      const found = res[0];
      const rootData = res[1] || {};
      if (!found || !found.key || !found.user) return bapuAlert("कृपया पहले लॉगिन करें।");
      cb(db, found.key, found.user, rootData);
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
  let wdSubmitting = false;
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
    let checkingPass = false;
    wdModal.innerHTML = `
      <div class="bwd-modal-card">
        <div style="font-size:15px; font-weight:900; color:#ffd700; text-align:center;">👑 BAPU CLUB</div>
        <div style="font-size:14px; font-weight:800; color:#ffd1e0; text-align:center; margin-top:4px;">🔒 Confirm Login Password</div>
        <div style="font-size:11.5px; color:#d4aebc; text-align:center; margin:4px 0 12px 0;">सेव करने के लिए अपना रजिस्ट्रेशन वाला लॉगिन पासवर्ड डालें</div>
        <div class="bwd-pass-wrap">
          <input type="password" id="bwd-confirm-pass-inp" placeholder="Enter your login password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" onkeydown="if(event.key==='Enter'){event.preventDefault();window._bwdVerifyPass();}">
          <span style="cursor:pointer; font-size:18px;" onclick="const i=document.getElementById('bwd-confirm-pass-inp'); i.type=i.type==='password'?'text':'password';">👁️</span>
        </div>
        <div style="display:flex; gap:10px; margin-top:14px;">
          <button class="bwd-main-btn" style="margin:0; flex:1;" onclick="document.getElementById('bapu-wd-modal').style.display='none'">Cancel</button>
          <button id="bwd-confirm-pass-btn" class="bwd-main-btn ready" style="margin:0; flex:1;" onclick="window._bwdVerifyPass()">Confirm</button>
        </div>
      </div>
    `;
    wdModal.style.display = "flex";

    window._bwdVerifyPass = function () {
      if (checkingPass) return;
      const inp = document.getElementById("bwd-confirm-pass-inp");
      const btn = document.getElementById("bwd-confirm-pass-btn");
      const entered = normalizePass(inp ? inp.value : "");
      if (!entered) return bapuAlert("कृपया पासवर्ड डालें!");

      function setBusy(busy) {
        checkingPass = busy;
        if (btn) {
          btn.disabled = busy;
          btn.textContent = busy ? "Checking..." : "Confirm";
        }
      }

      function succeed() {
        setBusy(false);
        if (wdModal.style.display === "none") return;
        wdModal.style.display = "none";
        onVerified();
      }

      function fail(hasAnyStoredPass) {
        setBusy(false);
        if (wdModal.style.display === "none") return;
        if (!hasAnyStoredPass) {
          wdModal.style.display = "none";
          return onVerified();
        }
        bapuAlert("❌ गलत पासवर्ड! कृपया सही लॉगिन पासवर्ड डालें (👁️ दबाकर चेक करें)।");
      }

      setBusy(true);

      const candSet = new Set();
      const baseSession = extractSessionInfo();
      const matchSession = {
        rawPhone: (cachedKey && !String(cachedKey).includes("@")) ? String(cachedKey) : baseSession.rawPhone,
        clean10: normPhone((cachedUser && (cachedUser.phone || cachedUser.mobile)) || baseSession.clean10 || cachedKey || ""),
        uid: (cachedUser && cachedUser.uid !== undefined) ? String(cachedUser.uid).trim() : baseSession.uid,
        email: ((cachedUser && cachedUser.email) ? String(cachedUser.email).trim().toLowerCase() : baseSession.email)
      };

      collectPassCandidates(cachedUser, candSet);
      if (window.currentUser && scoreUserMatch(String(cachedKey || ""), window.currentUser, matchSession) > 0) {
        collectPassCandidates(window.currentUser, candSet);
      }

      matchesCandidateAsync(entered, candSet).then(function (ok) {
        if (ok) return succeed();
        if (typeof firebase === "undefined" || !firebase.database) {
          return fail(candSet.size > 0);
        }
        const db = firebase.database();

        const freshSingle = safeDbKey(cachedKey)
          ? db.ref("users/" + cachedKey).once("value").then(function (s) { return s.val(); }).catch(function () { return null; })
          : Promise.resolve(null);

        return freshSingle.then(function (freshUser) {
          if (freshUser && typeof freshUser === "object") {
            cachedUser = freshUser;
            collectPassCandidates(freshUser, candSet);
          }
          return matchesCandidateAsync(entered, candSet);
        }).then(function (ok2) {
          if (ok2) return succeed();
          return db.ref("users").once("value").then(function (snap) {
            const all = snap.val() || {};
            Object.keys(all).forEach(function (k) {
              const u = all[k];
              if (u && scoreUserMatch(k, u, matchSession) > 0) {
                collectPassCandidates(u, candSet);
              }
            });
            return matchesCandidateAsync(entered, candSet);
          }).then(function (ok3) {
            if (ok3) return succeed();
            return fail(candSet.size > 0);
          });
        });
      }).catch(function () {
        setBusy(false);
        bapuAlert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
      });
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
      }).catch(function () {
        bapuAlert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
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
    if (wdSubmitting) return;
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
    wdSubmitting = true;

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
      wdSubmitting = false;
      cachedUser.balance = newBal;
      if (window.currentUser) window.currentUser.balance = newBal;
      if (typeof window.updateAllBalanceDisplays === "function") window.updateAllBalanceDisplays();
      wdAmount = 0;
      bapuAlert("✅ विड्रॉल रिक्वेस्ट (" + orderNo + ") सबमिट हो गई है! जल्द ही पेमेंट भेज दिया जाएगा।");
      window.openWithdrawPage();
    }).catch(function () {
      wdSubmitting = false;
      bapuAlert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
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
        const myPhone10 = normPhone(u.phone || foundKey);
        const allW = root.withdrawals || {};
        const list = [];
        Object.keys(allW).forEach(function (k) {
          const w = allW[k] || {};
          const wPhone10 = normPhone(w.phone || "");
          if (
            String(w.phone) === String(u.phone || foundKey) ||
            String(w.user) === String(foundKey) ||
            (myPhone10 && wPhone10 && wPhone10 === myPhone10)
          ) {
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
      }, { loadWithdrawals: true });
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { lockInviteCodeField(true); patchGiftRedeem(); hookWithdraw(); });
  } else {
    lockInviteCodeField(true); patchGiftRedeem(); hookWithdraw();
  }
  setTimeout(function () { lockInviteCodeField(true); patchGiftRedeem(); hookWithdraw(); }, 900);
})();

/* =========================================================
   BAPU CLUB - WINGO V6 (EXACT index.html IDs + 10 ROWS + 00 + GLOW NUMBERS)
   ========================================================= */
(function () {
  const MAX_ROWS_PER_PAGE = 10;
  const FIFTEEN_MIN_MS = 15 * 60 * 1000;
  let isWingoPageOpen = false;
  let lastCdVisible = false;
  let lastCdSec = "";
  let lastTbodySig = "";
  let lastMyCardsSig = "";
  let lastMyPgText = "";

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
  document.addEventListener("touchstart", unlockAudio, { once: true, passive: true });
  document.addEventListener("click", unlockAudio, { once: true, passive: true });

  // 2. CSS: Colored Numbers aur Glowing Red-Pink Betting Box Countdown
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
      background: rgba(16, 2, 8, 0.78) !important;
      backdrop-filter: blur(2px) !important;
      -webkit-backdrop-filter: blur(2px) !important;
      border-radius: 14px !important;
      display: none;
      align-items: center !important;
      justify-content: center !important;
      gap: 16px !important;
      z-index: 999 !important;
      pointer-events: auto !important;
    }
    .bwg-cd-card {
      width: 112px;
      height: 154px;
      background: linear-gradient(180deg, #6e082c 0%, #26020e 52%, #59041c 100%);
      border: 2.5px solid #ff3b7a;
      border-radius: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 96px;
      font-weight: 900;
      line-height: 1;
      color: #ff477e;
      box-shadow:
        0 0 24px rgba(255, 42, 109, 0.8),
        0 10px 26px rgba(0, 0, 0, 0.85),
        inset 0 1px 14px rgba(255, 92, 147, 0.4);
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
    .bwg-cd-num {
      display: inline-block;
      padding: 0 6px;
      line-height: 1.05;
      background: linear-gradient(180deg, #ffd1e6 0%, #ff5c93 28%, #ff1e56 62%, #ff002b 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 0 10px rgba(255, 42, 109, 0.95)) drop-shadow(0 3px 8px rgba(0, 0, 0, 0.75));
    }
  `;
  const st = document.createElement("style");
  st.innerHTML = wgCss;
  document.head.appendChild(st);

  const cdBox = document.createElement("div");
  cdBox.id = "bwg-box-countdown";
  cdBox.innerHTML = `<div class="bwg-cd-card"><span class="bwg-cd-num">0</span></div><div class="bwg-cd-card"><span id="bwg-cd-sec" class="bwg-cd-num">5</span></div>`;

  function enforceWingoV6() {
    if (document.hidden) {
      isWingoPageOpen = false;
      return;
    }

    const wingoPage = document.getElementById("color-game-page");
    const isWingoVisible = Boolean(wingoPage && wingoPage.offsetParent !== null);
    isWingoPageOpen = isWingoVisible;

    if (!isWingoVisible) {
      if (lastCdVisible) {
        cdBox.style.display = "none";
        lastCdVisible = false;
      }
      if (!cdAudio.paused || cdAudioPlayedForRound) {
        cdAudio.pause();
        cdAudio.currentTime = 0;
        cdAudioPlayedForRound = false;
      }
      return;
    }

    // 1. Betting box ke andar 0 5 countdown attach karein
    const betPanel = document.getElementById("betting-controls-area");
    if (betPanel && cdBox.parentElement !== betPanel) {
      if (window.getComputedStyle(betPanel).position === "static") {
        betPanel.style.position = "relative";
      }
      betPanel.appendChild(cdBox);
    }

    // 2. Exact timer padhein (#timer-clock-text)
    const clockEl = document.getElementById("timer-clock-text");
    let foundTimerSec = -1;
    if (clockEl) {
      const cleanTime = (clockEl.textContent || "").replace(/\s+/g, "");
      const m = cleanTime.match(/^00:(\d{2})$/);
      if (m) foundTimerSec = Number(m[1]);
    }

    if (foundTimerSec >= 0 && foundTimerSec <= 5) {
      const sStr = String(foundTimerSec);
      if (sStr !== lastCdSec) {
        const secEl = cdBox.querySelector("#bwg-cd-sec");
        if (secEl) secEl.textContent = sStr;
        lastCdSec = sStr;
      }
      if (!lastCdVisible) {
        cdBox.style.display = "flex";
        lastCdVisible = true;
      }
      if (!cdAudioPlayedForRound) {
        cdAudioPlayedForRound = true;
        cdAudio.currentTime = 0;
        origAudioPlay.call(cdAudio).catch(function () {});
      }
    } else {
      if (lastCdVisible) {
        cdBox.style.display = "none";
        lastCdVisible = false;
      }
      if (foundTimerSec > 5) {
        cdAudioPlayedForRound = false;
      }
    }

    // 3. Game History: 10 rows + Original Colored Numbers (updates only when changed)
    const tbody = document.getElementById("game-his-tbody");
    if (tbody) {
      const rows = tbody.children;
      const len = rows.length;
      const r0 = len > 0 ? (rows[0].textContent || "").slice(0, 32) : "";
      const r1 = len > 1 ? (rows[1].textContent || "").slice(0, 32) : "";
      const sig = len + "|" + r0 + "|" + r1;
      if (sig !== lastTbodySig) {
        lastTbodySig = sig;
        for (let i = 0; i < len; i++) {
          const row = rows[i];
          const tDisp = i < MAX_ROWS_PER_PAGE ? "" : "none";
          if (row.style.display !== tDisp) row.style.display = tDisp;
          const numTd = row.children[1];
          if (numTd) {
            const n = (numTd.textContent || "").trim();
            if (numTd.getAttribute("data-bwg-num") !== n) {
              numTd.setAttribute("data-bwg-num", n);
              numTd.classList.remove("bwg-num-red", "bwg-num-green", "bwg-num-zero", "bwg-num-five");
              if (n === "0") numTd.classList.add("bwg-num-zero");
              else if (n === "5") numTd.classList.add("bwg-num-five");
              else if (n === "2" || n === "4" || n === "6" || n === "8") numTd.classList.add("bwg-num-red");
              else if (/^[1379]$/.test(n)) numTd.classList.add("bwg-num-green");
            }
          }
        }
      }
    }

    // 4. My History: 10 rows + "last 15 minutes" text (no innerHTML wipe) + 1/50
    const myCards = document.getElementById("my-his-cards-list");
    if (myCards) {
      const items = myCards.children;
      const mLen = items.length;
      const mSig = mLen + "|" + (mLen === 0 ? (myCards.textContent || "").slice(0, 60) : (items[0].textContent || "").slice(0, 32));
      if (mSig !== lastMyCardsSig) {
        lastMyCardsSig = mSig;
        if (window.NodeFilter && document.createTreeWalker) {
          const walker = document.createTreeWalker(myCards, NodeFilter.SHOW_TEXT, null, false);
          let node;
          while ((node = walker.nextNode())) {
            if (node.nodeValue && node.nodeValue.indexOf("last 5 minutes") !== -1) {
              node.nodeValue = node.nodeValue.replace(/last 5 minutes/g, "last 15 minutes");
            }
          }
        }
        for (let i = 0; i < mLen; i++) {
          const tDisp = i < MAX_ROWS_PER_PAGE ? "" : "none";
          if (items[i].style.display !== tDisp) items[i].style.display = tDisp;
        }
      }
    }

    const myPg = document.getElementById("my-page-disp");
    if (myPg) {
      const pt = (myPg.textContent || "").trim();
      if (pt === "1/1" && lastMyPgText !== "1/50") {
        myPg.textContent = "1/50";
        lastMyPgText = "1/50";
      } else {
        lastMyPgText = pt;
      }
    }
  }

  function cleanOldBetHistory() {
    if (document.hidden) return;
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

  setInterval(enforceWingoV6, 250);
  setInterval(cleanOldBetHistory, 30000);
})();

/* === Fixed Bottom Nav & Home-Only Header Fix (Smooth Optimized) === */
(function () {
    if (window._bapuLayoutFixLoaded) return;
    window._bapuLayoutFixLoaded = true;

    var cachedNav = null;
    var navOrigParent = null;
    var navOrigDisplay = '';
    var navMoved = false;
    var cachedHeader = null;
    var headerOrigDisplay = '';
    var cachedHomeMarker = null;
    var cachedBot = null;
    var origBodyPadBottom = null;

    var lastNavShow = null;
    var lastHeaderShow = null;
    var lastBodyPad = null;
    var lastBotBottom = null;
    var lastNavSearchAt = 0;
    var lastHeaderSearchAt = 0;
    var lastMarkerSearchAt = 0;
    var lastBotSearchAt = 0;

    function isIgnoredContainer(el) {
        if (!el || !el.closest) return false;
        return !!(el.closest('#color-game-page') || el.closest('#admin-panel-view') || el.closest('#dragon-assistant-view'));
    }

    function isElemVisible(el) {
        if (!el) return false;
        var p = el;
        while (p && p !== document.documentElement) {
            var cs = window.getComputedStyle(p);
            if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
                return false;
            }
            p = p.parentElement;
        }
        var r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
    }

    function hasAllNavWords(el) {
        var t = (el.textContent || '').toLowerCase();
        return t.indexOf('home') !== -1 &&
               t.indexOf('activity') !== -1 &&
               t.indexOf('promotion') !== -1 &&
               t.indexOf('wallet') !== -1 &&
               t.indexOf('account') !== -1;
    }

    function hasFixedTrap(el) {
        var p = el.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
            var cs = window.getComputedStyle(p);
            if ((cs.transform && cs.transform !== 'none') ||
                (cs.filter && cs.filter !== 'none') ||
                (cs.perspective && cs.perspective !== 'none') ||
                (cs.backdropFilter && cs.backdropFilter !== 'none') ||
                (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none') ||
                (cs.contain && (cs.contain.indexOf('paint') !== -1 || cs.contain.indexOf('layout') !== -1))) {
                return true;
            }
            p = p.parentElement;
        }
        return false;
    }

    function findBottomNav() {
        var list = document.querySelectorAll('nav, footer, div, section, ul');
        var best = null;
        var bestLen = Infinity;

        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (el === document.body || el === document.documentElement || isIgnoredContainer(el)) continue;
            if (!hasAllNavWords(el)) continue;
            var txt = (el.textContent || '').trim();
            if (txt.length > 180) continue;
            var low = txt.toLowerCase();
            if (low.indexOf('popular games') !== -1 || low.indexOf("today's bonus") !== -1 || low.indexOf('live winners') !== -1) continue;
            var r = el.getBoundingClientRect();
            if (r.height < 35 || r.height > 150 || r.width < window.innerWidth * 0.6) continue;
            if (txt.length < bestLen) {
                bestLen = txt.length;
                best = el;
            }
        }

        if (!best) return null;
        var p = best.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
            if (p.children.length === 1) {
                var pr = p.getBoundingClientRect();
                var pt = (p.textContent || '').trim();
                if (pr.height >= 35 && pr.height <= 150 && pt.length < 180) {
                    best = p;
                    p = p.parentElement;
                    continue;
                }
            }
            break;
        }
        return best;
    }

    function findTopHeader() {
        var list = document.querySelectorAll('header, div, section, nav');
        var best = null;
        var bestLen = Infinity;

        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (el === document.body || el === document.documentElement || el === cachedNav || isIgnoredContainer(el)) continue;
            if (cachedNav && (cachedNav.contains(el) || el.contains(cachedNav))) continue;
            var txt = (el.textContent || '').trim();
            if (txt.length > 120 || txt.indexOf('₹') === -1 || txt.toLowerCase().indexOf('admin') === -1) continue;
            var low = txt.toLowerCase();
            if (low.indexOf('popular games') !== -1 || low.indexOf("today's bonus") !== -1 || low.indexOf('deposit bonus') !== -1) continue;
            var r = el.getBoundingClientRect();
            if (r.height < 30 || r.height > 115 || r.width < window.innerWidth * 0.65) continue;
            if (txt.length < bestLen) {
                bestLen = txt.length;
                best = el;
            }
        }

        if (!best) return null;
        var p = best.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
            if (cachedNav && (p === cachedNav || p.contains(cachedNav))) break;
            var pt = (p.textContent || '').trim();
            var pr = p.getBoundingClientRect();
            if (pt.length < 120 && pr.height >= 30 && pr.height <= 115 && p.children.length <= 8) {
                best = p;
                p = p.parentElement;
            } else {
                break;
            }
        }
        return best;
    }

    function findHomeMarker() {
        var list = document.querySelectorAll('h1, h2, h3, h4, div, span, p');
        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (isIgnoredContainer(el)) continue;
            var txt = (el.textContent || '').trim();
            if (txt.length > 60) continue;
            var low = txt.toLowerCase();
            if (low.indexOf('popular games') !== -1 || low.indexOf('live winners feed') !== -1) {
                if (el.children.length <= 2) return el;
            }
        }
        return null;
    }

    function lockNav(nav) {
        if (!navOrigParent) {
            navOrigParent = nav.parentElement;
            navOrigDisplay = window.getComputedStyle(nav).display || 'flex';
            if (navOrigDisplay === 'none') navOrigDisplay = 'flex';
        }

        if (!navMoved && hasFixedTrap(nav)) {
            var csBefore = window.getComputedStyle(nav);
            var saved = {
                bgImage: csBefore.backgroundImage,
                bgColor: csBefore.backgroundColor,
                borderTop: csBefore.borderTop,
                borderRadius: csBefore.borderRadius,
                padding: csBefore.padding,
                alignItems: csBefore.alignItems,
                justifyContent: csBefore.justifyContent,
                display: csBefore.display === 'none' ? navOrigDisplay : csBefore.display
            };
            document.body.appendChild(nav);
            navMoved = true;
            nav._bapuNavLocked = false;
            var csAfter = window.getComputedStyle(nav);
            if (csAfter.display !== saved.display) nav.style.setProperty('display', saved.display, 'important');
            if (csAfter.backgroundImage === 'none' && saved.bgImage && saved.bgImage !== 'none') {
                nav.style.setProperty('background-image', saved.bgImage, 'important');
            }
            if (csAfter.backgroundColor === 'rgba(0, 0, 0, 0)' && saved.bgColor !== 'rgba(0, 0, 0, 0)') {
                nav.style.setProperty('background-color', saved.bgColor, 'important');
            }
            if (saved.alignItems) nav.style.setProperty('align-items', saved.alignItems, 'important');
            if (saved.justifyContent) nav.style.setProperty('justify-content', saved.justifyContent, 'important');
            if (saved.borderRadius) nav.style.setProperty('border-radius', saved.borderRadius, 'important');
            if (saved.borderTop) nav.style.setProperty('border-top', saved.borderTop, 'important');
            if (saved.padding) nav.style.setProperty('padding', saved.padding, 'important');
        }

        if (!nav._bapuNavLocked || nav.style.position !== 'fixed') {
            nav.style.setProperty('position', 'fixed', 'important');
            nav.style.setProperty('bottom', '0px', 'important');
            nav.style.setProperty('left', '50%', 'important');
            nav.style.setProperty('right', 'auto', 'important');
            nav.style.setProperty('transform', 'translateX(-50%)', 'important');
            nav.style.setProperty('width', '100%', 'important');
            nav.style.setProperty('max-width', '480px', 'important');
            nav.style.setProperty('box-sizing', 'border-box', 'important');
            nav.style.setProperty('z-index', '9998', 'important');
            nav.style.setProperty('overflow', 'visible', 'important');
            nav.style.setProperty('margin', '0', 'important');
            nav._bapuNavLocked = true;
        }
    }

    function nudgeFloatingBot(nav, now, force) {
        if (cachedBot && !document.body.contains(cachedBot)) {
            cachedBot = null;
            lastBotBottom = null;
        }
        if (!cachedBot && (force || now - lastBotSearchAt > 2000)) {
            lastBotSearchAt = now;
            var list = document.querySelectorAll('div, button, a');
            for (var i = 0; i < list.length; i++) {
                var el = list[i];
                if (el === nav || (nav && nav.contains(el))) continue;
                var cs = window.getComputedStyle(el);
                if (cs.position !== 'fixed') continue;
                var r = el.getBoundingClientRect();
                if (r.width >= 40 && r.width <= 85 && r.height >= 40 && r.height <= 85 &&
                    r.right >= window.innerWidth - 45 && (window.innerHeight - r.bottom) < 92) {
                    cachedBot = el;
                    break;
                }
            }
        }
        if (cachedBot && lastBotBottom !== '96px') {
            cachedBot.style.setProperty('bottom', '96px', 'important');
            lastBotBottom = '96px';
        }
    }

    function applyFixes(force) {
        if (!document.body || document.hidden) return;
        var now = Date.now();
        if (origBodyPadBottom === null) {
            origBodyPadBottom = document.body.style.paddingBottom || '';
        }

        if (cachedNav && !document.body.contains(cachedNav)) {
            cachedNav = null;
            navOrigParent = null;
            navMoved = false;
            lastNavShow = null;
        }
        if (cachedHeader && !document.body.contains(cachedHeader)) {
            cachedHeader = null;
            lastHeaderShow = null;
        }
        if (cachedHomeMarker && !document.body.contains(cachedHomeMarker)) {
            cachedHomeMarker = null;
        }

        if (!cachedNav && (force || now - lastNavSearchAt > 1200)) {
            lastNavSearchAt = now;
            cachedNav = findBottomNav();
        }
        if (!cachedHeader && (force || now - lastHeaderSearchAt > 1200)) {
            lastHeaderSearchAt = now;
            cachedHeader = findTopHeader();
        }
        if (!cachedHomeMarker && (force || now - lastMarkerSearchAt > 1200)) {
            lastMarkerSearchAt = now;
            cachedHomeMarker = findHomeMarker();
        }

        if (cachedNav) {
            lockNav(cachedNav);
            var showNav = navMoved ? isElemVisible(navOrigParent) : isElemVisible(cachedNav);
            if (navMoved && showNav !== lastNavShow) {
                cachedNav.style.setProperty('display', showNav ? navOrigDisplay : 'none', 'important');
                lastNavShow = showNav;
            }
            if (showNav) {
                if (lastBodyPad !== '105px') {
                    document.body.style.setProperty('padding-bottom', '105px', 'important');
                    lastBodyPad = '105px';
                }
                nudgeFloatingBot(cachedNav, now, force);
            } else if (lastBodyPad !== origBodyPadBottom) {
                document.body.style.paddingBottom = origBodyPadBottom;
                lastBodyPad = origBodyPadBottom;
            }
        }

        if (cachedHeader && cachedHomeMarker) {
            if (!headerOrigDisplay) {
                var hd = window.getComputedStyle(cachedHeader).display;
                headerOrigDisplay = (hd && hd !== 'none') ? hd : 'flex';
            }
            var showHdr = isElemVisible(cachedHomeMarker);
            if (showHdr !== lastHeaderShow) {
                cachedHeader.style.setProperty('display', showHdr ? headerOrigDisplay : 'none', 'important');
                lastHeaderShow = showHdr;
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { applyFixes(true); });
    } else {
        applyFixes(true);
    }
    window.addEventListener('load', function () { applyFixes(true); });
    document.addEventListener('click', function () {
        setTimeout(function () { applyFixes(true); }, 40);
        setTimeout(function () { applyFixes(true); }, 180);
    }, { passive: true });
    setInterval(function () { applyFixes(false); }, 450);
})();
