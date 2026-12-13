/* ============================================================================
   🤖 BYTE — o robozinho do portal, em desenho vetorial, com as 13 EMOÇÕES ATUADAS do personagem.js
   (13/12/2026; nasceu no vídeo da equipe da formatura, "Ensaio geral")
   - As cores são as do Byte do portal (js/pixel-byte.js): corpo verde, tela escura, olhos ciano, antena vermelha.
   - Usa a mesma partitura do personagem: const P = pose(t, [[t0, "explicando"], [wt(k, "palavra") - .05, "surpresa"], …]);
     então tem ANTECIPAÇÃO (encolhe e aperta os olhos ~0,3 s antes), REAÇÃO (estica, pulinho) e ACOMODAÇÃO
     (passa do ponto e volta), e o movimento próprio de cada emoção (nunca parado).
   - Na tela do rosto: olhos (abrem, piscam, olham para os lados, viram arquinhos de alegria), sobrancelhas
     ciano (sobem, franzem, se afligem) e boca (sorri, riso, uau, hmm, triste, ondulada).
   - Braços em dois pedaços (ombro e cotovelo), com os mesmos ângulos bd/be das POSES (braços nunca iguais).
   Carregar DEPOIS do nucleo.js e do personagem.js (usa POSES/pose, linhaGrossa).
   Uso: byteP(x, y, escala, P, t, { prancheta: fn(t) | true, olhar: [-1..1, -1..1] })   // (x, y) = o chão, entre os pés
   ============================================================================ */
const BYTE_COR = { g: "#3DDC97", ge: "#22A86E", tela: "#10173A", olho: "#7CF9FF", ant: "#FF5A5F", peito: "#FFD23F" };

/** braço em dois pedaços a partir do ombro (sx, sy); a1/a2 como nas POSES; devolve a posição da mão */
function _bracoByte(sx, sy, lado, a1, a2) {
  const A1 = a1 * lado, A2 = (a1 + a2) * lado, ex = sx + Math.sin(A1) * 62, ey = sy + Math.cos(A1) * 62, hx = ex + Math.sin(A2) * 58, hy = ey + Math.cos(A2) * 58;
  linhaGrossa(sx, sy, ex, ey, BYTE_COR.ge, 24); linhaGrossa(ex, ey, hx, hy, BYTE_COR.ge, 22);
  g.fillStyle = BYTE_COR.g; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(hx, hy, 19, 0, 7); g.fill(); g.stroke();
  return [hx, hy];
}
function _bocaByte(tipo, abre, y) {
  g.strokeStyle = BYTE_COR.olho; g.fillStyle = BYTE_COR.olho; g.lineWidth = 7; g.lineCap = "round"; g.beginPath();
  if (tipo === "riso") { g.moveTo(-24, y - 4); g.quadraticCurveTo(0, y + 26 * (.5 + abre * .5), 24, y - 4); g.closePath(); g.fill(); }
  else if (tipo === "uau") { g.ellipse(0, y + 4, 10 + abre * 4, 9 + abre * 10, 0, 0, 7); g.stroke(); }
  else if (tipo === "hmm") { g.moveTo(-12, y + 4); g.lineTo(16, y); g.stroke(); }
  else if (tipo === "triste") { g.moveTo(-20, y + 12); g.quadraticCurveTo(0, y - 6, 20, y + 12); g.stroke(); }
  else if (tipo === "ondulada") { g.moveTo(-22, y + 4); g.quadraticCurveTo(-11, y - 6, 0, y + 4); g.quadraticCurveTo(11, y + 14, 22, y + 4); g.stroke(); }
  else { g.moveTo(-22, y - 2); g.quadraticCurveTo(0, y + 18, 22, y - 2); g.stroke(); }
}
/** o Byte inteiro. P = pose(t, partitura). o = { prancheta: fn(t) ou true, sombra: false } */
function byteP(x, y, s, P, t, o) {
  o = o || {}; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = "round"; g.lineCap = "round";
  if (o.sombra !== false) { g.fillStyle = "rgba(10,18,40,.22)"; g.beginPath(); g.ellipse(0, 4, 90 * (1 + (P.dy || 0) / 300), 17, 0, 0, 7); g.fill(); }
  // pernas ficam no chão; o resto estica, encolhe e pula
  g.strokeStyle = NAVY; g.lineWidth = 7; g.fillStyle = BYTE_COR.ge; [-38, 38].forEach(px => { rr(px - 20, -44 + Math.min(0, P.dy) * .3, 40, 44 - Math.min(0, P.dy) * .3, 12); g.fill(); g.stroke(); });
  g.translate(0, -40 + P.dy); g.rotate(P.rot || 0); g.scale(P.sx * (1 - (P.respira || 0)), P.sy * (1 + (P.respira || 0)));
  const segura = !!o.prancheta, be = segura ? [.95, -2.35] : P.be, bd = P.bd;
  // braço de trás (direito do Byte = esquerda da tela) atrás do corpo
  _bracoByte(-82, -120, -1, bd[0], bd[1]);
  // corpo
  g.strokeStyle = NAVY; g.lineWidth = 7; g.fillStyle = BYTE_COR.g; rr(-86, -156, 172, 156, 34); g.fill(); g.stroke();
  g.fillStyle = BYTE_COR.ge; rr(46, -150, 34, 144, 14); g.fill();
  g.fillStyle = BYTE_COR.peito; rr(-44, -110, 88, 60, 14); g.fill(); g.stroke();
  const luz = .5 + .5 * Math.sin(t * 4); g.fillStyle = BYTE_COR.tela; [-18, 18].forEach((px, i) => { rr(px - 9, -90, 18, 18, 4); g.fill(); });
  g.fillStyle = `rgba(124,249,255,${.35 + .4 * luz})`; rr(-27, -90, 18, 18, 4); g.fill();
  // cabeça (os olhos lideram; a antena chega por último)
  g.save(); g.translate(0, -164); g.rotate((P.incl || 0) * .9);
  const vel = P.velCabelo || 0; g.save(); g.rotate(vel * .25); g.strokeStyle = NAVY; g.lineWidth = 9; g.beginPath(); g.moveTo(0, -128); g.quadraticCurveTo(vel * 14, -150, vel * 10, -176); g.stroke();
  g.fillStyle = BYTE_COR.ant; g.lineWidth = 6; g.beginPath(); g.arc(vel * 10, -184, 17, 0, 7); g.fill(); g.stroke();
  if (Math.floor(t * 2.2) % 2) { g.fillStyle = "rgba(255,90,95,.35)"; g.beginPath(); g.arc(vel * 10, -184, 30, 0, 7); g.fill(); } g.restore();
  g.lineWidth = 7; g.strokeStyle = NAVY; g.fillStyle = BYTE_COR.g; rr(-112, -132, 224, 140, 40); g.fill(); g.stroke();
  g.fillStyle = BYTE_COR.tela; rr(-90, -112, 180, 100, 28); g.fill();
  g.save(); rr(-90, -112, 180, 100, 28); g.clip();
  const ox = (o.olhar ? o.olhar[0] : P.ox) * 12, oy = (o.olhar ? o.olhar[1] : P.oy) * 8;
  [-38, 38].forEach((ex, i) => { const lado = i ? 1 : -1, cx = ex + ox, cy = -70 + oy;
    // sobrancelha: sobe (sob), franze (ang > 0: ponta de dentro desce) ou se aflige (ang < 0)
    const sob = (lado < 0 ? P.sob : (P.sobD != null ? P.sobD : P.sob)), by = cy - 30 - sob * 9, a = (P.ang || 0) * 20, xi = cx - lado * 16, xo = cx + lado * 16;
    g.strokeStyle = BYTE_COR.olho; g.lineWidth = 6; g.beginPath(); g.moveTo(xo, by - a); g.lineTo(xi, by + a); g.stroke();
    if (P.felizes) { g.lineWidth = 9; g.beginPath(); g.arc(cx, cy + 6, 17, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { const r = .75 + .25 * (P.pup || 1); g.fillStyle = BYTE_COR.olho; g.beginPath(); g.ellipse(cx, cy, 14 * r * Math.min(1.3, P.olho), Math.max(1.5, 20 * r * P.olho), 0, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.arc(cx + 4, cy - 6 * P.olho, 4, 0, 7); g.fill(); } });
  _bocaByte(P.boca, P.abre || .5, -36 + oy * .4);
  g.restore(); g.restore();
  // braço da frente (esquerdo do Byte = direita da tela); com prancheta, ela fica na mão
  if (segura) { const [hx, hy] = (() => { g.save(); const m = _bracoByte(82, -120, 1, be[0], be[1]); g.restore(); return m; })();
    g.save(); g.translate(hx - 30, hy + 20); g.rotate(-.1 + Math.sin(t * 1.9) * .03); prancheta(0, 0, .5, t, typeof o.prancheta === "function" ? o.prancheta : null); g.restore();
    g.fillStyle = BYTE_COR.g; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(hx, hy, 19, 0, 7); g.fill(); g.stroke(); }
  else _bracoByte(82, -120, 1, be[0], be[1]);
  g.restore();
}
/** prancheta de madeira com papel (desenhoPapel(t) desenha no papel, origem no centro do papel) */
function prancheta(x, y, s, t, desenhoPapel) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.lineJoin = "round";
  g.fillStyle = "#b7793a"; rr(-150, -200, 300, 400, 26); g.fill(); g.stroke();
  g.fillStyle = "#fff"; rr(-124, -168, 248, 348, 12); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = "#94a3b8"; g.lineWidth = 6; rr(-62, -222, 124, 46, 14); g.fill(); g.stroke();
  if (desenhoPapel) { g.save(); g.translate(0, 6); desenhoPapel(t); g.restore(); }
  else { g.fillStyle = "#cbd5e1"; for (let i = 0; i < 6; i++) { rr(-90, -120 + i * 48, 180 - (i % 3) * 30, 14, 7); g.fill(); } }
  g.restore();
}
