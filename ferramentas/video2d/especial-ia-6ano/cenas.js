/* ================= ⭐ Aula especial · Quem inventou a IA? · 7º ano — "Mito ou verdade?" (30/11/2026) — peças reaproveitadas do 8º e do 9º (o museu e o Cronobô); a história é outra =================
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
  const gr = g.createLinearGradient(0, 0, 0, 720); gr.addColorStop(0, "#111a3a"); gr.addColorStop(1, "#070b1c"); g.fillStyle = gr; g.fillRect(-1400, -600, 9000, 1900);
  // teto com lustres (camada do fundo, anda mais devagar)
  const offT = CAM.x * .25; for (let i = -4; i < 24; i++) { const lx = i * 300 + offT; g.strokeStyle = "#334155"; g.lineWidth = 3; g.beginPath(); g.moveTo(lx, -200); g.lineTo(lx, 0); g.stroke();
    g.fillStyle = "#d4a017"; g.beginPath(); g.ellipse(lx, 6, 34, 12, 0, 0, 7); g.fill(); const on = cl(luzes / 3); if (on > 0) luzQuente(lx, 14, 90, .22 * on); }
  // paredes com rodapé e colunas
  g.fillStyle = "#1b2550"; g.fillRect(-1400, 60, 9000, 400); g.fillStyle = "#0f1636"; g.fillRect(-1400, 440, 9000, 24);
  for (let i = -4; i < 40; i++) { const x = i * 180; g.fillStyle = "#243066"; g.fillRect(x - 18, 40, 36, 420); g.fillStyle = "#2d3a7a"; g.fillRect(x - 24, 40, 48, 18); g.fillRect(x - 24, 440, 48, 18); }
  // chão de mármore com reflexo
  const fg = g.createLinearGradient(0, 464, 0, 900); fg.addColorStop(0, "#2a2f55"); fg.addColorStop(1, "#11142c"); g.fillStyle = fg; g.fillRect(-1400, 464, 9000, 700);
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
  if (t < t0) return; pecaVoando(i, xs[0], ys[0], xs[1], ys[1], seg(t, t0, t0 + 1.1)); if (t > t0 + 1) etiqueta(`🔎 PROVA ${i + 1}: ${PECAS[i][0]}`, lab ? lab[0] : xs[1] + 220, lab ? lab[1] : ys[1] - 120, xs[1] + 40, ys[1] - 10, seg(t, t0 + 1, t0 + 1.4)); }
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
  g.fillStyle = "#67e8f9"; g.font = `700 15px ${F}`; g.textAlign = "left"; itens.forEach((it, i) => { if (k * itens.length > i) g.fillText(`${i + 1}. ${it}`, -52, -326 + i * 22); }); g.restore(); }
function faisca(x, y, t, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = "lighter"; const p = .5 + .5 * Math.sin(t * 9); const rg = g.createRadialGradient(x, y, 0, x, y, 34 * k); rg.addColorStop(0, `rgba(134,239,172,${.9 * p})`); rg.addColorStop(1, "rgba(134,239,172,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 34 * k, 0, 7); g.fill(); g.restore(); }
function mira(x, y, w, txt, k) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#22d3ee"; g.lineWidth = 4; const h = w * .8, c = 18;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.beginPath(); g.moveTo(x + sx * w / 2, y + sy * h / 2 - sy * c); g.lineTo(x + sx * w / 2, y + sy * h / 2); g.lineTo(x + sx * w / 2 - sx * c, y + sy * h / 2); g.stroke(); });
  g.font = `800 16px ${F}`; const tw = g.measureText(txt).width + 16; g.fillStyle = "#22d3ee"; rr(x - w / 2, y - h / 2 - 28, tw, 24, 6); g.fill(); g.fillStyle = CONT; g.textAlign = "left"; g.fillText(txt, x - w / 2 + 8, y - h / 2 - 10); g.restore(); }
function entradaPorta(t, ano, cor, fundo) { if (t >= .9) return false; fundoEscuro(t, fundo || "#111a3a"); portaTempo(640, 360, 420 * out(cl(t / .9)) + 40, t * 3, cor, 1); palavra(ano, 640, 360, seg(t, .2, .6), 110); return true; }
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
window.FUNDOS = ["muralFotos"];   // 🧱 mural de fotos = papel de parede repetido: o verificar_legenda deixa a legenda passar por cima (29/11/2026)
function muralFotos(x0, y0, cols, rows, cel, t) { for (let r = 0; r < rows; r++) for (let c2 = 0; c2 < cols; c2++) { const i = r * cols + c2, f = FOTOS[(i * 7 + r) % FOTOS.length], x = x0 + c2 * cel, y = y0 + r * cel;
  g.fillStyle = "#fff"; rr(x + 4, y + 4, cel - 8, cel - 8, 6); g.fill(); const mT = g.getTransform(), sy0 = mT.d * y + mT.f, sy1 = mT.d * (y + cel) + mT.f, sx1 = mT.a * (x + cel) + mT.e, rotOk = MURAL_ROT && sy0 > 96 && sy1 < 600 && !(sx1 > 880 && sy0 < 100);
  if (cel > 40) { if (f[1] === "gato") gatoDesenho(x + cel / 2, y + cel * .45, cel * .24); else emo(f[0], x + cel / 2, y + cel * .42, cel * .42); g.fillStyle = "#facc15"; rr(x + 8, y + cel - 30, cel - 16, 20, 5); g.fill(); if (rotOk) { g.fillStyle = CONT; g.font = `800 ${Math.min(14, cel / 7)}px ${F}`; g.textAlign = "center"; g.fillText(f[1], x + cel / 2, y + cel - 15); } } else { g.fillStyle = ["#93c5fd", "#fca5a5", "#86efac", "#fde68a"][i % 4]; g.fillRect(x + 6, y + 6, cel - 12, cel - 12); } } }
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
  g.fillStyle = "#fff"; g.font = `700 30px ${F}`; g.fillText(linha, 640, 340); g.font = `800 38px ${F}`; g.fillStyle = "#cfe0ff"; g.fillText("E você: fato ou fake?", 640, 420); g.globalAlpha = 1;
  cronobo(1090, 690, .55, t, { olhos: "feliz", pecas: 8, bracoD: -2.6 + Math.sin(t * 9) * .3 }); boneco({ x: 200, y: 700, s: .9, camisa: "#f97316", braco: -2.8 + Math.sin(t * 10) * .25, bracoE: 2.8, pisca: pisca(t) }); confete(t, .9); }

function placaShow(txt, x, y, k, cor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `900 30px ${F}`; const w = g.measureText(txt).width + 50;
  g.fillStyle = "#0f172a"; rr(-w / 2 - 6, -36, w + 12, 72, 18); g.fill(); g.fillStyle = cor || "#facc15"; rr(-w / 2, -30, w, 60, 14); g.fill(); g.fillStyle = CONT; g.textAlign = "center"; g.fillText(txt, 0, 11); g.restore(); }
function caderno(x, y, s, titulo, itens, k, marcados) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(s * z, s * z); g.fillStyle = "#fef9c3"; g.strokeStyle = "#92400e"; g.lineWidth = 5; rr(-210, -150, 420, 300, 12); g.fill(); g.stroke();
  g.fillStyle = "#b45309"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(-180 + i * 60, -150, 9, 0, 7); g.fill(); } g.strokeStyle = "rgba(59,130,246,.35)"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-200, -80 + i * 42); g.lineTo(200, -80 + i * 42); g.stroke(); }
  g.fillStyle = "#7c2d12"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(titulo, 0, -100); g.textAlign = "left";
  itens.forEach((it, i) => { const kk = cl(k * itens.length - i); if (kk <= 0) return; g.globalAlpha = kk; g.fillStyle = "#1e3a8a"; g.font = `italic 800 24px ${F}`; g.fillText(it, -180, -50 + i * 42); if (marcados && i < marcados) { g.fillStyle = "#16a34a"; g.font = `900 26px ${F}`; g.fillText("✔", 160, -50 + i * 42); } g.globalAlpha = 1; });
  g.restore(); }
function carimbo(txt, x, y, k, cor, tam) { if (k <= 0) return; const z = 1 + 2 * (1 - out(cl(k))); g.save(); g.translate(x, y); g.rotate(-.18); g.scale(z, z); g.globalAlpha = cl(k * 2); g.font = `900 ${tam || 80}px ${F}`; const w = g.measureText(txt).width + 50;
  g.strokeStyle = cor || "#dc2626"; g.lineWidth = 10; rr(-w / 2, -(tam || 80) * .7, w, (tam || 80) * 1.4, 16); g.stroke(); g.fillStyle = cor || "#dc2626"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4); g.restore(); g.textBaseline = "alphabetic"; }
function sinal(x, y, v, k) { if (k <= 0) return; g.fillStyle = v ? "#facc15" : "#475569"; g.strokeStyle = CONT; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = v ? CONT : "#e2e8f0"; g.font = `900 24px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(v), x, y + 1); g.textBaseline = "alphabetic"; }
/* =====================================================================================================
   ⭐ 7º ano — "Mito ou verdade?" (30/11/2026): peças novas desta história
   A grande linha do tempo do museu (o VARAL de placas) cai com o raio; o Cronobô recoloca cada placa no ano
   certo (varal lá em cima, na tela) e separa as placas falsas (mitos) com o SEMÁFORO de mito ou verdade.
   ===================================================================================================== */
const VARAL = [["1843", "1º PROGRAMA"], ["1943", "NEURÔNIO ARTIFICIAL"], ["1950", "O JOGO DE TURING"], ["1956", "O NOME: IA"],
  ["1958", "APRENDE COM EXEMPLOS"], ["1997", "DEEP BLUE NO XADREZ"], ["SÉC. 21", "MILHÕES DE FOTOS"], ["HOJE", "IAs QUE CONVERSAM"]];
const MITOS = ["A IA NASCEU EM 2022!", "A MÁQUINA APRENDE SOZINHA, SEM NINGUÉM!", "UM ROBÔ INVENTOU A IA!"];
const estC = f => Math.max(4.2, f.split(/\s+/).length / 2.55 + 1.3);   // mesmo relógio "estimado" do motor (o D que a cena recebe)
const aTela = (x, y) => [(x - CAM.x) * CAM.z + 640, (y - CAM.y) * CAM.z + 360];   // ponto do cenário → ponto da tela
const peitoTela = (x, y, s) => aTela(x, y - 180 * s);
function quebra(txt, tam, max, peso) { g.font = `${peso || 800} ${tam}px ${F}`; const o = [""]; txt.split(" ").forEach(w => { const tt = o[o.length - 1] ? o[o.length - 1] + " " + w : w; if (g.measureText(tt).width > max && o[o.length - 1]) o.push(w); else o[o.length - 1] = tt; }); return o; }
// relógio do museu: da meia-noite até perto das 8h ao longo das cenas
const relogioCena = (i, t) => { const m = Math.min(470, i * 26 + t * .9); relogioCanto(Math.floor(m / 60), Math.floor(m % 60)); };

/* ---------- 🪧 placa verdadeira (ano + o que aconteceu) ---------- */
function placa(x, y, s, i, rot, br) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); const cor = PECAS[i][1];
  g.strokeStyle = "#a16207"; g.lineWidth = 3; g.beginPath(); g.moveTo(-60, 0); g.lineTo(0, -34); g.lineTo(60, 0); g.stroke(); g.fillStyle = "#d4a017"; g.beginPath(); g.arc(0, -34, 7, 0, 7); g.fill();
  if (br) luzQuente(0, 52, 160, .45 * br);
  g.fillStyle = "#fef3c7"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-100, 0, 200, 104, 12); g.fill();
  g.save(); rr(-100, 0, 200, 104, 12); g.clip(); g.fillStyle = cor; g.fillRect(-100, 0, 200, 44); g.restore(); rr(-100, 0, 200, 104, 12); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.font = `900 30px ${F}`; g.fillText(VARAL[i][0], 0, 24);
  g.fillStyle = CONT; const l = quebra(VARAL[i][1], 18, 178); l.forEach((s2, k) => g.fillText(s2, 0, 77 + (k - (l.length - 1) / 2) * 23));
  g.restore(); g.textBaseline = "alphabetic"; }

/* ---------- ❌ placa falsa (mito): torta, rachada, letras tremidas; am = amassar (0..1) ---------- */
function placaFalsa(x, y, s, m, t, am) { am = am || 0; g.save(); g.translate(x, y); g.rotate(-.07 + Math.sin(t * 2 + m) * .04 + am * 2.6); const z = s * (1 - .7 * out(am)); g.scale(z, z);
  if (am > .5) { g.fillStyle = "#d6d3d1"; g.strokeStyle = CONT; g.lineWidth = 7; g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, r = 115 + (rnd(k + m * 9) - .5) * 60; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "rgba(0,0,0,.28)"; g.lineWidth = 5; for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo((rnd(k + 1) - .5) * 150, (rnd(k + 2) - .5) * 150); g.lineTo((rnd(k + 3) - .5) * 150, (rnd(k + 4) - .5) * 150); g.stroke(); } g.restore(); return; }
  g.fillStyle = "#e7e5e4"; g.strokeStyle = "#7f1d1d"; g.lineWidth = 7; g.beginPath(); g.moveTo(-165, -74); g.lineTo(162, -64); g.lineTo(154, 74); g.lineTo(-158, 68); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#78716c"; g.lineWidth = 3; g.beginPath(); g.moveTo(104, -66); g.lineTo(84, -24); g.lineTo(110, 8); g.lineTo(96, 40); g.stroke();
  g.fillStyle = "#991b1b"; g.textAlign = "center"; g.textBaseline = "middle"; const l = quebra(MITOS[m], 30, 280, 900);
  l.forEach((s2, k) => { let x0 = -g.measureText(s2).width / 2; for (const ch of s2) { const w = g.measureText(ch).width; g.save(); g.translate(x0 + w / 2 + Math.sin(t * 9 + x0) * 1.6, (k - (l.length - 1) / 2) * 36 + Math.cos(t * 7 + x0 * .3) * 2.4); g.rotate(Math.sin(x0 * .7) * .05); g.fillText(ch, 0, 0); g.restore(); x0 += w; } });
  if (am > 0) { g.strokeStyle = `rgba(0,0,0,${.4 * am})`; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo((rnd(k + 20) - .5) * 300, (rnd(k + 21) - .5) * 130); g.lineTo((rnd(k + 22) - .5) * 300, (rnd(k + 23) - .5) * 130); g.stroke(); } }
  g.restore(); g.textBaseline = "alphabetic"; }

/* ---------- 🚦 semáforo de mito ou verdade ---------- */
function semaforo(x, y, s, estado, t, k) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(s * z, s * z);
  g.fillStyle = "#334155"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-12, 70, 24, 160, 6); g.fill(); g.stroke();
  g.fillStyle = "#111827"; rr(-78, -160, 156, 240, 28); g.fill(); g.stroke();
  const pis = estado === "pisca" ? Math.floor(t * 5) % 2 : -1, luzes = [["MITO", "#ef4444", -94, estado === "mito" || pis === 0], ["VERDADE", "#22c55e", 18, estado === "verdade" || pis === 1]];
  luzes.forEach(([txt, cor, ly, on]) => { if (on) { const rg = g.createRadialGradient(0, ly, 0, 0, ly, 130); rg.addColorStop(0, cor); rg.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .55; g.fillStyle = rg; g.beginPath(); g.arc(0, ly, 130, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = on ? cor : "#3f3f46"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(0, ly, 48, 0, 7); g.fill(); g.stroke();
    g.fillStyle = on ? "#fff" : "#a1a1aa"; g.font = `900 ${txt.length > 4 ? 17 : 22}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, ly + 1); });
  g.restore(); g.textBaseline = "alphabetic"; }
/* ---------- 🗑️ lixeira dos mitos ---------- */
function lixeira(x, y, s, abre) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#475569"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.moveTo(-62, -132); g.lineTo(62, -132); g.lineTo(50, 0); g.lineTo(-50, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#334155"; g.lineWidth = 4; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 26, -114); g.lineTo(i * 21, -14); g.stroke(); }
  g.save(); g.translate(-68, -134); g.rotate(-1.25 * cl(abre || 0)); g.fillStyle = "#64748b"; g.strokeStyle = CONT; g.lineWidth = 5; rr(0, -16, 136, 18, 6); g.fill(); g.stroke(); rr(52, -28, 32, 14, 5); g.fill(); g.stroke(); g.restore();
  g.fillStyle = "#fecaca"; g.font = `900 22px ${F}`; g.textAlign = "center"; g.fillText("MITOS", 0, -56); g.restore(); }

/* ---------- 🧵 o varal da linha do tempo, lá em cima da tela (mostra o que já foi recolocado) ---------- */
const HX0 = 420, HX1 = 890, slotHUD = i => [HX0 + 26 + i * (HX1 - HX0 - 52) / 7, 50];
function varalHUD(n, kNovo, t, alfa) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alfa == null ? 1 : cl(alfa); if (g.globalAlpha <= 0) { g.restore(); return; }
  g.fillStyle = "rgba(10,16,36,.76)"; rr(HX0 - 12, 14, HX1 - HX0 + 24, 70, 14); g.fill();
  g.strokeStyle = "#d4a017"; g.lineWidth = 3; g.beginPath(); g.moveTo(HX0 - 2, 27); g.quadraticCurveTo((HX0 + HX1) / 2, 37, HX1 + 2, 27); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 0; i < 8; i++) { const [cx, cy] = slotHUD(i), novo = i === n && kNovo > 0;
    if (i < n || novo) { const dy = novo ? lerp(-70, 0, out(cl(kNovo / .8))) : 0; g.save(); g.translate(cx, cy + dy); g.rotate(novo && kNovo < 1 ? Math.sin(t * 14) * .1 * (1 - kNovo) : Math.sin(t * 1.5 + i) * .03);
      g.fillStyle = PECAS[i][1]; g.strokeStyle = "#fff"; g.lineWidth = 2; rr(-26, -14, 52, 30, 6); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = `900 ${VARAL[i][0].length > 4 ? 12 : 15}px ${F}`; g.fillText(VARAL[i][0], 0, 1); g.restore(); }
    else { g.setLineDash([4, 4]); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 2; rr(cx - 26, cy - 14, 52, 30, 6); g.stroke(); g.setLineDash([]); g.fillStyle = "rgba(255,255,255,.4)"; g.font = `700 ${VARAL[i][0].length > 4 ? 11 : 13}px ${F}`; g.fillText(VARAL[i][0], cx, cy + 1); }
    g.fillStyle = "#d4a017"; g.beginPath(); g.arc(cx, 31, 3, 0, 7); g.fill(); }
  g.fillStyle = "#fde68a"; g.font = `800 11px ${F}`; g.fillText("LINHA DO TEMPO DO MUSEU", (HX0 + HX1) / 2, 76); g.restore(); g.textBaseline = "alphabetic"; }
// a placa i encaixa no varal ("clique!") e a peça i voa do varal até o peito do Cronobô (peito = ponto na tela)
function placaClica(t, i, t0, peito) { varalHUD(i, seg(t, t0, t0 + .8), t); const p = slotHUD(i);
  if (t > t0 + .6 && t < t0 + 1.6) { const a = 1 - seg(t, t0 + .6, t0 + 1.6); g.save(); g.globalAlpha = a; g.strokeStyle = "#fef08a"; g.lineWidth = 5; g.beginPath(); g.arc(p[0], p[1], 22 + 50 * (1 - a), 0, 7); g.stroke();
    g.font = `900 26px ${F}`; g.textAlign = "center"; g.lineWidth = 6; g.strokeStyle = CONT; g.strokeText("CLIQUE!", p[0], 118); g.fillStyle = "#fef08a"; g.fillText("CLIQUE!", p[0], 118); g.restore(); }
  if (peito && t > t0 + .8) { pecaVoando(i, p[0], p[1] + 20, peito[0], peito[1], seg(t, t0 + .8, t0 + 1.9));
    if (t > t0 + 1.8 && t < t0 + 4.6) { const lx = peito[0] > 700 ? peito[0] - 280 : peito[0] + 280; etiqueta(`🧩 PEÇA ${i + 1}: ${PECAS[i][0]}`, Math.max(190, Math.min(1090, lx)), Math.max(150, peito[1] - 120), peito[0] + (peito[0] > 700 ? -30 : 30), peito[1] - 10, seg(t, t0 + 1.8, t0 + 2.2) * (1 - seg(t, t0 + 4.2, t0 + 4.6))); } } }
const temPeca = (t, t0) => t > t0 + 1.9;

/* ---------- 🧵 o varal de verdade, no corredor do museu (cai com o raio e se levanta no fim) ---------- */
const VX0 = 3950, VY = 180, vxP = i => VX0 + 170 + i * 280, VX1 = VX0 + 2300;
function varalMuseu(t, q, br, n9) { const qq = cl(q);
  [VX0, VX1].forEach(x => { g.fillStyle = "#3f2a14"; g.strokeStyle = CONT; g.lineWidth = 5; rr(x - 11, VY - 30, 22, 494 - VY, 6); g.fill(); g.stroke(); g.fillStyle = "#d4a017"; g.beginPath(); g.arc(x, VY - 34, 15, 0, 7); g.fill(); g.stroke(); });
  g.strokeStyle = "#a16207"; g.lineWidth = 6; const cordaY = x => { const u = (x - VX0) / (VX1 - VX0); return VY + 2 * u * (1 - u) * 50; };
  if (qq <= 0) { g.beginPath(); g.moveTo(VX0, VY); g.quadraticCurveTo((VX0 + VX1) / 2, VY + 50, VX1, VY); g.stroke(); }
  else { const caiu = io2(cl(qq * 1.6)); g.beginPath(); g.moveTo(VX0, VY); g.quadraticCurveTo(VX0 + 380, VY + 330 * caiu, VX0 + 1150 - 900 * caiu, VY + 50 + 250 * caiu); g.stroke();
    g.beginPath(); g.moveTo(VX1, VY); g.quadraticCurveTo(VX1 - 380, VY + 330 * caiu, VX1 - 1150 + 900 * caiu, VY + 50 + 250 * caiu); g.stroke(); }
  for (let i = 0; i < 8; i++) { const xh = vxP(i), yh = cordaY(xh) + 6, xf = xh + (rnd(i * 3 + 1) - .5) * 170, yf = 470 + rnd(i * 5 + 2) * 60, rf = (rnd(i + 11) - .5) * 2.4;
    const k = cl((qq - i * .045) / .62), kk = k * k; const x = lerp(xh, xf, k), y = lerp(yh, yf, kk) - Math.sin(k * Math.PI) * 40, r = lerp(Math.sin(t * 1.4 + i) * .04, rf, k);
    placa(x, y, .82, i, r, br ? br * (1 - k) : 0); }
  if (n9) { const x = vxP(8) - 40, y = cordaY(VX1 - 120) + 6, pk = .55 + .45 * Math.abs(Math.sin(t * 3)); g.save(); g.translate(x, y); g.scale(.82, .82); g.globalAlpha = pk * n9;
    g.setLineDash([10, 8]); g.strokeStyle = "#fde68a"; g.lineWidth = 5; rr(-100, 0, 200, 104, 12); g.stroke(); g.setLineDash([]); g.fillStyle = "#fde68a"; g.font = `900 28px ${F}`; g.textAlign = "center"; g.fillText("20__", 0, 38); g.font = `800 20px ${F}`; g.fillText("O SEU NOME?", 0, 80); g.restore(); } }

/* ---------- ⚡ raio ---------- */
function raio(t, t0) { const k = t - t0; if (k < 0 || k > 1.4) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const fl = k < .12 ? 1 : k < .22 ? .2 : k < .3 ? .85 : Math.max(0, 1 - (k - .3) / 1.1); g.fillStyle = `rgba(235,245,255,${.8 * fl})`; g.fillRect(0, 0, W, H);
  if (k < .5) { g.strokeStyle = "#fff"; g.lineWidth = 9; g.shadowColor = "#93c5fd"; g.shadowBlur = 30; g.beginPath(); let x = 820, y = -10; g.moveTo(x, y); for (let i = 0; i < 9; i++) { x += (rnd(i + 40) - .5) * 120; y += 44; g.lineTo(x, y); } g.stroke(); g.shadowBlur = 0; }
  g.restore(); }
function placasVoando(t, t0) { const k = t - t0; if (k < 0 || k > 2.2) return; for (let i = 0; i < 8; i++) { const q = k / 2.2, x = 640 + (rnd(i + 60) - .5) * 1500 * q, y = 330 - 260 * Math.sin(q * Math.PI) * (.4 + rnd(i + 61)) + 220 * q * q; placa(x, y, .55, i, q * (rnd(i + 62) - .5) * 9, 0); } }

/* ---------- 🚦 o momento "mito ou verdade?" (igual nos três mitos) ---------- */
function momentoMito(t, Fx, m, nPl, mi) { const ve = em(Fx, "verdade"), kA = seg(t, mi + .3, mi + .85), kV = seg(t, mi + .9, mi + 1.7);
  fundoEscuro(t, "#2e1065"); poeira(t, 30, "#fca5a5"); palavra("🚦 MITO OU VERDADE?", 600, 140, seg(t, .1, .5), 52);
  lixeira(1150, 612, .9, seg(t, mi + .5, mi + .9) * (1 - seg(t, mi + 1.7, mi + 2.1)));
  const q = io2(kV); if (kV < 1) placaFalsa(lerp(470, 1150, q), lerp(370, 520, q) - Math.sin(q * Math.PI) * 220, 1, m, t, kA);
  semaforo(900, 330, .9, t < ve ? "" : t < mi ? "pisca" : "mito", t, seg(t, .3, .8));
  if (t > mi && t < mi + .55) carimbo("MITO!", 470, 370, seg(t, mi, mi + .3), "#dc2626", 90);
  cronobo(130, 610, .42, t, { pecas: nPl, olhos: t < mi ? "susto" : "feliz", bracoD: t > mi ? -2.4 : -.25, pisca: pisca(t) });
  varalHUD(nPl, 0, t); }

/* ---------- 💡 1943: o neurônio como interruptor ---------- */
function lampada(x, y, on, t) { if (on) luzQuente(x, y, 200, .6); g.save(); g.translate(x, y); g.fillStyle = on ? "#fde047" : "#cbd5e1"; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 48, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#94a3b8"; rr(-22, 42, 44, 34, 6); g.fill(); g.stroke(); g.strokeStyle = on ? "#a16207" : "#64748b"; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, 30); g.lineTo(-6, 6); g.lineTo(6, 6); g.lineTo(14, 30); g.stroke();
  if (on) { g.strokeStyle = "#fde047"; g.lineWidth = 6; g.lineCap = "round"; for (let k = 0; k < 8; k++) { const a = k * .785 + t * .6; g.beginPath(); g.moveTo(Math.cos(a) * 64, Math.sin(a) * 64); g.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); g.stroke(); } } g.restore(); }
function interruptor(x, y, on) { g.save(); g.translate(x, y); g.fillStyle = "#f8fafc"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-46, -70, 92, 140, 14); g.fill(); g.stroke(); g.fillStyle = "#e2e8f0"; rr(-22, -46, 44, 92, 8); g.fill(); g.stroke();
  g.fillStyle = on ? "#22c55e" : "#64748b"; rr(-18, on ? -42 : 4, 36, 38, 6); g.fill(); g.stroke(); g.restore(); }

/* ---------- 🎂 receita de bolo (programa = lista de ordens) ---------- */
function receita(x, y, s, k) { caderno(x, y, s, "🎂 RECEITA DE BOLO", ["1. Quebre os ovos", "2. Misture tudo", "3. Leve ao forno", "4. Espere assar"], k); }

/* ---------- 🖼️ três quadros lado a lado (quem faz a máquina aprender) ---------- */
function quadro(x, y, k, emoji, titulo, cor, t, i) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-170, -190, 340, 330, 22); g.fill(); g.stroke();
  g.fillStyle = cor; rr(-170, -190, 340, 56, 22); g.fill(); g.fillRect(-170, -150, 340, 16); g.fillStyle = "#fff"; g.font = `900 24px ${F}`; g.textAlign = "center"; g.fillText(titulo, 0, -152);
  boneco({ x: -70, y: 120, s: .62, camisa: ["#0e7490", "#7c3aed", "#b45309"][i], braco: -1.6 + Math.sin(t * 3 + i) * .2, pisca: pisca(t + i) }); emo(emoji, 70, 0, 92); g.restore(); }

/* ---------- 🗓️ linha do tempo de 1843 até hoje (para o mito de 2022) ---------- */
function linhaAnos(t, ks) { const ax = a => 150 + (a - 1843) / (2026 - 1843) * 980, y = 370; g.strokeStyle = "#fde68a"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(130, y); g.lineTo(1150, y); g.stroke();
  [[1843, "a história começa", "#f59e0b", ks[0], -1], [1956, "nasce o nome", "#a855f7", ks[1], -1], [2022, "a IA já existia!", "#94a3b8", ks[2], -1]].forEach(([a, txt, cor, k, lado]) => { if (k <= 0) return; const x = ax(a), z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
    g.fillStyle = cor; g.strokeStyle = CONT; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = `900 40px ${F}`; g.textAlign = "center"; g.fillText(String(a), 0, lado < 0 ? -44 : 70); g.fillStyle = "#fde68a"; g.font = `800 22px ${F}`; g.fillText(txt, 0, lado < 0 ? -96 : 104); g.restore(); });
  if (ks[1] > 0) { const k = seg(ks[1], 0, 1); g.save(); g.globalAlpha = k; g.strokeStyle = "#c4b5fd"; g.lineWidth = 5; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(ax(1843), y + 40); g.lineTo(ax(1956), y + 40); g.stroke(); g.setLineDash([]); g.fillStyle = "#e9d5ff"; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText("113 anos antes do nome!", (ax(1843) + ax(1956)) / 2, y + 74); g.restore(); } }

/* ---------- 🎮 treinando um jogo ---------- */
function treinoJogo(x, y, k, t) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "rgba(10,16,36,.9)"; rr(-230, -90, 460, 180, 22); g.fill(); emo("🎮", -160, 0, 76);
  const nv = 1 + Math.min(4, Math.floor(seg(t, 0, 1) * 0)); g.fillStyle = "#fff"; g.font = `800 22px ${F}`; g.textAlign = "left"; g.fillText("Treinando…", -100, -40); g.fillStyle = "#334155"; rr(-100, -18, 300, 28, 14); g.fill();
  const p = cl(k * 1.4 - .3); g.fillStyle = "#22c55e"; rr(-100, -18, 300 * p, 28, 14); g.fill(); g.fillStyle = AMAR; g.font = `900 26px ${F}`; g.fillText(`NÍVEL ${1 + Math.floor(p * 4.99)}`, -100, 52); g.fillText("⭐".repeat(1 + Math.floor(p * 2.99)), 60, 52); g.restore(); }

/* ---------- 💬 conversa com um assistente ---------- */
function telaChat(x, y, s, t, k) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(s * z, s * z); g.fillStyle = "#111827"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-150, -210, 300, 420, 30); g.fill(); g.stroke();
  g.fillStyle = "#f1f5f9"; rr(-136, -196, 272, 392, 20); g.fill(); g.fillStyle = "#6366f1"; rr(-136, -196, 272, 44, 20); g.fill(); g.fillRect(-136, -170, 272, 18); g.fillStyle = "#fff"; g.font = `800 17px ${F}`; g.textAlign = "center"; g.fillText("🤖 Assistente de IA", 0, -166);
  const msgs = [[1, "Oi! O que é um vulcão?"], [0, "É uma abertura na Terra por onde sai lava. Quer ver como ele se forma?"], [1, "Quero!"]];
  let yy = -130; msgs.forEach(([eu, txt], i) => { const kk = cl(k * 3.2 - i * .9); if (kk <= 0) return; const l = quebra(txt, 15, 170, 700), h = 14 + l.length * 19; g.globalAlpha = kk; g.fillStyle = eu ? "#bfdbfe" : "#fff"; rr(eu ? -20 : -126, yy, 150 + (eu ? -4 : 0), h, 12); g.fill(); g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.stroke();
    g.fillStyle = CONT; g.textAlign = "left"; l.forEach((s2, j) => g.fillText(s2, (eu ? -12 : -118), yy + 22 + j * 19)); yy += h + 14; g.globalAlpha = 1; });
  g.restore(); }

/* ---------- 🤖 Cronobô com o 9º encaixe vazio piscando (o próximo pode ser seu) ---------- */
function encaixeVazio(x, y, s, t, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = k * (.5 + .5 * Math.abs(Math.sin(t * 3))); g.setLineDash([6, 5]); g.strokeStyle = "#fde68a"; g.lineWidth = 4; rr(-30, -62, 60, 26, 7); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#fde68a"; g.font = `900 18px ${F}`; g.textAlign = "center"; g.fillText("?", 0, -43); g.restore(); }

function fimCartao(t, linha) { fundoEscuro(t); g.textAlign = "center"; g.globalAlpha = out(seg(t, 0, .6)); g.fillStyle = AMAR; g.font = `800 62px ${F}`; g.fillText("Prof. Welington Laignier", 640, 290);
  g.fillStyle = "#fff"; g.font = `700 30px ${F}`; g.fillText(linha, 640, 340); g.font = `800 38px ${F}`; g.fillStyle = "#cfe0ff"; g.fillText("E você: mito ou verdade?", 640, 420); g.globalAlpha = 1;
  semaforo(200, 470, .62, Math.floor(t * 2) % 2 ? "verdade" : "mito", t, seg(t, .3, .8)); cronobo(1090, 690, .55, t, { olhos: "feliz", pecas: 8, bracoD: -2.6 + Math.sin(t * 9) * .3 }); confete(t, .9); }

const F0 = "Quem inventou a inteligência artificial? Hoje, a resposta está espalhada pelo chão de um museu.",
  F1 = "Meia-noite no Museu da Inteligência Artificial. Um raio cai, e a grande linha do tempo do museu desaba! Na vitrine, o Cronobô acorda. Ele é o robô do tempo: crono vem do grego e quer dizer tempo, como em cronômetro.",
  F2 = "E tem mais: no meio das placas verdadeiras, apareceram placas falsas. São mitos, coisas que muita gente fala, mas que não são verdade.",
  F3 = "A missão do Cronobô: passar pelas portas do tempo, colocar cada placa no ano certo e separar o que é mito do que é verdade. E a cada placa no lugar, uma peça volta para o peito dele. Com as oito peças, o Cronobô fica inteiro de novo… antes de o museu abrir!",
  F4 = "Primeira porta: Londres, 1843. Ada Lovelace escreve notas sobre uma máquina de engrenagens, que Charles Babbage projetou, mas que nunca foi construída. As notas dela são consideradas o primeiro programa de computador. Programa é uma lista de ordens que a máquina segue, passo a passo, como uma receita de bolo.",
  F5 = "1943. Dois cientistas, Warren McCulloch e Walter Pitts, desenham um neurônio artificial com matemática. Ele funciona como um interruptor: recebe sinais e, se a soma for grande o bastante, acende. Se não, fica apagado.",
  F6 = "1950. Alan Turing faz uma pergunta famosa: as máquinas podem pensar? E inventa um jogo: uma pessoa conversa por escrito com alguém escondido. Se não conseguir descobrir que do outro lado é uma máquina, a máquina passou no teste.",
  F7 = "1956, nos Estados Unidos. No encontro de cientistas, a área ganha um nome em inglês: Artificial Intelligence. Em português, inteligência artificial: computadores fazendo tarefas que pareciam só de gente, como entender, aprender e decidir.",
  F8 = "Mito ou verdade: a inteligência artificial nasceu em 2022? Mito! Olha a linha do tempo: o nome é de 1956, e a história começa lá em 1843.",
  F9 = "1958. Frank Rosenblatt apresenta uma máquina que aprende com exemplos. Errou? Ela ajusta seus botões. Acertou? Mantém. Em inglês, isso se chama machine learning. Em português, aprendizado de máquina: a máquina melhora praticando, como você treinando um jogo.",
  F10 = "Mito ou verdade: a máquina aprende sozinha, sem ninguém? Mito! São pessoas que escolhem os exemplos, montam a máquina e conferem se ela está aprendendo certo.",
  F11 = "Depois veio um tempo difícil. Prometeram demais, os computadores eram fracos, e o dinheiro para as pesquisas sumiu. Esse tempo ficou conhecido como o inverno da inteligência artificial. Mas alguns cientistas não desistiram, e a ideia continuou viva.",
  F12 = "1997. O Deep Blue, um supercomputador da IBM, ou seja, um computador gigante e muito rápido, vence o campeão mundial de xadrez Garry Kasparov. Ele calculava milhões de jogadas por segundo. Mas só sabia jogar xadrez.",
  F13 = "Século vinte e um. A professora Fei-Fei Li e sua equipe juntam milhões de fotos com nome, para os computadores aprenderem a enxergar. E as redes ganham muitas camadas: uma vê linhas, outra formas, até a última dizer: é um gato! Em inglês, deep learning. Em português, aprendizado profundo.",
  F14 = "E, nos últimos anos, chegam os assistentes de inteligência artificial que conversam com a gente. Com as oito peças, o Cronobô também consegue falar.",
  F15 = "Última placa: um robô inventou a inteligência artificial? Mito! Ela foi construída por muita gente, de vários países, em mais de cento e oitenta anos. Não existe um inventor. Existe uma turma.",
  F16 = "Onde eu uso isso? No vídeo que aparece recomendado para você, no celular que abre com o seu rosto, no tradutor, no corretor do teclado e no mapa que desvia do trânsito. Ah, e atenção: a inteligência artificial também erra. Por isso, antes de acreditar, confira.",
  F17 = "O museu abre, e a linha do tempo está de pé. E a próxima placa dessa história pode ter o seu nome.",
  F18 = "E você: mito ou verdade? Missão cumprida!";
const CENAS = [
 { chip: "", fala: F0, sfx: [[.1, "zum"], [.8, "misterio"], [em(F0, "espalhada"), "whoosh"]],
   draw(t, D) { g.save(); camera(t, [[0, 4500, 330, .85], [D, 5600, 340, .8]]); museu(t, 3, { placas: false, jx: 3780 }); varalMuseu(t, 0, .6 + .4 * Math.sin(t * 2)); cordoes(t, 700); g.restore();
     poeira(t, 40); vinheta(.6); abertura(t, "⭐ AULA ESPECIAL · MUSEU DA IA", "Quem inventou a IA?", "MITO", "OU VERDADE?", 2.4); } },
 { chip: "O RAIO", fala: F1, sfx: [[.2, "sino"], [em(F1, "raio"), "alerta"], [em(F1, "desaba"), "desce"], [em(F1, "desaba") + .6, "sumiu"], [em(F1, "acorda"), "zum"], [em(F1, "crono"), "pop"]],
   draw(t, D) { const ra = em(F1, "raio"), de = em(F1, "desaba"), vi = em(F1, "vitrine"), cr = em(F1, "Cronobô"), ac = em(F1, "acorda"), gr = em(F1, "grego"), cm = em(F1, "cronômetro");
     if (t < vi) { g.save(); camera(t, [[0, 4700, 330, .8], [ra, 5000, 340, .75], [de + 1.5, 5050, 400, .72]]); museu(t, 1, { placas: false, jx: 3780 }); varalMuseu(t, seg(t, de - .4, de + 1.4), 0); cordoes(t, 700); g.restore(); poeira(t, 30); vinheta(.65); raio(t, ra);
       if (t > de && t < vi) palavra("A LINHA DO TEMPO DESABOU!", 640, 150, seg(t, de + .3, de + .7), 56); }
     else { g.save(); camera(t, [[vi, 3700, 300, 1], [ac, 3720, 320, 1.05], [gr, 3740, 310, 1]]); museu(t, 1, { placas: false, jx: 3780 }); vitrine(3560, 470, 1); fichaVitrine(3300, 300, seg(t, cr, cr + .6), t, false);
       cronobo(3560, 466, .9, t, { olhos: t < ac ? "desligado" : "susto", pisca: pisca(t), parado: t < ac, pecas: 0 }); cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.55);
       if (t > cr) { palavra("CRONOBÔ", 960, 170, seg(t, cr, cr + .4), 66); if (t > gr) nomePlaca("CRONO = TEMPO", "vem do grego, como em cronômetro", 960, 290, seg(t, gr, gr + .4)); if (t > cm) emo("⏱️", 960, 410, 70 * back(seg(t, cm, cm + .4))); } }
     relogioCena(1, t); } },
 { chip: "AS PLACAS FALSAS", fala: F2, sfx: [[.1, "misterio"], [em(F2, "falsas"), "alerta"], [em(F2, "mitos"), "ding"]],
   draw(t, D) { const fa = em(F2, "falsas"), mi = em(F2, "mitos"), co = em(F2, "coisas");
     g.save(); camera(t, [[0, 5000, 420, .7], [fa, 5100, 470, .9]]); museu(t, 1, { placas: false, jx: 3780 }); varalMuseu(t, 1, 0); cordoes(t, 700); g.restore(); vinheta(.6);
     if (t > fa) { g.fillStyle = `rgba(10,16,36,${.55 * seg(t, fa, fa + .5)})`; g.fillRect(0, 0, W, H); [0, 1, 2].forEach(m => { const k = seg(t, fa + m * .35, fa + m * .35 + .5); if (k > 0) placaFalsa(220 + m * 370, 300 + (m === 1 ? 30 : 0) + (1 - out(k)) * 300, .78, m, t, 0); }); }
     if (t > mi) { palavra("MITOS", 640, 520, seg(t, mi, mi + .4), 66); semaforo(1170, 300, .55, "mito", t, seg(t, mi, mi + .5)); }
     if (t > co) etiqueta("MUITA GENTE FALA, MAS NÃO É VERDADE", 640, 600, 640, 560, seg(t, co, co + .4)); relogioCena(2, t); } },
 { chip: "A MISSÃO", fala: F3, sfx: [[.1, "pop"], [em(F3, "portas"), "zum"], [em(F3, "placa"), "tec"], [em(F3, "separar"), "pop"], [em(F3, "antes"), "sino"]],
   draw(t, D) { const po = em(F3, "portas"), co = em(F3, "colocar"), se = em(F3, "separar"), an = em(F3, "antes");
     g.save(); camera(t, [[0, 3560, 320, 1], [po, 3300, 300, .8]]); museu(t, 10, { placas: false, jx: 3780 }); cronobo(3560, 470, .8, t, { olhos: "normal", pisca: pisca(t), bracoD: -2.2 }); cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.5);
     caderno(470, 340, .95, "🎯 MISSÃO DO CRONOBÔ", ["🚪 As portas do tempo", "🪧 Cada placa no seu ano", "🚦 Mito ou verdade?"], t < po ? 0 : t < co ? .34 : t < se ? .67 : 1);
     if (t > an) { const z = back(seg(t, an, an + .4)); g.save(); g.translate(1020, 330); g.scale(z, z); g.fillStyle = "rgba(10,16,36,.88)"; rr(-150, -130, 300, 260, 24); g.fill(); relogio(0, -30, 1.2, 8, 0); g.fillStyle = AMAR; g.font = `900 30px ${F}`; g.textAlign = "center"; g.fillText("ABRE ÀS 8H", 0, 100); g.restore(); }
     varalHUD(0, 0, t, seg(t, co, co + .5)); relogioCena(3, t); } },
 { chip: "PLACA 1 · LONDRES, 1843", fala: F4, sfx: [[.1, "zum"], [em(F4, "Ada"), "ding"], [em(F4, "Babbage"), "pop"], [em(F4, "nunca"), "sumiu"], [em(F4, "Programa"), "pop"], [em(F4, "receita"), "pop"], [estC(F4) - 3.2 + .6, "tec"], [estC(F4) - 3.2 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1843", "#f59e0b", "#3b1d0e")) return; const ad = em(F4, "Ada"), ba = em(F4, "Babbage"), nu = em(F4, "nunca"), pr = em(F4, "primeiro"), pg = em(F4, "Programa"), rc = em(F4, "receita"), fv = em(F4, "consideradas") + .2;
     g.save(); camera(t, [[.9, 820, 340, 1.15], [ba, 480, 320, 1.1], [nu, 520, 330, 1], [pr, 820, 340, 1.2], [pg, 760, 340, 1.05]]); salaVitoriana(t); maquinaAnalitica(430, 470, .95, t * (t > nu && t < pr ? .15 : 1)); pioneiro(Object.assign({ x: 150, y: 470, s: 1, pisca: pisca(t + .7), braco: -1.3 }, BABB));
     g.fillStyle = "#7c2d12"; rr(760, 360, 260, 20, 6); g.fill(); g.strokeStyle = CONT; g.lineWidth = 4; g.stroke(); g.fillRect(780, 380, 14, 90); g.fillRect(986, 380, 14, 90); g.fillStyle = "#fffbeb"; rr(820, 330, 120, 32, 4); g.fill(); g.stroke();
     ada({ x: 900, y: 470, s: 1.05, pisca: pisca(t + .3), braco: -.6, olhar: -1 }); cronobo(1140, 472, .62, t, { pecas: temPeca(t, fv) ? 1 : 0, brilho: [0, seg(t, fv + 1.9, fv + 2.5)], olhos: t > pr && t < pg ? "susto" : "normal", pisca: pisca(t) });
     const peito = peitoTela(1140, 472, .62); luzQuente(120, 290, 260, .3); luzQuente(1220, 290, 260, .3); g.restore(); poeira(t, 35, "#fcd34d"); vinheta(.65);
     if (t > ad && t < ba) nomePlaca("Ada Lovelace", "escreveu as notas, 1843", 820, 160, seg(t, ad, ad + .4)); if (t > ba && t < pr) { nomePlaca("Charles Babbage", "projetou a máquina", 300, 170, seg(t, ba, ba + .4)); if (t > nu) palavra("NUNCA FOI CONSTRUÍDA", 640, 520, seg(t, nu, nu + .4), 50); }
     if (t > pr && t < pg) palavra("1º PROGRAMA DE COMPUTADOR", 640, 520, seg(t, pr, pr + .4), 46);
     if (t > pg) { palavra("PROGRAMA = LISTA DE ORDENS", 640, 150, seg(t, pg, pg + .4), 50); if (t > rc) receita(640, 380, .78, seg(t, rc, rc + 1.4)); }
     placaClica(t, 0, fv, peito); relogioCena(4, t); } },
 { chip: "PLACA 2 · 1943, O NEURÔNIO", fala: F5, legenda: F5.replace("Dois cientistas", "2 cientistas"), sfx: [[.1, "zum"], [em(F5, "Warren"), "pop"], [em(F5, "interruptor"), "tec"], [em(F5, "acende"), "ding"], [em(F5, "se", 1), "desliga"], [estC(F5) - 3 + .6, "tec"], [estC(F5) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1943", "#22c55e", "#052e16")) return; const wa = em(F5, "Warren"), ne = em(F5, "neurônio"), it = em(F5, "interruptor"), si = em(F5, "sinais"), ac = em(F5, "acende"), sn = em(F5, "se", 1), fv = em(F5, "acende") + .3;
     g.save(); camera(t, [[.9, 640, 340, 1], [it, 640, 360, 1]]); labEscuro(t);
     if (t < it) { pioneiro({ x: 760, y: 470, s: .95, pele: "#f1c7a0", cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c", gravata: "#991b1b", braco: -1.2, pisca: pisca(t) }); pioneiro({ x: 940, y: 470, s: .85, pele: "#f1c7a0", cab: "#57534e", estilo: "curto", roupa: "camisa", cor: "#e2e8f0", calca: "#475569", braco: -.6, pisca: pisca(t + .5) }); if (t > ne) neuronioBio(330, 260, .9, t, 1); }
     else { const caso2 = t > sn, ent = caso2 ? [1, 0, 0] : [1, 1, 0], ch = caso2 ? seg(t, sn, sn + 1) : seg(t, si, si + 1.2), soma = ent.reduce((a, b) => a + b, 0), liga = ch >= 1 && soma >= 2;
       ent.forEach((v, i) => sinal(lerp(170, 360, ch), lerp(200 + i * 100, 300, ch * .7), v, 1)); g.fillStyle = "#0f172a"; g.strokeStyle = "#a3e635"; g.lineWidth = 5; rr(400, 230, 180, 140, 18); g.fill(); g.stroke();
       g.fillStyle = "#fff"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText("SOMA", 490, 280); g.fillStyle = AMAR; g.font = `900 40px ${F}`; g.fillText(ch >= 1 ? String(soma) : "…", 490, 334); g.fillStyle = "#cbd5e1"; g.font = `700 18px ${F}`; g.fillText("precisa de 2 para acender", 490, 400);
       g.strokeStyle = liga ? "#fde047" : "#475569"; g.lineWidth = 6; g.beginPath(); g.moveTo(580, 300); g.lineTo(700, 300); g.moveTo(800, 300); g.quadraticCurveTo(900, 300, 960, 330); g.stroke(); interruptor(750, 300, liga); lampada(1020, 250, liga, t); }
     cronobo(150, 472, .5, t, { pecas: temPeca(t, fv) ? 2 : 1, brilho: [1, seg(t, fv + 1.9, fv + 2.5)], pisca: pisca(t), olhos: t > ac && t < sn ? "feliz" : "normal" }); const peito = peitoTela(150, 472, .5); g.restore();
     if (t > wa && t < it) { nomePlaca("Warren McCulloch", "estudava o cérebro", 760, 150, seg(t, wa, wa + .4)); nomePlaca("Walter Pitts", "gênio da matemática", 990, 240, seg(t, wa + .8, wa + 1.2)); if (t > ne) palavra("NEURÔNIO ARTIFICIAL", 400, 540, seg(t, ne, ne + .4), 48); }
     if (t > it && t < si) palavra("FUNCIONA COMO UM INTERRUPTOR", 640, 150, seg(t, it, it + .4), 46);
     if (t > ac && t < sn) carimbo("ACENDE = 1", 1030, 450, seg(t, ac, ac + .4), "#16a34a", 40); if (t > sn + 1) carimbo("APAGADO = 0", 1030, 450, seg(t, sn + 1, sn + 1.4), "#dc2626", 40);
     placaClica(t, 1, fv, peito); relogioCena(5, t); } },
 { chip: "PLACA 3 · 1950, O JOGO", fala: F6, sfx: [[.1, "zum"], [em(F6, "Turing"), "pop"], [em(F6, "jogo"), "festa"], [em(F6, "escondido"), "misterio"], [em(F6, "passou"), "ding"], [estC(F6) - 3 + .6, "tec"], [estC(F6) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1950", "#3b82f6", "#172554")) return; const tu = em(F6, "Turing"), pe = em(F6, "pensar"), jo = em(F6, "jogo"), es = em(F6, "escrito"), ec = em(F6, "escondido"), de = em(F6, "descobrir"), pa = em(F6, "passou"), fv = pa + .2; let peito;
     g.save(); if (t < jo) { camera(t, [[.9, 640, 360, 1], [tu, 640, 330, 1.12]]); escritorioIngles(t); maquinaEscrever(540, 370, 1); pioneiro(Object.assign({ x: 700, y: 470, s: 1.05, pisca: pisca(t), braco: t > pe ? -2.4 : -.8, boca: t > pe ? "riso" : "", olhar: -1 }, TURING)); cronobo(1020, 472, .6, t, { pecas: 2, pisca: pisca(t) }); peito = peitoTela(1020, 472, .6); }
     else { camera(t, [[jo, 520, 340, 1.05], [ec, 760, 340, 1.05], [pa, 640, 360, 1]]); g.fillStyle = "#1e293b"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#334155"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#475569"; g.fillRect(640, 60, 30, 410); g.fillStyle = "#713f12"; rr(170, 360, 360, 20, 6); g.fill();
       boneco({ x: 280, y: 470, s: .95, camisa: "#a855f7", braco: -1.2, pisca: pisca(t), boca: t > pa ? "o" : "" }); maquinaEscrever(430, 350, .8); portaFechada(900, 470, "?", seg(t, de, de + .8), "maquina", t);
       ["Oi! Tudo bem?", "Cor favorita?", "Gosta de pizza?"].forEach((q, i) => { const t0 = es + i * 1.1; bilheteVoa(430, 330, 900, 420, seg(t, t0, t0 + 1), q); });
       cronobo(1160, 472, .5, t, { pecas: temPeca(t, fv) ? 3 : 2, brilho: [2, seg(t, fv + 1.9, fv + 2.5)], pisca: pisca(t) }); peito = peitoTela(1160, 472, .5);
       if (t > es && t < pa) etiqueta("CONVERSA SÓ POR ESCRITO", 400, 140, 330, 300, seg(t, es, es + .4)); if (t > ec && t < de) etiqueta("ALGUÉM ESCONDIDO", 900, 120, 900, 160, seg(t, ec, ec + .4)); if (t > de && t < pa) etiqueta("ERA UMA MÁQUINA!", 900, 120, 900, 220, seg(t, de + .6, de + 1)); }
     g.restore(); if (t > tu && t < pe) nomePlaca("Alan Turing", "matemático inglês", 760, 150, seg(t, tu, tu + .4)); if (t > pe - .6 && t < jo) palavra("AS MÁQUINAS PODEM PENSAR?", 640, 150, seg(t, pe - .6, pe - .2), 52);
     if (t > pa) carimbo("PASSOU NO TESTE!", 600, 240, seg(t, pa, pa + .4), "#16a34a", 52); placaClica(t, 2, fv, peito); relogioCena(6, t); } },
 { chip: "PLACA 4 · 1956, O NOME", fala: F7, sfx: [[.1, "zum"], [em(F7, "encontro"), "pop"], [em(F7, "Artificial"), "festa"], [em(F7, "português"), "ding"], [em(F7, "entender"), "pop"], [em(F7, "aprender"), "pop"], [em(F7, "decidir"), "pop"], [estC(F7) - 3 + .6, "tec"], [estC(F7) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1956", "#a855f7", "#3b0764")) return; const en = em(F7, "encontro"), no = em(F7, "nome"), ar = em(F7, "Artificial"), pt = em(F7, "português"), co = em(F7, "computadores"), ks = ["entender", "aprender", "decidir"].map(w => em(F7, w)), fv = em(F7, "português") + .3; let peito;
     g.save(); if (t < no) { camera(t, [[.9, 640, 300, .9], [en, 640, 280, 1.05]]); campusVerao(t); [380, 520, 760, 900].forEach((x, i) => boneco({ x, y: 470, s: .7, camisa: ["#1e293b", "#334155", "#475569", "#0f172a"][i], pisca: pisca(t + i) })); cronobo(1120, 470, .5, t, { pecas: 3, pisca: pisca(t) }); peito = peitoTela(1120, 470, .5); }
     else { camera(t, [[no, 640, 300, 1.15], [co, 640, 330, 1]]); salaAula50(t); const kk = seg(t, ar - .2, ar + 1.3), txt = "ARTIFICIAL INTELLIGENCE"; g.fillStyle = "#f8fafc"; g.font = `700 48px ${F}`; g.textAlign = "center"; g.fillText(txt.slice(0, Math.floor(kk * txt.length)), 640, 170); if (t > ar) { g.font = `700 22px ${F}`; g.fillStyle = "#bae6fd"; g.fillText("🇺🇸 em inglês", 640, 112); }
       if (t > pt) { g.fillStyle = "#fde68a"; g.font = `700 36px ${F}`; g.fillText("🇧🇷 = INTELIGÊNCIA ARTIFICIAL", 640, 250); }
       pioneiro(Object.assign({ x: 640, y: 470, s: 1, pisca: pisca(t), braco: t > ar && t < co ? -2.7 : -.5 }, MCCARTHY)); [260, 380, 900].forEach((x, i) => boneco({ x, y: 470, s: .85, camisa: ["#334155", "#7c2d12", "#1e3a8a"][i], pisca: pisca(t + i * .6) }));
       cronobo(1180, 472, .5, t, { pecas: temPeca(t, fv) ? 4 : 3, brilho: [3, seg(t, fv + 1.9, fv + 2.5)], pisca: pisca(t) }); peito = peitoTela(1180, 472, .5); }
     g.restore(); if (t > en && t < no) nomePlaca("Encontro de cientistas", "Dartmouth, Estados Unidos, 1956", 640, 150, seg(t, en, en + .4));
     if (t > co) { g.fillStyle = "rgba(10,16,36,.86)"; g.globalAlpha = seg(t, co, co + .4); rr(170, 330, 940, 230, 24); g.fill(); g.globalAlpha = 1; g.fillStyle = "#fff"; g.font = `800 24px ${F}`; g.textAlign = "center"; g.fillText("Tarefas que pareciam só de gente:", 640, 372);
       [["💬", "ENTENDER"], ["📚", "APRENDER"], ["🤔", "DECIDIR"]].forEach(([e, l], i) => { const k = seg(t, ks[i], ks[i] + .4); if (k <= 0) return; const z = back(k), x = 340 + i * 300; g.save(); g.translate(x, 460); g.scale(z, z); emo(e, 0, -10, 64); g.fillStyle = AMAR; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(l, 0, 66); g.restore(); }); }
     placaClica(t, 3, fv, peito); relogioCena(7, t); } },
 { chip: "🚦 MITO OU VERDADE?", fala: F8, legenda: F8, sfx: [[.1, "misterio"], [em(F8, "verdade"), "tec"], [em(F8, "Mito", 1), "alerta"], [em(F8, "Mito", 1) + .9, "voa"], [em(F8, "Olha"), "whoosh"], [em(F8, "nome"), "pop"], [em(F8, "1843"), "ding"]],
   draw(t, D) { const mi = em(F8, "Mito", 1), ol = em(F8, "Olha"), no = em(F8, "nome"), hi = em(F8, "história");
     if (t < ol) momentoMito(t, F8, 0, 4, mi);
     else { fundoEscuro(t, "#1e1b4b"); poeira(t, 30); palavra("OLHA A LINHA DO TEMPO", 640, 150, seg(t, ol, ol + .4), 50); linhaAnos(t, [seg(t, hi, hi + .4), seg(t, no, no + .4), seg(t, ol + .3, ol + .7)]);
       if (t > ol + .5) { const x = 150 + (2022 - 1843) / (2026 - 1843) * 980; carimbo("MITO!", x - 60, 470, seg(t, ol + .5, ol + .9), "#dc2626", 40); }
       cronobo(130, 610, .42, t, { pecas: 4, olhos: "feliz", pisca: pisca(t) }); varalHUD(4, 0, t); }
     relogioCena(8, t); } },
 { chip: "PLACA 5 · 1958, OS EXEMPLOS", fala: F9, sfx: [[.1, "zum"], [em(F9, "Frank"), "pop"], [em(F9, "Errou"), "alerta"], [em(F9, "botões"), "tec"], [em(F9, "Acertou"), "ding"], [em(F9, "machine"), "festa"], [em(F9, "treinando"), "pop"], [estC(F9) - 3 + .6, "tec"], [estC(F9) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1958", "#ec4899", "#500724")) return; const fr = em(F9, "Frank"), ex = em(F9, "exemplos"), er = em(F9, "Errou"), bo = em(F9, "botões"), ac = em(F9, "Acertou"), ma = em(F9, "machine"), pt = em(F9, "português"), tr = em(F9, "treinando"), fv = em(F9, "Mantém") + .2;
     g.save(); camera(t, [[.9, 640, 360, 1], [er, 700, 330, 1.12], [bo, 620, 380, 1.3], [ac, 700, 340, 1.1], [ma, 640, 360, 1]]); labPerceptron(t);
     const ang = t > bo ? Math.sin(t * 4) * .8 * cl(1 - (t - bo) / 2) + (t > bo + 1.5 ? 1 : 0) : 0; botaoPeso(620, 420, ang - .4, "BOTÃO 1"); botaoPeso(770, 420, -ang + .6, "BOTÃO 2"); botaoPeso(920, 420, ang * .5, "BOTÃO 3");
     g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 4; rr(300, 260, 100, 70, 10); g.fill(); g.stroke(); g.fillStyle = "#0f172a"; g.beginPath(); g.arc(350, 295, 24, 0, 7); g.fill(); g.fillStyle = "#38bdf8"; g.beginPath(); g.arc(350, 295, 10, 0, 7); g.fill(); g.fillStyle = "#475569"; g.fillRect(344, 330, 12, 140);
     if (t > ex) cartaoExemplo(200, 290, t < ac ? "▲" : "●", seg(t, ex, ex + .4)); if (t > er && t < ac) { xVermelho(1020, 220, 40, seg(t, er, er + .3)); g.fillStyle = "rgba(15,23,42,.92)"; rr(825, 278, 190, 34, 10); g.fill(); rotulo("disse ●, era ▲", 920, 300, "#fca5a5", 1); } if (t > ac) { visto(1020, 220, 44, seg(t, ac, ac + .3)); [0, 1, 2, 3].forEach(i => visto(960 + i * 46, 300, 18, seg(t, ac + .6 + i * .25, ac + .9 + i * .25))); }
     pioneiro(Object.assign({ x: 140, y: 470, s: .95, pisca: pisca(t), braco: -1.2 }, ROSEN)); cronobo(1180, 472, .5, t, { pecas: temPeca(t, fv) ? 5 : 4, brilho: [4, seg(t, fv + 1.9, fv + 2.5)], pisca: pisca(t) }); const peito = peitoTela(1180, 472, .5); g.restore();
     if (t > fr && t < er) { nomePlaca("Frank Rosenblatt", "a máquina: Perceptron", 300, 150, seg(t, fr, fr + .4)); if (t > ex) palavra("APRENDE COM EXEMPLOS", 760, 540, seg(t, ex, ex + .4), 44); }
     if (t > bo && t < ac) etiqueta("ERROU? AJUSTA OS BOTÕES", 770, 560, 770, 470, seg(t, bo, bo + .4));
     if (t > ma) { g.fillStyle = "rgba(10,16,36,.88)"; g.globalAlpha = seg(t, ma - .3, ma + .1); rr(220, 100, 840, t > pt ? 160 : 100, 22); g.fill(); g.globalAlpha = 1; g.textAlign = "center"; g.fillStyle = "#bae6fd"; g.font = `900 40px ${F}`; const tx = "🇺🇸 MACHINE LEARNING"; g.fillText(tx.slice(0, Math.ceil(tx.length * seg(t, ma - .2, ma + .8))), 640, 165);
       if (t > pt) { g.fillStyle = AMAR; g.font = `900 34px ${F}`; g.fillText("🇧🇷 = APRENDIZADO DE MÁQUINA", 640, 225); } if (t > tr) treinoJogo(640, 350, seg(t, tr, tr + 2.2), t); }
     placaClica(t, 4, fv, peito); relogioCena(9, t); } },
 { chip: "🚦 MITO OU VERDADE?", fala: F10, sfx: [[.1, "misterio"], [em(F10, "verdade"), "tec"], [em(F10, "Mito", 1), "alerta"], [em(F10, "Mito", 1) + .9, "voa"], [em(F10, "escolhem"), "pop"], [em(F10, "montam"), "pop"], [em(F10, "conferem"), "ding"]],
   draw(t, D) { const mi = em(F10, "Mito", 1), pe = em(F10, "pessoas"), ks = ["escolhem", "montam", "conferem"].map(w => em(F10, w));
     if (t < pe) momentoMito(t, F10, 1, 5, mi);
     else { fundoEscuro(t, "#0c4a6e"); palavra("QUEM FAZ A MÁQUINA APRENDER? PESSOAS!", 640, 140, seg(t, pe, pe + .4), 40);
       [["🗂️", "ESCOLHEM", "#0e7490"], ["🔧", "MONTAM", "#7c3aed"], ["✅", "CONFEREM", "#b45309"]].forEach(([e, l, c], i) => quadro(240 + i * 400, 390, seg(t, ks[i], ks[i] + .45), e, l, c, t, i));
       varalHUD(5, 0, t); }
     relogioCena(10, t); } },
 { chip: "O INVERNO DA IA", fala: F11, sfx: [[.1, "pop"], [em(F11, "fracos"), "desliga"], [em(F11, "sumiu"), "sumiu"], [em(F11, "inverno"), "misterio"], [em(F11, "desistiram"), "ding"], [em(F11, "viva"), "festa"]],
   draw(t, D) { const pr = em(F11, "Prometeram"), fr = em(F11, "fracos"), di = em(F11, "dinheiro"), su = em(F11, "sumiu"), iv = em(F11, "inverno"), ma = em(F11, "Mas"), de = em(F11, "desistiram"), vi = em(F11, "viva");
     const frio = seg(t, di, iv + 1) * (1 - seg(t, de, vi + .5)), luz = 10 - 10 * seg(t, pr, su + 1) + 10 * seg(t, ma, vi);
     g.save(); camera(t, [[0, 1600, 300, 1], [su, 1700, 330, 1.15], [ma, 1650, 320, 1]]); museu(t, luz, { janela: false, placas: false }); g.fillStyle = `rgba(147,197,253,${.25 * frio})`; g.fillRect(-1400, -600, 9000, 1900);
     cronobo(1700, 472, .8, t, { pecas: 5, frio, olhos: t < pr ? "normal" : t < ma ? (t > su ? "triste" : "susto") : "feliz", parado: frio > .7, pisca: pisca(t) }); if (t > su && t < ma) for (let i = 0; i < 8; i++) { const k = ((t - su) * .6 + i / 8) % 1; emo("💲", 1820 + i * 40 + k * 400, 330 - k * 330, 40); }
     if (t > ma) [1340, 2060].forEach((x, i) => { lampiao(x, 300, t); pioneiro({ x, y: 470, s: .85, pele: "#f1c7a0", cab: ["#57534e", "#d6d3d1"][i], estilo: ["curto", "ondulado"][i], roupa: "camisa", cor: ["#1e3a8a", "#0f766e"][i], calca: "#334155", pisca: pisca(t + i), braco: -1 }); });
     cordoes(t, 690); g.restore(); neve(t, Math.round(110 * frio)); vinheta(.6);
     if (t > pr && t < iv) { g.fillStyle = "rgba(10,16,36,.85)"; rr(40, 150, 480, 190, 20); g.fill(); g.fillStyle = "#86efac"; g.font = `800 26px ${F}`; g.textAlign = "left"; g.fillText("📣 prometeram demais", 70, 200); if (t > fr) { g.fillStyle = "#fca5a5"; g.fillText("💻 computadores fracos", 70, 250); } if (t > di) { g.fillStyle = "#fde68a"; g.fillText("💲 o dinheiro sumiu", 70, 300); } }
     if (t > iv && t < ma) palavra("❄️ INVERNO DA IA", 640, 160, seg(t, iv, iv + .4), 70); if (t > de) palavra("A IDEIA CONTINUOU VIVA!", 640, 150, seg(t, de, de + .4), 58);
     varalHUD(5, 0, t); relogioCena(11, t); } },
 { chip: "PLACA 6 · 1997, O XADREZ", fala: F12, sfx: [[.1, "zum"], [em(F12, "Deep"), "som"], [em(F12, "vence"), "festa"], [em(F12, "milhões"), "tec"], [em(F12, "Mas"), "sumiu"], [estC(F12) - 3 + .6, "tec"], [estC(F12) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "1997", "#ef4444", "#450a0a")) return; const db = em(F12, "Deep"), su = em(F12, "supercomputador"), gi = em(F12, "gigante"), ve = em(F12, "vence"), ka = em(F12, "Kasparov"), ca = em(F12, "calculava"), mi = em(F12, "milhões"), so = em(F12, "Mas"), fv = ve + .6;
     g.save(); camera(t, [[.9, 900, 320, 1.15], [ve, 640, 360, .95], [ka, 420, 330, 1.1], [ca, 980, 320, 1.1], [so, 760, 340, 1]]);
     g.fillStyle = "#0b0a24"; g.fillRect(-600, -400, 2500, 1500); for (let i = 0; i < 2; i++) { const a = Math.sin(t * 1.2 + i * 2) * .3; g.save(); g.translate(300 + i * 680, -60); g.rotate(a); const lg = g.createLinearGradient(0, 0, 0, 600); lg.addColorStop(0, "rgba(255,240,180,.3)"); lg.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(200, 600); g.lineTo(-200, 600); g.fill(); g.restore(); }
     g.fillStyle = "#312e81"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#1e1b4b"; rr(380, 330, 480, 30, 6); g.fill(); tabuleiroXadrez(460, 290, 40); emo("♚", 520, 300, 34); emo("♞", 700, 300, 34);
     pioneiro(Object.assign({ x: 330, y: 470, s: 1.05, pisca: pisca(t), braco: -1.5, boca: t > ve && t < ca ? "o" : "", bracoE: t > ve && t < ca ? 2.6 : .2 }, KASPAROV)); armarioDB(960, 470, t, 0); armarioDB(1090, 470, t, 1);
     cronobo(1190, 472, .5, t, { pecas: temPeca(t, fv) ? 6 : 5, brilho: [5, seg(t, fv + 1.9, fv + 2.5)], pisca: pisca(t) }); const peito = peitoTela(1190, 472, .5); g.restore();
     if (t > db && t < ve) { nomePlaca("Deep Blue", "supercomputador da IBM", 760, 150, seg(t, db, db + .4)); if (t > gi) etiqueta("COMPUTADOR GIGANTE E MUITO RÁPIDO", 640, 560, 760, 420, seg(t, gi, gi + .4)); }
     if (t > ve && t < ca) { g.fillStyle = "rgba(10,16,36,.88)"; rr(330, 110, 620, 90, 20); g.fill(); g.textAlign = "center"; g.font = `900 36px ${F}`; g.fillStyle = AMAR; g.fillText("1997 · DEEP BLUE VENCEU!", 640, 168); if (t > ka) nomePlaca("Garry Kasparov", "campeão mundial de xadrez", 400, 280, seg(t, ka, ka + .4)); }
     if (t > mi && t < so) palavra("MILHÕES DE JOGADAS POR SEGUNDO", 640, 150, seg(t, mi - .3, mi + .1), 44);
     if (t > so) etiqueta("MAS SÓ SABIA JOGAR XADREZ", 640, 150, 600, 280, seg(t, so + .3, so + .7)); placaClica(t, 5, fv, peito); relogioCena(12, t); } },
 { chip: "PLACA 7 · OS DADOS", fala: F13, legenda: F13.replace("Século vinte e um", "Século 21"), sfx: [[.1, "zum"], [em(F13, "Fei"), "pop"], [em(F13, "milhões"), "whoosh"], [em(F13, "camadas"), "pop"], [em(F13, "linhas"), "pop"], [em(F13, "formas"), "pop"], [em(F13, "gato"), "festa"], [em(F13, "deep"), "ding"], [estC(F13) - 3 + .6, "tec"], [estC(F13) - 3 + .8, "voa"]],
   draw(t, D) { if (entradaPorta(t, "SÉC. 21", "#06b6d4", "#083344")) return; const fe = em(F13, "Fei"), mi = em(F13, "milhões"), en = em(F13, "enxergar"), re = em(F13, "redes"), ca = em(F13, "camadas"), li = em(F13, "linhas"), fo = em(F13, "formas"), ul = em(F13, "última"), ga = em(F13, "gato"), dp = em(F13, "deep"), pt = em(F13, "português"), fv = ga + .2; let peito;
     if (t < re) { const z = t < mi ? 1.1 : lerp(1.1, .25, io2(seg(t, mi, en + .5))); g.save(); camera(t, [[.9, 640, 360, 1]]); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#083344"; g.fillRect(0, 0, W, H);
       MURAL_ROT = t < mi; g.save(); g.translate(640, 330); g.scale(z, z); g.translate(-640, -330); muralFotos(640 - 30 * 120 / 2 + 60, 330 - 18 * 120 / 2 + 60, 30, 18, 120, t); g.restore();
       if (t < mi) pioneiro(Object.assign({ x: 320, y: 640, s: 1.15, pisca: pisca(t), braco: -1.5 }, FEIFEI)); cronobo(1150, 640, .5, t, { pecas: 6, olhos: t > mi ? "susto" : "normal", pisca: pisca(t) }); g.restore();
       if (t > fe && t < mi) nomePlaca("Fei-Fei Li", "professora e pesquisadora", 320, 170, seg(t, fe, fe + .4)); if (t > mi) palavra("MILHÕES DE FOTOS COM NOME", 640, 160, seg(t, mi, mi + .4), 50); if (t > en) etiqueta("PARA O COMPUTADOR APRENDER A ENXERGAR", 640, 540, 640, 470, seg(t, en, en + .4)); }
     else { const k = t < li ? 1 : t < fo ? 2 : t < ul ? 3 : t < ga ? 4 : 5; g.save(); camera(t, [[re, 640, 330, .95], [li, 520, 330, 1.05], [ga, 680, 340, .95], [dp, 640, 360, .95]]); fundoEscuro(t, "#1e1b4b"); redeCamadas(110, 300, t, t > ca ? k : 0);
       cronobo(110, 610, .38, t, { pecas: temPeca(t, fv) ? 7 : 6, brilho: [6, seg(t, fv + 1.9, fv + 2.5)], olhos: t > ga ? "feliz" : "normal", pisca: pisca(t) }); peito = peitoTela(110, 610, .38); g.restore();
       if (t > re && t < dp) palavra("MUITAS CAMADAS", 640, 150, seg(t, re, re + .4), 54);
       if (t > dp) { g.fillStyle = "rgba(10,16,36,.9)"; rr(220, 100, 840, t > pt ? 160 : 100, 22); g.fill(); g.textAlign = "center"; g.fillStyle = "#bae6fd"; g.font = `900 40px ${F}`; g.fillText("🇺🇸 DEEP LEARNING", 640, 165); if (t > pt) { g.fillStyle = AMAR; g.font = `900 34px ${F}`; g.fillText("🇧🇷 = APRENDIZADO PROFUNDO", 640, 225); } } }
     if (peito) placaClica(t, 6, fv, peito); else varalHUD(6, 0, t); relogioCena(13, t); } },
 { chip: "PLACA 8 · DE 2017 ATÉ HOJE", fala: F14, legenda: F14.replace("oito peças", "8 peças"), sfx: [[.1, "zum"], [em(F14, "assistentes"), "pop"], [em(F14, "conversam"), "ding"], [em(F14, "Com") - .7 + .6, "tec"], [em(F14, "Com") - .7 + .8, "voa"], [em(F14, "falar"), "festa"]],
   draw(t, D) { const as = em(F14, "assistentes"), co = em(F14, "Com"), fa = em(F14, "falar"), fv = co - .7;
     g.save(); camera(t, [[0, 640, 360, 1], [co, 600, 340, 1.05]]); salaModerna(t); cronobo(400, 472, .75, t, { pecas: temPeca(t, fv) ? 8 : 7, brilho: [7, seg(t, fv + 1.9, fv + 2.5)], olhos: "feliz", fala: t > fa, pisca: pisca(t) }); const peito = peitoTela(400, 472, .75); g.restore();
     telaChat(1060, 462, .82, t, seg(t, as, as + 2.4)); if (t > as && t < co) palavra("ASSISTENTES QUE CONVERSAM", 640, 150, seg(t, as, as + .4), 50);
     if (t > fa) balao("Bip… Oi! Agora eu falo!", 420, 150, seg(t, fa, fa + .4)); placaClica(t, 7, fv, peito); relogioCena(14, t); } },
 { chip: "🚦 MITO OU VERDADE?", fala: F15, legenda: F15.replace("cento e oitenta anos", "180 anos"), sfx: [[.1, "misterio"], [em(F15, "robô"), "tec"], [em(F15, "Mito"), "alerta"], [em(F15, "Mito") + .9, "voa"], [em(F15, "construída"), "whoosh"], [em(F15, "oitenta"), "ding"], [em(F15, "turma"), "foto"]],
   draw(t, D) { const mi = em(F15, "Mito"), co = em(F15, "construída"), oi = em(F15, "oitenta"), na = em(F15, "Não"), tu = em(F15, "turma");
     if (t < co) momentoMito(t, F15, 2, 8, mi);
     else if (t < na) { g.save(); camera(t, [[co, 5100, 360, .55], [na, 5100, 330, .58]]); museu(t, 10, { placas: false, jx: 3780 }); varalMuseu(t, 1 - seg(t, co, co + 2.2), seg(t, co + 1.8, co + 2.6)); cordoes(t, 700); g.restore(); vinheta(.45);
       if (t > co + .3) palavra("A LINHA DO TEMPO DE PÉ!", 640, 170, seg(t, co + .3, co + .7), 54); if (t > oi) { g.fillStyle = "rgba(10,16,36,.9)"; rr(330, 520, 620, 66, 18); g.fill(); g.fillStyle = AMAR; g.font = `900 32px ${F}`; g.textAlign = "center"; g.fillText("1843 ➜ hoje: mais de 180 anos", 640, 564); } varalHUD(8, 0, t); }
     else { g.save(); camera(t, [[na, 640, 330, .95], [tu, 640, 360, .9]]); museu(t, 10, { janela: false, placas: false }); vitrine(640, 470, 1);
       if (t > tu) { const fila = [[ADA, "Ada Lovelace"], [{ cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c" }, "McCulloch e Pitts"], [TURING, "Alan Turing"], [MCCARTHY, "John McCarthy"], [ROSEN, "Frank Rosenblatt"], [{ cab: "#57534e", estilo: "curto", roupa: "terno", cor: "#334155", gravata: false }, "Karen Spärck Jones"], [FEIFEI, "Fei-Fei Li"], [{ cab: "#e5e7eb", estilo: "lisoLado", roupa: "camisa", cor: "#1e3a8a" }, "Hinton, LeCun e Bengio"]];
         fila.forEach(([o, nome], i) => { const x = i < 4 ? 80 + i * 120 : 840 + (i - 4) * 120, kk = seg(t, tu + i * .08, tu + i * .08 + .5); if (kk <= 0) return; pioneiro(Object.assign({ x, y: 470 + (1 - out(kk)) * 200, s: .85, pele: o.pele || "#f1c7a0", pisca: pisca(t + i), braco: -2.6, boca: "riso" }, o));
           if (kk >= 1) { g.fillStyle = "#fef3c7"; const l = quebra(nome, 15, 108, 800); rr(x - 57, 482, 114, 12 + l.length * 18, 8); g.fill(); g.fillStyle = CONT; g.textAlign = "center"; l.forEach((s2, j) => g.fillText(s2, x, 500 + j * 18)); } }); }
       cronobo(640, 466, .9, t, { pecas: 8, olhos: "feliz", pisca: pisca(t) }); fichaVitrine(900, 230, 1, t, t > tu); if (t > tu && t < tu + 1.2) { g.save(); g.globalAlpha = 1 - seg(t, tu, tu + 1.2); g.fillStyle = "#fff"; g.fillRect(-1400, -600, 9000, 1900); g.restore(); } g.restore();
       if (t < tu) palavra("NÃO EXISTE UM INVENTOR…", 640, 150, seg(t, na, na + .4), 58); else palavra("EXISTE UMA TURMA!", 640, 130, seg(t, tu, tu + .4), 72); varalHUD(8, 0, t); }
     relogioCena(15, t); } },
 { chip: "ONDE EU USO ISSO?", fala: F16, sfx: [[.1, "whoosh"], [em(F16, "vídeo"), "pop"], [em(F16, "rosto"), "pop"], [em(F16, "tradutor"), "pop"], [em(F16, "corretor"), "pop"], [em(F16, "mapa"), "pop"], [em(F16, "atenção"), "alerta"], [em(F16, "erra"), "sumiu"], [em(F16, "confira"), "ding"]],
   draw(t, D) { const at = em(F16, "atenção"), er = em(F16, "erra"), cf = em(F16, "antes");
     if (t < at) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fb923c"); gr.addColorStop(1, "#1e3a8a"); g.fillStyle = gr; g.fillRect(0, 0, W, H); luzQuente(640, 700, 500, .4); palavra("ONDE EU USO ISSO?", 640, 100, seg(t, 0, .4), 50);
       const it = [["vídeo", "▶️", "Vídeo recomendado", 4], ["rosto", "🔓", "Celular abre com o rosto", 6], ["tradutor", "🌐", "Tradutor", 7], ["corretor", "⌨️", "Corretor do teclado", 7], ["mapa", "🗺️", "Mapa desvia do trânsito", 4]];
       it.forEach(([w, e, l, p], i) => { const t0 = em(F16, w), k = seg(t, t0, t0 + .4); if (k <= 0) return; const z = back(cl(k)), x = i < 3 ? 250 + i * 390 : 445 + (i - 3) * 390, y = i < 3 ? 260 : 465; g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; rr(-170, -85, 340, 170, 22); g.fill();
         emo(e, -95, -5, 64); g.fillStyle = CONT; g.font = `800 19px ${F}`; g.textAlign = "left"; const pal = l.split(" "); g.fillText(pal.slice(0, 2).join(" "), -45, -10); g.fillText(pal.slice(2).join(" "), -45, 20); g.fillStyle = PECAS[p][1]; rr(80, -78, 82, 34, 10); g.fill(); emo(PECAS[p][2], 121, -60, 20); g.restore(); }); }
     else { g.save(); camera(t, [[at, 640, 330, 1.1], [cf, 640, 340, 1]]); museu(t, 10, { janela: false, placas: false }); cronobo(640, 472, .8, t, { pecas: 8, olhos: t > er && t < cf ? "susto" : "normal", fala: t < er, pisca: pisca(t) }); g.restore(); vinheta(.5);
       if (t < cf) { balao("Ada Lovelace inventou o celular!", 640, 150, seg(t, at, at + .4)); if (t > er) { carimbo("MITO!", 990, 280, seg(t, er, er + .4), "#dc2626", 70); etiqueta("A IA TAMBÉM ERRA", 330, 540, 520, 330, seg(t, er + .3, er + .7)); } }
       else palavra("ANTES DE ACREDITAR, CONFIRA!", 640, 150, seg(t, cf, cf + .4), 54); }
     relogioCena(16, t); } },
 { chip: "O MUSEU ABRE", fala: F17, sfx: [[.1, "sino"], [em(F17, "pé"), "ding"], [em(F17, "próxima"), "pop"], [em(F17, "seu"), "festa"]],
   draw(t, D) { const pe = em(F17, "pé"), pr = em(F17, "próxima"), se = em(F17, "seu");
     g.save(); camera(t, [[0, 4700, 330, .62], [pe, 5200, 340, .6], [pr, 6000, 330, .8], [D, 6050, 330, .82]]); museu(t, 10, { placas: false, jx: 3780 }); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(251,146,60,${.22 * seg(t, 0, 2)})`; g.fillRect(-1400, -600, 9000, 1900); g.restore();
     varalMuseu(t, 0, .7 + .3 * Math.sin(t * 2), seg(t, pr, pr + .6)); cronobo(6620, 466, .8, t, { pecas: 8, olhos: "feliz", pisca: pisca(t), bracoE: t > pr ? -2.6 : .25 }); encaixeVazio(6620, 466, .8, t, seg(t, pr, pr + .6)); cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.45);
     if (t > pe && t < se) palavra("A LINHA DO TEMPO ESTÁ DE PÉ!", 640, 150, seg(t, pe, pe + .4), 52); if (t > se) palavra("A PRÓXIMA PLACA PODE TER O SEU NOME", 640, 150, seg(t, se, se + .4), 42); relogioCanto(8, 0); } },
 { chip: "", fala: F18, sfx: [[.1, "whoosh"], [em(F18, "Missão"), "festa"]],
   draw(t, D) { fimCartao(t, "Aula especial · Quem inventou a IA?"); const m = em(F18, "Missão"); if (t > m) cumprida(t, m); } }
];
