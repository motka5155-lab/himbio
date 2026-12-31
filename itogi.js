/* Химбио 5.3 — «Итоги года»: слайды только из настоящих данных ученика, картинка для сторис.
   Наружу: window.HBYEAR { on, ok, open, banner }. Показываем с 22 декабря по 10 января. */
(function () {
  "use strict";
  if (window.HBYEAR) return;
  const now = new Date(), Y = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const ON = (now.getMonth() === 11 && now.getDate() >= 22) || (now.getMonth() === 0 && now.getDate() <= 10);
  const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
  const nf = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const tgw = () => (window.Telegram && window.Telegram.WebApp) || null;
  const RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pe = (a, b) => { try { window.hbPE && window.hbPE(a, b); } catch (e) {} };
  const BOT = "t.me/Matveri_himbio_bot";

  /* день прихода и место в первых сотнях приносит ссылка бота (yf, yn), в самом тренажёре этого не узнать */
  const REG = (() => { let r = J("hb.yr.v1", {}) || {}; try { const q = new URLSearchParams(location.search), f = q.get("yf"), n = q.get("yn"); if (/^(e|20\d\d-\d\d-\d\d)$/.test(f || "")) { r = { f, n: /^\d{3,6}$/.test(n || "") ? +n : 0 }; localStorage.setItem("hb.yr.v1", JSON.stringify(r)); } } catch (e) {} return r; })();
  const HAVE = [[886, "заданий ФИПИ"], [193, "карточки"], [295, "деталей тела"], [85, "реакций в пробирке"]];
  function stats() {
    const p = J("hb.v5.v1", {}) || {}, S = { name: /^[A-Za-zА-Яа-яЁё\- ]{2,20}$/.test(p.name || "") ? p.name : "" };
    const L = J("hb.bank.l", {}) || {}, lines = [];
    let s = 0;
    ["chem", "bio"].forEach((k) => Object.keys(L[k] || {}).forEach((n) => { const x = L[k][n] || []; s += +x[0] || 0; if ((+x[0] || 0) + (+x[2] || 0) > 0) lines.push({ k, n: +n, ok: +x[0] || 0, bad: +x[2] || 0 }); }));
    ((J("hb.var.v1", {}) || {}).hist || []).forEach((h) => { if (h && new Date(h.d).getFullYear() === Y) s += +h.ok || 0; });
    S.tasks = s;
    const best = lines.filter((x) => x.ok >= 3).sort((a, b) => b.ok - a.ok || a.bad - b.bad)[0];
    S.best = best || null; S.weak = lines.filter((x) => x.bad >= 2 && x !== best && x.bad >= x.ok).sort((a, b) => b.bad - a.bad)[0] || null;
    const days = (J("hb.days.v1", []) || []).filter((d) => +String(d).split("-")[0] === Y); S.set = new Set(days); S.days = S.set.size;
    const ts = [...S.set].map((d) => { const a = d.split("-"); return Date.UTC(+a[0], a[1] - 1, +a[2]) / 864e5; }).sort((a, b) => a - b);
    let run = 0, bst = 0; ts.forEach((t, i) => { run = i && t - ts[i - 1] === 1 ? run + 1 : 1; bst = Math.max(bst, run); }); S.streak = bst;
    S.cards = Object.keys((J("hb.cards.v1", {}) || {}).k || {}).length;
    const an = J("hb.anat.seen", []); S.anat = Array.isArray(an) ? an.length : 0; S.anatN = +localStorage.getItem("hb.anat.total") || 295;
    S.lab = Object.keys(J("hb.chl.col", {}) || {}).length;
    S.pomo = Object.entries((J("hb.v5.pomo", {}) || {}).log || {}).reduce((a, [d, v]) => a + (d.startsWith(Y + "-") ? +v.m || 0 : 0), 0);
    S.early = REG.f === "e"; S.first = REG.n || 0; S.with = 0;
    if (REG.f && !S.early && REG.f.startsWith(Y + "-")) { const a = REG.f.split("-"), e = now.getFullYear() === Y ? Date.UTC(Y, now.getMonth(), now.getDate()) : Date.UTC(Y, 11, 31); S.with = Math.max(0, Math.round((e - Date.UTC(+a[0], a[1] - 1, +a[2])) / 864e5) + 1); S.from = +a[2] + " " + ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"][a[1] - 1]; }
    S.top = [[S.tasks, pl(S.tasks, "верный ответ", "верных ответа", "верных ответов")], [S.streak > 1 ? S.streak : 0, pl(S.streak, "день подряд", "дня подряд", "дней подряд")], [S.days, pl(S.days, "день занятий", "дня занятий", "дней занятий")], [S.cards, pl(S.cards, "карточка в памяти", "карточки в памяти", "карточек в памяти")], [S.anat, pl(S.anat, "деталь тела", "детали тела", "деталей тела")], [S.lab, pl(S.lab, "реакция в пробирке", "реакции в пробирке", "реакций в пробирке")], [S.pomo, pl(S.pomo, "минута помодоро", "минуты помодоро", "минут помодоро")], [S.with > 2 ? S.with : 0, pl(S.with, "день в Химбио", "дня в Химбио", "дней в Химбио")]].filter((x) => x[0] > 0).slice(0, 4);
    S.few = S.top.length < 2;
    return S;
  }

  const css = `
.yr{position:fixed;inset:0;z-index:3350;background:#0b0f19;color:#fff;font-family:Onest,system-ui,sans-serif;line-height:1.35;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.yr *{box-sizing:border-box}.yr p{margin:0}.yr button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.yr-in{position:absolute;inset:0;margin:0 auto;max-width:520px;overflow:hidden;container-type:size}
@media (min-width:700px) and (min-height:700px){.yr-in{top:24px;bottom:24px;border-radius:32px}}
.yr-bars{position:absolute;top:calc(var(--tg-top,0px) + 14px);left:14px;right:14px;display:flex;gap:4px;z-index:5}.yr-bars i{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.35);overflow:hidden}.yr-bars b{display:block;height:100%;width:0;background:#fff}
.yr-x{position:absolute;top:calc(var(--tg-top,0px) + 26px);right:10px;z-index:7;width:46px;height:46px;background:none;border:0;color:#fff;display:grid;place-items:center}
.yr-l,.yr-r{position:absolute;top:0;bottom:0;z-index:4;border:0;background:none;padding:0}.yr-l{left:0;width:33%}.yr-r{right:0;width:67%}
.yr-s{position:absolute;inset:0;padding:calc(var(--tg-top,0px) + 84px) 24px calc(var(--tg-bottom,0px) + 40px);display:none;flex-direction:column;justify-content:center;font-size:clamp(16px,2.5cqh,20px)}
.yr-s.on{display:flex}.yr-s>*{position:relative}
.yr-mq{position:absolute!important;left:0;bottom:22px;white-space:nowrap;font:800 46px/1 Unbounded,sans-serif;opacity:.13;letter-spacing:-.02em;animation:yrM 40s linear infinite}.yr-mq.t{top:calc(var(--tg-top,0px) + 68px);bottom:auto;animation-direction:reverse}
@keyframes yrM{to{transform:translateX(-50%)}}
.yr-bl{position:absolute!important;border-radius:50%;animation:yrF 6s ease-in-out infinite alternate}@keyframes yrF{to{transform:translate(28px,-36px) scale(1.22)}}
.yr h2{margin:0;font:800 min(13.8cqw,72px)/1.02 Unbounded,sans-serif;letter-spacing:-.02em}
.yr-h{font:800 clamp(84px,min(30cqw,24cqh),150px)/1 Unbounded,sans-serif;letter-spacing:-.04em;font-variant-numeric:tabular-nums;white-space:nowrap}.yr-h.m{font-size:clamp(64px,min(22cqw,20cqh),112px)}.yr-h.sm{font-size:clamp(50px,min(17cqw,16cqh),84px)}
.yr-b{font-weight:700;font-size:1.15em}
.yr-s.on .ri{animation:yrR .7s cubic-bezier(.2,.8,.2,1) both}@keyframes yrR{from{opacity:0;transform:translateY(38px)}}
.yr-s.on .po{animation:yrP .8s cubic-bezier(.2,1.4,.3,1) both}@keyframes yrP{from{opacity:0;transform:scale(.4) rotate(-6deg)}}
.d1{animation-delay:.15s!important}.d2{animation-delay:.35s!important}.d3{animation-delay:.6s!important}
.yr-ra{position:absolute!important;inset:0;overflow:hidden}.yr-ra span{position:absolute;top:-40px;font:700 15px 'IBM Plex Mono',monospace;opacity:.34;animation:yrD linear infinite}@keyframes yrD{to{transform:translateY(110cqh) rotate(40deg)}}
.yr-or{width:min(68cqw,40cqh);aspect-ratio:1;margin:14px auto 18px}.yr-or i{position:absolute;inset:0;border:2.5px dashed rgba(255,255,255,.5);border-radius:50%;animation:yrS 9s linear infinite}.yr-or i b{position:absolute;top:-11px;left:calc(50% - 10px);width:20px;height:20px;border-radius:50%;background:#ffd54a}@keyframes yrS{to{transform:rotate(360deg)}}
.yr-or u{position:absolute;inset:23%;border-radius:50%;background:#fff;color:#177a4d;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 min(12cqw,8cqh)/1 Unbounded,sans-serif}.yr-or u small{font:700 13px Onest;margin-bottom:4px;color:#3c5a4c}
.yr-cal{display:flex;gap:18px;margin-top:20px}.yr-cal div{flex:1}.yr-cal span{display:block;font-weight:700;font-size:15px;margin-bottom:8px}.yr-cal p{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.yr-cal i{aspect-ratio:1;border-radius:30%;background:rgba(255,255,255,.16)}.yr-cal i.o{visibility:hidden}.yr-cal i.v{background:#ffd54a;animation:yrP .5s cubic-bezier(.2,1.5,.3,1) both}
.yr-ex{display:flex;flex-direction:column;gap:18px;margin-top:22px}.yr-ex div>span{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:7px}.yr-ex b{font:800 1.5em Unbounded,sans-serif;white-space:nowrap}.yr-ex em{display:block;height:14px;border-radius:14px;background:rgba(255,255,255,.22);overflow:hidden}.yr-ex em i{display:block;height:100%;border-radius:14px;background:#ffd54a;animation:yrW 1.2s .3s cubic-bezier(.2,.8,.2,1) both}@keyframes yrW{from{width:0}}
.yr-fin{justify-content:flex-start!important;padding-top:calc(var(--tg-top,0px) + 66px)!important;padding-bottom:calc(var(--tg-bottom,0px) + 18px)!important;align-items:center;text-align:center}.yr-fin h2{font-size:clamp(24px,min(8.4cqw,5.4cqh),42px)}
.yr-man{flex:1;min-height:90px;width:100%;margin:6px 0}.yr-man svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 14px 22px rgba(60,0,30,.28))}
.yr-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}.yr-g div{background:rgba(255,255,255,.17);border-radius:20px;padding:min(1.7cqh,14px) 8px}.yr-g div:last-child:nth-child(odd){grid-column:1/-1}.yr-g b{display:block;font:800 clamp(22px,min(7.6cqw,4.4cqh),36px)/1.1 Unbounded,sans-serif}.yr-g span{font-size:13.5px}
.yr-a{z-index:6;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.yr-a button{border:0;border-radius:17px;min-height:50px;padding:0 4px;white-space:nowrap;font:700 min(15px,4.3cqw) Onest;background:rgba(255,255,255,.2);color:#fff}.yr-a button:first-child{grid-column:1/-1;background:#fff;color:#17213A;font-size:16.5px;min-height:54px}.yr-a button:disabled{opacity:.7}
.yr button:focus-visible{outline:3px solid #ffd54a;outline-offset:-3px}
.yr-pv{position:absolute;inset:0;z-index:9;background:rgba(11,15,25,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:calc(var(--tg-top,0px) + 20px) 20px calc(var(--tg-bottom,0px) + 20px)}.yr-pv img{min-height:0;flex:0 1 auto;max-height:76cqh;max-width:100%;border-radius:22px;-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default}.yr-pv button{border:0;border-radius:16px;padding:14px 30px;font:700 16px Onest;background:#fff;color:#17213A}
#v5 .yb{position:relative;display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:24px;padding:16px 14px;margin:0 0 12px;cursor:pointer;text-align:left;color:#fff;overflow:hidden;background:linear-gradient(120deg,#5b2be0,#C2185B 58%,#e8590c);background-size:200% 200%;animation:yrB 7s ease-in-out infinite;box-shadow:0 12px 26px rgba(194,24,91,.26);font-family:Onest,sans-serif}@keyframes yrB{50%{background-position:100% 50%}}
#v5 .yb>i{font-style:normal;font-size:36px;animation:yrG 2.6s ease-in-out infinite}@keyframes yrG{0%,70%,100%{transform:none}76%{transform:rotate(-12deg) scale(1.12)}84%{transform:rotate(10deg) scale(1.12)}}#v5 .yb span{color:#fff;flex:1;min-width:0;font-size:13.5px}#v5 .yb b{color:#fff;display:block;font:800 17px/1.2 Unbounded,sans-serif;margin-bottom:3px}#v5 .yb u{color:#fff;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;text-decoration:none;font-weight:800;flex:none}
@container (max-height:430px){.yr-man{display:none}.yr-fin{justify-content:center!important}.yr-g{margin-top:8px;gap:6px}.yr-g div{padding:4px 8px}.yr-a{margin-top:8px}}@container (max-height:600px){.yr-g span{font-size:12px}.yr-a button{min-height:42px}.yr-a button:first-child{min-height:46px}.yr-cal{margin-top:10px}.yr-ex{gap:10px;margin-top:12px}}
@media (prefers-reduced-motion:reduce){.yr *,#v5 .yb,#v5 .yb *{animation:none!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  let S, el = null, i = 0, N = 0, t0 = 0, held = 0, raf = 0, blobP = null, back = false;
  const DUR = 5200, MQ = "МОЙ ГОД · ".repeat(16), MB = "ХИМИЯ · БИОЛОГИЯ · 2026 · ".replace("2026", Y).repeat(8);
  const mq = (t) => (t ? `<div class="yr-mq t" aria-hidden="true">${MQ}</div>` : "") + `<div class="yr-mq" aria-hidden="true">${MB}</div>`;
  const sl = (bg, h, c) => `<section class="yr-s ${c || ""}" style="background:${bg}">${h}</section>`;
  function month(m) {
    const n = new Date(Y, m + 1, 0).getDate(), off = (new Date(Y, m, 1).getDay() + 6) % 7; let h = "";
    for (let k = 0; k < off; k++) h += '<i class="o"></i>'; for (let d = 1; d <= n; d++) h += `<i${S.set.has(`${Y}-${m + 1}-${d}`) ? ` class="v" style="animation-delay:${(.3 + d * .02).toFixed(2)}s"` : ""}></i>`;
    return `<div><span>${["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"][m]}</span><p>${h}</p></div>`;
  }
  function slides() {
    const a = [];
    a.push(sl("#C2185B", `<div class="yr-bl" style="width:300px;height:300px;background:#e23b76;left:-90px;top:56%"></div><div class="yr-bl" style="width:220px;height:220px;background:#ffd54a;right:-70px;top:16%"></div>${mq(1)}<h2 class="ri"${S.name ? ` style="font-size:min(13.8cqw,72px,calc((100cqw - 48px)/${(.8 * (S.name.length + 1)).toFixed(1)}))"` : ""}>${S.name ? esc(S.name) + "," : "Твой"}</h2><h2 class="ri d1" style="color:#ffd54a">${S.name ? "твой " + Y : Y}</h2><h2 class="ri d2">в Химбио</h2>`));
    if (S.with > 2 || S.early) a.push(sl("#3a3fc0", `<div class="yr-bl" style="width:260px;height:260px;background:#5b63ea;right:-80px;bottom:8%"></div>${mq(1)}${S.early ? `<h2 class="ri" style="font-size:min(11.5cqw,60px)">С самых<br>первых недель</h2><p class="yr-b ri d1" style="margin-top:14px">Ты здесь дольше, чем бот считает дни</p>` : `<p class="yr-b ri">Ты в Химбио уже</p><div class="yr-h po d1" style="color:#ffd54a" data-n="${S.with}">${S.with}</div><p class="yr-b ri d2">${pl(S.with, "день", "дня", "дней")}, с ${S.from}</p>`}${S.first ? `<p class="ri d3" style="margin-top:16px">Ты среди первых ${nf(S.first)} человек в тренажёре</p>` : ""}`));
    if (S.tasks >= 3) { let r = ""; const w = ["24", "29", "32", "✓", "+1", "34", "28", "ОВР", "2n"]; for (let k = 0; k < 24; k++) r += `<span style="left:${(k * 37) % 96}%;animation-duration:${5 + (k * 7) % 5}s;animation-delay:-${(k * 13) % 9}s">${w[k % w.length]}</span>`;
      a.push(sl("#2b67b3", `${mq()}<div class="yr-ra" aria-hidden="true">${r}</div><p class="yr-b ri">Решено верно</p><div class="yr-h po d1${S.tasks > 9999 ? " sm" : S.tasks > 999 ? " m" : ""}" data-n="${S.tasks}">${nf(S.tasks)}</div><p class="yr-b ri d2">${pl(S.tasks, "задание ЕГЭ", "задания ЕГЭ", "заданий ЕГЭ")}</p>${S.tasks >= 34 ? `<p class="ri d3" style="margin-top:16px">Это как ${Math.floor(S.tasks / 34)} ${pl(Math.floor(S.tasks / 34), "полный вариант", "полных варианта", "полных вариантов")} по химии</p>` : ""}`)); }
    if (S.streak >= 2) a.push(sl("#d9560b", `<div class="yr-bl" style="width:270px;height:270px;background:#f58a2c;left:-60px;bottom:-40px"></div>${mq(1)}<p class="yr-b ri">Самая длинная серия</p><div style="display:flex;align-items:center;gap:10px"><div class="yr-h po d1">${S.streak}</div><svg class="po d2" viewBox="0 0 100 130" width="96" height="125" aria-hidden="true"><path d="M50 4C54 34 92 48 92 84a42 42 0 0 1-84 0C8 62 24 54 28 34c10 6 14 14 14 24C52 46 54 26 50 4Z" fill="#fff"/><path d="M52 60c4 16 20 22 20 40a21 21 0 0 1-42 0c0-10 8-14 9-22 6 3 8 6 9 11 4-8 6-17 4-29Z" fill="#ffd54a"/></svg></div><p class="yr-b ri d2">${pl(S.streak, "день подряд", "дня подряд", "дней подряд")}</p>`));
    if (S.best) { const b = S.best, w = S.weak, nm = (x) => (x.k === "chem" ? "химии" : "биологии"); a.push(sl("#177a4d", `${mq()}<p class="yr-b ri">Твой номер года</p><div class="yr-or po d1"><i><b></b></i><u><small>№</small>${b.n}</u></div><p class="ri d2"><b>ЕГЭ по ${nm(b)}.</b> ${b.ok} ${pl(b.ok, "верный ответ", "верных ответа", "верных ответов")}${b.bad ? ` и ${b.bad} с ошибкой` : ", без ошибок"}.${w ? `<br>А номер ${w.n} по ${nm(w)} ещё сопротивляется` : ""}</p>`)); }
    if (S.days >= 2) { const ms = [...new Set([...S.set].map((d) => +d.split("-")[1] - 1))].sort((x, y) => y - x).slice(0, 2).sort((x, y) => x - y); a.push(sl("#5b2bb8", `${mq(1)}<p class="yr-b ri">Дней с занятиями</p><div class="yr-h m po d1" style="color:#ffd54a">${S.days}</div><div class="yr-cal ri d2">${ms.map(month).join("")}</div>`)); }
    const ex = [[S.cards, 193, "Карточки в памяти"], [S.anat, S.anatN, "Детали тела в 3D"], [S.lab, 85, "Реакции в пробирке"]].filter((x) => x[0] > 0);
    if (ex.length) a.push(sl("#0b6b78", `<div class="yr-bl" style="width:240px;height:240px;background:#12889a;right:-70px;top:12%"></div>${mq()}<h2 class="ri" style="font-size:clamp(32px,10.4cqw,52px)">Открыто<br>за год</h2><div class="yr-ex ri d1">${ex.map((x) => `<div><span>${x[2]}<b>${x[0]}</b></span><em><i style="width:${Math.max(4, Math.min(100, x[0] / x[1] * 100))}%"></i></em></div>`).join("")}</div>`));
    if (a.length < 5) a.push(sl(ex.length ? "#177a4d" : "#0b6b78", `<div class="yr-bl" style="width:240px;height:240px;background:#ffd54a;opacity:.5;left:-90px;top:10%"></div>${mq()}<h2 class="ri" style="font-size:clamp(32px,10.4cqw,52px)">Собрано<br>за ${Y}</h2><div class="yr-g ri d1" style="margin-top:22px">${HAVE.map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div><p class="ri d2" style="margin-top:18px">Всё это ждёт тебя в ${Y + 1}</p>`));
    const man = window.HB5 && window.HB5.man ? window.HB5.man().svg : "";
    a.push(sl("linear-gradient(165deg,#a5134c,#d42a5f 45%,#d9560b)", `<div class="yr-bl" style="width:260px;height:260px;background:#ffb547;right:-80px;top:14%;opacity:.35"></div><h2 class="ri">${S.name ? esc(S.name) + " · " : "Мой "}${Y}</h2><div class="yr-man po d1">${man}</div><div class="yr-g ri d2">${S.top.length ? S.top.map((x) => `<div><b>${nf(x[0])}</b><span>${x[1]}</span></div>`).join("") : HAVE.map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div><div class="yr-a ri d3"><button type="button" data-y="story">Поделиться в сторис</button><button type="button" data-y="friend">Отправить другу</button><button type="button" data-y="save">Сохранить</button></div>`, "yr-fin"));
    return a;
  }

  /* ── картинка 1080×1920 ── */
  const loadImg = (src) => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = src; });
  async function paint() {
    try { await Promise.all(["800 90px Unbounded", "600 40px Onest", "700 40px Onest"].map((f) => document.fonts.load(f, "Мой 2026"))); } catch (e) {}
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 500, 1920); g.addColorStop(0, "#a5134c"); g.addColorStop(.5, "#d42a5f"); g.addColorStop(1, "#e06a14"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    x.fillStyle = "rgba(255,181,71,.28)"; x.beginPath(); x.arc(980, 520, 340, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.07)"; x.beginPath(); x.arc(60, 1300, 380, 0, 7); x.fill();
    for (let k = 0; k < 70; k++) { x.fillStyle = `rgba(255,255,255,${.25 + (k * 7 % 5) / 12})`; x.beginPath(); x.arc((k * 197) % 1080, (k * 331) % 1900, 3 + (k * 5) % 6, 0, 7); x.fill(); }
    x.textAlign = "center"; x.fillStyle = "#fff";
    const fit = (t, max, size, w, fam) => { let z = size; do { x.font = `${w} ${z}px ${fam}`; z -= 4; } while (x.measureText(t).width > max && z > 24); };
    x.font = "700 40px Onest, sans-serif"; x.globalAlpha = .92; x.fillText("ИТОГИ ГОДА В ХИМБИО", 540, 270); x.globalAlpha = 1;
    const ttl = (S.name ? S.name + " · " : "Мой ") + Y; fit(ttl, 940, 104, 800, "Unbounded, sans-serif"); x.fillText(ttl, 540, 390);
    try { const m = window.HB5.man(), src = m.svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="1056" height="1200" ').replace(/(<svg[^>]*>)/, "$1" + m.defs); const im = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(src)); x.drawImage(im, 540 - 317, 440, 634, 720); } catch (e) {}
    const T = S.top.length ? S.top : HAVE, rows = Math.ceil(T.length / 2); T.forEach((v, k) => { const lone = T.length % 2 && k === T.length - 1, w = lone ? 920 : 450, px = lone ? 80 : 80 + (k % 2) * 470, py = 1200 + Math.floor(k / 2) * 178 + (rows < 2 ? 60 : 0);
      x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.roundRect ? x.roundRect(px, py, w, 160, 38) : x.rect(px, py, w, 160); x.fill(); x.fillStyle = "#fff"; fit(nf(v[0]), w - 60, 72, 800, "Unbounded, sans-serif"); x.fillText(nf(v[0]), px + w / 2, py + 82); fit(v[1], w - 40, 33, 600, "Onest, sans-serif"); x.fillText(v[1], px + w / 2, py + 130); });
    x.font = "800 38px Unbounded, sans-serif"; const bw = x.measureText(BOT).width + 80; x.fillStyle = "#fff"; x.beginPath(); x.roundRect ? x.roundRect(540 - bw / 2, 1590, bw, 88, 44) : x.rect(540 - bw / 2, 1590, bw, 88); x.fill(); x.fillStyle = "#C2185B"; x.fillText(BOT, 540, 1647);
    return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("blob"))), "image/jpeg", .88));
  }
  const blob = () => (blobP = blobP || paint().catch((e) => { blobP = null; throw e; }));
  let urlP = null;
  const upload = () => (urlP = urlP || (window.hbYc ? blob().then((b) => window.hbYc(b)) : Promise.reject(new Error("offline"))).catch((e) => { urlP = null; throw e; }));
  async function preview() { const b = await blob(), u = URL.createObjectURL(b), d = document.createElement("div"); d.className = "yr-pv"; d.innerHTML = `<img alt="Итоги года" src="${u}"><p>Зажми картинку, чтобы сохранить</p><button type="button" data-y="pv">Готово</button>`; el.querySelector(".yr-in").appendChild(d); }
  async function act(k, btn) {
    const w = tgw(), v = (n) => !!(w && w.isVersionAtLeast && w.isVersionAtLeast(n)), txt = btn.textContent; pe("year", k);
    if (k === "friend") { const t = S.top.length ? `Мои итоги ${Y} года в Химбио: ${S.top.slice(0, 2).map((x) => nf(x[0]) + " " + x[1]).join(", ")}. Посмотри свои` : `Мой ${Y} в Химбио. Посмотри свои итоги`, u = "https://t.me/share/url?url=" + encodeURIComponent("https://" + BOT + "?start=itogi") + "&text=" + encodeURIComponent(t); try { if (w && w.initData && w.openTelegramLink) return w.openTelegramLink(u); } catch (e) {} window.open(u, "_blank", "noopener"); return; }
    btn.disabled = true; btn.textContent = "Готовлю картинку…";
    try {
      if (k === "story") { if (v("7.8") && w.shareToStory) { const url = await upload(), prem = !!(w.initDataUnsafe && w.initDataUnsafe.user && w.initDataUnsafe.user.is_premium); w.shareToStory(url, Object.assign({ text: `Мой ${Y} в Химбио. Твои итоги: ${BOT}?start=itogi` }, prem ? { widget_link: { url: "https://" + BOT + "?start=itogi", name: "Мои итоги" } } : {})); }
        else { const f = new File([await blob()], `himbio-${Y}.jpg`, { type: "image/jpeg" }); if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f] }); else await preview(); } }
      else if (v("8.0") && w.downloadFile) { const url = await upload(); w.downloadFile({ url: url + "?dl=1", file_name: `himbio-${Y}.jpg` }); }
      else await preview();
    } catch (e) { if (!(e && e.name === "AbortError")) { try { await preview(); } catch (er) {} } }
    btn.disabled = false; btn.textContent = txt;
  }

  /* ── показ ── */
  function go(n) {
    if (n < 0) n = 0; if (n >= N) return close(); i = n; t0 = performance.now(); held = 0;
    el.querySelectorAll(".yr-s").forEach((s, k) => s.classList.toggle("on", k === i)); el.querySelectorAll(".yr-bars b").forEach((b, k) => (b.style.width = k < i || (k === i && i === N - 1) ? "100%" : "0"));
    const h = el.querySelector(".yr-s.on [data-n]"); if (h && !RM) { const v = +h.dataset.n, s = performance.now(), f = (t) => { if (!el || !h.isConnected) return; const p = Math.min(1, (t - s) / 1300); h.textContent = nf(Math.round(v * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
    if (i === N - 1) { blob().catch(() => {}); pe("year", "final"); }
  }
  function loop(t) { if (!el) return; raf = requestAnimationFrame(loop); if (i === N - 1 || document.hidden) { t0 = t; return; } if (held) { t0 += t - held; held = t; return; } const p = (t - t0) / DUR; if (p >= 1) go(i + 1); else { const b = el.querySelectorAll(".yr-bars b")[i]; if (b) b.style.width = Math.max(0, p * 100) + "%"; } }
  function open() {
    if (el) return; S = stats(); blobP = urlP = null;
    const a = slides(); N = a.length; el = document.createElement("div"); el.className = "yr"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Итоги года");
    el.innerHTML = `<div class="yr-in">${a.join("")}<div class="yr-bars" aria-hidden="true">${"<i><b></b></i>".repeat(N)}</div><button type="button" class="yr-l" data-y="prev" aria-label="Назад"></button><button type="button" class="yr-r" data-y="next" aria-label="Дальше"></button><button type="button" class="yr-x" data-y="close" aria-label="Закрыть"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg></button></div>`;
    document.body.appendChild(el); pe("year", "open");
    let down = 0; el.addEventListener("pointerdown", (e) => { if (e.target.closest(".yr-l,.yr-r")) { down = performance.now(); held = down; } });
    const up = () => { held = 0; }; el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("contextmenu", (e) => { if (!e.target.closest("img")) e.preventDefault(); });
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-y]"); if (!b) return; const k = b.dataset.y; if (k === "close") return close(); if (k === "pv") return b.closest(".yr-pv").remove(); if (k === "prev" || k === "next") { if (e.detail && performance.now() - down > 350) return; if (k === "next" && i === N - 1) return; return go(i + (k === "next" ? 1 : -1)); } act(k, b); });
    try { const w = tgw(); if (w && w.BackButton && !w.BackButton.isVisible) { w.BackButton.onClick(close); w.BackButton.show(); back = true; } } catch (e) {}
    go(0); raf = requestAnimationFrame(loop);
  }
  function close() { if (!el) return; cancelAnimationFrame(raf); el.remove(); el = null; if (back) { try { const w = tgw(); w.BackButton.offClick(close); w.BackButton.hide(); } catch (e) {} back = false; } }
  document.addEventListener("keydown", (e) => { if (!el) return; if (e.key === "Escape") close(); else if (e.key === "ArrowRight") i < N - 1 && go(i + 1); else if (e.key === "ArrowLeft") go(i - 1); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-year]")) open(); });
  window.HBYEAR = { on: ON, ok: () => ON, open, stats, banner: () => (ON ? `<button type="button" class="yb" data-year><i aria-hidden="true">🎁</i><span><b>Твой ${Y} в Химбио</b>Распакуй итоги года</span><u aria-hidden="true">→</u></button>` : "") };
})();
