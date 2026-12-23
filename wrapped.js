// "Wrapped" de los dos (día 23): historias a pantalla completa.
// Los textos, cifras y fotos están en contenido.js. abrirWrapped(datos, alCerrar) lo abre.
function abrirWrapped(w, alCerrar) {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const miles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const calmado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TRAZO = "M50 86C20 64 6 48 6 30 6 16 16 7 28 7c10 0 17 5 22 14C55 12 62 7 72 7c12 0 22 9 22 23 0 18-14 34-44 56z";
  const CORAZON = `<svg viewBox="0 0 100 92" aria-hidden="true"><path fill="currentColor" d="${TRAZO}"/></svg>`;
  const RAYA = '<svg class="raya" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 10C40 1 70 3 105 8s60 6 92-3"/></svg>';
  const ESTRELLA = c => `<svg class="estrella" viewBox="0 0 40 40" aria-hidden="true"><path fill="${c}" stroke="#1a0b26" stroke-width="2" stroke-linejoin="round" d="M20 2c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18C14 18 18 14 20 2z"/></svg>`;
  const palabras = (t, desde) => esc(t).split(/ +/).map((p, i) => `<span class="p" style="--i:${i + (desde || 0)}">${p}</span>`).join(" ");

  // Días juntos, contados desde la fecha de contenido.js hasta hoy
  const [fa, fm, fd] = w.desde.split("-").map(Number), hoy = new Date();
  const dias = Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(fa, fm - 1, fd)) / 864e5);
  const polaroid = (foto, pie, g) => `<div class="polaroid" style="--g:${g}deg"><div class="foto">${foto ? `<img src="${esc(foto)}" alt="">` : CORAZON}</div><em>${esc(pie)}</em></div>`;

  // ---------- Pantallas ----------
  const P = [];
  const pon = (color, html) => P.push({ color, html });
  pon("oscura", `<div class="centro"><h3>${palabras(w.saludo)}</h3></div>
    <div class="medio centro"><svg class="sobre" viewBox="0 0 200 150" aria-hidden="true"><rect x="5" y="8" width="190" height="122" rx="12" fill="#fff3e6" stroke="#ff78d2" stroke-width="6"/><path d="M8 14l92 68 92-68" fill="none" stroke="#ff78d2" stroke-width="6" stroke-linejoin="round"/><path transform="translate(66 78) scale(.68)" fill="#f0134d" stroke="#fff3e6" stroke-width="5" d="${TRAZO}"/></svg></div>
    <div class="centro"><button class="bot rojo" data-ir="1">Toca para abrir</button></div>`);
  pon("c-rojo", `<div class="centro"><h3>${palabras(w.portada.titulo)}</h3></div><div class="medio centro">${polaroid(w.portada.foto, w.portada.pie, -4)}</div><div class="centro grande">${w.anio}</div>`);
  pon("c-rosa", `<div class="centro suave"><em>Hemos pasado</em></div><div class="medio centro"><div class="corazon">${CORAZON}<b data-num="${dias}">0</b></div></div>
    <div class="centro"><h3>días</h3><p class="nota" style="margin-top:2cqw">Son ${miles(dias * 24)} horas ${esc(w.horas)}</p></div>`);
  w.cifras.forEach((c, i) => pon(["c-amarillo", "c-morado", "c-naranja"][i % 3], `${ESTRELLA(i % 3 === 1 ? "#fff3e6" : "#9152ff")}<div class="suave"><em>${esc(c.intro)}</em></div>
    <div class="medio"><div class="cifra" data-num="${c.n}">0</div>${RAYA}<div class="debajo">${palabras(c.texto, 5)}</div></div>`));
  if (w.cancion) pon("c-rojo", `<div class="centro suave"><em>Nuestra canción</em></div><div class="medio centro" style="gap:7cqw"><div class="disco">${CORAZON}</div>
    <a class="bot" href="${esc(w.cancion.enlace)}" target="_blank" rel="noopener">▶ Escúchala</a></div>
    <div class="centro"><div class="suave"><em>${esc(w.cancion.titulo)}</em></div><p class="nota">${esc(w.cancion.artista)}</p></div>`);
  const M = w.momentos;
  pon("c-rosa", `${ESTRELLA("#ffdf4f")}<h3>Nuestros ${M.length}<br><em>momentos</em></h3><div class="medio"><ol>${M.map((m, i) => `<li class="entra" style="--i:${i}"><b>${i + 1}</b>${esc(m.titulo)}</li>`).join("")}</ol></div>`);
  M.forEach((m, i) => pon(["c-morado", "c-amarillo", "c-rojo", "c-naranja", "c-morado", "c-rosa"][i % 6], `<div class="centro cifra">${i + 1}</div><div class="medio centro">${polaroid(m.foto, m.titulo + (m.mes ? " ·\u00a0" + m.mes : ""), i % 2 ? 5 : -4)}</div>`));
  pon("c-naranja", `<div class="centro suave"><em>Nuestro mes</em></div><div class="medio centro"><div class="grande">${esc(w.mes.nombre)}</div>${RAYA}</div><p class="nota centro">${palabras(w.mes.porque, 8)}</p>`);
  pon("c-morado", `<div class="suave"><em>Somos…</em></div><h3>${palabras(w.somos.nombre)}</h3>
    <div class="medio centro"><svg viewBox="0 0 200 110" style="width:80cqw" fill="none" stroke="#1a0b26" stroke-width="5" stroke-linecap="round" aria-hidden="true"><circle cx="100" cy="55" r="46" fill="#fff3e6"/><circle cx="100" cy="55" r="28" fill="#ff6a1f"/><path d="M22 14v20c0 12 16 12 16 0V14M30 14v82M178 96V14c-14 8-16 28-12 40h12"/></svg></div>
    <p class="nota">${esc(w.somos.texto)}</p>`);
  pon("c-amarillo", `<h3>Premios<br><em style="color:var(--rojo)">del año</em></h3><div class="medio">${w.premios.map((p, i) => `<div class="premio entra" style="--i:${i}"><p class="nota">${esc(p.premio)}</p><span>${esc(p.gana)}<svg class="ovalo" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M60 3C20 1 2 10 2 20c0 12 24 17 50 17s46-6 46-18C98 8 76 2 44 4"/></svg></span></div>`).join("")}</div>`);
  pon("oscura", `<h3>Para <em style="color:#ff78d2">${w.anio + 1}</em><br><em>quiero…</em></h3><div class="medio"><ul>${w.planes.map((p, i) => `<li class="entra" style="--i:${i}">${CORAZON}${esc(p)}</li>`).join("")}</ul></div>`);
  w.carta.forEach((t, i) => {
    pon("c-rosa", `<div class="suave"><em>Una carta para ti</em></div><div class="medio"><div class="carta-w">${palabras(t)}</div></div>${w.carta.length > 1 ? `<p class="nota" style="opacity:.75">${i + 1} / ${w.carta.length}</p>` : ""}`); });
  pon("oscura", `<div class="centro"><h3>Y al final, <em style="color:#ff78d2;white-space:nowrap">${w.cancion ? 5 : 4} tarjetas</em> para tus historias</h3></div><div class="tarjetas" data-tarjetas></div>
    <div class="centro"><button class="bot" data-compartir>Compartir esta</button><br><button class="bot linea" data-ir="0">Verlo otra vez</button></div>`);

  // ---------- Armado ----------
  const raiz = document.createElement("div");
  raiz.className = "wrapped"; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-modal", "true"); raiz.setAttribute("aria-label", "Nuestro año");
  raiz.innerHTML = `<div class="marco"><div class="barras">${P.slice(1).map(() => "<i></i>").join("")}</div><button class="salir" aria-label="Cerrar">×</button><span class="seguir" hidden>Toca para seguir →</span>${w.musica ? `<button class="nota-musical" aria-label="Mostrar u ocultar la música" hidden>♪</button>
    <div class="musica" inert><p>Toca ▶ para que suene nuestra canción</p><div class="video"><div></div></div></div>` : ""}</div>`;
  document.body.appendChild(raiz);
  const antesScroll = document.body.style.overflow; document.body.style.overflow = "hidden";
  const marco = raiz.firstChild, barras = marco.querySelector(".barras"), rayas = barras.children, salir = marco.querySelector(".salir"), seguir = marco.querySelector(".seguir");
  const musica = marco.querySelector(".musica"), notaMusical = marco.querySelector(".nota-musical");
  let actual = -1, t = 0, pausa = false, ant = null, vivo = true, pant = null;
  [w.portada.foto].concat(M.map(m => m.foto)).filter(Boolean).forEach(f => { new Image().src = f; });

  function ir(n) {
    if (n < 0) n = 0;
    if (n >= P.length) return;
    actual = n; t = 0;
    if (pant) pant.remove();
    pant = document.createElement("div");
    pant.className = "pant " + P[n].color; pant.innerHTML = P[n].html;
    marco.insertBefore(pant, barras);
    const clara = P[n].color === "oscura";
    barras.classList.toggle("clara", clara); salir.classList.toggle("clara", clara);
    barras.style.visibility = n ? "" : "hidden";
    // El color llega a toda la pantalla, también detrás de las barras del navegador
    const fondo = getComputedStyle(pant).backgroundColor, tema = document.querySelector('meta[name="theme-color"]');
    raiz.style.background = document.documentElement.style.background = document.body.style.background = fondo;
    if (tema) tema.content = fondo;
    seguir.hidden = !n || n === P.length - 1; seguir.classList.toggle("clara", clara);
    if (musica) { notaMusical.hidden = !n; notaMusical.classList.toggle("clara", clara); }
    for (let i = 0; i < rayas.length; i++) rayas[i].style.setProperty("--p", i < n ? 1 : 0);
    pant.querySelectorAll("img").forEach(im => { im.onerror = () => { im.parentNode.innerHTML = CORAZON; }; });
    pant.querySelectorAll("[data-num]").forEach(e => { e.textContent = calmado ? miles(e.dataset.num) : "0"; });
    if (pant.querySelector("[data-tarjetas]")) ponerTarjetas(pant);
  }
  function cuadro(ms) {
    if (!vivo) return;
    requestAnimationFrame(cuadro);
    const dt = ant === null ? 0 : Math.min(.1, (ms - ant) / 1000); ant = ms;
    if (pausa || musicaVisible()) return;
    t += dt;
    if (!calmado) pant.querySelectorAll("[data-num]").forEach(e => { const k = Math.min(1, t / 1.8); e.textContent = miles(e.dataset.num * (1 - Math.pow(1 - k, 4))); });
  }

  // Donde el navegador lo permite (Android, iPad, computador) esconde también sus barras; en iPhone Safari no deja
  function pantallaCompleta() {
    const h = document.documentElement;
    if (h.requestFullscreen && !document.fullscreenElement) h.requestFullscreen().catch(() => {});
  }

  // ---------- Canción de fondo (YouTube) ----------
  // Arranca con el toque de "Toca para abrir". Si el celular no la deja arrancar sola, sale el video para darle play.
  // El video nunca se quita mientras el wrapped está abierto: solo se esconde, para que la canción siga.
  let yt = null, ytListo = false, pedida = false, suena = false, falla = false;
  const musicaVisible = () => !!musica && musica.classList.contains("ver");
  function verMusica(si) { musica.classList.toggle("ver", si); musica.inert = !si; }
  function sonar() {
    if (!musica || suena || falla) return;
    pedida = true;
    if (ytListo) yt.playVideo();
    setTimeout(() => { if (vivo && ytListo && !suena && !falla) verMusica(true); }, 2000);
  }
  function ponerVideo() {
    yt = new YT.Player(musica.querySelector(".video > div"), {
      videoId: w.musica.youtube, width: "100%", height: "200",
      playerVars: { playsinline: 1, loop: 1, playlist: w.musica.youtube, rel: 0 },
      events: {
        onReady() { ytListo = true; yt.setVolume(w.musica.volumen); if (pedida) sonar(); },   // en iPhone manda el volumen del celular
        onStateChange(e) { if (e.data === 1 && !suena) { suena = true; yt.setVolume(w.musica.volumen); setTimeout(() => verMusica(false), 900); } },
        onAutoplayBlocked() { if (pedida && !suena) verMusica(true); },
        onError() {
          falla = true;
          musica.innerHTML = `<p>No se pudo cargar la canción aquí.</p><a class="bot" href="https://youtu.be/${encodeURIComponent(w.musica.youtube)}" target="_blank" rel="noopener">Escúchala en YouTube</a>`;
        },
      },
    });
  }
  if (musica) {
    if (window.YT && YT.Player) ponerVideo();
    else {
      window.onYouTubeIframeAPIReady = () => { if (vivo) ponerVideo(); };
      const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { falla = true; notaMusical.remove(); };
      document.head.appendChild(s);
    }
  }

  // Las pantallas nunca se corren: si el navegador intenta desplazarlas, vuelven a su sitio (Safari viejo no conoce overflow:clip)
  marco.addEventListener("scroll", () => { marco.scrollTop = 0; });

  // Tocar a la derecha avanza, a la izquierda regresa, dejar el dedo pausa
  let bajo = 0;
  const frenar = si => { pausa = si; raiz.classList.toggle("quieto", si); };
  marco.addEventListener("pointerdown", e => { bajo = Date.now(); if (!e.target.closest("button,a,.tarjetas,.musica")) frenar(true); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(n => marco.addEventListener(n, () => frenar(false)));
  marco.addEventListener("click", e => {
    const b = e.target.closest("button,a");
    if (b) {
      if (b === salir) cerrar();
      else if (b === notaMusical) verMusica(!musicaVisible());
      else if (b.dataset.ir) { if (b.dataset.ir === "1") { sonar(); pantallaCompleta(); } ir(+b.dataset.ir); }
      else if (b.hasAttribute("data-compartir")) compartir(b);
      return;
    }
    if (musicaVisible() && !e.target.closest(".musica")) return verMusica(false);
    if (e.target.closest(".tarjetas,.musica") || Date.now() - bajo > 350) return;
    const r = marco.getBoundingClientRect();
    ir(actual + (actual && (e.clientX - r.left) < r.width * .3 ? -1 : 1));
  });
  marco.addEventListener("contextmenu", e => e.preventDefault());
  const tecla = e => {
    if (e.key === "Escape") { e.stopImmediatePropagation(); cerrar(); }
    else if (e.key === "ArrowRight") ir(actual + 1);
    else if (e.key === "ArrowLeft") ir(actual - 1);
  };
  document.addEventListener("keydown", tecla, true);
  const oculto = () => frenar(document.hidden);
  document.addEventListener("visibilitychange", oculto);
  function cerrar() {
    if (!vivo) return;
    vivo = false; raiz.remove(); document.body.style.overflow = antesScroll;
    document.documentElement.style.background = document.body.style.background = "";
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.removeEventListener("keydown", tecla, true); document.removeEventListener("visibilitychange", oculto);
    if (alCerrar) alCerrar();
  }

  // ---------- Tarjetas para compartir (imágenes de 1080 × 1920) ----------
  const TINTA = "#1a0b26", CREMA = "#fff3e6", ROJO = "#f0134d", ROSA = "#ff78d2", AMARILLO = "#ffdf4f";
  const F = (tam, serif) => serif ? `italic 400 ${tam}px "Instrument Serif", Georgia, serif` : `800 ${tam}px "Bricolage Grotesque", system-ui, sans-serif`;
  let hechas = null;
  async function hacerTarjetas() {
    try { await Promise.all([document.fonts.load(F(40), "aá"), document.fonts.load(F(40, 1), "aá")]); } catch (e) {}
    let foto = null;
    if (w.portada.foto) { foto = new Image(); foto.src = w.portada.foto; try { await foto.decode(); } catch (e) { foto = null; } }
    const lienzo = (fondo, dibujo) => {
      const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
      const x = c.getContext("2d"); x.fillStyle = fondo; x.fillRect(0, 0, 1080, 1920); x.textBaseline = "alphabetic"; dibujo(x); return c;
    };
    const txt = (x, s, px, y, tam, color, serif, max, centro) => {
      x.font = F(tam, serif); x.fillStyle = color; x.textAlign = centro ? "center" : "left";
      let l = ""; const alto = tam * 1.1;
      for (const p of String(s).split(" ")) { const n = l ? l + " " + p : p; if (max && l && x.measureText(n).width > max) { x.fillText(l, px, y); y += alto; l = p; } else l = n; }
      x.fillText(l, px, y); return y + alto;
    };
    const corazon = (x, cx, cy, an, color, borde) => { x.save(); x.translate(cx - an / 2, cy - an * .46); x.scale(an / 100, an / 100); const p = new Path2D(TRAZO); if (borde) { x.lineWidth = 6; x.lineJoin = "round"; x.strokeStyle = borde; x.stroke(p); } x.fillStyle = color; x.fill(p); x.restore(); };
    const raya = (x, px, y, an) => { x.strokeStyle = ROJO; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(px, y + 8); x.bezierCurveTo(px + an * .35, y - 16, px + an * .6, y + 24, px + an, y - 4); x.stroke(); };
    const pie = (x, c) => { corazon(x, 122, 1760, 44, c === ROJO ? CREMA : ROJO); txt(x, `${w.para} y ${w.de} · ${w.anio}`, 160, 1774, 40, c === CREMA ? CREMA : TINTA); };
    return [
      lienzo(TINTA, x => {
        txt(x, "Mi " + w.anio, 96, 300, 150, CREMA); txt(x, "con " + w.de, 96, 430, 130, ROSA, 1);
        x.save(); x.translate(330, 800); x.rotate(-.07); x.fillStyle = "#fffaf3"; x.fillRect(-230, -270, 460, 540);
        x.fillStyle = "#e9d9e4"; x.fillRect(-204, -244, 408, 420);
        if (foto) { const e = Math.max(408 / foto.naturalWidth, 420 / foto.naturalHeight), a = 408 / e, h = 420 / e; x.drawImage(foto, (foto.naturalWidth - a) / 2, (foto.naturalHeight - h) / 2, a, h, -204, -244, 408, 420); } else corazon(x, 0, -34, 150, ROJO);
        x.fillStyle = AMARILLO; x.fillRect(-65, -296, 130, 44); txt(x, w.anio, 0, 240, 56, TINTA, 1, 0, 1); x.restore();
        corazon(x, 800, 780, 400, ROJO, CREMA); txt(x, miles(dias), 800, 806, 110, CREMA, 0, 0, 1); txt(x, "días juntos", 800, 1050, 52, CREMA, 0, 0, 1);
        const dos = w.cifras.slice(0, 2); dos.forEach((c, i) => { txt(x, miles(c.n), 96 + i * 470, 1270, 110, AMARILLO); txt(x, c.texto, 96 + i * 470, 1330, 42, CREMA); });
        [w.cancion ? ["Nuestra canción", w.cancion.titulo] : ["Nuestro mes", w.mes.nombre], ["Somos", w.somos.nombre]].forEach(([a, b], i) => {
          txt(x, a, 96 + i * 470, 1470, 42, CREMA); txt(x, b, 96 + i * 470, 1550, 70, ROSA, 1, 440);
        }); pie(x, CREMA);
      }),
      lienzo(AMARILLO, x => {
        txt(x, "Nuestro año", 96, 300, 140, TINTA); txt(x, "en cifras", 96, 430, 130, ROJO, 1);
        w.cifras.forEach((c, i) => { const y = 740 + i * 340; txt(x, miles(c.n), 96, y, 210, TINTA); raya(x, 100, y + 36, 420); txt(x, c.texto, 96, y + 104, 56, TINTA); }); pie(x);
      }),
      lienzo("#9152ff", x => {
        txt(x, "Somos…", 96, 290, 130, TINTA, 1); txt(x, w.somos.nombre, 96, 430, 150, TINTA);
        x.strokeStyle = TINTA; x.lineWidth = 20; x.lineCap = "round";
        [[270, CREMA], [165, "#ff6a1f"]].forEach(([r, c]) => { x.beginPath(); x.arc(540, 960, r, 0, 7); x.fillStyle = c; x.fill(); x.stroke(); });
        x.stroke(new Path2D("M100 730v110c0 70 90 70 90 0V730M145 730v470M960 1200V730c-80 46-92 160-70 230h70"));
        txt(x, w.somos.texto, 96, 1450, 66, TINTA, 0, 880); pie(x);
      }),
      w.cancion && lienzo(ROJO, x => {
        txt(x, "Nuestra canción", 540, 320, 130, CREMA, 1, 0, 1);
        for (let r = 370; r > 120; r -= 22) { x.beginPath(); x.arc(540, 850, r, 0, 7); x.fillStyle = r % 44 === 370 % 44 ? TINTA : "#32193f"; x.fill(); }
        corazon(x, 540, 850, 170, ROSA); const y = txt(x, w.cancion.titulo, 540, 1420, 130, CREMA, 1, 900, 1); txt(x, w.cancion.artista, 540, y - 40, 60, CREMA, 0, 0, 1); pie(x, ROJO);
      }),
      lienzo(ROSA, x => {
        txt(x, `Nuestros ${M.length}`, 96, 300, 150, TINTA); txt(x, "momentos", 96, 440, 140, TINTA, 1);
        const paso = Math.min(260, 1000 / M.length); let y = M.length > 4 ? 620 : M.length > 3 ? 660 : 760; M.forEach((m, i) => { txt(x, i + 1, 96, y + 20, M.length > 5 ? 120 : 150, ROJO); y = Math.max(y + paso, txt(x, m.titulo, 230, y, M.length > 5 ? 60 : M.length > 3 ? 68 : 76, TINTA, 0, 750) + paso * .4); }); pie(x);
      }),
    ].filter(Boolean);
  }
  async function ponerTarjetas(donde) {
    hechas = hechas || hacerTarjetas();
    const cs = await hechas, caja = donde.querySelector("[data-tarjetas]");
    cs.forEach((c, i) => { c.setAttribute("role", "img"); c.setAttribute("aria-label", "Tarjeta " + (i + 1)); caja.appendChild(c); });
    caja.style.paddingInline = Math.max(0, (caja.clientWidth - cs[0].offsetWidth) / 2) + "px";   // la primera queda centrada
  }
  async function compartir(boton) {
    const caja = pant.querySelector(".tarjetas"), r = caja.getBoundingClientRect(), medio = r.left + r.width / 2;
    const cs = [...caja.children]; if (!cs.length) return;
    const lejos = c => { const q = c.getBoundingClientRect(); return Math.abs(q.left + q.width / 2 - medio); };
    const c = cs.reduce((a, b) => lejos(b) < lejos(a) ? b : a), antes = boton.textContent;
    boton.textContent = "Preparando…";
    try {
      const blob = await new Promise(ok => c.toBlob(ok, "image/png")), file = new File([blob], `nuestro-${w.anio}-${cs.indexOf(c) + 1}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] });
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
    } catch (e) { /* si cierra el menú de compartir no pasa nada */ }
    boton.textContent = antes;
  }

  ir(0); requestAnimationFrame(cuadro); salir.focus({ preventScroll: true });
  return cerrar;
}
