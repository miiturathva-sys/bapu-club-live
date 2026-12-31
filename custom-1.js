/* =========================================================
   BAPU CLUB - AUTH UI REDESIGN (custom-1.js)
   Register / Login (Phone + Email Login) / Forgot / Language
   Red & Pink Theme (No index.html edit needed!)
   ========================================================= */
(function () {
    if (window.location.search.indexOf("support=1") !== -1) return;
    if (window._bapuAuthV2Loaded) return;
    window._bapuAuthV2Loaded = true;

    var LANG_KEY = "bapu_auth_lang";
    var PHONE_KEY = "bapu_saved_phone";
    var EMAIL_KEY = "bapu_saved_email";
    var currentLang = "EN";
    try {
        var savedLang = localStorage.getItem(LANG_KEY);
        if (savedLang && (savedLang === "EN" || savedLang === "HD" || savedLang === "TA" || savedLang === "TE")) {
            currentLang = savedLang;
        }
    } catch (e) {}

    var currentMode = "register"; // register | login | forgot
    var loginMethod = "phone";    // phone | email

    /* ----- Crisp SVG Icons ----- */
    var SVG_PHONE = '<svg viewBox="0 0 24 24" width="20" height="20" style="flex-shrink:0;"><rect x="6" y="2" width="12" height="20" rx="2.6" fill="#ff5d8f"/><rect x="8.2" y="4.8" width="7.6" height="11.2" rx="1" fill="#1d0810" opacity="0.45"/><circle cx="12" cy="18.6" r="1.2" fill="#fff"/></svg>';
    var SVG_EMAIL = '<svg viewBox="0 0 24 24" width="20" height="20" style="flex-shrink:0;"><rect x="2.5" y="5" width="19" height="14" rx="2.4" fill="#ff5d8f"/><path d="M3.5 6.8L12 13l8.5-6.2" fill="none" stroke="#1d0810" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var SVG_LOCK = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" style="flex-shrink:0;"><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" stroke="#ff5d8f" stroke-width="2.1" stroke-linecap="round"/><rect x="5" y="10" width="14" height="11" rx="2.6" fill="#ff5d8f"/><circle cx="12" cy="15.5" r="1.5" fill="#1d0810"/></svg>';
    var SVG_INVITE = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" style="flex-shrink:0;"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v2.2a2.3 2.3 0 0 0 0 4.6v2.2a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-2.2a2.3 2.3 0 0 0 0-4.6V7.5z" fill="#ff5d8f"/><path d="M9 12h6" stroke="#1d0810" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var SVG_SHIELD = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" style="flex-shrink:0;"><path d="M12 2.5L4.5 5.8v5.9c0 4.9 3.2 8.7 7.5 9.8 4.3-1.1 7.5-4.9 7.5-9.8V5.8L12 2.5z" fill="#ff5d8f"/><path d="M9 12.2l2 2 4.2-4.4" stroke="#1d0810" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var SVG_EYE_OFF = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.1 10.1 0 0 1 12 20C6.5 20 2.5 15.5 1.5 12c.5-1.7 1.8-4 4-5.9"/><path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c5.5 0 9.5 4.5 10.5 8a12 12 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
    var SVG_EYE_ON = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 12S5.5 4 12 4s10.5 8 10.5 8-4 8-10.5 8S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    var SVG_CHEV_DOWN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
    var SVG_CHECK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7"/></svg>';
    var SVG_SUPPORT = '<svg viewBox="0 0 24 24" width="32" height="32" fill="none"><circle cx="12" cy="12" r="9.2" fill="#ff5d8f"/><circle cx="9.2" cy="11.2" r="1.4" fill="#1d0810"/><circle cx="14.8" cy="11.2" r="1.4" fill="#1d0810"/><path d="M8.5 15.2c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" stroke="#1d0810" stroke-width="1.7" stroke-linecap="round"/></svg>';
    var SVG_FORGOT_ICON = '<svg viewBox="0 0 24 24" width="32" height="32" fill="none"><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" stroke="#ff5d8f" stroke-width="2.2" stroke-linecap="round"/><rect x="5" y="10" width="14" height="11" rx="2.8" fill="#ff5d8f"/><circle cx="12" cy="14.6" r="1.8" fill="#1d0810"/><path d="M12 16v2.6" stroke="#1d0810" stroke-width="1.8" stroke-linecap="round"/></svg>';

    var FLAG_US = '<svg viewBox="0 0 24 24" width="22" height="22" style="border-radius:50%;overflow:hidden;flex-shrink:0;display:block;"><rect width="24" height="24" fill="#ffffff"/><rect y="0" width="24" height="2.4" fill="#d90429"/><rect y="4.8" width="24" height="2.4" fill="#d90429"/><rect y="9.6" width="24" height="2.4" fill="#d90429"/><rect y="14.4" width="24" height="2.4" fill="#d90429"/><rect y="19.2" width="24" height="2.4" fill="#d90429"/><rect width="12" height="12" fill="#1d3557"/><circle cx="3" cy="3" r="0.8" fill="#fff"/><circle cx="6.5" cy="3" r="0.8" fill="#fff"/><circle cx="9.8" cy="3" r="0.8" fill="#fff"/><circle cx="4.8" cy="6" r="0.8" fill="#fff"/><circle cx="8.2" cy="6" r="0.8" fill="#fff"/><circle cx="3" cy="9" r="0.8" fill="#fff"/><circle cx="6.5" cy="9" r="0.8" fill="#fff"/><circle cx="9.8" cy="9" r="0.8" fill="#fff"/></svg>';
    var FLAG_IN = '<svg viewBox="0 0 24 24" width="22" height="22" style="border-radius:50%;overflow:hidden;flex-shrink:0;display:block;"><rect width="24" height="8" y="0" fill="#ff9933"/><rect width="24" height="8" y="8" fill="#ffffff"/><rect width="24" height="8" y="16" fill="#138808"/><circle cx="12" cy="12" r="3" fill="none" stroke="#000080" stroke-width="1"/><circle cx="12" cy="12" r="0.9" fill="#000080"/></svg>';

    var LANG_LIST = [
        { code: "EN", label: "EN", flag: FLAG_US },
        { code: "HD", label: "HD", flag: FLAG_IN },
        { code: "TA", label: "TA", flag: FLAG_IN },
        { code: "TE", label: "TE", flag: FLAG_IN }
    ];

    /* ----- Multi-Language Dictionary (Auth Screens) ----- */
    var I18N = {
        EN: {
            regTitle: "Register",
            regSub: "Please register by phone number or email",
            regTab: "Register your phone",
            loginTitle: "Log in",
            loginSub: "Please log in with your phone number or email\nIf you forget your password, please contact customer service",
            loginPhoneTab: "phone number",
            loginEmailTab: "Email Login",
            fgTitle: "Forgot password",
            fgSub: "Please retrieve/change your password through your mobile phone number or email",
            fgTab: "phone reset",
            phoneLbl: "Phone number",
            phonePh: "Please enter the phone number",
            mailLbl: "Mail",
            mailPh: "please input your email",
            setPassLbl: "Set password",
            setPassPh: "Set password",
            confPassLbl: "Confirm password",
            confPassPh: "Confirm password",
            passLbl: "Password",
            passPh: "Password",
            inviteLbl: "Invite code",
            invitePh: "Please enter the invitation code",
            agreePrefix: "I have read and agree ",
            privacyLink: "【Privacy Agreement】",
            regBtn: "Register",
            haveAcc: "I have an account ",
            loginWord: "Login",
            remPass: "Remember password",
            loginBtn: "Log in",
            forgotLink: "Forgot password",
            custServ: "Customer Service",
            newPassLbl: "A new password",
            newPassPh: "A new password",
            confNewPassLbl: "Confirm new password",
            confNewPassPh: "Confirm new password",
            verifLbl: "Verification Code",
            verifPh: "Please enter the confirmation code",
            sendBtn: "Send",
            resetBtn: "Reset",
            backLogin: "Back to Log in",
            agreeWarn: "Please accept the Privacy Agreement first.",
            otpNote: "SMS OTP is not connected yet. For account safety, please submit a Password Reset request through Customer Service.",
            openSupportBtn: "Open Customer Service",
            phoneErr: "Please enter a valid 10-digit phone number.",
            emailErr: "Please enter a valid email address and password.",
            emailNotLinkedNote: "Bapu Club accounts are currently created using Phone Number, and Email login is not linked to the database yet. Please log in using the phone number tab.",
            switchPhoneBtn: "Switch to phone number",
            langTitle: "Select Language",
            privacyTitle: "Privacy Agreement",
            privacyBody: "1. Enter your valid phone number and keep your login password confidential.\n2. Bapu Club never asks for your OTP or password.\n3. By continuing, you agree to follow fair-play rules on Bapu Club."
        },
        HD: {
            regTitle: "रजिस्टर करें",
            regSub: "कृपया फ़ोन नंबर या ईमेल से रजिस्टर करें",
            regTab: "अपना फ़ोन रजिस्टर करें",
            loginTitle: "लॉग इन",
            loginSub: "कृपया अपने फ़ोन नंबर या ईमेल से लॉग इन करें\nपासवर्ड भूल जाने पर कस्टमर सर्विस से संपर्क करें",
            loginPhoneTab: "फ़ोन नंबर",
            loginEmailTab: "ईमेल लॉग इन",
            fgTitle: "पासवर्ड भूल गए",
            fgSub: "अपने मोबाइल नंबर या ईमेल से नया पासवर्ड सेट करने का अनुरोध करें",
            fgTab: "फ़ोन रीसेट",
            phoneLbl: "फ़ोन नंबर",
            phonePh: "कृपया फ़ोन नंबर डालें",
            mailLbl: "ईमेल",
            mailPh: "कृपया अपना ईमेल डालें",
            setPassLbl: "पासवर्ड सेट करें",
            setPassPh: "पासवर्ड सेट करें",
            confPassLbl: "पासवर्ड की पुष्टि करें",
            confPassPh: "दोबारा पासवर्ड डालें",
            passLbl: "पासवर्ड",
            passPh: "पासवर्ड",
            inviteLbl: "इनवाइट कोड",
            invitePh: "इनवाइट कोड डालें (वैकल्पिक)",
            agreePrefix: "मैंने पढ़ लिया है और सहमत हूँ ",
            privacyLink: "【गोपनीयता समझौता】",
            regBtn: "Register",
            haveAcc: "पहले से अकाउंट है? ",
            loginWord: "Login",
            remPass: "पासवर्ड याद रखें",
            loginBtn: "Log in",
            forgotLink: "पासवर्ड भूल गए",
            custServ: "कस्टमर सर्विस",
            newPassLbl: "नया पासवर्ड",
            newPassPh: "नया पासवर्ड डालें",
            confNewPassLbl: "नए पासवर्ड की पुष्टि",
            confNewPassPh: "दोबारा नया पासवर्ड डालें",
            verifLbl: "वेरिफिकेशन कोड",
            verifPh: "कन्फर्मेशन कोड डालें",
            sendBtn: "Send",
            resetBtn: "Reset",
            backLogin: "लॉग इन पर वापस जाएँ",
            agreeWarn: "कृपया पहले गोपनीयता समझौते पर टिक करें।",
            otpNote: "अभी SMS OTP सेवा जुड़ी नहीं है। सुरक्षा के लिए कृपया कस्टमर सर्विस से पासवर्ड रीसेट अनुरोध भेजें।",
            openSupportBtn: "कस्टमर सर्विस खोलें",
            phoneErr: "कृपया सही 10 अंकों का फ़ोन नंबर डालें।",
            emailErr: "कृपया सही ईमेल पता और पासवर्ड डालें।",
            emailNotLinkedNote: "अभी बापू क्लब में अकाउंट फ़ोन नंबर से बनता है और ईमेल लॉगिन डेटाबेस से जुड़ा नहीं है। कृपया फ़ोन नंबर टैब से लॉग इन करें।",
            switchPhoneBtn: "फ़ोन नंबर टैब पर जाएँ",
            langTitle: "भाषा चुनें",
            privacyTitle: "गोपनीयता समझौता",
            privacyBody: "1. अपना सही फ़ोन नंबर डालें और पासवर्ड किसी के साथ साझा न करें।\n2. बापू क्लब कभी भी आपसे पासवर्ड या OTP नहीं माँगता।\n3. आगे बढ़कर आप बापू क्लब के नियमों से सहमत होते हैं।"
        },
        TA: {
            regTitle: "பதிவு செய்",
            regSub: "தொலைபேசி எண் அல்லது மின்னஞ்சல் மூலம் பதிவு செய்யவும்",
            regTab: "உங்கள் எண்ணை பதிவு செய்",
            loginTitle: "உள்நுழைக",
            loginSub: "உங்கள் எண் அல்லது மின்னஞ்சல் மூலம் உள்நுழையவும்\nகடவுச்சொல் மறந்தால் வாடிக்கையாளர் சேவையைத் தொடர்பு கொள்ளவும்",
            loginPhoneTab: "தொலைபேசி எண்",
            loginEmailTab: "மின்னஞ்சல்",
            fgTitle: "கடவுச்சொல் மறந்தது",
            fgSub: "உங்கள் மொபைல் எண் மூலம் கடவுச்சொல் மாற்ற கோரிக்கை அனுப்பவும்",
            fgTab: "போன் ரீசெட்",
            phoneLbl: "தொலைபேசி எண்",
            phonePh: "தொலைபேசி எண்ணை உள்ளிடவும்",
            mailLbl: "மின்னஞ்சல்",
            mailPh: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
            setPassLbl: "கடவுச்சொல் அமை",
            setPassPh: "கடவுச்சொல்",
            confPassLbl: "கடவுச்சொல் உறுதிசெய்",
            confPassPh: "கடவுச்சொல் உறுதிசெய்",
            passLbl: "கடவுச்சொல்",
            passPh: "கடவுச்சொல்",
            inviteLbl: "அழைப்பு குறியீடு",
            invitePh: "அழைப்பு குறியீட்டை உள்ளிடவும்",
            agreePrefix: "படித்து ஒப்புக்கொள்கிறேன் ",
            privacyLink: "【தனியுரிமை ஒப்பந்தம்】",
            regBtn: "Register",
            haveAcc: "கணக்கு உள்ளதா? ",
            loginWord: "Login",
            remPass: "கடவுச்சொல்லை நினைவில் கொள்",
            loginBtn: "Log in",
            forgotLink: "கடவுச்சொல் மறந்தது",
            custServ: "வாடிக்கையாளர் சேவை",
            newPassLbl: "புதிய கடவுச்சொல்",
            newPassPh: "புதிய கடவுச்சொல்",
            confNewPassLbl: "புதிய கடவுச்சொல் உறுதிசெய்",
            confNewPassPh: "மீண்டும் உள்ளிடவும்",
            verifLbl: "சரிபார்ப்பு குறியீடு",
            verifPh: "குறியீட்டை உள்ளிடவும்",
            sendBtn: "Send",
            resetBtn: "Reset",
            backLogin: "உள்நுழைவிற்கு திரும்பவும்",
            agreeWarn: "முதலில் தனியுரிமை ஒப்பந்தத்தை ஏற்கவும்.",
            otpNote: "SMS OTP இன்னும் இணைக்கப்படவில்லை. வாடிக்கையாளர் சேவை மூலம் கடவுச்சொல் மாற்றக் கோரவும்.",
            openSupportBtn: "வாடிக்கையாளர் சேவை",
            phoneErr: "சரியான 10 இலக்க எண்ணை உள்ளிடவும்.",
            emailErr: "சரியான மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
            emailNotLinkedNote: "தற்போது Bapu Club கணக்குகள் தொலைபேசி எண் மூலம் உருவாக்கப்படுகின்றன. தயவுசெய்து தொலைபேசி எண் தாவலில் உள்நுழையவும்.",
            switchPhoneBtn: "தொலைபேசி எண் தாவல்",
            langTitle: "மொழியைத் தேர்ந்தெடுக்கவும்",
            privacyTitle: "தனியுரிமை ஒப்பந்தம்",
            privacyBody: "1. உங்கள் கடவுச்சொல்லை பாதுகாப்பாக வைத்திருங்கள்.\n2. Bapu Club ஒருபோதும் OTP அல்லது கடவுச்சொல்லைக் கேட்காது."
        },
        TE: {
            regTitle: "నమోదు చేయండి",
            regSub: "ఫోన్ నంబర్ లేదా ఇమెయిల్ ద్వారా నమోదు చేయండి",
            regTab: "మీ ఫోన్ నమోదు చేయండి",
            loginTitle: "లాగిన్",
            loginSub: "ఫోన్ నంబర్ లేదా ఇమెయిల్‌తో లాగిన్ అవ్వండి\nపాస్‌వర్డ్ మర్చిపోతే కస్టమర్ సర్వీస్‌ను సంప్రదించండి",
            loginPhoneTab: "ఫోన్ నంబర్",
            loginEmailTab: "ఇమెయిల్ లాగిన్",
            fgTitle: "పాస్‌వర్డ్ మర్చిపోయారా",
            fgSub: "మీ మొబైల్ నంబర్ ద్వారా పాస్‌వర్డ్ రీసెట్ అభ్యర్థించండి",
            fgTab: "ఫోన్ రీసెట్",
            phoneLbl: "ఫోన్ నంబర్",
            phonePh: "ఫోన్ నంబర్ నమోదు చేయండి",
            mailLbl: "మెయిల్",
            mailPh: "మీ ఇమెయిల్ నమోదు చేయండి",
            setPassLbl: "పాస్‌వర్డ్ సెట్ చేయండి",
            setPassPh: "పాస్‌వర్డ్",
            confPassLbl: "పాస్‌వర్డ్ నిర్ధారించండి",
            confPassPh: "పాస్‌వర్డ్ నిర్ధారించండి",
            passLbl: "పాస్‌వర్డ్",
            passPh: "పాస్‌వర్డ్",
            inviteLbl: "ఇన్వైట్ కోడ్",
            invitePh: "ఇన్వైట్ కోడ్ నమోదు చేయండి",
            agreePrefix: "నేను చదివి అంగీకరిస్తున్నాను ",
            privacyLink: "【గోప్యతా ఒప్పందం】",
            regBtn: "Register",
            haveAcc: "ఖాతా ఉందా? ",
            loginWord: "Login",
            remPass: "పాస్‌వర్డ్ గుర్తుంచుకోండి",
            loginBtn: "Log in",
            forgotLink: "పాస్‌వర్డ్ మర్చిపోయారా",
            custServ: "కస్టమర్ సర్వీస్",
            newPassLbl: "కొత్త పాస్‌వర్డ్",
            newPassPh: "కొత్త పాస్‌వర్డ్",
            confNewPassLbl: "కొత్త పాస్‌వర్డ్ నిర్ధారించండి",
            confNewPassPh: "మళ్ళీ నమోదు చేయండి",
            verifLbl: "వెరిఫికేషన్ కోడ్",
            verifPh: "కోడ్ నమోదు చేయండి",
            sendBtn: "Send",
            resetBtn: "Reset",
            backLogin: "లాగిన్‌కు తిరిగి వెళ్లండి",
            agreeWarn: "దయచేసి ముందుగా గోప్యతా ఒప్పందాన్ని అంగీకరించండి.",
            otpNote: "SMS OTP ఇంకా కనెక్ట్ కాలేదు. దయచేసి కస్టమర్ సర్వీస్ ద్వారా పాస్‌వర్డ్ రీసెట్ అభ్యర్థించండి.",
            openSupportBtn: "కస్టమర్ సర్వీస్",
            phoneErr: "సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి.",
            emailErr: "సరైన ఇమెయిల్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
            emailNotLinkedNote: "ప్రస్తుతం Bapu Club ఖాతాలు ఫోన్ నంబర్‌తో రూపొందించబడుతున్నాయి. దయచేసి ఫోన్ నంబర్ ట్యాబ్‌లో లాగిన్ అవ్వండి.",
            switchPhoneBtn: "ఫోన్ నంబర్ ట్యాబ్",
            langTitle: "భాషను ఎంచుకోండి",
            privacyTitle: "గోప్యతా ఒప్పందం",
            privacyBody: "1. మీ పాస్‌వర్డ్‌ను గోప్యంగా ఉంచండి.\n2. Bapu Club ఎప్పుడూ OTP లేదా పాస్‌వర్డ్ అడగదు."
        }
    };

    /* ----- Inject CSS (Only targets #auth-page & its modals) ----- */
    function injectStyles() {
        if (document.getElementById("bapu-auth-v2-css")) return;
        var css = ""
            + "#auth-page{background:#120509!important;min-height:100vh!important;width:100%!important;margin:0!important;padding:0 0 36px 0!important;box-sizing:border-box!important;color:#ffffff!important;font-family:'Segoe UI',Roboto,Arial,sans-serif!important;}"
            + "#auth-page *{box-sizing:border-box;}"
            /* Top Nav Bar */
            + "#auth-page .auth-nav-header{height:56px!important;min-height:56px!important;padding:0 14px!important;background:#1e0810!important;border-bottom:none!important;display:flex!important;align-items:center!important;justify-content:space-between!important;margin:0!important;}"
            + "#auth-page .auth-nav-header .nav-back-arrow{font-size:21px!important;color:#ffffff!important;width:36px!important;text-align:left!important;cursor:pointer!important;flex-shrink:0!important;background:none!important;border:none!important;padding:4px 0!important;}"
            + "#auth-page .auth-nav-header .brand-header{display:flex!important;align-items:center!important;justify-content:center!important;flex:1!important;}"
            + "#auth-page .auth-nav-header .brand-logo-img{height:42px!important;width:auto!important;max-width:160px!important;display:block!important;}"
            + "#bapu-lang-trigger{display:inline-flex;align-items:center;gap:6px;cursor:pointer;background:transparent;border:none;color:#ffffff;font-size:15px;font-weight:700;padding:5px 2px 5px 6px;flex-shrink:0;min-width:56px;justify-content:flex-end;-webkit-tap-highlight-color:transparent;}"
            /* Banner Header */
            + "#auth-page .auth-banner-header{padding:16px 18px 20px!important;margin:0!important;background:linear-gradient(95deg,#ff2a6d 0%,#e11d48 52%,#b91c1c 100%)!important;border-radius:0!important;min-height:92px!important;display:flex!important;flex-direction:column!important;justify-content:center!important;text-align:left!important;}"
            + "#auth-page #auth-banner-title{font-size:21px!important;font-weight:800!important;color:#ffffff!important;margin:0 0 6px 0!important;line-height:1.25!important;letter-spacing:0.2px!important;}"
            + "#auth-page #auth-banner-sub{font-size:12.5px!important;color:rgba(255,255,255,0.92)!important;line-height:1.45!important;white-space:pre-line!important;margin:0!important;}"
            /* Body */
            + "#auth-page .auth-body-container{padding:8px 18px 24px!important;margin:0!important;background:transparent!important;border:none!important;}"
            /* Tab Bar */
            + "#auth-page .auth-tab-bar{display:flex!important;width:100%!important;background:transparent!important;border-radius:0!important;border:none!important;border-bottom:1px solid rgba(255,77,125,0.28)!important;padding:0!important;margin:4px 0 18px 0!important;gap:0!important;}"
            + "#auth-page .auth-tab-item{flex:1!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;padding:10px 6px 12px!important;font-size:15px!important;font-weight:700!important;color:#a98491!important;background:transparent!important;border:none!important;border-bottom:2.5px solid transparent!important;border-radius:0!important;cursor:pointer!important;margin-bottom:-1px!important;text-align:center!important;transition:color 0.2s ease!important;}"
            + "#auth-page .auth-tab-item.active{color:#ff5d8f!important;border-bottom-color:#ff2a6d!important;background:transparent!important;box-shadow:none!important;}"
            + "#auth-page .auth-tab-item:not(.active) svg{opacity:0.55;filter:grayscale(0.6);}"
            + "#auth-page.bapu-mode-register #tab-email,#auth-page.bapu-mode-forgot #tab-email{display:none!important;}"
            + "#auth-page.bapu-mode-register #tab-phone,#auth-page.bapu-mode-forgot #tab-phone{color:#ff5d8f!important;border-bottom-color:#ff2a6d!important;}"
            /* Labels */
            + "#auth-page .bapu-field-label{display:flex!important;align-items:center!important;gap:8px!important;font-size:14.5px!important;font-weight:600!important;color:#f9e9ee!important;margin:14px 0 8px 0!important;line-height:1.3!important;}"
            + "#auth-page #bapu-login-phone-fields .bapu-field-label:first-child,#auth-page #bapu-login-email-fields .bapu-field-label:first-child{margin-top:8px!important;}"
            /* Input Boxes */
            + "#auth-page .input-combo-box{display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 6px 0!important;width:100%!important;}"
            + "#auth-page .input-combo-box > div:first-child{width:84px!important;min-width:84px!important;height:48px!important;background:#240c14!important;border:1px solid #4d1b2c!important;border-radius:10px!important;padding:0 10px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;font-size:14.5px!important;font-weight:600!important;color:#f5dbe3!important;flex-shrink:0!important;}"
            + "#auth-page .custom-input-field{flex:1!important;width:100%!important;height:48px!important;min-height:48px!important;background:#240c14!important;border:1px solid #4d1b2c!important;border-radius:10px!important;padding:0 12px 0 14px!important;margin:0 0 6px 0!important;display:flex!important;align-items:center!important;gap:8px!important;box-shadow:none!important;}"
            + "#auth-page .input-combo-box .custom-input-field{margin-bottom:0!important;}"
            + "#auth-page .custom-input-field:focus-within{border-color:#ff2a6d!important;box-shadow:0 0 0 1px rgba(255,42,109,0.35)!important;}"
            + "#auth-page .custom-input-field input{flex:1!important;min-width:0!important;width:100%!important;height:100%!important;background:transparent!important;border:none!important;outline:none!important;color:#ffffff!important;font-size:14.5px!important;font-weight:500!important;padding:0!important;margin:0!important;box-shadow:none!important;}"
            + "#auth-page .custom-input-field input::placeholder{color:#a88290!important;opacity:1!important;font-size:13.5px!important;font-weight:400!important;}"
            + "#auth-page .eye-toggle-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;color:#b88a9b!important;cursor:pointer!important;padding:4px!important;flex-shrink:0!important;line-height:1!important;-webkit-tap-highlight-color:transparent;}"
            /* Check Rows */
            + ".bapu-check-row{display:flex;align-items:center;gap:10px;margin:16px 0 4px 0;font-size:13px;color:#e6cfd7;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;}"
            + ".bapu-check-circle{width:20px;height:20px;border-radius:50%;border:1.6px solid #8a5668;background:transparent;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.15s ease;}"
            + ".bapu-check-row.checked .bapu-check-circle{background:linear-gradient(135deg,#ff2a6d,#d90429);border-color:#ff2a6d;}"
            + ".bapu-privacy-link{color:#ff5d8f;font-weight:700;cursor:pointer;}"
            /* Primary & Secondary Pill Buttons */
            + "#auth-page .btn-gradient-blue,#auth-page .bapu-pill-primary{display:block!important;width:82%!important;max-width:340px!important;height:48px!important;margin:22px auto 0 auto!important;border-radius:999px!important;border:none!important;background:linear-gradient(90deg,#ff2a6d 0%,#e11d48 55%,#b91c1c 100%)!important;color:#ffffff!important;font-size:17px!important;font-weight:800!important;letter-spacing:0.4px!important;box-shadow:0 6px 20px rgba(255,42,109,0.4)!important;cursor:pointer!important;padding:0 16px!important;transition:background 0.2s ease,box-shadow 0.2s ease,color 0.2s ease!important;}"
            + "#auth-page #form-login-view .btn-gradient-blue.bapu-btn-muted{background:#8c8791!important;color:#f0ecf2!important;box-shadow:none!important;}"
            + "#auth-page .btn-gradient-blue:active,#auth-page .bapu-pill-primary:active{transform:scale(0.98);}"
            + "#auth-page .bapu-pill-outline{display:flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:82%!important;max-width:340px!important;height:48px!important;margin:14px auto 0 auto!important;border-radius:999px!important;border:1.5px solid #ff2a6d!important;background:transparent!important;color:#ff6b9d!important;font-size:15.5px!important;font-weight:700!important;cursor:pointer!important;padding:0 16px!important;text-align:center!important;}"
            + "#auth-page .bapu-pill-outline span{color:#ff6b9d!important;font-weight:800!important;}"
            + "#auth-page .bapu-pill-outline .bapu-have-txt{color:#dfc8d0!important;font-weight:500!important;}"
            /* Login Bottom Actions */
            + ".bapu-login-actions{display:flex;justify-content:space-around;align-items:flex-start;margin:26px auto 6px auto;max-width:340px;gap:12px;}"
            + ".bapu-login-act-item{display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;color:#f3dde5;font-size:13.5px;font-weight:600;flex:1;text-align:center;-webkit-tap-highlight-color:transparent;}"
            /* Inline Notice Boxes (Forgot & Email Login) */
            + ".bapu-send-pill{height:36px;padding:0 18px;border-radius:999px;border:none;background:linear-gradient(90deg,#ff2a6d 0%,#d90429 100%);color:#ffffff;font-size:13.5px;font-weight:800;cursor:pointer;flex-shrink:0;margin-right:-6px;}"
            + ".bapu-fg-notice{display:none;margin-top:12px;padding:11px 12px;border-radius:10px;background:rgba(255,42,109,0.14);border:1px solid rgba(255,42,109,0.45);color:#ffd5e1;font-size:12.5px;line-height:1.45;}"
            + ".bapu-fg-notice button{margin-top:8px;width:100%;height:36px;border-radius:999px;border:none;background:#ff2a6d;color:#fff;font-weight:700;font-size:13px;cursor:pointer;}"
            /* Language Bottom Sheet Modal */
            + "#bapu-lang-modal{display:none;position:fixed;inset:0;z-index:100020;background:rgba(0,0,0,0.68);align-items:flex-end;justify-content:center;}"
            + "#bapu-lang-modal.open{display:flex;}"
            + ".bapu-lang-sheet{width:100%;max-width:480px;background:#1a070e;border-top:1px solid #592033;border-radius:18px 18px 0 0;padding:12px 14px 26px;box-sizing:border-box;font-family:'Segoe UI',Roboto,Arial,sans-serif;}"
            + ".bapu-lang-head{text-align:center;color:#ff89ac;font-size:13px;font-weight:700;margin-bottom:10px;letter-spacing:0.3px;}"
            + ".bapu-lang-row{display:flex;align-items:center;justify-content:space-between;padding:13px 14px;border-radius:12px;margin-bottom:6px;cursor:pointer;color:#e8d3da;font-size:16px;font-weight:700;border-bottom:1px solid rgba(255,255,255,0.05);}"
            + ".bapu-lang-row.active{background:linear-gradient(90deg,rgba(255,42,109,0.28),rgba(217,4,41,0.18));color:#ffffff;border-bottom-color:transparent;}"
            + ".bapu-lang-left{display:flex;align-items:center;gap:14px;}"
            + ".bapu-lang-radio{width:22px;height:22px;border-radius:50%;border:1.8px solid #8c5c6d;display:inline-flex;align-items:center;justify-content:center;}"
            + ".bapu-lang-row.active .bapu-lang-radio{background:linear-gradient(135deg,#ff2a6d,#d90429);border-color:#ff2a6d;}"
            /* Privacy Modal */
            + "#bapu-privacy-modal{display:none;position:fixed;inset:0;z-index:100030;background:rgba(0,0,0,0.72);align-items:center;justify-content:center;padding:18px;box-sizing:border-box;}"
            + "#bapu-privacy-modal.open{display:flex;}"
            + ".bapu-priv-card{width:100%;max-width:360px;background:#1e0810;border:1px solid #ff2a6d;border-radius:16px;padding:18px;color:#fff;font-family:'Segoe UI',Roboto,Arial,sans-serif;}"
            + ".bapu-priv-title{font-size:17px;font-weight:800;color:#ff6b9d;margin-bottom:10px;}"
            + ".bapu-priv-body{font-size:13px;line-height:1.55;color:#f3dde5;white-space:pre-line;margin-bottom:16px;}"
            + ".bapu-priv-ok{width:100%;height:42px;border-radius:999px;border:none;background:linear-gradient(90deg,#ff2a6d,#d90429);color:#fff;font-size:15px;font-weight:800;cursor:pointer;}";

        var st = document.createElement("style");
        st.id = "bapu-auth-v2-css";
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    function t() {
        return I18N[currentLang] || I18N.EN;
    }

    function getFlag(code) {
        for (var i = 0; i < LANG_LIST.length; i++) {
            if (LANG_LIST[i].code === code) return LANG_LIST[i].flag;
        }
        return FLAG_US;
    }

    function makeLabelHTML(icon, text) {
        return icon + "<span>" + text + "</span>";
    }

    function setEyeIcon(inputEl) {
        if (!inputEl || !inputEl.parentElement) return;
        var eye = inputEl.parentElement.querySelector(".eye-toggle-btn");
        if (!eye) return;
        eye.innerHTML = (inputEl.type === "text") ? SVG_EYE_ON : SVG_EYE_OFF;
    }

    function isValidEmail(val) {
        if (!val) return false;
        var v = val.trim();
        var at = v.indexOf("@");
        var dot = v.lastIndexOf(".");
        return at > 0 && dot > at + 1 && dot < v.length - 1 && v.indexOf(" ") === -1;
    }

    function syncPrimaryBtnState() {
        var logView = document.getElementById("form-login-view");
        if (!logView) return;
        var lBtn = logView.querySelector(".btn-gradient-blue");
        if (!lBtn) return;

        var ready = false;
        if (loginMethod === "email") {
            var em = document.getElementById("bapu-login-email");
            var ep = document.getElementById("bapu-login-email-pass");
            ready = !!(em && ep && isValidEmail(em.value) && ep.value.length > 0);
        } else {
            var lp = document.getElementById("login-phone");
            var lw = document.getElementById("login-pass");
            var digits = lp ? (lp.value || "").replace(/\D/g, "") : "";
            ready = !!(digits.length >= 10 && lw && lw.value.length > 0);
        }
        lBtn.classList.toggle("bapu-btn-muted", !ready);
    }

    /* ----- Build Language & Privacy Modals ----- */
    function ensureModals() {
        if (!document.getElementById("bapu-lang-modal")) {
            var lm = document.createElement("div");
            lm.id = "bapu-lang-modal";
            var rows = "";
            for (var i = 0; i < LANG_LIST.length; i++) {
                var item = LANG_LIST[i];
                rows += '<div class="bapu-lang-row" data-lang="' + item.code + '">'
                    + '<div class="bapu-lang-left">' + item.flag + '<span>' + item.label + '</span></div>'
                    + '<div class="bapu-lang-radio">' + (currentLang === item.code ? SVG_CHECK : '') + '</div>'
                    + '</div>';
            }
            lm.innerHTML = '<div class="bapu-lang-sheet"><div class="bapu-lang-head" id="bapu-lang-head-txt"></div>' + rows + '</div>';
            lm.addEventListener("click", function (e) {
                if (e.target === lm) lm.classList.remove("open");
            });
            var rowEls = lm.querySelectorAll(".bapu-lang-row");
            for (var r = 0; r < rowEls.length; r++) {
                rowEls[r].addEventListener("click", function () {
                    currentLang = this.getAttribute("data-lang");
                    try { localStorage.setItem(LANG_KEY, currentLang); } catch (er) {}
                    lm.classList.remove("open");
                    updateLangUI();
                    applyTranslations();
                });
            }
            document.body.appendChild(lm);
        }

        if (!document.getElementById("bapu-privacy-modal")) {
            var pm = document.createElement("div");
            pm.id = "bapu-privacy-modal";
            pm.innerHTML = '<div class="bapu-priv-card">'
                + '<div class="bapu-priv-title" id="bapu-priv-title"></div>'
                + '<div class="bapu-priv-body" id="bapu-priv-body"></div>'
                + '<button type="button" class="bapu-priv-ok" id="bapu-priv-ok">OK</button>'
                + '</div>';
            pm.addEventListener("click", function (e) {
                if (e.target === pm) pm.classList.remove("open");
            });
            pm.querySelector("#bapu-priv-ok").addEventListener("click", function () {
                pm.classList.remove("open");
            });
            document.body.appendChild(pm);
        }
    }

    function openPrivacyModal(e) {
        if (e) e.stopPropagation();
        var d = t();
        var pm = document.getElementById("bapu-privacy-modal");
        if (!pm) return;
        document.getElementById("bapu-priv-title").innerText = d.privacyTitle;
        document.getElementById("bapu-priv-body").innerText = d.privacyBody;
        pm.classList.add("open");
    }

    function updateLangUI() {
        var btn = document.getElementById("bapu-lang-trigger");
        if (btn) btn.innerHTML = getFlag(currentLang) + "<span>" + currentLang + "</span>";
        var head = document.getElementById("bapu-lang-head-txt");
        if (head) head.innerText = t().langTitle;
        var rows = document.querySelectorAll("#bapu-lang-modal .bapu-lang-row");
        for (var i = 0; i < rows.length; i++) {
            var code = rows[i].getAttribute("data-lang");
            var active = code === currentLang;
            rows[i].classList.toggle("active", active);
            var radio = rows[i].querySelector(".bapu-lang-radio");
            if (radio) radio.innerHTML = active ? SVG_CHECK : "";
        }
    }

    /* ----- Switch Between phone number & Email Login Tabs ----- */
    function switchLoginMethod(method) {
        loginMethod = (method === "email") ? "email" : "phone";
        var tabPhone = document.getElementById("tab-phone");
        var tabEmail = document.getElementById("tab-email");
        var phoneBox = document.getElementById("bapu-login-phone-fields");
        var emailBox = document.getElementById("bapu-login-email-fields");
        var notice = document.getElementById("bapu-email-login-notice");

        if (tabPhone) tabPhone.classList.toggle("active", loginMethod === "phone");
        if (tabEmail) tabEmail.classList.toggle("active", loginMethod === "email");
        if (phoneBox) phoneBox.style.display = (loginMethod === "phone") ? "block" : "none";
        if (emailBox) emailBox.style.display = (loginMethod === "email") ? "block" : "none";
        if (notice) notice.style.display = "none";

        syncPrimaryBtnState();
    }

    /* ----- Build Forgot Password View ----- */
    function buildForgotView(body) {
        if (document.getElementById("bapu-forgot-view")) return;
        var fg = document.createElement("div");
        fg.id = "bapu-forgot-view";
        fg.style.display = "none";
        fg.innerHTML = ''
            + '<div class="bapu-field-label" id="fg-lbl-phone"></div>'
            + '<div class="input-combo-box">'
            +   '<div><span>+91</span>' + SVG_CHEV_DOWN + '</div>'
            +   '<div class="custom-input-field"><input type="tel" id="bapu-fg-phone" maxlength="10"></div>'
            + '</div>'
            + '<div class="bapu-field-label" id="fg-lbl-p1"></div>'
            + '<div class="custom-input-field">'
            +   '<input type="password" id="bapu-fg-pass1">'
            +   '<span class="eye-toggle-btn" id="bapu-fg-eye1">' + SVG_EYE_OFF + '</span>'
            + '</div>'
            + '<div class="bapu-field-label" id="fg-lbl-p2"></div>'
            + '<div class="custom-input-field">'
            +   '<input type="password" id="bapu-fg-pass2">'
            +   '<span class="eye-toggle-btn" id="bapu-fg-eye2">' + SVG_EYE_OFF + '</span>'
            + '</div>'
            + '<div class="bapu-field-label" id="fg-lbl-code"></div>'
            + '<div class="custom-input-field">'
            +   '<input type="text" id="bapu-fg-code" maxlength="6">'
            +   '<button type="button" class="bapu-send-pill" id="bapu-fg-send"></button>'
            + '</div>'
            + '<div class="bapu-fg-notice" id="bapu-fg-notice">'
            +   '<div id="bapu-fg-notice-txt"></div>'
            +   '<button type="button" id="bapu-fg-open-sup"></button>'
            + '</div>'
            + '<div class="bapu-check-row" id="bapu-fg-agree">'
            +   '<span class="bapu-check-circle">' + SVG_CHECK + '</span>'
            +   '<span><span id="fg-agree-pre"></span><span class="bapu-privacy-link" id="fg-priv-link"></span></span>'
            + '</div>'
            + '<button type="button" class="bapu-pill-primary" id="bapu-fg-reset"></button>'
            + '<div class="bapu-pill-outline" id="bapu-fg-back"></div>';

        body.appendChild(fg);

        fg.querySelector("#bapu-fg-eye1").addEventListener("click", function () {
            var el = document.getElementById("bapu-fg-pass1");
            el.type = (el.type === "password") ? "text" : "password";
            setEyeIcon(el);
        });
        fg.querySelector("#bapu-fg-eye2").addEventListener("click", function () {
            var el = document.getElementById("bapu-fg-pass2");
            el.type = (el.type === "password") ? "text" : "password";
            setEyeIcon(el);
        });
        fg.querySelector("#bapu-fg-agree").addEventListener("click", function (e) {
            if (e.target.id === "fg-priv-link") return;
            this.classList.toggle("checked");
        });
        fg.querySelector("#fg-priv-link").addEventListener("click", openPrivacyModal);

        function openPasswordSupport() {
            if (typeof window.openSelfServiceCenter === "function") {
                window.openSelfServiceCenter();
                if (typeof window.openSupportAction === "function") {
                    setTimeout(function () {
                        window.openSupportAction("Change ID Login Password");
                    }, 120);
                }
            } else {
                alert(t().otpNote);
            }
        }

        fg.querySelector("#bapu-fg-send").addEventListener("click", function () {
            var ph = (document.getElementById("bapu-fg-phone").value || "").replace(/\D/g, "");
            var notice = document.getElementById("bapu-fg-notice");
            var txt = document.getElementById("bapu-fg-notice-txt");
            var supBtn = document.getElementById("bapu-fg-open-sup");
            if (ph.length < 10) {
                txt.innerText = t().phoneErr;
                supBtn.style.display = "none";
                notice.style.display = "block";
                return;
            }
            txt.innerText = t().otpNote;
            supBtn.innerText = t().openSupportBtn;
            supBtn.style.display = "block";
            notice.style.display = "block";
        });

        fg.querySelector("#bapu-fg-open-sup").addEventListener("click", openPasswordSupport);
        fg.querySelector("#bapu-fg-reset").addEventListener("click", function () {
            var agree = document.getElementById("bapu-fg-agree");
            if (!agree.classList.contains("checked")) {
                alert(t().agreeWarn);
                return;
            }
            openPasswordSupport();
        });
        fg.querySelector("#bapu-fg-back").addEventListener("click", function () {
            showLoginFromForgot();
        });
    }

    function openForgotView() {
        currentMode = "forgot";
        var auth = document.getElementById("auth-page");
        var reg = document.getElementById("form-register-view");
        var log = document.getElementById("form-login-view");
        var fg = document.getElementById("bapu-forgot-view");
        if (reg) reg.style.display = "none";
        if (log) log.style.display = "none";
        if (fg) fg.style.display = "block";
        if (auth) {
            auth.classList.remove("bapu-mode-register", "bapu-mode-login");
            auth.classList.add("bapu-mode-forgot");
        }
        var n = document.getElementById("bapu-fg-notice");
        if (n) n.style.display = "none";
        applyTranslations();
    }

    function showLoginFromForgot() {
        var fg = document.getElementById("bapu-forgot-view");
        if (fg) fg.style.display = "none";
        if (typeof window.switchToLogin === "function") {
            window.switchToLogin();
        } else {
            var log = document.getElementById("form-login-view");
            if (log) log.style.display = "block";
        }
        currentMode = "login";
        switchLoginMethod("phone");
        syncAuthMode(true);
    }

    /* ----- Apply Text & Icons Based on Language + Mode ----- */
    function applyTranslations() {
        var d = t();
        var auth = document.getElementById("auth-page");
        if (!auth) return;

        var title = document.getElementById("auth-banner-title");
        var sub = document.getElementById("auth-banner-sub");
        var tabPhone = document.getElementById("tab-phone");
        var tabEmail = document.getElementById("tab-email");

        if (currentMode === "register") {
            if (title) title.innerText = d.regTitle;
            if (sub) sub.innerText = d.regSub;
            if (tabPhone) tabPhone.innerHTML = SVG_PHONE + "<span>" + d.regTab + "</span>";
        } else if (currentMode === "login") {
            if (title) title.innerText = d.loginTitle;
            if (sub) sub.innerText = d.loginSub;
            if (tabPhone) tabPhone.innerHTML = SVG_PHONE + "<span>" + d.loginPhoneTab + "</span>";
            if (tabEmail) tabEmail.innerHTML = SVG_EMAIL + "<span>" + d.loginEmailTab + "</span>";
            switchLoginMethod(loginMethod);
        } else if (currentMode === "forgot") {
            if (title) title.innerText = d.fgTitle;
            if (sub) sub.innerText = d.fgSub;
            if (tabPhone) tabPhone.innerHTML = SVG_PHONE + "<span>" + d.fgTab + "</span>";
        }

        // Register Form Fields
        var rPhone = document.getElementById("reg-phone");
        var rPass = document.getElementById("reg-pass");
        var rConf = document.getElementById("reg-confirm-pass");
        var rInv = document.getElementById("reg-invite");
        var regView = document.getElementById("form-register-view");

        if (rPhone) {
            rPhone.placeholder = d.phonePh;
            var rl1 = rPhone.closest(".input-combo-box").previousElementSibling;
            if (rl1) { rl1.classList.add("bapu-field-label"); rl1.innerHTML = makeLabelHTML(SVG_PHONE, d.phoneLbl); }
        }
        if (rPass) {
            rPass.placeholder = d.setPassPh;
            var rl2 = rPass.closest(".custom-input-field").previousElementSibling;
            if (rl2) { rl2.classList.add("bapu-field-label"); rl2.innerHTML = makeLabelHTML(SVG_LOCK, d.setPassLbl); }
            setEyeIcon(rPass);
        }
        if (rConf) {
            rConf.placeholder = d.confPassPh;
            var rl3 = rConf.closest(".custom-input-field").previousElementSibling;
            if (rl3) { rl3.classList.add("bapu-field-label"); rl3.innerHTML = makeLabelHTML(SVG_LOCK, d.confPassLbl); }
            setEyeIcon(rConf);
        }
        if (rInv) {
            rInv.placeholder = d.invitePh;
            var rl4 = rInv.closest(".custom-input-field").previousElementSibling;
            if (rl4) { rl4.classList.add("bapu-field-label"); rl4.innerHTML = makeLabelHTML(SVG_INVITE, d.inviteLbl); }
        }
        if (regView) {
            var rBtn = regView.querySelector(".btn-gradient-blue");
            if (rBtn) rBtn.innerText = d.regBtn;
            var rLink = regView.querySelector(".bapu-pill-outline");
            if (rLink) rLink.innerHTML = '<span class="bapu-have-txt">' + d.haveAcc + '</span><span>' + d.loginWord + '</span>';
        }
        var rAgreePre = document.getElementById("reg-agree-pre");
        if (rAgreePre) rAgreePre.innerText = d.agreePrefix;
        var rPriv = document.getElementById("reg-priv-link");
        if (rPriv) rPriv.innerText = d.privacyLink;

        // Login Form Fields (Phone)
        var lPhone = document.getElementById("login-phone");
        var lPass = document.getElementById("login-pass");
        var logView = document.getElementById("form-login-view");

        if (lPhone) {
            lPhone.placeholder = d.phonePh;
            var ll1 = lPhone.closest(".input-combo-box").previousElementSibling;
            if (ll1) { ll1.classList.add("bapu-field-label"); ll1.innerHTML = makeLabelHTML(SVG_PHONE, d.phoneLbl); }
        }
        if (lPass) {
            lPass.placeholder = d.passPh;
            var ll2 = lPass.closest(".custom-input-field").previousElementSibling;
            if (ll2) { ll2.classList.add("bapu-field-label"); ll2.innerHTML = makeLabelHTML(SVG_LOCK, d.passLbl); }
            setEyeIcon(lPass);
        }

        // Login Form Fields (Email)
        var eLbl1 = document.getElementById("bapu-email-lbl-mail");
        var eLbl2 = document.getElementById("bapu-email-lbl-pass");
        var eInp = document.getElementById("bapu-login-email");
        var ePass = document.getElementById("bapu-login-email-pass");
        if (eLbl1) eLbl1.innerHTML = makeLabelHTML(SVG_EMAIL, d.mailLbl);
        if (eLbl2) eLbl2.innerHTML = makeLabelHTML(SVG_LOCK, d.passLbl);
        if (eInp) eInp.placeholder = d.mailPh;
        if (ePass) {
            ePass.placeholder = d.passPh;
            setEyeIcon(ePass);
        }
        var eSwitch = document.getElementById("bapu-email-switch-phone");
        if (eSwitch) eSwitch.innerText = d.switchPhoneBtn;

        if (logView) {
            var lBtn = logView.querySelector(".btn-gradient-blue");
            if (lBtn) lBtn.innerText = d.loginBtn;
            var lLink = logView.querySelector(".bapu-pill-outline");
            if (lLink) lLink.innerHTML = '<span>' + d.regBtn + '</span>';
        }
        var remTxt = document.getElementById("login-rem-txt");
        if (remTxt) remTxt.innerText = d.remPass;
        var fgActTxt = document.getElementById("login-forgot-txt");
        if (fgActTxt) fgActTxt.innerText = d.forgotLink;
        var csActTxt = document.getElementById("login-cs-txt");
        if (csActTxt) csActTxt.innerText = d.custServ;

        // Forgot Password Form Fields
        var fg = document.getElementById("bapu-forgot-view");
        if (fg) {
            document.getElementById("fg-lbl-phone").innerHTML = makeLabelHTML(SVG_PHONE, d.phoneLbl);
            document.getElementById("bapu-fg-phone").placeholder = d.phonePh;
            document.getElementById("fg-lbl-p1").innerHTML = makeLabelHTML(SVG_LOCK, d.newPassLbl);
            document.getElementById("bapu-fg-pass1").placeholder = d.newPassPh;
            document.getElementById("fg-lbl-p2").innerHTML = makeLabelHTML(SVG_LOCK, d.confNewPassLbl);
            document.getElementById("bapu-fg-pass2").placeholder = d.confNewPassPh;
            document.getElementById("fg-lbl-code").innerHTML = makeLabelHTML(SVG_SHIELD, d.verifLbl);
            document.getElementById("bapu-fg-code").placeholder = d.verifPh;
            document.getElementById("bapu-fg-send").innerText = d.sendBtn;
            document.getElementById("fg-agree-pre").innerText = d.agreePrefix;
            document.getElementById("fg-priv-link").innerText = d.privacyLink;
            document.getElementById("bapu-fg-reset").innerText = d.resetBtn;
            document.getElementById("bapu-fg-back").innerHTML = '<span>' + d.backLogin + '</span>';
        }
    }

    /* ----- Sync Register / Login Mode ----- */
    function syncAuthMode(force) {
        var auth = document.getElementById("auth-page");
        var reg = document.getElementById("form-register-view");
        var log = document.getElementById("form-login-view");
        var fg = document.getElementById("bapu-forgot-view");
        if (!auth || !reg || !log) return;

        var regVis = window.getComputedStyle(reg).display !== "none";
        var logVis = window.getComputedStyle(log).display !== "none";
        var fgVis = fg && window.getComputedStyle(fg).display !== "none";

        var nextMode = fgVis ? "forgot" : (logVis ? "login" : (regVis ? "register" : currentMode));
        if (!force && nextMode === currentMode && auth.classList.contains("bapu-mode-" + nextMode)) return;

        currentMode = nextMode;
        auth.classList.remove("bapu-mode-register", "bapu-mode-login", "bapu-mode-forgot");
        auth.classList.add("bapu-mode-" + currentMode);
        applyTranslations();
    }

    /* ----- Enhance DOM Structure ----- */
    function initAuthRedesign() {
        var auth = document.getElementById("auth-page");
        if (!auth) return;

        injectStyles();
        ensureModals();

        // 1. Replace empty right spacer in header with Flag + Language Button
        var header = auth.querySelector(".auth-nav-header");
        if (header && !document.getElementById("bapu-lang-trigger")) {
            var kids = header.children;
            var rightSlot = kids[kids.length - 1];
            var langBtn = document.createElement("button");
            langBtn.type = "button";
            langBtn.id = "bapu-lang-trigger";
            langBtn.addEventListener("click", function () {
                updateLangUI();
                document.getElementById("bapu-lang-modal").classList.add("open");
            });
            if (rightSlot && rightSlot.tagName === "DIV" && rightSlot.children.length === 0) {
                header.replaceChild(langBtn, rightSlot);
            } else {
                header.appendChild(langBtn);
            }
        }

        // Back arrow returns from Forgot Password -> Login smoothly
        var backBtn = header ? header.querySelector(".nav-back-arrow") : null;
        if (backBtn && !backBtn._bapuFgBackHooked) {
            backBtn._bapuFgBackHooked = true;
            backBtn.addEventListener("click", function (e) {
                var fg = document.getElementById("bapu-forgot-view");
                if (fg && window.getComputedStyle(fg).display !== "none") {
                    e.stopPropagation();
                    e.preventDefault();
                    showLoginFromForgot();
                }
            }, true);
        }

        // 2. Hook phone number / Email Login tab clicks
        var tabPhone = document.getElementById("tab-phone");
        var tabEmail = document.getElementById("tab-email");
        if (tabPhone && !tabPhone._bapuTabHooked) {
            tabPhone._bapuTabHooked = true;
            tabPhone.addEventListener("click", function (e) {
                if (currentMode === "login") {
                    e.stopPropagation();
                    e.preventDefault();
                    switchLoginMethod("phone");
                }
            }, true);
        }
        if (tabEmail && !tabEmail._bapuTabHooked) {
            tabEmail._bapuTabHooked = true;
            tabEmail.addEventListener("click", function (e) {
                if (currentMode === "login") {
                    e.stopPropagation();
                    e.preventDefault();
                    switchLoginMethod("email");
                }
            }, true);
        }

        // 3. Add chevron icon to +91 boxes
        var combos = auth.querySelectorAll(".input-combo-box > div:first-child");
        for (var c = 0; c < combos.length; c++) {
            if (combos[c].innerHTML.indexOf("<svg") === -1) {
                combos[c].innerHTML = "<span>+91</span>" + SVG_CHEV_DOWN;
            }
        }

        // 4. Upgrade Register View (Privacy Agreement + Outline Login Pill)
        var regView = document.getElementById("form-register-view");
        if (regView) {
            var rBtn = regView.querySelector(".btn-gradient-blue");
            if (rBtn && !document.getElementById("bapu-reg-agree")) {
                var rAgree = document.createElement("div");
                rAgree.id = "bapu-reg-agree";
                rAgree.className = "bapu-check-row checked";
                rAgree.innerHTML = '<span class="bapu-check-circle">' + SVG_CHECK + '</span>'
                    + '<span><span id="reg-agree-pre"></span><span class="bapu-privacy-link" id="reg-priv-link"></span></span>';
                rAgree.addEventListener("click", function (e) {
                    if (e.target.id === "reg-priv-link") return;
                    this.classList.toggle("checked");
                });
                rAgree.querySelector("#reg-priv-link").addEventListener("click", openPrivacyModal);
                regView.insertBefore(rAgree, rBtn);

                rBtn.addEventListener("click", function (e) {
                    var ag = document.getElementById("bapu-reg-agree");
                    if (ag && !ag.classList.contains("checked")) {
                        e.stopPropagation();
                        e.preventDefault();
                        alert(t().agreeWarn);
                    }
                }, true);
            }
            if (rBtn && rBtn.nextElementSibling) {
                lRegCheck(rBtn.nextElementSibling);
            }
        }

        function lRegCheck(el) {
            if (el) el.classList.add("bapu-pill-outline");
        }

        // 5. Upgrade Login View (Phone fields wrapper + Dedicated Email Login view + Remember + Actions)
        var logView = document.getElementById("form-login-view");
        if (logView) {
            var lBtn = logView.querySelector(".btn-gradient-blue");

            // Wrap existing phone fields without changing IDs
            if (lBtn && !document.getElementById("bapu-login-phone-fields")) {
                var phoneBox = document.createElement("div");
                phoneBox.id = "bapu-login-phone-fields";
                while (logView.firstChild && logView.firstChild !== lBtn) {
                    phoneBox.appendChild(logView.firstChild);
                }
                logView.insertBefore(phoneBox, lBtn);
            }

            // Build Email Login fields (Mail + Password + Honest inline notice)
            if (lBtn && !document.getElementById("bapu-login-email-fields")) {
                var emailBox = document.createElement("div");
                emailBox.id = "bapu-login-email-fields";
                emailBox.style.display = "none";
                emailBox.innerHTML = ''
                    + '<div class="bapu-field-label" id="bapu-email-lbl-mail"></div>'
                    + '<div class="custom-input-field">'
                    +   '<input type="email" id="bapu-login-email" autocomplete="email">'
                    + '</div>'
                    + '<div class="bapu-field-label" id="bapu-email-lbl-pass"></div>'
                    + '<div class="custom-input-field">'
                    +   '<input type="password" id="bapu-login-email-pass" autocomplete="current-password">'
                    +   '<span class="eye-toggle-btn" id="bapu-email-eye">' + SVG_EYE_OFF + '</span>'
                    + '</div>'
                    + '<div class="bapu-fg-notice" id="bapu-email-login-notice">'
                    +   '<div id="bapu-email-notice-txt"></div>'
                    +   '<button type="button" id="bapu-email-switch-phone"></button>'
                    + '</div>';
                logView.insertBefore(emailBox, lBtn);

                emailBox.querySelector("#bapu-email-eye").addEventListener("click", function () {
                    var ep = document.getElementById("bapu-login-email-pass");
                    ep.type = (ep.type === "password") ? "text" : "password";
                    setEyeIcon(ep);
                });
                emailBox.querySelector("#bapu-email-switch-phone").addEventListener("click", function () {
                    switchLoginMethod("phone");
                });
            }

            var lPhone = document.getElementById("login-phone");
            var lPass = document.getElementById("login-pass");
            var eMail = document.getElementById("bapu-login-email");
            var ePass = document.getElementById("bapu-login-email-pass");

            if (lPhone) lPhone.setAttribute("autocomplete", "username");
            if (lPass) lPass.setAttribute("autocomplete", "current-password");

            try {
                var savedPh = localStorage.getItem(PHONE_KEY);
                if (savedPh && lPhone && !lPhone.value) lPhone.value = savedPh;
                var savedEm = localStorage.getItem(EMAIL_KEY);
                if (savedEm && eMail && !eMail.value) eMail.value = savedEm;
            } catch (e) {}

            // Input listeners to toggle grey vs Red-Pink Log in button
            [lPhone, lPass, eMail, ePass].forEach(function (inp) {
                if (inp && !inp._bapuInpHooked) {
                    inp._bapuInpHooked = true;
                    inp.addEventListener("input", syncPrimaryBtnState);
                }
            });

            if (lBtn && !document.getElementById("bapu-login-rem")) {
                var lRem = document.createElement("div");
                lRem.id = "bapu-login-rem";
                lRem.className = "bapu-check-row checked";
                lRem.innerHTML = '<span class="bapu-check-circle">' + SVG_CHECK + '</span><span id="login-rem-txt"></span>';
                lRem.addEventListener("click", function () {
                    this.classList.toggle("checked");
                });
                logView.insertBefore(lRem, lBtn);

                lBtn.addEventListener("click", function (e) {
                    var remOn = lRem.classList.contains("checked");
                    if (loginMethod === "email") {
                        e.stopPropagation();
                        e.preventDefault();
                        var emVal = eMail ? (eMail.value || "").trim() : "";
                        var epVal = ePass ? ePass.value : "";
                        var notice = document.getElementById("bapu-email-login-notice");
                        var nTxt = document.getElementById("bapu-email-notice-txt");
                        var swBtn = document.getElementById("bapu-email-switch-phone");

                        if (!isValidEmail(emVal) || !epVal) {
                            nTxt.innerText = t().emailErr;
                            swBtn.style.display = "none";
                            notice.style.display = "block";
                            return;
                        }
                        try {
                            if (remOn) localStorage.setItem(EMAIL_KEY, emVal);
                            else localStorage.removeItem(EMAIL_KEY);
                        } catch (err) {}
                        nTxt.innerText = t().emailNotLinkedNote;
                        swBtn.innerText = t().switchPhoneBtn;
                        swBtn.style.display = "block";
                        notice.style.display = "block";
                        return;
                    }
                    try {
                        if (remOn && lPhone && lPhone.value) {
                            localStorage.setItem(PHONE_KEY, lPhone.value.trim());
                        } else {
                            localStorage.removeItem(PHONE_KEY);
                        }
                    } catch (err2) {}
                }, true);
            }
            if (lBtn && lBtn.nextElementSibling) {
                lBtn.nextElementSibling.classList.add("bapu-pill-outline");
            }
            if (!document.getElementById("bapu-login-actions")) {
                var acts = document.createElement("div");
                acts.id = "bapu-login-actions";
                acts.className = "bapu-login-actions";
                acts.innerHTML = ''
                    + '<div class="bapu-login-act-item" id="bapu-go-forgot">' + SVG_FORGOT_ICON + '<span id="login-forgot-txt"></span></div>'
                    + '<div class="bapu-login-act-item" id="bapu-go-cs">' + SVG_SUPPORT + '<span id="login-cs-txt"></span></div>';
                logView.appendChild(acts);

                acts.querySelector("#bapu-go-forgot").addEventListener("click", openForgotView);
                acts.querySelector("#bapu-go-cs").addEventListener("click", function () {
                    if (typeof window.openSelfServiceCenter === "function") {
                        window.openSelfServiceCenter();
                    }
                });
            }
        }

        // 6. Build Forgot Password View inside .auth-body-container
        var body = auth.querySelector(".auth-body-container");
        if (body) buildForgotView(body);

        // 7. Keep Eye Slash SVG synced when clicked
        if (typeof window.togglePassVisibility === "function" && !window._bapuEyeWrapped) {
            window._bapuEyeWrapped = true;
            var origToggle = window.togglePassVisibility;
            window.togglePassVisibility = function (id) {
                var res = origToggle.apply(this, arguments);
                setEyeIcon(document.getElementById(id));
                return res;
            };
        }

        // 8. Wrap switchAuthTab, switchToLogin & switchToRegister cleanly
        if (typeof window.switchAuthTab === "function" && !window._bapuAuthTabWrapped) {
            window._bapuAuthTabWrapped = true;
            var origAuthTab = window.switchAuthTab;
            window.switchAuthTab = function (tab) {
                if (currentMode === "login" && (tab === "email" || tab === "phone")) {
                    switchLoginMethod(tab);
                    return;
                }
                return origAuthTab.apply(this, arguments);
            };
        }
        if (typeof window.switchToLogin === "function" && !window._bapuLoginWrapped) {
            window._bapuLoginWrapped = true;
            var origLog = window.switchToLogin;
            window.switchToLogin = function () {
                var fg = document.getElementById("bapu-forgot-view");
                if (fg) fg.style.display = "none";
                var r = origLog.apply(this, arguments);
                setTimeout(function () {
                    switchLoginMethod("phone");
                    syncAuthMode(true);
                }, 10);
                return r;
            };
        }
        if (typeof window.switchToRegister === "function" && !window._bapuRegWrapped) {
            window._bapuRegWrapped = true;
            var origReg = window.switchToRegister;
            window.switchToRegister = function () {
                var fg = document.getElementById("bapu-forgot-view");
                if (fg) fg.style.display = "none";
                var r = origReg.apply(this, arguments);
                setTimeout(function () { syncAuthMode(true); }, 10);
                return r;
            };
        }

        if (window.MutationObserver && regView && logView) {
            var obs = new MutationObserver(function () {
                syncAuthMode(false);
            });
            obs.observe(regView, { attributes: true, attributeFilter: ["style"] });
            obs.observe(logView, { attributes: true, attributeFilter: ["style"] });
        }

        updateLangUI();
        syncAuthMode(true);
        setTimeout(syncPrimaryBtnState, 150);
    }

    initAuthRedesign();
})();
