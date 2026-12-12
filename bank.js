/* v4.28 — Банк ФИПИ: реальные задания открытого банка ФИПИ по линиям КИМ.
   Часть 1 — ответ проверяется сразу (ответы подтверждены кнопкой «Ответить» на сайте ФИПИ).
   Часть 2 — эталонное решение и самооценка. Данные: bank/chem.json, bank/bio.json. */
(() => {
  const V = "4280";
  const css = `
.bk-ov{position:fixed;inset:0;z-index:3000;background:var(--bg);color:var(--ink);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.bk-in{max-width:760px;margin:0 auto;padding:calc(var(--tg-top,0px) + 12px) 14px calc(var(--tg-bottom,0px) + 28px)}
.bk-top{display:flex;align-items:center;gap:8px;margin:0 0 10px;flex-wrap:wrap}
.bk-back{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px;padding:9px 12px;font:600 14px/1 var(--font-body);cursor:pointer}
.bk-sw{display:flex;gap:4px;margin-left:auto;background:var(--surface-2);border-radius:12px;padding:3px}
.bk-sw button{border:0;background:transparent;color:var(--ink-2);border-radius:9px;padding:7px 11px;font:600 13px/1 var(--font-body);cursor:pointer}
.bk-sw button[aria-pressed=true]{background:var(--accent);color:var(--on-accent,#fff)}
.bk-h{margin:2px 0 4px;font:700 22px/1.15 var(--font-display)}
.bk-sub{margin:0 0 14px;font-size:13.5px;line-height:1.45;color:var(--ink-2)}
.bk-sec{margin:18px 0 8px;font:700 13px/1.2 var(--font-body);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.bk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.bk-ln{position:relative;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:10px 10px 9px;text-align:left;cursor:pointer;font:inherit;min-height:66px}
.bk-ln b{display:block;font:700 18px/1 var(--font-display)}
.bk-ln small{display:block;margin-top:6px;font-size:11.5px;color:var(--ink-2)}
.bk-ln i{position:absolute;left:10px;right:10px;bottom:6px;height:3px;border-radius:3px;background:var(--surface-2);overflow:hidden}
.bk-ln i s{display:block;height:100%;background:var(--ok);text-decoration:none}
.bk-ln.done{border-color:var(--ok)}
.bk-bar{display:flex;align-items:center;gap:8px;margin:4px 0 10px;flex-wrap:wrap}
.bk-bar b{font:700 17px/1.2 var(--font-display)}
.bk-bar span{font:600 12.5px/1 var(--font-mono);color:var(--ink-2);margin-left:auto}
.bk-dots{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 12px}
.bk-dots button{width:26px;height:26px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:600 11px/1 var(--font-mono);cursor:pointer;padding:0}
.bk-dots button.ok{background:var(--ok-soft);border-color:var(--ok);color:var(--ink)}
.bk-dots button.no{background:var(--bad-soft);border-color:var(--bad);color:var(--ink)}
.bk-dots button.cur{outline:2px solid var(--accent);outline-offset:1px}
.bk-card{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px;margin:0 0 12px;overflow-x:auto}
.bk-grp{background:var(--surface-2);border-radius:14px;padding:10px 12px;margin:0 0 10px;font-size:14px;line-height:1.5}
.bk-q{font-size:15px;line-height:1.55}
.bk-q p,.bk-grp p{margin:0 0 6px}
.bk-q table,.bk-grp table{border-collapse:collapse;max-width:100%}
.bk-q td,.bk-grp td{padding:2px 5px;vertical-align:top}
.bk-q img,.bk-grp img{display:block;max-width:100%;height:auto;margin:8px auto;background:#fff;border-radius:8px;padding:4px}
.bk-q math,.bk-grp math{font-size:1.05em}
.bk-old{display:inline-block;margin:0 0 8px;padding:4px 8px;border-radius:8px;background:var(--surface-2);font-size:12px;color:var(--ink-2)}
.bk-ans{display:flex;gap:8px;margin-top:12px}
.bk-ans input{flex:1;min-width:0;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface-2);color:var(--ink);font:600 17px/1.1 var(--font-mono);letter-spacing:.05em}
.bk-ans input:focus{outline:none;border-color:var(--accent)}
.bk-btn{border:0;border-radius:12px;padding:12px 16px;background:var(--accent);color:var(--on-accent,#fff);font:700 15px/1 var(--font-body);cursor:pointer}
.bk-btn.gh{background:var(--surface-2);color:var(--ink);border:1px solid var(--line)}
.bk-res{margin-top:12px;padding:12px;border-radius:14px;font-size:14.5px;line-height:1.5}
.bk-res.ok{background:var(--ok-soft);border:1px solid var(--ok)}
.bk-res.no{background:var(--bad-soft);border:1px solid var(--bad)}
.bk-res b{display:block;margin-bottom:4px;font-size:15.5px}
.bk-res code{font:700 15px/1 var(--font-mono);letter-spacing:.04em}
.bk-sol{white-space:pre-wrap;margin-top:12px;padding:12px;border-radius:14px;background:var(--surface-2);font-size:14px;line-height:1.55}
.bk-sol em{display:block;margin-top:8px;font-style:normal;color:var(--ink-2)}
.bk-self{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.bk-nav{display:flex;gap:8px;justify-content:space-between;margin-top:4px}
.bk-nav .bk-btn{flex:1}
.bk-src{margin:14px 0 0;font-size:12px;color:var(--ink-2);line-height:1.45}
.bk-load{padding:40px 0;text-align:center;color:var(--ink-2)}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const KEY = "hb.bank.v1";
  const prog = (() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } })();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prog));
      const n = JSON.parse(localStorage.getItem("hb.bank.n") || "{}") || {};
      Object.keys(DATA).forEach((k) => { n[k] = Object.values(DATA[k].lines).reduce((c, l) => c + solved(l), 0); });
      localStorage.setItem("hb.bank.n", JSON.stringify(n));
      /* v5.0: по номерам — решено / всего / ошибок, для главной и «Прогресса» */
      const L = JSON.parse(localStorage.getItem("hb.bank.l") || "{}") || {};
      Object.keys(DATA).forEach((k) => { const o = {}; Object.keys(DATA[k].lines).forEach((ln) => { const list = DATA[k].lines[ln]; o[ln] = [solved(list), list.length, list.filter((t) => prog[t.i] === 0 || prog[t.i] === 4).length]; }); L[k] = o; });
      localStorage.setItem("hb.bank.l", JSON.stringify(L));
    } catch (e) {}
  };
  const DATA = {}, LOAD = {};
  const SUBJ = { chem: "Химия", bio: "Биология" };
  const P2 = { chem: 29, bio: 23 };
  let ov = null, S = { subj: "chem", line: null, idx: 0 };
  const hap = (t) => { try { const h = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.HapticFeedback; if (h) t === "sel" ? h.selectionChanged() : h.notificationOccurred(t); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function load(subj) {
    if (DATA[subj]) return Promise.resolve(DATA[subj]);
    LOAD[subj] = LOAD[subj] || fetch(`bank/${subj}.json?v=${V}`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => (DATA[subj] = d)).catch((e) => { LOAD[subj] = null; throw e; });
    return LOAD[subj];
  }
  const norm = (s) => String(s || "").toLowerCase().replace(/ё/g, "е").replace(/,/g, ".").replace(/[\s:;]+/g, "").replace(/%$/, "").replace(/\.$/, "");
  function check(t, v) {
    const a = norm(t.a), u = norm(v);
    if (!u) return null;
    if (u === a) return true;
    if (t.k === "set" && /^\d+$/.test(u)) return [...u].sort().join("") === [...a].sort().join("");
    const na = parseFloat(a), nu = parseFloat(u);
    if (/^-?\d+(\.\d+)?$/.test(a) && /^-?\d+(\.\d+)?$/.test(u)) return Math.abs(na - nu) < 1e-9;
    return false;
  }
  const lines = (subj) => Object.keys(DATA[subj].lines).map(Number).sort((a, b) => a - b);
  const solved = (list) => list.filter((t) => prog[t.i] === 1 || prog[t.i] === 3).length;
  function shell(inner) {
    ov.innerHTML = `<div class="bk-in">${inner}</div>`;
    ov.scrollTop = 0;
  }
  function home() {
    const subj = S.subj, d = DATA[subj];
    const ls = lines(subj), p1 = ls.filter((l) => l < P2[subj]), p2 = ls.filter((l) => l >= P2[subj]);
    const total = ls.reduce((n, l) => n + d.lines[l].length, 0);
    const tile = (l) => { const list = d.lines[l], s = solved(list), n = list.length; return `<button type="button" class="bk-ln${s === n ? " done" : ""}" data-ln="${l}"><b>№${l}</b><small>${s} из ${n}</small><i><s style="width:${Math.round(s / n * 100)}%"></s></i></button>`; };
    shell(`
      <div class="bk-top"><button type="button" class="bk-back" data-bk="close">← Назад</button>
        <div class="bk-sw" role="group" aria-label="Предмет">${Object.keys(SUBJ).map((k) => `<button type="button" data-sj="${k}" aria-pressed="${k === subj}">${SUBJ[k]}</button>`).join("")}</div></div>
      <h2 class="bk-h">Банк ФИПИ · ${SUBJ[subj]}</h2>
      <p class="bk-sub">${total} реальных заданий из открытого банка ФИПИ — по номерам ЕГЭ. В первой части ответ проверяется сразу: каждый ответ подтверждён проверкой на сайте ФИПИ. Во второй части — эталонное решение по критериям.</p>
      <div class="bk-sec">Часть 1 · краткий ответ</div><div class="bk-grid">${p1.map(tile).join("")}</div>
      <div class="bk-sec">Часть 2 · развёрнутый ответ</div><div class="bk-grid">${p2.map(tile).join("")}</div>
      <p class="bk-src">Условия заданий и рисунки — из открытого банка заданий ФИПИ (fipi.ru).</p>`);
  }
  function task() {
    const subj = S.subj, d = DATA[subj], list = d.lines[S.line], t = list[S.idx], p2 = t.k === "p2";
    const st = prog[t.i];
    const dots = list.map((x, i) => { const v = prog[x.i]; return `<button type="button" data-ix="${i}" class="${v === 1 || v === 3 ? "ok" : v === 0 || v === 4 ? "no" : ""}${i === S.idx ? " cur" : ""}">${i + 1}</button>`; }).join("");
    const digits = /^\d+$/.test(t.a);
    shell(`
      <div class="bk-top"><button type="button" class="bk-back" data-bk="home">← Номера</button></div>
      <div class="bk-bar"><b>${SUBJ[subj]} · задание ${S.line}</b><span>${S.idx + 1} / ${list.length} · решено ${solved(list)}</span></div>
      <div class="bk-dots">${dots}</div>
      <div class="bk-card">
        ${t.o ? '<span class="bk-old">Формат прошлых лет</span>' : ""}
        ${t.g && d.groups[t.g] ? `<div class="bk-grp">${d.groups[t.g]}</div>` : ""}
        <div class="bk-q">${t.h}</div>
        ${p2 ? `<div class="bk-ans"><button type="button" class="bk-btn" data-bk="sol">Показать решение</button></div><div id="bk-out"></div>`
             : `<form class="bk-ans" data-bk="form" autocomplete="off" novalidate><input id="bk-in" ${digits ? 'inputmode="numeric"' : 'inputmode="text"'} placeholder="Ответ" aria-label="Ответ" enterkeyhint="done"><button type="submit" class="bk-btn">Ответить</button></form><div id="bk-out"></div>`}
      </div>
      <div class="bk-nav"><button type="button" class="bk-btn gh" data-bk="prev"${S.idx ? "" : " disabled"}>← Назад</button><button type="button" class="bk-btn gh" data-bk="next">${S.idx < list.length - 1 ? "Дальше →" : "К номерам"}</button></div>`);
    if (p2 && (st === 3 || st === 4)) showSol(t, true);
  }
  function showSol(t, again) {
    const out = ov.querySelector("#bk-out"); if (!out) return;
    out.innerHTML = `<div class="bk-sol">${esc(t.a)}${t.e ? `<em>${esc(t.e)}</em>` : ""}</div>
      <div class="bk-self"><button type="button" class="bk-btn${prog[t.i] === 3 ? "" : " gh"}" data-self="3">Решил так же</button><button type="button" class="bk-btn${prog[t.i] === 4 ? "" : " gh"}" data-self="4">Есть ошибки</button></div>`;
    const b = ov.querySelector('[data-bk="sol"]'); if (b) b.remove();
    if (!again) hap("sel");
  }
  function answer(t, v) {
    const r = check(t, v), out = ov.querySelector("#bk-out");
    if (r === null) { out.innerHTML = '<div class="bk-res no"><b>Впиши ответ</b>Цифрами без пробелов и запятых, как в бланке ЕГЭ.</div>'; return; }
    if (prog[t.i] !== 1) { prog[t.i] = r ? 1 : 0; save(); if (r) { try { window.hbRight && window.hbRight("bank", null, "bank:" + t.i); } catch (e) {} } }
    out.innerHTML = r
      ? `<div class="bk-res ok"><b>✓ Верно</b>${t.e ? esc(t.e) : ""}</div>`
      : `<div class="bk-res no"><b>✗ Неверно</b>Правильный ответ: <code>${esc(t.a.replace(".", ","))}</code>${t.e ? `<br>${esc(t.e)}` : ""}</div>`;
    hap(r ? "success" : "error");
    const list = DATA[S.subj].lines[S.line], dot = ov.querySelector(`[data-ix="${S.idx}"]`);
    if (dot) { dot.classList.toggle("ok", prog[t.i] === 1); dot.classList.toggle("no", prog[t.i] === 0); }
    const bar = ov.querySelector(".bk-bar span"); if (bar) bar.textContent = `${S.idx + 1} / ${list.length} · решено ${solved(list)}`;
  }
  function render() {
    if (!ov) return;
    if (!DATA[S.subj]) {
      shell(`<div class="bk-top"><button type="button" class="bk-back" data-bk="close">← Назад</button></div><div class="bk-load">Загружаю задания…</div>`);
      load(S.subj).then(() => { if (ov) render(); }, () => { if (ov) shell(`<div class="bk-top"><button type="button" class="bk-back" data-bk="close">← Назад</button></div><div class="bk-load">Не получилось загрузить задания. Проверь интернет и открой ещё раз.</div>`); });
      return;
    }
    if (S.line == null) home(); else task();
  }
  function onClick(e) {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    const a = b.dataset.bk;
    if (a === "close") return close();
    if (a === "home") { S.line = null; return render(); }
    if (b.dataset.sj) { S.subj = b.dataset.sj; S.line = null; hap("sel"); return render(); }
    if (b.dataset.ln) { const l = +b.dataset.ln, list = DATA[S.subj].lines[l]; S.line = l; try { localStorage.setItem("hb.bank.last", JSON.stringify({ s: S.subj, l })); } catch (e) {} const f = list.findIndex((t) => prog[t.i] == null); S.idx = f < 0 ? 0 : f; return render(); }
    if (b.dataset.ix) { S.idx = +b.dataset.ix; return render(); }
    const list = S.line != null && DATA[S.subj].lines[S.line];
    if (a === "prev") { S.idx = Math.max(0, S.idx - 1); return render(); }
    if (a === "next") { if (S.idx < list.length - 1) { S.idx++; return render(); } S.line = null; return render(); }
    if (a === "sol") return showSol(list[S.idx]);
    if (b.dataset.self) { const t = list[S.idx], was = prog[t.i]; prog[t.i] = +b.dataset.self; save(); if (prog[t.i] === 3 && was !== 3) { try { window.hbRight && window.hbRight("bank", null, "bank:" + t.i); } catch (e) {} } hap(prog[t.i] === 3 ? "success" : "warning"); return task(); }
  }
  function onSubmit(e) {
    if (!e.target.matches('[data-bk="form"]')) return;
    e.preventDefault();
    const inp = ov.querySelector("#bk-in"), t = DATA[S.subj].lines[S.line][S.idx];
    answer(t, inp.value); inp.blur();
  }
  let tgBack = null;
  function open(subj, line) {
    if (ov) return;
    try { if (line) localStorage.setItem("hb.bank.last", JSON.stringify({ s: subj === "bio" ? "bio" : "chem", l: +line })); } catch (e) {}
    S = { subj: subj === "bio" ? "bio" : "chem", line: line || null, idx: 0 };
    ov = document.createElement("div"); ov.className = "bk-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Банк ФИПИ");
    ov.addEventListener("click", onClick); ov.addEventListener("submit", onSubmit);
    document.body.appendChild(ov); document.body.style.overflow = "hidden";
    try { const w = window.Telegram && window.Telegram.WebApp; if (w && w.BackButton) { tgBack = () => { if (S.line != null) { S.line = null; render(); } else close(); }; w.BackButton.onClick(tgBack); w.BackButton.show(); } } catch (e) {}
    render();
  }
  function close() {
    if (!ov) return; ov.remove(); ov = null; document.body.style.overflow = "";
    try { const w = window.Telegram && window.Telegram.WebApp; if (w && w.BackButton && tgBack) { w.BackButton.offClick(tgBack); w.BackButton.hide(); } } catch (e) {}
    tgBack = null;
    if (typeof window.hbBankClosed === "function") window.hbBankClosed();
  }
  window.HB_BANK = { open, close, check, norm, _prog: prog };
})();
