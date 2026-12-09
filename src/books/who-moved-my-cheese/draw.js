// Who Moved My Cheese?: the drawings in its card stack. lb.book holds the book's labels (book.js).
// The cast: the two mice (mouse), the two little people (fig), the cheese (a yellow wedge) and, in the last cards, AI (a blue robot).
import { T, L, C, R, P, EL, A, f1, fig } from "../../draw.js";

// a wedge of cheese standing on y, centred on x; with no fill, an outline (pass "dash thin faint" for one that's gone)
const cheese = (x, y, k = 1, fill = "fy", c = "") => {
  const w = 26 * k, h = 22 * k;
  let s = P(`M${f1(x - w)},${y} L${f1(x + w)},${y} L${f1(x + w)},${f1(y - h)} L${f1(x - w)},${f1(y - h * .45)} Z`, fill, c);
  if (fill) s += C(x + w * .45, y - h * .5, f1(3 * k), "", "thin on-s") + C(x - w * .3, y - h * .2, f1(2.2 * k), "", "thin on-s");
  return s;
};
// a mouse standing on y, facing right (d = 1) or left (d = -1)
const mouse = (x, y, d = 1) =>
  P(`M${x - 17 * d},${y - 9} Q${x - 30 * d},${y - 2} ${x - 34 * d},${y - 14}`, "", "thin") + EL(x, y - 11, 17, 10, "ft") +
  L(x - 7, y - 3, x - 9, y, "thin") + L(x + 7, y - 3, x + 9, y, "thin") +
  C(x + 12 * d, y - 24, 5, "ft") + C(x + 17 * d, y - 15, 8, "ft") + C(x + 19 * d, y - 17, 1.5, "fi") + C(x + 25 * d, y - 14, 1.8, "fi");
// sniffing: two short lines in front of a nose at (x, y), pointing the way d
const sniff = (x, y, d = 1) => L(x + 6 * d, y - 3, x + 14 * d, y - 9, "thin") + L(x + 6 * d, y + 3, x + 16 * d, y + 3, "thin");
// a running shoe standing on y
const shoe = (x, y) => P(`M${x},${y} L${x},${y - 9} L${x + 6},${y - 9} L${x + 8},${y - 4} L${x + 15},${y - 3} L${x + 15},${y} Z`, "fk", "thin");
// AI: a blue robot standing on y
const bot = (x, y) => R(x - 14, y - 26, 28, 26, "fb", "", 4) + R(x - 16, y - 52, 32, 24, "fb", "", 6) +
  C(x - 6, y - 41, 3, "fk") + C(x + 6, y - 41, 3, "fk") + L(x, y - 52, x, y - 60, "thin") + C(x, y - 62, 3, "fc");
const halves = () => L(160, 12, 160, 208, "dash thin faint");

export default {
  // the maze with the cheese in it, and the cast under it: two mice, two little people
  wmMaze(lb) {
    const t = lb.book;
    let s = R(24, 10, 272, 96, "", "", 6);
    s += [[24, 44, 96, 44], [96, 44, 96, 80], [150, 10, 150, 48], [200, 44, 200, 106], [200, 76, 250, 76], [250, 36, 296, 36], [60, 80, 60, 106]].map(w => L(...w)).join("");
    s += cheese(150, 98, .9) + T(36, 28, t.maze, { a: "start", c: "sm b", max: 56 });
    s += mouse(44, 184) + mouse(112, 184) + fig(206, 184, "walk") + fig(272, 184, "walk");
    return s + [44, 112, 206, 272].map((x, i) => T(x, 206, t.names[i], { c: "sm b" + (i < 2 ? " mut" : ""), max: 64 })).join("");
  },
  // the little people hang up their shoes under their sign; the mice keep theirs on
  wmComfort(lb) {
    const t = lb.book;
    let s = halves() + R(20, 14, 124, 46, "fy", "", 4) + T(82, 37, t.sign, { c: "sm b on", max: 110 });
    [50, 114].forEach(x => { s += C(x, 76, 2.5, "fi") + L(x, 76, x - 8, 96, "thin") + L(x, 76, x + 8, 96, "thin") + shoe(x - 17, 106) + shoe(x + 2, 106); });
    s += L(16, 176, 150, 176, "thin") + fig(82, 176, "walk") + cheese(128, 176, .6);
    s += L(170, 176, 304, 176, "thin") + mouse(236, 176) + shoe(222, 155) + shoe(238, 155) + sniff(261, 162);
    return s + T(82, 198, t.comfortL, { c: "sm b cor", max: 140 }) + T(240, 198, t.comfortR, { c: "sm b blu", max: 140 });
  },
  // the cheese shrinking day by day until it's gone; one little person shouting, a mouse already running
  wmShrink(lb) {
    const t = lb.book, ks = [1, .75, .5, .28, 0];
    let s = ks.map((k, i) => { const x = 40 + i * 60;
      return (k ? cheese(x, 74, k) : cheese(x, 74, 1, "", "dash thin faint")) + T(x, 96, t.days[i], { c: "sm mut", max: 56 }); }).join("");
    s += L(16, 196, 304, 196, "thin faint") + fig(52, 196, "walk");
    s += R(86, 112, 130, 46, "fk", "", 8) + P("M100,158 L74,170 L114,158", "fk", "thin") + T(151, 135, t.shrinkSay, { c: "sm b cor", max: 120 });
    s += mouse(262, 196) + L(208, 182, 222, 182, "thin") + L(204, 190, 220, 190, "thin");
    return s + T(266, 150, t.shrinkRun, { c: "sm b blu", max: 80 });
  },
  // the empty store, where the cheese used to be, and the two little people still standing in it
  wmHold(lb) {
    const t = lb.book;
    let s = R(30, 20, 260, 150, "ft", "", 8) + T(160, 44, t.holdKho, { c: "b", max: 200 });
    s += cheese(160, 150, 1.6, "", "dash thin faint") + fig(80, 166, "walk") + fig(240, 166, "walk");
    return s + T(160, 196, t.holdNote, { c: "sm b cor", max: 280 });
  },
  // a little person wondering what they'd do without fear, in front of a dark way they've never taken
  wmFear(lb) {
    const t = lb.book;
    let s = L(16, 170, 304, 170, "thin") + R(16, 16, 148, 48, "fk", "", 10) + C(80, 74, 4, "fk") + C(76, 85, 3, "fk");
    s += T(90, 40, t.fearThink, { c: "sm b", max: 132 }) + fig(70, 170, "walk");
    s += P("M206,170 L206,92 Q244,40 282,92 L282,170 Z", "ft") + T(244, 128, "?", { c: "b mut", size: 28 });
    s += A(96, 138, 196, 138, "dash thin");
    return s + T(70, 194, t.fearOld, { c: "sm b cor", max: 140 }) + T(244, 194, t.fearNew, { c: "sm b blu", max: 130 });
  },
  // fresh, going old, mouldy: a mouse sniffing the one going old
  wmSniff(lb) {
    const t = lb.book;
    let s = cheese(60, 110, 1.3) + cheese(160, 110, 1.3, "ft") + C(150, 100, 2.5, "fi") + C(172, 92, 2, "fi");
    s += cheese(260, 110, 1.3, "fc") + [[248, 102], [262, 96], [272, 88], [244, 92]].map(([x, y]) => C(x, y, 2.5, "fi")).join("");
    s += T(60, 130, t.fresh, { c: "sm b", max: 90 }) + T(160, 130, t.aging, { c: "sm b", max: 90 }) + T(260, 130, t.mold, { c: "sm b cor", max: 90 });
    s += mouse(136, 186) + L(166, 168, 172, 148, "thin") + L(172, 172, 182, 152, "thin");
    return s + T(160, 210, t.sniffNote, { c: "sm b", max: 296 });
  },
  // one stays by the empty store; the other runs off into the maze toward new cheese
  wmLetGo(lb) {
    const t = lb.book;
    let s = halves() + L(16, 170, 150, 170, "thin") + fig(70, 170, "walk") + cheese(120, 170, .8, "", "dash thin faint");
    s += L(176, 40, 304, 40, "thin faint") + L(240, 40, 240, 92, "thin faint");
    s += L(170, 170, 304, 170, "thin") + fig(206, 170, "run") + A(232, 150, 256, 150, "thin") + cheese(282, 170, .8);
    return s + T(82, 196, t.letOld, { c: "sm b cor", max: 140 }) + T(240, 196, t.letNew, { c: "sm b blu", max: 140 });
  },
  // the biggest wall at Cheese Station M, shaped like a wedge of cheese, with the last line on it, and the writer
  wmWall(lb) {
    const t = lb.book;
    let s = P("M30,180 L250,180 L250,40 L30,124 Z", "fy") + C(226, 72, 7, "", "thin on-s") + C(236, 102, 4, "", "thin on-s");
    s += L(76, 106, 214, 106, "thin on-s") + L(44, 122, 214, 122, "thin on-s");
    s += T(140, 154, t.wallHead, { c: "sm b on", max: 200 });
    s += fig(282, 180, "walk") + L(273, 148, 258, 140, "w3");
    return s + T(160, 204, t.wallNote, { c: "sm b", max: 200 });
  },
  // the book's way: the cheese just shrinks by itself; the real way: someone carries it off
  wmWho(lb) {
    const t = lb.book;
    let s = halves() + cheese(80, 140, 1.7, "", "dash thin faint") + cheese(80, 140, 1.1);
    s += fig(206, 170, "walk") + cheese(236, 138, .9) + A(266, 128, 300, 128, "thin") + T(206, 84, t.whoQ, { c: "b blu", size: 20 });
    return s + T(80, 198, t.whoBook, { c: "sm b cor", max: 140 }) + T(240, 198, t.whoReal, { c: "sm b blu", max: 140 });
  },
  // rushing headfirst into a dead end, against sniffing first, then going
  wmCareful(lb) {
    const t = lb.book;
    let s = halves() + L(16, 176, 150, 176, "thin") + R(118, 90, 14, 86, "ft", "thin", 2) + mouse(92, 176);
    s += L(112, 138, 104, 128, "w3 coral-s") + L(120, 134, 122, 120, "w3 coral-s") + L(106, 146, 96, 140, "w3 coral-s");
    s += L(170, 176, 304, 176, "thin") + mouse(214, 176) + sniff(239, 162) + cheese(286, 176, .6);
    return s + T(80, 198, t.carefulRush, { c: "sm b cor", max: 140 }) + T(240, 198, t.carefulSniff, { c: "sm b blu", max: 140 });
  },
  // a real wedge of cheese, against a wedge set on a mousetrap
  wmTrap(lb) {
    const t = lb.book;
    let s = halves() + L(16, 150, 150, 150, "thin") + cheese(80, 150, 1.4);
    s += R(186, 140, 108, 16, "ft", "thin", 3) + C(214, 136, 6, "", "thin") + P("M214,140 L196,104 L250,104 L268,140", "", "w3") + cheese(258, 140, .7);
    s += T(80, 176, t.trapReal, { c: "sm b blu", max: 140 }) + T(240, 176, t.trapBait, { c: "sm b cor", max: 140 });
    return s + T(160, 206, t.trapNote, { c: "sm b halo", max: 296 });
  },
  // I Moved Your Cheese: a mouse inside the maze still chasing cheese; another has broken out and looks back at it
  wmOutside(lb) {
    const t = lb.book;
    let s = L(20, 40, 190, 40) + L(190, 40, 190, 90) + L(190, 124, 190, 170) + L(190, 170, 20, 170) + L(20, 170, 20, 40);
    s += L(196, 94, 204, 98, "thin") + L(198, 116, 206, 112, "thin") + L(194, 104, 202, 106, "thin");
    s += L(20, 80, 90, 80) + L(90, 80, 90, 130) + L(130, 40, 130, 100) + L(60, 130, 60, 170);
    s += mouse(112, 164) + cheese(166, 164, .6);
    s += mouse(262, 170, -1) + T(244, 126, "?", { c: "b blu", size: 26 });
    return s + T(105, 196, t.outIn, { c: "sm mut", max: 170 }) + T(256, 196, t.outOut, { c: "sm b blu", max: 110 });
  },
  // "Who moved my cheese?" and AI answers, holding it, with a dashed way on to a new one
  wmAskAI(lb) {
    const t = lb.book;
    let s = R(14, 22, 140, 52, "fk", "", 10) + P("M50,74 L52,92 L66,74", "fk", "thin") + T(84, 48, t.askQ, { c: "sm b", max: 124 });
    s += L(16, 180, 304, 180, "thin faint") + fig(50, 180, "walk");
    s += R(166, 70, 64, 34, "fb", "", 10) + T(198, 92, t.askA, { c: "b on", size: 18, max: 56 }) + bot(196, 180) + cheese(230, 170, .7);
    s += A(250, 156, 272, 140, "dash thin") + cheese(286, 126, .7, "", "dash thin") + T(286, 100, t.askNew, { c: "sm mut", max: 60 });
    return s + T(160, 206, t.askNote, { c: "sm b", max: 300 });
  },
  // both at once: sniff early beside the new tool; read the rules of whoever moves the cheese
  wmBoth(lb) {
    const t = lb.book;
    let s = halves() + L(16, 150, 150, 150, "thin") + mouse(62, 150) + sniff(87, 136) + bot(130, 150);
    s += R(196, 26, 90, 112, "fk", "", 4) + T(241, 48, t.bothRules, { c: "sm b", max: 80 });
    s += [66, 82, 98, 114].map(y => L(208, y, 274, y, "thin faint")).join("") + C(262, 100, 18, "", "w3") + L(275, 113, 292, 130, "w3");
    s += T(84, 176, t.bothSniff, { c: "sm b blu", max: 140 }) + T(240, 176, t.bothAsk, { c: "sm b blu", max: 140 });
    return s + T(160, 210, t.bothEq, { c: "b halo", max: 200 });
  },
};
