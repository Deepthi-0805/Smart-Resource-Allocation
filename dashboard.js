// ===== Sidebar Toggle (Mobile) =====
var menuToggle = document.getElementById('menuToggle');
var sidebar = document.getElementById('sidebar');
var overlay = document.getElementById('sidebarOverlay');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    });
}

if (overlay) {
    overlay.addEventListener('click', function() {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
}

// ===== Load user data from sessionStorage =====
(function loadUserData() {
    var email = sessionStorage.getItem('userEmail') || 'user@example.com';
    var role = sessionStorage.getItem('userRole') || 'user';
    var nameEl = document.getElementById('userName');
    var avatarEl = document.getElementById('avatarInitials');

    // Extract name from email
    var name = email.split('@')[0];
    name = name.charAt(0).toUpperCase() + name.slice(1);

    if (nameEl) nameEl.textContent = name;
    if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
})();

// ===== Logout Modal =====
(function createLogoutModal() {
    // Build the modal HTML
    var modalHTML = ''
        + '<div class="logout-modal-overlay" id="logoutModalOverlay">'
        + '  <div class="logout-modal">'
        + '    <div class="logout-modal-icon">🚪</div>'
        + '    <h3>Confirm Logout</h3>'
        + '    <p>Are you sure you want to sign out? You will be redirected to the login page.</p>'
        + '    <div class="logout-modal-actions">'
        + '      <button class="logout-cancel-btn" id="logoutCancelBtn">Cancel</button>'
        + '      <button class="logout-confirm-btn" id="logoutConfirmBtn">Yes, Logout</button>'
        + '    </div>'
        + '  </div>'
        + '</div>';
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    var modalOverlay = document.getElementById('logoutModalOverlay');
    var cancelBtn = document.getElementById('logoutCancelBtn');
    var confirmBtn = document.getElementById('logoutConfirmBtn');

    // Open modal
    function openLogoutModal() {
        modalOverlay.classList.add('active');
    }

    // Close modal
    function closeLogoutModal() {
        modalOverlay.classList.remove('active');
    }

    // Confirm logout → clear session → redirect to login
    function performLogout() {
        sessionStorage.clear();
        window.location.href = 'index.html';
    }

    // Attach to logout button in sidebar
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openLogoutModal();
        });
    }

    // Cancel button
    cancelBtn.addEventListener('click', closeLogoutModal);

    // Confirm button
    confirmBtn.addEventListener('click', performLogout);

    // Click outside modal to close
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeLogoutModal();
        }
    });

    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLogoutModal();
    });
})();

// ===== Protect dashboard — redirect if not logged in =====
(function checkAuth() {
    var role = sessionStorage.getItem('userRole');
    if (!role) {
        window.location.href = 'index.html';
    }
})();
