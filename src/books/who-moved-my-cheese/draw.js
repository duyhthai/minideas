// Who Moved My Cheese?: the drawings in its card stack. lb.book holds the book's labels (book.js).
// The cast: the two mice (mouse), the two little people (fig), the cheese (a yellow wedge) and, in the last cards, AI (a blue robot).
import { T, L, C, R, P, EL, A, f1, fig, face } from "../../draw.js";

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
  // the four of them in one dashed outline: four sides of the same reader, each with what it does when things change
  wmFour(lb) {
    const t = lb.book, xs = [52, 124, 206, 272];
    let s = T(160, 22, t.fourTitle, { c: "sm b", max: 280 }) + R(12, 32, 296, 172, "", "dash thin faint", 16);
    s += mouse(52, 130) + mouse(124, 130) + fig(206, 130, "walk") + fig(272, 130, "walk");
    return s + xs.map((x, i) => T(x, 152, t.names[i], { c: "sm b", max: 66 }) + T(x, 176, t.traits[i], { c: "sm " + (i === 2 ? "cor" : "mut"), max: 66 })).join("");
  },
  // the maze, bigger, with the cheese in the middle: what each one stands for
  wmMaze(lb) {
    const t = lb.book;
    let s = R(24, 14, 272, 150, "", "", 6);
    s += [[24, 60, 100, 60], [100, 60, 100, 120], [160, 14, 160, 70], [220, 60, 220, 164], [220, 110, 296, 110], [60, 120, 60, 164]].map(w => L(...w)).join("");
    s += cheese(160, 140, 1.3);
    return s + T(160, 186, t.cheeseIs, { c: "sm b", max: 280 }) + T(160, 206, t.mazeIs, { c: "sm mut", max: 280 });
  },
  // the little people hang up their shoes under their sign; the mice keep theirs on
  wmComfort(lb) {
    const t = lb.book;
    let s = halves() + R(20, 14, 124, 46, "fy", "", 4) + T(82, 37, t.sign, { c: "sm b on", max: 110 });
    [50, 114].forEach(x => { s += C(x, 76, 2.5, "fi") + L(x, 76, x - 8, 96, "thin") + L(x, 76, x + 8, 96, "thin") + shoe(x - 17, 106) + shoe(x + 2, 106); });
    s += L(16, 176, 150, 176, "thin") + fig(82, 176, "walk") + cheese(128, 176, .6);
    s += L(170, 176, 304, 176, "thin") + mouse(236, 176) + shoe(220, 143) + shoe(236, 143) + L(242, 143, 250, 154, "thin") + sniff(261, 162);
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
  // picturing the new cheese before finding it: a little person walking on, the cheese big in a thought bubble
  wmPicture(lb) {
    const t = lb.book;
    let s = L(16, 190, 304, 190, "thin faint") + fig(80, 190, "walk") + C(100, 112, 3, "fk") + C(112, 100, 5, "fk");
    s += R(124, 16, 170, 104, "fk", "", 30) + cheese(209, 90, 1.7);
    return s + A(104, 172, 170, 172, "dash thin") + T(236, 160, t.picNote, { c: "sm b", max: 136 });
  },
  // the foreword's story: annoyed, then the book (a cheese on its cover), then glad to learn something new
  wmShare(lb) {
    const t = lb.book;
    let s = face(70, 80, "down", 28) + R(136, 58, 48, 64, "ft", "", 4) + L(142, 58, 142, 122, "thin") + cheese(162, 104, .6) + face(250, 80, "up", 28);
    s += A(108, 90, 128, 90, "thin") + A(192, 90, 212, 90, "thin");
    s += T(70, 140, t.shareBefore, { c: "sm b cor", max: 120 }) + T(250, 140, t.shareAfter, { c: "sm b blu", max: 120 });
    return s + T(160, 196, t.shareNote, { c: "sm mut", max: 296 });
  },
  // the book's way: the cheese just shrinks by itself; the real way: someone carries it off
  wmWho(lb) {
    const t = lb.book;
    let s = halves() + cheese(80, 140, 1.7, "", "dash thin faint") + cheese(80, 140, 1.1);
    s += fig(206, 170, "walk") + cheese(236, 138, .9) + A(266, 128, 300, 128, "thin") + T(206, 84, t.whoQ, { c: "b blu", size: 20 });
    return s + T(80, 198, t.whoBook, { c: "sm b cor", max: 140 }) + T(240, 198, t.whoReal, { c: "sm b blu", max: 140 });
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
};
