/* ============================================================================
   8º ano · Missão 3 · BUSCA SEQUENCIAL: PROCURAR UM POR UM! — animação em código (19/12/2026)
   MUNDO DO VÍDEO: a caça à chave do Léo. Na sala, um armário com 10 gavetas; dentro do computador,
   a lista vira o CORREDOR DOS ARMÁRIOS: cada armário fechado é um item, o Léo abre um por um com a
   lanterna e o PLACAR DE COMPARAÇÕES no alto conta cada olhada. No fim, o corredor estica até mil.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito, voz-2027-8ano-m3-v2.mp3 (crivo 🟢 em 19/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const BIA8 = { camisa: "#e11d48", cabelo: "#4a2c17", tipo: "longo", pele: "#e0ac80", calca: "#334155", enfeite: "estrela" };
const COR_LISTA = "#745ba5";
const leo = (x, y, s, keys, t, passo) => pers(LEO, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
const bia = (x, y, s, keys, t, passo) => pers(BIA8, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
const telaGrande = (t, cam) => telaGrandeFundo(t, cam, "#eef2f8");
/** cartão branco com conteúdo desenhado no centro (entra como adesivo) */
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }

/* ---------------- a sala e o armário de 10 gavetas ---------------- */
function sala(t, cam) {
  fundoCor("#fde7c8", "#f8d3a6");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#fbe3c0"; g.fillRect(-1200, 0, 4400, 700);
  g.strokeStyle = "rgba(180,120,60,.18)"; g.lineWidth = 3; for (let x = -1200; x < 3200; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 700); g.stroke(); }
  // janela e quadro
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(180, 160, 300, 230, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(330, 160); g.lineTo(330, 390); g.moveTo(180, 275); g.lineTo(480, 275); g.stroke();
  g.fillStyle = "#fef3c7"; rr(1450, 170, 220, 160, 10); g.fill(); g.stroke(); g.fillStyle = "#f59e0b"; g.beginPath(); g.arc(1560, 250, 40, 0, 7); g.fill();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#b45309"; g.fillRect(-2000, 700, 6000, 1400); g.fillStyle = "#92400e"; for (let x = -2000; x < 4000; x += 180) g.fillRect(x, 700, 5, 600);
  g.fillStyle = "#78350f"; g.fillRect(-2000, 696, 6000, 12);
}
/** armário de gavetas: 2 colunas × 5. ab(i) 0..1 = gaveta i aberta; brilhoI = gaveta com a chave */
function armarioGavetas(x, y, t, ab, chave) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#a16207"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-260, -330, 520, 660, 18); g.fill(); g.stroke();
  for (let i = 0; i < 10; i++) { const c = i % 2, l = Math.floor(i / 2), gx = -235 + c * 240, gy = -305 + l * 126, a = ab ? ab(i) : 0;
    g.fillStyle = "#713f12"; rr(gx, gy, 230, 112, 10); g.fill();
    if (chave === i && a > .5) brilho(gx + 115, gy + 56, 120, a, t);
    g.save(); g.translate(a * 26, a * 20); g.fillStyle = a > 0 ? "#fde68a" : "#facc15"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(gx, gy, 230, 112, 10); g.fill(); g.stroke();
    g.fillStyle = NAVY; rr(gx + 85, gy + 48, 60, 14, 7); g.fill(); txt(String(i + 1), gx + 24, gy + 26, 22, 900, "#92400e");
    if (chave === i && a > .5) { g.font = "60px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("🔑", gx + 115, gy + 56); }
    g.restore(); }
  g.restore();
}

/* ---------------- o corredor dos armários (dentro do computador) ---------------- */
const AX = i => 520 + i * 260;        // x do armário i (0..4)
const AY = 600;                         // centro dos armários
function corredor(t, cam) {
  fundoCor("#0b1530", "#1e1b4b");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.strokeStyle = "rgba(96,165,250,.18)"; g.lineWidth = 2; for (let x = -1500; x < 3500; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); } for (let y = 0; y < 1080; y += 80) { g.beginPath(); g.moveTo(-1500, y); g.lineTo(3500, y); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = ((i * 337 + t * 40) % 3200) - 800, y = 120 + (i * 97) % 300; g.fillStyle = `rgba(147,197,253,${.25 + .2 * Math.sin(t * 2 + i)})`; txt(i % 2 ? "1" : "0", x, y, 30, 900, g.fillStyle); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#1e293b"; g.fillRect(-3000, 860, 9000, 900); g.fillStyle = "#334155"; g.fillRect(-3000, 856, 9000, 10);
  g.strokeStyle = "rgba(96,165,250,.35)"; g.lineWidth = 3; for (let x = -3000; x < 6000; x += 140) { g.beginPath(); g.moveTo(x, 866); g.lineTo(x - 120, 1080); g.stroke(); }
}
/** um armário do corredor. ab 0..1 aberto, v = número de dentro, marca: 1 ✓, -1 ✗, 0 nada; lanterna 0..1 */
function armario(x, y, v, ab, marca, k, t, luz, s) {
  if (k <= 0) return; s = s || 1; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z * s, z * s);
  if (luz > 0) brilho(0, 0, 170, luz * .8, t, marca > 0 ? "74,222,128" : "253,224,71");
  g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-100, -200, 200, 400, 16); g.fill(); g.stroke();
  // dentro: o número
  if (ab > 0) { g.fillStyle = "#e0e7ff"; rr(-84, -184, 168, 368, 10); g.fill(); g.save(); g.globalAlpha *= cl(ab * 2); txt(String(v), 0, 0, 96, 900, marca > 0 ? "#15803d" : NAVY); g.restore(); }
  // a porta gira (encolhe para a esquerda)
  const w = 200 * (1 - .82 * eio(ab)); g.fillStyle = "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-100, -200, w, 400, 14); g.fill(); g.stroke();
  if (ab < .7) { g.fillStyle = "#cbd5e1"; for (let j = 0; j < 3; j++) rr(-100 + w * .2, -150 + j * 26, w * .6, 10, 5), g.fill(); g.fillStyle = YEL; g.beginPath(); g.arc(-100 + w * .85, 10, 12, 0, 7); g.fill(); g.stroke(); }
  if (marca) visto(70, -170, 34, 1, marca < 0);
  g.restore();
}
/** placar de comparações (tela) */
function placar(x, y, n, k, pulso, t) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  if (pulso > 0) brilho(0, 0, 220, pulso, t);
  g.fillStyle = "#0f172a"; g.strokeStyle = "#fff"; g.lineWidth = 5; rr(-250, -48, 500, 96, 24); g.fill(); g.stroke();
  txt("COMPARAÇÕES", -50, 3, 32, 900, "#93c5fd"); g.fillStyle = YEL; rr(130, -34, 100, 68, 16); g.fill(); txt(String(n), 180, 4, 46, 900, NAVY);
  g.restore();
}
/** lanterna do Léo: cone de luz até o armário */
function lanterna(x0, y0, x1, y1, k) {
  if (k <= 0) return; g.save(); g.globalAlpha *= .35 * k; const a = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0);
  g.translate(x0, y0); g.rotate(a); const gr = g.createLinearGradient(0, 0, d, 0); gr.addColorStop(0, "rgba(254,240,138,.9)"); gr.addColorStop(1, "rgba(254,240,138,.1)"); g.fillStyle = gr;
  g.beginPath(); g.moveTo(0, -8); g.lineTo(d, -120); g.lineTo(d, 120); g.lineTo(0, 8); g.fill(); g.restore();
}
const LISTA = [5, 8, 2, 9, 4];

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "procurar") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 540, 1.12], [FIMC[0], 960, 540, 1, "out"]]);
    corredor(t, cam);
    for (let i = 0; i < 5; i++) armario(AX(i), AY + 60, "?", 0, 0, 1, t, 0, .8);
    const lx = 960 + Math.sin(t * 1.6) * 600; lanterna(960, 1100, lx, 640, .8);
    tela();
    letraJanela("BUSCA", 960, 280, 250, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#334155"); gr.addColorStop(1, "#1e293b"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const x = ((tt * 90 + i * 120) % (w + 240)) - 120; c2.fillStyle = "#64748b"; c2.fillRect(x, h * .12, 96, h * .76); c2.strokeStyle = "#0f172a"; c2.lineWidth = 6; c2.strokeRect(x, h * .12, 96, h * .76); c2.fillStyle = "#fde047"; c2.beginPath(); c2.arc(x + 80, h * .5, 9, 0, 7); c2.fill(); } }, t);
    palavraMascara("PROCURAR UM POR UM!", 960, 500, seg(t, wt(0, "procurar") - .15, wt(0, "procurar") + .6), 76);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 610, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 654, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: a chave sumiu ================= */
CENAS[1] = { chip: "A CHAVE SUMIU",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "perdeu"), "desce"], [wt(1, "dez"), "pop"], [wt(1, "comecar"), "alerta"]]; },
  draw(t) {
    const tP = wt(1, "perdeu"), tD = wt(1, "dez"), tQ = wt(1, "qual"), tC = wt(1, "comecar");
    const cam = camAt(t, [[INI[1], 760, 500, 1.3], [tD - .3, 960, 540, 1], [tQ - .2, 1000, 520, 1.05], [tC - .3, 780, 470, 1.25]]);
    sala(t, cam);
    armarioGavetas(1240, 520, t, null, -1);
    leo(640, 690, .78, [[INI[1], "pensando"], [tP - .05, "assustada"], [tD - .05, "preocupada"], [tC - .05, "confusa"]], t);
    // bolso vazio: o "?" sobre a cabeça
    pilula("🔑 ?", 640, 300, seg(t, tP + .1, tP + .5) * (1 - seg(t, tD - .3, tD)), "#fff", 40);
    tela(); pilula("10 gavetas", 1240, 250, seg(t, tD - .05, tD + .3), YEL, 40);
    const kq = seg(t, tC - .1, tC + .3); if (kq > 0) { const z = back(kq); g.save(); g.translate(640, 270); g.scale(z, z); txt("?", 0, 0, 120, 900, "#e11d48"); g.restore(); }
  } };

/* ================= cena 2 — BUSCA SEQUENCIAL: uma gaveta depois da outra ================= */
CENAS[2] = { chip: "BUSCA SEQUENCIAL",
  sons() { return [[wt(2, "primeira"), "click"], [wt(2, "segunda"), "click"], [wt(2, "terceira"), "click"], [wt(2, "sequencial"), "ding"], [wt(2, "linear"), "pop"]]; },
  draw(t) {
    const t1 = wt(2, "primeira"), t2 = wt(2, "segunda"), t3 = wt(2, "terceira"), tS = wt(2, "sequencial"), tU = wt(2, "um");
    const cam = camAt(t, [[INI[2], 1100, 520, 1.05], [t1 - .3, 1200, 500, 1.18], [tS - .4, 960, 540, 1]]);
    sala(t, cam);
    const ab = i => i === 0 ? seg(t, t1, t1 + .4) * (1 - seg(t, t2, t2 + .3)) : i === 1 ? seg(t, t2, t2 + .4) * (1 - seg(t, t3, t3 + .3)) : i === 2 ? seg(t, t3, t3 + .4) * (1 - seg(t, tS - .5, tS - .2)) : 0;
    armarioGavetas(1240, 520, t, ab, -1);
    // a seta que percorre
    const ts = [t1, t2, t3], ia = t < t2 ? 0 : t < t3 ? 1 : 2, ka = seg(t, t1 - .2, t1) * (1 - seg(t, tS - .5, tS - .2));
    if (ka > 0) { const gx = 1240 - 235 + (ia % 2) * 240 - 40, gy = 520 - 305 + Math.floor(ia / 2) * 126 + 56; g.save(); g.globalAlpha *= ka; poly([[gx, gy], [gx - 50, gy - 30], [gx - 50, gy + 30]], "#e11d48", NAVY, 4); g.restore(); }
    leo(640, 690, .78, [[INI[2], "pensando"], [t1 - .05, "foco"], [tS - .05, "explicando"]], t);
    tela();
    const kA = seg(t, tS - .1, tS + .4);
    if (kA > 0) { palavraMascara("BUSCA SEQUENCIAL", 960, 200, kA, 84); pilula("ou busca linear", 960, 300, seg(t, wt(2, "linear") - .05, wt(2, "linear") + .3), "#7c3aed", 40); }
    pilula("1 → 2 → 3 → … do primeiro ao último", 960, 860, seg(t, tU - .05, tU + .35), YEL, 38);
  } };

/* ================= cenas 3 e 4 — O ALGORITMO EM 5 PASSOS ================= */
const PASSOS = [["1", "Comece na posição 1", "#2563eb"], ["2", "Compare o item com o que você procura", "#7c3aed"], ["3", "É igual? Achou! Diga a posição e pare", "#16a34a"], ["4", "Não é? Vá para a próxima e volte ao 2", "#f59e0b"], ["5", "Acabou a lista? Não está na lista", "#e11d48"]];
function passosAlgoritmo(t, kP, aceso, laco) {
  PASSOS.forEach(([n, s, cor], i) => { const k = kP[i]; if (k <= 0) return; const y = 330 + i * 116, a = aceso === i ? .5 + .5 * Math.sin(t * 7) : 0;
    adesivo(fora => { rr(-560, -48, 1120, 96, 26); if (fora) return g.stroke(); g.fillStyle = a > 0 ? "#fef9c3" : "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
      g.fillStyle = cor; g.beginPath(); g.arc(-500, 0, 34, 0, 7); g.fill(); g.stroke(); txt(n, -500, 3, 38, 900, "#fff"); txt(s, -440, 3, 36, 800, NAVY, "left"); }, 960, y, 1, 0, k);
    if (a > 0) brilho(960, y, 300, a * .4, t); });
  if (laco > 0) { g.save(); g.globalAlpha *= cl(laco * 2); g.strokeStyle = "#f59e0b"; g.lineWidth = 10; g.lineCap = "round"; g.setLineDash([22, 14]); g.lineDashOffset = -t * 60;
    g.beginPath(); g.moveTo(1520, 678); g.bezierCurveTo(1700, 660, 1700, 450, 1520, 446); g.stroke(); g.setLineDash([]); poly([[1520, 446], [1560, 420], [1560, 472]], "#f59e0b"); g.restore(); }
}
CENAS[3] = { chip: "O ALGORITMO",
  sons() { return [[INI[3] + .1, "whoosh"], [wt(3, "pesquisa"), "pop"], [wt(3, "algoritmo"), "ding"], [wt(3, "um", 1), "pop"], [wt(3, "Dois"), "pop"]]; },
  draw(t) {
    const tA = wt(3, "algoritmo"), t1 = wt(3, "um", 1), t2 = wt(3, "Dois");
    const cam = camAt(t, [[INI[3], 960, 500, 1.06], [tA - .3, 960, 540, 1]]);
    telaGrande(t, cam);
    const kB = 1 - seg(t, tA - .3, tA);
    if (kB > 0) { g.save(); g.globalAlpha *= kB; palavraMascara("BUSCA", 960, 420, seg(t, INI[3] + .1, INI[3] + .6), 130); pilula("ou pesquisa: procurar um item numa lista", 960, 600, seg(t, wt(3, "pesquisa") - .05, wt(3, "pesquisa") + .3), "#7c3aed", 40); g.restore(); }
    tela(); const kT = seg(t, tA - .1, tA + .5); if (kT > 0) palavraMascara("ALGORITMO DE 5 PASSOS", 960, 200, kT, 70);
    aplicaCam(cam[0], cam[1], cam[2], t);
    passosAlgoritmo(t, [seg(t, t1 - .1, t1 + .35), seg(t, t2 - .1, t2 + .35), 0, 0, 0], t > t2 ? 1 : t > t1 ? 0 : -1, 0);
  } };
CENAS[4] = { chip: "O ALGORITMO",
  sons() { return [[wt(4, "Tres"), "pop"], [wt(4, "Achou"), "ding"], [wt(4, "Quatro"), "pop"], [wt(4, "volte"), "voa"], [wt(4, "cinco"), "pop"], [wt(4, "nao", 1), "alerta"]]; },
  draw(t) {
    const t3 = wt(4, "Tres"), t4 = wt(4, "Quatro"), tV = wt(4, "volte"), t5 = wt(4, "cinco");
    const cam = camAt(t, [[INI[4], 960, 560, 1], [t4 - .3, 1000, 560, 1.03], [t5 - .3, 960, 600, 1]]);
    telaGrande(t, cam);
    tela(); palavraMascara("ALGORITMO DE 5 PASSOS", 960, 200, 1, 70); aplicaCam(cam[0], cam[1], cam[2], t);
    passosAlgoritmo(t, [1, 1, seg(t, t3 - .1, t3 + .35), seg(t, t4 - .1, t4 + .35), seg(t, t5 - .1, t5 + .35)], t > t5 ? 4 : t > t4 ? 3 : t > t3 ? 2 : -1, seg(t, tV - .1, tV + .5));
  } };

/* ================= cena 5 — MERGULHO: o corredor dos armários ================= */
CENAS[5] = { chip: "DENTRO DO COMPUTADOR",
  sons() { const s = [[wt(5, "entrar"), "whoosh"], [wt(5, "corredor"), "voa"]]; ["cinco", "oito", "dois", "nove", "quatro"].forEach(w => s.push([wt(5, w), "tique"])); s.push([wt(5, "nove", 1), "ding"]); return s; },
  draw(t) {
    const tE = wt(5, "entrar"), tCo = wt(5, "computador"), tR = wt(5, "corredor"), tN = wt(5, "nove", 1);
    if (t < tCo + .4) { // mergulho na tela do computador
      const k = eio(seg(t, tE, tCo + .4)), cam = [960, 470, 1 + k * 7];
      fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
      g.fillStyle = "#1f2937"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(560, 220, 800, 500, 30); g.fill(); g.stroke(); g.fillStyle = "#334155"; rr(900, 720, 120, 90, 0); g.fill(); rr(780, 800, 360, 30, 14); g.fill();
      g.fillStyle = "#0b1530"; rr(600, 260, 720, 420, 14); g.fill(); for (let i = 0; i < 5; i++) { g.fillStyle = "#64748b"; rr(690 + i * 112, 380, 90, 200, 8); g.fill(); }
      leo(380, 760, .7, [[INI[5], "explicando"]], t);
      tela(); riscosVelocidade(960, 540, 0, Math.sin(Math.PI * seg(t, tE, tCo + .4)), t, "rgba(255,255,255,.6)"); return;
    }
    const cam = camAt(t, [[tCo + .4, 960, 560, 1.3], [tR - .2, 960, 560, 1]]);
    corredor(t, cam);
    LISTA.forEach((v, i) => { armario(AX(i), AY, v, 0, 0, seg(t, tR + i * .12, tR + .4 + i * .12), t, seg(t, wt(5, ["cinco", "oito", "dois", "nove", "quatro"][i]) - .05, wt(5, ["cinco", "oito", "dois", "nove", "quatro"][i]) + .2) * (1 - seg(t, wt(5, ["cinco", "oito", "dois", "nove", "quatro"][i]) + .4, wt(5, ["cinco", "oito", "dois", "nove", "quatro"][i]) + .8))); pilula(String(i + 1), AX(i), AY - 250, seg(t, tR + .3, tR + .7), "#fff", 30); });
    leo(220, 760, .7, [[INI[5], "curiosa"], [tN - .05, "foco"]], t);
    tela(); pilula("procurando o 9", 960, 230, seg(t, tN - .05, tN + .35), YEL, 46);
    // os números que a voz diz aparecem como uma fileira (a lista que está dentro dos armários)
    const kL = seg(t, wt(5, "cinco") - .1, wt(5, "cinco") + .3) * (1 - seg(t, tN - .3, tN));
    if (kL > 0) pilula("lista: 5, 8, 2, 9, 4", 960, 230, kL, COR_LISTA, 44);
  } };

/* ================= cenas 6 e 7 — COMPARAÇÃO: abrindo um por um ================= */
function cenaBusca(t, abre, mostra, n, pulso, achou, cam, poseKeys, xLeo) {
  corredor(t, cam);
  LISTA.forEach((v, i) => { const a = abre[i] == null ? 0 : seg(t, abre[i], abre[i] + .5), m = mostra[i] != null && t > mostra[i] ? (v === 9 ? 1 : -1) : 0;
    armario(AX(i), AY, v, a, m, 1, t, i === 3 && achou ? .9 : (a > 0 && a < 1 ? .6 : 0)); pilula(String(i + 1), AX(i), AY - 250, 1, "#fff", 30); });
  leo(xLeo, 760, .7, poseKeys, t, 0);
  const alvo = abre.reduce((b, v, i) => v != null && t > v - .3 ? i : b, -1);
  if (alvo >= 0) lanterna(xLeo + 40, 700, AX(alvo), AY, 1);
  tela(); placar(960, 120, n, 1, pulso, t);
}
CENAS[6] = { chip: "COMPARAÇÃO",
  sons() { return [[wt(6, "comparacao"), "ding"], [wt(6, "Primeira"), "click"], [wt(6, "cinco") + .1, "alerta"], [wt(6, "Segunda"), "click"], [wt(6, "oito") + .1, "alerta"], [wt(6, "Terceira"), "click"], [wt(6, "dois", 1) + .1, "alerta"]]; },
  draw(t) {
    const tC = wt(6, "comparacao"), p1 = wt(6, "Primeira"), p2 = wt(6, "Segunda"), p3 = wt(6, "Terceira");
    const r = [wt(6, "cinco"), wt(6, "oito"), wt(6, "dois", 1)];
    const n = (t > r[0] ? 1 : 0) + (t > r[1] ? 1 : 0) + (t > r[2] ? 1 : 0);
    const pulso = Math.max(...r.map(x => seg(t, x - .05, x + .2) * (1 - seg(t, x + .4, x + .8))));
    const cam = camAt(t, [[INI[6], 960, 540, 1], [p1 - .3, 880, 540, 1.04], [p2 - .3, 900, 540, 1.04], [p3 - .3, 920, 540, 1.04]]);
    cenaBusca(t, [p1, p2, p3], r, n, pulso, false, cam, [[INI[6], "foco"], [r[0] + .1, "confusa"], [p2, "foco"], [r[1] + .1, "preocupada"], [p3, "foco"], [r[2] + .1, "preocupada"]], 230);
    const kc = seg(t, tC - .1, tC + .5) * (1 - seg(t, p1 - .4, p1)); if (kc > 0) palavraMascara("COMPARAÇÃO", 960, 280, kc, 90);
  } };
/** x de quem anda: começa em x0 e vai para cada [t0, t1, x] */
function caminho1(t, mv, x0) { let x = x0; for (const [a, b, x1] of mv) { if (t < a) break; x = lerp(x, x1, eio(seg(t, a, b))); if (t < b) break; x = x1; } return x; }
CENAS[7] = { chip: "ACHOU!",
  sons() { return [[wt(7, "Quarta"), "click"], [wt(7, "nove"), "ding"], [wt(7, "Achou"), "festa"], [wt(7, "quatro", 2), "pop"]]; },
  draw(t) {
    const pQ = wt(7, "Quarta"), tN = wt(7, "nove"), tA = wt(7, "Achou"), tP = wt(7, "quatro", 1), tC = wt(7, "quatro", 2);
    const cam = camAt(t, [[INI[7], 920, 540, 1.04], [pQ - .2, 1000, 530, 1.06], [tP - .3, 960, 540, 1]]);
    const r = [-1, -1, -1, tN];
    const n = 3 + (t > tN ? 1 : 0), pulso = seg(t, tN - .05, tN + .2) * (1 - seg(t, tN + .4, tN + .8)) + seg(t, tC - .05, tC + .2) * (1 - seg(t, tC + .5, tC + .9));
    cenaBusca(t, [INI[7] - 9, INI[7] - 9, INI[7] - 9, pQ], r, n, pulso, t > tN, cam, [[INI[7], "foco"], [tA - .05, "animada"], [tP, "feliz"]], 230);
    if (t > tA) confete(t, tA, AX(3), 380);
    tela(); pilula("POSIÇÃO 4", 960, 260, seg(t, tP - .05, tP + .3), "#16a34a", 50); pilula("4 comparações", 960, 340, seg(t, tC - .05, tC + .3), YEL, 40);
  } };

/* ================= cenas 8 e 9 — MELHOR CASO e PIOR CASO ================= */
function fileiraMini(t, cx, y, lista, alvo, kAbre, tAbre, passo) {
  lista.forEach((v, i) => { const x = cx + (i - (lista.length - 1) / 2) * 170, a = seg(t, tAbre + i * passo, tAbre + i * passo + .4) * (i <= alvo ? 1 : 0), m = a > .6 ? (v === 9 ? 1 : -1) : 0;
    armario(x, y, v, a, m, kAbre, t, a > 0 && a < 1 ? .6 : 0, .62); });
}
CENAS[8] = { chip: "MELHOR CASO",
  sons() { return [[INI[8] + .1, "whoosh"], [wt(8, "primeiro") + .2, "click"], [wt(8, "Uma"), "ding"], [wt(8, "melhor"), "festa"]]; },
  draw(t) {
    const tPr = wt(8, "primeiro"), tU = wt(8, "Uma"), tM = wt(8, "melhor");
    const cam = camAt(t, [[INI[8], 960, 560, 1.06], [tM - .3, 960, 520, 1]]);
    telaGrande(t, cam);
    fileiraMini(t, 960, 560, [9, 8, 2, 5, 4], 0, seg(t, INI[8] + .1, INI[8] + .5), tPr + .1, .5);
    tela(); placar(960, 140, t > tPr + .4 ? 1 : 0, seg(t, INI[8] + .1, INI[8] + .4), seg(t, tU - .05, tU + .2) * (1 - seg(t, tU + .5, tU + .9)), t);
    const km = seg(t, tM - .1, tM + .5); if (km > 0) { palavraMascara("MELHOR CASO", 960, 820, km, 80); pilula("termina mais rápido", 960, 905, seg(t, wt(8, "rapido") - .1, wt(8, "rapido") + .3), "#16a34a", 30); }
  } };
CENAS[9] = { chip: "PIOR CASO",
  sons() { const s = [[INI[9] + .1, "whoosh"]]; for (let i = 0; i < 5; i++) s.push([wt(9, "todos") + i * .45, "click"]); s.push([wt(9, "pior"), "desce"]); return s; },
  draw(t) {
    const tT = wt(9, "todos"), tP = wt(9, "pior");
    const cam = camAt(t, [[INI[9], 960, 560, 1.06], [tP - .3, 960, 520, 1]]);
    telaGrande(t, cam);
    fileiraMini(t, 760, 560, [5, 8, 2, 4, 9], 4, seg(t, INI[9] + .1, INI[9] + .5), tT, .45);
    leo(1600, 780, .66, [[INI[9], "foco"], [tT, "preocupada"], [tP - .05, "triste"]], t);
    const n = Math.max(0, Math.min(5, Math.floor((t - tT) / .45) + 1));
    tela(); placar(960, 140, t < tT ? 0 : n, seg(t, INI[9] + .1, INI[9] + .4), 0, t);
    const kp = seg(t, tP - .1, tP + .5); if (kp > 0) { palavraMascara("PIOR CASO", 760, 820, kp, 80); pilula("demora mais", 760, 905, seg(t, wt(9, "demora") - .1, wt(9, "demora") + .3), "#e11d48", 30); }
  } };

/* ================= cena 10 — MIL ARMÁRIOS ================= */
CENAS[10] = { chip: "MIL ARMÁRIOS",
  sons() { return [[wt(10, "mil"), "voa"], [wt(10, "melhor"), "pop"], [wt(10, "pior"), "alerta"], [wt(10, "lenta"), "desce"]]; },
  draw(t) {
    const tM = wt(10, "mil"), tB = wt(10, "melhor"), tW = wt(10, "pior"), tL = wt(10, "lenta");
    const z = Math.exp(lerp(Math.log(1), Math.log(.12), eio(seg(t, tM - .3, tM + 2.2)))), cx = lerp(960, 960 + 4200, eio(seg(t, tM - .3, tM + 2.2)));
    const cam = [cx, 560, z];
    corredor(t, cam);
    for (let i = 0; i < 1000; i++) { const x = AX(0) + i * 46 - 260 * 0; if (i < 5) { armario(AX(i), AY, LISTA[i], 0, 0, 1, t, 0); continue; } if (x < cx - 960 / z - 200 || x > cx + 960 / z + 200) continue;
      g.fillStyle = i % 100 === 99 ? "#facc15" : "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 2 / z * .3 + 1; rr(AX(4) + 150 + (i - 5) * 46, AY - 200, 40, 400, 6); g.fill(); g.stroke(); }
    tela();
    pilula("1.000 armários", 960, 260, seg(t, tM + .3, tM + .7), "#fff", 50);
    pilula("melhor caso: 1 comparação", 960, 380, seg(t, tB - .05, tB + .3), "#16a34a", 40);
    pilula("pior caso: 1.000 comparações", 960, 470, seg(t, tW - .05, tW + .3), "#e11d48", 40);
    const kL = seg(t, tL - .1, tL + .4); if (kL > 0) { g.save(); g.globalAlpha *= kL; txt("🐢", 960 + Math.sin(t * 2) * 40, 640, 120, 900, NAVY); g.restore(); pilula("mais comparações = busca mais lenta", 960, 790, kL, YEL, 38); }
  } };

/* ================= cena 11 — EFICIÊNCIA ================= */
CENAS[11] = { chip: "EFICIÊNCIA",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "eficiencia"), "ding"], [wt(11, "qualquer"), "pop"], [wt(11, "grandes"), "desce"]]; },
  draw(t) {
    const tE = wt(11, "eficiencia"), tQ = wt(11, "qualquer"), tG = wt(11, "grandes");
    const cam = camAt(t, [[INI[11], 960, 520, 1.08], [tE - .3, 960, 540, 1], [tG - .3, 1100, 560, 1.04]]);
    telaGrande(t, cam);
    // a balança: trabalho × resultado
    const kb = seg(t, INI[11] + .2, INI[11] + .7) * (1 - seg(t, tQ - .4, tQ)), inc = Math.sin(t * 1.5) * .08;
    if (kb > 0) { g.save(); g.globalAlpha *= kb; g.translate(960, 520); g.strokeStyle = NAVY; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 220); g.lineTo(0, -60); g.stroke(); g.rotate(inc); g.beginPath(); g.moveTo(-320, -60); g.lineTo(320, -60); g.stroke();
      [[-320, "trabalho", "#f59e0b"], [320, "resultado", "#16a34a"]].forEach(([x, s, c]) => { g.save(); g.translate(x, -60); g.rotate(-inc); g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, 120); g.lineTo(0, 0); g.lineTo(60, 120); g.stroke(); g.fillStyle = c; rr(-110, 110, 220, 70, 20); g.fill(); g.stroke(); txt(s, 0, 146, 32, 900, "#fff"); g.restore(); }); g.restore(); }
    // ordenada ou não: funciona nas duas
    const kq = seg(t, tQ - .1, tQ + .4);
    [[[2, 4, 5, 8, 9], "ordenada", 600], [[5, 8, 2, 9, 4], "desordenada", 1320]].forEach(([l, s, x], j) => cartaoBranco(x, 520, 560, 260, kq, (j - .5) * .04, () => {
      txt(s, 0, -80, 34, 900, COR_LISTA); l.forEach((v, i) => { g.fillStyle = "#e0e7ff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-230 + i * 94, -30, 80, 80, 14); g.fill(); g.stroke(); txt(String(v), -190 + i * 94, 12, 40, 900, NAVY); });
      visto(240, -100, 30, seg(t, tQ + .3 + j * .2, tQ + .6 + j * .2), false); }));
    tela();
    palavraMascara("EFICIÊNCIA", 960, 220, seg(t, tE - .1, tE + .5), 96);
    pilula("quanto trabalho para resolver o problema", 960, 320, seg(t, tE + .2, tE + .6) * (1 - seg(t, tQ - .4, tQ)), "#7c3aed", 36);
    const kg = seg(t, tG - .1, tG + .4); if (kg > 0) { pilula("🐢 lista grande = busca lenta", 960, 830, kg, "#e11d48", 38); }
  } };

/* ================= cena 12 — NO EDITOR DE BLOCOS ================= */
const GAV = [["📺", "Mostrar", COR_BLOCO.mostrar], ["🔢", "Número", COR_BLOCO.numero], ["📦", "Variável", COR_BLOCO.variavel], ["🔀", "Se", "#5b80a5"], ["👉", "Para cada", "#5ba55b"], ["📝", "Listas", COR_LISTA], ["🔤", "Texto", "#5ba58c"]];
const L12 = [5, 8, 2, 9, 4], L12W = ["cinco", "oito", "dois", "nove", "quatro"];
function lista12(x, y, t, kItem, brilhoI) {
  const cw = 66; g.save(); g.translate(x, y);
  g.fillStyle = COR_LISTA; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-26, -96, cw * 5 + 52, 200, 26); g.fill(); g.stroke(); txt("📝 lista", cw * 2.5, -62, 32, 900, "#fff");
  L12.forEach((v, i) => { const xx = i * cw, k = kItem(i); g.fillStyle = "rgba(255,255,255,.25)"; rr(xx + 3, -32, cw - 6, 84, 14); g.fill();
    const b = brilhoI(i); if (b > 0) brilho(xx + cw / 2, 10, 80, b, t, v === 9 ? "74,222,128" : "253,224,71");
    if (k > 0) { const z = back(cl(k)); g.save(); g.translate(xx + cw / 2, 10); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-32, -32, 64, 64, 12); g.fill(); g.stroke(); txt(String(v), 0, 3, 34, 900, NAVY); g.restore(); } });
  g.restore();
}
CENAS[12] = { chip: "NO EDITOR",
  sons() { const s = [[INI[12] + .1, "whoosh"], [wt(12, "variavel"), "click"], [wt(12, "Dentro"), "click"], [wt(12, "item"), "click"], [wt(12, "mostrar"), "click"], [wt(12, "alterar"), "click"], [wt(12, "Rode"), "click"], [wt(12, "Achei", 1), "ding"]]; L12W.forEach(w => s.push([wt(12, w), "tique"])); return s; },
  draw(t) {
    const tV = wt(12, "variavel"), tD = wt(12, "Dentro"), tI = wt(12, "item"), tM = wt(12, "mostrar"), tA = wt(12, "alterar"), tR = wt(12, "Rode"), tF = wt(12, "Achei", 1);
    const cam = camAt(t, [[INI[12], 960, 540, .94], [wt(12, "lista") - .3, 1300, 420, 1.06], [tV - .3, 820, 440, 1.04], [tD - .3, 820, 520, 1.02], [tR - .3, 1000, 560, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(30, 150, 1540, 720, GAV, tA < t ? 2 : tM < t ? 6 : tI < t ? 3 : tD < t ? 4 : 2, seg(t, INI[12] + .2, INI[12] + .5), t);
    // quando roda: pos sobe 1, 2, 3, 4 e cada item acende
    const run = i => i > 3 ? 0 : seg(t, tR + .3 + i * .35, tR + .5 + i * .35) * (1 - seg(t, tR + .6 + i * .35, tR + .9 + i * .35) * (i === 3 ? 0 : 1));
    lista12(1600, 300, t, i => seg(t, wt(12, L12W[i]) - .05, wt(12, L12W[i]) + .3), run);
    const pos = t < tR + .3 ? 1 : Math.min(4, 1 + Math.floor((t - tR - .3) / .35));
    const kD = seg(t, tD - .1, tD + .4), kI = seg(t, tI - .1, tI + .4);
    if (kD > 0) { g.save(); g.globalAlpha *= cl(kD * 2); g.fillStyle = "#5ba55b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(325, 440, 40, 320, 0); g.fill(); g.stroke(); rr(325, 750, 340, 34, [0, 0, 14, 14]); g.fill(); g.stroke(); g.restore(); }
    if (kI > 0) { g.save(); g.globalAlpha *= cl(kI * 2); g.fillStyle = "#5b80a5"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(345, 540, 40, 110, 0); g.fill(); g.stroke(); rr(345, 640, 300, 30, [0, 0, 14, 14]); g.fill(); g.stroke(); g.restore(); }
    bloco(325, 250, ["definir", { s: "pos", tipo: "var" }, "para", { s: "1", brilho: seg(t, wt(12, "um") - .1, wt(12, "um") + .3) * (1 - seg(t, wt(12, "um") + .8, wt(12, "um") + 1.2)) }], seg(t, tV - .1, tV + .4), t, { cor: COR_BLOCO.variavel });
    bloco(325, 356, ["para cada item", { s: "x", tipo: "var" }, "na lista", { s: "lista", tipo: "var" }], kD, t, { cor: "#5ba55b" });
    bloco(345, 456, ["se", { s: "x = 9", brilho: seg(t, wt(12, "igual") - .1, wt(12, "igual") + .3) * (1 - seg(t, wt(12, "igual") + .9, wt(12, "igual") + 1.3)) }], kI, t, { cor: "#5b80a5" });
    bloco(365, 556, ["mostrar na tela", "criar texto com", { s: "“Achei na posição ”" }, { s: "pos", tipo: "var" }], seg(t, tM - .1, tM + .4), t, { cor: COR_BLOCO.mostrar });
    bloco(345, 666, ["alterar", { s: "pos", tipo: "var" }, "por", { s: "1" }], seg(t, tA - .1, tA + .4), t, { cor: COR_BLOCO.variavel });
    // a variável pos (ficha) com o valor de agora
    const kp = seg(t, tV, tV + .4); if (kp > 0) cartaoBranco(1790, 510, 160, 130, kp, .03, () => { txt("pos", 0, -40, 30, 900, COR_BLOCO.variavel); txt(String(pos), 0, 22, 64, 900, NAVY); });
    botaoRodar(1200, 800, seg(t, tR - .1, tR + .3), t);
    telaSaida(1600, 640, 330, 230, ["Achei na", "posição 4"], seg(t, tF - .15, tF + .4), t);
    tela();
  } };

/* ================= cena 13 — VITÓRIA: a chave na 7ª gaveta ================= */
CENAS[13] = { chip: "MISSÃO CUMPRIDA",
  sons() { const s = [[INI[13] + .1, "whoosh"]]; for (let i = 0; i < 7; i++) s.push([wt(13, "gaveta") + i * .55, "click"]); s.push([wt(13, "ela"), "ding"], [wt(13, "cumprida"), "festa"]); return s; },
  draw(t) {
    const tG = wt(13, "gaveta"), tEl = wt(13, "ela"), tCu = wt(13, "cumprida");
    const cam = camAt(t, pullback(INI[13] + .2, 1.6, [1240, 420, 1.3], [1060, 540, .98], INI[13]));
    sala(t, cam);
    const aberta = i => i < 6 ? seg(t, tG + i * .55, tG + i * .55 + .25) * (1 - seg(t, tG + i * .55 + .4, tG + i * .55 + .55)) : i === 6 ? seg(t, tG + 6 * .55, tG + 6 * .55 + .3) : 0;
    armarioGavetas(1240, 520, t, aberta, 6);
    const n = t < tG ? 0 : Math.min(7, Math.floor((t - tG) / .55) + 1);
    leo(640, 690, .78, [[INI[13], "foco"], [tEl - .05, "maravilhada"], [tCu - .05, "orgulhosa"]], t);
    bia(330, 700, .74, [[INI[13], "curiosa"], [tEl, "animada"]], t);
    tela(); placar(960, 120, n, seg(t, tG - .3, tG), seg(t, tEl - .05, tEl + .3) * (1 - seg(t, tEl + .8, tEl + 1.3)), t);
    pilula("7 comparações", 640, 230, seg(t, wt(13, "Sete") - .05, wt(13, "Sete") + .3), YEL, 40);
    palavra("MISSÃO CUMPRIDA!", 960, 330, seg(t, tCu, tCu + .4), 80); confete(t, tCu, 960, 360);
  } };

/* ================= cena 14 — ONDE EU USO ISSO? ================= */
CENAS[14] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "foto"), "pop"], [wt(14, "nome"), "pop"], [wt(14, "Control"), "click"], [wt(14, "palavra"), "ding"]]; },
  draw(t) {
    const tF = wt(14, "foto"), tN = wt(14, "nome"), tC = wt(14, "Control"), tP = wt(14, "palavra");
    const cam = camAt(t, [[INI[14], 960, 540, 1.04], [tF - .3, 480, 520, 1.12], [tN - .3, 960, 520, 1.1], [tC - .3, 1440, 520, 1.12], [FIMC[14] - 1.2, 960, 540, 1, "out"]]);
    telaGrande(t, cam);
    // 1) galeria do celular rolando
    adesivo(fora => { rr(-180, -300, 360, 600, 44); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill(); g.save(); rr(-156, -262, 312, 524, 22); g.clip(); g.fillStyle = "#f8fafc"; g.fillRect(-156, -262, 312, 524);
      const rol = Math.max(0, t - tF) * 90 % 300; for (let i = 0; i < 18; i++) { const c = i % 3, l = Math.floor(i / 3), y = -250 + l * 100 - rol; g.fillStyle = `hsl(${(i * 53) % 360},70%,70%)`; rr(-146 + c * 100, y, 92, 92, 10); g.fill(); }
      g.restore(); txt("🖼️ galeria", 0, -230 + 0, 0, 900, NAVY); }, 480, 500, .95, -.03, seg(t, tF - .1, tF + .4));
    pilula("uma por uma = busca sequencial", 480, 840, seg(t, tF + .4, tF + .8) * (1 - seg(t, tN - .3, tN)), "#16a34a", 28);
    // 2) lista de aprovados fora de ordem, com o dedo descendo
    cartaoBranco(960, 500, 440, 560, seg(t, tN - .1, tN + .4), .02, () => { txt("📋 aprovados", 0, -230, 34, 900, NAVY);
      const nomes = ["Marcos", "Ana", "Yasmin", "Pedro", "Clara", "Você ✓", "Rafa"], d = Math.min(5, Math.max(0, (t - tN) / .45));
      nomes.forEach((s, i) => { const y = -160 + i * 62; if (Math.round(d) === i) { g.fillStyle = "#fef9c3"; rr(-190, y - 26, 380, 52, 12); g.fill(); } txt(s, -150, y, 30, 800, i === 5 && d >= 5 ? "#15803d" : NAVY, "left"); });
      txt("👉", -190, -160 + d * 62, 40, 900, NAVY); });
    // 3) navegador com Ctrl + F
    cartaoBranco(1440, 500, 460, 520, seg(t, tC - .1, tC + .4), -.02, () => {
      g.fillStyle = "#e2e8f0"; rr(-230, -260, 460, 60, [30, 30, 0, 0]); g.fill(); [-190, -160, -130].forEach((x, i) => { g.fillStyle = ["#f87171", "#fbbf24", "#4ade80"][i]; g.beginPath(); g.arc(x, -230, 9, 0, 7); g.fill(); });
      const kk = seg(t, tC - .05, tC + .3); g.fillStyle = kk > 0 ? "#fde68a" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-200, -180, 400, 54, 12); g.fill(); g.stroke(); txt("🔎 chave", -170, -152, 28, 800, NAVY, "left");
      for (let i = 0; i < 6; i++) { const y = -90 + i * 50, marcada = i === 4 && t > tP; g.fillStyle = "#cbd5e1"; rr(-200, y - 10, 400, 20, 10); g.fill(); if (marcada) { g.fillStyle = YEL; rr(-40, y - 18, 130, 36, 8); g.fill(); txt("chave", 25, y, 26, 900, NAVY); } }
      const lin = Math.min(4, Math.max(0, (t - tC - .4) / .4)); if (t > tC && t < tP + .5) { g.strokeStyle = "#e11d48"; g.lineWidth = 4; g.beginPath(); g.moveTo(-215, -90 + lin * 50 - 20); g.lineTo(-215, -90 + lin * 50 + 20); g.stroke(); } });
    const kt = seg(t, tC - .05, tC + .3); if (kt > 0) { ["Ctrl", "F"].forEach((s, i) => { const x = 1360 + i * 160; adesivo(fora => { rr(-64, -46, 128, 92, 18); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); txt(s, 0, 3, 40, 900, NAVY); }, x, 830, 1, 0, kt); }); }
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, FIMC[13] + .1, FIMC[13] + .5) * (1 - seg(t, tF - .4, tF)), 76);
  } };

/* ================= cena 15 — CARTÃO FINAL ================= */
CENAS[15] = { chip: "",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[15], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    sala(t, cam);
    leo(480, 720, .72, [[INI[15], "feliz"]], t); bia(1460, 720, .7, [[INI[15], "animada"]], t);
    g.save(); g.translate(600, 520); g.rotate(Math.sin(t * 3) * .4); g.font = "80px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("🔑", 0, 0); g.restore();
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[15] + .1, INI[15] + .5), 76);
    const kf = eout(seg(t, INI[15] + .3, INI[15] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
