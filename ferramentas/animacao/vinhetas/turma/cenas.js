/* 🎞️ VINHETA "A TURMA CHEGA" (amostra de 23/12/2026)
   Os personagens da série (um ou dois de cada ano) entram correndo, cada um com uma peça de informática,
   jogam as peças no cartão da missão, o professor sobe no meio e todos comemoram. 7,5 s. */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#ec4899", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const RAFA = { camisa: "#7c3aed", cabelo: "#1c1310", tipo: "curto", pele: "#f1c7a0", calca: "#334155" };
// [personagem, peça, lado de onde vem (-1 esquerda, +1 direita), x final, quando começa a correr]
// quem entra primeiro vai mais longe (para o meio): ninguém passa por cima de ninguém
const TURMA = [[LARA, "🖱️", -1, 750, .0], [KAUA, "⌨️", 1, 1170, .35], [DUDA, "🧩", -1, 500, .7], [CAIO, "📱", 1, 1420, 1.05], [LEO, "📶", -1, 250, 1.4], [RAFA, "💾", 1, 1670, 1.75]];
const CHAO = 810, ESC = .56, CORRE = 1.1, PASSO_J = .14, VOO = .7; // 10 s (pedido do professor: com calma)
const T_JOGA = 3.45, T_CARTAO = 3.75, T_TIT = 4.45, T_PROF = 5.4, T_NOME = 6.1, T_FESTA = 6.6, T_ENTRA = 9.4;
// onde cada peça gruda no cartão (cantos e meio dos lados)
const VAGA = [[-575, -160], [575, -160], [-640, 30], [640, 30], [-575, 170], [575, 170]];
const MAOS = [];   // onde estão as mãos de cada um neste quadro (a peça vai entre as mãos)
const CX = 960, CY = 312, CW = 1240, CH = 400;

function fundo(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#60a5fa"); gr.addColorStop(.55, "#bae6fd"); gr.addColorStop(1, "#e0f2fe"); g.fillStyle = gr; g.fillRect(-400, -400, W + 800, H + 800);
  // formas da marca flutuando (nunca param)
  for (let i = 0; i < 14; i++) { const x = (hash(i) * 2400 + t * (30 + hash(i + 3) * 50)) % 2400 - 240, y = 90 + hash(i + 9) * 620 + Math.sin(t * 1.3 + i) * 18, r = 18 + hash(i + 5) * 46;
    g.globalAlpha = .22; g.fillStyle = ["#ffd23f", "#ffffff", "#a78bfa", "#34d399"][i % 4];
    if (i % 3 === 0) { g.save(); g.translate(x, y); g.rotate(t * .6 + i); rr(-r, -r, 2 * r, 2 * r, r * .35); g.fill(); g.restore(); } else { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  g.globalAlpha = 1;
  // bandeirinhas no alto (festa da turma)
  for (let f = 0; f < 2; f++) { const y0 = 40 + f * 34, sag = 46; g.strokeStyle = "rgba(30,42,74,.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, y0); g.quadraticCurveTo(W / 2, y0 + sag * 2, W + 20, y0); g.stroke();
    for (let i = 0; i < 22; i++) { const u = (i + .5 + f * .5) / 22, x = u * (W + 40) - 20, y = y0 + sag * 2 * 2 * u * (1 - u) * .98, sw = Math.sin(t * 3 + i) * .12;
      g.save(); g.translate(x, y); g.rotate(sw); g.fillStyle = ["#ef4444", "#ffd23f", "#22c55e", "#3b82f6", "#a855f7"][(i + f * 2) % 5]; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(0, 36); g.closePath(); g.fill(); g.restore(); } }
  // chão (palco) com brilho andando
  g.fillStyle = "#fcd34d"; g.fillRect(-400, 880, W + 800, 400); g.fillStyle = "#f59e0b"; g.fillRect(-400, 880, W + 800, 14); g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-400, 880); g.lineTo(W + 400, 880); g.stroke();
  for (let i = 0; i < 9; i++) { const x = ((i * 260 + t * 120) % 2340) - 210; g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.moveTo(x, 894); g.lineTo(x + 90, 894); g.lineTo(x + 40, 1080); g.lineTo(x - 50, 1080); g.fill(); }
}
function sombra(x, y, s) { g.fillStyle = "rgba(30,42,74,.18)"; g.beginPath(); g.ellipse(x, y, 90 * s, 16 * s, 0, 0, 7); g.fill(); }

/** onde está o aluno n no tempo t (corre, freia com um pulinho, depois comemora) */
function posAluno(n, t) { const [, , lado, xf, t0] = TURMA[n], k = seg(t, t0, t0 + CORRE), x = lerp(xf + lado * 1300, xf, eout(k)); return [x, k]; }
function aluno(n, t, soRiscos) {
  const [cfg, , lado, xf, t0] = TURMA[n]; if (t < t0) return; const [x, k] = posAluno(n, t), correndo = k < 1;
  if (soRiscos) { if (correndo) riscosVelocidade(x - lado * 40, CHAO - 60, lado > 0 ? 0 : Math.PI, 1 - k, t); return; } // os riscos vão antes de todos (não passam por cima de ninguém)
  const P = pose(t, [[0, "animada"], [t0 + CORRE, "feliz"]]);
  if (correndo || t < T_JOGA + n * PASSO_J + .14) { /* braços para cima até a peça sair das mãos */ P.bd = [2.75, .25]; P.be = [2.75, .25]; P.dy = correndo ? -Math.abs(Math.sin(t * 8.5)) * 46 : P.dy; } // sobe e desce a cada passo // braços para cima segurando a peça
  P.incl += correndo ? -lado * .1 : 0; P.ox = correndo ? -lado : P.ox;
  sombra(x, CHAO + 92, ESC);
  personagem(cfg, x, CHAO, ESC, P, t, null, { passo: correndo ? Math.sin(t * 17) * 3.4 : 0 }); // pernas abrindo de verdade na corrida
  const [ax, ay] = maoDe(P, 1, x, CHAO, ESC), [bx, by] = maoDe(P, -1, x, CHAO, ESC); MAOS[n] = [(ax + bx) / 2, Math.min(Math.min(ay, by) - 30, CHAO + P.dy * ESC - 255)]; // acima da cabeça, com folga
}
/** a peça: em cima da cabeça → voa para o cartão → gruda (adesivo) */
function peca(n, t) {
  const [, e, , , t0] = TURMA[n]; if (t < t0) return;
  const tj = T_JOGA + n * PASSO_J, kv = seg(t, tj, tj + VOO), [vx, vy] = VAGA[n];
  const pos = tt => { const [mx, my] = MAOS[n] || posAluno(n, tt), k2 = eout(seg(tt, tj, tj + VOO)); /* sai das mãos rápido e pousa devagar */
    const x1 = CX + vx, y1 = CY + vy; return [lerp(mx, x1, k2), lerp(my, y1, k2) - Math.sin(k2 * Math.PI) * 220]; }; // arco saindo da mão de quem jogou
  const z = kv < 1 ? 1 + .25 * Math.sin(kv * Math.PI) : 1 + .3 * Math.sin(Math.PI * seg(t, tj + VOO, tj + VOO + .3)) * (1 - seg(t, tj + VOO, tj + VOO + .3));
  ((desenha) => { const [x, y] = pos(t); desenha(x, y); })((x, y) => { if (kv >= 1) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 62 * z, 0, 7); g.fill(); g.stroke(); }
    emo(e, x, y, 78 * z, kv >= 1 ? Math.sin(t * 2 + n) * .08 : kv * 6.28); });
}
function cartao(t) {
  const k = seg(t, T_CARTAO, T_CARTAO + .6); if (k <= 0) return; const z = back(k), fl = Math.sin(t * 1.6) * 6 * seg(t, T_FESTA, T_FESTA + .5);
  g.save(); g.translate(CX, CY + fl); g.scale(z, z); g.rotate(-.012 + Math.sin(t * 1.1) * .006);
  g.fillStyle = "rgba(30,42,74,.25)"; rr(-CW / 2 + 12, -CH / 2 + 16, CW, CH, 44); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 9; rr(-CW / 2, -CH / 2, CW, CH, 44); g.fill(); g.stroke();
  g.strokeStyle = "#ffd23f"; g.lineWidth = 6; g.setLineDash([22, 16]); g.lineDashOffset = -t * 40; rr(-CW / 2 + 22, -CH / 2 + 22, CW - 44, CH - 44, 30); g.stroke(); g.setLineDash([]);
  // MISSÃO N (pílula azul-marinho)
  pilula(VN.missao, 0, -CH / 2 + 78, seg(t, T_CARTAO + .1, T_CARTAO + .4), NAVY, 44, YEL); // entra junto com o cartão
  // título: sobe de trás de uma linha (mask reveal)
  const kt = seg(t, T_TIT, T_TIT + .5);
  if (kt > 0) { g.save(); g.beginPath(); g.rect(-CW / 2 + 30, -CH / 2 + 118, CW - 60, 220); g.clip(); g.translate(0, (1 - EASE.mola(cl(kt * 1.1))) * 200); tituloGrande(VN.titulo, 0, 22, 112, CW - 190); g.restore();
    g.strokeStyle = YEL; g.lineWidth = 8; g.lineCap = "round"; const lw = (CW - 260) * eout(cl(kt * 3)); g.beginPath(); g.moveTo(-lw / 2, CH / 2 - 92); g.lineTo(lw / 2, CH / 2 - 92); g.stroke(); }
  pilula(VN.serie, 0, CH / 2 - 46, seg(t, T_TIT + .35, T_TIT + .7), "#2563eb", 34, "#fff");
  g.restore();
}
function professor(t) {
  const k = seg(t, T_PROF, T_PROF + .55); if (k <= 0) return; const y = lerp(1250, CHAO - 170 * (.68 - ESC), eout(k)); // sobe sem passar do ponto; pés na mesma linha das crianças
  const P = pose(t, [[T_PROF, "animada"], [T_FESTA, "feliz"]]); if (t < T_FESTA) { P.bd = [2.6 + Math.sin(t * 9) * .3, .3]; }
  sombra(CX, CHAO + 100, .68 * k); brilho(CX, CHAO - 130, 330, seg(t, T_PROF + .2, T_PROF + .6), t);
  personagem(PROF, CX, y, .68, P, t, null, { passo: 0 });
}
function nome(t) {
  const k = seg(t, T_NOME, T_NOME + .45); if (k <= 0) return; const y = lerp(1160, 988, EASE.mola(cl(k)));
  g.save(); g.translate(CX, y); g.font = `900 54px ${F}`; const w = g.measureText("Prof. Welington Laignier").width + 110;
  g.fillStyle = "rgba(30,42,74,.3)"; rr(-w / 2 + 8, -44 + 10, w, 88, 44); g.fill(); g.fillStyle = NAVY; g.strokeStyle = "#fff"; g.lineWidth = 7; rr(-w / 2, -44, w, 88, 44); g.fill(); g.stroke();
  txt("Prof. Welington Laignier", 0, 3, 54, 900, YEL); g.restore(); // azul-marinho com letra amarela: destaca do chão amarelo
}
CENAS[0] = { chip: "",
  sons() { const s = []; TURMA.forEach(([, , , , t0], n) => { s.push([t0, "whoosh"]); s.push([t0 + CORRE - .05, "pop"]); s.push([T_JOGA + n * PASSO_J, "voa"]); s.push([T_JOGA + n * PASSO_J + VOO, "pop"]); });
    return s.concat([[.3, "pop"], [T_CARTAO, "whoosh"], [T_TIT, "ding"], [T_PROF + .1, "sino"], [T_NOME, "pop"], [T_FESTA, "festa"], [T_ENTRA, "whoosh"]]); },
  draw(t) {
    const kz = ein(seg(t, T_ENTRA, FIM)), z = 1 + 0 * kz; /* sem zoom no fim: a faixa do nome não passa por cima de ninguém */ g.setTransform(1, 0, 0, 1, 0, 0);
    g.translate(CX, CY); g.scale(z, z); g.translate(-CX, -CY + 60 * kz); // no fim, a câmera mergulha no cartão
    fundo(t);
    { // enquanto a turma chega: o nome do portal no alto (depois o cartão da missão toma o lugar)
      const kb = seg(t, 0, .45) * (1 - seg(t, T_CARTAO - .25, T_CARTAO + .05)); if (kb > 0) { g.save(); g.globalAlpha = cl(kb * 2); g.translate(CX, CY + Math.sin(t * 2) * 8); g.scale(back(cl(kb)), back(cl(kb)));
        g.font = `900 74px ${F}`; const w = g.measureText(espacoLargo("PORTAL DA INFORMÁTICA")).width + 200; g.fillStyle = "rgba(30,42,74,.25)"; rr(-w / 2 + 10, -70, w, 140, 70); g.fill(); g.fillStyle = NAVY; rr(-w / 2, -80, w, 140, 70); g.fill();
        emo("💻", -w / 2 + 80, -10, 74); g.save(); g.font = `900 74px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = YEL; g.fillText(espacoLargo("PORTAL DA INFORMÁTICA"), 40, -6); g.restore(); g.restore(); } }
    cartao(t);
    TURMA.forEach((_, n) => aluno(n, t, true));
    [0, 2, 4, 5, 3, 1].forEach(n => aluno(n, t)); // de trás para a frente
    professor(t);
    TURMA.forEach((_, n) => peca(n, t));
    [[CX - 760, CY + 120], [CX + 760, CY + 120], [CX - 820, CY - 120], [CX + 820, CY - 120]].forEach(([x, y], i) => confete(t, T_FESTA + i * .12, x, y)); // confete dos lados (não cobre o texto do cartão)
    g.setTransform(1, 0, 0, 1, 0, 0); nome(t);
    // fim: a câmera mergulha no cartão e corta na batida (sem clarão branco)
  } };
