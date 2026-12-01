---
name: chuyen-equation-sang-mathtype
description: Chuyển toàn bộ công thức Equation (Office Math/OMML) trong file Word .docx của thầy Chung sang công thức MathType – đổi thành mã TeX đặt trong $…$/$$…$$ rồi hướng dẫn MathType Convert Equations, kèm danh sách công thức để kiểm tra và app HTML offline. Dùng bất cứ khi nào thầy gửi file Word có công thức và nói "đổi/chuyển sang MathType", "equation sang mathtype", "đổi công thức Word thành MathType", "lấy mã LaTeX của các công thức trong file", kể cả khi viết sai chính tả như "equition", "mathtipe", "mathy".
---

# Chuyển công thức Equation ➜ MathType

Thầy Chung soạn đề/tài liệu bằng Equation của Word nhưng cần công thức MathType (để đồng bộ với đề cũ, nộp theo mẫu, chỉnh sửa trên máy trường…).

## Vì sao làm 2 bước
Công thức MathType trong Word là đối tượng OLE nhị phân độc quyền, chỉ chính MathType mới tạo được. Vì vậy cách đáng tin cậy là:
1. **Claude:** đổi mỗi công thức Equation thành mã TeX chuẩn (MathType đọc được) ngay tại vị trí cũ trong file.
2. **Thầy (máy có MathType):** dùng lệnh **Convert Equations** của MathType để đổi hàng loạt mã TeX thành công thức MathType.

Nói rõ điều này với thầy, không hứa “tạo thẳng công thức MathType”.

## Quy trình
1. Nhận file `.docx` (file `.doc` cũ: nhờ thầy mở bằng Word, *Save As* .docx; hoặc dùng LibreOffice `soffice --headless --convert-to docx` nếu có).
2. Chạy script (chỉ cần Python chuẩn):
   ```bash
   python <skill-dir>/scripts/omml_to_tex.py "<vao>.docx" -o "<ra>_MathType.docx" --list "<ra>_danh_sach.txt"
   ```
   - Mặc định trong dòng `$…$`, riêng dòng `$$…$$`. Đổi bằng `--inline '\(' '\)'` hoặc `--display '\[' '\]'` nếu thầy muốn.
   - `--only-list`: chỉ liệt kê mã TeX, không tạo file (khi thầy chỉ cần lấy mã LaTeX).
   - Script xử lý thân bài, đầu/chân trang, chú thích; công thức riêng dòng được căn giữa.
3. **Rà soát danh sách** trong output (mỗi dòng có ngữ cảnh ▣). Soát kĩ: góc `\widehat{ABC}`, độ `^\circ`, hệ phương trình, chữ tiếng Việt trong công thức (`\text{…}`), dấu ngoặc. Nếu thấy mã sai/xấu, sửa trực tiếp trong file kết quả (thay chuỗi trong `word/document.xml`) hoặc chỉnh script rồi chạy lại.
4. Kiểm tra file ra không còn OMML: `unzip -p ra.docx word/document.xml | grep -c oMath` phải ra `0`.
5. Bàn giao file `_MathType.docx` (+ danh sách công thức) và gửi kèm hướng dẫn ở dưới. Nếu thầy muốn tự làm không cần Claude, gửi thêm app `assets/chuyen-equation-sang-mathtype.html` (chạy offline trên Chrome/Edge, kéo thả .docx, sửa từng mã, tải file).

## Hướng dẫn gửi thầy (bước trong Word)
1. Mở file `_MathType.docx` trong Word đã cài MathType. Nên giữ file gốc.
2. Thẻ **MathType ➜ Convert Equations**.
3. Ở mục loại cần chuyển, đánh dấu **TeX/LaTeX** (đúng dấu phân cách đã dùng: `$…$`, `$$…$$`); đích chọn **MathType equations (OLE objects)**.
4. Phạm vi **Whole document** ➜ **Convert**.
5. Đổi lẻ một công thức: bôi đen mã (cả dấu `$`) ➜ **Toggle TeX** (`Alt + \`).
Tên mục có thể hơi khác tùy phiên bản MathType; công thức nào MathType báo lỗi thì gửi lại mã để sửa.

## Lưu ý trình bày
- Trả lời ngắn gọn, gọi “Thầy Chung”, xưng “em”.
- Báo số công thức (trong dòng / riêng dòng) và nêu công thức nào em đã sửa tay hoặc còn nghi ngờ.
- Không tự ý đổi nội dung toán học; chỉ đổi cách biểu diễn.
- Phần đã kiểm chứng: script chạy trên phân số, căn, mũ/chỉ số, góc mũ, độ, hệ phương trình, ma trận, tổng, tích phân, giới hạn, hàm lượng giác, vectơ, trị tuyệt đối, ℝ, chữ Hi Lạp, chữ tiếng Việt, khối mc:AlternateContent. Bước Convert trong MathType phụ thuộc máy thầy.
