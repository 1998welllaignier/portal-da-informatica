/* ============================================================================
   7º ano · 3º bim. · Missão 4 · GOLPES E PHISHING — animação em código (20/12/2026)
   MUNDO DO VÍDEO: a mensagem falsa é um ANZOL COM ISCA descendo num aquário. Congelando o tempo,
   a isca é desmontada peça por peça e cada sinal acende uma luz do MEDIDOR DE PERIGO. Depois,
   o Caio cai no golpe das moedas e aprende os 5 PASSOS (ordem nova: print → adulto → senha →
   duas etapas → contatos).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const VERM2 = "#dc2626";

/* ---------------- o aquário ---------------- */
function fundoAgua(t, cam) {
  fundoCor("#0369a1", "#0c4a6e");
  camCamada(cam[0], cam[1], cam[2], t, .35);
  g.fillStyle = "rgba(255,255,255,.07)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-400 + i * 500 + Math.sin(t + i) * 40, -400); g.lineTo(-200 + i * 500, -400); g.lineTo(100 + i * 500, 1400); g.lineTo(-100 + i * 500, 1400); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, .7);
  for (let i = 0; i < 26; i++) { const x = -500 + hash(i) * 2900, v = 60 + hash(i + 3) * 80, y = 1200 - ((t * v + hash(i + 9) * 1600) % 1700); g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = 3; g.beginPath(); g.arc(x + Math.sin(t * 2 + i) * 10, y, 6 + hash(i + 5) * 10, 0, 7); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#fcd34d"; g.beginPath(); g.moveTo(-2000, 900); for (let x = -2000; x <= 4000; x += 200) g.quadraticCurveTo(x + 100, 870 + 20 * Math.sin(x), x + 200, 900); g.lineTo(4000, 2000); g.lineTo(-2000, 2000); g.fill();
  for (let i = 0; i < 7; i++) { const x = -300 + i * 420; g.strokeStyle = "#16a34a"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(x, 905); g.quadraticCurveTo(x + 30 * Math.sin(t * 1.5 + i), 800, x + 10 * Math.sin(t + i), 700); g.stroke(); }
}
/** anzol com uma isca (cartão) pendurada; y = onde fica a isca */
function anzol(x, y, k, t, isca, y0) {
  if (k <= 0) return; const yy = lerp(y0 == null ? -200 : y0, y, EASE.mola ? EASE.mola(cl(k)) : eout(cl(k))), bal = Math.sin(t * 1.6 + x) * 6;
  g.save(); g.translate(x + bal, 0);
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -400); g.lineTo(0, yy - 80); g.stroke();
  g.strokeStyle = "#cbd5e1"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(0, yy - 80); g.lineTo(0, yy - 30); g.arc(-26, yy - 30, 26, 0, Math.PI * .9); g.stroke();
  g.translate(0, yy + 40); g.rotate(Math.sin(t * 1.3 + x) * .04); if (isca) isca(); g.restore();
}
function cartaoMsg(linhas, w, cor) { const h = 50 + linhas.length * 46; g.fillStyle = cor || "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-w / 2, -h / 2, w, h, 22); g.fill(); g.stroke(); linhas.forEach((s, i) => txt(s, 0, -h / 2 + 48 + i * 46, 32, 800, NAVY)); }
function peixe(x, y, s, dir, t) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = "#fb923c"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 70, 42, 0, 0, 7); g.fill(); g.stroke(); const r = Math.sin(t * 9) * 10; g.beginPath(); g.moveTo(-60, 0); g.lineTo(-110, -36 + r); g.lineTo(-110, 36 + r); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(36, -10, 12, 0, 7); g.fill(); g.fillStyle = NAVY; g.beginPath(); g.arc(40, -10, 6, 0, 7); g.fill(); g.restore(); }

/* ---------------- sala e celular ---------------- */
function sala(t, cam) {
  fundoCor("#fde68a", "#fef3c7");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#fcd34d"; g.fillRect(-1200, 0, 4400, 720);
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(160, 150, 300, 230, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(310, 150); g.lineTo(310, 380); g.moveTo(160, 265); g.lineTo(460, 265); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(260 + (t * 10) % 140, 210, 24, 0, 7); g.fill();
  g.fillStyle = "#c4b5fd"; rr(1560, 180, 240, 170, 12); g.fill(); g.stroke(); txt("📚", 1680, 265, 80, 400, NAVY);
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#b45309"; g.fillRect(-2000, 720, 6000, 1400); g.fillStyle = "#92400e"; g.fillRect(-2000, 716, 6000, 10);
}
/** celular grande (x, y = centro); dentro(w, h) desenha a tela; vib = tremor 0..1 */
function celular(x, y, s, k, t, dentro, vib) {
  if (k <= 0) return; const z = back(cl(k)) * s, tr = (vib || 0) * Math.sin(t * 70) * 8;
  g.save(); g.translate(x + tr, y); g.scale(z, z); g.rotate((vib || 0) * Math.sin(t * 55) * .02);
  g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(-200, -340, 400, 680, 50); g.fill(); g.stroke();
  g.fillStyle = "#f8fafc"; rr(-178, -300, 356, 600, 26); g.fill(); g.fillStyle = "#0f172a"; rr(-50, -326, 100, 14, 7); g.fill();
  g.save(); rr(-178, -300, 356, 600, 26); g.clip(); g.translate(0, 0); dentro(356, 600); g.restore();
  g.restore();
}
function telaMsg(k, kLink, luzLink, t) {
  g.fillStyle = "#16a34a"; g.fillRect(-178, -300, 356, 80); txt("💬 Mensagens", 0, -258, 28, 800, "#fff");
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(0, -60); g.scale(z, z);
  g.fillStyle = "#dcfce7"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-160, -120, 320, 260, 20); g.fill(); g.stroke();
  ["Você ganhou um", "celular! 🎉", "Pague só o", "frete hoje."].forEach((s, i) => txt(s, 0, -80 + i * 44, 30, 900, NAVY));
  g.restore();
  if (kLink > 0) { if (luzLink > 0) brilho(0, 160, 120, luzLink, t); g.fillStyle = "#2563eb"; rr(-140, 125, 280, 70, 35); g.fill(); txt("🔗 RECEBER", 0, 162, 30, 900, "#fff"); }
}

/* ---------------- medidor de perigo ---------------- */
const SINAIS = [["⏰", "PRESSA"], ["🎁", "PRÊMIO FÁCIL"], ["🔑", "SENHA OU CÓDIGO"], ["💸", "DINHEIRO"], ["✍️", "ERROS E ENDEREÇO"]];
function medidor(x, y, acesas, t, max) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-150, -330, 300, 660, 36); g.fill(); g.stroke();
  txt("PERIGO", 0, -290, 34, 900, "#fff");
  SINAIS.forEach(([e], i) => { const a = acesas[i] || 0, yy = 220 - i * 110, cor = ["#facc15", "#fb923c", "#f97316", "#ef4444", "#dc2626"][i];
    if (a > 0) brilho(0, yy, 90, a * (.7 + .3 * Math.sin(t * 8 + i)), t);
    g.fillStyle = a > .5 ? cor : "#334155"; g.strokeStyle = "#0f172a"; g.lineWidth = 4; rr(-110, yy - 42, 220, 84, 20); g.fill(); g.stroke(); emoji(e, 0, yy, 48); });
  if (max > 0) { const z = back(cl(max)); g.save(); g.translate(-300, -250); g.scale(z, z); g.rotate(-.08 + Math.sin(t * 20) * .05 * max); txt("NO MÁXIMO!", 0, 0, 44, 900, "#ef4444"); g.restore(); }
  g.restore();
}
/** a mensagem desmontada: 5 pedaços; luz[i] acende o pedaço i */
const PEDACOS = ["⏰ SÓ HOJE! Em 1 hora!", "🎁 Você ganhou um celular!", "🔑 Mande o código do SMS", "💸 Pague o frete: R$ 29,90", "✍️ Promossão · banc0-oficial.xyz"];
function msgDesmontada(x, y, t, k, luz, sep) {
  PEDACOS.forEach((s, i) => { const kk = seg(k, i * .1, .5 + i * .1); if (kk <= 0) return; const dx = (sep || 0) * (i % 2 ? 40 : -40), yy = y - 250 + i * 118 + (sep || 0) * (i - 2) * 14, L = luz[i] || 0;
    g.save(); g.translate(x + dx, yy); g.rotate((sep || 0) * (i % 2 ? .02 : -.02)); g.globalAlpha *= cl(kk * 2);
    if (L > 0) brilho(0, 0, 360, L, t);
    g.fillStyle = L > .5 ? "#fef9c3" : "#dcfce7"; g.strokeStyle = L > .5 ? VERM2 : NAVY; g.lineWidth = L > .5 ? 7 : 4; rr(-400, -46, 800, 92, 20); g.fill(); g.stroke();
    txt(s, 0, 2, 38, 900, NAVY); g.restore(); });
}

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.3, "desce"], [wt(0, "phishing") - .1, "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 540, 1.02], [FIMC[0], 960, 560, .95, "out"]]);
    fundoAgua(t, cam);
    anzol(1500, 560, seg(t, .1, 1.1), t, () => cartaoMsg(["VOCÊ GANHOU!", "🎁 clique aqui"], 320, "#fef9c3"));
    peixe(lerp(-200, 1200, eout(seg(t, .3, FIMC[0]))), 700, .9, 1, t);
    tela();
    letraJanela("GOLPES", 760, 300, 230, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#fb923c"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      c2.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < 12; i++) { c2.beginPath(); c2.arc((i * 97 + tt * 40) % w, h - ((i * 53 + tt * 90) % h), 8 + (i % 3) * 5, 0, 7); c2.fill(); } }, t);
    palavraMascara("E PHISHING", 760, 480, seg(t, wt(0, "phishing") - .15, wt(0, "phishing") + .6), 90);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(360, 600, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 760, 644, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A MENSAGEM DA DUDA ================= */
CENAS[1] = { chip: "A MENSAGEM",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "vibrou"), "bip"], [wt(1, "mensagem"), "pop"], [wt(1, "dedo"), "toque"], [wt(1, "mesmo") - .2, "misterio"]]; },
  draw(t) {
    const tV = wt(1, "vibrou"), tMs = wt(1, "mensagem"), tGa = wt(1, "ganhou"), tDe = wt(1, "dedo"), tLi = wt(1, "link"), tSe = wt(1, "Sera");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tMs - .2, 1080, 500, 1.06], [tSe - .3, 1180, 460, 1.18]]);
    sala(t, cam);
    duda(640, 720, .7, [[INI[1], "feliz"], [tV, "surpresa"], [tGa, "animada"], [tDe, "foco"], [tSe - .05, "pensando"]], t);
    celular(1260, 440, .78, seg(t, INI[1] + .1, INI[1] + .5), t, () => telaMsg(seg(t, tMs - .05, tMs + .4), seg(t, tGa + 1, tGa + 1.4), pisca(t, tLi, tSe + 2)), seg(t, tV - .05, tV + .1) * (1 - seg(t, tV + .7, tV + .9)));
    // o dedo indo para o link
    const kd = seg(t, tDe - .1, tLi + .3); if (kd > 0) { g.save(); g.translate(lerp(1000, 1255, eio(kd)), lerp(700, 600, eio(kd)) + Math.sin(t * 4) * 6); emoji("👉", 0, 0, 90); g.restore(); }
    tela();
    marca("?", 640, 220, seg(t, tSe - .1, tSe + .3), t);
  } };

/* ================= cena 2 — PAUSA! ================= */
CENAS[2] = { chip: "PAUSA!",
  sons() { return [[wt(2, "Pausa"), "sino"], [wt(2, "congelar"), "tique"], [wt(2, "perto"), "voa"]]; },
  draw(t) {
    const tP = wt(2, "Pausa"), tC = wt(2, "congelar"), tPe = wt(2, "perto"), tCl = wt(2, "clique");
    const tF = tP; // o tempo da cena anterior congela aqui
    const cam = camAt(t, [[INI[2], 1180, 460, 1.18], [tPe - .3, 1260, 440, 1.45]]);
    sala(tF, cam);
    duda(640, 720, .7, [[INI[2], "foco"]], tF);
    celular(1260, 440, .78, 1, tF, () => telaMsg(1, 1, 0, tF), 0);
    g.save(); g.translate(1150, 600); emoji("👉", 0, 0, 90); g.restore();
    // lupa passeando sobre a mensagem
    const kl = seg(t, tPe - .2, tPe + .3); if (kl > 0) { const a = t * 1.5; g.save(); g.translate(1260 + Math.cos(a) * 40, 380 + Math.sin(a) * 30); g.scale(back(kl), back(kl)); g.strokeStyle = NAVY; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 90, 0, 7); g.stroke(); g.fillStyle = "rgba(186,230,253,.25)"; g.fill(); g.lineWidth = 22; g.beginPath(); g.moveTo(64, 64); g.lineTo(140, 140); g.stroke(); g.restore(); }
    tela();
    const kz = seg(t, tP - .05, tP + .25); g.fillStyle = `rgba(56,189,248,${.28 * kz})`; g.fillRect(0, 0, W, H);
    palavra("⏸ PAUSA!", 520, 260, kz, 110);
    pilula("antes do clique!", 520, 420, seg(t, tCl - .05, tCl + .3), YEL, 40);
  } };

/* ================= cena 3 — PHISHING = PESCARIA ================= */
CENAS[3] = { chip: "PHISHING",
  sons() { return [[wt(3, "phishing"), "ding"], [wt(3, "fishing"), "pop"], [wt(3, "isca"), "desce"], [wt(3, "banco"), "pop"], [wt(3, "loja"), "pop"], [wt(3, "jogo"), "pop"], [wt(3, "escola"), "pop"], [wt(3, "morder"), "misterio"]]; },
  draw(t) {
    const tPh = wt(3, "phishing"), tFi = wt(3, "fishing"), tPe = wt(3, "pescaria"), tGo = wt(3, "golpista"), tIs = wt(3, "isca"), tB = wt(3, "banco"), tLo = wt(3, "loja"), tJo = wt(3, "jogo"), tEs = wt(3, "escola"), tMo = wt(3, "morder");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [tIs - .3, 1100, 520, 1.02], [tMo - .4, 1200, 560, 1.1]]);
    fundoAgua(t, cam);
    anzol(1300, 420, seg(t, tIs - .3, tIs + .5), t, () => { cartaoMsg(["mensagem ou", "site FALSO"], 330, "#fef9c3");
      [["🏦", tB, -230, -40], ["🛍️", tLo, 230, -40], ["🎮", tJo, -230, 110], ["🏫", tEs, 230, 110]].forEach(([e, q, dx, dy]) => { const k = seg(t, q - .1, q + .3); if (k > 0) { const z = back(k); g.save(); g.translate(dx, dy); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.fill(); g.stroke(); emoji(e, 0, 2, 58); g.restore(); } }); });
    const kp = seg(t, tMo - .4, FIMC[3]); peixe(lerp(500, 1000, eio(kp)), 720 - 180 * eio(kp), 1, 1, t);
    tela();
    const kc = seg(t, tPh - .1, tPh + .4) * (1 - seg(t, tIs - .3, tIs));
    cartaoBranco(700, 470, 900, 420, kc, -.02, () => {
      txt("PHISHING", 0, -110, 96, 900, "#1d4ed8"); txt("parece", 0, -20, 34, 800, "#475569");
      const kf = seg(t, tFi - .1, tFi + .3); g.save(); g.globalAlpha *= kf; txt("🎣 FISHING", 0, 60, 70, 900, NAVY); txt("= pescaria, em inglês", 0, 140, 38, 800, "#0369a1"); g.restore(); });
    duda(1780, 905, .42, [[INI[3], "curiosa"], [tFi - .05, "surpresa"], [tIs - .05, "explicando"], [tMo - .05, "preocupada"]], t);
    palavraMascara("ISCA", 620, 200, seg(t, tIs - .1, tIs + .5), 90, "o golpista joga uma isca");
    pilula("e espera alguém morder…", 620, 300, seg(t, tMo - .1, tMo + .3), "#fff", 34);
  } };

/* ================= cenas 4 e 5 — OS CINCO SINAIS ================= */
function cenaSinais(c, t, lista) {
  // lista: [[índice do sinal, palavra, n], …] desta cena; os anteriores já ficam acesos
  const tS = SINAIS.map(() => 1e9);
  const t4 = [wt(4, "pressa"), wt(4, "premio")], t5 = [wt(5, "senha"), wt(5, "dinheiro"), wt(5, "erros")];
  tS[0] = t4[0]; tS[1] = t4[1]; tS[2] = t5[0]; tS[3] = t5[1]; tS[4] = t5[2];
  const cam = camAt(t, [[INI[c], 960, 540, 1.03], [FIMC[c], 960, 540, 1]]);
  telaGrandeFundo(t, cam, "#e0f2fe");
  const kD = c === 4 ? seg(t, wt(4, "desmontar") - .1, wt(4, "desmontar") + 1) : 1;
  const atual = i => pisca(t, tS[i], i < 4 ? tS[i + 1] - .2 : FIMC[5]);
  msgDesmontada(680, 500, t, kD, SINAIS.map((_, i) => atual(i)), kD);
  medidor(1700, 500, SINAIS.map((_, i) => seg(t, tS[i] - .05, tS[i] + .2)), t, 0);
  duda(115, 905, .4, [[INI[c], c === 4 ? "curiosa" : "foco"], [tS[c === 4 ? 1 : 3] - .05, c === 4 ? "surpresa" : "preocupada"]], t);
  SINAIS.forEach(([e, nome], i) => pilula(`${i + 1} · ${nome}`, 1290, 500 - 250 + i * 118, seg(t, tS[i] - .1, tS[i] + .2), atual(i) > .5 ? YEL : "#fff", 30));
}
CENAS[4] = { chip: "OS SINAIS",
  sons() { return [[wt(4, "desmontar"), "rasga"], [wt(4, "pressa"), "ding"], [wt(4, "hoje"), "tique"], [wt(4, "hora"), "tique"], [wt(4, "premio"), "ding"]]; },
  draw(t) { cenaSinais(4, t); const tN = wt(4, "Ninguem"); pilula("ninguém dá coisa cara de graça", 680, 880, seg(t, tN - .05, tN + .3), "#fff", 30); } };
CENAS[5] = { chip: "OS SINAIS",
  sons() { return [[wt(5, "senha"), "ding"], [wt(5, "Nunca"), "alerta"], [wt(5, "dinheiro"), "ding"], [wt(5, "erros"), "ding"], [wt(5, "zero"), "pop"]]; },
  draw(t) { cenaSinais(5, t); const tN = wt(5, "Nunca"), tZ = wt(5, "zero");
    holofote(680, 500 - 250 + 2 * 118, 460, seg(t, tN - .1, tN + .2) * (1 - seg(t, tN + 1.2, tN + 1.5)) * .45);
    tela(); visto(1090, 500 - 250 + 2 * 118, 40, seg(t, tN - .05, tN + .25) * (1 - seg(t, tN + 1.2, tN + 1.5)), true);
    pilula("banc0 (zero no lugar do O) · promossão (o certo é promoção)", 700, 880, seg(t, tZ - .1, tZ + .3), VERM2, 28, "#fff"); } };

/* ================= cena 6 — MEDIDOR NO MÁXIMO: É GOLPE! ================= */
CENAS[6] = { chip: "É GOLPE!",
  sons() { return [[wt(6, "medidor"), "alerta"], [wt(6, "golpe") - .05, "glitch"], [wt(6, "golpe") + .25, "carimbo"], [wt(6, "Duda"), "whoosh"], [wt(6, "Apagou"), "sumiu"]]; },
  draw(t) {
    const tMe = wt(6, "medidor"), tGo = wt(6, "golpe"), tDu = wt(6, "Duda"), tAp = wt(6, "Apagou");
    const parteTela = () => {
      const cam = camAt(t, [[INI[6], 960, 540, 1], [tGo - .3, 1060, 520, 1.05]]);
      telaGrandeFundo(t, cam, "#e0f2fe");
      msgDesmontada(680, 500, t, 1, [1, 1, 1, 1, 1].map(() => .6 + .4 * Math.sin(t * 6)), 1);
      medidor(1700, 500, [1, 1, 1, 1, 1], t, seg(t, tMe, tMe + .4));
      holofote(1700, 500, 380, seg(t, tMe - .1, tMe + .3) * (1 - seg(t, tGo - .2, tGo)) * .5);
      const kg = seg(t, tGo - .05, tGo + .25); if (kg > 0) { tela(); g.save(); g.fillStyle = `rgba(10,18,40,${.5 * cl(kg * 2)})`; g.fillRect(0, 0, W, H); g.restore(); const z = lerp(2.4, 1.3, back(kg)); g.save(); g.translate(960, 480); g.rotate(-.08); g.scale(z, z); g.globalAlpha *= cl(kg * 2); g.fillStyle = "#fff"; rr(-330, -90, 660, 180, 26); g.fill(); g.strokeStyle = VERM2; g.lineWidth = 16; g.stroke(); txt("É GOLPE!", 0, 6, 124, 900, VERM2); g.restore(); }
      tela(); glitch(t, tGo - .05, .25);
    };
    if (t < tDu - .3) return parteTela();
    if (t < tDu + .3) { parteTela(); cortinaDiagonal(seg(t, tDu - .3, tDu + .3), () => parteSala()); return; }
    parteSala();
    function parteSala() {
    const cam = camAt(t, [[tDu - .3, 960, 540, 1.05], [FIMC[6], 960, 540, 1]]);
    sala(t, cam);
    duda(640, 720, .7, [[tDu - .3, "foco"], [tAp - .05, "orgulhosa"]], t);
    const ka = seg(t, tAp - .1, tAp + .7);
    celular(1260, 440, .78, 1, t, () => { telaMsg(1 - ka, 1 - ka, 0, t); if (ka > .9) txt("mensagem apagada ✓", 0, 0, 28, 800, "#16a34a"); }, 0);
    if (ka > 0 && ka < 1) { g.save(); g.translate(lerp(1260, 1560, eio(ka)), lerp(380, 640, eio(ka))); g.rotate(ka * 3); g.scale(1 - ka * .7, 1 - ka * .7); g.fillStyle = "#dcfce7"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-120, -90, 240, 180, 18); g.fill(); g.stroke(); g.restore(); }
    const kt = seg(t, tAp - .3, tAp); if (kt > 0) { g.save(); g.translate(1580, 660); g.scale(back(kt), back(kt)); emoji("🗑️", 0, 0, 120); g.restore(); }
    tela();
    pilula("A Duda não mordeu a isca! 🐟", 960, 200, seg(t, tDu - .05, tDu + .3), YEL, 40);
    }
  } };

/* ================= cena 7 — A ISCA MUDA DE FORMA ================= */
const ISCAS = [["parente", "👪 FALSO PARENTE", ["Oi, troquei de número.", "Me manda um Pix?"]], ["premio", "🎁 PRÊMIO FALSO", ["Você ganhou um celular!", "Pague só o frete."]], ["link", "🔗 LINK FALSO", ["Sua conta será bloqueada.", "Clique e digite a senha."]], ["moedas", "🎮 MOEDAS GRÁTIS", ["Moedas do jogo de graça:", "entre com a sua senha."]]];
CENAS[7] = { chip: "A ISCA MUDA",
  sons() { const s = [[wt(7, "forma"), "whoosh"], [wt(7, "golpista"), "misterio"], [wt(7, "perfil"), "pop"]]; ISCAS.forEach(([w]) => s.push([wt(7, w), "desce"])); return s; },
  draw(t) {
    const tFo = wt(7, "forma"), tGo = wt(7, "golpista"), tPf = wt(7, "perfil"), tQ = ISCAS.map(([w]) => wt(7, w));
    const cam = camAt(t, [[INI[7], 960, 520, 1], [tGo - .4, 960, 560, .92]]);
    fundoAgua(t, cam);
    ISCAS.forEach(([w, tit, ls], i) => anzol(270 + i * 460, 300 + (i % 2) * 120, seg(t, tQ[i] - .3, tQ[i] + .6), t, () => { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-210, -50, 420, 200, 20); g.fill(); g.stroke(); txt(tit, 0, -14, 30, 900, "#b91c1c"); ls.forEach((s, j) => txt(s, 0, 40 + j * 42, 26, 800, NAVY)); }, i === 3 ? 330 : null)); // a 4ª isca (embaixo do selo) desce só um pouquinho: não passa pelo selo
    // o golpista com a máscara (perfil falso)
    const kg = seg(t, tGo - .2, tGo + .4); if (kg > 0) { g.save(); g.translate(960, 800); g.scale(back(kg), back(kg)); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-260, -90, 520, 180, 40); g.fill(); g.stroke(); emoji("🕵️", -160, 0, 100); txt("GOLPISTA", 40, -26, 40, 900, "#fff"); const km = seg(t, tPf - .1, tPf + .3); g.save(); g.globalAlpha *= km; emoji("🎭", -160, -10, 80); txt("perfil falso", 40, 30, 34, 800, YEL); g.restore(); g.restore(); }
    tela();
    duda(115, 905, .42, [[INI[7], "explicando"], [tGo - .05, "preocupada"], [tPf - .05, "foco"]], t);
    palavraMascara("PERFIL FALSO", 960, 195, seg(t, tPf - .1, tPf + .5), 60, "conta que finge ser outra pessoa ou uma loja");
    palavra("A ISCA MUDA DE FORMA", 960, 195, seg(t, tFo - .1, tFo + .3) * (1 - seg(t, tQ[0] - .3, tQ[0])), 60);
  } };

/* ================= cena 8 — O CAIO CAIU ================= */
CENAS[8] = { chip: "E SE CAIR?",
  sons() { return [[wt(8, "Caio"), "whoosh"], [wt(8, "cai"), "glitch"], [wt(8, "Calma"), "sino"], [wt(8, "saida"), "ding"], [wt(8, "cinco"), "pop"]]; },
  draw(t) {
    const tCa = wt(8, "Caio"), tCi = wt(8, "cai"), tDg = wt(8, "Digitei"), tCm = wt(8, "Calma"), tBo = wt(8, "bobo"), tTr = wt(8, "treina"), tSa = wt(8, "saida"), tCc = wt(8, "cinco"), tOr = wt(8, "ordem");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [tCi - .35, 1100, 470, 1.15], [tCi + .05, 1180, 420, 1.8], [tDg + .4, 1180, 430, 1.7], [tCm - .2, 900, 520, 1.02]]);
    sala(t, cam);
    const xC = lerp(2100, 1180, eout(seg(t, tCa - .3, tCa + .5)));
    duda(560, 720, .7, [[INI[8], "feliz"], [tCa, "surpresa"], [tCm - .05, "explicando"], [tSa, "feliz"]], t);
    caio(xC, 720, .7, [[INI[8], "assustada"], [tCm + .4, "preocupada"], [tTr, "curiosa"], [tOr, "foco"]], t, t < tCa + .5 ? 1 : 0);
    celular(xC + 280, 420, .5, seg(t, tDg - .2, tDg + .2) * (1 - seg(t, tCm + 1, tCm + 1.4)), t, () => { g.fillStyle = "#7c3aed"; g.fillRect(-178, -300, 356, 600); txt("🎮 MOEDAS GRÁTIS", 0, -200, 32, 900, YEL); txt("senha:", -100, -60, 30, 800, "#fff"); g.fillStyle = "#fff"; rr(-150, -30, 300, 70, 14); g.fill(); txt("• • • • • •", 0, 6, 34, 900, NAVY); txt("ENTRAR", 0, 120, 34, 900, "#fff"); }, .3);
    balao("eu caí!", xC, 250, seg(t, tCi - .1, tCi + .2) * (1 - seg(t, tCm - .3, tCm)), -1);
    tela();
    glitch(t, tCi, .25);
    pilula("cair num golpe NÃO é ser bobo", 960, 160, seg(t, tBo - .1, tBo + .3), "#fff", 40);
    pilula("o golpista treina para enganar", 960, 250, seg(t, tTr - .05, tTr + .3), YEL, 34);
    // a placa dos 5 passos, vazia
    const kp = seg(t, tCc - .1, tCc + .4); if (kp > 0) { g.save(); g.translate(960, 860); g.scale(back(kp), back(kp)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-520, -54, 1040, 108, 26); g.fill(); g.stroke(); txt("5 PASSOS:", -390, 2, 36, 900, NAVY); for (let i = 0; i < 5; i++) { g.setLineDash([10, 8]); g.beginPath(); g.arc(-220 + i * 150, 0, 36, 0, 7); g.stroke(); g.setLineDash([]); txt(String(i + 1), -220 + i * 150, 2, 32, 900, "#94a3b8"); } g.restore(); }
  } };

/* ================= cenas 9 e 10 — OS CINCO PASSOS, NESTA ORDEM ================= */
const PASSOS = [["🛑📸", "PARE E TIRE PRINT", "o print é a prova"], ["🧑‍🏫", "CONTE PARA UM ADULTO", "ajuda e denuncia"], ["🔑", "TROQUE A SENHA", "senha nova"], ["📱", "DUAS ETAPAS", "senha + código"], ["📢", "AVISE OS CONTATOS", "para não caírem"]];
function tPassos() { return [wt(9, "Passo", 0), wt(9, "Passo", 1), wt(10, "Passo", 0), wt(10, "Passo", 1), wt(10, "Passo", 2)]; }
function cenaPassos(c, t) {
  const tp = tPassos();
  const cam = camAt(t, [[INI[c], 960, 545, 1], [FIMC[c], 960, 535, 1]]);
  telaGrandeFundo(t, cam, "#ecfdf5");
  txtC("CAIU NUM GOLPE? NESTA ORDEM:", 960, 180, 50, YEL);
  PASSOS.forEach(([e, tit, sub], i) => { const q = tp[i], k = seg(t, q - .15, q + .35); const nx = i < 4 ? tp[i + 1] : FIMC[10], luz = pisca(t, q, nx - .2), x = 240 + i * 360;
    if (k <= 0) { g.save(); g.strokeStyle = "#94a3b8"; g.lineWidth = 5; g.setLineDash([14, 10]); rr(x - 160, 260, 320, 500, 30); g.stroke(); g.setLineDash([]); txt(String(i + 1), x, 510, 80, 900, "#cbd5e1"); g.restore(); return; }
    if (luz > 0) brilho(x, 510, 260, luz, t);
    cartaoBranco(x, 510, 320, 500, k, i % 2 ? .015 : -.015, () => {
      g.fillStyle = "#16a34a"; g.beginPath(); g.arc(0, -190, 46, 0, 7); g.fill(); txt(String(i + 1), 0, -186, 54, 900, "#fff");
      emoji(e, 0, -50, 100); txt(tit.split(" ").slice(0, 2).join(" "), 0, 70, 30, 900, NAVY); txt(tit.split(" ").slice(2).join(" "), 0, 110, 30, 900, NAVY); txt(sub, 0, 175, 26, 800, "#475569"); }, luz > .5 ? "#fef9c3" : "#fff");
    if (i < 4) { const ka = seg(t, tp[i + 1] - .3, tp[i + 1]); if (ka > 0) { g.save(); g.globalAlpha *= ka; txt("➜", x + 180, 510, 40, 900, "#16a34a"); g.restore(); } } });
}
CENAS[9] = { chip: "OS 5 PASSOS",
  sons() { return [[wt(9, "Passo", 0), "pop"], [wt(9, "print"), "foto"], [wt(9, "prova"), "carimbo"], [wt(9, "Passo", 1), "pop"], [wt(9, "adulto"), "sino"]]; },
  draw(t) { cenaPassos(9, t); const tPr = wt(9, "print"), tPv = wt(9, "prova");
    // o print: foto da tela com carimbo PROVA
    const kf = seg(t, tPr - .1, tPr + .3) * (1 - seg(t, wt(9, "Passo", 1) - .3, wt(9, "Passo", 1))); if (kf > 0) { g.save(); g.fillStyle = `rgba(255,255,255,${.7 * seg(t, tPr, tPr + .1) * (1 - seg(t, tPr + .1, tPr + .4))})`; g.fillRect(0, 0, W, H); g.restore();
      g.save(); g.translate(960, 520); g.scale(back(kf), back(kf)); g.rotate(-.03); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-260, -200, 520, 400, 20); g.fill(); g.stroke(); g.fillStyle = "#dcfce7"; rr(-220, -160, 440, 120, 14); g.fill(); txt("🎮 moedas grátis: senha?", 0, -100, 28, 800, NAVY); g.fillStyle = "#e0f2fe"; rr(-220, -20, 440, 90, 14); g.fill(); txt("📸 print da conversa", 0, 26, 28, 800, NAVY);
        const ks = seg(t, tPv - .05, tPv + .2); if (ks > 0) { g.save(); g.translate(60, 130); g.rotate(-.15); g.scale(lerp(2, 1, back(ks)), lerp(2, 1, back(ks))); g.strokeStyle = VERM2; g.lineWidth = 8; rr(-130, -44, 260, 88, 14); g.stroke(); txt("PROVA", 0, 4, 56, 900, VERM2); g.restore(); } g.restore(); }
    pilula("ele ajuda a resolver e a denunciar", 960, 860, seg(t, wt(9, "denunciar") - .2, wt(9, "denunciar") + .2), YEL, 32); } };
CENAS[10] = { chip: "OS 5 PASSOS",
  sons() { return [[wt(10, "Passo", 0), "pop"], [wt(10, "Passo", 1), "pop"], [wt(10, "codigo"), "bip"], [wt(10, "Passo", 2), "pop"], [wt(10, "amigos"), "ding"]]; },
  draw(t) { cenaPassos(10, t); const tCo = wt(10, "codigo"), tAm = wt(10, "amigos");
    const kc = seg(t, tCo - .1, tCo + .3) * (1 - seg(t, wt(10, "Passo", 2) - .3, wt(10, "Passo", 2))); if (kc > 0) { g.save(); g.translate(1335, 860); g.scale(back(kc), back(kc)); g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-300, -56, 600, 112, 24); g.fill(); g.stroke(); txt("📱 código: 482 913", 0, -16, 32, 900, "#4ade80"); txt("🔒 só você digita: nunca mande para ninguém", 0, 26, 22, 800, "#fff"); g.restore(); }
    pilula("o golpista pode usar a sua conta", 960, 860, seg(t, tAm - 1.2, tAm - .8), "#fecaca", 32); } };

/* ================= cena 11 — UFA! ================= */
CENAS[11] = { chip: "UFA!",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "segura"), "carimbo"], [wt(11, "Ufa"), "festa"]]; },
  draw(t) {
    const tSe = wt(11, "segura"), tU = wt(11, "Ufa");
    const cam = camAt(t, [[INI[11], 960, 540, 1.06], [FIMC[11], 960, 540, 1]]);
    sala(t, cam);
    duda(560, 720, .7, [[INI[11], "feliz"]], t);
    caio(1180, 720, .7, [[INI[11], "foco"], [tSe - .05, "feliz"], [tU - .05, "orgulhosa"]], t);
    celular(1460, 420, .5, 1, t, () => { g.fillStyle = "#ecfdf5"; g.fillRect(-178, -300, 356, 600); const kl = seg(t, tSe - .2, tSe + .3); emoji(kl > .5 ? "🔒" : "🔓", 0, -40, 160); txt(kl > .5 ? "conta segura" : "…", 0, 120, 34, 900, "#16a34a"); }, 0);
    visto(1460, 640, 50, seg(t, tSe, tSe + .3));
    tela(); palavra("UFA!", 960, 220, seg(t, tU - .05, tU + .3), 120); confete(t, tU, 1180, 300);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "mensagens"), "pop"], [wt(12, "jogos"), "pop"], [wt(12, "redes"), "pop"]]; },
  draw(t) {
    const tM = wt(12, "mensagens"), tJ = wt(12, "jogos"), tR = wt(12, "redes");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tM - .3, 480, 520, 1.12], [tJ - .3, 960, 520, 1.1], [tR - .3, 1440, 520, 1.12], [FIMC[12] - 1, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 500, 440, 520, seg(t, tM - .1, tM + .4), -.02, () => { txt("💬 mensagens e e-mail", 0, -210, 30, 900, NAVY); emoji("📱", -90, -40, 110); emoji("📧", 100, -40, 100); txt("“Sua conta será", 0, 110, 28, 800, "#b91c1c"); txt("bloqueada!”", 0, 150, 28, 800, "#b91c1c"); });
    cartaoBranco(960, 500, 440, 520, seg(t, tJ - .1, tJ + .4), .02, () => { txt("🎮 jogos on-line", 0, -210, 30, 900, NAVY); emoji("🪙", -60, -40, 100); emoji("🪙", 60, -60, 80); txt("“Moedas grátis!", 0, 110, 28, 800, "#b91c1c"); txt("Digite a senha.”", 0, 150, 28, 800, "#b91c1c"); });
    cartaoBranco(1440, 500, 440, 520, seg(t, tR - .1, tR + .4), -.02, () => { txt("📲 redes sociais", 0, -210, 30, 900, NAVY); emoji("🛍️", 0, -50, 110); emoji("🎭", 90, -110, 60); txt("perfil falso", 0, 110, 30, 800, "#b91c1c"); txt("de loja", 0, 150, 30, 800, "#b91c1c"); });
    virado(1835, () => duda(1835, 905, .42, [[INI[12], "explicando"], [tR - .05, "feliz"]], t));
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tM - .4, tM)), 76);
  } };

/* ================= cena 13 — MISSÃO CUMPRIDA: não morda a isca ================= */
CENAS[13] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[wt(13, "cumprida"), "festa"], [wt(13, "pressa"), "pop"], [wt(13, "premio"), "pop"], [wt(13, "senha"), "pop"], [wt(13, "erros"), "pop"], [wt(13, "morda"), "whoosh"]]; },
  draw(t) {
    const tC = wt(13, "cumprida"), tq = [wt(13, "pressa"), wt(13, "premio"), wt(13, "senha"), wt(13, "codigo"), wt(13, "dinheiro"), wt(13, "erros"), wt(13, "endereco")], tDu = wt(13, "duvida"), tMo = wt(13, "morda");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [FIMC[13], 960, 560, 1]]);
    fundoAgua(t, cam);
    anzol(1620, 560, 1, t, () => cartaoMsg(["VOCÊ GANHOU!", "🎁 clique aqui"], 300, "#fef9c3"));
    // o peixe chega perto e desvia
    const kp = seg(t, tDu - .5, FIMC[13]), px = lerp(400, 1150, eio(seg(kp, 0, .5))), py = 620 + 200 * eio(seg(kp, .5, 1)), dir = kp > .55 ? -1 : 1;
    const posP = tt => { const k2 = seg(tt, tDu - .5, FIMC[13]); return [lerp(400, 1150, eio(seg(k2, 0, .5))) - 400 * eio(seg(k2, .5, 1)), 620 + 200 * eio(seg(k2, .5, 1))]; };
    comRastro(t, posP, (x, y) => peixe(x, y, 1, dir, t));
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 185, seg(t, tC, tC + .4), 62); confete(t, tC, 960, 200);
    textoNaFala(t, [["pressa", tq[0]], ["·", tq[0]], ["prêmio fácil", tq[1]], ["·", tq[1]], ["senha", tq[2]], ["·", tq[3]], ["código", tq[3]]], 860, 300, 54);
    textoNaFala(t, [["dinheiro", tq[4]], ["·", tq[4]], ["erros", tq[5]], ["·", tq[6]], ["endereço estranho", tq[6]]], 860, 390, 54);
  } };

/* ================= cena 14 — CARTÃO FINAL ================= */
CENAS[14] = { chip: "",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[14], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    sala(t, cam);
    caio(600, 720, .7, [[INI[14], "feliz"]], t); duda(1350, 720, .7, [[INI[14], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[14] + .1, INI[14] + .5), 76);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "iris", 3: "cortina", 4: "wipe", 7: "iris", 8: "cortina", 9: "wipe", 11: "iris", 12: "cortina", 13: "wipe", 14: "iris" });
iniciarVideo(CENAS);
