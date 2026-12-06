# Ember & Hearth (`ember-hearth`)

**Ember & Hearth** is a standalone OpenDash CMS **Theme Format V1** package designed for a wood-fired bistro, sourdough hearth, and single-origin coffee roastery (**Warm Vintage Craft**). Demo content and seed imagery live separately in `blueprints/ember-hearth/`.

## Visual Identity & Design Tokens

All design tokens are declared in `theme.json` using singular `design_tokens` (`--od-{color,font,radius,spacing,shadow}-*`) and rendered with self-hosted OFL fonts under `assets/fonts/` (`FONT-LICENSES.txt`):

- **Colors:** Terracotta primary (`#9E3B24`), forest green contrast secondary (`#24382E`), antique brass tertiary (`#C48F45`), warm cream surface (`#FAF4E8`), parchment alt surface (`#F3E9D6`), espresso ink (`#231C18`), warm clay border (`#DDC0B9`).
- **Typography:** `Vollkorn` (normal `400..700` variable subsets + `400` italic subsets) for display headings; `Be Vietnam Pro` (`400`, `500`, `600`, `700` normal + `400` italic subsets) for UI copy, navigation, and body text. Zero external CDN font or script requests.
- **Radii & Layout:** `ROUND_EIGHT` (`8px` cards/buttons), `1280px` container width, `896px` narrow editorial width, `80px` header height, `"tailwind": "runtime"`.

## Package Structure

- `theme.json` — Theme V1 manifest (`templates`, `parts`, `part_formats`, `part_editor`, `page_layouts`, `patterns`, `menus`, `options`, `declarations`, `assets`, `styles`, `scripts`, `screenshot`).
- **Root Templates:** `index.html`, `page.html`, `single.html`, `single-menu_item.html`, `archive.html`, `archive-menu_item.html`, `taxonomy.html`, `taxonomy-menu_section.html`, `search.html`, `404.html`.
- **Template Parts:** `template-part/header.html` (`core/menu` with `mobile_drawer: true`, `mobile_style: "drawer_right"`, `core/site-brand`, `core/button` bound to `header_cta_link`) and `template-part/footer.html` (`ember-hearth/footer-brand`, `core/menu`, `"Powered by OpenDash CMS"` attribution).
- **Page Layouts:** `page-layouts/default.html`, `page-layouts/full-width.html`, `page-layouts/landing.html` (all Studio-editable with `<!-- od:layout {"key":"main"} -->`).
- **Patterns:** `patterns/home_hero.json`, `patterns/seasonal_menu_tabs.json`, `patterns/craft_provenance_band.json`, `patterns/dining_rooms_grid.json`.
- **Custom Theme Blocks:** `ember-hearth/footer-brand`, `ember-hearth/dining-room-card`, `ember-hearth/menu-spec-grid`, `ember-hearth/hearth-menu-directory`.
- **Assets & Icons:** `assets/style.css`, `assets/site.mjs`, `assets/screenshot.webp` (`1440×900`), `assets/fonts/*`, and geometry-only SVGs under `icons/` (`car.svg`, `coffee.svg`, `flame.svg`, `leaf.svg`, `utensils.svg`).

## Content Model & Blueprint (`blueprints/ember-hearth/`)

- **Custom Post Type:** `menu_item` (`rewrite_base: "dishes"`) with supports for `editor`, `featured_image`, `excerpt`, and `menu_order`.
- **Taxonomy:** `menu_section` (`rewrite_base: "menu-section"`, single-selection).
- **Field Group (`menu_item_details`):** `price`, `dietary` (`V` / `GF` badges), and `origin`.
- **Theme Options (`options`):** `header_cta_link`, `dining_hours`, `footer_copyright`, `private_dining_email`.
- **Seeded Demo (`blueprints/ember-hearth/blueprint.json` + `seed-media/img-01..08.webp`):**
  - Pages: `/` (`home`), `/menu`, `/story`, `/reserve`.
  - Terms: `small-plates`, `wood-fired-mains`, `morning-roastery`, `natural-wine-tea` (`20` seeded `menu_item` dishes across all 4 sections).
  - Menu & Form: `primary_nav` (`primary` slot) and `table-reservation` Contact Form (`core/contact-form`).

## Local Preview & QA Notes

- **Routes verified:** `/`, `/menu`, `/story`, `/reserve`, `/?s=roast`, `/dishes`, `/missing-404` (`404`).
- **Verification Gates:**
  - Empty-site isolation check (unseeded empty instance): `empty_site_ok: true` (`/`, `/?s=open`, `/missing-404:404`).
  - 4-viewport visual & responsive QA (`visual_qa_runner.py` across `1440x900`, `1024x768`, `390x844`, `320x568`): `ok: true` across `28` surface checks (`0px` horizontal overflow, `0` broken images, `0` external URLs, `0` console/page/CSP errors).
  - Accessibility & OpenDash Studio QA (Playwright browser & Studio verification): `ok: true`, `a11y_ok: true` (`>= 44×44px` interactive tap targets on `390x844` and `320x568`, accessible `core/menu` right drawer with Escape/backdrop close & focus restoration), `mode1_ok: true`, `mode2_ok: true` (19 Studio targets, live `index` save/reload/reset verified).
  - Static & archive checks (`check_theme_quality.py`, `opendash check theme`, `opendash pack theme`, and `opendash check theme dist/ember-hearth.zip`): `ok: true` (`0` errors, `0` warnings).
