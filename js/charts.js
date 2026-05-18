/**
 * charts.js
 * Renders the weekly bar chart, feature importance bars,
 * cross-validation scores, and algorithm comparison bars.
 */

const Charts = (() => {

  /** Weekly prediction bar chart */
  function buildWeeklyChart(containerId, data, days) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const max = Math.max(...data);
    wrap.innerHTML = data.map((v, i) => {
      const h = Math.round((v / max) * 160);
      return `
        <div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center">
          <div class="bar" style="height:${h}px" data-tip="${days[i]}: ${v} predictions"></div>
          <span class="bar-label">${days[i]}</span>
        </div>`;
    }).join('');
  }

  /** Feature importance bar rows */
  function buildFeatureImportance(containerId, features) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = features.map(([name, pct, col]) => `
      <div class="feat-bar">
        <div class="feat-name">${name}</div>
        <div class="feat-track">
          <div class="feat-fill" style="width:${pct}%;background:${col}"></div>
        </div>
        <div class="feat-pct">${pct}%</div>
      </div>`).join('');
  }

  /** Cross-validation fold score bars */
  function buildCVScores(idPrefix, scores) {
    ['dt', 'rf', 'svm'].forEach(algo => {
      const el = document.getElementById(`${idPrefix}-${algo}`);
      if (!el) return;
      el.innerHTML = scores[algo].map((v, i) => `
        <div class="feat-bar" style="margin-bottom:8px">
          <div class="feat-name" style="width:60px">Fold ${i + 1}</div>
          <div class="feat-track">
            <div class="feat-fill" style="width:${v * 100}%;background:var(--accent)"></div>
          </div>
          <div class="feat-pct">${(v * 100).toFixed(1)}%</div>
        </div>`).join('');
    });
  }

  /** Algorithm comparison multi-bar rows */
  function buildCompare(metrics) {
    Object.entries(metrics).forEach(([id, vals]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = vals.map(([v, c]) =>
        `<div class="cbar" style="width:${v * 2}px;background:${c}20;border:1px solid ${c}50;color:${c}">${v}%</div>`
      ).join('');
    });
  }

  /** Risk factor progress bars (used in prediction result) */
  function buildRiskBars(containerId, factors) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = factors.map(([name, val]) => {
      const pct = Math.round(val * 100);
      const col = pct > 65 ? '#ef4444' : pct > 40 ? '#f59e0b' : '#10b981';
      return `
        <div class="progress-bar-wrap">
          <div class="progress-label"><span>${name}</span><span>${pct}%</span></div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${col}"></div>
          </div>
        </div>`;
    }).join('');
  }

  return { buildWeeklyChart, buildFeatureImportance, buildCVScores, buildCompare, buildRiskBars };

})();
