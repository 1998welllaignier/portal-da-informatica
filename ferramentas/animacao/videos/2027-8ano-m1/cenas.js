/* ============================================================================
   8º ano · Missão 1 · LISTAS: DADOS EM FILA! — animação em código (19/12/2026)
   MUNDO DO VÍDEO: dentro do programa do Léo existe um parque de diversões. As dezenove variáveis
   soltas são caixinhas espalhadas; a lista é a montanha-russa CHAMADA, com carrinhos engatados e
   numerados (posição), um passageiro em cada (item); a câmera do parque fotografa um carrinho de
   cada vez (percorrer).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito, voz-2027-8ano-m1-v1.mp3 (crivo 🟢 em 19/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const BIA8 = { camisa: "#e11d48", cabelo: "#4a2c17", tipo: "longo", pele: "#e0ac80", calca: "#334155", enfeite: "estrela" };
const NOMES = ["Ana", "Bruno", "Carla", "Davi", "Elisa"];
const PELES = ["#e0ac80", "#8a5534", "#c98b5e", "#5c3a24", "#f1c27d"];
const CABELOS = ["#2b1a12", "#111827", "#7c2d12", "#1c1310", "#a16207"];
const CORC = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899", "#14b8a6"];
const COR_LISTA = "#745ba5";
const leo = (x, y, s, keys, t, passo) => pers(LEO, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
const bia = (x, y, s, keys, t, passo) => pers(BIA8, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });

/* ---------------- peças deste vídeo ---------------- */
/** o céu e o fundo do parque (roda-gigante, montanha-russa distante) em parallax */
function parque(t, cam, noite) {
  fundoCor(noite ? "#1e1b4b" : "#7dd3fc", noite ? "#6d28d9" : "#fde68a");
  camCamada(cam[0], cam[1], cam[2], t, .2);
  g.fillStyle = noite ? "#fde68a" : "#fff7c2"; g.beginPath(); g.arc(1500, 180, 70, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { const x = ((i * 520 + t * 18) % 3200) - 600, y = 90 + (i % 3) * 60; g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(x, y, 46, 0, 7); g.arc(x + 54, y - 14, 58, 0, 7); g.arc(x + 110, y, 44, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, .45);
  // roda-gigante
  const rx = 260, ry = 330, R = 230; g.strokeStyle = "#94a3b8"; g.lineWidth = 10; g.beginPath(); g.moveTo(rx - 120, ry + 330); g.lineTo(rx, ry); g.lineTo(rx + 120, ry + 330); g.stroke();
  g.strokeStyle = "#cbd5e1"; g.lineWidth = 8; g.beginPath(); g.arc(rx, ry, R, 0, 7); g.stroke();
  for (let i = 0; i < 8; i++) { const a = t * .25 + i * Math.PI / 4, x = rx + Math.cos(a) * R, y = ry + Math.sin(a) * R; g.strokeStyle = "#cbd5e1"; g.lineWidth = 4; g.beginPath(); g.moveTo(rx, ry); g.lineTo(x, y); g.stroke(); g.fillStyle = CORC[i % 7]; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 22, y, 44, 34, 8); g.fill(); g.stroke(); }
  // montanha-russa distante
  g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 8; g.beginPath(); for (let x = 600; x <= 2800; x += 20) { const y = 420 - Math.max(0, Math.sin((x - 600) / 300)) * 180; x === 600 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (let x = 640; x <= 2800; x += 120) { const y = 420 - Math.max(0, Math.sin((x - 600) / 300)) * 180; g.beginPath(); g.moveTo(x, y); g.lineTo(x, 640); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = noite ? "#4c1d95" : "#86efac"; g.fillRect(-2000, 640, 7000, 1400); g.fillStyle = noite ? "#3b0764" : "#4ade80"; g.fillRect(-2000, 640, 7000, 18);
}
/** trilho reto da montanha-russa (y = topo do trilho) */
function trilho(x0, x1, y) {
  g.fillStyle = "#64748b"; for (let x = x0; x < x1; x += 90) { g.fillRect(x, y + 10, 14, 140); }
  g.strokeStyle = NAVY; g.lineWidth = 6; g.fillStyle = "#e2e8f0"; rr(x0, y, x1 - x0, 18, 9); g.fill(); g.stroke();
  g.fillStyle = "#475569"; for (let x = x0; x < x1; x += 46) { g.fillRect(x, y + 18, 26, 8); }
}
/** passageiro (cabeça e ombros) — i escolhe pele e cabelo; aceno 0..1 */
function passageiro(i, x, y, s, t, aceno) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = CORC[(i + 3) % 7]; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-36, 6, 72, 60, 22); g.fill(); g.stroke();
  if (aceno > 0) { g.save(); g.translate(30, 16); g.rotate(-1.9 + Math.sin(t * 10) * .35 * aceno); g.fillStyle = PELES[i % 5]; rr(-9, -64 * aceno, 18, 64 * aceno, 9); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = PELES[i % 5]; g.beginPath(); g.arc(0, -26, 32, 0, 7); g.fill(); g.stroke();
  g.fillStyle = CABELOS[i % 5]; g.beginPath(); g.arc(0, -34, 32, Math.PI * 1.05, Math.PI * 1.95); g.fill();
  if (i % 2 === 0) { rr(-36, -40, 14, 50, 7); g.fill(); rr(22, -40, 14, 50, 7); g.fill(); }
  g.fillStyle = NAVY; g.beginPath(); g.arc(-11, -24, 4, 0, 7); g.arc(11, -24, 4, 0, 7); g.fill();
  g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.arc(0, -16, 10, .2, Math.PI - .2); g.stroke();
  g.restore();
}
/** um carrinho. o = { num, nome, pass (0..1), vazio, brilho, cor, aceno, quique } */
function carrinho(x, y, s, k, t, o) {
  if (k <= 0) return; o = o || {}; const e = EASE.mola(cl(k)), i = o.num ? o.num - 1 : 0;
  g.save(); g.translate(x, y - (1 - e) * 70 - (o.quique || 0)); g.globalAlpha *= cl(k * 3); g.scale(s, s);
  if (o.brilho > 0) brilho(0, -40, 190, o.brilho, t);
  if (o.pass > 0 && !o.vazio) { g.save(); g.globalAlpha *= cl(o.pass * 3); passageiro(i, 0, -70 - (1 - EASE.mola(cl(o.pass))) * 60, 1, t, o.aceno || 0); g.restore(); }
  g.strokeStyle = NAVY; g.lineWidth = 6;
  if (o.vazio) { g.setLineDash([14, 10]); g.fillStyle = "rgba(255,255,255,.35)"; rr(-110, -60, 220, 100, 26); g.fill(); g.stroke(); g.setLineDash([]); }
  else { g.fillStyle = o.cor || CORC[i % 7]; g.beginPath(); g.moveTo(-110, -60); g.lineTo(110, -60); g.lineTo(96, 40); g.lineTo(-96, 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,.25)"; rr(-96, -52, 192, 14, 7); g.fill(); }
  [-62, 62].forEach(wx => { g.fillStyle = "#334155"; g.beginPath(); g.arc(wx, 44, 20, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(wx, 44, 7, 0, 7); g.fill(); });
  if (o.num) { g.fillStyle = YEL; g.beginPath(); g.arc(0, -8, 30, 0, 7); g.fill(); g.stroke(); txt(String(o.num), 0, -5, 36, 900, NAVY); }
  g.restore();
  if (o.nome && o.pass > 0 && !o.vazio) { const kn = cl((o.pass - .3) * 2); if (kn > 0) pilula(o.nome, x, y - 200 * s, kn, "#fff", 30 * s / .9); }
}
/** engate entre dois carrinhos */
function engate(x0, x1, y, s, k) { if (k <= 0) return; g.save(); g.globalAlpha *= cl(k); g.strokeStyle = NAVY; g.lineWidth = 10 * s; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y); g.lineTo(lerp(x0, x1, eout(cl(k))), y); g.stroke(); g.restore(); }
/** a frente do trem com a placa do nome da lista */
function frente(x, y, s, k, nome, t) {
  if (k <= 0) return; const e = back(cl(k)); g.save(); g.translate(x, y); g.scale(s * e, s * e);
  g.strokeStyle = NAVY; g.lineWidth = 6; g.fillStyle = "#1e40af"; g.beginPath(); g.moveTo(-90, -70); g.lineTo(60, -70); g.quadraticCurveTo(120, -40, 120, 40); g.lineTo(-90, 40); g.closePath(); g.fill(); g.stroke();
  [-40, 60].forEach(wx => { g.fillStyle = "#334155"; g.beginPath(); g.arc(wx, 44, 20, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = YEL; g.beginPath(); g.arc(96, 0, 14, 0, 7); g.fill(); g.stroke(); brilho(110, 0, 60, .5 + .3 * Math.sin(t * 6), t);
  g.save(); g.translate(-10, -128 + Math.sin(t * 2) * 3); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-120, -36, 240, 72, 16); g.fill(); g.stroke(); txt(nome || "CHAMADA", 0, 2, 38, 900, "#1e40af"); g.restore();
  g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(-10, -92); g.lineTo(-10, -70); g.stroke();
  g.restore();
}
/** um trem inteiro: frente + n carrinhos; o.pass(i), o.brilho(i), o.vazio(i), o.k(i), o.nomes */
function trem(x, y, s, n, t, o) {
  o = o || {}; const esp = 270 * s, ks = i => (o.k ? o.k(i) : 1);
  for (let i = 0; i < n; i++) { const cx = x - (i + 1) * esp; if (i > 0) engate(cx + 110 * s, cx + esp - 110 * s, y + 10 * s, s, o.eng ? o.eng(i) : ks(i)); }
  if (o.kFrente !== 0) { engate(x - esp + 110 * s, x - 90 * s, y + 10 * s, s, o.eng ? o.eng(0) : ks(0)); frente(x, y, s, o.kFrente == null ? 1 : o.kFrente, o.placa, t); }
  for (let i = 0; i < n; i++) { const cx = x - (i + 1) * esp; carrinho(cx, y, s, ks(i), t, { num: o.semNum ? 0 : i + 1, nome: o.nomes ? o.nomes[i] : null, pass: o.pass ? o.pass(i) : 0, vazio: o.vazio ? o.vazio(i) : false, brilho: o.brilho ? o.brilho(i) : 0, aceno: o.aceno ? o.aceno(i) : 0, quique: o.quique ? o.quique(i) : Math.abs(Math.sin(t * 5 + i)) * 3 }); }
}
const xCarro = (x, s, i) => x - (i + 1) * 270 * s;
/** caixinha solta (uma variável) */
function caixinha(x, y, s, rotulo, k, rot, valor) {
  if (k <= 0) return; const e = EASE.mola(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.rotate(rot || 0); g.scale(s, s); g.globalAlpha *= cl(k * 3);
  g.strokeStyle = NAVY; g.lineWidth = 5; g.fillStyle = "#d9a066"; rr(-70, -46, 140, 92, 12); g.fill(); g.stroke();
  g.fillStyle = "#b9803f"; g.beginPath(); g.moveTo(-70, -46); g.lineTo(-56, -64); g.lineTo(84, -64); g.lineTo(70, -46); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff"; rr(-58, -24, 116, 40, 10); g.fill(); g.stroke(); txt(rotulo, 0, -3, rotulo.length > 7 ? 20 : 24, 900, NAVY);
  if (valor != null) txt(String(valor), 0, 34, 26, 900, "#7c2d12");
  g.restore();
}
/** cartão branco de conceito (tela grande) */
function cartaoBranco(x, y, w, h, k, rot, desenho) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 36); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); desenho(); }, x, y, 1, rot || 0, k); }
/** gavetas do editor (com a gaveta das Listas) */
const GAV = [["📺", "Mostrar", COR_BLOCO.mostrar], ["🔢", "Número", COR_BLOCO.numero], ["📦", "Variável", COR_BLOCO.variavel], ["🔁", "Repetir", "#d4a017"], ["📝", "Listas", COR_LISTA]];
const NOTAS = [7, 9, 4, 10, 6, 8], NOTAS_W = ["sete", "nove", "quatro", "dez", "seis", "oito"];
/** a lista notas, desenhada como fileira de casinhas numeradas. o = { kItem(i), brilho(i), conta(i) } */
function listaNotas(x, y, t, o) {
  o = o || {}; const cw = 72; g.save(); g.translate(x, y);
  g.fillStyle = COR_LISTA; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-30, -100, cw * 6 + 60, 220, 26); g.fill(); g.stroke(); txt("📝 notas", cw * 3, -64, 34, 900, "#fff");
  NOTAS.forEach((v, i) => { const xx = i * cw, k = o.kItem ? o.kItem(i) : 1; g.fillStyle = "rgba(255,255,255,.25)"; rr(xx + 3, -32, cw - 6, 86, 14); g.fill();
    const b = o.brilho ? o.brilho(i) : 0; if (b > 0) brilho(xx + cw / 2, 10, 90, b, t);
    if (k > 0) { const z = back(cl(k)); g.save(); g.translate(xx + cw / 2, 10); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-31, -34, 62, 68, 12); g.fill(); g.stroke(); txt(String(v), 0, 3, 34, 900, NAVY); g.restore(); }
    const c = o.conta ? o.conta(i) : 1; g.save(); g.globalAlpha *= .4 + .6 * cl(c); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.arc(xx + cw / 2, 82, 17 * (1 + .25 * Math.sin(Math.PI * cl(c))), 0, 7); g.fill(); g.stroke(); txt(String(i + 1), xx + cw / 2, 84, 20, 900, NAVY); g.restore(); });
  g.restore();
}

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "dados") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 540, 1.16], [FIMC[0], 960, 540, 1, "out"]]);
    parque(t, cam, true);
    camCamada(cam[0], cam[1], cam[2], t, 1);
    trilho(-400, 2400, 790);
    const xt = lerp(-200, 2500, (t * .35) % 1.4 / 1.4 * 1.2);
    trem(xt, 760, .6, 5, t, { pass: () => 1 });
    tela();
    letraJanela("LISTAS", 960, 300, 230, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f472b6"); gr.addColorStop(1, "#fde68a"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      c2.strokeStyle = "#1e3a8a"; c2.lineWidth = 14; c2.beginPath(); for (let x = 0; x <= w; x += 10) { const y = h * .6 - Math.sin(x / w * 6.28 + tt) * h * .25; x === 0 ? c2.moveTo(x, y) : c2.lineTo(x, y); } c2.stroke();
      for (let i = 0; i < 5; i++) { const x = ((tt * 160 + i * 90) % (w + 200)) - 100, y = h * .6 - Math.sin(x / w * 6.28 + tt) * h * .25 - 28; c2.fillStyle = CORC[i]; c2.beginPath(); c2.roundRect(x - 34, y - 20, 68, 40, 10); c2.fill(); } }, t);
    palavraMascara("DADOS EM FILA!", 960, 520, seg(t, wt(0, "dados") - .15, wt(0, "dados") + .6), 84);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 620, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 664, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O PROBLEMA: dezenove variáveis, dezenove comandos ================= */
CENAS[1] = { chip: "A CHAMADA DO LÉO",
  sons() { const s = [[INI[1] + .05, "whoosh"], [wt(1, "variavel"), "pop"], [wt(1, "aluno", 0), "pop"], [wt(1, "aluno", 1), "pop"], [wt(1, "aluno", 2), "pop"], [wt(1, "dezenove", 1), "alerta"]];
    for (let i = 0; i < 16; i++) s.push([lerp(wt(1, "aluno", 2) + .5, wt(1, "dezenove", 1) - .2, i / 15), "tique"]); return s; },
  draw(t) {
    const tA = wt(1, "aluno", 0), tM = wt(1, "mostrar"), tD = wt(1, "dezenove", 1);
    const cam = camAt(t, [[INI[1], 700, 560, 1.22], [wt(1, "dezenove", 0) - .3, 760, 540, 1.1], [tA - .4, 1000, 520, 1], [tD - .3, 1040, 500, 1.06]]);
    salaAula(t, cam);
    leo(420, 760, .78, [[INI[1], "animada"], [wt(1, "guardar") - .05, "explicando"], [tA - .05, "foco"], [tM - .05, "pensando"], [tD - .05, "surpresa"]], t, false);
    mesaPC(780, 800, 1.2, () => { txt("chamada.prog", 0, -150, 22, 900, NAVY); for (let i = 0; i < 6; i++) { const k = seg(t, tA + i * .5, tA + i * .5 + .3); if (k > 0) { g.fillStyle = "#94a3b8"; g.fillRect(-96, -128 + i * 16, 120 * k, 8); } } });
    // as caixinhas (uma por variável) se empilham ao lado
    const pos = i => [1190 + (i % 5) * 150, 760 - Math.floor(i / 5) * 118];
    for (let i = 0; i < 19; i++) { const t0 = i < 3 ? wt(1, "aluno", i) : lerp(wt(1, "aluno", 2) + .5, tD - .3, (i - 3) / 15); const [x, y] = pos(i); caixinha(x, y, .95, "aluno" + (i + 1), seg(t, t0 - .1, t0 + .35), (hash(i) - .5) * .12); }
    // contador de comandos
    const n = t < tM ? 0 : Math.min(19, Math.floor(lerp(0, 19.99, seg(t, tM, tD))));
    const kc = seg(t, tM - .2, tM + .2); if (kc > 0) { adesivo(fora => { rr(-230, -70, 460, 140, 36); if (fora) return g.stroke(); g.fillStyle = "#1e293b"; g.fill(); txt("comandos:", -60, 2, 38, 800, "#cbd5e1"); txt(String(n), 140, 2, 70, 900, n >= 19 ? "#f87171" : YEL); }, 1490, 230, 1, -.02, kc);
      if (t > tD - .1) brilho(1630, 230, 140, .9 * (1 - seg(t, tD + 1, tD + 2)), t, "248,113,113"); }
    marca("!", 560, 380, seg(t, tD, tD + .3), t);
  } };

/* ================= cena 2 — VARIÁVEL → bagunça de caixinhas ================= */
CENAS[2] = { chip: "VARIÁVEL",
  sons() { return [[INI[2] + .1, "whoosh"], [wt(2, "valor"), "pop"], [wt(2, "mudar"), "ding"], [wt(2, "aluna"), "desce"], [wt(2, "criar"), "pop"], [wt(2, "bagunca"), "voa"], [wt(2, "soltas"), "alerta"]]; },
  draw(t) {
    const tMa = wt(2, "Mas"), tB = wt(2, "bagunca"), tAl = wt(2, "aluna");
    const cam = camAt(t, [[INI[2], 760, 520, 1.08], [wt(2, "mudar"), 760, 520, 1.12], [tMa - .2, 1000, 540, 1], [tB - .2, 980, 540, .96]]);
    telaGrande(t, cam);
    // o conceito: uma caixa com nome que guarda um valor que muda
    const kConc = seg(t, INI[2] + .1, INI[2] + .6) * (1 - seg(t, tMa - .3, tMa + .2));
    if (kConc > 0) { const v = t < wt(2, "mudar") ? 0 : t < wt(2, "mudar") + .6 ? 1 : 2; g.save(); g.globalAlpha = kConc;
      caixinha(620, 470, 2.2, "pontos", 1, -.03, v); etiqueta("nome", 330, 300, 560, 440, seg(t, wt(2, "nome"), wt(2, "nome") + .4)); etiqueta("valor", 900, 650, 680, 540, seg(t, wt(2, "valor"), wt(2, "valor") + .4));
      pilula("guarda na memória", 1300, 380, seg(t, wt(2, "memoria"), wt(2, "memoria") + .35), "#0ea5e9", 40); pilula("o valor pode mudar", 1300, 520, seg(t, wt(2, "mudar"), wt(2, "mudar") + .35), "#16a34a", 40);
      tela(); palavraMascara("VARIÁVEL", 620, 800, seg(t, wt(2, "Variavel") - .1, wt(2, "Variavel") + .6), 96); g.restore(); aplicaCam(cam[0], cam[1], cam[2], t); }
    // a bagunça: 19 caixinhas + a da aluna nova
    const kB = seg(t, tMa - .2, tMa + .4); if (kB > 0) {
      const esp = eio(seg(t, tB - .1, tB + 1));
      for (let i = 0; i < 20; i++) { const x0 = 560 + (i % 5) * 160, y0 = 820 - Math.floor(i / 5) * 112, x1 = 260 + hash(i * 3) * 1300, y1 = 230 + hash(i * 7) * 560; const t0 = i < 19 ? tMa - .2 + i * .02 : tAl;
        caixinha(lerp(x0, x1, esp), lerp(y0, y1, esp) + Math.sin(t * 2 + i) * esp * 6, .85, "aluno" + (i + 1), i < 19 ? kB : seg(t, t0 - .1, t0 + .5), lerp((hash(i) - .5) * .1, (hash(i + 1) - .5) * 1.1, esp)); }
      pilula("aluna nova!", 1180, 220, seg(t, tAl, tAl + .3) * (1 - seg(t, tB - .4, tB - .1)), "#e11d48", 36);
      leo(1680, 800, .55, [[tMa, "foco"], [tAl - .05, "surpresa"], [wt(2, "criar") - .05, "preocupada"], [tB - .05, "assustada"]], t);
      marca("?", 1760, 470, seg(t, tB + .2, tB + .5), t); }
  } };
const telaGrande = (t, cam) => telaGrandeFundo(t, cam, "#eef2f8");

/* ================= cena 3 — A IDEIA DA BIA e o MERGULHO no parque ================= */
CENAS[3] = { chip: "A IDEIA",
  sons() { return [[wt(3, "Bia") - .3, "whoosh"], [wt(3, "olhou"), "ding"], [wt(3, "entrar") - .2, "zum"], [wt(3, "dentro") - .1, "whoosh"], [wt(3, "juntam"), "voa"], [wt(3, "engatados"), "click"], [wt(3, "atras"), "click"], [wt(3, "CHAMADA"), "festa"]]; },
  draw(t) {
    const tE = wt(3, "entrar"), tDn = wt(3, "dentro"), tM = tDn - .15, tJ = wt(3, "juntam"), tEn = wt(3, "engatados"), tC = wt(3, "CHAMADA");
    if (t < tM) {
      const cam = camAt(t, [[INI[3], 900, 560, 1], [tE - .3, 860, 580, 1.1], [tM, 780, 688, 9, "in"]]); salaAula(t, cam);
      leo(420, 760, .78, [[INI[3], "preocupada"], [wt(3, "olhou") + .2, "curiosa"], [tE - .05, "maravilhada"]], t, false);
      mesaPC(780, 800, 1.2, () => { for (let i = 0; i < 12; i++) caixinha(-80 + (i % 4) * 54, -150 + Math.floor(i / 4) * 40 + hash(i) * 8, .28, "", 1, (hash(i) - .5)); });
      const ch = eout(seg(t, INI[3] - .2, INI[3] + .9)); bia(lerp(1500, 1150, ch), 760, .74, [[INI[3], "foco"], [wt(3, "olhou") - .05, "animada"], [wt(3, "juntos") - .05, "explicando"]], t, ch < 1 ? Math.sin(t * 14) : 0);
      marca("lampada", 1150, 300, seg(t, wt(3, "olhou"), wt(3, "olhou") + .3), t);
      balao("E se ficassem juntos?", 1340, 330, seg(t, wt(3, "juntos") - .2, wt(3, "juntos") + .2) * (1 - seg(t, tE - .3, tE)));
      riscosVelocidade(960, 540, 0, seg(t, tM - .8, tM), t); clarao(t, tM, .5); return;
    }
    const cam = camAt(t, [[tM, 1000, 500, 2.2], [tM + 1.4, 980, 520, 1, "out"], [tEn - .3, 900, 540, 1.02], [tC - .4, 1240, 520, 1.12], [FIMC[3], 1240, 520, 1.14]]);
    parque(t, cam); trilho(-300, 2300, 700);
    const XF = 1700, S = .78, voa = i => eio(seg(t, tJ + i * .12, tJ + .9 + i * .12));
    // caixinhas soltas voam e viram carrinhos vazios (o encaixe acontece ao chegar)
    for (let i = 0; i < 5; i++) { const v = voa(i), x0 = 300 + hash(i * 3) * 1200, y0 = 320 + hash(i * 7) * 220, x1 = xCarro(XF, S, i), y1 = 670;
      if (v < 1) caixinha(lerp(x0, x1, v), lerp(y0, y1, v) - Math.sin(Math.PI * v) * 60, lerp(.9, 1.2, v), "aluno" + (i + 1), seg(t, tM + 1, tM + 1.4), lerp((hash(i) - .5), 0, v)); }
    for (let i = 5; i < 12; i++) { const v = eio(seg(t, tJ + .3, tJ + 1.2)); caixinha(lerp(300 + hash(i * 3) * 1200, 2600, v), 320 + hash(i * 7) * 220, .9, "aluno" + (i + 1), seg(t, tM + 1, tM + 1.4) * (1 - v), (hash(i) - .5)); }
    trem(XF, 670, S, 5, t, { k: i => seg(t, tJ + .8 + i * .12, tJ + 1 + i * .12), vazio: () => true, eng: i => seg(t, tEn + i * .15, tEn + .4 + i * .15), kFrente: seg(t, tC - .15, tC + .4), quique: () => 0 });
    leo(240, 800, .5, [[tM, "surpresa"], [tJ, "maravilhada"]], t); bia(110, 800, .48, [[tM, "animada"]], t);
    tela(); clarao(t, tM, .5);
    matchCut(t, tJ + 1.05, { x: 960, y: 420, w: 120, h: 80, r: 12, cor: "#d9a066" }, { x: 960, y: 420, w: 160, h: 70, r: 22, cor: CORC[0] }, .3);
  } };

/* ================= cena 4 — LISTA e ESTRUTURA DE DADOS ================= */
CENAS[4] = { chip: "LISTA",
  sons() { return [[INI[4] + .1, "whoosh"], [wt(4, "lista"), "pop"], [wt(4, "varios"), "tique"], [wt(4, "ordem"), "tique"], [wt(4, "nome"), "tique"], [wt(4, "Estrutura", 1), "ding"], [wt(4, "simples"), "pop"], [wt(4, "fila"), "whoosh"], [wt(4, "lugar"), "ding"]]; },
  draw(t) {
    const tES = wt(4, "Estrutura", 1), tF = wt(4, "fila");
    const cam = camAt(t, [[INI[4], 620, 520, 1.12], [tES - .3, 960, 520, 1], [tF - .3, 1240, 600, 1.1], [FIMC[4], 1250, 600, 1.12]]);
    telaGrande(t, cam);
    cartaoBranco(560, 440, 700, 560, seg(t, INI[4] + .1, INI[4] + .6), -.02, () => {
      for (let i = 0; i < 5; i++) { const x = -250 + i * 125; g.fillStyle = CORC[i]; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - 50, -200, 100, 70, 14); g.fill(); g.stroke(); txt(String(i + 1), x, -164, 34, 900, "#fff"); if (i > 0) { g.beginPath(); g.moveTo(x - 75, -165); g.lineTo(x - 50, -165); g.stroke(); } }
      [["vários itens", "varios"], ["em ordem", "ordem"], ["um nome só", "nome"]].forEach(([s, w], i) => { const k = seg(t, wt(4, w), wt(4, w) + .35); if (k > 0) { visto(-220, -40 + i * 100, 26, k); txt(s, 30, -38 + i * 100, 44, 900, NAVY); } });
    });
    tela(); palavraMascara("LISTA", 560, 820, seg(t, wt(4, "lista") - .1, wt(4, "lista") + .6), 100); aplicaCam(cam[0], cam[1], cam[2], t);
    // estrutura de dados: o "armário" organizado
    adesivo(fora => { rr(-280, -150, 560, 300, 34); if (fora) return g.stroke(); g.fillStyle = "#0f766e"; g.fill(); txt("ESTRUTURA DE DADOS", 0, -96, 38, 900, "#fff"); txt("jeito de organizar os dados", 0, -46, 30, 800, "#ccfbf1");
      for (let i = 0; i < 4; i++) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-220 + i * 112, 0, 96, 110, 12); g.fill(); g.stroke(); txt(["📝", "🗂️", "🌳", "📚"][i], -172 + i * 112, 52, 46, 400, "#000"); }
      const ks = seg(t, wt(4, "simples"), wt(4, "simples") + .4); if (ks > 0) { g.strokeStyle = YEL; g.lineWidth = 10; rr(-226, -6, 108, 122, 16); g.stroke(); } }, 1380, 350, 1, .02, seg(t, tES - .1, tES + .4));
    pilula("a mais simples", 1150, 530, seg(t, wt(4, "simples"), wt(4, "simples") + .35), YEL, 32);
    // a fila da merenda
    const kf = seg(t, tF - .1, tF + .4); if (kf > 0) { adesivo(fora => { rr(-340, -150, 680, 300, 34); if (fora) return g.stroke(); g.fillStyle = "#fff7ed"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
        g.fillStyle = "#f97316"; rr(160, -70, 160, 150, 14); g.fill(); g.stroke(); txt("🍲", 240, -10, 56, 400, "#000"); txt("merenda", 240, 54, 24, 900, "#fff");
        for (let i = 0; i < 4; i++) { const x = 100 - i * 120; passageiro(i, x, 20 + Math.sin(t * 3 + i) * 3, .9, t, 0); const kl = seg(t, wt(4, "pessoa") + i * .15, wt(4, "pessoa") + .3 + i * .15); if (kl > 0) { g.save(); g.globalAlpha = kl; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(x, 110, 22, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), x, 112, 24, 900, NAVY); g.restore(); } } }, 1380, 730, 1, -.02, kf); }
  } };

/* ================= cena 5 — ARRAY, VETOR, ITEM ================= */
CENAS[5] = { chip: "ARRAY",
  sons() { return [[wt(5, "array") - .1, "pop"], [wt(5, "fileira"), "tique"], [wt(5, "vetor"), "pop"], [wt(5, "item"), "ding"], [wt(5, "elemento"), "tique"], [wt(5, "passageiro"), "pop"]]; },
  draw(t) {
    const tI = wt(5, "item");
    const cam = camAt(t, [[INI[5], 760, 500, 1.06], [wt(5, "vetor") - .2, 860, 520, 1], [tI - .3, 1100, 620, 1.04], [FIMC[5], 1110, 620, 1.06]]);
    telaGrande(t, cam);
    termoIngles("array", "fileira arrumada", "o nome da lista em inglês", 720, 330, seg(t, wt(5, "array") - .1, wt(5, "array") + .45), .92);
    pilula("em português, também: vetor", 1450, 250, seg(t, wt(5, "vetor"), wt(5, "vetor") + .35), "#0ea5e9", 38);
    const kt = seg(t, wt(5, "guardado") - .4, wt(5, "guardado") + .2); if (kt > 0) { g.save(); g.globalAlpha = kt; g.fillStyle = "#dbeafe"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(240, 560, 1560, 300, 40); g.fill(); g.stroke(); g.restore();
      trilho(300, 1740, 790); trem(1740, 760, .62, 5, t, { k: () => kt, nomes: NOMES, pass: i => seg(t, wt(5, "guardado") - .2 + i * .1, wt(5, "guardado") + .3 + i * .1), brilho: i => i === 2 ? seg(t, tI - .1, tI + .3) : 0, placa: "CHAMADA" }); }
    setaTracejada(1560, 500, xCarro(1740, .62, 2) + 30, 610, seg(t, tI + .2, tI + .7), t);
    tela(); palavraMascara("ITEM", 1560, 420, seg(t, tI - .1, tI + .6), 80, "ou elemento");
  } };

/* ================= cena 6 — POSIÇÃO (índice): cada nome no seu carrinho ================= */
CENAS[6] = { chip: "POSIÇÃO",
  sons() { const s = [[INI[6] + .1, "whoosh"], [wt(6, "indice"), "ding"]]; NOMES.forEach(n => s.push([wt(6, n), "pop"])); return s; },
  draw(t) {
    const tN = NOMES.map(n => wt(6, n)), XF = 1900, S = .9, cx = i => xCarro(XF, S, i);
    const kf = [[INI[6], 1300, 520, 1], [wt(6, "indice") - .3, 1200, 520, 1.1], [wt(6, "primeira") - .3, cx(0), 520, 1.15]];
    tN.forEach((tt, i) => kf.push([tt - .35, cx(i) + 40, 520, 1.15]));
    kf.push([FIMC[6], 1000, 520, .82]);
    const cam = camAt(t, kf); parque(t, cam); trilho(-600, 2400, 700);
    const kd = i => seg(t, tN[i] - .1, tN[i] + .45);
    trem(XF, 670, S, 5, t, { nomes: NOMES, vazio: i => kd(i) <= 0, pass: kd, brilho: i => seg(t, tN[i] - .15, tN[i] + .2) * (1 - seg(t, (tN[i + 1] || FIMC[6]) - .3, tN[i + 1] || FIMC[6])) + (i === 0 ? seg(t, wt(6, "primeira"), wt(6, "primeira") + .3) * (1 - seg(t, tN[0] - .4, tN[0])) : 0) });
    pilula("POSIÇÃO = índice", cx(0) + 360, 300, seg(t, wt(6, "indice") - .1, wt(6, "indice") + .3), YEL, 44);
    tela();
  } };

/* ================= cena 7 — CHAMADA[3] ================= */
CENAS[7] = { chip: "CHAMADA[3]",
  sons() { return [[wt(7, "nome"), "pop"], [wt(7, "colchetes"), "click"], [wt(7, "posicao"), "pop"], [wt(7, "quer"), "whoosh"], [wt(7, "quem"), "misterio"], [wt(7, "Carla"), "festa"]]; },
  draw(t) {
    const tCo = wt(7, "colchetes"), tP = wt(7, "posicao"), tQ = wt(7, "quer"), tQm = wt(7, "quem"), tCa = wt(7, "Carla");
    const cam = camAt(t, [[INI[7], 960, 470, 1.08], [tQ - .3, 960, 520, 1], [tQm - .3, 1000, 580, 1.06], [FIMC[7], 1000, 580, 1.08]]);
    telaGrande(t, cam);
    // a etiqueta grande se monta: CHAMADA + [ ] + 3
    g.save(); g.translate(960, 300); g.font = `900 120px ${F}`; const wN = g.measureText("CHAMADA").width; g.restore();
    const kN = seg(t, wt(7, "nome") - .1, wt(7, "nome") + .4), kC = seg(t, tCo - .1, tCo + .4), kP = seg(t, tP - .1, tP + .4);
    if (kN > 0) { const abre = eio(kC); g.save(); g.translate(960 - abre * 120, 300); g.scale(back(kN), back(kN)); txt("CHAMADA", 0, 0, 120, 900, "#1e40af"); g.restore(); }
    if (kC > 0) { const x0 = 960 - 120 + wN / 2 + 30; g.save(); g.globalAlpha = kC; txt("[", x0 + 20 - (1 - eout(kC)) * 30, 292, 140, 900, "#e11d48"); txt("]", x0 + 170 + (1 - eout(kC)) * 30, 292, 140, 900, "#e11d48"); g.restore();
      if (kP > 0) { g.save(); g.translate(x0 + 95, 302); g.scale(back(kP), back(kP)); txt("3", 0, 0, 120, 900, NAVY); g.restore(); }
      pilula("nome da lista", 960 - 120, 190, kC * (1 - seg(t, tQm - .5, tQm - .2)), "#1e40af", 30); pilula("posição", x0 + 95, 190, kP * (1 - seg(t, tQm - .5, tQm - .2)), "#e11d48", 30); }
    // a montanha-russa embaixo
    const XF = 1700, S = .7; trilho(200, 1800, 760);
    trem(XF, 730, S, 5, t, { nomes: NOMES, pass: () => 1, aceno: i => i === 2 ? seg(t, tCa - .2, tCa + .3) : 0, brilho: i => i === 2 ? seg(t, tQ, tQ + .5) : 0 });
    if (t > tQ - .1) { const x0 = 960 - 120 + wN / 2 + 30 + 95; setaTracejada(x0, 380, xCarro(XF, S, 2) + 20, 560, seg(t, tQ, tQ + .6), t); }
    const [hx, hy] = naTela(xCarro(XF, S, 2), 660); holofote(hx, hy, 260, .55 * seg(t, tQm, tQm + .4));
    camCamada(cam[0], cam[1], cam[2], t, 1); palavra("A CARLA!", xCarro(XF, S, 2), 430, seg(t, tCa, tCa + .35), 60);
    tela();
  } };

/* ================= cena 8 — TAMANHO ================= */
CENAS[8] = { chip: "TAMANHO",
  sons() { const s = [[INI[8] + .1, "whoosh"], [wt(8, "Cinco"), "ding"], [wt(8, "tamanho"), "pop"], [wt(8, "cinco", 1), "ding"], [wt(8, "ultima"), "whoosh"], [wt(8, "igual"), "festa"]];
    for (let i = 0; i < 5; i++) s.push([lerp(wt(8, "montanha") - .1, wt(8, "Cinco") - .4, i / 4), "tique"]); return s; },
  draw(t) {
    const tC = wt(8, "Cinco"), tT = wt(8, "tamanho"), tU = wt(8, "ultima"), tIg = wt(8, "igual"), XF = 1560, S = .72;
    const cam = camAt(t, [[INI[8], 960, 480, 1.08], [tT - .3, 960, 520, 1], [tU - .3, 1100, 520, 1.06]]);
    telaGrande(t, cam);
    trilho(150, 1660, 420); trem(XF, 390, S, 5, t, { nomes: NOMES, pass: () => 1, brilho: i => i === 4 ? seg(t, tU, tU + .4) : 0 });
    // contagem: um bloquinho por carrinho
    for (let i = 0; i < 5; i++) { const tc = lerp(wt(8, "montanha") - .1, tC - .4, i / 4), k = seg(t, tc, tc + .3); const x = xCarro(XF, S, i); if (k <= 0) continue;
      const vai = eio(seg(t, tT + .2, tT + 1)), bx = lerp(x, 560 + (4 - i) * 70, vai), by = lerp(560, 600, vai);
      g.save(); g.translate(bx, by); g.scale(back(k), back(k)); g.fillStyle = CORC[i]; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-30, -30, 60, 60, 12); g.fill(); g.stroke(); txt(String(5 - (4 - i)), 0, 3, 30, 900, "#fff"); g.restore(); }
    palavra("5", 1780, 380, seg(t, tC, tC + .35), 140, .04);
    tela(); palavraMascara("TAMANHO", 880, 740, seg(t, tT - .1, tT + .6), 96, "quantos itens a lista tem"); aplicaCam(cam[0], cam[1], cam[2], t);
    palavra("= 5", 1500, 730, seg(t, wt(8, "cinco", 1), wt(8, "cinco", 1) + .35), 110, 0);
    if (t > tU) setaTracejada(xCarro(XF, S, 4), 470, 1480, 650, seg(t, tU + .1, tU + .7), t);
    pilula("última posição = tamanho", 960, 880 - 40, seg(t, tIg, tIg + .35), "#16a34a", 40);
  } };

/* ================= cena 9 — PERCORRER: a foto do passeio ================= */
CENAS[9] = { chip: "PERCORRER",
  sons() { const s = [[INI[9] + .1, "whoosh"], [wt(9, "percorrer"), "pop"], [wt(9, "repeticao"), "ding"]]; for (let i = 0; i < 5; i++) s.push([tFoto(i), "click"]); return s; },
  draw(t) {
    const tP = wt(9, "percorrer"), tR = wt(9, "repeticao"), S = .8;
    const cam = camAt(t, [[INI[9], 960, 560, 1.1], [wt(9, "fotografa") - .3, 960, 560, 1], [tP - .3, 960, 500, 1], [FIMC[9], 960, 500, 1.02]]);
    parque(t, cam); trilho(-600, 2600, 720);
    // câmera do parque num poste (no centro)
    g.fillStyle = "#475569"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(1180, 380, 20, 340, 6); g.fill(); g.stroke(); g.save(); g.translate(1190, 380); g.rotate(.35); g.fillStyle = "#1f2937"; rr(-60, -40, 120, 80, 14); g.fill(); g.stroke(); g.fillStyle = "#60a5fa"; g.beginPath(); g.arc(-60, 0, 22, 0, 7); g.fill(); g.stroke(); g.restore();
    const x = xTrem(t);
    trem(x, 690, S, 5, t, { nomes: NOMES, pass: () => 1, aceno: i => Math.max(0, 1 - Math.abs(t - tFoto(i)) * 2), brilho: i => Math.max(0, 1 - Math.abs(t - tFoto(i)) * 3) });
    riscosVelocidade(960, 600, 0, .35 * seg(t, wt(9, "fotografa") - .5, wt(9, "fotografa")) * (1 - seg(t, tFoto(4) + .5, tFoto(4) + 1)), t);
    tela();
    for (let i = 0; i < 5; i++) { const k = seg(t, tFoto(i), tFoto(i) + .4); clarao(t, tFoto(i), .25, "#fff");
      if (k > 0) adesivo(fora => { rr(-80, -95, 160, 190, 10); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.fillStyle = "#bae6fd"; g.fillRect(-66, -82, 132, 120); passageiro(i, 0, -10, .9, t, 0); txt(String(i + 1) + " · " + NOMES[i], 0, 70, 22, 900, NAVY); }, 560 + i * 200, 240, .9, (hash(i) - .5) * .15, k); }
    palavraMascara("PERCORRER", 760, 470, seg(t, tP - .1, tP + .6), 84, "passar por todos os itens");
    const kr = seg(t, tR - .1, tR + .4); if (kr > 0) { g.save(); g.translate(1480, 460); g.scale(back(kr), back(kr)); g.rotate(t * 2); g.strokeStyle = "#16a34a"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.arc(0, 0, 70, .3, 5.6); g.stroke(); g.fillStyle = "#16a34a"; g.beginPath(); g.moveTo(70 * Math.cos(5.6) + 20, 70 * Math.sin(5.6) - 10); g.lineTo(70 * Math.cos(5.6) - 28, 70 * Math.sin(5.6) - 10); g.lineTo(70 * Math.cos(5.6) - 4, 70 * Math.sin(5.6) + 26); g.fill(); g.restore(); pilula("REPETIÇÃO", 1480, 590, kr, "#16a34a", 36); }
    textoNaFala(t, [["o", wt(9, "mesmo") - .15], ["mesmo", wt(9, "mesmo")], ["passo,", wt(9, "passo")], ["várias", wt(9, "varias")], ["vezes", wt(9, "vezes")]], 1110, 720, 56, "#fff");
  } };
function tFoto(i) { return lerp(wt(9, "fotografa") + .4, wt(9, "ultimo") + .1, i / 4); }
/** posição da frente do trem na cena 9: cada carrinho passa pela câmera (x = 1190) no seu tFoto */
function xTrem(t) { const S = .8, esp = 270 * S, t0 = tFoto(0), t4 = tFoto(4), v = esp * 4 / Math.max(.5, t4 - t0); const base = 1190 + esp; return base + (t - t0) * v; }

/* ================= cena 10 — ANTES × DEPOIS ================= */
CENAS[10] = { chip: "ANTES × DEPOIS",
  sons() { return [[INI[10] + .1, "whoosh"], [wt(10, "dezenove"), "pop"], [wt(10, "repeticao"), "ding"], [wt(10, "nova"), "desce"], [wt(10, "fim"), "click"]]; },
  draw(t) {
    const tN = wt(10, "nova"), tF = wt(10, "fim");
    const cam = camAt(t, pullback(INI[10] + .4, 1.8, [560, 520, 1.5], [960, 520, 1], INI[10]));
    telaGrande(t, cam);
    cartaoBranco(520, 470, 760, 620, 1, -.02, () => { txt("ANTES", 0, -250, 48, 900, "#e11d48");
      for (let i = 0; i < 19; i++) caixinha(-280 + (i % 5) * 140 + (hash(i) - .5) * 30, -150 + Math.floor(i / 5) * 92, .62, "aluno" + (i + 1), 1, (hash(i + 2) - .5) * .5);
      txt("19 variáveis · 19 comandos", 0, 250, 36, 900, NAVY); });
    cartaoBranco(1400, 470, 760, 620, seg(t, INI[10] + 1.3, INI[10] + 1.8), .02, () => { txt("DEPOIS", 0, -250, 48, 900, "#16a34a"); txt("1 lista · 1 repetição", 0, 250, 36, 900, NAVY); });
    const kD = seg(t, INI[10] + 1.5, INI[10] + 2); if (kD > 0) { g.save(); g.globalAlpha = kD; trilho(1060, 1760, 520);
      const sl = eio(seg(t, tN, tN + .9)), XF = 1700 + sl * 0; trem(XF - sl * 0, 490, .42, 4, t, { semNum: true, pass: () => 1 });
      const xn = lerp(2100, xCarro(1700, .42, 4), EASE.mola(cl(seg(t, tN, tN + .9)))); carrinho(xn, 490, .42, seg(t, tN - .1, tN + .2), t, { pass: 1, num: 0, brilho: seg(t, tF - .1, tF + .4) });
      if (t > tN + .8) engate(xCarro(1700, .42, 4) + 46, xCarro(1700, .42, 3) - 46, 494, .42, 1);
      const kr = seg(t, wt(10, "repeticao"), wt(10, "repeticao") + .4); if (kr > 0) { g.save(); g.translate(1400, 360); g.rotate(t * 2); g.strokeStyle = "#16a34a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.arc(0, 0, 44 * back(kr), .3, 5.6); g.stroke(); g.restore(); }
      g.restore(); }
    pilula("+1 item no fim", 1400, 640, seg(t, tF, tF + .35), "#16a34a", 40);
  } };

/* ================= cena 11 — ORDENADA ================= */
CENAS[11] = { chip: "ORDENADA",
  sons() { return [[wt(11, "ordenada"), "pop"], [wt(11, "crescente"), "whoosh"], ...["tres", "oito", "doze", "vinte"].map(w => [wt(11, w), "tique"]), [wt(11, "decrescente"), "whoosh"], [wt(11, "alfabetica"), "whoosh"], [wt(11, "desordenada"), "alerta"], [wt(11, "procurar"), "whoosh"], [wt(11, "facil"), "festa"]]; },
  draw(t) {
    const tPr = wt(11, "procurar");
    const cam = camAt(t, [[INI[11], 960, 480, 1.06], [wt(11, "crescente") - .3, 900, 420, 1.12], [wt(11, "decrescente") - .3, 900, 500, 1.06], [wt(11, "alfabetica") - .3, 900, 580, 1.04], [wt(11, "desordenada") - .3, 900, 640, 1.04], [tPr - .3, 960, 520, 1]]);
    telaGrande(t, cam);
    const fila = (y, k, rot, cor, itens, ks, alt) => { if (k <= 0) return; pilula(rot, 430, y, k, cor, 34);
      itens.forEach((v, i) => { const kk = ks ? ks(i) : k; if (kk <= 0) return; const x = 760 + i * 170, h = alt ? alt[i] : 0, z = back(cl(kk)); g.save(); g.translate(x, y); g.scale(z, z);
        if (h) { g.fillStyle = cor; g.globalAlpha *= .35; rr(-50, 40 - h, 100, h, 10); g.fill(); g.globalAlpha /= .35; }
        g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-60, -40, 120, 80, 18); g.fill(); g.stroke(); txt(String(v), 0, 3, 40, 900, NAVY); g.restore(); }); };
    const Y = [320, 470, 620, 770];
    fila(Y[0], seg(t, wt(11, "crescente") - .1, wt(11, "crescente") + .3), "crescente ↗", "#16a34a", [3, 8, 12, 20], i => seg(t, wt(11, ["tres", "oito", "doze", "vinte"][i]) - .05, wt(11, ["tres", "oito", "doze", "vinte"][i]) + .3), [20, 40, 60, 90]);
    fila(Y[1], seg(t, wt(11, "decrescente") - .1, wt(11, "decrescente") + .3), "decrescente ↘", "#2563eb", [20, 12, 8, 3], i => seg(t, wt(11, "decrescente") + i * .12, wt(11, "decrescente") + .3 + i * .12), [90, 60, 40, 20]);
    fila(Y[2], seg(t, wt(11, "alfabetica") - .1, wt(11, "alfabetica") + .3), "alfabética A–Z", "#9333ea", ["Ana", "Bruno", "Carla", "Davi"], i => seg(t, wt(11, "alfabetica") + i * .12, wt(11, "alfabetica") + .3 + i * .12));
    const kd = seg(t, wt(11, "misturados") - .1, wt(11, "misturados") + .3); fila(Y[3], kd, "desordenada ✗", "#e11d48", [12, 3, 20, 8], i => kd * (1 + 0 * i));
    if (kd > 0) { const sh = Math.sin(t * 30) * 4 * (1 - seg(t, wt(11, "desordenada") + .4, wt(11, "desordenada") + .8)); g.save(); g.translate(sh, 0); g.restore(); }
    // a lupa procura na fila ordenada
    const kl = seg(t, tPr - .1, tPr + .4); if (kl > 0) { const x = lerp(760, 1100, eio(seg(t, tPr, tPr + 1.2))); g.save(); g.translate(x + 60, Y[0] + 50); g.strokeStyle = NAVY; g.lineWidth = 10; g.fillStyle = "rgba(191,219,254,.45)"; g.beginPath(); g.arc(0, 0, 56 * back(kl), 0, 7); g.fill(); g.stroke(); g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(40, 40); g.lineTo(90, 90); g.stroke(); g.restore(); }
    pilula("muito mais fácil!", 1640, Y[0], seg(t, wt(11, "facil"), wt(11, "facil") + .35), YEL, 38);
    tela(); palavraMascara("ORDENADA", 960, 175, seg(t, wt(11, "ordenada") - .1, wt(11, "ordenada") + .6), 80);
  } };

/* ================= cenas 12 e 13 — NO EDITOR DE BLOCOS ================= */
const B_OBTER = (k, kn) => ["em lista", { s: "notas", tipo: "var" }, "obter #", { s: "2", tipo: "num", brilho: kn }];
CENAS[12] = { chip: "NO EDITOR",
  sons() { const s = [[INI[12] + .1, "whoosh"], [wt(12, "criada"), "click"], [wt(12, "bloco", 1), "click"], [wt(12, "dois"), "pop"], [wt(12, "busca"), "voa"], [wt(12, "Junte"), "click"], [wt(12, "rode"), "click"], [wt(12, "nove", 1), "ding"]]; NOTAS_W.forEach(w => s.push([wt(12, w), "tique"])); return s; },
  draw(t) {
    const tB = wt(12, "bloco", 1), tBu = wt(12, "busca"), tJ = wt(12, "Junte"), tR = wt(12, "rode"), t9 = wt(12, "nove", 1);
    const cam = camAt(t, [[INI[12], 960, 540, .94], [wt(12, "criada") - .3, 1300, 420, 1.06], [tB - .3, 800, 480, 1.04], [tJ - .3, 900, 520, 1], [tR - .3, 1000, 560, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(40, 150, 1350, 700, GAV, 4, seg(t, INI[12] + .2, INI[12] + .5), t);
    listaNotas(1440, 300, t, { kItem: i => seg(t, wt(12, NOTAS_W[i], i === 1 ? 0 : 0) - .05, wt(12, NOTAS_W[i]) + .3), brilho: i => i === 1 ? seg(t, tBu, tBu + .3) * (1 - seg(t, t9 + .8, t9 + 1.4)) : 0, conta: i => i === 1 ? seg(t, wt(12, "posicao") - .1, wt(12, "posicao") + .3) : 0 });
    const kJ = eio(seg(t, tJ, tJ + .6));
    // o bloco "em lista notas obter # 2" (valor) e o "mostrar na tela" que o recebe
    bloco(385, 300, ["mostrar na tela", { tipo: "blk", partes: B_OBTER(0, seg(t, wt(12, "dois") - .1, wt(12, "dois") + .4) * (1 - seg(t, wt(12, "dois") + 1.2, wt(12, "dois") + 1.8))), cor: COR_LISTA }], seg(t, tJ - .1, tJ + .3), t, { cor: COR_BLOCO.mostrar, saida: true });
    if (kJ < 1) bloco(lerp(430, 660, kJ), lerp(480, 300, kJ), B_OBTER(0, seg(t, wt(12, "dois") - .1, wt(12, "dois") + .4)), seg(t, tB - .1, tB + .5) * (1 - seg(t, tJ + .2, tJ + .4)), t, { valor: true, cor: COR_LISTA });
    // a busca: o 9 sobe da lista
    const kf = seg(t, tBu, tBu + .6); if (kf > 0 && kf < 1) { g.save(); g.globalAlpha = Math.sin(Math.PI * kf); txt("9", lerp(1548, 1200, eio(kf)), lerp(310, 340, eio(kf)) - Math.sin(Math.PI * kf) * 80, 56, 900, "#7c3aed"); g.restore(); }
    botaoRodar(1200, 770, seg(t, tR - .1, tR + .3), t);
    telaSaida(1450, 560, 400, 260, ["9"], seg(t, t9 - .15, t9 + .4), t);
    tela();
  } };
CENAS[13] = { chip: "TAMANHO",
  sons() { const s = [[wt(13, "bloco"), "click"], [wt(13, "Rode"), "click"], [wt(13, "seis"), "ding"], [wt(13, "ultima"), "pop"]]; for (let i = 0; i < 6; i++) s.push([lerp(wt(13, "conta"), wt(13, "Rode") - .2, i / 5), "tique"]); return s; },
  draw(t) {
    const tB = wt(13, "bloco"), tC = wt(13, "conta"), tR = wt(13, "Rode"), t6 = wt(13, "seis"), tU = wt(13, "ultima");
    const cam = camAt(t, [[INI[13], 1000, 560, 1.02], [tC - .3, 1100, 480, 1.04], [tR - .3, 1000, 560, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(40, 150, 1350, 700, GAV, 4, 1, t);
    const troca = seg(t, tB - .2, tB + .3);
    if (troca < 1) { g.save(); g.globalAlpha = 1 - troca; bloco(385, 300, ["mostrar na tela", { tipo: "blk", partes: B_OBTER(0, 0), cor: COR_LISTA }], 1, t, { cor: COR_BLOCO.mostrar, saida: true }); g.restore(); }
    bloco(385, 300, ["mostrar na tela", { tipo: "blk", partes: ["tamanho de", { s: "notas", tipo: "var" }], cor: COR_LISTA, brilho: seg(t, tB, tB + .4) * (1 - seg(t, tB + 1.2, tB + 1.8)) }], troca, t, { cor: COR_BLOCO.mostrar, saida: true });
    listaNotas(1440, 300, t, { conta: i => seg(t, lerp(tC, tR - .2, i / 5) - .05, lerp(tC, tR - .2, i / 5) + .25), brilho: i => i === 5 ? seg(t, tU - .1, tU + .3) : 0 });
    botaoRodar(1200, 770, seg(t, tR - .1, tR + .3), t);
    telaSaida(1450, 560, 400, 260, ["6"], seg(t, t6 - .15, t6 + .4), t);
    tela(); palavra("6 itens · última posição: 6", 820, 620, seg(t, tU, tU + .35), 50, 0);
  } };

/* ================= cena 14 — VITÓRIA: a CHAMADA com 19 carrinhos ================= */
CENAS[14] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[wt(14, "refez"), "whoosh"], [wt(14, "CHAMADA"), "pop"], [wt(14, "repeticao"), "ding"], [wt(14, "novo"), "desce"], [wt(14, "fim"), "click"], [wt(14, "cumprida"), "festa"]]; },
  draw(t) {
    const tN = wt(14, "novo"), tFi = wt(14, "fim"), tCu = wt(14, "cumprida"), S = .5;
    const cam = camAt(t, pullback(wt(14, "CHAMADA") - .2, 2, [1500, 560, 1.4], [1000, 520, .72], INI[14]));
    parque(t, cam, false); trilho(-1400, 3200, 700);
    const XF = 2600 - (t - INI[14]) * 70;
    trem(XF, 680, S, 19, t, { pass: () => 1, k: i => seg(t, wt(14, "CHAMADA") - .4 + i * .04, wt(14, "CHAMADA") - .1 + i * .04) });
    const xn = lerp(xCarro(XF, S, 19) - 600, xCarro(XF, S, 19), EASE.mola(cl(seg(t, tN, tN + 1)))); carrinho(xn, 680, S, seg(t, tN - .1, tN + .2), t, { num: 20, pass: 1, brilho: seg(t, tFi, tFi + .4) * (1 - seg(t, tFi + 1, tFi + 1.5)) });
    if (t > tN + .9) engate(xCarro(XF, S, 19) + 55, xCarro(XF, S, 18) - 55, 685, S, 1);
    leo(1600, 900, .5, [[INI[14], "orgulhosa"], [tCu - .05, "feliz"]], t); bia(1760, 900, .48, [[INI[14], "animada"], [tCu - .05, "feliz"]], t);
    tela();
    pilula("19 nomes · 1 lista", 960, 200, seg(t, wt(14, "dezenove"), wt(14, "dezenove") + .35) * (1 - seg(t, tCu - .4, tCu - .1)), "#1e40af", 40);
    palavra("MISSÃO CUMPRIDA!", 960, 210, seg(t, tCu, tCu + .4), 80); confete(t, tCu, 960, 300);
  } };

/* ================= cena 15 — ONDE EU USO ISSO? ================= */
CENAS[15] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "historico"), "pop"], [wt(15, "application"), "pop"], [wt(15, "classificacao"), "pop"], [wt(15, "impressao"), "pop"], [wt(15, "impresso"), "ding"]]; },
  draw(t) {
    const tH = wt(15, "historico"), tAp = wt(15, "application"), tCl = wt(15, "classificacao"), tIm = wt(15, "impressao");
    const cam = camAt(t, [[INI[15], 960, 540, 1.04], [tH - .3, 480, 520, 1.12], [tAp - .4, 960, 480, 1.06], [tCl - .3, 960, 540, 1.12], [tIm - .3, 1440, 540, 1.12], [FIMC[15] - 1, 960, 540, 1, "out"]]);
    telaGrande(t, cam);
    // 1) histórico de mensagens
    adesivo(fora => { rr(-180, -310, 360, 620, 50); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill(); g.fillStyle = "#ecfdf5"; rr(-156, -270, 312, 540, 26); g.fill();
      for (let i = 0; i < 5; i++) { const k = seg(t, tH + i * .25, tH + .3 + i * .25); if (k <= 0) continue; const y = -220 + i * 100, dir = i % 2; g.save(); g.globalAlpha = k; g.fillStyle = dir ? "#bbf7d0" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(dir ? -40 : -140, y, 180, 70, 18); g.fill(); g.stroke(); txt(String(i + 1), dir ? 50 : -50, y + 36, 28, 900, NAVY); g.restore(); }
    }, 480, 480, .95, -.04, seg(t, tH - .1, tH + .4));
    pilula("mais antiga", 760, 230, seg(t, wt(15, "antiga"), wt(15, "antiga") + .3), "#64748b", 30); pilula("mais nova", 760, 730, seg(t, wt(15, "nova"), wt(15, "nova") + .3), "#16a34a", 30);
    // a placa do termo em inglês (some quando chega a classificação)
    const ka = seg(t, tAp - .1, tAp + .45) * (1 - seg(t, tCl - .5, tCl - .1)); if (ka > 0) termoIngles("application", "aplicativo (app)", "programa do celular ou do computador", 1060, 450, ka, .82);
    // 2) classificação do campeonato
    adesivo(fora => { rr(-230, -260, 460, 520, 34); if (fora) return g.stroke(); g.fillStyle = "#1e3a8a"; g.fill(); txt("🏆 Campeonato", 0, -200, 34, 900, "#fff");
      [["Azul", 21], ["Verde", 18], ["Laranja", 15], ["Roxo", 9]].forEach(([n, p], i) => { const k = seg(t, wt(15, "ordenada") + i * .15, wt(15, "ordenada") + .3 + i * .15); g.save(); g.globalAlpha = .35 + .65 * k; g.fillStyle = "#fff"; rr(-190, -140 + i * 95, 380, 78, 16); g.fill(); txt((i + 1) + "º", -150, -100 + i * 95, 30, 900, "#1e3a8a"); txt(n, -30, -100 + i * 95, 30, 900, NAVY); txt(p + " pts", 120, -100 + i * 95, 28, 900, "#16a34a"); g.restore(); }); }, 960, 480, .95, .03, seg(t, tCl - .1, tCl + .4));
    // 3) fila de impressão
    adesivo(fora => { rr(-230, -260, 460, 520, 34); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
      g.fillStyle = "#94a3b8"; rr(-150, -60, 300, 140, 20); g.fill(); g.stroke(); g.fillStyle = "#1f2937"; rr(-110, 30, 220, 18, 6); g.fill();
      const sai = seg(t, wt(15, "impresso") - .3, wt(15, "impresso") + .6); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-80, 40 + sai * 90, 160, 120 * sai, 6); g.fill(); g.stroke(); if (sai > .5) txt("1", 0, 40 + sai * 90 + 60 * sai, 40, 900, NAVY);
      for (let i = 0; i < 3; i++) { const yy = -220 + i * 46; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-110 + i * 40, yy, 130, 40, 6); g.fill(); g.stroke(); txt(String(i + (sai > .5 ? 2 : 1)), -45 + i * 40, yy + 21, 24, 900, NAVY); }
      txt("🖨️ fila de impressão", 0, 210, 28, 900, NAVY); }, 1440, 480, .95, -.02, seg(t, tIm - .1, tIm + .4));
    tela(); palavra("ONDE EU USO ISSO?", 960, 170, seg(t, INI[15] + .1, INI[15] + .5) * (1 - seg(t, tH - .4, tH)), 76);
  } };

/* ================= cena 16 — CARTÃO FINAL ================= */
CENAS[16] = { chip: "",
  sons() { return [[INI[16] + .1, "whoosh"], [wt(16, "listas"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[16], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    parque(t, cam, true); trilho(-400, 2400, 560);
    trem(lerp(1300, 1700, seg(t, INI[16], FIM)), 530, .45, 5, t, { pass: () => 1 });
    leo(420, 800, .62, [[INI[16], "feliz"]], t); bia(1500, 800, .6, [[INI[16], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 220, seg(t, INI[16] + .1, INI[16] + .5), 76);
    const kf = eout(seg(t, INI[16] + .3, INI[16] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
