/* ============================================================================
   📺 MUNDO DA TELEVISÃO — sala, televisão antiga, sofá, controle, estúdio, sala de aula, robô
   (08/12/2026, vídeo "Novela ou série?"). Carregar depois de nucleo, personagem e efeitos.
   Peças reaproveitáveis: fundoCor, salaTV, televisao, estatica, sofa, controle, estudio,
   salaAula, mesaPC, robo, pilula, plaquinha, claquete, ficha, carimbada, abreFicha, relogioFatias.
   ============================================================================ */
const VERDE = "#16a34a", VERM = "#e11d48", AZUL = "#2563eb", ROXO = "#7c3aed", LARA_ = "#ea580c";
const PROF = { camisa: "#ffffff", cabelo: "#2b1a12", tipo: "curto", calca: "#1d4ed8", barba: "#3a2418", cracha: true, pele: "#e8b48c" };
const DAVI = { camisa: "#22a06b", cabelo: "#23150d", tipo: "curto", pele: "#a86b42", calca: "#334155" };
const LARA = { camisa: "#8b5cf6", cabelo: "#5a2e17", tipo: "longo", enfeite: "estrela" };
const BIA = { camisa: "#f43f5e", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#4c1d95" };
const KAUA = { camisa: "#f59e0b", cabelo: "#7a4a1e", tipo: "curto", pele: "#f1c7a0", calca: "#0f766e" };
/** cabelo preto cacheado do Miguel (cfg.cabeca): cachos em volta do topo da cabeça */
function cachos() { g.save(); g.fillStyle = "#17100c"; g.strokeStyle = NAVY; g.lineWidth = 5; const C = [[-96, -322, 24], [-82, -358, 30], [-46, -386, 33], [-4, -397, 35], [40, -388, 33], [78, -360, 30], [95, -324, 24]]; C.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }); C.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r - 3, 0, 7); g.fill(); }); g.beginPath(); g.ellipse(0, -366, 80, 26, 0, 0, 7); g.fill(); [[-62, -352, 17], [-28, -361, 18], [14, -362, 18], [54, -353, 17]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.strokeStyle = "#4a372c"; g.lineWidth = 5; g.lineCap = "round"; [[-70, -356, 13], [-34, -380, 14], [8, -386, 14], [48, -372, 13], [-14, -362, 9], [28, -362, 9]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 3.4, 5.6); g.stroke(); }); g.restore(); }
/** Miguel: o menino do 6º ano, do 2º bimestre de 2027 em diante (amigo novo da Lara) */
const MIGUEL = { camisa: "#2563eb", cabelo: "#17100c", tipo: "curto", pele: "#b9794a", calca: "#475569", cabeca: cachos };
/** Bruno: o menino do 6º ano, da Missão 2 do 2º bimestre de 2027 em diante (mesmo desenho do Miguel, que só aparece na Missão 1) */
const BRUNO = MIGUEL;
/** chapéu de detetive (usar em cfg.cabeca) */
function chapeuDet() { g.fillStyle = "#a16207"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -352, 128, 24, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-78, -358); g.quadraticCurveTo(-76, -446, -24, -436); g.quadraticCurveTo(0, -424, 24, -436); g.quadraticCurveTo(76, -446, 78, -358); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#451a03"; g.fillRect(-77, -380, 154, 18); }
const DET = { camisa: "#c08a4a", cabelo: "#3b1e0e", tipo: "curto", pele: "#f1c7a0", calca: "#78350f", cabeca: chapeuDet };

function tela() { g.setTransform(1, 0, 0, 1, 0, 0); }
/** fundo em degradê na TELA (não anda com a câmera) */
function fundoCor(c1, c2) { tela(); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
/** atalho: personagem com a partitura de emoções */
function pers(cfg, x, y, s, keys, t, pernas) { const P = pose(t, keys); personagem(cfg, x, y, s, P, t, null, pernas === false ? null : (pernas || { passo: 0 })); return P; }
/** onde está a mão (lado 1 = direita da tela, -1 = esquerda) do personagem desenhado em (x, y, s) com a pose P */
function maoDe(P, lado, x, y, s) { const [a1, a2] = lado > 0 ? P.bd : P.be, A1 = a1 * lado, A2 = (a1 + a2) * lado; return [x + (82 * lado + Math.sin(A1) * 90 + Math.sin(A2) * 90) * s * P.sx, y + P.dy * s + (-165 + Math.cos(A1) * 90 + Math.cos(A2) * 90) * s * P.sy]; }
/** emoji centrado */
function emo(e, x, y, tam, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.fillStyle = "#000"; g.font = `${tam}px 'Noto Color Emoji', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(e, 0, tam * .06); g.restore(); }
/** pílula de texto (k 0..1 entra com pulinho) */
function pilula(s, x, y, k, cor, tam, corT, rot) { if (k <= 0) return; tam = tam || 44; const z = back(cl(k)); g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(z, z); g.font = `800 ${tam}px ${F}`; const w = g.measureText(s).width + tam * 1.3, h = tam * 1.75;
  g.fillStyle = "rgba(10,18,40,.25)"; rr(-w / 2 + 4, -h / 2 + 8, w, h, h / 2); g.fill(); g.fillStyle = cor || YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-w / 2, -h / 2, w, h, h / 2); g.fill(); g.stroke(); txt(s, 0, 2, tam, 800, corT || (cor && cor !== YEL && cor !== "#fff" ? "#fff" : NAVY)); g.restore(); }
/** texto com contorno (leitura garantida em qualquer fundo) */
function txtC(s, x, y, tam, cor, al) { s = espacoLargo(s); g.save(); g.font = `900 ${tam}px ${F}`; g.textAlign = al || "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .2; g.strokeStyle = NAVY; g.strokeText(s, x, y); g.fillStyle = cor || "#fff"; g.fillText(s, x, y); g.restore(); }
/** ✓ verde ou ✗ vermelho que salta */
function visto(x, y, r, k, nao) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = nao ? VERM : VERDE; g.strokeStyle = "#fff"; g.lineWidth = r * .16; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.lineWidth = r * .26; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
  if (nao) { g.moveTo(-r * .4, -r * .4); g.lineTo(r * .4, r * .4); g.moveTo(r * .4, -r * .4); g.lineTo(-r * .4, r * .4); } else { g.moveTo(-r * .45, 0); g.lineTo(-r * .1, r * .36); g.lineTo(r * .5, -r * .36); } g.stroke(); g.restore(); }

/* ---------------- sala de casa ---------------- */
function salaTV(t, cam, escuro) { const [cx, cy, z] = cam;
  fundoCor("#2c3e78", "#1a2550");
  camCamada(cx, cy, z, t, .45); // parede e janela
  g.fillStyle = "#34508f"; g.fillRect(-1600, -900, 5200, 1640); g.fillStyle = "rgba(255,255,255,.045)"; for (let x = -1600; x < 3600; x += 150) g.fillRect(x, -900, 70, 1640);
  [[1180, 250], [-260, 260]].forEach(([jx, jy]) => { g.fillStyle = "#0c1738"; g.strokeStyle = "#e7d3b0"; g.lineWidth = 20; rr(jx - 170, jy - 170, 340, 340, 16); g.fill(); g.stroke(); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,255,255,${.4 + .4 * Math.sin(t * 2 + i)})`; g.fillRect(jx - 150 + hash(i + jx) * 300, jy - 150 + hash(i + 9) * 300, 5, 5); }
    g.fillStyle = "#fef3c7"; g.beginPath(); g.arc(jx + 70, jy - 70, 42, 0, 7); g.fill(); g.lineWidth = 10; g.beginPath(); g.moveTo(jx, jy - 170); g.lineTo(jx, jy + 170); g.moveTo(jx - 170, jy); g.lineTo(jx + 170, jy); g.stroke(); });
  for (let i = 0; i < 34; i++) { const x = -1500 + i * 150, y = -60 + Math.sin(i * 1.1) * 26, a = .55 + .45 * Math.sin(t * 3 + i * 1.7); g.fillStyle = `rgba(255,214,102,${a})`; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.strokeStyle = "rgba(10,18,40,.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 11); g.quadraticCurveTo(x + 75, y + 10, x + 150, -71 + Math.sin((i + 1) * 1.1) * 26); g.stroke(); }
  camCamada(cx, cy, z, t, 1); // chão
  g.fillStyle = "#8a5a34"; g.fillRect(-1800, 800, 5800, 1200); g.fillStyle = "#74492a"; for (let y = 830; y < 1500; y += 64) g.fillRect(-1800, y, 5800, 5); g.fillStyle = "#e7d3b0"; g.fillRect(-1800, 786, 5800, 20);
  g.fillStyle = "#b4385c"; g.beginPath(); g.ellipse(960, 960, 1050, 96, 0, 0, 7); g.fill(); g.strokeStyle = "#f8c8d4"; g.lineWidth = 10; g.setLineDash([26, 18]); g.beginPath(); g.ellipse(960, 960, 980, 80, 0, 0, 7); g.stroke(); g.setLineDash([]);
  if (escuro) { g.save(); tela(); g.fillStyle = `rgba(6,10,28,${escuro})`; g.fillRect(0, 0, W, H); g.restore(); }
}
/** chuvisco da televisão (tela de 760 × 500 centrada na origem) */
function estatica(t) { g.fillStyle = "#1b2233"; g.fillRect(-380, -250, 760, 500); const q = Math.floor(t * 15); for (let i = 0; i < 420; i++) { const v = 90 + hash(i + q * 3.1) * 130 | 0; g.fillStyle = `rgb(${v},${v},${v + 14})`; g.fillRect(-380 + hash(i * 1.7 + q) * 760, -250 + hash(i * 2.3 + q * 1.3) * 500, 8 + hash(i) * 26, 6); } }
/** televisão antiga: tela 760 × 500; dentro() desenha com a origem no centro da tela; liga 0..1 */
function televisao(x, y, s, dentro, t, liga) { liga = liga == null ? 1 : liga; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = "round"; g.strokeStyle = NAVY;
  if (liga > 0) brilho(0, 0, 820, .5 * liga, t, "150,200,255");
  g.lineWidth = 16; g.lineCap = "round"; g.strokeStyle = "#94a3b8"; g.beginPath(); g.moveTo(-30, -350); g.lineTo(-190 + Math.sin(t) * 4, -500); g.moveTo(30, -350); g.lineTo(170 + Math.sin(t * 1.2) * 4, -510); g.stroke(); g.fillStyle = YEL; [[-190, -500], [170, -510]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 15, 0, 7); g.fill(); });
  g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = "#5b3519"; [-300, 260].forEach(a => { rr(a, 320, 44, 90, 10); g.fill(); g.stroke(); });
  g.fillStyle = "#b9763f"; rr(-450, -345, 900, 690, 70); g.fill(); g.stroke(); g.fillStyle = "#cf9057"; rr(-430, -328, 860, 60, 30); g.fill();
  g.fillStyle = "#2b2f3d"; rr(-408, -288, 816, 556, 76); g.fill(); g.stroke();
  g.save(); rr(-380, -262, 760, 500, 60); g.clip(); g.fillStyle = "#0a0f1f"; g.fillRect(-380, -262, 760, 500);
  if (liga > 0) { g.save(); g.translate(0, -12); const a = eout(cl(liga * 2)), b = eio(cl(liga * 2 - 1)); g.scale(Math.max(.02, a), Math.max(.012, b)); dentro(); g.restore(); if (liga < 1) { g.fillStyle = `rgba(255,255,255,${(1 - liga) * .6})`; g.fillRect(-380 * a, -14 - 4, 760 * a, 8); } }
  g.fillStyle = "rgba(0,0,0,.07)"; for (let yy = -262; yy < 240; yy += 8) g.fillRect(-380, yy, 760, 3);
  g.fillStyle = "rgba(255,255,255,.09)"; g.beginPath(); g.moveTo(-380, -262); g.lineTo(-120, -262); g.lineTo(-330, 240); g.lineTo(-380, 240); g.fill(); g.restore();
  [[-360, "#e5e7eb"], [-300, "#e5e7eb"]].forEach(([a, c2], i) => { g.fillStyle = c2; g.lineWidth = 6; g.beginPath(); g.arc(a, 305, 22, 0, 7); g.fill(); g.stroke(); g.save(); g.translate(a, 305); g.rotate(.6 + i); g.fillStyle = NAVY; g.fillRect(-3, -18, 6, 18); g.restore(); });
  g.fillStyle = liga > 0 ? "#22c55e" : "#ef4444"; g.beginPath(); g.arc(360, 305, 13, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#5b3519"; for (let i = 0; i < 6; i++) g.fillRect(60 + i * 34, 290, 16, 30);
  g.restore(); }
function sofa(x, y, s, cor) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = cor || "#e4572e"; rr(-330, -270, 660, 300, 60); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.14)"; rr(-300, -250, 600, 60, 30); g.fill(); g.restore(); }
function sofaFrente(x, y, s, cor) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = cor || "#e4572e"; rr(-300, -30, 600, 110, 34); g.fill(); g.stroke(); [-380, 280].forEach(a => { rr(a, -150, 100, 250, 44); g.fill(); g.stroke(); }); g.fillStyle = "#5b3519"; [-330, 290].forEach(a => { rr(a, 96, 40, 44, 8); g.fill(); g.stroke(); }); g.restore(); }
/** alguém sentado no sofá: o colo fica atrás da almofada da frente */
function noSofa(cfg, x, y, s, keys, t, mao) { sofa(x, y, s); const P = pose(t, keys); personagem(cfg, x, y - 20 * s, s * .95, P, t, null, null); if (mao) mao(maoDe(P, -1, x, y - 20 * s, s * .95)); sofaFrente(x, y, s); linhaGrossa(x - 44 * s, y - 8 * s, x - 60 * s, y + 110 * s, cfg.calca || "#1e3a8a", 40 * s); linhaGrossa(x + 44 * s, y - 8 * s, x + 60 * s, y + 110 * s, cfg.calca || "#1e3a8a", 40 * s);
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 98 * s, y + 104 * s, 66 * s, 34 * s, 14 * s); g.fill(); g.stroke(); rr(x + 32 * s, y + 104 * s, 66 * s, 34 * s, 14 * s); g.fill(); g.stroke(); return P; }
/** controle remoto (aperta 0..1 acende o botão) */
function controle(x, y, s, rot, aperta) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 7; g.fillStyle = "#2b2f3d"; rr(-38, -110, 76, 220, 26); g.fill(); g.stroke(); g.fillStyle = aperta ? "#fca5a5" : "#ef4444"; g.beginPath(); g.arc(0, -76, 16, 0, 7); g.fill(); ["#facc15", "#22c55e", "#3b82f6", "#fff", "#fff", "#fff"].forEach((c2, i) => { g.fillStyle = c2; g.beginPath(); g.arc(-16 + (i % 2) * 32, -30 + Math.floor(i / 2) * 36, 10, 0, 7); g.fill(); });
  if (aperta) { g.strokeStyle = `rgba(248,113,113,${aperta})`; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(0, -120, i * 34, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); } } g.restore(); }

/* ---------------- estúdio da série ---------------- */
function estudio(t, cam, c1, c2) { const [cx, cy, z] = cam; fundoCor(c1 || "#3b2a7a", c2 || "#1c1346");
  camCamada(cx, cy, z, t, .5); g.strokeStyle = "rgba(255,255,255,.14)"; g.lineWidth = 12; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-1600, 30 + i * 50); g.lineTo(3600, 30 + i * 50); g.stroke(); } g.lineWidth = 6; for (let x = -1600; x < 3600; x += 90) { g.beginPath(); g.moveTo(x, 30); g.lineTo(x + 45, 80); g.lineTo(x + 90, 30); g.stroke(); }
  [160, 620, 1300, 1760].forEach((x, i) => { const a = Math.sin(t * .7 + i * 1.9) * .22 + (960 - x) * .0003; g.save(); g.translate(x, 96); g.rotate(a); const gr = g.createLinearGradient(0, 0, 0, 950); const c = ["255,214,102", "125,211,252", "249,168,212", "167,243,208"][i]; gr.addColorStop(0, `rgba(${c},.34)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(-26, 40); g.lineTo(26, 40); g.lineTo(230, 950); g.lineTo(-230, 950); g.fill(); g.fillStyle = "#111827"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-36, -24, 72, 72, 14); g.fill(); g.stroke(); g.restore(); });
  camCamada(cx, cy, z, t, 1); g.fillStyle = "#4c3a99"; g.beginPath(); g.ellipse(960, 960, 1500, 190, 0, 0, 7); g.fill(); g.fillStyle = "#5d49b5"; g.beginPath(); g.ellipse(960, 944, 1380, 150, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 6; g.beginPath(); g.ellipse(960, 944, 1180, 116, 0, 0, 7); g.stroke(); }
/** claquete: abre 0 (fechada) .. 1 (aberta); l1/l2 = textos */
function claquete(x, y, s, abre, l1, l2, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = "#1f2937"; rr(-230, -110, 460, 290, 18); g.fill(); g.stroke(); g.save(); g.translate(-222, -112); g.rotate(-abre * .55); g.fillStyle = "#f8fafc"; rr(-8, -70, 460, 66, 10); g.fill(); g.save(); rr(-8, -70, 460, 66, 10); g.clip(); g.fillStyle = "#111827"; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(i * 90 - 30, -4); g.lineTo(i * 90 + 14, -4); g.lineTo(i * 90 + 58, -70); g.lineTo(i * 90 + 14, -70); g.fill(); } g.restore(); rr(-8, -70, 460, 66, 10); g.stroke(); g.restore();
  if (l1) txt(l1, 0, -10, 58, 900, YEL); if (l2) txt(l2, 0, 84, 44, 800, "#fff"); g.restore(); }

/* ---------------- sala de informática ---------------- */
function salaAula(t, cam, quadro) { const [cx, cy, z] = cam; fundoCor("#cfeaf8", "#f5efe0"); camCamada(cx, cy, z, t, .55);
  g.fillStyle = "#d8ecf6"; g.fillRect(-1500, -800, 5000, 1520); g.fillStyle = "#bfdcec"; g.fillRect(-1500, 560, 5000, 160);
  [-330, 2050].forEach(x => { g.fillStyle = "#7cc8f2"; g.strokeStyle = "#fff"; g.lineWidth = 18; rr(x - 150, 170, 300, 290, 12); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x - 40 + Math.sin(t * .3) * 40, 270, 34, 0, 7); g.arc(x + Math.sin(t * .3) * 40, 256, 44, 0, 7); g.arc(x + 46 + Math.sin(t * .3) * 40, 272, 32, 0, 7); g.fill(); });
  if (quadro) { g.fillStyle = "#14532d"; g.strokeStyle = "#a16207"; g.lineWidth = 18; rr(430, 120, 1060, 330, 14); g.fill(); g.stroke(); quadro(); }
  camCamada(cx, cy, z, t, 1); g.fillStyle = "#e6cfa5"; g.fillRect(-1600, 760, 5400, 1200); g.strokeStyle = "#d3b887"; g.lineWidth = 4; for (let i = -12; i < 26; i++) { g.beginPath(); g.moveTo(960 + (i - 6) * 170, 760); g.lineTo(960 + (i - 6) * 330, 1300); g.stroke(); } g.fillStyle = "#b5956022"; g.fillRect(-1600, 760, 5400, 16); }
/** mesa com computador visto de frente (tela 220 × 140 à mostra: dentro() desenha nela) */
function mesaPC(x, y, s, dentro, cor) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 6; g.fillStyle = cor || "#d08a45"; rr(-190, 0, 380, 34, 12); g.fill(); g.stroke(); g.fillStyle = "#8a5a34"; [-160, 130].forEach(a => { rr(a, 34, 30, 120, 6); g.fill(); g.stroke(); });
  g.fillStyle = "#475569"; rr(-16, -34, 32, 34, 4); g.fill(); g.stroke(); g.fillStyle = "#1f2937"; rr(-126, -196, 252, 168, 16); g.fill(); g.stroke(); g.save(); rr(-112, -182, 224, 140, 8); g.clip(); g.fillStyle = "#e0f2fe"; g.fillRect(-112, -182, 224, 140); if (dentro) { g.translate(0, -112); dentro(); } g.restore(); g.restore(); }

/* ---------------- robô narrador (o Claude) ---------------- */
function robo(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 3.1) * 8; g.save(); g.translate(x, y + b * .6); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 7; g.lineJoin = "round";
  g.fillStyle = "rgba(10,18,40,.2)"; g.beginPath(); g.ellipse(0, 24 - b, 90, 16, 0, 0, 7); g.fill();
  if (o.tras) o.tras();
  const br = (l, a) => { g.save(); g.translate(l * 78, -150); g.rotate(-l * a); linhaGrossa(0, 0, 0, 76, "#94a3b8", 22); g.fillStyle = YEL; g.lineWidth = 6; g.strokeStyle = NAVY; g.beginPath(); g.arc(0, 88, 20, 0, 7); g.fill(); g.stroke(); if (o.mao && l === 1) { g.translate(0, 100); g.rotate(l * a); o.mao(); } g.restore(); };
  br(-1, (o.be == null ? .5 : o.be) + Math.sin(t * 2.3) * .08); br(1, (o.bd == null ? .5 : o.bd) + Math.sin(t * 2.7 + 1) * .08);
  g.strokeStyle = NAVY; g.lineWidth = 7; g.fillStyle = "#38bdf8"; rr(-78, -190, 156, 176, 46); g.fill(); g.stroke(); g.fillStyle = "#0ea5e9"; rr(-46, -14, 34, 34, 10); g.fill(); g.stroke(); rr(12, -14, 34, 34, 10); g.fill(); g.stroke();
  g.fillStyle = "#e0f2fe"; rr(-46, -140, 92, 66, 16); g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { const h = 12 + Math.abs(Math.sin(t * 7 + i * 1.3)) * 34; g.fillStyle = [VERDE, YEL, LARA_, ROXO][i]; g.fillRect(-32 + i * 18, -82 - h, 12, h); }
  g.save(); g.translate(0, -196); g.rotate(Math.sin(t * 1.7) * .05 + (o.incl || 0)); g.strokeStyle = "#94a3b8"; g.lineWidth = 9; g.beginPath(); g.moveTo(0, -150); g.lineTo(0, -196); g.stroke(); g.fillStyle = (Math.floor(t * 2.4) % 2) ? YEL : "#fb923c"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, -206, 17, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 7; g.fillStyle = "#7dd3fc"; rr(-114, -160, 228, 162, 58); g.fill(); g.stroke(); g.fillStyle = "#0f1f45"; rr(-92, -136, 184, 112, 40); g.fill(); const pis = (t % 3.7) < .13 ? .12 : 1, ol = o.olhos || "normal"; g.fillStyle = "#67e8f9"; g.strokeStyle = "#67e8f9"; g.lineWidth = 9; g.lineCap = "round";
  [-40, 40].forEach(ex => { if (ol === "feliz") { g.beginPath(); g.arc(ex, -82, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else { g.beginPath(); g.ellipse(ex, -90, 15, 22 * pis, 0, 0, 7); g.fill(); } });
  g.lineWidth = 7; g.beginPath(); if (ol === "duvida") { g.moveTo(-16, -48); g.quadraticCurveTo(0, -58, 18, -46); } else g.arc(0, -60, 20, .2 * Math.PI, .8 * Math.PI); g.stroke(); g.restore(); g.restore(); }

/* ---------------- fichas e carimbo (a regra do jogo) ---------------- */
/** ficha grande (820 × 600) com a vaga do carimbo; C = { n, tit, sub, cor, ic } */
function ficha(C, x, y, s, rot, k, t, carimbo) { adesivo(fora => cartaoAdesivo(C, t, fora, carimbo === undefined ? 0 : carimbo), x, y, s, rot || 0, k); }
/** o carimbo de madeira (desce 0..1) */
function carimboMao(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.fillStyle = "#b45309"; rr(-34, -250, 68, 170, 30); g.fill(); g.stroke(); g.beginPath(); g.arc(0, -270, 58, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#92400e"; rr(-110, -100, 220, 64, 18); g.fill(); g.stroke(); g.fillStyle = VERDE; rr(-120, -40, 240, 30, 8); g.fill(); g.stroke(); g.restore(); }
/** "Ficha X, carimbada!": a ficha i volta ao centro, o carimbo cai no segundo th, a tela treme, e o placar das fichas acende */
function carimbada(t, FX, i, t0, th) { const e = seg(t, t0 - .25, t0 + .2); if (e <= 0) return; tela(); g.globalAlpha = 1; g.fillStyle = `rgba(12,18,44,${.72 * eio(e)})`; g.fillRect(0, 0, W, H);
  const d = t - th, tr = d > 0 && d < .45 ? Math.sin(d * 70) * 16 * (1 - d / .45) : 0; g.setTransform(1, 0, 0, 1, tr, tr * .6 + Math.sin(t * 2) * 4);
  if (d > 0) brilho(960, 450, 760, .7 * cl(1 - d / 3), t, "134,239,172");
  ficha(FX[i], 960, 455, .92 * (d > 0 && d < .2 ? 1 - .05 * Math.sin(d / .2 * Math.PI) : 1), Math.sin(t * 1.3) * .012, seg(t, t0 - .2, t0 + .2), t, d > 0 ? 1 : 0);
  if (d > 0) { const z = lerp(1.5, 1, eout(seg(d, 0, .14))); g.save(); g.translate(960, 480); g.rotate(-.14); g.scale(z, z); g.globalAlpha *= .97; g.strokeStyle = "#15803d"; g.fillStyle = "rgba(240,253,244,.94)"; g.lineWidth = 14; rr(-330, -82, 660, 164, 30); g.fill(); g.stroke(); g.lineWidth = 5; rr(-310, -62, 620, 124, 20); g.stroke(); txt("CARIMBADA ✓", 0, 6, 80, 900, "#15803d"); g.restore();
    for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283, r = 340 + eout(cl(d / .6)) * 240; g.globalAlpha = cl(1 - d / .7); g.fillStyle = "#e5e7eb"; g.beginPath(); g.arc(960 + Math.cos(a) * r, 480 + Math.sin(a) * r * .45, 26 * (1 - d * .6 > 0 ? 1 - d * .6 : 0), 0, 7); g.fill(); } g.globalAlpha = 1; confete(t, th + .05, 960, 420); }
  const yc = d < 0 ? lerp(-260, 130, eio(seg(t, t0, th - .16))) + (t > th - .16 ? ein(seg(t, th - .16, th)) * 320 : 0) : lerp(450, -320, ein(seg(d, .1, .65))); if (d < .65) carimboMao(960, yc + 20, 1.15);
  FX.forEach((C, j) => { const feito = j < i || (j === i && d > .25), x = 960 + (j - 2) * 130, y = 850, z = j === i && d > .25 ? back(seg(d, .25, .6)) : 1; g.save(); g.globalAlpha = e; g.translate(x, y); g.scale(z, z); if (feito) visto(0, 0, 44, 1); else { g.fillStyle = "rgba(255,255,255,.12)"; g.setLineDash([10, 9]); g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 42, 0, 7); g.fill(); g.stroke(); g.setLineDash([]); txt(C.n, 0, 3, 42, 900, "#fff"); } g.restore(); }); }
const sonsCarimbada = (t0, th) => [[t0 - .2, "whoosh"], [th - .15, "desce"], [th, "carimbo"], [th + .12, "ding"], [th + .25, "festa"]];
/** abertura da ficha: entra grande na tela, espera até t1 e a câmera mergulha nela (some em .6 s) */
function abreFicha(t, C, t0, t1) { const s = seg(t, t1, t1 + .6); if (s >= 1) return; tela(); g.save(); g.globalAlpha = cl(1 - s * 1.5); const gr = g.createRadialGradient(960, 500, 80, 960, 500, 1200); gr.addColorStop(0, "#ffffff"); gr.addColorStop(.25, C.cor + "cc"); gr.addColorStop(1, NAVY); g.fillStyle = NAVY; g.fillRect(0, 0, W, H); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(960, 520); g.rotate(t * .12); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.fillStyle = "rgba(255,255,255,.07)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(1400, -150); g.lineTo(1400, 150); g.fill(); } tela(); const z = (1.02 + .02 * Math.sin(t * 2)) * lerp(1, 3.4, ein(s)); ficha(C, 960, 520, z, Math.sin(t * 1.4) * .012, seg(t, t0, t0 + .4), t, 0); g.restore(); }
/** anel do relógio da aula: fatias [[min, cor, ícone]], ate = minutos já acesos, R = raio de fora */
function relogioFatias(x, y, R, fat, ate, t, ativa) { const tot = fat.reduce((a, f) => a + f[0], 0), esc = Math.PI * 2 / tot; let a = -Math.PI / 2, m = 0; g.save(); g.translate(x, y); g.fillStyle = "rgba(10,18,40,.25)"; g.beginPath(); g.arc(8, 16, R + 22, 0, 7); g.fill(); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, R + 18, 0, 7); g.fill(); g.stroke();
  fat.forEach(([min, cor, ic], i) => { const a1 = a + min * esc, f = cl((ate - m) / min), on = i === ativa, r = R * (on ? 1.05 + .012 * Math.sin(t * 6) : 1); g.fillStyle = "#e2e8f0"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, a, a1); g.closePath(); g.fill(); if (f > 0) { g.fillStyle = cor; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, a, a + (a1 - a) * f); g.closePath(); g.fill(); } g.strokeStyle = "#fff"; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); g.stroke(); if (f > .5) { const am = (a + a1) / 2; emo(ic, Math.cos(am) * R * .78, Math.sin(am) * R * .78, min > 20 ? 96 : 56); } a = a1; m += min; });
  g.restore(); }
