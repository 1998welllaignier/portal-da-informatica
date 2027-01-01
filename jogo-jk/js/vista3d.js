/* ============================================================
   🎥 VISTA 3D (three.js, cópia em vendor/). Tudo o que não se mexe vira poucas malhas grandes, sem luz nem textura:
   a cor de cada face já vem calculada. O contorno azul-marinho é uma segunda casca, virada para dentro.
   ============================================================ */
window.JK_VISTA3D = async (canvas, M, P, O) => {
  const T = await import(new URL("vendor/three.module.min.js", document.baseURI).href); T.ColorManagement.enabled = false;
  const FG = JK_FIGURAS, NAVY = 0x14213d, rend = new T.WebGLRenderer({ canvas, antialias: !O.fraco, powerPreference: "high-performance", alpha: false });
  rend.outputColorSpace = T.LinearSRGBColorSpace; rend.info.autoReset = true;
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .12, 160); cam.rotation.order = "YXZ"; cena.background = new T.Color("#9fdcff");
  const mCor = new T.MeshBasicMaterial({ vertexColors: true }), mCont = new T.MeshBasicMaterial({ color: NAVY, side: T.BackSide });
  const cor = (h, k) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255 * k, (n >> 8 & 255) / 255 * k, (n & 255) / 255 * k]; };
  /* junta formas numa malha só */
  const novo = () => ({ p: [], c: [], i: [] });
  const poli = (m, V, c) => { const b = m.p.length / 3; for (const v of V) { m.p.push(v[0], v[1], v[2]); if (c) m.c.push(c[0], c[1], c[2]); } for (let i = 1; i < V.length - 1; i++) m.i.push(b, b + i, b + i + 1); };
  const malha = (m, mat) => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(m.p, 3)); if (m.c.length) g.setAttribute("color", new T.Float32BufferAttribute(m.c, 3)); g.setIndex(m.i); g.computeBoundingSphere(); const o = new T.Mesh(g, mat); o.matrixAutoUpdate = false; return o; };
  const LUZ = { cima: 1, s: .93, l: .85, o: .8, n: .76, baixo: .55 };
  function caixa(m, f, e, c) { const ex = f.jx ? (c ? .004 : 0) : e, ez = f.jz ? (c ? .004 : 0) : e, lx = c || !f.jx, lz = c || !f.jz, x0 = f.x - f.w / 2 - ex, x1 = f.x + f.w / 2 + ex, y0 = f.y - (f.y > .02 && !f.jy ? e : 0), y1 = f.y + f.h + (f.jy === 1 ? 0 : e), z0 = f.z - f.d / 2 - ez, z1 = f.z + f.d / 2 + ez, k = l => c && cor(f.cor, LUZ[l]);
    poli(m, [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], k("cima")); if (lz) { poli(m, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], k("s")); poli(m, [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], k("n")); }
    if (lx) { poli(m, [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], k("l")); poli(m, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], k("o")); } if (f.y > .02) poli(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], k("baixo")); }
  function cilindro(m, f, e, c) { const r = f.r + e, r2 = (f.r2 == null ? f.r : f.r2) + e, y0 = f.y, y1 = f.y + f.h + e, n = f.n, a = i => i * 2 * Math.PI / n + .2, pt = (i, q, y) => [f.x + Math.sin(a(i)) * q, y, f.z + Math.cos(a(i)) * q], topo = [];
    for (let i = 0; i < n; i++) { const md = (a(i) + a(i + 1)) / 2; poli(m, [pt(i, r, y0), pt(i + 1, r, y0), pt(i + 1, r2, y1), pt(i, r2, y1)], c && cor(f.cor, .86 + .08 * Math.cos(md) + .04 * Math.sin(md))); topo.push(pt(i, r2, y1)); } poli(m, topo, c && cor(f.cor, 1)); }
  function esfera(m, f, e, c) { const g = new T.IcosahedronGeometry(f.r + e, f.r > 5 ? 2 : f.mi ? 0 : 1), p = g.attributes.position; for (let i = 0; i < p.count; i += 3) { const V = [0, 1, 2].map(j => [f.x + p.getX(i + j), f.y + f.r + p.getY(i + j), f.z + p.getZ(i + j)]), ny = (V[0][1] + V[1][1] + V[2][1]) / 3 - f.y - f.r; poli(m, V, c && cor(f.cor, .84 + .16 * Math.max(-.6, Math.min(1, Math.round(ny / f.r * 3) / 3)))); } }
  const forma = (m, f, e, c) => f.t === "cx" ? caixa(m, f, e, c) : f.t === "cil" ? cilindro(m, f, e, c) : esfera(m, f, e, c);
  const pedacos = new Map(), tetos = {}, ped = f => { if (f.g) return f.g; const x = f.x != null ? f.x : (f.x0 + f.x1) / 2, z = f.z != null ? f.z : (f.z0 + f.z1) / 2; return f.fora ? "fora" : Math.floor((x + 20) / 13.4) + "," + (z < -2.9 ? 0 : 1 + Math.floor((z + 3) / 12)); };
  const placas = [], telas = {};
  for (const f of M.cena.formas.concat(M.cena.fora)) {
    if (f.t === "placa") { placas.push(f); continue; }
    if (f.t === "tela") { const t = telas[f.baia] = telas[f.baia] || novo(); poli(t, [[f.x - f.w / 2, f.y, f.z], [f.x + f.w / 2, f.y, f.z], [f.x + f.w / 2, f.y + f.h, f.z], [f.x - f.w / 2, f.y + f.h, f.z]]); continue; }
    const k = ped(f); let d = pedacos.get(k); if (!d) pedacos.set(k, d = { cor: novo(), cont: novo(), mi: novo() });
    if (f.t === "chao") poli(d.cor, [[f.x0, f.y, f.z1], [f.x1, f.y, f.z1], [f.x1, f.y, f.z0], [f.x0, f.y, f.z0]], cor(f.cor, 1));
    else if (f.t === "disco") { const V = []; for (let i = 0; i < 14; i++) V.push([f.x + Math.sin(i * .4488) * f.r, f.y, f.z + Math.cos(i * .4488) * f.r]); poli(d.cor, V, cor(f.cor, 1)); }
    else if (f.t === "anel") for (let i = 0; i < 24; i++) { const q = (j, r) => [f.x + Math.sin(j * .2618) * r, f.y, f.z + Math.cos(j * .2618) * r]; poli(d.cor, [q(i, f.r), q(i + 1, f.r), q(i + 1, f.r - f.e), q(i, f.r - f.e)], cor(f.cor, 1)); }
    else { forma(d.cor, f, 0, true); if (!f.sc) forma(f.mi ? d.mi : d.cont, f, f.fora ? .07 : f.mi ? .012 : .022, false); } }
  const gram = novo(); poli(gram, [[-90, -.02, 90], [90, -.02, 90], [90, -.02, -90], [-90, -.02, -90]], cor("#86cf72", 1)); cena.add(malha(gram, mCor));
  const miudos = [], contornos = []; for (const [k, d] of pedacos) { const g = new T.Group(); g.matrixAutoUpdate = false; g.add(malha(d.cor, mCor)); if (d.cont.i.length) { const c = malha(d.cont, mCont); contornos.push(c); g.add(c); } if (d.mi.i.length) { const c = malha(d.mi, mCont); miudos.push(c); g.add(c); } cena.add(g); if (k.startsWith("teto:")) tetos[k.slice(5)] = g; }
  const mTela = {}; for (const b in telas) { mTela[b] = new T.MeshBasicMaterial({ color: 0x3b4560 }); cena.add(malha(telas[b], mTela[b])); }
  /* placas com texto: uma imagem só para todas */
  { const A = document.createElement("canvas"); A.width = A.height = 1024; const g = A.getContext("2d"), pos = [], uv = [], ix = []; let x = 0, y = 0, lin = 0; for (const f of placas) { const w = Math.round(f.w * 150), h = Math.round(f.h * 150); if (x + w > 1024) { x = 0; y += lin + 2; lin = 0; } lin = Math.max(lin, h);
      g.fillStyle = "#14213d"; g.fillRect(x, y, w, h); const b = f.borda === 0 ? 0 : 6; g.fillStyle = f.fundo; g.fillRect(x + b, y + b, w - 2 * b, h - 2 * b); g.fillStyle = f.cor; g.textAlign = "center"; g.textBaseline = "middle"; let tam = Math.min(h * .55, 60); g.font = `700 ${tam}px "Space Grotesk",Arial,sans-serif`; const mw = g.measureText(f.texto).width; if (mw > w * .86) { tam *= w * .86 / mw; g.font = `700 ${tam}px "Space Grotesk",Arial,sans-serif`; } g.fillText(f.texto, x + w / 2, y + h / 2 + 2);
      const a = JK_PECAS.DIR[f.dir], dx = Math.cos(a) * f.w / 2, dz = -Math.sin(a) * f.w / 2, n = pos.length / 3; pos.push(f.x - dx, f.y, f.z - dz, f.x + dx, f.y, f.z + dz, f.x + dx, f.y + f.h, f.z + dz, f.x - dx, f.y + f.h, f.z - dz); const u0 = x / 1024, u1 = (x + w) / 1024, v0 = 1 - (y + h) / 1024, v1 = 1 - y / 1024; uv.push(u0, v0, u1, v0, u1, v1, u0, v1); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); x += w + 2; }
    const ge = new T.BufferGeometry(); ge.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); ge.setIndex(ix); const tx = new T.CanvasTexture(A); cena.add(new T.Mesh(ge, new T.MeshBasicMaterial({ map: tx }))); }
  /* personagens: uma folha em pé, sempre virada para a câmera */
  const texs = new Map(), textura = c => { let t = texs.get(c); if (!t) { t = new T.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = T.LinearFilter; texs.set(c, t); } return t; };
  const gP = new T.PlaneGeometry(FG.larg, FG.alt); gP.translate(0, FG.alt / 2, 0); const gS = new T.CircleGeometry(.34, 14); gS.rotateX(-Math.PI / 2); const mS = new T.MeshBasicMaterial({ color: NAVY, transparent: true, opacity: .28, depthWrite: false });
  const bonecos = new Map(); function boneco(id) { let b = bonecos.get(id); if (!b) { const m = new T.Mesh(gP, new T.MeshBasicMaterial({ transparent: true, alphaTest: .35 })); m.rotation.order = "YXZ"; const s = new T.Mesh(gS, mS); cena.add(m, s); bonecos.set(id, b = { m, s }); } return b; }
  const pequena = L => { const g = new T.Group(), a = novo(), b = novo(); L.forEach(f => { forma(a, f, 0, true); forma(b, f, .015, false); }); g.add(malha(a, mCor), malha(b, mCont)); cena.add(g); return g; };
  const PAT = [{ t: "cx", x: 0, y: .1, z: 0, w: .2, h: .06, d: .95, cor: "#14b8a6" }, { t: "cx", x: 0, y: .12, z: .5, w: .07, h: .95, d: .07, cor: "#e5e9f2" }, { t: "cx", x: 0, y: 1.05, z: .5, w: .62, h: .07, d: .07, cor: "#f0604d" }, { t: "cx", x: 0, y: 0, z: .52, w: .07, h: .2, d: .2, cor: "#26334d" }, { t: "cx", x: 0, y: 0, z: -.44, w: .07, h: .2, d: .2, cor: "#26334d" }], pat = pequena(PAT);
  const ITEM = { roteador: [{ t: "cx", x: 0, y: 0, z: 0, w: .52, h: .12, d: .36, cor: "#14b8a6" }, { t: "cx", x: -.18, y: .12, z: -.12, w: .05, h: .36, d: .05, cor: "#26334d" }, { t: "cx", x: .18, y: .12, z: -.12, w: .05, h: .36, d: .05, cor: "#26334d" }], switch: [{ t: "cx", x: 0, y: 0, z: 0, w: .66, h: .16, d: .36, cor: "#8b7cf6" }].concat([-2, -1, 0, 1, 2].map(i => ({ t: "cx", x: i * .11, y: .04, z: .18, w: .07, h: .07, d: .02, cor: "#ffd54a" }))), cabo: [{ t: "cil", x: 0, y: 0, z: 0, r: .25, h: .1, n: 10, cor: "#3b82f6" }, { t: "cil", x: 0, y: .1, z: 0, r: .1, h: .04, n: 8, cor: "#14213d" }, { t: "cx", x: .3, y: .02, z: 0, w: .16, h: .08, d: .1, cor: "#e5e9f2" }] }, itens = {}; for (const k in ITEM) itens[k] = pequena(ITEM[k]);
  const seta = pequena([{ t: "cil", x: 0, y: 0, z: 0, r: .02, r2: .3, h: .42, n: 4, cor: "#ffd54a" }, { t: "cx", x: 0, y: .42, z: 0, w: .2, h: .26, d: .2, cor: "#ffd54a" }]);
  let W = 1, H = 1;
  return { tipo: "3d", cam,
    tamanho(w, h, e) { W = w; H = h; rend.setPixelRatio(1); rend.setSize(Math.max(2, Math.round(w * e)), Math.max(2, Math.round(h * e)), false); cam.aspect = w / h; cam.fov = w < h ? 72 : 56; cam.updateProjectionMatrix(); },
    qualidade(n) { miudos.forEach(c => c.visible = n > 0); contornos.forEach(c => c.visible = true); },
    desenhar(J) { const C = J.cam, j = J.jog, cp = Math.cos(C.p), olho = 1.3; cam.position.set(j.x + Math.sin(C.cy) * cp * C.d, olho + Math.sin(C.p) * C.d, j.z + Math.cos(C.cy) * cp * C.d); cam.rotation.set(-C.p + .1, C.cy, 0);
      for (const id in tetos) { const l = P.lugares.find(q => q.id === id), den = (x, z) => x > l.x0 - .3 && x < l.x1 + .3 && z > l.z0 - .3 && z < l.z1 + .3; tetos[id].visible = !(den(j.x, j.z) || den(cam.position.x, cam.position.z)) && !(id === "corredor" && den(cam.position.x, cam.position.z - 2)); }
      for (const b in mTela) mTela[b].color.setHex(J.rede ? 0x5fd4ff : 0x3b4560);
      for (const q of J.todos) { const b = boneco(q.id); b.m.visible = b.s.visible = q.visivel !== false; if (!b.m.visible) continue; const yaw = Math.atan2(cam.position.x - q.x, cam.position.z - q.z), eu = q === j, v = eu ? C.cy : yaw, tx = textura(q.fig.foto(q.a - v, q.fase)); if (b.m.material.map !== tx) { const n = !b.m.material.map; b.m.material.map = tx; if (n) b.m.material.needsUpdate = true; } b.m.material.opacity = eu && C.d < 1.5 ? .45 : 1; const k = q.alto || 1; b.m.scale.setScalar(k); b.m.position.set(q.x, (q.y || 0) + .03, q.z); b.m.rotation.set(-Math.min(C.p, .8) * .45, v, 0); b.s.position.set(q.x, .1, q.z); }
      const p = J.pat; pat.position.set(p.x, .03, p.z); pat.rotation.y = p.a; for (const k in itens) { const i = J.itens[k]; itens[k].visible = !!i; if (i) { itens[k].position.set(i.x, i.y, i.z); itens[k].rotation.y = J.t * .9; } }
      seta.visible = !!J.alvo; if (J.alvo) { seta.position.set(J.alvo.x, J.alvo.h + (J.calmo ? 0 : .12 * Math.sin(J.t * 3.5)), J.alvo.z); seta.rotation.y = J.calmo ? 0 : J.t * 1.5; }
      rend.render(cena, cam); },
    info() { let g = "não informada"; try { const c = rend.getContext(), e = c.getExtension("WEBGL_debug_renderer_info"); g = c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER); } catch (x) {} return { placa: String(g), desenhos: rend.info.render.calls, faces: rend.info.render.triangles, px: rend.domElement.width + "×" + rend.domElement.height }; },
    fim() { rend.dispose(); rend.forceContextLoss && rend.forceContextLoss(); } };
};
