/**
 * pages/predict.js
 * Renders the Predict Disease view and handles form + ML logic.
 */

const PredictPage = (() => {

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>predict</span></div>
        <h2>Disease Prediction</h2>
        <p>Enter patient symptoms and biomarkers to run ML prediction</p>
      </div>

      <div class="card">
        <div class="card-title"><div class="dot"></div>Select Disease Model</div>
        <div class="disease-tabs">
          <button class="tab-btn active" onclick="PredictPage.switchDisease('diabetes',this)">🩸 Diabetes</button>
          <button class="tab-btn" onclick="PredictPage.switchDisease('heart',this)">❤️ Heart Disease</button>
        </div>

        <!-- DIABETES FORM -->
        <div id="diabetes-form">
          <div class="form-grid">
            ${sliderRow('Pregnancies','preg',0,17,1,0)}
            ${sliderRow('Glucose (mg/dL)','gluc',0,200,120,0)}
            ${sliderRow('Blood Pressure (mmHg)','bp',0,122,72,0)}
            ${sliderRow('Skin Thickness (mm)','skin',0,99,25,0)}
            ${sliderRow('Insulin (μU/mL)','ins',0,846,80,0)}
            ${sliderRow('BMI','bmi',0,67,28,1)}
            ${sliderRow('Diabetes Pedigree Fn','dpf',0.05,2.5,0.47,2)}
            ${sliderRow('Age','age',1,100,33,0)}
          </div>
        </div>

        <!-- HEART FORM -->
        <div id="heart-form" style="display:none">
          <div class="form-grid">
            ${sliderRow('Age','h-age',20,100,54,0)}
            <div class="form-group">
              <label>Sex</label>
              <select id="h-sex"><option value="1">Male</option><option value="0">Female</option></select>
            </div>
            <div class="form-group">
              <label>Chest Pain Type</label>
              <select id="h-cp">
                <option value="0">Typical Angina</option>
                <option value="1">Atypical Angina</option>
                <option value="2">Non-Anginal Pain</option>
                <option value="3">Asymptomatic</option>
              </select>
            </div>
            ${sliderRow('Resting BP (mmHg)','h-bp',80,200,130,0)}
            ${sliderRow('Cholesterol (mg/dL)','h-chol',100,600,240,0)}
            ${sliderRow('Max Heart Rate','h-hr',60,210,150,0)}
            <div class="form-group">
              <label>Fasting Blood Sugar &gt; 120?</label>
              <select id="h-fbs"><option value="0">No</option><option value="1">Yes</option></select>
            </div>
            <div class="form-group">
              <label>Exercise Induced Angina</label>
              <select id="h-exang"><option value="0">No</option><option value="1">Yes</option></select>
            </div>
            ${sliderRow('ST Depression','h-st',0,6,1.5,1)}
          </div>
        </div>

        <button class="predict-btn" onclick="PredictPage.runPrediction()" id="pred-btn">
          Run ML Prediction
        </button>

        <!-- RESULT -->
        <div class="result-box" id="result-box">
          <div class="result-header">
            <div>
              <div style="font-family:var(--display);font-size:18px;font-weight:800;color:#fff" id="res-title"></div>
              <div style="font-size:13px;color:var(--muted);margin-top:2px" id="res-sub"></div>
            </div>
            <div class="risk-badge" id="risk-badge"></div>
          </div>
          <div class="algo-results">
            <div class="algo-card">
              <div class="algo-name">Decision Tree</div>
              <div class="algo-conf" id="dt-conf">—</div>
              <div class="algo-verdict" id="dt-verdict">—</div>
            </div>
            <div class="algo-card">
              <div class="algo-name">Random Forest</div>
              <div class="algo-conf" id="rf-conf">—</div>
              <div class="algo-verdict" id="rf-verdict">—</div>
            </div>
            <div class="algo-card">
              <div class="algo-name">SVM</div>
              <div class="algo-conf" id="svm-conf">—</div>
              <div class="algo-verdict" id="svm-verdict">—</div>
            </div>
          </div>
          <div id="risk-bars"></div>
          <div style="margin-top:14px;padding:12px;background:var(--card);border-radius:8px;font-size:13px;color:var(--muted);line-height:1.6" id="res-advice"></div>
        </div>
      </div>`;
  }

  /** Helper: renders a slider form group */
  function sliderRow(label, id, min, max, val, decimals) {
    const step = decimals > 0 ? (decimals === 1 ? '0.1' : '0.01') : '1';
    return `
      <div class="form-group">
        <label>${label}</label>
        <div class="range-group">
          <input type="range" id="sl-${id}" min="${min}" max="${max}" value="${val}" step="${step}"
            oninput="updateRange(this,'rv-${id}')">
          <span class="range-val" id="rv-${id}">${parseFloat(val).toFixed(decimals)}</span>
        </div>
      </div>`;
  }

  function switchDisease(d, el) {
    AppState.currentDisease = d;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('diabetes-form').style.display = d === 'diabetes' ? 'block' : 'none';
    document.getElementById('heart-form').style.display    = d === 'heart'    ? 'block' : 'none';
    document.getElementById('result-box').classList.remove('show');
  }

  function getDiabetesInputs() {
    return {
      pregnancies: +document.getElementById('sl-preg').value,
      glucose:     +document.getElementById('sl-gluc').value,
      bp:          +document.getElementById('sl-bp').value,
      skin:        +document.getElementById('sl-skin').value,
      insulin:     +document.getElementById('sl-ins').value,
      bmi:         +document.getElementById('sl-bmi').value,
      dpf:         +document.getElementById('sl-dpf').value,
      age:         +document.getElementById('sl-age').value,
    };
  }

  function getHeartInputs() {
    return {
      age:     +document.getElementById('sl-h-age').value,
      sex:     +document.getElementById('h-sex').value,
      cp:      +document.getElementById('h-cp').value,
      bp:      +document.getElementById('sl-h-bp').value,
      chol:    +document.getElementById('sl-h-chol').value,
      thalach: +document.getElementById('sl-h-hr').value,
      fbs:     +document.getElementById('h-fbs').value,
      exang:   +document.getElementById('h-exang').value,
      oldpeak: +document.getElementById('sl-h-st').value,
    };
  }

  function setAlgoCard(confId, verdictId, conf, positive) {
    const el = document.getElementById(confId);
    el.textContent = (conf * 100).toFixed(1) + '%';
    el.className   = 'algo-conf ' + (conf > 0.65 ? 'conf-high' : conf > 0.40 ? 'conf-med' : 'conf-low');
    document.getElementById(verdictId).textContent = positive ? '● Positive' : '○ Negative';
  }

  function runPrediction() {
    const btn = document.getElementById('pred-btn');
    btn.innerHTML = '<span class="spinner"></span>Running algorithms...';
    btn.disabled  = true;

    setTimeout(() => {
      const disease = AppState.currentDisease;
      const inputs  = disease === 'diabetes' ? getDiabetesInputs() : getHeartInputs();
      const res     = ML.predict(disease, inputs);

      const votes    = [res.dt.positive, res.rf.positive, res.svm.positive].filter(Boolean).length;
      const majority = votes >= 2;
      const avgConf  = (res.dt.conf + res.rf.conf + res.svm.conf) / 3;
      const risk     = ML.riskLevel(avgConf);
      const name     = disease === 'diabetes' ? 'Diabetes' : 'Heart Disease';

      document.getElementById('res-title').textContent =
        majority ? `${name} Detected` : `${name} Unlikely`;
      document.getElementById('res-sub').textContent =
        `${votes}/3 models positive · Avg confidence ${(avgConf * 100).toFixed(1)}%`;

      const rb = document.getElementById('risk-badge');
      rb.className   = 'risk-badge ' + (risk === 'High' ? 'risk-high' : risk === 'Low' ? 'risk-low' : 'risk-med');
      rb.textContent = risk.toUpperCase() + ' RISK';

      setAlgoCard('dt-conf',  'dt-verdict',  res.dt.conf,  res.dt.positive);
      setAlgoCard('rf-conf',  'rf-verdict',  res.rf.conf,  res.rf.positive);
      setAlgoCard('svm-conf', 'svm-verdict', res.svm.conf, res.svm.positive);

      const factors = disease === 'diabetes'
        ? [['Glucose Level', inputs.glucose/200], ['BMI Score', inputs.bmi/67],
           ['Age Factor', inputs.age/100],        ['Insulin Level', inputs.insulin/846]]
        : [['Cholesterol',   inputs.chol/600],    ['Age Factor', inputs.age/100],
           ['Max HR (inv)', (210-inputs.thalach)/150], ['ST Depression', inputs.oldpeak/6]];

      Charts.buildRiskBars('risk-bars', factors);

      document.getElementById('res-advice').textContent = ML.advice[disease][risk];

      // Save to history
      AppState.predHistory.unshift({
        id: AppState.predHistory.length + 1,
        disease: name, risk, conf: (avgConf*100).toFixed(1)+'%',
        model: 'Random Forest', inputs,
        key: disease === 'diabetes'
          ? `Glucose: ${inputs.glucose}, BMI: ${inputs.bmi}`
          : `Chol: ${inputs.chol}, HR: ${inputs.thalach}`,
        time: new Date().toLocaleTimeString()
      });

      updateDashboardStat();

      // Refresh history table if it's been opened
      if (document.getElementById('history-tbody')) {
        HistoryPage.renderTable(HistoryPage.generateData(), 'history-tbody');
      }
      if (document.getElementById('recent-tbody')) {
        HistoryPage.renderTable(HistoryPage.generateData().slice(0, 5), 'recent-tbody');
      }

      document.getElementById('result-box').classList.add('show');
      btn.innerHTML = 'Run ML Prediction';
      btn.disabled  = false;
    }, 1600);
  }

  function init() {
    document.getElementById('view-predict').innerHTML = render();
  }

  return { init, switchDisease, runPrediction };
})();
