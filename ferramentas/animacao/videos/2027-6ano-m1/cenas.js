/* ============================================================================
   6º ano · Missão 1 · PRIMEIROS PASSOS: A JANELA QUE SUMIU! — animação em código (20/12/2026)
   MUNDO DO VÍDEO: o PRÉDIO DAS JANELAS. O computador é um prédio cheio de janelas: cada programa aberto
   acende uma janela; o térreo é a barra de tarefas, para onde a janela "desce" quando é minimizada.
   A Lara clica sem querer no minimizar, a janela do jogo some, e o Kauã mostra as ferramentas
   (mouse e teclado) até ela descobrir onde a janela foi parar.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v2).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
// Lara e Kauã: os personagens fixos do 6º, definidos na biblioteca (mundo-tv.js)
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const kaua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }

/* ---------------- peças: ponteiro, janela, barra de tarefas, mouse, teclas ---------------- */
function ponteiro(x, y, s, clique) { g.save(); g.translate(x, y); g.scale(s || 1, s || 1);
  if (clique > 0) { g.strokeStyle = `rgba(250,204,21,${1 - clique})`; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 20 + 40 * clique, 0, 7); g.stroke(); }
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.lineJoin = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 46); g.lineTo(12, 35); g.lineTo(22, 56); g.lineTo(30, 52); g.lineTo(20, 32); g.lineTo(36, 32); g.closePath(); g.fill(); g.stroke(); g.restore(); }
/** janela de programa: (x, y) = centro; luzB = [min, max, fechar] (0..1) */
function janela(x, y, w, h, tit, cor, dentro, luzB, t) {
  g.save(); g.translate(x, y);
  g.fillStyle = "rgba(15,23,42,.25)"; rr(-w / 2 + 8, -h / 2 + 12, w, h, 16); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-w / 2, -h / 2, w, h, 16); g.fill(); g.stroke();
  g.fillStyle = cor || "#3b82f6"; rr(-w / 2, -h / 2, w, 50, [16, 16, 0, 0]); g.fill(); g.stroke();
  txt(tit, -w / 2 + 22, -h / 2 + 26, 24, 800, "#fff", "left");
  const lb = luzB || [0, 0, 0];
  [["–", 150, "#e2e8f0"], ["□", 100, "#e2e8f0"], ["✕", 50, "#ef4444"]].forEach( /* maximizada: o botão vira restaurar (❐) */([s, dx, c], i) => { const bx = w / 2 - dx, by = -h / 2 + 25; if (lb[i] > 0) brilho(bx, by, 60, lb[i], t); g.fillStyle = lb[i] > .5 ? (i === 2 ? "#ef4444" : YEL) : c; g.strokeStyle = NAVY; g.lineWidth = 3; rr(bx - 20, by - 16, 40, 32, 8); g.fill(); g.stroke(); if (i === 1 && window.JANELA_MAX) { g.lineWidth = 2.5; g.strokeRect(bx - 5, by - 9, 12, 10); g.fillStyle = g.fillStyle; g.strokeRect(bx - 9, by - 4, 12, 10); } else txt(s, bx, by + 1, 24, 900, i === 2 && lb[i] <= .5 ? "#fff" : NAVY); }); /* maximizada: o botão vira restaurar (dois quadradinhos) */
  g.save(); g.beginPath(); g.rect(-w / 2 + 3, -h / 2 + 52, w - 6, h - 55); g.clip(); if (dentro) dentro(w, h); g.restore();
  g.restore();
}
/** onde fica cada botão da janela (para o ponteiro mirar) */
const botaoJ = (x, y, w, h, i) => [x + w / 2 - [150, 100, 50][i], y - h / 2 + 25];
function telaJogo(w, h, t) { const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, "#c4b5fd"); gr.addColorStop(1, "#fde68a"); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2 + 50, w, h - 50);
  for (let i = 0; i < 5; i++) { g.save(); g.translate(-w / 2 + 60 + i * (w - 120) / 4, 20 + Math.sin(t * 3 + i) * 14); estrela(0, 0, 22, t + i); g.restore(); } txt("JOGO DA ESCOLA", 0, h / 2 - 50, 30, 900, NAVY); }
function estrelaJ(x, y, r) { g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 3; estrela(x, y, r); }
/** barra de tarefas: (x0, y) canto esquerdo, w; icones = [[emoji, aceso]] */
function barraTarefas(x0, y, w, t, icones, luz) { g.save(); if (luz > 0) { g.shadowColor = `rgba(250,204,21,${luz})`; g.shadowBlur = 40 * luz; } g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 4; g.fillRect(x0, y, w, 54); g.restore();
  g.fillStyle = "#3b82f6"; rr(x0 + 10, y + 7, 40, 40, 8); g.fill(); g.fillStyle = "#fff"; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => g.fillRect(x0 + 18 + a * 13, y + 15 + b * 13, 10, 10));
  (icones || []).forEach(([e, aceso], i) => { const ix = x0 + 90 + i * 64; if (aceso) { g.fillStyle = "rgba(255,255,255,.18)"; rr(ix - 26, y + 5, 52, 44, 8); g.fill(); g.fillStyle = "#60a5fa"; g.fillRect(ix - 14, y + 48, 28, 4); } emoji(e, ix, y + 27, 30); });
  txt("10:30", x0 + w - 50, y + 27, 20, 800, "#fff"); }
function iconeArea(x, y, e, nome, sel) { if (sel > 0) { g.fillStyle = `rgba(96,165,250,${.55 * sel})`; g.strokeStyle = `rgba(30,64,175,${sel})`; g.lineWidth = 3; rr(x - 60, y - 48, 120, 120, 12); g.fill(); g.stroke(); } emoji(e, x, y, 66); txtC(nome, x, y + 54, 24, "#fff"); }
/** monitor com área de trabalho: (x, y) centro da tela, w × h da tela */
function monitor(x, y, w, h, t, dentro) {
  g.save(); g.fillStyle = "#475569"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 40, y + h / 2 + 20, 80, 70, 8); g.fill(); g.stroke(); rr(x - 150, y + h / 2 + 84, 300, 22, 10); g.fill(); g.stroke();
  g.fillStyle = "#1e293b"; rr(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 22); g.fill(); g.stroke();
  g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip();
  const gr = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#a7f3d0"); g.fillStyle = gr; g.fillRect(x - w / 2, y - h / 2, w, h);
  // o fundo da tela: o prédio das janelas, bem clarinho
  g.fillStyle = "rgba(255,255,255,.28)"; g.fillRect(x + w * .12, y - h * .3, w * .3, h * .8); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(x + w * .15 + i * w * .09, y - h * .25 + j * h * .15, w * .06, h * .08); }
  if (dentro) dentro(x - w / 2, y - h / 2, w, h); g.restore();
}
function mouseGrande(x, y, s, t, o) { o = o || {}; g.save(); g.translate(x, y); g.scale(s, s);
  // o fio (o "rabinho")
  g.strokeStyle = o.rabo > 0 ? "#f59e0b" : "#475569"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(0, -78); g.bezierCurveTo(10 + Math.sin(t * 4) * 20 * (o.rabo || .3), -130, -40 + Math.sin(t * 3) * 25 * (o.rabo || .3), -170, -10, -220); g.stroke();
  g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 58, 82, 0, 0, 7); g.fill(); g.stroke();
  const L = o.esq || 0, D = o.dir || 0; g.fillStyle = L > .5 ? YEL : "#f8fafc"; g.beginPath(); g.moveTo(0, -80); g.quadraticCurveTo(-58, -78, -58, -6); g.lineTo(0, -6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = D > .5 ? YEL : "#f8fafc"; g.beginPath(); g.moveTo(0, -80); g.quadraticCurveTo(58, -78, 58, -6); g.lineTo(0, -6); g.closePath(); g.fill(); g.stroke();
  if (L > 0) brilho(-30, -40, 50, L, t); if (D > 0) brilho(30, -40, 50, D, t);
  g.fillStyle = o.roda > 0 ? YEL : "#64748b"; rr(-9, -62, 18, 40, 9); g.fill(); g.stroke(); if (o.roda > 0) { g.strokeStyle = NAVY; g.lineWidth = 2; for (let i = 0; i < 3; i++) { const yy = -58 + ((t * 40 * o.dirRoda + i * 12) % 36 + 36) % 36; g.beginPath(); g.moveTo(-7, yy); g.lineTo(7, yy); g.stroke(); } }
  g.restore(); }
/** tecla: (x, y) centro; on = acesa; o = { canto, cantoSup, led } */
function tecla(x, y, w, h, rot, k, on, t, o) { if (k <= 0) return; o = o || {}; const z = back(cl(k)), d = on > .5 ? 6 : 0; g.save(); g.translate(x, y + d); g.scale(z, z);
  if (on > 0) brilho(0, 0, Math.max(w, h) * .8, on, t);
  g.fillStyle = "#94a3b8"; rr(-w / 2, -h / 2 + 10 - d, w, h, 16); g.fill(); g.fillStyle = on > .5 ? YEL : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-w / 2, -h / 2, w, h, 16); g.fill(); g.stroke();
  txt(rot, o.cantoSup || o.canto ? -w / 2 + 30 : 0, o.cantoSup || o.canto ? h / 2 - 34 : 2, o.tam || 34, 900, NAVY, o.cantoSup || o.canto ? "left" : "center");
  if (o.cantoSup) txt(o.cantoSup, -w / 2 + 30, -h / 2 + 32, 30, 800, "#475569", "left");
  if (o.canto) { if (o.cantoLuz > 0) brilho(w / 2 - 40, h / 2 - 44, 50, o.cantoLuz, t); txt(o.canto, w / 2 - 22, h / 2 - 40, (o.cantoLuz > .5 ? 50 : 42) * (o.cantoZoom || 1), o.cantoPeso || 900, "#1d4ed8", "right"); }
  if (o.led != null) { g.fillStyle = o.led > .5 ? "#22c55e" : "#cbd5e1"; g.beginPath(); g.arc(w / 2 - 24, -h / 2 + 22, 9, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
/** caixa de texto com cursor; linhas = textos; cur = [linha, posição] */
function caixaTexto(x, y, w, h, linhas, cur, t, luzCur) { g.save(); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x, y, w, h, 18); g.fill(); g.stroke();
  g.font = `800 44px ${F}`; linhas.forEach((s, i) => txt(s, x + 36, y + 56 + i * 66, 44, 800, NAVY, "left"));
  if (cur) { const [li, p] = cur; g.font = `800 44px ${F}`; const cx = x + 36 + g.measureText(linhas[li].slice(0, p)).width + 3, cy = y + 56 + li * 66; if (luzCur > 0) brilho(cx, cy, 50, luzCur, t);
    if (Math.sin(t * 8) > -.3 || luzCur > 0) { g.fillStyle = luzCur > .5 ? "#dc2626" : NAVY; g.fillRect(cx - 2, cy - 26, 5, 52); } }
  g.restore(); }
/* ---------------- cenários ---------------- */
function salaPC(t, cam) {
  fundoCor("#cfeaf8", "#f5efe0");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#fef3c7"; g.fillRect(-1200, 0, 4400, 760);
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(80, 140, 320, 240, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(240, 140); g.lineTo(240, 380); g.moveTo(80, 260); g.lineTo(400, 260); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(160 + (t * 10) % 160, 200, 22, 0, 7); g.fill();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#b45309"; g.fillRect(-2000, 760, 6000, 1400); g.fillStyle = "#92400e"; g.fillRect(-2000, 756, 6000, 10);
  g.fillStyle = "#a16207"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(640, 770, 1060, 34, 8); g.fill(); g.stroke(); g.fillRect(680, 804, 26, 140); g.fillRect(1634, 804, 26, 140);
}
const PC = [1160, 440, 760, 440]; // monitor da sala: centro x, y, largura, altura da tela
function predioFachada(t, cam, acesas, semTitulo) {
  fundoCor("#93c5fd", "#dbeafe");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { const x = (i * 600 + t * 12) % 2600 - 300, y = 120 + (i % 2) * 60; g.beginPath(); g.arc(x, y, 50, 0, 7); g.arc(x + 50, y - 20, 60, 0, 7); g.arc(x + 110, y, 48, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#fb923c"; g.strokeStyle = NAVY; g.lineWidth = 7; g.fillRect(460, 120, 1000, 900); g.strokeRect(460, 120, 1000, 900);
  g.fillStyle = "#ea580c"; for (let j = 0; j < 30; j++) for (let i = 0; i < 12; i++) if ((i + j) % 3 === 0) g.fillRect(470 + i * 82 + (j % 2) * 40, 130 + j * 30, 40, 10);
  if (!semTitulo) txt("PRÉDIO DAS JANELAS", 960, 160, 40, 900, "#fff");
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const n = j * 5 + i, k = acesas(n), x = 530 + i * 180, y = 220 + j * 150; g.fillStyle = k > .5 ? "#fde68a" : "#1e3a8a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x, y, 140, 110, 10); g.fill(); g.stroke(); if (k > .5) { g.fillStyle = "#3b82f6"; g.fillRect(x, y, 140, 22); g.fillStyle = "#ef4444"; g.fillRect(x + 118, y + 4, 16, 14); } }
  // o térreo = a barra de tarefas
  g.fillStyle = "#1e293b"; g.fillRect(460, 840, 1000, 80); g.strokeRect(460, 840, 1000, 80);
  g.fillStyle = "#64748b"; g.fillRect(-2000, 920, 6000, 1400);
}

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [1, "tique"], [1.5, "tique"], [wt(0, "sumiu") - .1, "sumiu"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .8], [FIMC[0], 960, 600, .72, "out"]]);
    predioFachada(t, cam, n => seg(t, .3 + (n * 7 % 20) * .08, .4 + (n * 7 % 20) * .08) * (n === 7 ? 1 - seg(t, wt(0, "sumiu") - .1, wt(0, "sumiu") + .2) : 1));
    tela();
    palavra("PRIMEIROS PASSOS", 960, 150, seg(t, .1, .5), 64);
    letraJanela("JANELA", 960, 370, 210, seg(t, .2, .8), (c2, w, h, tt) => { c2.fillStyle = "#fb923c"; c2.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) { c2.fillStyle = (i * 3 + j * 7 + Math.floor(tt * 2)) % 5 ? "#fde68a" : "#1e3a8a"; c2.fillRect(14 + i * w / 10, 10 + j * h / 4, w / 10 - 18, h / 4 - 16); } }, t);
    palavraMascara("QUE SUMIU!", 960, 590, seg(t, wt(0, "sumiu") - .3, wt(0, "sumiu") + .4), 70);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 760, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 804, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: a janela sumiu ================= */
CENAS[1] = { chip: "A JANELA SUMIU!",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "abriu"), "pop"], [wt(1, "clicou"), "click"], [wt(1, "sumiu"), "sumiu"], [wt(1, "susto"), "alerta"], [wt(1, "Caua"), "pop"], [wt(1, "calma"), "sino"], [wt(1, "ferramentas"), "ding"]]; },
  draw(t) {
    const tAb = wt(1, "abriu"), tCl = wt(1, "clicou"), tSu = wt(1, "sumiu"), tSs = wt(1, "susto"), tAp = wt(1, "apagou"), tK = wt(1, "Caua"), tCa = wt(1, "calma"), tFe = wt(1, "ferramentas");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tCl - .5, 1250, 380, 1.4], [tSu + .4, 1160, 460, 1.15], [tSs + .2, 960, 540, 1]]);
    salaPC(t, cam);
    const [mx, my, mw, mh] = PC, JW = 520, JH = 320, JX = mx, JY = my - 20;
    const kMin = seg(t, tSu - .15, tSu + .35);
    monitor(mx, my, mw, mh, t, (x0, y0, w, h) => {
      iconeArea(x0 + 80, y0 + 90, "📁", "Fotos", 0); iconeArea(x0 + 80, y0 + 230, "🎮", "Jogo", 0);
      const kA = seg(t, tAb - .2, tAb + .3);
      if (kA > 0 && kMin < 1) { const tx = x0 + 90, ty = y0 + h - 27, z = lerp(1, .06, eio(kMin)) * back(kA); g.save(); g.translate(lerp(JX, tx, eio(kMin)), lerp(JY, ty, eio(kMin))); g.scale(z, z); janela(0, 0, JW, JH, "Jogo da escola", "#7c3aed", (w2, h2) => telaJogo(w2, h2, t), [pisca(t, tCl - .3, tCl + .2), 0, 0], t); g.restore(); }
      barraTarefas(x0, y0 + h - 54, w, t, [["🎮", kA > 0], ["📁", false]], pisca(t, tSu + .2, tSs));
      // o ponteiro vai até o botão do canto e clica
      const [bx, by] = botaoJ(JX, JY, JW, JH, 0), u = eio(seg(t, tCl - 1, tCl - .1));
      ponteiro(lerp(mx + 120, bx, u), lerp(my + 120, by, u), 1, seg(t, tCl - .1, tCl + .3) * (t < tCl + .3 ? 1 : 0));
    });
    lara(430, 790, .64, [[INI[1], "animada"], [tCl - .05, "foco"], [tSu, "surpresa"], [tSs - .05, "assustada"], [tCa, "preocupada"], [tFe - .05, "curiosa"]], t);
    const kk = seg(t, tK - .6, tK + .1); if (kk > 0) virado(lerp(2100, 1780, eout(kk)), () => kaua(lerp(2100, 1780, eout(kk)), 790, .62, [[tK - .6, "animada"], [tCa - .05, "explicando"], [tFe - .05, "feliz"]], t, kk < 1 ? 1 : 0));
    balao("será que apaguei tudo?", 430, 300, seg(t, tAp - .1, tAp + .2) * (1 - seg(t, tCa - .3, tCa - .1)), 1);
    balao("calma, Lara, dá para resolver!", 1500, 300, seg(t, tCa - .1, tCa + .2) * (1 - seg(t, tFe - .3, tFe - .1)), -1);
    tela();
    pilula("primeiro: as ferramentas", 960, 170, seg(t, tFe - .05, tFe + .3), YEL, 44);
  } };

/* ================= cena 2 — MOUSE e TECLADO ================= */
CENAS[2] = { chip: "AS FERRAMENTAS",
  sons() { return [[wt(2, "maus"), "pop"], [wt(2, "teclado"), "pop"], [wt(2, "rato"), "ding"], [wt(2, "rabinho"), "voa"], [wt(2, "move"), "whoosh"], [wt(2, "ponteiro"), "ding"]]; },
  draw(t) {
    const tMo = wt(2, "maus"), tTe = wt(2, "teclado"), tM2 = wt(2, "maus", 1), tRa = wt(2, "rato"), tRb = wt(2, "rabinho"), tMv = wt(2, "move"), tSe = wt(2, "setinha"), tPo = wt(2, "ponteiro");
    const cam = camAt(t, [[INI[2], 960, 540, 1], [tRa - .3, 900, 540, 1.02], [tMv - .3, 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const mvx = Math.sin(seg(t, tMv, FIMC[2]) * Math.PI * 3) * 70;
    const tCv = wt(2, "conversar"), km = seg(t, tCv - .1, tCv + .4); if (km > 0) { g.save(); g.translate(0, (1 - back(km)) * 200); mouseGrande(480 + mvx, 620, 2, t, { rabo: pisca(t, tRb - .3, tMv) }); g.restore(); }
    const kt = seg(t, tCv + .3, tCv + .8); if (kt > 0) { g.save(); g.translate(1300, 640); g.scale(back(kt), back(kt)); g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-380, -130, 760, 260, 24); g.fill(); g.stroke(); for (let r = 0; r < 4; r++) for (let q = 0; q < 12; q++) { if (r === 3 && q > 2 && q < 9) continue; g.fillStyle = "#f8fafc"; rr(-350 + q * 58, -108 + r * 56, 48, 44, 8); g.fill(); const L = ["1234567890-=", "QWERTYUIOP´[", "ASDFGHJKLÇ~]"][r]; if (L) txt(L[q], -326 + q * 58, -84 + r * 56, 22, 800, NAVY); } g.fillStyle = "#f8fafc"; rr(-350 + 3 * 58, -108 + 3 * 56, 6 * 58 - 10, 44, 8); g.fill(); g.restore(); }
    // a tela com o ponteiro que segue o mouse
    const ks = seg(t, tSe - .2, tSe + .3); if (ks > 0) { cartaoBranco(960, 300, 520, 260, ks, 0, () => { g.fillStyle = "#38bdf8"; g.fillRect(-250, -120, 500, 240); ponteiro(mvx * 2, -30, 1.3, 0); }, "#38bdf8"); }
    tela();
    virado(1830, () => kaua(1830, 900, .42, [[INI[2], "explicando"], [tRa - .05, "animada"], [tPo - .05, "feliz"]], t));
    termoIngles("mouse", "rato", "o fio parece um rabinho", 1240, 330, seg(t, tM2 - .1, tM2 + .4) * (1 - seg(t, tSe - .5, tSe - .2)));
    pilula("PONTEIRO: a setinha da tela", 960, 480, seg(t, tPo - .05, tPo + .3), YEL, 36);
  } };

/* ================= cena 3 — OS CLIQUES ================= */
function desktopCartao(t, k, conteudo) { cartaoBranco(1240, 520, 900, 560, k, 0, () => { const gr = g.createLinearGradient(0, -280, 0, 280); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#a7f3d0"); g.fillStyle = gr; rr(-446, -276, 892, 552, 28); g.fill(); conteudo(); }); }
CENAS[3] = { chip: "OS CLIQUES",
  sons() { return [[wt(3, "escolhe"), "click"], [wt(3, "Dois"), "click"], [wt(3, "Dois") + .18, "click"], [wt(3, "abrem"), "pop"], [wt(3, "direito"), "click"], [wt(3, "opcoes"), "pop"]]; },
  draw(t) {
    const tJe = wt(3, "jeito"), tEs = wt(3, "escolhe"), tDo = wt(3, "Dois"), tAb = wt(3, "abrem"), tDi = wt(3, "direito"), tOp = wt(3, "opcoes");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [FIMC[3], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const L = pisca(t, tEs - .05, tEs + .3) + pisca(t, tDo - .05, tDo + .1) + pisca(t, tDo + .18, tDo + .35);
    mouseGrande(400, 600, 2, t, { esq: L, dir: pisca(t, tDi - .05, tDi + .4) });
    desktopCartao(t, seg(t, tJe - .2, tJe + .3), () => {
      iconeArea(-330, -150, "📁", "Fotos", seg(t, tEs - .05, tEs + .1));
      const kj = seg(t, tAb - .2, tAb + .3) * (1 - seg(t, tDi - .4, tDi - .1)); if (kj > 0) { g.save(); g.translate(60, 0); g.scale(back(kj), back(kj)); janela(0, 0, 520, 320, "Fotos", "#f59e0b", () => { ["🐶", "🌳", "⚽", "🎂"].forEach((e, i) => emoji(e, -180 + i * 120, 30, 64)); }, null, t); g.restore(); }
      const km = seg(t, tDi - .05, tDi + .3); if (km > 0) { g.save(); g.translate(-240, -40); g.scale(back(km), back(km)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(0, 0, 260, 200, 12); g.fill(); g.stroke(); ["Abrir", "Renomear", "Propriedades"].forEach((s, i) => { if (i === 0 && t > tOp) { g.fillStyle = "#dbeafe"; g.fillRect(6, 10 + i * 62, 248, 54); } txt(s, 24, 38 + i * 62, 28, 800, NAVY, "left"); }); g.restore(); }
      const px = t < tDi - .3 ? -330 : -260, py = t < tDi - .3 ? -150 : -60; ponteiro(px + 44, py + 18, 1.1, Math.max(seg(t, tEs, tEs + .3) * (t < tEs + .3 ? 1 : 0), seg(t, tDi, tDi + .3) * (t < tDi + .3 ? 1 : 0)));
    });
    tela();
    pilula("1 clique = escolhe", 960, 150, seg(t, tEs - .05, tEs + .3) * (1 - seg(t, tDo - .3, tDo - .1)), YEL, 40);
    pilula("2 cliques (duplo clique) = abre", 960, 150, seg(t, tDo - .05, tDo + .3) * (1 - seg(t, tDi - .3, tDi - .1)), YEL, 40);
    pilula("clique direito = mais opções", 960, 150, seg(t, tDi - .05, tDi + .3), YEL, 40);
  } };

/* ================= cena 4 — ARRASTAR e ROLAR ================= */
CENAS[4] = { chip: "ARRASTAR E ROLAR",
  sons() { return [[wt(4, "Segurando"), "click"], [wt(4, "arrasta"), "whoosh"], [wt(4, "girando"), "tique"], [wt(4, "rola"), "zum"], [wt(4, "escrol"), "ding"]]; },
  draw(t) {
    const tSg = wt(4, "Segurando"), tAr = wt(4, "arrasta"), tLu = wt(4, "lugar"), tGi = wt(4, "girando"), tRo = wt(4, "rola"), tCi = wt(4, "cima"), tBa = wt(4, "baixo");
    const cam = camAt(t, [[INI[4], 960, 540, .98], [FIMC[4], 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const segura = t > tSg - .1 && t < tLu + .4, dRoda = t < tBa - .2 ? -1 : 1;
    mouseGrande(400, 600, 2, t, { esq: segura ? 1 : 0, roda: pisca(t, tGi - .1, FIMC[4]), dirRoda: dRoda });
    desktopCartao(t, 1, () => {
      const u = eio(seg(t, tAr - .3, tLu + .2)), ix = lerp(-330, 250, u), iy = lerp(-150, -120, u);
      const kp = seg(t, tGi - .3, tGi + .1);
      if (kp < 1) { g.save(); g.globalAlpha *= 1 - kp; iconeArea(ix, iy, "📁", "Fotos", segura ? 1 : 0); ponteiro(ix + 10, iy + 10, 1.1, 0); if (u > 0 && u < 1) { g.setLineDash([12, 10]); g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-330, -150); g.lineTo(ix, iy); g.stroke(); g.setLineDash([]); } g.restore(); }
      if (kp > 0) { const rol = (seg(t, tRo, tCi + .3) - seg(t, tBa - .2, tBa + .6)) * -260; g.save(); g.globalAlpha *= kp; janela(0, 0, 760, 460, "Texto da aula", "#16a34a", () => { for (let i = 0; i < 14; i++) { const y = -150 + i * 56 + rol; g.fillStyle = i % 4 === 0 ? "#86efac" : "#cbd5e1"; rr(-330, y, i % 4 === 0 ? 400 : 640 - (i % 3) * 90, 22, 11); g.fill(); } g.fillStyle = "#e2e8f0"; g.fillRect(350, -175, 22, 400); g.fillStyle = "#64748b"; rr(352, -170 - rol * .4, 18, 90, 9); g.fill(); }, null, t); g.restore();
        const sx = 1240 + 420, a = dRoda < 0 ? "▲" : "▼"; tela(); }
    });
    tela();
    pilula("segure e mova = arrastar", 960, 150, seg(t, tAr - .05, tAr + .3) * (1 - seg(t, tGi - .3, tGi - .1)), YEL, 40);
    const tSc = wt(4, "escrol");
    pilula(t < tBa - .2 ? "gire a rodinha = rolar ▲" : "gire a rodinha = rolar ▼", 960, 150, seg(t, tRo - .05, tRo + .3) * (1 - seg(t, tSc - .4, tSc - .1)), YEL, 40);
    termoIngles("scroll", "rolar", "a rodinha do meio do mouse", 960, 220, seg(t, tSc - .1, tSc + .4));
  } };

/* ================= cena 5 — TECLADO: Enter, espaço, Backspace, Delete ================= */
CENAS[5] = { chip: "O TECLADO",
  sons() { return [[wt(5, "Enter"), "click"], [wt(5, "barra"), "click"], [wt(5, "Bekspeis"), "click"], [wt(5, "apaga"), "sumiu"], [wt(5, "pisca"), "tique"], [wt(5, "Delete"), "click"], [wt(5, "depois"), "sumiu"]]; },
  draw(t) {
    const tEn = wt(5, "Enter"), tLi = wt(5, "linha"), tBa = wt(5, "barra"), tSe = wt(5, "separa"), tBk = wt(5, "Bekspeis"), tAp = wt(5, "apaga"), tCu = wt(5, "cursor"), tPi = wt(5, "pisca"), tDe = wt(5, "Delete"), tDp = wt(5, "depois");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    // o texto muda conforme cada tecla
    let L = ["Oi, turma"], cur = [0, 9];
    if (t > tLi - .1) { L = ["Oi, turma", ""]; cur = [1, 0]; }
    if (t > tSe - .2) { L = ["Oi, turma", "bom ddiaa"]; cur = [1, 9]; }
    if (t > tAp) { L = ["Oi, turma", "bom ddia"]; cur = [1, 8]; }
    if (t > tDe - .3) cur = [1, 5];
    if (t > tDp) { L = ["Oi, turma", "bom dia"]; cur = [1, 5]; }
    caixaTexto(300, 200, 780, 220, L, cur, t, pisca(t, tCu - .1, tPi + .6));
    const lz = (a, b) => pisca(t, a - .05, b);
    tecla(600, 560, 300, 110, "⌫ Backspace", 1, lz(tBk, tCu - .2), t, { tam: 30 });
    tecla(940, 560, 220, 110, "Delete", 1, lz(tDe, tDp + .5), t, { tam: 30 });
    tecla(1250, 620, 220, 230, "Enter ↵", 1, lz(tEn, tBa - .2), t, { tam: 32 });
    tecla(760, 720, 620, 100, "barra de espaço", 1, lz(tBa, tBk - .2), t, { tam: 30 });
    tela();
    lara(140, 900, .42, [[INI[5], "foco"], [tAp - .05, "surpresa"], [tDp, "feliz"]], t);
    termoIngles("Backspace", "espaço para trás", "apaga a letra ANTES do cursor", 1460, 300, seg(t, tBk - .1, tBk + .4) * (1 - seg(t, tDe - .5, tDe - .2)), .72);
    pilula("Delete: apaga a letra DEPOIS do cursor", 1460, 300, seg(t, tDe - .05, tDe + .3), "#fff", 30);
    pilula("cursor: a barrinha que pisca", 690, 470, seg(t, tCu - .05, tCu + .3) * (1 - seg(t, tDe - .4, tDe - .1)), YEL, 30);
  } };

/* ================= cena 6 — Shift, Caps Lock, AltGr, setas ================= */
CENAS[6] = { chip: "O TECLADO",
  sons() { return [[wt(6, "Chift"), "click"], [wt(6, "maiuscula"), "pop"], [wt(6, "Keps"), "click"], [wt(6, "desliga"), "click"], [wt(6, "alt"), "click"], [wt(6, "desenho"), "pop"], [wt(6, "Alguns"), "alerta"], [wt(6, "Control"), "click"], [wt(6, "juntos"), "click"], [wt(6, "setas"), "click"]]; },
  draw(t) {
    const tSh = wt(6, "Chift"), tTr = wt(6, "trocar"), tMa = wt(6, "maiuscula"), tCa = wt(6, "Keps"), tLi = wt(6, "liga"), tDe = wt(6, "desliga"), tAl = wt(6, "alt"), tBe = wt(6, "barra"), tDs = wt(6, "desenho"), tGr = wt(6, "grau"), tAg = wt(6, "Alguns"), tCt = wt(6, "Control"), tJu = wt(6, "juntos"), tSe = wt(6, "setas"), tMo = wt(6, "movem");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const led = t > tLi - .1 && t < tDe ? 1 : 0;
    let L = ["lara"], cur = [0, 4];
    if (t > tMa - .1) L = ["Lara"];
    if (t > tCa) { L = ["Lara", led ? "LARA" : "LARA ok"]; cur = [1, L[1].length]; }
    if (t > tBe) { L = ["Lara", "30"]; cur = [1, 2]; } // digita o 30 enquanto fala do AltGr
    if (t > tGr - .1) { L = ["Lara", "30°"]; cur = [1, 3]; }
    if (t > tMo - .1) cur = [1, Math.round(3 - 3 * seg(t, tMo, tMo + .8))];
    caixaTexto(300, 200, 780, 220, L, cur, t, pisca(t, tMo - .1, tMo + 1));
    const lz = (a, b) => pisca(t, a - .05, b);
    tecla(330, 600, 260, 110, "Caps Lock", 1, lz(tCa, tAl - .2), t, { tam: 30, led });
    tecla(330, 740, 260, 110, "⇧ Shift", 1, lz(tSh, tCa - .2), t, { tam: 30 });
    tecla(680, 590, 170, 170, "E", 1, lz(tGr - .1, tAg - .2) + lz(tJu + .2, tSe - .4), t, { canto: "°", cantoZoom: 1.7, cantoPeso: 400, cantoLuz: lz(tDs, tAg - .2) + lz(tJu + .2, tSe - .4), tam: 44 }); // AltGr + E = grau
    tecla(760, 740, 240, 110, "espaço", 1, lz(tBe, tBe + .6), t, { tam: 26 }); // a barra de espaço (o AltGr fica à direita dela)
    { const kx = seg(t, tAg - .1, tAg + .3) * (1 - seg(t, tSe - .4, tSe - .1)); // "alguns teclados não têm AltGr"
      tecla(1030, 740, 260, 110, "AltGr", 1, lz(tAl, tAg - .2), t, { tam: 30 });
      if (kx > 0) { g.save(); g.globalAlpha = kx; g.globalAlpha = kx * .7; g.strokeStyle = "#dc2626"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(915, 696); g.lineTo(1145, 784); g.moveTo(1145, 696); g.lineTo(915, 784); g.stroke(); /* fino e transparente: o nome AltGr continua legível */ g.restore(); } }
    { const kc = seg(t, tCt - .3, tCt + .1) * (1 - seg(t, tSe - .4, tSe - .1)); // sem AltGr: Ctrl + Alt juntos
      if (kc > 0) { g.save(); g.globalAlpha = kc; tecla(1330, 450, 200, 100, "Ctrl", 1, lz(tCt, tSe - .4), t, { tam: 30 }); txt("+", 1465, 450, 60, 900, NAVY); tecla(1600, 450, 200, 100, "Alt", 1, lz(tJu - .4, tSe - .4), t, { tam: 30 }); g.restore(); } }
    [["←", 1330, 740], ["↓", 1460, 740], ["→", 1590, 740], ["↑", 1460, 610]].forEach(([s, x, y], i) => tecla(x, y, 110, 110, s, 1, i === 0 ? lz(tMo, tMo + .9) : lz(tSe, tMo), t, { tam: 36 }));
    tela();
    termoIngles("Shift", "trocar", "segure: a letra troca para maiúscula", 1460, 300, seg(t, tSh - .1, tSh + .4) * (1 - seg(t, tCa - .5, tCa - .2)), .72);
    pilula("Caps Lock: a trava das maiúsculas", 1460, 300, seg(t, tCa - .05, tCa + .3) * (1 - seg(t, tAl - .3, tAl - .1)), "#fff", 30);
    pilula("AltGr: o desenho do cantinho", 1460, 300, seg(t, tAl - .05, tAl + .3) * (1 - seg(t, tAg - .3, tAg - .1)), "#fff", 30);
    pilula("sem AltGr? Ctrl + Alt no lugar dele", 1460, 300, seg(t, tAg - .05, tAg + .3) * (1 - seg(t, tSe - .3, tSe - .1)), "#fff", 30);
    pilula("setas: movem o cursor", 1460, 300, seg(t, tSe - .05, tSe + .3), "#fff", 30);
  } };

/* ================= cena 7 — O PRÉDIO DAS JANELAS ================= */
CENAS[7] = { chip: "O PRÉDIO DAS JANELAS",
  sons() { return [[wt(7, "Imagine"), "whoosh"], [wt(7, "predio"), "pop"], [wt(7, "programa"), "ding"], [wt(7, "tres"), "pop"]]; },
  draw(t) {
    const tIm = wt(7, "Imagine"), tPr = wt(7, "predio"), tJa = wt(7, "janelas"), tPg = wt(7, "programa"), tCa = wt(7, "canto"), tTr = wt(7, "tres"), tBo = wt(7, "botoes");
    const cam = camAt(t, [[INI[7], 960, 560, .78], [tPg - .3, 960, 540, .86], [tCa - .4, 1180, 420, 1.6]]);
    predioFachada(t, cam, n => seg(t, tJa - .2 + (n * 7 % 20) * .04, tJa + (n * 7 % 20) * .04), true);
    // uma janela do prédio vira um programa aberto
    const kp = seg(t, tPg - .2, tPg + .4); if (kp > 0) { const x = 530 + 3 * 180 + 70, y = 220 + 150 + 55; g.save(); g.translate(x, y); const z = lerp(.27, .5, eio(kp)); g.scale(z, z); janela(0, 0, 520, 400, "Programa", "#7c3aed", (w, h) => telaJogo(w, h, t), [pisca(t, tTr, tBo + 1.5), pisca(t, tTr + .2, tBo + 1.5), pisca(t, tTr + .4, tBo + 1.5)], t); g.restore(); }
    tela();
    virado(1820, () => kaua(1820, 900, .42, [[INI[7], "explicando"], [tPg - .05, "animada"], [tTr - .05, "foco"]], t));
    pilula("cada programa aberto = uma janela", 960, 880, seg(t, tPg - .05, tPg + .3) * (1 - seg(t, tCa - .4, tCa - .1)), YEL, 40);
    const kb = seg(t, tTr - .1, tTr + .3); if (kb > 0) { g.save(); g.translate(960, 470); g.scale(back(kb), back(kb)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-430, -170, 860, 340, 30); g.fill(); g.stroke(); g.fillStyle = "#7c3aed"; rr(-430, -170, 860, 70, [30, 30, 0, 0]); g.fill(); txt("canto de cima, à direita", -400, -134, 30, 800, "#fff", "left");
      [["–", "minimizar", "#e2e8f0"], ["□", "maximizar", "#e2e8f0"], ["✕", "fechar", "#ef4444"]].forEach(([b, n, c], i) => { const on = pisca(t, tBo + i * .35, tBo + .35 + i * .35 + (i === 2 ? 2 : 0)), x = -260 + i * 260; if (on > 0) brilho(x, 20, 110, on, t); g.fillStyle = on > .5 && i < 2 ? YEL : c; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 80, -40, 160, 120, 20); g.fill(); g.stroke(); txt(b, x, 22, 80, 900, i === 2 ? "#fff" : NAVY); txt(n, x, 120, 30, 800, NAVY); }); g.restore(); }
    pilula("3 botões no canto de cima, à direita", 960, 880, seg(t, tTr - .05, tTr + .3), YEL, 40);
  } };

/* ================= cena 8 — MINIMIZAR, MAXIMIZAR, RESTAURAR, FECHAR ================= */
function desktopGrande(t, cam, dentro) { telaGrandeFundo(t, cam, "#e2e8f0"); monitor(960, 470, 1300, 700, t, dentro); }
CENAS[8] = { chip: "OS 3 BOTÕES",
  sons() { return [[wt(8, "Minimizar"), "click"], [wt(8, "esconde"), "desce"], [wt(8, "Maximizar"), "click"], [wt(8, "toda"), "voa"], [wt(8, "restaurar"), "click"], [wt(8, "xis"), "click"], [wt(8, "fecha"), "sumiu"]]; },
  draw(t) {
    const tMi = wt(8, "Minimizar"), tEs = wt(8, "esconde"), tCo = wt(8, "continua"), tMa = wt(8, "Maximizar"), tTo = wt(8, "toda"), tRe = wt(8, "restaurar"), tVo = wt(8, "volta"), tAn = wt(8, "antes"), tXi = wt(8, "xis"), tFe = wt(8, "fecha");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, .98]]);
    desktopGrande(t, cam, (x0, y0, w, h) => {
      // estado da janela: normal → minimizada (desce) → volta → maximizada → restaurada → fechada
      const kMin = seg(t, tEs - .2, tEs + .4) * (1 - seg(t, tMa - .6, tMa - .2)), kMax = seg(t, tTo - .3, tTo + .3) * (1 - seg(t, tVo - .1, tVo + .5)), kFe = seg(t, tFe - .1, tFe + .3);
      const W0 = 700, H0 = 420, X0 = 960, Y0 = 430, W = lerp(W0, w, eio(kMax)), H = lerp(H0, h - 54, eio(kMax)), X = X0, Y = lerp(Y0, y0 + (h - 54) / 2, eio(kMax));
      iconeArea(x0 + 90, y0 + 90, "🎮", "Jogo", 0);
      if (kFe < 1) { const tx = x0 + 90, ty = y0 + h - 27, z = lerp(1, .06, eio(kMin)) * (1 - kFe); g.save(); g.translate(lerp(X, tx, eio(kMin)), lerp(Y, ty, eio(kMin))); g.scale(Math.max(z, .001), Math.max(z, .001)); window.JANELA_MAX = kMax > .5 && t < tVo; janela(0, 0, W, H, "Jogo da escola", "#7c3aed", (w2, h2) => telaJogo(w2, h2, t), [pisca(t, tMi - .1, tEs + .2), pisca(t, tMa - .1, tTo + .2) + pisca(t, tRe - .1, tAn + .2), pisca(t, tXi - .1, tFe + .2)], t); window.JANELA_MAX = false; g.restore(); }
      if (kFe > 0 && kFe < 1) { g.save(); g.globalAlpha *= 1 - kFe; emoji("💨", X, Y, 140 + 80 * kFe); g.restore(); }
      barraTarefas(x0, y0 + h - 54, w, t, [["🎮", kFe < 1]], pisca(t, tEs + .2, tCo + .8));
    });
    tela();
    lara(140, 900, .42, [[INI[8], "curiosa"], [tEs - .05, "surpresa"], [tCo, "pensando"], [tTo - .05, "animada"], [tFe - .05, "surpresa"]], t);
    pilula("– minimizar: desce, mas continua aberto", 960, 150, seg(t, tMi - .05, tMi + .3) * (1 - seg(t, tMa - .3, tMa - .1)), YEL, 36);
    pilula("□ maximizar: a tela toda", 960, 150, seg(t, tMa - .05, tMa + .3) * (1 - seg(t, tRe - .3, tRe - .1)), YEL, 36);
    pilula("restaurar: volta ao tamanho de antes", 960, 150, seg(t, tRe - .05, tRe + .3) * (1 - seg(t, tXi - .3, tXi - .1)), YEL, 36);
    pilula("✕ fecha a janela e o programa", 960, 150, seg(t, tXi - .05, tXi + .3), "#fecaca", 36, "#7f1d1d");
  } };

/* ================= cena 9 — BARRA DE TAREFAS e ÁREA DE TRABALHO ================= */
CENAS[9] = { chip: "A TELA",
  sons() { return [[wt(9, "barra"), "pop"], [wt(9, "Iniciar"), "click"], [wt(9, "icones"), "pop"], [wt(9, "desktop"), "ding"], [wt(9, "mesa"), "pop"]]; },
  draw(t) {
    const tBa = wt(9, "barra"), tIn = wt(9, "Iniciar"), tAb = wt(9, "abertos"), tFu = wt(9, "fundo"), tIc = wt(9, "icones"), tAr = wt(9, "area"), tDk = wt(9, "desktop"), tMe = wt(9, "mesa");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [tBa - .3, 960, 700, 1.25], [tFu - .3, 960, 500, 1], [FIMC[9], 960, 520, .98]]);
    desktopGrande(t, cam, (x0, y0, w, h) => {
      const ki = seg(t, tIc - .2, tIc + .3); [["📁", "Fotos"], ["🎮", "Jogo"], ["🌐", "Navegador"], ["🗑️", "Lixeira"]].forEach(([e, n], i) => { g.save(); g.globalAlpha *= .4 + .6 * ki; iconeArea(x0 + 90, y0 + 90 + i * 140, e, n, pisca(t, tIc + i * .15, tDk)); g.restore(); });
      if (t > tFu - .2 && t < tDk) { g.save(); g.strokeStyle = YEL; g.lineWidth = 10; g.setLineDash([24, 14]); g.lineDashOffset = -t * 60; g.strokeRect(x0 + 12, y0 + 12, w - 24, h - 80); g.restore(); }
      barraTarefas(x0, y0 + h - 54, w, t, [["🎮", true], ["🌐", true]], pisca(t, tBa, tFu - .2));
      if (t > tIn - .1 && t < tFu) { brilho(x0 + 30, y0 + h - 27, 70, pisca(t, tIn, tFu), t); pilula("⊞ Iniciar", x0 + 110, y0 + h - 100, seg(t, tIn - .1, tIn + .2), YEL, 32); }
    });
    tela();
    kaua(1790, 900, .42, [[INI[9], "explicando"], [tFu - .05, "animada"], [tMe - .05, "feliz"]], t);
    pilula("barra de tarefas: Iniciar + programas abertos", 960, 150, seg(t, tBa - .05, tBa + .3) * (1 - seg(t, tFu - .3, tFu)), YEL, 36);
    termoIngles("desktop", "em cima da mesa", "a área de trabalho, com os ícones", 1180, 420, seg(t, tDk - .1, tDk + .4));
    pilula("área de trabalho", 960, 150, seg(t, tAr - .05, tAr + .3), YEL, 40);
  } };

/* ================= cena 10 — A LARA DESCOBRE ================= */
CENAS[10] = { chip: "ACHOU!",
  sons() { return [[INI[10] + .1, "whoosh"], [wt(10, "descobriu"), "ding"], [wt(10, "desceu"), "desce"], [wt(10, "clique"), "click"], [wt(10, "voltou"), "voa"], [wt(10, "Ufa"), "pop"], [wt(10, "cumprida"), "festa"]]; },
  draw(t) {
    const tPe = wt(10, "pensou"), tDc = wt(10, "descobriu"), tMi = wt(10, "minimizar"), tDs = wt(10, "desceu"), tCl = wt(10, "clique"), tIc = wt(10, "icone"), tVo = wt(10, "voltou"), tUf = wt(10, "Ufa"), tCu = wt(10, "cumprida");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [tMi + .2, 960, 540, 1], [tDs - .3, 1060, 640, 1.35], [tVo + .2, 1100, 500, 1.02], [tUf, 960, 540, 1]]);
    salaPC(t, cam);
    const [mx, my, mw, mh] = PC, JW = 520, JH = 320, JX = mx, JY = my - 20;
    const kV = seg(t, tVo - .2, tVo + .4), kMin = 1 - kV;
    monitor(mx, my, mw, mh, t, (x0, y0, w, h) => {
      iconeArea(x0 + 80, y0 + 90, "📁", "Fotos", 0); iconeArea(x0 + 80, y0 + 230, "🎮", "Jogo", 0);
      if (kV > 0) { const tx = x0 + 90, ty = y0 + h - 27, z = lerp(1, .06, eio(kMin)); g.save(); g.translate(lerp(JX, tx, eio(kMin)), lerp(JY, ty, eio(kMin))); g.scale(z, z); janela(0, 0, JW, JH, "Jogo da escola", "#7c3aed", (w2, h2) => telaJogo(w2, h2, t), null, t); g.restore(); }
      barraTarefas(x0, y0 + h - 54, w, t, [["🎮", true], ["📁", false]], pisca(t, tDs - .1, tVo));
      const u = eio(seg(t, tCl - .9, tCl - .05)); ponteiro(lerp(mx + 120, x0 + 96, u), lerp(my, y0 + h - 30, u), 1, seg(t, tIc - .1, tIc + .3) * (t < tIc + .3 ? 1 : 0));
    });
    const kl = seg(t, tDc - .1, tDc + .3) * (1 - seg(t, tMi - .2, tMi + .1)); if (kl > 0) { g.save(); g.translate(430, 290); g.scale(back(kl), back(kl)); brilho(0, 0, 100, kl, t); emoji("💡", 0, 0, 100); g.restore(); }
    lara(430, 790, .64, [[INI[10], "pensando"], [tDc - .05, "surpresa"], [tMi, "animada"], [tVo, "feliz"], [tCu - .05, "orgulhosa"]], t);
    virado(1780, () => kaua(1780, 790, .62, [[INI[10], "curiosa"], [tVo, "feliz"], [tCu, "animada"]], t));
    balao("eu cliquei em minimizar!", 430, 180, seg(t, tMi - .3, tMi) * (1 - seg(t, tCl - .3, tCl - .1)), 1);
    balao("Ufa!", 430, 300, seg(t, tUf - .1, tUf + .2), 1);
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 11 — OS CONSELHOS DO KAUÃ ================= */
CENAS[11] = { chip: "CUIDADOS",
  sons() { return [[wt(11, "fechar"), "click"], [wt(11, "livre"), "ding"], [wt(11, "lento"), "zum"], [wt(11, "nunca"), "alerta"]]; },
  draw(t) {
    const tFe = wt(11, "fechar"), tAp = wt(11, "apaga"), tLi = wt(11, "livre"), tCo = wt(11, "Com"), tLe = wt(11, "lento"), tNu = wt(11, "nunca"), tCg = wt(11, "colegas");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [FIMC[11], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    // 1) fechar não apaga
    cartaoBranco(480, 470, 500, 480, seg(t, tFe - .1, tFe + .4), -.02, () => { txt("✕ fechar", 0, -190, 36, 900, NAVY); emoji("🎮", 0, -40, 110); txt("o programa continua instalado", 0, 90, 26, 800, "#475569"); visto(150, -90, 40, seg(t, tAp, tAp + .3)); pilula("computador mais livre", 0, 170, seg(t, tLi - .05, tLi + .3), "#bbf7d0", 26, "#14532d"); });
    // 2) muita coisa aberta = lento
    cartaoBranco(1000, 470, 460, 480, seg(t, tCo - .1, tCo + .4), .02, () => { txt("muita coisa aberta", 0, -190, 32, 900, NAVY); for (let i = 0; i < 5; i++) { const k = seg(t, tCo + i * .15, tCo + .3 + i * .15); if (k > 0) { g.save(); g.translate(-90 + i * 40, -90 + i * 28); g.scale(.28 * back(k), .28 * back(k)); janela(0, 0, 520, 320, "", ["#7c3aed", "#16a34a", "#f59e0b", "#3b82f6", "#ef4444"][i], null, null, t); g.restore(); } }
      const kl = seg(t, tLe - .1, tLe + .3); if (kl > 0) { g.save(); g.translate(lerp(-120, 120, (t * .05) % 1), 150); g.scale(back(kl), back(kl)); emoji("🐌", 0, 0, 70); g.restore(); } });
    // 3) nunca mexa nos arquivos dos colegas
    cartaoBranco(1480, 470, 420, 480, seg(t, tNu - .1, tNu + .4), -.02, () => { txt("arquivos dos colegas", 0, -190, 28, 900, "#b91c1c"); emoji("📁", 0, -30, 120); const kx = seg(t, tCg - .1, tCg + .3); if (kx > 0) { g.save(); g.scale(back(kx), back(kx)); emoji("🚫", 0, -30, 170); g.restore(); } txt("não mexa!", 0, 150, 34, 900, "#b91c1c"); });
    tela();
    holofote(1480, 440, 260, seg(t, tCg - .1, tCg + .3) * (1 - seg(t, FIMC[11] - .5, FIMC[11] - .2)) * .45);
    kaua(1830, 900, .4, [[INI[11], "explicando"], [tLe - .05, "preocupada"], [tNu - .05, "foco"]], t);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "celular"), "pop"], [wt(12, "tocar"), "click"], [wt(12, "segurar"), "click"], [wt(12, "caixa"), "pop"], [wt(12, "totem"), "pop"], [wt(12, "trabalho"), "pop"]]; },
  draw(t) {
    const tCe = wt(12, "celular"), tTo = wt(12, "tocar"), tSg = wt(12, "segurar"), tCx = wt(12, "caixa"), tTt = wt(12, "totem"), tTr = wt(12, "trabalho"), tDi = wt(12, "digita"), tAp = wt(12, "apaga", 0), tFe = wt(12, "fecha");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tCe - .3, 600, 520, 1.06], [tCx - 1, 620, 520, 1.06], [tCx - .3, 960, 520, 1.06], [tTr - 1, 980, 520, 1.06], [tTr - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 470, 440, 540, seg(t, tCe - .1, tCe + .4), -.02, () => { txt("📱 no celular", 0, -210, 32, 900, NAVY); g.fillStyle = NAVY; rr(-90, -150, 180, 300, 26); g.fill(); g.fillStyle = "#38bdf8"; rr(-78, -134, 156, 268, 16); g.fill(); emoji("📁", 0, -40, 60);
      const r1 = seg(t, tTo, tTo + .5); if (r1 > 0 && r1 < 1) { g.strokeStyle = `rgba(255,255,255,${1 - r1})`; g.lineWidth = 6; g.beginPath(); g.arc(0, -40, 20 + 50 * r1, 0, 7); g.stroke(); }
      const km = seg(t, tSg + .2, tSg + .5); if (km > 0) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-60, 0, 120, 90, 10); g.fill(); g.stroke(); txt("Abrir", -40, 25, 20, 800, NAVY, "left"); txt("Apagar", -40, 60, 20, 800, NAVY, "left"); }
      txt(t < tSg ? "tocar = clicar" : "tocar e segurar = clique direito", 0, 200, 24, 800, "#475569"); });
    cartaoBranco(960, 470, 440, 540, seg(t, tCx - .1, tCx + .4), .02, () => { txt("🏧 caixa e totem", 0, -210, 32, 900, NAVY); g.fillStyle = "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-110, -150, 220, 320, 20); g.fill(); g.stroke(); g.fillStyle = "#bae6fd"; rr(-85, -125, 170, 150, 10); g.fill(); g.stroke();
      ["Saldo", "Saque"].forEach((s, i) => { const on = pisca(t, tTt + i * .5, tTt + .5 + i * .5); g.fillStyle = on > .5 ? YEL : "#fff"; rr(-70, -110 + i * 66, 140, 52, 10); g.fill(); g.stroke(); txt(s, 0, -84 + i * 66, 24, 800, NAVY); });
      txt("botões na tela", 0, 220, 26, 800, "#475569"); });
    cartaoBranco(1440, 470, 440, 540, seg(t, tTr - .1, tTr + .4), -.02, () => { txt("🏫 trabalho da escola", 0, -210, 30, 900, NAVY);
      [["⌨️ digita", tDi], ["⌫ apaga o erro", tAp], ["💾 salve e feche", tFe]].forEach(([s, q], i) => { const k = seg(t, q - .1, q + .2); g.save(); g.translate(0, -100 + i * 110); g.scale(1 + .06 * Math.sin(Math.PI * seg(t, q - .1, q + .4)), 1 + .06 * Math.sin(Math.PI * seg(t, q - .1, q + .4))); g.fillStyle = k > .5 ? YEL : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-180, -38, 360, 76, 38); g.fill(); g.stroke(); txt(s, 0, 2, 28, 800, NAVY); g.restore(); }); });
    tela();
    virado(1835, () => lara(1835, 900, .4, [[INI[12], "animada"], [tCx - .05, "curiosa"], [tTr - .05, "feliz"]], t)); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tCe - .4, tCe)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ================= */
CENAS[13] = { chip: "",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[13], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    salaPC(t, cam);
    lara(560, 790, .64, [[INI[13], "feliz"]], t); kaua(1380, 790, .62, [[INI[13], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[13] + .1, INI[13] + .5), 76);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 400, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 452, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 7: "wipe", 8: "cortina", 10: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
