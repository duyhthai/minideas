export default {
  id: "supervised-learning",
  date: "2026-12-12",
  related: "ai-fundamentals",
  chapters: ["start", "train"],  // later parts: "features", "classify", "overfit"
  resources: [
    { name: "Supervised Machine Learning: Regression and Classification – Coursera", url: "https://www.coursera.org/learn/machine-learning",
      about: "Andrew Ng’s course this collection follows, the first of the Machine Learning Specialization" },
    { name: "Machine Learning Crash Course – Google for Developers", url: "https://developers.google.com/machine-learning/crash-course",
      about: "Google’s free course: linear and logistic regression, gradient descent and overfitting, with interactive exercises" },
    { name: "Supervised learning – scikit-learn", url: "https://scikit-learn.org/stable/supervised_learning.html",
      about: "The user guide of the Python library most people start with, one model per section" },
  ],
  // Published in parts. Each part is one or two chapters and ends with its own cheat sheet, the last idea of its last
  // chapter: first the part's whole calculation as one picture (also the share image: og.js draws Σ, α and ∂ with
  // fallback fonts), then the symbols it brought in, one slSymbols table per group (the symbols are SYMBOLS in draw.js,
  // their readings and meanings art.sl.symbols in en.js / vi.js). A later sheet links back to an earlier one for the
  // symbols it reuses instead of repeating them.
  //   Part 1, linear regression: start, train (published)
  //   Part 2, many features: features
  //   Part 3, classification: classify
  //   Part 4, overfitting: overfit (or out with part 3, sharing its cheat sheet: they're one week of the course)
  // When a part goes out: uncomment its ideas and give each a date (the collection then shows "Updated …"), add its
  // chapters to `chapters`, write its cheat sheet, widen the lede in en.js / vi.js, and update the "Next parts" line
  // in "The model is ready" (gradient-descent-in-practice).
  ideas: [
    // Part 1, linear regression
    { slug: "supervised-vs-unsupervised", chapter: "start", panels: [["slEveryday"], ["slMap"], ["slTwoAnswers"], ["slClusters"], ["slAnomaly"], ["slWhyInside"]] },
    { slug: "linear-regression", chapter: "start", panels: [["slTrainSet", 1], ["slTrainSet", 2], ["slPipeline"], ["slReadFormula", 1], ["slReadFormula", 2], ["slLine"]] },
    { slug: "cost-function", chapter: "train", panels: [["slErrorOne"], ["slCostFormula"], ["slCostWorked"], ["slCostTries"]] },
    { slug: "gradient-descent", chapter: "train", panels: [["slDescent"], ["slBowl3D"], ["slContour"], ["slUpdate"], ["slPartial"], ["slOneStep"]] },
    { slug: "gradient-descent-in-practice", chapter: "train", panels: [["slSimul"], ["slAlpha"], ["slCostCheck"], ["slLinUpdate"], ["slReady"]] },
    { slug: "linear-regression-cheat-sheet", chapter: "train", panels: [["slFlow"], ["slSymbols", "lrData"], ["slSymbols", "lrTrain"]] },
    // Not published yet: their words and drawings are ready, their cheat sheets still to write.
    // The lede in en.js / vi.js covers only part 1: widen it with each part. Once all are out:
    //   en: "How a model learns from examples with answers, formula by formula: from predicting house prices with a line to sorting spam, and keeping the model from memorizing its examples."
    //   vi: "Mô hình học từ ví dụ có đáp án như thế nào, từng công thức một: từ đoán giá nhà bằng một đường thẳng đến lọc thư spam, và cách giữ cho mô hình không học vẹt."
    // Part 2, many features
    // { slug: "multiple-linear-regression", chapter: "features", panels: [["slFeatures", 1], ["slFeatures", 2], ["slMultiModel"], ["slMultiUpdate"], ["slEngineer"], ["slPoly"]] },
    // { slug: "feature-scaling", chapter: "features", panels: [["slStretched"], ["slScale", "max"], ["slScale", "mean"], ["slScale", "z"]] },
    // Part 3, classification
    // { slug: "logistic-regression", chapter: "classify", panels: [["slSpamLine"], ["slSigmoid"], ["slLogModel"], ["slBoundary"], ["slCircle"]] },
    // { slug: "logistic-regression-cost", chapter: "classify", panels: [["slMinima"], ["slBumpy"], ["slLogLoss"], ["slLogCost"], ["slLogUpdate"]] },
    // Part 4, overfitting
    // { slug: "addressing-overfitting", chapter: "overfit", panels: [["slFitGrid"], ["slMoreData"], ["slSelect"], ["slShrinkW"]] },
    // { slug: "regularization", chapter: "overfit", panels: [["slSmallW"], ["slRegCost"], ["slLambda"], ["slRegUpdate"], ["slRegLogistic"]] },
  ],
};
