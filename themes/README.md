# Theme Package Layout (`themes/<slug>/`)

Each theme directory inside `themes/` is a self-contained **OpenDash CMS Theme Format V1** package paired with its reproducible demo `SiteBlueprintV1` payload. See [../README.md](../README.md), [../AGENTS.md](../AGENTS.md), and [../docs/2026-12-06-ten-stitch-demo-themes.md](../docs/2026-12-06-ten-stitch-demo-themes.md).

## Standard Directory Structure

```text
themes/<slug>/
├── README.md                  # Theme overview, route coverage, token summary, QA evidence
├── theme.json                 # Format V1 manifest: design_tokens, menus, options, declarations, enqueue
├── index.html                 # Default / fallback home & loop template
├── page.html                  # Default page template
├── single.html                # Single entry template (+ optional single-<cpt>.html)
├── archive.html               # Archive template (+ optional archive-<cpt>.html)
├── taxonomy.html              # Taxonomy term archive (+ optional taxonomy-<tax>.html)
├── search.html                # Search results template (/?s=...)
├── 404.html                   # Not-found template
├── template-part/
│   ├── header.html            # Shared header chrome (Studio Mode 1 editable)
│   └── footer.html            # Shared footer chrome with "Powered by OpenDash CMS"
├── page-layouts/
│   ├── landing.html           # Primary homepage layout (Reading Settings homepage_page_id)
│   └── full-width.html        # Full-width marketing / utility page layouts
├── blocks/
│   └── <block-slug>/          # Optional custom Studio blocks (only when core/* blocks cannot compose)
│       ├── block.json
│       └── render.html
├── patterns/
│   └── *.json                 # Studio-insertable section & page patterns (without context-bound core blocks)
├── assets/
│   ├── fonts/                 # Self-hosted OFL .woff2 subsets + FONT-LICENSES.txt (0 external CDN fonts)
│   ├── style.css              # Design tokens (--od-*), responsive rules, component styles
│   ├── *.mjs                  # Progressive-enhancement vanilla JS modules
│   └── screenshot.webp        # Theme thumbnail preview for Admin Appearance screen
├── languages/                 # Optional .pot / .po / .mo localization catalogs
├── functions.js               # Optional Boa script-mode hooks/filters (declared in theme.json)
├── blueprint.json             # SiteBlueprintV1 demo pages, CPT entries, terms, menus, contact forms
└── seed-media/                # Self-contained local image/media assets referenced by blueprint.json
```
