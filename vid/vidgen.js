/* 🎬 GOLDEN RATIO — مولّد الفيديو (v13.78 · v15.87 VG.ba «قبل وبعد»)
   جاسم 1 ديسمبر 2026: «تقدر تسوي بروحك تقرير يوم الأحد مع مردوف وسبيچه فيديو» ← «طبق · الأحد من 8 لي 9»
   كانفس 1080×1920 (طولي للتيك توك/الريلز/سناب) · مجلس مردوف وسبيچه بصور «3D متحرك» (h3)
   VG.week(d) = سكربت تقرير الأسبوع · VG.tp(d) = مقطع 15 ثانية للهدف
   VG.draw(t) يرسم أي لحظة (للتصدير فريم فريم) · VG.audio() يطلع الموسيقى والمؤثرات (+ أصوات حمّود/دانا لو مرفقة) WAV · VG.record() يسجل لايف (MediaRecorder)
   v14.71: «موضوع اليوم» d.topic (شكل · هارمونيك · فيبوناتشي · الجلسة · دايفرجنس · SMC · السيولة · المتوسطات) ينرسم فوق الشارت
   v14.70: VG.ana(d) = مقطع «تحليل الذهب اليوم» (async — يفك أصوات mp3) · شارت الساعة + المناطق + السيناريو
   v13.95: VG.ep(d) = مقطع حلقة من استوديو مردوف وسبيچه (الغلاف · الحوار · السؤال + عد · الكشف · القفلة · الدرس) — الكلام يمر على eSafe (بدون «خط/ترند» ولا أسعار)
   القواعد: بدون أسعار دخول/وقف/أهداف · بدون «خط/ترند» · «النتائج السابقة ما تضمن المستقبل» · الشخصيات ذكاء اصطناعي (ما يدّعون إنهم بشر) */
(() => {
  const W = 1080, H = 1920, FPS = 30;
  const SRC = (document.currentScript && document.currentScript.src) || location.href;
  const BASE = SRC.replace(/vid\/[^/]*$/, "");
  const META = { m_sittalk: [6, 269, 366, 8], s_sittalk: [6, 221, 341, 8], s_point: [6, 281, 382, 7], s_clap: [6, 200, 383, 7], m_cheer: [6, 274, 417, 7], m_sitface: [7, 325, 367, 8], s_sitface: [7, 297, 341, 8] };
  const VER = { s_point: "?v=3", s_clap: "?v=3" };
  const IMG = {}, IMGK = {};
  //--- 💎 v14.75 (جاسم 5 ديسمبر «مردوف مو واضح شكله … والفناجين ماسكين بيدهم وفي اثنين على الطاولة»): نفس قعدة اللايف (*_sitface: كل واحد فنجانه على طاولته الصغيرة + رمشة وفم) · الطاولة النص الدلة بس (p_tbl_dg) · نسخ ×2 بـ vid/hq (tools/vid/hq.py) علشان ما تطلع مغبشة
  const HQ = { m_sitface: 1, s_sitface: 1, m_cheer: 1, s_point: 1, s_clap: 1, p_chair: 1 };
  const FONT = "Vazirmatn, Tajawal, 'Readex Pro', sans-serif", LAT = "Montserrat, 'DejaVu Sans', sans-serif";
  const ld0 = n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; IMGK[n] = 1; r(i); }; i.onerror = () => r(null); i.src = BASE + "h3/" + n + ".webp" + (VER[n] || ""); });
  const ld = n => !HQ[n] ? ld0(n) : new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; IMGK[n] = 2; r(i); }; i.onerror = () => ld0(n).then(r); i.src = BASE + "vid/hq/" + n + ".webp?v=1"; });
  let ready = null;
  const load = () => ready || (ready = (async () => {
    await Promise.all(["m_sitface", "s_sitface", "s_point", "s_clap", "m_cheer", "p_tbl_dg", "p_ipad", "p_chair", "p_coins", "p_trophy", "p_cupt", "p_cupt2", "p_tbl2", "p_ipad2"].map(ld));
    const lg = new Image(); await new Promise(r => { lg.onload = r; lg.onerror = r; lg.src = BASE + "logo-80.webp"; }); IMG.logo = lg;
    const li = (k, u) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = () => r(); i.src = BASE + u; });   /* 📩😲 v13.79 الغلاف ووجوه ردّات الفعل */
    try { VISM = await (await fetch(BASE + "vid/vis/meta.json?v=2")).json(); } catch (_) { VISM = {}; }
    try { FRM = FRONT_ON || GAZE_ON ? await (await fetch(BASE + "vid/vis2/meta.json?v=2")).json() : {}; } catch (_) { FRM = {}; }   /* 🎥 v15.59 القعدة اللي تجابل الكاميرا */
    await Promise.all(["m", "s"].flatMap(k => ["base", "mouth", "eyes"].map(n => li("v_" + k + "_" + n, "vid/vis/" + k + "_" + n + ".webp?v=2"))));
    if (ANG_ON) await Promise.all(["m", "s"].flatMap(k => Object.keys(AGM).map(n => li("a_" + k + "_" + n, "h3/" + k + "_v_a_" + n + ".webp?v=1"))));
    if (ANG_ON && IP_ON) { try { AIPQ = await (await fetch(BASE + "h3/a_ipad_q.json?v=1")).json(); } catch (_) { AIPQ = {}; } if (AIPQ.m) await Promise.all(["m", "s"].flatMap(k => ["take", "explain"].map(n => li("a_" + k + "_" + n, "h3/" + k + "_v_a_" + n + ".webp?v=1")))); }   /* 📱 v16.02 يشيل الآيباد ويشرح */   /* 🪑 v15.71 القعدة الملفوفة */
    if (FRM.m) await Promise.all(["m", "s"].flatMap(k => ["body", "mouth", "eyes"].map(n => li("f_" + k + "_" + n, "vid/vis2/" + k + "_" + n + ".webp?v=1"))));   /* 👄 v14.76 وجوه الفم الجديدة */
    await Promise.all([li("logoL", "icon-512.png"), ...["day", "edu", "ba", "con", "bul"].map(k => li("hl_" + k, "vid/hl/" + k + ".webp")), li("majbg", "vid/bg_majlis.webp?v=2"), li("cover", "vid/cover.webp?v=2"), ...["m_laugh", "m_shy", "m_shock", "m_think", "m_explain", "s_cheer", "s_think", "s_smirk", "s_doubt"].map(n => li(n, "hx/" + n + ".webp?v=2"))]);
    try { await Promise.all(["800 60px Vazirmatn", "800 60px Tajawal", "800 40px Montserrat"].map(f => document.fonts.load(f))); } catch (_) {}
  })());
  //--- أدوات رسم
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3), back = t => { t = Math.max(0, Math.min(1, t)); const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  function txt(g, s, x, y, o) { o = o || {}; g.save(); g.font = (o.w || 800) + " " + (o.sz || 48) + "px " + (o.lat ? LAT : FONT); g.textAlign = o.al || "center"; g.direction = o.ltr ? "ltr" : "rtl"; g.textBaseline = "middle";
    if (o.sh !== false) { g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 10; g.shadowOffsetY = 3; } if (o.st) { g.lineWidth = o.st; g.strokeStyle = o.sc || "#10131f"; g.lineJoin = "round"; g.strokeText(s, x, y); }
    g.fillStyle = o.c || "#fff"; g.fillText(s, x, y); g.restore(); }
  function wrap(g, s, maxW, sz, w) { g.font = (w || 700) + " " + sz + "px " + FONT; const out = []; let line = ""; for (const wd of String(s).split(/\s+/)) { const t = line ? line + " " + wd : wd; if (g.measureText(t).width > maxW && line) { out.push(line); line = wd; } else line = t; } if (line) out.push(line); return out; }
  function spr(g, a, f, cx, gy, sc, flip, alpha) { const im = IMG[a], M = META[a]; if (!im || !M) return; const [nf, w, h] = M, k = IMGK[a] || 1; f = Math.max(0, Math.min(nf - 1, f | 0)); g.save(); g.imageSmoothingQuality = "high"; g.globalAlpha = alpha == null ? 1 : alpha; g.translate(cx, gy); if (flip) g.scale(-1, 1); g.drawImage(im, f * w * k, 0, w * k, h * k, -w * sc / 2, -h * sc, w * sc, h * sc); g.restore(); }
  function pimg(g, n, cx, by, w, rot, alpha) { const im = IMG[n]; if (!im) return; const h = w * im.height / im.width; g.save(); g.imageSmoothingQuality = "high"; g.globalAlpha = alpha == null ? 1 : alpha; g.translate(cx, by); if (rot) g.rotate(rot); g.drawImage(im, -w / 2, -h, w, h); g.restore(); }
  const fmt$ = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(Math.round(v)).toLocaleString("en-US") + "$";
  const P = v => "\u2066" + v + "%\u2069"; /* نسبة مئوية معزولة LTR (عشان ما تطلع %35) */
  const nSf = n => n === 1 ? "صفقة وحدة" : n === 2 ? "صفقتين" : n <= 10 ? n + " صفقات" : n + " صفقة";
  //--- السكربت (المقاطع): { who, say, p (اللوحة), d (المدة), fx }
  let S = null;
  //--- 👄 v14.75 (جاسم «جنه الكلام صج يطلع من فمهم … نعدل على الحلج مع الكلام»): الفم من الصوت نفسه (30 إطار بالثانية)
  //    قوة الصوت ← مسكّر / نص (أسنان) / مفتوح · ونوع الصوت (طاقة الترددات) ← A / E (ي·إ·س) / O (و·ضمة) — نفس إطارات *_sitface: 0 مسكّر · 6 أسنان · 1 A · 2 E · 3 O
  function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < len / 2; k++) { const ur = re[i + k], ui = im[i + k], vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr; re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi; const t2 = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t2; } } } }
  function lipT(buf) { try { const x = buf.getChannelData(0), sr = buf.sampleRate, N = 1024, hop = sr / 30, nF = Math.max(1, Math.floor(x.length / hop)), R = new Float32Array(nF), CE = new Float32Array(nF);
      const re = new Float32Array(N), im = new Float32Array(N), k0 = Math.round(200 / (sr / N)), k1 = Math.round(4000 / (sr / N));
      for (let f = 0; f < nF; f++) { const c = Math.floor(f * hop + hop / 2); let sq = 0; for (let i = 0; i < N; i++) { const v = x[c - N / 2 + i] || 0, w = .5 - .5 * Math.cos(2 * Math.PI * i / (N - 1)); re[i] = v * w; im[i] = 0; sq += v * v; } R[f] = Math.sqrt(sq / N); fft(re, im);
        let sm = 0, sw = 0; for (let k = k0; k <= k1; k++) { const mg = Math.hypot(re[k], im[k]); sm += mg; sw += mg * k; } CE[f] = sm > 0 ? sw / sm * sr / N : 0; }   //--- مركز الترددات (غامق = O · وسط = A · حاد = E)
      const srt = Array.from(R).sort((a, b) => a - b), pk = Math.max(1e-4, srt[Math.floor(srt.length * .95)]), op = Array.from(CE).filter((_, f) => R[f] / pk >= .36).sort((a, b) => a - b), pc = q => op.length ? op[Math.floor((op.length - 1) * q)] : 0, cO = pc(.22), cE = pc(.75);
      const mo = new Uint8Array(nF), vo = new Uint8Array(nF); let cur = 0, held = 9;
      for (let f = 0; f < nF; f++) { const v = R[f] / pk; let st = v < .13 ? 0 : v < .36 ? 6 : CE[f] <= cO ? 3 : CE[f] >= cE ? 2 : 1; vo[f] = v >= .18 ? 1 : 0;
        if (st !== cur && held < 2 && !(st === 0 && v < .06)) st = cur; held = st === cur ? held + 1 : 0; cur = st; mo[f] = st; }   //--- كل شكل يثبت إطارين بالأقل (ما يرجف)
      return { mo, vo }; } catch (_) { return null; } }
  //--- 🔤 الكاريوكي: نهاية كل كلمة (ثواني من بداية الصوت) حسب الكلام الفعلي (الإطارات اللي فيها صوت) — بدون صوت ← على طول الجملة
  function wordT(say, lip, dur) { const W = String(say || "").split(/\s+/).filter(Boolean), wt = W.map(w => (w.replace(/[^\u0600-\u06FFA-Za-z0-9]/g, "").length || .4) + 1), tot = wt.reduce((a, b) => a + b, 0) || 1; let acc = 0;
    if (!lip || !lip.vo.length) return W.map((_, i) => { acc += wt[i]; return dur * acc / tot; });
    const cum = new Uint16Array(lip.vo.length); let c = 0; lip.vo.forEach((v, i) => { c += v; cum[i] = c; }); const T = Math.max(1, c);
    return W.map((_, i) => { acc += wt[i]; const need = T * acc / tot; let f = 0; while (f < cum.length - 1 && cum[f] < need) f++; return (f + 1) / 30; }); }
  function build(segs, kind, data) { segs.forEach(s => { if (s.vc && !s.lip) s.lip = lipT(s.vc); if (s.vc && s.say && !s.vis && window.GRLIP && (kind === "lipt" || VIS_ON)) try { s.vis = GRLIP.track(s.vc.getChannelData(0), s.vc.sampleRate, s.say); } catch (_) {} if (s.say && !s.wt) s.wt = wordT(s.say, s.lip, s.vc ? s.vc.duration : Math.max(1, (s.d || 3) - .4)); }); const IN = INTRO_K.test(kind) && !(data && data.nointro) ? INTRO_D : 0; let t = .6 + IN; const L = segs.map(s => { const d = s.d || Math.max(2.6, Math.min(7, 1.3 + String(s.say || "").length * .058)); const o = Object.assign({}, s, { t0: t, t1: t + d, d0: () => d }); t += d + .25; return o; }); S = { kind, data, segs: L, dur: t + .9, intro: IN ? { end: .6 + IN } : null }; return S; }
  //--- 🖼️🎬 v15.74 (جاسم «6 طبق · 8 طبق»): غلاف بأول كل فيديو (العنوان الكبير + الثنين يطالعون الكاميرا + الشعار) ← لمعة الشعار والكاميرا ترجع لورا ← يلتفتون لبعض ويبدي الكلام · d.nointro = بدون
  const INTRO_K = /^(ana|promo|ep|epa|ba)$/, INTRO_D = 1.7;
  async function week(d) {   //--- 🎙️ v17.61 (جاسم 20 ديسمبر 20:21 «خل في صوت علشان الناس تحب تسمع وخل الصوت واضح وطبيعي»): d.au = {k: mp3} ← أصوات مردوف وسبيچه لكل لقطة (k)
    const up = (d.chg || 0) >= 0, pct = d.pct != null ? P(Math.abs(d.pct).toFixed(1)) : "", best = (d.ses || []).slice().sort((a, b) => (b.net || 0) - (a.net || 0))[0];
    const segs = [
      { k: "cover", who: "s", say: "📩 وصل تقرير الأسبوع… خلونا نفتحه!", p: "cover", fx: "ok", d: 3.4 },
      { k: "hi", who: "m", say: "هلا والله! 👋 معاكم مردوف وسبيچه… وهذا تقرير الأسبوع من GOLDEN RATIO", p: "intro", fx: "ok", rx: "m_explain" },
      { k: "look", who: "s", say: "خلونا نشوف شنو صار بالذهب هالأسبوع 👀", p: "intro" },
      { k: "candle", who: "m", say: "الذهب سكّر الأسبوع " + (up ? "صاعد ⬆️" : "نازل ⬇️") + " بحوالي " + Math.abs(Math.round(d.chg || 0)) + " دولار" + (pct ? "، يعني " + pct : ""), p: "candle", fx: "whoosh", rx: up ? "m_laugh" : "m_shock" },
      { who: "m", say: "وصفقاتنا هالأسبوع: " + nSf(d.n || 0) + (d.W ? "، منها " + d.W + " رابحة" : "") + (d.net > 0 ? " — والربح " + Math.round(d.net) + " دولار لكل 0.01 لوت… الحمدلله 🤲" : d.net < 0 ? " — وخسارة " + Math.abs(Math.round(d.net)) + " دولار لكل 0.01 لوت… والوقف حمانا 🛡️" : ""), p: "res", fx: d.net > 0 ? "cash" : "whoosh", rx: d.net > 0 ? "m_laugh" : "m_shy" },
      { who: "s", say: "والنتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة ☝️", p: "res", rx: "s_smirk" }];
    if (d.nores) segs.splice(segs.findIndex(x => x.p === "res"), 2);   //--- 🚫 v16.04 (جاسم 12 ديسمبر «النتايج بس بالموقع»): بدون لقطة صفقاتنا/الربح ولا أفضل جلسة
    if (best && (d.ses || []).length > 1 && !d.nores) segs.push({ who: "s", say: "👑 أفضل جلسة لصفقاتنا كانت " + best.nm + (best.net > 0 ? " بربح " + Math.round(best.net) + " دولار لكل 0.01 لوت" : ""), p: "ses", pose: "point", fx: "whoosh" });
    if ((d.news || []).length) segs.push({ k: "news", who: "m", say: "والأسبوع القادم انتبهوا لهالأخبار القوية ⚠️ الحركة وقتها تكون سريعة", p: "news", fx: "news", rx: "m_think" });
    if (d.vote && d.vote.n) segs.push({ who: "s", say: "🗳️ وبتصويت الأسبوع " + P(d.vote.pu) + " قالوا صاعد" + (d.vote.res ? (d.vote.res === "up" ? " — وفعلاً سكّر صاعد ✅" : " — بس سكّر نازل 😅") : ""), p: "vote", fx: "whoosh", rx: d.vote.res === "up" ? "s_cheer" : "s_doubt" });
    if (d.champ && d.champ.n) segs.push({ who: "m", say: "🏆 وبطل الأسبوع باللايف: " + d.champ.n + " بـ" + d.champ.p + " نقطة… مبروك يا بطل 👑 ولك أسبوع اشتراك مجاني 🎁 كلمنا بالخاص", p: "champ", fx: "cash", rx: "s_cheer" });
    segs.push({ k: "cta", who: "s", say: "💎 التوصيات الكاملة توصل المشتركين لايف… الرابط بالبايو", p: "out", pose: "clap", fx: "clap" });
    segs.push({ k: "bye", who: "m", say: "تابعونا… ونشوفكم الأسبوع القادم إن شاء الله 👋", p: "out" });
    if (d.au) { const dec = async u => { try { const r = await fetch(BASE + u); if (!r.ok) return null; const ab = await r.arrayBuffer(); return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(ab); } catch (_) { return null; } };
      await Promise.all(segs.map(async o => { const u = o.k && d.au[o.k]; if (!u) return; const v = await dec(u); if (v && v.duration) { o.vc = v; o.d = Math.max(o.d || 0, v.duration + .45); } })); }
    return build(segs, "week", Object.assign({ up }, d));
  }
  //--- 📸 v13.80 صورة الختام: حصاد اليوم (بدون أسعار دخول/وقف/أهداف) + مردوف وسبيچه — تنرسم صورة وحدة
  function photo(d) { const segs = [{ who: d.net > 0 ? "m" : "s", say: d.say || "🌾 حصاد اليوم مع GOLDEN RATIO… نشوفكم باللايف القادم 👋", p: "day", rx: d.net > 0 ? "m_laugh" : d.n ? "s_smirk" : "s_think", d: 4 }]; return build(segs, "photo", d); }
  function tp(d) {
    const segs = [{ who: "m", say: (d.all ? "🏆 كل الأهداف تحققت!" : "🎯 الهدف " + (d.n || "") + " تحقق!") + " الحمدلله ربحنا مع GOLDEN RATIO 🤲", p: "tp", fx: "cash", d: 5.2 },
      { who: "s", say: (d.v > 0 ? "الربح " + Math.round(d.v) + " دولار لكل 0.01 لوت 💰 " : "") + "والتوصيات الكاملة للمشتركين — الرابط بالبايو 💎", p: "tp", pose: "clap", d: 5.4 },
      { who: "s", say: "والنتائج السابقة ما تضمن المستقبل ☝️", p: "out", d: 2.6 }];
    return build(segs, "tp", d);
  }
  //--- 📺 v13.95 مقطع حلقة الاستوديو (جاسم «طبق الكل» 18:38)
  const EW = { "خط": "رسمة", "خطوط": "رسومات", "ترند": "اتجاه" };
  const eSafe = t => String(t || "").replace(/(^|[^؀-ۿ])((?:[وفبك]?ال)|لل|[وفبلك])?(خطوط|خطّ?|ترند)(ي|ه|ك|نا|كم|ها)?(?=[^؀-ۿ]|$)/g, (m, a, p, w, sf) => { w = w.replace("ّ", ""); return a + (p || "") + (sf && w === "خط" ? "رسمت" + sf : EW[w] + (sf || "")); })
    .replace(/(^|[^؀-ۿ])طالع(?=[^؀-ۿ]|$)/g, "$1صاعد").replace(/(^|[^؀-ۿ])الجاي(ة?)(?=[^؀-ۿ]|$)/g, "$1القادم$2").replace(/(^|[^؀-ۿ])البوت(?=[^؀-ۿ]|$)/g, "$1إحنا").replace(/(^|\D)(?!(?:19|20)\d\d(?!\d))\d{4}(?!\d)/g, "$1هالمستوى");
  function ep(d) { const B = d || {}, wk = B.fx === "wick" || (B.lines || []).some(x => /^الفتيل/.test(String(x.act || "")));
    const H1 = !!B.hook1, HR = H1 && B.charts && (B.lines || []).length && B.lines[0].ch && B.charts[B.lines[0].ch], segs = H1 && HR ? [] : [{ who: "s", say: B.cover ? eSafe(B.cover) : "📺 استوديو مردوف وسبيچه… حلقة اليوم: «" + eSafe(B.title || "") + "»", p: "epCover", fx: "ok", d: H1 ? 2.4 : 3.6 }];   /* 🎣 v16.10: hook1 بدون شارت حقيقي بأول جملة ← غلاف بالشريط (2.4 ث) */
    if (H1) B.nointro = true;   /* 🔴 v15.31 B.cover/B.tag = لقطات اللايف · 🎣 v16.09 B.hook1 = بدون غلاف: السؤال من أول ثانية على الشارت */
    (B.lines || []).slice(0, 16).forEach(x => { const a = String(x.act || ""), who = x.who === "s" ? "s" : "m", say = eSafe(x.text).trim(); if (!say) return;
      const p = x.ch && B.charts && B.charts[x.ch] && !/^القفلة/.test(a) ? "epR" : /^افتتاحية/.test(a) ? "epT" : /^الفتيل/.test(a) ? "epW" : /^تجميد|إجابة الجمهور/.test(a) ? "epQ" : /^كشف/.test(a) ? "epA" : /^القفلة/.test(a) ? "epE" : wk ? "epW" : "epC", o = { who, say, p };
      if (p === "epR") { o.ch = x.ch; o.mk = Array.isArray(x.mk) ? x.mk : []; o.rv = x.rv; if (H1 && !segs.length) { o.hook = eSafe(B.hook || B.cover || B.title || ""); o.sec = String(B.sec || ""); o.tag = eSafe(B.tag || ""); } }   //--- 📊 v16.08 الشارت الحقيقي (جاسم 13 ديسمبر «حط الشموع الحقيقيه الي صارت… لازم كل شي حقيقي»)
      if (p === "epW" && /^الفتيل/.test(a)) { o.grow = 1; o.fx = "whoosh"; o.force = 1; }
      if (p === "epQ") { o.d = Math.max(2.6, Math.min(7, 1.3 + say.length * .058)) + 4; o.fx = "news"; o.rx = who === "m" ? "s_think" : "m_think"; }
      if (p === "epA") { o.fx = "ok"; o.rx = who === "m" ? "s_smirk" : "m_shock"; }
      if (p === "epE") { o.fx = "clap"; o.rx = who === "m" ? "s_cheer" : "m_laugh"; }
      if (x.vc && x.vc.duration) { o.vc = x.vc; o.d = Math.max(1.6, x.vc.duration + .45) + (p === "epQ" ? 4 : 0); }   //--- 🎙️ v14.00 صوت حمّود/دانا: الجملة على طول صوتها
      segs.push(o); });
    const VX = (o, b) => b && b.duration ? Object.assign(o, { vc: b, d: Math.max(o.d, b.duration + .6) }) : o;
    if (B.lesson) segs.push(VX({ who: "s", say: "📚 الدرس: " + eSafe(B.lesson), p: "epL", fx: "ok", d: 4.4 }, B.vcLesson));
    if (H1) segs.push({ who: "", say: "", p: "epZ", fx: "ok", d: 1.6 });   //--- 🔁 v16.10 النهاية = نفس لقطة البداية (الفيديو يلف على السؤال) بدل «تابعونا…»
    else segs.push(VX({ who: "m", say: "تابعونا… ونشوفكم بالحلقة القادمة 👋", p: "epL", d: 2.8 }, B.vcOut));
    const r = build(segs, "ep", B); r.wick = wk; r.gi = r.segs.findIndex(x => x.grow); r.ai = r.segs.findIndex(x => x.p === "epA"); return r; }
  //--- 📚 v15.30 (جاسم 8 ديسمبر «شي تعليمي كل يوم باليوتيوب» ← «١ طبق»): نفس حلقة الاستوديو بس الأصوات ملفات mp3 (au) ← AudioBuffer — للتصدير بالسيرفر (vrender epa)
  async function epa(d) { const B = Object.assign({}, d || {}), dec = async u => { try { const r = await fetch(BASE + u); if (!r.ok) return null; return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer()); } catch (_) { return null; } };
    B.lines = await Promise.all((B.lines || []).map(async x => Object.assign({}, x, { vc: x.au ? await dec(x.au) : null })));
    if (B.auLesson) B.vcLesson = await dec(B.auLesson); if (B.auOut) B.vcOut = await dec(B.auOut); return ep(B); }
  //--- 📊 v14.70 مقطع «تحليل الذهب اليوم» (جاسم 5 ديسمبر «صبح افضل» + «طبق») — شارت الساعة + المناطق + السيناريو · بدون أي سعر على الشاشة
  //    d = { title, hook, date, c:[[t,o,h,l,c]…], z:[{lo,hi,side,s}], res, sup, last, pct, up, news:[{n,tm}], lines:[{k,t,mood,show,au?}] } · au = ملف الصوت (mp3) ← يتحول AudioBuffer
  async function ana(d) { const B = d || {}, L = (B.lines || []).slice(0, 10);
    const dec = async u => { try { const r = await fetch(u); if (!r.ok) return null; const ab = await r.arrayBuffer(); return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(ab); } catch (_) { return null; } };
    const V = await Promise.all(L.map(x => x.au ? dec(BASE + x.au) : null));
    IMG.subImg = B.img ? await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + B.img; }) : null;   //--- 💎 v14.74 شروحات المشتركين: صورة التوصية / الهدف
    const RX = { hook: "m_explain", topic: "m_think", up: "m_laugh", down: "m_think", risk: "s_smirk", news: "s_think", week: "m_explain" }, FX = { hook: "ok", topic: "whoosh", res: "whoosh", sup: "whoosh", up: "whoosh", down: "whoosh", news: "news", risk: "ok", week: "whoosh" };
    const segs = []; L.forEach((x, i) => { const say = eSafe(x.t).trim(); if (!say) return; const sh = String(x.show || "chart"), o = { who: x.k === "s" ? "s" : "m", say, show: sh, p: B.sub ? "anaI" : sh === "hook" ? "anaH" : sh === "risk" ? "anaR" : sh === "week" && B.ew ? "anaW" : "anaC" };
      if (FX[sh]) o.fx = FX[sh]; if (RX[sh]) o.rx = RX[sh]; if (sh !== "chart") o.force = 1; if (V[i] && V[i].duration) { o.vc = V[i]; o.d = Math.max(1.6, V[i].duration + .45); } if (o.p === "anaW") o.d = Math.max(o.d || 0, segs.length && segs[segs.length - 1].p === "anaW" ? 3.5 : 6.5); segs.push(o); });   //--- 📅 الأسبوعي: وقت كافي للموجات 1-4 + 5؟
    if (!B.sub && (!segs.length || segs[0].p !== "anaH")) segs.unshift({ who: "m", say: eSafe(B.hook || "الذهب وين رايح اليوم؟"), p: "anaH", show: "hook", fx: "ok", d: 2.8 });
    if (!B.sub) segs.push({ who: "", say: "", p: "anaE", show: "end", fx: "ok", d: B.hook1 ? 1.6 : 3.2 });   //--- 🏁 v14.75 لوحة النهاية · 🎣 v16.10 hook1 = نفس لقطة البداية 1.6 ث (يلف)
    if (B.hook1) B.nointro = true;
    const drop = []; if (B.fit > 0) { const dd = x => x.d || Math.max(2.6, Math.min(7, 1.3 + String(x.say || "").length * .058)), est = () => .6 + segs.reduce((q, x) => q + dd(x) + .25, 0) + .9;   //--- ⏱️ v16.10 ≤ 59 ث: الريل = ستوري القسم بدون قص
      for (const sh of ["week", "sup", "res", "up", "down", "news"]) while (est() > B.fit) { let k = -1; for (let i = segs.length - 1; i > 0; i--) if (segs[i].show === sh) { k = i; break; } if (k < 0) break; drop.push(sh); segs.splice(k, 1); } }
    const r = build(segs, "ana", B); r.voiced = V.filter(Boolean).length; r.drop = drop; return r; }
  //--- 📣 v15.56 (جاسم 9 ديسمبر «سولي فيديو انشره بالقنوات التبادل ب مردوف و سبيچه» ← «ارسل الفيديو»): إعلان قناة تلغرام — بدون أي سعر
  //    d = { lines:[{k,t,p,au}], stats:{n,w,tot} } · p = prH بداية · prI تعريف · prF شنو بالقناة · prP التصويت · prR النتايج · prV المشتركين · prE الرابط
  async function promo(d) { const B = d || {}, L = (B.lines || []).slice(0, B.kind === "tool" ? 30 : 10);   /* 🧰 v18.12 فقرة الخبير أطول */
    const dec = async u => { try { const r = await fetch(u); if (!r.ok) return null; return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer()); } catch (_) { return null; } };
    if (B.xp && B.xp.img) IMG.xp = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + B.xp.img; });
    if (B.tl && B.tl.ex && B.tl.ex.img) IMG.tl = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + B.tl.ex.img; });   //--- 🧰 v18.12 صورة الخبير بفقرة «من شنطة الخبير»
    if (B.ch && B.ch.img) IMG.ch = await new Promise(r => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => r(i); i.onerror = () => r(null); i.src = /^https?:/.test(B.ch.img) ? B.ch.img : BASE + B.ch.img; });   //--- ✈️ v18.45 شارت تحدي الديوانية
    if (B.sk && B.sk.img) IMG.sk = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + B.sk.img; });   //--- 😂 v18.06 ضيف الموقف (مثل أمين)   //--- 🧑‍🏫 v18.05 خبير اليوم (سناب): صورة الخبير
    const V = await Promise.all(L.map(x => x.au ? dec(BASE + x.au) : null));
    const FX = { chH: "ok", chI: "whoosh", chQ: "news", dgE: "clap", tgH: "ok", tgF: "whoosh", tgE: "clap", esX: "whoosh", esV: "ok", esL: "news", elQ: "whoosh", elA: "ok", elS: "news", emQ: "whoosh", emA: "clap", esE: "clap", dyH: "ok", dyC: "whoosh", dyT: "news", dyE: "clap", prH: "ok", prF: "whoosh", prP: "news", prR: "cash", prV: "ok", prE: "clap", ctH: "ok", ctQ: "news", ctP: "cash", ctE: "clap", abE: "clap", hwA: "whoosh", hwD: "ok" }, RX = { tgH: "m_laugh", tgF: "s_cheer", tgE: "m_laugh", esX: "m_smug", esV: "s_smirk", elQ: "m_think", elA: "s_calm", emQ: "m_think", emA: "s_cheer", dyH: "m_laugh", dyC: "s_cheer", dyE: "s_cheer", prI: "s_cheer", prP: "s_smirk", prR: "m_laugh", prE: "m_laugh", ctH: "m_laugh", ctQ: "s_smirk", ctP: "s_cheer", ctE: "m_laugh" };
    const segs = []; L.forEach((x, i) => { if (x.pause) { segs.push({ who: "", say: "", p: x.p || "prH", v: x.v, d: Math.min(5, +x.pause || 3) }); return; } const say = eSafe(x.t).trim(); if (!say) return; const o = { who: x.k === "s" ? "s" : x.k === "x" ? "x" : "m", say, p: x.p || "prH", v: x.v, force: 1 }; if (x.k === "x") { o.nm = x.nm || "الخبير"; o.nc = x.nc; }
      if (FX[o.p]) o.fx = FX[o.p]; if (RX[o.p]) o.rx = RX[o.p]; if (V[i] && V[i].duration) { o.vc = V[i]; o.d = Math.max(1.6, V[i].duration + .45); } segs.push(o); });
    segs.push({ who: "", say: "", p: B.end || "prE", d: 2.6 }); if (B.hook1) B.nointro = true;
    const r = build(segs, "promo", B); r.voiced = V.filter(Boolean).length; return r; }
  //--- 🔁 v15.87 (جاسم 11 ديسمبر «طبق 3»): «قبل وبعد» — فكرة حقيقية نشرناها (صورة القبل) ← النتيجة (صورة البعد) · أصوات من المكتبة (au) · صور الشارت نفسها بدون أي سعر
  //    d = { title, name, tf, date, tB, hrs, imgB, imgA, cropB:[x,y,w,h], cropA, what:[…], lesson, tip, cta:"ig"|"tt", lines:[{k,t,p,au}] }
  //    p = baH البداية · baB القبل · baQ السؤال + الساعة · baA الكشف · baW شنو صار · baL الدرس · baC النهاية
  //    v15.92 ربط المنصات: cta "tt2" (تيك توك — القبل بس ← «النتيجة تنزل اليوم بإنستقرام») · "yt" (يوتيوب و𝕏) · d.items = ملخص الأسبوع (كل جملة فيها it = رقم الفكرة · p baI البداية · baN الفكرة اللي بعدها)
  async function ba(d) { const B = d || {}, W8 = Array.isArray(B.items) && B.items.length > 0, L = (B.lines || []).slice(0, W8 ? 80 : 10);
    const dec = async u => { try { const r = await fetch(u); if (!r.ok) return null; return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer()); } catch (_) { return null; } };
    const li = u => new Promise(r => { if (!u) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + u; });
    if (W8) { await Promise.all(B.items.map(async (x, i) => { const r2 = await Promise.all([li(x.imgB), li(x.imgA)]); IMG["baB" + i] = r2[0]; IMG["baA" + i] = r2[1]; })); IMG.baB = IMG.baB0; IMG.baA = IMG.baA0; }
    else [IMG.baB, IMG.baA] = await Promise.all([li(B.imgB), li(B.imgA)]);
    const V = await Promise.all(L.map(x => x.au ? dec(BASE + x.au) : null));
    const FX = { baH: "whoosh", baB: "whoosh", baQ: "news", baA: "cash", baW: "whoosh", baL: "ok", baC: "clap", baI: "ok", baN: "whoosh" }, RX = { baQ: ["s_think", "m_think"], baA: ["s_cheer", "m_laugh"], baW: ["s_smirk", "m_laugh"], baL: ["s_think", "m_think"] };
    const segs = []; L.forEach((x, i) => { const say = eSafe(x.t).trim(); if (!say) return; const q = x.p || "baB", o = { who: x.k === "s" ? "s" : "m", say, p: q === "baQ" ? "baB" : q === "baW" ? "baA" : q, q, force: 1 }; if (x.it != null) o.it = +x.it;   //--- baQ/baW نفس لوحة اللي قبلها (بدون ما تنقز من جديد)
      if (FX[q]) o.fx = FX[q]; if (RX[q]) o.rx = RX[q][o.who === "m" ? 0 : 1]; if (V[i] && V[i].duration) { o.vc = V[i]; o.d = Math.max(1.6, V[i].duration + .45); } if (q === "baQ") o.d = Math.max(o.d || 0, 4.4); if (q === "baC") o.d = Math.max(o.d || 0, 4.6); segs.push(o); });
    if (B.hook1) B.nointro = true; const r = build(segs, "ba", B); r.voiced = V.filter(Boolean).length; return r; }
  function baPanel(g, t, seg, si, st, a, X, Y, PW) { const d0 = S.data, IT = seg.it, d = d0.items && IT != null && d0.items[IT] ? Object.assign({}, d0, d0.items[IT]) : d0, Q = seg.q || seg.p, ph = t - seg.t0, pi = t - st,
    iB = IT != null && IMG["baB" + IT] ? IMG["baB" + IT] : IMG.baB, iA = IT != null && IMG["baA" + IT] ? IMG["baA" + IT] : IMG.baA, cB = d.cropB || [60, 530, 870, 790], cA = d.cropA || [60, 530, 870, 580];
    const pill = (s, cx, cy, sz, bg, fg, al, rot) => { const A = a * (al == null ? 1 : al); if (A <= 0) return; g.save(); g.globalAlpha = A; g.translate(cx, cy); if (rot) g.rotate(rot); g.font = "800 " + sz + "px " + FONT; const bw = g.measureText(s).width + sz * 1.4; rr(g, -bw / 2, -sz * .9, bw, sz * 1.8, sz * .9); g.fillStyle = bg; g.fill(); g.restore(); g.save(); g.globalAlpha = A; g.translate(cx, cy); if (rot) g.rotate(rot); txt(g, s, 0, 2, { sz, c: fg, sh: false }); g.restore(); };
    const fit = (c, mw, mh, cy) => { const k = Math.min(mw / c[2], mh / c[3]), w = c[2] * k, h = c[3] * k; return [W / 2 - w / 2, cy - h / 2, w, h]; }, lerp = (p, q, e) => p.map((v, i) => v + (q[i] - v) * e);
    const frame = (R, al, glow) => { g.save(); g.globalAlpha = a * al; rr(g, R[0] - 10, R[1] - 10, R[2] + 20, R[3] + 20, 30); g.fillStyle = "#0b0f2a"; g.shadowColor = glow || "rgba(0,0,0,.6)"; g.shadowBlur = 34; g.fill(); g.shadowBlur = 0; g.strokeStyle = glow ? glow.replace(/[\d.]+\)$/, "1)") : "rgba(255,213,74,.55)"; g.lineWidth = 3; g.stroke(); g.restore(); };
    const shot = (im, c, R, z, fx, fy, al, blur) => { if (!im) return; g.save(); g.globalAlpha = a * (al == null ? 1 : al); rr(g, R[0], R[1], R[2], R[3], 22); g.clip(); if (blur) g.filter = "blur(" + blur + "px)";
      const zw = c[2] / z, zh = c[3] / z, sx = c[0] + (c[2] - zw) * fx, sy = c[1] + (c[3] - zh) * fy; g.imageSmoothingQuality = "high"; g.drawImage(im, sx, sy, zw, zh, R[0], R[1], R[2], R[3]); g.restore(); };
    const hS = n => n === 1 ? "ساعة" : n === 2 ? "ساعتين" : n + " ساعات", hN = +d.hN || parseInt(String(d.hrs || "").replace(/[^\d]/g, ""), 10) || 0, H = Math.max(1, Math.min(48, Math.round(hN))), CNT = hN >= 1.5 && hN <= 48, hrs = String(d.hrs || (CNT ? hS(H) : "")), CY = Y + 420, RB = fit(cB, 860, 600, CY), RA = fit(cA, 880, 590, CY);
    const DISC = () => txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 722, { sz: 26, w: 500, c: "#8a8fb8", sh: false });
    if (Q === "baI") { const N = (d0.items || []).length; txt(g, "📊 ملخص الأسبوع", W / 2, Y + 70, { sz: 84, c: "#FFD54A", st: 6 }); txt(g, eSafe(d0.name || ""), W / 2, Y + 165, { sz: 46, w: 700, c: "#FFF3C4" });
      const cols = N > 4 ? 3 : 2, cw = cols === 3 ? 250 : 320, ch = 190, gap = 24, rows = Math.ceil(N / cols), x0 = W / 2 + (cols * cw + (cols - 1) * gap) / 2 - cw / 2, y0 = Y + 330 + (rows === 1 ? 110 : 0);
      (d0.items || []).forEach((x, i) => { const e2 = back((pi - .2 - i * .22) / .5); if (e2 <= 0) return; const im = IMG["baA" + i], c = x.cropA || [60, 530, 870, 790], cx = x0 - (i % cols) * (cw + gap), cy = y0 + Math.floor(i / cols) * (ch + gap + 10);
        g.save(); g.translate(cx, cy); g.scale(.7 + .3 * Math.min(1, e2), .7 + .3 * Math.min(1, e2)); g.globalAlpha = a * Math.min(1, e2); rr(g, -cw / 2 - 6, -ch / 2 - 6, cw + 12, ch + 12, 22); g.fillStyle = "#0b0f2a"; g.fill(); g.strokeStyle = "rgba(46,212,122,.7)"; g.lineWidth = 3; g.stroke();
        if (im) { const k = Math.max(cw / c[2], ch / c[3]), sw = cw / k, sh2 = ch / k; g.save(); rr(g, -cw / 2, -ch / 2, cw, ch, 18); g.clip(); g.drawImage(im, c[0] + (c[2] - sw) / 2, c[1] + (c[3] - sh2) / 2, sw, sh2, -cw / 2, -ch / 2, cw, ch); g.restore(); }
        g.restore(); if (e2 > .6) pill("✅", cx + cw / 2 - 30, cy - ch / 2 + 30, 30, "rgba(46,212,122,.95)", "#08281a", Math.min(1, (e2 - .6) / .4)); });
      txt(g, "🔁 كل فكرة نشرناها وقت تتكوّن… وهذا شنو صار بعدها", W / 2, Y + 705, { sz: 30, w: 600, c: "#AEB3E0", sh: false }); return; }
    if (Q === "baN") { const N = (d0.items || []).length; card(g, X, Y + 120, PW, 480, a, "rgba(255,213,74,.45)"); txt(g, "💡", W / 2, Y + 230, { sz: 96 });
      txt(g, "الفكرة " + ((IT || 0) + 1) + " من " + N, W / 2, Y + 350, { sz: 66, c: "#FFD54A", st: 5 }); txt(g, eSafe(d.name || ""), W / 2, Y + 440, { sz: 48, w: 800 });
      if (d.tB || d.date) txt(g, "📸 نشرناها " + (d.tB || "") + (d.date ? " · " + d.date : ""), W / 2, Y + 525, { sz: 36, w: 600, c: "#AEB3E0" }); return; }
    const HB = !!d0.hook1; if (Q === "baH" && HB) hookBan(g, X, Y, PW, a, "ba", (d.cta === "chal" ? "🎯 تحدّى مردوف" : "🔁 قبل وبعد") + (d0.epn ? " · الحلقة " + d0.epn : "") + (d.tB ? " · " + eSafe(d.tB) : ""), eSafe(d0.hook || ((d.name ? eSafe(d.name) + "… " : "") + (d.cta === "chal" ? "تقدر تتوقع شنو صار بعدها؟" : "شنو صار بعدها؟"))));   //--- 🎣 v16.10
    if (Q === "baH") { if (!HB) { txt(g, d.cta === "chal" ? "🎯 تحدّى مردوف" : "🔁 قبل وبعد", W / 2, Y + 70, { sz: 84, c: "#FFD54A", st: 6 }); txt(g, eSafe(d.name || ""), W / 2, Y + 165, { sz: 46, w: 700, c: "#FFF3C4" }); }
      const e1 = HB ? 1 : back((pi - .15) / .55), e2 = HB ? 1 : back((pi - .55) / .55), cw = 380, ch = 390, cy = Y + (HB ? 470 : 425);
      [[iB, cB, W / 2 + 215, .07, e1, "📸 قبل", "#FFD54A", 0], [iA, cA, W / 2 - 215, -.07, e2, d.cta === "chal" ? "❓ بعدها" : "✅ بعد", "#7CF0B0", 1]].forEach(([im, c, cx, rot, e, lb, col, hid]) => { if (e <= 0) return; g.save(); g.translate(cx, cy + (1 - e) * 260); g.rotate(rot * e); g.scale(.6 + .4 * e, .6 + .4 * e);
        const R = [-cw / 2, -ch / 2, cw, ch]; frame(R, 1, hid ? "rgba(46,212,122,.5)" : "rgba(255,213,74,.5)"); const k = Math.max(cw / c[2], ch / c[3]), sw = cw / k, sh2 = ch / k; if (im) { g.save(); g.globalAlpha = a; rr(g, R[0], R[1], cw, ch, 22); g.clip(); if (hid) g.filter = "blur(18px) brightness(.55)"; g.drawImage(im, c[0] + (c[2] - sw) / 2, c[1] + (c[3] - sh2) / 2, sw, sh2, R[0], R[1], cw, ch); g.restore(); }
        if (hid) { const pz = 1 + .08 * Math.sin(t * 6); g.save(); g.scale(pz, pz); txt(g, "؟", 0, 0, { sz: 190, c: "#7CF0B0", st: 8 }); g.restore(); }
        g.restore(); pill(lb, cx, cy + ch / 2 + 52 + (1 - e) * 260, 38, "rgba(16,19,31,.85)", col, Math.min(1, e)); }); return; }
    if (Q === "baB" || Q === "baQ") { const R = RB, z = 1 + .1 * ease(pi / 8); frame(R, 1); shot(iB, cB, R, z, .55, .55, 1);
      pill("📸 قبل · نشرناها " + (d.tB || ""), W / 2, R[1] - 52, 36, "rgba(242,183,5,.92)", "#10131f", ease(pi / .4));
      if (Q === "baQ") { const q = ease(ph / .4); g.save(); g.globalAlpha = a * .62 * q; rr(g, R[0], R[1], R[2], R[3], 22); g.fillStyle = "#070a1e"; g.fill(); g.restore();
        const cx = W / 2, cy = CY - 40, rad = 118, sp = ease((ph - .5) / Math.max(1, seg.t1 - seg.t0 - 1.4)); g.save(); g.globalAlpha = a * q; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fillStyle = "rgba(16,19,31,.9)"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#FFD54A"; g.stroke();
        for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; g.beginPath(); g.moveTo(cx + Math.sin(an) * (rad - 14), cy - Math.cos(an) * (rad - 14)); g.lineTo(cx + Math.sin(an) * (rad - 30), cy - Math.cos(an) * (rad - 30)); g.lineWidth = 5; g.strokeStyle = "rgba(255,243,196,.7)"; g.stroke(); }
        const am = sp * H * Math.PI * 2, ah = sp * H * Math.PI / 6; g.lineCap = "round"; g.lineWidth = 10; g.strokeStyle = "#fff"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ah) * 60, cy - Math.cos(ah) * 60); g.stroke(); g.lineWidth = 7; g.strokeStyle = "#FFD54A"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(am) * 92, cy - Math.cos(am) * 92); g.stroke(); g.restore();
        const n = Math.max(1, Math.round(sp * H)); if (CNT && ph > .5) txt(g, "⏱️ بعد " + hS(n) + "…", W / 2, cy + rad + 75, { sz: 52, c: "#FFF3C4", st: 5 }); else if (ph > .5) txt(g, "⏱️ بعد " + hrs + "…", W / 2, cy + rad + 75, { sz: 52, c: "#FFF3C4", st: 5 });
        txt(g, eSafe(d.q || "تتوقع يكمل؟ 🤔"), W / 2, R[1] + R[3] - 60, { sz: 54, c: "#FFD54A", st: 5 }); } return; }
    if (Q === "baA") { const e = ease(ph / 1), R = lerp(RB, RA, ease(ph / .7)); frame(R, 1, e > .98 ? "rgba(46,212,122,.55)" : null); shot(iB, cB, R, 1.1 - .1 * e, .55, .55, 1);
      const wx = R[0] + R[2] * e; g.save(); rr(g, R[0], R[1], R[2], R[3], 22); g.clip(); g.beginPath(); g.rect(R[0], R[1], wx - R[0], R[3]); g.clip(); shot(iA, cA, R, 1, .5, .5, 1); g.restore();
      if (e < 1) { g.save(); g.globalAlpha = a; g.fillStyle = "#FFD54A"; g.shadowColor = "#FFD54A"; g.shadowBlur = 30; g.fillRect(wx - 4, R[1] - 6, 8, R[3] + 12); g.restore(); }
      pill("✅ بعد " + hrs, W / 2, R[1] - 52, 36, "rgba(46,212,122,.95)", "#08281a", ease((ph - .8) / .4));
      const ks = back((ph - 1.05) / .45); if (ks > 0) { const sc = 1 + (1 - Math.min(1, ks)) * 1.4; g.save(); g.translate(R[0] + R[2] - 170, R[1] + 95); g.scale(sc, sc); pill("✅ نجحت", 0, 0, 58, "rgba(46,212,122,.95)", "#08281a", Math.min(1, ks), -.12); g.restore(); } return; }
    if (Q === "baW") { const e = ease(ph / .6), Rs = fit(cA, 640, 330, Y + 190), R = lerp(RA, Rs, e); frame(R, 1, "rgba(46,212,122,.45)"); shot(iA, cA, R, 1, .5, .5, 1);
      txt(g, "شنو صار؟", W / 2 + 330, Y + 412, { sz: 54, c: "#7CF0B0", al: "right", st: 4 });
      (d.what || []).slice(0, 2).forEach((s, i) => { const yy = Y + 500 + i * 112, ap = ease((ph - .5 - i * .45) / .4); if (ap <= 0) return; g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 70, 0); rr(g, X + 10, yy - 46, PW - 20, 92, 26); g.fillStyle = "rgba(20,24,72,.92)"; g.fill(); g.strokeStyle = "rgba(124,240,176,.45)"; g.lineWidth = 2; g.stroke();
        g.beginPath(); g.arc(X + PW - 45, yy, 11, 0, 7); g.fillStyle = "#F2B705"; g.fill(); g.restore(); let sz = 40; const s2 = eSafe(s); g.font = "800 " + sz + "px " + FONT; while (sz > 30 && g.measureText(s2).width > PW - 130) { sz -= 2; g.font = "800 " + sz + "px " + FONT; } const ls = wrap(g, s2, PW - 130, sz, 800); g.save(); g.globalAlpha = a * ap; txt(g, ls[0] + (ls.length > 1 ? "…" : ""), X + PW - 75 + (1 - ap) * 70, yy, { sz, al: "right" }); g.restore(); }); return; }
    if (Q === "baL") { card(g, X, Y + 40, PW, 650, a, "rgba(255,213,74,.4)"); txt(g, "🎓", W / 2, Y + 150, { sz: 100 }); txt(g, "الدرس", W / 2, Y + 265, { sz: 60, c: "#FFD54A", st: 4 });
      const ls = wrap(g, eSafe(d.lesson || ""), PW - 140, 58, 800).slice(0, 2); ls.forEach((l, i) => { const ap = ease((ph - .25 - i * .3) / .4); g.save(); g.globalAlpha = a * ap; txt(g, l, W / 2, Y + 375 + i * 76, { sz: 58, w: 800 }); g.restore(); });
      if (d.tip) { const tp = wrap(g, "💡 " + eSafe(d.tip), PW - 150, 36, 600).slice(0, 3), ap = ease((ph - 1) / .5); g.save(); g.globalAlpha = a * ap; tp.forEach((l, i) => txt(g, l, W / 2, Y + 375 + ls.length * 76 + 40 + i * 50, { sz: 36, w: 600, c: "#AEB3E0" })); g.restore(); } return; }
    if (Q === "baC") { card(g, X, Y + 30, PW, 700, a, d.cta === "ig" || d.cta === "tt2" ? "rgba(225,48,108,.55)" : d.cta === "yt" ? "rgba(255,80,80,.5)" : "rgba(255,213,74,.5)"); const bob = Math.sin(t * 6) * 8, k = back((ph - .2) / .5);
      if (d.cta === "ig") { txt(g, "💬", W / 2, Y + 140, { sz: 100 }); g.save(); g.translate(W / 2, Y + 285); g.scale(Math.max(0, k), Math.max(0, k)); pill("اكتب «ذهب» بالتعليقات", 0, bob, 60, "#F2B705", "#10131f"); g.restore();
        txt(g, "📩 ونرسلك درس اليوم بالخاص", W / 2, Y + 420, { sz: 50, w: 800, c: "#fff" }); txt(g, "🔁 ننشر كل فكرة وقت تتكوّن… ونرجع بالنتيجة", W / 2, Y + 520, { sz: 34, w: 600, c: "#AEB3E0" }); }
      else if (d.cta === "chal") { txt(g, "🎯", W / 2, Y + 140, { sz: 100 }); txt(g, "شنو صار بعدها؟", W / 2, Y + 270, { sz: 80, c: "#FFD54A", st: 6 }); g.save(); g.translate(W / 2, Y + 395); g.scale(Math.max(0, k), Math.max(0, k)); pill("💬 اكتب توقعك بالتعليقات", 0, bob, 52, "#F2B705", "#10131f"); g.restore();
        txt(g, "📊 النتيجة كاملة بالموقع — الرابط بالبايو", W / 2, Y + 515, { sz: 40, w: 800, c: "#7CF0B0" }); }   //--- 🎯 v16.04 «تحدّى مردوف» (جاسم 12 ديسمبر)
      else if (d.cta === "tt2") { txt(g, "👀", W / 2, Y + 140, { sz: 100 }); txt(g, "النتيجة؟", W / 2, Y + 270, { sz: 84, c: "#FFD54A", st: 6 }); g.save(); g.translate(W / 2, Y + 395); g.scale(Math.max(0, k), Math.max(0, k)); pill("📸 تنزل اليوم بإنستقرام", 0, bob, 56, "#F2B705", "#10131f"); g.restore();
        txt(g, "🔎 ابحث: GOLDEN RATIO", W / 2, Y + 510, { sz: 42, w: 800, c: "#FFF3C4" }); }
      else if (d.cta === "yt") { txt(g, "🔔", W / 2, Y + 140, { sz: 100 }); txt(g, "حلقة جديدة كل إثنين وخميس", W / 2, Y + 265, { sz: 56, c: "#FFD54A", st: 5 }); g.save(); g.translate(W / 2, Y + 380); g.scale(Math.max(0, k), Math.max(0, k)); pill("📸 إنستقرام · 🎵 تيك توك", 0, bob, 52, "#F2B705", "#10131f"); g.restore();
        txt(g, "🔴 لايف الذهب كل يوم على تيك توك", W / 2, Y + 480, { sz: 40, w: 700, c: "#FFF3C4" }); txt(g, "🔎 GOLDEN RATIO بكل المنصات", W / 2, Y + 545, { sz: 34, w: 600, c: "#AEB3E0" }); }
      else { txt(g, "🤔", W / 2, Y + 140, { sz: 100 }); txt(g, "شنو تتوقع بالفكرة القادمة؟", W / 2, Y + 275, { sz: 58, c: "#FFD54A", st: 5 }); g.save(); g.translate(W / 2, Y + 400); g.scale(Math.max(0, k), Math.max(0, k)); pill("👇 اكتب بالتعليقات", 0, bob, 54, "#F2B705", "#10131f"); g.restore();
        txt(g, "➕ تابعنا علشان تلحق القادمة", W / 2, Y + 520, { sz: 38, w: 700, c: "#FFF3C4" }); }
      txt(g, "🤖 شخصيات ذكاء اصطناعي · محتوى تعليمي مو توصية", W / 2, Y + 615, { sz: 27, w: 600, c: "#8a8fb8", sh: false }); txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 665, { sz: 27, w: 500, c: "#8a8fb8", sh: false }); return; }
    DISC(); }
  function prPanel(g, t, seg, si, st, a, X, Y, PW) { const d = S.data, sp = d.stats || {}, ph = t - st;
    const pill = (s, cx, cy, sz, bg, fg, ap) => { g.save(); g.globalAlpha = a * (ap == null ? 1 : ap); g.font = "800 " + sz + "px " + FONT; const bw = g.measureText(s).width + sz * 1.6; rr(g, cx - bw / 2, cy - sz * .95, bw, sz * 1.9, sz * .95); g.fillStyle = bg; g.fill(); g.restore(); g.save(); g.globalAlpha = a * (ap == null ? 1 : ap); txt(g, s, cx, cy + 2, { sz, c: fg, sh: false }); g.restore(); };
    const AI = () => txt(g, "🤖 شخصيات ذكاء اصطناعي · محتوى تعليمي", W / 2, Y + 700, { sz: 27, w: 600, c: "#8a8fb8", sh: false });
    //--- ✈️ v17.91 (جاسم 22 ديسمبر «بسوي دعايه حق التليجرام… جهز مردوف وسبيچه للدعايه»): إعلان قناة التلغرام المجانية · tgH البداية · tgF شنو فيها · tgE ادخل الحين
    //--- ✈️ v18.45 (جاسم 27 ديسمبر «مردوف وسبيچه يسوون دعايه للتليجرام علشان الناس تدخل الدوانيه… فيديو يشرح بشكل بسيط واخر الفيديو حاب تكمل حياك تليجرام»)
    //    chH البداية (التحدي) · chI الشرح على الشارت · chQ السؤال 1·2·3 + الجواب بالديوانية · dgE النهاية (حياك التلغرام) — d.ch = { img, t, crop:[x,y,w,h] }
    if (seg.p === "chH" || seg.p === "chI" || seg.p === "chQ") { const C = d.ch || {}, im = IMG.ch, cr = C.crop || [50, 225, 980, 870], Q = seg.p === "chQ";
      card(g, X, Y, PW, 740, a, "rgba(42,171,238,.55)"); txt(g, seg.p === "chH" ? "☕ تحدي الديوانية" : Q ? "🤔 رقم كم؟" : eSafe(C.t || "⏸️ أي مستوى أقوى؟"), W / 2, Y + 70, { sz: 54, c: "#7FD3FF", st: 5 });
      if (im) { const dh = Q ? 520 : 600, dw = dh * cr[2] / cr[3], x0 = W / 2 - dw / 2, y0 = Y + 118, z = 1 + .05 * ease(ph / 6), ap = seg.p === "chH" ? back(ph / .5) : 1;
        g.save(); g.globalAlpha = a; rr(g, x0, y0, dw, dh, 24); g.clip(); g.translate(W / 2, y0 + dh / 2); g.scale(z * Math.max(.2, ap), z * Math.max(.2, ap)); g.drawImage(im, cr[0], cr[1], cr[2], cr[3], -dw / 2, -dh / 2, dw, dh); g.restore();
        if (seg.p === "chI") { const pz = .5 + .5 * Math.sin(t * 5); g.save(); g.globalAlpha = a * (.35 + .4 * pz); g.lineWidth = 6; g.strokeStyle = "#FFD54A"; rr(g, x0 + dw - 70, y0 + 8, 64, dh * .36, 30); g.stroke(); g.restore(); }
        if (Q) { g.save(); g.globalAlpha = a * .5; rr(g, x0, y0, dw, dh, 24); g.fillStyle = "#070a1e"; g.fill(); g.restore(); txt(g, "؟", W / 2, y0 + dh / 2 + 40 + Math.sin(t * 4) * 6, { sz: 220, c: "#FFD54A", st: 8 });
          ["1", "2", "3"].forEach((n, i) => { const ap2 = ease((ph - .2 - i * .3) / .35); if (ap2 > 0) pill(n, W / 2 + (1 - i) * 170, Y + 690, 54, "rgba(242,183,5,.95)", "#10131f", ap2); }); } }
      if (!Q) AI(); return; }
    if (seg.p === "dgE") { card(g, X, Y + 20, PW, 720, a, "rgba(42,171,238,.6)"); const k = back(ph / .5), bob = Math.sin(t * 6) * 8;
      txt(g, "حاب تكمل؟", W / 2, Y + 130, { sz: 80, c: "#FFD54A", st: 6 }); txt(g, "☕ حياك الديوانية بالتلغرام", W / 2, Y + 245, { sz: 60, c: "#7FD3FF", st: 5 });
      g.save(); g.translate(W / 2, Y + 380); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 380)); pill("✈️ الرابط بالبايو 👆", W / 2, Y + 380 + bob, 58, "#2AABEE", "#ffffff"); g.restore();
      txt(g, "🔒 جواب التحدي الليلة 10:30 · 13 خبير يشرحون", W / 2, Y + 505, { sz: 38, w: 800, c: "#FFF3C4" });
      txt(g, "GOLDEN RATIO", W / 2, Y + 600, { sz: 60, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية", W / 2, Y + 680, { sz: 26, w: 600, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "tgH") { card(g, X, Y, PW, 740, a, "rgba(42,171,238,.55)"); const k = back(ph / .5), bob = Math.sin(t * 3) * 10;
      g.save(); g.translate(W / 2, Y + 200 + bob); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 200)); txt(g, "✈️", W / 2, Y + 200, { sz: 170 }); g.restore();
      txt(g, "قناتنا بالتلغرام", W / 2, Y + 390, { sz: 78, c: "#7FD3FF", st: 6 });
      const ap = ease((ph - .5) / .4); if (ap > 0) pill("🎁 ببلاش — كل يوم", W / 2, Y + 520, 54, "rgba(242,183,5,.2)", "#FFE38A", ap);
      txt(g, "GOLDEN RATIO", W / 2, Y + 650, { sz: 60, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); return; }
    if (seg.p === "tgF") { card(g, X, Y, PW, 740, a, "rgba(42,171,238,.45)"); txt(g, "✈️ شنو بالقناة؟", W / 2, Y + 95, { sz: 60, c: "#7FD3FF", st: 4 });
      (d.feat || ["📊 تحليل الذهب كل يوم بالفيديو", "🎓 دروس مع مردوف وسبيچه", "🗳️ تصويت يومي: صاعد ولا هابط؟", "🏙️ مدينة كاملة بالعربي"]).slice(0, 4).forEach((s2, i) => { const yy = Y + 230 + i * 125, ap = ease((ph - .3 - i * .6) / .4); if (ap <= 0) return;
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 70, 0); rr(g, X + 40, yy - 52, PW - 80, 104, 30); g.fillStyle = "rgba(42,171,238,.12)"; g.fill(); txt(g, eSafe(s2), W / 2, yy, { sz: 44, w: 800 }); g.restore(); }); AI(); return; }
    if (seg.p === "tgE") { card(g, X, Y + 20, PW, 720, a, "rgba(42,171,238,.6)"); txt(g, "✈️ ادخل الحين", W / 2, Y + 140, { sz: 84, c: "#7FD3FF", st: 6 });
      const k = back(ph / .5); g.save(); g.translate(W / 2, Y + 300); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 300)); pill("👇 الرابط تحت الفيديو", W / 2, Y + 300 + Math.sin(t * 6) * 8, 56, "#2AABEE", "#ffffff"); g.restore();
      txt(g, "ابحث بالتلغرام: GOLDEN RATIO", W / 2, Y + 440, { sz: 42, w: 800, c: "#FFF3C4" });
      txt(g, "GOLDEN RATIO", W / 2, Y + 560, { sz: 64, lat: 1, ltr: 1, c: "#FFD54A", w: 800 });
      txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية · التداول فيه مخاطرة", W / 2, Y + 690, { sz: 26, w: 600, c: "#8a8fb8", sh: false }); return; }
    //--- 🎓 v17.89 (جاسم 22 ديسمبر «طبق ورتب»): فيديوهات القناة التعليمية من «محتوى الأدوات» (جمل مسجلة · ببلاش)
    //    d = { hdr, hook1, end:"esE", tool:"〰️ المتوسطات", kind:"o"|"l"|"my", stmt, ans:true|false, tm:[أوقات المحاضرة], lines:[{k,t,p,au}|{pause,p}] }
    //    p = esX الغلطة · esV الصح · esL الدرس · elQ السؤال · elA الجواب · elS الخلاصة · emQ خرافة ولا حقيقة؟ · emT العد · emA الجواب · esE النهاية
    const qCard = (badge, icon, lab, col, glow, txt0) => { card(g, X, Y, PW, 740, a, glow);
      const k = back(ph / .45); g.save(); g.translate(W / 2, Y + 150); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 150)); txt(g, icon, W / 2, Y + 150, { sz: 120 }); g.restore();
      txt(g, lab, W / 2, Y + 285, { sz: 60, c: col, st: 4 });
      let sz = 50, L2 = wrap(g, "«" + eSafe(txt0 || "") + "»", PW - 110, sz, 800); if (L2.length > 4) { sz = 42; L2 = wrap(g, "«" + eSafe(txt0 || "") + "»", PW - 110, sz, 800); }
      L2.slice(0, 5).forEach((l, i) => { const ap = ease((ph - .25 - i * .12) / .3); if (ap > 0) { g.save(); g.globalAlpha = a * ap; txt(g, l, W / 2, Y + 400 + i * (sz + 20), { sz, w: 800 }); g.restore(); } }); };
    if (/^e[sl][XVLQAS]$/.test(seg.p)) { const T = { esX: ["❌", "الغلطة الشايعة", "#FF8A80", "rgba(255,90,90,.45)"], esV: ["✅", "الصح", "#7CF29A", "rgba(37,211,102,.45)"], esL: ["💡", "الدرس", "#FFD54A", "rgba(255,213,74,.4)"],
        elQ: ["❓", "السؤال", "#9FC3FF", null], elA: ["💬", "الجواب", "#7CF29A", "rgba(37,211,102,.4)"], elS: ["📌", "الخلاصة", "#FFD54A", "rgba(255,213,74,.4)"] }[seg.p];
      qCard((d.kind === "o" ? "🙅 غلطة شايعة · " : "🎓 درس الدقيقة · ") + (d.tool || ""), T[0], T[1], T[2], T[3], seg.say); AI(); return; }
    if (seg.p === "emQ" || seg.p === "emT") { card(g, X, Y, PW, 740, a, "rgba(159,195,255,.35)"); txt(g, "🤔 خرافة ولا حقيقة؟", W / 2, Y + 95, { sz: 60, c: "#FFD54A", st: 5 });
      let sz = 52, L2 = wrap(g, "«" + eSafe(d.stmt || "") + "»", PW - 110, sz, 800); if (L2.length > 4) { sz = 44; L2 = wrap(g, "«" + eSafe(d.stmt || "") + "»", PW - 110, sz, 800); }
      L2.slice(0, 5).forEach((l, i) => txt(g, l, W / 2, Y + 230 + i * (sz + 18), { sz, w: 800 }));
      const by = Y + 540; pill("✅ حقيقة", W / 2 + 160, by, 46, "rgba(37,211,102,.22)", "#7CF29A"); pill("❌ خرافة", W / 2 - 160, by, 46, "rgba(255,90,90,.22)", "#FF8A80");
      if (seg.p === "emT") { const n = Math.max(1, 3 - Math.floor(ph)), pu = 1 + .15 * Math.sin((ph % 1) * Math.PI); g.save(); g.translate(W / 2, Y + 670); g.scale(pu, pu); g.translate(-W / 2, -(Y + 670)); txt(g, "⏳ " + n, W / 2, Y + 670, { sz: 64, c: "#FFD54A", st: 5 }); g.restore(); }
      else txt(g, "👇 شنو رايك؟ تفاعل بـ 👍 حقيقة أو 👎 خرافة", W / 2, Y + 680, { sz: 32, w: 700, c: "#FFF3C4" }); return; }
    if (seg.p === "emA") { const ok = d.ans === true; card(g, X, Y, PW, 740, a, ok ? "rgba(37,211,102,.55)" : "rgba(255,90,90,.55)");
      const k = back(ph / .5); g.save(); g.translate(W / 2, Y + 170); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 170)); txt(g, ok ? "✅ حقيقة!" : "❌ خرافة!", W / 2, Y + 170, { sz: 110, c: ok ? "#7CF29A" : "#FF8A80", st: 6 }); g.restore();
      let sz = 46, L2 = wrap(g, eSafe(seg.say || ""), PW - 110, sz, 800); if (L2.length > 5) { sz = 40; L2 = wrap(g, eSafe(seg.say || ""), PW - 110, sz, 800); }
      L2.slice(0, 6).forEach((l, i) => txt(g, l, W / 2, Y + 330 + i * (sz + 18), { sz, w: 800 })); AI(); return; }
    if (seg.p === "esE") { card(g, X, Y + 20, PW, 720, a, "rgba(37,211,102,.5)"); txt(g, "🎓 المحاضرة كاملة بالمجلس", W / 2, Y + 130, { sz: 62, c: "#FFD54A", st: 5 });
      (d.tm || []).slice(0, 3).forEach((s2, i) => { const ap = ease((ph - .2 - i * .25) / .3); if (ap > 0) pillC(g, "🕘 " + s2, Y + 240 + i * 82, "rgba(242,183,5,.2)", "#FFE38A", 38, a * ap); });
      const y2 = Y + 260 + Math.max(1, Math.min(3, (d.tm || []).length)) * 82; txt(g, "👇 الرابط بوصف القناة", W / 2, y2, { sz: 38, w: 700, c: "#FFF3C4" });
      pill("📢 شارك القناة مع ربعك", W / 2, y2 + 105 + Math.sin(t * 6) * 6, 44, "#25D366", "#06301a");
      txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية", W / 2, Y + 700, { sz: 27, w: 600, c: "#8a8fb8", sh: false }); return; }
    //--- ☀️ v17.86 (جاسم 22 ديسمبر «سوي فيديو مردوف وسبيچه علشان بالصوت يجذبون ناس اكثر»): «شنو عندنا اليوم؟» لقناة الواتساب
    //    d = { hdr, date, hook1, end:"dyE", tease:[…], crs:{t, tm:[…]}, ev:[[إيموجي, وقت, اسم]…], lines:[{k,t,p,au}] } · p = dyH البداية · dyC دورة اليوم · dyT جدول اليوم · dyE النهاية
    if (seg.p === "dyH") { card(g, X, Y, PW, 740, a); hookBan(g, X, Y, PW, a, "day", (d.bn || "☀️ صباح الخير" + (d.date ? " · " + d.date : "")), (d.bs || "شنو عندنا اليوم؟"));   /* 👻 v18.05 bn/bs = عنوان سناب (قهوة الصباح · المحاضرة) */
      (d.tease || ["🎓 دورة اليوم", "☀️ فطور الذهب", "⚡ قبل الأخبار"]).slice(0, 3).forEach((s2, i) => { const ap = back((ph - .35 - i * .3) / .45); if (ap <= 0) return; const cy = Y + 360 + i * 115; g.save(); g.translate(W / 2, cy); g.scale(ap, ap); g.translate(-W / 2, -cy); pill(s2, W / 2, cy, 46, "rgba(242,183,5,.16)", "#FFE38A", Math.min(1, ap)); g.restore(); }); AI(); return; }
    if (seg.p === "dyC") { const C = d.crs || {}; card(g, X, Y, PW, 740, a, "rgba(255,213,74,.4)"); txt(g, "🎓 دورة اليوم", W / 2, Y + 95, { sz: 58, c: "#FFD54A", st: 4 });
      let sz = 62; const ct = eSafe(C.t || ""); let L2 = wrap(g, ct, PW - 120, sz, 900); if (L2.length > 2) { sz = 50; L2 = wrap(g, ct, PW - 120, sz, 900); } L2 = L2.slice(0, 2); L2.forEach((l, i) => txt(g, l, W / 2, Y + 205 + i * (sz + 16), { sz, w: 900 }));
      const y0 = Y + 230 + L2.length * (sz + 16); txt(g, "اختار وقتك (نفس الدورة)", W / 2, y0, { sz: 38, w: 700, c: "#AEB3E0" });
      (C.tm || []).slice(0, 3).forEach((s2, i) => { const ap = ease((ph - .4 - i * .5) / .35); if (ap <= 0) return; pillC(g, "🕘 " + s2, y0 + 82 + i * 82, "rgba(242,183,5,.2)", "#FFE38A", 40, a * ap); });
      txt(g, "🎤 مع مردوف وسبيچه بالمجلس", W / 2, Y + 712, { sz: 30, w: 700, c: "#FFF3C4" }); return; }
    if (seg.p === "tlC") { const T = d.tl || {}, E = T.ex || {}, V = (T.v || [])[seg.v || 0] || {}, col = E.c || "#F2B705"; card(g, X, Y, PW, 740, a, "rgba(255,213,74,.45)");   //--- 🧰 v18.12 «من شنطة الخبير» (جاسم 24 ديسمبر 22:08 «الخبير يشرح على الشارت الحقيقي ويشرح اداته على كذا فريم ويطبق باحترافيه»): شموع حقيقية بدون أسعار + فريمات + مناطق/مستويات/علامات/صندوق الوقف والهدف
      const im = IMG.tl; if (im) { const sh2 = im.height * .46, ih = 150, iw = im.width * ih / sh2; g.save(); g.globalAlpha = a; rr(g, X + 24, Y + 14, iw + 8, ih, 22); g.fillStyle = "rgba(242,183,5,.12)"; g.fill(); g.clip(); g.drawImage(im, 0, 0, im.width, sh2, X + 28, Y + 14, iw, ih); g.restore(); }
      txt(g, "🧰 من شنطة الخبير", X + PW - 40, Y + 52, { sz: 34, w: 800, c: "#FFF3C4", al: "right" }); txt(g, eSafe((E.i || "") + " " + (E.n || "") + " · " + (E.tool || "")), X + PW - 40, Y + 100, { sz: 30, w: 700, c: col, al: "right" });
      const TF = T.tfs || ["اليومي", "4 ساعات", "الساعة", "15 دقيقة"]; if (V.kind !== "card") { g.font = "800 26px " + FONT; const gap = 12, ws = TF.map(s2 => g.measureText(s2).width + 34), tw = ws.reduce((p, q) => p + q, 0) + gap * (TF.length - 1); let cx = W / 2 + tw / 2;
        TF.forEach((s2, i) => { const on = i === V.tf, w2 = ws[i]; g.save(); g.globalAlpha = a; rr(g, cx - w2, Y + 132, w2, 44, 22); g.fillStyle = on ? col : "rgba(255,255,255,.08)"; g.fill(); g.restore(); txt(g, s2, cx - w2 / 2, Y + 155, { sz: 26, w: 800, c: on ? "#10131f" : "#AEB3E0", sh: false }); cx -= w2 + gap; }); }
      if (V.ti) txt(g, eSafe(V.ti), W / 2, Y + 212, { sz: 38, w: 800, c: "#fff" });
      if (V.kind === "card") { const L = V.rows || []; L.forEach((r2, i) => { const ap = ease((ph - .2 - i * .35) / .4); if (ap <= 0) return; const yy = Y + 290 + i * 104; g.save(); g.globalAlpha = a * ap; rr(g, X + 50, yy - 40, PW - 100, 84, 26); g.fillStyle = r2[2] || "rgba(255,255,255,.07)"; g.fill(); g.restore();
          txt(g, eSafe(r2[0]), X + PW - 80, yy, { sz: 36, w: 800, c: r2[3] || "#fff", al: "right" }); if (r2[1]) txt(g, eSafe(r2[1]), X + 80, yy, { sz: 34, w: 800, c: r2[3] || "#FFD54A", al: "left" }); });
        if (V.ft) pillC(g, eSafe(V.ft), Y + 640, "rgba(242,183,5,.18)", "#FFE38A", 32, a); txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية", W / 2, Y + 705, { sz: 24, w: 600, c: "#8a8fb8", sh: false }); return; }
      const x0 = X + 40, x1 = X + PW - 40, y0 = Y + 246, y1 = Y + 612, C = V.cd || [], n = Math.max(1, C.length), cw = (x1 - x0) / n, Yv = v => y1 - (y1 - y0) * v, Xi = i => x0 + i * cw + cw / 2;
      g.save(); g.globalAlpha = a; rr(g, x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20, 18); g.fillStyle = "rgba(6,8,28,.55)"; g.fill(); g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = 1; for (let k = 1; k < 5; k++) { const yy = y0 + (y1 - y0) * k / 5; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke(); } g.restore();
      const zp = V.na ? 1 : ease((ph - .5) / .5);
      (V.zones || []).forEach(z => { if (zp <= 0) return; const ya = Yv(Math.max(z.a, z.b)), yb = Yv(Math.min(z.a, z.b)), xa = z.i0 != null ? Xi(z.i0) - cw / 2 : x0; g.save(); g.globalAlpha = a * zp; g.fillStyle = z.c || "rgba(46,212,122,.18)"; g.fillRect(xa, ya, x1 - xa, Math.max(4, yb - ya)); g.restore();
        if (z.t) txt(g, eSafe(z.t), x1 - 12, yb + 22, { sz: 24, w: 800, c: z.tc || "#7CF0B0", al: "right" }); });
      const shown = V.cut != null && ph < (V.at || 1.2) ? V.cut : n;
      C.forEach(([o, h2, l, c], i) => { if (i >= shown) return; const ap = V.na ? 1 : ease((ph - i * (V.cut != null && i >= V.cut ? 0 : .012)) / .25); if (ap <= 0) return; const x = Xi(i), up = c >= o, hl = V.hi && i >= V.hi[0] && i <= V.hi[1];
        g.save(); g.globalAlpha = a * ap * (V.hi && !hl ? .55 : 1); g.strokeStyle = g.fillStyle = up ? "#3DD68C" : "#FF5A5A"; g.lineWidth = Math.max(1.5, Math.min(3, cw * .18)); g.beginPath(); g.moveTo(x, Yv(h2)); g.lineTo(x, Yv(l)); g.stroke(); const ya = Yv(Math.max(o, c)), yb = Yv(Math.min(o, c)); g.fillRect(x - cw * .34, ya, cw * .68, Math.max(2.5, yb - ya)); g.restore(); });
      (V.lv || []).forEach(L => { const ap = ease((ph - (L.d || .7)) / .4); if (ap <= 0) return; const yy = Yv(L.y), xa = L.i0 != null ? Xi(L.i0) : x0; g.save(); g.globalAlpha = a * ap; g.strokeStyle = L.c || "#FF5A5A"; g.lineWidth = 3; if (L.dash !== false) g.setLineDash([12, 9]); g.beginPath(); g.moveTo(xa, yy); g.lineTo(x1, yy); g.stroke(); g.restore();
        if (L.t) { g.save(); g.globalAlpha = a * ap; g.font = "800 24px " + FONT; const bw = g.measureText(eSafe(L.t)).width + 24; rr(g, xa + 6, yy - 19, bw, 38, 19); g.fillStyle = L.c || "#FF5A5A"; g.fill(); g.restore(); txt(g, eSafe(L.t), xa + 6 + bw / 2, yy + 1, { sz: 24, w: 800, c: L.tc || "#10131f", sh: false }); } });
      if (V.box && ph > (V.box.d || .9)) { const B2 = V.box, ap = ease((ph - (B2.d || .9)) / .5), xa = Xi(B2.i0) - cw / 2, xb = Xi(B2.i1) + cw / 2, ye = Yv(B2.e), ys = Yv(B2.s), yt = Yv(B2.tp);
        g.save(); g.globalAlpha = a * ap; g.fillStyle = "rgba(255,90,90,.26)"; g.fillRect(xa, ye, xb - xa, ys - ye); g.fillStyle = "rgba(46,212,122,.24)"; g.fillRect(xa, yt, xb - xa, ye - yt); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, ye); g.lineTo(xb, ye); g.stroke(); g.restore();
        txt(g, "🎯 الهدف", (xa + xb) / 2, yt + 26, { sz: 26, w: 800, c: "#7CF0B0" }); txt(g, "🛑 الوقف", (xa + xb) / 2, ys - 22, { sz: 26, w: 800, c: "#FF9AA2" }); if (B2.t) txt(g, eSafe(B2.t), (xa + xb) / 2, ye - 22, { sz: 24, w: 800, c: "#fff" }); }
      (V.mk || []).forEach(M => { const ap = back(Math.min(1, (ph - (M.d || 1)) / .45)); if (ph < (M.d || 1)) return; const x = Xi(M.i), y = Yv(M.y), up = M.up !== false; g.save(); g.globalAlpha = a; g.strokeStyle = M.c || "#FFD54A"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 16 * Math.max(.2, ap), 0, Math.PI * 2); g.stroke(); g.restore();
        if (M.t) { let ly = y + (up ? -58 : 58); if (ly + 24 > y1 + 4) ly = y - 58; if (ly - 24 < y0 - 4) ly = y + 58; g.save(); g.globalAlpha = a * Math.min(1, Math.max(0, ap)); g.font = "800 28px " + FONT; const bw = g.measureText(eSafe(M.t)).width + 28, lx = Math.max(x0, Math.min(x1 - bw, x - bw / 2)); rr(g, lx, ly - 22, bw, 44, 22); g.fillStyle = M.c || "#FFD54A"; g.fill(); g.restore(); txt(g, eSafe(M.t), lx + bw / 2, ly + 1, { sz: 28, w: 800, c: "#10131f", sh: false }); } });
      txt(g, eSafe(T.note || "📊 شارت الذهب الحقيقي — مثال تعليمي مو توصية"), W / 2, Y + 650, { sz: 25, w: 700, c: "#AEB3E0", sh: false });
      txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية · بدون أسعار", W / 2, Y + 700, { sz: 23, w: 600, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "skC") { const K = d.sk || {}; card(g, X, Y, PW, 740, a, "rgba(255,213,74,.5)");   //--- 😂 v18.06 مواقف مردوف وسبيچه: الإيموجي + العنوان + سبب اليوم + شموع الساعة الحقيقية (نسب بس — بدون أسعار)
      txt(g, "😂 مواقف مردوف وسبيچه", W / 2, Y + 70, { sz: 40, w: 800, c: "#FFF3C4" });
      const k0 = Math.max(0, back(Math.min(1, ph / .5))), bob = Math.sin(t * 5) * 6; g.save(); g.translate(W / 2, Y + 175 + bob); g.scale(k0, k0); txt(g, K.e || "😂", 0, 0, { sz: 120 }); g.restore();
      txt(g, eSafe(K.ti || ""), W / 2, Y + 300, { sz: 58, c: "#FFD54A" });
      if (K.why) { let s3 = eSafe(K.why); g.font = "800 32px " + FONT; while (g.measureText(s3).width > PW - 120 && s3.includes(" ")) s3 = s3.replace(/\s+\S*$/, "") + "…"; pill(s3, W / 2, Y + 375, 32, "rgba(255,255,255,.12)", "#FFF3C4"); }
      const by = Y + 425, bh = 225, two = (K.cd || []).length && (K.pd || []).length;   //--- 😂 v18.08 «ارسم الشموع يدوي وركبها مع التوضيحيه»: K.cd شموع الذهب الحقيقية (يسار) + K.pd المثال التوضيحي (يمين)
      const drawC = (C, bx, bw, lbl, t0) => { if (!C.length) return; const n = C.length, cw = bw / n; C.forEach(([o, h2, l, c], i) => { const ap = ease((ph - t0 - i * .04) / .3); if (ap <= 0) return; const x = bx + i * cw + cw / 2, Yv = v => by + bh - v * bh, up = c >= o;
        g.save(); g.globalAlpha = a * ap; g.strokeStyle = g.fillStyle = up ? "#3DD68C" : "#FF5A5A"; g.lineWidth = two ? 2 : 3; g.beginPath(); g.moveTo(x, Yv(h2)); g.lineTo(x, Yv(l)); g.stroke(); const y1 = Yv(Math.max(o, c)), y2 = Yv(Math.min(o, c)); g.fillRect(x - cw * .32, y1, cw * .64, Math.max(3, y2 - y1)); g.restore(); });
        txt(g, eSafe(lbl), bx + bw / 2, by + bh + 32, { sz: two ? 22 : 24, w: 700, c: "#9aa0d0" }); };
      if (two) { const bw2 = (PW - 160) / 2; drawC(K.pd, X + 100 + bw2, bw2, K.pl || "📐 مثال توضيحي", .3); drawC(K.cd, X + 60, bw2, K.cl || "📊 شموع الذهب الحقيقية", .3 + 1.2);
        g.save(); g.globalAlpha = a * .35; g.strokeStyle = "#FFD54A"; g.lineWidth = 2; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(X + PW / 2, by - 10); g.lineTo(X + PW / 2, by + bh + 10); g.stroke(); g.restore(); }
      else drawC(K.cd || [], X + 60, PW - 120, K.cl || "شموع الساعة · آخر 24 ساعة", .3);   //--- v18.07 مكتبة المواقف: K.cl = «📐 مثال توضيحي»
      if (K.img && IMG.sk && si >= 2) { const im = IMG.sk, ih = two ? 250 : 360, iw = im.width * ih / im.height, ap = Math.max(0, Math.min(1, back((ph) / .5))); g.save(); g.globalAlpha = a * ap;
        if (two) g.drawImage(im, X + 30, Y + 85 - (1 - ap) * 40, iw, ih); else g.drawImage(im, X + PW - iw - 30, Y + 330 - (1 - ap) * 60, iw, ih); g.restore(); }
      txt(g, "🤖 شخصيات ذكاء اصطناعي · تعليم مو توصية", W / 2, Y + 712, { sz: 24, w: 600, c: "#9aa0d0" }); return; }
    if (seg.p === "xpC") { const E = d.xp || {}, col = E.c || "#F2B705"; card(g, X, Y, PW, 740, a, col);   //--- 🧑‍🏫 v18.05 خبير اليوم: الصورة + الاسم + اللقب + 3 فوايد
      txt(g, "🧑‍🏫 خبير اليوم", W / 2, Y + 70, { sz: 40, w: 800, c: "#FFF3C4" });
      const im = IMG.xp; if (im) { const ih = 470, iw = im.width * ih / im.height, ap = Math.max(0, Math.min(1, back(ph / .5))); g.save(); g.globalAlpha = a * ap; g.drawImage(im, X + 30, Y + 110 + (1 - ap) * 40, iw, ih); g.restore(); }
      const RX0 = X + PW - 50, TW = PW - 360; txt(g, (E.i || "") + " " + (E.n || ""), RX0, Y + 160, { sz: 70, al: "right", c: col });
      txt(g, E.t || "", RX0, Y + 235, { sz: 38, al: "right", c: "#FFF3C4", w: 700 });
      pill("خبير " + (E.tool || ""), RX0 - 150, Y + 310, 34, col, "#111");
      (E.b || []).slice(0, 3).forEach((s2, i) => { const ap = ease((ph - .8 - i * .6) / .4); if (ap <= 0) return; let sz = 34, s3 = "✅ " + eSafe(s2); g.font = "700 " + sz + "px " + FONT; while (sz > 24 && g.measureText(s3).width > TW) { sz -= 2; g.font = "700 " + sz + "px " + FONT; }
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 40, 0); txt(g, s3, RX0, Y + 410 + i * 92, { sz, al: "right", w: 700 }); g.restore(); });
      txt(g, "تعليم عام · مو توصية", W / 2, Y + 700, { sz: 28, w: 600, c: "#9aa0d0" }); return; }
    if (seg.p === "dyT") { card(g, X, Y, PW, 740, a); txt(g, d.tt || "📅 جدول اليوم", W / 2, Y + 95, { sz: 58, c: "#FFD54A" });
      const R = (d.ev || []).slice(0, 4), gap = R.length > 3 ? 125 : 150; R.forEach(([e, tm, s2], i) => { const yy = Y + 240 + i * gap, ap = ease((ph - .3 - i * .5) / .4); if (ap <= 0) return;
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 60, 0); rr(g, X + 40, yy - 57, PW - 80, 114, 30); g.fillStyle = "rgba(255,255,255,.07)"; g.fill();
        txt(g, e, X + PW - 95, yy, { sz: 52 }); txt(g, tm, X + PW - 160, yy - 24, { sz: 34, w: 800, c: "#FFD54A", al: "right" });
        let sz = 40, s3 = eSafe(s2).replace(/\s*\([^)]*\)/g, ""); g.font = "800 " + sz + "px " + FONT; while (sz > 30 && g.measureText(s3).width > PW - 260) { sz -= 2; g.font = "800 " + sz + "px " + FONT; } while (g.measureText(s3).width > PW - 260 && s3.includes(" ")) s3 = s3.replace(/[\s،,]+\S*…?$/, "") + "…"; txt(g, s3, X + PW - 160, yy + 26, { sz, al: "right" }); g.restore(); }); return; }
    if (seg.p === "dyE") { card(g, X, Y + 20, PW, 720, a, "rgba(37,211,102,.55)"); const k = back(ph / .5), bob = Math.sin(t * 6) * 8;
      txt(g, d.eh || "📲 خلك معانا", W / 2, Y + 150, { sz: 80, c: "#FFD54A", st: 6 });   //--- v18.09 جاسم 24 ديسمبر: العبارة القديمة انمسحت من كل مكان
      g.save(); g.translate(W / 2, Y + 300); g.scale(Math.max(0, k), Math.max(0, k)); g.translate(-W / 2, -(Y + 300)); pill(d.e1 || "📢 تابع قناتنا بالواتساب", W / 2, Y + 300 + bob, 52, d.e1c || "#25D366", d.e1t || "#06301a"); g.restore();
      txt(g, d.e2 || "📝 سجّل بالموقع — الرابط بوصف القناة", W / 2, Y + 440, { sz: 40, w: 700, c: "#FFF3C4" });
      txt(g, "GOLDEN RATIO", W / 2, Y + 555, { sz: 76, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); AI(); return; }
    if (seg.p === "prH") { card(g, X, Y + 20, PW, 720, a, "rgba(255,213,74,.4)");
      const k = back((ph - .15) / .5); g.save(); g.translate(W / 2, Y + 200); g.scale(k, k); g.translate(-W / 2, -(Y + 200)); txt(g, "وين رايح الذهب؟", W / 2, Y + 170, { sz: 92, c: "#FFD54A", st: 6 }); txt(g, "👀", W / 2, Y + 290, { sz: 96 }); g.restore();
      const x0 = X + 90, x1 = X + PW - 90, y0 = Y + 420, y1 = Y + 620, gp = ease((ph - .3) / 2), P = [0, .25, .15, .45, .35, .62, .5, .78, .7, .95], n = Math.max(2, Math.ceil(P.length * gp));
      g.save(); g.lineWidth = 8; g.lineJoin = "round"; g.strokeStyle = "#F2B705"; g.shadowColor = "#F2B705"; g.shadowBlur = 20; g.beginPath(); P.slice(0, n).forEach((v, i) => { const x = x0 + (x1 - x0) * i / (P.length - 1), y = y1 - (y1 - y0) * v; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.restore();
      if (gp > .95) txt(g, "؟", x1 + 30, y0 - 20 + Math.sin(t * 5) * 8, { sz: 70, c: "#FFF3C4" }); AI(); return; }
    if (seg.p === "prI") { card(g, X, Y + 40, PW, 700, a); txt(g, "👋", W / 2, Y + 160, { sz: 110 }); txt(g, "مردوف وسبيچه", W / 2, Y + 300, { sz: 92, c: "#FFD54A", st: 6 });
      txt(g, "من قولدن ريشيو", W / 2, Y + 410, { sz: 54, w: 700, c: "#FFF3C4" }); pill("تحليل الذهب بالكويتي 🇰🇼", W / 2, Y + 530, 40, "rgba(242,183,5,.18)", "#FFE38A", ease((ph - .5) / .4)); AI(); return; }
    if (seg.p === "prF") { card(g, X, Y, PW, 730, a); txt(g, d.fT || "📲 شنو تلقى بالقناة؟", W / 2, Y + 95, { sz: 56, c: "#FFD54A" });
      [["📊", "تحليل الذهب كل يوم"], ["🌏", "ملخص آسيا ولندن ونيويورك"], ["📚", "دروس سهلة للمبتدئين"], ["🎬", "فيديوهات مردوف وسبيچه"]].forEach(([e, s], i) => { const yy = Y + 230 + i * 125, ap = ease((ph - .3 - i * .45) / .4); if (ap <= 0) return;
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 60, 0); rr(g, X + 50, yy - 52, PW - 100, 104, 30); g.fillStyle = "rgba(255,255,255,.07)"; g.fill(); txt(g, s, X + PW - 170, yy, { sz: 46, al: "right" }); txt(g, e, X + PW - 100, yy, { sz: 54 }); g.restore(); }); return; }
    if (seg.p === "prP") { card(g, X, Y + 40, PW, 660, a); txt(g, "📊 تصويت كل يوم", W / 2, Y + 140, { sz: 58, c: "#FFD54A" }); txt(g, "الذهب يسكّر صاعد ولا هابط؟", W / 2, Y + 250, { sz: 56, w: 800 });
      const pk = Math.floor(ph / .9) % 2; [["📈 صاعد", "#2ED47A", W / 2 + 200], ["📉 هابط", "#FF4D4D", W / 2 - 200]].forEach(([s, c, cx], i) => { const on = ph > .6 && pk === i, sc = on ? 1.08 : 1; g.save(); g.translate(cx, Y + 420); g.scale(sc, sc); g.translate(-cx, -(Y + 420)); g.globalAlpha = a;
        rr(g, cx - 170, Y + 360, 340, 120, 60); g.fillStyle = on ? c : "rgba(255,255,255,.08)"; g.fill(); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); g.restore(); txt(g, s, cx, Y + 422, { sz: 52, c: on ? "#10131f" : "#fff", sh: !on }); if (on) txt(g, "👆", cx + 110, Y + 500 + Math.sin(t * 9) * 6, { sz: 64 }); });
      txt(g, "شاركنا توقعك 😉", W / 2, Y + 600, { sz: 44, w: 700, c: "#FFF3C4" }); return; }
    if (seg.p === "prR") { const x = X + 30, w = PW - 60, n = +sp.n || 0, wn = +sp.w || 0, tot = Math.round((+sp.tot || 0) * 100) / 100; ipadCard(g, x, Y + 30, w, 690, a, "rgba(46,212,122,.45)");
      txt(g, n ? "📊 نتايجنا آخر 30 يوم" : "📊 كل صفقاتنا مسجلة", W / 2, Y + 125, { sz: 58, c: "#FFD54A", st: 4 });
      if (!n) { [["✅", "الرابحة"], ["❌", "والخاسرة"], ["🔢", "كل توصية برقمها ووقتها"], ["🌐", "بالموقع — أول بأول"]].forEach(([e, s2], i) => { const yy = Y + 240 + i * 92, ap = ease((ph - .3 - i * .35) / .4); if (ap <= 0) return;
          g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 50, 0); txt(g, s2, x + w - 150, yy, { sz: 46, al: "right" }); txt(g, e, x + w - 85, yy, { sz: 50 }); g.restore(); }); }
      if (n) { const rows = [["📋 التوصيات", String(n)], ["✅ رابحة", wn + "  (" + Math.round(wn * 100 / n) + "%)"]]; rows.forEach(([k, v], i) => { const yy = Y + 235 + i * 80, ap = ease((ph - .3 - i * .3) / .4); g.save(); g.globalAlpha = a * ap; txt(g, k, x + w - 60, yy, { sz: 44, al: "right" }); txt(g, v, x + 70, yy, { sz: 48, al: "left", lat: 1, ltr: 1, c: "#FFD54A" }); g.restore(); });
        const ap = ease((ph - 1) / .5), pos = tot >= 0; g.save(); g.globalAlpha = a * ap; rr(g, x + 50, Y + 380, w - 100, 150, 34); g.fillStyle = pos ? "rgba(46,212,122,.16)" : "rgba(255,77,77,.14)"; g.fill(); g.restore();
        g.save(); g.globalAlpha = a * ap; txt(g, (pos ? "+" : "−") + Math.abs(tot) + "$", W / 2, Y + 438, { sz: 84, lat: 1, ltr: 1, w: 900, c: pos ? "#7CF0B0" : "#FF9AA2" }); txt(g, "لكل 0.01 لوت", W / 2, Y + 500, { sz: 34, w: 600, c: "#AEB3E0" }); g.restore(); }
      if (n) txt(g, "✅ كل الصفقات مسجلة — الربح والخسارة", W / 2, Y + 590, { sz: 38, w: 700, c: "#FFF3C4" }); else txt(g, "👀 تابعها بنفسك", W / 2, Y + 610, { sz: 42, w: 800, c: "#7CF0B0" }); txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 670, { sz: 27, w: 500, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "prV") { card(g, X, Y + 40, PW, 640, a, "rgba(255,213,74,.45)"); txt(g, "💎", W / 2, Y + 165, { sz: 110 }); txt(g, "التوصيات لايف", W / 2, Y + 300, { sz: 84, c: "#FFD54A", st: 6 }); txt(g, "للمشتركين أول بأول", W / 2, Y + 395, { sz: 50, w: 700 });
      const k = back((ph - .6) / .5); g.save(); g.translate(W / 2, Y + 515); g.scale(k, k); g.translate(-W / 2, -(Y + 515)); pill("🎁 شهر مجاني", W / 2, Y + 515, 56, "#F2B705", "#10131f"); g.restore();
      txt(g, "التداول فيه مخاطرة", W / 2, Y + 640, { sz: 27, w: 500, c: "#8a8fb8", sh: false }); return; }
    //--- 🏆 v16.04 (جاسم 12 ديسمبر «البوست ابي بس مردوف وسبيچه» · فكرة 6): مسابقة الأسبوع بفيديو — d.end = "ctE" · d.hdr
    //--- 📌 v16.04 (جاسم 12 ديسمبر «3 طبق»): ريلز مثبتة «من إحنا» و«شلون تستفيد» — abE نهاية · hwA الجدول · hwD «ذهب» بالخاص
    if (seg.p === "abE") { card(g, X, Y + 20, PW, 720, a, "rgba(255,213,74,.45)"); const k = back(ph / .5); g.save(); g.translate(W / 2, Y + 175); g.scale(k, k); g.translate(-W / 2, -(Y + 175)); pill("➕ تابعنا", W / 2, Y + 175, 72, "#F2B705", "#10131f"); g.restore();
      txt(g, "GOLDEN RATIO", W / 2, Y + 340, { sz: 84, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); txt(g, "📊 النتايج كاملة بالموقع — الرابط بالبايو", W / 2, Y + 470, { sz: 40, w: 700, c: "#7CF0B0" });
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 560, { sz: 27, w: 500, c: "#8a8fb8", sh: false }); AI(); return; }
    if (seg.p === "hwA") { card(g, X, Y, PW, 730, a); txt(g, "📅 كل يوم عندنا", W / 2, Y + 95, { sz: 58, c: "#FFD54A" });
      [["☀️", "9 الصبح — برنامج اليوم"], ["📊", "10:30 — تحليل الذهب اليوم"], ["📚", "7 المسا — درس اليوم"], ["🏆", "كل أحد — مسابقة الأسبوع"]].forEach(([e, s2], i) => { const yy = Y + 230 + i * 125, ap = ease((ph - .3 - i * .45) / .4); if (ap <= 0) return;
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 60, 0); rr(g, X + 50, yy - 52, PW - 100, 104, 30); g.fillStyle = "rgba(255,255,255,.07)"; g.fill(); txt(g, s2, X + PW - 170, yy, { sz: 44, al: "right" }); txt(g, e, X + PW - 100, yy, { sz: 54 }); g.restore(); }); return; }
    if (seg.p === "hwD") { card(g, X, Y + 20, PW, 720, a, "rgba(56,170,240,.45)"); txt(g, "💬", W / 2, Y + 170, { sz: 120 }); txt(g, "اكتب «ذهب»", W / 2, Y + 320, { sz: 92, c: "#FFD54A", st: 6 }); txt(g, "بالتعليقات تحت أي ريل", W / 2, Y + 420, { sz: 48, w: 700 });
      const k = back((ph - .5) / .5); g.save(); g.translate(W / 2, Y + 540); g.scale(k, k); g.translate(-W / 2, -(Y + 540)); pill("📩 يوصلك درس اليوم بالخاص", W / 2, Y + 540, 50, "#F2B705", "#10131f"); g.restore(); return; }
    //--- 🎣 v16.10 المسابقة: السؤال بشريط بنفسجي + صاعد/هابط + الجايزة من أول ثانية (غلاف الريل بالشبكة)
    if (seg.p === "ctH" && S.data.hook1) { card(g, X, Y, PW, 740, a); hookBan(g, X, Y, PW, a, "con", "🏆 مسابقة الأسبوع · كل أحد", "الذهب هالأسبوع… صاعد ولا هابط؟");
      [["📈 صاعد", "#2ED47A", W / 2 + 200], ["📉 هابط", "#FF4D4D", W / 2 - 200]].forEach(([s2, c, cx]) => { g.save(); g.globalAlpha = a; rr(g, cx - 175, Y + 300, 350, 130, 65); g.fillStyle = "rgba(255,255,255,.08)"; g.fill(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); g.restore(); txt(g, s2, cx, Y + 367, { sz: 56, c: "#fff" }); });
      txt(g, "💬 اكتب توقعك بالتعليقات", W / 2, Y + 500, { sz: 48, w: 800, c: "#FFF3C4" }); pillC(g, "🎁 الجايزة: أسبوع اشتراك مجاني", Y + 600, "#F2B705", "#10131f", 42, a);
      txt(g, "المسابقة غير مرتبطة بإنستقرام ولا برعايته", W / 2, Y + 700, { sz: 26, w: 500, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "ctH") { card(g, X, Y + 20, PW, 720, a, "rgba(255,213,74,.45)"); const k = back((ph - .1) / .5); g.save(); g.translate(W / 2, Y + 190); g.scale(k, k); g.translate(-W / 2, -(Y + 190)); txt(g, "🏆", W / 2, Y + 190, { sz: 150 }); g.restore();
      txt(g, "مسابقة الأسبوع", W / 2, Y + 380, { sz: 96, c: "#FFD54A", st: 6 }); pill("توقّع الذهب 👀", W / 2, Y + 520, 54, "rgba(242,183,5,.18)", "#FFE38A", ease((ph - .5) / .4)); AI(); return; }
    if (seg.p === "ctQ") { card(g, X, Y + 20, PW, 720, a); txt(g, "الذهب هالأسبوع", W / 2, Y + 115, { sz: 64, c: "#FFD54A" }); txt(g, "صاعد ولا هابط؟", W / 2, Y + 210, { sz: 74, w: 900 });
      const pk = Math.floor(ph / .9) % 2; [["📈 صاعد", "#2ED47A", W / 2 + 200], ["📉 هابط", "#FF4D4D", W / 2 - 200]].forEach(([s2, c, cx], i) => { const on = ph > .6 && pk === i; g.save(); g.globalAlpha = a; rr(g, cx - 170, Y + 280, 340, 112, 56); g.fillStyle = on ? c : "rgba(255,255,255,.08)"; g.fill(); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); g.restore(); txt(g, s2, cx, Y + 338, { sz: 50, c: on ? "#10131f" : "#fff", sh: !on }); });
      [["➕", "تابع الحساب"], ["💬", "اكتب «صاعد» أو «هابط» بالتعليقات"], ["⏰", "آخر موعد: الثلاثاء 11:59 المسا"]].forEach(([e, s2], i) => { const yy = Y + 470 + i * 85, ap = ease((ph - .4 - i * .35) / .4); if (ap <= 0) return;
        g.save(); g.globalAlpha = a * ap; g.translate((1 - ap) * 50, 0); txt(g, s2, X + PW - 140, yy, { sz: 42, al: "right" }); txt(g, e, X + PW - 80, yy, { sz: 46 }); g.restore(); }); return; }
    if (seg.p === "ctP") { card(g, X, Y + 20, PW, 720, a, "rgba(46,212,122,.45)"); txt(g, "🎁", W / 2, Y + 170, { sz: 120 }); txt(g, "الجايزة", W / 2, Y + 310, { sz: 70, c: "#FFD54A", st: 5 });
      const k = back((ph - .4) / .5); g.save(); g.translate(W / 2, Y + 430); g.scale(k, k); g.translate(-W / 2, -(Y + 430)); pill("أسبوع اشتراك مجاني", W / 2, Y + 430, 60, "#F2B705", "#10131f"); g.restore();
      txt(g, "🎲 السحب السبت بين اللي توقعوها صح", W / 2, Y + 560, { sz: 40, w: 700, c: "#7CF0B0" }); txt(g, "المسابقة غير مرتبطة بإنستقرام ولا برعايته", W / 2, Y + 660, { sz: 26, w: 500, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "ctE") { card(g, X, Y + 20, PW, 720, a, "rgba(255,213,74,.45)"); const bob = Math.sin(t * 6) * 8; txt(g, "شارك الحين", W / 2, Y + 200, { sz: 92, c: "#fff", st: 5 });
      pill("👇 اكتب توقعك بالتعليقات", W / 2, Y + 360 + bob, 52, "#F2B705", "#10131f", ease(ph / .4)); txt(g, "GOLDEN RATIO", W / 2, Y + 500, { sz: 76, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); AI(); return; }
    if (seg.p === "prE") { card(g, X, Y + 20, PW, 720, a, "rgba(56,170,240,.55)"); const k = back(ph / .5);
      g.save(); g.globalAlpha = a; g.translate(W / 2, Y + 160); g.scale(k, k); g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fillStyle = "#2AABEE"; g.fill(); g.restore(); txt(g, "✈️", W / 2, Y + 165, { sz: 96, sh: false });
      txt(g, "قناة تلغرام المجانية", W / 2, Y + 330, { sz: 64, c: "#fff", st: 5 }); txt(g, "GOLDEN RATIO", W / 2, Y + 420, { sz: 76, lat: 1, ltr: 1, c: "#FFD54A", w: 800 });
      const bob = Math.sin(t * 6) * 8; pill("👇 الرابط تحت الفيديو", W / 2, Y + 545 + bob, 50, "#F2B705", "#10131f", ease((ph - .4) / .4));
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 680, { sz: 27, w: 500, c: "#8a8fb8", sh: false }); return; } }
  //--- 🎣 v16.10 (جاسم 13 ديسمبر «طبق كل الافكار وافضل الافكار · نبي نوصل للعالميه»): شريط السؤال بلون القسم — نفس الشكل بكل الأقسام · أول لقطة = غلاف الريل بالشبكة
  const SECC = { day: ["#2563EB", "#fff"], edu: ["#F2B705", "#10131f"], ba: ["#16A34A", "#fff"], con: ["#7C3AED", "#fff"], bul: ["#E8C27A", "#10131f"], pin: ["#0E0E14", "#FFD54A"], wht: ["#FFFFFF", "#141a52"] };
  //--- 👑 v16.11 (جاسم 11:03 «هذي احس شكلهم ارتب» — دوائر الأقسام): theme "gold" = نفس هوية الأقسام: كحلي + إطار ذهبي + دائرة القسم (نفس أيقونة الهايلايت) · بدون أزرق/أخضر/بنفسجي
  const GOLD = () => !(S && S.data && S.data.theme === "color");   //--- ✅ v16.12 (جاسم 11:19 «طبق»): الذهبي افتراضي لكل الفيديوهات · theme:"color" = ألوان v16.10
  function hookGold(g, X, Y, PW, a, sec, tag, hook) { g.save(); g.globalAlpha = a; rr(g, X + 22, Y + 20, PW - 44, 230, 30); const gr = g.createLinearGradient(0, Y + 20, 0, Y + 250); gr.addColorStop(0, "#1f2678"); gr.addColorStop(1, "#0d1140"); g.fillStyle = gr; g.shadowColor = "rgba(242,183,5,.55)"; g.shadowBlur = 30; g.fill(); g.shadowBlur = 0; g.lineWidth = 5; g.strokeStyle = "#F2B705"; g.stroke(); g.restore();
    const im = sec === "pin" ? IMG.logoL : IMG["hl_" + sec], bs = 196, bx = X + PW - 40 - bs, by = Y + 37; if (im) { g.save(); g.globalAlpha = a; g.beginPath(); g.arc(bx + bs / 2, by + bs / 2, bs / 2, 0, 7); g.clip(); g.drawImage(im, bx, by, bs, bs); g.restore(); g.save(); g.globalAlpha = a; g.strokeStyle = "#F2B705"; g.lineWidth = 4; g.beginPath(); g.arc(bx + bs / 2, by + bs / 2, bs / 2, 0, 7); g.stroke(); g.restore(); }
    const tw = PW - 100 - bs, tx = X + 44 + tw / 2; if (tag) txt(g, tag, tx, Y + 60, { sz: 28, w: 700, c: "#FFD54A", sh: false });
    let sz = 58, HL = wrap(g, hook || "", tw, sz, 900); if (HL.length > 2) { sz = 50; HL = wrap(g, hook || "", tw, sz, 900); } HL = HL.slice(0, 2); HL.forEach((l, i) => txt(g, l, tx, Y + (HL.length > 1 ? 128 : 158) + i * (sz + 14), { sz, w: 900, c: "#fff", sh: false })); }
  function hookBan(g, X, Y, PW, a, sec, tag, hook) { if (GOLD()) return hookGold(g, X, Y, PW, a, sec, tag, hook); const SC = SECC[sec] || SECC.edu; g.save(); g.globalAlpha = a; rr(g, X + 22, Y + 20, PW - 44, 230, 30); g.fillStyle = SC[0]; g.shadowColor = sec === "pin" ? "rgba(242,183,5,.5)" : SC[0]; g.shadowBlur = 30; g.fill(); if (sec === "pin") { g.shadowBlur = 0; g.lineWidth = 5; g.strokeStyle = "#F2B705"; g.stroke(); } g.restore();
    if (tag) txt(g, tag, W / 2, Y + 58, { sz: 30, w: 700, c: SC[1], sh: false });
    const HL = wrap(g, hook || "", PW - 110, 64, 900).slice(0, 2); HL.forEach((l, i) => txt(g, l, W / 2, Y + (HL.length > 1 ? 122 : 150) + i * 76, { sz: 64, w: 900, c: SC[1], sh: false })); }
  function candl(g, C, x0, y0, x1, y1, a) { if (!C || C.length < 2) return; const n = C.length, cw = (x1 - x0) / n; let lo = Infinity, hi = -Infinity; C.forEach(c => { lo = Math.min(lo, c[3]); hi = Math.max(hi, c[2]); }); const pad = (hi - lo) * .06; lo -= pad; hi += pad; const Yp = v => y1 - (y1 - y0) * (v - lo) / Math.max(1e-9, hi - lo);
    g.save(); g.globalAlpha = a; g.strokeStyle = "rgba(255,255,255,.06)"; g.lineWidth = 2; for (let k = 1; k < 5; k++) { const yy = y0 + (y1 - y0) * k / 5; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke(); }
    C.forEach((c, i) => { const o = c[1], h = c[2], l = c[3], cl = c[4], x = x0 + cw * i + cw / 2, col = cl >= o ? "#3DD68C" : "#FF6B6B"; g.strokeStyle = col; g.lineWidth = Math.max(2, cw * .16); g.beginPath(); g.moveTo(x, Yp(h)); g.lineTo(x, Yp(l)); g.stroke(); g.fillStyle = col; g.fillRect(x - cw * .34, Yp(Math.max(o, cl)), cw * .68, Math.max(3, Math.abs(Yp(o) - Yp(cl)))); }); g.restore(); }
  function pillC(g, s2, y, bg, fg, sz, a) { sz = sz || 34; g.save(); g.globalAlpha = a == null ? 1 : a; g.font = "800 " + sz + "px " + FONT; const bw = Math.min(W - 120, g.measureText(s2).width + sz * 1.6); rr(g, W / 2 - bw / 2, y - sz * .9, bw, sz * 1.8, sz * .9); g.fillStyle = bg; g.fill(); g.restore(); g.save(); g.globalAlpha = a == null ? 1 : a; txt(g, s2, W / 2, y + 2, { sz, w: 800, c: fg, sh: false }); g.restore(); }
  function anaPanel(g, t, seg, si, st, a, X, Y, PW) { const d = S.data, C = d.c || [], sh = seg.show || "chart";
    //--- 💎 v14.72 (جاسم 5 ديسمبر «الموقع منطقة المشتركين وتليجرام VIP وواتس اب المجتمع»): d.nums = نسخة المشتركين بالأرقام (المقاومة/الدعم/الأهداف/فيبوناتشي/المستويات + سعر الحين) — العامة تظل بدون أسعار
    const NUM = !!d.nums, fp = v => { const s = (+v).toFixed(1); return s.slice(-2) === ".0" ? s.slice(0, -2) : s; }, fr = (p, q) => { const a1 = fp(Math.min(p, q)), b1 = fp(Math.max(p, q)); return a1 === b1 ? a1 : a1 + "-" + b1; };
    const para = (s, y, sz, c, mx, w) => { const L = wrap(g, s, PW - 120, sz, w || 800).slice(0, mx || 3); L.forEach((l, i) => txt(g, l, W / 2, y + i * sz * 1.3, { sz, w: w || 800, c: c || "#fff" })); return y + L.length * sz * 1.3; };
    const pctTxt = d.pct != null ? (d.pct >= 0 ? "+" : "−") + Math.abs(d.pct).toFixed(1) + "%" : "";
    //--- 🎣 v16.10 تحليل اليوم: السؤال بشريط أزرق + شموع اليوم الحقيقية (بدون أسعار) من أول ثانية · والنهاية نفس اللقطة (الفيديو يرجع يلف على السؤال)
    if ((seg.p === "anaH" || seg.p === "anaE") && d.hook1) { const END = seg.p === "anaE"; card(g, X, Y, PW, 740, a);
      hookBan(g, X, Y, PW, a, "day", (d.hdr ? eSafe(d.hdr) : "📊 تحليل اليوم") + (d.date ? " · " + d.date : "") + (NUM ? " · 💎" : ""), eSafe(d.hook || "الذهب وين رايح اليوم؟"));
      candl(g, C, X + 44, Y + 290, X + PW - 44, Y + 600, a);
      const tn = END ? (NUM ? "💎 التحليل بالأرقام كل يوم بمنطقة المشتركين" : d.fc ? "💬 اكتب توقعك: صاعد ولا هابط؟" : "🔔 تابعنا — تحليل الذهب كل يوم") : d.topic && d.topic.name ? (d.hdr ? "🕐 " : "🎯 موضوع اليوم: ") + eSafe(d.topic.name) : "";
      if (tn) pillC(g, tn, Y + 650, END ? "#F2B705" : GOLD() ? "rgba(242,183,5,.16)" : "rgba(37,99,235,.92)", END ? "#10131f" : GOLD() ? "#FFE38A" : "#fff", 36, a);
      txt(g, END ? "تعليم مو توصية — التداول فيه مخاطرة" : "🤖 شخصيات ذكاء اصطناعي · شموع حقيقية بدون أسعار", W / 2, Y + 715, { sz: 26, w: 600, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "anaH") { card(g, X, Y + 20, PW, 720, a, "rgba(255,213,74,.35)"); txt(g, "📊 تحليل الذهب اليوم", W / 2, Y + 110, { sz: 50, c: "#FFF3C4", w: 800 }); txt(g, (d.date ? d.date + " · " : "") + (NUM ? "💎 نسخة المشتركين بالأرقام" : "📅 متابعة يومية"), W / 2, Y + 175, { sz: 36, w: 600, c: "#AEB3E0" });
      const k = back((t - seg.t0 - .2) / .5); g.save(); g.translate(W / 2, Y + 330); g.scale(k, k); g.translate(-W / 2, -(Y + 330)); para(eSafe(d.hook || ""), Y + 300, 76, "#FFD54A", 2); g.restore();
      const tn = d.topic && d.topic.name ? (d.hdr ? "🕐 " : "🎯 موضوع اليوم: ") + eSafe(d.topic.name) : "";   /* 🕐 v15.32 ملخص الجلسة (d.hdr) */ if (tn) { const ap = ease((t - seg.t0 - .5) / .4); g.save(); g.globalAlpha = ap; g.font = "800 38px " + FONT; const bw = Math.min(PW - 60, g.measureText(tn).width + 70); rr(g, W / 2 - bw / 2, Y + 438, bw, 66, 33); g.fillStyle = "rgba(242,183,5,.18)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.7)"; g.lineWidth = 2; g.stroke(); g.restore(); g.save(); g.globalAlpha = ap; txt(g, tn, W / 2, Y + 471, { sz: 38, c: "#FFE38A", sh: false }); g.restore(); }
      if (C.length > 5) { const x0 = X + 90, x1 = X + PW - 90, y0 = Y + 530, y1 = Y + 665, cs = C.map(c => c[4]), lo = Math.min(...cs), hi = Math.max(...cs), gp = ease((t - seg.t0 - .4) / 1.6), n = Math.max(2, Math.ceil(cs.length * gp));
        g.save(); g.lineWidth = 7; g.lineJoin = "round"; g.strokeStyle = d.up ? "#2ED47A" : "#FF4D4D"; g.shadowColor = g.strokeStyle; g.shadowBlur = 18; g.beginPath(); cs.slice(0, n).forEach((v, i) => { const x = x0 + (x1 - x0) * i / (cs.length - 1), y = y1 - (y1 - y0) * (v - lo) / Math.max(1e-9, hi - lo); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.restore(); }
      txt(g, "🤖 شخصيات ذكاء اصطناعي · محتوى تعليمي", W / 2, Y + 705, { sz: 28, w: 600, c: "#8a8fb8", sh: false }); return; }
    //--- 💎 v14.74 (جاسم 5 ديسمبر «طبق الكل»): شرح التوصية / تحقق الهدف الأول — صورة التوصية (sigimg) بزووم هادي + العنوان
    if (seg.p === "anaI") { const im = IMG.subImg, KD = { sig: ["✅ شرح التوصية", "#7CF0B0"], tp: ["🎯 تحقق الهدف الأول", "#FFD54A"] }[d.kind] || ["💎 للمشتركين", "#FFD54A"];
      card(g, X, Y, PW, 740, a, "rgba(255,213,74,.35)"); txt(g, KD[0], X + PW - 50, Y + 66, { sz: 44, al: "right", c: KD[1] });
      if (d.side) txt(g, (d.side === "sell" ? "🔴 بيع" : "🟢 شراء") + " · الذهب", X + 60, Y + 66, { sz: 34, al: "left", w: 700, c: d.side === "sell" ? "#FF9AA2" : "#7CF0B0" });
      const bx = X + 34, by = Y + 108, bw = PW - 68, bh = 570; g.save(); g.globalAlpha = a; rr(g, bx, by, bw, bh, 26); g.clip(); g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(bx, by, bw, bh);
      if (im) { const sc = Math.min(bw / im.width, bh / im.height) * (1 + .06 * Math.min(1, t / Math.max(1, S.dur))), w = im.width * sc, h = im.height * sc; g.drawImage(im, bx + (bw - w) / 2, by + (bh - h) / 2, w, h); }
      else txt(g, "💎", W / 2, by + bh / 2, { sz: 120 }); g.restore();
      txt(g, "💎 خاص لمشتركين GOLDEN RATIO · 🤖 شخصيات ذكاء اصطناعي", W / 2, Y + 714, { sz: 26, w: 700, c: "rgba(255,213,74,.75)", sh: false }); return; }
    if (seg.p === "anaE") { const ph = t - seg.t0, k2 = back(ph / .55); card(g, X, Y + 30, PW, 690, a, "rgba(255,213,74,.45)");
      if (IMG.logoL) { const s2 = 250 * k2, cy = Y + 215; g.save(); g.beginPath(); g.arc(W / 2, cy, Math.max(1, s2 / 2), 0, 7); g.clip(); g.drawImage(IMG.logoL, W / 2 - s2 / 2, cy - s2 / 2, s2, s2); g.restore(); g.save(); g.strokeStyle = "rgba(255,213,74,.85)"; g.lineWidth = 5; g.beginPath(); g.arc(W / 2, cy, Math.max(1, s2 / 2), 0, 7); g.stroke(); g.restore(); }
      txt(g, "GOLDEN RATIO", W / 2, Y + 400, { sz: 72, lat: 1, ltr: 1, c: "#FFD54A", w: 800 });
      const L1 = NUM ? "💎 خاص لمشتركين GOLDEN RATIO" : d.fc ? "💬 اكتب توقعك بالتعليقات" : "🔔 تابعنا — تحليل الذهب كل يوم", L2 = NUM ? "التحليل بالأرقام كل يوم بمنطقة المشتركين" : d.fc ? "📊 النتيجة بكرة بالموقع" : "📅 من الاثنين للجمعة", ap2 = ease((ph - .35) / .4);
      g.save(); g.globalAlpha = ap2; g.font = "800 42px " + FONT; const bw = Math.min(PW - 40, g.measureText(L1).width + 80); rr(g, W / 2 - bw / 2, Y + 465, bw, 84, 42); g.fillStyle = "#F2B705"; g.fill(); g.restore();
      g.save(); g.globalAlpha = ap2; txt(g, L1, W / 2, Y + 508, { sz: 42, c: "#10131f", sh: false }); txt(g, L2, W / 2, Y + 600, { sz: 36, w: 700, c: "#FFF3C4" }); g.restore();
      txt(g, d.fc ? "🤖 ذكاء اصطناعي · تعليم مو توصية — التداول فيه مخاطرة" : "تعليم مو توصية — التداول فيه مخاطرة", W / 2, Y + 672, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "anaR") { card(g, X, Y + 40, PW, 660, a, "rgba(255,213,74,.4)"); if (d.fc && !NUM) { txt(g, "🔮", W / 2, Y + 160, { sz: 100 }); txt(g, "وإنت شنو توقعك؟", W / 2, Y + 290, { sz: 72, c: "#FFD54A", st: 6 }); txt(g, "⬆️ صاعد  ·  ⬇️ هابط", W / 2, Y + 385, { sz: 50, w: 800 }); } else { txt(g, "☝️", W / 2, Y + 160, { sz: 100 }); txt(g, "تعليم مو توصية", W / 2, Y + 290, { sz: 76, c: "#FFD54A", st: 6 }); txt(g, "إدارة رأس المال أهم شي", W / 2, Y + 385, { sz: 48, w: 700 }); }
      const cta = NUM ? "💎 خاص لمشتركين GOLDEN RATIO" : d.fc ? "💬 اكتب توقعك بالتعليقات" : "🔔 تابعونا — تحليل كل يوم";   //--- 🔮 v18.24 d.fc = «توقع اليوم»
      g.save(); g.font = "800 44px " + FONT; const bw = Math.min(PW - 40, g.measureText(cta).width + 90); rr(g, W / 2 - bw / 2, Y + 450, bw, 88, 44); g.fillStyle = "#F2B705"; g.fill(); g.restore(); txt(g, cta, W / 2, Y + 495, { sz: 44, c: "#10131f", sh: false });
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 600, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); txt(g, "🤖 شخصيات ذكاء اصطناعي", W / 2, Y + 650, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); return; }
    //--- 📅 v14.73 (جاسم 5 ديسمبر «ضيف شارت الاسبوعي وترسم الترند وتحط الارقام من 1 لي 4 ونتوقع رقم 5» + «فوق رقم 1 وتحت 2 وفوق 3 وتحت 4 والحين الموجه 5 فوق»): الأسبوعي + القناة + لمساتها 1-4 + الموجة 5 للحد الثاني
    if (seg.p === "anaW" && d.ew && d.w && d.w.length > 8) { let w0 = si; while (w0 > 0 && S.segs[w0 - 1].p === "anaW") w0--; const T0 = S.segs[w0].t0, BRK = si > w0;   //--- 🚀 الجملة الثانية للأسبوعي = «لو وصل 5 واخترق وثبت بالأسبوعي يكمل» (جاسم 5 ديسمبر)
      const E = d.ew, WC = d.w, wk = 7 * 86400, dirC = E.up5 ? "#2ED47A" : "#FF6B6B";
      card(g, X, Y, PW, 740, a); txt(g, "📅 الشارت الأسبوعي", X + PW - 50, Y + 66, { sz: 44, al: "right", c: "#FFD54A" });
      { const tn = "📐 قناة " + (E.dir < 0 ? "نازلة" : "صاعدة") + " · نتوقع الموجة 5 " + (E.up5 ? "⬆️" : "⬇️"); g.save(); g.font = "800 30px " + FONT; const bw = Math.min(PW - 80, g.measureText(tn).width + 56); rr(g, X + PW - 40 - bw, Y + 104, bw, 50, 25); g.fillStyle = "rgba(242,183,5,.9)"; g.fill(); g.restore(); txt(g, tn, X + PW - 40 - bw / 2, Y + 130, { sz: 30, c: "#10131f", sh: false }); }
      const nF = Math.max(4, Math.round((E.t5 - WC[WC.length - 1][0]) / wk) + 2), nT = WC.length + nF, px0 = X + 40, px1 = X + PW - 50, py0 = Y + 200, py1 = Y + 655, cw = (px1 - px0) / nT;
      const xT = tt => px0 + cw * (.5 + (tt - WC[0][0]) / wk), ln = (q, tt) => q.a[1] + (q.b[1] - q.a[1]) * (tt - q.a[0]) / (q.b[0] - q.a[0]);
      let lo = Math.min(...WC.map(c => c[3])), hi = Math.max(...WC.map(c => c[2])); [E.p5].forEach(v => { if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } });
      const pd = (hi - lo) * .12; lo -= pd; hi += pd; const Yp = v => py1 - (py1 - py0) * (v - lo) / Math.max(1e-9, hi - lo);
      const ap = ease((t - T0) / 1.2), nS = Math.max(1, Math.ceil(WC.length * Math.min(1, ap * 1.6)));
      g.save(); g.beginPath(); g.rect(px0 - 6, py0 - 40, px1 - px0 + 12, py1 - py0 + 80); g.clip();
      g.fillStyle = "rgba(255,255,255,.035)"; g.fillRect(xT(WC[WC.length - 1][0]) + cw / 2, py0 - 20, px1 - xT(WC[WC.length - 1][0]) - cw / 2, py1 - py0 + 40);
      WC.slice(0, nS).forEach(c => { const [tt, o, h2, l2, cl] = c, x = xT(tt), col = cl >= o ? "#3DD68C" : "#FF6B6B"; g.strokeStyle = col; g.lineWidth = Math.max(2, cw * .16); g.beginPath(); g.moveTo(x, Yp(h2)); g.lineTo(x, Yp(l2)); g.stroke(); g.fillStyle = col; g.fillRect(x - cw * .32, Yp(Math.max(o, cl)), cw * .64, Math.max(3, Math.abs(Yp(o) - Yp(cl)))); });
      const k = ease((t - T0 - .5) / 1.3), P = E.pts;
      if (k > 0 && E.ch) { const q = E.ch, t0 = Math.max(WC[0][0], q.a[0] - wk), t1 = E.t5 + 2 * wk; g.save(); g.globalAlpha = k; g.fillStyle = E.dir > 0 ? "rgba(46,212,122,.07)" : "rgba(255,77,77,.07)"; g.beginPath(); g.moveTo(xT(t0), Yp(ln(q, t0))); g.lineTo(xT(t1), Yp(ln(q, t1))); g.lineTo(xT(t1), Yp(ln(q, t1) + q.off)); g.lineTo(xT(t0), Yp(ln(q, t0) + q.off)); g.closePath(); g.fill();
        [[0, null], [q.off, null]].forEach(([o, ds]) => { g.strokeStyle = "rgba(240,240,255,.95)"; g.lineWidth = 5; g.shadowColor = g.strokeStyle; g.shadowBlur = 10; g.setLineDash(ds || []); g.beginPath(); g.moveTo(xT(t0), Yp(ln(q, t0) + o)); g.lineTo(xT(t1), Yp(ln(q, t1) + o)); g.stroke(); }); g.restore(); }
      if (k > 0) { const nP = Math.min(P.length, 1 + Math.floor(k * (P.length - 1) + 1e-6)), fr0 = k * (P.length - 1) - (nP - 1); g.save(); g.strokeStyle = "#FFD54A"; g.lineWidth = 7; g.lineJoin = "round"; g.shadowColor = "#FFD54A"; g.shadowBlur = 16; g.beginPath();
        P.slice(0, nP).forEach((p, i) => { i ? g.lineTo(xT(p[0]), Yp(p[1])) : g.moveTo(xT(p[0]), Yp(p[1])); }); if (nP < P.length && fr0 > 0) { const A = P[nP - 1], Bq = P[nP]; g.lineTo(xT(A[0]) + (xT(Bq[0]) - xT(A[0])) * fr0, Yp(A[1]) + (Yp(Bq[1]) - Yp(A[1])) * fr0); } g.stroke(); g.restore(); }
      const k5 = ease((t - T0 - 1.9) / .9); if (k5 > 0) { const A = P[P.length - 1], x5 = xT(E.t5), y5 = Yp(E.p5); g.save(); g.strokeStyle = dirC; g.lineWidth = 6; g.setLineDash([18, 12]); g.shadowColor = dirC; g.shadowBlur = 14; g.beginPath(); g.moveTo(xT(A[0]), Yp(A[1])); g.lineTo(xT(A[0]) + (x5 - xT(A[0])) * k5, Yp(A[1]) + (y5 - Yp(A[1])) * k5); g.stroke(); g.restore();
      }
      g.restore();
      //--- الأرقام 1-4 (دواير) + 5؟
      const dot = (x, y, s2, bg, fg, r) => { g.save(); g.fillStyle = bg; g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 10; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); txt(g, s2, x, y + 1, { sz: r * 1.15, lat: 1, ltr: 1, w: 800, c: fg, sh: false }); };
      P.forEach((p, i) => { if (k * (P.length - 1) + 1e-6 < i) return; const x = xT(p[0]), isHi = (p[3] === "A") === (E.dir < 0), y = Math.max(py0 - 24, Math.min(py1 + 22, Yp(p[1]) + (isHi ? -40 : 40)));
        dot(x, y, String(p[2] || i + 1), "#FFD54A", "#10131f", 26);
        if (NUM) { const side = isHi ? y - 40 < py0 - 30 : y + 40 > py1 + 26, xs = x + (x - 120 > X ? -72 : 72);   //--- يسار الدايرة أول (فوق يمين فيه شارة الموجة 5)   //--- ما يطوف التذييل «💎 خاص…» ← جنب الدايرة
          txt(g, fp(p[1]), side ? xs : x, side ? y : y + (isHi ? -40 : 40), { sz: 22, lat: 1, ltr: 1, w: 800, c: "#FFE38A", sh: false }); } });
      if (k5 > .6) { const x5 = xT(E.t5), y5 = Yp(E.p5), pu = 1 + .08 * Math.sin((t - T0) * 6); g.save(); g.translate(x5, y5); g.scale(pu, pu); g.translate(-x5, -y5); dot(x5, y5, "5?", dirC, "#fff", 30); g.restore();
        const lb = BRK ? "🚀 لو " + (E.up5 ? "اخترق" : "كسر") + (NUM ? " " + fp(E.p5) : "ها") + " وثبت بالأسبوعي " + (E.up5 ? "⬆️ يكمل صعود" : "⬇️ يكمل نزول") : "🎯 الموجة 5 " + (E.up5 ? "صاعدة لحد القناة ⬆️" : "نازلة لحد القناة ⬇️") + (NUM ? " عند " + fp(E.p5) : ""); g.save(); g.font = "800 28px " + FONT; const bw = Math.min(PW - 40, g.measureText(lb).width + 30); g.restore();
        const lx = X + PW - 24 - bw / 2, top = E.dir < 0, ly = top ? py0 + 6 : py1 + 10;
        if (BRK) { const kb = ease((t - seg.t0 - .2) / 1), y0a = y5 + (top ? -34 : 34), y1a = ly + (top ? 30 : -30), ya = y0a + (y1a - y0a) * kb; g.save(); g.strokeStyle = dirC; g.fillStyle = dirC; g.lineWidth = 9; g.lineCap = "round"; g.shadowColor = dirC; g.shadowBlur = 18; g.beginPath(); g.moveTo(x5, y0a); g.lineTo(x5, ya); g.stroke();
          if (kb > .95) { g.beginPath(); g.moveTo(x5, y1a + (top ? -22 : 22)); g.lineTo(x5 - 18, y1a + (top ? 8 : -8)); g.lineTo(x5 + 18, y1a + (top ? 8 : -8)); g.closePath(); g.fill(); } g.restore(); }
        else { g.save(); g.strokeStyle = dirC; g.lineWidth = 3; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(x5, y5 + (top ? -32 : 32)); g.lineTo(Math.min(x5, lx), ly + (top ? 22 : -22)); g.stroke(); g.restore(); } g.save(); rr(g, lx - bw / 2, ly - 22, bw, 44, 22); g.fillStyle = E.up5 ? "rgba(30,160,90,.95)" : "rgba(200,60,60,.95)"; g.fill(); g.restore(); txt(g, lb, lx, ly + 1, { sz: 28, w: 800, c: "#fff", sh: false }); }
      if (k > .9 && E.ch) { const q = E.ch, tm = q.a[0] + (q.b[0] - q.a[0]) * .3, xm = xT(tm), ym = Yp(ln(q, tm)) + (E.dir > 0 ? 34 : -34); g.save(); g.font = "800 24px " + FONT; const bw = g.measureText("القناة الأسبوعية").width + 26; g.restore(); g.save(); rr(g, xm - bw / 2 + 40, ym - 20, bw, 40, 20); g.fillStyle = "rgba(110,95,240,.92)"; g.fill(); g.restore(); txt(g, "القناة الأسبوعية", xm + 40, ym + 1, { sz: 24, w: 800, c: "#fff", sh: false }); }
      txt(g, NUM ? "💎 خاص لمشتركين GOLDEN RATIO" : "🎓 شارت تعليمي — بدون أسعار", W / 2, Y + 712, { sz: 28, w: NUM ? 700 : 600, c: NUM ? "rgba(255,213,74,.7)" : "#8a8fb8", sh: false });
      return; }
    //--- الشارت
    const TFN = { H4: "الأربع ساعات", H1: "الساعة", M15: "الربع ساعة" }, TP = d.topic || null, tpOn = TP && (sh === "topic" || sh === "up" || sh === "down"), tpA = TP ? (tpOn ? 1 : .38) : 0;
    card(g, X, Y, PW, 740, a); txt(g, "🕯️ شارت " + (TFN[d.tf] || "الساعة"), X + PW - 50, Y + 66, { sz: 44, al: "right", c: "#FFD54A" });
    if (TP && TP.name) { const tn = "🎯 " + eSafe(TP.name); g.save(); g.globalAlpha = tpOn ? 1 : .7; g.font = "800 32px " + FONT; const bw = Math.min(PW - 80, g.measureText(tn).width + 56); rr(g, X + PW - 40 - bw, Y + 104, bw, 52, 26); g.fillStyle = tpOn ? "rgba(242,183,5,.9)" : "rgba(242,183,5,.22)"; g.fill(); g.restore(); g.save(); g.globalAlpha = tpOn ? 1 : .8; txt(g, tn, X + PW - 40 - bw / 2, Y + 131, { sz: 32, c: tpOn ? "#10131f" : "#FFE38A", sh: false }); g.restore(); }
    if (pctTxt) { const c = d.up ? "#7CF0B0" : "#FF9AA2"; g.save(); rr(g, X + 40, Y + 34, 250, 64, 32); g.fillStyle = d.up ? "rgba(46,212,122,.16)" : "rgba(255,77,77,.16)"; g.fill(); g.restore(); txt(g, (d.up ? "⬆️ " : "⬇️ ") + pctTxt, X + 165, Y + 68, { sz: 38, lat: 1, ltr: 1, c, w: 800 }); }
    if (C.length < 5) return; const px0 = X + 40, px1 = X + PW - 150, pxc = px0 + (px1 - px0) * .74, py0 = Y + 178, py1 = Y + (TP && TP.type === "div" && d.rsi ? 560 : 680), last = d.last || C[C.length - 1][4];
    let lo = Math.min(...C.map(c => c[3])), hi = Math.max(...C.map(c => c[2])); const rg = hi - lo;
    if (d.res && d.res.lo - hi < rg * .9) hi = Math.max(hi, d.res.hi); if (d.sup && lo - d.sup.hi < rg * .9) lo = Math.min(lo, d.sup.lo);
    if (TP && TP.draw) { const D = TP.draw, ps = []; (D.pts || []).forEach(p => ps.push(p[1])); (D.tps || []).slice(0, 2).forEach(v => ps.push(v)); if (D.box) ps.push(D.box.lo, D.box.hi); if (D.sess) ps.push(D.sess.hi, D.sess.lo); (D.lvls || []).forEach(l => ps.push(l.p));
      if (D.fib) { const f = D.fib; [0, 1, 1.272].forEach(e => ps.push(f.p0 + (f.p1 - f.p0) * e)); } if (D.fvg) ps.push(D.fvg.lo, D.fvg.hi); if (D.bos) ps.push(D.bos.p); if (D.liq) ps.push(D.liq.p);
      if (D.tl) { const q = D.tl, Lt = tt => q.a[1] + (q.b[1] - q.a[1]) * (tt - q.a[0]) / (q.b[0] - q.a[0]), te = C[C.length - 1][0], t0 = Math.max(q.a[0], C[0][0]); ps.push(Lt(te), Lt(t0)); if (q.off) ps.push(Lt(te) + q.off, Lt(t0) + q.off); }
      ps.filter(v => isFinite(v) && v < hi + rg * 1.2 && v > lo - rg * 1.2).forEach(v => { hi = Math.max(hi, v); lo = Math.min(lo, v); }); }
    const pad = (hi - lo) * .1; lo -= pad; hi += pad;
    const Yp = v => py1 - (py1 - py0) * (v - lo) / Math.max(1e-9, hi - lo), cw = (pxc - px0) / C.length;
    //--- 🎬 v14.75 زووم هادي على المنطقة اللي ينقال عنها (مقاومة/دعم/سيناريو) — داخل الكرت بس
    const zF = (sh === "res" || sh === "up") && d.res ? Yp((d.res.lo + d.res.hi) / 2) : (sh === "sup" || sh === "down") && d.sup ? Yp((d.sup.lo + d.sup.hi) / 2) : null, zK = zF == null ? 0 : .06 * ease((t - seg.t0 - .35) / 1.3) * (1 - ease((t - seg.t1 + .3) / .45)), zX = X + PW - 200;   //--- المركز قريب من اليمين: «الحين» يمين و«مقاومة/دعم» يسار يظلون داخل الكرت
    g.save(); if (zK > 0) { const fy = Math.max(py0 + 60, Math.min(py1 - 60, zF)); rr(g, X + 3, Y + 150, PW - 6, 540, 34); g.clip(); g.translate(zX, fy); g.scale(1 + zK, 1 + zK); g.translate(-zX, -fy); }
    //--- المناطق (كلها خفيفة · المقاومة/الدعم القريب يولّع حسب الجملة)
    const hot = z => (sh === "res" || sh === "up") && z === d.res || (sh === "sup" || sh === "down") && z === d.sup;
    const Z = (d.z || []).map(z => (d.res && z.lo === d.res.lo && z.hi === d.res.hi) ? d.res : (d.sup && z.lo === d.sup.lo && z.hi === d.sup.hi) ? d.sup : z);
    Z.forEach(z => { if (z.hi < lo || z.lo > hi) return; const isR = z.lo > last, h0 = Yp(z.hi), h1 = Yp(z.lo), mh = Math.max(14, h1 - h0), yc = (h0 + h1) / 2, on = hot(z), pulse = on ? .5 + .5 * Math.sin((t - seg.t0) * 6) : 0;
      g.save(); g.fillStyle = isR ? "rgba(255,77,77," + (on ? .24 + .12 * pulse : .12) + ")" : "rgba(46,212,122," + (on ? .24 + .12 * pulse : .12) + ")"; g.fillRect(px0, yc - mh / 2, px1 - px0 + 110, mh);
      if (on) { g.strokeStyle = isR ? "#FF6B6B" : "#2ED47A"; g.lineWidth = 3; g.setLineDash([16, 10]); g.strokeRect(px0, yc - mh / 2, px1 - px0 + 110, mh); } g.restore();
      if (on || z === d.res || z === d.sup) { const lb = (isR ? "مقاومة" : "دعم") + (NUM ? " " + fr(z.lo, z.hi) : ""), fs = on ? 34 : 28; g.save(); g.font = "800 " + fs + "px " + FONT; const lw = g.measureText(lb).width + 34; rr(g, px0 + 6, yc - fs * .8, lw, fs * 1.6, fs * .8); g.fillStyle = on ? (isR ? "rgba(255,77,77,.85)" : "rgba(30,160,90,.9)") : "rgba(10,12,40,.75)"; g.fill(); g.restore();
        txt(g, lb, px0 + 6 + lw / 2, yc + 1, { sz: fs, w: 800, c: on ? "#fff" : isR ? "#FF9AA2" : "#7CF0B0", sh: false }); } });
    //--- الشموع (تطلع وحدة وحدة بأول ظهور للشارت)
    let i0 = si; while (i0 > 0 && S.segs[i0 - 1].p === "anaC") i0--; const gp = si === i0 ? ease((t - S.segs[i0].t0) / 1.4) : 1, nShow = Math.max(1, Math.ceil(C.length * gp));
    C.slice(0, nShow).forEach((c, i) => { const [, o, h, l, cl] = c, x = px0 + cw * i + cw / 2, up = cl >= o, col = up ? "#2ED47A" : "#FF4D4D";
      g.save(); g.strokeStyle = col; g.lineWidth = Math.max(2, cw * .18); g.beginPath(); g.moveTo(x, Yp(h)); g.lineTo(x, Yp(l)); g.stroke(); g.fillStyle = col; const yb = Yp(Math.max(o, cl)), hb = Math.max(3, Math.abs(Yp(o) - Yp(cl))); g.fillRect(x - cw * .34, yb, cw * .68, hb); g.restore(); });
    //--- 🎯 موضوع اليوم (v14.71): الشكل/الهارمونيك/فيبوناتشي/الجلسة/الدايفرجنس/SMC/السيولة/المتوسطات — بدون أي سعر
    if (TP && TP.draw && gp >= 1) { const D = TP.draw, n = C.length, step = n > 1 ? (C[n - 1][0] - C[0][0]) / (n - 1) : 3600;
      const xT = tt => { if (tt <= C[0][0]) return px0 + cw * .5 - (C[0][0] - tt) / step * cw; if (tt >= C[n - 1][0]) return px0 + cw * (n - .5) + (tt - C[n - 1][0]) / step * cw; let lo2 = 0, hi2 = n - 1; while (hi2 - lo2 > 1) { const m = (lo2 + hi2) >> 1; if (C[m][0] <= tt) lo2 = m; else hi2 = m; } return px0 + cw * (lo2 + .5 + (tt - C[lo2][0]) / step); };
      const yOk = v => isFinite(v) && v >= lo && v <= hi, gold = "#FFD54A", upC = "#2ED47A", dnC = "#FF6B6B", dirC = TP.dir > 0 ? upC : TP.dir < 0 ? dnC : gold, ap = ease((t - seg.t0) / .6), A0 = tpA * (tpOn ? ap : 1);
      const pill = (s2, x, y, bg, fg, sz, an) => { sz = sz || 28; g.save(); g.font = "800 " + sz + "px " + FONT; const bw = g.measureText(s2).width + 30, xl = an === "l" ? x : an === "r" ? x - bw : x - bw / 2; rr(g, xl, y - sz * .8, bw, sz * 1.6, sz * .8); g.fillStyle = bg; g.fill(); g.restore(); txt(g, s2, xl + bw / 2, y + 1, { sz, w: 800, c: fg || "#fff", sh: false }); };
      const nv = v => NUM ? " · " + fp(v) : "", nr = (p, q) => NUM ? " " + fr(p, q) : "";
      const hline = (v, x0, x1, col, dash, wd) => { if (!yOk(v)) return; g.save(); g.strokeStyle = col; g.lineWidth = wd || 3; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(Math.max(px0, x0), Yp(v)); g.lineTo(Math.min(px1 + 100, x1), Yp(v)); g.stroke(); g.restore(); };
      g.save(); g.globalAlpha = A0; g.beginPath(); g.rect(px0 - 4, py0 - 30, px1 - px0 + 114, py1 - py0 + 60); g.clip();
      if (D.box && yOk(D.box.lo) && yOk(D.box.hi)) { const x0 = D.pts && D.pts.length ? xT(D.pts[D.pts.length - 1][0]) : pxc; g.fillStyle = TP.dir > 0 ? "rgba(46,212,122,.22)" : "rgba(255,77,77,.22)"; g.fillRect(x0, Yp(D.box.hi), px1 - x0, Math.max(10, Yp(D.box.lo) - Yp(D.box.hi))); }
      if (D.sess) { const x0 = xT(D.sess.t0) - cw / 2, x1 = xT(D.sess.t1) + cw / 2, y0 = Yp(D.sess.hi), y1 = Yp(D.sess.lo); g.fillStyle = "rgba(124,108,255,.18)"; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = "rgba(160,150,255,.9)"; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0); }
      if (D.fvg && yOk(D.fvg.lo) && yOk(D.fvg.hi)) { const x0 = xT(D.fvg.t0) - cw / 2; g.fillStyle = D.fvg.bull ? "rgba(46,212,122,.34)" : "rgba(255,77,77,.34)"; g.fillRect(x0, Yp(D.fvg.hi), px1 - x0, Math.max(8, Yp(D.fvg.lo) - Yp(D.fvg.hi))); g.strokeStyle = D.fvg.bull ? upC : dnC; g.lineWidth = 2; g.strokeRect(x0, Yp(D.fvg.hi), px1 - x0, Math.max(8, Yp(D.fvg.lo) - Yp(D.fvg.hi))); }
      if (D.fib) { const f = D.fib, x0 = xT(Math.min(f.t0, f.t1)), L = [[0, "0"], [.382, "0.382"], [.5, "0.5"], [.618, "0.618"], [.65, "0.65"], [.786, "0.786"], [1, "1"], [1.272, "1.272"], [1.618, "1.618"]], pr = e => f.p1 - (f.p1 - f.p0) * e, ex = e => f.p0 + (f.p1 - f.p0) * e;
        const g1 = pr(.618), g2 = pr(.65); if (yOk(g1) || yOk(g2)) { g.fillStyle = "rgba(242,183,5,.3)"; g.fillRect(x0, Yp(Math.max(g1, g2)), px1 - x0, Math.max(8, Math.abs(Yp(g1) - Yp(g2)))); }
        L.forEach(([e]) => { const v = e > 1 ? ex(e) : pr(e); hline(v, x0, px1, e === .618 || e === .65 ? gold : e > 1 ? "rgba(124,240,176,.9)" : "rgba(232,217,168,.7)", e === 0 || e === 1 ? null : [10, 8], e === .618 ? 4 : 2); });
        g.save(); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 3; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(xT(f.t0), Yp(f.p0)); g.lineTo(xT(f.t1), Yp(f.p1)); g.stroke(); g.restore(); }
      (D.lines || []).forEach(l => { g.save(); g.strokeStyle = "rgba(232,217,168,.95)"; g.lineWidth = 4; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(xT(l[0]), Yp(l[1])); g.lineTo(xT(l[2]), Yp(l[3])); g.stroke(); g.restore(); });
      if (D.pts && D.pts.length > 1) { g.save(); g.strokeStyle = TP.type === "harm" ? "#c4b5fd" : gold; g.lineWidth = 6; g.lineJoin = "round"; g.shadowColor = g.strokeStyle; g.shadowBlur = 14; g.beginPath(); D.pts.forEach((p, i) => { const x = xT(p[0]), y = Yp(p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.restore();
        D.pts.forEach((p, i) => { const x = xT(p[0]), y = Yp(p[1]); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }); }
      if (D.div) { const v = D.div, col = v.hi ? dnC : upC; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.shadowColor = col; g.shadowBlur = 12; g.beginPath(); g.moveTo(xT(v.a[0]), Yp(v.a[1])); g.lineTo(xT(v.b[0]), Yp(v.b[1])); g.stroke(); g.restore(); }
      if (D.bos && yOk(D.bos.p)) { const col = D.bos.up ? upC : dnC; hline(D.bos.p, xT(D.bos.t0), xT(D.bos.t1) + cw, col, [14, 8], 5); }
      if (D.liq && yOk(D.liq.p)) { hline(D.liq.p, xT(D.liq.t0) - cw, px1, "#7dd3fc", [12, 8], 4); [D.liq.t0, D.liq.t1].forEach(tt => { g.fillStyle = "#7dd3fc"; g.beginPath(); g.arc(xT(tt), Yp(D.liq.p), 9, 0, 7); g.fill(); }); }
      (D.lvls || []).forEach(l => hline(l.p, px0, px1, "rgba(160,150,255,.95)", [12, 8], 3));
      if (TP.type === "ma") [[d.m50, "#7dd3fc"], [d.m200, "#c084fc"]].forEach(([arr, col]) => { if (!arr) return; g.save(); g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); let on = 0; arr.forEach((v, i) => { if (v == null || !yOk(v)) { on = 0; return; } const x = px0 + cw * (i + .5), y = Yp(v); on ? g.lineTo(x, y) : g.moveTo(x, y); on = 1; }); g.stroke(); g.restore(); });
      (D.tps || []).slice(0, 2).forEach((v, i) => { const xl = px0 + cw * (n - .5); if (yOk(v)) hline(v, xl, px1 + 100, dirC, [8, 8], 3); });
      if (D.tl) { const q = D.tl, Lt = tt => q.a[1] + (q.b[1] - q.a[1]) * (tt - q.a[0]) / (q.b[0] - q.a[0]), tE = C[n - 1][0] + (px1 - (px0 + cw * (n - .5))) / cw * step, tS = Math.max(q.a[0], C[0][0] - step), col = q.up ? upC : dnC;
        [[0, 6, null], [q.off || 0, 4, [16, 10]]].forEach(([o, wd, ds]) => { if (o === null || (ds && !q.off)) return; g.save(); g.strokeStyle = col; g.lineWidth = wd; g.shadowColor = col; g.shadowBlur = 12; if (ds) g.setLineDash(ds); g.beginPath(); g.moveTo(xT(tS), Yp(Lt(tS) + o)); g.lineTo(xT(tE), Yp(Lt(tE) + o)); g.stroke(); g.restore(); });
        if (q.off) { g.save(); g.fillStyle = q.up ? "rgba(46,212,122,.08)" : "rgba(255,77,77,.08)"; g.beginPath(); g.moveTo(xT(tS), Yp(Lt(tS))); g.lineTo(xT(tE), Yp(Lt(tE))); g.lineTo(xT(tE), Yp(Lt(tE) + q.off)); g.lineTo(xT(tS), Yp(Lt(tS) + q.off)); g.closePath(); g.fill(); g.restore(); }
        if (q.x) { g.fillStyle = "#FFD54A"; g.beginPath(); g.arc(xT(q.x[0]), Yp(q.x[1]), 12, 0, 7); g.fill(); } }
      g.restore();
      //--- الأسماء فوق الرسمة (برا القص)
      g.save(); g.globalAlpha = A0;
      if (D.pts) D.pts.forEach((p, i) => { if (!p[2]) return; const x = xT(p[0]); if (x < px0 || x > px1 + 60) return; const pv = D.pts[i - 1], nx = D.pts[i + 1], isHi = (!pv || p[1] >= pv[1]) && (!nx || p[1] >= nx[1]), y = Yp(p[1]) + (isHi ? -34 : 34); pill(eSafe(p[2]), x, Math.max(py0 - 8, Math.min(py1 + 10, y)), "rgba(10,12,40,.85)", TP.type === "harm" ? "#c4b5fd" : gold, 26); });
      if (D.box && yOk(D.box.hi)) pill((D.box.lb || "منطقة D") + nr(D.box.lo, D.box.hi), ((D.pts && D.pts.length ? xT(D.pts[D.pts.length - 1][0]) : pxc) + px1) / 2, NUM ? Yp(D.box.hi) - 26 : Yp(D.box.lo) + 26, TP.dir > 0 ? "rgba(30,160,90,.9)" : "rgba(200,60,60,.9)", "#fff", 26);
      if (D.sess) pill(D.sess.lb || "جلسة آسيا", (xT(D.sess.t0) + xT(D.sess.t1)) / 2, Yp(D.sess.hi) - 24, "rgba(110,95,240,.9)", "#fff", 26);
      (D.lvls || []).forEach(l => { if (yOk(l.p)) NUM ? pill(l.lb + nv(l.p), px0 + 6, Yp(l.p) - 2, "rgba(110,95,240,.9)", "#fff", 24, "l") : pill(l.lb, px0 + 90, Yp(l.p) - 2, "rgba(110,95,240,.9)", "#fff", 24); });
      if (D.fvg && yOk(D.fvg.hi)) NUM ? pill("FVG فجوة" + nr(D.fvg.lo, D.fvg.hi), px1, (Yp(D.fvg.hi) + Yp(D.fvg.lo)) / 2, D.fvg.bull ? "rgba(30,160,90,.9)" : "rgba(200,60,60,.9)", "#fff", 24, "r") : pill("FVG فجوة", px1 - 60, (Yp(D.fvg.hi) + Yp(D.fvg.lo)) / 2, D.fvg.bull ? "rgba(30,160,90,.9)" : "rgba(200,60,60,.9)", "#fff", 26);
      if (D.bos && yOk(D.bos.p)) pill("✅ كسر هيكل BOS" + nv(D.bos.p), (xT(D.bos.t0) + xT(D.bos.t1)) / 2, Yp(D.bos.p) + (D.bos.up ? -30 : 30), D.bos.up ? "rgba(30,160,90,.9)" : "rgba(200,60,60,.9)", "#fff", 26);
      if (D.liq && yOk(D.liq.p)) NUM ? pill("💧 سيولة" + nv(D.liq.p), px1, Yp(D.liq.p) + (D.liq.hi ? -28 : 28), "rgba(30,120,180,.92)", "#fff", 26, "r") : pill("💧 سيولة", px1 - 50, Yp(D.liq.p) + (D.liq.hi ? -28 : 28), "rgba(30,120,180,.92)", "#fff", 28);
      if (D.fib) { const f = D.fib, pr = e => f.p1 - (f.p1 - f.p0) * e, ex = e => f.p0 + (f.p1 - f.p0) * e; [[.382, "0.382"], [.5, "0.5"], [.618, "0.618"], [1.272, "1.272"], [1.618, "1.618"]].forEach(([e, lb]) => { const v = e > 1 ? ex(e) : pr(e); if (!yOk(v)) return; const fc = e > 1 ? "#7CF0B0" : e === .618 ? gold : "#E8D9A8"; if (NUM) { txt(g, lb, px1 - 34, Yp(v) - 14, { sz: 20, lat: 1, ltr: 1, w: 800, c: fc, sh: false }); txt(g, fp(v), px1 + 64, Yp(v), { sz: 23, lat: 1, ltr: 1, w: 800, c: fc, sh: false }); } else txt(g, lb, px1 + 52, Yp(v), { sz: 24, lat: 1, ltr: 1, w: 800, c: fc, sh: false }); });
        const gz = (pr(.618) + pr(.65)) / 2; if (yOk(gz)) pill("✨ المنطقة الذهبية" + nr(pr(.618), pr(.65)), (px0 + pxc) / 2, Yp(gz), "rgba(242,183,5,.92)", "#10131f", 28); }
      if (D.div) { const v = D.div; pill(v.hi ? "دايفرجنس سلبي ⬇️" : "دايفرجنس إيجابي ⬆️", xT(v.b[0]) - 60, Yp(v.b[1]) + (v.hi ? -40 : 40), v.hi ? "rgba(200,60,60,.92)" : "rgba(30,160,90,.92)", "#fff", 28); }
      if (D.tl) { const q = D.tl, Lt = tt => q.a[1] + (q.b[1] - q.a[1]) * (tt - q.a[0]) / (q.b[0] - q.a[0]), n2 = C.length, xm = (pxc + px1) / 2, tm = C[n2 - 1][0] + (xm - (px0 + cw * (n2 - .5))) / cw * (n2 > 1 ? (C[n2 - 1][0] - C[0][0]) / (n2 - 1) : 3600);
        if (yOk(Lt(tm))) { const sg = q.off > 0 ? 1 : -1, yN = Yp(d.last || C[n2 - 1][4]); let yp = Yp(Lt(tm)) + sg * 36; if (Math.abs(yp - yN) < 58) yp = yN + sg * 58; pill((q.up ? "↗ " : "↘ ") + eSafe(TP.name), px1 + 92, Math.max(py0 + 6, Math.min(py1 - 6, yp)), q.up ? "rgba(30,160,90,.92)" : "rgba(200,60,60,.92)", "#fff", 26, "r"); }   //--- يمين الشارت (مساحة «القادم») — ما يغطي الشموع ولا «الحين»
        if (q.x && yOk(q.x[1])) pill("⚡ كسر", xT(q.x[0]), Yp(q.x[1]) + (q.up ? 40 : -40), "rgba(242,183,5,.95)", "#10131f", 26); }
      if (TP.type === "ma") { const L2 = C.length - 1; [[d.m50, "متوسط 50", "#7dd3fc"], [d.m200, "متوسط 200", "#c084fc"]].forEach(([arr, lb, col]) => { const v = arr && arr[L2]; if (v != null && yOk(v)) NUM ? pill(lb + nv(v), X + PW - 12, Yp(v), "rgba(10,12,40,.85)", col, 22, "r") : pill(lb, px1 + 50, Yp(v), "rgba(10,12,40,.85)", col, 24); }); }
      let tpY = null; (D.tps || []).slice(0, 2).forEach((v, i) => { let ty = Yp(v) - 22; if (tpY != null && Math.abs(ty - tpY) < 40) ty = tpY + (ty >= tpY ? 40 : -40); if (yOk(v)) { tpY = ty; } if (yOk(v)) pill("🎯 هدف " + (i + 1) + nv(v), (pxc + px1) / 2 + 20, ty, TP.dir < 0 ? "rgba(200,60,60,.92)" : "rgba(30,160,90,.92)", "#fff", 24); else if (i === 0) pill(TP.dir < 0 ? "🎯 الهدف تحت ⬇️" : "🎯 الهدف فوق ⬆️", (pxc + px1) / 2, TP.dir < 0 ? py1 - 10 : py0 + 10, TP.dir < 0 ? "rgba(200,60,60,.92)" : "rgba(30,160,90,.92)", "#fff", 26); });
      g.restore();
      //--- لوحة RSI صغيرة (الدايفرجنس)
      if (D.div && d.rsi) { const ry0 = py1 + 40, ry1 = Y + 690, Yr = v => ry1 - (ry1 - ry0) * (v - 20) / 60; g.save(); g.globalAlpha = Math.max(.5, A0); rr(g, px0, ry0 - 14, px1 - px0 + 100, ry1 - ry0 + 28, 14); g.fillStyle = "rgba(255,255,255,.05)"; g.fill();
        [30, 70].forEach(v => { g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(px0, Yr(v)); g.lineTo(px1 + 100, Yr(v)); g.stroke(); }); g.setLineDash([]);
        g.strokeStyle = "#c4b5fd"; g.lineWidth = 3; g.beginPath(); let on = 0; d.rsi.forEach((v, i) => { if (v == null) { on = 0; return; } const x = px0 + cw * (i + .5), y = Yr(Math.max(20, Math.min(80, v))); on ? g.lineTo(x, y) : g.moveTo(x, y); on = 1; }); g.stroke();
        const v = D.div, col = v.hi ? dnC : upC; g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.moveTo(xT(v.a[0]), Yr(Math.max(20, Math.min(80, v.ra)))); g.lineTo(xT(v.b[0]), Yr(Math.max(20, Math.min(80, v.rb)))); g.stroke(); g.restore();
        txt(g, "RSI", px1 + 52, (ry0 + ry1) / 2, { sz: 26, lat: 1, ltr: 1, w: 800, c: "#c4b5fd", sh: false }); } }
    //--- الحين (+ مساحة «القادم» على اليمين)
    if (gp >= 1) { g.save(); g.fillStyle = "rgba(255,255,255,.035)"; g.fillRect(pxc + 4, py0 - 10, px1 - pxc + 6, py1 - py0 + 20); g.restore(); txt(g, "القادم", (pxc + px1) / 2 + 6, py1 - 14, { sz: 26, w: 700, c: "rgba(174,179,224," + (.7 * (1 - zK / .06)).toFixed(3) + ")", sh: false }); const yl = Yp(last), xl = px0 + cw * (C.length - .5); g.save(); g.strokeStyle = "rgba(255,213,74,.75)"; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(px0, yl); g.lineTo(px1 + 10, yl); g.stroke(); g.setLineDash([]);
      const pr = 10 + 4 * Math.sin(t * 5); g.fillStyle = "#FFD54A"; g.shadowColor = "#FFD54A"; g.shadowBlur = 24; g.beginPath(); g.arc(xl, yl, pr, 0, 7); g.fill(); g.restore();
      if (NUM) { g.save(); rr(g, px1 + 12, yl - 26, 120, 52, 26); g.fillStyle = "#F2B705"; g.fill(); g.restore(); txt(g, fp(last), px1 + 72, yl, { sz: 25, lat: 1, ltr: 1, w: 800, c: "#10131f", sh: false }); g.save(); rr(g, px1 + 36, yl - 56, 72, 28, 14); g.fillStyle = "rgba(10,12,40,.88)"; g.fill(); g.restore(); txt(g, "الحين", px1 + 72, yl - 42, { sz: 20, w: 800, c: "#FFD54A", sh: false }); }
      else { g.save(); rr(g, px1 + 14, yl - 26, 96, 52, 26); g.fillStyle = "#F2B705"; g.fill(); g.restore(); txt(g, "الحين", px1 + 62, yl, { sz: 28, w: 800, c: "#10131f", sh: false }); }
      //--- السيناريو: سهم لفوق (اختراق) أو لتحت (ارتداد)
      if (sh === "up" || sh === "down") { const upA = sh === "up", tgt = upA ? (d.res ? Yp(d.res.hi) - 60 : yl - 200) : (d.sup ? Yp(d.sup.lo) + 60 : yl + 200), ty = Math.max(py0 - 20, Math.min(py1 + 20, tgt)), ap = ease((t - seg.t0 - .2) / 1.1), x0a = xl + 14, x1a = px1 - 20, col = upA ? "#2ED47A" : "#FF6B6B";
        const cx = x0a + (x1a - x0a) * .45, cy = yl; g.save(); g.strokeStyle = col; g.lineWidth = 9; g.lineCap = "round"; g.shadowColor = col; g.shadowBlur = 20; g.setLineDash([22, 14]); g.beginPath(); const N = 30;
        for (let k = 0; k <= N * ap; k++) { const u = k / N, x = (1 - u) * (1 - u) * x0a + 2 * (1 - u) * u * cx + u * u * x1a, y = (1 - u) * (1 - u) * yl + 2 * (1 - u) * u * cy + u * u * ty; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
        if (ap >= 1) { g.save(); g.fillStyle = col; g.translate(x1a, ty); g.rotate(Math.atan2(ty - cy, x1a - cx)); g.beginPath(); g.moveTo(26, 0); g.lineTo(-18, -20); g.lineTo(-18, 20); g.closePath(); g.fill(); g.restore(); }
        if (ap > .3) txt(g, d.fc && !NUM && sh === d.fc_dir ? (upA ? "🔮 توقعنا ⬆️" : "🔮 توقعنا ⬇️") : upA ? (NUM && d.res ? "لو اخترق " + fp(d.res.hi) + " وثبت ⬆️" : "لو اخترق وثبت ⬆️") : "لو ارتد ⬇️", Math.min(x1a - 120, Math.max(px0 + 150, (x0a + x1a) / 2 - 60)), upA ? Math.max(py0 + 10, ty - 56) : Math.min(py1 - 10, ty + 56), { sz: 40, c: col, st: 6 }); } }
    if (sh === "news" && !(d.news || []).length) { const ap = ease((t - seg.t0) / .4); g.save(); g.globalAlpha = ap; g.font = "800 36px " + FONT; const bw = g.measureText("✅ ما في أخبار أمريكية قوية اليوم").width + 70; rr(g, W / 2 - bw / 2, Y + 600, bw, 66, 33); g.fillStyle = "rgba(30,160,90,.9)"; g.fill(); g.restore(); g.save(); g.globalAlpha = ap; txt(g, "✅ ما في أخبار أمريكية قوية اليوم", W / 2, Y + 634, { sz: 36, sh: false }); g.restore(); }
    if (sh === "news" && (d.news || []).length) { const ap = ease((t - seg.t0) / .4); g.save(); g.globalAlpha = ap; rr(g, X + 50, Y + 210, PW - 100, 110 + d.news.length * 80, 30); g.fillStyle = "rgba(10,12,40,.93)"; g.fill(); g.strokeStyle = "#F2B705"; g.lineWidth = 4; g.stroke(); g.restore();
      g.save(); g.globalAlpha = ap; txt(g, "⚠️ أخبار أمريكية قوية اليوم", W / 2, Y + 265, { sz: 44, c: "#FFD54A" }); d.news.slice(0, 3).forEach((e, i) => { txt(g, "🇺🇸 " + e.n, X + PW - 90, Y + 345 + i * 80, { sz: 38, al: "right", w: 700 }); txt(g, e.tm, X + 100, Y + 345 + i * 80, { sz: 38, lat: 1, ltr: 1, al: "left", c: "#FFD54A", w: 800 }); }); txt(g, "بتوقيت الكويت", W / 2, Y + 300 + d.news.length * 80 + 10, { sz: 26, w: 600, c: "#AEB3E0", sh: false }); g.restore(); }
    g.restore(); txt(g, NUM ? "💎 خاص لمشتركين GOLDEN RATIO" : "🎓 شارت تعليمي — بدون أسعار", W / 2, Y + 712, { sz: 28, w: NUM ? 700 : 600, c: NUM ? "rgba(255,213,74,.7)" : "#8a8fb8", sh: false }); }
  //--- الخلفية + المجلس
  function bg(g, t) { const gr = g.createRadialGradient(W / 2, H * .38, 80, W / 2, H * .45, H * .8); gr.addColorStop(0, "#1d2470"); gr.addColorStop(.55, "#0e1240"); gr.addColorStop(1, "#05061a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = .07; if (IMG.logo) { const s = 900; g.drawImage(IMG.logo, W / 2 - s / 2, H * .42 - s / 2, s, s); } g.restore();
    for (let i = 0; i < 36; i++) { const x = (i * 197.3) % W, y = (H - ((t * (18 + (i % 7) * 6) + i * 211) % H)), r = 1.5 + (i % 3); g.fillStyle = "rgba(255,213,74," + (.18 + .12 * Math.sin(t * 2 + i)) + ")"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    if (IMG.majbg) { const im = IMG.majbg, w2 = W, h2 = w2 * im.height / im.width, y2 = GY + 60 - h2; g.save(); g.globalAlpha = .92; g.drawImage(im, 0, y2, w2, h2); const fd = g.createLinearGradient(0, y2, 0, y2 + 160); fd.addColorStop(0, "#0e1240"); fd.addColorStop(1, "rgba(14,18,64,0)"); g.globalAlpha = 1; g.fillStyle = fd; g.fillRect(0, y2 - 2, W, 162); g.restore(); }   //--- 🏠 v14.75 خلفية المجلس (vid/bg_majlis.webp لو موجودة)
    const fl = g.createLinearGradient(0, H * .80, 0, H); fl.addColorStop(0, "rgba(0,0,0,0)"); fl.addColorStop(1, "rgba(242,183,5,.16)"); g.fillStyle = fl; g.fillRect(0, H * .80, W, H * .2); }
  function header(g, t) { const a = S.intro ? ease((t - (S.intro.end - .5)) / .5) : ease(t / .6);   /* 🖼️ مع الغلاف: الهيدر يطلع بعده */ g.save(); g.globalAlpha = a;
    txt(g, "GOLDEN RATIO", W / 2, 120, { sz: 64, lat: 1, ltr: 1, c: "#FFD54A", w: 800 });
    const sub = S.kind === "ba" ? S.data.cta === "chal" ? "🎯 تحدّى مردوف · فكرة حقيقية" + (S.data.date ? " · " + S.data.date : "") : (S.data.items ? "📊 ملخص الأسبوع · قبل وبعد" : "🔁 قبل وبعد · فكرة حقيقية") + (S.data.date ? " · " + S.data.date : "") : S.kind === "promo" && S.data.hdr ? S.data.hdr : S.kind === "promo" ? "✈️ قناة تلغرام · تحليل الذهب" : S.kind === "lipt" ? "🧪 اختبار مزامنة الفم" : S.kind === "ana" && S.data.sub ? "💎 شروحات المشتركين" : S.kind === "ana" && S.data.hdr ? String(S.data.hdr) + (S.data.date ? " · " + S.data.date : "") : S.kind === "ana" ? "📊 تحليل الذهب اليوم" + (S.data.date ? " · " + S.data.date : "") : S.kind === "ep" ? "📺 استوديو مردوف وسبيچه" : S.kind === "tp" ? "🎯 لحظة الهدف" : S.kind === "photo" ? "📸 ختام اللايف" + (S.data.date ? " · " + S.data.date : "") : "🗓️ تقرير الأسبوع" + (S.data.range ? " · " + S.data.range : "");
    g.font = "700 40px " + FONT; const w = g.measureText(sub).width + 70; rr(g, W / 2 - w / 2, 178, w, 70, 35); g.fillStyle = "rgba(255,213,74,.14)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.6)"; g.lineWidth = 2; g.stroke();
    txt(g, sub, W / 2, 214, { sz: 40, w: 700, c: "#FFF3C4" }); g.restore(); }
  const GY = 1640, MX = 205, SX = 875, SC = 1.32;   //--- ☕ v15.97: الكراسي ابعد شوي (228/852 ← 205/875) عشان طاولتين القهوة
  function majlis(g, t, seg) { const sp = seg && seg.who, ph = seg ? t - seg.t0 : 9;
    //--- الفم والعيون (لوحة *_sitface: 0 عادي · 1 A · 2 E · 3 O · 4 نص رمشة · 5 رمشة · 6 أسنان خفيفة) — يرمشون كل ~4 ثواني
    const talkF = (k, tt) => { if (sp === k && seg && seg.lip) { const j = Math.floor((tt - seg.t0 - .12) * 30); if (j >= 0 && j < seg.lip.mo.length) return seg.lip.mo[j]; }
      else if (sp === k && seg && tt >= seg.t0 && tt <= seg.t1 - .25) return [6, 1, 2, 1, 3, 6, 2, 0][Math.floor(tt * 9) % 8]; const c = Math.floor(tt * 10) % 41 - (k === "m" ? 5 : 26); return c === 0 || c === 2 ? 4 : c === 1 ? 5 : 0; };
    //--- 🪙 v16.01 (جاسم 11 ديسمبر «2 افضل وحده… ايبادين موجودين بشكل مرتب محطوين للشرح» ← «طبق 1 و 2»): طاولة كبيرة (الدلة + فنجانين) + آيبادين على ستاند (مردوف يسار · سبيچه يمين)
    //    + آيباد اللي يتكلم: هالة ذهبية وراه + شاشته تنور (تدخل وتطلع بربع ثانية + نبض خفيف) · الفكرة 3 (من الآيباد للشارت) بعدين
    if (angReady() && OLD_POSE !== true) { pimg(g, "p_tbl2", W / 2, GY + 2, TBLW);
      [["m", -1, "p_ipad"], ["s", 1, "p_ipad2"]].forEach(([k, d, im]) => { const x = W / 2 + d * IPX, y = GY - IPY, cy = y - IPW * .38, ta = ipTblA(k, t); if (ta <= 0) return;
        const a = ta * (sp === k && seg && seg.t1 > seg.t0 ? Math.max(0, Math.min(1, (t - seg.t0) / .25, (seg.t1 - t) / .25)) * (.85 + .15 * Math.sin(t * 4.5)) : 0);
        if (a > 0) { g.save(); const gr = g.createRadialGradient(x, cy, 4, x, cy, IPW * .95); gr.addColorStop(0, "rgba(255,210,80," + (.75 * a).toFixed(3) + ")"); gr.addColorStop(.5, "rgba(255,200,60," + (.32 * a).toFixed(3) + ")"); gr.addColorStop(1, "rgba(255,200,60,0)");
          g.fillStyle = gr; g.fillRect(x - IPW, cy - IPW, IPW * 2, IPW * 2); g.restore(); }   // هالة ذهبية ورا آيباد اللي يتكلم
        pimg(g, im, x, y, IPW, 0, ta);
        if (a > 0) { g.save(); g.globalCompositeOperation = "lighter"; pimg(g, im, x, y, IPW, 0, .38 * a); g.restore(); } }); }   // والشاشة نفسها تنور
    else pimg(g, "p_tbl_dg", W / 2, GY + 2, 212);
    //--- مردوف (قاعد أو يحتفل)
    const sideM = () => { if (seg && seg.p === "champ" || S.kind === "tp" && seg && seg.p === "tp" && seg.who === "m" || S.kind === "photo" && S.data.net > 0) { pimg(g, "p_chair", MX - 10, GY + 4, 300); spr(g, "m_cheer", Math.floor(t * 7) % 6, MX + 40, GY, SC * .98, false); }
      else if (visReady()) visChar(g, "m", MX, SC, false, t, seg); else spr(g, "m_sitface", talkF("m", t), MX, GY, SC, false); };   //--- 👄 v14.76 الوجه الجديد
    //--- سبيچه (قاعدة · أو واقفة بالعصا · أو تصفق)
    const pose = seg && seg.pose;
    const sideS = () => { if (pose === "point" || pose === "clap") { pimg(g, "p_chair", SX + 10, GY + 4, 270); const a = pose === "point" ? "s_point" : "s_clap", f = pose === "point" ? Math.min(5, Math.floor(ph * 7)) : Math.floor(t * 7) % 6; spr(g, a, f, SX - 60, GY, SC * 1.02, true); }
      else if (visReady()) visChar(g, "s", SX, SC * 1.035, true, t, seg); else spr(g, "s_sitface", talkF("s", t), SX, GY, SC * 1.035, true); };
    //--- 🎬 v15.62 (جاسم «يشوفون الكامره ويدون يشوفون بعض… نفس استديو»): FRONT_ON = الكل للكاميرا · GAZE_ON = مختلط (للمتابعين ← الكاميرا · لربعه ← يطالعون بعض) بلفّة ناعمة
    const spM = !!(seg && seg.p === "champ" || S.kind === "tp" && seg && seg.p === "tp" && seg.who === "m" || S.kind === "photo" && S.data.net > 0), spS = pose === "point" || pose === "clap";
    [["m", MX, sideM], ["s", SX, sideS]].forEach(([k, X, side]) => { if (angReady() && OLD_POSE !== true) return angChar(g, k, X, t);   /* 🪑 v15.71 · v15.73 (جاسم «نعتمدها حق كل الفيديوات والمقاطع»): حتى الاحتفال والعصا والتصفيق بالقعدة الملفوفة — OLD_POSE = true يرجّع الوقفات القديمة */ const a = FRONT_ON ? (frontReady() ? 1 : 0) : gzAmt(k, t);
      if (a <= 0) return side(); if (a >= 1) return frontChar(g, k, X, t, seg);
      const L = LYR(); L.g.clearRect(0, 0, W, H); const g0 = g; g = L.g; side(); g = g0; g.save(); g.globalAlpha = 1 - a; g.drawImage(L, 0, 0); g.restore();
      L.g.clearRect(0, 0, W, H); frontChar(L.g, k, X, t, seg); g.save(); g.globalAlpha = a; g.drawImage(L, 0, 0); g.restore(); });
    //--- ☕ v15.97 طاولتين الفنجان الصغار ← v16.01 انشالوا (الفناجين صارت على الطاولة الكبيرة) · CUPS_ON = true يرجعهم
    if (CUPS_ON && angReady() && OLD_POSE !== true) { pimg(g, "p_cupt", W / 2 - CUPX, GY + CUPB, CUPW); pimg(g, "p_cupt2", W / 2 + CUPX, GY + CUPB, CUPW); }
    //--- اسم فوق اللي يتكلم
    [["m", MX, "مردوف"], ["s", SX, "سبيچه"]].forEach(([k, x, nm]) => { const on = sp === k; g.save(); g.globalAlpha = on ? 1 : .55; g.font = "800 30px " + FONT; const w = g.measureText(nm).width + 70; const cy = frontReady() ? GY - 568 : GY - 560; rr(g, x - w / 2, cy, w, 50, 25); g.fillStyle = on ? "rgba(124,108,255,.9)" : "rgba(60,60,110,.8)"; g.fill(); txt(g, "🤖 " + nm, x, cy + 25, { sz: 30, sh: false }); g.restore(); }); }
  function subtitle(g, t, seg) { if (!seg || !seg.say || t < seg.t0 || t > seg.t1 + .2) return; const a = ease((t - seg.t0) / .25);
    const nm = seg.nm || (seg.who === "m" ? "مردوف" : "سبيچه"), L = wrap(g, seg.say, W - 170, 42, 700), h = 70 + L.length * 56; const y = H - h - 50; g.save(); g.globalAlpha = a;
    rr(g, 40, y, W - 80, h, 30); g.fillStyle = "rgba(10,12,40,.9)"; g.fill(); g.strokeStyle = "#F2B705"; g.lineWidth = 4; g.stroke();
    txt(g, nm + ":", W - 80, y + 44, { sz: 36, al: "right", c: seg.nc || (seg.who === "m" ? "#FFD54A" : seg.who === "x" ? "#7CF0C8" : "#FF8FB8") });
    const rel = t - seg.t0 - (seg.vc ? .12 : 0), WT = seg.wt || []; let wi = 0;   //--- 🔤 v14.75 كاريوكي
    g.font = "700 42px " + FONT; const sp2 = g.measureText(" ").width;
    L.forEach((l, i) => { let x = W - 80; l.split(/\s+/).filter(Boolean).forEach(wd => { const e = WT[wi], b = wi ? WT[wi - 1] : 0, now = WT.length && rel >= b && rel < e, done = WT.length && rel >= e;
      txt(g, wd, x, y + 98 + i * 56, { sz: 42, w: 700, al: "right", sh: false, c: !WT.length || done ? "#fff" : now ? "#FFD54A" : "rgba(255,255,255,.6)" }); g.font = "700 42px " + FONT; x -= g.measureText(wd).width + sp2; wi++; }); }); g.restore(); }
  //--- اللوحات
  function card(g, x, y, w, h, a, glow) { g.save(); g.globalAlpha = a; rr(g, x, y, w, h, 40); const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, "rgba(34,40,110,.96)"); gr.addColorStop(1, "rgba(14,16,52,.96)"); g.fillStyle = gr; g.shadowColor = glow || "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.fill(); g.shadowBlur = 0; g.strokeStyle = "rgba(255,213,74,.75)"; g.lineWidth = 4; g.stroke(); g.restore(); }
  function ipadCard(g, x, y, w, h, a) { g.save(); g.globalAlpha = a; rr(g, x - 18, y - 18, w + 36, h + 36, 56); const gb = g.createLinearGradient(x, y, x + w, y + h); gb.addColorStop(0, "#FFE38A"); gb.addColorStop(.5, "#C8901A"); gb.addColorStop(1, "#FFD54A"); g.fillStyle = gb; g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.fill(); g.shadowBlur = 0;
    rr(g, x, y, w, h, 40); const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, "#1b2060"); gr.addColorStop(1, "#090a24"); g.fillStyle = gr; g.fill(); g.restore(); }
  function panel(g, t, seg, segIdx) { if (!seg) return; let i0 = segIdx; while (i0 > 0 && S.segs[i0 - 1].p === seg.p) i0--; const st = S.segs[i0].t0, k = back((t - st) / .5), a = ease((t - st) / .35), d = S.data;
    g.save(); g.translate(W / 2, 720); g.scale(.85 + .15 * k, .85 + .15 * k); g.translate(-W / 2, -720);
    const X = 90, Y = 330, PW = W - 180;
    if (seg.p === "intro") { card(g, X, Y + 40, PW, 600, a); txt(g, "🗓️", W / 2, Y + 170, { sz: 120 }); txt(g, "تقرير الأسبوع", W / 2, Y + 330, { sz: 96, c: "#FFD54A", st: 6 }); if (d.range) txt(g, d.range, W / 2, Y + 450, { sz: 50, w: 700, c: "#FFF3C4" }); txt(g, d.nores ? "الذهب · الشمعة · الأخبار القادمة" : "الذهب · نتايجنا · الأخبار القادمة", W / 2, Y + 545, { sz: 36, w: 600, c: "#AEB3E0" }); }
    if (seg.p === "candle") { card(g, X, Y, PW, 730, a); const up = d.up, c = up ? "#2ED47A" : "#FF4D4D", gp = ease((t - st - .3) / 1.4);
      txt(g, "🕯️ شمعة الأسبوع", W / 2, Y + 80, { sz: 52, c: "#FFD54A" });
      const cx = W / 2 - 160, top = Y + 160, bot = Y + 650, mid = (top + bot) / 2, bh = (bot - top) * .62 * gp, by0 = up ? mid + (bot - top) * .31 : mid - (bot - top) * .31;
      g.save(); g.strokeStyle = c; g.lineWidth = 10; g.beginPath(); g.moveTo(cx, top + (1 - gp) * 200); g.lineTo(cx, bot - (1 - gp) * 200); g.stroke(); g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 30; const y1 = up ? by0 - bh : by0; rr(g, cx - 75, y1, 150, Math.max(8, bh), 14); g.fill(); g.restore();
      txt(g, (up ? "صاعد ⬆️" : "نازل ⬇️"), W / 2 + 170, Y + 300, { sz: 68, c, st: 5 }); txt(g, fmt$(d.chg || 0), W / 2 + 170, Y + 420, { sz: 96, lat: 1, ltr: 1, c, w: 900 }); if (d.pct != null) txt(g, (d.pct >= 0 ? "+" : "−") + Math.abs(d.pct).toFixed(1) + "%", W / 2 + 170, Y + 520, { sz: 56, lat: 1, ltr: 1, c: "#FFF3C4" }); }
    if (seg.p === "res") { const x = X + 30, w = PW - 60; ipadCard(g, x, Y + 20, w, 700, a);
      txt(g, "📱 نتايج صفقاتنا", W / 2, Y + 110, { sz: 50, c: "#FFD54A" });
      const rows = [["📊 الصفقات", String(d.n || 0)], ["✅ رابحة", String(d.W || 0)], ["❌ خسرانة", String(d.L || 0)], ["🎯 نسبة النجاح", P(d.wr != null ? d.wr : 0)]];
      rows.forEach(([l, v], i) => { const yy = Y + 200 + i * 84, ap = ease((t - st - .25 - i * .18) / .35); g.save(); g.globalAlpha = a * ap; txt(g, l, x + w - 60, yy, { sz: 42, al: "right", w: 700 }); txt(g, v, x + 80, yy, { sz: 48, al: "left", lat: 1, ltr: 1, c: "#FFF3C4" }); g.restore(); });
      const ap = ease((t - st - 1.1) / .4); g.save(); g.globalAlpha = a * ap; rr(g, x + 50, Y + 530, w - 100, 112, 30); g.fillStyle = (d.net || 0) >= 0 ? "rgba(46,212,122,.18)" : "rgba(255,77,77,.18)"; g.fill();
      txt(g, fmt$(d.net || 0), x + w / 2 + 120, Y + 586, { sz: 74, lat: 1, ltr: 1, w: 900, c: (d.net || 0) >= 0 ? "#7CF0B0" : "#FF9AA2" }); txt(g, "لكل 0.01 لوت", x + w / 2 - 170, Y + 591, { sz: 36, w: 600, c: "#AEB3E0" }); g.restore();
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 682, { sz: 28, w: 500, c: "#8a8fb8", sh: false });
      if ((d.net || 0) > 0) coins(g, t - st - 1.2, W / 2, Y + 560); }
    if (seg.p === "ses") { card(g, X, Y, PW, 730, a); txt(g, "👑 صفقاتنا حسب الجلسة", W / 2, Y + 85, { sz: 50, c: "#FFD54A" }); const L = (d.ses || []).slice(0, 3), mx = Math.max(1, ...L.map(s => Math.abs(s.net || 0))), best = L.slice().sort((a, b) => (b.net || 0) - (a.net || 0))[0];
      const FL = { "آسيا": "🌏", "لندن": "🇬🇧", "نيويورك": "🇺🇸" };
      L.forEach((s, i) => { const yy = Y + 215 + i * 165, ap = ease((t - st - .2 - i * .25) / .5), bw = (PW - 420) * Math.abs(s.net || 0) / mx * ap, pos = (s.net || 0) >= 0, isB = s === best;
        txt(g, (FL[s.nm] || "") + " " + s.nm, X + PW - 40, yy, { sz: 44, al: "right", c: isB ? "#FFD54A" : "#fff" }); txt(g, nSf(s.n || 0) + " · نجاح " + P(s.wr || 0), X + PW - 40, yy + 56, { sz: 30, al: "right", w: 500, c: "#AEB3E0" });
        g.save(); rr(g, X + 40, yy - 26, PW - 400, 52, 26); g.fillStyle = "rgba(255,255,255,.07)"; g.fill(); if (bw > 4) { rr(g, X + 40, yy - 26, bw, 52, Math.min(26, bw / 2)); g.fillStyle = pos ? "#2ED47A" : "#FF4D4D"; g.fill(); } g.restore();
        txt(g, fmt$(s.net || 0), X + 70, yy + 56, { sz: 34, lat: 1, ltr: 1, al: "left", c: pos ? "#7CF0B0" : "#FF9AA2" }); if (isB) txt(g, "👑", X + PW - 330, yy - 4, { sz: 54 }); }); }
    if (seg.p === "news") { card(g, X, Y, PW, 720, a); txt(g, "⚠️ أخبار الأسبوع القادم", W / 2, Y + 85, { sz: 52, c: "#FFD54A" });
      (d.news || []).slice(0, 3).forEach((e, i) => { const yy = Y + 230 + i * 160, ap = ease((t - st - .2 - i * .3) / .4); g.save(); g.globalAlpha = a * ap; rr(g, X + 40, yy - 60, PW - 80, 130, 28); g.fillStyle = "rgba(255,255,255,.06)"; g.fill();
        txt(g, "🇺🇸 " + e.n, X + PW - 80, yy - 12, { sz: 42, al: "right" }); txt(g, e.d, X + PW - 80, yy + 40, { sz: 32, w: 600, al: "right", c: "#FFD54A" }); g.restore(); }); }
    if (seg.p === "vote") { const v = d.vote || {}; card(g, X, Y + 60, PW, 560, a); txt(g, "🗳️ تصويت الأسبوع", W / 2, Y + 150, { sz: 54, c: "#FFD54A" }); const ap = ease((t - st - .3) / .8);
      [["⬆️ صاعد", v.pu || 0, "#2ED47A"], ["⬇️ نازل", 100 - (v.pu || 0), "#FF4D4D"]].forEach(([l, p, c], i) => { const yy = Y + 300 + i * 140; txt(g, l, X + PW - 50, yy, { sz: 44, al: "right" }); g.save(); rr(g, X + 50, yy - 28, PW - 360, 56, 28); g.fillStyle = "rgba(255,255,255,.08)"; g.fill(); rr(g, X + 50, yy - 28, Math.max(12, (PW - 360) * p / 100 * ap), 56, Math.min(28, Math.max(6, (PW - 360) * p / 100 * ap) / 2)); g.fillStyle = c; g.fill(); g.restore(); txt(g, Math.round(p * ap) + "%", X + 120, yy + 60, { sz: 34, lat: 1, ltr: 1, al: "left", c }); });
      if (v.res) txt(g, v.res === "up" ? "النتيجة: سكّر صاعد ✅" : "النتيجة: سكّر نازل", W / 2, Y + 575, { sz: 40, c: "#FFF3C4" }); }
    if (seg.p === "champ") { const c = d.champ || {}; card(g, X, Y + 40, PW, 620, a, "rgba(255,213,74,.45)"); pimg(g, "p_trophy", W / 2, Y + 330, 300); txt(g, "🏆 بطل الأسبوع باللايف", W / 2, Y + 400, { sz: 50, c: "#FFD54A" }); txt(g, c.n || "", W / 2, Y + 500, { sz: 74, st: 6 }); txt(g, (c.p || 0) + " نقطة", W / 2, Y + 595, { sz: 40, w: 600, c: "#FFF3C4" }); coins(g, t - st - .4, W / 2, Y + 300); }
    if (seg.p === "day") { const x = X + 30, w = PW - 60; ipadCard(g, x, Y + 40, w, 680, a); txt(g, "🌾 حصاد اليوم", W / 2, Y + 140, { sz: 70, c: "#FFD54A", st: 5 }); if (d.date) txt(g, d.date, W / 2, Y + 225, { sz: 40, w: 600, c: "#FFF3C4" });
      const rows = [["📊 التوصيات", d.n ? String(d.n) : "ما في"], ["✅ رابحة", String(d.w || 0)], ["⏳ شغّالة", String(d.o || 0)]]; rows.forEach(([k, v], i) => { const yy = Y + 320 + i * 78; txt(g, k, x + w - 60, yy, { sz: 42, w: 700, al: "right" }); txt(g, v, x + 70, yy, { sz: 46, w: 800, al: "left", lat: 1, ltr: 1, c: "#FFD54A" }); });
      if (d.c && d.net) { const pos = d.net > 0; rr(g, x + 50, Y + 540, w - 100, 104, 28); g.fillStyle = pos ? "rgba(46,212,122,.16)" : "rgba(255,77,77,.14)"; g.fill(); txt(g, (pos ? "+" : "−") + Math.abs(d.net) + "$", x + w / 2 + 120, Y + 594, { sz: 70, lat: 1, ltr: 1, w: 900, c: pos ? "#7CF0B0" : "#FF9AA2" }); txt(g, "لكل 0.01 لوت", x + w / 2 - 170, Y + 598, { sz: 34, w: 600, c: "#AEB3E0" }); }
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 690, { sz: 26, w: 500, c: "#8a8fb8", sh: false }); }
    if (seg.p === "tp") { const x = X + 30, w = PW - 60; ipadCard(g, x, Y + 60, w, 640, a, "rgba(46,212,122,.5)"); txt(g, d.all ? "🏆 كل الأهداف تحققت" : "🎯 الهدف " + (d.n || "") + " تحقق ✅", W / 2, Y + 200, { sz: 62, c: "#7CF0B0", st: 5 });
      if (d.side) txt(g, (d.side === "sell" ? "🔴 بيع" : "🟢 شراء") + " · الذهب", W / 2, Y + 300, { sz: 46, w: 700, c: d.side === "sell" ? "#FF9AA2" : "#7CF0B0" });
      if (d.v > 0) { txt(g, "+" + Math.round(d.v) + "$", W / 2, Y + 450, { sz: 150, lat: 1, ltr: 1, w: 900, c: "#7CF0B0" }); txt(g, "لكل 0.01 لوت", W / 2, Y + 560, { sz: 40, w: 600, c: "#AEB3E0" }); }
      txt(g, "النتائج السابقة ما تضمن المستقبل", W / 2, Y + 660, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); coins(g, t - st - .3, W / 2, Y + 420); }
    if (/^ep/.test(seg.p)) epPanel(g, t, seg, segIdx, st, a, X, Y, PW);
    if (/^ana/.test(seg.p)) anaPanel(g, t, seg, segIdx, st, a, X, Y, PW);
    if (/^(pr|ct|ab|hw|dy|es|el|em|tg|xp|sk|tl|ch|dg)[A-Z]$/.test(seg.p)) prPanel(g, t, seg, segIdx, st, a, X, Y, PW);   // 🏆 v16.04: ct = مسابقة
    if (/^ba[A-Z]$/.test(seg.p)) baPanel(g, t, seg, segIdx, st, a, X, Y, PW);
    if (seg.p === "out") { card(g, X, Y + 40, PW, 640, a); txt(g, "💎", W / 2, Y + 170, { sz: 110 }); txt(g, "التوصيات الكاملة", W / 2, Y + 300, { sz: 70, c: "#FFD54A", st: 5 }); txt(g, "توصل المشتركين لايف", W / 2, Y + 385, { sz: 48, w: 700 });
      g.save(); g.font = "800 46px " + FONT; const bw = g.measureText("🔗 الرابط بالبايو").width + 90; rr(g, W / 2 - bw / 2, Y + 440, bw, 90, 45); g.fillStyle = "#F2B705"; g.fill(); g.restore(); txt(g, "🔗 الرابط بالبايو", W / 2, Y + 486, { sz: 46, c: "#10131f", sh: false });
      txt(g, "النتائج السابقة ما تضمن المستقبل — التداول فيه مخاطرة", W / 2, Y + 620, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); }
    g.restore(); }
  //--- 📺 لوحات الحلقة
  function epPanel(g, t, seg, si, st, a, X, Y, PW) { const d = S.data, ab = d.ab && d.ab.a && d.ab.b ? d.ab : null;
    const para = (s, y, sz, c, mx, w) => { const L = wrap(g, s, PW - 120, sz, w || 700).slice(0, mx || 5); L.forEach((l, i) => txt(g, l, W / 2, y + i * sz * 1.38, { sz, w: w || 700, c: c || "#fff" })); return y + L.length * sz * 1.38; };
    const zone = (y, x0, x1) => { g.save(); g.setLineDash([22, 16]); g.strokeStyle = "#E8D9A8"; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore(); txt(g, "المقاومة", x1 - 110, y - 36, { sz: 34, c: "#E8D9A8" }); };
    const wickC = (y0, h0, gp, cl, sc) => { sc = sc || 1; const cx = W / 2 - 40 * sc, base = y0 + h0 - 60 * sc, top = base - 250 * sc, zy = top - 80 * sc, tip0 = top - 40 * sc, tip1 = zy - 110 * sc, tip = tip0 + (tip1 - tip0) * ease(gp);
      zone(zy, X + 60, X + PW - 60); g.save(); g.strokeStyle = "#2ED47A"; g.lineWidth = 12 * sc; g.lineCap = "round"; g.beginPath(); g.moveTo(cx, top); g.lineTo(cx, tip); g.stroke(); g.fillStyle = "#2ED47A"; g.shadowColor = "#2ED47A"; g.shadowBlur = 30; rr(g, cx - 62 * sc, top, 124 * sc, base - top, 16 * sc); g.fill(); g.restore();
      if (gp > 0 && gp < 1) txt(g, "🤏", cx + 52 * sc, tip + 14, { sz: 70 * sc, sh: false });
      if (cl) { g.save(); g.strokeStyle = "#7dd3fc"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + 70 * sc, top); g.lineTo(cx + 230 * sc, top); g.stroke(); g.fillStyle = "#7dd3fc"; g.beginPath(); g.arc(cx + 70 * sc, top, 8, 0, 7); g.fill(); g.restore(); txt(g, "الإغلاق", cx + 330 * sc, top, { sz: 40 * sc, c: "#7dd3fc" }); } };
    const chartC = (y0, h0, gp) => { const x0 = X + 110, cw = (PW - 220) / 6, base = y0 + h0 - 70, H0 = h0 - 210, zy = y0 + 140, zf = (base - zy) / H0;
      zone(zy, X + 50, X + PW - 50); const C = [[.18, .42, 1], [.3, .5, 0], [.32, .6, 1], [.45, .7, 1], [.55, zf - .05, 1], [.62, zf + .12, 1, zf - .06]];
      C.forEach(([lo, hi, up, cl], i) => { const p = ease((gp - i * .1) * 2); if (p <= 0) return; const x = x0 + i * cw + cw / 2, yl = base - lo * H0, yh = base - hi * H0, o = yl + (yh - yl) * .22, c = cl != null ? base - cl * H0 : yl + (yh - yl) * .78, col = up ? "#2ED47A" : "#FF4D4D";
        g.save(); g.globalAlpha = p; g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.moveTo(x, yh); g.lineTo(x, yl); g.stroke(); g.fillStyle = col; rr(g, x - 26, Math.min(o, c), 52, Math.max(6, Math.abs(c - o)), 8); g.fill(); g.restore(); });
      txt(g, "🎓 شارت تدريبي — بدون أسعار", W / 2, y0 + h0 - 26, { sz: 30, w: 600, c: "#AEB3E0", sh: false }); };
    if (seg.p === "epZ") { const f = S.segs[0]; if (!f || f.p === "epZ") return; epPanel(g, t, Object.assign({}, f, { mk: (f.mk || []).filter(m => m.k !== "tag"), t0: seg.t0 - 9, t1: seg.t1 }), 0, st, a, X, Y, PW);
      pillC(g, d.sec === "edu" || !d.sec ? "🔔 تابعنا — درس جديد كل يوم 7 المسا" : "🔔 تابعنا — حلقات جديدة كل أسبوع", Y + 688, "#F2B705", "#10131f", 34, a); return; }
    if (seg.p === "epCover" && d.hook1) { card(g, X, Y, PW, 740, a); hookBan(g, X, Y, PW, a, d.sec || "edu", eSafe(d.tag || "📚 درس اليوم"), eSafe(d.hook || d.cover || d.title || ""));
      txt(g, d.icon || "📚", W / 2, Y + 400, { sz: 150 }); para(eSafe(d.title || ""), Y + 560, 56, "#FFD54A", 2, 800);   /* d.icon (v16.10b أغلفة الريلز القديمة) */
      txt(g, "🤖 مردوف وسبيچه · شخصيات ذكاء اصطناعي · محتوى تعليمي", W / 2, Y + 712, { sz: 26, w: 600, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "epCover") { card(g, X, Y + 20, PW, 700, a, "rgba(255,213,74,.35)"); txt(g, d.tag || "📺 حلقة اليوم", W / 2, Y + 120, { sz: 48, c: "#FFF3C4", w: 700 }); const y = para(eSafe(d.title || ""), Y + 260, 90, "#FFD54A", 2, 800);
      if (d.topic) txt(g, "📚 " + eSafe(d.topic), W / 2, Math.max(y + 40, Y + 500), { sz: 42, w: 700, c: "#AEB3E0" }); txt(g, "🤖 شخصيات ذكاء اصطناعي · محتوى تعليمي", W / 2, Y + 660, { sz: 30, w: 600, c: "#8a8fb8", sh: false }); }
    if (seg.p === "epT") { card(g, X, Y + 40, PW, 560, a); txt(g, "🎬", W / 2, Y + 160, { sz: 110 }); para(eSafe(d.title || ""), Y + 320, 72, "#FFD54A", 2, 800); if (d.topic) txt(g, "📚 " + eSafe(d.topic), W / 2, Y + 520, { sz: 40, w: 700, c: "#AEB3E0" }); }
    if (seg.p === "epC") { card(g, X, Y, PW, 720, a); chartC(Y, 720, (t - st) / 1.6); }
    if (seg.p === "epW") { card(g, X, Y, PW, 720, a); const gp = S.gi < 0 ? 1 : si < S.gi ? 0 : si === S.gi ? (t - seg.t0) / 1.6 : 1; wickC(Y, 720, gp, S.ai >= 0 && si >= S.ai); }
    if (seg.p === "epQ") { card(g, X, Y, PW, 740, a, "rgba(124,108,255,.45)"); txt(g, "❓ سؤال الحلقة", W / 2, Y + 90, { sz: 52, c: "#FFD54A" }); let y = para(eSafe(d.question || seg.say), Y + 200, 50, "#fff", 4);
      if (ab) [["🅰️", ab.a], ["🅱️", ab.b]].forEach(([k, v], i) => { const yy = Math.max(y + 30, Y + 420) + i * 100; g.save(); rr(g, X + 60, yy - 40, PW - 120, 80, 40); g.fillStyle = "rgba(255,255,255,.08)"; g.fill(); g.restore(); txt(g, k + " " + eSafe(v), W / 2, yy, { sz: 40, w: 700 }); });
      const left = Math.ceil(seg.t1 - t); if (left <= 4 && left >= 1) { const cy = Y + 650; g.save(); g.beginPath(); g.arc(W / 2, cy, 58, 0, 7); g.fillStyle = "#F2B705"; g.fill(); g.restore(); txt(g, String(left), W / 2, cy + 4, { sz: 70, lat: 1, ltr: 1, c: "#10131f", sh: false }); txt(g, "فكّروا… واكتبوا جوابكم 👇", W / 2, Y + 560, { sz: 34, w: 700, c: "#FFF3C4" }); } }
    if (seg.p === "epA") { card(g, X, Y, PW, 740, a, "rgba(46,212,122,.45)"); txt(g, "✅ الجواب", W / 2, Y + 90, { sz: 56, c: "#7CF0B0" });
      if (ab) txt(g, (ab.ok === "b" ? "🅱️ " + eSafe(ab.b) : "🅰️ " + eSafe(ab.a)), W / 2, Y + 190, { sz: 44, w: 800, c: "#FFD54A" });
      const sents = eSafe(d.answer || seg.say).match(/[^.!؟]+[.!؟]?/g) || [""]; para(sents.slice(0, 2).join(" ").trim(), Y + (ab ? 290 : 210), 46, "#fff", 4); if (S.wick) wickC(Y + 360, 380, 1, 1, .7); }
    if (seg.p === "epE") { card(g, X, Y + 60, PW, 560, a, "rgba(255,213,74,.4)"); txt(g, "😂", W / 2, Y + 200, { sz: 120 }); para("«" + eSafe(d.punchline || seg.say).replace(/^«|»$/g, "") + "»", Y + 360, 56, "#FFD54A", 3, 800); }
    //--- 📊 v16.08 epR: شموع الذهب الحقيقية (chart_candles) — d.charts[ch] = {lab, d0, d1, c:[[t,o,h,l,c]…]} · بدون أي سعر على الشارت
    //    لكل جملة: rv = كم شمعة تبين (تطلع وحدة وحدة من الجملة اللي قبل) · mk = علامات محسوبة من البيانات:
    //    {k:"v", i, lab} خط عمودي · {k:"hl", i, j, lab} تظليل شموع · {k:"h", i, p, lab} خط أفقي منقط · {k:"o", i:[…], at:"l"|"h"} دواير · {k:"z", lo, hi, lab} منطقة · {k:"tag", lab, ok} شارة تحت
    if (seg.p === "epR") { const CH = (d.charts || {})[seg.ch] || {}, C = CH.c || [], HK = !!seg.hook; card(g, X, Y, PW, 740, a);
      //--- 🎣 v16.09 (جاسم 13 ديسمبر «اوكي طبق»): أول جملة = السؤال كبير فوق الشارت بلون القسم (تحليل اليوم أزرق · الدروس ذهبي · قبل وبعد أخضر · المسابقة بنفسجي · السبائك ذهبي فاتح) — هذي اللقطة غلاف الريل بالشبكة
      if (HK) hookBan(g, X, Y, PW, a, seg.sec, seg.tag, seg.hook);
      else { txt(g, CH.lab || "📊 شارت الذهب", X + PW - 46, Y + 60, { sz: 38, al: "right", c: "#FFD54A" }); txt(g, "شموع حقيقية · بدون أسعار", X + 46, Y + 62, { sz: 26, al: "left", w: 600, c: "#AEB3E0", sh: false }); }
      if (C.length < 2) return; let pv = null; for (let k = si - 1; k >= 0; k--) { const q = S.segs[k]; if (q.p === "epR" && q.ch === seg.ch) { pv = q; break; } if (q.p === "epR") break; }
      const n = C.length, rvT = Math.max(1, Math.min(n, seg.rv || n)), rv0 = pv ? Math.max(1, Math.min(n, pv.rv || n)) : 1, kk = HK ? 1 : ease((t - seg.t0) / Math.max(.6, Math.min(2.4, (seg.t1 - seg.t0) * .7))), nS = Math.max(1, Math.round(rv0 + (rvT - rv0) * kk));
      const px0 = X + 44, px1 = X + PW - 44, py0 = Y + (HK ? 290 : 120), py1 = Y + 620, cw = (px1 - px0) / n; let lo = Infinity, hi = -Infinity; C.forEach(c => { lo = Math.min(lo, c[3]); hi = Math.max(hi, c[2]); });
      const pad = (hi - lo) * .08; lo -= pad; hi += pad; const Yp = v => py1 - (py1 - py0) * (v - lo) / Math.max(1e-9, hi - lo), Xi = i => px0 + cw * i + cw / 2, M = seg.mk || [], ap = ease((t - seg.t0 - .25) / .5), pulse = .5 + .5 * Math.sin((t - seg.t0) * 5);
      const pill = (s2, x, y, bg, fg, sz) => { sz = sz || 28; g.save(); g.font = "800 " + sz + "px " + FONT; const bw = g.measureText(s2).width + 30, xl = Math.max(X + 16, Math.min(X + PW - 16 - bw, x - bw / 2)); rr(g, xl, y - sz * .8, bw, sz * 1.6, sz * .8); g.fillStyle = bg; g.fill(); g.restore(); txt(g, s2, xl + bw / 2, y + 1, { sz, w: 800, c: fg || "#fff", sh: false }); };
      g.save(); g.globalAlpha = a; g.strokeStyle = "rgba(255,255,255,.06)"; g.lineWidth = 2; for (let k = 1; k < 5; k++) { const yy = py0 + (py1 - py0) * k / 5; g.beginPath(); g.moveTo(px0, yy); g.lineTo(px1, yy); g.stroke(); } g.restore();
      g.save(); g.globalAlpha = a * ap; M.filter(m => m.k === "z").forEach(m => { const y0 = Yp(m.hi), y1 = Yp(m.lo); g.fillStyle = m.col === "r" ? "rgba(255,77,77,.2)" : "rgba(46,212,122,.2)"; g.fillRect(px0, y0, px1 - px0, Math.max(10, y1 - y0)); g.strokeStyle = m.col === "r" ? "#FF6B6B" : "#2ED47A"; g.lineWidth = 3; g.setLineDash([14, 10]); g.strokeRect(px0, y0, px1 - px0, Math.max(10, y1 - y0)); g.setLineDash([]); });
      M.filter(m => m.k === "hl" && m.i < nS).forEach(m => { const j = Math.min(m.j == null ? m.i : m.j, nS - 1), x0 = Xi(m.i) - cw * .62, x1 = Xi(j) + cw * .62; let h2 = -Infinity, l2 = Infinity; for (let k = m.i; k <= j; k++) { h2 = Math.max(h2, C[k][2]); l2 = Math.min(l2, C[k][3]); } const y0 = Yp(h2) - 16, y1 = Yp(l2) + 16;
        g.fillStyle = "rgba(255,213,74," + (.12 + .1 * pulse) + ")"; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = "#FFD54A"; g.lineWidth = 4; g.strokeRect(x0, y0, x1 - x0, y1 - y0); }); g.restore();
      C.slice(0, nS).forEach((c, i) => { const [, o, h, l, cl] = c, x = Xi(i), up = cl >= o, col = up ? "#3DD68C" : "#FF6B6B", ap2 = i >= nS - 1 && nS < rvT ? .6 : 1;
        g.save(); g.globalAlpha = a * ap2; g.strokeStyle = col; g.lineWidth = Math.max(2, cw * .16); g.beginPath(); g.moveTo(x, Yp(h)); g.lineTo(x, Yp(l)); g.stroke(); g.fillStyle = col; const yb = Yp(Math.max(o, cl)), hb = Math.max(3, Math.abs(Yp(o) - Yp(cl))); g.fillRect(x - cw * .34, yb, cw * .68, hb); g.restore(); });
      g.save(); g.globalAlpha = a * ap;
      M.filter(m => m.k === "h" && m.i < nS).forEach(m => { const y = Yp(m.p); g.save(); g.strokeStyle = m.col === "r" ? "#FF9AA2" : m.col === "g" ? "#7CF0B0" : "#E8D9A8"; g.lineWidth = 4; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(Xi(m.i) - cw / 2, y); g.lineTo(px1, y); g.stroke(); g.restore(); if (m.lab) pill(m.lab, Xi(m.i) + 150, y - 34, "rgba(10,12,40,.85)", "#FFE38A", 26); });
      M.filter(m => m.k === "o").forEach(m => (m.i || []).filter(i => i < nS).forEach(i => { const y = m.at === "h" ? Yp(C[i][2]) : Yp(C[i][3]); g.save(); g.strokeStyle = "#FFD54A"; g.lineWidth = 5; g.beginPath(); g.arc(Xi(i), y + (m.at === "h" ? -6 : 6), 22 + 4 * pulse, 0, 7); g.stroke(); g.restore(); }));
      M.filter(m => m.k === "v" && m.i < nS).forEach(m => { const x = Xi(m.i); g.save(); g.strokeStyle = "#7dd3fc"; g.lineWidth = 4; g.setLineDash([12, 9]); g.beginPath(); g.moveTo(x, py0 - 4); g.lineTo(x, py1 + 6); g.stroke(); g.restore(); if (m.lab) pill(m.lab, x, py0 + 10, "rgba(56,130,200,.92)", "#fff", 26); });
      M.filter(m => m.k === "hl" && m.lab && m.i < nS).forEach(m => { let l2 = Infinity; const j = Math.min(m.j == null ? m.i : m.j, nS - 1); for (let k = m.i; k <= j; k++) l2 = Math.min(l2, C[k][3]); pill(m.lab, (Xi(m.i) + Xi(j)) / 2, Math.min(py1 + 2, Yp(l2) + 52), "rgba(242,183,5,.95)", "#10131f", 26); });
      M.filter(m => m.k === "z" && m.lab).forEach(m => pill(m.lab, px0 + 160, Yp(m.hi) - 32, m.col === "r" ? "rgba(255,77,77,.85)" : "rgba(30,160,90,.9)", "#fff", 26));
      const tg = M.find(m => m.k === "tag"); if (tg) pill(tg.lab, W / 2, Y + 688, tg.ok === true ? "rgba(30,160,90,.95)" : tg.ok === false ? "rgba(242,183,5,.95)" : "rgba(124,108,255,.9)", tg.ok === false ? "#10131f" : "#fff", 32);
      g.restore(); if (CH.d0) txt(g, CH.d0, px0 + 6, py1 + 30, { sz: 24, al: "left", w: 600, c: "#8a8fb8", sh: false }); if (CH.d1 && nS >= n) txt(g, CH.d1, px1 - 6, py1 + 30, { sz: 24, al: "right", w: 600, c: "#8a8fb8", sh: false }); return; }
    if (seg.p === "epL") { card(g, X, Y + 40, PW, 640, a); txt(g, "📚 الدرس", W / 2, Y + 140, { sz: 64, c: "#FFD54A", st: 5 }); para(eSafe(d.lesson || ""), Y + 270, 50, "#fff", 4);
      txt(g, "👋 تابعونا — حلقات جديدة مع مردوف وسبيچه", W / 2, Y + 560, { sz: 36, w: 700, c: "#FFF3C4" }); txt(g, "🤖 شخصيات ذكاء اصطناعي · محتوى تعليمي مو توصية", W / 2, Y + 630, { sz: 28, w: 500, c: "#8a8fb8", sh: false }); } }
  function coins(g, tt, cx, cy) { if (tt < 0 || tt > 3) return; for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2 + i, sp = 260 + (i % 5) * 70, x = cx + Math.cos(an) * sp * tt, y = cy + Math.sin(an) * sp * tt * .7 + 520 * tt * tt, a = Math.max(0, 1 - tt / 3); g.save(); g.globalAlpha = a; txt(g, i % 3 ? "🪙" : "✨", x, y, { sz: 54, sh: false }); g.restore(); } }
  //=== 👄 v14.76 مزامنة الفم (جاسم 5 ديسمبر: «ركّب مزامنة الفم مع الصوت لمردوف وسبيچه داخل الاستوديو الحالي» + لوحتين 6×2)
  //    الوجه = vid/vis/<k>_base (بدون منطقة الفم والعيون) + رقعة العيون (مفتوحة · نص رمشة · رمشة · حاجب فوق · نظرة · حاجب نص · نظرة نص) + رقعة الفم (12 وضعية)
  //    الفم من GRLIP (vid/lipsync.js): محاذاة الحروف على الصوت نفسه ← وضعية لكل فريم + دمج ناعم · الميم/الباء قفلة واضحة · بين الجمل راحة
  //    اللي يسمع: فمه راحة + رمشة / نظرة / رفع حاجب · الرأس يتحرك لحاله (تمايل خفيف) مستقل عن الفم والعيون
  //    VIS_ON: كل فيديوهات المجلس (ana · ep · week · tp · photo · شروحات المشتركين) على النظام الجديد
  const VIS_ON = true;   //--- ✅ جاسم 5 ديسمبر 21:21 «شغّله في الفيديوهات اليومية، كله على النظام الجديد نعتمد»
  let VISM = {};   //--- الأبعاد من vid/vis/meta.json (tools/vid/visemes_export.py)
  const VISN = ["", "راحة", "م/ب", "ف", "آ", "إي", "و ضيقة", "و واسعة", "فتحة خفيفة", "س/ز", "ش", "ث/ذ", "ل"];
  const HEAD = { m: { s: 1.03, t: [159.4, -81.7], fade: [352, 400] }, s: { s: .98, t: [143.9, -72.6], fade: [345, 405] } };   //--- الرأس الجديد على جسم القعدة (*_sitface فريم 0): خانة اللوحة ← بكسل hq
  const HC = {};
  function headL(k, mo, eye, fade) { const M = VISM[k], ib = IMG["v_" + k + "_base"], iM = IMG["v_" + k + "_mouth"], iE = IMG["v_" + k + "_eyes"]; if (!M || !ib || !iM || !iE) return null;
    const id = k + (fade ? "f" : ""); let c = HC[id]; if (!c) { c = HC[id] = document.createElement("canvas"); c.width = M.size[0]; c.height = M.size[1]; c.g = c.getContext("2d"); }
    const g = c.g; g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.clearRect(0, 0, c.width, c.height); g.drawImage(ib, 0, 0);
    const [ex, ey, ew, eh] = M.eyes, [mx, my, mw, mh] = M.mouth;
    g.drawImage(iE, (eye.a || 0) * ew, 0, ew, eh, ex, ey, ew, eh); if (eye.k > 0 && eye.b !== eye.a) { g.globalAlpha = eye.k; g.drawImage(iE, eye.b * ew, 0, ew, eh, ex, ey, ew, eh); g.globalAlpha = 1; }
    const A = Math.max(0, (mo.a || 1) - 1), B = Math.max(0, (mo.b || 1) - 1); g.drawImage(iM, A * mw, 0, mw, mh, mx, my, mw, mh);
    if (mo.k > 0 && B !== A) { g.globalAlpha = mo.k; g.drawImage(iM, B * mw, 0, mw, mh, mx, my, mw, mh); g.globalAlpha = 1; }
    if (fade) { const y0 = (fade[0] - M.crop[1]) * M.z, y1 = (fade[1] - M.crop[1]) * M.z, gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.5, "rgba(0,0,0,.6)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.globalCompositeOperation = "destination-in"; g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = "source-over"; }
    return c; }
  const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  //--- حالة الوجه بلحظة t: الفم (اللي يتكلم بس) + العيون (رمشة/نظرة/حاجب) + حركة الرأس
  function visAt(k, t) { const segs = S.segs, out = { mo: { a: 1, b: 1, k: 0 }, eye: { a: 0, b: 0, k: 0 }, talk: false, rot: 0, dy: 0, nm: "" };
    const cur = segs.find(s => s.who === k && s.vc && t >= s.t0 + .12 && t < s.t0 + .12 + s.vc.duration);
    if (cur && cur.vis) { const j = Math.round((t - cur.t0 - .12) * cur.vis.fps); if (j >= 0 && j < cur.vis.a.length) { out.mo = { a: cur.vis.a[j], b: cur.vis.b[j], k: cur.vis.k[j] }; out.talk = true; out.nm = VISN[out.mo.k >= .5 ? out.mo.b : out.mo.a]; } }
    //--- الرأس: تمايل هادي (كل واحد بإيقاعه) + اللي يتكلم يتحرك أكثر شوي مع فتحة الفم
    const ph = k === "m" ? 0 : 2.1; out.rot = .006 * Math.sin(t * 1.47 + ph) + .003 * Math.sin(t * .61 + ph * 2); out.dy = 2.2 * Math.sin(t * 1.9 + ph);
    if (cur && cur.vis) { const OP = [0, 0, 0, .2, 1, .5, .4, .7, .5, .2, .4, .2, .5]; let acc = 0, n = 0; for (let d = -4; d <= 4; d++) { const j = Math.round((t - cur.t0 - .12) * 30) + d; if (j >= 0 && j < cur.vis.a.length) { acc += OP[cur.vis.a[j]]; n++; } } out.dy -= 3 * (n ? acc / n : 0); out.rot += .004 * Math.sin(t * 3.3); }
    //--- العيون: رمشة كل ~3-4.5 ثواني + ردّات فعل اللي يسمع (رمشة بعد ما يبدي الثاني · نظرة بالنص · رفع حاجب على السؤال)
    const blinks = []; let bt = k === "m" ? 1.25 : 2.35; for (let i = 0; bt < S.dur; i++) { blinks.push(bt); bt += 2.8 + 1.8 * hsh(i + (k === "m" ? 7 : 19)); }
    const R = []; segs.forEach(s => { if (!s.vc || s.who === k) return; const a0 = s.t0 + .12, a1 = a0 + s.vc.duration;
      blinks.push(a0 + .7); if (s.vc.duration > 3) R.push({ e: "g", t0: a0 + s.vc.duration * .38, t1: a0 + s.vc.duration * .38 + .8 });
      if (/[؟?]\s*$/.test(s.say || "")) R.push({ e: "b", t0: a1 - 1.3, t1: a1 + .55 }); else R.push({ e: "b", t0: a1 - .9, t1: a1 + .2 }); });
    let st = 0;   //--- 0 عادي · 3 حاجب فوق · 4 نظرة (5/6 الخطوة النص)
    R.forEach(r => { if (t < r.t0 - .1 || t > r.t1 + .1) return; const up = r.e === "b" ? 3 : 4, mid = r.e === "b" ? 5 : 6; const a = t - r.t0, b = r.t1 - t;
      st = a < 0 || b < 0 ? mid : a < .07 || b < .07 ? mid : up; });
    out.eye = { a: st, b: st, k: 0 };
    for (const b0 of blinks) { const d = t - b0; if (d >= 0 && d < .17) { out.eye = { a: d < .04 || d >= .13 ? 1 : 2, b: 0, k: 0 }; break; } }
    return out; }
  //--- مشهد الاختبار: «close» وجهين قريب · «studio» داخل المجلس (نفس الصوت والتوقيت)
  async function lipt(d) { const B = d || {}, L = (B.lines || []).slice(0, 8);
    const dec = async u => { try { const r = await fetch(u); if (!r.ok) return null; const ab = await r.arrayBuffer(); return await new OfflineAudioContext(1, 1, 44100).decodeAudioData(ab); } catch (_) { return null; } };
    const V = await Promise.all(L.map(x => x.au ? dec(BASE + x.au) : null));
    const segs = L.map((x, i) => ({ who: x.k === "s" ? "s" : "m", say: eSafe(x.t), p: "lip", vc: V[i], d: V[i] ? V[i].duration + (x.gap != null ? x.gap : .55) : 3 }));
    return build(segs, "lipt", B); }
  //--- جسم القعدة (*_sitface فريم 0 — الفنجان على طاولته) + الرأس الجديد (الفم/العيون/التمايل) · بدون صوت ← فم تقريبي وقت جملته
  function visChar(g, k, cx, sc, flip, t, seg) { const v = visAt(k, t);
    if (!v.talk && seg && seg.who === k && !seg.vis && t >= seg.t0 && t <= seg.t1 - .25) { const L = [8, 4, 5, 8, 9, 4, 6, 8, 12, 1]; v.mo = { a: L[Math.floor(t * 9) % L.length], b: 0, k: 0 }; v.talk = true; }
    const M = VISM[k], H0 = HEAD[k], F = META[k + "_sitface"]; spr(g, k + "_sitface", 0, cx, GY, sc, flip); const c = M && headL(k, v.mo, v.eye, H0.fade); if (!c) return v;
    const w = F[1], h = F[2], X0 = -w * sc / 2 + (H0.s * M.crop[0] + H0.t[0]) / 2 * sc, Y0 = -h * sc + (H0.s * M.crop[1] + H0.t[1]) / 2 * sc, k2 = H0.s / M.z / 2 * sc, nx = X0 + c.width * k2 * .5, ny = Y0 + c.height * k2 * .82;
    g.save(); g.imageSmoothingQuality = "high"; g.translate(cx, GY); if (flip) g.scale(-1, 1); g.translate(nx, ny + v.dy * .6); g.rotate(v.rot * .7); g.drawImage(c, X0 - nx, Y0 - ny, c.width * k2, c.height * k2); g.restore();
    return v; }
  //--- 🎥 v15.59 (جاسم 9 ديسمبر «ليش مردوف وسبيچه مايشوفون الكامره لازم يجابلون الشاشه» ← «4 طبق أ و ب» + «ابي الشغل بيرفكت»)
  //    القعدة الجديدة تجابل الكاميرا: vid/vis2/<k>_body · _mouth (12) · _eyes (7) من tools/vid/front — نفس الفم والعيون (visAt) · FRONT_ON = false يرجّع القديم
  const FRONT_ON = false, GAZE_ON = true;   //--- ↩️ 21:42 «لا خلهم نفس قبل» · 🎬 v15.62 GAZE_ON = مختلط «يكلمون بعض ويكلمون المتابعين»
  const GZ_CAM = /(يا جماعة|يا شباب|يا حلوين|متابعين|متابعينا|تابعونا|تابعوا|اكتبوا|علّقوا|علقوا|بالتعليقات|التعليقات|لايك|اشترك|الاشتراك|الرابط|البايو|القناة|حيّاكم|حياكم|نورتوا|نورتونا|ادخلوا|ادخل|شاركونا|شاركنا|وريّنا|ورينا|قولوا|خلّوكم|خلوكم|انتبهوا|إنتو|انتو|لكم|عليكم|معاكم|تبي|تبون)/,
    GZ_PAIR = /(شرايك|شرأيك|شنو رايك|شنو رأيك|صح كلامك|مثل ما قلت|معاك حق|معاج حق|يا خوي|يا ختي)/, GZ_RE = /^\s*(إي|اي|ايه|إيه|صح|بالضبط|أكيد|اكيد|لا|هه|والله|طيب|زين|أوكي|اوكي|تمام|عاد|يعني)/,
    GZ_HI = /^\s*(هلا|يا هلا|مرحبا|مرحباً|أهلاً|اهلا|السلام عليكم|مساء الخير|صباح الخير|حيّاكم|حياكم)/, GZ_BYE = /(نشوفكم|مع السلامة|في أمان الله|فمان الله|إلى اللقاء|الى اللقاء|تصبحون على خير)/;
  function gzOf(i) { const sg = S.segs[i]; if (!sg) return "pair"; if (sg.gz) return sg.gz; const t = String(sg.say || ""), k = sg.who, ot = k === "m" ? /سبيچه|سبيجه/ : /مردوف|مَرْدُوف/, pv = S.segs[i - 1];
    let r = sg.to || (S.kind === "tp" || /^(champ|tp|day)$/.test(sg.p || "") ? "both" : /^(anaH|prH|prE|epT|cover|intro)$/.test(sg.p || "") ? "cam" : null);
    if (!r) r = GZ_HI.test(t) || GZ_BYE.test(t) ? "both" : ot.test(t) || GZ_PAIR.test(t) ? "pair" : GZ_CAM.test(t) ? "cam" : GZ_RE.test(t) && pv && pv.who && pv.who !== k ? "pair" : "cam";
    return sg.gz = r; }
  function gzT(k, i) { for (let j = i; j >= 0; j--) { const sg = S.segs[j]; if (!sg || !sg.who) continue; const r = gzOf(j); return sg.who === k ? (r === "pair" ? 0 : 1) : (r === "both" ? 1 : 0); } return 0; }
  function gzAmt(k, t) { if (!GAZE_ON || !frontReady()) return 0; const i = segAt(t); if (i < 0) return 0; const c = gzT(k, i), sg = S.segs[i], d = t - sg.t0; if (d >= .25 || i === 0) return c; const p = gzT(k, i - 1); return p + (c - p) * ease(d / .25); }
  let LYRC = null; const LYR = () => { if (!LYRC) { LYRC = document.createElement("canvas"); LYRC.width = W; LYRC.height = H; LYRC.g = LYRC.getContext("2d"); } return LYRC; }; let FRM = {}; const FC = {}, FH = { m: 479, s: 460 };   //--- 📏 v15.63 نفس طول القعدة القديمة (sitface × SC: مردوف 475 · سبيچه 456 للكرسي+الشخص)
  const frontReady = () => !!((FRONT_ON || GAZE_ON) && FRM.m && FRM.s && ["m", "s"].every(k => IMG["f_" + k + "_body"] && IMG["f_" + k + "_mouth"] && IMG["f_" + k + "_eyes"]));
  function frontL(k, mo, eye) { const M = FRM[k], ib = IMG["f_" + k + "_body"], iM = IMG["f_" + k + "_mouth"], iE = IMG["f_" + k + "_eyes"];
    let c = FC[k]; if (!c) { c = FC[k] = document.createElement("canvas"); c.width = M.size[0]; c.height = M.size[1]; c.g = c.getContext("2d"); }
    const g = c.g; g.globalAlpha = 1; g.clearRect(0, 0, c.width, c.height); g.drawImage(ib, 0, 0);
    const [ex, ey, ew, eh] = M.eyes, [mx, my, mw, mh] = M.mouth;
    g.drawImage(iE, (eye.a || 0) * ew, 0, ew, eh, ex, ey, ew, eh); if (eye.k > 0 && eye.b !== eye.a) { g.globalAlpha = eye.k; g.drawImage(iE, eye.b * ew, 0, ew, eh, ex, ey, ew, eh); g.globalAlpha = 1; }
    const A = Math.max(0, (mo.a || 1) - 1), B = Math.max(0, (mo.b || 1) - 1); g.drawImage(iM, A * mw, 0, mw, mh, mx, my, mw, mh);
    if (mo.k > 0 && B !== A) { g.globalAlpha = mo.k; g.drawImage(iM, B * mw, 0, mw, mh, mx, my, mw, mh); g.globalAlpha = 1; }
    return c; }
  function frontChar(g, k, cx, t, seg) { const v = visAt(k, t);
    if (!v.talk && seg && seg.who === k && !seg.vis && t >= seg.t0 && t <= seg.t1 - .25) { const L = [8, 4, 5, 8, 9, 4, 6, 8, 12, 1]; v.mo = { a: L[Math.floor(t * 9) % L.length], b: 0, k: 0 }; v.talk = true; }
    const c = frontL(k, v.mo, v.eye), sc = FH[k] / c.height, w = c.width * sc, h = c.height * sc, br = 1 + .004 * Math.sin(t * 1.6 + (k === "m" ? 0 : 2));
    g.save(); g.imageSmoothingQuality = "high"; g.translate(cx, GY + 2); g.rotate(v.rot * .35); g.scale(1, br); g.drawImage(c, -w / 2, -h, w, h); g.restore(); return v; }
  //--- 🪑 v15.71 (جاسم 10 ديسمبر «حلو الفيديو بس خل الكراسي ثابتة ونفس الطريقة الجديدة»): نفس قعدة اللايف الملفوفة (مقاطع Kling · h3/<k>_v_a_*)
  //    الكرسي نفسه بكل اللوحات (محاذاة الرجول ±1px) ← ما يتبدل بين «جنب» و«للكاميرا» · يسمع = a_idle · يتكلم لربعه = a_talk · للمتابعين = a_tcam · بدون زوم على اللي يتكلم · ANG_ON = false يرجّع القديم
  const CUPS_ON = false, TBLW = 300, IPX = 100, IPY = 150, IPW = 78;   //--- 🪙 v16.01 الطاولة الكبيرة والآيبادين
  const CUPX = 146, CUPB = 6, CUPW = 76;   //--- ☕ v15.97 طاولتين القهوة: البعد عن النص · تحت/فوق الأرض · العرض
  const OLD_POSE = false, ANG_ON = true, AGM = { base: [1, 8], idle: [80, 8], talk: [64, 12], tcam: [65, 12], tin: [20, 24], tout: [19, 24], cam: [100, 10] }, AGN = { m: { tin: 27, tout: 26 }, s: { tin: 42, tout: 29 } }, AH = { m: 370, s: 369 }, AB = { m: 394, s: 393 };
  const angReady = () => !!(ANG_ON && ["m", "s"].every(k => Object.keys(AGM).every(n => IMG["a_" + k + "_" + n])));
  //--- 📱 v16.02 (جاسم 11 ديسمبر «يشيلون الايباد بيدهم ويشوفون الايباد ويشرحون ويشوفون الكامره والايباد… ويعرض بالشاشه الشرح»): مقاطع Kling (الدفعة 3)
  //    take = يشيل الآيباد من الطاولة (بالعكس = يرجّعه) · explain = يطالع الآيباد ← الكاميرا ← يأشر (ذهاب وعودة) · الشاشة الخضرا شفافة + 4 زوايا لكل فريم (h3/a_ipad_q.json) ← اللوحة اللي فوق تنعرض عليها
  //    مرة (أو مرتين لو الفيديو طويل) لكل واحد: أطول مجموعة جمل ورا بعض (مو الغلاف ولا الختام) · آيباد الطاولة اللي بجهته يختفي لحظة ما يمسكه ويرجع لما يحطه · IP_ON = false يطفيها
  const IP_ON = true, AIP = { m: { take: [71, 480], explain: [91, 400] }, s: { take: [27, 480], explain: [75, 400] } }, IPF = { m: 22, s: 12 }, IPG = { m: 9, s: 10 }, ERV = { m: 1, s: 0 }, IPK = { ba: 1, ana: 1, ep: 1, epa: 1 }; let AIPQ = {};
  const ipReady = k => !!(IP_ON && AIPQ[k] && IMG["a_" + k + "_take"] && IMG["a_" + k + "_explain"]);
  function angFr(g, k, n, f, cx, al) { const im = IMG["a_" + k + "_" + n]; if (!im || al <= 0) return; const M = AIP[k] && AIP[k][n], N = M ? M[0] : (AGN[k] && AGN[k][n]) || AGM[n][0], CW = M ? M[1] : 400; f = ((f % N) + N) % N; const sc = FH[k] / AH[k];
    g.save(); g.imageSmoothingQuality = "high"; g.globalAlpha = Math.min(1, al); g.drawImage(im, (f % 10) * CW, Math.floor(f / 10) * 400, CW, 400, cx - CW / 2 * sc, GY + 2 - AB[k] * sc, CW * sc, 400 * sc); g.restore(); }
  //    مجموعات الآيباد: جمل نفس الشخص ورا بعض (بدون كلام الثاني بينهم) · تبدي بعد الغلاف · تنقص عند الختام/الوقفات
  function ipBlocks(k) { if (!ipReady(k) || !IPK[S.kind]) return []; const R = [], I0 = S.intro ? S.intro.end + .3 : 0, bad = s => !!(s.pose || s.rx === "cheer" || /^(out|cta|cover|champ|tp)$/.test(s.p || ""));
    let cur = null; S.segs.forEach((s, i) => { if (!s.who || !s.say) return; if (s.who !== k) { cur = null; return; }
      if (s.t0 < I0 || bad(s)) { cur = null; if (bad(s)) cur = { dead: 1 }; return; } if (cur && cur.dead) return; if (!cur) R.push(cur = { i0: i, i1: i, t0: s.t0, t1: s.t1 }); else { cur.i1 = i; cur.t1 = s.t1; } });
    const ok = R.filter(b => b.t1 - b.t0 >= 3.5).sort((a, b) => (b.t1 - b.t0) - (a.t1 - a.t0)).slice(0, (S.dur || 0) > 45 ? 2 : 1); return ok.sort((a, b) => a.t0 - b.t0); }
  //    🎥 v15.72 (جاسم «لفة الراس… جنه شخص عادي يلف ويرد · بروفيشنال»): يكلم المتابعين = يلف راسه (tin · يبدي قبل كلامه بـ 0.6 ث) ← يكلم الكاميرا (cam) ← بعد ما يخلص يرجع لربعه (tout)
  //    جملتين ورا بعض للكاميرا = بدون لفة بينهم · يكلم ربعه = a_talk · الذوبان بين المقاطع بالخلط الصحيح (lighter على طبقة) ← الكرسي ما يشف ولا تطلع إيدين دبل
  const angCam = (k, i) => gzT(k, i) >= 1 && !!IMG["a_" + k + "_cam"];
  //    خطة لكل واحد (تنحسب مرة): «كلام لربعه» أو «فترة الكاميرا» (لفة ← يكلم الكاميرا ← لفة رجوع) · الجمل ورا بعض للكاميرا = فترة وحدة
  //    السكوت والكلام للكاميرا = ذهاب وعودة (ping-pong) ← كل فترة تبدي وتخلص بنفس القعدة ← اللفة تبدي وتخلص بدون ظل
  function angPlan(k) { const P = S._ag || (S._ag = {}); if (P[k]) return P[k]; const sg = []; S.segs.forEach((s, i) => { if (s.who === k && s.say) sg.push([s, i]); });
    const NI = AGN[k].tin / 24, NO = AGN[k].tout / 24, ev = [], IB = ipBlocks(k), TK = ipReady(k) ? AIP[k].take[0] / IPF[k] : 0;
    for (let q = 0; q < sg.length; q++) { const [s, i] = sg[q], pe = ev[ev.length - 1], lo = pe ? pe.b : 0;
      const ib = IB.find(b => i >= b.i0 && i <= b.i1);   // 📱 يشيل الآيباد قبل كلامه بشوي ← يشرح ← يرجّعه بعد ما يخلص (قبل جملته الجاية)
      if (ib) { let r = q; while (r + 1 < sg.length && sg[r + 1][1] <= ib.i1) r++; const nx = sg[r + 1] ? sg[r + 1][0].t0 : (S.dur || 999);
        const a = Math.max(lo, s.t0 - .6 * TK, S.intro ? S.intro.end + .1 : 0); let p0 = Math.min(ib.t1 + .1, nx - .3 - TK, (S.dur || 999) - .6 - TK);
        if (p0 - (a + TK) >= .8) { ev.push({ ty: "ipad", a, a1: a + TK, b0: p0, b: p0 + TK }); q = r; continue; } }
      if (!angCam(k, i)) { ev.push({ ty: "talk", a: Math.max(lo, s.t0), b: s.t1 }); continue; }
      let r = q; while (r + 1 < sg.length && angCam(k, sg[r + 1][1]) && sg[r + 1][0].t0 - sg[r][0].t1 < 1.2 && !IB.some(b => sg[r + 1][1] >= b.i0 && sg[r + 1][1] <= b.i1)) r++;
      const a = Math.max(lo, s.t0 - Math.min(NI, .6)), a1 = a + NI, b0 = Math.max(a1 + .4, sg[r][0].t1); ev.push({ ty: "cam", a, a1, b0, b: b0 + NO }); q = r; }
    if (S.intro) { const I = S.intro.end, e0 = ev[0]; if (e0 && e0.ty === "cam" && e0.a <= I + 1.2) { e0.a = 0; e0.a1 = 0; e0.hold = I; } else { const b0 = Math.min(I, e0 ? e0.a - NO - .05 : I); if (b0 > .3) ev.unshift({ ty: "cam", a: 0, a1: 0, b0, b: b0 + NO, hold: b0 }); } }   // 🖼️ الغلاف: يطالعون الكاميرا (ثابتين) ← يلتفتون لبعض
    return P[k] = ev; }
  function angPP(u, D, n, fps) { const L = n / fps, full = Math.floor(D / L); let f; if (u < full * L) f = (u % L) * fps; else { const v = u - full * L, r = D - full * L; f = (v < r / 2 ? v : r - v) * fps; } return Math.max(0, Math.min(n - 1, Math.floor(f))); }
  function angLayers(k, t) { const E = angPlan(k), cl = v => v < 0 ? 0 : v > 1 ? 1 : v, off = k === "m" ? 0 : 3.7;
    for (let q = 0; q < E.length; q++) { const e = E[q]; if (t < e.a || t > e.b) continue;
      if (e.ty === "talk") return [["talk", Math.floor((t - e.a) * 12), cl(Math.min((t - e.a) / .3, (e.b - t) / .3))]];
      if (e.ty === "ipad") { const nT = AIP[k].take[0], nE = AIP[k].explain[0], X = .2, fx = f => ERV[k] ? nE - 1 - f : f, ef = u => fx(angPP(u, e.b0 - e.a1, nE, 10));   // ERV: مقطع مردوف يبدي من آخره (= نفس آخر فريم من الشيل) ← بدون ظل بالذوبان
        if (t < e.a1) { const f = Math.min(nT - 1, Math.floor((t - e.a) * IPF[k])), w = cl((t - (e.a1 - X)) / X); return w > 0 ? [["take", f, 1 - w], ["explain", fx(0), w]] : [["take", f, 1]]; }
        if (t < e.b0) return [["explain", ef(t - e.a1), 1]];
        const f = Math.max(0, nT - 1 - Math.floor((t - e.b0) * IPF[k])), w = cl((t - e.b0) / X); return w < 1 ? [["explain", ef(e.b0 - e.a1), 1 - w], ["take", f, w]] : [["take", f, 1]]; }
      if (t < e.a1) return [["tin", Math.floor((t - e.a) * 24), 1]];
      if (e.hold && t <= e.hold) return [["cam", 0, 1]];   // الغلاف: صورة الكاميرا ثابتة (الفم مسكّر)
      const c0 = Math.max(e.a1, e.hold || 0), cf = u => angPP(u - (c0 - e.a1), e.b0 - c0, 100, 10);
      if (t <= e.b0) return [["cam", cf(t - e.a1), 1]];   // tin يخلص بـ cam:0 (مورف) ← بدون ذوبان
      return [["tout", Math.floor((t - e.b0) * 24), 1]]; }   // tout يبدي من cam:0
    let A = 0, B = S.dur || 999; E.forEach(e => { if (e.b <= t) A = Math.max(A, e.b); if (e.a > t) B = Math.min(B, e.a); });   // فترة السكوت: تبدي وتخلص بالقعدة
    return [["idle", angPP(t - A + (A === 0 ? off : 0), B - A + (A === 0 ? off : 0), 80, 8), 1]]; }
  function angMix(g, k, cx, L) { L = L.filter(x => x[2] > .002); if (!L.length) return; if (L.length === 1) return angFr(g, k, L[0][0], L[0][1], cx, 1);
    const tot = L.reduce((a, x) => a + x[2], 0), C = LYR(), c = C.g; c.clearRect(0, 0, W, H); c.globalCompositeOperation = "lighter"; L.forEach(x => angFr(c, k, x[0], x[1], cx, x[2] / tot)); c.globalCompositeOperation = "source-over"; g.drawImage(C, 0, 0); }
  function angChar(g, k, cx, t) { const O = angLayers(k, t), w = O.reduce((a, x) => a + x[2], 0); ipScreen(g, k, cx, O); angMix(g, k, cx, w >= .999 ? O : [["idle", 0, 1 - w], ...O]); }
  //    📱 شاشة الآيباد: اللوحة اللي فوق (لقطة من نفس الفريم) مقصوصة على مقاس الشاشة ← مثلثين (affine) على الزوايا الأربع · ورا صورة المذيع (الشاشة فيها شفافة)
  let IPC = null; const ipSnap = (g, ar) => { if (!IPC) { IPC = document.createElement("canvas"); IPC.width = 640; IPC.height = 640; IPC.g = IPC.getContext("2d"); }
    const RX = 70, RY = 270, RW = W - 140, RH = 820; let sw = RW, sh = RW / ar; if (sh > RH) { sh = RH; sw = RH * ar; } const w = 560, h = Math.round(w / ar); IPC.width = w; IPC.height = h; IPC.g = IPC.getContext("2d");
    IPC.g.fillStyle = "#0b0f30"; IPC.g.fillRect(0, 0, w, h); IPC.g.drawImage(g.canvas, RX + (RW - sw) / 2, RY + (RH - sh) / 2, sw, sh, 0, 0, w, h); return IPC; };
  function ipScreen(g, k, cx, O) { let L = null; O.forEach(x => { if ((x[0] === "take" || x[0] === "explain") && x[2] > .5) L = x; }); if (!L || !AIPQ[k]) return; const Qs = AIPQ[k][L[0]], N = Qs.length, q = Qs[((L[1] % N) + N) % N]; if (!q) return;
    const sc = FH[k] / AH[k], CW = AIP[k][L[0]][1], ox = cx - CW / 2 * sc, oy = GY + 2 - AB[k] * sc, P = [0, 1, 2, 3].map(j => [ox + q[2 * j] * sc, oy + q[2 * j + 1] * sc]);
    const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), ar = Math.max(.4, Math.min(2.5, (d(P[0], P[1]) + d(P[3], P[2])) / Math.max(1, d(P[0], P[3]) + d(P[1], P[2])))), src = ipSnap(g, ar), sw = src.width, sh = src.height;
    const tri = (A, B, C, m) => { g.save(); g.beginPath(); const c0 = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], ex = p => [p[0] + (p[0] - c0[0]) * .04, p[1] + (p[1] - c0[1]) * .04]; [A, B, C].map(ex).forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip(); g.transform(...m); g.drawImage(src, 0, 0); g.restore(); };
    const [p0, p1, p2, p3] = P; g.save(); g.fillStyle = "#0b0f30"; g.beginPath(); P.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.restore();
    tri(p0, p1, p3, [(p1[0] - p0[0]) / sw, (p1[1] - p0[1]) / sw, (p3[0] - p0[0]) / sh, (p3[1] - p0[1]) / sh, p0[0], p0[1]]);
    tri(p1, p2, p3, [(p2[0] - p3[0]) / sw, (p2[1] - p3[1]) / sw, (p2[0] - p1[0]) / sh, (p2[1] - p1[1]) / sh, p1[0] - p2[0] + p3[0], p1[1] - p2[1] + p3[1]]);
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .08; g.fillStyle = "#FFE7A0"; g.beginPath(); P.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.restore(); }   // لمعة خفيفة = شاشة شغّالة
  //    آيباد الطاولة: يختفي من لحظة ما يمسكه (IPG) لين يرجّعه
  function ipTblA(k, t) { if (!ipReady(k) || !S.segs) return 1; const E = angPlan(k), e = E.find(x => x.ty === "ipad" && t >= x.a && t <= x.b); if (!e) return 1; const nT = AIP[k].take[0];
    const f = t < e.a1 ? (t - e.a) * IPF[k] : t < e.b0 ? nT : nT - 1 - (t - e.b0) * IPF[k]; return Math.max(0, Math.min(1, (IPG[k] - f) / 2)); }   /* بين المقاطع: القعدة (فريم 0 من السكوت) */
  const visReady = () => !!(VIS_ON && VISM.m && VISM.s && IMG.v_m_base && IMG.v_s_base && IMG.v_m_mouth && IMG.v_s_mouth);
  function chip(g, s, x, y, c) { g.save(); g.font = "800 30px " + FONT; const w = g.measureText(s).width + 44; rr(g, x - w / 2, y - 24, w, 48, 24); g.fillStyle = c || "rgba(10,12,40,.85)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.7)"; g.lineWidth = 2; g.stroke(); g.restore(); txt(g, s, x, y + 1, { sz: 30, sh: false }); }
  function lipDraw(g, t, seg) { const d = S.data || {}, lay = d.layout || "close";
    if (lay === "studio") { const SV = S.segs.filter(s => s.vc), si = SV.reduce((r, s, i) => t >= s.t0 - .3 ? i : r, -1), sgn = s => s ? (s.who === "m" ? 1 : -1) : 0, zc = 1 + .06 * ease((t - .3) / 2.4),
        px = si < 0 ? 0 : 18 * (sgn(SV[si - 1]) + (sgn(SV[si]) - sgn(SV[si - 1])) * ease((t - SV[si].t0 + .3) / 1.4));   //--- كاميرا تقرّب شوي على المجلس وتميل للي يتكلم
      const cy0 = GY - 330; g.save(); g.translate(W / 2 + px * (zc - 1) / .06, cy0); g.scale(zc, zc); g.translate(-W / 2, -cy0); const cam = (x, y) => [W / 2 + px * (zc - 1) / .06 + (x - W / 2) * zc, cy0 + (y - cy0) * zc];
      bg(g, t); pimg(g, "p_tbl_dg", W / 2, GY + 2, 212); const tags = [];
      [["m", MX, SC, false], ["s", SX, SC * 1.035, true]].forEach(([k, cx, sc, flip]) => tags.push([k, cx, visChar(g, k, cx, sc, flip, t, null)]));
      g.restore(); header(g, t);
      tags.forEach(([k, cx, v]) => { const [x, y] = cam(cx, GY - 620), nm = k === "m" ? "مردوف" : "سبيچه"; chip(g, (v.talk ? "🎙️ " : "👂 ") + nm, x, y, v.talk ? "rgba(124,108,255,.92)" : "rgba(60,60,110,.85)"); if (d.chip !== false && v.nm) chip(g, "👄 " + v.nm, x, y - 62); });
      return; }
    //--- قريب: خلفية المجلس مغبشة + لوحتين (مردوف فوق · سبيچه تحت)
    g.fillStyle = "#0b0f3a"; g.fillRect(0, 0, W, H); const im = IMG.majbg; if (im) { const sc2 = H / im.height, w2 = im.width * sc2; g.save(); g.filter = "blur(10px) brightness(.55)"; g.drawImage(im, (W - w2) / 2, 0, w2, H); g.restore(); }
    txt(g, "GOLDEN RATIO", W / 2, 92, { sz: 52, lat: 1, ltr: 1, c: "#FFD54A", w: 800 }); txt(g, "🧪 اختبار مزامنة الفم · مردوف وسبيچه", W / 2, 165, { sz: 38, w: 700, c: "#FFF3C4" });
    const P = [["m", 230, false, "مردوف"], ["s", 950, true, "سبيچه"]];
    P.forEach(([k, y0, flip, nm]) => { const v = visAt(k, t), M = VISM[k], c = headL(k, v.mo, v.eye, null), ph = 700, x0 = 60, pw = W - 120;
      g.save(); rr(g, x0, y0, pw, ph, 40); g.fillStyle = "rgba(14,18,64,.55)"; g.fill(); g.lineWidth = v.talk ? 6 : 3; g.strokeStyle = v.talk ? "#FFD54A" : "rgba(255,213,74,.35)"; g.stroke(); g.clip();
      if (im) { const sc3 = (ph + 200) / im.height, w3 = im.width * sc3; g.globalAlpha = .9; g.drawImage(im, W / 2 - w3 / 2, y0 - 120, w3, im.height * sc3); g.globalAlpha = 1; const vg = g.createLinearGradient(0, y0, 0, y0 + ph); vg.addColorStop(0, "rgba(5,6,26,.15)"); vg.addColorStop(1, "rgba(5,6,26,.55)"); g.fillStyle = vg; g.fillRect(x0, y0, pw, ph); }
      if (c) { const s = (ph + 40) / (M.size[1] * .86), w = c.width * s, h = c.height * s, cx = W / 2, by = y0 + ph + 40; g.imageSmoothingQuality = "high"; g.translate(cx, by + v.dy); if (flip) g.scale(-1, 1); g.rotate(v.rot); g.drawImage(c, -w / 2, -h, w, h); }
      g.restore();
      chip(g, (v.talk ? "🎙️ " : "👂 ") + nm, flip ? x0 + 150 : x0 + pw - 150, y0 + 50, v.talk ? "rgba(124,108,255,.92)" : "rgba(60,60,110,.85)");
      if (d.chip !== false && v.nm) chip(g, "👄 " + v.nm, flip ? x0 + pw - 150 : x0 + 150, y0 + 50); }); }
  //--- رسم لحظة
  let CV = null, G = null;
  //--- 🎯 v18.46 (27 ديسمبر 2026 · جاسم «افضل صح بدون شخصيات» ← «طبق»): VG.spot(d) = فيديو «الأضواء» بسناب — الشارت الحقيقي بس
  //    بدون شخصيات ولا أصوات AI ولا أرقام أسعار · d = { bars:[[o,h,l,c],…] (شموع الساعة لتحدي ثابت اليوم), lv:[3 مستويات من فوق لتحت] }
  //    ⏸️ وقف! (أول فريم = الغلاف) ← الشموع تطلع وحدة وحدة ← زوم + المستويات 1·2·3 ← «اكتب رقمك» ← «الجواب الليلة 10:30 بديوانيتنا بالتلغرام»
  async function spot(d) { const B = d || {}, P = [["spH", 2.0, "whoosh"], ["spC", 4.0, "whoosh"], ["spL", 1.0, "news"], ["spL", 1.0, "news"], ["spL", 1.4, "news"], ["spQ", 2.4, "ok"], ["spE", 3.6, "clap"]];
    let t = 0; const segs = P.map(([p, dd, fx]) => { const o = { p, fx, force: p === "spL", t0: t, t1: t + dd }; t += dd; return o; });
    S = { kind: "spot", data: B, segs, dur: t, intro: null }; return S; }
  const SPC = ["#8fd3ff", "#ff9fb0", "#c5e1a5"];
  function spotDraw(g, t) { const D = S.data || {}, Bs = (D.bars || []).map(b => ({ o: +b[0], h: +b[1], l: +b[2], c: +b[3] })), LV = (D.lv || []).map(Number).slice(0, 3), N = Math.max(1, Bs.length);
    const sg = S.segs, tC = sg.find(x => x.p === "spC").t0, tLs = sg.filter(x => x.p === "spL").map(x => x.t0), tL = tLs[0], tQ = sg.find(x => x.p === "spQ").t0, tE = sg.find(x => x.p === "spE").t0;
    //--- الخلفية (بدون المجلس)
    const gr = g.createRadialGradient(W / 2, H * .4, 80, W / 2, H * .45, H * .8); gr.addColorStop(0, "#1b2266"); gr.addColorStop(.6, "#0b0f38"); gr.addColorStop(1, "#04051a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = .05; if (IMG.logo) { const s = 820; g.drawImage(IMG.logo, W / 2 - s / 2, H * .42 - s / 2, s, s); } g.restore();
    for (let i = 0; i < 30; i++) { const x = (i * 197.3) % W, y = (H - ((t * (16 + (i % 7) * 6) + i * 211) % H)), r = 1.5 + (i % 3); g.fillStyle = "rgba(255,213,74," + (.16 + .1 * Math.sin(t * 2 + i)) + ")"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    txt(g, "GOLDEN RATIO", W / 2, 112, { sz: 54, lat: 1, ltr: 1, c: "#FFD54A" });
    //--- الشارت (بدون محور أسعار)
    const bx = { x: 70, y: 420, w: 940, h: 800 }, L0 = bx.x + 150, L1 = bx.x + bx.w - 40, sl = (L1 - L0) / (N + 3);
    let lo = Math.min(...Bs.map(b => b.l), ...LV), hi = Math.max(...Bs.map(b => b.h), ...LV); const pd = (hi - lo) * .07 || 1; lo -= pd; hi += pd;
    const X = i => L0 + (i + .5) * sl, Y = p => bx.y + 30 + (hi - p) / (hi - lo) * (bx.h - 60), cw = Math.max(5, sl * .64);
    const aC = t < tC - .3 ? .55 : .55 + .45 * ease((t - tC + .3) / .6), rv = Math.min(1, t / (tL - .35)), nS = (.32 + .68 * rv) * N;
    //--- 🎥 زوم الكاميرا على منطقة المستويات (المنطقة R ← تعبّي البوكس) · الخطوط والأرقام تنرسم برا الزوم (ما تنقص)
    const zA = ease((t - tL + .35) / 1.3) * (1 - ease((t - tE) / .5)), bcx = bx.x + bx.w / 2, bcy = bx.y + bx.h / 2;
    const ly = LV.map(Y), ry0 = (ly.length ? Math.min(...ly) : bx.y) - 90, ry1 = (ly.length ? Math.max(...ly) : bx.y + bx.h) + 330, rx1 = L1 + 20;
    const atS = (() => { const tr = Bs.map((b, i) => i ? Math.max(b.h, Bs[i - 1].c) - Math.min(b.l, Bs[i - 1].c) : b.h - b.l).slice(-14); return tr.reduce((a, v) => a + v, 0) / (tr.length || 1); })(), tch = Bs.map((b, i) => LV.some(p => Math.abs(b.h - p) < .45 * atS || Math.abs(b.l - p) < .45 * atS) ? i : -1).filter(i => i >= 0), rx0 = X(Math.max(0, Math.min(N * .42, (tch.length ? tch[0] : N) - 3)));   /* الزوم يشمل كل لمسات المستويات */
    const zt = Math.max(1, Math.min(1.6, bx.w / (rx1 - rx0), bx.h / (ry1 - ry0))), zs = 1 + (zt - 1) * zA, ccx = bcx + ((rx0 + rx1) / 2 - bcx) * zA, ccy = bcy + ((ry0 + ry1) / 2 - bcy) * zA;
    const TY = y => bcy + (y - ccy) * zs;
    g.save(); rr(g, bx.x, bx.y, bx.w, bx.h, 34); g.fillStyle = "rgba(6,9,34,.78)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.38)"; g.lineWidth = 3; g.stroke(); g.clip();
    g.strokeStyle = "rgba(160,175,255,.08)"; g.lineWidth = 2; for (let k = 1; k < 6; k++) { const y = bx.y + bx.h * k / 6; g.beginPath(); g.moveTo(bx.x, y); g.lineTo(bx.x + bx.w, y); g.stroke(); }
    g.save(); g.translate(bcx, bcy); g.scale(zs, zs); g.translate(-ccx, -ccy);
    g.globalAlpha = aC; for (let i = 0; i < N && i < nS; i++) { const b = Bs[i], up = b.c >= b.o, col = up ? "#26d07c" : "#ff4d6a", fr = Math.min(1, nS - i), x = X(i), m = (b.o + b.c) / 2;
      const sy = v => Y(m) + (Y(v) - Y(m)) * ease(fr); g.strokeStyle = col; g.lineWidth = 3 / zs; g.beginPath(); g.moveTo(x, sy(b.h)); g.lineTo(x, sy(b.l)); g.stroke();
      const y1 = sy(Math.max(b.o, b.c)), y2 = sy(Math.min(b.o, b.c)); g.fillStyle = col; g.fillRect(x - cw / 2, y1, cw, Math.max(3 / zs, y2 - y1)); }
    g.globalAlpha = 1; g.restore();
    const anyL = LV.some((p, k) => t > (tLs[k] != null ? tLs[k] : tL)); if (anyL) { const sh = g.createLinearGradient(bx.x, 0, bx.x + 130, 0); sh.addColorStop(0, "rgba(6,9,34,.92)"); sh.addColorStop(1, "rgba(6,9,34,0)"); g.fillStyle = sh; g.fillRect(bx.x, bx.y, 130, bx.h); }
    LV.forEach((p, k) => { const tk = tLs[k] != null ? tLs[k] : tL, pr = ease((t - tk) / .5); if (pr <= 0) return; const y = TY(Y(p)), col = SPC[k], qp = t > tQ ? 1 + .1 * Math.max(0, Math.sin((t - tQ) * 7 - k * .9)) : 1;
      g.save(); g.setLineDash([22, 13]); g.strokeStyle = col; g.lineWidth = 6; g.shadowColor = col; g.shadowBlur = 14; g.beginPath(); g.moveTo(bx.x + 104, y); g.lineTo(bx.x + 104 + (bx.w - 120) * pr, y); g.stroke(); g.restore();
      const r = 40 * back((t - tk) / .4) * qp; if (r > 2) { g.save(); g.beginPath(); g.arc(bx.x + 56, y, r, 0, 7); g.fillStyle = col; g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 14; g.fill(); g.lineWidth = 4; g.strokeStyle = "#0b0f38"; g.stroke(); g.restore(); txt(g, String(k + 1), bx.x + 56, y + 3, { sz: 54 * r / 40, lat: 1, ltr: 1, c: "#0b0f38", sh: false }); } });
    g.restore();
    //--- العنوان فوق الشارت
    const aT = ease((t - tC + .2) / .5); if (aT > 0) { g.save(); g.globalAlpha = aT; txt(g, "وين بيوقف الذهب؟", W / 2, 238, { sz: 78, c: "#FFD54A", st: 7 });
      const sub = "📊 شارت الذهب الحقيقي · الساعة"; g.font = "700 36px " + FONT; const w = g.measureText(sub).width + 64; rr(g, W / 2 - w / 2, 300, w, 64, 32); g.fillStyle = "rgba(255,213,74,.13)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.55)"; g.lineWidth = 2; g.stroke(); txt(g, sub, W / 2, 333, { sz: 36, w: 700, c: "#FFF3C4" }); g.restore(); }
    //--- تحت الشارت: السؤال ← اكتب رقمك + التلميح
    const aQ = ease((t - tL - .2) / .4) * (1 - ease((t - tQ) / .25)); if (aQ > 0) { g.save(); g.globalAlpha = aQ; txt(g, "1 ولا 2 ولا 3؟", W / 2, 1320, { sz: 100, c: "#fff", st: 8 }); g.restore(); }
    const aW = ease((t - tQ) / .35) * (1 - ease((t - tE) / .3)); if (aW > 0) { const pu = 1 + .05 * Math.sin((t - tQ) * 8); g.save(); g.globalAlpha = aW; g.translate(W / 2, 1320); g.scale(pu, pu); txt(g, "اكتب رقمك بالتعليقات 👇", 0, 0, { sz: 80, c: "#FFD54A", st: 7 }); g.restore(); }
    const aH = ease((t - tLs[tLs.length - 1] - .3) / .5) * (1 - ease((t - tE) / .3)); if (aH > 0) { g.save(); g.globalAlpha = aH; txt(g, "💡 المستوى القوي هو المكان", W / 2, 1418, { sz: 44, w: 700, c: "#d9deff" }); txt(g, "اللي السوق رجع منه أكثر من مرة", W / 2, 1474, { sz: 44, w: 700, c: "#d9deff" }); g.restore(); }
    //--- ⏸️ وقف! (أول فريم = الغلاف)
    const hO = 1 - ease((t - tC + .25) / .5); if (hO > 0) { g.save(); g.fillStyle = "rgba(4,5,26," + (.5 * hO) + ")"; g.fillRect(0, 0, W, H); g.globalAlpha = hO; const s1 = .86 + .14 * back(t / .35);
      g.save(); g.translate(W / 2, 760); g.scale(s1, s1); txt(g, "⏸️ وقف!", 0, 0, { sz: 180, c: "#FFD54A", st: 12 }); g.restore();
      txt(g, "وين بيوقف الذهب؟", W / 2, 960, { sz: 96, c: "#fff", st: 9 }); txt(g, "📊 شارت حقيقي", W / 2, 1080, { sz: 50, w: 700, c: "#cfd6ff" }); g.restore(); }
    //--- النهاية: الجواب الليلة بالديوانية
    const aE = ease((t - tE) / .45); if (aE > 0) { g.save(); g.fillStyle = "rgba(4,5,26," + (.84 * aE) + ")"; g.fillRect(0, 0, W, H); g.globalAlpha = aE; const k = back((t - tE) / .5), y0 = 560 + 40 * (1 - k);
      if (IMG.logoL) { const s = 150; g.drawImage(IMG.logoL, W / 2 - s / 2, y0 - 120, s, s); }
      txt(g, "🔒 الجواب الليلة 10:30", W / 2, y0 + 110, { sz: 84, c: "#FFD54A", st: 7 }); txt(g, "بديوانيتنا بالتلغرام ☕", W / 2, y0 + 222, { sz: 72, c: "#fff", st: 6 });
      const pl = "✈️ ابحث بالتلغرام: GOLDEN RATIO"; g.font = "800 50px " + FONT; const pw = g.measureText(pl).width + 90, pp = 1 + .035 * Math.sin((t - tE) * 6); g.save(); g.translate(W / 2, y0 + 360); g.scale(pp, pp); rr(g, -pw / 2, -50, pw, 100, 50); g.fillStyle = "#2AABEE"; g.shadowColor = "rgba(42,171,238,.6)"; g.shadowBlur = 30; g.fill(); g.restore();
      g.save(); g.translate(W / 2, y0 + 362); g.scale(pp, pp); txt(g, pl, 0, 0, { sz: 50, c: "#fff", sh: false }); g.restore();
      txt(g, "📊 شرح الشارت الحقيقي كل يوم", W / 2, y0 + 500, { sz: 46, w: 700, c: "#d9deff" }); txt(g, "محتوى تعليمي — مو توصية", W / 2, y0 + 580, { sz: 34, w: 600, c: "#9aa3d6" }); g.restore(); } }
  function canvas() { if (!CV) { CV = document.getElementById("vgc") || Object.assign(document.createElement("canvas"), { id: "vgc" }); CV.width = W; CV.height = H; G = CV.getContext("2d"); } return CV; }
  function segAt(t) { let i = S.segs.findIndex(s => t >= s.t0 && t <= s.t1 + .25); if (i < 0) { i = S.segs.findIndex(s => t < s.t0); i = i < 0 ? S.segs.length - 1 : Math.max(0, i - 1); } return i; }
  //--- 📩 v13.79 الغلاف (من صورة جاسم: الدلة والظرف وسبيچه) — زووم بطيء + عنوان
  function cover(g, t, seg) { const im = IMG.cover, ph = t - seg.t0, a = ease(ph / .4); if (!im) return; const B0 = 1.42, z = 1 + .06 * Math.min(1, ph / seg.d0()), w = W * B0 * z, h = im.height * W * B0 / im.width * z, y = 430;
    g.save(); g.globalAlpha = a; rr(g, 30, y - 20, W - 60, h / z + 40, 44); g.fillStyle = "#F2B705"; g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.fill(); g.shadowBlur = 0; rr(g, 42, y - 8, W - 84, h / z + 16, 36); g.clip();   /* الصورة عريضة ← نكبّرها ونقص الأطراف (الكراسي) علشان تملى الطول */
    g.drawImage(im, (W - w) / 2, y - (h - h / z) / 2, w, h); g.restore();
    txt(g, "📩 تقرير الأسبوع", W / 2, 335, { sz: 92, c: "#FFD54A", st: 6 }); if (S.data.range) txt(g, S.data.range, W / 2, y + h / z + 90, { sz: 54, w: 700, c: "#FFF3C4" }); }
  //--- 🖼️ v15.74 غلاف البداية (الشعار + العنوان + التاريخ) فوق المجلس ← يختفي قبل أول كلام
  function introCard(g, t) { const I = S.intro, d = S.data || {}, a = 1 - ease((t - (I.end - .55)) / .45); if (a <= 0) return;
    const ttl = eSafe(String(S.kind === "promo" ? (d.ttl || "قناة تلغرام GOLDEN RATIO") : d.title || d.hook || (/^ep/.test(S.kind) ? "📺 استوديو مردوف وسبيچه" : "📊 تحليل الذهب اليوم"))).replace(/\$?\d[\d,]{3,}(?:\.\d+)?\$?/g, "").replace(/\s{2,}/g, " ").trim() || "📊 تحليل الذهب اليوم", X = 90, Y = 300, PW = W - 180, z = 1 + .04 * ease((t - (I.end - .55)) / .45);   // بدون أسعار · أول فريم = الغلاف كامل (للصورة المصغّرة)
    g.save(); g.globalAlpha = a; g.translate(W / 2, Y + 380); g.scale(z, z); g.translate(-W / 2, -(Y + 380));
    card(g, X, Y, PW, 760, a, "rgba(255,213,74,.55)");
    if (IMG.logoL) { const sz = 210, cy = Y + 150; g.save(); g.beginPath(); g.arc(W / 2, cy, sz / 2, 0, 7); g.clip(); g.drawImage(IMG.logoL, W / 2 - sz / 2, cy - sz / 2, sz, sz); g.restore(); }
    txt(g, "GOLDEN RATIO", W / 2, Y + 300, { sz: 58, lat: 1, ltr: 1, c: "#FFD54A", w: 800 });
    const L = wrap(g, ttl, PW - 120, 64, 800).slice(0, 3); L.forEach((l, i) => txt(g, l, W / 2, Y + 478 + (i - (L.length - 1) / 2) * 86, { sz: 64, w: 800, c: "#fff", st: 5 }));   // العنوان بالنص بين الشعار والتاريخ
    const sub = (d.date ? "🗓️ " + d.date + " · " : "") + "🤖 مردوف وسبيچه"; g.font = "700 34px " + FONT; const bw = g.measureText(sub).width + 70; rr(g, W / 2 - bw / 2, Y + 640, bw, 64, 32); g.fillStyle = "rgba(242,183,5,.16)"; g.fill(); g.strokeStyle = "rgba(255,213,74,.6)"; g.lineWidth = 2; g.stroke(); txt(g, sub, W / 2, Y + 672, { sz: 34, w: 700, c: "#FFF3C4", sh: false });
    const sw = (t - .75) / .7; if (sw > 0 && sw < 1) { g.save(); rr(g, X, Y, PW, 760, 40); g.clip(); const x = X - 300 + (PW + 600) * ease(sw), gr = g.createLinearGradient(x - 160, 0, x + 160, 0); gr.addColorStop(0, "rgba(255,240,180,0)"); gr.addColorStop(.5, "rgba(255,240,180,.38)"); gr.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = gr; g.translate(0, 0); g.fillRect(x - 160, Y, 320, 760); g.restore(); }   // ✨ لمعة
    g.restore(); }
  //--- 😲 v13.79 وجه ردّة الفعل جنب اللي يتكلم (أول ثانيتين من المقطع)
  function rxB(g, t, seg) { if (!seg || !seg.rx || !IMG[seg.rx] || angReady() || FRONT_ON && frontReady() || seg.who && gzT(seg.who, S.segs.indexOf(seg)) >= 1) return;   /* 🎥 v15.59: وجوه ردّات الفعل القديمة (جنب) ما تمشي مع القعدة الجديدة */ const ph = t - seg.t0; if (ph < 0 || ph > 2.4) return; const k = back(ph / .45), out = ph > 2 ? 1 - ease((ph - 2) / .4) : 1, R = 105 * k * out; if (R < 4) return;
    const im = IMG[seg.rx], isM = seg.rx[0] === "m", cx = isM ? MX + 215 : SX - 215, cy = GY - 425; g.save(); g.beginPath(); g.arc(cx, cy, R + 8, 0, Math.PI * 2); g.fillStyle = "#F2B705"; g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 24; g.fill(); g.shadowBlur = 0;
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); const gr = g.createRadialGradient(cx, cy - R * .3, 10, cx, cy, R); gr.addColorStop(0, "#2a3290"); gr.addColorStop(1, "#0b0d2e"); g.fillStyle = gr; g.fill(); g.clip();
    const s2 = (R * 2.15) / Math.max(im.width, im.height * .8), w = im.width * s2, h = im.height * s2; g.drawImage(im, cx - w / 2, cy - R * .95, w, h); g.restore(); }
  function draw(t, o) { canvas(); const g = G, i = segAt(t), seg = S.segs[i]; g.clearRect(0, 0, W, H);
    if (S.kind === "spot") { spotDraw(g, t); return CV; }   /* 🎯 v18.46 الأضواء */
    if (S.kind === "lipt") { lipDraw(g, t, seg); if (!(o && o.nosub)) subtitle(g, t, seg); const fo = t > S.dur - .5 ? ease((t - (S.dur - .5)) / .5) : t < .3 ? 1 - ease(t / .3) : 0; if (fo > 0) { g.fillStyle = "rgba(0,0,0," + fo + ")"; g.fillRect(0, 0, W, H); } return CV; }
    bg(g, t); header(g, t); if (seg && seg.p === "cover") cover(g, t, seg); else { if (!(S.intro && t < S.intro.end - .1)) panel(g, t, seg, i); const zH = seg && seg.p === "anaH" ? .06 * ease((t - seg.t0) / 2.2) * (1 - ease((t - seg.t1 + .2) / .45)) : 0;   //--- 🎬 v14.75 زووم البداية على المجلس
      const zk = seg && seg.who && GAZE_ON && !FRONT_ON && !angReady() && gzAmt(seg.who, t) > .5 ? .02 * ease((t - seg.t0 - .1) / .6) * (1 - ease((t - seg.t1 + .4) / .4)) : 0, zx = seg && seg.who === "s" ? SX : MX;   //--- 🎬 v15.62 (5) زوم خفيف على اللي يكلم المتابعين
      if (zH > 0) { g.save(); g.translate(W / 2, GY - 420); g.scale(1 + zH, 1 + zH); g.translate(-W / 2, -(GY - 420)); } if (zk > 0) { g.save(); g.translate(zx, GY - 260); g.scale(1 + zk, 1 + zk); g.translate(-zx, -(GY - 260)); }
      const zI = S.intro && t < S.intro.end ? .07 * (1 - ease((t - .55) / (S.intro.end - .55))) : 0; if (zI > 0) { g.save(); g.translate(W / 2, GY - 300); g.scale(1 + zI, 1 + zI); g.translate(-W / 2, -(GY - 300)); }
      majlis(g, t, seg); if (zI > 0) g.restore(); if (zk > 0) g.restore(); if (zH > 0) g.restore(); rxB(g, t, seg); if (S.intro && t < S.intro.end) introCard(g, t); } if (!(o && o.nosub)) subtitle(g, t, seg);
    const fo = t > S.dur - .5 ? ease((t - (S.dur - .5)) / .5) : 0; if (fo > 0) { g.fillStyle = "rgba(0,0,0," + fo + ")"; g.fillRect(0, 0, W, H); } return CV; }   /* 🖼️ أول فريم = الغلاف · v15.75: ولا فيديو يبدأ أسود (صورة الريلز بانستقرام) */
  //--- الصوت (موسيقى + مؤثرات) — OfflineAudioContext ← WAV
  function sched(ac, out, dur) { const bpm = 92, beat = 60 / bpm, CH = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]];
    const m = ac.createGain(); m.gain.value = .32; m.connect(out); const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400; lp.connect(m);
    const note = (f, t0, d, type, v, dst) => { const o = ac.createOscillator(), gg = ac.createGain(); o.type = type; o.frequency.value = f; gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(v, t0 + Math.min(.06, d / 4)); gg.gain.exponentialRampToValueAtTime(.0008, t0 + d); o.connect(gg); gg.connect(dst || lp); o.start(t0); o.stop(t0 + d + .05); };
    const noise = (t0, d, v, hp) => { const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / c.length, 3); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), gg = ac.createGain(); s.buffer = b; f.type = "highpass"; f.frequency.value = hp || 6000; gg.gain.value = v; s.connect(f); f.connect(gg); gg.connect(m); s.start(t0); };
    for (let bar = 0, t = 0; t < (S.kind === "lipt" ? 0 : dur); bar++, t += beat * 4) { const C = CH[bar % 4]; C.forEach(f => note(f, t, beat * 4, "triangle", .09)); note(C[0] / 2, t, beat * 1.6, "sine", .28); note(C[0] / 2, t + beat * 2, beat * 1.6, "sine", .22);
      for (let b = 0; b < 4; b++) { noise(t + b * beat + beat / 2, .06, .12); if (b % 2 === 0) note(70, t + b * beat, .22, "sine", .45, m); } if (bar % 2) [0, 1, 2, 3].forEach(k => note(C[(k + bar) % 3] * 2, t + k * beat, beat * .9, "sine", .05)); }
    const fx = (k, t0) => { if (k === "ok") { note(1046.5, t0, .12, "sine", .3, m); note(1568, t0 + .09, .3, "sine", .28, m); }
      else if (k === "cash") { [1318.5, 1568, 2093].forEach((f, i) => note(f, t0 + i * .075, .25, "triangle", .26, m)); noise(t0 + .22, .35, .12, 7000); }
      else if (k === "news") { [880, 1175, 1760].forEach((f, i) => note(f, t0 + i * .13, .2, "sine", .26, m)); }
      else if (k === "clap") { for (let i = 0; i < 8; i++) noise(t0 + i * .13 + Math.random() * .03, .08, .35, 1500); }
      else noise(t0, .35, .18, 900); };
    if (S.intro) { [1568, 2093, 2637].forEach((f, i) => note(f, .72 + i * .09, .5, "sine", .16, m)); noise(.6, .5, .07, 5000); }   // ✨ لمعة الشعار بالغلاف
    S.segs.forEach((s, i) => { if (s.fx && (i === 0 || S.segs[i - 1].p !== s.p || s.fx === "clap" || s.force)) fx(s.fx, s.t0); });
    //--- 🎙️ v14.00 أصوات حمّود/دانا (ملفات Vocla المرفوعة) — الموسيقى تنخفض وقت الكلام
    const VV = S.segs.filter(s => s.vc); if (VV.length) { const vb = ac.createGain(); vb.gain.value = 1.05; vb.connect(out);
      VV.forEach(s => { const at = s.t0 + .12, src = ac.createBufferSource(); src.buffer = s.vc; src.connect(vb); src.start(at); m.gain.setTargetAtTime(.11, Math.max(0, at - .12), .05); m.gain.setTargetAtTime(.32, at + s.vc.duration + .05, .2); }); }
    m.gain.setValueAtTime(.32, Math.max(0, dur - 1.2)); m.gain.linearRampToValueAtTime(0, dur); }
  async function render() { const sr = 44100, n = Math.ceil(S.dur * sr), ac = new OfflineAudioContext(2, n, sr); sched(ac, ac.destination, S.dur); return ac.startRendering(); }
  async function audio() { const buf = await render(), sr = buf.sampleRate, n = buf.length;
    const L = buf.getChannelData(0), R = buf.getChannelData(1), dv = new DataView(new ArrayBuffer(44 + n * 4)), ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, "RIFF"); dv.setUint32(4, 36 + n * 4, true); ws(8, "WAVE"); ws(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); ws(36, "data"); dv.setUint32(40, n * 4, true);
    for (let i = 0, o = 44; i < n; i++, o += 4) { dv.setInt16(o, Math.max(-1, Math.min(1, L[i])) * 32767, true); dv.setInt16(o + 2, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
    return new Blob([dv.buffer], { type: "audio/wav" }); }
  //--- تسجيل لايف (الآيباد: مقطع الهدف) — MediaRecorder على الكانفس + الصوت المحسوب مسبقاً
  async function record(onProg) { canvas(); const buf = await render(), ac = new (window.AudioContext || window.webkitAudioContext)(), dst = ac.createMediaStreamDestination(), src = ac.createBufferSource(); src.buffer = buf; src.connect(dst); try { if (ac.state === "suspended") await ac.resume(); } catch (_) {}
    const vs = CV.captureStream(FPS), st = new MediaStream([...vs.getVideoTracks(), ...dst.stream.getAudioTracks()]);
    const types = ["video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"], mt = types.find(x => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || "";
    const rec = new MediaRecorder(st, mt ? { mimeType: mt, videoBitsPerSecond: 6e6 } : undefined), ch = []; rec.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data); };
    const done = new Promise(r => { rec.onstop = () => r(new Blob(ch, { type: (rec.mimeType || mt || "video/webm").split(";")[0] })); });
    draw(0); rec.start(250); src.start(); const tStart = performance.now();
    await new Promise(res => { const step = () => { const t = (performance.now() - tStart) / 1000; draw(Math.min(t, S.dur)); if (onProg) onProg(t / S.dur); if (t >= S.dur) { res(); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); });
    rec.stop(); const b = await done; try { ac.close(); } catch (_) {} return b; }
  window.VG = { W, H, FPS, load, week, tp, photo, ep, epa, ana, promo, ba, lipt, spot, visAt, eSafe, draw, audio, record, get S() { return S; }, frames: () => Math.ceil(S.dur * FPS) };
})();
