#!/usr/bin/env python3
"""Tạo file nghe thử giọng từng nhân vật bằng Microsoft Edge TTS (miễn phí, tiếng Việt rõ) để thầy duyệt trước khi làm phim.

    python3 nghe_thu_giong.py giong.json OUT.mp3

giong.json: [["Thầy Chung", "vi-VN-NamMinhNeural", "-2%", "+0Hz", "Câu thoại mẫu…"], ...]
Edge tiếng Việt có 2 giọng: vi-VN-NamMinhNeural (nam), vi-VN-HoaiMyNeural (nữ); phân biệt vai bằng tốc độ (rate) và cao độ (pitch),
nên chỉnh vừa phải (±25 Hz, ±15 %) để lời vẫn rõ. Chạy được sau proxy (HTTPS_PROXY + bộ chứng chỉ của máy).
"""
import asyncio
import json
import os
import pathlib
import ssl
import subprocess
import sys
import tempfile

import edge_tts
import edge_tts.communicate as EC

for ca in ("/root/.ccr/ca-bundle.crt", os.environ.get("SSL_CERT_FILE", "")):
    if ca and os.path.isfile(ca):
        EC._SSL_CTX = ssl.create_default_context(cafile=ca); break
PX = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


def main(cfg, out):
    V = json.loads(pathlib.Path(cfg).read_text(encoding="utf-8"))
    tmp = pathlib.Path(tempfile.mkdtemp())

    async def run():
        for i, (ten, v, rate, pitch, text) in enumerate(V):
            await edge_tts.Communicate(f"{ten}: {text}", v, rate=rate, pitch=pitch, proxy=PX).save(str(tmp / f"{i:02d}.mp3"))
    asyncio.run(run())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.8", "-c:a", "libmp3lame", str(tmp / "gap.mp3")], check=True)
    (tmp / "l.txt").write_text("".join(f"file '{tmp / f'{i:02d}.mp3'}'\nfile '{tmp / 'gap.mp3'}'\n" for i in range(len(V))))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(tmp / "l.txt"), "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", out], check=True)
    print("Nghe thử:", out)


if __name__ == "__main__":
    main(*sys.argv[1:3])
