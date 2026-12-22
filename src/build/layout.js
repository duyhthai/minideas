// The shell every page shares (head, top bar, Follow and Suggest cards, footer), and the small pieces pages are built
// from: links, tiles, the share button, "Go deeper", datelines and text formatting.
import { E } from "../draw.js";
import { BOOKS, LANGS, en } from "../content.js";
import { INDEX, SITE_URL, REPO_URL, OWNER } from "./config.js";
import { BRAND_MARK, THEME_ICONS, SHARE_ICONS, MAIL_ICON, SUGGEST_ICON, GITHUB_ICON, SHARE_ICON } from "./icons.js";
import { COLLECTIONS, latestDate, LAUNCH, NEW_DAYS, bookSay } from "./shelves.js";
import { ogUrl } from "./pictures.js";

// The icon (src/assets/icon.svg, a bulb with an "m" filament) becomes the favicon, app icons and web manifest
// (written by build.mjs); every page links them.
// Sets the saved light or dark theme before the page draws, so it doesn't flash the other one first.
export const THEME_SCRIPT = `<script>(function () { var t = "light"; try { t = localStorage.getItem("theme") || "light"; } catch (e) {} document.documentElement.setAttribute("data-theme", t); })();</script>`;
export const iconLinks = rel => `<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${rel}favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${rel}icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${rel}apple-touch-icon.png">
<link rel="manifest" href="${rel}site.webmanifest">`;
// Tells Google the site's name ("Minideas", not "minideas.com") for search results; it reads it from the home pages.
export const SITE_LD = SITE_URL ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: en.ui.site, url: `${SITE_URL}/` })}</script>` : "";
// A tile: a picture, the title as text, then a caption. The picture is a drawing inline (theme colors, so it suits
// light and dark) or a book's cover photo; the title says what it is, so the picture is decorative.
export const tile = (href, pic, title, caption = "", mark = "") =>
  `<li><a class="tile" href="${href}"><span class="tile-art">${pic}</span><span class="tile-body">${mark}<h3 class="tile-title">${E(title)}</h3>${caption}</span></a></li>`;
// "New" for NEW_DAYS after something is added (or an idea is added to a collection); site.js shows it only until then, so an old build doesn't keep saying it
const addDays = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const newMark = (t, item) => latestDate(item) > LAUNCH ? `<span class="new-mark" data-until="${addDays(latestDate(item), NEW_DAYS)}" hidden>${E(t.ui.new)}</span>` : "";
// the title of a collection, idea or book in this language (a book may not have one)
function titleOf(t, name) {
  if (COLLECTIONS.some(c => c.id === name)) return t.collections[name]?.title;
  return t.ideas[name]?.title || BOOKS.find(b => b.slug === name)?.[t.lang]?.title;
}
// a card for item.related; extra classes place it in the pager
export function relatedCard(t, item, to, cls = "related") {
  const title = item.related && titleOf(t, item.related);
  return title ? `<a class="${cls}" href="${to(t.lang, item.related)}"><small>${E(t.ui.related)}</small><strong>${E(title)}</strong></a>` : "";
}
// path segments ("en", "ai-family") → a link relative to the current page's depth
export const linker = depth => (...seg) => "../".repeat(depth) + (seg.length ? seg.join("/") + "/" + INDEX : INDEX || "./");

// langs: the languages this page exists in (the switcher sends the others to their home page; the links to this
// same page in another language carry that language's "Also in English" line, which site.js shows to its readers)
// segs: the page's path below /<lang>/ (the same in every language)
// Every page ends with two cards, Follow (by email) and Suggest, each with its one-line pitch, then the footer: a small
// link to the code on GitHub and the small print. The RSS feed has no footer link: the Follow page gives its address,
// and every page names it in <head>, so feed readers find it from any page's address. A page doesn't
// link to itself (segs[0] is its own name).
export function shell({ t, depth, segs, title, desc, body, og, langs = LANGS, noindex = false }) {
  const to = linker(depth);
  const alternates = SITE_URL ? langs.map(o => `<link rel="alternate" hreflang="${o.lang}" href="${SITE_URL}/${[o.lang, ...segs].join("/")}/">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">\n<link rel="canonical" href="${SITE_URL}/${[t.lang, ...segs].join("/")}/">` : "";
  const also = o => (o !== t && langs.includes(o) ? ` data-also="${E(o.ui.alsoIn)}" data-also-read="${E(o.ui.alsoRead)}" data-close="${E(o.ui.close)}"` : "");
  const switcher = LANGS.map(o => `<a href="${langs.includes(o) ? to(o.lang, ...segs) : to(o.lang)}"${also(o)} hreflang="${o.lang}" lang="${o.lang}" aria-current="${o === t}"><span class="lang-long">${o.name}</span><span class="lang-short" aria-hidden="true">${o.lang.toUpperCase()}</span></a>`).join("");
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${E(title)}</title>
<meta name="description" content="${E(desc)}">${noindex ? `\n<meta name="robots" content="noindex">` : ""}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${E(t.ui.site)}">
<meta property="og:title" content="${E(title)}">
<meta property="og:description" content="${E(desc)}">
<meta property="og:locale" content="${t.locale}">
${SITE_URL ? `<meta property="og:url" content="${SITE_URL}/${[t.lang, ...segs].join("/")}/">
<meta property="og:image" content="${ogUrl(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : ""}
${alternates}${segs.length ? "" : `\n${SITE_LD}`}
${THEME_SCRIPT}
${iconLinks("../".repeat(depth))}
<link rel="stylesheet" href="${"../".repeat(depth)}assets/style.css">
<link rel="alternate" type="application/rss+xml" title="${E(feedTitle(t))}" href="${"../".repeat(depth)}${t.lang}/feed.xml">
<script src="${"../".repeat(depth)}assets/site.js" defer></script>
</head>
<body>
<div class="wrap">
<header class="topbar">
  <a class="brand" href="${to(t.lang)}">${BRAND_MARK}<span>${E(t.ui.site)}</span></a>
  <div class="top-tools">
    <button class="theme-toggle" id="theme" type="button" hidden data-light="${E(t.ui.themeLight)}" data-dark="${E(t.ui.themeDark)}">${THEME_ICONS}</button>
    <nav class="lang" aria-label="${E(t.ui.language)}">${switcher}</nav>
  </div>
</header>
${body}
<aside class="more-band">
  ${segs[0] === "follow" ? "" : `<a class="more-card" href="${to(t.lang, "follow")}">${MAIL_ICON}<span><strong>${E(t.ui.followTitle)}</strong><small>${E(t.ui.followLede)}</small></span></a>`}
  ${segs[0] === "suggest" ? "" : `<a class="more-card" href="${to(t.lang, "suggest")}">${SUGGEST_ICON}<span><strong>${E(t.ui.suggestTitle)}</strong><small>${E(t.ui.suggestShort)}</small></span></a>`}
</aside>
<footer class="site-foot">
  <div class="foot-links"><a class="foot-link" href="${REPO_URL}" target="_blank" rel="noopener">${GITHUB_ICON}<span>GitHub</span></a><a class="foot-link" href="${to(t.lang, "privacy")}"><span>${E(t.ui.privacyTitle)}</span></a></div>
  <p>© ${new Date().getUTCFullYear()} ${E(t.ui.site)}</p>
</footer>
</div>
</body>
</html>
`;
}

// Share, on its own under a stack or a full review: the share sheet on phones and tablets; on computers (whose share
// sheets only offer system apps) a menu of Facebook, LinkedIn and copy link. Plain share links, no scripts from either
// site; site.js fills in the address and shows the button (without the script there is nothing to show).
export const shareButton = (t, text, cls = "share-solo") => `<div class="share-wrap ${cls}">
  <button class="btn share" id="share" type="button" hidden aria-expanded="false" aria-controls="share-menu" data-text="${E(text)}" data-copied="${E(t.ui.copied)}" data-copy-prompt="${E(t.ui.copyPrompt)}">${SHARE_ICON}<span>${E(t.ui.share)}</span></button>
  <div class="share-menu" id="share-menu" hidden>
    <a data-to="https://www.facebook.com/sharer/sharer.php?u=" target="_blank" rel="noopener">${SHARE_ICONS.facebook}Facebook</a>
    <a data-to="https://www.linkedin.com/sharing/share-offsite/?url=" target="_blank" rel="noopener">${SHARE_ICONS.linkedin}LinkedIn</a>
    <button type="button" data-copy>${SHARE_ICONS.copy}${E(t.ui.copyLink)}</button>
  </div>
</div>`;

// "Go deeper": resources come from a topic's stack.js, their descriptions (and an optional source note) from its en.js / vi.js
export function deeper(t, resources, text) {
  return `<section class="deeper">
  <h2>${E(t.ui.deeperTitle)}</h2>
  <div class="links">
    ${resources.map(r => `<a href="${E(r.url)}" target="_blank" rel="noopener"><strong>${E(r.name)}</strong><span>${E(r.about)}</span></a>`).join("\n    ")}
  </div>
  ${text.source ? `<p class="source">${E(text.source)}</p>` : ""}
</section>`;
}

// *italic* and **bold** in book text
export const rich = s => E(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
// card text: `…` is code (a command, a path, a key), ~…~ a symbol or formula (shown in the drawings' handwriting; **…**
// inside it is a vector, drawn with an arrow on top, not a highlight), **…** bold (a rule the card names), *…* italic (a book's or film's title), [words](https://…) a link to an official page (opens in a new tab,
// like the Go deeper links) and [words](slug) a link to another stack on Minideas in the same language (checked once every
// page exists), or [words](slug#p6) to one of its cards. Card stacks sit at /<lang>/<slug>/.
export const siteLinks = [];
// ~…~ only outside code, where a ~ can be part of a path (`~/.claude`)
// a word joiner after each "/" so a formula never breaks inside ∂J/∂b; what follows a √ (a word, or a bracket with
// brackets of its own inside, which the bar replaces) goes under its bar, set
// lower over short letters alone (√x)
// a square root's sign, drawn to the full height of what's under it so it always meets the bar (the top border); the √
// character stays in the text, unseen, for copying and screen readers
const ROOT_SIGN = '<svg viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><polyline points="1,12.5 3.5,11 6,19 11,.6 12,.6" vector-effect="non-scaling-stroke"/></svg>';
const maths = s => s.split(/(<code>.*?<\/code>)/).map((part, i) => i % 2 ? part : part.replace(/~([^~]+)~/g, (_, m) => `<span class="math">${m.replaceAll("/", "/\u2060").replace(/√([\p{L}\d]+|\((?:[^()]|\([^()]*\))*\))/gu, (_, r) => `<span class="sqrt${/^[aceimnorsuvwxz]+$/.test(r) ? " low" : ""}"><span class="rad">√</span>${ROOT_SIGN}<span class="root">${r.startsWith("(") ? r.slice(1, -1) : r}</span></span>`)}</span>`)).join("");
export const linked = (s, t) => maths(E(s).replace(/`([^`]+)`/g, "<code>$1</code>")).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\[([^\]]+)\]\(([a-z0-9-]+)(#p\d+)?\)/g, (_, words, slug, card = "") => { siteLinks.push([t.lang, slug]); return `<a href="${linker(2)(t.lang, slug)}${card}">${words}</a>`; });

// the writer's name, linked to their site if `by` has one
const nameLink = by => by.url ? `<a href="${E(by.url)}" target="_blank" rel="author noopener">${E(by.name)}</a>` : E(by.name);
// "By Anna Nguyen" (say: t.ui.by)
export const writer = (say, by) => E(say("\0")).replace("\0", nameLink(by));
// "Published 8 November 2026" (or where a review first appeared), then "Updated …" if something was added later, plus
// any extras such as reading time, under the writer's name, beside their initials.
// item: a collection, idea or book, with its date, its writer (`by`), for a book any `source`, and for a collection
// the day its newest idea was added (`updated`).
export function dateline(t, { date, by, author, source, updated, panels }, ...extra) {
  const time = (say, iso) => E(say("\0")).replace("\0", `<time datetime="${iso}">${E(t.ui.date(iso))}</time>`);
  const line = time(source ? s => t.ui.publishedOn(source, s) : t.ui.published, date);
  const parts = [line, ...(updated > date ? [time(t.ui.updated, updated)] : []), ...extra.map(E)];
  const when = `<p class="dateline">${parts.map(part => `<span>${part}</span>`).join(" · ")}</p>`;
  return by ? byline(t, by, bookSay(t, { author, panels }), when) : when;
}
// The initials mean "who wrote this" everywhere on the site, so next to them a writer's name stands alone, a book's
// reviewer's too (a book's page and tile name its author in plain text, without initials). Text without the initials
// (share images, newsletter drafts, the feed) says "By …", or for a book "Notes by …" (its card stack) or "Review by …"
// (a full article). Screen readers skip the initials, so they still hear that (say: bookSay), hidden on screen.
const unseen = (say, name) => say("\0").split("\0").map(s => s && `<span class="visually-hidden">${E(s)}</span>`).join(name);
// the writer's name with small initials, in a tile's caption
export const tileBy = (t, by, say = t.ui.by) => by ? `<span class="tile-by">${avatar(by)}${unseen(say, E(by.name))}</span>` : "";
// a circle with the writer's initials (of their name's first and last word), outlined for the site's owner and filled
// for a contributor, so writers with similar initials (Duy Thai, Duy Chung) still look different
function avatar(by) {
  const words = by.name.trim().split(/\s+/), initials = [words[0], ...(words.length > 1 ? [words.at(-1)] : [])].map(w => Array.from(w)[0]).join("");
  return `<span class="avatar${by.name.trim() === OWNER.name ? " owner" : ""}" aria-hidden="true">${E(initials.toLocaleUpperCase("vi"))}</span>`;
}
// The writer's initials, and beside them their name with the date line (when) under it
function byline(t, by, say, when) {
  return `<div class="byline">${avatar(by)}<div><p class="writer">${unseen(say, by.url ? nameLink(by) : `<b>${E(by.name)}</b>`)}</p>${when}</div></div>`;
}
// minutes to read an article, at the language's reading speed in words per minute
export function readMinutes(t, bl) {
  const text = [...bl.intro, ...bl.sections.flatMap(s => [s.h, ...s.body]), bl.conclusion || ""].map(x => typeof x === "string" ? x : x.quote || x.text || "").join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / t.ui.wordsPerMinute));
}
// a feed's name in readers, with its language, so readers who follow both can tell them apart
export function feedTitle(t) { return `${t.ui.site} (${t.name})`; }
