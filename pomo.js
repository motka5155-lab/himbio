/* Химбио 5.2 — помодоро. Мандарин наливается по дольке за подход и «съедается» за перерыв.
   Время считается по часам (конец фазы), поэтому свёрнутый Телеграм таймер не сбивает.
   Хранение: hb.v5.pomo = { cfg, run, log }. Наружу: window.HBPM { open, paint, start }. */
(function () {
  "use strict";
  if (window.HBPM) return;
  const KEY = "hb.v5.pomo", AWARD = 5, AWARD_MAX = 8;
  const DEF = { n: 4, work: 25, short: 5, long: 15, snd: 1 };
  const LIM = { n: [1, 8, 1], work: [10, 60, 5], short: [3, 15, 1], long: [10, 30, 5] };
  const RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dk = (d) => { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const S = load();
  S.cfg = Object.assign({}, DEF, S.cfg || {});
  Object.keys(LIM).forEach((k) => { const v = +S.cfg[k], l = LIM[k]; S.cfg[k] = v >= l[0] && v <= l[1] ? v : DEF[k]; });
  S.log = S.log && typeof S.log === "object" ? S.log : {};
  if (S.run && (!S.run.phase || !(S.run.i >= 1))) S.run = null;
  const save = () => { try { const ks = Object.keys(S.log); if (ks.length > 40) { ks.sort((a, b) => new Date(a.replace(/-/g, "/")) - new Date(b.replace(/-/g, "/"))).slice(0, ks.length - 40).forEach((k) => delete S.log[k]); } localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const tgw = () => (window.Telegram && window.Telegram.WebApp) || null;
  const hap = (t) => { try { const h = tgw().HapticFeedback; t === "sel" ? h.selectionChanged() : h.notificationOccurred(t); } catch (e) {} };
  const pe = (a, b) => { try { window.hbPE && window.hbPE(a, b); } catch (e) {} };
  const right = () => { try { const t = JSON.parse(localStorage.getItem("hb.today.v1") || "{}") || {}; return t.d === dk() ? +t.n || 0 : 0; } catch (e) { return 0; } };
  const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  const hm = (m) => { const h = Math.floor(m / 60), r = m % 60; return (h ? h + " ч" : "") + (h && r ? " " : "") + (r || !h ? r + " мин" : ""); };

  /* ── фазы: длинный перерыв после каждого второго подхода, после последнего перерыва нет ── */
  const isLong = (i) => i % 2 === 0;
  const total = (c) => { let t = c.n * c.work; for (let i = 1; i < c.n; i++) t += isLong(i) ? c.long : c.short; return t; };
  const lenOf = (ph, i, c) => (ph === "work" ? c.work : isLong(i) ? c.long : c.short) * 60000;
  const R = () => S.run;
  const left = () => { const r = R(); return !r ? 0 : r.paused || r.wait ? r.left : Math.max(0, r.end - Date.now()); };
  const dayLog = () => (S.log[dk()] = S.log[dk()] || { m: 0, s: 0, a: 0 });

  function start() {
    const c = Object.assign({}, S.cfg), len = lenOf("work", 1, c);
    S.run = { c, phase: "work", i: 1, len, end: Date.now() + len, left: len, paused: 0, wait: 0, r0: right(), min: 0, ok: 0, full: 0 };
    save(); audioUnlock(); beep("go"); hap("success"); pe("pomo", "start"); close(); paint(true);
  }
  function toggle() {
    const r = R(); if (!r) return start();
    audioUnlock();
    if (r.wait) { r.wait = 0; r.end = Date.now() + r.left; r.r0 = right(); beep("go"); }
    else if (r.paused) { r.paused = 0; r.end = Date.now() + r.left; }
    else { r.left = left(); r.paused = 1; }
    hap("sel"); save(); paint(true);
  }
  /* конец фазы. at — когда она закончилась на самом деле; early — нажали «закончить раньше» */
  function advance(at, early) {
    const r = R(), c = r.c; let ev;
    if (r.phase === "work") {
      const done = Math.max(0, Math.round((r.len - (early ? left() : 0)) / 60000)), got = Math.max(0, right() - r.r0), L = dayLog();
      r.min += done; r.ok += got; L.m += done;
      let pay = 0; if (!early) { r.full = (r.full || 0) + 1; L.s++; if ((L.a || 0) < AWARD_MAX) { L.a = (L.a || 0) + 1; pay = AWARD; } }
      if (pay && window.HB5 && window.HB5.addBal) window.HB5.addBal(pay);
      if (r.i >= c.n) { ev = { t: "all", min: r.min, ok: r.ok, n: r.full || 0, pay }; S.run = null; }
      else { const len = lenOf("break", r.i, c); r.phase = "break"; r.len = len; r.end = at + len; r.left = len; r.paused = 0; ev = { t: "work", i: r.i, early, min: done, ok: got, pay, br: len / 60000 }; }
    } else {
      r.i++; r.phase = "work"; r.len = lenOf("work", r.i, c); r.left = r.len; r.paused = 0; r.wait = 1; ev = { t: "break", i: r.i, n: c.n };
    }
    save(); return ev;
  }
  function tick() {
    let r = R(), ev = null, k = 0;
    while (r && !r.paused && !r.wait && r.end <= Date.now() && k++ < 3) { ev = advance(r.end, false); r = R(); }
    if (ev) { announce(ev); paint(true); } else paint();
  }

  /* ── звук ── */
  let AC = null;
  function audioUnlock() { if (!S.cfg.snd) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) {} }
  function beep(kind) {
    if (!S.cfg.snd || !AC) return;
    try {
      const seq = kind === "go" ? [[523, 0], [784, .12]] : kind === "work" ? [[784, 0], [988, .16], [1319, .32]] : kind === "all" ? [[659, 0], [784, .15], [988, .3], [1319, .45]] : [[988, 0], [784, .18]];
      seq.forEach(([f, t]) => { const o = AC.createOscillator(), g = AC.createGain(), at = AC.currentTime + t; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.22, at + .02); g.gain.exponentialRampToValueAtTime(0.0001, at + .55); o.connect(g); g.connect(AC.destination); o.start(at); o.stop(at + .6); });
    } catch (e) {}
  }

  /* ── мандарин ── */
  const N = 10;
  const SEG = (() => { const a = Math.PI / N * .9, r1 = 15, r2 = 77, p = (r, t) => `${(r * Math.sin(t)).toFixed(1)} ${(-r * Math.cos(t)).toFixed(1)}`;
    return `M${p(r1, 0)} Q${p(r1 + 8, -a * .9)} ${p(r1 + 18, -a * .82)} L${p(r2 - 11, -a * .9)} Q${p(r2 + 1, -a * .92)} ${p(r2, -a * .45)} Q${p(r2 + 2, 0)} ${p(r2, a * .45)} Q${p(r2 + 1, a * .92)} ${p(r2 - 11, a * .9)} L${p(r1 + 18, a * .82)} Q${p(r1 + 8, a * .9)} ${p(r1, 0)}Z`; })();
  let uid = 0;
  function mandarin(cls) {
    const u = "pm" + ++uid;
    let g = ""; for (let i = 0; i < N; i++) g += `<g transform="rotate(${i * 360 / N + 18})"><path d="${SEG}" class="pm-e"/><g class="pm-f"><path d="${SEG}" fill="url(#${u}s)"/><path d="M-4 -62 Q0 -66 5 -62 M-2 -50 v9 M3 -44 v7" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round" fill="none"/></g></g>`;
    return `<svg class="pm-m ${cls || ""}" viewBox="-100 -112 200 216" aria-hidden="true"><defs><radialGradient id="${u}p" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffc163"/><stop offset=".55" stop-color="#ff9a2e"/><stop offset="1" stop-color="#ee7411"/></radialGradient><radialGradient id="${u}s" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="80"><stop offset="0" stop-color="#ffc55c"/><stop offset="1" stop-color="#ff8a1f"/></radialGradient></defs>
      <circle r="95" fill="url(#${u}p)"/><circle r="85" class="pm-pith"/>${g}<circle r="8" class="pm-pith"/>
      <g class="pm-leaf"><path d="M2 -92 Q0 -102 6 -109" stroke="#7a5230" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M6 -99 Q28 -118 54 -103 Q34 -84 6 -99Z" fill="#2fa866"/><path d="M8 -99 Q30 -106 50 -103" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></g></svg>`;
  }
  /* k: 0…1 — сколько долек налито */
  function fill(svg, k) { if (!svg) return; svg.querySelectorAll(".pm-f").forEach((f, i) => { const v = Math.max(0, Math.min(1, k * N - i)); f.style.transform = `scale(${v < .02 ? 0 : (.25 + .75 * v).toFixed(3)})`; f.style.opacity = v < .02 ? 0 : 1; }); }
  const level = () => { const r = R(); if (!r) return 1; const p = 1 - left() / r.len; return r.phase === "work" ? p : 1 - p; };

  /* ── разметка ── */
  const css = `
.pm-r{--c:#fff;--c2:#f1f7fc;--i:#17213A;--i2:#56627D;--l:rgba(23,33,58,.1);--a:#C2185B;--o:#d9650a;--ob:#fff1dd;--g:#1f7f54;--gb:#e3f6ec;--pith:#fff6e6;--e:#f7e3c5;--s:0 6px 22px rgba(23,60,110,.12);font-family:Onest,system-ui,sans-serif;color:var(--i);line-height:1.35}
:root[data-theme="dark"] .pm-r{--c:#17213A;--c2:#22304f;--i:#E8F3FA;--i2:#a9b9d3;--l:rgba(232,243,250,.13);--o:#ffb25e;--ob:rgba(255,160,60,.16);--g:#5fdba5;--gb:rgba(60,207,142,.16);--pith:#3a3548;--e:#4a4254;--s:0 6px 22px rgba(0,0,0,.35)}
.pm-r *{box-sizing:border-box}.pm-r button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.pm-r button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.pm-m{display:block;overflow:visible}.pm-m .pm-pith{fill:var(--pith)}.pm-m .pm-e{fill:var(--e)}.pm-m .pm-f{transform-origin:0 0;transition:transform .6s ease,opacity .4s ease}
.pm-bar{position:fixed;left:max(12px,calc(50% - 280px));right:max(12px,calc(50% - 280px));top:calc(var(--tg-top,0px) + 34px);height:46px;z-index:3050;display:none;align-items:center;gap:10px;padding:0 6px 0 10px;border:1px solid var(--l);border-radius:23px;background:var(--c);box-shadow:var(--s)}
.pm-bar .pm-hit{position:absolute;inset:0;border:0;background:none;border-radius:23px;width:100%}
.pm-bar .pm-m{width:28px;height:30px;flex:none}
.pm-bar b{font:600 13px Onest;white-space:nowrap}
.pm-bar .pm-ln{flex:1;min-width:20px;height:6px;border-radius:6px;background:var(--c2);overflow:hidden}.pm-bar .pm-ln i{display:block;height:100%;width:0;border-radius:6px;background:#ff8f26}
.pm-bar.br .pm-ln i{background:#35b679}
.pm-bar time{font:700 15px 'IBM Plex Mono',monospace;font-variant-numeric:tabular-nums}
.pm-bar .pm-pp{position:relative;z-index:1;width:36px;height:36px;border:0;border-radius:50%;background:var(--c2);display:grid;place-items:center;flex:none}
.pm-r svg.ic{width:16px;height:16px;fill:currentColor;display:block}
body.pm-live:not(.locked):not(.v5-onb) .pm-bar{display:flex}
body.pm-live #v5 .scr:not(.nonav){padding-top:calc(92px + var(--tg-top,0px))}
body.pm-live #v5 .topfade{height:calc(86px + var(--tg-top,0px))}
body.pm-live.v5-legacy .wrap{padding-top:calc(58px + var(--tg-top,0px))}
body.pm-live .bk-in{padding-top:calc(var(--tg-top,0px) + 66px)}
body.pm-live.v5-legacy .pm-bar,body.pm-bank .pm-bar{top:calc(var(--tg-top,0px) + 8px)}
body.pm-hide .pm-bar{display:none!important}
.pm-ov{position:fixed;inset:0;z-index:3450;display:none}.pm-ov.on{display:block}
.pm-sh{position:absolute;inset:0;background:rgba(10,20,40,.42);border:0;width:100%;animation:pmF .25s ease both}
@keyframes pmF{from{opacity:0}}
.pm-p{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:520px;max-height:calc(100% - var(--tg-top,0px) - 12px);overflow-y:auto;overscroll-behavior:contain;background:var(--c);border-radius:28px 28px 0 0;padding:16px 18px calc(20px + var(--tg-bottom,0px) + env(safe-area-inset-bottom,0px));animation:pmU .38s cubic-bezier(.2,.9,.25,1) both}
@keyframes pmU{from{transform:translateY(60%)}}
@media (min-width:700px){.pm-p{top:50%;bottom:auto;transform:translateY(-50%);border-radius:28px;padding-bottom:22px;animation-name:pmZ}@keyframes pmZ{from{opacity:0;transform:translateY(-46%)}}}
.pm-t{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}.pm-t h2{margin:0;font:800 20px/1.2 Unbounded,sans-serif}
.pm-x{width:40px;height:40px;border:0;border-radius:13px;background:var(--c2);display:grid;place-items:center;flex:none}
.pm-hero{display:flex;flex-direction:column;align-items:center;text-align:center}
.pm-hero .pm-m{width:min(56vw,30vh,220px);height:auto;margin:4px 0 6px}
.pm-hero.sm{flex-direction:row;text-align:left;gap:14px;background:var(--ob);border-radius:22px;padding:12px 14px;margin:6px 0 8px}.pm-hero.sm .pm-m{width:84px;margin:0;flex:none}
.pm-big{font:800 clamp(44px,15vw,62px)/1 Unbounded,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.02em;margin:4px 0 6px}
.pm-k{color:var(--i2);font-size:14px;margin:0}.pm-ph{font:700 15px Onest;color:var(--o);margin:0}.br .pm-ph{color:var(--g)}
.pm-d{display:flex;gap:6px;justify-content:center;margin:12px 0 4px}.pm-d i{width:26px;height:8px;border-radius:8px;background:var(--c2)}.pm-d i.ok{background:#ff8f26}.pm-d i.cur{background:linear-gradient(90deg,#ff8f26 var(--w,0%),var(--c2) var(--w,0%));box-shadow:0 0 0 2px var(--c),0 0 0 3.5px #ff8f26}
.pm-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--l)}.pm-row:first-child{border-top:0}
.pm-row b{display:block;font:600 15px Onest}.pm-row small{color:var(--i2);font-size:12.5px}
.pm-st{display:flex;align-items:center;background:var(--c2);border-radius:16px;flex:none}.pm-st button{width:44px;height:44px;border:0;background:none;font:600 22px/1 Onest;border-radius:16px}.pm-st button:disabled{opacity:.3;cursor:default}
.pm-st output{min-width:62px;text-align:center;font:700 15px Onest;font-variant-numeric:tabular-nums}
.pm-a{display:flex;gap:10px;margin-top:14px}
.pm-b{flex:1;min-height:52px;border:0;border-radius:17px;background:var(--a);color:#fff!important;font:700 16px Onest!important;display:flex;align-items:center;justify-content:center;gap:9px;box-shadow:0 8px 20px rgba(194,24,91,.25)}
.pm-b.gh{background:var(--c2);color:var(--i)!important;box-shadow:none}.pm-b:active{transform:scale(.98)}
.pm-sq{width:52px;height:52px;flex:none;border:0;border-radius:17px;background:var(--c2);display:grid;place-items:center}.pm-sq svg{width:21px;height:21px}
.pm-go{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.pm-go button{border:1px solid var(--l);background:none;border-radius:15px;padding:11px 4px;font:600 13.5px Onest}
.pm-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 2px;width:100%}.pm-sum div{background:var(--c2);border-radius:17px;padding:12px 6px;text-align:center}.pm-sum b{display:block;font:800 20px/1.1 Unbounded,sans-serif}.pm-sum span{font-size:12.5px;color:var(--i2)}
.pm-pay{display:inline-block;background:var(--ob);color:var(--o);font:700 15px Onest;border-radius:999px;padding:7px 14px;margin-top:10px}
.pm-pop .pm-m{animation:pmP .8s cubic-bezier(.2,1.6,.4,1) both}@keyframes pmP{0%{transform:scale(.4) rotate(-40deg)}100%{transform:none}}
.pm-card{display:flex;align-items:center;gap:13px;width:100%;text-align:left;border:0;background:none;padding:0}.pm-card .pm-m{width:58px;flex:none}.pm-card>span{flex:1;min-width:0}.pm-card b{display:block;font:700 16px Onest}.pm-card .pm-k{display:block;font-size:13px;margin-top:2px}.pm-card .pm-pp{width:44px;height:44px;border-radius:50%;background:#C2185B;color:#fff;display:grid;place-items:center;flex:none}
body.pm-live #v5pomo{display:none}
.pm-wk{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;height:112px;margin-top:12px}.pm-wk div{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;font-size:11.5px;color:var(--i2)}.pm-wk i{width:100%;max-width:34px;min-height:4px;border-radius:8px;background:var(--c2)}.pm-wk i.v{background:linear-gradient(#ffab4d,#ff8a1f)}.pm-wk .t{color:var(--i);font-weight:700}
@media (max-height:640px){.pm-hero:not(.sm) .pm-m{width:min(34vh,130px)}.pm-big{font-size:42px}.pm-row{padding:6px 0}.pm-a{margin-top:10px}}
@media (max-width:350px){.pm-st output{min-width:54px;font-size:14px}.pm-st button{width:40px}.pm-bar b{font-size:12px}}
@media (prefers-reduced-motion:reduce){.pm-r *,.pm-r{animation:none!important;transition:none!important}}`;
  const I = { play: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>', pause: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="4.5" width="4.6" height="15" rx="1.3"/><rect x="13.9" y="4.5" width="4.6" height="15" rx="1.3"/></svg>',
    x: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    on: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>', off: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' };
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const bar = document.createElement("div"); bar.className = "pm-r pm-bar"; bar.setAttribute("role", "timer");
  bar.innerHTML = `<button type="button" class="pm-hit" data-pm="open" aria-label="Открыть помодоро"></button>${mandarin()}<b></b><span class="pm-ln"><i></i></span><time></time><button type="button" class="pm-pp" data-pm="toggle"></button>`;
  const ov = document.createElement("div"); ov.className = "pm-r pm-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Помодоро");
  document.body.append(bar, ov);

  let view = null, evNow = null, armStop = 0, tgBack = null;
  const BR = ["Встань и разомнись", "Попей воды", "Посмотри вдаль, пусть отдохнут глаза", "Пройдись по комнате", "Открой окно на пару минут"];
  const top = (t) => `<div class="pm-t"><h2>${t}</h2><button type="button" class="pm-x" data-pm="close" aria-label="Закрыть">${I.x}</button></div>`;
  const step = (k, t, sub, suf) => { const c = S.cfg, l = LIM[k]; return `<div class="pm-row"><span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</span><span class="pm-st"><button type="button" data-st="${k}" data-d="-1" aria-label="${t}: меньше" ${c[k] <= l[0] ? "disabled" : ""}>−</button><output>${c[k]}${suf}</output><button type="button" data-st="${k}" data-d="1" aria-label="${t}: больше" ${c[k] >= l[1] ? "disabled" : ""}>+</button></span></div>`; };
  const after = (long, n) => { const a = []; for (let i = 1; i < n; i++) if (isLong(i) === long) a.push(i + "-го"); return a.length ? "После " + (a.length > 1 ? a.slice(0, -1).join(", ") + " и " + a[a.length - 1] : a[0]) + " подхода" : "Не понадобится"; };
  const dots = () => { const r = R(); let h = ""; for (let i = 1; i <= r.c.n; i++) h += `<i class="${i < r.i || (i === r.i && r.phase === "break") ? "ok" : i === r.i ? "cur" : ""}"></i>`; return `<div class="pm-d" aria-hidden="true">${h}</div>`; };
  const GO = `<div class="pm-go"><button type="button" data-go5="bank">Задания ФИПИ</button><button type="button" data-go5="cards">Карточки</button><button type="button" data-go5="study">Все разделы</button></div>`;
  function draw() {
    const r = R(), c = S.cfg; let h;
    if (view === "ev") {
      const e = evNow;
      if (e.t === "work") h = top(e.early ? "Закончили раньше" : "Подход " + e.i + " готов") + `<div class="pm-hero pm-pop br">${mandarin("full")}<p class="pm-k">${e.min ? e.min + " мин учёбы" : "Меньше минуты учёбы"}${e.ok ? ` · ${e.ok} ${pl(e.ok, "верный ответ", "верных ответа", "верных ответов")}` : ""}</p>${e.pay ? `<span class="pm-pay">+${e.pay} 🍊</span>` : ""}<p class="pm-ph" style="margin-top:14px">Перерыв ${e.br} мин</p><div class="pm-big" data-live="t"></div><p class="pm-k">${BR[(e.i + new Date().getDate()) % BR.length]}</p></div><div class="pm-a"><button type="button" class="pm-b gh" data-pm="skip">Пропустить</button><button type="button" class="pm-b" data-pm="close">Отдыхаю</button></div>`;
      else if (e.t === "break") h = top("Перерыв закончился") + `<div class="pm-hero pm-pop">${mandarin("empty")}<p class="pm-ph">Подход ${e.i} из ${e.n}</p><div class="pm-big" data-live="t"></div><p class="pm-k">Таймер ждёт тебя</p></div><div class="pm-a"><button type="button" class="pm-b" data-pm="next">${I.play}Начать подход</button></div>`;
      else h = top("Тренировка закончена") + `<div class="pm-hero pm-pop">${mandarin("full")}${e.pay ? `<span class="pm-pay">+${e.pay} 🍊 за последний</span>` : ""}<div class="pm-sum"><div><b>${e.n}</b><span>${pl(e.n, "подход", "подхода", "подходов")}</span></div><div><b>${e.min}</b><span>${pl(e.min, "минута", "минуты", "минут")}</span></div><div><b>${e.ok}</b><span>${pl(e.ok, "верный ответ", "верных ответа", "верных ответов")}</span></div></div></div><div class="pm-a"><button type="button" class="pm-b" data-pm="close">Готово</button></div>`;
    } else if (r) {
      const w = r.phase === "work";
      h = top("Помодоро") + `<div class="pm-hero${w ? "" : " br"}">${mandarin("live")}<p class="pm-ph">${w ? `Учёба · подход ${r.i} из ${r.c.n}` : "Перерыв"}${r.paused ? " · пауза" : ""}</p><div class="pm-big" data-live="t"></div>${dots()}<p class="pm-k" data-live="ok"></p></div>
        <div class="pm-a"><button type="button" class="pm-sq" data-pm="snd" aria-label="Звук" aria-pressed="${!!c.snd}">${c.snd ? I.on : I.off}</button><button type="button" class="pm-b" data-pm="toggle">${r.paused || r.wait ? I.play + (r.wait ? "Начать подход" : "Продолжить") : I.pause + "Пауза"}</button></div>
        <div class="pm-a" style="margin-top:8px"><button type="button" class="pm-b gh" data-pm="skip">${w ? "Закончить подход" : "Пропустить перерыв"}</button><button type="button" class="pm-b gh" data-pm="stop">${armStop ? "Точно остановить?" : "Остановить"}</button></div>${w ? GO : ""}`;
    } else {
      const L = S.log[dk()];
      h = top("Помодоро") + `<div class="pm-hero sm">${mandarin("full")}<span><b style="font:700 16px Onest">${hm(total(c))} с перерывами</b><p class="pm-k" style="margin-top:3px">За подход мандарин наливается по дольке, за перерыв ты его съедаешь${L && L.m ? `. Сегодня уже ${hm(L.m)}` : ""}</p></span></div>
        <div>${step("n", "Подходы", "", "")}${step("work", "Учёба", "", " мин")}${step("short", "Короткий перерыв", after(false, c.n), " мин")}${step("long", "Длинный перерыв", after(true, c.n), " мин")}</div>
        <div class="pm-a"><button type="button" class="pm-sq" data-pm="snd" aria-label="Звук" aria-pressed="${!!c.snd}">${c.snd ? I.on : I.off}</button><button type="button" class="pm-b" data-pm="start">${I.play}Начать</button></div>`;
    }
    const p = ov.querySelector(".pm-p"), y = p ? p.scrollTop : 0;
    if (p) { p.innerHTML = h; p.scrollTop = y; } else ov.innerHTML = `<button type="button" class="pm-sh" data-pm="close" tabindex="-1" aria-label="Закрыть"></button><div class="pm-p">${h}</div>`;
    live();
  }
  function live() {
    if (!view) return; const r = R();
    const t = ov.querySelector('[data-live="t"]'); if (t && r) { const v = mmss(left()); if (t.textContent !== v) t.textContent = v; }
    const o = ov.querySelector('[data-live="ok"]'); if (o && r) { const n = r.ok + (r.phase === "work" && !r.wait ? Math.max(0, right() - r.r0) : 0); o.textContent = r.phase === "break" ? BR[(r.i + new Date().getDate()) % BR.length] : n ? `${n} ${pl(n, "верный ответ", "верных ответа", "верных ответов")} за эту тренировку` : "Верные ответы посчитаются сами"; }
    fill(ov.querySelector(".pm-m.live"), level()); fill(ov.querySelector(".pm-m.full"), 1); fill(ov.querySelector(".pm-m.empty"), 0);
    const cur = ov.querySelector(".pm-d .cur"); if (cur && r) cur.style.setProperty("--w", Math.round((1 - left() / r.len) * 100) + "%");
  }
  function open(v) {
    const was = view; view = v || "main"; armStop = 0; if (!was) ov.innerHTML = ""; ov.classList.add("on"); draw();
    if (!was) try { const w = tgw(); if (w && w.BackButton && !w.BackButton.isVisible) { tgBack = close; w.BackButton.onClick(close); w.BackButton.show(); } } catch (e) {}
  }
  function close() {
    if (!view) return; view = null; evNow = null; ov.classList.remove("on"); ov.innerHTML = "";
    if (tgBack) { try { const w = tgw(); w.BackButton.offClick(close); w.BackButton.hide(); } catch (e) {} tgBack = null; }
  }
  function announce(ev) { evNow = ev; beep(ev.t); hap("success"); pe("pomo", ev.t); if (view !== "ev") ov.innerHTML = ""; if (!document.body.classList.contains("locked")) open("ev"); if (window.HB5 && ev.pay) window.HB5.refresh(); }

  let lastKey = "";
  function paint(force) {
    const r = R(), B = document.body.classList;
    B.toggle("pm-live", !!r); B.toggle("pm-bank", !!document.querySelector(".bk-ov"));
    B.toggle("pm-hide", !!document.querySelector(".anat-ov,.l3d-host,.chl-host,#v5 .player.on"));
    if (r) {
      const l = left(), work = r.phase === "work";
      bar.classList.toggle("br", !work); bar.querySelector("b").textContent = r.wait ? "Подход " + r.i : work ? "Учёба " + r.i + "/" + r.c.n : "Перерыв";
      bar.querySelector("time").textContent = mmss(l); bar.querySelector(".pm-ln i").style.width = (1 - l / r.len) * 100 + "%"; fill(bar.querySelector(".pm-m"), level());
      const k = r.paused || r.wait ? "play" : "pause", pp = bar.querySelector(".pm-pp"); if (pp.dataset.k !== k) { pp.dataset.k = k; pp.innerHTML = I[k]; pp.setAttribute("aria-label", k === "play" ? "Продолжить" : "Пауза"); }
    }
    live();
    const key = r ? [r.phase, r.i, r.paused, r.wait, mmss(left())].join() : "0" + JSON.stringify(S.log[dk()] || 0);
    if (force || key !== lastKey) { lastKey = key; card(force); }
    if (force && view === "main") draw();
  }
  /* карточка на главной и неделя в «Прогрессе» */
  function card(force) {
    const el = document.getElementById("v5pomo"), r = R(), L = S.log[dk()];
    if (el) {
      if (!el.firstChild || force) { el.classList.add("pm-r"); el.innerHTML = `<button type="button" class="pm-card" data-pm="open">${mandarin()}<span><b></b><span class="pm-k"></span></span><span class="pm-pp" aria-hidden="true">${I.play}</span></button>`; }
      el.querySelector("b").textContent = r ? (r.wait ? `Подход ${r.i} ждёт` : r.phase === "work" ? `Подход ${r.i} из ${r.c.n}` : "Перерыв") : "Помодоро";
      el.querySelector(".pm-k").textContent = r ? (r.paused ? "Пауза · осталось " : "Осталось ") + mmss(left()) : `${S.cfg.n} ${pl(S.cfg.n, "подход", "подхода", "подходов")} по ${S.cfg.work} минут${L && L.m ? ` · сегодня ${hm(L.m)}` : ""}`;
      fill(el.querySelector(".pm-m"), level());
    }
    const w = document.getElementById("v5focus");
    if (w && (force || !w.firstChild)) {
      const d = new Date(), D = []; d.setDate(d.getDate() - 6); for (let i = 0; i < 7; i++) { D.push([["вс", "пн", "вт", "ср", "чт", "пт", "сб"][d.getDay()], (S.log[dk(d)] || {}).m || 0]); d.setDate(d.getDate() + 1); }
      const mx = Math.max(60, ...D.map((x) => x[1])), sum = D.reduce((a, x) => a + x[1], 0);
      w.classList.add("pm-r"); w.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b>Помодоро за неделю</b><span class="pm-k">${sum ? hm(sum) : "пока пусто"}</span></div><div class="pm-wk">${D.map((x, i) => `<div class="${i === 6 ? "t" : ""}"><span>${x[1] || ""}</span><i class="${x[1] ? "v" : ""}" style="height:${Math.round(x[1] / mx * 66)}px"></i><span>${x[0]}</span></div>`).join("")}</div>${sum ? "" : `<div class="pm-a" style="margin-top:12px"><button type="button" class="pm-b gh" data-pm="open">Начать первый подход</button></div>`}`;
    }
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-st]"); if (s && ov.contains(s)) { const k = s.dataset.st, l = LIM[k]; S.cfg[k] = Math.max(l[0], Math.min(l[1], S.cfg[k] + l[2] * +s.dataset.d)); save(); hap("sel"); const d = s.dataset.d; draw(); const b = ov.querySelector(`[data-st="${k}"][data-d="${d}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); card(true); return; }
    const g = e.target.closest("[data-go5]"); if (g && ov.contains(g)) { const k = g.dataset.go5; close(); if (k === "bank") { if (!document.querySelector(".bk-ov") && window.hbOpenBank) { let l = null; try { l = JSON.parse(localStorage.getItem("hb.bank.last")); } catch (er) {} window.hbOpenBank(l ? l.s : "chem", "pomo", l ? l.l : undefined); } } else { try { window.HB_BANK && window.HB_BANK.close(); } catch (er) {} window.HB5 && window.HB5.show(k); } paint(); return; }
    const b = e.target.closest("[data-pm]"); if (!b) return; const a = b.dataset.pm;
    if (a === "open") { audioUnlock(); open(); }
    else if (a === "close") close();
    else if (a === "start") start();
    else if (a === "next") { close(); if (R() && R().wait) toggle(); }
    else if (a === "toggle") { toggle(); }
    else if (a === "snd") { S.cfg.snd = S.cfg.snd ? 0 : 1; save(); audioUnlock(); beep("go"); draw(); }
    else if (a === "skip") { const r = R(); if (!r) return close(); audioUnlock(); if (r.wait) return toggle(); const ev = advance(Date.now(), true); if (ev.t === "break") { close(); toggle(); } else { announce(ev); paint(true); } }
    else if (a === "stop") { if (!armStop) { armStop = 1; draw(); setTimeout(() => { if (armStop) { armStop = 0; if (view === "main") draw(); } }, 3000); return; }
      const r = R(); if (r && r.phase === "work" && !r.wait) { const m = Math.floor((r.len - left()) / 60000); if (m > 0) dayLog().m += m; } S.run = null; armStop = 0; save(); hap("warning"); close(); paint(true); window.HB5 && window.HB5.refresh(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && view) close(); });

  /* ── свернули Телеграм: бот напишет, когда фаза закончится ── */
  let sent = false;
  function remote(on) {
    if (!window.hbPm) return; const r = R();
    if (on && r && !r.paused && !r.wait) { const a = Math.round(r.end / 1000), last = r.phase === "work" && r.i >= r.c.n, b = r.phase === "work" && !last ? a + lenOf("break", r.i, r.c) / 1000 : 0; sent = true; window.hbPm({ a, b, k: last ? "all" : r.phase }); }
    else if (!on && sent) { sent = false; window.hbPm({ a: 0 }); }
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) remote(true); else { remote(false); tick(); paint(true); } });
  setInterval(tick, 500);
  window.HBPM = { open: () => open(), paint: () => paint(true), start };
  tick(); paint(true);
})();
