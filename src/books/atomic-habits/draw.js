// Atomic Habits: the drawings in its card stack. lb.book holds the book's labels (book.js).
// The charts are redrawn from the book's own figures (1% better every day, the valley of disappointment).
import { T, L, C, R, P, EL, A, f1, axes, fig, pill } from "../../draw.js";

// a point on a circle around (cx, cy), at an angle in degrees (0 = right, 90 = up)
const at = (cx, cy, r, deg) => [f1(cx + r * Math.cos(deg * Math.PI / 180)), f1(cy - r * Math.sin(deg * Math.PI / 180))];
// a ring segment from angle a1 down to a2 (clockwise on screen)
const sector = (cx, cy, r, ri, a1, a2) => {
  const [x1, y1] = at(cx, cy, r, a1), [x2, y2] = at(cx, cy, r, a2), [x3, y3] = at(cx, cy, ri, a2), [x4, y4] = at(cx, cy, ri, a1);
  return `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} L${x3},${y3} A${ri},${ri} 0 0 0 ${x4},${y4} Z`;
};
const curve = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${f1(x)},${f1(y)}`).join(" ");

export default {
  // a week of two hours once against ten minutes a day: more time on top, more repetitions below
  ahDaily(lb) {
    const t = lb.book, x = i => 124 + i * 28, bar = (i, y, h, f, st) => R(x(i) - 10, y - h, 20, h, f, st, 3);
    let s = t.days.map((d, i) => T(x(i), 24, d, { size: 12, c: "b mut" })).join("");
    s += L(106, 104, 306, 104, "thin faint") + bar(0, 104, 68, "fc", "thin") + [1, 2, 3, 4, 5, 6].map(i => bar(i, 104, 12, "", "dash thin faint")).join("");
    s += L(106, 166, 306, 166, "thin faint") + t.days.map((_, i) => bar(i, 166, 12, "fb", "thin")).join("");
    s += T(58, 66, t.dailyLong, { c: "b cor", max: 90, size: 16 }) + T(58, 142, t.dailyShort, { c: "b blu", max: 90, size: 16 });
    s += T(208, 122, t.longSub, { c: "sm mut", max: 196 }) + T(208, 184, t.shortSub, { c: "sm mut", max: 196 });
    return s + T(160, 210, t.dailyNote, { c: "sm b", max: 296 });
  },
  // 1% better or worse every day, for a year: 1.01^365 = 37.78, 0.99^365 = 0.03
  ahCompound(lb) {
    const t = lb.book, base = 130, x = d => 40 + d * .7, days = Array.from({ length: 74 }, (_, i) => Math.min(i * 5, 365));
    let s = axes(40, 182, 302, 16) + L(40, base, 300, base, "dash thin faint");
    s += P(curve(days.map(d => [x(d), base - (1.01 ** d - 1) * 2.9])), "", "w3 blue-s");
    s += P(curve(days.map(d => [x(d), base + (1 - .99 ** d) * 48])), "", "w3 coral-s");
    s += T(128, 40, t.better, { c: "b blu", max: 160 }) + T(128, 60, t.betterNum, { c: "sm", max: 160 });
    s += T(206, 146, t.worse, { c: "b cor", max: 150 }) + T(206, 163, t.worseNum, { c: "sm", max: 150 });
    return s + T(170, 202, t.time, { c: "sm mut", max: 200 }) + T(26, 100, t.results, { c: "sm mut", rot: -90, max: 120 });
  },
  // what you expect (a straight line) against what happens (a curve that starts slow), and the valley between them
  ahValley(lb) {
    const t = lb.book, u = x => (x - 40) / 260, line = x => 182 - 120 * u(x), grow = x => 182 - 150 * u(x) ** 3;
    const xs = Array.from({ length: 30 }, (_, i) => 40 + i * 8);
    let s = P(curve(xs.map(x => [x, line(x)])) + " " + xs.slice().reverse().map(x => `L${f1(x)},${f1(grow(x))}`).join(" ") + " Z", "fc", "thin faint");
    s += axes(40, 182, 302, 16) + L(40, 182, 300, line(300), "dash");
    s += P(curve(Array.from({ length: 27 }, (_, i) => 40 + i * 10).map(x => [x, grow(x)])), "", "w3");
    s += T(96, 108, t.expected, { c: "sm mut", max: 110 }) + T(244, 30, t.actual, { c: "sm b", max: 120 });
    s += L(226, 146, 188, 134, "thin") + T(262, 152, t.valley, { c: "sm b cor", max: 96 });
    return s + T(170, 202, t.time, { c: "sm mut", max: 200 }) + T(26, 100, t.results, { c: "sm mut", rot: -90, max: 120 });
  },
  // offered a cigarette: one is trying to quit, the other isn't a smoker
  ahIdentity(lb) {
    const t = lb.book;
    let s = L(160, 12, 160, 128, "dash thin faint") + L(160, 150, 160, 208, "dash thin faint");
    s += R(140, 136, 34, 7, "fk", "thin", 2) + R(174, 136, 7, 7, "fc", "thin", 2) + P("M184,132 Q190,124 184,116 T186,102", "", "thin faint");
    [[80, t.saysLeft], [240, t.saysRight]].forEach(([x, says]) => {
      s += R(x - 70, 16, 140, 60, "fk", "thin", 10) + P(`M${x - 6},76 L${x + 2},92 L${x + 10},76`, "fk", "thin");
      s += T(x, 46, says, { c: "sm", max: 124 }) + fig(x, 172, "walk");
    });
    return s + T(80, 196, t.focusOutcome, { c: "sm b cor", max: 140 }) + T(240, 196, t.focusIdentity, { c: "sm b blu", max: 140 });
  },
  // cue, craving, response, reward, with the morning coffee; the reward is the stage that decides.
  // Each stage's law sits outside its box (above the top row, below the bottom one): the steps after this take them in turn.
  ahLoop(lb) {
    const t = lb.book, boxes = [[24, 28], [184, 28], [184, 140], [24, 140]];
    const laws = boxes.map(([x, y], i) => T(x + 56, i < 2 ? y - 8 : y + 62, t.laws[i], { c: "sm b blu", max: 120 })).join("");
    let s = boxes.map(([x, y], i) => R(x, y, 112, 46, i === 3 ? "fy" : "ft", "", 6) +
      C(x + 12, y + 12, 8, "fk", "thin") + T(x + 12, y + 16, String(i + 1), { size: 11, c: "b" }) +
      T(x + 60, y + 20, t.loop[i], { c: "b" + (i === 3 ? " on" : ""), max: 84, size: 14 }) +
      T(x + 56, y + 37, t.loopEx[i], { c: "sm" + (i === 3 ? " on" : " mut"), max: 100 })).join("");
    s += laws + A(140, 51, 180, 51) + A(240, 78, 240, 136) + A(180, 163, 140, 163) + A(80, 136, 80, 78);
    s += R(144, 96, 30, 30, "fk", "", 4) + P("M174,103 Q186,104 185,112 Q184,119 174,119", "", "thin") + EL(159, 128, 22, 4, "fk", "thin");
    return s + P("M152,90 Q148,84 152,78 T152,66", "", "thin faint") + P("M164,90 Q160,84 164,78 T164,66", "", "thin faint");
  },
  // two cards with their blanks filled in: "I will … at … in …" and "After …, I will …"
  ahBlanks(lb) {
    const t = lb.book;
    const card = (x, title, words, fills) => {
      let s = R(x, 12, 136, 178, "fk", "", 6) + T(x + 68, 34, title, { c: "sm b", max: 120 }) + L(x + 12, 44, x + 124, 44, "thin faint");
      const top = 62 + (3 - words.length) * 22;
      words.forEach((w, i) => {
        const y = top + i * 44;
        s += T(x + 14, y, w, { a: "start", c: "sm mut", max: 110 }) + R(x + 12, y + 7, 112, 24, "fy", "thin", 4) + T(x + 68, y + 24, fills[i], { c: "on b", size: 14, max: 100 });
      });
      return s;
    };
    return card(16, t.intentionTitle, t.intentionWords, t.intentionFills) + card(168, t.stackTitle, t.stackWords, t.stackFills) +
      T(160, 212, t.blanksNote, { c: "sm mut", max: 300 });
  },
  // the guitar in the middle of the living room; the phone in another room
  ahRoom(lb) {
    const t = lb.book;
    let s = L(160, 12, 160, 208, "dash thin faint") + L(16, 166, 150, 166, "thin");
    s += EL(84, 166, 50, 6, "ft", "thin");
    s += R(81, 50, 6, 62, "fk", "thin", 2) + R(78, 38, 12, 14, "fk", "thin", 3);
    s += EL(84, 140, 22, 20, "fy") + EL(84, 114, 16, 13, "fy") + C(84, 128, 5, "", "on-s thin") + L(84, 110, 84, 150, "thin on-s");
    s += L(170, 166, 310, 166, "thin") + L(236, 28, 236, 70, "w3") + P("M236,70 L256,80 L256,172 L236,166 Z", "ft", "thin") + C(251, 124, 1.8, "fi");
    s += L(176, 124, 226, 124) + L(182, 124, 182, 166, "thin") + L(220, 124, 220, 166, "thin") + R(188, 104, 30, 20, "ft", "thin", 3) + L(184, 124, 222, 124, "w3");
    s += L(262, 130, 304, 130) + L(268, 130, 268, 166, "thin") + L(298, 130, 298, 166, "thin") + R(276, 104, 16, 26, "fk", "", 3) + C(284, 125, 1.5, "fi");
    return s + T(84, 190, t.guitar, { c: "b", max: 136 }) + T(84, 208, t.guitarSub, { c: "sm mut", max: 136 }) +
      T(240, 190, t.phone, { c: "b", max: 140 }) + T(240, 208, t.phoneSub, { c: "sm mut", max: 140 });
  },
  // temptation bundling: the exercise bike in front of the show
  ahBundle(lb) {
    const t = lb.book;
    let s = P("M70,170 L83,152 L96,170", "", "thin") + L(62, 170, 140, 170, "thin") + fig(100, 164, "bike");
    s += T(158, 108, "+", { c: "b", size: 34 });
    s += R(194, 52, 108, 74, "fk", "", 4) + R(202, 60, 92, 56, "ft", "thin", 2) + P("M240,74 L240,102 L262,88 Z", "fk", "thin");
    s += L(248, 126, 248, 146) + L(228, 146, 268, 146);
    return s + T(100, 190, t.need, { c: "b", max: 140 }) + T(100, 208, t.needSub, { c: "sm mut", max: 140 }) +
      T(248, 172, t.want, { c: "b", max: 130 }) + T(248, 190, t.wantSub, { c: "sm mut", max: 130 });
  },
  // the Two-Minute Rule: "run five kilometres" becomes "tie my running shoes"
  ahTwoMinutes(lb) {
    const t = lb.book;
    let s = P("M18,168 Q70,150 96,100 T150,40", "", "dash") + L(150, 40, 150, 16) + P("M150,16 L168,22 L150,28 Z", "fc", "thin") + L(14, 168, 140, 168, "thin");
    s += A(158, 120, 188, 120);
    s += P("M200,154 L200,124 Q204,112 218,114 L236,124 Q258,132 280,138 Q296,142 294,152 L294,156 L200,156 Z", "fy");
    s += R(196, 154, 102, 9, "fk", "thin", 3) + [0, 1, 2].map(i => L(214 + i * 7, 120 + i * 3, 226 + i * 7, 116 + i * 3, "thin on-s")).join("");
    s += P("M232,118 Q240,100 228,96 M232,118 Q250,104 246,94", "", "thin");
    s += pill(258, 70, t.twoMin, "fy", { on: true, size: 14 });
    return s + T(78, 190, t.run, { c: "b", max: 136 }) + T(78, 208, t.runSub, { c: "sm mut", max: 136 }) +
      T(248, 190, t.shoes, { c: "b", max: 136 }) + T(248, 208, t.shoesSub, { c: "sm mut", max: 136 });
  },
  // a habit tracker: an X for every day, one miss, never two in a row
  ahTracker(lb) {
    const t = lb.book, miss = 9, done = 24;
    let s = R(40, 16, 240, 154, "fk", "", 6) + R(40, 16, 240, 28, "ft", "", 6) + L(40, 44, 280, 44, "thin");
    t.days.forEach((d, i) => s += T(57 + i * 34, 35, d, { size: 12, c: "b" }));
    for (let k = 0; k < 28; k++) {
      const cx = 57 + (k % 7) * 34, cy = 62 + Math.floor(k / 7) * 30;
      if (k === miss) s += C(cx, cy, 11, "", "dash coral-s");
      else if (k < done) s += R(cx - 13, cy - 11, 26, 22, "fm", "thin", 4) + L(cx - 6, cy - 6, cx + 6, cy + 6, "w3 on-s") + L(cx + 6, cy - 6, cx - 6, cy + 6, "w3 on-s");
      else s += T(cx, cy + 4, String(k + 1), { size: 11, c: "mut" });
    }
    return s + T(160, 192, t.missOnce, { c: "sm", max: 300 }) + T(160, 210, t.neverTwice, { c: "b", max: 300 });
  },
  // the Goldilocks rule: a dial from too easy to too hard, pointing just past the middle
  ahGoldilocks(lb) {
    const t = lb.book, cx = 160, cy = 162;
    let s = P(sector(cx, cy, 108, 70, 180, 112), "ft") + P(sector(cx, cy, 108, 70, 112, 70), "fy") + P(sector(cx, cy, 108, 70, 70, 0), "fc");
    const [nx, ny] = at(cx, cy, 96, 92);
    s += L(cx, cy, nx, ny, "w3") + C(cx, cy, 6, "fi");
    const [ex, ey] = at(cx, cy, 136, 154), [jx, jy] = at(cx, cy, 124, 91), [hx, hy] = at(cx, cy, 138, 28);
    s += T(ex, ey, t.tooEasy, { c: "sm mut halo", max: 70 }) + T(jx, jy, t.justRight, { c: "b", max: 120 }) + T(hx, hy, t.tooHard, { c: "sm cor halo", max: 70 });
    return s + T(160, 192, t.goldiNote, { c: "sm", max: 300 }) + T(160, 210, t.boredom, { c: "sm b", max: 300 });
  },
};
