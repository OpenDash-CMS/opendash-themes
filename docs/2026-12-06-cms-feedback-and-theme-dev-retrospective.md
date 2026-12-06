# OpenDash CMS — Retrospective & Đề xuất Cải thiện từ Quá trình Phát triển 10 Showcase Themes

Tài liệu này tổng hợp các điểm thuận lợi và những khó khăn thực tế đã gặp khi xây dựng đồng thời **10 showcase themes** (`Theme Format V1` + `SiteBlueprintV1`, 46 màn hình từ [docs/2026-12-06-ten-stitch-demo-themes.md](2026-12-06-ten-stitch-demo-themes.md)) trên OpenDash CMS `0.1.1`, kèm đề xuất cải thiện cụ thể cho engine CMS, hệ thống `core/*` blocks, Studio Preview và bộ công cụ QA.

---

## Tổng quan trải nghiệm phát triển Theme

- **Điểm mạnh của kiến trúc hiện tại:** Hệ thống `Theme Format V1` kết hợp **59 `core/*` blocks**, singular `design_tokens` (`--od-{color,font,radius,spacing,shadow}-*`) và `"tailwind": "runtime"` cho phép tái sử dụng **`94.2%`** số lượng block (`2,581` instances `core/*` trên `48/59` đầu mục block core) mà vẫn giữ được bản sắc thẩm mỹ riêng cho từng domain.
- **Độ phủ kiểm định:** Cả 10 themes đều vượt qua kiểm tra tĩnh (`opendash check theme`), đóng gói `.zip` (`opendash pack theme`), seed độc lập và kiểm tra trình duyệt 4 kích thước màn hình (`1440×900`, `1024×768`, `390×844`, `320×568`).

---

## Nhóm 1 — CLI `opendash blueprint apply` (Offline Seeding)

Đây là khu vực phát sinh nhiều thao tác bù bằng script nhất khi khởi tạo và seed 10 site cô lập trên CLI trước khi khởi động server:

1. **Chưa tự động đồng bộ Permalink Route Claims và SQLite FTS5 sau `blueprint apply` offline:**
   - **Hiện tượng:** Khi chạy `opendash --site <dir> blueprint apply ...` ở chế độ offline, dữ liệu entry và term được ghi vào SQLite nhưng `permalinks::sync_claims_in_tx` và bảng `entry_search_fts` chưa tự động chạy ở cuối transaction. Kết quả là khi bật server, các đường dẫn trang/CPT hoặc tìm kiếm `/?s=...` có thể trả về `404` hoặc kết quả rỗng cho tới khi gọi Admin API `PUT /api/admin/settings/permalinks` và `POST /api/admin/tools/search/reindex`.
   - **Đề xuất:** Tự động chạy đồng bộ route claims (`permalinks::sync_claims_in_tx`) và rebuild `entry_search_fts` ngay trong transaction (hoặc bước hậu xử lý bắt buộc) của lệnh `opendash blueprint apply`.

2. **Menu items từ Blueprint bị ràng buộc `target_kind = "external"` và từ chối đường dẫn tương đối:**
   - **Hiện tượng:** Engine map `menus[].items[].url` trong `SiteBlueprintV1` sang `target_kind = "external"`, trong khi `validate_external_url` yêu cầu URL phải là `http://` hoặc `https://`. Nếu `blueprint.json` khai báo đường dẫn nội bộ `/work` hay `/menu` thì không dùng trực tiếp được cho portable demo; còn nếu điền `http://127.0.0.1:<PORT>/work` thì sẽ lệch host khi triển khai sang domain thật.
   - **Đề xuất:** Hỗ trợ chính thức đường dẫn tương đối bắt đầu bằng `/` (root-relative paths như `/work`, `/practice#contact`) hoặc thêm tùy chọn liên kết theo `entry_slug` / `term_slug` / `post_type_archive` trong schema `menus[].items[]` của `SiteBlueprintV1`.

3. **Giới hạn `>= 2` menus trong cùng một `blueprint.json`:**
   - **Hiện tượng:** Mọi menu chèn từ `blueprint.json` đều được gán `origin_provenance = 'blueprint'`, đụng ràng buộc `UNIQUE` (`idx_site_menus_origin_provenance`, lỗi SQLite `2067`) nếu khai báo từ 2 menu trở lên (ví dụ menu Header và menu Footer riêng).
   - **Đề xuất:** Mở rộng unique index thành `(origin_provenance, menu_key)` để một blueprint có thể khai báo trọn bộ `header` + `footer` menus mà không phải tách tạo bù qua REST API.

4. **Lệch bảng lưu `site_title` / `tagline` và thiếu cấu hình `content_language` / `cms_locale` khi offline seeding:**
   - **Hiện tượng:** `storage/blueprint/mod.rs` khi apply `blueprint.site` chỉ cập nhật bảng `site_general_settings` (`site_title`, `tagline`, `timezone`), trong khi runtime lại đọc `site_title` và `tagline` từ `site_general_settings_locales` thông qua `get_general_in_conn_for_locale_with_policies` (`storage/settings/general.rs`). Điều này khiến `core/site-brand` vẫn hiển thị `"OpenDash"` trên site mới `init`. Đồng thời, `BlueprintSiteSpec` chưa có trường `content_language` / `cms_locale` và lệnh `opendash init` chưa có cờ `--lang`, nên site mặc định mang locale `vi`, làm lọt chuỗi tiếng Việt mặc định (`-- Chọn --` ở `core/contact-form`, `Ngày/Giờ/Phút/Giây` ở `core/countdown`, `(N bài viết)` / `phút đọc`) vào các demo tiếng Anh.
   - **Đề xuất:** Cập nhật đồng bộ `site_general_settings_locales` trong `storage/blueprint/mod.rs`, bổ sung `content_language` / `cms_locale` vào `BlueprintSiteSpec` (có chế độ đổi default locale an toàn trên site single-locale) và thêm `--lang` / `--title` cho `opendash init`.

5. **Hành vi `EntryView.excerpt` tự rút gọn từ `body` khi `excerpt` được lưu trong `values_json`:**
   - **Hiện tượng:** `storage/blueprint/entries.rs` chèn `entry.excerpt` vào `values_json["excerpt"]` (truy cập được qua `entry.fields.excerpt`), trong khi trường chuẩn `entry.excerpt` trên view model có thể bị cắt ngắn ~160 ký tự hoặc trích từ đoạn nội dung đầu tiên nếu field cấu hình khác kỳ vọng, dẫn tới dấu `...` cắt lửng câu mô tả ngắn ở trang chi tiết bài viết hoặc sản phẩm.
   - **Đề xuất:** Chuẩn hóa thứ tự ưu tiên giữa `values_json["excerpt"]` với `EntryView.excerpt` và cung cấp tùy chọn hoặc filter giữ nguyên độ dài excerpt đã biên tập.

---

## Nhóm 2 — Đóng gói Theme Format V1 & Tách Blueprint Demo

- **Điểm tốt:** Cơ chế allowlist chặt trong `package_limits.rs` và `auto_discover.rs` giúp tách sạch hoàn toàn package theme thuần (`themes/<slug>/`) khỏi dữ liệu mẫu và ảnh seed (`blueprints/<slug>/`), đảm bảo file `dist/<slug>.zip` gọn nhẹ, không dính rác `seed-media` hay `blueprint.json`.
- **Đề xuất nâng cấp UX:** Bổ sung tùy chọn **"Import Demo Blueprint"** trong màn hình *Admin > Appearance* (hoặc nhận cặp `theme.zip` + `blueprint.json` tùy chọn) để người dùng cuối có thể dựng nhanh site mẫu ngay trên giao diện Admin sau khi kích hoạt theme.

---

## Nhóm 3 — Mở rộng nhẹ cho `core/*` Blocks & Routes (Khép nốt 5.8% khoảng trống)

59 block core hiện có đã xử lý được **94.2%** cấu trúc layout thực tế. Phần **5.8%** custom blocks còn lại chủ yếu rơi vào các nhu cầu phổ biến sau:

1. **Thanh lọc Taxonomy Pills tích hợp sẵn trong `core/archive-loop`:**
   - 5/10 giao diện (`ember-hearth`, `aura-dental`, `shift-summit`, `moc-da-objects`, `suong-mai-retreat`) cần hàng pill lọc theo taxonomy đặt ngay trên danh sách CPT. Nếu `core/archive-loop` có sẵn prop bật dải filter pills theo taxonomy (gồm nút `All` + các term links, đánh dấu active term), lập trình viên gần như không phải viết custom directory block.
2. **Định dạng giá trị và badge cho `core/entry-field` trong `core/loop-item`:**
   - Cần thêm các props cơ bản như `prefix`, `suffix`, `fallback` và chế độ render dạng pill/badge theo map màu đơn giản (ví dụ `V` / `GF` ở thực đơn, mã SKU, kích thước `mm`, thời lượng khám) để thẻ CPT không phải viết template riêng.
3. **Props ghi đè nhãn UI trên `core/countdown` và `core/contact-form`:**
   - Cho phép theme cấu hình trực tiếp placeholder mặc định của `<select>` trên `core/contact-form` và nhãn đơn vị (`days_label`, `hours_label`, `minutes_label`, `seconds_label`) trên `core/countdown` khi cần kiểm soát sắc thái biên tập hoặc khi fallback đa ngôn ngữ.
4. **Cân nhắc mở khóa route `/studio` ở Frontend:**
   - Hiện tại `/studio` nằm trong `RESERVED_SYSTEM_ROOTS` mặc dù toàn bộ OpenDash Studio Admin chạy dưới `/admin/#/studio/...`. Các theme agency, kiến trúc, nha khoa hoặc xưởng chế tác (`kuro-studio`, `kien-architects`, `aura-dental`) thường dùng `/studio` cho trang giới thiệu xưởng/phòng khám; phải đổi sang `/practice` hoặc `/locations` gây kém tự nhiên hơn cho cấu trúc URL public.

---

## Nhóm 4 — OpenDash Studio Preview & Công cụ QA (`opendash-theme-kit`)

1. **Chế độ `"tailwind": "runtime"` bên trong Studio `about:srcdoc` (`BuilderPreviewFrame.tsx`):**
   - Trong trình biên tập Studio, iframe `about:srcdoc` bị sandbox chặn thực thi script `opendash-tailwind-runtime.js` (phát sinh console warning khi preview). Do đó theme dùng `"tailwind": "runtime"` cần kèm CSS thuần fallback mới hiển thị đúng khung xem trước trong Studio. Nếu parent frame biên dịch sẵn Tailwind CSS rồi bơm thẳng dạng `<style>` tĩnh vào `srcdoc` thì cả bảo mật sandbox lẫn độ chính xác visual trong Studio đều được đảm bảo.
2. **Cơ chế chụp ảnh trong `visual_qa_runner.py` với `loading="lazy"`:**
   - Do `visual_qa_runner.py` đánh giá `naturalWidth` và chụp full-page ngay sau `networkidle` mà chưa cuộn xuống cuối trang, các ảnh `loading="lazy"` ở nửa dưới trang chưa kịp kích hoạt tải và bị đánh dấu ảnh lỗi — buộc các theme phải dùng `loading="eager"`. Chỉ cần bổ sung bước cuộn mượt qua toàn trang rồi cuộn về `0,0` trước khi đo `naturalWidth` trong `visual_qa_runner.py`, các theme sẽ giữ được `loading="lazy"` tối ưu hiệu năng.
