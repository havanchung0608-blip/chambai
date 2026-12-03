// Vẽ khung hình phim (HTML đã build) bằng Playwright cho Node.js → luồng JPEG ra stdout (ffmpeg -f image2pipe đọc).
//   node render_frames.cjs phim.html timing.json lips.json FPS NFRAMES > frames.mjpeg
// export_mp4.py tự dùng khi Playwright Python vẽ chậm (đặt STICKFILM_NODE=1 hoặc mặc định nếu có node).
const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const [html, timingF, lipsF, fpsS, nS] = process.argv.slice(2), fps = +fpsS, n = +nS;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto("file://" + html); await p.waitForFunction("window.__READY__");
  if (timingF && fs.existsSync(timingF)) await p.evaluate((m) => STICKFILM.setTiming(m), JSON.parse(fs.readFileSync(timingF, "utf8")));
  if (lipsF && fs.existsSync(lipsF)) await p.evaluate((m) => { STICKFILM.lip = m; }, JSON.parse(fs.readFileSync(lipsF, "utf8")));
  await p.evaluate(() => { window.__c = document.createElement("canvas"); __c.width = STICKFILM.W; __c.height = STICKFILM.H; });
  for (let f0 = 0; f0 < n; f0 += 15) {
    const ts = []; for (let i = f0; i < Math.min(n, f0 + 15); i++) ts.push(i / fps);
    const datas = await p.evaluate((ts) => ts.map((t) => { STICKFILM.renderAt(__c.getContext("2d"), t); return __c.toDataURL("image/jpeg", 0.9); }), ts);
    for (const d of datas) { const ok = process.stdout.write(Buffer.from(d.split(",", 2)[1], "base64")); if (!ok) await new Promise((r) => process.stdout.once("drain", r)); }
    if (f0 % 900 === 0) process.stderr.write(`  khung ${f0}/${n}\n`);
  }
  await b.close();
})();
