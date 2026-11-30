/* ================= ⭐ Aula especial · Quem inventou a IA? · 9º ano — "Uma noite no Museu da IA" (29/11/2026) =================
   Herói: Cronobô (robô do tempo). Fio: achar o inventor antes de o museu abrir; cada época dá uma PEÇA (8 encaixes no peito).
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md. Pessoas reais: só desenho, com as características de cada uma. */
const em = (f, w, n) => { const p = f.split(/\s+/); let c = 0; const i = p.findIndex(x => x.toLowerCase().replace(/[^\wà-úç]/g, "").startsWith(w.toLowerCase()) && c++ === (n || 0)); return Math.max(0, i) / 2.55 + .35; };
const io2 = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
function camera(t, kf) { let a = kf[0], b = kf[kf.length - 1]; for (let i = 0; i < kf.length - 1; i++) if (t >= kf[i][0] && t <= kf[i + 1][0]) { a = kf[i]; b = kf[i + 1]; break; }
  const k = io2(cl((t - a[0]) / Math.max(.01, b[0] - a[0]))), x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), z = lerp(a[3], b[3], k);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#0d1631"; g.fillRect(0, 0, 1280, 720); g.restore(); g.translate(640, 360); g.scale(z, z); g.translate(-x, -y); CAM = { x, y, z }; return CAM; }
let CAM = { x: 640, y: 360, z: 1 };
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
    g.fillStyle = acesa ? CONT : "#64748b"; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText(SALAS[i], x, 136); }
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
function ganhaPeca(t, i, t0, xs, ys) { // etiqueta da peça + voo até o peito
  if (t < t0) return; pecaVoando(i, xs[0], ys[0], xs[1], ys[1], seg(t, t0, t0 + 1.1)); if (t > t0 + 1) etiqueta(`🧩 PEÇA ${i + 1}: ${PECAS[i][0]}`, xs[1] + 220, ys[1] - 120, xs[1] + 40, ys[1] - 10, seg(t, t0 + 1, t0 + 1.4)); }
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

/* ================= falas (iguais ao roteiro aprovado) ================= */
const F0 = "Quem inventou a inteligência artificial? Parece uma pergunta simples. Mas a resposta vai te surpreender. E hoje à noite, um robô vai atrás dela.",
  F1 = "Meia-noite no Museu da Inteligência Artificial. Na última vitrine, um robô acorda. O nome dele é Cronobô, o robô do tempo. Crono vem do grego e quer dizer tempo, como em cronômetro. E alguém deixou um bilhete no vidro: quem inventou você?",
  F2 = "Ele não sabe. E isso é um problema, porque às oito da manhã o museu abre, e ele volta a ser só uma peça da exposição. Cada sala tem uma porta do tempo, que leva a uma época. O plano: entrar em todas, achar o inventor e perguntar, olho no olho: foi você?",
  F3 = "Primeira parada: Londres, 1843. Charles Babbage tinha projetado a Máquina Analítica, uma calculadora gigante de engrenagens, movida a vapor, que nunca chegou a ser construída. Ada Lovelace estudou essa máquina e escreveu notas que são consideradas o primeiro programa de computador publicado. Programa é uma lista de ordens que a máquina segue, passo a passo.",
  F4 = "Mas Ada fez um alerta: essa máquina não cria nada sozinha. Ela só faz o que a gente sabe mandar. Inventora do Cronobô? Não. Mas ela deu a primeira peça: o programa. E deixou uma dúvida no ar, que só seria enfrentada um século depois.";

const CENAS = [
 { chip: "", fala: F0, sfx: [[.1, "sino"], [1.2, "sino"], [2.4, "sino"], [em(F0, "surpreender"), "misterio"], [em(F0, "robô"), "zum"]],
   draw(t, D) { const n = Math.min(10, t * 2.2); g.save(); camera(t, [[0, 140, 300, 1.25], [D * .55, 1500, 300, 1.05], [D, 1700, 320, .95]]); museu(t, n, { jx: -260 }); cordoes(t, 700); g.restore();
     g.fillStyle = "rgba(5,8,20,.35)"; g.fillRect(0, 0, W, H); relogio(150, 520, .9, 0, 0); poeira(t, 50); vinheta(.6);
     abertura(t, "⭐ AULA ESPECIAL · MUSEU DA IA", "Quem inventou a IA?", "UMA MÁQUINA", "PODE PENSAR?", 2.2);
     const kt = seg(t, 2.9, 3.4); if (kt > 0 && t < D) { g.save(); g.translate(Math.sin(t * 40) * 2 * cl(1 - (t - 3.4)), 0); g.restore(); } } },
 { chip: "A MEIA-NOITE", fala: F1, sfx: [[.2, "sino"], [em(F1, "acorda"), "zum"], [em(F1, "Cronobô"), "ding"], [em(F1, "bilhete"), "misterio"]],
   draw(t, D) { const ac = em(F1, "acorda"), cr = em(F1, "Cronobô"), gr = em(F1, "grego"), bi = em(F1, "bilhete"), qu = em(F1, "quem");
     g.save(); camera(t, [[0, 3420, 320, .9], [ac, 3560, 330, 1.2], [cr, 3560, 330, 1.1], [bi, 3640, 330, 1.2], [D, 3620, 330, 1.15]]); museu(t, 10, { janela: false });
     vitrine(3560, 470, 1); const liga = seg(t, ac, ac + .8); cronobo(3560, 466, .9, t, { olhos: liga < .5 ? "desligado" : t > qu ? "susto" : "normal", pisca: pisca(t), parado: liga < 1, pecas: 0 });
     if (liga > 0 && liga < 1) { g.fillStyle = `rgba(103,232,249,${.5 * (1 - liga)})`; g.beginPath(); g.arc(3560, 180, 140 * liga + 20, 0, 7); g.fill(); }
     if (t > bi) bilhete(3700, 250, .75 * back(seg(t, bi, bi + .4)), "Quem inventou\nvocê?", .08);
     cordoes(t, 690); g.restore(); poeira(t, 40); vinheta(.55);
     if (t > cr && t < bi) { palavra("CRONOBÔ", 930, 200, seg(t, cr, cr + .4), 70); if (t > gr) nomePlaca("CRONO = TEMPO", "do grego chrónos, como em cronômetro", 930, 300, seg(t, gr, gr + .4)); }
     if (t > qu + .6) balao("Eu… não sei!", 470, 330, seg(t, qu + .6, qu + 1)); relogioCanto(0, Math.floor(t)); } },
 { chip: "A MISSÃO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "oito"), "alerta"], [em(F2, "porta"), "zum"], [em(F2, "foi"), "ding"]],
   draw(t, D) { const oi = em(F2, "oito"), po = em(F2, "porta"), pl = em(F2, "plano"), fo = em(F2, "foi", 0);
     g.save(); camera(t, [[0, 3560, 300, 1.2], [oi, 3420, 300, 1], [po, 2600, 300, .9], [pl, 2700, 300, .75], [D, 2500, 300, .72]]); museu(t, 10, { janela: false });
     cronobo(3480 - cl((t - pl) / (D - pl)) * 700, 470, .85, t, { olhos: t < po ? "triste" : t > fo ? "feliz" : "normal", pisca: pisca(t), bracoD: t > fo ? -2.4 : -.25, pecas: 0 }); cordoes(t, 690); g.restore(); poeira(t, 40); vinheta(.55);
     if (t > oi && t < po) { relogio(330, 300, 1.6 * back(seg(t, oi, oi + .4)), 8, 0); palavra("O MUSEU ABRE ÀS 8H!", 640, 560, seg(t, oi + .2, oi + .6), 54); }
     if (t > po && t < pl) palavra("PORTA DO TEMPO", 640, 150, seg(t, po, po + .4), 60);
     mapaMuseu(640, 150, seg(t, pl, pl + .4), 0, -1); if (t > fo) palavra("FOI VOCÊ?", 640, 330, seg(t, fo, fo + .4), 72); relogioCanto(0, 2 + Math.floor(t / 3)); } },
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
     relogioCanto(0, 10 + Math.floor(t / 2)); } },
 { chip: "O ALERTA DE ADA", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "alerta"), "alerta"], [em(F4, "Não", 0), "sumiu"], [em(F4, "peça"), "ding"], [em(F4, "dúvida"), "misterio"]],
   draw(t, D) { const al = em(F4, "alerta"), ma = em(F4, "mandar"), na = em(F4, "Não", 0), pe = em(F4, "peça"), du = em(F4, "dúvida");
     g.save(); camera(t, [[0, 820, 340, 1.2], [na, 960, 330, 1.3], [pe, 900, 340, 1.05], [du, 880, 330, 1]]); salaVitoriana(t); maquinaAnalitica(430, 470, .95, t);
     ada({ x: 820, y: 470, s: 1.05, pisca: pisca(t + .3), braco: t > al && t < pe ? -2.4 : t > pe ? -1.2 : -.4, boca: t > al && t < ma ? "o" : "", olhar: 1 });
     const temP = t > pe + 1.05; cronobo(1060, 472, .7, t, { olhos: t > na && t < pe ? "triste" : t > pe ? "feliz" : "normal", pisca: pisca(t), pecas: temP ? 1 : 0, brilho: [0, seg(t, pe + 1.05, pe + 1.8)], bracoE: t > pe ? .9 : .25 });
     if (t > pe && !temP) cartaoPerfurado(860, 330, .7, Math.sin(t * 3) * .2);
     ganhaPeca(t, 0, pe, [860, 1060], [330, 340]); luzQuente(1220, 290, 260, .3); g.restore(); poeira(t, 35, "#fcd34d"); vinheta(.65);
     if (t > al && t < na) { balao("Ela só faz o que mandamos.", 560, 170, seg(t, al, al + .4)); palavra("NÃO CRIA NADA SOZINHA", 640, 520, seg(t, al + .5, al + .9), 48); }
     if (t > na && t < pe) balao("Foi você que me inventou?", 860, 150, seg(t, na - .6, na - .2));
     if (t > du) palavra("A DÚVIDA FICOU NO AR…", 560, 120, seg(t, du, du + .4), 52); relogioCanto(0, 20 + Math.floor(t / 2)); } }
];
