# OpenDash Themes

Official collection of **10 showcase and demo themes** (`Theme Format V1` + `SiteBlueprintV1`) built for [OpenDash CMS](https://github.com/OpenDash-CMS/opendash-cms) from 10 distinct Google Stitch projects (`46` full-length Desktop screens).

- **Authoring Guide & Rules:** [AGENTS.md](AGENTS.md)
- **EGM Design Specifications:** [docs/designs/SITEMAP.md](docs/designs/SITEMAP.md)
- **Theme Package Layout:** [themes/README.md](themes/README.md)
- **Demo Blueprints Layout:** [blueprints/README.md](blueprints/README.md)
- **Full 10-Theme & 46-Screen Stitch Catalog:** [docs/2026-12-06-ten-stitch-demo-themes.md](docs/2026-12-06-ten-stitch-demo-themes.md)
- **CMS Feedback & Theme Dev Retrospective:** [docs/2026-12-06-cms-feedback-and-theme-dev-retrospective.md](docs/2026-12-06-cms-feedback-and-theme-dev-retrospective.md)
- **Upstream CMS Research Record:** [docs/research/2026-12-06-ten-stitch-demo-themes.md](https://github.com/OpenDash-CMS/opendash-cms/blob/main/docs/research/2026-12-06-ten-stitch-demo-themes.md)

## Showcase Themes Catalog (10 Themes · 46 Screens)

| # | Theme Package & Blueprint | Brand & Niche | Visual Style | Stitch Project | Screens | Target Demo Subdomain | Status |
| :-: | :--- | :--- | :--- | :--- | :-: | :--- | :-: |
| 01 | [`themes/kuro-studio`](themes/kuro-studio/README.md) · [`blueprint`](blueprints/kuro-studio/blueprint.json) | **Kuro Studio** *(Creative / Digital Agency)* | Dark Neo-Editorial Bold | [OpenDash Demo 01 — Kuro Studio](https://stitch.google.com/projects/11982019684652416991) | 5 | `theme-kuro-studio.opendashcms.com` | `Ready` |
| 02 | [`themes/kien-architects`](themes/kien-architects/README.md) · [`blueprint`](blueprints/kien-architects/blueprint.json) | **Kien Architects** *(Architecture & Interior)* | Scandinavian Soft Minimal | [OpenDash Demo 02 — Kien Architects](https://stitch.google.com/projects/6956924823896340367) | 5 | `theme-kien-architects.opendashcms.com` | `Ready` |
| 03 | [`themes/ember-hearth`](themes/ember-hearth/README.md) · [`blueprint`](blueprints/ember-hearth/blueprint.json) | **Ember & Hearth** *(Bistro & Roastery)* | Warm Vintage Craft | [OpenDash Demo 03 — Ember & Hearth](https://stitch.google.com/projects/1291716825367263950) | 4 | `theme-ember-hearth.opendashcms.com` | `Ready` |
| 04 | [`themes/suong-mai-retreat`](themes/suong-mai-retreat/README.md) · [`blueprint`](blueprints/suong-mai-retreat/blueprint.json) | **Suong Mai Retreat** *(Boutique Resort)* | Quiet Luxury Cinematic | [OpenDash Demo 04 — Suong Mai Retreat](https://stitch.google.com/projects/16289459773236965838) | 4 | `theme-suong-mai-retreat.opendashcms.com` | `Ready` |
| 05 | [`themes/the-meridian`](themes/the-meridian/README.md) · [`blueprint`](blueprints/the-meridian/blueprint.json) | **The Meridian** *(Online Magazine)* | Print Broadsheet | [OpenDash Demo 05 — The Meridian](https://stitch.google.com/projects/16289459773236967391) | 5 | `theme-the-meridian.opendashcms.com` | `Ready` |
| 06 | [`themes/maison-living`](themes/maison-living/README.md) · [`blueprint`](blueprints/maison-living/blueprint.json) | **Maison Living** *(Architectural Real Estate)* | Architectural Estate | [OpenDash Demo 06 — Maison Living](https://stitch.google.com/projects/5470401658833126256) | 5 | `theme-maison-living.opendashcms.com` | `Ready` |
| 07 | [`themes/aura-dental`](themes/aura-dental/README.md) · [`blueprint`](blueprints/aura-dental/blueprint.json) | **Aura Dental** *(Dental & Wellness Clinic)* | Pastel Consumer Health | [OpenDash Demo 07 — Aura Dental](https://stitch.google.com/projects/4389192139440451050) | 5 | `theme-aura-dental.opendashcms.com` | `Ready` |
| 08 | [`themes/shift-summit`](themes/shift-summit/README.md) · [`blueprint`](blueprints/shift-summit/blueprint.json) | **SHIFT Summit 2026** *(Design & AI Conference)* | Vibrant Swiss-Graphic Dark | [OpenDash Demo 08 — SHIFT Summit 2026](https://stitch.google.com/projects/12128186445854804228) | 4 | `theme-shift-summit.opendashcms.com` | `Ready` |
| 09 | [`themes/moc-da-objects`](themes/moc-da-objects/README.md) · [`blueprint`](blueprints/moc-da-objects/blueprint.json) | **Moc & Da Objects** *(Furniture Showroom)* | Swiss Grid / Japandi | [OpenDash Demo 09 — Moc & Da Objects](https://stitch.google.com/projects/18243047151958050795) | 4 | `theme-moc-da-objects.opendashcms.com` | `Ready` |
| 10 | [`themes/vanguard-legal`](themes/vanguard-legal/README.md) · [`blueprint`](blueprints/vanguard-legal/blueprint.json) | **Vanguard Legal** *(Corporate Law & Advisory)* | Editorial Authority Corporate | [OpenDash Demo 10 — Vanguard Legal](https://stitch.google.com/projects/7699819695484057375) | 5 | `theme-vanguard-legal.opendashcms.com` | `Ready` |

## Repository Structure

```text
opendash-themes/
├── .agents/
│   └── skills/opendash-themes-elephant/       # EGM context loader skill
├── README.md                                  # Theme catalog and CLI quickstart
├── AGENTS.md                                  # EGM workflow, authoring, QA, and hygiene rules
├── docs/
│   ├── designs/                               # EGM design specs & SITEMAP.md
│   └── 2026-12-06-ten-stitch-demo-themes.md   # 10-project, 46-screen Stitch manifest & V1 mapping
├── scripts/check-plans.py                     # Markdown links & EGM spec gate validator
├── themes/
│   ├── README.md                              # Per-theme Theme Format V1 structure
│   └── <slug>/                                # Pure Theme Format V1 package (check & pack ready)
├── blueprints/
│   ├── README.md                              # Reproducible demo SiteBlueprintV1 structure
│   └── <slug>/                                # blueprint.json + seed-media/ assets
└── dist/                                      # (.gitignore) Packed <slug>.zip release bundles
```

## Quickstart (Local Authoring, Preview & Packaging)

Each pure theme lives under `themes/<slug>/` with its matching demo seed dataset under `blueprints/<slug>/`, and runs against the single-binary `opendash` CLI from [OpenDash CMS](https://github.com/OpenDash-CMS/opendash-cms):

```bash
# 1. Validate Theme Format V1 manifest, templates, blocks, and security gates
opendash check theme themes/<slug>

# 2. Initialize an isolated site, mount themes/<slug>/, seed blueprints/<slug>/blueprint.json, and serve
opendash --site runtime/<slug> init --port 18810 --origin http://127.0.0.1:18810 --force
cp -r themes/<slug> runtime/<slug>/themes/<slug>
opendash --site runtime/<slug> blueprint apply blueprints/<slug>/blueprint.json --assets-dir blueprints/<slug> --mode upsert
opendash --site runtime/<slug> serve --port 18810

# 3. Package a clean distributable archive (re-validate the packed archive before upload)
opendash pack theme themes/<slug> --out dist/<slug>.zip
opendash check theme dist/<slug>.zip
```

## Installing & Updating opendash-theme-kit (Antigravity Skills)

When opening `opendash-themes` in Antigravity outside the core `opendash-cms` checkout, install [`opendash-theme-kit`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/cms/packages/opendash-theme-kit) into your global Antigravity plugins folder so all four authoring and QA skills (`opendash-stitch-to-theme`, `opendash-theme-authoring`, `opendash-theme-qa`, `opendash-plugin-authoring`) are available automatically.

Run the export command from the `opendash-cms` repository root (after merging skill updates, or from a skill feature worktree when testing changes early):

```bash
# macOS / Linux (first-time install or update)
python3 cms/packages/opendash-theme-kit/pack-plugin.py --out ~/.gemini/config/plugins/opendash-theme-kit
```

```powershell
# Windows PowerShell (first-time install or update)
python cms/packages/opendash-theme-kit/pack-plugin.py --out "$HOME/.gemini/config/plugins/opendash-theme-kit"
```

- **Worktree & Workspace Precedence:** Inside `opendash-cms` or any of its linked worktrees, `.agents/skills/` takes precedence over `~/.gemini/config/plugins/opendash-theme-kit`. Editing skills in a core worktree never gets shadowed by an older global copy; once those skill updates are ready (or merged to `main`), re-running `pack-plugin.py --out ...` refreshes `opendash-themes` and all other external workspaces.
- **Overwrite Warning:** `pack-plugin.py` deletes and recreates the target plugin folder on every run. Do not store personal rules or custom local files (such as `AGENTS.local.md`) inside `~/.gemini/config/plugins/opendash-theme-kit`.
