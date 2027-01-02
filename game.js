/* =========================================================
   BAPU CLUB - MASTER GAME ENGINE (game.js)
   Includes: Syntax Fix, Deposit/Withdraw Admin Sync,
   Performance Optimization & BAPU_GAME_HOOKS Plugin System
   ========================================================= */

window.BAPU_GAME_HOOKS = window.BAPU_GAME_HOOKS || {
    afterInit: [],
    onDepositSubmit: [],
    onWithdrawSubmit: [],
    onAdminOpen: [],
    onRoundResult: []
};

function runBapuHook(name, payload) {
    try {
        var list = (window.BAPU_GAME_HOOKS && window.BAPU_GAME_HOOKS[name]) || [];
        for (var i = 0; i < list.length; i++) {
            if (typeof list[i] === 'function') list[i](payload);
        }
    } catch (e) {}
}

function safeSetItem(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { window._memStorage = window._memStorage || {}; window._memStorage[key] = value; }
}
function safeGetItem(key) {
    try { return localStorage.getItem(key); } catch (e) { window._memStorage = window._memStorage || {}; return window._memStorage[key] || null; }
}
function safeRemoveItem(key) {
    try { localStorage.removeItem(key); } catch (e) { window._memStorage = window._memStorage || {}; delete window._memStorage[key]; }
}

document.addEventListener("visibilitychange", function() {
    if (document.hidden && audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend();
    }
});

function isWingoGameScreenActive() {
    var colorPage = document.getElementById('color-game-page');
    return !document.hidden && colorPage && (window.getComputedStyle(colorPage).display === 'flex');
}

function isDragonScreenActive() {
    var dragonPage = document.getElementById('dragon-assistant-view');
    return !document.hidden && dragonPage && (window.getComputedStyle(dragonPage).display === 'flex');
}

const BAPU_LIVE_URL = "https://bapuu-club.vercel.app";
const BAPU_TELEGRAM_URL = "https://t.me/+yNoqV4-94ck2ZTg1";

const firebaseConfig = {
    apiKey: "AIzaSyBjLNGEZpPS18R5Ddl-JAATzzONL7iYYyA",
    authDomain: "bapu-club.firebaseapp.com",
    projectId: "bapu-club",
    storageBucket: "bapu-club.firebasestorage.app",
    messagingSenderId: "714156575642",
    appId: "1:714156575642:web:ceb396071abaa19b5f8823",
    measurementId: "G-BW9T2H6B32",
    databaseURL: "https://bapu-club-default-rtdb.firebaseio.com"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

var BapuMemberCount = 1;
var currentLoggedInUserPhone = "";
var currentLoggedInUserName = "MEMBERNNGT6V0W";
var currentUserUid = "1791908";
var currentUserLastLogin = "2026-08-15 00:00:00";
var currentUserInviteCode = "";
var currentUserDataCache = {};
var userWalletBalance = 0.03;
var realUpiID = "rm7960504@oksbi";
var selectedPayMethodName = "Google Pay";
var adminHouseProfit = 0.00;
var autoWinningSystemActive = false;
var currentAppLang = "English";

var activeTimeMode = 30;
var adminActiveTimeMode = 30;
var timerInterval = null;
var arQrCodeInstance = null;

var currentGamePage = 1;
var currentChartPage = 1;
var currentMyPage = 1;
const pageSize = 10;

var selectedTarget = "";
var baseAmount = 1;
var selectedQty = 1;
var activeMultiplier = 1;

var resultAutoCloseTimer = null;
var resultAutoCloseEnabled = true;

let audioCtx = null;
function getAudioContext() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playExactTickSound() {
    try {
        const ctx = getAudioContext();
        const time = ctx.currentTime;
        const snapOsc = ctx.createOscillator();
        const snapGain = ctx.createGain();
        snapOsc.type = 'triangle';
        snapOsc.frequency.setValueAtTime(800, time);
        snapOsc.frequency.exponentialRampToValueAtTime(120, time + 0.015);
        snapGain.gain.setValueAtTime(0.6, time);
        snapGain.gain.exponentialRampToValueAtTime(0.001, time + 0.015);
        snapOsc.connect(snapGain);
        snapGain.connect(ctx.destination);
        snapOsc.start(time);
        snapOsc.stop(time + 0.015);

        const bodyOsc = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        bodyOsc.type = 'sine';
        bodyOsc.frequency.setValueAtTime(420, time);
        bodyOsc.frequency.exponentialRampToValueAtTime(140, time + 0.05);
        bodyGain.gain.setValueAtTime(0.8, time);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
        bodyOsc.connect(bodyGain);
        bodyGain.connect(ctx.destination);
        bodyOsc.start(time);
        bodyOsc.stop(time + 0.05);
    } catch(e) {}
}

function playExactEndSound() {
    try {
        const ctx = getAudioContext();
        const time = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, time);
        osc.frequency.exponentialRampToValueAtTime(80, time + 0.07);
        gain.gain.setValueAtTime(0.5, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.07);
    } catch(e) {}
}

function getRandomResultNumberForPeriod(periodVal, sec) {
    var str = String(periodVal) + "_" + String(sec);
    var hash = 2166136261;
    for (var i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    hash ^= hash >>> 16;
    hash = Math.imul(hash, 2246822507);
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 3266489909);
    hash ^= hash >>> 16;
    return Math.abs(hash) % 10;
}

function getGlobalPeriodAndFullHistory(sec) {
    var now = new Date();
    var yyyy = now.getUTCFullYear();
    var mm = String(now.getUTCMonth() + 1).padStart(2, '0');
    var dd = String(now.getUTCDate()).padStart(2, '0');
    var totalSeconds = (now.getUTCHours() * 3600) + (now.getUTCMinutes() * 60) + now.getUTCSeconds();
    
    var currentRoundIndex = Math.floor(totalSeconds / sec) + 1;
    var currentPeriod = parseInt(`${yyyy}${mm}${dd}${sec}${String(currentRoundIndex).padStart(4, '0')}`);
    var remaining = sec - (totalSeconds % sec);

    var continuousHistory = [];
    for (var i = 1; i <= 500; i++) {
        var pastIndex = currentRoundIndex - i;
        var dayOffset = 0;
        var maxDayRounds = Math.floor(86400 / sec);
        var adjustedIndex = pastIndex;
        while (adjustedIndex <= 0) {
            dayOffset++;
            adjustedIndex += maxDayRounds;
        }
        var dObj = new Date(now.getTime() - (dayOffset * 86400000));
        var pY = dObj.getUTCFullYear();
        var pM = String(dObj.getUTCMonth() + 1).padStart(2, '0');
        var pD = String(dObj.getUTCDate()).padStart(2, '0');

        var pastPeriod = parseInt(`${pY}${pM}${pD}${sec}${String(adjustedIndex).padStart(4, '0')}`);
        var randomNum = getRandomResultNumberForPeriod(pastPeriod, sec);
        var color = (randomNum === 0 || randomNum === 5) ? 'Violet' : (randomNum % 2 === 0 ? 'Red' : 'Green');
        var bs = randomNum >= 5 ? 'Big' : 'Small';

        continuousHistory.push({
            period: pastPeriod,
            number: randomNum,
            bs: bs,
            color: color
        });
    }

    return {
        period: currentPeriod,
        remaining: remaining,
        history: continuousHistory
    };
}

var init30 = getGlobalPeriodAndFullHistory(30);
var init60 = getGlobalPeriodAndFullHistory(60);
var init180 = getGlobalPeriodAndFullHistory(180);
var init300 = getGlobalPeriodAndFullHistory(300);

var modeData = {
    30: { period: init30.period, remaining: init30.remaining, gameHis: init30.history, myHis: [], forced: null, autoPredNum: getRandomResultNumberForPeriod(init30.period, 30), lastProcessedPeriod: 0 },
    60: { period: init60.period, remaining: init60.remaining, gameHis: init60.history, myHis: [], forced: null, autoPredNum: getRandomResultNumberForPeriod(init60.period, 60), lastProcessedPeriod: 0 },
    180: { period: init180.period, remaining: init180.remaining, gameHis: init180.history, myHis: [], forced: null, autoPredNum: getRandomResultNumberForPeriod(init180.period, 180), lastProcessedPeriod: 0 },
    300: { period: init300.period, remaining: init300.remaining, gameHis: init300.history, myHis: [], forced: null, autoPredNum: getRandomResultNumberForPeriod(init300.period, 300), lastProcessedPeriod: 0 }
};

function getFormattedDateTime() {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var hh = String(now.getHours()).padStart(2, '0');
    var min = String(now.getMinutes()).padStart(2, '0');
    var ss = String(now.getSeconds()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

function getTodayDateStr() {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function generateUniqueInviteCode(phone) {
    var tail = String(phone || "9999").slice(-4);
    var rand6 = String(Math.floor(100000 + Math.random() * 900000));
    return rand6 + tail;
}

function ensureUserInviteCode(phone, existingCode) {
    if (existingCode && String(existingCode).length >= 6) {
        currentUserInviteCode = String(existingCode);
        db.ref('inviteCodes/' + currentUserInviteCode).set(phone);
    } else {
        currentUserInviteCode = generateUniqueInviteCode(phone);
        db.ref('users/' + phone + '/myInviteCode').set(currentUserInviteCode);
        db.ref('inviteCodes/' + currentUserInviteCode).set(phone);
    }
    var codeEl = document.getElementById('promo-my-invite-code');
    if (codeEl) codeEl.innerText = currentUserInviteCode;
}

function getUrlInviteParam() {
    try {
        var params = new URLSearchParams(window.location.search);
        return params.get('invite') || params.get('r_code') || params.get('code') || "";
    } catch (e) {
        return "";
    }
}

function cleanExpiredMyHistory() {
    var nowTs = Date.now();
    var fiveMinMs = 5 * 60 * 1000;
    var removedAny = false;

    [30, 60, 180, 300].forEach(sec => {
        var beforeLen = modeData[sec].myHis.length;
        modeData[sec].myHis = modeData[sec].myHis.filter(item => {
            if (!item.createdAt) return true;
            return (nowTs - item.createdAt) < fiveMinMs;
        });
        if (modeData[sec].myHis.length !== beforeLen && sec === activeTimeMode) {
            removedAny = true;
        }
    });

    if (removedAny) {
        renderMyHistory();
        if (isDragonScreenActive()) renderDragonMyBet();
    }
}

function syncGlobalDataAndRules() {
    if (window._bapuGlobalRulesAttached) return;
    window._bapuGlobalRulesAttached = true;

    [30, 60, 180, 300].forEach(sec => {
        db.ref('forcedResults/' + sec).on('value', (snap) => {
            modeData[sec].forced = snap.exists() ? snap.val() : null;
        });
    });

    db.ref('houseProfit').on('value', (snap) => {
        if(snap.exists()) {
            adminHouseProfit = snap.val();
            var pEl = document.getElementById('admin-profit-total');
            if(pEl) pEl.innerText = "₹ " + adminHouseProfit.toFixed(2);
        }
    });

    db.ref('autoSystemActive').on('value', (snap) => {
        if(snap.exists()) {
            autoWinningSystemActive = snap.val();
            var toggleEl = document.getElementById('auto-system-toggle');
            if(toggleEl) toggleEl.checked = autoWinningSystemActive;
            var statusText = document.getElementById('auto-status-text');
            if(statusText) {
                statusText.innerText = autoWinningSystemActive ? "Status: ON (0-9 Least Amount Number Randomizer Active)" : "Status: OFF (Random / Forced Mode Active)";
            }
        }
    });
}

function toggleAutoSystemStatus(el) {
    autoWinningSystemActive = el.checked;
    db.ref('autoSystemActive').set(autoWinningSystemActive);
    var statusText = document.getElementById('auto-status-text');
    if(statusText) {
        statusText.innerText = autoWinningSystemActive ? "Status: ON (0-9 Least Amount Number Randomizer Active)" : "Status: OFF (Random / Forced Mode Active)";
    }
}

function triggerPWAInstall() {
    window.location.href = BAPU_LIVE_URL;
}

function cleanNum(str) { return String(str || '').replace(/\D/g, '').trim(); }
function cleanStr(str) { return String(str || '').trim(); }

function isValidUtrFormat(utr) {
    if (!/^\d{12}$/.test(utr)) return false;
    if (/^(\d)\1{11}$/.test(utr)) return false;
    return new Set(utr.split("")).size >= 3;
}

function togglePassVisibility(inputId) {
    var input = document.getElementById(inputId);
    input.type = (input.type === "password") ? "text" : "password";
}

function updateInviteCodeDisplay() {
    var invEl = document.getElementById('reg-invite');
    if (!invEl) return;
    var urlCode = getUrlInviteParam();
    if (urlCode) {
        invEl.value = urlCode;
    }
}

function updateAllBalanceDisplays() {
    var formattedBal = "₹ " + userWalletBalance.toFixed(2);
    var rawBal = userWalletBalance.toFixed(2);
    
    var topEl = document.getElementById('top-bal-text');
    if (topEl) topEl.innerText = formattedBal;

    var wingoEl = document.getElementById('wingo-bal-display');
    if (wingoEl) wingoEl.innerText = formattedBal;
    
    var accBal = document.getElementById('acc-total-bal');
    if (accBal) accBal.innerText = "₹" + rawBal;
    
    var depBal = document.getElementById('dep-card-bal');
    if (depBal) depBal.innerHTML = rawBal + ' <span style="font-size:16px; cursor:pointer;" onclick="updateAllBalanceDisplays()">🔄</span>';
    
    var withBal = document.getElementById('with-card-bal');
    if (withBal) withBal.innerHTML = rawBal + ' 🔄';

    var wPageBal = document.getElementById('wallet-page-bal');
    if (wPageBal) wPageBal.innerText = "₹" + rawBal;

    var wMainBal = document.getElementById('wallet-main-bal');
    if (wMainBal) wMainBal.innerText = "₹" + rawBal;

    var wgWingo = document.getElementById('wg-bal-wingo');
    if (wgWingo) wgWingo.innerText = rawBal;
}

function goToAuthPage(mode) {
    hideAllMainPages();
    document.getElementById('splash-page').style.display = 'none';
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    document.getElementById('auth-page').style.display = 'flex';
    updateInviteCodeDisplay();
    if (mode === 'login') { switchToLogin(); } else { switchToRegister(); }
}

function showSplashPage() {
    goToAuthPage('register');
}

function handleLogout() {
    safeRemoveItem('bapu_logged_phone');
    currentLoggedInUserPhone = "";
    currentLoggedInUserName = "MEMBERNNGT6V0W";
    currentUserUid = "1791908";
    currentUserInviteCode = "";
    currentUserDataCache = {};
    userWalletBalance = 0.03;
    updateAllBalanceDisplays();
    goToAuthPage('login');
}

function switchToRegister() {
    document.getElementById('auth-banner-title').innerText = "Register";
    document.getElementById('form-register-view').style.display = "block";
    document.getElementById('form-login-view').style.display = "none";
}

function switchToLogin() {
    document.getElementById('auth-banner-title').innerText = "Log in";
    document.getElementById('form-register-view').style.display = "none";
    document.getElementById('form-login-view').style.display = "block";
}

function switchAuthTab(type) {
    document.querySelectorAll('.auth-tab-item').forEach(t => t.classList.remove('active'));
    if (type === 'phone') { document.getElementById('tab-phone').classList.add('active'); }
    else { document.getElementById('tab-email').classList.add('active'); }
}

function handleRegister() {
    var phone = cleanNum(document.getElementById('reg-phone').value);
    var pass = cleanStr(document.getElementById('reg-pass').value);
    var confirmPass = cleanStr(document.getElementById('reg-confirm-pass').value);
    var enteredInviteCode = cleanStr(document.getElementById('reg-invite').value);

    if (phone.length < 10) { alert("कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें!"); return; }
    if (!pass || pass.length < 1) { alert("कृपया पासवर्ड दर्ज करें!"); return; }
    if (pass !== confirmPass) { alert("पासवर्ड मेल नहीं खा रहे हैं!"); return; }

    db.ref('memberCount').once('value').then((countSnap) => {
        if (countSnap.exists()) { BapuMemberCount = countSnap.val(); }

        db.ref('users/' + phone).once('value').then((snapshot) => {
            if (snapshot.exists()) {
                alert("यह मोबाइल नंबर पहले से रजिस्टर्ड है! कृपया लॉगिन करें।");
                switchToLogin();
            } else {
                var generatedUid = String(1791900 + BapuMemberCount);
                var loginTime = getFormattedDateTime();
                var myNewCode = generateUniqueInviteCode(phone);

                var newUserObj = { 
                    phone: phone, 
                    pass: pass, 
                    memberId: "MEMBER" + phone.slice(-4), 
                    uid: generatedUid, 
                    lastLogin: loginTime,
                    registeredDate: getTodayDateStr(),
                    myInviteCode: myNewCode,
                    referredByCode: enteredInviteCode || "",
                    balance: 0.03,
                    totalBet: 0,
                    weeklyBet: 0,
                    totalBonus: 0,
                    todayBonus: 0,
                    todayBonusDate: getTodayDateStr(),
                    totalCommission: 0,
                    yesterdayCommission: 0,
                    totalDeposit: 0,
                    firstDepositDone: false
                };

                db.ref('users/' + phone).set(newUserObj).then(() => {
                    db.ref('memberCount').set(BapuMemberCount + 1);
                    db.ref('inviteCodes/' + myNewCode).set(phone);

                    if (enteredInviteCode) {
                        db.ref('inviteCodes/' + enteredInviteCode).once('value').then((invSnap) => {
                            if (invSnap.exists()) {
                                var refPhone = invSnap.val();
                                if (refPhone && refPhone !== phone) {
                                    db.ref('users/' + phone + '/referredByPhone').set(refPhone);
                                    db.ref('referrals/' + refPhone + '/' + phone).set({
                                        phone: phone,
                                        uid: generatedUid,
                                        level: 1,
                                        depositAmount: 0,
                                        commission: 0,
                                        date: getTodayDateStr()
                                    });
                                }
                            }
                        });
                    }

                    safeSetItem('bapu_logged_phone', phone);
                    currentLoggedInUserPhone = phone;
                    currentLoggedInUserName = newUserObj.memberId;
                    currentUserUid = newUserObj.uid;
                    currentUserLastLogin = newUserObj.lastLogin;
                    currentUserInviteCode = myNewCode;
                    currentUserDataCache = newUserObj;
                    userWalletBalance = 0.03;

                    attachUserRealtimeListeners(phone);
                    updateAccountProfileUI();
                    checkAndGrantAdminAccess(phone);
                    openGameWithWelcomePopup();
                }).catch((err) => {
                    alert("रजिस्ट्रेशन में एरर आई: " + err.message);
                });
            }
        });
    });
}

function attachUserRealtimeListeners(phone) {
    db.ref('users/' + phone).on('value', (snap) => {
        if (!snap.exists()) return;
        var u = snap.val();
        currentUserDataCache = u;
        if (u.balance !== undefined) {
            userWalletBalance = Number(u.balance);
            updateAllBalanceDisplays();
        }
        ensureUserInviteCode(phone, u.myInviteCode);
        updateAccountProfileUI();
        refreshActivityData();
    });
}

function handleLogin() {
    var phone = cleanNum(document.getElementById('login-phone').value);
    var pass = cleanStr(document.getElementById('login-pass').value);

    if (phone.length < 10) { alert("कृपया सही मोबाइल नंबर दर्ज करें!"); return; }
    if (!pass) { alert("कृपया पासवर्ड दर्ज करें!"); return; }

    db.ref('users/' + phone).once('value').then((snapshot) => {
        if (snapshot.exists()) {
            var userData = snapshot.val();
            if (userData.pass === pass) {
                safeSetItem('bapu_logged_phone', phone);

                currentLoggedInUserPhone = phone;
                currentLoggedInUserName = userData.memberId || ("MEMBER" + phone.slice(-4));
                currentUserUid = userData.uid || "1791908";
                currentUserLastLogin = getFormattedDateTime();
                currentUserDataCache = userData;
                userWalletBalance = userData.balance !== undefined ? userData.balance : 0.03;

                db.ref('users/' + phone + '/lastLogin').set(currentUserLastLogin);
                ensureUserInviteCode(phone, userData.myInviteCode);
                attachUserRealtimeListeners(phone);

                updateAccountProfileUI();
                checkAndGrantAdminAccess(phone);
                openGameWithWelcomePopup();
            } else {
                alert("गलत पासवर्ड! कृपया सही पासवर्ड डालें।");
            }
        } else {
            alert("यह मोबाइल नंबर रजिस्टर्ड नहीं है! कृपया पहले रजिस्टर करें।");
        }
    }).catch((err) => {
        alert("लॉगिन में समस्या आई: " + err.message);
    });
}

function getUserVipLevel() {
    var totalBet = Number(currentUserDataCache.totalBet || 0);
    if (totalBet >= 500000) return 5;
    if (totalBet >= 200000) return 4;
    if (totalBet >= 50000) return 3;
    if (totalBet >= 10000) return 2;
    return 1;
}

function updateAccountProfileUI() {
    var nameEl = document.getElementById('acc-user-name');
    var uidEl = document.getElementById('acc-uid-val');
    var loginEl = document.getElementById('acc-last-login');
    var vipEl = document.getElementById('acc-vip-badge');

    if (nameEl) nameEl.innerText = currentLoggedInUserName;
    if (uidEl) uidEl.innerText = currentUserUid;
    if (loginEl) loginEl.innerText = currentUserLastLogin;
    if (vipEl) vipEl.innerText = "👑 VIP" + getUserVipLevel();
}

function copyUIDText() { copyTextToClipboard(currentUserUid, "📋 UID Copied: " + currentUserUid); }

function checkAndGrantAdminAccess(phone) {
    var adminBtn = document.getElementById('admin-secret-btn');
    if (!adminBtn) return;
    if (phone === "8780684237") { adminBtn.style.display = 'block'; }
    else { adminBtn.style.display = 'none'; }
}

function openGameWithWelcomePopup() {
    hideAllMainPages();
    document.getElementById('dashboard-page').style.display = 'flex';
    document.getElementById('top-nav-bar').style.display = 'flex';
    document.getElementById('app-bottom-nav').style.display = 'flex';
    document.getElementById('welcome-popmodal').style.display = 'flex';
    updateAllBalanceDisplays();

    syncGlobalDataAndRules();
    startGlobalTimer();
    listenUserHistoryRealtime();
}

function closeWelcomePopup() { document.getElementById('welcome-popmodal').style.display = 'none'; }

function openWingoGame() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    document.getElementById('color-game-page').style.display = 'flex';
    switchTimeMode(30);
}

/* ================= UNIVERSAL BAPU FEATURE MODAL ================= */
function openBapuFeatureModal(title, htmlContent) {
    var modal = document.getElementById('bapu-feature-modal');
    var titleEl = document.getElementById('bapu-modal-title');
    var bodyEl = document.getElementById('bapu-modal-body');
    if (!modal || !titleEl || !bodyEl) return;
    titleEl.innerText = title;
    bodyEl.innerHTML = htmlContent;
    modal.style.display = 'flex';
}

function closeBapuFeatureModal() {
    var modal = document.getElementById('bapu-feature-modal');
    if (modal) modal.style.display = 'none';
}

function creditUserBonus(amount, reasonTitle) {
    if (!currentLoggedInUserPhone || amount <= 0) return;
    var today = getTodayDateStr();
    var uRef = db.ref('users/' + currentLoggedInUserPhone);

    uRef.once('value').then((snap) => {
        var u = snap.val() || {};
        var newBal = Number((Number(u.balance || 0) + amount).toFixed(2));
        var newTotalBonus = Number((Number(u.totalBonus || 0) + amount).toFixed(2));
        var prevToday = (u.todayBonusDate === today) ? Number(u.todayBonus || 0) : 0;
        var newTodayBonus = Number((prevToday + amount).toFixed(2));

        uRef.update({
            balance: newBal,
            totalBonus: newTotalBonus,
            todayBonus: newTodayBonus,
            todayBonusDate: today
        });

        db.ref('users/' + currentLoggedInUserPhone + '/bonusHistory/b_' + Date.now()).set({
            title: reasonTitle,
            amount: amount,
            time: getFormattedDateTime()
        });
    });
}

/* ================= ACTIVITY PAGE FEATURES ================= */
function refreshActivityData() {
    var today = getTodayDateStr();
    var todayVal = (currentUserDataCache.todayBonusDate === today) ? Number(currentUserDataCache.todayBonus || 0) : 0;
    var totalVal = Number(currentUserDataCache.totalBonus || 0);

    var elToday = document.getElementById('act-today-bonus');
    var elTotal = document.getElementById('act-total-bonus');
    if (elToday) elToday.innerText = "₹" + todayVal.toFixed(2);
    if (elTotal) elTotal.innerText = "₹" + totalVal.toFixed(2);
}

function openBonusDetailsModal() {
    openBapuFeatureModal("Bonus Details", `<div style="text-align:center; padding:20px; color:#aaa;">Loading bonus history...</div>`);
    if (!currentLoggedInUserPhone) return;

    db.ref('users/' + currentLoggedInUserPhone + '/bonusHistory').once('value').then((snap) => {
        var html = '';
        if (snap.exists()) {
            snap.forEach((child) => {
                var b = child.val();
                html = `
                    <div class="bm-list-card">
                        <div>
                            <div style="font-weight:800; color:#fff; font-size:13px;">${b.title}</div>
                            <div style="font-size:10px; color:#999;">${b.time}</div>
                        </div>
                        <div style="color:#00b894; font-weight:900; font-size:14px;">+₹${Number(b.amount).toFixed(2)}</div>
                    </div>
                ` + html;
            });
        }
        if (!html) html = `<div style="text-align:center; padding:25px; color:#999; font-size:12px;">अभी तक कोई बोनस क्लेम नहीं किया गया है।</div>`;
        document.getElementById('bapu-modal-body').innerHTML = html;
    });
}

const WEEKLY_TASKS_LIST = [
    { id: 'wt1', target: 30000, reward: 25 },
    { id: 'wt2', target: 80000, reward: 50 },
    { id: 'wt3', target: 180000, reward: 200 },
    { id: 'wt4', target: 300000, reward: 500 },
    { id: 'wt5', target: 450000, reward: 700 },
    { id: 'wt6', target: 900000, reward: 1500 }
];

function openActivityAwardModal() {
    var weeklyBet = Number(currentUserDataCache.weeklyBet || 0);
    var claimed = currentUserDataCache.claimedWeeklyTasks || {};

    var html = `
        <div class="bm-hero-orange">
            <div style="font-size:16px; font-weight:900;">Activity Award</div>
            <div style="font-size:11px; opacity:0.9; margin-top:4px;">Complete weekly betting tasks to receive rich rewards directly in your Bapu Club wallet!</div>
        </div>
    `;

    WEEKLY_TASKS_LIST.forEach(t => {
        var isClaimed = !!claimed[t.id];
        var canClaim = weeklyBet >= t.target && !isClaimed;
        var statusTxt = isClaimed ? 'Completed' : (canClaim ? 'Ready to Claim' : 'Unfinished');
        var btnHtml = isClaimed
            ? `<button class="bm-task-btn done" disabled>Claimed ✓</button>`
            : (canClaim
                ? `<button class="bm-task-btn claim" onclick="claimWeeklyTask('${t.id}', ${t.reward})">Claim ₹${t.reward}.00</button>`
                : `<button class="bm-task-btn" onclick="closeBapuFeatureModal(); openWingoGame();">to complete</button>`);

        html += `
            <div class="bm-task-card">
                <div class="bm-task-head">
                    <span class="bm-task-pill">weekly tasks</span>
                    <span style="font-size:11px; color:${isClaimed ? '#00b894' : '#aaa'};">${statusTxt}</span>
                </div>
                <div style="font-size:13px; font-weight:800; color:#fff; margin:8px 0;">
                    🎰 Weekly Betting Task <span style="color:#ff6b6b;">${Math.floor(weeklyBet)}/${t.target}</span>
                </div>
                <div class="bm-task-desc">Place bets on WinGo, Aviator or Dragon Tiger and reach the minimum weekly betting amount to receive this reward.</div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin:8px 0;">
                    <span style="font-size:12px; color:#bbb;">Award amount</span>
                    <span style="font-size:14px; font-weight:900; color:#ffd700;">💰 ₹${t.reward}.00</span>
                </div>
                ${btnHtml}
            </div>
        `;
    });

    openBapuFeatureModal("Activity Award", html);
}

function claimWeeklyTask(taskId, reward) {
    if (!currentLoggedInUserPhone) return;
    db.ref('users/' + currentLoggedInUserPhone + '/claimedWeeklyTasks/' + taskId).set(true);
    creditUserBonus(reward, "Weekly Activity Award");
    alert("🎉 बधाई हो! ₹" + reward + " आपके वॉलेट में जुड़ गए हैं!");
    setTimeout(openActivityAwardModal, 300);
}

function openGiftModal() {
    var html = `
        <div class="bm-hero-red">
            <div style="font-size:36px;">🧧</div>
            <div style="font-size:16px; font-weight:900; margin-top:4px;">Bapu Club Gift Redemption</div>
            <div style="font-size:11px; opacity:0.9;">Enter official gift code from our Telegram channel</div>
        </div>
        <div class="bm-box">
            <div style="font-size:12px; color:#ffd700; font-weight:700; margin-bottom:6px;">Hi, we have a gift for you!</div>
            <input type="text" id="user-gift-code-input" placeholder="Please enter the gift code" class="bm-input">
            <button class="btn-gradient-blue" style="margin-top:12px;" onclick="redeemGiftCode()">Receive Gift</button>
        </div>
        <div style="text-align:center; margin-top:12px;">
            <a href="${BAPU_TELEGRAM_URL}" target="_blank" style="color:#82cbff; font-size:12px; font-weight:bold;">📢 Join Official Telegram for Daily Gift Codes ❯</a>
        </div>
    `;
    openBapuFeatureModal("Gifts", html);
}

function redeemGiftCode() {
    var code = cleanStr(document.getElementById('user-gift-code-input').value).toUpperCase();
    if (!code) { alert("कृपया गिफ्ट कोड डालें!"); return; }
    if (!currentLoggedInUserPhone) { alert("कृपया पहले लॉगिन करें!"); return; }

    var giftRef = db.ref('giftCodes/' + code);

    giftRef.transaction(function(giftData) {
        if (giftData === null) {
            return;
        }
        if (!giftData.active || giftData.claimedByUser) {
            return;
        }
        giftData.active = false;
        giftData.claimedByUser = currentLoggedInUserPhone;
        giftData.claimedAt = getFormattedDateTime();
        return giftData;
    }, function(error, committed, snap) {
        if (error) {
            alert("❌ नेटवर्क एरर! कृपया दोबारा कोशिश करें।");
            return;
        }
        if (!snap || !snap.exists()) {
            alert("❌ गलत गिफ्ट कोड! कृपया सही कोड डालें।");
            return;
        }
        if (!committed) {
            alert("❌ यह गिफ्ट कोड पहले ही किसी और ने क्लेम कर लिया है! अगली बार जल्दी करें।");
            return;
        }

        var amt = Number(snap.val().amount || 0);
        creditUserBonus(amt, "Gift Code (" + code + ")");
        alert("🎉 बधाई हो! आप सबसे पहले थे — ₹" + amt + " आपके वॉलेट में जुड़ गए हैं!");
        closeBapuFeatureModal();
    });
}

const ATTENDANCE_REWARDS = [7, 20, 100, 200, 450, 2400, 7000];

function openAttendanceModal() {
    var att = currentUserDataCache.attendance || { streak: 0, lastDate: "" };
    var today = getTodayDateStr();
    var claimedToday = (att.lastDate === today);
    var streak = Number(att.streak || 0);

    var gridHtml = '';
    ATTENDANCE_REWARDS.forEach((amt, idx) => {
        var dayNum = idx + 1;
        var done = dayNum <= streak;
        gridHtml += `
            <div class="bm-att-card ${done ? 'done' : ''} ${dayNum === 7 ? 'full-span' : ''}">
                <div style="font-size:12px; font-weight:900; color:#ffd700;">₹${amt}</div>
                <div style="font-size:20px; margin:4px 0;">${done ? '✅' : '🪙'}</div>
                <div style="font-size:10px; color:#ccc;">Day ${dayNum}</div>
            </div>
        `;
    });

    var btnHtml = claimedToday
        ? `<button class="bm-task-btn done" disabled>Today's Attendance Claimed ✓</button>`
        : `<button class="btn-gradient-blue" onclick="claimDailyAttendance()">Attendance (Claim Day ${Math.min(7, streak + 1)})</button>`;

    var html = `
        <div class="bm-hero-orange">
            <div style="font-size:16px; font-weight:900;">Attendance Bonus</div>
            <div style="font-size:11px; margin-top:4px;">Attended consecutively: <b>${streak} Day(s)</b></div>
        </div>
        <div class="bm-att-grid">${gridHtml}</div>
        <div style="margin-top:12px;">${btnHtml}</div>
    `;
    openBapuFeatureModal("Attendance Bonus", html);
}

function claimDailyAttendance() {
    if (!currentLoggedInUserPhone) return;
    var att = currentUserDataCache.attendance || { streak: 0, lastDate: "" };
    var today = getTodayDateStr();
    if (att.lastDate === today) {
        alert("आप आज का Attendance Bonus पहले ही ले चुके हैं!");
        return;
    }

    var nextDay = (Number(att.streak || 0) % 7) + 1;
    var reward = ATTENDANCE_REWARDS[nextDay - 1] || 7;

    db.ref('users/' + currentLoggedInUserPhone + '/attendance').set({
        streak: nextDay,
        lastDate: today
    });
    creditUserBonus(reward, "Attendance Bonus (Day " + nextDay + ")");
    alert("🎉 Day " + nextDay + " Attendance Bonus ₹" + reward + " आपके वॉलेट में जुड़ गया!");
    setTimeout(openAttendanceModal, 300);
}

function openBettingRebateModal() {
    var totalBet = Number(currentUserDataCache.totalBet || 0);
    var claimedBetBase = Number(currentUserDataCache.rebateClaimedBase || 0);
    var eligibleBet = Math.max(0, totalBet - claimedBetBase);
    var rebateAmt = Number((eligibleBet * 0.006).toFixed(2));

    var html = `
        <div class="bm-box">
            <div style="font-size:12px; color:#aaa;">Real-Time Betting Rebate (0.6%)</div>
            <div style="font-size:28px; font-weight:900; color:#ffd700; margin:8px 0;">₹${rebateAmt.toFixed(2)}</div>
            <div style="font-size:11px; color:#ccc; margin-bottom:12px;">Eligible Betting Turnover: ₹${eligibleBet.toFixed(2)}</div>
            <button class="btn-gradient-blue" onclick="claimBettingRebate(${rebateAmt}, ${totalBet})">One-Click Rebate Claim</button>
        </div>
    `;
    openBapuFeatureModal("Betting Rebate", html);
}

function claimBettingRebate(amt, currentTotalBet) {
    if (amt < 1) {
        alert("कम से कम ₹1.00 Rebate होने पर ही क्लेम कर सकते हैं (अभी और गेम खेलें)।");
        return;
    }
    db.ref('users/' + currentLoggedInUserPhone + '/rebateClaimedBase').set(currentTotalBet);
    creditUserBonus(amt, "Betting Rebate (0.6%)");
    alert("🎉 ₹" + amt.toFixed(2) + " Betting Rebate आपके वॉलेट में जुड़ गया!");
    closeBapuFeatureModal();
}

function openSuperJackpotModal() {
    var html = `
        <div class="bm-hero-orange">
            <div style="font-size:18px; font-weight:900;">🏆 Super Jackpot</div>
            <div style="font-size:11px; margin-top:4px;">Win high multipliers on WinGo, Aviator & Dragon Tiger to unlock instant Jackpot Rewards!</div>
        </div>
        <div class="bm-list-card"><div><b>10x - 20x Win</b><br><span style="font-size:10px;color:#aaa;">Min bet ₹10</span></div><b style="color:#ffd700;">₹50 Bonus</b></div>
        <div class="bm-list-card"><div><b>20x - 50x Win</b><br><span style="font-size:10px;color:#aaa;">Min bet ₹20</span></div><b style="color:#ffd700;">₹200 Bonus</b></div>
        <div class="bm-list-card"><div><b>50x+ Win</b><br><span style="font-size:10px;color:#aaa;">Min bet ₹50</span></div><b style="color:#ffd700;">₹1,000 Bonus</b></div>
        <button class="btn-gradient-blue" style="margin-top:10px;" onclick="closeBapuFeatureModal(); openAviatorGame();">Play Aviator Now</button>
    `;
    openBapuFeatureModal("Super Jackpot", html);
}

function openFirstDepositModal() {
    var totalDep = Number(currentUserDataCache.totalDeposit || 0);
    var claimed = currentUserDataCache.firstDepositBonusClaimed || false;

    var tiers = [
        { min: 300, bonus: 28 },
        { min: 1000, bonus: 58 },
        { min: 2500, bonus: 88 },
        { min: 5000, bonus: 188 },
        { min: 10000, bonus: 488 }
    ];

    var html = `<div style="font-size:11px; color:#ccc; margin-bottom:10px;">Your Approved Deposit Total: <b style="color:#ffd700;">₹${totalDep.toFixed(2)}</b></div>`;
    tiers.forEach(t => {
        var canClaim = !claimed && totalDep >= t.min;
        html += `
            <div class="bm-list-card">
                <div>
                    <div style="font-weight:800; color:#fff; font-size:13px;">First Deposit ₹${t.min}</div>
                    <div style="font-size:11px; color:#ffd700;">Get +₹${t.bonus} Bonus</div>
                </div>
                ${claimed
                    ? `<span style="color:#00b894; font-size:11px; font-weight:bold;">Claimed</span>`
                    : (canClaim
                        ? `<button class="admin-act-btn" onclick="claimFirstDepositBonus(${t.bonus})">Claim</button>`
                        : `<button class="admin-act-btn" style="background:#333;" onclick="closeBapuFeatureModal(); openDepositPage();">Deposit</button>`)}
            </div>
        `;
    });

    openBapuFeatureModal("First Deposit Bonus", html);
}

function claimFirstDepositBonus(bonus) {
    if (!currentLoggedInUserPhone) return;
    db.ref('users/' + currentLoggedInUserPhone + '/firstDepositBonusClaimed').set(true);
    creditUserBonus(bonus, "First Deposit Bonus");
    alert("🎉 First Deposit Bonus ₹" + bonus + " आपके वॉलेट में जुड़ गया!");
    closeBapuFeatureModal();
}

/* ================= PROMOTION / AGENCY FEATURES ================= */
function refreshPromotionData() {
    if (!currentLoggedInUserPhone) return;
    var codeEl = document.getElementById('promo-my-invite-code');
    if (codeEl) codeEl.innerText = currentUserInviteCode || "LOADING...";

    var totalComm = Number(currentUserDataCache.totalCommission || 0);
    var yestComm = Number(currentUserDataCache.yesterdayCommission || 0);

    var elYest = document.getElementById('promo-yesterday-comm');
    var elTotC = document.getElementById('pd-total-comm');
    var elWeek = document.getElementById('pd-this-week');
    if (elYest) elYest.innerText = yestComm.toFixed(2);
    if (elTotC) elTotC.innerText = totalComm.toFixed(2);
    if (elWeek) elWeek.innerText = totalComm.toFixed(2);

    db.ref('referrals/' + currentLoggedInUserPhone).once('value').then((snap) => {
        var directReg = 0, directDepCount = 0, directDepAmt = 0, directFirstDep = 0;
        if (snap.exists()) {
            snap.forEach((child) => {
                var r = child.val();
                directReg++;
                if (Number(r.depositAmount || 0) > 0) {
                    directDepCount++;
                    directFirstDep++;
                    directDepAmt += Number(r.depositAmount || 0);
                }
            });
        }

        var setTxt = (id, val) => { var el = document.getElementById(id); if (el) el.innerText = val; };
        setTxt('direct-reg-count', directReg);
        setTxt('direct-dep-count', directDepCount);
        setTxt('direct-dep-amt', directDepAmt);
        setTxt('direct-first-dep', directFirstDep);

        setTxt('team-reg-count', directReg);
        setTxt('team-dep-count', directDepCount);
        setTxt('team-dep-amt', directDepAmt);
        setTxt('team-first-dep', directFirstDep);

        setTxt('pd-direct-total', directReg);
        setTxt('pd-team-total', directReg);
    });
}

function getMyInviteLink() {
    return BAPU_LIVE_URL + "/?invite=" + encodeURIComponent(currentUserInviteCode || "100001");
}

function copyMyInviteCode() {
    copyTextToClipboard(currentUserInviteCode, "📋 Invitation Code Copied: " + currentUserInviteCode);
}

function copyMyInviteLink() {
    var link = getMyInviteLink();
    copyTextToClipboard(link, "🔗 Invitation Link Copied!\n" + link);
}

function openInvitePosterModal() {
    var link = getMyInviteLink();
    var shareText = encodeURIComponent("👑 Join BAPU CLUB & Earn Daily Rewards! Use my invite link: " + link);

    var html = `
        <div class="invite-poster-card">
            <div style="display:flex; justify-content:center; gap:8px; margin-bottom:10px;">
                <span class="ip-badge">Fair and justice</span>
                <span class="ip-badge">Open and transparent</span>
            </div>
            <div style="font-size:19px; font-weight:900; color:#fff;">👑 BAPU CLUB</div>
            <div style="font-size:14px; font-weight:800; color:#ffd700; margin-top:4px;">Full Odds Bonus Rate</div>
            <div style="font-size:11px; color:#e0d6ff; margin:6px 0 12px;">Permanent Commission up to 85%</div>
            <div id="invite-qr-box" style="background:#fff; padding:10px; border-radius:12px; display:inline-block; margin:4px auto;"></div>
            <div style="font-size:11px; color:#ffd700; margin-top:8px; font-weight:bold;">Invite Code: ${currentUserInviteCode}</div>
        </div>

        <button class="btn-gradient-blue" style="margin-top:12px;" onclick="downloadInviteQR()">📥 Download QR Code</button>
        <button class="bm-outline-btn" style="margin-top:8px;" onclick="copyMyInviteLink()">🔗 Copy invitation link</button>

        <div style="text-align:center; font-size:11px; color:#aaa; margin:12px 0 8px;">Share to other apps to invite friends</div>
        <div class="share-social-row">
            <a class="share-ic wa" href="https://wa.me/?text=${shareText}" target="_blank">💬<br><span>WhatsApp</span></a>
            <a class="share-ic tg" href="https://t.me/share/url?url=${encodeURIComponent(link)}&text=${shareText}" target="_blank">✈️<br><span>Telegram</span></a>
            <a class="share-ic fb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}" target="_blank">📘<br><span>Facebook</span></a>
            <a class="share-ic tw" href="https://twitter.com/intent/tweet?text=${shareText}" target="_blank">✖️<br><span>Twitter</span></a>
        </div>
    `;

    openBapuFeatureModal("Invite Friends", html);

    setTimeout(() => {
        var qrBox = document.getElementById('invite-qr-box');
        if (qrBox && typeof QRCode !== 'undefined') {
            qrBox.innerHTML = '';
            new QRCode(qrBox, {
                text: link,
                width: 145,
                height: 145,
                colorDark: "#000000",
                colorLight: "#ffffff"
            });
        }
    }, 100);
}

function downloadInviteQR() {
    var qrBox = document.getElementById('invite-qr-box');
    if (!qrBox) return;
    var canvas = qrBox.querySelector('canvas');
    var img = qrBox.querySelector('img');
    var dataUrl = canvas ? canvas.toDataURL('image/png') : (img ? img.src : null);

    if (dataUrl) {
        var a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'BapuClub_Invite_QR_' + currentUserInviteCode + '.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } else {
        copyMyInviteLink();
    }
}

function openPartnerRewardsModal() {
    var link = getMyInviteLink();
    openBapuFeatureModal("Partner Rewards", `<div style="text-align:center; padding:20px; color:#aaa;">Loading partner data...</div>`);

    db.ref('referrals/' + currentLoggedInUserPhone).once('value').then((snap) => {
        var invCount = 0, effCount = 0;
        if (snap.exists()) {
            snap.forEach((child) => {
                invCount++;
                if (Number(child.val().depositAmount || 0) >= 300) effCount++;
            });
        }
        var totalComm = Number(currentUserDataCache.totalCommission || 0);

        var html = `
            <div class="bm-hero-orange">
                <div style="font-size:13px; font-weight:800;">Invite friends to get max rewards</div>
                <div style="font-size:22px; font-weight:900; color:#fff; margin-top:4px;">🏆 ₹188.00 / Invite</div>
            </div>
            <div class="bm-list-card"><span>Invitation count</span><b>${invCount}</b></div>
            <div class="bm-list-card"><span>Effective Invitation count</span><b style="color:#00b894;">${effCount}</b></div>
            <div class="bm-list-card"><span>Invitation total bonus</span><b style="color:#ff6b6b;">₹${totalComm.toFixed(2)}</b></div>

            <div style="font-size:12px; font-weight:800; color:#ffd700; margin:12px 0 6px;">| Invitation link</div>
            <div class="bm-copy-bar" onclick="copyMyInviteLink()">
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px;">${link}</span>
                <span style="background:#ffd700; color:#000; padding:4px 10px; border-radius:8px; font-weight:900; font-size:11px;">Copy</span>
            </div>

            <div style="font-size:13px; font-weight:800; color:#fff; margin:14px 0 6px;">📖 Invitation rules</div>
            <table class="bm-table">
                <thead><tr><th>When Player A (1st Deposit)</th><th>You get bonus</th></tr></thead>
                <tbody>
                    <tr><td>₹300 ≤ Amt &lt; ₹1,000 & Turnover ≥ ₹2,500</td><td class="gold-t">₹28</td></tr>
                    <tr><td>₹1,000 ≤ Amt &lt; ₹2,500 & Turnover ≥ ₹5,000</td><td class="gold-t">₹58</td></tr>
                    <tr><td>₹2,500 ≤ Amt &lt; ₹5,000 & Turnover ≥ ₹15,000</td><td class="gold-t">₹88</td></tr>
                    <tr><td>Amount ≥ ₹5,000 & Turnover ≥ ₹25,000</td><td class="gold-t">₹188</td></tr>
                </tbody>
            </table>
            <div style="font-size:10px; color:#ff6b6b; margin-top:6px;">*Each deposit can only get one bonus. Rewards are automatically credited to your balance.</div>
        `;
        document.getElementById('bapu-modal-body').innerHTML = html;
    });
}

function openSubordinateDataModal() {
    openBapuFeatureModal("Subordinate Data", `<div style="text-align:center; padding:20px; color:#aaa;">Loading subordinate list...</div>`);
    if (!currentLoggedInUserPhone) return;

    db.ref('referrals/' + currentLoggedInUserPhone).once('value').then((snap) => {
        var list = [];
        var totalDep = 0, depCount = 0;
        if (snap.exists()) {
            snap.forEach((child) => {
                var r = child.val();
                list.push(r);
                if (Number(r.depositAmount || 0) > 0) {
                    depCount++;
                    totalDep += Number(r.depositAmount || 0);
                }
            });
        }

        var rowsHtml = '';
        if (list.length === 0) {
            rowsHtml = `<div style="text-align:center; padding:20px; color:#888; font-size:12px;">अभी तक आपकी टीम में कोई यूज़र नहीं जुड़ा है। अपना Invite Link शेयर करें!</div>`;
        } else {
            list.forEach(r => {
                rowsHtml += `
                    <div class="bm-sub-item" data-uid="${r.uid}">
                        <div style="font-weight:900; color:#ffd700; margin-bottom:6px;">UID: ${r.uid}</div>
                        <div class="bm-sub-row"><span>Level</span><b>${r.level || 1}</b></div>
                        <div class="bm-sub-row"><span>Deposit amount</span><b style="color:#ff9f43;">₹${Number(r.depositAmount || 0).toFixed(2)}</b></div>
                        <div class="bm-sub-row"><span>Commission</span><b style="color:#00b894;">₹${Number(r.commission || 0).toFixed(2)}</b></div>
                        <div class="bm-sub-row"><span>Date</span><span style="color:#aaa;">${r.date || getTodayDateStr()}</span></div>
                    </div>
                `;
            });
        }

        var html = `
            <input type="text" id="sub-uid-search" placeholder="Search subordinate UID..." class="bm-input" oninput="filterSubordinatesList(this.value)">
            <div class="bm-sub-summary">
                <div><b>${depCount}</b><span>Deposit number</span></div>
                <div><b>₹${totalDep}</b><span>Deposit amount</span></div>
                <div><b>${list.length}</b><span>Total registered</span></div>
                <div><b>${depCount}</b><span>First deposit</span></div>
            </div>
            <div id="sub-list-wrap">${rowsHtml}</div>
        `;
        document.getElementById('bapu-modal-body').innerHTML = html;
    });
}

function filterSubordinatesList(q) {
    var term = String(q || '').trim();
    document.querySelectorAll('.bm-sub-item').forEach(el => {
        var uid = el.getAttribute('data-uid') || '';
        el.style.display = (!term || uid.includes(term)) ? 'block' : 'none';
    });
}

function openCommissionDetailModal() {
    var totalComm = Number(currentUserDataCache.totalCommission || 0);
    var html = `
        <div class="bm-box" style="text-align:center;">
            <div style="font-size:12px; color:#aaa;">Total Agency Commission Earned</div>
            <div style="font-size:28px; font-weight:900; color:#00b894; margin:8px 0;">₹${totalComm.toFixed(2)}</div>
            <div style="font-size:11px; color:#ccc;">Commission is auto-credited whenever your invited friends deposit or place bets.</div>
        </div>
    `;
    openBapuFeatureModal("Commission Detail", html);
}

function openAgencyRulesModal() {
    var levels = [
        ['L0', '0', '0', '0'], ['L1', '10', '500K', '100K'], ['L2', '15', '1,000K', '200K'],
        ['L3', '30', '2.50M', '500K'], ['L4', '45', '3.50M', '700K'], ['L5', '50', '5M', '1,000K'],
        ['L6', '60', '10M', '2M'], ['L7', '100', '100M', '20M'], ['L8', '500', '500M', '100M'],
        ['L9', '1000', '1,000M', '200M'], ['L10', '5000', '1,500M', '300M']
    ];
    var rows = levels.map(l => `<tr><td class="gold-t">👑 ${l[0]}</td><td>${l[1]}</td><td>${l[2]}</td><td>${l[3]}</td></tr>`).join('');

    var html = `
        <div style="text-align:center; margin-bottom:10px;">
            <div style="font-size:15px; font-weight:900; color:#ffd700;">【Promotion Partner】 Program</div>
            <div style="font-size:11px; color:#aaa;">This activity is valid for a long time</div>
        </div>
        <div class="bm-rule-card"><b>01</b> There are 6 subordinate levels in inviting friends. If A invites B, B is Level 1 of A. If B invites C, C is Level 2 of A, up to 6 levels.</div>
        <div class="bm-rule-card"><b>02</b> Send your official Bapu Club invitation link or code so friends register directly under your team.</div>
        <div class="bm-rule-card"><b>03</b> When an invitee registers via your code and completes deposit/betting, commission is received automatically.</div>
        <div class="bm-rule-card"><b>04</b> Yesterday's commission calculation runs daily at 01:00 and is rewarded directly to your wallet.</div>
        <table class="bm-table" style="margin:10px 0;">
            <thead><tr><th>Rebate Level</th><th>Team No.</th><th>Team Betting</th><th>Team Deposit</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
        <div class="bm-rule-card"><b>05</b> Higher agency levels unlock higher rebate percentages across Lottery, Casino, Sports & Slots.</div>
        <div class="bm-rule-card"><b>06</b> The final interpretation of this activity belongs to <b>Bapu Club</b>.</div>
    `;
    openBapuFeatureModal("Invitation Rules", html);
}

function openAgentSupportModal() {
    var html = `
        <div class="bm-hero-orange" style="text-align:center;">
            <div style="font-size:38px;">🎧</div>
            <div style="font-size:16px; font-weight:900;">Agent Line Customer Service</div>
            <div style="font-size:11px; margin-top:4px;">24x7 Official Bapu Club Agency Support</div>
        </div>
        <div class="bm-list-card" onclick="window.open('${BAPU_TELEGRAM_URL}', '_blank')" style="cursor:pointer; padding:14px;">
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:24px;">✈️</span>
                <div>
                    <div style="font-weight:900; color:#fff;">Official Telegram Channel</div>
                    <div style="font-size:11px; color:#82cbff;">Tap to open Telegram</div>
                </div>
            </div>
            <span style="color:#ffd700;">❯</span>
        </div>
        <div class="bm-list-card" onclick="closeBapuFeatureModal(); openSelfServiceCenter();" style="cursor:pointer; padding:14px;">
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:24px;">🤖</span>
                <div>
                    <div style="font-weight:900; color:#fff;">Self Service Center</div>
                    <div style="font-size:11px; color:#aaa;">Submit Deposit / Withdrawal / Account Ticket</div>
                </div>
            </div>
            <span style="color:#ffd700;">❯</span>
        </div>
    `;
    openBapuFeatureModal("Agent Customer Service", html);
}

function openRebateRatioModal() {
    var ratios = [
        { lvl: 'L0', r: ['0.6%', '0.18%', '0.054%', '0.0162%', '0.00486%', '0.001458%'] },
        { lvl: 'L1', r: ['0.7%', '0.245%', '0.08575%', '0.030012%', '0.010504%', '0.003677%'] },
        { lvl: 'L2', r: ['0.75%', '0.28125%', '0.105469%', '0.039551%', '0.014832%', '0.005562%'] },
        { lvl: 'L3', r: ['0.8%', '0.32%', '0.128%', '0.0512%', '0.02048%', '0.008192%'] },
        { lvl: 'L4', r: ['0.85%', '0.36125%', '0.153531%', '0.065251%', '0.027732%', '0.011786%'] },
        { lvl: 'L5', r: ['0.9%', '0.405%', '0.18225%', '0.082012%', '0.036906%', '0.016608%'] },
        { lvl: 'L8', r: ['1.2%', '0.72%', '0.432%', '0.2592%', '0.15552%', '0.093312%'] },
        { lvl: 'L9', r: ['1.3%', '0.845%', '0.54925%', '0.357013%', '0.232058%', '0.150838%'] },
        { lvl: 'L10', r: ['1.4%', '0.98%', '0.686%', '0.4802%', '0.33614%', '0.235298%'] }
    ];

    var cardsHtml = ratios.map(item => `
        <div class="bm-box" style="margin-bottom:10px;">
            <div style="font-size:14px; font-weight:900; color:#ffd700; margin-bottom:8px;">Rebate level ${item.lvl}</div>
            ${item.r.map((pct, i) => `<div class="bm-sub-row"><span>• ${i + 1} level lower commission rebate</span><b style="color:#fff;">${pct}</b></div>`).join('')}
        </div>
    `).join('');

    var html = `
        <div style="display:flex; gap:6px; overflow-x:auto; margin-bottom:12px;">
            <span class="bm-pill-tab active">🎱 Lottery</span>
            <span class="bm-pill-tab">🎰 Casino</span>
            <span class="bm-pill-tab">⚽ Sports</span>
            <span class="bm-pill-tab">🃏 Rummy</span>
            <span class="bm-pill-tab">💎 Slots</span>
        </div>
        ${cardsHtml}
    `;
    openBapuFeatureModal("Rebate Ratio", html);
}

/* ================= WALLET & ACCOUNT EXTRA FEATURES ================= */
function refreshWalletData() {
    updateAllBalanceDisplays();
    if (!currentLoggedInUserPhone) return;

    db.ref('deposits').once('value').then((snap) => {
        var totalDep = 0;
        if (snap.exists()) {
            snap.forEach((c) => {
                var d = c.val();
                var st = String(d.status || '').toLowerCase();
                if (d.phone === currentLoggedInUserPhone && (st === 'approved' || st === 'complete')) {
                    totalDep += Number(d.amount || 0);
                }
            });
        }
        var el = document.getElementById('wallet-total-dep');
        if (el) el.innerText = Math.floor(totalDep);
    });

    db.ref('withdrawals').once('value').then((snap) => {
        var totalWith = 0;
        if (snap.exists()) {
            snap.forEach((c) => {
                var w = c.val();
                var st = String(w.status || '').toLowerCase();
                if (w.phone === currentLoggedInUserPhone && (st === 'completed' || st === 'approved')) {
                    totalWith += Number(w.amount || 0);
                }
            });
        }
        var el = document.getElementById('wallet-total-with');
        if (el) el.innerText = Math.floor(totalWith);
    });
}

function handleMainWalletTransfer() {
    updateAllBalanceDisplays();
    alert("✅ Main Wallet Balance Synced: ₹" + userWalletBalance.toFixed(2));
}

function openVipInfoModal() {
    var vip = getUserVipLevel();
    var totalBet = Number(currentUserDataCache.totalBet || 0);
    var html = `
        <div class="bm-hero-orange">
            <div style="font-size:20px; font-weight:900;">👑 VIP ${vip}</div>
            <div style="font-size:11px; margin-top:4px;">Your Total Betting Turnover: ₹${totalBet.toFixed(2)}</div>
        </div>
        <div class="bm-list-card"><span>VIP 1 (Default)</span><b style="color:#00b894;">Active</b></div>
        <div class="bm-list-card"><span>VIP 2 (₹10,000 Bet)</span><b style="color:#ffd700;">+₹50 Level Up</b></div>
        <div class="bm-list-card"><span>VIP 3 (₹50,000 Bet)</span><b style="color:#ffd700;">+₹250 Level Up</b></div>
        <div class="bm-list-card"><span>VIP 4 (₹2,00,000 Bet)</span><b style="color:#ffd700;">+₹1,000 Level Up</b></div>
        <div class="bm-list-card"><span>VIP 5 (₹5,00,000 Bet)</span><b style="color:#ffd700;">+₹3,000 Level Up</b></div>
    `;
    openBapuFeatureModal("VIP Privileges", html);
}

function openTransactionHistoryModal() {
    openBapuFeatureModal("Transaction History", `<div style="text-align:center; padding:20px; color:#aaa;">Loading transactions...</div>`);
    if (!currentLoggedInUserPhone) return;

    Promise.all([
        db.ref('deposits').once('value'),
        db.ref('withdrawals').once('value'),
        db.ref('users/' + currentLoggedInUserPhone + '/bonusHistory').once('value')
    ]).then(([depSnap, withSnap, bonSnap]) => {
        var items = [];
        if (depSnap.exists()) depSnap.forEach(c => { var v = c.val(); if (v.phone === currentLoggedInUserPhone) items.push({ title: 'Deposit (' + v.status + ')', amt: '+₹' + v.amount, time: v.timestamp, col: '#00b894' }); });
        if (withSnap.exists()) withSnap.forEach(c => { var v = c.val(); if (v.phone === currentLoggedInUserPhone) items.push({ title: 'Withdraw (' + v.status + ')', amt: '-₹' + v.amount, time: v.timestamp, col: '#ff5252' }); });
        if (bonSnap.exists()) bonSnap.forEach(c => { var v = c.val(); items.push({ title: v.title, amt: '+₹' + v.amount, time: v.time, col: '#ffd700' }); });

        var html = items.length === 0
            ? `<div style="text-align:center; padding:25px; color:#888; font-size:12px;">No transactions found yet.</div>`
            : items.reverse().slice(0, 30).map(i => `
                <div class="bm-list-card">
                    <div><div style="font-weight:800; font-size:12px; color:#fff;">${i.title}</div><div style="font-size:10px; color:#888;">${i.time || ''}</div></div>
                    <b style="color:${i.col};">${i.amt}</b>
                </div>
            `).join('');
        document.getElementById('bapu-modal-body').innerHTML = html;
    });
}

function openNotificationModal() {
    var html = `
        <div class="bm-rule-card">
            <b style="color:#ffd700;">👑 Welcome to BAPU CLUB!</b><br>
            Fastest UPI Deposit & Withdrawal platform. Join our official Telegram channel for daily gift codes & winning signals!
        </div>
        <div class="bm-rule-card">
            <b style="color:#00b894;">🎁 Daily Attendance Live</b><br>
            Sign in daily from the Activity tab and earn up to ₹7,000 continuous check-in rewards.
        </div>
        <button class="btn-gradient-blue" onclick="window.open('${BAPU_TELEGRAM_URL}', '_blank')">📢 Open Official Telegram</button>
    `;
    openBapuFeatureModal("Notifications", html);
}

function openGameStatsModal() {
    var totalBet = Number(currentUserDataCache.totalBet || 0);
    var weeklyBet = Number(currentUserDataCache.weeklyBet || 0);
    var totalBonus = Number(currentUserDataCache.totalBonus || 0);
    var html = `
        <div class="bm-box" style="text-align:center;">
            <div style="font-size:12px; color:#aaa;">Total Betting Turnover</div>
            <div style="font-size:28px; font-weight:900; color:#ffd700; margin:8px 0;">₹${totalBet.toFixed(2)}</div>
        </div>
        <div class="bm-list-card"><span>This Week Betting</span><b>₹${weeklyBet.toFixed(2)}</b></div>
        <div class="bm-list-card"><span>Total Bonus Received</span><b style="color:#00b894;">₹${totalBonus.toFixed(2)}</b></div>
        <div class="bm-list-card"><span>VIP Level</span><b style="color:#ffd700;">VIP ${getUserVipLevel()}</b></div>
    `;
    openBapuFeatureModal("Game Statistics", html);
}

function toggleAppLanguage() {
    currentAppLang = (currentAppLang === "English") ? "हिंदी" : "English";
    var lbl = document.getElementById('acc-lang-label');
    if (lbl) lbl.innerText = currentAppLang + " ❯";
    alert("🌐 Language switched to: " + currentAppLang);
}

function openAboutUsModal() {
    var html = `
        <div class="bm-box" style="text-align:center;">
            <div style="font-size:28px;">👑</div>
            <div style="font-size:18px; font-weight:900; color:#ffd700; margin:4px 0;">BAPU CLUB OFFICIAL</div>
            <div style="font-size:11px; color:#ccc; line-height:1.6;">
                India's trusted colour prediction, Aviator & Dragon vs Tiger gaming hub.<br>
                Instant UPI Deposits • Fast Withdrawals • 24x7 Support
            </div>
            <div style="font-size:11px; color:#82cbff; margin-top:10px;">Official Link: ${BAPU_LIVE_URL}</div>
        </div>
    `;
    openBapuFeatureModal("About Us", html);
}

function switchHisTabInAccount(type) {
    if (type === 'deposit') {
        var tbody = document.getElementById('user-deposit-history-tbody');
        if (tbody) tbody.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ================= ADMIN GIFT CODE MANAGER ================= */
function adminCreateGiftCode() {
    var code = cleanStr(document.getElementById('admin-gift-code-inp').value).toUpperCase();
    var amt = parseFloat(document.getElementById('admin-gift-amt-inp').value) || 0;
    if (!code || amt <= 0) {
        alert("कृपया सही Gift Code और Amount डालें!");
        return;
    }
    db.ref('giftCodes/' + code).set({
        code: code,
        amount: amt,
        active: true,
        claimedByUser: null,
        createdAt: getFormattedDateTime()
    }).then(() => {
        document.getElementById('admin-gift-code-inp').value = '';
        document.getElementById('admin-gift-amt-inp').value = '';
        alert("✅ Gift Code " + code + " (₹" + amt + ") बन गया है! (सिर्फ़ सबसे पहले क्लेम करने वाले 1 बंदे को मिलेगा)");
    });
}

function adminDeleteGiftCode(code) {
    db.ref('giftCodes/' + code).remove();
}

/* ================= SELF SERVICE CENTER (ROBOT SUPPORT) ================= */
function openSelfServiceCenter() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    var view = document.getElementById('self-service-view');
    if (view) view.style.display = 'flex';
}

function closeSelfServiceCenter() {
    var modal = document.getElementById('support-action-modal');
    if (modal) modal.style.display = 'none';
    switchNavTab('home');
}

function closeSupportModal() {
    var modal = document.getElementById('support-action-modal');
    if (modal) modal.style.display = 'none';
}

function openSupportAction(type) {
    var modal = document.getElementById('support-action-modal');
    var titleEl = document.getElementById('support-modal-title');
    var bodyEl = document.getElementById('support-modal-body');
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.innerText = type === 'ProgressQuery' ? 'Progress Query (Status)' : type;

    if (type === 'FAQ') {
        bodyEl.innerHTML = `
            <div style="font-size:12px; line-height:1.6; color:#374151; display:flex; flex-direction:column; gap:10px;">
                <div style="background:#f3e8ff; padding:10px; border-radius:10px;">
                    <b>1. Deposit कितनी देर में आता है?</b><br>
                    सही 12-अंकों का UTR नंबर सबमिट करने के 1 से 5 मिनट के भीतर बैलेंस अपडेट हो जाता है।
                </div>
                <div style="background:#f3e8ff; padding:10px; border-radius:10px;">
                    <b>2. Minimum Withdrawal कितना है?</b><br>
                    न्यूनतम विड्रॉल ₹110 है। सही UPI ID डालें ताकि पेमेंट तुरंत पहुँचे।
                </div>
                <div style="background:#f3e8ff; padding:10px; border-radius:10px;">
                    <b>3. WinGo गेम के नियम क्या हैं?</b><br>
                    1,3,7,9 = Green | 2,4,6,8 = Red | 0,5 = Violet + Red/Green | 5–9 = Big | 0–4 = Small.
                </div>
            </div>
        `;
        modal.style.display = 'flex';
        return;
    }

    if (type === 'ProgressQuery') {
        bodyEl.innerHTML = `<div style="text-align:center; font-size:12px; color:#6b7280; padding:12px;">Loading your queries...</div>`;
        modal.style.display = 'flex';

        var userPhone = currentLoggedInUserPhone || "guest";
        db.ref('supportQueries').once('value').then((snap) => {
            var html = '';
            var count = 0;
            if (snap.exists()) {
                snap.forEach((child) => {
                    var q = child.val();
                    if (q.phone === userPhone) {
                        count++;
                        var stColor = q.status === 'Resolved' ? '#16a34a' : (q.status === 'Rejected' ? '#dc2626' : '#d97706');
                        html = `
                            <div class="query-history-card">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                                    <b style="color:#6b21a8;">${q.category}</b>
                                    <span style="font-weight:800; color:${stColor};">${q.status || 'Pending'}</span>
                                </div>
                                <div style="color:#374151; margin-bottom:4px;">${q.details}</div>
                                <div style="font-size:10px; color:#9ca3af;">${q.timestamp}</div>
                            </div>
                        ` + html;
                    }
                });
            }
            if (count === 0) {
                bodyEl.innerHTML = `<div style="text-align:center; padding:18px; font-size:12px; color:#6b7280;">अभी तक कोई शिकायत या रिक्वेस्ट दर्ज नहीं की गई है।</div>`;
            } else {
                bodyEl.innerHTML = html;
            }
        });
        return;
    }

    var formHtml = `
        <div class="support-field-group">
            <label class="support-field-label">Member UID / Phone</label>
            <input type="text" class="support-field-input" value="${currentUserUid} (${currentLoggedInUserPhone || 'Guest'})" readonly>
        </div>
    `;

    if (type === 'Deposit Not Receive') {
        formHtml += `
            <div class="support-field-group">
                <label class="support-field-label">Deposit Amount (₹)</label>
                <input type="number" id="sq-field-1" class="support-field-input" placeholder="उदा. 500">
            </div>
            <div class="support-field-group">
                <label class="support-field-label">12-Digit UTR / Ref Number</label>
                <input type="text" id="sq-field-2" class="support-field-input" maxlength="12" placeholder="12 अंकों का UTR नंबर डालें">
            </div>
        `;
    } else if (type === 'Withdrawal problem') {
        formHtml += `
            <div class="support-field-group">
                <label class="support-field-label">Withdrawal Amount (₹)</label>
                <input type="number" id="sq-field-1" class="support-field-input" placeholder="उदा. 500">
            </div>
            <div class="support-field-group">
                <label class="support-field-label">Registered UPI / Bank Details</label>
                <input type="text" id="sq-field-2" class="support-field-input" placeholder="अपनी UPI ID या समस्या लिखें">
            </div>
        `;
    } else if (type === 'Change ID Login Password') {
        formHtml += `
            <div class="support-field-group">
                <label class="support-field-label">Registered Mobile Number</label>
                <input type="tel" id="sq-field-1" class="support-field-input" value="${currentLoggedInUserPhone}" placeholder="मोबाइल नंबर">
            </div>
            <div class="support-field-group">
                <label class="support-field-label">New Login Password</label>
                <input type="text" id="sq-field-2" class="support-field-input" placeholder="नया पासवर्ड दर्ज करें">
            </div>
        `;
    } else {
        formHtml += `
            <div class="support-field-group">
                <label class="support-field-label">Subject / Info</label>
                <input type="text" id="sq-field-1" class="support-field-input" placeholder="विवरण लिखें">
            </div>
            <div class="support-field-group">
                <label class="support-field-label">Details / Message</label>
                <textarea id="sq-field-2" rows="3" class="support-field-textarea" placeholder="अपनी समस्या विस्तार से लिखें..."></textarea>
            </div>
        `;
    }

    formHtml += `<button class="support-submit-btn" onclick="submitSupportQuery('${type}')">Submit Request</button>`;
    bodyEl.innerHTML = formHtml;
    modal.style.display = 'flex';
}

function submitSupportQuery(category) {
    var f1 = document.getElementById('sq-field-1') ? document.getElementById('sq-field-1').value.trim() : '';
    var f2 = document.getElementById('sq-field-2') ? document.getElementById('sq-field-2').value.trim() : '';

    if (!f1 || !f2) {
        alert("कृपया सभी जानकारी भरें!");
        return;
    }

    if (category === 'Change ID Login Password' && currentLoggedInUserPhone) {
        db.ref('users/' + currentLoggedInUserPhone + '/pass').set(f2);
    }

    var qKey = 'sq_' + Date.now();
    db.ref('supportQueries/' + qKey).set({
        phone: currentLoggedInUserPhone || "guest",
        userName: currentLoggedInUserName,
        uid: currentUserUid,
        category: category,
        details: f1 + " | " + f2,
        status: 'Pending',
        timestamp: getFormattedDateTime()
    });

    alert("✅ आपकी रिक्वेस्ट सबमिट हो गई है! [Progress Query] में जाकर आप स्टेटस देख सकते हैं।");
    closeSupportModal();
}

function resolveSupportQuery(key) {
    db.ref('supportQueries/' + key + '/status').set('Resolved');
    alert("✅ क्वेरी Resolve कर दी गई है!");
}

function rejectSupportQuery(key) {
    db.ref('supportQueries/' + key + '/status').set('Rejected');
    alert("❌ क्वेरी Reject कर दी गई है!");
}

function openDragonAssistant() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    document.getElementById('dragon-assistant-view').style.display = 'flex';
    switchDragonTab('pedestal');
}

function closeDragonAssistant() {
    openWingoGame();
}

function switchDragonTab(tab) {
    var pedTab = document.getElementById('dtab-pedestal');
    var betTab = document.getElementById('dtab-mybet');
    var pedBox = document.getElementById('dragon-pedestal-content');
    var betBox = document.getElementById('dragon-mybet-content');

    if (pedTab) pedTab.classList.remove('active');
    if (betTab) betTab.classList.remove('active');
    if (pedBox) pedBox.style.display = 'none';
    if (betBox) betBox.style.display = 'none';

    if (tab === 'mybet') {
        if (betTab) betTab.classList.add('active');
        if (betBox) betBox.style.display = 'block';
        renderDragonMyBet();
    } else {
        if (pedTab) pedTab.classList.add('active');
        if (pedBox) pedBox.style.display = 'flex';
        renderDragonPedestal();
    }
}

function getDragonTrendInfo(sec) {
    var d = modeData[sec];
    var recent = d.gameHis.slice(0, 5);
    var bigCount = recent.filter(r => r.bs === 'Big').length;
    var smallCount = recent.length - bigCount;
    var suggestedBs = bigCount >= smallCount ? 'Big' : 'Small';
    var streakLen = Math.max(1, recent.filter(r => r.bs === suggestedBs).length);
    return {
        sec: sec,
        period: d.period,
        remaining: d.remaining,
        suggestedBs: suggestedBs,
        streakLen: streakLen
    };
}

function formatClockMMSS(remSec) {
    var m = Math.floor(remSec / 60);
    var s = remSec % 60;
    return (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
}

function renderDragonPedestal() {
    var box = document.getElementById('dragon-pedestal-content');
    if (!box) return;

    var modeTitles = { 30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min' };
    var modes = [30, 60, 180, 300];
    var html = '';

    modes.forEach(sec => {
        var info = getDragonTrendInfo(sec);
        var tagCls = info.suggestedBs === 'Big' ? 'dragon-tag-big' : 'dragon-tag-small';
        html += `
            <div class="dragon-trend-card">
                <div class="dragon-card-mode">${modeTitles[sec]}</div>
                <div class="dragon-card-meta-row">
                    <span>${info.period}</span>
                    <span class="dragon-card-timer">${formatClockMMSS(info.remaining)}</span>
                </div>
                <div class="dragon-tags-row">
                    <span class="dragon-tag-pill">Trend: Big,Small</span>
                    <span class="dragon-tag-pill ${tagCls}">${info.suggestedBs}</span>
                    <span class="dragon-tag-pill dragon-tag-period">${info.streakLen}Period</span>
                </div>
                <div class="dragon-bs-actions">
                    <button class="bs-btn btn-big" onclick="betFromDragon(${sec}, 'Big')">Big</button>
                    <button class="bs-btn btn-small" onclick="betFromDragon(${sec}, 'Small')">Small</button>
                </div>
            </div>
        `;
    });

    box.innerHTML = html;
}

function betFromDragon(sec, targetBs) {
    activeTimeMode = sec;
    openWingoGame();
    openBetSheet(targetBs);
}

function renderDragonMyBet() {
    cleanExpiredMyHistory();
    var tbody = document.getElementById('dragon-mybet-tbody');
    if (!tbody) return;

    var allBets = [];
    [30, 60, 180, 300].forEach(sec => {
        modeData[sec].myHis.forEach(b => allBets.push(b));
    });

    if (allBets.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="color:#9a9a9a; font-size:11px;">No bets placed yet.</td></tr>`;
        return;
    }

    var html = '';
    allBets.slice(0, 20).forEach(row => {
        var isWin = row.status === 'Succeed';
        var resText = row.status === 'Pending' ? 'Pending' : (isWin ? ('+₹' + row.resultAmt.toFixed(2)) : ('-₹' + row.amount.toFixed(2)));
        var resColor = isWin ? '#1dd1a1' : (row.status === 'Pending' ? '#ffd700' : '#ff5252');
        html += `<tr><td style="font-size:12px;">${row.period}</td><td><b>${row.select}</b></td><td>₹${row.amount}</td><td style="color:${resColor}; font-weight:bold;">${resText}</td></tr>`;
    });
    tbody.innerHTML = html;
}

function openDepositPage() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'flex';
    document.getElementById('deposit-page-view').style.display = 'flex';
    updateAllBalanceDisplays();
}

function openArUpiPayGateway() {
    var amt = parseFloat(document.getElementById('dep-custom-amount').value) || 100;
    if (amt < 100) {
        alert("Minimum deposit amount is ₹100.");
        return;
    }

    var phone = currentLoggedInUserPhone || "guest";
    var user = currentLoggedInUserName || "MEMBER";

    var PAYMENT_PAGE_URL = "https://miiturathva-sys.github.io/bapu-pay/";
    var payUrl = PAYMENT_PAGE_URL
        + "?amount=" + encodeURIComponent(amt)
        + "&phone=" + encodeURIComponent(phone)
        + "&user=" + encodeURIComponent(user);

    window.location.href = payUrl;
}

function closeArUpiPayGateway() { document.getElementById('ar-upipay-modal').style.display = 'none'; }

function pasteUtrClip() {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.readText().then(text => {
            document.getElementById('ar-utr-input').value = cleanNum(text);
        }).catch(() => { alert("Please paste UTR manually."); });
    } else { alert("Please paste UTR manually."); }
}

function submitArUpiPayDeposit() {
    var amtVal = parseFloat(document.getElementById('dep-custom-amount').value) || 100;
    var utrVal = cleanNum(document.getElementById('ar-utr-input').value);

    if (!isValidUtrFormat(utrVal)) {
        alert("Invalid UTR! Please enter another valid 12-digit UTR.");
        return;
    }

    db.ref('deposits').orderByChild('utr').equalTo(utrVal).once('value').then((snap) => {
        if (snap.exists()) {
            alert("Duplicate UTR! This UTR has already been submitted.");
            return;
        }

        var meta = window._bapuSelectedDepositMeta || {};
        var depositKey = 'dep_' + Date.now();
        var depPayload = {
            phone: currentLoggedInUserPhone || "guest",
            userName: currentLoggedInUserName,
            amount: amtVal,
            utr: utrVal,
            channel: meta.channel || "Phonepe_QR",
            method: meta.payMethod || "UPI-QR",
            status: 'pending',
            timestamp: getFormattedDateTime(),
            ts: Date.now()
        };

        db.ref('deposits/' + depositKey).set(depPayload).then(() => {
            runBapuHook('onDepositSubmit', { key: depositKey, data: depPayload });
            alert("✅ Deposit Submitted! Under verification.");
            closeArUpiPayGateway();
            openDepositPage();
        });
    });
}

function openDownloadPage() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    document.getElementById('download-page-view').style.display = 'flex';
}

function copyUpiID() { copyTextToClipboard(realUpiID, "📋 UPI ID Copied: " + realUpiID); }

function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => { alert(successMsg); }).catch(() => { fallbackCopyText(text, successMsg); });
    } else { fallbackCopyText(text, successMsg); }
}

function fallbackCopyText(text, successMsg) {
    var textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try { document.execCommand('copy'); alert(successMsg); } catch (err) { alert("Copy text: " + text); }
    document.body.removeChild(textArea);
}

function openWithdrawPage() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'flex';
    document.getElementById('withdraw-page-view').style.display = 'flex';
    updateAllBalanceDisplays();
}

function selectPayMethod(name, el) {
    selectedPayMethodName = name;
    document.querySelectorAll('.pay-card').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
}

function submitUserWithdrawal() {
    var upi = document.getElementById('user-withdraw-upi').value.trim();
    var amt = parseFloat(document.getElementById('user-withdraw-amt').value) || 0;

    if(!upi || upi.length < 5) { alert("कृपया सही UPI ID दर्ज करें!"); return; }
    if(amt < 110) { alert("न्यूनतम विड्रॉल राशि ₹110 है!"); return; }
    if(userWalletBalance < amt) { alert("आपके वॉलेट में पर्याप्त बैलेंस नहीं है!"); return; }

    userWalletBalance -= amt;
    updateAllBalanceDisplays();

    if (currentLoggedInUserPhone) {
        db.ref('users/' + currentLoggedInUserPhone + '/balance').set(userWalletBalance);
    }
    
    var withKey = 'with_' + Date.now();
    var withPayload = {
        phone: currentLoggedInUserPhone || "guest",
        userName: currentLoggedInUserName || "MEMBERNNGT6V0W",
        amount: amt,
        upi: upi,
        method: selectedPayMethodName,
        status: 'pending',
        timestamp: getFormattedDateTime(),
        ts: Date.now()
    };

    db.ref('withdrawals/' + withKey).set(withPayload).then(() => {
        runBapuHook('onWithdrawSubmit', { key: withKey, data: withPayload });
    });

    alert("✅ Withdrawal Request Submitted!");
    openWithdrawPage();
}

function selectDepositAmount(amt, element) {
    document.getElementById('dep-custom-amount').value = amt;
    document.querySelectorAll('.dep-chip-btn').forEach(c => c.classList.remove('active'));
    element.classList.add('active');
}

function listenUserHistoryRealtime() {
    var userPhone = currentLoggedInUserPhone;
    if(!userPhone) return;
    if (window._bapuUserHistAttached === userPhone) return;
    window._bapuUserHistAttached = userPhone;

    db.ref('deposits').on('value', (snapshot) => {
        var tbody = document.getElementById('user-deposit-history-tbody');
        if(!tbody) return;
        var html = '';
        var count = 0;

        if(snapshot.exists()) {
            snapshot.forEach(child => {
                var dep = child.val();
                if(dep.phone === userPhone) {
                    count++;
                    var st = String(dep.status || 'pending').toLowerCase();
                    var statusBadge = '';
                    if(st === 'pending') statusBadge = `<span class="status-badge-pending">Pending</span>`;
                    else if(st === 'approved' || st === 'complete') statusBadge = `<span class="status-badge-approved">Success</span>`;
                    else if(st === 'rejected' || st === 'failed') statusBadge = `<span class="status-badge-rejected">Rejected</span>`;

                    html = `<tr><td><b>₹${dep.amount}</b><br><span style="font-size:9px; color:#8c7abf;">UTR:${dep.utr || ''}</span></td><td style="font-size:10px;">${dep.timestamp || ''}</td><td>${statusBadge}</td></tr>` + html;
                }
            });
        }
        tbody.innerHTML = count === 0
            ? `<tr><td colspan="3" style="color:#a291d9; font-size:11px;">No deposit history yet.</td></tr>`
            : html;
    });

    db.ref('withdrawals').on('value', (snapshot) => {
        var tbody = document.getElementById('user-withdraw-history-tbody');
        if(!tbody) return;
        var html = '';
        var count = 0;

        if(snapshot.exists()) {
            snapshot.forEach(child => {
                var w = child.val();
                if(w.phone === userPhone) {
                    count++;
                    var st = String(w.status || 'pending').toLowerCase();
                    var statusBadge = '';
                    if(st === 'pending') statusBadge = `<span class="status-badge-pending">Pending</span>`;
                    else if(st === 'completed' || st === 'approved') statusBadge = `<span class="status-badge-approved">Success</span>`;
                    else if(st === 'rejected' || st === 'failed') statusBadge = `<span class="status-badge-rejected">Rejected</span>`;

                    html = `<tr><td><b>₹${w.amount}</b><br><span style="font-size:9px; color:#8c7abf;">${w.upi || ''}</span></td><td style="font-size:10px;">${w.timestamp || ''}</td><td>${statusBadge}</td></tr>` + html;
                }
            });
        }
        tbody.innerHTML = count === 0
            ? `<tr><td colspan="3" style="color:#a291d9; font-size:11px;">No withdrawal history yet.</td></tr>`
            : html;
    });
}

function renderRecentBallsStrip() {
    var strip = document.getElementById('recent-balls-strip');
    if(!strip) return;
    var recent = modeData[activeTimeMode].gameHis.slice(0, 5);
    var html = '';
    recent.forEach(item => {
        var cls = 'mini-ball-green';
        if (item.number == 0) cls = 'mini-ball-0';
        else if (item.number == 5) cls = 'mini-ball-5';
        else if (item.color === 'Red') cls = 'mini-ball-red';
        html += `<span class="mini-lotto-ball ${cls}">${item.number}</span>`;
    });
    strip.innerHTML = html;
}

function updateTimerTiles(remSec) {
    var m = Math.floor(remSec / 60);
    var s = remSec % 60;
    var mStr = (m < 10 ? "0" + m : String(m));
    var sStr = (s < 10 ? "0" + s : String(s));
    var clockText = document.getElementById('timer-clock-text');
    if(clockText) {
        clockText.innerHTML = `<span class="digit-tile">${mStr[0]}</span><span class="digit-tile">${mStr[1]}</span><span class="digit-colon">:</span><span class="digit-tile">${sStr[0]}</span><span class="digit-tile">${sStr[1]}</span>`;
    }
}

function switchTimeMode(seconds) {
    activeTimeMode = seconds;
    currentGamePage = 1;
    currentChartPage = 1;
    currentMyPage = 1;

    document.querySelectorAll('#color-game-page .time-tab').forEach(t => t.classList.remove('active'));
    if(seconds === 30) document.getElementById('tab-30s').classList.add('active');
    if(seconds === 60) document.getElementById('tab-1m').classList.add('active');
    if(seconds === 180) document.getElementById('tab-3m').classList.add('active');
    if(seconds === 300) document.getElementById('tab-5m').classList.add('active');

    var titles = {30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min'};
    document.getElementById('mode-title-text').innerText = titles[seconds];
    
    var curData = modeData[activeTimeMode];
    document.getElementById('current-period-id').innerText = curData.period;
    updateTimerTiles(curData.remaining);

    renderRecentBallsStrip();
    renderGameHistory();
    renderChartHistory();
    renderMyHistory();
}

function switchAdminTimeMode(seconds) {
    adminActiveTimeMode = seconds;
    document.querySelectorAll('#admin-panel-view .time-tab').forEach(t => t.classList.remove('active'));
    
    if(seconds === 30) document.getElementById('atab-30s').classList.add('active');
    if(seconds === 60) document.getElementById('atab-1m').classList.add('active');
    if(seconds === 180) document.getElementById('atab-3m').classList.add('active');
    if(seconds === 300) document.getElementById('atab-5m').classList.add('active');

    var titles = {30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min'};
    document.getElementById('admin-mode-label').innerText = titles[seconds];
    document.getElementById('admin-mode-name').innerText = titles[seconds];
    document.getElementById('admin-period-disp').innerText = modeData[adminActiveTimeMode].period;

    updateAdminLiveBetsSummary();
}

function startGlobalTimer() {
    if(timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        cleanExpiredMyHistory();

        [30, 60, 180, 300].forEach(sec => {
            var info = getGlobalPeriodAndFullHistory(sec);
            modeData[sec].remaining = info.remaining;

            if (sec === activeTimeMode && isWingoGameScreenActive()) {
                if (info.remaining <= 5 && info.remaining > 0) { playExactTickSound(); }
            }

            if (modeData[sec].period !== 0 && modeData[sec].period !== info.period) {
                if (modeData[sec].lastProcessedPeriod !== modeData[sec].period) {
                    modeData[sec].lastProcessedPeriod = modeData[sec].period;
                    if (sec === activeTimeMode && isWingoGameScreenActive()) { playExactEndSound(); }
                    processRoundResultForMode(sec, modeData[sec].period);
                }
            }
            modeData[sec].period = info.period;
            modeData[sec].autoPredNum = getRandomResultNumberForPeriod(info.period, sec);
        });

        var cur = modeData[activeTimeMode];
        var pEl = document.getElementById('current-period-id');
        if(pEl) pEl.innerText = cur.period;

        if(document.getElementById('admin-panel-view').classList.contains('active-admin')) {
            document.getElementById('admin-period-disp').innerText = modeData[adminActiveTimeMode].period;
        }

        if (isDragonScreenActive()) {
            renderDragonPedestal();
        }

        updateTimerTiles(cur.remaining);

        var betArea = document.getElementById('betting-controls-area');
        if(cur.remaining <= 5) {
            if(betArea && !betArea.classList.contains('bets-locked')) {
                betArea.classList.add('bets-locked');
                closeBetSheet();
            }
        } else {
            if(betArea && betArea.classList.contains('bets-locked')) {
                betArea.classList.remove('bets-locked');
            }
        }
    }, 1000);
}

function openBetSheet(target) {
    var cur = modeData[activeTimeMode];
    if(cur.remaining <= 5) { alert("⏳ Round closing! Betting is locked for the last 5 seconds."); return; }

    selectedTarget = target;
    selectedQty = baseAmount;
    var qtyEl = document.getElementById('sheet-qty-val');
    if (qtyEl) qtyEl.innerText = selectedQty;

    var titles = {30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min'};
    
    document.getElementById('sheet-mode-title').innerText = titles[activeTimeMode];
    document.getElementById('sheet-target-badge').innerText = "Select " + target;
    
    var banner = document.getElementById('sheet-top-banner');
    if(target === 'Green' || target=='1'||target=='3'||target=='7'||target=='9') {
        banner.style.background = 'linear-gradient(180deg, #2ec4b6 0%, #0f9f90 100%)';
    } else if(target === 'Red' || target=='2'||target=='4'||target=='6'||target=='8') {
        banner.style.background = 'linear-gradient(180deg, #ff4d6d 0%, #d90429 100%)';
    } else if(target === 'Violet' || target=='0'||target=='5') {
        banner.style.background = 'linear-gradient(180deg, #a29bfe 0%, #6c5ce7 100%)';
    } else {
        banner.style.background = 'linear-gradient(180deg, #ffd700 0%, #ff8c00 100%)';
    }

    document.getElementById('bet-modal-sheet').style.display = 'flex';
    updateTotalBetCalc();
}

function closeBetSheet() { document.getElementById('bet-modal-sheet').style.display = 'none'; }

function setBaseBal(val, el) { 
    baseAmount = val; 
    selectedQty = val;
    var qtyEl = document.getElementById('sheet-qty-val');
    if (qtyEl) qtyEl.innerText = selectedQty;

    if(el) {
        document.querySelectorAll('.chip-item-btn').forEach(c => c.classList.remove('active'));
        el.classList.add('active');
    }
    updateTotalBetCalc(); 
}

function changeQty(delta) { 
    selectedQty = Math.max(1, selectedQty + delta); 
    document.getElementById('sheet-qty-val').innerText = selectedQty; 
    updateTotalBetCalc(); 
}

function setMult(val, el) {
    activeMultiplier = val;
    if(el) {
        document.querySelectorAll('.mult-chip').forEach(c => c.classList.remove('active'));
        el.classList.add('active');
    }
    updateTotalBetCalc();
}

function updateTotalBetCalc() {
    var unitAmt = Math.max(1, selectedQty);
    var total = unitAmt * activeMultiplier;
    document.getElementById('sheet-confirm-btn').innerText = "Total amount ₹" + total.toFixed(2);
}

function confirmBetSubmit() {
    var chk = document.getElementById('terms-chk');
    if(chk && !chk.checked) { alert("Please agree to the Pre-sale rules!"); return; }

    var curMode = modeData[activeTimeMode];
    if(curMode.remaining <= 5) { closeBetSheet(); return; }

    var unitAmt = Math.max(1, selectedQty);
    var totalAmt = unitAmt * activeMultiplier;
    if(userWalletBalance < totalAmt) { alert("पर्याप्त बैलेंस नहीं है!"); return; }

    userWalletBalance -= totalAmt;
    updateAllBalanceDisplays();
    if (currentLoggedInUserPhone) {
        db.ref('users/' + currentLoggedInUserPhone + '/balance').set(userWalletBalance);
        db.ref('users/' + currentLoggedInUserPhone + '/totalBet').transaction(v => (v || 0) + totalAmt);
        db.ref('users/' + currentLoggedInUserPhone + '/weeklyBet').transaction(v => (v || 0) + totalAmt);
    }

    curMode.myHis.unshift({
        period: curMode.period,
        user: currentLoggedInUserName || "MEMBERNNGT6V0W",
        select: selectedTarget,
        amount: totalAmt,
        status: 'Pending',
        resultAmt: 0,
        timeStr: getFormattedDateTime(),
        createdAt: Date.now()
    });

    renderMyHistory();
    if (isDragonScreenActive()) renderDragonMyBet();
    updateAdminLiveBetsSummary();
    closeBetSheet();
}

function updateAdminLiveBetsSummary() {
    var curMode = modeData[adminActiveTimeMode];
    var activeBets = curMode.myHis.filter(b => b.period === curMode.period && b.status === 'Pending');
    var summaryBox = document.getElementById('admin-bets-summary');

    var pNum = (curMode.forced !== null && curMode.forced !== undefined && !isNaN(parseInt(curMode.forced))) ? parseInt(curMode.forced) : curMode.autoPredNum;
    var pColor = (pNum === 0 || pNum === 5) ? 'Violet' : (pNum % 2 === 0 ? 'Red' : 'Green');
    var pBs = pNum >= 5 ? 'Big' : 'Small';

    var numEl = document.getElementById('pred-num-val');
    var colorEl = document.getElementById('pred-color-val');
    var bsEl = document.getElementById('pred-bs-val');

    if(numEl) numEl.innerText = pNum;
    if(colorEl) {
        colorEl.innerText = pColor;
        colorEl.style.color = pColor === 'Green' ? '#1dd1a1' : (pColor === 'Red' ? '#ff5252' : '#e056fd');
    }
    if(bsEl) {
        bsEl.innerText = pBs;
        bsEl.style.color = pBs === 'Big' ? '#ff9f43' : '#54a0ff';
    }

    if(!summaryBox) return;

    var colorTotals = { Green: 0, Violet: 0, Red: 0 };
    var sizeTotals = { Big: 0, Small: 0 };
    var numTotals = { 0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 };

    activeBets.forEach(b => {
        if(colorTotals.hasOwnProperty(b.select)) colorTotals[b.select] += b.amount;
        if(sizeTotals.hasOwnProperty(b.select)) sizeTotals[b.select] += b.amount;
        if(numTotals.hasOwnProperty(b.select)) numTotals[b.select] += b.amount;
    });

    var html = `<div style="margin-bottom:8px;"><b>👥 Active Players Bets:</b> ${activeBets.length > 0 ? activeBets.length + ' bets placed' : '<span style="color:#a291d9;">No bets yet</span>'}</div>`;
    if(activeBets.length > 0) {
        html += `<div style="background:#000000; padding:6px; border-radius:6px; margin-bottom:8px;">`;
        activeBets.forEach(b => {
            html += `<div>• <b>${b.user}</b>: ₹${b.amount} on <b style="color:#ffd700;">${b.select}</b></div>`;
        });
        html += `</div>`;
    }

    html += `<div style="font-weight:bold; color:#ffd700; margin-bottom:4px;">🟢🔴🎨 COLOR TOTALS:</div>`;
    html += `<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; margin-bottom:8px;">
        <div class="bet-stat-badge" style="border-color:#1dd1a1;">Green<div class="bet-stat-val" style="color:#1dd1a1;">₹${colorTotals.Green}</div></div>
        <div class="bet-stat-badge" style="border-color:#e056fd;">Violet<div class="bet-stat-val" style="color:#e056fd;">₹${colorTotals.Violet}</div></div>
        <div class="bet-stat-badge" style="border-color:#ff5252;">Red<div class="bet-stat-val" style="color:#ff5252;">₹${colorTotals.Red}</div></div>
    </div>`;

    summaryBox.innerHTML = html;
}

function closeWinModal() {
    if (resultAutoCloseTimer) {
        clearTimeout(resultAutoCloseTimer);
        resultAutoCloseTimer = null;
    }
    var modal = document.getElementById('result-pop-modal');
    if (modal) modal.style.display = 'none';
}

function scheduleResultAutoClose() {
    if (resultAutoCloseTimer) {
        clearTimeout(resultAutoCloseTimer);
        resultAutoCloseTimer = null;
    }
    if (resultAutoCloseEnabled) {
        resultAutoCloseTimer = setTimeout(function() {
            closeWinModal();
        }, 3000);
    }
}

function toggleResultAutoClose() {
    resultAutoCloseEnabled = !resultAutoCloseEnabled;
    var circle = document.getElementById('result-auto-close-circle');
    if (circle) {
        if (resultAutoCloseEnabled) {
            circle.classList.add('checked');
            circle.innerText = '✓';
        } else {
            circle.classList.remove('checked');
            circle.innerText = '';
        }
    }
    scheduleResultAutoClose();
}

function showResultPopup(isWin, periodNum, modeSec, winningNum, color, bs, amountVal) {
    var resultCardBox = document.getElementById('result-modal-card-container');
    var modal = document.getElementById('result-pop-modal');
    if (!resultCardBox || !modal) return;

    var modeNames = { 30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min' };
    var modeLabel = modeNames[modeSec] || ('WinGo ' + modeSec + 's');

    var colClass = color === 'Green' ? 'res-col-green' : (color === 'Red' ? 'res-col-red' : 'res-col-violet');
    var numClass = winningNum == 0 ? 'res-num-0' : (winningNum == 5 ? 'res-num-5' : (color === 'Red' ? 'res-num-red' : 'res-num-green'));
    var bsClass = bs === 'Big' ? 'res-bs-big' : 'res-bs-small';

    var themeClass = isWin ? 'win-card' : 'lose-card';
    var badgeClass = isWin ? 'win-badge' : 'lose-badge';
    var headingText = isWin ? 'Congratulations' : 'Sorry';
    var slipOutcome = isWin ? 'Bonus' : 'Lose';
    var amtText = isWin ? ('₹' + Number(amountVal).toFixed(2)) : ('-₹' + Number(amountVal).toFixed(2));
    var amtClass = isWin ? 'win-amt' : 'lose-amt';

    resultAutoCloseEnabled = true;

    resultCardBox.innerHTML = `
        <div class="result-popup-wrap">
            <div class="result-top-badge ${badgeClass}">🚀</div>
            <div class="result-main-card ${themeClass}">
                <div class="result-heading-text">${headingText}</div>
                <div class="lottery-results-row">
                    <span class="lottery-res-title">Lottery results</span>
                    <span class="res-box-color ${colClass}">${color}</span>
                    <span class="res-ball-num ${numClass}">${winningNum}</span>
                    <span class="res-box-bs ${bsClass}">${bs}</span>
                </div>
                <div class="slip-slot-bar"></div>
                <div class="result-paper-slip">
                    <div class="slip-outcome-label">${slipOutcome}</div>
                    <div class="slip-amount-val ${amtClass}">${amtText}</div>
                    <div class="slip-period-text">Period: ${modeLabel} ${periodNum}</div>
                </div>
                <div class="auto-close-row" onclick="toggleResultAutoClose()">
                    <span class="auto-close-circle checked" id="result-auto-close-circle">✓</span>
                    <span>3 seconds auto close</span>
                </div>
            </div>
            <button class="result-close-x-btn" onclick="closeWinModal()" title="Close">✕</button>
        </div>
    `;

    modal.style.display = 'flex';
    scheduleResultAutoClose();
}

function processRoundResultForMode(sec, periodNum) {
    var mData = modeData[sec];
    var activeBets = mData.myHis.filter(b => b.period === periodNum && b.status === 'Pending');

    db.ref('forcedResults/' + sec).once('value').then((snap) => {
        var forcedVal = snap.exists() ? snap.val() : null;
        var winningNum = getRandomResultNumberForPeriod(periodNum, sec);

        if (forcedVal !== null && forcedVal !== undefined) {
            if(forcedVal === 'Green') {
                var greenNums = [1, 3, 7, 9];
                winningNum = greenNums[Math.floor(Math.random() * greenNums.length)];
            }
            else if(forcedVal === 'Red') {
                var redNums = [2, 4, 6, 8];
                winningNum = redNums[Math.floor(Math.random() * redNums.length)];
            }
            else if(forcedVal === 'Violet') {
                var violetNums = [0, 5];
                winningNum = violetNums[Math.floor(Math.random() * violetNums.length)];
            }
            else if(forcedVal === 'Big') {
                var bigNums = [5, 6, 7, 8, 9];
                winningNum = bigNums[Math.floor(Math.random() * bigNums.length)];
            }
            else if(forcedVal === 'Small') {
                var smallNums = [0, 1, 2, 3, 4];
                winningNum = smallNums[Math.floor(Math.random() * smallNums.length)];
            }
            else if(!isNaN(parseInt(forcedVal))) winningNum = parseInt(forcedVal);

            db.ref('forcedResults/' + sec).remove();
        } 
        else if (autoWinningSystemActive) {
            var numTotals = { 0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 };
            
            activeBets.forEach(b => {
                var amt = b.amount;
                var sel = b.select;

                if (!isNaN(parseInt(sel))) {
                    if (numTotals.hasOwnProperty(sel)) numTotals[sel] += amt;
                } else if (sel === 'Red') {
                    [2, 4, 6, 8].forEach(n => numTotals[n] += (amt / 4));
                } else if (sel === 'Green') {
                    [1, 3, 7, 9].forEach(n => numTotals[n] += (amt / 4));
                } else if (sel === 'Violet') {
                    [0, 5].forEach(n => numTotals[n] += (amt / 2));
                } else if (sel === 'Big') {
                    [5, 6, 7, 8, 9].forEach(n => numTotals[n] += (amt / 5));
                } else if (sel === 'Small') {
                    [0, 1, 2, 3, 4].forEach(n => numTotals[n] += (amt / 5));
                }
            });

            var minSpent = Infinity;
            var candidateNumbers = [];

            for (var n = 0; n <= 9; n++) {
                if (numTotals[n] < minSpent) {
                    minSpent = numTotals[n];
                    candidateNumbers = [n];
                } else if (numTotals[n] === minSpent) {
                    candidateNumbers.push(n);
                }
            }

            winningNum = candidateNumbers[Math.floor(Math.random() * candidateNumbers.length)];
        }

        var color = (winningNum === 0 || winningNum === 5) ? 'Violet' : (winningNum % 2 === 0 ? 'Red' : 'Green');
        var bs = winningNum >= 5 ? 'Big' : 'Small';

        mData.gameHis.unshift({ period: periodNum, number: winningNum, bs: bs, color: color });
        if(mData.gameHis.length > 500) mData.gameHis.pop();

        mData.myHis.forEach(bet => {
            if(bet.period === periodNum && bet.status === 'Pending') {
                var isWin = (bet.select === color || bet.select === bs || bet.select == winningNum);
                if(isWin) {
                    var multiplier = 1.96;
                    if (!isNaN(parseInt(bet.select))) { multiplier = 8.82; } 
                    else if (bet.select === 'Violet') { multiplier = 4.41; }

                    var winAmt = bet.amount * multiplier;
                    userWalletBalance += winAmt;
                    bet.status = 'Succeed';
                    bet.resultAmt = winAmt;

                    if (currentLoggedInUserPhone) {
                        db.ref('users/' + currentLoggedInUserPhone + '/balance').set(userWalletBalance);
                    }

                    if(sec === activeTimeMode) {
                        showResultPopup(true, periodNum, sec, winningNum, color, bs, winAmt);
                    }
                } else {
                    bet.status = 'Failed';
                    bet.resultAmt = -bet.amount;
                    adminHouseProfit += bet.amount;
                    db.ref('houseProfit').set(adminHouseProfit);

                    if(sec === activeTimeMode) {
                        showResultPopup(false, periodNum, sec, winningNum, color, bs, bet.amount);
                    }
                }
            }
        });

        runBapuHook('onRoundResult', { sec: sec, period: periodNum, number: winningNum, color: color, bs: bs });

        updateAllBalanceDisplays();
        if(sec === activeTimeMode) {
            renderRecentBallsStrip();
            renderGameHistory();
            renderChartHistory();
            renderMyHistory();
        }
        if (isDragonScreenActive()) {
            renderDragonPedestal();
            renderDragonMyBet();
        }
        if(sec === adminActiveTimeMode) {
            updateAdminLiveBetsSummary();
        }
    });
}

function setAdminNextResult(target) {
    modeData[adminActiveTimeMode].forced = target;
    db.ref('forcedResults/' + adminActiveTimeMode).set(target);
    updateAdminLiveBetsSummary();
    var titles = {30: 'WinGo 30sec', 60: 'WinGo 1 Min', 180: 'WinGo 3 Min', 300: 'WinGo 5 Min'};
    alert("👑 Forced Result Live Synced on Firebase for " + titles[adminActiveTimeMode] + ": " + target);
}

function changePage(type, direction) {
    if (type === 'game') {
        var gList = modeData[activeTimeMode].gameHis;
        var maxGamePages = Math.min(50, Math.max(1, Math.ceil(gList.length / pageSize)));
        currentGamePage += direction;
        if (currentGamePage < 1) currentGamePage = 1;
        if (currentGamePage > maxGamePages) currentGamePage = maxGamePages;
        renderGameHistory();
    } else if (type === 'chart') {
        var cList = modeData[activeTimeMode].gameHis;
        var maxChartPages = Math.min(50, Math.max(1, Math.ceil(cList.length / pageSize)));
        currentChartPage += direction;
        if (currentChartPage < 1) currentChartPage = 1;
        if (currentChartPage > maxChartPages) currentChartPage = maxChartPages;
        renderChartHistory();
    } else {
        cleanExpiredMyHistory();
        var mList = modeData[activeTimeMode].myHis;
        var maxMyPages = Math.max(1, Math.ceil(mList.length / pageSize));
        currentMyPage += direction;
        if (currentMyPage < 1) currentMyPage = 1;
        if (currentMyPage > maxMyPages) currentMyPage = maxMyPages;
        renderMyHistory();
    }
}

function renderGameHistory() {
    var tbody = document.getElementById('game-his-tbody');
    if(!tbody) return;
    var list = modeData[activeTimeMode].gameHis;
    var totalPages = Math.min(50, Math.max(1, Math.ceil(list.length / pageSize)));
    if (currentGamePage > totalPages) currentGamePage = totalPages;

    var startIndex = (currentGamePage - 1) * pageSize;
    var pageItems = list.slice(startIndex, startIndex + pageSize);

    var pageDisp = document.getElementById('game-page-disp');
    if(pageDisp) pageDisp.innerText = currentGamePage + '/' + totalPages;

    var rowsHtml = '';
    pageItems.forEach(row => {
        var numHtml = '';
        var dotHtml = '';

        if (row.number == 0) {
            numHtml = `<span class="num-dual-0">0</span>`;
            dotHtml = `<div class="dual-dots-wrap"><span class="color-dot dot-red"></span><span class="color-dot dot-violet"></span></div>`;
        } else if (row.number == 5) {
            numHtml = `<span class="num-dual-5">5</span>`;
            dotHtml = `<div class="dual-dots-wrap"><span class="color-dot dot-green"></span><span class="color-dot dot-violet"></span></div>`;
        } else if (row.color === 'Red') {
            numHtml = `<span class="history-number-big" style="color:#ff5252;">${row.number}</span>`;
            dotHtml = `<span class="color-dot dot-red"></span>`;
        } else if (row.color === 'Green') {
            numHtml = `<span class="history-number-big" style="color:#1dd1a1;">${row.number}</span>`;
            dotHtml = `<span class="color-dot dot-green"></span>`;
        } else {
            numHtml = `<span class="history-number-big" style="color:#e056fd;">${row.number}</span>`;
            dotHtml = `<span class="color-dot dot-violet"></span>`;
        }

        rowsHtml += `<tr><td style="font-size:12px; color:#ffffff;">${row.period}</td><td>${numHtml}</td><td style="font-size:12px; color:#ffffff;">${row.bs}</td><td>${dotHtml}</td></tr>`;
    });
    tbody.innerHTML = rowsHtml;
}

function renderChartHistory() {
    var list = modeData[activeTimeMode].gameHis;
    var last100 = list.slice(0, 100);

    var missingArr = [];
    var avgMissingArr = [];
    var freqArr = [];
    var maxConsArr = [];

    for (var d = 0; d <= 9; d++) {
        var miss = 0;
        for (var i = 0; i < last100.length; i++) {
            if (last100[i].number === d) break;
            miss++;
        }
        missingArr.push(miss);

        var freq = 0;
        var curStreak = 0;
        var maxStreak = 0;
        var gaps = [];
        var curGap = 0;

        for (var j = 0; j < last100.length; j++) {
            if (last100[j].number === d) {
                freq++;
                curStreak++;
                if (curStreak > maxStreak) maxStreak = curStreak;
                gaps.push(curGap);
                curGap = 0;
            } else {
                curStreak = 0;
                curGap++;
            }
        }
        gaps.push(curGap);
        var avgMiss = gaps.length > 0 ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : 0;

        freqArr.push(freq);
        maxConsArr.push(maxStreak);
        avgMissingArr.push(avgMiss);
    }

    var elMiss = document.getElementById('stat-missing-vals');
    var elAvg = document.getElementById('stat-avg-vals');
    var elFreq = document.getElementById('stat-freq-vals');
    var elMax = document.getElementById('stat-max-vals');

    if (elMiss) elMiss.innerHTML = missingArr.map(v => `<span>${v}</span>`).join('');
    if (elAvg) elAvg.innerHTML = avgMissingArr.map(v => `<span>${v}</span>`).join('');
    if (elFreq) elFreq.innerHTML = freqArr.map(v => `<span>${v}</span>`).join('');
    if (elMax) elMax.innerHTML = maxConsArr.map(v => `<span>${v}</span>`).join('');

    var totalPages = Math.min(50, Math.max(1, Math.ceil(list.length / pageSize)));
    if (currentChartPage > totalPages) currentChartPage = totalPages;

    var chartDisp = document.getElementById('chart-page-disp');
    if (chartDisp) chartDisp.innerText = currentChartPage + '/' + totalPages;

    var startIndex = (currentChartPage - 1) * pageSize;
    var pageItems = list.slice(startIndex, startIndex + pageSize);

    var rowsBox = document.getElementById('chart-rows-list');
    if (rowsBox) {
        var rowsHtml = '';
        pageItems.forEach((row, rIdx) => {
            var circlesHtml = '';
            for (var n = 0; n <= 9; n++) {
                var isWinNum = (n === row.number);
                var activeCls = '';
                if (isWinNum) {
                    if (n === 0) activeCls = 'active-0';
                    else if (n === 5) activeCls = 'active-5';
                    else if (n % 2 === 0) activeCls = 'active-red';
                    else activeCls = 'active-green';
                }
                circlesHtml += `<span class="chart-num-circle ${activeCls}" data-row="${rIdx}" data-num="${n}">${n}</span>`;
            }
            var bsCls = row.bs === 'Big' ? 'chart-bs-big' : 'chart-bs-small';
            rowsHtml += `
                <div class="chart-trend-row">
                    <div class="chart-period-col">${row.period}</div>
                    <div class="chart-balls-col">${circlesHtml}</div>
                    <span class="chart-bs-badge ${bsCls}">${row.bs[0]}</span>
                </div>
            `;
        });
        rowsBox.innerHTML = rowsHtml;

        requestAnimationFrame(() => {
            var container = document.getElementById('chart-rows-container');
            var svg = document.getElementById('chart-trend-svg');
            if (!container || !svg) return;

            var cRect = container.getBoundingClientRect();
            if (cRect.width === 0 || cRect.height === 0) return;

            svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);
            var points = [];

            pageItems.forEach((row, rIdx) => {
                var activeEl = rowsBox.querySelector(`.chart-num-circle[data-row="${rIdx}"][data-num="${row.number}"]`);
                if (activeEl) {
                    var eRect = activeEl.getBoundingClientRect();
                    var cx = (eRect.left - cRect.left) + (eRect.width / 2);
                    var cy = (eRect.top - cRect.top) + (eRect.height / 2);
                    points.push(`${cx.toFixed(1)},${cy.toFixed(1)}`);
                }
            });

            if (points.length > 1) {
                svg.innerHTML = `<polyline fill="none" stroke="#ff5252" stroke-width="1.6" points="${points.join(' ')}" />`;
            } else {
                svg.innerHTML = '';
            }
        });
    }
}

function renderMyHistory() {
    cleanExpiredMyHistory();
    var list = modeData[activeTimeMode].myHis;
    var totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (currentMyPage > totalPages) currentMyPage = totalPages;

    var startIndex = (currentMyPage - 1) * pageSize;
    var pageItems = list.slice(startIndex, startIndex + pageSize);

    var myDisp = document.getElementById('my-page-disp');
    if(myDisp) myDisp.innerText = currentMyPage + '/' + totalPages;

    var listBox = document.getElementById('my-his-cards-list');
    if (listBox) {
        if (pageItems.length === 0) {
            listBox.innerHTML = `<div style="text-align:center; padding:22px 10px; color:#8c8c8c; font-size:12px;">No bet history in last 5 minutes.</div>`;
            return;
        }

        var html = '';
        pageItems.forEach(row => {
            var sel = String(row.select);
            var boxCls = 'mhb-green';
            var isText = false;

            if (sel === '0') boxCls = 'mhb-0';
            else if (sel === '5') boxCls = 'mhb-5';
            else if (sel === 'Red' || sel === '2' || sel === '4' || sel === '6' || sel === '8') boxCls = 'mhb-red';
            else if (sel === 'Green' || sel === '1' || sel === '3' || sel === '7' || sel === '9') boxCls = 'mhb-green';
            else if (sel === 'Violet') boxCls = 'mhb-violet';
            else if (sel === 'Big') boxCls = 'mhb-big';
            else if (sel === 'Small') boxCls = 'mhb-small';

            if (isNaN(parseInt(sel))) isText = true;

            var statusPillCls = 'mhs-pending';
            var statusLabel = 'Pending';
            var amtCls = 'mha-pending';
            var amtText = '₹' + Number(row.amount).toFixed(2);

            if (row.status === 'Succeed') {
                statusPillCls = 'mhs-succeed';
                statusLabel = 'Succeed';
                amtCls = 'mha-succeed';
                amtText = '+₹' + Number(row.resultAmt).toFixed(2);
            } else if (row.status === 'Failed') {
                statusPillCls = 'mhs-failed';
                statusLabel = 'Failed';
                amtCls = 'mha-failed';
                amtText = '-₹' + Number(row.amount).toFixed(2);
            }

            html += `
                <div class="my-his-item-row">
                    <div class="my-his-left-box ${boxCls} ${isText ? 'txt-mode' : ''}">${sel}</div>
                    <div class="my-his-mid-info">
                        <div class="my-his-period">${row.period}</div>
                        <div class="my-his-time">${row.timeStr || getFormattedDateTime()}</div>
                    </div>
                    <div class="my-his-right-col">
                        <span class="my-his-status-pill ${statusPillCls}">${statusLabel}</span>
                        <span class="my-his-amt-text ${amtCls}">${amtText}</span>
                    </div>
                </div>
            `;
        });
        listBox.innerHTML = html;
    }
}

function switchHisTab(tab) {
    document.querySelectorAll('.his-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('view-game-his').style.display = 'none';
    document.getElementById('view-chart-his').style.display = 'none';
    document.getElementById('view-my-his').style.display = 'none';

    if(tab === 'game') {
        document.getElementById('htab-game').classList.add('active');
        document.getElementById('view-game-his').style.display = 'block';
        renderGameHistory();
    } else if(tab === 'chart') {
        document.getElementById('htab-chart').classList.add('active');
        document.getElementById('view-chart-his').style.display = 'block';
        renderChartHistory();
    } else {
        document.getElementById('htab-my').classList.add('active');
        document.getElementById('view-my-his').style.display = 'block';
        renderMyHistory();
    }
}

function openAdminPanel() {
    hideAllMainPages();
    document.getElementById('top-nav-bar').style.display = 'none';
    document.getElementById('app-bottom-nav').style.display = 'none';
    
    var adminView = document.getElementById('admin-panel-view');
    adminView.classList.add('active-admin');
    switchAdminTimeMode(30);
    runBapuHook('onAdminOpen', { mode: adminActiveTimeMode });

    if (window._bapuAdminListenersAttached) return;
    window._bapuAdminListenersAttached = true;

    // Live Gift Codes List
    db.ref('giftCodes').on('value', (snap) => {
        var gBox = document.getElementById('admin-gift-codes-list');
        if (!gBox) return;
        var html = '';
        if (snap.exists()) {
            snap.forEach((child) => {
                var g = child.val();
                var stText = g.active
                    ? `<span style="color:#00b894; font-weight:bold;">Active</span>`
                    : `<span style="color:#ff6b6b; font-weight:bold;">Claimed (${g.claimedByUser || 'Used'})</span>`;
                html += `<div class="admin-user-row"><div><b style="color:#ffd700;">${g.code}</b> — ₹${g.amount}<br><span style="font-size:10px;">${stText}</span></div><button class="admin-reject-btn" onclick="adminDeleteGiftCode('${g.code}')">Delete</button></div>`;
            });
        }
        gBox.innerHTML = html || '<div style="font-size:11px; color:#a291d9;">No active gift codes.</div>';
    });

    db.ref('deposits').on('value', (snapshot) => {
        var utrBox = document.getElementById('admin-utr-list');
        if (!utrBox) return;
        var html = '';
        var count = 0;
        if (snapshot.exists()) {
            snapshot.forEach((childSnap) => {
                var dKey = childSnap.key;
                var dep = childSnap.val() || {};
                var st = String(dep.status || 'pending').toLowerCase();
                if (st === 'pending') {
                    count++;
                    var uName = dep.userName || dep.user || ("MEMBER" + String(dep.phone || '').slice(-4));
                    var amtNum = Number(dep.amount || 0);
                    html = `<div class="admin-user-row"><div><b>${uName} (${dep.phone || 'N/A'})</b><br>Amt: ₹${amtNum} | UTR: ${dep.utr || 'N/A'}</div><div><button class="admin-act-btn" onclick="approveDeposit('${dKey}', '${dep.phone}', ${amtNum})">Approve</button><button class="admin-reject-btn" onclick="rejectDeposit('${dKey}')">Reject</button></div></div>` + html;
                }
            });
        }
        utrBox.innerHTML = count === 0 ? '<div style="font-size:11px; color:#a291d9;">No Pending Deposits.</div>' : html;
    });

    db.ref('withdrawals').on('value', (snapshot) => {
        var withBox = document.getElementById('admin-withdrawals-list');
        if(!withBox) return;
        var html = '';
        var count = 0;
        if (snapshot.exists()) {
            snapshot.forEach((childSnap) => {
                var wKey = childSnap.key;
                var wData = childSnap.val() || {};
                var st = String(wData.status || 'pending').toLowerCase();
                if (st === 'pending') {
                    count++;
                    var displayName = wData.userName || wData.user || ("MEMBER" + String(wData.phone || '').slice(-4));
                    html = `
                        <div class="admin-user-row" style="border-left:3px solid #ff4757; padding-left:6px;">
                            <div>
                                <b>${displayName} (${wData.phone || 'N/A'})</b><br>
                                Amt: <b style="color:#00b894;">₹${wData.amount}</b> | ${wData.method || 'UPI'}<br>
                                UPI: <span style="color:#ffd700; font-weight:bold;">${wData.upi}</span> 
                                <span style="color:#82cbff; cursor:pointer; font-size:11px; margin-left:6px; font-weight:bold;" onclick="copyTextToClipboard('${wData.upi}', '📋 User UPI ID Copied: ${wData.upi}')">📋 Copy</span>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:4px;">
                                <button class="admin-act-btn" onclick="approveWithdrawal('${wKey}')">Approve</button>
                                <button class="admin-reject-btn" onclick="rejectWithdrawal('${wKey}')">Reject</button>
                            </div>
                        </div>
                    ` + html;
                }
            });
        }
        withBox.innerHTML = count === 0 ? '<div style="font-size:11px; color:#a291d9;">No Pending Withdrawals.</div>' : html;
    });

    db.ref('supportQueries').on('value', (snapshot) => {
        var supBox = document.getElementById('admin-support-list');
        if (!supBox) return;
        var html = '';
        var count = 0;
        if (snapshot.exists()) {
            snapshot.forEach((childSnap) => {
                var sKey = childSnap.key;
                var sq = childSnap.val() || {};
                var st = String(sq.status || 'pending').toLowerCase();
                if (st === 'pending') {
                    count++;
                    html = `
                        <div class="admin-user-row" style="border-left:3px solid #a855f7; padding-left:6px;">
                            <div>
                                <b style="color:#d8b4fe;">${sq.category}</b><br>
                                User: <b>${sq.userName}</b> (${sq.phone})<br>
                                Info: <span style="color:#ffd700;">${sq.details}</span>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:4px;">
                                <button class="admin-act-btn" onclick="resolveSupportQuery('${sKey}')">Resolve</button>
                                <button class="admin-reject-btn" onclick="rejectSupportQuery('${sKey}')">Reject</button>
                            </div>
                        </div>
                    ` + html;
                }
            });
        }
        supBox.innerHTML = count === 0 ? '<div style="font-size:11px; color:#a291d9;">No Pending Support Queries.</div>' : html;
    });

    db.ref('users').on('value', (snapshot) => {
        var usersBox = document.getElementById('admin-users-list');
        if (!usersBox) return;
        var html = '';
        if (snapshot.exists()) {
            snapshot.forEach((childSnap) => {
                var u = childSnap.val() || {};
                html += `<div class="admin-user-row"><div><b>${u.memberId || u.phone}</b> (${u.phone})<br>Bal: ₹${(Number(u.balance) || 0).toFixed(2)}</div><button class="admin-act-btn" onclick="addCustomBalance('${u.phone}')">+ Bal</button></div>`;
            });
        }
        usersBox.innerHTML = html || '<div style="font-size:11px; color:#a291d9;">No Users Found.</div>';
    });
}

function approveWithdrawal(key) {
    db.ref('withdrawals/' + key + '/status').set('completed');
    alert("✅ विड्रॉल अप्रूव कर दिया गया है!");
}

function rejectWithdrawal(key) {
    db.ref('withdrawals/' + key + '/status').set('rejected');
    alert("❌ विड्रॉल रिजेक्ट कर दिया गया है!");
}

function approveDeposit(key, phone, amt) {
    db.ref('users/' + phone + '/balance').transaction((currentBal) => { return (currentBal || 0) + amt; });
    db.ref('users/' + phone + '/totalDeposit').transaction((v) => { return (v || 0) + amt; });
    db.ref('deposits/' + key + '/status').set('approved');

    db.ref('users/' + phone + '/referredByPhone').once('value').then((snap) => {
        if (snap.exists()) {
            var refPhone = snap.val();
            if (refPhone) {
                var comm = Number((amt * 0.02).toFixed(2));
                db.ref('users/' + refPhone + '/balance').transaction(b => (b || 0) + comm);
                db.ref('users/' + refPhone + '/totalCommission').transaction(c => (c || 0) + comm);
                db.ref('users/' + refPhone + '/yesterdayCommission').transaction(c => (c || 0) + comm);
                db.ref('referrals/' + refPhone + '/' + phone + '/depositAmount').transaction(d => (d || 0) + amt);
                db.ref('referrals/' + refPhone + '/' + phone + '/commission').transaction(c => (c || 0) + comm);
            }
        }
    });

    alert("✅ डिपॉजिट अप्रूव हो गया है!");
}

function rejectDeposit(key) {
    db.ref('deposits/' + key + '/status').set('rejected');
    alert("❌ डिपॉजिट रिजेक्ट कर दिया गया है!");
}

function handleAdminProfitWithdraw() {
    var upi = document.getElementById('admin-withdraw-upi').value.trim();
    if(!upi) { alert("कृपया सही UPI ID दर्ज करें!"); return; }
    if(adminHouseProfit <= 0) { alert("कोई प्रॉफ़िट जमा नहीं है!"); return; }

    var withdrawnAmt = adminHouseProfit;
    adminHouseProfit = 0.00;
    db.ref('houseProfit').set(0.00);
    alert("✅ ₹" + withdrawnAmt.toFixed(2) + " Profit Payout Request Created for UPI: " + upi);
}

function addCustomBalance(phone) {
    var addAmt = parseFloat(prompt("Enter Amount to Add (₹):"));
    if (addAmt) {
        db.ref('users/' + phone + '/balance').transaction((currentBal) => { return (currentBal || 0) + addAmt; });
        alert("₹" + addAmt + " Added!");
    }
}

function closeAdminPanel() { 
    var adminView = document.getElementById('admin-panel-view');
    adminView.classList.remove('active-admin');
    switchNavTab('home'); 
}

function hideAllMainPages() {
    var ids = [
        'splash-page', 'auth-page', 'dashboard-page', 'activity-page-view',
        'promotion-page-view', 'wallet-page-view', 'color-game-page',
        'dragon-assistant-view', 'account-page-view', 'deposit-page-view',
        'withdraw-page-view', 'download-page-view', 'self-service-view',
        'support-action-modal', 'bapu-feature-modal'
    ];
    ids.forEach(id => {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    var adminView = document.getElementById('admin-panel-view');
    if (adminView) adminView.classList.remove('active-admin');
}

function switchNavTab(tabName) {
    var items = document.querySelectorAll('#app-bottom-nav .nav-item');
    items.forEach(function(el) { el.classList.remove('active'); });
    hideAllMainPages();

    if (tabName === 'home') {
        var homeNav = document.getElementById('nav-home');
        if (homeNav) homeNav.classList.add('active');
        document.getElementById('top-nav-bar').style.display = 'flex';
        document.getElementById('app-bottom-nav').style.display = 'flex';
        document.getElementById('dashboard-page').style.display = 'flex';
    } else if (tabName === 'activity') {
        var actNav = document.getElementById('nav-activity');
        if (actNav) actNav.classList.add('active');
        document.getElementById('top-nav-bar').style.display = 'flex';
        document.getElementById('app-bottom-nav').style.display = 'flex';
        document.getElementById('activity-page-view').style.display = 'flex';
        refreshActivityData();
    } else if (tabName === 'promotion') {
        var promoNav = document.getElementById('nav-promotion');
        if (promoNav) promoNav.classList.add('active');
        document.getElementById('top-nav-bar').style.display = 'none';
        document.getElementById('app-bottom-nav').style.display = 'flex';
        document.getElementById('promotion-page-view').style.display = 'flex';
        refreshPromotionData();
    } else if (tabName === 'wallet') {
        var walletNav = document.getElementById('nav-wallet');
        if (walletNav) walletNav.classList.add('active');
        document.getElementById('top-nav-bar').style.display = 'none';
        document.getElementById('app-bottom-nav').style.display = 'flex';
        document.getElementById('wallet-page-view').style.display = 'flex';
        refreshWalletData();
    } else if (tabName === 'account') {
        var accNav = document.getElementById('nav-account');
        if (accNav) accNav.classList.add('active');
        document.getElementById('top-nav-bar').style.display = 'none';
        document.getElementById('app-bottom-nav').style.display = 'flex';
        document.getElementById('account-page-view').style.display = 'flex';
        updateAccountProfileUI();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    updateInviteCodeDisplay();
    var savedPhone = safeGetItem('bapu_logged_phone');
    if (savedPhone) {
        db.ref('users/' + savedPhone).once('value').then((snapshot) => {
            if (snapshot.exists()) {
                var userData = snapshot.val();
                currentLoggedInUserPhone = savedPhone;
                currentLoggedInUserName = userData.memberId || ("MEMBER" + savedPhone.slice(-4));
                currentUserUid = userData.uid || "1791908";
                currentUserLastLogin = userData.lastLogin || getFormattedDateTime();
                currentUserDataCache = userData;
                userWalletBalance = userData.balance !== undefined ? userData.balance : 0.03;

                ensureUserInviteCode(savedPhone, userData.myInviteCode);
                attachUserRealtimeListeners(savedPhone);
                updateAccountProfileUI();
                checkAndGrantAdminAccess(savedPhone);
                
                hideAllMainPages();
                document.getElementById('dashboard-page').style.display = 'flex';
                document.getElementById('top-nav-bar').style.display = 'flex';
                document.getElementById('app-bottom-nav').style.display = 'flex';
                updateAllBalanceDisplays();

                syncGlobalDataAndRules();
                startGlobalTimer();
                listenUserHistoryRealtime();
                runBapuHook('afterInit', { phone: savedPhone });
            } else {
                safeRemoveItem('bapu_logged_phone');
                goToAuthPage('register');
            }
        });
    } else {
        goToAuthPage('register');
        runBapuHook('afterInit', { phone: null });
    }
});

/* ================= AVIATOR & DRAGON VS TIGER INTEGRATION ================= */
const AVIATOR_GAME_URL = "https://miiturathva-sys.github.io/bapu-aviator/";
const DRAGON_TIGER_URL = "https://miiturathva-sys.github.io/bapu-dragon-tiger/";
var isSyncingFromExternalGame = false;

function syncBalanceToExternalGames() {
    var bal = Number((userWalletBalance || 0).toFixed(2));
    var avOverlay = document.getElementById('aviator-game-overlay');
    var avIframe = document.getElementById('aviator-game-iframe');
    if (avOverlay && avOverlay.style.display === 'block' && avIframe && avIframe.contentWindow) {
        avIframe.contentWindow.postMessage({ type: "SET_BALANCE", balance: bal }, "*");
    }

    var dtOverlay = document.getElementById('dt-game-overlay');
    var dtIframe = document.getElementById('dt-game-iframe');
    if (dtOverlay && dtOverlay.style.display === 'block' && dtIframe && dtIframe.contentWindow) {
        dtIframe.contentWindow.postMessage({ type: "SET_BALANCE", balance: bal }, "*");
    }
}

function openAviatorGame() {
    var overlay = document.getElementById('aviator-game-overlay');
    var iframe = document.getElementById('aviator-game-iframe');
    if (!overlay || !iframe) return;

    var bal = Number((userWalletBalance || 0).toFixed(2));
    iframe.src = AVIATOR_GAME_URL + "?balance=" + encodeURIComponent(bal);
    overlay.style.display = 'block';
    iframe.onload = syncBalanceToExternalGames;
}

function closeAviatorGame() {
    var overlay = document.getElementById('aviator-game-overlay');
    var iframe = document.getElementById('aviator-game-iframe');
    if (overlay) overlay.style.display = 'none';
    if (iframe) iframe.src = "";
    updateAllBalanceDisplays();
}

function openDragonTigerGame() {
    var overlay = document.getElementById('dt-game-overlay');
    var iframe = document.getElementById('dt-game-iframe');
    if (!overlay || !iframe) return;

    var bal = Number((userWalletBalance || 0).toFixed(2));
    iframe.src = DRAGON_TIGER_URL + "?balance=" + encodeURIComponent(bal);
    overlay.style.display = 'block';
    iframe.onload = syncBalanceToExternalGames;
}

function closeDragonTigerGame() {
    var overlay = document.getElementById('dt-game-overlay');
    var iframe = document.getElementById('dt-game-iframe');
    if (overlay) overlay.style.display = 'none';
    if (iframe) iframe.src = "";
    updateAllBalanceDisplays();
}

window.addEventListener("message", function (event) {
    var d = event.data;
    if (!d || typeof d !== "object") return;

    if ((d.type === "AVIATOR_BALANCE" || d.type === "DT_BALANCE") && typeof d.balance === "number") {
        isSyncingFromExternalGame = true;
        userWalletBalance = Math.max(0, Number(d.balance.toFixed(2)));
        updateAllBalanceDisplays();
        if (currentLoggedInUserPhone) {
            db.ref('users/' + currentLoggedInUserPhone + '/balance').set(userWalletBalance);
        }
        setTimeout(function () { isSyncingFromExternalGame = false; }, 150);
    } else if (d.type === "AVIATOR_CLOSE") {
        closeAviatorGame();
    } else if (d.type === "DT_CLOSE") {
        closeDragonTigerGame();
    }
});

(function () {
    var originalUpdateBal = window.updateAllBalanceDisplays;
    if (typeof originalUpdateBal === "function") {
        window.updateAllBalanceDisplays = function () {
            originalUpdateBal();
            if (!isSyncingFromExternalGame) {
                syncBalanceToExternalGames();
            }
        };
    }
})();
/* === 00:00 Countdown Fix === */
(function () {
    if (window._bapuZeroZeroPatched) return;
    window._bapuZeroZeroPatched = true;

    if (typeof getGlobalPeriodAndFullHistory === 'function') {
        var _origGetGlobal = getGlobalPeriodAndFullHistory;
        window.getGlobalPeriodAndFullHistory = function (sec) {
            var info = _origGetGlobal(sec);
            if (info && typeof info.remaining === 'number' && info.remaining > 0) {
                info.remaining = info.remaining - 1;
            }
            return info;
        };
    }

    if (typeof modeData === 'object' && modeData) {
        [30, 60, 180, 300].forEach(function (sec) {
            if (modeData[sec] && typeof modeData[sec].remaining === 'number' && modeData[sec].remaining > 0) {
                modeData[sec].remaining = modeData[sec].remaining - 1;
            }
        });
    }
})();
