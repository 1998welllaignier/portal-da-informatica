/* ============================================================================
   7º ano · Missão 2 · LISTAS NO PROGRAMA: A BARRACA DA TURMA! — animação em código (20/12/2026)
   MUNDO DO VÍDEO: a barraca de frutas da festa da escola. A lista é a fileira de cestas, uma do
   lado da outra, cada uma com o seu número (a posição). Os blocos do editor mexem nas cestas: criar,
   pegar pelo número, contar, pôr no fim e percorrer, e o cardápio vai aparecendo no quadro.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v2).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const COR = { lista: "#c4502f", mostrar: COR_BLOCO.mostrar, repita: "#5ba55b", variavel: COR_BLOCO.variavel };
const GAV = [["🔁", "Repetir", COR.repita], ["❓", "Se", "#5b80a5"], ["🔤", "Texto", "#4f9a4a"], ["📦", "Variáveis", COR.variavel], ["📝", "Listas", COR.lista]];
function blocoC(x, y, partes, hIn, k, t, cor, brilhoK) {
  if (k <= 0) return; const w = Math.max(blocoLargura(partes), 300), e = EASE.mola ? EASE.mola(cl(k)) : back(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3);
  if (brilhoK > 0) brilho(w / 2, (BL_H + hIn) / 2, w * .7, brilhoK, t);
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(14, 0); g.lineTo(w - 14, 0); g.quadraticCurveTo(w, 0, w, 14); g.lineTo(w, BL_H - 14); g.quadraticCurveTo(w, BL_H, w - 14, BL_H); g.lineTo(40, BL_H); g.lineTo(40, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn + 44); g.lineTo(14, BL_H + hIn + 44); g.quadraticCurveTo(0, BL_H + hIn + 44, 0, BL_H + hIn + 30); g.lineTo(0, 14); g.quadraticCurveTo(0, 0, 14, 0); g.closePath(); g.fill(); g.stroke();
  let xx = 28; g.font = `800 ${BL_F}px ${F}`; partes.forEach(p => { if (typeof p === "string") { txt(p, xx, BL_H / 2 + 2, BL_F, 800, "#fff", "left"); xx += g.measureText(p).width + 18; g.font = `800 ${BL_F}px ${F}`; } else { const ww = g.measureText(p.s).width + 52; g.fillStyle = p.tipo === "var" ? "rgba(0,0,0,.22)" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(xx, 13, ww, BL_H - 26, (BL_H - 26) / 2); g.fill(); g.stroke(); txt(p.s, xx + ww / 2, BL_H / 2 + 2, BL_F - 2, 800, p.tipo === "var" ? "#fff" : NAVY); g.font = `800 ${BL_F}px ${F}`; xx += ww + 18; } });
  g.restore();
}
/* ---------------- as frutas (caju e açaí desenhados: não têm emoji) ---------------- */
function fruta(nome, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  if (nome === "maçã") emoji("🍎", 0, 0, 80); else if (nome === "uva") emoji("🍇", 0, 0, 80); else if (nome === "banana") emoji("🍌", 0, 0, 80);
  else if (nome === "caju") { g.fillStyle = "#ef4444"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 8, 26, 32, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fbbf24"; g.beginPath(); g.ellipse(-8, 0, 10, 22, 0, 0, 7); g.fill(); g.fillStyle = "#a8a29e"; g.beginPath(); g.ellipse(4, -36, 20, 13, -.4, 0, 7); g.fill(); g.stroke(); }
  else if (nome === "açaí") { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(-34, -4); g.lineTo(34, -4); g.lineTo(24, 30); g.lineTo(-24, 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#6b21a8"; g.beginPath(); g.ellipse(0, -6, 34, 14, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#c084fc"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-18 + i * 12, -10, 4, 0, 7); g.fill(); } }
  g.restore(); }
const FR = ["maçã", "uva", "caju", "açaí", "banana"];
/** a fileira de cestas: n cestas (ks[i] = aparece), luz[i], numeros (mostra o nº da posição), x0 e passo */
function cestas(t, o) {
  const n = o.n || 4, x0 = o.x0 || 420, dx = o.dx || 250, y = o.y || 560;
  for (let i = 0; i < n; i++) { const k = o.ks ? o.ks(i) : 1; if (k <= 0) continue; const x = x0 + i * dx, z = back(cl(k)), l = o.luz ? o.luz(i) : 0;
    g.save(); g.translate(x, y); g.scale(z, z); if (l > 0) brilho(0, 0, 130, l, t);
    // a cesta
    g.fillStyle = l > .5 ? "#fde68a" : "#d97706"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-95, -20); g.lineTo(95, -20); g.lineTo(75, 70); g.lineTo(-75, 70); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "rgba(15,23,42,.3)"; g.lineWidth = 3; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(-80 + j * 6, 2 + j * 18); g.lineTo(80 - j * 6, 2 + j * 18); g.stroke(); }
    const kf = o.fruta ? o.fruta(i) : 1; if (kf > 0 && FR[i]) { g.save(); g.translate(0, -40 - (1 - eout(cl(kf))) * 160 + Math.sin(t * 2 + i) * 3); fruta(FR[i], 0, 0, 1, t); g.restore(); }
    if (o.numeros !== 0) { const kn = o.numeros ? o.numeros(i) : 1; if (kn > 0) { g.save(); g.globalAlpha *= cl(kn); g.fillStyle = "#7c3aed"; g.beginPath(); g.arc(0, 118, 32, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke(); txt(String(i + 1), 0, 120, 36, 900, "#fff"); g.restore(); } }
    if (o.nomes !== 0 && FR[i] && kf > .5) txtC(FR[i], 0, 178, 30, "#fff");
    g.restore(); }
}
function barraca(t, cam, faixa) {
  fundoCor("#bae6fd", "#e0f2fe");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  // bandeirinhas da festa
  for (let f = 0; f < 2; f++) { g.strokeStyle = "#475569"; g.lineWidth = 3; g.beginPath(); for (let x = -400; x <= 2400; x += 40) { const y = 60 + f * 70 + Math.sin(x / 300 + f) * 30; x === -400 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
    for (let i = 0; i < 40; i++) { const x = -380 + i * 72, y = 62 + f * 70 + Math.sin(x / 300 + f) * 30; g.fillStyle = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#a855f7"][(i + f) % 5]; g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x + 18, y); g.lineTo(x + Math.sin(t * 3 + i) * 3, y + 34); g.closePath(); g.fill(); } }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  // a barraca
  g.fillStyle = "#fff7ed"; g.strokeStyle = NAVY; g.lineWidth = 7; g.fillRect(220, 300, 1480, 520); g.strokeRect(220, 300, 1480, 520);
  for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#fff" : "#ef4444"; g.beginPath(); g.moveTo(200 + i * 152, 200); g.lineTo(352 + i * 152, 200); g.lineTo(352 + i * 152, 300); g.quadraticCurveTo(276 + i * 152, 340, 200 + i * 152, 300); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = "#92400e"; g.fillRect(220, 700, 1480, 40); g.strokeRect(220, 700, 1480, 40);
  if (faixa) { g.fillStyle = "#fde047"; rr(760, 220, 400, 64, 20); g.fill(); g.stroke(); txt("FRUTAS DA TURMA", 960, 253, 30, 900, NAVY); }
  g.fillStyle = "#65a30d"; g.fillRect(-2000, 820, 6000, 1400); g.fillStyle = "#4d7c0f"; g.fillRect(-2000, 816, 6000, 10);
}
function quadroCardapio(x, y, w, h, linhas, k, t, titulo) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#1f2933"; g.strokeStyle = "#92400e"; g.lineWidth = 14; rr(-w / 2, -h / 2, w, h, 16); g.fill(); g.stroke();
  txt(titulo || "CARDÁPIO", 0, -h / 2 + 46, 38, 900, "#fde68a"); linhas.forEach(([s, kk], i) => { if (kk <= 0) return; g.save(); g.globalAlpha *= cl(kk * 2); txt(s, -w / 2 + 50, -h / 2 + 110 + i * 56, 40, 800, "#fff", "left"); g.restore(); }); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "pop"], [.8, "pop"], [1.2, "pop"], [1.6, "pop"], [wt(0, "barraca") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .9], [FIMC[0], 960, 600, .84, "out"]]);
    barraca(t, cam, 0);
    g.save(); g.globalAlpha *= .6; cestas(t, { ks: i => seg(t, .3 + i * .3, .6 + i * .3), numeros: 0, y: 600 }); g.restore();
    tela();
    palavra("NO PROGRAMA", 960, 470, seg(t, .1, .5), 56);
    letraJanela("LISTAS", 960, 300, 220, seg(t, .2, .8), (c2, w, h, tt) => { const cs = ["#ef4444", "#facc15", "#22c55e", "#a855f7"]; for (let i = 0; i < 4; i++) { c2.fillStyle = cs[(i + Math.floor(tt)) % 4]; c2.fillRect(i * w / 4, 0, w / 4 - 6, h); c2.fillStyle = "rgba(255,255,255,.85)"; c2.font = `900 ${h * .35}px sans-serif`; c2.fillText(String(i + 1), i * w / 4 + w / 12, h * .7); } }, t);
    palavraMascara("A BARRACA DA TURMA!", 960, 590, seg(t, wt(0, "barraca") - .3, wt(0, "barraca") + .4), 62);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 780, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 824, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: uma variável para cada fruta ================= */
CENAS[1] = { chip: "O DESAFIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "cardapio"), "pop"], [wt(1, "variavel"), "click"], [wt(1, "um", 2), "pop"], [wt(1, "dois"), "pop"], [wt(1, "tres"), "pop"], [wt(1, "dezenove"), "alerta"], [wt(1, "desistiu"), "sumiu"]]; },
  draw(t) {
    const tBa = wt(1, "barraca"), tCa = wt(1, "cardapio"), tVa = wt(1, "variavel"), tU = wt(1, "um", 2), tD = wt(1, "dois"), tT = wt(1, "tres"), tCi = wt(1, "Caio"), tDz = wt(1, "dezenove"), tDe = wt(1, "desistiu");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tVa - .3, 960, 520, 1.02], [tDz - .3, 960, 540, .96]]);
    barraca(t, cam, 1);
    // caixinhas: uma variável por fruta… e depois 19
    const n = t > tDz ? Math.min(19, 3 + Math.floor(seg(t, tDz, tDz + 1.6) * 16)) : [tU, tD, tT].filter(q => t > q - .1).length;
    for (let i = 0; i < n; i++) { const col = i % 6, lin = Math.floor(i / 6), x = 540 + col * 128, y = 400 + lin * 88, k = i < 3 ? seg(t, [tU, tD, tT][i] - .1, [tU, tD, tT][i] + .25) : 1; if (k <= 0) continue; const z = back(cl(k)), tr = t > tDz ? Math.sin(t * 20 + i) * 3 : 0;
      g.save(); g.translate(x + tr, y); g.scale(z, z); g.fillStyle = "#fbbf24"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-56, -32, 112, 64, 10); g.fill(); g.stroke(); txt("fruta" + (i + 1), 0, 2, 20, 900, NAVY); g.restore(); }
    // o notebook no balcão, onde a Duda monta o cardápio
    const kn = seg(t, tCa - .3, tCa + .1); if (kn > 0) { g.save(); g.translate(1450, 640); g.scale(back(kn), back(kn)); g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-130, -110, 260, 160, 14); g.fill(); g.stroke(); g.fillStyle = "#e0f2fe"; g.fillRect(-114, -96, 228, 130); txt("cardápio", 0, -70, 24, 900, NAVY); txt("fruta1, fruta2…", 0, -30, 20, 800, "#475569"); g.fillStyle = "#64748b"; g.beginPath(); g.moveTo(-160, 50); g.lineTo(160, 50); g.lineTo(140, 66); g.lineTo(-140, 66); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    duda(330, 800, .62, [[INI[1], "animada"], [tCa - .05, "foco"], [tDz, "surpresa"], [tDe - .1, "assustada"]], t);
    const kc = seg(t, tCi - .5, tCi); if (kc > 0) virado(lerp(2100, 1640, eout(kc)), () => caio(lerp(2100, 1640, eout(kc)), 800, .62, [[tCi - .5, "animada"], [tDz - .05, "explicando"]], t, kc < 1 ? 1 : 0));
    balao("são 19 alunos!", 1640, 260, seg(t, tDz - .1, tDz + .2) * (1 - seg(t, tDe - .2, tDe)), -1);
    tela();
    pilula("uma variável para cada fruta?!", 960, 170, seg(t, tVa - .05, tVa + .3) * (1 - seg(t, tDz - .3, tDz)), "#fff", 40);
    palavra("19 VARIÁVEIS?!", 960, 170, seg(t, tDz + .3, tDz + .6), 62);
  } };

/* ================= cena 2 — A LISTA ================= */
CENAS[2] = { chip: "A LISTA",
  sons() { return [[wt(2, "Calma"), "sino"], [wt(2, "lista"), "ding"], [wt(2, "ordem"), "pop"], [wt(2, "cestas"), "whoosh"], [wt(2, "item"), "ding"]]; },
  draw(t) {
    const tCa = wt(2, "Calma"), tLi = wt(2, "lista"), tSo = wt(2, "so"), tIt = wt(2, "itens"), tOr = wt(2, "ordem"), tCe = wt(2, "cestas"), tLa = wt(2, "lado"), tI1 = wt(2, "item");
    const cam = camAt(t, pullback(tCe - .2, 1.6, [960, 560, 1.4], [960, 540, .95], INI[2]));
    barraca(t, cam, 0);
    cestas(t, { ks: i => seg(t, tCe - .1 + i * .2, tCe + .3 + i * .2), numeros: 0, luz: i => pisca(t, tLa + i * .15, tI1), fruta: i => seg(t, tOr - .2 + i * .15, tOr + .2 + i * .15) });
    // a "caixa" da lista envolvendo as cestas, com o nome
    const kb = seg(t, tSo - .2, tSo + .4); if (kb > 0) { g.save(); g.globalAlpha *= kb; g.strokeStyle = "#7c3aed"; g.lineWidth = 8; g.setLineDash([22, 14]); g.lineDashOffset = -t * 40; rr(290, 420, 1340, 330, 30); g.stroke(); g.setLineDash([]); g.restore(); pilula("frutas", 400, 420, kb, "#7c3aed", 34); }
    const ki = seg(t, tI1 - .1, tI1 + .3); if (ki > 0) { setaTracejada(1280, 330, 1170, 470, ki, t); pilula("cada valor = um ITEM", 1380, 300, ki, YEL, 32); }
    tela();
    caio(130, 880, .42, [[INI[2], "explicando"], [tCe, "animada"], [tI1, "feliz"]], t);
    palavraMascara("LISTA", 960, 140, seg(t, tLi - .1, tLi + .5), 100); pilula("uma variável só, com vários itens em ordem", 960, 260, seg(t, tLi + .3, tLi + .7), "#1e2538", 38, "#fff");
  } };

/* ================= cena 3 — AS POSIÇÕES ================= */
CENAS[3] = { chip: "POSIÇÃO",
  sons() { const s = [[wt(3, "posicao"), "ding"]]; ["maca", "uva", "caju", "acai"].forEach(w => s.push([wt(3, w), "pop"])); return s; },
  draw(t) {
    const tPo = wt(3, "posicao"), tUm = wt(3, "um", 1), tQ = ["maca", "uva", "caju", "acai"].map(w => wt(3, w));
    const cam = camAt(t, [[INI[3], 960, 540, .95], [FIMC[3], 960, 540, .93]]);
    barraca(t, cam, 0);
    cestas(t, { numeros: i => i === 0 ? seg(t, tUm - .1, tUm + .2) : seg(t, tQ[i] - .2, tQ[i] + .1), luz: i => pisca(t, tQ[i], (tQ[i + 1] || FIMC[3]) - .1) });
    tela();
    duda(130, 880, .42, [[INI[3], "explicando"], [tQ[3], "feliz"]], t);
    palavraMascara("POSIÇÃO", 960, 140, seg(t, tPo - .1, tPo + .5), 96); pilula("o número do lugar do item: começa no 1", 960, 260, seg(t, tPo + .3, tPo + .7), "#1e2538", 38, "#fff");
  } };

/* ================= cena 4 — CRIAR LISTA COM ================= */
CENAS[4] = { chip: "CRIAR LISTA",
  sons() { return [[wt(4, "criar"), "click"], [wt(4, "monta"), "whoosh"], [wt(4, "maca"), "pop"], [wt(4, "uva"), "pop"], [wt(4, "caju"), "pop"], [wt(4, "acai"), "pop"]]; },
  draw(t) {
    const tCr = wt(4, "criar"), tMo = wt(4, "monta"), tFr = wt(4, "frutas"), tQ = ["maca", "uva", "caju", "acai"].map(w => wt(4, w));
    const cam = camAt(t, [[INI[4], 960, 540, 1], [FIMC[4], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    bloco(120, 170, ["definir", { s: "frutas", tipo: "var" }, "para", { tipo: "blk", cor: COR.lista, partes: ["criar lista com", { s: tQ[0] < t + .1 ? "maçã" : " ", tipo: "txt" }, { s: t > tQ[1] - .1 ? "uva" : " ", tipo: "txt" }, { s: t > tQ[2] - .1 ? "caju" : " ", tipo: "txt" }, { s: t > tQ[3] - .1 ? "açaí" : " ", tipo: "txt" }] }], seg(t, tCr - .1, tCr + .3), t, { cor: COR.variavel, brilho: pisca(t, tMo, tFr + .5) });
    // as cestas se enchem de uma vez, cada uma na sua fruta
    g.save(); g.translate(0, 80); cestas(t, { ks: i => seg(t, tMo - .1 + i * .08, tMo + .3 + i * .08), fruta: i => seg(t, tQ[i] - .15, tQ[i] + .15), luz: i => pisca(t, tQ[i], tQ[i] + .6), x0: 560, dx: 270, y: 560 }); g.restore();
    tela();
    caio(130, 880, .42, [[INI[4], "foco"], [tQ[3], "animada"]], t);
    pilula("📝 criar lista com: monta a lista de uma vez", 960, 900 - 40, seg(t, tMo - .05, tMo + .3), YEL, 32);
  } };

/* ================= cena 5 — NA LISTA, OBTER NÚMERO ================= */
CENAS[5] = { chip: "PEGAR UM ITEM",
  sons() { return [[wt(5, "pegar"), "pop"], [wt(5, "obter", 1), "click"], [wt(5, "cesta"), "voa"], [wt(5, "caju"), "festa"]]; },
  draw(t) {
    const tPg = wt(5, "pegar"), tOb = wt(5, "obter"), tLf = wt(5, "frutas"), tO2 = wt(5, "obter", 1), tTr = wt(5, "tres"), tPe = wt(5, "pega", 1), tCj = wt(5, "caju");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    bloco(120, 170, ["na lista", { s: "frutas", tipo: "var" }, "obter nº", { s: t > tTr - .2 ? "3" : "…", tipo: "num", brilho: pisca(t, tTr, tCj) }], seg(t, tOb - .1, tOb + .3), t, { cor: COR.lista, brilho: pisca(t, tO2, tTr) });
    g.save(); g.translate(0, 80); cestas(t, { x0: 560, dx: 270, luz: i => i === 2 ? pisca(t, tPe, FIMC[5]) : 0, fruta: i => i === 2 ? 1 - seg(t, tCj - .3, tCj) : 1 }); g.restore();
    // o "programa" vai até a cesta 3: setinha que anda de cesta em cesta
    const u = seg(t, tTr - .2, tPe); if (u > 0 && t < tCj + 1.5) { const x = lerp(560, 1100, eio(u)); txtC("▼", x, 440, 100, YEL); }
    const kc = seg(t, tCj - .3, tCj + .2); if (kc > 0) { const z = 1 + .6 * eout(kc); g.save(); g.translate(1100, lerp(600, 380, eout(kc))); g.scale(z, z); fruta("caju", 0, 0, 1.2, t); g.restore(); pilula("caju!", 1300, 380, kc, YEL, 50); }
    tela();
    duda(130, 880, .42, [[INI[5], "explicando"], [tPe - .05, "curiosa"], [tCj, "animada"]], t);
  } };

/* ================= cena 6 — TAMANHO DE ================= */
CENAS[6] = { chip: "TAMANHO",
  sons() { const s = [[wt(6, "tamanho"), "click"], [wt(6, "quatro"), "ding"]]; for (let i = 0; i < 4; i++) s.push([wt(6, "conta") + i * .25, "tique"]); return s; },
  draw(t) {
    const tQu = wt(6, "quantas"), tTa = wt(6, "tamanho"), tCo = wt(6, "conta"), tQ4 = wt(6, "quatro");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    bloco(120, 170, ["mostrar na tela", { tipo: "blk", cor: COR.lista, partes: ["tamanho de", { s: "frutas", tipo: "var" }] }], seg(t, tTa - .1, tTa + .3), t, { cor: COR.mostrar, brilho: pisca(t, tTa, tCo) });
    g.save(); g.translate(0, 80); cestas(t, { x0: 560, dx: 270, luz: i => pisca(t, tCo + i * .25, tQ4 + .5) }); g.restore();
    const n = Math.min(4, Math.floor(seg(t, tCo, tCo + 1) * 4.99)); if (t > tCo) { g.save(); g.translate(1600, 320); txtC(String(n), 0, 0, 160, YEL); g.restore(); }
    holofote(1600, 320, 200, seg(t, tQ4 - .1, tQ4 + .3) * .4);
    tela();
    caio(130, 880, .42, [[INI[6], "curiosa"], [tQ4, "feliz"]], t);
    pilula("tamanho = quantos itens a lista tem", 960, 860, seg(t, tCo - .05, tCo + .3), YEL, 34);
  } };

/* ================= cena 7 — ADICIONAR NO FIM ================= */
CENAS[7] = { chip: "ADICIONAR",
  sons() { return [[wt(7, "banana"), "pop"], [wt(7, "adicionar"), "click"], [wt(7, "final"), "voa"], [wt(7, "cinco"), "ding"]]; },
  draw(t) {
    const tCh = wt(7, "Chegou"), tBa = wt(7, "banana"), tAd = wt(7, "adicionar"), tFi = wt(7, "final"), tCi = wt(7, "cinco");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    bloco(120, 170, ["na lista", { s: "frutas", tipo: "var" }, "adicionar no fim", { s: "banana", tipo: "txt" }], seg(t, tAd - .1, tAd + .3), t, { cor: COR.lista, brilho: pisca(t, tAd, tFi + .5) });
    g.save(); g.translate(0, 80); cestas(t, { n: 5, x0: 420, dx: 270, ks: i => i < 4 ? 1 : seg(t, tFi - .3, tFi + .1), fruta: i => i < 4 ? 1 : seg(t, tFi, tFi + .4), luz: i => i === 4 ? pisca(t, tFi, FIMC[7]) : 0, numeros: i => i < 4 ? 1 : seg(t, tCi - .1, tCi + .2) }); g.restore();
    const kb = seg(t, tBa - .2, tBa + .2) * (1 - seg(t, tFi - .2, tFi)); if (kb > 0) { g.save(); g.translate(lerp(1950, 1500, eout(kb)), 400 + Math.sin(t * 8) * 10); fruta("banana", 0, 0, 1.4, t); g.restore(); }
    tela();
    duda(130, 880, .42, [[INI[7], "surpresa"], [tCh, "animada"], [tCi, "feliz"]], t);
    pilula("agora são 5 frutas", 960, 860, seg(t, tCi - .05, tCi + .3), YEL, 36);
  } };

/* ================= cena 8 — PARA CADA ITEM NA LISTA ================= */
CENAS[8] = { chip: "PARA CADA",
  sons() { const s = [[wt(8, "melhor"), "ding"], [wt(8, "repete"), "click"]]; FR.forEach(w => s.push([wt(8, w === "maçã" ? "maca" : w === "açaí" ? "acai" : w), "pop"])); return s; },
  draw(t) {
    const tMe = wt(8, "melhor"), tRe = wt(8, "repete"), tMo = wt(8, "mostrar"), tCa = wt(8, "cardapio"), tQ = ["maca", "uva", "caju", "acai", "banana"].map(w => wt(8, w));
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    blocoC(80, 150, ["para cada item", { s: "fruta", tipo: "var" }, "na lista", { s: "frutas", tipo: "var" }], 96, seg(t, INI[8] + .1, INI[8] + .5), t, COR.repita, pisca(t, tRe, tCa));
    bloco(120, 150 + BL_H, ["mostrar na tela", { s: "fruta", tipo: "var", brilho: Math.max(...tQ.map((q, i) => pisca(t, q, (tQ[i + 1] || q + .7) - .05))) }], seg(t, tMo - .1, tMo + .3), t, { cor: COR.mostrar });
    // as cestas acendem uma de cada vez e o cardápio escreve
    const cur = tQ.findIndex((q, i) => t >= q - .1 && t < (tQ[i + 1] || q + .8) - .1);
    g.save(); g.translate(0, 170); g.scale(.8, .8); cestas(t, { n: 5, x0: 260, dx: 250, y: 660, luz: i => i === cur ? 1 : 0 }); g.restore();
    quadroCardapio(1500, 470, 560, 420, FR.map((f, i) => ["• " + f, seg(t, tQ[i] - .1, tQ[i] + .2)]), seg(t, tCa - .6, tCa), t);
    if (cur >= 0) { const x = (260 + cur * 250) * .8, y = 170 + 560 * .8; txtC("▼", x, y - 30, 70, YEL); }
    tela();
    caio(1800, 880, .4, [[INI[8], "animada"], [tCa, "feliz"]], t);
  } };

/* ================= cena 9 — PERCORRER ================= */
CENAS[9] = { chip: "PERCORRER",
  sons() { return [[wt(9, "esperta"), "ding"], [wt(9, "crescer"), "pop"], [wt(9, "Percorrer"), "voa"]]; },
  draw(t) {
    const tEs = wt(9, "esperta"), tPr = wt(9, "precisa"), tCr = wt(9, "crescer"), tPc = wt(9, "percorre"), tP2 = wt(9, "Percorrer");
    const cam = camAt(t, [[INI[9], 960, 540, .95], [FIMC[9], 960, 540, .92]]);
    barraca(t, cam, 1);
    const n = t > tCr ? 4 + 2 + Math.min(1, Math.floor(seg(t, tCr, tCr + .8) * 2)) : 5;
    const FR2 = FR.concat(["manga", "goiaba"]);
    for (let i = 0; i < Math.min(n, 7); i++) { const x = 330 + i * 210, k = i < 5 ? 1 : seg(t, tCr + (i - 5) * .4, tCr + .3 + (i - 5) * .4); if (k <= 0) continue;
      g.save(); g.translate(x, 600); g.scale(.82 * back(cl(k)), .82 * back(cl(k))); g.fillStyle = "#d97706"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-95, -20); g.lineTo(95, -20); g.lineTo(75, 70); g.lineTo(-75, 70); g.closePath(); g.fill(); g.stroke();
      if (i < 5) fruta(FR2[i], 0, -40, 1, t); else emoji(i === 5 ? "🥭" : "🍐", 0, -40, 80); g.fillStyle = "#7c3aed"; g.beginPath(); g.arc(0, 118, 32, 0, 7); g.fill(); txt(String(i + 1), 0, 120, 36, 900, "#fff"); g.restore(); }
    // o "para cada" passando por todas, uma por uma
    const u = seg(t, tPc - .2, FIMC[9] - .3); if (u > 0) { const i = Math.min(n - 1, Math.floor(u * n)); txtC("⬇", 330 + i * 210, 460, 64, YEL); brilho(330 + i * 210, 580, 110, .7, t); }
    tela();
    duda(130, 880, .42, [[INI[9], "explicando"], [tCr, "surpresa"], [tP2, "feliz"]], t);
    pilula("não precisa saber quantos itens tem", 960, 170, seg(t, tPr - .05, tPr + .3) * (1 - seg(t, tP2 - .3, tP2)), YEL, 38);
    palavraMascara("PERCORRER", 960, 140, seg(t, tP2 - .1, tP2 + .5), 90); pilula("passar por todos os itens, um por um", 960, 260, seg(t, tP2 + .3, tP2 + .7), "#1e2538", 38, "#fff");
  } };

/* ================= cena 10 — CUIDADO: posição que não existe ================= */
CENAS[10] = { chip: "CUIDADO!",
  sons() { return [[wt(10, "cuidado"), "alerta"], [wt(10, "seis"), "click"], [wt(10, "existe"), "glitch"], [wt(10, "undefined"), "zum"], [wt(10, "confira"), "ding"]]; },
  draw(t) {
    const tCu = wt(10, "cuidado"), tSe = wt(10, "seis"), tCi = wt(10, "cinco"), tEx = wt(10, "existe"), tUn = wt(10, "undefined"), tIn = wt(10, "indefinido"), tCo = wt(10, "confira");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    bloco(120, 170, ["mostrar na tela", { tipo: "blk", cor: COR.lista, partes: ["na lista", { s: "frutas", tipo: "var" }, "obter nº", { s: "6", tipo: "num", brilho: pisca(t, tSe, tEx) }] }], seg(t, tSe - .3, tSe), t, { cor: COR.mostrar });
    g.save(); g.translate(-40, 120); g.scale(.85, .85); cestas(t, { n: 5, x0: 300, dx: 250, y: 560, luz: i => pisca(t, tCi + i * .1, tEx) }); g.restore();
    // a 6ª cesta não existe: vaga tracejada com "?"
    const k6 = seg(t, tSe, tSe + .3); if (k6 > 0) { g.save(); g.globalAlpha *= k6; g.strokeStyle = "#f87171"; g.lineWidth = 6; g.setLineDash([16, 12]); rr(1460 - 90, 560 - 40, 180, 150, 20); g.stroke(); g.setLineDash([]); txtC("6?", 1460, 600, 64, "#fecaca"); g.restore(); }
    if (t > tEx - .1 && t < tEx + .3) glitch(t, tEx, .25);
    telaSaida(1260, 200, 560, 200, ["undefined"], seg(t, tUn - .1, tUn + .4), t);
    tela();
    caio(130, 880, .42, [[INI[10], "foco"], [tEx, "assustada"], [tCo - .05, "pensando"]], t);
    termoIngles("undefined", "indefinido", "a posição não existe", 1500, 790, seg(t, tIn - .1, tIn + .4) * (1 - seg(t, tCo - .4, tCo - .1)), .62);
    pilula("✔ antes de pedir, confira o tamanho", 960, 860, seg(t, tCo - .05, tCo + .3), YEL, 36);
    palavra("CUIDADO!", 960, 420, seg(t, tCu - .1, tCu + .3) * (1 - seg(t, tSe - .4, tSe - .2)), 90);
  } };

/* ================= cena 11 — MISSÃO CUMPRIDA ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "pronto"), "ding"], [wt(11, "fila"), "pop"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tPr = wt(11, "pronto"), tFi = wt(11, "fila"), tCu = wt(11, "cumprida");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tFi - .3, 1000, 560, .94]]);
    barraca(t, cam, 1);
    quadroCardapio(960, 470, 560, 380, FR.map(f => ["• " + f, 1]), seg(t, tPr - .2, tPr + .3), t, "CARDÁPIO DA TURMA");
    duda(560, 800, .6, [[INI[11], "orgulhosa"], [tCu, "animada"]], t); caio(1360, 800, .6, [[INI[11], "feliz"], [tCu, "animada"]], t);
    const nf = Math.floor(seg(t, tFi - .3, FIMC[11]) * 6); for (let i = 0; i < nf; i++) pers({ camisa: ["#fb7185", "#38bdf8", "#facc15", "#34d399", "#a78bfa", "#f97316"][i], cabelo: "#2b1a10", tipo: i % 2 ? "longo" : "curto", pele: ["#e0ac7e", "#8d5a3b", "#f1c7a0"][i % 3], calca: "#334155" }, 1600 + i * 110, 810, .42, [[0, "feliz"]], t);
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "playlist"), "pop"], [wt(12, "carrinho"), "pop"], [wt(12, "historico"), "pop"]]; },
  draw(t) {
    const tPl = wt(12, "playlist"), tTo = wt(12, "toca"), tCr = wt(12, "carrinho"), tFm = wt(12, "fim", 1), tQt = wt(12, "quantos"), tHi = wt(12, "historico"), tNa = wt(12, "navegador");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tPl - .3, 600, 520, 1.06], [tCr - 1, 620, 520, 1.06], [tCr - .3, 960, 520, 1.06], [tHi - 1, 980, 520, 1.06], [tHi - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const linhas = (arr, cur) => arr.forEach((s, i) => { const on = i === cur; g.fillStyle = on ? "#fef9c3" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-170, -110 + i * 66, 340, 54, 12); g.fill(); g.stroke(); txt((i + 1) + ". " + s, -150, -82 + i * 66, 26, 800, NAVY, "left"); });
    cartaoBranco(480, 470, 440, 520, seg(t, tPl - .1, tPl + .4), -.02, () => { txt("🎵 playlist", 0, -200, 34, 900, NAVY); linhas(["música A", "música B", "música C", "música D"], t > tTo ? Math.floor((t - tTo) * 1.2) % 4 : -1); txt("toca uma por vez", 0, 190, 26, 800, "#475569"); });
    cartaoBranco(960, 470, 440, 520, seg(t, tCr - .1, tCr + .4), .02, () => { txt("🛒 carrinho", 0, -200, 34, 900, NAVY); const n = t > tFm ? 4 : 3; linhas(["caderno", "lápis", "mochila", "estojo"].slice(0, n), n === 4 ? 3 : -1); pilula(n + " itens", 0, 190, seg(t, tQt - .05, tQt + .3), YEL, 30); });
    cartaoBranco(1440, 470, 440, 520, seg(t, tHi - .1, tHi + .4), -.02, () => { txt("🌐 histórico", 0, -200, 34, 900, NAVY); linhas(["portal da escola", "dicionário", "mapa da cidade", "vídeo da aula"], -1); txt("navegador: abre os sites", 0, 190, 24, 800, "#475569"); });
    tela();
    virado(1835, () => duda(1835, 880, .4, [[INI[12], "animada"], [tCr - .05, "explicando"], [tHi - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tPl - .4, tPl)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ================= */
CENAS[13] = { chip: "",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[13], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    barraca(t, cam, 1);
    caio(560, 800, .62, [[INI[13], "feliz"]], t); duda(1380, 800, .62, [[INI[13], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[13] + .1, INI[13] + .5), 70);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 400, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 452, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 4: "wipe", 9: "cortina", 10: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
