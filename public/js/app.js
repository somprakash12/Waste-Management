// ============================================================
//  public/js/app.js  –  Global utilities used on every page
// ============================================================

// ──────────────────────────────────────────────────────────
// AUTH HELPERS
// ──────────────────────────────────────────────────────────

/** Get the logged-in user object from localStorage (or null). */
function getUser() {
  try {
    return JSON.parse(localStorage.getItem('wm_user'));
  } catch {
    return null;
  }
}

/** Redirect to login if not logged in. Call on protected pages. */
function requireAuth() {
  if (!localStorage.getItem('wm_token')) {
    showToast('🔒 Please login to continue', 'error');
    setTimeout(() => { window.location.href = 'login.html'; }, 800);
    return false;
  }
  // Check JWT expiry (7 days = 604800000 ms)
  const loginTime = parseInt(localStorage.getItem('wm_login_time') || '0', 10);
  if (loginTime && (Date.now() - loginTime) > 604800000) {
    _forceLogout('⚠️ Session expired. Please login again.');
    return false;
  }
  return true;
}

/** Redirect to login if not an admin. Call on admin pages. */
function requireAdmin() {
  const user = getUser();
  if (!localStorage.getItem('wm_token') || !user || user.role !== 'admin') {
    showToast('🚫 Admin access required!', 'error');
    setTimeout(() => { window.location.href = 'login.html'; }, 1000);
    return false;
  }
  return true;
}

/** Force logout with a message (for expiry / auth errors). */
function _forceLogout(msg) {
  localStorage.removeItem('wm_token');
  localStorage.removeItem('wm_user');
  localStorage.removeItem('wm_login_time');
  showToast(msg, 'error');
  setTimeout(() => { window.location.href = 'login.html'; }, 1200);
}

/** Clear localStorage and redirect to login. */
function logout() {
  localStorage.removeItem('wm_token');
  localStorage.removeItem('wm_user');
  localStorage.removeItem('wm_login_time');
  showToast('👋 Logged out successfully!', 'success', 2000);
  setTimeout(() => { window.location.href = 'login.html'; }, 700);
}

// ──────────────────────────────────────────────────────────
// SESSION EXPIRY WATCHER
// Checks every 60s if the token has expired and auto-logs-out
// ──────────────────────────────────────────────────────────
(function startSessionWatcher() {
  setInterval(() => {
    const token = localStorage.getItem('wm_token');
    if (!token) return;
    const loginTime = parseInt(localStorage.getItem('wm_login_time') || '0', 10);
    if (loginTime && (Date.now() - loginTime) > 604800000) {
      _forceLogout('⚠️ Your session has expired. Please login again.');
    }
  }, 60000); // check every 60 seconds
})();

// ──────────────────────────────────────────────────────────
// NAVBAR STATE
// ──────────────────────────────────────────────────────────

/**
 * Update navbar links based on login state and user role.
 * Shows/hides Login, Logout, Dashboard, Admin Panel links.
 */
function updateNavbar() {
  const token = localStorage.getItem('wm_token');
  const user  = getUser();

  const loginLink   = document.getElementById('nav-login');
  const logoutBtn   = document.getElementById('nav-logout');
  const adminLink   = document.getElementById('nav-admin');
  const dashLink    = document.getElementById('nav-dashboard');

  if (token && user) {
    if (loginLink)  loginLink.classList.add('hidden');
    if (logoutBtn)  logoutBtn.classList.remove('hidden');
    if (dashLink)   dashLink.classList.remove('hidden');
    if (adminLink && user.role === 'admin') adminLink.classList.remove('hidden');
    // Personalise logout button with username
    if (logoutBtn) logoutBtn.title = `Logged in as ${user.name}`;
  } else {
    if (loginLink)  loginLink.classList.remove('hidden');
    if (logoutBtn)  logoutBtn.classList.add('hidden');
    if (dashLink)   dashLink && dashLink.classList.add('hidden');
  }
}

// ──────────────────────────────────────────────────────────
// HAMBURGER MENU (mobile)
// ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Update navbar on every page load
  updateNavbar();
});

// ──────────────────────────────────────────────────────────
// TOAST NOTIFICATIONS
// ──────────────────────────────────────────────────────────

/**
 * Show a toast notification.
 * @param {string} message - The message to display.
 * @param {'success'|'error'|'info'} type - Toast type.
 * @param {number} duration - How long to show in ms (default 3500).
 */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> ${message}`;

  container.appendChild(toast);

  // Auto-remove after duration
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ──────────────────────────────────────────────────────────
// DATE FORMATTER
// ──────────────────────────────────────────────────────────

/**
 * Format a date string nicely.
 * @param {string} dateStr - ISO date string.
 * @returns {string} Formatted date.
 */
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// ──────────────────────────────────────────────────────────
// API ERROR HANDLER
// Intercept 401 Unauthorized globally to auto-logout
// ──────────────────────────────────────────────────────────
const _origHandleResponse = api._handleResponse.bind(api);
api._handleResponse = async function(res) {
  if (res.status === 401) {
    _forceLogout('🔒 Session invalid. Please login again.');
    throw new Error('Unauthorized');
  }
  return _origHandleResponse(res);
};
