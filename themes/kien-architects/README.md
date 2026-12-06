# Kien Architects — OpenDash CMS Theme (`kien-architects`)

Scandinavian Soft Minimalism theme package for contemporary architecture, interior design, and spatial craft studios.

## Design System & Typography

- **Palette (`design_tokens.colors`):**
  - Primary / Ink: `#2A2825` (warm charcoal)
  - Primary Text / Surface: `#FAF8F4` (natural paper)
  - Secondary / Warm Stone: `#8C7A6B`
  - Tertiary / Sage Slate: `#5E6459`
  - Neutral / Surface Alt: `#F5F2EC` (limestone canvas)
  - Card Surface: `#FFFFFF`
  - Border: `#DFD9CE` (hairline stone)
  - Muted / Accent: `#5C5750` / `#6C5B4D`
- **Radii:** `ROUND_FOUR` (`2px` small, `4px` cards/buttons/pills).
- **Self-Hosted Fonts (`assets/fonts/`):** `EB Garamond` (headings) and `Work Sans` (UI and editorial body) bundled as `.woff2` subsets with SIL OFL 1.1 terms in `assets/fonts/FONT-LICENSES.txt` and zero external runtime CDN requests.
- **Tailwind Mode:** `"tailwind": "runtime"` with `<style type="text/tailwindcss">@theme { ... }</style>` bridging singular `--od-*` design tokens cleanly.

## Content Architecture & Declarations (`theme.json`)

- **Custom Post Type (`project`):** Public architectural monographs (`rewrite_base: "projects"`, ordered by `menu_order_asc`), paired with custom field group `project_specs` (`location`, `year`, `area`, `materials`, `subtitle`, `plan_drawing`, `plan_caption`, `gallery`, `gallery_captions`).
- **Taxonomy (`project_type`):** Project Typologies (`rewrite_base: "project-type"`), seeded with *Residential*, *Cultural*, and *Hospitality*.
- **Editorial Journal (`post`):** Practice Journal essays organized via built-in `category` terms (*Material Research*, *Passive Design*, *Field Notes*) and surfaced on `/journal`, `/posts`, and `/category/<slug>`.
- **Templates (`10`):** `index.html`, `page.html`, `single.html`, `single-project.html`, `archive.html`, `archive-project.html`, `taxonomy.html`, `taxonomy-project_type.html`, `search.html`, `404.html`.
- **Page Layouts (`3`):** `page-layouts/default.html` (`default`), `page-layouts/full-width.html` (`full_width`), `page-layouts/landing.html` (`landing`).
- **Template Parts (`4`):** Block-mode `header.html` (`core/site-brand`, off-canvas `core/menu` right drawer) and `footer.html` (including `"Powered by OpenDash CMS"`), plus dynamic HTML fragments `journal-feed.html` and `project-grid.html`.
- **Custom Studio Blocks (`blocks/`):**
  - `kien-architects/hero-project` — Full-bleed monograph hero with fallback query to lead project.
  - `kien-architects/selected-works-grid` — Asymmetrical 12-column architectural project grid.
  - `kien-architects/materials-diptych` — Split editorial narrative and staggered dual material study frame.
- **Studio Patterns (`patterns/`):** `philosophy_band`, `materials_diptych`, and `consultation_cta`.
- **Theme Options (`8`):** `studio_tagline`, `consultation_cta`, `studio_email`, `studio_phone`, `studio_hanoi_address`, `studio_hcmc_address`, `footer_summary`, `footer_attribution`.

## Seeding & Verification

Companion `SiteBlueprintV1` seed data and self-contained media live outside the theme folder under `blueprints/kien-architects/` (`blueprint.json` + `seed-media/*.webp`):

1. Validate and pack the theme folder:
   - `opendash check theme themes/kien-architects`
   - `opendash pack theme themes/kien-architects --out dist/kien-architects.zip`
   - `opendash check theme dist/kien-architects.zip`
2. Initialize an isolated site, copy `themes/kien-architects` into `<site-root>/themes/kien-architects`, apply the blueprint (`opendash --site <site-root> blueprint apply blueprints/kien-architects/blueprint.json --assets-dir blueprints/kien-architects --mode upsert`), and run `opendash --site <site-root> theme reload kien-architects`.
3. After starting `opendash --site <site-root> serve`, save permalinks and rebuild the FTS5 search index in OpenDash Admin (or seed live via `POST /api/v1/blueprint/apply`).
