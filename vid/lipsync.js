/* 👄 GOLDEN RATIO — مزامنة الفم مع الصوت (v14.76 · جاسم 5 ديسمبر 2026)
   «اربط وضعيات الفم بتوقيت الأصوات المنطوقة في التسجيل الكويتي الفعلي … قوّة الصوت تضبط سعة فتحة الفك، وتوقيت الصوت المنطوق يحدّد شكل الشفايف … حافظ على قفلة الميم والباء واضحة»
   GRLIP.track(samples, sampleRate, text) → { fps: 30, a: Uint8Array, b: Uint8Array, k: Float32Array, ph: [...] }
     a/b = وضعية الفم (1..12) لكل فريم (30 بالثانية من بداية الصوت) · k = وزن b (دمج ناعم بين وضعيتين · 0 = a بس)
   الوضعيات (لوحة 6×2): 1 راحة · 2 م/ب · 3 ف · 4 آ · 5 إي · 6 أو ضيقة · 7 تدوير أوسع · 8 فتحة خفيفة · 9 س/ز · 10 ش · 11 ث/ذ · 12 ل
   الطريقة: النص ← أصوات (حروف + حركات مقدّرة للهجة) ← محاذاة قسرية (Viterbi) على خصائص الصوت كل 10ms
     (الطاقة · نسبة الترددات العالية للسين والشين · المنخفضة للميم والهمهمة · سكتة الباء والتاء) ← وضعية لكل صوت ← فريمات 30/ث
   الحركة تتبع الصوت نفسه: الفريم = وقت التشغيل × 30 (لو وقف الصوت يوقف الفم ولو كمل يكمل) */
(function (root) {
  "use strict";
  const DIA = /[ً-ْٰ]/, AR = /[ء-يپچڤگکی]/;
  const SUN = new Set([..."تثدذرزسشصضطظن"]);
  //--- الحرف ← [الصنف الصوتي, الوضعية] (T = يأخذ شكل الحركة اللي بعده: ك ق ء ح خ ه ع غ)
  const CONS = { "ب": ["B", 2], "پ": ["B", 2], "م": ["N", 2], "ف": ["F", 3], "ڤ": ["F", 3], "ث": ["F", 11], "ذ": ["F", 11], "ظ": ["F", 11],
    "س": ["S", 9], "ز": ["S", 9], "ص": ["S", 9], "ش": ["S", 10], "چ": ["S", 10], "ج": ["S", 10],
    "ل": ["L", 12], "ن": ["N", 12], "ر": ["L", 8], "ت": ["P", 9], "ط": ["P", 9], "د": ["P", 8], "ض": ["P", 8],
    "ك": ["P", "T"], "ک": ["P", "T"], "ق": ["P", "T"], "گ": ["P", "T"], "ء": ["P", "T"], "أ": ["P", "T"], "إ": ["P", "T"], "ؤ": ["P", "T"], "ئ": ["P", "T"],
    "ح": ["F", "T"], "خ": ["F", "T"], "ه": ["F", "T"], "ع": ["L", "T"], "غ": ["L", "T"] };
  //--- المدد بالفريمات (10ms): [أقل, متوسط, أكثر]
  const DUR = { VL: [5, 12, 40], VS: [3, 7, 22], VI: [2, 5, 14], S: [4, 10, 26], F: [3, 8, 22], P: [3, 7, 18], B: [3, 7, 16], N: [3, 7, 22], L: [2, 6, 16], HUM: [12, 50, 320] };
  function toks(w) { const t = []; for (const c of w) { if (DIA.test(c)) { if (t.length) t[t.length - 1].d.push(c); } else if (AR.test(c)) t.push({ l: c, d: [] }); } return t; }
  function word2ph(w, wi) {
    const T = toks(w), P = []; if (!T.length) return P;
    const vow = (v, len, opt) => P.push({ c: "V", v, len, opt: !!opt, wi });
    const lastC = () => P.length && P[P.length - 1].c !== "V";
    const impl = () => { if (lastC()) vow("A", "I", 1); };
    const con = (l, dbl) => { const x = CONS[l] || ["P", "T"]; P.push({ c: x[0], vis: x[1], l, dbl: !!dbl, wi }); };
    let j = 0;
    if (T.length > 2 && (T[0].l === "ا" || T[0].l === "أ") && !T[0].d.length && T[1].l === "ل") {   //--- «ال» (الشمسية تدغم)
      vow("A", "S", 1); if (SUN.has(T[2].l)) T[2].sun = 1; else con("ل"); j = 2; }
    else if ("اأإآ".includes(T[0].l)) { vow(T[0].l === "إ" ? "I" : "A", T[0].l === "آ" ? "L" : "S"); j = 1; }
    for (; j < T.length; j++) {
      const { l, d } = T[j], last = j === T.length - 1, prev = T[j - 1], next = T[j + 1];
      const vd = d.find(x => "َُِ".includes(x)), dbl = d.includes("ّ") || !!T[j].sun;
      const vAfter = () => { if (vd) vow(vd === "َ" ? "A" : vd === "ُ" ? "U" : "I", "S"); };
      if (l === "ا" || l === "آ" || l === "ى") { if (P.length && P[P.length - 1].c === "V") { P[P.length - 1].len = "L"; P[P.length - 1].opt = false; } else vow("A", "L"); continue; }
      if (l === "ة") { vow("A", "S"); continue; }
      if (l === "و" || l === "ي" || l === "ی") { const isW = l === "و";
        const cons = j === 0 || !!vd || (next && "اىة".includes(next.l)) || (prev && "اىو".includes(prev.l) && !!next);
        if (cons) { impl(); P.push({ c: "L", vis: isW ? 6 : 5, l, wi }); vAfter(); } else vow(isW ? "U" : "I", "L");
        continue; }
      if (l === "ه" && last && j > 0) { if (prev && "يوای".includes(prev.l)) con("ه"); else vow("A", "S"); continue; }
      if (lastC() && P[P.length - 1].l === l && !d.length) { P[P.length - 1].hum = (P[P.length - 1].hum || 1) + 1; continue; }   //--- «ممم» همهمة وحدة طويلة
      impl(); con(l, dbl); vAfter();
    }
    return P;
  }
  function phones(text) {
    const W = String(text || "").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{2BFF}\u{FE0F}\u{200D}]/gu, " ").split(/\s+/).filter(Boolean), seq = [{ c: "SIL", lead: 1 }];
    let wi = 0, pun = false;
    W.forEach(w => { const ph = word2ph(w, wi); if (!ph.length) { if (/[.،,؟?!…؛:]/.test(w)) pun = true; return; }
      if (wi > 0) seq.push({ c: "SIL", opt: 1, pun }); ph.forEach(p => seq.push(p)); pun = /[.،,؟?!…؛:]$/.test(w); wi++; });
    seq.push({ c: "SIL", trail: 1 });
    seq.forEach(p => { const k = p.c === "V" ? "V" + p.len : p.hum ? "HUM" : p.c; let d = (DUR[k] || [3, 10, 40]).slice();
      if (p.dbl) d = [d[0] + 2, Math.round(d[1] * 1.6), d[2] + 12];
      if (p.c === "SIL") d = p.lead || p.trail ? [1, 20, 1e4] : p.pun ? [3, 25, 260] : [2, 8, 60]; p.d = d; });
    return seq;
  }
  //--- خصائص الصوت كل 10ms
  function fftR(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < len / 2; k++) { const p = i + k, q = p + len / 2, vr = re[q] * cr - im[q] * ci, vi = re[q] * ci + im[q] * cr; re[q] = re[p] - vr; im[q] = im[p] - vi; re[p] += vr; im[p] += vi; const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr; } } } }
  function feats(x, sr) {
    const hop = sr / 100, N = 1 << Math.round(Math.log2(sr * .025)), nF = Math.max(1, Math.floor(x.length / hop)), bin = sr / N;
    const E = new Float32Array(nF), Hf = new Float32Array(nF), Lf = new Float32Array(nF), re = new Float32Array(N), im = new Float32Array(N), win = new Float32Array(N);
    for (let i = 0; i < N; i++) win[i] = .5 - .5 * Math.cos(2 * Math.PI * i / (N - 1));
    const b0 = Math.round(80 / bin), b1 = Math.min(N / 2 - 1, Math.round(8000 / bin)), bl = Math.round(450 / bin), bh = Math.round(3000 / bin);
    for (let f = 0; f < nF; f++) { const c = Math.floor(f * hop); for (let i = 0; i < N; i++) { re[i] = (x[c - N / 2 + i] || 0) * win[i]; im[i] = 0; } fftR(re, im);
      let tot = 1e-10, lo = 1e-12, hi = 1e-12; for (let k = b0; k <= b1; k++) { const p = re[k] * re[k] + im[k] * im[k]; tot += p; if (k <= bl) lo += p; if (k >= bh) hi += p; }
      E[f] = 10 * Math.log10(tot); Hf[f] = 10 * Math.log10(hi / tot); Lf[f] = 10 * Math.log10(lo / tot); }
    const srt = Array.from(E).sort((a, b) => a - b), ref = srt[Math.floor(srt.length * .95)]; for (let f = 0; f < nF; f++) E[f] -= ref;
    return { E, Hf, Lf, nF };
  }
  //--- كلفة كل صنف بكل فريم (أقل = أنسب)
  const pos = v => v > 0 ? v : 0;
  function cost(c, e, h, l) {
    switch (c) {
      case "SIL": return pos(e + 42) / 3;
      case "V": return pos(-16 - e) / 2.5 + pos(h + 14) / 2 + pos(-10 - l) / 6;
      case "L": return pos(-26 - e) / 3 + pos(h + 14) / 2.5 + pos(e + 2) / 4;
      case "N": return pos(-30 - e) / 3 + pos(h + 22) / 2.5 + pos(-6 - l) / 3 + pos(e + 1) / 5;
      case "S": return pos(-8 - h) / 1.6 + pos(-42 - e) / 3;
      case "F": return pos(-20 - h) / 2.5 + pos(-48 - e) / 4 + pos(e + 6) / 4;
      case "P": return pos(e + 18) / 4;
      case "B": return pos(e + 12) / 4 + pos(h + 18) / 3;
    } return 0;
  }
  function align(seq, F) {
    const n = seq.length, T = F.nF, INF = 1e18;
    const C = seq.map(p => { const a = new Float64Array(T + 1); for (let t = 0; t < T; t++) a[t + 1] = a[t] + cost(p.c, F.E[t], F.Hf[t], F.Lf[t]); return a; });
    const best = Array.from({ length: n + 1 }, () => new Float64Array(T + 1).fill(INF)), from = Array.from({ length: n + 1 }, () => new Int32Array(T + 1).fill(-1));
    best[0][0] = 0;
    for (let i = 1; i <= n; i++) { const p = seq[i - 1], [dmin, dmu, dmax] = p.d, cc = C[i - 1], bp = best[i - 1], bi = best[i], fi = from[i];
      for (let t = 0; t <= T; t++) {
        if ((p.opt || p.lead || p.trail) && bp[t] < INF) { const v = bp[t] + (p.opt && p.c === "V" ? .6 : 0); if (v < bi[t]) { bi[t] = v; fi[t] = t; } }   //--- يقدر ينشال (حركة مقدّرة / سكتة)
        for (let d = dmin; d <= Math.min(dmax, t); d++) { const s = t - d; if (bp[s] >= INF) continue; const r = Math.log(d / dmu), v = bp[s] + cc[t] - cc[s] + (p.c === "SIL" && (p.lead || p.trail) ? 0 : 1.2 * r * r); if (v < bi[t]) { bi[t] = v; fi[t] = s; } } } }
    const seg = []; let t = T; for (let i = n; i >= 1; i--) { const s = from[i][t]; if (s < 0) { t = -1; break; } if (s < t) seg.push({ i: i - 1, t0: s / 100, t1: t / 100 }); t = s; }
    return seg.reverse();
  }
  //--- الصوت ← الوضعية (الحركات حسب قوة الصوت)
  function visOf(seq, segs, F) {
    const out = segs.map(s => ({ ...s, p: seq[s.i] }));
    const loud = s => { let m = -99, a = 0, k = 0; for (let f = Math.floor(s.t0 * 100); f < Math.ceil(s.t1 * 100) && f < F.nF; f++) { a += F.E[f]; k++; m = Math.max(m, F.E[f]); } return k ? Math.max(a / k, m - 4) : -60; };
    out.forEach(s => { const p = s.p, L = loud(s);
      if (p.c === "SIL") s.v = 1;
      else if (p.c === "V") s.v = p.v === "I" ? 5 : p.v === "U" ? (L > -5 && s.t1 - s.t0 > .12 ? 7 : 6) : p.len === "I" ? (L > -2 ? 4 : 8) : p.len === "L" ? (L > -6 ? 4 : 8) : (L > -4 ? 4 : 8);   //--- آ الكبيرة بس للحركة القوية · الباقي فتحة خفيفة (ما يطلع الفك يرفرف)
      else s.v = p.vis; s.L = L; });
    for (let i = 0; i < out.length; i++) if (out[i].v === "T") { let v = 0; for (let j = i + 1; j < Math.min(out.length, i + 3); j++) if (out[j].p.c === "V") { v = out[j].v; break; }
      if (!v) for (let j = i - 1; j >= Math.max(0, i - 2); j--) if (out[j].p.c === "V") { v = out[j].v; break; } out[i].v = v === 4 ? 8 : v || 8; }
    out.forEach((s, i) => { if (s.v === 1 && !s.p.lead && !s.p.trail && s.t1 - s.t0 < .14) { const nx = out[i + 1]; s.v = nx && nx.v !== 2 ? (nx.v === 4 ? 8 : nx.v) : 8; } });   //--- سكتة قصيرة بين كلمتين: الفم ما يسكّر
    return out;
  }
  function frames(vs, dur, fps) {
    const LEAD = .035, nF = Math.max(1, Math.ceil(dur * fps)), A = new Uint8Array(nF).fill(1), B = new Uint8Array(nF).fill(1), K = new Float32Array(nF);
    const ev = vs.map(s => ({ t0: Math.max(0, s.t0 - LEAD), t1: Math.max(0, s.t1 - LEAD), v: s.v }));
    ev.forEach(e => { if ((e.v === 2 || e.v === 3 || e.v === 11) && e.t1 - e.t0 < .07) { const c = (e.t0 + e.t1) / 2; e.t0 = c - .035; e.t1 = c + .035; } });   //--- قفلة الميم/الباء والفاء والثاء: 2 فريم بالأقل
    for (let f = 0; f < nF; f++) { const a0 = (f - .5) / fps, a1 = (f + .5) / fps, cov = {};
      ev.forEach(e => { const o = Math.min(a1, e.t1) - Math.max(a0, e.t0); if (o > 0) cov[e.v] = (cov[e.v] || 0) + o; });
      const ks = Object.keys(cov).map(Number).sort((x, y) => cov[y] - cov[x]); if (!ks.length) continue; const tot = ks.reduce((s, k) => s + cov[k], 0);
      const pri = ks.find(k => (k === 2 && cov[k] / tot >= .3) || ((k === 3 || k === 11) && cov[k] / tot >= .4));
      if (pri) { A[f] = pri; continue; }
      A[f] = ks[0]; B[f] = A[f]; }
    //--- قطع نظيف بين الوضعيات (الدمج يطلع الشارب واللحية دبل) + بدون رجفة فريم وحدة (A B A) إلا للأشكال المهمة (م/ب · ف · ث · و)
    const KEEP = new Set([2, 3, 6, 11]); for (let f = 1; f < nF - 1; f++) if (A[f - 1] === A[f + 1] && A[f] !== A[f - 1] && !KEEP.has(A[f])) { A[f] = A[f - 1]; B[f] = A[f]; }
    return { A, B, K };
  }
  function track(x, sr, text, fps) { fps = fps || 30; const F = feats(x, sr), seq = phones(text), sg = align(seq, F), vs = visOf(seq, sg, F), fr = frames(vs, x.length / sr, fps);
    return { fps, a: fr.A, b: fr.B, k: fr.K, ph: vs.map(s => ({ t0: s.t0, t1: s.t1, c: s.p.c, l: s.p.l || (s.p.c === "V" ? s.p.v + s.p.len : ""), v: s.v, L: Math.round(s.L) })) }; }
  const api = { track, phones, feats, word2ph };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.GRLIP = api;
})(typeof window !== "undefined" ? window : this);
