/* ================= ⭐ Aula especial · Quem inventou a IA? · 9º ano — "Uma noite no Museu da IA" (29/11/2026) =================
   Herói: Cronobô (robô do tempo). Fio: achar o inventor antes de o museu abrir; cada época dá uma PEÇA (8 encaixes no peito).
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md. Pessoas reais: só desenho, com as características de cada uma. */
const em = (f, w, n) => { const p = f.split(/\s+/); let c = 0; const i = p.findIndex(x => x.toLowerCase().replace(/[^\wà-úç]/g, "").startsWith(w.toLowerCase()) && c++ === (n || 0)); return Math.max(0, i) / 2.55 + .35; };
const io2 = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
function camera(t, kf) { let a = kf[0], b = kf[kf.length - 1]; for (let i = 0; i < kf.length - 1; i++) if (t >= kf[i][0] && t <= kf[i + 1][0]) { a = kf[i]; b = kf[i + 1]; break; }
  const k = io2(cl((t - a[0]) / Math.max(.01, b[0] - a[0]))), x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), z = lerp(a[3], b[3], k);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#0d1631"; g.fillRect(0, 0, 1280, 720); g.restore(); g.translate(640, 360); g.scale(z, z); g.translate(-x, -y); CAM = { x, y, z }; return CAM; }
let CAM = { x: 640, y: 360, z: 1 }, MURAL_ROT = true;
/* ---------- 🌫️ profundidade e luz (pedido do professor: profundidade, iluminação, cenários) ---------- */
// primeiro plano com paralaxe: anda MAIS rápido que o cenário (está "mais perto" da câmera)
function cordoes(t, y, cor) { const off = -CAM.x * .45; for (let i = -6; i < 30; i++) { const x = i * 420 + off + CAM.x - 640; g.save(); g.fillStyle = "#0a0f24"; g.strokeStyle = "#000"; g.lineWidth = 3;
    rr(x - 12, y - 150, 24, 190, 8); g.fill(); g.fillStyle = "#d4a017"; g.beginPath(); g.arc(x, y - 156, 20, 0, 7); g.fill(); g.restore();
    g.strokeStyle = cor || "#7f1d1d"; g.lineWidth = 14; g.beginPath(); g.moveTo(x + 16, y - 130); g.quadraticCurveTo(x + 210, y - 40, x + 404, y - 130); g.stroke(); } }
function poeira(t, n, cor) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < (n || 40); i++) { const x = (rnd(i) * 1400 + t * (8 + rnd(i + 2) * 14) - CAM.x * .08) % 1400 - 60, y = (rnd(i + 7) * 700 + Math.sin(t * .7 + i) * 18) % 700, r = 1 + rnd(i + 4) * 2.6;
    g.globalAlpha = .25 + .35 * Math.abs(Math.sin(t + i)); g.fillStyle = cor || "#fde68a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); }
function vinheta(forca) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const rg = g.createRadialGradient(640, 360, 260, 640, 360, 820); rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(1, `rgba(0,0,0,${forca == null ? .55 : forca})`); g.fillStyle = rg; g.fillRect(0, 0, 1280, 720); g.restore(); }
function luzQuente(x, y, r, a) { const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,214,120,${a || .35})`); rg.addColorStop(1, "rgba(255,214,120,0)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
function emo(e, x, y, tam) { g.save(); g.fillStyle = "#fff"; g.font = `${tam || 60}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(e, x, y); g.restore(); }
const CONT = "#14213d";

/* ---------- 🤖 Cronobô ---------- */
// o: { olhos: "normal"|"feliz"|"susto"|"triste"|"desligado", pecas: 0..8, brilho: [idx, k], bracoD, bracoE, frio: 0..1, pisca, fala: bool, rodas }
const PECAS = [["PROGRAMA", "#f59e0b", "🗂️"], ["NEURÔNIO", "#22c55e", "⚡"], ["PERGUNTA", "#3b82f6", "💬"], ["NOME: IA", "#a855f7", "🏷️"],
  ["EXEMPLOS", "#ec4899", "🔁"], ["ESTRATÉGIA", "#ef4444", "♞"], ["OLHOS", "#06b6d4", "👁️"], ["ATENÇÃO", "#eab308", "🔦"]];
function cronobo(x, y, s, t, o) { o = o || {}; g.save(); g.translate(x, y); g.scale(s, s); const b = o.parado ? 0 : Math.sin(t * 3) * 3, frio = o.frio || 0;
  g.lineJoin = "round"; g.lineWidth = 6; g.strokeStyle = CONT;
  // sombra no chão
  g.fillStyle = "rgba(0,0,0,.28)"; g.beginPath(); g.ellipse(0, 6, 92, 16, 0, 0, 7); g.fill();
  // rodas/pés
  g.fillStyle = "#334155"; rr(-70, -34, 52, 36, 16); g.fill(); g.stroke(); rr(18, -34, 52, 36, 16); g.fill(); g.stroke();
  // braços (antes do corpo)
  const braco = (lado, ang) => { g.save(); g.translate(lado * 82, -186 + b); g.rotate(ang); g.fillStyle = "#0e7490"; rr(-13, 0, 26, 86, 13); g.fill(); g.stroke();
    g.fillStyle = "#facc15"; g.beginPath(); g.arc(0, 96, 18, 0, 7); g.fill(); g.stroke(); g.restore(); };
  braco(-1, o.bracoE != null ? o.bracoE : .25); braco(1, o.bracoD != null ? o.bracoD : -.25);
  // corpo
  g.fillStyle = frio > .5 ? "#94a3b8" : "#14b8a6"; rr(-86, -232 + b, 172, 200, 30); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,.22)"; rr(-72, -220 + b, 30, 160, 14); g.fill(); // reflexo
  // painel de peças (2 × 4)
  g.fillStyle = "#0f172a"; rr(-66, -214 + b, 132, 150, 16); g.fill(); g.stroke();
  for (let i = 0; i < 8; i++) { const cx = -36 + (i % 2) * 72, cy = -190 + b + Math.floor(i / 2) * 35, tem = i < (o.pecas || 0);
    g.lineWidth = 3; g.fillStyle = tem ? PECAS[i][1] : "#1e293b"; rr(cx - 28, cy - 14, 56, 28, 8); g.fill(); g.strokeStyle = tem ? "#fff" : "#475569"; g.stroke();
    if (o.brilho && o.brilho[0] === i && o.brilho[1] > 0) { g.save(); g.globalAlpha = 1 - o.brilho[1]; g.strokeStyle = "#fef08a"; g.lineWidth = 6; rr(cx - 28 - 20 * o.brilho[1], cy - 14 - 20 * o.brilho[1], 56 + 40 * o.brilho[1], 28 + 40 * o.brilho[1], 10); g.stroke(); g.restore(); }
    if (tem) emo(PECAS[i][2], cx, cy + 1, 18); }
  g.strokeStyle = CONT; g.lineWidth = 6;
  // pescoço
  g.fillStyle = "#475569"; rr(-20, -252 + b, 40, 24, 6); g.fill(); g.stroke();
  // cabeça (tela)
  g.fillStyle = frio > .5 ? "#cbd5e1" : "#e2e8f0"; rr(-78, -372 + b, 156, 124, 34); g.fill(); g.stroke();
  g.fillStyle = "#0b1226"; rr(-62, -356 + b, 124, 92, 24); g.fill();
  // antena com ampulheta (o "tempo")
  g.fillStyle = "#64748b"; rr(-5, -404 + b, 10, 34, 4); g.fill(); g.stroke();
  g.save(); g.translate(0, -424 + b); g.rotate(Math.sin(t * 1.5) * .12); g.fillStyle = "#facc15"; rr(-22, -30, 44, 8, 3); g.fill(); g.stroke(); rr(-22, 16, 44, 8, 3); g.fill(); g.stroke();
  g.fillStyle = "#e0f2fe"; g.beginPath(); g.moveTo(-16, -22); g.lineTo(16, -22); g.lineTo(3, -2); g.lineTo(16, 16); g.lineTo(-16, 16); g.lineTo(-3, -2); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke();
  const areia = (t * .08) % 1; g.fillStyle = "#f59e0b"; g.beginPath(); g.moveTo(-12 + 9 * areia, -18 + 14 * areia); g.lineTo(12 - 9 * areia, -18 + 14 * areia); g.lineTo(2, -3); g.lineTo(-2, -3); g.fill();
  g.beginPath(); g.moveTo(-12 * areia, 16 - 10 * areia); g.lineTo(12 * areia, 16 - 10 * areia); g.lineTo(14, 15); g.lineTo(-14, 15); g.fill(); g.restore();
  // rosto
  const olhos = o.olhos || "normal", py = -318 + b, pis = o.pisca ? .12 : 1;
  g.fillStyle = olhos === "desligado" ? "#1e293b" : "#67e8f9"; g.strokeStyle = "#67e8f9"; g.lineWidth = 7; g.lineCap = "round";
  if (olhos === "desligado") { g.strokeStyle = "#334155"; g.beginPath(); g.moveTo(-36, py); g.lineTo(-14, py); g.moveTo(14, py); g.lineTo(36, py); g.stroke(); }
  else if (olhos === "feliz") { g.beginPath(); g.arc(-25, py + 6, 13, Math.PI, 0); g.stroke(); g.beginPath(); g.arc(25, py + 6, 13, Math.PI, 0); g.stroke(); }
  else if (olhos === "susto") { g.beginPath(); g.arc(-25, py, 15, 0, 7); g.arc(25, py, 15, 0, 7); g.fill(); g.fillStyle = "#0b1226"; g.beginPath(); g.arc(-25, py, 5, 0, 7); g.arc(25, py, 5, 0, 7); g.fill(); }
  else if (olhos === "triste") { g.beginPath(); g.ellipse(-25, py + 4, 11, 9 * pis, 0, 0, 7); g.ellipse(25, py + 4, 11, 9 * pis, 0, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(-40, py - 16); g.lineTo(-14, py - 10); g.moveTo(40, py - 16); g.lineTo(14, py - 10); g.stroke(); }
  else { g.beginPath(); g.ellipse(-25, py, 12, 15 * pis, 0, 0, 7); g.ellipse(25, py, 12, 15 * pis, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(-21, py - 5, 4, 0, 7); g.arc(29, py - 5, 4, 0, 7); g.fill(); }
  // boca
  g.strokeStyle = "#67e8f9"; g.lineWidth = 5; const by = py + 34;
  if (olhos === "susto") { g.fillStyle = "#67e8f9"; g.beginPath(); g.ellipse(0, by, 9, 11, 0, 0, 7); g.fill(); }
  else if (o.fala) { const a = Math.abs(Math.sin(t * 14)); g.fillStyle = "#67e8f9"; rr(-14, by - 4, 28, 4 + a * 12, 4); g.fill(); }
  else if (olhos === "triste") { g.beginPath(); g.arc(0, by + 10, 12, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); }
  else if (olhos !== "desligado") { g.beginPath(); g.arc(0, by - 8, 14, .2 * Math.PI, .8 * Math.PI); g.stroke(); }
  // gelo
  if (frio > 0) { g.globalAlpha = frio * .75; g.fillStyle = "#e0f2fe"; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-78 + i * 19, -372 + b); g.lineTo(-70 + i * 19, -350 + b + (i % 3) * 8); g.lineTo(-62 + i * 19, -372 + b); g.fill(); } g.globalAlpha = 1; }
  g.restore(); }

/* ---------- 🧑 Pioneiros (sempre desenho, nunca foto) ---------- */
// o: { x, y, s, pele, cab (cor), estilo: "coque"|"curto"|"careca"|"ondulado"|"longo"|"lisoLado", barba, bigode, oculos, roupa: "vestido"|"terno"|"jaleco"|"camisa", cor, gravata, braco, bracoE, boca, pisca, olhar, item }
function pioneiro(o) { g.save(); g.translate(o.x, o.y); g.scale(o.s || 1, o.s || 1); g.lineJoin = "round"; g.lineCap = "round";
  const pele = o.pele || "#f1c7a0", cor = o.cor || "#334155", cab = o.cab || "#3b2416", st = CONT;
  g.strokeStyle = st; g.lineWidth = 4;
  if (o.roupa === "vestido") { g.fillStyle = cor; g.beginPath(); g.moveTo(-30, -90); g.lineTo(30, -90); g.lineTo(62, 0); g.lineTo(-62, 0); g.closePath(); g.fill(); g.stroke(); }
  else { g.fillStyle = o.calca || "#1f2937"; rr(-26, -70, 22, 70, 8); g.fill(); g.stroke(); rr(4, -70, 22, 70, 8); g.fill(); g.stroke(); g.fillStyle = "#111827"; rr(-32, -10, 30, 12, 6); g.fill(); rr(2, -10, 30, 12, 6); g.fill(); }
  const braco = (lado, ang) => { g.save(); g.translate(lado * 26, -128); g.rotate(ang); g.fillStyle = o.roupa === "jaleco" ? "#f8fafc" : cor; rr(-10, 0, 20, 58, 10); g.fill(); g.stroke();
    g.fillStyle = pele; g.beginPath(); g.arc(0, 64, 10, 0, 7); g.fill(); g.stroke(); g.restore(); };
  braco(-1, o.bracoE != null ? o.bracoE : .2); braco(1, o.braco != null ? o.braco : -.2);
  g.fillStyle = o.roupa === "jaleco" ? "#f8fafc" : cor; rr(-32, -142, 64, o.roupa === "vestido" ? 60 : 80, 18); g.fill(); g.stroke();
  if (o.roupa === "terno" || o.roupa === "jaleco") { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-10, -142); g.lineTo(10, -142); g.lineTo(0, -112); g.fill(); if (o.gravata !== false) { g.fillStyle = o.gravata || "#b91c1c"; g.beginPath(); g.moveTo(-4, -138); g.lineTo(4, -138); g.lineTo(6, -108); g.lineTo(0, -100); g.lineTo(-6, -108); g.fill(); } }
  if (o.roupa === "vestido") { g.fillStyle = "#fef3c7"; g.beginPath(); g.ellipse(0, -140, 22, 7, 0, 0, 7); g.fill(); g.stroke(); }
  // cabelo atrás
  g.fillStyle = cab; if (o.estilo === "longo" || o.estilo === "coque") { g.beginPath(); g.arc(0, -186, 40, Math.PI, 0); g.fill(); if (o.estilo === "longo") { rr(-42, -192, 22, 70, 11); g.fill(); rr(20, -192, 22, 70, 11); g.fill(); } }
  if (o.estilo === "coque") { g.beginPath(); g.arc(0, -232, 18, 0, 7); g.fill(); g.stroke(); }
  // cabeça
  g.fillStyle = pele; g.beginPath(); g.arc(0, -180, 38, 0, 7); g.fill(); g.stroke();
  // cabelo frente
  g.fillStyle = cab;
  if (o.estilo === "careca") { g.beginPath(); g.arc(-34, -190, 10, 0, 7); g.arc(34, -190, 10, 0, 7); g.fill(); }
  else if (o.estilo === "coque" || o.estilo === "longo") { g.beginPath(); g.moveTo(-38, -186); g.quadraticCurveTo(-30, -222, 0, -220); g.quadraticCurveTo(30, -222, 38, -186); g.quadraticCurveTo(20, -206, 2, -206); g.quadraticCurveTo(-18, -206, -38, -186); g.fill(); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -220); g.lineTo(0, -206); g.stroke(); }
  else if (o.estilo === "ondulado") { for (let i = -3; i <= 3; i++) { g.beginPath(); g.arc(i * 11, -214 + Math.abs(i) * 4, 12, 0, 7); g.fill(); } }
  else if (o.estilo === "lisoLado") { g.beginPath(); g.moveTo(-38, -184); g.quadraticCurveTo(-36, -224, 6, -222); g.quadraticCurveTo(36, -220, 38, -190); g.quadraticCurveTo(14, -204, -20, -196); g.closePath(); g.fill(); }
  else { g.beginPath(); g.arc(0, -190, 38, Math.PI * 1.05, Math.PI * 1.95); g.closePath(); g.fill(); }
  // rosto
  const pis = o.pisca ? .12 : 1, ox = o.olhar || 0; g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-13, -182, 8, 9 * pis, 0, 0, 7); g.ellipse(13, -182, 8, 9 * pis, 0, 0, 7); g.fill();
  g.fillStyle = "#1e1b18"; g.beginPath(); g.ellipse(-13 + ox * 2, -181, 4, 5 * pis, 0, 0, 7); g.ellipse(13 + ox * 2, -181, 4, 5 * pis, 0, 0, 7); g.fill();
  if (o.oculos) { g.strokeStyle = "#1f2937"; g.lineWidth = 3; g.beginPath(); g.arc(-13, -182, 12, 0, 7); g.moveTo(25, -182); g.arc(13, -182, 12, 0, 7); g.moveTo(-1, -182); g.lineTo(1, -182); g.stroke(); }
  g.fillStyle = "rgba(240,120,120,.4)"; g.beginPath(); g.arc(-24, -166, 6, 0, 7); g.arc(24, -166, 6, 0, 7); g.fill();
  if (o.barba) { g.fillStyle = o.barba; g.beginPath(); g.moveTo(-34, -176); g.quadraticCurveTo(-30, -136, 0, -134); g.quadraticCurveTo(30, -136, 34, -176); g.quadraticCurveTo(20, -150, 0, -152); g.quadraticCurveTo(-20, -150, -34, -176); g.fill(); }
  if (o.bigode) { g.fillStyle = o.bigode; g.beginPath(); g.ellipse(-8, -161, 10, 4, .2, 0, 7); g.ellipse(8, -161, 10, 4, -.2, 0, 7); g.fill(); }
  g.strokeStyle = "#7a2e1e"; g.lineWidth = 3; g.fillStyle = "#7a2e1e";
  if (o.boca === "o") { g.beginPath(); g.ellipse(0, -154, 5, 7, 0, 0, 7); g.fill(); } else if (o.boca === "riso") { g.beginPath(); g.arc(0, -160, 10, .1 * Math.PI, .9 * Math.PI); g.fill(); } else { g.beginPath(); g.arc(0, -162, 9, .2 * Math.PI, .8 * Math.PI); g.stroke(); }
  if (o.item) o.item(); g.restore(); }
function nomePlaca(txt, sub, x, y, k) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `800 22px ${F}`; const w = Math.max(g.measureText(txt).width, sub ? (g.font = `600 17px ${F}`, g.measureText(sub).width) : 0) + 34;
  g.fillStyle = "#fef3c7"; g.strokeStyle = "#92400e"; g.lineWidth = 4; rr(-w / 2, -24, w, sub ? 64 : 44, 10); g.fill(); g.stroke();
  g.fillStyle = CONT; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 22px ${F}`; g.fillText(txt, 0, -2); if (sub) { g.font = `600 17px ${F}`; g.fillStyle = "#78350f"; g.fillText(sub, 0, 24); } g.restore(); g.textBaseline = "alphabetic"; }

/* ---------- 🏛️ Museu ---------- */
const SALAS = ["1843", "1943", "1950", "1956", "1958", "INVERNO", "1997", "DADOS", "2017", "HOJE"];
function museu(t, luzes, o) { o = o || {}; // luzes: 0..10 (quantas salas acesas)
  const gr = g.createLinearGradient(0, 0, 0, 720); gr.addColorStop(0, "#111a3a"); gr.addColorStop(1, "#070b1c"); g.fillStyle = gr; g.fillRect(-1400, -600, 5200, 1900);
  // teto com lustres (camada do fundo, anda mais devagar)
  const offT = CAM.x * .25; for (let i = -4; i < 24; i++) { const lx = i * 300 + offT; g.strokeStyle = "#334155"; g.lineWidth = 3; g.beginPath(); g.moveTo(lx, -200); g.lineTo(lx, 0); g.stroke();
    g.fillStyle = "#d4a017"; g.beginPath(); g.ellipse(lx, 6, 34, 12, 0, 0, 7); g.fill(); const on = cl(luzes / 3); if (on > 0) luzQuente(lx, 14, 90, .22 * on); }
  // paredes com rodapé e colunas
  g.fillStyle = "#1b2550"; g.fillRect(-1400, 60, 5200, 400); g.fillStyle = "#0f1636"; g.fillRect(-1400, 440, 5200, 24);
  for (let i = -4; i < 40; i++) { const x = i * 180; g.fillStyle = "#243066"; g.fillRect(x - 18, 40, 36, 420); g.fillStyle = "#2d3a7a"; g.fillRect(x - 24, 40, 48, 18); g.fillRect(x - 24, 440, 48, 18); }
  // chão de mármore com reflexo
  const fg = g.createLinearGradient(0, 464, 0, 900); fg.addColorStop(0, "#2a2f55"); fg.addColorStop(1, "#11142c"); g.fillStyle = fg; g.fillRect(-1400, 464, 5200, 700);
  g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = 2; for (let i = -10; i < 40; i++) { g.beginPath(); g.moveTo(i * 160, 464); g.lineTo(i * 160 - 300, 900); g.stroke(); }
  // portas das salas (uma a cada 360 px), com placa e holofote
  for (let i = 0; i < SALAS.length; i++) { const x = 90 + i * 360, acesa = i < luzes, kk = cl(luzes - i);
    if (kk > 0) { g.save(); g.globalAlpha = .55 * kk; const lg = g.createLinearGradient(0, 40, 0, 470); lg.addColorStop(0, "rgba(255,236,170,.9)"); lg.addColorStop(1, "rgba(255,236,170,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(x - 20, 40); g.lineTo(x + 20, 40); g.lineTo(x + 150, 470); g.lineTo(x - 150, 470); g.closePath(); g.fill();
      g.globalAlpha = .35 * kk; g.fillStyle = "#fde68a"; g.beginPath(); g.ellipse(x, 520, 150, 26, 0, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = acesa ? "#3b2f1c" : "#151a36"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 70, 464); g.lineTo(x - 70, 220); g.arc(x, 220, 70, Math.PI, 0); g.lineTo(x + 70, 464); g.closePath(); g.fill(); g.stroke();
    if (acesa) { g.save(); g.beginPath(); g.moveTo(x - 62, 464); g.lineTo(x - 62, 222); g.arc(x, 222, 62, Math.PI, 0); g.lineTo(x + 62, 464); g.closePath(); g.clip(); portaTempo(x, 330, 120, t + i, ["#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899", "#94a3b8", "#ef4444", "#06b6d4", "#eab308", "#14b8a6"][i], .55 * kk); g.restore(); }
    g.fillStyle = acesa ? "#facc15" : "#334155"; rr(x - 66, 108, 132, 40, 10); g.fill(); g.strokeStyle = CONT; g.lineWidth = 4; g.stroke();
    const mT = g.getTransform(), sxa = mT.a * (x - 66) + mT.e, sxb = mT.a * (x + 66) + mT.e; if (o.placas !== false && sxa > 8 && sxb < 1272) { g.fillStyle = acesa ? CONT : "#64748b"; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText(SALAS[i], x, 136); } }
  if (o.janela !== false) janelaChuva(o.jx != null ? o.jx : -260, 120, t); }
function janelaChuva(x, y, t) { g.save(); g.fillStyle = "#0b1a3a"; g.strokeStyle = CONT; g.lineWidth = 6; rr(x - 110, y, 220, 260, 12); g.fill(); g.stroke(); g.beginPath(); g.rect(x - 104, y + 6, 208, 248); g.clip();
  lua(x + 50, y + 70, 30); g.strokeStyle = "rgba(186,230,253,.55)"; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const yy = y + ((rnd(i) * 260 + t * 420) % 260), xx = x - 104 + rnd(i + 5) * 208; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 6, yy + 22); g.stroke(); }
  g.restore(); g.strokeStyle = CONT; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 260); g.moveTo(x - 110, y + 130); g.lineTo(x + 110, y + 130); g.stroke(); }
function portaTempo(x, y, r, t, cor, alfa) { g.save(); g.globalAlpha = alfa == null ? 1 : alfa; g.translate(x, y); for (let i = 7; i >= 0; i--) { g.save(); g.rotate(t * (1.4 + i * .25) * (i % 2 ? 1 : -1)); g.strokeStyle = i % 2 ? cor : "#fff"; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, r * (i + 1) / 8, 0, Math.PI * 1.4); g.stroke(); g.restore(); }
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, r); rg.addColorStop(0, "rgba(255,255,255,.95)"); rg.addColorStop(.35, cor); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.globalAlpha *= .6; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
function relogio(x, y, s, hora, min) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#fef3c7"; g.strokeStyle = "#92400e"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 3; g.beginPath(); g.moveTo(Math.sin(a) * 36, -Math.cos(a) * 36); g.lineTo(Math.sin(a) * 42, -Math.cos(a) * 42); g.stroke(); }
  const ah = ((hora % 12) + min / 60) * Math.PI / 6, am = min * Math.PI / 30; g.strokeStyle = CONT; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ah) * 22, -Math.cos(ah) * 22); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(am) * 34, -Math.cos(am) * 34); g.stroke(); g.restore(); }
function relogioCanto(hora, min) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "rgba(10,16,36,.7)"; rr(22, 72, 150, 52, 14); g.fill(); relogio(50, 98, .42, hora, min); g.fillStyle = "#fde68a"; g.font = `800 22px ${F}`; g.textAlign = "left"; g.fillText(`${String(hora).padStart(2, "0")}:${String(min).padStart(2, "0")}`, 80, 106); g.restore(); }
function mapaMuseu(x, y, k, visitadas, aqui) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fef3c7"; g.strokeStyle = "#92400e"; g.lineWidth = 5; rr(-300, -90, 600, 180, 18); g.fill(); g.stroke();
  g.fillStyle = CONT; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText("🗺️ MAPA DO MUSEU", 0, -56);
  for (let i = 0; i < 10; i++) { const cx = -243 + i * 54, on = i < visitadas; g.fillStyle = i === aqui ? "#facc15" : on ? "#86efac" : "#e5e7eb"; rr(cx - 23, -24, 46, 46, 8); g.fill(); g.strokeStyle = CONT; g.lineWidth = 3; g.stroke();
    g.fillStyle = CONT; g.font = `800 18px ${F}`; g.fillText(String(i + 1), cx, 6); }
  g.font = `700 17px ${F}`; g.fillStyle = "#78350f"; g.fillText("10 salas · 10 portas do tempo", 0, 60); g.restore(); }
function bilhete(x, y, s, txt, rot) { g.save(); g.translate(x, y); g.rotate(rot || -.06); g.scale(s, s); g.fillStyle = "#fffbeb"; g.strokeStyle = "#92400e"; g.lineWidth = 3; rr(-120, -60, 240, 120, 6); g.fill(); g.stroke();
  g.fillStyle = "#f472b6"; g.globalAlpha = .7; g.fillRect(-30, -70, 60, 20); g.globalAlpha = 1; g.fillStyle = "#1e3a8a"; g.font = `italic 700 26px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; const l = txt.split("\n"); l.forEach((s2, i) => g.fillText(s2, 0, (i - (l.length - 1) / 2) * 32)); g.restore(); g.textBaseline = "alphabetic"; }
function vitrine(x, y, k) { g.save(); g.fillStyle = "#3f2a14"; g.strokeStyle = CONT; g.lineWidth = 5; rr(x - 140, y, 280, 50, 8); g.fill(); g.stroke();
  g.fillStyle = "#facc15"; rr(x - 90, y + 12, 180, 28, 6); g.fill(); g.fillStyle = CONT; g.font = `800 15px ${F}`; g.textAlign = "center"; g.fillText("ROBÔ DE EXPOSIÇÃO", x, y + 32);
  if (k > 0) { g.globalAlpha = .18 * k; g.fillStyle = "#bae6fd"; g.fillRect(x - 136, y - 470, 272, 470); g.globalAlpha = .5 * k; g.strokeStyle = "#e0f2fe"; g.lineWidth = 4; g.strokeRect(x - 136, y - 470, 272, 470); g.globalAlpha = .35 * k; g.beginPath(); g.moveTo(x - 110, y - 440); g.lineTo(x - 60, y - 400); g.stroke(); } g.restore(); }
function pecaVoando(i, x1, y1, x2, y2, k) { if (k <= 0 || k >= 1) return; const q = io2(k), x = lerp(x1, x2, q), y = lerp(y1, y2, q) - Math.sin(q * Math.PI) * 120; g.save(); g.translate(x, y); g.rotate(q * 6.3); g.fillStyle = PECAS[i][1]; g.strokeStyle = "#fff"; g.lineWidth = 4; rr(-34, -18, 68, 36, 8); g.fill(); g.stroke(); emo(PECAS[i][2], 0, 1, 22); g.restore(); }
function ganhaPeca(t, i, t0, xs, ys, lab) { // etiqueta da peça + voo até o peito
  if (t < t0) return; pecaVoando(i, xs[0], ys[0], xs[1], ys[1], seg(t, t0, t0 + 1.1)); if (t > t0 + 1) etiqueta(`🧩 PEÇA ${i + 1}: ${PECAS[i][0]}`, lab ? lab[0] : xs[1] + 220, lab ? lab[1] : ys[1] - 120, xs[1] + 40, ys[1] - 10, seg(t, t0 + 1, t0 + 1.4)); }
/* ---------- Londres, 1843 ---------- */
function salaVitoriana(t) { g.fillStyle = "#3b1d0e"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#5c2d14"; for (let i = -4; i < 16; i++) g.fillRect(i * 110, -100, 54, 600); // papel de parede listrado
  g.fillStyle = "#2a160a"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#4a2810"; for (let i = -6; i < 20; i++) g.fillRect(i * 90, 470, 6, 600);
  // janela com névoa de Londres
  g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 6; rr(980, 90, 200, 240, 8); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(1000 + i * 45 + Math.sin(t + i) * 10, 260 - i * 18, 60, 18, 0, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(1080, 90); g.lineTo(1080, 330); g.moveTo(980, 210); g.lineTo(1180, 210); g.stroke();
  // velas
  [120, 1220].forEach((vx, j) => { g.fillStyle = "#fef3c7"; rr(vx - 10, 300, 20, 70, 4); g.fill(); g.stroke(); const f = 1 + Math.sin(t * 9 + j) * .12; g.fillStyle = "#f59e0b"; g.beginPath(); g.ellipse(vx, 288, 8 * f, 16 * f, 0, 0, 7); g.fill();
    const rg = g.createRadialGradient(vx, 290, 0, vx, 290, 160); rg.addColorStop(0, "rgba(253,224,71,.25)"); rg.addColorStop(1, "rgba(253,224,71,0)"); g.fillStyle = rg; g.beginPath(); g.arc(vx, 290, 160, 0, 7); g.fill(); }); }
function engrenagem(x, y, r, dentes, ang, cor) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = cor || "#b45309"; g.strokeStyle = CONT; g.lineWidth = 4; g.beginPath();
  for (let i = 0; i < dentes * 2; i++) { const a = i * Math.PI / dentes, rr2 = i % 2 ? r : r * 1.18; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fde68a"; g.beginPath(); g.arc(0, 0, r * .3, 0, 7); g.fill(); g.stroke(); g.restore(); }
function maquinaAnalitica(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#57534e"; g.strokeStyle = CONT; g.lineWidth = 6; rr(-230, -20, 460, 40, 8); g.fill(); g.stroke(); // base
  for (let c2 = 0; c2 < 5; c2++) { const cx = -180 + c2 * 90; g.fillStyle = "#a16207"; rr(cx - 8, -330, 16, 310, 4); g.fill(); g.stroke(); for (let r2 = 0; r2 < 6; r2++) engrenagem(cx, -300 + r2 * 50, 18, 10, t * (c2 % 2 ? 1.2 : -1.2) + r2, r2 % 2 ? "#d97706" : "#b45309"); }
  engrenagem(250, -150, 70, 16, t * .6, "#92400e"); engrenagem(250, -150, 34, 10, -t * 1.3, "#f59e0b");
  // vapor
  g.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 6; i++) { const k = (t * .4 + i / 6) % 1; g.beginPath(); g.arc(-200 + i * 18 + Math.sin(t + i) * 10, -340 - k * 180, 18 + k * 30, 0, 7); g.fill(); } g.restore(); }
function cartaoPerfurado(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.fillStyle = "#fde68a"; g.strokeStyle = "#92400e"; g.lineWidth = 3; rr(-60, -36, 120, 72, 6); g.fill(); g.stroke();
  g.fillStyle = "#78350f"; for (let i = 0; i < 18; i++) if (rnd(i + 3) > .45) { g.beginPath(); g.arc(-48 + (i % 9) * 12, -14 + Math.floor(i / 9) * 26, 4, 0, 7); g.fill(); } g.restore(); }
const ADA = { pele: "#f7d9c4", cab: "#3b2416", estilo: "coque", roupa: "vestido", cor: "#6d28d9" };
const ada = o => pioneiro(Object.assign({}, ADA, o));
const BABB = { pele: "#f1c7a0", cab: "#9ca3af", estilo: "careca", roupa: "terno", cor: "#1f2937", gravata: "#f8fafc" };

/* ---------- 🪧 ficha técnica da vitrine ("mostrar, não contar": quem é o Cronobô) ---------- */
function fichaVitrine(x, y, k, t, inventor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fffbeb"; g.strokeStyle = "#92400e"; g.lineWidth = 4; rr(-130, -70, 260, 140, 10); g.fill(); g.stroke();
  g.fillStyle = "#92400e"; g.fillRect(-130, -70, 260, 30); g.fillStyle = "#fff"; g.font = `800 17px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FICHA DA PEÇA", 0, -55);
  g.fillStyle = CONT; g.textAlign = "left"; g.font = `800 20px ${F}`; g.fillText("CRONOBÔ", -114, -20); g.font = `600 16px ${F}`; g.fillText("Tipo: inteligência artificial", -114, 8);
  if (inventor) { g.fillStyle = "#15803d"; g.font = `800 16px ${F}`; g.fillText("Inventores: uma turma", -114, 36); g.font = `600 14px ${F}`; g.fillText("(de 1843 até hoje)", -114, 56); }
  else { g.fillText("Inventor:", -114, 36); g.fillStyle = (t % 1) < .55 ? "#dc2626" : "#fca5a5"; g.font = `900 22px ${F}`; g.fillText("???", -36, 37); }
  g.restore(); g.textBaseline = "alphabetic"; }
/* ---------- poderes das peças (cada peça = uma habilidade da IA de hoje) ---------- */
function telaLista(x, y, s, itens, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = cl(k); g.fillStyle = "#0b1226"; rr(-62, -356, 124, 92, 24); g.fill();
  g.fillStyle = "#67e8f9"; g.textAlign = "left"; itens.forEach((it, i) => { if (k * itens.length > i) { g.font = `700 15px ${F}`; const w = g.measureText(`${i + 1}. ${it}`).width; if (w > 92) g.font = `700 ${Math.floor(15 * 92 / w)}px ${F}`; g.fillText(`${i + 1}. ${it}`, -46, -326 + i * 22); } }); g.restore(); }   // cabe na tela do rosto (29/11/2026)
function faisca(x, y, t, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = "lighter"; const p = .5 + .5 * Math.sin(t * 9); const rg = g.createRadialGradient(x, y, 0, x, y, 34 * k); rg.addColorStop(0, `rgba(134,239,172,${.9 * p})`); rg.addColorStop(1, "rgba(134,239,172,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 34 * k, 0, 7); g.fill(); g.restore(); }
function mira(x, y, w, txt, k) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#22d3ee"; g.lineWidth = 4; const h = w * .8, c = 18;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.beginPath(); g.moveTo(x + sx * w / 2, y + sy * h / 2 - sy * c); g.lineTo(x + sx * w / 2, y + sy * h / 2); g.lineTo(x + sx * w / 2 - sx * c, y + sy * h / 2); g.stroke(); });
  g.font = `800 16px ${F}`; const tw = g.measureText(txt).width + 16; g.fillStyle = "#22d3ee"; rr(x - w / 2, y - h / 2 - 28, tw, 24, 6); g.fill(); g.fillStyle = CONT; g.textAlign = "left"; g.fillText(txt, x - w / 2 + 8, y - h / 2 - 10); g.restore(); }
function entradaPorta(t, ano, cor, fundo) { if (t >= .9) return false; fundoEscuro(t, fundo || "#111a3a"); portaTempo(640, 360, 420 * out(cl(t / .9)) + 40, t * 3, cor, 1); palavra(ano, 640, 360, seg(t, .2, .6), 110); return true; }
const relogioCena = (i, t) => { const m = Math.min(479, i * 21 + t * .9); relogioCanto(Math.floor(m / 60), Math.floor(m % 60)); };
/* ---------- 1943: neurônio ---------- */
function labEscuro(t) { g.fillStyle = "#0f172a"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#14532d"; rr(120, 70, 1040, 300, 12); g.fill(); g.strokeStyle = "#a16207"; g.lineWidth = 12; rr(120, 70, 1040, 300, 12); g.stroke(); // quadro-negro
  g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(170 + i * 160, 120 + (i % 2) * 40); g.quadraticCurveTo(230 + i * 160, 200, 200 + i * 160, 300); g.stroke(); }
  g.fillStyle = "#1e293b"; g.fillRect(-600, 470, 2500, 600); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(250,204,21,${.15 + .15 * Math.sin(t * 5 + i)})`; g.beginPath(); g.arc((rnd(i) * 1300), 60 + rnd(i + 3) * 380, 2 + rnd(i + 1) * 2, 0, 7); g.fill(); } }
function neuronioBio(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = "#f472b6"; g.lineWidth = 9; g.lineCap = "round";
  for (let i = 0; i < 6; i++) { const a = Math.PI * .6 + i * .35; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * 70, Math.sin(a) * 70 - 20, Math.cos(a) * 120, Math.sin(a) * 110); g.stroke(); }
  g.beginPath(); g.moveTo(40, 0); g.bezierCurveTo(140, -30, 200, 40, 300, 10); g.stroke(); g.fillStyle = "#f9a8d4"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#be185d"; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill();
  if (k > 0) { const q = ((t * .8) % 1); g.fillStyle = "#fde047"; g.beginPath(); g.arc(40 + q * 260, -10 + Math.sin(q * 3) * 20, 10, 0, 7); g.fill(); } g.restore(); }
function neuronioArt(x, y, t, ent, lim, kAnim) { // ent: [0|1,...]; desenha entradas → soma → limite → lâmpada
  const soma = ent.reduce((a, b) => a + b, 0), acende = soma >= lim && kAnim > .75; g.save(); g.lineWidth = 5; g.strokeStyle = CONT;
  ent.forEach((v, i) => { const yy = y - 90 + i * 90; g.strokeStyle = v ? "#facc15" : "#475569"; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 260, yy); g.lineTo(x - 70, y); g.stroke();
    g.fillStyle = v ? "#facc15" : "#334155"; g.strokeStyle = CONT; g.lineWidth = 4; g.beginPath(); g.arc(x - 280, yy, 26, 0, 7); g.fill(); g.stroke(); g.fillStyle = v ? CONT : "#cbd5e1"; g.font = `800 24px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(v), x - 280, yy + 1);
    if (v && kAnim > 0 && kAnim < .7) { const q = cl(kAnim / .7); g.fillStyle = "#fef08a"; g.beginPath(); g.arc(lerp(x - 254, x - 70, q), lerp(yy, y, q), 9, 0, 7); g.fill(); } });
  g.fillStyle = "#e0f2fe"; g.strokeStyle = CONT; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 72, 0, 7); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `800 26px ${F}`; g.fillText(`soma = ${kAnim > .7 ? soma : "?"}`, x, y - 12); g.font = `700 20px ${F}`; g.fillText(`limite: ${lim}`, x, y + 22);
  g.strokeStyle = acende ? "#facc15" : "#475569"; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 72, y); g.lineTo(x + 190, y); g.stroke();
  if (acende) luzQuente(x + 250, y, 120, .6); g.fillStyle = acende ? "#fde047" : "#64748b"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(x + 250, y - 10, 46, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#94a3b8"; rr(x + 228, y + 32, 44, 30, 6); g.fill(); g.stroke();
  g.fillStyle = acende ? CONT : "#e2e8f0"; g.font = `900 34px ${F}`; g.fillText(kAnim > .75 ? (acende ? "1" : "0") : "", x + 250, y - 8); g.restore(); g.textBaseline = "alphabetic"; }
/* ---------- 1950: Turing ---------- */
function escritorioIngles(t) { g.fillStyle = "#3f3f46"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#52525b"; g.fillRect(-600, -100, 2500, 570);
  for (let s2 = 0; s2 < 4; s2++) { g.fillStyle = "#78350f"; g.fillRect(60, 90 + s2 * 90, 300, 12); for (let b = 0; b < 12; b++) { g.fillStyle = ["#b91c1c", "#1d4ed8", "#15803d", "#a16207", "#7c3aed"][(b + s2) % 5]; g.fillRect(66 + b * 24, 40 + s2 * 90 + (b % 3) * 4, 20, 50 - (b % 3) * 4); } }
  g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 6; rr(940, 80, 240, 250, 8); g.fill(); g.stroke(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 2; for (let i = 0; i < 18; i++) { const yy = 90 + ((rnd(i) * 230 + t * 300) % 230), xx = 950 + rnd(i + 2) * 220; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 4, yy + 16); g.stroke(); }
  g.strokeStyle = CONT; g.lineWidth = 6; g.beginPath(); g.moveTo(1060, 80); g.lineTo(1060, 330); g.moveTo(940, 205); g.lineTo(1180, 205); g.stroke();
  g.fillStyle = "#27272a"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#713f12"; rr(420, 370, 440, 22, 6); g.fill(); g.strokeStyle = CONT; g.lineWidth = 4; g.stroke(); g.fillRect(440, 392, 16, 80); g.fillRect(824, 392, 16, 80); luzQuente(640, 300, 260, .2); }
function maquinaEscrever(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#1f2937"; g.strokeStyle = CONT; g.lineWidth = 4; rr(-70, -40, 140, 44, 10); g.fill(); g.stroke(); g.fillStyle = "#fffbeb"; rr(-46, -92, 92, 56, 4); g.fill(); g.stroke();
  for (let i = 0; i < 9; i++) { g.fillStyle = "#e5e7eb"; g.beginPath(); g.arc(-52 + i * 13, -14, 5, 0, 7); g.fill(); } g.restore(); }
const TURING = { pele: "#f1c7a0", cab: "#2b1d14", estilo: "lisoLado", roupa: "terno", cor: "#6b4f3a", gravata: "#1e3a8a" };
/* ---------- jogo da imitação ---------- */
function portaFechada(x, y, letra, raiox, quem, t) { g.save(); g.fillStyle = "#7c2d12"; g.strokeStyle = CONT; g.lineWidth = 6; rr(x - 90, y - 300, 180, 300, 10); g.fill(); g.stroke(); g.fillStyle = "#fde68a"; g.beginPath(); g.arc(x + 60, y - 150, 9, 0, 7); g.fill();
  g.fillStyle = "#facc15"; rr(x - 36, y - 280, 72, 56, 10); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `900 40px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(letra, x, y - 251);
  if (raiox > 0) { g.globalAlpha = raiox; g.fillStyle = "#0b1226"; rr(x - 80, y - 210, 160, 200, 8); g.fill(); if (quem === "pessoa") boneco({ x: x, y: y - 10, s: .7, camisa: "#f97316", pisca: pisca(t) }); else { gabinete(x + 40, y - 14, .55, true); g.fillStyle = "#334155"; rr(x - 70, y - 150, 90, 70, 8); g.fill(); g.fillStyle = "#22c55e"; g.font = `700 14px ${F}`; g.fillText(">_", x - 25, y - 114); } g.globalAlpha = 1; }
  g.restore(); g.textBaseline = "alphabetic"; }
function bilheteVoa(x1, y1, x2, y2, k, txt) { if (k <= 0 || k >= 1) return; const q = io2(k); g.save(); g.translate(lerp(x1, x2, q), lerp(y1, y2, q) - Math.sin(q * Math.PI) * 40); g.rotate(Math.sin(q * 9) * .1); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 3; rr(-62, -18, 124, 36, 6); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `700 14px ${F}`; g.textAlign = "center"; g.fillText(txt, 0, 5); g.restore(); }
/* ---------- 1956: Dartmouth ---------- */
function campusVerao(t) { const gr = g.createLinearGradient(0, -300, 0, 470); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#bae6fd"); g.fillStyle = gr; g.fillRect(-600, -400, 2600, 900); g.fillStyle = "#fde047"; g.beginPath(); g.arc(1150, 60, 50, 0, 7); g.fill(); luzQuente(1150, 60, 220, .3);
  nuvem(200 + (t * 12) % 300, 60, .5); nuvem(800 + (t * 8) % 200, 30, .4); g.fillStyle = "#4ade80"; g.fillRect(-600, 400, 2600, 700); g.fillStyle = "#22c55e"; for (let i = 0; i < 40; i++) g.fillRect(-500 + i * 70, 400, 6, 14);
  // prédio branco com colunas e torrinha (uma faculdade americana, desenho genérico)
  g.fillStyle = "#f8fafc"; g.strokeStyle = CONT; g.lineWidth = 5; g.fillRect(360, 160, 560, 240); g.strokeRect(360, 160, 560, 240); g.fillStyle = "#e2e8f0"; g.beginPath(); g.moveTo(340, 165); g.lineTo(640, 80); g.lineTo(940, 165); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#f8fafc"; g.fillRect(605, 20, 70, 70); g.strokeRect(605, 20, 70, 70); g.fillStyle = "#475569"; g.beginPath(); g.moveTo(598, 22); g.lineTo(640, -20); g.lineTo(682, 22); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = "#e2e8f0"; g.fillRect(400 + i * 95, 175, 24, 225); g.strokeRect(400 + i * 95, 175, 24, 225); } for (let i = 0; i < 5; i++) { g.fillStyle = "#1e3a8a"; g.fillRect(436 + i * 95, 220, 44, 70); }
  arvoreDesenho(240, 410, 1.4); arvoreDesenho(1060, 410, 1.6); }
function salaAula50(t) { g.fillStyle = "#fef3c7"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#14532d"; rr(260, 60, 760, 280, 10); g.fill(); g.strokeStyle = "#92400e"; g.lineWidth = 12; rr(260, 60, 760, 280, 10); g.stroke();
  g.fillStyle = "#bae6fd"; g.strokeStyle = CONT; g.lineWidth = 6; rr(1060, 80, 180, 220, 8); g.fill(); g.stroke(); arvoreDesenho(1150, 300, .8); g.fillStyle = "#d6a35c"; g.fillRect(-600, 470, 2500, 600); luzQuente(1150, 180, 300, .25); }
const MCCARTHY = { pele: "#f1c7a0", cab: "#1c1917", estilo: "curto", roupa: "camisa", cor: "#f8fafc", calca: "#334155" };
/* ---------- 1958: Perceptron ---------- */
function labPerceptron(t) { g.fillStyle = "#1e293b"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#334155"; g.fillRect(-600, 470, 2500, 600);
  g.fillStyle = "#475569"; g.strokeStyle = CONT; g.lineWidth = 6; rr(560, 60, 420, 410, 14); g.fill(); g.stroke(); // gabinete grande
  for (let i = 0; i < 40; i++) { g.strokeStyle = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#f8fafc"][i % 5]; g.lineWidth = 4; g.beginPath(); g.moveTo(580 + (i % 20) * 19, 80 + Math.floor(i / 20) * 10); g.bezierCurveTo(600 + rnd(i) * 360, 180, 590 + rnd(i + 4) * 360, 250, 580 + ((i * 7) % 20) * 19, 300); g.stroke(); }
  for (let i = 0; i < 12; i++) { g.fillStyle = (Math.floor(t * 4) + i) % 3 ? "#22c55e" : "#14532d"; g.beginPath(); g.arc(600 + i * 30, 330, 7, 0, 7); g.fill(); } }
function botaoPeso(x, y, ang, rot) { g.save(); g.translate(x, y); g.fillStyle = "#e5e7eb"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); g.stroke(); g.rotate(ang); g.strokeStyle = "#dc2626"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); g.stroke(); g.restore();
  g.fillStyle = "#e2e8f0"; g.font = `800 15px ${F}`; g.textAlign = "center"; g.fillText(rot, x, y + 50); }
function cartaoExemplo(x, y, forma, k) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 4; rr(-55, -55, 110, 110, 10); g.fill(); g.stroke();
  g.fillStyle = forma === "▲" ? "#ef4444" : "#3b82f6"; g.beginPath(); if (forma === "▲") { g.moveTo(0, -32); g.lineTo(32, 28); g.lineTo(-32, 28); } else g.arc(0, 0, 32, 0, 7); g.fill(); g.restore(); }
const ROSEN = { pele: "#f1c7a0", cab: "#1c1917", estilo: "ondulado", roupa: "terno", cor: "#1e3a8a", gravata: "#facc15" };
/* ---------- inverno ---------- */
function neve(t, n) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#f8fafc"; for (let i = 0; i < (n || 90); i++) { const x = (rnd(i) * 1320 + Math.sin(t + i) * 30) % 1320 - 20, y = (rnd(i + 3) * 760 + t * (60 + rnd(i + 1) * 60)) % 760 - 20; g.globalAlpha = .5 + .5 * rnd(i + 6); g.beginPath(); g.arc(x, y, 2 + rnd(i + 2) * 4, 0, 7); g.fill(); } g.restore(); }
function lampiao(x, y, t) { luzQuente(x, y - 30, 190, .45 + .05 * Math.sin(t * 6)); g.fillStyle = "#facc15"; g.strokeStyle = CONT; g.lineWidth = 4; rr(x - 14, y - 50, 28, 40, 6); g.fill(); g.stroke(); g.fillStyle = "#475569"; g.fillRect(x - 3, y - 10, 6, 40); }
/* ---------- 1997: Deep Blue ---------- */
function tabuleiroXadrez(x, y, cel) { for (let r = 0; r < 8; r++) for (let c2 = 0; c2 < 8; c2++) { g.fillStyle = (r + c2) % 2 ? "#92400e" : "#fde68a"; g.fillRect(x + c2 * cel, y + r * cel * .45, cel, cel * .45); } g.strokeStyle = CONT; g.lineWidth = 5; g.strokeRect(x, y, cel * 8, cel * 3.6); }
function armarioDB(x, y, t, i) { g.save(); g.fillStyle = "#0a0a0a"; g.strokeStyle = "#1f2937"; g.lineWidth = 5; rr(x - 60, y - 280, 120, 280, 8); g.fill(); g.stroke(); g.fillStyle = "#1e3a8a"; g.fillRect(x - 50, y - 268, 100, 14);
  for (let k = 0; k < 18; k++) { g.fillStyle = (Math.floor(t * 8) + k + i * 3) % 4 ? "#1f2937" : "#38bdf8"; g.fillRect(x - 44 + (k % 6) * 15, y - 230 + Math.floor(k / 6) * 22, 10, 8); } g.restore(); }
const KASPAROV = { pele: "#f1c7a0", cab: "#1c1917", estilo: "ondulado", roupa: "terno", cor: "#111827", gravata: "#7f1d1d" };
/* ---------- dados e camadas ---------- */
function gatoDesenho(x, y, r) { g.save(); g.translate(x, y); g.fillStyle = "#f59e0b"; g.strokeStyle = CONT; g.lineWidth = Math.max(2, r * .08);
  g.beginPath(); g.moveTo(-r * .85, -r * .3); g.lineTo(-r * .6, -r * 1.05); g.lineTo(-r * .15, -r * .65); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(r * .85, -r * .3); g.lineTo(r * .6, -r * 1.05); g.lineTo(r * .15, -r * .65); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, 0, r, r * .82, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#14532d"; g.beginPath(); g.ellipse(-r * .35, -r * .1, r * .13, r * .2, 0, 0, 7); g.ellipse(r * .35, -r * .1, r * .13, r * .2, 0, 0, 7); g.fill();
  g.fillStyle = "#f472b6"; g.beginPath(); g.moveTo(-r * .1, r * .15); g.lineTo(r * .1, r * .15); g.lineTo(0, r * .28); g.fill(); g.lineWidth = Math.max(1.5, r * .04); for (const sx of [-1, 1]) for (const dy of [-.05, .1]) { g.beginPath(); g.moveTo(sx * r * .25, r * .25); g.lineTo(sx * r * 1.05, r * (.2 + dy)); g.stroke(); } g.restore(); }
const FOTOS = [["🐱", "gato"], ["🐶", "cachorro"], ["🚗", "carro"], ["🍌", "banana"], ["🌳", "árvore"], ["✈️", "avião"], ["🐟", "peixe"], ["🚲", "bicicleta"], ["🍎", "maçã"], ["⚽", "bola"], ["🦜", "papagaio"], ["🏠", "casa"]];
function muralFotos(x0, y0, cols, rows, cel, t) { for (let r = 0; r < rows; r++) for (let c2 = 0; c2 < cols; c2++) { const i = r * cols + c2, f = FOTOS[(i * 7 + r) % FOTOS.length], x = x0 + c2 * cel, y = y0 + r * cel;
  g.fillStyle = "#fff"; rr(x + 4, y + 4, cel - 8, cel - 8, 6); g.fill(); const mT = g.getTransform(), sy0 = mT.d * y + mT.f, sy1 = mT.d * (y + cel) + mT.f, sx1 = mT.a * (x + cel) + mT.e, rotOk = MURAL_ROT && sy0 > 96 && sy1 < 600 && !(sx1 > 880 && sy0 < 100);
  if (cel > 40) { if (f[1] === "gato") gatoDesenho(x + cel / 2, y + cel * .45, cel * .24); else emo(f[0], x + cel / 2, y + cel * .42, cel * .42); g.fillStyle = "#facc15"; rr(x + 8, y + cel - 30, cel - 16, 20, 5); g.fill(); if (rotOk) { g.fillStyle = CONT; g.font = `800 ${Math.min(14, cel / 7)}px ${F}`; g.textAlign = "center"; g.fillText(f[1], x + cel / 2, y + cel - 15); } } else { g.fillStyle = ["#93c5fd", "#fca5a5", "#86efac", "#fde68a"][i % 4]; g.fillRect(x + 6, y + 6, cel - 12, cel - 12); } } }
window.FUNDOS = ["muralFotos"];   // 🧱 mural de fotos = papel de parede repetido: o verificar_legenda deixa a legenda passar por cima (29/11/2026)
const FEIFEI = { pele: "#f3d6b8", cab: "#1c1917", estilo: "longo", roupa: "camisa", cor: "#0e7490", calca: "#1f2937" };
function redeCamadas(x0, y0, t, k) { const col = [3, 5, 5, 4, 1]; x0 += 70, nomes = ["IMAGEM", "LINHAS", "FORMAS", "OLHOS E ORELHAS", "GATO!"], icon = ["", "╱", "○", "👁️", "✔"];
  const pos = col.map((n, c2) => Array.from({ length: n }, (_, i) => [x0 + c2 * 230, y0 + (i - (n - 1) / 2) * 70]));
  for (let c2 = 0; c2 < col.length - 1; c2++) pos[c2].forEach(a => pos[c2 + 1].forEach(b => { const on = k > c2 + 1; g.strokeStyle = on ? "rgba(250,204,21,.55)" : "rgba(148,163,184,.25)"; g.lineWidth = on ? 3 : 2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }));
  pos.forEach((cc, c2) => { const on = k > c2; cc.forEach(([x, y]) => { g.fillStyle = on ? (c2 === 4 ? "#22c55e" : "#facc15") : "#334155"; g.strokeStyle = CONT; g.lineWidth = 4; g.beginPath(); g.arc(x, y, c2 === 4 ? 38 : 24, 0, 7); g.fill(); g.stroke(); if (on && c2 > 0) emo(icon[c2], x, y + 1, c2 === 4 ? 34 : 20); });
    if (c2 === 0) { g.fillStyle = "#fff"; rr(cc[1][0] - 70, y0 - 70, 140, 140, 14); g.fill(); gatoDesenho(cc[1][0], y0 + 8, 46); }
    g.fillStyle = on ? "#fde68a" : "#94a3b8"; g.font = `800 18px ${F}`; g.textAlign = "center"; g.fillText(nomes[c2], cc[0][0], y0 + 210); }); }
/* ---------- 2017: atenção ---------- */
function frasePalavras(x, y, pals, foco, alvo, k, t) { g.font = `800 34px ${F}`; const esp = 22, ws = pals.map(p => g.measureText(p).width + 36), tot = ws.reduce((a, b) => a + b, 0) + esp * (pals.length - 1); let xx = x - tot / 2; const cs = [];
  pals.forEach((p, i) => { cs.push(xx + ws[i] / 2); xx += ws[i] + esp; });
  if (k > 0) pals.forEach((p, i) => { if (i === foco) return; const forte = i === alvo, kk = cl(k * 1.3 - (forte ? .3 : 0)); if (kk <= 0) return; g.save(); g.strokeStyle = forte ? "#facc15" : "rgba(148,163,184,.5)"; g.lineWidth = forte ? 9 : 3; if (forte) { g.shadowColor = "#facc15"; g.shadowBlur = 18; }
    g.beginPath(); g.moveTo(cs[foco], y - 30); g.quadraticCurveTo((cs[foco] + cs[i]) / 2, y - 140 - Math.abs(i - foco) * 18, lerp(cs[foco], cs[i], kk), lerp(y - 30, y - 30, kk) - (1 - kk) * 60); g.stroke(); g.restore(); });
  pals.forEach((p, i) => { g.fillStyle = i === foco ? "#facc15" : i === alvo && k > .8 ? "#fde68a" : "#fff"; g.strokeStyle = CONT; g.lineWidth = 4; rr(cs[i] - ws[i] / 2, y - 30, ws[i], 60, 14); g.fill(); g.stroke(); g.fillStyle = CONT; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 34px ${F}`; g.fillText(p, cs[i], y + 1); }); g.textBaseline = "alphabetic"; return cs; }
function bancoPraca(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#b45309"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-90, -70, 180, 18, 4); g.fill(); g.stroke(); rr(-90, -44, 180, 18, 4); g.fill(); g.stroke(); rr(-96, -16, 192, 18, 4); g.fill(); g.stroke(); g.fillStyle = "#334155"; g.fillRect(-80, 2, 12, 40); g.fillRect(68, 2, 12, 40); arvoreDesenho(130, 42, .6); g.restore(); }
/* ---------- 2022 ---------- */
function salaModerna(t) { g.fillStyle = "#e0e7ff"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#c7d2fe"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#6366f1"; g.strokeStyle = CONT; g.lineWidth = 5; rr(120, 360, 360, 110, 30); g.fill(); g.stroke(); rr(100, 320, 60, 150, 20); g.fill(); g.stroke(); rr(440, 320, 60, 150, 20); g.fill(); g.stroke();
  g.fillStyle = "#1e293b"; rr(760, 110, 240, 170, 10); g.fill(); g.stroke(); g.fillStyle = "#38bdf8"; rr(772, 122, 216, 146, 6); g.fill(); g.fillStyle = "#fff"; g.font = `800 26px ${F}`; g.textAlign = "center"; g.fillText("💬 Olá!", 880, 205); }
/* ---------- final ---------- */
function fimCartao(t, linha) { fundoEscuro(t); g.textAlign = "center"; g.globalAlpha = out(seg(t, 0, .6)); g.fillStyle = AMAR; g.font = `800 62px ${F}`; g.fillText("Prof. Welington Laignier", 640, 290);
  g.fillStyle = "#fff"; g.font = `700 30px ${F}`; g.fillText(linha, 640, 340); g.font = `800 38px ${F}`; g.fillStyle = "#cfe0ff"; g.fillText("E você, o que faria com uma IA?", 640, 420); g.globalAlpha = 1;
  cronobo(1090, 690, .55, t, { olhos: "feliz", pecas: 8, bracoD: -2.6 + Math.sin(t * 9) * .3 }); boneco({ x: 200, y: 700, s: .9, camisa: "#f97316", braco: -2.8 + Math.sin(t * 10) * .25, bracoE: 2.8, pisca: pisca(t) }); confete(t, .9); }

function placaShow(txt, x, y, k, cor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `900 30px ${F}`; const w = g.measureText(txt).width + 50;
  g.fillStyle = "#0f172a"; rr(-w / 2 - 6, -36, w + 12, 72, 18); g.fill(); g.fillStyle = cor || "#facc15"; rr(-w / 2, -30, w, 60, 14); g.fill(); g.fillStyle = CONT; g.textAlign = "center"; g.fillText(txt, 0, 11); g.restore(); }
/* ================= falas (iguais ao roteiro aprovado) ================= */
const F0 = "Quem inventou a inteligência artificial? Parece uma pergunta simples. Mas a resposta vai te surpreender. E hoje à noite, um robô vai atrás dela.",
  F1 = "Meia-noite no Museu da Inteligência Artificial. Na última vitrine, um robô acorda. O nome dele é Cronobô, o robô do tempo. Crono vem do grego e quer dizer tempo, como em cronômetro. E alguém deixou um bilhete no vidro: quem inventou você?",
  F2 = "Ele não sabe. E isso é um problema, porque às oito da manhã o museu abre, e ele volta a ser só uma peça da exposição. Cada sala tem uma porta do tempo, que leva a uma época. O plano: entrar em todas, achar o inventor e perguntar, olho no olho: foi você?",
  F3 = "Primeira parada: Londres, 1843. Charles Babbage tinha projetado a Máquina Analítica, uma calculadora gigante de engrenagens, movida a vapor, que nunca chegou a ser construída. Ada Lovelace estudou essa máquina e escreveu notas que são consideradas o primeiro programa de computador publicado. Programa é uma lista de ordens que a máquina segue, passo a passo.",
  F4 = "Mas Ada fez um alerta: essa máquina não cria nada sozinha. Ela só faz o que a gente sabe mandar. Inventora do Cronobô? Não. Mas ela deu a primeira peça: o programa. E deixou uma dúvida no ar, que só seria enfrentada um século depois.",
  F5 = "1943. Warren McCulloch, que estudava o cérebro, e Walter Pitts, um gênio da lógica, fizeram uma pergunta ousada: e se a gente descrevesse um neurônio com matemática? Assim nasceu o neurônio artificial. Ele recebe sinais e, se a soma passar de um limite, acende. Se não passar, fica apagado. Tudo ou nada: um ou zero.",
  F6 = "1950. Alan Turing, o matemático inglês que ajudou a quebrar códigos secretos na Segunda Guerra, publica um artigo com a pergunta: as máquinas podem pensar? Só que ele achou essa pergunta escorregadia demais. Então trocou a pergunta por um jogo.",
  F7 = "O jogo da imitação, que hoje chamamos de Teste de Turing. Um juiz conversa por escrito com dois participantes escondidos: uma pessoa e uma máquina. Se o juiz não descobrir qual é a máquina, ela passou no teste. Turing até arriscou um palpite: em uns cinquenta anos, depois de cinco minutos de conversa, o juiz acertaria no máximo setenta por cento das vezes.",
  F8 = "E Turing respondeu ao alerta da Ada. Ele chamou aquela ideia de objeção de Lady Lovelace e propôs outro caminho: e se a máquina pudesse aprender?",
  F9 = "Estados Unidos, 1956. Um grupo de cientistas passa o verão na Faculdade de Dartmouth para estudar como fazer máquinas usarem a linguagem, resolverem problemas e melhorarem sozinhas. O convite, escrito no ano anterior por John McCarthy e mais três colegas, trazia um nome novo: Artificial Intelligence. Inteligência artificial. Foi o batismo.",
  F10 = "Ele deu o nome. Mas inventar sozinho? Não. E o Cronobô começa a desconfiar de uma coisa…",
  F11 = "1958. Frank Rosenblatt apresenta o Perceptron, uma das primeiras redes neurais, ou seja, neurônios artificiais ligados entre si. A grande novidade: ele não recebia todas as regras prontas. Aprendia com exemplos. Errou? Ajusta os pesos, que funcionam como botões de volume de cada sinal. Acertou? Mantém. Depois de muitos exemplos, começa a acertar sozinho. Isso tem nome: aprendizado de máquina.",
  F12 = "Mas, de repente… esfria. As promessas tinham sido grandes demais, e os computadores da época eram fracos demais. O dinheiro para as pesquisas sumiu. Isso aconteceu duas vezes: mais ou menos de 1974 a 1980, e de novo no fim dos anos 1980. Os cientistas chamaram esses períodos de invernos da IA.",
  F13 = "Mas nem tudo parou. Nos anos 1970, a britânica Karen Spärck Jones criou uma ideia que os buscadores usam até hoje: na hora de achar um texto, palavra rara vale mais. E, no meio do frio, algumas pessoas continuaram acreditando nas redes neurais, mesmo quando quase ninguém acreditava. Guarde três nomes: Geoffrey Hinton, Yann LeCun e Yoshua Bengio. Eles vão voltar.",
  F14 = "Nova York, 1997. O campeão mundial de xadrez Garry Kasparov enfrenta o Deep Blue, um supercomputador da IBM, ou seja, um computador gigante e muito mais rápido que os comuns, capaz de analisar cerca de 200 milhões de posições por segundo. Detalhe: um ano antes, Kasparov tinha vencido. Mas na revanche… a máquina ganhou. Foi a primeira vez que um campeão mundial perdeu uma disputa inteira para um computador. Só que o Deep Blue só sabia jogar xadrez. Pergunte o nome dele, e ele não responde.",
  F15 = "Século vinte e um. A professora Fei-Fei Li tem uma ideia que muita gente achou exagerada: para a máquina aprender a enxergar, ela precisa de exemplos. Muitos. A equipe dela juntou milhões de imagens, cada uma com o nome do que aparece nela. Era o ImageNet, pronto em 2009. Em 2012, uma rede neural do laboratório de Hinton treinou com essas imagens e deu um salto enorme no desafio de reconhecer o que aparece em cada uma.",
  F16 = "Por que deu certo? Redes com muitas camadas, uma depois da outra. A primeira percebe linhas; a seguinte, formas; outra, olhos e orelhas; e a última diz: é um gato! Isso é o aprendizado profundo, em inglês, deep learning. Hinton, LeCun e Bengio receberam o Prêmio Turing de 2018, chamado de Nobel da computação. O inverno tinha acabado.",
  F17 = "2017. Pesquisadores do Google publicam um artigo com um título curioso: Atenção é tudo de que você precisa. Ele apresenta o Transformer. A ideia: cada palavra presta atenção em todas as outras para entender o sentido. Veja: sentei no banco da praça. Fui ao banco sacar dinheiro. A palavra é a mesma, mas, olhando para praça ou para dinheiro, a máquina entende de qual banco a frase fala.",
  F18 = "No fim de 2022, assistentes de IA que conversam com a gente chegaram ao público. Um deles juntou um milhão de usuários em apenas cinco dias. E, com todas as peças no lugar, o Cronobô finalmente consegue falar.",
  F19 = "E então o Cronobô entende. O programa da Ada. O neurônio de McCulloch e Pitts. A pergunta de Turing. O nome de Dartmouth. Os exemplos de Rosenblatt. A teimosia de quem enfrentou o inverno. Os dados de Fei-Fei Li. A atenção do Transformer. Não existe um inventor da inteligência artificial. Existe uma turma. Gente de vários países e de várias épocas, cada uma colocando uma peça.",
  F20 = "Mas calma. Empolgado, o Cronobô solta: Ada Lovelace inventou o celular em 1843! Opa. Isso é falso. A IA aprende padrões e, às vezes, completa a resposta com algo que parece certo, mas foi inventado. Isso tem nome: alucinação. Ela também pode repetir preconceitos que estavam nos dados. Por isso, a regra é: a IA ajuda, mas quem confere é você, comparando com fontes confiáveis, como faria com uma notícia suspeita.",
  F21 = "Onde eu uso isso? Muito além do chat. Quando o próximo vídeo aparece recomendado para você. Quando o celular desbloqueia com o seu rosto. No tradutor, no corretor do teclado, no filtro que manda o golpe para a caixa de spam e no mapa que desvia do trânsito. A inteligência artificial já está no seu bolso.",
  F22 = "O sol nasce, o museu abre, e o Cronobô volta para a vitrine. Mas agora ele sabe responder o bilhete: quem me inventou? Muita gente. E a próxima peça dessa história ainda não foi colocada. Pode ser a sua.",
  F23 = "E você, o que faria com uma inteligência artificial? Missão cumprida!";

const CENAS = [
 { chip: "", fala: F0, sfx: [[.1, "sino"], [1.2, "sino"], [2.4, "sino"], [em(F0, "surpreender"), "misterio"], [em(F0, "robô"), "zum"]],
   draw(t, D) { const n = Math.min(10, t * 2.2); g.save(); camera(t, [[0, 140, 300, 1.25], [D * .55, 1500, 300, 1.05], [D, 1700, 320, .95]]); museu(t, n, { jx: -260 }); cordoes(t, 700); g.restore();
     g.fillStyle = "rgba(5,8,20,.35)"; g.fillRect(0, 0, W, H); relogio(150, 520, .9, 0, 0); poeira(t, 50); vinheta(.6);
     abertura(t, "⭐ AULA ESPECIAL · MUSEU DA IA", "Quem inventou a IA?", "UMA MÁQUINA", "PODE PENSAR?", 2.2);
     const kt = seg(t, 2.9, 3.4); if (kt > 0 && t < D) { g.save(); g.translate(Math.sin(t * 40) * 2 * cl(1 - (t - 3.4)), 0); g.restore(); } } },
 { chip: "A MEIA-NOITE", fala: F1, sfx: [[.2, "sino"], [em(F1, "acorda"), "zum"], [em(F1, "Cronobô"), "ding"], [em(F1, "bilhete"), "misterio"]],
   draw(t, D) { const ac = em(F1, "acorda"), cr = em(F1, "Cronobô"), gr = em(F1, "grego"), bi = em(F1, "bilhete"), qu = em(F1, "quem");
     g.save(); camera(t, [[0, 3420, 320, .9], [ac, 3560, 330, 1.2], [cr, 3560, 330, 1.1], [bi, 3640, 330, 1.2], [D, 3620, 330, 1.15]]); museu(t, 10, { janela: false });
     vitrine(3560, 470, 1); fichaVitrine(3330, 290, seg(t, ac, ac + .6), t, false); const liga = seg(t, ac, ac + .8); cronobo(3560, 466, .9, t, { olhos: liga < .5 ? "desligado" : t > qu ? "susto" : "normal", pisca: pisca(t), parado: liga < 1, pecas: 0 });
     if (liga > 0 && liga < 1) { g.fillStyle = `rgba(103,232,249,${.5 * (1 - liga)})`; g.beginPath(); g.arc(3560, 180, 140 * liga + 20, 0, 7); g.fill(); }
     if (t > bi) bilhete(3700, 250, .75 * back(seg(t, bi, bi + .4)), "Quem inventou\nvocê?", .08);
     cordoes(t, 690); g.restore(); poeira(t, 40); vinheta(.55);
     if (t > cr && t < bi) { palavra("CRONOBÔ", 930, 200, seg(t, cr, cr + .4), 70); if (t > gr) nomePlaca("CRONO = TEMPO", "do grego chrónos, como em cronômetro", 930, 300, seg(t, gr, gr + .4)); }
     if (t > qu + .6) balao("Eu… não sei!", 470, 330, seg(t, qu + .6, qu + 1)); relogioCena(1, t); } },
 { chip: "A MISSÃO", fala: F2, legenda: F2.replace("às oito da manhã", "às 8h da manhã"), sfx: [[.1, "whoosh"], [em(F2, "oito"), "alerta"], [em(F2, "porta"), "zum"], [em(F2, "foi"), "ding"]],
   draw(t, D) { const oi = em(F2, "oito"), po = em(F2, "porta"), pl = em(F2, "plano"), fo = em(F2, "foi", 0);
     g.save(); camera(t, [[0, 3560, 300, 1.2], [oi, 3420, 300, 1], [po, 2600, 300, .9], [pl, 2700, 300, .75], [D, 2500, 300, .72]]); museu(t, 10, { janela: false });
     cronobo(3480 - cl((t - pl) / (D - pl)) * 700, 470, .85, t, { olhos: t < po ? "triste" : t > fo ? "feliz" : "normal", pisca: pisca(t), bracoD: t > fo ? -2.4 : -.25, pecas: 0 }); cordoes(t, 690); g.restore(); poeira(t, 40); vinheta(.55);
     if (t > oi && t < po) { relogio(330, 300, 1.6 * back(seg(t, oi, oi + .4)), 8, 0); palavra("O MUSEU ABRE ÀS 8H!", 640, 560, seg(t, oi + .2, oi + .6), 54); }
     if (t > po && t < pl) palavra("PORTA DO TEMPO", 640, 150, seg(t, po, po + .4), 60);
     mapaMuseu(640, 150, seg(t, pl, pl + .4), 0, -1); if (t > fo) palavra("FOI VOCÊ?", 640, 330, seg(t, fo, fo + .4), 72); relogioCena(2, t); } },
 { chip: "SALA 1 · LONDRES, 1843", fala: F3, sfx: [[.1, "zum"], [em(F3, "Babbage"), "pop"], [em(F3, "vapor"), "som"], [em(F3, "nunca"), "sumiu"], [em(F3, "Ada"), "ding"], [em(F3, "Programa", 0), "pop"]],
   draw(t, D) { const ba = em(F3, "Babbage"), en = em(F3, "engrenagens"), nu = em(F3, "nunca"), ad = em(F3, "Ada"), pr = em(F3, "primeiro"), pg = em(F3, "Programa", 0);
     if (t < .9) { fundoEscuro(t, "#3b1d0e"); portaTempo(640, 360, 420 * out(cl(t / .9)) + 40, t * 3, "#f59e0b", 1); palavra("1843", 640, 360, seg(t, .2, .6), 110); return; }
     g.save(); camera(t, [[.9, 640, 360, 1], [ba, 520, 330, 1.05], [en, 470, 300, 1.55], [nu, 520, 330, 1.05], [ad, 820, 340, 1.25], [pg, 700, 360, 1]]); salaVitoriana(t);
     maquinaAnalitica(430, 470, .95, t * (t > nu && t < ad ? .15 : 1)); pioneiro(Object.assign({ x: 150, y: 470, s: 1, pisca: pisca(t + .7), braco: -1.3 }, BABB));
     g.fillStyle = "#7c2d12"; rr(760, 360, 260, 20, 6); g.fill(); g.strokeStyle = CONT; g.lineWidth = 4; g.stroke(); g.fillRect(780, 380, 14, 90); g.fillRect(986, 380, 14, 90); // escrivaninha
     g.fillStyle = "#fffbeb"; rr(820, 330, 120, 32, 4); g.fill(); g.stroke(); // papéis
     ada({ x: 900, y: 470, s: 1.05, pisca: pisca(t + .3), braco: t > ad ? -1.0 : -.5, olhar: -1 });
     cronobo(1150, 472, .62, t, { olhos: t > pr ? "susto" : "normal", pisca: pisca(t), pecas: 0 });
     if (t > pg) for (let i = 0; i < 4; i++) cartaoPerfurado(780 + i * 40, 250 - i * 26 - Math.sin(t * 2 + i) * 6, .55, -.2 + i * .1);
     luzQuente(120, 290, 260, .3); luzQuente(1220, 290, 260, .3); g.restore(); poeira(t, 35, "#fcd34d"); vinheta(.65);
     if (t > ba && t < ad) { nomePlaca("Charles Babbage", "projetou a máquina", 300, 170, seg(t, ba, ba + .4)); }
     if (t > en && t < nu + 1.4) etiqueta("ENGRENAGENS + VAPOR", 640, 120, 520, 220, seg(t, en, en + .4));
     if (t > nu && t < ad) palavra("NUNCA FOI CONSTRUÍDA", 640, 520, seg(t, nu, nu + .4), 50);
     if (t > ad && t < pg) nomePlaca("Ada Lovelace", "escreveu as notas, 1843", 820, 150, seg(t, ad, ad + .4));
     if (t > pr && t < pg) palavra("1º PROGRAMA PUBLICADO", 640, 500, seg(t, pr, pr + .4), 50);
     if (t > pg) { palavra("PROGRAMA", 640, 130, seg(t, pg, pg + .4), 68); etiqueta("LISTA DE ORDENS, PASSO A PASSO", 640, 520, 820, 330, seg(t, pg + .3, pg + .7)); }
     relogioCena(3, t); } },
 { chip: "O ALERTA DE ADA", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "alerta"), "alerta"], [em(F4, "Não", 0), "sumiu"], [em(F4, "peça"), "ding"], [em(F4, "dúvida"), "misterio"]],
   draw(t, D) { const al = em(F4, "alerta"), ma = em(F4, "mandar"), na = em(F4, "Não", 0), pe = em(F4, "peça"), du = em(F4, "dúvida");
     g.save(); camera(t, [[0, 820, 340, 1.2], [na, 960, 330, 1.3], [pe, 900, 340, 1.05], [du, 880, 330, 1]]); salaVitoriana(t); maquinaAnalitica(430, 470, .95, t);
     ada({ x: 820, y: 470, s: 1.05, pisca: pisca(t + .3), braco: t > al && t < pe ? -2.4 : t > pe ? -1.2 : -.4, boca: t > al && t < ma ? "o" : "", olhar: 1 });
     const temP = t > pe + 1.05; cronobo(1060, 472, .7, t, { olhos: t > na && t < pe ? "triste" : t > pe ? "feliz" : "normal", pisca: pisca(t), pecas: temP ? 1 : 0, brilho: [0, seg(t, pe + 1.05, pe + 1.8)], bracoE: t > pe ? .9 : .25 });
     if (t > pe && !temP) cartaoPerfurado(860, 330, .7, Math.sin(t * 3) * .2);
     ganhaPeca(t, 0, pe, [860, 1060], [330, 340]); luzQuente(1220, 290, 260, .3); g.restore(); poeira(t, 35, "#fcd34d"); vinheta(.65);
     if (t > al && t < na) { balao("Ela só faz o que mandamos.", 560, 170, seg(t, al, al + .4)); palavra("NÃO CRIA NADA SOZINHA", 640, 520, seg(t, al + .5, al + .9), 48); }
     if (t > na && t < pe) balao("Foi você que me inventou?", 860, 150, seg(t, na - .6, na - .2));
     if (t > du) palavra("A DÚVIDA FICOU NO AR…", 560, 120, seg(t, du, du + .4), 52); relogioCena(4, t); } },
 { chip: "SALA 2 · 1943", fala: F5, legenda: F5.replace("um ou zero", "1 ou 0"), sfx: [[.1, "zum"], [em(F5, "McCulloch"), "pop"], [em(F5, "Pitts"), "pop"], [em(F5, "neurônio", 1), "ding"], [em(F5, "acende"), "ding"], [em(F5, "apagado"), "desliga"], [em(F5, "Tudo"), "pop"]],
   draw(t, D) { if (entradaPorta(t, "1943", "#22c55e", "#052e16")) { telaLista(640, 760, 0, [], 0); return; }
     const mc = em(F5, "McCulloch"), pi = em(F5, "Pitts"), ma = em(F5, "matemática"), na = em(F5, "nasceu"), ac = em(F5, "acende"), se = em(F5, "Se", 1), tu = em(F5, "Tudo"), fim = D * .86;
     g.save(); camera(t, [[.9, 640, 360, 1], [na, 700, 330, 1.05], [ac, 760, 320, 1.15], [tu, 640, 340, 1]]); labEscuro(t);
     if (t < na) { neuronioBio(380, 260, 1, t, 1); pioneiro({ x: 880, y: 470, s: .95, pele: "#f1c7a0", cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c", gravata: "#991b1b", braco: -1.2, pisca: pisca(t) });
       pioneiro({ x: 1060, y: 470, s: .85, pele: "#f1c7a0", cab: "#57534e", estilo: "curto", roupa: "camisa", cor: "#e2e8f0", calca: "#475569", braco: -.6, pisca: pisca(t + .5) }); }
     else { const caso2 = t > se, ent = caso2 ? [1, 0, 0] : [1, 1, 0]; neuronioArt(700, 250, t, ent, 2, caso2 ? seg(t, se, se + 1.6) : seg(t, na + .6, ac + .4)); }
     const temP = t > fim + 1.05; cronobo(170, 472, .55, t, { pecas: temP ? 2 : 1, brilho: [1, seg(t, fim + 1.05, fim + 1.7)], olhos: t > ac && t < se ? "susto" : "normal", pisca: pisca(t) }); if (temP) faisca(170, 472 - 330 * .55, t, 1);
     if (t < 2.2) telaLista(170, 472, .55, ["ANDAR", "ENTRAR NA PORTA"], seg(t, .9, 1.8)); ganhaPeca(t, 1, fim, [700, 170], [250, 380], [430, 110]); g.restore();
     if (t > mc && t < na) { nomePlaca("Warren McCulloch", "estudava o cérebro", 880, 150, seg(t, mc, mc + .4)); if (t > pi) nomePlaca("Walter Pitts", "gênio da lógica", 1080, 230, seg(t, pi, pi + .4)); if (t > ma) palavra("NEURÔNIO + MATEMÁTICA", 460, 560, seg(t, ma, ma + .4), 44); }
     if (t > na && t < ac) palavra("NEURÔNIO ARTIFICIAL", 640, 520, seg(t, na, na + .4), 52);
     if (t > tu) palavra("TUDO OU NADA: 1 OU 0", 640, 540, seg(t, tu, tu + .4), 52); relogioCena(5, t); } },
 { chip: "SALA 3 · 1950", fala: F6, legenda: F6, sfx: [[.1, "zum"], [em(F6, "Turing"), "pop"], [em(F6, "códigos"), "tec"], [em(F6, "pensar"), "misterio"], [em(F6, "jogo"), "festa"]],
   draw(t, D) { if (entradaPorta(t, "1950", "#3b82f6", "#172554")) return; const tu = em(F6, "Turing"), co = em(F6, "códigos"), pe = em(F6, "pensar"), es = em(F6, "escorregadia"), jo = em(F6, "jogo");
     g.save(); camera(t, [[.9, 640, 360, 1], [tu, 620, 330, 1.15], [co, 540, 300, 1.35], [pe, 640, 330, 1.05], [jo, 640, 360, 1]]); escritorioIngles(t); maquinaEscrever(540, 370, 1);
     pioneiro(Object.assign({ x: 700, y: 470, s: 1.05, pisca: pisca(t), braco: t > jo ? -2.4 : -.8, boca: t > jo ? "riso" : "", olhar: -1 }, TURING)); cronobo(1020, 472, .6, t, { pecas: 2, olhos: t > es && t < jo ? "susto" : "normal", pisca: pisca(t + .3) });
     if (t > co && t < pe) { const kk = seg(t, co, co + 1.5), msg = "SEGREDO", emb = "XKQBWZM"; g.fillStyle = "#fffbeb"; g.strokeStyle = CONT; g.lineWidth = 3; rr(440, 200, 200, 60, 6); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `800 28px ${F}`; g.textAlign = "center"; g.fillText(msg.split("").map((c2, i) => i < kk * 7 ? c2 : emb[i]).join(" "), 540, 240); }
     g.restore(); if (t > tu && t < co + .5) nomePlaca("Alan Turing", "matemático inglês", 760, 140, seg(t, tu, tu + .4));
     if (t > co && t < pe) etiqueta("QUEBROU CÓDIGOS NA GUERRA", 330, 120, 470, 200, seg(t, co + .3, co + .7));
     if (t > pe && t < jo) { palavra("AS MÁQUINAS PODEM PENSAR?", 640, 150, seg(t, pe, pe + .4), 54); if (t > es) { g.save(); g.globalAlpha = seg(t, es, es + .4); g.fillStyle = "rgba(10,16,36,.85)"; rr(400, 186, 480, 54, 14); g.fill(); g.fillStyle = "#fca5a5"; g.font = `900 34px ${F}`; g.textAlign = "center"; g.fillText("ESCORREGADIA DEMAIS…", 640, 225); g.restore(); } }
     if (t > jo) palavra("🎲 VAMOS JOGAR UM JOGO!", 640, 150, seg(t, jo, jo + .4), 58); relogioCena(6, t); } },
 { chip: "O JOGO DA IMITAÇÃO", fala: F7, legenda: F7.replace("cinquenta anos", "50 anos").replace("cinco minutos", "5 minutos").replace("setenta por cento", "70%"), sfx: [[.1, "whoosh"], [em(F7, "juiz"), "pop"], [em(F7, "pessoa"), "pop"], [em(F7, "máquina"), "pop"], [em(F7, "passou"), "ding"], [em(F7, "cinquenta"), "pop"], [em(F7, "setenta"), "ding"]],
   draw(t, D) { const ju = em(F7, "juiz"), pe = em(F7, "pessoa"), ma = em(F7, "máquina"), se = em(F7, "Se"), pa = em(F7, "passou"), pl = em(F7, "palpite"), ci = em(F7, "cinquenta"), fim = pa + .3;
     g.save(); camera(t, [[0, 640, 360, 1], [ju, 400, 330, 1.15], [pe, 860, 330, 1.1], [pa, 640, 360, 1], [pl, 640, 340, .95]]); g.fillStyle = "#1e293b"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#334155"; g.fillRect(-600, 470, 2500, 600);
     g.fillStyle = "#475569"; g.fillRect(590, 60, 30, 410); // parede do meio
     g.fillStyle = "#713f12"; rr(150, 360, 340, 20, 6); g.fill(); boneco({ x: 260, y: 470, s: .95, camisa: "#a855f7", braco: -1.2, pisca: pisca(t), boca: t > pa ? "o" : "" }); maquinaEscrever(400, 350, .8);
     portaFechada(780, 470, "A", seg(t, pe, pe + .6), "pessoa", t); portaFechada(1020, 470, "B", seg(t, ma, ma + .6), "maquina", t);
     ["Você gosta de futebol?", "Qual é a sua cor favorita?", "Quanto é 2 + 2?"].forEach((q, i) => { const t0 = ju + .8 + i * 1.4; bilheteVoa(400, 330, i % 2 ? 1020 : 780, 400, seg(t, t0, t0 + 1.1), q.length > 16 ? q.slice(0, 14) + "…" : q); });
     const temP = t > fim + 1.05; cronobo(1200, 472, .5, t, { pecas: temP ? 3 : 2, brilho: [2, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t) }); ganhaPeca(t, 2, fim, [640, 1200], [200, 380]); g.restore();
     if (t > ju && t < pe) nomePlaca("JUIZ", "conversa só por escrito", 260, 150, seg(t, ju, ju + .4));
     if (t > pe) { etiqueta("PESSOA", 780, 110, 780, 180, seg(t, pe, pe + .4)); } if (t > ma) etiqueta("MÁQUINA", 1020, 110, 1020, 180, seg(t, ma, ma + .4));
     if (t > pa && t < pl) palavra("ENGANOU O JUIZ = PASSOU!", 640, 560, seg(t, pa, pa + .4), 46);
     if (t > ci) { g.fillStyle = "rgba(10,16,36,.85)"; rr(240, 470, 800, 110, 20); g.fill(); [["50", "anos"], ["5", "minutos"], ["70%", "de acerto, no máximo"]].forEach(([n, l], i) => { const kk = seg(t, ci + i * 1, ci + i * 1 + .4); if (kk <= 0) return; g.fillStyle = AMAR; g.font = `900 46px ${F}`; g.textAlign = "center"; g.fillText(n, 380 + i * 260, 530); g.fillStyle = "#fff"; g.font = `700 18px ${F}`; g.fillText(l, 380 + i * 260, 562); }); }
     if (t < ju) palavra("TESTE DE TURING", 640, 300, seg(t, .2, .6), 72); relogioCena(7, t); } },
 { chip: "ADA × TURING", fala: F8, sfx: [[.1, "whoosh"], [em(F8, "objeção"), "alerta"], [em(F8, "aprender"), "festa"]],
   draw(t, D) { const ob = em(F8, "objeção"), ap = em(F8, "aprender"); g.fillStyle = "#78350f"; g.fillRect(0, 0, 640, 720); g.fillStyle = "#3f3f46"; g.fillRect(640, 0, 640, 720);
     luzQuente(320, 300, 300, .25); luzQuente(960, 300, 300, .15); ada({ x: 320, y: 560, s: 1.2, pisca: pisca(t), braco: -2.2 }); pioneiro(Object.assign({ x: 960, y: 560, s: 1.2, pisca: pisca(t + .4), braco: t > ap ? -2.6 : -1.2, boca: t > ap ? "riso" : "" }, TURING));
     g.fillStyle = "#fde68a"; g.font = `900 30px ${F}`; g.textAlign = "center"; g.fillText("1843", 120, 250); g.fillStyle = "#bfdbfe"; g.fillText("1950", 1160, 250);
     const v = back(seg(t, .3, .7)); g.save(); g.translate(640, 330); g.scale(v, v); g.fillStyle = "#dc2626"; g.beginPath(); g.arc(0, 0, 56, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#fff"; g.font = `900 44px ${F}`; g.textBaseline = "middle"; g.fillText("VS", 0, 2); g.restore(); g.textBaseline = "alphabetic";
     balao("Ela não cria nada.", 340, 300, seg(t, .6, 1)); if (t > ob) palavra("OBJEÇÃO DE LADY LOVELACE", 640, 620 - 60, seg(t, ob, ob + .4), 40); if (t > ap) { balao("E se ela APRENDER?", 960, 300, seg(t, ap - .4, ap)); palavra("MÁQUINAS QUE APRENDEM", 640, 160, seg(t, ap, ap + .4), 52); } relogioCena(8, t); } },
 { chip: "SALA 4 · DARTMOUTH, 1956", fala: F9, legenda: F9.replace("mais três colegas", "mais 3 colegas"), sfx: [[.1, "zum"], [em(F9, "verão"), "pop"], [em(F9, "linguagem"), "pop"], [em(F9, "problemas"), "pop"], [em(F9, "melhorarem"), "pop"], [em(F9, "convite"), "foto"], [em(F9, "Artificial"), "festa"], [em(F9, "batismo"), "ding"]],
   draw(t, D) { if (entradaPorta(t, "1956", "#a855f7", "#3b0764")) return; const ve = em(F9, "verão"), li = em(F9, "linguagem"), pr = em(F9, "problemas"), me = em(F9, "melhorarem"), co = em(F9, "convite"), ar = em(F9, "Artificial"), ba = em(F9, "batismo"), dentro = co - .3;
     g.save(); if (t < dentro) { camera(t, [[.9, 640, 300, .9], [ve, 640, 260, 1.05], [dentro, 640, 240, 1.5]]); campusVerao(t); [380, 520, 760, 900].forEach((x, i) => boneco({ x, y: 470, s: .7, camisa: ["#1e293b", "#334155", "#475569", "#0f172a"][i], pisca: pisca(t + i), braco: -.4 + Math.sin(t * 3 + i) * .2 })); cronobo(1120, 470, .5, t, { pecas: 3, pisca: pisca(t) }); }
     else { camera(t, [[dentro, 640, 300, 1.2], [ar, 640, 260, 1.05], [ba, 640, 330, 1]]); salaAula50(t); const kk = seg(t, ar - .2, ar + 1.6), txt = "ARTIFICIAL INTELLIGENCE"; g.fillStyle = "#f8fafc"; g.font = `700 50px ${F}`; g.textAlign = "center"; g.fillText(txt.slice(0, Math.floor(kk * txt.length)), 640, 170);
       if (t > ar + 1.2) { g.fillStyle = "#fde68a"; g.font = `700 36px ${F}`; g.fillText("= INTELIGÊNCIA ARTIFICIAL", 640, 240); }
       pioneiro(Object.assign({ x: 640 + 240 * (1 - seg(t, dentro, dentro + 1)), y: 470, s: 1, pisca: pisca(t), braco: t > ar && t < ba ? -2.7 : -.5 }, MCCARTHY)); [260, 380, 900].forEach((x, i) => boneco({ x, y: 470, s: .85, camisa: ["#334155", "#7c2d12", "#1e3a8a"][i], pisca: pisca(t + i * .6), braco: t > ba ? -2.6 : -.4 }));
       g.fillStyle = "#fffbeb"; g.strokeStyle = CONT; g.lineWidth = 3; rr(1020, 340, 130, 90, 4); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `800 15px ${F}`; g.fillText("CONVITE", 1085, 370); g.font = `700 14px ${F}`; g.fillText("31/08/1955", 1085, 396);
       const temP = t > ba + 1.05; cronobo(1180, 472, .5, t, { pecas: temP ? 4 : 3, brilho: [3, seg(t, ba + 1.05, ba + 1.7)], olhos: t > ar ? "feliz" : "normal", pisca: pisca(t) }); ganhaPeca(t, 3, ba, [640, 1180], [200, 380]); }
     g.restore();
     if (t > li && t < co) [["🗣️", "usar a linguagem", li], ["🧩", "resolver problemas", pr], ["📈", "melhorar sozinhas", me]].forEach(([e, l, t0], i) => { const kk = seg(t, t0, t0 + .4); if (kk <= 0) return; g.save(); g.globalAlpha = kk; g.fillStyle = "rgba(10,16,36,.8)"; rr(150 + i * 340, 100, 300, 80, 18); g.fill(); emo(e, 200 + i * 340, 140, 40); g.fillStyle = "#fff"; g.font = `800 22px ${F}`; g.textAlign = "left"; g.fillText(l, 236 + i * 340, 148); g.restore(); });
     if (t > co && t < ar) nomePlaca("John McCarthy", "e mais 3 colegas", 640, 520, seg(t, co, co + .4)); if (t > ba) palavra("O BATISMO!", 640, 560, seg(t, ba, ba + .4), 60); relogioCena(9, t); } },
 { chip: "UMA DESCONFIANÇA", fala: F10, sfx: [[.1, "whoosh"], [em(F10, "Não"), "sumiu"], [em(F10, "desconfiar"), "misterio"]],
   draw(t, D) { const na = em(F10, "Não"), de = em(F10, "desconfiar"); g.save(); camera(t, [[0, 640, 330, 1], [na, 700, 300, 1.2], [de, 760, 250, 1.7]]); salaAula50(t);
     pioneiro(Object.assign({ x: 420, y: 470, s: 1, pisca: pisca(t), braco: t > na ? -1.6 : -.5 }, MCCARTHY)); [200, 300].forEach((x, i) => boneco({ x, y: 470, s: .85, camisa: ["#334155", "#7c2d12"][i], pisca: pisca(t + i) }));
     cronobo(760, 472, .75, t, { pecas: 4, olhos: t > de ? "susto" : "normal", bracoD: t > na ? -2.9 : -.25, pisca: pisca(t) }); g.restore();
     if (t > na && t < de) balao("Eu só dei o nome!", 420, 200, seg(t, na - .3, na + .1)); if (t > de) { palavra("4 PEÇAS… 4 PESSOAS…", 640, 140, seg(t, de, de + .4), 54); palavra("?", 1050, 300, seg(t, de + .3, de + .7), 140); } vinheta(.5 + .3 * seg(t, de, de + 1)); relogioCena(10, t); } },
 { chip: "SALA 5 · O PERCEPTRON, 1958", fala: F11, sfx: [[.1, "zum"], [em(F11, "Perceptron"), "pop"], [em(F11, "exemplos"), "pop"], [em(F11, "Errou"), "alerta"], [em(F11, "pesos"), "tec"], [em(F11, "Acertou"), "ding"], [em(F11, "sozinho"), "festa"], [em(F11, "aprendizado"), "ding"]],
   draw(t, D) { if (entradaPorta(t, "1958", "#ec4899", "#500724")) return; const pc = em(F11, "Perceptron"), li = em(F11, "ligados"), ex = em(F11, "exemplos"), er = em(F11, "Errou"), pe = em(F11, "pesos"), ac = em(F11, "Acertou"), so = em(F11, "sozinho"), ap = em(F11, "aprendizado"), fim = D * .88;
     g.save(); camera(t, [[.9, 640, 360, 1], [er, 700, 330, 1.12], [pe, 600, 380, 1.35], [ac, 700, 340, 1.1], [ap, 640, 360, 1]]); labPerceptron(t);
     const ang = t > pe ? Math.sin(t * 4) * .8 * cl(1 - (t - pe) / 2) + (t > pe + 1.5 ? 1 : 0) : 0; botaoPeso(620, 420, ang - .4, "PESO 1"); botaoPeso(770, 420, -ang + .6, "PESO 2"); botaoPeso(920, 420, ang * .5, "PESO 3");
     g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 4; rr(300, 260, 100, 70, 10); g.fill(); g.stroke(); g.fillStyle = "#0f172a"; g.beginPath(); g.arc(350, 295, 24, 0, 7); g.fill(); g.fillStyle = "#38bdf8"; g.beginPath(); g.arc(350, 295, 10, 0, 7); g.fill(); g.fillStyle = "#475569"; g.fillRect(344, 330, 12, 140); // câmera-olho
     const ex1 = t > ex && t < ac, forma = ex1 ? "▲" : "●"; if (t > ex) cartaoExemplo(200, 290, forma, seg(t, ex, ex + .4));
     if (t > er && t < ac) { xVermelho(1020, 220, 40, seg(t, er, er + .3)); rotulo("disse ●, era ▲", 1000, 300, "#fca5a5", 1); } if (t > ac) { visto(1080, 220, 44, seg(t, ac, ac + .3)); if (t > so) [0, 1, 2, 3, 4].forEach(i => visto(980 + i * 50, 300, 20, seg(t, so + i * .2, so + i * .2 + .3))); }
     pioneiro(Object.assign({ x: 140, y: 470, s: .95, pisca: pisca(t), braco: -1.2 }, ROSEN)); const temP = t > fim + 1.05; cronobo(1180, 472, .5, t, { pecas: temP ? 5 : 4, brilho: [4, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t), olhos: t > so ? "feliz" : "normal" }); ganhaPeca(t, 4, fim, [770, 1180], [200, 380]); g.restore();
     if (t > pc && t < ex) { nomePlaca("Frank Rosenblatt", "apresentou o Perceptron", 300, 150, seg(t, pc, pc + .4)); if (t > li) etiqueta("NEURÔNIOS LIGADOS = REDE NEURAL", 860, 100, 760, 200, seg(t, li, li + .4)); }
     if (t > ex && t < er) palavra("APRENDE COM EXEMPLOS", 640, 120, seg(t, ex, ex + .4), 52); if (t > pe && t < ac) etiqueta("PESOS = BOTÕES DE VOLUME", 770, 560, 770, 470, seg(t, pe, pe + .4));
     if (t > ap) palavra("APRENDIZADO DE MÁQUINA", 640, 120, seg(t, ap, ap + .4), 54); relogioCena(11, t); } },
 { chip: "SALA 6 · O INVERNO", fala: F12, legenda: F12.replace("duas vezes", "2 vezes"), sfx: [[.1, "desliga"], [em(F12, "esfria"), "misterio"], [em(F12, "dinheiro"), "sumiu"], [em(F12, "duas"), "pop"], [em(F12, "invernos"), "desliga"]],
   draw(t, D) { const es = em(F12, "esfria"), di = em(F12, "dinheiro"), du = em(F12, "duas"), fi = em(F12, "fim"), inv = em(F12, "invernos"), luz = 10 - 10 * seg(t, es, di + 1);
     g.save(); camera(t, [[0, 1500, 300, .85], [es, 1600, 300, 1], [di, 1700, 330, 1.2], [inv, 1600, 300, .95]]); museu(t, luz, { janela: false, placas: t < es }); g.fillStyle = `rgba(147,197,253,${.25 * seg(t, es, es + 2)})`; g.fillRect(-1400, -600, 5200, 1900);
     g.fillStyle = "#f8fafc"; g.globalAlpha = seg(t, es, es + 3); g.fillRect(-1400, 456, 5200, 30); g.globalAlpha = 1;
     cronobo(1700, 472, .8, t, { pecas: 5, frio: seg(t, es + 1, di + 2), olhos: t > di ? "triste" : "susto", parado: t > di, pisca: pisca(t) });
     if (t > di) for (let i = 0; i < 8; i++) { const k = ((t - di) * .6 + i / 8) % 1; emo("💲", 1820 + i * 40 + k * 400, 330 - k * 330, 40); }
     g.fillStyle = "#0f172a"; rr(1790, 180, 80, 40, 8); g.fill(); g.fillStyle = (t % .8) < .4 ? "#ef4444" : "#7f1d1d"; rr(1796, 186, 14, 28, 4); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3; rr(1790, 180, 80, 40, 8); g.stroke(); g.fillStyle = "#fff"; g.font = `800 16px ${F}`; g.textAlign = "left"; g.fillText("10%", 1818, 206);
     cordoes(t, 690); g.restore(); neve(t, 30 + 90 * seg(t, es, es + 2)); vinheta(.6);
     if (t > du && t < inv) { g.fillStyle = "rgba(10,16,36,.85)"; rr(40, 150, 440, 120, 20); g.fill(); g.fillStyle = AMAR; g.font = `900 32px ${F}`; g.textAlign = "center"; g.fillText("❄️ 1974 a 1980", 260, 198); if (t > fi) { g.fillStyle = "#bfdbfe"; g.fillText("❄️ fim dos anos 1980", 260, 246); } }
     if (t > inv) palavra("INVERNOS DA IA", 640, 180, seg(t, inv, inv + .4), 74); relogioCena(12, t); } },
 { chip: "QUEM NÃO DESISTIU", fala: F13, legenda: F13.replace("três nomes", "3 nomes"), sfx: [[.1, "whoosh"], [em(F13, "Karen"), "pop"], [em(F13, "rara"), "ding"], [em(F13, "continuaram"), "som"], [em(F13, "Hinton"), "pop"], [em(F13, "LeCun"), "pop"], [em(F13, "Bengio"), "pop"], [em(F13, "voltar"), "misterio"]],
   draw(t, D) { const ka = em(F13, "Karen"), ra = em(F13, "rara"), fr = em(F13, "frio"), hi = em(F13, "Hinton"), le = em(F13, "LeCun"), be = em(F13, "Bengio"), vo = em(F13, "voltar");
     g.save(); camera(t, [[0, 400, 330, 1.15], [ra, 420, 300, 1.3], [fr, 800, 330, .95], [hi, 860, 330, 1.05], [vo, 760, 330, .95]]); g.fillStyle = "#0b1226"; g.fillRect(-600, -400, 2600, 1500); g.fillStyle = "#e2e8f0"; g.fillRect(-600, 470, 2600, 600);
     lampiao(300, 300, t); pioneiro({ x: 300, y: 470, s: 1, pele: "#f1c7a0", cab: "#57534e", estilo: "curto", roupa: "terno", cor: "#334155", gravata: false, pisca: pisca(t), braco: -1.4 });
     if (t > ka && t < fr + 1) { g.fillStyle = "#fffbeb"; g.strokeStyle = CONT; g.lineWidth = 4; rr(400, 160, 300, 180, 8); g.fill(); g.stroke(); const pals = ["o", "de", "a", "que", "o", "e", "de"]; pals.forEach((p, i) => { g.fillStyle = "#94a3b8"; g.font = `600 20px ${F}`; g.textAlign = "left"; g.fillText(p, 430 + (i % 4) * 66, 205 + Math.floor(i / 4) * 46); }); g.fillStyle = t > ra ? "#b45309" : "#94a3b8"; g.font = `${t > ra ? 900 : 600} ${t > ra ? 30 : 20}px ${F}`; g.fillText("algoritmo", 430, 310); if (t > ra) lupa(620, 260, .9); }
     [[800, hi, "#e5e7eb", "lisoLado", false], [1000, le, "#1c1917", "curto", true], [1200, be, "#d6d3d1", "ondulado", false]].forEach(([x, t0, cab, est, ocu], i) => { if (t < fr) return; lampiao(x, 300, t); pioneiro({ x, y: 470, s: .9, pele: "#f1c7a0", cab, estilo: est, oculos: ocu, roupa: "camisa", cor: ["#1e3a8a", "#0f766e", "#7c2d12"][i], calca: "#334155", pisca: pisca(t + i), braco: -1 }); });
     cronobo(120, 472, .55, t, { pecas: 5, frio: 1 - seg(t, fr, vo), olhos: t > vo ? "feliz" : "normal", pisca: pisca(t) }); g.restore(); neve(t, 40); vinheta(.55);
     if (t > ka && t < fr) { nomePlaca("Karen Spärck Jones", "britânica, anos 1970", 260, 110, seg(t, ka, ka + .4)); if (t > ra) palavra("PALAVRA RARA VALE MAIS", 640, 560, seg(t, ra, ra + .4), 46); }
     [["Geoffrey Hinton", hi, 640], ["Yann LeCun", le, 860], ["Yoshua Bengio", be, 1080]].forEach(([n, t0, x]) => { if (t > t0) nomePlaca(n, "", x, 120 + (x === 860 ? 50 : 0), seg(t, t0, t0 + .4)); }); relogioCena(13, t); } },
 { chip: "SALA 7 · NOVA YORK, 1997", fala: F14, legenda: F14.replace("um ano antes", "1 ano antes"), sfx: [[.1, "zum"], [em(F14, "Kasparov"), "pop"], [em(F14, "Deep"), "som"], [em(F14, "milhões"), "tec"], [em(F14, "vencido"), "ding"], [em(F14, "revanche"), "misterio"], [em(F14, "ganhou"), "festa"], [em(F14, "nome"), "pop"], [em(F14, "responde"), "sumiu"]],
   draw(t, D) { if (entradaPorta(t, "1997", "#ef4444", "#450a0a")) return; const ka = em(F14, "Kasparov"), de = em(F14, "Deep"), su = em(F14, "supercomputador"), mi = em(F14, "milhões"), ve = em(F14, "vencido"), re = em(F14, "revanche"), ga = em(F14, "ganhou"), pr = em(F14, "primeira"), so = em(F14, "só", 0), no = em(F14, "nome"), rs = em(F14, "responde"), fim = D * .9;
     g.save(); camera(t, [[.9, 640, 360, .95], [ka, 420, 330, 1.2], [de, 900, 300, 1.15], [ve, 640, 360, 1], [ga, 640, 330, 1.1], [no, 820, 330, 1.15], [rs, 760, 340, 1]]);
     g.fillStyle = "#0b0a24"; g.fillRect(-600, -400, 2500, 1500); for (let i = 0; i < 2; i++) { const a = Math.sin(t * 1.2 + i * 2) * .3; g.save(); g.translate(300 + i * 680, -60); g.rotate(a); const lg = g.createLinearGradient(0, 0, 0, 600); lg.addColorStop(0, "rgba(255,240,180,.3)"); lg.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(200, 600); g.lineTo(-200, 600); g.fill(); g.restore(); }
     g.fillStyle = "#312e81"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#1e1b4b"; rr(380, 330, 480, 30, 6); g.fill(); tabuleiroXadrez(460, 290, 40); emo("♚", 520, 300, 34); emo("♞", 700, 300, 34);
     pioneiro(Object.assign({ x: 330, y: 470, s: 1.05, pisca: pisca(t), braco: -1.5, boca: t > ga && t < no ? "o" : "", bracoE: t > ga && t < no ? 2.6 : .2 }, KASPAROV)); armarioDB(960, 470, t, 0); armarioDB(1090, 470, t, 1);
     const temP = t > fim + 1.05; cronobo(1190, 472, .5, t, { pecas: temP ? 6 : 5, brilho: [5, seg(t, fim + 1.05, fim + 1.7)], olhos: t > rs && t < fim ? "triste" : "normal", pisca: pisca(t) }); ganhaPeca(t, 5, fim, [610, 1190], [270, 380], [930, 560]); g.restore();
     if (t > ka && t < de) nomePlaca("Garry Kasparov", "campeão mundial de xadrez", 400, 140, seg(t, ka, ka + .4)); if (t > de && t < mi) { nomePlaca("Deep Blue", "supercomputador da IBM", 960, 140, seg(t, de, de + .4)); if (t > su) etiqueta("COMPUTADOR GIGANTE E RAPIDÍSSIMO", 900, 560, 980, 420, seg(t, su, su + .4)); }
     if (t > mi && t < ve) { const n = Math.floor(200 * seg(t, mi, mi + 1.5)); palavra(`${n} MILHÕES DE POSIÇÕES/SEGUNDO`, 640, 140, seg(t, mi, mi + .4), 42); }
     if (t > ve && t < no) { g.fillStyle = "rgba(10,16,36,.88)"; rr(300, 100, 680, 150, 20); g.fill(); g.textAlign = "center"; g.font = `900 34px ${F}`; g.fillStyle = "#fff"; g.fillText("1996 · Kasparov 4 × 2", 640, 160); if (t > re) { g.fillStyle = AMAR; g.fillText(t > ga ? "1997 · Deep Blue 3½ × 2½" : "1997 · revanche…", 640, 214); } }
     if (t > pr && t < so) palavra("1º CAMPEÃO A PERDER PARA UM COMPUTADOR", 640, 560, seg(t, pr, pr + .4), 34);
     if (t > no) { balao("Qual é o seu nome?", 1120, 220, seg(t, no - .3, no + .1)); if (t > rs) { balao("…", 1000, 330, seg(t, rs, rs + .3)); etiqueta("SÓ SABIA JOGAR XADREZ", 760, 560, 990, 420, seg(t, rs, rs + .4)); } } relogioCena(14, t); } },
 { chip: "SALA 8 · OS DADOS", fala: F15, legenda: F15.replace("Século vinte e um", "Século 21"), sfx: [[.1, "zum"], [em(F15, "Fei-Fei"), "pop"], [em(F15, "Muitos"), "pop"], [em(F15, "milhões"), "whoosh"], [em(F15, "ImageNet"), "ding"], [em(F15, "salto"), "festa"]],
   draw(t, D) { if (entradaPorta(t, "SÉC. 21", "#06b6d4", "#083344")) return; const fe = em(F15, "Fei-Fei"), ex = em(F15, "exemplos"), mu = em(F15, "Muitos"), mi = em(F15, "milhões"), im = em(F15, "ImageNet"), d12 = em(F15, "2012"), sa = em(F15, "salto");
     const z = t < mu ? 1.1 : lerp(1.1, .22, io2(seg(t, mu, im))); g.save(); camera(t, [[.9, 640, 360, 1]]); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#083344"; g.fillRect(0, 0, W, H);
     MURAL_ROT = t < mi; g.save(); g.translate(640, 330); g.scale(z, z); g.translate(-640, -330); muralFotos(640 - 30 * 120 / 2 + 60, 330 - 18 * 120 / 2 + 60, 30, 18, 120, t); g.restore();
     if (t < mi) { pioneiro(Object.assign({ x: 320, y: 640, s: 1.15, pisca: pisca(t), braco: -1.5 }, FEIFEI)); } cronobo(1150, 680, .55, t, { pecas: 6, olhos: t > mi ? "susto" : "normal", pisca: pisca(t) }); g.restore();
     if (t > fe && t < mi) { nomePlaca("Fei-Fei Li", "professora e pesquisadora", 320, 160, seg(t, fe, fe + .4)); if (t > ex) palavra("EXEMPLOS. MUITOS!", 760, 560, seg(t, mu - .3, mu), 50); }
     if (t > mi && t < d12) { palavra("MILHÕES DE IMAGENS COM NOME", 640, 150, seg(t, mi, mi + .4), 46); if (t > im) palavra("IMAGENET · 2009", 640, 540, seg(t, im, im + .4), 60); }
     if (t > d12) { g.fillStyle = "rgba(10,16,36,.86)"; rr(240, 160, 800, 340, 24); g.fill(); g.fillStyle = "#fff"; g.font = `800 26px ${F}`; g.textAlign = "center"; g.fillText("Desafio: reconhecer o que aparece em cada imagem", 640, 210);
       [.25, .3, .33, .9].forEach((h, i) => { const kk = i < 3 ? 1 : seg(t, sa, sa + .8), hh = 220 * h * kk; g.fillStyle = i === 3 ? "#22c55e" : "#64748b"; rr(400 + i * 130, 460 - hh, 90, hh, 8); g.fill(); g.fillStyle = "#e2e8f0"; g.font = `700 18px ${F}`; g.fillText(i === 3 ? "2012" : "antes", 445 + i * 130, 488); });
       if (t > sa) { emo("🏆", 960, 300, 70); palavra("UM SALTO ENORME!", 640, 560, seg(t, sa, sa + .4), 50); } } relogioCena(15, t); } },
 { chip: "APRENDIZADO PROFUNDO", fala: F16, sfx: [[.1, "whoosh"], [em(F16, "camadas"), "pop"], [em(F16, "linhas"), "pop"], [em(F16, "formas"), "pop"], [em(F16, "olhos"), "pop"], [em(F16, "gato"), "festa"], [em(F16, "Prêmio"), "ding"], [em(F16, "acabado"), "festa"]],
   draw(t, D) { const ca = em(F16, "camadas"), li = em(F16, "linhas"), fo = em(F16, "formas"), ol = em(F16, "olhos"), ga = em(F16, "gato"), dp = em(F16, "profundo"), pm = em(F16, "Prêmio"), ac = em(F16, "acabado"), fim = D * .9;
     const k = t < li ? 1 : t < fo ? 2 : t < ol ? 3 : t < ga ? 4 : 5; g.save(); camera(t, [[0, 640, 330, .95], [li, 520, 330, 1.05], [ga, 760, 330, 1.05], [pm, 640, 360, 1]]); fundoEscuro(t, "#1e1b4b"); redeCamadas(180, 300, t, t > ca ? k : 0);
     const temP = t > fim + 1.05; cronobo(110, 610, .38, t, { pecas: temP ? 7 : 6, brilho: [6, seg(t, fim + 1.05, fim + 1.7)], olhos: t > ga ? "feliz" : "normal", pisca: pisca(t) }); ganhaPeca(t, 6, fim, [1100, 110], [300, 500]); g.restore();
     
     if (t > dp && t < pm) palavra("APRENDIZADO PROFUNDO = DEEP LEARNING", 640, 600 - 40, seg(t, dp, dp + .4), 38);
     if (t > pm && t < fim + 1) { g.fillStyle = "rgba(10,16,36,.88)"; rr(300, 100, 680, 180, 22); g.fill(); emo("🏆", 380, 190, 70); g.fillStyle = AMAR; g.font = `900 30px ${F}`; g.textAlign = "left"; g.fillText("Prêmio Turing de 2018", 440, 160); g.fillStyle = "#fff"; g.font = `700 22px ${F}`; g.fillText("Hinton · LeCun · Bengio", 440, 200); g.fillStyle = "#bfdbfe"; g.fillText("o \"Nobel da computação\"", 440, 240); }
     if (t > ac) palavra("O INVERNO ACABOU! ☀️", 640, 150, seg(t, ac, ac + .4), 56); relogioCena(16, t); } },
 { chip: "SALA 9 · 2017, A ATENÇÃO", fala: F17, sfx: [[.1, "zum"], [em(F17, "Atenção"), "pop"], [em(F17, "Transformer"), "ding"], [em(F17, "sentei"), "pop"], [em(F17, "Fui"), "pop"], [em(F17, "entende"), "festa"]],
   draw(t, D) { if (entradaPorta(t, "2017", "#eab308", "#422006")) return; const at = em(F17, "Atenção"), tr = em(F17, "Transformer"), pa = em(F17, "palavra", 0), s1 = em(F17, "sentei"), f2 = em(F17, "Fui"), me = em(F17, "mesma"), en = em(F17, "entende"), fim = D * .9;
     fundoEscuro(t, "#1c1917"); poeira(t, 40, "#fde68a");
     if (t < s1) { palavra("ATENÇÃO É TUDO DE QUE VOCÊ PRECISA", 640, 200, seg(t, at, at + .4), 40); g.fillStyle = "#a8a29e"; g.font = `700 20px ${F}`; g.textAlign = "center"; g.fillText("(título do artigo, traduzido)", 640, 250); if (t > tr) palavra("TRANSFORMER", 640, 360, seg(t, tr, tr + .4), 80); if (t > pa) etiqueta("CADA PALAVRA OLHA PARA TODAS AS OUTRAS", 640, 470, 640, 400, seg(t, pa, pa + .4)); }
     else { const c1 = frasePalavras(640, 230, ["Sentei", "no", "BANCO", "da", "PRAÇA"], 2, 4, seg(t, s1 + .3, s1 + 1.6), t); if (t > s1 + 1.4) bancoPraca(1080, 300, .7);
       if (t > f2) { frasePalavras(640, 470, ["Fui", "ao", "BANCO", "sacar", "DINHEIRO"], 2, 4, seg(t, f2 + .3, f2 + 1.6), t); if (t > f2 + 1.4) predio(1120, 600, .55, "#1e3a8a", "BANCO"); }
       if (t > me) palavra("MESMA PALAVRA, OUTRO SENTIDO", 700, 600 - 40, seg(t, me, me + .4), 38); }
     const temP = t > fim + 1.05; cronobo(150, 650, .45, t, { pecas: temP ? 8 : 7, brilho: [7, seg(t, fim + 1.05, fim + 1.7)], olhos: t > en ? "feliz" : "normal", pisca: pisca(t) }); ganhaPeca(t, 7, fim, [640, 150], [240, 520]); relogioCena(17, t); } },
 { chip: "SALA 10 · DE 2022 PARA CÁ", fala: F18, legenda: F18.replace("um milhão", "1 milhão").replace("cinco dias", "5 dias"), sfx: [[.1, "zum"], [em(F18, "assistentes"), "pop"], [em(F18, "milhão"), "festa"], [em(F18, "falar"), "ding"]],
   draw(t, D) { if (entradaPorta(t, "HOJE", "#14b8a6", "#042f2e")) return; const as = em(F18, "assistentes"), mi = em(F18, "milhão"), pe = em(F18, "peças"), fa = em(F18, "falar");
     g.save(); camera(t, [[.9, 640, 360, 1], [mi, 640, 330, 1], [pe, 520, 330, 1.25]]); salaModerna(t); if (t > mi) for (let i = 0; i < Math.min(26, (t - mi) * 12); i++) emo("📱", 80 + rnd(i) * 640, 60 + rnd(i + 5) * 220, 30);
     cronobo(520, 472, .8, t, { pecas: 8, olhos: t > fa ? "feliz" : "normal", fala: t > fa, pisca: pisca(t) }); g.restore();
     if (t > as && t < mi) palavra("ASSISTENTES QUE CONVERSAM", 640, 120, seg(t, as, as + .4), 50);
     if (t > mi && t < pe) { const n = Math.floor(1000000 * io2(seg(t, mi, mi + 1.6))); palavra(n.toLocaleString("pt-BR") + " USUÁRIOS", 640, 130, seg(t, mi, mi + .3), 52); etiqueta("EM SÓ 5 DIAS", 640, 220, 640, 200, seg(t, mi + 1, mi + 1.4)); }
     if (t > fa) { balao("Eu… eu estou FALANDO!", 860, 190, seg(t, fa, fa + .4)); caixaSom(700, 280, .5, t); } relogioCena(18, t); } },
 { chip: "A VIRADA", fala: F19, sfx: [[.1, "misterio"], [em(F19, "Ada"), "pop"], [em(F19, "McCulloch"), "pop"], [em(F19, "Turing"), "pop"], [em(F19, "Dartmouth"), "pop"], [em(F19, "Rosenblatt"), "pop"], [em(F19, "inverno"), "pop"], [em(F19, "Fei-Fei"), "pop"], [em(F19, "Transformer"), "pop"], [em(F19, "Não"), "sino"], [em(F19, "turma"), "foto"], [em(F19, "peça"), "festa"]],
   draw(t, D) { const ns = ["Ada", "McCulloch", "Turing", "Dartmouth", "Rosenblatt", "inverno", "Fei-Fei", "Transformer"].map(w => em(F19, w)), na = em(F19, "Não"), tu = em(F19, "turma"), pc = em(F19, "peça");
     const nomes = ["Ada Lovelace", "McCulloch e Pitts", "Alan Turing", "Dartmouth", "Rosenblatt", "Quem enfrentou o inverno", "Fei-Fei Li", "Transformer"];
     g.save(); camera(t, [[0, 640, 300, 1.25], [ns[7] + 1, 640, 300, 1.25], [tu, 640, 360, .9]]); museu(t, 10, { janela: false, placas: false }); vitrine(640, 470, 1);
     if (t > tu) { const fila = [[ADA, 1], [{ cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c" }, 1], [TURING, 1], [MCCARTHY, 1], [ROSEN, 1], [{ cab: "#57534e", estilo: "curto", roupa: "terno", cor: "#334155", gravata: false }, 1], [FEIFEI, 1], [{ cab: "#e5e7eb", estilo: "lisoLado", roupa: "camisa", cor: "#1e3a8a" }, 1]];
       fila.forEach(([o], i) => { const x = i < 4 ? 80 + i * 120 : 840 + (i - 4) * 120, kk = seg(t, tu + i * .08, tu + i * .08 + .5); if (kk <= 0) return; pioneiro(Object.assign({ x, y: 470 + (1 - out(kk)) * 200, s: .85, pele: o.pele || "#f1c7a0", pisca: pisca(t + i), braco: -2.6, boca: "riso" }, o)); }); }
     cronobo(640, 466, .9, t, { pecas: 8, brilho: [ns.filter(x => t > x).length - 1, ((t - Math.max(...ns.filter(x => t > x), 0)) % 1)], olhos: t > na ? "feliz" : "normal", pisca: pisca(t) });
     fichaVitrine(900, 230, 1, t, t > tu); if (t > tu && t < tu + 1.2) { g.save(); g.globalAlpha = 1 - seg(t, tu, tu + 1.2); g.fillStyle = "#fff"; g.fillRect(-1400, -600, 5200, 1900); g.restore(); } g.restore();
     ns.forEach((t0, i) => { if (t > t0 && t < na) nomePlaca(`${PECAS[i][2]} ${nomes[i]}`, "", 230, 150 + i * 56, seg(t, t0, t0 + .3)); });
     if (t > na && t < tu) palavra("NÃO EXISTE UM INVENTOR…", 640, 140, seg(t, na, na + .4), 58); if (t > tu) palavra("EXISTE UMA TURMA!", 640, 120, seg(t, tu, tu + .4), 72); relogioCena(19, t); } },
 { chip: "CUIDADO: A IA ERRA", fala: F20, sfx: [[.1, "whoosh"], [em(F20, "Ada"), "festa"], [em(F20, "Opa"), "alerta"], [em(F20, "falso"), "sumiu"], [em(F20, "alucinação"), "ding"], [em(F20, "preconceitos"), "alerta"], [em(F20, "regra"), "ding"]],
   draw(t, D) { const ad = em(F20, "Ada"), op = em(F20, "Opa"), fa = em(F20, "falso"), pa = em(F20, "padrões"), al = em(F20, "alucinação"), pr = em(F20, "preconceitos"), re = em(F20, "regra"), co = em(F20, "comparando");
     const alarme = t > op && t < pa; g.save(); camera(t, [[0, 640, 330, 1.1], [op, 640, 330, 1.2], [al, 640, 360, 1]]); museu(t, 10, { janela: false, placas: false }); cronobo(640, 472, .8, t, { pecas: 8, olhos: t > op && t < al ? "susto" : t > re ? "feliz" : "normal", fala: t > ad && t < op, pisca: pisca(t) });
     if (t > co) { livro(900, 380, 1.2, "#1d4ed8"); livro(1000, 400, 1.1, "#15803d"); lupa(960, 300, 1); } g.restore();
     if (alarme && (t % .5) < .25) { g.fillStyle = "rgba(220,38,38,.28)"; g.fillRect(0, 0, W, H); }
     if (t > ad && t < op) balao("Ada Lovelace inventou o celular em 1843!", 640, 140, seg(t, ad, ad + .4)); if (t > op && t < pa) { placaShow("🚨 CONFIRA A FONTE", 640, 130, seg(t, op, op + .3), "#ef4444"); if (t > fa) xVermelho(1000, 260, 60, seg(t, fa, fa + .3)); }
     if (t > al && t < pr) palavra("ALUCINAÇÃO", 640, 140, seg(t, al, al + .4), 80); if (t > al) etiqueta("PARECE CERTO, MAS FOI INVENTADO", 380, 560, 560, 300, seg(t, al + .3, al + .7) * (t < re ? 1 : 0));
     if (t > pr && t < re) etiqueta("PODE REPETIR PRECONCEITOS DOS DADOS", 640, 140, 640, 200, seg(t, pr, pr + .4));
     if (t > re) { placaShow("A IA AJUDA. QUEM CONFERE É VOCÊ!", 640, 130, seg(t, re, re + .4), "#22c55e"); } vinheta(.5); relogioCena(20, t); } },
 { chip: "ONDE EU USO ISSO?", fala: F21, sfx: [[.1, "whoosh"], [em(F21, "vídeo"), "pop"], [em(F21, "rosto"), "pop"], [em(F21, "tradutor"), "pop"], [em(F21, "corretor"), "pop"], [em(F21, "spam"), "pop"], [em(F21, "mapa"), "pop"], [em(F21, "bolso"), "festa"]],
   draw(t, D) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fb923c"); gr.addColorStop(1, "#1e3a8a"); g.fillStyle = gr; g.fillRect(0, 0, W, H); luzQuente(640, 700, 500, .4); palavra("ONDE EU USO ISSO?", 640, 92, seg(t, 0, .4), 50);
     const it = [["vídeo", "▶️", "Vídeo recomendado", 4], ["rosto", "🔓", "Desbloqueio pelo rosto", 6], ["tradutor", "🌐", "Tradutor", 7], ["corretor", "⌨️", "Corretor do teclado", 7], ["spam", "🛡️", "Golpe no spam", 4], ["mapa", "🗺️", "Mapa desvia do trânsito", 4]];
     it.forEach(([w, e, l, p], i) => { const t0 = em(F21, w), k = seg(t, t0, t0 + .4); if (k <= 0) return; const z = back(cl(k)), x = 250 + (i % 3) * 390, y = 250 + Math.floor(i / 3) * 210; g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; rr(-170, -85, 340, 170, 22); g.fill();
       emo(e, -90, -5, 64); g.fillStyle = CONT; g.font = `800 19px ${F}`; g.textAlign = "left"; const pal = l.split(" "), l1 = pal.slice(0, 2).join(" "), l2 = pal.slice(2).join(" "); g.fillText(l1, -40, -10); g.fillText(l2, -40, 20);
       g.fillStyle = PECAS[p][1]; rr(80, -78, 82, 34, 10); g.fill(); emo(PECAS[p][2], 121, -60, 20); g.restore(); });
     const bo = em(F21, "bolso"); if (t > bo) palavra("A IA JÁ ESTÁ NO SEU BOLSO!", 640, 600 - 30, seg(t, bo, bo + .4), 46); relogioCena(21, t); } },
 { chip: "O MUSEU ABRE", fala: F22, sfx: [[.1, "sino"], [em(F22, "vitrine"), "pop"], [em(F22, "Muita"), "ding"], [em(F22, "sua"), "festa"]],
   draw(t, D) { const vi = em(F22, "vitrine"), qu = em(F22, "quem"), mu = em(F22, "Muita"), pr = em(F22, "próxima"), su = em(F22, "sua");
     g.save(); camera(t, [[0, 3300, 300, .85], [vi, 3560, 320, 1.1], [pr, 3600, 300, 1.2]]); museu(t, 10, { janela: false, placas: false }); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(251,146,60,${.25 * seg(t, 0, 2)})`; g.fillRect(-1400, -600, 5200, 1900); g.restore();
     [3000, 3120, 3220].forEach((x, i) => { const xx = x - 300 + seg(t, .5, 4) * 220 + i * 10; g.fillStyle = "rgba(15,23,42,.75)"; g.beginPath(); g.arc(xx, 330, 22, 0, 7); g.fill(); rr(xx - 26, 352, 52, 120, 14); g.fill(); });
     vitrine(3560, 470, seg(t, vi, vi + .6)); cronobo(3560 + 160 * (1 - seg(t, .4, vi)), 466, .9, t, { pecas: 8, olhos: "feliz", pisca: pisca(t), parado: t > vi + .6 });
     fichaVitrine(3330, 290, 1, t, true); if (t > qu) bilhete(3780, 250, .8 * back(seg(t, qu, qu + .4)), t > mu ? "Uma turma.\nE a próxima peça\npode ser sua." : "Quem inventou\nvocê?", .08);
     if (t > pr) { const x9 = 3560, y9 = 466 - 64 * .9 - 10; g.save(); g.globalAlpha = (t % 1) < .6 ? 1 : .4; g.strokeStyle = "#facc15"; g.lineWidth = 5; g.setLineDash([8, 6]); rr(x9 - 26, y9, 52, 30, 8); g.stroke(); g.setLineDash([]); g.restore(); emo("?", x9, y9 + 15, 24); }
     cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.45);
     if (t > su) palavra("A PRÓXIMA PEÇA PODE SER A SUA", 640, 140, seg(t, su, su + .4), 44); relogioCanto(8, 0); } },
 { chip: "", fala: F23, sfx: [[.1, "whoosh"], [em(F23, "Missão"), "festa"]],
   draw(t, D) { fimCartao(t, "Aula especial · Quem inventou a IA?"); const m = em(F23, "Missão"); if (t > m) cumprida(t, m); } }
];
