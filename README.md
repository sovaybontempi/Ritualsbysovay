# Rituals by Sovay — Site Guide

## Files

```
ritualsbysovay/
├── index.html          ← main homepage
├── styles.css          ← all site styles
├── post-styles.css     ← additional styles for post pages only
├── witchscript.js      ← witchscript on/off button for grimoire text
├── fonts/              ← witchscript font files (woff2)
├── post-template.html  ← copy this to create each grimoire entry
├── posts/              ← create this folder, put post pages here
│   └── your-post.html  ← renamed copies of post-template.html
└── images/
    ├── hero.jpeg       ← 800 × 1000px (4:5 portrait)
    ├── about.jpeg      ← 600 × 800px (3:4 portrait)
    ├── post-1.jpeg     ← 1100 × 620px (16:9 landscape) per post
    ├── post-2.jpeg
    └── og-image.jpg    ← 1200 × 630px for social sharing
```

---

## Adding a grimoire entry

1. Create a `posts/` folder if it doesn't exist
2. Duplicate `post-template.html` into `posts/` — rename it to match the entry title, e.g. `posts/candle-spell-clarity.html`
3. Open the new file and replace every `REPLACE` with your content
4. Add a matching image to `images/` (e.g. `images/post-7.jpeg`)
5. In `grimoire.html`, duplicate one of the `.grimoire-card` blocks
6. Update the `href`, image `src`, date, title, and excerpt on the new card

The homepage grimoire section is just a short teaser linking to `grimoire.html`; it has no cards.

### Witchscript

Grimoire entries show in the regular site font by default. The "Aa" button next to the light/dark toggle (from `witchscript.js`) switches them to Sovay's own witchscript font (`fonts/`) and remembers the choice: the post title and body on every post page, and the title and excerpt on every `.grimoire-card`. Nothing extra is needed for a new post or card, as long as the post page keeps the `<script src="../witchscript.js"></script>` line from `post-template.html`. The styles live under "WITCHSCRIPT GRIMOIRE TEXT" in `styles.css`.

---

## Adding an event

Full event details live on `events.html`, not on the homepage. The homepage `#section-events` section is just a short teaser linking to that page.

In `events.html`, duplicate an `.event-detail-card` block inside `.events-detail-list`. Update the eyebrow (category/location), title, meta line, body paragraphs, and the action link(s) — mailto or an external URL. Add a `.event-detail-image` block at the top of the card if there's a photo, or leave it off for text-only events.

---

## Replacing your bio

Search for `REPLACE` in `index.html` — the bio section has three paragraph slots and four credential tiles. Fill them in directly. Remove credential tiles you don't need, or add more by duplicating a `.credential` div.

---

## Customising colors

Edit the brand tokens at the top of `styles.css`:

| Token | Current | What it controls |
|---|---|---|
| `--primary` | `#a87dd8` | Purple accent — labels, links, dates |
| `--primary-dark` | `#5c3490` | Darker purple — button fills, borders |
| `--accent` | `#c9a0e8` | Lighter lavender — pull quotes |
| `--bg` | `#09070e` | Page background |
| `--text` | `#ddd5f0` | Main text color |

---

## Email address

The contact email is currently `sovay@ritualsbysovay.com`. Search for this string across all files and replace with your actual address.
