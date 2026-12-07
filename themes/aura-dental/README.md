# Aura Dental — OpenDash CMS Theme (`aura-dental`)

Warm, daylight-minimalist Dental & Wellness Clinic showcase theme built for **OpenDash CMS Theme Format V1** (`manifest_version: 1`) with an accompanying **SiteBlueprintV1** demo package kept separately under `blueprints/aura-dental/`.

## Visual Identity & Design Tokens

- **Palette:** Deep Teal primary (`#0F766E`, hover `#005C55`), Warm Peach secondary (`#F59E6C`, soft `#FFDBCA`), Navy tertiary (`#1E3A5F`), Soft Mint canvas (`#F4F9F7`), White card surfaces (`#FFFFFF`), Deep Slate ink (`#172B36`).
- **Shape & Surfaces:** `12px` rounded card and button radii (`ROUND_TWELVE`), hairline borders, subtle elevation shadows, and offline Tailwind CSS v4 runtime (`"tailwind": "runtime"` bridged via `partials/tailwind-theme.html` and `--od-token-*`).
- **Self-Hosted Typography:** `Lexend` (headings/labels) and `Inter` (body) `.woff2` font subsets bundled locally under `assets/fonts/` with `FONT-LICENSES.txt` (SIL OFL 1.1). Zero external CDN requests.

## Schema & Theme Structure

- **Custom Post Types & Taxonomy (`theme.json` `declarations`):**
  - `treatment` (`rewrite_base: "treatments"`) with `treatment_details` field group (`duration`, `fee_range`, `comfort_note`, `icon_name`, `accent_tone`, `steps` repeater).
  - `doctor` (`rewrite_base: "doctors"`) with `doctor_details` field group (`role_title`, `languages_spoken`, `specialty_badge`, `accent_tone`).
  - `treatment_category` taxonomy (`rewrite_base: "treatments/category"`).
- **Theme Options (`options`):** `clinic_phone`, `book_cta_link`, `clinic_hours`, `hero_eyebrow`, `insurance_banner_text`.
- **Template Parts (`part_formats: "blocks"`):**
  - `template-part/header.html`: sticky clinical header with `aura-dental/header-brand`, `core/menu` (`slot_key: "primary"`, `mobile_drawer: true`, `mobile_style: "drawer_right"`), and `aura-dental/header-actions`.
  - `template-part/footer.html`: `aura-dental/footer-brand`, `core/menu` (`slot_key: "footer"`), privacy link, and `"Powered by OpenDash CMS"` attribution.
- **Templates & Page Layouts:**
  - Root templates: `index.html`, `page.html`, `single.html`, `single-treatment.html`, `single-doctor.html`, `archive.html`, `archive-treatment.html`, `archive-doctor.html`, `taxonomy.html`, `taxonomy-treatment_category.html`, `search.html`, `404.html`.
  - Page layouts: `page-layouts/default.html`, `page-layouts/full-width.html`, `page-layouts/landing.html`.
- **Custom Blocks (`blocks/`):** `header-brand`, `header-actions`, `footer-brand`, `treatment-card`, `doctor-card`, `treatment-hero`, `treatment-steps`, `treatment-specialists`, `insurance-banner`, `studio-locations`, `faq-sidebar` (treatments & category filtering now uses built-in `core/archive-loop` `show_taxonomy_filter`).
- **Patterns (`patterns/`):** `home_hero`, `clinic_locations_cta`, `first_visit_checklist`.

## Demo Blueprint (`blueprints/aura-dental/`)

Keep demo content separate from `themes/aura-dental/` so `opendash pack theme` produces a clean Theme Format V1 package:

```powershell
# 1. Initialize an isolated site and copy the theme
opendash --site runtime/aura-dental init --force
Copy-Item -Recurse themes/aura-dental runtime/aura-dental/themes/aura-dental

# 2. Apply the demo blueprint and seed media
opendash --site runtime/aura-dental blueprint apply blueprints/aura-dental/blueprint.json --assets-dir blueprints/aura-dental --mode upsert
```

## Verification Summary

- **Empty-Site Gate (Gate 2):** Verified `/`, `/?s=open` (`200`), and `/missing-404` (`404`) with `empty_site_ok: true` and `0` page/console errors before applying `blueprint.json`.
- **4-Viewport Visual QA (Gate 3):** Verified `28/28` route×viewport checks (`ok: true`, `0px` horizontal overflow, `0` broken images, `0` CSP/console/page/external-request errors) across `1440x900`, `1024x768`, `390x844`, and `320x568` for `/`, `/treatments`, `/treatments/routine-exam-and-clean`, `/locations`, `/faq`, `/?s=exam`, and `/missing-404:404`.
- **Accessibility & Studio Mode 1+2 (Gate 4):** Verified `ok: true`, `a11y_ok: true` (all mobile interactive tap targets `>= 44x44px`, keyboard `Escape` + focus return + backdrop close on the `core/menu` drawer), `mode1_ok: true`, and `mode2_ok: true`.
- **Static & Package Validation (Gate 1):** Validate with `check_theme_quality.py`, `opendash check theme themes/aura-dental`, `opendash pack theme themes/aura-dental --out dist/aura-dental.zip`, and `opendash check theme dist/aura-dental.zip`.
