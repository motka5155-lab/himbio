/* Химбио 5.0 — новая оболочка поверх тренажёра: нижнее меню, главная, учёба, 3D, прогресс, профиль.
   Старые разделы открываются как раньше (window.hbGo), банк ФИПИ — window.hbOpenBank, 3D — hbOpenChem / hbOpen3D / hbOpenAnat. */
(function () {
  "use strict";
  if (window.HB5) return;
  const P = {"o1": "<section class=\"scr nonav\" id=\"o1\">\n    <div class=\"dots\"></div>\n    <div class=\"q\">Как к тебе обращаться?</div>\n    <input class=\"name stag\" id=\"nameIn\" placeholder=\"Имя или ник\" enterkeyhint=\"next\" value=\"\" maxlength=\"20\" aria-label=\"Имя\" autocomplete=\"off\">\n    <div class=\"hello stag\" aria-hidden=\"true\">\n      <div class=\"bubble\" id=\"bubble\">Привет!</div>\n      <svg viewBox=\"-12 -8 186 186\" width=\"186\" height=\"186\" style=\"overflow:visible\">\n        <ellipse cx=\"80\" cy=\"128\" rx=\"46\" ry=\"36\" fill=\"#fff\" stroke=\"#cfe0ee\" stroke-width=\"3\"/>\n        <circle cx=\"80\" cy=\"66\" r=\"32\" fill=\"#fff\" stroke=\"#cfe0ee\" stroke-width=\"3\"/>\n        <circle cx=\"69\" cy=\"60\" r=\"4\" fill=\"#17213A\"/><circle cx=\"91\" cy=\"60\" r=\"4\" fill=\"#17213A\"/>\n        <path d=\"M80 68 l22 5 -22 4z\" fill=\"#ff8a3d\"/><path d=\"M68 80 q12 8 24 0\" stroke=\"#17213A\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\n        <path d=\"M48 92 q32 14 64 0\" stroke=\"#C2185B\" stroke-width=\"10\" fill=\"none\" stroke-linecap=\"round\"/>\n        <path d=\"M104 96 l10 24\" stroke=\"#C2185B\" stroke-width=\"10\" stroke-linecap=\"round\"/>\n        <path d=\"M54 44 q26 -46 52 0z\" fill=\"#C2185B\"/><circle cx=\"80\" cy=\"8\" r=\"8\" fill=\"#fff\" stroke=\"#cfe0ee\" stroke-width=\"2\"/>\n        <circle cx=\"80\" cy=\"118\" r=\"4\" fill=\"#17213A\"/><circle cx=\"80\" cy=\"136\" r=\"4\" fill=\"#17213A\"/>\n        <path d=\"M36 120 L14 104\" stroke=\"#8a6a4a\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n        <g class=\"wave\"><path d=\"M124 118 L148 90\" stroke=\"#8a6a4a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M148 90 l6 -8 M148 90 l9 -2\" stroke=\"#8a6a4a\" stroke-width=\"4\" stroke-linecap=\"round\"/></g>\n      </svg>\n    </div>\n    <div class=\"cta\"><button class=\"btn\" data-go=\"o2\">Дальше</button></div>\n  </section>", "o2": "<section class=\"scr nonav\" id=\"o2\">\n    <div class=\"dots\"></div>\n    <div class=\"q\">Кто ты?</div>\n    <div id=\"who\">\n      <button class=\"opt on stag\"><span class=\"em\">🎓</span><span><b>11 класс</b><span class=\"k\">ЕГЭ этой весной</span></span></button>\n      <button class=\"opt stag\"><span class=\"em\">📘</span><span><b>10 класс и младше</b><span class=\"k\">Готовлюсь заранее</span></span></button>\n      <button class=\"opt stag\"><span class=\"em\">👨‍👩‍👧</span><span><b>Я родитель</b><span class=\"k\">Хочу видеть, как готовится ребёнок</span></span></button>\n      <button class=\"opt stag\"><span class=\"em\">🧑‍🏫</span><span><b>Я репетитор</b><span class=\"k\">Дам тренажёр своим ученикам</span></span></button>\n    </div>\n    <div class=\"cta\"><button class=\"btn\" data-go=\"o3\">Дальше</button></div>\n  </section>", "o3": "<section class=\"scr nonav\" id=\"o3\">\n    <div class=\"dots\"></div>\n    <div class=\"q\">Что сдаёшь?</div><p class=\"k\" style=\"margin:-6px 0 12px\">Можно выбрать оба</p>\n    <div class=\"row\" id=\"subj\">\n      <button class=\"tile stag\" data-on=\"1\" style=\"min-height:min(300px,42vh);border:2px solid var(--acc);align-items:center;text-align:center;justify-content:center;gap:14px\">\n        <svg viewBox=\"0 0 80 80\" width=\"110\" height=\"110\"><path d=\"M30 8h20M34 8v20L16 62a8 8 0 0 0 7 12h34a8 8 0 0 0 7-12L46 28V8\" fill=\"none\" stroke=\"#C2185B\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M22 56h36l6 8a5 5 0 0 1-4 7H20a5 5 0 0 1-4-7z\" fill=\"#C2185B\" opacity=\".25\"/><circle cx=\"36\" cy=\"50\" r=\"3\" fill=\"#C2185B\"/><circle cx=\"46\" cy=\"44\" r=\"2\" fill=\"#C2185B\"/></svg>\n        <b>Химия</b></button>\n      <button class=\"tile stag\" data-on=\"0\" style=\"min-height:min(300px,42vh);border:2px solid transparent;align-items:center;text-align:center;justify-content:center;gap:14px\">\n        <svg viewBox=\"0 0 80 80\" width=\"110\" height=\"110\"><path d=\"M28 6c0 22 24 22 24 44s-24 22-24 24M52 6c0 22-24 22-24 44s24 22 24 24\" fill=\"none\" stroke=\"#2f80c9\" stroke-width=\"4\"/><path d=\"M31 18h18M33 30h14M31 62h18M33 50h14\" stroke=\"#2f80c9\" stroke-width=\"3\"/></svg>\n        <b>Биология</b></button>\n    </div>\n    <div class=\"cta\"><button class=\"btn\" data-go=\"o4\">Дальше</button></div>\n  </section>", "o4": "<section class=\"scr nonav\" id=\"o4\">\n    <div class=\"dots\"></div>\n    <div class=\"q\">На сколько баллов цель?</div>\n    <div class=\"card stag\" style=\"text-align:center;padding:44px 18px 30px\">\n      <div style=\"font:800 110px/1 Unbounded;color:var(--acc)\" id=\"goalN\">85</div>\n      <input type=\"range\" min=\"40\" max=\"100\" value=\"85\" class=\"slider\" id=\"goal\" aria-label=\"Цель\">\n      <div class=\"row k\" style=\"font-size:12px\"><span style=\"text-align:left\">40</span><span>70</span><span style=\"text-align:right\">100</span></div>\n    </div>\n    <div class=\"cta\"><button class=\"btn\" data-go=\"o5\">Дальше</button></div>\n  </section>", "o5": "<section class=\"scr nonav\" id=\"o5\">\n    <div class=\"dots\"></div>\n    <div class=\"q\">Как готовишься сейчас?</div>\n    <div id=\"how\">\n      <button class=\"opt on stag\"><span class=\"em\">💪</span><span><b>Сам</b><span class=\"k\">Книги, видео, сборники</span></span></button>\n      <button class=\"opt stag\"><span class=\"em\">👩‍🏫</span><span><b>С репетитором</b><span class=\"k\">Тренажёр — для домашки между уроками</span></span></button>\n      <button class=\"opt stag\"><span class=\"em\">💻</span><span><b>В онлайн-школе</b><span class=\"k\">Тренажёр — для практики и проверки</span></span></button>\n    </div>\n    <div class=\"cta\"><button class=\"btn\" data-v5done>Дальше</button></div>\n  </section>", "snow": "<svg class=\"snowman wiggle\" viewBox=\"0 0 90 100\" aria-hidden=\"true\">\n        <ellipse cx=\"45\" cy=\"78\" rx=\"26\" ry=\"20\" fill=\"#fff\" stroke=\"#cfe0ee\" stroke-width=\"2\"/>\n        <circle cx=\"45\" cy=\"44\" r=\"18\" fill=\"#fff\" stroke=\"#cfe0ee\" stroke-width=\"2\"/>\n        <circle cx=\"39\" cy=\"40\" r=\"2.3\" fill=\"#17213A\"/><circle cx=\"51\" cy=\"40\" r=\"2.3\" fill=\"#17213A\"/>\n        <path d=\"M45 45 l12 3 -12 2z\" fill=\"#ff8a3d\"/>\n        <path d=\"M27 55 q18 8 36 0\" stroke=\"#C2185B\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>\n        <path d=\"M60 56 l6 14\" stroke=\"#C2185B\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <path d=\"M30 28 q15 -26 30 0z\" fill=\"#C2185B\"/><circle cx=\"45\" cy=\"8\" r=\"5\" fill=\"#fff\" stroke=\"#cfe0ee\"/>\n      </svg>", "hills": "<div class=\"deco\" aria-hidden=\"true\">\n    <svg class=\"hills\" id=\"hills\" viewBox=\"0 0 400 220\" preserveAspectRatio=\"none\">\n      <path d=\"M0 120 Q60 70 130 105 T260 95 T400 110 V220 H0Z\" fill=\"var(--hill2)\"/>\n      <path d=\"M0 160 Q90 115 190 150 T400 140 V220 H0Z\" fill=\"var(--hill1)\"/>\n      <g fill=\"var(--hill2)\"><path d=\"M320 112 l12 -34 l12 34z\"/><path d=\"M326 94 l6 -22 l6 22z\"/><path d=\"M52 118 l10 -28 l10 28z\"/></g>\n    </svg>\n  </div>\n  <canvas class=\"snow\" id=\"snow\"></canvas>\n  <div class=\"topfade\"></div>\n  ", "player": "<div class=\"player\" id=\"player\">\n    <div class=\"pl-top\"><div><small id=\"plC\"></small><b id=\"plT\"></b></div><button class=\"back\" id=\"plX\">×</button></div>\n    <div class=\"pl-wrap\"><div class=\"pl-stage\" id=\"plStage\"><div class=\"pl-sc\" id=\"plScene\"></div><div class=\"pl-pause\" id=\"plPause\">▶</div></div></div>\n    <div class=\"pl-sub\" id=\"plSub\"></div>\n    <div class=\"pl-ctl\">\n      <div class=\"pl-seek\" id=\"plSeek\"><div class=\"pl-ticks\" id=\"plTicks\"></div><i id=\"plBar\"></i><span id=\"plKnob\"></span></div>\n      <div class=\"pl-btns\"><span class=\"pl-time\" id=\"plTime\">0:00 / 0:00</span><button id=\"plPrev\" aria-label=\"Назад\">⏮</button><button id=\"plPlay\" class=\"pp\" aria-label=\"Пауза\">⏸</button><button id=\"plNext\" aria-label=\"Вперёд\">⏭</button><button id=\"plRate\" aria-label=\"Скорость\">1×</button></div>\n    </div>\n  </div>\n\n", "nav": "<nav class=\"nav\" id=\"nav\">\n    <button data-go=\"home\" class=\"on\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 11l8-7 8 7v9h-5v-6H9v6H4z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>Главная</button>\n    <button data-go=\"study\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 5h7v15H4zM13 5h7v15h-7z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>Учёба</button>\n    <button data-go=\"d3\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>3D</button>\n    <button data-go=\"progress\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>Прогресс</button>\n    <button data-go=\"profile\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>Профиль</button>\n  </nav>", "d3": "<section class=\"scr\" id=\"d3\">\n    <div class=\"top\"><div class=\"h\">3D</div><span class=\"tag\">3 мира</span></div>\n    <button class=\"hub\" data-go=\"hub\" data-hub=\"0\" style=\"background:linear-gradient(135deg,#C2185B,#ef5a8f)\"><svg viewBox=\"0 0 120 120\"><path d=\"M48 14h24M52 14v30L30 92a12 12 0 0 0 10 16h40a12 12 0 0 0 10-16L68 44V14\" fill=\"rgba(255,255,255,.18)\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"56\" cy=\"84\" r=\"6\" fill=\"#fff\"/><circle cx=\"70\" cy=\"72\" r=\"4\" fill=\"#fff\"/></svg><b>Химическая лаборатория</b><span>Пробирки: задание 24, ОВР в трёх средах, пары</span><i>4 режима</i></button>\n    <button class=\"hub\" data-go=\"hub\" data-hub=\"1\" style=\"background:linear-gradient(135deg,#2f6fbf,#5aa9e6)\"><svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"44\" fill=\"rgba(255,255,255,.18)\" stroke=\"#fff\" stroke-width=\"4\"/><circle cx=\"62\" cy=\"58\" r=\"15\" fill=\"#fff\"/><circle cx=\"34\" cy=\"46\" r=\"6\" fill=\"#fff\" opacity=\".8\"/><ellipse cx=\"80\" cy=\"84\" rx=\"10\" ry=\"6\" fill=\"#fff\" opacity=\".8\"/></svg><b>Биология в 3D</b><span>Клетка, белки, ДНК, ферменты, деление, мембрана</span><i>12 тем</i></button>\n    <button class=\"hub\" data-go=\"hub\" data-hub=\"2\" style=\"background:linear-gradient(135deg,#1f9d64,#55c79a)\"><svg viewBox=\"0 0 120 120\"><path d=\"M60 100C30 80 14 62 14 42a22 22 0 0 1 46-10 22 22 0 0 1 46 10c0 20-16 38-46 58z\" fill=\"rgba(255,255,255,.18)\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M26 56h18l6-12 8 24 6-12h30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg><b>Анатомия 3D</b><span>Атлас, органы в разрезе, сердце с ЭКГ, «Угадай»</span><i>3 режима и 15 органов</i></button>\n  </section>", "icons": {"data-sj=\"chem\"><span class=\"ic\"": "<span class=\"ic\" style=\"background:rgba(194,24,91,.1)\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3\" fill=\"none\" stroke=\"#C2185B\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg></span>", "data-sj=\"bio\"><span class=\"ic\"": "<span class=\"ic\" style=\"background:var(--blueb)\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 2c0 7 8 7 8 14s-8 7-8 6M16 2c0 7-8 7-8 14s8 7 8 6\" fill=\"none\" stroke=\"#2f80c9\" stroke-width=\"2\"/></svg></span>", "data-go=\"repeat\"><span class=\"ic\"": "<span class=\"ic\" style=\"background:var(--warnb)\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 12a8 8 0 1 0 3-6.2M4 4v4h4\" fill=\"none\" stroke=\"#b86e00\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg></span>", "data-go=\"mock\"><span class=\"ic\"": "<span class=\"ic\" style=\"background:var(--okb)\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3\" fill=\"none\" stroke=\"#1f9d64\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg></span>"}, "atom": "<svg class=\"atom\" viewBox=\"-100 -100 200 200\" aria-hidden=\"true\">\n      <defs><radialGradient id=\"nuc\" cx=\"40%\" cy=\"35%\"><stop offset=\"0\" stop-color=\"#ff8fb4\"/><stop offset=\".6\" stop-color=\"#C2185B\"/><stop offset=\"1\" stop-color=\"#7a0f3a\"/></radialGradient>\n      <radialGradient id=\"glow\"><stop offset=\"0\" stop-color=\"#C2185B\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#C2185B\" stop-opacity=\"0\"/></radialGradient>\n      <radialGradient id=\"el\" cx=\"35%\" cy=\"35%\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".5\" stop-color=\"#5aa9e6\"/><stop offset=\"1\" stop-color=\"#2f6fbf\"/></radialGradient></defs>\n      <circle r=\"60\" fill=\"url(#glow)\" class=\"pulse\"/>\n      <g><animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0\" to=\"360\" dur=\"9s\" repeatCount=\"indefinite\"/><g transform=\"rotate(0)\"><ellipse rx=\"86\" ry=\"30\" fill=\"none\" stroke=\"#2f6fbf\" stroke-opacity=\".45\" stroke-width=\"2\"/><circle r=\"8\" fill=\"url(#el)\"><animateMotion dur=\"1.6s\" repeatCount=\"indefinite\" path=\"M86 0 A86 30 0 1 1 -86 0 A86 30 0 1 1 86 0\"/></circle></g></g>\n      <g><animateTransform attributeName=\"transform\" type=\"rotate\" from=\"360\" to=\"0\" dur=\"12s\" repeatCount=\"indefinite\"/><g transform=\"rotate(60)\"><ellipse rx=\"86\" ry=\"30\" fill=\"none\" stroke=\"#2f6fbf\" stroke-opacity=\".45\" stroke-width=\"2\"/><circle r=\"8\" fill=\"url(#el)\"><animateMotion dur=\"2.1s\" repeatCount=\"indefinite\" path=\"M-86 0 A86 30 0 1 1 86 0 A86 30 0 1 1 -86 0\"/></circle></g></g>\n      <g><animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0\" to=\"360\" dur=\"15s\" repeatCount=\"indefinite\"/><g transform=\"rotate(-60)\"><ellipse rx=\"86\" ry=\"30\" fill=\"none\" stroke=\"#2f6fbf\" stroke-opacity=\".45\" stroke-width=\"2\"/><circle r=\"8\" fill=\"url(#el)\"><animateMotion dur=\"1.8s\" repeatCount=\"indefinite\" path=\"M0 30 A86 30 0 1 1 0 -30 A86 30 0 1 1 0 30\"/></circle></g></g>\n      <g class=\"nucl\"><circle cx=\"-8\" cy=\"-6\" r=\"11\" fill=\"url(#nuc)\"/><circle cx=\"9\" cy=\"-4\" r=\"11\" fill=\"#8a9bb5\"/><circle cx=\"0\" cy=\"9\" r=\"11\" fill=\"url(#nuc)\"/><circle cx=\"-10\" cy=\"10\" r=\"10\" fill=\"#8a9bb5\"/><circle cx=\"10\" cy=\"11\" r=\"10\" fill=\"url(#nuc)\"/><circle cx=\"1\" cy=\"-14\" r=\"10\" fill=\"#8a9bb5\"/></g>\n    </svg>"};
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const tgw = () => (window.Telegram && window.Telegram.WebApp) || null;
  const hap = (t) => { try { const h = tgw() && tgw().HapticFeedback; if (h) t === "sel" ? h.selectionChanged() : t === "light" ? h.impactOccurred("light") : h.notificationOccurred(t); } catch (e) {} };
  const pe = (what, how) => { try { if (window.hbPE) window.hbPE(what, how); } catch (e) {} };

  /* ── данные ── */
  const now = new Date();
  const SEASON = (now.getMonth() === 11 && now.getDate() >= 13) || (now.getMonth() === 0 && now.getDate() <= 14);
  const prof = Object.assign({ name: "", who: 0, subj: ["chem"], score: 85, how: 0, done: 0 }, LS.get("hb.v5.v1", {}) || {});
  const saveProf = () => LS.set("hb.v5.v1", prof);
  if (!prof.name) { try { const u = tgw() && tgw().initDataUnsafe && tgw().initDataUnsafe.user; if (u && u.first_name) prof.name = String(u.first_name).slice(0, 20); } catch (e) {} }
  const okName = (v) => /^[A-Za-zА-Яа-яЁё\- ]{2,20}$/.test(v || "");
  const dayKey = (d) => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const daysSet = () => new Set(LS.get("hb.days.v1", []) || []);
  function streak() {
    const set = daysSet(), d = new Date(), today = set.has(dayKey(d));
    if (!today) d.setDate(d.getDate() - 1);
    let n = 0; while (set.has(dayKey(d)) && n < 400) { n++; d.setDate(d.getDate() - 1); }
    let best = 0, run = 0; const x = new Date(); x.setDate(x.getDate() - 60);
    for (let i = 0; i <= 60; i++) { if (set.has(dayKey(x))) { run++; best = Math.max(best, run); } else run = 0; x.setDate(x.getDate() + 1); }
    return { n, today, best: Math.max(best, n) };
  }
  const goalN = () => { const g = +LS.raw("hb.goal.v1"); return g === 5 || g === 10 || g === 20 ? g : 10; };
  const todayN = () => { const t = LS.get("hb.today.v1", {}) || {}; return t.d === dayKey(new Date()) ? +t.n || 0 : 0; };
  const plDays = (n) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? "день" : m >= 2 && m <= 4 && (h < 12 || h > 14) ? "дня" : "дней"; };
  const plTasks = (n) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? "задание" : m >= 2 && m <= 4 && (h < 12 || h > 14) ? "задания" : "заданий"; };
  /* банк: размеры номеров (как в bank/*.json), прогресс пишет bank.js в hb.bank.l */
  const BANK = {
    chem: { 1: 16, 2: 17, 3: 15, 4: 16, 5: 20, 6: 16, 7: 15, 8: 15, 9: 15, 10: 15, 11: 15, 12: 15, 13: 15, 14: 15, 16: 15, 17: 15, 18: 15, 19: 17, 20: 15, 21: 17, 22: 16, 23: 15, 24: 15, 25: 15, 26: 15, 27: 15, 28: 16, 29: 11, 30: 10, 31: 10, 32: 10, 33: 10, 34: 10 },
    bio: { 1: 15, 2: 15, 3: 16, 4: 15, 5: 16, 6: 15, 7: 15, 8: 15, 9: 16, 10: 15, 11: 15, 12: 15, 13: 15, 14: 15, 15: 15, 16: 15, 17: 17, 18: 15, 19: 17, 20: 15, 21: 16, 22: 16, 23: 12, 24: 11, 25: 10, 26: 10, 27: 10, 28: 12 },
  };
  const NL = { chem: 34, bio: 28 }, P2 = { chem: 29, bio: 23 }, SJ = { chem: "Химия", bio: "Биология" };
  const bl = (sj) => (LS.get("hb.bank.l", {}) || {})[sj] || {};
  function bankSum(sj) {
    const L = bl(sj); let s = 0, n = 0, w = 0;
    Object.keys(BANK[sj]).forEach((ln) => { const x = L[ln]; n += BANK[sj][ln]; if (x) { s += x[0]; w += x[2]; } });
    return { s, n, w };
  }

  /* ── разметка ── */
  const NAV_ON = ["home", "study", "d3", "progress", "profile"];
  const ONB = ["o1", "o2", "o3", "o4", "o5"];
  const root = document.createElement("div");
  root.id = "v5";
  root.innerHTML = `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs> <radialGradient id="snw" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef5fb"/><stop offset="1" stop-color="#cfe0f0"/></radialGradient> <linearGradient id="carrot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f08a24"/><stop offset="1" stop-color="#ffb45e"/></linearGradient> <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2456f"/><stop offset="1" stop-color="#b3164a"/></linearGradient> <linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a5e"/><stop offset="1" stop-color="#17213a"/></linearGradient> <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#f5b82e"/><stop offset="1" stop-color="#d48c12"/></linearGradient> <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f6ff"/><stop offset="1" stop-color="#7cc4f0"/></linearGradient> <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#cfe9fb" stop-opacity=".55"/></linearGradient> <linearGradient id="pinkl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7aa8"/><stop offset="1" stop-color="#c2185b"/></linearGradient> <linearGradient id="greenl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0a3"/><stop offset="1" stop-color="#1f9d64"/></linearGradient> <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f2"/></linearGradient> <pattern id="knit" width="5" height="6" patternUnits="userSpaceOnUse"><path d="M0 0 L2.5 3 L5 0 M0 3 L2.5 6 L5 3" stroke="rgba(0,0,0,.13)" stroke-width="1" fill="none"/></pattern> </defs></svg>${P.hills}
  <canvas class="snow" id="v5snow"></canvas>
  <div class="topfade"></div>
  <svg class="garland" viewBox="0 0 390 26" preserveAspectRatio="none" id="v5gar"></svg>
  ${P.o1}${P.o2}${P.o3}${P.o4}${P.o5}
  <section class="scr" id="home">
    <div class="top"><div class="h" id="v5hello"></div><button class="pill streak" data-streak type="button"></button></div>
    <div class="card" id="v5goal"></div>
    <div data-yban></div>
    <div class="card" id="v5pomo"></div>
    <div class="card" id="v5quests"></div>
    <div class="card" id="v5bankc"></div>
    <div class="row" style="margin-bottom:10px">
      <button class="tile" type="button" data-go="study" data-sj="chem">${P.icons['data-sj="chem"><span class="ic"']}<span><b>Химия</b><span class="k">34 номера ЕГЭ<br>3D-лаборатория</span></span></button>
      <button class="tile" type="button" data-go="study" data-sj="bio">${P.icons['data-sj="bio"><span class="ic"']}<span><b>Биология</b><span class="k">28 номеров ЕГЭ<br>3D и анатомия</span></span></button>
    </div>
    <div class="row" style="margin-bottom:16px">
      <button class="tile" type="button" data-go="progress">${P.icons['data-go="repeat"><span class="ic"']}<span><b>Мои ошибки</b><span class="k" id="v5errk"></span></span></button>
      <button class="tile" type="button" data-go="d3">${P.icons['data-go="mock"><span class="ic"'].replace(/#1f9d64/g, "#2f80c9").replace("var(--okb)", "var(--blueb)")}<span><b>3D</b><span class="k">Пробирки, клетка<br>и тело человека</span></span></button>
    </div>
    <div id="v5shorts"><b style="font-size:16px;margin:2px 2px 10px;display:block">Химбио-шорты 🎬</b><div class="hs" id="shortsRow"></div></div>
  </section>
  <section class="scr" id="study">
    <div class="top"><div class="h">Учёба</div></div>
    <div class="seg" data-seg><button type="button" data-sj="chem">Химия</button><button type="button" data-sj="bio">Биология</button></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;gap:8px"><b>Задания по номерам</b><span class="k">банк ФИПИ</span></div>
      <p class="k" style="margin:4px 0 12px">Реальные задания ФИПИ с проверкой ответа. Розовые — вторая часть: решение и эталон.</p>
      <div class="lines" id="v5lines"></div>
      <button class="btn ghost small" style="margin-top:12px" type="button" data-bank="all">Все номера банка</button>
    </div>
    <div class="row wrap3" id="v5stiles"></div>
  </section>
  <section class="scr" id="cards">
    <div class="top"><button class="back" type="button" data-back aria-label="Назад">←</button><div class="h" style="flex:1;font-size:18px">Карточки</div><span class="tag" id="cdTot"></span></div>
    <p class="k" style="margin:-4px 2px 12px">Названия веществ, кислоты, радикалы и полимеры для ЕГЭ. Переворачиваешь — сверяешь — карточка уходит из колоды, когда вспомнил.</p>
    <div class="seg" id="cdDir"><button type="button" data-cdir="f2n">Формула → название</button><button type="button" data-cdir="n2f">Название → формула</button></div>
    <div class="row wrap3" id="cdDecks"></div>
    <p class="k" style="margin-top:12px;font-size:12px">Карточки собраны по материалам репетитора по химии Аси Подгорновой.</p>
  </section>
  <section class="scr" id="cardrun">
    <div class="top"><button class="back" type="button" data-back aria-label="Назад">←</button><div class="h" style="flex:1;font-size:18px" id="crT"></div><span class="tag" id="cardN"></span></div>
    <div id="crBody"></div>
  </section>
  <section class="scr" id="shop">
    <div class="top"><button class="back" type="button" data-back aria-label="Назад">←</button><div class="h" style="flex:1;font-size:18px">Гардероб снеговика</div><span class="pill sh-bal" data-bal></span></div>
    <div class="card sh-stage"><div id="shMan"></div><div class="sh-cap" id="shCap"></div></div>
    <div class="seg" id="shSlots"><button type="button" data-slot="head">Голова</button><button type="button" data-slot="face">Лицо</button><button type="button" data-slot="neck">Шея</button><button type="button" data-slot="hand">В руке</button></div>
    <div class="sh-grid" id="shGrid"></div>
    <div class="card" id="shQuests" style="margin-top:12px"></div>
    <div class="sh-bar" id="shBar"></div>
  </section>
  ${P.d3}
  <section class="scr" id="hub">
    <div class="top"><button class="back" type="button" data-back aria-label="Назад">←</button><div class="h" style="flex:1;font-size:18px" id="hubT"></div></div>
    <div id="hubBody"></div>
  </section>
  <section class="scr" id="progress">
    <div class="top"><div class="h">Прогресс</div><button class="pill streak" data-streak type="button"></button></div>
    <div class="card" id="v5days"></div>
    <div class="card" id="v5focus"></div>
    <div class="seg" data-seg><button type="button" data-sj="chem">Химия</button><button type="button" data-sj="bio">Биология</button></div>
    <div class="card" id="v5heat"></div>
    <div class="card" id="v5errs"></div>
  </section>
  <section class="scr" id="profile">
    <div class="top"><div class="h">Профиль</div></div>
    <div class="card" style="display:flex;gap:12px;align-items:center"><div class="ava" style="width:52px;height:52px;font-size:20px;border-radius:50%;background:linear-gradient(135deg,var(--acc),#3a7bd5);display:grid;place-items:center;color:#fff;font-weight:800;flex:none" id="profAva"></div><div style="flex:1"><b style="font-size:17px" id="profName"></b><div class="k" id="profGoal"></div></div><button class="btn ghost small" style="width:auto;padding:9px 14px" type="button" data-redo>Изменить</button></div>
    <div data-yban></div>
    <div class="card"><b>Оформление</b>
      <div class="tog" style="margin-top:6px"><span>Тема</span><div class="seg sm" id="v5theme"><button type="button" data-th="auto">Авто</button><button type="button" data-th="light">Светлая</button><button type="button" data-th="dark">Тёмная</button></div></div>
      <div class="tog" id="v5snowRow"><span>Снег и гирлянда</span><button type="button" class="sw" id="v5snowSw" aria-label="Снег"></button></div>
    </div>
    <div class="card"><b>Все разделы</b><p class="k" style="margin:4px 0 12px">Темы, схемы, тренировки, ловушки и вариант — полным списком, как раньше.</p><button class="btn ghost" type="button" data-legacy="learn">Открыть все разделы</button></div>
    <div class="card"><b>Канал Матвея</b><p class="k" style="margin:4px 0 12px">Разборы, новые темы тренажёра и подготовка к ЕГЭ.</p><button class="btn ghost" type="button" data-chan>Открыть канал в Telegram</button></div>
    <p class="ver5">Химбио без зубрёжки · версия 5.6</p>
  </section>
  <div class="shade" id="v5shade"></div>
  <div class="sheet" id="v5sheet" role="dialog" aria-label="Серия"></div>
  ${P.player}
  <div id="v5prints" aria-hidden="true"></div><button type="button" id="v5walk" data-go="shop" aria-label="Снеговик — гардероб"><span class="wk-in"></span><span class="wk-sh"></span></button>
  <div class="toast" id="v5toast" role="status"></div>
  ${P.nav}`;
  root.querySelector(".nav").removeAttribute("id");
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  root.querySelectorAll(".scr").forEach((sc) => sc.setAttribute("tabindex", "-1"));
  $$("button:not([type])").forEach((b) => b.setAttribute("type", "button"));

  /* ── навигация, переход «листание» ── */
  let cur = null, hist = [], busy = false, legacy = false;
  const SI = () => (SEASON ? "❄️" : "🔥");
  const RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sj = prof.subj && prof.subj[0] === "bio" ? "bio" : "chem";
  function prep(id) {
    if (id === "home") rHome();
    if (id === "study") rStudy();
    if (id === "progress") rProg();
    if (id === "profile") rProf();
    if (id === "cards") rCards();
    if (id === "shop") rShop();
    if ((id === "home" || id === "profile") && window.HBYEAR) $("#" + id + " [data-yban]").innerHTML = window.HBYEAR.banner();
    if ((id === "home" || id === "progress") && window.HBPM && root.isConnected) window.HBPM.paint();
    $$("[data-bal]").forEach((b) => (b.textContent = "🍊 " + SH5.bal));
    if (ONB.includes(id)) rOnb(id);
    $$("[data-streak]").forEach((b) => { const s = streak(); b.textContent = SI() + " " + s.n + (id === "progress" ? " " + plDays(s.n) : ""); });
    const sc = $("#" + id); sc.scrollTop = 0;
    sc.querySelectorAll(".bar i[data-w]").forEach((i) => { i.style.width = "0"; setTimeout(() => (i.style.width = i.dataset.w), 300); });
  }
  function show(id, ev, isBack) {
    const navHi = () => { document.body.classList.toggle("v5-onb", ONB.includes(id)); $$(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.go === id || (id === "hub" && b.dataset.go === "d3"))); };
    if (legacy) leaveLegacy();
    if (id === cur) { prep(id); navHi(); root.dataset.scr = id; walkKick(); return; }
    if (busy) return;
    const from = cur ? $("#" + cur) : null, to = $("#" + id);
    if (NAV_ON.includes(id) && !isBack) hist = [];
    if (!isBack && cur && !ONB.includes(cur) && !NAV_ON.includes(id)) hist.push(cur);
    prep(id);
    navHi();
    to.classList.add("on"); cur = id; root.dataset.scr = id; walkKick();
    if (!from || RM) { if (from) from.classList.remove("on"); return; }
    busy = true;
    const D = 520, dir = isBack ? -1 : 1;
    to.style.zIndex = 4; from.style.zIndex = 3;
    const done = () => { try { a1.cancel(); a2.cancel(); } catch (e) {} from.classList.remove("on"); [to, from].forEach((e) => (e.style.cssText = "")); busy = false; };
    const a1 = to.animate([{ transform: `translateX(${dir * 100}%)`, boxShadow: "-20px 0 40px rgba(0,0,0,.15)" }, { transform: "translateX(0)", boxShadow: "0 0 0 rgba(0,0,0,0)" }], { duration: D, easing: "cubic-bezier(.3,.8,.2,1)" });
    const a2 = from.animate([{ transform: "translateX(0) scale(1)", opacity: 1 }, { transform: `translateX(${-dir * 30}%) scale(.94)`, opacity: 0 }], { duration: D, easing: "cubic-bezier(.3,.8,.2,1)", fill: "forwards" });
    a1.onfinish = done; setTimeout(() => { if (busy) done(); }, D + 300);
    hills.style.opacity = 1; hills.style.transform = "";
  }
  function toast(m) { const t = $("#v5toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2400); }

  /* старые разделы — в «режиме старой страницы»: оболочка прячется, нижнее меню остаётся */
  function toLegacy(patch) {
    legacy = true; document.body.classList.add("v5-legacy"); document.body.classList.remove("v5-on");
    $$(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.go === "study"));
    try { if (window.hbGo) window.hbGo(patch || {}, {}); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function leaveLegacy() {
    legacy = false; document.body.classList.remove("v5-legacy"); document.body.classList.add("v5-on"); window.scrollTo(0, 0);
    try { if (window.hbState && window.hbState.module) window.hbGo({ module: null }, { noScroll: true }); } catch (e) {}
  }

  /* ── главная ── */
  let snowMan = null, homePop = false;
  function lastBank() { const l = LS.get("hb.bank.last", null); return l && BANK[l.s] && BANK[l.s][l.l] ? l : null; }
  function rHome() {
    const nm = okName(prof.name) ? esc(prof.name) : "";
    $("#v5hello").innerHTML = SEASON ? (nm ? "С наступающим,<br>" + nm + "! 🎄" : "С наступающим! 🎄") : (nm ? "Привет, " + nm + "!" : "Привет!");
    const g = goalN(), n = todayN(), last = lastBank();
    const cont = last ? `▶ Продолжить: ${last.s === "chem" ? "химия" : "биология"}, номер ${last.l}` : "▶ Решать задания ФИПИ";
    $("#v5goal").innerHTML = `<div class="k">Цель дня</div>
      <div style="display:flex;align-items:baseline;gap:8px;margin:6px 0 10px"><span class="big">${Math.min(n, 999)}</span><span class="k">из ${g} верных ответов</span></div>
      <div class="bar" style="margin-right:70px"><i data-w="${Math.min(100, Math.round(n / g * 100))}%"></i></div>
      <button class="btn" style="margin-top:14px" type="button" data-cont>${cont}</button>`;
    { const wk = $("#v5walk"); wk.querySelector(".wk-in").innerHTML = manSvg(SH5.eq);
      if (homePop) { homePop = false; wk.classList.remove("hop"); void wk.offsetWidth; wk.classList.add("hop"); } }
    rQuests($("#v5quests"));
    const c = bankSum("chem"), b = bankSum("bio");
    $("#v5bankc").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Банк ФИПИ</b><span class="tag">${c.n + b.n} заданий</span></div>
      <div class="mini"><b>Химия</b><div class="bar"><i data-w="${Math.round(c.s / c.n * 100)}%"></i></div><span class="k">${c.s}/${c.n}</span></div>
      <div class="mini"><b>Биология</b><div class="bar"><i data-w="${Math.round(b.s / b.n * 100)}%"></i></div><span class="k">${b.s}/${b.n}</span></div>`;
    const w = c.w + b.w;
    $("#v5errk").innerHTML = w ? `${w} ${plTasks(w)} с ошибкой` : "Пока нет — так держать";
  }
  /* ── учёба ── */
  function tile(attrs, em, t, k) { return `<button class="tile" type="button" ${attrs}><span style="font-size:24px">${em}</span><span><b>${t}</b><span class="k">${k}</span></span></button>`; }
  function rStudy() {
    $$("#study [data-seg] button").forEach((b) => b.classList.toggle("on", b.dataset.sj === sj));
    const L = bl(sj);
    let h = "";
    for (let i = 1; i <= NL[sj]; i++) {
      const tot = BANK[sj][i], x = L[i], s = x ? x[0] : 0, w = x ? x[2] : 0;
      const cls = [i >= P2[sj] ? "p2" : "", tot && s >= tot ? "done" : "", w ? "err" : ""].join(" ").trim();
      h += tot ? `<button type="button" class="${cls}" data-bank="${i}" aria-label="Номер ${i}, решено ${s} из ${tot}">${i}${s && s < tot ? `<i style="width:${Math.round(s / tot * 100)}%"></i>` : ""}</button>`
        : `<button type="button" disabled aria-label="Номер ${i}: задания скоро">${i}</button>`;
    }
    $("#v5lines").innerHTML = h;
    const T = sj === "chem"
      ? [tile('data-legacy="learn"', "📚", "Темы", "Теория, схемы и тренировки"), tile('data-legacy="quiz"', "✅", "Проверь себя", "Тесты по темам"),
         tile('data-legacy="traps"', "🪤", "Ловушки ЕГЭ", "Где теряют баллы"), tile('data-legacy="var"', "📝", "Вариант", "Собери вариант ЕГЭ"),
         tile('data-go="cards"', "🃏", "Карточки", "Названия веществ · 193"), tile('data-go="hub" data-hub="0"', "🧪", "Пробирки 3D", "Задание 24, ОВР, пары")]
      : [tile('data-legacy="learn"', "📚", "Темы", "Теория, схемы и тренировки"), tile('data-legacy="quiz"', "✅", "Проверь себя", "Тесты по темам"),
         tile('data-legacy="traps"', "🪤", "Ловушки ЕГЭ", "Где теряют баллы"), tile('data-anat="&m=quiz"', "🎯", "Угадай орган", "Анатомия на время"),
         tile('data-go="hub" data-hub="1"', "🧬", "Клетка 3D", "12 тем в 3D"), tile('data-go="hub" data-hub="2"', "🫀", "Анатомия 3D", "Атлас и органы")];
    $("#v5stiles").innerHTML = T.join("");
  }
  /* ── 3D ── */
  const HUB = [["Химическая лаборатория", "Капаешь реактивы сам, смотришь осадки и окраски, разбираешь ОВР в трёх средах.", [["Задание 24", "Определи вещество по признакам реакций", "chem", "task"], ["ОВР · среда", "KMnO₄, K₂Cr₂O₇, H₂O₂ в кислой, нейтральной и щелочной среде", "chem", "ovr"], ["Лаборантская", "Свободные опыты и коллекция реакций", "chem", "lab"], ["Пары", "Различи вещества одним реактивом — на время", "chem", "pairs"]]], ["Биология в 3D", "Клетка и молекулы жизни, деление, мембрана, вирусы и гаметы — всё крутится и нажимается.", [["Строение клетки", "Животная · растение · гриб · бактерия", "bio", "cell"], ["Белки", "Структуры · аминокислота · пептидная связь", "bio", "protein"], ["Вода", "Водородные связи · молекула · лёд · растворение", "bio", "water"], ["ДНК, РНК и АТФ", "Двойная спираль · РНК · нуклеотид · АТФ", "bio", "nk"], ["Ферменты", "Фермент и субстрат", "bio", "enzyme"], ["Углеводы и липиды", "α и β · жир · фосфолипид · мембрана", "bio", "carb"], ["Клеточная теория", "Пробка · ткань · деление", "bio", "teor"], ["Митоз и мейоз", "По фазам, с набором n и c", "bio", "del"], ["Транспорт через мембрану", "Диффузия · Na⁺/K⁺-насос · фаго- и экзоцитоз", "bio", "transport"], ["Осмос", "Эритроцит · плазмолиз", "bio", "osmos"], ["Вирусы", "Бактериофаг атакует бактерию", "bio", "virus"], ["Гаметогенез", "Сперматогенез · овогенез", "bio", "gamet"]]], ["Анатомия 3D", "Тело человека: органы в разрезе, сердце бьётся, нефрон делает мочу — с ловушками ЕГЭ на каждой детали.", [["Угадай", "Камера летит к органу — отвечай на время, топ недели", "anat", "&m=quiz"], ["Атлас", "Тело целиком: тапни любой орган", "anat", "&m=atlas"], ["Разбери", "Разложим тело по полочкам", "anat", "&m=explode"], ["Сердце", "Кровь по двум кругам, ЭКГ", "anat", "&scn=heart&ecg=1"], ["Лёгкие", "Вдох, выдох и газообмен", "anat", "&scn=lungs"], ["Головной мозг", "Доли коры и отделы мозга", "anat", "&scn=brain"], ["Почка", "Разрез почки", "anat", "&scn=kidney"], ["Нефрон", "Как образуется моча", "anat", "&scn=nephron"], ["Желудок", "Желудок в разрезе", "anat", "&scn=stomach"], ["Железа желудка", "Клетки и сок", "anat", "&scn=gland"], ["Ворсинки", "Ворсинки тонкой кишки", "anat", "&scn=villus"], ["Глаз", "Разрез и слои", "anat", "&scn=eye"], ["Кожа", "Кожа в разрезе", "anat", "&scn=skin"], ["Кость", "Трубчатая кость в разрезе", "anat", "&scn=bone"], ["Суставы", "Типы соединения костей", "anat", "&scn=joints"], ["Мышца", "Строение скелетной мышцы", "anat", "&scn=muscle"], ["Нейрон", "Нейрон и строение нерва", "anat", "&scn=neuron"], ["Спинной мозг", "Рефлекторная дуга", "anat", "&scn=spine"]]]];
  function rHub(i) {
    const h = HUB[i]; if (!h) return;
    $("#hubT").textContent = h[0];
    $("#hubBody").innerHTML = `<p class="k" style="margin:-4px 2px 12px">${h[1]}</p>` + (+i === 2 ? '<button class="hub hubgame hubswap" type="button" data-anat="swap"><b>Найди подмену</b><span>Игра: что в этом теле не на своём месте?</span><i>+10 🍊 в день</i></button><button class="hub hubgame" type="button" data-anat="ery"><b>Путешествие эритроцита</b><span>Игра: доставь кислород мозгу и обгони друга</span><i>+15 🍊 в день</i></button>' : "") + h[2].map((x) => `<button class="scene" type="button" data-3d="${x[2]}|${esc(x[3])}"><span style="display:flex;flex-direction:column;gap:3px;text-align:left"><span>${x[0]}</span><span class="k" style="font-weight:500">${x[1]}</span></span><span class="k">→</span></button>`).join("");
  }
  function open3d(kind, arg) {
    try {
      if (kind === "chem" && window.hbOpenChem) return window.hbOpenChem("list", arg);
      if (kind === "bio" && window.hbOpen3D) return window.hbOpen3D("module", arg);
      if (kind === "anat" && window.hbOpenAnat) return window.hbOpenAnat("v5", arg);
    } catch (e) {}
    toast("Не получилось открыть 3D. Обнови Телеграм и попробуй ещё раз.");
  }
  /* ── карточки: данные и прогресс из старого раздела (hb.cards.v1), вид — из концепта ── */
  const CA = () => window.hbCardsApi;
  const CD = { deck: null, q: [], total: 0, known: 0, flip: false, stage: "ask", again: {} };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const deckCards = (id) => { const A = CA(); if (!A) return []; return id === "all" ? A.CARDS.decks.flatMap((d) => d.cards.map((c) => Object.assign({ _d: d.id }, c))) : (A.CARDS.decks.find((d) => d.id === id) || { cards: [] }).cards.map((c) => Object.assign({ _d: id }, c)); };
  const DCOL = ["#C2185B", "#2f80c9", "#1f9d64", "#e8743b", "#7b4fd6", "#b86e00"];
  function rCards() {
    const A = CA(); if (!A) { $("#cdDecks").innerHTML = '<p class="empty">Карточки загружаются…</p>'; return; }
    const all = deckCards("all"), kn = all.filter((c) => A.cs.k[c.id]).length;
    $("#cdTot").textContent = `${kn} / ${all.length}`;
    $$("#cdDir button").forEach((b) => b.classList.toggle("on", b.dataset.cdir === A.cs.dir));
    $("#cdDecks").innerHTML = A.CARDS.decks.map((d, i) => { const cs = d.cards, k = cs.filter((c) => A.cs.k[c.id]).length;
      return `<button class="tile" type="button" data-cdeck="${d.id}" style="border-top:4px solid ${DCOL[i % 6]}"><span><b style="margin-top:0">${esc(d.title)}</b><span class="k">${esc(d.sub)}</span></span><span><span class="k" style="display:block;margin-bottom:5px">${k} из ${cs.length}</span><span class="bar" style="height:6px;display:block"><i style="width:${Math.round(k / cs.length * 100)}%;background:${DCOL[i % 6]}"></i></span></span></button>`; }).join("")
      + `<button class="tile" type="button" data-cdeck="all"><span style="font-size:24px">🔀</span><span><b>Все вперемешку</b><span class="k">${all.length - kn} ещё не выучено</span></span></button>`;
  }
  function cdStart(id, all) {
    const A = CA(); if (!A) return;
    const cs = deckCards(id), fresh = cs.filter((c) => !A.cs.k[c.id]);
    CD.deck = id; CD.q = shuffle(all || !fresh.length ? cs : fresh).slice(0, 15); CD.total = CD.q.length; CD.known = 0; CD.again = {}; CD.flip = false; CD.stage = "ask";
    const d = A.CARDS.decks.find((x) => x.id === id);
    $("#crT").textContent = d ? d.title : "Все вперемешку";
  }
  function rRun() {
    const A = CA(), b = $("#crBody");
    if (!CD.q.length) {
      $("#cardN").textContent = `${CD.total} / ${CD.total}`;
      b.innerHTML = `<div class="card" style="text-align:center;padding:26px 16px"><div style="font-size:44px">🎉</div><b style="font-size:18px;display:block;margin:8px 0 4px">Колода пройдена</b><p class="k">С первого раза вспомнил ${CD.known} из ${CD.total}. Выученные карточки больше не попадутся, пока не начнёшь колоду заново.</p></div>
        <div class="row"><button class="btn ghost" type="button" data-cdback>К колодам</button><button class="btn" type="button" data-cdmore>Ещё 15</button></div>`;
      return;
    }
    const c = CD.q[0];
    $("#cardN").textContent = `${CD.total - CD.q.length + 1} / ${CD.total}`;
    b.innerHTML = `<div class="flip cdf${CD.flip ? " on" : ""}" id="flip" role="button" tabindex="0" aria-label="Перевернуть карточку"><div class="in"><div class="f fr">${A.face(c, "front", c._d)}</div><div class="f bk">${A.face(c, "back", c._d)}</div></div></div>
      ${CD.stage === "ask" ? `<div class="row"><button class="btn ghost" type="button" data-cd="no">🔁 Не помню</button><button class="btn" type="button" data-cd="know">✓ Знаю</button></div>`
      : CD.stage === "check" ? `<p class="k" style="text-align:center;margin-bottom:8px">Сверь с ответом. Правильно вспомнил?</p><div class="row"><button class="btn ghost" type="button" data-cd="wrong">Нет, ошибся</button><button class="btn" type="button" data-cd="right">Да, верно</button></div>`
      : `<p class="k" style="text-align:center;margin-bottom:8px">Ничего — карточка вернётся через пару карточек</p><button class="btn" type="button" data-cd="next">Дальше</button>`}
      <p class="k" style="text-align:center;margin-top:12px">${CD.q.length > 1 ? "в очереди ещё " + (CD.q.length - 1) : "последняя карточка"}</p>`;
  }
  function cdAnswer(k) {
    const A = CA(), c = CD.q[0];
    if (k === "know") { CD.flip = true; CD.stage = "check"; hap("light"); return rRun(); }
    if (k === "no") { CD.flip = true; CD.stage = "miss"; delete A.cs.k[c.id]; A.csave(); CD.again[c.id] = 1; hap("light"); return rRun(); }
    if (k === "right") { CD.q.shift(); if (!CD.again[c.id]) { CD.known++; A.cs.k[c.id] = 1; A.csave(); A.right(c.id); track("c"); rain(6); } hap("success"); }
    if (k === "wrong" || k === "next") { CD.q.shift(); CD.again[c.id] = 1; delete A.cs.k[c.id]; A.csave(); CD.q.splice(Math.min(3, CD.q.length), 0, c); hap("warning"); }
    CD.flip = false; CD.stage = "ask"; rRun(); $("#cardrun").scrollTop = 0;
  }
  /* ── 5.1: новогодний ивент — мандарины, задания дня, гардероб снеговика ── */
  const SM = {"defs": "<defs> <radialGradient id=\"snw\" cx=\"38%\" cy=\"32%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".7\" stop-color=\"#eef5fb\"/><stop offset=\"1\" stop-color=\"#cfe0f0\"/></radialGradient> <linearGradient id=\"carrot\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#f08a24\"/><stop offset=\"1\" stop-color=\"#ffb45e\"/></linearGradient> <linearGradient id=\"red\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2456f\"/><stop offset=\"1\" stop-color=\"#b3164a\"/></linearGradient> <linearGradient id=\"navy\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2c3a5e\"/><stop offset=\"1\" stop-color=\"#17213a\"/></linearGradient> <linearGradient id=\"gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe08a\"/><stop offset=\".55\" stop-color=\"#f5b82e\"/><stop offset=\"1\" stop-color=\"#d48c12\"/></linearGradient> <linearGradient id=\"ice\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e6f6ff\"/><stop offset=\"1\" stop-color=\"#7cc4f0\"/></linearGradient> <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#cfe9fb\" stop-opacity=\".55\"/></linearGradient> <linearGradient id=\"pinkl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff7aa8\"/><stop offset=\"1\" stop-color=\"#c2185b\"/></linearGradient> <linearGradient id=\"greenl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6fe0a3\"/><stop offset=\"1\" stop-color=\"#1f9d64\"/></linearGradient> <linearGradient id=\"fur\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dfe8f2\"/></linearGradient> <pattern id=\"knit\" width=\"5\" height=\"6\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 0 L2.5 3 L5 0 M0 3 L2.5 6 L5 3\" stroke=\"rgba(0,0,0,.13)\" stroke-width=\"1\" fill=\"none\"/></pattern> </defs>", "base": "<ellipse cx=\"80\" cy=\"192\" rx=\"50\" ry=\"6.5\" fill=\"#17213a\" opacity=\".12\"/> <g stroke=\"#9fb7cf\" stroke-width=\"2\"> <circle cx=\"80\" cy=\"150\" r=\"42\" fill=\"url(#snw)\"/> <circle cx=\"80\" cy=\"96\" r=\"31\" fill=\"url(#snw)\"/> <circle cx=\"80\" cy=\"50\" r=\"24\" fill=\"url(#snw)\"/> </g> <g stroke=\"#6b4a2e\" stroke-width=\"3.2\" stroke-linecap=\"round\" fill=\"none\"> <path d=\"M53 92 L24 74\"/><path d=\"M34 80 L28 68\"/><path d=\"M30 77 L18 78\"/> <path d=\"M107 92 L134 72\"/><path d=\"M127 77 L131 66\"/><path d=\"M130 74 L142 72\"/> </g> <g fill=\"#2b2f3a\"><circle cx=\"80\" cy=\"86\" r=\"3.2\"/><circle cx=\"80\" cy=\"98\" r=\"3.2\"/><circle cx=\"80\" cy=\"110\" r=\"3.2\"/> <circle cx=\"80\" cy=\"140\" r=\"3.6\"/><circle cx=\"80\" cy=\"154\" r=\"3.6\"/></g> <g fill=\"#2b2f3a\"><circle cx=\"72\" cy=\"46\" r=\"3\"/><circle cx=\"88\" cy=\"46\" r=\"3\"/> <circle cx=\"70\" cy=\"59\" r=\"1.5\"/><circle cx=\"74.5\" cy=\"61.6\" r=\"1.5\"/><circle cx=\"80\" cy=\"62.6\" r=\"1.5\"/><circle cx=\"85.5\" cy=\"61.6\" r=\"1.5\"/><circle cx=\"90\" cy=\"59\" r=\"1.5\"/></g> <circle cx=\"73\" cy=\"45\" r=\".9\" fill=\"#fff\"/><circle cx=\"89\" cy=\"45\" r=\".9\" fill=\"#fff\"/> <circle cx=\"64\" cy=\"54\" r=\"4\" fill=\"#ff9ab8\" opacity=\".55\"/><circle cx=\"96\" cy=\"54\" r=\"4\" fill=\"#ff9ab8\" opacity=\".55\"/> <path d=\"M79 51 L101 55.5 L79 56.5 Z\" fill=\"url(#carrot)\" stroke=\"#c96a12\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/> <path d=\"M85 52.6 l1 2.6 M91 53.8 l.8 2\" stroke=\"#c96a12\" stroke-width=\".9\"/>", "items": [{"id": "beanie", "slot": "head", "name": "Шапка с помпоном", "svg": "<path d=\"M56 38 Q56 12 80 11 Q104 12 104 38 Z\" fill=\"url(#red)\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <path d=\"M56 38 Q56 12 80 11 Q104 12 104 38 Z\" fill=\"url(#knit)\"/> <path d=\"M68 15 Q66 26 67 36 M80 11 V37 M92 15 Q94 26 93 36\" stroke=\"rgba(255,255,255,.18)\" stroke-width=\"2\" fill=\"none\"/> <rect x=\"53\" y=\"31\" width=\"54\" height=\"11\" rx=\"5\" fill=\"#fff\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <path d=\"M58 31 v11 M64 31 v11 M70 31 v11 M76 31 v11 M82 31 v11 M88 31 v11 M94 31 v11 M100 31 v11\" stroke=\"#e2456f\" stroke-width=\"1.4\" opacity=\".45\"/> <g transform=\"translate(80 9)\"><circle r=\"7.5\" fill=\"url(#fur)\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <path d=\"M-4 -3 l2 2 M3 -4 l-1 2.5 M4 2 l-2 -1 M-3 4 l1 -2\" stroke=\"#b9c9da\" stroke-width=\"1.1\" stroke-linecap=\"round\"/></g>", "price": 40, "streak": 0}, {"id": "santa", "slot": "head", "name": "Колпак Деда Мороза", "svg": "<path d=\"M57 36 Q60 14 82 8 Q104 3 116 18 Q106 12 98 16 Q104 24 103 36 Z\" fill=\"url(#red)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <path d=\"M70 18 Q84 12 98 16\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"2\" fill=\"none\"/> <path d=\"M53 34 Q80 28 107 34 Q109 40 106 44 Q80 37 54 44 Q51 40 53 34 Z\" fill=\"url(#fur)\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <path d=\"M60 37 q2 2 0 4 M70 35 q2 2 0 4 M80 34 q2 2 0 4 M90 35 q2 2 0 4 M100 37 q2 2 0 4\" stroke=\"#c4d3e2\" stroke-width=\"1\" fill=\"none\"/> <circle cx=\"117\" cy=\"21\" r=\"6.5\" fill=\"url(#fur)\" stroke=\"#2a3550\" stroke-width=\"1.6\"/>", "price": 80, "streak": 0}, {"id": "grad", "slot": "head", "name": "Шапка выпускника", "svg": "<path d=\"M63 22 L63 33 Q80 41 97 33 L97 22 Z\" fill=\"url(#navy)\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <polygon points=\"80,5 116,16 80,27 44,16\" fill=\"url(#navy)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <polygon points=\"80,8 108,16 80,24 52,16\" fill=\"none\" stroke=\"rgba(255,255,255,.12)\" stroke-width=\"1.5\"/> <circle cx=\"80\" cy=\"16\" r=\"2.4\" fill=\"url(#gold)\"/> <path d=\"M80 16 Q96 17 108 19 L109 31\" stroke=\"#f5b82e\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M106 30 L112 30 L113 40 L105 40 Z\" fill=\"url(#gold)\" stroke=\"#b77a0c\" stroke-width=\"1\"/> <path d=\"M107 34 v6 M109 34 v6 M111 34 v6\" stroke=\"#b77a0c\" stroke-width=\".7\"/>", "price": 150, "streak": 0}, {"id": "crown", "slot": "head", "name": "Ледяная корона", "svg": "<path d=\"M57 36 L55 14 L65 24 L72 9 L80 21 L88 9 L95 24 L105 14 L103 36 Z\" fill=\"url(#ice)\" stroke=\"#3b7fb6\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <path d=\"M58 30 H102\" stroke=\"#3b7fb6\" stroke-width=\"1.4\"/> <path d=\"M62 18 L60 30 M76 16 L74 28\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".8\" stroke-linecap=\"round\"/> <g transform=\"translate(80 29)\" stroke=\"#2f80c9\" stroke-width=\"1.3\" stroke-linecap=\"round\"><path d=\"M0 -4.5V4.5M-3.9 -2.25L3.9 2.25M-3.9 2.25L3.9 -2.25\"/></g> <circle cx=\"64\" cy=\"31\" r=\"2\" fill=\"#c2185b\"/><circle cx=\"96\" cy=\"31\" r=\"2\" fill=\"#c2185b\"/> <g fill=\"#fff\"><circle cx=\"55\" cy=\"14\" r=\"2\"/><circle cx=\"72\" cy=\"9\" r=\"2\"/><circle cx=\"88\" cy=\"9\" r=\"2\"/><circle cx=\"105\" cy=\"14\" r=\"2\"/></g>", "price": 0, "streak": 7}, {"id": "ears", "slot": "head", "name": "Меховые наушники", "svg": "<path d=\"M57 48 Q56 18 80 17 Q104 18 103 48\" stroke=\"url(#navy)\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M60 40 Q60 22 80 21\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.5\" fill=\"none\"/> <g stroke=\"#2a3550\" stroke-width=\"1.6\"><circle cx=\"56\" cy=\"50\" r=\"9.5\" fill=\"url(#red)\"/><circle cx=\"104\" cy=\"50\" r=\"9.5\" fill=\"url(#red)\"/></g> <g fill=\"none\" stroke=\"#fff\" stroke-width=\"1.3\" opacity=\".55\" stroke-linecap=\"round\"><path d=\"M51 46 q3 -3 7 -1\"/><path d=\"M99 46 q3 -3 7 -1\"/></g> <g fill=\"#ffd1df\" opacity=\".7\"><circle cx=\"53\" cy=\"53\" r=\"2\"/><circle cx=\"58\" cy=\"55\" r=\"1.6\"/><circle cx=\"101\" cy=\"53\" r=\"2\"/><circle cx=\"106\" cy=\"55\" r=\"1.6\"/></g>", "price": 60, "streak": 0}, {"id": "round", "slot": "face", "name": "Круглые очки", "svg": "<g stroke=\"#2a3550\" stroke-width=\"2.2\" fill=\"url(#glass)\"><circle cx=\"71\" cy=\"46\" r=\"8\"/><circle cx=\"89\" cy=\"46\" r=\"8\"/></g> <path d=\"M79 45 Q80 43 81 45\" stroke=\"#2a3550\" stroke-width=\"2\" fill=\"none\"/> <path d=\"M63 45 L57 42 M97 45 L103 42\" stroke=\"#2a3550\" stroke-width=\"2\" stroke-linecap=\"round\"/> <path d=\"M66 42 q3 -3 6 -2 M84 42 q3 -3 6 -2\" stroke=\"#fff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>", "price": 40, "streak": 0}, {"id": "goggles", "slot": "face", "name": "Защитные очки", "svg": "<path d=\"M56 44 Q55 40 60 40 L56 44 Z\" fill=\"none\"/> <path d=\"M52 43 L60 42 M100 42 L108 43\" stroke=\"#2f80c9\" stroke-width=\"3.5\" stroke-linecap=\"round\"/> <rect x=\"58\" y=\"37.5\" width=\"44\" height=\"17\" rx=\"8\" fill=\"rgba(124,196,240,.45)\" stroke=\"#2a3550\" stroke-width=\"2\"/> <path d=\"M80 38 V54\" stroke=\"#2a3550\" stroke-width=\"1.4\"/> <rect x=\"60.5\" y=\"40\" width=\"39\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1\" opacity=\".6\"/> <path d=\"M63 42 l5 -1 M83 42 l5 -1\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"/> <circle cx=\"61\" cy=\"51\" r=\"1.2\" fill=\"#2a3550\"/><circle cx=\"99\" cy=\"51\" r=\"1.2\" fill=\"#2a3550\"/>", "price": 70, "streak": 0}, {"id": "monocle", "slot": "face", "name": "Монокль", "svg": "<circle cx=\"89\" cy=\"46\" r=\"8.5\" fill=\"url(#glass)\" stroke=\"url(#gold)\" stroke-width=\"2.6\"/> <circle cx=\"89\" cy=\"46\" r=\"8.5\" fill=\"none\" stroke=\"#b77a0c\" stroke-width=\".8\"/> <path d=\"M85 42 q3 -3 6 -2\" stroke=\"#fff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M95 52 Q101 62 97 74\" stroke=\"#d48c12\" stroke-width=\"1.3\" fill=\"none\" stroke-dasharray=\"1.6 1.4\"/>", "price": 120, "streak": 0}, {"id": "stars", "slot": "face", "name": "Праздничные очки", "svg": "<g stroke=\"#2a3550\" stroke-width=\"1.8\" stroke-linejoin=\"round\" fill=\"url(#gold)\"> <path d=\"M71 36.5 L73.6 42.4 L80 42.9 L75.1 47 L76.6 53.3 L71 49.9 L65.4 53.3 L66.9 47 L62 42.9 L68.4 42.4 Z\"/> <path d=\"M89 36.5 L91.6 42.4 L98 42.9 L93.1 47 L94.6 53.3 L89 49.9 L83.4 53.3 L84.9 47 L80 42.9 L86.4 42.4 Z\"/></g> <g fill=\"#ff7aa8\" opacity=\".85\"><circle cx=\"71\" cy=\"46\" r=\"3.2\"/><circle cx=\"89\" cy=\"46\" r=\"3.2\"/></g> <path d=\"M62 44 L56 41 M98 44 L104 41\" stroke=\"#2a3550\" stroke-width=\"1.8\" stroke-linecap=\"round\"/> <g fill=\"#fff\"><circle cx=\"68\" cy=\"42\" r=\"1\"/><circle cx=\"86\" cy=\"42\" r=\"1\"/></g>", "price": 90, "streak": 0}, {"id": "scarf", "slot": "neck", "name": "Полосатый шарф", "svg": "<path d=\"M55 70 Q80 82 105 70 L106 79 Q80 92 54 79 Z\" fill=\"url(#red)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <path d=\"M62 73.5 L61 83 M72 76.5 L71.5 86 M82 77 L82 87 M92 75.5 L92.5 85 M101 72 L102 81\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".85\"/> <path d=\"M90 80 L96 112 L108 109 L101 78 Z\" fill=\"url(#red)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <path d=\"M92 88 L103 86 M94 96 L105 94 M95.5 104 L106.5 101.5\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".85\"/> <path d=\"M97 112 l-1 5 M100 111.5 l0 5 M103 110.8 l1 5 M106 110 l2 4.5\" stroke=\"#b3164a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>", "price": 30, "streak": 0}, {"id": "bow", "slot": "neck", "name": "Бабочка", "svg": "<path d=\"M80 80 L64 71 Q60 80 64 89 Z\" fill=\"url(#pinkl)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <path d=\"M80 80 L96 71 Q100 80 96 89 Z\" fill=\"url(#pinkl)\" stroke=\"#2a3550\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/> <rect x=\"76\" y=\"75.5\" width=\"8\" height=\"9\" rx=\"2.5\" fill=\"#a3124c\" stroke=\"#2a3550\" stroke-width=\"1.4\"/> <g fill=\"#fff\" opacity=\".8\"><circle cx=\"68\" cy=\"77\" r=\"1.3\"/><circle cx=\"70\" cy=\"84\" r=\"1.3\"/><circle cx=\"92\" cy=\"77\" r=\"1.3\"/><circle cx=\"90\" cy=\"84\" r=\"1.3\"/><circle cx=\"66\" cy=\"81\" r=\"1\"/><circle cx=\"94\" cy=\"81\" r=\"1\"/></g>", "price": 50, "streak": 0}, {"id": "medal", "slot": "neck", "name": "Медаль «100 баллов»", "svg": "<path d=\"M67 70 L78 96 L84 94 L75 70 Z\" fill=\"#2f80c9\" stroke=\"#2a3550\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/> <path d=\"M93 70 L82 96 L76 94 L85 70 Z\" fill=\"#c2185b\" stroke=\"#2a3550\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/> <circle cx=\"80\" cy=\"104\" r=\"11.5\" fill=\"url(#gold)\" stroke=\"#a86d0a\" stroke-width=\"1.6\"/> <circle cx=\"80\" cy=\"104\" r=\"8.3\" fill=\"none\" stroke=\"#fff3c4\" stroke-width=\"1\"/> <text x=\"80\" y=\"107.6\" text-anchor=\"middle\" font-family=\"Unbounded,Arial Black,sans-serif\" font-weight=\"800\" font-size=\"9\" fill=\"#7a4d00\">100</text> <path d=\"M73 97 q3 -3 6 -3\" stroke=\"#fff\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/>", "price": 250, "streak": 0}, {"id": "garland", "slot": "neck", "name": "Гирлянда", "svg": "<path d=\"M54 72 Q80 88 106 72\" stroke=\"#5c6f86\" stroke-width=\"1.4\" fill=\"none\"/> <g stroke=\"#2a3550\" stroke-width=\"1\"><ellipse cx=\"59\" cy=\"77\" rx=\"2.6\" ry=\"3.6\" fill=\"#ffb547\" transform=\"rotate(25 59 77)\"/> <ellipse cx=\"67\" cy=\"81.5\" rx=\"2.6\" ry=\"3.6\" fill=\"#c2185b\" transform=\"rotate(15 67 81.5)\"/> <ellipse cx=\"76\" cy=\"84\" rx=\"2.6\" ry=\"3.6\" fill=\"#1f9d64\"/><ellipse cx=\"85\" cy=\"84\" rx=\"2.6\" ry=\"3.6\" fill=\"#2f80c9\"/> <ellipse cx=\"94\" cy=\"81.5\" rx=\"2.6\" ry=\"3.6\" fill=\"#ffb547\" transform=\"rotate(-15 94 81.5)\"/> <ellipse cx=\"102\" cy=\"77\" rx=\"2.6\" ry=\"3.6\" fill=\"#c2185b\" transform=\"rotate(-25 102 77)\"/></g> <g fill=\"#fff\" opacity=\".7\"><circle cx=\"58.3\" cy=\"75.6\" r=\".8\"/><circle cx=\"66.4\" cy=\"80\" r=\".8\"/><circle cx=\"75.4\" cy=\"82.5\" r=\".8\"/><circle cx=\"84.4\" cy=\"82.5\" r=\".8\"/><circle cx=\"93.4\" cy=\"80\" r=\".8\"/><circle cx=\"101.4\" cy=\"75.6\" r=\".8\"/></g>", "price": 70, "streak": 0}, {"id": "flask", "slot": "hand", "name": "Колба", "svg": "<path d=\"M136 38 L136 52 L124 78 Q122 84 128 84 L152 84 Q158 84 156 78 L144 52 L144 38 Z\" fill=\"url(#glass)\" stroke=\"#2a3550\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/> <path d=\"M130.6 64 L149.4 64 L156 78 Q158 84 152 84 L128 84 Q122 84 124 78 Z\" fill=\"url(#pinkl)\" opacity=\".9\"/> <path d=\"M130.6 64 Q140 61 149.4 64\" stroke=\"#ff9ec0\" stroke-width=\"1.4\" fill=\"none\"/> <rect x=\"133.5\" y=\"34.5\" width=\"13\" height=\"5\" rx=\"2\" fill=\"#fff\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <g fill=\"#fff\" opacity=\".85\"><circle cx=\"134\" cy=\"76\" r=\"2\"/><circle cx=\"143\" cy=\"72\" r=\"1.4\"/><circle cx=\"148\" cy=\"78\" r=\"1.7\"/><circle cx=\"140\" cy=\"58\" r=\"1.2\"/><circle cx=\"142\" cy=\"47\" r=\"1\"/></g> <path d=\"M139 42 V52\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".8\"/> <path d=\"M132 72 l6 -1\" stroke=\"#6b4a2e\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>", "price": 60, "streak": 0}, {"id": "tube", "slot": "hand", "name": "Пробирка", "svg": "<g transform=\"rotate(18 140 60)\"> <path d=\"M134 30 L134 82 Q134 90 140 90 Q146 90 146 82 L146 30 Z\" fill=\"url(#glass)\" stroke=\"#2a3550\" stroke-width=\"1.8\"/> <path d=\"M134.9 58 L145.1 58 L145.1 82 Q145.1 89 140 89 Q134.9 89 134.9 82 Z\" fill=\"url(#greenl)\"/> <path d=\"M134.9 58 Q140 56 145.1 58\" stroke=\"#a6f0c6\" stroke-width=\"1.2\" fill=\"none\"/> <rect x=\"132\" y=\"27\" width=\"16\" height=\"4.5\" rx=\"2\" fill=\"#fff\" stroke=\"#2a3550\" stroke-width=\"1.6\"/> <path d=\"M137 36 V52\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".8\"/> <g fill=\"#fff\" opacity=\".8\"><circle cx=\"139\" cy=\"78\" r=\"1.5\"/><circle cx=\"142\" cy=\"70\" r=\"1.1\"/></g> </g> <path d=\"M131 70 l8 -2\" stroke=\"#6b4a2e\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>", "price": 50, "streak": 0}, {"id": "loupe", "slot": "hand", "name": "Лупа", "svg": "<path d=\"M133 76 L143 60\" stroke=\"#8a5a32\" stroke-width=\"5\" stroke-linecap=\"round\"/> <path d=\"M133 76 L143 60\" stroke=\"#b77a45\" stroke-width=\"2\" stroke-linecap=\"round\"/> <circle cx=\"150\" cy=\"48\" r=\"13\" fill=\"url(#glass)\" stroke=\"url(#navy)\" stroke-width=\"4\"/> <path d=\"M142 44 q4 -6 10 -5\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/> <g transform=\"translate(152 51)\" stroke=\"#2f80c9\" stroke-width=\"1.2\" stroke-linecap=\"round\"><path d=\"M0 -4V4M-3.5 -2L3.5 2M-3.5 2L3.5 -2\"/></g>", "price": 80, "streak": 0}, {"id": "sparkler", "slot": "hand", "name": "Бенгальский огонь", "svg": "<path d=\"M132 76 L150 40\" stroke=\"#7d8796\" stroke-width=\"2.2\" stroke-linecap=\"round\"/> <path d=\"M144 52 L150 40\" stroke=\"#4a5160\" stroke-width=\"3\" stroke-linecap=\"round\"/> <g transform=\"translate(151 38)\"> <circle r=\"6\" fill=\"#fff3b0\" opacity=\".9\"/><circle r=\"3\" fill=\"#fff\"/> <g stroke=\"#ffb547\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M0 -8V-15M0 8V14M-8 0H-15M8 0H15M5.5 -5.5L11 -11M-5.5 5.5L-10 10M5.5 5.5L10 10M-5.5 -5.5L-11 -11\"/></g> <g fill=\"#ffd23f\"><circle cx=\"-13\" cy=\"-6\" r=\"1.3\"/><circle cx=\"12\" cy=\"-14\" r=\"1.1\"/><circle cx=\"16\" cy=\"6\" r=\"1.2\"/><circle cx=\"-6\" cy=\"15\" r=\"1\"/><circle cx=\"4\" cy=\"-18\" r=\"1\"/></g></g> <path d=\"M131 72 l6 -1\" stroke=\"#6b4a2e\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>", "price": 0, "streak": 3}, {"id": "dna", "slot": "hand", "name": "ДНК-палочка", "svg": "<path d=\"M133 78 L141 58\" stroke=\"#8a5a32\" stroke-width=\"3.6\" stroke-linecap=\"round\"/> <g transform=\"translate(146 42) rotate(20)\"> <path d=\"M-7 -18 C 7 -12, 7 -6, -7 0 C -21 6, 7 12, -7 18\" fill=\"none\"/> <path d=\"M-6 -18 Q8 -13 0 -9 Q-8 -5 0 -1 Q8 3 0 7 Q-8 11 0 15\" stroke=\"#c2185b\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M6 -18 Q-8 -13 0 -9 Q8 -5 0 -1 Q-8 3 0 7 Q8 11 0 15\" stroke=\"#2f80c9\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/> <g stroke=\"#9fb7cf\" stroke-width=\"1.4\"><path d=\"M-3.5 -15 H3.5 M-3.5 -4 H3.5 M-3.5 4 H3.5 M-3.5 12 H3.5\"/></g></g>", "price": 120, "streak": 0}], "vb": {"head": "40 0 82 50", "face": "50 32 60 30", "neck": "48 62 64 58", "hand": "114 18 56 76"}};
  const IT = {}; SM.items.forEach((x) => (IT[x.id] = x));
  /* 5.1.2: режим съёмки — 5 тапов по строке версии в профиле. Отдельный гардероб (hb.v5.film), всё открыто, 🍊 999; настоящий прогресс не трогаем */
  let FILM = LS.raw("hb.v5.film.on") === "1";
  const shKey = () => (FILM ? "hb.v5.film" : "hb.v5.shop");
  let SH5;
  function loadShop() {
    SH5 = Object.assign({ bal: 0, own: [], eq: {}, q: { d: "", got: [] }, welcome: 0 }, LS.get(shKey(), {}) || {});
    if (!SH5.welcome) { SH5.welcome = 1; SH5.bal += FILM ? 999 : 40; }
    if (FILM && SH5.bal < 200) SH5.bal = 999;
  }
  const shSave = () => LS.set(shKey(), SH5);
  loadShop(); shSave();
  const T5 = () => { const t = LS.get("hb.v5.today", {}) || {}; return t.d === dayKey(new Date()) ? t : { d: dayKey(new Date()), bank: 0, c: 0 }; };
  function track(type) { const t = T5(); const k = type === "bank" ? "bank" : type === "c" ? "c" : "x"; t[k] = (t[k] || 0) + 1; LS.set("hb.v5.today", t); }
  { const r0 = window.hbRight; window.hbRight = function (t, q, id) { try { if (t === "bank") { track("bank"); rain(10); } } catch (e) {} return r0 ? r0(t, q, id) : undefined; }; }
  /* 5.1.2: дождь из мандаринов поверх всего (и поверх банка) */
  function rain(n) {
    if (RM || !SEASON) return;
    const box = document.createElement("div"); box.className = "v5-rain"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) { const m = document.createElement("i"); m.textContent = i % 5 === 4 ? "✨" : "🍊";
      m.style.cssText = `left:${Math.random() * 92 + 2}%;animation-delay:${Math.random() * 0.5}s;animation-duration:${1.3 + Math.random() * 0.9}s;font-size:${22 + Math.random() * 18}px;--r:${Math.random() * 540 - 270}deg`; box.appendChild(m); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2900);
  }
  const QUESTS = () => { const t = T5(), g = goalN();
    return [{ id: "bank", t: "Реши 5 заданий из банка ФИПИ", n: Math.min(5, t.bank || 0), of: 5, r: 15 },
            { id: "cards", t: "Вспомни 10 карточек", n: Math.min(10, t.c || 0), of: 10, r: 10 },
            { id: "goal", t: "Выполни цель дня — " + g + " верных", n: Math.min(g, todayN()), of: g, r: 20 }]; };
  function qDay() { const d = dayKey(new Date()); if (SH5.q.d !== d) { SH5.q = { d, got: [] }; shSave(); } }
  function rQuests(el) {
    if (!el) return; qDay();
    const Q = QUESTS(), done = Q.filter((q) => SH5.q.got.includes(q.id)).length;
    el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Задания дня</b><span class="pill sh-bal" data-bal>🍊 ${SH5.bal}</span></div>
      <p class="k" style="margin:4px 0 6px">${done === 3 ? "Все три выполнены — завтра будут новые." : "Мандарины за задания тратишь в гардеробе снеговика."}</p>` +
      Q.map((q) => { const got = SH5.q.got.includes(q.id), ok = q.n >= q.of;
        return `<div class="sh-q${got ? " got" : ""}"><span class="sh-qi">${got ? "✓" : ok ? "🎁" : ""}</span><span class="sh-qt"><b>${q.t}</b><span class="bar"><i style="width:${Math.round(q.n / q.of * 100)}%"></i></span><span class="k">${q.n} из ${q.of}</span></span>
          ${got ? `<span class="k">+${q.r} 🍊</span>` : ok ? `<button type="button" class="btn small sh-claim" data-claim="${q.id}">+${q.r} 🍊</button>` : `<span class="k">+${q.r} 🍊</span>`}</div>`; }).join("") +
      (el.id === "v5quests" ? `<button class="btn ghost small" type="button" data-go="shop" style="margin-top:10px">⛄ Гардероб снеговика</button>` : "");
  }
  let popId = null;
  const SPARK = (cx, cy) => `<g class="spk" transform="translate(${cx} ${cy})">${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<g transform="rotate(${a})"><path class="ray" d="M0 -14 L1.8 -20 L0 -27 L-1.8 -20 Z" fill="${["#ffd23f", "#ff7aa8", "#7cc4f0", "#ffb547"][i % 4]}"/></g>`).join("")}</g>`;
  const SLOTC = { head: [80, 22], face: [80, 46], neck: [80, 84], hand: [142, 58] };
  function manSvg(eq, extra) {
    const o = Object.assign({}, eq || {}, extra || {}), ord = ["neck", "head", "face", "hand"];
    return `<svg viewBox="-6 0 176 200" aria-hidden="true">${SM.base}${ord.map((sl) => { if (!(o[sl] && IT[o[sl]])) return ""; const pop = o[sl] === popId;
      return pop ? `<g class="it-pop">${IT[o[sl]].svg}</g>${SPARK(SLOTC[sl][0], SLOTC[sl][1])}` : IT[o[sl]].svg; }).join("")}</svg>`;
  }
  const solo = (x) => `<svg viewBox="${SM.vb[x.slot]}" aria-hidden="true">${x.svg}</svg>`;
  let shSlot = "head", shSel = null;
  function itemState(x) {
    if (SH5.own.includes(x.id)) return SH5.eq[x.slot] === x.id ? "on" : "own";
    if (x.streak) return FILM || streak().best >= x.streak ? "free" : "lock";
    return "buy";
  }
  function rShop() {
    const sel = shSel && IT[shSel] ? IT[shSel] : null;
    $("#shMan").innerHTML = manSvg(SH5.eq, sel ? { [sel.slot]: sel.id } : null);
    $("#shCap").textContent = sel ? (itemState(sel) === "on" ? "Надето: " : "Примерка: ") + sel.name : "Нажми на вещь, чтобы примерить";
    $$("#shSlots button").forEach((b) => b.classList.toggle("on", b.dataset.slot === shSlot));
    $("#shGrid").innerHTML = SM.items.filter((x) => x.slot === shSlot).map((x) => { const st = itemState(x);
      const tag = st === "on" ? "✓ надето" : st === "own" ? "есть" : st === "lock" ? `🔒 серия ${x.streak} дн.` : st === "free" ? "подарок за серию" : `🍊 ${x.price}`;
      return `<button type="button" class="sh-it ${st}${shSel === x.id ? " sel" : ""}" data-item="${x.id}">${solo(x)}<b>${x.name}</b><span class="sh-tag">${tag}</span></button>`; }).join("");
    rQuests($("#shQuests"));
    const bar = $("#shBar");
    bar.classList.toggle("off", !sel);
    if (!sel) return;
    const st = itemState(sel), lack = sel.price - SH5.bal;
    const sub = st === "buy" ? (lack > 0 ? `не хватает ${lack} 🍊` : `${sel.price} 🍊`) : st === "lock" ? `откроется за ${sel.streak} ${plDays(sel.streak)} подряд` : st === "free" ? "подарок за серию" : st === "on" ? "надето" : "твоя вещь";
    const btn = st === "buy" ? `<button type="button" class="btn" data-buy="${sel.id}" ${lack > 0 ? "disabled" : ""}>Купить</button>`
      : st === "free" ? `<button type="button" class="btn" data-buy="${sel.id}">Забрать</button>`
      : st === "own" ? `<button type="button" class="btn" data-wear="${sel.id}">Надеть</button>`
      : st === "on" ? `<button type="button" class="btn ghost" data-wear="${sel.id}">Снять</button>` : `<button type="button" class="btn" disabled>Закрыто</button>`;
    bar.innerHTML = `<span class="sh-bt"><b>${sel.name}</b><span class="k">${sub}</span></span>${btn}`;
  }
  function shAct(t) {
    const it = t.closest("[data-item]"); if (it) { shSel = shSel === it.dataset.item ? null : it.dataset.item; popId = shSel; hap("sel"); rShop(); popId = null; return true; }
    const sl = t.closest("[data-slot]"); if (sl) { shSlot = sl.dataset.slot; shSel = null; hap("sel"); rShop(); return true; }
    const by = t.closest("[data-buy]"); if (by) { const x = IT[by.dataset.buy], st = itemState(x);
      if (st === "buy" && SH5.bal >= x.price) SH5.bal -= x.price; else if (st !== "free") return true;
      const bal0 = SH5.bal + (st === "buy" ? x.price : 0); SH5.own.push(x.id); SH5.eq[x.slot] = x.id; shSave(); hap("success"); buyFx(x, bal0); pe("v5shop", x.id); popId = x.id; prep("shop"); popId = null; homePop = true; return true; }
    const wr = t.closest("[data-wear]"); if (wr) { const x = IT[wr.dataset.wear]; if (SH5.eq[x.slot] === x.id) delete SH5.eq[x.slot]; else { SH5.eq[x.slot] = x.id; popId = x.id; homePop = true; } shSave(); hap("light"); rShop(); popId = null; return true; }
    const cl = t.closest("[data-claim]"); if (cl) { qDay(); const q = QUESTS().find((z) => z.id === cl.dataset.claim);
      if (q && q.n >= q.of && !SH5.q.got.includes(q.id)) { SH5.q.got.push(q.id); SH5.bal += q.r; shSave(); hap("success"); rain(14); toast("+" + q.r + " 🍊 за задание"); pe("v5quest", q.id); }
      prep(cur); return true; }
    return false;
  }
  /* 5.1.5: анимация покупки — вспышка, вещь крупно с лучами, салют из мандаринов и снежинок, баланс отсчитывается */
  function buyFx(x, bal0) {
    if (RM) { toast("⛄ Обновка: " + x.name + " — уже на снеговике"); return; }
    const o = document.createElement("div"); o.className = "v5-buy"; o.setAttribute("aria-hidden", "true");
    let parts = ""; const E = ["🍊", "✨", "❄️", "⭐", "🍊", "🎉"];
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3, r = 140 + Math.random() * 150;
      parts += `<i style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-delay:${(0.25 + Math.random() * 0.12).toFixed(2)}s;font-size:${18 + Math.random() * 16}px">${E[i % E.length]}</i>`; }
    o.innerHTML = `<div class="bf-flash"></div><div class="bf-rays"></div><div class="bf-card"><div class="bf-it">${solo(x)}</div><b>Обновка!</b><span>${x.name}</span></div><div class="bf-parts">${parts}</div>`;
    root.appendChild(o);
    o.addEventListener("click", () => o.remove());
    setTimeout(() => o.classList.add("out"), 1500); setTimeout(() => o.remove(), 1900);
    const pills = $$("[data-bal]"), b1 = SH5.bal, t0 = performance.now();
    if (bal0 !== b1) { const tick = (n) => { const k = Math.min(1, (n - t0) / 900), v = Math.round(bal0 + (b1 - bal0) * (1 - Math.pow(1 - k, 3))); pills.forEach((p) => { p.textContent = "🍊 " + v; p.classList.toggle("bal-anim", k < 1); }); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  }
  /* ── прогресс ── */
  const HC = (r) => r == null ? "none" : r >= 1 ? "#1f9d64" : r >= .6 ? "#7cc08f" : r >= .3 ? "#f0b429" : "#e8743b";
  function rProg() {
    const s = streak(), set = daysSet(), g = goalN(), n = todayN();
    let d14 = ""; const d = new Date(); d.setDate(d.getDate() - 13);
    for (let i = 0; i < 14; i++) { d14 += `<i class="${set.has(dayKey(d)) ? "on" + (SEASON ? " snowy" : "") : ""}${i === 13 ? " today" : ""}" title="${d.getDate()}.${d.getMonth() + 1}"></i>`; d.setDate(d.getDate() + 1); }
    $("#v5days").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b>Серия</b><span class="k">рекорд — ${s.best} ${plDays(s.best)}</span></div>
      <div class="days14">${d14}</div><p class="k" style="margin-top:8px">Последние 14 дней. День засчитывается за верный ответ или шаг в 3D.</p>
      <div class="tog" style="margin-top:6px"><span>Цель дня · ${n} из ${g}</span><div class="seg sm" id="v5gsel">${[5, 10, 20].map((x) => `<button type="button" data-goal="${x}" class="${x === g ? "on" : ""}">${x}</button>`).join("")}</div></div>`;
    $$("#progress [data-seg] button").forEach((b) => b.classList.toggle("on", b.dataset.sj === sj));
    const L = bl(sj), sum = bankSum(sj);
    let h = "";
    for (let i = 1; i <= NL[sj]; i++) {
      const tot = BANK[sj][i], x = L[i];
      const tried = x ? x[0] + x[2] : 0, r = x && tried ? x[0] / Math.max(1, tried) : null, c = HC(r);
      h += tot ? `<button type="button" data-bank="${i}" class="${c === "none" ? "none" : ""}" style="${c === "none" ? "" : "background:" + c}" aria-label="Номер ${i}">${i}</button>` : `<button type="button" class="none" disabled>${i}</button>`;
    }
    $("#v5heat").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b>Карта номеров · ${SJ[sj].toLowerCase()}</b><span class="k">${sum.s} из ${sum.n}</span></div>
      <p class="k" style="margin:4px 0 10px">Зелёный — решаешь верно, оранжевый — чаще ошибаешься, серый — ещё не решал. Нажми на номер, чтобы потренировать.</p><div class="heat">${h}</div>`;
    const errs = Object.keys(L).filter((k) => L[k][2] > 0).sort((a, b) => a - b);
    $("#v5errs").innerHTML = `<div style="display:flex;justify-content:space-between;gap:8px"><b>Мои ошибки</b>${sum.w ? `<span class="tag w">${sum.w}</span>` : ""}</div>` +
      (errs.length ? `<p class="k" style="margin:4px 0 6px">Открой номер — задания с ошибкой отмечены красным, реши их ещё раз.</p>` + errs.map((k) => `<button class="errl" type="button" data-bank="${k}"><span>Номер ${k}</span><span class="k">${L[k][2]} ${plTasks(L[k][2])} →</span></button>`).join("")
        : `<p class="empty" style="margin-top:8px">Ошибок пока нет. Реши задания из банка ФИПИ — здесь появятся номера, которые стоит повторить.</p>`);
  }
  /* ── профиль ── */
  const thPref = () => { const t = LS.raw("hb.theme"); return t === "dark" || t === "light" ? t : "auto"; };
  function applyTheme(t) {
    try { if (t === "auto") localStorage.removeItem("hb.theme"); else localStorage.setItem("hb.theme", t); } catch (e) {}
    const sys = window.HB_TG_THEME || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = t === "auto" ? sys : t, html = document.documentElement;
    const apply = () => { html.dataset.theme = next; try { if (window.hbPaint) window.hbPaint(); } catch (e) {} };
    if (html.dataset.theme === next || RM) return apply();
    /* 5.0.2: плавная смена темы — круг расходится от кнопки; где не поддерживается — мягкий переход цветов */
    if (document.startViewTransition && themeXY) {
      const [x, y] = themeXY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      try { const vt = document.startViewTransition(apply);
        vt.ready.then(() => html.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
        return; } catch (e) {}
    }
    html.classList.add("v5-thx"); apply(); clearTimeout(applyTheme.t); applyTheme.t = setTimeout(() => html.classList.remove("v5-thx"), 700);
  }
  let themeXY = null;
  function rProf() {
    const nm = okName(prof.name) ? prof.name : "Без имени";
    $("#profAva").textContent = (okName(prof.name) ? prof.name[0] : "Х").toUpperCase();
    $("#profName").textContent = nm;
    const sub = (prof.subj || []).map((x) => (x === "bio" ? "биология" : "химия")).join(" и ") || "химия";
    $("#profGoal").textContent = ["11 класс", "10 класс и младше", "Родитель", "Репетитор"][prof.who || 0] + " · " + sub + " · цель " + prof.score;
    $$("#v5theme button").forEach((b) => b.classList.toggle("on", b.dataset.th === thPref()));
    $("#v5snowRow").hidden = !SEASON;
    $("#v5snowSw").classList.toggle("on", snowOn);
  }
  /* ── анкета ── */
  function rOnb(id) {
    const i = ONB.indexOf(id);
    $("#" + id + " .dots").innerHTML = ONB.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("");
    if (id === "o1") { $("#nameIn").value = okName(prof.name) ? prof.name : ""; setName(); }
    if (id === "o2") $$("#who .opt").forEach((o, k) => o.classList.toggle("on", k === (prof.who || 0)));
    if (id === "o3") $$("#subj .tile").forEach((t) => { const on = (prof.subj || []).includes(t.dataset.k); t.dataset.on = on ? "1" : "0"; t.style.borderColor = on ? "var(--acc)" : "transparent"; });
    if (id === "o4") { $("#goal").value = prof.score; $("#goalN").textContent = prof.score; }
    if (id === "o5") $$("#how .opt").forEach((o, k) => o.classList.toggle("on", k === (prof.how || 0)));
  }
  function setName() {
    const v = $("#nameIn").value.trim(), ok = okName(v);
    if (ok) prof.name = v;
    $("#bubble").textContent = ok ? "Привет, " + v + "!" : "Привет!";
  }
  { const c1 = $("#o1 .cta"); c1.classList.remove("cta"); c1.classList.add("cta1"); $("#nameIn").after(c1); }
  $("#nameIn").setAttribute("enterkeyhint", "done");
  const unscroll = () => setTimeout(() => { try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) {} }, 60);
  $("#nameIn").addEventListener("focus", unscroll);
  $("#nameIn").addEventListener("blur", unscroll);
  $("#o1").addEventListener("pointerdown", (e) => { if (e.target !== $("#nameIn") && document.activeElement === $("#nameIn")) $("#nameIn").blur(); });
  $("#nameIn").addEventListener("input", setName);
  $("#nameIn").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#nameIn").blur(); show("o2"); } });
  $$("#subj .tile").forEach((t, k) => { t.dataset.k = k ? "bio" : "chem"; t.addEventListener("click", () => {
    const set = new Set(prof.subj || []); set.has(t.dataset.k) ? set.delete(t.dataset.k) : set.add(t.dataset.k);
    if (!set.size) set.add(t.dataset.k === "chem" ? "bio" : "chem");
    prof.subj = ["chem", "bio"].filter((x) => set.has(x)); rOnb("o3"); hap("sel");
  }); });
  $$("#who .opt").forEach((o, k) => o.addEventListener("click", () => { prof.who = k; rOnb("o2"); hap("sel"); }));
  $$("#how .opt").forEach((o, k) => o.addEventListener("click", () => { prof.how = k; rOnb("o5"); hap("sel"); }));
  $("#goal").addEventListener("input", () => { prof.score = +$("#goal").value; $("#goalN").textContent = prof.score; });
  $("#o5 .btn").textContent = "Готово";

  /* ── серия: шторка ── */
  function openStreak() {
    const s = streak(), set = daysSet(), g = goalN(), n = todayN();
    const d = new Date(), wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd);
    const wk = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((nm, i) => { const k = dayKey(d), on = set.has(k), today = i === wd, fut = i > wd; d.setDate(d.getDate() + 1);
      return `<div class="${on ? "on" : ""}${today ? " today" : ""}"><span>${on ? SI() : today ? "⏳" : "·"}</span><small>${nm}</small></div>`; }).join("");
    $("#v5sheet").innerHTML = `<div class="grab"></div>
      <div class="stk-h"><span class="stk-fire">${SI()}</span><div><b>${s.n} ${plDays(s.n)} подряд</b><span class="k">Рекорд — ${s.best} ${plDays(s.best)}</span></div></div>
      <div class="stk-w">${wk}</div>
      <div class="stk-today"><div style="display:flex;justify-content:space-between;gap:8px"><b>Сегодня</b><span class="k">${n} из ${g} верных</span></div><div class="bar"><i style="width:${Math.min(100, Math.round(n / g * 100))}%"></i></div>
      <p class="k" style="margin-top:6px">${s.today ? (SEASON ? "Снежинка на сегодня уже есть" : "Огонёк на сегодня уже горит") + ". Цель дня — " + g + " верных ответов." : (SEASON ? "Снежинка появится" : "Огонёк загорится") + " после первого верного ответа или шага в 3D."}</p></div>
      <button class="btn" style="margin-top:12px" type="button" data-cont>Решать задания</button>`;
    $("#v5sheet").classList.add("on"); $("#v5shade").classList.add("on");
  }
  const closeSheet = () => { $("#v5sheet").classList.remove("on"); $("#v5shade").classList.remove("on"); };
  $("#v5shade").addEventListener("click", closeSheet);

  /* ── клики ── */
  function openBank(s, line) {
    if (!window.hbOpenBank) return toast("Банк ещё загружается, попробуй через секунду");
    window.hbOpenBank(s, "v5", line || undefined);
  }
  root.addEventListener("click", (e) => {
    const t = e.target;
    if (shAct(t)) return;
    const st = t.closest("[data-streak]"); if (st) { openStreak(); hap("light"); return; }
    const cn = t.closest("[data-cont]"); if (cn) { closeSheet(); const l = lastBank(); openBank(l ? l.s : sj, l ? l.l : null); return; }
    const sg = t.closest("[data-seg] button"); if (sg) { sj = sg.dataset.sj; hap("sel"); cur === "study" ? rStudy() : rProg(); return; }
    const bk = t.closest("[data-bank]"); if (bk) { const v = bk.dataset.bank; openBank(sj, v === "all" ? null : +v); return; }
    const lg = t.closest("[data-legacy]"); if (lg) {
      const k = lg.dataset.legacy, s2 = cur === "profile" ? (window.hbState ? window.hbState.subject : sj) : sj;
      pe("v5legacy", k);
      if (k === "cards") return toLegacy({ subject: "chem", tab: "learn", module: "cards" });
      if (k === "var") return toLegacy({ subject: "chem", tab: "var", module: null });
      return toLegacy({ subject: s2, tab: k, module: null });
    }
    const cdir = t.closest("[data-cdir]"); if (cdir && CA()) { CA().cs.dir = cdir.dataset.cdir; CA().csave(); rCards(); hap("sel"); return; }
    const cdk = t.closest("[data-cdeck]"); if (cdk) { cdStart(cdk.dataset.cdeck); rRun(); show("cardrun", e); pe("v5cards", cdk.dataset.cdeck); return; }
    const cda = t.closest("[data-cd]"); if (cda) { cdAnswer(cda.dataset.cd); return; }
    if (t.closest("#flip.cdf")) { if (CD.stage === "ask") cdAnswer("know"); else { CD.flip = !CD.flip; $("#flip").classList.toggle("on", CD.flip); } return; }
    if (t.closest("[data-cdback]")) { show("cards", e, true); hist = hist.filter((x) => x !== "cards"); return; }
    if (t.closest("[data-cdmore]")) { cdStart(CD.deck); rRun(); return; }
    const an = t.closest("[data-anat]"); if (an) { open3d("anat", an.dataset.anat); return; }
    const d3 = t.closest("[data-3d]"); if (d3) { const i = d3.dataset["3d"].indexOf("|"); open3d(d3.dataset["3d"].slice(0, i), d3.dataset["3d"].slice(i + 1)); return; }
    const th = t.closest("[data-th]"); if (th) { const rb = th.getBoundingClientRect(); themeXY = [rb.left + rb.width / 2, rb.top + rb.height / 2]; applyTheme(th.dataset.th); rProf(); hap("sel"); return; }
    if (t.closest("#v5snowSw")) { setSnow(!snowOn); rProf(); hap("sel"); return; }
    const gl = t.closest("[data-goal]"); if (gl) { try { localStorage.setItem("hb.goal.v1", gl.dataset.goal); } catch (er) {} rProg(); hap("sel"); return; }
    if (t.closest("[data-redo]")) { hist = []; show("o1"); return; }
    if (t.closest("[data-v5done]")) { prof.done = 1; saveProf(); pe("v5onb", "done"); hist = []; show("home"); eryGo(); yrGo(); return; }
    if (t.closest("[data-chan]")) { const u = "https://t.me/matveri_md"; try { const w = tgw(); if (w && w.openTelegramLink) return w.openTelegramLink(u); } catch (er) {} window.open(u, "_blank", "noopener"); return; }
    const v = t.closest("[data-video]"); if (v) { openPlayer(v.dataset.video); return; }
    if (t.closest("[data-back]")) { show(hist.pop() || "home", e, true); return; }
    const g = t.closest("[data-go]");
    if (g) {
      if (g.dataset.sj) sj = g.dataset.sj;
      if (g.dataset.hub) rHub(+g.dataset.hub);
      if (ONB.includes(cur)) saveProf();
      if (g.closest(".nav")) hist = [];
      hap("sel"); show(g.dataset.go, e); return;
    }
  });
  window.hbBankClosed = ((prev) => function () { try { prev && prev(); } catch (e) {} if (!legacy && cur) prep(cur); })(window.hbBankClosed);

  /* ── Химбио-шорты: плеер ── */
  const pl = $("#player"), SH = window.SHORTS || [];
  const fmt = (t) => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  function pdur(v) { const ds = v.sc.map(([a, b]) => Math.min(9, Math.max(4.2, 2.4 + (a.replace(/<[^>]+>/g, "").length + b.length) / 24))); let acc = 0; const st = ds.map((d) => { const x = acc; acc += d; return x; }); return { ds, st, total: acc }; }
  function shortsRow() {
    const r = $("#shortsRow"); if (!SH.length) { $("#v5shorts").hidden = true; return; }
    r.innerHTML = SH.map((v, i) => `<button class="vid" type="button" data-video="${i}"><div class="th cov" style="background:linear-gradient(155deg,${v.c1} 0%,${v.c2} 80%)"><span class="play"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 1l8 5-8 5z" fill="${v.c2}"/></svg></span><span class="dur">${fmt(pdur(v).total)}</span><span class="hook">${v.hook}</span><span class="big">${v.big}</span><b>${v.title}</b></div><div class="cap">${v.cap}</div></button>`).join("");
  }
  let PV = null, PD = null, pT = 0, pPlay = true, pRate = 1, pLast = 0, pIdx = -1, pRaf = 0;
  function pRender(i) { pIdx = i; const sc = PV.sc[i]; $("#plScene").innerHTML = sc[0]; $("#plSub").textContent = sc[1]; }
  function pUI() { const p = pT / PD.total; $("#plBar").style.width = p * 100 + "%"; $("#plKnob").style.left = p * 100 + "%"; $("#plTime").textContent = fmt(pT) + " / " + fmt(PD.total); $("#plPlay").innerHTML = pPlay ? IC.pause : IC.play; $("#plPlay").setAttribute("aria-label", pPlay ? "Пауза" : "Играть"); }
  function pSeek(t) { pT = Math.max(0, Math.min(PD.total - 0.01, t)); let i = PD.st.length - 1; while (i > 0 && PD.st[i] > pT) i--; if (i !== pIdx) pRender(i); pUI(); }
  function pLoop(n) { if (!pl.classList.contains("on")) return; const dt = Math.min(0.1, Math.max(0, (n - pLast) / 1000)); pLast = n; if (pPlay) { pT += dt * pRate; if (pT >= PD.total - 0.02) { pT = PD.total - 0.01; pPlay = false; } pSeek(pT); } pRaf = requestAnimationFrame(pLoop); }
  let plBack = null;
  function openPlayer(n) {
    PV = SH[+n] || SH[0]; if (!PV) return; PD = pdur(PV);
    pl.style.setProperty("--pc", PV.c2); $("#plStage").style.background = `linear-gradient(155deg,${PV.c1} 0%,${PV.c2} 80%)`; $("#plT").textContent = PV.title; $("#plC").textContent = PV.cap.toUpperCase();
    $("#plTicks").innerHTML = PD.st.slice(1).map((x) => `<b style="left:${x / PD.total * 100}%"></b>`).join("");
    pIdx = -1; pPlay = true; pl.classList.add("on"); pSeek(0); pLast = performance.now(); cancelAnimationFrame(pRaf); pRaf = requestAnimationFrame(pLoop);
    pe("v5short", String(n));
    try { const w = tgw(); if (w && w.BackButton) { plBack = closePlayer; w.BackButton.onClick(plBack); w.BackButton.show(); } } catch (e) {}
  }
  function closePlayer() {
    pl.classList.remove("on"); cancelAnimationFrame(pRaf);
    try { const w = tgw(); if (w && w.BackButton && plBack) { w.BackButton.offClick(plBack); w.BackButton.hide(); } } catch (e) {} plBack = null;
  }
  const IC = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="3" height="14" rx="1"/><path d="M20 5v14L8.5 12z"/></svg>', next: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="17" y="5" width="3" height="14" rx="1"/><path d="M4 5v14l11.5-7z"/></svg>' };
  $("#plPrev").innerHTML = IC.prev; $("#plNext").innerHTML = IC.next;
  $("#plX").onclick = closePlayer; $("#plX").setAttribute("aria-label", "Закрыть");
  const pToggle = () => { if (!pPlay && pT >= PD.total - 0.05) pSeek(0); pPlay = !pPlay; pLast = performance.now(); const o = $("#plPause"); o.innerHTML = pPlay ? IC.play : IC.pause; o.classList.remove("on"); void o.offsetWidth; o.classList.add("on"); pUI(); };
  $("#plStage").onclick = pToggle; $("#plPlay").onclick = pToggle;
  $("#plPrev").onclick = () => { let i = pIdx; if (pT - PD.st[i] < 1.2 && i > 0) i--; pIdx = -1; pSeek(PD.st[i]); };
  $("#plNext").onclick = () => { if (pIdx < PD.st.length - 1) { const i = pIdx + 1; pIdx = -1; pSeek(PD.st[i]); } };
  $("#plRate").onclick = (e) => { pRate = pRate === 1 ? 1.5 : pRate === 1.5 ? 0.75 : 1; e.target.textContent = (pRate === 0.75 ? "0,75" : pRate === 1.5 ? "1,5" : "1") + "×"; };
  { const sk = $("#plSeek"); let drag = false; const at = (e) => { const r = sk.getBoundingClientRect(); pSeek((e.clientX - r.left) / r.width * PD.total); };
    sk.addEventListener("pointerdown", (e) => { drag = true; try { sk.setPointerCapture(e.pointerId); } catch (_) {} at(e); });
    sk.addEventListener("pointermove", (e) => { if (drag) at(e); }); sk.addEventListener("pointerup", () => (drag = false)); sk.addEventListener("pointercancel", () => (drag = false)); }

  /* ── гирлянда, снег, холмы ── */
  const g = $("#v5gar"), cols = ["#C2185B", "#ffb547", "#1f9d64", "#2f80c9"];
  let tk = 0, tw = null;
  function drawGarland() {
    const w = Math.max(320, root.clientWidth || 390), n = Math.max(2, Math.round(w / 48));
    let d = "M0 3 Q 24 16 48 5"; for (let i = 2; i <= n; i++) d += ` T ${Math.round(i * w / n)} 5`;
    let gs = `<path class="wire" d="${d}" stroke="#8aa3bd" stroke-width="1.4" fill="none"/>`;
    const step = 17, nb = Math.round(w / step), C2 = ["#ff3d7f", "#ffc23a", "#2ee59d", "#4fb3ff", "#c58bff"];
    for (let i = 0; i < nb; i++) { const cx = 8 + i * step, cy = i % 2 ? 10.5 : 13.5, c = C2[i % 5];
      gs += `<g class="bulb" style="transition-delay:${0.5 + Math.min(i, 40) * 0.05}s"><circle class="glow" cx="${cx}" cy="${cy}" r="9" fill="${c}" style="animation-delay:${(i * 0.37) % 2.4}s"/><circle cx="${cx}" cy="${cy}" r="4.3" fill="${c}"/><circle cx="${cx - 1.3}" cy="${cy - 1.4}" r="1.3" fill="#fff" opacity=".85"/></g>`; }
    g.setAttribute("viewBox", `0 0 ${w} 26`); g.style.setProperty("--gl", w + 80); g.innerHTML = gs;
  }
  drawGarland();
  function garlandIn() { g.classList.remove("in"); void g.getBoundingClientRect(); g.classList.add("in"); clearInterval(tw); if (RM) return; setTimeout(() => { tw = setInterval(() => { if (document.hidden || legacy) return; tk++; g.querySelectorAll(".bulb").forEach((b, i) => (b.style.opacity = (i + tk) % 4 === 0 ? 0.55 : 1)); }, 600); }, 2000); }
  const cv = $("#v5snow"), ctx = cv.getContext("2d"), DPR = Math.min(2, window.devicePixelRatio || 1);
  let W = 0, H = 0, fl = [], snowOn = SEASON && LS.raw("hb.v5.snow") !== "0", push = 0, sA = 0, raf = 0;
  function rs() { const w0 = W; W = root.clientWidth; if (W > 0 && Math.abs(W - w0) > 40) { fl.forEach((f) => (f.x = Math.random() * W)); drawGarland(); } H = root.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + "px"; cv.style.height = H + "px"; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  const NF = Math.round(Math.min(120, Math.max(50, (window.innerWidth * window.innerHeight) / 4200)));
  for (let i = 0; i < NF; i++) fl.push({ x: Math.random() * 2000, y: -Math.random() * 900 - 10, r: Math.random() * 2.4 + 0.8, v: Math.random() * 0.6 + 0.35, d: Math.random() * 6, z: Math.random() * 0.8 + 0.4 });
  const hills = $("#hills");
  function loop() {
    raf = 0; if (document.hidden || legacy) return;
    ctx.clearRect(0, 0, W, H); const p = push; push *= 0.85; sA += ((snowOn ? 1 : 0) - sA) * 0.06; if (!snowOn && sA < 0.01) sA = 0; ctx.globalAlpha = sA;
    if (sA > 0) { const dark = document.documentElement.dataset.theme === "dark";
      for (const f of fl) { f.y += f.v - p * 0.06 * f.z; f.d += 0.012; f.x += Math.sin(f.d) * 0.35; if (f.y > H + 6) { if (snowOn) { f.y = -6; f.x = Math.random() * W; } else f.dead = 1; }
        if (f.x > W + 10) f.x = Math.random() * W;
        if (f.dead || f.y < -8) continue; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fillStyle = dark ? "rgba(232,243,250,.85)" : "rgba(120,175,220,.75)"; ctx.fill();
        if (!dark) { ctx.beginPath(); ctx.arc(f.x - f.r * 0.3, f.y - f.r * 0.3, f.r * 0.45, 0, 7); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill(); } } }
    if (sA > 0 || snowOn) raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf && (snowOn || sA > 0) && !RM) raf = requestAnimationFrame(loop); };
  function snowFromTop() { sA = 1; fl.forEach((f) => { f.dead = 0; f.y = -Math.random() * H * 0.9 - 10; f.x = Math.random() * W; }); }
  function setSnow(on) {
    snowOn = on; try { localStorage.setItem("hb.v5.snow", on ? "1" : "0"); } catch (e) {}
    g.style.display = on ? "" : "none"; if (on) { snowFromTop(); garlandIn(); } else fl.forEach((f) => (f.dead = 0));
    kick(); if (cur === "home") rHome();
  }
  $$(".scr").forEach((s) => { let last = 0; s.addEventListener("scroll", () => { const y = s.scrollTop, dy = y - last; last = y; push += dy; hills.style.transform = `translateY(${Math.min(y * 0.12, 30)}px)`; hills.style.opacity = Math.max(0, 1 - y / 500); kick(); }, { passive: true }); });
  document.addEventListener("visibilitychange", kick);

  /* ── ссылка ?start=ery: новичок сначала проходит анкету, потом попадает в игру ── */
  let eryWait = 0, yrWait = 0;
  function yrGo() { if (!yrWait) return; let n = 0; const go = () => { if (document.body.classList.contains("locked")) { if (n++ < 600) setTimeout(go, 1000); return; } yrWait = 0; if (window.HBYEAR.ok()) window.HBYEAR.open(); else toast("Итоги года откроются в декабре"); }; setTimeout(go, 1500); }
  function eryGo() { if (!eryWait) return; let n = 0; const go = () => { if (document.body.classList.contains("locked")) { if (n++ < 600) setTimeout(go, 1000); return; } const a = eryWait; eryWait = 0; open3d("anat", a); }; setTimeout(go, 1300); }

  /* ── старт ── */
  function start() {
    document.body.appendChild(root);
    rs(); try { new ResizeObserver(rs).observe(root); } catch (e) { window.addEventListener("resize", rs); }
    shortsRow();
    if (!SEASON || !snowOn) g.style.display = "none";
    const h = window.HB_START || (location.hash.length > 1 && location.hash.indexOf("=") < 0 ? location.hash.slice(1) : "");
    if (h && h !== "home" && h !== "v5" && h !== "pomo" && h !== "itogi" && !/^(ery|swap)/.test(h)) {
      /* ссылка из бота ведёт в раздел — открываем его, оболочка ждёт под нижним меню */
      cur = "home"; prep("home"); $("#home").classList.add("on");
      legacy = true; document.body.classList.add("v5-legacy");
      $$(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.go === "study"));
      if (SEASON && snowOn) garlandIn();
      return;
    }
    document.body.classList.add("v5-on");
    show(prof.done ? "home" : "o1");
    if (h === "itogi" && window.HBYEAR) { yrWait = 1; if (prof.done) yrGo(); }
    if (/^(ery|swap)/.test(h)) { eryWait = h; if (prof.done) eryGo(); }
    if (h === "pomo" && prof.done && window.HBPM) setTimeout(() => window.HBPM.open(), 1500);
    if (SEASON && snowOn) { setTimeout(() => { garlandIn(); snowFromTop(); kick(); }, 900); }
  }
  /* iOS: клавиатура сдвигает страницу — в оболочке возвращаем её на место */
  const lockSync = () => document.documentElement.classList.toggle("v5-lock", document.body.classList.contains("v5-on"));
  try { new MutationObserver(lockSync).observe(document.body, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
  const back0 = () => { if (!document.body.classList.contains("v5-on")) return; setTimeout(() => { if (window.scrollY || document.documentElement.scrollTop) { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; } }, 80); };
  document.addEventListener("focusout", back0, true);
  try { window.visualViewport && window.visualViewport.addEventListener("resize", back0); } catch (e) {}
  { let n = 0, tm = 0; root.addEventListener("click", (e) => { if (!e.target.closest(".ver5")) return; n = Date.now() - tm < 900 ? n + 1 : 1; tm = Date.now();
      if (n >= 5) { n = 0; FILM = !FILM; try { localStorage.setItem("hb.v5.film.on", FILM ? "1" : "0"); } catch (er) {} loadShop(); shSave(); hap("success");
        toast(FILM ? "🎬 Режим съёмки: все вещи открыты, 🍊 999. Твой настоящий гардероб не тронут" : "Режим съёмки выключен — вернулся твой гардероб"); prep(cur); } }); }
  /* 5.1.3: снеговик гуляет по главной — ходит вдоль нижнего края, останавливается, оставляет следы на снегу */
  const WK = { x: 30, dir: 1, v: 26, pause: 0, raf: 0, last: 0, step: 0 };
  function walkKick() { if (!WK.raf && cur === "home" && !legacy && !RM) { WK.last = performance.now(); WK.raf = requestAnimationFrame(walkLoop); } }
  function walkLoop(t) {
    WK.raf = 0;
    if (cur !== "home" || legacy || document.hidden) return;
    const el = $("#v5walk"), dt = Math.min(0.05, (t - WK.last) / 1000); WK.last = t;
    const max = Math.max(40, root.clientWidth - el.offsetWidth - 8), lo = Math.max(8, (root.clientWidth - 560) / 2), hi = Math.min(max, lo + 560 - el.offsetWidth);
    if (WK.pause > 0) { WK.pause -= dt; el.classList.add("idle"); }
    else {
      el.classList.remove("idle");
      WK.x += WK.dir * WK.v * dt; WK.step += WK.v * dt;
      if (WK.x > hi) { WK.x = hi; WK.dir = -1; WK.pause = 1.2 + Math.random() * 1.5; }
      if (WK.x < lo) { WK.x = lo; WK.dir = 1; WK.pause = 1.2 + Math.random() * 1.5; }
      if (Math.random() < dt * 0.12) WK.pause = 1 + Math.random() * 2;
      if (WK.step > 18) { WK.step = 0; print(WK.x + el.offsetWidth / 2 + (Math.random() * 10 - 5)); }
    }
    el.style.transform = `translateX(${WK.x.toFixed(1)}px)`; el.style.setProperty("--lean", WK.pause > 0 ? "0deg" : WK.dir * 5 + "deg");
    WK.raf = requestAnimationFrame(walkLoop);
  }
  function print(x) {
    if (!snowOn) return;
    const p = document.createElement("i"); p.style.left = x + "px"; $("#v5prints").appendChild(p); setTimeout(() => p.remove(), 2600);
  }
  document.addEventListener("visibilitychange", walkKick);
  window.HB5 = { man: () => ({ svg: manSvg(SH5.eq), defs: SM.defs }), show, toLegacy, leaveLegacy, refresh: () => cur && !ONB.includes(cur) && prep(cur), addBal: (n) => { SH5.bal += n; shSave(); $$("[data-bal]").forEach((b) => (b.textContent = "🍊 " + SH5.bal)); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
