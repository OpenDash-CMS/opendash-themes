# Demo Site Blueprints (`blueprints/<slug>/`)

Each directory under `blueprints/<slug>/` holds the reproducible `SiteBlueprintV1` demo dataset and self-contained local media for the matching pure Theme Format V1 package in [`themes/<slug>/`](../themes/README.md):

```text
blueprints/<slug>/
├── blueprint.json             # SiteBlueprintV1 entries, taxonomy terms, menus, contact forms, options
└── seed-media/                # Local WebP/PNG media assets referenced via media[].file
```

Keeping `blueprint.json` and `seed-media/` outside `themes/<slug>/` ensures `opendash check theme themes/<slug>` and `opendash pack theme themes/<slug> --out dist/<slug>.zip` remain strictly compliant with Theme Format V1 package allowlists (`dir_scan_error` free and zero seed media bloat inside `.zip`).

## Applying a Blueprint Locally

```bash
# 1. Initialize an isolated site directory and copy the theme folder into runtime/<slug>/themes/<slug>
opendash --site runtime/<slug> init --port 18801 --origin http://127.0.0.1:18801 --force

# 2. Apply the blueprint with local seed-media resolution
opendash --site runtime/<slug> blueprint apply blueprints/<slug>/blueprint.json --assets-dir blueprints/<slug> --mode upsert
```

> **Locale & Site Title Note:** Offline `opendash init` defaults to locale `vi` and reads `site_title` / `tagline` from `site_general_settings_locales`. For English showcase demos after offline seeding, ensure `content_language: "en"` (`PUT /api/admin/settings/public`) and save General Settings (`PUT /api/admin/settings/general` with `site.title`, `site.tagline`, `cms_locale: "en"`), then save Permalinks and run FTS5 Search Reindex in OpenDash Admin (see [docs/2026-12-06-cms-feedback-and-theme-dev-retrospective.md](../docs/2026-12-06-cms-feedback-and-theme-dev-retrospective.md)).
