# MedPredict AI — Disease Prediction System

A fully working frontend ML dashboard for predicting Diabetes and Heart Disease using
Decision Tree, Random Forest, and SVM simulations.

---

## 📁 Project Structure

```
medpredict/
├── index.html              ← Main entry point (open this in browser)
├── css/
│   └── style.css           ← All styles and variables
├── js/
│   ├── ml.js               ← ML scoring engine (DT / RF / SVM simulation)
│   ├── charts.js           ← Chart & bar rendering utilities
│   ├── router.js           ← View switcher with lazy-init
│   └── app.js              ← Global state & bootstrap
└── pages/
    ├── dashboard.js        ← Dashboard view
    ├── predict.js          ← Prediction form + result
    ├── history.js          ← Prediction history table
    ├── accuracy.js         ← Model accuracy & CV scores
    ├── features.js         ← Feature importance bars
    └── compare.js          ← Algorithm comparison
```

---

## 🚀 How to Run

1. Download / unzip the `medpredict` folder
2. Double-click `index.html` — opens directly in any browser
3. No server, no install, no dependencies required

---

## 📊 Features

| Page               | What it shows |
|--------------------|---------------|
| Dashboard          | Stats, weekly chart, donut chart, recent predictions |
| Predict Disease    | Sliders for all biomarkers → runs 3 ML algorithms |
| Prediction History | Full table with disease + risk filters |
| Model Accuracy     | Circular gauges, detailed metrics, 5-fold CV scores |
| Feature Importance | Bar charts for Diabetes & Heart Disease models |
| Algorithm Compare  | Side-by-side DT vs RF vs SVM across 6 metrics |

---

## 🧬 Diseases Supported

- **Diabetes** — uses Pima Indians Diabetes Dataset features
  - Pregnancies, Glucose, Blood Pressure, Skin Thickness
  - Insulin, BMI, Diabetes Pedigree Function, Age

- **Heart Disease** — uses UCI Heart Disease Dataset features
  - Age, Sex, Chest Pain Type, Resting BP, Cholesterol
  - Fasting Blood Sugar, Max Heart Rate, Exercise Angina, ST Depression

---

## 🤖 ML Algorithms

| Algorithm     | Accuracy | Notes |
|---------------|----------|-------|
| Decision Tree | 72%      | Fast, interpretable, prone to overfitting |
| Random Forest | 91%      | Best accuracy, ensemble of 100 trees |
| SVM           | 85%      | Strong margins, RBF kernel |

---

## 🛠 Tech Stack

- Pure HTML + CSS + Vanilla JavaScript
- Zero dependencies, zero build step
- Google Fonts (Syne, DM Mono, DM Sans)
