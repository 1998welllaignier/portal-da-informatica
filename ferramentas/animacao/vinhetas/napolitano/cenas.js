/* 🎞️ VINHETA "NAPOLITANO" (pedido do professor, 23/12/2026: "das 3 em uma só, 10 s, sem baixar a qualidade")
   ATO 1 · CIRCUITO (0–2,4 s): no escuro de uma placa, faíscas douradas correm pelas trilhas e desenham o monitor.
   ATO 2 · PORTAL (2,4–5,9 s): o monitor liga, os ícones giram em órbita, a tela vira PORTAL DA INFORMÁTICA e,
           dentro dela, aparece o palco da turma; a câmera mergulha na tela (sem corte).
   ATO 3 · TURMA (5,9–10 s): a turma entra correndo com as peças, o cartão da missão desce e o título acende com a
           faísca dourada, as peças voam para o cartão, o professor sobe no meio e todos comemoram. */
const CENAS = [];
const OURO = "#fbbf24", OURO2 = "255,214,90";
// ---------- tempos ----------
const T_MON = 1.1, T_LIGA = 1.95, T_SAI = 2.45, T_VOLTA = 2.95, T_LOGO = 3.4, T_PALCO = 5.15, T_ENTRA = 5.2, T_DENTRO = 5.75; // o logo fica cheio de 3,85 a 4,9 s
const CORRE = .75, T_CARTAO = 6.6, T_TIT = 6.9, T_JOGA = 7.72, PASSO_J = .06, VOO = .5, T_PROF = 7.9, T_NOME = 8.3, T_FESTA = 8.55; // o cartão só desce depois que a turma parou; as peças só saem depois que a faísca acendeu o título
// ---------- ATO 1: a placa e as trilhas que desenham o monitor ----------
const MX = 960, MY = 470, MW = 760, MH = 450;
const TRILHAS = [
  { p: [[-40, 180], [260, 180], [260, MY], [MX - MW / 2, MY]], t0: -.45, dur: 1.5 }, /* já começa correndo no quadro 0 */
  { p: [[1960, 900], [1660, 900], [1660, MY], [MX + MW / 2, MY]], t0: -.3, dur: 1.45 },
  { p: [[700, -40], [700, 130], [MX - 140, 130], [MX - 140, MY - MH / 2]], t0: .1, dur: .95 },
  { p: [[1240, 1120], [1240, 990], [MX + 60, 990], [MX + 60, MY + MH / 2 + 88]], t0: .2, dur: .9 } ];
function compr(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function noPonto(p, d) { for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= s) { const k = d / s; return [lerp(p[i - 1][0], p[i][0], k), lerp(p[i - 1][1], p[i][1], k)]; } d -= s; } return p[p.length - 1]; }
function caminho(p, ate) { g.beginPath(); g.moveTo(p[0][0], p[0][1]); let d = 0; for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= ate) { const [x, y] = noPonto(p, ate); g.lineTo(x, y); break; } g.lineTo(p[i][0], p[i][1]); d += s; } }
function placa(t, luz) {
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#04261e"); gr.addColorStop(1, "#06182e"); g.fillStyle = gr; g.fillRect(-600, -600, W + 1200, H + 1200);
  // quando a tela liga, a luz azul dela ilumina a placa
  if (luz > 0) { const rg = g.createRadialGradient(MX, MY, 80, MX, MY, 1100); rg.addColorStop(0, `rgba(96,165,250,${.35 * luz})`); rg.addColorStop(1, "rgba(96,165,250,0)"); g.fillStyle = rg; g.fillRect(-600, -600, W + 1200, H + 1200); }
  for (let i = 0; i < 46; i++) { const x0 = hash(i) * W, y0 = hash(i + 50) * H, dx = (hash(i + 7) > .5 ? 1 : -1) * (80 + hash(i + 9) * 260), dy = (hash(i + 3) > .5 ? 1 : -1) * (60 + hash(i + 4) * 200);
    if (Math.max(x0, x0 + dx) > MX - MW / 2 - 30 && Math.min(x0, x0 + dx) < MX + MW / 2 + 30 && Math.max(y0, y0 + dy) > MY - MH / 2 - 30 && Math.min(y0, y0 + dy) < MY + MH / 2 + 110) continue; // nada atrás do monitor
    const pis = .13 + .12 * Math.max(0, Math.sin(t * 2.2 + i)) * (1 - seg(t, 0, .1) * 0);
    g.strokeStyle = `rgba(52,211,153,${pis})`; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + dx, y0); g.lineTo(x0 + dx, y0 + dy); g.stroke();
    g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(x0, y0, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x0 + dx, y0 + dy, 7, 0, 7); g.fill(); }
  for (let i = 0; i < 10; i++) { const x = 90 + hash(i + 70) * 1740, y = 60 + hash(i + 80) * 960; if (x > MX - MW / 2 - 80 && x < MX + MW / 2 + 80 && y > MY - MH / 2 - 60 && y < MY + MH / 2 + 130) continue;
    g.fillStyle = "rgba(15,23,42,.75)"; rr(x - 34, y - 22, 68, 44, 6); g.fill(); g.fillStyle = "rgba(148,163,184,.5)"; for (let n = 0; n < 4; n++) { g.fillRect(x - 28 + n * 16, y - 30, 6, 8); g.fillRect(x - 28 + n * 16, y + 22, 6, 8); } }
  const sx = ((t * 500) % 3400) - 700; const gs = g.createLinearGradient(sx - 200, 0, sx + 200, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.045)"); gs.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gs; g.fillRect(-600, 0, W + 1200, H);
}
function trilha(tr, t) {
  const L = compr(tr.p), a = eio(seg(t, tr.t0, tr.t0 + tr.dur)) * L; g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = "rgba(52,211,153,.28)"; g.lineWidth = 12; caminho(tr.p, L); g.stroke(); if (a <= 0) return;
  g.save(); g.shadowColor = OURO; g.shadowBlur = 26; g.strokeStyle = OURO; g.lineWidth = 12; caminho(tr.p, a); g.stroke(); g.restore();
  g.strokeStyle = "#fff7d6"; g.lineWidth = 4; caminho(tr.p, a); g.stroke();
  if (a < L) { const [x, y] = noPonto(tr.p, a); brilho(x, y, 110, 1, t, OURO2); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill();
    for (let n = 0; n < 7; n++) { const an = hash(n + Math.floor(t * 30)) * 6.28, r = 16 + hash(n + 3 + Math.floor(t * 30)) * 34; g.strokeStyle = `rgba(255,247,214,${.4 + .5 * hash(n + 9)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); g.stroke(); } }
  else { const [x, y] = tr.p[tr.p.length - 1]; g.fillStyle = OURO; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }
}
// ---------- ATO 2: o monitor (contorno dourado desenhado pela faísca), os ícones e o logo ----------
const ICONES = ["🖱️", "⌨️", "📶", "🧩", "🔒", "☁️", "🤖", "🌐", "💾", "📱"];
function monitor(t, k0, k1, dentro) {
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  const per = 2 * (MW + MH), L = per * eout(k0), aceso = seg(t, T_MON + .6, T_LIGA + .4);
  g.strokeStyle = aceso > .5 ? "#93c5fd" : OURO; g.lineWidth = 10; g.shadowColor = aceso > .5 ? "#60a5fa" : OURO; g.shadowBlur = 26 * k0; g.setLineDash([L, per]); rr(MX - MW / 2, MY - MH / 2, MW, MH, 34); g.stroke(); g.setLineDash([]); g.shadowBlur = 0;
  const kp = seg(k0, .6, 1); if (kp > 0) { g.globalAlpha = kp; g.fillStyle = "#1e293b"; g.strokeStyle = aceso > .5 ? "#93c5fd" : OURO; g.lineWidth = 8; rr(MX - 50, MY + MH / 2, 100, 70, 10); g.fill(); g.stroke(); rr(MX - 170, MY + MH / 2 + 62, 340, 26, 13); g.fill(); g.stroke(); g.globalAlpha = 1; }
  const kt = seg(k0, .55, 1); if (kt <= 0) { g.restore(); return; } // a tela só existe depois que a faísca desenhou o contorno
  g.save(); g.globalAlpha = kt; rr(MX - MW / 2 + 16, MY - MH / 2 + 16, MW - 32, MH - 32, 22); g.clip();
  g.fillStyle = "#0b1229"; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH);
  if (k1 > 0) { const lin = seg(k1, 0, .45), abre = seg(k1, .4, 1);
    if (abre <= 0) { g.fillStyle = "#fff"; g.fillRect(MX - (MW / 2) * eout(lin), MY - 3, MW * eout(lin), 6); }
    else { const h = (MH - 32) * eout(abre); g.save(); g.beginPath(); g.rect(MX - MW / 2, MY - h / 2, MW, h); g.clip();
      const gr = g.createLinearGradient(0, MY - MH / 2, 0, MY + MH / 2); gr.addColorStop(0, "#2563eb"); gr.addColorStop(1, "#7c3aed"); g.fillStyle = gr; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH);
      g.fillStyle = `rgba(255,255,255,${.6 * (1 - abre)})`; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH); if (dentro) dentro(); g.restore(); } }
  g.restore();
  g.fillStyle = "rgba(255,255,255,.06)"; g.beginPath(); g.moveTo(MX - MW / 2 + 30, MY - MH / 2 + 20); g.lineTo(MX - 60, MY - MH / 2 + 20); g.lineTo(MX - 260, MY + MH / 2 - 20); g.lineTo(MX - MW / 2 + 30, MY + MH / 2 - 20); g.fill();
  g.restore();
}
function posIcone(i, t) {
  const n = ICONES.length, a0 = i / n * Math.PI * 2, ks = eout(seg(t, T_SAI + i * .05, T_SAI + i * .05 + .55)), kv = ein(seg(t, T_VOLTA + i * .03, T_VOLTA + i * .03 + .4));
  const u = t - T_SAI, a = a0 + u * 2.2 + u * u * 1.8, R = 640 * ks * (1 - kv), x = MX + Math.cos(a) * R, y = MY - 30 + Math.sin(a) * R * .3, prof = Math.sin(a);
  return { x, y, prof, z: (.55 + .45 * ks) * (1 - .7 * kv) * (1 + .28 * prof), vis: t > T_SAI + i * .05 && kv < 1 };
}
function icone(i, t, frente) {
  const p = posIcone(i, t); if (!p.vis || (p.prof > 0) !== frente) return; const s = p.z;
  g.save(); g.globalAlpha *= .75 + .25 * p.prof; brilho(p.x, p.y, 90 * s, .6, t, "125,211,252"); g.fillStyle = "#fff"; g.strokeStyle = "#1d4ed8"; g.lineWidth = 6; g.beginPath(); g.arc(p.x, p.y, 64 * s, 0, 7); g.fill(); g.stroke(); emo(ICONES[i], p.x, p.y, 76 * s); g.restore();
}
function logoNaTela(t) {
  const k = seg(t, T_LOGO, T_LOGO + .45), sai = 1 - seg(t, T_PALCO - .3, T_PALCO); /* o logo sai antes do palco aparecer (sem fantasma) */ if (k <= 0 || sai <= 0) return;
  g.save(); g.globalAlpha = sai;
  letraJanela("PORTAL", MX, MY - 60, 150, k, (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#fb923c"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
    c2.fillStyle = "rgba(255,255,255,.28)"; for (let i = -2; i < 12; i++) { const x = i * 90 + ((tt * 160) % 90); c2.beginPath(); c2.moveTo(x, 0); c2.lineTo(x + 40, 0); c2.lineTo(x - 20, h); c2.lineTo(x - 60, h); c2.fill(); } }, t);
  const kd = seg(t, T_LOGO + .15, T_LOGO + .5); if (kd > 0) { g.globalAlpha = sai * kd; tituloGrande("DA INFORMÁTICA", MX, MY + 95 + (1 - eout(kd)) * 40, 72, MW - 80); }
  g.restore();
}
// ---------- ATO 3: o palco da turma ----------
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#ec4899", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const RAFA = { camisa: "#7c3aed", cabelo: "#1c1310", tipo: "curto", pele: "#f1c7a0", calca: "#334155" };
// quem entra primeiro vai mais longe (para o meio): ninguém passa por cima de ninguém
const TURMA = [[LARA, "🖱️", -1, 750, 5.2], [KAUA, "⌨️", 1, 1170, 5.32], [DUDA, "🧩", -1, 500, 5.44], [CAIO, "📱", 1, 1420, 5.56], [LEO, "📶", -1, 250, 5.68], [RAFA, "💾", 1, 1670, 5.8]];
const CHAO = 810, ESC = .56;
const VAGA = [[-575, 170], [575, 170], [-640, 30], [640, 30], [-575, -160], [575, -160]]; // de baixo para cima, do mesmo lado de quem joga
const MAOS = [];
const CX = 960, CY = 292, CW = 1240, CH = 400;
function palco(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#60a5fa"); gr.addColorStop(.55, "#bae6fd"); gr.addColorStop(1, "#e0f2fe"); g.fillStyle = gr; g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 14; i++) { const x = (hash(i) * 2400 + t * (30 + hash(i + 3) * 50)) % 2400 - 240, y = 90 + hash(i + 9) * 620 + Math.sin(t * 1.3 + i) * 18, r = 18 + hash(i + 5) * 46;
    g.globalAlpha = .22; g.fillStyle = ["#ffd23f", "#ffffff", "#a78bfa", "#34d399"][i % 4];
    if (i % 3 === 0) { g.save(); g.translate(x, y); g.rotate(t * .6 + i); rr(-r, -r, 2 * r, 2 * r, r * .35); g.fill(); g.restore(); } else { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  g.globalAlpha = 1;
  for (let f = 0; f < 2; f++) { const y0 = 40 + f * 34, sag = 46; g.strokeStyle = "rgba(30,42,74,.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, y0); g.quadraticCurveTo(W / 2, y0 + sag * 2, W + 20, y0); g.stroke();
    for (let i = 0; i < 22; i++) { const u = (i + .5 + f * .5) / 22, x = u * (W + 40) - 20, y = y0 + sag * 2 * 2 * u * (1 - u) * .98, sw = Math.sin(t * 3 + i) * .12;
      g.save(); g.translate(x, y); g.rotate(sw); g.fillStyle = ["#ef4444", "#ffd23f", "#22c55e", "#3b82f6", "#a855f7"][(i + f * 2) % 5]; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(0, 36); g.closePath(); g.fill(); g.restore(); } }
  g.fillStyle = "#fcd34d"; g.fillRect(-400, 880, W + 800, 400); g.fillStyle = "#f59e0b"; g.fillRect(-400, 880, W + 800, 14); g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.moveTo(-400, 880); g.lineTo(W + 400, 880); g.stroke();
  for (let i = 0; i < 9; i++) { const x = ((i * 260 + t * 120) % 2340) - 210; g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.moveTo(x, 894); g.lineTo(x + 90, 894); g.lineTo(x + 40, 1080); g.lineTo(x - 50, 1080); g.fill(); }
}
function sombra(x, y, s) { g.fillStyle = "rgba(30,42,74,.18)"; g.beginPath(); g.ellipse(x, y, 90 * s, 16 * s, 0, 0, 7); g.fill(); }
function posAluno(n, t) { const [, , lado, xf, t0] = TURMA[n], k = seg(t, t0, t0 + CORRE), x = lerp(xf + lado * 1300, xf, eout(k)); return [x, k]; }
function aluno(n, t, soRiscos) {
  const [cfg, , lado, , t0] = TURMA[n]; if (t < t0) return; const [x, k] = posAluno(n, t), correndo = k < 1;
  if (soRiscos) { if (correndo) riscosVelocidade(x - lado * 40, CHAO - 60, lado > 0 ? 0 : Math.PI, 1 - k, t); return; }
  const P = pose(t, [[0, "animada"], [t0 + CORRE, "feliz"]]);
  if (correndo || t < T_JOGA + n * PASSO_J + .12) { P.bd = [2.75, .25]; P.be = [2.75, .25]; P.dy = correndo ? -Math.abs(Math.sin(t * 8.5)) * 46 : P.dy; } /* braços para cima segurando a peça; corpo sobe e desce na corrida */
  P.incl += correndo ? -lado * .1 : 0; P.ox = correndo ? -lado : P.ox;
  sombra(x, CHAO + 92, ESC);
  personagem(cfg, x, CHAO, ESC, P, t, null, { passo: correndo ? Math.sin(t * 17) * 3.4 : 0 });
  const [ax, ay] = maoDe(P, 1, x, CHAO, ESC), [bx, by] = maoDe(P, -1, x, CHAO, ESC); MAOS[n] = [(ax + bx) / 2, Math.min(Math.min(ay, by) - 40, CHAO + P.dy * ESC - 280)]; // peça bem acima da cabeça
}
function peca(n, t) {
  const [, e, , , t0] = TURMA[n]; if (t < t0) return;
  const tj = T_JOGA + n * PASSO_J, kv = seg(t, tj, tj + VOO), [vx, vy] = VAGA[n];
  const [mx, my] = MAOS[n] || posAluno(n, t), x1 = CX + vx, y1 = CY + vy, x = lerp(mx, x1, eout(kv)) + Math.sign(vx) * 60 * (1 - seg(kv, .82, 1)), y = lerp(my, y1, ein(kv)); /* anda de lado por baixo do cartão e sobe pela borda: não passa pelo título */
  const z = kv < 1 ? 1 + .25 * Math.sin(kv * Math.PI) : 1 + .3 * Math.sin(Math.PI * seg(t, tj + VOO, tj + VOO + .3)) * (1 - seg(t, tj + VOO, tj + VOO + .3));
  if (kv >= 1) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 62 * z, 0, 7); g.fill(); g.stroke(); }
  emo(e, x, y, 78 * z, kv >= 1 ? Math.sin(t * 2 + n) * .08 : kv * 6.28);
}
function cartao(t) {
  const k = seg(t, T_CARTAO, T_CARTAO + .55); if (k <= 0) return; const y = lerp(-320, CY, back(k)), fl = Math.sin(t * 1.6) * 6 * seg(t, T_FESTA, T_FESTA + .5);
  const pf = 1 + .05 * Math.sin(Math.PI * seg(t, 9.55, 9.85)); g.save(); g.translate(CX, y + fl); g.scale(pf, pf); g.rotate(-.012 + Math.sin(t * 1.1) * .006); // pulinho na batida final
  g.fillStyle = "rgba(30,42,74,.25)"; rr(-CW / 2 + 12, -CH / 2 + 16, CW, CH, 44); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 9; rr(-CW / 2, -CH / 2, CW, CH, 44); g.fill(); g.stroke();
  g.strokeStyle = "#ffd23f"; g.lineWidth = 6; g.setLineDash([22, 16]); g.lineDashOffset = -t * 40; rr(-CW / 2 + 22, -CH / 2 + 22, CW - 44, CH - 44, 30); g.stroke(); g.setLineDash([]);
  pilula(VN.missao, 0, -CH / 2 + 78, seg(t, T_CARTAO + .1, T_CARTAO + .4), NAVY, 44, YEL);
  // título: apagado e a faísca dourada o acende da esquerda para a direita (o circuito de volta, no cartão)
  const kt = seg(t, T_TIT, T_TIT + .8);
  if (kt > 0) { g.save(); g.globalAlpha = .1 * cl(kt * 6); tituloGrande(VN.titulo, 0, 22, 112, CW - 190, "#e2e8f0", "#cbd5e1"); g.restore(); /* quase invisível: quem mostra é a faísca */
    const xf = lerp(-CW / 2 + 40, CW / 2 - 40, eio(kt));
    g.save(); g.beginPath(); g.rect(-CW / 2, -CH / 2, xf + CW / 2, CH); g.clip(); g.shadowColor = OURO; g.shadowBlur = 18 * (1 - seg(t, T_TIT + .8, T_TIT + 1.6)); tituloGrande(VN.titulo, 0, 22, 112, CW - 190); g.restore();
    if (kt < 1) { brilho(xf, 22, 120, 1, t, OURO2); g.fillStyle = "#fff"; g.beginPath(); g.arc(xf, 22, 14, 0, 7); g.fill(); for (let q = 0; q < 6; q++) { const an = hash(q + Math.floor(t * 30)) * 6.28, r = 18 + hash(q + 4 + Math.floor(t * 30)) * 34; g.strokeStyle = "rgba(255,247,214,.8)"; g.lineWidth = 3; g.beginPath(); g.moveTo(xf, 22); g.lineTo(xf + Math.cos(an) * r, 22 + Math.sin(an) * r); g.stroke(); } }
    g.strokeStyle = OURO; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(-CW / 2 + 130, CH / 2 - 92); g.lineTo(Math.min(xf, CW / 2 - 130), CH / 2 - 92); g.stroke(); }
  pilula(VN.serie, 0, CH / 2 - 46, seg(t, T_TIT + .75, T_TIT + 1.05), "#2563eb", 34, "#fff");
  g.restore();
}
function professor(t) {
  const k = seg(t, T_PROF, T_PROF + .55); if (k <= 0) return; const y = lerp(1250, CHAO - 170 * (.68 - ESC), eout(k));
  const P = pose(t, [[T_PROF, "animada"], [T_FESTA, "feliz"]]); if (t < T_FESTA) P.bd = [2.6 + Math.sin(t * 9) * .3, .3];
  sombra(CX, CHAO + 100, .68 * k); brilho(CX, CHAO - 130, 330, seg(t, T_PROF + .2, T_PROF + .6), t);
  personagem(PROF, CX, y, .68, P, t, null, { passo: 0 });
}
function nome(t) {
  const k = seg(t, T_NOME, T_NOME + .45); if (k <= 0) return; const y = lerp(1160, 988, EASE.mola(cl(k)));
  g.save(); g.translate(CX, y); g.font = `900 54px ${F}`; const w = g.measureText("Prof. Welington Laignier").width + 110;
  g.fillStyle = "rgba(30,42,74,.3)"; rr(-w / 2 + 8, -44 + 10, w, 88, 44); g.fill(); g.fillStyle = NAVY; g.strokeStyle = "#fff"; g.lineWidth = 7; rr(-w / 2, -44, w, 88, 44); g.fill(); g.stroke();
  txt("Prof. Welington Laignier", 0, 3, 54, 900, YEL); g.restore();
}
/** o mundo do palco inteiro (ato 3): também é desenhado, pequeno, dentro da tela do monitor antes do mergulho */
function mundoTurma(t) {
  palco(t); cartao(t);
  TURMA.forEach((_, n) => aluno(n, t, true));
  [0, 2, 4, 5, 3, 1].forEach(n => aluno(n, t));
  professor(t); TURMA.forEach((_, n) => peca(n, t));
  [[CX - 760, CY + 120], [CX + 760, CY + 120], [CX - 820, CY - 120], [CX + 820, CY - 120]].forEach(([x, y], i) => confete(t, T_FESTA + i * .12, x, y));
}
// ---------- a vinheta ----------
CENAS[0] = { chip: "",
  sons() { const s = [[.02, "zum"]]; TRILHAS.forEach(tr => { s.push([tr.t0, "tec"]); s.push([tr.t0 + tr.dur, "ding"]); });
    s.push([T_MON, "whoosh"], [T_LIGA, "bip"], [T_LIGA + .3, "ding"], [T_SAI, "whoosh"], [T_VOLTA, "desce"], [T_LOGO - .04, "ding"], [T_LOGO, "festa"], [T_ENTRA, "whoosh"]);
    ICONES.forEach((_, i) => s.push([T_SAI + i * .05, "toque"]));
    TURMA.forEach(([, , , , t0], n) => { s.push([t0, "whoosh"]); s.push([t0 + CORRE - .05, "pop"]); s.push([T_JOGA + n * PASSO_J, "voa"]); s.push([T_JOGA + n * PASSO_J + VOO, "pop"]); });
    return s.concat([[T_CARTAO, "whoosh"], [T_TIT, "zum"], [T_TIT + .8, "ding"], [T_PROF + .1, "sino"], [T_NOME, "pop"], [T_FESTA, "festa"]]); },
  draw(t) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t >= T_DENTRO) { mundoTurma(t); g.setTransform(1, 0, 0, 1, 0, 0); nome(t); return; }
    // atos 1 e 2: a câmera abre um pouco no começo e, no fim, mergulha na tela do monitor
    const kE = eio(seg(t, T_ENTRA, T_DENTRO)), sx = W / (MW - 32), z = lerp(1 + .08 * (1 - eout(seg(t, 0, 1.2))), sx * 1.02, kE);
    g.translate(MX, MY); g.scale(z, z); g.translate(-MX, -MY);
    const luz = seg(t, T_LIGA + .2, T_LIGA + .8);
    placa(t, luz);
    TRILHAS.forEach(tr => trilha(tr, t));
    ICONES.forEach((_, i) => icone(i, t, false));
    monitor(t, seg(t, T_MON, T_LIGA - .1), seg(t, T_LIGA, T_LIGA + .6), () => {
      g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 2; for (let x = MX - MW / 2 + ((t * 40) % 40); x < MX + MW / 2; x += 40) { g.beginPath(); g.moveTo(x, MY - MH / 2); g.lineTo(x, MY + MH / 2); g.stroke(); }
      for (let y = MY - MH / 2 + ((t * 40) % 40); y < MY + MH / 2; y += 40) { g.beginPath(); g.moveTo(MX - MW / 2, y); g.lineTo(MX + MW / 2, y); g.stroke(); }
      const kp = seg(t, T_LOGO - .1, T_LOGO + .03); if (kp > 0 && kp < 1) { g.fillStyle = `rgba(255,255,255,${Math.sin(kp * Math.PI)})`; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH); }
      // dentro da tela, o palco da turma aparece (é para lá que a câmera vai)
      const kpal = seg(t, T_PALCO, T_PALCO + .35); if (kpal > 0) { g.save(); g.globalAlpha = kpal; const x0 = MX - MW / 2 + 16, y0 = MY - MH / 2 + 16, s2 = (MW - 32) / W; g.translate(x0, y0 + ((MH - 32) - H * s2) / 2); g.scale(s2, s2); mundoTurma(t); g.restore(); }
    });
    logoNaTela(t);
    ICONES.forEach((_, i) => icone(i, t, true));
  } };
