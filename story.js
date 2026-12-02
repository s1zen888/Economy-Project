/* =========================================================
   Капитал Без Суеты — story.js
   Блок «Дерево капитала»: прокрутка = 10 лет, подписи, счётчики, мини-график.
   Подключается после script.js и пользуется его функциями (tr, fmt, moneyPlain, lang, RM).
   3D-сцена (tree3d.js + Three.js) грузится только когда блок рядом с экраном.
   ========================================================= */
"use strict";
(function () {
  const story = document.getElementById("tree");
  if (!story) return;
  const q = s => story.querySelector(s);
  const caps = Array.prototype.slice.call(story.querySelectorAll(".ts-cap"));
  const steps = Array.prototype.slice.call(story.querySelectorAll(".ts-steps i"));
  const meter = q(".ts-meter"), scene = document.getElementById("tsScene");
  const elY = document.getElementById("tsY"), elIn = document.getElementById("tsIn"), elCap = document.getElementById("tsCap");
  const sI = document.getElementById("tsSI"), sP = document.getElementById("tsSP");
  const spark = document.getElementById("tsSpark");
  const spC = document.getElementById("tsSpC"), spI = document.getElementById("tsSpI"), spA = document.getElementById("tsSpA"), spB = document.getElementById("tsSpB"), spD = document.getElementById("tsSpD");

  const MONTHLY = 300000, RATE = 0.10, VMAX = 66e6;
  const fv = m => { const r = RATE / 12; return MONTHLY * ((Math.pow(1 + r, m) - 1) / r); };
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  // короткая запись сумм для плиток счётчика: «61,5 млн сум» / «$5,1 тыс.»
  function fm(u) {
    const sep = tr("unit_sep");
    const sh = v => v >= 1e6 ? nf(v / 1e6, 1) + sep + tr("unit_mln") : v >= 1e4 ? nf(v / 1e3, 1) + sep + tr("unit_k") : nf(v, 0);
    return cur === "USD" ? "$" + sh(u / rate()) : sh(u) + " " + tr("unit_sum");
  }
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const STEP_A = [0.075, 0.2, 0.38, 0.56, 0.78], STEP_B = [0.2, 0.38, 0.56, 0.78, 0.97];

  /* --- тексты: заголовки разбиваются на слова для «выезда», суммы — в текущей валюте --- */
  function texts() {
    story.querySelectorAll("[data-ts]").forEach(el => { el.textContent = moneyPlain(tr(el.dataset.ts)); });
    story.querySelectorAll("[data-ts-split]").forEach(el => {
      el.textContent = "";
      tr(el.dataset.tsSplit).split(" ").forEach((w, i, arr) => {
        const m = document.createElement("span"); m.className = "ts-wm";
        const s = document.createElement("span"); s.className = "ts-w"; s.style.setProperty("--i", i); s.textContent = w;
        m.appendChild(s); el.appendChild(m);
        if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
      });
    });
    last = -1; kick();
  }
  window.storyRender = texts;

  /* --- мини-график в счётчике --- */
  let spW = 300, spH = 56;
  function sizeSpark() {
    const b = spark.getBoundingClientRect();
    if (b.width) { spW = b.width; spH = b.height; spark.setAttribute("viewBox", "0 0 " + Math.round(spW) + " " + Math.round(spH)); }
    last = -1;
  }

  /* --- кадр истории --- */
  let target = 0, pos = 0, last = -1, running = false, lastYi = -1;   // pos — сглаженный прогресс (cur — это валюта в script.js)
  function render(p) {
    window.treeProgress = p;
    const yrs = seg(p, 0.08, 0.92) * 10, m = yrs * 12, inv = MONTHLY * m, cap = m > 0 ? fv(m) : 0;
    elY.textContent = yrs.toLocaleString(LOC(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    elIn.textContent = fm(inv); elCap.textContent = fm(cap);
    const share = cap > 0 ? (cap - inv) / cap * 100 : 0;
    sI.style.width = (100 - share).toFixed(1) + "%"; sP.style.width = share.toFixed(1) + "%";
    // мини-график
    const X = y => 4 + (spW - 8) * y / 10, Y = v => spH - 3 - (spH - 8) * v / VMAX;
    let c = "", iv = "", back = "";
    const N = Math.max(1, Math.ceil(m));
    for (let k = 0; k <= N; k++) {
      const mm = Math.min(k, m), x = X(mm / 12).toFixed(1), yv = Y(mm > 0 ? fv(mm) : 0).toFixed(1), yi = Y(MONTHLY * mm).toFixed(1);
      c += (k ? "L" : "M") + x + " " + yv; iv += (k ? "L" : "M") + x + " " + yi; back = "L" + x + " " + yi + back;
    }
    const sh = m > 0.01;
    spC.setAttribute("d", sh ? c : ""); spI.setAttribute("d", sh ? iv : ""); spA.setAttribute("d", sh ? c + back + "Z" : "");
    spB.setAttribute("x1", 4); spB.setAttribute("x2", spW - 4); spB.setAttribute("y1", spH - 3); spB.setAttribute("y2", spH - 3);
    spD.setAttribute("cx", X(yrs).toFixed(1)); spD.setAttribute("cy", Y(cap).toFixed(1)); spD.setAttribute("opacity", sh ? 1 : 0);
    // подписи и шаги
    caps.forEach(el => el.classList.toggle("on", p >= +el.dataset.from && p < +el.dataset.to));
    meter.classList.toggle("off", p < 0.06);
    steps.forEach((s, i) => s.style.setProperty("--f", seg(p, STEP_A[i], STEP_B[i]).toFixed(3)));
    const yi = Math.floor(yrs + 1e-6);
    if (yi !== lastYi) { lastYi = yi; if (!RM && yi > 0) { elCap.classList.remove("tick"); void elCap.offsetWidth; elCap.classList.add("tick"); } }
  }
  function measure() {
    const r = story.getBoundingClientRect(), hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;
    target = clamp((hh - r.top) / Math.max(1, r.height - (innerHeight - hh)), 0, 1);
  }
  function tick() {
    pos = RM ? target : pos + (target - pos) * 0.14;
    if (Math.abs(target - pos) < 0.0003) pos = target;
    if (pos !== last) { render(pos); last = pos; }
    if (pos !== target) requestAnimationFrame(tick); else running = false;
  }
  function kick() { measure(); if (!running) { running = true; requestAnimationFrame(tick); } }
  addEventListener("scroll", kick, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(() => { sizeSpark(); kick(); }).observe(meter);
  else addEventListener("resize", () => { sizeSpark(); kick(); });

  /* --- ленивая загрузка 3D --- */
  let started = false;
  function start3d() {
    if (started) return; started = true;
    const ok = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
    if (!ok) { scene.classList.add("nogl"); return; }
    import("./tree3d.js?v=5").catch(() => scene.classList.add("nogl"));
  }
  // Three.js (~170 КБ в gzip) грузим, только когда страница уже загрузилась и браузер свободен,
  // а блок с деревом — в пределах пары экранов. Так первая отрисовка сайта не замедляется.
  const idle = fn => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  const whenLoaded = fn => (document.readyState === "complete" ? idle(fn) : addEventListener("load", () => idle(fn), { once: true }));
  whenLoaded(() => {
    if (!("IntersectionObserver" in window)) { start3d(); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start3d(); } }, { rootMargin: "1200px 0px" });
    io.observe(story);
  });

  sizeSpark();
  texts();
})();
