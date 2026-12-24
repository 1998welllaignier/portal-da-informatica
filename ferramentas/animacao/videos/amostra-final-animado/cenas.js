/* ============================================================================
   6º ano · Missão 5 · TIPOS DE DADOS: A CONTA QUE NÃO FAZIA SENTIDO! — animação em código (23/12/2026)
   MUNDO DO VÍDEO: o Aeroporto dos Dados. Cada dado é um passageiro com cartão de embarque que mostra o seu
   tipo; cada tipo embarca num portão (Texto, Número, Data, Lógico, Imagem, Som, Vídeo); a fila de embarque é
   a lista e o mapa dos assentos do avião é a tabela. A Lara soma "tudo o que é número" e aparece a soma dos
   telefones; no fim descobre que telefone é texto.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
/* Lara e Cauã: os personagens fixos do 6º, definidos na biblioteca (mundo-tv.js) */
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const caua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
/** texto do mundo que some sozinho quando a câmera o leva para baixo do selo, da etapa ou da legenda */
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
/** texto que encolhe para caber na largura máxima */
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }

/* ---------------- os tipos (cores fixas no vídeo inteiro) ---------------- */
const TIPO = {
  texto: { nome: "TEXTO", cor: "#3b82f6" }, numero: { nome: "NÚMERO", cor: "#f97316" }, data: { nome: "DATA", cor: "#16a34a" },
  logico: { nome: "LÓGICO", cor: "#a855f7" }, imagem: { nome: "IMAGEM", cor: "#ec4899" }, som: { nome: "SOM", cor: "#0d9488" }, video: { nome: "VÍDEO", cor: "#e11d48" } };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(",");
const ORDEM = ["texto", "numero", "data", "logico", "imagem", "som", "video"];
const GX = i => 380 + i * 470;               /* x do portão i no mundo do aeroporto */
const GY = 620;                               /* chão dos portões */
let PLACA = 1;                                /* as cenas apagam as placas dos portões quando um título grande está no alto */

/* ---------------- o aeroporto ---------------- */
function nuvem(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "rgba(255,255,255,.92)"; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.arc(55, -20, 60, 0, 7); g.arc(115, 0, 48, 0, 7); g.arc(55, 18, 50, 0, 7); g.fill(); g.restore(); }
function aviao(x, y, s, rot, cor) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.fillStyle = cor || "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6;
  g.beginPath(); g.moveTo(-170, 0); g.quadraticCurveTo(-170, -34, -110, -34); g.lineTo(150, -30); g.quadraticCurveTo(200, -20, 200, 0); g.quadraticCurveTo(200, 20, 150, 26); g.lineTo(-110, 30); g.quadraticCurveTo(-170, 30, -170, 0); g.fill(); g.stroke();
  g.fillStyle = "#38bdf8"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(-80 + i * 32, -6, 8, 0, 7); g.fill(); }
  g.fillStyle = cor || "#fff"; g.beginPath(); g.moveTo(-10, 10); g.lineTo(60, 10); g.lineTo(-40, 110); g.lineTo(-80, 110); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-130, -26); g.lineTo(-160, -100); g.lineTo(-120, -100); g.lineTo(-90, -28); g.fill(); g.stroke(); g.restore(); }
function torre(x, y) { g.fillStyle = "#cbd5e1"; g.strokeStyle = NAVY; g.lineWidth = 6; g.fillRect(x - 30, y - 300, 60, 300); g.strokeRect(x - 30, y - 300, 60, 300); g.fillStyle = "#38bdf8"; rr(x - 80, y - 380, 160, 90, 20); g.fill(); g.stroke(); g.fillStyle = "#e2e8f0"; rr(x - 90, y - 400, 180, 26, 10); g.fill(); g.stroke(); }
/** fundo do aeroporto com 3 camadas (parallax); cam = [x, y, zoom] */
function aeroporto(t, cam) {
  fundoCor("#7dd3fc", "#e0f2fe");
  camCamada(cam[0], cam[1], cam[2], t, .3);
  for (let i = 0; i < 6; i++) nuvem(((i * 640 + t * 18) % 3600) - 600, 110 + (i % 3) * 60, .8 + (i % 2) * .3);
  aviao(((t * 120) % 4200) - 900, 230 - ((t * 120) % 4200) * .03, .45, -.06);
  camCamada(cam[0], cam[1], cam[2], t, .65);
  g.fillStyle = "#64748b"; g.fillRect(-2400, 470, 7600, 70); g.fillStyle = "#fff"; for (let x = -2400; x < 5200; x += 160) g.fillRect(x, 500, 80, 10);
  torre(3400, 470); torre(-500, 470);
  camCamada(cam[0], cam[1], cam[2], t, 1);
  /* o terminal: parede de vidro, piso e a linha guia dos passageiros */
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(-1600, 250, 6600, 290); g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 6; for (let x = -1600; x < 5000; x += 220) { g.beginPath(); g.moveTo(x, 250); g.lineTo(x, 540); g.stroke(); }
  g.fillStyle = "#e2e8f0"; g.fillRect(-2000, 540, 7600, 1500); g.fillStyle = "#cbd5e1"; g.fillRect(-2000, 536, 7600, 12);
  g.strokeStyle = "rgba(30,42,74,.10)"; g.lineWidth = 3; for (let x = -1800; x < 5600; x += 180) { g.beginPath(); g.moveTo(x, 548); g.lineTo(x - 160, 1100); g.stroke(); }
  g.fillStyle = YEL; g.fillRect(-2000, 820, 7600, 10);
}
/** um portão de embarque: placa com número e tipo, moldura da porta e luz quando ativo */
function portao(i, t, on) {
  const tp = TIPO[ORDEM[i]], x = GX(i), y = GY;
  if (on > 0) brilho(x, y - 250, 230, on, t, rgb(tp.cor));
  g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 130, y - 330, 260, 330, 16); g.fill(); g.stroke();
  g.fillStyle = on > .5 ? "#fef9c3" : "#94a3b8"; rr(x - 104, y - 300, 208, 300, 10); g.fill();
  /* a placa some quando passa por baixo do selo, da etapa ou da legenda (câmera passeando) */
  const m = g.getTransform(), fz = zonaLivre(m.a * x + m.c * (y - 385) + m.e, m.b * x + m.d * (y - 385) + m.f, 150 * m.a, 50 * m.d);
  g.save(); g.globalAlpha *= fz * PLACA; g.fillStyle = tp.cor; rr(x - 150, y - 430, 300, 92, 20); g.fill(); g.stroke();
  txt("PORTÃO " + (i + 1), x, y - 404, 26, 900, "#fff"); txtFit(tp.nome, x, y - 366, 260, 40, 900, "#fff"); g.restore();
  if (on > 0) { g.save(); g.globalAlpha = on; for (let k = 0; k < 3; k++) { g.fillStyle = Math.floor(t * 4 + k) % 3 === 0 ? YEL : "#fff"; g.beginPath(); g.arc(x - 60 + k * 60, y - 440, 9, 0, 7); g.fill(); } g.restore(); }
}
/** passageiro-dado: uma mala com olhos, pernas e o cartão de embarque com o valor */
function passageiro(x, y, s, cor, rotulo, t, anda, ph) {
  ph = ph || 0; const b = anda ? Math.abs(Math.sin(t * 8 + ph)) * 10 : Math.sin(t * 2 + ph) * 3, p = anda ? Math.sin(t * 8 + ph) * 14 : 0;
  g.save(); g.translate(x, y - b); g.scale(s, s);
  g.strokeStyle = NAVY; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.moveTo(-24, 60); g.lineTo(-24 + p, 100); g.moveTo(24, 60); g.lineTo(24 - p, 100); g.stroke();
  g.fillStyle = cor; g.lineWidth = 6; rr(-62, -72, 124, 136, 22); g.fill(); g.stroke();
  g.lineWidth = 7; rr(-22, -98, 44, 30, 10); g.stroke();
  const pis = (t + ph) % 3.2 < .12 ? .15 : 1; g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-22, -36, 14, 14 * pis, 0, 0, 7); g.ellipse(22, -36, 14, 14 * pis, 0, 0, 7); g.fill();
  g.fillStyle = NAVY; g.beginPath(); g.arc(-19, -34, 6 * pis, 0, 7); g.arc(25, -34, 6 * pis, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.lineWidth = 3; rr(-56, -2, 112, 52, 8); g.fill(); g.stroke(); txtFit(rotulo, 0, 24, 98, 26, 900, NAVY);
  g.restore();
}
/** cartão de embarque grande (para o close): valor e tipo */
function cartaoEmbarque(x, y, s, valor, tipo, k, rot) {
  if (k <= 0) return; const tp = TIPO[tipo]; adesivo(fora => { rr(-260, -130, 520, 260, 26); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
    g.fillStyle = tp.cor; rr(-260, -130, 520, 70, [26, 26, 0, 0]); g.fillRect(-260, -100, 520, 40); g.strokeRect(-260, -130, 520, 70);
    txt("✈ CARTÃO DE EMBARQUE", 0, -95, 28, 900, "#fff"); txt("valor", -220, -26, 24, 800, "#64748b", "left"); txtFit(valor, -220, 20, 300, 48, 900, NAVY, "left");
    txt("tipo", 140, -26, 24, 800, "#64748b"); g.fillStyle = tp.cor; rr(40, 0, 200, 60, 30); g.fill(); txtFit(tp.nome, 140, 30, 180, 32, 900, "#fff");
    g.setLineDash([10, 10]); g.beginPath(); g.moveTo(20, -50); g.lineTo(20, 120); g.stroke(); g.setLineDash([]); }, x, y, s, rot || 0, k); }

/* ---------------- a tabela do campeonato ---------------- */
const COLS = [["nome", 210], ["idade", 150], ["pontos", 170], ["telefone", 300]];
const JOG = [["Bia", "11", "8", "987654321"], ["Téo", "12", "5", "912345678"], ["Nina", "11", "7", "998877665"]];
const TEL = ["98765-4321", "91234-5678", "99887-7665"];
/** o: { soma: 0..1 (a linha da soma errada), estica: 0..1, tipos: 0..1, total: 0..1, luzCol: índice da coluna acesa } */
function tabelaCamp(x, y, s, t, o) {
  o = o || {}; const W0 = COLS.reduce((a, c) => a + c[1], 0), RH = 70; g.save(); g.translate(x, y); g.scale(s, s); g.translate(-W0 / 2, 0);
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-10, -10, W0 + 20, RH * 5 + 20, 14); g.fill(); g.stroke();
  let cx = 0; COLS.forEach(([nome, w], c) => {
    if (o.luzCol === c && o.luz > 0) { g.fillStyle = `rgba(253,224,71,${.55 * o.luz})`; g.fillRect(cx, 0, w, RH * 4); }
    g.fillStyle = "#1e3a8a"; g.fillRect(cx, 0, w, RH); tz(nome, cx + w / 2, RH / 2, 30, 900, "#fff");
    JOG.forEach((r, i) => { g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.strokeRect(cx, RH * (i + 1), w, RH); if (c === 3) { if (o.telTexto) txtFit(TEL[i], cx + 16, RH * (i + 1.5), w - 30, 30, 800, NAVY, "left"); else txtFit(r[c], cx + w - 16, RH * (i + 1.5), w - 30, 30, 800, NAVY, "right"); } else txtFit(r[c], cx + w / 2, RH * (i + 1.5), w - 16, 30, 800, NAVY); });
    if (o.tipos > 0) { const tp = TIPO[c === 0 || c === 3 ? "texto" : "numero"], k = seg(o.tipos, c * .2, c * .2 + .4); if (k > 0) { g.save(); g.translate(cx + w / 2, -38); g.scale(back(k), back(k)); g.fillStyle = tp.cor; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-w / 2 + 8, -24, w - 16, 48, 24); g.fill(); g.stroke(); txtFit(tp.nome, 0, 1, w - 30, 26, 900, "#fff"); g.restore(); } }
    cx += w; });
  /* a linha da soma */
  const ys = RH * 4; g.fillStyle = "#f1f5f9"; g.fillRect(0, ys, W0, RH); g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(0, ys); g.lineTo(W0, ys); g.stroke();
  tz(o.total > 0 ? "TOTAL" : "SOMA", COLS[0][1] / 2, ys + RH / 2, 28, 900, NAVY);
  if (o.soma > 0) { g.save(); g.globalAlpha *= o.soma; tz("34", COLS[0][1] + COLS[1][1] / 2, ys + RH / 2, 30, 900, NAVY); tz("20", COLS[0][1] + COLS[1][1] + COLS[2][1] / 2, ys + RH / 2, 30, 900, NAVY);
    const e = o.estica || 0, x3 = COLS[0][1] + COLS[1][1] + COLS[2][1], tam = 30 + 26 * e; g.fillStyle = `rgba(254,202,202,${.4 + .6 * e})`; rr(x3 - 10 * e, ys + 4 - 10 * e, COLS[3][1] + 220 * e, RH - 8 + 20 * e, 12); g.fill();
    tz("2.898.877.664", x3 + 14, ys + RH / 2, tam, 900, "#b91c1c", "left"); g.restore(); }
  if (o.total > 0) { const k = back(cl(o.total)); g.save(); g.translate(COLS[0][1] + COLS[1][1] + COLS[2][1] / 2, ys + RH / 2); g.scale(k, k); g.fillStyle = "#bbf7d0"; rr(-70, -28, 140, 56, 14); g.fill(); tz("20", 0, 2, 36, 900, "#14532d"); g.restore(); }
  g.restore();
}
function monitorGrande(x, y, w, h, dentro) { g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 26); g.fill(); g.stroke(); g.fillStyle = "#f8fafc"; g.fillRect(x - w / 2, y - h / 2, w, h); g.fillStyle = "#334155"; g.fillRect(x - 40, y + h / 2 + 24, 80, 70); rr(x - 160, y + h / 2 + 90, 320, 28, 14); g.fill();
  g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); dentro(); g.restore(); }
function sala(t, cam) {
  fundoCor("#c7d2fe", "#e0e7ff");
  camCamada(cam[0], cam[1], cam[2], t, .5); g.fillStyle = "#ede9fe"; g.fillRect(-1200, 0, 4400, 800);
  g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-200, 120, 280, 200, 12); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(-60, 220, 60, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-120, 220); g.quadraticCurveTo(-60, 180, 0, 220); g.moveTo(-60, 160); g.quadraticCurveTo(-30, 220, -60, 280); g.stroke();
  camCamada(cam[0], cam[1], cam[2], t, 1); g.fillStyle = "#a16207"; g.fillRect(-2000, 800, 6000, 1400); g.fillStyle = "#854d0e"; g.fillRect(-2000, 796, 6000, 10);
}
/** placa de regra / definição em cartão branco no topo */
function placa(s, x, y, k, cor, tam, corT) { pilula(s, x, y, k, cor || "#fff", tam || 40, corT || NAVY); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.35, "voa"], [wt(0, "dados") - .1, "ding"], [wt(0, "conta") - .1, "pop"], [wt(0, "sentido"), "misterio"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 600, .82], [FIMC[0], 980, 560, .9, "out"]]);
    PLACA = .2; aeroporto(t, cam);
    ORDEM.forEach((_, i) => portao(i, t, i < 4 ? .6 : 0));
    ORDEM.forEach((tp, i) => passageiro(((t * 260 + i * 330) % 3400) - 300, 760, .55, TIPO[tp].cor, TIPO[tp].nome.toLowerCase(), t, true, i));
    tela();
    palavra("TIPOS DE", 960, 150, seg(t, .1, .5), 64);
    letraJanela("DADOS", 960, 350, 230, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7dd3fc"); gr.addColorStop(1, "#e0f2fe"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      const cs = ["#3b82f6", "#f97316", "#16a34a", "#a855f7", "#ec4899"]; for (let i = 0; i < 9; i++) { c2.fillStyle = cs[i % 5]; const px = ((i * .13 + tt * .12) % 1.2 - .1) * w; c2.fillRect(px, h * .55, h * .18, h * .26); c2.fillStyle = "#1e2a4a"; c2.fillRect(px + h * .03, h * .8, h * .04, h * .08); c2.fillRect(px + h * .11, h * .8, h * .04, h * .08); }
      c2.fillStyle = "#fff"; c2.beginPath(); c2.ellipse(((tt * .2) % 1.3) * w - w * .1, h * .3, h * .2, h * .06, 0, 0, 7); c2.fill(); }, t);
    palavraMascara("A CONTA QUE NÃO FAZIA SENTIDO!", 960, 560, seg(t, wt(0, "conta") - .3, wt(0, "conta") + .4), 58);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 790, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 834, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A SOMA DOS TELEFONES ================= */
CENAS[1] = { chip: "A CONTA ESTRANHA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "tabela"), "tec"], [wt(1, "nome"), "tec"], [wt(1, "idade"), "tec"], [wt(1, "pontos"), "tec"], [wt(1, "telefone"), "tec"], [wt(1, "somar"), "tique"], [wt(1, "apareceu"), "pop"], [wt(1, "gigante"), "alerta"]]; },
  draw(t) {
    const tTa = wt(1, "tabela"), tNo = wt(1, "nome"), tId = wt(1, "idade"), tPo = wt(1, "pontos"), tTe = wt(1, "telefone"), tSo = wt(1, "somar"), tAp = wt(1, "apareceu"), tGi = wt(1, "gigante"), tSe = wt(1, "serve");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tAp - .4, 1320, 560, 1.3], [tGi - .3, 1320, 560, 1.3], [tGi + .25, 470, 680, 2.4], [FIMC[1], 470, 680, 2.45]]);
    sala(t, cam);
    monitorGrande(1180, 430, 960, 540, () => {
      g.fillStyle = "#e2e8f0"; g.fillRect(700, 160, 960, 50); tz("campeonato de queimada", 1180, 186, 28, 900, NAVY);
      const kT = seg(t, tTa - .2, tTa + .4); if (kT <= 0) return; g.save(); g.globalAlpha *= kT;
      tabelaCamp(1180, 260, .9, t, { soma: seg(t, tAp - .1, tAp + .3), estica: seg(t, tGi - .2, tGi + .4), luzCol: [0, 1, 2, 3][t < tId ? 0 : t < tPo ? 1 : t < tTe ? 2 : 3], luz: t > tNo - .1 && t < tSo ? 1 : 0 });
      g.restore();
      const kb = pisca(t, tSo, tAp); if (kb > 0) { g.save(); g.globalAlpha *= kb; g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(1440, 640, 190, 50, 25); g.fill(); g.stroke(); txt("Σ somar", 1535, 666, 26, 900, "#fff"); g.restore(); }
    });
    if (t > tGi - .1 && t < tSe) holofote(1500, 640, 240, seg(t, tGi - .1, tGi + .3) * .5);
    lara(470, 880, .62, [[INI[1], "animada"], [tSo - .05, "foco"], [tGi - .05, "surpresa"], [tSe - .05, "confusa"]], t);
    tela();
    balao("para que serve isso?", 1150, 300, seg(t, tSe - .1, tSe + .2), -1);
  } };

/* ================= cena 2 — O CAUÃ DESCONFIA DO TIPO ================= */
CENAS[2] = { chip: "O TIPO DO DADO",
  sons() { return [[wt(2, "cocou"), "pop"], [wt(2, "tipo"), "ding"], [wt(2, "Vamos"), "whoosh"], [wt(2, "dentro") - .2, "voa"]]; },
  draw(t) {
    const tCo = wt(2, "cocou"), tPr = wt(2, "problema"), tTi = wt(2, "tipo"), tVa = wt(2, "Vamos"), tDe = wt(2, "dentro");
    const mergulho = seg(t, tVa, FIMC[2]);
    const cam = camAt(t, [[INI[2], 470, 680, 2.45], [tCo + .2, 470, 680, 2.2], [tPr - .3, 960, 540, 1], [tVa - .1, 1540, 560, 1.4], [FIMC[2] - .05, 1540, 560, 5]]);
    sala(t, cam);
    monitorGrande(1180, 430, 960, 540, () => { g.fillStyle = "#e2e8f0"; g.fillRect(700, 160, 960, 50); tz("campeonato de queimada", 1180, 186, 28, 900, NAVY); tabelaCamp(1180, 260, .9, t, { soma: 1, estica: 1, luzCol: 3, luz: seg(t, tTi - .2, tTi + .3) }); });
    lara(330, 880, .62, [[INI[2], "confusa"], [tTi, "curiosa"]], t);
    const kc = seg(t, INI[2], INI[2] + .6); caua(lerp(-120, 640, eout(kc)), 880, .62, [[INI[2], "pensando"], [tPr - .05, "explicando"], [tVa - .05, "animada"]], t, kc < 1 ? 1 : 0);
    tela();
    balao("hmm…", 640, 300, seg(t, tCo - .1, tCo + .2) * (1 - seg(t, tPr - .3, tPr - .1)), 1);
    placa("o problema não é a conta: é o TIPO do dado", 960, 220, seg(t, tTi - .1, tTi + .3) * (1 - seg(t, tVa - .3, tVa)), YEL, 42);
    riscosVelocidade(960, 540, Math.PI / 2, mergulho * (1 - seg(t, FIMC[2] - .1, FIMC[2])), t, "rgba(255,255,255,.9)");
    if (mergulho > 0) { g.save(); g.globalAlpha = seg(t, FIMC[2] - .5, FIMC[2]); g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, W, H); g.restore(); }
  } };

/* ================= cena 3 — O AEROPORTO DOS DADOS ================= */
CENAS[3] = { chip: "O AEROPORTO",
  sons() { return [[INI[3] + .05, "voa"], [wt(3, "aeroporto"), "sino"], [wt(3, "dado"), "ding"], [wt(3, "nome"), "pop"], [wt(3, "numero"), "pop"], [wt(3, "foto"), "pop"], [wt(3, "iguais"), "tique"], [wt(3, "cartao"), "carimbo"], [wt(3, "tipo"), "ding"]]; },
  draw(t) {
    const tAe = wt(3, "aeroporto"), tDa = wt(3, "dado"), tIn = wt(3, "informacao"), tNo = wt(3, "nome"), tNu = wt(3, "numero"), tFo = wt(3, "foto"), tIg = wt(3, "iguais"), tPa = wt(3, "passageiro"), tCa = wt(3, "cartao"), tTi = wt(3, "tipo"), tPo = wt(3, "pode");
    const cam = camAt(t, pullback(INI[3] + .2, 2, [1500, 640, 1.6], [1500, 430, .8], INI[3]).concat([[tPa - .4, 1500, 430, .8], [tPa + .1, 1100, 600, 1.05], [FIMC[3], 1150, 600, 1.08]]));
    PLACA = 1 - seg(t, tDa - .4, tDa); aeroporto(t, cam);
    ORDEM.forEach((_, i) => portao(i, t, seg(t, tAe - .3 + i * .12, tAe + i * .12)));
    const pas = [["Ana", "texto"], ["12", "numero"], ["📷", "imagem"], ["22/06", "data"], ["sim", "logico"]];
    pas.forEach(([v, tp], i) => { const k = seg(t, [tNo, tNu, tFo, tIg, tIg + .3][i] - .3, [tNo, tNu, tFo, tIg, tIg + .3][i] + .5); if (k <= 0) return; passageiro(lerp(500, 1000 + i * 190, eout(k)), 760, 1, TIPO[tp].cor, v, t, k < 1, i); });
    tela();
    palavraMascara("DADO", 960, 170, seg(t, tDa - .1, tDa + .5) * (1 - seg(t, tPa - .4, tPa - .1)), 100, "uma informação: nome, número, foto…");
    cartaoEmbarque(960, 420, .9, "Ana", "texto", seg(t, tCa - .2, tCa + .3) * (1 - seg(t, FIMC[3] - .5, FIMC[3] - .2)), -.03);
    palavraMascara("TIPO DE DADO", 960, 120 + 0, seg(t, tTi - .1, tTi + .5) * (1 - seg(t, FIMC[3] - .5, FIMC[3] - .2)), 70, "diz o que o computador pode fazer");
    virado(1790, () => caua(1780, 900, .4, [[INI[3], "maravilhada"], [tCa - .05, "explicando"]], t));
    lara(140, 900, .4, [[INI[3], "maravilhada"], [tIg - .05, "curiosa"]], t);
  } };

/** passageiros que chegam e embarcam no portão idx: cada um anda até a porta e entra (some com um bip) */
function embarque(t, idx, lista, cor) { lista.forEach(([v, q], i) => { const k = seg(t, q - .4, q + .6), e = seg(t, q + .7 + i * .15, q + 1.2 + i * .15); if (k <= 0 || e >= 1) return;
  const x = lerp(lerp(GX(idx) + 1300, GX(idx) + 90 + i * 130, eout(k)), GX(idx), eio(e)); g.save(); g.globalAlpha *= 1 - e; passageiro(x, 690, .7 * (1 - .3 * e), cor, v, t, k < 1 || (e > 0), i); g.restore(); if (e > 0) brilho(GX(idx), 500, 150, Math.sin(Math.PI * e), t, rgb(cor)); }); }
/* --------- as cenas dos portões: câmera desliza de portão em portão --------- */
function cenaPortao(t, k, idx, extras) {
  const tPo = wt(k, "Portao"), xg = GX(idx);
  const camAnt = idx > 0 ? GX(idx - 1) : GX(0) - 300;
  const cam = camAt(t, [[INI[k], camAnt + 660, 380, .95], [tPo + .1, xg + 660, 380, .95], [FIMC[k], xg + 680, 380, .96]]);
  PLACA = 1; aeroporto(t, cam);
  ORDEM.forEach((_, i) => portao(i, t, i === idx ? seg(t, tPo - .2, tPo + .3) : 0));
  extras && extras.mundo && extras.mundo(t);
  tela();
}

/* ================= cena 4 — PORTÃO 1: TEXTO ================= */
CENAS[4] = { chip: "TEXTO",
  sons() { return [[wt(4, "Portao"), "sino"], [wt(4, "texto"), "ding"], [wt(4, "Rua"), "pop"], [wt(4, "junta"), "pop"], [wt(4, "procura"), "zum"], [wt(4, "ordem"), "tique"]]; },
  draw(t) {
    const tTx = wt(4, "texto"), tLe = wt(4, "letras"), tNa = wt(4, "conta"), tNo = wt(4, "nome"), tRu = wt(4, "Rua"), tJu = wt(4, "junta"), tPr = wt(4, "procura"), tOr = wt(4, "ordem");
    cenaPortao(t, 4, 0, { mundo(t) {
      embarque(t, 0, [["Ana", tNo], ["Rua das Flores", tRu], ["A7#", tLe]], TIPO.texto.cor);
    } });
    palavraMascara("TEXTO", 960, 160, seg(t, tTx - .1, tTx + .5), 96, "letras, números e símbolos que não vão para a conta");
    const kA = surge(t, tJu); cartaoBranco(840, 690, 420, 300, kA, -.02, () => { txt("junta", 0, -110, 34, 900, TIPO.texto.cor); const u = seg(t, tJu, tJu + .8); pilula("bom", lerp(-110, -60, u), -10, 1, "#dbeafe", 34, NAVY); pilula("dia", lerp(110, 60, u), -10, 1, "#dbeafe", 34, NAVY); if (u >= 1) txt("“bom dia”", 0, 80, 34, 900, NAVY); });
    const kB = surge(t, tPr); cartaoBranco(1270, 690, 420, 300, kB, .02, () => { txt("procura letras", 0, -110, 34, 900, TIPO.texto.cor); txt("Rua das Flores", 0, -10, 36, 800, NAVY); const u = seg(t, tPr, tPr + .9); g.save(); g.translate(lerp(-130, 42, eio(u)), -10); g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(24, 24); g.lineTo(52, 52); g.stroke(); g.restore(); if (u >= 1) txt("achou o F!", 0, 80, 30, 900, VERDE); });
    const kC = surge(t, tOr); cartaoBranco(1700, 690, 420, 300, kC, -.02, () => { txt("ordem alfabética", 0, -110, 34, 900, TIPO.texto.cor); const u = eio(seg(t, tOr + .2, tOr + 1)); const nomes = ["Téo", "Bia", "Nina"], fim = [2, 0, 1]; nomes.forEach((n, i) => pilula(n, 0, lerp(-30 + i * 60, -30 + fim[i] * 60, u) , 1, "#dbeafe", 30, NAVY)); });
    lara(140, 900, .42, [[INI[4], "curiosa"], [tJu - .05, "animada"]], t);
  } };

/* ================= cena 5 — PORTÃO 2: NÚMERO ================= */
CENAS[5] = { chip: "NÚMERO",
  sons() { return [[wt(5, "Portao"), "sino"], [wt(5, "numero"), "ding"], [wt(5, "Doze"), "pop"], [wt(5, "tres"), "pop"], [wt(5, "cento"), "pop"], [wt(5, "contar"), "tique"], [wt(5, "medir"), "tique"], [wt(5, "somar"), "tique"], [wt(5, "media"), "ding"]]; },
  draw(t) {
    const tNu = wt(5, "numero"), tDo = wt(5, "Doze"), tTr = wt(5, "tres"), tCe = wt(5, "cento"), tCo = wt(5, "contar"), tMe = wt(5, "medir"), tFa = wt(5, "contas"), tSo = wt(5, "somar"), tMd = wt(5, "media");
    cenaPortao(t, 5, 1, { mundo(t) {
      embarque(t, 1, [["12", tDo], ["3,5", tTr], ["150", tCe]], TIPO.numero.cor);
    } });
    palavraMascara("NÚMERO", 960, 160, seg(t, tNu - .1, tNu + .5), 96, "serve para contar, medir e fazer contas");
    const cards = [["contar", "1, 2, 3…", tCo], ["medir", "📏 3,5 cm", tMe], ["somar", "12 + 150 = 162", tSo], ["média", "(8 + 6) ÷ 2 = 7", tMd]];
    cards.forEach(([a, b, q], i) => { const k = surge(t, q); const on = pisca(t, q, (cards[i + 1] || [0, 0, FIMC[5]])[2]); cartaoBranco(790 + i * 330, 690, 380, 240, k, i % 2 ? .02 : -.02, () => { if (on > 0) brilho(0, 0, 160, on, t, rgb(TIPO.numero.cor)); txt(a, 0, -60, 38, 900, TIPO.numero.cor); txtFit(b, 0, 30, 330, 36, 900, NAVY); }, null, .82); });
    virado(1790, () => caua(1790, 900, .42, [[INI[5], "explicando"], [tSo - .05, "animada"]], t));
  } };

/* ================= cena 6 — PORTÃO 3: DATA ================= */
CENAS[6] = { chip: "DATA",
  sons() { return [[wt(6, "Portao"), "sino"], [wt(6, "data"), "ding"], [wt(6, "dias"), "tique"], [wt(6, "completa"), "pop"], [wt(6, "prova"), "pop"], [wt(6, "maio"), "pop"], [wt(6, "data", 2), "carimbo"]]; },
  draw(t) {
    const tDa = wt(6, "data"), tDi = wt(6, "dias"), tAn = wt(6, "antes"), tJe = wt(6, "jeitos"), tCp = wt(6, "completa"), tPv = wt(6, "prova"), tMa = wt(6, "maio"), tTe = wt(6, "Tem"), tFi = wt(6, "data", 2);
    cenaPortao(t, 6, 2);
    palavraMascara("DATA", 960, 160, seg(t, tDa - .1, tDa + .5) * (1 - seg(t, tTe - .4, tTe - .1)), 96, "dia e mês (e às vezes o ano)");
    /* o calendário que conta os dias que faltam */
    const kc = surge(t, tDi, tJe); cartaoBranco(980, 680, 520, 380, kc, -.02, () => { g.fillStyle = TIPO.data.cor; rr(-260, -190, 520, 80, [30, 30, 0, 0]); g.fill(); txt("📅 faltam…", 0, -150, 36, 900, "#fff"); const n = Math.max(1, 5 - Math.floor(seg(t, tDi, tDi + 1.6) * 5)); txt(String(n), 0, 10, 130, 900, NAVY); txt("dias para a prova", 0, 120, 32, 800, "#475569"); });
    const ko = surge(t, tAn, tJe); cartaoBranco(1560, 680, 460, 300, ko, .02, () => { txt("o que vem antes?", 0, -90, 34, 900, TIPO.data.cor); pilula("22/06", -100, 20, 1, "#dcfce7", 34, NAVY); txt("➜", 0, 20, 40, 900, NAVY); pilula("23/06", 100, 20, 1, "#dcfce7", 34, NAVY); });
    /* três jeitos de escrever */
    const jeitos = [["dia/mês/ano", "completa", tCp], ["22/06", "sem o ano", tPv], ["3 de maio", "mês por extenso", tMa]];
    jeitos.forEach(([a, b, q], i) => { const k = surge(t, q); cartaoBranco(840 + i * 430, 690, 480, 280, k, i % 2 ? .02 : -.02, () => { txt(b, 0, -80, 30, 800, "#475569"); txtFit(a, 0, 10, 420, 60, 900, NAVY); const kd = seg(t, tFi - .1, tFi + .3); if (kd > 0) { g.save(); g.translate(130, 90); g.rotate(-.15); g.scale(back(kd), back(kd)); g.fillStyle = TIPO.data.cor; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-80, -26, 160, 52, 12); g.fill(); g.stroke(); txt("DATA ✓", 0, 2, 28, 900, "#fff"); g.restore(); } }, null, .85); });
    placa("tem dia e mês? é data!", 960, 160, seg(t, tTe - .1, tTe + .3), YEL, 40);
    lara(140, 900, .42, [[INI[6], "explicando"], [tTe - .05, "feliz"]], t);
  } };

/* ================= cena 7 — PORTÃO 4: LÓGICO ================= */
CENAS[7] = { chip: "LÓGICO",
  sons() { return [[wt(7, "Portao"), "sino"], [wt(7, "logico"), "ding"], [wt(7, "verdadeiro"), "pop"], [wt(7, "falso"), "sumiu"], [wt(7, "booleano"), "ding"], [wt(7, "George"), "pop"], [wt(7, "aula"), "tique"], [wt(7, "presenca"), "carimbo"]]; },
  draw(t) {
    const tLo = wt(7, "logico"), tVe = wt(7, "verdadeiro"), tFa = wt(7, "falso"), tSi = wt(7, "sim"), tBo = wt(7, "booleano"), tGe = wt(7, "George"), tDe = wt(7, "decide"), tAu = wt(7, "aula"), tPr = wt(7, "presenca");
    cenaPortao(t, 7, 3);
    palavraMascara("LÓGICO", 960, 160, seg(t, tLo - .1, tLo + .5) * (1 - seg(t, tBo - .4, tBo - .1)), 96, "só pode ser verdadeiro ou falso");
    /* a cancela: abre no verdadeiro, fecha no falso */
    const kc = surge(t, tVe, tBo); cartaoBranco(1250, 690, 760, 360, kc, -.01, () => { const abre = t < tFa ? seg(t, tVe, tVe + .4) : 1 - seg(t, tFa, tFa + .4), ab2 = t > tSi ? (Math.sin(t * 3) > 0 ? 1 : 0) : abre;
      g.fillStyle = "#334155"; g.fillRect(-300, -20, 40, 160); g.save(); g.translate(-280, 0); g.rotate(-ab2 * 1.2); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(0, -16, 520, 32, 16); g.fill(); g.stroke(); for (let i = 0; i < 5; i++) { g.fillStyle = VERM; g.fillRect(30 + i * 100, -14, 50, 28); } g.restore();
      visto(220, -100, 50, ab2, false); visto(220, -100, 50, 1 - ab2, true); txt(ab2 > .5 ? "verdadeiro · sim" : "falso · não", 140, 110, 40, 900, ab2 > .5 ? VERDE : VERM); }, null, .85);
    /* booleano, George Boole */
    const kb = surge(t, tBo, tDe); cartaoBranco(1250, 690, 820, 360, kb, .01, () => { txt("também se chama", 0, -130, 30, 800, "#475569"); txt("BOOLEANO", 0, -60, 80, 900, TIPO.logico.cor);
      g.save(); g.translate(-250, 80); g.fillStyle = "#e0ac7e"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e5e7eb"; g.beginPath(); g.arc(-40, -10, 22, 0, 7); g.arc(40, -10, 22, 0, 7); g.fill(); g.fillStyle = NAVY; g.beginPath(); g.arc(-16, -4, 5, 0, 7); g.arc(16, -4, 5, 0, 7); g.fill(); g.restore();
      txt("George Boole", 60, 70, 40, 900, NAVY); txt("matemático inglês", 60, 120, 30, 800, "#475569"); }, null, .85);
    /* veio à aula? */
    const kd = surge(t, tDe); cartaoBranco(1250, 690, 820, 300, kd, -.01, () => { txt("o computador decide:", 0, -100, 32, 800, "#475569"); txt("veio à aula?", -170, 0, 50, 900, NAVY); visto(80, 0, 44, seg(t, tAu, tAu + .3)); txt("➜", 170, 0, 50, 900, NAVY); const kp = seg(t, tPr - .1, tPr + .3); if (kp > 0) pilula("presença", 300, 0, kp, "#bbf7d0", 36, "#14532d"); }, null, .85);
    virado(1790, () => caua(1790, 900, .42, [[INI[7], "curiosa"], [tBo - .05, "explicando"], [tPr - .05, "feliz"]], t));
  } };

/* ================= cena 8 — PORTÕES 5, 6 E 7: IMAGEM, SOM E VÍDEO ================= */
CENAS[8] = { chip: "IMAGEM · SOM · VÍDEO",
  sons() { return [[wt(8, "Imagem"), "foto"], [wt(8, "recortar"), "rasga"], [wt(8, "Som"), "som"], [wt(8, "volume"), "zum"], [wt(8, "video"), "pop"], [wt(8, "pausar"), "tique"], [wt(8, "avancar"), "whoosh"]]; },
  draw(t) {
    const tIm = wt(8, "Imagem"), tRe = wt(8, "recortar"), tTa = wt(8, "tamanho"), tSo = wt(8, "Som"), tTo = wt(8, "tocar"), tVo = wt(8, "volume"), tVi = wt(8, "video"), tTo2 = wt(8, "tocar", 1), tPa = wt(8, "pausar"), tAv = wt(8, "avancar");
    const foco = t < tSo - .2 ? 4 : t < tVi - .2 ? 5 : 6;
    const cam = camAt(t, [[INI[8], GX(3) + 660, 380, .95], [tIm - .1, GX(4) + 660, 380, .95], [tSo - .2, GX(4) + 900, 380, .95], [tVi - .2, GX(5) + 900, 380, .95], [FIMC[8], GX(5) + 920, 380, .96]]);
    PLACA = 1; aeroporto(t, cam);
    ORDEM.forEach((_, i) => portao(i, t, i === foco ? 1 : i > 3 && ((i === 4 && t > tIm) || (i === 5 && t > tSo) || (i === 6 && t > tVi)) ? .35 : 0));
    tela();
    textoNaFala(t, [["IMAGEM", tIm], ["·", tSo - .1], ["SOM", tSo], ["·", tVi - .1], ["VÍDEO", tVi]], 960, 210, 76);
    /* imagem: recortar e mudar o tamanho */
    const kI = surge(t, tIm + .2); cartaoBranco(830, 700, 480, 400, kI, -.02, () => { txt("🖼️ imagem", 0, -160, 34, 900, TIPO.imagem.cor); const z = 1 - .35 * seg(t, tTa, tTa + .5), r = seg(t, tRe, tRe + .5); g.save(); g.scale(z, z); g.fillStyle = "#bae6fd"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -100, 300, 200, 12); g.fill(); g.stroke(); g.fillStyle = "#facc15"; g.beginPath(); g.arc(80, -50, 30, 0, 7); g.fill(); g.fillStyle = "#16a34a"; g.beginPath(); g.moveTo(-150, 100); g.lineTo(-40, -20); g.lineTo(60, 100); g.fill(); if (r > 0) { g.setLineDash([12, 8]); g.strokeStyle = VERM; g.lineWidth = 5; g.strokeRect(-150 + 40 * r, -100 + 30 * r, 300 - 80 * r, 200 - 60 * r); g.setLineDash([]); } g.restore(); txt(t > tTa ? "mudar o tamanho" : t > tRe ? "recortar" : "mostrar", 0, 165, 30, 800, NAVY); }, null, .7);
    /* som: tocar e mudar o volume */
    const kS = surge(t, tSo + .2); cartaoBranco(1250, 700, 480, 400, kS, .02, () => { txt("🔊 som", 0, -160, 34, 900, TIPO.som.cor); emoji("🎵", -120, -20, 90); const v = .3 + .7 * seg(t, tVo - .2, tVo + .8); for (let i = 0; i < 6; i++) { const on = i / 6 < v; g.fillStyle = on ? TIPO.som.cor : "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(10 + i * 30, 40 - i * 18, 22, 20 + i * 18, 4); g.fill(); g.stroke(); } txt(t > tVo ? "mudar o volume" : "tocar", 0, 165, 30, 800, NAVY); }, null, .7);
    /* vídeo: tocar, pausar e avançar */
    const kV = surge(t, tVi + .2); cartaoBranco(1670, 700, 480, 400, kV, -.02, () => { txt("🎬 vídeo", 0, -160, 34, 900, TIPO.video.cor); g.fillStyle = "#0f172a"; rr(-170, -110, 340, 200, 14); g.fill(); const prog = seg(t, tTo2, FIMC[8]) * (t > tPa && t < tAv ? .4 : 1) + (t > tAv ? .3 : 0); g.fillStyle = "#334155"; g.fillRect(-150, 60, 300, 10); g.fillStyle = TIPO.video.cor; g.fillRect(-150, 60, 300 * Math.min(1, prog), 10);
      const ic = t > tAv ? "⏩" : t > tPa ? "⏸" : "▶"; txt(ic, 0, -20, 80, 900, "#fff"); txt(t > tAv ? "avançar" : t > tPa ? "pausar" : "tocar", 0, 165, 30, 800, NAVY); }, null, .7);
    lara(140, 900, .4, [[INI[8], "animada"], [tVi - .05, "feliz"]], t);
  } };

/* ================= cena 9 — A LARA ENTENDEU O ERRO ================= */
CENAS[9] = { chip: "TELEFONE É TEXTO!",
  sons() { return [[wt(9, "erro"), "ding"], [wt(9, "telefone"), "pop"], [wt(9, "CEP"), "pop"], [wt(9, "parecem"), "alerta"], [wt(9, "texto"), "carimbo"], [wt(9, "Ninguem"), "sumiu"], [wt(9, "usado"), "tique"], [wt(9, "algarismos"), "tique"]]; },
  draw(t) {
    const tEr = wt(9, "erro"), tTe = wt(9, "telefone"), tCe = wt(9, "CEP"), tCo = wt(9, "Codigo"), tPa = wt(9, "parecem"), tTx = wt(9, "texto"), tNi = wt(9, "Ninguem"), tUs = wt(9, "usado"), tAl = wt(9, "algarismos");
    const cam = camAt(t, [[INI[9], GX(1) + 230, 400, .9], [tTx - .4, GX(0) + 300, 400, .9], [FIMC[9], GX(0) + 300, 410, .92]]);
    PLACA = 1; aeroporto(t, cam);
    ORDEM.forEach((_, i) => portao(i, t, i === 1 ? seg(t, tTe - .2, tTe + .2) * (1 - seg(t, tPa, tPa + .3)) : i === 0 ? seg(t, tTx - .2, tTx + .2) : 0));
    /* telefone e CEP tentam o portão NÚMERO e são mandados ao portão TEXTO */
    const ida = eio(seg(t, tPa + .1, tTx + .2));
    [["98765-4321", tTe], ["29190-000", tCe]].forEach(([v, q], i) => { const k = seg(t, q - .4, q + .4); if (k <= 0) return; const x = lerp(lerp(GX(1) + 500, GX(1) - 60 + i * 140, eout(k)), GX(0) - 60 + i * 140, ida); passageiro(x, 700, .72, t > tTx - .1 ? TIPO.texto.cor : "#94a3b8", v, t, (k < 1) || (ida > 0 && ida < 1), i); });
    if (t > tPa && t < tTx) { const kx = seg(t, tPa, tPa + .2); visto(GX(1), 360, 60 * kx, 1, true); }
    holofote(GX(1) - 60, 650, 170, seg(t, tTe - .1, tTe + .3) * (1 - seg(t, tCe - .2, tCe)) * .5);
    tela();
    lara(140, 900, .44, [[INI[9], "surpresa"], [tEr + .05, "animada"], [tNi - .05, "explicando"]], t);
    const kl = seg(t, tEr - .1, tEr + .3) * (1 - seg(t, tTe, tTe + .3)); if (kl > 0) { g.save(); g.translate(150, 520 - 20 * Math.sin(t * 4)); g.scale(back(kl), back(kl)); emoji("💡", 0, 0, 90); g.restore(); }
    placa("CEP = Código de Endereçamento Postal", 960, 150, seg(t, tCo - .1, tCo + .3) * (1 - seg(t, tPa - .3, tPa)), "#fff", 42);
    placa("parecem números… mas são TEXTO!", 960, 150, seg(t, tPa - .1, tPa + .3) * (1 - seg(t, tNi - .3, tNi)), YEL, 46);
    placa("ninguém soma dois telefones!", 960, 150, seg(t, tNi - .1, tNi + .3) * (1 - seg(t, tUs - .3, tUs)), YEL, 46);
    const kr = seg(t, tUs - .2, tUs + .3); cartaoBranco(1080, 220, 1180, 230, kr, -.01, () => { txt("vai para a conta?  ➜  NÚMERO", 0, -45, 40, 900, TIPO.numero.cor); const k2 = seg(t, tAl - .3, tAl + .1); g.save(); g.globalAlpha *= .25 + .75 * k2; txt("só um nome feito de algarismos?  ➜  TEXTO", 0, 45, 40, 900, TIPO.texto.cor); g.restore(); });
  } };

/* ================= cena 10 — COLEÇÕES: A LISTA ================= */
CENAS[10] = { chip: "LISTA",
  sons() { return [[wt(10, "muitos"), "pop"], [wt(10, "colecoes"), "ding"], [wt(10, "lista"), "ding"], [wt(10, "fila"), "tique"], [wt(10, "chamada"), "pop"], [wt(10, "compras"), "pop"]]; },
  draw(t) {
    const tMu = wt(10, "muitos"), tCo = wt(10, "colecoes"), tLi = wt(10, "lista"), tMe = wt(10, "mesmo"), tOr = wt(10, "ordem"), tFi = wt(10, "fila"), tCh = wt(10, "chamada"), tCp = wt(10, "compras");
    const cam = camAt(t, [[INI[10], 1000, 470, .85], [tLi - .2, 1000, 470, .9], [FIMC[10], 1040, 470, .92]]);
    PLACA = 1; aeroporto(t, cam);
    portao(0, t, .8);
    /* a fila de embarque: dados do mesmo tipo, um depois do outro, numerados */
    const fila = ["Bia", "Téo", "Nina", "Rafa", "Lia"];
    fila.forEach((v, i) => { const k = seg(t, tMu - .3 + i * .15, tMu + .5 + i * .15), x = lerp(2400, 700 + i * 170, eout(k)); passageiro(x, 760, .64, TIPO.texto.cor, v, t, k < 1, i); const kn = seg(t, tOr - .1 + i * .12, tOr + .2 + i * .12); if (kn > 0) { g.save(); g.translate(x, 640); g.scale(back(kn), back(kn)); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), 0, 2, 30, 900, NAVY); g.restore(); } });
    tela();
    placa("muitos dados juntos: COLEÇÕES", 960, 150, seg(t, tCo - .1, tCo + .3) * (1 - seg(t, tLi - .3, tLi)), "#fff", 44);
    palavraMascara("LISTA", 960, 130, seg(t, tLi - .1, tLi + .5) * (1 - seg(t, tFi - .4, tFi - .1)), 100, "mesmo tipo, um depois do outro, em ordem");
    pilula("fila de embarque", 960, 160, seg(t, tFi - .1, tFi + .3) * (1 - seg(t, tCh - .3, tCh)), YEL, 44);
    const kc = surge(t, tCh); cartaoBranco(620, 330, 420, 300, kc, -.03, () => { txt("📋 lista de chamada", 0, -110, 30, 900, NAVY); ["1. Ana", "2. Bia", "3. Caio"].forEach((s, i) => txt(s, -120, -40 + i * 50, 30, 800, NAVY, "left")); });
    const kp = surge(t, tCp); cartaoBranco(1300, 330, 420, 300, kp, .03, () => { txt("🛒 lista de compras", 0, -110, 30, 900, NAVY); ["1. arroz", "2. feijão", "3. leite"].forEach((s, i) => txt(s, -120, -40 + i * 50, 30, 800, NAVY, "left")); });
    virado(1790, () => caua(1790, 900, .42, [[INI[10], "explicando"], [tFi - .05, "animada"]], t));
  } };

/* ================= cena 11 — A TABELA: O MAPA DOS ASSENTOS ================= */
CENAS[11] = { chip: "TABELA",
  sons() { return [[wt(11, "tabela"), "ding"], [wt(11, "mapa"), "whoosh"], [wt(11, "linhas"), "zum"], [wt(11, "colunas"), "zum"], [wt(11, "boletim"), "pop"], [wt(11, "aluno"), "tique"], [wt(11, "nota"), "tique"], [wt(11, "faltas"), "tique"]]; },
  draw(t) {
    const tTa = wt(11, "tabela"), tMa = wt(11, "mapa"), tLi = wt(11, "linhas"), tCo = wt(11, "colunas"), tCa = wt(11, "linha"), tCs = wt(11, "coisa"), tCl = wt(11, "coluna", 1), tBo = wt(11, "boletim"), tAl = wt(11, "aluno"), tNo = wt(11, "nota"), tFa = wt(11, "faltas");
    const cam = camAt(t, pullback(tMa - .2, 1.6, [960, 560, 1.5], [960, 540, 1], INI[11]));
    telaGrandeFundo(t, cam, "#e0f2fe");
    /* o avião visto de cima, com os assentos */
    const vira = seg(t, tBo - .3, tBo + .4);
    if (vira < 1) { g.save(); g.globalAlpha *= 1 - vira; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.moveTo(200, 540); g.quadraticCurveTo(260, 330, 520, 320); g.lineTo(1560, 320); g.quadraticCurveTo(1760, 330, 1760, 540); g.quadraticCurveTo(1760, 750, 1560, 760); g.lineTo(520, 760); g.quadraticCurveTo(260, 750, 200, 540); g.fill(); g.stroke();
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const x = 600 + c * 150, y = 380 + r * 95, linha = r === 1 && t > tLi - .1 && t < tCo, coluna = c === 2 && t > tCo - .1 && t < tBo; const luz = (r === 1 && pisca(t, tCa, tCs + .4)) || (c === 2 && pisca(t, tCl, tBo)); g.fillStyle = linha || luz && r === 1 ? YEL : coluna || luz && c === 2 ? "#86efac" : "#93c5fd"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 52, y - 36, 104, 72, 14); g.fill(); g.stroke(); }
      g.restore();
      const kl = seg(t, tLi - .1, tLi + .3); if (kl > 0 && t < tBo) etiqueta("LINHA (deitada)", 1600, 475, 1460, 475, kl);
      const kc = seg(t, tCo - .1, tCo + .3); if (kc > 0 && t < tBo) etiqueta("COLUNA (em pé)", 900, 860, 900, 760, kc); }
    /* o boletim */
    if (vira > 0) { g.save(); g.globalAlpha *= vira; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(460, 330, 1000, 420, 20); g.fill(); g.stroke(); const hd = [["aluno", tAl], ["nota", tNo], ["faltas", tFa]], dd = [["Ana", "8", "1"], ["Bia", "9", "0"], ["Caio", "7", "2"]];
      hd.forEach(([h, q], c) => { const on = pisca(t, q, (hd[c + 1] || [0, FIMC[11]])[1]); g.fillStyle = on > .5 ? YEL : "#1e3a8a"; g.fillRect(480 + c * 320, 350, 320, 80); txt(h, 640 + c * 320, 390, 38, 900, on > .5 ? NAVY : "#fff"); dd.forEach((r, i) => { g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.strokeRect(480 + c * 320, 430 + i * 100, 320, 100); txt(r[c], 640 + c * 320, 480 + i * 100, 40, 800, NAVY); }); });
      g.restore(); }
    tela();
    palavraMascara("TABELA", 960, 160, seg(t, tTa - .1, tTa + .5) * (1 - seg(t, tCa - .4, tCa - .1)), 100, "linhas e colunas");
    placa("cada LINHA é uma coisa · cada COLUNA é uma informação", 960, 160, seg(t, tCa - .1, tCa + .3) * (1 - seg(t, tBo - .3, tBo)), YEL, 38);
    pilula("📄 boletim", 960, 160, seg(t, tBo - .1, tBo + .3), YEL, 44);
    lara(140, 900, .42, [[INI[11], "maravilhada"], [tCa - .05, "explicando"]], t);
  } };

/* ================= cena 12 — VITÓRIA: A TABELA CERTA ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .05, "whoosh"], [wt(12, "texto"), "carimbo"], [wt(12, "numeros"), "carimbo"], [wt(12, "virou"), "carimbo"], [wt(12, "sumiu"), "sumiu"], [wt(12, "total"), "ding"], [wt(12, "cumprida"), "festa"]]; },
  draw(t) {
    const tVo = wt(12, "voltou"), tLi = wt(12, "linha"), tCo = wt(12, "coluna"), tTx = wt(12, "texto"), tNu = wt(12, "numeros"), tVi = wt(12, "virou"), tSo = wt(12, "soma"), tSu = wt(12, "sumiu"), tTo = wt(12, "total"), tCe = wt(12, "certinho"), tCu = wt(12, "cumprida");
    const cam = camAt(t, [[INI[12], 1000, 500, 1], [tSu - .4, 1040, 500, 1.04], [tCu - .4, 960, 520, .98]]);
    sala(t, cam);
    const tiposK = t < tTx ? 0 : t < tNu ? .35 : t < tVi ? .65 : 1;
    monitorGrande(1180, 430, 960, 540, () => { g.fillStyle = "#e2e8f0"; g.fillRect(700, 160, 960, 50); tz("campeonato de queimada", 1180, 186, 28, 900, NAVY);
      tabelaCamp(1180, 290, .86, t, { soma: 1 - seg(t, tSu - .1, tSu + .4), estica: 1 - seg(t, tSu - .1, tSu + .4), tipos: Math.min(tiposK, seg(t, tTx - .2, tVi + .6)), total: seg(t, tTo - .1, tTo + .3), luzCol: t < tCo ? -1 : 3, luz: pisca(t, tVi, tSo), telTexto: t > tVi });
      if (t > tLi - .1 && t < tTx) { g.save(); g.globalAlpha = .5 * pisca(t, tLi, tTx - .2); g.fillStyle = YEL; g.fillRect(803, 290 + 60, 754, 60); g.restore(); } });
    if (t > tTo) visto(1500, 690, 40, seg(t, tCe - .1, tCe + .2));
    lara(300, 880, .62, [[INI[12], "foco"], [tTx - .05, "explicando"], [tSu - .05, "surpresa"], [tTo - .05, "feliz"], [tCu - .05, "orgulhosa"]], t);
    virado(1760, () => caua(1760, 880, .6, [[INI[12], "curiosa"], [tTo - .05, "animada"], [tCu - .05, "feliz"]], t));
    brilho(1290, 690, 120, pisca(t, tTo, tCu), t);
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 160, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 220);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "cadastro"), "pop"], [wt(13, "ofertas"), "tique"], [wt(13, "tabela"), "pop"], [wt(13, "gols"), "tique"], [wt(13, "playlist"), "pop"], [wt(13, "ordem"), "ding"]]; },
  draw(t) {
    const tCa = wt(13, "cadastro"), tNo = wt(13, "nome"), tId = wt(13, "idade"), tNa = wt(13, "nascimento"), tOf = wt(13, "ofertas"), tVe = wt(13, "verdadeiro"), tTa = wt(13, "tabela"), tTi = wt(13, "time"), tPo = wt(13, "pontos"), tVi = wt(13, "vitorias"), tGo = wt(13, "gols"), tPl = wt(13, "playlist"), tMu = wt(13, "musica", 1), tOr = wt(13, "ordem");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [tCa - .3, 600, 520, 1.06], [tTa - 1, 620, 520, 1.06], [tTa - .3, 960, 520, 1.06], [tPl - 1, 980, 520, 1.06], [tPl - .3, 1320, 520, 1.06], [FIMC[13] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 480, 440, 560, seg(t, tCa - .1, tCa + .4), -.02, () => { txt("🛍️ cadastro da loja", 0, -230, 30, 900, NAVY);
      [["nome", "texto", tNo], ["idade", "numero", tId], ["nascimento", "data", tNa], ["aceita ofertas?", "logico", tOf]].forEach(([c, tp, q], i) => { const k = seg(t, q - .1, q + .3); g.fillStyle = "#f8fafc"; g.strokeStyle = "#cbd5e1"; g.lineWidth = 3; rr(-190, -170 + i * 100, 380, 80, 12); g.fill(); g.stroke(); txt(c, -170, -130 + i * 100, 26, 800, NAVY, "left"); if (k > 0) { g.save(); g.translate(120, -130 + i * 100); g.scale(back(k), back(k)); g.fillStyle = TIPO[tp].cor; rr(-70, -20, 140, 40, 20); g.fill(); txtFit(TIPO[tp].nome, 0, 1, 120, 22, 900, "#fff"); g.restore(); } });
      if (t > tVe) visto(150, 230, 26, seg(t, tVe, tVe + .3)); });
    cartaoBranco(960, 480, 440, 560, seg(t, tTa - .1, tTa + .4), .02, () => { txt("🏆 campeonato", 0, -230, 30, 900, NAVY); const hd = ["time", "pts", "vit", "gols"], qs = [tTi, tPo, tVi, tGo];
      hd.forEach((h, c) => { const on = pisca(t, qs[c], qs[c + 1] || FIMC[13]); g.fillStyle = on > .5 ? YEL : "#1e3a8a"; g.fillRect(-190 + c * 95, -180, 95, 56); txt(h, -142 + c * 95, -152, 24, 900, on > .5 ? NAVY : "#fff"); });
      [["Azul", "9", "3", "7"], ["Verde", "6", "2", "5"], ["Rosa", "3", "1", "2"]].forEach((r, i) => r.forEach((v, c) => { g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.strokeRect(-190 + c * 95, -124 + i * 80, 95, 80); txtFit(v, -142 + c * 95, -84 + i * 80, 86, 26, 800, NAVY); })); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tPl - .1, tPl + .4), -.02, () => { txt("🎧 playlist", 0, -230, 30, 900, NAVY); ["1. música A", "2. música B", "3. música C", "4. música D"].forEach((s, i) => { const on = pisca(t, tMu + i * .35, tMu + .35 + i * .35); g.fillStyle = on > .5 ? "#ccfbf1" : "#f8fafc"; g.strokeStyle = "#cbd5e1"; g.lineWidth = 3; rr(-180, -170 + i * 95, 360, 76, 12); g.fill(); g.stroke(); txt(s, -150, -132 + i * 95, 28, 800, NAVY, "left"); }); if (t > tOr) txt("uma depois da outra", 0, 225, 26, 900, TIPO.som.cor); });
    tela();
    virado(1760, () => lara(1760, 900, .4, [[INI[13], "animada"], [tTa - .05, "curiosa"], [tPl - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[13] + .1, INI[13] + .5) * (1 - seg(t, tCa - .4, tCa)), 76);
  } };

/* ================= cena 14 — CARTÃO FINAL ANIMADO (amostra do final novo, 24/12/2026) =================
   Depois da última fala (VIDEO.final = 3,2 s): o botão da Missão 5 é clicado, a Lara e o Cauã correm e batem as mãos,
   e o avião do Aeroporto dos Dados decola levando a faixa "MISSÃO 5". Som de fechamento: o arpejo da vinheta "O circuito". */
CENAS[14] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[14] + .1, "whoosh"], [wt(14, "portal") - .2, "pop"], [v + .95, "voa"], [v + .45, "click"], [v + .5, "fecho"], [v + 1.35, "festa"], [v + 1.4, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(14, "portal"), tCl = v + .5, tBate = v + 1.4;
    const cam = camAt(t, [[INI[14], 1300, 520, .9], [v - .2, 1300, 520, .88], [FIM, 1300, 560, .95]]);
    PLACA = .2; aeroporto(t, cam);
    ORDEM.forEach((_, i) => portao(i, t, .5 + .5 * seg(t, tCl, tCl + .3)));
    tela();
    /* o avião decola e atravessa o céu levando a faixa da missão */
    const ka = seg(t, v + .95, FIM); if (ka > 0) { const x = lerp(-450, 2550, eio(ka)), y = lerp(500, 470, eio(ka)) + Math.sin(t * 3) * 4;
      g.save(); g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 190, y + 6); g.lineTo(x - 260, y + 10); g.stroke();
      g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; const bw = 330; g.beginPath(); g.moveTo(x - 260, y - 30); for (let q = 0; q <= 10; q++) g.lineTo(x - 260 - q * bw / 10, y - 30 + Math.sin(t * 9 + q * .9) * 7); for (let q = 10; q >= 0; q--) g.lineTo(x - 260 - q * bw / 10, y + 46 + Math.sin(t * 9 + q * .9) * 7); g.closePath(); g.fill(); g.stroke();
      txt("MISSÃO 5 ✈", x - 260 - bw / 2, y + 10 + Math.sin(t * 9 + 5 * .9) * 7, 36, 900, NAVY); g.restore(); riscosVelocidade(x - 620, y + 8, 0, .8, t, "rgba(255,255,255,.8)"); aviao(x, y, .7, -.06); }
    /* a Lara e o Cauã correm um para o outro, pulam e batem as mãos */
    const corre = eio(seg(t, v + .55, v + 1.3)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 1.15, v + 1.75))) * 70;
    lara(lerp(640, 840, corre), 880 - pulo, .62, [[INI[14], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .05, "orgulhosa"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1280, 1080, corre), () => caua(lerp(1280, 1080, corre), 880 - pulo, .6, [[INI[14], "animada"], [v + .5, "surpresa"], [tBate - .05, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[14] + .1, INI[14] + .5), 70);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 352, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 400, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 5", 960, 580, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 580);
  } };

/* transições do próprio meio em toda troca de cenário, em rodízio (regra 33) */
comTransicoes(CENAS, { 1: "cortina", 3: "iris", 9: "wipe", 11: "cortina", 12: "iris", 13: "wipe", 14: "cortina" });
iniciarVideo(CENAS);
