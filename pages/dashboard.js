/**
 * pages/dashboard.js
 * Renders and initialises the Dashboard view.
 */

const DashboardPage = (() => {

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>overview</span></div>
        <h2>Dashboard Overview</h2>
        <p>Real-time statistics and prediction analytics</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card" style="--glow:rgba(59,130,246,0.12)">
          <div class="stat-label">Total Predictions</div>
          <div class="stat-val" id="stat-total">247</div>
          <div class="stat-delta">↑ 12 today</div>
        </div>
        <div class="stat-card" style="--glow:rgba(239,68,68,0.1)">
          <div class="stat-label">High Risk Cases</div>
          <div class="stat-val" id="stat-risk" style="color:#fca5a5">89</div>
          <div class="stat-delta neg">36% of total</div>
        </div>
        <div class="stat-card" style="--glow:rgba(16,185,129,0.1)">
          <div class="stat-label">Model Accuracy</div>
          <div class="stat-val" style="color:#6ee7b7">91.4%</div>
          <div class="stat-delta">Best: Random Forest</div>
        </div>
        <div class="stat-card" style="--glow:rgba(139,92,246,0.1)">
          <div class="stat-label">Diseases Tracked</div>
          <div class="stat-val" style="color:#c4b5fd">2</div>
          <div class="stat-delta">Diabetes · Heart</div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="card">
          <div class="card-title"><div class="dot" style="background:var(--accent)"></div>Weekly Predictions</div>
          <div class="chart-wrap">
            <div class="chart-area" id="weekly-chart"></div>
          </div>
        </div>
        <div class="card">
          <div class="card-title"><div class="dot" style="background:var(--purple)"></div>Disease Distribution</div>
          <div class="donut-wrap" style="padding-top:4px">
            <svg class="donut-svg" width="110" height="110" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--bg3)" stroke-width="6"/>
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#3b82f6" stroke-width="6"
                stroke-dasharray="60 40" stroke-dashoffset="25" stroke-linecap="round"/>
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#ef4444" stroke-width="6"
                stroke-dasharray="40 60" stroke-dashoffset="-35" stroke-linecap="round"/>
              <text x="21" y="25" text-anchor="middle" fill="#fff" font-size="6" font-family="Syne" font-weight="800">247</text>
            </svg>
            <div class="donut-legend">
              <div class="legend-item"><div class="legend-dot" style="background:#3b82f6"></div><span>Diabetes — 148 (60%)</span></div>
              <div class="legend-item"><div class="legend-dot" style="background:#ef4444"></div><span>Heart Disease — 99 (40%)</span></div>
              <div class="legend-item" style="margin-top:12px"><div class="legend-dot" style="background:#10b981"></div><span>Low Risk — 158 (64%)</span></div>
              <div class="legend-item"><div class="legend-dot" style="background:#f59e0b"></div><span>Med Risk — 43 (17%)</span></div>
              <div class="legend-item"><div class="legend-dot" style="background:#ef4444"></div><span>High Risk — 46 (19%)</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--green)"></div>Recent Predictions</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Disease</th><th>Key Indicators</th><th>Risk</th><th>Confidence</th><th>Algorithm</th><th>Time</th></tr></thead>
            <tbody id="recent-tbody"></tbody>
          </table>
        </div>
      </div>`;
  }

  function init() {
    document.getElementById('view-dashboard').innerHTML = render();

    Charts.buildWeeklyChart('weekly-chart',
      [18, 24, 15, 31, 28, 22, 35],
      ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    );

    HistoryPage.renderTable(HistoryPage.generateData().slice(0, 5), 'recent-tbody');
  }

  return { init };
})();
