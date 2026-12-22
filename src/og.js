// Link-preview images (1200 × 630 PNG) for Facebook, Zalo, LinkedIn, X and chat apps.
// Rendered at build time from the same drawings as the pages, in the light theme: the pencil sketch picture
// (src/sketch.js) with the labels drawn on top.
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { E } from "./draw.js";
import { sketchDocument, sketchShapes, sketchLabels } from "./sketch.js";

const FONT_DIR = join(dirname(fileURLToPath(import.meta.url)), "fonts");
const FONTS = ["PatrickHand-Regular", "Lexend-Regular", "Lexend-Bold", "BricolageGrotesque-ExtraBold", "NotoSans-Symbols", "NotoSansMath-Symbols"]
  .map(f => join(FONT_DIR, f + ".ttf"));

// Characters the site's fonts lack: Greek letters, ∂ and other maths signs, small raised and lowered letters (x⁽ⁱ⁾, wⱼ).
// Browsers borrow just those from another font, but the renderer switches the whole label to another font, which
// drops them too. So each goes in a <tspan> set in a fallback font: Noto Sans, or Noto Sans Math for the signs in MATH,
// both cut down to these characters with fontTools (Noto Sans first fixed at Regular: it's a variable font). HAND is
// what Patrick Hand (the drawings) lacks, BODY what Lexend or Bricolage Grotesque (titles, a card's text) lack. A new
// character goes into the fallback font that has it and into these lists.
const MATH = "∂∇√∑∏∞≤≥≠∈∉∫±∓⋅∘≡∝∀∃";
const HAND = "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨαβγδεζηθικνξορςστυφχψωⁱ⁺⁻⁼⁽⁾₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₔₕₖₗₘₙₚₛₜⱼᶻᵀᵢᵣᵤᵥ∂∇∏∈∉∓⋅∘≡∝∀∃";
const BODY = "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξορςστυφχψωⁱ⁺⁻⁼⁽⁾ⁿ₊₋₌₍₎ₐₑₒₓₔₕₖₗₘₙₚₛₜⱼᶻᵀᵢᵣᵤᵥ∇∈∉∓⋅∘≡∝∀∃";
const fallback = (markup, lacks) => markup.replace(new RegExp(`[${lacks}]`, "gu"),
  ch => `<tspan style="font-family:'${MATH.includes(ch) ? "Noto Sans Math" : "Noto Sans"}'">${ch}</tspan>`);

// Light-theme colors from assets/style.css, written out because the renderer has no CSS variables. art and
// sketchInk are the drawings' paper and pencil.
const C = { paper: "#edf0f6", card: "#ffffff", art: "#fbf9f3", ink: "#1c2333", ink2: "#56607a", line: "#d8deea", blue: "#2f58d6", coral: "#d4462c", green: "#0f6e50",
  sketchInk: "#2c3038" };
const DRAWING_CSS = `
.s{fill:none;stroke:${C.ink};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;filter:url(#rough)}
.sf{stroke:${C.ink};stroke-width:2.4;stroke-linejoin:round;filter:url(#rough)}
.head{fill:${C.ink};stroke:${C.ink};stroke-width:1.5;stroke-linejoin:round}
.fb{fill:#8da6ff}.fy{fill:#ffc531}.fm{fill:#5ccca8}.fc{fill:#ff8a72}.ft{fill:#e1e7f6}.fk{fill:#ffffff}.fi{fill:${C.ink}}
.thin{stroke-width:1.5}.w3{stroke-width:3.2}.dash{stroke-dasharray:5 6}.faint{opacity:.28}
.grid{stroke:${C.ink2};stroke-width:1;opacity:.5}
.blue-s{stroke:${C.blue}}.head.blue-s{fill:${C.blue}}.coral-s{stroke:${C.coral}}.head.coral-s{fill:${C.coral}}
.sq{fill:${C.coral};fill-opacity:.2;stroke:${C.coral};stroke-width:1.4}
.lbl{font-family:"Patrick Hand";font-size:15px;fill:${C.sketchInk}}
.lbl.on{fill:${C.ink}}.lbl.mut{fill:${C.ink2}}.lbl.cor{fill:${C.coral}}.lbl.blu{fill:${C.blue}}.lbl.grn{fill:${C.green}}
.lbl.halo{paint-order:stroke;stroke:${C.art};stroke-width:5px;stroke-linejoin:round}
.mark{fill:none;stroke:${C.sketchInk};stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.mark.on{stroke:${C.ink}}.mark.mut{stroke:${C.ink2}}.mark.cor{stroke:${C.coral}}.mark.blu{stroke:${C.blue}}.mark.grn{stroke:${C.green}}`;

// Greedy word wrap by estimated character width; the last line gets "…" if the text runs over. Non-breaking spaces hold words together.
function wrap(text, perLine, maxLines) {
  const lines = [];
  let line = "";
  for (const word of String(text).split(/[ \t\n]+/)) {
    if (line && (line + " " + word).length > perLine) { lines.push(line); line = word; }
    else line = line ? line + " " + word : word;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[\s,.;:]*\S*$/, "") + "…";
  }
  return lines;
}

// Patrick Hand has no arrow glyphs, and the renderer switches the whole label to another font
// when one character is missing (browsers fall back per character). Draw arrows as ASCII here.
const withArrows = svg => svg.replace(/→/g, "->").replace(/←/g, "&lt;-");

const ROUGH = `<filter id="rough" filterUnits="userSpaceOnUse" x="-20" y="-20" width="360" height="260">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/>
    <feDisplacementMap in="SourceGraphic" scale="1.8"/>
  </filter>`;

// The part of a 320 × 220 drawing that has something on it, as a viewBox, so a tile can show the drawing larger.
// A margin covers strokes, and a sparse drawing keeps at least 220 × 150 so it isn't blown up.
export function drawingViewBox(drawing, pad = 8, minW = 220, minH = 150) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220"><defs>${ROUGH}<style>${DRAWING_CSS}</style></defs>${withArrows(drawing)}</svg>`;
  const b = new Resvg(svg, { font: { fontFiles: FONTS.slice(0, 1), loadSystemFonts: false, defaultFontFamily: "Patrick Hand" } }).getBBox();
  if (!b) return "0 0 320 220";
  // grow [lo, hi] to at least min around its centre, then slide it back inside [0, max]
  const span = (lo, hi, min, max) => {
    const w = Math.min(max, Math.max(hi - lo, min)), a = Math.min(Math.max(0, (lo + hi - w) / 2), max - w);
    return [Math.round(a), Math.round(w)];
  };
  const [x, w] = span(b.x - pad, b.x + b.width + pad, minW, 320), [y, h] = span(b.y - pad, b.y + b.height + pad, minH, 220);
  return `${x} ${y} ${w} ${h}`;
}

// A drawing as a pencil sketch (light theme) with its labels on top, filling a w × h box at x, y.
function sketchPanel(drawing, x, y, w, h, id) {
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.round(w / 28)}"/></clipPath>
<image x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#${id})" href="data:image/svg+xml;base64,${Buffer.from(sketchDocument(sketchShapes(drawing || ""), "light")).toString("base64")}"/>
<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 320 220">${fallback(withArrows(sketchLabels(drawing || "")), HAND)}</svg>`;
}

// Facebook's phone app sometimes crops a preview to the square in its middle (x 285–915), so everything that matters
// sits in a centred column inside it; the sides only carry decoration: a fanned stack of cards on each side, in the
// header logo's style, faint enough to stay out of the way.
const CX = 600, COL = 580;
function sideStacks() {
  const card = (x, y, rot, fill, front) => `<g transform="rotate(${rot} ${x} ${y})">
<rect x="${x - 70}" y="${y - 200}" width="140" height="200" rx="16" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>${!front ? "" :
    `<rect x="${x - 52}" y="${y - 182}" width="104" height="78" rx="9" fill="#ffc531" stroke="${C.ink}" stroke-width="2"/>` +
    [0, 1, 2].map(i => `<line x1="${x - 52}" y1="${y - 82 + i * 22}" x2="${x + 52 - (i === 2) * 38}" y2="${y - 82 + i * 22}" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>`).join("")}</g>`;
  const stack = (x, y, dir) => card(x, y, dir * 16, "#8da6ff") + card(x, y, dir * 8, "#5ccca8") + card(x, y, 0, "#ffffff", true);
  return `<g opacity=".38">${stack(150, 450, -1)}${stack(1050, 450, 1)}</g>`;
}

// A photo, uncropped and centred, scaled to fit a w × h box at the given top, with rounded corners.
function photoPanel({ file, width, height }, top, boxW, boxH) {
  const k = Math.min(boxW / width, boxH / height), w = Math.round(width * k), h = Math.round(height * k);
  const x = Math.round(CX - w / 2), y = Math.round(top + (boxH - h) / 2);
  const data = `data:image/jpeg;base64,${readFileSync(file).toString("base64")}`;
  return `<clipPath id="ph"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/></clipPath>
<image href="${data}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#ph)" preserveAspectRatio="xMidYMid meet"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="none" stroke="${C.line}" stroke-width="2"/>`;
}

// A book's cover, tilted, with its first drawing on a card in front, so a shared link shows there are drawings
// to look at, not only a book. The card stays on top (its labels must stay readable) and the cover's title in view:
// the card covers at most a third of the cover's width, or half when the card sits low enough to leave the cover's
// top clear (a short title leaves the room). A cover too wide for that shrinks.
function coverAndCard({ file, width, height }, drawing, top, boxH) {
  const h = Math.min(Math.round(boxH * .88), 270), w = Math.round(h * 320 / 220), pad = Math.round(h / 24), rx = Math.round(h / 12);
  const room = COL - 24 - w; // the tilts add about 12px on each side
  let ch = Math.min(boxH, 340), cw = Math.round(ch * width / height);
  const dy = top + boxH - h - 6, share = dy - top >= ch * .3 ? 1 / 2 : 1 / 3;
  if (cw * (1 - share) > room) { cw = Math.round(room / (1 - share)); ch = Math.round(cw * height / width); }
  const overlap = Math.max(60, cw - room), x = Math.round(CX - (cw + w - overlap) / 2), y = top, dx = x + cw - overlap;
  const data = `data:image/jpeg;base64,${readFileSync(file).toString("base64")}`;
  return `<g transform="rotate(-4 ${x + cw / 2} ${y + ch / 2})">
<clipPath id="ph"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12"/></clipPath>
<image href="${data}" x="${x}" y="${y}" width="${cw}" height="${ch}" clip-path="url(#ph)" preserveAspectRatio="xMidYMid slice"/>
<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="none" stroke="${C.line}" stroke-width="2"/></g>
<g transform="rotate(3 ${dx + w / 2} ${dy + h / 2})">
<rect x="${dx + 6}" y="${dy + 8}" width="${w}" height="${h}" rx="${rx}" fill="${C.ink}" opacity=".12"/>
<rect x="${dx}" y="${dy}" width="${w}" height="${h}" rx="${rx}" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>
${sketchPanel(drawing, dx + pad, dy + pad, w - 2 * pad, h - 2 * pad, "art")}</g>`;
}

// The logo and the site name, centred on a row whose top is y
function brandRow(mark, site, y, size) {
  const textW = String(site || "").length * size * .62, w = size * 1.25 + size * .3 + textW, x = CX - w / 2;
  return `<svg x="${x}" y="${y}" width="${size * 1.25}" height="${size * 1.25}" viewBox="0 0 32 32">${brandMark(mark)}</svg>
<text x="${x + size * 1.55}" y="${y + size * 1.02}" font-family="Bricolage Grotesque" font-weight="800" font-size="${size}" fill="${C.ink}">${E(site || "")}</text>`;
}

/**
 * A page's preview, in a centred column (see sideStacks): the logo and site name, where the page sits as a small
 * capitalised line, the title, then the drawing, the book's cover, or both (book notes) as large as the rest allows. The page's summary
 * isn't drawn: link previews print it (og:description) under the picture.
 * @param {object} o
 * @param {string} o.title
 * @param {string} [o.footer]     where the page sits ("Bài 3/15 · Nền tảng AI", "15 bài", the book's author)
 * @param {string} [o.drawing]    inner markup of a 320 × 220 drawing from draw.js
 * @param {object} [o.photo]      { file, width, height }: a JPEG shown whole instead of a drawing, or beside it
 * @param {string} [o.mark]       the header logo's SVG
 * @param {string} [o.site]       the site name next to the logo
 */
export function renderOg({ title, footer, drawing, photo, mark, site }) {
  let y = 34, out = "";
  if (mark) { out += brandRow(mark, site, y, 30); y += 52; }
  if (footer) {
    // smaller when it's long (a book's author and its reviewer), so it stays clear of the stacks at the sides
    const fs = Math.min(19, (740 / footer.length - 1.5) / .68).toFixed(1);
    out += `<text x="${CX}" y="${y + 30}" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="${fs}" letter-spacing="1.5" fill="${C.ink2}">${E(footer.toLocaleUpperCase("vi"))}</text>`;
    y += 38;
  }
  // the largest size that fits the title in two lines, else three smaller ones
  let size, lines;
  for ([size, lines] of [[58, 2], [50, 2], [44, 3], [38, 3]]) {
    const perLine = Math.floor(COL / (size * .56)), wrapped = wrap(title, perLine, lines);
    const tooLong = wrapped.some(l => l.length > perLine); // a single word wider than the column
    if (!wrapped.at(-1).endsWith("…") && !tooLong) { lines = wrapped; break; }
    lines = wrapped;
  }
  out += lines.map((l, i) => `<text x="${CX}" y="${y + 12 + size * .92 + i * size * 1.06}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="${size}" fill="${C.ink}">${fallback(E(l), BODY)}</text>`).join("");
  y += 12 + lines.length * size * 1.06;
  const top = y + 22, boxH = 630 - 32 - top;
  let picture;
  if (photo && drawing) picture = coverAndCard(photo, drawing, top, boxH);
  else if (photo) picture = photoPanel(photo, top, COL, boxH);
  else {
    const h = Math.min(boxH, 340), w = h * 320 / 220, x = CX - w / 2, pad = Math.round(h / 24);
    picture = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${Math.round(h / 12)}" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>
${sketchPanel(drawing, x + pad, top + pad, w - 2 * pad, h - 2 * pad, "art")}`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <style>${DRAWING_CSS}</style>
</defs>
<rect width="1200" height="630" fill="${C.paper}"/>
${sideStacks()}
${out}
${picture}
</svg>`;
  return new Resvg(svg, { font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Lexend" } }).render().asPng();
}

// How wide a character is, in em, in Lexend (regular or bold) or the display font: measured once with the renderer,
// as the width of "x?x" less that of "xx", so it includes the spacing around it
const advances = new Map();
const FACES = { r: ["Lexend", ""], b: ["Lexend", ' font-weight="700"'], d: ["Bricolage Grotesque", ' font-weight="800"'] };
function advance(ch, face = "r") {
  const key = face + ch;
  if (!advances.has(key)) {
    const [family, weight] = FACES[face];
    const box = s => new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="200"><text x="10" y="150" font-family="${family}" font-size="100"${weight} xml:space="preserve">${fallback(E(s), BODY)}</text></svg>`,
      { font: { fontFiles: FONTS.slice(1), loadSystemFonts: false, defaultFontFamily: "Lexend" } }).getBBox()?.width || 0;
    advances.set(key, (box(`x${ch}x`) - box("xx")) / 100);
  }
  return advances.get(key);
}
const textWidth = (s, face) => [...s].reduce((sum, ch) => sum + advance(ch, face), 0);
// How wide a label is, in px at font size `size`, in the drawings' handwriting (Patrick Hand, with its fallback fonts),
// measured the same way: for drawings that place a shape over part of a label, such as a vector's arrow
const handAdvances = new Map();
export function handWidth(s, size) {
  return [...s].reduce((sum, ch) => {
    if (!handAdvances.has(ch)) {
      const box = t => new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="200"><text x="10" y="150" font-family="Patrick Hand" font-size="100" xml:space="preserve">${fallback(E(t), HAND)}</text></svg>`,
        { font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Patrick Hand" } }).getBBox()?.width || 0;
      handAdvances.set(ch, (box(`x${ch}x`) - box("xx")) / 100);
    }
    return sum + handAdvances.get(ch) * size;
  }, 0);
}

// A card's text as lines that fit `width` at font size `size`: paragraphs split on newlines, "- " lines as bullets
// with a hanging indent, **bold** kept as a flag on each word; `code`, *italic* and [links](…) become plain words
// (there's no italic or monospace font here).
function cardLines(text, width, size) {
  const plain = s => s.replace(/`([^`]+)`/g, "$1").replace(/~([^~]+)~/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1$2");
  const widthOf = (s, bold) => textWidth(s, bold ? "b" : "r") * size, space = advance(" ") * size;
  const indent = size * 1.1, lines = [];
  for (const para of String(text).split("\n")) {
    const bullet = /^- /.test(para);
    let bold = false, line = [], used = 0, room = width - (bullet ? indent : 0), first = true;
    const flush = () => { lines.push({ words: line, bullet: bullet && first, indent: bullet ? indent : 0 }); line = []; used = 0; first = false; };
    for (const raw of plain(para.replace(/^- /, "")).split(/ +/).filter(Boolean)) {
      // a word may open or close bold, or both ("**rõ ràng**.")
      const parts = raw.split("**"), w = widthOf(parts.join(""), bold || parts.length > 1);
      if (line.length && used + space + w > room) flush();
      const word = [];
      parts.forEach((p, i) => { if (i) bold = !bold; if (p) word.push({ text: p, bold }); });
      line.push(word); used += (line.length > 1 ? space : 0) + w;
    }
    flush();
  }
  return lines;
}

/**
 * One card of a stack as a 1080 × 1350 picture (4:5, the shape social feeds show largest), for posting the cards
 * themselves where a link preview is only a thumbnail (tools/share-cards.mjs): the drawing as a light-theme pencil
 * sketch (or the card's photo), the heading and text below, and the logo, the stack's name and the card's number.
 * @param {object} o
 * @param {string} o.heading
 * @param {string} o.text        the card's text, with the markup cards use (**bold**, "- " bullets…)
 * @param {string} [o.drawing]   inner markup of a 320 × 220 drawing
 * @param {object} [o.photo]     { file, width, height }: a JPEG instead of a drawing
 * @param {string} o.footer      the stack's name and the card's number ("Atomic Habits · 3/14")
 * @param {string} o.mark        the header logo's SVG
 * @param {string} o.site        the site's address beside the logo ("minideas.com"), so a reposted card says where it comes from
 */
export function renderCard({ heading, text, drawing, photo, footer, mark, site }) {
  const W = 1080, H = 1350, m = 54, cardW = W - 2 * m, cardH = H - m - 104, pad = 30;
  const pw = cardW - 2 * pad, ph = Math.round(pw * 220 / 320), px = m + pad, py = m + pad;
  let picture;
  if (photo) {
    const k = Math.min((pw - 24) / photo.width, (ph - 24) / photo.height), w = Math.round(photo.width * k), h = Math.round(photo.height * k);
    const x = px + Math.round((pw - w) / 2), y = py + Math.round((ph - h) / 2);
    picture = `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="20" fill="${C.art}"/>
<clipPath id="ph"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath>
<image href="data:image/jpeg;base64,${readFileSync(photo.file).toString("base64")}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#ph)" preserveAspectRatio="xMidYMid meet"/>`;
  } else picture = sketchPanel(drawing, px, py, pw, ph, "art");

  // the heading as large as fits in two lines, then the text as large as fits in the room left
  const textW = cardW - 2 * (pad + 16), top = py + ph + 34, bottom = m + cardH - 40;
  const headLines = size => {
    const out = [""];
    for (const word of heading.split(/ +/)) {
      const next = out.at(-1) ? out.at(-1) + " " + word : word;
      if (out.at(-1) && textWidth(next, "d") * size > textW - 48) out.push(word); else out[out.length - 1] = next;
    }
    return out;
  };
  let hs, hLines, ts, lines;
  for (hs of [52, 48, 44, 40]) if ((hLines = headLines(hs)).length <= 2) break;
  for (ts of [36, 34, 32, 30, 28, 26]) {
    lines = cardLines(text, textW - 16, ts); // a little spare: the measured widths leave out kerning
    if (hLines.length * hs * 1.12 + 22 + lines.length * ts * 1.42 <= bottom - top) break;
  }
  const tx = px + 16;
  let y = top;
  const head = hLines.map(l => { y += hs * 1.12; return `<text x="${tx}" y="${y - hs * .22}" font-family="Bricolage Grotesque" font-weight="800" font-size="${hs}" fill="${C.ink}">${fallback(E(l), BODY)}</text>`; }).join("");
  y += 22;
  const body = lines.map(l => {
    y += ts * 1.42;
    const words = l.words.map((w, i) => (i ? " " : "") + w.map(p => p.bold ? `<tspan font-weight="700">${fallback(E(p.text), BODY)}</tspan>` : fallback(E(p.text), BODY)).join("")).join("");
    return (l.bullet ? `<circle cx="${tx + ts * .35}" cy="${y - ts * .62}" r="${ts * .14}" fill="${C.ink}"/>` : "") +
      `<text x="${tx + l.indent}" y="${y - ts * .3}" font-family="Lexend" font-size="${ts}" fill="${C.ink}" xml:space="preserve">${words}</text>`;
  }).join("");

  const fy = H - 52, logo = 40;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><style>${DRAWING_CSS}</style></defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/>
<rect x="${m}" y="${m}" width="${cardW}" height="${cardH}" rx="32" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>
${picture}
${head}
${body}
<svg x="${m}" y="${fy - logo * .8}" width="${logo}" height="${logo}" viewBox="0 0 32 32">${brandMark(mark)}</svg>
<text x="${m + logo + 12}" y="${fy}" font-family="Bricolage Grotesque" font-weight="800" font-size="30" fill="${C.ink}">${E(site)}</text>
<text x="${W - m}" y="${fy}" text-anchor="end" font-family="Lexend" font-weight="700" font-size="24" fill="${C.ink2}">${E(footer)}</text>
</svg>`;
  return new Resvg(svg, { font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Lexend" } }).render().asPng();
}

// Drawings side by side as light-theme pencil sketches with their labels, on the page's paper: the examples in
// docs/drawing-style.md (tools/drawing-examples.mjs). scale: pixels per drawing unit.
export function renderStrip(drawings, scale = 1.5) {
  const gap = 12, w = drawings.length * 320 + (drawings.length + 1) * gap, h = 220 + 2 * gap;
  const panels = drawings.map((d, i) => {
    const x = gap + i * (320 + gap);
    return `<rect x="${x - 1}" y="${gap - 1}" width="322" height="222" rx="12" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>${sketchPanel(d, x, gap, 320, 220, `art${i}`)}`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><style>${DRAWING_CSS}</style></defs>` +
    `<rect width="${w}" height="${h}" fill="${C.paper}"/>${panels}</svg>`;
  return new Resvg(svg, { fitTo: { mode: "zoom", value: scale }, font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Lexend" } }).render().asPng();
}

// Light-theme values of the CSS tokens the header logo uses (assets/style.css)
const TOKENS = { ink: C.ink, on: C.ink, fk: "#ffffff", "f-blue": "#8da6ff", "f-yellow": "#ffc531", "f-mint": "#5ccca8" };
// the header logo's inner markup, with its theme colors written out
const brandMark = mark => mark.replace(/^<svg[^>]*>|<\/svg>$/g, "").replace(/var\(--([\w-]+)\)/g, (m, k) => TOKENS[k] || m);

/**
 * The home page's preview: the logo and site name and the tagline, centred, then a row of three stacks, each a card
 * with its picture (a drawing, or a book's cover photo shown whole) and its title. The middle card sits in the centre
 * square that Facebook's phone app may crop to (see sideStacks), with the other two peeking in at its sides.
 * @param {object} o
 * @param {string} o.title   the site name
 * @param {string} o.text    the tagline
 * @param {string} o.mark    the header logo's SVG (viewBox 0 0 32 32), colored with var(--token)
 * @param {{ title: string, drawing?: string, photo?: { file, width, height } }[]} o.tiles
 */
export function renderHomeOg({ title, text, mark, tiles }) {
  const textSvg = text.split(/(?<=,) /).flatMap(part => wrap(part, Math.floor(COL / (26 * .55)), 1)).slice(0, 2).map((l, i) =>
    `<text x="${CX}" y="${178 + i * 36}" text-anchor="middle" font-family="Lexend" font-size="26" fill="${C.ink2}">${E(l)}</text>`).join("");
  const cardW = 334, gap = 35, top = 262, pic = { w: 310, h: 213 };
  const cards = tiles.map((tile, i) => {
    const x = 64 + i * (cardW + gap), px = x + 12, py = top + 12;
    let picture;
    if (tile.photo) {
      const { file, width, height } = tile.photo, k = Math.min((pic.w - 24) / width, (pic.h - 24) / height);
      const w = Math.round(width * k), h = Math.round(height * k), ix = px + Math.round((pic.w - w) / 2), iy = py + Math.round((pic.h - h) / 2);
      picture = `<rect x="${px}" y="${py}" width="${pic.w}" height="${pic.h}" rx="11" fill="${C.art}"/>
<clipPath id="tp${i}"><rect x="${ix}" y="${iy}" width="${w}" height="${h}" rx="6"/></clipPath>
<image href="data:image/jpeg;base64,${readFileSync(file).toString("base64")}" x="${ix}" y="${iy}" width="${w}" height="${h}" clip-path="url(#tp${i})" preserveAspectRatio="xMidYMid meet"/>`;
    } else picture = sketchPanel(tile.drawing, px, py, pic.w, pic.h, `ta${i}`);
    const caption = wrap(tile.title, Math.floor((cardW - 24) / (24 * .6)), 2).map((l, j) =>
      `<text x="${x + cardW / 2}" y="${py + pic.h + 40 + j * 30}" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="24" fill="${C.ink}">${E(l)}</text>`).join("");
    return `<rect x="${x}" y="${top}" width="${cardW}" height="306" rx="20" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>\n${picture}\n${caption}`;
  }).join("\n");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <style>${DRAWING_CSS}</style>
</defs>
<rect width="1200" height="630" fill="${C.paper}"/>
${brandRow(mark, title, 40, 64)}
${textSvg}
${cards}
</svg>`;
  return new Resvg(svg, { font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Lexend" } }).render().asPng();
}
