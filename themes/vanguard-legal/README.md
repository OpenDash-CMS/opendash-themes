# Vanguard Legal (`vanguard-legal`)

Editorial Authority Corporate law firm and strategic advisory showcase theme for **OpenDash CMS** (`Theme Format V1` + `SiteBlueprintV1`).

## Design Tokens & Typography

- **Palette:** `#0F1F38` (midnight navy primary), `#9A7B4F` / `#755A31` (antique bronze accents & high-contrast ink), `#475569` (slate tertiary), `#F9F8F5` (warm ivory canvas), `#FFFFFF` (panel surfaces), `#C5C6CE` (hairline borders).
- **Radius:** `4px` (`ROUND_FOUR`).
- **Self-Hosted Fonts:** `Merriweather` (headings) and `IBM Plex Sans` (body/UI), bundled locally as OFL-1.1 `.woff2` subsets under `assets/fonts/` with `FONT-LICENSES.txt` and zero external runtime CDN requests.
- **Styling Runtime:** Uses OpenDash offline Tailwind v4 (`"tailwind": "runtime"`) alongside singular `--od-*` design tokens in `theme.json` and `assets/style.css`.

## Content Schema & Templates

Declared cleanly inside `theme.json`:

- **Custom Post Type:** `practice_area` (`rewrite_base: "practices"`, `has_archive: true`) with fields `practice_number`, `lead_partner`, `jurisdiction`, `capabilities`, `topic_slug`, and `icon_name`.
- **Taxonomy:** `insight_topic` (`rewrite_base: "topics"`) for legal briefings and regulatory insights.
- **Field Group (`post`):** `briefing_editorial_meta` (`author`, `jurisdiction`, `executive_summary`, `read_time`, `related_practice_label`, `related_practice_url`, `featured_briefing`).
- **Templates & Page Layouts:**
  - Home (`page-layouts/landing.html`, `/` via seeded `home` page, empty-site fallback via `index.html`)
  - Practice Areas Directory & Single (`archive-practice_area.html` + `template-part/practices-archive.html`, `single-practice_area.html`)
  - Legal Insights & Briefings (`page-layouts/insights.html` + `page-insights.html`, `archive-post.html`, `taxonomy-insight_topic.html` sharing `template-part/briefings-index.html`, and `single-post.html`)
  - Regional Offices & Confidential Inquiry (`page-layouts/full-width.html` + `core/contact-form`)
  - Search (`search.html` via `/?s=...`) and 404 (`404.html`)
- **Studio Editability:** Editable `header` and `footer` (`core/menu` with `mobile_drawer: true, mobile_style: "drawer_right"` + `"Powered by OpenDash CMS."` attribution), 10 Theme Options, 3 layout patterns (`home_editorial`, `practices_overview`, `consultation_band`), and 10 `vanguard-legal/*` blocks.

## Seed Blueprint (`blueprints/vanguard-legal/`)

Sample entries, `insight_topic` terms, menus, the `confidential-inquiry` contact form, and 11 `.webp` portraits/boardroom photography (`blueprints/vanguard-legal/seed-media/`) live outside the theme directory under `blueprints/vanguard-legal/` to keep `themes/vanguard-legal/` strictly compliant with Theme Format V1 packaging.

## Verification

- `opendash check theme themes/vanguard-legal` and `opendash check theme dist/vanguard-legal.zip`: `0` errors.
- `check_theme_quality.py themes/vanguard-legal`: `0` errors, `0` warnings.
- Empty-site smoke check (`/`, `/?s=open`, `/missing-404`): `empty_site_ok: true`, `0` console/page/template errors.
- 4-Viewport Visual QA (`1440x900`, `1024x768`, `390x844`, `320x568`) across 9 routes (36 checks): `36/36` passing, `0px` horizontal overflow, `0` broken images, `0` external requests.
- Mobile Accessibility (`>= 44x44px` interactive targets, accessible `core/menu` drawer open/Escape/focus-return/backdrop close) & Studio Mode 1/Mode 2 edit-save-reset: `ok: true`.
