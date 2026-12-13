// Transactional outbox: the drawings. Their labels are in en.js and vi.js, under `art`.
// Running example: food order 418 (Lan in Vietnamese, Anna in English) on its way through Order, Payment, Restaurant,
// Dispatch and Notification. A database is a cylinder, the message broker a box of envelopes. obxFlow builds up over
// four panels: the outbox write, polling, CDC, a duplicate. Yellow is the focus, coral what goes wrong, mint what's done.
import { T, L, C, R, P, A, EL, env, tick, fig, head } from "../../draw.js";

const db = (cx, y, w = 60, h = 46, fill = "ft", c = "") =>
  P(`M${cx - w / 2},${y + 6} L${cx - w / 2},${y + h} A${w / 2},6 0 0 0 ${cx + w / 2},${y + h} L${cx + w / 2},${y + 6}`, fill, c) + EL(cx, y + 6, w / 2, 6, fill, c);
const broker = (x, y, w = 64, h = 36, c = "") => {
  let s = R(x, y, w, h, "ft", c, 6);
  const cw = (w - 16) / 3;
  for (let i = 0; i < 3; i++) s += env(x + 8 + i * cw, y + 9, cw - 4, h - 18);
  return s;
};
const bolt = (x, y) => P(`M${x + 2},${y - 16} L${x - 8},${y + 2} L${x - 1},${y + 2} L${x - 4},${y + 16} L${x + 8},${y - 4} L${x + 1},${y - 4} Z`, "fc");
const cross = (x, y, k = 6) => L(x - k, y - k, x + k, y + k, "coral-s w3") + L(x + k, y - k, x - k, y + k, "coral-s w3");
const clock = (x, y, r = 11) => C(x, y, r, "fk") + L(x, y, x, y - r * .65, "w3") + L(x, y, x + r * .5, y, "thin");

export default {
  // 1. The dual write goes wrong: saved, then the crash before the event
  obxCrash(lb) {
    const t = lb.obx;
    let s = T(46, 72, t.order418, { c: "sm mut", max: 70 }) + R(12, 84, 68, 44, "ft", "", 6) + T(46, 111, "Order", { c: "b", size: 14 });
    s += A(82, 94, 120, 52, "thin") + T(90, 64, t.save, { c: "sm halo", max: 60 });
    s += db(152, 14, 58, 44) + T(152, 76, "database", { c: "sm b" }) + R(122, 84, 60, 20, "fm", "", 6) + T(152, 98, t.saved, { c: "on sm", size: 11.5, max: 52 });
    s += A(82, 118, 120, 148, "thin dash") + bolt(100, 134) + T(66, 160, t.send, { c: "sm halo", max: 80 });
    s += broker(120, 132, 64, 36) + T(152, 184, "broker", { c: "sm b" });
    ["Payment", "Restaurant", "Dispatch", "Notification"].forEach((n, i) => {
      const y = 18 + i * 42;
      s += R(218, y, 94, 30, "", "dash", 6) + T(265, y + 20, n, { c: "sm", max: 84 }) + T(206, y + 21, "?", { c: "cor b" });
    });
    return s + T(160, 210, t.crashCap, { c: "sm cor b", max: 300 });
  },

  // 2. Swapping the order breaks the other way, and one transaction can't span both systems
  obxDual(lb) {
    const t = lb.obx;
    let s = L(160, 12, 160, 186, "dash thin faint");
    s += T(80, 22, t.sendFirst, { c: "b cor", max: 146 });
    s += broker(12, 40, 60, 32) + T(42, 88, t.sent, { c: "sm", max: 70 }) + tick(80, 56);
    s += db(122, 36, 50, 38) + cross(122, 62) + T(122, 92, t.notSaved, { c: "sm cor", max: 72 });
    s += fig(46, 178, "bike") + T(116, 150, t.where, { c: "sm", max: 74 });
    s += T(240, 22, t.oneTx, { c: "b", max: 146 });
    s += R(174, 40, 136, 80, "", "dash", 10) + db(206, 50, 46, 38) + T(206, 108, "database", { c: "sm", size: 11 });
    s += broker(244, 56, 54, 30) + T(271, 108, "broker", { c: "sm", size: 11 }) + cross(242, 40, 7);
    s += T(240, 148, t.twoSys, { c: "sm cor", max: 146 });
    return s + T(160, 208, t.dualCap, { c: "sm b", max: 300 });
  },

  // 3–5, 7. One picture that builds up: the outbox write, polling, CDC, a duplicate
  obxFlow(lb, step) {
    const t = lb.obx, on = c => c === "fy" || c === "fc" || c === "fm" ? "on " : "";
    const pale = step === 1 ? "dash faint" : "";
    let s = R(6, 90, 54, 38, "ft", "", 6) + T(33, 114, "Order", { c: "sm b", size: 13 }) + A(62, 109, 78, 109, "thin", 7);
    s += db(130, 18, 104, 166) + T(130, 44, "database", { c: "sm b" });
    const ordF = step === 1 ? "fy" : "fk", outF = step === 1 || step === 4 ? "fy" : "fk";
    s += R(86, 54, 88, 38, ordF, "", 4) + T(130, 69, "orders", { c: on(ordF) + "sm", size: 11 }) + T(130, 85, t.row418, { c: on(ordF), size: 12, max: 80 });
    s += R(86, 100, 88, 40, outF, "", 4) + T(130, 114, "outbox", { c: on(outF) + "sm b", size: 11 }) + env(92, 120, 20, 14) + T(142, 132, "OrderPlaced", { c: on(outF), size: 11, max: 58 });
    if (step === 1) s += R(80, 49, 100, 97, "", "dash", 8);
    if (step === 3) s += A(130, 141, 130, 153, "thin", 5) + R(86, 155, 88, 22, "fy", "", 4) + T(130, 170, "WAL / binlog", { c: "on", size: 11, max: 80 });
    const relF = step === 2 || step === 3 ? "fy" : "ft";
    s += R(194, 96, 56, 36, relF, pale, 6) + T(222, 119, t.relay, { c: on(relF) + "sm b", size: 12, max: 50 });
    s += broker(258, 24, 56, 40, pale) + T(286, 16, "broker", { c: "sm b" + (step === 1 ? " mut" : "") });
    const payF = step === 4 ? "fc" : "ft";
    s += A(252, 106, 268, 70, "thin " + pale, 7) + A(300, 86, 300, 146, "thin " + pale, 7);
    s += R(258, 150, 56, 32, payF, pale, 6) + T(286, 171, "Payment", { c: on(payF) + "sm b", size: 11.5, max: 50 });
    if (step === 2) {
      s += A(192, 110, 176, 116, "thin", 7) + T(222, 70, t.ask, { c: "sm", size: 11.5, max: 62 });
      s += clock(222, 156) + T(222, 182, t.everySec, { c: "sm mut", size: 11, max: 66 });
    }
    if (step === 3) s += A(176, 166, 204, 134, "thin", 7);
    if (step === 4) {
      s += bolt(250, 92) + env(262, 96, 26, 16) + env(262, 120, 26, 16);
      s += T(222, 160, t.twice, { c: "sm cor b", max: 62 });
    }
    return s + T(160, 210, t[`flowCap${step}`], { c: "sm mut", max: 304 });
  },

  // 6. The price of CDC: the same pipeline twice (the polling relay asks the outbox, as in 4; the log feeds Debezium, as in 5), a relay you write against Debezium, one more system to run (the broker is there either way)
  obxDebezium(lb) {
    const t = lb.obx;
    const row = (y, name, src, relay, relayF, under, brokerName) =>
      T(12, y - 14, name, { a: "start", c: "b", max: 140 }) +
      db(48, y - 6, 80, 46) + R(16, y + 10, 64, 20, relayF === "fy" ? "fy" : "fk", "", 4) + T(48, y + 24, src, { c: (relayF === "fy" ? "on " : "") + "sm", size: 10.5, max: 58 }) +
      T(48, y + 56, "database", { c: "sm", size: 11 }) + (relayF === "fy" ? A(82, y + 20, 104, y + 20, "thin", 6) : A(106, y + 20, 84, y + 20, "thin", 6)) +
      R(108, y + 4, 84, 32, relayF, "", 6) + T(150, y + 25, relay, { c: (relayF === "fy" ? "on " : "") + "sm b", size: 12, max: 76 }) +
      T(150, y + 50, under, { c: "sm mut", size: 11, max: 90 }) + A(194, y + 20, 236, y + 20, "thin", 7) +
      broker(240, y + 2, 64, 36) + T(272, y + 50, brokerName, { c: "sm", size: 11 });
    let s = row(36, t.pollSide, "outbox", t.relay, "ft", t.yourCode, "broker");
    s += R(100, 130, 100, 68, "", "dash", 8) + T(150, 214, t.moreSys, { c: "sm b", max: 220 });
    return s + row(140, t.cdcSide, "WAL / binlog", "Debezium", "fy", t.readyMade, "Kafka");
  },

  // 8. The inbox: the same event twice, charged once
  obxInbox(lb) {
    const t = lb.obx;
    let s = env(12, 24, 32, 22) + T(54, 40, "#e5b2 · " + t.first, { a: "start", c: "sm", max: 100 });
    s += A(160, 35, 218, 35, "thin", 7) + R(222, 22, 92, 28, "fm", "", 6) + T(268, 41, t.charge, { c: "on sm", max: 82 });
    s += A(28, 50, 70, 84, "thin", 7);
    s += R(70, 82, 180, 62, "fy", "", 6) + T(160, 100, t.inboxHead, { c: "on sm b", max: 166 }) + L(80, 108, 240, 108, "thin on-s");
    s += T(112, 130, "#e5b2", { c: "on", size: 13 }) + tick(168, 126, "on-s") + T(208, 130, t.handled, { c: "on sm", max: 64 });
    s += env(12, 164, 32, 22) + T(54, 180, "#e5b2 · " + t.second, { a: "start", c: "sm", max: 100 });
    s += A(28, 162, 70, 136, "thin dash", 7) + T(78, 156, t.already, { a: "start", c: "sm", size: 11, max: 70 });
    s += A(160, 175, 218, 175, "thin", 7) + R(222, 162, 92, 28, "ft", "", 6) + T(268, 181, t.skip, { c: "sm b", max: 82 });
    return s + T(160, 212, t.inboxCap, { c: "sm mut", max: 300 });
  },


  // 9. A saga: the restaurant is sold out, so the earlier step is undone
  obxSaga(lb) {
    const t = lb.obx;
    const box = (x, name, fill, status, c = "") => R(x, 26, 92, 48, fill, c, 6) + T(x + 46, 46, name, { c: (fill === "ft" || !fill ? "" : "on ") + "sm b", size: 12.5, max: 84 }) +
      T(x + 46, 64, status, { c: (fill === "ft" || !fill ? "mut " : "on ") + "sm", size: 11.5, max: 84 });
    let s = box(8, "Payment", "fm", t.paid) + box(114, "Restaurant", "fc", t.soldOut) + box(220, "Dispatch", "", t.notNeeded, "dash faint");
    s += A(102, 50, 112, 50, "thin", 7) + A(208, 50, 218, 50, "thin dash faint", 7);
    s += P("M160,76 Q110,128 60,84", "", "thin dash") + head(56, 80, Math.atan2(-44, -50));
    s += T(110, 120, t.refund, { c: "sm b halo", max: 80 });
    s += A(54, 96, 54, 140, "thin dash", 7) + R(8, 144, 96, 32, "ft", "", 6) + T(56, 165, "Notification", { c: "sm b", size: 11.5, max: 86 });
    s += A(108, 160, 126, 160, "thin", 7) + T(212, 160, t.notify, { c: "sm", max: 170 });
    return s + T(160, 208, t.sagaCap, { c: "sm mut", max: 300 });
  },

  // 10. Each stage of the saga keeps its own outbox and inbox
  obxSagaBoxes(lb) {
    const t = lb.obx;
    const col = (x, name, row, rows) => {
      let s = R(x, 14, 110, 172, "", "dash", 10) + T(x + 55, 34, name, { c: "b", size: 14, max: 100 });
      s += R(x + 8, 46, 94, 30, "fk", "", 4) + T(x + 55, 66, row, { size: 12, max: 86 });
      rows.forEach(([label, y, fill]) => { s += R(x + 8, y, 94, 30, fill, "", 4) + T(x + 55, y + 20, label, { c: (fill === "fy" ? "on " : "") + "sm b", size: 12 }); });
      return s;
    };
    let s = col(8, "Payment", t.paidRow, [["outbox", 92, "fy"], ["inbox", 136, "ft"]]);
    s += col(202, "Restaurant", t.soldRow, [["inbox", 92, "ft"], ["outbox", 136, "fy"]]);
    s += A(110, 107, 210, 107, "thin", 7) + env(146, 82, 28, 18) + T(160, 126, t.paid, { c: "sm", size: 11, max: 80 });
    s += A(210, 151, 110, 151, "thin", 7) + env(146, 160, 28, 18) + T(160, 196, t.soldOut, { c: "sm", size: 11, max: 80 });
    return s + T(160, 212, t.sagaBoxCap, { c: "sm mut", max: 300 });
  },

  // 11. When not to bother: GPS pings against orders and money
  obxGps(lb) {
    const t = lb.obx;
    let s = L(160, 12, 160, 186, "dash thin faint");
    s += T(80, 24, t.gps, { c: "b", max: 146 }) + fig(36, 116, "bike");
    [[70, 92], [88, 84], [106, 78], [124, 74], [142, 72]].forEach(([x, y], i) => { s += i === 2 ? cross(x, y, 4) : C(x, y, 4, "fb"); });
    s += T(80, 146, t.gpsLose, { c: "sm mut", max: 146 }) + T(80, 180, t.direct, { c: "sm b", max: 140 });
    s += T(240, 24, t.money, { c: "b", max: 146 }) + env(178, 54, 40, 28) + T(198, 98, t.order418, { c: "sm", size: 11.5, max: 60 });
    s += A(222, 68, 248, 68, "thin", 7) + R(252, 52, 60, 32, "fy", "", 6) + T(282, 73, "outbox", { c: "on sm b", size: 12 });
    s += T(240, 146, t.moneyLose, { c: "sm mut", max: 146 }) + T(240, 180, t.useOutbox, { c: "sm b", max: 140 });
    return s + T(160, 210, t.gpsCap, { c: "sm b", max: 300 });
  },
};
