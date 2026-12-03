#!/usr/bin/env python3
"""Xuất phim người que (file HTML đã build) thành video MP4 có tiếng.

    python3 export_mp4.py <phim.html> <phim.mp4> [--fps 30] [--size 1280x720]
                         [--tts edge|none] [--voice-dir THU_MUC] [--music]

Âm thanh:
  * Giọng đọc: --voice-dir  → dùng file ghi âm thật của thầy/cô, đặt tên theo mã nhịp
                               (s1b1.mp3, s1b2.m4a, ...; in danh sách mã bằng --list).
               --tts edge   → giọng Microsoft HoaiMy/NamMinh (cần: pip install edge-tts và mạng).
               --tts none   → không lời, chỉ phụ đề + hiệu ứng.
    Mặc định: thử edge-tts, không được thì tự chuyển sang none và báo rõ.
  * Hiệu ứng âm thanh (pop, ding, phấn, tích tắc...) được tổng hợp lại bằng numpy, khớp đúng thời điểm.
  * Thời lượng từng câu được đo từ file âm thanh thật → cảnh tự giãn cho khớp lời.
"""
import argparse
import asyncio
import base64
import json
import math
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _browser import launch  # noqa: E402

SR = 44100
VOICES = {"nu": ("vi-VN-HoaiMyNeural", "+0Hz", "+0%"),
          "nam": ("vi-VN-NamMinhNeural", "+0Hz", "+0%"),
          "tre": ("vi-VN-HoaiMyNeural", "+35Hz", "+6%")}


def ffprobe_dur(fp):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(fp)],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def decode(fp):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(fp), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


def tts_edge(says, tmp):
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        print("! Chưa có edge-tts (pip install edge-tts) → xuất không lời.")
        return {}
    import edge_tts

    async def run():
        files = {}
        for s in says:
            v, pitch, rate = VOICES.get(s.get("voice") or "nu", VOICES["nu"])
            fp = tmp / f"{s['id']}.mp3"
            await edge_tts.Communicate(s["text"], v, pitch=pitch, rate=rate).save(str(fp))
            files[s["id"]] = fp
        return files

    try:
        return asyncio.run(run())
    except Exception as e:  # noqa: BLE001
        print("! edge-tts không chạy được (mạng?):", str(e)[:160], "→ xuất không lời.")
        return {}


PIPER_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/vi/vi_VN/vais1000/medium/"
PIPER_NAME = "vi_VN-vais1000-medium.onnx"


def tts_piper(says, tmp, model=None):
    """Giọng đọc tiếng Việt chạy OFFLINE (Piper). Lần đầu tự tải mô hình ~63 MB."""
    try:
        import piper  # noqa: F401
    except ImportError:
        print("! Chưa có piper-tts (pip install piper-tts) → xuất không lời.")
        return {}
    import urllib.request
    if not model:
        cache = pathlib.Path.home() / ".cache" / "stickfilm"
        cache.mkdir(parents=True, exist_ok=True)
        model = cache / PIPER_NAME
        for name in (PIPER_NAME, PIPER_NAME + ".json"):
            fp = cache / name
            if not fp.exists():
                print("  tải mô hình giọng Piper:", name)
                try:
                    urllib.request.urlretrieve(PIPER_URL + name, fp)
                except Exception as e:  # noqa: BLE001
                    print("! Không tải được mô hình Piper:", e)
                    return {}
    files = {}
    # trẻ em: nâng cao độ; nam: hạ cao độ (Piper vais1000 là giọng nữ)
    shift = {"tre": 1.2, "nam": 0.84}
    for s in says:
        raw = tmp / f"{s['id']}_raw.wav"
        fp = tmp / f"{s['id']}.wav"
        r = subprocess.run([sys.executable, "-m", "piper", "-m", str(model), "-f", str(raw), "--length-scale", "1.05", "--sentence-silence", "0.15"],
                           input=s["text"], text=True, capture_output=True)
        if r.returncode or not raw.exists():
            print("! Piper lỗi ở", s["id"], r.stderr[-200:]); return {}
        k = shift.get(s.get("voice") or "nu")
        if s.get("pitch"):
            k = 1 + (float(s["pitch"]) - 1) * 0.45
        if k and abs(k - 1) > 0.01:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                            f"asetrate=22050*{k},aresample=44100,atempo={1 / k:.4f}", str(fp)], check=True)
        else:
            shutil.copy(raw, fp)
        files[s["id"]] = fp
    print(f"Giọng Piper offline: {len(files)} câu.")
    return files


def lip_env(fp, fps):
    """Độ mở miệng theo âm lượng thật của câu nói (khớp môi)."""
    a = np.abs(decode(fp))
    hop = int(SR / fps)
    n = max(1, len(a) // hop)
    rms = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2) + 1e-12) for i in range(n)])
    ref = np.percentile(rms, 92) + 1e-6
    v = np.clip(rms / ref, 0, 1)
    v[v < 0.12] = 0
    sm = np.convolve(v, [0.25, 0.5, 0.25], "same")
    return [round(float(x), 3) for x in sm]


# ------------------------- tổng hợp hiệu ứng âm thanh -------------------------
def env(n, a=0.005, r=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if r:
        e *= np.exp(-t / r)
    return e


def tone(f, dur, vol=0.3, f2=None, kind="sine", decay=None):
    n = int(SR * dur)
    t = np.arange(n) / SR
    fr = f if f2 is None else f * (f2 / f) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(fr) / SR
    w = np.sin(ph) if kind == "sine" else np.sign(np.sin(ph)) * 0.6 if kind == "square" else 2 / np.pi * np.arcsin(np.sin(ph))
    return (w * env(n, 0.008, decay or dur / 4) * vol).astype(np.float32)


def bandnoise(dur, lo, hi, vol, chop=None):
    n = int(SR * dur)
    x = np.random.randn(n)
    X = np.fft.rfft(x)
    fq = np.fft.rfftfreq(n, 1 / SR)
    X[(fq < lo) | (fq > hi)] = 0
    y = np.fft.irfft(X, n)
    y /= (np.abs(y).max() + 1e-9)
    if chop:
        t = np.arange(n) / SR
        g = (np.sin(2 * np.pi * t / chop) > -0.2).astype(float) * (0.5 + 0.5 * np.random.rand(int(dur / chop) + 2).repeat(int(SR * chop) + 1)[:n])
        y *= g
    return (y * vol).astype(np.float32)


BANK = {}
ALIAS = {"punch": ["punch", "punch2", "punch3", "boxing"], "whoosh": ["swish", "swish2"], "kick": ["kickhit"]}
_alias_i = {}


def load_bank(d):
    d = pathlib.Path(d)
    if d.is_dir():
        for fp in d.glob("*.wav"):
            BANK[fp.stem] = decode(fp)
    return len(BANK)


def sfx(name, dur=1.0, length=None):
    if name in ALIAS and BANK:
        opts = [k for k in ALIAS[name] if k in BANK]
        if opts:
            i = _alias_i.get(name, 0); _alias_i[name] = i + 1
            name = opts[i % len(opts)]
    if name in BANK:
        a = BANK[name]
        if not length and name in ("type", "pencil", "chalk", "marker", "compass", "slide", "moto", "car", "heli", "drone", "applause") and dur:
            length = max(0.25, float(dur))          # tiếng kéo dài theo đúng thời lượng chuyển động
        if length and length * SR >= len(a):
            a = np.tile(a, int(length * SR // len(a)) + 1)
        if length:
            a = a[: int(SR * length)].copy(); n = min(len(a) // 4, int(SR * 0.4)); a[-n:] *= np.linspace(1, 0, n)
        return a
    return synth(name, dur)


def synth(name, dur=1.0):
    if name in ("kickhit", "punch2", "punch3", "boxing"):
        name = "punch"
    if name == "punch":
        th = tone(110, 0.16, 0.6, 45); sn = bandnoise(0.08, 300, 3000, 0.4); sn *= np.exp(-np.arange(len(sn)) / (SR * 0.02))
        out = np.zeros(len(th), np.float32); out += th; out[:len(sn)] += sn; return out
    if name in ("swish", "swish2"):
        name = "whoosh"
    if name == "fall":
        name = "land"
    if name in ("ko", "victory"):
        name = "tada"
    if name == "crowd":
        name = "applause"
    if name == "type":            # tiếng gõ phím: chuỗi tiếng lách cách ngẫu nhiên suốt `dur`
        d = max(0.2, min(12.0, dur or 1)); out = np.zeros(int(SR * d) + SR // 10, np.float32); tt = 0.0
        while tt < d:
            n = int(SR * 0.03); r = 0.8 + 0.4 * np.random.rand()
            c = bandnoise(0.03, 2500 * r, 7500, 0.42) * np.exp(-np.arange(n) / (SR * 0.006))[:int(SR * 0.03)] + tone(150 * r, 0.03, 0.2, 70)[:int(SR * 0.03)]
            st = int(tt * SR); out[st:st + len(c)] += c; tt += 0.055 + np.random.rand() * 0.07
        return out
    if name == "slide":           # thước nhựa trượt trên bảng
        d = max(0.2, min(3.0, dur or 0.6)); n = bandnoise(d, 250, 1400, 0.3); return n * np.sin(np.linspace(0, np.pi, len(n)))
    if name in ("pencil", "compass"):   # chì cào giấy (compa: thêm tiếng kẽo kẹt khớp)
        d = max(0.2, min(6.0, dur or 1)); n = bandnoise(d, 1500, 5200, 0.16, chop=0.07)
        if name == "compass":
            t = np.arange(len(n)) / SR; n = n + (np.sin(2 * np.pi * 620 * t + 3 * np.sin(2 * np.pi * 7 * t)) * 0.035 * (np.sin(2 * np.pi * 1.3 * t) > 0.6)).astype(np.float32)
        return n
    if name == "pop":
        return tone(500, 0.14, 0.35, 1100)
    if name == "ding":
        return tone(1318, 0.9, 0.3, decay=0.3) + np.pad(tone(1976, 0.88, 0.12, decay=0.25), (int(0.02 * SR), 0))[:int(0.9 * SR)]
    if name == "correct":
        a = tone(784, 0.2, 0.3, kind="tri"); b = tone(1046, 0.4, 0.3, kind="tri")
        return np.concatenate([a[:int(0.14 * SR)], b])
    if name == "wrong":
        return np.concatenate([tone(220, 0.24, 0.12, 180, "square"), tone(170, 0.35, 0.12, 140, "square")])
    if name == "tick":
        return tone(1800, 0.05, 0.08, kind="square")
    if name == "boing":
        return tone(180, 0.45, 0.35, 520)
    if name == "tada":
        out = np.zeros(int(SR * 0.95), np.float32)
        for i, f in enumerate([523, 659, 784, 1046]):
            s = tone(f, 0.6, 0.2, kind="tri"); st = int(i * 0.09 * SR); out[st:st + len(s)] += s
        return out
    if name == "bell":
        return tone(880, 1.4, 0.25, decay=0.5) + tone(1760, 1.4, 0.08, decay=0.3)
    if name == "click":
        return tone(2400, 0.03, 0.08, kind="square")
    if name in ("step", "steprun", "land"):
        big = 1.6 if name == "land" else 1.2 if name == "steprun" else 1.0
        r = 0.85 + np.random.rand() * 0.3
        th = tone(95 * r, 0.09 * big, 0.32 * big, 48)
        sc = bandnoise(0.06 * big, 900 * r, 2400 * r, 0.13 * big)
        sc *= np.exp(-np.arange(len(sc)) / (SR * 0.015))
        n = max(len(th), len(sc)); out = np.zeros(n, np.float32); out[:len(th)] += th; out[:len(sc)] += sc
        return out
    if name == "skate":
        d = max(0.3, min(8.0, dur or 2))
        n = bandnoise(d, 120, 900, 0.22)
        t = np.arange(len(n)) / SR
        g = np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.25)
        n = n * g * (0.8 + 0.2 * np.sin(2 * np.pi * 11 * t))
        return n.astype(np.float32)
    if name == "shimmer":
        out = np.zeros(int(SR * 0.8), np.float32)
        for i, f in enumerate([1568, 2093, 2637, 3136]):
            a = tone(f, 0.5, 0.07, decay=0.15); st = int(i * 0.06 * SR); out[st:st + len(a)] += a
        return out
    if name == "jump":
        return tone(260, 0.22, 0.18, 620)
    if name == "whoosh":
        n = bandnoise(0.45, 600, 3500, 0.35); return n * np.sin(np.linspace(0, np.pi, len(n)))
    if name in ("marker", "chalk"):
        d = max(0.3, min(3.0, dur or 1))
        return bandnoise(d, 2200 if name == "chalk" else 1800, 4200 if name == "chalk" else 3400, 0.09, chop=0.11)
    if name == "applause":
        return bandnoise(2.2, 1200, 5000, 0.14, chop=0.045)
    return np.zeros(1, np.float32)


def music_bed(total):
    chords = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]]
    out = np.zeros(int(SR * total) + SR * 3, np.float32)
    k, t = 0, 0.0
    while t < total:
        for i, f in enumerate(chords[k % 4]):
            s = tone(f, 2.4, 0.6, decay=0.9); st = int((t + i * 0.12) * SR); out[st:st + len(s)] += s
        t += 2.4; k += 1
    return out[:int(SR * total)] * 0.05


def _voice_clip(a, target_rms=0.19):
    """Giọng đọc rõ, to, đều: chuẩn hoá độ lớn từng câu + nén nhẹ (đỉnh không vỡ tiếng)."""
    a = a.astype(np.float32)
    if len(a) == 0:
        return a
    loud = np.abs(a) > 0.01
    rms = float(np.sqrt(np.mean(a[loud] ** 2))) if loud.any() else 0.0
    if rms > 1e-4:
        a = a * (target_rms / rms)
    # nén mềm: phần to bị ép lại, phần nhỏ (cuối câu, phụ âm) được nâng → nghe "dày", nổi trên nhạc
    a = np.tanh(a * 1.6) / np.tanh(1.6)
    return a * 0.92


def _boxavg(x, k):
    """Trung bình trượt cửa sổ k mẫu (nhanh, O(n)) — thay np.convolve vốn rất chậm với phim dài."""
    c = np.concatenate([[0.0], np.cumsum(x, dtype=np.float64)])
    h = k // 2; i0 = np.clip(np.arange(len(x)) - h, 0, len(x)); i1 = np.clip(np.arange(len(x)) + k - h, 0, len(x))
    return ((c[i1] - c[i0]) / k).astype(np.float32)


def mix(total, says, files, sfx_events, music):
    n = int(SR * (total + 0.5))
    voice = np.zeros(n, np.float32)
    fx = np.zeros(n, np.float32)
    for s in says:
        fp = files.get(s["id"])
        if not fp:
            continue
        a = _voice_clip(decode(fp)); st = int(s["t"] * SR)
        voice[st:st + len(a)] += a[: max(0, n - st)]
    for e in sfx_events:
        a = sfx(e["name"], e.get("dur", 1), e.get("len")) * float(e.get("vol") or 1); st = int(e["t"] * SR)
        fx[st:st + len(a)] += a[: max(0, n - st)]
    # GIỌNG LÀ CHÍNH: khi có lời đọc, tiếng động lùi xuống ~45 %, nhạc nền lùi xuống ~20 %
    talk = _boxavg((np.abs(voice) > 0.02).astype(np.float32), int(SR * 0.25))
    talk = np.clip(talk * 3, 0, 1)
    out = voice * 1.0 + fx * 0.6 * (1 - 0.55 * talk)
    if music:
        key = music if isinstance(music, str) else None
        src = BANK.get("music_" + key) if key else None
        if src is None and key:
            src = BANK.get(key)
        if src is not None and len(src) > SR:
            reps = int(np.ceil(n / len(src))) + 1
            m = np.tile(src, reps)[:n] * 0.4
            fade = min(n, int(SR * 2)); m[-fade:] *= np.linspace(1, 0, fade)
        else:
            m = music_bed(total + 0.5)[:n] * 0.75
        out += m * (1 - 0.8 * talk)
    # giới hạn mềm thay vì hạ cả bản: tiếng nổ lớn không làm giọng nhỏ đi
    out = np.tanh(out * 1.05) / np.tanh(1.05) * 0.97
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html"); ap.add_argument("out", nargs="?")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--size", default="1920x1080")
    ap.add_argument("--tts", default="auto", choices=["auto", "edge", "piper", "none"])
    ap.add_argument("--piper-model", help="đường dẫn .onnx (mặc định tự tải vi_VN-vais1000-medium)")
    ap.add_argument("--voice-dir")
    ap.add_argument("--music", action="store_true")
    ap.add_argument("--sfx-bank", default=str(pathlib.Path.home() / ".cache" / "stickfilm" / "tiengdong"),
                    help="thư mục .wav hiệu ứng thật (tạo bằng fetch_tiengdong.py)")
    ap.add_argument("--list", action="store_true", help="in danh sách mã nhịp + lời đọc để ghi âm")
    a = ap.parse_args()
    if not shutil.which("ffmpeg"):
        sys.exit("Cần cài ffmpeg.")
    W, H = map(int, a.size.lower().split("x"))
    _fm = pathlib.Path(a.html).read_text(encoding="utf-8")
    import re as _re
    _ms = _re.search(r"__FILMSIZE = \[(\d+), (\d+)\]", _fm)
    if _ms and a.size == "1920x1080":
        W, H = int(_ms.group(1)), int(_ms.group(2))   # phim khổ dọc 9:16
    html = pathlib.Path(a.html).resolve()
    tmp = pathlib.Path(tempfile.mkdtemp(prefix="stickfilm-"))
    with sync_playwright() as p:
        b = launch(p)
        pg = b.new_page()
        pg.goto(html.as_uri())
        pg.wait_for_function("window.__READY__ === true", timeout=15000)
        info = pg.evaluate("() => STICKFILM.info()")
        if a.list:
            for s in info["says"]:
                print(f"{s['id']}\t{s['who']}\t{s['text']}")
            return
        if not a.out:
            sys.exit("Thiếu tên file .mp4 đầu ra")
        files = {}
        if a.voice_dir:
            vd = pathlib.Path(a.voice_dir)
            for s in info["says"]:
                for ext in (".mp3", ".wav", ".m4a", ".ogg", ".webm"):
                    if (vd / (s["id"] + ext)).exists():
                        files[s["id"]] = vd / (s["id"] + ext); break
            miss = [s["id"] for s in info["says"] if s["id"] not in files]
            print(f"Ghi âm: có {len(files)}/{len(info['says'])} câu." + (f" Thiếu: {', '.join(miss[:12])}" if miss else ""))
        else:
            if a.tts in ("auto", "edge"):
                files = tts_edge(info["says"], tmp)
            if not files and a.tts in ("auto", "piper"):
                files = tts_piper(info["says"], tmp, a.piper_model)
        if files:
            timing = {sid: ffprobe_dur(fp) + 0.12 for sid, fp in files.items()}
            pg.evaluate("(m) => STICKFILM.setTiming(m)", timing)
            lips = {sid: {"fps": a.fps, "env": lip_env(fp, a.fps)} for sid, fp in files.items()}
            pg.evaluate("(m) => { STICKFILM.lip = m; }", lips)
            info = pg.evaluate("() => STICKFILM.info()")
        nb = load_bank(a.sfx_bank)
        print(f"Hiệu ứng âm thanh thật: {nb} file" + (" (ghi nguồn: Âm thanh: TiengDong.com)" if nb else " — chưa có, dùng âm tổng hợp. Chạy fetch_tiengdong.py để tải."))
        total = info["duration"]
        print(f"Thời lượng {total:.1f}s · {len(info['scenes'])} cảnh · lời đọc: {'có' if files else 'không'}")
        fm = pg.evaluate("() => window.FILM && window.FILM.music")
        music = a.music or bool(fm)
        if isinstance(fm, str):
            music = fm
        audio = mix(total, info["says"], files, info["sfx"], music)
        wav = tmp / "audio.f32"
        audio.astype(np.float32).tofile(wav)
        pg.evaluate("""([w,h]) => { window.__c = document.createElement('canvas'); __c.width = STICKFILM.W; __c.height = STICKFILM.H;
                       window.__o = document.createElement('canvas'); __o.width = w; __o.height = h; }""", [W, H])
        cmd = ["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(a.fps), "-i", "-",
               "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(wav),
               "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", a.out]
        nframes = int(math.ceil(total * a.fps))
        if shutil.which("node") and os.environ.get("STICKFILM_NODE", "1") != "0":   # vẽ bằng Playwright Node (nhanh, ổn định)
            tj, lj = tmp / "timing.json", tmp / "lips.json"
            tj.write_text(json.dumps(timing if files else {})); lj.write_text(json.dumps(lips if files else {}))
            b.close()
            nd = subprocess.Popen(["node", str(pathlib.Path(__file__).resolve().parent / "render_frames.cjs"), str(html), str(tj), str(lj), str(a.fps), str(nframes)], stdout=subprocess.PIPE)
            ffr = subprocess.run(cmd, stdin=nd.stdout); nd.wait()
            shutil.rmtree(tmp, ignore_errors=True)
            if ffr.returncode or nd.returncode:
                sys.exit(f"ffmpeg/node lỗi: ffmpeg={ffr.returncode} node={nd.returncode}")
            print("Đã xuất:", a.out); return
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        BATCH = 12
        for f0 in range(0, nframes, BATCH):
            ts = [i / a.fps for i in range(f0, min(nframes, f0 + BATCH))]
            datas = pg.evaluate("""(ts) => ts.map(t => { STICKFILM.renderAt(__c.getContext('2d'), t);
                const o = __o.getContext('2d'); o.drawImage(__c, 0, 0, __o.width, __o.height);
                return __o.toDataURL('image/jpeg', 0.9); })""", ts)
            for d in datas:
                ff.stdin.write(base64.b64decode(d.split(",", 1)[1]))
            if (f0 // BATCH) % 25 == 0:
                print(f"  khung {f0}/{nframes}", flush=True)
        ff.stdin.close(); ff.wait()
        b.close()
    shutil.rmtree(tmp, ignore_errors=True)
    if ff.returncode:
        sys.exit("ffmpeg lỗi")
    print("Đã xuất:", a.out)


if __name__ == "__main__":
    main()
