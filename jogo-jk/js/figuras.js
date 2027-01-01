/* ============================================================
   🧍 FIGURAS: os personagens são o MESMO desenho do avatar do portal (js/boneco.js), fotografado de vários lados.
   Cada foto é um <canvas> pequeno, feito só quando precisa; as duas vistas usam as mesmas fotos.
   ============================================================ */
window.JK_FIGURAS = (() => {
  const B = window.PORTAL.boneco, LADOS = 16, PASSOS = 8, X = 170, Y0 = 450, Y1 = 176, UN = 1.55 / 560;   // 560 unidades do desenho = 1,55 m
  let gasto = 0;
  function criar(avatar, k, lados) { lados = lados || LADOS; const fotos = new Map();
    const faz = (l, p) => { const c = document.createElement("canvas"); c.width = Math.round(2 * X * k); c.height = Math.round((Y0 + Y1) * k); const g = c.getContext("2d"); g.setTransform(k, 0, 0, k, X * k, Y0 * k); B.pinta(g, avatar, { th: l * 2 * Math.PI / lados, t: 1, passo: p < 0 ? null : p * 2 * Math.PI / PASSOS }); fotos.set(l * 10 + p, c); gasto++; return c; };
    return { /* th = lado visto (0 = de frente); fase = passada (null = parado) */
      foto(th, fase) { const l = ((Math.round(th / (2 * Math.PI) * lados) % lados) + lados) % lados, p = fase == null ? -1 : ((Math.floor(fase / (2 * Math.PI) * PASSOS) % PASSOS) + PASSOS) % PASSOS; const c = fotos.get(l * 10 + p); if (c) return c;
        if (gasto < 1 || !fotos.size) return faz(l, p); for (let d = 1; d <= lados / 2; d++) for (const s of [d, -d]) { const q = fotos.get(((l + s + lados) % lados) * 10 + p); if (q) return q; } return fotos.get(l * 10 - 1) || fotos.values().next().value; },
      preparar(l) { for (let p = -1; p < PASSOS; p++) if (!fotos.has(l * 10 + p)) faz(l, p); }, lados }; }
  return { criar, larg: 2 * X * UN, alt: (Y0 + Y1) * UN, novoQuadro() { gasto = 0; }, LADOS };
})();
