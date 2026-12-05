// Software foundations: the drawings. Their labels are in en.js and vi.js, under `art`.
// Rate limiting: the shop's API from Building with Claude (order 418) is the server being protected.
// Yellow marks the limit (a token, a gate); coral is turned away, mint goes through.
// Idempotency: the same shop takes payment for order 418. Yellow marks the idempotency key, coral a second charge.
import { T, L, C, R, P, A } from "../../draw.js";

const server = (x, y, w, h) => {
  let s = R(x, y, w, h, "ft", "", 6);
  for (let i = 1; i <= 3; i++) s += L(x + 9, y + i * h / 4, x + w - 20, y + i * h / 4, "thin") + C(x + w - 11, y + i * h / 4, 3, "fm");
  return s;
};
const bust = (x, y, fill = "fk", k = 1) => C(x, y, 8 * k, fill) + P(`M${x - 13 * k},${y + 22 * k} Q${x - 13 * k},${y + 10 * k} ${x},${y + 10 * k} Q${x + 13 * k},${y + 10 * k} ${x + 13 * k},${y + 22 * k} Z`, fill);
const phone = (x, y, w = 48, h = 84) => R(x, y, w, h, "fk", "", 9) + R(x + 5, y + 10, w - 10, h - 22, "ft", "thin", 4) + C(x + w / 2, y + h - 6, 2.5, "fk");
const cross = (x, y) => L(x - 6, y - 6, x + 6, y + 6, "coral-s w3") + L(x + 6, y - 6, x - 6, y + 6, "coral-s w3");
const clock = (x, y) => C(x, y, 9, "fk") + L(x, y, x, y - 6, "thin") + L(x, y, x + 5, y, "thin");

export default {
  rlFlood(lb) {
    const t = lb.rl;
    let s = R(10, 26, 92, 34, "fc", "", 8) + T(56, 48, t.buggy, { c: "on b", size: 13, max: 80 }) + T(158, 24, t.flood, { c: "sm cor b", max: 104 });
    [70, 84, 98, 112, 126].forEach(y => { s += A(104, 43, 206, y, "thin", 6); });
    s += T(256, 52, t.api, { c: "b", size: 13, max: 92 }) + server(208, 60, 96, 84) + T(256, 162, t.slow, { c: "sm cor b" });
    s += bust(28, 112) + A(46, 124, 204, 134, "thin dash faint", 6) + R(104, 118, 46, 20, "fc", "", 6) + T(127, 132, t.fail, { c: "on sm", size: 11.5, max: 40 });
    s += bust(28, 160) + A(46, 172, 204, 140, "thin dash faint", 6) + R(104, 146, 46, 20, "fc", "", 6) + T(127, 160, t.fail, { c: "on sm", size: 11.5, max: 40 });
    return s + T(160, 206, t.floodCap, { c: "sm mut", max: 300 });
  },
  rlBucket(lb) {
    const t = lb.rl;
    let s = "";
    [70, 100, 130].forEach(y => { s += R(12, y, 74, 22, "ft", "thin", 6) + T(49, y + 15, t.req, { size: 12, max: 64 }); });
    s += A(88, 111, 112, 111, "thin", 7);
    s += T(154, 26, t.refill, { c: "sm b", max: 150 }) + L(154, 34, 154, 44, "thin dash") + C(154, 54, 6, "fy") + A(154, 63, 154, 76, "thin", 6);
    s += P("M114,80 L194,80 L184,158 L124,158 Z", "fk") + C(140, 146, 7, "fy") + C(156, 146, 7, "fy") + C(172, 146, 7, "fy") + C(148, 132, 7, "fy");
    s += T(154, 176, t.cap, { c: "sm mut", max: 90 });
    s += A(196, 100, 228, 80, "thin", 7) + R(222, 60, 94, 32, "fm", "", 8) + T(269, 81, t.pass, { c: "on b", size: 13, max: 82 });
    s += A(196, 132, 228, 150, "thin", 7) + R(230, 132, 82, 44, "fc", "", 8) + T(271, 157, t.empty, { c: "on sm", size: 12, max: 72 });
    return s + T(160, 206, t.bucketCap, { c: "sm mut", max: 300 });
  },
  rlReply(lb) {
    const t = lb.rl;
    let s = R(14, 12, 150, 28, "ft", "thin", 6) + T(24, 31, "GET /orders/418", { a: "start", size: 13, max: 132 }) + A(60, 42, 60, 62, "thin", 6);
    s += R(14, 64, 292, 112, "fk", "", 8) + C(28, 77, 3.5, "fc") + C(40, 77, 3.5, "fy") + C(52, 77, 3.5, "fm") + L(14, 89, 306, 89, "thin");
    s += T(26, 112, "HTTP/1.1 429 Too Many Requests", { a: "start", c: "b", size: 13.5, max: 270 });
    s += R(20, 123, 146, 24, "fy", "", 5) + T(26, 140, "Retry-After: 30", { a: "start", c: "on b", size: 13.5 });
    s += T(26, 165, "X-RateLimit-Remaining: 0", { a: "start", size: 13, max: 270 });
    return s + clock(92, 199) + T(108, 204, t.wait, { a: "start", c: "sm b", max: 190 });
  },
  rlBackoff(lb) {
    const t = lb.rl;
    let s = T(14, 30, t.now, { a: "start", c: "b cor", size: 14, max: 150 }) + L(20, 62, 182, 62, "thin");
    for (let x = 30; x <= 156; x += 18) s += C(x, 62, 6, "fc");
    s += T(244, 67, t.still, { c: "sm cor b", max: 100 }) + L(12, 94, 308, 94, "dash thin faint");
    s += T(14, 122, t.grow, { a: "start", c: "b blu", size: 14, max: 160 }) + A(20, 170, 304, 170, "thin", 6);
    s += P("M30,163 Q45,146 60,163", "", "thin dash") + T(45, 148, "1s", { c: "sm" });
    s += P("M60,163 Q90,140 120,163", "", "thin dash") + T(90, 145, "2s", { c: "sm" });
    s += P("M120,163 Q180,126 240,163", "", "thin dash") + T(180, 138, "4s", { c: "sm" });
    s += C(30, 170, 6, "fc") + C(60, 170, 6, "fc") + C(120, 170, 6, "fc") + C(240, 170, 7, "fm");
    return s + T(240, 196, t.ok, { c: "sm b" });
  },
  rlBoth(lb) {
    const t = lb.rl;
    let s = bust(30, 58, "fk", .8) + bust(30, 98, "fk", .8) + bust(30, 138, "fk", .8) + T(12, 36, t.users, { a: "start", c: "sm mut", max: 70 });
    s += A(50, 108, 80, 108, "thin", 6) + R(85, 72, 14, 72, "fy", "", 4) + T(92, 166, t.youLimit, { c: "sm b", size: 12, max: 84 });
    s += A(102, 108, 126, 108, "thin", 6) + T(167, 66, t.shop, { c: "b", size: 13, max: 90 }) + server(130, 78, 74, 60);
    s += A(206, 108, 218, 108, "thin", 6) + R(219, 72, 14, 72, "fy", "", 4) + T(226, 166, t.theyLimit, { c: "sm b", size: 12, max: 92 });
    s += A(235, 108, 249, 108, "thin", 6) + R(251, 80, 63, 56, "ft", "", 8) + T(282.5, 108, t.outside, { size: 12, max: 56 });
    return s + T(160, 206, t.bothCap, { c: "sm mut", max: 300 });
  },
  /* idempotency */
  idemTwice(lb) {
    const t = lb.idem;
    let s = phone(18, 30, 54, 92) + C(45, 68, 10, "", "thin dash") + T(262, 24, t.shop, { c: "b", size: 13, max: 90 }) + server(222, 32, 82, 84);
    s += T(148, 38, t.pay, { c: "sm b", max: 130 }) + A(78, 46, 218, 46, "thin", 7);
    s += A(218, 70, 80, 70, "thin dash", 7) + cross(148, 70) + T(148, 90, t.lost, { c: "sm cor b", max: 120 });
    s += T(148, 108, t.again, { c: "sm b", max: 130 }) + A(78, 116, 218, 116, "thin", 7);
    s += R(60, 136, 200, 56, "fk", "", 6) + T(72, 152, t.statement, { a: "start", c: "sm mut", max: 176 });
    s += T(72, 169, t.order, { a: "start", size: 13 }) + T(248, 169, t.amount, { a: "end", size: 13 });
    s += R(64, 174, 192, 16, "fc", "", 4) + T(72, 186, t.order, { a: "start", c: "on", size: 13 }) + T(248, 186, t.amount, { a: "end", c: "on b", size: 13 });
    return s + T(160, 210, t.twiceCap, { c: "sm b", max: 300 });
  },
  idemSafe(lb) {
    const t = lb.idem;
    let s = L(160, 12, 160, 190, "dash thin faint");
    s += T(80, 26, t.safe, { c: "b blu", size: 14, max: 140 });
    s += R(26, 46, 60, 92, "ft", "", 4) + L(56, 46, 56, 138, "thin") + C(118, 78, 12, "fy") + P("M112,82 L118,72 L124,82 Z", "fi", "on-s");
    s += T(118, 108, "×3", { c: "b", size: 15 }) + R(22, 150, 116, 26, "fm", "", 8) + T(80, 168, t.oneLift, { c: "on b", size: 13, max: 104 });
    s += T(240, 26, t.unsafe, { c: "b cor", size: 14, max: 140 });
    s += R(184, 46, 112, 26, "ft", "thin", 6) + T(240, 64, t.charge, { size: 13, max: 100 });
    s += R(184, 82, 112, 26, "ft", "thin", 6) + T(240, 100, t.charge, { size: 13, max: 100 });
    s += A(240, 112, 240, 144, "thin", 7) + R(186, 150, 108, 26, "fc", "", 8) + T(240, 168, t.total, { c: "on b", size: 13, max: 96 });
    return s + T(160, 208, t.safeCap, { c: "sm mut", max: 300 });
  },
  idemKey(lb) {
    const t = lb.idem;
    let s = phone(12, 72, 46, 80);
    const card = (y, what, key, fill, tag) => R(92, y, 214, 50, "ft", "thin", 6) + T(104, y + 20, what, { a: "start", size: 13, max: 190 }) +
      R(102, y + 28, 92, 16, fill, "", 4) + T(108, y + 40, key, { a: "start", c: fill === "fy" ? "on b" : "b", size: 12, max: 82 }) + T(296, y + 40, tag, { a: "end", c: "sm mut", max: 96 });
    s += card(10, t.pay418, t.keyA, "fy", t.first) + card(68, t.pay418, t.keyA, "fy", t.retry) + card(126, t.pay419, t.keyB, "fk", t.newOrder);
    s += A(60, 98, 88, 38, "thin", 6) + A(60, 108, 88, 94, "thin", 6) + A(60, 124, 88, 150, "thin", 6);
    return s + T(160, 204, t.keyCap, { c: "sm b", max: 300 });
  },
  idemTable(lb) {
    const t = lb.idem;
    let s = phone(14, 40, 54, 92);
    s += T(109, 58, t.retry, { c: "sm b", max: 76 }) + A(70, 74, 148, 74, "thin", 7) + R(76, 66, 66, 17, "fy", "", 4) + T(109, 78.5, t.keyA, { c: "on b", size: 12, max: 58 });
    s += A(148, 114, 72, 114, "thin", 7) + R(84, 104, 50, 20, "fm", "", 8) + T(109, 118.5, t.paid, { c: "on b", size: 13, max: 42 });
    s += T(109, 147, t.sentBack, { c: "sm", size: 12, max: 82 });
    s += R(150, 12, 166, 132, "ft", "", 8) + T(160, 29, t.shop, { a: "start", c: "b", size: 13, max: 90 }) + C(294, 25, 3, "fm") + C(304, 25, 3, "fm");
    s += R(158, 38, 150, 98, "fk", "", 6) + T(166, 54, t.colKey, { a: "start", c: "sm mut" }) + T(207, 54, t.colResult, { a: "start", c: "sm mut", max: 90 }) + L(158, 60, 308, 60, "thin") + L(200, 44, 200, 132, "thin faint");
    s += R(162, 64, 142, 21, "fy", "", 4) + T(166, 79, "a7f3", { a: "start", c: "on b", size: 13 }) + T(207, 79, t.paid30, { a: "start", c: "on b", size: 13, max: 90 });
    s += T(166, 104, "c91e", { a: "start", size: 13 }) + T(207, 104, t.paid12, { a: "start", size: 13, max: 90 });
    s += T(166, 126, "e5d0", { a: "start", size: 13 }) + T(207, 126, t.failed, { a: "start", size: 13, max: 90 });
    s += A(278, 146, 278, 164, "thin dash faint", 6) + cross(278, 155) + T(266, 159, t.noCharge, { a: "end", c: "sm cor b", max: 100 });
    s += R(250, 166, 56, 26, "ft", "", 5) + L(250, 174, 306, 174, "thin") + T(278, 187, t.card, { size: 12, max: 50 });
    return s + T(160, 210, t.tableCap, { c: "sm b", max: 300 });
  },
  idemRace(lb) {
    const t = lb.idem;
    let s = R(150, 12, 166, 92, "ft", "", 8) + T(160, 29, t.shop, { a: "start", c: "b", size: 13, max: 90 }) + C(294, 25, 3, "fm") + C(304, 25, 3, "fm");
    s += R(158, 38, 150, 56, "fk", "", 6) + T(166, 54, t.colKey, { a: "start", c: "sm mut" }) + T(207, 54, t.colStatus, { a: "start", c: "sm mut", max: 90 }) + L(158, 60, 308, 60, "thin") + L(200, 44, 200, 90, "thin faint");
    s += R(162, 66, 142, 22, "fy", "", 4) + T(166, 81, "a7f3", { a: "start", c: "on b", size: 13 }) + T(207, 81, t.processing, { a: "start", c: "on b", size: 13, max: 90 });
    s += clock(20, 30) + T(36, 35, t.sameMoment, { a: "start", c: "sm b", max: 100 });
    s += R(8, 46, 96, 26, "ft", "thin", 6) + T(56, 64, t.tap1, { size: 13, max: 86 }) + A(104, 59, 160, 75, "thin", 7);
    s += R(8, 96, 96, 26, "ft", "thin", 6) + T(56, 114, t.tap2, { size: 13, max: 86 }) + A(104, 109, 156, 90, "thin", 7) + cross(138, 97);
    s += A(56, 122, 56, 144, "thin", 6) + R(8, 146, 96, 26, "fc", "", 8) + T(56, 164, t.later, { c: "on b", size: 13, max: 86 });
    s += A(278, 106, 278, 146, "thin", 7) + T(266, 130, t.goesOn, { a: "end", c: "sm b", max: 110 });
    s += R(250, 148, 56, 28, "ft", "", 5) + L(250, 156, 306, 156, "thin") + T(278, 171, t.card, { size: 12, max: 50 });
    return s + T(160, 208, t.raceCap, { c: "sm b", max: 300 });
  },
};
