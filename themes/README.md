# Theme Package Layout (`themes/<slug>/`)

Each theme directory inside `themes/` is a pure **OpenDash CMS Theme Format V1** package paired with its reproducible demo `SiteBlueprintV1` payload in `../blueprints/<slug>/`. See [../README.md](../README.md), [../AGENTS.md](../AGENTS.md), [../blueprints/README.md](../blueprints/README.md), and [../docs/2026-12-06-ten-stitch-demo-themes.md](../docs/2026-12-06-ten-stitch-demo-themes.md).

## Standard Directory Structure

```text
themes/<slug>/
├── README.md                  # Theme overview, route coverage, token summary, QA evidence (ignored on pack)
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
└── functions.js               # Optional Boa script-mode hooks/filters (declared in theme.json)
```

Reproducible demo content (`blueprint.json` + `seed-media/`) lives separately at `blueprints/<slug>/` so `opendash check theme themes/<slug>` and `opendash pack theme themes/<slug> --out dist/<slug>.zip` stay strictly compliant with Format V1 directory allowlists.
