/* ============================================================================
   7º ano · Missão 1 · PROGRAMAR COM BLOCOS: MONTE O SEU JOGO! — animação em código (20/12/2026)
   MUNDO DO VÍDEO: o "Pulo do Caio", um joguinho de plataforma que nasce na tela enquanto os blocos
   se encaixam no editor. De um lado, o editor (o que o Caio escreve); do outro, o jogo (o que o
   computador faz). Cada bloco que encaixa faz alguma coisa acontecer no jogo.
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
const COR = { mostrar: COR_BLOCO.mostrar, repita: "#5ba55b", se: "#5b80a5", variavel: COR_BLOCO.variavel, jogo: "#7c3aed" };
const GAV = [["🔁", "Repetir", COR.repita], ["❓", "Se", COR.se], ["🔤", "Texto", "#4f9a4a"], ["📦", "Variáveis", COR.variavel], ["🎮", "Jogo", COR.jogo]];
/** bloco em C (repita, se): cabeça com o texto, braço à esquerda e boca para os blocos de dentro (altura hIn) */
function blocoC(x, y, partes, hIn, k, t, cor, brilhoK, rodape) {
  if (k <= 0) return; const w = Math.max(blocoLargura(partes), 300), e = EASE.mola ? EASE.mola(cl(k)) : back(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3);
  if (brilhoK > 0) brilho(w / 2, (BL_H + hIn) / 2, w * .7, brilhoK, t);
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(14, 0); g.lineTo(w - 14, 0); g.quadraticCurveTo(w, 0, w, 14); g.lineTo(w, BL_H - 14); g.quadraticCurveTo(w, BL_H, w - 14, BL_H); g.lineTo(40, BL_H); g.lineTo(40, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn + 44); g.lineTo(14, BL_H + hIn + 44); g.quadraticCurveTo(0, BL_H + hIn + 44, 0, BL_H + hIn + 30); g.lineTo(0, 14); g.quadraticCurveTo(0, 0, 14, 0); g.closePath(); g.fill(); g.stroke();
  let xx = 28; g.font = `800 ${BL_F}px ${F}`; partes.forEach(p => { if (typeof p === "string") { txt(p, xx, BL_H / 2 + 2, BL_F, 800, "#fff", "left"); xx += g.measureText(p).width + 18; g.font = `800 ${BL_F}px ${F}`; } else { const ww = g.measureText(p.s).width + 52; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(xx, 13, ww, BL_H - 26, (BL_H - 26) / 2); g.fill(); g.stroke(); txt(p.s, xx + ww / 2, BL_H / 2 + 2, BL_F - 2, 800, NAVY); g.font = `800 ${BL_F}px ${F}`; xx += ww + 18; } });
  if (rodape) txt(rodape, 24, BL_H + hIn + 23, 26, 800, "#fff", "left");
  g.restore();
}
/* ---------------- o jogo: Pulo do Caio ---------------- */
/** tela do jogo: (x, y) canto superior esquerdo, w × h. o = { heroi: [u, pulo], moedas: [visível…], espinho, vidas, pontos, msg } */
function jogo(x, y, w, h, t, o) {
  o = o || {}; g.save(); g.translate(x, y);
  g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-14, -14, w + 28, h + 28, 26); g.fill(); g.stroke();
  g.beginPath(); g.rect(0, 0, w, h); g.clip();
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7dd3fc"); gr.addColorStop(1, "#e0f2fe"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff"; for (let i = 0; i < 3; i++) { const cx = ((i * 260 + t * 20) % (w + 200)) - 100, cy = 60 + i * 30; g.beginPath(); g.arc(cx, cy, 26, 0, 7); g.arc(cx + 30, cy - 10, 32, 0, 7); g.arc(cx + 62, cy, 24, 0, 7); g.fill(); }
  const chao = h - 70; g.fillStyle = "#22c55e"; g.fillRect(0, chao, w, 18); g.fillStyle = "#a16207"; g.fillRect(0, chao + 18, w, 60);
  // espinho
  if (o.espinho !== 0) { const ex = w * .62; g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(ex + i * 26, chao); g.lineTo(ex + 13 + i * 26, chao - 34); g.lineTo(ex + 26 + i * 26, chao); g.closePath(); g.fill(); g.stroke(); } }
  // moedas
  (o.moedas || [1, 1, 1]).forEach((v, i) => { if (v <= 0) return; const mx = w * (.3 + i * .22), my = chao - 130 - (i % 2) * 30, z = back(cl(v)); g.save(); g.translate(mx, my + Math.sin(t * 3 + i) * 5); g.scale(z * Math.abs(Math.cos(t * 2 + i)) + .2, z); g.fillStyle = "#facc15"; g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.stroke(); g.restore(); });
  // herói: o Caio pequenininho
  if (o.heroi) { const [u, pulo] = o.heroi, hx = lerp(60, w - 80, u), hy = chao - Math.abs(Math.sin(Math.PI * pulo)) * 120; caio(hx, hy + 6, .22, [[0, o.emo || "animada"]], t); }
  // placar
  g.fillStyle = "rgba(15,23,42,.65)"; rr(10, 10, 230, 46, 14); g.fill(); txt("❤️ " + (o.vidas == null ? 3 : o.vidas) + "   ⭐ " + (o.pontos || 0), 26, 34, 26, 900, "#fff", "left");
  if (o.msg) { const [s, k] = o.msg; if (k > 0) { g.save(); g.globalAlpha *= cl(k); g.fillStyle = "rgba(15,23,42,.8)"; rr(w / 2 - 170, 66, 340, 76, 18); g.fill(); txt(s, w / 2, 106, 38, 900, "#fde68a"); g.restore(); } }
  g.restore();
}
function salaPC(t, cam) {
  fundoCor("#fde68a", "#fef3c7");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#fcd34d"; g.fillRect(-1200, 0, 4400, 740);
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(120, 150, 300, 230, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(270, 150); g.lineTo(270, 380); g.moveTo(120, 265); g.lineTo(420, 265); g.stroke();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#b45309"; g.fillRect(-2000, 740, 6000, 1400); g.fillStyle = "#92400e"; g.fillRect(-2000, 736, 6000, 10);
  g.fillStyle = "#a16207"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(760, 700, 900, 34, 8); g.fill(); g.stroke(); g.fillRect(800, 734, 26, 140); g.fillRect(1594, 734, 26, 140);
}
function monitorPC(x, y, w, h, t, dentro) { g.save(); g.fillStyle = "#475569"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 40, y + h / 2 + 18, 80, 60, 8); g.fill(); g.stroke(); g.fillStyle = "#1e293b"; rr(x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 20); g.fill(); g.stroke(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); g.fillStyle = "#f8fafc"; g.fillRect(x - w / 2, y - h / 2, w, h); if (dentro) dentro(x - w / 2, y - h / 2, w, h); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [1, "click"], [1.4, "click"], [1.8, "click"], [wt(0, "jogo") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, 1], [FIMC[0], 960, 590, .94, "out"]]);
    telaGrandeFundo(t, cam, "#1e1b4b");
    g.save(); g.globalAlpha *= .45; jogo(560, 380, 800, 380, t, { heroi: [seg(t, .2, FIMC[0]), Math.sin(t * 3) * .5 + .5], pontos: Math.floor(seg(t, .5, 3) * 30) }); g.restore();
    tela();
    palavra("PROGRAMAR COM", 960, 130, seg(t, .1, .5), 60);
    letraJanela("BLOCOS", 960, 320, 210, seg(t, .2, .8), (c2, w, h, tt) => { const cs = ["#5ba55b", "#5b80a5", "#c2612f", "#b8467a", "#7c3aed"]; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { c2.fillStyle = cs[(i + j + Math.floor(tt * 2)) % 5]; c2.fillRect(i * w / 6, j * h / 4, w / 6 - 4, h / 4 - 4); } }, t);
    palavraMascara("MONTE O SEU JOGO!", 960, 560, seg(t, wt(0, "monte") - .3, wt(0, "monte") + .4), 66);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 820, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 864, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: "faz um jogo aí!" ================= */
CENAS[1] = { chip: "O DESAFIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "ideia"), "ding"], [wt(1, "Pulo"), "pop"], [wt(1, "faz"), "click"], [wt(1, "nada"), "sumiu"], [wt(1, "riu"), "pop"], [wt(1, "lingua"), "ding"]]; },
  draw(t) {
    const tId = wt(1, "ideia"), tPu = wt(1, "Pulo"), tSe = wt(1, "sentou"), tFa = wt(1, "faz"), tNa = wt(1, "nada"), tRi = wt(1, "riu"), tEn = wt(1, "entende"), tLi = wt(1, "lingua");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tFa - .3, 1120, 450, 1.25], [tNa + .6, 1120, 460, 1.2], [tRi - .3, 960, 540, 1]]);
    salaPC(t, cam);
    monitorPC(1210, 450, 520, 340, t, (x0, y0, w, h) => { const kn = seg(t, tNa, tNa + .3); g.fillStyle = "#0f172a"; g.fillRect(x0, y0, w, h); txt("> faz um jogo aí!", x0 + 30, y0 + 60, 28, 800, "#4ade80", "left"); if (kn > 0) { txt("…", x0 + w / 2, y0 + h / 2, 90, 900, "#64748b"); } if (Math.floor(t * 2) % 2) { g.fillStyle = "#4ade80"; g.fillRect(x0 + 30, y0 + 90, 16, 26); } });
    caio(800, 790, .64, [[INI[1], "animada"], [tSe, "foco"], [tFa - .05, "explicando"], [tNa, "confusa"], [tLi, "curiosa"]], t);
    const kd = seg(t, tRi - .6, tRi); if (kd > 0) duda(lerp(-150, 430, eout(kd)), 790, .62, [[tRi - .6, "feliz"], [tEn - .05, "explicando"]], t, kd < 1 ? 1 : 0);
    balao("vou criar o Pulo do Caio!", 800, 290, seg(t, tPu - .2, tPu + .1) * (1 - seg(t, tFa - .4, tFa - .2)), 1);
    balao("faz um jogo aí!", 800, 290, seg(t, tFa - .1, tFa + .2) * (1 - seg(t, tNa + .6, tNa + .8)), 1);
    balao("fale a língua dele!", 430, 290, seg(t, tLi - .2, tLi + .1), 1);
    const kq = seg(t, tNa, tNa + .3) * (1 - seg(t, tRi - .3, tRi)); if (kq > 0) { g.save(); g.translate(800, 330); g.scale(back(kq), back(kq)); txtC("?", 0, 0, 100, YEL); g.restore(); }
    tela();
    pilula("e… nada aconteceu!", 960, 170, seg(t, tNa - .05, tNa + .3) * (1 - seg(t, tRi - .3, tRi)), "#fecaca", 40, "#7f1d1d");
  } };

/* ================= cena 2 — ALGORITMO e PROGRAMA ================= */
CENAS[2] = { chip: "ALGORITMO",
  sons() { return [[wt(2, "algoritmo"), "ding"], [wt(2, "receita"), "pop"], [wt(2, "programa"), "ding"], [wt(2, "blocos"), "click"], [wt(2, "pecas"), "click"]]; },
  draw(t) {
    const tAl = wt(2, "algoritmo"), tOr2 = wt(2, "ordem"), tPa = wt(2, "passos"), tRe = wt(2, "receita"), tPr = wt(2, "programa"), tLi = wt(2, "linguagem"), tBl = wt(2, "blocos"), tPe = wt(2, "pecas");
    const cam = camAt(t, [[INI[2], 960, 540, 1], [FIMC[2], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const kR = seg(t, tPa - .2, tPa + .3) * (1 - seg(t, tPr - .4, tPr - .1));
    cartaoBranco(900, 640, 860, 500, kR, -.02, () => { txt(t > tRe - .2 ? "🎂 receita de bolo" : "📋 lista de passos", 0, -200, 40, 900, NAVY); ["1. misture os ovos", "2. coloque a farinha", "3. leve ao forno"].forEach((s, i) => { const on = pisca(t, tOr2 + i * .4, tOr2 + .4 + i * .4) + pisca(t, tRe + .3 + i * .4, tRe + .7 + i * .4); g.fillStyle = on > .5 ? "#fef9c3" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-360, -120 + i * 110, 720, 84, 18); g.fill(); g.stroke(); txt(s, -330, -78 + i * 110, 34, 800, NAVY, "left"); }); });
    const kB = seg(t, tBl - .2, tBl + .3);
    if (kB > 0) { bloco(380, 360, ["mostrar na tela", { s: "Olá!", tipo: "txt" }], seg(t, tBl - .1, tBl + .3), t, { cor: COR.mostrar }); bloco(380, 444, ["pular"], seg(t, tBl + .2, tBl + .5), t, { cor: COR.jogo }); bloco(380, 528, ["pegar moeda"], seg(t, tPe - .1, tPe + .2), t, { cor: COR.jogo }); }
    const kP = seg(t, tPr - .1, tPr + .3) * (1 - seg(t, tBl - .4, tBl - .1)); if (kP > 0) { g.save(); g.translate(700, 540); g.scale(back(kP), back(kP)); g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-360, -200, 720, 400, 24); g.fill(); g.stroke(); txt("algoritmo + linguagem", 0, -110, 40, 900, "#fde68a"); txt("do computador", 0, -60, 40, 900, "#fde68a"); txt("= PROGRAMA", 0, 60, 70, 900, "#4ade80"); g.restore(); }
    tela();
    caio(1800, 900, .42, [[INI[2], "curiosa"], [tRe, "feliz"], [tBl - .05, "animada"]], t);
    palavraMascara("ALGORITMO", 960, 150, seg(t, tAl - .1, tAl + .5) * (1 - seg(t, tPr - .4, tPr - .1)), 96, "passos em ordem para resolver um problema");
    palavraMascara("PROGRAMA", 960, 150, seg(t, tPr - .1, tPr + .5) * (1 - seg(t, tBl - .4, tBl - .1)), 96, "algoritmo que o computador entende");
    pilula("a nossa linguagem: blocos que se encaixam", 960, 150, seg(t, tBl - .05, tBl + .3), YEL, 40);
  } };

/* ================= cena 3 — DE CIMA PARA BAIXO: rodar ================= */
CENAS[3] = { chip: "RODAR",
  sons() { return [[wt(3, "cima"), "tique"], [wt(3, "baixo"), "tique"], [wt(3, "exatamente"), "ding"], [wt(3, "executar"), "click"], [wt(3, "rodar"), "ding"]]; },
  draw(t) {
    const tCi = wt(3, "cima"), tVe = wt(3, "vez"), tEx = wt(3, "exatamente"), tNe = wt(3, "Nem"), tEc = wt(3, "executar"), tRo = wt(3, "rodar");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [FIMC[3], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 4, 1, t);
    const L = [["mostrar na tela", { s: "Olá!", tipo: "txt" }, COR.mostrar], ["pular", null, COR.jogo], ["andar", null, COR.jogo], ["pegar moeda", null, COR.jogo]];
    const cur = Math.floor(seg(t, tCi, tNe) * 4.99), passo = t > tEc ? Math.min(3, Math.floor((t - tEc) / .8)) : -1;
    L.forEach(([a, b, c], i) => bloco(360, 220 + i * 96, b ? [a, b] : [a], 1, t, { cor: c, brilho: (t > tCi && t < tNe + .5 && cur === i) || passo === i ? 1 : 0 }));
    // a setinha que lê de cima para baixo
    if (t > tCi - .2 && t < tNe + .5) { const y = 220 + 42 + (cur) * 96; txtC("➜", 320, y, 56, YEL); }
    botaoRodar(1240, 260, seg(t, tEc - .1, tEc + .3) + seg(t, tRo - .1, tRo + .3), t);
    const e0 = tEc, pu = seg(t, e0 + .8, e0 + 1.5), an = seg(t, e0 + 1.6, e0 + 2.3), pg = t > e0 + 2.4;
    jogo(1110, 360, 770, 380, t, { heroi: [.02 + .23 * eio(an), Math.sin(Math.PI * pu)], moedas: [pg ? 0 : 1, 1, 1], pontos: pg ? 10 : 0, msg: ["Olá!", seg(t, e0, e0 + .3) * (1 - seg(t, e0 + 1.4, e0 + 1.8))] });
    tela();
    duda(1790, 905, .4, [[INI[3], "explicando"], [tEx - .05, "foco"], [tRo, "feliz"]], t);
    pilula("de cima para baixo, um de cada vez", 540, 850, seg(t, tCi - .1, tCi + .3) * (1 - seg(t, tEc - .3, tEc)), YEL, 30);
    pilula("nem mais, nem menos", 1495, 820, seg(t, tNe - .05, tNe + .3) * (1 - seg(t, tEc - .3, tEc)), "#fff", 34);
    pilula("executar = rodar o programa", 1495, 820, seg(t, tEc - .05, tEc + .3), YEL, 34);
  } };

/* ================= cena 4 — MOSTRAR NA TELA ================= */
CENAS[4] = { chip: "MOSTRAR NA TELA",
  sons() { return [[wt(4, "Primeiro"), "pop"], [wt(4, "mensagem"), "tique"], [wt(4, "Ola"), "click"], [wt(4, "aparece"), "ding"]]; },
  draw(t) {
    const tPr = wt(4, "Primeiro"), tMe = wt(4, "mensagem"), tOl = wt(4, "Ola"), tAp = wt(4, "aparece"), tO2 = wt(4, "Ola", 1);
    const cam = camAt(t, [[INI[4], 960, 540, 1], [tAp - .3, 1000, 540, 1]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 2, seg(t, tPr - .2, tPr + .2), t);
    bloco(380, 330, ["mostrar na tela", { s: t > tOl - .2 ? "Olá!" : "…", tipo: "txt", brilho: pisca(t, tOl - .1, tAp) }], seg(t, tPr - .1, tPr + .4), t, { cor: COR.mostrar, brilho: pisca(t, tMe, tOl - .2) });
    botaoRodar(1460, 280, seg(t, tAp - .4, tAp - .1), t);
    telaSaida(1140, 400, 650, 300, ["Olá!"], seg(t, tAp - .1, tAp + .4), t);
    tela();
    caio(1790, 905, .4, [[INI[4], "foco"], [tAp - .05, "feliz"], [tO2, "animada"]], t);
  } };

/* ================= cena 5 — REPITA (laço) ================= */
CENAS[5] = { chip: "REPETIÇÃO",
  sons() { const s = [[wt(5, "pular"), "pop"], [wt(5, "repita"), "click"], [wt(5, "laco"), "ding"], [wt(5, "Repita"), "click"]]; for (let i = 0; i < 3; i++) s.push([wt(5, "pulo") + i * .45, "voa"]); return s; },
  draw(t) {
    const tPu = wt(5, "pular"), tTr = wt(5, "tres"), tRe = wt(5, "repita"), tLa = wt(5, "laco"), tR2 = wt(5, "Repita", 1), tVa = wt(5, "varias"), tPl = wt(5, "pulo");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 0, seg(t, tRe - .2, tRe + .2), t);
    const kTres = seg(t, tTr - .1, tTr + .4) * (1 - seg(t, tRe - .3, tRe));
    for (let i = 0; i < 3; i++) bloco(380, 260 + i * 96, ["pular"], kTres * seg(t, tTr + i * .15, tTr + .3 + i * .15), t, { cor: COR.jogo });
    if (kTres > .2) { g.save(); g.globalAlpha *= kTres; pilula("3 blocos iguais…", 820, 360, 1, "#fff", 30); g.restore(); }
    const kR = seg(t, tR2 - .2, tR2 + .3);
    blocoC(380, 260, ["repita", { s: "3" }, "vezes"], 96, kR, t, COR.repita, pisca(t, tVa, tPl + 1.5));
    bloco(420, 260 + BL_H, ["pular"], kR, t, { cor: COR.jogo, brilho: pisca(t, tPl, tPl + 1.4) });
    const kp = seg(t, tPl - .1, tPl + 1.4), pulo = (kp * 3) % 1;
    jogo(1110, 300, 770, 400, t, { heroi: [.3 + .4 * kp, kp > 0 && kp < 1 ? pulo : 0], espinho: 0 });
    for (let i = 0; i < 3; i++) { const k = seg(t, tPl + i * .45, tPl + .3 + i * .45); if (k > 0) { g.save(); g.translate(1300 + i * 190, 780); g.scale(back(k), back(k)); txtC("pulo!", 0, 0, 48, YEL); g.restore(); } }
    tela();
    duda(1790, 905, .4, [[INI[5], "explicando"], [tLa - .05, "animada"], [tPl, "feliz"]], t);
    palavraMascara("REPETIÇÃO = LAÇO", 1495, 170, seg(t, tLa - .1, tLa + .5), 54, "faz os blocos de dentro várias vezes");
  } };

/* ================= cena 6 — SE, FAÇA, SENÃO ================= */
CENAS[6] = { chip: "SELEÇÃO",
  sons() { return [[wt(6, "condicao"), "ding"], [wt(6, "moeda"), "pop"], [wt(6, "dez"), "ding"], [wt(6, "Senao", 1), "click"], [wt(6, "escola"), "whoosh"], [wt(6, "passou"), "ding"], [wt(6, "recuperacao"), "tique"]]; },
  draw(t) {
    const tCo = wt(6, "condicao"), tPg = wt(6, "pergunta"), tMo = wt(6, "moeda"), tDe = wt(6, "dez"), tSn = wt(6, "Senao", 1), tTe = wt(6, "tente"), tEs = wt(6, "escola"), tCi = wt(6, "cinco"), tPa = wt(6, "passou"), tRc = wt(6, "recuperacao");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 1, seg(t, INI[6] + .2, INI[6] + .6), t);
    const kS = seg(t, INI[6] + .3, INI[6] + .8), escola = t > tEs - .2;
    blocoC(340, 230, ["se", { s: escola ? "nota ≥ 5" : "pegou a moeda" }, "faça"], 96, kS, t, COR.se, pisca(t, tCo, tPg + 1));
    bloco(380, 230 + BL_H, ["mostrar na tela", { s: escola ? "passou" : "+10 pontos", tipo: "txt" }], seg(t, tMo - .1, tMo + .3), t, { cor: COR.mostrar, brilho: pisca(t, tDe, tSn - .2) + pisca(t, tPa, tRc - .2) });
    blocoC(340, 230 + BL_H + 96 + 44, ["senão"], 96, seg(t, tSn - .2, tSn + .2), t, COR.se, 0);
    bloco(380, 230 + 2 * BL_H + 96 + 44, ["mostrar na tela", { s: escola ? "recuperação" : "tente de novo", tipo: "txt" }], seg(t, tTe - .1, tTe + .3), t, { cor: COR.mostrar, brilho: pisca(t, tTe, tEs - .3) + pisca(t, tRc, FIMC[6]) });
    if (!escola) { const pegou = t < tSn; jogo(1110, 300, 770, 400, t, { heroi: [pegou ? .05 + .25 * eio(seg(t, tMo - .9, tMo)) : .3, pegou ? Math.sin(Math.PI * seg(t, tMo - .5, tMo)) : 0], moedas: [pegou && t > tMo ? 0 : 1, 1, 1], pontos: pegou && t > tDe ? 10 : 0, msg: [pegou ? "+10 pontos" : "tente de novo", pegou ? seg(t, tDe, tDe + .3) : seg(t, tTe, tTe + .3)], emo: pegou ? "animada" : "triste" }); }
    else { cartaoBranco(1500, 520, 700, 460, seg(t, tEs - .2, tEs + .3), .02, () => { txt("🏫 na escola", 0, -170, 40, 900, NAVY); txt("nota 7", 0, -80, 54, 900, NAVY); txt("é 5 ou mais? SIM", 0, 10, 36, 800, "#15803d"); pilula("passou ✔", 0, 110, seg(t, tPa - .05, tPa + .3), "#bbf7d0", 36, "#14532d"); pilula("senão: recuperação", 0, 190, seg(t, tRc - .05, tRc + .3), "#fecaca", 28, "#7f1d1d"); }); }
    tela();
    caio(1790, 905, .4, [[INI[6], "foco"], [tDe - .05, "feliz"], [tTe - .05, "preocupada"], [tPa - .05, "animada"]], t);
    pilula("condição = pergunta de sim ou não", 1495, 210, seg(t, tCo - .05, tCo + .3) * (1 - seg(t, tEs - .4, tEs - .1)), YEL, 32);
  } };

/* ================= cena 7 — AS TRÊS IDEIAS ================= */
CENAS[7] = { chip: "AS 3 IDEIAS",
  sons() { return [[wt(7, "Sequencia"), "pop"], [wt(7, "Repeticao"), "pop"], [wt(7, "Selecao"), "pop"], [wt(7, "bone"), "ding"]]; },
  draw(t) {
    const tSq = wt(7, "Sequencia"), tAc = wt(7, "acordar"), tRp = wt(7, "Repeticao"), tPo = wt(7, "polichinelos"), tSl = wt(7, "Selecao"), tGu = wt(7, "guarda"), tBo = wt(7, "bone");
    const cam = camAt(t, [[INI[7], 960, 540, 1.02], [FIMC[7], 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const card = (x, tit, cor, k, luz, dentro) => cartaoBranco(x, 520, 520, 600, k, 0, () => { if (luz > 0) brilho(0, -230, 200, luz, t); g.fillStyle = cor; rr(-260, -300, 520, 90, [30, 30, 0, 0]); g.fill(); txt(tit, 0, -255, 44, 900, "#fff"); dentro(); });
    card(380, "SEQUÊNCIA", COR.mostrar, seg(t, tSq - .2, tSq + .3), pisca(t, tSq, tRp - .2), () => { ["⏰ acordar", "🪥 escovar os dentes", "☕ tomar café"].forEach((s, i) => { const k = seg(t, tAc - .1 + i * .5, tAc + .2 + i * .5); g.save(); g.globalAlpha *= .3 + .7 * k; g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-220, -170 + i * 120, 440, 90, 18); g.fill(); g.stroke(); txt(s, 0, -124 + i * 120, 32, 800, NAVY); g.restore(); if (i < 2) txt("↓", 0, -64 + i * 120, 30, 900, "#94a3b8"); }); });
    card(960, "REPETIÇÃO", COR.repita, seg(t, tRp - .2, tRp + .3), pisca(t, tRp, tSl - .2), () => { const n = Math.min(10, Math.floor(seg(t, tPo - .3, tSl - .3) * 10.99)); txt("🤸", 0, -80 + (n % 2) * -20, 120, 400, NAVY); txt(n + " de 10", 0, 90, 52, 900, NAVY); txt("polichinelos", 0, 160, 32, 800, "#475569"); });
    card(1540, "SELEÇÃO", COR.se, seg(t, tSl - .2, tSl + .3), pisca(t, tSl, FIMC[7]), () => { txt("vai chover?", 0, -150, 38, 900, NAVY); const kg = seg(t, tGu - .1, tGu + .3), kb = seg(t, tBo - .1, tBo + .3); txt("SIM", -110, -60, 32, 900, "#15803d"); txt("NÃO", 110, -60, 32, 900, "#b91c1c"); if (kg > 0) { g.save(); g.translate(-110, 50); g.scale(back(kg), back(kg)); emoji("☂️", 0, 0, 110); g.restore(); } if (kb > 0) { g.save(); g.translate(110, 50); g.scale(back(kb), back(kb)); emoji("🧢", 0, 0, 110); g.restore(); } txt("guarda-chuva  ·  boné", 0, 190, 28, 800, "#475569"); });
    tela();
    duda(140, 905, .38, [[INI[7], "explicando"], [tBo, "feliz"]], t);
    pilula("as 3 ideias dos algoritmos", 960, 160, seg(t, INI[7] + .1, INI[7] + .5), YEL, 40);
  } };

/* ================= cena 8 — A ORDEM MUDA O RESULTADO ================= */
CENAS[8] = { chip: "A ORDEM",
  sons() { const s = [[wt(8, "ordem"), "alerta"], [wt(8, "tirou"), "whoosh"], [wt(8, "resultado"), "ding"]]; for (let i = 1; i <= 3; i++) s.push([wt(8, "fim", i), "pop"]); s.push([wt(8, "vez"), "pop"]); return s; },
  draw(t) {
    const tOr = wt(8, "ordem"), tDe = wt(8, "dentro"), tF1 = wt(8, "fim", 1), tF3 = wt(8, "fim", 3), tTi = wt(8, "tirou"), tFo = wt(8, "fora"), tVz = wt(8, "vez"), tRs = wt(8, "resultado");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 0, 1, t);
    const fora = seg(t, tTi - .1, tTi + .6);
    blocoC(360, 230, ["repita", { s: "3" }, "vezes"], 96 + 84 * (1 - eio(fora)), 1, t, COR.repita, 0);
    bloco(400, 230 + BL_H, ["pular"], 1, t, { cor: COR.jogo });
    const fy = lerp(230 + 2 * BL_H, 230 + BL_H + 96 + 44, eio(fora)), fx = lerp(400, 360, eio(fora));
    bloco(fx, fy, ["mostrar na tela", { s: "fim", tipo: "txt" }], seg(t, tDe - .2, tDe + .2), t, { cor: COR.mostrar, brilho: pisca(t, tDe, tF1) + pisca(t, tFo, tVz + .5) });
    const linhas = t < tTi - .2 ? ["fim", "fim", "fim"] : ["fim"], kS = t < tTi - .2 ? seg(t, tF1 - .1, tF3 + .3) : seg(t, Math.max(tTi + .7, tVz - .2), Math.max(tTi + 1, tVz + .3));
    telaSaida(1120, 260, 640, 340, linhas, kS * (t < tTi - .2 ? 1.6 : 1), t);
    holofote(1440, 410, 330, seg(t, tF1 - .1, tF1 + .3) * (1 - seg(t, tTi - .4, tTi - .1)) * .45);
    if (t < tTi - .2 && t > tF3) { txtC("😮 3 vezes!", 1440, 680, 48, "#fecaca"); }
    tela();
    caio(1790, 905, .4, [[INI[8], "foco"], [tF1, "surpresa"], [tTi - .05, "pensando"], [tVz, "feliz"]], t);
    palavra("ATENÇÃO À ORDEM!", 1440, 190, seg(t, tOr - .1, tOr + .3) * (1 - seg(t, tDe - .3, tDe)), 62);
    pilula("a posição do bloco muda o resultado!", 1440, 780, seg(t, tRs - .1, tRs + .3), YEL, 32);
  } };

/* ================= cena 9 — VARIÁVEL ================= */
CENAS[9] = { chip: "VARIÁVEL",
  sons() { return [[wt(9, "variavel"), "ding"], [wt(9, "caixinha"), "pop"], [wt(9, "Definir"), "click"], [wt(9, "tres"), "carimbo"]]; },
  draw(t) {
    const tVa = wt(9, "variavel"), tCx = wt(9, "caixinha"), tDf = wt(9, "Definir"), tTr = wt(9, "tres");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const kP = seg(t, INI[9] + .2, INI[9] + .6) * (1 - seg(t, tCx - .4, tCx - .1)); if (kP > 0) { g.save(); g.translate(960, 520); g.scale(back(kP), back(kP)); g.fillStyle = "rgba(15,23,42,.85)"; rr(-340, -110, 680, 220, 40); g.fill(); txt("❤️ 3      ⭐ 0", 0, 4, 100, 900, "#fff"); g.restore(); }
    // a caixinha com nome
    const kc = seg(t, tCx - .2, tCx + .3); if (kc > 0) { g.save(); g.translate(1300, 560); g.scale(back(kc), back(kc)); g.fillStyle = "#fbbf24"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-200, -120, 400, 260, 20); g.fill(); g.stroke(); g.fillStyle = "#f59e0b"; g.beginPath(); g.moveTo(-220, -120); g.lineTo(220, -120); g.lineTo(180, -180); g.lineTo(-180, -180); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; rr(-110, -110, 220, 60, 12); g.fill(); g.stroke(); txt("vidas", 0, -80, 36, 900, NAVY);
      const kv = seg(t, tTr - .1, tTr + .3); if (kv > 0) { g.save(); g.translate(0, 60 - (1 - eout(kv)) * 200); txtC("3", 0, 0, 110, "#fff"); g.restore(); } g.restore(); }
    bloco(260, 500, ["definir", { s: "vidas", tipo: "var" }, "para", { s: "3", tipo: "num" }], seg(t, tDf - .1, tDf + .3), t, { cor: COR.variavel, brilho: pisca(t, tDf, tTr + .6) });
    tela();
    duda(140, 905, .4, [[INI[9], "explicando"], [tTr, "feliz"]], t);
    palavraMascara("VARIÁVEL", 960, 160, seg(t, tVa - .1, tVa + .5), 96, "uma caixinha com nome que guarda um valor");
  } };

/* ================= cena 10 — ALTERAR POR ================= */
CENAS[10] = { chip: "ALTERAR POR",
  sons() { return [[wt(10, "alterar"), "click"], [wt(10, "espinho"), "glitch"], [wt(10, "dois"), "pop"], [wt(10, "moeda"), "pop"], [wt(10, "dez"), "ding"], [wt(10, "tempo"), "festa"]]; },
  draw(t) {
    const tAl = wt(10, "alterar"), tGa = wt(10, "gaveta"), tEs = wt(10, "espinho"), tMe = wt(10, "menos"), tDo = wt(10, "dois"), tMo = wt(10, "moeda"), tDz = wt(10, "dez"), tTe = wt(10, "tempo");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e293b");
    janelaEditor(40, 130, 1000, 760, GAV, 3, seg(t, tGa - .2, tGa + .2), t);
    bloco(360, 260, ["alterar", { s: "vidas", tipo: "var" }, "por", { s: "-1", tipo: "num" }], seg(t, tEs - .2, tEs + .2), t, { cor: COR.variavel, brilho: pisca(t, tMe, tDo + .5) });
    bloco(360, 380, ["alterar", { s: "pontos", tipo: "var" }, "por", { s: "10", tipo: "num" }], seg(t, tMo - .2, tMo + .2), t, { cor: COR.variavel, brilho: pisca(t, tDz, tTe) });
    const u = seg(t, tEs - 1, tMo + .3), bateu = t > tEs && t < tMo - .5;
    jogo(1110, 300, 770, 400, t, { heroi: [lerp(.45, .75, seg(t, tMo - .8, tMo)) * (t > tMo - .8 ? 1 : 0) + (t <= tMo - .8 ? .55 * seg(t, tEs - 1, tEs) + .02 : 0), t > tMo - .8 ? Math.sin(Math.PI * seg(t, tMo - .8, tMo)) : 0], vidas: t > tDo - .1 ? 2 : 3, pontos: t > tDz ? 10 : 0, moedas: [t > tMo ? 0 : 1, 1, 1], emo: bateu ? "assustada" : "animada" });
    if (bateu) glitch(t, tEs, .25);
    const k3 = seg(t, tMe - .1, tDo + .3); if (k3 > 0) { g.save(); g.translate(1495, 800); g.scale(back(cl(k3 * 2)), back(cl(k3 * 2))); txtC(t > tDo - .1 ? "❤️ 3 → 2" : "❤️ 3", 0, 0, 56, "#fecaca"); g.restore(); }
    tela();
    caio(1790, 905, .4, [[INI[10], "foco"], [tEs, "assustada"], [tMo, "feliz"], [tTe - .05, "orgulhosa"]], t);
    pilula("vidas, pontos e tempo: tudo variável!", 960, 160, seg(t, tTe - .4, tTe), YEL, 40);
  } };

/* ================= cena 11 — O JOGO FICOU PRONTO ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "pronto"), "ding"], [wt(11, "moedas"), "pop"], [wt(11, "espinhos"), "voa"], [wt(11, "turma"), "festa"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tPr = wt(11, "pronto"), tDu = wt(11, "Duda"), tMo = wt(11, "moedas"), tEp = wt(11, "espinhos"), tTu = wt(11, "turma"), tCu = wt(11, "cumprida");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tDu - .3, 1150, 450, 1.15], [tTu - .3, 960, 540, 1]]);
    salaPC(t, cam);
    monitorPC(1210, 450, 520, 340, t, (x0, y0, w, h) => { const u = seg(t, tDu, tEp + 1.2); jogo(x0 + 14, y0 + 14, w - 28, h - 28, t, { heroi: [u, Math.abs(Math.sin(u * 9))], pontos: t > tMo ? 20 : 0, moedas: [t > tMo - .2 ? 0 : 1, t > tMo + .2 ? 0 : 1, 1] }); });
    duda(880, 750, .64, [[INI[11], "animada"], [tDu, "foco"], [tEp, "feliz"], [tCu - .05, "orgulhosa"]], t);
    caio(460, 750, .64, [[INI[11], "orgulhosa"], [tTu, "animada"]], t);
    [[1700, "#fb7185"], [1840, "#38bdf8"]].forEach(([x, c], i) => { if (t < tTu - .3) return; pers({ camisa: c, cabelo: "#2b1a10", tipo: i % 2 ? "longo" : "curto", pele: ["#e0ac7e", "#8d5a3b"][i], calca: "#334155" }, x, 800, .5, [[tTu - .3, "feliz"]], t); });
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "despertador"), "sino"], [wt(12, "toca"), "ding"], [wt(12, "jogos"), "pop"], [wt(12, "diminui"), "tique"], [wt(12, "maquina"), "pop"], [wt(12, "centrifugar"), "zum"]]; },
  draw(t) {
    const tDe = wt(12, "despertador"), tSe = wt(12, "seis"), tTo = wt(12, "toca"), tJo = wt(12, "jogos"), tDi = wt(12, "diminui"), tMa = wt(12, "maquina"), tPs = [wt(12, "molhar"), wt(12, "bater"), wt(12, "enxaguar"), wt(12, "centrifugar")];
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tDe - .3, 600, 520, 1.06], [tJo - 1, 620, 520, 1.06], [tJo - .3, 960, 520, 1.06], [tMa - 1, 980, 520, 1.06], [tMa - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 470, 440, 540, seg(t, tDe - .1, tDe + .4), -.02, () => { txt("⏰ despertador", 0, -210, 32, 900, NAVY); const tr = t > tTo ? Math.sin(t * 40) * 6 : 0; emoji("⏰", tr, -50, 120); txt("se for 6:00", 0, 80, 32, 900, COR.se); txt("então: toca!", 0, 130, 32, 900, NAVY); txt("seleção", 0, 200, 26, 800, "#475569"); });
    cartaoBranco(960, 470, 440, 540, seg(t, tJo - .1, tJo + .4), .02, () => { txt("🎮 vida no jogo", 0, -210, 32, 900, NAVY); const v = t > tDi + .3 ? 2 : 3; txt("❤️".repeat(v) + "🖤".repeat(3 - v), 0, -60, 70, 400, NAVY); txt("vidas = " + v, 0, 60, 40, 900, COR.variavel); txt("variável", 0, 200, 26, 800, "#475569"); });
    cartaoBranco(1440, 470, 440, 540, seg(t, tMa - .1, tMa + .4), -.02, () => { txt("🧺 máquina de lavar", 0, -210, 30, 900, NAVY); ["molhar", "bater", "enxaguar", "centrifugar"].forEach((s, i) => { const k = seg(t, tPs[i] - .1, tPs[i] + .2); g.fillStyle = k > .5 ? "#fef9c3" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-160, -150 + i * 78, 320, 62, 16); g.fill(); g.stroke(); txt(s, 0, -118 + i * 78, 28, 800, NAVY); }); txt("sequência + repetição", 0, 200, 24, 800, "#475569"); });
    tela();
    virado(1835, () => duda(1835, 900, .4, [[INI[12], "animada"], [tJo - .05, "curiosa"], [tMa - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tDe - .4, tDe)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ================= */
CENAS[13] = { chip: "",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[13], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    salaPC(t, cam);
    caio(560, 790, .64, [[INI[13], "feliz"]], t); duda(1380, 790, .62, [[INI[13], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[13] + .1, INI[13] + .5), 76);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 400, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 452, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 3: "wipe", 7: "cortina", 8: "iris", 9: "wipe", 10: "cortina", 11: "iris", 12: "wipe", 13: "cortina" });
iniciarVideo(CENAS);
