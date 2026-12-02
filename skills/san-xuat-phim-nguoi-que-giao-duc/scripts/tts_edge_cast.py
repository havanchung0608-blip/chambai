#!/usr/bin/env python3
"""Tạo giọng đọc MIỄN PHÍ Microsoft Edge (vi-VN HoaiMy / NamMinh) cho từng nhân vật, mỗi vai một tốc độ – cao độ.

    python3 tts_edge_cast.py phim.html THU_MUC_GIONG cast.json
    python3 export_mp4.py phim.html phim.mp4 --voice-dir THU_MUC_GIONG

cast.json: {"thay": ["vi-VN-NamMinhNeural", "-4%", "-4Hz"], "na": ["vi-VN-HoaiMyNeural", "+6%", "+10Hz"], ...}
Chạy được sau proxy (dùng biến HTTPS_PROXY và bộ chứng chỉ của máy nếu có). Giữ mức chỉnh cao độ vừa phải để lời vẫn rõ.
"""
import asyncio
import hashlib
import shutil
import json
import os
import pathlib
import ssl
import subprocess
import sys

import edge_tts
import edge_tts.communicate as EC

for ca in ("/root/.ccr/ca-bundle.crt", os.environ.get("SSL_CERT_FILE", "")):
    if ca and os.path.isfile(ca):
        EC._SSL_CTX = ssl.create_default_context(cafile=ca)
        break
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
HERE = pathlib.Path(__file__).resolve().parent


def main(html, out, castfile):
    out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
    cast = json.loads(pathlib.Path(castfile).read_text(encoding="utf-8"))
    tsv = subprocess.run([sys.executable, str(HERE / "export_mp4.py"), html, "--list"], capture_output=True, text=True).stdout
    jobs = [l.split("\t") for l in tsv.splitlines() if l.count("\t") == 2]

    cache = out / "_cache"; cache.mkdir(exist_ok=True)
    for old in out.glob("*.mp3"):
        old.unlink()                       # mã câu đổi khi thêm/bớt cảnh → luôn ghi lại theo nội dung

    async def run():
        for sid, who, text in jobs:
            v, rate, pitch = cast.get(who) or cast.get("default") or ["vi-VN-HoaiMyNeural", "+0%", "+0Hz"]
            key = hashlib.sha1(f"{v}|{rate}|{pitch}|{text}".encode("utf-8")).hexdigest()[:16]
            cf = cache / f"{key}.mp3"
            if not (cf.exists() and cf.stat().st_size > 1000):
                for attempt in range(4):
                    try:
                        await edge_tts.Communicate(text, v, rate=rate, pitch=pitch, proxy=PROXY).save(str(cf)); break
                    except Exception as e:  # noqa: BLE001
                        if attempt == 3: raise
                        print("  thử lại", sid, str(e)[:80]); await asyncio.sleep(2 + attempt * 2)
            shutil.copyfile(cf, out / f"{sid}.mp3")
    asyncio.run(run())
    print(f"EDGE_OK {len(jobs)} câu → {out}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
