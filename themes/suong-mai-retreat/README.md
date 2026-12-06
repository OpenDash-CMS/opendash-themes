# Suong Mai Retreat — OpenDash CMS Theme (`suong-mai-retreat`)

Quiet luxury hospitality showcase theme (`Theme Format V1` + `SiteBlueprintV1`) crafted for **Suong Mai Retreat**, a coastal-highland architectural sanctuary set between mountain pines and calm bay waters.

## Design Language & Self-Hosted Assets

- **Color Palette (`design_tokens.colors`):**
  - Primary Deep Pine: `#1D312C` (`primary_text`: `#FFFFFF`)
  - Secondary Champagne Gold: `#755A2C` / accent `#B59461` (`gold_soft`: `#E5C18A`)
  - Tertiary Muted Sage: `#5D7066`
  - Surfaces: Warm Sand `#F7F5F0`, Stone Mist `#F0EEE9`, Alabaster Card `#FFFFFF`
  - Typography Ink: Charcoal `#1E2422`, Muted Slate `#424846`
- **Typography:** Self-hosted OFL subsets of `Playfair Display` (headings/quotes) and `Manrope` (UI/body) under `assets/fonts/` with license attribution in `assets/fonts/FONT-LICENSES.txt`.
- **Styling Runtime:** `"tailwind": "runtime"` paired with `partials/head-tailwind.html` (`@theme inline`) and layered `assets/style.css` bridging `--od-{color,font,radius,spacing,shadow}-*` tokens to `--od-token-*`. Zero external runtime CDN requests.

## Declarations & Content Architecture

- **Custom Post Type (`villa`, `rewrite_base: "villas"`):**
  - Supports `editor`, `featured_image`, `builder`, `excerpt`, and `menu_order`.
  - Field Group `villa_details`: `tagline_label`, `area`, `occupancy`, `water_feature`, `nightly_tariff`, `highlights`, repeatable `amenities` (`icon`, `title`, `description`), and `gallery`.
- **Taxonomy (`villa_tier`, `rewrite_base: "villa-tier"`):**
  - `highland-pool-villas`, `bay-pavilions`, `garden-residences`.
- **Theme Options (`options`):**
  - `inquiry_cta`, `hero_eyebrow`, `coordinates_label`, `reservation_email`, `footer_summary`, `footer_attribution`, `stay_inquiry_form_id`.
- **Templates & Page Layouts:**
  - `index.html`, `page.html`, `single.html`, `single-villa.html`, `archive.html`, `archive-villa.html`, `taxonomy.html`, `taxonomy-villa_tier.html`, `search.html`, `404.html`
  - `page-layouts/`: `default.html`, `full-width.html`, `landing.html` (with `<!-- od:layout {"key":"main"} -->`)
  - `template-part/`: `header.html` (`core/menu` `mobile_drawer: true, mobile_style: "drawer_right"`), `footer.html` (`Powered by OpenDash CMS`), `villa-inquiry.html`, `stay-inclusions.html`
  - `patterns/`: `sanctuary-intro.json`, `included-rituals.json`, `sanctuary-notes-slider.json`

## Routes & Blueprint Seeding

Companion seed package lives outside the theme directory at `blueprints/suong-mai-retreat/` (`blueprint.json` + 19 clean `.webp` images under `seed-media/`):

- `/` — Home (`page_layout_key: "landing"`): cliffside hero, sanctuary intro, alternating 7:5 signature villas, dark pine curated rituals, `core/slider` sanctuary field notes, seasonal journal `core/list`, and inline `stay-inquiry` contact form.
- `/villas` — Villas & Suites archive with tier filter pills and included rituals strip.
- `/villa-tier/<slug>` — Filtered villa tier archives (`highland-pool-villas`, `bay-pavilions`, `garden-residences`).
- `/villas/pine-ridge-pool-villa` — Single Villa showcase with interactive thumbnail gallery switcher (`assets/site.mjs`), sticky Stay Inquiry form, amenities grid, and related villas.
- `/experiences` — Experiences & Stay Inquiry (`page_layout_key: "full_width"`): four alternating rituals with quick prefill anchors (`#stay-inquiry`) and arrival details.
- `/?s=<query>` — Full-text sanctuary search.
- `/missing-404` — Custom 404 sanctuary recovery page.

Apply blueprint to an initialized OpenDash site and start the server (or seed live via `POST /api/v1/blueprint/apply`):

```powershell
opendash --site runtime/suong-mai-retreat blueprint apply blueprints/suong-mai-retreat/blueprint.json --assets-dir blueprints/suong-mai-retreat --mode upsert
```

## Verification Summary (All 5 Gates)

- **Gate 1 (Static, Engine & ZIP):** `check_theme_quality.py`, `opendash check theme themes/suong-mai-retreat`, `opendash pack theme`, and `opendash check theme dist/suong-mai-retreat.zip` passed with 0 errors and 0 warnings.
- **Gate 2 (Empty-Site):** Verified `/` (`200`), `/?s=open` (`200`), and `/missing-404` (`404`) on an unseeded empty instance (`empty_site_ok: true`, 0 page/console errors).
- **Gate 3 (4-Viewport Visual QA):** Verified 28 surfaces across `/`, `/villas`, `/villa-tier/highland-pool-villas`, `/villas/pine-ridge-pool-villa`, `/experiences`, `/?s=villa`, and `/missing-404:404` at `1440x900`, `1024x768`, `390x844`, and `320x568` (`ok: true`, `0px` horizontal overflow, `0` broken images, `0` CSP/external/console errors).
- **Gate 4 (Mobile A11y & Studio Mode 1+2):** Live Playwright browser & Studio verification passed (`a11y_ok: true`, `0` small tap targets `<44x44px` at `390x844` and `320x568`, accessible `Escape`/backdrop mobile drawer with focus return, `mode1_ok: true`, `mode2_ok: true`).
- **Gate 5 (Hygiene):** Zero external URLs, `href="#"` placeholders, credentials, `.db`/`.sqlite` artifacts, or trailing whitespace inside `themes/suong-mai-retreat/` and `blueprints/suong-mai-retreat/`.

---

Powered by OpenDash CMS.
