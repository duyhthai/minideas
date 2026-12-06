---
name: new-book-notes
description: Add a book to Minideas as a card stack. Usually book notes, drafted from the writer's highlights and reading notes (photos of highlighted pages, a handwritten note); or a review with an optional full article behind it, either one of Duy's old Sâu Sách reviews (through the importer) or one someone wrote themselves (pasted, a file, or a link sent through the Suggest form). Fiction or non-fiction. Use when asked to add, write, import or publish book notes or a book review, or to turn highlights or a submitted review into a stack.
argument-hint: "[folder of highlight photos | Sâu Sách id | file or link to the review] [slug]"
---

# Adding a book (notes or a review)

Read these first, and follow them over anything here that seems to disagree:

- "Book notes" in `docs/adding-content.md`: the file format, with an example.
- In `CLAUDE.md`: "Adding things → Book notes" and "→ Book review", "Owner preferences", "Writing explainers", "Vietnamese text" and "Drawing pitfalls".
- A finished book to copy: `src/books/atomic-habits/` (book notes), `src/books/outliers/` (card stack plus full review), or `src/books/steal-like-an-artist/full.js` for a full review's shape.

**In a review,** the reviewer's words are the content: card stacks condense what they wrote and add nothing (no new opinions, verdicts, comparisons, ratings they didn't give, or reading-time claims). **In book notes,** the book is the content: say what it says, in its sense, and keep the writer's own take to the intro and the last card, in their voice.

## 0. Where you're working

- `git remote -v`: if `origin` is `duyhthai/minideas`, you're working for the owner: work on `dev`, commit there, and never merge into or push `main` (every push to `main` goes live). If there's an `upstream` remote, this is a contributor's fork: start a branch from `upstream/dev`.
- The dev server may be running on port 4321 (`lsof -i :4321`). Never kill it, and don't run `npm run build` while it runs. To build without touching `dist/`: `OUT_DIR=<scratch folder> node build.mjs`.

## 1. Settle the source

Ask about anything below you can't tell from the request. Ask everything in one go.

**N. Book notes (the usual case).** The source is the writer's highlights: photos of highlighted pages and any notes, in `ideas/<slug>/` (local, ignored by git). Read every photo and transcribe the highlighted lines word for word, with page numbers, before planning: they are what the notes are built from, and quotes must match them exactly. Note the edition (publisher, translators) from the cover or the title page. Ask whether the writer has an intro (what made them pick up the book) or a few takeaways for a last card. Both are optional: without them, the abstract sums up the book like the other books' do, and the stack ends on the book's ideas. Never write an opinion in their voice that they didn't give. Ideas the book has but the photos don't can come in when they make the path clearer; say which ones you added.

**A. A Sâu Sách review.** Only Duy's: ids 1, 2, 3, 6, 22, 26, 29, 43, 46 (`ideas/sausach/sausach-reviews.json` holds only those). Never import another member's review. Check `src/books/` first: The Hobbit (29) and The Second World War are already built, and publishing them only means adding them to `BOOKS`.

**B. A new review someone wrote.** Get the full text, then confirm:

- they wrote it themselves (their own blog is fine; a review copied from another site isn't);
- the name to credit, and a link to their site if they want one (see "Credit" below);
- which languages they wrote, and whether to translate the other now;
- their photos, and that they took them or have the right to use them;
- card stack only, or a full review too. If the text is long or has its own sections, keep all of it as the full review (`full.js`) so nothing they wrote is lost, with the card stack condensing it. A short review can be card-stack only.

**Fiction** is welcome. The card stack covers what the book made the reviewer think or feel, not the plot, and leaves out the ending. If the full text gives the ending away, ask the reviewer whether to add a warning before that part (their words, at that spot) or cut it.

**Credit.** Notes or a review by anyone other than Duy set `by` in `book.js`: their name, or `{ name, url }` to link their site (https). It shows with their initials on the page and tile, and as "Notes by …" (a card stack) or "Review by …" (a full review) on the share image and the newsletter draft; the full review shares it. Duy's own reviews leave `by` out; the build credits them to him. A review sent through the Suggest form usually has the name and site to show in its `credit` field (“Your name and site”); if it's empty, ask for the name they want shown.

## 2. Pick the slug

English, lowercase, joined with dashes, usually the book's English title (`the-shallows`). It's the same in every language, never translated. It can't be `home`, `follow` or `suggest`, or a name any collection, idea or book already uses (grep `src/`). Choose a short prefix for the book's drawing names too (`out` for Outliers) and check it isn't taken.

## 3. The full review (if there is one)

**A.** `node tools/import-review.mjs <id> <slug>` writes `src/books/<slug>/full.js` with the Vietnamese text and `en: null`. Write the English as a faithful translation, with a note that quotes are translated back from the Vietnamese edition. List any typos you find in the original for the owner; don't fix them silently. Re-running the importer overwrites `full.js`, hand edits included.

**B.** Write `full.js` by hand in the same shape: `intro`, `sections` (each `{ h, body }`), optional `conclusion`; a paragraph can be `{ quote: "…" }` or `{ photo: "file.jpg" }`. Keep their headings, paragraphs, quotes and order, and their wording. Change only the formatting. Text without headings goes into one section under a heading drawn from their own words; tell them so they can rename it.

In both cases the original language's text is the source. A translation has the same sections, in the same order.

## 4. Photos

- **A:** the review's folder in `ideas/sausach/Images/` (its `PhotosFolder`, or a folder named after the book). List every photo there and ask the owner which to use. The gallery holds every photo they pick, so ask before leaving one out.
- **B:** the reviewer's files.
- **N:** usually just the cover, from a photo of the writer's own copy. Crop it to the book (check the corners for background), correct the whites if the white cover came out grey (sharp's `normalise`, a little `modulate({ saturation })`), and, if creases or smudges show, push near-white, low-colour pixels to white with a smooth ramp so the lettering keeps its colour. If one edge drifts (a line near the spine narrows toward the bottom), the photo has perspective: measure the edge at a few heights and stretch each row so it's straight. Compare it beside the other covers on the home page before keeping it.

Photos must be JPEGs, at most about 1600px on the long side, with their metadata removed. sharp is installed and drops metadata by default:

```sh
node -e 'require("sharp")(process.argv[1]).rotate().resize(1600,1600,{fit:"inside",withoutEnlargement:true}).jpeg({quality:85}).toFile(process.argv[2])' <in> src/books/<slug>/photos/<name>.jpg
```

Placement follows the review: a photo it showed at the start of a section goes in `art.sections: { <n>: ["photo", file] }`, and one between paragraphs is a `{ photo: file }` block at that spot. Every other photo goes in the one `photos` gallery before the conclusion, never scattered. Set `cover` to the front cover. Every photo needs a caption in each language the book has.

## 5. Plan the card stack, then stop

**Notes:** plan a path, as for an explainer ("Writing explainers" in CLAUDE.md): what a reader must know before each card, the book's ideas in an order that builds, each law or rule with one concrete example, and one idea per card (split rather than cram). Show the list (heading, the highlight or idea it rests on, a drawing idea) and wait for an OK.

**A review:** one panel per idea of the review, in the review's order, usually 5–10. Show a list (heading, the sentence of the review it condenses, and a drawing idea or `["photo", file]`) and wait for an OK before writing it out. The first panel is also the home tile and the share image, so it must make sense on its own.

## 6. Write `book.js`

- `slug`, `author` (the book's author), `by` (the writer, unless it's Duy), `cover`, `related` (optional: suggest one stack to read next), `full` (if any).
- Notes: `edition` in the language whose quotes come from a translation, crediting it ("Phương Nam Book · NXB Thế Giới · Vũ Phi Yên, Trần Quỳnh Như dịch"), with non-breaking spaces inside each name. An English page that quotes the original (the book's own English) leaves `edition` out. Card text can use `**…**` for a rule the book names, `*…*` for a title, `- ` lines for a list-like last card, and `[words](slug#p6)` to link another stack's card.
- `added`: the day it goes on Minideas (today; tell the owner to change it if it goes live later). `date`: when the review was written (A: `full.date`, from Sâu Sách; B: ask, or leave it out to use `added`).
- Per language: `title`, `abstract` (one or two sentences in the reviewer's words), `panels` (`[heading, text]`, 2–3 sentences each, about 40–50 words in English and 50–65 in Vietnamese; an idea that needs more becomes two panels), `labels` for the drawings and `captions`. With a full review, reuse its title, labels and captions as `outliers/book.js` does.
- A rating only if the reviewer gave one, kept in their words in the text.
- Vietnamese follows "Vietnamese text" in CLAUDE.md. English is a faithful translation.

## 7. Drawings

Read `docs/drawing-style.md` first: draw the reviewer's own images and the book's own numbers, and use the author's illustrations as photos rather than redrawing them. In `src/books/<slug>/draw.js`, names starting with the book's prefix. Every drawing is a 320×220 SVG fragment reading its labels from `lb.book`. Follow "Drawing pitfalls" in CLAUDE.md: `max` on any label that can run long in Vietnamese, `halo` on labels over lines, `on` for text on coloured fills. A section of the full review without a photo may get a drawing in `art.sections`.

## 8. Put it on the shelf

Add the slug to the front of `BOOKS` in `src/books/index.js`, unless the owner wants it elsewhere.

## 9. Check it

1. The build is the check: wait for the dev server to rebuild (or use `OUT_DIR`) and fix everything it lists.
2. Put every card and full-review drawing on one contact sheet and screenshot it in both themes and both languages (see "After visual changes" in `CLAUDE.md`). Look at each picture.
3. Screenshot the card stack, the full review and the home page at about 1100px and 390px wide, in Vietnamese too.
4. Re-read each panel against the source. A review: every sentence should come from something the reviewer wrote. Notes: every quote matches the highlights word for word, and nothing claims the book says what it doesn't.

## 10. Get a review

Run the `review-stack` skill once, with the slug and the choices the owner made along the way, so it doesn't flag them again: `review-stack <slug> decisions: <…>` (add `source: <path>` when the review's text isn't in the repo, or the highlights' folder for notes; save a pasted review to a scratch file first). It runs in its own context and sees only the files, not this conversation.

Fix what's clear-cut (a label that overflows, a missing caption, a panel sentence the reviewer didn't write) and rebuild. Leave judgment calls (which ideas get a panel, retitling) for the owner. Don't run it again on your fixes; the owner can.

## 11. Finish

- **For the owner:** one commit on `dev` that says what the book is and what's in it. Don't merge into `main`.
- **For a contributor:** commit on their branch, push to their fork and open a pull request into `dev` (`gh pr create --repo duyhthai/minideas --base dev`).

Then report: what was added, what the review found and what you fixed, what still needs a decision (the review's judgment calls, photos left out, typos found), and that the Vietnamese should be read by a native speaker before it goes live.
