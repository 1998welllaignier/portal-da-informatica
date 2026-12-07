/* ============================================================================
   🌤️ MUNDO DO PORTAL — peças prontas do "mundo do site" para os vídeos em animação em código
   (06/12/2026; tiradas do vídeo "Os 12 efeitos", aprovado pelo professor)
   Arena Céu (céu, nuvens, sol, ilha flutuante com placa), avatares redondos (piscam, pulam, nome que some
   perto da legenda/selo), roleta de quem lê (8 nomes fictícios), Trem da Revisão, trilho, pódio e cartão-adesivo.
   Carregar DEPOIS do nucleo.js e do efeitos.js (usa brilho, adesivo, zonaLivre, naTela).
   Nomes dos avatares são FICTÍCIOS (nunca nomes de alunos reais).
   ============================================================================ */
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
/** roleta de quem lê: ang = giro; o ponteiro fica em cima. semNomes = true → cada fatia mostra só um "?" (vinheta da leitura, pedido do professor 07/12/2026) */
function roleta(x, y, r, ang, t, hub, semNomes) {
  const a = Math.PI * 2 / 8; g.save(); g.translate(x, y);
  g.fillStyle = "rgba(0,0,0,.2)"; g.beginPath(); g.arc(8, 14, r + 14, 0, 7); g.fill();
  g.save(); g.rotate(ang);
  for (let i = 0; i < 8; i++) { g.fillStyle = CORES[i]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, i * a, (i + 1) * a); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke();
    g.save(); g.rotate((i + .5) * a); if (semNomes) { g.translate(r * .66, 0); g.rotate(Math.PI / 2); txt("?", 0, 2, Math.round(r * .2), 900, "#fff"); } else txt(NOMES[i], r * .62, 2, Math.round(r * .13), 900, "#fff"); g.restore(); }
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
