/* v4.27 — интерактивы для тем, которые выбрали в опросе: строение атома, химическая связь,
   качественные реакции кислородсодержащих, задачи по генетике (решётка Пеннета), генетический код.
   Каждый виджет: window.HB_W[name](el) рисует себя внутрь el. */
(() => {
  const css = `
.hw{margin:0 0 14px;padding:14px;border-radius:18px;border:1.5px solid var(--accent);background:var(--surface);max-width:720px}
.hw h3{margin:0 0 4px;font:700 16px/1.2 var(--font-display)}.hw .hw-sub{margin:0 0 10px;font-size:13px;color:var(--ink-2)}
.hw-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}
.hw-row label{font-size:12.5px;color:var(--ink-2);margin-right:2px}
.hw select,.hw input[type=text]{padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:600 14px/1.1 var(--font-body);max-width:100%}
.hw input[type=text]{font-family:var(--font-mono);letter-spacing:.04em;width:100%}
.hw-b{padding:8px 11px;border-radius:10px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:600 13px/1 var(--font-body);cursor:pointer}
.hw-b.on{background:var(--accent);border-color:var(--accent);color:#fff}
.hw-out{margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--surface-2);font-size:14px;line-height:1.45}
.hw-out b{font-family:var(--font-mono)}.hw-out .hw-k{color:var(--ink-2);font-size:12.5px}
.hw-orb{display:flex;flex-wrap:wrap;gap:10px 14px;margin:6px 0 2px}
.hw-sh{display:flex;flex-direction:column;align-items:center;gap:3px}.hw-sh i{font:600 11px/1 var(--font-mono);color:var(--ink-2);font-style:normal}
.hw-bx{display:flex}.hw-bx span{display:grid;place-items:center;width:24px;height:28px;border:1.5px solid var(--ink-2);margin-left:-1.5px;font:700 13px/1 var(--font-mono);color:var(--accent);background:var(--surface)}
.hw-bx span:first-child{margin-left:0}
.hw-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.hw-tags span{padding:5px 9px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font:600 12px/1 var(--font-body)}
.hw-bar{height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin:6px 0}.hw-bar i{display:block;height:100%;background:var(--accent)}
.hw-g{display:grid;gap:3px;margin:8px 0;overflow-x:auto}.hw-g div{padding:7px 4px;border-radius:8px;text-align:center;font:600 13px/1.2 var(--font-mono);background:var(--surface-2);min-width:0}
.hw-g .h{background:transparent;color:var(--ink-2);font-size:12px}.hw-g .d{background:var(--accent-soft);color:var(--accent)}
.hw-seq{font:600 14px/1.6 var(--font-mono);word-break:break-word}.hw-seq u{text-decoration:none;padding:1px 3px;border-radius:5px;background:var(--accent-soft);margin-right:3px}
.hw-warn{color:var(--bad);font-size:13px;margin-top:6px}
@media (max-width:380px){.hw{padding:11px}.hw-bx span{width:21px;height:25px}.hw-g div{font-size:11.5px;padding:7px 1px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const W = (window.HB_W = window.HB_W || {});
  const sub = (s) => String(s).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
  const sup = (n) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);

  /* ───── 1. Строение атома ───── */
  const AM = [1,4,7,9,11,12,14,16,19,20,23,24,27,28,31,32,35,40,39,40,45,48,51,52,55,56,59,59,64,65,70,73,75,79,80,84];
  const EL = "H Водород|He Гелий|Li Литий|Be Бериллий|B Бор|C Углерод|N Азот|O Кислород|F Фтор|Ne Неон|Na Натрий|Mg Магний|Al Алюминий|Si Кремний|P Фосфор|S Сера|Cl Хлор|Ar Аргон|K Калий|Ca Кальций|Sc Скандий|Ti Титан|V Ванадий|Cr Хром|Mn Марганец|Fe Железо|Co Кобальт|Ni Никель|Cu Медь|Zn Цинк|Ga Галлий|Ge Германий|As Мышьяк|Se Селен|Br Бром|Kr Криптон".split("|").map((x, i) => { const [s, n] = x.split(" "); return { z: i + 1, s, n }; });
  const ORD = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p"], CAP = { s: 2, p: 6, d: 10 }, KO = { s: 1, p: 3, d: 5 };
  const SHOW = ["1s", "2s", "2p", "3s", "3p", "3d", "4s", "4p", "4d"];
  function ground(z) {
    const c = {}; let e = z;
    for (const o of ORD) { const k = Math.min(e, CAP[o[1]]); if (k) c[o] = k; e -= k; if (!e) break; }
    if (z === 24) { c["3d"] = 5; c["4s"] = 1; } if (z === 29) { c["3d"] = 10; c["4s"] = 1; }
    return c;
  }
  function ion(c, q) {
    c = { ...c };
    if (q > 0) { let r = q; for (const o of ["4p", "4s", "3d", "3p", "3s", "2p", "2s", "1s"]) { while (r && c[o]) { c[o]--; r--; } if (!c[o]) delete c[o]; } }
    if (q < 0) { let a = -q; for (const o of ORD) { const k = Math.min(a, CAP[o[1]] - (c[o] || 0)); if (k > 0) { c[o] = (c[o] || 0) + k; a -= k; } if (!a) break; } }
    return c;
  }
  const unp = (n, k) => (n <= k ? n : 2 * k - n);
  const unpaired = (c) => Object.entries(c).reduce((a, [o, n]) => a + unp(n, KO[o[1]]), 0);
  const cfgStr = (c) => SHOW.filter((o) => c[o]).map((o) => o + sup(c[o])).join(" ");
  function excite(c) {
    const n = Math.max(...Object.keys(c).map((o) => +o[0])), lv = ["s", "p", "d"].map((l) => n + l).filter((o) => !(n === 2 && o[1] === "d") && !(n === 1 && o[1] !== "s"));
    for (const src of [n + "p", n + "s"]) {
      const k = KO[src[1]], cnt = c[src] || 0; if (cnt <= k) continue;
      const dst = lv.find((o) => "spd".indexOf(o[1]) > "spd".indexOf(src[1]) && (c[o] || 0) < KO[o[1]]);
      if (!dst) continue; const r = { ...c }; r[src]--; r[dst] = (r[dst] || 0) + 1; return r;
    }
    return null;
  }
  function boxes(o, n) {
    const k = KO[o[1]], a = Array.from({ length: k }, (_, i) => (n > i ? "↑" : "") + (n > k + i ? "↓" : ""));
    return `<div class="hw-sh"><div class="hw-bx">${a.map((x) => `<span>${x}</span>`).join("")}</div><i>${o}</i></div>`;
  }
  W.atom = (el) => {
    let z = 26, q = 0, ex = 0;
    el.innerHTML = `<div class="hw"><h3>Собери атом</h3><p class="hw-sub">Выбери элемент — орбитали заполнятся по Клечковскому, Хунду и Паули. Сделай ион или возбуди атом.</p>
      <div class="hw-row"><select data-a="el">${EL.map((e) => `<option value="${e.z}"${e.z === z ? " selected" : ""}>${e.z} · ${e.s} — ${e.n}</option>`).join("")}</select></div>
      <div class="hw-row"><label>Заряд:</label>${[-2, -1, 0, 1, 2, 3].map((v) => `<button type="button" class="hw-b" data-q="${v}">${v > 0 ? "+" + v : v === 0 ? "атом" : "−" + -v}</button>`).join("")}<button type="button" class="hw-b" data-a="ex">⚡ Возбудить</button></div>
      <div data-a="out"></div></div>`;
    const out = el.querySelector('[data-a="out"]');
    function draw() {
      const E = EL[z - 1]; let c = ion(ground(z), q), msg = "";
      const dBlock = z >= 21 && z <= 30;
      if (ex && q === 0) { if (dBlock) { msg = "Для d-элементов возбуждённые состояния в ЕГЭ не разбирают."; ex = 0; } else { let k = 0; for (; k < ex; k++) { const r = excite(c); if (!r) break; c = r; } if (k < ex) { msg = k ? "Больше распаривать нечего." : "Возбуждение невозможно: на внешнем уровне нет свободных орбиталей" + (z <= 10 ? " (на 2-м уровне нет d-подуровня)" : "") + "."; ex = k; } } }
      const ne = Object.values(c).reduce((a, b) => a + b, 0), n = Math.max(1, ...Object.keys(c).map((o) => +o[0]));
      const per = Math.max(...Object.keys(ground(z)).map((o) => +o[0]));
      const g = ground(z), outer = (g[per + "s"] || 0) + (g[per + "p"] || 0), val = dBlock ? (g["4s"] || 0) + (g["3d"] || 0) : outer;
      const name = q ? `${E.s}${q ? sup(Math.abs(q)) + (q > 0 ? "⁺" : "⁻") : ""}`.replace("¹⁺", "⁺").replace("¹⁻", "⁻") : E.s + (ex ? "*".repeat(ex) : "");
      const grp = dBlock ? `побочная подгруппа (d-элемент), ${val} валентных e (4s + 3d)` : z === 2 ? "VIIIA (благородный газ)" : `группа ${["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"][outer]}A`;
      out.innerHTML = `<div class="hw-orb">${SHOW.filter((o) => c[o] || (o === n + "p" && n > 1 && ex) || (o === n + "d" && ex && c[o])).map((o) => boxes(o, c[o] || 0)).join("")}</div>
        <div class="hw-out"><b>${name}: ${cfgStr(c)}</b><br><span class="hw-k">p⁺ = ${z} · n⁰ = ${AM[z - 1] - z} (для ${sup(AM[z - 1])}${E.s}) · e⁻ = ${ne}</span>
        <div class="hw-tags"><span>${per}-й период</span><span>${grp}</span><span>неспаренных e: ${unpaired(c)}</span>${ex ? `<span>валентность ${unpaired(c)}</span>` : ""}</div>
        ${msg ? `<p class="hw-warn">${msg}</p>` : ""}${z === 24 || z === 29 ? `<p class="hw-k" style="margin-top:6px">⚠️ Провал электрона: один электрон с 4s перешёл на 3d — ${z === 24 ? "3d⁵ устойчивее" : "3d¹⁰ устойчивее"}.</p>` : ""}</div>`;
      el.querySelectorAll("[data-q]").forEach((b) => b.classList.toggle("on", +b.dataset.q === q));
      el.querySelector('[data-a="ex"]').classList.toggle("on", ex > 0);
    }
    el.querySelector('[data-a="el"]').addEventListener("change", (e) => { z = +e.target.value; q = 0; ex = 0; draw(); });
    el.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { q = +b.dataset.q; ex = 0; if (q < 0 && z > 18 && z < 31) q = 0; if (z - q < 0) q = 0; draw(); }));
    el.querySelector('[data-a="ex"]').addEventListener("click", () => { q = 0; ex++; draw(); });
    draw();
  };

  /* ───── 2. Химическая связь ───── */
  const BE = { H: [2.2, "Водород"], Li: [0.98, "Литий"], Na: [0.93, "Натрий"], K: [0.82, "Калий"], Mg: [1.31, "Магний"], Ca: [1.0, "Кальций"], Al: [1.61, "Алюминий"], Fe: [1.83, "Железо"], Cu: [1.9, "Медь"],
    C: [2.55, "Углерод"], Si: [1.9, "Кремний"], N: [3.04, "Азот"], P: [2.19, "Фосфор"], O: [3.44, "Кислород"], S: [2.58, "Сера"], F: [3.98, "Фтор"], Cl: [3.16, "Хлор"], Br: [2.96, "Бром"], I: [2.66, "Йод"] };
  const MET = new Set(["Li", "Na", "K", "Mg", "Ca", "Al", "Fe", "Cu"]), VM = { Li: 1, Na: 1, K: 1, Mg: 2, Ca: 2, Al: 3 }, VN = { H: 1, F: 1, Cl: 1, Br: 1, I: 1, O: 2, S: 2, N: 3, P: 3, C: 4, Si: 4 };
  const NN = { "C,O": "CO₂ (и CO)", "O,S": "SO₂, SO₃", "N,O": "NO, NO₂, N₂O₅ и др.", "O,P": "P₂O₅ (P₄O₁₀)", "O,Si": "SiO₂", "C,S": "CS₂", "C,Cl": "CCl₄", "Cl,P": "PCl₃, PCl₅", "C,Si": "SiC", "Cl,O": "Cl₂O₇ и др.", "F,O": "OF₂", "N,Cl": "NCl₃", "Cl,F": "ClF₃ и др.", "Cl,S": "SCl₂" };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function formula(a, b) {
    if (a === b) return { H: "H₂", N: "N₂", O: "O₂ (и O₃)", F: "F₂", Cl: "Cl₂", Br: "Br₂", I: "I₂", P: "P₄ (белый фосфор)", S: "S₈", C: "C (алмаз, графит)", Si: "Si" }[a] || a;
    const m = MET.has(a) ? a : MET.has(b) ? b : null, x = m === a ? b : a;
    if (m && !MET.has(x)) { if (!VM[m]) return m === "Fe" ? `${m}${x}… (Fe +2 / +3)` : `${m}${x}… (Cu +1 / +2)`; const vm = VM[m], vx = VN[x], d = gcd(vm, vx), i = vx / d, j = vm / d; return m + (i > 1 ? sub(i) : "") + x + (j > 1 ? sub(j) : ""); }
    if (m) return "сплав / интерметаллид";
    if (a === "H" || b === "H") { const y = a === "H" ? b : a, v = VN[y]; const pre = ["F", "Cl", "Br", "I", "O", "S"].includes(y); return pre ? "H" + (v > 1 ? sub(v) : "") + y : y + "H" + sub(v); }
    return NN[[a, b].sort().join(",")] || "—";
  }
  W.bond = (el) => {
    const opts = (sel) => Object.entries(BE).map(([s, [e, n]]) => `<option value="${s}"${s === sel ? " selected" : ""}>${s} — ${n} (ЭО ${e.toFixed(2).replace(".", ",")})</option>`).join("");
    el.innerHTML = `<div class="hw"><h3>Какая связь между атомами?</h3><p class="hw-sub">Выбери два элемента — увидишь тип связи, разницу электроотрицательностей и решётку.</p>
      <div class="hw-row"><select data-b="1">${opts("Na")}</select><select data-b="2">${opts("Cl")}</select></div><div data-b="out"></div></div>`;
    const out = el.querySelector('[data-b="out"]');
    function draw() {
      const a = el.querySelector('[data-b="1"]').value, b = el.querySelector('[data-b="2"]').value, ea = BE[a][0], eb = BE[b][0], d = Math.abs(ea - eb);
      let t, lat, why;
      if (a === b) { if (MET.has(a)) { t = "металлическая"; lat = "металлическая"; why = "Атомы металла отдают электроны в общий «электронный газ»."; } else { t = "ковалентная неполярная"; lat = ["C", "Si"].includes(a) ? "атомная" : "молекулярная"; why = "Одинаковые атомы — общая пара посередине."; } }
      else if (MET.has(a) && MET.has(b)) { t = "металлическая (сплав)"; lat = "металлическая"; why = "Оба элемента — металлы."; }
      else if (MET.has(a) || MET.has(b)) { t = "ионная"; lat = "ионная"; why = "Металл отдаёт электроны неметаллу — образуются ионы."; }
      else { t = "ковалентная полярная"; const k = [a, b].sort().join(","); lat = k === "O,Si" || k === "C,Si" ? "атомная" : "молекулярная"; why = `Пара смещена к ${ea > eb ? a : b} — он электроотрицательнее.`; }
      out.innerHTML = `<div class="hw-out"><b>${formula(a, b)}</b> · связь <b>${t}</b><br><span class="hw-k">ΔЭО = |${ea.toFixed(2).replace(".", ",")} − ${eb.toFixed(2).replace(".", ",")}| = ${d.toFixed(2).replace(".", ",")}</span>
        <div class="hw-bar"><i style="width:${Math.min(100, (d / 3.2) * 100)}%"></i></div>
        <div class="hw-tags"><span>решётка: ${lat}</span>${t === "ионная" && d < 1.7 ? "<span>ΔЭО невелика, но в ЕГЭ металл + неметалл = ионная</span>" : ""}</div><p class="hw-k" style="margin-top:6px">${why}</p></div>`;
    }
    el.querySelectorAll("select").forEach((s) => s.addEventListener("change", draw)); draw();
  };

  /* ───── 3. Качественные реакции кислородсодержащих ───── */
  const QS = ["Этанол", "Глицерин", "Фенол", "Этаналь", "Ацетон", "Муравьиная кислота", "Уксусная кислота", "Глюкоза"];
  const QR = ["Na", "NaOH", "Cu(OH)₂ без нагревания", "Cu(OH)₂ при нагревании", "Ag₂O (аммиачный р-р)", "Бромная вода", "FeCl₃", "NaHCO₃"];
  const no = "Реакции нет — видимых изменений.";
  const QM = [
    ["Выделяется водород: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑", no + " Одноатомные спирты со щелочами не реагируют.", no + " Синий раствор дают только многоатомные спирты.", "Голубой осадок лишь чернеет (Cu(OH)₂ → CuO), этанол не реагирует.", no, no, no, no],
    ["Выделяется водород (все три группы OH).", no, "Осадок растворяется — ярко-синий раствор (глицерат меди). Качественная реакция на многоатомные спирты.", "Ярко-синий раствор, как и без нагревания.", no, no, no, no],
    ["Выделяется водород: 2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂↑", "Фенолят натрия: C₆H₅OH + NaOH → C₆H₅ONa + H₂O. Мутная эмульсия становится прозрачной.", no, no, no, "Белый осадок 2,4,6-трибромфенола: C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr", "Фиолетовое окрашивание — качественная реакция на фенол.", no + " Фенол слабее угольной кислоты."],
    [no, no, no + " (голубой осадок остаётся)", "Красный осадок Cu₂O: CH₃CHO + 2Cu(OH)₂ → CH₃COOH + Cu₂O↓ + 2H₂O", "Серебряное зеркало: CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O", "Бромная вода обесцвечивается: CH₃CHO + Br₂ + H₂O → CH₃COOH + 2HBr", no, no],
    [no, no, no, no, no + " Кетоны не дают серебряного зеркала.", no, no, no],
    ["Выделяется водород: 2HCOOH + 2Na → 2HCOONa + H₂↑", "Нейтрализация без видимых признаков: HCOOH + NaOH → HCOONa + H₂O", "Осадок растворяется — голубой раствор формиата меди(II).", "Красный осадок Cu₂O — в HCOOH есть альдегидная группа.", "Серебряное зеркало: HCOOH окисляется до CO₂ (H₂CO₃).", "Обесцвечивание: HCOOH + Br₂ → CO₂↑ + 2HBr", "Красное окрашивание (формиат железа(III)) — в ЕГЭ встречается редко.", "Выделяется CO₂: HCOOH + NaHCO₃ → HCOONa + CO₂↑ + H₂O"],
    ["Выделяется водород: 2CH₃COOH + Mg/Na → соль + H₂↑", "Нейтрализация без видимых признаков: CH₃COOH + NaOH → CH₃COONa + H₂O", "Осадок растворяется — голубой раствор ацетата меди(II).", "Голубой раствор, красного осадка нет — альдегидной группы нет.", no, no, "Красно-бурое окрашивание (ацетат железа(III)) — в ЕГЭ встречается редко.", "Выделяется CO₂: CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O"],
    ["Выделяется водород (группы OH).", no, "Ярко-синий раствор — глюкоза как многоатомный спирт.", "При нагревании — красный осадок Cu₂O: работает альдегидная группа.", "Серебряное зеркало: глюкоза → глюконовая кислота.", "Обесцвечивание бромной воды (окисление до глюконовой кислоты).", no, no],
  ];
  W.qual = (el) => {
    let s = 3, r = 4;
    el.innerHTML = `<div class="hw"><h3>Пробирка: вещество + реагент</h3><p class="hw-sub">Выбери вещество и реагент — увидишь, что произойдёт и как это записать.</p>
      <div class="hw-row"><select data-q="s">${QS.map((x, i) => `<option value="${i}"${i === s ? " selected" : ""}>${x}</option>`).join("")}</select><span>+</span><select data-q="r">${QR.map((x, i) => `<option value="${i}"${i === r ? " selected" : ""}>${x}</option>`).join("")}</select></div>
      <div data-q="out"></div><p class="hw-k" style="font-size:12px;color:var(--ink-2);margin:8px 0 0">Совет: пройди одним реагентом по всем веществам — так запоминаются качественные реакции.</p></div>`;
    const out = el.querySelector('[data-q="out"]');
    const draw = () => { const t = QM[s][r], yes = !t.startsWith("Реакции нет"); out.innerHTML = `<div class="hw-out"><span class="hw-tags"><span style="${yes ? "" : "background:var(--surface);color:var(--ink-2)"}">${yes ? "есть признак" : "нет признака"}</span></span><p style="margin:6px 0 0">${t}</p></div>`; };
    el.querySelector('[data-q="s"]').addEventListener("change", (e) => { s = +e.target.value; draw(); });
    el.querySelector('[data-q="r"]').addEventListener("change", (e) => { r = +e.target.value; draw(); });
    draw();
  };

  /* ───── 4. Решётка Пеннета ───── */
  const gam1 = (g) => [...new Set([g[0], g[1]])];
  function cross(p1, p2) {   // p: массив генов вида "Aa"
    const gm = (p) => p.reduce((acc, g) => acc.flatMap((x) => gam1(g).map((y) => x + y)), [""]);
    return { g1: gm(p1), g2: gm(p2) };
  }
  const norm = (a, b) => [a, b].sort((x, y) => (x === x.toUpperCase() ? -1 : 1) - (y === y.toUpperCase() ? -1 : 1) || x.localeCompare(y)).join("");
  const kid = (x, y) => Array.from(x).map((c, i) => norm(c, y[i])).join("");
  const ratio = (m) => { const v = Object.values(m), d = v.reduce(gcd); return Object.entries(m).map(([k, n]) => [k, n / d]); };
  W.punnett = (el) => {
    let mode = "mono", inc = false, P = { mono: ["Aa", "Aa"], di: ["AaBb", "AaBb"], sex: ["XᴬXᵃ", "XᴬY"] };
    const GT = { mono: ["AA", "Aa", "aa"], di: ["AABB", "AABb", "AaBB", "AaBb", "AAbb", "Aabb", "aaBB", "aaBb", "aabb"], fem: ["XᴬXᴬ", "XᴬXᵃ", "XᵃXᵃ"], mal: ["XᴬY", "XᵃY"] };
    el.innerHTML = `<div class="hw"><h3>Реши скрещивание</h3><p class="hw-sub">Выбери тип задачи и генотипы родителей — тренажёр выпишет гаметы, построит решётку Пеннета и посчитает расщепление.</p>
      <div class="hw-row">${[["mono", "Моногибридное"], ["di", "Дигибридное"], ["sex", "Сцеплено с X"]].map(([k, t]) => `<button type="button" class="hw-b" data-p="${k}">${t}</button>`).join("")}</div>
      <div class="hw-row" data-p="sel"></div><div data-p="out"></div></div>`;
    const out = el.querySelector('[data-p="out"]'), sel = el.querySelector('[data-p="sel"]');
    function selects() {
      const o = (list, v) => list.map((x) => `<option${x === v ? " selected" : ""}>${x}</option>`).join("");
      const l1 = mode === "sex" ? GT.fem : GT[mode], l2 = mode === "sex" ? GT.mal : GT[mode];
      sel.innerHTML = `<label>${mode === "sex" ? "♀ мать" : "P₁"}</label><select data-p="1">${o(l1, P[mode][0])}</select><span>×</span><label>${mode === "sex" ? "♂ отец" : "P₂"}</label><select data-p="2">${o(l2, P[mode][1])}</select>${mode === "mono" ? `<button type="button" class="hw-b${inc ? " on" : ""}" data-p="inc">Неполное доминирование</button>` : ""}`;
      sel.querySelectorAll("select").forEach((s, i) => s.addEventListener("change", () => { P[mode][i] = s.value; draw(); }));
      const ib = sel.querySelector('[data-p="inc"]'); if (ib) ib.addEventListener("click", () => { inc = !inc; selects(); draw(); });
    }
    function draw() {
      el.querySelectorAll("[data-p=mono],[data-p=di],[data-p=sex]").forEach((b) => b.classList.toggle("on", b.dataset.p === mode));
      let g1, g2, cell, phen;
      if (mode === "sex") {
        const xs = (g) => g.match(/X[ᴬᵃ]|Y/g);
        g1 = [...new Set(xs(P.sex[0]))]; g2 = xs(P.sex[1]);
        const w1 = xs(P.sex[0]), w2 = xs(P.sex[1]);
        cell = (a, b) => (b === "Y" ? a + "Y" : [a, b].sort((x, y) => (x === "Xᴬ" ? -1 : 1) - (y === "Xᴬ" ? -1 : 1)).join(""));
        phen = (k) => (k.endsWith("Y") ? (k.includes("Xᴬ") ? "♂ здоров" : "♂ болен") : k.includes("Xᴬ") ? (k === "XᴬXᵃ" ? "♀ здорова (носитель)" : "♀ здорова") : "♀ больна");
        g1 = w1[0] === w1[1] ? [w1[0]] : w1; g2 = w2;
      } else {
        const p1 = P[mode][0].match(/../g), p2 = P[mode][1].match(/../g), c = cross(p1, p2); g1 = c.g1; g2 = c.g2; cell = kid;
        phen = (k) => k.match(/../g).map((x) => (inc && mode === "mono" ? (x === "AA" ? "красный (AA)" : x === "Aa" ? "розовый (Aa)" : "белый (aa)") : x[0] === x[0].toUpperCase() ? x[0] + "_" : x.toLowerCase())).join("");
      }
      const G = {}, F = {};
      for (const a of g1) for (const b of g2) { const k = cell(a, b); G[k] = (G[k] || 0) + 1; const f = phen(k); F[f] = (F[f] || 0) + 1; }
      const cols = g2.length;
      out.innerHTML = `<div class="hw-out"><span class="hw-k">Гаметы ${mode === "sex" ? "матери" : "P₁"}:</span> <b>${g1.join(", ")}</b> · <span class="hw-k">${mode === "sex" ? "отца" : "P₂"}:</span> <b>${g2.join(", ")}</b>
        <div class="hw-g" style="grid-template-columns:repeat(${cols + 1},minmax(0,1fr))"><div class="h">♀ \\ ♂</div>${g2.map((x) => `<div class="h">${x}</div>`).join("")}
          ${g1.map((a) => `<div class="h">${a}</div>` + g2.map((b) => `<div class="${/[A-Z]|ᴬ/.test(cell(a, b).replace(/Y/, "")) && !inc ? "d" : ""}">${cell(a, b)}</div>`).join("")).join("")}</div>
        <p style="margin:4px 0"><span class="hw-k">По генотипу:</span> <b>${ratio(G).map(([k, n]) => n + " " + k).join(" : ")}</b></p>
        <p style="margin:4px 0"><span class="hw-k">По фенотипу:</span> <b>${ratio(F).map(([k, n]) => n + " " + k).join(" : ")}</b></p>
        <p class="hw-k" style="margin-top:6px">${mode === "di" ? "A_ — доминантный признак по первому гену (AA или Aa), a — рецессивный. Гены в разных хромосомах — наследуются независимо (3-й закон Менделя)." : mode === "sex" ? "Ген в X-хромосоме: сын получает X от матери, Y от отца. Носитель — XᴬXᵃ." : inc ? "Неполное доминирование: у гетерозиготы промежуточный признак — фенотип совпадает с генотипом." : "A_ — доминантный признак, aa — рецессивный."}</p></div>`;
    }
    el.querySelectorAll("[data-p=mono],[data-p=di],[data-p=sex]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.p; selects(); draw(); }));
    selects(); draw();
  };

  /* ───── 5. Генетический код: ДНК → иРНК → тРНК → белок ───── */
  const AA = { Ф: "Фен", Л: "Лей", И: "Иле", М: "Мет", В: "Вал", С: "Сер", П: "Про", Т: "Тре", А: "Ала", Ти: "Тир", Х: "Гис", Г: "Глн", Н: "Асн", Ли: "Лиз", Д: "Асп", Е: "Глу", Ц: "Цис", Тр: "Три", Ар: "Арг", Гл: "Гли", "*": "стоп" };
  const B = ["У", "Ц", "А", "Г"];
  // стандартная таблица кода: [1-е][2-е][3-е]
  const T = {
    У: { У: ["Ф", "Ф", "Л", "Л"], Ц: ["С", "С", "С", "С"], А: ["Ти", "Ти", "*", "*"], Г: ["Ц", "Ц", "*", "Тр"] },
    Ц: { У: ["Л", "Л", "Л", "Л"], Ц: ["П", "П", "П", "П"], А: ["Х", "Х", "Г", "Г"], Г: ["Ар", "Ар", "Ар", "Ар"] },
    А: { У: ["И", "И", "И", "М"], Ц: ["Т", "Т", "Т", "Т"], А: ["Н", "Н", "Ли", "Ли"], Г: ["С", "С", "Ар", "Ар"] },
    Г: { У: ["В", "В", "В", "В"], Ц: ["А", "А", "А", "А"], А: ["Д", "Д", "Е", "Е"], Г: ["Гл", "Гл", "Гл", "Гл"] },
  };
  const codon = (c) => AA[T[c[0]][c[1]][B.indexOf(c[2])]];
  const CM = { А: "У", Т: "А", Г: "Ц", Ц: "Г" }, LAT = { A: "А", T: "Т", G: "Г", C: "Ц", U: "У" };
  W.code = (el) => {
    el.innerHTML = `<div class="hw"><h3>Расшифруй ген</h3><p class="hw-sub">Введи <b>матричную (транскрибируемую) цепь ДНК</b> в направлении 3′ → 5′ — тренажёр построит иРНК, антикодоны тРНК и цепочку аминокислот по таблице генетического кода.</p>
      <div class="hw-row" style="flex-wrap:nowrap"><input type="text" data-c="in" value="ТАЦ ГГА ЦТТ АТЦ" autocomplete="off" spellcheck="false" aria-label="Матричная цепь ДНК"></div>
      <div class="hw-row">${["ТАЦ ГГА ЦТТ АТЦ", "ТАЦ ЦГА ТТГ АЦТ", "ТГА ААЦ ЦГТ АЦЦ"].map((x) => `<button type="button" class="hw-b" data-c="ex">${x}</button>`).join("")}</div><div data-c="out"></div></div>`;
    const inp = el.querySelector('[data-c="in"]'), out = el.querySelector('[data-c="out"]');
    function draw() {
      const s = inp.value.toUpperCase().replace(/[ATGCU]/g, (c) => LAT[c]).replace(/[^АТГЦ]/g, "");
      if (s.length < 3) { out.innerHTML = `<p class="hw-warn">Нужны буквы А, Т, Г, Ц — минимум 3.</p>`; return; }
      const n = Math.floor(s.length / 3), dna = s.slice(0, n * 3), rna = Array.from(dna).map((c) => CM[c]).join("");
      const tri = (x) => x.match(/.../g), cod = tri(rna), anti = tri(dna.replace(/Т/g, "У"));
      const aa = []; for (const c of cod) { const a = codon(c); aa.push(a); if (a === "стоп") break; }
      out.innerHTML = `<div class="hw-out">
        <p style="margin:0"><span class="hw-k">ДНК (матрица) 3′→5′:</span><br><span class="hw-seq">${tri(dna).map((x) => `<u>${x}</u>`).join("")}</span></p>
        <p style="margin:6px 0 0"><span class="hw-k">иРНК 5′→3′ (А–У, Т–А, Г–Ц, Ц–Г):</span><br><span class="hw-seq">${cod.map((x) => `<u>${x}</u>`).join("")}</span></p>
        <p style="margin:6px 0 0"><span class="hw-k">Антикодоны тРНК 3′→5′:</span><br><span class="hw-seq">${anti.map((x) => `<u>${x}</u>`).join("")}</span></p>
        <p style="margin:6px 0 0"><span class="hw-k">Белок:</span><br><b>${aa.join(" – ")}</b></p>
        ${s.length % 3 ? `<p class="hw-warn">Лишние ${s.length % 3} нуклеотида в конце не читаются — код триплетный.</p>` : ""}
        <p class="hw-k" style="margin-top:6px">Аминокислоты определяют по кодонам иРНК (не по ДНК и не по антикодонам). Стоп-кодоны УАА, УАГ, УГА аминокислот не кодируют.</p></div>`;
    }
    inp.addEventListener("input", draw);
    el.querySelectorAll('[data-c="ex"]').forEach((b) => b.addEventListener("click", () => { inp.value = b.textContent; draw(); }));
    draw();
  };
})();
