/* ============================================================================
   9º ano · Missão 3 · ÁRVORES DE DECISÃO: SIM OU NÃO? — animação em código (20/12/2026)
   MUNDO DO VÍDEO: o desafio "adivinhe o objeto" vira a MÁQUINA DO SIM OU NÃO: uma máquina de
   bolinhas em que cada pergunta é uma portinha (vértice), a bolinha desce pelo cano do SIM ou do
   NÃO (galho) e cai numa caixinha com o objeto (folha).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v3).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const JULIA9 = { camisa: "#0d9488", cabelo: "#3b2414", tipo: "longo", pele: "#c68a5e", calca: "#1e3a8a", enfeite: "estrela" };
const RAFA9 = { camisa: "#7c3aed", cabelo: "#1c1310", tipo: "curto", pele: "#f1c7a0", calca: "#334155" };
const julia = (x, y, s, keys, t, passo) => pers(JULIA9, x, y, s, keys, t, { passo: passo || 0 });
const rafa = (x, y, s, keys, t, passo) => pers(RAFA9, x, y, s, keys, t, { passo: passo || 0 });
/** personagem virado para a esquerda (espelhado), para apontar para o que está à esquerda dele */
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b, dur) => seg(t, a - .1, a + .2) * (1 - seg(t, (b == null ? a + (dur || 1) : b), (b == null ? a + (dur || 1) : b) + .3));

/* ---------------- a Máquina do Sim ou Não ---------------- */
// portinhas (vértices de dentro): id → [x, y, pergunta]
const PT = { R: [960, 250, "É ELETRÔNICO?"], E: [560, 520, "TEM TELA?"], D: [1360, 520, "SERVE PARA ESCREVER?"] };
// caixinhas (folhas): [x, emoji, nome, porta-mãe, lado]
const CX = [[340, "🖥️", "Monitor", "E", "sim"], [780, "⌨️", "Teclado", "E", "nao"], [1140, "✏️", "Lápis", "D", "sim"], [1580, "🪑", "Cadeira", "D", "nao"]];
const CY = 790;
// canos: [de, para(x,y), lado]
function canos() { return [["R", PT.E[0], PT.E[1], "sim"], ["R", PT.D[0], PT.D[1], "nao"]].concat(CX.map(c => [c[3], c[0], CY - 70, c[4]])); }
let SEM_ROTULO = false; // na árvore "de verdade" (antes de virar), as portinhas ainda não têm texto
function porta(x, y, rot, k, luz, t, ruim) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  if (luz > 0) brilho(0, 0, 200, luz, t);
  g.font = `900 34px ${F}`; const w = Math.max(240, g.measureText(rot).width + 70);
  g.fillStyle = ruim ? "#fee2e2" : luz > .5 ? "#fef9c3" : "#fff"; g.strokeStyle = ruim ? "#dc2626" : NAVY; g.lineWidth = 6; rr(-w / 2, -50, w, 100, 22); g.fill(); g.stroke();
  // as duas portinhas embaixo (SIM à esquerda, NÃO à direita)
  g.fillStyle = "#22c55e"; rr(-w / 2 + 20, 38, 70, 24, 8); g.fill(); g.stroke(); g.fillStyle = "#ef4444"; rr(w / 2 - 90, 38, 70, 24, 8); g.fill(); g.stroke();
  if (!SEM_ROTULO) txt(rot, 0, -2, 34, 900, ruim ? "#991b1b" : NAVY); g.restore();
}
function cano(x1, y1, x2, y2, k, lado, luz, t) {
  if (k <= 0) return; const xe = lerp(x1, x2, eio(cl(k))), ye = lerp(y1, y2, eio(cl(k)));
  g.save(); g.lineCap = "round";
  if (luz > 0) { g.strokeStyle = `rgba(253,224,71,${.45 * luz})`; g.lineWidth = 46; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke(); }
  g.strokeStyle = NAVY; g.lineWidth = 30; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke();
  g.strokeStyle = lado === "sim" ? "#86efac" : "#fca5a5"; g.lineWidth = 20; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke();
  // pulsos andando dentro do cano (nada parado)
  g.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 3; i++) { const u = ((t * .5 + i / 3) % 1) * cl(k); g.beginPath(); g.arc(lerp(x1, x2, u), lerp(y1, y2, u), 4, 0, 7); g.fill(); }
  g.restore();
}
function rotuloCano(x1, y1, x2, y2, lado, k) { if (k <= 0) return; const mx = lerp(x1, x2, .5), my = lerp(y1, y2, .5);
  pilula(lado === "sim" ? "SIM" : "NÃO", mx + (lado === "sim" ? -60 : 60), my - 10, k, lado === "sim" ? "#22c55e" : "#ef4444", 26, "#fff"); }
function caixinha(x, k, kObj, luz, em, nome, t, vazia) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, CY); g.scale(z, z);
  if (luz > 0) brilho(0, 0, 170, luz, t);
  g.fillStyle = luz > .5 ? "#fef9c3" : "rgba(255,255,255,.92)"; g.strokeStyle = NAVY; g.lineWidth = 5;
  if (kObj <= 0) { g.setLineDash([14, 10]); } rr(-110, -70, 220, 140, 24); g.fill(); g.stroke(); g.setLineDash([]);
  if (kObj > 0) { const e = back(cl(kObj)); g.save(); g.translate(0, -(1 - eout(cl(kObj))) * 120); g.scale(e, e); emoji(em, 0, -14, 64); txt(nome, 0, 46, 28, 900, NAVY); g.restore(); }
  g.restore();
}
/** a máquina inteira: o = { R, E, D (portas 0..1), canoR, canoE, canoD (0..1), rot (rótulos SIM/NÃO), cx (caixas tracejadas), obj[i], luzP(id), luzC(i), luzCano(id do destino) } */
/** o funil da máquina: as bolinhas esperam aqui e descem pelo tubo até a 1ª portinha */
function funil(t, k, cheio) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(960, 105); g.scale(z, z);
  g.lineCap = "round"; g.strokeStyle = NAVY; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 40); g.lineTo(0, 100); g.stroke(); g.strokeStyle = "#cbd5e1"; g.lineWidth = 14; g.stroke();
  g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-130, -55); g.lineTo(130, -55); g.lineTo(34, 45); g.lineTo(-34, 45); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#94a3b8"; g.beginPath(); g.moveTo(-130, -55); g.lineTo(130, -55); g.lineTo(118, -42); g.lineTo(-118, -42); g.closePath(); g.fill();
  for (let i = 0; i < Math.round(3 * (cheio == null ? 1 : cheio)); i++) { const x = -50 + i * 50 + Math.sin(t * 4 + i * 2) * 6, y = -14 + Math.abs(Math.sin(t * 5 + i)) * -10; g.save(); g.scale(.62, .62); bolinha(x / .62, y / .62, t); g.restore(); }
  g.restore();
}
function maquina(t, o) {
  const f = (v, d) => v == null ? d : v, L = o.luzCano || (() => 0);
  funil(t, f(o.funil, 1), o.cheio);
  const cs = canos();
  cs.forEach(([de, x2, y2, lado], i) => { const [x1, y1] = PT[de]; const k = i < 2 ? f(o.canoR, 1) : (de === "E" ? f(o.canoE, 1) : f(o.canoD, 1));
    const dx = lado === "sim" ? -1 : 1, xs = x1 + dx * (de === "R" ? 120 : 110), ys = y1 + 60;
    cano(xs, ys, x2, y2 - (i < 2 ? 50 : 0), k, lado, L(i), t); rotuloCano(xs, ys, x2, y2, lado, f(o.rot, 1) * k); });
  ["R", "E", "D"].forEach(id => porta(PT[id][0], PT[id][1], PT[id][2], f(o[id], 1), o.luzP ? o.luzP(id) : 0, t));
  CX.forEach(([x, em, nome], i) => caixinha(x, f(o.cx, 1), o.obj ? o.obj(i) : 1, o.luzC ? o.luzC(i) : 0, em, nome, t));
}
/** posição da bolinha num caminho de pontos, u 0..1 */
function caminho(pts, u) { const n = pts.length - 1, s = cl(u) * n, i = Math.min(n - 1, Math.floor(s)), q = s - i; return [lerp(pts[i][0], pts[i + 1][0], eio(q)), lerp(pts[i][1], pts[i + 1][1], eio(q))]; }
function bolinha(x, y, t) { g.save(); g.fillStyle = "#f97316"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.arc(x - 8, y - 9, 8, 0, 7); g.fill(); g.restore(); }
const CAM_TECLADO = [[960, 160], [560, 420], [780, CY - 20]];
function fundoFabrica(t, cam) {
  fundoCor("#1e1b4b", "#312e81");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.fillStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 14; i++) { const x = -600 + i * 260, y = 120 + (i % 3) * 260; g.beginPath(); g.arc(x, y, 60 + (i % 4) * 20, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(147,197,253,.12)"; g.lineWidth = 3; for (let x = -1500; x < 3500; x += 120) { g.beginPath(); g.moveTo(x, -800); g.lineTo(x + 200, 2000); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#4c1d95"; g.fillRect(-2000, 890, 6000, 1400); g.fillStyle = "#6d28d9"; g.fillRect(-2000, 886, 6000, 10);
}
/* ---------------- o pátio da escola ---------------- */
function patio(t, cam) {
  fundoCor("#bae6fd", "#e0f2fe");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { const x = (i * 620 + t * 12) % 2600 - 300, y = 120 + (i % 2) * 70; g.beginPath(); g.arc(x, y, 50, 0, 7); g.arc(x + 50, y - 20, 60, 0, 7); g.arc(x + 110, y, 48, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, .7);
  g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 6; g.fillRect(-800, 300, 3600, 420); g.strokeRect(-800, 300, 3600, 420);
  for (let i = 0; i < 9; i++) { g.fillStyle = "#7dd3fc"; rr(-500 + i * 340, 370, 200, 150, 10); g.fill(); g.stroke(); }
  g.fillStyle = "#fb923c"; rr(820, 330, 280, 60, 12); g.fill(); g.stroke(); txt("ESCOLA", 960, 362, 32, 900, NAVY);
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#94a3b8"; g.fillRect(-2000, 720, 6000, 1400); g.fillStyle = "#64748b"; g.fillRect(-2000, 716, 6000, 10);
  g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 4; for (let x = -1800; x < 3800; x += 200) { g.beginPath(); g.moveTo(x, 720); g.lineTo(x - 140, 1100); g.stroke(); }
}
function relogioRecreio(x, y, k, t, corre) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.stroke();
  const a = -Math.PI / 2 + t * (1 + 5 * corre); g.lineCap = "round"; g.strokeStyle = "#dc2626"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); g.stroke();
  g.strokeStyle = NAVY; g.lineWidth = 10; const b = -Math.PI / 2 + t * .2 * (1 + 3 * corre); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(b) * 38, Math.sin(b) * 38); g.stroke();
  txt("RECREIO", 0, 115, 28, 900, NAVY); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "pop"], [1.1, "tique"], [1.7, "tique"], [wt(0, "sim") - .1, "ding"], [wt(0, "nao") - .05, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .72], [FIMC[0], 960, 600, .64, "out"]]);
    fundoFabrica(t, cam);
    g.save(); g.globalAlpha = .55; maquina(t, { funil: 0, obj: () => 0, rot: 0 }); g.restore();
    const u = seg(t, .2, 2.2), [bx, by] = caminho(CAM_TECLADO, u);
    comRastro(t, tt => caminho(CAM_TECLADO, seg(tt, .2, 2.2)), (x, y) => bolinha(x, y, t));
    if (u >= 1) caixinha(780, 1, 1, .8 + .2 * Math.sin(t * 6), "⌨️", "", t);
    tela();
    letraJanela("DECISÃO", 960, 300, 230, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#f97316"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      c2.strokeStyle = "#7c2d12"; c2.lineWidth = 10; c2.lineCap = "round";
      const galho = (x, y, a, n, l) => { if (n === 0) return; const x2 = x + Math.sin(a) * l, y2 = y + Math.cos(a) * l; c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x2, y2); c2.stroke(); galho(x2, y2, a - .6, n - 1, l * .62); galho(x2, y2, a + .6, n - 1, l * .62); };
      for (let i = 0; i < 4; i++) galho(w * (.12 + i * .25), 0, .05 * Math.sin(tt * 2 + i), 4, h * .38); }, t);
    palavra("ÁRVORES DE", 960, 130, seg(t, .1, .5), 70);
    palavraMascara("SIM OU NÃO?", 960, 500, seg(t, wt(0, "sim") - .15, wt(0, "sim") + .6), 76);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 610, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 654, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: chutando ================= */
CENAS[1] = { chip: "O DESAFIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "desafiou"), "misterio"], [wt(1, "mouse"), "pop"], [wt(1, "mouse") + .7, "sumiu"], [wt(1, "impressora"), "pop"], [wt(1, "impressora") + .8, "sumiu"], [wt(1, "recreio") - .3, "alerta"]]; },
  draw(t) {
    const tDe = wt(1, "desafiou"), tOb = wt(1, "objeto"), tPg = wt(1, "perguntas"), tR = wt(1, "Rafa"), tMo = wt(1, "mouse"), tIm = wt(1, "impressora"), tJe = wt(1, "Desse"), tRe = wt(1, "recreio");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tR - .3, 1000, 520, 1.05], [tJe - .3, 1100, 470, 1.18], [tRe - .55, 1110, 475, 1.2], [tRe - .15, 1240, 545, 2.3]]);
    patio(t, cam);
    julia(620, 720, .66, [[INI[1], "animada"], [tDe, "explicando"], [tR, "feliz"], [tJe, "pensando"]], t);
    rafa(1240, 720, .66, [[INI[1], "curiosa"], [tR - .05, "animada"], [tIm + .7, "confusa"], [tJe - .05, "preocupada"]], t);
    const kS = seg(t, tOb - .1, tOb + .3) * (1 - seg(t, tRe - .75, tRe - .55)); if (kS > 0) { const z = back(kS); g.save(); g.translate(620, 250); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.stroke(); txt("?", 0, 6, 100, 900, "#7c3aed"); g.restore(); }
    pilula("só SIM ou NÃO!", 620, 130 + 270, seg(t, tPg - .05, tPg + .3) * (1 - seg(t, tR - .2, tR)), YEL, 34);
    balao("é o mouse?", 1240, 260, seg(t, tMo - .1, tMo + .2) * (1 - seg(t, tIm - .3, tIm - .1)), -1);
    balao("é a impressora?", 1240, 260, seg(t, tIm - .1, tIm + .2) * (1 - seg(t, tJe - .2, tJe)), -1);
    visto(1460, 230, 44, seg(t, tMo + .6, tMo + .9) * (1 - seg(t, tIm - .3, tIm - .1)), true);
    visto(1500, 230, 44, seg(t, tIm + .7, tIm + 1) * (1 - seg(t, tJe - .2, tJe)), true);
    relogioRecreio(960, 200, seg(t, tJe - .2, tJe + .2) * (1 - seg(t, tRe - .75, tRe - .55)), t, seg(t, tJe, tRe));
    tela();
  } };

/* ================= cena 2 — ÁRVORE DE DECISÃO ================= */
CENAS[2] = { chip: "ÁRVORE DE DECISÃO",
  sons() { return [[wt(2, "esperto"), "ding"], [wt(2, "cabeca"), "voa"], [wt(2, "raiz"), "pop"], [wt(2, "folhas"), "tique"], [wt(2, "vertice"), "pop"], [wt(2, "galho", 1), "pop"], [wt(2, "folha", 1), "pop"]]; },
  draw(t) {
    const tEs = wt(2, "esperto"), tCb = wt(2, "cabeca"), tRz = wt(2, "raiz"), tGa = wt(2, "galhos"), tFo = wt(2, "folhas"), tV = wt(2, "vertice"), tPe = wt(2, "pergunta"), tG1 = wt(2, "galho", 1), tF1 = wt(2, "folha", 1), tDe = wt(2, "decisao", 1);
    const cam = camAt(t, [[INI[2], 960, 540, .9], [tV - .3, 960, 520, .86]]);
    fundoFabrica(t, cam);
    // árvore desenhada (vira de cabeça para baixo)
    const giro = EASE.mola(seg(t, tCb - .1, tCb + 1));
    const k = seg(t, tEs - .1, tEs + .5);
    g.save(); g.translate(960, 520); g.rotate(Math.PI * (1 - giro)); const encolhe = 1 - .4 * Math.sin(Math.PI * cl(giro)); g.scale(encolhe, encolhe); g.translate(-960, -520);
    g.globalAlpha *= k; SEM_ROTULO = giro < .98;
    maquina(t, { funil: 0, R: 1, E: 1, D: 1, rot: seg(t, tG1 - .1, tG1 + .3), obj: i => seg(t, tF1 + i * .08, tF1 + .3 + i * .08), cx: 1,
      luzP: id => pisca(t, tV, tPe + 1) + (id === "R" ? pisca(t, tRz, tGa) : 0), luzC: () => pisca(t, tFo, tV - .1) + pisca(t, tF1, tDe + 1), luzCano: () => pisca(t, tGa, tFo) + pisca(t, tG1, tF1) });
    SEM_ROTULO = false; g.restore();
    tela();
    palavraMascara("ÁRVORE DE DECISÃO", 960, 190, seg(t, tEs, tEs + .6) * (1 - seg(t, tV - .3, tV)), 72);
    pilula("RAIZ ⬆ em cima", 1700, 230, seg(t, tRz - .05, tRz + .3) * (1 - seg(t, tV - .3, tV)), YEL, 30);
    pilula("vértice de dentro = PERGUNTA", 960, 135, seg(t, tPe - .05, tPe + .3), "#fff", 38);
    pilula("galho = RESPOSTA", 300, 360, seg(t, tG1 - .05, tG1 + .3), "#93c5fd", 32);
    pilula("folha = DECISÃO", 1640, 360, seg(t, tF1 - .05, tF1 + .3), YEL, 32);
  } };

/* ================= cena 3 — CONDIÇÃO e CLASSIFICAÇÃO ================= */
CENAS[3] = { chip: "CONDIÇÃO",
  sons() { return [[wt(3, "condicao"), "ding"], [wt(3, "classificacao"), "ding"]]; },
  draw(t) {
    const tC = wt(3, "condicao"), tF = wt(3, "final"), tCl = wt(3, "classificacao");
    const cam = camAt(t, [[INI[3], 960, 470, .74], [tC - .3, 960, 430, .74], [tF - .3, 960, 450, .74]]);
    fundoFabrica(t, cam);
    maquina(t, { funil: 0, luzP: () => pisca(t, tC, tF - .2), luzC: () => seg(t, tF - .1, tF + .3) });
    tela();
    palavraMascara("CONDIÇÃO", 960, 140, seg(t, tC - .1, tC + .5) * (1 - seg(t, tF - .3, tF)), 118, "a pergunta de sim ou não");
    palavraMascara("CLASSIFICAÇÃO", 900, 150, seg(t, tCl - .1, tCl + .5), 96, "a decisão final, na folha");
  } };

/* ================= cena 4 — MONTANDO A MÁQUINA: a raiz ================= */
CENAS[4] = { chip: "A MÁQUINA",
  sons() { return [[wt(4, "maquina"), "voa"], [wt(4, "raiz"), "pop"], [wt(4, "eletronico"), "ding"], [wt(4, "sim"), "voa"], [wt(4, "nao"), "voa"]]; },
  draw(t) {
    const tM = wt(4, "maquina"), tRz = wt(4, "raiz"), tEl = wt(4, "eletronico"), tS = wt(4, "sim"), tN = wt(4, "nao");
    const cam = camAt(t, [[INI[4], 960, 520, .88], [tRz - .3, 960, 480, .9], [tN + .4, 960, 520, .88]]);
    fundoFabrica(t, cam);
    maquina(t, { funil: seg(t, tM - .15, tM + .35), R: seg(t, tRz - .1, tRz + .4), E: 0, D: 0, canoR: seg(t, tS - .1, tN + .4), canoE: 0, canoD: 0, rot: 1, cx: seg(t, tM + .2, tM + .8), obj: () => 0,
      luzP: id => id === "R" ? pisca(t, tEl, tS) : 0, luzCano: i => i === 0 ? pisca(t, tS, tN) : i === 1 ? pisca(t, tN, tN + .8) : 0 });
    rafa(95, 790, .5, [[INI[4], "curiosa"], [tS - .05, "surpresa"], [tN + .3, "animada"]], t);
    // bolinha de teste: desce para o lado falado
    const kb = seg(t, tS - .1, tS + .6), kn = seg(t, tN - .1, tN + .6);
    // bolinhas pulando para dentro do funil quando ela diz "máquina de bolinhas"
    for (let i = 0; i < 3; i++) { const q = seg(t, tM + .1 + i * .18, tM + .6 + i * .18); if (q > 0 && q < 1) bolinha(lerp(700 + i * 260, 960 - 50 + i * 50, q), 120 - Math.sin(Math.PI * q) * 160 + (1 - q) * 40, t); }
    if (kb > 0 && kb < 1) bolinha(lerp(960, 680, eio(kb)), lerp(300, 470, eio(kb)), t);
    if (kn > 0 && kn < 1) bolinha(lerp(960, 1240, eio(kn)), lerp(300, 470, eio(kn)), t);
    tela();
    pilula("caixinhas vazias = as decisões", 960, 620, seg(t, tM + .4, tM + .8) * (1 - seg(t, tRz - .2, tRz)), "#fff", 30);
  } };

/* ================= cena 5 — LADO DO SIM ================= */
CENAS[5] = { chip: "LADO DO SIM",
  sons() { return [[wt(5, "tela"), "pop"], [wt(5, "monitor"), "ding"], [wt(5, "teclado"), "ding"]]; },
  draw(t) {
    const tT = wt(5, "tela"), tMo = wt(5, "monitor"), tTe = wt(5, "teclado");
    const cam = camAt(t, [[INI[5], 960, 520, .88], [tT - .3, 620, 600, 1.1]]);
    fundoFabrica(t, cam);
    maquina(t, { E: seg(t, tT - .2, tT + .3), D: 0, canoE: seg(t, tT, tTe), canoD: 0, obj: i => i === 0 ? seg(t, tMo - .05, tMo + .4) : i === 1 ? seg(t, tTe - .05, tTe + .4) : 0,
      luzP: id => id === "E" ? pisca(t, tT, tMo) : 0, luzC: i => i === 0 ? pisca(t, tMo, tTe) : i === 1 ? pisca(t, tTe, tTe + 1) : 0 });
    rafa(130, 790, .5, [[INI[5], "foco"], [tMo - .05, "feliz"], [tTe - .05, "animada"]], t);
    tela();
  } };

/* ================= cena 6 — LADO DO NÃO ================= */
CENAS[6] = { chip: "LADO DO NÃO",
  sons() { return [[wt(6, "escrever"), "pop"], [wt(6, "lapis"), "ding"], [wt(6, "cadeira"), "ding"]]; },
  draw(t) {
    const tE = wt(6, "escrever"), tL = wt(6, "lapis"), tC = wt(6, "cadeira");
    const cam = camAt(t, [[INI[6], 620, 600, 1.05], [tE - .5, 1300, 600, 1.1], [FIMC[6] - .4, 960, 520, .88]]);
    fundoFabrica(t, cam);
    maquina(t, { D: seg(t, tE - .3, tE + .2), canoD: seg(t, tE, tC), obj: i => i < 2 ? 1 : i === 2 ? seg(t, tL - .05, tL + .4) : seg(t, tC - .05, tC + .4),
      luzP: id => id === "D" ? pisca(t, tE, tL) : 0, luzC: i => i === 2 ? pisca(t, tL, tC) : i === 3 ? pisca(t, tC, tC + 1) : 0 });
    virado(1860, () => julia(1860, 790, .5, [[INI[6], "explicando"], [tL - .05, "feliz"], [tC - .05, "animada"]], t));
    tela();
  } };

/* ================= cena 7 — O RAFA TESTA ================= */
CENAS[7] = { chip: "USAR A ÁRVORE",
  sons() { return [[wt(7, "raiz"), "pop"], [wt(7, "testou"), "click"], [wt(7, "Sim"), "voa"], [wt(7, "Nao"), "voa"], [wt(7, "teclado"), "ding"], [wt(7, "Acertou"), "festa"]]; },
  draw(t) {
    const tRz = wt(7, "raiz"), tTe = wt(7, "testou"), tS = wt(7, "Sim"), tN = wt(7, "Nao"), tTc = wt(7, "teclado"), tA = wt(7, "Acertou");
    const pos = tt => tt < tS ? CAM_TECLADO[0] : tt < tN ? caminho(CAM_TECLADO.slice(0, 2), seg(tt, tS, tS + .7)) : caminho(CAM_TECLADO.slice(1), seg(tt, tN, tTc - .05));
    const [bx, by] = pos(t);
    const cam = camAt(t, [[INI[7], 960, 520, .9], [tTe, 960, 460, .95], [tS + .2, 640, 470, 1.08], [tN + .2, 760, 560, 1.05], [tA + .3, 960, 540, .9]]);
    fundoFabrica(t, cam);
    maquina(t, { luzP: id => id === "R" ? pisca(t, tRz, tS + .3) : id === "E" ? pisca(t, tS + .5, tN + .3) : 0, luzCano: i => i === 0 ? pisca(t, tS, tN) : i === 3 ? pisca(t, tN, tTc + .5) : 0, luzC: i => i === 1 ? seg(t, tTc - .1, tTc + .2) : 0 });
    if (t >= tTe - .2 && t < tTc) comRastro(t, pos, (x, y) => bolinha(x, y, t));
    rafa(150, 720, .55, [[INI[7], "foco"], [tS - .05, "surpresa"], [tTc - .05, "feliz"], [tA, "orgulhosa"]], t);
    visto(900, CY - 60, 44, seg(t, tTc, tTc + .3));
    tela();
    pilula("raiz → galho da resposta → folha", 1480, 175, seg(t, tRz - .05, tRz + .3) * (1 - seg(t, tTe - .2, tTe)), YEL, 32);
    pilula("2 perguntas", 1560, 175, seg(t, tA - .05, tA + .3), YEL, 40);
    confete(t, tA, 780, 700);
  } };

/* ================= cena 8 — AS CONTAS: folhas e profundidade ================= */
CENAS[8] = { chip: "AS CONTAS",
  sons() { const s = [[wt(8, "folhas"), "pop"], [wt(8, "Quatro"), "ding"], [wt(8, "Duas"), "ding"], [wt(8, "profundidade"), "ding"]]; for (let i = 0; i < 4; i++) s.push([wt(8, "Quatro") - .8 + i * .2, "tique"]); return s; },
  draw(t) {
    const tFo = wt(8, "folhas"), tQ = wt(8, "Quatro"), tP = wt(8, "perguntas"), tD = wt(8, "Duas"), tPr = wt(8, "profundidade");
    const cam = camAt(t, [[INI[8], 960, 540, .88], [tFo - .3, 960, 640, .95], [tP - .3, 900, 520, .85]]);
    fundoFabrica(t, cam);
    maquina(t, { luzC: i => seg(t, tQ - .8 + i * .2, tQ - .7 + i * .2) * (1 - seg(t, tP - .3, tP)), luzP: id => pisca(t, tD, tPr + 1.5) * (id !== "D" ? 1 : .5) });
    // números nas caixinhas
    CX.forEach(([x], i) => { const k = seg(t, tQ - .8 + i * .2, tQ - .6 + i * .2) * (1 - seg(t, tP - .3, tP)); if (k > 0) { const z = back(k); g.save(); g.translate(x + 90, CY - 70); g.scale(z, z); g.fillStyle = "#f97316"; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); txt(String(i + 1), 0, 2, 36, 900, "#fff"); g.restore(); } });
    virado(1840, () => julia(1840, 790, .5, [[INI[8], "explicando"], [tQ - .05, "surpresa"], [tPr - .05, "orgulhosa"]], t));
    // régua dos andares
    const kr = seg(t, tD - .1, tD + .4); if (kr > 0) { g.save(); g.globalAlpha *= kr; [[PT.R[1], "1"], [PT.E[1], "2"]].forEach(([y, s]) => { g.fillStyle = "#1e293b"; g.strokeStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.arc(120, y, 44, 0, 7); g.fill(); g.stroke(); txt(s, 120, y + 3, 48, 900, YEL); }); g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(120, PT.R[1] + 44); g.lineTo(120, PT.E[1] - 44); g.stroke(); g.restore(); }
    tela();
    pilula("FOLHAS: 4", 1640, 180, seg(t, tQ - .05, tQ + .3), YEL, 40);
    pilula("perguntas até decidir: 2", 1500, 270, seg(t, tD - .05, tD + .3), "#fff", 32);
    palavraMascara("PROFUNDIDADE = 2", 960, 900 - 40, seg(t, tPr - .1, tPr + .5), 64);
  } };

/* ================= cena 9 — DOBRA A CADA NÍVEL (júri 20/12: árvore GRANDE, número enorme, Rafa) ================= */
/** árvore que cresce nível por nível: kv[lv] = 0..1 de cada nível; o último nível visível é de folhas (bolas amarelas), os de cima viram perguntas */
function arvoreCresce(cx, y0, W, H, kv, t, luz) {
  const n = kv.length - 1;
  for (let lv = 0; lv <= n; lv++) { const m = 2 ** lv, k = kv[lv]; if (k <= 0) continue;
    for (let j = 0; j < m; j++) { const px = cx - W / 2 + (j + .5) * W / m, py = y0 + lv * H;
      if (lv > 0) { const ppx = cx - W / 2 + (Math.floor(j / 2) + .5) * W / (m / 2), ppy = py - H; g.save(); g.lineCap = "round"; g.strokeStyle = NAVY; g.lineWidth = 18; g.beginPath(); g.moveTo(ppx, ppy + 34); g.lineTo(lerp(ppx, px, eio(k)), lerp(ppy + 34, py - 30, eio(k))); g.stroke(); g.strokeStyle = j % 2 ? "#fca5a5" : "#86efac"; g.lineWidth = 10; g.stroke(); g.restore(); }
      const kn = seg(k, .55, 1); if (kn <= 0) continue; const z = back(kn); const pergunta = lv < n && kv[lv + 1] > .5;
      g.save(); g.translate(px, py); g.scale(z, z);
      if (pergunta) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-38, -32, 76, 64, 14); g.fill(); g.stroke(); txt("?", 0, 3, 44, 900, "#7c3aed"); }
      else { const r = Math.min(40, W / m * .3); if (luz > 0) brilho(0, 0, r * 2.2, luz, t); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, Math.sin(t * 4 + j) * 3, r, 0, 7); g.fill(); g.stroke(); }
      g.restore(); } }
}
CENAS[9] = { chip: "DOBRA!",
  sons() { return [[wt(9, "surpresa"), "misterio"], [wt(9, "dobrar"), "ding"], [wt(9, "Uma"), "pop"], [wt(9, "Duas", 0), "pop"], [wt(9, "Tres"), "pop"], [wt(9, "oito"), "festa"]]; },
  draw(t) {
    const tSu = wt(9, "surpresa"), tDo = wt(9, "dobrar"), tU = wt(9, "Uma"), tD2 = wt(9, "duas", 0), tDp = wt(9, "Duas", 1), tQ = wt(9, "quatro"), tT = wt(9, "Tres"), tO = wt(9, "oito");
    const cam = camAt(t, [[INI[9], 960, 540, 1.04], [tU - .3, 960, 540, 1], [tO + .5, 960, 560, .97]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const kv = [seg(t, tDo + .2, tDo + .7), seg(t, tU - .1, tD2 + .1), seg(t, tDp - .1, tQ + .1), seg(t, tT - .1, tO + .1)];
    arvoreCresce(860, 280, 1080, 165, kv, t, seg(t, tO - .1, tO + .3));
    // contador enorme (⅓ da altura): quantas folhas agora
    const n = kv[3] > .5 ? 8 : kv[2] > .5 ? 4 : kv[1] > .5 ? 2 : 0, tm = n === 8 ? tO : n === 4 ? tQ : tD2;
    if (n) { const z = 1 + .25 * Math.sin(Math.PI * seg(t, tm - .05, tm + .3)); g.save(); g.translate(1640, 500); g.scale(z, z); txtC(String(n), 0, 0, 300, YEL); txt("folhas", 0, 190, 54, 900, NAVY); g.restore();
      const np = n === 8 ? 3 : n === 4 ? 2 : 1; pilula(np + (np > 1 ? " perguntas" : " pergunta"), 1640, 250, 1, "#fff", 38); }
    holofote(1640, 500, 260, seg(t, tO - .1, tO + .3) * (1 - seg(t, FIMC[9] - .6, FIMC[9] - .2)) * .45);
    rafa(150, 860, .5, [[INI[9], "curiosa"], [tDo - .05, "surpresa"], [tO - .05, "animada"]], t);
    tela(); palavraMascara("CADA NÍVEL: NO MÁXIMO, DOBRA", 860, 160, seg(t, tDo - .2, tDo + .5), 54);
    const kz = seg(t, tSu - .1, tSu + .3) * (1 - seg(t, tDo - .3, tDo)); if (kz > 0) { const z = back(kz); g.save(); g.translate(960, 500); g.scale(z, z); emoji("🎁", 0, 0, 220); g.restore(); }
  } };

/* ================= cena 10 — BOA PERGUNTA × PERGUNTA RUIM ================= */
CENAS[10] = { chip: "BOA PERGUNTA",
  sons() { return [[wt(10, "cuidado"), "alerta"], [wt(10, "boa"), "ding"], [wt(10, "divide"), "pop"], [wt(10, "legal"), "sumiu"], [wt(10, "perdida"), "zum"]]; },
  draw(t) {
    const tCu = wt(10, "cuidado"), tB = wt(10, "boa"), tCl = wt(10, "clara"), tDv = wt(10, "divide"), tL = wt(10, "legal"), tRu = wt(10, "ruim"), tPe = wt(10, "perdida");
    const cam = camAt(t, [[INI[10], 960, 520, .96], [tL - .3, 990, 520, .97]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(520, 470, 680, 560, seg(t, tB - .1, tB + .4), -.02, () => {
      txt("✅ BOA PERGUNTA", 0, -230, 44, 900, "#15803d");
      porta(0, -110, "TEM TELA?", 1, .45 * pisca(t, tCl, tDv + 1), t);
      g.save(); g.translate(0, 0); const kd = seg(t, tDv - .1, tDv + .6); g.lineCap = "round"; g.lineWidth = 14; g.strokeStyle = "#86efac"; g.beginPath(); g.moveTo(-90, -40); g.lineTo(-90 - 120 * eio(kd), -40 + 140 * eio(kd)); g.stroke(); g.strokeStyle = "#fca5a5"; g.beginPath(); g.moveTo(90, -40); g.lineTo(90 + 120 * eio(kd), -40 + 140 * eio(kd)); g.stroke();
      if (kd > .6) { emoji("🖥️", -210, 150, 60); emoji("⌨️", 210, 150, 60); } g.restore();
      pilula("resposta clara", -150, 240, seg(t, tCl - .05, tCl + .3), YEL, 26); pilula("divide as opções", 150, 240, seg(t, tDv - .05, tDv + .3), YEL, 26); });
    const kR = seg(t, tL - .15, tL + .3);
    cartaoBranco(1380, 470, 680, 560, kR, .02, () => {
      txt("❌ PERGUNTA RUIM", 0, -230, 44, 900, "#b91c1c");
      g.save(); const tr = seg(t, tRu, tRu + .3) * Math.sin(t * 40) * 6; g.translate(tr, 0); porta(0, -110, "ELE É LEGAL?", 1, 0, t, true); g.restore();
      // a bolinha perdida, rodando sem saber para onde ir
      const kp = seg(t, tRu, tPe + .5); if (kp > 0) { const a = t * 5; bolinha(Math.cos(a) * 80 * kp, 70 + Math.sin(a * 1.3) * 30 * kp, t); }
      pilula("cada um responde de um jeito", 0, 240, seg(t, tRu + .3, tRu + .7), "#fecaca", 26, "#7f1d1d"); });
    virado(1830, () => rafa(1830, 880, .42, [[INI[10], "foco"], [tB - .05, "feliz"], [tRu - .05, "confusa"]], t));
    tela(); palavra("CUIDADO COM AS PERGUNTAS!", 960, 470, seg(t, tCu - .1, tCu + .3) * (1 - seg(t, tB - .3, tB)), 70);
  } };

/* ================= cena 11 — NO EDITOR DE BLOCOS ================= */
const GAV = [["🔁", "Repetir", "#5ba55b"], ["❓", "Se", "#5b80a5"], ["🔤", "Texto", "#4f9a4a"], ["📦", "Variáveis", "#b8467a"]];
CENAS[11] = { chip: "NO EDITOR",
  sons() { return [[wt(11, "editor"), "whoosh"], [wt(11, "eletronico"), "click"], [wt(11, "tela"), "click"], [wt(11, "Monitor"), "click"], [wt(11, "Teclado"), "click"], [wt(11, "escrever"), "click"], [wt(11, "Lapis"), "click"], [wt(11, "Cadeira"), "click"], [wt(11, "rode"), "click"], [wt(11, "aparece"), "ding"]]; },
  draw(t) {
    const tEd = wt(11, "editor"), tEl = wt(11, "eletronico"), tT = wt(11, "tela"), tMo = wt(11, "Monitor"), tTe = wt(11, "Teclado"), tSn = wt(11, "Senao", 0), tEs = wt(11, "escrever"), tLa = wt(11, "Lapis"), tCa = wt(11, "Cadeira"), tV = wt(11, "verdadeiro"), tF = wt(11, "falso"), tRo = wt(11, "rode"), tAp = wt(11, "aparece");
    const cam = camAt(t, [[INI[11], 960, 540, .97], [tRo - .4, 975, 545, .97]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1480, 800, GAV, 1, seg(t, tEd, tEd + .4), t);
    const kSe = seg(t, tEd + .2, tEd + .7), x0 = 340, Y = i => 200 + i * 72; // júri 20/12: o "senão" de fora fica EMBAIXO do "se" de fora
    const bri = (a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
    bloco(x0, Y(0), ["se", { s: "eletronico", tipo: "var", brilho: bri(tEl, tT) }], kSe, t, { cor: "#5b80a5" });
    bloco(x0 + 50, Y(1), ["se", { s: "tela", tipo: "var", brilho: bri(tT, tMo) }], seg(t, tEl, tEl + .4), t, { cor: "#5b80a5" });
    bloco(x0 + 100, Y(2), ["mostrar na tela", { s: "“Monitor”", brilho: bri(tMo, tTe) }], seg(t, tMo - .1, tMo + .3), t, { cor: COR_BLOCO.mostrar });
    bloco(x0 + 50, Y(3), ["senão"], seg(t, tTe - .4, tTe), t, { cor: "#5b80a5" });
    bloco(x0 + 100, Y(4), ["mostrar na tela", { s: "“Teclado”", brilho: bri(tTe, tSn) }], seg(t, tTe - .1, tTe + .3), t, { cor: COR_BLOCO.mostrar });
    bloco(x0, Y(5), ["senão"], seg(t, tSn - .1, tSn + .3), t, { cor: "#5b80a5" });
    bloco(x0 + 50, Y(6), ["se", { s: "escreve", tipo: "var", brilho: bri(tEs, tLa) }], seg(t, tEs - .1, tEs + .3), t, { cor: "#5b80a5" });
    bloco(x0 + 100, Y(7), ["mostrar na tela", { s: "“Lápis”", brilho: bri(tLa, tCa) }], seg(t, tLa - .1, tLa + .3), t, { cor: COR_BLOCO.mostrar });
    bloco(x0 + 50, Y(8), ["senão"], seg(t, tCa - .4, tCa), t, { cor: "#5b80a5" });
    bloco(x0 + 100, Y(9), ["mostrar na tela", { s: "“Cadeira”", brilho: bri(tCa, tV) }], seg(t, tCa - .1, tCa + .3), t, { cor: COR_BLOCO.mostrar });
    // variáveis (texto escuro, legível) e o botão, à direita, fora da janela
    botaoRodar(1700, 210, seg(t, tRo - .1, tRo + .3), t);
    pilula("eletronico = verdadeiro", 1720, 300, seg(t, tV - .1, tV + .3), "#bbf7d0", 22, "#14532d");
    pilula("tela = falso", 1720, 368, seg(t, tF - .1, tF + .3), "#fecaca", 22, "#7f1d1d");
    telaSaida(1560, 420, 330, 190, ["Teclado"], seg(t, tAp - .1, tAp + .4), t);
    rafa(1725, 905, .4, [[INI[11], "foco"], [tTe - .05, "pensando"], [tAp - .05, "feliz"]], t);
    // o caminho que o programa seguiu acende
    const kc = seg(t, tRo, tAp); if (kc > 0) { g.save(); g.strokeStyle = `rgba(253,224,71,${.8 * kc})`; g.lineWidth = 8; g.setLineDash([16, 10]); g.lineDashOffset = -t * 60; rr(x0 - 16, Y(0) - 22, 640, 70 + (Y(4) - Y(0)) * cl(kc * 1.2), 18); g.stroke(); g.restore(); }
    tela(); palavra("SE, SENÃO", 960, 470, seg(t, INI[11] + .1, INI[11] + .5) * (1 - seg(t, tEd + .1, tEd + .4)), 90);
  } };

/* ================= cena 12 — ÁRVORES NA IA ================= */
CENAS[12] = { chip: "IA",
  sons() { return [[wt(12, "IA"), "ding"], [wt(12, "Artificial"), "pop"], [wt(12, "aprendem"), "voa"], [wt(12, "exemplos"), "pop"]]; },
  draw(t) {
    const tIA = wt(12, "IA"), tAr = wt(12, "Artificial"), tPr = wt(12, "programas"), tAp = wt(12, "aprendem"), tAl = wt(12, "alguns"), tEx = wt(12, "exemplos");
    const cam = camAt(t, pullback(tPr - .2, 1.4, [960, 420, 1.25], [960, 540, 1], INI[12]));
    telaGrandeFundo(t, cam, "#eef2f8");
    palavraMascara("IA", 960, 200, seg(t, tIA - .1, tIA + .4) * (1 - seg(t, tAr - .3, tAr)), 160);
    termoIngles("Artificial Intelligence", "inteligência artificial", "programas que aprendem a decidir", 960, 420, seg(t, tAr - .1, tAr + .4) * (1 - seg(t, tAp - .4, tAp - .05)));
    // exemplos entram numa máquina que monta a árvore sozinha
    const kM = seg(t, tAp - .1, tAp + .4); if (kM > 0) {
      cartaoBranco(520, 560, 520, 520, kM, -.02, () => { txt("exemplos", 0, -210, 38, 900, NAVY); [["🍎", "vermelha · redonda"], ["🍌", "amarela · comprida"], ["🍋", "amarela · redonda"]].forEach(([e, s], i) => { const ke = seg(t, tEx - .2 + i * .25, tEx + .1 + i * .25); g.save(); g.translate(400 * eio(ke), 0); g.globalAlpha *= 1 - .6 * ke; emoji(e, -170, -100 + i * 120, 70); txt(s, 20, -100 + i * 120, 28, 800, "#475569"); g.restore(); }); });
      cartaoBranco(1300, 560, 620, 520, seg(t, tAl - .1, tAl + .4), .02, () => { txt("🤖 a IA monta a árvore", 0, -210, 36, 900, NAVY);
        const kA = seg(t, tEx, tEx + 1.4); porta(0, -100, "É AMARELA?", seg(kA, 0, .3), 0, t);
        g.lineWidth = 10; g.lineCap = "round"; g.strokeStyle = "#86efac"; g.beginPath(); g.moveTo(-90, -40); g.lineTo(-90 - 100 * eio(seg(kA, .3, .6)), -40 + 110 * eio(seg(kA, .3, .6))); g.stroke(); g.strokeStyle = "#fca5a5"; g.beginPath(); g.moveTo(90, -40); g.lineTo(90 + 100 * eio(seg(kA, .3, .6)), -40 + 110 * eio(seg(kA, .3, .6))); g.stroke();
        if (kA > .6) { emoji("🍌 🍋", -190, 120, 54); emoji("🍎", 190, 120, 60); } }); }
    virado(1810, () => rafa(1810, 880, .45, [[INI[12], "curiosa"], [tAp - .05, "surpresa"], [tEx + 1, "feliz"]], t));
    tela();
  } };

/* ================= cena 13 — VITÓRIA ================= */
CENAS[13] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "duas"), "pop"], [wt(13, "acertou"), "ding"], [wt(13, "aplaudiu"), "festa"], [wt(13, "cumprida"), "festa"]]; },
  draw(t) {
    const tD = wt(13, "duas"), tAc = wt(13, "acertou"), tAp = wt(13, "aplaudiu"), tCu = wt(13, "cumprida");
    const cam = camAt(t, [[INI[13], 1100, 500, 1.15], [tAc - .3, 1240, 470, 1.3], [tAp - .4, 960, 540, 1]]);
    patio(t, cam);
    julia(620, 720, .66, [[INI[13], "pensando"], [tAc, "surpresa"], [tAp, "feliz"]], t);
    rafa(1240, 720, .66, [[INI[13], "foco"], [tAc - .05, "animada"], [tCu - .05, "orgulhosa"]], t);
    balao("é eletrônico?", 1240, 250, seg(t, tD - .1, tD + .2) * (1 - seg(t, tD + .8, tD + 1)), -1);
    balao("é o teclado!", 1240, 250, seg(t, tAc - .1, tAc + .2) * (1 - seg(t, tCu - .3, tCu)), -1);
    [[260, "#fb7185"], [1640, "#38bdf8"], [1800, "#facc15"]].forEach(([x, c], i) => { if (t < tAp - .3) return; pers({ camisa: c, cabelo: "#2b1a10", tipo: i % 2 ? "longo" : "curto", pele: ["#e0ac7e", "#8d5a3b", "#f1c7a0"][i], calca: "#334155" }, x, 740, .5, [[tAp - .3, "feliz"]], t); });
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 76); confete(t, tCu, 960, 240);
  } };

/* ================= cena 14 — ONDE EU USO ISSO? ================= */
CENAS[14] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "telefone"), "pop"], [wt(14, "triagem"), "pop"], [wt(14, "prioridade"), "ding"], [wt(14, "filtros"), "pop"], [wt(14, "preco"), "click"], [wt(14, "tamanho"), "click"], [wt(14, "cor", 1), "click"]]; },
  draw(t) {
    const tUm = wt(14, "um"), tDois = wt(14, "dois"), tTe = wt(14, "telefone"), tTr = wt(14, "triagem"), tFe = wt(14, "febre"), tTd = wt(14, "tres"), tPr = wt(14, "prioridade"), tFi = wt(14, "filtros"), tPc = wt(14, "preco");
    const cam = camAt(t, [[INI[14], 960, 540, 1.04], [tTe - .3, 560, 520, 1.08], [tTr - 1, 600, 520, 1.08], [tTr - .3, 960, 520, 1.08], [tFi - 1, 980, 520, 1.08], [tFi - .3, 1360, 520, 1.08], [FIMC[14] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 500, 440, 560, seg(t, tTe - .1, tTe + .4), -.02, () => { txt("📞 atendimento", 0, -235, 32, 900, NAVY);
      [["Digite 1: boleto", 0, tUm], ["↳ 1: 2ª via", 44, tUm + .4], ["↳ 2: pagar", 44, tUm + .6], ["Digite 2: atendente", 0, tDois]].forEach(([s, dx, q], i) => { const k = seg(t, q - .1, q + .2); if (k > .5 && i % 3 === 0) { g.fillStyle = "#fef9c3"; rr(-195, -182 + i * 72, 390, 60, 14); g.fill(); } txt(s, -180 + dx, -150 + i * 72, 30, 800, NAVY, "left"); }); });
    cartaoBranco(960, 500, 440, 560, seg(t, tTr - .1, tTr + .4), .02, () => { txt("🏥 triagem", 0, -235, 32, 900, NAVY);
      porta(0, -130, "TEM FEBRE?", seg(t, tFe - .1, tFe + .3), pisca(t, tFe, tTd), t);
      g.save(); g.lineCap = "round"; g.strokeStyle = "#86efac"; g.lineWidth = 12; g.beginPath(); g.moveTo(-60, -78); g.lineTo(-60, -78 + 50 * eio(seg(t, tTd - .3, tTd))); g.stroke(); g.translate(0, 10); g.scale(.78, .78); porta(0, 0, "MAIS DE 3 DIAS?", seg(t, tTd - .1, tTd + .3), pisca(t, tTd, tPr), t); g.restore();
      const kc = seg(t, tPr - .1, tPr + .4); [["#ef4444", -130], ["#facc15", 0], ["#22c55e", 130]].forEach(([c, x], i) => { const z = back(seg(kc, i * .2, i * .2 + .5)); if (z <= 0) return; g.save(); g.translate(x, 150); g.scale(z, z); g.fillStyle = c; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.stroke(); g.restore(); });
      txt("cor de prioridade", 0, 240, 26, 800, "#475569"); });
    cartaoBranco(1440, 500, 440, 560, seg(t, tFi - .1, tFi + .4), -.02, () => { txt("🛒 filtros da loja", 0, -235, 32, 900, NAVY);
      [["💰 preço", tPc, "#22c55e"], ["📏 tamanho", wt(14, "tamanho"), "#3b82f6"], ["🎨 cor", wt(14, "cor", 1), "#f97316"]].forEach(([s, q, c], i) => { const k = seg(t, q - .1, q + .2), z = 1 + .08 * Math.sin(Math.PI * seg(t, q - .1, q + .4)); g.save(); g.translate(0, -110 + i * 110); g.scale(z, z); if (k > 0) brilho(0, 0, 200, k * .6, t); g.fillStyle = k > .5 ? c : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-170, -40, 340, 80, 40); g.fill(); g.stroke(); txt(s, 0, 2, 34, 900, k > .5 ? "#fff" : NAVY); g.restore(); }); });
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[14] + .1, INI[14] + .5) * (1 - seg(t, tTe - .4, tTe)), 76);
  } };

/* ================= cena 15 — CARTÃO FINAL ================= */
CENAS[15] = { chip: "",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[15], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    patio(t, cam);
    rafa(600, 720, .66, [[INI[15], "feliz"]], t); julia(1350, 720, .64, [[INI[15], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[15] + .1, INI[15] + .5), 76);
    const kf = eout(seg(t, INI[15] + .3, INI[15] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 9: "wipe", 13: "cortina", 14: "iris", 15: "wipe" });
iniciarVideo(CENAS);
