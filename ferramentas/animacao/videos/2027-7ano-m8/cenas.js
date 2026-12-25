/* ============================================================================
   7º ano · Missão 8 · O PLACAR DO QUIZ: O PROGRAMA QUE CONTA OS PONTOS! — animação em código (25/12/2026)
   MUNDO DO VÍDEO: a Estação do Placar. As duas listas são dois trens lado a lado: o dourado (gabarito) e o azul (respostas),
   com vagões numerados de 1 a 4. Um robozinho fiscal com lanterna é a variável i; o painel da plataforma é o contador.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   3D "no nosso estilo" (regra de 25/12/2026): só nos OBJETOS — os trens, a lanterna, a caneta, a moeda, o tênis e o celular.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
const gira = (t, f) => Math.sin(t * 1.5 + (f || 0)) * 24;            // toda peça 3D balança devagar: nunca fica parada
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], cl(k)))).join(",")})`; };
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
const COR_REP = "#5b80a5", COR_SE = "#5ba55b", COR_LISTA = "#745ba5", VERM_E = "#b91c1c", VERDE_E = "#15803d";
const GAB = ["B", "A", "D", "C"], RES = ["B", "C", "D", "C"], CERTO = [1, 0, 1, 1];

/* ================= A ESTAÇÃO ================= */
const XV = [520, 792, 1064, 1336], YO = 300, YA = 722, SV = .58, XL = 206, XP = 1690;
/** estação: céu com morros (fundo), trilhos e a plataforma no meio. luz 0 = noite, 1 = dia */
function estacao(t, cam, luz, lua) { luz = luz || 0; const [cx, cy, z] = cam; fundoCor(mix("#141b4d", "#7dd3fc", luz), mix("#3b2f7a", "#fef3c7", luz));
  camCamada(cx, cy, z, t, .3); for (let i = 0; i < 60; i++) { const a = (1 - luz) * (.35 + .65 * Math.sin(t * (1.4 + hash(i)) + i)); if (a > 0) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(hash(i + 5) * 2500 - 300, hash(i + 70) * 620 - 40, 2 + 3 * hash(i), 0, 7); g.fill(); } }
  g.fillStyle = mix("#fef3c7", "#fde047", luz); g.beginPath(); g.arc(lua || (luz > .5 ? 330 : 1010), 128, 46, 0, 7); g.fill();
  for (let i = 0; i < 4; i++) { const x = ((i * 700 + t * 9) % 2800) - 400, y = 210 + (i % 2) * 90; g.fillStyle = mix("#2f3a86", "#ffffff", luz); g.save(); g.globalAlpha = .75; g.beginPath(); g.arc(x, y, 40, 0, 7); g.arc(x + 48, y - 18, 52, 0, 7); g.arc(x + 104, y, 38, 0, 7); g.fill(); g.restore(); }
  camCamada(cx, cy, z, t, .6); g.fillStyle = mix("#2a2566", "#86efac", luz); for (let i = -1; i < 6; i++) { g.beginPath(); g.ellipse(i * 520 + 100, 470, 420, 210 + (i % 2) * 50, 0, 0, 7); g.fill(); }
  camCamada(cx, cy, z, t, 1); g.fillStyle = mix("#231d57", "#8fcf74", luz); g.fillRect(-1600, 372, 5200, 1500);
  [YO + 97, YA + 97].forEach(y => { g.fillStyle = mix("#3f3580", "#a16207", luz); for (let i = -20; i < 60; i++) g.fillRect(i * 62, y - 4, 34, 26); g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 4; g.fillRect(-1600, y - 4, 5200, 12); g.strokeRect(-1600, y - 4, 5200, 12); });
  g.fillStyle = mix("#5b51b8", "#f3dfb8", luz); g.strokeStyle = NAVY; g.lineWidth = 6; rr(-1600, 424, 5200, 192, 0); g.fill(); g.stroke(); g.fillStyle = YEL; for (let i = -20; i < 60; i++) { g.fillRect(i * 80, 430, 46, 10); g.fillRect(i * 80, 600, 46, 10); } }
const angT = (t, f) => Math.sin(t * 1.1 + (f || 0)) * 5;
/** um vagão com a letra pintada no painel */
function vagao(q, x, y, s, t, i, letra, kl, luz) { const a = angT(t, q === "Ouro" ? 0 : 1), sol = Math.abs(Math.sin(t * 2.2 + i * .8)) * 3; if (luz > 0) brilho(x, y, 330 * s, luz, t); peca3d("vagao" + q, a, x, y - sol, s);
  if (letra && kl > 0) { const px = Math.sin(a * Math.PI / 180) * 90 * s, z = back(cl(kl)); g.save(); g.translate(x + px, y - 27 * s - sol); g.scale(z * Math.cos(a * Math.PI / 180), z); tz(letra, 0, 6 * s, 150 * s, 900, q === "Ouro" ? "#b45309" : "#1d4ed8"); g.restore(); } }
/** trem inteiro, com a locomotiva na frente (à esquerda). dx = quanto falta para chegar; o = { letra(i), kl(i), luz(i), anda } */
function trem(t, q, y, o) { o = o || {}; const dx = o.dx || 0, f = q === "Ouro" ? 0 : 1; if (o.anda) for (let j = 0; j < 5; j++) { const u = (t * .9 + j / 5) % 1; g.save(); g.globalAlpha *= (1 - u) * .8; g.fillStyle = "#e2e8f0"; g.beginPath(); g.arc(XL - 74 + dx + u * 150, y - 120 - u * 70, 14 + u * 30, 0, 7); g.fill(); g.restore(); } else for (let j = 0; j < 3; j++) { const u = (t * .45 + j / 3 + f * .2) % 1; g.save(); g.globalAlpha *= (1 - u) * .6; g.fillStyle = "#e2e8f0"; g.beginPath(); g.arc(XL - 72 + dx + Math.sin(u * 6 + j) * 10, y - 118 - u * 60, 9 + u * 20, 0, 7); g.fill(); g.restore(); }
  g.save(); g.translate(XL + dx, y + 1 - (o.anda ? Math.abs(Math.sin(t * 16)) * 4 : 0)); g.scale(-1, 1); peca3d("loco" + q, angT(t, f), 0, 0, .5); g.restore();
  for (let i = 0; i < 4; i++) vagao(q, XV[i] + dx, y, SV, t, i, o.letra ? o.letra(i) : null, o.kl ? o.kl(i) : 1, o.luz ? o.luz(i) : 0); }
const numeros = (t, k, at) => { for (let i = 0; i < 4; i++) { const kk = k(i); if (kk <= 0) continue; [[YO - 86], [YA - 86]].forEach(([y]) => { g.save(); g.translate(XV[i] - 118, y + 6); g.scale(back(cl(kk)), back(cl(kk))); if (at === i) brilho(0, 0, 80, .9, t); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); g.stroke(); tz(String(i + 1), 0, 3, 42, 900, NAVY); g.restore(); }); } };
/** as quatro vagas "acertou?" na plataforma. ks(i) = 0..1 do ✅/❌ */
function vagas(t, k, ks, at) { for (let i = 0; i < 4; i++) { const kk = k(i); if (kk <= 0) continue; const x = XV[i] + 62, y = 518; g.save(); g.translate(x, y); g.scale(back(cl(kk)), back(cl(kk))); if (at === i) brilho(0, 0, 110, .8, t); g.fillStyle = "rgba(255,255,255,.9)"; rr(-52, -52, 104, 104, 20); g.fill(); g.setLineDash([13, 9]); g.lineDashOffset = -t * 12; g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.setLineDash([]); const s = ks(i); if (s > 0) visto(0, 0, 38, s, !CERTO[i]); else tz("?", 0, 4, 60, 900, "#94a3b8"); g.restore(); } }
/** o fiscal: robozinho com a lanterna; ele é a variável i */
function fiscal(t, x, n, k, y, s) { if (k <= 0) return; y = y || 596; s = s || .37; const z = s * back(cl(k)), kk = z / .37; robo(x, y, z, t, { olhos: "feliz" }); g.save(); g.translate(x + 48 * kk, y - 66 * kk); g.rotate(-.35 + Math.sin(t * 2.6) * .2); peca3d("lanterna", Math.sin(t * 1.5) * 18, 0, 0, .13 * kk); g.restore();
  g.save(); g.translate(x, y - 176 * kk); g.scale(kk, kk); g.fillStyle = "#0f172a"; g.strokeStyle = YEL; g.lineWidth = 5; rr(-52, -26, 104, 52, 16); g.fill(); g.stroke(); tz("i = " + n, 0, 3, 38, 900, YEL); g.restore(); }
/** painel da plataforma (o contador), com plaquinhas que viram. evs = [[tempo, valor]…], a primeira é o valor inicial */
function contador(t, x, y, s, evs, o) { o = o || {}; let j = 0; evs.forEach(([tt], i) => { if (t >= tt) j = i; }); const [tv, v] = evs[j], ant = j ? evs[j - 1][1] : v, k = j ? seg(t, tv, tv + .32) : 1, luz = j ? pisca(t, tv, tv + 1) : 0;
  g.save(); g.translate(x, y); g.scale(s, s); if (luz > 0) brilho(0, 20, 300, luz, t, o.ruim && o.ruim(v) ? "248,113,113" : null); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = "#475569"; [-90, 90].forEach(xx => { rr(xx - 12, -240, 24, 90, 6); g.fill(); g.stroke(); });
  g.fillStyle = "#1e293b"; rr(-170, -170, 340, 350, 30); g.fill(); g.stroke(); g.fillStyle = YEL; rr(-150, -152, 300, 72, 18); g.fill(); g.stroke(); tz(o.tit || "acertos", 0, -113, 48, 900, NAVY);
  const ruim = o.ruim && o.ruim(v), placa = (txtv, dy, h, ky) => { g.save(); g.translate(0, 50); g.scale(1, ky); g.beginPath(); g.rect(-110, dy, 220, h); g.clip(); g.fillStyle = "#0f172a"; rr(-105, -108, 210, 216, 20); g.fill(); tz(String(txtv), 0, 8, 200, 900, ruim ? "#fca5a5" : "#fde68a"); g.restore(); };
  placa(v, -110, 110, 1); placa(k < 1 ? ant : v, 0, 110, 1); if (k < .5) placa(ant, -110, 110, 1 - k * 2); else if (k < 1) placa(v, 0, 110, k * 2 - 1);
  g.strokeStyle = "#334155"; g.lineWidth = 6; g.beginPath(); g.moveTo(-108, 50); g.lineTo(108, 50); g.stroke(); for (let i = 0; i < 8; i++) { g.fillStyle = Math.floor(t * 3 + i) % 3 ? "#fbbf24" : "#fff7cc"; g.beginPath(); g.arc(-140 + i * 40, 165, 6, 0, 7); g.fill(); } g.restore(); }
const lista = (nome, i) => ["na lista", { s: nome, tipo: "var" }, "obter nº", { s: i || "i", tipo: "num" }];

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [wt(0, "placar") - .1, "pop"], [wt(0, "quiz"), "ding"], [wt(0, "conta"), "tec"], [wt(0, "pontos"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 300, .55], [FIMC[0], 960, 302, .58, "out"]]), cheg = eout(seg(t, -.4, 2.6)), anda = t < 2.4 ? 1 : 0;
    estacao(t, cam, 0, -3000); trem(t, "Ouro", YO, { dx: (1 - cheg) * 2300, anda }); trem(t, "Azul", YA, { dx: (1 - eout(seg(t, -.1, 3))) * 2500, anda });
    contador(t, 1730, 520, 1.05, [[0, "?"], [wt(0, "conta"), 1], [wt(0, "conta") + .4, 2], [wt(0, "pontos") + .3, 3]]);
    tela(); letraJanela("O PLACAR DO QUIZ", 960, 235, 158, seg(t, .15, .7), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fef9c3"); gr.addColorStop(1, "#fbbf24"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const x = ((i * w / 12 - tt * 90) % (w * 14 / 12) + w * 14 / 12) % (w * 14 / 12) - w / 12; c2.fillStyle = i % 2 ? "#2563eb" : "#f97316"; c2.beginPath(); c2.roundRect(x, h * .5, w / 14, h * .3, 10); c2.fill(); c2.fillStyle = "#1e2a4a"; c2.beginPath(); c2.arc(x + w / 56, h * .84, 11, 0, 7); c2.arc(x + w / 18, h * .84, 11, 0, 7); c2.fill(); } }, t);
    palavraMascara("O PROGRAMA QUE CONTA OS PONTOS!", 960, 386, seg(t, wt(0, "programa") - .3, wt(0, "programa") + .4), 56);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 858, 800, 80, 40); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 900, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O QUIZ DA DUDA ================= */
function quadroQuiz(t, vel, tit, extra) { if (tit > 0) { g.save(); g.globalAlpha *= tit; tz("QUIZ DA TURMA", 960, 200, 60, 900, "#fef9c3"); g.restore(); } if (extra) extra(); else { g.strokeStyle = "rgba(254,249,195,.5)"; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(560, 280 + i * 56); g.lineTo(1080 + 180 * Math.sin(i * 2 + 1), 280 + i * 56); g.stroke(); } } if (vel) relogioParede(1390, 285, 80, t, vel); }
function folha(x, y, rot, s, t, corr) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-90, -115, 180, 230, 12); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; rr(-66, -92, 100, 14, 7); g.fill(); for (let i = 0; i < 4; i++) { const y2 = -52 + i * 42; g.fillStyle = "#94a3b8"; g.beginPath(); g.arc(-58, y2, 9, 0, 7); g.fill(); g.fillStyle = "#cbd5e1"; rr(-38, y2 - 7, 70, 14, 7); g.fill(); if (corr > i) { g.strokeStyle = i === 1 ? "#dc2626" : "#16a34a"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); if (i === 1) { g.moveTo(48, y2 - 10); g.lineTo(68, y2 + 10); g.moveTo(68, y2 - 10); g.lineTo(48, y2 + 10); } else { g.moveTo(46, y2); g.lineTo(55, y2 + 10); g.lineTo(72, y2 - 12); } g.stroke(); } } g.restore(); }
function mesa(x, y, w) { g.fillStyle = "#d08a45"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(x - w / 2, y, w, 44, 14); g.fill(); g.stroke(); g.fillStyle = "#8a5a34"; [-w / 2 + 40, w / 2 - 80].forEach(a => { rr(x + a, y + 44, 40, 190, 8); g.fill(); g.stroke(); }); }
const pilha = (x, y, n, t) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fff" : "#f1f5f9"; g.strokeStyle = NAVY; g.lineWidth = 4; const dx = Math.sin(i * 2.4) * 9 + Math.sin(t * 2 + i * .3) * i * .25; rr(x - 100 + dx, y - 16 - i * 14, 200, 15, 4); g.fill(); g.stroke(); } };
CENAS[1] = { chip: "O QUIZ DA DUDA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "quiz") - .1, "pop"], [wt(1, "Quiz", 1), "ding"], [wt(1, "quatro"), "tec"], [15.4, "pop"], [15.65, "pop"], [15.95, "pop"], [16.3, "pop"], [wt(1, "corrigia"), "rasga"], [wt(1, "resposta", 1), "tec"], [wt(1, "turma", 1), "desce"], [wt(1, "demorar"), "tique"], [wt(1, "aula"), "tique"]]; },
  draw(t) {
    const tQz = wt(1, "Quiz", 1), tEl = wt(1, "dela"), tQt = wt(1, "quatro"), tAl = wt(1, "alternativas"), tL = [15.4, 15.6, 15.9, 16.3], tMa = wt(1, "Mas"), tCo = wt(1, "corrigia"), tTu = wt(1, "turma", 1), tDe = wt(1, "demorar");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tMa - .3, 960, 540, 1.02], [tMa + .4, 860, 610, 1.2], [tTu - .1, 860, 610, 1.22], [tTu + .5, 960, 540, 1], [tDe - .1, 960, 540, 1], [tDe + .6, 760, 600, 1.6], [FIMC[1], 760, 600, 1.64]]);
    salaAula(t, cam, () => quadroQuiz(t, t > tDe ? 5 : .6, 1));
    const cresce2 = Math.floor(lerp(3, 17, eout(seg(t, tTu - .2, tTu + .9))));
    duda(760, 900, .8, [[INI[1], "feliz"], [tQz - .05, "explicando"], [tMa - .05, "foco"], [tTu - .05, "surpresa"], [tDe - .1, "triste"]], t);
    mesa(1010, 800, 900); if (t > tMa - .6) { pilha(1290, 800, t < tTu - .2 ? 5 : cresce2, t); const n = Math.floor(Math.max(0, t - tCo) / 1.05), u = (Math.max(0, t - tCo) / 1.05) % 1, ks = seg(t, tMa - .5, tMa - .1); if (t < tDe) { g.save(); g.globalAlpha *= ks; folha(1010, 690, -.04, .9, t, t > tCo ? u * 5 : 0); if (t > tCo) { const y2 = 690 + (-52 + Math.min(3, Math.floor(u * 5)) * 42) * .9; peca3d("caneta", gira(t), 1010 + 58 + 62 + Math.sin(t * 16) * 5, y2 - 92 + Math.cos(t * 16) * 5, .5, 0); } g.restore(); } else folha(1010, 790, -.4, .5, t, 2); }
    tela();
    termoIngles("quiz", "jogo de perguntas", "e respostas", 1420, 430, surge(t, tQz, tEl + .3), .82);
    const kc = surge(t, tEl + .5, tMa - .1); if (kc > 0) cartaoBranco(1500, 440, 620, 470, kc, .015, () => { txt("4 PERGUNTAS", 0, -178, 50, 900, "#1d4ed8"); for (let i = 0; i < 4; i++) { const y = -96 + i * 84, kk = seg(t, tQt - .1 + i * .13, tQt + .2 + i * .13); if (kk <= 0) continue; g.save(); g.globalAlpha *= cl(kk * 2); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(-248, y, 30, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), -248, y + 3, 38, 900, NAVY); ["A", "B", "C", "D"].forEach((l, j) => { const kl = seg(t, tL[j] - .1, tL[j] + .2), z = kl > 0 ? back(kl) : 1; g.save(); g.translate(-140 + j * 118, y); g.scale(z, z); g.fillStyle = kl > 0 ? ["#fecaca", "#bfdbfe", "#bbf7d0", "#fde68a"][j] : "#f1f5f9"; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); g.stroke(); txt(l, 0, 3, 40, 900, kl > 0 ? NAVY : "#cbd5e1"); g.restore(); }); g.restore(); } });
    pilula("tudo na mão, resposta por resposta", 960, 890, surge(t, wt(1, "mao"), tTu - .1), YEL, 44); pilula("a aula toda!", 1250, 330, seg(t, wt(1, "aula") - .1, wt(1, "aula") + .3), "#fecaca", 60, "#991b1b");
  } };
function relogioParede(x, y, r, t, vel) { g.save(); g.translate(x, y); g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(Math.sin(a) * r * .76, -Math.cos(a) * r * .76); g.lineTo(Math.sin(a) * r * .88, -Math.cos(a) * r * .88); g.stroke(); } g.lineCap = "round"; const b = t * vel; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(b / 12 + 1) * r * .45, -Math.cos(b / 12 + 1) * r * .45); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(b) * r * .68, -Math.cos(b) * r * .68); g.stroke(); g.restore(); }

/* ================= cena 2 — A IDEIA E OS DOIS TRENS ================= */
function placaTrem(s, sub, x, y, k, cor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `900 46px ${F}`; const w1 = g.measureText(s).width; g.font = `800 34px ${F}`; const w = w1 + g.measureText(sub).width + 90; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-w / 2, -40, w, 80, 20); g.fill(); g.stroke(); g.fillStyle = cor; rr(-w / 2 + 6, -34, w1 + 44, 68, 15); g.fill(); tz(s, -w / 2 + 28, 3, 46, 900, "#fff", "left"); tz(sub, -w / 2 + w1 + 66, 3, 34, 800, NAVY, "left"); g.restore(); }
CENAS[2] = { chip: "A IDEIA DO CAIO",
  sons() { return [[wt(2, "ideia"), "ding"], [wt(2, "confere"), "tec"], [wt(2, "conta"), "tec"], [wt(2, "usa") - .2, "whoosh"], [wt(2, "trens") - .5, "voa"], [wt(2, "dourado"), "ding"], [wt(2, "gabarito"), "pop"], [wt(2, "outro"), "ding"], [wt(2, "respostas", 2), "pop"]]; },
  draw(t) {
    const tId = wt(2, "ideia"), tPr = wt(2, "programa"), tCf = wt(2, "confere"), tCt = wt(2, "conta"), tUs = wt(2, "usa"), tM = tUs - .1, tDu = wt(2, "duas"), tDo = wt(2, "dourado"), tGa = wt(2, "gabarito"), tCe = wt(2, "certas"), tOu = wt(2, "outro"), tRe = wt(2, "respostas", 2), tJo = wt(2, "jogador");
    if (t < tM + .45) { const cam = camAt(t, [[INI[2], 960, 540, 1], [tM - .5, 960, 545, 1.03], [tM + .4, 960, 598, 7.5, "in"]]); salaAula(t, cam, () => quadroQuiz(t, .6, 1));
      duda(520, 900, .72, [[INI[2], "triste"], [tId - .05, "surpresa"], [tPr, "curiosa"], [tCt, "feliz"]], t); virado(1400, () => caio(1400, 900, .72, [[INI[2], "pensando"], [tId - .15, "animada"], [tPr + .2, "explicando"]], t)); marca("lampada", 1400, 500, surge(t, tId - .1, tCf), t);
      mesaPC(960, 820, 1.6, () => { g.fillStyle = "#1e1b4b"; g.fillRect(-112, -70, 224, 140); const n = Math.floor(seg(t, tCf, tCt) * 4 + .01); for (let i = 0; i < 4; i++) { const x = -78 + i * 52; g.fillStyle = "#fbbf24"; rr(x - 20, -52, 40, 28, 6); g.fill(); g.fillStyle = "#3b82f6"; rr(x - 20, 24, 40, 28, 6); g.fill(); if (i < n) visto(x, 0, 14, 1, !CERTO[i]); } }); }
    else { const cam = camAt(t, [[tM + .4, 960, 540, .55], [tM + 1.3, 960, 548, .98, "out"], [FIMC[2], 960, 545, 1]]); estacao(t, cam, 0); const c1 = eout(seg(t, tM + .4, wt(2, "trens") - .1)), c2 = eout(seg(t, tM + .7, wt(2, "trens") + .3));
      trem(t, "Ouro", YO, { dx: (1 - c1) * 1900, anda: c1 < .98, luz: i => .8 * surge(t, tDo, tOu - .2) }); trem(t, "Azul", YA, { dx: (1 - c2) * 1900, anda: c2 < .98, luz: () => .8 * seg(t, tOu, tOu + .3) }); contador(t, XP, 520, .8, [[0, 0]]);
      placaTrem("GABARITO", "a lista das respostas certas", 930, 512, seg(t, tGa - .1, tGa + .3) * (1 - seg(t, tOu - .3, tOu)), "#d97706"); placaTrem("RESPOSTAS", "a lista do jogador", 930, 512, seg(t, tRe - .1, tRe + .3), "#2563eb"); }
    clarao(t, tM + .42, .5, "#e0e7ff"); tela();
    pilula("confere as respostas e conta os pontos", 960, 892, surge(t, tCf, tM - .1), YEL, 44); pilula("duas listas do mesmo tamanho", 960, 890, surge(t, wt(2, "mesmo"), tDo - .2), "#fff", 44, NAVY);
  } };

/* ================= cena 3 — AS LETRAS E AS POSIÇÕES ================= */
const tG3 = () => [47.3, 47.6, 47.9, 48.3], tR3 = () => [50.6, 50.9, 51.3, 51.6], tP3 = () => [54.7, 55.1, 55.5, 56.2];
CENAS[3] = { chip: "GABARITO E RESPOSTAS",
  sons() { return [...tG3().map(q => [q, "pop"]), ...tR3().map(q => [q, "pop"]), ...tP3().map(q => [q, "ding"]), [wt(3, "posicao"), "zum"]]; },
  draw(t) {
    const G = tG3(), R = tR3(), P = tP3(), tGa = wt(3, "gabarito"), tNa = wt(3, "Nas"), tCa = wt(3, "Cada"), tPo = wt(3, "posicao");
    const cam = camAt(t, [[INI[3], 960, 545, 1], [tGa - .1, 960, 545, 1], [tGa + .7, 950, 520, 1.04], [tNa - .1, 950, 520, 1.04], [tNa + .7, 955, 562, 1.04], [tCa - .1, 955, 562, 1.04], [tCa + .6, 960, 545, 1], [FIMC[3], 960, 545, 1.01]]); const at = P.filter(q => t > q - .1).length - 1;
    estacao(t, cam, 0); trem(t, "Ouro", YO, { letra: i => GAB[i], kl: i => seg(t, G[i] - .12, G[i] + .22), luz: i => pisca(t, G[i], G[i] + .35) }); trem(t, "Azul", YA, { letra: i => RES[i], kl: i => seg(t, R[i] - .12, R[i] + .22), luz: i => pisca(t, R[i], R[i] + .35) });
    numeros(t, i => seg(t, P[i] - .12, P[i] + .22), at < 4 && t < P[3] + 1 ? at : -1); vagas(t, i => seg(t, P[3] + .5 + i * .12, P[3] + .8 + i * .12), () => 0, -1); contador(t, XP, 520, .8, [[0, 0]]);
    placaTrem("GABARITO", "respostas certas", 900, 512, surge(t, INI[3] + .3, tNa - .1), "#d97706"); placaTrem("RESPOSTAS", "do jogador", 900, 512, surge(t, tNa + .2, tCa), "#2563eb");
    tela(); pilula("posição: o número do vagão", 960, 890, surge(t, tPo, FIMC[3] - .1), YEL, 46);
  } };

/* ================= cena 4 — COMPARAR ================= */
CENAS[4] = { chip: "COMPARAR",
  sons() { return [[INI[4] + .05, "whoosh"], [wt(4, "comparar"), "ding"], [wt(4, "posicao"), "tec"], [wt(4, "iguais"), "pop"], [wt(4, "diferentes"), "pop"], [wt(4, "maior"), "pop"], [wt(4, "pergunta"), "misterio"], [wt(4, "gabarito"), "pop"], [wt(4, "igual"), "zum"], [wt(4, "respostas"), "pop"]]; },
  draw(t) {
    const tCo = wt(4, "comparar"), tPo = wt(4, "posicao"), tC2 = wt(4, "Comparar", 1), tQ = [wt(4, "iguais"), wt(4, "diferentes"), wt(4, "maior")], tAq = wt(4, "Aqui"), tPe = wt(4, "pergunta"), tGa = wt(4, "gabarito"), tRe = wt(4, "respostas"), tI2 = wt(4, "igual");
    const cam = camAt(t, [[INI[4], 960, 540, 1], [FIMC[4], 960, 540, 1.03]]); telaGrandeFundo(t, cam, "#e8edff");
    const k1 = surge(t, INI[4] + .2, tC2 - .1); if (k1 > 0) { g.save(); g.globalAlpha *= k1; for (let i = 0; i < 4; i++) { const x = 390 + i * 380, luz = pisca(t, tPo + i * .3, tPo + .3 + i * .3); vagao("Ouro", x, 392, .66, t, i, GAB[i], 1, luz); vagao("Azul", x, 700, .66, t, i, RES[i], 1, luz); const u = seg(t, tPo + i * .3 - .1, tPo + i * .3 + .25); if (u > 0) { g.save(); g.globalAlpha *= u; g.strokeStyle = "#7c3aed"; g.lineWidth = 12; g.lineCap = "round"; const h = 32, m = Math.sin(t * 5) * 3; g.beginPath(); g.moveTo(x, 551 - h); g.lineTo(x, 551 + h); g.stroke(); [-1, 1].forEach(q => { g.beginPath(); g.moveTo(x - 16, 551 + q * (h - 16 + m)); g.lineTo(x, 551 + q * (h + m)); g.lineTo(x + 16, 551 + q * (h - 16 + m)); g.stroke(); }); g.restore(); } g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x - 134, 302, 34, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), x - 134, 305, 44, 900, NAVY); } g.restore(); }
    [["=", "IGUAIS", ["B", "B"], "#16a34a"], ["≠", "DIFERENTES", ["A", "C"], "#dc2626"], [">", "QUAL É MAIOR", ["9", "5"], "#7c3aed"]].forEach(([s, n, par, cor], i) => { const k = surge(t, tC2 + .15 + i * .2, tAq - .1), lz = seg(t, tQ[i] - .1, tQ[i] + .2); if (k > 0) cartaoBranco(380 + i * 580, 570 - 14 * Math.sin(Math.PI * lz), 500, 470, k, (i - 1) * .02, () => { g.globalAlpha *= .22 + .78 * lz; txt(par[0], -140, -60, 130, 900, NAVY); txt(par[1], 140, -60, 130, 900, NAVY); g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, -60, 62 + 4 * Math.sin(t * 5 + i), 0, 7); g.fill(); g.stroke(); txt(s, 0, -56, 92, 900, "#fff"); txt(n, 0, 130, 52, 900, cor); }); });
    const k3 = seg(t, tAq - .1, tAq + .3); if (k3 > 0) { g.save(); g.globalAlpha *= k3; const lg = pisca(t, tGa, tI2), lr = pisca(t, tRe - .5, FIMC[4]); vagao("Ouro", 500, 560, 1.25, t, 0, "B", 1, lg); vagao("Azul", 1420, 560, 1.25, t, 1, "B", 1, lr); g.restore(); const ki = seg(t, tI2 - .3, tI2 + .1); if (ki > 0) { g.save(); g.translate(960, 540); g.scale(back(cl(ki)), back(cl(ki))); brilho(0, 0, 190, .9, t); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 100 + 5 * Math.sin(t * 5), 0, 7); g.fill(); g.stroke(); txt("=?", 0, 6, 104, 900, NAVY); g.restore(); } }
    tela(); palavraMascara("COMPARAR", 960, 182, surge(t, tCo, tAq - .2), 104); pilula("posição por posição", 960, 896, surge(t, tPo, tC2 - .1), YEL, 46);
    pilula("vagão do gabarito", 500, 850, seg(t, tGa - .2, tGa + .2), "#fff", 44, "#b45309"); pilula("vagão das respostas", 1420, 850, seg(t, tRe - .5, tRe - .1), "#fff", 44, "#1d4ed8");
  } };

/* ================= cena 5 — O CONTADOR ================= */
CENAS[5] = { chip: "O CONTADOR",
  sons() { return [[INI[5] + .1, "whoosh"], [wt(5, "contar"), "tec"], [wt(5, "perdeu"), "glitch"], [wt(5, "Falta"), "alerta"], [wt(5, "contador"), "ding"], [wt(5, "zero"), "pop"], [wt(5, "aumenta"), "click"], [wt(5, "um", 2), "click"], [wt(5, "acertos", 1), "pop"], [wt(5, "passos"), "pop"], [wt(5, "moedas"), "pop"]]; },
  draw(t) {
    const tCo = wt(5, "contar"), tPe = wt(5, "perdeu"), tFa = wt(5, "Falta"), tCt = wt(5, "contador"), tVa = wt(5, "variavel"), tZe = wt(5, "zero"), tAu = wt(5, "aumenta"), q = [wt(5, "acertos", 1), wt(5, "passos"), wt(5, "moedas")];
    const cam = camAt(t, [[INI[5], 960, 540, 1], [tPe - .3, 960, 540, 1.02], [tPe + .3, 560, 580, 1.5], [tFa - .3, 560, 580, 1.52], [tFa + .4, 960, 540, 1], [FIMC[5], 960, 540, 1.02]]); telaGrandeFundo(t, cam, "#fef3e2");
    const conf = seg(t, tCo, tPe + .3); caio(560, 900, .95, [[INI[5], "explicando"], [tCo - .05, "pensando"], [tPe - .05, "confusa"], [tFa, "curiosa"], [tCt - .05, "maravilhada"], [tAu, "animada"]], t);
    if (t > tCo - .2 && t < tFa + .3) { const some = 1 - seg(t, tFa - .1, tFa + .3); ["1", "2", "2?", "3", "1?", "4?", "3?", "?"].forEach((s, i) => { const k = seg(t, tCo - .1 + i * .28, tCo + .15 + i * .28); if (k <= 0) return; const a = i * .785 + t * (.5 + 1.6 * conf), r = 150 + 30 * Math.sin(t * 3 + i); g.save(); g.globalAlpha *= some * cl(k * 2); g.translate(560 + Math.cos(a) * r * 1.6, 396 + Math.sin(a) * r * .55); g.rotate(Math.sin(t * 4 + i) * .3 * conf); g.scale(back(cl(k)), back(cl(k))); txtC(s, 0, 0, 72, ["#f97316", "#2563eb", "#dc2626", "#16a34a"][i % 4]); g.restore(); }); }
    const kf = surge(t, tFa + .2, tCt - .1); if (kf > 0) { g.save(); g.globalAlpha *= kf; g.setLineDash([22, 16]); g.lineDashOffset = -t * 40; g.strokeStyle = "#94a3b8"; g.lineWidth = 9; rr(1090, 330, 380, 380, 34); g.stroke(); g.setLineDash([]); txt("?", 1280, 530, 190, 900, "#cbd5e1"); txt("onde guardar a conta?", 1280, 770, 42, 800, "#475569"); g.restore(); }
    const kc = seg(t, tCt - .15, tCt + .35); if (kc > 0) { const dy = (1 - EASE.mola(cl(kc))) * -500; contador(t, 1280, 530 + dy, 1, [[0, 0], [tAu + .1, 1], [wt(5, "um", 2) - .1, 2], [wt(5, "um", 2) + .5, 3], [q[0] - .6, 3]], { tit: "contador" }); const kz = surge(t, tZe, tAu + .1); if (kz > 0) etiqueta("começa em zero", 1620, 420, 1400, 560, kz); const k1 = surge(t, tAu + .1, q[0] - .2); if (k1 > 0) { g.save(); g.translate(1580, 560 - Math.abs(Math.sin(t * 5)) * 18); g.scale(back(k1), back(k1)); g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 74, 0, 7); g.fill(); g.stroke(); txt("+1", 0, 4, 78, 900, "#fff"); g.restore(); } }
    /* para contar o quê? objetos */
    [["acertos", 1050], ["passos", 1300], ["moedas", 1550]].forEach(([n, x], i) => { const k = seg(t, q[i] - .15, q[i] + .25); if (k <= 0) return; g.save(); g.translate(x, 830 - Math.abs(Math.sin(t * 2.6 + i)) * 10); g.scale(back(cl(k)), back(cl(k))); if (i === 0) visto(0, 0, 58, 1); else if (i === 1) peca3d("tenis", gira(t), 0, 0, .34); else peca3d("moeda", gira(t, 1), 0, 0, .34); g.restore(); pilula(n, x, 912, k, "#fff", 34, NAVY); });
    tela(); if (t > tPe - .05 && t < tPe + .3) glitch(t, tPe, .25, .5); palavraMascara("CONTADOR", 960, 172, seg(t, tCt - .1, tCt + .5), 104); pilula("a variável que conta de um em um", 560, 306, seg(t, tVa - .1, tVa + .3), "#fff", 42, NAVY);
  } };

/* ================= cena 6 — ALTERAR POR 1 ================= */
const GAV = [["💬", "Mostrar", COR_BLOCO.mostrar], ["🔁", "Repetir", COR_REP], ["🔀", "Decidir", COR_SE], ["📋", "Listas", COR_LISTA], ["📦", "Variáveis", COR_BLOCO.variavel]];
CENAS[6] = { chip: "ALTERAR POR 1",
  sons() { return [[INI[6] + .05, "whoosh"], [wt(6, "alterar") - .1, "pop"], [wt(6, "gaveta"), "zum"], [wt(6, "Variaveis"), "click"], [wt(6, "soma"), "ding"], [wt(6, "Alterar", 1), "click"], [wt(6, "vira"), "tec"], [wt(6, "um", 3), "ding"]]; },
  draw(t) {
    const tAl = wt(6, "alterar"), tGa = wt(6, "gaveta"), tVa = wt(6, "Variaveis"), tSo = wt(6, "soma"), tA2 = wt(6, "Alterar", 1), tVi = wt(6, "vira");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.03]]); telaGrandeFundo(t, cam, "#e8edff");
    janelaEditor(90, 170, 1160, 640, GAV, 4, seg(t, tGa - .1, tGa + .3), t); const kb = seg(t, tAl - .25, tAl + .15), desce = 0;
    bloco(430, 400 + desce, ["alterar", { s: "acertos", tipo: "var" }, "por", { s: "1", tipo: "num", brilho: pisca(t, tSo, tA2) }], kb, t, { cor: COR_BLOCO.variavel, brilho: pisca(t, tAl, tGa) + pisca(t, tA2, tVi) });
    const ks = surge(t, tSo, tA2 - .1); if (ks > 0) { g.save(); g.globalAlpha *= ks; ["acertos", "+", "1"].forEach((s, i) => { const x = [640, 820, 920][i]; g.fillStyle = i === 1 ? "rgba(0,0,0,0)" : i ? YEL : "#fce7f3"; if (i !== 1) { g.strokeStyle = NAVY; g.lineWidth = 5; const w = i ? 90 : 250; rr(x - w / 2, 590, w, 92, 22); g.fill(); g.stroke(); } txt(s, x, 640, 52, 900, NAVY); }); g.restore(); }
    contador(t, 1580, 440, 1, [[0, 0], [tVi + .15, 1]]); const kr = surge(t, tA2 - .1, tVi + .6); if (kr > 0) { g.save(); g.translate(1050, 740); g.scale(back(kr), back(kr)); botaoRodar(0, 0, seg(t, tVi - .15, tVi + .1), t); if (t > tVi - .6) cursorSeta(lerp(160, 30, eout(seg(t, tVi - .6, tVi - .15))), lerp(110, 6, eout(seg(t, tVi - .6, tVi - .15))), 1.1, pisca(t, tVi - .1, tVi + .05)); g.restore(); }
    virado(1580, () => duda(1580, 905, .62, [[INI[6], "curiosa"], [tAl - .05, "explicando"], [tSo - .05, "feliz"], [tA2 - .05, "curiosa"], [tVi + .15, "animada"]], t));
    tela(); pilula("0 vira 1", 670, 880, seg(t, tVi + .1, tVi + .5), YEL, 56);
  } };

function blocoC(x, y, partes, hIn, k, t, cor, brilhoK) {
  if (k <= 0) return; const w = Math.max(blocoLargura(partes), 300), e = EASE.mola ? EASE.mola(cl(k)) : back(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3);
  if (brilhoK > 0) brilho(w / 2, (BL_H + hIn) / 2, w * .7, brilhoK, t);
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(14, 0); g.lineTo(w - 14, 0); g.quadraticCurveTo(w, 0, w, 14); g.lineTo(w, BL_H - 14); g.quadraticCurveTo(w, BL_H, w - 14, BL_H); g.lineTo(40, BL_H); g.lineTo(40, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn + 40); g.lineTo(14, BL_H + hIn + 40); g.quadraticCurveTo(0, BL_H + hIn + 40, 0, BL_H + hIn + 26); g.lineTo(0, 14); g.quadraticCurveTo(0, 0, 14, 0); g.closePath(); g.fill(); g.stroke();
  let xx = 28; g.font = `800 ${BL_F}px ${F}`; partes.forEach(p => { if (typeof p === "string") { txt(p, xx, BL_H / 2 + 2, BL_F, 800, "#fff", "left"); xx += g.measureText(p).width + 18; g.font = `800 ${BL_F}px ${F}`; } else { const ww = g.measureText(p.s).width + 52; if (p.brilho > 0) brilho(xx + ww / 2, BL_H / 2, ww, p.brilho, t); g.fillStyle = p.tipo === "var" ? "rgba(0,0,0,.22)" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(xx, 13, ww, BL_H - 26, (BL_H - 26) / 2); g.fill(); g.stroke(); txt(p.s, xx + ww / 2, BL_H / 2 + 2, BL_F - 2, 800, p.tipo === "var" ? "#fff" : NAVY); g.font = `800 ${BL_F}px ${F}`; xx += ww + 18; } });
  g.restore();
}

/* ================= cenas 7 e 8 — O PROGRAMA ================= */
/** o programa inteiro, bloco a bloco. k = {ac, i, rep, se, som, avi, mos}; br = brilhos; alt = 0..1 do "alterar i por 1" no lugar */
function programa(t, x, y, s, k, br) { br = br || {}; g.save(); g.translate(x, y); g.scale(s, s); const alt = k.alt == null ? 1 : k.alt, hSe = 96, hRep = BL_H + hSe + 40 + 8 + (BL_H + 8) * alt + 6;
  bloco(0, 0, ["definir", { s: "acertos", tipo: "var" }, "para", { s: "0", tipo: "num" }], k.ac, t, { cor: COR_BLOCO.variavel, brilho: br.ac });
  bloco(0, 88, ["definir", { s: "i", tipo: "var" }, "para", { s: "1", tipo: "num" }], k.i, t, { cor: COR_BLOCO.variavel, brilho: br.i });
  blocoC(0, 176, ["repita", { s: "4", tipo: "num" }, "vezes"], hRep, k.rep, t, COR_REP, br.rep);
  if (k.se > 0) { const yS = 176 + BL_H + 6; blocoSe(48, yS, hSe, k.se, t, br.se, br.igual); bloco(96, yS + BL_H + 6, ["alterar", { s: "acertos", tipo: "var" }, "por", { s: "1", tipo: "num" }], k.som, t, { cor: COR_BLOCO.variavel, brilho: br.som });
    if (k.avi > 0) bloco(48 + (1 - alt) * (k.vx || 0), yS + BL_H + hSe + 40 + 8 + (1 - alt) * (k.vy || 0), ["alterar", { s: "i", tipo: "var" }, "por", { s: "1", tipo: "num" }], k.avi, t, { cor: COR_BLOCO.variavel, brilho: br.avi }); }
  bloco(0, 176 + BL_H + hRep + 44, ["mostrar na tela", { s: "acertos", tipo: "var" }], k.mos, t, { cor: COR_BLOCO.mostrar, brilho: br.mos }); [["1º", 670, 42, k.ac], ["2º", 670, 130, k.i], ["3º", 450, 218, k.rep], ["4º", 640, 176 + BL_H + hRep + 86, k.mos]].forEach(([n, xx, yy, kk]) => pilula(n, xx, yy, kk, YEL, 42)); g.restore(); }
function blocoSe(x, y, hIn, k, t, br, ig) { const A = lista("gabarito"), B = lista("respostas"); g.font = `800 ${BL_F}px ${F}`; const wS = g.measureText("se").width, wA = blocoLargura(A), wB = blocoLargura(B), wI = 40, w = 28 + wS + 18 + wA + 14 + wI + 14 + wB + 24, e = EASE.mola(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3); if (br > 0) brilho(w / 2, BL_H / 2, w * .5, br, t);
  g.fillStyle = COR_SE; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(14, 0); g.lineTo(w - 14, 0); g.quadraticCurveTo(w, 0, w, 14); g.lineTo(w, BL_H - 14); g.quadraticCurveTo(w, BL_H, w - 14, BL_H); g.lineTo(40, BL_H); g.lineTo(40, BL_H + hIn); g.lineTo(w * .4, BL_H + hIn); g.lineTo(w * .4, BL_H + hIn + 36); g.lineTo(14, BL_H + hIn + 36); g.quadraticCurveTo(0, BL_H + hIn + 36, 0, BL_H + hIn + 22); g.lineTo(0, 14); g.quadraticCurveTo(0, 0, 14, 0); g.closePath(); g.fill(); g.stroke();
  txt("se", 28, BL_H / 2 + 2, BL_F, 800, "#fff", "left"); let xx = 28 + wS + 18; bloco(xx, 8, A, 1, t, { cor: COR_LISTA, valor: true, brilho: ig }); xx += wA + 14; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(xx - 4, 20, wI + 8, BL_H - 40, 12); g.fill(); g.stroke(); txt("=", xx + wI / 2, BL_H / 2 + 1, 38, 900, NAVY); xx += wI + 14; bloco(xx, 8, B, 1, t, { cor: COR_LISTA, valor: true, brilho: ig }); g.restore(); }
/** coluna da direita: o par de vagões da vez, o fiscal e o painel */
function cantinho(t, n, evs, kf, luz) { g.save(); g.fillStyle = "#312e81"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1360, 150, 500, 740, 34); g.fill(); g.stroke(); g.save(); rr(1360, 150, 500, 740, 34); g.clip(); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .3 * Math.sin(t * 2 + i)})`; g.beginPath(); g.arc(1370 + hash(i) * 480, 160 + hash(i + 9) * 220, 3, 0, 7); g.fill(); } g.fillStyle = "#5b51b8"; g.fillRect(1360, 478, 500, 172); g.fillStyle = YEL; for (let i = 0; i < 8; i++) { g.fillRect(1366 + i * 70, 482, 40, 8); g.fillRect(1366 + i * 70, 638, 40, 8); } g.restore(); g.restore();
  vagao("Ouro", 1540, 370, .68, t, 0, GAB[n - 1], 1, luz); vagao("Azul", 1540, 750, .68, t, 1, RES[n - 1], 1, luz); if (kf > 0) fiscal(t, 1500, n, kf, 640, .33); [370, 750].forEach(y => { g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(1406, y - 88, 28, 0, 7); g.fill(); g.stroke(); txt(String(n), 1406, y - 85, 36, 900, NAVY); }); contador(t, 1762, 552, .42, evs); }
CENAS[7] = { chip: "O PROGRAMA",
  sons() { return [[INI[7] + .1, "whoosh"], [wt(7, "definir") - .1, "pop"], [wt(7, "zero"), "tec"], [wt(7, "definir", 1) - .1, "pop"], [wt(7, "um."), "tec"], [wt(7, "lanterna"), "ding"], [wt(7, "parada"), "tec"]]; },
  draw(t) {
    const tD1 = wt(7, "definir"), tZe = wt(7, "zero"), tD2 = wt(7, "definir", 1), tUm = wt(7, "um."), tOi = wt(7, "O", 1), tCo = wt(7, "como"), tLa = wt(7, "lanterna"), tPa = wt(7, "parada");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]); telaGrandeFundo(t, cam, "#e8edff");
    programa(t, 90, 200, 1.12, { ac: seg(t, tD1 - .2, tD1 + .2), i: seg(t, tD2 - .2, tD2 + .2), rep: 0, se: 0, mos: 0 }, { ac: pisca(t, tD1, tD2 - .2), i: pisca(t, tD2, tCo) });
    const ke = seg(t, tOi - .1, tOi + .4); if (ke > 0) cartaoBranco(540, 610, 860, 230, ke, -.008, () => { g.fillStyle = COR_BLOCO.variavel; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-410, -70, 140, 140, 26); g.fill(); g.stroke(); txt("i", -340, 4, 110, 900, "#fff"); txt("a posição que estamos", -230, -32, 48, 800, NAVY, "left"); txt("conferindo agora", -230, 34, 48, 800, NAVY, "left"); });
    cantinho(t, 1, [[0, "–"], [tZe, 0]], seg(t, tLa - .5, tLa), pisca(t, tPa, FIMC[7])); caio(1160, 905, .66, [[INI[7], "animada"], [tD1 - .05, "explicando"], [tOi, "curiosa"], [tLa, "feliz"]], t);
  } };
CENAS[8] = { chip: "O PROGRAMA",
  sons() { return [[wt(8, "repita") - .1, "pop"], [wt(8, "quatro"), "tec"], [wt(8, "se") - .1, "pop"], [wt(8, "igual"), "zum"], [wt(8, "faca"), "pop"], [wt(8, "alterar", 1) - .1, "pop"], [wt(8, "proximo"), "voa"], [wt(8, "mostrar") - .1, "pop"], [wt(8, "acertos", 1), "ding"]]; },
  draw(t) {
    const tR = wt(8, "repita"), tS = wt(8, "se"), tG = wt(8, "gabarito"), tI = wt(8, "igual"), tFa = wt(8, "faca"), tA = wt(8, "alterar"), tDp = wt(8, "Depois"), tA2 = wt(8, "alterar", 1), tP = wt(8, "proximo"), tM = wt(8, "mostrar");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.01]]); telaGrandeFundo(t, cam, "#e8edff"); const s = lerp(1.12, .8, eio(seg(t, INI[8], INI[8] + .7))), y = lerp(200, 170, eio(seg(t, INI[8], INI[8] + .7)));
    programa(t, lerp(90, 50, eio(seg(t, INI[8], INI[8] + .7))), y, s, { ac: 1, i: 1, rep: seg(t, tR - .2, tR + .2), se: seg(t, tS - .2, tS + .2), som: seg(t, tFa - .1, tFa + .3), avi: seg(t, tA2 - .2, tA2 + .2), mos: seg(t, tM - .2, tM + .2) }, { rep: pisca(t, tR, tS - .3), se: pisca(t, tS, tG), igual: pisca(t, tG, tFa - .2), som: pisca(t, tA, tDp - .1), avi: pisca(t, tA2, tM - .3), mos: pisca(t, tM, FIMC[8]) });
    const n = t > tP ? 2 : 1; cantinho(t, n, [[0, 0], [wt(8, "um"), 1]], 1, pisca(t, tG, tFa));
    caio(1130, 905, .6, [[INI[8], "explicando"], [tS - .05, "curiosa"], [tFa - .05, "animada"], [tDp, "explicando"], [tM - .05, "feliz"]], t);
    if (t > tP - .05 && t < tP + .5) estouro(1500, 560, t, tP, YEL);
  } };

/* ================= cena 9 — O ERRO: A LANTERNA PARADA ================= */
const tQ9 = () => [150.0, 150.6, 151.2, 151.9];
CENAS[9] = { chip: "O ERRO DO CAIO",
  sons() { return [[INI[9] + .1, "whoosh"], [wt(9, "esqueceu"), "desce"], [wt(9, "parada"), "alerta"], ...tQ9().map(q => [q, "tec"]), [wt(9, "quatro", 1), "glitch"], [wt(9, "tres"), "alerta"], [wt(9, "colocou"), "voa"], [wt(9, "volta"), "tec"], [wt(9, "rodou"), "click"]]; },
  draw(t) {
    const tEs = wt(9, "esqueceu"), tLa = wt(9, "lanterna"), tPa = wt(9, "parada"), Q = tQ9(), tDe = wt(9, "Deu"), tMa = wt(9, "mas"), tTr = wt(9, "tres"), tCo = wt(9, "colocou"), tVo = wt(9, "volta"), tRo = wt(9, "rodou");
    const cam = camAt(t, [[INI[9], 960, 545, 1], [tDe - .2, 960, 545, 1], [tDe + .5, 1000, 552, 1.05], [tCo - .3, 1000, 552, 1.06], [tCo + .3, 960, 545, 1], [FIMC[9], 960, 545, 1.01]]); estacao(t, cam, 0);
    trem(t, "Ouro", YO, { letra: i => GAB[i], luz: i => i === 0 ? Math.max(...Q.map(q => pisca(t, q, q + .2))) : 0 }); trem(t, "Azul", YA, { letra: i => RES[i], luz: i => i === 0 ? Math.max(...Q.map(q => pisca(t, q, q + .2))) : 0 }); numeros(t, () => 1, t > tPa && t < tDe ? 0 : -1);
    vagas(t, () => 1, i => i === 0 ? seg(t, Q[0], Q[0] + .25) * (1 - seg(t, tRo, tRo + .3)) : 0, t > tPa && t < tDe ? 0 : -1); fiscal(t, XV[0] - 58, 1, 1);
    { const n = Q.filter(q => t > q - .05).length; if (n > 0 && t < tDe + .4) pilula(n + "ª vez", XV[0] + 191, 518, seg(t, Q[n - 1] - .05, Q[n - 1] + .15), YEL, 32); }
    contador(t, XP, 350, .8, [[0, 0], [Q[0] + .1, 1], [Q[1] + .1, 2], [Q[2] + .1, 3], [Q[3] + .1, 4], [tRo + .1, 0]], { ruim: v => v === 4 }); virado(1690, () => caio(1690, 890, .6, [[INI[9], "animada"], [tEs - .05, "confusa"], [Q[2], "foco"], [tDe - .05, "surpresa"], [tMa, "triste"], [tCo - .05, "foco"], [tVo + .2, "orgulhosa"]], t));
    tela(); /* o bloco que faltou */
    const cai = ein(seg(t, tEs + .3, tEs + 1.1)), volta = EASE.mola(cl(seg(t, tCo, tVo + .2))), kb = seg(t, INI[9] + .4, INI[9] + .8), zc = 1 - seg(t, tPa - .15, tPa + .1) + seg(t, tCo - .4, tCo - .1); if (kb > 0 && zc > 0) { g.save(); g.globalAlpha *= zc; const bx = 610, by = 846; g.setLineDash([16, 11]); g.strokeStyle = "#fff"; g.lineWidth = 6; rr(bx, by, 420, 84, 14); g.fillStyle = "rgba(20,27,77,.75)"; g.fill(); g.stroke(); g.setLineDash([]); if (cai > 0 && volta < .2) txt("faltou aqui!", bx + 210, by + 45, 42, 900, "#fecaca"); const dy = cai * (1 - volta); g.save(); g.globalAlpha *= cl(1 - dy * 2.6); g.translate(bx + dy * 160, by + dy * dy * 60); g.rotate(-dy * .12); bloco(0, 0, ["alterar", { s: "i", tipo: "var" }, "por", { s: "1", tipo: "num" }], kb, t, { cor: COR_BLOCO.variavel, brilho: pisca(t, tCo, FIMC[9]) }); g.restore(); g.restore(); }
    pilula("a lanterna não anda!", 960, 899, surge(t, tPa + .2, tDe - .3), "#fecaca", 48, "#991b1b"); pilula("deu 4, mas o certo eram 3!", 700, 892, seg(t, tMa, tMa + .4) * (1 - seg(t, tCo - .4, tCo - .1)), "#fecaca", 50, "#991b1b"); glitch(t, wt(9, "quatro", 1), .28, .55);
  } };

/* ================= cena 10 — RODANDO DE VERDADE ================= */
const tV10 = () => [wt(10, "Vagao"), wt(10, "Vagao", 1), wt(10, "Vagao", 2), wt(10, "Vagao", 3)], tA10 = () => [wt(10, "acertou"), wt(10, "errou"), wt(10, "acertou", 1), wt(10, "acertou", 2)], evs10 = () => [[0, 0], [wt(10, "um", 1), 1], [wt(10, "dois", 1), 2], [wt(10, "tres", 1), 3]];
CENAS[10] = { chip: "RODANDO!",
  sons() { const V = tV10(), A = tA10(); return [[V[0] - .2, "voa"], [A[0], "ding"], [wt(10, "um", 1), "tec"], [V[1] - .3, "voa"], [A[1], "alerta"], [V[2] - .3, "voa"], [A[2], "ding"], [wt(10, "dois", 1), "tec"], [V[3] - .3, "voa"], [A[3], "ding"], [wt(10, "tres", 1), "festa"]]; },
  draw(t) {
    const V = tV10(), A = tA10(), at = Math.max(0, V.filter(q => t > q - .3).length - 1); let xf = XV[0] - 58; for (let i = 1; i < 4; i++) xf = lerp(xf, XV[i] - 58, eio(seg(t, V[i] - .35, V[i] + .15)));
    const cam = camAt(t, [[INI[10], 960, 545, 1], [V[0] + .4, 930, 545, 1.04], [V[1] - .2, 932, 545, 1.04], [V[1] + .5, 950, 545, 1.04], [V[2] - .2, 952, 545, 1.04], [V[2] + .5, 972, 545, 1.04], [V[3] - .2, 974, 545, 1.04], [V[3] + .5, 990, 545, 1.04], [A[3], 990, 545, 1.04], [A[3] + .8, 960, 545, 1, "out"], [FIMC[10], 960, 545, 1.01]]); estacao(t, cam, 0);
    const lz = i => i === at ? .5 + .4 * pisca(t, V[i] + .3, A[i]) : 0; trem(t, "Ouro", YO, { letra: i => GAB[i], luz: lz }); trem(t, "Azul", YA, { letra: i => RES[i], luz: lz }); numeros(t, () => 1, at); vagas(t, () => 1, i => seg(t, A[i] - .1, A[i] + .2), at);
    const viaja = [1, 2, 3].some(i => t > V[i] - .35 && t < V[i] + .15); if (viaja) riscosVelocidade(xf - 40, 540, 0, .7, t, "#fde68a"); fiscal(t, xf, at + 1, 1); contador(t, XP, 400, .84, evs10());
    const pulo = Math.max(0, t - A[3]); caio(1565, 900, .46, [[INI[10], "foco"], [A[0], "feliz"], [V[1], "foco"], [A[1], "confusa"], [V[2], "foco"], [A[2], "feliz"], [V[3], "foco"], [A[3], "animada"]], t); virado(1735, () => duda(1735, 900, .46, [[INI[10], "curiosa"], [A[0], "animada"], [V[1], "curiosa"], [A[1], "surpresa"], [V[2], "curiosa"], [A[2], "animada"], [V[3], "curiosa"], [A[3], "feliz"]], t));
    tela(); const L = [["B = B", 1, 161.0], ["A ≠ C", 0, 165.3], ["D = D", 1, 169.2], ["C = C", 1, 172.6]]; L.forEach(([s, c, q], i) => { const k = seg(t, q, q + .3) * (1 - seg(t, (V[i + 1] || FIMC[10] + 1) - .5, (V[i + 1] || FIMC[10] + 1) - .25)); pilula(s + (t > A[i] ? (c ? "  acertou! +1" : "  errou: nada muda") : ""), 860, 898, k, c ? "#dcfce7" : "#fecaca", 50, c ? "#14532d" : "#991b1b"); }); confete(t, wt(10, "tres", 1), 1500, 300);
  } };

/* ================= cena 11 — VITÓRIA ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .05, "whoosh"], [wt(11, "placar"), "pop"], [wt(11, "tres"), "ding"], [wt(11, "corrige"), "voa"], [wt(11, "piscar"), "voa"], [wt(11, "olhos"), "ding"], [wt(11, "criar"), "pop"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tPl = wt(11, "placar"), tTr = wt(11, "tres"), tCo = wt(11, "corrige"), tPi = wt(11, "piscar"), tDu = wt(11, "Duda"), tCr = wt(11, "criar"), tMi = wt(11, "Missao"), tCu = wt(11, "cumprida");
    const cam = camAt(t, pullback(tTr + .5, 1.4, [960, 530, 1.3], [960, 540, 1], INI[11])); salaAula(t, cam, () => quadroQuiz(t, 0, 1 - seg(t, tMi - .3, tMi), t > tCr ? () => ["1", "2", "3", "4", "5"].forEach((s, i) => { const k = seg(t, tCr - .1 + i * .16, tCr + .2 + i * .16); if (k > 0) { g.save(); g.translate(560 + i * 160, 330); g.scale(back(k), back(k)); g.fillStyle = "#fef9c3"; rr(-60, -48, 120, 96, 18); g.fill(); txt("?", 0, 4, 64, 900, "#14532d"); g.restore(); } }) : null));
    duda(430, 905, .8, [[INI[11], "curiosa"], [tTr - .05, "animada"], [tCo, "maravilhada"], [tDu - .05, "orgulhosa"], [tCr, "animada"], [tMi - .05, "feliz"]], t); virado(1490, () => caio(1490, 905, .8, [[INI[11], "foco"], [tTr - .05, "feliz"], [tCo, "explicando"], [tPi, "maravilhada"], [tMi - .05, "feliz"]], t));
    mesaPC(960, 790, 1.9, () => { g.fillStyle = "#0f172a"; g.fillRect(-112, -70, 224, 140); txt("Tela do programa", 0, -52, 17, 800, "#93c5fd"); const k = seg(t, tTr - .1, tTr + .3); if (k > 0) { g.save(); g.scale(back(k), back(k)); txt("3", 0, 16, 96, 900, "#fde68a"); g.restore(); } else if (Math.floor(t * 2) % 2) { g.fillStyle = "#93c5fd"; g.fillRect(-7, -6, 14, 34); } });
    /* as folhas da turma voam corrigidas e formam uma pilha arrumada */
    for (let i = 0; i < 14; i++) { const u = seg(t, tCo + i * .16, tCo + i * .16 + .9), e = eio(u); if (u <= 0) continue; if (u < 1) folha(lerp(-120, 1300, e) - (i % 2) * 20, lerp(560, 740, e) - Math.sin(Math.PI * e) * (260 + hash(i) * 120), (1 - e) * (i % 2 ? 1 : -1) * .8, .5, t, 5); } const n = Math.min(12, Math.floor(Math.max(0, t - tCo - .9) / .16)); if (n > 0) { pilha(1235, 792, n, t * .3); if (t > tCo + 3.2) visto(1235, 792 - n * 14 - 60, 34, seg(t, tCo + 3.2, tCo + 3.5)); }
    tela(); pilula("a turma inteira num piscar de olhos!", 960, 200, surge(t, tPi, tDu), YEL, 46);
    const km = seg(t, tMi - .05, tMi + .35); if (km > 0) palavra("MISSÃO CUMPRIDA!", 960, 196, km, 92, 0); confete(t, tCu, 960, 480);
    matchCut(t, INI[11] + .3, { x: XP, y: 442, w: 180, h: 180, r: 20, cor: "#0f172a" }, { x: 960, y: 601, w: 600, h: 395, r: 16, cor: "#0f172a" }, .7, e => txt("3", 0, 8, lerp(150, 200, e), 900, "#fde68a"));
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "jogos"), "pop"], [wt(12, "confere"), "tec"], [wt(12, "pontos"), "ding"], [wt(12, "prova"), "pop"], [wt(12, "compara"), "tec"], [wt(12, "gabarito"), "ding"], [wt(12, "contador"), "pop"], [wt(12, "soma"), "tec"], [wt(12, "passo", 1), "tec"]]; },
  draw(t) {
    const tJ = wt(12, "jogos"), tCf = wt(12, "confere"), tPr = wt(12, "prova"), tCm = wt(12, "compara"), tCt = wt(12, "contador"), tSo = wt(12, "soma");
    const cam = camAt(t, [[INI[12], 960, 540, 1], [tJ - .4, 960, 540, 1], [tJ + .3, 940, 545, 1.05], [tPr - .5, 940, 545, 1.05], [tPr + .2, 960, 545, 1.05], [tCt - .7, 960, 545, 1.05], [tCt, 980, 545, 1.05], [FIMC[12], 980, 545, 1.06]]); telaGrandeFundo(t, cam, "#fff7e0");
    [[400, tJ], [960, tPr], [1520, tCt]].forEach(([x, q], i) => { const k = seg(t, tJ - .2, tJ + .2) * (1 - seg(t, q - .15, q + .1)); if (k > 0) { g.save(); g.globalAlpha *= k; g.setLineDash([22, 16]); g.lineDashOffset = -t * 30; g.strokeStyle = "#d6c38a"; g.lineWidth = 7; rr(x - 240, 240, 480, 620, 30); g.stroke(); g.setLineDash([]); txt(String(i + 1), x, 560, 150, 900, "#e8d9a8"); g.restore(); } });
    cartaoBranco(400, 550, 500, 640, seg(t, tJ - .25, tJ + .2), -.015, () => { txt("JOGO DE PERGUNTAS", 0, -262, 40, 900, NAVY); g.fillStyle = "#4c1d95"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-210, -214, 420, 270, 22); g.fill(); g.stroke(); const n = Math.min(3, Math.floor(Math.max(0, t - tCf) / .75)); txt("Qual é a capital do Brasil?", 0, -176, 28, 800, "#fff"); [["A", "#ef4444"], ["B", "#3b82f6"], ["C", "#f59e0b"], ["D", "#22c55e"]].forEach(([l, c], i) => { const x = -102 + (i % 2) * 204, y = -100 + (i > 1 ? 84 : 0); g.fillStyle = c; rr(x - 92, y - 32, 184, 66, 14); g.fill(); g.stroke(); txt(l, x, y + 3, 40, 900, "#fff"); }); txt("placar", -90, 120, 40, 800, NAVY); g.fillStyle = "#0f172a"; rr(10, 82, 190, 80, 18); g.fill(); txt(String(n * 100), 105, 125, 54, 900, "#fde68a"); if (n > 0 && t - tCf - n * .75 < .5) { g.save(); g.globalAlpha *= 1 - (t - tCf - n * .75) * 2; txt("+100", 105, 60 - (t - tCf - n * .75) * 60, 40, 900, VERDE_E); g.restore(); } txtFit("confere e conta os pontos", 0, 254, 430, 38, 800, NAVY); });
    cartaoBranco(960, 550, 500, 640, seg(t, tPr - .25, tPr + .2), .012, () => { txt("A PROVA DO PORTAL", 0, -262, 40, 900, NAVY); txt("você", -110, -200, 34, 800, "#1d4ed8"); txt("gabarito", 90, -200, 34, 800, "#b45309"); [["C", "C"], ["A", "A"], ["B", "D"], ["D", "D"]].forEach(([a, b], i) => { const y = -140 + i * 88; [[a, -110, "#dbeafe"], [b, 60, "#fef3c7"]].forEach(([l, x, c]) => { g.fillStyle = c; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 52, y - 34, 104, 68, 14); g.fill(); g.stroke(); txt(l, x, y + 3, 44, 900, NAVY); }); txt(a === b ? "=" : "≠", -25, y, 44, 900, a === b ? VERDE_E : VERM_E); visto(186, y, 26, seg(t, tCm + i * .35, tCm + .3 + i * .35), a !== b); }); txtFit("compara com o gabarito", 0, 254, 430, 38, 800, NAVY); });
    cartaoBranco(1520, 550, 500, 640, seg(t, tCt - .25, tCt + .2), -.012, () => { txt("CONTADOR DE PASSOS", 0, -262, 38, 900, NAVY); const p = Math.max(0, Math.floor((t - tSo + .4) / .42)), u = Math.max(0, (t - tSo + .4) / .42) % 1, v = t > tSo - .4 ? p : 0; peca3d("celular", gira(t), -105, -22, .62, -.05); g.save(); g.translate(120, 60 - Math.abs(Math.sin(Math.PI * u)) * (v ? 40 : 6)); peca3d("tenis", gira(t, 1), 0, 0, .36, -.1 + .2 * Math.sin(Math.PI * u)); g.restore(); g.fillStyle = "#0f172a"; rr(18, -190, 200, 92, 18); g.fill(); txt(String(2047 + v), 118, -141, 58, 900, "#fde68a"); if (v > 0 && u < .6) { g.save(); g.globalAlpha *= 1 - u / .6; txt("+1", 118, -60 - u * 30, 46, 900, VERDE_E); g.restore(); } txtFit("soma 1 a cada passo", 0, 254, 430, 38, 800, NAVY); });
    tela(); palavra("ONDE EU USO ISSO?", 960, 480, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tJ - .45, tJ - .15)), 100);
  } };

/* ================= cena 13 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 8 é clicado, o trem dourado passa com "BORA" nos vagões, o painel da plataforma vira
   para "8" e a dupla corre e bate as mãos. Som de fechamento: "fecho". */
CENAS[13] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[13] + .1, "whoosh"], [wt(13, "Missao") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .8, "voa"], [v + 2.35, "tec"], [v + 3.0, "festa"], [v + 3.05, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tMi = wt(13, "Missao"), tCl = v + .5, tBate = v + 3.05; const cam = camAt(t, [[INI[13], 960, 318, 1], [FIM, 960, 322, 1.02]]); estacao(t, cam, 1);
    const ka = seg(t, v + .75, v + 2.3), an = ka > 0 && ka < 1; if (ka > 0) trem(t, "Ouro", YO, { dx: (1 - eout(ka)) * 1950, anda: an, letra: i => "BORA"[i], luz: i => ka >= 1 ? .7 * Math.max(0, Math.sin(t * 6 - i * .9)) : 0 }); contador(t, XP, 330, .8, [[0, "?"], [v + 2.35, "8"]], { tit: "missão" });
    tela(); const corre = eio(seg(t, v + 2.2, v + 2.95)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.8, v + 3.45))) * 40;
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[13] + .1, INI[13] + .5), 70);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 290, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 338, 50, 900, NAVY); g.restore();
    caio(lerp(420, 840, corre), 905 - pulo, .62, [[INI[13], "feliz"], [tMi - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0); virado(lerp(1370, 1080, corre), () => duda(lerp(1370, 1080, corre), 905 - pulo, .6, [[INI[13], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 700 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 540); botaoMissao("Missão 8", 960, 540, seg(t, tMi - .25, tMi + .2), t, tCl); confete(t, tCl, 960, 540);
  } };

comTransicoes(CENAS, { 1: "iris", 2: "wipe", 4: "cortina", 5: "wipe", 6: "iris", 9: "cortina", 11: "iris", 12: "wipe", 13: "cortina" });
iniciarVideo(CENAS);
