/* 🎮 v16.39 صالة ألعاب برج الكويت (جاسم 14 ديسمبر «طبق الالعاب» · «العاب قديمه والعاب تفكير · يقدر يلعب مع ذكاء اصطناعي او مع شخص عادي اهو يختار»)
   الألعاب: ❌⭕ إكس أو · 🔴🟡 أربعة بصف · ⚫⚪ الدامة الكويتية · 🎴 جكارو · 🃏 الألوان (v16.84) · 🐺 انحش يالذيب (v16.86) (التركية: مشي قدّام وجنب · الأكل غصب والأكثر أكل · الشيخ يطير)
   🤖 ضد الذكاء: سهل / متوسط / صعب (كله بالمتصفح)
   👤 ضد شخص: الموقع يربط اثنين ينتظرون نفس اللعبة (Supabase Realtime) — الاسم المستعار بس · الرسايل: gmCount/gmFind/gmCancel/gmMv/gmSay/gmRm/gmQuit ← gmE */
(function () {
  'use strict';
  const ask = (t, x) => { if (window.parent === window) return false; try { window.parent.postMessage(Object.assign({ t }, x || {}), location.origin); return true; } catch (_) { return false; } };
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const BADN = /(https?:|www\.|@|\d{3,})/i;
  const EMO = ['👋', '😂', '🔥', '👏', '🤔', '😅', '😎', '🤝'];
  const LV = ['😊 سهل', '🙂 متوسط', '😈 صعب'];
  const GM = {
    xo: { ic: '❌⭕', nm: 'إكس أو', d: '3 ورا بعض تفوز — لعبة كل البيوت', s: ['❌', '⭕'] },
    c4: { ic: '🔴🟡', nm: 'أربعة بصف', d: 'نزّل القطع وسوّ 4 ورا بعض', s: ['🔴', '🟡'] },
    dama: { ic: '⚫⚪', nm: 'الدامة الكويتية', d: 'تمشي قدّام وجنب · الأكل غصب والأكثر أكل · الشيخ يطير', s: ['⚪', '⚫'] }
  };

  /* ---------- ❌⭕ إكس أو ---------- */
  const XL = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const XO = {
    init: () => ({ b: Array(9).fill(-1) }),
    moves: st => st.b.map((v, i) => v < 0 ? i : -1).filter(i => i >= 0),
    legal: (st, mv) => Number.isInteger(mv) && mv >= 0 && mv < 9 && st.b[mv] < 0,
    apply: (st, mv, s) => { const b = st.b.slice(); b[mv] = s; return { b }; },
    win(st) { for (const L of XL) { const v = st.b[L[0]]; if (v >= 0 && v === st.b[L[1]] && v === st.b[L[2]]) return { w: v, line: L }; } return st.b.every(v => v >= 0) ? { w: 'd' } : null; },
    ai(st, s, lv) {
      const mv = XO.moves(st); if (Math.random() < [0.6, 0.22, 0][lv]) return mv[Math.floor(Math.random() * mv.length)];
      const mm = (b, t, d) => { const w = XO.win({ b }); if (w) return w.w === 'd' ? 0 : (w.w === s ? 10 - d : d - 10); let best = t === s ? -99 : 99; for (let i = 0; i < 9; i++) if (b[i] < 0) { b[i] = t; const v = mm(b, 1 - t, d + 1); b[i] = -1; best = t === s ? Math.max(best, v) : Math.min(best, v); } return best; };
      let bm = mv[0], bv = -99; const b = st.b.slice(); mv.sort(() => Math.random() - 0.5).forEach(i => { b[i] = s; const v = mm(b, 1 - s, 1); b[i] = -1; if (v > bv) { bv = v; bm = i; } }); return bm;
    }
  };

  /* ---------- 🔴🟡 أربعة بصف (7 أعمدة × 6) ---------- */
  const C4 = {
    init: () => ({ b: Array.from({ length: 7 }, () => []) }),
    moves: st => [3, 2, 4, 1, 5, 0, 6].filter(c => st.b[c].length < 6),
    legal: (st, mv) => Number.isInteger(mv) && mv >= 0 && mv < 7 && st.b[mv].length < 6,
    apply: (st, mv, s) => { const b = st.b.map(c => c.slice()); b[mv].push(s); return { b, last: [mv, b[mv].length - 1] }; },
    at: (b, c, r) => (c >= 0 && c < 7 && r >= 0 && r < 6 && r < b[c].length) ? b[c][r] : -1,
    win(st) { const b = st.b; for (let c = 0; c < 7; c++) for (let r = 0; r < b[c].length; r++) { const v = b[c][r]; for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = [[c, r]]; for (let k = 1; k < 4 && C4.at(b, c + dc * k, r + dr * k) === v; k++) L.push([c + dc * k, r + dr * k]); if (L.length === 4) return { w: v, line: L }; } } return b.every(c => c.length === 6) ? { w: 'd' } : null; },
    score(b, s) { let sc = 0; for (let r = 0; r < b[3].length; r++) if (b[3][r] === s) sc += 3;
      for (let c = 0; c < 7; c++) for (let r = 0; r < 6; r++) for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const ec = c + dc * 3, er = r + dr * 3; if (ec < 0 || ec > 6 || er < 0 || er > 5) continue; let me = 0, op = 0; for (let k = 0; k < 4; k++) { const v = C4.at(b, c + dc * k, r + dr * k); if (v === s) me++; else if (v === 1 - s) op++; } if (me && op) continue; if (me === 3) sc += 5; else if (me === 2) sc += 2; if (op === 3) sc -= 4; else if (op === 2) sc -= 1; } return sc; },
    ai(st, s, lv) {
      const mv = C4.moves(st); if (Math.random() < [0.3, 0.06, 0][lv]) return mv[Math.floor(Math.random() * mv.length)];
      const t0 = Date.now(), LIM = [80, 400, 900][lv], DMAX = [2, 5, 9][lv]; let best = mv[0], stop = false;
      const neg = (b, t, d, a, be) => { if (Date.now() - t0 > LIM) { stop = true; return 0; } const w = C4.win({ b }); if (w) return w.w === 'd' ? 0 : -1000 - d; if (d === 0) return C4.score(b, t);
        let v = -1e9; for (const c of [3, 2, 4, 1, 5, 0, 6]) { if (b[c].length >= 6) continue; b[c].push(t); const x = -neg(b, 1 - t, d - 1, -be, -a); b[c].pop(); if (stop) return 0; if (x > v) v = x; if (v > a) a = v; if (a >= be) break; } return v; };
      for (let D = 1; D <= DMAX && !stop; D++) { const b = st.b.map(c => c.slice()); let bv = -1e9, bm = null; for (const c of mv) { b[c].push(s); const x = -neg(b, 1 - s, D - 1, -1e9, 1e9); b[c].pop(); if (stop) break; if (x > bv) { bv = x; bm = c; } } if (!stop && bm != null) best = bm; }
      return best;
    }
  };

  /* ---------- ⚫⚪ الدامة الكويتية (التركية) — 64 خانة · 0 فاضي · 1 أبيض · 2 شيخ أبيض · -1 أسود · -2 شيخ أسود ---------- */
  const ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function dmCaps(b, i, king, sg, path, cap, pd, out) {
    const r = i >> 3, c = i & 7, D = king ? ORTH : [[sg, 0], [0, 1], [0, -1]]; let any = false;
    for (const [dr, dc] of D) {
      if (pd && dr === -pd[0] && dc === -pd[1]) continue;   // ما يرجع على نفس الطريق (لفة 180)
      if (king) {
        let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === 0) { rr += dr; cc += dc; }
        if (!(rr >= 0 && rr < 8 && cc >= 0 && cc < 8)) continue; const e = rr * 8 + cc; if (b[e] * sg >= 0) continue;
        let lr = rr + dr, lc = cc + dc; const lands = []; while (lr >= 0 && lr < 8 && lc >= 0 && lc < 8 && b[lr * 8 + lc] === 0) { lands.push(lr * 8 + lc); lr += dr; lc += dc; } if (!lands.length) continue;
        const ev = b[e], me = b[i]; b[e] = 0; b[i] = 0; for (const L of lands) { b[L] = me; any = true; dmCaps(b, L, king, sg, path.concat(L), cap.concat(e), [dr, dc], out); b[L] = 0; } b[e] = ev; b[i] = me;
      } else {
        const r2 = r + 2 * dr, c2 = c + 2 * dc; if (r2 < 0 || r2 > 7 || c2 < 0 || c2 > 7) continue; const e = (r + dr) * 8 + c + dc, L = r2 * 8 + c2; if (b[e] * sg >= 0 || b[L] !== 0) continue;
        const ev = b[e], me = b[i]; b[e] = 0; b[i] = 0; b[L] = me; any = true; dmCaps(b, L, king, sg, path.concat(L), cap.concat(e), [dr, dc], out); b[L] = 0; b[e] = ev; b[i] = me;
      }
    }
    if (!any && cap.length) out.push({ p: path, cap });
  }
  const DM = {
    init() { const b = Array(64).fill(0); for (let c = 0; c < 8; c++) { b[8 + c] = b[16 + c] = 1; b[40 + c] = b[48 + c] = -1; } return { b, q: 0 }; },
    moves(st, s) { const b = st.b.slice(), sg = s === 0 ? 1 : -1, caps = [];
      for (let i = 0; i < 64; i++) if (b[i] * sg > 0) dmCaps(b, i, Math.abs(b[i]) === 2, sg, [i], [], null, caps);
      if (caps.length) { const mx = Math.max(...caps.map(m => m.cap.length)); return caps.filter(m => m.cap.length === mx); }
      const out = []; for (let i = 0; i < 64; i++) { if (b[i] * sg <= 0) continue; const r = i >> 3, c = i & 7, king = Math.abs(b[i]) === 2;
        for (const [dr, dc] of (king ? ORTH : [[sg, 0], [0, 1], [0, -1]])) { let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === 0) { out.push({ p: [i, rr * 8 + cc], cap: [] }); if (!king) break; rr += dr; cc += dc; } } }
      return out; },
    legal(st, mv, s) { return Array.isArray(mv) ? DM.moves(st, s).find(m => m.p.length === mv.length && m.p.every((x, k) => x === mv[k])) || null : null; },
    apply(st, mv, s) { const m = mv.p ? mv : DM.legal(st, mv, s); const b = st.b.slice(), pc = b[m.p[0]], to = m.p[m.p.length - 1]; b[m.p[0]] = 0; m.cap.forEach(e => b[e] = 0);
      let v = pc; if (Math.abs(pc) === 1 && (to >> 3) === (s === 0 ? 7 : 0)) v = pc * 2; b[to] = v; return { b, q: (m.cap.length || Math.abs(pc) === 1) ? 0 : st.q + 1, last: m.p.slice(), cap: m.cap.slice() }; },
    win(st, next) { const sg = next === 0 ? 1 : -1; let mine = 0, op = 0, kOnly = true; st.b.forEach(v => { if (v * sg > 0) mine++; else if (v) op++; if (Math.abs(v) === 1) kOnly = false; });
      if (!mine || !DM.moves(st, next).length) return { w: 1 - next };
      if (st.q >= 50 || (kOnly && mine === 1 && op === 1)) return { w: 'd' }; return null; },
    ev(b, s) { const sg = s === 0 ? 1 : -1; let v = 0; for (let i = 0; i < 64; i++) { const p = b[i]; if (!p) continue; const r = i >> 3, adv = p > 0 ? r : 7 - r; const x = Math.abs(p) === 2 ? 330 : 100 + adv * 7 + ((i & 7) > 1 && (i & 7) < 6 ? 3 : 0); v += p * sg > 0 ? x : -x; } return v; },
    ai(st, s, lv) {
      const mv = DM.moves(st, s); if (mv.length === 1) return mv[0]; if (Math.random() < [0.35, 0.05, 0][lv]) return mv[Math.floor(Math.random() * mv.length)];
      const t0 = Date.now(), LIM = [60, 500, 1100][lv], DMAX = [1, 4, 7][lv]; let best = mv[0], stop = false;
      const neg = (st2, t, d, a, be) => { if (Date.now() - t0 > LIM) { stop = true; return 0; } const M = DM.moves(st2, t); if (!M.length) return -9000 - d; if (d === 0 && !M[0].cap.length) return DM.ev(st2.b, t);
        if (d < -3) return DM.ev(st2.b, t); let v = -1e9; for (const m of M) { const x = -neg(DM.apply(st2, m, t), 1 - t, d - 1, -be, -a); if (stop) return 0; if (x > v) v = x; if (v > a) a = v; if (a >= be) break; } return v; };
      for (let D = 1; D <= DMAX && !stop; D++) { let bv = -1e9, bm = null; for (const m of mv) { const x = -neg(DM.apply(st, m, s), 1 - s, D - 1, -1e9, 1e9); if (stop) break; if (x > bv) { bv = x; bm = m; } } if (!stop && bm) best = bm; }
      return best;
    }
  };
  const ENG = { xo: XO, c4: C4, dama: DM };

  /* ---------- الحالة ---------- */
  const G = { v: 'home', g: 'xo', mode: 'ai', lv: 1, me: 0, turn: 0, st: null, over: null, n: 0, opp: '', path: [], rm: { me: false, op: false }, cnt: {}, on: 0, think: false, round: 0, sel: null, oSay: null, mSay: null };
  let nick = ''; try { const sv = JSON.parse(localStorage.getItem('gr-hq-walk') || 'null'); nick = (sv && sv.n) || localStorage.getItem('gr-nick') || ''; } catch (_) {} nick = String(nick).trim().slice(0, 16); if (BADN.test(nick)) nick = '';
  const SC = LS.get('gr-gm-score', {}); const scAdd = (g, k) => { const o = SC[g] || (SC[g] = { w: 0, l: 0, d: 0 }); o[k]++; LS.set('gr-gm-score', SC); };

  /* ---------- الواجهة ---------- */
  const css = `
.gmx{position:fixed;inset:0;z-index:40;display:none;background:radial-gradient(900px 600px at 50% 20%,#17306a 0%,#0a1440 45%,#040820 100%);direction:rtl;color:#fff;font:700 15px/1.45 Tj,system-ui,sans-serif;overflow:auto;-webkit-overflow-scrolling:touch}
.gmx.on{display:block}
.gmw{max-width:560px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 58px) 16px calc(env(safe-area-inset-bottom,0px) + 24px)}
.gmh{display:flex;align-items:center;gap:10px;margin-bottom:12px}.gmh b{flex:1;font-size:18px}.gmh small{display:block;color:#9fb3e8;font-size:12px;font-weight:600}
.gmh button,.gmbtn{font:800 13px Tj,system-ui;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:8px 13px;cursor:pointer}
.gmbtn.g{background:linear-gradient(180deg,#FFE08A,#F2B705);color:#1a1300;border:0}.gmbtn.k{background:linear-gradient(180deg,#45d98c,#22a95e);color:#04210f;border:0}
.gmbtn:disabled{opacity:.45}
.gmc{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:12px;margin-bottom:10px;display:flex;align-items:center;gap:12px;cursor:pointer}
.gmc .i{font-size:30px;width:58px;text-align:center;flex:none}.gmc .t{flex:1}.gmc .t b{display:block;font-size:16px}.gmc .t small{display:block;color:#b9c6ee;font-size:12px;font-weight:600}
.gmc .t em{font-style:normal;font-size:11.5px;color:#7fe0a8}.gmc.on{border-color:#F2B705;background:rgba(242,183,5,.1)}
.gmrow{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.gmrow .gmbtn{flex:1;min-width:30%}
.gmrow .gmbtn.sel{background:rgba(242,183,5,.2);border-color:#F2B705}
.gmnote{font-size:12px;color:#9fb3e8;text-align:center;margin:8px 0;font-weight:600}
.gmin{font:700 14px Tj;color:#fff;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:9px 11px;width:100%;box-sizing:border-box;direction:rtl}
.gmvs{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 10px}
.gmp{flex:1;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);border-radius:14px;padding:7px 10px;text-align:center;position:relative;min-width:0}
.gmp b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gmp small{font-size:11px;color:#9fb3e8}
.gmp.turn{border-color:#F2B705;box-shadow:0 0 18px rgba(242,183,5,.35)}
.gmp .say{position:absolute;top:-16px;left:50%;transform:translateX(-50%);font-size:26px;animation:gmpop 1.8s ease forwards;pointer-events:none}
@keyframes gmpop{0%{transform:translate(-50%,10px) scale(.4);opacity:0}15%{transform:translate(-50%,-6px) scale(1.15);opacity:1}80%{opacity:1}100%{transform:translate(-50%,-26px) scale(1);opacity:0}}
.gmst{text-align:center;font-size:15px;margin:6px 0 10px;min-height:22px}.gmst.win{color:#7fe0a8}.gmst.lose{color:#ff8c8c}
.gmbd{direction:ltr;margin:0 auto;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.xo{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(86vw,330px)}
.xo button{aspect-ratio:1;border-radius:16px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);font-size:44px;line-height:1;padding:0;cursor:pointer;color:#fff}
.xo button.w{background:rgba(61,214,140,.25);border-color:#3dd68c}
.c4{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;width:min(92vw,420px);background:linear-gradient(180deg,#1f4bd6,#1536a5);border-radius:16px;padding:8px;box-sizing:border-box;box-shadow:inset 0 -6px 0 rgba(0,0,0,.25)}
.c4 .col{display:flex;flex-direction:column-reverse;gap:5px;cursor:pointer;border-radius:10px;padding:2px 0}.c4 .col:active{background:rgba(255,255,255,.12)}
.c4 i{display:block;aspect-ratio:1;border-radius:50%;background:#071340;box-shadow:inset 0 3px 6px rgba(0,0,0,.5)}
.c4 i.p0{background:radial-gradient(circle at 35% 30%,#ff7a7a,#d21f2c 60%,#8a0f19)}.c4 i.p1{background:radial-gradient(circle at 35% 30%,#fff3a0,#f2c205 60%,#9a7400)}
.c4 i.w{outline:3px solid #fff;outline-offset:-3px}.c4 i.dp{animation:gmdrop .38s cubic-bezier(.4,1.6,.6,1)}
@keyframes gmdrop{from{transform:translateY(calc(var(--h) * -1))}to{transform:none}}
.dm{display:grid;grid-template-columns:repeat(8,1fr);width:min(94vw,440px);border:4px solid #6b4423;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.dm div{aspect-ratio:1;display:grid;place-items:center;position:relative;cursor:pointer}
.dm div.a{background:#e9c98f}.dm div.b{background:#c99a5b}
.dm div.lst{box-shadow:inset 0 0 0 3px rgba(61,214,140,.75)}.dm div.cp{box-shadow:inset 0 0 0 3px rgba(255,90,90,.7)}
.dm div.tg:after{content:"";width:30%;height:30%;border-radius:50%;background:rgba(20,120,60,.7);position:absolute}
.dm div.sl{box-shadow:inset 0 0 0 4px #F2B705}
.dm s{display:block;width:78%;height:78%;border-radius:50%;text-decoration:none;font-size:clamp(13px,3.6vw,20px);display:grid;place-items:center;transition:transform .15s}
.dm s.w{background:radial-gradient(circle at 35% 30%,#fff,#e4e0d6 55%,#a9a290);box-shadow:0 3px 0 #857f6e,0 4px 8px rgba(0,0,0,.35)}
.dm s.k{background:radial-gradient(circle at 35% 30%,#5a5a66,#22222a 55%,#09090c);box-shadow:0 3px 0 #000,0 4px 8px rgba(0,0,0,.45)}
.dm s.mv{animation:gmglow 1.4s ease-in-out infinite}
@keyframes gmglow{50%{transform:scale(1.07);filter:drop-shadow(0 0 6px #F2B705)}}
.gmemo{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px}.gmemo button{font-size:22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:4px 8px;cursor:pointer}
.gmspin{width:46px;height:46px;border-radius:50%;border:4px solid rgba(242,183,5,.25);border-top-color:#F2B705;margin:24px auto 10px;animation:gmsp 1s linear infinite}@keyframes gmsp{to{transform:rotate(360deg)}}
.gmrule{font-size:12.5px;color:#c9d4f5;background:rgba(255,255,255,.04);border-radius:12px;padding:8px 11px;margin-top:10px;font-weight:600}`;
  const st0 = document.createElement('style'); st0.textContent = css; document.head.appendChild(st0);
  const X = document.createElement('div'); X.className = 'gmx'; X.id = 'gmX'; X.innerHTML = '<div class="gmw" id="gmW"></div>'; document.body.appendChild(X);
  ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchstart', 'touchmove', 'keydown'].forEach(ev => X.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  const W = () => document.getElementById('gmW');
  const toast = t => { try { window.__hqToast ? window.__hqToast(t) : 0; } catch (_) {} };

  function home() {
    G.v = 'home'; const c = G.cnt || {};
    W().innerHTML = '<div class="gmh"><div style="flex:1"><b>🎮 صالة برج الألعاب</b><small>ألعاب قديمة وألعاب تفكير — العب مع 🤖 ذكاء اصطناعي أو مع 👤 شخص</small></div><button id="gmClose">✕</button></div>' +
      Object.entries(GM).map(([k, g]) => { const s = SC[k]; return '<div class="gmc' + (G.g === k ? ' on' : '') + '" data-g="' + k + '"><div class="i">' + g.ic + '</div><div class="t"><b>' + g.nm + '</b><small>' + g.d + '</small>' + (c[k] ? '<em>🟢 ' + c[k] + ' ينتظر خصم الحين</em> ' : '') + (s ? '<em style="color:#ffe08a">🏆 فزت ' + s.w + ' · خسرت ' + s.l + (s.d ? ' · تعادل ' + s.d : '') + '</em>' : '') + '</div></div>'; }).join('') +
      '<div class="gmnote">تلعب مع منو؟</div><div class="gmrow"><button class="gmbtn' + (G.mode === 'ai' ? ' sel' : '') + '" data-m="ai">🤖 ذكاء اصطناعي</button><button class="gmbtn' + (G.mode === 'p' ? ' sel' : '') + '" data-m="p">👤 شخص من المدينة</button></div>' +
      (G.mode === 'ai' ? '<div class="gmrow">' + LV.map((l, i) => '<button class="gmbtn' + (G.lv === i ? ' sel' : '') + '" data-l="' + i + '">' + l + '</button>').join('') + '</div>' + (G.g === 'uno' ? '<div class="gmrow">' + [2, 3, 4].map(n => '<button class="gmbtn' + ((G.unoN || 3) === n ? ' sel' : '') + '" data-un="' + n + '">👥 ' + n + ' لاعبين</button>').join('') + '</div>' : G.g === 'jk' ? '<div class="gmnote">🤝 إنت و🤖 شريكك ضد 🤖🤖</div>' : G.g === 'wolf' ? '<div class="gmnote">🤝 إنت و🤖 زميلك ضد 🤖🤖</div>' : '')
        : '<input class="gmin" id="gmNick" maxlength="16" placeholder="اسمك المستعار (يشوفه خصمك بس)" value="' + esc(nick) + '"><div class="gmnote">🔒 خصمك يشوف اسمك المستعار بس · ' + (G.on ? '🟢 ' + G.on + ' بالصالة الحين' : 'الصالة تفتح لك…') + '</div>') +
      (G.g === 'wolf' ? '<div class="gmrow"><button class="gmbtn' + (!G.wolfC ? ' sel' : '') + '" data-wc2="0">🎲 زهر بس</button><button class="gmbtn' + (G.wolfC ? ' sel' : '') + '" data-wc2="1">🃏 مع الكروت</button></div>' : '') +
      '<div class="gmrow"><button class="gmbtn g" id="gmGo" style="font-size:16px;padding:12px">▶️ يلا نلعب ' + GM[G.g].ic + '</button></div>';
    W().querySelectorAll('[data-g]').forEach(e => e.onclick = () => { G.g = e.dataset.g; home(); });
    W().querySelectorAll('[data-m]').forEach(e => e.onclick = () => { G.mode = e.dataset.m; home(); });
    W().querySelectorAll('[data-l]').forEach(e => e.onclick = () => { G.lv = +e.dataset.l; home(); });
    W().querySelectorAll('[data-un]').forEach(e => e.onclick = () => { G.unoN = +e.dataset.un; home(); });
    W().querySelectorAll('[data-wc2]').forEach(e => e.onclick = () => { G.wolfC = e.dataset.wc2 === '1'; home(); });
    document.getElementById('gmClose').onclick = close;
    document.getElementById('gmGo').onclick = () => {
      if (G.mode === 'ai') { G.me = 0; G.round = 0; start(); return; }
      const v = (document.getElementById('gmNick').value || '').trim().slice(0, 16); if (!v || BADN.test(v)) { toast('✏️ اكتب اسم مستعار بدون أرقام أو روابط'); return; }
      nick = v; try { localStorage.setItem('gr-nick', v); } catch (_) {} find();
    };
  }
  function find() {
    G.v = 'wait'; if (!ask('gmFind', { g: G.g, nick })) { toast('⚡ اللعب مع شخص من الموقع بس'); home(); return; }
    W().innerHTML = '<div class="gmh"><div style="flex:1"><b>' + GM[G.g].ic + ' ' + GM[G.g].nm + '</b><small>ندور لك خصم من المدينة…</small></div></div><div class="gmspin"></div><div class="gmnote" id="gmWt">⏳ ندوّر لك واحد ينتظر نفس اللعبة' + (G.cnt[G.g] ? ' · 🟢 ' + G.cnt[G.g] + ' ينتظرون' : '') + '</div>' +
      '<div class="gmrow"><button class="gmbtn" id="gmAi">🤖 العب ضد الذكاء لين ما يجي أحد</button><button class="gmbtn" id="gmCn">✖️ إلغاء</button></div><div class="gmrule">💡 اعزم ربعك: قول لهم يدخلون المدينة ← برج الألعاب ← ' + GM[G.g].nm + ' ← «👤 شخص».</div>';
    document.getElementById('gmCn').onclick = () => { ask('gmCancel'); home(); };
    document.getElementById('gmAi').onclick = () => { ask('gmCancel'); G.mode = 'ai'; G.me = 0; G.round = 0; start(); };
  }
  function start() { if (CG[G.g]) return cgStart(); const E = ENG[G.g]; G.st = E.init(); G.turn = 0; G.over = null; G.n = 0; G.path = []; G.sel = null; G.rm = { me: false, op: false }; G.v = 'play'; G.think = false; draw(); if (G.mode === 'ai' && G.turn !== G.me) aiGo(); }
  const sideName = s => s === G.me ? 'إنت' : (G.mode === 'ai' ? '🤖 ' + LV[G.lv].split(' ')[1] : G.opp || 'خصمك');
  function stLine() {
    if (G.over) { const w = G.over.w; if (w === 'd') return ['🤝 تعادل', '']; return w === G.me ? ['🏆 فزت! كفو عليك', 'win'] : [(G.mode === 'ai' ? '🤖 الذكاء فاز — جرّب مرة ثانية 💪' : '😅 ' + esc(G.opp) + ' فاز — ردها عليه'), 'lose']; }
    if (G.think) return ['🤔 الذكاء يفكر…', '']; if (G.turn === G.me) return ['👉 دورك ' + GM[G.g].s[G.me], '']; return [(G.mode === 'ai' ? '🤖' : '⏳') + ' دور ' + esc(sideName(G.turn)), ''];
  }
  function draw() {
    hk();
    if (CG[G.g]) return cgDraw();
    const g = GM[G.g], [sl, sc] = stLine();
    W().innerHTML = '<div class="gmh"><button id="gmBk">➜</button><div style="flex:1"><b>' + g.ic + ' ' + g.nm + '</b><small>' + (G.mode === 'ai' ? '🤖 ضد الذكاء · ' + LV[G.lv] : '👤 ضد ' + esc(G.opp)) + '</small></div><button id="gmClose">✕</button></div>' +
      '<div class="gmvs"><div class="gmp' + (!G.over && G.turn === G.me ? ' turn' : '') + '" id="gmP0"><b>' + g.s[G.me] + ' إنت</b><small>' + esc(nick || 'إنت') + '</small></div><div style="font-size:13px;color:#9fb3e8">ضد</div><div class="gmp' + (!G.over && G.turn !== G.me ? ' turn' : '') + '" id="gmP1"><b>' + g.s[1 - G.me] + ' ' + esc(sideName(1 - G.me)) + '</b><small>' + (G.mode === 'ai' ? 'ذكاء اصطناعي' : 'من المدينة') + '</small></div></div>' +
      '<div class="gmst ' + sc + '">' + sl + '</div><div id="gmB"></div>' +
      (G.over ? '<div class="gmrow"><button class="gmbtn g" id="gmRe">' + (G.mode === 'p' ? (G.rm.op ? '🔁 خصمك يبي مرة ثانية — يلا' : G.rm.me ? '⏳ ننتظر خصمك…' : '🔁 مرة ثانية') : '🔁 مرة ثانية') + '</button><button class="gmbtn" id="gmHm">🎮 لعبة ثانية</button></div>'
        : '<div class="gmrow"><button class="gmbtn" id="gmQt">🏳️ أستسلم</button></div>') +
      (G.mode === 'p' ? '<div class="gmemo">' + EMO.map(e => '<button data-e="' + e + '">' + e + '</button>').join('') + '</div>' : '') +
      (G.g === 'dama' ? '<div class="gmrule">📜 القوانين: الحجر يمشي خانة قدّام أو يمين أو يسار (مو ورا) · الأكل غصب، ولازم تاخذ الطريق اللي ياكل أكثر · اللي يوصل آخر صف يصير 👑 شيخ يطير بكل الاتجاهات · تفوز لما خصمك ما يقدر يتحرك.</div>' : '');
    board();
    document.getElementById('gmClose').onclick = close; document.getElementById('gmBk').onclick = () => { if (!G.over && G.mode === 'p') { if (!confirmQuit()) return; } leaveGame(); home(); };
    const re = document.getElementById('gmRe'); if (re) re.onclick = rematch; const hm = document.getElementById('gmHm'); if (hm) hm.onclick = () => { leaveGame(); home(); };
    const qt = document.getElementById('gmQt'); if (qt) qt.onclick = () => { if (G.mode === 'p') { ask('gmMv', { n: G.n + 1, mv: 'resign' }); } finish({ w: 1 - G.me }); };
    W().querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const e = b.dataset.e; ask('gmSay', { e }); bubble('gmP0', e); });
    if (G.oSay) { bubble('gmP1', G.oSay); G.oSay = null; }
  }
  let quitAsk = 0; const confirmQuit = () => { if (Date.now() - quitAsk < 4000) return true; quitAsk = Date.now(); toast('↩️ اضغط مرة ثانية علشان تطلع (تنحسب خسارة)'); return false; };
  function bubble(id, e) { const p = document.getElementById(id); if (!p || EMO.indexOf(e) < 0) return; const s = document.createElement('span'); s.className = 'say'; s.textContent = e; p.appendChild(s); setTimeout(() => s.remove(), 1900); }
  const myTurn = () => !G.over && !G.think && G.turn === G.me;
  function board() {
    const B = document.getElementById('gmB'), E = ENG[G.g], st = G.st; if (!B) return;
    if (G.g === 'xo') { const wl = G.over && G.over.line || []; B.innerHTML = '<div class="gmbd xo">' + st.b.map((v, i) => '<button data-i="' + i + '" class="' + (wl.includes(i) ? 'w' : '') + '">' + (v < 0 ? '' : GM.xo.s[v]) + '</button>').join('') + '</div>';
      B.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (myTurn() && E.legal(st, i)) mine(i); }); return; }
    if (G.g === 'c4') { const wl = (G.over && G.over.line || []).map(x => x.join(',')), L = st.last;
      B.innerHTML = '<div class="gmbd c4">' + st.b.map((col, c) => '<div class="col" data-c="' + c + '">' + Array.from({ length: 6 }, (_, r) => { const v = r < col.length ? col[r] : -1; return '<i class="' + (v >= 0 ? 'p' + v : '') + (wl.includes(c + ',' + r) ? ' w' : '') + (L && L[0] === c && L[1] === r ? ' dp' : '') + '" style="--h:' + ((6 - r) * 54) + 'px"></i>'; }).join('') + '</div>').join('') + '</div>';
      B.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = +b.dataset.c; if (myTurn() && E.legal(st, c)) mine(c); }); return; }
    // الدامة: أبيض (0) يطلع لفوق — كل لاعب يشوف حجاره تحت
    const flip = G.me === 1, M = myTurn() ? DM.moves(st, G.me) : [], pre = M.filter(m => G.path.every((x, k) => m.p[k] === x)), nx = G.path.length ? pre.map(m => m.p[G.path.length]) : [];
    const canSel = new Set(M.map(m => m.p[0])), last = st.last || [], capd = st.cap || []; let h = '';
    for (let vr = 0; vr < 8; vr++) for (let vc = 0; vc < 8; vc++) { const r = flip ? vr : 7 - vr, c = flip ? 7 - vc : vc, i = r * 8 + c, v = st.b[i];
      const cls = ((r + c) % 2 ? 'a' : 'b') + (G.path[0] === i ? ' sl' : '') + (nx.includes(i) ? ' tg' : '') + (last.includes(i) && !G.path.length ? ' lst' : '') + (capd.includes(i) && !G.path.length ? ' cp' : '');
      h += '<div class="' + cls + '" data-i="' + i + '">' + (v ? '<s class="' + (v > 0 ? 'w' : 'k') + (canSel.has(i) && !G.path.length ? ' mv' : '') + '">' + (Math.abs(v) === 2 ? '👑' : '') + '</s>' : '') + '</div>'; }
    B.innerHTML = '<div class="gmbd dm">' + h + '</div>' + (M.length && M[0].cap.length ? '<div class="gmnote">⚠️ الأكل غصب — ' + (M[0].cap.length > 1 ? 'لازم تاكل ' + M[0].cap.length + ' حجار' : 'لازم تاكل') + '</div>' : '');
    B.querySelectorAll('[data-i]').forEach(d => d.onclick = () => { if (!myTurn()) return; const i = +d.dataset.i;
      if (canSel.has(i) && (!G.path.length || G.path[0] !== i) && !nx.includes(i)) { G.path = [i]; board(); return; }
      if (G.path.length && nx.includes(i)) { G.path.push(i); const P = M.filter(m => G.path.every((x, k) => m.p[k] === x)); const done = P.find(m => m.p.length === G.path.length); if (done && P.every(m => m.p.length === G.path.length)) { G.path = []; mine(done.p); return; } board(); return; }
      G.path = []; board(); });
  }
  function mine(mv) { if (G.mode === 'p') ask('gmMv', { n: G.n + 1, mv }); play(mv, G.me); }
  function play(mv, s) { const E = ENG[G.g]; G.st = E.apply(G.st, mv, s); G.n++; G.turn = 1 - s; const w = G.g === 'dama' ? DM.win(G.st, G.turn) : E.win(G.st); if (w) { finish(w); return; } draw(); if (G.mode === 'ai' && G.turn !== G.me) aiGo(); }
  function aiGo() { G.think = true; draw(); setTimeout(() => { if (G.v !== 'play' || G.over) return; const s = 1 - G.me, mv = ENG[G.g].ai(G.st, s, G.lv); G.think = false; if (mv == null) return; play(mv, s); }, 420 + Math.random() * 380); }
  function finish(w) { G.over = w; G.think = false; scAdd(G.g, w.w === 'd' ? 'd' : w.w === G.me ? 'w' : 'l'); draw(); try { if (window.GRG && GRG.onEnd) GRG.onEnd({ g: G.g, mode: G.mode, me: G.me, w: w.w, opp: G.opp, lv: G.lv }); } catch (_) {} ask('ptsHit', { k: 'game', nick }); if (w.w === G.me) setTimeout(() => ask('ptsHit', { k: 'win', nick }), 600); }   // 🎯 v16.41 مهام ونقاط
  function rematch() { if (G.mode === 'ai') { G.me = 1 - G.me; start(); return; } G.rm.me = true; ask('gmRm'); if (G.rm.op) { G.me = 1 - G.me; start(); } else draw(); }
  function leaveGame() { if (G.mode === 'p') ask('gmQuit'); G.v = 'home'; }
  function close() { if (G.v === 'play' && !G.over && G.mode === 'p' && !confirmQuit()) return; if (G.mode === 'p' || G.v === 'wait') ask('gmQuit'); X.classList.remove('on'); G.v = 'home'; window.__hqPause = false; ask('gmCount', { off: 1 }); try { if (window.GRG && GRG.onClose) GRG.onClose(); } catch (_) {} }

  // من الموقع (gmE)
  function net(d) {
    const ev = d.ev;
    if (ev === 'count') { G.cnt = d.c || {}; G.on = +d.on || 0; if (G.v === 'home' && X.classList.contains('on')) home(); else if (G.v === 'wait') { const e = document.getElementById('gmWt'); if (e && G.cnt[G.g]) e.textContent = '⏳ ندوّر لك واحد ينتظر نفس اللعبة · 🟢 ' + G.cnt[G.g] + ' ينتظرون'; } return; }
    if (ev === 'login') { toast('🔐 سجّل دخول علشان تلعب مع ناس'); home(); return; }
    if (ev === 'requeue') { if (G.v === 'wait') find(); return; }
    if (ev === 'start') { if (G.v !== 'wait') { ask('gmQuit'); return; } G.mode = 'p'; G.g = GM[d.g] ? d.g : G.g; G.me = d.me === 1 ? 1 : 0; G.opp = String(d.opp || 'لاعب').replace(/[<>]/g, '').slice(0, 16); G.round = 0; start(); toast('🎮 لقينا لك خصم: ' + G.opp); return; }
    if (G.mode !== 'p' || G.v !== 'play') return;
    if (ev === 'mv') { if (CG[G.g]) { cgNet(d); return; } if (G.over || G.turn === G.me || +d.n !== G.n + 1) return; if (d.mv === 'resign') { finish({ w: G.me }); toast('🏳️ خصمك استسلم'); return; }
      const E = ENG[G.g]; const ok = G.g === 'dama' ? DM.legal(G.st, d.mv, G.turn) : E.legal(G.st, d.mv); if (!ok) return; play(G.g === 'dama' ? ok : d.mv, G.turn); return; }
    if (ev === 'say') { if (EMO.indexOf(d.e) >= 0) bubble('gmP1', d.e); return; }
    if (ev === 'rm') { G.rm.op = true; if (G.over && G.rm.me) { G.me = 1 - G.me; start(); } else if (G.over) draw(); return; }
    if (ev === 'left') { if (!G.over) { finish({ w: G.me }); toast('🚪 خصمك طلع — الفوز لك'); } else { G.rm.op = false; toast('🚪 خصمك طلع'); } G.mode = 'p'; return; }
  }
  function open(g) { if (g && GM[g]) G.g = g; X.classList.add('on'); window.__hqPause = true; ask('gmCount'); if (G.v === 'play' || G.v === 'wait') { G.v === 'play' ? draw() : find(); } else home(); }
  // 🤝 v16.41 عزيمة من المدينة: الغرفة جاهزة (rid) — ننتظر hi من صاحبك
  function join(g, rid, me, opp, nk) { if (nk && !BADN.test(nk)) nick = String(nk).slice(0, 16); G.g = GM[g] ? g : 'dama'; G.mode = 'p'; G.v = 'wait'; X.classList.add('on'); window.__hqPause = true;
    W().innerHTML = '<div class="gmh"><div style="flex:1"><b>' + GM[G.g].ic + ' ' + GM[G.g].nm + '</b><small>🤝 مع ' + esc(opp && opp.nick || 'صاحبك') + '</small></div></div><div class="gmspin"></div><div class="gmnote">⏳ نوصلك بـ ' + esc(opp && opp.nick || 'صاحبك') + '…</div><div class="gmrow"><button class="gmbtn" id="gmCn">✖️ إلغاء</button></div>';
    document.getElementById('gmCn').onclick = () => { ask('gmQuit'); home(); };
    ask('gmJoin', { rid, me, opp, g: G.g, nick }); }

  /* ================= 🃏 v16.84 ألعاب الورق (جاسم 19:03 «وضيف لعبة جيكارو ولعبة اونو» · 19:12 «وجيكارو ضيفها بعد») =================
     🎴 جكارو: 4 لاعبين فريقين (إنت وشريكك قبالك) · ورق 52 (5 ثم 4 ثم 4) · كل واحد 4 كرات
        A: طلّع كرة أو 1 أو 11 · K: طلّع كرة أو 13 · Q: 12 · J: تبديل كرتك بأي كرة · 10: عشر · 7: تقسمها على كرتين · 5: تحرك أي كرة 5 (حتى كرة الخصم) · 4: ورا 4 · الباقي قدّام بعدده
        تنزل على كرة ← ترجع بيتها · الكرة على خانة طلعتها محمية (محد يعديها ولا ياكلها) · البيت 4 خانات (بالضبط) · ما عندك حركة ← تحرق ورقة · خلصت كراتك ← تلعب بكرات شريكك
     🃏 الألوان (على طريقة أونو): 108 ورقة · 7 لكل واحد · طابق اللون أو الرقم/الرمز · ⊘ تخطي · ⇄ عكس · +2 · 🌈 ملوّن · 🌈+4 · قول «أونو» قبل ما تنزل ورقتك قبل الأخيرة وإلا تسحب 2
     🤖 الذكاء حتمي (نفس البذرة = نفس الحركات) ← أونلاين: كل جهاز يحسب حركات الذكاء بروحه ويوصل بس حركات الناس (أرقام بس) */
  const CG = { jk: 1, uno: 1 };
  GM.jk = { ic: '🎴', nm: 'جكارو', d: '4 لاعبين فريقين · ورق وكرات · وصّل كراتك الأربع البيت قبلهم', s: ['🟡', '🔴'] };
  GM.uno = { ic: '🃏', nm: 'الألوان', d: 'على طريقة أونو · طابق اللون أو الرقم · أول واحد يخلّص ورقه يفوز', s: ['🃏', '🃏'] };
  const rng = st => { let t = (st.rs = (st.rs + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shuf = (st, a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng(st) * (i + 1)); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  const cl = o => JSON.parse(JSON.stringify(o));

  /* ---------- 🃏 الألوان ---------- */
  const UC = []; for (let c = 0; c < 4; c++) { UC.push({ c, v: 0 }); for (let v = 1; v <= 12; v++) { UC.push({ c, v }); UC.push({ c, v }); } } for (let i = 0; i < 4; i++) { UC.push({ c: 4, v: 13 }); UC.push({ c: 4, v: 14 }); }
  const UCOL = ['#e53935', '#f9b800', '#2e9e48', '#1e7be0'], UCN = ['أحمر', 'أصفر', 'أخضر', 'أزرق'], USYM = v => v <= 9 ? String(v) : v === 10 ? '⊘' : v === 11 ? '⇄' : v === 12 ? '+2' : v === 13 ? '🌈' : '+4';
  const UN = {
    init(n, seed) { const st = { g: 'uno', rs: seed >>> 0, n, hands: [], dp: [], dsc: [], col: 0, dir: 1, cur: 0, k: 0, drawn: null, win: null, msg: '', lastBy: -1 };
      st.dp = shuf(st, UC.map((_, i) => i)); for (let p = 0; p < n; p++) st.hands.push(st.dp.splice(0, 7));
      let i = st.dp.findIndex(id => UC[id].v <= 9); if (i < 0) i = 0; const top = st.dp.splice(i, 1)[0]; st.dsc.push(top); st.col = UC[top].c; st.cur = Math.floor(rng(st) * n); return st; },
    top: st => st.dsc[st.dsc.length - 1],
    ok(st, id) { const c = UC[id], t = UC[UN.top(st)]; return c.v >= 13 || c.c === st.col || c.v === t.v; },
    nx(st, k) { return ((st.cur + st.dir * (k || 1)) % st.n + st.n * 4) % st.n; },
    give(st, s, k) { for (let i = 0; i < k; i++) { if (!st.dp.length) { const t = st.dsc.pop(); st.dp = shuf(st, st.dsc); st.dsc = [t]; } if (!st.dp.length) break; st.hands[s].push(st.dp.pop()); } },
    acts(st, s) { if (st.win != null || st.cur !== s) return []; const h = st.hands[s], A = [];
      const add = id => { if (UC[id].v >= 13) { for (let c = 0; c < 4; c++) A.push([1, id, c, 1]); } else A.push([1, id, UC[id].c, 1]); };
      if (st.drawn != null) { if (UN.ok(st, st.drawn)) add(st.drawn); A.push([3]); return A; }
      h.forEach(id => { if (UN.ok(st, id)) add(id); }); A.push([2]); return A; },
    legal(st, a, s) { if (!Array.isArray(a)) return false; if (a[0] === 1) { const h = st.hands[s]; if (!h.includes(a[1]) || !UN.ok(st, a[1])) return false; if (st.drawn != null && a[1] !== st.drawn) return false; return a[2] >= 0 && a[2] < 4 && (UC[a[1]].v >= 13 || a[2] === UC[a[1]].c); }
      if (a[0] === 2) return st.drawn == null; if (a[0] === 3) return st.drawn != null; return false; },
    apply(st0, a, s) { const st = cl(st0); st.k++; st.lastBy = s; const h = st.hands[s];
      if (a[0] === 2) { UN.give(st, s, 1); const id = h[h.length - 1]; st.msg = 'سحب ورقة'; if (id != null && UN.ok(st, id)) { st.drawn = id; return st; } st.drawn = null; st.cur = UN.nx(st, 1); return st; }
      if (a[0] === 3) { st.drawn = null; st.msg = 'عدّى'; st.cur = UN.nx(st, 1); return st; }
      const id = a[1], c = UC[id]; h.splice(h.indexOf(id), 1); st.dsc.push(id); st.drawn = null; st.col = c.v >= 13 ? a[2] : c.c; st.msg = '';
      if (!h.length) { st.win = s; return st; }
      if (h.length === 1 && !a[3]) { UN.give(st, s, 2); st.msg = 'نسى يقول أونو — سحب 2'; }
      let sk = 1; if (c.v === 10) sk = 2; else if (c.v === 11) { st.dir *= -1; if (st.n === 2) sk = 2; } else if (c.v === 12) { UN.give(st, UN.nx(st, 1), 2); sk = 2; } else if (c.v === 14) { UN.give(st, UN.nx(st, 1), 4); sk = 2; }
      st.cur = UN.nx(st, sk); return st; },
    ai(st, s, lv) { const A = UN.acts(st, s), h = st.hands[s], nxt = st.hands[UN.nx(st, 1)].length, cnt = [0, 0, 0, 0]; h.forEach(id => { if (UC[id].c < 4) cnt[UC[id].c]++; }); const best = cnt.indexOf(Math.max(...cnt));
      const say = lv === 0 ? rng(st) < 0.6 : 1; let bv = -1e9, bm = null;
      A.forEach(a => { let v; if (a[0] === 2) v = -20; else if (a[0] === 3) v = -25; else { const c = UC[a[1]]; v = c.v <= 9 ? 10 + c.v : c.v <= 12 ? (nxt <= 2 ? 40 : 14) : (nxt <= 2 ? 45 : h.length <= 2 ? 30 : -5); if (c.v >= 13) v += a[2] === best ? 6 : 0; else v += cnt[c.c] * 2; v += (lv === 2 ? 0 : (rng(st) - 0.5) * (lv ? 8 : 40)); }
        if (v > bv) { bv = v; bm = a; } });
      if (bm && bm[0] === 1) bm = [1, bm[1], bm[2], say ? 1 : 0]; return bm; }
  };

  /* ---------- 🎴 جكارو ---------- */
  const JT = 72, JR = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], JS = ['♠', '♥', '♦', '♣'], JCOL = ['#F2B705', '#e53935', '#2e9e48', '#1e7be0'], JNM = ['أصفر', 'أحمر', 'أخضر', 'أزرق'];
  const jRank = id => id % 13 + 1, jAbs = (m, p) => (Math.floor(m / 4) * 18 + p) % JT;
  const JK = {
    init(seed, hum) { const st = { g: 'jk', rs: seed >>> 0, mb: Array(16).fill(-1), hands: [[], [], [], []], deck: [], rd: 0, cur: 0, start: 0, k: 0, win: null, msg: '', last: null, hum: hum || [0] }; JK.deal(st); return st; },
    deal(st) { if (st.rd % 3 === 0) st.deck = shuf(st, Array.from({ length: 52 }, (_, i) => i)); const n = st.rd % 3 === 0 ? 5 : 4; for (let p = 0; p < 4; p++) st.hands[p] = st.deck.splice(0, n).sort((a, b) => jRank(a) - jRank(b)); st.cur = st.start = st.rd % 4; st.rd++; },
    occ(st, abs) { for (let m = 0; m < 16; m++) { const p = st.mb[m]; if (p >= 0 && p < JT && jAbs(m, p) === abs) return m; } return -1; },
    prot(st, m) { return st.mb[m] === 0; },
    done: (st, o) => [0, 1, 2, 3].every(i => st.mb[o * 4 + i] >= JT),
    ctl(st, s) { return JK.done(st, s) ? (s + 2) % 4 : s; },
    // حركة كرة m خطوات k لقدّام (أو ورا لو back) ← الحالة الجديدة أو null
    step(st, m, k, back) { const p = st.mb[m], o = Math.floor(m / 4); if (p < 0) return null;
      if (back) { if (p >= JT) return null; for (let i = 1; i <= k; i++) { const q = ((p - i) % JT + JT) % JT, oc = JK.occ(st, jAbs(m, q)); if (oc >= 0 && oc !== m && JK.prot(st, oc) && i < k) return null; }
        const np = ((p - k) % JT + JT) % JT, oc = JK.occ(st, jAbs(m, np)); if (oc >= 0 && oc !== m) { if (JK.prot(st, oc) || Math.floor(oc / 4) === o) return null; } const s2 = cl(st); if (oc >= 0 && oc !== m) s2.mb[oc] = -1; s2.mb[m] = np; s2.cap = oc >= 0 && oc !== m ? oc : -1; return s2; }
      const np = p + k; if (np > JT + 3) return null;
      for (let i = 1; i <= k; i++) { const q = p + i; if (q < JT) { const oc = JK.occ(st, jAbs(m, q)); if (oc >= 0 && oc !== m && JK.prot(st, oc)) return null; } else { for (let j = 0; j < 4; j++) if (o * 4 + j !== m && st.mb[o * 4 + j] === q) return null; } }
      let cap = -1; if (np < JT) { const oc = JK.occ(st, jAbs(m, np)); if (oc >= 0 && oc !== m) { if (Math.floor(oc / 4) === o) return null; cap = oc; } }
      const s2 = cl(st); if (cap >= 0) s2.mb[cap] = -1; s2.mb[m] = np; s2.cap = cap; return s2; },
    out(st, o) { const m = [0, 1, 2, 3].map(i => o * 4 + i).find(x => st.mb[x] === -1); if (m == null) return null; const oc = JK.occ(st, o * 18); if (oc >= 0 && Math.floor(oc / 4) === o) return null; const s2 = cl(st); if (oc >= 0) s2.mb[oc] = -1; s2.mb[m] = 0; s2.cap = oc; s2.outM = m; return s2; },
    swap(st, a, b) { const pa = st.mb[a], pb = st.mb[b]; if (pa < 0 || pa >= JT || pb < 0 || pb >= JT || a === b || JK.prot(st, b)) return null; const A = jAbs(a, pa), B = jAbs(b, pb), s2 = cl(st); s2.mb[a] = ((B - Math.floor(a / 4) * 18) % JT + JT) % JT; s2.mb[b] = ((A - Math.floor(b / 4) * 18) % JT + JT) % JT; s2.cap = -1; return s2; },
    // كل الحركات: [ورقة, نوع, كرة1, خطوات1, كرة2, خطوات2] · النوع: 0 طلعة · 1 قدّام · 2 ورا · 3 تبديل · 4 سبعة مقسومة · 5 حرق
    acts(st, s) { if (st.win != null || st.cur !== s) return []; const o = JK.ctl(st, s), mine = [0, 1, 2, 3].map(i => o * 4 + i), A = [], seen = new Set();
      st.hands[s].forEach(id => { const r = jRank(id), push = a => { const key = r + ':' + a.slice(1).join(','); if (!seen.has(key)) { seen.add(key); A.push(a); } };
        if ((r === 1 || r === 13) && JK.out(st, o)) push([id, 0, -1, 0, -1, 0]);
        const fw = r === 1 ? [1, 11] : r === 13 ? [13] : r === 12 ? [12] : r === 10 ? [10] : [2, 3, 6, 8, 9].includes(r) ? [r] : [];
        fw.forEach(k => mine.forEach(m => { if (JK.step(st, m, k)) push([id, 1, m, k, -1, 0]); }));
        if (r === 4) mine.forEach(m => { if (st.mb[m] >= 0 && st.mb[m] < JT && JK.step(st, m, 4, true)) push([id, 2, m, 4, -1, 0]); });
        if (r === 5) for (let m = 0; m < 16; m++) { const p = st.mb[m]; if (p < 0 || (p >= JT && Math.floor(m / 4) !== o)) continue; if (JK.step(st, m, 5)) push([id, 1, m, 5, -1, 0]); }
        if (r === 11) mine.forEach(a => { if (st.mb[a] < 0 || st.mb[a] >= JT) return; for (let b = 0; b < 16; b++) if (Math.floor(b / 4) !== o && JK.swap(st, a, b)) push([id, 3, a, 0, b, 0]); });
        if (r === 7) mine.forEach(a => { if (JK.step(st, a, 7)) push([id, 4, a, 7, -1, 0]); for (let x = 1; x <= 6; x++) { const s1 = JK.step(st, a, x); if (!s1) continue; mine.forEach(b => { if (b !== a && JK.step(s1, b, 7 - x)) push([id, 4, a, x, b, 7 - x]); }); } }); });
      if (!A.length) st.hands[s].forEach(id => A.push([id, 5, -1, 0, -1, 0])); return A; },
    legal(st, a, s) { if (!Array.isArray(a) || a.length !== 6) return false; const k = a.join(','); return JK.acts(st, s).some(x => x.join(',') === k); },
    apply(st0, a, s) { let st = st0; const [id, t, m1, a1, m2, a2] = a, o = JK.ctl(st0, s); let cap = [];
      if (t === 0) { st = JK.out(st, o); cap.push(st.cap); } else if (t === 1) { st = JK.step(st, m1, a1); cap.push(st.cap); } else if (t === 2) { st = JK.step(st, m1, 4, true); cap.push(st.cap); } else if (t === 3) st = JK.swap(st, m1, m2);
      else if (t === 4) { st = JK.step(st, m1, a1); cap.push(st.cap); if (m2 >= 0) { st = JK.step(st, m2, a2); cap.push(st.cap); } } else st = cl(st);
      const h = st.hands[s]; h.splice(h.indexOf(id), 1); st.k++; st.last = { s, id, t, m1, m2, cap: cap.filter(x => x != null && x >= 0) }; delete st.cap; delete st.outM;
      st.msg = t === 5 ? 'حرق ' + JR[jRank(id) - 1] : t === 0 ? 'طلّع كرة' : t === 3 ? 'بدّل' : t === 2 ? 'رجع 4 لورا' : '';
      for (const tm of [0, 1]) if (JK.done(st, tm) && JK.done(st, tm + 2)) { st.win = tm; return st; }
      let nx = s; for (let i = 1; i <= 4; i++) { const q = (s + i) % 4; if (st.hands[q].length) { nx = q; break; } } if (!st.hands.some(x => x.length)) JK.deal(st); else st.cur = nx; return st; },
    val(st, tm) { let v = 0; for (let m = 0; m < 16; m++) { const p = st.mb[m], me = Math.floor(m / 4) % 2 === tm; let x = p < 0 ? 0 : p >= JT ? 120 + (p - JT) * 3 : 18 + p; if (me && p >= 0 && p < JT) { const ab = jAbs(m, p); for (let q = 0; q < 16; q++) { const pq = st.mb[q]; if (Math.floor(q / 4) % 2 === tm || pq < 0 || pq >= JT) continue; const d = ((ab - jAbs(q, pq)) % JT + JT) % JT; if (d >= 1 && d <= 13 && p > 0) { x -= 9; break; } } } v += me ? x : -x; } return v; },
    ai(st, s, lv) { const A = JK.acts(st, s), tm = s % 2; if (A.length === 1) return A[0]; if (A[0][1] === 5) { const kv = id => ({ 1: 20, 13: 19, 11: 18, 7: 17, 5: 16, 4: 15 })[jRank(id)] || jRank(id); return A.reduce((b, a) => kv(a[0]) < kv(b[0]) ? a : b, A[0]); }
      let bv = -1e9, bm = A[0]; A.forEach(a => { const s2 = JK.apply(st, a, s); let v = s2.win === tm ? 1e6 : JK.val(s2, tm); const r = jRank(a[0]); if ([1, 13, 11, 7].includes(r) && a[1] === 1) v -= 6; v += (lv === 2 ? 0 : (rng(st) - 0.5) * (lv ? 14 : 70)); if (v > bv) { bv = v; bm = a; } }); return bm; }
  };

  /* ---------- الحالة والواجهة ---------- */
  const CGS = { sent: [], sel: null, m1: null, a1: null, wild: null, unoSay: false, timer: 0, q: [], seedT: 0, acked: false, pend: null };
  const TEAMG = g => g === 'jk' || g === 'wolf'; const isAI = s => TEAMG(G.g) ? (G.mode === 'ai' ? s !== 0 : s > 1) : (G.mode === 'ai' ? s !== 0 : false);
  const mySeat = () => G.mode === 'ai' ? 0 : G.me;
  const seed32 = () => (Math.floor(Math.random() * 65536) << 16 | Math.floor(Math.random() * 65536)) >>> 0;
  function cgInit(seed, fl) { G.st = G.g === 'jk' ? JK.init(seed) : G.g === 'wolf' ? WF.init(seed, fl) : UN.init(G.mode === 'ai' ? (G.unoN || 3) : 2, seed); G.n = 0; CGS.sel = CGS.m1 = CGS.a1 = CGS.wild = null; CGS.unoSay = false; CGS.pend = null; cgFlush(); draw(); cgNext(); }
  function cgStart() { G.over = null; G.v = 'play'; G.think = false; G.rm = { me: false, op: false }; G.st = null; CGS.q = []; CGS.acked = false; clearInterval(CGS.seedT);
    clearInterval(CGS.rsT); CGS.sent = []; CGS.lastRx = Date.now(); if (G.mode === 'p') CGS.rsT = setInterval(() => { if (G.v !== 'play' || G.over || G.mode !== 'p') { clearInterval(CGS.rsT); return; } const st = G.st; if (st && CGS.sent.length && Date.now() - CGS.lastRx > 3000) { CGS.sent.forEach(m => ask('gmMv', m)); CGS.lastRx = Date.now(); } }, 1000);   // 🔁 لو ضاعت حركتي بالطريق نرسلها مرة ثانية (المكرر ينتجاهل)
    if (G.mode === 'ai') { cgInit(seed32(), G.wolfC ? 1 : 0); return; }
    if (G.me === 0) { const sd = seed32(); CGS.seed = sd; const fl = G.wolfC ? 1 : 0, send = () => ask('gmMv', { n: 0, mv: [9, sd >>> 16, sd & 65535, fl] }); send(); CGS.seedT = setInterval(() => { if (CGS.acked || G.v !== 'play' || G.over) { clearInterval(CGS.seedT); return; } send(); }, 1500); cgInit(sd, fl); }
    else draw(); }
  function cgSeed(mv) { if (G.st) return; ask('gmMv', { n: 0, mv: [8] }); cgInit(((mv[1] << 16) | mv[2]) >>> 0, mv[3] ? 1 : 0); }
  const E2 = () => G.g === 'jk' ? JK : G.g === 'wolf' ? WF : UN;
  function cgAct(a, s) { const E = E2(); G.st = E.apply(G.st, a, s); G.n = G.st.k; CGS.sel = CGS.m1 = CGS.a1 = CGS.wild = null; if (s === mySeat()) CGS.unoSay = false;
    if (G.st.win != null) { const w = TEAMG(G.g) ? G.st.win === mySeat() % 2 : G.st.win === mySeat(); finish({ w: w ? G.me : 1 - G.me }); return; } draw(); cgFlush(); cgNext(); }
  function mineCG(a) { if (G.mode === 'p') { const m = { n: G.st.k + 1, mv: a }; CGS.sent.push(m); if (CGS.sent.length > 30) CGS.sent.shift(); CGS.lastRx = Date.now(); ask('gmMv', m); } cgAct(a, mySeat()); }
  function cgNext() { clearTimeout(CGS.timer); if (!G.st || G.over || G.v !== 'play') return; const s = G.st.cur; if (!isAI(s)) return; G.think = true; draw();
    CGS.timer = setTimeout(() => { if (!G.st || G.over || G.v !== 'play' || G.st.cur !== s) return; const k = G.st.k, mv = E2().ai(G.st, s, G.mode === 'ai' ? G.lv : 1); G.think = false; if (G.st.k !== k || !mv) return; cgAct(mv, s); }, G.g === 'uno' ? 750 : 850); }
  function cgFlush() { if (!G.st) return; let again = true, got = 0; while (again && G.st && G.st.win == null) { again = false; const i = CGS.q.findIndex(x => +x.n === G.st.k + 1); if (i < 0) break; const x = CGS.q.splice(i, 1)[0], s = G.st.cur; if (s === mySeat() || isAI(s)) { CGS.q.push(x); break; } if (!E2().legal(G.st, x.mv, s)) continue; G.st = E2().apply(G.st, x.mv, s); G.n = G.st.k; again = true; got = 1; if (G.st.win != null) { const w = TEAMG(G.g) ? G.st.win === mySeat() % 2 : G.st.win === mySeat(); finish({ w: w ? G.me : 1 - G.me }); return; } }
    if (got && G.mode === 'p') ask('gmMv', { n: 0, mv: [7, G.st.k] });   // ✅ وصلتني حركاتك لين k
    if (G.st && G.v === 'play') { draw(); cgNext(); } }
  function cgNet(d) { const mv = d.mv; if (mv === 'resign') { if (!G.over) { finish({ w: G.me }); toast('🏳️ خصمك استسلم'); } return; } if (!Array.isArray(mv)) return;
    if (+d.n === 0) { if (mv[0] === 9 && (mv.length === 3 || mv.length === 4)) { if (G.me === 1) { if (!G.st) cgSeed(mv); else ask('gmMv', { n: 0, mv: [8] }); } } else if (mv[0] === 8 && mv.length === 1) CGS.acked = true; else if (mv[0] === 7 && mv.length === 2) { CGS.sent = CGS.sent.filter(m => m.n > mv[1]); CGS.lastRx = Date.now(); } return; }   // n=0 رسايل تحكم (البذرة والتأكيد) — الحركات دايم n≥1
    CGS.lastRx = Date.now(); CGS.sent = CGS.sent.filter(m => m.n > +d.n); if (G.st && +d.n <= G.st.k) return; if (!CGS.q.some(x => x.n === +d.n)) CGS.q.push({ n: +d.n, mv }); if (CGS.q.length > 60) CGS.q.shift(); cgFlush(); }

  // 🎨 رسم
  const cardU = (id, cls, extra) => { const c = UC[id], col = c.c < 4 ? UCOL[c.c] : '#111'; return '<button class="ucard ' + (cls || '') + '" ' + (extra || '') + ' style="--uc:' + col + '"><i>' + USYM(c.v) + '</i>' + (c.v >= 13 ? '<u></u>' : '') + '</button>'; };
  const cardJ = (id, cls, extra) => { const r = jRank(id), s = Math.floor(id / 13), red = s === 1 || s === 2; return '<button class="jcard ' + (cls || '') + (red ? ' red' : '') + '" ' + (extra || '') + '><b>' + JR[r - 1] + '</b><i>' + JS[s] + '</i></button>'; };
  function cgHead(sub) { const g = GM[G.g]; return '<div class="gmh"><button id="gmBk">➜</button><div style="flex:1"><b>' + g.ic + ' ' + g.nm + '</b><small>' + sub + '</small></div><button id="gmClose">✕</button></div>'; }
  function cgWire() { document.getElementById('gmClose').onclick = close; document.getElementById('gmBk').onclick = () => { if (!G.over && G.mode === 'p') { if (!confirmQuit()) return; } clearTimeout(CGS.timer); leaveGame(); home(); };
    const re = document.getElementById('gmRe'); if (re) re.onclick = rematch; const hm = document.getElementById('gmHm'); if (hm) hm.onclick = () => { clearTimeout(CGS.timer); leaveGame(); home(); };
    const qt = document.getElementById('gmQt'); if (qt) qt.onclick = () => { if (G.mode === 'p') ask('gmMv', { n: 0, mv: 'resign' }); clearTimeout(CGS.timer); finish({ w: 1 - G.me }); };
    W().querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const e = b.dataset.e; ask('gmSay', { e }); bubble('gmP0', e); });
    W().querySelectorAll('[data-mb]').forEach(b => b.onclick = () => mbSet(b.dataset.mb, G.g === 'jk')); }
  const seatNm = s => s === mySeat() ? 'إنت' : G.mode === 'p' && !isAI(s) ? (G.opp || 'خصمك') : (TEAMG(G.g) && (s + 2) % 4 === mySeat() ? (G.g === 'wolf' ? '🤖 زميلك' : '🤖 شريكك') : '🤖 ' + (TEAMG(G.g) ? (G.g === 'wolf' ? WNM : JNM)[s] : ['', 'سالم', 'نورة', 'فهد'][((s - mySeat()) % 4 + 4) % 4] || 'ذكاء'));
  function cgFoot(extra) { return (G.over ? '<div class="gmrow"><button class="gmbtn g" id="gmRe">' + (G.mode === 'p' ? (G.rm.op ? '🔁 خصمك يبي مرة ثانية — يلا' : G.rm.me ? '⏳ ننتظر خصمك…' : '🔁 مرة ثانية') : '🔁 مرة ثانية') + '</button><button class="gmbtn" id="gmHm">🎮 لعبة ثانية</button></div>' : '<div class="gmrow">' + (extra || '') + '<button class="gmbtn" id="gmQt">🏳️ أستسلم</button></div>')
    + (G.mode === 'p' ? '<div class="gmemo">' + EMO.map(e => '<button data-e="' + e + '">' + e + '</button>').join('') + '</div>' : ''); }
  function cgDraw() { hk(); if (G.g === 'uno') return unoDraw(); if (G.g === 'wolf') return wolfDraw(); return jkDraw(); }

  function unoDraw() { const st = G.st, me = mySeat();
    if (!st) { W().innerHTML = cgHead('👤 ضد ' + esc(G.opp)) + '<div class="gmspin"></div><div class="gmnote">⏳ نوزّع الورق…</div>' + cgFoot(); cgWire(); return; }
    const opp = []; for (let i = 1; i < st.n; i++) opp.push((me + i) % st.n);
    const turn = st.cur === me && !G.over, A = turn ? UN.acts(st, me) : [], playable = new Set(A.filter(a => a[0] === 1).map(a => a[1])), top = UN.top(st);
    let sl = G.over ? (G.over.w === G.me ? ['🏆 فزت! خلّصت ورقك', 'win'] : ['😅 ' + esc(seatNm(st.win)) + ' خلّص ورقه قبلك', 'lose']) : turn ? [st.drawn != null ? '👉 سحبت ورقة تنلعب — العبها أو عدّي' : '👉 دورك — طابق ' + UCN[st.col] + ' أو ' + USYM(UC[top].v), ''] : ['⏳ دور ' + esc(seatNm(st.cur)) + (G.think ? ' 🤔' : ''), ''];
    let h = cgHead(G.mode === 'ai' ? '🤖 ضد ' + (st.n - 1) + ' ذكاء · ' + LV[G.lv] : '👤 ضد ' + esc(G.opp)) + '<div class="gmvs" id="gmP1">' + opp.map(s => '<div class="gmp' + (st.cur === s && !G.over ? ' turn' : '') + '"><b>' + esc(seatNm(s)) + '</b><small>🂠 ' + st.hands[s].length + (st.hands[s].length === 1 ? ' · أونو!' : '') + '</small></div>').join('') + '</div>';
    h += '<div class="unot"><div class="unodir">' + (st.dir > 0 ? '⟳' : '⟲') + '</div><button class="ucard back" id="unoDraw"' + (turn && st.drawn == null ? '' : ' disabled') + '><i>🂠</i><small>اسحب</small></button>' + cardU(top, 'top') + '<div class="unocol" style="background:' + UCOL[st.col] + '">' + UCN[st.col] + '</div></div>';
    h += '<div class="gmst ' + sl[1] + '">' + sl[0] + (st.msg && st.lastBy >= 0 ? '<small style="display:block;color:#9fb3e8;font-size:12px">' + esc(seatNm(st.lastBy)) + ': ' + esc(st.msg) + '</small>' : '') + '</div>';
    if (CGS.wild != null) h += '<div class="gmnote">🌈 اختار اللون:</div><div class="gmrow">' + [0, 1, 2, 3].map(c => '<button class="gmbtn" data-wc="' + c + '" style="background:' + UCOL[c] + ';color:#fff;border:0">' + UCN[c] + '</button>').join('') + '</div>';
    h += '<div class="unoh" id="gmP0">' + st.hands[me].map(id => cardU(id, (playable.has(id) ? 'ok' : turn ? 'no' : '') + (st.drawn === id ? ' drawn' : ''), 'data-c="' + id + '"')).join('') + '</div>';
    const ex = (turn && st.hands[me].length === 2 ? '<button class="gmbtn' + (CGS.unoSay ? ' g' : '') + '" id="unoSay">📣 أونو!' + (CGS.unoSay ? ' ✓' : '') + '</button>' : '') + (turn && st.drawn != null ? '<button class="gmbtn" id="unoPass">⏭️ عدّي</button>' : '');
    h += cgFoot(ex) + '<div class="gmrule">📜 طابق اللون أو الرقم/الرمز · ⊘ يتخطى اللي بعدك · ⇄ يعكس الدور · +2 يسحّبه 2 · 🌈 تختار اللون · 🌈+4 تختار اللون ويسحّبه 4 · لما يبقى معاك ورقتين اضغط «📣 أونو!» قبل ما تلعب وإلا تسحب 2.</div>';
    W().innerHTML = h; cgWire();
    const dr = document.getElementById('unoDraw'); if (dr) dr.onclick = () => { if (turn && st.drawn == null) mineCG([2]); };
    const ps = document.getElementById('unoPass'); if (ps) ps.onclick = () => mineCG([3]);
    const us = document.getElementById('unoSay'); if (us) us.onclick = () => { CGS.unoSay = !CGS.unoSay; draw(); };
    W().querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const id = +b.dataset.c; if (!playable.has(id)) { if (turn) toast('❌ ما تنلعب — طابق ' + UCN[st.col] + ' أو ' + USYM(UC[top].v)); return; } if (UC[id].v >= 13) { CGS.wild = id; draw(); return; } mineCG([1, id, UC[id].c, CGS.unoSay ? 1 : 0]); });
    W().querySelectorAll('[data-wc]').forEach(b => b.onclick = () => { const id = CGS.wild; CGS.wild = null; mineCG([1, id, +b.dataset.wc, CGS.unoSay ? 1 : 0]); }); }

  // 🎴 لوحة جكارو (SVG) — كرسيك تحت، شريكك فوق
  //🎴 v16.87 (جاسم 20:27 «رتبهم بشكل اجمل وارتب» + صورة لوحة جاكارو الحقيقية): لوحة خشب ✚ — كل ربع: رأس ذراعك ← طرف الذراع ← الزاوية ← الذراع اللي بعده · البيت داخل ذراعك · كراتك برا جنب الرأس

  /* ---------- 💎 v16.88 رخام فخم (جاسم 20:38 «شكل جيكارو… مقارب للحقيقي بس تسويها من رخام يبين الشكل فخم · وحتى انحش يالذيب اذا تقدر تسوي شي فخم») ----------
     نسيج رخام يتولد بالمتصفح مرة وحدة (كلكتا أبيض بعروق رمادي/ذهب · نيرو أسود بعروق ذهبية) + ذهب + كرات أحجار كريمة — بـ<svg> مخفي ينستخدم بكل اللوحات */
  function mbTex(kind) { const S = 384, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), im = g.createImageData(S, S), d = im.data;
    const hs = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), a = hs(xi, yi), b = hs(xi + 1, yi), cc = hs(xi, yi + 1), dd = hs(xi + 1, yi + 1); return a + (b - a) * u + (cc - a) * v + (a - b - cc + dd) * u * v; };
    const fb = (x, y) => { let t = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { t += a * vn(x * f + i * 17.3, y * f); f *= 2.03; a *= .5; } return t; };
    const Wh = kind === 'w', B1 = kind === 'b1', base = Wh ? [246, 243, 237] : B1 ? [17, 18, 24] : [40, 40, 47], v1 = Wh ? [138, 134, 128] : B1 ? [150, 140, 116] : [238, 235, 228], v2 = Wh ? [205, 160, 62] : B1 ? [196, 152, 58] : [222, 176, 72];   /* 🎨 v16.90 (جاسم 21:00 «حط الشكلين… اعتمدهم وكل واحد شنو يختار»): b1 أسود داكن (v16.88) · b2 أسود أفتح بعروق بيض وذهب (v16.89) */   /* 🖤 v16.89 (جاسم 20:56 «خلهم شوي افتح · السواد يكون فيه نفس عروق بيضه وذهبيه») أسود أفتح شوي + عروق بيض وذهب */
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const nx = x / S, ny = y / S, n = fb(nx * 3.6, ny * 3.6), t1 = Math.abs(Math.sin((nx * 2.1 + ny * 1.2 + n * 2.8) * Math.PI)), t2 = Math.abs(Math.sin((nx * 1.2 - ny * 2.3 + n * 3.6 + .3) * Math.PI * 1.5));
      const t3 = Wh || B1 ? 1 : Math.abs(Math.sin((nx * .7 + ny * 2.9 + n * 4.4 + .7) * Math.PI * 1.2)), a1 = Math.pow(1 - t1, 26) * (Wh ? .8 : B1 ? .42 : .72) + Math.pow(1 - t1, 6) * (Wh ? .16 : B1 ? .05 : .1) + (Wh || B1 ? 0 : Math.pow(1 - t3, 60) * .55), a2 = Math.pow(1 - t2, 46) * (Wh ? .95 : B1 ? .75 : .9) + (Wh || B1 ? 0 : Math.pow(1 - t2, 9) * .12), sh = (n - .5) * (Wh ? 16 : B1 ? 12 : 22), i = (y * S + x) * 4;
      for (let k = 0; k < 3; k++) { let col = base[k] + sh; col += (v1[k] - col) * a1; col += (v2[k] - col) * a2; d[i + k] = col < 0 ? 0 : col > 255 ? 255 : col; } d[i + 3] = 255; }
    g.putImageData(im, 0, 0); return c.toDataURL('image/jpeg', .86); }
  const GEM = { y: ['#fff0a8', '#f2b705', '#7a5400'], r: ['#ffb3ad', '#d62828', '#5e0b0b'], b: ['#b5dcff', '#1f6fd6', '#0a2a63'], g: ['#b4f5c4', '#1f9e4a', '#0a4220'] };
  function mbDefs() { if (document.getElementById('gmDefs')) return; const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.id = 'gmDefs'; sv.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden'); sv.setAttribute('aria-hidden', 'true');
    const pat = (id, u) => '<pattern id="' + id + '" patternUnits="userSpaceOnUse" width="440" height="440"><image href="' + u + '" width="440" height="440" preserveAspectRatio="none"/></pattern>';
    MBC.v = LS.get('gr-gm-marble', 'b2') === 'b1' ? 'b1' : 'b2'; MBC[MBC.v] = mbTex(MBC.v); sv.innerHTML = '<defs>' + pat('gmMW', mbTex('w')) + pat('gmMB', MBC[MBC.v])
      + '<linearGradient id="gmGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".38" stop-color="#e8b93f"/><stop offset=".62" stop-color="#b88308"/><stop offset=".82" stop-color="#f6d77a"/><stop offset="1" stop-color="#7d5a0b"/></linearGradient>'
      + '<radialGradient id="gmHole" cx="58%" cy="62%" r="68%"><stop offset="0" stop-color="#050403"/><stop offset=".62" stop-color="#17140f"/><stop offset=".9" stop-color="#4b4232"/><stop offset="1" stop-color="#8b7a55"/></radialGradient>'
      + Object.entries(GEM).map(([k, c]) => '<radialGradient id="gmB' + k + '" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff"/><stop offset=".14" stop-color="' + c[0] + '"/><stop offset=".58" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient><linearGradient id="gmT' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient>').join('')
      + '<filter id="gmSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#000" flood-opacity=".55"/></filter></defs>';
    document.body.appendChild(sv); }
  const MBC = {};   // 🎨 كل لاعب يختار شكل الرخام الأسود (ينحفظ بجهازه)
  //🎨 v16.91 (جاسم 21:11 «حتى الجيكارو الشكلين عدل»): جكارو صار ياخذ الشكل كله — اللوحة كلها رخام أسود (داكن أو بعروق بيض وذهب) + خيار ثالث 🤍 أبيض مع ✖ أسود (الشكل الأول)
  MBC.jk = LS.get('gr-gm-jkl', 'k') === 'w' ? 'w' : 'k';
  function mbSet(v, jk) { if (v === 'w') { MBC.jk = 'w'; LS.set('gr-gm-jkl', 'w'); draw(); return; } v = v === 'b1' ? 'b1' : 'b2'; if (jk) { MBC.jk = 'k'; LS.set('gr-gm-jkl', 'k'); } if (MBC.v !== v) { MBC[v] = MBC[v] || mbTex(v); MBC.v = v; LS.set('gr-gm-marble', v); const im = document.querySelector('#gmMB image'); if (im) im.setAttribute('href', MBC[v]); } draw(); }
  const mbPick = () => { const jk = G.g === 'jk', on = k => k === 'w' ? jk && MBC.jk === 'w' : (!jk || MBC.jk === 'k') && (k === 'b1' ? MBC.v === 'b1' : MBC.v !== 'b1'); return '<div class="gmrow mbp">' + [['b1', '🖤 أسود داكن'], ['b2', '✨ أسود بعروق بيض وذهب']].concat(jk ? [['w', '🤍 أبيض مع ✖ أسود']] : []).map(([k, t]) => '<button class="gmbtn' + (on(k) ? ' sel' : '') + '" data-mb="' + k + '">' + t + '</button>').join('') + '</div>'; };
  const JGEM = ['y', 'r', 'g', 'b'], WGEM = ['y', 'r', 'b', 'g'];
  const ball = (x, y, r, k, can, last, m) => '<g data-m="' + m + '" class="' + (can ? 'jsel' : '') + '"><ellipse cx="' + (x + 1.2).toFixed(1) + '" cy="' + (y + r * .55).toFixed(1) + '" rx="' + (r * .95).toFixed(1) + '" ry="' + (r * .55).toFixed(1) + '" fill="rgba(0,0,0,.38)"/>' + (can ? '<circle class="gl" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r + 4.5).toFixed(1) + '" fill="none" stroke="#fff3b0" stroke-width="2.6"/>' : '') + '<circle class="mb" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="url(#gmB' + k + ')" stroke="' + (last ? '#fff' : 'rgba(0,0,0,.45)') + '" stroke-width="' + (last ? 1.8 : .8) + '"/>' + (can ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="16" fill="transparent"/>' : '') + '</g>';
  //🎴 v16.88 لوحة جكارو رخام: دايرة كلكتا بإطار ذهب + ✖ نيرو أسود بحواف ذهب (مثل اللوحة الحقيقية) · كراتك بمجرى تحت · البيت 4 خانات داخل ذراعك · الأرقام محفورة ذهب
  const JQ = [[0, 10.3]].concat(Array.from({ length: 8 }, (_, i) => [-1.5, 9.5 - i]), [[-1.5, 1.5]], Array.from({ length: 8 }, (_, i) => [-2.5 - i, 1.5]));
  const JQN = [[0, .62]].concat(Array(8).fill([-.62, 0]), [[-.45, .45]], Array(8).fill([0, .62]));
  const jRot = (pt, q) => { let x = pt[0], y = pt[1]; for (let i = 0; i < q; i++) { const t = x; x = -y; y = t; } return [x, y]; }, jPx = pt => [220 + (pt[0] - pt[1]) * .7071 * 19, 220 + (pt[0] + pt[1]) * .7071 * 19];
  const jBA = q => Math.PI / 2 + q * Math.PI / 2;
  function jkPos(V, abs) { const r = ((abs - V * 18) % JT + JT) % JT; return jPx(jRot(JQ[r % 18], Math.floor(r / 18))); }
  function jkXY(st, V, m) { const p = st.mb[m], o = Math.floor(m / 4), i = m % 4, q = ((o - V) % 4 + 4) % 4;
    if (p < 0) { const a = jBA(q) + (i - 1.5) * .165; return [220 + Math.cos(a) * 193, 220 + Math.sin(a) * 193]; }
    if (p >= JT) return jPx(jRot([0, 9 - (p - JT)], q));
    return jkPos(V, jAbs(m, p)); }
  function jkDraw() { const st = G.st, me = mySeat(), V = me;
    if (!st) { W().innerHTML = cgHead('👤 ضد ' + esc(G.opp)) + '<div class="gmspin"></div><div class="gmnote">⏳ نوزّع الورق…</div>' + cgFoot(); cgWire(); return; }
    const turn = st.cur === me && !G.over && !G.think, A = turn ? JK.acts(st, me) : [], burn = A.length && A[0][1] === 5, C = CGS.sel, AC = C != null ? A.filter(a => a[0] === C) : [];
    let selM = new Set(), tgt = new Set(), chips = [];
    if (C != null && !burn) { if (CGS.m1 == null) { AC.forEach(a => { if (a[1] !== 0) selM.add(a[2]); }); if (AC.some(a => a[1] === 0)) chips.push(['out', '⬆️ طلّع كرة']); }
      else { const M = AC.filter(a => a[2] === CGS.m1); if (M.some(a => a[1] === 3)) M.forEach(a => tgt.add(a[4]));
        else if (M.some(a => a[1] === 4) && CGS.a1 == null) [...new Set(M.map(a => a[3]))].sort((a, b) => b - a).forEach(k => chips.push(['a' + k, k === 7 ? '+7 كاملة' : '+' + k + ' وبعدين ' + (7 - k) + ' لكرة ثانية']));
        else if (M.some(a => a[1] === 4)) M.filter(a => a[3] === CGS.a1).forEach(a => tgt.add(a[4]));
        else if (M.length > 1) M.forEach(a => chips.push(['k' + a[3], (a[1] === 2 ? '−' : '+') + a[3]])); } }
    const tm = me % 2, rows = [0, 1, 2, 3].map(i => (me + i) % 4);
    mbDefs(); const XP = [[-2.6, -11.6], [2.6, -11.6], [2.6, -2.6], [11.6, -2.6], [11.6, 2.6], [2.6, 2.6], [2.6, 11.6], [-2.6, 11.6], [-2.6, 2.6], [-11.6, 2.6], [-11.6, -2.6], [-2.6, -2.6]].map(jPx).map(a => a[0].toFixed(1) + ',' + a[1].toFixed(1)).join(' '), L = st.last || {};
    const lc = L.id != null ? '⁦' + JR[jRank(L.id) - 1] + JS[Math.floor(L.id / 13)] + '⁩' : '';
    let svg = '<svg class="jkb mbd" viewBox="0 0 440 440"><circle cx="220" cy="224" r="216" fill="#000" opacity=".35" filter="url(#gmSh)"/><circle cx="220" cy="220" r="218" fill="url(#gmGold)"/><circle cx="220" cy="220" r="211" fill="url(#' + (MBC.jk === 'w' ? 'gmMW' : 'gmMB') + ')"/><circle cx="220" cy="220" r="204" fill="none" stroke="url(#gmGold)" stroke-width="1.6"/><circle cx="220" cy="220" r="211" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/>'
      + (MBC.jk === 'w' ? '' : '<circle cx="220" cy="220" r="211" fill="rgba(0,0,0,.2)"/><circle cx="220" cy="220" r="196" fill="none" stroke="url(#gmGold)" stroke-width=".8" stroke-opacity=".6"/>') + '<polygon points="' + XP + '" fill="url(#gmMB)" stroke="url(#gmGold)" stroke-width="7" stroke-linejoin="round"/>' + (MBC.jk === 'w' ? '' : '<polygon points="' + XP + '" fill="rgba(255,255,255,.07)"/>') + '<polygon points="' + XP + '" fill="none" stroke="#3a2a06" stroke-width="1.2" stroke-linejoin="round"/>';
    for (let o = 0; o < 4; o++) { const q = ((o - V) % 4 + 4) % 4, a = jBA(q), a0 = a - .36, a1 = a + .36, R0 = 193, arc = 'M' + (220 + Math.cos(a0) * R0).toFixed(1) + ',' + (220 + Math.sin(a0) * R0).toFixed(1) + 'A' + R0 + ',' + R0 + ' 0 0 1 ' + (220 + Math.cos(a1) * R0).toFixed(1) + ',' + (220 + Math.sin(a1) * R0).toFixed(1);
      svg += '<path d="' + arc + '" fill="none" stroke="url(#gmGold)" stroke-width="22" stroke-linecap="round"/><path d="' + arc + '" fill="none" stroke="#1b1712" stroke-width="18" stroke-linecap="round"/><path d="' + arc + '" fill="none" stroke="' + GEM[JGEM[o]][1] + '" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" transform="translate(0 0)"/>';
      for (let j = 0; j < 4; j++) { const h2 = jPx(jRot([0, 9 - j], q)); svg += '<circle cx="' + h2[0].toFixed(1) + '" cy="' + h2[1].toFixed(1) + '" r="7.4" fill="url(#gmHole)" stroke="' + GEM[JGEM[o]][1] + '" stroke-width="1.8"/>'; } }
    for (let i = 0; i < JT; i++) { const [x, y] = jkPos(V, i), o = i % 18 === 0 ? i / 18 : -1, q = Math.floor((((i - V * 18) % JT + JT) % JT) / 18), nn = jPx(jRot([JQ[i % 18][0] + JQN[i % 18][0], JQ[i % 18][1] + JQN[i % 18][1]], q));
      svg += (o >= 0 ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="10.5" fill="none" stroke="' + GEM[JGEM[o]][1] + '" stroke-width="2.4"/>' : '') + '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="url(#gmHole)" stroke="url(#gmGold)" stroke-width="1"/>' + '<text x="' + nn[0].toFixed(1) + '" y="' + (nn[1] + 2.3).toFixed(1) + '" text-anchor="middle" font-size="6.2" font-weight="800" fill="#e9c46a" fill-opacity=".85">' + (i % 18 === 0 ? 'H' : i % 18) + '</text>'; }
    svg += '<circle cx="220" cy="220" r="31" fill="url(#gmGold)"/><circle cx="220" cy="220" r="26.5" fill="url(#gmMB)"/><g transform="translate(220 220)"><rect x="-11" y="-15" width="22" height="30" rx="3.5" fill="#fbf7ee" stroke="url(#gmGold)" stroke-width="1.4" transform="rotate(-12)"/><rect x="-11" y="-15" width="22" height="30" rx="3.5" fill="#fffdf8" stroke="url(#gmGold)" stroke-width="1.4" transform="rotate(8)"/>'
      + (lc ? '<text y="4" text-anchor="middle" font-size="11" font-weight="900" fill="' + ((Math.floor(L.id / 13) === 1 || Math.floor(L.id / 13) === 2) ? '#c8102e' : '#111') + '" transform="rotate(8)">' + lc + '</text>' : '<text y="5" text-anchor="middle" font-size="13" fill="#b8860b" transform="rotate(8)">♛</text>') + '</g>';
    for (let m = 0; m < 16; m++) { const [x, y] = jkXY(st, V, m), o = Math.floor(m / 4), can = selM.has(m) || tgt.has(m), hit = (L.cap || []).includes(m); svg += ball(x, y, can ? 9.2 : 8.2, JGEM[o], can, m === L.m1 || m === L.m2, m) + (hit ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="11" text-anchor="middle">💥</text>' : ''); }
    svg += '</svg>';
    const lastL = (lc ? esc(seatNm(L.s)) + ' لعب ' + lc + (st.msg ? ' · ' + esc(st.msg) : '') : 'وصّل كراتك الأربع البيت قبلهم') + (JK.done(st, me) ? ' · خلّصت — تلعب بكرات شريكك' : '');
    let sl = G.over ? (G.over.w === G.me ? ['🏆 فزتوا! إنت وشريكك وصلتوا كلكم', 'win'] : ['😅 الفريق الثاني وصّل قبلكم', 'lose']) : turn ? [burn ? '🔥 ما عندك حركة — اختار ورقة تحرقها' : C == null ? '👉 دورك — اختار ورقة' : CGS.m1 == null ? '👉 اختار كرة (اللي تلمع)' : tgt.size ? '👉 اختار الكرة الثانية' : '👉 اختار', ''] : ['⏳ دور ' + esc(seatNm(st.cur)) + (G.think ? ' 🤔' : ''), ''];
    let h = cgHead(G.mode === 'ai' ? '🤖 إنت وشريكك ضد 2 ذكاء · ' + LV[G.lv] : '👤 إنت + 🤖 شريكك ضد ' + esc(G.opp) + ' + 🤖') + '<div class="gmvs" id="gmP1">' + rows.slice(1).map(s => '<div class="gmp' + (st.cur === s && !G.over ? ' turn' : '') + '" style="border-color:' + (st.cur === s && !G.over ? '#F2B705' : JCOL[s] + '88') + '"><b style="color:' + JCOL[s] + '">● ' + esc(seatNm(s)) + '</b><small>' + (s % 2 === tm ? '🤝 فريقك' : '⚔️ خصم') + ' · 🂠 ' + st.hands[s].length + '</small></div>').join('') + '</div>';
    h += '<div class="gmst ' + sl[1] + '">' + sl[0] + '<small style="display:block;color:#c9b38a;font-size:12px">🎴 ' + lastL + '</small></div><div class="gmbd jkw">' + svg + '</div>' + mbPick();
    if (chips.length) h += '<div class="gmrow">' + chips.map(([k, t]) => '<button class="gmbtn g" data-ch="' + k + '">' + t + '</button>').join('') + '</div>';
    h += '<div class="jkh" id="gmP0"><span style="color:' + JCOL[me] + '">● إنت</span>' + st.hands[me].map(id => { const ok = turn && A.some(a => a[0] === id); return cardJ(id, (C === id ? 'sel ' : '') + (turn ? (ok ? 'ok' : 'no') : ''), 'data-c="' + id + '"'); }).join('') + '</div>';
    h += cgFoot(C != null && !G.over ? '<button class="gmbtn" id="jkX">✖ غيّر الورقة</button>' : '') + '<div class="gmrule">📜 A: طلّع كرة أو 1 أو 11 · K: طلّع أو 13 · Q: 12 · J: بدّل كرتك بأي كرة · 7: تقسمها على كرتين · 5: تحرك أي كرة 5 · 4: ورا 4 · الباقي قدّام بعدده · تنزل على كرة ← ترجع بيتها · الكرة على خانة طلعتها محمية · ما عندك حركة ← تحرق ورقة · خلّصت ← تلعب بكرات شريكك.</div>';
    W().innerHTML = h; cgWire();
    const jx = document.getElementById('jkX'); if (jx) jx.onclick = () => { CGS.sel = CGS.m1 = CGS.a1 = null; draw(); };
    W().querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (!turn) return; const id = +b.dataset.c; if (burn) { if (CGS.sel === id) { mineCG([id, 5, -1, 0, -1, 0]); return; } CGS.sel = id; draw(); toast('🔥 اضغط الورقة مرة ثانية علشان تحرقها'); return; }
      if (!A.some(a => a[0] === id)) { toast('❌ هالورقة ما لها حركة الحين'); return; } CGS.sel = CGS.sel === id ? null : id; CGS.m1 = CGS.a1 = null; const M = A.filter(a => a[0] === id); if (M.length === 1 && M[0][1] === 0) { mineCG(M[0]); return; } draw(); });
    W().querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { const k = b.dataset.ch;
      if (k === 'out') { const a = AC.find(x => x[1] === 0); if (a) mineCG(a); return; }
      if (k[0] === 'a') { const v = +k.slice(1); if (v === 7) { const a = AC.find(x => x[2] === CGS.m1 && x[1] === 4 && x[3] === 7); if (a) mineCG(a); return; } CGS.a1 = v; draw(); return; }
      if (k[0] === 'k') { const v = +k.slice(1), a = AC.find(x => x[2] === CGS.m1 && x[3] === v); if (a) mineCG(a); } });
    W().querySelectorAll('[data-m]').forEach(g => g.onclick = () => { if (!turn || C == null) return; const m = +g.getAttribute('data-m');
      if (CGS.m1 == null && selM.has(m)) { const M = AC.filter(a => a[2] === m); if (M.length === 1) { mineCG(M[0]); return; } CGS.m1 = m; draw(); return; }
      if (tgt.has(m)) { const a = AC.find(x => x[2] === CGS.m1 && x[4] === m && (CGS.a1 == null || x[3] === CGS.a1)); if (a) mineCG(a); return; }
      if (selM.has(m) || (CGS.m1 != null && m !== CGS.m1)) { CGS.m1 = null; CGS.a1 = null; draw(); } }); }
  { const st1 = document.createElement('style'); st1.textContent = `.unot{display:flex;align-items:center;justify-content:center;gap:14px;margin:8px 0}.unodir{font-size:26px;color:#FFE08A}
.ucard{position:relative;width:58px;height:86px;border-radius:12px;border:3px solid #fff;background:var(--uc);color:#fff;font:900 26px Tj,system-ui;display:grid;place-items:center;flex:none;padding:0;box-shadow:0 4px 10px rgba(0,0,0,.35);cursor:pointer;overflow:hidden}
.ucard i{direction:ltr;unicode-bidi:isolate;font-style:normal;display:grid;place-items:center;width:42px;height:58px;border-radius:50%/40%;background:rgba(255,255,255,.92);color:var(--uc);transform:rotate(-12deg);font-size:22px}
.ucard u{position:absolute;inset:auto 4px 4px auto;width:16px;height:16px;border-radius:50%;background:conic-gradient(#e53935 0 25%,#f9b800 0 50%,#2e9e48 0 75%,#1e7be0 0)}
.ucard.back{background:linear-gradient(135deg,#1b1b2e,#3a2a6a);--uc:#3a2a6a}.ucard.back i{background:#F2B705;color:#1a1300}.ucard.back small{position:absolute;bottom:3px;font:800 10px Tj;color:#FFE08A}.ucard:disabled{opacity:.55}
.ucard.top{width:72px;height:106px}.ucard.top i{width:52px;height:72px;font-size:28px}.unocol{padding:6px 10px;border-radius:10px;font:800 13px Tj;color:#fff;border:2px solid #fff}
.unoh,.jkh{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0;padding:8px;border-radius:16px;background:rgba(0,0,0,.18);position:relative}
.unoh .ucard.ok{transform:translateY(-6px);box-shadow:0 0 0 3px #F2B705,0 8px 16px rgba(0,0,0,.45)}.unoh .ucard.no{opacity:.55}.unoh .ucard.drawn{outline:3px dashed #7fe0a8;outline-offset:2px}
.jkw{width:min(94vw,460px)}.jkb{width:100%;height:auto;display:block}.jkb g{cursor:pointer}.jkb g.jsel .gl{animation:jkp 1s ease-in-out infinite}@keyframes jkp{50%{stroke:#F2B705;stroke-width:4.5;opacity:.6}}.jkb.mbd{overflow:visible}.mbp{margin:8px 0 2px}.mbp .gmbtn{font-size:12px;padding:7px 10px}
.jkh span{width:100%;text-align:center;font-size:12px;font-weight:800}.jcard{width:50px;height:72px;border-radius:9px;border:2px solid #ddd;background:#fffef8;color:#111;font:900 18px Tj,system-ui;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.35)}
.jcard i{font-style:normal;font-size:20px}.jcard.red{color:#d11a2a}.jcard.ok{border-color:#F2B705;transform:translateY(-5px)}.jcard.no{opacity:.5}.jcard.sel{background:#fff3c4;box-shadow:0 0 0 3px #F2B705,0 8px 14px rgba(0,0,0,.4);transform:translateY(-9px)}`; document.head.appendChild(st1); }

  /* ================= 🐺 v16.86 انحش يالذيب (جاسم 20:01 أرسل القوانين) =================
     4 لاعبين فريقين (زميلك قبالك) · كل واحد 4 دبابيس بالسجن · زهرين: كل زهر لدبوس (تقسمهم أو على نفس الدبوس)
     🔓 الخروج من السجن: 6 · 🎲 دبل ← ترمي مرة ثانية · 3 دبلات ورا بعض ← تنحرق الدورة · 🍖 الأكل: تنزل بالضبط على خصم ← يرجع السجن + رمية زيادة (مو إجباري · ما تاكل زميلك)
     🛡️ الأمان: خانة الطلعة + ⭐ بكل ربع · 🏁 النهاية بالضبط · خلّصت ← تلعب بدبابيس زميلك · 🃏 نسخة الكروت: خانة 5 بكل ربع محطة كروت */
  const WT = 80, WTR = 70, WFIN = 80, WCOL = ['#F2B705', '#e53935', '#1e7be0', '#2e9e48'], WNM = ['أصفر', 'أحمر', 'أزرق', 'أخضر'];   /* 🐺 v16.87 (صورة اللوحة الأصلية): المسار 80 خانة — كل ضلع: أمان · ١–٩ · أمان · ١–٩ · أمان · تطلع على زاويتك وتدخل عمودك (٩ خانات) من نص الضلع اللي وراك */
  const WCARD = [['fwd', '⏩ تقدّم 3'], ['back', '⏪ ارجع 3'], ['again', '🎲 ارمِ مرة ثانية'], ['skip', '⛔ تفوت دورك القادم'], ['free', '🔓 طلّع دبوس من السجن ببلاش'], ['gift', '🎁 دبوس من الفريق الثاني يتقدم 3']];
  GM.wolf = { ic: '🐺', nm: 'انحش يالذيب', d: '4 لاعبين فريقين · زهرين · طلّع دبابيسك من السجن ووصلها النهاية قبلهم', s: ['🟡', '🔴'] };
  CG.wolf = 1;
  const wAbs = (m, p) => (Math.floor(m / 4) * 20 + p) % WT, wSafe = a => a % 10 === 0, wStation = a => a % 10 === 5;
  const WF = {
    init(seed, cards) { return { g: 'wolf', rs: seed >>> 0, mb: Array(16).fill(-1), cur: 0, k: 0, dice: null, used: [], dbl: 0, ph: 'roll', win: null, msg: '', last: null, cards: !!cards, skip: [0, 0, 0, 0], bonus: 0 }; },
    done: (st, o) => [0, 1, 2, 3].every(i => st.mb[o * 4 + i] === WFIN),
    ctl(st, s) { return WF.done(st, s) ? (s + 2) % 4 : s; },
    occ(st, abs, not) { const r = []; for (let m = 0; m < 16; m++) { const p = st.mb[m]; if (m !== not && p >= 0 && p <= WTR && wAbs(m, p) === abs) r.push(m); } return r; },
    // تحرك دبوس m بقيمة v ← {st, cap} أو null
    mv(st, m, v) { const p = st.mb[m], o = Math.floor(m / 4); if (p === WFIN) return null;
      if (p < 0) { if (v !== 6) return null; const ab = o * 20, oc = WF.occ(st, ab, m); if (oc.some(x => Math.floor(x / 4) === o)) return null; const s2 = cl(st); s2.mb[m] = 0; return { st: s2, cap: [] }; }
      const np = p + v; if (np > WFIN) return null; if (np > WTR && np < WFIN && [0, 1, 2, 3].some(i => o * 4 + i !== m && st.mb[o * 4 + i] === np)) return null;
      const s2 = cl(st); let cap = []; if (np <= WTR) { const ab = wAbs(m, np), oc = WF.occ(st, ab, m); if (oc.some(x => Math.floor(x / 4) === o || Math.floor(x / 4) === (o + 2) % 4)) { if (!wSafe(ab)) return null; }
        if (!wSafe(ab)) oc.forEach(x => { if (Math.floor(x / 4) % 2 !== o % 2) { s2.mb[x] = -1; cap.push(x); } }); }
      s2.mb[m] = np; return { st: s2, cap }; },
    acts(st, s) { if (st.win != null || st.cur !== s) return []; if (st.ph === 'roll') return [[1]]; const o = WF.ctl(st, s), A = [];
      st.dice.forEach((v, i) => { if (st.used[i] || st.dice.slice(0, i).some((v2, j) => v2 === v && !st.used[j])) return; for (let q = 0; q < 4; q++) { const m = o * 4 + q; if (WF.mv(st, m, v)) A.push([2, i, m]); } }); return A; },
    legal(st, a, s) { if (!Array.isArray(a)) return false; const k = a.join(','); return WF.acts(st, s).some(x => x.join(',') === k); },
    endTurn(st) { st.dice = null; st.used = []; st.ph = 'roll'; st.dbl = 0; if (st.bonus > 0) { st.bonus--; return; } let n = st.cur; for (let i = 1; i <= 4; i++) { const q = (st.cur + i) % 4; if (st.skip[q]) { st.skip[q] = 0; continue; } n = q; break; } st.cur = n; },
    after(st, s) { for (const tm of [0, 1]) if (WF.done(st, tm) && WF.done(st, tm + 2)) { st.win = tm; return; } if (st.ph === 'move' && !WF.acts(st, s).length) { const dbl = st.dice && st.dice[0] === st.dice[1]; if (dbl && st.dbl < 3) { st.dice = null; st.used = []; st.ph = 'roll'; return; } WF.endTurn(st); } },
    card(st, m, s) { const c = WCARD[Math.floor(rng(st) * WCARD.length)], o = Math.floor(m / 4); st.msg += (st.msg ? ' · ' : '') + '🃏 ' + c[1];
      if (c[0] === 'fwd') { const r = WF.mv(st, m, 3); if (r) { Object.assign(st, { mb: r.st.mb }); r.cap.forEach(x => st.mb[x] = -1); } }
      else if (c[0] === 'back') { const p = st.mb[m]; if (p >= 3 && p <= WTR) { const np = p - 3, ab = wAbs(m, np), oc = WF.occ(st, ab, m); if (!oc.some(x => Math.floor(x / 4) % 2 === o % 2) || wSafe(ab)) { if (!wSafe(ab)) oc.forEach(x => st.mb[x] = -1); st.mb[m] = np; } } }
      else if (c[0] === 'again') st.bonus++;
      else if (c[0] === 'skip') st.skip[s] = 1;
      else if (c[0] === 'free') { const q = [0, 1, 2, 3].map(i => o * 4 + i).find(x => st.mb[x] === -1); if (q != null) { const r = WF.mv(st, q, 6); if (r) st.mb = r.st.mb; } }
      else if (c[0] === 'gift') { const opp = (o + 1) % 4, L = [0, 1, 2, 3, 4, 5, 6, 7].map(i => ((opp + (i >= 4 ? 2 : 0)) % 4) * 4 + i % 4).filter(x => st.mb[x] >= 0 && st.mb[x] < WFIN); for (const x of L) { const r = WF.mv(st, x, 3); if (r) { st.mb = r.st.mb; r.cap.forEach(y => st.mb[y] = -1); break; } } } },
    apply(st0, a, s) { const st = cl(st0); st.k++; st.last = { s, a: a.slice(), cap: [] };
      if (a[0] === 1) { const d = [1 + Math.floor(rng(st) * 6), 1 + Math.floor(rng(st) * 6)]; st.dice = d; st.used = [false, false]; st.msg = '🎲 ' + d[0] + ' و ' + d[1]; if (d[0] === d[1]) { st.dbl++; st.msg += ' — دبل!'; if (st.dbl >= 3) { st.msg += ' 3 دبلات ورا بعض — انحرقت الدورة 🔥'; WF.endTurn(st); return st; } } st.ph = 'move'; WF.after(st, s); return st; }
      const v = st.dice[a[1]], r = WF.mv(st, a[2], v); st.mb = r.st.mb; st.used[a[1]] = true; st.last.cap = r.cap; st.msg = '';
      if (r.cap.length) { st.bonus++; st.msg = '🐺 أكل! ورجع دبوس للسجن — رمية زيادة'; }
      if (st.mb[a[2]] === WFIN) st.msg = '🏁 دبوس وصل النهاية';
      if (st.cards && st.mb[a[2]] >= 0 && st.mb[a[2]] <= WTR && wStation(wAbs(a[2], st.mb[a[2]]))) WF.card(st, a[2], s);
      WF.after(st, s); return st; },
    val(st, tm) { let v = 0; for (let m = 0; m < 16; m++) { const p = st.mb[m], me = Math.floor(m / 4) % 2 === tm; let x = p < 0 ? 0 : p === WFIN ? 170 : p > WTR ? 120 + (p - WTR) * 4 : 20 + p; if (p >= 0 && p <= WTR) { const ab = wAbs(m, p); if (!wSafe(ab)) for (let q = 0; q < 16; q++) { const pq = st.mb[q]; if (Math.floor(q / 4) % 2 === Math.floor(m / 4) % 2 || pq < 0 || pq > WTR) continue; const d = ((ab - wAbs(q, pq)) % WT + WT) % WT; if (d >= 1 && d <= 12) { x -= 10; break; } } } v += me ? x : -x; } return v; },
    ai(st, s, lv) { const A = WF.acts(st, s); if (A.length <= 1) return A[0]; const tm = s % 2; let bv = -1e9, bm = A[0]; A.forEach(a => { const s2 = WF.apply(st, a, s); let v = s2.win === tm ? 1e6 : WF.val(s2, tm); v += (lv === 2 ? 0 : (rng(st) - 0.5) * (lv ? 12 : 60)); if (v > bv) { bv = v; bm = a; } }); return bm; }
  };
  // 🎨 اللوحة: دايرة 52 خانة + ممر النهاية 5 خانات + السجن برا
  const WC = 400 / 21, WA = 20 + WC / 2, WB = 420 - WC / 2, WCEN = [220, 220];
  function wPos(V, abs) { const r = ((abs - V * 20) % WT + WT) % WT; if (r <= 20) return [WB, WB - r * WC]; if (r <= 40) return [WB - (r - 20) * WC, WA]; if (r <= 60) return [WA, WA + (r - 40) * WC]; return [WA + (r - 60) * WC, WB]; }
  const wIn = (P, d) => { const dx = WCEN[0] - P[0], dy = WCEN[1] - P[1], L = Math.hypot(dx, dy) || 1; return [P[0] + dx / L * d, P[1] + dy / L * d]; };
  const wHome = (V, o, j) => wIn(wPos(V, o * 20 + WTR), j * WC);   // خانة j (1–9) بعمود اللاعب o
  const wJail = (V, o) => wIn(wPos(V, o * 20), 78);
  function wXY(st, V, m) { const p = st.mb[m], o = Math.floor(m / 4), i = m % 4;
    if (p < 0) { const c = wJail(V, o); return [c[0] + (i % 2 ? 10 : -10), c[1] + (i < 2 ? -2 : 16)]; }
    if (p === WFIN) { const c = wIn(wPos(V, o * 20 + WTR), 9 * WC + 11); return [c[0] + (i % 2 ? 5 : -5), c[1] + (i < 2 ? -5 : 5)]; }
    if (p > WTR) return wHome(V, o, p - WTR);
    return wPos(V, wAbs(m, p)); }
  const DIE = v => ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][v] || '🎲';
  function wolfDraw() { const st = G.st, me = mySeat(), V = me;
    if (!st) { W().innerHTML = cgHead('👤 ضد ' + esc(G.opp)) + '<div class="gmspin"></div><div class="gmnote">⏳ نجهز اللوحة…</div>' + cgFoot(); cgWire(); return; }
    const turn = st.cur === me && !G.over && !G.think, A = turn ? WF.acts(st, me) : [], mvA = A.filter(a => a[0] === 2), dIdx = [...new Set(mvA.map(a => a[1]))];
    if (CGS.die != null && !dIdx.includes(CGS.die)) CGS.die = null; if (CGS.die == null && dIdx.length === 1) CGS.die = dIdx[0];
    const selM = new Set(mvA.filter(a => a[1] === CGS.die).map(a => a[2])), tm = me % 2, rows = [0, 1, 2, 3].map(i => (me + i) % 4);
    mbDefs(); const AD = '٠١٢٣٤٥٦٧٨٩', cs2 = WC - 1.4, T = (x, y, w, f, st2, sw, rx) => '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y - w / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + w.toFixed(1) + '" rx="' + (rx || 2.5) + '" fill="' + f + '"' + (st2 ? ' stroke="' + st2 + '" stroke-width="' + (sw || .8) + '"' : '') + '/>';
    const shield = (x, y) => '<path d="M' + x.toFixed(1) + ',' + (y - 6).toFixed(1) + 'l5,2v3.2c0,3.3-2.2,5.6-5,6.8c-2.8-1.2-5-3.5-5-6.8v-3.2z" fill="url(#gmGold)" stroke="#6b0f0f" stroke-width=".7"/>';
    let svg = '<svg class="jkb mbd" viewBox="0 0 440 440"><rect x="6" y="10" width="428" height="428" rx="24" fill="#000" opacity=".35" filter="url(#gmSh)"/><rect x="4" y="4" width="432" height="432" rx="24" fill="url(#gmGold)"/><rect x="11" y="11" width="418" height="418" rx="19" fill="url(#gmMB)"/><rect x="15.5" y="15.5" width="409" height="409" rx="16" fill="none" stroke="url(#gmGold)" stroke-width="1.2"/>'
      + '<rect x="' + (20 + WC + 6) + '" y="' + (20 + WC + 6) + '" width="' + (400 - 2 * WC - 12) + '" height="' + (400 - 2 * WC - 12) + '" rx="10" fill="none" stroke="url(#gmGold)" stroke-width="1" stroke-opacity=".7"/>';
    svg += '<defs>' + [0, 1, 2, 3].map(o => '<marker id="war' + o + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L10,5L0,10z" fill="url(#gmGold)"/></marker>').join('') + '</defs>';
    for (let o = 0; o < 4; o++) { const c = wJail(V, o), k = WGEM[o]; svg += '<rect x="' + (c[0] - 28).toFixed(1) + '" y="' + (c[1] - 26).toFixed(1) + '" width="56" height="54" rx="11" fill="url(#gmGold)"/><rect x="' + (c[0] - 25.5).toFixed(1) + '" y="' + (c[1] - 23.5).toFixed(1) + '" width="51" height="49" rx="9" fill="url(#gmT' + k + ')"/><text x="' + c[0].toFixed(1) + '" y="' + (c[1] - 10.5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".6" paint-order="stroke">سجن</text>';
      for (let j = 0; j < 4; j++) { const b = wXY({ mb: Array(16).fill(-1) }, V, o * 4 + j); svg += '<circle cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" r="6.4" fill="url(#gmHole)"/>'; }
      const s0 = wPos(V, o * 20), a2 = wIn(s0, 31); svg += '<line x1="' + a2[0].toFixed(1) + '" y1="' + a2[1].toFixed(1) + '" x2="' + wIn(s0, 14)[0].toFixed(1) + '" y2="' + wIn(s0, 14)[1].toFixed(1) + '" stroke="url(#gmGold)" stroke-width="2.6" marker-end="url(#war' + o + ')"/>';
      for (let j = 1; j <= 9; j++) { const h2 = wHome(V, o, j); svg += T(h2[0], h2[1], cs2, 'url(#gmT' + k + ')', 'url(#gmGold)', 1) + '<text x="' + h2[0].toFixed(1) + '" y="' + (h2[1] + 3.6).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".5" paint-order="stroke">' + AD[j] + '</text>'; } }
    for (let i = 0; i < WT; i++) { const [x, y] = wPos(V, i), sf = wSafe(i), cs = st.cards && wStation(i), o = i % 20 === 0 ? i / 20 : -1, n = i % 10;
      svg += T(x, y, cs2, 'url(#gmMW)', 'url(#gmGold)', .9) + (o >= 0 ? T(x, y, cs2 - 3, GEM[WGEM[o]][1], null, 0, 2) + '<rect x="' + (x - cs2 / 2 + 1.5).toFixed(1) + '" y="' + (y - cs2 / 2 + 1.5).toFixed(1) + '" width="' + (cs2 - 3).toFixed(1) + '" height="' + (cs2 - 3).toFixed(1) + '" rx="2" fill="url(#gmT' + WGEM[o] + ')" opacity=".85"/>' : sf ? T(x, y, cs2 - 3, 'rgba(160,20,20,.16)', null, 0, 2) : cs ? T(x, y, cs2 - 3, 'rgba(124,58,237,.16)', null, 0, 2) : '')
        + (sf ? shield(x, y + 1) : '<text x="' + x.toFixed(1) + '" y="' + (y + 3.6).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="900" fill="' + (cs ? '#6d28d9' : '#4a3608') + '">' + AD[n] + '</text>'); }
    svg += '<g transform="translate(220 220)"><circle r="33" fill="url(#gmGold)"/>' + [0, 1, 2, 3].map(o => { const q = ((o - V) % 4 + 4) % 4, a0 = Math.PI / 2 - q * Math.PI / 2 - Math.PI / 4, a1 = a0 + Math.PI / 2, r = 29; return '<path d="M0,0L' + (Math.cos(a0) * r).toFixed(1) + ',' + (Math.sin(a0) * r).toFixed(1) + 'A' + r + ',' + r + ' 0 0 1 ' + (Math.cos(a1) * r).toFixed(1) + ',' + (Math.sin(a1) * r).toFixed(1) + 'z" fill="url(#gmT' + WGEM[o] + ')" stroke="url(#gmGold)" stroke-width="1"/>'; }).join('') + '<circle r="13.5" fill="url(#gmGold)"/><circle r="11.5" fill="url(#gmMB)"/><text y="3" text-anchor="middle" font-size="7.5" font-weight="900" fill="#f6d77a">نهاية</text></g>';
    const L = st.last || {}, seen = {}; for (let m = 0; m < 16; m++) { let [x, y] = wXY(st, V, m); const o = Math.floor(m / 4), can = selM.has(m), hit = (L.cap || []).includes(m), key = Math.round(x) + ',' + Math.round(y); if (st.mb[m] >= 0 && st.mb[m] < WFIN) { const k2 = seen[key] = (seen[key] || 0) + 1; if (k2 > 1) { x += (k2 % 2 ? -1 : 1) * 4; y += k2 > 2 ? 4 : -4; } }
      svg += ball(x, y, can ? 8.6 : 7.4, WGEM[o], can, L.a && L.a[2] === m, m) + (hit ? '<text x="' + x.toFixed(1) + '" y="' + (y - 10).toFixed(1) + '" font-size="11" text-anchor="middle">🐺</text>' : ''); }
    svg += '</svg>';
    const sl = G.over ? (G.over.w === G.me ? ['🏆 فزتوا! وصلتوا كل الدبابيس', 'win'] : ['😅 الفريق الثاني وصّل قبلكم', 'lose']) : turn ? [st.ph === 'roll' ? '👉 دورك — ارمِ الزهر 🎲' + (st.dbl ? ' (دبل — رمية ثانية)' : st.bonus ? '' : '') : CGS.die == null ? '👉 اختار الزهر' : '👉 اختار دبوس (اللي يلمع)', ''] : ['⏳ دور ' + esc(seatNm(st.cur)) + (G.think ? ' 🤔' : ''), ''];
    let h = cgHead(G.mode === 'ai' ? '🤖 إنت وزميلك ضد 2 ذكاء · ' + LV[G.lv] + (st.cards ? ' · 🃏 مع الكروت' : '') : '👤 إنت + 🤖 زميلك ضد ' + esc(G.opp) + ' + 🤖') + '<div class="gmvs" id="gmP1">' + rows.slice(1).map(s => '<div class="gmp' + (st.cur === s && !G.over ? ' turn' : '') + '" style="border-color:' + (st.cur === s && !G.over ? '#F2B705' : WCOL[s] + '88') + '"><b style="color:' + WCOL[s] + '">● ' + esc(seatNm(s)) + '</b><small>' + (s % 2 === tm ? '🤝 زميلك' : '⚔️ خصم') + ' · 🏁 ' + [0, 1, 2, 3].filter(i => st.mb[s * 4 + i] === WFIN).length + '/4</small></div>').join('') + '</div>';
    h += '<div class="gmst ' + sl[1] + '">' + sl[0] + (st.msg ? '<small style="display:block;color:#9fb3e8;font-size:12px">' + (L.s != null ? esc(seatNm(L.s)) + ': ' : '') + esc(st.msg) + '</small>' : '') + '</div><div class="gmbd jkw">' + svg + '</div>' + mbPick();
    h += '<div class="wdice" id="gmP0">' + (st.dice ? st.dice.map((v, i) => '<button class="wdie' + (st.used[i] ? ' used' : '') + (CGS.die === i ? ' sel' : '') + (dIdx.includes(i) ? ' ok' : '') + '" data-d="' + i + '">' + DIE(v) + '<small>' + v + '</small></button>').join('') : '') + (turn && st.ph === 'roll' ? '<button class="gmbtn g wroll" id="wRoll">🎲 ارمِ الزهر</button>' : '') + '</div>';
    h += cgFoot('') + '<div class="gmrule">📜 زهرين: كل زهر لدبوس (تقسمهم أو على نفس الدبوس) · 🔓 تطلع من السجن بـ6 · دبل ← ترمي مرة ثانية · 3 دبلات ورا بعض ← تنحرق الدورة · تنزل بالضبط على خصم ← يرجع السجن + رمية زيادة · 🛡️ الزوايا ونص كل ضلع أمان · تطلع على زاويتك وتلف لين عمودك (٩ خانات) ← 🏁 النهاية بالضبط · خلّصت ← تلعب بدبابيس زميلك' + (st.cards ? ' · 🃏 خانة ٥ البنفسجية تسحب كرت' : '') + '.</div>';
    W().innerHTML = h; cgWire();
    const rb = document.getElementById('wRoll'); if (rb) rb.onclick = () => { CGS.die = null; mineCG([1]); };
    W().querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; if (!turn || !dIdx.includes(i)) return; CGS.die = i; draw(); });
    W().querySelectorAll('[data-m]').forEach(g => g.onclick = () => { if (!turn || CGS.die == null) return; const m = +g.getAttribute('data-m'); const a = mvA.find(x => x[1] === CGS.die && x[2] === m); if (a) { CGS.die = null; mineCG(a); } }); }
  { const st2 = document.createElement('style'); st2.textContent = `.wdice{display:flex;gap:10px;justify-content:center;align-items:center;margin:10px 0;min-height:64px}.wdie{width:62px;height:62px;border-radius:14px;border:2px solid rgba(255,255,255,.25);background:#fffef8;color:#1a1a2e;font-size:40px;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;cursor:pointer}
.wdie small{font:800 11px Tj;color:#555}.wdie.ok{border-color:#F2B705;box-shadow:0 0 0 2px #F2B705}.wdie.sel{background:#fff3c4;transform:translateY(-4px);box-shadow:0 0 0 3px #F2B705,0 8px 14px rgba(0,0,0,.4)}.wdie.used{opacity:.35}.wroll{font-size:17px;padding:13px 22px}`; document.head.appendChild(st2); }

    //--- 🎮 v17.13 برج الألعاب: «اقعد والعب» (ذكاء على طول) + حالة اللوحة للمتفرجين (onSt) + النتيجة (onEnd) + السكّرة (onClose)
  function hall(g, lv, n) { G.g = GM[g] ? g : 'dama'; G.mode = 'ai'; G.lv = lv == null ? 1 : lv; G.me = 0; G.round = 0; if (G.g === 'uno') G.unoN = n || 2; X.classList.add('on'); window.__hqPause = true; ask('gmCount'); start(); }
  function snap() { const st = G.st; let b = ''; try { if (st && st.b) { if (G.g === 'xo') b = st.b.map(v => v < 0 ? '.' : v ? 'b' : 'a').join(''); else if (G.g === 'c4') { for (let c = 0; c < 7; c++) for (let r = 0; r < 6; r++) { const v = st.b[c][r]; b += v == null ? '.' : v ? 'b' : 'a'; } } else if (G.g === 'dama') b = st.b.map(v => v === 0 ? '.' : v === 1 ? 'a' : v === 2 ? 'A' : v === -1 ? 'b' : 'B').join(''); } } catch (_) { b = ''; }
    return { g: G.g, v: G.v, mode: G.mode, me: G.me, turn: CG[G.g] ? (st && st.cur != null ? st.cur : 0) : G.turn, over: G.over ? G.over.w : null, b, opp: G.opp || '', n: G.n || 0 }; }
  let hkAt = 0; function hk() { try { if (!window.GRG || !GRG.onSt) return; const now = Date.now(); if (now - hkAt < 250) return; hkAt = now; setTimeout(() => { try { GRG.onSt(snap()); } catch (_) {} }, 0); } catch (_) {} }
  window.GRG = { open, net, close, join, hall, snap, _G: G, _E: ENG, _JK: JK, _UN: UN, _WF: WF };
})();
