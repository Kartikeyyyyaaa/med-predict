/**
 * pages/features.js
 * Feature importance bars for Diabetes and Heart Disease models.
 */

const FeaturesPage = (() => {

  const diabetesFeatures = [
    ['Glucose',          88, '#3b82f6'],
    ['BMI',              72, '#06b6d4'],
    ['Age',              61, '#8b5cf6'],
    ['Pedigree Fn',      54, '#a78bfa'],
    ['Insulin',          44, '#60a5fa'],
    ['Blood Pressure',   38, '#93c5fd'],
    ['Pregnancies',      32, '#bfdbfe'],
    ['Skin Thickness',   24, '#dbeafe'],
  ];

  const heartFeatures = [
    ['Chest Pain Type',  84, '#ef4444'],
    ['Thalassemia',      77, '#f87171'],
    ['Max Heart Rate',   71, '#fb923c'],
    ['Vessels Colored',  66, '#f59e0b'],
    ['ST Depression',    59, '#fbbf24'],
    ['Exercise Angina',  51, '#fcd34d'],
    ['Age',              46, '#fde68a'],
    ['Sex',              38, '#fef3c7'],
  ];

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>features</span></div>
        <h2>Feature Importance</h2>
        <p>Which biomarkers matter most for prediction accuracy</p>
      </div>

      <div class="charts-grid">
        <div class="card">
          <div class="card-title"><div class="dot" style="background:#3b82f6"></div>Diabetes — Random Forest</div>
          <div id="feat-diabetes"></div>
        </div>
        <div class="card">
          <div class="card-title"><div class="dot" style="background:#ef4444"></div>Heart Disease — Random Forest</div>
          <div id="feat-heart"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot" style="background:var(--purple)"></div>Feature Correlation Insight</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;font-size:13px;color:var(--muted);line-height:1.7">
          <div>
            <p style="color:var(--text);font-weight:600;margin-bottom:8px">🩸 Diabetes Key Drivers</p>
            <p>• <strong style="color:var(--text)">Glucose</strong> is the single strongest predictor — elevated blood sugar is the defining marker of diabetes.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">BMI</strong> correlates strongly due to insulin resistance in obesity.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">Age</strong> increases risk — Type 2 onset peaks post-45.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">Pedigree Function</strong> captures genetic predisposition from family history.</p>
          </div>
          <div>
            <p style="color:var(--text);font-weight:600;margin-bottom:8px">❤️ Heart Disease Key Drivers</p>
            <p>• <strong style="color:var(--text)">Chest Pain Type</strong> is most predictive — asymptomatic pain is paradoxically high-risk.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">Thalassemia</strong> (blood disorder type) is a strong cardiac stress indicator.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">Max Heart Rate</strong> — lower max HR during exercise signals reduced cardiac capacity.</p>
            <p style="margin-top:6px">• <strong style="color:var(--text)">Vessels Colored</strong> via fluoroscopy shows direct arterial blockage evidence.</p>
          </div>
        </div>
      </div>`;
  }

  function init() {
    document.getElementById('view-features').innerHTML = render();
    Charts.buildFeatureImportance('feat-diabetes', diabetesFeatures);
    Charts.buildFeatureImportance('feat-heart',    heartFeatures);
  }

  return { init };
})();
