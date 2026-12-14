/* 🎮 v16.39 صالة ألعاب برج الكويت (جاسم 14 ديسمبر «طبق الالعاب» · «العاب قديمه والعاب تفكير · يقدر يلعب مع ذكاء اصطناعي او مع شخص عادي اهو يختار»)
   الألعاب: ❌⭕ إكس أو · 🔴🟡 أربعة بصف · ⚫⚪ الدامة الكويتية (التركية: مشي قدّام وجنب · الأكل غصب والأكثر أكل · الشيخ يطير)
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
    W().innerHTML = '<div class="gmh"><div style="flex:1"><b>🎮 صالة ألعاب برج الكويت</b><small>ألعاب قديمة وألعاب تفكير — العب مع 🤖 ذكاء اصطناعي أو مع 👤 شخص</small></div><button id="gmClose">✕</button></div>' +
      Object.entries(GM).map(([k, g]) => { const s = SC[k]; return '<div class="gmc' + (G.g === k ? ' on' : '') + '" data-g="' + k + '"><div class="i">' + g.ic + '</div><div class="t"><b>' + g.nm + '</b><small>' + g.d + '</small>' + (c[k] ? '<em>🟢 ' + c[k] + ' ينتظر خصم الحين</em> ' : '') + (s ? '<em style="color:#ffe08a">🏆 فزت ' + s.w + ' · خسرت ' + s.l + (s.d ? ' · تعادل ' + s.d : '') + '</em>' : '') + '</div></div>'; }).join('') +
      '<div class="gmnote">تلعب مع منو؟</div><div class="gmrow"><button class="gmbtn' + (G.mode === 'ai' ? ' sel' : '') + '" data-m="ai">🤖 ذكاء اصطناعي</button><button class="gmbtn' + (G.mode === 'p' ? ' sel' : '') + '" data-m="p">👤 شخص من المدينة</button></div>' +
      (G.mode === 'ai' ? '<div class="gmrow">' + LV.map((l, i) => '<button class="gmbtn' + (G.lv === i ? ' sel' : '') + '" data-l="' + i + '">' + l + '</button>').join('') + '</div>'
        : '<input class="gmin" id="gmNick" maxlength="16" placeholder="اسمك المستعار (يشوفه خصمك بس)" value="' + esc(nick) + '"><div class="gmnote">🔒 خصمك يشوف اسمك المستعار بس · ' + (G.on ? '🟢 ' + G.on + ' بالصالة الحين' : 'الصالة تفتح لك…') + '</div>') +
      '<div class="gmrow"><button class="gmbtn g" id="gmGo" style="font-size:16px;padding:12px">▶️ يلا نلعب ' + GM[G.g].ic + '</button></div>';
    W().querySelectorAll('[data-g]').forEach(e => e.onclick = () => { G.g = e.dataset.g; home(); });
    W().querySelectorAll('[data-m]').forEach(e => e.onclick = () => { G.mode = e.dataset.m; home(); });
    W().querySelectorAll('[data-l]').forEach(e => e.onclick = () => { G.lv = +e.dataset.l; home(); });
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
      '<div class="gmrow"><button class="gmbtn" id="gmAi">🤖 العب ضد الذكاء لين ما يجي أحد</button><button class="gmbtn" id="gmCn">✖️ إلغاء</button></div><div class="gmrule">💡 اعزم ربعك: قول لهم يدخلون المدينة ← برج الكويت ← ' + GM[G.g].nm + ' ← «👤 شخص».</div>';
    document.getElementById('gmCn').onclick = () => { ask('gmCancel'); home(); };
    document.getElementById('gmAi').onclick = () => { ask('gmCancel'); G.mode = 'ai'; G.me = 0; G.round = 0; start(); };
  }
  function start() { const E = ENG[G.g]; G.st = E.init(); G.turn = 0; G.over = null; G.n = 0; G.path = []; G.sel = null; G.rm = { me: false, op: false }; G.v = 'play'; G.think = false; draw(); if (G.mode === 'ai' && G.turn !== G.me) aiGo(); }
  const sideName = s => s === G.me ? 'إنت' : (G.mode === 'ai' ? '🤖 ' + LV[G.lv].split(' ')[1] : G.opp || 'خصمك');
  function stLine() {
    if (G.over) { const w = G.over.w; if (w === 'd') return ['🤝 تعادل', '']; return w === G.me ? ['🏆 فزت! كفو عليك', 'win'] : [(G.mode === 'ai' ? '🤖 الذكاء فاز — جرّب مرة ثانية 💪' : '😅 ' + esc(G.opp) + ' فاز — ردها عليه'), 'lose']; }
    if (G.think) return ['🤔 الذكاء يفكر…', '']; if (G.turn === G.me) return ['👉 دورك ' + GM[G.g].s[G.me], '']; return [(G.mode === 'ai' ? '🤖' : '⏳') + ' دور ' + esc(sideName(G.turn)), ''];
  }
  function draw() {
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
  function finish(w) { G.over = w; G.think = false; scAdd(G.g, w.w === 'd' ? 'd' : w.w === G.me ? 'w' : 'l'); draw(); ask('ptsHit', { k: 'game', nick }); if (w.w === G.me) setTimeout(() => ask('ptsHit', { k: 'win', nick }), 600); }   // 🎯 v16.41 مهام ونقاط
  function rematch() { if (G.mode === 'ai') { G.me = 1 - G.me; start(); return; } G.rm.me = true; ask('gmRm'); if (G.rm.op) { G.me = 1 - G.me; start(); } else draw(); }
  function leaveGame() { if (G.mode === 'p') ask('gmQuit'); G.v = 'home'; }
  function close() { if (G.v === 'play' && !G.over && G.mode === 'p' && !confirmQuit()) return; if (G.mode === 'p' || G.v === 'wait') ask('gmQuit'); X.classList.remove('on'); G.v = 'home'; window.__hqPause = false; ask('gmCount', { off: 1 }); }

  // من الموقع (gmE)
  function net(d) {
    const ev = d.ev;
    if (ev === 'count') { G.cnt = d.c || {}; G.on = +d.on || 0; if (G.v === 'home' && X.classList.contains('on')) home(); else if (G.v === 'wait') { const e = document.getElementById('gmWt'); if (e && G.cnt[G.g]) e.textContent = '⏳ ندوّر لك واحد ينتظر نفس اللعبة · 🟢 ' + G.cnt[G.g] + ' ينتظرون'; } return; }
    if (ev === 'login') { toast('🔐 سجّل دخول علشان تلعب مع ناس'); home(); return; }
    if (ev === 'requeue') { if (G.v === 'wait') find(); return; }
    if (ev === 'start') { if (G.v !== 'wait') { ask('gmQuit'); return; } G.mode = 'p'; G.g = GM[d.g] ? d.g : G.g; G.me = d.me === 1 ? 1 : 0; G.opp = String(d.opp || 'لاعب').replace(/[<>]/g, '').slice(0, 16); G.round = 0; start(); toast('🎮 لقينا لك خصم: ' + G.opp); return; }
    if (G.mode !== 'p' || G.v !== 'play') return;
    if (ev === 'mv') { if (G.over || G.turn === G.me || +d.n !== G.n + 1) return; if (d.mv === 'resign') { finish({ w: G.me }); toast('🏳️ خصمك استسلم'); return; }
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
  window.GRG = { open, net, close, join, _G: G, _E: ENG };
})();
