# Agent Guidelines for `opendash-themes`

This repository hosts standalone OpenDash CMS `Theme Format V1` + `SiteBlueprintV1` showcase packages derived from the 10-project Stitch catalog ([docs/2026-12-06-ten-stitch-demo-themes.md](docs/2026-12-06-ten-stitch-demo-themes.md)). Review [README.md](README.md), [themes/README.md](themes/README.md), and [blueprints/README.md](blueprints/README.md) before authoring files.

## 1. Quy trình EGM Tinh gọn (7 Bước — Domain Theme)

`opendash-themes` áp dụng **quy trình 7 bước EGM Tinh gọn** cho theme/blueprint mới, đợt migration block/template diện rộng hoặc thay đổi quy chuẩn token dùng chung (chi tiết tại [docs/designs/README.md](docs/designs/README.md)):

1. **Đề bài (Owner):** Chủ dự án nêu theme/blueprint mới hoặc thay đổi kiến trúc template cần thực hiện.
2. **Nghiên cứu EGM (Agent — Elephant + Goldfish):** Nạp ngữ cảnh qua [`.agents/skills/opendash-themes-elephant/SKILL.md`](.agents/skills/opendash-themes-elephant/SKILL.md), [themes/README.md](themes/README.md), [blueprints/README.md](blueprints/README.md) và [docs/designs/SITEMAP.md](docs/designs/SITEMAP.md); soạn `docs/designs/<feature>.md` (kèm `## Detailed Implementation Plan` & `### Verification Plan`), đăng ký vào `SITEMAP.md` và chạy 1 vòng Goldfish gọn (hoặc bỏ qua nếu Owner yêu cầu làm nhanh).
3. **Giải thích bằng ngôn ngữ tự nhiên (Agent):** Tóm tắt cho Owner: **theme/blueprint làm gì, token & `core/*` block sử dụng, phần không làm, và rủi ro responsive/tương thích**.
4. **Duyệt hướng (Owner):** Owner chốt phương án → đặt `**Status:** Approved` kèm đủ 3 trường provenance (`**Approved By:**`, `**Approval Evidence:**`, `**Goldfish Review:**`) và không còn `Open Questions` mở hay `TODO`/`TBD`.
5. **Triển khai & Kiểm chứng:** Xây dựng `themes/<slug>/` + `blueprints/<slug>/`, chạy kiểm tra tĩnh + QA 4 viewport (`1440×900`, `1024×768`, `390×844`, `320×568`) + `python3 scripts/check-plans.py` + `git diff --check` + 1 lượt drift-check gọn (`/egm-drift-report`).
6. **Báo cáo bằng ngôn ngữ tự nhiên (Agent):** Tóm tắt hạng mục đã xong, kết quả `check theme` & browser QA thực chạy, giới hạn còn lại (nếu có) và branch/SHA/PR.
7. **Chốt, Merge & Cập nhật SITEMAP:** Merge vào `main` (qua PR hoặc commit/merge nhánh linh hoạt) và cập nhật trạng thái trong [docs/designs/SITEMAP.md](docs/designs/SITEMAP.md).

- **Ngưỡng miễn spec (Fast-Track):** Sửa lỗi CSS/reflow nhỏ, cập nhật copy/ảnh `seed-media/` trên theme sẵn có hoặc chỉnh README có thể làm thẳng không cần mở spec mới.
- **Tiết kiệm Token EGM:** Truyền `file#Lstart-Lend` cho Goldfish; tối đa 2 vòng review; truyền `Model: "flash"` cho `research`, `browser`, `egm-structural`, `egm-style`, `egm-comprehension`.

## 2. Theme Format V1 & Honesty Guardrails

- **Zero External Runtime CDN Requests:** Self-host all fonts (OFL `.woff2` subsets + `FONT-LICENSES.txt` under `assets/fonts/`), CSS, progressive JS (`.mjs`), and bundled icons/media inside the theme package. Never reference `fonts.googleapis.com`, `cdn.tailwindcss.com`, `unpkg.com`, or third-party icon CDNs in templates or stylesheets. Prefer `"tailwind": "runtime"` in `theme.json` when keeping offline Tailwind CSS v4 utilities, and map tokens to singular `--od-{color,font,radius,spacing,shadow}-<key>` `design_tokens` bridged via `--od-token-*`.
- **Reuse-First 69 `core/*` Blocks & 20 Field Sets:** Discover built-in blocks first via compact `list_blocks` + `get_block_schema` (`opendash://blocks/digest`), reuse the **69 `core/*` blocks** (including Bento 2D, Glass/Gradient/Video surfaces, standalone `core/icon`, `core/menu` off-canvas mobile drawer, `core/logo-strip` marquee, `core/slider` 1–6 slides, `core/{badge,stats,testimonial,feature-list,pricing-card,spec-list,toc,embed,countdown}`, `core/list` `query_mode: "manual"`, and Commerce Core `core/product-*`), and reuse **20 `core/*` Block Field Sets** via `use_field_set` / `theme.json -> block_field_sets` before authoring bespoke fields or components.
- **Strict OpenDash V1 Scope:** No public customer login/account portals, no shopping cart or online checkout flows, and no fabricated metrics (zero invented star ratings, review totals, client logo walls, testimonials, or benchmark claims).
- **Footer Attribution:** Include `"Powered by OpenDash CMS"` in every theme footer (`template-part/footer.html` or footer pattern/block).
- **Empty-Site & Override Resilience:** Keep `index.html` and fallback templates functional even before `blueprint.json` or static Reading Settings (`homepage_page_id`) are applied, and guard optional Theme Options cleanly (`{% if options.foo %}`).
- **Content vs Schema Separation:** Put custom post types, taxonomies, and ACF-style `field_groups` in `theme.json` (`declarations`); place sample entries, terms, menus, contact forms, and seed media strictly in `blueprints/<slug>/blueprint.json` + `blueprints/<slug>/seed-media/` (kept separate from `themes/<slug>/` so `opendash check theme` and `opendash pack theme` enforce strict Theme Format V1 package allowlists without `dir_scan_error` or seed bloat in `.zip`). For live remote deployment (`full_stack_developer` / `OPENDASH_TOKEN`), follow `remote-site-assembly.md`: seed via `POST /api/v1/blueprint/apply` (`media[].{media_id,data_base64}`), manage forms via Contact Forms CRUD (`/api/v1/contact/forms*`), and upload `languages/*.po` for automatic server `.po` → `.mo` compilation.

## 3. 4-Tier Responsive & Live Studio QA

Because Stitch reference exports are Desktop-only (`2560px`), every theme MUST pass both static and live browser verification before marking ready or deploying:

1. **Static Quality Gate:** Run `check_theme_quality.py` (from `opendash-theme-authoring`) and `opendash check theme themes/<slug>` until diagnostics show **0 errors**. Re-run `opendash check theme` on any packed `dist/<slug>.zip`.
2. **4-Viewport Browser QA (`opendash-theme-qa`):** Run `visual_qa_runner.py` either in **Local Isolated Mode** (temporary `--site-root` + ephemeral port, never touching a shared live/demo database, after `blueprint.json` seed) or **Remote Non-Active Preview Mode** (`OPENDASH_TOKEN` + `visual_qa_runner.py --base-url <url> --preview-theme <slug>` before activation) across all principal routes at:
   - Desktop: `1440×900`
   - Tablet: `1024×768`
   - Mobile: `390×844`
   - Narrow reflow: `320px` (`320×568`)
3. **Zero-Defect Gates:** Confirm `0` horizontal overflow (`documentElement.scrollWidth <= innerWidth`), `>= 44×44px` interactive tap targets, accessible mobile drawer navigation (`Escape`, backdrop click, focus return), `0` console/page/CSP errors, `0` unexpected external network requests, and working OpenDash Studio **Mode 1** (header/footer/options) + **Mode 2** (page/pattern edit & save).

## 4. Artifact & Git Hygiene

- Never commit raw Stitch HTML exports, expiring signed Stitch download URLs, credentials, bearer tokens, `.sqlite`/`.db` database files, runtime logs, packed `.zip` outputs under `/dist/`, or machine-specific absolute paths.
- Keep `git diff --check` clean (no trailing whitespace) on all commits.
- When committing or opening PRs in this repo as Nova, keep repo-local `user.name` set to `Nova` and include `Agent: Nova` as a commit trailer.

## 5. Skills, Contracts & `OPENDASH_BIN` Discovery

- **Skills Bundle:** Install [`opendash-theme-kit`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/cms/packages/opendash-theme-kit) or load the 4 skills directly: [`opendash-stitch-to-theme`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/.agents/skills/opendash-stitch-to-theme), [`opendash-theme-authoring`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/.agents/skills/opendash-theme-authoring), [`opendash-theme-qa`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/.agents/skills/opendash-theme-qa), and [`opendash-plugin-authoring`](https://github.com/OpenDash-CMS/opendash-cms/tree/main/.agents/skills/opendash-plugin-authoring).
- **Upstream Contracts:** Follow [PRODUCT_REQUIREMENTS.md](https://github.com/OpenDash-CMS/opendash-cms/blob/main/docs/product/PRODUCT_REQUIREMENTS.md), [CORE_FOUNDATION.md](https://github.com/OpenDash-CMS/opendash-cms/blob/main/docs/contracts/CORE_FOUNDATION.md), and [M5_THEME_TEMPLATES.md](https://github.com/OpenDash-CMS/opendash-cms/blob/main/docs/contracts/M5_THEME_TEMPLATES.md).
- **Binary Discovery:** Resolve the OpenDash CLI via `OPENDASH_BIN` or the unified sibling build path across macOS and Windows (`../opendash-cms/cms/target/debug/opendash` on macOS/Linux, `../opendash-cms/cms/target/debug/opendash.exe` on Windows inside `opendash-workspace/repos/{opendash-cms,opendash-themes}`). Probe runtime schema before generating templates (`$OPENDASH_BIN docs --ai` and `$OPENDASH_BIN schema theme`, or MCP resources `opendash://docs/ai`, `opendash://blocks/digest`, `opendash://schemas/theme`, and `opendash://schemas/builder`).

## 6. Response Summary Protocol (Mandatory)

- **Required block at the end of every response:** Always conclude with a `Bước tiếp theo (Next Step)` section containing 3 concise items:
  - **Đã xong (Done):** Summary of completed work with relevant file paths, PR links, branch, or commit SHA.
  - **Đang chờ (Waiting):** What decision, review, or input is awaited and from whom (write `"Không có"` / `"None"` if unblocked).
  - **Bước tiếp theo đề xuất (Suggested Next Step):** 1–2 concrete actionable next steps with a clear default recommendation (avoid passive endings).
