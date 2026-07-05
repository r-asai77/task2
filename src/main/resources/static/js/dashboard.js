(function () {
    var editMode = false;
    var dragSrc = null;
    var grid = document.getElementById('widgets-grid');

    // ============================================================
    // 編集モード ON/OFF
    // ============================================================
    function enterEditMode() {
        editMode = true;
        document.body.classList.add('dashboard-editing');
        document.getElementById('edit-banner').style.display = 'flex';
        document.getElementById('btn-edit-widget').style.display = 'none';
        document.getElementById('add-widget-row').style.display = 'flex';
        snapshot = getState();
    }

    function exitEditMode(save) {
        editMode = false;
        document.body.classList.remove('dashboard-editing');
        document.getElementById('edit-banner').style.display = 'none';
        document.getElementById('btn-edit-widget').style.display = '';
        document.getElementById('add-widget-row').style.display = 'none';
        if (save) saveState();
    }

    document.getElementById('btn-edit-widget').addEventListener('click', enterEditMode);
    document.getElementById('btn-edit-done').addEventListener('click', function () { exitEditMode(true); });
    document.getElementById('btn-edit-cancel').addEventListener('click', function () { restoreState(); exitEditMode(false); });

    // ============================================================
    // ウィジェット 表示/非表示
    // ============================================================
    document.querySelectorAll('.widget-remove-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            btn.closest('.widget').classList.add('widget-hidden');
        });
    });

    document.querySelectorAll('.widget-show-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            btn.closest('.widget').classList.remove('widget-hidden');
        });
    });

    // ============================================================
    // サイズ切替
    // ============================================================
    document.querySelectorAll('.size-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var widget = btn.closest('.widget');
            btn.closest('.size-toggle').querySelectorAll('.size-btn').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            widget.classList.remove('widget-wide', 'widget-full');
            if (btn.dataset.size === 'wide') widget.classList.add('widget-wide');
            if (btn.dataset.size === 'full') widget.classList.add('widget-full');
        });
    });

    // ============================================================
    // ドラッグ&ドロップ
    // ============================================================
    document.querySelectorAll('.widget').forEach(function (w) { w.setAttribute('draggable', 'true'); });

    grid.addEventListener('dragstart', function (e) {
        if (!editMode) return;
        dragSrc = e.target.closest('.widget');
        if (!dragSrc) return;
        setTimeout(function () { dragSrc.classList.add('widget-dragging'); }, 0);
        e.dataTransfer.effectAllowed = 'move';
    });

    grid.addEventListener('dragend', function () {
        if (dragSrc) dragSrc.classList.remove('widget-dragging');
        document.querySelectorAll('.widget-drag-over').forEach(function (el) { el.classList.remove('widget-drag-over'); });
        dragSrc = null;
    });

    grid.addEventListener('dragover', function (e) {
        if (!editMode || !dragSrc) return;
        e.preventDefault();
        var target = e.target.closest('.widget');
        if (target && target !== dragSrc) {
            document.querySelectorAll('.widget-drag-over').forEach(function (el) { el.classList.remove('widget-drag-over'); });
            target.classList.add('widget-drag-over');
        }
    });

    grid.addEventListener('drop', function (e) {
        if (!editMode || !dragSrc) return;
        e.preventDefault();
        var target = e.target.closest('.widget');
        if (target && target !== dragSrc) {
            var nodes = Array.from(grid.querySelectorAll('.widget:not(#add-widget-row)'));
            grid.insertBefore(dragSrc, nodes.indexOf(dragSrc) < nodes.indexOf(target) ? target.nextSibling : target);
        }
        document.querySelectorAll('.widget-drag-over').forEach(function (el) { el.classList.remove('widget-drag-over'); });
    });

    // ============================================================
    // 状態保存・復元
    // ============================================================
    var snapshot = null;

    function getState() {
        return Array.from(grid.querySelectorAll('.widget[data-widget-id]')).map(function (w) {
            return {
                id: w.dataset.widgetId,
                hidden: w.classList.contains('widget-hidden'),
                size: w.classList.contains('widget-full') ? 'full' : w.classList.contains('widget-wide') ? 'wide' : 'small'
            };
        });
    }

    function saveState() {
        localStorage.setItem('dashboardWidgets', JSON.stringify(getState()));
        localStorage.setItem('dashboardQuickActions', JSON.stringify(getActiveQaIds()));
        snapshot = null;
    }

    function restoreState() {
        if (!snapshot) return;
        snapshot.forEach(function (s) {
            var w = grid.querySelector('[data-widget-id="' + s.id + '"]');
            if (!w) return;
            w.classList.toggle('widget-hidden', s.hidden);
            w.classList.remove('widget-wide', 'widget-full');
            if (s.size === 'wide') w.classList.add('widget-wide');
            if (s.size === 'full') w.classList.add('widget-full');
        });
    }

    function applyState() {
        var saved = localStorage.getItem('dashboardWidgets');
        if (saved) {
            try {
                JSON.parse(saved).forEach(function (s) {
                    var w = grid.querySelector('[data-widget-id="' + s.id + '"]');
                    if (!w) return;
                    w.classList.toggle('widget-hidden', s.hidden);
                    w.classList.remove('widget-wide', 'widget-full');
                    if (s.size === 'wide') w.classList.add('widget-wide');
                    if (s.size === 'full') w.classList.add('widget-full');
                    w.querySelectorAll('.size-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.size === s.size); });
                });
            } catch (e) {}
        }
        var savedQa = localStorage.getItem('dashboardQuickActions');
        if (savedQa) {
            try { applyQaState(JSON.parse(savedQa)); } catch (e) {}
        }
    }

    applyState();

    // ============================================================
    // クイックアクション モーダル
    // ============================================================
    var overlay   = document.getElementById('qa-modal-overlay');
    var countEl   = document.getElementById('qa-count');
    var qaList    = document.getElementById('quick-actions-list');
    var addBtn    = document.getElementById('btn-add-quick-action');

    // チームIDをURLから取得（テンプレートのth:hrefで埋め込まれたhrefから抽出）
    var teamId = (qaList.querySelector('[data-qa-id]') || {href: ''}).href;

    function openQaModal() {
        syncModalSelection();
        overlay.style.display = 'flex';
    }

    function closeQaModal() {
        overlay.style.display = 'none';
    }

    addBtn.addEventListener('click', openQaModal);
    document.getElementById('qa-modal-close').addEventListener('click', closeQaModal);
    document.getElementById('qa-modal-cancel').addEventListener('click', closeQaModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeQaModal(); });

    // モーダル内の選択トグル
    document.querySelectorAll('.qa-item').forEach(function (item) {
        item.addEventListener('click', function () {
            item.classList.toggle('selected');
            updateQaCount();
        });
    });

    function updateQaCount() {
        var n = document.querySelectorAll('.qa-item.selected').length;
        countEl.textContent = n;
    }

    // 現在のウィジェット表示に合わせてモーダルの選択状態を同期
    function getActiveQaIds() {
        return Array.from(qaList.querySelectorAll('[data-qa-id]')).map(function (el) { return el.dataset.qaId; });
    }

    function syncModalSelection() {
        var active = getActiveQaIds();
        document.querySelectorAll('.qa-item').forEach(function (item) {
            item.classList.toggle('selected', active.indexOf(item.dataset.qaId) !== -1);
        });
        updateQaCount();
    }

    // 追加ボタン
    document.getElementById('qa-modal-add').addEventListener('click', function () {
        var selected = document.querySelectorAll('.qa-item.selected');

        // 既存のアクションをクリア
        qaList.innerHTML = '';

        selected.forEach(function (item) {
            var a = document.createElement('a');
            a.className = 'quick-action-btn';
            a.dataset.qaId = item.dataset.qaId;
            a.href = item.dataset.qaHref;
            a.textContent = item.dataset.qaLabel;
            qaList.appendChild(a);
        });

        closeQaModal();
    });

    function applyQaState(ids) {
        if (!ids || !ids.length) return;
        qaList.innerHTML = '';
        ids.forEach(function (id) {
            var item = document.querySelector('.qa-item[data-qa-id="' + id + '"]');
            if (!item) return;
            var a = document.createElement('a');
            a.className = 'quick-action-btn';
            a.dataset.qaId = id;
            a.href = item.dataset.qaHref;
            a.textContent = item.dataset.qaLabel;
            qaList.appendChild(a);
        });
    }

}());
