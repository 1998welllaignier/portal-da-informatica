/* ============================================================================
   6º ano · Missão 7 · DIGITAÇÃO SEM MEDO: O BAILE DOS DEZ DEDOS! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: o teclado é um salão de baile visto de cima. Os dez dedos são dez dançarinos (cada um com a sua
   cor), a fileira base é a fila de marcas no chão onde cada um começa e sempre volta, F e J têm um relevo que se
   sente sem olhar, e o acento é um passo em dois tempos (primeiro o acento, depois a vogal).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   ============================================================================ */
const CENAS = [];
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const caua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
function placa(s, x, y, k, cor, tam, corT) { pilula(s, x, y, k, cor || "#fff", tam || 40, corT || NAVY); }

/* ---------------- o teclado ABNT2 (simplificado) e o salão ---------------- */
const FILEIRAS = [["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "´", "["], ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ç", "~", "]"], ["Z", "X", "C", "V", "B", "N", "M", ",", ".", ";", "/"]];
const CORES = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#14b8a6", "#3b82f6", "#8b5cf6", "#ec4899"];
const BASE = ["A", "S", "D", "F", "J", "K", "L", "Ç"], DEDOS = ["mindinho", "anelar", "médio", "indicador", "indicador", "médio", "anelar", "mindinho"];
/** posição da tecla no teclado (x, y) a partir do canto (x0, y0) com tecla de tamanho u */
function posTecla(k, x0, y0, u) { for (let r = 0; r < 3; r++) { const i = FILEIRAS[r].indexOf(k); if (i >= 0) return [x0 + r * u * .3 + i * u + u / 2, y0 + r * u + u / 2]; } return [x0, y0]; }
/** desenha o teclado; luz(k) 0..1 acende; afunda(k) 0..1 afunda a tecla; relevo: risquinho no F e no J */
function teclado(x0, y0, u, luz, afunda, relevo) {
  g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x0 - u * .3, y0 - u * .3, u * 12.8, u * 4.4, 24); g.fill(); g.stroke();
  FILEIRAS.forEach((fil, r) => fil.forEach((k, i) => { const x = x0 + r * u * .3 + i * u, y = y0 + r * u, l = luz ? luz(k) : 0, a = afunda ? afunda(k) : 0; const base = r === 1 && BASE.includes(k);
    g.fillStyle = "#1e293b"; rr(x + 4, y + 8, u - 8, u - 8, 10); g.fill(); g.fillStyle = l > 0 ? `rgba(253,224,71,${.35 + .65 * l})` : base ? "#e0f2fe" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(x + 4, y + 2 + 6 * a, u - 8, u - 10, 10); g.fill(); g.stroke();
    txt(k, x + u / 2, y + u / 2 - 2 + 6 * a, u * .42, 900, NAVY); if (relevo && (k === "F" || k === "J")) { g.fillStyle = NAVY; rr(x + u / 2 - 12, y + u - 22 + 6 * a, 24, 6, 3); g.fill(); } }));
  g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; const ae = afunda ? afunda(" ") : 0, le = luz ? luz(" ") : 0; g.fillStyle = le > 0 ? `rgba(253,224,71,${.35 + .65 * le})` : "#f8fafc"; rr(x0 + u * 3.2, y0 + u * 3 + 6 * ae, u * 5.6, u - 10, 10); g.fill(); g.stroke();
  const ls = luz ? luz("Shift") : 0; g.fillStyle = ls > 0 ? `rgba(253,224,71,${.35 + .65 * ls})` : "#f8fafc"; rr(x0 - u * .1, y0 + u * 2, u * .95, u - 10, 10); g.fill(); g.stroke(); txt("Shift", x0 + u * .37, y0 + u * 2.45, u * .22, 900, NAVY);
}
/** dançarino (um dedo): bolinha colorida com rosto e saia que gira */
function dancarino(x, y, s, cor, t, ph, pula) { const p = (pula || 0); g.save(); g.translate(x, y - p * 40); g.scale(s, s); g.rotate(Math.sin(t * 4 + ph) * .1);
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(-26, 30); g.lineTo(26, 30); g.lineTo(14, -6); g.lineTo(-14, -6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(0, -24, 18, 0, 7); g.fill(); g.stroke(); g.fillStyle = NAVY; g.beginPath(); g.arc(-6, -26, 2.5, 0, 7); g.arc(6, -26, 2.5, 0, 7); g.fill(); g.lineWidth = 2.5; g.beginPath(); g.arc(0, -20, 6, .2, Math.PI - .2); g.stroke(); g.restore(); }
function salao(t, cam) { telaGrandeFundo(t, cam, "#312e81"); g.save(); g.globalAlpha = .25; for (let i = 0; i < 6; i++) { const a = Math.sin(t * .7 + i) * .4; g.save(); g.translate(200 + i * 320, -40); g.rotate(a); g.fillStyle = CORES[i]; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(180, 1100); g.lineTo(-180, 1100); g.fill(); g.restore(); } g.restore(); }
function formulario(x, y, s, nome, msg, kEnv, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-330, -230, 660, 460, 18); g.fill(); g.stroke(); g.fillStyle = "#7c3aed"; rr(-330, -230, 660, 70, [18, 18, 0, 0]); g.fill(); tz("INSCRIÇÃO DO CAMPEONATO", 0, -194, 30, 900, "#fff");
  tz("nome:", -290, -110, 28, 800, "#475569", "left"); g.strokeStyle = "#94a3b8"; g.lineWidth = 3; rr(-180, -140, 470, 60, 8); g.stroke(); tz(nome, -165, -110, 32, 800, NAVY, "left");
  tz("mensagem:", -290, -10, 28, 800, "#475569", "left"); rr(-290, 20, 580, 80, 8); g.stroke(); tz(msg, -275, 60, 30, 800, NAVY, "left");
  g.fillStyle = kEnv > 0 ? VERDE : "#94a3b8"; rr(110, 140, 180, 60, 14); g.fill(); tz(kEnv > 0 ? "ENVIADO ✓" : "ENVIAR", 200, 170, 26, 900, "#fff"); g.restore(); }
function relogio(x, y, r, t, rapido) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.save(); g.translate(x, y); g.rotate(t * (rapido ? 4 : 1)); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * .75); g.stroke(); g.restore(); g.save(); g.translate(x, y); g.rotate(t * (rapido ? .4 : .1)); g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(r * .5, 0); g.stroke(); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "pop"], [wt(0, "baile") - .1, "festa"], [wt(0, "dedos"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 600, .85], [FIMC[0], 960, 560, .92, "out"]]);
    salao(t, cam);
    teclado(330, 520, 104, k => BASE.includes(k) ? .5 + .5 * Math.sin(t * 3 + BASE.indexOf(k)) : 0, null, true);
    BASE.forEach((k, i) => { const [x, y] = posTecla(k, 330, 520, 104); dancarino(x, y - 20, 1, CORES[i], t, i, Math.abs(Math.sin(t * 4 + i))); });
    tela();
    palavra("DIGITAÇÃO SEM MEDO:", 960, 150, seg(t, .1, .5), 58);
    letraJanela("BAILE", 960, 330, 210, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde68a"); gr.addColorStop(1, "#f9a8d4"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c2.fillStyle = CORES[i]; c2.beginPath(); c2.arc(((i * .13 + tt * .1) % 1.1) * w, h * (.5 + .2 * Math.sin(tt * 4 + i)), h * .1, 0, 7); c2.fill(); } }, t);
    palavraMascara("DOS DEZ DEDOS!", 960, 470, seg(t, wt(0, "dez") - .2, wt(0, "dez") + .5), 64);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 852, 800, 80, 40); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 894, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — UM DEDO SÓ ================= */
CENAS[1] = { chip: "A INSCRIÇÃO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "acabar"), "tique"], [wt(1, "dedo"), "tec"], [wt(1, "teclado"), "tec"], [wt(1, "tela"), "tec"], [wt(1, "minuscula"), "alerta"]]; },
  draw(t) {
    const tIn = wt(1, "inscricao"), tAc = wt(1, "acabar"), tDe = wt(1, "dedo"), tOl = wt(1, "olha"), tPr = wt(1, "procura"), tTe = wt(1, "tela"), tNo = wt(1, "nome"), tMi = wt(1, "minuscula");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tNo - 1, 960, 540, 1], [tNo - .3, 1150, 400, 1.3], [FIMC[1], 1150, 400, 1.32]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    relogio(1700, 200, 70, t, true);
    const nome = t < tNo ? "l".repeat(0) + "lara".slice(0, Math.floor(seg(t, tDe, tNo) * 4)) : "lara";
    formulario(1150, 440, .95, nome + (Math.sin(t * 8) > 0 && t < tNo ? "|" : ""), "", 0, t);
    if (t > tMi - .1) brilho(1100, 335, 160, pisca(t, tMi, FIMC[1]), t, "248,113,113");
    /* o teclado com um dedo só e a cabeça indo e voltando */
    g.save(); g.globalAlpha *= 1 - seg(t, tNo - 1, tNo - .7);
    teclado(330, 640, 62, k => (t > tDe && Math.floor(t * 2) % 4 === ["L", "A", "R", "A"].indexOf(k)) ? 1 : 0, null, false);
    lara(170, 900, .56, [[INI[1], "preocupada"], [tDe - .05, "foco"], [tMi - .05, "confusa"]], t);
    g.restore();
    tela();
    placa("um dedo só: olha o teclado… olha a tela…", 760, 190, seg(t, tOl - .1, tOl + .3) * (1 - seg(t, tNo - .3, tNo)), "#fff", 36, NAVY);
    placa("tudo em minúscula!", 1150, 190, seg(t, tMi - .1, tMi + .3), "#fecaca", 40, "#991b1b");
  } };

/* ================= cena 2 — O ACENTO QUE NÃO CAIU ================= */
CENAS[2] = { chip: "O ACENTO",
  sons() { return [[wt(2, "letra"), "tec"], [wt(2, "acento", 1), "tec"], [wt(2, "caiu"), "alerta"], [wt(2, "relogio"), "tique"]]; },
  draw(t) {
    const tLe = wt(2, "letra"), tAc = wt(2, "acento", 1), tCa = wt(2, "caiu"), tRe = wt(2, "relogio");
    const cam = camAt(t, [[INI[2], 960, 540, 1], [tCa - .2, 960, 500, 1.1], [tRe - .6, 960, 500, 1.1], [tRe - .1, 400, 640, 2.1], [FIMC[2], 400, 640, 2.12]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const tk = (rot, x, k, ap) => { if (k <= 0) return; g.save(); g.translate(x, 470 + 16 * ap); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = "#94a3b8"; rr(-90, -76, 180, 170, 22); g.fill(); g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-90, -90, 180, 170, 22); g.fill(); g.stroke(); txt(rot, 0, -6, 96, 900, NAVY); g.restore(); };
    g.save(); g.globalAlpha *= 1 - seg(t, tRe - .6, tRe - .4);
    tk("E", 880, seg(t, tLe - .2, tLe + .2), pisca(t, tLe, tLe + .3)); txt("1º", 880, 330, 44, 900, "#991b1b");
    tk("´", 1280, seg(t, tAc - .2, tAc + .2), pisca(t, tAc, tAc + .3)); txt("2º", 1280, 330, 44, 900, "#991b1b");
    const kr = seg(t, tAc + .2, tAc + .5); if (kr > 0) { cartaoBranco(1080, 720, 560, 160, kr, -.02, () => { txt("e", -60, 0, 90, 900, NAVY); g.save(); g.translate(30 + Math.sin(t * 3) * 10, -30 + Math.sin(t * 2) * 8); txt("´", 0, 0, 90, 900, "#991b1b"); g.restore(); txt("✗", 170, 0, 80, 900, "#991b1b"); }); holofote(990, 690, 200, seg(t, tCa - .1, tCa + .3) * (1 - seg(t, tRe - .3, tRe)) * .22); }
    g.restore();
    relogio(1700, 200, 70, t, true);
    lara(400, 880, .62, [[INI[2], "foco"], [tCa - .05, "confusa"], [tRe - .05, "triste"]], t);
    tela();
    balao("?", 560, 330, seg(t, tCa, tCa + .3) * (1 - seg(t, tRe - .3, tRe)), 1);
  } };

/* ================= cena 3 — DIGITAÇÃO ================= */
CENAS[3] = { chip: "DIGITAÇÃO",
  sons() { return [[wt(3, "Caua"), "pop"], [wt(3, "digitacao"), "ding"], [wt(3, "economiza"), "tique"], [wt(3, "segredo"), "misterio"], [wt(3, "dancando"), "festa"]]; },
  draw(t) {
    const tCa = wt(3, "Caua"), tDi = wt(3, "digitacao"), tEc = wt(3, "economiza"), tSe = wt(3, "segredo"), tDa = wt(3, "dancando");
    const cam = camAt(t, [[INI[3], 400, 640, 2.1], [tCa + .2, 960, 540, 1], [FIMC[3], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const kc = seg(t, tCa - .3, tCa + .3); caua(lerp(1900, 1450, eout(kc)), 880, .62, [[INI[3], "animada"], [tDi - .05, "explicando"], [tDa - .05, "feliz"]], t, kc < 1 ? 1 : 0);
    if (t > tCa && t < tDi + .5) { g.save(); g.translate(1450, 420 - 10 * Math.sin(t * 4)); emoji("💡", 0, 0, 80); g.restore(); }
    lara(420, 880, .62, [[INI[3], "triste"], [tDi, "curiosa"], [tDa - .05, "maravilhada"]], t);
    const kt = seg(t, tEc - .1, tEc + .3); if (kt > 0) cartaoBranco(960, 600, 520, 220, kt, -.02, () => { emoji("⏱️", -170, 0, 90); txt("digitar bem", 60, -30, 40, 900, NAVY); txt("economiza tempo", 60, 30, 36, 800, VERDE); });
    const kd = seg(t, tDa - .2, tDa + .3); if (kd > 0) for (let i = 0; i < 8; i++) dancarino(620 + i * 95, 760, .9 * back(cl(kd)), CORES[i], t, i, Math.abs(Math.sin(t * 5 + i)));
    tela();
    palavraMascara("DIGITAÇÃO", 960, 170, seg(t, tDi - .1, tDi + .5), 96, "escrever no computador usando o teclado");
  } };

/* ================= cena 4 — O SALÃO DE BAILE: a fileira base ================= */
CENAS[4] = { chip: "FILEIRA BASE",
  sons() { return [[wt(4, "salao"), "whoosh"], [wt(4, "marca"), "pop"], [wt(4, "fileira"), "ding"], [wt(4, "descansam"), "sino"]]; },
  draw(t) {
    const tSa = wt(4, "salao"), tMa = wt(4, "marca"), tFi = wt(4, "fileira", 1), tDs = wt(4, "descansam");
    const cam = camAt(t, pullback(tSa - .1, 2, [960, 640, 1.8], [960, 560, 1], INI[4]));
    salao(t, cam);
    teclado(260, 420, 116, k => BASE.includes(k) ? seg(t, tFi - .2, tFi + .3) * (.6 + .4 * Math.sin(t * 4)) : 0, null, false);
    BASE.forEach((k, i) => { const [x, y] = posTecla(k, 260, 420, 116), kk = seg(t, tMa + i * .12, tMa + .3 + i * .12); g.save(); g.globalAlpha *= kk; g.strokeStyle = YEL; g.lineWidth = 6; g.setLineDash([10, 8]); g.beginPath(); g.arc(x, y, 44, 0, 7); g.stroke(); g.restore(); });
    if (t > tDs - .3) BASE.forEach((k, i) => { const [x, y] = posTecla(k, 260, 420, 116); dancarino(x, y - 16, .95, CORES[i], t, i, 0); });
    riscosVelocidade(960, 540, Math.PI / 2, seg(t, INI[4], INI[4] + .3) * (1 - seg(t, INI[4] + .5, INI[4] + .8)), t);
    tela();
    palavraMascara("FILEIRA BASE", 960, 170, seg(t, tFi - .1, tFi + .5), 90, "a fileira do meio: onde os dedos descansam");
    virado(1790, () => caua(1790, 900, .42, [[INI[4], "maravilhada"], [tFi - .05, "explicando"]], t));
  } };

/* ================= cena 5 — CADA DEDO NA SUA MARCA ================= */
CENAS[5] = { chip: "CADA DEDO NO SEU LUGAR",
  sons() { const s = []; ["A", "S", "D", "F", "J", "K", "L", "Ç"].forEach(k => s.push([wt(5, k), "pop"])); s.push([wt(5, "polegares"), "ding"]); return s; },
  draw(t) {
    const q = BASE.map(k => wt(5, k)), tPo = wt(5, "polegares"), tEs = wt(5, "esquerda"), tDi = wt(5, "direita");
    const cam = camAt(t, [[INI[5], 700, 560, 1.1], [tDi - .3, 700, 560, 1.1], [tDi + .1, 1220, 560, 1.1], [tPo - .2, 960, 560, 1], [FIMC[5], 960, 560, 1.02]]);
    salao(t, cam);
    teclado(260, 420, 116, k => { const i = BASE.indexOf(k); if (i >= 0) return pisca(t, q[i], (q[i + 1] || tPo)); if (k === " ") return pisca(t, tPo, FIMC[5]); return 0; }, null, false);
    BASE.forEach((k, i) => { const [x, y] = posTecla(k, 260, 420, 116), kk = seg(t, q[i] - .3, q[i]); if (kk <= 0) { g.save(); g.strokeStyle = "rgba(253,224,71,.6)"; g.lineWidth = 5; g.setLineDash([10, 8]); g.beginPath(); g.arc(x, y, 44, 0, 7); g.stroke(); g.restore(); return; }
      const sx = x + (i < 4 ? -1 : 1) * 160 * (1 - eout(kk)), sy = y + 260 * (1 - eout(kk)) - Math.sin(Math.PI * kk) * 120; dancarino(sx, sy - 16, .95, CORES[i], t, i, 0); if (kk >= 1) pilula(DEDOS[i], x, y + 70, 1, NAVY, 20, "#fff"); });
    const kp = seg(t, tPo - .2, tPo + .3); if (kp > 0) { const [x, y] = [260 + 116 * 6, 420 + 116 * 3.45]; dancarino(x - 70, y, .9 * back(cl(kp)), "#94a3b8", t, 1, 0); dancarino(x + 70, y, .9 * back(cl(kp)), "#94a3b8", t, 2, 0); tz("polegares", x, y + 70, 24, 900, "#fff"); }
    tela();
    pilula("mão esquerda", 700, 190, seg(t, tEs - .1, tEs + .3) * (1 - seg(t, tDi - .3, tDi)), "#fff", 42, NAVY);
    pilula("mão direita", 1220, 190, seg(t, tDi - .1, tDi + .3) * (1 - seg(t, tPo - .3, tPo)), "#fff", 42, NAVY);
    pilula("os polegares na barra de espaço", 960, 190, seg(t, tPo - .1, tPo + .3), YEL, 42);
  } };

/* ================= cena 6 — A REGRA DO BAILE ================= */
CENAS[6] = { chip: "A REGRA DO BAILE",
  sons() { return [[wt(6, "regra"), "ding"], [wt(6, "sai"), "tec"], [wt(6, "volta"), "pop"], [wt(6, "Sempre"), "carimbo"]]; },
  draw(t) {
    const tRe = wt(6, "regra"), tSa = wt(6, "sai"), tVo = wt(6, "volta"), tSe = wt(6, "Sempre");
    const cam = camAt(t, [[INI[6], 960, 560, 1], [FIMC[6], 960, 560, 1.04]]);
    salao(t, cam);
    const ciclo = (t - tSa) % 1.4, ativo = t > tSa, saiu = ativo && ciclo < .7;
    teclado(260, 420, 116, k => (ativo && k === "E" && ciclo > .3 && ciclo < .5) || (ativo && k === "N" && ciclo > 1 && ciclo < 1.2) ? 1 : 0, k => (k === "E" && ativo && ciclo > .3 && ciclo < .5) ? 1 : 0, false);
    BASE.forEach((k, i) => { let [x, y] = posTecla(k, 260, 420, 116); if (i === 2 && saiu) { const [ex, ey] = posTecla("E", 260, 420, 116), u = Math.sin(Math.PI * ciclo / .7); x = lerp(x, ex, u); y = lerp(y, ey, u); } if (i === 6 && ativo && ciclo >= .7) { const [nx, ny] = posTecla("N", 260, 420, 116), u = Math.sin(Math.PI * (ciclo - .7) / .7); x = lerp(x, nx, u); y = lerp(y, ny, u); } dancarino(x, y - 16, .95, CORES[i], t, i, 0); });
    tela();
    palavraMascara("SAI E VOLTA PARA A MARCA", 960, 180, seg(t, tVo - .2, tVo + .4), 70, "cada dedo, sempre");
    pilula("a regra do baile", 960, 180, seg(t, tRe - .1, tRe + .3) * (1 - seg(t, tVo - .5, tVo - .2)), YEL, 44);
    if (t > tSe) visto(1640, 300, 40, seg(t, tSe, tSe + .3));
    lara(140, 900, .42, [[INI[6], "explicando"], [tSe - .05, "feliz"]], t);
  } };

/* ================= cena 7 — O RISQUINHO DO F E DO J ================= */
CENAS[7] = { chip: "O RISQUINHO",
  sons() { return [[wt(7, "olhar"), "misterio"], [wt(7, "risquinho"), "ding"], [wt(7, "sente"), "pop"], [wt(7, "encaixa"), "carimbo"], [wt(7, "dancar"), "festa"]]; },
  draw(t) {
    const tOl = wt(7, "olhar"), tRi = wt(7, "risquinho"), tSe = wt(7, "sente"), tEn = wt(7, "encaixa"), tDa = wt(7, "dancar");
    const cam = camAt(t, [[INI[7], 960, 560, 1], [tRi - .3, 960, 560, 1], [tRi + .1, 960, 500, 1.4], [tEn, 960, 560, 1], [FIMC[7], 960, 560, 1.02]]);
    salao(t, cam);
    teclado(260, 420, 116, k => (k === "F" || k === "J") ? seg(t, tRi - .2, tRi + .3) : 0, null, t > tRi - .2);
    const [fx, fy] = posTecla("F", 260, 420, 116), [jx, jy] = posTecla("J", 260, 420, 116);
    holofote(fx, fy, 110, seg(t, tRi - .2, tRi + .2) * (1 - seg(t, tEn - .2, tEn)) * .35); holofote(jx, jy, 110, 0);
    const kz = surge(t, tSe, tEn + .8); if (kz > 0) cartaoBranco(1480, 300, 420, 260, kz, -.02, () => { txt("de lado:", 0, -90, 30, 800, "#475569"); g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -20, 300, 80, 12); g.fill(); g.stroke(); g.fillStyle = NAVY; rr(-30, -36, 60, 18, 8); g.fill(); txt("alto-relevo", 0, 100, 30, 900, "#7c3aed"); });
    const enc = eio(seg(t, tEn - .3, tEn + .3)); BASE.forEach((k, i) => { const [x, y] = posTecla(k, 260, 420, 116); dancarino(x, y - 16 - 30 * Math.sin(Math.PI * enc), .95, CORES[i], t, i, 0); });
    tela();
    palavra("SEM OLHAR!", 960, 180, seg(t, tDa - .1, tDa + .3), 70);
    pilula("como achar a marca sem olhar?", 960, 180, seg(t, tOl - .2, tOl + .2) * (1 - seg(t, tRi - .3, tRi)), "#fff", 40, NAVY);
    lara(140, 900, .42, [[INI[7], "curiosa"], [tRi - .05, "surpresa"], [tDa - .05, "feliz"]], t);
  } };

/* ================= cena 8 — ABNT2 ================= */
CENAS[8] = { chip: "ABNT2",
  sons() { return [[wt(8, "ABNT2"), "ding"], [wt(8, "Associacao"), "pop"], [wt(8, "normas", 1), "pop"], [wt(8, "C"), "ding"]]; },
  draw(t) {
    const tAb = wt(8, "ABNT2"), tAs = wt(8, "Associacao"), tNo = wt(8, "normas", 1), tCc = wt(8, "C");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const kp = surge(t, Math.min(tAs - .2, tAb + .4), tCc - .2); cartaoBranco(960, 520, 1300, 300, kp, -.01, () => { const L = [["A", "Associação"], ["B", "Brasileira"], ["N", "de Normas"], ["T", "Técnicas"]]; L.forEach(([l, p], i) => { const x = -480 + i * 320, k = seg(t, tAs - .1 + i * .3, tAs + .2 + i * .3); g.save(); g.globalAlpha *= .25 + .75 * k; txt(l, x, -40, 110, 900, "#7c3aed"); txt(p, x, 80, 34, 900, NAVY); g.restore(); }); });
    const kc = seg(t, tCc - .3, tCc + .2); if (kc > 0) { teclado(500, 420, 80, k => (k === "Ç") ? .6 + .4 * Math.sin(t * 6) : (k === "L" ? .3 : 0), null, false); const [x, y] = posTecla("Ç", 500, 420, 80); brilho(x, y, 90, kc, t); }
    tela();
    palavraMascara("ABNT2", 960, 180, seg(t, tAb - .1, tAb + .5), 100, "o teclado brasileiro");
    pilula("cria as normas dos produtos no Brasil", 960, 760, seg(t, tNo - .1, tNo + .3) * (1 - seg(t, tCc - .4, tCc - .1)), YEL, 38);
    pilula("por isso tem a tecla Ç, ao lado do L", 960, 820, seg(t, tCc - .1, tCc + .3), YEL, 40);
    virado(1790, () => caua(1790, 900, .42, [[INI[8], "explicando"], [tCc - .05, "feliz"]], t));
  } };

/* ================= cena 9 — O ACENTO EM DOIS TEMPOS ================= */
function teclaGrande(rot, x, y, k, ap, cor) { if (k <= 0) return; g.save(); g.translate(x, y + 14 * ap); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = "#94a3b8"; rr(-80, -66, 160, 150, 20); g.fill(); g.fillStyle = cor || "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-80, -80, 160, 150, 20); g.fill(); g.stroke(); txtFit(rot, 0, -6, 140, 84, 900, NAVY); g.restore(); }
CENAS[9] = { chip: "ACENTO",
  sons() { return [[wt(9, "dois"), "pop"], [wt(9, "primeiro"), "tec"], [wt(9, "letra"), "tec"], [wt(9, "agudo"), "pop"], [wt(9, "cafe"), "ding"], [wt(9, "til"), "pop"], [wt(9, "mae"), "ding"]]; },
  draw(t) {
    const tDo = wt(9, "dois"), tPr = wt(9, "primeiro"), tLe = wt(9, "letra"), tAg = wt(9, "agudo"), tCf = wt(9, "cafe"), tVo = wt(9, "vogal"), tTi = wt(9, "til"), tMa = wt(9, "mae"), tV2 = wt(9, "vogal", 1);
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const fase = t < tTi ? 0 : 1, sinal = fase ? "~" : "´";
    teclaGrande(sinal, 620, 470, seg(t, tPr - .2, tPr + .2), pisca(t, tPr, tPr + .3) + pisca(t, tAg, tAg + .3) + pisca(t, tTi, tTi + .3)); txt("1", 620, 330, 50, 900, "#7c3aed");
    const qv = fase ? tV2 : tVo, iv = t < qv ? -1 : Math.min(fase ? 1 : 4, Math.floor((t - qv) / .25)); teclaGrande(iv < 0 ? (fase ? "A" : "E") : (fase ? ["A", "O"] : ["A", "E", "I", "O", "U"])[iv], 1000, 470, seg(t, tLe - .2, tLe + .2), pisca(t, tLe, tLe + .3) + pisca(t, tCf, tCf + .3) + pisca(t, tMa, tMa + .3)); txt("2", 1000, 330, 50, 900, "#7c3aed");
    txt("=", 1190, 470, 90, 900, NAVY);
    const vs = fase ? ["ã", "õ"] : ["á", "é", "í", "ó", "ú"], q0 = fase ? tV2 : tVo; const kv = seg(t, q0 - .1, q0 + .3); if (kv > 0) vs.forEach((v, i) => { const k = seg(t, q0 + i * .25, q0 + .2 + i * .25); g.save(); g.globalAlpha *= k; txt(v, 1310 + i * 96, 470, 90, 900, "#15803d"); g.restore(); });
    const kc = surge(t, tCf - .1, tTi); if (kc > 0) cartaoBranco(800, 760, 420, 130, kc, -.02, () => txt("café", 0, 0, 64, 900, NAVY));
    const km = surge(t, tMa - .1); if (km > 0) cartaoBranco(800, 760, 420, 130, km, .02, () => txt("mãe · pão", 0, 0, 56, 900, NAVY));
    tela();
    palavraMascara("UM PASSO EM DOIS TEMPOS", 960, 180, seg(t, tDo - .1, tDo + .5), 68, "primeiro o acento, depois a letra");
    lara(140, 900, .42, [[INI[9], "explicando"], [tMa - .05, "feliz"]], t);
  } };

/* ================= cena 10 — COM O SHIFT ================= */
CENAS[10] = { chip: "COM O SHIFT",
  sons() { return [[wt(10, "Shift"), "pop"], [wt(10, "circunflexo"), "ding"], [wt(10, "voce"), "pop"], [wt(10, "virado"), "ding"], [wt(10, "escola"), "pop"], [wt(10, "interrogacao"), "ding"]]; },
  draw(t) {
    const tSh = wt(10, "Shift"), tCi = wt(10, "circunflexo"), tVc = wt(10, "voce"), tVi = wt(10, "virado"), tEs = wt(10, "escola"), tBa = wt(10, "barra"), tIn = wt(10, "interrogacao");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const etapa3 = t < tVi ? 0 : t < tBa ? 1 : 2, tecla2 = ["~", "´", "/"][etapa3], res = ["^", "`", "?"][etapa3];
    teclaGrande("Shift", 560, 470, seg(t, tSh - .2, tSh + .2), pisca(t, tCi - .3, tCi) + pisca(t, tVi - .3, tVi) + pisca(t, tBa - .3, tBa), "#fef9c3"); txt("+", 740, 470, 80, 900, NAVY);
    teclaGrande(tecla2, 920, 470, seg(t, tSh, tSh + .3), 0); txt("=", 1100, 470, 80, 900, NAVY); teclaGrande(res, 1280, 470, seg(t, tCi - .2, tCi + .2), 0, "#dcfce7");
    const exemplos = [["você · avô  →  â ê ô", tVc, tVi], ["vou à escola", tEs, tBa], ["tudo bem?", tIn, FIMC[10] + 1]];
    exemplos.forEach(([s2, q, f]) => { const k = surge(t, q - .1, f); if (k > 0) cartaoBranco(960, 760, 760, 140, k, -.01, () => txtFit(s2, 0, 0, 700, 56, 900, NAVY)); });
    tela();
    palavraMascara("SHIFT", 960, 180, seg(t, tSh - .1, tSh + .5) * (1 - seg(t, tCi - .4, tCi - .1)), 96, "o passo muda");
    pilula(["acento circunflexo: o chapeuzinho", "acento virado para o outro lado: a crase", "a interrogação"][etapa3], 960, 180, seg(t, tCi - .1, tCi + .3), YEL, 40);
    virado(1790, () => caua(1790, 900, .42, [[INI[10], "curiosa"], [tEs - .05, "explicando"], [tIn - .05, "feliz"]], t));
  } };

/* ================= cena 11 — CEDILHA E PONTUAÇÃO ================= */
CENAS[11] = { chip: "CEDILHA E PONTUAÇÃO",
  sons() { return [[wt(11, "cedilha"), "ding"], [wt(11, "maca"), "pop"], [wt(11, "pontuacao"), "ding"], [wt(11, "ponto"), "pop"], [wt(11, "virgula"), "pop"], [wt(11, "interrogacao"), "pop"], [wt(11, "exclamacao"), "pop"]]; },
  draw(t) {
    const tCe = wt(11, "cedilha"), tMa = wt(11, "maca"), tPn = wt(11, "pontuacao"), q = [wt(11, "ponto"), wt(11, "virgula"), wt(11, "interrogacao"), wt(11, "exclamacao")];
    const cam = camAt(t, [[INI[11], 960, 540, 1], [FIMC[11], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const kc = surge(t, tCe, tPn); if (kc > 0) { teclaGrande("Ç", 700, 520, kc, 0); cartaoBranco(1200, 520, 420, 200, seg(t, tMa - .1, tMa + .3), .02, () => { txt("maçã", 0, -20, 80, 900, NAVY); txt("ç = som de s", 0, 60, 30, 800, "#7c3aed"); }); }
    [[".", "ponto final"], [",", "vírgula"], ["?", "interrogação"], ["!", "exclamação"]].forEach(([s2, n], i) => { const k = seg(t, q[i] - .2, q[i] + .2); if (k > 0) cartaoBranco(390 + i * 380, 560, 320, 280, k, i % 2 ? .02 : -.02, () => { txt(s2, 0, -30, 130, 900, "#7c3aed"); txt(n, 0, 100, 30, 900, NAVY); }); });
    tela();
    palavraMascara("CEDILHA", 960, 180, seg(t, tCe - .1, tCe + .5) * (1 - seg(t, tPn - .4, tPn - .1)), 96, "o sinal embaixo do c");
    palavraMascara("PONTUAÇÃO", 960, 180, seg(t, tPn - .1, tPn + .5), 90, "organiza a frase");
    lara(140, 900, .42, [[INI[11], "explicando"], [tPn - .05, "animada"]], t);
  } };

/* ================= cena 12 — MAIÚSCULA E CAPS LOCK ================= */
CENAS[12] = { chip: "MAIÚSCULA",
  sons() { return [[wt(12, "Shift"), "tec"], [wt(12, "letra", 1), "tec"], [wt(12, "Caps"), "click"], [wt(12, "trava"), "pop"], [wt(12, "desligue"), "click"]]; },
  draw(t) {
    const tSh = wt(12, "Shift"), tL2 = wt(12, "letra", 1), tCa = wt(12, "Caps"), tTr = wt(12, "trava"), tDe = wt(12, "desligue");
    const cam = camAt(t, [[INI[12], 960, 540, 1], [FIMC[12], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const k1 = surge(t, tSh, tCa); if (k1 > 0) { teclaGrande("Shift", 640, 470, k1, pisca(t, tSh, tCa - .3), "#fef9c3"); txt("+", 820, 470, 80, 900, NAVY); teclaGrande("L", 1000, 470, k1, pisca(t, tL2, tL2 + .3)); txt("=", 1180, 470, 80, 900, NAVY); if (t > tL2) txt("L", 1340, 470, 120, 900, "#15803d"); }
    const k2 = seg(t, tCa - .2, tCa + .2); if (k2 > 0) { const luz = t > tCa && t < tDe; teclaGrande("Caps Lock", 760, 470, k2, 0); g.fillStyle = luz ? "#22c55e" : "#cbd5e1"; g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.arc(820, 420, 12, 0, 7); g.fill(); g.stroke();
      const n = Math.floor(seg(t, tTr - .2, tDe) * 9); txt(luz ? "OLÁ, TURMA".slice(0, n) : t > tDe ? "olá" : "", 1240, 470, 70, 900, luz ? "#991b1b" : "#15803d"); }
    tela();
    pilula("segure o Shift com uma mão e aperte a letra com a outra", 960, 180, seg(t, tSh - .1, tSh + .3) * (1 - seg(t, tCa - .3, tCa)), YEL, 34);
    palavraMascara("CAPS LOCK", 960, 180, seg(t, tCa - .1, tCa + .5) * (1 - seg(t, tDe - .4, tDe - .1)), 90, "trava as maiúsculas");
    pilula("e desligue depois!", 960, 180, seg(t, tDe - .1, tDe + .3), "#fee2e2", 44, "#991b1b");
    virado(1790, () => caua(1790, 900, .42, [[INI[12], "explicando"], [tDe - .05, "feliz"]], t));
  } };

/* ================= cena 13 — VITÓRIA: A INSCRIÇÃO CERTA ================= */
CENAS[13] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[13] + .05, "whoosh"], [wt(13, "base"), "pop"], [wt(13, "risquinhos"), "ding"], [wt(13, "Shift"), "tec"], [wt(13, "acento"), "tec"], [wt(13, "C"), "tec"], [wt(13, "til"), "tec"], [wt(13, "enviado"), "carimbo"], [wt(13, "cumprida"), "festa"]]; },
  draw(t) {
    const tBa = wt(13, "base"), tRi = wt(13, "risquinhos"), tSh = wt(13, "Shift"), tAc = wt(13, "acento"), tCc = wt(13, "C"), tTi = wt(13, "til"), tEn = wt(13, "enviado"), tCu = wt(13, "cumprida");
    const cam = camAt(t, [[INI[13], 960, 540, 1], [FIMC[13], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const nome = t > tSh ? "Lara" : "", msg = "é a minha inscrição!".slice(0, Math.floor(seg(t, tAc, tTi + .5) * 20));
    formulario(1180, 520, .9, nome, msg, t > tEn ? 1 : 0, t);
    relogio(1700, 190, 60, t, false);
    teclado(160, 680, 56, k => (k === "Shift" && pisca(t, tSh, tAc)) || (k === "´" && pisca(t, tAc, tCc)) || (k === "Ç" && pisca(t, tCc, tTi)) || (k === "~" && pisca(t, tTi, tEn)) ? 1 : (BASE.includes(k) ? seg(t, tBa - .2, tBa + .3) * .5 : 0), null, t > tRi - .2);
    if (t > tEn) visto(1430, 700, 40, seg(t, tEn, tEn + .3));
    BASE.forEach((k, i) => { const [x, y] = posTecla(k, 160, 680, 56); dancarino(x, y - 8, .46, CORES[i], t, i, t > tCu ? Math.abs(Math.sin(t * 5 + i)) : 0); });
    lara(1700, 900, .5, [[INI[13], "foco"], [tEn - .05, "feliz"], [tCu - .05, "orgulhosa"]], t);
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 180, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 14 — ONDE EU USO ISSO? ================= */
CENAS[14] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "provas"), "pop"], [wt(14, "cadastros"), "pop"], [wt(14, "profissoes"), "pop"], [wt(14, "exigido"), "ding"]]; },
  draw(t) {
    const tPv = wt(14, "provas"), tCd = wt(14, "cadastros"), tPf = wt(14, "profissoes"), tSe = wt(14, "secretaria");
    const cam = camAt(t, [[INI[14], 960, 540, 1.04], [tPv - .3, 600, 520, 1.06], [tCd - 1, 620, 520, 1.06], [tCd - .3, 960, 520, 1.06], [tPf - 1, 980, 520, 1.06], [tPf - .3, 1320, 520, 1.06], [FIMC[14] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    cartaoBranco(480, 480, 440, 560, seg(t, tPv - .1, tPv + .4), -.02, () => { txt("💻 prova no computador", 0, -230, 28, 900, NAVY); g.fillStyle = "#e2e8f0"; rr(-170, -170, 340, 220, 12); g.fill(); for (let i = 0; i < 5; i++) { g.fillStyle = "#94a3b8"; g.fillRect(-150, -150 + i * 40, 300 - (i % 2) * 60, 14); } txt("termina antes", 0, 120, 34, 900, VERDE); txt("e erra menos", 0, 170, 30, 800, NAVY); });
    cartaoBranco(960, 480, 440, 560, seg(t, tCd - .1, tCd + .4), .02, () => { txt("📝 cadastro", 0, -230, 30, 900, NAVY); g.strokeStyle = "#94a3b8"; g.lineWidth = 3; rr(-170, -160, 340, 70, 8); g.stroke(); txt("Ana Lúcia Conceição", 0, -125, 26, 800, NAVY); txt("acento e maiúscula", 0, 30, 30, 900, "#7c3aed"); visto(0, 120, 36, seg(t, tCd + .5, tCd + .8)); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tPf - .1, tPf + .4), -.02, () => { txt("💼 profissões", 0, -230, 30, 900, NAVY); ["secretária", "atendente", "programadora", "jornalista"].forEach((s2, i) => { const on = pisca(t, tSe + i * .45, tSe + .45 + i * .45); pilula(s2, 0, -130 + i * 90, 1, on > .5 ? YEL : "#ede9fe", 30, NAVY); }); });
    tela();
    virado(1760, () => lara(1760, 900, .4, [[INI[14], "animada"], [tCd - .05, "curiosa"], [tPf - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[14] + .1, INI[14] + .5) * (1 - seg(t, tPv - .4, tPv)), 76);
  } };

/* ================= cena 15 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 7 é clicado, os oito dançarinos atravessam a tela num trenzinho levando a
   faixa "MISSÃO 7 ✓", e a Lara e o Cauã correm e batem as mãos. Som de fechamento: "fecho". */
CENAS[15] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[15] + .1, "whoosh"], [wt(15, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .8, "festa"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(15, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[15], 960, 560, .95], [FIM, 960, 580, 1]]);
    salao(t, cam);
    tela();
    const ka = seg(t, v + .8, v + 3); if (ka > 0 && ka < 1) { const x0 = lerp(-500, 2500, eio(ka)); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x0 - 170, 690, 340, 76, 16); g.fill(); g.stroke(); txt("MISSÃO 7 ✓", x0, 730, 38, 900, NAVY); for (let i = 0; i < 8; i++) dancarino(x0 - 230 - i * 70, 750 + Math.sin(t * 8 + i) * 6, 1, CORES[i], t, i, Math.abs(Math.sin(t * 8 + i)) * .4); }
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    lara(lerp(560, 840, corre), 880 - pulo, .62, [[INI[15], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1360, 1080, corre), () => caua(lerp(1360, 1080, corre), 880 - pulo, .6, [[INI[15], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[15] + .1, INI[15] + .5), 70);
    const kf = eout(seg(t, INI[15] + .3, INI[15] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 7", 960, 560, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };

/* transições do próprio meio em toda troca de cenário, em rodízio (regra 33) */
comTransicoes(CENAS, { 1: "cortina", 4: "iris", 8: "wipe", 13: "cortina", 14: "iris", 15: "wipe" });
iniciarVideo(CENAS);
