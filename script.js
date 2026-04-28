// ===== DOM Elements =====
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const roleSelect = document.getElementById('roleSelect');
const togglePassword = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const toastContainer = document.getElementById('toastContainer');
const particlesContainer = document.getElementById('particles');

// ===== Floating Particles =====
function createParticles() {
    const colors = [
        'rgba(26,115,232,0.25)',
        'rgba(52,168,83,0.25)',
        'rgba(255,255,255,0.2)',
        'rgba(74,154,245,0.2)',
        'rgba(94,201,122,0.2)'
    ];
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 12 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// ===== Toast Notification =====
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };
    toast.innerHTML = '<span style="font-size:1.1rem">' + (icons[type] || '') + '</span> ' + message;
    toastContainer.appendChild(toast);
    setTimeout(function() {
        toast.classList.add('removing');
        setTimeout(function() { toast.remove(); }, 300);
    }, 3500);
}

// ===== Toggle Password Visibility =====
togglePassword.addEventListener('click', function() {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    const icon = togglePassword.querySelector('.eye-icon');
    icon.style.opacity = isPassword ? '0.5' : '1';
});

// ===== Validation Helpers =====
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, errorEl, message) {
    input.classList.add('error');
    errorEl.textContent = message;
    errorEl.classList.add('visible');
}

function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
}

// Real-time validation
emailInput.addEventListener('input', function() {
    const errorEl = document.getElementById('emailError');
    if (emailInput.value && !validateEmail(emailInput.value)) {
        showError(emailInput, errorEl, 'Please enter a valid email address');
    } else {
        clearError(emailInput, errorEl);
    }
});

passwordInput.addEventListener('input', function() {
    const errorEl = document.getElementById('passwordError');
    if (passwordInput.value && passwordInput.value.length < 6) {
        showError(passwordInput, errorEl, 'Password must be at least 6 characters');
    } else {
        clearError(passwordInput, errorEl);
    }
});

// ===== Form Submit =====
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    var emailErr = document.getElementById('emailError');
    var passErr = document.getElementById('passwordError');

    // Validate role
    if (!roleSelect.value) {
        showToast('Please select a role', 'error');
        roleSelect.focus();
        valid = false;
    }

    // Validate email
    if (!emailInput.value.trim()) {
        showError(emailInput, emailErr, 'Email is required');
        valid = false;
    } else if (!validateEmail(emailInput.value)) {
        showError(emailInput, emailErr, 'Please enter a valid email address');
        valid = false;
    } else {
        clearError(emailInput, emailErr);
    }

    // Validate password
    if (!passwordInput.value) {
        showError(passwordInput, passErr, 'Password is required');
        valid = false;
    } else if (passwordInput.value.length < 6) {
        showError(passwordInput, passErr, 'Password must be at least 6 characters');
        valid = false;
    } else {
        clearError(passwordInput, passErr);
    }

    if (!valid) return;

    // Admin credential check
    if (roleSelect.value === 'admin') {
        if (emailInput.value.trim() !== 'admin@gmail.com' || passwordInput.value !== 'password123') {
            showToast('Invalid admin credentials. Please try again.', 'error');
            return;
        }
    }

    // Simulate login
    var btnText = loginBtn.querySelector('.btn-text');
    var btnLoader = loginBtn.querySelector('.btn-loader');
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    loginBtn.disabled = true;

    // Store user data in session
    sessionStorage.setItem('userRole', roleSelect.value);
    sessionStorage.setItem('userEmail', emailInput.value);

    setTimeout(function() {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        loginBtn.disabled = false;
        showToast('Welcome! Redirecting to dashboard…', 'success');

        // Redirect based on role after a brief delay
        setTimeout(function() {
            var dashboardMap = {
                'user': 'user-dashboard.html',
                'admin': 'admin-dashboard.html',
                'volunteer': 'volunteer-dashboard.html'
            };
            window.location.href = dashboardMap[roleSelect.value] || 'user-dashboard.html';
        }, 800);
    }, 2000);
});

// ===== Register Button =====
registerBtn.addEventListener('click', function() {
    showToast('Redirecting to registration page…', 'info');
});

// ===== Forgot Password =====
forgotPasswordLink.addEventListener('click', function(e) {
    e.preventDefault();
    showToast('Password reset link has been sent to your email', 'info');
});

// ===== Input Focus Animation =====
document.querySelectorAll('input, select').forEach(function(el) {
    el.addEventListener('focus', function() {
        el.closest('.form-group').style.transform = 'scale(1.01)';
        el.closest('.form-group').style.transition = 'transform 0.2s ease';
    });
    el.addEventListener('blur', function() {
        el.closest('.form-group').style.transform = 'scale(1)';
    });
});
