/* ============================================================================
   7º ano · Missão 3 · REGISTROS: A FICHA DE CADA PERSONAGEM — animação em código (16/12/2026)
   MUNDO DO VÍDEO: por trás da tela do jogo do Caio existe o Almoxarifado do Reino. No começo, nomes,
   vidas e forças moram em três prateleiras separadas, presas só pela posição; no fim, cada personagem
   ganha a sua carta-ficha com gavetinhas (os campos); as cartas juntas viram a tabela; a caixa é o cadastro.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito, voz-2027-7ano-m3-v1.mp3 (crivo 🟢 em 16/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const PERS = [{ emo: "🐉", nome: "Dragão", vida: 100, forca: 80, cor: "#dc2626" }, { emo: "🧚", nome: "Fada", vida: 70, forca: 40, cor: "#db2777" }, { emo: "🤖", nome: "Robô", vida: 50, forca: 60, cor: "#0891b2" }];
const ROXO_F = COR_BLOCO.ficha;

/* ---------------- peças deste vídeo ---------------- */
const CX = [760, 1060, 1360], RY = [330, 560, 790], ROT = ["NOMES", "VIDAS", "FORÇAS"], RCOR = ["#7c3aed", "#e11d48", "#ea580c"];
/** parede do almoxarifado (camada de fundo) */
function paredeAlmox(t, cam, ref) {
  fundoCor("#2a2052", "#140f2e"); camCamada(cam[0], cam[1], cam[2], t, .35, ref);
  g.fillStyle = "#33295f"; for (let r = 0; r < 26; r++) for (let c = 0; c < 30; c++) { const x = -600 + c * 150 + (r % 2) * 75, y = -500 + r * 70; g.fillRect(x + 4, y + 4, 142, 62); }
  for (let i = 0; i < 4; i++) { const x = 300 + i * 450, y = 40, a = Math.sin(t * 1.3 + i) * .08; g.save(); g.translate(x, -200); g.rotate(a); g.strokeStyle = "#0b0820"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 240 + y); g.stroke();
    brilho(0, 270 + y, 160, .7 + .2 * Math.sin(t * 7 + i * 2), t, "253,200,90"); g.fillStyle = "#fbbf24"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(0, 270 + y, 22, 0, 7); g.fill(); g.stroke(); g.restore(); }
}
/** 0..1: longe do selo e da etiqueta da etapa (só esses dois), para caixas que passam por baixo na câmera */
function livreTopo(sx, sy, hw, hh) { let f = 1; for (const z of [{ x1: W - 540, x2: W + 400, y1: -400, y2: 130 }, { x1: -400, x2: 420, y1: -400, y2: 112 }]) { const dx = Math.max(z.x1 - (sx + hw), (sx - hw) - z.x2, 0), dy = Math.max(z.y1 - (sy + hh), (sy - hh) - z.y2, 0); f = Math.min(f, cl(Math.max(dx, dy) / 50)); } return f; }
/** caixa de madeira com etiqueta de papel */
function caixa(x, y, s, texto, k, o) {
  if (k <= 0) return; o = o || {}; const zz = g.getTransform().a, [sx0, sy0] = naTela(x, y), lv = livreTopo(sx0, sy0, 125 * zz * s, 72 * zz * s); if (lv <= 0) return; const e = EASE.mola(cl(k)); g.save(); g.translate(x, y - (1 - e) * 80); g.globalAlpha *= cl(k * 4) * lv; g.scale(s, s);
  if (o.brilho > 0) brilho(0, 0, 190, o.brilho, o.t || 0, o.corBrilho);
  g.strokeStyle = NAVY; g.lineWidth = 6; g.fillStyle = o.vazia ? "rgba(255,255,255,.08)" : "#c98a4b"; if (o.vazia) g.setLineDash([14, 12]);
  rr(-125, -72, 250, 144, 14); g.fill(); g.stroke(); g.setLineDash([]);
  if (!o.vazia) { g.strokeStyle = "#8a5a2b"; g.lineWidth = 4; [-36, 36].forEach(yy => { g.beginPath(); g.moveTo(-118, yy); g.lineTo(118, yy); g.stroke(); });
    g.fillStyle = "#fffbeb"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-100, -44, 200, 88, 12); g.fill(); g.stroke();
    txt(texto, 0, 3, String(texto).length > 8 ? 34 : 44, 900, o.corTxt || NAVY); }
  g.restore();
}
/** a estante: 3 prateleiras (tábuas), etiquetas das linhas e os números das posições. kPrat = cada tábua nasce */
function estante(t, kPrat, kNum, kRot, o) {
  o = o || {};
  RY.forEach((y, r) => { const k = eout(cl(kPrat[r] || 0)); if (k <= 0) return; const x0 = 600, x1 = lerp(600, 1520, k);
    g.fillStyle = "#7a4a22"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x0, y + 76, x1 - x0, 26, 8); g.fill(); g.stroke();
    g.fillStyle = "#5a3416"; [x0 + 20, x1 - 40].forEach(xx => { if (x1 - x0 > 80) { rr(xx, y + 100, 20, 40, 4); g.fill(); g.stroke(); } });
    const zz = g.getTransform().a, [sx0, sy0] = naTela(472, y), kr = cl(kRot[r] || 0) * zonaLivre(sx0, sy0, 100 * zz, 34 * zz); if (kr > 0) { g.save(); g.globalAlpha = kr; g.fillStyle = RCOR[r]; g.strokeStyle = "#fff"; g.lineWidth = 5; rr(372, y - 34, 200, 68, 34); g.fill(); g.stroke(); txt(ROT[r], 472, y + 2, 32, 900, "#fff"); g.restore(); } });
  CX.forEach((x, i) => { const zz = g.getTransform().a, [sx0, sy0] = naTela(x, 196), zl = zonaLivre(sx0, sy0, 40 * zz, 40 * zz), k = cl(kNum[i] || 0) * zl; if (k <= 0) return; const z = back(k) * (.6 + .4 * zl); g.save(); g.globalAlpha *= zl; g.translate(x, 196); g.scale(z, z);
    if (o.numBrilho && o.numBrilho[i] > 0) brilho(0, 0, 90, o.numBrilho[i], t);
    g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), 0, 3, 40, 900, NAVY); g.restore(); });
}
/** garra que desce do teto, pega e sobe: devolve o deslocamento vertical do que ela carrega (0 = não pegou) */
function garra(x, yAlvo, t, tDesce, tSobe, carrega) {
  const d = eio(seg(t, tDesce - .7, tDesce)), u = eio(seg(t, tSobe, tSobe + 1.1)); if (d <= 0) return 0;
  const y = lerp(-120, yAlvo - 110, d) - u * (yAlvo + 300); g.save(); g.strokeStyle = "#94a3b8"; g.lineWidth = 10; g.beginPath(); g.moveTo(x, -400); g.lineTo(x, y); g.stroke();
  g.fillStyle = "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 50, y - 20, 100, 40, 10); g.fill(); g.stroke();
  const ab = u > 0 || t > tDesce + .15 ? 0 : 1 - seg(t, tDesce - .2, tDesce + .1); [-1, 1].forEach(l => { g.save(); g.translate(x + l * 40, y + 18); g.rotate(l * (.2 + .5 * ab)); g.fillStyle = "#94a3b8"; rr(-9, 0, 18, 66, 8); g.fill(); g.stroke(); g.restore(); });
  g.restore(); if (carrega) carrega(y + 110 - yAlvo); return y;
}
/** a carta-ficha de um personagem (C de PERS). o = { abre: [k,k,k], glow: i, ordem: [i…], vazia, carimbo, campos } */
function carta(x, y, s, C, k, t, o) {
  o = o || {}; const campos = o.campos || [["nome", C.nome], ["vida", C.vida], ["força", C.forca]], ordem = o.ordem || [0, 1, 2];
  adesivo(fora => { rr(-230, -300, 460, 600, 40); if (fora) return g.stroke();
    g.fillStyle = "#fff7ed"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
    g.fillStyle = o.vazia ? "#94a3b8" : C.cor; rr(-230, -300, 460, 150, [40, 40, 0, 0]); g.fill(); g.stroke();
    if (!o.vazia) { g.fillStyle = "#fff"; g.beginPath(); g.arc(-150, -225, 52, 0, 7); g.fill(); txt(C.emo, -150, -220, 64, 400, "#000"); txt(o.titulo || ("Ficha: " + C.nome), 40, -224, C.nome.length > 5 ? 40 : 44, 900, "#fff"); }
    else txt(o.titulo || "ficha vazia", 0, -224, 44, 900, "#fff");
    campos.forEach((cv, n) => { const slot = ordem.indexOf(n), yy = -110 + slot * 128, ka = o.abre ? cl(o.abre[n] || 0) : 1; if (o.vazia && !o.abre) return;
      g.strokeStyle = "rgba(30,42,74,.25)"; g.lineWidth = 3; g.setLineDash([10, 8]); rr(-200, yy - 6, 400, 108, 22); g.stroke(); g.setLineDash([]);
      if (ka <= 0) return; const e = EASE.mola(ka); g.save(); g.translate((1 - e) * -70, 0); g.globalAlpha *= cl(ka * 3);
      if (o.glow === n) brilho(0, yy + 48, 260, .9, t);
      g.fillStyle = ROXO_F; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-200, yy, 186, 96, 22); g.fill(); g.stroke(); txt(cv[0], -107, yy + 50, 38, 900, "#fff");
      txt("=", 10, yy + 48, 46, 900, NAVY);
      const kv = o.valores ? cl(o.valores[n] == null ? 1 : o.valores[n]) : 1;
      g.fillStyle = "#fff"; rr(34, yy, 166, 96, 22); g.fill(); g.stroke(); if (kv > 0) { g.save(); g.globalAlpha *= kv; txt(String(cv[1]), 117, yy + 50, String(cv[1]).length > 5 ? 32 : 42, 900, NAVY); g.restore(); }
      g.restore(); });
    if (o.carimbo != null) { g.save(); g.translate(215, -295); if (o.carimbo > 0) { const z = back(cl(o.carimbo)); g.scale(z, z); g.rotate(-.2); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-5, 16); g.lineTo(24, -18); g.stroke(); }
      g.restore(); }
  }, x, y, s, o.rot || 0, k);
}
/** personagem atuando com corpo inteiro */
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
/** mini cena do jogo (o mundo de dentro das letras na abertura e a tela do PC) */
function jogo(c2, w, h, t) {
  const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#a7f3d0"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
  c2.fillStyle = "#fff"; for (let i = 0; i < 5; i++) { const x = ((i * 380 + t * 60) % (w + 300)) - 150; c2.beginPath(); c2.arc(x, 60 + i % 2 * 40, 40, 0, 7); c2.arc(x + 46, 50 + i % 2 * 40, 52, 0, 7); c2.fill(); }
  const pl = [[.1, .78], [.38, .62], [.66, .74], [.88, .55]]; c2.fillStyle = "#16a34a"; c2.strokeStyle = "#14532d"; c2.lineWidth = 6;
  pl.forEach(([px, py]) => { c2.beginPath(); c2.roundRect(px * w - 110, py * h, 220, 40, 12); c2.fill(); c2.stroke(); });
  c2.font = `${Math.round(h * .2)}px 'Noto Color Emoji'`; c2.textAlign = "center"; c2.textBaseline = "middle";
  PERS.forEach((P, i) => { const ph = (t * 1.1 + i * .33) % 1, k = Math.floor(t * 1.1 + i * .33) % 4, a = pl[k], b = pl[(k + 1) % 4];
    const x = lerp(a[0], b[0], ph) * w, y = lerp(a[1], b[1], ph) * h - Math.sin(Math.PI * ph) * h * .25 - h * .1; c2.fillText(P.emo, x, y); });
}
/** a tela grande clara (adesivos) — câmera passeando */
const telaGrande = (t, cam) => telaGrandeFundo(t, cam, "#eef2f8");

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.6, "pop"], [wt(0, "ficha") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 540, 1.18], [FIMC[0], 960, 540, 1, "out"]]);
    fundoCor("#1e1b4b", "#312e81"); camCamada(cam[0], cam[1], cam[2], t, .3);
    for (let i = 0; i < 60; i++) { const x = hash(i) * 2400 - 240, y = hash(i + 3) * 700; g.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t * 2 + i))})`; g.beginPath(); g.arc(x, y, 2 + hash(i + 9) * 3, 0, 7); g.fill(); }
    camCamada(cam[0], cam[1], cam[2], t, 1);
    [[380, 740], [960, 720], [1540, 740]].forEach(([x, y], i) => { g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 170, y, 340, 44, 14); g.fill(); g.stroke();
      const pulo = Math.abs(Math.sin(t * 3.2 + i * 1.1)); txt(PERS[i].emo, x, y - 52 - pulo * 34, 90, 400, "#000"); });
    tela();
    letraJanela("REGISTROS", 960, 330, 200, seg(t, .25, .85), jogo, t);
    palavraMascara("A FICHA DE CADA PERSONAGEM!", 960, 545, seg(t, wt(0, "ficha") - .15, wt(0, "ficha") + .6), 80);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 820, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 864, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: o jogo do Caio e as três listas ================= */
CENAS[1] = { chip: "O JOGO DO CAIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "personagem") , "pop"], [wt(1, "nomes"), "pop"], [wt(1, "vidas"), "pop"], [wt(1, "forcas"), "pop"], [wt(1, "separadas"), "tique"]]; },
  draw(t) {
    const tL = wt(1, "listas"), cam = camAt(t, [[INI[1], 760, 560, 1.25], [wt(1, "personagem") - .3, 820, 540, 1.1], [tL - .4, 980, 520, 1]]);
    salaAula(t, cam);
    const P = caio(420, 760, .78, [[INI[1], "animada"], [wt(1, "personagem") - .05, "explicando"], [tL - .05, "foco"], [wt(1, "separadas") - .05, "orgulhosa"]], t, false);
    mesaPC(800, 800, 1.25, () => { const c2 = g; c2.save(); c2.translate(-112, -70); jogo(c2, 224, 140, t); c2.restore(); txt("Pulo do Caio", 0, -52, 22, 900, NAVY); });
    // os três personagens pulam da tela
    PERS.forEach((Pp, i) => { const k = seg(t, wt(1, "personagem") + i * .15, wt(1, "personagem") + .5 + i * .15); if (k <= 0) return; const kk = back(k);
      g.save(); g.translate(700 + i * 190, 300 - kk * 40 + Math.sin(t * 3 + i) * 8); g.scale(kk, kk); txt(Pp.emo, 0, 0, 90, 400, "#000"); g.restore(); });
    const it = [["nome", "nome"], ["vida", "vida"], ["força", "forca"]]; it.forEach(([s, w], i) => pilula(s, 700 + i * 190, 390, seg(t, wt(1, w), wt(1, w) + .35), [RCOR[0], RCOR[1], RCOR[2]][i], 36));
    // as três listas separadas (adesivos)
    [["nomes", ["🐉 Dragão", "🧚 Fada", "🤖 Robô"]], ["vidas", ["100", "70", "50"]], ["forcas", ["80", "40", "60"]]].forEach(([w, its], r) => {
      const k = seg(t, wt(1, w) - .1, wt(1, w) + .4); adesivo(fora => { rr(-330, -62, 660, 124, 30); if (fora) return g.stroke(); g.fillStyle = RCOR[r]; g.fill();
        txt(["NOMES", "VIDAS", "FORÇAS"][r], -228, 2, 30, 900, "#fff"); its.forEach((s, i) => { g.fillStyle = "#fff"; rr(-120 + i * 150, -40, 136, 80, 18); g.fill(); txt(s, -52 + i * 150, 3, s.length > 4 ? 24 : 36, 900, NAVY); }); },
        1430, 330 + r * 190, 1, -.02 + r * .015, k); });
    palavra("3 LISTAS SEPARADAS", 1430, 860 - 40, seg(t, wt(1, "separadas"), wt(1, "separadas") + .4), 54, -.02);
  } };

/* ================= cena 2 — MERGULHO no jogo: o Almoxarifado do Reino ================= */
CENAS[2] = { chip: "O ALMOXARIFADO",
  sons() { const s = [[INI[2] + .2, "zum"], [wt(2, "dentro") - .2, "whoosh"], [wt(2, "prateleiras"), "desce"], [wt(2, "numeradas"), "tique"]];
    [["um", 0, "Dragao", "cem", "oitenta"], ["dois", 0, "Fada", "setenta", "quarenta"], ["tres", 1, "Robo", "cinquenta", "sessenta"]].forEach(([p, n, a, b, c]) => { s.push([wt(2, p, n), "ding"], [wt(2, a), "pop"], [wt(2, b), "pop"], [wt(2, c), "pop"]); });
    return s; },
  draw(t) {
    const tD = wt(2, "dentro"), tM = tD - .1;
    if (t < tM) {   // ainda na sala: a câmera acelera para dentro da tela do PC
      const cam = camAt(t, [[INI[2], 980, 520, 1], [INI[2] + 1.2, 820, 600, 1.5], [tM, 800, 688, 9, "in"]]); salaAula(t, cam);
      caio(420, 760, .78, [[INI[2], "maravilhada"]], t, false); mesaPC(800, 800, 1.25, () => { g.save(); g.translate(-112, -70); window.__modo = "fixo"; jogo(g, 224, 140, t); window.__modo = "cena"; g.restore(); });
      riscosVelocidade(960, 540, 0, seg(t, tM - .8, tM), t); clarao(t, tM, .5); return;
    }
    const tP = wt(2, "prateleiras"), cam = camAt(t, [[tM, 1060, 560, 2.4], [tM + 1.6, 1000, 540, 1, "out"], [wt(2, "um") - .4, 1000, 530, 1.02], [wt(2, "dois") - .4, 1020, 540, 1.04], [FIMC[2], 1000, 540, 1]]);
    paredeAlmox(t, cam); camCamada(cam[0], cam[1], cam[2], t, 1);
    estante(t, [0, 1, 2].map(r => seg(t, tP + r * .2, tP + .8 + r * .2)), [0, 1, 2].map(i => seg(t, wt(2, "numeradas") + i * .15, wt(2, "numeradas") + .4 + i * .15)), [0, 1, 2].map(r => seg(t, tP + .6 + r * .2, tP + 1 + r * .2)),
      { numBrilho: [seg(t, wt(2, "um") - .1, wt(2, "um") + .3) * (1 - seg(t, wt(2, "dois") - .3, wt(2, "dois"))), seg(t, wt(2, "dois") - .1, wt(2, "dois") + .3) * (1 - seg(t, wt(2, "tres", 1) - .3, wt(2, "tres", 1))), seg(t, wt(2, "tres", 1) - .1, wt(2, "tres", 1) + .3)] });
    [["Dragao", "cem", "oitenta"], ["Fada", "setenta", "quarenta"], ["Robo", "cinquenta", "sessenta"]].forEach(([a, b, c], i) => {
      const Pp = PERS[i]; caixa(CX[i], RY[0], 1, Pp.emo + " " + Pp.nome, seg(t, wt(2, a) - .1, wt(2, a) + .5), { t });
      caixa(CX[i], RY[1], 1, Pp.vida, seg(t, wt(2, b) - .1, wt(2, b) + .5), { t, corTxt: RCOR[1] }); caixa(CX[i], RY[2], 1, Pp.forca, seg(t, wt(2, c) - .1, wt(2, c) + .5), { t, corTxt: RCOR[2] }); });
    caio(1700, 790, .55, [[tM, "surpresa"], [tM + 1.2, "maravilhada"], [wt(2, "um") - .05, "foco"], [wt(2, "tres", 1) - .05, "feliz"]], t);
    tela(); clarao(t, tM, .5);
  } };

/* desenho do almoxarifado com os nomes andando (cenas 3 e 4). desl = quanto a linha dos nomes andou (0..1) */
function almoxComNomes(t, desl, kDragao, o) {
  o = o || {};
  estante(t, [1, 1, 1], [1, 1, 1], [1, 1, 1], o);
  [0, 1, 2].forEach(i => { const Pp = PERS[i]; caixa(CX[i], RY[1], 1, Pp.vida, 1, { t, corTxt: RCOR[1], brilho: o.col === i ? o.kCol : 0, corBrilho: "244,63,94" }); caixa(CX[i], RY[2], 1, Pp.forca, 1, { t, corTxt: RCOR[2], brilho: o.col === i ? o.kCol : 0, corBrilho: "244,63,94" }); });
  if (desl > 0) caixa(CX[2], RY[0], 1, "", 1, { vazia: true });
  [1, 2].forEach(i => { const Pp = PERS[i], x = lerp(CX[i], CX[i - 1], EASE.mola(cl(desl))); caixa(x, RY[0], 1, Pp.emo + " " + Pp.nome, 1, { t, brilho: o.col === i - 1 && desl > .5 ? o.kCol : 0, corBrilho: "244,63,94" }); });
  if (kDragao) kDragao(); else caixa(CX[0], RY[0], 1, "🐉 Dragão", 1, { t });
}

/* ================= cena 3 — O ERRO: tirou o Dragão só dos nomes ================= */
CENAS[3] = { chip: "O ERRO",
  sons() { return [[wt(3, "tirou") - .6, "desce"], [wt(3, "tirou"), "click"], [wt(3, "jogo"), "voa"], [wt(3, "andaram"), "whoosh"], [wt(3, "repente"), "glitch"], [wt(3, "repente") + .1, "alerta"], [wt(3, "Fada"), "misterio"]]; },
  draw(t) {
    const tT = wt(3, "tirou"), tA = wt(3, "andaram"), tR = wt(3, "repente"), tF = wt(3, "Fada");
    const cam = camAt(t, [[INI[3], 1000, 540, 1], [tT - .5, 900, 480, 1.15], [tA - .3, 980, 500, 1.08], [tR - .1, 1650, 800, 1.8], [tF - .25, 1650, 800, 1.8], [tF + .35, 900, 640, 1.4]]);
    paredeAlmox(t, cam); camCamada(cam[0], cam[1], cam[2], t, 1);
    almoxComNomes(t, seg(t, tA, tA + .9), () => garra(CX[0], RY[0], t, tT, wt(3, "jogo"), dy => caixa(CX[0], RY[0] + dy, 1, "🐉 Dragão", 1, { t })), { col: 0, kCol: seg(t, tF, tF + .5) });
    const sobra = seg(t, tF + .35, tF + .7); if (sobra > 0) { etiqueta("vida do Dragão!", 1010, 675, CX[0] + 90, RY[1] + 40, sobra); marca("?", CX[0] - 160, RY[0] + 10, sobra, t); }
    caio(1700, 790, .55, [[INI[3], "foco"], [tT - .05, "curiosa"], [tA - .05, "preocupada"], [tR - .05, "assustada"], [tF + .6, "confusa"]], t);
    marca("!", 1790, 560, seg(t, tR, tR + .3) * (1 - seg(t, tF - .45, tF - .3)), t);
    tela(); glitch(t, tR - .05, .28, .6);
  } };

/* ================= cena 4 — POR QUÊ? só a posição liga ================= */
CENAS[4] = { chip: "POR QUÊ?",
  sons() { return [[INI[4] + .1, "whoosh"], [wt(4, "posicao"), "ding"], [wt(4, "anda"), "whoosh"], [wt(4, "errado"), "alerta"]]; },
  draw(t) {
    const tP = wt(4, "posicao"), tAn = wt(4, "anda"), tE = wt(4, "errado");
    const cam = camAt(t, pullback(INI[4] + .5, 1.6, [900, 640, 1.4], [1000, 540, .92], INI[4]));
    paredeAlmox(t, cam); camCamada(cam[0], cam[1], cam[2], t, 1);
    // rebobina: a linha dos nomes volta ao lugar certo (quando a voz explica a posição) e anda de novo (quando a voz diz "anda")
    const desl = lerp(1, 0, eio(seg(t, wt(4, "liga") - .2, wt(4, "liga") + .6))) + eio(seg(t, tAn, tAn + .8)) * 1;
    const dl = Math.min(1, desl);
    // linhas da posição (ligam as caixas da mesma posição)
    const kL = seg(t, tP - .2, tP + .5), certo = desl < .5;
    CX.forEach((x, i) => { if (kL <= 0) return; g.save(); g.globalAlpha = kL; g.setLineDash([16, 12]); g.lineDashOffset = -t * 40; g.strokeStyle = certo ? "#22c55e" : "#f43f5e"; g.lineWidth = 10; g.beginPath(); g.moveTo(x, RY[0] + 76); g.lineTo(x, RY[2] - 72); g.stroke(); g.restore(); });
    almoxComNomes(t, dl, () => { if (dl < 1) caixa(lerp(CX[0], CX[0], 0), RY[0], 1, "🐉 Dragão", 1 - dl * 2, { t }); }, { col: 0, kCol: seg(t, tE - .2, tE + .4), numBrilho: [kL, kL, kL] });
    tela();
    palavra("SÓ A POSIÇÃO!", 1000, 128 + 0, seg(t, tP, tP + .4) * (1 - seg(t, FIMC[4] - .4, FIMC[4])), 64, -.02);
    camCamada(cam[0], cam[1], cam[2], t, 1);
    if (t > tE - .1) { const k = back(seg(t, tE - .1, tE + .3)); g.save(); g.translate(CX[0], 560); g.scale(k, k); g.strokeStyle = "#e11d48"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(-90, -90); g.lineTo(90, 90); g.moveTo(90, -90); g.lineTo(-90, 90); g.stroke(); g.restore(); }
    caio(1700, 790, .55, [[INI[4], "confusa"], [tP - .05, "pensando"], [tE - .05, "preocupada"]], t);
  } };

/* ================= cena 5 — A IDEIA DA DUDA: um registro ================= */
CENAS[5] = { chip: "A IDEIA",
  sons() { return [[wt(5, "Duda") - .3, "whoosh"], [wt(5, "ideia"), "ding"], [wt(5, "ficha"), "pop"], [wt(5, "junto"), "voa"], [wt(5, "lista") - .2, "whoosh"], [wt(5, "nomes"), "pop"], [wt(5, "informacoes"), "pop"], [wt(5, "registro"), "festa"]]; },
  draw(t) {
    const tL = wt(5, "lista"), tJ = wt(5, "junto");
    const desenhaAlmox = () => {
      const cam = camAt(t, [[INI[5], 1100, 560, 1], [wt(5, "ficha") - .2, 1200, 520, 1.08]]); paredeAlmox(t, cam); camCamada(cam[0], cam[1], cam[2], t, 1);
      almoxComNomes(t, 1, () => {}, {}); g.fillStyle = "rgba(20,15,46,.45)"; g.fillRect(-400, -400, 3000, 2000);
      caio(1460, 790, .55, [[INI[5], "preocupada"], [wt(5, "ideia"), "curiosa"]], t);
      const ch = eout(seg(t, wt(5, "Duda") - .6, wt(5, "Duda") + .5)); duda(lerp(2200, 1720, ch), 790, .55, [[INI[5], "foco"], [wt(5, "ideia") - .05, "animada"]], t, ch < 1 ? Math.sin(t * 14) : 0);
      marca("lampada", 1720, 520, seg(t, wt(5, "ideia"), wt(5, "ideia") + .3), t);
      // a carta em branco aparece e as três informações do Dragão voam para dentro dela
      const kc = seg(t, wt(5, "ficha") - .1, wt(5, "ficha") + .45); carta(980, 520, .78, PERS[0], kc, t, { abre: [0, 1, 2].map(i => seg(t, tJ + i * .15, tJ + .4 + i * .15)), titulo: "Ficha: Dragão" });
      balao("Uma ficha só dele!", 1600, 320, seg(t, wt(5, "ficha"), wt(5, "ficha") + .3) * (1 - seg(t, tL - .5, tL - .2)));
    };
    const desenhaTela = () => {
      const cam = camAt(t, [[tL - .2, 900, 540, 1], [wt(5, "informacoes") - .3, 1020, 540, 1]]); telaGrande(t, cam);
      adesivo(fora => { rr(-330, -280, 660, 560, 40); if (fora) return g.stroke(); g.fillStyle = "#7c3aed"; g.fill(); txt("📝 LISTA", 0, -214, 52, 900, "#fff");
        ["Ana", "Bia", "Davi", "Leo"].forEach((s, i) => { const k = seg(t, wt(5, "nomes") + i * .12, wt(5, "nomes") + .3 + i * .12); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = "#fff"; rr(-250, -150 + i * 96, 500, 80, 20); g.fill(); txt((i + 1) + ".", -200, -108 + i * 96, 36, 900, "#7c3aed"); txt(s, 20, -108 + i * 96, 40, 900, NAVY); g.restore(); });
        txt("vários itens do mesmo tipo", 0, 240, 32, 800, "#ede9fe"); }, 560, 470, 1, -.03, seg(t, tL - .1, tL + .4));
      carta(1360, 460, .9, PERS[0], seg(t, wt(5, "informacoes") - .1, wt(5, "informacoes") + .4), t, { abre: [0, 1, 2].map(i => seg(t, wt(5, "diferentes") + i * .12, wt(5, "diferentes") + .4 + i * .12)) });
      tela(); palavraMascara("REGISTRO", 1360, 860, seg(t, wt(5, "registro") - .1, wt(5, "registro") + .6), 84);
    };
    desenhaAlmox(); const kw = seg(t, tL - .45, tL + .35); if (kw > 0) cortinaDiagonal(kw, desenhaTela);
  } };

/* ================= cena 6 — record = registro = ficha ================= */
CENAS[6] = { chip: "REGISTRO",
  sons() { return [[INI[6] + .1, "whoosh"], [wt(6, "record"), "pop"], [wt(6, "conjunto"), "tique"], [wt(6, "ficha"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[6], 960, 520, 1.04], [wt(6, "conjunto"), 960, 540, 1], [wt(6, "ficha") - .3, 1080, 540, 1.04]]); telaGrande(t, cam);
    termoIngles("record", "registro", "informações diferentes de uma coisa só", 700, 380, seg(t, wt(6, "record") - .1, wt(6, "record") + .45), .95);
    carta(1460, 470, .8, PERS[0], seg(t, INI[6] + .2, INI[6] + .7), t, { glow: seg(t, wt(6, "conjunto"), wt(6, "conjunto") + 1) > 0 && t < wt(6, "ficha") ? -1 : null });
    setaTracejada(1100, 380, 1240, 420, seg(t, wt(6, "conjunto"), wt(6, "conjunto") + .6), t);
    tela(); palavraMascara("FICHA", 1460, 770, seg(t, wt(6, "ficha") - .1, wt(6, "ficha") + .6), 96, "= registro");
    palavraMascara("REGISTRO", 700, 700, seg(t, wt(6, "registro") - .1, wt(6, "registro") + .6), 80);
  } };

/* ================= cena 7 — CAMPOS: nome e valor ================= */
CENAS[7] = { chip: "CAMPOS",
  sons() { return [[wt(7, "campos"), "pop"], [wt(7, "nome"), "tique"], [wt(7, "valor"), "tique"], [wt(7, "nome", 1), "pop"], [wt(7, "vida"), "pop"], [wt(7, "forca"), "pop"]]; },
  draw(t) {
    const tN = wt(7, "nome", 1), tV = wt(7, "vida"), tF = wt(7, "forca");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [tN - .3, 900, 560, 1.1], [tF + .6, 940, 560, 1.06]]); telaGrande(t, cam);
    carta(820, 520, 1.05, PERS[0], 1, t, { abre: [seg(t, wt(7, "nome") - .1, wt(7, "nome") + .4), seg(t, tV - .1, tV + .4), seg(t, tF - .1, tF + .4)],
      valores: [t < wt(7, "valor") ? 0 : 1, seg(t, wt(7, "cem") - .05, wt(7, "cem") + .3), seg(t, wt(7, "oitenta") - .05, wt(7, "oitenta") + .3)],
      glow: t > tF ? 2 : t > tV ? 1 : t > tN ? 0 : null });
    etiqueta("nome do campo", 470, 250, 700, 410, seg(t, wt(7, "nome"), wt(7, "nome") + .4));
    etiqueta("valor", 1220, 250, 950, 410, seg(t, wt(7, "valor"), wt(7, "valor") + .4));
    tela(); palavraMascara("CAMPO", 1500, 560, seg(t, wt(7, "campos") - .1, wt(7, "campos") + .6), 110, "nome + valor");
  } };

/* ================= cena 8 — VALOR: texto ou número ================= */
CENAS[8] = { chip: "VALOR",
  sons() { return [[wt(8, "valor"), "pop"], [wt(8, "texto"), "ding"], [wt(8, "numero"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[8], 940, 560, 1.06], [wt(8, "texto") - .3, 1000, 520, 1.2], [wt(8, "numero") - .3, 1000, 600, 1.2]]); telaGrande(t, cam);
    carta(820, 520, 1.05, PERS[0], 1, t, { glow: t > wt(8, "numero") - .1 ? 1 : t > wt(8, "texto") - .1 ? 0 : null });
    const [hx, hy] = naTela(940, 520); holofote(hx, hy, 300, .55 * seg(t, wt(8, "guardado"), wt(8, "guardado") + .5));
    camCamada(cam[0], cam[1], cam[2], t, 1);
    pilula("TEXTO", 1180, 380, seg(t, wt(8, "texto"), wt(8, "texto") + .35), "#16a34a", 40); pilula("NÚMERO", 1200, 520, seg(t, wt(8, "numero"), wt(8, "numero") + .35), "#2563eb", 40);
    tela(); palavraMascara("VALOR", 1520, 700, seg(t, wt(8, "valor") - .1, wt(8, "valor") + .6), 110, "o que está guardado");
  } };

/* ================= cenas 9 e 10 — NO EDITOR DE BLOCOS ================= */
const GAV = [["📺", "Mostrar", COR_BLOCO.mostrar], ["🔤", "Texto", COR_BLOCO.texto], ["🔢", "Número", COR_BLOCO.numero], ["📦", "Variável", COR_BLOCO.variavel], ["🗂️", "Fichas", COR_BLOCO.ficha]];
const B_DEF = k => ["definir", { s: "dragão", tipo: "var" }, "para", { tipo: "blk", partes: ["nova ficha"], cor: COR_BLOCO.ficha, brilho: k }];
const B_POR = k => ["na ficha", { s: "dragão", tipo: "var" }, "o campo", { s: "vida", tipo: "txt" }, "vale", { s: "100", tipo: "num", brilho: k }];
const B_LER = k => ["mostrar na tela", { tipo: "blk", partes: ["campo", { s: "vida", tipo: "txt" }, "da ficha", { s: "dragão", tipo: "var" }], cor: COR_BLOCO.ficha, brilho: k }];
CENAS[9] = { chip: "NO EDITOR",
  sons() { return [[INI[9] + .1, "whoosh"], [wt(9, "gaveta"), "click"], [wt(9, "tres"), "pop"], [wt(9, "nova"), "click"], [wt(9, "vazia"), "pop"], [wt(9, "variavel"), "tique"], [wt(9, "Depois"), "click"], [wt(9, "escreve"), "voa"], [wt(9, "escreve") + .7, "pop"]]; },
  draw(t) {
    const tG = wt(9, "gaveta"), tN = wt(9, "nova"), tD = wt(9, "Depois"), tE = wt(9, "escreve");
    const cam = camAt(t, [[INI[9], 960, 540, .92], [tG - .3, 760, 500, 1.08], [tN - .3, 900, 500, 1.04], [tD - .3, 960, 520, 1], [FIMC[9], 980, 520, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(120, 150, 1240, 700, GAV, 4, seg(t, tG, tG + .3), t);
    // os três blocos da gaveta (a caixa de blocos)
    const kG = seg(t, wt(9, "tres") - .1, wt(9, "tres") + .5) * (1 - seg(t, tN - .3, tN));
    if (kG > 0) { bloco(430, 260, ["nova ficha"], kG, t, { valor: true }); bloco(430, 370, ["na ficha", { s: "aluno", tipo: "var" }, "o campo", { s: "nome", tipo: "txt" }, "vale", { s: "Ana", tipo: "txt" }], seg(t, wt(9, "tres"), wt(9, "tres") + .5) * (1 - seg(t, tN - .3, tN)), t); bloco(430, 490, ["campo", { s: "nome", tipo: "txt" }, "da ficha", { s: "aluno", tipo: "var" }], seg(t, wt(9, "tres") + .15, wt(9, "tres") + .65) * (1 - seg(t, tN - .3, tN)), t, { valor: true }); }
    bloco(430, 290, B_DEF(seg(t, tN, tN + .4) * (1 - seg(t, tN + 1.2, tN + 1.8))), seg(t, tN - .1, tN + .5), t, { cor: COR_BLOCO.variavel });
    bloco(430, 290 + BL_H, B_POR(seg(t, tE - .1, tE + .4) * (1 - seg(t, tE + 1.4, tE + 2))), seg(t, tD - .1, tD + .5), t);
    // a ficha que nasce, à direita
    const kv = seg(t, wt(9, "vazia") - .1, wt(9, "vazia") + .45);
    carta(1600, 520, .72, PERS[0], kv, t, { vazia: true, titulo: "dragão", campos: [["vida", 100]], abre: [seg(t, tE + .55, tE + 1)] });
    pilula("variável: dragão", 1600, 880 - 40, seg(t, wt(9, "variavel"), wt(9, "variavel") + .35), COR_BLOCO.variavel, 34);
    // o 100 voa do bloco para a gaveta "vida"
    const kf = seg(t, tE, tE + .7); if (kf > 0 && kf < 1) { const x = lerp(1340, 1640, eio(kf)), y = lerp(290 + BL_H + 42, 452, eio(kf)) - Math.sin(Math.PI * kf) * 140; comRastro(t, tt => [lerp(1340, 1640, eio(seg(tt, tE, tE + .7))), lerp(290 + BL_H + 42, 452, eio(seg(tt, tE, tE + .7))) - Math.sin(Math.PI * seg(tt, tE, tE + .7)) * 140], (x2, y2) => { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x2 - 60, y2 - 34, 120, 68, 30); g.fill(); g.stroke(); txt("100", x2, y2 + 2, 38, 900, NAVY); }); }
    tela(); palavraMascara("ESCREVER", 600, 900 - 60, seg(t, tE - .1, tE + .5), 70);
  } };
CENAS[10] = { chip: "LER O CAMPO",
  sons() { return [[wt(10, "ler"), "tique"], [wt(10, "bloco"), "click"], [wt(10, "busca"), "voa"], [wt(10, "mostrar"), "click"], [wt(10, "rode"), "click"], [wt(10, "cem"), "ding"]]; },
  draw(t) {
    const tB = wt(10, "busca"), tR = wt(10, "rode"), tC = wt(10, "cem");
    const cam = camAt(t, [[INI[10], 980, 520, 1.02], [tB - .3, 1100, 500, 1.06], [tR - .3, 1000, 560, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(120, 150, 1240, 700, GAV, 4, 1, t);
    bloco(430, 290, B_DEF(0), 1, t, { cor: COR_BLOCO.variavel }); bloco(430, 290 + BL_H, B_POR(0), 1, t);
    bloco(430, 290 + BL_H * 2, B_LER(seg(t, tB - .1, tB + .4) * (1 - seg(t, tB + 1.2, tB + 1.8))), seg(t, wt(10, "bloco") - .1, wt(10, "bloco") + .5), t, { cor: COR_BLOCO.mostrar, saida: true });
    carta(1600, 470, .72, PERS[0], 1, t, { vazia: true, titulo: "dragão", campos: [["vida", 100]], abre: [1], glow: t > tB && t < tB + 1.6 ? 0 : null });
    botaoRodar(1180, 770, seg(t, tR - .1, tR + .3), t);
    telaSaida(1430, 700, 340, 220, ["100"], seg(t, tC - .15, tC + .4), t);
    // a cópia do 100 sai da ficha (a ficha continua com o valor) e chega na tela do programa
    const kf = seg(t, tC - .55, tC - .05); if (kf > 0 && kf < 1) { const x = lerp(1660, 1600, kf), y = lerp(430, 800, eio(kf)); g.save(); g.globalAlpha = .9; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 56, y - 30, 112, 60, 26); g.fill(); g.stroke(); txt("100", x, y + 2, 34, 900, NAVY); g.restore(); }
    tela(); palavraMascara("LER", 600, 840, seg(t, wt(10, "ler") - .1, wt(10, "ler") + .5), 80);
  } };

/* ================= cena 11 — LISTA × REGISTRO ================= */
CENAS[11] = { chip: "LISTA × REGISTRO",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "primeiro"), "tique"], [wt(11, "segundo"), "tique"], [wt(11, "terceiro"), "tique"], [wt(11, "nome"), "ding"], [wt(11, "ordem"), "whoosh"], [wt(11, "sempre"), "ding"]]; },
  draw(t) {
    const tO = wt(11, "ordem"), cam = camAt(t, [[INI[11], 960, 540, 1], [wt(11, "lista") - .2, 640, 520, 1.12], [wt(11, "terceiro") + .5, 660, 520, 1.12], [wt(11, "registro") - .1, 1300, 520, 1.12], [FIMC[11], 1240, 530, 1.08]]); telaGrande(t, cam);
    adesivo(fora => { rr(-320, -300, 640, 600, 40); if (fora) return g.stroke(); g.fillStyle = "#7c3aed"; g.fill(); txt("📝 LISTA", 0, -236, 50, 900, "#fff");
      ["primeiro", "segundo", "terceiro"].forEach((w, i) => { const ac = seg(t, wt(11, w) - .05, wt(11, w) + .2) * (1 - seg(t, wt(11, w) + .7, wt(11, w) + 1)); if (ac > 0) brilho(0, -120 + i * 130, 260, ac, t);
        g.fillStyle = "#fff"; rr(-250, -170 + i * 130, 500, 100, 24); g.fill(); g.fillStyle = YEL; g.beginPath(); g.arc(-180, -120 + i * 130, 36, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 4; g.stroke(); txt(String(i + 1), -180, -117 + i * 130, 40, 900, NAVY); txt(PERS[i].emo + " " + PERS[i].nome, 40, -117 + i * 130, 40, 900, NAVY); });
      txt("acha pela POSIÇÃO", 0, 250, 36, 900, "#fde68a"); }, 560, 470, 1, -.03, seg(t, INI[11] + .1, INI[11] + .6));
    const emb = eio(seg(t, tO, tO + .9)); const ordem = emb < .5 ? [0, 1, 2] : [2, 0, 1];
    carta(1340, 470, .92, PERS[0], seg(t, INI[11] + .3, INI[11] + .8), t, { ordem, rot: Math.sin(Math.PI * emb) * .08, glow: t > wt(11, "nome") ? 1 : null });
    if (t > wt(11, "nome") - .1) { const [lx, ly] = [1640 + Math.sin(t * 3) * 6, (ordem.indexOf(1) * 128 - 110 + 48) * .92 + 470]; g.save(); g.translate(lx, ly); g.strokeStyle = NAVY; g.lineWidth = 10; g.fillStyle = "rgba(191,219,254,.5)"; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.stroke(); g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(36, 36); g.lineTo(86, 86); g.stroke(); g.restore(); }
    tela();
    palavra("VIDA É SEMPRE VIDA!", 1340, 880 - 40, seg(t, wt(11, "sempre"), wt(11, "sempre") + .4), 58);
  } };

/* ================= cena 12 — LISTA DE FICHAS = TABELA ================= */
CENAS[12] = { chip: "TABELA",
  sons() { return [[wt(12, "juntar"), "whoosh"], [wt(12, "tabela"), "festa"], [wt(12, "linha"), "ding"], [wt(12, "coluna"), "ding"]]; },
  draw(t) {
    const tT = wt(12, "tabela"), tLi = wt(12, "linha"), tCo = wt(12, "coluna");
    const cam = camAt(t, [[INI[12], 960, 520, 1.15], [tT - .4, 960, 520, 1.15], [tT + 1.2, 960, 540, 1, "out"]]); telaGrande(t, cam);
    const vira = eio(seg(t, tT - .5, tT + .4));
    if (vira < 1) PERS.forEach((Pp, i) => { const k = seg(t, wt(12, "lista") + i * .12, wt(12, "lista") + .5 + i * .12); g.save(); g.globalAlpha = 1 - vira; carta(560 + i * 400, 500, .62, Pp, k, t, { rot: (i - 1) * .05 }); g.restore(); });
    if (vira > 0) { g.save(); g.globalAlpha = vira; const x0 = 420, y0 = 250, cw = [400, 300, 300], rh = 120;
      g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x0 - 20, y0 - 20, 1040, rh * 4 + 40, 30); g.fill(); g.stroke();
      ["nome", "vida", "força"].forEach((s, c) => { const x = x0 + cw.slice(0, c).reduce((a, b) => a + b, 0); g.fillStyle = ROXO_F; rr(x + 6, y0, cw[c] - 12, rh - 12, 18); g.fill(); txt(s, x + cw[c] / 2, y0 + rh / 2 - 4, 44, 900, "#fff"); });
      PERS.forEach((Pp, r) => [Pp.emo + " " + Pp.nome, Pp.vida, Pp.forca].forEach((v, c) => { const x = x0 + cw.slice(0, c).reduce((a, b) => a + b, 0), y = y0 + rh * (r + 1); g.strokeStyle = "rgba(30,42,74,.25)"; g.lineWidth = 3; g.strokeRect(x, y, cw[c], rh); txt(String(v), x + cw[c] / 2, y + rh / 2, 44, 900, NAVY); }));
      const kl = seg(t, tLi - .1, tLi + .3); if (kl > 0) { g.globalAlpha = vira * kl; g.strokeStyle = "#e11d48"; g.lineWidth = 12; rr(x0 - 6, y0 + rh * 2 - 6, 1012, rh + 12, 24); g.stroke(); pilula("LINHA = 1 ficha", 1660, y0 + rh * 2.5, kl, "#e11d48", 36); }
      const kc = seg(t, tCo - .1, tCo + .3); if (kc > 0) { g.globalAlpha = vira * kc; g.strokeStyle = "#2563eb"; g.lineWidth = 12; rr(x0 + 400 - 6, y0 - 6, 312, rh * 4 + 12, 24); g.stroke(); pilula("COLUNA = 1 campo", 1660, y0 + rh * 1, kc, "#2563eb", 36); }
      g.restore(); }
    tela(); palavraMascara("TABELA", 960, 870 - 30, seg(t, tT - .1, tT + .6), 90);
  } };

/* ================= cena 13 — CADASTRO ================= */
CENAS[13] = { chip: "CADASTRO",
  sons() { return [[wt(13, "conjunto"), "whoosh"], [wt(13, "cadastro"), "carimbo"], [wt(13, "escola"), "pop"]]; },
  draw(t) {
    const tC = wt(13, "cadastro"), tE = wt(13, "escola");
    const cam = camAt(t, [[INI[13], 820, 540, 1.1], [tE - .3, 980, 540, 1]]); telaGrande(t, cam);
    const cai = i => eio(seg(t, wt(13, "conjunto") + i * .25, wt(13, "conjunto") + .9 + i * .25));
    // a caixa-fichário
    const fich = (x, y, nome, kk, cartas) => { adesivo(fora => { rr(-300, -120, 600, 300, 30); if (fora) return g.stroke(); g.fillStyle = "#b45309"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
      cartas(); g.fillStyle = "#d97706"; rr(-300, 20, 600, 160, [0, 0, 30, 30]); g.fill(); g.stroke(); g.fillStyle = "#fffbeb"; rr(-170, 60, 340, 80, 16); g.fill(); g.stroke(); txt(nome, 0, 102, 42, 900, NAVY); }, x, y, 1, -.02, kk); };
    fich(700, 560, "CADASTRO", 1, () => PERS.forEach((Pp, i) => { const k = cai(i); g.save(); g.translate(-170 + i * 170, lerp(-520, -20, k)); g.rotate((1 - k) * (i - 1) * .4); g.fillStyle = Pp.cor; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-70, -90, 140, 180, 14); g.fill(); g.stroke(); txt(Pp.emo, 0, -40, 54, 400, "#000"); g.restore(); }));
    fich(1460, 560, "alunos", seg(t, tE - .1, tE + .4), () => ["Ana", "Bia", "Davi"].forEach((s, i) => { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-210 + i * 150, -96 + Math.sin(t * 2 + i) * 4, 130, 170, 14); g.fill(); g.stroke(); txt("🧑‍🎓", -145 + i * 150, -50, 44, 400, "#000"); txt(s, -145 + i * 150, -2, 28, 900, NAVY); }));
    pilula("secretaria da escola", 1460, 300, seg(t, tE, tE + .4), "#0f766e", 34);
    tela(); palavraMascara("CADASTRO", 700, 230, seg(t, tC - .1, tC + .6), 96, "o conjunto das fichas");
  } };

/* ================= cena 14 — VITÓRIA: o Caio refez o jogo ================= */
CENAS[14] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[wt(14, "refez"), "whoosh"], [wt(14, "lista"), "pop"], [wt(14, "sai") - .6, "desce"], [wt(14, "inteira"), "voa"], [wt(14, "dela"), "carimbo"], [wt(14, "cumprida"), "festa"]]; },
  draw(t) {
    const tR = wt(14, "refez"), tS = wt(14, "sai"), tI = wt(14, "inteira"), tDe = wt(14, "dela"), tCu = wt(14, "cumprida");
    const cam = camAt(t, [[INI[14], 1000, 540, 1.05], [tS - .4, 880, 520, 1.08], [tDe - .3, 860, 520, 1.2], [tCu - .3, 1000, 540, 1, "out"]]);
    paredeAlmox(t, cam); camCamada(cam[0], cam[1], cam[2], t, 1);
    g.fillStyle = "#7a4a22"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(520, 766, 1060, 30, 8); g.fill(); g.stroke();
    CX.forEach((x, i) => { const k = seg(t, wt(14, "lista"), wt(14, "lista") + .4); if (k <= 0) return; const z = back(k); g.save(); g.translate(x - 60, 410); g.scale(z, z); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), 0, 3, 38, 900, NAVY); g.restore(); });
    const anda = EASE.mola(cl(seg(t, tI + .6, tI + 1.4)));
    PERS.forEach((Pp, i) => { const k = seg(t, tR + i * .2, tR + .6 + i * .2);
      if (i === 0) { garra(CX[0] - 60, 620, t, tS, tI, dy => carta(CX[0] - 60, 620 + dy, .48, Pp, k, t)); if (t < tS - .7) carta(CX[0] - 60, 620, .48, Pp, k, t); return; }
      carta(lerp(CX[i], CX[i - 1], anda) - 60, 620, .48, Pp, k, t, { carimbo: i === 1 ? seg(t, tDe, tDe + .4) : null }); });
    caio(1745, 790, .55, [[INI[14], "foco"], [tR, "animada"], [tS - .05, "curiosa"], [tDe - .05, "orgulhosa"], [tCu - .05, "feliz"]], t);
    duda(1540, 790, .5, [[INI[14], "foco"], [tCu - .05, "feliz"]], t);
    tela(); palavra("NADA SE MISTURA!", 900, 210, seg(t, wt(14, "mistura"), wt(14, "mistura") + .4) * (1 - seg(t, tCu - .2, tCu)), 60);
    palavra("MISSÃO CUMPRIDA!", 900, 210, seg(t, tCu, tCu + .4), 76); confete(t, tCu, 960, 300);
  } };

/* ================= cena 15 — ONDE EU USO ISSO? ================= */
CENAS[15] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "celular"), "pop"], [wt(15, "jogo"), "pop"], [wt(15, "secretaria"), "pop"], ...["telefone", "foto", "aniversario", "velocidade", "matricula"].map(w => [wt(15, w), "tique"])]; },
  draw(t) {
    const cam = camAt(t, [[INI[15], 960, 540, 1.04], [wt(15, "celular") - .3, 520, 540, 1.12], [wt(15, "jogo") - .3, 960, 540, 1.12], [wt(15, "secretaria") - .3, 1400, 540, 1.12], [FIMC[15] - 1, 960, 540, 1, "out"]]); telaGrande(t, cam);
    const lista = (x, y, its, cor) => its.forEach(([s, w, n], i) => pilula(s, x, y + i * 70, seg(t, wt(15, w, n || 0), wt(15, w, n || 0) + .3), cor, 32));
    // celular com o contato
    adesivo(fora => { rr(-170, -300, 340, 600, 50); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill(); g.fillStyle = "#e0f2fe"; rr(-146, -260, 292, 520, 26); g.fill();
      txt("👤", 0, -190, 80, 400, "#000"); txt("Contato", 0, -110, 36, 900, NAVY); }, 520, 440, .95, -.04, seg(t, wt(15, "celular") - .1, wt(15, "celular") + .4));
    lista(520, 470, [["nome", "nome"], ["telefone", "telefone"], ["foto", "foto"], ["aniversário", "aniversario"]], ROXO_F);
    // personagem do jogo
    adesivo(fora => { rr(-180, -300, 360, 600, 40); if (fora) return g.stroke(); g.fillStyle = "#0e7490"; g.fill(); txt("🧚", 0, -190 + Math.sin(t * 3) * 10, 100, 400, "#000"); txt("Personagem", 0, -100, 36, 900, "#fff"); }, 960, 440, .95, .03, seg(t, wt(15, "jogo") - .1, wt(15, "jogo") + .4));
    lista(960, 470, [["nome", "nome", 1], ["vida", "vida"], ["força", "forca"], ["velocidade", "velocidade"]], ROXO_F);
    // secretaria
    adesivo(fora => { rr(-180, -300, 360, 600, 40); if (fora) return g.stroke(); g.fillStyle = "#0f766e"; g.fill(); txt("🏫", 0, -190, 90, 400, "#000"); txt("Secretaria", 0, -100, 36, 900, "#fff"); }, 1400, 440, .95, -.02, seg(t, wt(15, "secretaria") - .1, wt(15, "secretaria") + .4));
    lista(1400, 470, [["matrícula", "matricula"], ["cadastro", "cadastro"]], "#b45309");
    tela(); palavra("ONDE EU USO ISSO?", 960, 170, seg(t, INI[15] + .1, INI[15] + .5) * (1 - seg(t, wt(15, "celular") - .4, wt(15, "celular"))), 76);
  } };

/* ================= cena 16 — CARTÃO FINAL ================= */
CENAS[16] = { chip: "",
  sons() { return [[INI[16] + .1, "whoosh"], [wt(16, "fichas"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[16], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    fundoCor("#1e1b4b", "#4338ca"); camCamada(cam[0], cam[1], cam[2], t, .4);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .4 * Math.abs(Math.sin(t * 2 + i))})`; g.beginPath(); g.arc(hash(i) * 2200 - 140, hash(i + 5) * 1100 - 20, 3, 0, 7); g.fill(); }
    camCamada(cam[0], cam[1], cam[2], t, 1);
    caio(420, 760, .62, [[INI[16], "feliz"]], t); duda(1500, 760, .6, [[INI[16], "animada"]], t);
    PERS.forEach((Pp, i) => carta(760 + i * 200, 420 + Math.sin(t * 2 + i) * 8, .34, Pp, seg(t, INI[16] + .2 + i * .15, INI[16] + .6 + i * .15), t, { rot: (i - 1) * .1 }));
    tela(); palavra("AGORA É COM VOCÊS!", 900, 220, seg(t, INI[16] + .1, INI[16] + .5), 76);
    const kf = eout(seg(t, INI[16] + .3, INI[16] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 790, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 842, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
