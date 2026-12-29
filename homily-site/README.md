---
type: context
tags: [digi-twin, homily, site]
owner: Mike
updated: 2026-12-28
status: current
---

# Homily reading site

A plain website for reading the files in `Homilies/`. No packages to install: it needs only Node.

- **New homily:** add `YYYY-MM-DD-name.md` to `Homilies/` and push. It gets its own page, a line in the list and a pane in the window. Nothing here needs an edit.
- **Not ready yet:** `status: draft` in a file's frontmatter keeps it off the site.
- **Netlify:** `netlify.toml` in the repo's root builds this folder. Pushes that touch neither `Homilies/` nor this folder are skipped.
- **Try it here:** `node build.mjs` writes `dist/`. `node check.mjs` then compares every page with its file, letter by letter.
- **Link from a homily to something made for it:** add it to `companions` in `site.json`.

| File | What it does |
|---|---|
| `build.mjs` | Reads the homilies and writes the pages |
| `season.mjs` | The season of the church year for a date, and its colors |
| `window.mjs` | The rose window |
| `style.css` | How it looks, light and dark |
| `check.mjs` | Proves that no word was lost or changed |
| `fonts/`, `vendor/` | IM Fell French Canon, Alegreya and Alegreya Sans (Open Font License); marked (MIT) |
