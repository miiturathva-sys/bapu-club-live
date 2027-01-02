(function () {
    if (window._bapuAvatarApplied) return;
    window._bapuAvatarApplied = true;

    // 10 avatars (5 girls + 5 boys)
    var AVATARS = [
        "4701802827909158857.jpg", // Girl 1
        "a217f699-b50a-5c05-94e8-bf5f42d544d4.jpg", // Girl 2
        "6121624874812188579.jpg", // Girl 3
        "asset_file_e3dcce_0.jpg", // Girl 4
        "4259cf-1-final.jpg", // Girl 5
        "c074a692.jpg", // Boy 1
        "122bda5c61f1.jpg", // Boy 2
        "12d75541.jpg", // Boy 3
        "0c5ad1c75458.jpg", // Boy 4
        "1e506f-2-revised.jpg"  // Boy 5
    ];

    // CSS for circular avatar styling with glowing red-pink border
    var styleId = "bapu-avatar-glowing-style";
    if (!document.getElementById(styleId)) {
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            .acc-avatar, 
            .acc-profile-top-card .acc-avatar,
            #account-page-view .acc-avatar,
            .profile-avatar-wrapper,
            .avatar-container {
                position: relative !important;
                display: inline-block !important;
                width: 66px !important;
                height: 66px !important;
                min-width: 66px !important;
                min-height: 66px !important;
                border-radius: 50% !important;
                border: 2.5px solid #ff4d8d !important;
                box-shadow: 0 0 12px rgba(255, 42, 109, 0.75), inset 0 2px 5px rgba(255, 255, 255, 0.4) !important;
                overflow: hidden !important;
                background: #250614 !important;
                box-sizing: border-box !important;
            }
            .acc-avatar img,
            #account-page-view .acc-avatar img,
            #account-page-view .acc-profile-top-card img,
            .profile-avatar-wrapper img {
                width: 100% !important;
                height: 100% !important;
                object-fit: cover !important;
                border-radius: 50% !important;
                display: block !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Get or assign permanent avatar for the user
    function getUserAvatar() {
        try {
            // Get current user UID to bind avatar permanently
            var uidEl = document.querySelector(".acc-uid-tag, #account-page-view .acc-uid-tag, [class*='uid']");
            var uidText = uidEl ? (uidEl.textContent || "").replace(/[^0-9]/g, "") : "guest";

            var storageKey = "bapu_user_avatar_" + uidText;
            var saved = localStorage.getItem(storageKey);
            if (saved && AVATARS.indexOf(saved) !== -1) {
                return saved;
            }

            // If new user, assign random avatar from the 10
            var chosen = AVATARS[Math.floor(Math.random() * AVATARS.length)];
            localStorage.setItem(storageKey, chosen);
            // Also store as general default
            localStorage.setItem("bapu_current_avatar", chosen);
            return chosen;
        } catch (e) {
            return localStorage.getItem("bapu_current_avatar") || AVATARS[0];
        }
    }

    function applyAvatarToUI() {
        var avatarUrl = getUserAvatar();
        var accountPage = document.getElementById("account-page-view");
        if (!accountPage) return;

        // Target profile picture container
        var avatarContainers = accountPage.querySelectorAll(".acc-avatar, .profile-avatar-wrapper, .acc-profile-top-card img");
        avatarContainers.forEach(function (el) {
            if (el.tagName.toLowerCase() === "img") {
                if (el.getAttribute("src") !== avatarUrl) {
                    el.setAttribute("src", avatarUrl);
                }
                el.classList.add("acc-avatar");
            } else {
                var img = el.querySelector("img");
                if (!img) {
                    img = document.createElement("img");
                    el.appendChild(img);
                }
                if (img.getAttribute("src") !== avatarUrl) {
                    img.setAttribute("src", avatarUrl);
                }
            }
        });
    }

    // Run immediately and observe page navigation
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyAvatarToUI);
    } else {
        applyAvatarToUI();
    }

    if (window.MutationObserver) {
        var obs = new MutationObserver(applyAvatarToUI);
        obs.observe(document.body, { childList: true, subtree: true });
    }
})();
