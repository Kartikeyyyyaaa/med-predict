/**
 * pages/compare.js
 * Algorithm comparison bars and usage guidance.
 */

const ComparePage = (() => {

  const metrics = {
    'cmp-acc':  [[72,'#3b82f6'], [91,'#10b981'], [85,'#8b5cf6']],
    'cmp-prec': [[70,'#3b82f6'], [90,'#10b981'], [83,'#8b5cf6']],
    'cmp-rec':  [[74,'#3b82f6'], [88,'#10b981'], [82,'#8b5cf6']],
    'cmp-f1':   [[71,'#3b82f6'], [89,'#10b981'], [82,'#8b5cf6']],
    'cmp-spd':  [[95,'#3b82f6'], [60,'#10b981'], [45,'#8b5cf6']],
    'cmp-int':  [[88,'#3b82f6'], [55,'#10b981'], [40,'#8b5cf6']],
  };

  function compareRow(label, id) {
    return `<div class="compare-row">
      <div class="compare-algo">${label}</div>
      <div class="compare-bars" id="${id}"></div>
    </div>`;
  }

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>compare</span></div>
        <h2>Algorithm Comparison</h2>
        <p>Head-to-head performance across all metrics</p>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--accent2)"></div>Accuracy vs Speed vs Interpretability</div>
        <div style="margin-bottom:24px">
          ${compareRow('Accuracy',       'cmp-acc')}
          ${compareRow('Precision',      'cmp-prec')}
          ${compareRow('Recall',         'cmp-rec')}
          ${compareRow('F1 Score',       'cmp-f1')}
          ${compareRow('Training Speed', 'cmp-spd')}
          ${compareRow('Interpretability','cmp-int')}
        </div>
        <div style="display:flex;gap:16px;font-size:12px">
          <div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;border-radius:3px;background:#3b82f6"></div>Decision Tree</div>
          <div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;border-radius:3px;background:#10b981"></div>Random Forest</div>
          <div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;border-radius:3px;background:#8b5cf6"></div>SVM</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--yellow)"></div>When to Use Each Algorithm</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
          <div style="background:rgba(59,130,246,0.08);border:1px solid rgba(59,130,246,.2);border-radius:10px;padding:16px">
            <div style="font-family:var(--display);font-size:14px;font-weight:700;color:#93c5fd;margin-bottom:8px">Decision Tree</div>
            <div style="font-size:12px;color:var(--muted);line-height:1.6">
              ✓ Need explainability<br>✓ Small dataset<br>✓ Quick prototyping<br>✗ Prone to overfitting<br>✗ Lower accuracy
            </div>
          </div>
          <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,.2);border-radius:10px;padding:16px">
            <div style="font-family:var(--display);font-size:14px;font-weight:700;color:#6ee7b7;margin-bottom:8px">Random Forest ★</div>
            <div style="font-size:12px;color:var(--muted);line-height:1.6">
              ✓ Best overall accuracy<br>✓ Handles missing data<br>✓ Feature importance<br>✗ Slower than single tree<br>✗ Black-box ensemble
            </div>
          </div>
          <div style="background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,.2);border-radius:10px;padding:16px">
            <div style="font-family:var(--display);font-size:14px;font-weight:700;color:#c4b5fd;margin-bottom:8px">SVM</div>
            <div style="font-size:12px;color:var(--muted);line-height:1.6">
              ✓ High-dim data<br>✓ Clear margin cases<br>✓ Robust to outliers<br>✗ Slow on large data<br>✗ Kernel tuning needed
            </div>
          </div>
        </div>
      </div>`;
  }

  function init() {
    document.getElementById('view-compare').innerHTML = render();
    Charts.buildCompare(metrics);
  }

  return { init };
})();
