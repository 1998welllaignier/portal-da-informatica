/* ============================================================================
   6º ano · Missão 8 · ATALHOS: AS PASSAGENS SECRETAS DO TECLADO! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: o programa vira uma mansão antiga. Pelo menu, a gente anda por corredores abrindo porta por
   porta; o atalho é a passagem secreta atrás da estante, que abre quando você segura a alavanca (Ctrl, Alt ou
   Windows) e puxa o livro certo (a segunda tecla); a área de transferência é o cofre escondido na parede.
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
/** tecla grande; ap 0..1 afunda */
function tecla(rot, x, y, w, k, ap, cor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y + 12 * (ap || 0)); g.scale(z, z); g.fillStyle = "#94a3b8"; rr(-w / 2, -56, w, 130, 18); g.fill(); g.fillStyle = cor || "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-w / 2, -70, w, 130, 18); g.fill(); g.stroke(); txtFit(rot, 0, -6, w - 24, 62, 900, NAVY); g.restore(); }
/** atalho grande: "Ctrl" + "C"; ap afunda as duas teclas */
function atalho(a, b, x, y, k, ap, wA) { tecla(a, x - (wA || 200) / 2 - 70, y, wA || 200, k, ap, "#fef9c3"); if (k > 0) { g.save(); g.globalAlpha *= cl(k); txt("+", x, y - 6, 70, 900, NAVY); g.restore(); } tecla(b, x + 120, y, 130, k, ap); }

/* ---------------- a mansão e as janelas do computador ---------------- */
function mansao(t, cam) {
  fundoCor("#3b0764", "#1e1b4b");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  for (let i = 0; i < 7; i++) { const x = -300 + i * 420; g.fillStyle = "#4c1d95"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x, 220, 240, 460, [120, 120, 0, 0]); g.fill(); g.stroke(); g.fillStyle = "#7c2d12"; rr(x + 30, 300, 180, 380, [90, 90, 0, 0]); g.fill(); g.stroke(); g.fillStyle = "#fbbf24"; g.beginPath(); g.arc(x + 180, 500, 10, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#7c2d12"; g.fillRect(-2000, 760, 6000, 1400); g.fillStyle = "#991b1b"; g.fillRect(-2000, 800, 6000, 60);
  for (let i = 0; i < 4; i++) { const x = 200 + i * 520, f = .6 + .4 * Math.sin(t * 8 + i); g.fillStyle = "#fde68a"; g.fillRect(x - 6, 300, 12, 60); g.fillStyle = `rgba(253,186,116,${f})`; g.beginPath(); g.ellipse(x, 290, 10, 18, 0, 0, 7); g.fill(); g.save(); g.globalAlpha = .12 * f; g.fillStyle = "#fde68a"; g.beginPath(); g.arc(x, 300, 140, 0, 7); g.fill(); g.restore(); }
}
/** estante que gira (abre 0..1) revelando a passagem */
function estante(x, y, s, abre, t) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#0f172a"; rr(-160, -320, 320, 640, 12); g.fill(); if (abre > 0) { g.save(); g.globalAlpha = abre; const gr = g.createLinearGradient(0, -300, 0, 300); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#f59e0b"); g.fillStyle = gr; g.fillRect(-150, -310, 300, 620); g.restore(); }
  g.save(); g.scale(Math.cos(abre * 1.4), 1); g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-160, -320, 320, 640, 12); g.fill(); g.stroke();
  for (let r = 0; r < 4; r++) { g.fillStyle = "#78350f"; g.fillRect(-150, -300 + r * 155 + 120, 300, 16); for (let b = 0; b < 7; b++) { g.fillStyle = ["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316", "#14b8a6"][(b + r) % 7]; g.fillRect(-140 + b * 40, -300 + r * 155 + 20, 32, 100); } } g.restore(); g.restore(); }
function janelaTexto(x, y, w, h, titulo, linhas, opts) { opts = opts || {}; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - w / 2, y - h / 2, w, h, 14); g.fill(); g.stroke(); g.fillStyle = opts.cor || "#e2e8f0"; rr(x - w / 2, y - h / 2, w, 52, [14, 14, 0, 0]); g.fill();
  tz(titulo, x - w / 2 + 20, y - h / 2 + 27, 24, 900, NAVY, "left"); g.lineWidth = 3; const bx = x + w / 2 - 110; g.beginPath(); g.moveTo(bx - 10, y - h / 2 + 28); g.lineTo(bx + 10, y - h / 2 + 28); g.stroke(); g.strokeRect(bx + 30, y - h / 2 + 18, 18, 18); g.beginPath(); g.moveTo(bx + 70, y - h / 2 + 18); g.lineTo(bx + 88, y - h / 2 + 36); g.moveTo(bx + 88, y - h / 2 + 18); g.lineTo(bx + 70, y - h / 2 + 36); g.stroke();
  linhas.forEach((L, i) => { if (!L) return; const [frac, sel, alpha, cor] = L; const yy = y - h / 2 + 90 + i * 40, ww = (w - 60) * frac; g.save(); g.globalAlpha *= alpha == null ? 1 : alpha; if (sel > 0) { g.fillStyle = `rgba(59,130,246,${.45 * sel})`; g.fillRect(x - w / 2 + 26, yy - 14, ww + 8, 30); } g.fillStyle = cor || "#94a3b8"; rr(x - w / 2 + 30, yy - 6, ww, 14, 7); g.fill(); g.restore(); }); }
const PAR = [1, .92, .97, .7];   /* um parágrafo: 4 linhas */

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.6, "misterio"], [wt(0, "passagens") - .2, "zum"], [wt(0, "teclado"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .9], [FIMC[0], 960, 540, .96, "out"]]);
    mansao(t, cam); estante(960, 610, .75, .5 + .5 * Math.sin(t * 1.5), t);
    tela();
    letraJanela("ATALHOS", 960, 250, 170, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde68a"); gr.addColorStop(1, "#fb923c"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c2.fillStyle = "#fde047"; c2.globalAlpha = .4 + .6 * Math.abs(Math.sin(tt * 3 + i)); c2.fillRect(i * w / 9 + 6, h * .6, w / 9 - 12, h * .25); } c2.globalAlpha = 1; }, t);
    palavraMascara("AS PASSAGENS SECRETAS DO TECLADO!", 960, 420, seg(t, wt(0, "passagens") - .3, wt(0, "passagens") + .4), 54);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 820, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 864, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — LETRA POR LETRA (e o apagão) ================= */
CENAS[1] = { chip: "O TRABALHO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "digitando"), "tec"], [wt(1, "letra"), "tec"], [wt(1, "errada"), "click"], [wt(1, "apagou"), "glitch"], [wt(1, "agora"), "alerta"]]; },
  draw(t) {
    const tDi = wt(1, "digitando"), tLe = wt(1, "letra"), tEr = wt(1, "errada"), tAp = wt(1, "apagou"), tAg = wt(1, "agora");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tAp - .2, 1300, 460, 1.2], [tAg - .2, 430, 640, 2.1], [FIMC[1], 430, 640, 2.12]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    g.save(); g.globalAlpha *= 1 - seg(t, tAg - .4, tAg - .1);
    janelaTexto(760, 420, 600, 400, "pesquisa", [[1], [.92], [.97], [.7], null, [.9], [.8]]);
    const dig = seg(t, tDi, tEr), some = seg(t, tAp, tAp + .25);
    janelaTexto(1360, 420, 560, 400, "trabalho", [[1, 0, 1 - some, "#c4b5fd"], [.95, 0, 1 - some, "#c4b5fd"], [.6, 0, 1 - some, "#c4b5fd"], null, [.9 * dig], [.4 * seg(dig, .5, 1)]], { cor: "#dbeafe" });
    g.restore();
    if (t > tAp && t < tAp + .3) glitch(t, tAp, .25, .5);
    caua(430, 880, .62, [[INI[1], "foco"], [tLe - .05, "triste"], [tAp - .05, "assustada"]], t);
    tela();
    pilula("letra por letra…", 1360, 700, seg(t, tLe - .1, tLe + .3) * (1 - seg(t, tEr - .3, tEr)), "#fff", 38, NAVY);
    pilula("um parágrafo sumiu!", 1360, 190, seg(t, tAp, tAp + .3), "#fecaca", 40, "#991b1b");
  } };

/* ================= cena 2 — O ATALHO É A PASSAGEM SECRETA ================= */
CENAS[2] = { chip: "ATALHO",
  sons() { return [[wt(2, "sorriu"), "pop"], [wt(2, "atalho"), "ding"], [wt(2, "menu"), "whoosh"], [wt(2, "porta"), "tique"], [wt(2, "secreta"), "zum"]]; },
  draw(t) {
    const tSo = wt(2, "sorriu"), tAt = wt(2, "atalho", 1), tMe = wt(2, "menu"), tMa = wt(2, "mansao"), tPo = wt(2, "porta"), tSe = wt(2, "secreta");
    const cam = camAt(t, [[INI[2], 430, 640, 2.12], [tSo + .2, 960, 540, 1], [tMa - .2, 960, 540, 1], [tPo, 1300, 520, 1.05], [tSe - .4, 960, 520, 1.02], [FIMC[2], 960, 520, 1.05]]);
    if (t < tMa - .3) { telaGrandeFundo(t, cam, "#ede9fe"); caua(430, 880, .62, [[INI[2], "assustada"], [tSo, "curiosa"]], t); const kl = seg(t, tSo - .4, tSo + .2); virado(lerp(1950, 1450, eout(kl)), () => lara(lerp(1950, 1450, eout(kl)), 880, .62, [[INI[2], "feliz"], [tAt - .05, "explicando"]], t, kl < 1 ? 1 : 0)); if (t > tSo) { g.save(); g.translate(1450, 420 - 8 * Math.sin(t * 4)); emoji("💡", 0, 0, 80); g.restore(); } }
    else { mansao(t, cam); const portas = seg(t, tPo - .2, tSe - .3); for (let i = 0; i < 5; i++) { const k = pisca(t, tPo - .2 + i * .25, tPo + .05 + i * .25); if (k > 0) brilho(-180 + i * 420, 500, 160, k, t); }
      estante(960, 470, 1, seg(t, tSe - .2, tSe + .5), t); }
    riscosVelocidade(960, 540, Math.PI / 2, seg(t, tMa - .5, tMa - .3) * (1 - seg(t, tMa - .2, tMa)), t);
    tela();
    palavraMascara("ATALHO", 960, 180, seg(t, tAt - .1, tAt + .5) * (1 - seg(t, tMa - .5, tMa - .2)), 96, "teclas juntas, sem procurar no menu");
    pilula("pelo menu: porta por porta…", 960, 180, seg(t, tPo - .3, tPo + .1) * (1 - seg(t, tSe - .4, tSe - .1)), "#fff", 40, NAVY);
    pilula("o atalho é a passagem secreta!", 960, 180, seg(t, tSe - .1, tSe + .3), YEL, 44);
  } };

/* ================= cena 3 — SEGURE A ALAVANCA, PUXE O LIVRO ================= */
CENAS[3] = { chip: "COMO FAZER",
  sons() { return [[wt(3, "segure"), "pop"], [wt(3, "Control"), "tec"], [wt(3, "Alt"), "tec"], [wt(3, "Windows"), "tec"], [wt(3, "aperte"), "tec"], [wt(3, "segunda"), "zum"]]; },
  draw(t) {
    const tSg = wt(3, "segure"), tCt = wt(3, "Control"), tCq = wt(3, "controle"), tAl = wt(3, "Alt"), tWi = wt(3, "Windows"), tSo = wt(3, "soltar"), tAp = wt(3, "aperte"), tSe = wt(3, "segunda");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [FIMC[3], 960, 540, 1.03]]);
    mansao(t, cam);
    tecla("Ctrl", 560, 520, 200, seg(t, tCt - .2, tCt + .2), seg(t, tSo - .2, tSo), pisca(t, tCt, tAl) > .5 ? "#fde047" : "#fef9c3"); tecla("Alt", 800, 520, 160, seg(t, tAl - .2, tAl + .2), 0, pisca(t, tAl, tWi) > .5 ? "#fde047" : "#fef9c3"); tecla("Windows", 1090, 520, 290, seg(t, tWi - .2, tWi + .2), 0, pisca(t, tWi, tSo) > .5 ? "#fde047" : "#fef9c3");
    const kb = seg(t, tAp - .2, tAp + .2); if (kb > 0) { tecla("2ª", 1460, 520, 140, kb, pisca(t, tAp + .1, tAp + .4)); estouro(1460, 480, t, tAp + .15); }
    const ks = seg(t, tSo - .2, tSo + .2); if (ks > 0) { g.save(); g.globalAlpha *= ks; txt("segure…", 560, 680, 40, 900, "#fde047"); txt("…e aperte", 1460, 680, 40, 900, "#fde047"); g.restore(); }
    tela();
    pilula("segure a primeira tecla", 960, 180, seg(t, tSg - .1, tSg + .3) * (1 - seg(t, tCq - .3, tCq)), YEL, 44);
    pilula("Ctrl = Control = controle", 960, 180, seg(t, tCq - .1, tCq + .3) * (1 - seg(t, tSe - .3, tSe)), "#fff", 42, NAVY);
    pilula("sem soltar, aperte a segunda", 960, 180, seg(t, tSe - .1, tSe + .3), YEL, 44);
    virado(1790, () => lara(1790, 900, .44, [[INI[3], "explicando"], [tAp - .05, "animada"]], t));
  } };

/* ================= cena 4 — CTRL + Z: DESFAZER ================= */
CENAS[4] = { chip: "CTRL + Z",
  sons() { return [[wt(4, "socorro"), "alerta"], [wt(4, "Z"), "tec"], [wt(4, "desfaz"), "ding"], [wt(4, "volta"), "whoosh"], [wt(4, "voltou"), "festa"]]; },
  draw(t) {
    const tSc = wt(4, "socorro"), tZ = wt(4, "Z"), tDf = wt(4, "desfaz"), tOp = wt(4, "Ops"), tVo = wt(4, "voltou");
    const cam = camAt(t, [[INI[4], 960, 540, 1], [tVo - .1, 960, 560, 1.06], [FIMC[4], 960, 560, 1.08]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const volta = eio(seg(t, tOp, tOp + .8));
    janelaTexto(1300, 540, 620, 420, "trabalho", [[1, 0, volta, "#c4b5fd"], [.95, 0, volta, "#c4b5fd"], [.6, 0, volta, "#c4b5fd"], null, [.9], [.4]], { cor: "#dbeafe" });
    if (volta > 0 && volta < 1) { g.save(); g.strokeStyle = "#fde047"; g.lineWidth = 6; g.setLineDash([12, 10]); g.beginPath(); g.arc(1300, 490, 160, -Math.PI * 2 * volta, 0, true); g.stroke(); g.restore(); }
    atalho("Ctrl", "Z", 560, 470, seg(t, tZ - .3, tZ + .1), pisca(t, tZ, tZ + .4));
    caua(560, 880, .6, [[INI[4], "assustada"], [tZ - .05, "foco"], [tVo - .05, "feliz"]], t);
    tela();
    palavraMascara("DESFAZER", 960, 180, seg(t, tDf - .1, tDf + .5), 96, "Ops, volta!");
    pilula("primeiro, o socorro", 960, 180, seg(t, tSc - .1, tSc + .3) * (1 - seg(t, tDf - .4, tDf - .1)), "#fecaca", 42, "#991b1b");
  } };

/* ================= cena 5 — SELECIONAR E CTRL + A ================= */
CENAS[5] = { chip: "SELECIONAR",
  sons() { return [[wt(5, "selecionar"), "ding"], [wt(5, "azul"), "zum"], [wt(5, "Control"), "tec"], [wt(5, "all"), "pop"]]; },
  draw(t) {
    const tSe = wt(5, "selecionar"), tMa = wt(5, "marcar"), tAz = wt(5, "azul"), tCt = wt(5, "Control"), tTu = wt(5, "tudo"), tAl = wt(5, "all");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const s1 = seg(t, tMa, tAz + .3), s2 = seg(t, tTu - .2, tTu + .3);
    janelaTexto(1250, 550, 860, 440, "pesquisa", [[1, Math.max(s1, s2)], [.92, Math.max(seg(s1, .3, 1), s2)], [.97, s2], [.7, s2], null, [.9, s2], [.8, s2]]);
    if (s1 > 0 && s1 < 1) cursorSeta(lerp(870, 1620, s1), 480 + 40 * seg(s1, .5, 1), 1, 1);
    atalho("Ctrl", "A", 380, 680, seg(t, tCt - .3, tCt + .1), pisca(t, tTu, tTu + .4), 180);
    const ka = seg(t, tAl - .1, tAl + .3); if (ka > 0) termoIngles("all", "tudo", "o A do Ctrl + A", 400, 420, ka);
    tela();
    palavraMascara("SELECIONAR", 960, 160, seg(t, tSe - .1, tSe + .5), 90, "marcar o texto: fica pintado de azul");
    virado(1790, () => lara(1790, 900, .4, [[INI[5], "explicando"], [tTu - .05, "animada"]], t));
  } };

/* ================= cena 6 — CTRL + C, CTRL + V ================= */
CENAS[6] = { chip: "COPIAR E COLAR",
  sons() { return [[wt(6, "copia"), "tec"], [wt(6, "cola"), "tec"], [wt(6, "lado"), "ding"], [wt(6, "Colar"), "pop"]]; },
  draw(t) {
    const tCp = wt(6, "copia"), tCo = wt(6, "cola"), tLa = wt(6, "lado"), tCl = wt(6, "Colar");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const voo = eio(seg(t, tCo - .1, tCo + .7));
    janelaTexto(560, 420, 560, 360, "pesquisa", [[1, 1], [.92, 1], [.97, 1], [.7, 1]]);
    janelaTexto(1360, 420, 560, 360, "trabalho", [[.9], [.4], null, voo >= 1 ? [1, 0, 1, "#93c5fd"] : null, voo >= 1 ? [.92, 0, 1, "#93c5fd"] : null, voo >= 1 ? [.97, 0, 1, "#93c5fd"] : null], { cor: "#dbeafe" });
    const kc = seg(t, tCp - .1, tCp + .3); if (kc > 0 && voo < 1) { const x = lerp(560, 1360, voo), y = lerp(420, 470, voo) - Math.sin(Math.PI * voo) * 160; g.save(); g.translate(x, y); brilho(0, 0, 120, .8, t); g.fillStyle = "#dbeafe"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-140, -50, 280, 100, 12); g.fill(); g.stroke(); txt("cópia", 0, 2, 34, 900, "#1d4ed8"); g.restore(); }
    atalho("Ctrl", "C", 520, 760, seg(t, tCp - .3, tCp + .1) * (1 - seg(t, tCo - .3, tCo)), pisca(t, tCp, tCp + .4), 180);
    atalho("Ctrl", "V", 1320, 760, seg(t, tCo - .3, tCo + .1), pisca(t, tCo, tCo + .4), 180);
    const kl = seg(t, tLa - .1, tLa + .3); if (kl > 0) { g.save(); g.globalAlpha *= kl; ["X", "C", "V", "B"].forEach((k, i) => { g.fillStyle = (k === "C" || k === "V") ? "#fde047" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(820 + i * 72, 600, 64, 64, 10); g.fill(); g.stroke(); txt(k, 852 + i * 72, 632, 32, 900, NAVY); }); g.restore(); }
    tela();
    pilula("C de copiar", 520, 190, seg(t, tCp - .1, tCp + .3) * (1 - seg(t, tCo - .3, tCo)), YEL, 42);
    pilula("o V fica ao lado do C", 1320, 190, seg(t, tLa - .1, tLa + .3) * (1 - seg(t, tCl - .3, tCl)), YEL, 42);
    pilula("colar: pôr no lugar escolhido o que foi copiado", 960, 190, seg(t, tCl - .1, tCl + .3), "#fff", 36, NAVY);
  } };

/* ================= cena 7 — A ÁREA DE TRANSFERÊNCIA (o cofre escondido) ================= */
CENAS[7] = { chip: "O COFRE ESCONDIDO",
  sons() { return [[wt(7, "onde"), "misterio"], [wt(7, "area"), "ding"], [wt(7, "escondido"), "zum"], [wt(7, "guarda"), "carimbo"], [wt(7, "colar", 1), "whoosh"]]; },
  draw(t) {
    const tOn = wt(7, "onde"), tAr = wt(7, "area"), tEs = wt(7, "escondido"), tGu = wt(7, "guarda"), tC2 = wt(7, "colar", 1);
    const cam = camAt(t, pullback(tAr - .2, 2, [960, 520, 1.6], [960, 520, 1], INI[7]));
    mansao(t, cam);
    /* o quadro na parede se abre e mostra o cofre */
    const ab = eio(seg(t, tEs - .2, tEs + .5)); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(800, 300, 320, 280, 14); g.fill(); g.stroke(); g.fillStyle = "#64748b"; g.beginPath(); g.arc(960, 440, 60, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.fillRect(940, 430, 40, 20);
    g.save(); g.translate(800, 300); g.scale(Math.cos(ab * 1.4), 1); g.fillStyle = "#b45309"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(0, 0, 320, 280, 14); g.fill(); g.stroke(); g.fillStyle = "#38bdf8"; g.fillRect(24, 24, 272, 232); g.fillStyle = "#16a34a"; g.beginPath(); g.moveTo(24, 256); g.lineTo(140, 120); g.lineTo(296, 256); g.fill(); g.restore();
    const entra = eio(seg(t, tGu - .2, tGu + .6)), sai = eio(seg(t, tC2 - .1, tC2 + .6));
    if (entra > 0 && entra < 1) { g.fillStyle = "#dbeafe"; g.strokeStyle = NAVY; g.lineWidth = 4; const x = lerp(300, 960, entra), y = lerp(700, 440, entra); rr(x - 90, y - 34, 180, 68, 12); g.fill(); g.stroke(); txt("cópia", x, y + 2, 28, 900, "#1d4ed8"); }
    if (sai > 0 && sai < 1) { g.fillStyle = "#dbeafe"; g.strokeStyle = NAVY; g.lineWidth = 4; const x = lerp(960, 1620, sai), y = lerp(440, 700, sai); rr(x - 90, y - 34, 180, 68, 12); g.fill(); g.stroke(); txt("cópia", x, y + 2, 28, 900, "#1d4ed8"); }
    if (entra >= 1 && sai <= 0) { brilho(960, 440, 120, .7, t); emoji("📄", 960, 440, 90); }
    tela();
    palavraMascara("ÁREA DE TRANSFERÊNCIA", 960, 185, seg(t, tAr - .1, tAr + .5), 60, "o lugar escondido onde fica o que foi copiado ou recortado");
    pilula("entre copiar e colar, onde fica?", 960, 170, seg(t, tOn - .1, tOn + .3) * (1 - seg(t, tAr - .4, tAr - .1)), "#fff", 40, NAVY);
    caua(160, 900, .46, [[INI[7], "curiosa"], [tEs - .05, "maravilhada"]], t);
  } };

/* ================= cena 8 — RECORTAR × COPIAR ================= */
CENAS[8] = { chip: "RECORTAR",
  sons() { return [[wt(8, "X"), "tec"], [wt(8, "tesoura"), "rasga"], [wt(8, "Copiar"), "pop"], [wt(8, "V"), "tec"]]; },
  draw(t) {
    const tX = wt(8, "X"), tTe = wt(8, "tesoura"), tRe = wt(8, "Recortar"), tCo = wt(8, "Copiar"), tDo = wt(8, "Os"), tV = wt(8, "V");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    atalho("Ctrl", "X", 960, 230, seg(t, tX - .3, tX + .1) * (1 - seg(t, tCo - .3, tCo)), pisca(t, tX, tX + .4), 180);
    matchCut(t, tTe, { x: 1080, y: 230, w: 130, h: 130, r: 18, cor: "#f8fafc" }, { x: 1440, y: 520, w: 200, h: 200, r: 100, cor: "#fde68a" }, .5, e => txt(e < .5 ? "X" : "✂", 0, 0, 80, 900, NAVY));
    cartaoBranco(520, 540, 640, 380, seg(t, tCo - .1, tCo + .3), -.02, () => { txt("COPIAR", 0, -140, 46, 900, "#1d4ed8"); g.fillStyle = "#94a3b8"; rr(-220, -60, 200, 18, 9); g.fill(); rr(-220, -20, 160, 18, 9); g.fill(); txt("original fica", -120, 60, 28, 800, NAVY); g.fillStyle = "#93c5fd"; rr(40, -60, 200, 18, 9); g.fill(); rr(40, -20, 160, 18, 9); g.fill(); txt("+ uma cópia", 140, 60, 28, 800, "#1d4ed8"); });
    cartaoBranco(1400, 540, 640, 380, seg(t, tRe - .1, tRe + .3), .02, () => { txt("RECORTAR", 0, -140, 46, 900, "#b91c1c"); const u = seg(t, tRe + .2, tRe + 1); g.save(); g.setLineDash([10, 8]); g.strokeStyle = "#94a3b8"; g.lineWidth = 3; rr(-220, -70, 200, 70, 8); g.stroke(); g.restore(); g.fillStyle = "#fca5a5"; rr(lerp(-220, 40, eio(u)), -60, 200, 18, 9); g.fill(); rr(lerp(-220, 40, eio(u)), -20, 160, 18, 9); g.fill(); txt("tira do lugar", -120, 60, 28, 800, NAVY); txt("para colar em outro", 140, 60, 26, 800, "#b91c1c"); });
    pilula("os dois terminam com Ctrl + V", 960, 820, seg(t, tDo - .1, tDo + .3), YEL, 40);
    tela();
    lara(140, 900, .42, [[INI[8], "explicando"], [tDo - .05, "feliz"]], t);
  } };

/* ================= cena 9 — CTRL + S, ALT + TAB, WINDOWS + E ================= */
CENAS[9] = { chip: "MAIS ATALHOS",
  sons() { return [[wt(9, "salva"), "tec"], [wt(9, "Tab"), "tec"], [wt(9, "janela"), "whoosh"], [wt(9, "Windows"), "tec"], [wt(9, "Explorador"), "pop"]]; },
  draw(t) {
    const tSa = wt(9, "salva"), tSv = wt(9, "save"), tTb = wt(9, "Tab"), tTa = wt(9, "tabulacao"), tWi = wt(9, "Windows"), tEx = wt(9, "explorer");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const C = [["Ctrl + S", "salva", "S de save, salvar", tSa, tSv], ["Alt + Tab", "troca de janela", "Tab: tabulação", tTb, tTa], ["Windows + E", "abre o Explorador", "E de explorer, explorador", tWi, tEx]];
    C.forEach(([a, b, c, q, q2], i) => { const on = pisca(t, q, (C[i + 1] || [0, 0, 0, FIMC[9] + 1])[3]); cartaoBranco(400 + i * 560, 560, 500, 420, seg(t, q - .2, q + .2), i % 2 ? .02 : -.02, () => { if (on > 0) brilho(0, 0, 220, on, t);
      txt(a, 0, -130, 52, 900, "#7c3aed"); txt(b, 0, -50, 34, 900, NAVY); const k2 = seg(t, q2 - .7, q2 - .3); g.save(); g.globalAlpha *= .2 + .8 * k2; txtFit(c, 0, 20, 440, 28, 800, "#475569"); g.restore();
      if (i === 1) { const r = (t - q) * 2; [0, 1, 2].forEach(j => { const a2 = r + j * 2.1; g.save(); g.translate(Math.cos(a2) * 90, 120 + Math.sin(a2) * 20); g.fillStyle = ["#dbeafe", "#fef9c3", "#dcfce7"][j]; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-60, -36, 120, 72, 8); g.fill(); g.stroke(); g.restore(); }); }
      if (i === 2) { g.fillStyle = "#fbbf24"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-60, 90, 120, 80, 10); g.fill(); g.stroke(); }
      if (i === 0) { emoji("💾", 0, 120, 80); } }); });
    tela();
    virado(1790, () => caua(1790, 900, .42, [[INI[9], "curiosa"], [tWi - .05, "animada"]], t));
  } };

/* ================= cena 10 — CUIDADO: NO WORD EM PORTUGUÊS ================= */
CENAS[10] = { chip: "CUIDADO NO WORD",
  sons() { return [[wt(10, "Word"), "pop"], [wt(10, "sublinhado"), "alerta"], [wt(10, "Cuidado"), "alerta"], [wt(10, "salvar", 1), "tec"], [wt(10, "selecionar"), "tec"], [wt(10, "Notas"), "ding"]]; },
  draw(t) {
    const tWo = wt(10, "Word"), tCs = wt(10, "Control"), tSu = wt(10, "sublinhado"), tCu = wt(10, "Cuidado"), tS2 = wt(10, "salvar", 1), tSe = wt(10, "selecionar"), tNo = wt(10, "Notas");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [tSu - .1, 1200, 520, 1.2], [tCu - .2, 960, 540, 1], [FIMC[10], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const ks = surge(t, tWo, tCu); if (ks > 0) { g.save(); g.globalAlpha *= ks; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(800, 260, 800, 400, 14); g.fill(); g.stroke(); g.fillStyle = "#2563eb"; rr(800, 260, 800, 52, [14, 14, 0, 0]); g.fill(); tz("Word", 830, 287, 26, 900, "#fff", "left");
      txt("O meu trabalho de pesquisa", 1200, 420, 40, 800, NAVY); if (t > tSu - .1) { g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(940, 448); g.lineTo(1460, 448); g.stroke(); } g.restore();
      atalho("Ctrl", "S", 1200, 770, seg(t, tCs - .3, tCs + .1), pisca(t, tCs, tCs + .4), 160); }
    const kp = seg(t, tCu - .1, tCu + .3); if (kp > 0) cartaoBranco(960, 580, 1300, 420, kp, -.01, () => { txt("⚠️ NO WORD EM PORTUGUÊS", 0, -150, 44, 900, "#991b1b");
      [["salvar", "Ctrl + B", tS2], ["selecionar tudo", "Ctrl + T", tSe], ["Ctrl + S", "sublinha", tCu]].forEach(([a, b, q], i) => { const k = seg(t, q - .1, q + .3); g.save(); g.globalAlpha *= .2 + .8 * k; txt(a, -300, -50 + i * 80, 38, 800, NAVY); txt("=", 0, -50 + i * 80, 38, 900, NAVY); txt(b, 300, -50 + i * 80, 40, 900, "#7c3aed"); g.restore(); });
      const kn = seg(t, tNo - .1, tNo + .3); g.save(); g.globalAlpha *= kn; txt("no Bloco de Notas e no navegador: Ctrl + S salva, Ctrl + A seleciona", 0, 175, 28, 800, "#15803d"); g.restore(); });
    caua(300, 880, .62, [[INI[10], "foco"], [tSu - .05, "surpresa"], [tCu - .05, "preocupada"], [tNo - .05, "feliz"]], t);
    tela();
    balao("?", 460, 300, seg(t, tSu, tSu + .3) * (1 - seg(t, tCu - .3, tCu)), 1);
  } };

/* ================= cena 11 — OS ATALHOS DO MOUSE ================= */
CENAS[11] = { chip: "ATALHOS DO MOUSE",
  sons() { return [[wt(11, "Duplo"), "click"], [wt(11, "triplo"), "click"], [wt(11, "Shift"), "tec"], [wt(11, "rodinha"), "zum"], [wt(11, "zoom"), "ding"]]; },
  draw(t) {
    const tDu = wt(11, "Duplo"), tTr = wt(11, "triplo"), tSh = wt(11, "Shift"), tRo = wt(11, "rodinha"), tZo = wt(11, "zoom");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [FIMC[11], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const fase = t < tTr ? 0 : t < tSh ? 1 : t < tRo ? 2 : 3, z = fase === 3 ? 1 + .25 * Math.sin((t - tRo) * 3) : 1;
    g.save(); g.translate(1180, 480); g.scale(z, z); g.translate(-1180, -480);
    janelaTexto(1180, 480, 860, 440, "pesquisa", [[1, fase === 0 ? 0 : fase >= 1 ? 1 : 0], [.92, fase >= 1 ? 1 : 0], [.97, fase >= 1 ? 1 : 0], [.7, fase >= 1 ? 1 : 0], null, [.9, fase === 2 ? 1 : 0], [.8, fase === 2 ? 1 : 0]]);
    if (fase === 0 && t > tDu) { g.fillStyle = "rgba(59,130,246,.45)"; g.fillRect(780, 556 - 220 + 76 + 40 * 0, 140, 30); }
    g.restore();
    /* o mouse grande, com a rodinha */
    g.save(); g.translate(420, 500); g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-90, -140, 180, 280, 90); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -140); g.lineTo(0, -30); g.stroke(); const cl2 = pisca(t, tDu, tDu + .2) + pisca(t, tDu + .3, tDu + .5) + pisca(t, tTr, tTr + .2) + pisca(t, tTr + .25, tTr + .45) + pisca(t, tTr + .5, tTr + .7); if (cl2 > .5) { g.fillStyle = "#fde047"; rr(-86, -136, 84, 104, [86, 0, 0, 0]); g.fill(); }
    g.fillStyle = fase === 3 ? "#fde047" : "#94a3b8"; rr(-12, -110, 24, 50, 12); g.fill(); g.stroke(); g.restore();
    tela();
    textoNaFala(t, [["duplo clique", tDu], ["·", tTr - .1], ["clique triplo", tTr], ["·", tSh - .1], ["Shift + clique", tSh], ["·", tZo - .1], ["zoom", tZo]], 960, 180, 48);
    virado(1790, () => lara(1790, 900, .42, [[INI[11], "explicando"], [tZo - .05, "animada"]], t));
  } };

/* ================= cena 12 — VITÓRIA: TUDO EM SEGUNDOS ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .05, "whoosh"], [wt(12, "triplo"), "click"], [wt(12, "Control"), "tec"], [wt(12, "Alt"), "tec"], [wt(12, "Control", 1), "tec"], [wt(12, "Control", 2), "tec"], [wt(12, "segundos"), "ding"], [wt(12, "cumprida"), "festa"]]; },
  draw(t) {
    const tTr = wt(12, "triplo"), tC = wt(12, "Control"), tAl = wt(12, "Alt"), tV = wt(12, "Control", 1), tB = wt(12, "Control", 2), tSg = wt(12, "segundos"), tCu = wt(12, "cumprida");
    const cam = camAt(t, [[INI[12], 960, 540, 1], [FIMC[12], 960, 540, 1.02]]);
    mansao(t, cam);
    const seq = [["clique triplo", tTr], ["Ctrl + C", tC], ["Alt + Tab", tAl], ["Ctrl + V", tV], ["Ctrl + B", tB]];
    seq.forEach(([s2, q], i) => { const k = seg(t, q - .1, q + .2), on = pisca(t, q, (seq[i + 1] || [0, tSg])[1]); if (k <= 0) return; g.save(); g.translate(260 + i * 350, 420); g.scale(back(cl(k)) * (on > .5 ? 1.12 : 1), back(cl(k)) * (on > .5 ? 1.12 : 1)); g.fillStyle = on > .5 ? "#fde047" : "#fef9c3"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -60, 300, 120, 20); g.fill(); g.stroke(); txtFit(s2, 0, 2, 270, 40, 900, NAVY); g.restore(); if (i < 4 && t > (seq[i + 1] || [0, 0])[1] - .1) txt("›", 435 + i * 350, 420, 60, 900, "#fde047"); });
    const kc = seg(t, tSg - .1, tSg + .3); if (kc > 0) cartaoBranco(960, 640, 500, 120, kc, -.02, () => { emoji("⏱️", -170, 0, 60); txt("poucos segundos!", 40, 0, 36, 900, "#15803d"); });
    caua(300, 880, .6, [[INI[12], "foco"], [tSg - .05, "animada"], [tCu - .05, "orgulhosa"]], t);
    virado(1650, () => lara(1650, 880, .6, [[INI[12], "animada"], [tSg - .05, "feliz"], [tCu - .05, "orgulhosa"]], t));
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 180, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "celular"), "pop"], [wt(13, "Pix"), "pop"], [wt(13, "rastreio"), "tique"], [wt(13, "apagou"), "alerta"], [wt(13, "salva"), "ding"]]; },
  draw(t) {
    const tCe = wt(13, "celular"), tPi = wt(13, "Pix"), tRa = wt(13, "rastreio"), tAp = wt(13, "apagou"), tSa = wt(13, "salva");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [tCe - .3, 600, 520, 1.06], [tPi - 1, 620, 520, 1.06], [tPi - .3, 960, 520, 1.06], [tAp - 1, 980, 520, 1.06], [tAp - .3, 1320, 520, 1.06], [FIMC[13] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    cartaoBranco(480, 480, 440, 560, seg(t, tCe - .1, tCe + .4), -.02, () => { txt("📱 tocar e segurar", 0, -230, 30, 900, NAVY); g.fillStyle = "#1e293b"; rr(-120, -180, 240, 380, 28); g.fill(); g.fillStyle = "#f8fafc"; g.fillRect(-106, -160, 212, 340); const k = seg(t, tCe + .6, tCe + 1); g.save(); g.globalAlpha *= k; g.fillStyle = "#1e293b"; rr(-90, -60, 180, 56, 12); g.fill(); txt("Copiar · Colar", 0, -32, 22, 900, "#fff"); g.restore(); txt("o mesmo atalho, em botão", 0, 230, 24, 900, "#7c3aed"); });
    cartaoBranco(960, 480, 440, 560, seg(t, tPi - .1, tPi + .4), .02, () => { txt("📋 copiar e colar códigos", 0, -230, 26, 900, NAVY); [["código de pagamento", tPi], ["código de rastreio", tRa]].forEach(([s2, q], i) => { const k = seg(t, q - .1, q + .3); g.save(); g.globalAlpha *= .2 + .8 * k; txt(s2, 0, -120 + i * 150, 28, 800, NAVY); g.fillStyle = "#f1f5f9"; rr(-170, -90 + i * 150, 340, 50, 8); g.fill(); txt(["8F3K-29QX-77PL-4T2M", "AB123456789BR"][i], 0, -64 + i * 150, 24, 900, "#475569"); g.restore(); }); txt("sem erro de digitação", 0, 220, 26, 900, "#15803d"); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tAp - .1, tAp + .4), -.02, () => { txt("🏫 trabalho da escola", 0, -230, 28, 900, NAVY); tecla("Ctrl", -70, -40, 140, 1, pisca(t, tSa, tSa + .4), "#fef9c3"); tecla("Z", 90, -40, 100, 1, pisca(t, tSa, tSa + .4)); txt("salva o dia!", 0, 150, 40, 900, "#15803d"); });
    tela();
    virado(1760, () => caua(1760, 900, .4, [[INI[13], "animada"], [tPi - .05, "curiosa"], [tSa - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[13] + .1, INI[13] + .5) * (1 - seg(t, tCe - .4, tCe)), 76);
  } };

/* ================= cena 14 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 8 é clicado, a estante da mansão gira e revela a faixa "MISSÃO 8 ✓"
   na passagem secreta, e o Cauã e a Lara correm e batem as mãos. Som de fechamento: "fecho". */
CENAS[14] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[14] + .1, "whoosh"], [wt(14, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .9, "zum"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(14, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[14], 960, 560, .95], [FIM, 960, 580, 1]]);
    mansao(t, cam);
    tela();
    const ab = eio(seg(t, v + .9, v + 2)); if (ab > 0) { g.save(); g.translate(960, 640); g.scale(.55, .55); estante(0, 0, 1, ab, t); g.restore(); if (ab > .6) { g.save(); g.globalAlpha = seg(ab, .6, 1); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(830, 600, 260, 76, 16); g.fill(); g.stroke(); txt("MISSÃO 8 ✓", 960, 640, 34, 900, NAVY); g.restore(); } }
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    caua(lerp(480, 760, corre), 880 - pulo, .62, [[INI[14], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1440, 1160, corre), () => lara(lerp(1440, 1160, corre), 880 - pulo, .6, [[INI[14], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 560 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 520);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[14] + .1, INI[14] + .5), 70);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 8", 960, 520, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 520);
  } };

comTransicoes(CENAS, { 1: "cortina", 3: "iris", 4: "wipe", 7: "cortina", 8: "iris", 12: "wipe", 13: "cortina", 14: "iris" });
iniciarVideo(CENAS);
