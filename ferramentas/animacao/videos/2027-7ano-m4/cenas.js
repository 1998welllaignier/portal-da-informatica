/* ============================================================================
   7º ano · Missão 4 · DEPURAR: A CAÇA AOS BUGS! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: a cabeça do robô Parafuso é uma estufa; cada bloco do programa é um canteiro e os bugs são
   besourinhos escondidos nos canteiros. O Caio tem o Álbum dos Bugs, com seis lugares, e o método do detetive.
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
const COR_REP = "#5b80a5", COR_SE = "#5ba55b";

/* ---------------- peças do mundo ---------------- */
/** telinha de saída do robô: linhas que aparecem uma a uma (até n) */
function telinha(x, y, w, linhas, n, ruim) { g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - w / 2, y, w, 40 + linhas.length * 48, 18); g.fill(); g.stroke();
  linhas.forEach((L, i) => { if (i >= n) return; const r = ruim && ruim(i); tz((i + 1) + "  " + L, x - w / 2 + 24, y + 44 + i * 48, 32, 800, r ? "#fca5a5" : "#86efac", "left"); }); }
function besouro(x, y, s, t, ph) { g.save(); g.translate(x + Math.sin(t * 5 + (ph || 0)) * 6, y); g.scale(s, s); g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 26, 32, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -32); g.lineTo(0, 32); g.stroke(); g.fillStyle = NAVY; g.beginPath(); g.arc(0, -36, 12, 0, 7); g.fill();
  g.lineWidth = 3; for (const l of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(l * 22, -12 + i * 14); g.lineTo(l * 40, -18 + i * 16 + Math.sin(t * 12 + i) * 3); g.stroke(); } g.restore(); }
function estufa(t, cam) { telaGrandeFundo(t, cam, "#dcfce7"); g.strokeStyle = "rgba(22,101,52,.18)"; g.lineWidth = 6; for (let x = -400; x < 2400; x += 240) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 120, 1080); g.stroke(); } g.fillStyle = "#86efac"; g.fillRect(-500, 860, 3000, 400); }
/** canteiro = um bloco do programa em cima de uma faixa de terra */
function canteiro(x, y, partes, cor, k, t, luz) { if (k <= 0) return; g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 5; const w = blocoLargura(partes) + 40; rr(x - 20, y + 40, w, 70, 14); g.fill(); g.stroke(); for (let i = 0; i < w / 60; i++) { g.fillStyle = "#22c55e"; g.beginPath(); g.ellipse(x + 10 + i * 60, y + 46, 12, 22, Math.sin(t * 2 + i) * .2, 0, 7); g.fill(); }
  bloco(x, y - 40, partes, k, t, { cor, brilho: luz || 0 }); }
/** o álbum: 6 lugares; preenchidos até n */
function album(x, y, s, n, t, ativa) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-330, -210, 660, 420, 22); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -210); g.lineTo(0, 210); g.stroke(); txt("ÁLBUM DOS BUGS", 0, -180, 30, 900, "#92400e");
  const nomes = ["ordem trocada", "lugar errado", "número errado", "condição trocada", "valor errado", "laço infinito"];
  for (let i = 0; i < 6; i++) { const cx = -220 + (i % 3) * 140 + (i % 3 > 1 ? 0 : 0) + (i >= 3 ? 0 : 0), col = i % 3, row = Math.floor(i / 3), px = (col < 2 ? -230 + col * 150 : 90) + (col === 2 ? 0 : 0), xx = [-230, -80, 160][col] + (col === 2 ? 0 : 0), yy = -70 + row * 170;
    const X = [-235, -95, 95, 235][Math.min(3, col + (col >= 1 ? 1 : 0))] ; const XX = [-240, -100, 100, 240][i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2] ; const fx = [-240, -95, 160][i % 3]; const fy = yy;
    if (i < n) { g.fillStyle = i === ativa ? "#fde047" : "#fff"; rr(fx - 60, fy - 60, 120, 120, 12); g.fill(); g.stroke(); besouro(fx, fy - 6, .9, t, i); txtFit(nomes[i], fx, fy + 78, 136, 23, 900, NAVY); }
    else { g.save(); g.setLineDash([10, 8]); g.strokeStyle = "rgba(146,64,14,.5)"; rr(fx - 60, fy - 60, 120, 120, 12); g.stroke(); g.restore(); txt(String(i + 1), fx, fy, 40, 900, "rgba(146,64,14,.4)"); } }
  g.restore(); }
function redinha(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.5 + Math.sin(t * 4) * .2); g.strokeStyle = "#92400e"; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 160); g.stroke(); g.fillStyle = "rgba(255,255,255,.7)"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -40, 50, 46, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "caca") - .1, "zum"], [wt(0, "bugs"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 600, .86], [FIMC[0], 960, 560, .93, "out"]]);
    estufa(t, cam); robo(960, 760, .9, t, { olhos: "feliz" });
    for (let i = 0; i < 5; i++) besouro(((t * 200 + i * 400) % 2400) - 200, 820 - (i % 2) * 40, .8, t, i);
    tela();
    letraJanela("DEPURAR", 960, 250, 190, seg(t, .2, .8), (c2, w, h, tt) => { c2.fillStyle = "#dcfce7"; c2.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c2.fillStyle = "#92400e"; c2.fillRect(i * w / 9, h * .7, w / 9 - 10, h * .3); c2.fillStyle = "#22c55e"; c2.beginPath(); c2.ellipse(i * w / 9 + w / 18, h * .62, w / 40, h * .14, Math.sin(tt * 2 + i) * .3, 0, 7); c2.fill(); } }, t);
    palavraMascara("A CAÇA AOS BUGS!", 960, 420, seg(t, wt(0, "caca") - .3, wt(0, "caca") + .4), 66);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 846, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 890, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O ROBÔ NA FEIRA ================= */
CENAS[1] = { chip: "A FEIRA DE CIÊNCIAS",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "pulos"), "pop"], [wt(1, "apresentacao"), "click"], [wt(1, "pulo"), "pop"], [wt(1, "Tchau", 1), "alerta"], [wt(1, "riu"), "festa"], [wt(1, "vermelho"), "desce"]]; },
  draw(t) {
    const tPu = wt(1, "pulos"), tAp = wt(1, "apresentacao"), tTe = wt(1, "telinha"), tRi = wt(1, "riu"), tVe = wt(1, "vermelho");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tRi - .2, 960, 540, 1], [tVe - .2, 400, 650, 2.1], [FIMC[1], 400, 650, 2.12]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    g.fillStyle = "#7c3aed"; g.fillRect(-400, 780, 2800, 400); g.fillStyle = "#a78bfa"; g.fillRect(-400, 770, 2800, 14);
    const pulo = t > tTe ? Math.abs(Math.sin((t - tTe) * 5)) * 30 : 0; robo(960, 760 - pulo, .8, t);
    const n = t < tTe ? 0 : Math.min(6, 1 + Math.floor((t - tTe) / .45)); telinha(1420, 300, 360, ["pulo", "Tchau", "pulo", "Tchau", "pulo", "Tchau"], n, i => i % 2 === 1);
    caio(400, 880, .62, [[INI[1], "orgulhosa"], [tAp - .05, "animada"], [tTe + .5, "surpresa"], [tVe - .05, "triste"]], t);
    const kd = seg(t, tRi - .3, tRi); if (kd > 0) virado(1720, () => duda(1720, 900, .4, [[INI[1], "feliz"]], t));
    if (t > tRi) { g.save(); g.globalAlpha = .9; ["😂", "🤭", "😆"].forEach((e, i) => emoji(e, 1250 + i * 160, 860 - Math.abs(Math.sin(t * 6 + i)) * 20, 60)); g.restore(); }
    if (t > tVe - .1) { g.save(); g.globalAlpha = .45 * seg(t, tVe, tVe + .4); g.fillStyle = "#ef4444"; g.beginPath(); g.ellipse(370, 650, 20, 12, 0, 0, 7); g.ellipse(430, 650, 20, 12, 0, 0, 7); g.fill(); g.restore(); }
    tela();
    pilula("esperado: 3 pulos e um tchau", 760, 190, seg(t, tPu - .1, tPu + .3) * (1 - seg(t, tAp - .3, tAp)), "#fff", 40, NAVY);
  } };

/* ================= cena 2 — BUG E DEPURAR ================= */
CENAS[2] = { chip: "BUG",
  sons() { return [[wt(2, "Calma"), "sino"], [wt(2, "bug"), "ding"], [wt(2, "inseto"), "pop"], [wt(2, "depurar"), "ding"], [wt(2, "debug"), "pop"]]; },
  draw(t) {
    const tCa = wt(2, "Calma"), tEr = wt(2, "erra"), tBu = wt(2, "bug"), tIn = wt(2, "inseto"), tDp = wt(2, "depurar"), tDb = wt(2, "debug"), tTi = wt(2, "tirar");
    const cam = camAt(t, [[INI[2], 400, 650, 2.12], [tCa + .2, 960, 540, 1], [FIMC[2], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    caio(400, 880, .62, [[INI[2], "triste"], [tCa, "curiosa"], [tDp - .05, "animada"]], t);
    const kd = seg(t, tCa - .4, tCa + .2); virado(lerp(1950, 1500, eout(kd)), () => duda(lerp(1950, 1500, eout(kd)), 880, .62, [[INI[2], "explicando"], [tDb - .05, "feliz"]], t, kd < 1 ? 1 : 0));
    const kb = seg(t, tIn - .1, tIn + .3) * (1 - seg(t, tDp - .3, tDp)); if (kb > 0) { besouro(960, 560, 2 * back(cl(kb)), t, 0); }
    const kt = seg(t, tTi - .1, tTi + .5); if (kt > 0) { g.save(); g.globalAlpha *= kt; besouro(lerp(960, 1300, kt), lerp(560, 360, kt), 1.2, t, 1); redinha(lerp(820, 1240, kt), 440, .9, t); g.restore(); }
    tela();
    termoIngles("bug", "inseto", "na programação: um erro no programa", 960, 200, seg(t, tBu - .1, tBu + .4) * (1 - seg(t, tDp - .4, tDp - .1)));
    palavraMascara("DEPURAR", 960, 180, seg(t, tDp - .1, tDp + .5) * (1 - seg(t, tDb - .3, tDb)), 96, "achar e consertar o erro");
    termoIngles("debug", "depurar", "tirar o inseto", 960, 200, seg(t, tDb - .1, tDb + .4));
    pilula("todo programador erra!", 960, 200, seg(t, tEr - .1, tEr + .3) * (1 - seg(t, tBu - .4, tBu - .1)), YEL, 44);
  } };

/* ================= cena 3 — A MARIPOSA DE 1947 ================= */
CENAS[3] = { chip: "POR QUE INSETO?",
  sons() { return [[wt(3, "inseto"), "misterio"], [wt(3, "mariposa"), "voa"], [wt(3, "falha"), "glitch"], [wt(3, "colou"), "rasga"], [wt(3, "famoso"), "ding"]]; },
  draw(t) {
    const tIn = wt(3, "inseto"), tMi = wt(3, "mil"), tMa = wt(3, "mariposa"), tFa = wt(3, "falha"), tCo = wt(3, "colou"), tFm = wt(3, "famoso");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [tCo - .3, 1140, 520, 1.15], [FIMC[3], 1140, 520, 1.17]]);
    telaGrandeFundo(t, cam, "#fef3c7");
    /* o computador enorme da época: armários com luzes */
    for (let i = 0; i < 3; i++) { g.fillStyle = "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(140 + i * 200, 260, 180, 520, 10); g.fill(); g.stroke(); for (let j = 0; j < 12; j++) { g.fillStyle = Math.floor(t * 3 + j + i) % 3 ? "#fde047" : "#ef4444"; g.beginPath(); g.arc(180 + i * 200 + (j % 3) * 50, 310 + Math.floor(j / 3) * 60, 10, 0, 7); g.fill(); } }
    if (t > tFa && t < tFa + .3) glitch(t, tFa, .25, .5);
    /* o caderno */
    const kc = seg(t, tCo - .5, tCo); if (kc > 0) cartaoBranco(1200, 520, 640, 460, kc, -.02, () => { g.strokeStyle = "#93c5fd"; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-290, -160 + i * 44); g.lineTo(290, -160 + i * 44); g.stroke(); } txt("caderno de anotações", 0, -195, 30, 900, "#92400e"); g.fillStyle = "rgba(254,240,138,.85)"; g.fillRect(-120, -40, 240, 70); });
    const voo = eio(seg(t, tMa - .2, tCo + .2)); if (voo > 0) { const x = lerp(400, 1200, voo), y = lerp(500, 0, voo) + 520 * seg(voo, .5, 1) - Math.sin(t * 10) * 6 * (voo < 1 ? 1 : 0); g.save(); g.translate(x, voo >= 1 ? 515 : y); g.fillStyle = "#a8a29e"; g.strokeStyle = NAVY; g.lineWidth = 3; const ab = voo < 1 ? Math.abs(Math.sin(t * 18)) : .9; g.beginPath(); g.ellipse(-26, 0, 30, 18 * ab, -.3, 0, 7); g.ellipse(26, 0, 30, 18 * ab, .3, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#57534e"; g.beginPath(); g.ellipse(0, 0, 8, 24, 0, 0, 7); g.fill(); g.restore(); }
    holofote(1200, 515, 200, seg(t, tCo, tCo + .3) * (1 - seg(t, tFm, tFm + .4)) * .22);
    tela();
    const ka = seg(t, tMi - .1, tMi + .3); if (ka > 0) pilula("1947", 960, 190, ka, YEL, 56);
    pilula("e o nome bug ficou famoso!", 1200, 830, seg(t, tFm - .1, tFm + .3), "#fff", 38, NAVY);
    virado(1790, () => caio(1790, 900, .42, [[INI[3], "curiosa"], [tFm - .05, "feliz"]], t));
  } };

/* ================= cena 4 — A ESTUFA DENTRO DO PARAFUSO ================= */
CENAS[4] = { chip: "A ESTUFA",
  sons() { return [[wt(4, "cabeca"), "whoosh"], [wt(4, "estufa"), "ding"], [wt(4, "canteiro"), "pop"], [wt(4, "escondem"), "zum"], [wt(4, "album"), "carimbo"]]; },
  draw(t) {
    const tCb = wt(4, "cabeca"), tEs = wt(4, "estufa"), tCn = wt(4, "canteiro"), tEc = wt(4, "escondem"), tAl = wt(4, "album"), tSe = wt(4, "seis");
    const cam = camAt(t, pullback(tEs - .2, 2, [960, 560, 1.7], [960, 540, 1], INI[4]));
    if (t < tEs - .3) { telaGrandeFundo(t, cam, "#e0e7ff"); robo(960, 760, .9, t); riscosVelocidade(960, 540, Math.PI / 2, seg(t, tCb, tEs - .3), t); }
    else { estufa(t, cam);
      [["mostrar", "pulo"], ["repita", "3", "vezes"], ["mostrar", "Tchau"]].forEach((p, i) => { canteiro(280 + i * 450, 640, p.map((s, j) => j && (s === "3" || s === "pulo" || s === "Tchau") ? { s, tipo: s === "3" ? "num" : "txt" } : s), i === 1 ? COR_REP : COR_BLOCO.mostrar, seg(t, tCn - .2 + i * .2, tCn + .2 + i * .2), t, 0); if (t > tEc) besouro(330 + i * 450, 720, .7, t, i); });
      const ka = seg(t, tAl - .2, tAl + .3); if (ka > 0) { g.save(); g.translate(1500, 330); g.scale(.55 * back(cl(ka)), .55 * back(cl(ka))); album(0, 0, 1, 0, t, -1); g.restore(); } }
    tela();
    palavraMascara("A ESTUFA", 960, 170, seg(t, tEs - .1, tEs + .5) * (1 - seg(t, tAl - .4, tAl - .1)), 90, "cada bloco é um canteiro");
    pilula("seis lugares: um para cada tipo de bug", 760, 190, seg(t, tSe - .1, tSe + .3), YEL, 38);
    caio(140, 900, .44, [[INI[4], "curiosa"], [tEc - .05, "foco"], [tAl - .05, "animada"]], t);
  } };

/* --------- cenas 5 e 6: o álbum vai se completando --------- */
function temposAlbum() { return [wt(5, "Primeiro"), wt(5, "Segundo"), wt(5, "Terceiro"), wt(6, "Quarto"), wt(6, "Quinto"), wt(7, "sexto")]; }
function nAlbum(t) { return temposAlbum().filter(q => t > q + 1.2).length; }

/* ================= cena 5 — BUGS 1, 2 E 3 ================= */
CENAS[5] = { chip: "ÁLBUM DOS BUGS",
  sons() { return [[wt(5, "Primeiro"), "pop"], [wt(5, "Segundo"), "pop"], [wt(5, "Terceiro"), "pop"], [wt(5, "quatro"), "alerta"]]; },
  draw(t) {
    const ta = temposAlbum(), tVe = wt(5, "tres");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, 1.02]]);
    estufa(t, cam);
    const ativo = t < ta[1] ? 0 : t < ta[2] ? 1 : 2;
    const exemplos = [[[["mostrar", { s: "fim", tipo: "txt" }], COR_BLOCO.mostrar], [["repita", { s: "3", tipo: "num" }, "vezes"], COR_REP]], [[["repita", { s: "3", tipo: "num" }, "vezes"], COR_REP], [["mostrar", { s: "fim", tipo: "txt" }], COR_BLOCO.mostrar]], [[["repita", { s: "4", tipo: "num" }, "vezes"], COR_REP]]];
    const ex = exemplos[ativo], k = seg(t, ta[ativo] - .1, ta[ativo] + .3);
    ex.forEach(([p, c], i) => canteiro(240 + (ativo === 1 && i === 1 ? 60 : 0), 400 + i * 170, p, c, k, t, 0));
    if (ativo === 1 && k > .5) { g.fillStyle = COR_REP; g.strokeStyle = NAVY; g.lineWidth = 5; rr(240, 444, 34, 190, 0); g.fill(); g.stroke(); rr(240, 630, 300, 34, [0, 0, 14, 14]); g.fill(); g.stroke(); }
    if (t < ta[ativo] + 1) besouro(560, 520, .9, t, 0); else { const u = seg(t, ta[ativo] + 1, ta[ativo] + 1.4); redinha(lerp(820, 560, u), 480, .9, t); }
    album(1380, 520, .95, nAlbum(t), t, ativo);
    tela();
    pilula(["1 · ordem trocada: o fim veio antes do repita", "2 · bloco no lugar errado: o fim dentro do repita", "3 · número errado: 4 vezes, quando eram 3"][ativo], 960, 190, k, YEL, 34);
    caio(140, 900, .42, [[INI[5], "foco"], [tVe - .05, "animada"]], t);
  } };

/* ================= cena 6 — BUGS 4 E 5 ================= */
CENAS[6] = { chip: "ÁLBUM DOS BUGS",
  sons() { return [[wt(6, "Quarto"), "pop"], [wt(6, "errado"), "alerta"], [wt(6, "Quinto"), "pop"], [wt(6, "Tachu"), "sumiu"]]; },
  draw(t) {
    const ta = temposAlbum(), tEr = wt(6, "errado");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    estufa(t, cam);
    const ativo = t < ta[4] ? 3 : 4, k = seg(t, ta[ativo] - .1, ta[ativo] + .3);
    if (ativo === 3) { canteiro(200, 400, ["se", { s: "nota < 5", tipo: "blk", partes: ["nota", "<", { s: "5", tipo: "num" }] }], COR_SE, k, t, 0); canteiro(260, 570, ["mostrar", { s: "passou", tipo: "txt" }], COR_BLOCO.mostrar, k, t, pisca(t, tEr, ta[4])); if (k > .5) { g.fillStyle = COR_SE; g.strokeStyle = NAVY; g.lineWidth = 5; rr(200, 444, 34, 190, 0); g.fill(); g.stroke(); rr(200, 630, 300, 34, [0, 0, 14, 14]); g.fill(); g.stroke(); } }
    else { const fixo = t > ta[4] + 1.6, tr = fixo ? "Tchau" : "Tachu"; canteiro(240, 480, ["mostrar", { s: tr, tipo: "txt" }], COR_BLOCO.mostrar, k, t, fixo ? pisca(t, ta[4] + 1.6, ta[4] + 2.4) : 0); if (!fixo && k > .5) { g.strokeStyle = "#dc2626"; g.lineWidth = 6; g.beginPath(); g.moveTo(424, 506); for (let xx = 424; xx <= 520; xx += 12) g.lineTo(xx, 506 + (xx / 12 % 2 ? 5 : -5)); g.stroke(); txt("Tachu ≠ Tchau", 470, 380, 32, 900, "#b91c1c"); } }
    if (t < ta[ativo] + 1) besouro(560, 560, .9, t, 0);
    album(1380, 520, .95, nAlbum(t), t, ativo);
    tela();
    pilula(ativo === 3 ? "4 · condição trocada: o programa escolhe o caminho errado" : "5 · valor errado: Tachu em vez de Tchau", 960, 190, k, YEL, 32);
    virado(1790, () => duda(1790, 900, .42, [[INI[6], "curiosa"], [ta[4] - .05, "feliz"]], t));
  } };

/* ================= cena 7 — O LAÇO INFINITO ================= */
CENAS[7] = { chip: "LAÇO INFINITO",
  sons() { return [[wt(7, "sexto"), "pop"], [wt(7, "infinito"), "zum"], [wt(7, "Enquanto"), "click"], [wt(7, "para"), "alerta"], [wt(7, "conserto"), "ding"], [wt(7, "alterar"), "carimbo"]]; },
  draw(t) {
    const ta = temposAlbum(), tIn = wt(7, "infinito"), tGa = wt(7, "Enquanto"), tRe = wt(7, "Repita"), tNa = wt(7, "nada"), tPa = wt(7, "para"), tCo = wt(7, "conserto"), tAl = wt(7, "alterar");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    const kb = seg(t, tGa - .2, tGa + .3), con = t > tAl;
    bloco(300, 330, ["repita enquanto", { s: "n ≤ 3", tipo: "blk", partes: ["n", "≤", { s: "3", tipo: "num" }] }], kb, t, { cor: COR_REP });
    bloco(360, 430, ["mostrar", { s: "pulo", tipo: "txt" }], kb, t, { cor: COR_BLOCO.mostrar });
    if (con) bloco(360, 530, ["alterar", { s: "n", tipo: "var" }, "por", { s: "1", tipo: "num" }], seg(t, tAl - .2, tAl + .3), t, { cor: COR_BLOCO.variavel, brilho: pisca(t, tAl, FIMC[7]) });
    /* a roda que não para (n preso no 1) ou que para no 3 */
    const kr = seg(t, tRe - .1, tRe + .3); if (kr > 0) { g.save(); g.translate(1360, 520); g.scale(back(cl(kr)), back(cl(kr))); const n = con ? Math.min(4, 1 + Math.floor(seg(t, tAl + .3, tAl + 2.4) * 4)) : 1, gira = con && n >= 4 ? 0 : t * 4; g.rotate(gira); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fill(); g.stroke(); for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i * .785) * 170, Math.sin(i * .785) * 170); g.stroke(); } g.rotate(-gira); g.fillStyle = YEL; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); g.stroke(); txt("n = " + n, 0, 2, 34, 900, NAVY); g.restore(); if (!con && t > tPa) { const kk = pisca(t, tPa, tCo); g.save(); g.globalAlpha *= kk; txt("não para!", 1360, 760, 44, 900, "#b91c1c"); g.restore(); } if (con && n >= 4) { visto(1540, 340, 36, seg(t, tAl + 2.4, tAl + 2.7)); txt("4 > 3: parou!", 1360, 760, 40, 900, "#15803d"); } }
    album(1640, 230, .42, nAlbum(t), t, 5);
    tela();
    palavraMascara("LAÇO INFINITO", 960, 170, seg(t, tIn - .1, tIn + .5) * (1 - seg(t, tGa - .4, tGa - .1)), 90, "a repetição sem fim");
    pilula("se nada muda o n, a condição nunca fica falsa", 900, 190, seg(t, tNa - .1, tNa + .3) * (1 - seg(t, tCo - .3, tCo)), "#fecaca", 34, "#991b1b");
    pilula("o conserto: alterar n por 1", 900, 190, seg(t, tCo - .1, tCo + .3), YEL, 40);
    caio(140, 900, .42, [[INI[7], "curiosa"], [tPa - .05, "assustada"], [tAl - .05, "feliz"]], t);
  } };

/* ================= cena 8 — TESTAR: ESPERADO × OBTIDO ================= */
CENAS[8] = { chip: "TESTAR",
  sons() { return [[wt(8, "testar"), "ding"], [wt(8, "esperado"), "pop"], [wt(8, "obtido"), "pop"]]; },
  draw(t) {
    const tTe = wt(8, "testar"), tEs = wt(8, "esperado"), tOb = wt(8, "obtido");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    cartaoBranco(560, 580, 620, 440, seg(t, tEs - .2, tEs + .2), -.02, () => { txt("ESPERADO", 0, -170, 44, 900, "#15803d"); txt("o que devia mostrar", 0, -120, 26, 800, "#475569"); ["pulo", "pulo", "pulo", "Tchau"].forEach((s, i) => txt((i + 1) + "  " + s, -120, -70 + i * 46, 30, 800, NAVY, "left")); });
    cartaoBranco(1360, 580, 620, 440, seg(t, tOb - .2, tOb + .2), .02, () => { txt("OBTIDO", 0, -170, 44, 900, "#b91c1c"); txt("o que mostrou de verdade", 0, -120, 26, 800, "#475569"); ["pulo", "Tchau", "pulo", "Tchau", "pulo", "Tchau"].forEach((s, i) => txt((i + 1) + "  " + s, -120, -70 + i * 46, 30, 800, i === 1 ? "#b91c1c" : NAVY, "left")); });
    tela();
    palavraMascara("TESTAR", 960, 170, seg(t, tTe - .1, tTe + .5), 96, "rodar o programa para ver se ele faz o que devia");
    caio(140, 900, .42, [[INI[8], "explicando"], [tOb - .05, "pensando"]], t);
  } };

/* --------- cenas 9 e 10: o método do detetive (4 vagas) --------- */
function temposMetodo() { return [wt(9, "um"), wt(9, "dois"), wt(10, "tres"), wt(10, "quatro")]; }
function metodo(t, x, y, s, ativo) { const q = temposMetodo(), P = [["▶", "rodar"], ["⚖️", "comparar"], ["🔍", "achar o bloco"], ["🎯", "mudar 1 coisa e testar"]];
  g.save(); g.translate(x, y); g.scale(s, s); P.forEach(([e, n], i) => { const cx = -510 + i * 340; if (t < q[i] - .25) { g.save(); g.strokeStyle = "rgba(30,42,74,.4)"; g.lineWidth = 5; g.setLineDash([14, 10]); rr(cx - 150, -100, 300, 200, 22); g.stroke(); g.restore(); txt(String(i + 1), cx, 0, 60, 900, "rgba(30,42,74,.3)"); return; }
    const k = seg(t, q[i] - .25, q[i] + .2); g.save(); g.translate(cx, 0); g.scale(back(cl(k)), back(cl(k))); if (i === ativo) brilho(0, 0, 170, .8, t); g.fillStyle = i === ativo ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -100, 300, 200, 22); g.fill(); g.stroke();
    g.fillStyle = YEL; g.beginPath(); g.arc(-110, -64, 26, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), -110, -62, 30, 900, NAVY); emoji(i === 3 ? "1️⃣" : e, 0, -20, 60); txtFit(n, 0, 60, 270, 28, 900, NAVY); g.restore(); }); g.restore(); }

/* ================= cena 9 — PASSOS 1 E 2 ================= */
CENAS[9] = { chip: "O MÉTODO DO DETETIVE",
  sons() { return [[wt(9, "detetive"), "misterio"], [wt(9, "um"), "pop"], [wt(9, "dois"), "pop"], [wt(9, "linha"), "alerta"], [wt(9, "portal"), "ding"]]; },
  draw(t) {
    const tDe = wt(9, "detetive"), q = temposMetodo(), tLi = wt(9, "linha"), tPo = wt(9, "portal");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    metodo(t, 960, 380, .9, t < q[1] ? 0 : 1);
    const kc = seg(t, tLi - .2, tLi + .2); if (kc > 0) cartaoBranco(960, 720, 1000, 260, kc, -.01, () => { ["pulo", "pulo"].forEach((s, i) => txt((i + 1) + " " + ["pulo", "pulo"][i], -360, -60 + i * 60, 30, 800, NAVY, "left")); ["pulo", "Tchau"].forEach((s, i) => txt((i + 1) + " " + s, 140, -60 + i * 60, 30, 800, i === 1 ? "#b91c1c" : NAVY, "left")); g.fillStyle = `rgba(239,68,68,${.25 + .2 * Math.sin(t * 6)})`; rr(-400, -24, 800, 52, 10); g.fill(); txt("esperado", -280, -110, 24, 900, "#15803d"); txt("obtido", 220, -110, 24, 900, "#b91c1c"); const kp = seg(t, tPo - .1, tPo + .3); g.save(); g.globalAlpha *= kp; txt("o portal mostra a linha diferente", 0, 90, 28, 900, "#7c3aed"); g.restore(); });
    tela();
    palavraMascara("O MÉTODO DO DETETIVE", 960, 185, seg(t, tDe - .1, tDe + .5), 62, "quatro passos");
    virado(1790, () => duda(1790, 900, .42, [[INI[9], "explicando"], [tPo - .05, "feliz"]], t));
  } };

/* ================= cena 10 — PASSOS 3 E 4 ================= */
CENAS[10] = { chip: "O MÉTODO DO DETETIVE",
  sons() { return [[wt(10, "tres"), "pop"], [wt(10, "achar"), "zum"], [wt(10, "quatro"), "pop"], [wt(10, "so"), "ding"]]; },
  draw(t) {
    const q = temposMetodo(), tSo = wt(10, "so");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    metodo(t, 960, 420, .9, t < q[3] ? 2 : 3);
    tela();
    palavraMascara("UMA COISA SÓ", 960, 170, seg(t, tSo - .2, tSo + .4), 90, "e testar de novo");
    caio(140, 900, .44, [[INI[10], "foco"], [tSo - .05, "explicando"]], t);
  } };

/* ================= cena 11 — MUDOU TUDO DE UMA VEZ ================= */
CENAS[11] = { chip: "UMA COISA DE CADA VEZ",
  sons() { return [[wt(11, "pressa"), "whoosh"], [wt(11, "tudo"), "tec"], [wt(11, "parou"), "glitch"], [wt(11, "resolveu"), "alerta"]]; },
  draw(t) {
    const tPr = wt(11, "pressa"), tTu = wt(11, "tudo"), tPa = wt(11, "parou"), tQu = wt(11, "Quem"), tEs = wt(11, "estragou");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tPa - .1, 200, 640, 2.0], [tQu - .2, 960, 540, 1], [FIMC[11], 960, 540, 1.02]]);
    estufa(t, cam);
    const caos = seg(t, tTu - .2, tTu + .4);
    [["mostrar", "pulo"], ["repita", "3"], ["mostrar", "Tchau"]].forEach((p, i) => { g.save(); g.translate(Math.sin(t * 20 + i) * 8 * caos * (t < tPa ? 1 : 0), 0); canteiro(300 + i * 440, 640, [p[0], { s: caos > .5 ? ["?", "9", "Xau"][i] : p[1], tipo: i === 1 ? "num" : "txt" }], i === 1 ? COR_REP : COR_BLOCO.mostrar, 1, t, 0); g.restore(); });
    const caiu = seg(t, tPa - .1, tPa + .3); g.save(); g.translate(1550, 520); g.rotate(caiu * Math.PI); robo(0, 0, .5, t); g.restore();
    if (t > tPa && t < tPa + .3) glitch(t, tPa, .25, .5);
    caio(160, 900, .58, [[INI[11], "foco"], [tTu - .05, "animada"], [tPa - .05, "assustada"], [tQu, "pensando"]], t, t > tTu && t < tPa ? 1 : 0);
    tela();
    placa("mudou tudo junto: não sabe o que resolveu, nem o que estragou", 960, 190, seg(t, tQu - .1, tQu + .3), "#fee2e2", 32, "#7f1d1d");
  } };

/* ================= cena 12 — VITÓRIA ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .05, "whoosh"], [wt(12, "Esperado"), "pop"], [wt(12, "Obtido"), "pop"], [wt(12, "dois"), "alerta"], [wt(12, "responsavel"), "zum"], [wt(12, "fora"), "carimbo"], [wt(12, "acertou"), "ding"], [wt(12, "cumprida"), "festa"]]; },
  draw(t) {
    const tEs = wt(12, "Esperado"), tOb = wt(12, "Obtido"), tDo = wt(12, "dois"), tRe = wt(12, "responsavel"), tFo = wt(12, "fora"), tTe = wt(12, "testou"), tAc = wt(12, "acertou"), tCu = wt(12, "cumprida");
    const cam = camAt(t, [[INI[12], 960, 540, 1], [FIMC[12], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    const fora = eio(seg(t, tFo - .2, tFo + .5));
    bloco(260, 320, ["repita", { s: "3", tipo: "num" }, "vezes"], 1, t, { cor: COR_REP });
    bloco(320, 420, ["mostrar", { s: "pulo", tipo: "txt" }], 1, t, { cor: COR_BLOCO.mostrar });
    const fimC = lerp(604, 504, fora); g.fillStyle = COR_REP; g.strokeStyle = NAVY; g.lineWidth = 5; rr(260, 404, 34, fimC - 404, 0); g.fill(); g.stroke(); rr(260, fimC, 320, 36, [0, 0, 14, 14]); g.fill(); g.stroke();
    bloco(lerp(320, 260, fora), lerp(520, 540, fora) - Math.sin(Math.PI * fora) * 80, ["mostrar", { s: "Tchau", tipo: "txt" }], 1, t, { cor: COR_BLOCO.mostrar, brilho: pisca(t, tRe, tFo + .5) });
    if (t > tRe - .1 && t < tFo + .4) { g.save(); g.translate(640, 520); g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.stroke(); g.beginPath(); g.moveTo(32, 32); g.lineTo(70, 70); g.stroke(); g.restore(); }
    const n = t < tTe ? 6 : Math.min(4, 1 + Math.floor(seg(t, tTe + .2, tAc + .3) * 4));
    telinha(1360, 300, 380, t < tTe ? ["pulo", "Tchau", "pulo", "Tchau", "pulo", "Tchau"] : ["pulo", "pulo", "pulo", "Tchau"], n, i => t < tTe && i === 1);
    robo(1720, 760, .5, t);
    if (t > tAc) visto(1560, 300, 36, seg(t, tAc, tAc + .3));
    caio(140, 900, .44, [[INI[12], "foco"], [tDo - .05, "surpresa"], [tAc - .05, "feliz"], [tCu - .05, "orgulhosa"]], t);
    tela();
    pilula("a diferença começou na linha 2", 960, 190, seg(t, tDo - .1, tDo + .3) * (1 - seg(t, tCu - .3, tCu)), YEL, 40);
    palavra("MISSÃO CUMPRIDA!", 960, 180, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "aplicativo"), "pop"], [wt(13, "receita"), "pop"], [wt(13, "sal"), "tique"], [wt(13, "jogos"), "pop"], [wt(13, "testadores"), "zum"]]; },
  draw(t) {
    const tAp = wt(13, "aplicativo"), tRe = wt(13, "receita"), tSa = wt(13, "sal"), tFo = wt(13, "forno"), tJo = wt(13, "jogos");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [tAp - .3, 600, 520, 1.06], [tRe - 1, 620, 520, 1.06], [tRe - .3, 960, 520, 1.06], [tJo - 1, 980, 520, 1.06], [tJo - .3, 1320, 520, 1.06], [FIMC[13] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#e0e7ff");
    cartaoBranco(480, 480, 440, 560, seg(t, tAp - .1, tAp + .4), -.02, () => { txt("📱 atualização", 0, -230, 30, 900, NAVY); g.fillStyle = "#1e293b"; rr(-120, -180, 240, 360, 28); g.fill(); g.fillStyle = "#f8fafc"; g.fillRect(-106, -160, 212, 320); txt("correções", 0, -60, 26, 900, NAVY); txt("de erros", 0, -26, 26, 900, NAVY); const kb = seg(t, tAp, tAp + 3); g.fillStyle = "#cbd5e1"; rr(-80, 20, 160, 18, 9); g.fill(); g.fillStyle = VERDE; rr(-80, 20, 160 * kb, 18, 9); g.fill(); txt("alguém depurou!", 0, 230, 28, 900, "#15803d"); });
    cartaoBranco(960, 480, 440, 560, seg(t, tRe - .1, tRe + .4), .02, () => { txt("🍰 a receita deu errado", 0, -230, 28, 900, NAVY); g.fillStyle = "#fcd34d"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 130, 50, 0, 0, Math.PI); g.fill(); g.stroke(); const k1 = seg(t, tSa - .1, tSa + .3), k2 = seg(t, tFo - .1, tFo + .3); g.save(); g.globalAlpha *= .2 + .8 * k1; txt("muito sal?", 0, 120, 32, 900, "#b91c1c"); g.restore(); g.save(); g.globalAlpha *= .2 + .8 * k2; txt("pouco forno?", 0, 170, 32, 900, "#b91c1c"); g.restore(); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tJo - .1, tJo + .4), -.02, () => { txt("🎮 testadores de jogos", 0, -230, 28, 900, NAVY); g.fillStyle = "#1e293b"; rr(-170, -170, 340, 220, 14); g.fill(); besouro(60, -60, .8, t, 0); g.strokeStyle = "#fde047"; g.lineWidth = 7; g.beginPath(); g.arc(-40 + Math.sin(t * 2) * 60, -60, 40, 0, 7); g.stroke(); txt("caçam bugs", 0, 150, 32, 900, "#15803d"); txt("antes de lançar", 0, 200, 28, 800, NAVY); });
    tela();
    virado(1760, () => duda(1760, 900, .4, [[INI[13], "animada"], [tRe - .05, "curiosa"], [tJo - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[13] + .1, INI[13] + .5) * (1 - seg(t, tAp - .4, tAp)), 76);
  } };

/* ================= cena 14 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 4 é clicado, o Parafuso atravessa a tela dando três pulos e um tchau
   (agora certo!) com a faixa "MISSÃO 4 ✓", e o Caio e a Duda correm e batem as mãos. Som de fechamento: "fecho". */
CENAS[14] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[14] + .1, "whoosh"], [wt(14, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .9, "pop"], [v + 1.3, "pop"], [v + 1.7, "pop"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(14, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[14], 960, 560, .95], [FIM, 960, 580, 1]]);
    estufa(t, cam);
    tela();
    const ka = seg(t, v + .8, v + 2.6); if (ka > 0 && ka < 1) { const x = lerp(-200, 2100, ka), pulo = ka < .7 ? Math.abs(Math.sin(ka * Math.PI * 4.3)) * 80 : 0; robo(x, 780 - pulo, .5, t); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 420, 660, 300, 76, 16); g.fill(); g.stroke(); txt("MISSÃO 4 ✓", x - 270, 700, 36, 900, NAVY); if (ka > .7) balao("tchau!", x + 60, 560, 1, -1); }
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    caio(lerp(560, 840, corre), 880 - pulo, .62, [[INI[14], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1360, 1080, corre), () => duda(lerp(1360, 1080, corre), 880 - pulo, .6, [[INI[14], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[14] + .1, INI[14] + .5), 70);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 4", 960, 560, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };

comTransicoes(CENAS, { 1: "cortina", 3: "iris", 4: "wipe", 5: "iris", 7: "cortina", 11: "iris", 12: "wipe", 13: "cortina", 14: "iris" });
iniciarVideo(CENAS);
