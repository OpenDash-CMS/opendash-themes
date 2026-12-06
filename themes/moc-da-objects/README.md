# Moc & Da Objects (`moc-da-objects`)

Standalone OpenDash CMS **Theme Format V1** + **SiteBlueprintV1** package for an artisanal solid wood and carved stone furniture showroom (**Swiss Grid / Japandi**).

## Visual System & Self-Hosted Typography

- **Palette (`design_tokens.colors`):**
  - Primary (Dark Walnut): `#3B2F2F` (`primary_text`: `#FFFFFF`)
  - Secondary (Raw Terracotta): `#B4532A`
  - Tertiary (Warm Stone): `#7A7267`
  - Gallery Neutral / Surface: `#F8F7F4` (`surface_card`: `#FFFFFF`, `surface_low`: `#F4F3F0`)
  - Architectural Border: `#DCD8CF` (`1px` structural hairline grids)
  - Radii (`ROUND_FOUR`): `4px` (`card`, `button`, `pill`)
- **Typography (`assets/fonts/` + `FONT-LICENSES.txt`):**
  - Self-hosted OFL `.woff2` subsets (zero external CDN requests):
    - Heading / UI: **IBM Plex Sans**
    - Editorial Body: **IBM Plex Serif**
    - Technical Metadata / SKU / Dimensions: **JetBrains Mono**

## Schema & Content Declarations (`theme.json`)

- **Custom Post Type:** `furniture_object` (`rewrite_base: "catalogue"`, `has_archive: true`, `default_sort: "menu_order_asc"`)
- **Taxonomies:** `object_category` (`seating`, `tables`, `lighting`, `storage`) and `material` (`solid-ash`, `smoked-oak`, `honed-basalt`, `ceramic`)
- **Custom Field Group (`furniture_object_specs`):** `sku`, `dimensions`, `finish`, `lead_time`, `seat_height`, `weight`, `origin`, `edition_status`, `gallery`
- **Custom Block:** `moc-da-objects/object-card` (loop-compatible bordered Swiss grid specification card)
- **Studio Support:** Mode 1 block-based `template-part/header.html` (`core/site-brand`, `core/menu` with `drawer_right`, `core/button`) & `template-part/footer.html` (4-column bordered grid + `Powered by OpenDash CMS`), Mode 2 `<!-- od:layout {"key":"main"} -->` on `index.html`, `page.html`, `single-furniture_object.html`, and `page-layouts/{default,full-width,landing}.html`, plus 4 block patterns (`home_landing`, `material_anatomy`, `showroom_viewing`, `catalogue_trade_callout`).

## Templates & Principal Routes

- `/` — `page-layouts/landing.html` (seeded `home` page) with `index.html` fallback
- `/catalogue` — `archive-furniture_object.html` (category & material facet filter bar + 4-column Swiss grid)
- `/catalogue/<slug>` — `single-furniture_object.html` (2-column split spec sheet, thumbnail switcher, finish swatch sync, millimeter spec table, trade quote `core/contact-form`, related objects)
- `/object-category/<slug>` / `/material/<slug>` — `taxonomy-object_category.html`, `taxonomy-material.html`, `taxonomy.html`
- `/showroom` — `page.html` / `page-layouts/default.html` (material library `core/spec-list`, `core/tabs`, workshop `core/gallery`, showroom appointment `core/contact-form`)
- `/?s=<query>` — `search.html` (`core/search-form` + `core/search-results`)
- `404` — `404.html`

## Blueprint Seeding (`blueprints/moc-da-objects/`)

`blueprints/moc-da-objects/blueprint.json` + `blueprints/moc-da-objects/seed-media/` seed 28 `.webp` images, 2 contact forms (`trade-quote`, `showroom-appointment`), 8 taxonomy terms (`object_category` + `material`), 12 `furniture_object` catalogue items (`MD-01` through `MD-12`), `home` and `showroom` pages, primary navigation menu, theme options, and Reading Settings (`homepage_page_id` pointing to `home`).

```powershell
opendash --site <site-dir> blueprint apply blueprints/moc-da-objects/blueprint.json --assets-dir blueprints/moc-da-objects --mode upsert
```

## Verification Summary

- **Gate 1 (Static, Engine & ZIP):** `check_theme_quality.py` (`0` errors, `0` warnings), `opendash check theme themes/moc-da-objects` (`ok: true`), `opendash pack theme`, and `opendash check theme dist/moc-da-objects.zip` (`ok: true`).
- **Gate 2 (Empty-Site):** Verified `/` (`200`), `/?s=open` (`200`), and `/missing-404` (`404`) with `empty_site_ok: true` and `0` JS/console errors.
- **Gate 3 (4-Viewport Visual QA):** `24/24` checks passed across `1440x900`, `1024x768`, `390x844`, and `320x568` (`/`, `/catalogue`, `/catalogue/md-01-low-ash-lounge-chair`, `/showroom`, `/?s=ash`, `/missing-404:404`) with `0px` horizontal overflow, `0` broken images, and `0` console/CSP/external errors.
- **Gate 4 (A11y & Studio Mode 1+2):** `a11y_ok: true` (`0` interactive targets under `44x44px`, mobile `core/menu` drawer open/Escape/backdrop/focus return verified), `mode1_ok: true`, `mode2_ok: true`, and `studio_ok: true`.
