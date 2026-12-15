/* ============================================================================
   🫧 AJUDANTE — personagem original, redondinho e flutuante, com as 13 EMOÇÕES ATUADAS do personagem.js
   (14/12/2026; nasceu no vídeo "O Muse se explica", feito para a família do professor)
   - Desenho original (não copia mascote nem marca de ninguém): corpo de gota arredondada lilás com brilho,
     carinha clara com olhos grandes, bochechas rosadas, estrelinha na ponta da cabeça e bracinhos curtos.
   - Flutua (não tem pernas): sombra no chão que cresce e encolhe com a altura; quica de leve.
   - Mesma partitura do Byte: const P = pose(t, [[t0, "explicando"], [wt(k, "palavra") - .05, "surpresa"], …]);
     antecipação → reação → acomodação e movimento próprio de cada emoção (nunca parado).
   Carregar DEPOIS do nucleo.js e do personagem.js.
   Uso: ajudanteP(x, y, escala, P, t, { cor: { … }, avental: true, olhar: [-1..1, -1..1], vendado: 0..1, maoCoracao: 0..1 })
   (x, y) = o chão (a sombra); o corpo flutua uns 40 px acima.
   ============================================================================ */
const AJ_COR = { c1: "#a78bfa", c2: "#7c3aed", c3: "#c4b5fd", rosto: "#f5f3ff", olho: "#1e1b4b", boche: "#f9a8d4", estrela: "#facc15" };

function _bracoAj(sx, sy, lado, a1, a2, cor) {
  const A1 = a1 * lado, A2 = (a1 + a2) * lado, ex = sx + Math.sin(A1) * 46, ey = sy + Math.cos(A1) * 46, hx = ex + Math.sin(A2) * 40, hy = ey + Math.cos(A2) * 40;
  linhaGrossa(sx, sy, ex, ey, cor.c2, 26); linhaGrossa(ex, ey, hx, hy, cor.c2, 24);
  g.fillStyle = cor.c1; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(hx, hy, 20, 0, 7); g.fill(); g.stroke();
  return [hx, hy];
}
function _bocaAj(tipo, abre, y, cor) {
  g.strokeStyle = cor.olho; g.fillStyle = "#be123c"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath();
  if (tipo === "riso") { g.moveTo(-26, y - 4); g.quadraticCurveTo(0, y + 30 * (.5 + abre * .5), 26, y - 4); g.closePath(); g.fill(); g.stroke(); }
  else if (tipo === "uau") { g.ellipse(0, y + 4, 9 + abre * 4, 8 + abre * 10, 0, 0, 7); g.fill(); g.stroke(); }
  else if (tipo === "hmm") { g.moveTo(-12, y + 4); g.lineTo(16, y); g.stroke(); }
  else if (tipo === "triste") { g.moveTo(-18, y + 10); g.quadraticCurveTo(0, y - 6, 18, y + 10); g.stroke(); }
  else if (tipo === "ondulada") { g.moveTo(-20, y + 4); g.quadraticCurveTo(-10, y - 6, 0, y + 4); g.quadraticCurveTo(10, y + 14, 20, y + 4); g.stroke(); }
  else { g.moveTo(-20, y - 2); g.quadraticCurveTo(0, y + 18, 20, y - 2); g.stroke(); }
}
/** o Ajudante inteiro. P = pose(t, partitura). */
function ajudanteP(x, y, s, P, t, o) {
  o = o || {}; const cor = Object.assign({}, AJ_COR, o.cor || {}); g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = "round"; g.lineCap = "round";
  const flut = 40 + Math.sin(t * 2.1) * 10 - (P.dy || 0) * .6;
  // sombra: menor quando ele sobe
  g.fillStyle = "rgba(10,18,40,.2)"; g.beginPath(); g.ellipse(0, 4, 96 * (1 - flut / 400), 16 * (1 - flut / 400), 0, 0, 7); g.fill();
  g.translate(0, -flut); g.rotate(P.rot || 0); g.scale(P.sx * (1 - (P.respira || 0)), P.sy * (1 + (P.respira || 0)));
  const bd = P.bd, be = o.maoCoracao ? [lerp(P.be[0], 2.6, o.maoCoracao), lerp(P.be[1], -1.9, o.maoCoracao)] : P.be;
  _bracoAj(-92, -130, -1, bd[0], bd[1], cor);
  // corpo em gota (mais largo embaixo), com degradê e brilho
  const gr = g.createLinearGradient(0, -300, 0, 0); gr.addColorStop(0, cor.c3); gr.addColorStop(.55, cor.c1); gr.addColorStop(1, cor.c2);
  g.fillStyle = gr; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -300);
  g.bezierCurveTo(95, -300, 125, -170, 120, -80); g.bezierCurveTo(116, -10, 70, 0, 0, 0); g.bezierCurveTo(-70, 0, -116, -10, -120, -80); g.bezierCurveTo(-125, -170, -95, -300, 0, -300); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,.45)"; g.beginPath(); g.ellipse(-58, -230, 16, 34, -.5, 0, 7); g.fill();
  if (o.avental) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(-60, -95); g.lineTo(60, -95); g.lineTo(78, -12); g.quadraticCurveTo(0, 6, -78, -12); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#f9a8d4"; g.beginPath(); g.arc(0, -55, 12, 0, 7); g.fill(); }
  // estrelinha na ponta (chega por último)
  const vel = P.velCabelo || 0; g.save(); g.translate(vel * 8, -306); g.rotate(vel * .3 + Math.sin(t * 3) * .08); g.fillStyle = cor.estrela; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r - 10); } g.closePath(); g.fill(); g.stroke(); g.restore();
  // rosto (inclina com a cabeça)
  g.save(); g.translate(0, -175); g.rotate((P.incl || 0) * .9);
  g.fillStyle = cor.rosto; g.beginPath(); g.ellipse(0, 0, 82, 64, 0, 0, 7); g.fill();
  const ox = (o.olhar ? o.olhar[0] : P.ox) * 10, oy = (o.olhar ? o.olhar[1] : P.oy) * 7;
  [-32, 32].forEach((ex, i) => { const lado = i ? 1 : -1, cx = ex + ox, cy = -8 + oy;
    const sob = (lado < 0 ? P.sob : (P.sobD != null ? P.sobD : P.sob)), by = cy - 30 - sob * 8, a = (P.ang || 0) * 16, xi = cx - lado * 14, xo = cx + lado * 14;
    g.strokeStyle = cor.olho; g.lineWidth = 5; g.beginPath(); g.moveTo(xo, by - a); g.lineTo(xi, by + a); g.stroke();
    if (P.felizes) { g.lineWidth = 7; g.beginPath(); g.arc(cx, cy + 6, 14, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { const r = .78 + .22 * (P.pup || 1); g.fillStyle = cor.olho; g.beginPath(); g.ellipse(cx, cy, 13 * r * Math.min(1.3, P.olho), Math.max(1.5, 18 * r * P.olho), 0, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(cx + 4, cy - 6 * P.olho, 4.5, 0, 7); g.fill(); } });
  g.fillStyle = cor.boche; g.globalAlpha = .7; [-58, 58].forEach(bx => { g.beginPath(); g.ellipse(bx, 18, 13, 8, 0, 0, 7); g.fill(); }); g.globalAlpha = 1;
  _bocaAj(P.boca, P.abre || .5, 26 + oy * .4, cor);
  if (o.vendado) { g.globalAlpha = cl(o.vendado); g.fillStyle = "#1e293b"; rr(-80, -32, 160, 36, 12); g.fill(); g.fillStyle = "#fff"; g.font = "800 20px Poppins, sans-serif"; g.textAlign = "center"; g.fillText("não vejo!", 0, -8); g.globalAlpha = 1; }
  g.restore();
  _bracoAj(92, -130, 1, be[0], be[1], cor);
  if (o.maoCoracao > .5) { g.save(); g.translate(26, -110); g.scale(o.maoCoracao, o.maoCoracao); g.fillStyle = "#f43f5e"; g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-26, -6, -12, -26, 0, -12); g.bezierCurveTo(12, -26, 26, -6, 0, 12); g.fill(); g.restore(); }
  g.restore();
}
