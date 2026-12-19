/* ============================================================================
   9º ano · Missão 1 · GRAFOS E O MELHOR CAMINHO! — animação em código (19/12/2026)
   MUNDO DO VÍDEO: a corrida até a escola. O bairro da Júlia e do Rafa, visto de cima, vira um
   GRAFO DE LUZ (esquinas viram bolinhas, ruas viram linhas com os minutos) e os três caminhos
   disputam uma corrida com placar de soma.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const JULIA9 = { camisa: "#0d9488", cabelo: "#3b2414", tipo: "longo", pele: "#c68a5e", calca: "#1e3a8a", enfeite: "estrela" };
const RAFA9 = { camisa: "#7c3aed", cabelo: "#1c1310", tipo: "curto", pele: "#f1c7a0", calca: "#334155" };
const julia = (x, y, s, keys, t, passo) => pers(JULIA9, x, y, s, keys, t, { passo: passo || 0 });
const rafa = (x, y, s, keys, t, passo) => pers(RAFA9, x, y, s, keys, t, { passo: passo || 0 });
const anda = t => Math.sin(t * 12);
/** cartão branco com conteúdo desenhado no centro (entra como adesivo) */
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

/* ---------------- o grafo do bairro ---------------- */
const NO = { C: [260, 560, "Casa", "🏠", [0, 100]], P: [760, 320, "Padaria", "🥖", [0, -92]], R: [760, 800, "Praça", "🌳", [165, 0]], E: [1260, 560, "Escola", "🏫", [0, 100]] };
const IDS = ["C", "P", "R", "E"];
const ARE = [["C", "P", 3], ["P", "E", 2], ["C", "R", 4], ["R", "E", 4], ["C", "E", 9]];
const AI = { CP: 0, PE: 1, CR: 2, RE: 3, CE: 4 };
/** grafo: o = { no(id), nome(id), are(i), peso(i), luz(i), luzNo(id), corLuz } (funções 0..1) */
function grafo(t, o) {
  const f = (fn, a, d) => fn ? fn(a) : d;
  ARE.forEach(([a, b, p], i) => { const k = f(o.are, i, 1); if (k <= 0) return; const [x1, y1] = NO[a], [x2, y2] = NO[b], L = f(o.luz, i, 0);
    const xe = lerp(x1, x2, eio(cl(k))), ye = lerp(y1, y2, eio(cl(k)));
    g.save(); g.lineCap = "round";
    if (L > 0) { g.strokeStyle = `rgba(253,224,71,${.35 * L})`; g.lineWidth = 34; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke(); }
    g.strokeStyle = L > 0 ? `rgb(${lerp(147, 253, L)},${lerp(197, 224, L)},${lerp(253, 71, L)})` : "#93c5fd"; g.lineWidth = 12 + 6 * L; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xe, ye); g.stroke(); g.restore();
    const kp = f(o.peso, i, 0); if (kp > 0) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = -(y2 - y1), ny = x2 - x1, nl = Math.hypot(nx, ny), off = a === "C" && b === "E" ? 0 : 46, z = back(cl(kp));
      g.save(); g.translate(mx + nx / nl * off * (a === "C" ? -1 : 1), my + ny / nl * off * (a === "C" ? -1 : 1)); g.scale(z, z);
      g.fillStyle = L > .5 ? YEL : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.stroke(); txt(String(p), 0, 3, 44, 900, NAVY); g.restore(); } });
  IDS.forEach(id => { const k = f(o.no, id, 1); if (k <= 0) return; const [x, y, nome, ic, [lx, ly]] = NO[id], z = back(cl(k)), L = f(o.luzNo, id, 0);
    if (L > 0) brilho(x, y, 120, L, t);
    g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = L > .5 ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 52, 0, 7); g.fill(); g.stroke(); emoji(ic, 0, 4, 52); g.restore();
    const kn = f(o.nome, id, 0); if (kn > 0) pilula(nome, x + lx, y + ly, kn, "#fff", 34); });
}
/** posição ao longo de um caminho de vértices, u 0..1 (proporcional ao comprimento desenhado) */
function noCaminhoG(ids, u) {
  const pts = ids.map(id => NO[id]); let tot = 0; const L = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const q = cl(r / L[i]); return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q), Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0])]; } r -= L[i]; }
}
/** carrinho da corrida */
function carrinho(x, y, a, k, t, cor) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  if (Math.abs(Math.cos(a)) > .01 || true) { g.save(); g.globalAlpha *= .5; riscosVelocidade(0, 0, a + Math.PI, 1, t, "#fde047"); g.restore(); }
  g.fillStyle = cor || "#ef4444"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-46, -26, 92, 46, 14); g.fill(); g.stroke(); g.fillStyle = "#bae6fd"; rr(-22, -40, 44, 20, 8); g.fill(); g.stroke();
  g.fillStyle = NAVY; [-26, 26].forEach(dx => { g.beginPath(); g.arc(dx, 22, 12, 0, 7); g.fill(); }); g.restore();
}
/** fundo escuro do "mundo dos grafos" */
function fundoGrafo(t, cam) {
  fundoCor("#0b1530", "#1e1b4b");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  g.strokeStyle = "rgba(96,165,250,.13)"; g.lineWidth = 2; for (let x = -2000; x < 4000; x += 90) { g.beginPath(); g.moveTo(x, -1500); g.lineTo(x, 2600); g.stroke(); } for (let y = -1500; y < 2600; y += 90) { g.beginPath(); g.moveTo(-2000, y); g.lineTo(4000, y); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
}
/** a cidade inteira como grafo (milhões de ruas): nós num reticulado com tremido; kLuz 0..1 acende */
function cidade(t, kLuz, alfa) {
  if (alfa <= 0) return; g.save(); g.globalAlpha *= alfa;
  const N = (i, j) => [-2200 + i * 130 + (hash(i * 31 + j * 7) - .5) * 70, -1500 + j * 130 + (hash(i * 13 + j * 29) - .5) * 70];
  g.lineCap = "round";
  for (let i = 0; i < 44; i++) for (let j = 0; j < 30; j++) { const [x, y] = N(i, j);
    [[1, 0], [0, 1]].forEach(([di, dj], q) => { const h = hash(i * 97 + j * 53 + q * 11); if (h < .22) return; const [x2, y2] = N(i + di, j + dj), on = hash(i * 7 + j * 3 + q) < kLuz;
      g.strokeStyle = on ? `rgba(253,224,71,${.55 + .3 * Math.sin(t * 3 + i + j)})` : "rgba(147,197,253,.35)"; g.lineWidth = on ? 9 : 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); });
    g.fillStyle = "#e0e7ff"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  g.restore();
}

/* ---------------- o bairro visto de cima (antes de virar grafo) ---------------- */
function bairro(t, alfa, kIc) {
  if (alfa <= 0) return; g.save(); g.globalAlpha *= alfa;
  g.fillStyle = "#86efac"; g.fillRect(-1500, -900, 4200, 2900);
  // casinhas espalhadas nos quarteirões
  for (let i = 0; i < 260; i++) { const x = -1400 + hash(i) * 4000, y = -800 + hash(i + 500) * 2700; g.fillStyle = ["#fca5a5", "#fcd34d", "#93c5fd", "#c4b5fd"][i % 4]; rr(x, y, 46, 46, 6); g.fill(); g.fillStyle = "rgba(15,23,42,.25)"; g.fillRect(x, y + 34, 46, 12); }
  // árvores
  for (let i = 0; i < 70; i++) { const x = -1400 + hash(i + 900) * 4000, y = -800 + hash(i + 1300) * 2700; g.fillStyle = "#16a34a"; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); }
  // ruas
  g.lineCap = "round"; ARE.forEach(([a, b]) => { const [x1, y1] = NO[a], [x2, y2] = NO[b]; g.strokeStyle = "#475569"; g.lineWidth = 86; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); });
  ARE.forEach(([a, b]) => { const [x1, y1] = NO[a], [x2, y2] = NO[b]; g.strokeStyle = "#f8fafc"; g.lineWidth = 6; g.setLineDash([26, 22]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); });
  // os lugares (prédios vistos de cima)
  IDS.forEach(id => { const [x, y, , ic] = NO[id]; if (kIc && kIc(id) <= 0) return; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - 64, y - 64, 128, 128, 18); g.fill(); g.stroke(); emoji(ic, x, y + 4, 70); });
  g.restore();
}

/* ---------------- a rua, vista de lado ---------------- */
function rua(t, cam) {
  fundoCor("#7dd3fc", "#e0f2fe");
  camCamada(cam[0], cam[1], cam[2], t, .45);
  for (let i = 0; i < 26; i++) { const x = -1600 + i * 260, h = 180 + hash(i) * 220; g.fillStyle = i % 2 ? "#bfdbfe" : "#a5c8f0"; g.fillRect(x, 640 - h, 220, h + 60); g.fillStyle = "rgba(255,255,255,.5)"; for (let j = 0; j < 3; j++) g.fillRect(x + 30 + j * 60, 660 - h, 30, 30); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  // casa da Júlia e do Rafa
  g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(140, 440, 380, 330, 10); g.fill(); g.stroke(); poly([[110, 450], [330, 290], [550, 450]], "#dc2626", NAVY, 6);
  g.fillStyle = "#92400e"; rr(290, 600, 90, 170, 8); g.fill(); g.stroke(); g.fillStyle = "#bae6fd"; rr(180, 510, 80, 70, 6); g.fill(); g.stroke(); rr(410, 510, 80, 70, 6); g.fill(); g.stroke();
  // padaria
  g.fillStyle = "#fed7aa"; rr(1350, 470, 420, 300, 10); g.fill(); g.stroke(); g.fillStyle = "#ea580c"; rr(1330, 420, 460, 80, 14); g.fill(); g.stroke(); txt("PADARIA 🥖", 1560, 462, 40, 900, "#fff");
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fff" : "#ea580c"; g.fillRect(1350 + i * 70, 500, 70, 40); }
  g.fillStyle = "#bae6fd"; rr(1390, 570, 160, 120, 6); g.fill(); g.stroke(); g.fillStyle = "#92400e"; rr(1610, 600, 100, 170, 8); g.fill(); g.stroke();
  // escola
  g.fillStyle = "#e0e7ff"; rr(2500, 330, 760, 440, 12); g.fill(); g.stroke(); g.fillStyle = "#4f46e5"; rr(2620, 270, 520, 90, 16); g.fill(); g.stroke(); txt("ESCOLA 🏫", 2880, 317, 50, 900, "#fff");
  for (let i = 0; i < 5; i++) { g.fillStyle = "#bae6fd"; rr(2540 + i * 145, 400, 100, 90, 6); g.fill(); g.stroke(); }
  g.fillStyle = "#334155"; rr(2810, 590, 140, 180, 8); g.fill(); g.stroke();
  // calçada e rua
  g.fillStyle = "#cbd5e1"; g.fillRect(-2000, 770, 7000, 90); g.fillStyle = "#94a3b8"; for (let x = -2000; x < 5000; x += 120) g.fillRect(x, 770, 4, 90);
  g.fillStyle = "#334155"; g.fillRect(-2000, 860, 7000, 500); g.fillStyle = "#f8fafc"; for (let x = -2000; x < 5000; x += 200) g.fillRect(x, 960, 110, 12);
}
const YP = 700, SP = .62;          // cintura e escala dos personagens na rua

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "melhor") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 760, 560, .55], [FIMC[0], 760, 560, .48, "out"]]);
    fundoGrafo(t, cam); cidade(t, .2 + .15 * Math.sin(t), 1);
    tela();
    letraJanela("GRAFOS", 960, 290, 250, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#f59e0b"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      const P = []; for (let i = 0; i < 16; i++) P.push([(hash(i) * w + tt * 60 * (i % 3 + 1)) % w, hash(i + 40) * h]);
      c2.lineWidth = 6; P.forEach((p, i) => { const q = P[(i + 3) % 16]; c2.strokeStyle = i % 4 ? "#1e3a8a" : "#dc2626"; c2.beginPath(); c2.moveTo(p[0], p[1]); c2.lineTo(q[0], q[1]); c2.stroke(); });
      P.forEach(p => { c2.fillStyle = "#fff"; c2.strokeStyle = "#1e3a8a"; c2.lineWidth = 5; c2.beginPath(); c2.arc(p[0], p[1], 14, 0, 7); c2.fill(); c2.stroke(); }); }, t);
    palavraMascara("O MELHOR CAMINHO!", 960, 500, seg(t, wt(0, "melhor") - .15, wt(0, "melhor") + .6), 76);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 610, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 654, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: quem chegou primeiro? ================= */
CENAS[1] = { chip: "A CORRIDA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "sairam"), "pop"], [wt(1, "direta"), "voa"], [wt(1, "padaria"), "voa"], [wt(1, "quem") - .2, "whoosh"], [wt(1, "Rafa", 2), "ding"]]; },
  draw(t) {
    const tS = wt(1, "sairam"), tJ = wt(1, "Julia", 1), tR = wt(1, "Rafa", 1), tPa = wt(1, "padaria"), tQ = wt(1, "quem"), tR2 = wt(1, "Rafa", 2);
    const corte = t >= tQ - .2;
    if (!corte) {
      const xj = 560 + Math.max(0, t - tJ) * 230, xr = 450 + Math.max(0, t - tR) * 260;
      const cam = camAt(t, [[INI[1], 460, 560, 1.12], [tS - .2, 560, 540, 1.04], [tJ + .3, 900, 540, 1], [tPa, 1250, 540, 1]]);
      rua(t, cam);
      julia(xj, YP, SP, [[INI[1], "feliz"], [tS, "animada"], [tJ, "orgulhosa"]], t, t > tJ ? anda(t) : 0);
      rafa(xr, YP, SP, [[INI[1], "feliz"], [tS, "animada"], [tR, "foco"]], t, t > tR ? anda(t) : 0);
      pilula("➡️ rua direta", xj, YP - 330, seg(t, wt(1, "direta") - .05, wt(1, "direta") + .3), "#0d9488", 32, "#fff");
      pilula("🥖 pela padaria", xr, YP - 330, seg(t, tPa - .05, tPa + .3), "#7c3aed", 32, "#fff");
      tela();
    } else {
      const xj = Math.min(2470, 2080 + (t - tQ + .2) * 260);
      const cam = camAt(t, [[tQ - .2, 2700, 540, 1.02], [tR2 - .25, 2700, 540, 1.02], [tR2 + .1, xj, 460, 1.5]]);
      rua(t, cam);
      rafa(2720, YP, SP, [[tQ - .2, "animada"], [tR2, "feliz"]], t);
      julia(xj, YP, SP, [[tQ - .2, "foco"], [tR2, "surpresa"]], t, xj < 2470 ? anda(t) : 0);
      pilula("1º 🏁", 2720, YP - 340, seg(t, tR2 - .05, tR2 + .3), YEL, 40);
      tela();
    }
  } };

/* ================= cena 2 — COMO PODE? O aplicativo de mapa ================= */
function celularMapa(x, y, s, k, t, kGrafo) {
  adesivo(fora => { rr(-170, -290, 340, 580, 46); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill();
    g.save(); rr(-148, -256, 296, 512, 24); g.clip(); g.fillStyle = "#86efac"; g.fillRect(-148, -256, 296, 512);
    g.save(); g.scale(.22, .22); g.translate(-760, -560); bairro(t, 1 - kGrafo); if (kGrafo > 0) { g.fillStyle = `rgba(11,21,48,${kGrafo})`; g.fillRect(-500, -500, 2600, 2000); grafo(t, { no: () => kGrafo, are: () => kGrafo }); } g.restore();
    g.restore(); g.fillStyle = "#e2e8f0"; rr(-40, 262, 80, 12, 6); g.fill(); }, x, y, s, .04, k);
}
CENAS[2] = { chip: "O APLICATIVO DE MAPA",
  sons() { return [[INI[2] + .1, "misterio"], [wt(2, "segredo"), "pop"], [wt(2, "application"), "ding"], [wt(2, "grafo"), "match"]]; },
  draw(t) {
    const tC = wt(2, "Como"), tSe = wt(2, "segredo"), tA = wt(2, "application"), tEn = wt(2, "enxerga"), tG = wt(2, "grafo");
    const cam = camAt(t, [[INI[2], 2470, 470, 1.4], [tSe - .3, 2650, 520, 1.05]]);
    rua(t, cam);
    rafa(2720, YP, SP, [[INI[2], "feliz"], [tSe, "explicando"]], t);
    julia(2470, YP, SP, [[INI[2], "confusa"], [wt(2, "parece"), "pensando"], [tSe, "curiosa"], [tG, "maravilhada"]], t);
    const kq = seg(t, tC - .1, tC + .3) * (1 - seg(t, tSe - .3, tSe)); if (kq > 0) { const z = back(kq); g.save(); g.translate(2470, YP - 360); g.scale(z, z); txt("?", 0, 0, 120, 900, "#e11d48"); g.restore(); }
    tela();
    celularMapa(1530, 470, .95, seg(t, tSe - .05, tSe + .4), t, seg(t, tG - .1, tG + .8));
    termoIngles("application", "aplicativo (app)", "programa do celular ou do computador", 760, 690, seg(t, tA - .1, tA + .4) * (1 - seg(t, tEn - .3, tEn)), .9);
    pilula("GRAFO", 1530, 840, seg(t, tG, tG + .4), YEL, 46);
  } };

/* ================= cena 3 — VOAR SOBRE O BAIRRO: o bairro vira grafo ================= */
const ICONES = [["🛣️ ruas", "ruas"], ["👫 amizades", "amizades"], ["✈️ voos", "voos"], ["🔌 cabos", "cabos"]];
CENAS[3] = { chip: "O QUE É UM GRAFO",
  sons() { const s = [[INI[3] + .05, "voa"], [wt(3, "desenho"), "match"], [wt(3, "grafo"), "ding"], [wt(3, "vertices"), "pop"], [wt(3, "arestas"), "pop"]]; ICONES.forEach(([, w]) => s.push([wt(3, w), "tique"])); return s; },
  draw(t) {
    const tCi = wt(3, "cima"), tD = wt(3, "desenho"), tG = wt(3, "grafo"), tV = wt(3, "vertices"), tA = wt(3, "arestas"), tL = wt(3, "ligacoes");
    const cam = camAt(t, [[INI[3], 260, 560, 2.3], [tCi + .3, 760, 540, .95, "inout"], [tL - .3, 760, 520, .9]]);
    const m = seg(t, tD - .1, tD + 1.1);
    fundoGrafo(t, cam); bairro(t, 1 - m, id => id === "C" ? 1 : seg(t, tCi + .2, tCi + .5));
    const kV = seg(t, tV - .05, tV + .3) * (1 - seg(t, tA, tA + .3)), kA = seg(t, tA - .05, tA + .3) * (1 - seg(t, tL - .2, tL + .2));
    grafo(t, { no: () => m, are: () => m, luzNo: () => kV, luz: () => kA });
    tela();
    palavraMascara("GRAFO", 960, 180, seg(t, tG - .1, tG + .5), 96);
    pilula("vértices = pontos", 1690, 420, seg(t, tV - .05, tV + .3) * (1 - seg(t, tL - .2, tL + .1)), YEL, 34);
    pilula("arestas = linhas", 1690, 520, seg(t, tA - .05, tA + .3) * (1 - seg(t, tL - .2, tL + .1)), "#93c5fd", 34);
    ICONES.forEach(([s, w], i) => pilula(s, 1700, 330 + i * 110, seg(t, wt(3, w) - .05, wt(3, w) + .3), "#fff", 34));
  } };

/* ================= cena 4 — VÉRTICE E ARESTA ================= */
const CAM_G = [760, 520, .95];
CENAS[4] = { chip: "VÉRTICE E ARESTA",
  sons() { return [[wt(4, "vertice"), "pop"], [wt(4, "esquina"), "tique"], [wt(4, "casa"), "tique"], [wt(4, "escola"), "tique"], [wt(4, "aresta"), "ding"]]; },
  draw(t) {
    const tV = wt(4, "vertice"), tCa = wt(4, "casa"), tEs = wt(4, "escola"), tA = wt(4, "aresta"), tRu = wt(4, "rua");
    const cam = camAt(t, [[INI[4], 760, 520, .9], [tV - .2, 760, 520, .95], [tA - .3, 700, 480, 1.02]]);
    fundoGrafo(t, cam);
    grafo(t, { nome: id => seg(t, tV + IDS.indexOf(id) * .25, tV + .3 + IDS.indexOf(id) * .25),
      luzNo: id => id === "C" ? seg(t, tCa - .1, tCa + .2) * (1 - seg(t, tEs - .2, tEs)) : id === "E" ? seg(t, tEs - .1, tEs + .2) * (1 - seg(t, tA - .3, tA)) : 0,
      luz: i => i === AI.CP ? seg(t, tA - .1, tA + .3) : 0 });
    tela();
    pilula("VÉRTICE (ou nó)", 1690, 400, seg(t, tV - .05, tV + .35), YEL, 38);
    pilula("ARESTA", 1690, 520, seg(t, tA - .05, tA + .35), "#93c5fd", 38);
    pilula("= uma rua", 1690, 610, seg(t, tRu - .05, tRu + .3), "#fff", 30);
  } };

/* ================= cena 5 — O PESO ================= */
const PESOW = [["tres", 0, AI.CP], ["dois", 0, AI.PE], ["quatro", 0, AI.CR], ["quatro", 1, AI.RE], ["nove", 0, AI.CE]];
CENAS[5] = { chip: "O PESO",
  sons() { const s = [[wt(5, "peso"), "ding"], [wt(5, "tempo"), "tique"], [wt(5, "distancia"), "tique"], [wt(5, "preco"), "tique"]]; PESOW.forEach(([w, n]) => s.push([wt(5, w, n), "pop"])); return s; },
  draw(t) {
    const tP = wt(5, "peso"), tMi = wt(5, "minutos");
    const tw = PESOW.map(([w, n]) => wt(5, w, n)), idx = i => PESOW.findIndex(p => p[2] === i);
    const cam = camAt(t, [[INI[5], 700, 480, 1.02], [tw[0] - .3, 760, 520, .95]]);
    fundoGrafo(t, cam);
    grafo(t, { nome: () => 1, peso: i => seg(t, tw[idx(i)] - .05, tw[idx(i)] + .3),
      luz: i => { const q = tw[idx(i)]; return seg(t, q - .1, q + .1) * (1 - seg(t, q + .7, q + 1)); } });
    tela();
    pilula("PESO = custo de passar", 1690, 330, seg(t, tP - .05, tP + .35), YEL, 32);
    [["⏱️ tempo", "tempo"], ["📏 distância", "distancia"], ["💰 preço", "preco"]].forEach(([s, w], i) => pilula(s, 1690, 430 + i * 90, seg(t, wt(5, w) - .05, wt(5, w) + .3), "#fff", 30));
    pilula("no bairro: minutos", 1690, 720, seg(t, tMi - .05, tMi + .3), "#93c5fd", 30);
  } };

/* ================= cena 6 — O GRAU ================= */
CENAS[6] = { chip: "O GRAU",
  sons() { return [[wt(6, "grau"), "ding"], [wt(6, "padaria"), "tique"], [wt(6, "praca"), "tique"], [wt(6, "escola"), "tique"], [wt(6, "tres", 1), "pop"], [wt(6, "dois"), "pop"]]; },
  draw(t) {
    const tG = wt(6, "grau"), tPa = wt(6, "padaria"), tPr = wt(6, "praca"), tEs = wt(6, "escola"), t3 = wt(6, "tres", 1), tPa2 = wt(6, "padaria", 1), t2 = wt(6, "dois");
    const cam = camAt(t, [[INI[6], 760, 520, .95], [tPa - .3, 560, 540, 1.05], [tPa2 - .3, 760, 480, 1]]);
    fundoGrafo(t, cam);
    const piscaC = (q) => seg(t, q - .1, q + .1) * (1 - seg(t, t3 + .6, t3 + 1)), piscaP = seg(t, tPa2 - .1, tPa2 + .2) * (1 - seg(t, t2 + 1, t2 + 1.4));
    grafo(t, { nome: () => 1, peso: () => 1,
      luzNo: id => id === "C" ? seg(t, tG, tG + .3) * (1 - seg(t, tPa2 - .3, tPa2)) : id === "P" ? piscaP : 0,
      luz: i => i === AI.CP ? Math.max(piscaC(tPa), piscaP) : i === AI.CR ? piscaC(tPr) : i === AI.CE ? piscaC(tEs) : i === AI.PE ? piscaP : 0 });
    // contador de arestas que saem da Casa
    const n = t < tPa ? 0 : t < tPr ? 1 : t < tEs ? 2 : 3, kc = seg(t, tPa - .1, tPa + .2) * (1 - seg(t, t3 + .4, t3 + .7));
    if (kc > 0) { const z = back(kc); g.save(); g.translate(NO.C[0] - 10, NO.C[1] - 140); g.scale(z, z); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.fill(); g.stroke(); txt(String(n), 0, 3, 52, 900, NAVY); g.restore(); }
    tela();
    pilula("GRAU = arestas que saem", 1690, 330, seg(t, tG - .05, tG + .35), YEL, 30);
    pilula("🏠 Casa: grau 3", 1690, 450, seg(t, t3 - .05, t3 + .3), "#fff", 34);
    pilula("🥖 Padaria: grau 2", 1690, 550, seg(t, t2 - .05, t2 + .3), "#fff", 34);
  } };

/* ================= cena 7 — O CAMINHO ================= */
CENAS[7] = { chip: "O CAMINHO",
  sons() { return [[wt(7, "caminho"), "ding"], [wt(7, "casa"), "tique"], [wt(7, "padaria"), "tique"], [wt(7, "escola"), "tique"], [wt(7, "soma"), "pop"]]; },
  draw(t) {
    const tCm = wt(7, "caminho"), tCa = wt(7, "casa"), tPa = wt(7, "padaria"), tEs = wt(7, "escola"), tT = wt(7, "tamanho"), tSo = wt(7, "soma");
    const cam = camAt(t, [[INI[7], 760, 520, .95], [tCa - .3, 760, 480, 1]]);
    fundoGrafo(t, cam);
    grafo(t, { nome: () => 1, peso: () => 1,
      luzNo: id => id === "C" ? seg(t, tCa - .1, tCa + .2) : id === "P" ? seg(t, tPa - .1, tPa + .2) : id === "E" ? seg(t, tEs - .1, tEs + .2) : 0,
      luz: i => i === AI.CP ? seg(t, tCa, tPa) : i === AI.PE ? seg(t, tPa, tEs) : 0 });
    tela();
    pilula("CAMINHO", 1690, 360, seg(t, tCm - .05, tCm + .35), YEL, 40);
    pilula("🏠 → 🥖 → 🏫", 1690, 460, seg(t, tCa - .05, tCa + .3), "#fff", 36);
    pilula("tamanho do caminho", 1690, 600, seg(t, tT - .05, tT + .3), "#93c5fd", 30);
    pilula("= soma dos pesos", 1690, 690, seg(t, tSo - .05, tSo + .3), YEL, 32);
  } };

/* ================= cenas 8, 9 e 10 — A CORRIDA (placar de soma) ================= */
const RAIAS = [["rua direta", "#ef4444"], ["pela praça", "#22c55e"], ["pela padaria", "#3b82f6"]];
function placarCorrida(t, kP, vals, trofeu) {
  if (kP <= 0) return; const z = back(cl(kP)); g.save(); g.translate(1690, 520); g.scale(z, z);
  g.fillStyle = "#0f172a"; g.strokeStyle = "#fff"; g.lineWidth = 5; rr(-210, -300, 420, 600, 30); g.fill(); g.stroke();
  txt("🏁 PLACAR", 0, -250, 38, 900, YEL);
  RAIAS.forEach(([s, cor], i) => { const y = -150 + i * 150; g.fillStyle = cor; rr(-190, y - 44, 18, 88, 9); g.fill(); txt(s, -160, y, 30, 800, "#fff", "left");
    const v = vals[i]; g.fillStyle = v && v.k > 0 ? "#fff" : "rgba(255,255,255,.15)"; rr(90, y - 40, 100, 80, 16); g.fill();
    if (v && v.k > 0) { const zz = back(cl(v.k)); g.save(); g.translate(140, y + 3); g.scale(zz, zz); txt(String(v.n), 0, 0, 50, 900, NAVY); g.restore(); }
    if (i === 2 && trofeu > 0) { const zz = back(cl(trofeu)); g.save(); g.translate(140, y - 78 - (1 - eout(cl(trofeu))) * 200); g.scale(zz, zz); emoji("🏆", 0, 0, 60); g.restore(); } });
  g.restore();
}
const tPlacar = () => [wt(8, "Total"), wt(9, "oito"), wt(10, "cinco")];
function cenaCorrida(k, t, rota, u, cor, luzes) {
  const cam = camAt(t, [[INI[k], 860, 540, 1.02], [INI[k] + .6, 900, 540, 1]]);
  fundoGrafo(t, cam);
  grafo(t, { nome: () => 1, peso: () => 1, luz: luzes });
  const [x, y, a] = noCaminhoG(rota, u); carrinho(x, y - 4, a, seg(t, INI[k], INI[k] + .3), t, cor);
  tela();
  const tp = tPlacar(); placarCorrida(t, k === 8 ? seg(t, wt(8, "corrida") - .1, wt(8, "corrida") + .4) : 1, tp.map((q, i) => ({ n: [9, 8, 5][i], k: seg(t, q - .05, q + .35) })), seg(t, wt(10, "curto") - .1, wt(10, "curto") + .5));
}
CENAS[8] = { chip: "A CORRIDA",
  sons() { return [[wt(8, "corrida"), "festa"], [wt(8, "direta"), "zum"], [wt(8, "nove"), "pop"], [wt(8, "Total"), "ding"]]; },
  draw(t) {
    const tD = wt(8, "direta"), tN = wt(8, "nove");
    const u = seg(t, tD, tN), lit = seg(t, tD, tN);
    cenaCorrida(8, t, ["C", "E"], u, RAIAS[0][1], i => i === AI.CE ? lit : 0);
    palavra("CORRIDA!", 760, 180, seg(t, wt(8, "corrida") - .1, wt(8, "corrida") + .4) * (1 - seg(t, tD - .2, tD + .1)), 86);
    pilula("9 minutos", 760, 640, seg(t, wt(8, "Total") - .05, wt(8, "Total") + .3), "#ef4444", 38, "#fff");
  } };
CENAS[9] = { chip: "A CORRIDA",
  sons() { return [[wt(9, "casa"), "zum"], [wt(9, "Quatro"), "pop"], [wt(9, "quatro", 1), "pop"], [wt(9, "oito"), "ding"]]; },
  draw(t) {
    const tC = wt(9, "casa"), tE = wt(9, "escola"), tO = wt(9, "oito");
    const u = seg(t, tC, tE + .4);
    cenaCorrida(9, t, ["C", "R", "E"], u, RAIAS[1][1], i => i === AI.CR ? seg(t, tC, (tC + tE + .4) / 2) : i === AI.RE ? seg(t, (tC + tE + .4) / 2, tE + .4) : 0);
    pilula("4 + 4 = 8", 400, 330, seg(t, tO - .05, tO + .3), "#22c55e", 40, "#fff");
  } };
CENAS[10] = { chip: "CAMINHO MAIS CURTO",
  sons() { return [[wt(10, "casa"), "zum"], [wt(10, "Tres"), "pop"], [wt(10, "dois"), "pop"], [wt(10, "cinco"), "festa"], [wt(10, "curto"), "desce"], [wt(10, "menor"), "ding"]]; },
  draw(t) {
    const tC = wt(10, "casa"), tE = wt(10, "escola"), tCi = wt(10, "cinco"), tCu = wt(10, "curto"), tM = wt(10, "menor");
    const u = seg(t, tC, tE + .4);
    cenaCorrida(10, t, ["C", "P", "E"], u, RAIAS[2][1], i => i === AI.CP ? seg(t, tC, (tC + tE + .4) / 2) : i === AI.PE ? seg(t, (tC + tE + .4) / 2, tE + .4) : 0);
    pilula("3 + 2 = 5", 400, 330, seg(t, tCi - .05, tCi + .3), "#3b82f6", 40, "#fff");
    palavraMascara("CAMINHO MAIS CURTO", 900, 140, seg(t, tCu - .1, tCu + .5), 66);
    pilula("= menor soma dos pesos", 1690, 870, seg(t, tM - .05, tM + .3), YEL, 26);
  } };

/* ================= cena 11 — A SURPRESA: menos paradas × menor soma ================= */
function miniG(t, rota, cor) {
  g.save(); g.scale(.3, .3); g.translate(-760, -560);
  g.fillStyle = "#0b1530"; rr(80, 160, 1360, 800, 60); g.fill();
  const on = i => { const [a, b] = ARE[i]; for (let q = 1; q < rota.length; q++) if ((rota[q - 1] === a && rota[q] === b) || (rota[q - 1] === b && rota[q] === a)) return 1; return 0; };
  grafo(t, { peso: () => 1, luz: on }); g.restore();
}
CENAS[11] = { chip: "A SURPRESA",
  sons() { return [[wt(11, "surpresa"), "misterio"], [wt(11, "direta"), "pop"], [wt(11, "nove"), "alerta"], [wt(11, "nem"), "pop"], [wt(11, "menor"), "ding"]]; },
  draw(t) {
    const tSu = wt(11, "surpresa"), tD = wt(11, "direta"), tN = wt(11, "nove"), tNem = wt(11, "nem"), tM = wt(11, "menor");
    const cam = camAt(t, [[INI[11], 960, 540, 1.05], [FIMC[11], 960, 540, 1]]);
    fundoGrafo(t, cam); tela();
    cartaoBranco(560, 480 + Math.sin(t * 1.6) * 8, 640, 520, seg(t, tD - .1, tD + .4), -.02 + Math.sin(t * 1.3) * .012, () => { txt("rua direta", 0, -200, 40, 900, NAVY); g.save(); g.translate(0, -10); miniG(t, ["C", "E"]); g.restore();
      txt("1 aresta só", 0, 160, 32, 800, "#475569"); txt("soma 9", 0, 210, 44, 900, "#dc2626"); });
    visto(820, 260, 46, seg(t, tN, tN + .3), true);
    cartaoBranco(1360, 480 + Math.sin(t * 1.6 + 1.5) * 8, 640, 520, seg(t, tNem - .1, tNem + .4), .02 + Math.sin(t * 1.3 + 1) * .012, () => { txt("pela padaria", 0, -200, 40, 900, NAVY); g.save(); g.translate(0, -10); miniG(t, ["C", "P", "E"]); g.restore();
      txt("2 arestas", 0, 160, 32, 800, "#475569"); txt("soma 5", 0, 210, 44, 900, "#15803d"); });
    visto(1620, 260, 46, seg(t, tM, tM + .3));
    palavra("SURPRESA!", 960, 180, seg(t, tSu - .1, tSu + .4) * (1 - seg(t, tD - .2, tD + .1)), 80);
    pilula("mais curto = MENOR SOMA", 960, 820, seg(t, tM - .05, tM + .35), YEL, 40);
  } };

/* ================= cena 12 — MILHÕES DE RUAS e o GPS ================= */
function satelite(x, y, k, t) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.rotate(Math.sin(t) * .1);
  g.fillStyle = "#1d4ed8"; g.strokeStyle = "#fff"; g.lineWidth = 4; [-1, 1].forEach(sx => { rr(sx * 70 - 50, -26, 100, 52, 6); g.fill(); g.stroke(); });
  g.fillStyle = "#e2e8f0"; rr(-28, -36, 56, 72, 10); g.fill(); g.stroke(); g.fillStyle = "#fde047"; g.beginPath(); g.arc(0, 46, 12, 0, 7); g.fill(); g.restore();
}
CENAS[12] = { chip: "O GPS",
  sons() { return [[wt(12, "milhoes"), "pullback"], [wt(12, "GPS"), "pop"], [wt(12, "GPS", 1), "ding"], [wt(12, "satelites"), "zum"], [wt(12, "onde"), "pop"]]; },
  draw(t) {
    const tMi = wt(12, "milhoes"), tSe = wt(12, "segundos"), tG = wt(12, "GPS"), tG1 = wt(12, "GPS", 1), tSa = wt(12, "satelites"), tOn = wt(12, "onde");
    const cam = camAt(t, [[INI[12], 760, 520, .95], [tMi - .1, 760, 520, .95], [tSe + .8, 760, 520, .3, "inout"]]);
    fundoGrafo(t, cam);
    const kc = seg(t, tMi - .2, tMi + .6); cidade(t, seg(t, tMi, tSe + 1.5), kc);
    grafo(t, { nome: () => 1 - kc, peso: () => 1 - kc, luz: i => (i === AI.CP || i === AI.PE) ? 1 : 0 });
    tela();
    pilula("milhões de ruas, em segundos", 960, 180, seg(t, tMi - .05, tMi + .35) * (1 - seg(t, tG - .3, tG)), YEL, 38);
    // celular com o alfinete e o satélite
    const kF = seg(t, tG - .1, tG + .4);
    adesivo(fora => { rr(-130, -220, 260, 440, 38); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill(); g.fillStyle = "#0b1530"; rr(-110, -190, 220, 380, 18); g.fill();
      g.strokeStyle = "#fde047"; g.lineWidth = 6; g.beginPath(); g.moveTo(-80, 140); g.lineTo(-20, 40); g.lineTo(60, 0); g.lineTo(70, -120); g.stroke();
      const kp = seg(t, tOn - .1, tOn + .3); if (kp > 0) { g.save(); g.translate(-20, 40 - (1 - eout(kp)) * 60); emoji("📍", 0, -20, 60); g.restore(); } }, 1620, 640, 1, .03, kF);
    satelite(1620, 230, seg(t, tSa - .1, tSa + .3), t);
    const kw = seg(t, tSa, tSa + .3); if (kw > 0) for (let i = 0; i < 3; i++) { const f = ((t * 1.2 + i / 3) % 1); g.save(); g.globalAlpha = kw * (1 - f); g.strokeStyle = "#fde047"; g.lineWidth = 6; g.beginPath(); g.arc(1620, 270 + f * 150, 40 + f * 60, .2 * Math.PI, .8 * Math.PI); g.stroke(); g.restore(); }
    termoIngles("GPS", "Global Positioning System", "Sistema de Posicionamento Global", 720, 640, seg(t, tG1 - .1, tG1 + .4), .9);
    pilula("📍 onde você está", 1620, 900 - 40, seg(t, tOn - .05, tOn + .3), YEL, 30);
  } };

/* ================= cena 13 — VITÓRIA: juntos pela padaria ================= */
CENAS[13] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "mapa"), "pop"], [wt(13, "padaria"), "tique"], [wt(13, "Cinco"), "ding"], [wt(13, "pao"), "pop"], [wt(13, "cumprida"), "festa"]]; },
  draw(t) {
    const tMa = wt(13, "mapa"), tPa = wt(13, "padaria"), tCi = wt(13, "Cinco"), tPq = wt(13, "pao"), tCu = wt(13, "cumprida");
    const x0 = Math.min(2560, 1500 + Math.max(0, t - tPa) * 420);
    const cam = camAt(t, [[INI[13], 800, 520, 1], [tPa - .2, 1500, 520, 1], [tCi - .3, 2600, 520, 1]]);
    rua(t, cam);
    const xj = t < tPa ? 620 + Math.max(0, t - INI[13] - .3) * 0 : x0, xr = xj + 170, andando = t > tPa && x0 < 2560;
    julia(xj, YP, SP, [[INI[13], "foco"], [tPa, "animada"], [tCu, "feliz"]], t, andando ? anda(t) : 0);
    rafa(xr, YP, SP, [[INI[13], "feliz"], [tCu, "orgulhosa"]], t, andando ? anda(t + .3) : 0);
    pilula("📱 mapa: 5 min", xj, YP - 330, seg(t, tMa - .05, tMa + .3) * (1 - seg(t, tPa + .6, tPa + 1)), "#0d9488", 30, "#fff");
    // saquinho de pão de queijo na mão do Rafa
    const ks = seg(t, tPq - .1, tPq + .3); if (ks > 0) { const z = back(ks); g.save(); g.translate(xr + 70, YP + 10); g.scale(z, z); g.fillStyle = "#d6a35c"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-36, -40, 72, 80, 8); g.fill(); g.stroke(); emoji("🧀", 0, 0, 40); g.restore(); }
    pilula("⏱️ 5 minutos", xj + 85, YP - 340, seg(t, tCi - .05, tCi + .3), YEL, 36);
    tela();
    palavra("MISSÃO CUMPRIDA!", 960, 220, seg(t, tCu, tCu + .4), 80); confete(t, tCu, 960, 260);
  } };

/* ================= cena 14 — ONDE EU USO ISSO? ================= */
CENAS[14] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "mapa"), "pop"], [wt(14, "entrega"), "tique"], [wt(14, "redes"), "pop"], [wt(14, "comum"), "ding"], [wt(14, "internet"), "pop"], [wt(14, "pacotes"), "zum"]]; },
  draw(t) {
    const tMa = wt(14, "mapa"), tEn = wt(14, "entrega"), tRe = wt(14, "redes"), tCo = wt(14, "comum"), tIn = wt(14, "internet"), tPc = wt(14, "pacotes");
    const cam = camAt(t, [[INI[14], 960, 540, 1.04], [tMa - .3, 480, 520, 1.12], [tRe - .3, 960, 520, 1.1], [tIn - .3, 1440, 520, 1.12], [FIMC[14] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    // 1) aplicativo de mapa e de entrega
    cartaoBranco(480, 500, 440, 560, seg(t, tMa - .1, tMa + .4), -.02, () => { txt("🗺️ mapa e entrega", 0, -235, 32, 900, NAVY);
      g.save(); rr(-190, -200, 380, 400, 20); g.clip(); g.fillStyle = "#dcfce7"; g.fillRect(-190, -200, 380, 400); g.strokeStyle = "#cbd5e1"; g.lineWidth = 16;
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 80, -200); g.lineTo(i * 80, 200); g.stroke(); g.beginPath(); g.moveTo(-190, i * 80); g.lineTo(190, i * 80); g.stroke(); }
      const R = [[-160, 160], [-80, 160], [-80, 0], [80, 0], [80, -160]]; g.strokeStyle = "#2563eb"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); R.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
      const u = (Math.max(0, t - tMa) * .35) % 1, seg4 = Math.min(3, Math.floor(u * 4)), q = u * 4 - seg4, px = lerp(R[seg4][0], R[seg4 + 1][0], q), py = lerp(R[seg4][1], R[seg4 + 1][1], q);
      emoji(t > tEn ? "🛵" : "🚗", px, py, 44); emoji("📍", 80, -180, 40); g.restore(); });
    pilula("caminho mais curto", 480, 830, seg(t, tEn - .05, tEn + .3) * (1 - seg(t, tRe - .3, tRe)), "#2563eb", 28, "#fff");
    // 2) rede social: pessoas = vértices, amizades = arestas
    cartaoBranco(960, 500, 440, 560, seg(t, tRe - .1, tRe + .4), .02, () => { txt("👥 rede social", 0, -235, 32, 900, NAVY);
      const P = [[-130, -110], [0, -150], [130, -100], [-150, 60], [0, 10], [140, 80], [-40, 170], [90, 180]], A = [[0, 1], [1, 2], [0, 4], [2, 4], [3, 4], [4, 5], [3, 6], [4, 7], [5, 7], [6, 7]];
      const comum = seg(t, tCo - .1, tCo + .3);
      A.forEach(([a, b]) => { const hi = comum > 0 && ((a === 4 && (b === 0 || b === 2)) || (b === 4 && (a === 0 || a === 2))); g.strokeStyle = hi ? "#f59e0b" : "#94a3b8"; g.lineWidth = hi ? 9 : 6; g.beginPath(); g.moveTo(...P[a]); g.lineTo(...P[b]); g.stroke(); });
      P.forEach(([x, y], i) => { if (i === 4 && comum > 0) brilho(x, y, 70, comum, t); g.fillStyle = `hsl(${i * 47},70%,62%)`; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.stroke(); emoji("🙂", x, y + 2, 30); }); });
    pilula("amigos em comum", 960, 830, seg(t, tCo - .05, tCo + .3) * (1 - seg(t, tIn - .3, tIn)), "#f59e0b", 28, "#fff");
    // 3) internet: roteadores ligados por cabos, pacotes correndo
    cartaoBranco(1440, 500, 440, 560, seg(t, tIn - .1, tIn + .4), -.02, () => { txt("🌐 internet", 0, -235, 32, 900, NAVY);
      const Rt = [[-140, -120], [100, -140], [-120, 60], [130, 40], [0, 170]], Ca = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4], [0, 3]];
      g.strokeStyle = "#475569"; g.lineWidth = 7; Ca.forEach(([a, b]) => { g.beginPath(); g.moveTo(...Rt[a]); g.lineTo(...Rt[b]); g.stroke(); });
      if (t > tPc - .2) { const rota = [0, 3, 4]; for (let p = 0; p < 3; p++) { const u = (Math.max(0, t - tPc) * .6 + p / 3) % 1, s2 = u < .5 ? 0 : 1, q = (u % .5) * 2, A0 = Rt[rota[s2]], B0 = Rt[rota[s2 + 1]]; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 3; rr(lerp(A0[0], B0[0], q) - 14, lerp(A0[1], B0[1], q) - 10, 28, 20, 5); g.fill(); g.stroke(); } }
      Rt.forEach(([x, y]) => { g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 40, y - 22, 80, 44, 10); g.fill(); g.stroke(); g.fillStyle = "#4ade80"; [-18, 0, 18].forEach(dx => { g.beginPath(); g.arc(x + dx, y, 5, 0, 7); g.fill(); }); }); });
    pilula("pacotes no melhor caminho", 1440, 830, seg(t, tPc - .05, tPc + .3), "#16a34a", 28, "#fff");
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, FIMC[13] + .1, FIMC[13] + .5) * (1 - seg(t, tMa - .4, tMa)), 76);
  } };

/* ================= cena 15 — CARTÃO FINAL ================= */
CENAS[15] = { chip: "",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[15], 2600, 540, 1.06], [FIM, 2600, 540, 1]]);
    rua(t, cam);
    julia(2300, YP, SP, [[INI[15], "feliz"]], t); rafa(2900, YP, SP, [[INI[15], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[15] + .1, INI[15] + .5), 76);
    const kf = eout(seg(t, INI[15] + .3, INI[15] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
