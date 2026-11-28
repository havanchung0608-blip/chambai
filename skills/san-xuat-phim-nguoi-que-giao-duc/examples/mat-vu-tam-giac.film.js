// PHIM ĐIỆP VIÊN (16:9): "MẬT VỤ TAM GIÁC" — Toán 10, Chương III, Bài 6. Hệ thức lượng trong tam giác (KNTT)
// Hai đặc vụ Sin (Bin) và Cos (Na) phải mở 3 ổ khoá Kho Tam Giác Vàng do Tiến sĩ Tù cài bom hẹn giờ.
//  Ổ 1: định lí côsin  a² = b² + c² − 2bc·cos A   (b = 8, c = 5, A = 60° ⇒ a = 7)
//  Ổ 2: định lí sin    a/sin A = b/sin B = c/sin C = 2R  (a = 10, A = 30°, B = 45° ⇒ 2R = 20, b = 10√2)
//  Ổ 3: diện tích      S = ½bc·sin A = 10√3  — kiểm lại bằng công thức Heron (p = 10, S = √300 = 10√3)
// Tổng kết: 5 công thức, giữ lâu trên màn hình. Cốt truyện, nhân vật là của riêng phim (không dùng tên/nhạc của phim điệp viên có bản quyền).
(function () {
  const GOLD = "#ffd54f", RED = "#ff5252", GREEN = "#7ee787", BLUE = "#7cc4ff", WHITE = "#f3f1e8";
  const CHIHUY = { name: "Chỉ huy Chung", voice: "nam", hair: "short", glasses: true, shirt: "#455a64", tie: "#c62828" };
  const SIN = { name: "Đặc vụ Sin", voice: "tre", hair: "spiky", shirt: "#212121", tie: "#e53935", shades: true, scale: 0.9 };
  const COS = { name: "Đặc vụ Cos", voice: "tre", hair: "ponytail", shirt: "#263238", tie: "#1e88e5", shades: true, scale: 0.86 };
  const TU = { name: "Tiến sĩ Tù", voice: "nam", hair: "none", beard: true, hairColor: "#9e9e9e", shirt: "#4a148c", cape: "#1a1a1a", scale: 1.05 };
  const KE = { name: "", voice: "nam", hidden: true };
  const HIDE = { x: -3000, hidden: true };
  const rd = (d) => (d * Math.PI) / 180;

  // ---------- bảng Manim gắn màn hình (bên phải) ----------
  const PX = 1300;
  let IDS = []; const reg = (it) => { IDS.push(it.id); return it; }; const wipe = () => { const h = IDS.slice(); IDS = []; return h; };
  const dot = (id, P, label, side, at) => reg({ id, type: "dot", screen: true, x: P[0], y: P[1], r: 11, color: WHITE, label, labelSide: side || "right", size: 62, at: at || 0, sfx: "pop", z: 6 });
  const tri = (id, A, B, C, at, fill) => reg({ id, type: "poly", screen: true, x: 0, y: 0, points: [A, B, C], color: WHITE, width: 6, fill: fill || false, fillAlpha: 0.3, anim: "create", dur: 1.4, at: at || 0, sfx: "pencil", z: 4 });
  const angM = (id, P, a0, a1, label, at) => reg({ id, type: "arc", screen: true, x: P[0], y: P[1], r: 52, a0, a1, color: GOLD, width: 6, label, labelOff: 50, size: 54, glow: false, at: at || 0, sfx: "tick", z: 5 });
  const lab = (id, text, P, color, at, size) => reg({ id, type: "text", screen: true, text, x: P[0], y: P[1], size: size || 62, color: color || BLUE, align: "center", anim: "write", dur: 0.4, at: at || 0, sfx: "pop", z: 6 });
  const FY = 498, LY = [612, 724, 836];
  const formula = (id, text, at, size) => reg({ id, type: "text", screen: true, text, x: PX, y: FY, size: size || 74, color: GOLD, panel: true, align: "center", anim: "write", dur: 1.4, at: at || 0, sfx: "type", z: 7 });
  const line = (id, k, text, at, color, size) => reg({ id, type: "text", screen: true, text, x: PX, y: LY[k], size: size || 64, color: color || WHITE, align: "center", anim: "write", dur: Math.min(2.6, 0.05 * text.length + 0.6), at: at || 0, sfx: "type", z: 7 });
  const box = (id, at) => ({ do: "circumscribe", id, at: at || 0, dur: 1.2, sfx: "ding" });
  // hiệu ứng chữ (toạ độ thế giới; cảnh phòng mật mã có máy quay zoom 1.3 tâm (758, 606))
  const W2 = (X, Y) => [758 + (X - 960) / 1.3, 606 + (Y - 540) / 1.3];
  const bang = (text, color, at, X, Y) => { const p = W2(X || PX, Y || 300); return { type: "text", x: p[0], y: p[1], text, color, at: at || 0, dur: 1.5 }; };
  const timer = (t) => ({ set: { id: "tm", text: "⏱ " + t } });

  // ---------- hình các ổ khoá ----------
  const S1 = 46, A1 = [1010, 358], C1 = [1010 + 8 * S1, 358], B1 = [1010 + 5 * S1 * Math.cos(rd(60)), 358 - 5 * S1 * Math.sin(rd(60))];
  const S2 = 22, A2 = [1090, 362], B2 = [1090 + 19.3185 * S2, 362], C2 = [1090 + 10 * Math.SQRT2 * S2 * Math.cos(rd(30)), 362 - 10 * Math.SQRT2 * S2 * Math.sin(rd(30))];
  const mid = (P, Q, dx, dy) => [(P[0] + Q[0]) / 2 + (dx || 0), (P[1] + Q[1]) / 2 + (dy || 0)];
  const lock = (k, name) => ({ set: { id: "pn", title: `Ổ KHOÁ ${k} · ${name}` }, show: { id: "lk" + k, type: "text", screen: true, text: `Ổ KHOÁ ${k}`, x: PX, y: 470, size: 120, color: RED, align: "center", anim: "grow", dur: 0.5, sfx: "boom", z: 9 },
    anim: { do: "fadeout", id: "lk" + k, at: 1.4, dur: 0.4, sfx: false }, sfx: [{ name: "tension", vol: 0.5, len: 2 }], wait: 1.8, gap: 0 });
  const open = (extra) => Object.assign({ fx: [bang("MỞ KHOÁ!", GREEN, 0.2)], sfx: [{ name: "click" }, { name: "click", at: 0.15 }, { name: "tada", at: 0.3, vol: 0.8 }], act: { bin: { pose: "cheer", face: "happy" }, na: { pose: "cheer", face: "happy" } }, wait: 1.8 }, extra || {});

  window.FILM = {
    title: "Mật vụ Tam Giác",
    subtitle: "Toán 10 · Bài 6. Hệ thức lượng trong tam giác",
    file: "mat-vu-tam-giac",
    watermark: "Lớp Toán Thầy Chung",
    music: "tension",
    subSize: 70,
    bubbles: false,
    cast: { thay: CHIHUY, bin: SIN, na: COS, tu: TU, ke: KE },
    scenes: [
      // ===================== 1. NỬA ĐÊM: đột nhập thất bại =====================
      { bg: "rooftop", trans: "iris",
        cast: { thay: HIDE, bin: { x: -200, pose: "idle", face: "neutral" }, na: { x: -360, pose: "idle", face: "neutral" }, tu: { x: 2300, pose: "idle", face: "angry", flip: true }, ke: HIDE },
        items: [0, 1, 2, 3].map((i) => ({ id: "lz" + i, type: "seg", x: 0, y: 0, x1: 900 + i * 150, y1: 560, x2: 760 + i * 150, y2: 960, color: "#ff1744", width: 5, alpha: 0.85 })),
        beats: [
          { who: "ke", say: "Nửa đêm... thành phố Lượng Giác. Hai đặc vụ bí mật... đang đột nhập.", sub: "Nửa đêm… thành phố Lượng Giác. Hai đặc vụ đột nhập.",
            move: [{ who: "bin", to: 520, dur: 3.2, style: "walk" }, { who: "na", to: 340, dur: 3.2, style: "walk" }], sfx: [{ name: "mystery", vol: 0.7 }] },
          { who: "bin", say: "Đặc vụ Sin... đã vào vị trí.", pose: "point", face: "angry" },
          { who: "na", say: "Đặc vụ Cos... sẵn sàng. Cẩn thận tia la-de đấy!", sub: "Đặc vụ Cos sẵn sàng. Cẩn thận tia la-de!", pose: "pointup", face: "worried" },
          { who: "bin", say: "Yên tâm! Tớ là cao thủ né la-de!", pose: "cheer", face: "happy", move: { who: "bin", to: 860, dur: 1.3, style: "jump", height: 140 } },
          { act: { bin: { pose: "surprised", face: "surprised", snap: 0.1 } }, anim: [0, 1, 2, 3].map((i) => ({ do: "flash", id: "lz" + i, dur: 1.6, sfx: false })),
            fx: { type: "text", x: 900, y: 360, text: "BÍP BÍP BÍP!", color: RED, dur: 1.6 }, sfx: [{ name: "bell", vol: 0.9 }, { name: "wrong", at: 0.2 }, { name: "wrong", at: 0.7 }], shake: { amp: 12, dur: 0.5 }, wait: 1.8, gap: 0 },
          { who: "tu", say: "Ha ha ha! Các ngươi đến muộn rồi!", pose: "victory", face: "angry", move: { who: "tu", to: 1500, dur: 1.4, style: "jump", height: 260 }, sfx: [{ name: "whoosh" }, { name: "laugh", at: 1.4, vol: 0.8 }] },
          { who: "tu", say: "Ta là Tiến sĩ Tù! Ta đã khoá Kho Tam Giác Vàng bằng ba mật mã hệ thức lượng... và một quả bom hẹn giờ năm phút!", sub: "Ta khoá Kho Tam Giác Vàng bằng 3 mật mã… và bom 5 phút!", pose: "angry", face: "angry", sfx: [{ name: "tension", vol: 0.7, len: 3 }] },
          { who: "tu", say: "Không ai giải được đâu! Tạm biệt!", pose: "wave", face: "happy", fx: { type: "dust", on: "tu", part: "chest", dur: 1.2, at: 1.6 }, act: { tu: { x: -3000, delay: 1.8 } }, sfx: [{ name: "boom", at: 1.6, vol: 0.7 }] },
          { who: "bin", say: "Ơ... ông ta đi đâu rồi?", pose: "shrug", face: "surprised" },
          { who: "na", say: "Tại cậu dẫm vào la-de đấy! Cao thủ né la-de cơ đấy!", sub: "Tại cậu dẫm vào la-de! Cao thủ né la-de cơ đấy!", pose: "facepalm", face: "angry", sfx: [{ name: "laugh", at: 2.0, vol: 0.6 }] },
          { title: { text: "MẬT VỤ TAM GIÁC", sub: "Hệ thức lượng trong tam giác · Toán 10", dur: 3.4, bgColor: "rgba(8,8,12,.95)", color: GOLD, subColor: "#cfd8dc" }, sfx: [{ name: "boom", vol: 0.9 }, { name: "action", at: 0.4, vol: 0.7 }] }
        ] },

      // ===================== 2. TỔNG HÀNH DINH: giao nhiệm vụ =====================
      { bg: "lab", trans: "wipe",
        cast: { thay: { x: 560, pose: "idle", face: "neutral" }, bin: { x: 1250, pose: "idle", face: "neutral", flip: true }, na: { x: 1420, pose: "idle", face: "neutral", flip: true }, tu: HIDE, ke: HIDE },
        beats: [
          { who: "thay", say: "Đặc vụ Sin, đặc vụ Cos! Nhiệm vụ khẩn cấp: mở Kho Tam Giác Vàng trước khi bom nổ!", sub: "Nhiệm vụ: mở Kho Tam Giác Vàng trước khi bom nổ!", pose: "explain", face: "angry" },
          { who: "thay", say: "Ba ổ khoá, ba vũ khí: định lí côsin, định lí sin, và công thức diện tích tam giác.", sub: "3 ổ khoá – 3 vũ khí: định lí côsin, định lí sin, diện tích", pose: "pointup",
            show: [{ id: "mv", type: "panel", screen: true, x: 1300, y: 330, w: 1100, h: 420, title: "HỒ SƠ MẬT", titleColor: RED, size: 56, anim: "grow", dur: 0.5, sfx: "magic", z: 8 },
              ...["1. Định lí côsin", "2. Định lí sin", "3. Diện tích tam giác"].map((t, i) => ({ id: "mv" + i, type: "text", screen: true, text: t, x: 820, y: 290 + i * 100, size: 72, color: GOLD, align: "left", anim: "write", dur: 0.8, at: 0.8 + i * 1.6, sfx: "type", z: 9 }))] },
          { who: "bin", say: "Thưa chỉ huy... có xe hơi bay không ạ?", pose: "ask", face: "happy" },
          { who: "thay", say: "Có. Xe đạp.", sub: "Có. Xe… đạp.", pose: "shrug", face: "neutral", sfx: [{ name: "laugh", at: 1.0, vol: 0.7 }] },
          { who: "thay", say: "Bom đã bắt đầu đếm ngược. Đi ngay!", pose: "point", face: "angry", hide: ["mv", "mv0", "mv1", "mv2"],
            act: { bin: { pose: "fistbow", face: "angry" }, na: { pose: "fistbow", face: "angry" } }, sfx: [{ name: "tension", vol: 0.7, len: 2.5 }] },
          { move: [{ who: "bin", to: 2200, dur: 1.2, style: "run" }, { who: "na", to: 2300, dur: 1.2, style: "run" }], sfx: [{ name: "whoosh" }], wait: 1.3, gap: 0 }
        ] },

      // ===================== 3. PHÒNG MẬT MÃ: 3 ổ khoá =====================
      { bg: "manim", trans: "iris", cam: { x: 758, y: 606, zoom: 1.3 },
        cast: { thay: HIDE, bin: { x: 150, pose: "guard", face: "angry" }, na: { x: 330, pose: "guard", face: "angry" }, tu: HIDE, ke: HIDE },
        beats: [
          { show: [{ id: "pn", type: "panel", screen: true, x: PX, y: 450, w: 1200, h: 860, title: "KHO TAM GIÁC VÀNG", titleColor: RED, size: 54, anim: "fadein", dur: 0.5, sfx: "shimmer", z: 0 },
              { id: "tm", type: "text", screen: true, text: "⏱ 04:58", x: 340, y: 110, size: 86, color: RED, panel: true, panelBorder: RED, align: "center", sfx: "tick", z: 10 }],
            who: "ke", say: "Phòng mật mã. Đồng hồ bom... đang chạy.", sub: "Phòng mật mã. Đồng hồ bom đang chạy…", sfx: [{ name: "tick", at: 0.5 }, { name: "tick", at: 1.5 }, { name: "tick", at: 2.5 }] },

          // ---------- Ổ KHOÁ 1: định lí côsin ----------
          lock(1, "Định lí côsin"),
          { who: "tu", say: "Ổ khoá một: tam giác A B C có A B bằng năm, A C bằng tám, góc A bằng sáu mươi độ. Tính cạnh B C!", sub: "AB = 5, AC = 8, góc A = 60°. Tính BC!",
            show: [tri("t1", A1, B1, C1, 0.2), dot("p1A", A1, "A", "left", 0.2), dot("p1B", B1, "B", "left", 0.6), dot("p1C", C1, "C", "right", 1.0),
              angM("a1", A1, -60, 0, "60°", 1.6), lab("s1c", "5", mid(A1, B1, -36, 0), BLUE, 2.4), lab("s1b", "8", mid(A1, C1, 0, 50), BLUE, 3.0), lab("s1a", "?", mid(B1, C1, 34, -4), RED, 3.6)] },
          { who: "bin", say: "Dễ! Năm cộng tám bằng mười ba!", sub: "Dễ! 5 + 8 = 13!", pose: "cheer", face: "happy", show: line("w1", 0, "BC = 5 + 8 = 13 ???", 1.0, RED) },
          { fx: [bang("SAI!", RED, 0.1)], sfx: [{ name: "wrong" }, { name: "wrong", at: 0.4 }, { name: "tick", at: 0.8 }], ...timer("03:30"), act: { bin: { pose: "surprised", face: "surprised", snap: 0.1 } }, shake: { amp: 14, dur: 0.4 }, wait: 1.4, gap: 0 },
          { who: "na", say: "Cạnh tam giác đâu có cộng thẳng được! Biết hai cạnh và góc xen giữa: dùng định lí côsin!", sub: "Biết 2 cạnh và góc xen giữa ⇒ định lí côsin!", pose: "pointup", face: "angry", hide: "w1" },
          { who: "na", say: "a bình phương bằng b bình phương cộng c bình phương, trừ hai b c nhân côsin A.", sub: "a² = b² + c² − 2bc·cos A", pose: "explain",
            show: formula("f1", "a^2 = b^2 + c^2 − 2bc · cos A", 0.3), anim: box("f1", 4.2), wait: 5.6 },
          { who: "na", say: "Thay số: a bình phương bằng tám bình phương, cộng năm bình phương, trừ hai nhân tám nhân năm nhân côsin sáu mươi độ.", sub: "a² = 8² + 5² − 2·8·5·cos 60°", pose: "explain",
            show: line("c1", 0, "a^2 = 8^2 + 5^2 − 2 · 8 · 5 · cos 60°", 0.3) },
          { who: "bin", say: "Côsin sáu mươi độ bằng một phần hai... vậy bằng sáu mươi tư cộng hai mươi lăm trừ bốn mươi, bằng bốn mươi chín!", sub: "cos 60° = ½ ⇒ a² = 64 + 25 − 40 = 49", pose: "think", face: "thinking",
            show: line("c2", 1, "= 64 + 25 − 40 = 49", 0.6) },
          { who: "bin", say: "Suy ra a bằng bảy! Nhập mật mã: bảy!", sub: "⇒ a = 7. Mật mã: 7!", pose: "point", face: "happy", show: [line("c3", 2, "⇒ BC = a = 7", 0.3, GREEN, 72), lab("s1a2", "7", mid(B1, C1, 34, -4), GREEN, 0.3)], hide: "s1a", anim: box("c3", 1.4) },
          open({ ...timer("02:41") }),
          { hide: wipe(), wait: 0.5, gap: 0 },

          // ---------- Ổ KHOÁ 2: định lí sin ----------
          lock(2, "Định lí sin"),
          { who: "tu", say: "Ổ khoá hai: tam giác A B C có B C bằng mười, góc A ba mươi độ, góc B bốn mươi lăm độ. Tính A C và bán kính R của đường tròn ngoại tiếp!", sub: "BC = 10, A = 30°, B = 45°. Tính AC và R!",
            show: [tri("t2", A2, B2, C2, 0.2), dot("p2A", A2, "A", "left", 0.2), dot("p2B", B2, "B", "right", 0.6), dot("p2C", C2, "C", "right", 1.0),
              angM("a2", A2, -30, 0, "30°", 1.6), angM("b2", B2, -180, -135, "45°", 2.2), lab("s2a", "10", mid(B2, C2, 40, -10), BLUE, 2.8), lab("s2b", "?", mid(A2, C2, -24, -36), RED, 3.4)] },
          { who: "na", say: "Biết một cạnh và hai góc: dùng định lí sin!", sub: "Biết 1 cạnh và 2 góc ⇒ định lí sin!", pose: "pointup", face: "angry", ...timer("02:10"), sfx: [{ name: "tick" }] },
          { who: "na", say: "a trên sin A, bằng b trên sin B, bằng c trên sin C, và bằng hai R.", sub: "a/sin A = b/sin B = c/sin C = 2R", pose: "explain",
            show: formula("f2", "\\frac{a}{sin A} = \\frac{b}{sin B} = \\frac{c}{sin C} = 2R", 0.3, 70), anim: box("f2", 4.2), wait: 5.6 },
          { who: "bin", say: "Hai R bằng mười chia sin ba mươi độ, bằng mười chia không phẩy năm, bằng hai mươi. Vậy R bằng mười!", sub: "2R = 10 : sin 30° = 20 ⇒ R = 10", pose: "think", face: "thinking",
            show: line("d1", 0, "2R = \\frac{10}{sin 30°} = \\frac{10}{0,5} = 20 ⇒ R = 10", 0.3) },
          { who: "na", say: "Còn b bằng hai R nhân sin bốn mươi lăm độ, bằng mười căn hai, xấp xỉ mười bốn phẩy mười bốn!", sub: "b = 2R·sin 45° = 10√2 ≈ 14,14", pose: "point", face: "happy",
            show: [line("d2", 1, "b = 2R · sin 45° = 20 · \\frac{\\sqrt{2}}{2}", 0.3), line("d3", 2, "⇒ AC = 10\\sqrt{2} ≈ 14,14", 2.6, GREEN, 72), lab("s2b2", "10\\sqrt{2}", mid(A2, C2, -70, -40), GREEN, 2.6, 54)], hide: "s2b", anim: box("d3", 4.0) },
          { who: "bin", say: "Đường dây xanh hay đỏ? Theo định lí sin... cắt dây xanh!", sub: "Dây xanh hay đỏ? Cắt dây xanh!", pose: "punch", face: "angry", sfx: [{ name: "swish" }, { name: "slap", at: 0.4 }] },
          open({ ...timer("01:20") }),
          { hide: wipe(), wait: 0.5, gap: 0 },

          // ---------- Ổ KHOÁ 3: diện tích ----------
          lock(3, "Diện tích tam giác"),
          { who: "tu", say: "Ổ khoá cuối: tính diện tích tam giác ở ổ khoá một, với a bằng bảy, b bằng tám, c bằng năm! Còn một phút!", sub: "Tính diện tích tam giác a = 7, b = 8, c = 5!",
            show: [tri("t3", A1, B1, C1, 0.2, "#ffd54f"), dot("p3A", A1, "A", "left", 0.2), dot("p3B", B1, "B", "left", 0.5), dot("p3C", C1, "C", "right", 0.8),
              angM("a3", A1, -60, 0, "60°", 1.2), lab("s3c", "5", mid(A1, B1, -36, 0), BLUE, 1.6), lab("s3b", "8", mid(A1, C1, 0, 50), BLUE, 2.0), lab("s3a", "7", mid(B1, C1, 34, -4), BLUE, 2.4)],
            ...timer("00:59"), sfx: [{ name: "tension", vol: 0.6, len: 3 }] },
          { who: "na", say: "Diện tích bằng một phần hai b c nhân sin A!", sub: "S = ½·bc·sin A", pose: "explain", face: "angry",
            show: formula("f3", "S = \\frac{1}{2}bc · sin A", 0.3, 78), anim: box("f3", 3.2), wait: 5.2 },
          { who: "bin", say: "Bằng một phần hai nhân tám nhân năm nhân sin sáu mươi độ... bằng mười căn ba!", sub: "S = ½·8·5·sin 60° = 10√3", pose: "think", face: "thinking",
            show: line("e1", 0, "S = \\frac{1}{2} · 8 · 5 · sin 60° = 10\\sqrt{3}", 0.3), ...timer("00:31"), sfx: [{ name: "tick" }] },
          { who: "na", say: "Kiểm tra bằng công thức Hê-rông cho chắc: nửa chu vi p bằng mười.", sub: "Kiểm tra bằng công thức Heron: p = 10", pose: "pointup",
            show: line("e2", 1, "p = \\frac{7 + 8 + 5}{2} = 10", 0.3) },
          { who: "na", say: "S bằng căn của p, nhân p trừ a, nhân p trừ b, nhân p trừ c... bằng căn ba trăm, bằng mười căn ba. Trùng khớp!", sub: "S = √(10·3·2·5) = √300 = 10√3 ✓", pose: "cheer", face: "happy",
            show: line("e3", 2, "S = \\sqrt{10 · 3 · 2 · 5} = \\sqrt{300} = 10\\sqrt{3}", 0.3, GREEN, 66), anim: box("e3", 3.4), ...timer("00:09") },
          { who: "bin", say: "Mật mã: mười căn ba, xấp xỉ mười bảy phẩy ba hai!", sub: "Mật mã: 10√3 ≈ 17,32!", pose: "point", face: "angry", ...timer("00:03"),
            sfx: [{ name: "tick", at: 0.5 }, { name: "tick", at: 1.5 }, { name: "tick", at: 2.5 }], shake: { amp: 6, dur: 2.5 } },
          open({ ...timer("00:01"), fx: [bang("MỞ KHOÁ!", GREEN, 0.2), { type: "confetti", x: W2(PX, 300)[0], y: W2(PX, 300)[1], at: 0.4, dur: 2.0 }], sfx: [{ name: "click" }, { name: "tada", at: 0.3 }, { name: "victory", at: 0.8, vol: 0.8 }], wait: 2.6 }),
          { who: "bin", say: "Phù... còn đúng một giây!", sub: "Phù… còn đúng 1 giây!", pose: "tired", face: "sad", act: { na: { pose: "tired" } }, sfx: [{ name: "laugh", at: 1.4, vol: 0.5 }] },
          { hide: [...wipe(), "pn", "tm"], wait: 0.5, gap: 0 }
        ] },

      // ===================== 4. BẮT GỌN TIẾN SĨ TÙ =====================
      { bg: "rooftop", trans: "iris",
        cast: { thay: { x: 2300, pose: "idle", face: "angry", flip: true }, bin: { x: 520, pose: "guard", face: "angry" }, na: { x: 360, pose: "guard", face: "angry" }, tu: { x: 1150, pose: "surprised", face: "surprised", flip: true }, ke: HIDE },
        beats: [
          { who: "tu", say: "Không thể nào! Ba mật mã của ta... bị phá hết rồi sao?", sub: "Không thể nào! Ba mật mã bị phá hết rồi sao?", pose: "surprised", face: "surprised" },
          { who: "thay", say: "Đứng im, Tiến sĩ Tù! Ngươi đã bị bao vây!", pose: "point", face: "angry", move: { who: "thay", to: 1500, dur: 1.4, style: "run" }, sfx: [{ name: "bell", vol: 0.6 }] },
          { who: "tu", say: "Ta không ngờ... côsin sáu mươi độ... lại bằng một phần hai! Hu hu!", sub: "Ta không ngờ… cos 60° lại bằng ½! Hu hu!", pose: "kneel", face: "sad", sfx: [{ name: "laugh", at: 2.6, vol: 0.7 }] },
          { who: "na", say: "Muốn phá mật mã của chúng tôi... thì về học lại hệ thức lượng đi!", sub: "Về học lại hệ thức lượng đi!", pose: "fistbow", face: "happy", act: { bin: { pose: "victory", face: "happy" } } },
          { who: "bin", say: "Đặc vụ Sin... hoàn thành nhiệm vụ!", pose: "victory", face: "happy", fx: { type: "confetti", x: 700, y: 500, dur: 2.0 }, sfx: [{ name: "victory", vol: 0.7 }] }
        ] },

      // ===================== 5. HỒ SƠ MẬT: tổng kết =====================
      { bg: "manim", trans: "iris",
        cast: { thay: HIDE, bin: HIDE, na: HIDE, tu: HIDE, ke: HIDE },
        beats: [
          { who: "ke", say: "Hồ sơ mật của đặc vụ: năm công thức hệ thức lượng trong tam giác.", sub: "Hồ sơ mật: 5 công thức hệ thức lượng",
            show: [{ id: "sp", type: "panel", screen: true, x: 960, y: 500, w: 1860, h: 940, title: "HỒ SƠ MẬT · HỆ THỨC LƯỢNG TRONG TAM GIÁC", titleColor: GOLD, size: 58, anim: "fadein", dur: 0.5, sfx: "shimmer", z: 0 },
              ...[["Định lí côsin:", "a^2 = b^2 + c^2 − 2bc · cos A"], ["Định lí sin:", "\\frac{a}{sin A} = \\frac{b}{sin B} = \\frac{c}{sin C} = 2R"], ["Diện tích:", "S = \\frac{1}{2}bc · sin A = \\frac{1}{2}ca · sin B = \\frac{1}{2}ab · sin C"],
                ["Heron:", "S = \\sqrt{p(p − a)(p − b)(p − c)}"], ["Diện tích:", "S = \\frac{abc}{4R} = pr"]].flatMap(([k, f], i) => [
                { id: "sk" + i, type: "text", screen: true, text: k, x: 90, y: 200 + i * 162, size: 64, color: GOLD, align: "left", anim: "write", dur: 0.5, at: 0.8 + i * 1.2, sfx: "type", z: 2 },
                { id: "sf" + i, type: "text", screen: true, text: f, x: 520, y: 200 + i * 162, size: 70, color: WHITE, align: "left", anim: "write", dur: 0.9, at: 1.1 + i * 1.2, sfx: false, z: 2 }])] },
          { who: "ke", say: "Biết hai cạnh và góc xen giữa: dùng định lí côsin. Biết một cạnh và hai góc: dùng định lí sin. Diện tích: một phần hai tích hai cạnh nhân sin góc xen giữa, hoặc công thức Hê-rông.", sub: "2 cạnh + góc xen giữa → côsin · 1 cạnh + 2 góc → sin",
            anim: [{ do: "indicate", id: "sf0", at: 0.3, dur: 1.0 }, { do: "indicate", id: "sf1", at: 4.0, dur: 1.0 }, { do: "indicate", id: "sf2", at: 7.5, dur: 1.0 }, { do: "indicate", id: "sf3", at: 11.0, dur: 1.0 }] },
          { who: "ke", say: "p là nửa chu vi, R là bán kính đường tròn ngoại tiếp, r là bán kính đường tròn nội tiếp. Chép hồ sơ mật này vào vở nhé!", sub: "p: nửa chu vi · R, r: bán kính ngoại tiếp, nội tiếp", wait: 6 },
          { anim: ["sp", ...[0, 1, 2, 3, 4].flatMap((i) => ["sk" + i, "sf" + i])].map((id) => ({ do: "fadeout", id, dur: 0.4, sfx: false })), wait: 0.5, gap: 0 },
          { title: { text: "Lớp Toán Thầy Chung", sub: "Âm thanh: TiengDong.com · Giọng: VieNeu-TTS", dur: 5.5, bgColor: "rgba(8,8,12,.95)", color: GOLD, subColor: "#cfd8dc" },
            who: "thay", say: "Nhiệm vụ hoàn thành! Chúc các đặc vụ học tốt!", sfx: [{ name: "bell", vol: 0.9 }, { name: "tada", at: 1.0, vol: 0.6 }], wait: 5.5 }
        ] }
    ]
  };
})();
