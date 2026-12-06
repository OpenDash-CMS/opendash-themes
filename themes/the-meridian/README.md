# The Meridian (`the-meridian`)

An OpenDash CMS **Theme Format V1** showcase theme styled as a modern print broadsheet and digital editorial newsroom.

## Design System & Self-Hosted Typography

- **Palette (`design_tokens.colors`):** Newsprint ground (`#FBFBF9`), editorial card (`#FFFFFF`), high-contrast ink (`#111111`), cobalt secondary accent (`#1D4ED8`), editorial crimson tertiary (`#B91C1C`), muted metadata ink (`#434655`), and `1px` hairline border (`#D6D5D0`).
- **Radii:** Crisp `4px` card/button corners (`2px` badges/pills).
- **Self-Hosted Fonts (`assets/fonts/`):** `Newsreader` (serif headings), `Source Sans 3` (body prose), and `JetBrains Mono` (kicker labels, datelines, and timestamps) bundled as `.woff2` subsets with `assets/fonts/FONT-LICENSES.txt`. Zero external CDN font or stylesheet requests.
- **Tailwind Strategy:** `"tailwind": "runtime"` paired with `--od-token-*` CSS custom property bridges in `assets/style.css`.

## Structure & Features

- **Templates:** `index.html`, `page.html`, `single.html`, `single-post.html`, `archive.html`, `archive-post.html`, `taxonomy.html`, `taxonomy-category.html`, `search.html`, `404.html`, and `page-layouts/{default,full-width,landing}.html`.
- **Template Parts & Studio Editing:** Block-based `template-part/header.html` and `template-part/footer.html` (`part_formats: "blocks"`), plus `<!-- od:layout {"key":"main"} -->` regions on full-document templates and layouts for Studio Mode 1 & Mode 2 editing.
- **Patterns:** `patterns/editorial-dossier-band.json` and `patterns/newsroom-masthead-grid.json` composed strictly from allowed `core/*` blocks.
- **Custom Theme Blocks (`blocks/`):** `broadsheet-frontpage`, `masthead-meta`, `header-brand`, `primary-nav` (with accessible right-edge mobile drawer), `masthead-search`, `archive-rail`, `topics-directory`, `editorial-masthead`, `pitch-desk-info`, `footer-brand`, `footer-links`, and `footer-copyright`.
- **Post Field Group:** Optional editorial metadata declared in `theme.json` (`byline`, `issue_badge`, `photo_credit`, `read_time_override` on `post`).

## Companion Seed Blueprint

Companion sample content and media live separately in `blueprints/the-meridian/blueprint.json` and `blueprints/the-meridian/seed-media/` (never inside the theme package directory), seeding:
- Published `post` articles across `design`, `cities`, `systems`, `culture`, and `long-reads` categories plus topical tags.
- Landing `home` page (`page_layout_key: "landing"`) and `about` page with Editorial Masthead + `pitch-newsroom` `core/contact-form`.
- Primary masthead menu slot and theme options.

## Validation & Packaging

```powershell
opendash check theme themes/the-meridian
opendash pack theme themes/the-meridian --out dist/the-meridian.zip
opendash check theme dist/the-meridian.zip
```
