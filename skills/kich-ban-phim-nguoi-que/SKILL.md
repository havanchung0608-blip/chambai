---
name: kich-ban-phim-nguoi-que
description: Viết KỊCH BẢN phim người que cho thầy Chung để duyệt TRƯỚC khi dựng phim — bảng nhân vật, từng cảnh có Hình vẽ / Âm thanh / Pha hành động / Lời thoại hài, công thức Toán viết LaTeX chuyển thành Equation của Word (không lỗi kí hiệu), xuất Word + PDF, kèm file mp3 nghe thử giọng từng nhân vật (Microsoft Edge, miễn phí). Dùng khi thầy nhờ "viết kịch bản trước", "cho anh đọc kịch bản", "kịch bản phim người que/hoạt hình/điệp viên/võ thuật/đú trend", hoặc trước mọi phim dài nhiều nhân vật.
---

# Kịch bản phim người que (duyệt trước khi dựng)

Thầy Chung muốn **đọc kịch bản trước**, góp ý, rồi mới làm phim. Skill này tạo bản kịch bản chuẩn để duyệt; dựng phim dùng skill `san-xuat-phim-nguoi-que-giao-duc` (2D) hoặc `stickman-3d-movie-studio` (3D).

## Quy trình
1. **Kiến thức**: tra `kien-thuc-sgk-toan-thcs-kntt` (THCS) để ghi đúng lớp – bài – định lí, kí hiệu SGK (góc có mũ, không dùng ⇔). Toán 10–12 kiểm tra kĩ bằng hiểu biết chương trình KNTT; mọi phép tính tự tính lại.
2. **Viết `kich-ban.md`** (Markdown, công thức `$...$`, `$$...$$`) theo khung:
   - Tiêu đề + phụ đề (lớp, bài SGK), dòng thể loại – khổ hình (16:9 mặc định) – thời lượng.
   - Bảng **NHÂN VẬT**: tên | ngoại hình – tính cách | câu "ruột"/câu đú trend | giọng đọc. Mặc định có **Thầy Chung** (nam, giọng nam; thầy thích "Thầy Chung đẹp zai").
   - Mỗi **CẢNH**: `**Hình vẽ:**` (vẽ gì, bằng dụng cụ nào: thước, compa, ê-ke, bút chì; kiểu Manim) · `**Âm thanh:**` (tiếng động TiengDong.com cho MỌI chuyển động, nhạc nền) · `**Pha hành động:**` (ra chưởng, kéo thả công thức, bay nhảy vẽ hình… khi thầy yêu cầu) · lời thoại `**Tên:** *(hành động)* câu thoại`.
   - Công thức tổng quát đặt riêng một dòng `$$…$$`, ghi chú "giữ trên màn hình ≥ 5 giây"; cảnh tổng kết "giữ ≥ 15 giây".
   - Hài: tình huống bất ngờ, nhân vật hậu đậu, câu trend hợp học đường ("Đỉnh nóc kịch trần", "Ét o ét", "Gét gô", "Còn cái nịt", "Ủa alo"…); không bạo lực thật (súng → súng bắn phấn, lựu đạn → bom phấn).
   - Kết: "Lớp Toán Thầy Chung" + chuông/trống trường; ghi nguồn âm thanh TiengDong.com, giọng Microsoft Edge.
3. **Xuất Word + PDF**: `python3 scripts/kich_ban_docx.py kich-ban.md OUT_DIR` → Word có Equation thật (sửa được), PDF xem nhanh trên điện thoại; script in lại toàn bộ công thức đọc ngược từ Word để soát kí hiệu. Xem ảnh PDF (pdftoppm) trước khi gửi.
4. **Nghe thử giọng**: viết `giong.json` (mỗi vai một câu tiêu biểu) → `python3 scripts/nghe_thu_giong.py giong.json nghe-thu.mp3`. Gợi ý: Thầy Chung NamMinh −2% +0Hz; học sinh nam NamMinh +10% +22Hz; học sinh nữ HoaiMy +4% +6Hz; nhân vật nhanh nhảu HoaiMy +12% +24Hz; phản diện NamMinh −10% −20Hz; người dẫn chuyện NamMinh −8% −12Hz.
5. **Gửi thầy** file Word, PDF, mp3 nghe thử; tóm tắt ngắn cảnh – nhân vật – kiến thức; chờ duyệt. Sửa theo góp ý rồi mới dựng phim (giữ nguyên phần thầy đã duyệt).

## Lưu ý
- Phim theo bảng hành động của thầy (ví dụ "100 tư thế + 100 pha hành động"): ghi mã hành động vào kịch bản và lập **bảng đối chiếu** mã → thời điểm sau khi dựng (xem `san-xuat-phim-nguoi-que-giao-duc`, mục bộ 200 hành động).
- Không bịa nội dung SGK; không dùng tên, nhạc, hình nhân vật của phim có bản quyền (làm "kiểu điệp viên", không dùng "007"…).
