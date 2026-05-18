/**
 * pages/history.js
 * Prediction history table with disease + risk filters.
 */

const HistoryPage = (() => {

  let filter = { disease: 'all', risk: 'all' };

  const baseRecords = [
    { id:1,  disease:'Diabetes',     risk:'High',   conf:'87.3%', model:'Random Forest',  key:'Glucose: 189, BMI: 34.1', time:'09:14 AM' },
    { id:2,  disease:'Heart Disease',risk:'Low',    conf:'92.1%', model:'SVM',             key:'Chol: 198, HR: 172',      time:'09:31 AM' },
    { id:3,  disease:'Diabetes',     risk:'Medium', conf:'61.4%', model:'Random Forest',  key:'Glucose: 142, BMI: 29.3', time:'10:02 AM' },
    { id:4,  disease:'Heart Disease',risk:'High',   conf:'78.9%', model:'Random Forest',  key:'Chol: 310, HR: 138',      time:'10:45 AM' },
    { id:5,  disease:'Diabetes',     risk:'Low',    conf:'95.2%', model:'Decision Tree',  key:'Glucose: 98, BMI: 22.1',  time:'11:13 AM' },
    { id:6,  disease:'Heart Disease',risk:'Medium', conf:'69.0%', model:'SVM',             key:'Chol: 245, HR: 155',      time:'11:50 AM' },
    { id:7,  disease:'Diabetes',     risk:'High',   conf:'83.7%', model:'Random Forest',  key:'Glucose: 175, BMI: 31.8', time:'12:22 PM' },
    { id:8,  disease:'Diabetes',     risk:'Low',    conf:'91.0%', model:'Random Forest',  key:'Glucose: 104, BMI: 24.5', time:'01:05 PM' },
    { id:9,  disease:'Heart Disease',risk:'High',   conf:'76.4%', model:'SVM',             key:'Chol: 290, HR: 130',      time:'01:40 PM' },
    { id:10, disease:'Diabetes',     risk:'Medium', conf:'58.2%', model:'Decision Tree',  key:'Glucose: 138, BMI: 27.9', time:'02:15 PM' },
  ];

  function generateData() {
    const session = AppState.predHistory.map((p, i) => ({
      id: 1000 + i,
      disease: p.disease,
      risk:    p.risk,
      conf:    p.conf,
      model:   p.model,
      key:     p.key,
      time:    p.time
    }));
    return [...session, ...baseRecords];
  }

  function renderTable(data, tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const filtered = data.filter(r =>
      (filter.disease === 'all' || r.disease.toLowerCase().includes(filter.disease)) &&
      (filter.risk    === 'all' || r.risk === filter.risk)
    );
    tbody.innerHTML = filtered.map(r => {
      const bc = r.risk === 'High' ? 'badge-red' : r.risk === 'Low' ? 'badge-green' : 'badge-yellow';
      return `<tr>
        <td style="font-family:var(--mono);font-size:11px;color:var(--muted)">#${r.id}</td>
        <td>${r.disease}</td>
        <td style="color:var(--muted);font-size:12px">${r.key}</td>
        <td><span class="badge ${bc}">${r.risk}</span></td>
        <td style="font-family:var(--mono)">${r.conf}</td>
        <td style="color:var(--muted);font-size:12px">${r.model}</td>
        <td style="color:var(--muted);font-family:var(--mono);font-size:11px">${r.time}</td>
      </tr>`;
    }).join('');
  }

  function filterDisease(val) { filter.disease = val; renderTable(generateData(), 'history-tbody'); }
  function filterRisk(val)    { filter.risk    = val; renderTable(generateData(), 'history-tbody'); }

  function render() {
    return `
      <div class="page-header">
        <div class="breadcrumb">medpredict // <span>history</span></div>
        <h2>Prediction History</h2>
        <p>All past patient predictions with full details</p>
      </div>
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div class="card-title" style="margin-bottom:0"><div class="dot"></div>All Records</div>
          <div style="display:flex;gap:10px">
            <select class="filter-select" onchange="HistoryPage.filterDisease(this.value)">
              <option value="all">All Diseases</option>
              <option value="diabetes">Diabetes</option>
              <option value="heart">Heart</option>
            </select>
            <select class="filter-select" onchange="HistoryPage.filterRisk(this.value)">
              <option value="all">All Risks</option>
              <option value="High">High Risk</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low Risk</option>
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Disease</th><th>Key Indicators</th><th>Risk Level</th><th>Confidence</th><th>Best Model</th><th>Timestamp</th></tr></thead>
            <tbody id="history-tbody"></tbody>
          </table>
        </div>
      </div>`;
  }

  function init() {
    document.getElementById('view-history').innerHTML = render();
    renderTable(generateData(), 'history-tbody');
  }

  return { init, render, generateData, renderTable, filterDisease, filterRisk };
})();
