/* 🎞️ VINHETA "O CIRCUITO" (amostra de 23/12/2026)
   Numa placa de circuito no escuro, uma faísca dourada corre pelas trilhas como um pavio: por onde passa, acende
   a missão, as letras do título, o ano e o nome do professor; a placa inteira pulsa e tudo vira luz. 5,5 s. */
const CENAS = [];
const OURO = "#fbbf24", OURO2 = "255,214,90";
// trilhas: [pontos], quando a faísca entra, quanto tempo leva
const Y_TIT = 450, Y_TRI = 615;
const TRILHAS = [
  // acende de cima para baixo: PORTAL (4) → MISSÃO (1) → título (0, a principal, passa embaixo das letras) → ANO (2) → nome (3)
  { p: [[-40, 860], [150, 860], [150, Y_TRI], [1790, Y_TRI]], t0: 1.5, dur: 2.9 },
  { p: [[-40, 275], [90, 275], [90, 335], [700, 335], [700, 275], [760, 275]], t0: .75, dur: .75 },
  { p: [[1500, Y_TRI], [1500, 705], [1135, 705]], t0: 4.1, dur: .6 },
  { p: [[1790, Y_TRI], [1790, 905], [1395, 905]], t0: 4.75, dur: .7 },
  { p: [[-40, 60], [300, 60], [300, 115], [470, 115]], t0: .05, dur: .7 } ];
/** as pontas das trilhas encostam na borda de cada etiqueta (a largura muda com o texto de cada vídeo) */
function pontas() {
  const larg = (s, tam) => { g.font = `900 ${tam}px ${F}`; return g.measureText(espacoLargo(s)).width + tam * 1.3; };
  const fim = (tr, x) => { tr.p[tr.p.length - 1][0] = x; };
  fim(TRILHAS[4], 960 - larg("💻 PORTAL DA INFORMÁTICA", 46) / 2 - 2); fim(TRILHAS[1], 960 - larg(VN.missao, 50) / 2 - 2);
  const pm = TRILHAS[1].p; pm[pm.length - 2][0] = pm[pm.length - 1][0] - 60; pm[pm.length - 3][0] = pm[pm.length - 1][0] - 60;
  fim(TRILHAS[2], 960 + larg(VN.serie, 42) / 2 + 2);
  g.font = `900 58px ${F}`; fim(TRILHAS[3], 960 + (g.measureText("Prof. Welington Laignier").width + 120) / 2 + 2); }
const T_PULSO = 6.1, T_JUNTA = 8.9; // 10 s (pedido do professor: com calma)
function compr(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function noPonto(p, d) { for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= s) { const k = d / s; return [lerp(p[i - 1][0], p[i][0], k), lerp(p[i - 1][1], p[i][1], k)]; } d -= s; } return p[p.length - 1]; }
function avanco(tr, t) { return eio(seg(t, tr.t0, tr.t0 + tr.dur)) * compr(tr.p); }
function caminho(p, ate) { g.beginPath(); g.moveTo(p[0][0], p[0][1]); let d = 0; for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= ate) { const [x, y] = noPonto(p, ate); g.lineTo(x, y); break; } g.lineTo(p[i][0], p[i][1]); d += s; } }
/** x da faísca da trilha principal (o título acende até aqui) */
function xFaisca(t) { return avanco(TRILHAS[0], t) > 0 ? noPonto(TRILHAS[0].p, avanco(TRILHAS[0], t))[0] : -9999; }

function placa(t, pulso) {
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#04261e"); gr.addColorStop(1, "#06182e"); g.fillStyle = gr; g.fillRect(-300, -300, W + 600, H + 600);
  // trilhas finas de fundo (decoração da placa), acendem na onda do pulso
  for (let i = 0; i < 46; i++) { const x0 = hash(i) * W, y0 = hash(i + 50) * H, dx = (hash(i + 7) > .5 ? 1 : -1) * (80 + hash(i + 9) * 260), dy = (hash(i + 3) > .5 ? 1 : -1) * (60 + hash(i + 4) * 200);
    if (Math.max(y0, y0 + dy) > Y_TIT - 140 && Math.min(y0, y0 + dy) < Y_TIT + 140 && x0 + Math.max(0, dx) > 180 && x0 + Math.min(0, dx) < 1740) continue; // nenhuma trilha fina cruza o título
    const dist = Math.hypot(x0 - 960, y0 - 540), onda = pulso > 0 ? Math.max(0, 1 - Math.abs(dist - pulso * 1400) / 180) : 0;
    g.strokeStyle = onda > 0 ? `rgba(${OURO2},${.25 + .65 * onda})` : "rgba(52,211,153,.13)"; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + dx, y0); g.lineTo(x0 + dx, y0 + dy); g.stroke();
    g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(x0, y0, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x0 + dx, y0 + dy, 7, 0, 7); g.fill(); }
  // chipzinhos e resistores (peças da placa)
  for (let i = 0; i < 10; i++) { const x = 90 + hash(i + 70) * 1740, y = 60 + hash(i + 80) * 960; if (Math.abs(y - Y_TIT) < 200 && x > 250 && x < 1670) continue;
    g.fillStyle = "rgba(15,23,42,.75)"; rr(x - 34, y - 22, 68, 44, 6); g.fill(); g.fillStyle = "rgba(148,163,184,.5)"; for (let n = 0; n < 4; n++) { g.fillRect(x - 28 + n * 16, y - 30, 6, 8); g.fillRect(x - 28 + n * 16, y + 22, 6, 8); } }
  // brilho andando na diagonal
  const sx = ((t * 500) % 3400) - 700; const gs = g.createLinearGradient(sx - 200, 0, sx + 200, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.045)"); gs.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gs; g.fillRect(0, 0, W, H);
}
function trilha(tr, t) {
  const L = compr(tr.p), a = avanco(tr, t);
  g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = "rgba(52,211,153,.28)"; g.lineWidth = 12; caminho(tr.p, L); g.stroke();          // a trilha apagada
  if (a <= 0) return;
  g.save(); g.shadowColor = OURO; g.shadowBlur = 26; g.strokeStyle = OURO; g.lineWidth = 12; caminho(tr.p, a); g.stroke(); g.restore(); // acesa
  g.strokeStyle = "#fff7d6"; g.lineWidth = 4; caminho(tr.p, a); g.stroke();
  tr.p.slice(1, -1).forEach(([x, y], i) => { let d = 0; for (let j = 1; j <= i + 1; j++) d += Math.hypot(tr.p[j][0] - tr.p[j - 1][0], tr.p[j][1] - tr.p[j - 1][1]); if (a >= d) { g.fillStyle = OURO; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = "#fff7d6"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } });
  if (a < L) { const [x, y] = noPonto(tr.p, a); brilho(x, y, 110, 1, t, OURO2); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); // a faísca
    for (let n = 0; n < 7; n++) { const an = hash(n + Math.floor(t * 30)) * 6.28, r = 16 + hash(n + 3 + Math.floor(t * 30)) * 34; g.strokeStyle = `rgba(255,247,214,${.4 + .5 * hash(n + 9)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); g.stroke(); } }
  else { const [x, y] = tr.p[tr.p.length - 1]; g.fillStyle = OURO; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }
}
/** peça que acende quando a trilha chega: desenha apagada e acende com um pulinho */
function acende(tr, t) { return seg(t, tr.t0 + tr.dur - .05, tr.t0 + tr.dur + .3); }
function chipTexto(s, x, y, tam, k, corOn) {
  g.save(); g.translate(x, y); const z = 1 + .12 * Math.sin(Math.PI * cl(k)) * (k < 1 ? 1 : 0); g.scale(z, z); g.font = `900 ${tam}px ${F}`; const w = g.measureText(espacoLargo(s)).width + tam * 1.3, h = tam * 1.7;
  g.fillStyle = "#0f172a"; g.strokeStyle = k > 0 ? corOn : "rgba(52,211,153,.4)"; g.lineWidth = 6; rr(-w / 2, -h / 2, w, h, 14); g.fill(); g.stroke();
  g.fillStyle = "rgba(148,163,184,.6)"; for (let n = 0; n < Math.floor(w / 40); n++) { g.fillRect(-w / 2 + 20 + n * 40, -h / 2 - 10, 10, 10); g.fillRect(-w / 2 + 20 + n * 40, h / 2, 10, 10); } // perninhas do chip
  if (k > 0) { g.shadowColor = corOn; g.shadowBlur = 30 * k; }
  g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = k > 0 ? corOn : "rgba(52,211,153,.35)"; g.globalAlpha = .18 + .82 * cl(k * 2); g.fillText(espacoLargo(s), 0, 2); g.restore();
}
function titulo(t) {
  const TAM = VN.titulo.length > 20 ? 100 : 124; // título longo (2 linhas): letra um pouco menor, para não encostar na MISSÃO
  // apagado (só o contorno verde) e, por cima, aceso até onde a faísca já passou (recorte em x)
  g.save(); g.globalAlpha = .28; tituloGrande(VN.titulo, 960, Y_TIT + (TAM < 124 ? 12 : 0), TAM, 1500, "rgba(16,64,52,.95)", "rgba(52,211,153,.6)"); g.restore(); // apagado bem fraquinho: a surpresa é acender
  const xf = xFaisca(t); if (xf < 0) return;
  g.save(); g.beginPath(); g.rect(0, 0, Math.min(W, xf + 20), H); g.clip(); g.shadowColor = OURO; g.shadowBlur = 34 + 14 * Math.sin(t * 8); tituloGrande(VN.titulo, 960, Y_TIT + (TAM < 124 ? 12 : 0), TAM, 1500); g.restore();
}
function nome(t, k) { const fx = seg(t, TRILHAS[3].t0 + TRILHAS[3].dur, TRILHAS[3].t0 + TRILHAS[3].dur + .8); // o brilho passa pelo nome
  g.save(); g.translate(960, 905); g.font = `900 58px ${F}`; const w = g.measureText("Prof. Welington Laignier").width + 120;
  g.fillStyle = k > 0 ? YEL : "#0f172a"; g.strokeStyle = k > 0 ? NAVY : "rgba(52,211,153,.22)"; g.lineWidth = 7; if (k > 0) { g.shadowColor = OURO; g.shadowBlur = 40 * k; } rr(-w / 2, -48, w, 96, 48); g.fill(); g.stroke(); g.shadowBlur = 0;
  txt("Prof. Welington Laignier", 0, 3, 58, 900, k > 0 ? NAVY : "rgba(52,211,153,.16)"); // apagado tão fraco quanto o resto
  if (fx > 0 && fx < 1) { g.save(); rr(-w / 2, -48, w, 96, 48); g.clip(); const x = lerp(-w / 2 - 120, w / 2 + 120, fx); const gs = g.createLinearGradient(x - 80, 0, x + 80, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.75)"); gs.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gs; g.fillRect(-w / 2, -48, w, 96); g.restore(); }
  g.restore(); }
CENAS[0] = { chip: "",
  sons() { const s = [[.02, "zum"], [TRILHAS[0].t0, "whoosh"]]; TRILHAS.forEach((tr, i) => { if (i) s.push([tr.t0, "tec"]); s.push([tr.t0 + tr.dur, i === 3 ? "sino" : "ding"]); });
    return s.concat([[T_PULSO, "festa"], [T_JUNTA, "whoosh"]]); },
  draw(t) {
    const pulso = seg(t, T_PULSO, T_PULSO + 1.6), kj = eio(seg(t, T_JUNTA, FIM)); g.setTransform(1, 0, 0, 1, 0, 0);
    pontas(); g.translate(960, 470); const z = 1 + .12 * Math.sin(Math.PI * pulso) * .3 + .12 * kj + .1 * (1 - eout(seg(t, 0, 1.1))); /* começa um pouco mais perto e abre (nada parado no início) */ g.scale(z, z); g.translate(-960, -470);
    placa(t, pulso);
    TRILHAS.forEach(tr => trilha(tr, t));
    chipTexto("💻 PORTAL DA INFORMÁTICA", 960, 115, 46, acende(TRILHAS[4], t), "#fde68a");
    chipTexto(VN.missao, 960, 275, 50, acende(TRILHAS[1], t), "#fde68a");
    titulo(t);
    chipTexto(VN.serie, 960, 705, 42, acende(TRILHAS[2], t), "#93c5fd");
    nome(t, acende(TRILHAS[3], t));
    // pulso final: anel de luz saindo do centro
    if (pulso > 0 && pulso < 1) { g.strokeStyle = `rgba(${OURO2},${(1 - pulso) * .32})`; g.lineWidth = 18 * (1 - pulso); g.beginPath(); g.arc(960, 540, pulso * 1400, 0, 7); g.stroke(); }
    g.setTransform(1, 0, 0, 1, 0, 0); { const kl = seg(t, FIM - .5, FIM - .1); if (kl > 0) { g.fillStyle = `rgba(253,230,138,${eio(kl)})`; g.fillRect(0, 0, W, H); } } /* "tudo vira luz": chega no dourado cheio e segura os últimos quadros */
  } };
