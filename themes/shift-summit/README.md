# SHIFT Summit 2026 — OpenDash CMS Theme (`shift-summit`)

Vibrant Swiss-graphic dark conference theme for **SHIFT Summit 2026** (Design & AI Conference — Singapore), built for OpenDash CMS `Theme Format V1` and paired with `blueprints/shift-summit/blueprint.json`.

## Features & Design Tokens

- **Palette & Typography:** Deep void-indigo canvas (`#0E0B1A`), elevated card surfaces (`#18142C` / `#221D3A`), hairline borders (`#2D264C`), acid lime primary accent (`#C8FF3D`), hot magenta secondary (`#FF3D8A`), and indigo tertiary (`#6366F1`). Self-hosted OFL fonts (`Barlow Condensed`, `Be Vietnam Pro`, `Space Mono`) bundled in `assets/fonts/` (`FONT-LICENSES.txt`) with zero external CDN requests.
- **Singular Token Contract:** `theme.json` defines `design_tokens` (`colors`, `fonts`, `radii`, `spacing`, `shadows`) bridged via `--od-*` to `--od-token-*` CSS custom properties in `assets/style.css`.
- **Content Architecture (`declarations`):**
  - Custom Post Types: `speaker` (`rewrite_base: "speakers"`, fields `role`, `company`, `talk_title`, `city`, `handle`, `featured`) and `session` (`rewrite_base: "sessions"`, fields `time`, `stage`, `speaker`, `speaker_slug`, `takeaways`, `spotlight`).
  - Taxonomies: `track` (`rewrite_base: "tracks"`: `01 Interface Craft`, `02 Resilient Systems`, `03 Human-Centered AI`) and `day` (`rewrite_base: "days"`: `Day 01 — Dec 18`, `Day 02 — Dec 19`, `Hands-On Workshops`).
- **Studio Editing & Reusable Blocks:**
  - `part_editor` supports Studio **Mode 1** editing for `header` and `footer` block parts (`core/menu` with accessible right off-canvas mobile drawer `drawer_right`, `"Powered by OpenDash CMS"` attribution).
  - `page_layouts` (`default`, `full_width`, `landing`), Studio patterns (`home_hero`, `tracks_grid`, `venue_faq`, `pass_tiers`, `lightning_cta`), and 6 scoped theme blocks (`shift-summit/{header-brand,hero-poster,track-grid,session-list,venue-card,schedule-spotlight}`) complement core `core/countdown`, `core/tabs`, `core/accordion`, `core/pricing-card`, `core/list`, and `core/contact-form` (`quick-pass-inquiry`, `pass-inquiry`).

## Local Setup & Seeding

1. Copy `themes/shift-summit` into `<site-root>/themes/shift-summit`.
2. Initialize and seed your isolated site with `SiteBlueprintV1`:

```powershell
opendash --site <site-root> init --port 18808 --origin http://127.0.0.1:18808 --force
opendash --site <site-root> blueprint apply blueprints/shift-summit/blueprint.json --assets-dir blueprints/shift-summit --mode upsert
opendash --site <site-root> serve --port 18808
```

3. After seeding via offline CLI `blueprint apply`, save permalinks (`/api/admin/settings/permalinks`) and rebuild the FTS5 search index (`/api/admin/tools/search/reindex`) in OpenDash Admin (or seed live via `POST /api/v1/blueprint/apply`).

## Validation & Packaging

```powershell
opendash check theme themes/shift-summit
opendash pack theme themes/shift-summit --out dist/shift-summit.zip
opendash check theme dist/shift-summit.zip
```
