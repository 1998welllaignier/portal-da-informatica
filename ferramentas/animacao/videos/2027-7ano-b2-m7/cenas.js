/* ============================================================================
   7º ano · 2º bim. · Missão 7 · MAPA DE CURIONÓPOLIS EM GRAFO! — animação em código (20/12/2026)
   MUNDO DO VÍDEO: a cidade vista de cima, como um tabuleiro de verdade (ruas, casinhas, a escola, a
   praça, a igreja, o mercado e a rodoviária). Quando a Duda tem a ideia, os prédios "viram bolinhas"
   (vértices), as ruas viram linhas (arestas) e os tempos viram números (pesos). Um carrinho percorre
   os caminhos e soma os minutos.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v2).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const VISIT = { camisa: "#dc2626", cabelo: "#6b7280", tipo: "curto", pele: "#f1c7a0", calca: "#1e3a8a" }; // o visitante (adulto de fora)
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const visitante = (x, y, s, keys, t, passo) => pers(VISIT, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }

/* ---------------- a cidade vista de cima ---------------- */
// lugares (viram vértices): id → [x, y, nome, emoji, cor do telhado]
const V = { E: [330, 620, "Escola", "🏫", "#fb923c"], P: [760, 400, "Praça", "⛲", "#22c55e"], I: [1180, 250, "Igreja", "⛪", "#a78bfa"], M: [930, 730, "Mercado", "🛒", "#38bdf8"], R: [1560, 560, "Rodoviária", "🚌", "#f43f5e"] };
// ruas entre dois lugares (viram arestas) com o tempo de mentirinha (vira o peso)
const A = [["E", "P", 6], ["P", "I", 2], ["P", "M", 4], ["E", "M", 9], ["M", "R", 5], ["I", "R", 8]];
const RUAS_EXTRA = [[[-400, 960], [2400, 980]], [[120, -200], [60, 1300]], [[1820, -200], [1760, 1300]], [[-300, 120], [2300, 90]]];
function dSeg(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, u = cl(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(px - ax - u * dx, py - ay - u * dy); }
// casinhas fixas, longe das ruas e dos lugares (calculadas uma vez)
const CASAS = (() => { const L = []; const segs = A.map(([a, b]) => [V[a][0], V[a][1], V[b][0], V[b][1]]).concat(RUAS_EXTRA.map(([p, q]) => [p[0], p[1], q[0], q[1]]));
  for (let i = 0; i < 420 && L.length < 70; i++) { const x = -250 + hash(i * 3 + 1) * 2400, y = -120 + hash(i * 7 + 2) * 1250;
    if (segs.some(s => dSeg(x, y, ...s) < 70)) continue; if (Object.values(V).some(v => Math.hypot(x - v[0], y - v[1]) < 150)) continue; if (L.some(c => Math.hypot(x - c[0], y - c[1]) < 85)) continue;
    L.push([x, y, ["#fca5a5", "#fde68a", "#bfdbfe", "#ddd6fe", "#fed7aa"][i % 5], hash(i + 50) > .7]); } return L; })();
function rua(x1, y1, x2, y2, larg) { g.save(); g.lineCap = "round"; g.strokeStyle = "#64748b"; g.lineWidth = larg + 10; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.strokeStyle = "#cbd5e1"; g.lineWidth = larg; g.stroke(); g.setLineDash([18, 16]); g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke(); g.restore(); }
/** o chão da cidade; kMapa = 1 cidade inteira, 0 = só um fundo claro (o grafo fica sozinho) */
function cidade(t, cam, kMapa) {
  fundoCor("#bbf7d0", "#a7f3d0");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 5; i++) { const x = (i * 560 + t * 18) % 2800 - 400, y = 60 + (i % 3) * 330; g.beginPath(); g.arc(x, y, 60, 0, 7); g.arc(x + 60, y - 20, 70, 0, 7); g.arc(x + 130, y, 55, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.save(); g.globalAlpha *= .25 + .75 * kMapa;
  g.fillStyle = "#86efac"; g.fillRect(-1500, -800, 5000, 3000);
  RUAS_EXTRA.forEach(([p, q]) => rua(p[0], p[1], q[0], q[1], 40));
  A.forEach(([a, b]) => rua(V[a][0], V[a][1], V[b][0], V[b][1], 46));
  CASAS.forEach(([x, y, c, arv]) => { if (arv) { g.fillStyle = "#15803d"; g.beginPath(); g.arc(x, y + Math.sin(t * 2 + x) * 2, 26, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; g.stroke(); return; }
    g.fillStyle = c; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 32, y - 26, 64, 52, 8); g.fill(); g.stroke(); g.fillStyle = "rgba(15,23,42,.18)"; g.fillRect(x - 32, y - 2, 64, 6); });
  g.restore();
}
/** um lugar: kL = aparece; kv = 0 prédio (quadrado com o ícone) → 1 vértice (bolinha amarela); luz = brilho */
function lugar(id, kL, kv, luz, t, semNome) {
  if (kL <= 0) return; const [x, y, nome, ic, cor] = V[id], z = back(cl(kL)), b = Math.sin(t * 2.2 + x) * 3;
  g.save(); g.translate(x, y + b); g.scale(z, z);
  if (luz > 0) brilho(0, 0, 150, luz, t);
  const r = lerp(16, 62, eio(cl(kv))), s = lerp(130, 124, kv);
  g.fillStyle = kv > .5 ? "#fde047" : cor; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-s / 2, -s / 2, s, s, r); g.fill(); g.stroke();
  emoji(ic, 0, 2, lerp(70, 60, kv));
  g.restore();
  if (!semNome) pilula(nome, x, y + 100 + b, kL, "#fff", 28);
}
/** a aresta: a rua vira uma linha forte do grafo; cor = cor do caminho; k = 0..1 (desenha de a para b) */
function aresta(a, b, k, cor, luz, t) {
  if (k <= 0) return; const [x1, y1] = V[a], [x2, y2] = V[b], xe = lerp(x1, x2, eio(cl(k))), ye = lerp(y1, y2, eio(cl(k)));
  g.save(); g.lineCap = "round";
  if (luz > 0) { g.strokeStyle = `rgba(253,224,71,${.55 * luz})`; g.lineWidth = 44; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke(); }
  g.strokeStyle = NAVY; g.lineWidth = 22; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke();
  g.strokeStyle = cor || "#fff"; g.lineWidth = 12; g.stroke();
  g.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 2; i++) { const u = ((t * .4 + i / 2) % 1) * cl(k); g.beginPath(); g.arc(lerp(x1, x2, u), lerp(y1, y2, u), 4, 0, 7); g.fill(); }
  g.restore();
}
function peso(a, b, s, k, cor, luz, t) { if (k <= 0) return; const [x1, y1] = V[a], [x2, y2] = V[b], z = back(cl(k)); g.save(); g.translate(lerp(x1, x2, .5), lerp(y1, y2, .5)); g.scale(z, z);
  if (luz > 0) brilho(0, 0, 80, luz, t); g.fillStyle = cor || "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.stroke(); txt(s, 0, 3, s.length > 2 ? 26 : 38, 900, NAVY); g.restore(); }
const ID = (a, b) => A.findIndex(([p, q]) => (p === a && q === b) || (p === b && q === a));
/** a cidade inteira de uma vez. o = { mapa, lugares(id), vert(id), luzL(id), ares(i), corA(i), luzA(i), pesos(i), txtP(i), corP(i) } */
function grafo(t, o) {
  const f = (fn, d) => typeof fn === "function" ? fn : () => (fn == null ? d : fn);
  const ar = f(o.ares, 0), ca = f(o.corA, "#fff"), la = f(o.luzA, 0), pe = f(o.pesos, 0), tp = f(o.txtP, null), cp = f(o.corP, "#fff");
  A.forEach(([a, b], i) => aresta(a, b, ar(i), ca(i), la(i), t));
  A.forEach(([a, b, w], i) => peso(a, b, tp(i) || String(w), pe(i), cp(i), 0, t));
  const lu = f(o.lugares, 1), ve = f(o.vert, 0), ll = f(o.luzL, 0);
  Object.keys(V).forEach(id => lugar(id, lu(id), ve(id), ll(id), t));
}
/** carrinho que percorre os lugares ids nos tempos ts (chega em ts[i]) */
function carrinho(t, ids, ts, cor) {
  if (t < ts[0] - .3) return; let x, y, ang = 0;
  if (t >= ts[ts.length - 1]) { [x, y] = V[ids[ids.length - 1]]; }
  else { let i = 0; while (i < ts.length - 1 && t > ts[i + 1]) i++; const u = eio(seg(t, ts[i], ts[i + 1])), [x1, y1] = V[ids[i]], [x2, y2] = V[ids[i + 1]]; x = lerp(x1, x2, u); y = lerp(y1, y2, u); ang = Math.atan2(y2 - y1, x2 - x1); }
  g.save(); g.translate(x, y - 70); const z = back(seg(t, ts[0] - .3, ts[0])); g.scale(z, z); g.rotate(ang * .15);
  g.fillStyle = cor || "#f97316"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-46, -26, 92, 44, 14); g.fill(); g.stroke(); g.fillStyle = "#e0f2fe"; rr(-26, -38, 52, 22, 8); g.fill(); g.stroke();
  g.fillStyle = NAVY; [-26, 26].forEach(dx => { g.beginPath(); g.arc(dx, 20, 11, 0, 7); g.fill(); }); g.restore();
}
/** a conta que aparece na fala: partes = [[texto, tempo]], numa placa escura centrada, com espaços de verdade */
function contaNaFala(t, partes, y, cor) { const vis = partes.filter(([, q]) => t > q - .1); if (!vis.length) return; const s = vis.map(([p]) => p).join("  "); g.save(); g.font = `900 64px ${F}`; const w = g.measureText(s).width + 80, kp = seg(t, vis[vis.length - 1][1] - .1, vis[vis.length - 1][1] + .25), z = 1 + .06 * Math.sin(Math.PI * kp);
  g.translate(960, y); g.scale(z, z); g.fillStyle = "#1f2433"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-w / 2, -50, w, 100, 30); g.fill(); g.stroke(); txt(s, 0, 4, 64, 900, cor || YEL); g.restore(); }
/* ---------------- a rua (vista de frente) ---------------- */
function ruaFrente(t, cam) {
  fundoCor("#bae6fd", "#e0f2fe");
  camCamada(cam[0], cam[1], cam[2], t, .35);
  g.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { const x = (i * 640 + t * 14) % 2700 - 300, y = 110 + (i % 2) * 70; g.beginPath(); g.arc(x, y, 50, 0, 7); g.arc(x + 50, y - 20, 60, 0, 7); g.arc(x + 110, y, 48, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, .7);
  const pred = [[-420, "#fca5a5", 300], [-60, "#fde68a", 360], [1120, "#c4b5fd", 330], [1500, "#86efac", 290], [1880, "#fed7aa", 350], [2260, "#fca5a5", 300]];
  g.strokeStyle = NAVY; g.lineWidth = 6; pred.forEach(([x, c, h]) => { g.fillStyle = c; g.fillRect(x, 720 - h, 330, h); g.strokeRect(x, 720 - h, 330, h); g.fillStyle = "#7dd3fc"; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { rr(x + 40 + i * 150, 720 - h + 40 + j * 110, 100, 70, 8); g.fill(); g.stroke(); } });
  // a loja azul
  g.fillStyle = "#3b82f6"; g.fillRect(370, 400, 560, 320); g.strokeRect(370, 400, 560, 320); g.fillStyle = "#fff"; rr(470, 420, 360, 70, 14); g.fill(); g.stroke(); txt("LOJA", 650, 457, 44, 900, "#1d4ed8");
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fff" : "#ef4444"; g.beginPath(); g.moveTo(390 + i * 87, 510); g.lineTo(477 + i * 87, 510); g.lineTo(477 + i * 87, 545); g.lineTo(390 + i * 87, 545); g.fill(); }
  g.fillStyle = "#bae6fd"; rr(440, 570, 160, 150, 8); g.fill(); g.stroke(); rr(700, 570, 160, 150, 8); g.fill(); g.stroke();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#cbd5e1"; g.fillRect(-2000, 720, 6000, 70); g.fillStyle = "#475569"; g.fillRect(-2000, 790, 6000, 1400);
  g.strokeStyle = "#fde047"; g.lineWidth = 8; g.setLineDash([60, 40]); g.lineDashOffset = 0; g.beginPath(); g.moveTo(-2000, 900); g.lineTo(4000, 900); g.stroke(); g.setLineDash([]);
}
function placa(x, y, s, k, t, rot) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.rotate((rot || 0) + Math.sin(t * 2) * .02); g.scale(z, z); g.fillStyle = "#64748b"; g.fillRect(-6, 0, 12, 180); g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -60, 300, 70, 12); g.fill(); g.stroke(); txt(s, 0, -24, 30, 900, "#fff"); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [1, "tique"], [1.4, "tique"], [wt(0, "grafo") - .1, "ding"], [FIMC[0] - .6, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .74], [FIMC[0], 960, 600, .66, "out"]]);
    cidade(t, cam, 1);
    grafo(t, { ares: i => seg(t, .5 + i * .25, 1.1 + i * .25), vert: id => seg(t, 1 + "EPIMR".indexOf(id) * .2, 1.4 + "EPIMR".indexOf(id) * .2), lugares: 1 });
    tela();
    palavra("MAPA DE CURIONÓPOLIS", 960, 150, seg(t, .1, .5), 56);
    letraJanela("GRAFO", 960, 330, 230, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#f97316"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      const P = [[.1, .3], [.3, .7], [.5, .25], [.7, .65], [.9, .35]]; c2.strokeStyle = "#7c2d12"; c2.lineWidth = 9; c2.beginPath(); [[0, 1], [1, 3], [0, 2], [2, 3], [3, 4], [2, 4]].forEach(([a, b]) => { c2.moveTo(P[a][0] * w, P[a][1] * h); c2.lineTo(P[b][0] * w, P[b][1] * h); }); c2.stroke();
      c2.fillStyle = "#fff"; P.forEach(([x, y], i) => { c2.beginPath(); c2.arc(x * w, y * h + Math.sin(tt * 3 + i) * 4, 16, 0, 7); c2.fill(); }); }, t);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 800, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 844, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: rua por rua ================= */
CENAS[1] = { chip: "O DESAFIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "visitante"), "pop"], [wt(1, "vira"), "tique"], [wt(1, "loja"), "tique"], [wt(1, "outra"), "tique"], [wt(1, "perdido"), "sumiu"], [wt(1, "confuso"), "alerta"], [wt(1, "ideia"), "ding"], [wt(1, "grafo"), "festa"]]; },
  draw(t) {
    const tVi = wt(1, "visitante"), tRo = wt(1, "Rodoviaria"), tCo = wt(1, "comecou"), tVr = wt(1, "vira"), tLo = wt(1, "loja"), tOu = wt(1, "outra"), tPe = wt(1, "perdido"), tCf = wt(1, "confuso"), tDu = wt(1, "Duda"), tId = wt(1, "ideia"), tGr = wt(1, "grafo");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tCo - .3, 900, 520, 1.06], [tPe - .3, 1140, 480, 1.22], [tCf + .2, 1140, 490, 1.15], [tDu - .4, 960, 540, 1]]);
    ruaFrente(t, cam);
    placa(1620, 560, "🚌 RODOVIÁRIA", seg(t, tRo - .2, tRo + .3), t);
    caio(820, 790, .62, [[INI[1], "animada"], [tCo - .05, "explicando"], [tPe, "preocupada"], [tId, "curiosa"], [tGr, "feliz"]], t);
    visitante(1150, 790, .66, [[INI[1], "curiosa"], [tVr, "foco"], [tLo + .4, "confusa"], [tPe - .05, "assustada"], [tGr, "surpresa"]], t);
    const kd = seg(t, tDu - .5, tDu); if (kd > 0) duda(lerp(-150, 430, eout(kd)), 790, .6, [[tDu - .5, "pensando"], [tId - .05, "animada"]], t, kd < 1 ? 1 : 0);
    balao("vira na esquina…", 820, 300, seg(t, tVr - .1, tVr + .2) * (1 - seg(t, tLo - .3, tLo - .1)), 1);
    balao("passa a loja azul…", 820, 300, seg(t, tLo - .1, tLo + .2) * (1 - seg(t, tOu - .3, tOu - .1)), 1);
    balao("depois a outra esquina…", 820, 300, seg(t, tOu - .1, tOu + .2) * (1 - seg(t, tPe - .2, tPe)), 1);
    // o visitante perdido: pontos de interrogação girando
    const kq = seg(t, tPe - .1, tPe + .3) * (1 - seg(t, tDu - .4, tDu - .1)); if (kq > 0) for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; g.save(); g.translate(1150 + Math.cos(a) * 130, 330 + Math.sin(a) * 40); g.scale(back(kq), back(kq)); txtC("?", 0, 0, 80, i === 1 ? YEL : "#fff"); g.restore(); }
    const kl = seg(t, tId - .1, tId + .3); if (kl > 0) { g.save(); g.translate(430, 330); g.scale(back(kl), back(kl)); brilho(0, 0, 120, kl, t); emoji("💡", 0, 0, 110); g.restore(); }
    tela();
    pilula("rua por rua = confuso", 960, 170, seg(t, tCf - .05, tCf + .3) * (1 - seg(t, tDu - .3, tDu)), "#fecaca", 40, "#7f1d1d");
    palavra("UM GRAFO!", 960, 170, seg(t, tGr - .1, tGr + .3), 76);
  } };

/* ================= cena 2 — MAPA e GRAFO ================= */
CENAS[2] = { chip: "MAPA",
  sons() { return [[wt(2, "mapa"), "whoosh"], [wt(2, "cima"), "voa"], [wt(2, "pontos"), "pop"], [wt(2, "grafo"), "ding"], [wt(2, "simplificado"), "pop"]]; },
  draw(t) {
    const tMa = wt(2, "mapa"), tCi = wt(2, "cima"), tRu = wt(2, "ruas"), tPo = wt(2, "pontos"), tGr = wt(2, "grafo"), tMo = wt(2, "modelo"), tSi = wt(2, "simplificado"), tRe = wt(2, "real");
    const cam = camAt(t, pullback(tMa - .1, 1.6, [960, 560, 1.5], [960, 470, .82], INI[2]));
    const kG = seg(t, tSi - .2, tSi + .8);
    cidade(t, cam, 1 - .7 * kG);
    grafo(t, { lugares: id => seg(t, tPo - .1 + "EPIMR".indexOf(id) * .12, tPo + .3 + "EPIMR".indexOf(id) * .12), vert: () => kG, ares: i => seg(t, tGr + i * .12, tGr + .5 + i * .12), luzA: () => pisca(t, tRu, tPo) });
    tela();
    duda(115, 880, .44, [[INI[2], "explicando"], [tGr - .05, "animada"], [tRe - .05, "orgulhosa"]], t);
    palavraMascara("MAPA", 960, 150, seg(t, tMa - .1, tMa + .5) * (1 - seg(t, tGr - .3, tGr)), 110, "um lugar visto de cima");
    palavraMascara("GRAFO", 960, 150, seg(t, tGr - .1, tGr + .5), 110, "um modelo do mapa: mais simples");
  } };

/* ================= cena 3 — PONTOS DE REFERÊNCIA e RODOVIÁRIA ================= */
CENAS[3] = { chip: "PONTOS DE REFERÊNCIA",
  sons() { return [[wt(3, "referencia"), "ding"], [wt(3, "igreja"), "sino"], [wt(3, "praca"), "pop"], [wt(3, "rodoviaria"), "whoosh"], [wt(3, "chegam"), "voa"], [wt(3, "partem"), "voa"]]; },
  draw(t) {
    const tRf = wt(3, "referencia"), tIg = wt(3, "igreja"), tPr = wt(3, "praca"), tRo = wt(3, "rodoviaria"), tOn = wt(3, "onibus"), tCh = wt(3, "chegam"), tPa = wt(3, "partem");
    const cam = camAt(t, [[INI[3], 960, 470, .82], [tIg - .3, 980, 470, .9], [tRo - .4, 1300, 560, 1.1], [FIMC[3] - .3, 1280, 560, 1.06]]);
    cidade(t, cam, 1);
    grafo(t, { luzL: id => (id === "I" ? pisca(t, tIg, tRo) : 0) + (id === "P" ? pisca(t, tPr, tRo) : 0) + (id === "R" ? pisca(t, tRo, tPa + 1) : 0) });
    // o ônibus de viagem chega e parte da rodoviária
    const kc = seg(t, tCh - .4, tCh + .4), kp = seg(t, tPa - .1, tPa + .9);
    if (t > tOn - .5) { const x = kp > 0 ? lerp(1560, 2150, eio(kp)) : lerp(2150, 1600, eout(kc)); g.save(); g.translate(x, 640 + Math.sin(t * 10) * 2); g.fillStyle = "#facc15"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-95, -40, 190, 70, 14); g.fill(); g.stroke(); g.fillStyle = "#bae6fd"; for (let i = 0; i < 4; i++) { rr(-80 + i * 42, -30, 32, 26, 5); g.fill(); g.stroke(); } g.fillStyle = NAVY; [-55, 55].forEach(dx => { g.beginPath(); g.arc(dx, 32, 14, 0, 7); g.fill(); }); g.restore(); }
    tela();
    caio(115, 880, .44, [[INI[3], "curiosa"], [tIg - .05, "animada"], [tCh - .05, "surpresa"]], t);
    palavraMascara("PONTO DE REFERÊNCIA", 960, 150, seg(t, tRf - .1, tRf + .5) * (1 - seg(t, tRo - .4, tRo - .1)), 74, "lugar conhecido que ajuda a se localizar");
    pilula("RODOVIÁRIA: ônibus de viagem chegam e partem", 960, 150, seg(t, tRo - .05, tRo + .3), YEL, 36);
  } };

/* ================= cena 4 — OS 4 PASSOS: vértices e arestas ================= */
const PASSOS = [["1", "lugar → vértice"], ["2", "rua → aresta"], ["3", "tempo → peso"], ["4", "achar caminhos"]];
function passos(t, ks, luz) { PASSOS.forEach(([n, s], i) => { const k = ks[i]; if (k <= 0) return; const z = back(cl(k)), x = 340 + i * 300, l = luz[i]; g.save(); g.translate(x, 120); g.scale(z, z); if (l > 0) brilho(0, 0, 170, l, t);
  g.fillStyle = l > .5 ? YEL : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-140, -34, 280, 68, 34); g.fill(); g.stroke(); g.fillStyle = "#7c3aed"; g.beginPath(); g.arc(-108, 0, 24, 0, 7); g.fill(); txt(n, -108, 2, 30, 900, "#fff"); txt(s, -72, 2, 24, 800, NAVY, "left"); g.restore(); }); }
CENAS[4] = { chip: "4 PASSOS",
  sons() { return [[wt(4, "quatro"), "pop"], [wt(4, "um"), "tique"], [wt(4, "vertice"), "ding"], [wt(4, "dois"), "tique"], [wt(4, "aresta"), "ding"], [wt(4, "liga"), "pop"], [wt(4, "liga") + .4, "pop"], [wt(4, "liga") + .8, "pop"]]; },
  draw(t) {
    const tQ = wt(4, "quatro"), tU = wt(4, "um"), tLu = wt(4, "lugares"), tV = wt(4, "vertice"), tD = wt(4, "dois"), tLi = wt(4, "liga"), tAr = wt(4, "aresta");
    const cam = camAt(t, [[INI[4], 960, 470, .82], [tV - .5, 960, 470, .85], [tAr + .4, 960, 470, .82]]);
    cidade(t, cam, 1 - .6 * seg(t, tV - .2, tV + .6));
    grafo(t, { vert: id => seg(t, tV - .1 + "EPIMR".indexOf(id) * .12, tV + .4 + "EPIMR".indexOf(id) * .12), luzL: () => pisca(t, tLu, tV + .6), ares: i => seg(t, tLi + i * .2, tLi + .5 + i * .2), luzA: i => pisca(t, tLi + i * .2, tAr + .8) });
    tela();
    duda(115, 880, .44, [[INI[4], "explicando"], [tV - .05, "feliz"], [tAr - .05, "animada"]], t);
    passos(t, [0, 1, 2, 3].map(i => seg(t, tQ - .1 + i * .12, tQ + .3 + i * .12)), [pisca(t, tU, tD - .2), pisca(t, tD, FIMC[4]), 0, 0]);
    pilula("VÉRTICE = um lugar", 1500, 880, seg(t, tV - .05, tV + .3) * (1 - seg(t, tD - .3, tD)), "#fff", 34);
    pilula("ARESTA = a rua que liga", 1500, 880, seg(t, tAr - .05, tAr + .3), "#fff", 34);
  } };

/* ================= cena 5 — PASSOS 3 e 4: peso e caminho ================= */
CENAS[5] = { chip: "4 PASSOS",
  sons() { return [[wt(5, "medir"), "tique"], [wt(5, "peso"), "ding"], [wt(5, "quatro"), "tique"], [wt(5, "caminhos"), "voa"], [wt(5, "curto"), "ding"]]; },
  draw(t) {
    const tTr = wt(5, "tres"), tMe = wt(5, "medir"), tTe = wt(5, "tempo"), tPe = wt(5, "peso"), tQ = wt(5, "quatro"), tCa = wt(5, "caminhos"), tCu = wt(5, "curto");
    const cam = camAt(t, [[INI[5], 960, 470, .82], [tMe - .3, 560, 520, 1.15], [tPe + .5, 960, 470, .82]]);
    cidade(t, cam, .4);
    const cam1 = ["E", "P", "I", "R"], ca = i => { const [a, b] = A[i]; return [0, 1, 2].some(j => (cam1[j] === a && cam1[j + 1] === b) || (cam1[j] === b && cam1[j + 1] === a)); };
    grafo(t, { vert: 1, ares: 1, pesos: i => i === 0 ? seg(t, tMe - .1, tMe + .3) : seg(t, tPe - .1 + i * .08, tPe + .3 + i * .08), txtP: () => "?", luzA: i => (i === 0 ? pisca(t, tMe, tPe) : 0) + (ca(i) ? pisca(t, tCa, tCu + 1) : 0), corA: i => ca(i) && t > tCa ? "#fdba74" : "#fff" });
    // cronômetro medindo a rua Escola–Praça
    const kc = seg(t, tMe - .2, tMe + .2) * (1 - seg(t, tPe + .3, tPe + .6)); if (kc > 0) { g.save(); g.translate(545, 420); g.scale(back(kc), back(kc)); emoji("⏱️", 0, 0, 90); g.restore(); }
    tela();
    caio(115, 880, .44, [[INI[5], "foco"], [tPe - .05, "surpresa"], [tCu - .05, "curiosa"]], t);
    passos(t, [1, 1, 1, 1], [0, 0, pisca(t, tTr, tQ - .2), pisca(t, tQ, FIMC[5])]);
    palavraMascara("PESO", 1480, 770, seg(t, tPe - .1, tPe + .5) * (1 - seg(t, tQ - .3, tQ)), 90, "o tempo ou a distância");
    pilula("qual é o caminho mais curto?", 1440, 880, seg(t, tCu - .05, tCu + .3), YEL, 34);
  } };

/* ================= cena 6 — OS TEMPOS (de mentirinha) ================= */
const NUMS = ["6", "2", "4", "9", "5", "8"];
CENAS[6] = { chip: "OS PESOS",
  sons() { const s = [[wt(6, "mentirinha"), "carimbo"], [wt(6, "pensar"), "ding"]]; NUMS.forEach(n => s.push([wt(6, n), "pop"])); return s; },
  draw(t) {
    const tMe = wt(6, "mentirinha"), tPn = wt(6, "pensar"), tN = NUMS.map(n => wt(6, n));
    const cam = camAt(t, [[INI[6], 960, 470, .82], [tN[0] - .6, 960, 470, .84], [FIMC[6] - .4, 960, 470, .82]]);
    cidade(t, cam, .4);
    grafo(t, { vert: 1, ares: 1, pesos: i => seg(t, tN[i] - .15, tN[i] + .2), luzA: i => pisca(t, tN[i] - .9, tN[i] + .5), corA: i => t > tN[i] - .9 && t < tN[i] + .6 ? "#fde68a" : "#fff" });
    // carimbo "de mentirinha"
    const kc = seg(t, tMe - .15, tMe + .1) * (1 - seg(t, tN[0] - .8, tN[0] - .4)); if (kc > 0) { const z = 1 + 1.2 * (1 - eout(kc)); g.save(); g.translate(1230, 790); g.rotate(-.14); g.scale(z, z); g.globalAlpha *= cl(kc * 2); g.fillStyle = "rgba(255,255,255,.85)"; rr(-280, -90, 560, 180, 20); g.fill(); g.strokeStyle = "#dc2626"; g.lineWidth = 12; g.stroke(); txt("DE", 0, -40, 50, 900, "#dc2626"); txt("MENTIRINHA", 0, 30, 70, 900, "#dc2626"); g.restore(); }
    tela();
    duda(115, 880, .44, [[INI[6], "feliz"], [tMe - .05, "explicando"], [tN[0] - .05, "foco"], [tN[5] + .2, "orgulhosa"]], t);
    pilula("o importante é o jeito de pensar", 960, 150, seg(t, tPn - .05, tPn + .3) * (1 - seg(t, tN[0] - .3, tN[0])), YEL, 38);
    pilula("pesos em minutos", 960, 150, seg(t, tN[0] - .05, tN[0] + .3), "#fff", 36);
  } };

/* ================= cena 7 — 1º CAMINHO: 15 minutos ================= */
/** em que trecho do caminho está a aresta i (-1 = fora) */
const TRECHO = (cam, i) => { const [a, b] = A[i]; return cam.slice(0, -1).findIndex((x, j) => (x === a && cam[j + 1] === b) || (x === b && cam[j + 1] === a)); };
const NO_CAM = (cam, i) => { const [a, b] = A[i]; return cam.slice(0, -1).some((x, j) => (x === a && cam[j + 1] === b) || (x === b && cam[j + 1] === a)); };
CENAS[7] = { chip: "COMPARAR CAMINHOS",
  sons() { return [[wt(7, "comparar"), "whoosh"], [wt(7, "Escola", 1), "click"], [wt(7, "Praca"), "voa"], [wt(7, "Mercado"), "voa"], [wt(7, "Rodoviaria", 1), "voa"], [wt(7, "quinze"), "ding"]]; },
  draw(t) {
    const tCo = wt(7, "comparar"), tE = wt(7, "Escola", 1), tP = wt(7, "Praca"), tM = wt(7, "Mercado"), tR = wt(7, "Rodoviaria", 1), tS = wt(7, "Seis"), tQ = wt(7, "quatro"), tC = wt(7, "cinco"), tQz = wt(7, "quinze");
    const cam = camAt(t, [[INI[7], 960, 470, .82], [tE - .3, 940, 480, .84], [tQz - .3, 960, 470, .82]]);
    cidade(t, cam, .4);
    const C1 = ["E", "P", "M", "R"], ts = [tE, tP, tM, tR];
    grafo(t, { vert: 1, ares: 1, pesos: 1, corA: i => TRECHO(C1, i) >= 0 && t > ts[TRECHO(C1, i)] + .1 ? "#fb923c" : "#fff",
      luzL: id => (id === "E" || id === "R") ? pisca(t, tCo, tE) : 0, corP: i => NO_CAM(C1, i) ? "#fed7aa" : "#fff" });
    carrinho(t, C1, ts, "#f97316");
    tela();
    caio(115, 880, .44, [[INI[7], "curiosa"], [tE - .05, "foco"], [tQz - .05, "surpresa"]], t);
    contaNaFala(t, [["6", tS], ["+", tQ], ["4", tQ], ["+", tC], ["5", tC], ["=", tQz], ["15 min", tQz]], 150, "#fdba74");
  } };

/* ================= cena 8 — 2º CAMINHO: 14 minutos, o mais curto ================= */
CENAS[8] = { chip: "OUTRO CAMINHO",
  sons() { return [[wt(8, "Escola"), "click"], [wt(8, "Mercado"), "voa"], [wt(8, "Rodoviaria"), "voa"], [wt(8, "quatorze"), "ding"], [wt(8, "curto"), "festa"]]; },
  draw(t) {
    const tE = wt(8, "Escola"), tM = wt(8, "Mercado"), tR = wt(8, "Rodoviaria"), tN = wt(8, "Nove"), tC = wt(8, "cinco"), tQ = wt(8, "quatorze"), tCu = wt(8, "curto");
    const cam = camAt(t, [[INI[8], 960, 470, .82], [tCu - .3, 960, 470, .82]]);
    cidade(t, cam, .4);
    const C2 = ["E", "M", "R"];
    grafo(t, { vert: 1, ares: 1, pesos: 1, corA: i => TRECHO(C2, i) >= 0 && t > [tE, tM][TRECHO(C2, i)] + .1 ? "#4ade80" : "#fff", corP: i => NO_CAM(C2, i) ? "#bbf7d0" : "#fff", luzA: i => NO_CAM(C2, i) ? pisca(t, tCu, tCu + 2) : 0 });
    carrinho(t, C2, [tE, tM, tR], "#22c55e");
    tela();
    duda(115, 880, .44, [[INI[8], "foco"], [tQ - .05, "surpresa"], [tCu - .05, "orgulhosa"]], t);
    pilula("antes: 15 min", 300, 250, 1, "#fed7aa", 30, "#9a3412"); const kx = seg(t, tQ, tQ + .3); if (kx > 0) { g.save(); g.strokeStyle = "#dc2626"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(190, 250); g.lineTo(190 + 220 * kx, 250); g.stroke(); g.restore(); }
    contaNaFala(t, [["9", tN], ["+", tC], ["5", tC], ["=", tQ], ["14 min", tQ]], 150, "#86efac");
    holofote(960, 150, 300, seg(t, tQ - .05, tQ + .3) * (1 - seg(t, tCu + 1, tCu + 1.4)) * .4);
    const kt = seg(t, tCu - .1, tCu + .3); if (kt > 0) { g.save(); g.translate(1520, 840); g.scale(back(kt), back(kt)); pilula("🏆 O MAIS CURTO!", 0, 0, 1, YEL, 44); g.restore(); }
    confete(t, tCu, 930, 600);
  } };

/* ================= cena 9 — DE VOLTA AO VISITANTE ================= */
CENAS[9] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[9] + .1, "whoosh"], [wt(9, "Mercado"), "pop"], [wt(9, "chegou"), "ding"], [wt(9, "grafo"), "pop"], [wt(9, "cumprida"), "festa"]]; },
  draw(t) {
    const tVo = wt(9, "voltou"), tMe = wt(9, "Mercado"), tQ = wt(9, "quatorze"), tCh = wt(9, "chegou"), tGr = wt(9, "grafo"), tCu = wt(9, "cumprida");
    const kw = seg(t, tQ + .4, tCh + .3), xv = lerp(1150, 1420, eio(kw));
    const cam = camAt(t, [[INI[9], 1000, 520, 1.12], [tQ + .3, 1150, 520, 1.05], [tCh + .2, 1300, 520, 1.05], [tGr - .3, 960, 540, 1]]);
    ruaFrente(t, cam);
    placa(1720, 560, "🚌 RODOVIÁRIA", 1, t);
    caio(820, 790, .62, [[INI[9], "animada"], [tMe - .05, "explicando"], [tCh, "feliz"], [tCu - .05, "orgulhosa"]], t);
    duda(450, 790, .6, [[INI[9], "feliz"], [tCu - .05, "animada"]], t);
    visitante(xv, 790, .66, [[INI[9], "curiosa"], [tMe, "foco"], [tQ + .3, "feliz"]], t, kw > 0 && kw < 1 ? 1 : 0);
    // o papel com o grafo na mão do Caio
    cartaoBranco(980, 330, 300, 200, seg(t, tVo - .1, tVo + .3) * (1 - seg(t, tCh - .3, tCh)), -.05, () => { g.save(); g.scale(.17, .17); g.translate(-960, -500); A.forEach(([a, b], i) => aresta(a, b, 1, NO_CAM(["E", "M", "R"], i) ? "#4ade80" : "#e2e8f0", 0, t)); Object.keys(V).forEach(id => { g.fillStyle = "#fde047"; g.strokeStyle = NAVY; g.lineWidth = 14; g.beginPath(); g.arc(V[id][0], V[id][1], 50, 0, 7); g.fill(); g.stroke(); }); g.restore(); });
    balao("vá pelo Mercado: 14 minutos!", 820, 200, seg(t, tMe - .1, tMe + .2) * (1 - seg(t, tCh - .3, tCh)), 1);
    visto(1420, 360, 54, seg(t, tCh, tCh + .3));
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 70); confete(t, tCu, 960, 240);
  } };

/* ================= cena 10 — ONDE EU USO ISSO? ================= */
function miniGrafo(t, k, cor, carro) { const P = [[-150, 60], [-50, -60], [70, 40], [160, -50]]; g.save(); g.lineCap = "round"; g.lineWidth = 10; g.strokeStyle = NAVY; g.beginPath(); g.moveTo(...P[0]); P.slice(1).forEach(p => g.lineTo(...p)); g.moveTo(...P[0]); g.lineTo(...P[2]); g.stroke();
  g.strokeStyle = cor; g.lineWidth = 5; g.stroke(); P.forEach(([x, y]) => { g.fillStyle = "#fde047"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.stroke(); });
  if (carro && k > 0) { const u = (t * .35) % 1, s = u * 3, i = Math.min(2, Math.floor(s)), q = s - i; emoji(carro, lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q) - 30, 44); } g.restore(); }
CENAS[10] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[10] + .1, "whoosh"], [wt(10, "visitante"), "pop"], [wt(10, "mototaxi"), "pop"], [wt(10, "entregador"), "pop"], [wt(10, "prefeitura"), "pop"], [wt(10, "onibus"), "ding"]]; },
  draw(t) {
    const tVi = wt(10, "visitante"), tMo = wt(10, "mototaxi"), tEn = wt(10, "entregador"), tRa = wt(10, "rapido"), tPf = wt(10, "prefeitura"), tOn = wt(10, "onibus");
    const cam = camAt(t, [[INI[10], 960, 540, 1.04], [tVi - .3, 620, 520, 1.06], [tVi + 1, 640, 520, 1.06], [tMo - .3, 960, 520, 1.06], [tPf - 1, 980, 520, 1.06], [tPf - .3, 1300, 520, 1.06], [FIMC[10] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 470, 440, 520, seg(t, tVi - .1, tVi + .4), -.02, () => { txt("🗺️ explicar o caminho", 0, -200, 30, 900, NAVY); miniGrafo(t, 1, "#fdba74"); txt("“vá pelo mercado!”", 0, 170, 28, 800, "#475569"); });
    cartaoBranco(960, 470, 440, 520, seg(t, tMo - .1, tMo + .4), .02, () => { txt("🏍️ mototáxi e entregador", 0, -200, 28, 900, NAVY); miniGrafo(t, seg(t, tEn, tEn + .3), "#4ade80", "🏍️"); pilula("o mais rápido", 0, 170, seg(t, tRa - .05, tRa + .3), YEL, 28); });
    cartaoBranco(1440, 470, 440, 520, seg(t, tPf - .1, tPf + .4), -.02, () => { txt("🚌 ônibus escolar", 0, -200, 30, 900, NAVY); miniGrafo(t, seg(t, tOn, tOn + .3), "#93c5fd", "🚌"); txt("rotas da prefeitura", 0, 170, 28, 800, "#475569"); });
    tela();
    virado(1830, () => caio(1830, 900, .4, [[INI[10], "animada"], [tMo - .05, "surpresa"], [tOn - .05, "feliz"]], t)); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[10] + .1, INI[10] + .5) * (1 - seg(t, tVi - .4, tVi)), 100);
  } };

/* ================= cena 11 — CARTÃO FINAL ================= */
CENAS[11] = { chip: "",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[11], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    ruaFrente(t, cam);
    caio(620, 790, .64, [[INI[11], "feliz"]], t); duda(1320, 790, .62, [[INI[11], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[11] + .1, INI[11] + .5), 76);
    const kf = eout(seg(t, INI[11] + .3, INI[11] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 400, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 452, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 9: "wipe", 10: "cortina", 11: "iris" });
iniciarVideo(CENAS);
