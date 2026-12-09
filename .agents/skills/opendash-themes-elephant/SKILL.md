---
name: opendash-themes-elephant
description: Nạp ngữ cảnh Theme Format V1, SiteBlueprintV1, 59 core/* blocks, kiểm chứng 4-viewport QA và danh mục EGM của opendash-themes cho Elephant và Goldfish.
---

# OpenDash Themes Elephant Context Loader (`opendash-themes-elephant`)

Đọc skill này trước khi chạy `/egm-brainstorm`, `/egm-draft`, `/egm-review`, `/egm-review-loop`, `/egm-resolve` hoặc `/egm-drift-report` trên `opendash-themes`.

## 1. Bất biến Theme Format V1 & `SiteBlueprintV1`

1. **Zero External Runtime CDN ([`AGENTS.md`](../../../AGENTS.md)):**
   - Tự đóng gói toàn bộ font (OFL `.woff2` + `FONT-LICENSES.txt` trong `assets/fonts/`), CSS, progressive JS (`.mjs`) và icons/media trong gói theme. Không tham chiếu `fonts.googleapis.com`, `cdn.tailwindcss.com`, `unpkg.com` hay CDN ngoài.
   - Dùng `"tailwind": "runtime"` trong `theme.json` và ánh xạ token chuẩn `--od-{color,font,radius,spacing,shadow}-<key>` qua `--od-token-*`.
2. **Tái sử dụng 59 `core/*` Blocks & Tách Schema/Nội dung:**
   - Ưu tiên tối đa 59 block `core/*` sẵn có (`list_blocks` + `get_block_schema` / `opendash://blocks/digest`) trước khi viết `blocks/<slug>/` riêng.
   - Đặt CPT, taxonomy, `field_groups` vào `themes/<slug>/theme.json` (`declarations`); đặt toàn bộ bài mẫu, terms, menu, contact forms và ảnh mẫu vào `blueprints/<slug>/blueprint.json` + `seed-media/`.
   - Giữ `index.html` và fallback templates hoạt động sạch ngay cả khi chưa nạp blueprint; luôn có `"Powered by OpenDash CMS"` ở footer; tuân thủ phạm vi OpenDash V1 (không login khách hàng/giỏ hàng giả lập, không bịa metrics/reviews).
3. **Kiểm chứng 4-Viewport & Studio Mode 1/2:**
   - Mọi theme phải đạt 0 lỗi tĩnh (`check_theme_quality.py`, `opendash check theme`) và 0 lỗi trình duyệt thực (`visual_qa_runner.py` tại `1440×900`, `1024×768`, `390×844`, `320×568` — `0` tràn ngang, tap target `>= 44×44px`, drawer mobile accessible, Studio Mode 1 & Mode 2 hoạt động).

## 2. Danh sách `GoldfishContext` theo Phạm vi

- **Lõi mặc định (luôn nạp):**
  - [`AGENTS.md`](../../../AGENTS.md)
  - [`README.md`](../../../README.md)
  - [`themes/README.md`](../../../themes/README.md)
  - [`blueprints/README.md`](../../../blueprints/README.md)
  - [`docs/designs/SITEMAP.md`](../../../docs/designs/SITEMAP.md)
- **Nạp có điều kiện theo phạm vi spec:**
  - [`docs/2026-12-06-ten-stitch-demo-themes.md`](../../../docs/2026-12-06-ten-stitch-demo-themes.md) *(khi thêm/so sánh với bộ 10 theme Stitch hiện có)*
  - `themes/<slug>/theme.json`, template/pattern liên quan kèm dải dòng `file#Lstart-Lend`.

### Quy tắc Tiết kiệm Token EGM

- Pre-scope sẵn `file#Lstart-Lend` khi gọi Goldfish; không đọc toàn bộ `blueprint.json` hoặc `seed-media/` không liên quan.
- Giới hạn tối đa **2 vòng** `/egm-review-loop` (thường chỉ cần 1 vòng gọn cho theme).
- Truyền `Model: "flash"` cho `research`, `browser`, `egm-structural`, `egm-style`, `egm-comprehension`; giữ model cân bằng cho `egm-design`, `egm-codebase-details`, `egm-implementation-readiness`, `egm-zoom-out`.

## 3. Lệnh Chuẩn cho `### Verification Plan`

```bash
python3 <path-to-opendash-theme-authoring>/scripts/check_theme_quality.py themes/<slug>
"$OPENDASH_BIN" check theme themes/<slug>
python3 <path-to-opendash-theme-qa>/scripts/visual_qa_runner.py ...
python3 scripts/check-plans.py
git diff --check
```
*(Chạy `visual_qa_runner.py` trên site tạm cô lập hoặc `--preview-theme <slug>` trước khi kích hoạt chính thức.)*
