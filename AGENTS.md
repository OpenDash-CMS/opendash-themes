# Agent Guidelines for `opendash-themes`

This repository hosts standalone OpenDash CMS `Theme Format V1` + `SiteBlueprintV1` showcase packages derived from the 10-project Stitch catalog ([docs/2026-12-06-ten-stitch-demo-themes.md](docs/2026-12-06-ten-stitch-demo-themes.md)). Review [README.md](README.md) and [themes/README.md](themes/README.md) before authoring files.

## 1. Theme Format V1 & Honesty Guardrails

- **Zero External Runtime CDN Requests:** Self-host all fonts (OFL `.woff2` subsets + `FONT-LICENSES.txt` under `assets/fonts/`), CSS, progressive JS (`.mjs`), and bundled icons/media inside the theme package. Never reference `fonts.googleapis.com`, `cdn.tailwindcss.com`, `unpkg.com`, or third-party icon CDNs in templates or stylesheets. Prefer `"tailwind": "runtime"` in `theme.json` when keeping offline Tailwind CSS v4 utilities.
- **Strict OpenDash V1 Scope:** No public customer login/account portals, no shopping cart or online checkout flows, and no fabricated metrics (zero invented star ratings, review totals, client logo walls, testimonials, or benchmark claims).
- **Footer Attribution:** Include `"Powered by OpenDash CMS"` in every theme footer (`template-part/footer.html` or footer pattern/block).
- **Empty-Site & Override Resilience:** Keep `index.html` and fallback templates functional even before `blueprint.json` or static Reading Settings (`homepage_page_id`) are applied, and guard optional Theme Options cleanly (`{% if options.foo %}`).
- **Content vs Schema Separation:** Put custom post types, taxonomies, and ACF-style `field_groups` in `theme.json` (`declarations`); place sample entries, terms, menus, contact forms, and seed media strictly in `blueprint.json` + `seed-media/`.

## 2. 4-Tier Responsive & Live Studio QA

Because Stitch reference exports are Desktop-only (`2560px`), every theme MUST pass both static and live browser verification before marking ready or deploying:

1. **Static Quality Gate:** Run `check_theme_quality.py` (from `opendash-theme-authoring`) and `opendash check theme themes/<slug>` until diagnostics show **0 errors**. Re-run `opendash check theme` on any packed `dist/<slug>.zip`.
2. **4-Viewport Browser QA (`opendash-theme-qa`):** Boot an **isolated temporary site** (temporary `--site-root` + ephemeral/non-colliding port — never touch a shared live/demo database), apply `blueprint.json`, and inspect all principal routes at:
   - Desktop: `1440×900`
   - Tablet: `1024×768`
   - Mobile: `390×844`
   - Narrow reflow: `320px`
3. **Zero-Defect Gates:** Confirm `0` horizontal overflow (`documentElement.scrollWidth <= innerWidth`), `>= 44×44px` interactive tap targets, accessible mobile drawer navigation (`Escape`, backdrop click, focus return), `0` console/page/CSP errors, `0` unexpected external network requests, and working OpenDash Studio **Mode 1** (header/footer/options) + **Mode 2** (page/pattern edit & save).

## 3. Artifact & Git Hygiene

- Never commit raw Stitch HTML exports, expiring signed Stitch download URLs, credentials, bearer tokens, `.sqlite`/`.db` database files, runtime logs, packed `.zip` outputs under `/dist/`, or machine-specific absolute paths.
- Keep `git diff --check` clean (no trailing whitespace) on all commits.
- When committing or opening PRs in this repo as Nova, keep repo-local `user.name` set to `Nova` and include `Agent: Nova` as a commit trailer.

## 4. Skills, Contracts & `OPENDASH_BIN` Discovery

- **Skills Bundle:** Install [`opendash-theme-kit`](https://github.com/thientran2359/opendash-cms/tree/main/cms/packages/opendash-theme-kit) or load the 4 skills directly: [`opendash-stitch-to-theme`](https://github.com/thientran2359/opendash-cms/tree/main/.agents/skills/opendash-stitch-to-theme), [`opendash-theme-authoring`](https://github.com/thientran2359/opendash-cms/tree/main/.agents/skills/opendash-theme-authoring), [`opendash-theme-qa`](https://github.com/thientran2359/opendash-cms/tree/main/.agents/skills/opendash-theme-qa), and [`opendash-plugin-authoring`](https://github.com/thientran2359/opendash-cms/tree/main/.agents/skills/opendash-plugin-authoring).
- **Upstream Contracts:** Follow [PRODUCT_REQUIREMENTS.md](https://github.com/thientran2359/opendash-cms/blob/main/docs/product/PRODUCT_REQUIREMENTS.md), [CORE_FOUNDATION.md](https://github.com/thientran2359/opendash-cms/blob/main/docs/contracts/CORE_FOUNDATION.md), and [M5_THEME_TEMPLATES.md](https://github.com/thientran2359/opendash-cms/blob/main/docs/contracts/M5_THEME_TEMPLATES.md).
- **Binary Discovery:** Resolve the OpenDash CLI via `OPENDASH_BIN` (or sibling build paths such as `../opendash-cms/cms/target/debug/opendash` or `../opendash-cms-win-ag/cms/target/debug/opendash.exe`). Probe runtime schema before generating templates (`$OPENDASH_BIN docs --ai` and `$OPENDASH_BIN schema theme`, or MCP resources `opendash://docs/ai` and `opendash://schemas/theme`).
