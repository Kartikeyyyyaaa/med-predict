/**
 * router.js
 * Handles view switching and calls each page's init function
 * the first time that view is activated.
 */

const Router = (() => {
  const initialized = {};

  const pageInits = {
    dashboard: () => DashboardPage.init(),
    predict:   () => PredictPage.init(),
    history:   () => HistoryPage.init(),
    accuracy:  () => AccuracyPage.init(),
    features:  () => FeaturesPage.init(),
    compare:   () => ComparePage.init(),
  };

  function showView(id, navEl) {
    // Deactivate all views and nav items
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    // Activate target
    const view = document.getElementById('view-' + id);
    if (view) view.classList.add('active');
    if (navEl) navEl.classList.add('active');

    // Lazy-init the page once
    if (!initialized[id] && pageInits[id]) {
      pageInits[id]();
      initialized[id] = true;
    }
  }

  return { showView };
})();

// Global shortcut used by inline onclick handlers in index.html
function showView(id, el) {
  Router.showView(id, el);
}
