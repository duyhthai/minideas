// Supervised learning: the drawings. Their labels are in en.js and vi.js, under `art.sl`.
import { f1, E, T, L, C, R, P, EL, A, head, pill, pillW, crPath, axes, env, brain } from "../../draw.js";
import { handWidth } from "../../og.js";

/* A formula, as one label: ^{…} is raised, _{…} lowered (both smaller), *{…} a vector, with an arrow drawn over it as
   the course writes it, √{…} a square root, drawn by hand over what's inside, since the fonts' √ is far taller than the
   handwriting and has no bar (its character stays in the label, unseen, for copying and screen readers). Both are lines,
   so they're sketched with the shapes, placed by measuring the label. The drawing font has
   no Σ, α, σ or ∂: pages set them in the small Noto fonts declared in style.css, share images in og.js's fallback fonts. */
function fx(x, y, src, o = {}) {
  const sz = o.size || 16, small = f1(sz * .68);
  let out = "", at = 0, pos = 0;
  const vecs = [], roots = [];
  for (const m of String(src).matchAll(/([\^_*√])\{([^}]*)\}|[^^_*√]+|[\^_*√]/g)) {
    const kind = m[1], text = m[2] ?? m[0], raised = kind === "^" || kind === "_";
    const sign = kind === "√" ? handWidth("√", sz) : 0, w = sign + handWidth(text, raised ? sz * .68 : sz);
    const to = kind === "^" ? -.4 * sz : kind === "_" ? .24 * sz : 0, dy = f1(to - at);
    at = to;
    if (kind === "*") vecs.push([pos, w]);
    if (kind === "√") roots.push([pos, sign, w - sign]);
    pos += w;
    out += `<tspan${dy ? ` dy="${dy}"` : ""}${raised ? ` style="font-size:${small}px"` : ""}>${sign ? `<tspan style="fill-opacity:0">√</tspan>` : ""}${E(text)}</tspan>`;
  }
  const label = `<text x="${f1(x)}" y="${f1(y)}" class="lbl ${o.c || ""}" text-anchor="${o.a || "middle"}" style="font-size:${sz}px"${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ""}>${out}</text>`;
  if (!vecs.length && !roots.length) return label;
  // each vector's arrow and each root's sign, as marks that stay sharp with the label (see sketch.js), in its colour
  const x0 = o.a === "start" ? x : o.a === "end" ? x - pos : x - pos / 2, k = sz * .16, ay = y - sz * .84;
  const mark = pts => `<polyline points="${pts.map(([a, b]) => `${f1(a)},${f1(b)}`).join(" ")}" class="mark ${(String(o.c || "").match(/\b(on|mut|cor|blu|grn)\b/) || [""])[0]}"/>`;
  const arrows = vecs.map(([p, w]) => { const a = x0 + p + w * .1, b = x0 + p + w * .9; return mark([[a, ay], [b, ay]]) + mark([[b - k, ay - k * .65], [b, ay], [b - k, ay + k * .65]]); }).join("") +
    roots.map(([p, sw, w]) => { const a = x0 + p, top = y - sz * .84;
      return mark([[a + sw * .1, y - sz * .3], [a + sw * .28, y - sz * .38], [a + sw * .52, y + sz * .04], [a + sw * .9, top], [a + sw + w + sz * .04, top]]); }).join("");
  return label + (o.rot ? `<g transform="rotate(${o.rot} ${x} ${y})">${arrows}</g>` : arrows);
}
// a fraction: top over bottom, with a bar
const frac = (x, y, top, bottom, o = {}) => {
  const sz = o.size || 16, w = o.w || 24;
  return fx(x, y - sz * .45, top, o) + L(x - w / 2, y - sz * .2, x + w / 2, y - sz * .2, o.line || "thin") + fx(x, y + sz * .75, bottom, o);
};
const num = (n, t) => String(n).replace(".", t.dec);
const small = (x, y, s, o = {}) => T(x, y, s, { size: 12.5, ...o, c: `sm ${o.c || "mut"}` });
// The cheat sheets' tables of symbols, one per group (slSymbols); each part's sheet adds its own. Linear regression's
// first table keeps to characters the drawing font has, in case it opens a sheet and becomes the share image.
const SYMBOLS = {
  lrData: ["x", "y", "m", "i", "x^{(i)}, y^{(i)}", "f(x)", "w", "b", "ŷ"],
  lrTrain: ["J(w,b)", "ŷ^{(i)} − y^{(i)}", "(…)^{2}", "Σ", "1/2m", "∂J/∂w", "α", "w = …"],
  mfModel: ["x_{j}", "n", "*{x}^{(i)}", "x_{j}^{(i)}", "w_{j}", "*{w}", "*{w} · *{x}", "w_{j} = …"],
  mfScale: ["x^{2}", "√{x}", "x / max", "μ", "max − min", "σ", "(x − μ) / σ"],
  lgModel: ["y", "z", "g(z)", "e", "e^{−z}", "f(*{x})", "*{w} · *{x} + b = 0"],
  lgCost: ["L(f, y)", "−log(f)", "−log(1 − f)", "J(*{w}, b)", "w_{j} = …"],
  rg: ["x^{3}, x^{4}", "λ", "λ/2m Σ w_{j}^{2}", "λ/m w_{j}", "1 − αλ/m"],
};
// The cheat sheets' flow pictures (slFlow), one per part: the training set's columns, each step's formulas as
// [formula, size, class] lines, and what step 4 works out. Step names and the words around them are art.sl.flow,
// with each part's own words in art.sl.flows[part].
const FLOWS = {
  lr: { cols: ["x", "y"], p1: [["ŷ^{(i)} = wx^{(i)} + b", 15]], p2: [["J = 1/2m Σ (ŷ^{(i)} − y^{(i)})^{2}", 12.5]],
    p3: [["w = w − α ∂J/∂w", 14], ["b = b − α ∂J/∂b", 14]], use: () => "f(100)" },
  mf: { cols: ["*{x}", "y"], scale: "(x − μ) / σ", p1: [["f(*{x}^{(i)}) = *{w} · *{x}^{(i)} + b", 13]], p2: [["J = 1/2m Σ (f(*{x}^{(i)}) − y^{(i)})^{2}", 11.5]],
    p3: [["w_{j} = w_{j} − α ∂J/∂w_{j}", 13], ["b = b − α ∂J/∂b", 13]], use: () => "f(*{x})" },
  lg: { cols: ["*{x}", "y"], p1: [["f(*{x}^{(i)}) = g(*{w} · *{x}^{(i)} + b)", 12.5]], p2: [["J = 1/m Σ L(f(*{x}^{(i)}), y^{(i)})", 12]],
    p3: [["w_{j} = w_{j} − α ∂J/∂w_{j}", 13], ["b = b − α ∂J/∂b", 13]], use: t => `f(*{x}) = ${num(0.8, t)}` },
  rg: { cols: ["*{x}", "y"], p1: [["f(*{x}^{(i)}) = *{w} · *{x}^{(i)} + b", 13]], p2: [["J = 1/2m Σ (f(*{x}^{(i)}) − y^{(i)})^{2}", 11.5], ["+ λ/2m Σ w_{j}^{2}", 14, "b"]],
    p3: [["w_{j} = w_{j} − α [… + λ/m w_{j}]", 13], ["b = b − α ∂J/∂b", 13]], use: () => "f(*{x})" },
};
// a spam email is a coral cross, a good one a mint circle, as in the notes
const cross = (x, y, k = 5, c = "") => L(x - k, y - k, x + k, y + k, `coral-s w3 ${c}`) + L(x - k, y + k, x + k, y - k, `coral-s w3 ${c}`);
const ring = (x, y, r = 5, c = "") => C(x, y, r, "fm", c);
const half = () => L(160, 12, 160, 208, "dash thin faint");
// a point on a quadratic curve
const q = (p0, p1, p2, t) => [0, 1].map(k => (1 - t) ** 2 * p0[k] + 2 * (1 - t) * t * p1[k] + t * t * p2[k]);
const bowl = (p0, p1, p2, c = "w3") => P(`M${p0} Q${p1} ${p2}`, "", c);

/* the houses: size along the bottom, price going up, and the line that fits them */
// real houses scatter on both sides of the fitted line, leaving room for the slope triangle and the b label
const LP = [[62, 155], [84, 168], [104, 136], [126, 147], [150, 111], [172, 126], [196, 86], [220, 74], [246, 87], [270, 51], [290, 63]];
const housePlot = (t, o = {}) => axes() + small(300, 213, t.size, { a: "end" }) + small(46, 12, t.price, { a: "start" }) +
  (o.line ? L(40, 178, 300, 48, "blue-s w3") : "") + (o.pts || LP).map(([x, y], i) => C(x, y, 5.5, "fm", o.only != null && o.only !== i ? "faint" : "")).join("");

/* a mini plot inside a box, for grids: (x, y) is the top-left corner */
const mini = (x, y, w = 88, h = 64) => L(x, y + h, x + w, y + h, "thin") + L(x, y + h, x, y, "thin");
// prices that rise and level off, in a w × h box
const LEVEL = [[.08, .92], [.2, .6], [.34, .4], [.5, .28], [.68, .2], [.86, .14], [.96, .18]];
const at = (x, y, w, h) => ([u, v]) => [f1(x + u * w), f1(y + v * h)];
const curves = {
  straight: (x, y, w, h) => L(x + .02 * w, y + .7 * h, x + w, y + .02 * h, "blue-s w3"),
  right: (x, y, w, h) => P(crPath([[.02, 1.02], [.2, .62], [.4, .38], [.6, .25], [.8, .17], [1, .12]].map(at(x, y, w, h))), "", "blue-s w3"),
  wiggle: (x, y, w, h, c = "coral-s w3") => P(crPath([[.03, .98], [.08, .92], [.2, .6], [.34, .4], [.42, .22], [.5, .28], [.59, .36], [.68, .2], [.78, .07], [.86, .14], [.96, .18], [.99, .2]].map(at(x, y, w, h))), "", c),
  flat: (x, y, w, h) => L(x, y + .45 * h, x + w, y + .45 * h, "coral-s w3"),
};
const levelDots = (x, y, w, h, r = 4) => LEVEL.map(at(x, y, w, h)).map(([a, b]) => C(a, b, r, "fm")).join("");

/* emails on a map: links along the bottom, "free!" words going up */
const INBOX = [[60, 128], [80, 152], [110, 136], [140, 168], [70, 176], [120, 104], [96, 182], [104, 164]];
const SPAM = [[130, 40], [170, 62], [210, 48], [250, 92], [280, 120], [204, 102], [150, 74], [264, 54]];

export default {
  /* ---------- supervised and unsupervised ---------- */
  // a phone with three things supervised learning does every day
  slEveryday(lb) {
    const t = lb.sl;
    // the reader, who says they've never used AI, with a phone full of it
    let s = C(52, 108, 13, "fk") + L(52, 121, 52, 166, "w3") + L(52, 166, 42, 206, "w3") + L(52, 166, 62, 206, "w3") + L(52, 132, 74, 146, "w3");
    s += R(72, 128, 18, 28, "fb", "", 4) + L(77, 132, 85, 132, "on-s thin");
    s += R(6, 12, 116, 54, "fk", "", 14) + P("M34,66 L44,88 L56,66", "fk");
    s += T(64, 39, t.neverUsed, { size: 14, c: "b", max: 104 });
    const card = (y, icon, head, sub, c) => L(92, 146, 132, y + 24, "dash thin") + brain(294, y + 22, .36) + R(132, y, 152, 48, "fk", "", 10) + icon(154, y + 24) + T(176, y + 21, head, { a: "start", c: `b ${c}`, size: 15, max: 102 }) + small(176, y + 38, sub, { a: "start", max: 102 });
    const faceScan = (x, y) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([h, v]) => P(`M${x + h * 13},${y + v * 6} L${x + h * 13},${y + v * 12} L${x + h * 7},${y + v * 12}`, "", "w3")).join("") +
      C(x, y, 6, "fk") + C(x - 2, y - 1, 1, "fi") + C(x + 2, y - 1, 1, "fi");
    const photo = (x, y) => R(x - 13, y - 9, 26, 18, "ft", "thin", 3) + P(`M${x - 11},${y + 7} L${x - 3},${y - 2} L${x + 3},${y + 4} L${x + 6},${y + 1} L${x + 11},${y + 7}`, "", "thin") + C(x + 6, y - 4, 2.5, "fy");
    s += card(14, faceScan, t.unlocked, t.knowsFace, "blu");
    s += card(74, photo, t.photoSearch, t.neverTagged, "blu");
    s += card(134, (x, y) => env(x - 14, y - 10, 28, 20), t.spamFolder, t.movedForYou, "cor");
    return s + small(208, 202, t.learnedFrom, { max: 150 });
  },
  slMap(lb) {
    const t = lb.sl;
    let s = R(90, 10, 140, 34, "ft", "", 10) + T(160, 32, t.ml, { c: "b", max: 128 }) + L(130, 44, 82, 74) + L(190, 44, 238, 74);
    s += R(22, 74, 120, 32, "fy", "", 10) + T(82, 95, t.sup, { c: "on b", max: 108 });
    s += R(178, 74, 120, 32, "ft", "", 10) + T(238, 95, t.unsup, { c: "b", max: 108 });
    s += R(32, 124, 34, 30, "fk", "", 6) + fx(49, 145, "x", { size: 18 }) + A(70, 139, 96, 139) + R(100, 124, 34, 30, "fm", "", 6) + fx(117, 145, "y", { size: 18, c: "on" });
    s += small(82, 178, t.rightAnswers, { max: 136 });
    [[204, 130], [216, 140], [200, 148], [222, 126], [262, 136], [276, 128], [270, 150], [254, 146]].forEach(([x, y]) => s += C(x, y, 4.5, "ft"));
    return s + small(238, 178, t.noAnswers, { max: 136 });
  },
  slTwoAnswers(lb) {
    const t = lb.sl;
    let s = half() + axes(20, 150, 146, 24);
    [[34, 140], [50, 126], [66, 130], [82, 108], [100, 100], [118, 80], [136, 70]].forEach(([x, y]) => s += C(x, y, 4.5, "fm"));
    s += L(22, 148, 146, 62, "blue-s w3") + L(92, 150, 92, 95, "dash thin") + L(92, 95, 20, 95, "dash thin") + C(92, 95, 4, "fy");
    s += T(84, 180, t.regression, { c: "b", max: 136 }) + small(84, 200, t.aNumber, { max: 136 });
    INBOX.slice(0, 6).forEach(([x, y]) => s += ring(176 + x * .5, 70 + y * .45, 4.5));
    SPAM.slice(0, 6).forEach(([x, y]) => s += cross(178 + x * .45, 22 + y * .45, 4));
    s += L(178, 56, 300, 140, "dash blue-s");
    return s + T(240, 180, t.classification, { c: "b", max: 136 }) + small(240, 200, t.aGroup, { max: 136 });
  },
  slClusters(lb) {
    const t = lb.sl, groups = [[80, 70, 38, 30], [228, 66, 40, 32], [160, 150, 44, 28]];
    const offs = [[-20, -8], [-6, 10], [8, -14], [18, 6], [-14, 16], [4, 2], [22, -8], [-24, 8]];
    let s = "";
    groups.forEach(([cx, cy, rx, ry]) => { s += EL(cx, cy, rx, ry, "", "dash blue-s"); offs.forEach(([dx, dy]) => s += C(cx + dx * rx / 34, cy + dy * ry / 26, 4.5, "ft")); });
    return s + small(160, 206, t.noLabels, { max: 290 });
  },
  // not shown for now, kept for a later collection on PCA
  // PCA in 3D: a box of measurements, the cloud along its diagonal, each person dropped onto the line through its middle
  slProject(lb) {
    const t = lb.sl, W = 170, H = 120, D = 110, pr = ([x, y, z]) => [40 + x + .5 * z, 196 - y - .4 * z];
    const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), unit = v => v.map(c => c / Math.hypot(...v));
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const seg = (a, b, c = "") => { const [x1, y1] = pr(a), [x2, y2] = pr(b); return L(x1, y1, x2, y2, c); };
    // the box: three axes from the corner, the rest faint
    let s = [[[W, 0, 0], [W, H, 0]], [[0, H, 0], [W, H, 0]], [[W, 0, 0], [W, 0, D]], [[0, H, 0], [0, H, D]], [[W, H, 0], [W, H, D]],
      [[0, 0, D], [W, 0, D]], [[0, 0, D], [0, H, D]], [[W, 0, D], [W, H, D]], [[0, H, D], [W, H, D]]].map(([a, b]) => seg(a, b, "dash thin faint")).join("");
    s += seg([0, 0, 0], [W, 0, 0]) + seg([0, 0, 0], [0, H, 0]) + seg([0, 0, 0], [0, 0, D]);
    s += small(125, 212, t.armLength) + small(36, 68, t.height, { a: "start" }) + small(58, 156, t.legLength, { a: "end" });
    const m = [W / 2, H / 2, D / 2], dir = unit([W, H, D]), e1 = unit(cross(dir, [0, 1, 0])), e2 = cross(dir, e1);
    s += seg(add(m, dir, -84), add(m, dir, 84), "blue-s w3");
    [[-76, 22, -8], [-62, -18, 14], [-46, 14, 20], [-32, -24, -10], [-18, 18, -18], [-4, -14, 22], [12, 24, 8], [26, -20, -16], [40, 12, 22], [54, -22, 6], [68, 20, -14], [80, -10, 18]].forEach(([k, a, b]) => {
      const foot = add(m, dir, k), p = add(add(foot, e1, a), e2, b), [px, py] = pr(p), [fx2, fy2] = pr(foot);
      s += L(px, py, fx2, fy2, "dash thin") + C(fx2, fy2, 3, "fb") + C(px, py, 4.5, "ft");
    });
    const [mx, my] = pr(m), [ex, ey] = pr(add(m, dir, 84));
    s += C(mx, my, 6.5, "fy") + small(mx + 14, my + 4, t.middle, { a: "start", c: "b halo" });
    return s + small(ex - 4, ey - 12, t.oneNumber, { a: "end", c: "blu b halo" });
  },
  slAnomaly(lb) {
    const t = lb.sl;
    let s = axes() + small(300, 213, t.amount, { a: "end" }) + small(46, 12, t.timeOfDay, { a: "start" });
    // everyday payments: small amounts in the daytime, halfway up; the odd one: a large amount at 3 a.m., near the bottom
    [[80, 150], [96, 136], [110, 158], [124, 142], [92, 164], [140, 154], [118, 128], [104, 146], [134, 170], [150, 138], [84, 124], [128, 160], [146, 168], [100, 174]].forEach(([x, y]) => s += C(x, y - 54, 4.5, "ft"));
    s += small(162, 128, t.payments, { a: "start" });
    return s + C(262, 172, 6, "fc") + C(262, 172, 16, "", "dash coral-s") + small(240, 176, t.odd, { c: "cor b", a: "end" });
  },

  // why look inside: the house-price model and a chatbot, the same kind of box, two parameters against billions,
  // and the loop both learn with, in everyday words (the cost and gradient descent come later) and the colours of
  // the cheat sheet's flow (predict blue, cost coral, step green)
  slWhyInside(lb) {
    // a dial: a pointer at its own angle (degrees from straight up), and for the big ones a scale of ticks around it
    const knob = (x, y, r, deg, ticks) => {
      const a = deg * Math.PI / 180;
      let k = C(x, y, r, "fk") + L(x, y, x + r * .72 * Math.sin(a), y - r * .72 * Math.cos(a), r > 8 ? "w3" : "thin");
      if (ticks) for (let i = 0; i < 7; i++) {
        const b = (-135 + i * 45) * Math.PI / 180;
        k += L(x + (r + 3) * Math.sin(b), y - (r + 3) * Math.cos(b), x + (r + 7) * Math.sin(b), y - (r + 7) * Math.cos(b), "thin on-s");
      }
      return k;
    };
    const t = lb.sl.why;
    let s = R(16, 10, 128, 94, "fb", "", 12) + knob(49, 48, 17, 40, true) + knob(111, 48, 17, -60, true) + T(49, 95, "w", { c: "on b", size: 15 }) + T(111, 95, "b", { c: "on b", size: 15 });
    s += R(176, 10, 128, 94, "fb", "", 12);
    // so many knobs the grid runs on past what's drawn: the last row fades
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++)
      s += r < 5 ? knob(188 + c * 11.6, 23 + r * 14.5, 4.4, ((r * 7 + c * 3) % 9) * 32 - 128) : C(188 + c * 11.6, 23 + r * 14.5, 4.4, "fk", "faint");
    s += T(80, 124, t.small, { size: 13, max: 124 }) + T(240, 124, t.big, { size: 13, max: 132 });
    // the loop: guess, how wrong, adjust a little, and round again
    const chips = [[12, 64, "fb"], [96, 96, "fc"], [212, 96, "fm"]], y = 168;
    s += T(160, 158, t.same, { c: "b", size: 13, max: 290 });
    chips.forEach(([x, w, fill], k) => {
      s += R(x, y, w, 24, fill, "", 8) + T(x + w / 2, y + 17, t.loop[k], { size: 13, c: "on b", max: w - 10 });
      if (k < 2) s += A(x + w + 2, y + 12, chips[k + 1][0] - 2, y + 12, "", 6);
    });
    s += P(`M260,${y + 24} L260,${y + 40} L44,${y + 40} L44,${y + 30}`, "", "thin") + head(44, y + 25, -Math.PI / 2, "", 6);
    return s;
  },



  /* ---------- linear regression ---------- */
  // the question the idea answers: a new house's size on the line through the houses that sold, and its price still a "?"
  slGuess(lb) {
    const t = lb.sl, x = 180, y = 108;
    let s = housePlot(t, { line: true }) + L(x, 196, x, y, "dash thin") + L(x, y, 40, y, "dash thin") + C(x, y, 7, "fy");
    s += T(x, 212, t.size90, { size: 14, c: "b" }) + T(22, y + 7, "?", { size: 24, c: "b cor" });
    return s + small(x - 12, y - 40, t.guessHouse, { a: "end" }) + A(x - 12, y - 34, x - 6, y - 10, "", 6);
  },
  // step 1: the columns x and y, and m rows; step 2: one row, house i = 2
  slTrainSet(lb, step) {
    const t = lb.sl, cx = [16, 50, 128, 214], top = 12, hh = 30, rh = 26;
    const rows = [["1", "48", t.prices[0]], ["2", "75", t.prices[1]], ["3", "92", t.prices[2]], ["4", "120", t.prices[3]], ["…", "…", "…"], ["47", "64", t.prices[4]]];
    let s = R(16, top, 198, hh + rh * 6, "fk", "", 8) + R(16, top, 198, hh, "ft", "", 8);
    if (step === 1) s += R(52, top + 2, 74, hh - 4, "fy", "", 5) + R(130, top + 2, 82, hh - 4, "fm", "", 5);
    else s += R(18, top + 2, 30, hh - 4, "fy", "", 5) + R(18, top + hh + rh + 2, 194, rh - 4, "fy", "", 4);
    for (let r = 1; r < 6; r++) s += L(16, top + hh + r * rh, 214, top + hh + r * rh, "grid");
    s += L(50, top, 50, top + hh + rh * 6, "grid") + L(128, top, 128, top + hh + rh * 6, "grid");
    s += fx(33, top + 20, "i", { c: `b ${step === 2 ? "on" : ""}`, size: 15 }) + T(89, top + 20, t.sizeX, { c: `b ${step === 1 ? "on" : ""}`, size: 14, max: 70 }) + T(171, top + 20, t.priceY, { c: `b ${step === 1 ? "on" : ""}`, size: 14, max: 78 });
    rows.forEach((row, r) => row.forEach((v, c) => s += T((cx[c] + cx[c + 1]) / 2, top + hh + r * rh + 18, v, { size: 14, max: cx[c + 1] - cx[c] - 10, c: r === 1 && step === 2 ? "on" : "" })));
    if (step === 2) return s + A(252, 81, 218, 81) + fx(268, 62, "(x^{(2)}, y^{(2)})", { size: 15 }) + T(268, 108, t.house2Pair, { size: 14, max: 96 }) + small(268, 130, t.house2);
    return s + P("M222,42 Q232,42 232,52 L232,188 Q232,198 222,198", "", "thin") + fx(274, 120, t.rows, { size: 17, c: "b" }) + small(274, 140, t.houses);
  },
  slPipeline(lb) {
    const t = lb.sl;
    let s = R(8, 26, 80, 46, "ft", "", 8) + T(48, 54, t.trainSet, { max: 70, size: 14 }) + A(90, 49, 108, 49);
    s += R(110, 20, 124, 58, "fk", "", 10) + (t.algoSub ? T(172, 45, t.algo, { size: 14, max: 112 }) + small(172, 64, t.algoSub, { max: 112 }) : T(172, 49, t.algo, { size: 14, max: 112 })) + A(172, 80, 172, 120);
    s += R(146, 122, 52, 48, "fb", "", 10) + fx(172, 154, "f", { size: 24, c: "on b" }) + small(172, 188, t.model);
    s += R(40, 130, 36, 32, "fk", "", 6) + fx(58, 152, "x", { size: 18 }) + small(58, 180, t.newSize) + A(80, 146, 142, 146);
    s += A(202, 146, 256, 146) + R(258, 130, 40, 32, "fy", "", 6) + fx(278, 153, "ŷ", { size: 19, c: "on b" }) + small(278, 180, t.estimate);
    return s + small(240, 204, t.vsY, { max: 150 });
  },
  // the formula read part by part, then worked out for house 2
  // step 1: the formula, part by part; step 2: the same formula, worked out for house 2
  slReadFormula(lb, step) {
    const t = lb.sl, y = step === 1 ? 108 : 92;
    let s = fx(62, y, "f(x)", { size: 32, c: "b" }) + fx(110, y, "=", { size: 32 }) + fx(146, y, "w", { size: 32, c: "b blu" }) + fx(170, y, "x", { size: 32, c: "b" }) + fx(206, y, "+", { size: 32 }) + fx(240, y, "b", { size: 32, c: "b cor" });
    s += small(140, 28, t.wMeans, { c: "blu b" }) + A(144, 34, 146, y - 26, "blue-s", 6);
    s += small(252, 28, t.bMeans, { c: "cor b" }) + A(248, 34, 241, y - 26, "coral-s", 6);
    s += P(`M34,${y + 8} L34,${y + 14} L90,${y + 14} L90,${y + 8}`, "", "w3") + L(62, y + 14, 62, y + 24, "thin") + small(62, y + 40, t.fxMeans, { c: "b" });
    s += A(172, y + 26, 171, y + 10, "", 6) + small(172, y + 40, t.xMeans, { c: "b" });
    if (step === 1) return s;
    s += R(10, 146, 300, 56, "fy", "", 10) + T(160, 168, t.example1, { size: 14, c: "on", max: 284 }) + T(160, 191, t.example2, { size: 15, c: "on b", max: 288 });
    return s + small(160, 216, t.exampleNote);
  },
  slLine(lb) {
    const t = lb.sl;
    let s = housePlot(t, { line: true, pts: LP });
    s += C(40, 178, 5, "fy") + T(52, 192, "b", { c: "b blu", a: "start" }) + small(64, 192, t.start, { a: "start" });
    s += L(170, 113, 222, 113, "dash thin") + L(222, 113, 222, 87, "w3 blue-s") + small(196, 128, t.perM2) + fx(232, 104, "w", { c: "b blu", a: "start" }) + small(246, 104, t.slope, { a: "start" });
    return s + R(56, 22, 140, 34, "fy", "", 8) + fx(126, 46, "f(x) = wx + b", { size: 20, c: "on" });
  },

  /* ---------- the cost function ---------- */

  // a first-guess line, too flat: every house has a gap, and house i's is labelled
  slErrorOne(lb) {
    const t = lb.sl, guess = x => 130 - .2 * (x - 40), pts = [[70, 165], [110, 108], [150, 117], [190, 90], [230, 75], [270, 57]];
    let s = housePlot(t, { pts }) + L(40, guess(40), 300, guess(300), "blue-s w3");
    pts.forEach(([x, y], k) => { if (k) s += L(x, y, x, guess(x), "coral-s thin"); });
    const [x, y] = pts[0], ly = guess(x);
    s += L(x, y, x, ly, "coral-s w3") + C(x, ly, 5, "fb") + C(x, y, 6, "fm");
    s += fx(x + 10, ly - 14, "ŷ^{(i)}", { a: "start", size: 15, c: "blu b" }) + small(x + 10, ly - 30, t.predicted, { a: "start", c: "blu" });
    s += fx(x + 10, (y + ly) / 2 - 2, "ŷ^{(i)} − y^{(i)}", { a: "start", size: 16, c: "cor b" }) + small(x + 12, (y + ly) / 2 + 12, t.error, { a: "start", c: "cor" });
    return s + fx(x + 12, y + 8, "y^{(i)}", { a: "start", size: 15, c: "grn b" }) + small(x + 12, y + 24, t.realPrice, { a: "start", c: "grn" });
  },

  slCostFormula(lb) {
    const t = lb.sl, y = 92;
    let s = fx(50, y, "J(w,b) =", { size: 22 }) + frac(116, y - 6, "1", "2m", { size: 20, w: 28 }) + fx(146, y + 4, "Σ", { size: 32 }) + fx(152, y + 24, "i=1", { size: 10 }) + fx(152, y - 26, "m", { size: 10 });
    s += fx(222, y, "(ŷ^{(i)} − y^{(i)})", { size: 22 }) + fx(284, y - 10, "2", { size: 15, c: "b blu" });
    s += small(282, 40, t.square, { c: "blu b" }) + A(284, 46, 284, y - 24, "", 6);
    s += L(176, y + 12, 268, y + 12, "coral-s w3") + small(222, y + 30, t.error, { c: "cor b" });
    s += A(150, 152, 150, y + 36, "", 6) + small(150, 166, t.addUp, { max: 90 }) + A(80, 140, 106, y + 22, "", 6) + small(64, 152, t.average);
    return s + T(16, 26, t.costName, { a: "start", c: "b blu", size: 14, max: 220 });
  },
  // the cost worked out for three houses: errors, squared, added, averaged
  slCostWorked(lb) {
    const t = lb.sl, cx = [40, 110, 196, 280], top = 12, rh = 28;
    let s = R(40, top, 240, rh * 4, "fk", "", 8) + R(40, top, 240, rh, "ft", "", 8) + R(198, top + rh + 2, 80, rh * 3 - 4, "fy", "", 4);
    for (let r = 1; r < 4; r++) s += L(40, top + r * rh, 280, top + r * rh, "grid");
    s += L(110, top, 110, top + rh * 4, "grid") + L(196, top, 196, top + rh * 4, "grid");
    [t.houseCol, t.errCol, t.sqCol].forEach((h, c) => s += T((cx[c] + cx[c + 1]) / 2, top + 19, h, { c: `b ${c === 2 ? "" : ""}`, size: 14, max: cx[c + 1] - cx[c] - 8 }));
    [["1", "2", "4"], ["2", "−1", "1"], ["3", "3", "9"]].forEach((row, r) => row.forEach((v, c) => s += T((cx[c] + cx[c + 1]) / 2, top + (r + 1) * rh + 19, v, { size: 15, c: c === 2 ? "on b" : c === 1 && v === "−1" ? "cor" : "" })));
    s += small(160, top + rh * 4 + 14, t.inUnits);
    s += fx(238, 160, "Σ = 14", { size: 17, c: "b" }) + L(238, 128, 238, 144, "thin") ;
    s += R(30, 172, 260, 36, "fb", "", 10) + fx(160, 197, `J = 14 / (2 × 3) ≈ ${num(2.3, t)}`, { size: 18, c: "on b" });
    return s;
  },
  // three tries at w over the same houses: too flat and too steep both score a high J, the one in between the lowest
  slCostTries(lb) {
    const t = lb.sl;
    let s = housePlot(t, { pts: LP });
    // all three start at the same b: only w, the slope, changes
    s += L(40, 178, 300, 148, "coral-s w3 dash") + L(40, 178, 166, 22, "coral-s w3 dash") + L(40, 178, 300, 48, "blue-s w3");
    s += small(300, 166, t.flatHigh, { a: "end", c: "cor b halo" }) + small(174, 22, t.steepHigh, { a: "start", c: "cor b halo" });
    return s + C(40, 178, 5, "fy") + small(300, 40, t.bestLow, { a: "end", c: "blu b halo" });
  },

  // each (w, b) is a spot on the floor; its J is the height above it; the heights make a bowl
  slBowl3D(lb) {
    const t = lb.sl;
    let s = P("M24,196 L208,196 L300,148 L116,148 Z", "ft", "thin") + small(150, 212, t.floorWB);
    s += `<g opacity=".55">${P("M84,36 C84,104 140,128 168,128 C196,128 252,104 252,36", "", "thin") + EL(168, 36, 84, 18, "", "thin")}</g>`;
    [[62, 64, 13], [40, 92, 9], [18, 114, 4]].forEach(([rx, cy, ry]) => s += EL(168, cy, rx, ry, "", "dash thin blue-s"));
    s += C(168, 126, 5, "fy") + L(168, 131, 168, 172, "dash thin faint") + C(168, 172, 2.5, "fi");
    s += C(104, 182, 4, "fb") + L(104, 178, 104, 84, "dash w3 blue-s") + C(104, 82, 4, "fb");
    s += small(96, 186, t.onePair, { a: "end", c: "blu b" }) + fx(96, 130, "J", { a: "end", size: 18, c: "blu b" });
    return s + A(14, 190, 14, 40, "", 6) + small(20, 36, t.heightJ, { a: "start" });
  },
  // the bowl from above: rings of equal J, like contour lines, shrinking to the best pair
  slContour(lb) {
    const t = lb.sl, cx = 172, cy = 112;
    // seen a little from the side, so each lower ring sits further down and darker, inside the one above it
    const ring = (rx, ry, dy, shade) => { const pts = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * 2 * Math.PI, x = rx * Math.cos(a), y = ry * Math.sin(a); pts.push([f1(cx + x * .87 + y * .5), f1(cy + dy - x * .5 + y * .87)]); } return P(crPath(pts), shade, shade ? "thin blue-s" : "dash thin blue-s"); };
    let s = axes(30, 200, 304, 14) + fx(300, 214, "w", { a: "end", size: 15 }) + fx(38, 14, "b", { a: "start", size: 15 });
    s += ring(118, 52, -12, "") + ring(80, 35, 0, "ft") + ring(42, 18, 12, "fb") + C(cx, cy + 16, 4.5, "fy");
    const on = a => [f1(cx + 118 * Math.cos(a) * .87 + 52 * Math.sin(a) * .5), f1(cy - 12 - 118 * Math.cos(a) * .5 + 52 * Math.sin(a) * .87)];
    const p1 = on(2.2), p2 = on(5.6);
    s += C(...p1, 5, "fb") + C(...p2, 5, "fb") + small(p1[0] - 6, p1[1] - 10, t.sameCost, { a: "end", c: "blu b" }) + small(p2[0] + 8, p2[1] + 16, t.sameCost, { a: "start", c: "blu b" });
    return s + small(cx + 10, cy + 20, t.smallestJ, { a: "start", c: "b halo" });
  },



  /* ---------- gradient descent ---------- */
  slDescent(lb) {
    const t = lb.sl, p0 = [44, 24], p1 = [160, 330], p2 = [280, 24];
    let s = axes(30, 200, 300, 14) + fx(38, 14, "J", { a: "start", size: 15 }) + fx(298, 214, "w", { a: "end", size: 15 }) + bowl(p0, p1, p2);
    const ts = [.06, .2, .31, .39, .45, .5].map(k => q(p0, p1, p2, k));
    ts.forEach((p, i) => { if (i) s += A(ts[i - 1][0] + 6, ts[i - 1][1] - 4, p[0] + 2, p[1] - 8, "blue-s", 7); });
    ts.forEach((p, i) => s += i === ts.length - 1 ? C(p[0], p[1] - 7, 7, "fy") : C(p[0], p[1] - 7, i ? 4 : 7, "fb"));
    return s + small(ts[0][0] + 12, ts[0][1] - 6, t.startAny, { a: "start" }) + small(160, 162 - 8, t.bottom, { c: "b" });
  },
  slUpdate(lb) {
    const t = lb.sl, y = 84, yb = 178;
    const rule = (yy, v, d) => fx(66, yy, `${v} = ${v}`, { size: 28 }) + fx(118, yy, "−", { size: 28, c: "cor b" }) + fx(146, yy, "α", { size: 28, c: "blu b" }) + frac(194, yy, "∂J", d, { size: 24, w: 40 });
    let s = rule(y, "w", "∂w") + rule(yb, "b", "∂b");
    s += small(96, 24, t.downhill, { c: "cor b" }) + A(108, 30, 117, y - 22, "coral-s", 6);
    s += A(146, y + 24, 146, y + 10, "blue-s", 6) + small(146, y + 38, t.stepSize, { c: "blu b" }) + small(146, y + 53, t.learningRate);
    return s + small(254, 30, t.slopeHere, { max: 120 }) + A(236, 36, 210, y - 28, "", 6);
  },

  // the derivative as a slope: nudge w a little (b held still) and see how much J changes
  slPartial(lb) {
    const t = lb.sl, X = w => 120 + w * 60, Y = J => 190 - J * 24, both = (x1, y1, x2, y2, c) => A(x1, y1, x2, y2, c, 6) + A(x2, y2, x1, y1, c, 6);
    let s = axes(30, 200, 300, 14) + fx(38, 14, "J", { a: "start", size: 15 }) + fx(298, 214, "w", { a: "end", size: 15 });
    const pts = []; for (let w = -1.5; w <= 2.51; w += .25) pts.push([f1(X(w)), f1(Y(w * w))]);
    s += P(crPath(pts), "", "thin") + small(44, 104, t.bHeld, { a: "start", c: "mut" });
    // at w = 1.5 the slope is 3: nudge w by 0.8 along the slope line and J rises by 2.4
    const x0 = X(1.5), y0 = Y(2.25), x1 = X(2.3), y1 = Y(2.25 + 3 * .8);
    s += L(x0 - 40, y0 + 48, x1 + 12, y1 - 14, "coral-s w3") + L(x0, y0, x1, y0, "w3") + L(x1, y0, x1, y1, "blue-s w3") + C(x0, y0, 5, "fb");
    s += both(x0, y0 + 12, x1, y0 + 12, "thin") + small((x0 + x1) / 2, y0 + 28, t.nudgeW, { c: "b" });
    s += both(x1 + 10, y0, x1 + 10, y1, "thin blue-s") + small(x1 + 16, (y0 + y1) / 2 + 4, t.jChanges, { a: "start", c: "blu b" });
    return s + R(36, 34, 214, 30, "fy", "", 8) + T(143, 54, t.slopeHereEq, { size: 14, c: "on b", max: 204 });
  },

  // one step down the bowl J = w²: at w = 2 the slope is 4, so with α = 0.1 the new w is 1.6
  slOneStep(lb) {
    const t = lb.sl, X = w => 120 + w * 60, Y = J => 190 - J * 24;
    let s = axes(30, 200, 300, 14) + fx(38, 14, "J", { a: "start", size: 15 }) + fx(298, 214, "w", { a: "end", size: 15 });
    const pts = []; for (let w = -1.5; w <= 2.51; w += .25) pts.push([f1(X(w)), f1(Y(w * w))]);
    s += P(crPath(pts), "", "w3") + small(44, 112, t.bowlSlice, { a: "start", c: "mut" });
    // the goal: the bottom; the next steps (fainter) keep heading there, each shorter as the slope flattens
    s += C(X(0), Y(0), 5.5, "fy") + small(X(0), Y(0) - 16, t.bottomGoal, { c: "b" });
    // left of the bottom the slope is negative, so the step goes right, still toward the bottom
    s += C(X(-1.2), Y(1.44), 4.5, "fb") + A(X(-1.2) + 4, Y(1.44) + 3, X(-.75) - 3, Y(.5625) - 2, "blue-s", 7) + small(42, Y(1.44) - 14, t.negRight, { a: "start", c: "blu b" });
    let w = 1.6; for (let k = 0; k < 4; k++) { const n = w - .1 * 2 * w; s += A(X(w) - 4, Y(w * w) + 3, X(n) + 4, Y(n * n) - 2, "blue-s faint", 6) + C(X(n), Y(n * n), 3, "fb", "faint"); w = n; }
    s += L(X(2) - 34, Y(4) + 34 * 1.6, X(2) + 30, Y(4) - 30 * 1.6, "coral-s w3") + small(X(2) + 22, Y(4) - 56, t.slopeIs, { a: "end", c: "cor b" });
    s += C(X(2), Y(4), 6, "fb") + C(X(1.6), Y(2.56), 6, "fb") + A(X(2) - 4, Y(4) + 6, X(1.6) + 5, Y(2.56) - 4, "blue-s", 7);
    s += L(X(2), 196, X(2), 204, "thin") + L(X(1.6), 196, X(1.6), 204, "thin") + T(X(2) + 4, 216, "2", { size: 13 }) + T(X(1.6) - 6, 216, num(1.6, t), { size: 13 });
    s += small(X(1.6) - 10, Y(2.56) + 4, t.newWAt, { a: "end", c: "b" });
    return s + R(36, 22, 170, 52, "fy", "", 8) + fx(121, 44, `${t.lrIs} α = ${num(0.1, t)}`, { size: 14, c: "on" }) + fx(121, 66, `2 − ${num(0.1, t)} × 4 = ${num(1.6, t)}`, { size: 16, c: "on b" });
  },
  slSimul(lb) {
    const t = lb.sl;
    const box = (x, y, v, fill) => R(x - 20, y - 16, 40, 32, fill, "", 6) + fx(x, y + 6, v, { size: 18, c: fill === "fy" ? "on" : "" });
    let s = half() + pill(80, 22, t.right, "fm", { on: true, size: 13 }) + pill(240, 22, t.wrong, "fc", { on: true, size: 13 });
    s += box(50, 66, "w", "ft") + box(110, 66, "b", "ft") + A(50, 84, 50, 124) + A(110, 84, 110, 124) + A(56, 84, 104, 124, "thin") + A(104, 84, 56, 124, "thin");
    s += box(50, 144, "w", "fy") + box(110, 144, "b", "fy") + small(80, 190, t.oldValues, { max: 140 });
    s += box(210, 66, "w", "ft") + box(270, 66, "b", "ft") + A(210, 84, 210, 108) + box(210, 128, "w", "fy") + A(230, 136, 252, 152, "coral-s w3") + A(270, 84, 270, 142);
    s += box(270, 162, "b", "fy") + small(234, 198, t.newW, { c: "cor", max: 140 });
    return s;
  },
  slAlpha(lb) {
    const t = lb.sl;
    let s = half();
    const a = [[18, 24], [85, 262], [152, 24]], b = [[168, 36], [235, 250], [302, 36]];
    s += bowl(...a) + bowl(...b);
    // each bowl is J against w: a step moves w, and J is the height there
    s += axes(10, 172, 156, 16) + fx(16, 16, "J", { a: "start", size: 13 }) + fx(154, 184, "w", { a: "end", size: 13 });
    s += axes(166, 172, 312, 16) + fx(172, 16, "J", { a: "start", size: 13 }) + fx(310, 184, "w", { a: "end", size: 13 });
    // too small: ten tiny steps from the start, and the bottom still far away
    const st = q(...a, .06), last = q(...a, .16), bot = q(...a, .5);
    for (let k = .07; k < .155; k += .01) { const p = q(...a, k); s += C(p[0], p[1], 1.8, "fi"); }
    s += C(...st, 6, "fb") + C(...last, 4.5, "fb") + A(last[0] + 6, last[1] + 6, bot[0] - 8, bot[1] - 2, "dash thin", 7) + C(...bot, 5.5, "fy");
    s += small(st[0] + 10, st[1] + 2, t.begin, { a: "start" }) + small(last[0] + 10, last[1] - 2, t.afterSteps, { a: "start", c: "b" }) + small((last[0] + bot[0]) / 2 + 10, (last[1] + bot[1]) / 2 - 2, t.bottomFar, { a: "start", c: "cor" });
    // too big: each step jumps over the bottom and lands higher
    const zs = [.36, .72, .2, .9, .04].map(k => q(...b, k));
    zs.forEach((p, i) => { if (i) s += A(zs[i - 1][0], zs[i - 1][1] - 6, p[0], p[1] - 6, "coral-s", 7); s += C(p[0], p[1] - 6, i ? 3.5 : 6, "fb"); });
    s += small(zs[0][0] - 4, zs[0][1] + 16, t.begin);
    return s + small(85, 192, t.tooSmall, { c: "cor b", max: 140 }) + small(235, 192, t.tooBig, { c: "cor b", max: 140 });
  },
  slMinima(lb) {
    const t = lb.sl;
    let s = half() + bowl([18, 40], [85, 250], [152, 40]) + C(85, 139, 7, "fy");
    s += small(85, 170, t.global, { c: "b" });
    s += P(crPath([[170, 40], [190, 100], [208, 118], [226, 96], [246, 140], [262, 150], [280, 110], [302, 44]]), "", "w3");
    s += C(208, 110, 7, "fc") + C(262, 142, 5, "fy") + small(208, 136, t.local, { c: "cor b" });
    return s;
  },
  slLinUpdate(lb) {
    const t = lb.sl, y = 82, yb = 156, d = 12;
    let s = fx(44 + d, y, "w = w − α", { size: 19 }) + frac(102 + d, y - 4, "1", "m", { size: 17, w: 16 }) + fx(124 + d, y + 4, "Σ", { size: 26 });
    s += fx(196 + d, y, "(f(x^{(i)}) − y^{(i)})", { size: 19 }) + fx(274 + d, y, "x^{(i)}", { size: 19, c: "b blu" });
    // f(x⁽ⁱ⁾) is the prediction ŷ⁽ⁱ⁾ from the cost function cards
    s += P(`M${150 + d},${y - 24} L${150 + d},${y - 30} L${198 + d},${y - 30} L${198 + d},${y - 24}`, "", "thin blue-s") + fx(174 + d, y - 38, "ŷ^{(i)}", { size: 17, c: "blu b" });
    s += L(144 + d, y + 12, 250 + d, y + 12, "coral-s w3") + small(196 + d, y + 30, t.eachError, { c: "cor b", max: 112 });
    s += L(262 + d, y + 12, 288 + d, y + 12, "blue-s w3") + small(275 + d, y + 30, t.timesSize, { c: "blu b", max: 56 });
    s += L(92 + d, y + 12, 136 + d, y + 12, "w3") + small(114 + d, y + 30, t.avg, { max: 88 });
    // what each part after α is: the derivative, worked out for the line
    s += P(`M${94 + d},26 L${94 + d},20 L${290 + d},20 L${290 + d},26`, "", "thin") + fx(192 + d, 14, "∂J/∂w", { size: 14, c: "b" });
    s += P(`M${94 + d},${yb + 14} L${94 + d},${yb + 20} L${246 + d},${yb + 20} L${246 + d},${yb + 14}`, "", "thin") + fx(170 + d, yb + 34, "∂J/∂b", { size: 14, c: "b" });
    // b: the same rule, without the x⁽ⁱ⁾ at the end
    s += fx(44 + d, yb, "b = b − α", { size: 19 }) + frac(102 + d, yb - 4, "1", "m", { size: 17, w: 16 }) + fx(124 + d, yb + 4, "Σ", { size: 26 }) + fx(196 + d, yb, "(f(x^{(i)}) − y^{(i)})", { size: 19 });
    // a brace joining both lines, as in the notes: w and b are updated at the same time
    const mid = (y + yb) / 2 - 4;
    s += P(`M18,${y - 18} Q11,${y - 18} 11,${y - 8} L11,${mid - 6} Q11,${mid} 5,${mid} Q11,${mid} 11,${mid + 6} L11,${yb + 4} Q11,${yb + 14} 18,${yb + 14}`, "", "w3 blue-s");
    s += small(6, y - 30, t.sameTime, { a: "start", c: "blu b" });
    // a loop from the b line back up to the w line: both run again and again
    s += P(`M${262 + d},${yb + 8} L${294 + d},${yb + 8} Q${302 + d},${yb + 8} ${302 + d},${yb - 2} L${302 + d},${y + 2} Q${302 + d},${y - 6} ${298 + d},${y - 6}`, "", "w3") + head(292 + d, y - 6, Math.PI, "", 7);
    return s + R(70 + d, 196, 180, 22, "ft", "thin", 8) + small(160 + d, 211, t.repeatUntil, { c: "b", max: 170 });
  },


  // the trained line in use: a new house's size goes in, a predicted price comes out
  slReady(lb) {
    const t = lb.sl, x = 258, y = 178 - .5 * (x - 40);
    let s = housePlot(t, { line: true, pts: LP });
    s += L(x, 196, x, y + 6, "dash blue-s") + C(x, y, 5.5, "fb") + C(x, 196, 3, "fi");
    s += small(x - 6, 186, t.newHouse, { a: "end", c: "b" }) + T(x - 10, y - 8, t.newPrice, { a: "end", c: "blu b", size: 15 });
    return s + R(56, 18, 170, 30, "fy", "", 8) + T(141, 38, t.trained, { c: "on b", size: 14, max: 160 });
  },

  // a cheat sheet's table of symbols: symbol, how to say it, what it means. Its rows are SYMBOLS[table] (at the
  // top of this file), their words art.sl.symbols[table]
  slSymbols(lb, table) {
    const t = lb.sl, top = 6, hh = 22, syms = SYMBOLS[table], rows = t.symbols[table];
    const rh = Math.min(22, Math.floor((208 - hh) / syms.length)), h = hh + rh * syms.length;
    let s = R(8, top, 304, h, "fk", "", 8) + R(8, top, 304, hh, "ft", "", 8) + L(100, top, 100, top + h, "grid") + L(176, top, 176, top + h, "grid");
    s += t.symHead.map((v, k) => T([54, 138, 182][k], top + 16, v, { a: k === 2 ? "start" : "middle", size: 13, c: "b", max: [86, 70, 124][k] })).join("");
    syms.forEach((v, k) => {
      const y = top + hh + k * rh, mid = y + rh / 2 + 5;
      if (k) s += L(8, y, 312, y, "grid");
      s += fx(54, mid, v, { size: 14, c: "blu b" }) + T(138, mid, rows[k][0], { size: 13, c: "mut", max: 70 }) + T(182, mid, rows[k][1], { a: "start", size: 13, max: 124 });
    });
    return s;
  },

  // a cheat sheet's table of terms: the name a reader will meet in courses and searches, and what it means. Its rows
  // are art.sl.terms[table], related terms next to each other
  slTerms(lb, table) {
    // the many-features table has long names (multiple linear regression), so its terms column is wider
    const t = lb.sl, top = 6, hh = 22, rows = t.terms[table], x = table === "mf" ? 164 : 136, tx = (8 + x) / 2;
    const rh = Math.min(22, Math.floor((208 - hh) / rows.length)), h = hh + rh * rows.length;
    let s = R(8, top, 304, h, "fk", "", 8) + R(8, top, 304, hh, "ft", "", 8) + L(x, top, x, top + h, "grid");
    s += T(tx, top + 16, t.termHead[0], { size: 13, c: "b", max: x - 16 }) + T(x + 8, top + 16, t.termHead[1], { a: "start", size: 13, c: "b", max: 296 - x });
    rows.forEach(([term, means], k) => {
      const y = top + hh + k * rh, mid = y + rh / 2 + 5;
      if (k) s += L(8, y, 312, y, "grid");
      s += T(tx, mid, term, { size: 13, c: "blu b", max: x - 16 }) + T(x + 8, mid, means, { a: "start", size: 13, max: 298 - x });
    });
    return s;
  },

  // a part's whole calculation: predict, cost, gradient descent, round and round until J stops shrinking, then out
  // to use the trained model. Its formulas are FLOWS[part] (at the top of this file)
  slFlow(lb, part = "lr") {
    const f = FLOWS[part], t = { ...lb.sl.flow, ...lb.sl.flows?.[part] }, steps = [[t.p1, f.p1, "blu"], [t.p2, f.p2, "cor"], [t.p3, f.p3, "grn"]];
    const hs = steps.map(([, lines]) => 24 + 22 * lines.length), gap = Math.min(20, (208 - hs[0] - hs[1] - hs[2]) / 2);
    const ys = [6, 6 + hs[0] + gap, 6 + hs[0] + hs[1] + 2 * gap];
    // the training set: a little table of inputs x and real answers y
    let s = R(8, 6, 52, 42, "fk", "", 6) + L(8, 22, 60, 22, "grid") + L(34, 6, 34, 48, "grid") + L(8, 35, 60, 35, "grid");
    s += fx(21, 18, f.cols[0], { size: 13, c: "blu b" }) + fx(47, 18, f.cols[1], { size: 13, c: "grn b" }) + small(34, 62, t.data, { max: 56 }) + A(60, 22, 84, 22, "", 7);
    // features on different scales are rescaled before training starts
    if (f.scale) s += small(34, 78, t.scale, { max: 56, c: "b" }) + fx(34, 94, f.scale, { size: 11.5 });
    steps.forEach(([title, lines, c], k) => {
      s += R(84, ys[k], 140, hs[k], "", "", 8) + T(154, ys[k] + 16, title, { size: 13, c: "b", max: 128 });
      lines.forEach(([v, size, more = ""], i) => s += fx(154, ys[k] + 36 + 22 * i, v, { size, c: `${c} ${more}` }));
      if (k < 2) s += A(154, ys[k] + hs[k], 154, ys[k + 1], "", 7);
    });
    // back to the start: every round predicts again with the new weights
    const yb = ys[2] + hs[2] - 22, mid = (40 + yb) / 2;
    s += P(`M84,${yb} L76,${yb} Q70,${yb} 70,${yb - 6} L70,46 Q70,40 76,40 L78,40`, "", "w3") + head(84, 40, 0, "", 7) + T(34, mid + (f.scale ? 34 : 14), t.loop, { size: 12, c: "b", max: 54 });
    // once J stops shrinking, out of the loop after a round: the trained model answers for a new example
    const ya = ys[2] + 38, top = ys[1];
    s += A(224, ya, 240, ya, "", 7) + R(240, top, 74, 214 - top, "fk", "", 8) + T(277, top + 16, t.p4, { size: 13, c: "b", max: 66 });
    s += small(277, top + 40, t.done, { max: 64 }) + T(277, top + 74, t.house, { size: 12.5, max: 64 }) + fx(277, top + 104, f.use(lb.sl), { size: 14, c: "blu" }) + T(277, top + 128, t.price, { size: 14, c: "blu b", max: 66 });
    return s;
  },

  /* ---------- multiple linear regression ---------- */
  // two houses of the same size, sold for very different prices: the size-only model from part 1
  // (w = $3,000, b = $35,000) gives both the same price
  slTwoHouses(lb) {
    const t = lb.sl, w = t.twoHouses;
    // a house: roof, walls, door; the new one has three bedroom windows, the old one a crooked roof, a crack and
    // one boarded window
    const house = (cx, old) => {
      let h = P(old ? `M${cx - 44},44 L${cx + 5},13 L${cx + 44},40 Z` : `M${cx - 44},42 L${cx},12 L${cx + 44},42 Z`, "fk") + R(cx - 36, 42, 72, 46, "fk", "", 2);
      h += R(cx - 6, 64, 12, 24, "ft", "thin", 1);
      if (!old) return h + R(cx - 29, 52, 14, 11, "ft", "thin", 1) + R(cx + 15, 52, 14, 11, "ft", "thin", 1) + C(cx, 31, 5.5, "ft", "thin");
      h += R(cx - 29, 52, 14, 11, "ft", "thin", 1) + L(cx - 31, 51, cx - 13, 64, "w3") + L(cx - 31, 64, cx - 13, 51, "w3");
      return h + P(`M${cx + 22},43 L${cx + 18},54 L${cx + 25},62 L${cx + 20},74`, "", "thin") + P(`M${cx + 30},88 L${cx + 32},80 M${cx + 34},88 L${cx + 38},81 M${cx + 38},88 L${cx + 37},82`, "", "thin");
    };
    let s = L(160, 10, 160, 150, "dash thin faint");
    [[80, false, w.newer, w.sold[0]], [240, true, w.older, w.sold[1]]].forEach(([cx, old, about, sold]) => {
      s += (old ? `<g transform="rotate(3 ${cx} 88)">${house(cx, old)}</g>` : house(cx, old) + L(22, 66, 22, 96, "w3") + C(15, 64, 9, "ft") + C(29, 62, 9, "ft") + C(22, 52, 10, "ft")) + L(cx - 36, 96, cx + 36, 96, "thin") + L(cx - 36, 91, cx - 36, 101, "thin") + L(cx + 36, 91, cx + 36, 101, "thin");
      s += T(cx, 113, "90 m²", { size: 14, c: "b" }) + small(cx, 128, about, { max: 140 }) + pill(cx, 147, sold, "fm", { on: true, size: 12.5 });
    });
    // the size-only model gives both the same guess
    s += R(108, 168, 104, 30, "fb", "", 8) + fx(160, 188, "f(x) = wx + b", { size: 16, c: "on" });
    s += A(108, 183, 92, 183, "blue-s", 6) + A(212, 183, 228, 183, "blue-s", 6);
    s += T(56, 184, w.guess, { size: 15, c: "blu b", max: 66 }) + T(264, 184, w.guess, { size: 15, c: "blu b", max: 66 });
    s += small(56, 200, w.tooLow, { c: "cor", max: 90 }) + small(264, 200, w.tooHigh, { c: "cor", max: 90 });
    return s + small(160, 214, w.same, { c: "b", max: 300 });
  },
  slFeatures(lb, step) {
    const t = lb.sl, cx = [12, 36, 92, 154, 208, 252, 308], top = 10, hh = 44, rh = 26;
    // the row number i first, as in the training set of part 1, then the features and the price
    const heads = [[t.wSize, "x_{1}"], [t.wBed, "x_{2}"], [t.wFloors, "x_{3}"], [t.wAge, "x_{4}"], [t.wPrice, "y"]];
    const rows = [["1", "48", "2", "1", "32", t.prices[0]], ["2", "75", "3", "2", "40", t.prices[1]], ["3", "92", "3", "2", "15", t.prices[2]]];
    let s = R(12, top, 296, hh + rh * 3, "fk", "", 8) + R(12, top, 296, hh, "ft", "", 8);
    s += step === 1 ? R(cx[1] + 2, top + 2, 308 - cx[1] - 4, hh - 4, "fy", "", 6) : R(14, top + 2, cx[1] - cx[0] - 4, hh - 4, "fy", "", 5) + R(14, top + hh + rh + 2, 292, rh - 4, "fy", "", 4);
    for (let r = 1; r < 3; r++) s += L(12, top + hh + r * rh, 308, top + hh + r * rh, "grid");
    for (let c = 1; c < 6; c++) s += L(cx[c], top, cx[c], top + hh + rh * 3, "grid");
    s += fx((cx[0] + cx[1]) / 2, top + 28, "i", { size: 15, c: `b ${step === 2 ? "on" : ""}` });
    heads.forEach(([h, v], k) => {
      const c = k + 1, mid = (cx[c] + cx[c + 1]) / 2;
      s += T(mid, top + 18, h, { size: 13, c: `b ${step === 1 ? "on" : ""}`, max: cx[c + 1] - cx[c] - 6 }) + fx(mid, top + 37, v, { size: 15, c: step === 1 ? "on b" : "blu" });
    });
    rows.forEach((row, r) => row.forEach((v, c) => s += T((cx[c] + cx[c + 1]) / 2, top + hh + r * rh + 18, v, { size: 14, max: cx[c + 1] - cx[c] - 8, c: r === 1 && step === 2 ? "on" : "" })));
    // n counts the features: four here, tens in real models
    if (step === 1) return s + fx(160, 168, "n = 4", { size: 22, c: "b" }) + small(160, 188, t.nFeatures, { max: 200 }) + small(160, 204, t.realTens, { max: 200 });
    s += C((cx[3] + cx[4]) / 2, top + hh + rh + 13, 12, "", "blue-s");
    return s + fx(20, 166, "*{x}^{(2)} = [75, 3, 2, 40]", { a: "start", size: 17 }) + fx(20, 198, "x_{3}^{(2)} = 2", { a: "start", size: 17, c: "blu" });
  },
  slMultiModel(lb) {
    const t = lb.sl;
    let s = R(70, 10, 180, 36, "fy", "", 8) + fx(160, 35, "f(*{x}) = *{w} · *{x} + b", { size: 20, c: "on" });
    const terms = [[48, "w_{1}x_{1}", t.wSize], [112, "w_{2}x_{2}", t.wBed], [176, "w_{3}x_{3}", t.wFloors], [240, "w_{4}x_{4}", t.wAge]];
    s += fx(14, 92, "=", { size: 20 });
    terms.forEach(([x, v, name], i) => s += fx(x, 92, v, { size: 20, c: i === 1 || i === 3 ? "b blu" : "" }) + (i ? fx(x - 32, 92, "+", { size: 20 }) : "") + small(x, 116, name, { max: 58 }));
    s += fx(290, 92, "+ b", { size: 20 });
    s += A(112, 166, 112, 126, "blue-s", 6) + small(112, 186, t.oneMoreBed, { max: 116 });
    return s + A(240, 166, 240, 126, "blue-s", 6) + small(240, 186, t.older, { max: 118 });
  },
  slMultiUpdate(lb) {
    const t = lb.sl, y = 56;
    let s = fx(40, y, "w_{j} = w_{j} − α", { size: 18 }) + frac(98, y - 4, "1", "m", { size: 16, w: 16 }) + fx(118, y + 4, "Σ", { size: 24 });
    s += fx(194, y, "(f(*{x}^{(i)}) − y^{(i)})", { size: 18 }) + fx(276, y, "x_{j}^{(i)}", { size: 18, c: "b blu" });
    // the same parts as linear regression's update: the prediction, its error, times feature j, averaged over m houses
    s += P(`M146,${y - 24} L146,${y - 30} L198,${y - 30} L198,${y - 24}`, "", "thin blue-s") + fx(172, y - 38, "ŷ^{(i)}", { size: 16, c: "blu b" });
    s += L(142, y + 12, 246, y + 12, "coral-s w3") + small(194, y + 28, t.eachError, { c: "cor b", max: 110 });
    s += L(262, y + 12, 292, y + 12, "blue-s w3") + small(277, y + 28, t.timesFeature, { c: "blu b", max: 60 });
    s += L(86, y + 12, 130, y + 12, "w3") + small(108, y + 28, t.avg, { max: 84 });
    s += small(160, 104, t.forJ);
    [["w_{1}", 48], ["w_{2}", 104], ["w_{3}", 160], ["w_{4}", 216], ["b", 272]].forEach(([v, x], i) => {
      s += C(x, 148, 17, "fb") + L(x, 148, x + 9, 136, "on-s w3") + C(x, 148, 2.5, "fi", "on-s") + A(x + 26, 132, x + 26, 160, "blue-s", 6) + fx(x, 186, v, { size: 16 });
    });
    return s + small(160, 210, t.perWeight, { max: 296 });
  },
  slEngineer(lb) {
    const t = lb.sl;
    let s = R(50, 34, 170, 112, "fy", "", 4);
    s += P("M112,92 L112,68 L136,50 L160,68 L160,92 Z", "fk") + R(130, 76, 10, 16, "ft", "thin", 1);
    s += L(50, 166, 220, 166, "thin") + L(50, 160, 50, 172, "thin") + L(220, 160, 220, 172, "thin") + fx(135, 190, t.frontage, { size: 16 });
    s += L(240, 34, 240, 146, "thin") + L(234, 34, 246, 34, "thin") + L(234, 146, 246, 146, "thin") + fx(250, 95, t.depth, { size: 16, a: "start" });
    return s + T(135, 118, t.area, { size: 15, c: "on b", max: 156 });
  },
  // location as a number: the address becomes the house's distance to the city centre
  slLocation(lb) {
    const t = lb.sl, w = t.location;
    let s = R(10, 8, 300, 136, "ft", "thin", 10);
    [[10, 52, 310, 52], [10, 104, 310, 104], [96, 8, 96, 144], [206, 8, 206, 144]].forEach(([a, b, c, e]) => s += L(a, b, c, e, "thin faint"));
    s += C(70, 42, 10, "fy") + small(70, 70, w.centre, { c: "b", max: 110 });
    s += P("M236,112 L236,98 L250,88 L264,98 L264,112 Z", "fk") + R(246, 102, 7, 10, "ft", "thin", 1);
    s += L(80, 48, 232, 100, "dash w3 blue-s") + T(156, 66, w.km, { size: 16, c: "blu b halo" });
    s += R(14, 158, 128, 30, "fk", "", 6) + T(78, 178, t.address, { size: 13, max: 118 }) + L(18, 173, 138, 173, "coral-s w3");
    s += A(146, 173, 172, 173, "", 7) + R(178, 158, 128, 30, "fy", "", 6) + T(242, 178, w.distance, { size: 14, c: "on b", max: 118 });
    return s + small(160, 210, w.caption, { max: 300 });
  },
  slPoly(lb) {
    const t = lb.sl, k = x => 60 + 130 * Math.exp(-(x - 40) / 70);
    let s = axes() + small(300, 213, t.size, { a: "end" }) + small(46, 12, t.price, { a: "start" });
    s += L(40, 160, 300, 46, "coral-s dash") + small(300, 36, t.straight, { a: "end", c: "cor" });
    const xs = [46, 70, 100, 130, 160, 190, 220, 250, 280, 300];
    s += P(crPath(xs.map(x => [x, f1(k(x))])), "", "blue-s w3");
    [[58, 154], [80, 138], [104, 112], [124, 104], [150, 84], [176, 82], [200, 70], [228, 72], [256, 62], [286, 66]].forEach(([x, y]) => s += C(x, y, 5, "fm"));
    s += small(250, 96, t.levels, { c: "blu b" });
    return s + R(52, 154, 228, 32, "fk", "", 8) + fx(166, 176, "f(x) = w_{1}x + w_{2}√{x} + b", { size: 18 });
  },

  /* ---------- feature scaling ---------- */
  // powers stretch ranges fast: on a ruler to 90,000, x is a sliver, x² fills it and x³ runs far off the end; after
  // scaling, all three share one short ruler
  slPowerScales(lb) {
    const t = lb.sl, w = t.powers, at = v => 46 + v * 254 / 90000;
    let s = small(10, 14, t.before, { a: "start", c: "b" });
    const row = (y, v) => fx(26, y + 10, v, { size: 15 });
    s += row(22, "x") + R(at(0), 24, 4, 12, "fy", "thin", 1) + small(56, 34, w.x, { a: "start" });
    s += row(44, "x^{2}") + R(at(900), 46, at(90000) - at(900), 12, "fy", "thin", 2);
    s += row(66, "x^{3}") + R(at(27000), 68, at(90000) - at(27000), 12, "fc", "thin", 2) + A(300, 74, 316, 74, "coral-s w3", 6) + small(186, 78, w.x3, { c: "on b", max: 140 });
    s += L(46, 90, 300, 90, "thin") + w.ticks.map((v, k) => L(at(k * 45000), 86, at(k * 45000), 94, "thin") + small(at(k * 45000), 106, v)).join("");
    s += L(8, 116, 312, 116, "dash thin faint") + small(10, 132, t.after, { a: "start", c: "b" });
    [["x", 140], ["x^{2}", 160], ["x^{3}", 180]].forEach(([v, y]) => s += row(y - 2, v) + R(70, y, 200, 12, "fb", "thin", 2));
    s += L(70, 200, 270, 200, "thin") + L(70, 196, 70, 204, "thin") + L(270, 196, 270, 204, "thin");
    return s + small(70, 214, w.unit[0]) + small(270, 214, w.unit[1]);
  },
  // size runs 30 to 300, bedrooms 0 to 5: on one ruler bedrooms is a sliver; with one α, w₁'s steps overshoot the
  // bottom while w₂'s barely move
  slTwoScales(lb) {
    const t = lb.sl, w = t.scales, at = v => 20 + v * 280 / 300;
    let s = L(20, 46, 300, 46, "thin") + [0, 100, 200, 300].map(v => L(at(v), 42, at(v), 50, "thin") + small(at(v), 66, String(v))).join("");
    s += R(at(30), 36, at(300) - at(30), 18, "fy", "", 4) + T(174, 50, w.size, { size: 13, c: "on b", max: 220 });
    s += R(at(0), 36, at(5) - at(0), 18, "fb", "thin", 1) + A(36, 22, 25, 34, "", 5) + small(40, 22, w.bed, { a: "start", c: "b", max: 120 });
    s += small(160, 86, w.same, { c: "b", max: 200 });
    // w₁: three long hops back and forth across the bottom; w₂: small hops, still far from it
    const hop = (a, b, y, h, hs = 8) => P(`M${a},${y} Q${(a + b) / 2},${y - h} ${b},${y}`, "", "coral-s w3") + head(b, y, Math.atan2(h, (b - a) / 2), "coral-s", hs);
    s += L(44, 132, 300, 132, "thin") + C(172, 132, 6, "fy") + hop(64, 268, 132, 40) + hop(268, 86, 132, 26) + hop(86, 248, 132, 12) + small(172, 120, t.bottom, { c: "b halo" });
    s += fx(24, 137, "w_{1}", { size: 16 }) + small(172, 150, w.over, { c: "cor", max: 250 });
    s += L(44, 188, 300, 188, "thin") + C(272, 188, 6, "fy") + small(272, 176, t.bottom, { c: "b" }) + [0, 1, 2, 3, 4].map(k => hop(60 + 12 * k, 72 + 12 * k, 188, 8, 5)).join("");
    return s + fx(24, 193, "w_{2}", { size: 16 }) + small(172, 206, w.crawl, { c: "cor", max: 250 });
  },
  slStretched(lb) {
    const t = lb.sl;
    // w₁ is size's weight and w₂ bedrooms', as in the card before
    const names = x => small(x + 136, 170, `(${t.wSize})`, { a: "end", max: 70 }) + small(x + 22, 18, `(${t.wBed})`, { a: "start", max: 100 });
    let s = half() + axes(14, 176, 152, 18) + fx(150, 190, "w_{1}", { a: "end", size: 14 }) + fx(20, 18, "w_{2}", { a: "start", size: 14 }) + names(14);
    // a narrow valley: J changes fast along w₁ and slowly along w₂, so each step bounces from wall to wall
    [[14, 70], [9, 48], [5, 26]].forEach(([rx, ry]) => s += EL(52, 96, rx, ry, rx === 5 ? "fy" : "", "thin"));
    s += P("M38,32 L66,39 L38,46 L66,53 L39,60 L65,67 L40,74 L64,80 L43,86 L61,91 L48,94 L52,96", "", "coral-s w3");
    // why it's narrow along w₁: from the bottom, a small nudge to w₁ crosses every ring, a long one along w₂ the same rings
    s += A(55, 98, 74, 98, "", 6) + small(80, 94, t.valley.narrow, { a: "start", max: 70 });
    s += A(52, 104, 52, 164, "", 6) + L(56, 146, 76, 142, "thin faint") + small(80, 138, t.valley.long, { a: "start", max: 70 });
    s += small(84, 196, t.before, { c: "b" }) + small(84, 212, t.zigzag, { c: "cor" });
    s += axes(172, 176, 310, 18) + fx(308, 190, "w_{1}", { a: "end", size: 14 }) + fx(178, 18, "w_{2}", { a: "start", size: 14 }) + names(172);
    [60, 40, 20].forEach(r => s += C(242, 98, r, r === 20 ? "fy" : "", "thin"));
    s += A(196, 52, 238, 94, "blue-s w3", 8);
    return s + small(242, 196, t.after, { c: "b" }) + small(242, 212, t.straightDown, { c: "blu" });
  },
  slScale(lb, kind) {
    const t = lb.sl, top = 96, bot = 168;
    const forms = { max: "x_{1} = x_{1} / max_{1}", mean: "x_{1} = (x_{1} − μ_{1}) / (max_{1} − min_{1})", z: "x_{1} = (x_{1} − μ_{1}) / σ_{1}" };
    let s = R(30, 10, 260, 34, "fy", "", 8) + fx(160, 34, forms[kind], { size: 18, c: "on" });
    s += L(40, top, 284, top) + L(40, bot, 284, bot) + small(40, top - 12, t.original, { a: "start" }) + small(40, bot + 30, t.scaled, { a: "start" });
    const tx = v => 40 + v * .8;
    const map = { max: v => 40 + v / 300 * 240, mean: v => 160 + (v - 165) / 270 * 240, z: v => 160 + (v - 165) / 60 * 40 }[kind];
    const ticks = { max: [0, .5, 1], mean: [-.5, 0, .5], z: [-3, -2, -1, 0, 1, 2, 3] }[kind];
    const bx = { max: v => 40 + v * 240, mean: v => 160 + v * 240, z: v => 160 + v * 40 }[kind];
    ticks.forEach(v => s += L(bx(v), bot - 5, bx(v), bot + 5, "thin") + small(bx(v), bot + 18, num(v, t)));
    [30, 165, 300].forEach(v => s += L(tx(v), top - 5, tx(v), top + 5, "thin") + small(tx(v), top + 18, v) + A(tx(v), top + 24, map(v), bot - 10, v === 165 ? "blue-s" : "dash thin", 6));
    if (kind === "mean") s += small(tx(165) + 6, top - 12, t.averageMu, { a: "start", c: "blu" });
    if (kind === "z") {
      s += P(`M${tx(30)},${top - 2} C${tx(120)},${top - 2} ${tx(135)},${top - 34} ${tx(165)},${top - 34} S${tx(210)},${top - 2} ${tx(300)},${top - 2}`, "", "thin blue-s");
      s += A(tx(165), top - 12, tx(225), top - 12, "", 6) + fx(tx(197), top - 16, "σ", { size: 14, c: "b halo" }) + small(tx(165) + 6, top - 37, t.averageMu, { a: "start", c: "blu" });
    }
    if (kind === "max") s += fx(284, 66, t.bedMax, { a: "end", size: 13, c: "mut" });
    return s;
  },
  slCostCheck(lb) {
    const t = lb.sl;
    let s = axes() + small(300, 213, t.iterations, { a: "end", max: 250 }) + fx(46, 14, "J", { a: "start", size: 15 });
    s += P("M44,34 C70,130 110,160 170,166 S260,172 300,172", "", "blue-s w3") + small(220, 156, t.good, { c: "blu b", max: 150 });
    s += P(crPath([[44, 110], [70, 130], [96, 96], [122, 122], [148, 80], [174, 104], [200, 60], [226, 80], [252, 40]]), "", "coral-s w3") + small(262, 34, t.bad, { c: "cor b", a: "end", max: 150 });
    return s;
  },

  /* ---------- logistic regression ---------- */
  slSpamLine(lb) {
    const t = lb.sl;
    let s = axes() + small(300, 213, t.links, { a: "end" }) + L(40, 70, 300, 70, "dash thin faint") + L(40, 170, 300, 170, "dash thin faint");
    s += T(34, 75, "1", { a: "end", size: 14 }) + T(34, 175, "0", { a: "end", size: 14 });
    s += L(40, 196, 300, 34, "blue-s w3") + C(300, 34, 4, "fb") + small(292, 26, t.meaningless, { a: "end", c: "cor b" });
    [60, 82, 104, 128, 150].forEach(x => s += ring(x, 170, 5.5));
    [172, 196, 222, 250, 278].forEach(x => s += cross(x, 70, 6));
    return s + small(48, 58, t.yes, { a: "start", c: "cor" }) + small(300, 190, t.no, { a: "end" });
  },
  slSigmoid(lb) {
    const t = lb.sl, g = x => 170 - 120 / (1 + Math.exp(-(x - 170) / 20));
    let s = L(20, 170, 302, 170) + L(170, 200, 170, 20) + L(20, 50, 302, 50, "dash thin faint") + L(20, 110, 302, 110, "dash thin faint");
    s += T(162, 46, "1", { a: "end", size: 14 }) + T(162, 106, "0.5".replace(".", t.dec), { a: "end", size: 13 }) + T(162, 186, "0", { a: "end", size: 14 }) + fx(300, 188, "z", { a: "end", size: 15 });
    const pts = []; for (let x = 22; x <= 302; x += 20) pts.push([x, f1(g(x))]);
    s += P(crPath(pts), "", "blue-s w3") + C(170, 110, 4.5, "fy");
    s += R(14, 12, 140, 34, "fy", "", 8) + fx(84, 36, "g(z) = 1 / (1 + e^{−z})", { size: 17, c: "on" });
    return s + small(240, 140, t.always, { max: 120 });
  },
  slLogModel(lb) {
    const t = lb.sl, y = 112;
    let s = R(40, 10, 240, 34, "fy", "", 8) + fx(160, 34, "f(*{x}) = g(*{w} · *{x} + b)", { size: 19, c: "on" });
    s += env(10, y - 16, 44, 32) + small(32, y + 42, t.features, { max: 60 }) + A(58, y, 82, y);
    s += R(84, y - 18, 84, 36, "ft", "", 8) + fx(126, y + 6, "*{w} · *{x} + b", { size: 15 }) + A(172, y, 194, y);
    s += R(196, y - 24, 52, 48, "fb", "", 8) + P(`M202,${y + 16} C222,${y + 16} 222,${y - 16} 242,${y - 16}`, "", "on-s w3") + small(222, y + 42, t.sigmoid);
    s += A(252, y, 270, y) + T(292, y + 6, num(0.8, t), { c: "b", size: 18 });
    return s + pill(236, 186, t.chance, "fc", { on: true, size: 13 });
  },
  slBoundary(lb) {
    const t = lb.sl;
    let s = axes() + small(300, 213, t.links, { a: "end" }) + small(46, 12, t.freeWords, { a: "start" });
    s += L(40, 40, 300, 190, "blue-s w3");
    INBOX.forEach(([x, y]) => s += ring(x, y, 5.5));
    SPAM.forEach(([x, y]) => s += cross(x, y, 6));
    s += fx(108, 74, "*{w} · *{x} + b = 0", { size: 15, c: "blu halo", rot: 30 });
    return s + pill(262, 26, t.spamSide, "fc", { on: true, size: 12.5 }) + pill(196, 186, t.inboxSide, "fm", { on: true, size: 12 });
  },
  slCircle(lb) {
    const t = lb.sl, cx = 196, cy = 118;
    let s = L(100, cy, 304, cy, "thin") + L(cx, 210, cx, 50, "thin") + fx(302, cy + 16, "x_{1}", { a: "end", size: 14 }) + fx(cx + 6, 56, "x_{2}", { a: "start", size: 14 });
    s += C(cx, cy, 52, "", "blue-s w3");
    [[-20, -18], [14, -26], [26, 8], [-10, 22], [-28, 6], [6, 4], [18, 30]].forEach(([dx, dy]) => s += ring(cx + dx, cy + dy, 5));
    [[-70, -30], [-64, 36], [-20, -70], [40, -64], [72, -20], [70, 40], [20, 72], [-40, 66], [-80, 4]].forEach(([dx, dy]) => s += cross(cx + dx, cy + dy, 5.5));
    s += R(8, 10, 160, 32, "fy", "", 8) + fx(88, 32, "f = g(w_{1}x_{1}^{2} + w_{2}x_{2}^{2} + b)", { size: 14, c: "on" });
    return s + fx(60, 196, t.circleEq, { size: 14, c: "blu" });
  },

  /* ---------- the cost for logistic regression ---------- */
  slBumpy(lb) {
    const t = lb.sl;
    let s = axes(30, 200, 300, 14) + fx(38, 14, "J", { a: "start", size: 15 }) + fx(298, 214, "w", { a: "end", size: 15 });
    s += P(crPath([[44, 30], [70, 96], [90, 84], [110, 120], [130, 104], [160, 170], [190, 150], [212, 128], [236, 140], [260, 96], [290, 40]]), "", "coral-s w3");
    s += C(110, 112, 7, "fc") + small(110, 142, t.stuck, { c: "cor b" }) + C(160, 162, 6, "fy") + small(160, 190, t.bestW, { c: "b" });
    return s + small(236, 170, t.squaredSig, { max: 120 });
  },
  slLogLoss(lb) {
    const t = lb.sl;
    let s = half();
    const side = (x0, f) => {
      let o = axes(x0, 168, x0 + 128, 40) + small(x0, 184, "0") + small(x0 + 120, 184, "1") + small(x0 + 128, 160, "f", { a: "end" });
      const pts = []; for (let k = 0; k <= 24; k++) { const v = .02 + k * .04; pts.push([f1(x0 + v * 120), f1(168 - Math.min(-Math.log(f(v)), 4) * 30)]); }
      o += P(crPath(pts), "", "blue-s w3");
      return o;
    };
    s += side(16, v => v) + fx(80, 24, "−log(f)", { size: 17, c: "b" }) + T(80, 206, t.ifSpam, { c: "b", size: 13, max: 140 });
    s += side(172, v => 1 - v) + fx(236, 24, "−log(1 − f)", { size: 17, c: "b" }) + T(236, 206, t.ifNot, { c: "b", size: 13, max: 140 });
    s += C(16 + .04 * 120, 168 + Math.log(.04) * 30, 5, "fc") + small(28, 72, t.confWrong, { a: "start", c: "cor b" });
    s += C(16 + .96 * 120, 168 + Math.log(.96) * 30, 5, "fm") + small(132, 132, t.confRight, { a: "end", c: "blu halo" });
    s += C(172 + .96 * 120, 168 + Math.log(.04) * 30, 5, "fc") + small(282, 72, t.confWrong, { a: "end", c: "cor b" });
    return s + C(172 + .04 * 120, 168 + Math.log(.96) * 30, 5, "fm") + small(184, 132, t.confRight, { a: "start", c: "blu halo" });
  },
  slLogCost(lb) {
    const t = lb.sl, y = 60;
    let s = fx(26, y, "L =", { size: 19 }) + fx(94, y, "−y log(f)", { size: 19 }) + fx(146, y, "−", { size: 19 }) + fx(226, y, "(1 − y) log(1 − f)", { size: 19 });
    s += L(60, y + 12, 130, y + 12, "blue-s w3") + small(94, y + 32, t.y1, { max: 130 }) + L(162, y + 12, 292, y + 12, "blue-s w3") + small(228, y + 32, t.y0, { max: 130 });
    s += fx(50, 160, "J =", { size: 20 }) + frac(90, 156, "1", "m", { size: 18, w: 16 }) + fx(116, 164, "Σ", { size: 28 }) + fx(140, 160, "L", { size: 20 });
    s += bowl([212, 128], [252, 220], [292, 128]) + C(252, 168, 5, "fy");
    return s + small(252, 200, t.bowlAgain, { c: "blu b" });
  },
  slLogUpdate(lb) {
    const t = lb.sl, y = 50;
    let s = fx(40, y, "w_{j} = w_{j} − α", { size: 17 }) + frac(96, y - 4, "1", "m", { size: 15, w: 14 }) + fx(114, y + 4, "Σ", { size: 22 });
    s += fx(130, y, "(", { size: 17 }) + R(134, y - 18, 16, 24, "fy", "", 4) + fx(142, y, "f", { size: 17, c: "on b" }) + fx(150, y, "(*{x}^{(i)}) − y^{(i)})", { size: 17, a: "start" }) + fx(270, y, "x_{j}^{(i)}", { size: 17 });
    s += A(142, y + 12, 82, 112, "", 6) + A(142, y + 12, 238, 112, "", 6);
    s += R(12, 116, 140, 56, "ft", "", 8) + small(82, 134, t.linear, { c: "b", max: 126 }) + fx(82, 160, "f = *{w} · *{x} + b", { size: 16 });
    s += R(168, 116, 140, 56, "fb", "", 8) + small(238, 134, t.logistic, { c: "on b", max: 126 }) + fx(238, 160, "f = g(*{w} · *{x} + b)", { size: 16, c: "on" });
    return s + small(160, 200, t.sameRule, { max: 290 });
  },

  /* ---------- fixing overfitting ---------- */
  slFitGrid(lb) {
    const t = lb.sl, cols = [[t.underfit, "cor", t.highBias], [t.justRight, "blu", t.generalizes], [t.overfit, "cor", t.highVar]];
    let s = "";
    cols.forEach(([head, c, foot], i) => {
      const x = 24 + i * 100;
      s += small(x + 44, 14, head, { c: `${c} b`, max: 92 }) + small(x + 44, 196, foot, { c, max: 92 });
      s += mini(x, 24) + levelDots(x, 24, 88, 64, 3.5) + curves[["straight", "right", "wiggle"][i]](x, 24, 88, 64);
      s += mini(x, 100);
      [[.15, .7], [.3, .85], [.2, .45], [.45, .8], [.6, .9], [.35, .6]].forEach(([u, v]) => s += ring(x + u * 88, 100 + v * 64, 3.5));
      [[.6, .2], [.8, .35], [.7, .55], [.9, .15], [.5, .1], [.42, .62]].forEach(([u, v]) => s += cross(x + u * 88, 100 + v * 64, 3.5));
      if (i === 0) s += L(x + 20, 100, x + 80, 164, "blue-s w3");
      if (i === 1) s += P(`M${x + 30},${100} C${x + 40},${140} ${x + 60},${150} ${x + 88},${150}`, "", "blue-s w3");
      if (i === 2) s += P(crPath([[x + 30, 100], [x + 34, 130], [x + 30, 146], [x + 44, 156], [x + 50, 136], [x + 40, 132], [x + 34, 124], [x + 48, 118], [x + 62, 140], [x + 88, 146]]), "", "coral-s w3");
    });
    s += small(13, 56, t.regression, { rot: -90, max: 90 }) + small(13, 132, t.classification, { rot: -90, max: 90 });
    return s;
  },
  slMoreData(lb) {
    const t = lb.sl, x = 40, y = 30, w = 260, h = 150;
    let s = axes() + small(300, 213, t.size, { a: "end" }) + small(46, 12, t.price, { a: "start" });
    s += curves.wiggle(x, y, w, h, "coral-s dash faint") + curves.right(x, y, w, h);
    [[.1, .78], [.16, .7], [.26, .5], [.3, .46], [.38, .36], [.46, .3], [.54, .26], [.62, .24], [.72, .16], [.8, .16], [.9, .12], [.24, .58], [.58, .22], [.94, .1]].forEach(([u, v]) => s += C(x + u * w, y + v * h, 5, "fy"));
    s += levelDots(x, y, w, h, 5.5);
    return s + C(190, 166, 5, "fy") + small(202, 170, t.moreData, { a: "start" });
  },
  slSelect(lb) {
    const t = lb.sl;
    const chip = (x, y, label, fill, cls = "") => { const w = Math.max(label.length * 13 * .52 + 18, 44); return R(x - w / 2, y - 14, w, 28, fill, cls, 6) + T(x, y + 5, label, { size: 13, c: fill === "fm" ? "on" : "mut" }); };
    let s = half() + T(80, 26, t.kept, { c: "b blu" }) + T(240, 26, t.dropped, { c: "b cor" });
    [t.wSize, t.fBedrooms, t.fAge].forEach((f, i) => s += chip(80, 66 + i * 40, f, "fm"));
    [t.fFloors, t.fDoor, t.fTrees, t.fPost, t.fMonth].forEach((f, i) => {
      const y = 56 + i * 34, w = Math.max(f.length * 13 * .52 + 18, 44);
      s += chip(240, y, f, "fk", "faint") + L(240 - w / 2 + 4, y, 240 + w / 2 - 4, y, "coral-s w3");
    });
    return s + T(240 + Math.max(t.fFloors.length * 13 * .52 + 18, 44) / 2 + 10, 62, "?", { c: "cor b", size: 18 });
  },
  slShrinkW(lb) {
    const t = lb.sl, before = [60, 120, 96, 140], after = [40, 50, 30, 24];
    let s = L(30, 180, 300, 180);
    before.forEach((h, i) => {
      const x = 60 + i * 66;
      s += R(x - 18, 180 - h, 36, h, "", "dash thin", 2) + R(x - 14, 180 - after[i], 28, after[i], "fb", "", 2) + fx(x, 200, `w_{${i + 1}}`, { size: 16 });
      s += A(x + 24, 180 - h + 8, x + 24, 180 - after[i] - 4, "blue-s", 6);
    });
    return s + small(20, 22, t.bigW, { a: "start" }) + R(150, 12, 14, 14, "fb", "", 2) + small(170, 24, t.smallW, { a: "start", c: "blu b" });
  },

  /* ---------- regularization ---------- */
  slSmallW(lb) {
    const t = lb.sl;
    let s = half() + mini(16, 30, 132, 120) + curves.wiggle(16, 30, 132, 120) + levelDots(16, 30, 132, 120, 4);
    s += mini(172, 30, 132, 120) + curves.right(172, 30, 132, 120) + levelDots(172, 30, 132, 120, 4);
    return s + fx(82, 186, t.wiggly, { size: 16, c: "cor b" }) + fx(238, 186, t.smooth, { size: 16, c: "blu b" });
  },
  slRegCost(lb) {
    const t = lb.sl, y = 56;
    let s = fx(24, y, "J =", { size: 19 }) + frac(64, y - 4, "1", "2m", { size: 17, w: 26 }) + fx(92, y + 4, "Σ", { size: 26 });
    s += fx(186, y, "(f(*{x}^{(i)}) − y^{(i)})^{2}", { size: 19 }) + small(186, y + 28, t.fitData, { c: "blu" });
    s += R(36, 106, 150, 44, "fy", "", 8) + fx(64, 134, "+", { size: 20, c: "on" }) + frac(90, 130, "λ", "2m", { size: 17, w: 26, c: "on" }) + fx(124, 138, "Σ", { size: 26, c: "on" }) + fx(158, 134, "w_{j}^{2}", { size: 20, c: "on b" });
    s += small(196, 132, t.keepSmall, { a: "start", c: "b", max: 118 });
    s += A(80, 178, 88, 156, "", 6) + small(84, 194, t.howHeavy, { max: 150 });
    return s + small(262, 194, t.noB);
  },
  slLambda(lb) {
    const t = lb.sl, panels = [["wiggle", t.lambdaZero, t.overfit, "fc"], ["right", t.lambdaMid, t.justRight, "fm"], ["flat", t.lambdaHuge, t.underfit, "fc"]];
    let s = "";
    panels.forEach(([kind, lam, verdict, fill], i) => {
      const x = 14 + i * 102;
      s += mini(x, 30, 88, 96) + levelDots(x, 30, 88, 96, 3.5) + curves[kind](x, 30, 88, 96);
      s += fx(x + 44, 152, lam, { size: 15, c: "b" }) + pill(x + 44, 182, verdict, fill, { on: true, size: 12, w: Math.min(pillW(verdict, 12), 94) });
    });
    return s + A(20, 208, 300, 208, "thin");
  },
  slRegUpdate(lb) {
    const t = lb.sl;
    let s = fx(160, 36, "w_{j} = w_{j} − α [ 1/m Σ (f(*{x}^{(i)}) − y^{(i)}) x_{j}^{(i)}", { size: 16 });
    s += R(150, 52, 124, 32, "fy", "", 8) + fx(212, 74, "+ λ/m w_{j} ]", { size: 17, c: "on b" }) + A(108, 70, 144, 70, "", 6) + small(104, 74, t.extra, { a: "end" });
    s += fx(60, 146, "w_{j} = w_{j}", { size: 17 }) + fx(140, 146, "(1 − αλ/m)", { size: 17, c: "blu b" }) + fx(236, 146, "− α 1/m Σ (…) x_{j}^{(i)}", { size: 16 });
    s += L(102, 158, 180, 158, "blue-s w3") + fx(140, 184, t.shrink, { size: 14, c: "blu" });
    return s;
  },
  slRegLogistic(lb) {
    const t = lb.sl;
    let s = R(10, 8, 300, 32, "ft", "", 8) + fx(80, 29, t.logLossJ, { size: 15 }) + R(156, 12, 148, 24, "fy", "", 6) + fx(230, 29, "+ λ/2m Σ w_{j}^{2}", { size: 15, c: "on b" });
    s += axes(30, 204, 304, 50);
    INBOX.forEach(([x, y]) => s += ring(x, 64 + y * .7, 5));
    SPAM.forEach(([x, y]) => s += cross(x, 50 + y * .72, 5.5));
    s += P(crPath([[40, 60], [96, 112], [122, 128], [112, 146], [136, 150], [150, 118], [176, 130], [214, 136], [240, 176], [282, 152], [304, 190]]), "", "coral-s dash");
    return s + L(40, 64, 304, 196, "blue-s w3") + small(96, 84, t.smoother, { c: "blu b halo", rot: 27 });
  },
};
