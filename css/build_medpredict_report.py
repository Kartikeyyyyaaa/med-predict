#!/usr/bin/env python3
"""Generate MedPredict project report as .docx (requires python-docx in _vendor)."""

import os
import sys

vendor = os.path.join(os.path.dirname(__file__), "_vendor")
if os.path.isdir(vendor):
    sys.path.insert(0, vendor)

from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH


def main():
    # Write next to this script (workspace-safe)
    out = os.path.join(os.path.dirname(__file__), "MedPredict_Project_Report_Som_Malviya.docx")

    doc = Document()

    # Title block
    t = doc.add_paragraph()
    t.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = t.add_run("Machine Learning Lab\n")
    r.bold = True
    r.font.size = Pt(14)
    r2 = t.add_run("MedPredict AI — Disease Prediction System\n\n")
    r2.bold = True
    r2.font.size = Pt(13)
    sub = t.add_run(
        "Prepared by\nSom Malviya (23FE10CSE00004)\n\n"
        "Submitted to\nDr. Bhavani Singh Rathore\n\n"
        "Department of Computer Science and Engineering\n"
        "School of Computer Science and Engineering\n"
        "Manipal University Jaipur\n"
        "Jaipur, Rajasthan"
    )
    sub.font.size = Pt(11)

    doc.add_page_break()

    doc.add_heading("OBJECTIVES", level=1)
    for line in [
        "To develop a browser-based healthcare dashboard (MedPredict AI) for diabetes and heart disease risk assessment using biomarker inputs.",
        "To present outputs from three machine learning paradigms—Decision Tree, Random Forest, and Support Vector Machine—in a unified, comparable interface.",
        "To visualize model-oriented metrics (accuracy, precision, recall, F1, cross-validation), feature importance, and algorithm comparison charts.",
        "To maintain a zero-install, client-side deployment so predictions and analytics run locally in the user’s web browser.",
        "To support early awareness of high-risk profiles through risk bands (Low / Medium / High) and contextual clinical guidance text.",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("GOAL OF THE PROJECT", level=1)
    doc.add_paragraph(
        "The goal of this project is to deliver an accessible disease prediction system that maps standard clinical features "
        "from the Pima Indians Diabetes and UCI Heart Disease problem formulations into interactive sliders and selects, "
        "computes a continuous risk score, and displays algorithm-style confidence values together with dashboard analytics. "
        "The implementation emphasizes interpretability, side-by-side comparison of methods, and a polished user experience "
        "without requiring a backend server or external dependencies."
    )

    doc.add_heading("DATASET DESCRIPTION", level=1)
    doc.add_paragraph("Name / basis:", style="List Bullet")
    doc.add_paragraph(
        "Diabetes: feature schema aligned with the Pima Indians Diabetes Dataset (Pregnancies, Glucose, Blood Pressure, "
        "Skin Thickness, Insulin, BMI, Diabetes Pedigree Function, Age).",
        style="List Bullet",
    )
    doc.add_paragraph(
        "Heart disease: feature schema aligned with the UCI Heart Disease Dataset (Age, Sex, Chest Pain Type, Resting BP, "
        "Cholesterol, Fasting Blood Sugar, Max Heart Rate, Exercise Induced Angina, ST Depression, etc., as exposed in the UI).",
        style="List Bullet",
    )
    doc.add_paragraph(
        "Target concept: binary risk (positive vs negative) from a calibrated score compared to a fixed threshold in the scoring engine.",
        style="List Bullet",
    )
    doc.add_paragraph(
        "Input handling: real-time slider and dropdown values; session-local prediction history; users provide complete inputs per run (no automated imputation in code).",
        style="List Bullet",
    )

    doc.add_heading("TOOLS AND LIBRARIES USED", level=1)
    for line in [
        "HTML5, CSS3, and vanilla JavaScript (no frameworks, no build step).",
        "Google Fonts: Syne, DM Mono, DM Sans.",
        "JavaScript modules: ml.js (scoring and algorithm outputs), charts.js (visualizations), router.js (view switching), app.js (global state).",
        "Page modules: dashboard, predict, history, accuracy, features, compare.",
        "Execution: open index.html in a modern web browser; no Python or npm install required for running the app.",
    ]:
        doc.add_paragraph(line, style="List Number")

    doc.add_heading("ALGORITHMS USED", level=1)
    for line in [
        "Decision Tree — confidence derived from the base score with higher-variance jitter.",
        "Random Forest — confidence derived from the base score with lower jitter (ensemble-like stability).",
        "Support Vector Machine — confidence derived from the base score with medium jitter (margin-style behaviour emulated in the UI).",
    ]:
        doc.add_paragraph(line, style="List Number")
    doc.add_paragraph(
        "The codebase implements a documented clinical scoring layer plus controlled randomness to differentiate the three outputs; "
        "summary metrics shown on accuracy and compare screens are fixed presentation values consistent with the README and UI "
        "(they are not produced by an in-repo Python training pipeline)."
    )

    doc.add_heading("METHODOLOGY / APPROACH", level=1)
    for line in [
        "Data and UI: map each feature to sliders or dropdowns; display live numeric readouts.",
        "Scoring: disease-specific weighted formulas in ml.js produce a base risk in [0.05, 0.98].",
        "Multi-algorithm step: apply algorithm-specific jitter to the base score; classify positive if confidence exceeds threshold 0.42.",
        "Risk bands: map average confidence to Low, Medium, or High; attach templated clinical advice strings per disease and band.",
        "Analytics: render accuracy gauges, detailed Random Forest metric block, 5-fold cross-validation bars, feature-importance charts, and six-metric algorithm comparison.",
        "Persistence: in-memory prediction history and dashboard statistics for the current session.",
    ]:
        doc.add_paragraph(line, style="List Number")

    doc.add_heading("IMPORTANT PARAMETERS", level=1)
    for line in [
        "Classification threshold: 0.42.",
        "Jitter magnitudes (on confidence): Decision Tree ≈ 0.12, Random Forest ≈ 0.05, SVM ≈ 0.09.",
        "Diabetes weights emphasize glucose, BMI, age, pedigree function; insulin and pregnancies contribute under threshold rules.",
        "Heart disease weights emphasize age, chest pain type, cholesterol, (210 − max HR) term, exercise angina, ST depression, sex.",
        "Reference headline accuracies in UI: DT 72%, RF 91%, SVM 85%.",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("RESULTS", level=1)
    doc.add_paragraph(
        "1. Experimental setup and system configuration: The application runs fully client-side in a web browser on a standard "
        "computer. No dedicated GPU is required. Metric displays mirror the embedded configuration in pages/accuracy.js and pages/compare.js."
    )
    doc.add_paragraph(
        "2. Validation method: The interface foregrounds several metrics—accuracy, precision, recall, F1, ROC-AUC—and 5-fold "
        "cross-validation style strips, plus comparative bars for speed and interpretability. These support educational comparison; "
        "binding claims for clinical use would require a separate trained model and validation protocol."
    )
    doc.add_paragraph("3. Performance metrics (dashboard values shipped with the application):")

    table = doc.add_table(rows=4, cols=5)
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    hdr[0].text = "Model"
    hdr[1].text = "Accuracy"
    hdr[2].text = "F1-Score"
    hdr[3].text = "Precision"
    hdr[4].text = "Recall"
    rows_data = [
        ("Decision Tree", "72%", "71%", "70%", "74%"),
        ("Random Forest", "91%", "89%", "90%", "88%"),
        ("SVM", "85%", "82%", "83%", "82%"),
    ]
    for i, row in enumerate(rows_data, start=1):
        for j, val in enumerate(row):
            table.rows[i].cells[j].text = val

    doc.add_paragraph()
    doc.add_paragraph(
        "Detailed block (Random Forest, diabetes-oriented metrics as shown on Model Accuracy page): Accuracy 91.4%, Precision 89.7%, "
        "Recall 88.2%, F1 Score 88.9%, ROC-AUC 0.942; True Positives 178, True Negatives 205; test fraction 20%."
    )
    doc.add_paragraph(
        "5-fold cross-validation score ranges (display): Decision Tree folds ~0.691–0.726; Random Forest ~0.901–0.919; SVM ~0.833–0.862."
    )
    doc.add_paragraph(
        "4. Confusion matrix: Not rendered as a separate heatmap in the current UI; confusion-style insight is conveyed through "
        "True Positive / True Negative counts in the detailed metrics card."
    )
    doc.add_paragraph(
        "5. Output screenshots: Capture the Dashboard, Predict Disease (with result cards for DT/RF/SVM), Model Accuracy, "
        "Feature Importance, and Algorithm Compare pages from a browser for the project appendix."
    )

    doc.add_heading("OBSERVATIONS", level=1)
    for line in [
        "Random Forest is presented as the strongest overall performer on headline accuracy and on the detailed metric card, matching common experience with tree ensembles on tabular clinical data.",
        "Decision Tree remains fastest and most interpretable in the comparison panel but shows lower headline accuracy.",
        "SVM occupies a middle ground on accuracy with trade-offs on training speed and interpretability in the comparative visualization.",
        "Glucose and BMI dominate the diabetes feature-importance narrative; chest pain type and related cardiac features dominate the heart view—consistent with domain expectations.",
        "Because outputs include stochastic jitter, repeated clicks on the same inputs can show small confidence fluctuations—appropriate for demo variance but not for regulatory-grade reproducibility.",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("LIMITATIONS", level=1)
    for line in [
        "The live prediction path uses transparent formulas and jitter rather than a persisted sklearn/PyTorch model file trained in this repository.",
        "No server-side storage or multi-user audit trail; history exists only for the current browser session.",
        "Displayed aggregate metrics are static UI content unless wired to a future backend training pipeline.",
        "Medical disclaimers: the tool is for education and awareness, not a substitute for professional diagnosis.",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("FUTURE SCOPE", level=1)
    for line in [
        "Train and serialize real models (e.g., Random Forest, XGBoost, SVM) in Python; serve predictions via Flask or FastAPI.",
        "Add SMOTE or class-weight tuning if training on imbalanced clinical exports.",
        "Persist user history with authentication and export to CSV/PDF for clinical studies.",
        "Optional deep learning tabular models and calibration plots (reliability diagrams).",
        "Package as Progressive Web App (PWA) or Electron for offline-first clinic demos.",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("CONCLUSION", level=1)
    doc.add_paragraph(
        "MedPredict AI successfully implements a client-side disease prediction dashboard for diabetes and heart disease, "
        "grounding inputs in well-known public dataset feature sets and presenting Decision Tree, Random Forest, and SVM-style "
        "outputs with rich analytics views. Random Forest is highlighted as the leading method in the shipped metrics. "
        "The project demonstrates how machine-learning-informed interfaces can promote awareness of risk factors and method "
        "comparison while remaining easy to deploy. Extending the same UX with a trained backend model would close the gap "
        "between demonstration logic and production-grade clinical validation."
    )

    doc.save(out)
    print("Wrote:", out)


if __name__ == "__main__":
    main()
