/* ============================================================================
   Vídeo para o professor · "Os 12 efeitos de acabamento" — animação em código
   MUNDO DO VÍDEO: o próprio Portal da Informática — a Arena Céu (sala de espera nas nuvens), a roleta
   de quem lê, o Trem da Revisão, a largada, o placar e o pódio — com o Cronobô de apresentador e a Lara.
   Cada cena mostra UM efeito: a placa com o nome em inglês e em português e o efeito acontecendo de verdade.
   (06/12/2026, pedido do professor; voz gerada por ele, crivo ok)
   ============================================================================ */
const CENAS = [], SC = [];
const LARA = { camisa: "#8b5cf6", cabelo: "#5a2e17", tipo: "longo", enfeite: "estrela" };
const NOMES = ["LARA", "LÉO", "BIA", "DAVI", "NINA", "CAIO", "DUDA", "THEO"];
const CORES = ["#f43f5e", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899", "#06b6d4", "#84cc16"];

/* ---------------- o mundo do portal ---------------- */
function ceu(c1, c2) { g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1 || "#5aa9f5"); gr.addColorStop(1, c2 || "#c7ebff"); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function nuvem(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fff"; [[0, 0, 60], [55, -22, 72], [120, 0, 56], [60, 22, 60]].forEach(([a, b, r]) => { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }); g.restore(); }
function nuvens(t, n, y0, faixa, vel) { for (let i = 0; i < n; i++) { const x = ((hash(i) * 4200 + t * (vel || 18) * (.5 + hash(i + 4))) % 4200) - 1100; nuvem(x, y0 + hash(i + 2) * faixa, .55 + hash(i + 1) * .8); } }
function sol(x, y, t) { brilho(x, y, 260, .8, t, "255,236,150"); g.fillStyle = "#ffe066"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 80, 0, 7); g.fill(); g.stroke(); }
function arena(t, placa) {
  g.fillStyle = "#8b5e3c"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(330, 700); g.quadraticCurveTo(700, 1060, 960, 1120); g.quadraticCurveTo(1220, 1060, 1590, 700); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#6b4528"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(560 + i * 160, 820 + hash(i) * 120, 18 + hash(i + 3) * 14, 0, 7); g.fill(); }
  g.fillStyle = "#4ade80"; g.beginPath(); g.ellipse(960, 700, 640, 125, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#86efac"; g.beginPath(); g.ellipse(960, 690, 580, 98, 0, 0, 7); g.fill();
  if (placa !== false) { g.fillStyle = "#7c4a24"; g.fillRect(946, 470, 28, 200); g.fillStyle = YEL; rr(780, 430, 360, 84, 22); g.fill(); g.stroke(); const [sx, sy] = naTela(960, 474), sc = g.getTransform().a, zl = zonaLivre(sx, sy, 170 * sc, 30 * sc); if (zl > 0) { g.save(); g.globalAlpha *= zl; txt("ARENA CÉU", 960, 474, 46, 900, NAVY); g.restore(); } }
}
function avatar(x, y, r, cor, nome, t, i, parado) {
  const b = parado ? 0 : Math.abs(Math.sin(t * 2.6 + i * 1.3)) * -10; g.save(); g.translate(x, y + b);
  g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.ellipse(0, r + 10 - b, r * .8, 9, 0, 0, 7); g.fill();
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(0, 5, r * .62, 0, 7); g.fill(); g.lineWidth = 3; g.stroke();
  const pisca = (t * 1.1 + i * .37) % 3.2 < .12 ? .2 : 1;
  g.fillStyle = NAVY; g.beginPath(); g.ellipse(-r * .22, 0, r * .08, r * .08 * pisca, 0, 0, 7); g.ellipse(r * .22, 0, r * .08, r * .08 * pisca, 0, 0, 7); g.fill();
  g.lineWidth = 3.5; g.beginPath(); g.arc(0, r * .14, r * .22, .25, Math.PI - .25); g.stroke();
  if (nome) { const fs = Math.max(22, r * .42), [sx, sy] = naTela(0, r + 34), sc = g.getTransform().a; g.font = `800 ${fs}px ${F}`;
    const zl = zonaLivre(sx, sy, g.measureText(nome).width / 2 * sc, fs / 2 * sc); if (zl > 0) { g.save(); g.globalAlpha *= zl; txt(nome, 0, r + 34, fs, 800, NAVY); g.restore(); } }
  g.restore();
}
function avataresNaArena(t, sem) { const P = [[620, 650], [760, 700], [900, 640], [1040, 700], [1180, 650], [1320, 690], [700, 600], [1250, 600]];
  P.forEach(([x, y], i) => { if (sem === i) return; avatar(x, y, 42, CORES[i], NOMES[i], t, i); }); }
/** roleta de quem lê: ang = giro; o ponteiro fica em cima */
function roleta(x, y, r, ang, t, hub) {
  const a = Math.PI * 2 / 8; g.save(); g.translate(x, y);
  g.fillStyle = "rgba(0,0,0,.2)"; g.beginPath(); g.arc(8, 14, r + 14, 0, 7); g.fill();
  g.save(); g.rotate(ang);
  for (let i = 0; i < 8; i++) { g.fillStyle = CORES[i]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, i * a, (i + 1) * a); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke();
    g.save(); g.rotate((i + .5) * a); txt(NOMES[i], r * .62, 2, Math.round(r * .13), 900, "#fff"); g.restore(); }
  g.restore();
  g.strokeStyle = NAVY; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  for (let i = 0; i < 16; i++) { const b = i * Math.PI / 8; g.fillStyle = (Math.floor(t * 6) + i) % 2 ? YEL : "#fff"; g.beginPath(); g.arc(Math.cos(b) * (r + 2), Math.sin(b) * (r + 2), 9, 0, 7); g.fill(); }
  if (hub !== false) { g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, r * .22, 0, 7); g.fill(); g.stroke(); txt("🎡", 0, 4, r * .18, 400, NAVY); }
  g.fillStyle = "#f43f5e"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-30, -r - 46); g.lineTo(30, -r - 46); g.lineTo(0, -r + 18); g.closePath(); g.fill(); g.stroke();
  g.restore();
}
/** Trem da Revisão (x = frente da locomotiva) */
function trem(x, y, t) {
  g.save(); g.translate(x, y); g.lineJoin = "round"; g.strokeStyle = NAVY; g.lineWidth = 6;
  const vag = (dx, cor, rot) => { g.fillStyle = cor; rr(dx, -130, 230, 120, 18); g.fill(); g.stroke(); g.fillStyle = "#fff"; rr(dx + 20, -112, 190, 52, 12); g.fill(); g.stroke(); txt(rot, dx + 115, -85, 34, 900, NAVY);
    [dx + 50, dx + 180].forEach(cx => { g.fillStyle = "#334155"; g.beginPath(); g.arc(cx, -6, 26, 0, 7); g.fill(); g.stroke(); g.save(); g.translate(cx, -6); g.rotate(-x / 26); g.strokeStyle = "#cbd5e1"; g.lineWidth = 4; g.beginPath(); g.moveTo(-18, 0); g.lineTo(18, 0); g.stroke(); g.restore(); }); };
  vag(-830, YEL, "M3"); vag(-580, "#22c55e", "M2"); vag(-330, "#f59e0b", "M1");
  g.fillStyle = "#3b82f6"; rr(-90, -170, 200, 160, 24); g.fill(); g.stroke(); g.fillStyle = "#1d4ed8"; rr(-80, -230, 110, 70, 14); g.fill(); g.stroke();
  g.fillStyle = "#bfdbfe"; rr(-66, -218, 82, 44, 10); g.fill(); g.stroke(); g.fillStyle = "#475569"; rr(60, -230, 36, 64, 8); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { const d = ((t * 1.6 + i / 3) % 1); g.globalAlpha = (1 - d) * .8; g.fillStyle = "#fff"; g.beginPath(); g.arc(78 - d * 140, -250 - d * 90, 20 + d * 30, 0, 7); g.fill(); } g.globalAlpha = 1;
  [-40, 60].forEach(cx => { g.fillStyle = "#334155"; g.beginPath(); g.arc(cx, -6, 30, 0, 7); g.fill(); g.stroke(); });
  txt("🚂", 10, -95, 52, 400, NAVY); g.restore();
}
function trilho(y) { g.fillStyle = "#64748b"; g.fillRect(-3000, y + 20, 9000, 12); g.fillStyle = "#7c4a24"; for (let x = -3000; x < 6000; x += 60) g.fillRect(x, y + 14, 26, 30); }
function podio(x, y, t) {
  const deg = [[-260, 170, "#cbd5e1", "2º"], [0, 250, YEL, "1º"], [260, 120, "#f59e0b", "3º"]];
  deg.forEach(([dx, h, cor, n]) => { g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x + dx - 120, y - h, 240, h, 14); g.fill(); g.stroke(); txt(n, x + dx, y - h + 60, 64, 900, NAVY); });
}
/** cartão simples de adesivo (texto legível) */
function cartao(x, y, w, h, cor, tit, sub, k, t, rot) {
  adesivo(fora => { rr(-w / 2, -h / 2, w, h, 34); if (fora) return g.stroke(); g.fillStyle = cor; g.fill(); g.fillStyle = "rgba(255,255,255,.14)"; rr(-w / 2 + 12, -h / 2 + 12, w - 24, h * .45, 26); g.fill();
    txt(tit, 0, sub ? -h * .14 : 0, 44, 900, "#fff"); if (sub) txt(sub, 0, h * .2, 32, 700, "#fef3c7"); }, x, y, 1, rot || 0, k);
}
/** a placa do efeito: grande no centro quando o nome é dito, depois sobe para o topo e fica lá */
function placaEfeito(t, k, ing, pt, expl, palavra1) {
  const tA = wt(k, palavra1 || ing.split(" ")[0]), m = eio(seg(t, tA + 2.3, tA + 2.9));
  termoIngles(ing, pt, expl, 960, lerp(470, 196, m), seg(t, tA - .12, tA + .3), lerp(1, .5, m));
  return tA + 2.9;   // a partir daqui, a cena está livre
}
function cam0(t) { aplicaCam(960, 540, 1, t); }

/* ---------------- transições entre cenas (régua 5.7: rodízio, nunca a mesma duas vezes seguidas) ---------------- */
const TR = [null, "iris", "cortina", "wipe", "iris", "cortina", "wipeCima", "iris", "cortina", "wipe", "iris", "cortina", "wipe", "iris", "cortina"];
function cena(k, chip, sons, desenho) {
  SC[k] = desenho;
  CENAS[k] = { chip, sons() { return [[INI[k] + .02, "whoosh"]].concat(sons()); },
    draw(t) { const tr = TR[k], q = seg(t, INI[k], INI[k] + .75);
      if (k > 0 && tr && q < 1) { SC[k - 1](t); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
        const B = () => { SC[k](t); };
        if (tr === "iris") iris(q, 960, 540, B); else if (tr === "cortina") cortinaDiagonal(q, B); else if (tr === "wipe") wipe(q, "esq", B); else wipe(q, "cima", B);
      } else desenho(t); } };
}

/* ============ 0 · ABERTURA ============ */
cena(0, "", () => [[wt(0, "efeitos"), "festa"], [wt(0, "inteligencia"), "pop"]], t => {
  const [cx, cy, z] = camAt(t, [[0, 960, 600, 1.35], [FIMC[0], 960, 540, 1, "out"]]);
  ceu(); camCamada(cx, cy, z, t, .25); sol(1500, 230, t); nuvens(t, 9, 120, 380, 30);
  camCamada(cx, cy, z, t, 1); arena(t, false); avataresNaArena(t);
  camCamada(cx, cy, z, t, 1.5); nuvens(t * 2.2, 3, 880, 120, 60);
  g.setTransform(1, 0, 0, 1, 0, 0);
  palavra("12 EFEITOS", 960, 300, seg(t, wt(0, "efeitos") - .1, wt(0, "efeitos") + .4), 150);
  palavraMascara("SEM CARA DE IA", 960, 470, seg(t, wt(0, "inteligencia") - .2, wt(0, "inteligencia") + .8), 80);
  const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(560, 816, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 860, 46, 900, NAVY); g.restore();
});

/* ============ 1 · PARA O PROFESSOR ============ */
cena(1, "COMO FUNCIONA", () => [[wt(1, "ingles"), "pop"], [wt(1, "portugues"), "pop"], [wt(1, "faz"), "pop"], [wt(1, "usar"), "pop"], [wt(1, "escolho"), "ding"], [wt(1, "somam"), "festa"]], t => {
  ceu("#7cc4fb", "#e0f4ff"); camCamada(960, 540, 1, t, .3); nuvens(t, 7, 80, 300, 16); cam0(t);
  const fala = t < wt(1, "escolho") ? "normal" : "feliz";
  cronobo(330, 900, 1.45, t, { olhos: fala, pecas: 8, bracoD: t > wt(1, "escolho") ? -2.3 + Math.sin(t * 6) * .2 : -.25 + Math.sin(t * 2) * .1, fala: true });
  g.setTransform(1, 0, 0, 1, 0, 0);
  const some = 1 - seg(t, wt(1, "substitui") - .3, wt(1, "substitui") + .2);
  if (some > 0) { g.save(); g.globalAlpha = some;
    cartao(930, 330, 560, 190, "#1d4ed8", "🇺🇸 Nome em inglês", "ex.: easing", seg(t, wt(1, "ingles") - .1, wt(1, "ingles") + .3), t, -.03);
    cartao(1530, 330, 560, 190, "#16a34a", "🇧🇷 Em português", "ex.: suavização", seg(t, wt(1, "portugues") - .1, wt(1, "portugues") + .3), t, .03);
    cartao(930, 600, 560, 190, "#a855f7", "🎬 O que ele faz", "mostrado na tela", seg(t, wt(1, "faz") - .1, wt(1, "faz") + .3), t, .02);
    cartao(1530, 600, 560, 190, "#f97316", "🧭 Quando eu uso", "a regra da régua", seg(t, wt(1, "usar") - .1, wt(1, "usar") + .3), t, -.02);
    g.restore(); }
  balao("Eu escolho!", 560, 340, seg(t, wt(1, "escolho") - .05, wt(1, "escolho") + .35), -1);
  if (t > wt(1, "substitui") - .3) {
    cartao(1000, 520, 470, 220, "#334155", "ESTILOS", "já aprovados", seg(t, wt(1, "substitui") - .1, wt(1, "substitui") + .3), t, -.03);
    palavra("+", 1290, 520, seg(t, wt(1, "somam") - .2, wt(1, "somam") + .2), 150, 0);
    cartao(1580, 520, 470, 220, "#7c3aed", "EFEITOS", "os 12 novos", seg(t, wt(1, "somam") - .1, wt(1, "somam") + .3), t, .03);
    brilho(1290, 520, 220, seg(t, wt(1, "somam"), wt(1, "somam") + .5), t);
  }
});

/* ============ 2 · EASING ============ */
cena(2, "EFEITO 1", () => [[wt(2, "easing"), "pop"], [wt(2, "acelera"), "whoosh"], [wt(2, "freia"), "desce"], [wt(2, "sorteado"), "festa"]], t => {
  ceu("#a5d8ff", "#eef7ff"); camCamada(960, 540, 1, t, .3); nuvens(t, 8, 60, 320, 40); cam0(t); g.setTransform(1, 0, 0, 1, 0, 0);
  const livre = placaEfeito(t, 2, "easing", "suavização", "acelera e freia, como na vida real");
  const a = Math.PI / 4, t0 = wt(2, "devagar") - .25, t1 = wt(2, "sorteado") + .1, alvo = -Math.PI / 2 - a / 2 + Math.PI * 2 * 7;
  const kR = seg(t, t0, t1), ang = lerp(.3, alvo, eio(kR)) + (t < t0 ? Math.sin(t * .8) * .05 : 0);
  const entra = EASE.chega(seg(t, livre - .6, livre)), fundo = Math.max(.18, entra);   // antes da placa sair: só a roleta, bem clarinha, girando atrás
  {
    g.save(); g.globalAlpha = fundo; roleta(620, 600, 270, ang, t); g.restore();
    const fim = seg(t, t1, t1 + .4); if (fim > 0) { brilho(620, 290, 160, fim, t); balao("LARA!", 620, 230, fim, 1); }
    // as duas bolinhas: sem easing (robô) × com easing (vida real)
    if (entra > 0) { g.save(); g.globalAlpha = entra; const T0 = livre, p = ((t - T0) % 2.4 + 2.4) % 2.4 / 2.4, ida = p < .5 ? p * 2 : 2 - p * 2;
    [["sem easing", "#ef4444", ida, "✗ robótico"], ["com easing", "#22c55e", eio(ida), "✓ de verdade"]].forEach(([n, cor, k, ok], i) => {
      const y = 470 + i * 220; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(1060, y - 70, 760, 160, 30); g.fill(); g.stroke();
      txt(n, 1100, y - 34, 34, 900, NAVY, "left"); txt(ok, 1780, y - 34, 30, 800, cor, "right");
      g.strokeStyle = "#cbd5e1"; g.lineWidth = 8; g.beginPath(); g.moveTo(1120, y + 40); g.lineTo(1760, y + 40); g.stroke();
      g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(1120 + 640 * k, y + 40, 26, 0, 7); g.fill(); g.stroke(); });
    g.restore(); }
  }
});

/* ============ 3 · MOTION BLUR ============ */
cena(3, "EFEITO 2", () => [[wt(3, "motion"), "pop"], [wt(3, "correndo") - .2, "whoosh"], [wt(3, "rapido") - .1, "voa"], [wt(3, "pacote"), "pop"], [wt(3, "camera"), "pop"]], t => {
  ceu("#93c5fd", "#e0f2fe"); camCamada(960, 540, 1, t, .3); nuvens(t, 6, 80, 260, 14); cam0(t);
  g.fillStyle = "#86efac"; g.fillRect(-3000, 760, 9000, 900); trilho(730);
  const livre = placaEfeito(t, 3, "motion blur", "borrão de movimento", "o rastro mostra a velocidade");
  const tc = wt(3, "correndo") - .5, per = 2.3, n = Math.floor((t - tc) / per), tl = t - tc - n * per;
  if (t > tc) { const pos = tt => { const q = tt - tc - n * per; return [mover(q, 0, 1.35, -300, 2950, "suave"), 730]; };
    const [x] = pos(t), v = Math.abs(pos(t)[0] - pos(t - .02)[0]) / .02;
    riscosVelocidade(x - 950, 640, 0, cl(v / 3000), t, "rgba(255,255,255,.9)");
    comRastro(t, pos, (xx, yy) => trem(xx, yy, t), { vmin: 700, janela: .09, amostras: 7, forca: .7 }); }
  else trem(-300 + Math.sin(t) * 4, 730, t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (t > wt(3, "velocidade")) etiqueta("o rastro = velocidade", 760, 430, 760, 560, seg(t, wt(3, "velocidade"), wt(3, "velocidade") + .4));
  [["🚂", "o trem", wt(3, "trem", 1)], ["📦", "o pacote da internet", wt(3, "pacote")], ["🎥", "a câmera mergulhando", wt(3, "camera")]].forEach(([e, s, t0], i) => {
    const k = seg(t, t0 - .1, t0 + .3); if (k <= 0) return; adesivo(fora => { rr(-230, -70, 460, 140, 30); if (fora) return g.stroke(); g.fillStyle = "#1e3a8a"; g.fill(); txt(e, -160, 0, 64, 400, "#fff"); txt(s, 40, 2, 30, 800, "#fff"); }, 380 + i * 580, 880 - 40, .9, 0, k); });
});

/* ============ 4 · PULLBACK ============ */
cena(4, "EFEITO 3", () => [[wt(4, "pullback"), "pop"], [wt(4, "afastando") - .2, "voa"], [wt(4, "Arena"), "festa"], [wt(4, "duas"), "pop"]], t => {
  const tp = wt(4, "afastando") - .4;
  const [cx, cy, z] = camAt(t, pullback(tp, 2.8, [900, 620, 3.4], [960, 560, 1], INI[4]));
  ceu(); camCamada(cx, cy, z, t, .3); sol(1500, 220, t); nuvens(t, 9, 100, 360, 24);
  camCamada(cx, cy, z, t, 1); arena(t); avataresNaArena(t, 2);
  brilho(900, 640, 90, seg(t, wt(4, "avatar") - .2, wt(4, "avatar") + .3) * (1 - seg(t, tp + 1, tp + 2)), t);
  avatar(900, 640, 44, CORES[2], "BIA", t, 2);
  g.setTransform(1, 0, 0, 1, 0, 0);
  placaEfeito(t, 4, "pullback", "a câmera recua", "do detalhe para o todo");
  if (t > wt(4, "duas")) cartao(1560, 840, 470, 130, "#7c3aed", "até 2× por vídeo", "", seg(t, wt(4, "duas") - .1, wt(4, "duas") + .3), t, .03);
});

/* ============ 5 · PARALLAX ============ */
cena(5, "EFEITO 4", () => [[wt(5, "parallax"), "pop"], [wt(5, "nuvens"), "pop"], [wt(5, "arena"), "pop"], [wt(5, "frente"), "pop"], [wt(5, "profundidade"), "ding"]], t => {
  const cx = lerp(620, 1300, eio(seg(t, INI[5] + 1, FIMC[5] - .5))) + Math.sin(t * .7) * 60, cy = 540, z = 1;
  const ref = [960, 540];
  ceu(); camCamada(cx, cy, z, t, .25, ref); sol(1450, 220, t); nuvens(t, 10, 80, 330, 6);
  camCamada(cx, cy, z, t, 1, ref); arena(t); avataresNaArena(t);
  camCamada(cx, cy, z, t, 1.7, ref);
  for (let i = 0; i < 9; i++) { const x = -400 + i * 420; g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x, 1010, 120, Math.PI, 0); g.fill(); g.stroke();
    g.fillStyle = ["#f43f5e", YEL, "#a855f7"][i % 3]; g.beginPath(); g.arc(x - 30, 930, 22, 0, 7); g.arc(x + 40, 950, 18, 0, 7); g.fill(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  placaEfeito(t, 5, "parallax", "camadas em ritmos diferentes", "é isso que dá profundidade");
  etiqueta("FUNDO: devagar", 420, 380, 300, 250, seg(t, wt(5, "nuvens") - .1, wt(5, "nuvens") + .4));
  etiqueta("MEIO: normal", 1380, 420, 1180, 620, seg(t, wt(5, "arena") - .1, wt(5, "arena") + .4));
  etiqueta("FRENTE: rápido", 1500, 760, 1600, 880, seg(t, wt(5, "frente") - .1, wt(5, "frente") + .4));
});

/* ============ 6 · MATCH CUT ============ */
cena(6, "EFEITO 5", () => [[wt(6, "match"), "pop"], [wt(6, "vira") + .25, "whoosh"], [wt(6, "largada"), "ding"], [wt(6, "maximo"), "pop"]], t => {
  const tc = wt(6, "vira") + .25;
  const HUB = { x: 960, y: 590, w: 150, h: 150, r: 75, cor: YEL }, BOT = { x: 960, y: 590, w: 640, h: 160, r: 44, cor: "#22c55e" };
  if (t < tc) { ceu("#a5d8ff", "#eef7ff"); cam0(t); g.setTransform(1, 0, 0, 1, 0, 0); roleta(960, 590, 330, t * .7, t);
    brilho(960, 590, 150, seg(t, wt(6, "bolinha") - .2, wt(6, "bolinha") + .3), t); }
  else { g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#1e293b"); gr.addColorStop(1, "#334155"); g.fillStyle = gr; g.fillRect(0, 0, W, H); cam0(t);
    for (let i = 0; i < 8; i++) avatar(300 + i * 190, 820, 40, CORES[i], NOMES[i], t, i);
    g.setTransform(1, 0, 0, 1, 0, 0); txt("SALA DE ESPERA", 960, 380, 50, 900, "#e2e8f0");
    const p = 1 + .04 * Math.sin(t * 5); g.save(); g.translate(960, 590); g.scale(p, p); g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-320, -80, 640, 160, 44); g.fill(); g.stroke(); txt("🏁 LARGADA", 0, 4, 70, 900, "#fff"); g.restore(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  matchCut(t, tc, HUB, BOT, .7, e => { if (e > .5) txt("🏁 LARGADA", 0, 4, 70 * e, 900, "#fff"); });
  placaEfeito(t, 6, "match cut", "o corte pela forma", "a mesma forma liga duas cenas", "match");
  if (t > wt(6, "objeto")) cartao(1560, 860, 520, 110, "#7c3aed", "mesmo objeto · até 2×", "", seg(t, wt(6, "objeto") - .1, wt(6, "objeto") + .3), t, .02);
});

/* ============ 7 · TRACK MATTE ============ */
cena(7, "EFEITO 6", () => [[wt(7, "track"), "pop"], [wt(7, "MISSAO") - .1, "whoosh"], [wt(7, "abertura"), "pop"]], t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#0f172a"; g.fillRect(0, 0, W, H); cam0(t);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${.25 + .6 * Math.abs(Math.sin(t * (1 + hash(i) * 2) + i))})`; g.beginPath(); g.arc(((hash(i + 1) * W + t * (8 + hash(i + 5) * 30)) % W), hash(i + 2) * H, 2 + hash(i + 3) * 4, 0, 7); g.fill(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  const k = seg(t, wt(7, "MISSAO") - .2, wt(7, "MISSAO") + .3);
  letraJanela("MISSÃO", 960, 560, 300, k, (c, w, h, tt) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#3b82f6"); gr.addColorStop(1, "#bae6fd"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff"; for (let i = 0; i < 6; i++) { const x = ((hash(i) * w * 1.5 + tt * 60) % (w * 1.5)) - w * .25, y = 40 + hash(i + 7) * h * .45; c.beginPath(); c.arc(x, y, 34, 0, 7); c.arc(x + 40, y - 14, 42, 0, 7); c.arc(x + 82, y, 32, 0, 7); c.fill(); }
    c.fillStyle = "#4ade80"; c.beginPath(); c.ellipse(w / 2, h * .82, w * .55, h * .2, 0, 0, 7); c.fill();
    for (let i = 0; i < 8; i++) { c.fillStyle = CORES[i]; c.beginPath(); c.arc(w * .12 + i * w * .11, h * .72 - Math.abs(Math.sin(tt * 2.6 + i)) * 14, 30, 0, 7); c.fill(); }
  }, t);
  placaEfeito(t, 7, "track matte", "a letra vira janela", "o mundo do vídeo dentro das letras");
  if (t > wt(7, "abertura")) cartao(960, 850, 620, 110, "#7c3aed", "1× por vídeo · na abertura", "", seg(t, wt(7, "abertura") - .1, wt(7, "abertura") + .3), t, 0);
});

/* ============ 8 · WIPE ============ */
const MINI = [
  t => { ceu(); camCamada(960, 540, 1, t, .3); nuvens(t, 7, 90, 300, 20); cam0(t); arena(t); avataresNaArena(t); },
  t => { ceu("#fde68a", "#fef9c3"); cam0(t); g.fillStyle = "#86efac"; g.fillRect(-3000, 760, 9000, 900); trilho(730); trem(1300 + Math.sin(t) * 20, 730, t); },
  t => { ceu("#c4b5fd", "#ede9fe"); cam0(t); podio(960, 860, t); [[700, 640, 1], [960, 560, 0], [1220, 690, 2]].forEach(([x, y, i]) => avatar(x, y, 52, CORES[i], NOMES[i], t, i)); } ];
cena(8, "EFEITO 7", () => [[wt(8, "wipe"), "pop"], [wt(8, "varre"), "whoosh"], [wt(8, "reta"), "whoosh"], [wt(8, "trocando"), "whoosh"]], t => {
  const t1 = wt(8, "varre") - .1, t2 = wt(8, "reta") - .1, t3 = wt(8, "trocando") - .1;
  const base = t < t1 + .9 ? 0 : t < t2 + .9 ? 1 : t < t3 + .9 ? 2 : 0;
  MINI[base](t); g.setTransform(1, 0, 0, 1, 0, 0);
  if (t >= t1 && t < t1 + .9) cortinaDiagonal(seg(t, t1, t1 + .9), () => MINI[1](t));
  if (t >= t2 && t < t2 + .9) wipe(seg(t, t2, t2 + .9), "esq", () => MINI[2](t));
  if (t >= t3 && t < t3 + .9) iris(seg(t, t3, t3 + .9), 960, 540, () => MINI[0](t));
  g.setTransform(1, 0, 0, 1, 0, 0);
  placaEfeito(t, 8, "wipe", "a cortina", "uma cena varre a outra");
  const nome = t < t2 ? (t > t1 ? "cortina diagonal" : "") : t < t3 ? "cortina reta" : "íris";
  if (nome) cartao(960, 860, 520, 110, "#0f172a", nome, "", 1, t, 0);
});

/* ============ 9 · GLITCH ============ */
cena(9, "EFEITO 8", () => [[wt(9, "glitch"), "pop"], [wt(9, "quebra"), "glitch"], [wt(9, "virus", 1), "pop"], [wt(9, "golpe", 1), "pop"], [wt(9, "hacker"), "pop"], [wt(9, "noticia"), "pop"], [wt(9, "piscar"), "ding"]], t => {
  ceu("#e2e8f0", "#f8fafc"); cam0(t);
  const tq = wt(9, "quebra") - .05, susto = t > tq;
  // o celular com a mensagem de golpe
  g.save(); g.translate(760, 560); g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-210, -330, 420, 660, 48); g.fill(); g.stroke();
  g.fillStyle = susto ? "#fee2e2" : "#f0fdf4"; rr(-186, -290, 372, 580, 30); g.fill();
  txt("🎁 PARABÉNS!", 0, -200, 44, 900, susto ? "#b91c1c" : "#15803d"); txt("Você ganhou", 0, -120, 34, 700, NAVY); txt("um celular!", 0, -76, 34, 700, NAVY);
  g.fillStyle = susto ? "#ef4444" : "#22c55e"; rr(-140, 10, 280, 90, 24); g.fill(); txt(susto ? "⚠️ GOLPE" : "CLIQUE AQUI", 0, 57, 34, 900, "#fff"); g.restore();
  const P = pose(t, [[INI[9], "curiosa"], [tq - .05, "assustada"], [wt(9, "curtinho"), "preocupada"], [wt(9, "piscar"), "explicando"]]);
  personagem(LARA, 1300, 640, .8, P, t, null, { passo: 0 });
  glitch(t, tq, .28, .8);
  g.setTransform(1, 0, 0, 1, 0, 0);
  placaEfeito(t, 9, "glitch", "a falha na imagem", "só em susto com falha digital");
  [["🦠", "vírus", wt(9, "virus", 1)], ["🎣", "golpe", wt(9, "golpe", 1)], ["🕵️", "hacker", wt(9, "hacker")], ["📰", "notícia falsa", wt(9, "noticia")]].forEach(([e, s, t0], i) => {
    const k = seg(t, t0 - .1, t0 + .3); if (k <= 0) return; adesivo(fora => { rr(-150, -56, 300, 112, 28); if (fora) return g.stroke(); g.fillStyle = "#7f1d1d"; g.fill(); txt(e, -95, 2, 48, 400, "#fff"); txt(s, 30, 2, 30, 800, "#fff"); }, 260, 330 + i * 140, .95, 0, k); });
  if (t > wt(9, "curtinho")) cartao(1580, 860, 440, 110, "#0f172a", "≤ 0,3 s · até 2×", "", seg(t, wt(9, "curtinho") - .1, wt(9, "curtinho") + .3), t, 0);
  if (t > wt(9, "piscar")) cartao(1080, 860, 440, 110, "#16a34a", "sem piscar forte", "", seg(t, wt(9, "piscar") - .1, wt(9, "piscar") + .3), t, 0);
});

/* ============ 10 · MASK REVEAL ============ */
cena(10, "EFEITO 9", () => [[wt(10, "mask"), "pop"], [wt(10, "linha"), "click"], [wt(10, "LARGADA") - .1, "festa"], [wt(10, "palavra-conceito"), "pop"]], t => {
  ceu(); camCamada(960, 540, 1, t, .3); nuvens(t, 8, 80, 260, 18); cam0(t); arena(t, false); avataresNaArena(t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const tl = wt(10, "LARGADA");
  palavraMascara("LARGADA!", 960, 420, seg(t, tl - .45, tl + .75), 170, t > wt(10, "palavra-conceito") - .2 ? "a palavra-conceito" : null);
  confete(t, tl + .2, 960, 400);
  placaEfeito(t, 10, "mask reveal", "revelar por máscara", "a palavra sobe de trás de uma linha", "mask");
});

/* ============ 11 · SPLIT TEXT ============ */
cena(11, "EFEITO 10", () => [[wt(11, "split"), "pop"], [wt(11, "legenda"), "click"], [wt(11, "podio"), "pop"], [wt(11, "placar"), "pop"], [wt(11, "rei"), "festa"]], t => {
  ceu("#c7d2fe", "#eef2ff"); camCamada(960, 540, 1, t, .3); nuvens(t, 8, 60, 260, 40); cam0(t);
  for (let i = 0; i < 8; i++) avatar(330 + i * 180, 770, 38, CORES[i], null, t, i);
  g.setTransform(1, 0, 0, 1, 0, 0);
  etiqueta("a legenda acende aqui", 960, 820, 960, 932, seg(t, wt(11, "legenda") - .1, wt(11, "legenda") + .4) * (1 - seg(t, wt(11, "podio") - .6, wt(11, "podio") - .2)));
  const ps = [["🏆", wt(11, "podio")], ["📊", wt(11, "placar")], ["👑", wt(11, "rei")]];
  ps.forEach(([e, t0], i) => { const k = seg(t, t0 - .06, t0 + .25); if (k > 0) { g.save(); g.translate(560 + i * 400, 380); const z = back(k); g.scale(z, z); txt(e, 0, 0, 120, 400, NAVY); g.restore(); } });
  textoNaFala(t, [["pódio", wt(11, "podio")], ["·", wt(11, "podio") + .2], ["placar", wt(11, "placar")], ["·", wt(11, "placar") + .2], ["rei da sala", wt(11, "rei")]], 960, 600, 100);
  placaEfeito(t, 11, "split text", "texto palavra por palavra", "cada palavra no tempo da fala", "split");
});

/* ============ 12 · GRAIN ============ */
cena(12, "EFEITO 11", () => [[wt(12, "grain"), "pop"], [wt(12, "chuvisco"), "zum"], [wt(12, "todos"), "ding"]], t => {
  const cena2 = () => { ceu(); camCamada(960, 540, 1, t, .3); sol(1500, 230, t); nuvens(t, 8, 90, 300, 20); cam0(t); arena(t); avataresNaArena(t); g.setTransform(1, 0, 0, 1, 0, 0); };
  cena2();
  const kc = seg(t, wt(12, "chuvisco") - .3, wt(12, "chuvisco") + .3);
  if (kc > 0) { g.save(); g.beginPath(); g.rect(960, 0, 960, H); g.clip(); grao(.08 * kc); g.restore();
    g.fillStyle = "#fff"; g.fillRect(956, 0, 8, H);
    cartao(480, 860, 420, 100, "#334155", "sem granulado", "", kc, t, 0); cartao(1420, 860, 640, 100, "#7c3aed", "com granulado (exagerado)", "", kc, t, 0);
    // lupa no lado com granulado
    const kl = seg(t, wt(12, "plastico") - .3, wt(12, "plastico") + .3);
    if (kl > 0) { g.save(); g.globalAlpha = kl; g.beginPath(); g.arc(1560, 380, 170, 0, 7); g.clip(); g.drawImage(g.canvas, 1140, 600, 90, 90, 1390, 210, 340, 340); g.restore();
      g.save(); g.globalAlpha = kl; g.strokeStyle = NAVY; g.lineWidth = 12; g.beginPath(); g.arc(1560, 380, 170, 0, 7); g.stroke(); g.lineWidth = 26; g.lineCap = "round"; g.beginPath(); g.moveTo(1440, 500); g.lineTo(1350, 590); g.stroke(); g.restore(); } }
  placaEfeito(t, 12, "grain", "o granulado", "tira o ar de plástico do digital");
  if (t > wt(12, "todos")) cartao(960, 700, 640, 110, "#16a34a", "todo vídeo novo · bem de leve", "", seg(t, wt(12, "todos") - .1, wt(12, "todos") + .3), t, 0);
});

/* ============ 13 · GLOW + HOLOFOTE ============ */
cena(13, "EFEITO 12", () => [[wt(13, "glow"), "pop"], [wt(13, "acende"), "ding"], [wt(13, "holofote"), "click"], [wt(13, "importa"), "pop"]], t => {
  ceu("#c4b5fd", "#f5f3ff"); cam0(t);
  const ka = seg(t, wt(13, "primeiro") - .2, wt(13, "acende") + .3);
  brilho(960, 520, 300, ka, t); podio(960, 900, t);
  [[700, 680, 1], [960, 590, 0], [1220, 730, 2]].forEach(([x, y, i]) => avatar(x, y, 62, CORES[i], NOMES[i], t, i));
  // a coroa do rei da sala (o detalhe pequeno)
  g.save(); g.translate(1220, 650); g.rotate(.2); txt("👑", 0, 0, 44, 400, NAVY); g.restore();
  if (ka > .5) marca("estrelas", 960, 470, seg(t, wt(13, "acende"), wt(13, "acende") + .3), t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  holofote(1220, 650, 110, seg(t, wt(13, "escurece") - .4, wt(13, "escurece") + .4));
  if (t > wt(13, "holofote")) etiqueta("holofote: o detalhe", 1560, 420, 1260, 620, seg(t, wt(13, "holofote") - .1, wt(13, "holofote") + .4));
  placaEfeito(t, 13, "glow", "o brilho", "mostra para onde olhar");
});

/* ============ 14 · FECHAMENTO ============ */
const DOZE = ["easing", "motion blur", "pullback", "parallax", "match cut", "track matte", "wipe", "glitch", "mask reveal", "split text", "grain", "glow"];
cena(14, "PRONTO!", () => DOZE.map((_, i) => [INI[14] + 1 + i * .45, "pop"]).concat([[wt(14, "Estilo"), "festa"]]), t => {
  ceu(); camCamada(960, 540, 1, t, .3); nuvens(t, 8, 80, 260, 16); cam0(t);
  cronobo(1690, 900, 1.25, t, { olhos: "feliz", pecas: 8, bracoD: -2.4 + Math.sin(t * 7) * .25, bracoE: 2.2 - Math.sin(t * 7) * .25 });
  g.setTransform(1, 0, 0, 1, 0, 0);
  DOZE.forEach((n, i) => { const x = 270 + (i % 4) * 330, y = 250 + Math.floor(i / 4) * 175, t0 = INI[14] + 1 + i * .45;
    adesivo(fora => { rr(-150, -62, 300, 124, 26); if (fora) return g.stroke(); g.fillStyle = CORES[i % 8]; g.fill(); txt(n, 0, 2, 34, 900, "#fff");
      const c = seg(t, wt(14, "regra") + i * .12, wt(14, "regra") + i * .12 + .3); if (c > 0) { g.save(); g.translate(128, -48); const z = back(c); g.scale(z, z); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(-11, 0); g.lineTo(-3, 9); g.lineTo(13, -10); g.stroke(); g.restore(); } },
      x, y, 1, (hash(i) - .5) * .08, seg(t, t0, t0 + .35)); });
  palavraMascara("detalhe + detalhe", 760, 760, seg(t, wt(14, "detalhe", 0) - .3, wt(14, "detalhe", 0) + .7), 74, t > wt(14, "Estilo") - .2 ? "= estilo próprio" : null);
  confete(t, wt(14, "Estilo"), 760, 700);
});

iniciarVideo(CENAS);
