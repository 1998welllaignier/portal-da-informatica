/* ================= 📢 Aviso da última semana de Informática (30/11/2026) =================
   Apresentador: o PROF. WELINGTON em desenho (estilo das apostilas/vídeos, linha clara), o mesmo do pixel da vinheta: cabelo escuro curto, barba, camisa branca, calça azul.
   Cenário: a sala de informática com computadores, a lousa e o calendário de dezembro. */
function capelo(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.08); g.fillStyle = "#111827"; g.strokeStyle = CONT; g.lineWidth = 4;
  rr(-34, -8, 68, 26, 6); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-70, -14); g.lineTo(0, -40); g.lineTo(70, -14); g.lineTo(0, 12); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#facc15"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -14); g.lineTo(44, -6); g.lineTo(46 + Math.sin(t * 3) * 3, 26); g.stroke(); g.fillStyle = "#facc15"; rr(40 + Math.sin(t * 3) * 3, 24, 12, 18, 3); g.fill(); g.restore(); }
function profW(x, y, s, t, o) { o = o || {}; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = CONT; g.lineWidth = 4;
  const pele = "#f1c7a0", cab = "#231a14", bal = Math.sin(t * 2.2) * 1.5;
  // pernas e tênis
  g.fillStyle = "#1e3a8a"; rr(-27, -76, 24, 76, 9); g.fill(); g.stroke(); rr(3, -76, 24, 76, 9); g.fill(); g.stroke();
  g.fillStyle = "#f8fafc"; rr(-36, -12, 36, 14, 7); g.fill(); g.stroke(); rr(0, -12, 36, 14, 7); g.fill(); g.stroke();
  // braços (manga curta + antebraço) e relógio
  const braco = (lado, ang) => { g.save(); g.translate(lado * 30, -146 + bal); g.rotate(ang); g.fillStyle = "#f8fafc"; rr(-12, 0, 24, 30, 10); g.fill(); g.stroke(); g.fillStyle = pele; rr(-9, 26, 18, 38, 9); g.fill(); g.stroke();
    if (lado < 0) { g.fillStyle = "#0f172a"; rr(-10, 46, 20, 8, 3); g.fill(); } g.fillStyle = pele; g.beginPath(); g.arc(0, 70, 11, 0, 7); g.fill(); g.stroke(); g.restore(); };
  braco(-1, o.bracoE != null ? o.bracoE : .25); braco(1, o.braco != null ? o.braco : -.25);
  // tronco: camisa branca com gola, botões e crachá
  g.fillStyle = "#f8fafc"; g.beginPath(); g.moveTo(-34, -150 + bal); g.quadraticCurveTo(-38, -100, -32, -70); g.lineTo(32, -70); g.quadraticCurveTo(38, -100, 34, -150 + bal); g.quadraticCurveTo(0, -162 + bal, -34, -150 + bal); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#e2e8f0"; g.beginPath(); g.moveTo(-14, -156 + bal); g.lineTo(0, -138 + bal); g.lineTo(14, -156 + bal); g.lineTo(8, -160 + bal); g.lineTo(0, -150 + bal); g.lineTo(-8, -160 + bal); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#94a3b8"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, -128 + i * 18 + bal, 2.5, 0, 7); g.fill(); }
  g.strokeStyle = "#2563eb"; g.lineWidth = 3; g.beginPath(); g.moveTo(-10, -154 + bal); g.lineTo(16, -116 + bal); g.stroke(); g.fillStyle = "#facc15"; g.strokeStyle = CONT; g.lineWidth = 2; rr(10, -118 + bal, 20, 26, 3); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `900 7px ${F}`; g.textAlign = "center"; g.fillText("PROF", 20, -102 + bal);
  // pescoço e cabeça
  g.lineWidth = 4; g.fillStyle = pele; rr(-9, -170 + bal, 18, 16, 6); g.fill(); g.stroke();
  const hy = -206 + bal; g.beginPath(); g.ellipse(0, hy, 36, 40, 0, 0, 7); g.fill(); g.stroke();
  [-36, 36].forEach(ex => { g.beginPath(); g.ellipse(ex, hy + 4, 7, 10, 0, 0, 7); g.fill(); g.stroke(); });
  // barba (contorna o rosto, deixa a boca à mostra)
  g.fillStyle = cab; g.beginPath(); g.moveTo(-36, hy - 2); g.quadraticCurveTo(-36, hy + 46, 0, hy + 50); g.quadraticCurveTo(36, hy + 46, 36, hy - 2); g.quadraticCurveTo(30, hy + 22, 16, hy + 24); g.quadraticCurveTo(0, hy + 18, -16, hy + 24); g.quadraticCurveTo(-30, hy + 22, -36, hy - 2); g.fill();
  [-1, 1].forEach(l => { g.beginPath(); g.ellipse(l * 8, hy + 14, 9, 3.5, -l * .2, 0, 7); g.fill(); });   // bigode
  // boca (sorriso por cima da barba)
  g.fillStyle = "#7a2e1e"; g.beginPath(); if (o.fala) { const a = Math.abs(Math.sin(t * 13)); g.ellipse(0, hy + 26, 8, 3 + a * 5, 0, 0, 7); } else g.arc(0, hy + 21, 9, .1 * Math.PI, .9 * Math.PI); g.fill(); g.fillStyle = "#fff"; g.fillRect(-6, hy + 21, 12, 3);
  // cabelo: curto, com volume em cima e risca de lado
  g.fillStyle = cab; g.beginPath(); g.moveTo(-37, hy - 4); g.quadraticCurveTo(-42, hy - 44, -6, hy - 48); g.quadraticCurveTo(30, hy - 52, 40, hy - 22); g.quadraticCurveTo(38, hy - 10, 35, hy - 4); g.quadraticCurveTo(30, hy - 26, 8, hy - 28); g.quadraticCurveTo(-18, hy - 30, -30, hy - 18); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, hy - 44); g.quadraticCurveTo(4, hy - 40, 22, hy - 44); g.stroke();
  // olhos e sobrancelhas
  const pis = pisca(t + .4) ? .15 : 1; g.fillStyle = "#fff"; g.beginPath(); [-13, 13].forEach(ex => { g.beginPath(); g.ellipse(ex, hy - 4, 7, 8 * pis, 0, 0, 7); g.fill(); });
  g.fillStyle = "#3b2416"; g.beginPath(); [-12, 14].forEach(ex => { g.beginPath(); g.ellipse(ex + (o.olhar || 0) * 2, hy - 3, 3.6, 4.6 * pis, 0, 0, 7); g.fill(); });
  g.strokeStyle = cab; g.lineWidth = 4; g.beginPath(); g.moveTo(-21, hy - 16); g.quadraticCurveTo(-13, hy - 20, -5, hy - 16); g.moveTo(5, hy - 16); g.quadraticCurveTo(13, hy - 20, 21, hy - 16); g.stroke();
  g.fillStyle = "rgba(240,120,120,.35)"; g.beginPath(); g.arc(-24, hy + 8, 5, 0, 7); g.fill(); g.beginPath(); g.arc(24, hy + 8, 5, 0, 7); g.fill();
  g.restore(); if (o.capelo) capelo(x + 2 * s, y - 252 * s - (1 - o.capelo) * 300 * s, s * .95, t); }
function salaInfo(t) { g.fillStyle = "#e0ecff"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#c7d7f2"; g.fillRect(-600, 330, 2500, 140);
  g.fillStyle = "#9db4dc"; g.fillRect(-600, 470, 2500, 600); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; for (let i = -6; i < 24; i++) { g.beginPath(); g.moveTo(i * 120, 470); g.lineTo(i * 120 - 160, 720); g.stroke(); }
  // lousa
  g.fillStyle = "#1f513f"; g.strokeStyle = "#a16207"; g.lineWidth = 10; rr(380, 70, 520, 230, 12); g.fill(); g.stroke(); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 4; rr(560, 110, 160, 100, 8); g.stroke(); g.beginPath(); g.moveTo(640, 210); g.lineTo(640, 240); g.moveTo(600, 245); g.lineTo(680, 245); g.stroke();   // desenho de giz: um computador
  // janela com sol
  g.fillStyle = "#bae6fd"; g.strokeStyle = CONT; g.lineWidth = 6; rr(990, 80, 220, 180, 10); g.fill(); g.stroke(); g.fillStyle = "#fde047"; g.beginPath(); g.arc(1150, 130, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(1100, 80); g.lineTo(1100, 260); g.moveTo(990, 170); g.lineTo(1210, 170); g.stroke();
  // bancadas com computadores
  [[110, 430], [1170, 430]].forEach(([bx, by]) => { g.fillStyle = "#b07a3c"; g.fillRect(bx - 110, by, 220, 22); g.fillStyle = "#8a5a28"; g.fillRect(bx - 96, by + 22, 16, 90); g.fillRect(bx + 80, by + 22, 16, 90); monitor(bx, by + 4, .55, (x0, y0, w, h) => { g.fillStyle = "#2f7be0"; g.fillRect(x0, y0, w, h); g.fillStyle = "#fff"; g.font = `800 40px ${F}`; g.textAlign = "center"; g.fillText("🎓", x0 + w / 2, y0 + h / 2 + 14); }); }); }
function calendario(x, y, s, t, riscados, virar) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-120, -110, 240, 230, 14); g.fill(); g.stroke();
  g.fillStyle = "#dc2626"; rr(-120, -110, 240, 52, 14); g.fill(); g.fillRect(-120, -80, 240, 22); g.fillStyle = "#fff"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(virar > .5 ? "2027" : "DEZEMBRO", 0, -74);
  if (virar > .5) { g.fillStyle = CONT; g.font = `900 30px ${F}`; g.fillText("ATÉ O ANO", 0, 10); g.fillText("QUE VEM!", 0, 50); emo("👋", 0, 92, 34); }
  else { const dias = ["SEG", "TER", "QUA", "QUI", "SEX"]; dias.forEach((d, i) => { const cx = -96 + i * 48; g.fillStyle = "#64748b"; g.font = `800 13px ${F}`; g.fillText(d, cx, -32); g.fillStyle = CONT; g.font = `900 24px ${F}`; g.fillText(String(i + 30 > 30 ? i : 30).replace(/^0$/, "30"), cx, 4);
      if (i < riscados) { g.strokeStyle = "#dc2626"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 14, -12); g.lineTo(cx + 14, 12); g.moveTo(cx + 14, -12); g.lineTo(cx - 14, 12); g.stroke(); } });
    g.fillStyle = "#fef3c7"; rr(-108, 30, 216, 70, 10); g.fill(); g.fillStyle = "#b45309"; g.font = `900 20px ${F}`; g.fillText("ÚLTIMA SEMANA", 0, 60); g.font = `800 15px ${F}`; g.fillText("de Informática", 0, 84); }
  if (virar > 0 && virar < 1) { g.globalAlpha = 1 - Math.abs(virar - .5) * 2; g.fillStyle = "#e2e8f0"; rr(-120, -110, 240, 230 * (1 - Math.abs(virar - .5) * 2), 14); g.fill(); } g.restore(); }
/* ---------- cartões, pátio da formatura e a turma ---------- */
function cartao(x, y, k, emoji, txt, cor, sub) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-190, -110, 380, 220, 24); g.fill(); g.stroke();
  g.fillStyle = cor; rr(-190, -110, 380, 60, 24); g.fill(); g.fillRect(-190, -70, 380, 20); emo(emoji, 0, 20, 70); g.fillStyle = "#fff"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(txt, 0, -70);
  if (sub) { g.fillStyle = CONT; g.font = `800 20px ${F}`; g.fillText(sub, 0, 92); } g.restore(); }
function patio(t) { const gr = g.createLinearGradient(0, -1600, 0, 470); gr.addColorStop(0, "#1e1b4b"); gr.addColorStop(.45, "#3b82f6"); gr.addColorStop(1, "#bae6fd"); g.fillStyle = gr; g.fillRect(-800, -1700, 2900, 2200);
  g.fillStyle = "#fff"; for (let i = 0; i < 40; i++) { const x = rnd(i) * 1500 - 100, y = -1500 + rnd(i + 3) * 800; g.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + i)); g.beginPath(); g.arc(x, y, 2 + rnd(i + 5) * 2, 0, 7); g.fill(); } g.globalAlpha = 1;
  [[200, 120], [760, 70], [1100, 160]].forEach(([nx, ny], i) => { g.fillStyle = "rgba(255,255,255,.9)"; const x = nx + Math.sin(t * .3 + i) * 20; g.beginPath(); g.arc(x, ny, 34, 0, 7); g.arc(x + 40, ny - 14, 42, 0, 7); g.arc(x + 84, ny, 32, 0, 7); g.fill(); });
  g.fillStyle = "#fde047"; g.beginPath(); g.arc(1150, -40, 60, 0, 7); g.fill();
  // prédio da escola ao fundo
  g.fillStyle = "#fef3c7"; g.strokeStyle = CONT; g.lineWidth = 5; rr(140, 230, 1000, 240, 8); g.fill(); g.stroke(); g.fillStyle = "#f59e0b"; g.beginPath(); g.moveTo(110, 240); g.lineTo(640, 150); g.lineTo(1170, 240); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#93c5fd"; for (let i = 0; i < 8; i++) { rr(190 + i * 120, 290, 70, 60, 6); g.fill(); g.stroke(); }
  // bandeirinhas
  for (let f = 0; f < 2; f++) { g.strokeStyle = "#78350f"; g.lineWidth = 2; g.beginPath(); g.moveTo(-50, 200 + f * 30); g.quadraticCurveTo(640, 260 + f * 30, 1330, 200 + f * 30); g.stroke();
    for (let i = 0; i < 22; i++) { const x = -20 + i * 62, u = (x + 50) / 1380, y = 200 + f * 30 + 2 * u * (1 - u) * 60; g.fillStyle = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#a855f7"][(i + f) % 5]; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + 14, y); g.lineTo(x, y + 26 + Math.sin(t * 4 + i) * 3); g.closePath(); g.fill(); } }
  g.fillStyle = "#4ade80"; g.fillRect(-800, 470, 2900, 600); g.fillStyle = "#22c55e"; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd(i + 9) * 1400 - 60, 480 + rnd(i + 11) * 240, 4, 0, 7); g.fill(); } }
const TURMA = [["#ef4444", "longo"], ["#2563eb", ""], ["#16a34a", "longo"], ["#f59e0b", ""], ["#a855f7", "longo"], ["#0ea5e9", ""], ["#ec4899", "longo"], ["#14b8a6", ""], ["#f97316", ""], ["#6366f1", "longo"]];
function cadeira(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 4; rr(-40, -150, 80, 90, 10); g.fill(); g.stroke(); g.fillStyle = "#475569"; g.fillRect(-36, -2, 8, 4); g.restore(); }
// aluno i da turma: sentado (levanta 0..1), capelo (cai 0..1), arremesso (voa 0..1)
function aluno(i, t, levanta, kCap, voa) { const fila = i < 5 ? 0 : 1, c = fila ? i - 5 : i, x = (fila ? 230 : 180) + c * (fila ? 195 : 215), y0 = fila ? 600 : 500, s = fila ? .74 : .6, [cor, cab] = TURMA[i];
  const sent = 1 - out(cl(levanta)), y = y0 + 34 * s * sent; cadeira(x, y0, s);
  const bra = voa > 0 && voa < .35 ? -2.9 : levanta > .5 ? -2.6 + Math.sin(t * 8 + i) * .2 : .35;
  boneco({ x, y, s, camisa: cor, cabelo: cab || undefined, pisca: pisca(t + i * .37), braco: bra, bracoE: voa > 0 && voa < .35 ? 2.9 : levanta > .5 ? 2.6 : -.35, boca: levanta > .5 ? "o" : "" });
  g.fillStyle = "#475569"; g.strokeStyle = CONT; g.lineWidth = 3; if (sent > .5) { rr(x - 44 * s, y0 - 60 * s, 88 * s, 16 * s, 4); g.fill(); g.stroke(); }
  const hx = x, hy = y - 214 * s; if (kCap > 0 && !(voa > 0)) { const q = out(cl(kCap)); capelo(hx, lerp(hy - 500, hy, q), s * .78, t); }
  return [hx, hy, s]; }
function capeloVoando(hx, hy, s, t, voa, i) { if (voa <= 0) return; const q = voa, vx = (rnd(i + 70) - .5) * 260, h = 1500 + rnd(i + 71) * 500; g.save(); g.translate(hx + vx * q, hy - h * Math.sin(q * Math.PI / 2)); g.rotate(q * (6 + rnd(i) * 6) * (i % 2 ? 1 : -1)); capelo(0, 0, s * .78 * (1 + q * .6), t); g.restore(); }
function fogos(t, t0, x, y, cor) { const k = t - t0; if (k < 0 || k > 1.6) return; g.save(); g.globalAlpha = 1 - k / 1.6; g.strokeStyle = cor; g.lineWidth = 5; g.lineCap = "round"; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r1 = 30 * k + 10, r2 = 170 * out(cl(k / .8)); g.beginPath(); g.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2 + 30 * k * k); g.stroke(); } g.restore(); }
