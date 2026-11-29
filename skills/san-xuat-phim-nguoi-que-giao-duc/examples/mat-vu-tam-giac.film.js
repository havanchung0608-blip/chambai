// PHIM ĐIỆP VIÊN – HÀI (16:9): "MẬT VỤ TAM GIÁC" — Toán 10 KNTT, Chương III, Bài 6. Hệ thức lượng trong tam giác
// Theo kịch bản đã duyệt (kich-ban-mat-vu-tam-giac.docx). 8 vai: Chỉ huy Chung, Đặc vụ Sin, Đặc vụ Cos, Kĩ sư Tang,
// Tiến sĩ Tù, tay sai Nhọn, két sắt biết nói Két Bi, người dẫn chuyện. Giọng: Microsoft Edge (miễn phí) – tts_edge_cast.py.
//  Ổ 1: định lí côsin  a^2 = b^2 + c^2 − 2bc cos A  (b = 8, c = 5, A = 60° ⇒ a = 7)
//  Ổ 2: định lí sin    a/sin A = b/sin B = c/sin C = 2R  (a = 10, A = 30°, B = 45° ⇒ R = 10, b = 10√2)
//  Ổ 3: S = ½bc sin A = 10√3, kiểm tra bằng Heron (p = 10, S = √300 = 10√3)
(function () {
  const GOLD = "#ffd54f", RED = "#ff5252", GREEN = "#7ee787", BLUE = "#7cc4ff", WHITE = "#f3f1e8";
  const CAST = {
    thay: { name: "Chỉ huy Chung", voice: "nam", hair: "short", glasses: true, shirt: "#455a64", tie: "#c62828" },
    bin: { name: "Sin", voice: "tre", hair: "spiky", shirt: "#212121", tie: "#e53935", shades: true, scale: 0.9 },
    na: { name: "Cos", voice: "tre", hair: "ponytail", shirt: "#263238", tie: "#1e88e5", shades: true, scale: 0.86 },
    tang: { name: "Kĩ sư Tang", voice: "nam", hair: "spiky", hairColor: "#9e9e9e", glasses: true, shirt: "#fafafa", scale: 0.95 },
    tu: { name: "Tiến sĩ Tù", voice: "nam", hair: "none", beard: true, hairColor: "#9e9e9e", shirt: "#4a148c", cape: "#1a1a1a", scale: 1.05 },
    nhon: { name: "Nhọn", voice: "nam", hair: "short", hat: "cap", hatColor: "#212121", shirt: "#6d4c41", scale: 0.9 },
    ket: { name: "Két Bi", voice: "nu", role: "robot", shirt: "#ffb300", scale: 1.0 },
    ke: { name: "", voice: "nam", hidden: true }
  };
  const HIDE = { x: -3000, hidden: true };
  const only = (o) => Object.fromEntries(Object.keys(CAST).map((k) => [k, o[k] || HIDE]));
  const rd = (d) => (d * Math.PI) / 180;

  // ---------- bảng Manim gắn màn hình (bên phải) ----------
  const PX = 1300;
  let IDS = []; const reg = (it) => { IDS.push(it.id); return it; }; const wipe = () => { const h = IDS.slice(); IDS = []; return h; };
  const dot = (id, P, label, side, at) => reg({ id, type: "dot", screen: true, x: P[0], y: P[1], r: 11, color: WHITE, label, labelSide: side || "right", size: 62, at: at || 0, sfx: "pop", z: 6 });
  const seg = (id, A, B, o) => reg(Object.assign({ id, type: "seg", screen: true, x: 0, y: 0, x1: A[0], y1: A[1], x2: B[0], y2: B[1], color: WHITE, width: 6, anim: "create", dur: 0.8, sfx: "pencil", z: 4 }, o || {}));
  const angM = (id, P, a0, a1, label, at) => reg({ id, type: "arc", screen: true, x: P[0], y: P[1], r: 52, a0, a1, color: GOLD, width: 6, label, labelOff: 50, size: 56, glow: false, at: at || 0, sfx: "tick", z: 5 });
  const lab = (id, text, P, color, at, size) => reg({ id, type: "text", screen: true, text, x: P[0], y: P[1], size: size || 64, color: color || BLUE, align: "center", anim: "write", dur: 0.4, at: at || 0, sfx: "pop", z: 6 });
  const FY = 498, LY = [612, 724, 836];
  const formula = (id, text, at, size) => reg({ id, type: "text", screen: true, text, x: PX, y: FY, size: size || 76, color: GOLD, panel: true, align: "center", anim: "write", dur: 1.4, at: at || 0, sfx: "type", z: 7 });
  const line = (id, k, text, at, color, size) => reg({ id, type: "text", screen: true, text, x: PX, y: LY[k], size: size || 64, color: color || WHITE, align: "center", anim: "write", dur: Math.min(2.6, 0.05 * text.length + 0.6), at: at || 0, sfx: "type", z: 7 });
  const box = (id, at) => ({ do: "circumscribe", id, at: at || 0, dur: 1.2, sfx: "ding" });
  // thước + bút chì vẽ cạnh tam giác (toạ độ màn hình)
  const ang = (A, B) => (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI;
  const rulerIn = (A, B) => ({ show: { id: "ru", type: "ruler", screen: true, w: 520, unit: 46, x: 1950, y: 1100, rot: ang(A, B) - 540, scale: 0.3, pop: false, sfx: false, z: 8 },
    anim: { do: "move", id: "ru", x: A[0], y: A[1], rot: ang(A, B), scale: 1, dur: 0.7, sfx: false }, sfx: [{ name: "whoosh" }, { name: "slide", at: 0.3, dur: 0.4 }, { name: "click", at: 0.7 }], wait: 0.15, gap: 0 });
  const rulerMove = (A, B) => ({ anim: { do: "move", id: "ru", x: A[0], y: A[1], rot: ang(A, B), dur: 0.5, sfx: false }, sfx: [{ name: "slide", dur: 0.5 }, { name: "click", at: 0.5 }], wait: 0.1, gap: 0 });
  const rulerDraw = (id, A, B, D, extraShow) => ({ show: [{ id: "pc", type: "pencil", screen: true, x: A[0], y: A[1], z: 9, pop: false, sfx: false }, seg(id, A, B, { dur: D }), ...(extraShow || [])],
    anim: { do: "move", id: "pc", x: B[0], y: B[1], dur: D, sfx: false }, gap: 0 });
  const rulerOut = (extra) => Object.assign({ anim: [{ do: "move", id: "ru", x: 2300, y: -300, rot: 300, scale: 0.4, dur: 0.6, sfx: false }, { do: "fadeout", id: "pc", dur: 0.3, sfx: false }], sfx: [{ name: "whoosh" }], wait: 0.1, gap: 0 }, extra || {});
  // hiệu ứng chữ trong phòng mật mã (máy quay zoom 1.3, tâm (758, 606)) — đổi toạ độ màn hình → thế giới
  const W2 = (X, Y) => [758 + (X - 960) / 1.3, 606 + (Y - 540) / 1.3];
  const bang = (text, color, at, X, Y) => { const p = W2(X || PX, Y || 300); return { type: "text", x: p[0], y: p[1], text, color, at: at || 0, dur: 1.5 }; };
  const timer = (t) => ({ set: { id: "tm", text: "⏱ " + t } });
  const lock = (k, name) => ({ set: { id: "pn", title: `Ổ KHOÁ ${k} · ${name}` }, show: { id: "lk" + k, type: "text", screen: true, text: `Ổ KHOÁ ${k}`, x: PX, y: 470, size: 130, color: RED, align: "center", anim: "grow", dur: 0.5, sfx: "boom", z: 9 },
    anim: { do: "fadeout", id: "lk" + k, at: 1.4, dur: 0.4, sfx: false }, sfx: [{ name: "tension", vol: 0.5, len: 2 }], wait: 1.8, gap: 0 });

  // ---------- hình các ổ khoá ----------
  const S1 = 46, A1 = [1010, 358], C1 = [1010 + 8 * S1, 358], B1 = [1010 + 5 * S1 * Math.cos(rd(60)), 358 - 5 * S1 * Math.sin(rd(60))];
  const S2 = 22, A2 = [1090, 362], B2 = [1090 + 19.3185 * S2, 362], C2 = [1090 + 10 * Math.SQRT2 * S2 * Math.cos(rd(30)), 362 - 10 * Math.SQRT2 * S2 * Math.sin(rd(30))];
  const mid = (P, Q, dx, dy) => [(P[0] + Q[0]) / 2 + (dx || 0), (P[1] + Q[1]) / 2 + (dy || 0)];

  window.FILM = {
    title: "Mật vụ Tam Giác",
    subtitle: "Toán 10 · Bài 6. Hệ thức lượng trong tam giác",
    file: "mat-vu-tam-giac",
    watermark: "Lớp Toán Thầy Chung",
    music: "tension",
    subSize: 70,
    bubbles: false,
    cast: CAST,
    scenes: [
      // ===================== CẢNH 1. NỬA ĐÊM TRÊN SÂN THƯỢNG =====================
      { bg: "rooftop", trans: "iris",
        cast: only({ bin: { x: -200, pose: "idle", face: "neutral" }, na: { x: -380, pose: "idle", face: "neutral" }, nhon: { x: 2250, pose: "idle", face: "worried", flip: true }, tu: { x: 2400, pose: "idle", face: "angry", flip: true } }),
        items: [0, 1, 2, 3].map((i) => ({ id: "lz" + i, type: "seg", x: 0, y: 0, x1: 900 + i * 150, y1: 560, x2: 760 + i * 150, y2: 960, color: "#ff1744", width: 5, alpha: 0.85 })),
        beats: [
          { who: "ke", say: "Nửa đêm. Thành phố Lượng Giác. Hai đặc vụ bí mật nhất... và ồn ào nhất... đang đột nhập.", sub: "Nửa đêm. Hai đặc vụ bí mật nhất… và ồn ào nhất… đột nhập.",
            move: [{ who: "bin", to: 520, dur: 3.2, style: "walk" }, { who: "na", to: 340, dur: 3.2, style: "walk" }], sfx: [{ name: "mystery", vol: 0.7 }] },
          { who: "bin", say: "ĐẶC VỤ SIN ĐÃ VÀO VỊ TRÍ!", pose: "point", face: "angry", fx: { type: "text", on: "bin", part: "head", dy: -60, text: "SUỴT?!", color: "#90caf9", dur: 1.2 }, sfx: [{ name: "boing", at: 0.3, vol: 0.5 }] },
          { who: "na", say: "Thì thầm mà to hơn loa phường! Cẩn thận la-de!", pose: "facepalm", face: "angry" },
          { who: "bin", say: "Yên tâm, tớ là cao thủ né la-de!", pose: "cheer", face: "happy", move: { who: "bin", to: 860, dur: 1.3, style: "jump", height: 140, spin: 360 } },
          { act: { bin: { pose: "surprised", face: "surprised", snap: 0.1 } }, anim: [0, 1, 2, 3].map((i) => ({ do: "flash", id: "lz" + i, dur: 1.6, sfx: false })),
            fx: { type: "text", x: 900, y: 360, text: "BÍP BÍP BÍP!", color: RED, dur: 1.6 }, sfx: [{ name: "bell", vol: 0.9 }, { name: "wrong", at: 0.2 }, { name: "wrong", at: 0.7 }], shake: { amp: 12, dur: 0.5 }, wait: 1.8, gap: 0 },
          { who: "nhon", say: "Ai... ai đó? Nếu là ma thì... cho em xin số điện thoại!", sub: "Ai… ai đó? Nếu là ma thì… cho em xin số điện thoại!", pose: "surprised", face: "worried",
            move: { who: "nhon", to: 1420, dur: 1.6, style: "walk" }, sfx: [{ name: "laugh", at: 3.4, vol: 0.6 }] },
          { who: "tu", say: "Ha ha ha! Ta là Tiến sĩ Tù, kẻ ghét góc vuông nhất thế giới!", sub: "Ha ha ha! Ta là Tiến sĩ Tù, kẻ ghét góc vuông nhất thế giới!", pose: "victory", face: "angry",
            move: { who: "tu", to: 1650, dur: 1.4, style: "jump", height: 260 }, sfx: [{ name: "whoosh" }, { name: "laugh", at: 1.4, vol: 0.8 }] },
          { who: "tu", say: "Ta đã nhốt Tam Giác Vàng vào két sắt ba lớp khoá... và gắn bom hẹn giờ năm phút!", sub: "Tam Giác Vàng trong két 3 lớp khoá… và bom hẹn giờ 5 phút!", pose: "angry", face: "angry", sfx: [{ name: "tension", vol: 0.7, len: 3 }] },
          { who: "nhon", say: "Đại ca ơi, két ở tầng hầm số ba, mật mã là...", sub: "Đại ca ơi, két ở tầng hầm số 3, mật mã là…", pose: "pointup", face: "happy", flip: false },
          { who: "tu", say: "IM! Rút lui!", pose: "punch", face: "angry", act: { nhon: { pose: "hit", face: "surprised", delay: 0.2, snap: 0.08 } }, fx: [{ type: "hit", on: "nhon", part: "head", at: 0.2, text: "BỐP!" }], sfx: [{ name: "slap", at: 0.2 }] },
          { fx: [{ type: "dust", on: "tu", part: "chest", dur: 1.2 }], act: { tu: { x: -3000, delay: 0.4 } }, move: { who: "nhon", to: 2000, dur: 0.9, style: "run" },
            sfx: [{ name: "boom", vol: 0.7 }, { name: "punch", at: 1.0 }, { name: "laugh", at: 1.2, vol: 0.7 }], wait: 1.6, gap: 0 },
          { who: "na", say: "Tầng hầm số ba. Cảm ơn nhé, anh tay sai!", sub: "Tầng hầm số 3. Cảm ơn nhé, anh tay sai!", pose: "wave", face: "happy" },
          { who: "bin", say: "Ơ... vậy mình thắng chưa?", pose: "shrug", face: "surprised" },
          { who: "na", say: "Chưa! Tại cậu dẫm vào la-de đấy, cao thủ!", sub: "Chưa! Tại cậu dẫm vào la-de đấy, “cao thủ”!", pose: "facepalm", face: "angry", sfx: [{ name: "laugh", at: 2.0, vol: 0.6 }] },
          { title: { text: "MẬT VỤ TAM GIÁC", sub: "Hệ thức lượng trong tam giác · Toán 10", dur: 3.4, bgColor: "rgba(8,8,12,.95)", color: GOLD, subColor: "#cfd8dc" }, sfx: [{ name: "boom", vol: 0.9 }, { name: "action", at: 0.4, vol: 0.7 }] }
        ] },

      // ===================== CẢNH 2. TỔNG HÀNH DINH =====================
      { bg: "lab", trans: "wipe",
        cast: only({ thay: { x: 560, pose: "idle", face: "neutral" }, bin: { x: 1230, pose: "idle", face: "neutral", flip: true }, na: { x: 1400, pose: "idle", face: "neutral", flip: true }, tang: { x: -200, pose: "idle", face: "happy" } }),
        beats: [
          { who: "thay", say: "Nhiệm vụ: mở két Tam Giác Vàng trước khi bom nổ. Ba ổ khoá: định lí côsin, định lí sin, diện tích tam giác.", sub: "Nhiệm vụ: mở két trước khi bom nổ. 3 ổ khoá: côsin, sin, diện tích", pose: "explain", face: "angry" },
          { who: "bin", say: "Thưa chỉ huy, có xe hơi bay không ạ?", pose: "ask", face: "happy" },
          { who: "thay", say: "Có. Xe... đạp.", sub: "Có. Xe… đạp.", pose: "shrug", face: "neutral", sfx: [{ name: "laugh", at: 1.0, vol: 0.7 }] },
          { who: "tang", say: "Khoan! Đồ nghề mới của tôi đây! Đồng hồ đo góc: đo góc nào chuẩn góc đó! Thước la-de: đo cạnh xa mười cây số!", sub: "Khoan! Đồng hồ đo góc, thước la-de… đồ nghề mới đây!", pose: "cheer", face: "happy",
            move: { who: "tang", to: 880, dur: 1.2, style: "run" },
            show: [{ id: "gd", type: "panel", screen: true, x: 960, y: 250, w: 1300, h: 330, title: "ĐỒ NGHỀ CỦA KĨ SƯ TANG", titleColor: GOLD, size: 54, anim: "grow", dur: 0.5, at: 1.2, sfx: "magic", z: 8 },
              { id: "gd1", type: "text", screen: true, text: "• Đồng hồ đo góc", x: 380, y: 250, size: 70, color: WHITE, align: "left", anim: "write", dur: 0.8, at: 2.4, sfx: "type", z: 9 },
              { id: "gd2", type: "text", screen: true, text: "• Thước la-de", x: 380, y: 340, size: 70, color: WHITE, align: "left", anim: "write", dur: 0.8, at: 5.0, sfx: "type", z: 9 }] },
          { who: "bin", say: "Còn cây bút này để làm gì ạ?", pose: "hold", face: "happy", hold: "marker", hide: ["gd", "gd1", "gd2"] },
          { who: "tang", say: "Đừng bấm nút đỏ...", sub: "Đừng bấm nút đỏ…", pose: "surprised", face: "worried" },
          { act: { bin: { pose: "point", snap: 0.1 }, thay: { pose: "surprised", face: "surprised", delay: 0.3 } }, tween: { id: "thay", skin: "#3b3b3b", dur: 0.35 },
            fx: [{ type: "hit", on: "thay", part: "head", at: 0.3, text: "PHỤT!", color: "#263238" }], sfx: [{ name: "click" }, { name: "slap", at: 0.3 }, { name: "laugh", at: 0.9, vol: 0.8 }], shake: { at: 0.3, amp: 8, dur: 0.2 }, wait: 1.6, gap: 0 },
          { who: "thay", say: "... Ghi nhớ bí kíp chọn vũ khí. Biết hai cạnh và góc xen giữa: dùng định lí côsin. Biết một cạnh và hai góc: dùng định lí sin. Đi ngay!", sub: "Bí kíp chọn vũ khí!", pose: "pointup", face: "neutral",
            act: { bin: { pose: "idle", hold: null }, tang: { pose: "facepalm" } },
            show: [{ id: "bk", type: "panel", screen: true, x: 960, y: 330, w: 1640, h: 420, title: "★ BÍ KÍP CHỌN VŨ KHÍ", titleColor: GOLD, border: GOLD, size: 60, anim: "grow", dur: 0.5, at: 1.5, sfx: "magic", z: 8 },
              { id: "bk1", type: "text", screen: true, text: "2 cạnh + góc xen giữa  ⇒  định lí côsin", x: 960, y: 330, size: 78, color: WHITE, align: "center", anim: "write", dur: 1.0, at: 2.6, sfx: "type", z: 9 },
              { id: "bk2", type: "text", screen: true, text: "1 cạnh + 2 góc  ⇒  định lí sin", x: 960, y: 450, size: 78, color: GOLD, align: "center", anim: "write", dur: 1.0, at: 6.0, sfx: "type", z: 9 }],
            anim: [{ do: "circumscribe", id: "bk1", at: 4.0, dur: 1.0, sfx: "ding" }, { do: "circumscribe", id: "bk2", at: 7.4, dur: 1.0, sfx: "ding" }], wait: 10 },
          { hide: ["bk", "bk1", "bk2"], act: { bin: { pose: "fistbow", face: "angry" }, na: { pose: "fistbow", face: "angry" } }, move: [{ who: "bin", to: 2200, dur: 1.3, style: "run" }, { who: "na", to: 2300, dur: 1.3, style: "run" }],
            sfx: [{ name: "whoosh" }, { name: "tension", vol: 0.6, len: 1.5 }], wait: 1.5, gap: 0 }
        ] },

      // ===================== CẢNH 3. TẦNG HẦM SỐ 3: KÉT SẮT BIẾT NÓI =====================
      { bg: "manim", trans: "iris", cam: { x: 758, y: 606, zoom: 1.3 },
        cast: only({ bin: { x: 150, pose: "guard", face: "angry" }, na: { x: 300, pose: "guard", face: "angry" }, ket: { x: 470, pose: "idle", face: "happy", flip: true }, nhon: { x: -300, pose: "idle", face: "worried" } }),
        beats: [
          { show: [{ id: "pn", type: "panel", screen: true, x: PX, y: 450, w: 1200, h: 860, title: "KÉT TAM GIÁC VÀNG", titleColor: RED, size: 54, anim: "fadein", dur: 0.5, sfx: "shimmer", z: 0 },
              { id: "tm", type: "text", screen: true, text: "⏱ 05:00", x: 330, y: 110, size: 86, color: RED, panel: true, panelBorder: RED, align: "center", sfx: "tick", z: 10 }],
            who: "ket", say: "Xin chào quý khách! Két Bi xin phục vụ. Quý khách có năm phút trước khi... bùm. Chúc một ngày tốt lành!", sub: "Xin chào quý khách! Quý khách có 5 phút trước khi… bùm!", pose: "wave", face: "happy",
            sfx: [{ name: "ding", vol: 0.6 }, { name: "tick", at: 2.0 }, { name: "tick", at: 3.0 }] },

          // ---------- Ổ KHOÁ 1: định lí côsin ----------
          lock(1, "Định lí côsin"),
          { who: "ket", say: "Tam giác A B C có A B bằng năm, A C bằng tám, góc A bằng sáu mươi độ. Tính cạnh B C.", sub: "AB = 5, AC = 8, \\hat{A} = 60°. Tính BC.", pose: "explain", ...rulerIn(A1, C1), wait: 0.2 },
          rulerDraw("e1ac", A1, C1, 0.8, [dot("p1A", A1, "A", "left", 0.05), dot("p1C", C1, "C", "right", 0.8), lab("s1b", "8", mid(A1, C1, 0, 50), BLUE, 0.8)]),
          rulerMove(A1, B1),
          rulerDraw("e1ab", A1, B1, 0.6, [dot("p1B", B1, "B", "left", 0.6), lab("s1c", "5", mid(A1, B1, -36, 0), BLUE, 0.6)]),
          rulerMove(B1, C1),
          rulerDraw("e1bc", B1, C1, 0.6, [lab("s1a", "?", mid(B1, C1, 34, -4), RED, 0.6)]),
          rulerOut({ show: angM("a1", A1, -60, 0, "60°", 0.3), wait: 0.8 }),
          { who: "bin", say: "Dễ! Năm cộng tám bằng mười ba!", sub: "Dễ! 5 + 8 = 13!", pose: "cheer", face: "happy", show: line("w1", 0, "BC = 5 + 8 = 13 ???", 1.0, RED) },
          { who: "ket", say: "Sai. Quý khách còn hai lần thử... và bốn phút ba mươi giây để sống. Cảm ơn quý khách!", sub: "Sai. Quý khách còn 2 lần thử… và 4 phút 30 giây để sống!", pose: "idle", face: "happy",
            fx: [bang("SAI!", RED, 0.1)], ...timer("04:30"), act: { bin: { pose: "surprised", face: "surprised", snap: 0.1 } }, sfx: [{ name: "wrong" }, { name: "laugh", at: 4.6, vol: 0.6 }], shake: { amp: 12, dur: 0.4 } },
          { who: "na", say: "Cạnh tam giác đâu có cộng thẳng! Biết hai cạnh và góc xen giữa thì dùng định lí côsin:", sub: "2 cạnh + góc xen giữa ⇒ định lí côsin!", pose: "pointup", face: "angry", hide: "w1" },
          { who: "na", say: "a bình phương bằng b bình phương cộng c bình phương, trừ hai b c nhân côsin A.", sub: "a^2 = b^2 + c^2 − 2bc\\cos A", pose: "explain",
            show: formula("f1", "a^2 = b^2 + c^2 − 2bc\\cos A", 0.3), anim: box("f1", 4.0), wait: 5.8 },
          { who: "na", say: "Thay số: a bình phương bằng tám bình phương cộng năm bình phương, trừ hai nhân tám nhân năm nhân côsin sáu mươi độ.", sub: "a^2 = 8^2 + 5^2 − 2 · 8 · 5 · \\cos 60°", pose: "explain",
            show: line("c1", 0, "a^2 = 8^2 + 5^2 − 2 · 8 · 5 · \\cos 60°", 0.3) },
          { who: "na", say: "Bằng sáu mươi tư cộng hai mươi lăm trừ bốn mươi, bằng bốn mươi chín. Vậy a bằng bảy!", sub: "= 64 + 25 − 40 = 49 ⇒ a = 7", pose: "point", face: "happy",
            show: [line("c2", 1, "= 64 + 25 − 40 = 49", 0.3), line("c3", 2, "⇒ BC = a = 7", 2.6, GREEN, 72), lab("s1a2", "7", mid(B1, C1, 34, -4), GREEN, 2.6)], hide: "s1a", anim: box("c3", 3.8) },
          { who: "ket", say: "Chính xác! Ổ khoá một đã mở. Quý khách có muốn đánh giá năm sao không ạ?", sub: "Chính xác! Ổ khoá 1 đã mở. Đánh giá 5 sao không ạ?", pose: "cheer", face: "happy",
            fx: [bang("MỞ KHOÁ!", GREEN, 0.2)], ...timer("03:40"), act: { bin: { pose: "cheer", face: "happy" }, na: { pose: "cheer", face: "happy" } }, sfx: [{ name: "click" }, { name: "tada", at: 0.3, vol: 0.8 }] },
          { hide: wipe(), wait: 0.5, gap: 0 },

          // ---------- Ổ KHOÁ 2: định lí sin ----------
          lock(2, "Định lí sin"),
          { who: "ket", say: "Tam giác A B C có B C bằng mười, góc A ba mươi độ, góc B bốn mươi lăm độ. Tính A C và bán kính R của đường tròn ngoại tiếp.", sub: "BC = 10, \\hat{A} = 30°, \\hat{B} = 45°. Tính AC và R.", pose: "explain", ...rulerIn(A2, B2), wait: 0.2 },
          rulerDraw("e2ab", A2, B2, 0.8, [dot("p2A", A2, "A", "left", 0.05), dot("p2B", B2, "B", "right", 0.8)]),
          rulerMove(B2, C2),
          rulerDraw("e2bc", B2, C2, 0.5, [dot("p2C", C2, "C", "right", 0.5), lab("s2a", "10", mid(B2, C2, 40, -10), BLUE, 0.5)]),
          rulerMove(C2, A2),
          rulerDraw("e2ca", C2, A2, 0.6, [lab("s2b", "?", mid(A2, C2, -24, -36), RED, 0.6)]),
          rulerOut({ show: [angM("a2", A2, -30, 0, "30°", 0.2), angM("b2", B2, -180, -135, "45°", 0.6)], wait: 0.8 }),
          { who: "nhon", say: "Đại ca dặn phá đám... Ê! Sin ba mươi độ là... nửa cái bánh mì!", sub: "Đại ca dặn phá đám… Ê! Sin 30° là… nửa cái bánh mì!", pose: "pointup", face: "happy",
            move: { who: "nhon", to: 30, dur: 1.2, style: "walk" }, act: { bin: { pose: "surprised", face: "surprised", flip: true } }, sfx: [{ name: "surprise", vol: 0.6 }] },
          { who: "na", say: "Ờ, đúng là sin ba mươi độ bằng một phần hai đấy. Cảm ơn nhé!", sub: "Ờ, đúng: \\sin 30° = \\frac{1}{2}. Cảm ơn nhé!", pose: "wave", face: "happy" },
          { who: "nhon", say: "Ơ... em vừa giúp địch à?", sub: "Ơ… em vừa giúp địch à?", pose: "facepalm", face: "sad", sfx: [{ name: "laugh", at: 1.4, vol: 0.7 }] },
          { who: "na", say: "Biết một cạnh và hai góc thì dùng định lí sin: a trên sin A bằng b trên sin B bằng c trên sin C, và bằng hai R.", sub: "1 cạnh + 2 góc ⇒ định lí sin", pose: "explain", act: { bin: { flip: false, pose: "guard" } },
            show: formula("f2", "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R", 0.4, 72), anim: box("f2", 5.0), ...timer("02:50"), wait: 6.6 },
          { who: "bin", say: "Hai R bằng mười chia sin ba mươi độ, bằng mười chia không phẩy năm, bằng hai mươi. Vậy R bằng mười!", sub: "2R = \\frac{10}{\\sin 30°} = \\frac{10}{0,5} = 20 ⇒ R = 10", pose: "think", face: "thinking",
            show: line("d1", 0, "2R = \\frac{10}{\\sin 30°} = \\frac{10}{0,5} = 20 ⇒ R = 10", 0.3) },
          { who: "na", say: "Còn b bằng hai R nhân sin bốn mươi lăm độ, bằng mười căn hai, xấp xỉ mười bốn phẩy mười bốn!", sub: "b = 2R\\sin 45° = 10\\sqrt{2} ≈ 14,14", pose: "point", face: "happy",
            show: [line("d2", 1, "b = 2R\\sin 45° = 20 · \\frac{\\sqrt{2}}{2}", 0.3), line("d3", 2, "⇒ AC = 10\\sqrt{2} ≈ 14,14", 2.8, GREEN, 72), lab("s2b2", "10\\sqrt{2}", mid(A2, C2, -70, -40), GREEN, 2.8, 56)], hide: "s2b", anim: box("d3", 4.2) },
          { who: "ket", say: "Chính xác! Tặng quý khách một tràng pháo tay ảo!", sub: "Chính xác! Tặng quý khách một tràng pháo tay ảo!", pose: "clap", face: "happy",
            fx: [bang("MỞ KHOÁ!", GREEN, 0.2)], ...timer("02:05"), act: { nhon: { pose: "clap", face: "happy" } }, sfx: [{ name: "click" }, { name: "applause", at: 0.4, vol: 0.6 }] },
          { hide: wipe(), wait: 0.5, gap: 0 },

          // ---------- Ổ KHOÁ 3: diện tích ----------
          lock(3, "Diện tích tam giác"),
          { who: "ket", say: "Câu cuối: tính diện tích tam giác ở ổ khoá một, với a bằng bảy, b bằng tám, c bằng năm. Còn... một phút.", sub: "Tính diện tích tam giác: a = 7, b = 8, c = 5. Còn… 1 phút!", pose: "explain",
            show: [reg({ id: "t3", type: "poly", screen: true, x: 0, y: 0, points: [A1, B1, C1], color: WHITE, width: 6, fill: GOLD, fillAlpha: 0.3, anim: "create", dur: 1.2, sfx: "pencil", z: 4 }),
              dot("p3A", A1, "A", "left", 0.2), dot("p3B", B1, "B", "left", 0.5), dot("p3C", C1, "C", "right", 0.8), angM("a3", A1, -60, 0, "60°", 1.2),
              lab("s3c", "5", mid(A1, B1, -36, 0), BLUE, 1.6), lab("s3b", "8", mid(A1, C1, 0, 50), BLUE, 2.0), lab("s3a", "7", mid(B1, C1, 34, -4), BLUE, 2.4)],
            ...timer("01:00"), sfx: [{ name: "tension", vol: 0.6, len: 3 }] },
          { who: "bin", say: "Một phút?! Tớ chưa kịp viết di chúc!", sub: "1 phút?! Tớ chưa kịp viết di chúc!", pose: "surprised", face: "surprised", act: { nhon: { pose: "surprised", face: "surprised" } }, sfx: [{ name: "laugh", at: 2.0, vol: 0.6 }] },
          { who: "na", say: "Bình tĩnh! S bằng một phần hai b c nhân sin A.", sub: "S = \\frac{1}{2}bc\\sin A", pose: "explain", face: "angry",
            show: formula("f3", "S = \\frac{1}{2}bc\\sin A", 0.3, 80), anim: box("f3", 3.0), wait: 5.2 },
          { who: "na", say: "Bằng một phần hai nhân tám nhân năm nhân sin sáu mươi độ, bằng mười căn ba!", sub: "S = \\frac{1}{2} · 8 · 5 · \\sin 60° = 10\\sqrt{3}", pose: "point",
            show: line("e1", 0, "S = \\frac{1}{2} · 8 · 5 · \\sin 60° = 10\\sqrt{3}", 0.3), ...timer("00:35"), sfx: [{ name: "tick" }] },
          { who: "tang", say: "Kiểm tra lại bằng công thức Hê-rông! Nửa chu vi p bằng bảy cộng tám cộng năm, chia hai, bằng mười.", sub: "Kiểm tra bằng Heron: p = \\frac{7 + 8 + 5}{2} = 10",
            show: line("e2", 1, "p = \\frac{7 + 8 + 5}{2} = 10", 0.6), sfx: [{ name: "click" }, { name: "click", at: 0.15 }] },
          { who: "na", say: "S bằng căn của mười nhân ba nhân hai nhân năm, bằng căn ba trăm, bằng mười căn ba. Trùng khớp!", sub: "S = \\sqrt{10 · 3 · 2 · 5} = \\sqrt{300} = 10\\sqrt{3}", pose: "cheer", face: "happy",
            show: line("e3", 2, "S = \\sqrt{p(p − a)(p − b)(p − c)} = \\sqrt{300} = 10\\sqrt{3}", 0.3, GREEN, 60), anim: box("e3", 3.6), ...timer("00:09") },
          { who: "bin", say: "Mật mã: mười căn ba, xấp xỉ mười bảy phẩy ba hai!", sub: "Mật mã: 10\\sqrt{3} ≈ 17,32!", pose: "point", face: "angry", ...timer("00:01"),
            sfx: [{ name: "tick", at: 0.5 }, { name: "tick", at: 1.5 }, { name: "tick", at: 2.5 }], shake: { amp: 6, dur: 2.5 } },
          { who: "ket", say: "Chính xác! Két đã mở. Bom đã tắt. Chúc quý khách... sống lâu!", sub: "Chính xác! Két đã mở. Bom đã tắt. Chúc quý khách… sống lâu!", pose: "cheer", face: "happy",
            fx: [bang("MỞ KÉT!", GREEN, 0.2), { type: "confetti", x: W2(PX, 300)[0], y: W2(PX, 300)[1], at: 0.4, dur: 2.0 }], ...timer("STOP"),
            act: { bin: { pose: "tired", face: "sad" }, na: { pose: "cheer", face: "happy" } }, sfx: [{ name: "click" }, { name: "tada", at: 0.3 }, { name: "victory", at: 0.8, vol: 0.7 }] },
          { hide: wipe(), show: [{ id: "ek", type: "poly", screen: true, x: PX, y: 470, points: [[-260, 160], [260, 160], [-260, -230]], color: "#ff8f00", width: 10, fill: "#ffd54f", fillAlpha: 0.95, anim: "grow", dur: 0.8, at: 0.4, sfx: "magic", z: 8 },
              { id: "ek2", type: "poly", screen: true, x: PX, y: 470, points: [[-200, 110], [80, 110], [-200, -120]], color: "#ff8f00", width: 8, fill: "#1c1c1c", fillAlpha: 1, at: 0.8, sfx: false, z: 9 }],
            fx: [{ type: "confetti", x: W2(PX, 470)[0], y: W2(PX, 470)[1], at: 0.8, dur: 2.0 }], sfx: [{ name: "shimmer", at: 0.4 }], wait: 1.8, gap: 0 },
          { who: "bin", say: "Tam Giác Vàng... là cái ê-ke à?!", sub: "Tam Giác Vàng… là cái ê-ke à?!", pose: "surprised", face: "surprised", sfx: [{ name: "fail", at: 1.2, vol: 0.8 }] },
          { who: "na", say: "Thì ê-ke cũng là tam giác vuông... bằng vàng mà!", sub: "Thì ê-ke cũng là tam giác vuông… bằng vàng mà!", pose: "shrug", face: "happyclosed", sfx: [{ name: "laugh", at: 2.2, vol: 0.7 }] },
          { hide: ["ek", "ek2", "pn", "tm"], wait: 0.5, gap: 0 }
        ] },

      // ===================== CẢNH 4. BẮT GỌN TIẾN SĨ TÙ =====================
      { bg: "rooftop", trans: "iris",
        cast: only({ thay: { x: 2300, pose: "idle", face: "angry", flip: true, skin: "#3b3b3b" }, bin: { x: 520, pose: "guard", face: "angry" }, na: { x: 360, pose: "guard", face: "angry" },
          tu: { x: 1150, pose: "surprised", face: "surprised", flip: true }, nhon: { x: 1350, pose: "idle", face: "worried", flip: true } }),
        items: [0, 1].map((i) => ({ id: "lz" + i, type: "seg", x: 0, y: 0, x1: 380 + i * 120, y1: 560, x2: 260 + i * 120, y2: 960, color: "#ff1744", width: 5, alpha: 0.85 })),
        beats: [
          { who: "tu", say: "Không thể nào! Ba mật mã của ta...", sub: "Không thể nào! Ba mật mã của ta…", pose: "surprised", face: "surprised", sfx: [{ name: "surprise", vol: 0.6 }] },
          { who: "nhon", say: "Đại ca ơi, em học xong định lí côsin rồi... em xin đầu hàng!", sub: "Đại ca ơi, em học xong định lí côsin rồi… em xin đầu hàng!", pose: "kneel", face: "happy" },
          { who: "tu", say: "Đồ phản bội!", pose: "angry", face: "angry", shake: { amp: 6, dur: 0.3 } },
          { who: "thay", say: "Đứng im, Tiến sĩ Tù!", pose: "point", face: "angry", move: { who: "thay", to: 1600, dur: 1.4, style: "run" }, sfx: [{ name: "bell", vol: 0.6 }] },
          { who: "tu", say: "Ta không ngờ... côsin sáu mươi độ lại bằng một phần hai! Hu hu...", sub: "Ta không ngờ… \\cos 60° lại bằng \\frac{1}{2}! Hu hu…", pose: "kneel", face: "sad", sfx: [{ name: "laugh", at: 3.0, vol: 0.7 }] },
          { who: "na", say: "Muốn thắng chúng tôi à? Về học lại hệ thức lượng đi!", sub: "Muốn thắng chúng tôi à? Về học lại hệ thức lượng đi!", pose: "fistbow", face: "happy" },
          { who: "bin", say: "Đặc vụ Sin... hoàn thành nhiệm vụ!", sub: "Đặc vụ Sin… hoàn thành nhiệm vụ!", pose: "victory", face: "happy", move: { who: "bin", to: 470, dur: 0.6, style: "walk" }, sfx: [{ name: "victory", vol: 0.6 }] },
          { act: { bin: { pose: "surprised", face: "surprised", snap: 0.1 }, na: { pose: "facepalm" }, thay: { pose: "facepalm" }, tu: { pose: "facepalm" }, nhon: { pose: "facepalm" } },
            anim: [0, 1].map((i) => ({ do: "flash", id: "lz" + i, dur: 1.6, sfx: false })), fx: { type: "text", x: 640, y: 380, text: "BÍP BÍP BÍP!", color: RED, dur: 1.8 },
            sfx: [{ name: "bell", vol: 0.9 }, { name: "wrong", at: 0.3 }, { name: "laugh", at: 1.0, vol: 0.8 }], shake: { amp: 10, dur: 0.4 }, wait: 2.2, gap: 0 }
        ] },

      // ===================== CẢNH 5. HỒ SƠ MẬT: TỔNG KẾT =====================
      { bg: "manim", trans: "iris",
        cast: only({}),
        beats: [
          { who: "ke", say: "Hồ sơ mật đã giải mã: năm công thức hệ thức lượng trong tam giác.", sub: "Hồ sơ mật: 5 công thức hệ thức lượng",
            show: [{ id: "sp", type: "panel", screen: true, x: 960, y: 500, w: 1860, h: 940, title: "HỒ SƠ MẬT · HỆ THỨC LƯỢNG TRONG TAM GIÁC", titleColor: GOLD, size: 58, anim: "fadein", dur: 0.5, sfx: "shimmer", z: 0 },
              ...[["Định lí côsin:", "a^2 = b^2 + c^2 − 2bc\\cos A"], ["Định lí sin:", "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R"], ["Diện tích:", "S = \\frac{1}{2}bc\\sin A = \\frac{1}{2}ca\\sin B = \\frac{1}{2}ab\\sin C"],
                ["Heron:", "S = \\sqrt{p(p − a)(p − b)(p − c)}"], ["Diện tích:", "S = \\frac{abc}{4R} = pr"]].flatMap(([k, f], i) => [
                { id: "sk" + i, type: "text", screen: true, text: k, x: 90, y: 200 + i * 162, size: 64, color: GOLD, align: "left", anim: "write", dur: 0.5, at: 0.8 + i * 1.2, sfx: "type", z: 2 },
                { id: "sf" + i, type: "text", screen: true, text: f, x: 520, y: 200 + i * 162, size: 72, color: WHITE, align: "left", anim: "write", dur: 0.9, at: 1.1 + i * 1.2, sfx: false, z: 2 }])] },
          { who: "ke", say: "Biết hai cạnh và góc xen giữa: dùng định lí côsin. Biết một cạnh và hai góc: dùng định lí sin. Diện tích: một phần hai tích hai cạnh nhân sin góc xen giữa, hoặc công thức Hê-rông.", sub: "2 cạnh + góc xen giữa ⇒ côsin · 1 cạnh + 2 góc ⇒ sin",
            anim: [{ do: "indicate", id: "sf0", at: 0.3, dur: 1.0 }, { do: "indicate", id: "sf1", at: 4.0, dur: 1.0 }, { do: "indicate", id: "sf2", at: 7.5, dur: 1.0 }, { do: "indicate", id: "sf3", at: 11.0, dur: 1.0 }] },
          { who: "ke", say: "Trong đó, p là nửa chu vi, R là bán kính đường tròn ngoại tiếp, r là bán kính đường tròn nội tiếp. Hồ sơ mật đã giải mã. Chép vào vở và luyện mỗi ngày nhé, các đặc vụ!", sub: "p: nửa chu vi · R, r: bán kính đường tròn ngoại tiếp, nội tiếp", wait: 6 },
          { anim: ["sp", ...[0, 1, 2, 3, 4].flatMap((i) => ["sk" + i, "sf" + i])].map((id) => ({ do: "fadeout", id, dur: 0.4, sfx: false })), wait: 0.5, gap: 0 },
          { title: { text: "Lớp Toán Thầy Chung", sub: "Âm thanh: TiengDong.com · Giọng: Microsoft Edge", dur: 5.5, bgColor: "rgba(8,8,12,.95)", color: GOLD, subColor: "#cfd8dc" },
            sfx: [{ name: "bell", vol: 0.9 }, { name: "tada", at: 1.0, vol: 0.6 }], wait: 5.5 }
        ] }
    ]
  };
})();
