/**
 * pages/accuracy.js
 * Model accuracy circles, detailed metrics, and cross-validation scores.
 */

const AccuracyPage = (() => {

  const cvScores = {
    dt:  [0.694, 0.718, 0.702, 0.691, 0.726],
    rf:  [0.908, 0.915, 0.901, 0.919, 0.913],
    svm: [0.841, 0.857, 0.833, 0.862, 0.848]
  };

  function circleChart(pct, color, label, desc) {
    const dash = pct;
    return `
      <div class="acc-card">
        <div class="acc-circle">
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--bg3)" stroke-width="3.5"/>
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="${color}" stroke-width="3.5"
              stroke-dasharray="${dash} ${100-dash}" stroke-dashoffset="25" stroke-linecap="round"/>
          </svg>
          <div class="acc-num" style="color:${color === '#3b82f6' ? '#fff' : color === '#10b981' ? '#6ee7b7' : '#c4b5fd'}">${pct}%</div>
        </div>
        <div class="acc-algo">${label}</div>
        <div class="acc-desc">${desc}</div>
      </div>`;
  }

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>accuracy</span></div>
        <h2>Model Accuracy</h2>
        <p>Performance metrics for all three ML algorithms</p>
      </div>

      <div class="card acc-grid" style="padding:28px">
        ${circleChart(72, '#3b82f6', 'Decision Tree', 'Fast, interpretable<br>Prone to overfitting')}
        ${circleChart(91, '#10b981', 'Random Forest ★', 'Best performer<br>Ensemble of trees')}
        ${circleChart(85, '#8b5cf6', 'SVM', 'Strong on margins<br>Non-linear kernel')}
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--accent2)"></div>Detailed Metrics — Random Forest (Diabetes Dataset)</div>
        <div class="metrics-grid">
          <div class="metric-item"><div class="metric-name">Accuracy</div><div class="metric-val">91.4%</div></div>
          <div class="metric-item"><div class="metric-name">Precision</div><div class="metric-val">89.7%</div></div>
          <div class="metric-item"><div class="metric-name">Recall</div><div class="metric-val">88.2%</div></div>
          <div class="metric-item"><div class="metric-name">F1 Score</div><div class="metric-val">88.9%</div></div>
          <div class="metric-item"><div class="metric-name">ROC-AUC</div><div class="metric-val">0.942</div></div>
          <div class="metric-item"><div class="metric-name">True Pos</div><div class="metric-val">178</div></div>
          <div class="metric-item"><div class="metric-name">True Neg</div><div class="metric-val">205</div></div>
          <div class="metric-item"><div class="metric-name">Test Size</div><div class="metric-val">20%</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--yellow)"></div>Cross-Validation Scores (5-fold)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px">
          <div><div style="font-size:12px;color:var(--muted);font-family:var(--mono);margin-bottom:12px">Decision Tree</div><div id="cv-dt"></div></div>
          <div><div style="font-size:12px;color:var(--muted);font-family:var(--mono);margin-bottom:12px">Random Forest</div><div id="cv-rf"></div></div>
          <div><div style="font-size:12px;color:var(--muted);font-family:var(--mono);margin-bottom:12px">SVM</div><div id="cv-svm"></div></div>
        </div>
      </div>`;
  }

  function init() {
    document.getElementById('view-accuracy').innerHTML = render();
    Charts.buildCVScores('cv', cvScores);
  }

  return { init };
})();
