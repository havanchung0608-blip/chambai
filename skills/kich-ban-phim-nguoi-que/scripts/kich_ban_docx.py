#!/usr/bin/env python3
"""Kịch bản Markdown (công thức LaTeX $...$) → Word có Equation thật + PDF, tên nhân vật tô màu, tự kiểm tra công thức.

    python3 kich_ban_docx.py kich-ban.md OUT_DIR [--ten ten-file]

- Pandoc chuyển $...$ / $$...$$ thành Equation (OMML) của Word: bấm vào sửa được như gõ tay.
- Mẫu chữ Times New Roman (reference-tnr.docx): thân 14 pt, tiêu đề 26 pt.
- Nhãn in đậm kết thúc bằng ":" được tô màu: "Hình vẽ:", "Âm thanh:" xanh; "Pha hành động:" tím; tên nhân vật đỏ.
- Kiểm tra: đọc ngược Word → LaTeX, in danh sách công thức để soát kí hiệu; xuất PDF bằng LibreOffice
  (cần gói libreoffice-math để công thức hiện trong PDF: apt-get install -y libreoffice-math).
"""
import argparse
import pathlib
import re
import shutil
import subprocess

from docx import Document
from docx.shared import RGBColor

HERE = pathlib.Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("md"); ap.add_argument("out"); ap.add_argument("--ten")
    a = ap.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    name = a.ten or pathlib.Path(a.md).stem
    docx = out / f"{name}.docx"
    subprocess.run(["pandoc", a.md, "-o", str(docx), "--reference-doc", str(HERE / "reference-tnr.docx")], check=True)
    d = Document(str(docx)); n = 0
    for para in d.paragraphs:
        for r in para.runs:
            t = r.text.strip()
            if r.bold and t.endswith(":") and len(t) < 40:
                r.font.color.rgb = RGBColor.from_string("1F4E79" if t in ("Hình vẽ:", "Âm thanh:") else "7B1FA2" if t == "Pha hành động:" else "C00000"); n += 1
    d.save(str(docx))
    back = subprocess.run(["pandoc", str(docx), "-t", "markdown"], capture_output=True, text=True).stdout
    eqs = sorted(set(m.strip() for m in re.findall(r"\$\$[^$]+\$\$|\$[^$\n]+\$", back)))
    print(f"Word: {docx}  ·  {n} nhãn tô màu  ·  {len(eqs)} công thức (đọc ngược để soát):")
    for e in eqs:
        print("   ", e)
    if shutil.which("soffice"):
        subprocess.run(["soffice", "--headless", "--convert-to", "pdf", str(docx), "--outdir", str(out)], capture_output=True, timeout=600)
        pdf = out / f"{name}.pdf"
        print("PDF:", pdf if pdf.exists() else "(không tạo được)")


if __name__ == "__main__":
    main()
