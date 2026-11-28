# Before You Ship

**Learn how software really works, so you know what your AI builds before you ship it to real people.**

Free lessons on software fundamentals for people who build apps with AI. No login, no paywall, no tracking cookies. Level 1 starts from zero, and every lesson explains a new word the first time it uses it.

**[Open the site →](https://beforeyouship.sharpeye.work)**

![The Before You Ship home page: a paper harbour scene where a cargo ship carries app windows to the houses of real people, with the title card "Before you ship." in the middle](docs/home.webp)

## What you get

### 68 lessons in 5 levels

| Level | Lessons | What it covers |
|-------|:-------:|----------------|
| 1. Foundations | 18 | How the web works, where code and data live, how to undo and debug |
| 2. Builder | 18 | Safe, correct features, and the security holes AI often writes |
| 3. Shipping | 9 | Testing, deploying safely, knowing when it breaks, controlling costs |
| 4. Reliability & scale | 16 | Staying fast and correct under real load: databases, concurrency, caching, limits |
| 5. Systems & architecture | 7 | How bigger systems stay reliable, and the calls AI can't make for you |

Most lessons take 10 to 20 minutes. All of them together take about 18 hours.

### Every lesson has

- **A real problem to start from**, like "You pressed Enter. What happened in the next second?"
- **Plain English**: short sentences, and no word used before it's explained.
- **Diagrams** that show how the parts connect.
- **Experiments** you can try on a real app.
- **A quiz** at the end, graded in your browser (408 questions in total).
- **"Ask your AI" prompts** to check your own app.
- **References** to the sources behind each fact.
- **A "Report a mistake" link** that opens an issue about that lesson.

### Tools

- **Where should I start?** A short placement test (3 questions per level, with an "I'm not sure" option) that suggests your first lesson.
- **Review mode.** Quiz questions from lessons you've finished come back after 1, 2, 4, 8 and 16 days, so you remember them.
- **Pre-ship checklist.** Every red flag from every lesson in one list (268 items) you can tick. Each item links to its lesson. "Copy as a prompt" turns the levels you've reached into a prompt for your AI tool.
- **Glossary.** 382 key words in plain English, with a filter, level buttons and an A to Z index.
- **Prompt library.** All 216 "Ask your AI" prompts, grouped by level, with copy buttons.

### And

- **Progress stays in your browser.** Mark a lesson as completed and it's saved on your device. There are no accounts.
- **Works on phones.** Code and tables wrap, so no page scrolls sideways.
- **Fast and static.** Every page is plain HTML built ahead of time, with only small scripts for the quiz, progress and tools.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## How it's built

- [Astro](https://astro.build) builds every page to static HTML.
- Lessons are Markdown files in `content/lessons/<slug>.md`, one per lesson. Each lesson's quiz lives in its frontmatter.
- Pages are in `src/pages/`, the shared layout is `src/layouts/PaperLayout.astro`, and the paper style is in `src/components/papercraft/`.
- Diagrams are SVG files in `public/diagrams/`.

## Writing a lesson

- The plan, levels and writing rules live in [MVP.md](MVP.md). The short version for writers is [content/WRITER-BRIEF.md](content/WRITER-BRIEF.md), and diagrams follow [content/DIAGRAM-GUIDE.md](content/DIAGRAM-GUIDE.md).
- Check lessons against the rules before you open a pull request:

  ```bash
  npm run check:lessons                   # all lessons
  npm run check:lessons -- cors webhooks  # just these
  ```

## Found a mistake?

Every lesson has a "Report a mistake" link that opens an issue from a template. You can also [open an issue](https://github.com/sharpeye08/before-you-ship/issues) directly. Accuracy matters more than anything here, so thank you.

## Credits

The site's paper look is based on [papercraft](https://github.com/xikhar/papercraft) by Shikhar, released under the MIT licence. A few helper functions are copied from it into `src/components/papercraft/paperkit.js`, with the original licence notice kept at the top of that file.
