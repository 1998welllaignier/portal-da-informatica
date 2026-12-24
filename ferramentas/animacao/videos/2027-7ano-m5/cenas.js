/* ============================================================================
   7º ano · Missão 5 · DECOMPOR E REAPROVEITAR: A FESTA QUE PARECIA IMPOSSÍVEL! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: a Caixa-Montanha da festa. O pedido chega numa caixa do tamanho de uma montanha que só anda
   quando é dividida em quatro caixas menores (decompor); no programa, o refrão vira uma caixinha de música roxa
   com nome (o bloco próprio), escrita uma vez e chamada quando precisar (reaproveitar).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
function placa(s, x, y, k, cor, tam, corT) { pilula(s, x, y, k, cor || "#fff", tam || 40, corT || NAVY); }
const ROXO_B = "#9a5cc6";
const PARTES = [["🎈", "decoração", "grupo 1", "#f472b6"], ["🍰", "comida", "grupo 2", "#fb923c"], ["🎵", "música", "grupo 3", "#a78bfa"], ["🎮", "brincadeiras", "grupo 4", "#34d399"]];

/* ---------------- o pátio e a caixa ---------------- */
function patio(t, cam) { fundoCor("#7dd3fc", "#e0f2fe"); camCamada(cam[0], cam[1], cam[2], t, .5); g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 6; g.fillRect(-600, 300, 3200, 460); g.strokeRect(-600, 300, 3200, 460); for (let i = 0; i < 10; i++) { g.fillStyle = "#93c5fd"; rr(-500 + i * 320, 380, 180, 140, 10); g.fill(); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1); g.fillStyle = "#a3a3a3"; g.fillRect(-2000, 760, 6000, 1400); g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 3; for (let x = -1800; x < 3800; x += 180) { g.beginPath(); g.moveTo(x, 770); g.lineTo(x - 120, 1100); g.stroke(); } }
function caixaPresente(x, y, s, cor, laco, t, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.fillStyle = cor || "#ef4444"; g.strokeStyle = NAVY; g.lineWidth = 8 / Math.max(.4, s); rr(-200, -200, 400, 400, 20); g.fill(); g.stroke(); g.fillStyle = laco || "#fde047"; g.fillRect(-30, -200, 60, 400); g.fillRect(-200, -30, 400, 60); g.strokeRect(-30, -200, 60, 400); g.beginPath(); g.ellipse(-50, -220, 50, 30, -.4, 0, 7); g.ellipse(50, -220, 50, 30, .4, 0, 7); g.fill(); g.stroke(); g.restore(); }
function caixinha(p, x, y, s, k, t, pronto) { if (k <= 0) return; const [e, n, gr, cor] = p; g.save(); g.translate(x, y); g.scale(s * back(cl(k)), s * back(cl(k))); g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-110, -100, 220, 200, 16); g.fill(); g.stroke(); emoji(e, 0, -20, 80); g.fillStyle = "#fff"; rr(-90, 44, 180, 46, 10); g.fill(); g.stroke(); txtFit(n, 0, 68, 170, 26, 900, NAVY); tz(gr, 0, 128, 24, 900, NAVY); if (pronto) visto(90, -90, 26, 1); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.3, "desce"], [wt(0, "reaproveitar") - .1, "ding"], [wt(0, "festa"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 620, .85], [FIMC[0], 960, 580, .92, "out"]]);
    patio(t, cam); caixaPresente(960, 730, .36 + .2 * seg(t, 0, 1.5), "#ef4444", "#fde047", t, Math.sin(t * 2) * .03);
    tela();
    palavra("DECOMPOR E", 960, 150, seg(t, .1, .5), 84);
    letraJanela("REAPROVEITAR", 960, 300, 150, seg(t, .2, .8), (c2, w, h, tt) => { c2.fillStyle = "#ef4444"; c2.fillRect(0, 0, w, h); c2.fillStyle = "#fde047"; c2.fillRect(0, h * .42, w, h * .16); for (let i = 0; i < 6; i++) c2.fillRect(((i * .2 + tt * .08) % 1.2) * w - 20, 0, 24, h); }, t);
    palavraMascara("A FESTA QUE PARECIA IMPOSSÍVEL!", 960, 450, seg(t, wt(0, "festa") - .3, wt(0, "festa") + .4), 56);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 836, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 880, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A CAIXA-MONTANHA ================= */
CENAS[1] = { chip: "A CAIXA-MONTANHA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "missao"), "pop"], [wt(1, "gigante"), "desce"], [wt(1, "empurrou"), "zum"], [wt(1, "falou"), "alerta"], [wt(1, "mexeu"), "sumiu"]]; },
  draw(t) {
    const tMi = wt(1, "missao"), tCx = wt(1, "caixa"), tGi = wt(1, "gigante"), tEm = wt(1, "empurrou"), tFa = wt(1, "falou"), tMe = wt(1, "mexeu");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tGi - .2, 960, 440, .8], [tMe - .2, 960, 500, .8], [tMe + .2, 560, 660, 2], [FIMC[1], 560, 660, 2.02]]);
    patio(t, cam);
    const kc = seg(t, tCx - .3, tGi + .4); if (kc > 0) caixaPresente(1000, lerp(-300, 380, eout(seg(kc, 0, .5))), lerp(.4, 1.6, seg(kc, .3, 1)), "#ef4444", "#fde047", t, 0);
    const em = t > tEm ? Math.sin(t * 18) * 6 : 0;
    [[780, { camisa: "#22c55e", cabelo: "#3f2a1d", tipo: "curto", pele: "#e0ac69", calca: "#1e3a8a" }], [1220, { camisa: "#ec4899", cabelo: "#111827", tipo: "longo", pele: "#a86b45", calca: "#334155" }]].forEach(([x, c], i) => pers(c, x + em, 880, .56, [[INI[1], "animada"], [tEm - .05, "foco"], [tMe - .05, "confusa"]], t, { passo: 0 }));
    caio(560 + em, 880, .6, [[INI[1], "animada"], [tGi - .05, "surpresa"], [tEm - .05, "foco"], [tMe - .05, "preocupada"]], t);
    virado(1440, () => duda(1440 + em, 880, .58, [[INI[1], "feliz"], [tGi - .05, "surpresa"], [tEm - .05, "foco"], [tMe - .05, "pensando"]], t));
    if (t > tFa && t < tMe - .1) { ["bora!", "empurra!", "eu acho que…", "não, assim!"].forEach((s, i) => balao(s, 300 + i * 220, 330 + (i % 2) * 70, 1, i % 2 ? 1 : -1)); }
    tela();
    pilula("organizem a festa da turma!", 960, 190, seg(t, tMi - .1, tMi + .3) * (1 - seg(t, tGi - .3, tGi)), "#fff", 40, NAVY);
    pilula("e a caixa nem se mexeu!", 960, 190, seg(t, tMe - .1, tMe + .3), "#fecaca", 40, "#991b1b");
  } };

/* ================= cena 2 — DECOMPOR ================= */
CENAS[2] = { chip: "DECOMPOR",
  sons() { return [[wt(2, "ideia"), "ding"], [wt(2, "decompor"), "pop"], [wt(2, "dividir"), "rasga"], [wt(2, "vez"), "carimbo"]]; },
  draw(t) {
    const tId = wt(2, "ideia"), tDc = wt(2, "decompor", 1), tDi = wt(2, "dividir"), tVe = wt(2, "vez");
    const cam = camAt(t, [[INI[2], 420, 660, 2.02], [tId + .2, 960, 500, .85], [FIMC[2], 960, 500, .88]]);
    patio(t, cam);
    caixaPresente(1000, 380, 1.6, "#ef4444", "#fde047", t, 0);
    const kt = seg(t, tDi, tDi + 1.2); if (kt > 0) { g.save(); g.setLineDash([24, 18]); g.strokeStyle = "#fff"; g.lineWidth = 12; g.beginPath(); g.moveTo(1000, 60); g.lineTo(1000, 60 + 640 * kt); g.moveTo(680, 380); g.lineTo(680 + 640 * kt, 380); g.stroke(); g.restore(); }
    caio(420, 880, .6, [[INI[2], "preocupada"], [tId + .2, "curiosa"]], t);
    duda(620, 880, .62, [[INI[2], "pensando"], [tId - .05, "animada"], [tDc - .05, "explicando"]], t);
    if (t > tId && t < tDc + 1) { g.save(); g.translate(620, 380 - 8 * Math.sin(t * 4)); emoji("💡", 0, 0, 80); g.restore(); }
    tela();
    palavraMascara("DECOMPOR", 960, 170, seg(t, tDc - .1, tDc + .5), 96, "dividir um problema grande em partes menores");
    pilula("uma de cada vez", 1320, 820, seg(t, tVe - .1, tVe + .3), YEL, 42);
  } };

/* ================= cena 3 — QUATRO CAIXAS MENORES ================= */
CENAS[3] = { chip: "QUATRO PARTES",
  sons() { return [[wt(3, "abriu"), "pop"], [wt(3, "decoracao"), "pop"], [wt(3, "comida"), "pop"], [wt(3, "musica"), "pop"], [wt(3, "brincadeiras"), "pop"]]; },
  draw(t) {
    const tAb = wt(3, "abriu"), q = [wt(3, "decoracao"), wt(3, "comida"), wt(3, "musica"), wt(3, "brincadeiras")];
    const cam = camAt(t, [[INI[3], 960, 520, .95], [FIMC[3], 960, 540, 1]]);
    patio(t, cam);
    const ab = seg(t, tAb - .1, tAb + .5); if (ab < 1) caixaPresente(1000, 380, 1.6 * (1 - .3 * ab), "#ef4444", "#fde047", t, 0); else estouro(1000, 380, t, tAb + .5);
    PARTES.forEach((p, i) => caixinha(p, 330 + i * 420, 560, 1.15, seg(t, q[i] - .3, q[i] + .1), t, false));
    tela();
    pilula("4 caixas menores", 960, 190, seg(t, tAb + .2, tAb + .5), YEL, 44);
  } };

/* ================= cena 4 — COLABORAR ================= */
CENAS[4] = { chip: "COLABORAR",
  sons() { return [[wt(4, "levou"), "whoosh"], [wt(4, "colaborar"), "ding"], [wt(4, "prontas"), "festa"]]; },
  draw(t) {
    const tLe = wt(4, "levou"), tCo = wt(4, "colaborar"), tUm = wt(4, "uma"), tPr = wt(4, "prontas");
    const cam = camAt(t, pullback(tLe - .2, 2, [960, 560, 1.4], [960, 540, .95], INI[4]));
    patio(t, cam);
    const vai = eio(seg(t, tLe, tLe + 1.2)), cantos = [[360, 520], [1560, 520], [360, 760], [1560, 760]];
    PARTES.forEach((p, i) => { const x = lerp(330 + i * 420, cantos[i][0], vai), y = lerp(560, cantos[i][1], vai), pr = t > tUm + i * .5; caixinha(p, x, y, .8, 1, t, pr); if (pr) estouro(x, y - 80, t, tUm + i * .5); });
    [[640, 800], [800, 820], [1100, 820], [1260, 800]].forEach(([x, y], i) => pers([CAIO, DUDA, { camisa: "#22c55e", cabelo: "#3f2a1d", tipo: "curto", pele: "#e0ac69", calca: "#1e3a8a" }, { camisa: "#ec4899", cabelo: "#111827", tipo: "longo", pele: "#a86b45", calca: "#334155" }][i], x, y, .38, [[INI[4], i % 2 ? "feliz" : "animada"]], t, { passo: vai > 0 && vai < 1 ? 1 : 0 }));
    tela();
    palavraMascara("COLABORAR", 960, 170, seg(t, tCo - .1, tCo + .5), 96, "trabalhar junto, cada um fazendo uma parte");
  } };

/* ================= cena 5 — A MÚSICA REPETIDA ================= */
CENAS[5] = { chip: "NO PROGRAMA",
  sons() { return [[wt(5, "programa"), "whoosh"], [wt(5, "refrao"), "ding"], [wt(5, "copiou"), "tec"], [wt(5, "trabalheira"), "desce"]]; },
  draw(t) {
    const tPg = wt(5, "programa"), tCa = wt(5, "Caio"), tRe = wt(5, "refrao"), tV1 = wt(5, "verso"), tCo = wt(5, "copiou"), tTr = wt(5, "trabalheira");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [tTr - .2, 960, 560, 1.04], [FIMC[5], 960, 560, 1.05]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    const linhas = [["mostrar", "verso 1"], ["mostrar", "la la la"], ["mostrar", "la la la"], ["mostrar", "verso 2"], ["mostrar", "la la la"], ["mostrar", "la la la"]];
    g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(560, 230, 1100, 640, 20); g.fill(); g.stroke();
    linhas.forEach(([a, b], i) => bloco(640, 270 + i * 94, [a + " na tela", { s: b, tipo: "txt" }], seg(t, tV1 - .2 + i * .45, tV1 + .1 + i * .45), t, { cor: COR_BLOCO.mostrar, brilho: b === "la la la" && t > tCo ? pisca(t, tCo, FIMC[5]) * .6 : 0 }));
    caio(300, 880, .6, [[INI[5], "animada"], [tCo - .05, "foco"], [tTr - .05, "triste"]], t);
    tela();
    pilula("o refrão se repete", 1110, 160, seg(t, tRe - .1, tRe + .3) * (1 - seg(t, tTr - .3, tTr)), YEL, 40);
    pilula("que trabalheira!", 1110, 160, seg(t, tTr - .1, tTr + .3), "#fecaca", 44, "#991b1b");
  } };

/* ================= cena 6 — O BLOCO PRÓPRIO ================= */
CENAS[6] = { chip: "BLOCO PRÓPRIO",
  sons() { return [[wt(6, "repete"), "pop"], [wt(6, "proprio"), "ding"], [wt(6, "funcao"), "pop"], [wt(6, "chamado"), "click"], [wt(6, "reaproveitar"), "ding"]]; },
  draw(t) {
    const tRp = wt(6, "repete"), tPr = wt(6, "proprio"), tFu = wt(6, "funcao"), tUm = wt(6, "vez"), tCh = wt(6, "chamado"), tRa = wt(6, "reaproveitar");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    const junta = eio(seg(t, tRp, tPr));
    [0, 1, 2, 3].forEach(i => { const x0 = 400 + (i % 2) * 300, y0 = 420 + Math.floor(i / 2) * 200; g.save(); g.globalAlpha *= 1 - junta; bloco(lerp(x0, 820, junta), lerp(y0, 520, junta), ["mostrar na tela", { s: "la la la", tipo: "txt" }], 1, t, { cor: COR_BLOCO.mostrar }); g.restore(); });
    const kb = seg(t, tPr - .3, tPr + .2); if (kb > 0) { g.save(); g.translate(960, 560); g.scale(back(cl(kb)), back(cl(kb))); g.fillStyle = ROXO_B; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-260, -150, 520, 300, 30); g.fill(); g.stroke(); emoji("🎵", -170, -60, 80); txt("refrão", 40, -60, 64, 900, "#fff"); g.fillStyle = "rgba(255,255,255,.9)"; rr(-210, 10, 420, 100, 16); g.fill(); txt("la la la, la la la", 0, 60, 34, 800, NAVY); g.restore(); }
    const kc = seg(t, tCh - .1, tCh + .3); if (kc > 0) { [[-420, "chamar"], [420, "chamar"]].forEach(([dx, s]) => { g.save(); g.globalAlpha *= kc; setaTracejada(960 + dx, 820, 960 + dx * .5, 720, kc, t); pilula(s, 960 + dx, 840, 1, YEL, 32); g.restore(); }); }
    tela();
    palavraMascara("BLOCO PRÓPRIO", 960, 170, seg(t, tPr - .1, tPr + .5) * (1 - seg(t, tRa - .4, tRa - .1)), 84, "também chamado de função ou procedimento");
    palavraMascara("REAPROVEITAR", 960, 170, seg(t, tRa - .1, tRa + .5), 84, "usar de novo uma parte pronta");
    pilula("escrito uma vez só", 1500, 380, seg(t, tUm - .1, tUm + .3) * (1 - seg(t, tRa - .3, tRa)), "#fff", 34, NAVY);
    virado(1790, () => duda(1790, 900, .42, [[INI[6], "explicando"], [tRa - .05, "feliz"]], t));
  } };

/* ================= cena 7 — NO EDITOR: MEUS BLOCOS ================= */
CENAS[7] = { chip: "MEUS BLOCOS",
  sons() { return [[wt(7, "gaveta"), "click"], [wt(7, "roxo"), "pop"], [wt(7, "refrao"), "tec"], [wt(7, "Dentro"), "pop"], [wt(7, "nasceu"), "festa"]]; },
  draw(t) {
    const tGa = wt(7, "gaveta"), tRo = wt(7, "roxo"), tNo = wt(7, "refrao"), tDe = wt(7, "Dentro"), tLa = wt(7, "la"), tNa = wt(7, "nasceu");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(160, 200, 300, 640, 16); g.fill(); g.stroke(); ["Texto", "Laços", "Variáveis", "Meus blocos"].forEach((s, i) => { const on = i === 3 && t > tGa - .1; g.fillStyle = on ? ROXO_B : "#fff"; rr(180, 230 + i * 90, 260, 70, 12); g.fill(); g.stroke(); txt(s, 310, 266 + i * 90, 28, 900, on ? "#fff" : NAVY); });
    const kb = seg(t, tRo - .2, tRo + .3); if (kb > 0) { const nome = t < tNo ? "faça algo" : "refrão".slice(0, Math.max(1, Math.floor(seg(t, tNo, tNo + .8) * 6))); bloco(620, 300, ["para", { s: nome, tipo: "txt" }], kb, t, { cor: ROXO_B }); g.fillStyle = ROXO_B; g.strokeStyle = NAVY; g.lineWidth = 5; rr(620, 384, 34, 220, 0); g.fill(); g.stroke(); rr(620, 604, 300, 40, [0, 0, 16, 16]); g.fill(); g.stroke(); }
    [0, 1].forEach(i => bloco(670, 400 + i * 100, ["mostrar na tela", { s: "la la la", tipo: "txt" }], seg(t, tLa - .2 + i * .4, tLa + .2 + i * .4), t, { cor: COR_BLOCO.mostrar }));
    if (t > tNa) visto(1180, 300, 36, seg(t, tNa, tNa + .3));
    tela();
    palavraMascara("PARA FAÇA ALGO", 1100, 185, seg(t, tRo - .1, tRo + .5) * (1 - seg(t, tNa - .4, tNa - .1)), 60, "o bloco roxo da gaveta Meus blocos");
    pilula("o bloco refrão nasceu!", 1150, 170, seg(t, tNa - .1, tNa + .3), YEL, 44);
    caio(1700, 900, .46, [[INI[7], "foco"], [tNa - .05, "feliz"]], t);
  } };

/* ================= cena 8 — CHAMAR O BLOCO ================= */
CENAS[8] = { chip: "CHAMAR",
  sons() { return [[wt(8, "Chamar"), "ding"], [wt(8, "verso"), "pop"], [wt(8, "refrao"), "pop"], [wt(8, "executados"), "zum"], [wt(8, "rodou"), "click"], [wt(8, "inteira"), "festa"]]; },
  draw(t) {
    const tCh = wt(8, "Chamar"), tV = wt(8, "verso"), tEx = wt(8, "executados"), tRo = wt(8, "rodou"), tIn = wt(8, "inteira");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    const prog = [["mostrar na tela", "verso 1", COR_BLOCO.mostrar], ["refrão", null, ROXO_B], ["mostrar na tela", "verso 2", COR_BLOCO.mostrar], ["refrão", null, ROXO_B]];
    const passo = t < tRo ? -1 : Math.floor((t - tRo) / .55);
    prog.forEach(([a, b, c], i) => bloco(260, 300 + i * 100, b ? [a, { s: b, tipo: "txt" }] : [a], seg(t, tV - .2 + i * .35, tV + .1 + i * .35), t, { cor: c, brilho: passo === i ? 1 : 0 }));
    const kr = seg(t, tEx - .3, tEx + .2); if (kr > 0) { g.save(); g.globalAlpha *= kr; g.fillStyle = ROXO_B; g.strokeStyle = NAVY; g.lineWidth = 5; rr(820, 360, 380, 240, 22); g.fill(); g.stroke(); txt("refrão", 1010, 400, 36, 900, "#fff"); txt("la la la", 1010, 470, 30, 800, "#fff"); txt("la la la", 1010, 520, 30, 800, "#fff"); g.restore(); if (passo === 1 || passo === 3) setaTracejada(560, 340 + passo * 100, 820, 480, 1, t); }
    const linhas = ["verso 1", "la la la", "la la la", "verso 2", "la la la", "la la la"];
    if (t > tRo) telaSaida(1260, 240, 520, 560, linhas, (t - tRo) * 1.1, t);
    tela();
    palavraMascara("CHAMAR", 960, 170, seg(t, tCh - .1, tCh + .5) * (1 - seg(t, tRo - .4, tRo - .1)), 90, "usar o bloco no programa");
    pilula("a música saiu inteira!", 960, 170, seg(t, tIn - .1, tIn + .3), YEL, 44);
    caio(140, 900, .44, [[INI[8], "explicando"], [tIn - .05, "feliz"]], t);
  } };

/* ================= cena 9 — MUDOU A LETRA: UMA VEZ SÓ ================= */
CENAS[9] = { chip: "MUDOU A LETRA!",
  sons() { return [[wt(9, "repente"), "alerta"], [wt(9, "oba"), "pop"], [wt(9, "Sem"), "desce"], [wt(9, "mudou"), "tec"], [wt(9, "valeu"), "festa"]]; },
  draw(t) {
    const tRe = wt(9, "repente"), tOb = wt(9, "oba"), tSe = wt(9, "Sem"), tCo = wt(9, "Com"), tMu = wt(9, "mudou", 1), tVa = wt(9, "valeu");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [tRe - .1, 380, 660, 2], [tOb + .6, 960, 540, 1], [FIMC[9], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    caio(380, 880, .6, [[INI[9], "feliz"], [tRe - .05, "surpresa"], [tSe - .05, "preocupada"], [tCo - .05, "foco"], [tVa - .05, "orgulhosa"]], t);
    const letra = t > tMu + .3 ? "oba, oba!" : "la la la";
    const kb = seg(t, tSe - .2, tSe + .2); if (kb > 0) { g.save(); g.globalAlpha *= kb; g.fillStyle = ROXO_B; g.strokeStyle = NAVY; g.lineWidth = 6; rr(820, 290, 520, 240, 24); g.fill(); g.stroke(); txt("refrão", 1080, 335, 40, 900, "#fff"); g.fillStyle = "#fff"; rr(870, 395, 420, 110, 14); g.fill(); txt(letra, 1080, 426, 32, 900, NAVY); txt(letra, 1080, 474, 32, 900, NAVY); if (pisca(t, tMu, tVa) > 0) brilho(1080, 440, 200, pisca(t, tMu, tVa), t); g.restore();
      [[760, 700], [1400, 700]].forEach(([x, y], i) => { const k = seg(t, tVa - .2 + i * .2, tVa + .2 + i * .2); g.save(); g.globalAlpha *= kb; g.fillStyle = ROXO_B; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 150, y - 40, 300, 80, 16); g.fill(); g.stroke(); txt("refrão", x, y, 32, 900, "#fff"); if (k > 0) { txt("♪ " + letra, x, y + 80, 28, 900, "#15803d"); visto(x + 170, y - 40, 22, k); } g.restore(); }); }
    tela();
    pilula("o refrão agora é: oba, oba!", 960, 190, seg(t, tOb - .2, tOb + .2) * (1 - seg(t, tSe - .3, tSe)), YEL, 44);
    pilula("mudou num lugar só, valeu em todos!", 960, 190, seg(t, tVa - .1, tVa + .3), YEL, 40);
  } };

/* ================= cena 10 — AS VANTAGENS ================= */
CENAS[10] = { chip: "VANTAGENS",
  sons() { return [[wt(10, "vantagens"), "ding"], [wt(10, "curto"), "pop"], [wt(10, "conserto"), "pop"], [wt(10, "ler"), "pop"], [wt(10, "dividir"), "pop"]]; },
  draw(t) {
    const tVa = wt(10, "vantagens"), q = [wt(10, "curto"), wt(10, "conserto"), wt(10, "ler"), wt(10, "dividir")];
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    [["✂️", "mais curto"], ["🛠️", "conserta num lugar só"], ["👀", "mais fácil de ler"], ["👥", "divide o trabalho"]].forEach(([e, s], i) => { const on = pisca(t, q[i], q[i + 1] || FIMC[10] + 1); cartaoBranco(330 + i * 420, 560, 380, 320, seg(t, q[i] - .2, q[i] + .2), i % 2 ? .02 : -.02, () => { if (on > 0) brilho(0, 0, 170, on, t); emoji(e, 0, -50, 100); txtFit(s, 0, 80, 340, 34, 900, NAVY); }); });
    tela();
    textoNaFala(t, [["as", tVa - .3], ["vantagens", tVa], ["do", tVa + .2], ["bloco", tVa + .3], ["próprio", tVa + .5]], 960, 190, 60);
    virado(1790, () => duda(1790, 900, .42, [[INI[10], "explicando"], [q[3] - .05, "feliz"]], t));
  } };

/* ================= cena 11 — A FESTA ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .05, "whoosh"], [wt(11, "juntaram"), "pop"], [wt(11, "musica"), "som"], [wt(11, "festa", 1), "festa"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tJu = wt(11, "juntaram"), tMo = wt(11, "montanha"), tMe = wt(11, "melhor"), tCu = wt(11, "cumprida");
    const cam = camAt(t, pullback(tMe - .3, 2, [960, 600, 1.3], [960, 540, .95], INI[11]));
    patio(t, cam);
    for (let i = 0; i < 12; i++) { g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.moveTo(100 + i * 160, 300); g.lineTo(180 + i * 160, 330); g.stroke(); g.fillStyle = ["#f472b6", "#fde047", "#60a5fa"][i % 3]; g.beginPath(); g.moveTo(140 + i * 160, 316); g.lineTo(170 + i * 160, 326); g.lineTo(150 + i * 160, 370); g.fill(); }
    const kfz = seg(t, tJu + 1, tJu + 1.6); if (kfz > 0) { g.save(); g.globalAlpha *= kfz; g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1260, 700, 420, 40, 8); g.fill(); g.stroke(); g.fillRect(1290, 740, 20, 120); g.fillRect(1630, 740, 20, 120); emoji("🎂", 1400, 660, 90); emoji("🥤", 1540, 670, 60); emoji("🔊", 300, 780, 90); [[200, 300, "#ef4444"], [1760, 320, "#3b82f6"], [260, 380, "#fbbf24"], [1700, 400, "#22c55e"]].forEach(([x, y, c], i) => { g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 60); g.lineTo(x + 10, y + 220); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(x, y + Math.sin(t * 2 + i) * 8, 46, 58, 0, 0, 7); g.fill(); g.stroke(); }); g.restore(); }
    PARTES.forEach((p, i) => caixinha(p, 400 + i * 380, 500, .85, seg(t, tJu - .2 + i * .2, tJu + .2 + i * .2), t, t > tJu + .4 + i * .2));
    caio(880, 900, .48, [[INI[11], "feliz"], [tCu - .05, "orgulhosa"]], t, 0); duda(1050, 900, .48, [[INI[11], "animada"], [tCu - .05, "feliz"]], t, 0);
    if (t > tJu) for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = .7; txt(i % 2 ? "♪" : "♫", 960 + Math.sin(t * 2 + i) * 300, 700 - ((t * 80 + i * 60) % 300), 50, 900, "#7c3aed"); g.restore(); }
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 180, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "trabalho"), "pop"], [wt(12, "fabrica"), "pop"], [wt(12, "compartilhar"), "pop"], [wt(12, "reaproveitam"), "ding"]]; },
  draw(t) {
    const tTr = wt(12, "trabalho"), tFa = wt(12, "fabrica"), tCo = wt(12, "compartilhar");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tTr - .3, 600, 520, 1.06], [tFa - 1, 620, 520, 1.06], [tFa - .3, 960, 520, 1.06], [tCo - 1, 980, 520, 1.06], [tCo - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#f5f3ff");
    cartaoBranco(480, 480, 440, 560, seg(t, tTr - .1, tTr + .4), -.02, () => { txt("📚 trabalho em grupo", 0, -230, 28, 900, NAVY); ["introdução", "pesquisa", "cartaz"].forEach((s, i) => pilula(s, 0, -120 + i * 100, seg(t, tTr + .4 + i * .3, tTr + .7 + i * .3), PARTES[i][3], 32, NAVY)); txt("isso é decompor", 0, 210, 28, 900, "#7c3aed"); });
    cartaoBranco(960, 480, 440, 560, seg(t, tFa - .1, tFa + .4), .02, () => { txt("🚗 fábrica de carros", 0, -230, 28, 900, NAVY); ["motor", "porta", "pintura"].forEach((s, i) => pilula(s, 0, -120 + i * 100, seg(t, tFa + .5 + i * .3, tFa + .8 + i * .3), "#e0e7ff", 32, NAVY)); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tCo - .1, tCo + .4), -.02, () => { txt("🔗 botão compartilhar", 0, -230, 28, 900, NAVY); [0, 1, 2].forEach(i => { g.fillStyle = "#1e293b"; rr(-170 + i * 120, -160, 100, 180, 14); g.fill(); g.fillStyle = ["#60a5fa", "#f472b6", "#fbbf24"][i]; g.fillRect(-160 + i * 120, -148, 80, 70); const cx = -120 + i * 120, cy = -30; g.strokeStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 14, cy); g.lineTo(cx + 12, cy - 14); g.moveTo(cx - 14, cy); g.lineTo(cx + 12, cy + 14); g.stroke(); g.fillStyle = "#fff"; [[cx - 14, cy], [cx + 12, cy - 14], [cx + 12, cy + 14]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 7, 0, 7); g.fill(); }); }); txt("o mesmo bloco pronto", 0, 120, 26, 900, "#7c3aed"); txt("em muitos aplicativos", 0, 160, 26, 800, NAVY); });
    tela();
    virado(1760, () => caio(1760, 900, .4, [[INI[12], "animada"], [tFa - .05, "curiosa"], [tCo - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tTr - .4, tTr)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 5 é clicado, as quatro caixinhas da festa sobem como balões levando a
   faixa "MISSÃO 5 ✓", e o Caio e a Duda correm e batem as mãos. Som de fechamento: "fecho". */
CENAS[13] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[13] + .1, "whoosh"], [wt(13, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .8, "voa"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(13, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[13], 960, 560, .95], [FIM, 960, 580, 1]]);
    patio(t, cam);
    tela();
    const ka = seg(t, v + .8, FIM); if (ka > 0) { const y = lerp(870, 720, eout(ka)); g.save(); g.globalAlpha *= seg(ka, 0, .25); PARTES.forEach((p, i) => caixinha(p, 1400 + (i - 1.5) * 110, y - 200 - (i % 2) * 40, .45, 1, t, true)); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(1240, y - 40, 320, 80, 16); g.fill(); g.stroke(); txt("MISSÃO 5 ✓", 1400, y + 2, 38, 900, NAVY); g.restore(); }
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    caio(lerp(480, 760, corre), 880 - pulo, .62, [[INI[13], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1040, 1000, corre) + 0, () => duda(lerp(1040, 1000, corre), 880 - pulo, .6, [[INI[13], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, 0));
    estouro(880, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 880, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[13] + .1, INI[13] + .5), 70);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 5", 960, 560, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };

comTransicoes(CENAS, { 1: "cortina", 5: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
