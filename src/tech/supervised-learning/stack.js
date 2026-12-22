export default {
  id: "supervised-learning",
  date: "2026-12-15",
  related: "ai-fundamentals",
  chapters: ["start", "train", "features"],  // later parts: "classify", "overfit"
  resources: [
    { name: "Supervised Machine Learning: Regression and Classification – Coursera", url: "https://www.coursera.org/learn/machine-learning",
      about: "Andrew Ng’s course this collection follows, the first of the Machine Learning Specialization" },
  ],
  // Published in parts. Each part is one or two chapters and ends with its own cheat sheet, the last idea of its last
  // chapter: first the part's whole calculation as one picture (also the share image: og.js draws Σ, α and ∂ with
  // fallback fonts), then the symbols it brought in, one slSymbols table per group (the symbols are SYMBOLS in draw.js,
  // their readings and meanings art.sl.symbols in en.js / vi.js), then its terms, one slTerms table per group (art.sl.terms).
  // A later sheet links back to an earlier one for the symbols and terms it reuses instead of repeating them.
  //   Part 1, linear regression: start, train (2026-12-15)
  //   Part 2, many features: features (2026-12-23)
  //   Part 3, classification: classify (not published yet)
  //   Part 4, overfitting: overfit (not published yet)
  // When a part goes out: uncomment its ideas and set each date to the day it goes out (the collection then shows
  // "Updated …"), add its chapters to `chapters`, widen the lede in en.js / vi.js, and put back the links that wait
  // for it:
  //   supervised-vs-unsupervised, card 3: classification comes later (en "then moves on to classification", vi "rồi
  //     chuyển sang phân loại")
  //   feature-engineering, card 3: "as [Fixing overfitting](addressing-overfitting) shows" / "như bài [Chữa bệnh học
  //     vẹt](addressing-overfitting) cho thấy"
  //   the lede once all parts are out: en "How a model learns from examples with answers, formula by formula: from
  //     predicting house prices with a line to sorting spam, and keeping the model from memorizing its examples." /
  //     vi "Mô hình học từ ví dụ có đáp án như thế nào, từng công thức một: từ đoán giá nhà bằng một đường thẳng đến lọc
  //     thư spam, và cách giữ cho mô hình không học vẹt."
  ideas: [
    // Part 1, linear regression
    { slug: "supervised-vs-unsupervised", chapter: "start", panels: [["slEveryday"], ["slMap"], ["slTwoAnswers"], ["slClusters"], ["slAnomaly"], ["slWhyInside"]] },
    { slug: "linear-regression", chapter: "start", panels: [["slGuess"], ["slTrainSet", 1], ["slTrainSet", 2], ["slPipeline"], ["slReadFormula", 1], ["slReadFormula", 2], ["slLine"]] },
    { slug: "cost-function", chapter: "train", panels: [["slErrorOne"], ["slCostFormula"], ["slCostWorked"], ["slCostTries"]] },
    { slug: "gradient-descent", chapter: "train", panels: [["slDescent"], ["slBowl3D"], ["slContour"], ["slUpdate"], ["slPartial"], ["slOneStep"]] },
    { slug: "gradient-descent-in-practice", chapter: "train", panels: [["slSimul"], ["slAlpha"], ["slCostCheck"], ["slLinUpdate"], ["slReady"]] },
    { slug: "linear-regression-cheat-sheet", chapter: "train", panels: [["slFlow"], ["slSymbols", "lrData"], ["slSymbols", "lrTrain"], ["slTerms", "lrData"], ["slTerms", "lrTrain"]] },
    // Part 2, many features
    { slug: "multiple-linear-regression", date: "2026-12-23", chapter: "features", panels: [["slTwoHouses"], ["slFeatures", 1], ["slFeatures", 2], ["slMultiModel"], ["slMultiUpdate"]] },
    { slug: "feature-scaling", date: "2026-12-23", chapter: "features", panels: [["slTwoScales"], ["slStretched"], ["slScale", "max"], ["slScale", "mean"], ["slScale", "z"]] },
    { slug: "feature-engineering", date: "2026-12-23", chapter: "features", panels: [["slEngineer"], ["slLocation"], ["slPoly"], ["slPowerScales"]] },
    { slug: "multiple-linear-regression-cheat-sheet", date: "2026-12-23", chapter: "features", panels: [["slFlow", "mf"], ["slSymbols", "mfModel"], ["slSymbols", "mfScale"], ["slTerms", "mf"]] },
    // Part 3, classification (not published yet)
    // { slug: "logistic-regression", date: "2026-12-22", chapter: "classify", panels: [["slSpamLine"], ["slSigmoid"], ["slLogModel"], ["slBoundary"], ["slCircle"]] },
    // { slug: "logistic-regression-cost", date: "2026-12-22", chapter: "classify", panels: [["slMinima"], ["slBumpy"], ["slLogLoss"], ["slLogCost"], ["slLogUpdate"]] },
    // { slug: "logistic-regression-cheat-sheet", date: "2026-12-22", chapter: "classify", panels: [["slFlow", "lg"], ["slSymbols", "lgModel"], ["slSymbols", "lgCost"], ["slTerms", "lg"]] },
    // Part 4, overfitting (not published yet)
    // { slug: "addressing-overfitting", date: "2026-12-22", chapter: "overfit", panels: [["slFitGrid"], ["slMoreData"], ["slSelect"], ["slShrinkW"]] },
    // { slug: "regularization", date: "2026-12-22", chapter: "overfit", panels: [["slSmallW"], ["slRegCost"], ["slLambda"], ["slRegUpdate"], ["slRegLogistic"]] },
    // { slug: "overfitting-cheat-sheet", date: "2026-12-22", chapter: "overfit", panels: [["slFlow", "rg"], ["slSymbols", "rg"], ["slTerms", "rg"]] },
  ],
};
