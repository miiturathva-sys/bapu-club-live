/* =========================================================
   BAPU CLUB - EXTRA PRO FIXES (extra-pro.js)
   Connects Gift Box directly to Admin Panel Firebase Codes
   ========================================================= */
(function () {
  function patchGiftRedeem() {
    if (typeof window.openGiftModal !== "function" || window._bapuGiftPatched) return;
    window._bapuGiftPatched = true;

    const origOpenGift = window.openGiftModal;
    window.openGiftModal = function () {
      origOpenGift();

      // Admin Panel के असली Firebase कोड्स चेक करने वाला नया फ़ंक्शन
      setTimeout(function () {
        window._redeemBapuGift = function () {
          const inp = document.getElementById("bfp-gift-code-inp");
          const rawCode = (inp && inp.value ? inp.value : "").trim();
          const code = rawCode.toUpperCase();
          if (!code) return alert("कृपया सही Gift Code डालें!");

          if (typeof firebase === "undefined" || !firebase.database) {
            return alert("सिस्टम लोड हो रहा है, कृपया 2 सेकंड बाद कोशिश करें।");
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
          db.ref().once("value").then(function (rootSnap) {
            const root = rootSnap.val() || {};
            const allUsers = root.users || {};

            // 1. यूज़र ढूँढें
            let foundKey = null;
            let u = null;
            Object.keys(allUsers).forEach(function (k) {
              const obj = allUsers[k] || {};
              if ((phone && (k === phone || obj.phone === phone)) || (myUid && String(obj.uid) === String(myUid))) {
                foundKey = k;
                u = obj;
              }
            });
            if (!foundKey || !u) return alert("कृपया पहले लॉगिन करें।");

            const fbClaims = u.giftClaims || {};
            if (fbClaims[code] || fbClaims[rawCode]) {
              return alert("आप यह Gift Code पहले ही इस्तेमाल कर चुके हैं!");
            }

            // 2. Admin Panel के सभी संभावित Firebase पाथ से कोड ढूँढें
            let amt = 0;
            const defaultCodes = { "BAPU50": 50, "BAPU100": 100, "VIP2027": 200 };
            if (defaultCodes[code]) amt = defaultCodes[code];

            const pools = [
              root.giftCodes,
              root.gift_codes,
              root.giftcodes,
              root.redemptionCodes,
              root.admin && root.admin.giftCodes,
              root.settings && root.settings.giftCodes
            ];

            pools.forEach(function (pool) {
              if (!pool || amt > 0) return;
              Object.keys(pool).forEach(function (k) {
                const item = pool[k];
                if (!item) return;
                const kUp = String(k).trim().toUpperCase();
                const cUp = item && item.code ? String(item.code).trim().toUpperCase() : "";
                if (kUp === code || cUp === code) {
                  if (typeof item === "number") {
                    amt = item;
                  } else if (typeof item === "object") {
                    if (item.active === false || item.status === "inactive" || item.used === true) return;
                    amt = Number(item.amount || item.amt || item.value || item.reward || 0);
                  }
                }
              });
            });

            if (!amt || amt <= 0) {
              return alert("यह Gift Code गलत या एक्सपायर हो चुका है!");
            }

            // 3. असली वॉलेट में पैसे जोड़ें
            const newBal = Number(u.balance || 0) + Number(amt);
            const updates = { balance: newBal };
            updates["giftClaims/" + code] = true;

            db.ref("users/" + foundKey).update(updates).then(function () {
              if (window.currentUser) window.currentUser.balance = newBal;
              if (typeof window.updateAllBalanceDisplays === "function") {
                window.updateAllBalanceDisplays();
              }
              try {
                const used = JSON.parse(localStorage.getItem("bapu_gift_hist") || "[]");
                used.unshift({ code: code, amt: amt, time: new Date().toLocaleString() });
                localStorage.setItem("bapu_gift_hist", JSON.stringify(used));
              } catch (e) {}

              alert("🎉 बधाई हो! ₹" + amt + " Gift आपके वॉलेट में जुड़ गए हैं!");
              window.openGiftModal();
            });
          }).catch(function () {
            alert("नेटवर्क एरर, कृपया दोबारा कोशिश करें।");
          });
        };
      }, 150);
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", patchGiftRedeem);
  } else {
    patchGiftRedeem();
  }
  setTimeout(patchGiftRedeem, 1000);
})();
