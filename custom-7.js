(function () {
    window.checkAndGrantAdminAccess = function () {
        var btn = document.getElementById('admin-secret-btn');
        if (btn) btn.style.display = 'none';
    };
    window.openAdminPanel = function () {};
    var b = document.getElementById('admin-secret-btn');
    if (b) b.style.display = 'none';
})();
