# Contributing to Minideas

<img src="brand/minideas-icon.svg" alt="" width="64" align="right">

Thanks for helping! Minideas is a bilingual (English / Vietnamese) site of illustrated explainers and book notes. You can write in English, Vietnamese or both: a page in one language appears on that language's site, and we can translate it later.

## Why write for Minideas

- **You'll remember it.** Explaining an idea in a few short cards shows you which parts you only half understood. The finished stack is notes you can come back to, and point others to.
- **Your name on it, linked to you.** Your name appears on the page, on the preview card people see when they share the link, in the RSS feed and in the newsletter. It can link to your blog, portfolio, GitHub or LinkedIn, so readers who liked it can find more of your work.
- **Something to share.** Post the link anywhere, or we can make images of your cards for you to post.
- **Readers in two languages.** Write in English or Vietnamese, and it can be translated later.
- **No drawing or code needed.** Send a draft and Minideas turns it into an illustrated card stack. If you know GitHub, you can build it yourself.
- **It stays yours.** You keep the copyright and can publish it anywhere else too, such as your own blog.

**Your name can link to you:** any `https://` page. Sending it [without GitHub](#writing-without-github), fill in "Your name and site" on the form; [with GitHub](#writing-with-github), it's the `by` line in your stack.

<table>
<tr>
<td width="50%"><img src="docs/images/byline-page.png" alt="A sample explainer, “How paying by QR code works”, with the writer's initials under its title, and beside them “Your Name” above the date"></td>
<td width="50%"><img src="docs/images/byline-share.png" alt="The link preview card for the same page, with “By Your Name” above the title"></td>
</tr>
<tr>
<td align="center"><sub>On the page</sub></td>
<td align="center"><sub>When someone shares it</sub></td>
</tr>
</table>

## Ways to help

| | What | How |
| --- | --- | --- |
| ✏️ | **Fix something:** a typo, awkward Vietnamese or English, a broken link, a drawing that looks wrong | Open an issue, or send the fix as a pull request |
| 💡 | **Suggest a topic** | Open an issue, or use the [Suggest or send an article](https://minideas.com/en/suggest/) page |
| 🧩 | **Write a tech explainer:** a short illustrated stack on one idea | [Without GitHub](#writing-without-github) or [with GitHub](#writing-with-github) |
| 📚 | **Write book notes**: the ideas you took from a book, fiction or non-fiction, in your own words (a full review in your own structure and voice is welcome too, with a rating if you want one) | [Without GitHub](#writing-without-github) or [with GitHub](#writing-with-github) |

## Writing without GitHub

No code needed. Write your draft anywhere (Google Docs, a blog, a note), then send its link through the [Suggest or send an article](https://minideas.com/en/suggest/) page. Minideas turns it into a card stack and gets back to you if you leave your email. Fill in “Your name and site” too, so the article is credited to you.

## Writing with GitHub

**Start with [docs/adding-content.md](docs/adding-content.md).** It walks through adding an explainer or book notes, with examples to copy. [CLAUDE.md](CLAUDE.md) goes deeper into how the site is built; it is written for AI coding assistants but works for people too. If you use [Claude Code](https://claude.com/claude-code), `/new-explainer` and `/new-book-notes` walk you through it.

You need [Node 22](https://nodejs.org/), [git](https://git-scm.com/) and a GitHub account. No accounts or keys for the site's services: the build works offline with what's in the repo.

<details>
<summary><b>First time: make your copy</b> (once)</summary>

1. On GitHub, click **Fork** on this repo to make your own copy.
2. Download your copy and install what the build uses:

   ```sh
   git clone https://github.com/<your-name>/minideas.git
   cd minideas
   git remote add upstream https://github.com/minideas/minideas.git
   git fetch upstream
   git checkout -b dev upstream/dev
   npm install
   ```

</details>

### Each article or fix

1. **Start a branch** from the latest **`dev`**:

   ```sh
   git checkout dev
   git pull upstream dev
   git checkout -b my-topic
   ```

2. **Preview it:** run `npm run dev` and open <http://localhost:4321>. The first build takes about 40 seconds; after that, every save rebuilds in a second and reloads the page.
3. **Make your change.**

   > [!TIP]
   > There are no tests: the build is the check. It stops with a list of problems (a missing panel or label, a photo that isn't there, a drawing that outputs `NaN`).

4. **Look at your pages** in light and dark mode, on a wide and a narrow window.
5. **Send it** to your copy on GitHub:

   ```sh
   git add -A
   git commit -m "Add an explainer on QR payments"
   git push -u origin my-topic
   ```

6. **Open a pull request** from your branch into **`dev`**.

   > [!IMPORTANT]
   > Target `dev`, not `main`. Every change to `main` goes live on minideas.com, so only the owner merges into it.

## Guidelines

### 🧩 Explainers

Read "Writing explainers" and "Vietnamese text" in [CLAUDE.md](CLAUDE.md) first. In short:

- ✅ Write for a general curious reader; each idea builds on the last
- ✅ Show a concrete scene rather than a list of definitions
- ✅ Introduce jargon once, in plain words first
- ✅ "Go deeper" links that open without an account
- 🚫 Vendor product lists

### 📚 Books

- ✅ Book notes: the book's ideas in your own words, with short quotes in the edition's wording and the edition credited. They can be drafted with AI tools from your highlights and notes (see below)
- ✅ A full review starts from words you wrote yourself. Its card stack can be drafted with AI tools
- ✅ Any book, fiction or non-fiction. For a novel, write about what it made you think or feel rather than retelling the plot, and warn readers before you give away the ending
- ✅ Photos you took or have the right to use, with a caption in each language you write
- 🚫 Notes or reviews pasted from other sites
- The reviews from Sâu Sách, Duy's old book site, stay as he wrote them; typo reports are welcome.

### 🤖 Using AI

You're welcome to use AI tools to research, draft, draw or translate, except for the text of a full book review (see above). What you send goes out under your name, so check that every fact is right and that it says what you mean. Minideas may also use AI tools, mainly Claude, to help edit or translate what you send (see [Privacy](https://minideas.com/en/privacy/)).

## License

Code contributions are under the MIT License. Writing and drawings are published under CC BY-NC 4.0. You keep the copyright to everything you write or draw, explainers included, and you can publish it anywhere else too, such as your own blog or LinkedIn. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
