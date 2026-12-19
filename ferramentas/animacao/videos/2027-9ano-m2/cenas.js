/* ============================================================================
   9º ano · Missão 2 · ÁRVORES: A RAIZ FICA EM CIMA! — animação em código (19/12/2026)
   MUNDO DO VÍDEO: dentro do computador do Rafa existe uma árvore gigante plantada de cabeça para
   baixo: a raiz brilha lá em cima (Documentos), os galhos descem como pastas e os arquivos são as
   folhas. O Rafa desce de galho em galho (os níveis) até achar o mapa.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const JULIA9 = { camisa: "#0d9488", cabelo: "#3b2414", tipo: "longo", pele: "#c68a5e", calca: "#1e3a8a", enfeite: "estrela" };
const RAFA9 = { camisa: "#7c3aed", cabelo: "#1c1310", tipo: "curto", pele: "#f1c7a0", calca: "#334155" };
const julia = (x, y, s, keys, t, passo) => pers(JULIA9, x, y, s, keys, t, { passo: passo || 0 });
const rafa = (x, y, s, keys, t, passo) => pers(RAFA9, x, y, s, keys, t, { passo: passo || 0 });
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

/* ---------------- a árvore das pastas ---------------- */
// id: [x, y, rótulo, ícone, nível, pai]
const AR = { D: [960, 250, "Documentos", "📁", 0, null], S: [600, 520, "Escola", "📁", 1, "D"], F: [1320, 520, "Fotos", "📁", 1, "D"],
  R: [400, 790, "redação.txt", "📄", 2, "S"], M: [800, 790, "mapa.png", "🗺️", 2, "S"], A: [1320, 790, "aniversário.jpg", "🖼️", 2, "F"] };
const AIDS = ["D", "S", "F", "R", "M", "A"];
const CX = 960, CY = 520;
/** desenho "de árvore de verdade" (galhos marrons, folhas verdes, raiz brilhando) */
function arvoreNatural(t, k) {
  if (k <= 0) return; g.save(); g.globalAlpha *= k; g.lineCap = "round";
  AIDS.forEach(id => { const [x, y, , , , p] = AR[id]; if (!p) return; const [px, py] = AR[p]; g.strokeStyle = "#7c4a1e"; g.lineWidth = AR[id][4] === 1 ? 46 : 30; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px, (py + y) / 2, x, y); g.stroke(); });
  g.strokeStyle = "#7c4a1e"; g.lineWidth = 70; g.beginPath(); g.moveTo(960, 250); g.lineTo(960, 120); g.stroke();
  // folhagem nas pontas
  ["R", "M", "A"].forEach((id, i) => { const [x, y] = AR[id]; for (let j = 0; j < 7; j++) { const a = j / 7 * 6.28 + t * .3, r = 60 + 20 * Math.sin(j * 3 + i); g.fillStyle = j % 2 ? "#22c55e" : "#16a34a"; g.beginPath(); g.arc(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .5, 56, 0, 7); g.fill(); } });
  // raiz brilhante
  brilho(960, 220, 160, .9, t); for (let j = 0; j < 6; j++) { g.strokeStyle = "#a16207"; g.lineWidth = 14; g.beginPath(); g.moveTo(960, 220); g.quadraticCurveTo(960 + (j - 2.5) * 50, 160, 960 + (j - 2.5) * 90, 80 + (j % 2) * 30); g.stroke(); }
  g.restore();
}
/** a árvore como grafo: o = { are(id), no(id), nome(id), luz(id), luzNo(id), cor } */
function arvoreGrafo(t, o) {
  const f = (fn, a, d) => fn ? fn(a) : d;
  AIDS.forEach(id => { const [x, y, , , , p] = AR[id]; if (!p) return; const k = f(o.are, id, 1); if (k <= 0) return; const [px, py] = AR[p], L = f(o.luz, id, 0);
    const xe = lerp(px, x, eio(cl(k))), ye = lerp(py, y, eio(cl(k)));
    g.save(); g.lineCap = "round"; if (L > 0) { g.strokeStyle = `rgba(253,224,71,${.35 * L})`; g.lineWidth = 34; g.beginPath(); g.moveTo(px, py); g.lineTo(xe, ye); g.stroke(); }
    g.strokeStyle = L > .5 ? "#fde047" : "#93c5fd"; g.lineWidth = 12; g.beginPath(); g.moveTo(px, py); g.lineTo(xe, ye); g.stroke(); g.restore(); });
  AIDS.forEach(id => { const k = f(o.no, id, 1); if (k <= 0) return; const [x, y, nome, ic, nv] = AR[id], L = f(o.luzNo, id, 0), z = back(cl(k)), kn = f(o.nome, id, 0);
    if (L > 0) brilho(x, y, 120, L, t);
    g.save(); g.translate(x, y); g.scale(z, z);
    g.font = `900 ${nv === 2 ? 30 : 34}px ${F}`; const wT = g.measureText(nome).width + 120, w = kn > 0 ? lerp(104, wT, eout(cl(kn))) : 104;
    g.fillStyle = L > .5 ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-w / 2, -52, w, 104, 52); g.fill(); g.stroke();
    if (kn > 0) { emoji(ic, -w / 2 + 44, 4, 44); g.save(); g.globalAlpha *= cl(kn * 2 - 1); txt(nome, 34, 4, nv === 2 ? 30 : 34, 900, NAVY); g.restore(); } else emoji(ic, 0, 4, 50);
    g.restore(); });
}
function fundoPC(t, cam) {
  fundoCor("#0b1530", "#1e1b4b");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.strokeStyle = "rgba(96,165,250,.13)"; g.lineWidth = 2; for (let x = -1500; x < 3500; x += 90) { g.beginPath(); g.moveTo(x, -800); g.lineTo(x, 2000); g.stroke(); } for (let y = -800; y < 2000; y += 90) { g.beginPath(); g.moveTo(-1500, y); g.lineTo(3500, y); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
}

/* ---------------- o quarto do Rafa e o computador ---------------- */
function quarto(t, cam) {
  fundoCor("#dbeafe", "#bfdbfe");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#e0e7ff"; g.fillRect(-1200, 0, 4400, 720);
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(160, 150, 280, 220, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(300, 150); g.lineTo(300, 370); g.moveTo(160, 260); g.lineTo(440, 260); g.stroke();
  g.fillStyle = "#fef3c7"; rr(1600, 170, 200, 150, 10); g.fill(); g.stroke(); g.fillStyle = "#38bdf8"; g.beginPath(); g.arc(1700, 245, 50, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#22c55e"; g.beginPath(); g.arc(1685, 230, 22, 0, 7); g.fill();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#a16207"; g.fillRect(-2000, 720, 6000, 1400); g.fillStyle = "#854d0e"; g.fillRect(-2000, 716, 6000, 10);
  // mesa
  g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(820, 640, 760, 40, 8); g.fill(); g.stroke(); g.fillRect(860, 680, 30, 220); g.fillRect(1510, 680, 30, 220);
}
/** monitor com janelas de pasta empilhadas; nJan = quantas janelas; abrir(i) 0..1 */
function monitor(x, y, t, nJan, kMapa, rotulos) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#1f2937"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-300, -220, 600, 380, 20); g.fill(); g.stroke(); g.fillRect(-30, 160, 60, 70); rr(-120, 225, 240, 22, 10); g.fill();
  g.save(); rr(-280, -200, 560, 340, 10); g.clip(); g.fillStyle = "#e2e8f0"; g.fillRect(-280, -200, 560, 340);
  for (let i = 0; i < nJan.length; i++) { const k = nJan[i]; if (k <= 0) continue; const z = back(cl(k)), ox = -230 + i * 60, oy = -170 + i * 44;
    g.save(); g.translate(ox + 170, oy + 100); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-170, -100, 340, 200, 10); g.fill(); g.stroke(); g.fillStyle = "#3b82f6"; rr(-170, -100, 340, 32, [10, 10, 0, 0]); g.fill();
    txt(rotulos ? rotulos[i] : "📁 pasta", -150, -84, 20, 800, "#fff", "left");
    for (let j = 0; j < 3; j++) emoji("📁", -110 + j * 110, 20, 52);
    g.restore(); }
  if (kMapa > 0) { const z = back(cl(kMapa)); g.save(); g.translate(0, -20); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-150, -110, 300, 220, 12); g.fill(); g.stroke(); emoji("🗺️", 0, -10, 110); txt("mapa.png", 0, 80, 26, 900, NAVY); g.restore(); }
  g.restore(); g.restore();
}

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "raiz") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .7], [FIMC[0], 960, 600, .62, "out"]]);
    fundoPC(t, cam);
    arvoreGrafo(t, { are: id => seg(t, .2 + AR[id][4] * .5, .7 + AR[id][4] * .5), no: id => seg(t, .1 + AR[id][4] * .5, .4 + AR[id][4] * .5), luzNo: id => id === "D" ? 1 : 0 });
    tela();
    letraJanela("ÁRVORES", 960, 290, 230, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#22c55e"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      c2.strokeStyle = "#14532d"; c2.lineWidth = 8; c2.lineCap = "round";
      const galho = (x, y, a, n, l) => { if (n === 0) return; const x2 = x + Math.sin(a) * l, y2 = y + Math.cos(a) * l; c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x2, y2); c2.stroke(); galho(x2, y2, a - .5 - .1 * Math.sin(tt), n - 1, l * .7); galho(x2, y2, a + .5 + .1 * Math.sin(tt), n - 1, l * .7); };
      for (let i = 0; i < 4; i++) galho(w * (.12 + i * .25), 0, 0, 5, h * .3); }, t);
    palavraMascara("A RAIZ FICA EM CIMA!", 960, 500, seg(t, wt(0, "raiz") - .15, wt(0, "raiz") + .6), 72);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 610, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 654, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: cadê o mapa? ================= */
CENAS[1] = { chip: "CADÊ O MAPA?",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "salvou"), "click"], [wt(1, "cade"), "misterio"], [wt(1, "pasta", 0), "click"], [wt(1, "pasta", 1), "click"], [wt(1, "pasta", 2), "click"], [wt(1, "Onde"), "alerta"]]; },
  draw(t) {
    const tMa = wt(1, "mapa"), tSa = wt(1, "salvou"), tCa = wt(1, "cade"), tP = [0, 1, 2].map(n => wt(1, "pasta", n)), tOn = wt(1, "Onde");
    const cam = camAt(t, [[INI[1], 1000, 520, 1], [tCa - .3, 1100, 480, 1.08], [tOn - .3, 760, 400, 1.35]]);
    quarto(t, cam);
    monitor(1200, 420, t, tP.map(q => seg(t, q - .05, q + .3)), seg(t, tMa, tMa + .3) * (1 - seg(t, tSa + .6, tSa + 1)));
    rafa(720, 700, .66, [[INI[1], "orgulhosa"], [tSa, "feliz"], [tCa - .05, "confusa"], [tOn - .05, "preocupada"]], t);
    pilula("📂 mapa.png… cadê?", 720, 290, seg(t, tCa - .05, tCa + .3) * (1 - seg(t, tOn - .3, tOn)), "#fff", 32);
    const kq = seg(t, tOn - .1, tOn + .3); if (kq > 0) { const z = back(kq); g.save(); g.translate(720, 280); g.scale(z, z); txt("?", 0, 0, 120, 900, "#e11d48"); g.restore(); }
    tela();
  } };

/* ================= cena 2 — PASTA ================= */
CENAS[2] = { chip: "PASTA",
  sons() { return [[wt(2, "Pasta"), "ding"], [wt(2, "gaveta"), "pop"], [wt(2, "outras"), "pop"], [wt(2, "sorriu"), "sino"]]; },
  draw(t) {
    const tP = wt(2, "Pasta"), tG = wt(2, "gaveta"), tO = wt(2, "outras"), tS = wt(2, "sorriu"), tAr = wt(2, "arvore");
    const cam = camAt(t, [[INI[2], 960, 520, 1], [tS - .3, 860, 500, 1.04]]);
    quarto(t, cam);
    monitor(1200, 420, t, [1, 1, 1], 0);
    rafa(720, 700, .66, [[INI[2], "preocupada"], [tS, "curiosa"]], t);
    julia(330, 705, .64, [[INI[2], "pensando"], [tS - .05, "feliz"], [tAr, "explicando"]], t, 0);
    const kl = seg(t, tS, tS + .3); if (kl > 0) { const z = back(kl); g.save(); g.translate(330, 270); g.scale(z, z); emoji("💡", 0, 0, 90); g.restore(); }
    tela();
    const kc = seg(t, tP - .1, tP + .4) * (1 - seg(t, tS - .3, tS));
    cartaoBranco(1340, 470, 620, 500, kc, -.02, () => {
      emoji("📁", -120, 10, 230); const ki = seg(t, tO - .05, tO + .5); if (ki > 0) { g.save(); g.translate(130 * eout(ki), -40 - 60 * eout(ki)); g.rotate(.15 * ki); emoji("📁", 0, 0, 140); g.restore(); }
      txt("📄", 130, 140, 70, 400, NAVY); });
    palavraMascara("PASTA", 1250, 210, kc, 90);
    pilula("guarda e organiza arquivos, como uma gaveta", 1100, 800, seg(t, tG - .05, tG + .3) * (1 - seg(t, tS - .3, tS)), YEL, 32);
    pilula("pasta dentro de pasta", 1340, 700, seg(t, tO - .05, tO + .3) * (1 - seg(t, tS - .3, tS)), "#93c5fd", 30);
    pilula("é só entender a ÁRVORE!", 760, 200, seg(t, tAr - .05, tAr + .3), "#0d9488", 36, "#fff");
  } };

/* ================= cena 3 — DENTRO DO COMPUTADOR: a árvore de cabeça para baixo ================= */
CENAS[3] = { chip: "DENTRO DO COMPUTADOR",
  sons() { return [[wt(3, "entrar"), "voa"], [wt(3, "arvore", 0), "pop"], [wt(3, "cabeca"), "match"], [wt(3, "raiz"), "ding"], [wt(3, "folhas"), "tique"]]; },
  draw(t) {
    const tE = wt(3, "entrar"), tA = wt(3, "arvore", 0), tCb = wt(3, "cabeca"), tR = wt(3, "raiz"), tFo = wt(3, "folhas");
    if (t < tA - .2) { // mergulho no monitor
      const cam = camAt(t, [[INI[3], 1100, 480, 1], [tE, 1100, 480, 1.05], [tA - .2, 1200, 400, 3.2, "in"]]);
      quarto(t, cam); monitor(1200, 420, t, [1, 1, 1], 0); rafa(720, 700, .66, [[INI[3], "curiosa"]], t); tela();
      riscosVelocidade(960, 540, 0, seg(t, tE, tA - .2), t); return;
    }
    const cam = camAt(t, [[tA - .2, 960, 520, .78], [tCb + 1, 960, 520, .85]]);
    fundoPC(t, cam);
    const giro = EASE.mola(seg(t, tCb - .1, tCb + 1.1));
    g.save(); g.translate(CX, CY); g.rotate(Math.PI * (1 - giro)); g.translate(-CX, -CY); arvoreNatural(t, seg(t, tA - .2, tA + .3)); g.restore();
    tela();
    pilula("RAIZ ⬆ em cima", 1700, 300, seg(t, tR - .05, tR + .3), YEL, 34);
    pilula("FOLHAS ⬇ embaixo", 1700, 780, seg(t, tFo - .05, tFo + .3), "#22c55e", 34, "#fff");
  } };

/* ================= cena 4 — UM GRAFO ESPECIAL: a raiz ================= */
const CAM_A = [960, 540, .9];
CENAS[4] = { chip: "A RAIZ",
  sons() { return [[wt(4, "grafo"), "match"], [wt(4, "vertices"), "pop"], [wt(4, "arestas"), "pop"], [wt(4, "raiz"), "ding"], [wt(4, "Documentos"), "pop"]]; },
  draw(t) {
    const tG = wt(4, "grafo"), tV = wt(4, "vertices"), tAr = wt(4, "arestas"), tR = wt(4, "raiz"), tD = wt(4, "Documentos");
    const cam = camAt(t, [[INI[4], 960, 520, .85], [tR - .3, 960, 470, .95]]);
    fundoPC(t, cam);
    const m = seg(t, tG - .1, tG + .8);
    arvoreNatural(t, 1 - m);
    arvoreGrafo(t, { are: () => m, no: () => m, nome: id => id === "D" ? seg(t, tD - .05, tD + .4) : 0,
      luzNo: id => id === "D" ? seg(t, tR - .1, tR + .3) : seg(t, tV - .1, tV + .1) * (1 - seg(t, tV + .6, tV + .9)),
      luz: () => seg(t, tAr - .1, tAr + .1) * (1 - seg(t, tAr + .6, tAr + .9)) });
    tela();
    pilula("vértices = pontos", 1690, 560, seg(t, tV - .05, tV + .3), "#fff", 32);
    pilula("arestas = linhas", 1690, 650, seg(t, tAr - .05, tAr + .3), "#93c5fd", 32);
    pilula("RAIZ = vértice do topo", 1690, 300, seg(t, tR - .05, tR + .35), YEL, 32);
  } };

/* ================= cena 5 — PAI E FILHOS ================= */
CENAS[5] = { chip: "PAI E FILHO",
  sons() { return [[wt(5, "pai"), "ding"], [wt(5, "filhos"), "pop"], [wt(5, "Escola"), "pop"], [wt(5, "Fotos"), "pop"], [wt(5, "filha", 1), "tique"]]; },
  draw(t) {
    const tPa = wt(5, "pai"), tFi = wt(5, "filhos"), tS = wt(5, "Escola"), tF = wt(5, "Fotos"), tFa = wt(5, "filha", 1);
    const cam = camAt(t, [[INI[5], 960, 470, .95], [tFa - .3, 780, 430, 1.05]]);
    fundoPC(t, cam);
    arvoreGrafo(t, { no: id => AR[id][4] < 2 ? 1 : 0, are: id => AR[id][4] < 2 ? 1 : 0,
      nome: id => id === "D" ? 1 : id === "S" ? seg(t, tS - .05, tS + .4) : id === "F" ? seg(t, tF - .05, tF + .4) : 0,
      luzNo: id => id === "D" ? seg(t, tPa - .1, tPa + .3) * (1 - seg(t, tFi + .8, tFi + 1.2)) : (id === "S" || id === "F") ? seg(t, tFi - .1, tFi + .3) * (id === "F" ? 1 - seg(t, tFa - .3, tFa) : 1) : 0,
      luz: id => id === "S" ? seg(t, tFa - .1, tFa + .3) : 0 });
    pilula("PAI", 960, 140, seg(t, tPa - .05, tPa + .3), YEL, 40);
    pilula("FILHO", 600, 410, seg(t, tFi - .05, tFi + .3), "#93c5fd", 34);
    pilula("FILHO", 1320, 410, seg(t, tFi - .05, tFi + .3), "#93c5fd", 34);
    tela();
    pilula("Escola é filha de Documentos", 960, 820, seg(t, tFa - .05, tFa + .3), YEL, 36);
  } };

/* ================= cena 6 — AS FOLHAS ================= */
CENAS[6] = { chip: "AS FOLHAS",
  sons() { return [[wt(6, "folha"), "ding"], [wt(6, "redacao"), "pop"], [wt(6, "mapa"), "pop"], [wt(6, "aniversario"), "pop"]]; },
  draw(t) {
    const tFo = wt(6, "folha"), tAq = wt(6, "arquivos"), kL = { R: wt(6, "redacao"), M: wt(6, "mapa"), A: wt(6, "aniversario") };
    const cam = camAt(t, [[INI[6], 960, 520, .88], [kL.R - .3, 960, 560, .9]]);
    fundoPC(t, cam);
    arvoreGrafo(t, { no: id => AR[id][4] < 2 ? 1 : seg(t, kL[id] - .05, kL[id] + .35), are: id => AR[id][4] < 2 ? 1 : seg(t, kL[id] - .3, kL[id]),
      nome: id => AR[id][4] < 2 ? 1 : seg(t, kL[id], kL[id] + .4), luzNo: id => AR[id][4] === 2 ? seg(t, kL[id], kL[id] + .2) * (1 - seg(t, kL[id] + .8, kL[id] + 1.1)) : 0 });
    tela();
    pilula("FOLHA = vértice sem filhos", 960, 140, seg(t, tFo - .05, tFo + .35), YEL, 38);
    pilula("nas pastas, as folhas são os arquivos", 1690 - 140, 240, seg(t, tAq - .05, tAq + .3), "#22c55e", 28, "#fff");
  } };

/* ================= cena 7 — NÍVEL (profundidade) ================= */
const NIV = [["zero", 0, 250], ["um", 0, 520], ["dois", 0, 790]];
CENAS[7] = { chip: "O NÍVEL",
  sons() { return [[wt(7, "nivel"), "ding"], [wt(7, "zero"), "tique"], [wt(7, "um"), "tique"], [wt(7, "dois"), "tique"]]; },
  draw(t) {
    const tN = wt(7, "nivel"), tw = NIV.map(([w, n]) => wt(7, w, n));
    const cam = camAt(t, [[INI[7], 960, 520, .88], [tw[0] - .3, 900, 520, .88]]);
    fundoPC(t, cam);
    NIV.forEach(([, , y], i) => { const k = seg(t, tw[i] - .05, tw[i] + .3), nx = i + 1 < 3 ? tw[i + 1] : FIMC[7]; const on = k * (1 - seg(t, nx - .2, nx) * .6);
      if (on > 0) { g.fillStyle = `rgba(253,224,71,${.22 * on})`; rr(280, y - 80, 1260, 160, 30); g.fill(); }
      // régua
      g.save(); g.globalAlpha *= seg(t, tN - .1, tN + .4); g.fillStyle = "#1e293b"; g.strokeStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.arc(160, y, 46, 0, 7); g.fill(); g.stroke(); txt(String(i), 160, y + 3, 50, 900, k > 0 ? YEL : "#fff"); g.restore(); });
    g.save(); g.globalAlpha *= seg(t, tN - .1, tN + .4); g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(160, 296); g.lineTo(160, 474); g.moveTo(160, 566); g.lineTo(160, 744); g.stroke(); g.restore();
    arvoreGrafo(t, { nome: () => 1, luzNo: id => { const i = AR[id][4]; return seg(t, tw[i] - .05, tw[i] + .2) * (1 - seg(t, tw[i] + 1, tw[i] + 1.3)); } });
    tela();
    pilula("NÍVEL = passos desde a raiz", 960, 140, seg(t, tN - .05, tN + .35), YEL, 38);
  } };

/* ================= cena 8 — O ÚNICO CAMINHO ================= */
CENAS[8] = { chip: "ÚNICO CAMINHO",
  sons() { return [[wt(8, "Documentos"), "pop"], [wt(8, "Escola"), "voa"], [wt(8, "mapa", 1), "voa"], [wt(8, "unico"), "ding"]]; },
  draw(t) {
    const tD = wt(8, "Documentos"), tS = wt(8, "Escola"), tM = wt(8, "mapa", 1), tU = wt(8, "unico");
    const cam = camAt(t, [[INI[8], 960, 520, .88], [tD - .2, 900, 460, .95], [tM, 760, 600, .95]]);
    fundoPC(t, cam);
    const no = id => (id === "D" || id === "S" || id === "M") ? 1 : 1 - .65 * seg(t, tD, tD + .4);
    g.save(); arvoreGrafo(t, { nome: () => 1, no: () => 1, luzNo: id => id === "D" ? seg(t, tD - .1, tD + .2) : id === "S" ? seg(t, tS - .1, tS + .2) : id === "M" ? seg(t, tM - .1, tM + .2) : 0,
      luz: id => id === "S" ? seg(t, tD, tS) : id === "M" ? seg(t, tS, tM) : 0 }); g.restore();
    // os galhos que não fazem parte ficam escuros
    const kE = seg(t, tD, tD + .4); if (kE > 0) ["F", "R", "A"].forEach(id => { const [x, y] = AR[id]; g.fillStyle = `rgba(11,21,48,${.65 * kE})`; rr(x - 160, y - 62, 320, 124, 50); g.fill(); });
    // o Rafa descendo
    const pts = [AR.D, AR.S, AR.M], u = t < tD ? 0 : t < tS ? seg(t, tD, tS) * .5 : .5 + seg(t, tS, tM) * .5, q = u < .5 ? u * 2 : (u - .5) * 2, a = u < .5 ? pts[0] : pts[1], b = u < .5 ? pts[1] : pts[2];
    rafa(lerp(a[0], b[0], q) + 185, lerp(a[1], b[1], q) - 40, .3, [[INI[8], "foco"], [tM, "maravilhada"]], t);
    tela();
    pilula("ÚNICO CAMINHO", 1690, 300, seg(t, tU - .05, tU + .35), YEL, 40);
  } };

/* ================= cena 9 — AS TRÊS REGRAS ================= */
const REGRAS = [["Primeira", "Tem uma raiz", "tudo começa num lugar só"], ["Segunda", "Não tem voltas", "nenhum ciclo"], ["Terceira", "Um único caminho", "entre dois vértices quaisquer"]];
CENAS[9] = { chip: "AS 3 REGRAS",
  sons() { const s = [[wt(9, "Tres"), "pop"]]; REGRAS.forEach(([w]) => { s.push([wt(9, w), "pop"], [wt(9, w) + .6, "carimbo"]); }); return s; },
  draw(t) {
    const tT = wt(9, "Tres");
    const cam = camAt(t, [[INI[9], 960, 540, 1.04], [FIMC[9], 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    tela(); palavra("O QUE FAZ UMA ÁRVORE?", 900, 190, seg(t, INI[9] + .1, INI[9] + .5), 62); aplicaCam(cam[0], cam[1], cam[2], t);
    REGRAS.forEach(([w, a, b], i) => { const q = wt(9, w), y = 330 + i * 190;
      cartaoBranco(960, y, 1100, 160, seg(t, (i ? q : Math.min(q, tT + .4)) - .1, (i ? q : Math.min(q, tT + .4)) + .4), i % 2 ? .01 : -.01, () => { g.fillStyle = ["#2563eb", "#7c3aed", "#16a34a"][i]; g.beginPath(); g.arc(-470, 0, 44, 0, 7); g.fill(); txt(String(i + 1), -470, 3, 52, 900, "#fff");
        txt(a, -390, -18, 50, 900, NAVY, "left"); txt(b, -390, 36, 32, 700, "#475569", "left"); g.strokeStyle = NAVY; g.lineWidth = 4; g.setLineDash([10, 8]); g.beginPath(); g.arc(460, 0, 50, 0, 7); g.stroke(); g.setLineDash([]); });
      visto(1420, y, 48, seg(t, q + .6, q + .9)); });
  } };

/* ================= cena 10 — O CICLO ================= */
CENAS[10] = { chip: "O CICLO",
  sons() { return [[wt(10, "ciclo"), "ding"], [wt(10, "ligar"), "zum"], [wt(10, "deixa"), "alerta"], [wt(10, "Arvores"), "sumiu"]]; },
  draw(t) {
    const tC = wt(10, "ciclo"), tL = wt(10, "ligar"), tDx = wt(10, "deixa"), tAr = wt(10, "Arvores");
    const tremor = seg(t, tDx - .1, tDx + .2) * (1 - seg(t, tDx + .8, tDx + 1)) * Math.sin(t * 60) * 8;
    const cam = camAt(t, [[INI[10], 960, 520, .88], [tL - .3, 960, 420, 1.02]]);
    fundoPC(t, cam); g.translate(tremor, 0);
    const kLig = seg(t, tL, tL + .5) * (1 - seg(t, tAr, tAr + .4));
    arvoreGrafo(t, { nome: () => 1, luzNo: id => (id === "S" || id === "F" || id === "D") ? kLig * (.5 + .5 * Math.sin(t * 8)) : 0 });
    if (kLig > 0) { const [x1, y1] = AR.S, [x2, y2] = AR.F; g.save(); g.lineCap = "round"; g.strokeStyle = "#ef4444"; g.lineWidth = 14; g.beginPath(); g.moveTo(x1 + 135, y1); g.lineTo(lerp(x1 + 135, x2 - 135, eio(kLig)), y2); g.stroke(); g.restore();
      holofote(960, 430, 380, kLig * .5); }
    tela();
    pilula("CICLO", 960, 140, seg(t, tC - .05, tC + .3), YEL, 44);
    pilula("sai de um vértice e volta a ele, sem repetir aresta", 960, 225, seg(t, tC + .3, tC + .7) * (1 - seg(t, tL - .3, tL)), "#fff", 28);
    const kN = seg(t, tDx - .05, tDx + .3) * (1 - seg(t, tAr - .2, tAr + .1)); if (kN > 0) { const z = back(kN); g.save(); g.translate(960, 820); g.rotate(-.05); g.scale(z, z); g.strokeStyle = "#dc2626"; g.lineWidth = 8; rr(-260, -50, 520, 100, 18); g.stroke(); txt("NÃO É ÁRVORE", 0, 4, 52, 900, "#dc2626"); g.restore(); }
    pilula("✓ Árvores não têm ciclos", 960, 820, seg(t, tAr + .1, tAr + .5), "#16a34a", 38, "#fff");
  } };

/* ================= cena 11 — HIERARQUIA ================= */
function miniArvore(x, y, s, cor, rots) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = cor; g.lineWidth = 6; const P = [[0, -90], [-80, 0], [80, 0], [-120, 90], [-40, 90], [40, 90], [120, 90]], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  E.forEach(([a, b]) => { g.beginPath(); g.moveTo(...P[a]); g.lineTo(...P[b]); g.stroke(); }); P.forEach(([px, py], i) => { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(px, py, 26, 0, 7); g.fill(); g.stroke(); emoji(rots[i] || "", px, py + 2, 28); }); g.restore();
}
const USOS = [["Pastas", "📁 pastas", ["📁", "📁", "📁", "📄", "📄", "📄", "📄"]], ["genealogica", "👪 família", ["👵", "👩", "👨", "🧒", "👧", "👦", "🧒"]], ["mata", "🏆 mata-mata", ["🏆", "⚽", "⚽", "🔵", "🔴", "🟢", "🟡"]], ["organograma", "🏫 organograma", ["🧑‍💼", "👩‍🏫", "👨‍🏫", "🧒", "🧒", "🧒", "🧒"]]];
CENAS[11] = { chip: "HIERARQUIA",
  sons() { const s = [[wt(11, "hierarquia"), "ding"], [wt(11, "geral"), "pop"]]; USOS.forEach(([w]) => s.push([wt(11, w), "pop"])); return s; },
  draw(t) {
    const tH = wt(11, "hierarquia"), tG = wt(11, "geral");
    const cam = camAt(t, pullback(INI[11] + .1, 1.4, [960, 380, 1.25], [960, 540, 1], INI[11]));
    telaGrandeFundo(t, cam, "#eef2f8");
    palavraMascara("HIERARQUIA", 960, 180, seg(t, tH - .1, tH + .5), 88);
    // escada: do mais geral ao mais específico
    const ke = seg(t, tG - .1, tG + .4); if (ke > 0) { g.save(); g.globalAlpha *= ke; ["mais geral", "", "mais específico"].forEach((s, i) => { g.fillStyle = ["#2563eb", "#7c3aed", "#16a34a"][i]; rr(560 + i * 260, 280 + i * 30, 260, 50, 10); g.fill(); if (s) txt(s, 690 + i * 260, 305 + i * 30, 26, 900, "#fff"); }); g.restore(); }
    USOS.forEach(([w, rot, ics], i) => { const k = seg(t, wt(11, w) - .1, wt(11, w) + .4); if (k <= 0) return; const x = 300 + i * 440;
      cartaoBranco(x, 620, 400, 400, k, i % 2 ? .02 : -.02, () => { txt(rot, 0, -160, 34, 900, NAVY); miniArvore(0, 30, 1.1, "#64748b", ics); }); });
  } };

/* ================= cena 12 — VITÓRIA: lá estava o mapa ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "Documentos"), "click"], [wt(12, "Escola"), "click"], [wt(12, "mapa"), "ding"], [wt(12, "cumprida"), "festa"]]; },
  draw(t) {
    const tD = wt(12, "Documentos"), tS = wt(12, "Escola"), tM = wt(12, "mapa"), tCu = wt(12, "cumprida");
    const cam = camAt(t, pullback(tM - .1, 1.4, [1200, 420, 1.6], [960, 520, 1], INI[12]));
    quarto(t, cam);
    monitor(1200, 420, t, [seg(t, tD - .05, tD + .3), seg(t, tS - .05, tS + .3)], seg(t, tM - .05, tM + .4), ["📁 Documentos", "📁 Escola"]);
    rafa(720, 700, .66, [[INI[12], "foco"], [tM, "maravilhada"], [tCu - .05, "orgulhosa"]], t);
    julia(330, 705, .64, [[INI[12], "curiosa"], [tM, "feliz"]], t);
    tela();
    pilula("Documentos › Escola › mapa.png", 960, 860, seg(t, tS + .1, tS + .5), YEL, 32);
    palavra("MISSÃO CUMPRIDA!", 960, 230, seg(t, tCu, tCu + .4), 76); confete(t, tCu, 960, 260);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "pastas"), "pop"], [wt(13, "genealogica"), "pop"], [wt(13, "mata"), "pop"], [wt(13, "campeao"), "festa"]]; },
  draw(t) {
    const tP = wt(13, "pastas"), tG = wt(13, "genealogica"), tM = wt(13, "mata"), tC = wt(13, "campeao");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [tP - .3, 480, 520, 1.12], [tG - .3, 960, 520, 1.1], [tM - .3, 1440, 520, 1.12], [FIMC[13] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 500, 440, 560, seg(t, tP - .1, tP + .4), -.02, () => { txt("📱 pastas do celular", 0, -235, 30, 900, NAVY);
      ["📁 Fotos", "   📁 Férias", "      🖼️ praia.jpg", "📁 Escola", "   📄 trabalho.txt", "📁 Música"].forEach((s, i) => txt(s, -180, -160 + i * 62, 28, 800, NAVY, "left")); });
    cartaoBranco(960, 500, 440, 560, seg(t, tG - .1, tG + .4), .02, () => { txt("👪 árvore genealógica", 0, -235, 30, 900, NAVY); miniArvore(0, 20, 1.35, "#64748b", ["👵", "👩", "👨", "🧒", "👧", "👦", "🧒"]);
      ["avós", "pais", "filhos"].forEach((s, i) => txt(s, -190, -100 + i * 120, 22, 800, "#64748b", "left")); });
    cartaoBranco(1440, 500, 440, 560, seg(t, tM - .1, tM + .4), -.02, () => { txt("⚽ mata-mata", 0, -235, 30, 900, NAVY);
      g.save(); g.scale(1, -1); g.translate(0, -40); miniArvore(0, 0, 1.35, "#64748b", []); g.restore();
      const kt = seg(t, tC - .1, tC + .4); ["🔵", "🔴", "🟢", "🟡"].forEach((s, i) => emoji(s, -162 + i * 108, -82, 34)); if (kt > 0) { const z = back(kt); g.save(); g.translate(0, 162); g.scale(z, z); emoji("🏆", 0, 0, 60); g.restore(); } });
    pilula("folhas = times · raiz = campeão", 1440, 830, seg(t, tC - .05, tC + .3), YEL, 26);
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, FIMC[12] + .1, FIMC[12] + .5) * (1 - seg(t, tP - .4, tP)), 76);
  } };

/* ================= cena 14 — CARTÃO FINAL ================= */
CENAS[14] = { chip: "",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[14], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    quarto(t, cam);
    rafa(600, 720, .66, [[INI[14], "feliz"]], t); julia(1350, 720, .64, [[INI[14], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[14] + .1, INI[14] + .5), 76);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
