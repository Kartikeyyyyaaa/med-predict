/**
 * ml.js
 * Simulates Decision Tree, Random Forest, and SVM predictions
 * based on weighted clinical scoring formulas.
 */

const ML = (() => {

  /** Add controlled noise to a score */
  function jitter(score, magnitude = 0.08) {
    return Math.min(Math.max(score + (Math.random() - 0.5) * magnitude, 0.05), 0.98);
  }

  /** Score diabetes risk from 0–1 */
  function scoreDiabetes(inputs) {
    const { glucose, bmi, age, dpf, insulin, pregnancies } = inputs;
    let score =
      (glucose / 200)    * 0.35 +
      (bmi / 67)         * 0.25 +
      (age / 100)        * 0.15 +
      (dpf / 2.5)        * 0.10 +
      (insulin > 200 ? 0.08 : 0) +
      (pregnancies > 5  ? 0.07 : 0);
    return Math.min(Math.max(score, 0.05), 0.98);
  }

  /** Score heart disease risk from 0–1 */
  function scoreHeart(inputs) {
    const { age, cp, chol, thalach, exang, oldpeak, sex } = inputs;
    let score =
      (age / 100)                   * 0.20 +
      (cp / 3)                      * 0.20 +
      (chol / 600)                  * 0.15 +
      ((210 - thalach) / 150)       * 0.20 +
      exang                         * 0.10 +
      (oldpeak / 6)                 * 0.10 +
      (sex === 0 ? 0.05 : 0);
    return Math.min(Math.max(score, 0.05), 0.98);
  }

  /**
   * Run all three algorithms and return results
   * @param {string} disease  'diabetes' | 'heart'
   * @param {object} inputs   biomarker values
   * @returns {{ dt, rf, svm, score }}
   */
  function predict(disease, inputs) {
    const base = disease === 'diabetes'
      ? scoreDiabetes(inputs)
      : scoreHeart(inputs);

    const threshold = 0.42;

    const dt  = { conf: jitter(base, 0.12) };
    const rf  = { conf: jitter(base, 0.05) };
    const svm = { conf: jitter(base, 0.09) };

    dt.positive  = dt.conf  > threshold;
    rf.positive  = rf.conf  > threshold;
    svm.positive = svm.conf > threshold;

    return { dt, rf, svm, score: base };
  }

  /** Classify risk level from average confidence */
  function riskLevel(avgConf) {
    if (avgConf > 0.65) return 'High';
    if (avgConf > 0.40) return 'Medium';
    return 'Low';
  }

  /** Clinical advice per disease + risk */
  const advice = {
    diabetes: {
      High:   '⚠️ High risk of diabetes detected. Recommend immediate HbA1c blood test, fasting glucose test, and consultation with an endocrinologist. Consider lifestyle intervention: caloric deficit diet and 150 min/week aerobic exercise.',
      Medium: '⚡ Moderate risk indicators present. Suggest 3-month follow-up with glucose tolerance test. Adopt preventive measures: reduce refined sugar intake, monitor BMI, and increase physical activity.',
      Low:    '✅ Low diabetes risk based on current biomarkers. Continue healthy lifestyle. Recommend annual screening after age 45. Monitor BMI and maintain regular exercise routine.'
    },
    heart: {
      High:   '⚠️ Elevated cardiac risk detected. Urgent referral to cardiologist recommended. Consider ECG, stress test, and lipid panel. Immediate lifestyle changes: reduce saturated fat, quit smoking, monitor blood pressure daily.',
      Medium: '⚡ Moderate cardiovascular indicators. Schedule cardiology consultation within 1 month. Monitor cholesterol and blood pressure. Mediterranean diet and regular moderate exercise advised.',
      Low:    '✅ Low immediate cardiac risk. Maintain healthy lifestyle. Annual BP and cholesterol check recommended. Stay physically active and maintain healthy weight.'
    }
  };

  return { predict, riskLevel, advice };

})();
