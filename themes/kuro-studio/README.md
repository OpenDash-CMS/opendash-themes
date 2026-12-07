# Kuro Studio — OpenDash CMS Theme (`Theme Format V1`)

Dark neo-editorial creative and digital agency showcase theme (`kuro-studio`) with high-contrast monochrome typography, architectural surfaces (`#0B0C0E` canvas, `#141619` surface, `#26292E` hairline borders), international orange accents (`#FF4D1C`), and self-hosted OFL typography (`Bricolage Grotesque`, `Inter`, `JetBrains Mono`).

## Features & Architecture

- **Zero External Runtime Requests:** All fonts (`assets/fonts/*.woff2` + `FONT-LICENSES.txt`), styles (`assets/style.css`), progressive module JS (`assets/site.mjs`), and visual media are strictly self-hosted. Uses OpenDash `"tailwind": "runtime"` paired with singular `--od-{color,font,radius,spacing,shadow}-*` design tokens bridged via `--od-token-*`.
- **Content Declarations (`theme.json`):**
  - Custom Post Type `project` (`rewrite_base: "work"`, archive pagination at `6` entries/page)
  - Custom Taxonomy `work_category` (`rewrite_base: "work-category"`, hierarchical)
  - ACF-style field group `project_details` attached to `project`: `client`, `year`, `services`, `summary_quote`, `gallery`
- **Templates & Page Layouts:**
  - Studio-editable regions (`<!-- od:layout {"key":"main"} -->`) across `index.html`, `page.html`, and `page-layouts/{default,full-width,landing}.html`
  - Portfolio & case study routes: `archive-project.html` (`/work`), `taxonomy-work_category.html` (`/work-category/<slug>`), `single-project.html` (`/work/<slug>`)
  - Journal & utility routes: `archive-post.html`, `archive.html`, `taxonomy.html`, `single-post.html`, `single.html`, `search.html` (`/?s=...`), `404.html`
- **Core Block Reuse & Custom Studio Blocks:**
  - `template-part/header.html` uses `core/section`, `core/stack`, `core/menu` (`mobile_drawer: true`, `mobile_style: "drawer_right"`), `core/button`, and `kuro-studio/header-brand`.
  - `template-part/footer.html` uses `core/section`, `core/row`, `core/column`, `core/text` (`"Powered by OpenDash CMS"`), and `kuro-studio/footer-brand`.
  - Static editorial bands (`manifesto`, `project CTA`) compose cleanly from `core/{section,row,column,stack,text,button}`, while `11` specialized domain/loop blocks live under `blocks/*/`.

## Companion Blueprint Seed (`blueprints/kuro-studio/`)

Sample media (`seed-media/img-01.webp`..`img-18.webp`), `project-brief` native `core/contact-form`, `work_category` & `category` terms, `home`/`studio`/`journal` pages, `8` project case studies, `8` journal essays, and `primary` navigation live separately in `blueprints/kuro-studio/blueprint.json`.

> Note: OpenDash serves the public `/studio` route natively (`#capabilities` and `#project-brief`) alongside `/admin/#/studio/...`, while archive filters on `/work` and `/posts` use `core/archive-loop` `show_taxonomy_filter`.

## Local Verification Summary

```powershell
# Static theme & ZIP validation
python check_theme_quality.py themes/kuro-studio --opendash-bin ../opendash-cms/cms/target/debug/opendash.exe --json
opendash.exe check theme themes/kuro-studio
opendash.exe pack theme themes/kuro-studio --out dist/kuro-studio.zip
opendash.exe check theme dist/kuro-studio.zip
```
