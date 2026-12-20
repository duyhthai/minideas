// Securing a software company: the drawings. Their labels are in en.js and vi.js, under `art`.
// Running example: a small software company drawn as one map (dev laptop, repo, CI/CD, staging, production, customer
// data, an old test server everyone forgot, backups), with the attacker outside on the left. secMap builds up over four
// panels: the attack path, finding the forgotten server, walls between zones, the offline backup. Coral is the attack
// or what goes wrong, mint what holds, yellow the focus.
import { T, L, C, R, P, A, EL, tick } from "../../draw.js";

const onFill = f => (f === "fy" || f === "fc" || f === "fm" || f === "fb" ? "on " : "");
const box = (x, y, w, h, label, fill = "ft", c = "", size = 12) =>
  R(x, y, w, h, fill, c, 6) + T(x + w / 2, y + h / 2 + size * .35, label, { c: onFill(fill) + "sm", size, max: w - 10 });
const db = (cx, y, w, h, fill = "ft") =>
  P(`M${cx - w / 2},${y + 6} L${cx - w / 2},${y + h} A${w / 2},6 0 0 0 ${cx + w / 2},${y + h} L${cx + w / 2},${y + 6}`, fill) + EL(cx, y + 6, w / 2, 6, fill);
const person = (x, y) => C(x, y - 10, 7, "fk") + P(`M${x - 11},${y + 12} Q${x - 11},${y} ${x},${y} Q${x + 11},${y} ${x + 11},${y + 12} Z`, "fk");
const bolt = (x, y, fill = "fc", c = "") => P(`M${x + 2},${y - 16} L${x - 8},${y + 2} L${x - 1},${y + 2} L${x - 4},${y + 16} L${x + 8},${y - 4} L${x + 1},${y - 4} Z`, fill, c);
const cross = (x, y, k = 6) => L(x - k, y - k, x + k, y + k, "coral-s w3") + L(x + k, y - k, x - k, y + k, "coral-s w3");
const num = (n, x, y) => C(x, y, 8, "fy") + T(x, y + 4, String(n), { c: "on b", size: 11 });
const lock = (x, y) => P(`M${x - 4},${y} V${y - 4} a4,4 0 0 1 8,0 V${y}`, "", "thin") + R(x - 7, y, 14, 11, "fk", "thin", 2);
const key = (x, y, c = "") => C(x, y, 6, "fk", c) + L(x + 6, y, x + 26, y, c) + L(x + 20, y, x + 20, y + 6, c) + L(x + 25, y, x + 25, y + 5, c);
const browser = (x, y, w, h, url, urlC) =>
  R(x, y, w, h, "fk", "", 8) + R(x, y, w, 20, "ft", "", 8) + L(x, y + 20, x + w, y + 20, "thin") + T(x + w / 2, y + 15, url, { c: "sm b " + urlC, size: 11.5, max: w - 12 });

export default {
  // 1. The window between a flaw's announcement and the patch, without AI and with it
  secClock(lb) {
    const t = lb.sec;
    const row = (y, title, titleC, atkX, late) => {
      let s = T(28, y - 28, title, { a: "start", c: "b " + titleC, max: 200 }) + L(28, y, 308, y, "thin");
      s += C(50, y, 7, "fy") + T(50, y + 24, t.announced, { c: "sm", max: 84 });
      s += C(204, y, 11, "fm", late ? "dash faint" : "") + (late ? "" : tick(204, y, "on-s")) + T(204, y + 26, t.patched, { c: "sm" + (late ? " mut" : ""), max: 70 });
      s += bolt(atkX, y, late ? "fc" : "ft", late ? "" : "dash");
      s += T(atkX, y + 26, late ? t.exploited : t.closed, { c: "sm b " + (late ? "cor" : "grn"), max: late ? 74 : 68 });
      return s;
    };
    return row(56, t.byHand, "", 274, false) + row(144, t.withAI, "cor", 130, true) + T(160, 208, t.clockCap, { c: "sm mut", max: 300 });
  },

  // 2, 3, 8, 11. One map that builds up: the attack path, the forgotten server, walls between zones, the offline backup
  secMap(lb, step) {
    const t = lb.sec;
    const prodF = step === 4 ? "fc" : "ft", dataF = step === 1 || step === 4 ? "fc" : "ft", oldF = step === 2 ? "fy" : "ft";
    let s = T(34, 24, t.internet, { c: "sm mut", max: 52 });
    s += R(62, 8, 252, 182, "", "dash thin", 10) + T(72, 25, t.company, { a: "start", c: "sm mut", max: 80 });
    if (step === 3) s += R(66, 78, 84, 106, "", "thin dash", 8) + R(158, 78, 152, 106, "", "thin dash", 8) + L(154, 72, 154, 188, "w3");
    s += box(72, 34, 74, 28, t.laptop) + box(156, 34, 64, 28, "repo") + box(230, 34, 74, 28, "CI/CD");
    s += box(72, 84, 74, 28, t.staging) + box(162, 84, 76, 28, "production", prodF);
    s += db(282, 80, 44, 42, dataF) + T(282, 112, t.data, { c: onFill(dataF) + "sm", size: 11, max: 38 });
    s += box(72, 136, 74, 38, t.oldServer, oldF);
    s += box(244, 138, 60, 28, t.backup, step === 4 ? "fm" : "ft");
    if (step === 1 || step === 3) {
      s += person(30, 100) + T(30, 132, t.hacker, { c: "sm cor b", max: 54 }) + A(44, 114, 70, 146, "coral-s", 8);
    }
    if (step === 1) {
      s += A(148, 150, 188, 115, "coral-s", 8) + A(240, 98, 259, 98, "coral-s", 7);
      s += num(1, 38, 156) + num(2, 146, 136) + num(3, 178, 142) + num(4, 250, 80);
      return s + T(160, 208, t.chainCap, { c: "sm b", max: 300 });
    }
    if (step === 2) {
      s += C(30, 152, 14, "fk") + L(20, 162, 10, 174, "w3") + L(46, 152, 70, 154, "thin dash");
      s += T(32, 116, t.outside, { c: "sm", max: 56 }) + A(196, 150, 150, 154, "coral-s thin", 7) + T(200, 140, t.forgot, { c: "sm cor b", max: 80 });
      return s + T(160, 208, t.findCap, { c: "sm mut", max: 300 });
    }
    if (step === 3) {
      s += L(146, 152, 152, 147, "coral-s") + cross(154, 145, 6) + T(109, 128, t.stuck, { c: "sm cor b", max: 76 });
      return s + T(160, 208, t.limitCap, { c: "sm mut", max: 300 });
    }
    s += lock(232, 86) + lock(298, 82) + T(200, 128, t.encrypted, { c: "sm cor b", max: 74 });
    s += L(282, 124, 282, 128, "thin") + L(282, 134, 282, 138, "thin") + T(238, 156, "offline", { a: "end", c: "sm b", size: 11 });
    s += T(274, 180, t.restored, { c: "sm grn b", max: 78 });
    return s + T(160, 208, t.backupCap, { c: "sm mut", max: 300 });
  },

  // 4. Patch order: two questions, four corners
  secPatch(lb) {
    const t = lb.sec;
    let s = T(20, 98, t.exploitedQ, { c: "sm b", rot: -90, max: 150 });
    s += T(68, 62, t.already, { a: "end", c: "sm", max: 30 }) + T(68, 142, t.notYet, { a: "end", c: "sm", max: 30 });
    s += R(76, 18, 114, 78, "", "thin dash", 8) + R(194, 18, 114, 78, "fy", "", 8) + R(76, 100, 114, 78, "", "thin dash", 8) + R(194, 100, 114, 78, "", "thin dash", 8);
    s += T(133, 62, t.soon, { c: "b mut", max: 100 }) + T(251, 144, t.soon, { c: "b mut", max: 100 });
    s += T(251, 40, t.now, { c: "on b", max: 100 }) + R(219, 52, 64, 28, "fk", "thin", 6) + T(251, 71, "VPN", { c: "b", size: 13 });
    s += T(133, 118, t.later, { c: "b", max: 100 }) + R(86, 126, 94, 46, "fk", "thin", 6) + T(133, 143, t.build, { size: 11, max: 84 }) + T(133, 166, t.cvss, { c: "sm cor b", size: 11 });
    s += T(133, 194, t.no, { c: "sm", max: 60 }) + T(251, 194, t.yes, { c: "sm", max: 60 });
    return s + T(192, 213, t.internetQ, { c: "sm b", max: 220 });
  },

  // 5. A stolen password stops at the second step
  secMfa(lb) {
    const t = lb.sec;
    let s = person(36, 86) + T(36, 118, t.hacker, { c: "sm cor b", max: 58 });
    s += R(8, 132, 58, 24, "fc", "", 6) + T(37, 149, "******", { c: "on b", size: 13 }) + A(68, 140, 110, 80, "coral-s", 8);
    s += R(102, 18, 118, 176, "fk", "", 10) + T(161, 38, t.signIn, { c: "b", max: 100 });
    s += T(112, 57, t.password, { a: "start", c: "sm mut", size: 11, max: 90 }) + R(112, 62, 98, 26, "ft", "thin", 6) + T(146, 80, "******", { size: 13 }) + tick(194, 74);
    s += R(112, 100, 98, 42, "fy", "", 6) + T(161, 125, t.step2, { c: "on sm", size: 12, max: 86 });
    s += R(112, 154, 98, 26, "fc", "", 6) + T(161, 172, t.blocked, { c: "on b", size: 13, max: 86 });
    s += A(212, 121, 244, 100, "thin dash", 7);
    s += R(246, 36, 62, 104, "fk", "", 9) + L(268, 44, 286, 44, "thin") + T(277, 80, t.isItYou, { size: 11, max: 54 });
    s += R(256, 104, 42, 22, "fc", "", 6) + T(277, 119, t.no, { c: "on b", size: 11, max: 38 });
    s += person(277, 170);
    return s + T(160, 211, t.mfaCap, { c: "sm mut", max: 300 });
  },

  // 6. A one-time code typed into a fake page gets replayed; a passkey stays silent there
  secPasskey(lb) {
    const t = lb.sec;
    let s = L(160, 12, 160, 196, "dash thin faint");
    s += T(80, 22, t.otpSide, { c: "b cor", max: 140 });
    s += browser(16, 34, 128, 64, "githuh.com", "cor") + R(40, 64, 80, 24, "ft", "thin", 6) + T(80, 81, "482 913", { c: "b", size: 13 });
    s += A(70, 100, 46, 126, "coral-s", 8) + person(40, 148) + T(40, 174, t.hacker, { c: "sm cor b", max: 60 });
    s += A(56, 148, 90, 148, "coral-s", 8) + R(92, 136, 60, 24, "ft", "thin", 6) + T(122, 152, t.realSite, { size: 11, max: 52 });
    s += T(80, 202, t.otpCap, { c: "sm cor", max: 148 });
    s += T(240, 22, t.pkSide, { c: "b blu", max: 140 });
    s += browser(176, 34, 128, 64, "githuh.com", "cor") + key(206, 76, "faint") + T(266, 80, t.noAnswer, { c: "sm mut", max: 64 });
    s += browser(176, 110, 128, 56, "github.com", "blu") + key(206, 146) + C(270, 146, 11, "fm") + tick(270, 146, "on-s");
    return s + T(240, 202, t.pkCap, { c: "sm b blu", max: 148 });
  },

  // 7. A deleted key still sits in the git history; the vault keeps it out of the code
  secSecret(lb) {
    const t = lb.sec;
    let s = L(160, 12, 160, 196, "dash thin faint");
    s += T(80, 22, t.inCode, { c: "b cor", max: 140 });
    s += R(12, 34, 136, 128, "fk", "", 8) + R(12, 34, 136, 22, "ft", "", 8) + L(12, 56, 148, 56, "thin") + T(80, 50, "git log", { c: "sm b mut", size: 11 });
    s += T(22, 80, "b7c", { a: "start", c: "sm mut", size: 11 }) + T(50, 80, t.delKey, { a: "start", size: 12, max: 92 });
    s += T(22, 108, "a1f", { a: "start", c: "sm mut", size: 11 }) + T(50, 108, t.addConfig, { a: "start", size: 12, max: 92 });
    s += R(20, 118, 120, 26, "fc", "", 4) + T(80, 135, 'AWS_KEY="AKIA…"', { c: "on", size: 11, max: 110 });
    s += T(80, 186, t.stillThere, { c: "sm cor b", max: 144 });
    s += T(240, 22, t.inVault, { c: "b blu", max: 140 });
    s += R(198, 36, 84, 70, "fb", "", 8) + C(240, 71, 18, "fk") + L(240, 57, 240, 85, "thin") + L(226, 71, 254, 71, "thin") + C(240, 71, 3, "fi");
    s += T(240, 122, "secrets manager", { c: "sm", max: 130 }) + A(240, 128, 240, 146, "thin", 7);
    s += R(176, 148, 128, 26, "ft", "thin", 6) + T(240, 165, "env.DB_PASSWORD", { size: 11, max: 118 });
    return s + T(240, 194, t.rotate, { c: "sm b blu", max: 140 });
  },

  // 9. Every pull request passes the same security checks before it merges
  secPipeline(lb) {
    const t = lb.sec;
    let s = R(8, 56, 76, 26, "fk", "thin", 6) + T(46, 74, "PR #212", { size: 13 }) + R(8, 128, 76, 26, "fk", "thin", 6) + T(46, 146, "PR #213", { size: 13 });
    s += A(86, 69, 112, 69, "thin", 7) + A(86, 141, 112, 141, "thin", 7);
    s += R(114, 20, 92, 168, "fk", "", 10) + R(114, 20, 92, 26, "ft", "", 10) + L(114, 46, 206, 46, "thin") + T(160, 38, "CI/CD", { c: "sm b" });
    [t.libs, t.secrets, t.bugs].forEach((l, i) => { const y = 76 + i * 38; s += R(122, y - 14, 76, 26, "ft", "thin", 6) + T(160, y + 4, l, { size: 11.5, max: 68 }); });
    s += A(208, 69, 234, 69, "thin", 7) + R(236, 56, 74, 26, "fm", "", 6) + T(273, 74, "merge", { c: "on b", size: 13 });
    s += A(208, 141, 234, 141, "thin", 7) + R(236, 122, 74, 38, "fc", "", 6) + T(273, 145, t.blockedKey, { c: "on b", size: 11.5, max: 66 });
    return s + T(160, 208, t.pipeCap, { c: "sm mut", max: 300 });
  },

  // 10. At 3 a.m. the machine responds first, then pages a person
  secRespond(lb) {
    const t = lb.sec;
    let s = C(40, 52, 20, "fk") + L(40, 52, 40, 38, "w3") + L(40, 52, 52, 52, "w3") + C(40, 52, 2, "fi") + T(40, 92, "3:00", { c: "b", size: 14 });
    s += R(76, 28, 100, 46, "fc", "", 8) + T(126, 55, t.alert, { c: "on sm", size: 12, max: 88 });
    s += A(126, 76, 126, 98, "thin", 7) + R(86, 100, 80, 30, "fb", "", 8) + T(126, 120, t.auto, { c: "on b", size: 13, max: 70 });
    s += T(252, 62, "3:01", { c: "sm mut", size: 11 });
    s += A(168, 108, 192, 88, "thin", 7) + R(194, 70, 116, 30, "fm", "", 6) + T(252, 90, t.revoke, { c: "on sm", size: 12, max: 104 });
    s += A(168, 122, 192, 140, "thin", 7) + R(194, 126, 116, 30, "fm", "", 6) + T(252, 146, t.isolate, { c: "on sm", size: 12, max: 104 });
    s += A(126, 132, 126, 154, "thin", 7) + R(76, 156, 100, 28, "fk", "thin", 6) + T(126, 175, t.page, { size: 12, max: 90 }) + T(66, 175, "3:05", { a: "end", c: "sm mut", size: 11 });
    return s + T(160, 208, t.respondCap, { c: "sm mut", max: 300 });
  },
};
