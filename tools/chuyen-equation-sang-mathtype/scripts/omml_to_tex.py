#!/usr/bin/env python3
"""Chuyển mọi công thức Equation (OMML) trong file Word .docx thành mã TeX
đặt trong dấu phân cách, để MathType (Convert Equations / Toggle TeX) đổi
thành công thức MathType.

Dùng:
  python omml_to_tex.py vao.docx -o ra.docx [--inline '$' '$'] [--display '$$' '$$']
                        [--list danh_sach.txt] [--only-list]
Chỉ dùng thư viện chuẩn của Python.
"""
import argparse
import re
import sys
import zipfile
from xml.dom import minidom

NS_M = "http://schemas.openxmlformats.org/officeDocument/2006/math"
NS_W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
NS_MC = "http://schemas.openxmlformats.org/markup-compatibility/2006"
PARTS = re.compile(r"^word/(document|header\d*|footer\d*|footnotes|endnotes|comments)\.xml$")

# ---------------- Bảng kí hiệu ----------------
SYM = {
    "×": r"\times ", "÷": r"\div ", "±": r"\pm ", "∓": r"\mp ", "⋅": r"\cdot ", "·": r"\cdot ", "∙": r"\cdot ",
    "∗": "*", "−": "-", "–": "-",
    "≤": r"\le ", "≥": r"\ge ", "⩽": r"\le ", "⩾": r"\ge ", "≠": r"\ne ", "≈": r"\approx ", "≡": r"\equiv ",
    "≅": r"\cong ", "∼": r"\sim ", "∽": r"\backsim ", "≃": r"\simeq ", "∝": r"\propto ", "≪": r"\ll ", "≫": r"\gg ",
    "∞": r"\infty ", "∂": r"\partial ", "∇": r"\nabla ", "∅": r"\varnothing ", "∈": r"\in ", "∉": r"\notin ", "∋": r"\ni ",
    "⊂": r"\subset ", "⊃": r"\supset ", "⊆": r"\subseteq ", "⊇": r"\supseteq ", "⊄": r"\not\subset ",
    "∪": r"\cup ", "∩": r"\cap ", "∖": r"\setminus ", "∀": r"\forall ", "∃": r"\exists ", "∄": r"\nexists ",
    "¬": r"\neg ", "∧": r"\wedge ", "∨": r"\vee ",
    "→": r"\to ", "←": r"\leftarrow ", "↔": r"\leftrightarrow ", "⇒": r"\Rightarrow ", "⇐": r"\Leftarrow ",
    "⇔": r"\Leftrightarrow ", "⟹": r"\Rightarrow ", "⟺": r"\Leftrightarrow ", "↦": r"\mapsto ",
    "↑": r"\uparrow ", "↓": r"\downarrow ",
    "∠": r"\angle ", "∡": r"\angle ", "⊥": r"\perp ", "∥": r"\parallel ", "∦": r"\nparallel ", "△": r"\triangle ",
    "▵": r"\triangle ", "∆": r"\Delta ", "□": r"\square ", "°": r"^\circ ", "∘": r"\circ ", "⊙": r"\odot ", "⊕": r"\oplus ",
    "…": r"\ldots ", "⋯": r"\cdots ", "⋮": r"\vdots ", "⋱": r"\ddots ", "′": "'", "″": "''", "‴": "'''", "∶": ":",
    "∣": "|", "‖": r"\| ", "⟨": r"\langle ", "⟩": r"\rangle ",
    "ℝ": r"\mathbb{R}", "ℕ": r"\mathbb{N}", "ℤ": r"\mathbb{Z}", "ℚ": r"\mathbb{Q}", "ℂ": r"\mathbb{C}", "ℎ": "h",
    "ℓ": r"\ell ", "∴": r"\therefore ", "∵": r"\because ", "ϕ": r"\phi ", "ϵ": r"\epsilon ", "ϑ": r"\vartheta ", "ς": r"\varsigma ",
    "{": r"\{", "}": r"\}", "%": r"\%", "#": r"\#", "$": r"\$", "_": r"\_", "&": "", "~": r"\sim ", "\\": r"\backslash ",
    "^": r"\wedge ",
    "\u2003": r"\quad ", "\u2002": r"\enspace ", "\u2009": r"\,", "\u200A": r"\,", "\u205F": r"\:", "\u2004": r"\;",
    "\u2005": r"\:", "\u00A0": "\\ ", "\u200B": "", "\u2061": "", "\u2062": "", "\u2063": "", "\u2064": "",
}
for c, n in zip("αβγδεζηθικλμνξοπρστυφχψω",
                ["alpha", "beta", "gamma", "delta", "varepsilon", "zeta", "eta", "theta", "iota", "kappa", "lambda", "mu",
                 "nu", "xi", "o", "pi", "rho", "sigma", "tau", "upsilon", "varphi", "chi", "psi", "omega"]):
    SYM[c] = "o" if n == "o" else "\\" + n + " "
for c, n in {"Γ": "Gamma", "Δ": "Delta", "Θ": "Theta", "Λ": "Lambda", "Ξ": "Xi", "Π": "Pi", "Σ": "Sigma",
             "Υ": "Upsilon", "Φ": "Phi", "Ψ": "Psi", "Ω": "Omega"}.items():
    SYM[c] = "\\" + n + " "
for c, l in zip("ΑΒΕΖΗΙΚΜΝΟΡΤΧ", "ABEZHIKMNOPTX"):
    SYM[c] = l

FUNCS = ["sin", "cos", "tan", "cot", "tg", "cotg", "sec", "csc", "arcsin", "arccos", "arctan", "arccot", "sinh", "cosh",
         "tanh", "coth", "log", "ln", "lg", "exp", "lim", "max", "min", "sup", "inf", "det", "gcd", "deg", "dim", "arg",
         "ker", "Pr"]
STDF = set(FUNCS) - {"tg", "cotg", "arccot"}
NARY = {"∑": r"\sum", "∏": r"\prod", "∐": r"\coprod", "∫": r"\int", "∬": r"\iint", "∭": r"\iiint", "∮": r"\oint",
        "⋃": r"\bigcup", "⋂": r"\bigcap", "⋁": r"\bigvee", "⋀": r"\bigwedge", "⨁": r"\bigoplus"}
DELIM = {"(": "(", ")": ")", "[": "[", "]": "]", "{": r"\{", "}": r"\}", "|": "|", "‖": r"\|", "⟨": r"\langle ",
         "⟩": r"\rangle ", "〈": r"\langle ", "〉": r"\rangle ", "⌊": r"\lfloor ", "⌋": r"\rfloor ", "⌈": r"\lceil ",
         "⌉": r"\rceil ", "": "."}
VN = re.compile("[À-ÃÈ-ÊÌÍÒ-ÕÙÚÝà-ãè-êìíò-õùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ]")


def norm_char(ch):
    cp = ord(ch)
    if 0x1D400 <= cp <= 0x1D6A3:
        i = (cp - 0x1D400) % 52
        return chr(65 + i) if i < 26 else chr(97 + i - 26)
    if 0x1D7CE <= cp <= 0x1D7FF:
        return str((cp - 0x1D7CE) % 10)
    return ch


def esc_text(s):
    return re.sub(r"[\\{}%$&#_^~]", lambda m: {"\\": r"\backslash ", "~": r"\sim "}.get(m.group(), "\\" + m.group()), s)


# ---------------- tiện ích DOM ----------------
def kids(el):
    return [n for n in el.childNodes if n.nodeType == n.ELEMENT_NODE]


def child(el, name):
    if el is None:
        return None
    for k in kids(el):
        if k.namespaceURI == NS_M and k.localName == name:
            return k
    return None


def prop(el, pr, name):
    c = child(child(el, pr), name)
    if c is None:
        return None
    return c.getAttributeNS(NS_M, "val") if c.hasAttributeNS(NS_M, "val") else "__on"


def on(v):
    return v is not None and v not in ("off", "0", "false")


def text_of(n):
    if n is None:
        return ""
    if n.nodeType == n.TEXT_NODE:
        return n.data
    return "".join(text_of(c) for c in n.childNodes)


def grp(s):
    s = s.strip()
    if re.fullmatch(r"[A-Za-z0-9]|\\[A-Za-z]+", s):
        return s
    return "{" + s + "}"


def seq(el):
    return "".join(node(k) for k in kids(el)) if el is not None else ""


E = seq


def func_name(n):
    return "\\" + n + " " if n in STDF else r"\operatorname{" + n + "}"


def conv_run(r):
    raw = ""
    for k in kids(r):
        if k.localName == "t":
            raw += text_of(k)
        elif k.localName == "tab":
            raw += " "
    raw = "".join(norm_char(c) for c in raw)
    if not raw:
        return ""
    rpr = child(r, "rPr")
    sty = prop(r, "rPr", "sty") if rpr is not None else None
    nor = rpr is not None and on(prop(r, "rPr", "nor"))
    word = raw.strip()
    if (nor or VN.search(raw) or (re.search(r"[A-Za-z]{2,}\s+[A-Za-z]", raw) and sty == "p")) and word not in FUNCS:
        return r"\text{" + esc_text(raw) + "}"
    if sty == "p" and word in FUNCS:
        return func_name(word)
    if sty == "p" and re.fullmatch(r"[A-Za-z]{2,}", word):
        return r"\mathrm{" + word + "}"
    scr = prop(r, "rPr", "scr") if rpr is not None else None
    if scr and scr != "roman" and re.fullmatch(r"[A-Za-z]+", word):
        cmd = {"double-struck": r"\mathbb", "script": r"\mathcal", "fraktur": r"\mathfrak",
               "sans-serif": r"\mathsf", "monospace": r"\mathtt"}.get(scr)
        if cmd:
            return cmd + "{" + word + "}"
    if sty in ("b", "bi"):
        return r"\mathbf{" + word + "}"
    out = ""
    for ch in raw:
        out += SYM[ch] if ch in SYM else ("\\ " if ch == " " else ch)
    return out


def fn_text(e):
    t = text_of(e).strip()
    return func_name(t).strip() if t in FUNCS else seq(e)


def node(k):
    ln = k.localName
    if k.namespaceURI == NS_W:
        if ln == "r":
            t = "".join(text_of(x) for x in k.getElementsByTagNameNS(NS_W, "t"))
            return r"\text{" + esc_text(t) + "}" if t else ""
        return ""
    if k.namespaceURI == NS_MC:
        if ln == "AlternateContent":
            for c in kids(k):
                if c.localName == "Choice":
                    return seq(c)
        return ""
    if k.namespaceURI != NS_M:
        return ""
    if ln == "r":
        return conv_run(k)
    if ln in ("e", "num", "den", "sub", "sup", "deg", "lim", "fName", "oMath"):
        return seq(k)
    if ln == "f":
        t = prop(k, "fPr", "type")
        n, d = E(child(k, "num")), E(child(k, "den"))
        if t in ("lin", "skw"):
            return grp(n) + "/" + grp(d)
        if t == "noBar":
            return r"\genfrac{}{}{0pt}{}{" + n + "}{" + d + "}"
        return r"\frac{" + n + "}{" + d + "}"
    if ln == "sSup":
        return grp(E(child(k, "e"))) + "^{" + E(child(k, "sup")) + "}"
    if ln == "sSub":
        return grp(E(child(k, "e"))) + "_{" + E(child(k, "sub")) + "}"
    if ln == "sSubSup":
        return grp(E(child(k, "e"))) + "_{" + E(child(k, "sub")) + "}^{" + E(child(k, "sup")) + "}"
    if ln == "sPre":
        return "{}_{" + E(child(k, "sub")) + "}^{" + E(child(k, "sup")) + "}" + grp(E(child(k, "e")))
    if ln == "rad":
        deg = E(child(k, "deg")).strip()
        hide = on(prop(k, "radPr", "degHide"))
        return (r"\sqrt{" if hide or not deg else r"\sqrt[" + deg + "]{") + E(child(k, "e")) + "}"
    if ln == "d":
        b, e, s = prop(k, "dPr", "begChr"), prop(k, "dPr", "endChr"), prop(k, "dPr", "sepChr")
        b = "(" if b in (None, "__on") else b
        e = ")" if e in (None, "__on") else e
        s = "|" if s in (None, "__on") else s
        parts = [seq(x) for x in kids(k) if x.localName == "e"]
        sep = r"\mid " if s == "|" else SYM.get(s, s)
        L = DELIM[b] if b in DELIM else SYM.get(b, b)
        R = DELIM[e] if e in DELIM else SYM.get(e, e)
        return r"\left" + L + " " + sep.join(parts) + r" \right" + R + " "
    if ln == "nary":
        c = prop(k, "naryPr", "chr")
        c = "∫" if c in (None, "__on") else c
        op = NARY.get(c, SYM.get(c, c).strip())
        sub, sup = E(child(k, "sub")).strip(), E(child(k, "sup")).strip()
        s = op
        if not on(prop(k, "naryPr", "subHide")) and sub:
            s += "_{" + sub + "}"
        if not on(prop(k, "naryPr", "supHide")) and sup:
            s += "^{" + sup + "}"
        return s + " " + E(child(k, "e"))
    if ln == "func":
        fn = child(k, "fName")
        ll = child(fn, "limLow")
        if ll is not None:
            name = fn_text(child(ll, "e")) + "_{" + E(child(ll, "lim")) + "}"
        else:
            t = text_of(fn).strip()
            name = func_name(t) if t in FUNCS else seq(fn)
        return name + " " + E(child(k, "e")) + " "
    if ln == "limLow":
        base, lim = E(child(k, "e")).strip(), E(child(k, "lim"))
        bt = text_of(child(k, "e")).strip()
        if re.match(r"^\\(lim|max|min|sup|inf)\s*$", base) or base.startswith(r"\operatorname"):
            return base + "_{" + lim + "}"
        if bt in ("lim", "max", "min"):
            return "\\" + bt + "_{" + lim + "}"
        return r"\underset{" + lim + "}{" + base + "}"
    if ln == "limUpp":
        return r"\overset{" + E(child(k, "lim")) + "}{" + E(child(k, "e")) + "}"
    if ln == "acc":
        c = prop(k, "accPr", "chr")
        c = "\u0302" if c in (None, "__on") else c
        body = E(child(k, "e")).strip()
        wide = len(text_of(child(k, "e")).strip()) > 1
        m = {"\u0302": r"\widehat" if wide else r"\hat", "^": r"\widehat" if wide else r"\hat",
             "\u0303": r"\widetilde" if wide else r"\tilde", "~": r"\widetilde" if wide else r"\tilde",
             "\u0304": r"\overline", "\u0305": r"\overline", "\u00AF": r"\overline", "\u203E": r"\overline",
             "\u20D7": r"\overrightarrow" if wide else r"\vec", "\u2192": r"\overrightarrow" if wide else r"\vec",
             "\u20D1": r"\overrightarrow" if wide else r"\vec", "\u20D6": r"\overleftarrow",
             "\u20E1": r"\overleftrightarrow", "\u0307": r"\dot", "\u0308": r"\ddot", "\u030C": r"\check",
             "\u0306": r"\breve", "\u0301": r"\acute", "\u0300": r"\grave"}
        return m.get(c, r"\hat") + "{" + body + "}"
    if ln == "bar":
        return (r"\overline{" if prop(k, "barPr", "pos") == "top" else r"\underline{") + E(child(k, "e")) + "}"
    if ln == "groupChr":
        c = prop(k, "groupChrPr", "chr")
        c = "\u23DF" if c in (None, "__on") else c
        pos = prop(k, "groupChrPr", "pos")
        body = E(child(k, "e"))
        if c in ("\u23DE", "\uFE37"):
            return r"\overbrace{" + body + "}"
        if c in ("\u23DF", "\uFE38"):
            return r"\underbrace{" + body + "}"
        if c == "\u2192":
            return (r"\overrightarrow{" if pos == "top" else r"\underrightarrow{") + body + "}"
        return (r"\overset{" if pos == "top" else r"\underset{") + SYM.get(c, c) + "}{" + body + "}"
    if ln == "box":
        return E(child(k, "e"))
    if ln == "borderBox":
        return r"\boxed{" + E(child(k, "e")) + "}"
    if ln == "phant":
        v = prop(k, "phantPr", "show")
        return "" if v is not None and not on(v) else E(child(k, "e"))
    if ln == "eqArr":
        rows = [seq(x) for x in kids(k) if x.localName == "e"]
        return r"\begin{array}{l}" + r" \\ ".join(rows) + r"\end{array}"
    if ln == "m":
        rows = [" & ".join(seq(e) for e in kids(mr) if e.localName == "e") for mr in kids(k) if mr.localName == "mr"]
        return r"\begin{matrix}" + r" \\ ".join(rows) + r"\end{matrix}"
    if ln == "oMathPara":
        return r" \\ ".join(seq(x) for x in kids(k) if x.localName == "oMath")
    if ln.endswith("Pr"):
        return ""
    return seq(k)


def tidy(s):
    keep = []

    def hold(m):
        keep.append(re.sub(r"\s+", " ", m.group(0)))
        return "\x01%d\x02" % (len(keep) - 1)

    s = re.sub(r"\\text\{((?:\\.|[^{}\\])*)\}", hold, s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"(^|[^\\]) +(?=[}\])^_,;.=+\-<>|!])", r"\1", s)
    s = re.sub(r"([{(\[]) +", r"\1", s)
    s = s.replace("^{\\circ}", "^\\circ").replace("^{^\\circ}", "^\\circ")
    s = re.sub(r"\^\{([A-Za-z0-9])\}", r"^\1", s)
    s = re.sub(r"_\{([A-Za-z0-9])\}", r"_\1", s)
    s = re.sub(r"(\\[A-Za-z]+) (?=[^A-Za-z0-9])", r"\1", s)
    s = s.strip()
    return re.sub(r"\x01(\d+)\x02", lambda m: keep[int(m.group(1))], s)


def omml2tex(el):
    return tidy(node(el))


# ---------------- xử lý docx ----------------
def collect(n, out):
    """Duyệt theo thứ tự văn bản, lấy công thức cấp ngoài cùng."""
    for c in kids(n):
        if c.namespaceURI == NS_M and c.localName == "oMathPara":
            out.append((c, True))
        elif c.namespaceURI == NS_M and c.localName == "oMath":
            out.append((c, False))
        else:
            collect(c, out)


def context(el):
    p = el
    while p is not None and not (p.nodeType == p.ELEMENT_NODE and p.namespaceURI == NS_W and p.localName == "p"):
        p = p.parentNode
    if p is None:
        return ""
    buf = []

    def walk(n):
        if n is el:
            buf.append(" ▣ ")
            return
        if n.nodeType == n.ELEMENT_NODE and n.namespaceURI == NS_M and n.localName in ("oMath", "oMathPara"):
            buf.append(" ▢ ")
            return
        if n.nodeType == n.ELEMENT_NODE and n.namespaceURI == NS_W and n.localName == "t":
            buf.append(text_of(n))
            return
        for c in n.childNodes:
            walk(c)

    walk(p)
    t = re.sub(r"\s+", " ", "".join(buf)).strip()
    return t[:110] + ("…" if len(t) > 110 else "")


def make_run(doc, text):
    r = doc.createElementNS(NS_W, "w:r")
    t = doc.createElementNS(NS_W, "w:t")
    t.setAttribute("xml:space", "preserve")
    t.appendChild(doc.createTextNode(text))
    r.appendChild(t)
    return r


def replace(doc, el, display, texs, inl, dsp):
    target = el
    a = el.parentNode
    while a is not None and a.nodeType == a.ELEMENT_NODE:
        if a.namespaceURI == NS_MC and a.localName == "AlternateContent":
            target = a
            break
        if a.namespaceURI == NS_W and a.localName == "p":
            break
        a = a.parentNode
    parent = target.parentNode
    if display:
        for i, tx in enumerate(texs):
            if i:
                br = doc.createElementNS(NS_W, "w:r")
                br.appendChild(doc.createElementNS(NS_W, "w:br"))
                parent.insertBefore(br, target)
            parent.insertBefore(make_run(doc, dsp[0] + tx + dsp[1]), target)
        p = parent
        while p is not None and not (p.nodeType == p.ELEMENT_NODE and p.namespaceURI == NS_W and p.localName == "p"):
            p = p.parentNode
        if p is not None:
            ppr = next((c for c in kids(p) if c.localName == "pPr"), None)
            if ppr is None:
                ppr = doc.createElementNS(NS_W, "w:pPr")
                p.insertBefore(ppr, p.firstChild)
            if not any(c.localName == "jc" for c in kids(ppr)):
                jc = doc.createElementNS(NS_W, "w:jc")
                jc.setAttribute("w:val", "center")
                ppr.appendChild(jc)
    else:
        parent.insertBefore(make_run(doc, inl[0] + texs[0] + inl[1]), target)
    parent.removeChild(target)


def convert(src, dst, inl, dsp, only_list=False):
    results = []
    with zipfile.ZipFile(src) as zin:
        names = zin.namelist()
        new = {}
        parts = sorted([n for n in names if PARTS.match(n)], key=lambda n: (n != "word/document.xml", n))
        for part in parts:
            xml = zin.read(part)
            if b"oMath" not in xml:
                continue
            doc = minidom.parseString(xml)
            found = []
            collect(doc.documentElement, found)
            for el, display in found:
                texs = [omml2tex(o) for o in kids(el) if o.localName == "oMath"] if display else [omml2tex(el)]
                results.append({"part": part, "display": display, "tex": texs, "ctx": context(el)})
                if not only_list:
                    replace(doc, el, display, texs, inl, dsp)
            if not only_list:
                new[part] = doc.toxml(encoding="UTF-8")
        if not only_list:
            with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zout:
                for item in zin.infolist():
                    zout.writestr(item, new.get(item.filename, zin.read(item.filename)))
    return results


def main():
    ap = argparse.ArgumentParser(description="Chuyển Equation (OMML) trong .docx sang mã TeX cho MathType")
    ap.add_argument("input")
    ap.add_argument("-o", "--output")
    ap.add_argument("--inline", nargs=2, default=["$", "$"], metavar=("MO", "DONG"))
    ap.add_argument("--display", nargs=2, default=["$$", "$$"], metavar=("MO", "DONG"))
    ap.add_argument("--list", help="ghi danh sách công thức ra file .txt")
    ap.add_argument("--only-list", action="store_true", help="chỉ liệt kê, không tạo file mới")
    a = ap.parse_args()
    out = a.output or re.sub(r"\.docx$", "", a.input, flags=re.I) + "_MathType.docx"
    res = convert(a.input, out, a.inline, a.display, a.only_list)
    lines = []
    for i, r in enumerate(res, 1):
        d = a.display if r["display"] else a.inline
        code = "\n    ".join(d[0] + t + d[1] for t in r["tex"])
        lines.append(f"{i}. [{'riêng dòng' if r['display'] else 'trong dòng'}] {code}\n    ngữ cảnh: {r['ctx']}")
    report = "\n".join(lines)
    if a.list:
        open(a.list, "w", encoding="utf-8").write(report + "\n")
    nd = sum(r["display"] for r in res)
    print(report)
    print(f"\nTỔNG: {len(res)} công thức ({len(res) - nd} trong dòng, {nd} riêng dòng)")
    if not a.only_list:
        print("ĐÃ GHI:", out)
    return 0 if res else 2


if __name__ == "__main__":
    sys.exit(main())
