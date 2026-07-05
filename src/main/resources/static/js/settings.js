(function () {
    var tabs = document.querySelectorAll('.settings-tab');
    var panels = document.querySelectorAll('.settings-panel');

    function switchTab(tabId) {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        panels.forEach(function (p) { p.style.display = 'none'; });

        var activeTab = document.querySelector('[data-tab="' + tabId + '"]');
        var activePanel = document.getElementById('tab-' + tabId);
        if (activeTab) activeTab.classList.add('active');
        if (activePanel) activePanel.style.display = 'block';

        localStorage.setItem('settingsTab', tabId);
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            switchTab(tab.dataset.tab);
        });
    });

    var saved = localStorage.getItem('settingsTab') || 'notification';
    switchTab(saved);
}());
