export default {
  id: "supervised-learning",
  date: "2026-12-12",
  related: "ai-fundamentals",
  chapters: ["start", "train", "lookup"],  // later parts go before "lookup": "features", "classify", "overfit"
  resources: [
    { name: "Supervised Machine Learning: Regression and Classification – Coursera", url: "https://www.coursera.org/learn/machine-learning",
      about: "Andrew Ng’s course this collection follows, the first of the Machine Learning Specialization" },
    { name: "Machine Learning Crash Course – Google for Developers", url: "https://developers.google.com/machine-learning/crash-course",
      about: "Google’s free course: linear and logistic regression, gradient descent and overfitting, with interactive exercises" },
    { name: "Supervised learning – scikit-learn", url: "https://scikit-learn.org/stable/supervised_learning.html",
      about: "The user guide of the Python library most people start with, one model per section" },
  ],
  ideas: [
    { slug: "supervised-vs-unsupervised", chapter: "start", panels: [["slEveryday"], ["slMap"], ["slTwoAnswers"], ["slClusters"], ["slAnomaly"]] },
    { slug: "linear-regression", chapter: "start", panels: [["slTrainSet", 1], ["slTrainSet", 2], ["slPipeline"], ["slReadFormula", 1], ["slReadFormula", 2], ["slLine"]] },
    { slug: "cost-function", chapter: "train", panels: [["slErrorOne"], ["slCostFormula"], ["slCostWorked"], ["slCostTries"]] },
    { slug: "gradient-descent", chapter: "train", panels: [["slDescent"], ["slBowl3D"], ["slContour"], ["slUpdate"], ["slPartial"], ["slOneStep"]] },
    { slug: "gradient-descent-in-practice", chapter: "train", panels: [["slSimul"], ["slAlpha"], ["slCostCheck"], ["slLinUpdate"], ["slReady"]] },
    // a cheat sheet that stays last: each part adds its symbols. The flow comes first: the share image draws Σ, α and ∂
    // with fallback fonts (og.js)
    { slug: "supervised-learning-symbols", chapter: "lookup", panels: [["slFlow"], ["slSymbols", 1], ["slSymbols", 2]] },
    // not published yet, to come in later parts (their words and drawings are ready).
    // The lede in en.js / vi.js covers only the house-price part: widen it with each part. Once all are out:
    //   en: "How a model learns from examples with answers, formula by formula: from predicting house prices with a line to sorting spam, and keeping the model from memorizing its examples."
    //   vi: "Mô hình học từ ví dụ có đáp án như thế nào, từng công thức một: từ đoán giá nhà bằng một đường thẳng đến lọc thư spam, và cách giữ cho mô hình không học vẹt."
    // { slug: "multiple-linear-regression", chapter: "features", panels: [["slFeatures", 1], ["slFeatures", 2], ["slMultiModel"], ["slMultiUpdate"], ["slEngineer"], ["slPoly"]] },
    // { slug: "feature-scaling", chapter: "features", panels: [["slStretched"], ["slScale", "max"], ["slScale", "mean"], ["slScale", "z"]] },
    // { slug: "logistic-regression", chapter: "classify", panels: [["slSpamLine"], ["slSigmoid"], ["slLogModel"], ["slBoundary"], ["slCircle"]] },
    // { slug: "logistic-regression-cost", chapter: "classify", panels: [["slMinima"], ["slBumpy"], ["slLogLoss"], ["slLogCost"], ["slLogUpdate"]] },
    // { slug: "addressing-overfitting", chapter: "overfit", panels: [["slFitGrid"], ["slMoreData"], ["slSelect"], ["slShrinkW"]] },
    // { slug: "regularization", chapter: "overfit", panels: [["slSmallW"], ["slRegCost"], ["slLambda"], ["slRegUpdate"], ["slRegLogistic"]] },
  ],
};
