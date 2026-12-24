/* ============================================================================
   7º ano · Missão 6 · PROGRAMAR EM DUPLA: PILOTO E NAVEGADOR! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: a Nave de Dois Lugares. Banco da frente = piloto (manche = mouse e teclado); banco de trás =
   navegador (mapa das estrelas = enunciado, e a lupa). Um alarme de 10 minutos faz os dois trocarem de banco.
   A missão: pousar na cantina com o cardápio do dia programado. Rota com 4 paradas (planejar, montar, testar, trocar).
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
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
const COR_PARA = "#5ba55b", COR_LISTA = "#745ba5";
const PARADAS = ["planejar", "montar", "testar", "trocar"], ROTA_Y = 836;

/* ---------------- peças do mundo ---------------- */
function ceu(t, cam) { fundoCor("#0b1437", "#1e3a8a"); camCamada(cam[0], cam[1], cam[2], t, .3); for (let i = 0; i < 90; i++) { const x = hash(i) * 2600 - 340, y = hash(i + 50) * 1200 - 60, r = 1.5 + hash(i + 9) * 3; g.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * 2 + i)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } for (let m = 0; m < 2; m++) { const tm = t + m * 1.3, cic = (tm % 2.6) / 2.6, n = Math.floor(tm / 2.6) + m * 50, sx = hash(n + 300) * 1700 + 100, sy = hash(n + 400) * 300 + 40; if (cic < .55) { const k = cic / .55, x = sx + k * 520, y = sy + k * 190; const gr = g.createLinearGradient(x - 160, y - 58, x, y); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, `rgba(255,255,255,${.8 * Math.sin(Math.PI * k)})`); g.strokeStyle = gr; g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 160, y - 58); g.lineTo(x, y); g.stroke(); } }
  camCamada(cam[0], cam[1], cam[2], t, 1); }
/** a nave vista de lado: banco da frente (x+120) e banco de trás (x-140). o = { rot, fogo } */
function nave(x, y, s, t, o, dentro) { o = o || {}; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  if (o.fogo) { g.fillStyle = "#fb923c"; g.beginPath(); g.moveTo(-430, -20); g.lineTo(-560 - 40 * Math.sin(t * 30), 30); g.lineTo(-430, 80); g.fill(); g.fillStyle = "#fde047"; g.beginPath(); g.moveTo(-430, 5); g.lineTo(-500 - 20 * Math.sin(t * 34), 30); g.lineTo(-430, 55); g.fill(); }
  g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.moveTo(-430, -60); g.quadraticCurveTo(-200, -120, 250, -90); g.quadraticCurveTo(470, -60, 470, 40); g.quadraticCurveTo(470, 120, 250, 130); g.lineTo(-430, 130); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ef4444"; g.beginPath(); g.moveTo(-380, 130); g.lineTo(-460, 230); g.lineTo(-250, 130); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-380, -60); g.lineTo(-470, -170); g.lineTo(-260, -76); g.fill(); g.stroke();
  if (dentro) { g.save(); g.translate(0, -40); dentro(); g.restore(); g.save(); g.beginPath(); g.rect(-440, 50, 920, 200); g.clip(); g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.moveTo(-430, -60); g.quadraticCurveTo(-200, -120, 250, -90); g.quadraticCurveTo(470, -60, 470, 40); g.quadraticCurveTo(470, 120, 250, 130); g.lineTo(-430, 130); g.closePath(); g.fill(); g.stroke(); g.restore(); g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-400, 50); g.lineTo(440, 50); g.stroke(); }
  g.fillStyle = "rgba(186,230,253,.45)"; g.beginPath(); g.moveTo(-300, -80); g.quadraticCurveTo(0, -330, 330, -84); g.closePath(); g.fill(); g.lineWidth = 6; g.stroke();
  g.restore(); }
/** o manche do piloto: um mouse em cima de um teclado */
function manche(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-90, -20, 180, 46, 8); g.fill(); g.stroke(); g.fillStyle = "#94a3b8"; for (let i = 0; i < 6; i++) g.fillRect(-80 + i * 28, -12, 22, 12); g.fillStyle = "#f8fafc"; g.beginPath(); g.ellipse(120, -10, 28, 40, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(120, -50); g.lineTo(120, -18); g.stroke(); g.restore(); }
function mapaEstrelas(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.08); g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-80, -60, 160, 120, 10); g.fill(); g.stroke(); g.setLineDash([8, 8]); g.beginPath(); g.moveTo(-60, 30); g.quadraticCurveTo(0, -60, 60, 10); g.stroke(); g.setLineDash([]); emoji("⭐", 60, 10, 26); g.restore(); }
function lupa(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 12; g.beginPath(); g.moveTo(26, 26); g.lineTo(70, 70); g.stroke(); g.fillStyle = "rgba(186,230,253,.7)"; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.stroke(); g.restore(); }
/** rota do painel: 4 paradas tracejadas; acesas até n (fração na última) */
function rota(x, y, w, n, t, todasOk) { g.save(); g.setLineDash([22, 16]); g.lineDashOffset = -t * 30; g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); g.restore();
  PARADAS.forEach((p, i) => { const cx = x + i * w / 3, on = cl(n - i); g.fillStyle = on > 0 ? `rgba(253,224,71,${.4 + .6 * on})` : "#1e293b"; g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.arc(cx, y, 34, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), cx, y + 2, 34, 900, on > 0 ? NAVY : "#94a3b8"); tz(p, cx, y + 64, 30, 900, on > 0 ? "#fde047" : "#fff"); if (todasOk) visto(cx + 30, y - 30, 18, todasOk); }); }
/** o painel grande da nave (fundo das cenas 6 a 10) */
function painel(t, cam, n) { telaGrandeFundo(t, cam, "#0f172a"); for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.arc(hash(i) * 1920, hash(i + 3) * 1080, 2, 0, 7); g.fill(); }
  g.fillStyle = "#1e293b"; g.strokeStyle = "#475569"; g.lineWidth = 4; rr(240, 786, 1440, 140, 24); g.fill(); g.stroke(); rota(420, ROTA_Y, 1080, n, t); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "zum"], [wt(0, "piloto") - .1, "ding"], [wt(0, "navegador"), "pop"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 600, .86], [FIMC[0], 960, 560, .93, "out"]]);
    ceu(t, cam); const sobe = eout(seg(t, .2, 2.2));
    nave(960 + 40 * Math.sin(t), lerp(1100, 640, sobe), .7, t, { rot: -.05, fogo: true }, () => { caio(140, 110, .3, [[0, "animada"]], t); duda(-150, 110, .3, [[0, "feliz"]], t); });
    tela();
    letraJanela("PROGRAMAR EM DUPLA", 960, 230, 128, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7dd3fc"); gr.addColorStop(1, "#c4b5fd"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c2.fillStyle = i % 3 ? "#fde047" : "#fff"; c2.beginPath(); c2.arc(((hash(i) * w + tt * 40) % w), hash(i + 7) * h, 2 + hash(i + 2) * 4, 0, 7); c2.fill(); } }, t);
    palavraMascara("PILOTO E NAVEGADOR!", 960, 380, seg(t, wt(0, "piloto") - .3, wt(0, "piloto") + .4), 60);
    const ks = seg(t, wt(0, "navegador") + .4, wt(0, "navegador") + .9); pilula("DUAS CABEÇAS, UM COMPUTADOR!", 960, 470, ks, YEL, 40);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 840, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 884, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A BRIGA PELO MOUSE ================= */
function salaInfo(t, cam) { telaGrandeFundo(t, cam, "#e0f2fe"); g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(260, 700, 1400, 60, 10); g.fill(); g.stroke(); g.fillStyle = "#1e293b"; rr(700, 300, 520, 340, 18); g.fill(); g.stroke(); g.fillStyle = "#f8fafc"; rr(724, 324, 472, 270, 8); g.fill(); g.fillStyle = "#475569"; g.fillRect(930, 640, 60, 60); }
CENAS[1] = { chip: "A BAGUNÇA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "cardapio"), "pop"], [wt(1, "maus"), "zum"], [wt(1, "puxava"), "rasga"], [wt(1, "apagou"), "glitch"], [wt(1, "bagunca"), "desce"]]; },
  draw(t) {
    const tCa = wt(1, "cardapio"), tMa = wt(1, "maus"), tPu = wt(1, "puxava"), tAp = wt(1, "apagou"), tBa = wt(1, "bagunca");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tPu - .2, 960, 560, 1.05], [tBa - .3, 960, 600, 1.5], [FIMC[1], 960, 600, 1.52]]);
    salaInfo(t, cam);
    const blocosVis = t < tAp ? 3 : 2; for (let i = 0; i < blocosVis; i++) { g.fillStyle = [COR_BLOCO.mostrar, COR_LISTA, COR_PARA][i]; g.strokeStyle = NAVY; g.lineWidth = 3; rr(760, 350 + i * 70, 300 - i * 40, 54, 10); g.fill(); g.stroke(); }
    const puxa = t > tMa ? Math.sin(t * 7) * 60 : 0, mx = 960 + puxa;
    g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(960, 700); g.quadraticCurveTo(960 + puxa / 2, 760, mx, 790); g.stroke(); g.fillStyle = "#f8fafc"; g.beginPath(); g.ellipse(mx, 800, 34, 46, 0, 0, 7); g.fill(); g.stroke();
    caio(640, 940, .56, [[INI[1], "animada"], [tMa - .05, "foco"], [tAp - .05, "triste"], [tBa - .05, "confusa"]], t);
    virado(1280, () => duda(1280, 940, .54, [[INI[1], "feliz"], [tMa - .05, "foco"], [tAp - .05, "surpresa"], [tBa - .05, "preocupada"]], t));
    if (t > tPu && t < tBa) { balao("é meu!", 520, 520, 1, -1); balao("para lá!", 1400, 520, 1, 1); }
    tela();
    pilula("missão: o cardápio da cantina", 960, 190, seg(t, tCa - .1, tCa + .3) * (1 - seg(t, tPu - .3, tPu)), "#fff", 40, NAVY);
    pilula("um computador só", 960, 270, seg(t, tCa + .4, tCa + .7) * (1 - seg(t, tPu - .3, tPu)), YEL, 36);
    pilula("o programa virou bagunça!", 960, 190, seg(t, tBa - .1, tBa + .3), "#fecaca", 44, "#991b1b");
    glitch(t, tAp, .3);
  } };

/* ================= cena 2 — A NAVE DE DOIS LUGARES ================= */
CENAS[2] = { chip: "A NAVE",
  sons() { return [[INI[2] + .1, "whoosh"], [wt(2, "nave"), "zum"], [wt(2, "rodopia"), "voa"], [wt(2, "programacao"), "ding"]]; },
  draw(t) {
    const tNa = wt(2, "nave"), tRo = wt(2, "rodopia"), tPg = wt(2, "programacao"), tDu = wt(2, "duas");
    if (t < tNa - .2) { const cam = camAt(t, [[INI[2], 960, 600, 1.52], [tNa - 1, 960, 600, 1.52], [tNa - .2, 960, 460, 4]]); salaInfo(t, cam); tela(); return; }
    const cam = camAt(t, [[tNa - .2, 960, 540, 1.3], [tNa + .6, 960, 540, 1], [FIMC[2], 960, 575, 1.07]]);
    ceu(t, cam);
    const giro = t > tRo - .3 && t < tPg - .2 ? (t - tRo) * 5 : 0, kN = 1 - seg(t, tPg - .3, tPg);
    const kV = eio(seg(t, tPg - .4, tDu + .2)); if (kV < 1) { g.save(); nave(lerp(960, 2350, kV), lerp(600, 470, kV), lerp(.9, .45, kV), t, { rot: giro - .12 * kV, fogo: kV > 0 }, () => { caio(140, 110, .3, [[INI[2], giro ? "assustada" : "foco"]], t); duda(40, 110, .3, [[INI[2], giro ? "assustada" : "foco"]], t); }); g.restore(); if (giro) riscosVelocidade(960, 600, giro, 1, t); }
    tela();
    if (giro) { pilula("2 comandantes no mesmo controle", 960, 190, 1, "#fecaca", 38, "#991b1b"); }
    palavraMascara("PROGRAMAÇÃO EM DUPLA", 960, 220, seg(t, tPg - .1, tPg + .5), 80);
    [["👥", "2 pessoas"], ["💻", "1 computador"], ["🎭", "2 papéis"]].forEach(([e, s], i) => cartaoBranco(520 + i * 440, 600 + Math.sin(t * 1.8 + i * 1.3) * 8, 360, 300, seg(t, tDu - .2 + i * .6, tDu + .2 + i * .6), i % 2 ? .02 : -.02, () => { emoji(e, 0, -40, 100); txt(s, 0, 90, 44, 900, NAVY); }));
  } };

/* ================= cena 3 — O PILOTO ================= */
function cabine(t, cam, frente, tras, emoF, emoT) { ceu(t, cam); nave(960, 620, 1.6, t, { rot: 0, fogo: true }, () => { frente(120, 100, .34, emoF, t); manche(230, 90, .5); tras(-160, 100, .34, emoT, t); mapaEstrelas(-60, 40, .5, t); lupa(-240, 30, .4); }); }
CENAS[3] = { chip: "PILOTO",
  sons() { return [[wt(3, "piloto"), "ding"], [wt(3, "teclado"), "tec"], [wt(3, "blocos"), "pop"], [wt(3, "sozinho"), "alerta"]]; },
  draw(t) {
    const tPi = wt(3, "piloto"), tMa = wt(3, "maus"), tBl = wt(3, "blocos"), tSo = wt(3, "sozinho");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [tMa - .2, 1180, 560, 1.25], [FIMC[3], 1180, 560, 1.27]]);
    cabine(t, cam, (x, y, s, e, tt) => caio(x, y, s, e, tt), (x, y, s, e, tt) => duda(x, y, s, e, tt), [[INI[3], "foco"], [tSo - .05, "pensando"]], [[INI[3], "feliz"]]);
    tela();
    palavraMascara("PILOTO", 960, 190, seg(t, tPi - .1, tPi + .5), 96, "fica com o mouse e o teclado");
    pilula("monta os blocos", 1500, 300, seg(t, tBl - .1, tBl + .3), YEL, 40);
    const kx = seg(t, tSo - .1, tSo + .3); if (kx > 0) { pilula("decide tudo sozinho", 1500, 400, kx, "#fff", 36, NAVY); visto(1720, 400, 30, kx, true); }
  } };

/* ================= cena 4 — O NAVEGADOR ================= */
CENAS[4] = { chip: "NAVEGADOR",
  sons() { return [[wt(4, "navegador"), "ding"], [wt(4, "internet"), "alerta"], [wt(4, "guia"), "pop"], [wt(4, "regra"), "carimbo"]]; },
  draw(t) {
    const tNv = wt(4, "navegador"), tIn = wt(4, "internet"), tGu = wt(4, "guia"), tLe = wt(4, "enunciado"), tCo = wt(4, "confere"), tRe = wt(4, "regra");
    const cam = camAt(t, [[INI[4], 1180, 560, 1.27], [tGu - .3, 960, 540, 1], [tGu + .3, 700, 560, 1.25], [tRe - .3, 960, 540, 1], [FIMC[4], 960, 540, 1.02]]);
    cabine(t, cam, (x, y, s, e, tt) => caio(x, y, s, e, tt), (x, y, s, e, tt) => duda(x, y, s, e, tt), [[INI[4], "foco"]], [[INI[4], "feliz"], [tGu - .05, "explicando"], [tRe - .05, "orgulhosa"]]);
    tela();
    palavraMascara("NAVEGADOR", 960, 190, seg(t, tNv - .1, tNv + .5) * (1 - seg(t, tRe - .4, tRe - .1)), 96, "a pessoa que guia a nave");
    const ki = seg(t, tIn - .2, tIn + .2) * (1 - seg(t, tGu, tGu + .3)); if (ki > 0) cartaoBranco(1500, 420, 320, 260, ki, .03, () => { g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-120, -90, 240, 150, 10); g.fill(); g.stroke(); g.fillStyle = "#3b82f6"; g.beginPath(); g.arc(0, -15, 46, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -15, 20, 46, 0, 0, 7); g.moveTo(-46, -15); g.lineTo(46, -15); g.stroke(); txt("não é este!", 0, 100, 30, 900, "#991b1b"); visto(110, -90, 30, seg(t, tIn, tIn + .3), true); });
    [["📜", "lê o enunciado", tLe], ["🔍", "confere cada bloco", tCo]].forEach(([e, s, tt], i) => pilula(e + " " + s, 1460, 340 + i * 100, seg(t, tt - .1, tt + .3) * (1 - seg(t, tRe - .3, tRe)), "#fff", 36, NAVY));
    const kr = seg(t, tRe - .1, tRe + .3); if (kr > 0) { holofote(960, 330, 300, kr * .24); cartaoBranco(960, 330, 680, 300, kr, -.02, () => { txt("REGRA", 0, -110, 40, 900, "#991b1b"); g.save(); g.translate(0, -10); g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(10, -90, 40, -95); g.stroke(); g.fillStyle = "#f8fafc"; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 42, 60, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-42, -10); g.lineTo(42, -10); g.moveTo(0, -60); g.lineTo(0, -10); g.stroke(); g.restore(); visto(80, -40, 40, seg(t, tRe + .2, tRe + .5), true); txt("o navegador não pega o mouse!", 0, 110, 36, 900, NAVY); }); }
  } };

/* ================= cena 5 — REVEZAR ================= */
CENAS[5] = { chip: "REVEZAR",
  sons() { return [[wt(5, "dez"), "tique"], [wt(5, "toca"), "alerta"], [wt(5, "trocam"), "voa"], [wt(5, "revezar"), "ding"]]; },
  draw(t) {
    const tDe = wt(5, "dez"), tTo = wt(5, "toca"), tTr = wt(5, "trocam"), tRv = wt(5, "revezar");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, 1.03]]);
    const troca = eio(seg(t, tTr, tTr + 1));
    ceu(t, cam); nave(960, 680, 1.4, t, { fogo: true }, () => { const px = lerp(120, -160, troca), py = 100 - Math.sin(Math.PI * troca) * 120, dx = lerp(-160, 120, troca); caio(px, py, .34, [[INI[5], "foco"], [tTo - .05, "surpresa"], [tRv - .05, "feliz"]], t); duda(dx, py, .34, [[INI[5], "feliz"], [tTo - .05, "surpresa"], [tRv - .05, "animada"]], t); manche(230, 90, .5); });
    tela();
    const min = Math.min(10, Math.floor(seg(t, tDe - .5, tTo) * 10)), kr = seg(t, tDe - .6, tDe - .2);
    if (kr > 0) { g.save(); g.globalAlpha = kr; const tr = t > tTo && t < tTo + 1.2 ? Math.sin(t * 50) * 6 : 0; g.translate(1560 + tr, 330); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fecaca"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * min / 10); g.fill(); txt(min + " min", 0, 4, 44, 900, NAVY); g.restore(); }
    palavraMascara("REVEZAR", 960, 190, seg(t, tRv - .1, tRv + .5), 100, "trocar de papel a cada 10 minutos");
  } };

/* ================= cena 6 — PASSO 1: PLANEJAR ================= */
CENAS[6] = { chip: "1 · PLANEJAR",
  sons() { return [[INI[6] + .1, "whoosh"], [wt(6, "planejar"), "ding"], [wt(6, "decompor"), "rasga"], [wt(6, "plano"), "carimbo"], [wt(6, "titulo"), "pop"], [wt(6, "lista", 1), "pop"], [wt(6, "cada"), "pop"]]; },
  draw(t) {
    const tPl = wt(6, "planejar"), tDe = wt(6, "decompor"), tPn = wt(6, "plano"), q = [wt(6, "titulo"), wt(6, "lista", 1), wt(6, "cada")];
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    painel(t, cam, t > tPl ? seg(t, tPl - .1, tPl + .3) : 0);
    const kp = seg(t, tDe - .2, tDe + .4); if (kp > 0) cartaoBranco(560, 520, 560, 400, kp, -.02, () => { txt("📜 o problema", 0, -170, 34, 900, NAVY); txt("mostrar o cardápio", 0, -80, 34, 800, NAVY); txt("da cantina na tela", 0, -30, 34, 800, NAVY); g.save(); g.setLineDash([14, 10]); g.strokeStyle = "#991b1b"; g.lineWidth = 4; const kk = seg(t, tDe, tDe + .8); g.beginPath(); g.moveTo(-240, 40); g.lineTo(-240 + 480 * kk, 40); g.stroke(); g.restore(); txt("÷ em partes menores", 0, 110, 32, 900, "#7c3aed"); });
    const kl = seg(t, tPn - .2, tPn + .3); if (kl > 0) cartaoBranco(1340, 520, 560, 400, kl, .02, () => { txt("PLANO", 0, -170, 44, 900, "#7c3aed"); ["1. o título", "2. a lista cardápio", "3. o para cada"].forEach((s, i) => { const k = seg(t, q[i] - .2, q[i] + .2); if (k > 0) { g.save(); g.globalAlpha *= k; txt(s, -220, -80 + i * 80, 38, 900, NAVY, "left"); g.restore(); } }); });
    tela();
    palavraMascara("PLANEJAR", 960, 170, seg(t, tPl - .1, tPl + .5) * (1 - seg(t, tPn - .4, tPn - .1)), 86, "ler juntos e decompor");
    palavraMascara("PLANO", 960, 170, seg(t, tPn - .1, tPn + .5), 86, "a lista das partes, combinada antes de montar");
  } };

/* ================= cena 7 — PASSO 2: MONTAR ================= */
CENAS[7] = { chip: "2 · MONTAR",
  sons() { return [[wt(7, "montar"), "ding"], [wt(7, "encaixou"), "tec"], [wt(7, "conferiu"), "ding"]]; },
  draw(t) {
    const tMo = wt(7, "montar"), tEn = wt(7, "encaixou"), tCo = wt(7, "conferiu");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]);
    painel(t, cam, 1 + seg(t, tMo - .1, tMo + .3));
    g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(420, 300, 1080, 430, 24); g.fill(); g.stroke();
    bloco(520, 440, ["mostrar na tela", { s: "Cardápio de hoje:", tipo: "txt" }], seg(t, tEn - .3, tEn + .3), t, { cor: COR_BLOCO.mostrar, brilho: pisca(t, tCo, FIMC[7]) * .7 });
    const kl = seg(t, tCo - .6, tCo - .1); if (kl > 0) lupa(lerp(1500, 900, eout(kl)), 480, 1);
    if (t > tCo) visto(1420, 400, 40, seg(t, tCo, tCo + .3));
    caio(140, 960, .4, [[INI[7], "foco"]], t); virado(1790, () => duda(1790, 960, .38, [[INI[7], "pensando"], [tCo - .05, "feliz"]], t));
    tela();
    palavraMascara("MONTAR", 960, 170, seg(t, tMo - .1, tMo + .5), 86, "o piloto monta, o navegador confere");
  } };

/* ================= cena 8 — PASSO 3: TESTAR ================= */
CENAS[8] = { chip: "3 · TESTAR",
  sons() { return [[wt(8, "testar"), "ding"], [wt(8, "rodar", 1), "click"], [wt(8, "erro"), "alerta"], [wt(8, "dentro"), "pop"], [wt(8, "consertado"), "ding"]]; },
  draw(t) {
    const tTe = wt(8, "testar"), tRo = wt(8, "rodar", 1), tEr = wt(8, "erro"), tQu = wt(8, "quatro"), tDe = wt(8, "dentro"), tAc = wt(8, "Achado"), tCs = wt(8, "consertado");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]);
    painel(t, cam, 2 + seg(t, tTe - .1, tTe + .3));
    g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(150, 230, 1120, 530, 24); g.fill(); g.stroke();
    const sai = eio(seg(t, tAc - .3, tAc + .5)), errado = t < tAc;
    const yL = lerp(290, 390, sai), yP = lerp(390, 490, sai);
    bloco(200, yL, ["criar lista", { s: "cardápio", tipo: "var" }, "com", { s: "arroz, feijão, frango, suco", tipo: "txt" }], 1, t, { cor: COR_LISTA });
    bloco(200, yP, ["para cada item na lista", { s: "cardápio", tipo: "var" }], 1, t, { cor: COR_PARA });
    g.fillStyle = COR_PARA; g.strokeStyle = NAVY; g.lineWidth = 5; rr(200, yP + 84, 34, 690 - yP - 84, 0); g.fill(); g.stroke(); rr(200, 690, 320, 36, [0, 0, 14, 14]); g.fill(); g.stroke();
    bloco(250, 590, ["mostrar na tela", { s: "item", tipo: "var" }], 1, t, { cor: COR_BLOCO.mostrar });
    bloco(lerp(250, 200, sai), lerp(490, 290, sai), ["mostrar na tela", { s: "Cardápio de hoje:", tipo: "txt" }], 1, t, { cor: COR_BLOCO.mostrar, brilho: pisca(t, tDe, tAc) });
    const saida = (L, n, ruim) => { g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1300, 230, 480, 530, 22); g.fill(); g.stroke(); txt("📺 Tela do programa", 1324, 262, 24, 800, "#93c5fd", "left"); L.forEach((s2, i) => { if (i < n) txt(s2, 1330, 312 + i * 54, 34, 900, ruim && ruim(i) ? "#fca5a5" : "#fde68a", "left"); }); };
    if (errado && t > tRo) saida(["Cardápio de hoje:", "arroz", "Cardápio de hoje:", "feijão", "Cardápio de hoje:", "frango", "Cardápio de hoje:", "suco"], Math.floor((t - tRo) * 4) + 1, i => i % 2 === 0 && t > tQu - .2);
    if (!errado && t > tCs - .4) saida(["Cardápio de hoje:", "arroz", "feijão", "frango", "suco"], Math.floor((t - tCs + .4) * 4) + 1);
    if (t > tDe - .2 && t < tAc) holofote(560, 540, 300, seg(t, tDe - .2, tDe + .2) * .24);
    tela();
    palavraMascara("TESTAR", 960, 170, seg(t, tTe - .1, tTe + .5) * (1 - seg(t, tEr - .4, tEr - .1)), 86, "rodar depois de cada parte");
    pilula("o título apareceu quatro vezes!", 960, 170, seg(t, tQu - .1, tQu + .3) * (1 - seg(t, tAc - .3, tAc)), "#fecaca", 40, "#991b1b");
    pilula("achado logo, consertado logo!", 960, 170, seg(t, tCs - .1, tCs + .3), YEL, 42);
    virado(1820, () => duda(1820, 960, .36, [[INI[8], "pensando"], [tEr - .05, "surpresa"], [tDe - .05, "explicando"], [tCs - .05, "feliz"]], t));
  } };

/* ================= cena 9 — PASSO 4: TROCAR ================= */
CENAS[9] = { chip: "4 · TROCAR",
  sons() { return [[wt(9, "trocar"), "ding"], [wt(9, "troca"), "voa"], [wt(9, "pilota"), "pop"]]; },
  draw(t) {
    const tTr = wt(9, "trocar"), tTc = wt(9, "troca"), tPi = wt(9, "pilota");
    const cam = camAt(t, pullback(tTc + 1.2, 2, [960, 600, 1.5], [960, 560, .9], INI[9]));
    const troca = eio(seg(t, tTc, tTc + 1));
    ceu(t, cam); nave(960, 640, 1.2, t, { fogo: true }, () => { const py = 100 - Math.sin(Math.PI * troca) * 120; duda(lerp(-160, 120, troca), py, .34, [[INI[9], "foco"], [tPi - .05, "animada"]], t); caio(lerp(120, -160, troca), py, .34, [[INI[9], "feliz"], [tPi - .05, "pensando"]], t); manche(230, 90, .5); if (troca >= 1) { mapaEstrelas(-60, 40, .5, t); } });
    tela(); rota(420, ROTA_Y, 1080, 3 + seg(t, tTr - .1, tTr + .3), t);
    palavraMascara("TROCAR", 960, 170, seg(t, tTr - .1, tTr + .5), 86, "e seguir para a próxima parte do plano");
    pilula("Duda pilota · Caio navega", 960, 290, seg(t, tPi - .1, tPi + .3), YEL, 40);
  } };

/* ================= cena 10 — OS COMBINADOS ================= */
CENAS[10] = { chip: "COMBINADOS",
  sons() { return [[wt(10, "combinados"), "ding"], [wt(10, "acho"), "pop"], [wt(10, "isso"), "alerta"], [wt(10, "Ouvir"), "pop"], [wt(10, "dupla", 1), "carimbo"]]; },
  draw(t) {
    const tCb = wt(10, "combinados"), tAc = wt(10, "acho"), tIs = wt(10, "isso"), tOu = wt(10, "Ouvir"), tEr = wt(10, "dupla", 1);
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.02]]);
    painel(t, cam, 4);
    cartaoBranco(560, 420, 640, 300, seg(t, tAc - .2, tAc + .2), -.02, () => { txt("✅ com respeito", 0, -100, 34, 900, "#15803d"); txt("“acho que esse bloco", 0, -10, 36, 800, NAVY); txt("vai dentro do repita”", 0, 44, 36, 800, NAVY); if (pisca(t, tAc, tIs) > 0) brilho(0, 10, 260, pisca(t, tAc, tIs) * .5, t, "34,197,94"); }, "#dcfce7");
    cartaoBranco(1360, 420, 640, 300, seg(t, tIs - .2, tIs + .2), .02, () => { txt("❌ assim não", 0, -100, 34, 900, "#991b1b"); txt("“isso tá tudo errado,", 0, -10, 36, 800, NAVY); txt("deixa que eu faço!”", 0, 44, 36, 800, NAVY); const k = seg(t, tIs + 1.2, tIs + 1.6); if (k > 0) { g.strokeStyle = "#dc2626"; g.lineWidth = 10; g.beginPath(); g.moveTo(-260, 100); g.lineTo(-260 + 520 * k, -120); g.stroke(); } }, "#fee2e2");
    pilula("👂 ouvir a ideia do outro", 560, 700, seg(t, tOu - .1, tOu + .3), YEL, 38);
    pilula("🤝 o erro é da dupla", 1360, 700, seg(t, tEr - .1, tEr + .3), YEL, 38);
    tela();
    palavraMascara("COMBINADOS DA DUPLA", 960, 185, seg(t, tCb - .1, tCb + .5), 66);
  } };

/* ================= cena 11 — O POUSO ================= */
function cantina(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(260, -130); g.lineTo(520, 0); g.lineTo(260, 130); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#f97316"; g.beginPath(); g.moveTo(0, 0); g.lineTo(260, 130); g.lineTo(260, 330); g.lineTo(0, 200); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#c2410c"; g.beginPath(); g.moveTo(520, 0); g.lineTo(260, 130); g.lineTo(260, 330); g.lineTo(520, 200); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.moveTo(60, 80); g.lineTo(200, 150); g.lineTo(200, 210); g.lineTo(60, 140); g.closePath(); g.fill(); g.stroke(); txt("CANTINA", 130, 150, 28, 900, NAVY); g.restore(); }
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[wt(11, "rodaram"), "click"], [wt(11, "pousou"), "desce"], [wt(11, "explicar"), "ding"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tRo = wt(11, "rodaram"), tCa = wt(11, "Cardapio"), tPo = wt(11, "pousou"), tEx = wt(11, "explicar"), tCu = wt(11, "cumprida");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tPo - .3, 960, 540, 1], [tPo + 1.2, 960, 600, 1.1], [FIMC[11], 960, 600, 1.12]]);
    ceu(t, cam); g.fillStyle = "#166534"; g.fillRect(-800, 820, 3600, 800);
    cantina(1140, 560, 1);
    const desce = eio(seg(t, tPo - .4, tPo + 1)), bate = tCu - .15;
    nave(lerp(1700, 1400, desce), lerp(260, 470, desce), .45, t, { rot: lerp(-.15, 0, desce), fogo: desce < 1 }, () => { caio(120, 100, .34, [[INI[11], "feliz"], [tCu - .05, "orgulhosa"]], t); duda(-160, 100, .34, [[INI[11], "feliz"], [tCu - .05, "animada"]], t); });
    if (t < tPo) telaSaida(240, 250, 560, 480, ["Cardápio de hoje:", "arroz", "feijão", "frango", "suco"], (t - tRo) * 1.4, t);
    tela(); rota(420, ROTA_Y, 1080, 4, t, seg(t, tEx, tEx + .4));
    palavra("MISSÃO CUMPRIDA!", 960, 190, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 1400, 420);
    pilula("cada um sabia explicar cada bloco", 760, 300, seg(t, tEx - .1, tEx + .3) * (1 - seg(t, tCu - .3, tCu)), YEL, 38);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "carro"), "pop"], [wt(12, "jogo"), "pop"], [wt(12, "empresas"), "pop"], [wt(12, "ensinar"), "ding"]]; },
  draw(t) {
    const tCr = wt(12, "carro"), tJo = wt(12, "jogo"), tEm = wt(12, "empresas");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tCr - .3, 600, 520, 1.06], [tJo - 1, 620, 520, 1.06], [tJo - .3, 960, 520, 1.06], [tEm - 1, 980, 520, 1.06], [tEm - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#e0f2fe");
    cartaoBranco(480, 500, 440, 520, seg(t, tCr - .1, tCr + .4), -.02, () => { txt("🚗 no carro", 0, -210, 32, 900, NAVY); emoji("🚗", 0, -60, 150); pilula("dirige = piloto", 0, 90, 1, "#dbeafe", 30, NAVY); pilula("olha o mapa = navegador", 0, 170, 1, YEL, 28); });
    cartaoBranco(960, 500, 440, 520, seg(t, tJo - .1, tJo + .4), .02, () => { txt("🎮 jogo cooperativo", 0, -210, 32, 900, NAVY); emoji("⚔️", -80, -60, 110); emoji("💚", 80, -60, 110); pilula("um ataca", 0, 90, 1, "#fee2e2", 30, NAVY); pilula("o outro cuida do time", 0, 170, 1, "#dcfce7", 28, NAVY); });
    cartaoBranco(1440, 500, 440, 520, seg(t, tEm - .1, tEm + .4), -.02, () => { txt("🏢 empresas de tecnologia", 0, -210, 28, 900, NAVY); emoji("👥", -70, -60, 110); emoji("💻", 70, -50, 100); pilula("erra menos", 0, 90, 1, "#dcfce7", 30, NAVY); pilula("ensina quem começa", 0, 170, 1, YEL, 28); });
    tela();
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tCr - .4, tCr)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 6 é clicado, a nave decola levando a faixa "MISSÃO 6 ✓", e o Caio e a
   Duda pulam da nave e batem as mãos. Som de fechamento: "fecho". */
CENAS[13] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[13] + .1, "whoosh"], [wt(13, "duplas") - .1, "pop"], [wt(13, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .8, "zum"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tDu = wt(13, "duplas"), tPo = wt(13, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[13], 960, 560, .95], [FIM, 960, 580, 1], [FIM + 6, 960, 600, 1.05]]);
    ceu(t, cam); g.fillStyle = "#166534"; g.fillRect(-800, 900, 3600, 800);
    const voa = eio(seg(t, v + .8, v + 2.6));
    nave(lerp(1500, 2400, voa), lerp(700, 260, voa), .5, t, { rot: -.15 * voa, fogo: voa > 0 }, () => { if (t < v + 2.3) { caio(120, 100, .34, [[INI[13], "feliz"]], t); duda(-160, 100, .34, [[INI[13], "animada"]], t); } g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-260, 150, 520, 90, 18); g.fill(); g.stroke(); txt("MISSÃO 6 ✓", 0, 196, 52, 900, NAVY); });
    tela();
    const corre = eio(seg(t, v + 1.9, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    if (t > v + 1.9) { caio(lerp(-150, 800, corre), 960 - pulo, .55, [[INI[13], "maravilhada"], [tBate - .1, "feliz"]], t, corre < 1 ? 1 : 0); virado(lerp(2070, 1000, corre), () => duda(lerp(2070, 1000, corre), 960 - pulo, .53, [[INI[13], "maravilhada"], [tBate - .1, "feliz"]], t, corre < 1 ? 1 : 0)); }
    estouro(900, 680 - pulo, t, tBate, "#fde047"); confete(t, tBate, 900, 640);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[13] + .1, INI[13] + .5), 70);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    pilula("👥 formem as duplas", 960, 450, seg(t, tDu - .1, tDu + .3) * (1 - seg(t, tCl + .2, tCl + .5)), "#fff", 40, NAVY);
    botaoMissao("Missão 6", 960, 580, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 580);
  } };

comTransicoes(CENAS, { 1: "cortina", 3: "iris", 6: "wipe", 9: "cortina", 10: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
