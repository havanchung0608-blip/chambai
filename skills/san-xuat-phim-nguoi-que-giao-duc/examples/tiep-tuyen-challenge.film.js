// PHIM SIÊU HÀI – HÀNH ĐỘNG (16:9): "TIẾP TUYẾN CHALLENGE" — Toán 9 KNTT, Bài 16. Vị trí tương đối của đường thẳng và đường tròn
// Theo kịch bản đã duyệt (kich-ban-tiep-tuyen-challenge.docx) + ĐỦ 200 HÀNH ĐỘNG theo 2 bảng của thầy Chung:
//   T1–T100: 100 tư thế người que môn Toán · H1–H100: 100 pha hành động phim hành động. Mỗi lần xuất hiện có nhãn nhỏ góc trái.
// Súng, lựu đạn trong bảng được thay bằng "súng bắn phấn", "bom phấn" cho hợp phim học đường. Phe phản diện: Trùm Cát Tuyến và lính
// Cát Tuyến (đường thẳng chuyên CẮT đường tròn tại hai điểm) — đối lập với phe Tiếp tuyến (chỉ chạm một điểm).
(function () {
  const GOLD = "#ffd54f", RED = "#ff5252", GREEN = "#7ee787", BLUE = "#64b5f6", WHITE = "#f5f5ec", INKC = "#1d1d1f";
  // ---------------- bảng tên 200 hành động ----------------
  const TN = ["Đứng thẳng", "Chào lớp", "Chỉ bảng", "Viết bảng", "Cầm phấn", "Cầm thước", "Giơ tay phát biểu", "Suy nghĩ", "Ngạc nhiên", "Cười lớn",
    "Gật đầu", "Lắc đầu", "Khoanh tay", "Chống nạnh", "Bước đi", "Chạy nhanh", "Nhảy lên", "Trượt ngã", "Té ngửa", "Ngồi học",
    "Ngồi bàn", "Quỳ một gối", "Cúi chào", "Vẫy tay", "Chỉ sang trái", "Chỉ sang phải", "Chỉ lên trên", "Chỉ xuống dưới", "Giơ hai tay", "Dang tay",
    "Cầm compa", "Cầm êke", "Cầm máy tính", "Mở sách", "Cầm vở", "Giải bài tập", "Vẽ đường tròn", "Vẽ tam giác", "Vẽ hình vuông", "Vẽ trục toạ độ",
    "Kẻ tiếp tuyến", "Đo góc", "Chứng minh", "Đáp án đúng", "Đáp án sai", "À ra rồi", "Bí ý tưởng", "Toát mồ hôi", "Hoảng hốt", "Ăn mừng",
    "Nhảy chiến thắng", "Đập tay", "Chúc mừng", "Cổ vũ", "Hô to", "Cười mỉm", "Cười lăn", "Mắt sáng lên", "Buồn ngủ", "Gãi đầu",
    "Đặt câu hỏi", "Trả lời bài", "Thuyết trình", "Giảng bài", "Kiểm tra bài", "Ra đề", "Phát bài", "Thu bài", "Xem đồng hồ", "Sốt ruột",
    "Tự tin bước ra", "Tạo dáng ngầu", "Đeo kính ngầu", "Bí mật bật mí", "Đi nhẹ rón rén", "Soi manh mối", "Làm thám tử", "Né vật bay", "Trúng công thức", "Xoay compa",
    "Cầm bảng đáp án", "Cầm biển A", "Cầm biển B", "Cầm biển C", "Cầm biển D", "Học nhóm 2 người", "Học nhóm 3 người", "Thảo luận sôi nổi", "Tranh luận", "Bắt tay hợp tác",
    "Chỉ vào công thức", "Cầm biểu đồ", "Cầm mô hình hình học", "Chụp ý tưởng", "Tia sáng loé lên", "Wow kiến thức", "Siêu anh hùng Toán", "Thầy Chung đẹp zai", "Cả lớp đồng thanh", "Chào kết phim"];
  const HN = ["Xuất hiện hoành tráng", "Nhảy xuống từ trên cao", "Hạ cánh siêu ngầu", "Lao tới tốc độ cao", "Trượt người né đạn", "Lộn nhào trên không", "Đáp đất 3 điểm", "Rút kiếm", "Vung kiếm", "Chém liên hoàn",
    "Chém xoay tròn", "Phóng phi tiêu", "Bắn súng (phấn)", "Bắn liên thanh (phấn)", "Ném bom phấn", "Nổ cực mạnh", "Né vụ nổ", "Nhảy qua vụ nổ", "Khiên chắn đạn", "Phản đòn",
    "Đỡ đòn", "Khoá tay đối thủ", "Quật ngã đối thủ", "Đá xoay", "Đá văng", "Đấm cực mạnh", "Liên hoàn đấm", "Trượt đá", "Đầu gối tấn công", "Cú húc",
    "Vật đối thủ", "Khoá cổ", "Ném qua vai", "Đập xuống đất", "Nhấc bổng đối thủ", "Quay người tung đối thủ", "Đạp lên đối thủ", "Kết liễu", "Giữ chặt", "Cõng tay",
    "Bám tường", "Chạy trên tường", "Nhảy bật tường", "Leo tường", "Leo dây", "Đu dây qua vực", "Đu xà", "Trượt dây", "Thoát hiểm bằng móc", "Leo thang",
    "Nhảy qua vực", "Nhảy xa", "Nhảy hai bước", "Lướt trên không", "Xoay trên không", "Lộn nhiều vòng", "Hạ cánh lộn nhào", "Trượt dài", "Tránh bẫy", "Vượt chướng ngại",
    "Chạy nước rút", "Tăng tốc", "Bứt phá", "Đuổi theo", "Trốn chạy", "Rượt đuổi gay cấn", "Chạy trên mái nhà", "Nhảy qua xe", "Bám vào xe", "Đu trên xe",
    "Lái xe siêu ngầu", "Drift xe", "Phóng xe qua chướng ngại", "Bật nhảy bằng xe", "Lái ô tô", "Rượt đuổi bằng ô tô", "Né chướng ngại", "Đâm xuyên rào", "Tăng tốc cực đại", "Nhảy ra khỏi xe",
    "Dùng drone", "Điều khiển drone", "Bay bằng dù", "Nhảy dù", "Bay bằng cánh lượn", "Dùng jetpack", "Bay tốc độ cao", "Tấn công trên không", "Gọi trực thăng", "Thoát bằng trực thăng",
    "Kích hoạt kỹ năng", "Tạo lá chắn năng lượng", "Phóng tia năng lượng", "Hợp lực tấn công", "Biến hình siêu ngầu", "Bùng nổ sức mạnh", "Thời gian chậm", "Tua nhanh", "Kết liễu trùm cuối", "Kết thúc hoành tráng"];
  const tg = (...codes) => codes.map((c) => `${c} · ${c[0] === "T" ? TN[+c.slice(1) - 1] : HN[+c.slice(1) - 1]}`);
  // ghép nhiều mảnh nhịp: act gộp theo nhân vật, mảng nối nhau, wait lấy lớn nhất
  const ARR = ["sfx", "fx", "show", "anim", "tag", "move", "tween", "hide", "emote"];
  function mix(...parts) {
    const o = {};
    parts.filter(Boolean).forEach((p) => Object.entries(p).forEach(([k, v]) => {
      if (k === "act") { o.act = o.act || {}; Object.entries(v).forEach(([w, a]) => (o.act[w] = Object.assign(o.act[w] || {}, a))); }
      else if (ARR.includes(k)) o[k] = (o[k] ? [].concat(o[k]) : []).concat(v);
      else if (k === "wait") o.wait = Math.max(o.wait || 0, v);
      else o[k] = v;
    }));
    if (o.wait == null && !o.say) o.wait = 1.0;
    if (!o.say && o.gap == null) o.gap = 0.05;
    return o;
  }
  // ---------------- 100 tư thế lớp học ----------------
  const TP = {
    1: { pose: "idle", face: "neutral" }, 2: { pose: "wave", face: "happy" }, 3: { pose: "point", hold: "pointer" }, 4: { pose: "write", hold: "chalk" }, 5: { pose: "hold", hold: "chalk" },
    6: { pose: "hold", hold: "ruler" }, 7: { pose: "sithand", face: "happy" }, 8: { pose: "think", face: "thinking" }, 9: { pose: "surprised", face: "surprised" }, 10: { pose: "cheer", face: "happyclosed" },
    11: { pose: "nod", face: "happy" }, 12: { pose: "shakehead", face: "worried" }, 13: { pose: "crossarms", face: "neutral" }, 14: { pose: "akimbo", face: "angry" }, 15: { pose: "idle" },
    16: { pose: "idle" }, 17: { pose: "jump", face: "happy" }, 18: { pose: "slip", face: "surprised" }, 19: { pose: "fallback", face: "surprised" }, 20: { pose: "sit", face: "neutral" },
    21: { pose: "sittype", face: "neutral" }, 22: { pose: "kneel", face: "happy" }, 23: { pose: "bow", face: "happy" }, 24: { pose: "wave", face: "happy" }, 25: { pose: "point", flip: true },
    26: { pose: "point", flip: false }, 27: { pose: "pointup", face: "happy" }, 28: { pose: "pointdown" }, 29: { pose: "cheer", face: "happy" }, 30: { pose: "spread", face: "happy" },
    31: { pose: "hold", hold: "compass" }, 32: { pose: "hold", hold: "setsquare" }, 33: { pose: "hold", hold: "calculator" }, 34: { pose: "hold", hold: "book" }, 35: { pose: "hold", hold: "notebook" },
    36: { pose: "sittype", face: "thinking" }, 37: { pose: "write", hold: "compass" }, 38: { pose: "write", hold: "chalk" }, 39: { pose: "write", hold: "chalk" }, 40: { pose: "write", hold: "chalk" },
    41: { pose: "write", hold: "ruler" }, 42: { pose: "measure", hold: "protractor" }, 43: { pose: "explain", face: "thinking" }, 44: { pose: "holdup", hold: "board✔" }, 45: { pose: "holdup", hold: "board✘", face: "sad" },
    46: { pose: "pointup", face: "happy" }, 47: { pose: "think", face: "worried" }, 48: { pose: "idle", face: "worried" }, 49: { pose: "panic", face: "surprised" }, 50: { pose: "dance", face: "happyclosed" },
    51: { pose: "victory", face: "happy" }, 52: { pose: "highfive", face: "happy" }, 53: { pose: "yes", face: "happy" }, 54: { pose: "cheer", hold: "pompom", hold2: "pompom", face: "happy" }, 55: { pose: "megaphone", hold: "megaphone", face: "happy" },
    56: { pose: "idle", face: "happy" }, 57: { pose: "rolllaugh", face: "happyclosed" }, 58: { pose: "surprised", face: "happy" }, 59: { pose: "sitsleep", face: "happyclosed" }, 60: { pose: "scratch", face: "thinking" },
    61: { pose: "sithand", face: "thinking" }, 62: { pose: "explain", face: "happy" }, 63: { pose: "present", hold: "pointer" }, 64: { pose: "explain", face: "happy" }, 65: { pose: "hold", hold: "notebook", face: "thinking" },
    66: { pose: "write", hold: "marker" }, 67: { pose: "give", hold: "notebook" }, 68: { pose: "hold", hold: "book" }, 69: { pose: "think", face: "worried" }, 70: { pose: "tired", face: "worried" },
    71: { pose: "idle", face: "happy" }, 72: { pose: "coolpose", face: "happy" }, 73: { pose: "coolpose", face: "happy" }, 74: { pose: "shh", face: "happy" }, 75: { pose: "tiptoe", face: "worried" },
    76: { pose: "give", hold: "magnifier", face: "thinking" }, 77: { pose: "give", hold: "magnifier", face: "thinking" }, 78: { pose: "dodge", face: "surprised" }, 79: { pose: "pointup", face: "happy" }, 80: { pose: "write", hold: "compass" },
    81: { pose: "holdup", hold: "boardĐáp án" }, 82: { pose: "holdup", hold: "boardA" }, 83: { pose: "holdup", hold: "boardB" }, 84: { pose: "holdup", hold: "boardC" }, 85: { pose: "holdup", hold: "boardD" },
    86: { pose: "explain", face: "happy" }, 87: { pose: "explain", face: "happy" }, 88: { pose: "explain", face: "angry" }, 89: { pose: "angry", face: "angry" }, 90: { pose: "handshake", face: "happy" },
    91: { pose: "point", face: "happy" }, 92: { pose: "hold", hold: "chart" }, 93: { pose: "hold", hold: "pyramid" }, 94: { pose: "hold", hold: "camera", face: "happy" }, 95: { pose: "pointup", face: "happy" },
    96: { pose: "surprised", face: "happy" }, 97: { pose: "akimbo", face: "happy" }, 98: { pose: "coolpose", face: "happy" }, 99: { pose: "cheer", face: "happy" }, 100: { pose: "wave", hold: "clapper", face: "happy" }
  };
  const TE = { 8: "question", 46: "idea", 47: "…", 48: "sweat", 58: "star", 59: "Zzz", 60: "?", 61: "?", 79: "!", 95: "idea", 96: "!", 69: "…", 70: "sweat" };
  const TS = { 94: "camera", 55: "boing", 17: "jump", 18: "fall", 19: "fall", 10: "laugh", 57: "laugh", 44: "correct", 45: "wrong", 46: "ding", 52: "slap", 53: "ding", 54: "applause", 50: "tada", 51: "tada", 9: "surprise", 49: "surprise", 23: "click", 69: "tick", 70: "tick", 95: "shimmer", 96: "wow", 58: "shimmer", 98: "shimmer", 73: "click", 100: "schoolbell" };   // tiếng TiengDong cho tư thế
  const T = (n, who, extra) => mix({ act: { [who]: Object.assign({}, TP[n], (extra && extra.a) || {}) }, tag: tg("T" + n) }, TE[n] ? { emote: { who, icon: TE[n] } } : null, TS[n] ? { sfx: [{ name: TS[n], vol: 0.6 }] } : null, extra && extra.b);
  const TT = (list) => mix(...list.map(([n, who, ex]) => T(n, who, ex)));     // nhiều nhân vật làm cùng lúc
  // ---------------- 100 pha hành động ----------------
  const hit = (on, text, at, part) => ({ type: "hit", on, part: part || "chest", at: at || 0, text, color: "#ff7043" });
  const H = {
    1: (w) => ({ fx: [{ type: "aura", on: w, part: "chest", color: GOLD, dur: 1.6 }, { type: "confetti", on: w, part: "head", dur: 1.6 }], act: { [w]: { pose: "victory" } }, sfx: [{ name: "boom", vol: 0.6 }, { name: "magic", at: 0.2 }], shake: { amp: 8, dur: 0.3 }, wait: 1.6 }),
    2: (w, o) => ({ move: { who: w, to: o.to, dur: 1.1, style: "jump", height: 520 }, sfx: [{ name: "whoosh" }, { name: "land", at: 1.0 }], shake: { at: 1.0, amp: 14, dur: 0.3 }, fx: [{ type: "dust", on: w, part: "legs", dy: 110, at: 1.0, dur: 0.8 }], wait: 1.3 }),
    3: (w) => ({ act: { [w]: { pose: "land3", snap: 0.12 } }, fx: [{ type: "dust", on: w, part: "legs", dy: 110, dur: 0.8 }], sfx: [{ name: "land" }, { name: "boom", vol: 0.4 }], wait: 1.0 }),
    4: (w, o) => ({ move: { who: w, to: o.to, dur: 0.6, style: "run" }, fx: [{ type: "speed", on: w, dur: 0.6, dir: o.to > 0 ? 1 : -1 }], sfx: [{ name: "whoosh" }], wait: 0.7 }),
    5: (w) => ({ act: { [w]: { pose: "slidedodge", snap: 0.15 } }, show: [0, 1, 2].map((i) => ({ id: "bl" + i + w, type: "dot", x: 1500, y: 560 + i * 40, r: 10, color: "#fff", at: i * 0.1, sfx: false, z: 6 })),
      anim: [0, 1, 2].map((i) => ({ do: "move", id: "bl" + i + w, x: 200, y: 560 + i * 40, at: i * 0.1, dur: 0.6, sfx: false })), sfx: [{ name: "swish" }, { name: "swish2", at: 0.2 }], wait: 1.0 }),
    6: (w, o) => ({ move: { who: w, to: o.to, dur: 1.1, style: "jump", height: 260, spin: 360 }, sfx: [{ name: "whoosh" }, { name: "land", at: 1.0 }], wait: 1.2 }),
    7: (w) => ({ act: { [w]: { pose: "land3", snap: 0.1 } }, fx: [{ type: "dust", on: w, part: "legs", dy: 110, dur: 0.8 }], sfx: [{ name: "land" }], shake: { amp: 12, dur: 0.3 }, wait: 0.9 }),
    8: (w) => ({ act: { [w]: { pose: "swordup", hold: "sword", snap: 0.12 } }, fx: [{ type: "text", on: w, part: "head", dy: -60, text: "XOẸT!", color: "#90caf9", dur: 0.8 }], sfx: [{ name: "sword" }], wait: 0.9 }),
    9: (w, o) => ({ act: { [w]: { pose: "swing", snap: 0.1 } }, fx: [{ type: "slash", on: w, part: "chest", dx: o.dir * 80, dur: 0.5 }], sfx: [{ name: "swish" }], wait: 0.6 }),
    10: (w, o) => ({ act: { [w]: { pose: "swing", snap: 0.08 } }, fx: [0, 0.2, 0.4].map((at, i) => ({ type: "slash", on: w, part: "chest", dx: o.dir * (60 + i * 30), a0: -90 + i * 60, a1: 60 + i * 60, at, dur: 0.4 })), sfx: [{ name: "swish" }, { name: "swish2", at: 0.2 }, { name: "swish", at: 0.4 }], wait: 0.9 }),
    11: (w) => ({ move: { who: w, by: 0, dur: 0.8, style: "jump", height: 60, spin: 720 }, fx: [{ type: "slash", on: w, part: "chest", r: 190, a0: 0, a1: 360, dur: 0.8, color: "#ff5252" }], sfx: [{ name: "swish" }, { name: "swish2", at: 0.3 }], wait: 0.9 }),
    12: (w, o) => ({ act: { [w]: { pose: "throw", snap: 0.1, hold: null } }, show: { id: "sh" + w, type: "star", x: o.from, y: 600, scale: 0.4, sfx: false, z: 7 }, anim: { do: "move", id: "sh" + w, x: o.to, y: 560, rot: 720, dur: 0.5, sfx: false }, sfx: [{ name: "swish" }, { name: "click", at: 0.5 }], wait: 0.7 }),
    13: (w, o) => ({ act: { [w]: { pose: "shoot", hold: "chalkgun", snap: 0.1 } }, show: { id: "ch" + w, type: "dot", x: o.from, y: 600, r: 9, color: "#fff", sfx: false, z: 7 }, anim: { do: "move", id: "ch" + w, x: o.to, y: 600, dur: 0.3, sfx: false }, fx: [hit(o.target, "BỤP!", 0.3)], sfx: [{ name: "toygun" }, { name: "punch2", at: 0.3, vol: 0.5 }], wait: 0.7 }),
    14: (w, o) => ({ act: { [w]: { pose: "shoot", hold: "chalkgun", snap: 0.1 } }, show: [0, 1, 2, 3, 4].map((i) => ({ id: "cr" + i + w, type: "dot", x: o.from, y: 590 + (i % 2) * 20, r: 8, color: "#fff", at: i * 0.12, sfx: false, z: 7 })),
      anim: [0, 1, 2, 3, 4].map((i) => ({ do: "move", id: "cr" + i + w, x: o.to, y: 590 + (i % 2) * 20, at: i * 0.12, dur: 0.3, sfx: false })), sfx: [0, 1, 2, 3, 4].map((i) => ({ name: "pop", at: i * 0.12 })), fx: [hit(o.target, "BỤP BỤP!", 0.6)], wait: 1.0 }),
    15: (w, o) => ({ act: { [w]: { pose: "windup", hold: "bomb", snap: 0.1 } }, wait: 0.4, gap: 0 }),
    16: (w, o) => ({ fx: [{ type: "boom", x: o.x, y: o.y || 800, r: 200, dur: 1.1 }], sfx: [{ name: "boom" }], shake: { amp: 26, dur: 0.6 }, wait: 1.1 }),
    17: (w, o) => ({ move: { who: w, to: o.to, dur: 0.6, style: "slide" }, act: { [w]: { pose: "dodge", snap: 0.1 } }, fx: [{ type: "boom", x: o.x, y: 820, r: 150, dur: 0.9 }], sfx: [{ name: "boom", vol: 0.7 }, { name: "swish" }], wait: 1.0 }),
    18: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "jump", height: 300, spin: 360 }, fx: [{ type: "boom", x: o.x, y: 820, r: 170, dur: 1.0 }], sfx: [{ name: "boom", vol: 0.8 }, { name: "whoosh" }, { name: "land", at: 1.0 }], wait: 1.1 }),
    19: (w, o) => ({ act: { [w]: { pose: "shieldup", hold: "shield", snap: 0.1 } }, fx: [{ type: "hit", on: w, part: "chest", dx: o.dir * 70, text: "KENG!", color: "#90caf9", dur: 0.5 }], sfx: [{ name: "clang" }], wait: 0.8 }),
    20: (w, o) => ({ act: { [w]: { pose: "punch2", snap: 0.08 }, [o.target]: { pose: "hit", delay: 0.15, snap: 0.07 } }, fx: [hit(o.target, "PHẢN ĐÒN!", 0.15)], sfx: [{ name: "swish" }, { name: "punch", at: 0.15 }], wait: 0.8 }),
    21: (w) => ({ act: { [w]: { pose: "block", snap: 0.08 } }, fx: [{ type: "hit", on: w, part: "chest", dx: 50, dur: 0.3 }], sfx: [{ name: "punch2", vol: 0.6 }], wait: 0.6 }),
    22: (w, o) => ({ act: { [w]: { pose: "grab", snap: 0.1 }, [o.target]: { pose: "hitlow", face: "sad" } }, fx: [{ type: "text", on: o.target, part: "head", dy: -40, text: "Á Á!", color: RED, dur: 0.8 }], sfx: [{ name: "oof" }], wait: 0.9 }),
    23: (w, o) => ({ act: { [w]: { pose: "grab", snap: 0.1 }, [o.target]: { pose: "lie", delay: 0.2, snap: 0.2 } }, fx: [{ type: "dust", on: o.target, part: "legs", dy: 110, at: 0.3 }], sfx: [{ name: "fall", at: 0.3 }], shake: { at: 0.3, amp: 12, dur: 0.3 }, wait: 1.0 }),
    24: (w, o) => ({ act: { [w]: { pose: "highkick", snap: 0.1 }, [o.target]: { pose: "hit", delay: 0.2 } }, move: { who: w, by: 0, dur: 0.5, style: "jump", height: 40, spin: 360 }, fx: [hit(o.target, "VÚT!", 0.25, "head")], sfx: [{ name: "swish" }, { name: "kickhit", at: 0.25 }], wait: 0.8 }),
    25: (w, o) => ({ act: { [w]: { pose: "kick", snap: 0.1 }, [o.target]: { pose: "hit", delay: 0.15, snap: 0.07 } }, move: { who: o.target, by: o.dir * 260, dur: 0.5, style: "slide" }, fx: [hit(o.target, "BỊCH!", 0.15)], sfx: [{ name: "swish" }, { name: "kickhit", at: 0.15 }], shake: { at: 0.15, amp: 16, dur: 0.3 }, wait: 0.8 }),
    26: (w, o) => ({ act: { [w]: { pose: "punch", snap: 0.08 }, [o.target]: { pose: "hit", delay: 0.12, snap: 0.07 } }, move: { who: o.target, by: o.dir * 200, dur: 0.4, style: "slide" }, fx: [hit(o.target, "BỐP!", 0.12, "head"), { type: "speed", on: w, dur: 0.3, dir: o.dir }], sfx: [{ name: "swish" }, { name: "punch", at: 0.12 }], shake: { at: 0.12, amp: 20, dur: 0.3 }, wait: 0.8 }),
    27: (w, o) => mix({ act: { [w]: { pose: "punch", snap: 0.06 } }, fx: [0, 0.18, 0.36, 0.54].map((at, i) => hit(o.target, i === 3 ? "BỐP BỐP!" : null, at + 0.05)), sfx: [0, 0.18, 0.36, 0.54].map((at, i) => ({ name: "punch", at, vol: 0.6 })), wait: 0.9 }, { anim: [] }),
    28: (w, o) => ({ act: { [w]: { pose: "sweep", snap: 0.1 }, [o.target]: { pose: "slip", delay: 0.2 } }, move: { who: w, by: o.dir * 150, dur: 0.4, style: "slide" }, fx: [{ type: "dust", on: w, part: "legs", dy: 110 }], sfx: [{ name: "swish" }, { name: "kickhit", at: 0.2 }], wait: 0.8 }),
    29: (w, o) => ({ act: { [w]: { pose: "knee", snap: 0.08 }, [o.target]: { pose: "hitlow", delay: 0.1 } }, fx: [hit(o.target, "HỰ!", 0.1, "belly")], sfx: [{ name: "kickhit", at: 0.1 }], wait: 0.7 }),
    30: (w, o) => ({ act: { [w]: { pose: "elbow", snap: 0.08 }, [o.target]: { pose: "hit", delay: 0.1 } }, move: { who: w, by: o.dir * 80, dur: 0.25, style: "slide" }, fx: [hit(o.target, "HÚC!", 0.1)], sfx: [{ name: "punch2", at: 0.1 }], wait: 0.7 }),
    31: (w, o) => ({ act: { [w]: { pose: "grab", snap: 0.1 }, [o.target]: { pose: "lie", delay: 0.25, snap: 0.25 } }, fx: [{ type: "dust", on: o.target, part: "legs", dy: 110, at: 0.4 }], sfx: [{ name: "fall", at: 0.4 }], wait: 1.0 }),
    32: (w, o) => ({ act: { [w]: { pose: "grab" }, [o.target]: { pose: "dizzy", face: "sad" } }, fx: [{ type: "text", on: o.target, part: "head", dy: -50, text: "XIN THUA!", color: RED, dur: 1.0 }], sfx: [{ name: "oof" }], wait: 1.0 }),
    33: (w, o) => ({ act: { [w]: { pose: "liftup", snap: 0.12 } }, move: { who: o.target, by: -o.dir * 300, dur: 0.8, style: "jump", height: 220, spin: -360 }, sfx: [{ name: "whoosh" }, { name: "fall", at: 0.8 }], shake: { at: 0.8, amp: 14, dur: 0.3 }, wait: 1.0 }),
    34: (w, o) => ({ act: { [w]: { pose: "punch", snap: 0.1 }, [o.target]: { pose: "lie", snap: 0.1 } }, fx: [{ type: "boom", on: o.target, part: "legs", dy: 80, r: 90, dur: 0.6 }], sfx: [{ name: "boom", vol: 0.5 }], shake: { amp: 22, dur: 0.4 }, wait: 0.9 }),
    35: (w, o) => ({ act: { [w]: { pose: "liftup", snap: 0.15 }, [o.target]: { pose: "surprised", face: "surprised" } }, tween: { id: o.target, y: 760, dur: 0.5 }, sfx: [{ name: "jump" }], wait: 0.8 }),
    36: (w, o) => ({ move: { who: o.target, by: o.dir * 420, y: 960, dur: 0.9, style: "jump", height: 160, spin: 720 }, act: { [w]: { pose: "swing" } }, sfx: [{ name: "whoosh" }, { name: "fall", at: 0.9 }], wait: 1.1 }),
    37: (w, o) => ({ act: { [w]: { pose: "stomp", snap: 0.1 }, [o.target]: { pose: "lie" } }, fx: [hit(o.target, "BẸP!", 0.1, "legs")], sfx: [{ name: "punch2", at: 0.1 }], wait: 0.8 }),
    38: (w, o) => ({ act: { [w]: { pose: "punch", snap: 0.08 } }, fx: [{ type: "boom", on: o.target, part: "chest", r: 140, dur: 0.9 }, { type: "text", on: o.target, part: "head", dy: -40, text: "K.O!", color: GOLD, dur: 1.0 }], act2: null,
      sfx: [{ name: "ko" }, { name: "boom", vol: 0.5 }], shake: { amp: 18, dur: 0.4 }, wait: 1.1 }),
    39: (w, o) => ({ act: { [w]: { pose: "grab" }, [o.target]: { pose: "dizzy" } }, sfx: [{ name: "oof", vol: 0.6 }], wait: 0.8 }),
    40: (w, o) => ({ act: { [w]: { pose: "carry", snap: 0.15 } }, tween: { id: o.target, x: o.x, y: 820, dur: 0.4 }, sfx: [{ name: "jump" }], wait: 0.9 }),
    41: (w, o) => ({ tween: { id: w, x: o.x, y: o.y, dur: 0.5 }, act: { [w]: { pose: "cling", snap: 0.2 } }, sfx: [{ name: "slap", vol: 0.5, at: 0.5 }], wait: 0.8 }),
    42: (w, o) => ({ tween: { id: w, y: o.y, dur: 0.8 }, act: { [w]: { pose: "climb" } }, fx: [{ type: "speed", on: w, dur: 0.6, dir: -1 }], sfx: [{ name: "steprun" }, { name: "steprun", at: 0.25 }, { name: "steprun", at: 0.5 }], wait: 0.9 }),
    43: (w, o) => ({ move: { who: w, to: o.to, y: o.y, dur: 0.7, style: "jump", height: 160, spin: -180 }, sfx: [{ name: "jump" }, { name: "land", at: 0.7 }], wait: 0.8 }),
    44: (w, o) => ({ tween: { id: w, y: o.y, dur: 1.0 }, act: { [w]: { pose: "climb" } }, sfx: [{ name: "step" }, { name: "step", at: 0.35 }, { name: "step", at: 0.7 }], wait: 1.1 }),
    45: (w, o) => ({ tween: { id: w, y: o.y, dur: 1.0 }, act: { [w]: { pose: "climb" } }, sfx: [{ name: "click" }, { name: "click", at: 0.4 }, { name: "click", at: 0.8 }], wait: 1.1 }),
    46: (w, o) => ({ tween: [{ id: w, x: o.x, y: o.y, dur: 1.0 }, { id: o.rope, swing: o.swing, dur: 1.0 }], act: { [w]: { pose: "hang" } }, sfx: [{ name: "whoosh" }], wait: 1.1 }),
    47: (w) => ({ act: { [w]: { pose: "hang" } }, move: { who: w, by: 0, dur: 0.9, style: "jump", height: 30, spin: 360 }, sfx: [{ name: "whoosh" }, { name: "click", at: 0.9 }], wait: 1.0 }),
    48: (w, o) => ({ tween: { id: w, x: o.x, y: o.y, dur: 1.0 }, act: { [w]: { pose: "hang" } }, sfx: [{ name: "slide", dur: 1.0 }], fx: [{ type: "speed", on: w, dur: 0.8, dir: 1 }], wait: 1.1 }),
    49: (w, o) => ({ act: { [w]: { pose: "throw", hold: "hook" } }, tween: { id: w, x: o.x, y: o.y, dur: 0.9 }, sfx: [{ name: "swish" }, { name: "click", at: 0.3 }, { name: "whoosh", at: 0.4 }], wait: 1.0 }),
    50: (w, o) => ({ tween: { id: w, y: o.y, dur: 1.0 }, act: { [w]: { pose: "climb" } }, sfx: [{ name: "click" }, { name: "click", at: 0.3 }, { name: "click", at: 0.6 }], wait: 1.1 }),
    51: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "jump", height: 220 }, sfx: [{ name: "jump" }, { name: "land", at: 1.0 }], wait: 1.1 }),
    52: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "jump", height: 150 }, fx: [{ type: "speed", on: w, dur: 0.8, dir: 1 }], sfx: [{ name: "jump" }, { name: "land", at: 1.0 }], wait: 1.1 }),
    53: (w, o) => ({ move: { who: w, to: o.to, dur: 1.2, style: "jump", height: 300, spin: 180 }, sfx: [{ name: "jump" }, { name: "jump", at: 0.5 }, { name: "land", at: 1.2 }], wait: 1.3 }),
    54: (w, o) => ({ act: { [w]: { pose: "fly" } }, tween: { id: w, x: o.x, y: o.y, dur: 0.9 }, fx: [{ type: "speed", on: w, dur: 0.8, dir: 1 }], sfx: [{ name: "whoosh" }], wait: 1.0 }),
    55: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "jump", height: 280, spin: 720 }, sfx: [{ name: "whoosh" }, { name: "swish", at: 0.4 }, { name: "land", at: 1.0 }], wait: 1.1 }),
    56: (w, o) => ({ move: { who: w, to: o.to, dur: 1.3, style: "jump", height: 340, spin: 1080 }, sfx: [{ name: "whoosh" }, { name: "whoosh", at: 0.5 }, { name: "land", at: 1.3 }], wait: 1.4 }),
    57: (w, o) => ({ move: { who: w, to: o.to, dur: 0.9, style: "jump", height: 120, spin: 360 }, act: { [w]: { pose: "land3", delay: 0.9 } }, fx: [{ type: "dust", on: w, part: "legs", dy: 110, at: 0.9 }], sfx: [{ name: "land", at: 0.9 }], wait: 1.1 }),
    58: (w, o) => ({ act: { [w]: { pose: "skate" } }, move: { who: w, to: o.to, dur: 1.2, style: "slide" }, fx: [{ type: "speed", on: w, dur: 1.0, dir: 1 }], sfx: [{ name: "slide", dur: 1.2 }], wait: 1.3 }),
    59: (w, o) => ({ show: { id: "trap" + w, type: "trap", x: o.x, y: 960, sfx: "click", z: 2 }, move: { who: w, to: o.to, dur: 0.9, style: "jump", height: 170 }, sfx: [{ name: "jump", at: 0.1 }], wait: 1.0 }),
    60: (w, o) => ({ show: { id: "box" + w, type: "box", x: o.x, y: 900, w: 120, h: 120, color: "#ffb74d", label: "", sfx: "pop", z: 2 }, move: { who: w, to: o.to, dur: 0.8, style: "jump", height: 170, spin: 180 }, sfx: [{ name: "jump", at: 0.1 }, { name: "land", at: 0.8 }], wait: 0.9 }),
    61: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "run" }, sfx: [{ name: "whoosh", vol: 0.5 }], wait: 1.0 }),
    62: (w, o) => ({ move: { who: w, to: o.to, dur: 0.7, style: "run" }, fx: [{ type: "speed", on: w, dur: 0.7, dir: 1 }], sfx: [{ name: "whoosh" }], wait: 0.8 }),
    63: (w, o) => ({ show: { id: "pw" + w, type: "box", x: o.x, y: 800, w: 40, h: 320, color: "#fff3e0", label: "", sfx: false, z: 5 }, move: { who: w, to: o.to, dur: 0.7, style: "run" }, anim: { do: "move", id: "pw" + w, y: 1400, rot: 70, at: 0.4, dur: 0.6, sfx: false }, fx: [{ type: "hit", x: o.x, y: 700, at: 0.4, text: "RẦM!" }], sfx: [{ name: "whoosh" }, { name: "boom", at: 0.4, vol: 0.5 }], wait: 1.0 }),
    64: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "run" }, sfx: [{ name: "steprun" }], wait: 1.0 }),
    65: (w, o) => ({ move: { who: w, to: o.to, dur: 0.9, style: "run" }, act: { [w]: { face: "surprised" } }, sfx: [{ name: "surprise", vol: 0.5 }], wait: 0.9 }),
    66: (w, o) => ({ move: [{ who: w, to: o.to, dur: 1.2, style: "run" }, { who: o.target, to: o.to + 300, dur: 1.2, style: "run" }], fx: [{ type: "speed", on: w, dur: 1.0, dir: 1 }], sfx: [{ name: "tension", vol: 0.4, len: 1.2 }], wait: 1.2 }),
    67: (w, o) => ({ move: { who: w, to: o.to, dur: 1.2, style: "run" }, sfx: [{ name: "steprun" }, { name: "steprun", at: 0.4 }, { name: "steprun", at: 0.8 }], wait: 1.2 }),
    68: (w, o) => ({ move: { who: w, to: o.to, dur: 1.0, style: "jump", height: 260, spin: 360 }, sfx: [{ name: "whoosh" }, { name: "land", at: 1.0 }], wait: 1.1 }),
    69: (w, o) => ({ act: { [w]: { pose: "grab", snap: 0.1 } }, tween: { id: w, x: o.x, y: o.y, dur: 0.4 }, sfx: [{ name: "slap", vol: 0.5 }], wait: 0.6 }),
    70: (w, o) => ({ act: { [w]: { pose: "surprised" } }, tween: [{ id: w, x: o.x, dur: 1.0 }, { id: o.car, x: o.x - 10, dur: 1.0 }], sfx: [{ name: "slide", dur: 1.0 }], wait: 1.0 }),
    71: (w, o) => ({ act: { [w]: { pose: "ride" } }, tween: [{ id: w, x: o.x, y: 860, dur: 1.0 }, { id: o.moto, x: o.x, dur: 1.0 }], sfx: [{ name: "moto", dur: 1.0 }, { name: "whoosh" }], wait: 1.0 }),
    72: (w, o) => ({ tween: [{ id: o.moto, rot: 25, dur: 0.4 }], fx: [{ type: "dust", on: w, part: "legs", dy: 140, dur: 0.9 }], sfx: [{ name: "moto", dur: 0.8 }], wait: 0.9 }),
    73: (w, o) => ({ show: { id: "ob" + w, type: "box", x: o.ox, y: 920, w: 110, h: 80, color: "#ef5350", label: "", sfx: false, z: 2 }, tween: [{ id: w, x: o.x, y: 860, dur: 1.0 }, { id: o.moto, x: o.x, dur: 1.0 }], sfx: [{ name: "moto", dur: 1.0 }, { name: "jump", at: 0.4 }], wait: 1.0 }),
    74: (w, o) => ({ tween: [{ id: w, y: 620, dur: 0.45 }, { id: o.moto, y: 720, rot: -20, dur: 0.45 }], sfx: [{ name: "jump" }], wait: 0.5, gap: 0 }),
    75: (w, o) => ({ act: { [w]: { pose: "ride" } }, tween: [{ id: w, x: o.x, y: 880, dur: 1.0 }, { id: o.car, x: o.x, dur: 1.0 }], sfx: [{ name: "car", dur: 1.0 }], wait: 1.0 }),
    76: (w, o) => ({ tween: [{ id: w, x: o.x, dur: 1.2 }, { id: o.car, x: o.x, dur: 1.2 }], fx: [{ type: "speed", x: o.x - 250, y: 780, dur: 1.0, dir: 1 }], sfx: [{ name: "car", dur: 1.2 }, { name: "tension", vol: 0.4, len: 1.2 }], wait: 1.2 }),
    77: (w, o) => ({ show: { id: "cone" + w, type: "box", x: o.cx, y: 930, w: 50, h: 60, color: "#ff9800", label: "", sfx: false, z: 2 }, tween: [{ id: o.car, y: 900, rot: -8, dur: 0.5 }], sfx: [{ name: "swish" }], wait: 0.6 }),
    78: (w, o) => ({ show: { id: "fn" + w, type: "fence", x: o.fx, y: 960, sfx: false, z: 3 }, tween: [{ id: w, x: o.x, dur: 0.8 }, { id: o.car, x: o.x, dur: 0.8 }], anim: { do: "move", id: "fn" + w, y: 1500, rot: 60, at: 0.4, dur: 0.6, sfx: false }, fx: [{ type: "hit", x: o.fx, y: 820, at: 0.4, text: "RẦM!" }], sfx: [{ name: "boom", at: 0.4, vol: 0.6 }], shake: { at: 0.4, amp: 16, dur: 0.3 }, wait: 1.0 }),
    79: (w, o) => ({ tween: [{ id: w, x: o.x, dur: 0.7 }, { id: o.car, x: o.x, dur: 0.7 }], fx: [{ type: "speed", x: o.x - 200, y: 780, dur: 0.7, dir: 1 }], banner: { text: "TĂNG TỐC CỰC ĐẠI!", tint: "#ff6d00", dur: 0.9 }, sfx: [{ name: "whoosh" }, { name: "whoosh", at: 0.3 }], wait: 0.9 }),
    80: (w, o) => ({ move: { who: w, to: o.to, y: 960, dur: 1.0, style: "jump", height: 220, spin: 360 }, act: { [w]: { pose: "land3", delay: 1.0 } }, sfx: [{ name: "whoosh" }, { name: "land", at: 1.0 }], wait: 1.2 }),
    81: (w, o) => ({ show: { id: "dr", type: "drone", x: o.x, y: 860, sfx: "pop", z: 6 }, anim: { do: "move", id: "dr", y: 520, dur: 0.8, sfx: false }, act: { [w]: { pose: "hold", hold: "controller" } }, sfx: [{ name: "drone", dur: 0.8, vol: 0.6 }], wait: 0.9 }),
    82: (w, o) => ({ act: { [w]: { pose: "hold", hold: "controller" } }, anim: { do: "move", id: "dr", x: o.x, y: o.y, dur: 1.0, sfx: false }, sfx: [{ name: "drone", dur: 1.0, vol: 0.6 }], wait: 1.0 }),
    83: (w, o) => ({ show: { id: "pc" + w, type: "parachute", x: o.x0, y: o.y0, sfx: "pop", z: 4 }, tween: [{ id: w, x: o.x, y: o.y, dur: 1.4 }], anim: { do: "move", id: "pc" + w, x: o.x, y: o.y, dur: 1.4, sfx: false }, act: { [w]: { pose: "hang" } }, sfx: [{ name: "whoosh", vol: 0.5 }], wait: 1.4 }),
    84: (w, o) => ({ act: { [w]: { pose: "hang", hold: "umbrella" } }, tween: { id: w, x: o.x, y: o.y, dur: 1.2 }, sfx: [{ name: "whoosh", vol: 0.5 }], wait: 1.2 }),
    85: (w, o) => ({ show: { id: "gl" + w, type: "glider", x: o.x0, y: o.y0, sfx: false, z: 4 }, tween: [{ id: w, x: o.x, y: o.y, dur: 1.2 }], anim: { do: "move", id: "gl" + w, x: o.x, y: o.y, dur: 1.2, sfx: false }, act: { [w]: { pose: "hang" } }, sfx: [{ name: "whoosh" }], wait: 1.2 }),
    86: (w, o) => ({ show: { id: "jp" + w, type: "jetpack", x: o.x0 - 20, y: o.y0 - 250, sfx: "pop", z: 3 }, tween: [{ id: w, y: o.y, dur: 1.0 }], anim: { do: "move", id: "jp" + w, y: o.y - 250, dur: 1.0, sfx: false }, act: { [w]: { pose: "victory" } }, sfx: [{ name: "boom", vol: 0.4 }, { name: "whoosh", dur: 1.0 }], wait: 1.0 }),
    87: (w, o) => ({ act: { [w]: { pose: "fly" } }, tween: { id: w, x: o.x, y: o.y, dur: 0.8 }, anim: o.jp ? { do: "move", id: o.jp, x: o.x - 20, y: o.y - 250, dur: 0.8, sfx: false } : [], fx: [{ type: "speed", on: w, dur: 0.8, dir: 1 }], sfx: [{ name: "whoosh" }, { name: "whoosh", at: 0.3 }], wait: 0.9 }),
    88: (w, o) => ({ act: { [w]: { pose: "kick", snap: 0.1 }, [o.target]: { pose: "hit", delay: 0.2 } }, fx: [hit(o.target, "BỐP TRÊN KHÔNG!", 0.2)], sfx: [{ name: "swish" }, { name: "kickhit", at: 0.2 }], wait: 0.9 }),
    89: (w) => ({ act: { [w]: { pose: "hold", hold: "phone" } }, fx: [{ type: "text", on: w, part: "head", dy: -50, text: "ALO TRỰC THĂNG!", color: GOLD, dur: 1.0 }], sfx: [{ name: "click" }, { name: "alarm", at: 0.3, vol: 0.5 }], wait: 1.0 }),
    90: (w, o) => ({ show: { id: "hc", type: "heli", x: o.x0, y: 260, ladder: 300, sfx: false, z: 3 }, anim: { do: "move", id: "hc", x: o.x, y: 200, dur: 1.2, sfx: false }, tween: { id: w, x: o.x, y: 690, dur: 1.2 }, act: { [w]: { pose: "hang" } }, sfx: [{ name: "heli", dur: 1.2 }, { name: "whoosh" }], wait: 1.2 }),
    91: (w) => ({ act: { [w]: { pose: "charge" } }, fx: [{ type: "aura", on: w, part: "chest", color: GOLD, dur: 1.4 }], sfx: [{ name: "magic2", vol: 0.7 }], wait: 1.2 }),
    92: (w) => ({ act: { [w]: { pose: "shieldup" } }, fx: [{ type: "bubble", on: w, part: "chest", dur: 1.4 }], sfx: [{ name: "magic", vol: 0.6 }], wait: 1.2 }),
    93: (w, o) => ({ act: { [w]: { pose: "beam", snap: 0.1 } }, fx: [{ type: "beam", on: w, part: "chest", dx: o.dir * 60, x2: o.x2, y2: o.y2, color: o.color || "#4fc3f7", dur: 1.0 }], sfx: [{ name: "laser" }, { name: "magic2", at: 0.1 }, { name: "boom", at: 0.5, vol: 0.5 }], shake: { at: 0.4, amp: 14, dur: 0.5 }, wait: 1.1 }),
    94: (ws, o) => ({ act: Object.fromEntries(ws.map((w) => [w, { pose: "beam", snap: 0.1 }])), fx: ws.map((w, i) => ({ type: "beam", on: w, part: "chest", dx: 60, x2: o.x2, y2: o.y2, color: ["#4fc3f7", GOLD, "#ff4081", "#7ee787", "#b388ff"][i % 5], dur: 1.2 })), sfx: [{ name: "laser" }, { name: "magic2", at: 0.1 }, { name: "boom", at: 0.5 }], shake: { at: 0.5, amp: 24, dur: 0.6 }, wait: 1.3 }),
    95: (w, o) => ({ fx: [{ type: "hit", on: w, part: "chest", text: "BIẾN HÌNH!", color: GOLD, dur: 0.8 }, { type: "aura", on: w, part: "chest", color: "#b388ff", dur: 1.2 }], tween: { id: w, cape: o.cape || "#c62828", mask: "eye", dur: 0.3 }, act: { [w]: { pose: "akimbo" } }, sfx: [{ name: "magic" }, { name: "tada", at: 0.4, vol: 0.6 }], wait: 1.2 }),
    96: (w) => ({ act: { [w]: { pose: "powerup" } }, fx: [{ type: "aura", on: w, part: "chest", color: "#ff5252", dur: 1.4 }, { type: "boom", on: w, part: "chest", r: 230, dur: 1.0, at: 0.4 }], sfx: [{ name: "boom" }, { name: "magic2", at: 0.2 }], shake: { amp: 20, dur: 0.8 }, wait: 1.4 }),
    97: () => ({ banner: { text: "⏳ THỜI GIAN CHẬM…", tint: "#1a237e", dur: 2.0 }, sfx: [{ name: "mystery", vol: 0.6, len: 2 }], wait: 2.0 }),
    98: () => ({ banner: { text: "⏩ TUA NHANH ×4", tint: "#00695c", dur: 1.4 }, sfx: [{ name: "whoosh" }, { name: "whoosh", at: 0.3 }, { name: "whoosh", at: 0.6 }], wait: 1.4 }),
    99: (w, o) => ({ fx: [{ type: "boom", on: o.target, part: "chest", r: 300, dur: 1.4 }, { type: "text", on: o.target, part: "head", dy: -80, text: "K.O TRÙM CUỐI!", color: GOLD, dur: 1.6 }], act: { [o.target]: { pose: "lie", delay: 0.5, face: "sad" } }, sfx: [{ name: "boom" }, { name: "ko", at: 0.6 }, { name: "victory", at: 1.0, vol: 0.7 }], shake: { amp: 34, dur: 0.9 }, wait: 1.8 }),
    100: (ws) => ({ act: Object.fromEntries(ws.map((w) => [w, { pose: "victory", face: "happy" }])), fx: [{ type: "confetti", x: 960, y: 300, dur: 2.4 }], sfx: [{ name: "victory", vol: 0.8 }, { name: "tada", at: 0.5 }], wait: 2.4 })
  };
  const A = (n, who, o, extra) => mix(H[n](who, o || {}), { tag: tg("H" + n) }, extra);

  // ---------------- nhân vật ----------------
  const CAST = {
    thay: { name: "Thầy Chung", voice: "nam", hair: "short", glasses: true, shirt: "#1e88e5", tie: "#0d47a1", scale: 1.05 },
    bin: { name: "Bin", voice: "tre", hair: "spiky", shirt: "#ff9800", hat: "cap", hatColor: "#e53935", scale: 0.86 },
    na: { name: "Na", voice: "tre", hair: "ponytail", skirt: true, shirt: "#f06292", bow: "#ffeb3b", scale: 0.82 },
    com: { name: "Cốm", voice: "tre", hair: "bun", shirt: "#7e57c2", scale: 0.8 },
    tuyen: { name: "Anh Tuyến", voice: "nam", hair: "short", hat: "cap", hatColor: "#2e7d32", shirt: "#43a047", scale: 0.95 },
    trum: { name: "Trùm Cát Tuyến", voice: "nam", hair: "none", beard: true, shirt: "#424242", cape: "#b71c1c", horns: true, scale: 1.1 },
    l1: { name: "Lính Cát Tuyến", voice: "nam", role: "robot", shirt: "#9e9e9e", scale: 0.9 },
    l2: { name: "Lính Cát Tuyến", voice: "nam", role: "robot", shirt: "#757575", scale: 0.9 },
    ke: { name: "", voice: "nam", hidden: true }
  };
  const HIDE = { x: -3000, hidden: true };
  const only = (o) => Object.fromEntries(Object.keys(CAST).map((k) => [k, o[k] || HIDE]));
  const rd = (d) => (d * Math.PI) / 180;
  // ---------------- bảng hình kiểu Manim (toạ độ màn hình) ----------------
  let IDS = []; const reg = (it) => { IDS.push(it.id); return it; }; const wipe = () => { const h = IDS.slice(); IDS = []; return h; };
  const PX = 1270, PY = 400;
  const panel = (title) => reg({ id: "pn", type: "panel", screen: true, x: PX, y: PY, w: 1220, h: 720, title, titleColor: GOLD, size: 56, color: "rgba(10,24,18,.95)", anim: "fadein", dur: 0.4, sfx: "shimmer", z: 0 });
  const dot = (id, P, label, side, at, color) => reg({ id, type: "dot", screen: true, x: P[0], y: P[1], r: 11, color: color || WHITE, label, labelSide: side || "right", size: 60, at: at || 0, sfx: "pop", z: 6 });
  const seg = (id, A2, B2, o) => reg(Object.assign({ id, type: "seg", screen: true, x: 0, y: 0, x1: A2[0], y1: A2[1], x2: B2[0], y2: B2[1], color: WHITE, width: 6, anim: "create", dur: 0.7, sfx: "pencil", z: 4 }, o || {}));
  const circ = (id, C, r, o) => reg(Object.assign({ id, type: "circ", screen: true, x: C[0], y: C[1], r, color: GOLD, width: 6, from: -90, anim: "create", dur: 1.4, sfx: "compass", z: 3 }, o || {}));
  const rmark = (id, P, U, V, at) => { const u = un(P, U), v = un(P, V), s = 28; return reg({ id, type: "poly", screen: true, x: 0, y: 0, points: [[P[0] + u[0] * s, P[1] + u[1] * s], [P[0] + (u[0] + v[0]) * s, P[1] + (u[1] + v[1]) * s], [P[0] + v[0] * s, P[1] + v[1] * s]], close: false, color: GOLD, width: 5, at: at || 0, sfx: "tick", z: 5 }); };
  const un = (P, Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.hypot(dx, dy); return [dx / d, dy / d]; };
  const txt = (id, text, x, y, o) => reg(Object.assign({ id, type: "text", screen: true, text, x, y, size: 68, color: WHITE, align: "center", anim: "write", dur: 1.0, sfx: "type", z: 7 }, o || {}));
  const card = (id, text, y, o) => txt(id, text, PX, y, Object.assign({ size: 74, color: GOLD, panel: true, dur: 1.3 }, o || {}));
  const box = (id, at) => ({ do: "circumscribe", id, at: at || 0, dur: 1.2, sfx: "ding" });
  const pop = (id, at) => ({ do: "indicate", id, at: at || 0, dur: 1.0, sfx: "ding" });

  // hình bài học
  const O = [1270, 420], R = 180, onC = (deg) => [O[0] + R * Math.cos(rd(deg)), O[1] + R * Math.sin(rd(deg))];
  const Aq = onC(-90), dL = [Aq[0] - 330, Aq[1]], dR = [Aq[0] + 330, Aq[1]];                // tiếp tuyến tại A (đỉnh trên)
  const Bq = onC(0), aT = [Bq[0], Bq[1] - 250], aB = [Bq[0], Bq[1] + 250];                   // tiếp tuyến tại B (bên phải)
  // hai tiếp tuyến cắt nhau: R = 3 → 66 px/đv; OM = 5
  const U4 = 52, O4 = [980, 355], R4 = 3 * U4, M4 = [O4[0] + 5 * U4, 355];                  // đúng tỉ lệ ví dụ: R = 3, OM = 5
  const OM = M4[0] - O4[0], tA = Math.acos(R4 / OM);
  const A4 = [O4[0] + R4 * Math.cos(-tA), O4[1] + R4 * Math.sin(-tA)], B4 = [O4[0] + R4 * Math.cos(tA), O4[1] + R4 * Math.sin(tA)];

  // ---------------- dụng cụ dựng hình (toạ độ màn hình): thước, bút chì, ê-ke, compa ----------------
  const angD = (P, Q) => (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI;
  const rulerIn = (P, Q) => ({ show: { id: "ru", type: "ruler", screen: true, w: 520, unit: 46, x: 1950, y: 1100, rot: angD(P, Q) - 540, scale: 0.3, pop: false, sfx: false, z: 8 },
    anim: { do: "move", id: "ru", x: P[0], y: P[1], rot: angD(P, Q), scale: 1, dur: 0.7, sfx: false }, sfx: [{ name: "whoosh" }, { name: "slide", at: 0.3, dur: 0.4 }, { name: "click", at: 0.7 }], wait: 0.9 });
  const rulerMv = (P, Q) => ({ anim: { do: "move", id: "ru", x: P[0], y: P[1], rot: angD(P, Q), dur: 0.5, sfx: false }, sfx: [{ name: "slide", dur: 0.5 }, { name: "click", at: 0.5 }], wait: 0.6 });
  const pencilDraw = (id, P, Q, D, o) => ({ show: [{ id: "pcl", type: "pencil", screen: true, x: P[0], y: P[1], z: 9, pop: false, sfx: false }, seg(id, P, Q, Object.assign({ dur: D, sfx: "pencil" }, o || {}))],
    anim: { do: "move", id: "pcl", x: Q[0], y: Q[1], dur: D, sfx: false }, wait: D + 0.1 });
  const toolsOut = () => ({ anim: [{ do: "move", id: "ru", x: 2300, y: -300, rot: 300, scale: 0.4, dur: 0.6, sfx: false }, { do: "fadeout", id: "pcl", dur: 0.3, sfx: false }], sfx: [{ name: "whoosh" }], wait: 0.6 });
  const compIn = (C, r, a0) => ({ show: { id: "cpx", type: "compass", screen: true, x: 1950, y: -200, r, ang: a0, scale: 0.4, pop: false, sfx: false, z: 9 },
    anim: { do: "move", id: "cpx", x: C[0], y: C[1], scale: 1, dur: 0.7, sfx: false }, sfx: [{ name: "whoosh" }, { name: "click", at: 0.7 }], wait: 0.9 });
  const compArc = (id, C, r, a0, a1, D) => ({ show: reg({ id, type: "arc", screen: true, x: C[0], y: C[1], r, a0, a1, prog: 0, color: "#ce93d8", width: 4, glow: false, sfx: false, z: 4 }),
    tween: [{ id, prog: 1, dur: D }, { id: "cpx", ang: a1, dur: D }], act: {}, sfx: [{ name: "compass", dur: D }], wait: D + 0.1 });
  const compMv = (C, r, a0) => ({ anim: { do: "move", id: "cpx", x: C[0], y: C[1], dur: 0.5, sfx: false }, tween: { id: "cpx", r, ang: a0, dur: 0.5 }, sfx: [{ name: "slide", dur: 0.5 }, { name: "click", at: 0.5 }], wait: 0.6 });
  const compCircle = (id, C, r, a0, D, color) => ({ show: circ(id, C, r, { from: a0, dur: D, color: color || "#ce93d8", sfx: "compass" }), tween: { id: "cpx", ang: a0 + 360, dur: D }, wait: D + 0.1 });
  const compOut = () => ({ anim: { do: "move", id: "cpx", x: 2300, y: -400, scale: 0.4, dur: 0.6, sfx: false }, sfx: [{ name: "whoosh" }], wait: 0.6 });
  // mô phỏng 1: tiếp tuyến tại A
  const S1O = [1100, 420], S1R = 170, u1 = [Math.cos(rd(-40)), Math.sin(rd(-40))], v1 = [-u1[1], u1[0]];
  const S1A = [S1O[0] + S1R * u1[0], S1O[1] + S1R * u1[1]], S1X = [S1O[0] + 280 * u1[0], S1O[1] + 280 * u1[1]];
  const S1d1 = [S1A[0] - 230 * v1[0], S1A[1] - 230 * v1[1]], S1d2 = [S1A[0] + 230 * v1[0], S1A[1] + 230 * v1[1]];
  // mô phỏng 2: hai tiếp tuyến từ M (O tại gốc, I là trung điểm OM, đường tròn (I; IO) cắt (O) tại A, B)
  const S2O = [930, 420], S2R = 150, S2M = [1480, 420], S2I = [(S2O[0] + S2M[0]) / 2, 420], S2d = (S2M[0] - S2O[0]) / 2;
  const s2x = (S2R * S2R) / (2 * S2d), s2y = Math.sqrt(S2R * S2R - s2x * s2x);
  const S2A = [S2O[0] + s2x, 420 - s2y], S2B = [S2O[0] + s2x, 420 + s2y];
  const KR = 340, ky = Math.sqrt(KR * KR - S2d * S2d), K1 = [S2I[0], 420 - ky], K2 = [S2I[0], 420 + ky];
  const extend = (P, Q, k) => [P[0] + (Q[0] - P[0]) * k, P[1] + (Q[1] - P[1]) * k];

  window.FILM = {
    title: "Tiếp tuyến Challenge",
    subtitle: "Toán 9 · Bài 16. Tiếp tuyến và hai tiếp tuyến cắt nhau",
    file: "tiep-tuyen-challenge",
    watermark: "Lớp Toán Thầy Chung",
    music: "action",
    subSize: 66,
    bubbles: false,
    cast: CAST,
    scenes: [
      // =============== 0. MỞ MÀN HOÀNH TRÁNG ===============
      { bg: "city", trans: "iris",
        cast: only({ thay: { x: 960, y: -400, pose: "idle", face: "happy" }, bin: { x: 300, pose: "idle", face: "happy" }, na: { x: 1500, pose: "idle", face: "happy", flip: true }, com: { x: 1660, pose: "idle", face: "happy", flip: true } }),
        beats: [
          { title: { text: "TIẾP TUYẾN CHALLENGE", sub: "Phim siêu hài · Toán 9 · Lớp Toán Thầy Chung", dur: 3.2, bgColor: "rgba(10,12,30,.94)", color: GOLD, subColor: "#cfd8dc" }, sfx: [{ name: "boom", vol: 0.8 }, { name: "action", at: 0.4, vol: 0.7 }] },
          mix({ who: "ke", say: "Chiều thứ Sáu. Cả trường đang chờ... một người đàn ông... đẹp trai đến mức... phạm luật!", sub: "Chiều thứ Sáu. Cả trường chờ một người… đẹp trai đến mức phạm luật!" }, TT([[1, "bin"], [56, "na"], [9, "com"]])),
          mix(A(2, "thay", { to: 960 }), { tween: { id: "thay", y: 960, dur: 1.0 } }),
          A(3, "thay"),
          mix(A(1, "thay"), T(98, "thay"), { who: "thay", say: "Ai gọi... Thầy Chung đẹp zai?", sub: "Ai gọi… Thầy Chung đẹp zai?" }),
          mix(T(73, "thay", { b: { tween: { id: "thay", shades: true, dur: 0.2 } } }), T(72, "thay"), { sfx: [{ name: "shimmer" }, { name: "click", at: 0.3 }], wait: 1.4 }),
          mix({ who: "na", say: "Thầy đỉnh nóc... kịch trần... bay phấp phới!", sub: "Thầy đỉnh nóc, kịch trần, bay phấp phới!" }, T(10, "na"), T(29, "com"), T(58, "bin")),
          mix(T(71, "thay"), { move: { who: "thay", to: 1150, dur: 1.4, style: "walk" }, tween: { id: "thay", shades: false, dur: 0.1 }, sfx: [{ name: "magic", vol: 0.4 }], wait: 1.5 })
        ] },

      // =============== 1. SÂN TRƯỜNG: THỬ THÁCH VÒNG HULA HOOP ===============
      { bg: "park", trans: "wipe",
        cast: only({ thay: { x: 2200, pose: "idle", face: "happy", flip: true }, bin: { x: 260, pose: "idle", face: "happy" }, na: { x: 1480, pose: "idle", face: "happy", flip: true }, com: { x: 1660, pose: "idle", face: "happy", flip: true } }),
        items: [{ id: "hoop", type: "circ", x: 900, y: 600, r: 200, color: "#ff4081", width: 14 }],
        beats: [
          mix({ who: "com", say: "Xin chào cả nhà, Cốm đây! Trend hot nhất tuần: lướt qua vòng tròn, chỉ được chạm... đúng một điểm! Gét gô!", sub: "Trend hot: lướt qua vòng tròn, chỉ chạm ĐÚNG MỘT điểm! Gét gô!" }, T(94, "com"), T(2, "na")),
          mix(T(55, "com"), { who: "com", say: "Ba... hai... một... Diễn!", sub: "Ba… hai… một… Diễn!" }),
          mix({ who: "bin", say: "Dễ như ăn kẹo! Báo thủ lớp chín A ra tay!", sub: "Dễ như ăn kẹo! Báo thủ lớp 9A ra tay!" }, T(14, "bin"), T(13, "na")),
          mix(T(16, "bin"), A(4, "bin", { to: 760 })),
          mix(T(17, "bin"), A(6, "bin", { to: 900 }), { fx: [{ type: "hit", x: 720, y: 600, at: 0.8, text: "CẮT 1!" }, { type: "hit", x: 1080, y: 600, at: 1.0, text: "CẮT 2!" }] }),
          mix(T(49, "bin"), T(18, "bin"), { who: "bin", say: "Ét o ét! Ét o ét! Vòng kẹt cổ rồi!", sub: "Ét o ét! Ét o ét! Vòng kẹt cổ rồi!", sfx: [{ name: "boing" }, { name: "laugh", at: 1.2, vol: 0.7 }], tween: { id: "hoop", x: 900, y: 640, dur: 0.3 } }),
          mix(T(19, "bin"), { sfx: [{ name: "fall" }], shake: { amp: 10, dur: 0.3 }, wait: 1.0 }),
          mix({ who: "na", say: "Ối dồi ôi! Cậu chạm vòng ở HAI điểm... lại còn kẹt cổ nữa! Hết cứu!", sub: "Ối dồi ôi! Cậu chạm vòng ở HAI điểm, lại còn kẹt cổ! Hết cứu!" }, T(12, "na"), T(57, "com")),
          mix({ who: "com", say: "Clip này mà đăng lên chắc... còn cái nịt view!", sub: "Clip này đăng lên chắc… còn cái nịt view!" }, T(30, "com")),
          mix(A(97, "thay"), T(15, "thay"), { move: { who: "thay", to: 1240, dur: 2.0, style: "walk" }, fx: [{ type: "aura", on: "thay", part: "chest", color: "#fff59d", dur: 2.0 }] }),
          mix({ who: "thay", say: "Để thầy. Đẹp trai... phải đi đúng đường!", sub: "Để thầy. Đẹp trai… phải đi đúng đường!" }, T(98, "thay")),
          mix(T(31, "thay"), A(55, "thay", { to: 1250 }), { tween: { id: "hoop", x: 900, y: 600, dur: 0.2 }, act: { bin: { x: 520, pose: "dizzy" } } }),
          mix(T(80, "thay"), T(37, "thay"), { show: { id: "c1", type: "circ", x: 900, y: 600, r: 200, color: GOLD, width: 8, from: -90, anim: "create", dur: 1.4, sfx: "compass", z: 4 }, wait: 1.5 }),
          mix(A(91, "thay"), { who: "thay", say: "Tiếp... Tuyến... Chưởng!", sub: "TIẾP TUYẾN CHƯỞNG!" }),
          mix(A(93, "thay", { dir: -1, x2: 300, y2: 400 }), T(41, "thay"), { show: [{ id: "tt", type: "seg", x: 0, y: 0, x1: 1400, y1: 400, x2: 400, y2: 400, color: "#4fc3f7", width: 8, anim: "create", dur: 0.6, sfx: false, z: 5 }, { id: "tpA", type: "dot", x: 900, y: 400, r: 14, color: GOLD, label: "A", size: 60, at: 0.6, sfx: "ding", z: 6 }],
            fx: [{ type: "hit", x: 900, y: 400, at: 0.6, text: "TING!", color: GOLD }] }),
          mix({ who: "thay", say: "Đường thẳng chỉ có MỘT điểm chung với đường tròn... gọi là tiếp tuyến. Điểm chung ấy... là tiếp điểm.", sub: "Đường thẳng chỉ có MỘT điểm chung với đường tròn: TIẾP TUYẾN. Điểm chung: TIẾP ĐIỂM." }, T(3, "thay"),
            { show: [{ id: "lb1", type: "text", text: "tiếp tuyến", x: 1500, y: 380, size: 64, color: "#4fc3f7", anim: "write", dur: 0.8, at: 0.8, sfx: "type", z: 6 }, { id: "lb2", type: "text", text: "tiếp điểm", x: 900, y: 340, size: 60, color: GOLD, anim: "write", dur: 0.8, at: 3.4, sfx: "type", z: 6 }],
              anim: [box("lb1", 2.2), box("lb2", 4.6)] }),
          mix(T(96, "na"), T(58, "com"), T(60, "bin"), { who: "bin", say: "Ủa alo? Thế còn em là gì ạ?", sub: "Ủa alo? Thế còn em là gì ạ?" }),
          mix({ who: "thay", say: "Em là đường thẳng CẮT đường tròn tại hai điểm... và cắt luôn cả hy vọng lên xu hướng!", sub: "Em CẮT đường tròn tại hai điểm… và cắt luôn hy vọng lên xu hướng!" }, T(28, "thay"), T(57, "na"), { sfx: [{ name: "laugh", at: 4.0, vol: 0.7 }] })
        ] },

      // =============== 2. LỚP HỌC: TIẾP TUYẾN VUÔNG GÓC VỚI BÁN KÍNH ===============
      { bg: "classroom", trans: "iris",
        cast: only({ thay: { x: 300, pose: "idle", face: "happy" }, bin: { x: 1450, pose: "sit", face: "happy", flip: true }, na: { x: 1650, pose: "sit", face: "happy", flip: true }, com: { x: 1820, pose: "sit", face: "happy", flip: true }, tuyen: { x: -300, pose: "idle", face: "happy" } }),
        items: [{ id: "mt", type: "moto", x: -300, y: 960, color: "#43a047", box: true, z: 2 }],
        beats: [
          mix(T(23, "bin"), T(23, "na"), T(23, "com"), { who: "na", say: "Cả lớp... chào thầy ạ!", sub: "Cả lớp chào thầy ạ!" }),
          mix(T(24, "thay"), T(20, "bin"), T(21, "na"), T(20, "com"), { who: "thay", say: "Chào các em! Hôm nay học tiếp tuyến... kiểu đỉnh nóc!", sub: "Chào các em! Hôm nay học tiếp tuyến kiểu đỉnh nóc!" }),
          mix(A(71, "tuyen", { x: 700, moto: "mt" }), { tween: { id: "tuyen", x: 700, y: 860, dur: 1.0 } }, { sfx: [{ name: "bell", vol: 0.4 }] }),
          mix(A(72, "tuyen", { moto: "mt" }), { who: "tuyen", say: "Giao hàng đây! Anh tên Tuyến... giao hàng chỉ chạm cổng ĐÚNG MỘT LẦN rồi đi, khum dừng lâu!", sub: "Giao hàng! Anh Tuyến chỉ chạm cổng ĐÚNG MỘT LẦN rồi đi, khum dừng lâu!" }, T(9, "bin"), T(10, "com")),
          mix(T(13, "thay"), T(5, "thay"), { show: [panel("Tiếp tuyến ⊥ bán kính"), circ("e1", O, R), dot("eO", O, "O", "left", 1.2, GOLD)], who: "thay", say: "Đúng tinh thần tiếp tuyến! Cả lớp nhìn hình nào.", sub: "Đúng tinh thần tiếp tuyến! Cả lớp nhìn hình nào." }),
          mix(T(6, "thay"), T(4, "thay"), { show: [dot("eA", Aq, "A", "right", 0.2), seg("eOA", O, Aq, { color: BLUE }), seg("ed", dL, dR, { at: 0.8, dur: 0.9, color: "#4fc3f7", sfx: "slide" }), txt("edl", "d", dR[0] + 30, dR[1] - 20, { size: 60, color: "#4fc3f7", at: 1.6 })], wait: 2.2 }),
          mix(T(3, "thay"), { who: "thay", say: "d là tiếp tuyến của đường tròn O tại A. Đo góc giữa d và bán kính O A xem!", sub: "d là tiếp tuyến của (O) tại A. Đo góc giữa d và bán kính OA!" }),
          mix(T(32, "bin"), A(12, "bin", { from: 1400, to: 1240 }), { who: "bin", say: "Để em! Phóng ê-ke... phập!", sub: "Để em! Phóng ê-ke… PHẬP!", show: rmark("er", Aq, dR, O, 0.7), fx: [{ type: "hit", x: Aq[0] + 30, y: Aq[1] + 30, at: 0.6, text: "PHẬP!" }] }),
          mix(T(42, "na"), { who: "na", say: "Vuông góc! Chín mươi độ... tròn trịa luôn ạ!", sub: "Vuông góc! 90° tròn trịa luôn ạ!" }),
          mix(T(79, "na"), { show: { id: "perp", type: "text", screen: true, text: "\\perp", x: 1700, y: 150, size: 110, color: RED, sfx: "pop", z: 9 }, anim: { do: "move", id: "perp", x: PX - 10, y: 668, dur: 0.9, at: 0.3, sfx: "whoosh" }, sfx: [{ name: "click", at: 1.2 }], wait: 1.4 }),
          mix(T(64, "thay"), T(91, "thay"), A(26, "thay", { dir: 1, target: "bin" }), { who: "thay", say: "Vuông... Góc... Chưởng! Định lí: nếu một đường thẳng là tiếp tuyến của đường tròn... thì nó vuông góc với bán kính đi qua tiếp điểm!", sub: "Tiếp tuyến ⊥ bán kính đi qua tiếp điểm!",
            act: { bin: { pose: "sit" } }, show: card("k1", "d tiếp xúc (O) tại A  ⇒  d \\perp OA", 668), anim: [pop("k1", 3.0), box("k1", 5.0)], hide: "perp", wait: 6.5 }),
          mix(T(11, "na"), T(53, "com"), T(61, "bin"), { who: "bin", say: "Vậy anh Tuyến lúc nào cũng... vuông với bán kính hả anh?", sub: "Vậy anh Tuyến lúc nào cũng “vuông” với bán kính hả anh?" }),
          mix(A(74, "tuyen", { moto: "mt" }), { who: "tuyen", say: "Chuẩn! Giao hàng thẳng góc... khum lệch một độ! Năm sao nha!", sub: "Chuẩn! Giao hàng thẳng góc, khum lệch 1 độ! Năm sao nha!" }),
          mix(A(73, "tuyen", { x: 2300, ox: 1100, moto: "mt" }), { tween: [{ id: "mt", y: 960, rot: 0, dur: 0.3 }], hide: wipe(), sfx: [{ name: "laugh", at: 0.6, vol: 0.5 }] })
        ] },

      // =============== 3. DẤU HIỆU NHẬN BIẾT TIẾP TUYẾN ===============
      { bg: "classroom", trans: "flash",
        cast: only({ thay: { x: 280, pose: "idle", face: "happy" }, bin: { x: 470, pose: "idle", face: "happy" }, na: { x: 1650, pose: "sit", face: "happy", flip: true }, com: { x: 1820, pose: "sit", face: "happy", flip: true } }),
        items: [{ id: "wl", type: "wall", x: 80, y: 960, w: 100, h: 620 }],
        beats: [
          mix(T(27, "thay"), { who: "thay", say: "Thử thách cho báo thủ: Bin, vẽ tiếp tuyến của đường tròn tại điểm B!", sub: "Thử thách: Bin, vẽ tiếp tuyến của (O) tại điểm B!", show: [panel("Dấu hiệu nhận biết tiếp tuyến"), circ("f1", O, R, { dur: 1.0 }), dot("fO", O, "O", "left", 0.8, GOLD), dot("fB", Bq, "B", "right", 1.0)] }),
          mix(T(8, "bin"), T(47, "bin"), { who: "bin", say: "Ờ... để em suy nghĩ... bí ý tưởng quá!", sub: "Ờ… để em suy nghĩ… bí ý tưởng quá!" }),
          mix(T(39, "bin"), { who: "bin", say: "Em vẽ hình vuông trước cho chắc!", sub: "Em vẽ hình vuông trước cho chắc!", show: reg({ id: "sq", type: "poly", screen: true, x: 0, y: 0, points: [[1600, 250], [1720, 250], [1720, 370], [1600, 370]], color: RED, width: 5, anim: "create", dur: 0.8, sfx: "pencil", z: 6 }) }),
          mix(T(40, "bin"), { show: [seg("ax1", [1560, 560], [1760, 560], { color: RED, dur: 0.5 }), seg("ax2", [1600, 600], [1600, 430], { color: RED, dur: 0.5, at: 0.5 })], wait: 1.2 }),
          mix(T(12, "thay"), T(14, "thay"), { who: "thay", say: "Bin! Hình vuông với trục toạ độ... liên quan gì?", sub: "Bin! Hình vuông với trục toạ độ… liên quan gì?" }),
          mix(T(38, "bin"), { who: "bin", say: "Thôi... kẻ bừa một đường!", sub: "Thôi… kẻ bừa một đường!", show: seg("fx1", [Bq[0] - 140, Bq[1] - 230], [Bq[0] + 60, Bq[1] + 200], { color: RED }) }),
          mix(T(45, "bin"), T(48, "bin"), { who: "com", say: "Ô dề... lại cắt hai điểm! Xu cà na quá Bin ơi!", sub: "Ô dề, lại cắt hai điểm! Xu cà na quá Bin ơi!", sfx: [{ name: "wrong" }], fx: [{ type: "text", x: 1500, y: 300, text: "SAI!", color: RED, dur: 1.2 }] }),
          mix(T(7, "na"), { who: "na", say: "Dùng ê-ke kìa! Kẻ bán kính O B trước... rồi dựng đường thẳng vuông góc với O B tại B!", sub: "Kẻ bán kính OB, rồi dựng đường thẳng ⊥ OB tại B!", hide: ["sq", "ax1", "ax2", "fx1"] }),
          mix(T(46, "bin"), { who: "bin", say: "À ra rồi! Xem báo thủ bay nhảy đây!", sub: "À ra rồi! Xem báo thủ bay nhảy đây!" }),
          A(41, "bin", { x: 150, y: 900 }),
          A(42, "bin", { y: 620 }),
          A(44, "bin", { y: 520 }),
          mix(A(43, "bin", { to: 700, y: 960 }), { tween: { id: "bin", y: 960, dur: 0.7 } }),
          mix(T(6, "bin"), A(58, "bin", { to: 1000 }), { show: seg("fOB", O, Bq, { color: BLUE, dur: 1.0, sfx: "slide" }), fx: [{ type: "text", x: 1000, y: 700, text: "CƯỠI THƯỚC!", color: GOLD, dur: 1.0 }] }),
          mix(T(32, "bin"), { show: [{ id: "ek", type: "poly", screen: true, x: Bq[0], y: Bq[1], points: [[0, 0], [0, -110], [110, 0]], color: "#01579b", width: 4, fill: "rgba(129,212,250,.6)", sfx: "click", z: 8 }], anim: { do: "move", id: "ek", rot: 90, dur: 0.5, at: 0.1, sfx: "whoosh" }, wait: 0.9 }),
          mix(T(41, "bin"), { show: [seg("fa", aT, aB, { color: "#4fc3f7", dur: 0.9, sfx: "slide" }), rmark("fr", Bq, aT, O, 0.9), txt("fal", "a", aT[0] + 40, aT[1] + 40, { size: 60, color: "#4fc3f7", at: 0.9 })], hide: "ek", fx: [{ type: "hit", x: Bq[0], y: Bq[1], at: 0.9, text: "TING!", color: GOLD }], wait: 1.6 }),
          mix(T(44, "na"), T(50, "com"), { who: "thay", say: "Dấu hiệu nhận biết: nếu một đường thẳng đi qua một điểm của đường tròn... và vuông góc với bán kính đi qua điểm đó... thì đường thẳng ấy là tiếp tuyến!", sub: "Đi qua điểm của (O) + ⊥ bán kính tại điểm đó ⇒ TIẾP TUYẾN", act: { thay: { pose: "explain" } } }),
          mix(T(35, "na"), T(33, "com"), { act: { na: { pose: "hold" }, com: { pose: "hold" } }, who: "na", say: "Ghép công thức nào Cốm!", sub: "Ghép công thức nào Cốm!",
            show: [txt("m1", "B \\in (O)", 1500, 140, { size: 66, color: GREEN, panel: true, anim: "grow", dur: 0.4, sfx: "pop" }), txt("m2", "a \\perp OB tại B", 1500, 230, { size: 66, color: GREEN, panel: true, anim: "grow", dur: 0.4, at: 0.3, sfx: "pop" })] }),
          mix(T(43, "na"), T(65, "com"), { anim: [{ do: "move", id: "m1", x: 1000, y: 668, dur: 0.8, sfx: "whoosh" }, { do: "move", id: "m2", x: 1330, y: 668, dur: 0.8, at: 0.4, sfx: "whoosh" }], sfx: [{ name: "click", at: 0.8 }, { name: "click", at: 1.2 }], wait: 1.4 }),
          mix({ show: txt("m3", "⇒  a là tiếp tuyến của (O)", PX, 770, { size: 70, color: GOLD, panel: true, dur: 1.2 }), anim: [box("m3", 1.4)], fx: [{ type: "confetti", x: 1270, y: 700, at: 1.2, dur: 1.4 }], wait: 5.0 }),
          mix(T(51, "bin"), T(52, "na"), T(52, "com"), { who: "bin", say: "Flex nhẹ: báo thủ đã vẽ được tiếp tuyến!", sub: "Flex nhẹ: báo thủ đã vẽ được tiếp tuyến!", hide: wipe().concat(["m1", "m2", "m3"]) })
        ] },

      // =============== A. LÍNH CÁT TUYẾN TẤN CÔNG (pha võ thuật) ===============
      { bg: "street", trans: "iris",
        cast: only({ thay: { x: 500, pose: "guard", face: "angry" }, bin: { x: 330, pose: "guard", face: "angry" }, na: { x: 180, pose: "guard", face: "angry" }, com: { x: 80, pose: "idle", face: "angry" }, tuyen: { x: 650, pose: "guard", face: "angry" },
          trum: { x: 1700, pose: "idle", face: "angry", flip: true }, l1: { x: 1200, pose: "guard", face: "angry", flip: true }, l2: { x: 1400, pose: "guard", face: "angry", flip: true } }),
        beats: [
          mix({ who: "trum", say: "Ha ha ha! Ta là Trùm Cát Tuyến! Ta sẽ CẮT mọi đường tròn... thành từng mảnh!", sub: "Ta là Trùm Cát Tuyến! Ta sẽ CẮT mọi đường tròn!", act: { trum: { pose: "victory" } } }, { fx: [{ type: "aura", on: "trum", part: "chest", color: RED, dur: 2.5 }], sfx: [{ name: "laugh", at: 3.0, vol: 0.7 }] }),
          mix({ who: "thay", say: "Lớp chín A... chiến!", sub: "Lớp 9A… CHIẾN!" }, A(8, "thay"), T(55, "na")),
          mix(A(9, "thay", { dir: 1 }), A(21, "l1"), { move: { who: "thay", to: 1000, dur: 0.3, style: "run" } }),
          mix(A(10, "thay", { dir: 1 }), { act: { l1: { pose: "hit", delay: 0.4 } } }),
          A(11, "thay"),
          mix(A(13, "com", { from: 160, to: 1380, target: "l2" })),
          mix(A(14, "com", { from: 160, to: 1380, target: "l2" })),
          mix(A(5, "na"), { show: [] }),
          mix(A(15, "tuyen"), { gap: 0 }),
          mix({ show: { id: "bm", type: "dot", x: 650, y: 600, r: 16, color: "#fff", sfx: false, z: 7 }, anim: { do: "move", id: "bm", x: 1300, y: 900, dur: 0.6, sfx: false }, act: { tuyen: { pose: "throw" } }, sfx: [{ name: "swish" }], tag: tg("H15"), wait: 0.6, gap: 0 }),
          mix(A(16, "tuyen", { x: 1300, y: 860 }), { hide: "bm", act: { l2: { pose: "dizzy", face: "sad" } } }),
          mix(A(17, "na", { to: 120, x: 260 })),
          mix(A(18, "bin", { to: 760, x: 560 })),
          mix(A(19, "thay", { dir: 1 })),
          mix(A(20, "thay", { target: "l1" })),
          mix(A(22, "bin", { target: "l2" }), { move: { who: "bin", to: 1290, dur: 0.4, style: "run" } }),
          mix(A(23, "bin", { target: "l2" })),
          mix({ act: { l2: { pose: "guard" } }, move: { who: "l2", to: 1450, dur: 0.4, style: "walk" }, wait: 0.5 }),
          mix(A(24, "na", { target: "l1" }), { move: { who: "na", to: 1000, dur: 0.6, style: "run" } }),
          A(25, "na", { target: "l1", dir: 1 }),
          mix(A(26, "thay", { target: "l2", dir: 1 }), { move: { who: "thay", to: 1300, dur: 0.3, style: "run" } }),
          A(27, "thay", { target: "l2" }),
          A(28, "tuyen", { target: "l1", dir: 1 }),
          mix(A(29, "bin", { target: "l1" })),
          A(30, "bin", { target: "l1", dir: 1 }),
          A(31, "na", { target: "l1" }),
          mix({ act: { l1: { pose: "guard" } }, wait: 0.4 }),
          A(32, "tuyen", { target: "l1" }),
          A(39, "tuyen", { target: "l1" }),
          A(33, "thay", { target: "l2", dir: 1 }),
          A(34, "thay", { target: "l2" }),
          mix({ act: { l2: { pose: "guard" } }, tween: { id: "l2", y: 960, dur: 0.1 }, wait: 0.4 }),
          A(35, "bin", { target: "l2" }),
          A(36, "bin", { target: "l2", dir: 1 }),
          A(37, "na", { target: "l2" }),
          mix(A(38, "thay", { target: "l1" }), { act: { l1: { pose: "lie", delay: 0.3 } } }),
          mix(A(65, "trum", { to: 2400 }), { who: "trum", say: "Hừ! Các ngươi chờ đấy... ta sẽ quay lại!", sub: "Hừ! Các ngươi chờ đấy… ta sẽ quay lại!", act: { l1: { x: -3000 }, l2: { x: -3000 } } }),
          mix(A(40, "thay", { target: "bin", x: 1300 }), { who: "bin", say: "Thầy ơi... em mỏi chân quá... cõng em với!", sub: "Thầy ơi… em mỏi chân, cõng em với!" }),
          mix({ who: "thay", say: "Báo thủ... nặng như... cát tuyến!", sub: "Báo thủ… nặng như… cát tuyến!", act: { thay: { pose: "tired" } }, tween: { id: "bin", y: 960, x: 1180, dur: 0.6 }, sfx: [{ name: "laugh", at: 2.0, vol: 0.6 }] })
        ] },

      // =============== 4. HAI TIẾP TUYẾN CẮT NHAU: CUỘC ĐUA GIAO HÀNG ===============
      { bg: "street", trans: "wipe",
        cast: only({ thay: { x: 1750, pose: "idle", face: "happy", flip: true }, bin: { x: 150, pose: "idle", face: "happy" }, com: { x: 300, pose: "idle", face: "happy" }, tuyen: { x: 470, pose: "idle", face: "happy" }, na: { x: 1600, pose: "idle", face: "happy", flip: true }, trum: HIDE }),
        items: [{ id: "car", type: "car", x: -600, y: 960, color: "#e53935", z: 2 }, { id: "mt2", type: "moto", x: -400, y: 960, color: "#ff9800", z: 2 }],
        beats: [
          mix({ who: "tuyen", say: "Đơn hàng cuối! Từ kho M giao tới hai nhà A và B. Hai con đường M A, M B đều là tiếp tuyến. Ai về trước?", sub: "Đơn cuối: từ kho M tới A và B. MA, MB đều là tiếp tuyến. Ai về trước?" }, T(26, "tuyen"), T(25, "tuyen")),
          mix(T(14, "bin"), { who: "bin", say: "Em đi đường M A!", sub: "Em đi đường MA!" }), mix(T(72, "com"), { who: "com", say: "Em đi đường M B! Ba... hai... một... Gét gô!", sub: "Em đi đường MB! 3… 2… 1… Gét gô!" }),
          mix(A(61, "bin", { to: 520 }), A(62, "com", { to: 560 })),
          mix(A(63, "bin", { to: 900, x: 760 })),
          mix(A(59, "com", { to: 900, x: 780 })),
          mix(A(60, "bin", { to: 1150, x: 1020 })),
          mix(A(51, "com", { to: 1180 }), { show: { id: "gap", type: "box", x: 1050, y: 990, w: 120, h: 60, color: "#3e2723", label: "", sfx: false, z: 1 } }),
          mix(A(52, "bin", { to: 1400 })),
          mix(A(53, "com", { to: 1420 })),
          mix({ act: { bin: { pose: "cheer" }, com: { pose: "cheer" } }, fx: [{ type: "text", x: 1410, y: 420, text: "HOÀ!!", color: GOLD, dur: 1.4 }], sfx: [{ name: "bell" }, { name: "applause", at: 0.3, vol: 0.6 }], tag: tg("T29"), wait: 1.4 }),
          mix({ who: "com", say: "Ủa alo? Sao hoà hoài vậy?", sub: "Ủa alo? Sao hoà hoài vậy?" }, T(30, "com"), T(70, "bin")),
          // ——— rượt đuổi: Trùm quay lại cướp đơn hàng ———
          mix({ who: "trum", say: "Đơn hàng... là của ta!", sub: "Đơn hàng… là của ta!", act: { trum: { x: 400, pose: "idle", face: "angry" } } }, A(64, "trum", { to: 1000 })),
          mix(A(66, "tuyen", { to: 700, target: "trum" }), { act: { trum: { x: 1000 } } }),
          mix(A(75, "thay", { x: 400, car: "car" }), { tween: { id: "thay", x: 400, y: 880, dur: 1.0 }, act: { thay: { flip: false } } }),
          mix(A(76, "thay", { x: 900, car: "car" }), { tween: { id: "trum", x: 1500, dur: 1.2 } }),
          mix(A(77, "thay", { cx: 1150, car: "car" })),
          mix(A(78, "thay", { x: 1300, fx: 1250, car: "car" })),
          mix(A(79, "thay", { x: 1500, car: "car" })),
          mix(A(68, "na", { to: 1250 }), { act: { na: { x: 1100 } } }),
          mix(A(69, "bin", { x: 1450, y: 860 })),
          mix(A(70, "bin", { x: 1700, car: "car" }), { tween: { id: "thay", x: 1700, dur: 1.0 } }),
          mix(A(80, "thay", { to: 1820 }), A(80, "bin", { to: 1640 })),
          mix(A(26, "thay", { target: "trum", dir: -1 }), { act: { trum: { x: 1720, flip: true } } }),
          mix(A(65, "trum", { to: -400 }), { who: "trum", say: "Lần này ta lên trời... cho các ngươi khỏi đuổi!", sub: "Lần này ta lên trời… cho các ngươi khỏi đuổi!" }),
          // ——— bài học hai tiếp tuyến ———
          mix({ hide: ["car", "mt2", "gap"], act: { thay: { x: 330, y: 960, pose: "idle", flip: false }, bin: { x: 150, y: 960, pose: "idle", flip: false }, na: { x: 480, y: 960, pose: "idle", flip: false }, com: { x: 70, y: 960, flip: false }, tuyen: { x: 600, flip: false } },
            show: [panel("Tính chất hai tiếp tuyến cắt nhau"), circ("g1", O4, R4, { dur: 1.0 }), dot("gO", O4, "O", "left", 0.6, GOLD), dot("gM", M4, "M", "right", 0.9)], who: "thay", say: "Vì sao hoà? Xem hình!", sub: "Vì sao hoà? Xem hình!" }),
          mix(A(91, "thay"), A(94, ["thay", "na"], { x2: 1400, y2: 380 }), { show: [seg("gMA", M4, A4, { at: 0.5, color: "#4fc3f7" }), seg("gMB", M4, B4, { at: 0.5, color: "#4fc3f7" }), dot("gA", A4, "A", "left", 1.1), dot("gB", B4, "B", "left", 1.1)],
            fx: [{ type: "text", x: 1150, y: 260, at: 1.0, text: "TING! TING!", color: GOLD }], who: "thay", say: "Song... Tiếp Tuyến... Chưởng!", sub: "SONG TIẾP TUYẾN CHƯỞNG!" }),
          mix(T(63, "thay"), { show: [seg("gOA", O4, A4, { color: BLUE, dur: 0.5 }), seg("gOB", O4, B4, { color: BLUE, dur: 0.5, at: 0.3 }), rmark("gr1", A4, O4, M4, 0.7), rmark("gr2", B4, O4, M4, 0.9), seg("gOM", O4, M4, { dash: true, color: "#bdbdbd", dur: 0.6, at: 1.0 })],
            who: "thay", say: "Xét hai tam giác vuông O A M và O B M: O A bằng O B vì là bán kính, O M là cạnh chung.", sub: "ΔOAM, ΔOBM vuông: OA = OB (bán kính), OM chung." }),
          mix(T(86, "na"), T(86, "bin"), { who: "na", say: "Cạnh huyền... cạnh góc vuông! Nên tam giác O A M bằng tam giác O B M!", sub: "Cạnh huyền – cạnh góc vuông ⇒ ΔOAM = ΔOBM!",
            show: reg({ id: "flipT", type: "poly", screen: true, x: 0, y: 0, points: [O4, A4, M4], color: GREEN, width: 5, fill: "rgba(126,231,135,.35)", sfx: "pop", z: 6 }) }),
          mix({ tween: { id: "flipT", points: [O4, B4, M4], dur: 0.8 }, anim: [], fx: [{ type: "text", x: 1150, y: 560, at: 0.8, text: "KHÍT!", color: GREEN, dur: 1.0 }], sfx: [{ name: "whoosh" }, { name: "ding", at: 0.8 }], tag: tg("T93"), act: { na: { pose: "hold", hold: "pyramid" } }, wait: 1.4 }),
          mix(T(87, "na"), T(87, "bin"), T(87, "com"), T(88, "bin"), T(34, "tuyen"), { who: "thay", say: "Tính chất hai tiếp tuyến cắt nhau: M A bằng M B. M O là tia phân giác của góc A M B. O M là tia phân giác của góc A O B.", sub: "Tính chất hai tiếp tuyến cắt nhau: 3 ý quan trọng!",
            show: [txt("p1", "1) MA = MB", 760, 575, { size: 58, color: GOLD, align: "left", at: 0.3 }), txt("p2", "2) MO là tia phân giác của \\hat{AMB}", 760, 645, { size: 58, color: GOLD, align: "left", at: 3.0 }), txt("p3", "3) OM là tia phân giác của \\hat{AOB}", 760, 715, { size: 58, color: GOLD, align: "left", at: 6.4 })],
            anim: [box("p1", 1.4), box("p2", 4.8), box("p3", 8.2)], wait: 10 }),
          mix(T(89, "bin"), T(89, "com"), { who: "bin", say: "Ba điều trong một tính chất! Combo khuyến mãi... đỉnh nóc!", sub: "Ba điều trong một tính chất! Combo khuyến mãi đỉnh nóc!" }),
          mix(T(64, "thay"), { who: "thay", say: "Tính thử: bán kính ba xăng-ti-mét, O M bằng năm. Theo định lí Py-ta-go: M A bằng căn của O M bình phương trừ O A bình phương... bằng bốn!", sub: "MA = \\sqrt{OM^2 − OA^2} = \\sqrt{5^2 − 3^2} = 4 (cm)",
            hide: ["p1", "p2", "p3"], show: [txt("q1", "MA = \\sqrt{OM^2 − OA^2}", PX, 620, { size: 66, at: 0.3 }), { id: "n5", type: "text", screen: true, text: "5", x: 1700, y: 120, size: 90, color: RED, at: 3.0, sfx: "pop", z: 9 }, { id: "n3", type: "text", screen: true, text: "3", x: 1780, y: 120, size: 90, color: RED, at: 3.2, sfx: "pop", z: 9 }],
            anim: [{ do: "move", id: "n5", x: 1290, y: 620, at: 3.6, dur: 0.7, sfx: "whoosh" }, { do: "move", id: "n3", x: 1430, y: 620, at: 4.0, dur: 0.7, sfx: "whoosh" }, { do: "fadeout", id: "n5", at: 4.8, dur: 0.2, sfx: false }, { do: "fadeout", id: "n3", at: 4.8, dur: 0.2, sfx: false },
              { do: "transform", id: "q1", to: { text: "MA = \\sqrt{5^2 − 3^2} = \\sqrt{16} = 4 (cm)" }, at: 5.0, dur: 0.8 }, box("q1", 6.2)], wait: 8 }),
          mix(T(90, "tuyen"), T(90, "thay"), T(53, "na"), { who: "tuyen", say: "Hai nhà, quãng đường bằng nhau... phí ship cũng bằng nhau luôn! Năm sao nha!", sub: "Hai nhà, quãng đường bằng nhau, phí ship bằng nhau! Năm sao nha!" }),
          mix(T(75, "bin"), T(74, "com"), { who: "com", say: "Suỵt... bí mật bật mí: Trùm Cát Tuyến... đang trốn trên trời!", sub: "Suỵt… bí mật: Trùm Cát Tuyến đang trốn trên trời!", hide: wipe().concat(["q1", "flipT"]) }),
          mix(T(76, "na"), T(77, "bin", { a: { hat: "cowboy", hatColor: "#6d4c41" } }), { who: "bin", say: "Thám tử báo thủ... vào cuộc!", sub: "Thám tử báo thủ… vào cuộc!" })
        ] },

      // =============== 4b. MÔ PHỎNG DỰNG HÌNH: TIẾP TUYẾN TẠI ĐIỂM · HAI TIẾP TUYẾN CẮT NHAU ===============
      { bg: "classroom", trans: "iris",
        cast: only({ thay: { x: 230, pose: "idle", face: "happy" }, bin: { x: 420, pose: "idle", face: "happy" }, na: { x: 560, pose: "idle", face: "happy" } }),
        beats: [
          mix(T(91, "thay"), { who: "thay", say: "Giờ thầy mô phỏng dựng hình bằng dụng cụ thật. Thứ nhất: dựng tiếp tuyến tại một điểm A của đường tròn.", sub: "Mô phỏng 1: dựng tiếp tuyến tại điểm A của (O)",
            show: [panel("Mô phỏng 1 · Dựng tiếp tuyến tại điểm A")] }),
          mix(T(31, "thay"), compIn(S1O, S1R, -40), { show: dot("m1O", S1O, "O", "left", 0.7, GOLD) }),
          mix(T(80, "thay"), compCircle("m1c", S1O, S1R, -40, 1.6, GOLD), { show: dot("m1A", S1A, "A", "right", 1.6) }),
          compOut(),
          mix(T(6, "thay"), rulerIn(S1O, S1X), { who: "thay", say: "Bước một: dùng thước kẻ bán kính O A, kéo dài qua A.", sub: "Bước 1: kẻ bán kính OA (kéo dài qua A)" }),
          pencilDraw("m1oa", S1O, S1X, 1.0, { color: BLUE }),
          toolsOut(),
          mix(T(32, "bin"), { who: "bin", say: "Bước hai để em! Đặt ê-ke: một cạnh góc vuông nằm trên O A, đỉnh góc vuông đúng tại A!", sub: "Bước 2: đặt ê-ke, cạnh góc vuông trên OA, đỉnh vuông tại A",
            show: { id: "eke", type: "poly", screen: true, x: 0, y: 0, points: [S1A, [S1A[0] - 150 * u1[0], S1A[1] - 150 * u1[1]], [S1A[0] + 190 * v1[0], S1A[1] + 190 * v1[1]]], color: "#01579b", width: 4, fill: "rgba(129,212,250,.55)", fillAlpha: 1, at: 1.2, sfx: "click", z: 7 } }),
          mix(T(41, "na"), { who: "na", say: "Bước ba: kẻ đường thẳng d theo cạnh góc vuông còn lại của ê-ke!", sub: "Bước 3: kẻ đường thẳng d theo cạnh còn lại của ê-ke" }, pencilDraw("m1d", S1d1, S1d2, 1.2, { color: "#4fc3f7" })),
          mix({ hide: ["eke", "pcl"], show: [rmark("m1r", S1A, S1O, S1d2, 0.2), txt("m1dl", "d", S1d2[0] + 26, S1d2[1] + 10, { size: 62, color: "#4fc3f7", at: 0.3 })], fx: [{ type: "text", x: 1500, y: 260, text: "TING!", color: GOLD, dur: 1.0 }], sfx: [{ name: "ding" }], wait: 1.0 }),
          mix(T(64, "thay"), { who: "thay", say: "Vì d đi qua điểm A của đường tròn và vuông góc với bán kính O A tại A... nên d là tiếp tuyến!", sub: "A \\in (O), d \\perp OA tại A ⇒ d là tiếp tuyến",
            show: card("m1k", "A \\in (O),  d \\perp OA tại A  ⇒  d là tiếp tuyến", 690, { size: 64 }), anim: [box("m1k", 3.6)], wait: 6 }),
          mix(T(53, "bin"), { hide: wipe(), wait: 0.8 }),
          // ——— mô phỏng 2 ———
          mix(T(27, "thay"), { who: "thay", say: "Thứ hai: từ điểm M nằm ngoài đường tròn, dựng hai tiếp tuyến M A và M B.", sub: "Mô phỏng 2: từ M ngoài (O), dựng hai tiếp tuyến MA, MB",
            show: [panel("Mô phỏng 2 · Dựng hai tiếp tuyến từ điểm M"), circ("m2c", S2O, S2R, { dur: 1.0 }), dot("m2O", S2O, "O", "left", 0.8, GOLD), dot("m2M", S2M, "M", "right", 1.2)] }),
          mix(T(6, "thay"), rulerIn(S2O, S2M), { who: "thay", say: "Bước một: nối O với M.", sub: "Bước 1: nối OM" }),
          pencilDraw("m2om", S2O, S2M, 1.0, { color: "#bdbdbd" }),
          toolsOut(),
          mix(T(80, "na"), compIn(S2O, KR, -55), { who: "na", say: "Bước hai: dựng trung điểm I của O M bằng compa. Mở compa lớn hơn nửa O M, quay hai cung từ O và từ M.", sub: "Bước 2: dựng trung điểm I của OM bằng compa" }),
          compArc("k1", S2O, KR, -55, -25, 0.7), compArc("k2", S2O, KR, 25, 55, 0.7),
          compMv(S2M, KR, -155), compArc("k3", S2M, KR, -155, -125, 0.7), compArc("k4", S2M, KR, 125, 155, 0.7),
          compOut(),
          mix(rulerIn(K1, K2), { show: [dot("m2k1", K1, "", "right", 0.6, "#ce93d8"), dot("m2k2", K2, "", "right", 0.6, "#ce93d8")] }),
          pencilDraw("m2kk", K1, K2, 1.0, { color: "#ce93d8", dash: true }),
          mix(toolsOut(), { show: dot("m2I", S2I, "I", "right", 0.3, GREEN), fx: [{ type: "text", x: 1225, y: 470, text: "TRUNG ĐIỂM I!", color: GREEN, dur: 1.0 }] }),
          mix(T(31, "bin"), compIn(S2I, S2d, 180), { who: "bin", say: "Bước ba để em! Kim compa tại I, mở tới O... quay một vòng!", sub: "Bước 3: vẽ đường tròn tâm I, bán kính IO" }),
          compCircle("m2ci", S2I, S2d, 180, 2.2, "#ce93d8"),
          mix(compOut(), { show: [dot("m2A", S2A, "A", "left", 0.2), dot("m2B", S2B, "B", "left", 0.5)], anim: [{ do: "flash", id: "m2A", at: 0.3, dur: 0.6, sfx: "ding" }, { do: "flash", id: "m2B", at: 0.6, dur: 0.6, sfx: "ding" }], fx: [{ type: "text", x: 1000, y: 230, text: "CẮT (O) TẠI A, B!", color: GOLD, dur: 1.2 }], wait: 1.4 }),
          mix(T(41, "thay"), rulerIn(S2M, S2A), { who: "thay", say: "Bước bốn: kẻ M A và M B. Đó chính là hai tiếp tuyến!", sub: "Bước 4: kẻ MA, MB: hai tiếp tuyến cần dựng" }),
          pencilDraw("m2ma", S2M, extend(S2M, S2A, 1.25), 0.9, { color: "#4fc3f7" }),
          rulerMv(S2M, S2B),
          pencilDraw("m2mb", S2M, extend(S2M, S2B, 1.25), 0.9, { color: "#4fc3f7" }),
          mix(toolsOut(), { show: [seg("m2oa", S2O, S2A, { color: BLUE, dur: 0.4 }), seg("m2ob", S2O, S2B, { color: BLUE, dur: 0.4, at: 0.2 }), rmark("m2ra", S2A, S2O, S2M, 0.5), rmark("m2rb", S2B, S2O, S2M, 0.7)], sfx: [{ name: "tick", at: 0.5 }, { name: "tick", at: 0.7 }] }),
          mix(T(43, "na"), { who: "na", say: "Vì sao? Vì I A bằng I O bằng I M, nên tam giác O A M có trung tuyến A I bằng nửa O M... nên vuông tại A! Suy ra M A vuông góc với O A.", sub: "IA = IO = IM ⇒ ΔOAM vuông tại A ⇒ MA \\perp OA",
            show: card("m2k", "IA = IO = IM  ⇒  \\widehat{OAM} = 90°  ⇒  MA \\perp OA", 700, { size: 60 }), anim: [box("m2k", 5.0)], wait: 7 }),
          mix(T(96, "bin"), T(52, "na"), { who: "bin", say: "Wow! Dựng hình bằng dụng cụ... đỉnh nóc kịch trần!", sub: "Wow! Dựng hình bằng dụng cụ… đỉnh nóc kịch trần!", hide: wipe() })
        ] },

      // =============== B. TRUY ĐUỔI TRÊN KHÔNG ===============
      { bg: "city", trans: "iris",
        cast: only({ thay: { x: 300, pose: "idle", face: "angry" }, bin: { x: 520, pose: "idle", face: "angry" }, na: { x: 700, pose: "idle", face: "angry" }, com: { x: 140, pose: "idle", face: "happy" }, tuyen: { x: 860, pose: "idle", face: "happy" }, trum: { x: 1500, y: 300, pose: "fly", face: "angry", flip: true } }),
        items: [{ id: "rp", type: "rope", x: 1050, y: 80, len: 560, swing: -20 }, { id: "xa", type: "bar", x: 1300, y: 960, w: 260, h: 420 }, { id: "zl", type: "seg", x: 0, y: 0, x1: 300, y1: 300, x2: 1700, y2: 620, color: "#795548", width: 5 }, { id: "ld", type: "ladder", x: 1820, y: 960, h: 600 }],
        beats: [
          mix({ who: "trum", say: "Lên trời rồi! Bắt ta đi nếu dám!", sub: "Lên trời rồi! Bắt ta đi nếu dám!" }, A(89, "trum")),
          mix(A(81, "com", { x: 140 })),
          mix(A(82, "com", { x: 1400, y: 330 }), { fx: [{ type: "text", x: 1400, y: 250, text: "DRONE SOI ĐƯỜNG!", color: "#80deea", dur: 1.0 }] }),
          mix(A(45, "bin", { y: 700 }), { tween: { id: "bin", x: 1050, dur: 0.1 } }),
          mix(A(46, "bin", { x: 1300, y: 560, rope: "rp", swing: 25 })),
          mix(A(47, "bin"), { tween: { id: "bin", x: 1300, y: 640, dur: 0.1 } }),
          mix(A(50, "na", { y: 520 }), { act: { na: { x: 1820 } } }),
          mix(A(48, "thay", { x: 1600, y: 760 }), { tween: { id: "thay", x: 320, y: 440, dur: 0.01 } }),
          mix(A(49, "tuyen", { x: 1100, y: 300 })),
          mix(A(86, "thay", { x0: 1600, y0: 760, y: 360 })),
          mix(A(87, "thay", { x: 1250, y: 300, jp: "jpthay" })),
          mix(A(88, "thay", { target: "trum" })),
          mix(A(90, "trum", { x0: 2300, x: 1700 }), { who: "trum", say: "Trực thăng của ta tới rồi!", sub: "Trực thăng của ta tới rồi!" }),
          mix(A(83, "na", { x0: 1820, y0: 520, x: 1500, y: 960 })),
          mix(A(7, "na"), { hide: "pcna" }),
          mix(A(84, "com", { x: 600, y: 960 }), { tween: { id: "com", y: 300, x: 300, dur: 0.01 } }),
          mix(A(85, "tuyen", { x0: 1100, y0: 300, x: 900, y: 700 })),
          mix(A(67, "tuyen", { to: 1150 }), { tween: { id: "tuyen", y: 700, dur: 0.1 }, hide: "gltuyen" }),
          mix(A(54, "bin", { x: 1500, y: 500 })),
          mix(A(56, "bin", { to: 1200 }), { tween: { id: "bin", y: 960, dur: 1.3 } }),
          mix(A(57, "bin", { to: 1000 })),
          mix({ who: "trum", say: "Không! Trực thăng hết xăng rồi!", sub: "Không! Trực thăng hết xăng rồi!", anim: { do: "move", id: "hc", x: 2600, y: 100, dur: 1.4, sfx: false }, tween: { id: "trum", x: 1700, y: 960, dur: 1.0 }, act: { trum: { pose: "dizzy" } }, sfx: [{ name: "fall", at: 1.0 }, { name: "laugh", at: 1.4, vol: 0.6 }] })
        ] },

      // =============== 5a. CÂU ĐỐ NHANH ===============
      { bg: "classroom", trans: "iris",
        cast: only({ thay: { x: 120, pose: "idle", face: "happy" }, bin: { x: 270, pose: "idle", face: "happy" }, na: { x: 390, pose: "idle", face: "happy" }, com: { x: 505, pose: "idle", face: "happy" }, tuyen: { x: 615, pose: "sit", face: "happy" } }),
        beats: [
          mix(T(66, "thay"), T(67, "thay"), T(59, "tuyen"), T(36, "bin", { a: { pose: "write", hold: "notebook" } }), { who: "thay", say: "Câu đố nhanh! M A, M B là hai tiếp tuyến cắt nhau tại M, góc A M B bằng sáu mươi độ. Tính góc A M O.", sub: "MA, MB là hai tiếp tuyến cắt nhau tại M, \\hat{AMB} = 60°. Tính \\hat{AMO}.",
            show: [panel("Câu đố nhanh"), circ("h1", O4, R4, { dur: 0.8 }), dot("hO", O4, "O", "left", 0.4, GOLD), dot("hM", M4, "M", "right", 0.6), seg("hMA", M4, A4, { at: 0.8, color: "#4fc3f7" }), seg("hMB", M4, B4, { at: 0.8, color: "#4fc3f7" }), seg("hMO", M4, O4, { at: 1.2, dash: true, color: "#bdbdbd" }),
              txt("h60", "60°", M4[0] - 80, M4[1] + 18, { size: 54, color: GOLD, at: 1.6 }), txt("hq", "A. 60°   B. 30°   C. 90°   D. 120°", PX, 690, { size: 64, at: 2.0 })] }),
          mix(T(69, "thay"), T(70, "na"), T(81, "com"), { sfx: [{ name: "tick" }, { name: "tick", at: 1 }, { name: "tick", at: 2 }], wait: 3.0 }),
          mix(T(82, "bin"), A(93, "bin", { dir: 1, x2: 1150, y2: 360, color: "#ff8a65" }), { who: "bin", say: "Em chọn A! Sáu mươi độ! Chưởng!", sub: "Em chọn A! 60°! CHƯỞNG!" }),
          mix({ act: { bin: { pose: "hit", snap: 0.08, face: "surprised" } }, fx: [{ type: "beam", x: 1150, y: 360, x2: 290, y2: 600, color: "#ff8a65", dur: 0.5 }, hit("bin", "BỐP!", 0.4, "head")], sfx: [{ name: "boing" }, { name: "wrong", at: 0.5 }], tag: tg("T45", "T78"), wait: 1.2 }),
          mix(T(83, "na"), T(84, "com"), T(85, "tuyen"), { who: "na", say: "M O là tia phân giác của góc A M B... nên góc A M O bằng sáu mươi chia hai... bằng ba mươi độ! Đáp án B!", sub: "MO là tia phân giác ⇒ \\hat{AMO} = 60° : 2 = 30°. Đáp án B!",
            show: [txt("h30a", "30°", M4[0] - 120, M4[1] - 40, { size: 52, color: GREEN, at: 3.2 }), txt("h30b", "30°", M4[0] - 120, M4[1] + 80, { size: 52, color: GREEN, at: 3.4 })], hide: "h60", fx: [{ type: "slash", x: M4[0] - 60, y: M4[1], r: 80, a0: 150, a1: 210, at: 2.8, dur: 0.6, color: GREEN }], sfx: [{ name: "swish", at: 2.8 }] }),
          mix(T(44, "na"), T(51, "na"), T(54, "com"), T(50, "tuyen"), { sfx: [{ name: "correct" }, { name: "applause", at: 0.3, vol: 0.6 }], fx: [{ type: "confetti", x: 1400, y: 400, dur: 1.6 }], wait: 1.6 }),
          mix(T(62, "com"), { who: "com", say: "Bonus: tứ giác O A M B có hai góc vuông, nên góc A O B bằng ba trăm sáu mươi trừ chín mươi, trừ chín mươi, trừ sáu mươi... bằng một trăm hai mươi độ!", sub: "\\hat{AOB} = 360° − 90° − 90° − 60° = 120°" }),
          mix(T(68, "thay"), T(22, "bin"), T(92, "na"), { who: "thay", say: "Chính xác! Cả lớp... đỉnh nóc kịch trần! Thu bài nào!", sub: "Chính xác! Cả lớp đỉnh nóc kịch trần! Thu bài nào!", hide: wipe() }),
          mix(A(98, "ke"), { act: { bin: { x: 330 }, na: { x: 450 }, com: { x: 560 } } })
        ] },

      // =============== 5b. TRẬN CUỐI TRÊN ĐỈNH NÚI ===============
      { bg: "mountain", trans: "iris",
        cast: only({ thay: { x: 320, pose: "guard", face: "angry" }, bin: { x: 500, pose: "guard", face: "angry" }, na: { x: 650, pose: "guard", face: "angry" }, com: { x: 160, pose: "guard", face: "angry" }, tuyen: { x: 800, pose: "guard", face: "angry" }, trum: { x: 1500, pose: "angry", face: "angry", flip: true } }),
        beats: [
          mix({ who: "trum", say: "Ta chưa thua! Cát Tuyến Đại Pháp... cắt nát mọi đường tròn!", sub: "Ta chưa thua! Cát Tuyến Đại Pháp!" }, A(96, "trum")),
          mix(A(92, "na"), A(92, "com"), { fx: [{ type: "beam", on: "trum", part: "chest", dx: -60, x2: 700, y2: 620, color: RED, dur: 1.0 }] }),
          mix(A(95, "thay", { cape: "#1e88e5" }), T(97, "thay"), { who: "thay", say: "Biến hình: Siêu anh hùng Toán!", sub: "Biến hình: SIÊU ANH HÙNG TOÁN!" }),
          mix(A(91, "bin"), A(91, "tuyen")),
          mix(A(97, "ke"), { act: { trum: { pose: "punch" } }, move: { who: "trum", to: 1300, dur: 2.0, style: "walk" } }),
          mix({ who: "thay", say: "Cả lớp... hợp lực! Tam... Hợp... Chưởng!", sub: "Cả lớp hợp lực: TAM HỢP CHƯỞNG!" }, T(99, "bin"), T(99, "na")),
          mix(A(94, ["thay", "bin", "na", "com", "tuyen"], { x2: 1300, y2: 620 }), { show: [{ id: "z1", type: "text", screen: true, text: "d \\perp OA", x: 960, y: 200, size: 80, color: GOLD, panel: true, anim: "grow", dur: 0.4, sfx: "ding", z: 9 }] }),
          mix(A(99, "thay", { target: "trum" }), { show: [{ id: "z2", type: "text", screen: true, text: "MA = MB", x: 960, y: 310, size: 80, color: GOLD, panel: true, anim: "grow", dur: 0.4, sfx: "ding", z: 9 }] }),
          mix({ who: "trum", say: "Ta không ngờ... tiếp tuyến... lại vuông góc với bán kính! Hu hu... cho ta học lại bài mười sáu!", sub: "Ta không ngờ tiếp tuyến lại ⊥ bán kính! Cho ta học lại Bài 16!", act: { trum: { pose: "kneel", face: "sad" } }, hide: ["z1", "z2"], sfx: [{ name: "laugh", at: 3.0, vol: 0.6 }] }),
          mix(A(100, ["thay", "bin", "na", "com", "tuyen"]), { banner: { text: "CHIẾN THẮNG!", tint: "#ff6f00", color: GOLD, dur: 2.4 } })
        ] },

      // =============== 6. TỔNG KẾT ===============
      { bg: "classroom", trans: "iris",
        cast: only({ thay: { x: 300, pose: "idle", face: "happy" }, bin: { x: 1300, pose: "idle", face: "happy", flip: true }, na: { x: 1480, pose: "idle", face: "happy", flip: true }, com: { x: 1650, pose: "idle", face: "happy", flip: true }, tuyen: { x: 1820, pose: "idle", face: "happy", flip: true }, trum: { x: 1100, pose: "sit", face: "happy", flip: true } }),
        beats: [
          mix(T(95, "thay"), T(91, "thay"), { who: "thay", say: "Tổng kết ba kiến thức: Một. Tiếp tuyến vuông góc với bán kính tại tiếp điểm.", sub: "1) Tiếp tuyến ⊥ bán kính tại tiếp điểm: d \\perp OA",
            show: [{ id: "sp", type: "panel", screen: true, x: 960, y: 330, w: 1840, h: 620, title: "★ TỔNG KẾT · TIẾP TUYẾN CỦA ĐƯỜNG TRÒN", titleColor: GOLD, size: 54, anim: "fadein", dur: 0.4, sfx: "shimmer", z: 8 },
              { id: "s1", type: "text", screen: true, text: "1) d tiếp xúc (O) tại A  ⇒  d \\perp OA", x: 90, y: 190, size: 66, color: WHITE, align: "left", anim: "write", dur: 1.2, at: 0.6, sfx: "type", z: 9 }], anim: box("s1", 2.4) }),
          mix(T(63, "thay"), { who: "thay", say: "Hai. Dấu hiệu: đường thẳng đi qua điểm A của đường tròn và vuông góc với O A tại A... thì là tiếp tuyến.", sub: "2) A \\in (O), d \\perp OA tại A ⇒ d là tiếp tuyến",
            show: { id: "s2", type: "text", screen: true, text: "2) A \\in (O), d \\perp OA tại A  ⇒  d là tiếp tuyến", x: 90, y: 300, size: 66, color: WHITE, align: "left", anim: "write", dur: 1.2, at: 0.3, sfx: "type", z: 9 }, anim: box("s2", 2.0) }),
          mix(T(64, "thay"), { who: "thay", say: "Ba. Hai tiếp tuyến cắt nhau tại M: M A bằng M B, M O là tia phân giác góc A M B, O M là tia phân giác góc A O B.", sub: "3) Hai tiếp tuyến cắt nhau tại M: MA = MB, …",
            show: [{ id: "s3", type: "text", screen: true, text: "3) Hai tiếp tuyến cắt nhau tại M:  MA = MB", x: 90, y: 410, size: 66, color: GOLD, align: "left", anim: "write", dur: 1.2, at: 0.3, sfx: "type", z: 9 },
              { id: "s4", type: "text", screen: true, text: "MO là tia phân giác của \\hat{AMB}, OM là tia phân giác của \\hat{AOB}", x: 150, y: 510, size: 60, color: GOLD, align: "left", anim: "write", dur: 1.2, at: 3.4, sfx: "type", z: 9 }], anim: [box("s3", 2.0), box("s4", 5.2)], wait: 8 }),
          mix(T(99, "bin"), T(99, "na"), T(99, "com"), T(99, "tuyen"), { who: "na", say: "Cả lớp đồng thanh: Tiếp tuyến... vuông góc bán kính!", sub: "Cả lớp đồng thanh: TIẾP TUYẾN VUÔNG GÓC BÁN KÍNH!", wait: 5 }),
          mix({ who: "com", say: "Clip này chắc chắn lên xu hướng! Gét gô!", sub: "Clip này chắc chắn lên xu hướng! Gét gô!" }, T(94, "com"), { hide: ["sp", "s1", "s2", "s3", "s4"] }),
          mix({ who: "bin", say: "Ét o ét! Vòng hula hoop lại kẹt cổ em rồi!", sub: "Ét o ét! Vòng lại kẹt cổ em rồi!", act: { bin: { pose: "panic", face: "surprised" } }, show: { id: "hp2", type: "circ", x: 1300, y: 620, r: 110, color: "#ff4081", width: 12, anim: "grow", dur: 0.3, sfx: "boing", z: 6 } }),
          mix({ who: "thay", say: "Học tiếp tuyến xong rồi... mà vẫn cắt vòng hả Bin?", sub: "Học tiếp tuyến xong rồi mà vẫn cắt vòng hả Bin?", act: { thay: { pose: "facepalm" } }, sfx: [{ name: "laugh", at: 2.6, vol: 0.8 }] }),
          mix(T(100, "thay"), T(24, "na"), T(24, "com"), T(2, "tuyen"), { title: { text: "Lớp Toán Thầy Chung", sub: "Âm thanh: TiengDong.com · Giọng: Microsoft Edge", dur: 5.5, bgColor: "rgba(10,12,30,.92)", color: GOLD, subColor: "#cfd8dc" }, sfx: [{ name: "schoolbell", vol: 0.9 }, { name: "tada", at: 1.0, vol: 0.6 }], wait: 5.5 })
        ] }
    ]
  };
})();
