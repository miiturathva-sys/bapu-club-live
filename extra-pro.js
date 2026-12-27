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
