/* DACONIX OS — Recorridos: capturas reales del ERP reproducidas como video.
   Cada paso es una captura de la demo (1728 × 1080). La cámara se acerca a lo importante,
   el cursor va al botón que se pulsa y el texto explica qué pasó. Sin dependencias. */
(() => {
  "use strict";
  const root = document.getElementById("rc");
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IW = 1728, IH = 1080, DIR = "assets/recorridos/";

  /* Cajas de enfoque en coordenadas de la captura [x, y, ancho, alto]. */
  const DOC = [356, 70, 1016, 635];
  const ALL = [0, 0, IW, IH];
  const CH = [
    {
      t: "De la cotización al cobro", d: "Una venta completa: cotización, pedido, entrega, cobro y recibo.",
      s: [
        ["t1-01", "/sales", "Ventas, de un vistazo", "Lo entregado en el mes, lo que falta entregar y el saldo por cobrar. Empezamos una <b>nueva cotización</b>.", { at: [1552, 123, 148, 43] }],
        ["t1-02", "/sales", "Elige al cliente", "Mientras llenas el formulario, la cotización en A4 se arma sola a la derecha.", { at: [301, 241, 747, 39] }],
        ["t1-03", "/sales", "Condiciones comerciales", "Constructora Pukará del Sur, entrega en 48 horas desde la aceptación. Todo sale impreso en el documento.", { at: [1530, 1037, 149, 43] }],
        ["t1-04", "/sales", "Productos con stock a la vista", "Buscas por nombre o código y la lista te dice cuánto hay disponible. Primera línea: 150 bolsas de cemento.", { at: [973, 286, 75, 21] }],
        ["t1-05", "/sales", "Descuento por línea", "Fierro corrugado con 5 % de descuento y arena gruesa. Subtotal, IGV y total se recalculan al instante.", { at: [1225, 153, 454, 47] }],
        ["t1-06", "/sales", "Revisión antes de guardar", "Cliente, productos y total de <b>S/ 9,661.20</b> en una sola vista.", { at: [1480, 1037, 199, 43] }],
        ["t1-07", "/sales", "La cotización en A4", "Con logo, condiciones y total en letras. Se guarda con un clic.", { look: DOC, at: [927, 29, 143, 43], dur: 5200 }],
        ["t1-08", "/sales", "Cotización COT-D3165110", "Guardada con su número, lista para imprimir o enviar en PDF.", { look: DOC, at: [1087, 29, 77, 43] }],
        ["t1-09", "/sales", "El cliente aceptó", "Desde el historial, la cotización pasa a pedido con <b>Confirmar</b>.", { at: [1417, 403, 51, 16] }],
        ["t1-10", "/sales", "Confirmar el pedido", "La cotización pasa a pedido. El stock se valida al momento de entregarlo, para no vender lo que no hay.", { look: "act", at: [914, 572, 149, 44], z: 1.6 }],
        ["t1-11", "/sales", "Pedido confirmado", "Ahora se registra la entrega de la mercadería.", { at: [1375, 403, 89, 16] }],
        ["t1-12", "/sales", "Registrar la entrega", "La entrega descuenta el stock y deja la salida en el kardex.", { look: "act", at: [919, 572, 144, 44], z: 1.6 }],
        ["t1-13", "/sales", "Venta entregada", "El saldo por cobrar queda a la vista. Registramos el cobro.", { at: [1473, 403, 78, 16] }],
        ["t1-14", "/sales", "Cobro por transferencia", "Con su número de operación. También acepta cobros parciales.", { at: [1402, 490, 117, 36] }],
        ["t1-15", "/sales", "Pagada", "Saldo en cero. La venta, su costo y el cobro ya tienen asiento contable, sin digitar nada.", { at: [1323, 403, 41, 16] }],
        ["t1-16", "/sales", "Recibo de venta", "El recibo en A4 con el detalle, el total y el saldo <b>S/ 0.00</b>.", { look: [360, 40, 1010, 631], pan: [360, 430, 1010, 631], dur: 6200 }],
      ],
    },
    {
      t: "Del stock bajo a la compra recibida", d: "Detectar qué falta, comprarlo y verlo entrar al almacén.",
      s: [
        ["t2-01", "/inventory", "Existencias por almacén", "Cada producto con su stock y su mínimo. Filtramos lo que está por agotarse.", { at: [1475, 530, 204, 40] }],
        ["t2-02", "/inventory", "Lo que hay que reponer", "Solo los productos en el mínimo o por debajo. Vamos a Compras.", { at: [12, 380, 228, 38] }],
        ["t2-03", "/purchases", "Compras", "Órdenes por recibir, recibidas y saldos con proveedores. Creamos una <b>compra directa</b>.", { at: [1563, 123, 137, 43] }],
        ["t2-04", "/purchases", "Proveedor y almacén", "Aceros y Cementos Andinos, con el almacén de destino definido desde el inicio.", { at: [1530, 1037, 149, 43] }],
        ["t2-05", "/purchases", "Cantidades y costos", "60 bolsas de pegamento a S/ 18.50 y 20 m³ de arena a S/ 55.00.", { at: [1524, 1037, 155, 43] }],
        ["t2-06", "/purchases", "Revisión de la orden", "Total de la compra: <b>S/ 2,210.00</b>.", { at: [1499, 1037, 180, 43] }],
        ["t2-07", "/purchases", "Orden de compra en A4", "Lista para enviar al proveedor, con condiciones y total.", { look: DOC, at: [947, 29, 124, 43], dur: 5200 }],
        ["t2-08", "/purchases", "Orden registrada", "Se confirma para quedar a la espera de la mercadería.", { at: [1403, 712, 69, 16] }],
        ["t2-09", "/purchases", "Por recibir", "Cuando llega el camión, se registra la recepción.", { at: [1465, 712, 35, 16] }],
        ["t2-10", "/purchases", "Recepción", "Indicas lo que llegó de verdad. Si llega una parte, el saldo pendiente sigue visible.", { at: [301, 666, 173, 39] }],
        ["t2-11", "/purchases", "Compra recibida", "El stock sube en ese mismo momento. Volvemos a Inventario.", { at: [12, 343, 228, 38] }],
        ["t2-12", "/inventory", "Existencias actualizadas", "Las cantidades ya incluyen lo recibido. Abrimos los movimientos.", { at: [899, 109, 186, 42] }],
        ["t2-13", "/inventory", "Kardex", "Cada entrada con su documento de origen: <b>+60</b> y <b>+20</b> desde la compra COMP-42AEBBA1.", { look: [282, 80, 1000, 625], pan: [700, 80, 1000, 625], dur: 6000 }],
      ],
    },
    {
      t: "Lo que ve gerencia", d: "Panel e indicadores calculados desde los documentos, no desde otra hoja.",
      s: [
        ["t3-panel", "/dashboard", "Panel general", "Ventas entregadas en 30 días, cobros, compras, por cobrar y por pagar, en la primera pantalla.", { look: [880, 80, 840, 525], pan: ALL, dur: 6000 }],
        ["t3-panel2", "/dashboard", "Dónde está el dinero", "Ventas por categoría, antigüedad de la cobranza y medios de pago.", { look: ALL, pan: [870, 460, 850, 531], dur: 6000 }],
        ["t3-reportes", "/reports", "Reportes", "Indicadores del período y reposición requerida, con exportación a CSV y Excel.", { look: ALL, pan: [282, 320, 1000, 625], dur: 6000 }],
      ],
    },
    {
      t: "Contabilidad y control", d: "Asientos automáticos, cuentas que cuadran, caja, bitácora y roles.",
      s: [
        ["t3-asientos", "/accounting", "Asientos automáticos", "Cada venta, costo, cobro y recepción de este recorrido generó su asiento de doble partida.", { look: [270, 70, 1000, 625], pan: [728, 70, 1000, 625], dur: 6200 }],
        ["t3-conciliacion", "/accounting", "Cuentas que cuadran", "Cuentas por cobrar y por pagar contra el mayor: diferencia <b>S/ 0.00</b>.", { look: [281, 60, 1420, 440], pan: [281, 120, 1000, 625], dur: 5600 }],
        ["t3-caja", "/cash", "Caja del turno", "Efectivo esperado con fondo inicial, cobros, pagos, ingresos y retiros.", { look: [270, 90, 1430, 894], pan: [270, 300, 900, 562], dur: 5400 }],
        ["t3-bitacora", "/audit-events", "Bitácora", "Cada acción de estos recorridos quedó registrada con usuario, fecha y resultado.", { look: ALL, pan: [282, 300, 1000, 625], dur: 5600 }],
        ["t3-rol", "/roles", "Roles a medida", "Cada área opera o consulta solo lo que le toca. El servidor rechaza el resto.", { look: [540, 80, 880, 550], pan: [540, 520, 880, 550], dur: 5600 }],
      ],
    },
  ].map((c) => ({ ...c, s: c.s.map(([i, u, h, p, o]) => ({ i, u, h, p, ...o, dur: o.dur || 4400 })) }));
  const INTRO = 1300; // cartel de inicio de cada recorrido
  CH.forEach((c) => (c.total = c.s.reduce((a, s, k) => a + s.dur + (k === 0 ? INTRO : 0), 0)));

  /* ---------- Elementos ---------- */
  const view = $("#rcView"), cam = $("#rcCam"), imgs = [$("#rcA"), $("#rcB")], cursor = $("#rcCursor"), spot = $("#rcSpot");
  const cap = $("#rcCap"), card = $("#rcCard"), url = $("#rcUrl"), count = $("#rcCount"), timeLbl = $("#rcTime");
  const scrub = $("#rcScrub"), fill = $("#rcFill"), marks = $("#rcMarks"), chapters = $("#rcChapters"), speedBtn = $("#rcSpeed");
  const fmt = (ms) => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const strip = (h) => h.replace(/<[^>]+>/g, "");

  /* ---------- Capítulos y guía paso a paso ---------- */
  chapters.innerHTML = CH.map((c, i) => `
    <div class="rc__chw" data-c="${i}">
      <button class="rc__ch" data-c="${i}" aria-controls="rcView">
        <span class="rc__chn num">0${i + 1}</span>
        <span class="rc__cht"><b>${c.t}</b><small>${c.d}</small></span>
        <span class="rc__chd num">${fmt(c.total)}</span>
        <span class="rc__chp"></span>
      </button>
      <ol class="rc__steps">${c.s.map((s, k) => `<li><button data-c="${i}" data-s="${k}"><span class="num">${String(k + 1).padStart(2, "0")}</span>${s.h}</button></li>`).join("")}</ol>
    </div>`).join("");

  /* ---------- Estado ---------- */
  let ci = 0, si = 0, el = 0, last = 0, raf = 0, playing = false, userPaused = false, visible = false, speed = 1;
  let phases = [], front = 0, cur = { x: IW * 0.62, y: IH * 0.55 }, camF = { z: 1, cx: IW / 2, cy: IH / 2 };
  let vw = 0, vh = 0;
  const step = () => CH[ci].s[si];
  const narrow = () => vw < 640;
  const zCap = () => (narrow() ? 2.3 : 1.6);
  const zAct = (s) => (narrow() ? 2.1 : s.z || 1.38);
  const big = () => vw * (devicePixelRatio || 1) * zCap() > 1700;
  const src = (id) => DIR + id + (big() ? "" : "-m") + ".webp";

  /* ---------- Cámara ---------- */
  const frameBox = (b, zmax = zCap()) => ({ z: clamp(Math.min(IW / b[2], IH / b[3]), 1, zmax), cx: b[0] + b[2] / 2, cy: b[1] + b[3] / 2 });
  const frameAct = (s) => ({ z: Math.min(zAct(s), zCap()), cx: s.at[0] + s.at[2] / 2, cy: s.at[1] + s.at[3] / 2 });
  function lookOf(s) { return s.look === "act" ? frameAct(s) : frameBox(s.look || ALL); }
  function setCam(f, ms) {
    camF = f;
    const k = vw / IW;
    const tx = clamp(vw / 2 - f.z * f.cx * k, vw - f.z * vw, 0), ty = clamp(vh / 2 - f.z * f.cy * k, vh - f.z * vh, 0);
    cam.style.transitionDuration = (RM ? 0 : ms / speed) + "ms";
    cam.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${f.z.toFixed(4)})`;
    drawCursor(ms);
  }
  function drawCursor(ms) {
    const k = vw / IW;
    cursor.style.transitionDuration = (RM ? 0 : ms / speed) + "ms";
    cursor.style.transform = `translate3d(${(cur.x * k).toFixed(1)}px,${(cur.y * k).toFixed(1)}px,0) scale(${(1 / camF.z).toFixed(4)})`;
  }
  function moveCursor(p, ms) { cur = p; drawCursor(ms); }
  function click(s) {
    const k = vw / IW, b = s.at, pad = 5;
    spot.style.cssText = `left:${(b[0] - pad) * k}px;top:${(b[1] - pad) * k}px;width:${(b[2] + pad * 2) * k}px;height:${(b[3] + pad * 2) * k}px`;
    spot.classList.add("is-on");
    cursor.classList.remove("is-click"); void cursor.offsetWidth; cursor.classList.add("is-click");
    setTimeout(() => spot.classList.remove("is-on"), 650 / speed);
  }

  /* ---------- Imágenes ---------- */
  const cache = new Map();
  function preload(id) {
    const u = src(id);
    if (!cache.has(u)) { const im = new Image(); im.decoding = "async"; im.src = u; cache.set(u, im.decode ? im.decode().catch(() => {}) : Promise.resolve()); }
    return cache.get(u);
  }
  let showToken = 0;
  async function showImage(s, fast) {
    const token = ++showToken, u = src(s.i);
    await preload(s.i);
    if (token !== showToken) return;
    const next = imgs[1 - front];
    next.src = u;
    next.alt = s.h + ". " + strip(s.p);
    next.style.transitionDuration = (RM || fast ? 120 : 420 / speed) + "ms";
    next.classList.add("is-on");
    imgs[front].classList.remove("is-on");
    front = 1 - front;
  }

  /* ---------- Paso ---------- */
  function paint() {
    const c = CH[ci], s = step();
    url.textContent = "daconix-os.onrender.com" + s.u;
    count.textContent = `Paso ${String(si + 1).padStart(2, "0")} / ${String(c.s.length).padStart(2, "0")}`;
    cap.innerHTML = `<p class="rc__capin"><b>${s.h}</b><span>${s.p}</span></p>`;
    chapters.querySelectorAll(".rc__chw").forEach((w, i) => w.classList.toggle("is-on", i === ci));
    chapters.querySelectorAll(".rc__steps button").forEach((b) => {
      const bc = +b.dataset.c, bs = +b.dataset.s;
      b.classList.toggle("is-on", bc === ci && bs === si);
      b.classList.toggle("is-done", bc === ci && bs < si);
    });
    marks.innerHTML = "";
    let acc = 0;
    c.s.forEach((x, k) => { if (k) { const m = document.createElement("i"); m.style.left = (acc / c.total) * 100 + "%"; marks.append(m); } acc += x.dur + (k === 0 ? INTRO : 0); });
    preload(s.i);
    [1, 2].forEach((d) => { const n = c.s[si + d] || (CH[ci + 1] && CH[ci + 1].s[d - 1]); n && preload(n.i); });
  }
  function startOf(k) { let a = 0; for (let j = 0; j < k; j++) a += CH[ci].s[j].dur + (j === 0 ? INTRO : 0); return a; }
  function stepLen() { return step().dur + (si === 0 ? INTRO : 0); }

  function buildPhases() {
    const s = step(), off = si === 0 ? INTRO : 0, D = s.dur;
    const ph = [];
    if (s.at) {
      const tA = off + Math.max(1250, D * 0.38);
      ph.push({ t: tA, f: () => { setCam(frameAct(s), 1150); moveCursor({ x: s.at[0] + s.at[2] * 0.5, y: s.at[1] + s.at[3] * 0.55 }, 1000); } });
      ph.push({ t: off + D - 820, f: () => click(s) });
    } else if (s.pan) {
      ph.push({ t: off + 1250, f: () => setCam(frameBox(s.pan), D - 1700) });
    }
    if (si === 0) {
      ph.push({ t: INTRO - 350, f: () => setCam(lookOf(s), 1150) });
      ph.push({ t: INTRO - 250, f: () => card.classList.remove("is-on") });
    }
    return ph.sort((a, b) => a.t - b.t);
  }

  // Entra a un paso. `jump`: llegada por salto (capítulo nuevo, clic en la guía o en la línea de tiempo).
  function enter(c, k, jump) {
    const sameChapter = c === ci;
    ci = c; si = k; el = 0;
    const s = step();
    paint();
    showImage(s, jump);
    cursor.classList.toggle("is-off", !s.at);
    if (k === 0) {
      card.innerHTML = `<span class="num">Recorrido ${ci + 1} de ${CH.length}</span><b>${CH[ci].t}</b><small>${CH[ci].d}</small>`;
      card.classList.add("is-on");
      setCam(frameBox(ALL), jump ? 0 : 900);
    } else {
      card.classList.remove("is-on");
      if (jump) { const prev = CH[ci].s[k - 1]; if (prev.at) cur = { x: prev.at[0] + prev.at[2] / 2, y: prev.at[1] + prev.at[3] * 0.55 }; }
      setCam(lookOf(s), jump ? (sameChapter ? 450 : 0) : 1150);
    }
    phases = buildPhases();
    progress();
  }

  function progress() {
    const c = CH[ci], t = startOf(si) + el;
    fill.style.width = clamp((t / c.total) * 100, 0, 100) + "%";
    scrub.setAttribute("aria-valuenow", Math.round((t / c.total) * 100));
    timeLbl.textContent = fmt(t) + " / " + fmt(c.total);
    const p = chapters.querySelector(`.rc__chw[data-c="${ci}"] .rc__chp`);
    if (p) p.style.width = (t / c.total) * 100 + "%";
  }

  function tick(now) {
    if (!playing) return;
    el += (now - last) * speed; last = now;
    while (phases.length && el >= phases[0].t) phases.shift().f();
    if (el >= stepLen()) {
      if (si + 1 < CH[ci].s.length) enter(ci, si + 1, false);
      else if (ci + 1 < CH.length) { chapters.querySelectorAll(".rc__chp")[ci].style.width = "100%"; enter(ci + 1, 0, true); }
      else { el = stepLen(); progress(); pause(true); root.classList.add("is-end"); return; }
    }
    progress();
    raf = requestAnimationFrame(tick);
  }
  function play() {
    if (playing) return;
    if (root.classList.contains("is-end")) { root.classList.remove("is-end"); chapters.querySelectorAll(".rc__chp").forEach((p) => (p.style.width = "0")); enter(0, 0, true); }
    arm();
    playing = true; userPaused = false; root.dataset.state = "playing";
    $("#rcPlay").setAttribute("aria-label", "Pausar");
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function pause(byUser) {
    playing = false; cancelAnimationFrame(raf); root.dataset.state = "paused";
    $("#rcPlay").setAttribute("aria-label", "Reproducir");
    if (byUser) userPaused = true;
  }
  function seek(c, k, autoplay) {
    if (!armed) { armed = true; fit(); }
    root.classList.remove("is-end");
    if (c !== ci) chapters.querySelectorAll(".rc__chp").forEach((p, i) => (p.style.width = i < c ? "100%" : "0"));
    enter(c, k, true);
    if (autoplay) play();
  }

  /* ---------- Controles ---------- */
  $("#rcPlay").addEventListener("click", () => (playing ? pause(true) : play()));
  $("#rcBig").addEventListener("click", play);
  view.addEventListener("click", (e) => { if (e.target.closest("#rcBig")) return; playing ? pause(true) : play(); });
  $("#rcPrev").addEventListener("click", () => { si > 0 ? seek(ci, si - 1, playing) : ci > 0 ? seek(ci - 1, CH[ci - 1].s.length - 1, playing) : seek(0, 0, playing); });
  $("#rcNext").addEventListener("click", () => { si + 1 < CH[ci].s.length ? seek(ci, si + 1, playing) : ci + 1 < CH.length ? seek(ci + 1, 0, playing) : null; });
  chapters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    seek(+b.dataset.c, b.dataset.s ? +b.dataset.s : 0, true);
  });
  const scrubTo = (x) => {
    const r = scrub.getBoundingClientRect(), t = clamp((x - r.left) / r.width, 0, 1) * CH[ci].total;
    let k = 0; while (k + 1 < CH[ci].s.length && startOf(k + 1) <= t) k++;
    seek(ci, k, playing);
  };
  scrub.addEventListener("pointerdown", (e) => scrubTo(e.clientX));
  scrub.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); $("#rcNext").click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); si > 0 ? seek(ci, si - 1, playing) : null; }
  });
  const SP = [1, 1.5, 2];
  speedBtn.addEventListener("click", () => { speed = SP[(SP.indexOf(speed) + 1) % SP.length]; speedBtn.textContent = speed + "×"; });
  $("#rcFs").addEventListener("click", () => {
    const m = $(".rc__main");
    if (document.fullscreenElement) document.exitFullscreen();
    else if (m.requestFullscreen) m.requestFullscreen().catch(() => {});
    else if (m.webkitRequestFullscreen) m.webkitRequestFullscreen();
  });
  document.querySelectorAll("[data-rc]").forEach((b) => b.addEventListener("click", () => {
    const [c, k] = b.dataset.rc.split(",").map(Number);
    root.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
    seek(c, k, true);
  }));

  /* ---------- Tamaño, visibilidad ---------- */
  const fit = () => {
    const r = view.getBoundingClientRect();
    if (!r.width) return;
    const wasBig = vw && big();
    vw = r.width; vh = r.height;
    setCam(camF, 0);
    if (vw && wasBig === false && big()) showImage(step(), true);
  };
  // Las capturas solo se piden cuando la sección se acerca a la pantalla.
  let armed = false;
  function arm() { if (armed) return; armed = true; fit(); enter(0, 0, true); }
  new ResizeObserver(() => armed && fit()).observe(view);
  document.addEventListener("fullscreenchange", () => setTimeout(fit, 60));
  new IntersectionObserver((es) => { if (es[0].isIntersecting) arm(); }, { rootMargin: "700px 0px" }).observe(view);
  new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
    if (visible && !userPaused && !RM) play();
    if (!visible && playing) pause(false);
  }, { threshold: 0.45 }).observe(view);
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) pause(false); else if (!document.hidden && visible && !userPaused && !RM) play(); });
  root.dataset.state = "paused";
})();
