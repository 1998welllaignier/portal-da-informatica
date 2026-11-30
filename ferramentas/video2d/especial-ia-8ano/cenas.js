/* ================= ⭐ Aula especial · Quem inventou a IA? · 8º ano — "Fato ou fake?" (29/11/2026) — peças reaproveitadas do 9º (só a engrenagem; a história é outra) =================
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
/* ---------- 🔎 peças próprias do 8º: a postagem viral, o caderno de detetive, o carimbo e o mural de provas ---------- */
function telaPost(w, h, t, comps, carimbo, comentario) { // desenha dentro da tela do celular (0,0 = canto)
  g.fillStyle = "#f8fafc"; g.fillRect(0, 0, w, h); g.fillStyle = "#e11d48"; g.fillRect(0, 0, w, 34); g.fillStyle = "#fff"; g.font = `800 15px ${F}`; g.textAlign = "left"; g.fillText("📢 POSTAGEM VIRAL", 10, 23);
  g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(24, 58, 14, 0, 7); g.fill(); if (!(carimbo > 0)) { g.fillStyle = "#64748b"; g.font = `700 12px ${F}`; g.fillText("@noticias_urgentes123", 44, 62);
  g.fillStyle = "#b91c1c"; g.font = `900 17px ${F}`; g.fillText("URGENTE!!!", 10, 98); } g.fillStyle = CONT; const LP = ["A inteligência artificial foi", "inventada por UM ÚNICO", "GÊNIO, numa ÚNICA NOITE!", "Compartilhe antes que", "apaguem!!!"];
  g.font = `700 14px ${F}`; const lw = Math.max(...LP.map(l => g.measureText(l).width)); if (lw > w - 20) g.font = `700 ${Math.floor(14 * (w - 20) / lw * 10) / 10}px ${F}`;   // cabe na tela do celular (29/11/2026)
  LP.forEach((l, i) => g.fillText(l, 10, 124 + i * 20));
  g.fillStyle = "#e2e8f0"; rr(10, h - 66, w - 20, 50, 10); g.fill(); g.fillStyle = "#0f172a"; g.font = `900 17px ${F}`; g.fillText(`🔁 ${comps.toLocaleString("pt-BR")}`, 20, h - 45); g.font = `700 12px ${F}`; g.fillText("compartilhamentos", 20, h - 26);
  if (comentario) { g.fillStyle = "#dcfce7"; rr(10, 226, w - 20, 66, 10); g.fill(); g.fillStyle = "#166534"; g.font = `800 12px ${F}`; ["✅ Checado: a IA foi construída", "por muita gente, em mais de", "180 anos. Fonte: as provas."].forEach((l, i) => g.fillText(l, 18, 246 + i * 17)); }
  if (carimbo > 0) { g.save(); g.translate(w / 2 + 14, 78); g.rotate(-.1); const z = 1 + 1.5 * (1 - out(cl(carimbo))); g.scale(z, z); g.globalAlpha = cl(carimbo * 2); g.strokeStyle = "#dc2626"; g.lineWidth = 5; rr(-62, -22, 124, 44, 9); g.stroke(); g.fillStyle = "#dc2626"; g.font = `900 30px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FAKE!", 0, 2); g.restore(); g.textBaseline = "alphabetic"; } }
function celularPost(x, y, s, t, comps, carimbo, comentario) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#111827"; g.strokeStyle = CONT; g.lineWidth = 5; rr(-110, -200, 220, 400, 30); g.fill(); g.stroke();
  g.save(); rr(-98, -186, 196, 372, 20); g.clip(); g.translate(-98, -186); telaPost(196, 372, t, comps, carimbo, comentario); g.restore();
  const vib = Math.sin(t * 40) > .6 && comps > 0 && !carimbo; if (vib) { g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 3; [-1, 1].forEach(sx => { g.beginPath(); g.moveTo(sx * 125, -40); g.lineTo(sx * 140, -20); g.moveTo(sx * 125, 0); g.lineTo(sx * 140, 20); g.stroke(); }); }
  g.restore(); }
function caderno(x, y, s, titulo, itens, k, marcados) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(s * z, s * z); g.fillStyle = "#fef9c3"; g.strokeStyle = "#92400e"; g.lineWidth = 5; rr(-210, -150, 420, 300, 12); g.fill(); g.stroke();
  g.fillStyle = "#b45309"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(-180 + i * 60, -150, 9, 0, 7); g.fill(); } g.strokeStyle = "rgba(59,130,246,.35)"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-200, -80 + i * 42); g.lineTo(200, -80 + i * 42); g.stroke(); }
  g.fillStyle = "#7c2d12"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(titulo, 0, -100); g.textAlign = "left";
  itens.forEach((it, i) => { const kk = cl(k * itens.length - i); if (kk <= 0) return; g.globalAlpha = kk; g.fillStyle = "#1e3a8a"; g.font = `italic 800 24px ${F}`; g.fillText(it, -180, -50 + i * 42); if (marcados && i < marcados) { g.fillStyle = "#16a34a"; g.font = `900 26px ${F}`; g.fillText("✔", 160, -50 + i * 42); } g.globalAlpha = 1; });
  g.restore(); }
function carimbo(txt, x, y, k, cor, tam) { if (k <= 0) return; const z = 1 + 2 * (1 - out(cl(k))); g.save(); g.translate(x, y); g.rotate(-.18); g.scale(z, z); g.globalAlpha = cl(k * 2); g.font = `900 ${tam || 80}px ${F}`; const w = g.measureText(txt).width + 50;
  g.strokeStyle = cor || "#dc2626"; g.lineWidth = 10; rr(-w / 2, -(tam || 80) * .7, w, (tam || 80) * 1.4, 16); g.stroke(); g.fillStyle = cor || "#dc2626"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4); g.restore(); g.textBaseline = "alphabetic"; }
const PROVAS_ANOS = ["1843", "1943", "1950", "1956", "1958", "1997", "2009", "2017"];
function muralProvas(t, k) { g.fillStyle = "#a16207"; g.strokeStyle = "#78350f"; g.lineWidth = 10; rr(120, 70, 1040, 460, 16); g.fill(); g.stroke(); g.fillStyle = "rgba(0,0,0,.12)"; for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(130 + rnd(i) * 1020, 80 + rnd(i + 3) * 440, 2, 0, 7); g.fill(); }
  const pos = PROVAS_ANOS.map((_, i) => [230 + (i % 4) * 270, 180 + Math.floor(i / 4) * 210]);
  g.strokeStyle = "#dc2626"; g.lineWidth = 4; for (let i = 0; i < 7; i++) { const kk = cl(k * 8 - i - 1); if (kk <= 0) continue; g.beginPath(); g.moveTo(pos[i][0], pos[i][1]); g.lineTo(lerp(pos[i][0], pos[i + 1][0], kk), lerp(pos[i][1], pos[i + 1][1], kk)); g.stroke(); }
  pos.forEach(([x, y], i) => { const kk = cl(k * 8 - i); if (kk <= 0) return; g.save(); g.translate(x, y); g.rotate((rnd(i) - .5) * .12); g.scale(back(kk), back(kk)); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 3; rr(-90, -60, 180, 120, 6); g.fill(); g.stroke();
    g.fillStyle = PECAS[i][1]; rr(-90, -60, 180, 34, 6); g.fill(); g.fillStyle = "#fff"; g.font = `900 20px ${F}`; g.textAlign = "center"; g.fillText(PROVAS_ANOS[i], 0, -36); emo(PECAS[i][2], 0, 6, 34); g.fillStyle = CONT; g.font = `800 15px ${F}`; g.fillText(PECAS[i][0], 0, 48);
    g.fillStyle = "#dc2626"; g.beginPath(); g.arc(0, -64, 9, 0, 7); g.fill(); g.restore(); }); }
function porteiro(x, y, t, abre) { g.save(); g.fillStyle = "#7c2d12"; g.strokeStyle = CONT; g.lineWidth = 6; rr(x + 40, y - 300, 160, 300, 8); g.fill(); g.stroke(); // batente
  const a = out(cl(abre)); if (a > 0) { luzQuente(x + 120, y - 150, 200, .5 * a); g.fillStyle = "#fde68a"; g.fillRect(x + 48, y - 292, 144, 292); for (let i = 0; i < 12; i++) { g.fillStyle = [AMAR, ROSA, VERDE, AZUL][i % 4]; g.fillRect(x + 60 + rnd(i) * 120, y - 280 + ((rnd(i + 2) * 260 + t * 80) % 260), 8, 5); } }
  g.fillStyle = "#92400e"; g.save(); g.translate(x + 48, y - 292); g.scale(1 - .85 * a, 1); g.fillRect(0, 0, 144, 292); g.fillStyle = "#fde68a"; g.beginPath(); g.arc(120, 150, 8, 0, 7); g.fill(); g.restore();
  g.fillStyle = "#facc15"; rr(x + 70, y - 340, 100, 34, 8); g.fill(); g.fillStyle = CONT; g.font = `900 18px ${F}`; g.textAlign = "center"; g.fillText("FESTA", x + 120, y - 316);
  boneco({ x, y, s: .95, camisa: "#111827", pisca: pisca(t), braco: a > .5 ? -1.6 : -.3, bracoE: .3 }); g.fillStyle = "#facc15"; rr(x - 30, y - 120, 60, 18, 5); g.fill(); g.fillStyle = CONT; g.font = `900 12px ${F}`; g.fillText("PORTEIRO", x, y - 107); g.restore(); }
function sinal(x, y, v, k) { if (k <= 0) return; g.fillStyle = v ? "#facc15" : "#475569"; g.strokeStyle = CONT; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = v ? CONT : "#e2e8f0"; g.font = `900 24px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(v), x, y + 1); g.textBaseline = "alphabetic"; }
function checklist(t, ks) { const it = [["🗣️", "Quem disse?"], ["📅", "Quando?"], ["🔗", "Qual é a fonte?"], ["🔎", "Outros sites confiáveis dizem o mesmo?"]];
  it.forEach(([e, l], i) => { const k = ks[i]; if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(640, 170 + i * 92); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = CONT; g.lineWidth = 4; rr(-400, -38, 800, 76, 18); g.fill(); g.stroke(); emo(e, -350, 2, 40); g.fillStyle = CONT; g.font = `800 30px ${F}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(l, -300, 2); g.fillStyle = "#16a34a"; g.font = `900 34px ${F}`; g.fillText("✔", 340, 2); g.restore(); g.textBaseline = "alphabetic"; }); }

/* ================= falas (iguais ao roteiro aprovado em 29/11/2026) ================= */
const F0 = "Quem inventou a inteligência artificial? Hoje à noite, essa pergunta vai virar um caso de investigação.",
  F1 = "Meia-noite no Museu da Inteligência Artificial. O Cronobô, o robô do tempo (crono vem do grego e quer dizer tempo, como em cronômetro), acorda e encontra um celular esquecido. Na tela, uma postagem que está se espalhando: a inteligência artificial foi inventada por um único gênio, numa única noite. Já tem milhares de compartilhamentos.",
  F2 = "Parece notícia. Mas será verdade? O Cronobô decide investigar antes de compartilhar. Cada sala do museu tem uma porta do tempo. A missão: visitar as épocas, juntar as provas e dar o veredito antes de o museu abrir: fato ou fake?",
  F3 = "Primeira pista: Londres, 1843. Ada Lovelace escreve notas sobre a Máquina Analítica, uma calculadora gigante de engrenagens que Charles Babbage projetou, mas que nunca foi construída. As notas dela são consideradas o primeiro programa de computador publicado. Programa é uma lista de ordens que a máquina segue, passo a passo. E ela avisa: essa máquina não cria nada sozinha.",
  F4 = "1943. Warren McCulloch e Walter Pitts descrevem o neurônio artificial com matemática. Pense num porteiro de festa: ele recebe vários sinais e só abre a porta se a soma passar de um limite. Abriu, um. Não abriu, zero.",
  F5 = "1950. Alan Turing pergunta se as máquinas podem pensar e propõe um jogo: um juiz conversa por escrito com uma pessoa e com uma máquina, sem ver nenhuma das duas. Se não descobrir quem é a máquina, ela passou. Até hoje, esse jogo é chamado de Teste de Turing.",
  F6 = "1956. No encontro de verão na Faculdade de Dartmouth, nos Estados Unidos, os cientistas usam um nome que John McCarthy tinha escrito no convite do ano anterior: inteligência artificial. Repare: o nome veio mais de cem anos depois da Ada.",
  F7 = "1958. Frank Rosenblatt apresenta o Perceptron, uma rede de neurônios artificiais que aprende com exemplos. Errou? Ajusta os pesos, que funcionam como botões de volume de cada sinal. Acertou? Mantém. Isso é aprendizado de máquina: a máquina melhora com exemplos, sem receber todas as regras prontas.",
  F8 = "Mas a empolgação foi grande demais. Prometeram máquinas inteligentes em poucos anos, e os computadores eram fracos demais para isso. Veio a decepção, e o dinheiro das pesquisas sumiu. Isso aconteceu duas vezes: mais ou menos de 1974 a 1980, e de novo no fim dos anos 1980. São os invernos da IA.",
  F9 = "Mas nem tudo parou. Nos anos 1970, Karen Spärck Jones criou uma ideia que os sites de busca usam até hoje: na hora de achar um texto, palavra rara vale mais. E Geoffrey Hinton, Yann LeCun e Yoshua Bengio continuaram apostando nas redes neurais, mesmo quando quase ninguém acreditava.",
  F10 = "1997, Nova York. O Deep Blue, um supercomputador da IBM, ou seja, um computador gigante e muito mais rápido que os comuns, enfrenta o campeão mundial de xadrez Garry Kasparov. Um ano antes, Kasparov tinha vencido. Na revanche, a máquina ganhou. A força dela era calcular muito rápido: cerca de 200 milhões de posições por segundo. Mas o Deep Blue só sabia jogar xadrez.",
  F11 = "Século vinte e um. A professora Fei-Fei Li aposta que, para a máquina aprender a enxergar, ela precisa de muitos exemplos. A equipe dela junta milhões de imagens com nome: o ImageNet, pronto em 2009. Em 2012, uma rede neural do laboratório de Hinton treina com essas imagens e dá um salto enorme.",
  F12 = "O segredo: redes com muitas camadas. Uma percebe linhas, outra formas, outra olhos e orelhas, até a última dizer: é um gato! É o aprendizado profundo, em inglês, deep learning. Hinton, LeCun e Bengio receberam o Prêmio Turing de 2018, chamado de Nobel da computação.",
  F13 = "Em 2017, pesquisadores do Google apresentam o Transformer, em que cada palavra presta atenção nas outras para entender o sentido. E, no fim de 2022, assistentes de IA que conversam chegam ao público. Um deles junta um milhão de usuários em cinco dias.",
  F14 = "Hora do veredito. Um único gênio, numa única noite? Fake! As provas mostram mais de cento e oitenta anos de história, com gente de vários países: Ada, McCulloch, Pitts, Turing, McCarthy, Rosenblatt, Karen, Fei-Fei, Hinton, LeCun, Bengio e muitos outros. Não existe um inventor da inteligência artificial. Existe uma turma.",
  F15 = "Mas tem mais um perigo. A própria IA pode inventar informação. Ela aprende padrões e, às vezes, completa a resposta com algo que parece certo, mas é falso. Isso se chama alucinação. Uma resposta inventada pela IA, compartilhada sem conferir, vira fake news em segundos.",
  F16 = "Por isso, o Cronobô criou a regra do detetive. Quem disse? Quando? Qual é a fonte? Outros sites confiáveis dizem o mesmo? Se não passar nessas perguntas, não compartilhe.",
  F17 = "Onde eu uso isso? Muito além do chat. No vídeo que aparece recomendado para você, no celular que desbloqueia com o seu rosto, no tradutor, no corretor do teclado, no filtro que manda o golpe para a caixa de spam e no mapa que desvia do trânsito.",
  F18 = "O sol nasce, o museu abre, e o Cronobô deixa no celular uma resposta checada, com fonte. E a próxima peça dessa história pode ser a sua.",
  F19 = "E você? Antes de compartilhar, vai checar? Missão cumprida!";

const CENAS = [
 { chip: "", fala: F0, sfx: [[.1, "zum"], [.8, "alerta"], [em(F0, "investigação"), "misterio"]],
   draw(t, D) { g.save(); camera(t, [[0, 1240, 330, 1.2], [D, 1500, 320, .95]]); museu(t, Math.min(10, t * 1.2), { placas: false }); celularPost(1700, 470, .45, t, Math.floor(t * 2300), 0); luzQuente(1700, 420, 260, .4); cordoes(t, 700); g.restore();
     [["URGENTE!!!", .6], ["COMPARTILHE!", 1.2], ["🔁 +1.000", 1.8]].forEach(([s2, t0], i) => { const k = seg(t, t0, t0 + .4); if (k > 0 && t < D - .5) { g.save(); g.globalAlpha = k; g.fillStyle = "#e11d48"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(s2, 300 + i * 340, 300 - k * 40); g.restore(); } });
     poeira(t, 40); vinheta(.6); abertura(t, "⭐ AULA ESPECIAL · MUSEU DA IA", "Quem inventou a IA?", "FATO", "OU FAKE?", 2.4); } },
 { chip: "O CELULAR ESQUECIDO", fala: F1, legenda: F1, sfx: [[.2, "sino"], [em(F1, "acorda"), "zum"], [em(F1, "celular"), "alerta"], [em(F1, "postagem"), "misterio"], [em(F1, "milhares"), "pop"]],
   draw(t, D) { const cr = em(F1, "Cronobô"), gr = em(F1, "grego"), ac = em(F1, "acorda"), ce = em(F1, "celular"), po = em(F1, "postagem"), mi = em(F1, "milhares");
     if (t < po) { g.save(); camera(t, [[0, 3420, 320, .9], [ac, 3560, 330, 1.15], [ce, 3460, 360, 1.15]]); museu(t, 10, { janela: false, placas: false }); vitrine(3560, 470, 1); fichaVitrine(3330, 290, seg(t, cr, cr + .6), t, false);
       cronobo(3560, 466, .9, t, { olhos: t < ac ? "desligado" : t > ce ? "susto" : "normal", pisca: pisca(t), parado: t < ac, pecas: 0 }); g.fillStyle = "#3f2a14"; rr(3300, 520, 260, 26, 6); g.fill(); celularPost(3420, 500, .18, t, 2000 + Math.floor(t * 900), 0); cordoes(t, 690); g.restore(); poeira(t, 40); vinheta(.55);
       if (t > cr && t < ce) { palavra("CRONOBÔ", 930, 180, seg(t, cr, cr + .4), 66); if (t > gr) nomePlaca("CRONO = TEMPO", "do grego chrónos, como em cronômetro", 930, 290, seg(t, gr, gr + .4)); } }
     else { fundoEscuro(t, "#111827"); celularPost(640, 365, 1.55 * back(seg(t, po, po + .5)) || .01, t, Math.floor(1800 + (t - po) * 4200), 0); if (t > mi) etiqueta("MILHARES DE COMPARTILHAMENTOS", 1040, 600 - 40, 790, 560 - 40, seg(t, mi, mi + .4)); }
     relogioCena(1, t); } },
 { chip: "A INVESTIGAÇÃO", fala: F2, sfx: [[.1, "misterio"], [em(F2, "investigar"), "pop"], [em(F2, "porta"), "zum"], [em(F2, "veredito"), "ding"]],
   draw(t, D) { const ve = em(F2, "verdade"), iv = em(F2, "investigar"), po = em(F2, "porta"), mi = em(F2, "missão"), vd = em(F2, "veredito");
     g.save(); camera(t, [[0, 3460, 320, 1.05], [po, 2900, 300, .85], [D, 2600, 300, .78]]); museu(t, 10, { janela: false, placas: false }); cronobo(3460 - 600 * seg(t, po, D), 470, .8, t, { olhos: t < iv ? "susto" : "normal", pisca: pisca(t), bracoD: t > iv && t < po ? -2.2 : -.25 }); cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.55);
     if (t > ve && t < iv) palavra("SERÁ VERDADE?", 640, 180, seg(t, ve, ve + .4), 70);
     if (t > iv && t < po) caderno(640, 300, .95, "🔎 CASO: QUEM INVENTOU A IA?", ["Quem? ", "Quando?", "Qual é a fonte?"], seg(t, iv, iv + 1.6));
     if (t > po && t < mi) palavra("PORTA DO TEMPO", 640, 150, seg(t, po, po + .4), 60); if (t > mi && t < vd) mapaMuseu(640, 150, seg(t, mi, mi + .4), 0, -1);
     if (t > vd) { palavra("FATO OU FAKE?", 640, 330, seg(t, vd, vd + .4), 76); } relogioCena(2, t); } },
 { chip: "PROVA 1 · LONDRES, 1843", fala: F3, sfx: [[.1, "zum"], [em(F3, "Ada"), "ding"], [em(F3, "Babbage"), "pop"], [em(F3, "nunca"), "sumiu"], [em(F3, "Programa", 0), "pop"], [em(F3, "avisa"), "alerta"]],
   draw(t, D) { if (entradaPorta(t, "1843", "#f59e0b", "#3b1d0e")) return; const ad = em(F3, "Ada"), ba = em(F3, "Babbage"), nu = em(F3, "nunca"), pr = em(F3, "primeiro"), pg = em(F3, "Programa", 0), av = em(F3, "avisa"), fim = D * .86;
     g.save(); camera(t, [[.9, 820, 340, 1.15], [ba, 480, 320, 1.1], [nu, 520, 330, 1], [pr, 820, 340, 1.2], [av, 760, 340, 1.05]]); salaVitoriana(t); maquinaAnalitica(430, 470, .95, t * (t > nu && t < pr ? .15 : 1)); pioneiro(Object.assign({ x: 150, y: 470, s: 1, pisca: pisca(t + .7), braco: -1.3 }, BABB));
     g.fillStyle = "#7c2d12"; rr(760, 360, 260, 20, 6); g.fill(); g.strokeStyle = CONT; g.lineWidth = 4; g.stroke(); g.fillRect(780, 380, 14, 90); g.fillRect(986, 380, 14, 90); g.fillStyle = "#fffbeb"; rr(820, 330, 120, 32, 4); g.fill(); g.stroke();
     ada({ x: 900, y: 470, s: 1.05, pisca: pisca(t + .3), braco: t > av ? -2.4 : -.6, olhar: -1, boca: t > av && t < fim ? "o" : "" }); const temP = t > fim + 1.05; cronobo(1140, 472, .62, t, { pecas: temP ? 1 : 0, brilho: [0, seg(t, fim + 1.05, fim + 1.7)], olhos: t > pr && t < pg ? "susto" : "normal", pisca: pisca(t) });
     if (t > fim && !temP) cartaoPerfurado(880, 300, .6, Math.sin(t * 3) * .2); ganhaPeca(t, 0, fim, [880, 1140], [300, 340], [880, 200]); luzQuente(120, 290, 260, .3); luzQuente(1220, 290, 260, .3); g.restore(); poeira(t, 35, "#fcd34d"); vinheta(.65);
     if (t > ad && t < ba) nomePlaca("Ada Lovelace", "escreveu as notas, 1843", 820, 150, seg(t, ad, ad + .4)); if (t > ba && t < pr) { nomePlaca("Charles Babbage", "projetou a máquina", 300, 170, seg(t, ba, ba + .4)); if (t > nu) palavra("NUNCA FOI CONSTRUÍDA", 640, 520, seg(t, nu, nu + .4), 50); }
     if (t > pr && t < pg) palavra("1º PROGRAMA PUBLICADO", 640, 520, seg(t, pr, pr + .4), 50); if (t > pg && t < av) { palavra("PROGRAMA", 640, 130, seg(t, pg, pg + .4), 68); etiqueta("LISTA DE ORDENS, PASSO A PASSO", 640, 520, 820, 330, seg(t, pg + .3, pg + .7)); }
     if (t > av) balao("Ela não cria nada sozinha.", 560, 180, seg(t, av, av + .4)); relogioCena(3, t); } },
 { chip: "PROVA 2 · 1943, O PORTEIRO", fala: F4, legenda: F4.replace("Abriu, um. Não abriu, zero.", "Abriu, 1. Não abriu, 0."), sfx: [[.1, "zum"], [em(F4, "McCulloch"), "pop"], [em(F4, "porteiro"), "festa"], [em(F4, "soma"), "pop"], [em(F4, "Abriu"), "ding"], [em(F4, "zero"), "desliga"]],
   draw(t, D) { if (entradaPorta(t, "1943", "#22c55e", "#052e16")) return; const mc = em(F4, "McCulloch"), ne = em(F4, "neurônio"), pt = em(F4, "porteiro"), so = em(F4, "soma"), ab = em(F4, "Abriu"), na = em(F4, "Não"), fim = D * .88;
     g.save(); camera(t, [[.9, 640, 340, 1], [pt, 600, 330, 1.05], [ab, 640, 330, 1.12], [na, 640, 330, 1.05]]); labEscuro(t);
     if (t < pt) { pioneiro({ x: 760, y: 470, s: .95, pele: "#f1c7a0", cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c", gravata: "#991b1b", braco: -1.2, pisca: pisca(t) }); pioneiro({ x: 940, y: 470, s: .85, pele: "#f1c7a0", cab: "#57534e", estilo: "curto", roupa: "camisa", cor: "#e2e8f0", calca: "#475569", braco: -.6, pisca: pisca(t + .5) }); if (t > ne) neuronioBio(330, 260, .9, t, 1); }
     else { const caso2 = t > na, ent = caso2 ? [1, 0, 0] : [1, 1, 0], ch = caso2 ? seg(t, na, na + 1) : seg(t, so - .4, so + .8); ent.forEach((v, i) => { const x = lerp(330, 600, ch), y = 200 + i * 90; sinal(x, lerp(y, 330, ch * .6), v, 1); });
       const soma = ent.reduce((a, b) => a + b, 0); porteiro(760, 470, t, caso2 ? 0 : seg(t, ab - .3, ab + .3)); if (ch >= 1) { g.fillStyle = "rgba(10,16,36,.85)"; rr(420, 120, 260, 70, 14); g.fill(); g.fillStyle = "#fff"; g.font = `900 28px ${F}`; g.textAlign = "center"; g.fillText(`soma ${soma} · limite 2`, 550, 166); } }
     const temP = t > fim + 1.05; cronobo(170, 472, .5, t, { pecas: temP ? 2 : 1, brilho: [1, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t), olhos: t > ab && t < na ? "feliz" : "normal" }); if (temP) faisca(170, 472 - 330 * .5, t, 1); ganhaPeca(t, 1, fim, [700, 170], [250, 380], [430, 110]); g.restore();
     if (t > mc && t < pt) { nomePlaca("Warren McCulloch", "estudava o cérebro", 760, 140, seg(t, mc, mc + .4)); nomePlaca("Walter Pitts", "gênio da lógica", 980, 230, seg(t, mc + .8, mc + 1.2)); if (t > ne) palavra("NEURÔNIO ARTIFICIAL", 400, 540, seg(t, ne, ne + .4), 48); }
     if (t > ab && t < na) carimbo("ABRIU = 1", 1080, 200, seg(t, ab, ab + .4), "#16a34a", 46); if (t > na + 1) carimbo("FECHADA = 0", 895, 262, seg(t, na + 1, na + 1.4), "#dc2626", 46); relogioCena(4, t); } },
 { chip: "PROVA 3 · 1950, O JOGO", fala: F5, legenda: F5, sfx: [[.1, "zum"], [em(F5, "Turing"), "pop"], [em(F5, "jogo"), "festa"], [em(F5, "juiz"), "pop"], [em(F5, "passou"), "ding"], [em(F5, "Teste"), "ding"]],
   draw(t, D) { if (entradaPorta(t, "1950", "#3b82f6", "#172554")) return; const tu = em(F5, "Turing"), jo = em(F5, "jogo"), ju = em(F5, "juiz"), pe = em(F5, "pessoa"), ma = em(F5, "máquina", 1), pa = em(F5, "passou"), te = em(F5, "Teste"), fim = pa + .3;
     g.save(); if (t < ju) { camera(t, [[.9, 640, 360, 1], [tu, 640, 330, 1.12]]); escritorioIngles(t); maquinaEscrever(540, 370, 1); pioneiro(Object.assign({ x: 700, y: 470, s: 1.05, pisca: pisca(t), braco: t > jo ? -2.4 : -.8, boca: t > jo ? "riso" : "", olhar: -1 }, TURING)); cronobo(1020, 472, .6, t, { pecas: 2, pisca: pisca(t) }); }
     else { camera(t, [[ju, 400, 330, 1.12], [pe, 860, 330, 1.05], [pa, 640, 360, 1]]); g.fillStyle = "#1e293b"; g.fillRect(-600, -400, 2500, 1500); g.fillStyle = "#334155"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#475569"; g.fillRect(590, 60, 30, 410); g.fillStyle = "#713f12"; rr(150, 360, 340, 20, 6); g.fill();
       boneco({ x: 260, y: 470, s: .95, camisa: "#a855f7", braco: -1.2, pisca: pisca(t), boca: t > pa ? "o" : "" }); maquinaEscrever(400, 350, .8); portaFechada(780, 470, "A", seg(t, pe, pe + .6), "pessoa", t); portaFechada(1020, 470, "B", seg(t, ma, ma + .6), "maquina", t);
       ["Gosta de pizza?", "Quanto é 2 + 2?"].forEach((q, i) => { const t0 = ju + .5 + i * 1.3; bilheteVoa(400, 330, i ? 1020 : 780, 400, seg(t, t0, t0 + 1.1), q); });
       const temP = t > fim + 1.05; cronobo(1200, 472, .5, t, { pecas: temP ? 3 : 2, brilho: [2, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t) }); ganhaPeca(t, 2, fim, [640, 1200], [200, 380]);
       if (t > pe) etiqueta("PESSOA", 780, 110, 780, 180, seg(t, pe, pe + .4)); if (t > ma) etiqueta("MÁQUINA", 1020, 110, 1020, 180, seg(t, ma, ma + .4)); }   // etiquetas dentro da câmera: acompanham as portas (29/11/2026)
     g.restore(); if (t > tu && t < jo) nomePlaca("Alan Turing", "matemático inglês", 760, 140, seg(t, tu, tu + .4)); if (t > jo && t < ju) palavra("AS MÁQUINAS PODEM PENSAR?", 640, 150, seg(t, jo - .8, jo - .4), 52);
     if (t > ju && t < pa) nomePlaca("JUIZ", "conversa só por escrito", 260, 150, seg(t, ju, ju + .4));
     if (t > te) palavra("TESTE DE TURING", 640, 560, seg(t, te, te + .4), 60); relogioCena(5, t); } },
 { chip: "PROVA 4 · 1956, O NOME", fala: F6, legenda: F6.replace("mais de cem anos", "mais de 100 anos"), sfx: [[.1, "zum"], [em(F6, "verão"), "pop"], [em(F6, "convite"), "foto"], [em(F6, "inteligência"), "festa"], [em(F6, "Repare"), "ding"]],
   draw(t, D) { if (entradaPorta(t, "1956", "#a855f7", "#3b0764")) return; const ve = em(F6, "verão"), co = em(F6, "convite"), ia = em(F6, "inteligência"), re = em(F6, "Repare"), fim = D * .88, dentro = co - .3;
     g.save(); if (t < dentro) { camera(t, [[.9, 640, 300, .9], [ve, 640, 260, 1.05], [dentro, 640, 240, 1.5]]); campusVerao(t); [380, 520, 760, 900].forEach((x, i) => boneco({ x, y: 470, s: .7, camisa: ["#1e293b", "#334155", "#475569", "#0f172a"][i], pisca: pisca(t + i) })); cronobo(1120, 470, .5, t, { pecas: 3, pisca: pisca(t) }); }
     else { camera(t, [[dentro, 640, 300, 1.15], [re, 640, 300, 1]]); salaAula50(t); const kk = seg(t, ia - .2, ia + 1.4), txt = "ARTIFICIAL INTELLIGENCE"; g.fillStyle = "#f8fafc"; g.font = `700 50px ${F}`; g.textAlign = "center"; g.fillText(txt.slice(0, Math.floor(kk * txt.length)), 640, 170); if (t > ia + 1.2) { g.fillStyle = "#fde68a"; g.font = `700 36px ${F}`; g.fillText("= INTELIGÊNCIA ARTIFICIAL", 640, 240); }
       pioneiro(Object.assign({ x: 640, y: 470, s: 1, pisca: pisca(t), braco: t > ia && t < re ? -2.7 : -.5 }, MCCARTHY)); [260, 380, 900].forEach((x, i) => boneco({ x, y: 470, s: .85, camisa: ["#334155", "#7c2d12", "#1e3a8a"][i], pisca: pisca(t + i * .6) }));
       const temP = t > fim + 1.05; cronobo(1180, 472, .5, t, { pecas: temP ? 4 : 3, brilho: [3, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t) }); ganhaPeca(t, 3, fim, [640, 1180], [200, 380]); }
     g.restore(); if (t > co && t < ia) nomePlaca("John McCarthy", "escreveu o convite (1955)", 640, 540, seg(t, co, co + .4));
     if (t > re && t < fim + 1) { g.fillStyle = "rgba(10,16,36,.88)"; rr(240, 470, 800, 110, 20); g.fill(); g.fillStyle = AMAR; g.font = `900 34px ${F}`; g.textAlign = "center"; g.fillText("1843 ➜ 1956", 640, 520); g.fillStyle = "#fff"; g.font = `700 22px ${F}`; g.fillText("o nome veio mais de 100 anos depois da Ada", 640, 558); } relogioCena(6, t); } },
 { chip: "PROVA 5 · 1958, O PERCEPTRON", fala: F7, sfx: [[.1, "zum"], [em(F7, "Perceptron"), "pop"], [em(F7, "Errou"), "alerta"], [em(F7, "pesos"), "tec"], [em(F7, "Acertou"), "ding"], [em(F7, "aprendizado"), "festa"]],
   draw(t, D) { if (entradaPorta(t, "1958", "#ec4899", "#500724")) return; const pc = em(F7, "Perceptron"), ex = em(F7, "exemplos"), er = em(F7, "Errou"), pe = em(F7, "pesos"), ac = em(F7, "Acertou"), ap = em(F7, "aprendizado"), fim = D * .9;
     g.save(); camera(t, [[.9, 640, 360, 1], [er, 700, 330, 1.12], [pe, 600, 380, 1.35], [ac, 700, 340, 1.1], [ap, 640, 360, 1]]); labPerceptron(t);
     const ang = t > pe ? Math.sin(t * 4) * .8 * cl(1 - (t - pe) / 2) + (t > pe + 1.5 ? 1 : 0) : 0; botaoPeso(620, 420, ang - .4, "PESO 1"); botaoPeso(770, 420, -ang + .6, "PESO 2"); botaoPeso(920, 420, ang * .5, "PESO 3");
     g.fillStyle = "#94a3b8"; g.strokeStyle = CONT; g.lineWidth = 4; rr(300, 260, 100, 70, 10); g.fill(); g.stroke(); g.fillStyle = "#0f172a"; g.beginPath(); g.arc(350, 295, 24, 0, 7); g.fill(); g.fillStyle = "#38bdf8"; g.beginPath(); g.arc(350, 295, 10, 0, 7); g.fill(); g.fillStyle = "#475569"; g.fillRect(344, 330, 12, 140);
     if (t > ex) cartaoExemplo(200, 290, t > ex && t < ac ? "▲" : "●", seg(t, ex, ex + .4)); if (t > er && t < ac) { xVermelho(1020, 220, 40, seg(t, er, er + .3)); g.fillStyle = "rgba(15,23,42,.92)"; rr(825, 278, 190, 34, 10); g.fill(); rotulo("disse ●, era ▲", 920, 300, "#fca5a5", 1); } if (t > ac) { visto(1020, 220, 44, seg(t, ac, ac + .3)); [0, 1, 2, 3].forEach(i => visto(960 + i * 46, 300, 18, seg(t, ac + .6 + i * .25, ac + .9 + i * .25))); }
     pioneiro(Object.assign({ x: 140, y: 470, s: .95, pisca: pisca(t), braco: -1.2 }, ROSEN)); const temP = t > fim + 1.05; cronobo(1180, 472, .5, t, { pecas: temP ? 5 : 4, brilho: [4, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t) }); ganhaPeca(t, 4, fim, [770, 1180], [200, 380]); g.restore();
     if (t > pc && t < er) nomePlaca("Frank Rosenblatt", "apresentou o Perceptron", 300, 150, seg(t, pc, pc + .4)); if (t > pe && t < ac) etiqueta("PESOS = BOTÕES DE VOLUME", 770, 560, 770, 470, seg(t, pe, pe + .4)); if (t > ap) palavra("APRENDIZADO DE MÁQUINA", 640, 120, seg(t, ap, ap + .4), 54); relogioCena(7, t); } },
 { chip: "O INVERNO DA IA", fala: F8, legenda: F8.replace("duas vezes", "2 vezes"), sfx: [[.1, "pop"], [em(F8, "decepção"), "misterio"], [em(F8, "sumiu"), "sumiu"], [em(F8, "invernos"), "desliga"]],
   draw(t, D) { const pr = em(F8, "Prometeram"), fr = em(F8, "fracos"), de = em(F8, "decepção"), su = em(F8, "sumiu"), du = em(F8, "duas"), fi = em(F8, "fim"), inv = em(F8, "invernos"), luz = 10 - 10 * seg(t, de, su + 1);
     g.save(); camera(t, [[0, 1600, 300, 1], [de, 1650, 320, 1.05], [su, 1700, 330, 1.2], [inv, 1600, 300, .95]]); museu(t, luz, { janela: false, placas: false }); g.fillStyle = `rgba(147,197,253,${.25 * seg(t, de, de + 2)})`; g.fillRect(-1400, -600, 5200, 1900);
     cronobo(1700, 472, .8, t, { pecas: 5, frio: seg(t, de + 1, su + 2), olhos: t < de ? "feliz" : t > su ? "triste" : "susto", parado: t > su, pisca: pisca(t) }); if (t > su) for (let i = 0; i < 8; i++) { const k = ((t - su) * .6 + i / 8) % 1; emo("💲", 1820 + i * 40 + k * 400, 330 - k * 330, 40); }
     cordoes(t, 690); g.restore(); neve(t, 20 + 90 * seg(t, de, de + 2)); vinheta(.6);
     if (t > pr && t < de) { g.fillStyle = "rgba(10,16,36,.85)"; rr(60, 140, 520, 130, 20); g.fill(); g.fillStyle = "#86efac"; g.font = `800 26px ${F}`; g.textAlign = "center"; g.fillText("📣 \"Em poucos anos!\"", 320, 192); if (t > fr) { g.fillStyle = "#fca5a5"; g.fillText("💻 computadores fracos", 320, 238); } }
     if (t > du && t < inv) { g.fillStyle = "rgba(10,16,36,.85)"; rr(40, 150, 440, 120, 20); g.fill(); g.fillStyle = AMAR; g.font = `900 32px ${F}`; g.textAlign = "center"; g.fillText("❄️ 1974 a 1980", 260, 198); if (t > fi) { g.fillStyle = "#bfdbfe"; g.fillText("❄️ fim dos anos 1980", 260, 246); } }
     if (t > inv) palavra("INVERNOS DA IA", 640, 180, seg(t, inv, inv + .4), 74); relogioCena(8, t); } },
 { chip: "QUEM NÃO DESISTIU", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "Karen"), "pop"], [em(F9, "rara"), "ding"], [em(F9, "Hinton"), "pop"], [em(F9, "LeCun"), "pop"], [em(F9, "Bengio"), "pop"], [em(F9, "acreditava"), "som"]],
   draw(t, D) { const ka = em(F9, "Karen"), ra = em(F9, "rara"), hi = em(F9, "Hinton"), le = em(F9, "LeCun"), be = em(F9, "Bengio"), co = em(F9, "continuaram");
     g.save(); camera(t, [[0, 400, 330, 1.15], [ra, 420, 300, 1.3], [hi, 860, 330, 1], [co, 800, 330, .95]]); g.fillStyle = "#0b1226"; g.fillRect(-600, -400, 2600, 1500); g.fillStyle = "#e2e8f0"; g.fillRect(-600, 470, 2600, 600);
     lampiao(300, 300, t); pioneiro({ x: 300, y: 470, s: 1, pele: "#f1c7a0", cab: "#57534e", estilo: "curto", roupa: "terno", cor: "#334155", gravata: false, pisca: pisca(t), braco: -1.4 });
     if (t > ka && t < hi + 1) { g.fillStyle = "#fffbeb"; g.strokeStyle = CONT; g.lineWidth = 4; rr(400, 160, 300, 180, 8); g.fill(); g.stroke(); ["o", "de", "a", "que", "o", "e", "de"].forEach((p, i) => { g.fillStyle = "#94a3b8"; g.font = `600 20px ${F}`; g.textAlign = "left"; g.fillText(p, 430 + (i % 4) * 66, 205 + Math.floor(i / 4) * 46); }); g.fillStyle = t > ra ? "#b45309" : "#94a3b8"; g.font = `${t > ra ? 900 : 600} ${t > ra ? 30 : 20}px ${F}`; g.fillText("algoritmo", 430, 310); if (t > ra) lupa(620, 260, .9); }
     [[800, hi, "#e5e7eb", "lisoLado", false], [1000, le, "#1c1917", "curto", true], [1200, be, "#d6d3d1", "ondulado", false]].forEach(([x, t0, cab, est, ocu], i) => { if (t < hi - .3) return; lampiao(x, 300, t); pioneiro({ x, y: 470, s: .9, pele: "#f1c7a0", cab, estilo: est, oculos: ocu, roupa: "camisa", cor: ["#1e3a8a", "#0f766e", "#7c2d12"][i], calca: "#334155", pisca: pisca(t + i), braco: -1 }); });
     cronobo(120, 472, .55, t, { pecas: 5, frio: 1 - seg(t, ka, co), olhos: t > co ? "feliz" : "normal", pisca: pisca(t) }); g.restore(); neve(t, 40); vinheta(.55);
     if (t > ka && t < hi) { nomePlaca("Karen Spärck Jones", "britânica, anos 1970", 260, 110, seg(t, ka, ka + .4)); if (t > ra) palavra("PALAVRA RARA VALE MAIS", 640, 560, seg(t, ra, ra + .4), 46); }
     [["Geoffrey Hinton", hi, 640], ["Yann LeCun", le, 860], ["Yoshua Bengio", be, 1080]].forEach(([n, t0, x]) => { if (t > t0) nomePlaca(n, "", x, 120 + (x === 860 ? 50 : 0), seg(t, t0, t0 + .4)); }); relogioCena(9, t); } },
 { chip: "PROVA 6 · NOVA YORK, 1997", fala: F10, legenda: F10.replace("Um ano antes", "1 ano antes"), sfx: [[.1, "zum"], [em(F10, "Deep"), "som"], [em(F10, "Kasparov"), "pop"], [em(F10, "revanche"), "misterio"], [em(F10, "ganhou"), "festa"], [em(F10, "milhões"), "tec"], [em(F10, "só", 1), "sumiu"]],
   draw(t, D) { if (entradaPorta(t, "1997", "#ef4444", "#450a0a")) return; const db = em(F10, "Deep"), su = em(F10, "supercomputador"), ka = em(F10, "Kasparov"), um = em(F10, "Um", 2), re = em(F10, "revanche"), ga = em(F10, "ganhou"), fo = em(F10, "força"), mi = em(F10, "milhões"), so = em(F10, "Mas", 0), fim = D * .9;
     g.save(); camera(t, [[.9, 900, 320, 1.15], [ka, 420, 330, 1.15], [um, 640, 360, .95], [mi, 980, 320, 1.1], [so, 760, 340, 1]]);
     g.fillStyle = "#0b0a24"; g.fillRect(-600, -400, 2500, 1500); for (let i = 0; i < 2; i++) { const a = Math.sin(t * 1.2 + i * 2) * .3; g.save(); g.translate(300 + i * 680, -60); g.rotate(a); const lg = g.createLinearGradient(0, 0, 0, 600); lg.addColorStop(0, "rgba(255,240,180,.3)"); lg.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(200, 600); g.lineTo(-200, 600); g.fill(); g.restore(); }
     g.fillStyle = "#312e81"; g.fillRect(-600, 470, 2500, 600); g.fillStyle = "#1e1b4b"; rr(380, 330, 480, 30, 6); g.fill(); tabuleiroXadrez(460, 290, 40); emo("♚", 520, 300, 34); emo("♞", 700, 300, 34);
     pioneiro(Object.assign({ x: 330, y: 470, s: 1.05, pisca: pisca(t), braco: -1.5, boca: t > ga && t < mi ? "o" : "", bracoE: t > ga && t < mi ? 2.6 : .2 }, KASPAROV)); armarioDB(960, 470, t, 0); armarioDB(1090, 470, t, 1);
     const temP = t > fim + 1.05; cronobo(1190, 472, .5, t, { pecas: temP ? 6 : 5, brilho: [5, seg(t, fim + 1.05, fim + 1.7)], pisca: pisca(t) }); ganhaPeca(t, 5, fim, [610, 1190], [270, 380], [930, 560]); g.restore();
     if (t > db && t < ka) { nomePlaca("Deep Blue", "supercomputador da IBM", 760, 140, seg(t, db, db + .4)); if (t > su) etiqueta("COMPUTADOR GIGANTE E RAPIDÍSSIMO", 640, 560, 760, 420, seg(t, su + .6, su + 1)); }
     if (t > ka && t < um) nomePlaca("Garry Kasparov", "campeão mundial de xadrez", 400, 140, seg(t, ka, ka + .4));
     if (t > um && t < fo) { g.fillStyle = "rgba(10,16,36,.88)"; rr(300, 100, 680, 150, 20); g.fill(); g.textAlign = "center"; g.font = `900 34px ${F}`; g.fillStyle = "#fff"; g.fillText("1996 · Kasparov 4 × 2", 640, 160); if (t > re) { g.fillStyle = AMAR; g.fillText(t > ga ? "1997 · Deep Blue 3½ × 2½" : "1997 · revanche…", 640, 214); } }
     if (t > mi && t < so) { const n = Math.floor(200 * seg(t, mi - .6, mi + .8)); palavra(`${n} MILHÕES DE POSIÇÕES/SEGUNDO`, 640, 140, seg(t, mi - .6, mi - .2), 42); }
     if (t > so) etiqueta("SÓ SABIA JOGAR XADREZ", 640, 140, 880, 280, seg(t, so + .5, so + .9)); relogioCena(10, t); } },
 { chip: "OS DADOS", fala: F11, legenda: F11.replace("Século vinte e um", "Século 21"), sfx: [[.1, "zum"], [em(F11, "Fei-Fei"), "pop"], [em(F11, "milhões"), "whoosh"], [em(F11, "ImageNet"), "ding"], [em(F11, "salto"), "festa"]],
   draw(t, D) { if (entradaPorta(t, "SÉC. 21", "#06b6d4", "#083344")) return; const fe = em(F11, "Fei-Fei"), mu = em(F11, "muitos"), mi = em(F11, "milhões"), im = em(F11, "ImageNet"), d12 = em(F11, "2012"), sa = em(F11, "salto");
     const z = t < mi ? 1.1 : lerp(1.1, .22, io2(seg(t, mi, im))); g.save(); camera(t, [[.9, 640, 360, 1]]); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#083344"; g.fillRect(0, 0, W, H);
     MURAL_ROT = t < mi; g.save(); g.translate(640, 330); g.scale(z, z); g.translate(-640, -330); muralFotos(640 - 30 * 120 / 2 + 60, 330 - 18 * 120 / 2 + 60, 30, 18, 120, t); g.restore();
     if (t < mi) pioneiro(Object.assign({ x: 320, y: 640, s: 1.15, pisca: pisca(t), braco: -1.5 }, FEIFEI)); cronobo(1150, 680, .55, t, { pecas: 6, olhos: t > mi ? "susto" : "normal", pisca: pisca(t) }); g.restore();
     if (t > fe && t < mi) { nomePlaca("Fei-Fei Li", "professora e pesquisadora", 320, 160, seg(t, fe, fe + .4)); if (t > mu) palavra("MUITOS EXEMPLOS!", 760, 560, seg(t, mu, mu + .4), 50); }
     if (t > mi && t < d12) { palavra("MILHÕES DE IMAGENS COM NOME", 640, 150, seg(t, mi, mi + .4), 46); if (t > im) palavra("IMAGENET · 2009", 640, 540, seg(t, im, im + .4), 60); }
     if (t > d12) { g.fillStyle = "rgba(10,16,36,.86)"; rr(240, 160, 800, 340, 24); g.fill(); g.fillStyle = "#fff"; g.font = `800 26px ${F}`; g.textAlign = "center"; g.fillText("Desafio: reconhecer o que aparece em cada imagem", 640, 210);
       [.25, .3, .33, .9].forEach((h, i) => { const kk = i < 3 ? 1 : seg(t, sa, sa + .8), hh = 220 * h * kk; g.fillStyle = i === 3 ? "#22c55e" : "#64748b"; rr(400 + i * 130, 460 - hh, 90, hh, 8); g.fill(); g.fillStyle = "#e2e8f0"; g.font = `700 18px ${F}`; g.fillText(i === 3 ? "2012" : "antes", 445 + i * 130, 488); });
       if (t > sa) { emo("🏆", 960, 300, 70); palavra("UM SALTO ENORME!", 640, 560, seg(t, sa, sa + .4), 50); } } relogioCena(11, t); } },
 { chip: "PROVA 7 · AS CAMADAS", fala: F12, sfx: [[.1, "whoosh"], [em(F12, "camadas"), "pop"], [em(F12, "linhas"), "pop"], [em(F12, "formas"), "pop"], [em(F12, "olhos"), "pop"], [em(F12, "gato"), "festa"], [em(F12, "Prêmio"), "ding"]],
   draw(t, D) { const ca = em(F12, "camadas"), li = em(F12, "linhas"), fo = em(F12, "formas"), ol = em(F12, "olhos"), ga = em(F12, "gato"), dp = em(F12, "profundo"), pm = em(F12, "Prêmio"), fim = D * .9;
     const k = t < li ? 1 : t < fo ? 2 : t < ol ? 3 : t < ga ? 4 : 5; g.save(); camera(t, [[0, 640, 330, .95], [li, 520, 330, 1.05], [ga, 680, 340, .95], [pm, 640, 360, .95]]); fundoEscuro(t, "#1e1b4b"); redeCamadas(110, 300, t, t > ca ? k : 0);
     const temP = t > fim + 1.05; cronobo(110, 610, .38, t, { pecas: temP ? 7 : 6, brilho: [6, seg(t, fim + 1.05, fim + 1.7)], olhos: t > ga ? "feliz" : "normal", pisca: pisca(t) }); ganhaPeca(t, 6, fim, [1100, 110], [300, 500]); g.restore();
     if (t > dp && t < pm) palavra("APRENDIZADO PROFUNDO = DEEP LEARNING", 640, 560, seg(t, dp, dp + .4), 38);
     if (t > pm) { g.fillStyle = "rgba(10,16,36,.88)"; rr(300, 100, 680, 180, 22); g.fill(); emo("🏆", 380, 190, 70); g.fillStyle = AMAR; g.font = `900 30px ${F}`; g.textAlign = "left"; g.fillText("Prêmio Turing de 2018", 440, 160); g.fillStyle = "#fff"; g.font = `700 22px ${F}`; g.fillText("Hinton · LeCun · Bengio", 440, 200); g.fillStyle = "#bfdbfe"; g.fillText("o \"Nobel da computação\"", 440, 240); } relogioCena(12, t); } },
 { chip: "PROVA 8 · DE 2017 ATÉ HOJE", fala: F13, legenda: F13.replace("um milhão", "1 milhão").replace("cinco dias", "5 dias"), sfx: [[.1, "zum"], [em(F13, "Transformer"), "ding"], [em(F13, "2022"), "whoosh"], [em(F13, "milhão"), "festa"]],
   draw(t, D) { const tr = em(F13, "Transformer"), at = em(F13, "atenção"), d22 = em(F13, "2022"), mi = em(F13, "milhão"), fim = D * .88;
     if (t < d22) { fundoEscuro(t, "#1c1917"); poeira(t, 40, "#fde68a"); palavra("TRANSFORMER · 2017", 640, 150, seg(t, tr, tr + .4), 60); if (t > at) frasePalavras(640, 360, ["Sentei", "no", "BANCO", "da", "PRAÇA"], 2, 4, seg(t, at, at + 1.4), t); if (t > at + 1.4) bancoPraca(1080, 430, .7); }
     else { g.save(); camera(t, [[d22, 640, 360, 1], [mi, 600, 330, 1.05]]); salaModerna(t); if (t > mi) for (let i = 0; i < Math.min(26, (t - mi) * 12); i++) emo("📱", 80 + rnd(i) * 640, 60 + rnd(i + 5) * 220, 30);
       const temP = t > fim + 1.05; cronobo(560, 472, .75, t, { pecas: temP ? 8 : 7, brilho: [7, seg(t, fim + 1.05, fim + 1.7)], olhos: "feliz", fala: temP, pisca: pisca(t) }); ganhaPeca(t, 7, fim, [880, 560], [200, 260]); g.restore();
       if (t > d22 && t < mi) palavra("ASSISTENTES QUE CONVERSAM", 640, 120, seg(t, d22, d22 + .4), 50); if (t > mi && t < fim) { const n = Math.floor(1000000 * io2(seg(t, mi, mi + 1.6))); palavra(n.toLocaleString("pt-BR") + " USUÁRIOS", 640, 130, seg(t, mi, mi + .3), 52); etiqueta("EM SÓ 5 DIAS", 640, 220, 640, 200, seg(t, mi + 1, mi + 1.4)); } }
     relogioCena(13, t); } },
 { chip: "O VEREDITO", fala: F14, legenda: F14.replace("cento e oitenta anos", "180 anos"), sfx: [[.1, "misterio"], [em(F14, "Fake"), "alerta"], [em(F14, "provas"), "pop"], [em(F14, "Ada"), "pop"], [em(F14, "Bengio"), "pop"], [em(F14, "turma"), "foto"]],
   draw(t, D) { const fk = em(F14, "Fake"), pv = em(F14, "provas"), ad = em(F14, "Ada"), na = em(F14, "Não"), tu = em(F14, "turma");
     if (t < na) { fundoEscuro(t, "#1c1917"); muralProvas(t, seg(t, .2, pv + 2.5)); if (t < pv) { celularPost(1040, 380, .9, t, 9999, seg(t, fk, fk + .5)); } if (t > pv) { g.fillStyle = "rgba(10,16,36,.9)"; rr(380, 560, 520, 60, 16); g.fill(); g.fillStyle = AMAR; g.font = `900 30px ${F}`; g.textAlign = "center"; g.fillText("1843 ➜ hoje: mais de 180 anos", 640, 600); }
       cronobo(140, 680, .45, t, { pecas: 8, olhos: t > fk ? "feliz" : "normal", bracoD: t > fk ? -2.4 : -.25, pisca: pisca(t) }); if (t > fk && t < pv) carimbo("FAKE!", 520, 300, seg(t, fk, fk + .4), "#dc2626", 110); }
     else { g.save(); camera(t, [[na, 640, 300, 1.2], [tu, 640, 360, .9]]); museu(t, 10, { janela: false, placas: false }); vitrine(640, 470, 1);
       if (t > tu) { const fila = [ADA, { cab: "#e5e7eb", estilo: "ondulado", barba: "#e5e7eb", roupa: "terno", cor: "#44403c" }, TURING, MCCARTHY, ROSEN, { cab: "#57534e", estilo: "curto", roupa: "terno", cor: "#334155", gravata: false }, FEIFEI, { cab: "#e5e7eb", estilo: "lisoLado", roupa: "camisa", cor: "#1e3a8a" }];
         fila.forEach((o, i) => { const x = i < 4 ? 80 + i * 120 : 840 + (i - 4) * 120, kk = seg(t, tu + i * .08, tu + i * .08 + .5); if (kk <= 0) return; pioneiro(Object.assign({ x, y: 470 + (1 - out(kk)) * 200, s: .85, pele: o.pele || "#f1c7a0", pisca: pisca(t + i), braco: -2.6, boca: "riso" }, o)); }); }
       cronobo(640, 466, .9, t, { pecas: 8, olhos: "feliz", pisca: pisca(t) }); fichaVitrine(900, 230, 1, t, t > tu); if (t > tu && t < tu + 1.2) { g.save(); g.globalAlpha = 1 - seg(t, tu, tu + 1.2); g.fillStyle = "#fff"; g.fillRect(-1400, -600, 5200, 1900); g.restore(); } g.restore();
       if (t < tu) palavra("NÃO EXISTE UM INVENTOR…", 640, 140, seg(t, na, na + .4), 58); else palavra("EXISTE UMA TURMA!", 640, 120, seg(t, tu, tu + .4), 72); }
     relogioCena(14, t); } },
 { chip: "A IA TAMBÉM INVENTA", fala: F15, sfx: [[.1, "whoosh"], [em(F15, "inventar"), "alerta"], [em(F15, "falso"), "sumiu"], [em(F15, "alucinação"), "ding"], [em(F15, "segundos"), "alerta"]],
   draw(t, D) { const iv = em(F15, "inventar"), pa = em(F15, "padrões"), fa = em(F15, "falso"), al = em(F15, "alucinação"), co = em(F15, "compartilhada"), sg = em(F15, "segundos");
     if (t < co) { g.save(); camera(t, [[0, 640, 330, 1.1], [iv, 640, 330, 1.2], [al, 640, 360, 1]]); museu(t, 10, { janela: false, placas: false }); cronobo(640, 472, .8, t, { pecas: 8, olhos: t > fa && t < al ? "susto" : "normal", fala: t > iv - .2 && t < pa, pisca: pisca(t) }); g.restore();
       if (t > iv - .5 && t < pa) balao("Ada Lovelace inventou o celular em 1843!", 640, 140, seg(t, iv - .5, iv - .1)); if (t > pa && t < al) { if ((t % .5) < .25) { g.fillStyle = "rgba(220,38,38,.25)"; g.fillRect(0, 0, W, H); } carimbo("FALSO", 980, 250, seg(t, fa, fa + .4), "#dc2626", 70); etiqueta("PARECE CERTO, MAS É FALSO", 380, 560, 560, 300, seg(t, pa + .3, pa + .7)); }
       if (t > al) palavra("ALUCINAÇÃO", 640, 140, seg(t, al, al + .4), 80); vinheta(.5); }
     else { fundoEscuro(t, "#111827"); celularPost(640, 410, 1.12, t, Math.floor(10 + (t - co) * 5000), 0); if (t > sg) palavra("FAKE NEWS EM SEGUNDOS", 640, 92, seg(t, sg, sg + .4), 56); }
     relogioCena(15, t); } },
 { chip: "A REGRA DO DETETIVE", fala: F16, sfx: [[.1, "pop"], [em(F16, "Quem"), "pop"], [em(F16, "Quando"), "pop"], [em(F16, "fonte"), "pop"], [em(F16, "Outros"), "pop"], [em(F16, "compartilhe"), "alerta"]],
   draw(t, D) { const ks = ["Quem", "Quando", "fonte", "Outros"].map(w => seg(t, em(F16, w), em(F16, w) + .4)), nc = em(F16, "compartilhe"); fundoEscuro(t, "#14532d"); palavra("🔎 A REGRA DO DETETIVE", 640, 90, seg(t, 0, .4), 52); checklist(t, ks);
     if (t > nc) carimbo("🚫 NÃO PASSOU? NÃO COMPARTILHE!", 600, 540, seg(t, nc - .4, nc), "#fbbf24", 32); cronobo(1180, 630, .4, t, { pecas: 8, olhos: "feliz", bracoD: -2.4, pisca: pisca(t) }); relogioCena(16, t); } },   // robô um pouco mais alto: o peito não fica atrás da legenda (29/11/2026)
 { chip: "ONDE EU USO ISSO?", fala: F17, sfx: [[.1, "whoosh"], [em(F17, "vídeo"), "pop"], [em(F17, "rosto"), "pop"], [em(F17, "tradutor"), "pop"], [em(F17, "corretor"), "pop"], [em(F17, "spam"), "pop"], [em(F17, "mapa"), "pop"]],
   draw(t, D) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fb923c"); gr.addColorStop(1, "#1e3a8a"); g.fillStyle = gr; g.fillRect(0, 0, W, H); luzQuente(640, 700, 500, .4); palavra("ONDE EU USO ISSO?", 640, 92, seg(t, 0, .4), 50);
     const it = [["vídeo", "▶️", "Vídeo recomendado", 4], ["rosto", "🔓", "Desbloqueio pelo rosto", 6], ["tradutor", "🌐", "Tradutor", 7], ["corretor", "⌨️", "Corretor do teclado", 7], ["spam", "🛡️", "Golpe no spam", 4], ["mapa", "🗺️", "Mapa desvia do trânsito", 4]];
     it.forEach(([w, e, l, p], i) => { const t0 = em(F17, w), k = seg(t, t0, t0 + .4); if (k <= 0) return; const z = back(cl(k)), x = 250 + (i % 3) * 390, y = 250 + Math.floor(i / 3) * 210; g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; rr(-170, -85, 340, 170, 22); g.fill();
       emo(e, -90, -5, 64); g.fillStyle = CONT; g.font = `800 19px ${F}`; g.textAlign = "left"; const pal = l.split(" "); g.fillText(pal.slice(0, 2).join(" "), -40, -10); g.fillText(pal.slice(2).join(" "), -40, 20); g.fillStyle = PECAS[p][1]; rr(80, -78, 82, 34, 10); g.fill(); emo(PECAS[p][2], 121, -60, 20); g.restore(); });
     relogioCena(17, t); } },
 { chip: "O MUSEU ABRE", fala: F18, sfx: [[.1, "sino"], [em(F18, "checada"), "ding"], [em(F18, "sua"), "festa"]],
   draw(t, D) { const vi = em(F18, "museu"), ch = em(F18, "checada"), pr = em(F18, "próxima"), su = em(F18, "sua");
     g.save(); camera(t, [[0, 3300, 300, .85], [ch, 3460, 330, 1.1], [pr, 3560, 300, 1.15]]); museu(t, 10, { janela: false, placas: false }); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(251,146,60,${.25 * seg(t, 0, 2)})`; g.fillRect(-1400, -600, 5200, 1900); g.restore();
     vitrine(3560, 470, seg(t, pr - 1, pr)); cronobo(3560 - 80 * (1 - seg(t, ch, pr)), 466, .9, t, { pecas: 8, olhos: "feliz", pisca: pisca(t) }); fichaVitrine(3330, 290, 1, t, true);
     g.fillStyle = "#3f2a14"; rr(3300, 520, 260, 26, 6); g.fill(); celularPost(3780, 330, .55, t, 0, 1, t > ch); cordoes(t, 690); g.restore(); poeira(t, 30); vinheta(.45);
     if (t > su) palavra("A PRÓXIMA PEÇA PODE SER A SUA", 640, 140, seg(t, su, su + .4), 44); relogioCanto(8, 0); } },
 { chip: "", fala: F19, sfx: [[.1, "whoosh"], [em(F19, "Missão"), "festa"]],
   draw(t, D) { fimCartao(t, "Aula especial · Quem inventou a IA?"); const m = em(F19, "Missão"); if (t > m) cumprida(t, m); } }
];
