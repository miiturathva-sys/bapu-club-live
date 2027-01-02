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

    var PHRASES = {
        EN: {
            "Sign in daily & win up to ₹7,000!": "Sign in daily & win up to ₹7,000!",
            "Today's bonus": "Today's bonus",
            "Total bonus": "Total bonus",
            "Bonus details": "Bonus details",
            "Activity Award": "Activity Award",
            "Invitation bonus": "Invitation bonus",
            "Betting rebate": "Betting rebate",
            "Super Jackpot": "Super Jackpot",
            "First gift": "First gift",
            "Gifts": "Gifts",
            "Attendance bonus": "Attendance bonus",
            "Agency": "Agency",
            "Yesterday's total commission": "Yesterday's total commission",
            "Upgrade the level to increase commission income": "Upgrade the level to increase commission income",
            "Direct subordinates": "Direct subordinates",
            "Team subordinates": "Team subordinates",
            "INVITATION LINK / QR CODE": "INVITATION LINK / QR CODE",
            "Wallet": "Wallet",
            "Total balance": "Total balance",
            "Total withdrawal": "Total withdrawal",
            "Total deposit amount": "Total deposit amount",
            "Main wallet": "Main wallet",
            "3rd party wallet": "3rd party wallet",
            "Main wallet transfer": "Main wallet transfer",
            "Deposit": "Deposit",
            "Withdraw": "Withdraw",
            "Deposit history": "Deposit history",
            "Withdrawal history": "Withdrawal history",
            "Wallet balance": "Wallet balance",
            "Time remaining": "Time remaining",
            "Game history": "Game history",
            "Chart": "Chart",
            "My history": "My history",
            "Period": "Period",
            "Number": "Number",
            "Big Small": "Big Small",
            "Color": "Color",
            "Game History": "Game History",
            "Transaction": "Transaction",
            "Notification": "Notification",
            "Game statistics": "Game statistics",
            "Language": "Language",
            "Service center": "Service center",
            "Settings": "Settings",
            "Feedback": "Feedback",
            "Announcement": "Announcement",
            "Customer Service": "Customer Service",
            "Beginner's Guide": "Beginner's Guide",
            "About us": "About us",
            "Log out": "Log out",
            "Self Service Center": "Self Service Center",
            "Progress Query": "Progress Query",
            "Submit Request": "Submit Request",
            "Total amount": "Total amount",
            "Cancel": "Cancel",
            "Quantity": "Quantity"
        },
        HI: {
            "Sign in daily & win up to ₹7,000!": "रोज़ साइन इन करें और ₹7,000 तक जीतें!",
            "Today's bonus": "आज का बोनस",
            "Total bonus": "कुल बोनस",
            "Bonus details": "बोनस विवरण",
            "Activity Award": "एक्टिविटी अवॉर्ड",
            "Invitation bonus": "इनविटेशन बोनस",
            "Betting rebate": "बेटिंग रिबेट",
            "Super Jackpot": "सुपर जैकपॉट",
            "First gift": "पहला गिफ्ट",
            "Gifts": "गिफ्ट्स",
            "Attendance bonus": "अटेंडेंस बोनस",
            "Agency": "एजेंसी",
            "Yesterday's total commission": "कल का कुल कमीशन",
            "Upgrade the level to increase commission income": "कमीशन बढ़ाने के लिए लेवल अपग्रेड करें",
            "Direct subordinates": "डायरेक्ट टीम",
            "Team subordinates": "कुल टीम",
            "INVITATION LINK / QR CODE": "इनविटेशन लिंक / QR कोड",
            "Wallet": "वॉलेट",
            "Total balance": "कुल बैलेंस",
            "Total withdrawal": "कुल विड्रॉल",
            "Total deposit amount": "कुल डिपॉज़िट",
            "Main wallet": "मेन वॉलेट",
            "3rd party wallet": "थर्ड पार्टी वॉलेट",
            "Main wallet transfer": "मेन वॉलेट ट्रांसफर",
            "Deposit": "डिपॉज़िट",
            "Withdraw": "विड्रॉल",
            "Deposit history": "डिपॉज़िट हिस्ट्री",
            "Withdrawal history": "विड्रॉल हिस्ट्री",
            "Wallet balance": "वॉलेट बैलेंस",
            "Time remaining": "बाकी समय",
            "Game history": "गेम हिस्ट्री",
            "Chart": "चार्ट",
            "My history": "मेरी हिस्ट्री",
            "Period": "पीरियड",
            "Number": "नंबर",
            "Big Small": "बिग / स्मॉल",
            "Color": "कलर",
            "Game History": "गेम हिस्ट्री",
            "Transaction": "ट्रांज़ैक्शन",
            "Notification": "नोटिफिकेशन",
            "Game statistics": "गेम आंकड़े",
            "Language": "भाषा",
            "Service center": "सर्विस सेंटर",
            "Settings": "सेटिंग्स",
            "Feedback": "फ़ीडबैक",
            "Announcement": "घोषणा",
            "Customer Service": "कस्टमर सर्विस",
            "Beginner's Guide": "शुरुआती गाइड",
            "About us": "हमारे बारे में",
            "Log out": "लॉग आउट",
            "Self Service Center": "सेल्फ़ सर्विस सेंटर",
            "Progress Query": "प्रोग्रेस क्वेरी",
            "Submit Request": "रिक्वेस्ट भेजें",
            "Total amount": "कुल राशि",
            "Cancel": "रद्द करें",
            "Quantity": "मात्रा"
        },
        GU: {
            "Sign in daily & win up to ₹7,000!": "દરરોજ સાઇન ઇન કરો અને ₹7,000 સુધી જીતો!",
            "Today's bonus": "આજનું બોનસ",
            "Total bonus": "કુલ બોનસ",
            "Bonus details": "બોનસ વિગતો",
            "Activity Award": "એક્ટિવિટી એવોર્ડ",
            "Invitation bonus": "ઇન્વિટેશન બોનસ",
            "Betting rebate": "બેટિંગ રિબેટ",
            "Super Jackpot": "સુપર જેકપોટ",
            "First gift": "પ્રથમ ગિફ્ટ",
            "Gifts": "ગિફ્ટ્સ",
            "Attendance bonus": "હાજરી બોનસ",
            "Agency": "એજન્સી",
            "Yesterday's total commission": "ગઈકાલનું કુલ કમિશન",
            "Upgrade the level to increase commission income": "કમિશન વધારવા લેવલ અપગ્રેડ કરો",
            "Direct subordinates": "ડાયરેક્ટ ટીમ",
            "Team subordinates": "કુલ ટીમ",
            "INVITATION LINK / QR CODE": "ઇન્વિટેશન લિંક / QR કોડ",
            "Wallet": "વોલેટ",
            "Total balance": "કુલ બેલેન્સ",
            "Total withdrawal": "કુલ વિડ્રો",
            "Total deposit amount": "કુલ ડિપોઝિટ",
            "Main wallet": "મેઇન વોલેટ",
            "3rd party wallet": "થર્ડ પાર્ટી વોલેટ",
            "Main wallet transfer": "મેઇન વોલેટ ટ્રાન્સફર",
            "Deposit": "ડિપોઝિટ",
            "Withdraw": "વિડ્રો",
            "Deposit history": "ડિપોઝિટ હિસ્ટ્રી",
            "Withdrawal history": "વિડ્રો હિસ્ટ્રી",
            "Wallet balance": "વોલેટ બેલેન્સ",
            "Time remaining": "બાકી સમય",
            "Game history": "ગેમ હિસ્ટ્રી",
            "Chart": "ચાર્ટ",
            "My history": "મારી હિસ્ટ્રી",
            "Period": "પીરિયડ",
            "Number": "નંબર",
            "Big Small": "બિગ / સ્મોલ",
            "Color": "કલર",
            "Game History": "ગેમ હિસ્ટ્રી",
            "Transaction": "ટ્રાન્ઝેક્શન",
            "Notification": "નોટિફિકેશન",
            "Game statistics": "ગેમ આંકડા",
            "Language": "ભાષા",
            "Service center": "સર્વિસ સેન્ટર",
            "Settings": "સેટિંગ્સ",
            "Feedback": "ફીડબેક",
            "Announcement": "જાહેરાત",
            "Customer Service": "કસ્ટમર સર્વિસ",
            "Beginner's Guide": "શરૂઆતની ગાઇડ",
            "About us": "અમારા વિશે",
            "Log out": "લોગ આઉટ",
            "Self Service Center": "સેલ્ફ સર્વિસ સેન્ટર",
            "Progress Query": "પ્રોગ્રેસ ક્વેરી",
            "Submit Request": "રિક્વેસ્ટ મોકલો",
            "Total amount": "કુલ રકમ",
            "Cancel": "રદ કરો",
            "Quantity": "જથ્થો"
        }
    };

    var NAV_LABELS = {
        EN: { home: "Home", activity: "Activity", promotion: "Promotion", wallet: "Wallet", account: "Account", popular: "POPULAR GAMES", trending: "MORE TRENDING GAMES", winners: "LIVE WINNERS FEED", dailyBonus: "Daily Attendance Bonus", claimNow: "Claim Now", register: "Register", login: "Log in" },
        HI: { home: "होम", activity: "एक्टिविटी", promotion: "प्रमोशन", wallet: "वॉलेट", account: "अकाउंट", popular: "लोकप्रिय गेम्स", trending: "ट्रेंडिंग गेम्स", winners: "लाइव विनर्स", dailyBonus: "डेली अटेंडेंस बोनस", claimNow: "अभी लें", register: "रजिस्टर", login: "लॉगिन" },
        GU: { home: "હોમ", activity: "એક્ટિવિટી", promotion: "પ્રમોશન", wallet: "વોલેટ", account: "એકાઉન્ટ", popular: "લોકપ્રિય ગેમ્સ", trending: "ટ્રેન્ડિંગ ગેમ્સ", winners: "લાઇવ વિજેતા", dailyBonus: "દૈનિક હાજરી બોનસ", claimNow: "ક્લેમ કરો", register: "રજીસ્ટર", login: "લોગિન" },
        MR: { home: "होम", activity: "अ‍ॅक्टिव्हिटी", promotion: "प्रमोशन", wallet: "वॉलेट", account: "अकाउंट", popular: "लोकप्रिय गेम्स", trending: "ट्रेंडिंग गेम्स", winners: "लाइव्ह विजेते", dailyBonus: "दैनिक हजेरी बोनस", claimNow: "क्लेम करा", register: "नोंदणी", login: "लॉगिन" },
        TA: { home: "முகப்பு", activity: "செயல்பாடு", promotion: "விளம்பரம்", wallet: "வாலட்", account: "கணக்கு", popular: "பிரபல விளையாட்டுகள்", trending: "டிரெண்டிங் கேம்ஸ்", winners: "நேரலை வெற்றியாளர்கள்", dailyBonus: "தினசரி வருகை போனஸ்", claimNow: "பெறுக", register: "பதிவு", login: "உள்நுழை" },
        TE: { home: "హోమ్", activity: "యాక్టివిటీ", promotion: "ప్రమోషన్", wallet: "వాలెట్", account: "ఖాతా", popular: "ప్రసిద్ధ గేమ్స్", trending: "ట్రెండింగ్ గేమ్స్", winners: "లైవ్ విజేతలు", dailyBonus: "రోజువారీ హాజరు బోనస్", claimNow: "క్లెయిమ్ చేయండి", register: "నమోదు", login: "లాగిన్" },
        KN: { home: "ಮುಖಪುಟ", activity: "ಚಟುವಟಿಕೆ", promotion: "ಪ್ರಚಾರ", wallet: "ವ್ಯಾಲೆಟ್", account: "ಖಾತೆ", popular: "ಜನಪ್ರಿಯ ಆಟಗಳು", trending: "ಟ್ರೆಂಡಿಂಗ್ ಆಟಗಳು", winners: "ಲೈವ್ ವಿಜೇತರು", dailyBonus: "ದೈನಂದಿನ ಹಾಜರಾತಿ ಬೋನಸ್", claimNow: "ಕ್ಲೇಮ್ ಮಾಡಿ", register: "ನೋಂದಣಿ", login: "ಲಾಗಿನ್" },
        ML: { home: "ഹോം", activity: "പ്രവർത്തനം", promotion: "പ്രമോഷൻ", wallet: "വാലറ്റ്", account: "അക്കൗണ്ട്", popular: "ജനപ്രിയ ഗെയിമുകൾ", trending: "ട്രെൻഡിംഗ് ഗെയിമുകൾ", winners: "തത്സമയ വിജയികൾ", dailyBonus: "ദിവസേന ഹാജർ ബോണസ്", claimNow: "നേടുക", register: "രജിസ്റ്റർ", login: "ലോഗിൻ" },
        BN: { home: "হোম", activity: "অ্যাক্টিভিটি", promotion: "প্রমোশন", wallet: "ওয়ালেট", account: "অ্যাকাউন্ট", popular: "জনপ্রিয় গেমস", trending: "ট্রেন্ডিং গেমস", winners: "লাইভ বিজয়ী", dailyBonus: "দৈনিক হাজিরা বোনাস", claimNow: "ক্লেইম করুন", register: "রেজিস্টার", login: "লগইন" },
        PA: { home: "ਹੋਮ", activity: "ਗਤੀਵਿਧੀ", promotion: "ਪ੍ਰਮੋਸ਼ਨ", wallet: "ਵਾਲਿਟ", account: "ਖਾਤਾ", popular: "ਮਸ਼ਹੂਰ ਗੇਮਜ਼", trending: "ਟ੍ਰੈਂਡਿੰਗ ਗੇਮਜ਼", winners: "ਲਾਈਵ ਜੇਤੂ", dailyBonus: "ਰੋਜ਼ਾਨਾ ਹਾਜ਼ਰੀ ਬੋਨਸ", claimNow: "ਦਾਅਵਾ ਕਰੋ", register: "ਰਜਿਸਟਰ", login: "ਲੌਗਇਨ" },
        OR: { home: "ହୋମ୍", activity: "କାର୍ଯ୍ୟକଳାପ", promotion: "ପ୍ରମୋସନ୍", wallet: "ୱାଲେଟ୍", account: "ଆକାଉଣ୍ଟ୍", popular: "ଲୋକପ୍ରିୟ ଗେମ୍ସ", trending: "ଟ୍ରେଣ୍ଡିଂ ଗେମ୍ସ", winners: "ଲାଇଭ୍ ବିଜେତା", dailyBonus: "ଦୈନିକ ହାଜିରା ବୋନସ୍", claimNow: "ଦାବି କରନ୍ତୁ", register: "ପଞ୍ଜୀକରଣ", login: "ଲଗଇନ୍" },
        AS: { home: "হোম", activity: "কাৰ্যকলাপ", promotion: "প্ৰমোশ্বন", wallet: "ৱালেট", account: "একাউণ্ট", popular: "জনপ্ৰিয় গেমছ", trending: "ট্ৰেণ্ডিং গেমছ", winners: "লাইভ বিজয়ী", dailyBonus: "দৈনিক উপস্থিতি বোনাছ", claimNow: "দাবী কৰক", register: "পঞ্জীয়ন", login: "লগইন" },
        UR: { home: "ہوم", activity: "سرگرمی", promotion: "پروموشن", wallet: "والیٹ", account: "اکاؤنٹ", popular: "مقبول گیمز", trending: "ٹرینڈنگ گیمز", winners: "لائیو فاتحین", dailyBonus: "روزانہ حاضری بونس", claimNow: "حاصل کریں", register: "رجسٹر", login: "لاگ ان" }
    };

    var originalTextMap = new WeakMap();
    var isTranslating = false;

    function getSavedLang() {
        try {
            var code = localStorage.getItem("bapu_lang_code") || "EN";
            return LANGS.some(function (l) { return l.code === code; }) ? code : "EN";
        } catch (e) {
            return "EN";
        }
    }

    function translateNodeText(node, code) {
        if (!node || node.nodeType !== 3) return;
        var parent = node.parentElement;
        if (!parent || parent.id === "bapu-lang-pill-btn") return;
        if (parent.closest && (parent.closest("#bapu-lang-sheet-overlay") || parent.closest("script") || parent.closest("style"))) return;

        if (!originalTextMap.has(node)) {
            originalTextMap.set(node, node.nodeValue);
        }
        var orig = originalTextMap.get(node);
        var trimmed = orig.trim();
        if (!trimmed) return;

        if (code === "EN") {
            node.nodeValue = orig;
            return;
        }

        var map = PHRASES[code] || PHRASES.HI;
        if (map[trimmed]) {
            node.nodeValue = orig.replace(trimmed, map[trimmed]);
            return;
        }

        if (trimmed.indexOf("Total amount") === 0 && map["Total amount"]) {
            node.nodeValue = orig.replace("Total amount", map["Total amount"]);
        }
    }

    function translateWholeApp(code) {
        if (isTranslating) return;
        isTranslating = true;
        try {
            var n = NAV_LABELS[code] || NAV_LABELS.EN;
            var setText = function (sel, txt) {
                var el = document.querySelector(sel);
                if (el) el.textContent = txt;
            };
            setText("#nav-home .nav-label", n.home);
            setText("#nav-activity .nav-label", n.activity);
            setText("#nav-promotion .nav-label", n.promotion);
            setText("#nav-wallet .nav-label", n.wallet);
            setText("#nav-account .nav-label", n.account);

            var sections = document.querySelectorAll("#dashboard-page .section-title-label");
            if (sections[0]) sections[0].textContent = "🔥 " + n.popular;
            if (sections[1]) sections[1].textContent = "🎮 " + n.trending;
            if (sections[2]) sections[2].textContent = "🏆 " + n.winners;

            var bonusTitle = document.querySelector("#dashboard-page .daily-bonus-card > div > div:first-child");
            if (bonusTitle) bonusTitle.textContent = "🎁 " + n.dailyBonus;
            var claimBtn = document.querySelector("#dashboard-page .daily-bonus-card button");
            if (claimBtn) claimBtn.textContent = n.claimNow;

            setText("#auth-banner-title", n.register);
            setText("#form-register-view .btn-gradient-blue", n.register);
            setText("#form-login-view .btn-gradient-blue", n.login);

            var root = document.querySelector(".app-screen") || document.body;
            var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
            var current;
            while ((current = walker.nextNode())) {
                translateNodeText(current, code);
            }
        } finally {
            isTranslating = false;
        }
    }

    function applyLanguage(code) {
        try { localStorage.setItem("bapu_lang_code", code); } catch (e) {}
        document.documentElement.setAttribute("dir", code === "UR" ? "rtl" : "ltr");

        var langBtn = document.getElementById("bapu-lang-pill-btn");
        if (langBtn) {
            var info = LANGS.find(function (l) { return l.code === code; }) || LANGS[0];
            langBtn.innerHTML = '<span style="font-size:13px;line-height:1;">' + info.flag + '</span><span style="line-height:1;">' + info.code + '</span>';
        }

        translateWholeApp(code);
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

    // JAI CLUB STYLE: Curved Glowing Top Bar + Red-Pink Pill Docks & Bottom Nav Glow
    var styleId = "bapu-custom7-header-fix";
    if (!document.getElementById(styleId)) {
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            #top-nav-bar.top-navbar {
                display: grid !important;
                grid-template-columns: 1fr auto 1fr !important;
                align-items: center !important;
                gap: 4px !important;
                padding: 0 0 6px 0 !important;
                min-height: 54px !important;
                width: 100% !important;
                box-sizing: border-box !important;
                background: linear-gradient(180deg, #2b0614 0%, #4d0a24 100%) !important;
                border-bottom: 1.5px solid rgba(255, 92, 148, 0.85) !important;
                box-shadow: 0 4px 18px rgba(255, 42, 109, 0.42) !important;
                overflow: hidden !important;
            }
            /* Left Curved Pill Dock (Red-Pink Glowing Fill) */
            #top-nav-bar > div:first-child {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: flex-start !important;
                gap: 4px !important;
                height: 44px !important;
                padding: 0 12px 0 6px !important;
                background: linear-gradient(135deg, #7a0026 0%, #ff2a6d 58%, #ff75a0 100%) !important;
                border-right: 1.5px solid #ffc2d6 !important;
                border-bottom: 2px solid #ff99ba !important;
                border-radius: 0 0 22px 0 !important;
                box-shadow: 0 4px 16px rgba(255, 42, 109, 0.52), inset 0 1px 4px rgba(255, 255, 255, 0.35) !important;
                min-width: 0 !important;
                margin-left: 0 !important;
                justify-self: start !important;
                max-width: 100% !important;
            }
            #top-nav-bar .nav-back-arrow {
                display: none !important;
            }
            #top-nav-bar .top-balance-box {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 5px !important;
                width: auto !important;
                min-width: 82px !important;
                max-width: 130px !important;
                height: 28px !important;
                padding: 2px 4px 2px 8px !important;
                border-radius: 999px !important;
                background: rgba(33, 3, 14, 0.68) !important;
                border: 1px solid rgba(255, 194, 214, 0.85) !important;
                box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45) !important;
                overflow: hidden !important;
            }
            #top-nav-bar #top-bal-text {
                font-size: 11px !important;
                font-weight: 900 !important;
                color: #fff2f7 !important;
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
                background: linear-gradient(135deg, #ff75a0, #ff1e56) !important;
                color: #ffffff !important;
                border: 1px solid #ffd6e4 !important;
                font-weight: 900 !important;
                flex-shrink: 0 !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
            }
            /* Center Logo */
            #top-nav-bar .brand-header {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 4px 6px 0 6px !important;
                min-width: 0 !important;
                justify-self: center !important;
            }
            #top-nav-bar .brand-logo-img {
                height: 36px !important;
                max-width: 112px !important;
                width: auto !important;
                object-fit: contain !important;
                filter: drop-shadow(0 2px 8px rgba(255, 42, 109, 0.65)) !important;
            }
            /* Right Curved Pill Dock (Red-Pink Glowing Fill) */
            #top-nav-bar .bapu-right-actions {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: flex-end !important;
                gap: 5px !important;
                height: 44px !important;
                padding: 0 6px 0 12px !important;
                background: linear-gradient(135deg, #ff75a0 0%, #ff2a6d 45%, #7a0026 100%) !important;
                border-left: 1.5px solid #ffc2d6 !important;
                border-bottom: 2px solid #ff99ba !important;
                border-radius: 0 0 0 22px !important;
                box-shadow: 0 4px 16px rgba(255, 42, 109, 0.52), inset 0 1px 4px rgba(255, 255, 255, 0.35) !important;
                flex-shrink: 0 !important;
                margin-right: 0 !important;
                justify-self: end !important;
            }
            #top-nav-bar .download-top-btn {
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 28px !important;
                height: 28px !important;
                min-width: 28px !important;
                border-radius: 50% !important;
                font-size: 13px !important;
                padding: 0 !important;
                background: rgba(33, 3, 14, 0.68) !important;
                border: 1px solid rgba(255, 194, 214, 0.85) !important;
                color: #ffffff !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar #bapu-lang-pill-btn {
                display: inline-flex !important;
                align-items: center !important;
                gap: 3px !important;
                height: 28px !important;
                padding: 0 8px !important;
                border-radius: 999px !important;
                border: 1px solid rgba(255, 194, 214, 0.88) !important;
                background: rgba(33, 3, 14, 0.68) !important;
                color: #ffffff !important;
                font-size: 10.5px !important;
                font-weight: 900 !important;
                cursor: pointer !important;
                flex-shrink: 0 !important;
            }
            #top-nav-bar #admin-secret-btn,
            #top-nav-bar .admin-direct-btn {
                display: none !important;
            }

            /* Bottom Nav Dock: Red-Pink Glowing Rim & Orb (Override legacy orange) */
            #app-bottom-nav.bottom-nav-bar {
                background: linear-gradient(180deg, #590a28 0%, #2b0413 55%, #140209 100%) !important;
                border-top: 2px solid #ff75a0 !important;
                box-shadow: 0 -8px 26px rgba(255, 42, 109, 0.55), inset 0 2px 6px rgba(255, 194, 214, 0.35) !important;
            }
            #app-bottom-nav.bottom-nav-bar::before {
                background: linear-gradient(180deg, #ff75a0 0%, #ff2a6d 72%, #2b0413 100%) !important;
                border-top: 2px solid #ffc2d6 !important;
                border-left: 2px solid #ff75a0 !important;
                border-right: 2px solid #ff75a0 !important;
                box-shadow: 0 -4px 18px rgba(255, 42, 109, 0.72) !important;
            }
            #app-bottom-nav .nav-center-orb {
                background: radial-gradient(circle at 30% 25%, #ffd6e4 0%, #ff4d8d 52%, #a80038 100%) !important;
                border: 3px solid #ffc2d6 !important;
                box-shadow: 0 6px 20px rgba(255, 42, 109, 0.85), 0 0 16px rgba(255, 153, 186, 0.75), inset 0 3px 6px rgba(255, 255, 255, 0.65) !important;
            }
            #app-bottom-nav .nav-center-label,
            #app-bottom-nav .nav-item.active {
                color: #ffc2d6 !important;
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

        // Order inside Right Curved Dock: 1st = Download App, 2nd = Language (GU/HI/EN)
        if (rightWrap.firstElementChild !== dlBtn) {
            rightWrap.insertBefore(dlBtn, rightWrap.firstElementChild);
        }
        if (langBtn.previousElementSibling !== dlBtn) {
            rightWrap.insertBefore(langBtn, dlBtn.nextSibling);
        }

        applyLanguage(getSavedLang());

        if (!window._bapuLangObserverAttached && window.MutationObserver) {
            window._bapuLangObserverAttached = true;
            var obs = new MutationObserver(function () {
                var code = getSavedLang();
                if (code !== "EN") {
                    setTimeout(function () { translateWholeApp(code); }, 40);
                }
            });
            var appRoot = document.querySelector(".app-screen") || document.body;
            obs.observe(appRoot, { childList: true, subtree: true });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountHeaderControls);
    } else {
        mountHeaderControls();
    }
    setTimeout(mountHeaderControls, 250);
    setTimeout(mountHeaderControls, 1200);
})();
