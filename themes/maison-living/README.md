# Maison Living — OpenDash CMS Theme (Format V1)

An editorial architectural real estate theme for OpenDash CMS featuring deep emerald (`#163A34`), warm alabaster (`#F6F4EF`), porcelain (`#FFFFFF`), sandstone bronze (`#C68B59`), `Source Serif 4` editorial display headings, and `Plus Jakarta Sans` UI typography with self-hosted OFL `.woff2` fonts and zero external runtime CDN dependencies.

## Features & Architecture

- **Self-Hosted Design Tokens & Typography:** Singular `--od-color-*`, `--od-font-*`, `--od-radius-*`, `--od-spacing-*`, and `--od-shadow-*` tokens bridged cleanly via `--od-token-*` CSS custom properties and `"tailwind": "runtime"`. All `.woff2` font files and `FONT-LICENSES.txt` live inside `assets/fonts/`.
- **Declarative Schema (`theme.json`):**
  - Custom Post Types: `property` (`rewrite_base: "properties"`, archive 9 per page, `menu_order_asc`) and `advisor` (`rewrite_base: "advisor"`).
  - Taxonomies: `district` (`rewrite_base: "districts"`) and `property_type` (`rewrite_base: "property-types"`).
  - Field Groups: `property_details`, `advisor_profile`, and `journal_details`.
  - Theme Options: `header_cta`, `studio_address`, `studio_phone`, `footer_copyright`, `featured_residence_slug`, and `private_viewing_form_id`.
- **Template Hierarchy & Editable Studio Regions:**
  - Root templates: `index.html`, `page.html`, `single.html`, `single-property.html`, `single-post.html`, `archive.html`, `archive-property.html`, `archive-post.html`, `taxonomy.html`, `taxonomy-district.html`, `taxonomy-property_type.html`, `search.html`, `404.html`.
  - Page Layouts: `default`, `full_width`, and `landing` under `page-layouts/`, each declaring `<!-- od:layout {"key":"main"} -->` for OpenDash Studio Mode 2 editing.
  - Template Parts (`template-part/`): Studio Mode 1 editable `blocks`-format `header.html` (`core/menu` right drawer) and `footer.html` (`Powered by OpenDash CMS`), plus editorial query parts (`home-featured-residence`, `home-portfolio-grid`, `home-journal-band`, `home-advisors-band`, `property-filters`, `property-hero-collage`, `property-dossier-meta`, `property-advisor`, `property-dossier-fallback`, `journal-sidebar`).
  - Patterns (`patterns/`): `architectural_advisory_banner`, `advisors_showcase`, and `home_editorial`.
  - Custom Chrome Blocks (`blocks/`): `header-brand`, `header-cta`, `footer-brand`, and `footer-attribution`.
- **Built-In `core/*` Block Reuse:** Reuses `core/section`, `core/row`, `core/column`, `core/menu`, `core/breadcrumbs`, `core/archive-loop`, `core/archive-pagination`, `core/entry-*`, `core/search-form`, `core/search-results`, `core/spec-list`, `core/feature-list`, `core/tabs`, `core/tab-panel`, `core/gallery`, `core/contact-form`, `core/heading`, `core/text`, `core/button`, `core/badge`, `core/image`, and `core/template-part`.

## Seeding & Verification

Validate and package the theme cleanly with OpenDash CLI:

```powershell
opendash check theme themes/maison-living
opendash pack theme themes/maison-living --out dist/maison-living.zip
opendash check theme dist/maison-living.zip
```

Seed an isolated site using the companion `blueprints/maison-living/` bundle:

```powershell
opendash --site runtime/maison-living init --port 18806 --origin http://127.0.0.1:18806 --force
Copy-Item -Recurse -Force themes/maison-living runtime/maison-living/themes/maison-living
opendash --site runtime/maison-living blueprint apply blueprints/maison-living/blueprint.json --assets-dir blueprints/maison-living --mode upsert
opendash --site runtime/maison-living theme reload maison-living
opendash --site runtime/maison-living serve --port 18806
```
