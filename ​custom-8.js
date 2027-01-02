(function () {
    if (window._bapuCustom8Applied) return;
    window._bapuCustom8Applied = true;

    // 10 Avatars (5 Girls + 5 Boys) - GitHub root mein inhi naamo se rakhein
    var AVATARS = [
        "4701802827909158857.jpg",
        "a217f699-b50a-5c05-94e8-bf5f42d544d4.jpg",
        "6121624874812188579.jpg",
        "asset_file_e3dcce_0.jpg",
        "4259cf-1-final.jpg",
        "c074a692.jpg",
        "122bda5c61f1.jpg",
        "12d75541.jpg",
        "0c5ad1c75458.jpg",
        "1e506f-2-revised.jpg"
    ];

    var styleId = "bapu-custom8-account-rp";
    if (!document.getElementById(styleId)) {
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            /* Account Page Background - Deep Red-Pink */
            #account-page-view {
                background: radial-gradient(circle at top, #40071d 0%, #16030b 68%) !important;
                color: #fff2f7 !important;
                padding-bottom: 92px !important;
            }

            /* Top Profile Board (Original Layout in Red-Pink Mix) */
            #account-page-view .acc-profile-top-card {
                background: linear-gradient(135deg, #6e0728 0%, #d91b4c 55%, #ff5c94 100%) !important;
                border: 1.5px solid #ffc2d6 !important;
                border-radius: 16px !important;
                box-shadow: 0 8px 22px rgba(255, 42, 109, 0.38) !important;
                padding: 16px 14px !important;
            }

            /* Circular Fixed Avatar */
            #account-page-view .acc-avatar,
            #account-page-view .acc-profile-top-card img {
                width: 64px !important;
                height: 64px !important;
                min-width: 64px !important;
                min-height: 64px !important;
                border-radius: 50% !important;
                object-fit: cover !important;
                border: 2.5px solid #ffe0ea !important;
                box-shadow: 0 0 12px rgba(255, 77, 141, 0.72) !important;
                background: #250614 !important;
                display: block !important;
            }

            /* UID Pill & VIP Badge */
            #account-page-view .acc-uid-tag {
                background: rgba(26, 3, 12, 0.62) !important;
                border: 1px solid rgba(255, 194, 214, 0.85) !important;
                color: #fff0f6 !important;
                border-radius: 999px !important;
                padding: 3px 10px !important;
                font-weight: 800 !important;
            }
            #account-page-view .acc-vip-badge,
            #account-page-view .vip-pill {
                background: linear-gradient(90deg, #ff1e56 0%, #ff75a0 100%) !important;
                color: #ffffff !important;
                border: 1px solid #ffd6e4 !important;
                border-radius: 999px !important;
            }

            /* Main Boxes: Total Balance, Menu List, Service Center */
            #account-page-view .acc-bal-card,
            #account-page-view .acc-menu-list,
            #account-page-view .acc-service-center-box {
                background: linear-gradient(155deg, #2d0616 0%, #15030b 100%) !important;
                border: 1px solid rgba(255, 118, 168, 0.45) !important;
                border-radius: 14px !important;
                box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42) !important;
            }

            /* 4 Quick Boxes (ARWallet/Wallet, Deposit, Withdraw, VIP) & 2x2 History Boxes */
            #account-page-view .acc-actions-grid > div,
            #account-page-view .acc-2x2-grid > div {
                background: linear-gradient(145deg, #470a23 0%, #1e040f 100%) !important;
                border: 1px solid rgba(255, 145, 186, 0.5) !important;
                border-radius: 12px !important;
                color: #fff2f7 !important;
                box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3) !important;
            }

            /* List Rows (Notification, Gifts, Game statistics, Language) */
            #account-page-view .acc-menu-item {
                border-bottom: 1px solid rgba(255, 130, 176, 0.16) !important;
                color: #fff2f7 !important;
            }
            #account-page-view .acc-menu-item:last-child {
                border-bottom: none !important;
            }

            /* Original Icons Glow */
            #account-page-view .acc-actions-grid img,
            #account-page-view .acc-2x2-grid img,
            #account-page-view .acc-menu-item img,
            #account-page-view .acc-service-center-box img {
                filter: drop-shadow(0 2px 6px rgba(255, 64, 129, 0.38)) !important;
            }

            /* Log out Button */
            #account-page-view .logout-btn,
            #account-page-view .acc-logout-btn {
                background: linear-gradient(90deg, #6e0728 0%, #d91b4c 55%, #ff5c94 100%) !important;
                border: 1.5px solid #ffc2d6 !important;
                color: #ffffff !important;
                border-radius: 999px !important;
                font-weight: 900 !important;
                box-shadow: 0 4px 16px rgba(255, 42, 109, 0.35) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Assign 1 permanent avatar from the 10 per user UID
    function getFixedAvatar() {
        try {
            var uidEl = document.querySelector("#account-page-view .acc-uid-tag, .acc-uid-tag");
            var uidNum = uidEl ? (uidEl.textContent || "").replace(/[^0-9]/g, "") : "";
            var key = "bapu_fixed_avatar_" + (uidNum || "default");
            var saved = localStorage.getItem(key);
            if (saved && AVATARS.indexOf(saved) !== -1) return saved;

            var pick = AVATARS[Math.floor(Math.random() * AVATARS.length)];
            localStorage.setItem(key, pick);
            return pick;
        } catch (e) {
            return AVATARS[0];
        }
    }

    function applyAccountAvatar() {
        var acc = document.getElementById("account-page-view");
        if (!acc) return;

        var avatarSrc = getFixedAvatar();
        var targets = acc.querySelectorAll(".acc-avatar, .acc-profile-top-card img");
        targets.forEach(function (el) {
            if (el.tagName.toLowerCase() === "img") {
                if (el.getAttribute("src") !== avatarSrc) el.setAttribute("src", avatarSrc);
            } else {
                var img = el.querySelector("img");
                if (!img) {
                    img = document.createElement("img");
                    el.innerHTML = "";
                    el.appendChild(img);
                }
                if (img.getAttribute("src") !== avatarSrc) img.setAttribute("src", avatarSrc);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyAccountAvatar);
    } else {
        applyAccountAvatar();
    }

    if (window.MutationObserver) {
        var obs = new MutationObserver(applyAccountAvatar);
        obs.observe(document.body, { childList: true, subtree: true });
    }
})();
