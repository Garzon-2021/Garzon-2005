// Ramo digital (día 23): flores en 3D dibujadas con letras de código.
// iniciarRamo(caja, opciones) lo pinta y devuelve una función para detenerlo.
function iniciarRamo(caja, opciones) {
  const op = opciones || {};
  const PAL = Object.assign({ papel: "te_amo[]-", cinta: "tuyyo()", hoja: "hoja{}", rosa: "mi_niña()", lirio: "lirio()flor()", mariposa: "morpho{}" }, op.palabras);
  const NOMBRES = ["papel", "cinta", "hoja", "rosa", "lirio", "mariposa"];
  const PAPEL = 0, CINTA = 1, HOJA = 2, ROSA = 3, LIRIO = 4, MARIPOSA = 5;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Pantalla de letras ----------
  const COLS = 148, FILAS = 102, CW = 7, CH = 11, W = COLS * CW, H = FILAS * CH;
  const lienzo = caja.querySelector("canvas"), codigo = caja.querySelector(".codigo");
  lienzo.width = W; lienzo.height = H;
  const cx = lienzo.getContext("2d"), img = cx.createImageData(W, H);
  const px = new Uint32Array(img.data.buffer), FONDO = 0xff0b0708;
  const letras = {};
  const molde = document.createElement("canvas"); molde.width = CW; molde.height = CH;
  const mx = molde.getContext("2d", { willReadFrequently: true });
  mx.font = "bold 11px Menlo, Consolas, 'DejaVu Sans Mono', monospace"; mx.textAlign = "center"; mx.textBaseline = "middle"; mx.fillStyle = "#fff";
  function letra(c) {
    if (!letras[c]) {
      mx.clearRect(0, 0, CW, CH); mx.fillText(c, CW / 2, CH / 2 + .5);
      const d = mx.getImageData(0, 0, CW, CH).data, a = letras[c] = new Float32Array(CW * CH);
      for (let i = 0; i < a.length; i++) a[i] = .5 + .85 * d[i * 4 + 3] / 255;
    }
    return letras[c];
  }
  const textos = NOMBRES.map(n => [...PAL[n]].map(letra));

  // ---------- Puntos ----------
  let semilla = 23;
  const az = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };
  const mezcla = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const norma = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const base = d => { const e1 = norma(cruz(Math.abs(d[1]) > .95 ? [1, 0, 0] : [0, 1, 0], d)); return [e1, cruz(d, e1)]; };
  const P = [];   // x y z  nx ny nz  r g b  material orden
  const punto = (p, n, c, m, o) => { n = norma(n);
    if (m === HOJA || m === ROSA) {              // que nada atraviese el papel
      const r = Math.hypot(p[0], p[2]), tope = .02 + .91 * (p[1] + .98) / 1.02;
      if (p[1] < .12 && r > tope) p = [p[0] * tope / r, p[1], p[2] * tope / r];
    }
    P.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], m, o); };
  const local = (o, d, e1, e2, a, b, h) => [0, 1, 2].map(i => o[i] + e1[i] * a + e2[i] * b + d[i] * h);

  function papel() {
    for (let i = 0; i < 34000; i++) {
      const s = Math.sqrt(az()), a = az() * Math.PI * 2, pico = Math.pow(Math.abs(Math.cos(a)), 3);
      const pl = Math.sin(a * 13 + s * 2), r = .09 + s * (.93 + .12 * pico) + .028 * pl * s;
      const y = -.98 + s * (1.02 + .3 * pico + .03 * Math.sin(a * 5));
      let c = mezcla([150, 82, 102], [226, 158, 176], .5 + .38 * pl + .2 * s);
      if (s > .972) c = [255, 226, 234];
      punto([r * Math.sin(a + Math.PI / 2), y, r * Math.cos(a + Math.PI / 2)], [Math.cos(a), -.55, -Math.sin(a)], c, PAPEL, .16 * s + az() * .03);
    }
    for (let i = 0; i < 7000; i++) {
      const s = Math.sqrt(az()), a = az() * Math.PI * 2, pl = Math.sin(a * 9);
      const r = .09 + .27 * s + .035 * pl * s;
      punto([r * Math.sin(a), -.98 - s * (.3 + .035 * Math.sin(a * 7)), r * Math.cos(a)], [Math.sin(a), .5, Math.cos(a)],
        s > .93 ? [255, 226, 234] : mezcla([168, 88, 110], [240, 164, 184], .5 + .45 * pl), PAPEL, .03 * s);
    }
  }
  function cinta() {
    const blanco = t => mezcla([176, 166, 160], [255, 250, 244], t);
    for (let i = 0; i < 1800; i++) {
      const a = az() * Math.PI * 2, y = az() * 2 - 1;
      punto([.125 * Math.sin(a), -.98 + y * .05, .125 * Math.cos(a)], [Math.sin(a), 0, Math.cos(a)], blanco(.8 + .2 * y), CINTA, .19 + az() * .02);
    }
    [-1, 1].forEach(l => {
      for (let i = 0; i < 4200; i++) {          // lazos
        const t = az() * Math.PI * 2, w = az() * 2 - 1, x = .2 * (1 - Math.cos(t)), y = .115 * Math.sin(t) * (1 + .3 * Math.cos(t));
        punto([l * x, -.96 + y + x * .3 + w * .02, .17 + w * .05], [l * Math.sin(t), Math.cos(t), .9], blanco(.55 + .4 * Math.cos(t * 2) + .1 * w), CINTA, .2 + .05 * t / 6.3);
      }
      for (let i = 0; i < 1500; i++) {          // puntas
        const s = az(), w = az() * 2 - 1;
        punto([l * (.03 + .15 * s + .02 * Math.sin(s * 7)) + w * .034, -1 - .36 * s, .17 + .16 * s], [w * .5, .2, 1], blanco(.7 + .3 * Math.sin(s * 9)), CINTA, .24 + .03 * s);
      }
    });
    for (let i = 0; i < 700; i++) {
      const d = norma([az() * 2 - 1, az() * 2 - 1, az() * 2 - 1]);
      punto([d[0] * .05, -.97 + d[1] * .045, .16 + d[2] * .04], d, blanco(.9), CINTA, .26);
    }
  }
  const domo = (pol, a, k) => [k * .8 * Math.sin(pol) * Math.sin(a), .06 + k * .74 * Math.cos(pol), k * .8 * Math.sin(pol) * Math.cos(a)];
  function hojas() {
    for (let i = 0; i < 17000; i++) {
      const pol = Math.acos(1 - 1.12 * az()), a = az() * Math.PI * 2, p = domo(pol, a, .9);
      punto(p, p, mezcla([20, 48, 30], [48, 92, 56], .5 + .5 * Math.sin(a * 11 + pol * 17)), HOJA, .28 + az() * .08);
    }
    for (let k = 0; k < 26; k++) {
      const a = k * 2.4, pol = .35 + 1.15 * ((k * .618) % 1), o = domo(pol, a, .95), d = norma([o[0], o[1] * .7, o[2]]), [e1, e2] = base(d), g = az() * 6.3;
      const u = [0, 1, 2].map(i => e1[i] * Math.cos(g) + e2[i] * Math.sin(g)), v = cruz(d, u);
      for (let i = 0; i < 420; i++) {
        const s = az(), w = az() * 2 - 1, an = .075 * Math.sin(Math.PI * Math.pow(s, .8));
        punto(local(o, d, u, v, .32 * s, w * an, .1 + .1 * Math.sin(s * 2.4)), [d[0] + v[0] * w * .6, d[1] + v[1] * w * .6, d[2] + v[2] * w * .6],
          mezcla([112, 160, 98], [44, 98, 58], Math.abs(w) * 1.6), HOJA, .34 + .05 * s);
      }
    }
  }
  function rosa(o, d, R, ord, tono) {
    const [e1, e2] = base(d), g = az() * 6.3;
    for (let i = 0; i < 3600; i++) {
      const q = Math.sqrt(az()), f = az() * Math.PI * 2;
      const vuelta = q * 3.1 + (f + g) / (Math.PI * 2) + .1 * Math.sin(3 * f + q * 5), b = vuelta - Math.floor(vuelta);
      const r = R * q * (1 + .05 * Math.sin(5 * f + g)), h = R * (.6 * Math.sqrt(Math.max(0, 1 - q * q * .96)) + .16 * b);
      const c = mezcla([92, 22, 40], tono, b < .3 ? b * 1.1 : .33 + (b - .3) * 1.1), k = q * (.9 + .5 * (b - .5));
      punto(local(o, d, e1, e2, r * Math.cos(f), r * Math.sin(f), h), [0, 1, 2].map(j => d[j] * (1.1 - q * .7) + (e1[j] * Math.cos(f) + e2[j] * Math.sin(f)) * k), b > .84 ? mezcla(c, [255, 226, 224], .6) : c, ROSA, ord + .06 * q);
    }
  }
  function lirio(o, d, L, ord) {
    const [e1, e2] = base(d), g = az() * 6.3;
    for (let k = 0; k < 6; k++) {
      const t = g + k * Math.PI / 3, u = [0, 1, 2].map(i => e1[i] * Math.cos(t) + e2[i] * Math.sin(t)), v = cruz(d, u), ancho = L * (k % 2 ? .27 : .35), alto = k % 2 ? 0 : .025;
      for (let i = 0; i < 620; i++) {
        const s = az(), w = az() * 2 - 1, an = ancho * Math.pow(Math.sin(Math.PI * Math.pow(s, .75)), .8), aw = Math.abs(w);
        const h = .1 + alto + L * (.62 * Math.sin(s * 2.5) * .8 - .12 * s * s) + .03 * w * w;
        let c = mezcla([205, 32, 104], [244, 116, 168], aw * 1.35);
        if (aw > .7 || s > .94) c = mezcla(c, [255, 240, 246], aw > .7 ? (aw - .62) * 4 : .8);
        if (s < .2) c = mezcla([206, 222, 140], c, s * 5);
        else if (s < .6 && aw < .55 && az() < .12) c = [128, 12, 62];
        punto(local(o, d, u, v, L * s, w * an, h), [0, 1, 2].map(j => d[j] + u[j] * (s - .55) * 1.1 + v[j] * w * .35), c, LIRIO, ord + .06 * s);
      }
      const t2 = t + .5, u2 = [0, 1, 2].map(i => e1[i] * Math.cos(t2) + e2[i] * Math.sin(t2));
      for (let i = 0; i < 70; i++) { const s = az(); punto(local(o, d, u2, v, L * .42 * s, 0, .13 + L * .85 * s), d, [226, 236, 170], LIRIO, ord + .06); }
      for (let i = 0; i < 60; i++) { punto(local(o, d, u2, v, L * .42 + (az() - .5) * .035, (az() - .5) * .07, .14 + L * .85 + (az() - .5) * .025), d, [224, 104, 24], LIRIO, ord + .07); }
    }
  }
  papel(); cinta(); hojas();
  const N = 25, tonos = [[236, 150, 152], [222, 128, 138], [246, 176, 172]];
  for (let i = 0; i < N; i++) {
    const pol = Math.acos(1 - 1.02 * (i + .35) / N), a = i * 2.39996 + .5, o = domo(pol, a, .92), d = norma([o[0], (o[1] - .06) * 1.1 + .12, o[2]]);
    if (i % 2) lirio(o, d, .33, .62 + .24 * (1 - i / N)); else rosa(o, d, .215, .4 + .2 * (1 - i / N), tonos[(i / 2) % 3]);
  }
  const datos = new Float32Array(P), total = datos.length / 11; P.length = 0;

  // Mariposas azules: las alas se mueven, así que se calculan en cada cuadro
  const alas = [];
  for (let i = 0; i < 2200; i++) {
    const arriba = az() < .6, t = az() * Math.PI * 2, q = Math.sqrt(az());
    const x = (arriba ? .15 : .115) + (arriba ? .148 : .112) * q * Math.cos(t), y = (arriba ? .075 : -.095) + (arriba ? .1 : .085) * q * Math.sin(t) + (arriba ? x * .3 : 0);
    if (x < .005) continue;
    const c = q > .86 ? [18, 24, 52] : mezcla([96, 196, 255], [22, 88, 214], q * 1.1 + .15 * Math.sin(t * 6));
    alas.push([x, y, c]);
  }
  const mariposas = [
    { p: [-.05, .97, .5], d: norma([-.1, .4, .9]), g: .5, f: 0 },
    { p: [.5, .72, .56], d: norma([.45, .45, .75]), g: -.7, f: 1.7 },
    { p: [-.45, .75, -.6], d: norma([-.4, .5, -.75]), g: .3, f: 3.1 },
  ].map(m => { const [e1, e2] = base(m.d), c = Math.cos(m.g), s = Math.sin(m.g);
    return Object.assign(m, { u: e1.map((v, i) => v * c + e2[i] * s), v: e2.map((v, i) => v * c - e1[i] * s) }); });

  // ---------- Dibujo ----------
  const prof = new Float32Array(COLS * FILAS), color = new Float32Array(COLS * FILAS * 3), mat = new Int8Array(COLS * FILAS);
  const ESC = COLS / 2.56, RAZON = CW / CH, CAB = Math.sin(.3), CAC = Math.cos(.3);
  const LUZ = norma([-.45, .65, .75]);
  let cg = 1, sg = 0;
  function pon(x, y, z, nx, ny, nz, r, g, b, m) {
    const x1 = x * cg + z * sg, z1 = z * cg - x * sg, y0 = y + .06, y2 = y0 * CAC - z1 * CAB, z2 = z1 * CAC + y0 * CAB, k = 6 / (6 - z2);
    const c = (COLS / 2 + x1 * k * ESC) | 0, f = (FILAS / 2 - y2 * k * ESC * RAZON) | 0;
    if (c < 0 || f < 0 || c >= COLS || f >= FILAS) return;
    const i = f * COLS + c;
    if (z2 <= prof[i]) return;
    const a1 = nx * cg + nz * sg, c1 = nz * cg - nx * sg, b2 = ny * CAC - c1 * CAB, c2 = c1 * CAC + ny * CAB;
    let l = a1 * LUZ[0] + b2 * LUZ[1] + c2 * LUZ[2]; if (c2 < 0) l = -l * .6;
    const s = .5 + .62 * Math.max(0, l) + .12 * z2;
    prof[i] = z2; mat[i] = m; color[i * 3] = r * s; color[i * 3 + 1] = g * s; color[i * 3 + 2] = b * s;
  }
  function pintar(giro, av, t) {
    cg = Math.cos(giro); sg = Math.sin(giro);
    prof.fill(-9); px.fill(FONDO);
    for (let i = 0, j = 0; i < total; i++, j += 11)
      if (datos[j + 10] <= av) pon(datos[j], datos[j + 1], datos[j + 2], datos[j + 3], datos[j + 4], datos[j + 5], datos[j + 6], datos[j + 7], datos[j + 8], datos[j + 9]);
    if (av > .93) {
      const e = Math.min(1, (av - .93) / .07), lejos = (1 - e) * (1 - e);
      mariposas.forEach(m => {
        const al = .32 + .34 * Math.sin(t * 2.6 + m.f), ca = Math.cos(al), sa = Math.sin(al), sube = .04 * Math.sin(t * 1.3 + m.f) + lejos * .5;
        const X = m.p[0] + m.d[0] * lejos * .3, Y = m.p[1] + sube * .5, Z = m.p[2] + m.d[2] * lejos * .3;
        for (let l = -1; l < 2; l += 2) {
          for (const [x, y, c] of alas) {
            const a = x * ca * l, h = x * sa + .03;
            pon(X + m.u[0] * a + m.v[0] * y + m.d[0] * h, Y + m.u[1] * a + m.v[1] * y + m.d[1] * h, Z + m.u[2] * a + m.v[2] * y + m.d[2] * h, m.d[0], m.d[1] + .3, m.d[2], c[0] * 1.25, c[1] * 1.25, c[2] * 1.25, MARIPOSA);
          }
        }
      });
    }
    for (let f = 0; f < FILAS; f++) for (let c = 0; c < COLS; c++) {
      let i = f * COLS + c;
      if (prof[i] < -8) {                        // tapa huequitos sueltos
        if (c && c < COLS - 1 && prof[i - 1] > -8 && prof[i + 1] > -8) i = i - 1; else continue;
      }
      const pal = textos[mat[i]], g = pal[(c + f * 3) % pal.length], r = color[i * 3], v = color[i * 3 + 1], b = color[i * 3 + 2];
      let o = f * CH * W + c * CW, q = 0;
      for (let y = 0; y < CH; y++, o += W - CW) for (let x = 0; x < CW; x++, o++) {
        const k = g[q++], R = r * k, G = v * k, B = b * k;
        px[o] = 0xff000000 | (B > 255 ? 255 : B) << 16 | (G > 255 ? 255 : G) << 8 | (R > 255 ? 255 : R);
      }
    }
    cx.putImageData(img, 0, 0);
  }

  // ---------- Código que se va escribiendo ----------
  const lineas = op.codigo || [], todo = lineas.join("\n"), escapa = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const colorea = s => escapa(s).replace(/(#.*$)|("[^"]*"?)|\b(def|for|in|while|return|import|from|True)\b|\b(\d+)\b/g,
    (m, com, txt, cla, num) => `<i class="${com ? "com" : txt ? "txt" : cla ? "cla" : "nro"}">${m}</i>`);
  let escrito = -1;
  function escribir(av) {
    const n = Math.floor(todo.length * av);
    if (n === escrito) return; escrito = n;
    const ls = todo.slice(0, n).split("\n"), desde = Math.max(0, ls.length - 7);
    codigo.innerHTML = ls.slice(desde).map((l, i) => `<div><b>${desde + i + 1}</b><span>${colorea(l)}${desde + i === ls.length - 1 ? '<u></u>' : ""}</span></div>`).join("");
  }

  // ---------- Animación (se puede girar con el dedo) ----------
  const DUR = (op.segundos || 11) * 1000;
  let vivo = true, giro = -.55, vel = quieto ? 0 : .32, dedo = null, t0 = null, ant = 0;
  lienzo.addEventListener("pointerdown", e => { dedo = e.clientX; vel = 0; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener("pointermove", e => { if (dedo === null) return; const dx = (e.clientX - dedo) * .011; dedo = e.clientX; giro += dx; vel = Math.max(-4, Math.min(4, dx * 40)); });
  const suelta = () => { dedo = null; };
  lienzo.addEventListener("pointerup", suelta); lienzo.addEventListener("pointercancel", suelta);
  function cuadro(ms) {
    if (!vivo || !lienzo.isConnected) return;
    requestAnimationFrame(cuadro);
    if (t0 === null) t0 = ant = ms;
    if (ms - ant < 30) return;                   // ~30 cuadros por segundo
    const dt = Math.min(.1, (ms - ant) / 1000); ant = ms;
    if (dedo === null) { vel += ((quieto ? 0 : .32) - vel) * Math.min(1, dt * 1.6); giro += vel * dt; }
    const av = quieto ? 1 : Math.min(1, (ms - t0) / DUR);
    pintar(giro, av, quieto ? 0 : ms / 1000); escribir(av);
    if (av >= 1) caja.classList.add("completo");
  }
  requestAnimationFrame(cuadro);
  return () => { vivo = false; };
}
