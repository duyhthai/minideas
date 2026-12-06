// Atomic Habits: the drawings in its card stack. lb.book holds the book's labels (book.js).
// The valley of disappointment is redrawn from the book's own chart (a deliberate exception: the owner's page photos
// stay local, so the site shows the idea, not a copy of the figure).
import { T, L, C, R, P, EL, A, f1, axes, fig } from "../../draw.js";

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
  // what you expect (a straight line) against what happens (a curve that starts slow), and the valley between them
  // the expectation (a prediction) is blue, what actually happens bold ink, the gap between them coral
  ahValley(lb) {
    const t = lb.book, u = x => (x - 40) / 260, line = x => 182 - 120 * u(x), grow = x => 182 - 150 * u(x) ** 3;
    const xs = Array.from({ length: 30 }, (_, i) => 40 + i * 8);
    let s = P(curve(xs.map(x => [x, line(x)])) + " " + xs.slice().reverse().map(x => `L${f1(x)},${f1(grow(x))}`).join(" ") + " Z", "fc", "thin faint");
    s += axes(40, 182, 302, 16) + L(40, 182, 300, line(300), "dash w3 blue-s");
    s += P(curve(Array.from({ length: 27 }, (_, i) => 40 + i * 10).map(x => [x, grow(x)])), "", "w3");
    s += T(96, 108, t.expected, { c: "sm b blu", max: 110 }) + T(244, 30, t.actual, { c: "sm b", max: 120 });
    s += L(226, 146, 188, 134, "thin") + T(262, 152, t.valley, { c: "sm b cor", max: 96 });
    return s + T(170, 202, t.time, { c: "sm mut", max: 200 }) + T(26, 100, t.results, { c: "sm mut", rot: -90, max: 120 });
  },
  // the same goal (a gold medal) for two people: one stands on what they do every day (the blue blocks of ahDaily),
  // the other on nothing but the goal
  ahGoals(lb) {
    const t = lb.book, floor = 170;
    let s = L(16, floor, 304, floor, "thin");
    for (let i = 0; i < 6; i++) s += R(66, floor - (i + 1) * 9, 48, 9, "fb", "thin", 2);
    s += fig(90, floor - 54, "walk") + fig(230, floor, "walk");
    s += P("M152,10 L160,24 L168,10", "", "w3 coral-s") + C(160, 34, 12, "fy") + C(160, 34, 6, "", "thin on-s");
    s += L(100, 50, 144, 36, "dash thin") + L(222, 98, 172, 42, "dash thin");
    s += T(186, 30, t.goal, { a: "start", c: "sm b", max: 120 });
    return s + T(90, 192, t.goalDaily, { c: "b blu", max: 136 }) + T(230, 192, t.goalOnly, { c: "b mut", max: 136 });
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
  // the guitar in the middle of the room, in someone's line of sight; the phone behind a closed door, out of it
  ahRoom(lb) {
    const t = lb.book, floor = 168;
    let s = L(160, 12, 160, 208, "dash thin faint") + L(16, floor, 150, floor, "thin") + L(170, floor, 304, floor, "thin");
    // left: they see the guitar
    s += fig(40, floor, "walk") + EL(112, floor, 28, 4, "ft", "thin");
    s += R(110, 104, 4, 28, "fk", "thin", 2) + R(108, 95, 8, 10, "fk", "thin", 2);
    s += EL(112, 152, 15, 13, "fy") + EL(112, 135, 11, 9, "fy") + C(112, 142, 3.5, "", "on-s thin") + L(112, 132, 112, 162, "thin on-s");
    s += L(50, 102, 92, 112, "dash thin") + A(86, 110.6, 98, 113.4, "thin");
    // right: their look stops at a closed door; the phone is on a table behind it
    s += fig(192, floor, "walk") + R(236, 52, 30, floor - 52, "ft", "thin", 2) + C(242, 112, 1.8, "fi");
    s += L(278, 126, 304, 126) + L(284, 126, 284, floor, "thin") + L(300, 126, 300, floor, "thin") + R(286, 104, 12, 22, "fk", "", 3) + C(292, 122, 1.5, "fi");
    s += L(202, 100, 226, 100, "dash thin") + L(226, 94, 234, 106, "w3 coral-s") + L(234, 94, 226, 106, "w3 coral-s");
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
  // the Two-Minute Rule: "do 30 minutes of exercise" (half a clock, over a dumbbell) becomes "a 20-second plank"
  // (a sliver of a clock, in yellow, over someone holding a plank)
  ahTwoMinutes(lb) {
    const t = lb.book, cy = 66, r = 42;
    const clock = (cx, minutes, fill) => {
      const th = minutes * 6 * Math.PI / 180, x2 = f1(cx + r * Math.sin(th)), y2 = f1(cy - r * Math.cos(th));
      let c = C(cx, cy, r, "fk") + P(`M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${minutes > 30 ? 1 : 0} 1 ${x2},${y2} Z`, fill, "thin");
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c += L(cx + (r - 6) * Math.sin(a), cy - (r - 6) * Math.cos(a), cx + r * Math.sin(a), cy - r * Math.cos(a), "thin"); }
      return c + C(cx, cy, r) + L(cx, cy, cx, cy - r + 10, "w3") + L(cx, cy, x2 * .6 + cx * .4, y2 * .6 + cy * .4) + C(cx, cy, 3, "fi");
    };
    let s = clock(80, 30, "ft") + clock(240, 2, "fy") + A(138, 66, 180, 66);
    // a dumbbell on the floor
    s += L(28, 166, 132, 166, "thin") + L(56, 148, 104, 148, "w3") + R(48, 132, 10, 32, "fk", "", 3) + R(102, 132, 10, 32, "fk", "", 3) + R(40, 138, 8, 20, "fk", "", 2) + R(112, 138, 8, 20, "fk", "", 2);
    // a plank: a stick figure straight as a board, on its forearms
    s += L(180, 168, 306, 168, "thin") + L(196, 166, 252, 147) + L(252, 147, 254, 166) + L(254, 166, 276, 166, "w3") + L(246, 149, 246, 166) + C(262, 139, 8, "fk");
    return s + T(80, 190, t.workout, { c: "b", max: 144 }) + T(80, 208, t.workoutSub, { c: "sm mut", max: 136 }) +
      T(240, 190, t.plank, { c: "b", max: 136 }) + T(240, 208, t.plankSub, { c: "sm b", max: 136 });
  },
  // now and later for a bad habit and a good one: the bad one feels good now and costs later, the good one the other
  // way round (a happy mint face, an unhappy coral one, each with a word under it)
  ahNowLater(lb) {
    const t = lb.book, cols = [168, 262], rows = [78, 160];
    const face = (x, y, happy) => C(x, y, 19, happy ? "fm" : "fc") + L(x - 7, y - 8, x - 7, y - 2, "w3 on-s") + L(x + 7, y - 8, x + 7, y - 2, "w3 on-s") +
      P(happy ? `M${x - 9},${y + 5} Q${x},${y + 13} ${x + 9},${y + 5}` : `M${x - 9},${y + 11} Q${x},${y + 3} ${x + 9},${y + 11}`, "", "w3 on-s");
    let s = T(cols[0], 28, t.nlNow, { c: "b", max: 90 }) + T(cols[1], 28, t.nlLater, { c: "b", max: 90 });
    s += L(16, 40, 304, 40, "thin faint") + L(16, 120, 304, 120, "thin faint") + L(120, 16, 120, 204, "thin faint") + L(215, 40, 215, 204, "dash thin faint");
    s += T(66, rows[0] + 4, t.nlBad, { c: "b", max: 96 }) + T(66, rows[1] + 4, t.nlGood, { c: "b", max: 96 });
    [[true, t.nlFun, false, t.nlCost], [false, t.nlCost, true, t.nlPay]].forEach(([nowHappy, nowWord, laterHappy, laterWord], r) => {
      s += face(cols[0], rows[r] - 8, nowHappy) + T(cols[0], rows[r] + 30, nowWord, { c: "sm " + (nowHappy ? "" : "cor"), max: 90 });
      s += face(cols[1], rows[r] - 8, laterHappy) + T(cols[1], rows[r] + 30, laterWord, { c: "sm " + (laterHappy ? "" : "cor"), max: 90 });
    });
    return s;
  },
  // the book's labelled savings account (its "Leather Jacket", here a travel fund): an impulse buy not made (crossed out),
  // its price going straight into the fund on a phone, whose balance climbs like a plane taking off
  ahFund(lb) {
    const t = lb.book;
    // a shopping bag with a sale tag, crossed out in coral
    let s = P("M62,96 Q62,70 78,70 Q94,70 94,96", "", "w3") + P("M48,94 L108,94 L114,166 L42,166 Z", "fk");
    s += R(58, 116, 42, 22, "fy", "", 4) + T(79, 132, t.fundTag, { c: "sm b on", max: 36 });
    s += L(44, 66, 112, 168, "w3 coral-s") + L(112, 66, 44, 168, "w3 coral-s");
    s += A(128, 118, 176, 118);
    // the phone: the fund's name, its balance, the amount just added and a line going up
    s += R(192, 28, 100, 148, "fk", "", 14) + R(200, 42, 84, 120, "ft", "thin", 6) + L(232, 35, 252, 35, "thin");
    s += T(242, 62, t.fundName, { c: "sm b", max: 76 }) + T(242, 88, t.fundBalance, { c: "b", size: 17, max: 76 });
    s += R(214, 98, 56, 20, "fm", "", 10) + T(242, 112, t.fundAdd, { c: "sm b on", max: 50 });
    s += P("M208,152 L222,148 L234,150 L248,140 L260,138 L268,132", "", "blue-s");
    s += '<g transform="rotate(-35 274 128)">' + P("M264,128 L284,128 M276,128 L270,120 M276,128 L270,136 M266,128 L263,124 M266,128 L263,132", "", "w3 blue-s") + "</g>";
    return s + T(78, 196, t.fundSkip, { c: "sm b", max: 140 }) + T(242, 196, t.fundSave, { c: "sm b", max: 140 });
  },
  // the Goldilocks rule: a dial from too easy to too hard, pointing just past the middle
  ahGoldilocks(lb) {
    const t = lb.book, cx = 160, cy = 162;
    let s = P(sector(cx, cy, 108, 70, 180, 112), "ft") + P(sector(cx, cy, 108, 70, 112, 70), "fy") + P(sector(cx, cy, 108, 70, 70, 0), "fc");
    const [nx, ny] = at(cx, cy, 96, 80); // just past the middle: a little beyond what you can do
    s += L(cx, cy, nx, ny, "w3") + C(cx, cy, 6, "fi");
    const [ex, ey] = at(cx, cy, 136, 154), [jx, jy] = at(cx, cy, 124, 91), [hx, hy] = at(cx, cy, 138, 28);
    s += T(ex, ey, t.tooEasy, { c: "sm mut halo", max: 70 }) + T(jx, jy, t.justRight, { c: "b", max: 120 }) + T(hx, hy, t.tooHard, { c: "sm cor halo", max: 70 });
    return s + T(160, 204, t.goldiNote, { c: "sm b", max: 300 });
  },
  // a week of the same habit: the excitement (faces) fades from happy to flat, but every day still has its blue bar
  // (the daily bars of ahDaily), shorter on the flat days, never missing
  ahBored(lb) {
    const t = lb.book, x = i => 122 + i * 28, moods = [2, 2, 1, 1, 0, 0, 0], done = [38, 38, 30, 34, 16, 26, 14];
    // marks on the mint face take on-s (dark in both themes); on the tint ones, plain ink, which the dark theme lightens
    const face = (cx, cy, m) => { const k = m === 2 ? "thin on-s" : "thin";
      return C(cx, cy, 10, m === 2 ? "fm" : "ft") + L(cx - 4, cy - 4, cx - 4, cy - 1, k) + L(cx + 4, cy - 4, cx + 4, cy - 1, k) +
        (m === 2 ? P(`M${cx - 5},${cy + 3} Q${cx},${cy + 7} ${cx + 5},${cy + 3}`, "", k) : L(cx - 5, cy + 4, cx + 5, cy + (m ? 3 : 5), k)); };
    let s = t.days.map((d, i) => T(x(i), 24, d, { size: 12, c: "b mut" })).join("");
    s += t.days.map((_, i) => face(x(i), 56, moods[i])).join("");
    s += L(106, 150, 306, 150, "thin faint") + done.map((h, i) => R(x(i) - 10, 150 - h, 20, h, "fb", "thin", 3)).join("");
    s += T(58, 60, t.boredMood, { c: "b", max: 90 }) + T(58, 134, t.boredDone, { c: "b blu", max: 90 });
    return s + T(160, 196, t.boredNote, { c: "sm b", max: 296 });
  },
  // keep your identity small: a narrow label (one role) cracks when the role ends; a wide one (qualities) holds
  ahSmallId(lb) {
    const t = lb.book;
    let s = L(160, 16, 160, 204, "dash thin faint") + L(16, 172, 150, 172, "thin") + L(170, 172, 304, 172, "thin");
    s += R(38, 44, 96, 30, "ft", "", 6) + T(86, 64, t.idNarrow, { c: "b halo", max: 84 });
    s += P("M90,40 L82,52 L92,60 L84,78", "", "w3 coral-s") + fig(86, 172, "walk");
    s += R(182, 36, 116, 52, "ft", "", 6) + T(240, 61, t.idWide, { c: "b", max: 104 }) + fig(240, 172, "walk");
    return s + T(86, 196, t.idLost, { c: "sm b cor", max: 136 }) + T(240, 196, t.idKept, { c: "sm b blu", max: 136 });
  },
  // the owner's basics for getting started: a staircase of small steps, someone on the first one, the goal's flag
  // (yellow, the result) at the top, and one missed step (dashed) with the climb going on right after it
  ahStairs(lb) {
    const t = lb.book, floor = 176, w = 38, rise = 18, x0 = 50, miss = 3;
    let s = L(16, floor, 304, floor, "thin");
    for (let i = 0; i < 6; i++) {
      const top = floor - (i + 1) * rise;
      s += i === miss ? R(x0 + i * w, top, w, floor - top, "", "dash thin coral-s", 2) : R(x0 + i * w, top, w, floor - top, i === 0 ? "fy" : "ft", "thin", 2);
    }
    const fx = x0 + 5.5 * w, ftop = floor - 6 * rise;
    s += L(fx, ftop, fx, ftop - 30) + P(`M${fx},${ftop - 30} L${fx + 18},${ftop - 24} L${fx},${ftop - 18} Z`, "fy", "thin");
    s += fig(x0 + w / 2, floor - rise, "walk");
    s += T(28, 34, t.stairNote, { a: "start", c: "b", max: 190 }) + T(28, 54, t.stairNote2, { a: "start", c: "sm mut", max: 190 });
    return s + T(x0 + w / 2, 198, t.stairStart, { c: "sm b", max: 96 }) + T(x0 + (miss + .5) * w, 198, t.stairMiss, { c: "sm b cor", max: 100 });
  },
};
