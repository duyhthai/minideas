// Renders every card of one stack (a book or an idea) as a 1080 × 1350 picture, in each language it has, into
// share/<slug>/<lang>/01.png, 02.png… (ignored by git). Post them as images where a link preview is only a small
// thumbnail (LinkedIn), with the link in the post's text. Each card carries the site's address, so one reposted
// without the post still says where it comes from.
//   node tools/share-cards.mjs <slug>
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { LANGS, BOOKS } from "../src/content.js";
import { art, bookArt } from "../src/build/pictures.js";
import { ALL_IDEAS, COLLECTIONS, photoSource, sizeOf } from "../src/build/shelves.js";
import { problems } from "../src/build/checks.js";
import { BRAND_MARK } from "../src/build/icons.js";
import { ROOT, SITE_URL } from "../src/build/config.js";
import { renderCard } from "../src/og.js";

const slug = process.argv[2];
const book = BOOKS.find(b => b.slug === slug), idea = ALL_IDEAS.find(i => i.slug === slug);
if (!book && !idea) {
  const c = COLLECTIONS.find(c => c.id === slug);
  console.error(c ? `"${slug}" is a collection: name one of its ideas (${c.ideas.map(i => i.slug).join(", ")})`
    : "Usage: node tools/share-cards.mjs <slug of a book or an idea>");
  process.exit(1);
}

const out = join(ROOT, "share", slug);
await rm(out, { recursive: true, force: true });
let count = 0;
for (const t of LANGS) {
  const words = book ? book[t.lang] : t.ideas[slug];
  if (!words) continue;
  const specs = book ? book.panels : idea.panels, name = words.title.split(":")[0];
  await mkdir(join(out, t.lang), { recursive: true });
  for (const [i, spec] of specs.entries()) {
    const [heading, text] = words.panels[i], where = `${t.lang}/${slug} card ${i + 1}`;
    const picture = spec[0] === "photo" ? { photo: { file: photoSource(book, spec[1]), ...sizeOf(photoSource(book, spec[1])) } }
      : { drawing: book ? bookArt(t, book, spec, where) : art(t, spec, where) };
    if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
    const png = renderCard({ heading, text, ...picture, footer: `${name} · ${i + 1}/${specs.length}`, mark: BRAND_MARK, site: new URL(SITE_URL).host });
    await writeFile(join(out, t.lang, `${String(i + 1).padStart(2, "0")}.png`), png);
    count++;
  }
}
console.log(`Wrote ${count} cards into share/${slug}/`);
