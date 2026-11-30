// Jev: the drawings. Their labels are in en.js and vi.js, under `art`.
// The LLM is a blue brain (slow, writes); Jev is a small yellow box (fast, answers with a number).
// Running example: the shop's support desk from Building with Claude, order 418.
import { T, L, C, R, A, brain } from "../../draw.js";

const jevBox = (cx, cy, w = 56, h = 48, sz = 16) => R(cx - w / 2, cy - h / 2, w, h, "fy", "", 10) + T(cx, cy + sz * .35, "Jev", { c: "on b", size: sz });
const clock = (x, y) => C(x, y, 8, "fk") + L(x, y, x, y - 5, "thin") + L(x, y, x + 4, y, "thin");
const coin = (x, y) => C(x, y, 8, "fc") + T(x, y + 4, "$", { c: "on b", size: 11 });

export default {
  jevLoop(lb) {
    const t = lb.jev;
    let s = "";
    t.qs.forEach((q, i) => {
      const x = 58 + i * 102;
      s += R(x - 46, 16, 92, 28, "ft", "thin", 6) + T(x, 35, q, { size: 13, max: 82 }) + A(x, 46, x, 66, "thin", 7);
      s += brain(x, 96, .5) + T(x, 136, "LLM", { c: "sm b blu" }) + clock(x - 12, 156) + coin(x + 12, 156);
      if (i < 2) s += A(x + 30, 96, x + 72, 96, "thin", 7);
    });
    s += L(262, 168, 262, 180, "thin dash") + L(262, 180, 58, 180, "thin dash") + A(58, 180, 58, 170, "thin dash", 6);
    return s + T(160, 204, t.loopCap, { c: "sm mut", max: 300 });
  },
  jevAsk(lb) {
    const t = lb.jev;
    let s = R(10, 24, 122, 88, "fk", "", 6) + T(71, 68, t.msg, { size: 12.5, max: 108 });
    s += R(26, 128, 90, 30, "ft", "thin", 6) + T(71, 148, t.q, { c: "b", size: 14, max: 80 });
    s += A(134, 70, 164, 88, "thin", 7) + A(118, 143, 164, 116, "thin", 7) + jevBox(198, 102, 60, 56, 18);
    s += A(230, 102, 252, 102, "thin", 7) + R(256, 76, 56, 52, "fb", "", 10) + T(284, 97, t.yes, { c: "on sm", size: 12 }) + T(284, 117, t.pct, { c: "on b", size: 15, max: 48 });
    return s + T(160, 196, t.askCap, { c: "sm mut", max: 300 });
  },
  jevPair(lb) {
    const t = lb.jev;
    let s = L(160, 12, 160, 208, "dash thin faint") + C(160, 110, 13, "fk") + T(160, 116, "+", { c: "b", size: 18 });
    s += T(80, 26, "LLM", { c: "b blu" }) + T(80, 52, t.sys2, { c: "sm mut", max: 138 }) + brain(80, 100, .7);
    s += R(22, 146, 116, 46, "fk", "", 10) + T(80, 169, t.reply, { size: 12, max: 104 });
    s += T(240, 26, "Jev", { c: "b" }) + T(240, 52, t.sys1, { c: "sm mut", max: 138 }) + jevBox(240, 100, 60, 50, 17);
    s += R(196, 146, 88, 46, "fb", "", 10) + T(240, 169, `${t.q}\n${t.pct}`, { c: "on", size: 13, max: 76 });
    return s;
  },
  jevRoute(lb) {
    const t = lb.jev;
    let s = R(8, 80, 96, 52, "fk", "", 8) + T(56, 106, t.where, { size: 12.5, max: 84 }) + A(106, 106, 126, 106, "thin", 7) + jevBox(156, 106, 52, 48, 15);
    s += A(184, 96, 208, 68, "blue-s w3") + A(184, 116, 208, 144, "thin dash faint");
    s += R(212, 34, 102, 50, "fb", "", 10) + T(263, 55, t.fastM, { c: "on b", size: 13, max: 78 }) + T(263, 74, t.fastSub, { c: "on sm", size: 11.5, max: 78 });
    s += R(212, 128, 102, 50, "ft", "dash", 10) + T(263, 149, t.bigM, { c: "b mut", size: 13, max: 78 }) + T(263, 168, t.bigSub, { c: "sm mut", size: 11.5, max: 78 });
    return s + T(160, 206, t.routeCap, { c: "sm mut", max: 300 });
  },
  jevGuard(lb) {
    const t = lb.jev;
    let s = R(8, 40, 124, 30, "ft", "thin", 6) + T(18, 60, "$ npm test", { a: "start", size: 13, max: 108 });
    s += R(8, 140, 124, 30, "ft", "thin", 6) + T(18, 160, "$ rm -rf shop/", { a: "start", size: 13, max: 108 });
    s += A(134, 58, 152, 88, "thin", 7) + A(134, 152, 152, 126, "thin", 7);
    s += R(154, 80, 56, 56, "fy", "", 10) + T(182, 104, "Jev", { c: "on b", size: 15 }) + T(182, 124, t.risky, { c: "on sm", size: 11.5, max: 50 });
    s += A(212, 96, 232, 64, "thin", 7) + R(236, 36, 76, 44, "fm", "", 10) + T(274, 54, t.lowP, { c: "on sm", size: 11.5 }) + T(274, 72, t.run, { c: "on b", size: 13, max: 66 });
    s += A(212, 120, 232, 152, "thin", 7) + R(236, 136, 76, 44, "fc", "", 10) + T(274, 154, t.highP, { c: "on sm", size: 11.5 }) + T(274, 172, t.block, { c: "on b", size: 13, max: 66 });
    return s + T(160, 206, t.guardCap, { c: "sm mut", max: 300 });
  },
};
