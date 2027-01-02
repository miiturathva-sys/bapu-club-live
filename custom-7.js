(function () {
    if (window._bapuCustom7Applied) return;
    window._bapuCustom7Applied = true;

    // 1. Game app ke andar Admin Panel kabhi na dikhe
    window.checkAndGrantAdminAccess = function () {
        var btn = document.getElementById("admin-secret-btn");
        if (btn) {
            btn.style.setProperty("display", "none", "important");
            btn.removeAttribute("onclick");
        }
    };
    window.openAdminPanel = function () {
        return false;
    };

    // Indian languages + English dictionary
    var LANGS = [
        { code: "EN", label: "English", flag: "🇺🇸" },
        { code: "HI", label: "हिन्दी (Hindi)", flag: "🇮🇳" },
        { code: "GU", label: "ગુજરાતી (Gujarati)", flag: "🇮🇳" },
        { code: "MR", label: "मराठी (Marathi)", flag: "🇮🇳" },
        { code: "TA", label: "தமிழ் (Tamil)", flag: "🇮🇳" },
        { code: "TE", label: "తెలుగు (Telugu)", flag: "🇮🇳" },
        { code: "KN", label: "ಕನ್ನಡ (Kannada)", flag: "🇮🇳" },
        { code: "ML", label: "മലയാളം (Malayalam)", flag: "🇮🇳" },
        { code: "BN", label: "বাংলা (Bengali)", flag: "🇮🇳" },
        { code: "PA", label: "ਪੰਜਾਬੀ (Punjabi)", flag: "🇮🇳" },
        { code: "OR", label: "ଓଡ଼ିଆ (Odia)", flag: "🇮🇳" },
        { code: "AS", label: "অসমীয়া (Assamese)", flag: "🇮🇳" },
        { code: "UR", label: "اردو (Urdu)", flag: "🇮🇳" }
    ];

    var DICT = {
        EN: {
            home: "Home", activity: "Activity", promotion: "Promotion", wallet: "Wallet", account: "Account",
            popular: "POPULAR GAMES", trending: "MORE TRENDING GAMES", winners: "LIVE WINNERS FEED",
            dailyBonus: "Daily Attendance Bonus", claimNow: "Claim Now",
            deposit: "Deposit", withdraw: "Withdraw", totalBal: "Total balance",
            register: "Register", login: "Log in", downloadApp: "Download App"
        },
        HI: {
            home: "होम", activity: "एक्टिविटी", promotion: "प्रमोशन", wallet: "वॉलेट", account: "अकाउंट",
            popular: "लोकप्रिय गेम्स", trending: "ट्रेंडिंग गेम्स", winners: "लाइव विनर्स",
            dailyBonus: "डेली अटेंडेंस बोनस", claimNow: "अभी लें",
            deposit: "डिपॉज़िट", withdraw: "विड्रॉल", totalBal: "कुल बैलेंस",
            register: "रजिस्टर", login: "लॉगिन", downloadApp: "ऐप डाउनलोड"
        },
        GU: {
            home: "હોમ", activity: "એક્ટિવિટી", promotion: "પ્રમોશન", wallet: "વોલેટ", account: "એકાઉન્ટ",
            popular: "લોકપ્રિય ગેમ્સ", trending: "ટ્રેન્ડિંગ ગેમ્સ", winners: "લાઇવ વિજેતા",
            dailyBonus: "દૈનિક હાજરી બોનસ", claimNow: "ક્લેમ કરો",
            deposit: "ડિપોઝિટ", withdraw: "વિડ્રો", totalBal: "કુલ બેલેન્સ",
            register: "રજીસ્ટર", login: "લોગિન", downloadApp: "એપ ડાઉનલોડ"
        },
        MR: {
            home: "होम", activity: "अ‍ॅक्टिव्हिटी", promotion: "प्रमोशन", wallet: "वॉलेट", account: "अकाउंट",
            popular: "लोकप्रिय गेम्स", trending: "ट्रेंडिंग गेम्स", winners: "लाइव्ह विजेते",
            dailyBonus: "दैनिक हजेरी बोनस", claimNow: "क्लेम करा",
            deposit: "डिपॉझिट", withdraw: "विड्रॉ", totalBal: "एकूण बॅलन्स",
            register: "नोंदणी", login: "लॉगिन", downloadApp: "अ‍ॅप डाउनलोड"
        },
        TA: {
            home: "முகப்பு", activity: "செயல்பாடு", promotion: "விளம்பரம்", wallet: "வாலட்", account: "கணக்கு",
            popular: "பிரபல விளையாட்டுகள்", trending: "டிரெண்டிங் கேம்ஸ்", winners: "நேரலை வெற்றியாளர்கள்",
            dailyBonus: "தினசரி வருகை போனஸ்", claimNow: "பெறுக",
            deposit: "டெபாசிட்", withdraw: "திரும்பப் பெறு", totalBal: "மொத்த இருப்பு",
            register: "பதிவு", login: "உள்நுழை", downloadApp: "செயலி பதிவிறக்கம்"
        },
        TE: {
            home: "హోమ్", activity: "యాక్టివిటీ", promotion: "ప్రమోషన్", wallet: "వాలెట్", account: "ఖాతా",
            popular: "ప్రసిద్ధ గేమ్స్", trending: "ట్రెండింగ్ గేమ్స్", winners: "లైవ్ విజేతలు",
            dailyBonus: "రోజువారీ హాజరు బోనస్", claimNow: "క్లెయిమ్ చేయండి",
            deposit: "డిపాజిట్", withdraw: "విత్‌డ్రా", totalBal: "మొత్తం బ్యాలెన్స్",
            register: "నమోదు", login: "లాగిన్", downloadApp: "యాప్ డౌన్‌లోడ్"
        },
        KN: {
            home: "ಮುಖಪುಟ", activity: "ಚಟುವಟಿಕೆ", promotion: "ಪ್ರಚಾರ", wallet: "ವ್ಯಾಲೆಟ್", account: "ಖಾತೆ",
            popular: "ಜನಪ್ರಿಯ ಆಟಗಳು", trending: "ಟ್ರೆಂಡಿಂಗ್ ಆಟಗಳು", winners: "ಲೈವ್ ವಿಜೇತರು",
            dailyBonus: "ದೈನಂದಿನ ಹಾಜರಾತಿ ಬೋನಸ್", claimNow: "ಕ್ಲೇಮ್ ಮಾಡಿ",
            deposit: "ಠೇವಣಿ", withdraw: "ಹಿಂಪಡೆಯಿರಿ", totalBal: "ಒಟ್ಟು ಬ್ಯಾಲೆನ್ಸ್",
            register: "ನೋಂದಣಿ", login: "ಲಾಗಿನ್", downloadApp: "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್"
        },
        ML: {
            home: "ഹോം", activity: "പ്രവർത്തനം", promotion: "പ്രമോഷൻ", wallet: "വാലറ്റ്", account: "അക്കൗണ്ട്",
            popular: "ജനപ്രിയ ഗെയിമുകൾ", trending: "ട്രെൻഡിംഗ് ഗെയിമുകൾ", winners: "തത്സമയ വിജയികൾ",
            dailyBonus: "ദിവസേന ഹാജർ ബോണസ്", claimNow: "നേടുക",
            deposit: "നിക്ഷേപം", withdraw: "പിൻവലിക്കൽ", totalBal: "ആകെ ബാലൻസ്",
            register: "രജിസ്റ്റർ", login: "ലോഗിൻ", downloadApp: "ആപ്പ് ഡൗൺലോഡ്"
        },
        BN: {
            home: "হোম", activity: "অ্যাক্টিভিটি", promotion: "প্রমোশন", wallet: "ওয়ালেট", account: "অ্যাকাউন্ট",
            popular: "জনপ্রিয় গেমস", trending: "ট্রেন্ডিং গেমস", winners: "লাইভ বিজয়ী",
            dailyBonus: "দৈনিক হাজিরা বোনাস", claimNow: "ক্লেইম করুন",
            deposit: "ডিপোজিট", withdraw: "উইথড্র", totalBal: "মোট ব্যালেন্স",
            register: "রেজিস্টার", login: "লগইন", downloadApp: "অ্যাপ ডাউনলোড"
        },
        PA: {
            home: "ਹੋਮ", activity: "ਗਤੀਵਿਧੀ", promotion: "ਪ੍ਰਮੋਸ਼ਨ", wallet: "ਵਾਲਿਟ", account: "ਖਾਤਾ",
            popular: "ਮਸ਼ਹੂਰ ਗੇਮਜ਼", trending: "ਟ੍ਰੈਂਡਿੰਗ ਗੇਮਜ਼", winners: "ਲਾਈਵ ਜੇਤੂ",
            dailyBonus: "ਰੋਜ਼ਾਨਾ ਹਾਜ਼ਰੀ ਬੋਨਸ", claimNow: "ਦਾਅਵਾ ਕਰੋ",
            deposit: "ਡਿਪਾਜ਼ਿਟ", withdraw: "ਕਢਵਾਓ", totalBal: "ਕੁੱਲ ਬਕਾਇਆ",
            register: "ਰਜਿਸਟਰ", login: "ਲੌਗਇਨ", downloadApp: "ਐਪ ਡਾਊਨਲੋਡ"
        },
        OR: {
            home: "ହୋମ୍", activity: "କାର୍ଯ୍ୟକଳାପ", promotion: "ପ୍ରମୋସନ୍", wallet: "ୱାଲେଟ୍", account: "ଆକାଉଣ୍ଟ୍",
            popular: "ଲୋକପ୍ରିୟ ଗେମ୍ସ", trending: "ଟ୍ରେଣ୍ଡିଂ ଗେମ୍ସ", winners: "ଲାଇଭ୍ ବିଜେତା",
            dailyBonus: "ଦୈନିକ ହାଜିରା ବୋନସ୍", claimNow: "ଦାବି କରନ୍ତୁ",
            deposit: "ଡିପୋଜିଟ୍", withdraw: "ଉଠାଣ", totalBal: "ମୋଟ ବାଲାନ୍ସ",
            register: "ପଞ୍ଜୀକରଣ", login: "ଲଗଇନ୍", downloadApp: "ଆପ୍ ଡାଉନଲୋଡ୍"
        },
        AS: {
            home: "হোম", activity: "কাৰ্যকলাপ", promotion: "প্ৰমোশ্বন", wallet: "ৱালেট", account: "একাউণ্ট",
            popular: "জনপ্ৰিয় গেমছ", trending: "ট্ৰেণ্ডিং গেমছ", winners: "লাইভ বিজয়ী",
            dailyBonus: "দৈনিক উপস্থিতি বোনাছ", claimNow: "দাবী কৰক",
            deposit: "ডিপজিট", withdraw: "উত্তোলন", totalBal: "মুঠ বেলেঞ্চ",
            register: "পঞ্জীয়ন", login: "লগইন", downloadApp: "এপ ডাউনলোড"
        },
        UR: {
            home: "ہوم", activity: "سرگرمی", promotion: "پروموشن", wallet: "والیٹ", account: "اکاؤنٹ",
            popular: "مقبول گیمز", trending: "ٹرینڈنگ گیمز", winners: "لائیو فاتحین",
            dailyBonus: "روزانہ حاضری بونس", claimNow: "حاصل کریں",
            deposit: "ڈپازٹ", withdraw: "رقم نکالیں", totalBal: "کل بیلنس",
            register: "رجسٹر", login: "لاگ ان", downloadApp: "ایپ ڈاؤن لوڈ"
        }
    };

    function getSavedLang() {
        try {
            var code = localStorage.getItem("bapu_lang_code") || "EN";
            return LANGS.some(function (l) { return l.code === code; }) ? code : "EN";
        } catch (e) {
            return "EN";
        }
    }

    function applyLanguage(code) {
        var t = DICT[code] || DICT.EN;
        try { localStorage.setItem("bapu_lang_code", code); } catch (e) {}
        document.documentElement.setAttribute("dir", code === "UR" ? "rtl" : "ltr");

        var setText = function (selector, text) {
            var el = document.querySelector(selector);
            if (el) el.textContent = text;
        };

        setText("#nav-home .nav-label", t.home);
        setText("#nav-activity .nav-label", t.activity);
        setText("#nav-promotion .nav-label", t.promotion);
        setText("#nav-wallet .nav-label", t.wallet);
        setText("#nav-account .nav-label", t.account);

        var sections = document.querySelectorAll("#dashboard-page .section-title-label");
        if (sections[0]) sections[0].textContent = "🔥 " + t.popular;
        if (sections[1]) sections[1].textContent = "🎮 " + t.trending;
        if (sections[2]) sections[2].textContent = "🏆 " + t.winners;

        var bonusTitle = document.querySelector("#dashboard-page .daily-bonus-card > div > div:first-child");
        if (bonusTitle) bonusTitle.textContent = "🎁 " + t.dailyBonus;
        var claimBtn = document.querySelector("#dashboard-page .daily-bonus-card button");
        if (claimBtn) claimBtn.textContent = t.claimNow;

        setText("#auth-banner-title", t.register);
        setText("#form-register-view .btn-gradient-blue", t.register);
        setText("#form-login-view .btn-gradient-blue", t.login);

        var langBtn = document.getElementById("bapu-lang-pill-btn");
        if (langBtn) {
            var info = LANGS.find(function (l) { return l.code === code; }) || LANGS[0];
            langBtn.innerHTML = '<span style="font-size:13px;">' + info.flag + '</span><span>' + info.code + '</span>';
        }
    }

    function openLanguagePicker() {
        var cur = getSavedLang();
        var existing = document.getElementById("bapu-lang-sheet-overlay");
        if (existing) existing.remove();

        var overlay = document.createElement("div");
        overlay.id = "bapu-lang-sheet-overlay";
        overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.72);z-index:100020;display:flex;align-items:flex-end;justify-content:center;";

        var sheet = document.createElement("div");
        sheet.style.cssText = "width:100%;max-width:480px;max-height:72vh;overflow-y:auto;background:#160814;border-top:2px solid #ff4d8d;border-radius:18px 18px 0 0;padding:12px;";

        LANGS.forEach(function (item) {
            var active = item.code === cur;
            var row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:12px 14px;margin-bottom:6px;border-radius:12px;cursor:pointer;font-weight:800;font-size:14px;color:#fff;background:" + (active ? "linear-gradient(90deg,#ff2a6d,#b80032)" : "rgba(255,255,255,0.05)") + ";border:1px solid " + (active ? "#ff99ba" : "rgba(255,255,255,0.08)") + ";";
            row.innerHTML = '<span>' + item.flag + ' &nbsp; <b>' + item.code + '</b> <span style="opacity:0.85;font-size:12px;">(' + item.label + ')</span></span><span>' + (active ? "✓" : "○") + '</span>';
            row.onclick = function () {
                applyLanguage(item.code);
                overlay.remove();
            };
            sheet.appendChild(row);
        });

        overlay.onclick = function (e) {
            if (e.target === overlay) overlay.remove();
        };
        overlay.appendChild(sheet);
        document.body.appendChild(overlay);
    }

    // Header CSS: Balance (left) | Logo (center) | [1st: Language EN] [2nd: Download]
    var styleId = "bapu-custom7-header-fix";
    if (!document.getElementById(styleId)) {
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            #top-nav-bar.top-navbar {
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 6px !important;
                padding: 8px 10px !important;
                min-height: 54px !important;
                width: 100% !important;
                box-sizing: border-box !important;
            }
            #top-nav-bar .nav-back-arrow {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 20px !important;
                height: 28px !important;
                flex-shrink: 0 !important;
                font-size: 16px !important;
            }
            #top-nav-bar .top-balance-box {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 5px !important;
                min-width: 98px !important;
                max-width: 136px !important;
                height: 32px !important;
                padding: 2px 5px 2px 9px !important;
                border-radius: 999px !important;
                flex-shrink: 0 !important;
                overflow: hidden !important;
            }
            #top-nav-bar #top-bal-text {
                font-size: 11px !important;
                font-weight: 900 !important;
                white-space: nowrap !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
            }
            #top-nav-bar .top-add-btn {
                width: 20px !important;
                height: 20px !important;
                min-width: 20px !important;
                font-size: 14px !important;
                line-height: 1 !important;
                border-radius: 50% !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar .brand-header {
                flex: 1 1 auto !important;
                min-width: 0 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 0 2px !important;
            }
            #top-nav-bar .brand-logo-img {
                height: 34px !important;
                max-width: 116px !important;
                width: auto !important;
                object-fit: contain !important;
            }
            #top-nav-bar .bapu-right-actions {
                display: inline-flex !important;
                align-items: center !important;
                gap: 5px !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar #bapu-lang-pill-btn {
                display: inline-flex !important;
                align-items: center !important;
                gap: 4px !important;
                height: 30px !important;
                padding: 0 9px !important;
                border-radius: 999px !important;
                border: 1.5px solid #ff99ba !important;
                background: linear-gradient(135deg, #6e1438, #36071b) !important;
                color: #ffffff !important;
                font-size: 11.5px !important;
                font-weight: 900 !important;
                cursor: pointer !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar .download-top-btn {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 32px !important;
                height: 30px !important;
                min-width: 32px !important;
                border-radius: 10px !important;
                font-size: 14px !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar #admin-secret-btn,
            #top-nav-bar .admin-direct-btn {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    function mountHeaderControls() {
        window.checkAndGrantAdminAccess();
        var topNav = document.getElementById("top-nav-bar");
        if (!topNav) return;

        var dlBtn = topNav.querySelector(".download-top-btn");
        if (!dlBtn) return;

        var rightWrap = dlBtn.parentElement;
        if (rightWrap) rightWrap.classList.add("bapu-right-actions");

        var langBtn = document.getElementById("bapu-lang-pill-btn");
        if (!langBtn) {
            langBtn = document.createElement("button");
            langBtn.type = "button";
            langBtn.id = "bapu-lang-pill-btn";
            langBtn.title = "Select Language";
            langBtn.onclick = openLanguagePicker;
        }
        // 1st: Language (EN), 2nd: Download App
        if (dlBtn.previousElementSibling !== langBtn) {
            rightWrap.insertBefore(langBtn, dlBtn);
        }

        applyLanguage(getSavedLang());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountHeaderControls);
    } else {
        mountHeaderControls();
    }
    setTimeout(mountHeaderControls, 250);
    setTimeout(mountHeaderControls, 1200);
})();
