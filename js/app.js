/**
 * app.js
 * Global state, shared utilities, and app bootstrap.
 */

// ── GLOBAL STATE ──────────────────────────────────────────────────
const AppState = {
  predHistory: [],         // predictions made this session
  totalBase:   247,        // simulated existing count
  currentDisease: 'diabetes'
};

// ── SHARED UTILITIES ─────────────────────────────────────────────
function updateRange(el, valId) {
  const decimals = el.step && el.step.includes('.') ? 2 : 0;
  document.getElementById(valId).textContent = parseFloat(el.value).toFixed(decimals);
}

function updateDashboardStat() {
  const el = document.getElementById('stat-total');
  if (el) el.textContent = AppState.totalBase + AppState.predHistory.length;
  const riskEl = document.getElementById('stat-risk');
  if (riskEl) {
    const highCount = AppState.predHistory.filter(p => p.risk === 'High').length;
    riskEl.textContent = 89 + highCount;
  }
}

// ── BOOTSTRAP ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Init the default view (dashboard)
  Router.showView('dashboard', document.querySelector('.nav-item.active'));
});
