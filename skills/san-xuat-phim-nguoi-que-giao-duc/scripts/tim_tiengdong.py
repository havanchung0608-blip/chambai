#!/usr/bin/env python3
"""Tìm tiếng động trên TiengDong.com (miễn phí) theo từ khoá tiếng Việt, in tên file .mp3 để thêm vào SOUNDS của fetch_tiengdong.py.

    python3 tim_tiengdong.py "gõ bàn phím" "xe máy" "trống trường"

Thêm một dòng vào SOUNDS:  "ten": ("Ten-file-www_tiengdong_com.mp3", "auto", so_giay, am_luong, "mô tả")
("auto" = tự bỏ khoảng lặng đầu, lấy đúng số giây), rồi chạy lại fetch_tiengdong.py. Tên sfx trong kịch bản trùng "ten" là tự dùng.
"""
import os
import re
import ssl
import sys
import urllib.parse
import urllib.request

ca = "/root/.ccr/ca-bundle.crt"
ctx = ssl.create_default_context(cafile=ca) if os.path.isfile(ca) else None
for q in sys.argv[1:]:
    h = urllib.request.urlopen(urllib.request.Request("https://tiengdong.com/?s=" + urllib.parse.quote(q), headers={"User-Agent": "Mozilla/5.0"}), timeout=30, context=ctx).read().decode("utf-8", "ignore")
    mp3 = list(dict.fromkeys(re.findall(r"https://tiengdong\.com/wp-content/uploads/[^\"']+?\.mp3", h)))
    print(f"■ {q}"); [print("   ", m.split("/")[-1]) for m in mp3[:8]]
