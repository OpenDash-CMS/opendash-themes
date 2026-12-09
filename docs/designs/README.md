# OpenDash Themes — Đặc tả Thiết kế theo Chuẩn EGM (`docs/designs/`)

Thư mục này lưu trữ các đặc tả thiết kế (Design Specifications) của `opendash-themes` theo quy trình **EGM (Elephant-Goldfish Model) Tinh gọn theo domain**. Toàn bộ danh mục thiết kế được quản lý tại [`SITEMAP.md`](SITEMAP.md).

## 1. Quy trình Chuẩn 7 Bước EGM Tinh gọn (Domain Theme)

1. **Bước 1 — Đề bài (Owner):** Chủ dự án nêu bộ theme/blueprint mới, đợt nâng cấp hàng loạt `core/*` block hoặc thay đổi quy chuẩn token/template dùng chung.
2. **Bước 2 — Nghiên cứu EGM (`Elephant` + `Goldfish`):**
   - Nạp ngữ cảnh qua [`opendash-themes-elephant`](../../.agents/skills/opendash-themes-elephant/SKILL.md), [`AGENTS.md`](../../AGENTS.md), [`themes/README.md`](../../themes/README.md), [`blueprints/README.md`](../../blueprints/README.md) và [`SITEMAP.md`](SITEMAP.md).
   - Soạn `docs/designs/<feature>.md` (kèm `## Detailed Implementation Plan` & `### Verification Plan`, đăng ký vào [`SITEMAP.md`](SITEMAP.md)).
   - **Chọn cỡ Goldfish:**
     - *Bộ theme mới, migration sóng `core/*` block trên nhiều theme, hoặc đổi hợp đồng token / blueprint:* chạy 1 vòng Goldfish gọn (`/egm-review` + `/egm-resolve`) hoặc 2 vòng nếu đụng cấu trúc đa-theme lớn.
     - *Thay đổi nhỏ hoặc Owner yêu cầu làm nhanh:* có thể rút gọn hoặc dùng Fast-Track bên dưới.
3. **Bước 3 — Giải thích bằng Ngôn ngữ Tự nhiên (Agent):** Tóm tắt ngắn gọn trong chat cho Owner: **theme/blueprint làm gì cho người dùng, token & `core/*` block nào dùng/tạo mới, phần không làm, và rủi ro responsive/tương thích**.
4. **Bước 4 — Duyệt hướng (`Status: Approved`):** Owner chốt phương án → ghi đầu file thiết kế đủ:
   - `**Status:** Approved`
   - `**Approved By:** Owner | <Coordinator> (delegated)`
   - `**Approval Evidence:** <link PR/comment hoặc ngày xác nhận>`
   - `**Goldfish Review:** <preset/personas · ngày · reviewed baseline/SHA>`
   - Không còn `Open Questions` mở hay `TODO`/`TBD` (kiểm tra tự động bằng `python3 scripts/check-plans.py`).
5. **Bước 5 — Triển khai & Kiểm chứng:**
   - Tác nghiệp đúng ranh giới `themes/<slug>/` (schema/token/templates) vs `blueprints/<slug>/` (dữ liệu mẫu/seed media).
   - Chạy kiểm chứng cuối đợt: `check_theme_quality.py`, `opendash check theme themes/<slug>`, `visual_qa_runner.py` đủ 4 viewport (`1440×900`, `1024×768`, `390×844`, `320×568`) + Studio Mode 1 & Mode 2, `python3 scripts/check-plans.py`, `git diff --check`, kèm 1 lượt kiểm tra drift gọn (`/egm-drift-report`).
6. **Bước 6 — Báo cáo Tự nhiên (Agent):** Báo cáo rõ ràng trong chat: **theme/hạng mục đã xong, kết quả `check theme` & QA 4 viewport thực chạy, giới hạn còn lại (nếu có) và branch/SHA/PR**.
7. **Bước 7 — Chốt, Merge & Cập nhật SITEMAP:**
   - Merge vào `main` (qua PR hoặc commit/merge nhánh linh hoạt), cập nhật trạng thái trong [`SITEMAP.md`](SITEMAP.md) (`Implemented (<sha>)` hoặc `**Verified**` kèm bằng chứng `docs/verification/` nếu có).

### Ngưỡng miễn spec (Fast-Track)

- **Bắt buộc mở spec EGM:** Thêm theme + blueprint mới, đợt migration template/block trên nhiều theme, hoặc thay đổi quy ước token `--od-*` / Studio Mode dùng chung.
- **Có thể làm thẳng không cần mở spec mới:** Sửa lỗi CSS/reflow nhỏ, chỉnh nội dung chữ/ảnh `seed-media/` trên 1 theme có sẵn, hoặc cập nhật nhỏ tài liệu/README.

## 2. Cấu trúc Chuẩn của một File Thiết kế (`docs/designs/<feature>.md`)

1. **Phần Đặc tả (`FeatureRange`):** `## Overview`, `## The Problem`, `## Goals`, `## Non-Goals`, `## Open Questions`, `## Critical User Journeys (CUJs)`, `## Technical Plan (Architecture)` (tokens, palette, typography, `core/*` block mapping, `declarations` vs `blueprint.json`), `## Alternatives Considered`, `## Non-Functional Requirements`.
2. **Phần Triển khai Chi tiết (`DetailedRange`):** `## Detailed Implementation Plan` (`### Target Files to Create/Modify` hoặc các `### Slice S01..Sn` nếu chia đợt) và `### Verification Plan`.
