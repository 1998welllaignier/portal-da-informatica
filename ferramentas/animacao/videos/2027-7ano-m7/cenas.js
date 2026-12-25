/* ============================================================================
   7º ano · Missão 7 · DESAFIOS DE DEPURAÇÃO: OS MISTÉRIOS DO MUSEU! — animação em código (25/12/2026)
   MUNDO DO VÍDEO: à meia-noite, o Museu dos Programas tem quatro vitrines quebradas. A Duda e o Caio resolvem um caso
   por vitrine, com lanterna, lupa e caderno de pistas; cada caso resolvido ganha o carimbo RESOLVIDO.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   3D "no nosso estilo" (regra de 25/12/2026): só nos OBJETOS — lanterna, lupa, carimbo, caderno, caju, uva, açaí, chave, estetoscópio.
   ============================================================================ */
const CENAS = [];
const CAIO = { camisa: "#2563eb", cabelo: "#2b1a12", tipo: "curto", pele: "#c98b5e", calca: "#334155" };
const DUDA = { camisa: "#f59e0b", cabelo: "#1c1310", tipo: "longo", pele: "#8a5534", calca: "#7c3aed", enfeite: "estrela" };
const caio = (x, y, s, keys, t, passo) => pers(CAIO, x, y, s, keys, t, { passo: passo || 0 });
const duda = (x, y, s, keys, t, passo) => pers(DUDA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
const gira = (t, f) => Math.sin(t * 1.5 + (f || 0)) * 24;            // toda peça 3D balança devagar: nunca fica parada
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], cl(k)))).join(",")})`; };
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
const COR_PARA = "#5ba55b", COR_LISTA = "#745ba5", ROXO_B = "#995ba5", VERM_E = "#b91c1c", VERDE_E = "#15803d";

/* ================= O MUSEU ================= */
/** corredor do museu: parede com arcos e janelas (camada do fundo) e chão brilhante. luz 0 = meia-noite, 1 = amanheceu */
let ZC = 1;                                                              // zoom da cena: no close, caderno e placa saem inteiros
function museu(t, cam, luz, cor) { ZC = cam[2];
  luz = luz || 0; const [cx, cy, z] = cam; fundoCor(mix(cor || "#29256b", "#fff3d6", luz), mix("#171340", "#fbd9a0", luz));
  camCamada(cx, cy, z, t, .55);
  for (let i = -2; i < 9; i++) { const x = i * 520 + 180;
    g.fillStyle = mix("#3a3590", "#f2c98a", luz); g.strokeStyle = mix("#14103a", "#8a5a2b", luz); g.lineWidth = 6; rr(x - 150, 120, 300, 700, [150, 150, 0, 0]); g.fill(); g.stroke();
    g.save(); rr(x - 118, 154, 236, 500, [118, 118, 10, 10]); g.fillStyle = mix("#0b1437", "#7dd3fc", luz); g.fill(); g.stroke(); g.clip();
    for (let j = 0; j < 7; j++) { const a = (1 - luz) * (.45 + .55 * Math.sin(t * (1.6 + hash(j + i * 9)) + j * 2)); if (a > 0) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(x - 100 + hash(i * 7 + j) * 200, 190 + hash(i * 3 + j + 40) * 420, 3 + 2 * hash(j), 0, 7); g.fill(); } }
    if (i === (cor ? 0 : 1)) { g.fillStyle = mix("#fef3c7", "#fde047", luz); g.beginPath(); g.arc(x + 20, lerp(290, 330, luz), 52, 0, 7); g.fill(); }
    g.restore(); g.beginPath(); g.moveTo(x, 156); g.lineTo(x, 654); g.moveTo(x - 118, 420); g.lineTo(x + 118, 420); g.stroke(); }
  camCamada(cx, cy, z, t, 1);
  g.fillStyle = mix("#221d58", "#c98f5a", luz); g.fillRect(-1400, 770, 7000, 900); g.fillStyle = mix("#5b4fc7", "#8a5a2b", luz); g.fillRect(-1400, 760, 7000, 16);
  g.strokeStyle = mix("#352f80", "#e0ab74", luz); g.lineWidth = 5; for (let i = -8; i < 40; i++) { const x = i * 200; g.beginPath(); g.moveTo(x, 776); g.lineTo(x + (x - cx) * .5, 1200); g.stroke(); } [850, 960].forEach(y => { g.beginPath(); g.moveTo(-1400, y); g.lineTo(5600, y); g.stroke(); });
  /* poeirinha brilhando no ar: o museu nunca fica parado */
  for (let i = 0; i < 26; i++) { const x = cx - 1000 + ((hash(i) * 2000 + t * (14 + 20 * hash(i + 3))) % 2000), y = 160 + hash(i + 9) * 600 + Math.sin(t * .8 + i) * 26; g.fillStyle = mix("#c4b5fd", "#ffffff", luz); g.save(); g.globalAlpha = .25 + .25 * Math.sin(t * 1.7 + i); g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); g.restore(); } }
/** facho de luz amarelo, saindo de (x, y) na direção ang */
function facho(x, y, ang, L, k, ab) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha *= k; const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, "rgba(254,240,138,.75)"); gr.addColorStop(1, "rgba(254,240,138,0)"); g.fillStyle = gr; const a = (ab || .2) * L; g.beginPath(); g.moveTo(0, -26); g.lineTo(L, -a); g.lineTo(L, a); g.lineTo(0, 26); g.closePath(); g.fill(); g.restore(); }
/** a lanterna 3D com o facho. rot = inclinação */
function lanterna(x, y, s, rot, t, k, L) { const c = Math.cos(rot), n = Math.sin(rot), lx = 175 * s, ly = -58 * s; facho(x + lx * c - ly * n, y + lx * n + ly * c, rot - .33, L || 900, k == null ? 1 : k); peca3d("lanterna", Math.sin(t * 1.5) * 18, x, y, s, rot); }
/** vitrine pequena do corredor. estado: 0 = tudo certo · 1 = quebrada (vermelha) · 2 = consertada (verde) */
function vitrineMini(i, x, y, s, t, estado) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 6;
  const cor = estado === 1 ? "#fecaca" : estado === 2 ? "#dcfce7" : "#e0e7ff"; if (estado) brilho(0, -190, 240, estado === 1 ? .5 + .5 * Math.sin(t * 7 + i) : .8, t, estado === 1 ? "248,113,113" : "134,239,172");
  g.fillStyle = "#92400e"; rr(-130, -40, 260, 200, 12); g.fill(); g.stroke(); g.fillStyle = YEL; rr(-64, 20, 128, 62, 10); g.fill(); g.stroke(); tz(String(i + 1), 0, 53, 46, 900, NAVY);
  g.fillStyle = cor; rr(-120, -330, 240, 290, 18); g.fill(); g.stroke();
  const treme = estado === 1 ? Math.sin(t * 26 + i) * 4 : 0; g.save(); g.translate(treme, 0);
  if (i === 0) peca3d(estado === 1 ? "acai" : "uva", gira(t), 0, -186, .34);
  else if (i === 1) { g.fillStyle = "#fff"; g.lineWidth = 4; rr(-82, -290, 164, 210, 12); g.fill(); g.stroke(); emoji("👧", 0, -242, 60); tz("nome", 0, -176, 30, 800, NAVY); tz("idade", 0, -132, 30, 800, NAVY); }
  else if (i === 2) { ["caju", "uva", "acai"].forEach((n, j) => { const u = estado === 1 ? (j === 2 ? 1 : .22) : 1; g.save(); g.globalAlpha *= u; peca3d(n, gira(t, j), -72 + j * 72, -186 - (estado === 1 ? 0 : Math.max(0, Math.sin(t * 4 - j * .9)) * 26), .16); g.restore(); }); }
  else { g.fillStyle = ROXO_B; rr(-96, -262, 192, 130, 16); g.fill(); g.stroke(); txt(estado === 1 ? "Bom dai!" : "Bom dia!", 0, -196, 36, 900, "#fff"); }
  g.restore(); g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.moveTo(-100, -310); g.lineTo(-50, -310); g.lineTo(-100, -200); g.closePath(); g.fill();
  g.fillStyle = estado === 1 ? "#ef4444" : "#22c55e"; g.beginPath(); g.arc(0, -352, 16 + 3 * Math.sin(t * 6 + i), 0, 7); g.fill(); g.stroke(); g.restore(); }
function relogio(x, y, r, t, bate, dia) { g.save(); g.translate(x, y); g.rotate(bate ? Math.sin(t * 20) * .02 : 0); g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#f59e0b"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, r - 8, 0, 7); g.stroke();
  g.strokeStyle = NAVY; g.lineWidth = 7; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(Math.sin(a) * r * .74, -Math.cos(a) * r * .74); g.lineTo(Math.sin(a) * r * .86, -Math.cos(a) * r * .86); g.stroke(); }
  g.lineCap = "round"; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(Math.PI * (dia || 0)) * r * .5, -Math.cos(Math.PI * (dia || 0)) * r * .5); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(t * .02) * r * .7, -r * .7); g.stroke(); g.strokeStyle = "#ef4444"; g.lineWidth = 4; const a = t * Math.PI / 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a) * r * .72, -Math.cos(a) * r * .72); g.stroke(); g.fillStyle = NAVY; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.restore(); }

/* ================= ENVELOPES E CARIMBO ================= */
/** marca vermelha do carimbo */
function marcaResolvido(x, y, s, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(-.12); g.scale(s, s); g.globalAlpha *= cl(k * 4); g.strokeStyle = "#dc2626"; g.lineWidth = 9; g.fillStyle = "rgba(254,226,226,.92)"; rr(-190, -48, 380, 96, 16); g.fill(); g.stroke(); txt("RESOLVIDO", 0, 3, 58, 900, "#dc2626"); g.restore(); }
/** envelope do caso n (0 a 3); ks = carimbo dado (0..1); vaga = força do espaço tracejado do carimbo */
function envelope(n, x, y, s, rot, k, ks, vaga) { if (k <= 0) return; const z = s * back(cl(k)); g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(z, z); g.strokeStyle = NAVY; g.lineWidth = 7; g.lineJoin = "round"; g.fillStyle = "#fcd34d"; rr(-240, -150, 480, 300, 20); g.fill(); g.stroke(); g.fillStyle = "#fbbf24"; g.beginPath(); g.moveTo(-236, -146); g.lineTo(0, -8); g.lineTo(236, -146); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff"; rr(-104, -128, 208, 72, 16); g.fill(); g.stroke(); txt("CASO " + (n + 1), 0, -90, 46, 900, NAVY);
  if (ks <= 0 && vaga > 0) { g.save(); g.globalAlpha *= vaga; g.setLineDash([18, 12]); g.strokeStyle = "#b45309"; g.lineWidth = 6; rr(-180, 22, 360, 92, 16); g.stroke(); g.restore(); }
  marcaResolvido(0, 66, .98, ks); g.restore(); }
let _tc = null;
/** a hora de cada carimbada (cenas 5, 7, 9 e 11) */
const tCar = i => (_tc = _tc || [wt(5, "resolvido") + .2, wt(7, "doze") + .5, wt(9, "acai") + .7, wt(11, "certas") + .5])[i];
/** a pasta do caso sobe, o carimbo 3D desce e bate */
function carimbada3d(t, i, x, y) { const T = tCar(i), k = seg(t, T - .85, T - .45); if (k <= 0) return; const bate = Math.exp(-Math.max(0, t - T) * 9) * (t > T ? 1 : 0), sobe = eio(seg(t, T + .22, T + .7));
  g.save(); g.fillStyle = `rgba(10,14,40,${.38 * k})`; rr(74, 154, 762, 632, 14); g.fill(); g.restore();
  envelope(i, x, y + (1 - eout(k)) * 420 + bate * 16, 1.05, -.03, k, t > T ? 1 : 0, 1);
  const desce = ein(seg(t, T - .4, T)), cy = lerp(y - 460, y - 72, desce) - sobe * 330; if (t > T - .4 && sobe < 1) { g.save(); g.globalAlpha *= 1 - seg(sobe, .55, 1); sombra3d(x, y + 128, 150 * (.5 + .5 * desce), 1 - sobe); peca3d("carimbo", gira(t) * (.4 + .6 * sobe), x + sobe * 90, cy, .58, -.03 + sobe * .2, 1 + bate * .08, 1 - bate * .12); g.restore(); }
  estouro(x, y + 60, t, T, "#fca5a5"); }
/** placar dos casos: quatro envelopinhos no alto da tela, entre a etapa e o selo */
function placar(t, atual, z) { tela(); const kz = 1 - seg(z || 1, 1.24, 1.34); if (kz <= 0) return; for (let i = 0; i < 4; i++) { const x = 740 + i * 150, ok = t > tCar(i) + .3, k = seg(t, tCar(i) + .3, tCar(i) + .6), p = i === atual && !ok ? 1 + .05 * Math.sin(t * 5) : 1; g.save(); g.globalAlpha *= kz; g.translate(x, 70); g.scale(p, p); if (i === atual) brilho(0, 0, 92, .8, t); g.strokeStyle = NAVY; g.lineWidth = 4; g.fillStyle = i === atual || ok ? "#fcd34d" : "#cbd5e1"; rr(-56, -34, 112, 68, 10); g.fill(); g.stroke(); g.fillStyle = "rgba(0,0,0,.1)"; g.beginPath(); g.moveTo(-54, -32); g.lineTo(0, 4); g.lineTo(54, -32); g.closePath(); g.fill(); txt(String(i + 1), ok ? -22 : 0, 6, 40, 900, NAVY); if (ok) visto(26, 4, 22, k); g.restore(); } }

/* ================= A VITRINE GRANDE (cenas 4 a 11) ================= */
const CORES_CASO = ["#3b2f7a", "#0f4a5c", "#1f5138", "#5b2560"], NOMES_CASO = ["A LISTA DE FRUTAS", "A FICHA DO ALUNO", "AS TRÊS FRUTAS", "O BLOCO SAUDAÇÃO"];
function vitrine(t, i, dentro) { const pronto = t > tCar(i); g.save(); g.fillStyle = "rgba(0,0,0,.3)"; rr(60, 150, 1200, 770, 24); g.fill();
  g.strokeStyle = NAVY; g.lineWidth = 7; g.fillStyle = "#92400e"; rr(50, 796, 1200, 112, 16); g.fill(); g.stroke(); g.fillStyle = "#b45309"; g.fillRect(56, 802, 1188, 14);
  { const kz = 1 - seg(ZC, 1.06, 1.14); if (kz > 0) { g.save(); g.globalAlpha *= kz; g.fillStyle = YEL; g.lineWidth = 5; rr(340, 822, 620, 70, 14); g.fill(); g.stroke(); tz("VITRINE " + (i + 1) + " · " + NOMES_CASO[i], 650, 859, 36, 900, NAVY); g.restore(); } }
  g.lineWidth = 7; g.fillStyle = "#d9a441"; rr(50, 134, 1200, 670, 26); g.fill(); g.stroke(); const gr = g.createLinearGradient(0, 150, 0, 790); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#dbe4ff"); g.fillStyle = gr; rr(70, 154, 1160, 632, 14); g.fill(); g.stroke();
  [[100, 852], [1200, 852]].forEach(([x, y], j) => { g.fillStyle = pronto ? "#22c55e" : (Math.sin(t * 7 + j) > 0 ? "#ef4444" : "#7f1d1d"); g.lineWidth = 5; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); g.stroke(); });
  g.restore(); dentro();
  g.save(); g.globalAlpha = .16; g.fillStyle = "#fff"; const u = ((t * .11) % 1.6) * 1500 - 200; g.save(); rr(70, 154, 1160, 632, 14); g.clip(); g.beginPath(); g.moveTo(u, 150); g.lineTo(u + 110, 150); g.lineTo(u - 120, 790); g.lineTo(u - 230, 790); g.closePath(); g.fill(); g.restore(); g.restore(); }
/** telinha comparando: título, linhas numeradas. n = quantas já apareceram; ruim(i) = linha errada */
function quadroSaida(x, y, w, h, tit, corT, linhas, k, n, t, ruim, bom) { if (k <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); g.scale(back(cl(k)), back(cl(k))); g.translate(-w / 2, -h / 2); g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(0, 0, w, h, 18); g.fill(); g.stroke(); g.fillStyle = corT; rr(3, 3, w - 6, 54, [15, 15, 0, 0]); g.fill(); tz(tit, w / 2, 32, 32, 900, "#fff");
  const N = linhas.length, dy = N === 1 ? 0 : (h - 70) / N, tam = N === 1 ? 58 : Math.min(42, dy * .82); linhas.forEach((s, i) => { if (i >= n) return; const yy = N === 1 ? 57 + (h - 57) / 2 : 62 + dy * (i + .5), r = ruim ? ruim(i) : 0, b = bom ? bom(i) : 0; if (r > 0) { g.fillStyle = `rgba(239,68,68,${r * (.45 + .2 * Math.sin(t * 7))})`; rr(12, yy - (N === 1 ? 76 : dy) / 2 + 2, w - 24, (N === 1 ? 76 : dy) - 4, 10); g.fill(); } else if (b > 0) { g.fillStyle = `rgba(34,197,94,${.4 * b})`; rr(12, yy - (N === 1 ? 76 : dy) / 2 + 2, w - 24, (N === 1 ? 76 : dy) - 4, 10); g.fill(); }
    if (N === 1) txtFit(s, w / 2, yy + 2, w - 50, tam, 900, r > 0 ? "#fecaca" : "#fde68a"); else { tz(String(i + 1), 36, yy + 2, 26, 800, "#93c5fd"); tz(s, 64, yy + 2, tam, 900, r > 0 ? "#fecaca" : "#fde68a", "left"); } });
  if (n < N || Math.floor(t * 2) % 2) { const L = Math.min(N - 1, n); if (N > 1 && n < N) { g.fillStyle = "#93c5fd"; g.fillRect(64, 62 + dy * (L + .5) - 14, 14, 28); } else { g.fillStyle = "#93c5fd"; g.fillRect(w - 34, h - 38, 14, 22); } } g.restore(); }
const X_T = 862, W_T = 346;
/** fruta exposta num pedestal, com o nome embaixo */
function frutaMuseu(nome, rot, x, y, s, t, f, luz) { if (luz > 0) brilho(x, y, 400 * s, luz, t); g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 5; const yb = y + 290 * s; rr(x - 200 * s, yb, 400 * s, 60, 10); g.fill(); g.stroke(); txt(rot, x, yb + 32, 38, 900, NAVY); sombra3d(x, yb - 2, 130 * s, 1); peca3d(nome, gira(t, f), x, y - Math.abs(Math.sin(t * 1.7 + f)) * 7, s * .86); }
const FRUTAS = [["caju", "caju"], ["uva", "uva"], ["acai", "açaí"]];
/** página do caderno de pistas, na coluna da direita: linhas = [[etiqueta, texto1, texto2, k, cor, marca]] */
function caderneta(t, k, linhas) { const kz = 1 - seg(ZC, 1.06, 1.14); if (k <= 0 || kz <= 0) return; const e = eout(cl(k)); g.save(); g.globalAlpha *= kz; g.translate(1590 + (1 - e) * 700, 346); g.rotate(.015 + Math.sin(t * .9) * .006); g.fillStyle = "rgba(0,0,0,.3)"; rr(-282, -184, 580, 390, 20); g.fill(); g.fillStyle = "#fffbeb"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-292, -196, 580, 390, 20); g.fill(); g.stroke();
  g.strokeStyle = "#bfdbfe"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-276, -96 + i * 50); g.lineTo(274, -96 + i * 50); g.stroke(); } tz("CADERNO DE PISTAS", 50, -152, 36, 900, "#1d4ed8");
  const H2 = 300 / Math.max(2, linhas.length); linhas.forEach(([et, a, b, kk, cor, mk], i) => { if (kk <= 0) return; const y = -106 + i * H2; g.save(); g.globalAlpha *= cl(kk * 2); g.translate((1 - eout(cl(kk))) * 60, 0); g.font = `900 30px ${F}`; const w = g.measureText(et).width + 32; g.fillStyle = cor || YEL; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-272, y, w, 42, 12); g.fill(); g.stroke(); tz(et, -272 + w / 2, y + 23, 30, 900, cor ? "#fff" : NAVY);
    if (a) txtFit(a, -272, y + 67, 540, 36, 800, NAVY, "left"); if (b) txtFit(b, -272, y + 107, 540, 36, 800, NAVY, "left"); if (mk) visto(236, y + 26, 28, mk.k, mk.nao); g.restore(); });
  peca3d("caderno", gira(t, 1), -264, -186, .25, -.12); g.restore(); }
const XC = 1420, XD = 1740, X1 = 1400, YP = 905, SP = .58;                          // lugares fixos da dupla na coluna da direita
function blocoC(x, y, partes, hIn, k, t, cor, brilhoK) {
  if (k <= 0) return; const w = Math.max(blocoLargura(partes), 300), e = EASE.mola ? EASE.mola(cl(k)) : back(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3);
  if (brilhoK > 0) brilho(w / 2, (BL_H + hIn) / 2, w * .7, brilhoK, t);
  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(14, 0); g.lineTo(w - 14, 0); g.quadraticCurveTo(w, 0, w, 14); g.lineTo(w, BL_H - 14); g.quadraticCurveTo(w, BL_H, w - 14, BL_H); g.lineTo(40, BL_H); g.lineTo(40, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn); g.lineTo(w * .6, BL_H + hIn + 40); g.lineTo(14, BL_H + hIn + 40); g.quadraticCurveTo(0, BL_H + hIn + 40, 0, BL_H + hIn + 26); g.lineTo(0, 14); g.quadraticCurveTo(0, 0, 14, 0); g.closePath(); g.fill(); g.stroke();
  let xx = 28; g.font = `800 ${BL_F}px ${F}`; partes.forEach(p => { if (typeof p === "string") { txt(p, xx, BL_H / 2 + 2, BL_F, 800, "#fff", "left"); xx += g.measureText(p).width + 18; g.font = `800 ${BL_F}px ${F}`; } else { const ww = g.measureText(p.s).width + 52; if (p.brilho > 0) brilho(xx + ww / 2, BL_H / 2, ww, p.brilho, t); g.fillStyle = p.tipo === "var" ? "rgba(0,0,0,.22)" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(xx, 13, ww, BL_H - 26, (BL_H - 26) / 2); g.fill(); g.stroke(); txt(p.s, xx + ww / 2, BL_H / 2 + 2, BL_F - 2, 800, p.tipo === "var" ? "#fff" : NAVY); g.font = `800 ${BL_F}px ${F}`; xx += ww + 18; } });
  g.restore();
}
function besouro(x, y, s, t, ph) { g.save(); g.translate(x + Math.sin(t * 5 + (ph || 0)) * 6, y); g.rotate(Math.sin(t * 3 + (ph || 0)) * .12); g.scale(s, s); g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 26, 32, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -32); g.lineTo(0, 32); g.stroke(); g.fillStyle = NAVY; g.beginPath(); g.arc(0, -36, 12, 0, 7); g.fill();
  g.lineWidth = 3; for (const l of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(l * 22, -12 + i * 14); g.lineTo(l * 40, -18 + i * 16 + Math.sin(t * 12 + i) * 3); g.stroke(); } g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "misterio"], [.5, "pop"], [wt(0, "depuracao"), "ding"], [wt(0, "misterios") - .1, "zum"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 900, 600, .9], [FIMC[0], 1000, 570, .97, "out"]]), ang = -.12 + Math.sin(t * 1.25 - .6) * .34;
    museu(t, cam, 0); [240, 640, 1280, 1680].forEach((x, i) => vitrineMini(i, x, 795, .6, t, i === 2 || Math.sin(t * 2.2 + i * 1.7) > .55 ? 1 : 0));
    lanterna(330, 800, .62, ang, t, 1, 1500);
    tela();
    palavra("DESAFIOS DE", 960, 150, seg(t, .1, .5), 76, 0);
    letraJanela("DEPURAÇÃO", 960, 300, 200, seg(t, wt(0, "depuracao") - .45, wt(0, "depuracao") + .15), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fef9c3"); gr.addColorStop(1, "#fbbf24"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const x = i * w / 8 - 30; c2.fillStyle = "#7c3aed"; c2.beginPath(); c2.roundRect(x, h * .3, w / 13, h * .7, [w / 26, w / 26, 0, 0]); c2.fill(); c2.fillStyle = i % 3 === Math.floor(tt * 2) % 3 ? "#ef4444" : "#22d3ee"; c2.beginPath(); c2.arc(x + w / 26, h * .5, w / 60, 0, 7); c2.fill(); }
      const xl = ((tt * .32) % 1.3) * w - w * .15; c2.fillStyle = "rgba(255,255,255,.6)"; c2.beginPath(); c2.moveTo(xl, 0); c2.lineTo(xl + 150, 0); c2.lineTo(xl + 40, h); c2.lineTo(xl - 110, h); c2.closePath(); c2.fill(); }, t);
    palavraMascara("OS MISTÉRIOS DO MUSEU!", 960, 480, seg(t, wt(0, "misterios") - .3, wt(0, "misterios") + .4), 70);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 846, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 890, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — MEIA-NOITE NO MUSEU ================= */
const VIT_X = [150, 480, 1440, 1770], MURAL_X = 3000;
function telefone(x, y, s, t, toca) { const v = toca ? Math.sin(t * 42) * .05 : 0; g.save(); g.translate(x, y); g.rotate(v); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 8; g.lineJoin = "round"; g.fillStyle = "#ef4444"; g.beginPath(); g.moveTo(-120, 110); g.lineTo(-84, -20); g.lineTo(84, -20); g.lineTo(120, 110); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 48, 44, 0, 7); g.fill(); g.stroke(); g.fillStyle = NAVY; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(Math.cos(i * .785) * 28, 48 + Math.sin(i * .785) * 28, 6, 0, 7); g.fill(); }
  g.translate(0, toca ? -Math.abs(Math.sin(t * 21)) * 14 : 0); g.fillStyle = "#dc2626"; g.beginPath(); g.moveTo(-140, -30); g.quadraticCurveTo(-150, -110, 0, -110); g.quadraticCurveTo(150, -110, 140, -30); g.lineTo(78, -30); g.quadraticCurveTo(70, -66, 0, -66); g.quadraticCurveTo(-70, -66, -78, -30); g.closePath(); g.fill(); g.stroke(); g.restore();
  if (toca) for (const l of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 160 * s + i * 34 + (t * 60) % 34; g.save(); g.strokeStyle = `rgba(253,224,71,${.9 - i * .25})`; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r, l > 0 ? -.5 : Math.PI - .5, l > 0 ? .5 : Math.PI + .5); g.stroke(); g.restore(); } }
/** mural dos casos: quadro de cortiça com quatro envelopes. ke(i) = chegada, ks(i) = carimbo, vaga(i) = tracejado */
function mural(t, ke, ks, vaga) { g.save(); g.translate(MURAL_X, 0); g.fillStyle = "rgba(0,0,0,.3)"; rr(-588, 172, 1200, 640, 24); g.fill(); g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(-606, 156, 1212, 640, 24); g.fill(); g.stroke(); g.fillStyle = "#e7b877"; rr(-576, 186, 1152, 580, 12); g.fill(); g.stroke(); for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(146,64,14,.22)"; g.beginPath(); g.arc(-560 + hash(i) * 1120, 200 + hash(i + 60) * 550, 5, 0, 7); g.fill(); }
  for (let i = 0; i < 4; i++) { const x = i % 2 ? 280 : -280, y = i < 2 ? 336 : 622, k = ke(i); if (k <= 0) continue; envelope(i, x, y, .84, (i % 3 ? .03 : -.03) + Math.sin(t * 1.6 + i) * .015, k, ks(i), vaga(i)); g.fillStyle = "#ef4444"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(x, y - 128, 15, 0, 7); g.fill(); g.stroke(); } g.restore(); }
CENAS[1] = { chip: "MUSEU DOS PROGRAMAS",
  sons() { const q = wt(1, "quatro"); return [[INI[1] + .05, "sino"], [INI[1] + .9, "sino"], [wt(1, "vitrine"), "pop"], [wt(1, "vigia") - .1, "bip"], [wt(1, "ligou"), "bip"], [q, "alerta"], [wt(1, "quebrados"), "sumiu"], [wt(1, "Duda"), "whoosh"], [wt(1, "lanterna"), "click"], [wt(1, "caderno"), "pop"], ...[0, 1, 2, 3].map(i => [wt(1, "quatro", 1) + i * .16, "toque"]), [wt(1, "carimbos"), "tique"]]; },
  draw(t) {
    const tVi = wt(1, "vitrine"), tVg = wt(1, "vigia"), tQ = wt(1, "quatro"), tDu = wt(1, "Duda"), tLa = wt(1, "lanterna"), tCd = wt(1, "caderno"), tSa = wt(1, "Sao"), tQ2 = wt(1, "quatro", 1), tCa = wt(1, "carimbos");
    const cam = camAt(t, [[INI[1], 960, 330, 1.7], [tVi - .9, 960, 330, 1.72], [tVi + .3, 960, 560, 1], [tSa - .5, 980, 560, 1.02], [tSa + .5, MURAL_X, 530, 1.02, "out"], [FIMC[1], MURAL_X, 520, 1.06]]);
    museu(t, cam, 0);
    /* o relógio do museu e a placa */
    relogio(960, 330, 150, t, t < INI[1] + 1.8); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(960 - 330, 505, 660, 80, 18); g.fill(); g.stroke(); txt("MUSEU DOS PROGRAMAS", 960, 547, 48, 900, NAVY);
    VIT_X.forEach((x, i) => vitrineMini(i, x, 720, .92, t, t > tQ + i * .28 ? 1 : 0));
    if (t > tSa - 1) mural(t, i => seg(t, tQ2 - .2 + i * .16, tQ2 + .2 + i * .16), () => 0, i => seg(t, tCa - .1 + i * .15, tCa + .25 + i * .15));
    /* a dupla chega correndo e depois segue para o mural */
    const kd = eio(seg(t, tDu - .5, tDu + .7)), km = eio(seg(t, tSa - .5, tSa + .6)), anda = (kd > 0 && kd < 1) || (km > 0 && km < 1) ? 1 : 0;
    if (kd > 0) { const xd = lerp(lerp(-300, 520, kd), MURAL_X - 780, km), xc = lerp(lerp(-560, 1020, kd), MURAL_X + 780, km);
      duda(xd, 930, .66, [[INI[1], "curiosa"], [tLa - .05, "animada"], [tSa + .4, "surpresa"], [tCa, "animada"]], t, anda);
      const kl = seg(t, tLa - .3, tLa + .2) * (1 - seg(t, tSa - .5, tSa - .2)); if (kl > 0) lanterna(xd + 236, 775, .44 * back(cl(kl)), -.05 + Math.sin(t * 2) * .16, t, seg(t, tLa, tLa + .2), 1000);
      const c = () => caio(xc, 930, .66, [[INI[1], "curiosa"], [tCd - .05, "animada"], [tSa + .5, "foco"], [tCa + .3, "feliz"]], t, anda); if (km > .5) virado(xc, c); else c();
      const kc = seg(t, tCd - .3, tCd + .2) * (1 - seg(t, tSa - .5, tSa - .2)); if (kc > 0) peca3d("caderno", gira(t), xc + 220, 700, .42 * back(cl(kc)), -.05); }
    tela();
    const kt = surge(t, tVg - .1, tDu - .4); if (kt > 0) { holofote(960, 520, 520, .22 * kt); telefone(960, 690, 1.05 * back(cl(kt)), t, t < tQ + .2); if (t < tQ - .1) pilula("é o vigia do museu!", 960, 868, seg(t, tVg, tVg + .3), "#fff", 48, NAVY); else pilula("quatro programas quebrados!", 960, 868, seg(t, tQ - .05, tQ + .3), "#fecaca", 54, "#991b1b"); }
    pilula("4 casos · 4 carimbos de resolvido", 960, 880, seg(t, tCa - .1, tCa + .3), YEL, 42);
  } };

/* ================= cena 2 — DEPURAR, BUG E O MÉTODO DO DETETIVE ================= */
function cartaoPasso(t, i, x, ti, ativo) { const y = 500, w = 408, h = 480; if (t < ti - .25) { g.save(); g.setLineDash([18, 14]); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 6; rr(x - w / 2 + 8, y - h / 2 + 8, w - 16, h - 16, 28); g.stroke(); g.restore(); txt(String(i + 1), x, y, 120, 900, "rgba(255,255,255,.35)"); return; }
  if (ativo) brilho(x, y, 360, .9, t);
  cartaoBranco(x, y, w, h, seg(t, ti - .25, ti + .15), 0, () => { g.fillStyle = YEL; g.beginPath(); g.arc(-150, -186, 36, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), -150, -183, 44, 900, NAVY); txt(["RODAR", "COMPARAR", "ACHAR", "MUDAR"][i], 34, -183, 46, 900, NAVY);
    txtFit(["o programa", "em que linha mudou?", "o bloco responsável", "uma coisa só"][i], 0, 182, 350, 38, 800, NAVY);
    if (i === 0) { botaoRodar(0, -60, ((t - ti) % 1.6) / .5, t); g.fillStyle = "#0f172a"; rr(-120, 20, 240, 110, 14); g.fill(); for (let j = 0; j < 3; j++) { const u = cl(((t - ti) * 1.2 + 3 - j * .5) % 3); g.fillStyle = "#fde68a"; rr(-100, 40 + j * 28, 200 * u * (.9 - j * .2), 14, 7); g.fill(); } }
    if (i === 1) { [[-94, "esperado", VERDE_E], [94, "mostrou", "#334155"]].forEach(([xx, s, c], q) => { txt(s, xx, -112, 30, 900, c); g.fillStyle = "#0f172a"; rr(xx - 84, -88, 168, 210, 14); g.fill(); for (let j = 0; j < 4; j++) { const dif = q && j === 2; if (j === 2) { g.fillStyle = `rgba(239,68,68,${.35 + .3 * Math.sin(t * 6)})`; rr(xx - 80, -76 + j * 48, 160, 42, 8); g.fill(); } g.fillStyle = dif ? "#fca5a5" : "#fde68a"; rr(xx - 64, -64 + j * 48, dif ? 60 : 122 - j * 14, 18, 9); g.fill(); } }); }
    if (i === 2) { [[COR_LISTA, 230], [COR_BLOCO.mostrar, 270], [COR_PARA, 200]].forEach(([c, ww], j) => { const xx = -140 + (j === 1 && ativo ? Math.sin(t * 22) * 4 : 0); g.fillStyle = c; g.strokeStyle = NAVY; g.lineWidth = 5; rr(xx, -112 + j * 78, ww, 66, 12); g.fill(); g.stroke(); }); besouro(80, -2, .8, t, 0); }
    if (i === 3) { const u = t - ti > 1 ? 1 : 0; g.fillStyle = COR_BLOCO.mostrar; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-140, -100, 280, 80, 14); g.fill(); g.stroke(); g.fillStyle = "#fff"; rr(30, -86, 90, 52, 26); g.fill(); g.stroke(); txt(u ? "2" : "3", 75, -58, 40, 900, u ? VERDE_E : VERM_E); txt("mostrar", -52, -58, 34, 800, "#fff"); botaoRodar(0, 62, u ? ((t - ti) % 1.3) / .5 : 0, t); } }); }
CENAS[2] = { chip: "DEPURAR",
  sons() { return [[INI[2] + .1, "whoosh"], [wt(2, "depurar"), "ding"], [wt(2, "bug") - .1, "pop"], [wt(2, "inseto"), "zum"], [wt(2, "metodo"), "misterio"], [wt(2, "Rodar"), "click"], [wt(2, "Comparar"), "pop"], [wt(2, "linha"), "alerta"], [wt(2, "Achar", 1), "pop"], [wt(2, "mudar"), "pop"], [wt(2, "so"), "ding"]]; },
  draw(t) {
    const tDe = wt(2, "depurar"), tCo = wt(2, "consertar"), tCa = wt(2, "Cada"), tBu = wt(2, "bug"), tIn = wt(2, "inseto"), tMe = wt(2, "Em", 1), q = [wt(2, "Rodar"), wt(2, "Comparar"), wt(2, "Achar", 1), wt(2, "mudar")], tSo = wt(2, "so"), tNo = wt(2, "testando");
    const cam = camAt(t, [[INI[2], 960, 560, 1], [FIMC[2], 1000, 540, 1.03]]);
    museu(t, cam, 0, "#3b1d63");
    if (t < tMe) { const kv = 1 - seg(t, tMe - .4, tMe); g.save(); g.globalAlpha *= kv;
      const xb = 960 + Math.sin(t * .9) * 210, kb = seg(t, tDe - .2, tDe + .3); besouro(xb, 660, 1.35 * back(cl(kb)), t, 0);
      peca3d("lupa", gira(t), xb + 6, 660 + 132 * .7 - Math.sin(t * 2) * 6, .7 * back(cl(kb)), 0); g.restore(); }
    tela(); const kp = 1 - seg(t, tMe - .4, tMe - .05);
    caio(230, 905, .56, [[INI[2], "curiosa"], [tCo - .05, "explicando"], [tBu - .05, "surpresa"], [tIn + .3, "feliz"]], t);
    virado(1690, () => duda(1690, 905, .56, [[INI[2], "explicando"], [tBu - .05, "animada"]], t));
    palavraMascara("DEPURAR", 960, 200, seg(t, tDe - .1, tDe + .5) * (1 - seg(t, tCa - .1, tCa + .2)), 130, "achar e consertar os erros do programa");
    termoIngles("bug", "inseto", "na programação: um erro no programa", 960, 330, seg(t, tBu - .3, tBu + .15) * kp);
    const km = seg(t, tMe - .3, tMe + .2); if (km > 0) { tela(); g.fillStyle = `rgba(23,14,60,${.86 * km})`; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha *= km; palavraMascara("O MÉTODO DO DETETIVE", 960, 178, seg(t, wt(2, "metodo") - .2, wt(2, "metodo") + .4), 66);
      const at = t < q[1] - .2 ? 0 : t < q[2] - .2 ? 1 : t < q[3] - .2 ? 2 : 3; for (let i = 0; i < 4; i++) cartaoPasso(t, i, 270 + i * 460, q[i], i === at && t > q[0]);
      /* a lupa vai de passo em passo */
      const xs = [270, 730, 1190, 1650]; let xl = 960, yl = 560; const ks0 = eio(seg(t, q[0] - .5, q[0])); xl = lerp(960, xs[0] + 150, ks0); yl = lerp(560, 845, ks0); for (let i = 1; i < 4; i++) { const u = eio(seg(t, q[i] - .55, q[i] + .05)); xl = lerp(xl, xs[i] + [0, 150, 82, 84][i], u); yl = lerp(yl, i === 2 ? 498 + 60 : 845, u) - Math.sin(Math.PI * u) * 70 * (u < 1 ? 1 : 0); }
      peca3d("lupa", gira(t), xl, yl + Math.sin(t * 2.4) * 8, .45 * back(cl(km)), 0);
      pilula("só depois: testar de novo!", 960, 862, seg(t, tNo - .1, tNo + .3), YEL, 46); g.restore(); }
  } };

/* ================= cena 3 — PISTA E HIPÓTESE ================= */
CENAS[3] = { chip: "PISTA E HIPÓTESE",
  sons() { return [[INI[3] + .05, "whoosh"], [wt(3, "duas"), "pop"], [wt(3, "pista"), "ding"], [wt(3, "linha"), "alerta"], [wt(3, "hipotese"), "ding"], [wt(3, "palpite"), "pop"], [wt(3, "testa"), "click"], [wt(3, "mudando"), "tec"]]; },
  draw(t) {
    const tDu = wt(3, "duas"), tPi = wt(3, "pista"), tLi = wt(3, "linha"), tHi = wt(3, "hipotese"), tPa = wt(3, "palpite"), tTe = wt(3, "testa"), tMu = wt(3, "mudando");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [tPi - .4, 960, 540, 1], [tPi + .5, 700, 540, 1.12], [tHi - .7, 710, 540, 1.13], [tHi + .3, 985, 540, 1], [FIMC[3], 985, 540, 1.02]]);
    museu(t, cam, 0, "#1e3a6b");
    const k1 = seg(t, INI[3] + .3, INI[3] + .7), k2 = seg(t, tDu - .1, tDu + .3);
    /* PISTA: a linha diferente + o caderno */
    peca3d("caderno", gira(t), 320, 560, .82 * back(cl(k1)), -.05); quadroSaida(560, 370, 400, 310, "MOSTROU", "#334155", ["caju", "uva", "caju"], seg(t, tPi - .1, tPi + .3), 3, t, i => i === 2 ? seg(t, tLi - .1, tLi + .2) : 0);
    { const ke = seg(t, tLi + .1, tLi + .5); if (ke > 0) { const yy = 692 + Math.sin(t * 5) * 5; g.save(); g.globalAlpha *= ke; poly([[770, yy], [796, yy + 34], [744, yy + 34]], YEL, NAVY, 5); g.restore(); pilula("aqui devia ser açaí", 770, 758, ke, YEL, 32); } } palavraMascara("PISTA", 560, 250, seg(t, tPi - .1, tPi + .5), 110);
    /* HIPÓTESE: o balão de pensamento do Caio vira um teste */
    { caio(1130, 850, .8, [[INI[3], "curiosa"], [tHi - .05, "pensando"], [tTe - .05, "animada"]], t);
      /* a mesa dos detetives, na frente dele */
      g.fillStyle = "#92400e"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-200, 800, 2320, 400, 16); g.fill(); g.stroke(); g.fillStyle = "#b45309"; g.fillRect(-196, 806, 2312, 18);
      const kb = seg(t, tHi - .1, tHi + .3), vira = seg(t, tTe - .1, tTe + .3); [[1255, 520, 16], [1300, 480, 24]].forEach(([x, y, r]) => { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(x, y + Math.sin(t * 2.4 + r) * 4, r * back(cl(kb)), 0, 7); g.fill(); g.stroke(); });
      if (kb > 0) { g.save(); g.translate(1530, 520 + Math.sin(t * 1.9) * 7); g.scale(back(cl(kb)), back(cl(kb))); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 240, 160, 0, 0, 7); g.fill(); g.stroke();
        if (vira < .5) { g.save(); g.scale(1 - vira * 2, 1); marca("?", 0, 0, 1, t); g.restore(); if (t > tPa) txt("será aqui?", 0, 112, 36, 900, "#7c3aed"); }
        else { g.save(); g.scale(vira * 2 - 1, 1); const nv = t > tMu + .5; g.fillStyle = COR_BLOCO.mostrar; g.lineWidth = 5; rr(-150, -96, 300, 84, 14); g.fill(); g.stroke(); txt("mostrar", -58, -52, 38, 800, "#fff"); if (nv) brilho(88, -54, 80, .9, t); g.fillStyle = "#fff"; rr(44, -82, 88, 56, 28); g.fill(); g.stroke(); txt(nv ? "3" : "1", 88, -52, 42, 900, nv ? VERDE_E : VERM_E); botaoRodar(0, 66, seg(t, tMu + .9, tMu + 1.2), t); g.restore(); } g.restore(); }
      palavraMascara("HIPÓTESE", 1400, 250, seg(t, tHi - .1, tHi + .5), 100); }
    tela(); pilula("o sinal que ajuda a achar o erro", 960, 878, surge(t, wt(3, "sinal"), tHi - .3), "#fff", 44, NAVY); pilula("o seu palpite, que você testa", 960, 878, seg(t, tPa - .1, tPa + .3), "#fff", 44, NAVY);
  } };

/* ================= cenas 4 e 5 — CASO 1: a posição ================= */
function caso1(t, o) { FRUTAS.forEach(([p, n], i) => { const x = 200 + i * 232; frutaMuseu(p, n, x, 330, .5, t, i * 1.3, o.luz === i ? 1 : 0); const kn = o.num ? o.num(i) : 0; if (kn > 0) { g.save(); g.translate(x - 84, 212 - Math.abs(Math.sin(t * 2 + i)) * 5); g.scale(back(cl(kn)), back(cl(kn))); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), 0, 3, 50, 900, NAVY); g.restore(); } });
  bloco(100, 640, ["mostrar", { tipo: "blk", cor: COR_LISTA, partes: ["na lista", { s: "frutas", tipo: "var" }, "obter nº", { s: o.pos, tipo: "num", brilho: o.brilho || 0 }] }], o.kb, t, { cor: COR_BLOCO.mostrar });
  quadroSaida(X_T, 180, W_T, 196, "ESPERADO", VERDE_E, ["uva"], o.kE, 1, t); quadroSaida(X_T, 400, W_T, 210, "MOSTROU", "#334155", [o.saida], o.kO, o.nO == null ? 1 : o.nO, t, () => o.ruim || 0, () => o.bom || 0); }
CENAS[4] = { chip: "CASO 1",
  sons() { return [[INI[4] + .05, "whoosh"], [wt(4, "caju"), "pop"], [wt(4, "uva"), "pop"], [wt(4, "acai"), "pop"], [wt(4, "uva", 1), "ding"], [wt(4, "acai", 1), "alerta"], [wt(4, "Pista"), "tec"], [wt(4, "Hipotese"), "tec"]]; },
  draw(t) {
    const tC = [wt(4, "caju"), wt(4, "uva"), wt(4, "acai")], tU = wt(4, "uva", 1), tA = wt(4, "acai", 1), tPi = wt(4, "Pista"), tHi = wt(4, "Hipotese"), tPo = wt(4, "posicao");
    const cam = camAt(t, [[INI[4], 960, 540, 1], [FIMC[4], 960, 540, 1.02]]);
    museu(t, cam, 0, CORES_CASO[0]); const at = t < tC[0] ? -1 : t < tC[1] ? 0 : t < tC[2] ? 1 : t < tC[2] + .8 ? 2 : -1;
    vitrine(t, 0, () => caso1(t, { luz: at, pos: "3", kb: seg(t, INI[4] + .8, INI[4] + 1.2), kE: seg(t, tU - .3, tU + .1), kO: seg(t, tA - .5, tA - .1), nO: t > tA - .1 ? 1 : 0, saida: "açaí", ruim: seg(t, tA + .1, tA + .4), brilho: pisca(t, tPo, FIMC[4]) }));
    caderneta(t, seg(t, INI[4] + .4, INI[4] + 1), [["PISTA", "apareceu o item", "errado da lista", seg(t, tPi - .1, tPi + .3)], ["HIPÓTESE", "a posição", "está errada", seg(t, tHi - .1, tHi + .3), "#7c3aed"]]);
    caio(XC, YP, SP, [[INI[4], "curiosa"], [tA - .05, "surpresa"], [tPi, "foco"]], t); virado(XD, () => duda(XD, YP, SP, [[INI[4], "explicando"], [tA - .05, "confusa"], [tHi - .05, "pensando"]], t));
    placar(t, 0, cam[2]);
  } };
CENAS[5] = { chip: "CASO 1",
  sons() { return [[wt(5, "caju"), "pop"], [wt(5, "uva"), "pop"], [wt(5, "acai"), "pop"], [wt(5, "comeca"), "ding"], [wt(5, "mudou"), "tec"], [wt(5, "rodou"), "click"], [wt(5, "uva", 1), "ding"], [tCar(0), "carimbo"], [tCar(0) + .2, "festa"]]; },
  draw(t) {
    const q = [wt(5, "caju"), wt(5, "uva"), wt(5, "acai")], tPo = wt(5, "posicao"), tPe = wt(5, "pedia"), tMu = wt(5, "dois", 1), tRo = wt(5, "rodou"), tAp = wt(5, "apareceu"), T = tCar(0);
    const cam = camAt(t, [[INI[5], 960, 540, 1.02], [q[0] - .3, 960, 540, 1.02], [q[0] + .4, 760, 478, 1.2], [tPo - .3, 760, 478, 1.21], [tPe - .3, 760, 488, 1.17], [tMu + .1, 760, 486, 1.18], [tAp - .3, 960, 540, 1], [FIMC[5], 960, 540, 1.01]]);
    museu(t, cam, 0, CORES_CASO[0]); const at = t < q[0] - .1 ? -1 : t < q[1] ? 0 : t < q[2] ? 1 : t < tPo ? 2 : t > tPo && t < tPe - .3 ? 0 : t > tPe && t < tMu ? 2 : t > tMu ? 1 : -1, deu = t > tAp;
    vitrine(t, 0, () => { caso1(t, { luz: at, num: i => seg(t, q[i] + .3, q[i] + .65), pos: t > tMu ? "2" : "3", kb: 1, brilho: pisca(t, tPe, tMu + 1), kE: 1, kO: 1, nO: t > tRo + .2 && !deu ? 0 : 1, saida: deu ? "uva" : "açaí", ruim: t < tRo ? 1 : 0, bom: seg(t, tAp, tAp + .3) }); const kr = surge(t, tRo - .35, tRo + .8); if (kr > 0) { g.save(); g.translate(1135, 684); g.scale(.8 * back(cl(kr)), .8 * back(cl(kr))); botaoRodar(0, 0, seg(t, tRo, tRo + .25), t); g.restore(); } carimbada3d(t, 0, 452, 470); });
    caderneta(t, 1, [["PISTA", "apareceu o item", "errado da lista", 1], ["HIPÓTESE", "a posição", "está errada", 1, "#7c3aed", { k: seg(t, tAp + .2, tAp + .5) }]]);
    caio(XC, YP, SP, [[INI[5], "explicando"], [tMu - .3, "foco"], [tAp - .05, "feliz"]], t); virado(XD, () => duda(XD, YP, SP, [[INI[5], "curiosa"], [tAp, "animada"]], t));
    tela(); pilula("a posição começa no 1", 700, 880, surge(t, tPo, tPe - .1), YEL, 50);
    placar(t, 0, cam[2]);
  } };

/* ================= cenas 6 e 7 — CASO 2: o nome do campo ================= */
function fichaAluno(t, x, y, k, campo, quebra) { cartaoBranco(x, y, 640, 400, k, 0, () => { g.fillStyle = COR_BLOCO.ficha; rr(-320, -200, 640, 78, [30, 30, 0, 0]); g.fill(); g.stroke(); txt("ficha: aluno", 0, -158, 44, 900, "#fff"); emoji("👧", -220, 0, 130); [["nome", "Ana", 0], ["idade", "12", campo]].forEach(([a, b, l], i) => { const y2 = -60 + i * 130; if (l > 0) brilho(100, y2 + 40, 250, l, t); g.fillStyle = l > 0 ? "#fef9c3" : "#f1f5f9"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-110, y2 - 14, 400, 104, 16); g.fill(); g.stroke(); txt(a, -84, y2 + 40, 44, 800, "#475569", "left"); txt(b, 264, y2 + 40, 54, 900, NAVY, "right"); }); }); }
const PARTES2 = (campo, br) => ["mostrar", { tipo: "blk", cor: COR_BLOCO.ficha, partes: ["campo", { s: campo, tipo: "txt", brilho: br }, "da ficha", { s: "aluno", tipo: "var" }] }];
/** centro x do campo escrito dentro do bloco do caso 2 */
function xCampo(campo) { g.font = `800 ${BL_F}px ${F}`; const m = s => g.measureText(s).width; return 100 + 28 + m("mostrar") + 18 + 28 + m("campo") + 18 + (m(campo) + 52) / 2; }
CENAS[6] = { chip: "CASO 2",
  sons() { return [[INI[6] + .05, "whoosh"], [wt(6, "ficha"), "pop"], [wt(6, "idade"), "ding"], [wt(6, "tela"), "zum"], [wt(6, "sem"), "alerta"], [wt(6, "Pista"), "tec"], [wt(6, "escrito"), "misterio"]]; },
  draw(t) {
    const tFi = wt(6, "ficha"), tId = wt(6, "idade"), tDz = wt(6, "doze"), tTe = wt(6, "tela"), tSe = wt(6, "sem"), tPi = wt(6, "Pista"), tNm = wt(6, "nome", 1), tEs = wt(6, "escrito");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    museu(t, cam, 0, CORES_CASO[1]);
    vitrine(t, 1, () => { fichaAluno(t, 456, 390, seg(t, INI[6] + .35, INI[6] + .75), pisca(t, tId, tTe)); bloco(100, 650, PARTES2("idadee", pisca(t, tEs, FIMC[6])), seg(t, tDz - .2, tDz + .2), t, { cor: COR_BLOCO.mostrar });
      quadroSaida(X_T, 180, W_T, 196, "ESPERADO", VERDE_E, ["12"], seg(t, tDz, tDz + .4), 1, t); quadroSaida(X_T, 400, W_T, 210, "MOSTROU", "#334155", ["(sem idadee)"], seg(t, tTe - .2, tTe + .2), t > tSe - .1 ? 1 : 0, t, () => seg(t, tSe + .1, tSe + .4)); });
    caderneta(t, seg(t, INI[6] + .5, INI[6] + 1.1), [["PISTA", "apareceu “(sem …)”", "", seg(t, tPi - .1, tPi + .3)], ["QUER DIZER", "o nome do campo está", "escrito diferente", seg(t, tNm - .1, tNm + .3), "#0f766e"]]);
    virado(XD, () => caio(XD, YP, SP, [[INI[6], "curiosa"], [tSe - .05, "surpresa"], [tPi, "foco"]], t)); virado(X1, () => duda(X1, YP, SP, [[INI[6], "explicando"], [tSe - .05, "confusa"], [tNm - .05, "explicando"]], t));
    placar(t, 1, cam[2]);
  } };
CENAS[7] = { chip: "CASO 2",
  sons() { return [[INI[7] + .3, "zum"], [wt(7, "idadee"), "misterio"], [wt(7, "sobrando"), "alerta"], [wt(7, "nao"), "alerta"], [wt(7, "corrigiu"), "tec"], [wt(7, "corrigiu") + .5, "desce"], [wt(7, "apareceu") - .1, "click"], [wt(7, "doze") - .1, "ding"], [tCar(1), "carimbo"], [tCar(1) + .2, "festa"]]; },
  draw(t) {
    const tPe = wt(7, "perto"), tId = wt(7, "idadee"), tSo = wt(7, "com"), tPo = wt(7, "Por"), tNa = wt(7, "nao"), tCo = wt(7, "corrigiu"), tCai = tCo + .5, tAp = wt(7, "apareceu"), ok = t > tCai, deu = t > tAp + .1, xk = xCampo("idadee");
    const cam = camAt(t, [[INI[7], 960, 540, 1.02], [INI[7] + .5, 960, 540, 1.02], [tPe + .5, xk, 640, 1.75], [tPo - .4, xk, 640, 1.8], [tPo + .5, 760, 478, 1.2], [tCo - .3, 760, 478, 1.21], [tCo + .3, xk, 620, 1.5], [tAp - .7, xk, 620, 1.52], [tAp, 960, 540, 1], [FIMC[7], 960, 540, 1.01]]);
    museu(t, cam, 0, CORES_CASO[1]);
    vitrine(t, 1, () => { fichaAluno(t, 456, 390, 1, pisca(t, tPo, tCo) + pisca(t, tAp - .2, FIMC[7])); bloco(100, 650, PARTES2(ok ? "idade" : "idadee", ok ? pisca(t, tCai, tAp + .4) : 0), 1, t, { cor: COR_BLOCO.mostrar });
      quadroSaida(X_T, 180, W_T, 196, "ESPERADO", VERDE_E, ["12"], 1, 1, t); quadroSaida(X_T, 400, W_T, 210, "MOSTROU", "#334155", [deu ? "12" : "(sem idadee)"], 1, 1, t, () => deu ? 0 : 1, () => seg(t, tAp + .1, tAp + .4));
      /* o programa procura o campo e não acha */
      const kp = surge(t, tPo + .4, tCo - .1); if (kp > 0) { g.save(); g.globalAlpha *= kp; setaTracejada(xk, 646, 440, 566, seg(t, tPo + .4, tPo + 1.2), t); visto(560, 612, 28, seg(t, tNa - .1, tNa + .2), true); g.restore(); }
      /* a lupa em cima do nome do campo, com o "e" sobrando */
      const kl = seg(t, tPe - .5, tPe + .2) * (1 - seg(t, tPo - .1, tPo + .3)) + seg(t, tCo - .3, tCo + .1) * (1 - seg(t, tAp - .8, tAp - .4)); if (kl > 0) { const s = 1.12 * back(cl(kl)), yy = 692 + Math.sin(t * 1.8) * 4, xx = xk + Math.sin(t * 1.1) * 5; g.save(); g.translate(xx, yy); g.scale(s, s); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 124, 0, 7); g.fill(); g.font = `900 48px ${F}`; const w1 = g.measureText("idade").width, w2 = g.measureText("e").width, ver = seg(t, tSo - .1, tSo + .25), x0 = -(w1 + w2) / 2 - ver * 14, desl = ok ? eio(seg(t, tCai, tCai + .5)) * (w2 / 2 + 14) : 0; txt("idade", x0 + desl, 0, 48, 900, NAVY, "left"); const cai = ein(seg(t, tCai, tCai + .45)); if (cai < 1) { g.save(); g.translate(x0 + w1 + w2 / 2 + ver * 16, cai * 160); g.rotate(cai * 1.4); g.scale(1 + ver * .25, 1 + ver * .25); g.globalAlpha *= 1 - cai; txt("e", 0, 0, 48, 900, ver > 0 ? "#dc2626" : NAVY); g.restore(); } if (ver > 0 && !ok) { g.strokeStyle = "#dc2626"; g.lineWidth = 6; g.beginPath(); g.arc(x0 + w1 + w2 / 2 + 16, 1, (30 + 2.5 * Math.sin(t * 6)) * ver, 0, 7); g.stroke(); } g.restore();
        peca3d("lupa", gira(t) * .5, xx, yy + 132 * s, s, 0); }
      rodarEmVitrine(t, tAp - .15); carimbada3d(t, 1, 452, 470); });
    caderneta(t, 1, [["PISTA", "apareceu “(sem …)”", "", 1], ["QUER DIZER", "o nome do campo está", "escrito diferente", 1, "#0f766e", { k: seg(t, tAp + .3, tAp + .6) }]]);
    virado(XD, () => caio(XD, YP, SP, [[INI[7], "curiosa"], [tAp, "feliz"]], t)); virado(X1, () => duda(X1, YP, SP, [[INI[7], "foco"], [tAp - .05, "orgulhosa"]], t));
    tela(); pilula("ficha: idade   ≠   bloco: idadee", 700, 900, surge(t, tPo + .4, tCo - .2), "#fecaca", 42, "#991b1b");
    placar(t, 1, cam[2]);
  } };
function rodarEmVitrine(t, tr, x, y) { const k = surge(t, tr - .35, tr + .7); if (k <= 0) return; g.save(); g.translate(x || 1135, y || 690); g.scale(.8 * back(cl(k)), .8 * back(cl(k))); botaoRodar(0, 0, seg(t, tr, tr + .25), t); g.restore(); }

/* ================= cenas 8 e 9 — CASO 3: o bloco fora do lugar ================= */
function caso3(t, o) { FRUTAS.forEach(([p, n], i) => { frutaMuseu(p, n, 190 + i * 180, 266, .3, t, i * 1.3, o.luz === i ? 1 : 0); if (o.ok && o.ok(i) > 0) visto(252 + i * 180, 200, 26, o.ok(i)); }); tz("lista frutas", 735, 300, 36, 900, COR_LISTA); 
  const d = eio(o.dentro || 0), hIn = lerp(38, 98, d), yB = 446; blocoC(100, yB, ["para cada item", { s: "f", tipo: "var" }, "na lista", { s: "frutas", tipo: "var" }], hIn, o.k1, t, COR_PARA, o.brC || 0);
  const xM = lerp(100, 146, d) + Math.sin(Math.PI * d) * 150, yM = lerp(yB + BL_H + 38 + 40 + 20, yB + BL_H + 6, d); bloco(xM, yM, ["mostrar", { s: "f", tipo: "var" }], o.k2, t, { cor: COR_BLOCO.mostrar, brilho: o.brM || 0 });
  quadroSaida(X_T, 180, W_T, 226, "ESPERADO", VERDE_E, ["caju", "uva", "açaí"], o.kE, 3, t); quadroSaida(X_T, 424, W_T, 226, "MOSTROU", "#334155", o.saida, o.kO, o.nO, t, o.ruim, o.bom);
  if (o.falta > 0) { g.save(); g.globalAlpha *= o.falta; g.setLineDash([12, 9]); g.strokeStyle = "#fca5a5"; g.lineWidth = 4; [1, 2].forEach(i => { rr(X_T + 58, 424 + 62 + 52 * i + 5, 250, 42, 10); g.stroke(); }); g.restore(); pilula("faltaram caju e uva", X_T + W_T / 2, 700, o.falta, "#fecaca", 34, "#991b1b"); } return [xM, yM]; }
CENAS[8] = { chip: "CASO 3",
  sons() { return [[INI[8] + .05, "whoosh"], [wt(8, "frutas"), "pop"], [wt(8, "apareceu"), "zum"], [wt(8, "uma", 1), "alerta"], [wt(8, "Pista"), "tec"], [wt(8, "lista"), "tec"], [wt(8, "bloco"), "tec"]]; },
  draw(t) {
    const tFr = wt(8, "frutas"), tAp = wt(8, "apareceu"), tUm = wt(8, "uma", 1), tPi = wt(8, "Pista"), tFa = wt(8, "faltou"), tPa = wt(8, "para"), tPe = wt(8, "percorrendo"), tLi = wt(8, "lista"), tBl = wt(8, "bloco"), tFo = wt(8, "fora");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]);
    museu(t, cam, 0, CORES_CASO[2]); const passa = t > tPe && t < tBl ? Math.floor((t - tPe) / .35) % 3 : t > tFr - .2 && t < tFr + 1.6 ? Math.min(2, Math.floor((t - tFr + .2) / .5)) : -1;
    vitrine(t, 2, () => caso3(t, { luz: passa, k1: seg(t, INI[8] + .5, INI[8] + .9), k2: seg(t, INI[8] + .8, INI[8] + 1.2), brC: pisca(t, tPa, tLi), brM: pisca(t, tBl, FIMC[8]), kE: seg(t, tFr - .2, tFr + .2), kO: seg(t, tAp - .3, tAp + .1), saida: ["açaí", "", ""], nO: t > tUm ? 1 : 0, ruim: i => i === 0 ? seg(t, tUm + .5, tUm + .8) : 0, falta: seg(t, tFa - .1, tFa + .3) }));
    caderneta(t, seg(t, INI[8] + .5, INI[8] + 1.1), [["PISTA", "faltou item na tela", "", seg(t, tPi - .1, tPi + .3)], ["1ª HIPÓTESE", "lista errada?", "", seg(t, tLi - .1, tLi + .3), "#7c3aed"], ["2ª HIPÓTESE", "bloco fora do lugar?", "", seg(t, tBl - .1, tBl + .3), "#7c3aed"]]);
    virado(XD, () => caio(XD, YP, SP, [[INI[8], "curiosa"], [tUm - .05, "surpresa"], [tPi, "foco"], [tLi - .05, "pensando"]], t)); virado(X1, () => duda(X1, YP, SP, [[INI[8], "explicando"], [tUm - .05, "confusa"], [tBl - .05, "explicando"]], t));
    placar(t, 2, cam[2]);
  } };
CENAS[9] = { chip: "CASO 3",
  sons() { return [[wt(9, "conferiu"), "tique"], [wt(9, "certa"), "ding"], [wt(9, "errada", 1) - .1, "glitch"], [wt(9, "errada", 1) + .2, "alerta"], [wt(9, "bem"), "pop"], [wt(9, "Segunda"), "pop"], [wt(9, "embaixo"), "zum"], [wt(9, "colocou"), "voa"], [wt(9, "dentro"), "tec"], [wt(9, "sairam") - .2, "click"], [wt(9, "caju"), "pop"], [wt(9, "uva"), "pop"], [wt(9, "acai"), "pop"], [tCar(2), "carimbo"], [tCar(2) + .2, "festa"]]; },
  draw(t) {
    const tCf = wt(9, "conferiu"), tCe = wt(9, "certa"), tHe = wt(9, "Hipotese", 1), tEr = wt(9, "errada", 1), tTu = wt(9, "Tudo"), tSe = wt(9, "Segunda"), tMo = wt(9, "mostrar"), tEm = wt(9, "embaixo"), tCo = wt(9, "colocou"), tDe = wt(9, "dentro"), tSa = wt(9, "sairam"), q = [wt(9, "caju"), wt(9, "uva"), wt(9, "acai")], T = tCar(2);
    const cam = camAt(t, [[INI[9], 960, 540, 1.02], [tCf - .3, 960, 540, 1.02], [tCf + .4, 620, 420, 1.35], [tHe - .3, 620, 420, 1.36], [tHe + .3, 1680, 800, 2.05], [tSe - .5, 1686, 800, 2.07], [tSe + .3, 760, 474, 1.2], [tSa - .5, 760, 474, 1.21], [tSa + .1, 960, 540, 1], [FIMC[9], 960, 540, 1.01]]);
    museu(t, cam, 0, CORES_CASO[2]); const rodou = t > tSa - .1, n = rodou ? q.filter(a => t > a - .05).length : 1, dentro = seg(t, tCo, tDe + .3);
    vitrine(t, 2, () => { const cf = t > tCf && t < tCe + .4 ? Math.min(2, Math.floor((t - tCf) / .55)) : -1;
      const [xM, yM] = caso3(t, { luz: rodou && n ? n - 1 : cf, ok: i => surge(t, tCf + .3 + i * .5, tSe), k1: 1, k2: 1, dentro, brM: pisca(t, tMo, tDe + .5), brC: 0, kE: 1, kO: 1, saida: rodou ? ["caju", "uva", "açaí"] : ["açaí", "", ""], nO: rodou ? n : 1, ruim: i => !rodou && i === 0 ? 1 : 0, falta: rodou ? 0 : 1 - seg(t, tDe - .2, tDe + .2), bom: () => rodou ? 1 : 0 });
      const kf = surge(t, tEm, tCo - .1); if (kf > 0) etiqueta("fora dele", 620, 676, xM + 250, yM + 46, kf);
      if (t > tCf - .4 && t < tHe) { const u = eio(seg(t, tCf, tCe)); g.save(); g.globalAlpha *= surge(t, tCf - .3, tHe); peca3d("lupa", gira(t), lerp(190, 550, u), 266 + 78 + Math.sin(t * 2) * 5, .6, 0); g.restore(); }
      rodarEmVitrine(t, tSa - .3); carimbada3d(t, 2, 452, 470); });
    caderneta(t, 1, [["PISTA", "faltou item na tela", "", 1], ["1ª HIPÓTESE", "lista errada?", "", 1, "#7c3aed", { k: seg(t, tEr, tEr + .3), nao: true }], ["2ª HIPÓTESE", "bloco fora do lugar?", "", 1, "#7c3aed", { k: seg(t, tDe + .3, tDe + .6) }]]);
    virado(XD, () => caio(XD, YP, SP, [[INI[9], "explicando"], [tCf - .05, "foco"], [tEr - .05, "triste"], [tTu + .3, "feliz"], [tSe - .05, "pensando"], [tSa, "feliz"]], t)); virado(X1, () => duda(X1, YP, SP, [[INI[9], "curiosa"], [tTu - .05, "feliz"], [tSe, "explicando"], [tCo - .05, "foco"], [tSa, "animada"]], t));
    tela(); if (t < tHe + .2) pilula("a lista está certa!", 960, 880, surge(t, tCe, tHe + .1), "#dcfce7", 50, "#14532d");
    pilula("errar uma hipótese faz parte!", 960, 192, surge(t, tTu, tSe - .1), YEL, 48);
    pilula("o mostrar vai para dentro do para cada", 700, 896, surge(t, tCo, tSa - .2), YEL, 44);
    glitch(t, tEr - .1, .25, .5); placar(t, 2, cam[2]);
  } };

/* ================= cenas 10 e 11 — CASO 4: o erro dentro do bloco próprio ================= */
function caso4(t, o) { const certo = o.certo; blocoC(100, 176, ["para", { s: "saudação", tipo: "txt" }], 98, 1, t, ROXO_B, o.brD || 0);
  bloco(146, 176 + BL_H + 6, ["mostrar", { s: certo ? "Bom dia!" : "Bom dai!", tipo: "txt", brilho: o.brT || 0 }], 1, t, { cor: COR_BLOCO.mostrar, saida: true });
  [["saudação"], ["mostrar", { s: "Ana", tipo: "txt" }], ["saudação"], ["mostrar", { s: "Bia", tipo: "txt" }]].forEach((p, i) => { g.save(); g.translate(130, 446 + i * 80); g.scale(.92, .92); bloco(0, 0, p, seg(t, o.t0 + i * .12, o.t0 + .4 + i * .12), t, { cor: i % 2 ? COR_BLOCO.mostrar : ROXO_B, brilho: i % 2 ? 0 : o.brCh || 0 }); g.restore(); });
  const L = b => [b, "Ana", b, "Bia"]; quadroSaida(X_T, 172, W_T, 286, "ESPERADO", VERDE_E, L("Bom dia!"), o.kE, 4, t); quadroSaida(X_T, 476, W_T, 286, "MOSTROU", "#334155", L(o.saiCerto ? "Bom dia!" : "Bom dai!"), o.kO, o.nO, t, i => i % 2 === 0 && !o.saiCerto ? o.ruim || 0 : 0, i => i % 2 === 0 && o.saiCerto ? 1 : 0); }
/** fio da linha errada até o bloco saudação, com pulsos correndo */
function fioErro(t, i, k, cor) { if (k <= 0) return; const x0 = X_T + 6, y0 = 476 + 62 + 54 * (i * 2 + .5), x1 = 600, y1 = 310, P = u => { const v = 1 - u; return [v * v * x0 + 2 * v * u * (690 - i * 40) + u * u * x1, v * v * y0 + 2 * v * u * (y0 + 10) + u * u * y1]; }; g.save(); g.strokeStyle = NAVY; g.lineCap = "round"; [[16, NAVY], [9, cor]].forEach(([lw, c]) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let j = 0; j <= 30 * k; j++) { const p = P(j / 30); j ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); }); for (let j = 0; j < 3; j++) { const u = (t * .6 + j / 3) % 1; if (u < k) { const [x, y] = P(u); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } } g.restore(); }
CENAS[10] = { chip: "CASO 4",
  sons() { return [[INI[10] + .05, "whoosh"], [wt(10, "Bom"), "ding"], [wt(10, "Bom", 1), "alerta"], [wt(10, "duas"), "alerta"], [wt(10, "Pista"), "tec"], [wt(10, "lugares"), "zum"], [wt(10, "mora"), "misterio"], [wt(10, "nome", 1), "pop"], [wt(10, "chama"), "pop"]]; },
  draw(t) {
    const tB1 = wt(10, "Bom"), tB2 = wt(10, "Bom", 1), tDu = wt(10, "duas"), tPi = wt(10, "Pista"), tMe = wt(10, "mesma"), tVa = wt(10, "varios"), tEr = wt(10, "erro"), tDe = wt(10, "dentro"), tPr = wt(10, "proprio"), tCr = wt(10, "cria"), tCh = wt(10, "chama");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.02]]);
    museu(t, cam, 0, CORES_CASO[3]);
    vitrine(t, 3, () => { caso4(t, { t0: INI[10] + .4, certo: false, brD: pisca(t, tDe, tCh - .2), brT: pisca(t, tEr, tPr), brCh: pisca(t, tCh, FIMC[10]), kE: seg(t, tB1 - .3, tB1 + .1), kO: seg(t, tB2 - .5, tB2 - .1), nO: Math.floor(4 * seg(t, tB2 - .2, tB2 + .9) + .01), ruim: seg(t, tB2 + .2, tB2 + .5) }); [0, 1].forEach(i => fioErro(t, i, eio(seg(t, tVa + i * .25, tDe + i * .1)), "#ef4444"));
      const kc = surge(t, tCr, tCh - .1); if (kc > 0) etiqueta("tem nome", 640, 214, 440, 216, kc); });
    caderneta(t, seg(t, INI[10] + .5, INI[10] + 1.1), [["PISTA", "a mesma parte errada", "em vários lugares", seg(t, tPi - .1, tPi + .3)], ["QUER DIZER", "o erro mora dentro", "do bloco próprio", seg(t, tDe - .1, tDe + .3), ROXO_B]]);
    caio(XC, YP, SP, [[INI[10], "curiosa"], [tB2 - .05, "surpresa"], [tPi, "foco"], [tPr, "pensando"]], t); virado(XD, () => duda(XD, YP, SP, [[INI[10], "explicando"], [tB2 - .05, "confusa"], [tEr - .05, "explicando"]], t));
    tela(); pilula("você cria com nome e chama quando precisa", 650, 868, seg(t, tPr + .3, tPr + .7), YEL, 42);
    placar(t, 3, cam[2]);
  } };
CENAS[11] = { chip: "CASO 4",
  sons() { return [[wt(11, "ia"), "whoosh"], [wt(11, "avisou"), "pop"], [wt(11, "dentro"), "zum"], [wt(11, "uma"), "ding"], [wt(11, "corrigiu"), "tec"], [wt(11, "duas") - .2, "voa"], [wt(11, "ficaram"), "ding"], [tCar(3), "carimbo"], [tCar(3) + .2, "festa"]]; },
  draw(t) {
    const tIa = wt(11, "ia"), tAv = wt(11, "avisou"), tLa = wt(11, "la"), tUm = wt(11, "uma"), tCo = wt(11, "corrigiu"), tDu = wt(11, "duas"), tMt = tDu - .15, certo = t > tCo + .6, sai = t > tMt + .3, T = tCar(3);
    const cam = camAt(t, [[INI[11], 960, 540, 1.02], [tLa - .2, 960, 540, 1.02], [tLa + .5, 760, 478, 1.2], [tDu - .7, 760, 478, 1.21], [tDu - .25, 960, 540, 1], [FIMC[11], 960, 540, 1.01]]);
    museu(t, cam, 0, CORES_CASO[3]);
    vitrine(t, 3, () => { caso4(t, { t0: -9, certo, brD: pisca(t, tLa, tDu - .3), brT: pisca(t, tCo, tDu), brCh: pisca(t, tDu, T - .4), kE: 1, kO: 1, nO: 4, ruim: 1, saiCerto: sai }); [0, 1].forEach(i => fioErro(t, i, sai ? 1 - seg(t, T - .6, T - .3) : 1, sai ? "#22c55e" : "#ef4444")); rodarEmVitrine(t, tMt - .25, 700, 716); carimbada3d(t, 3, 452, 470); });
    caderneta(t, 1, [["PISTA", "a mesma parte errada", "em vários lugares", 1], t < tLa ? ["QUER DIZER", "o erro mora dentro", "do bloco próprio", 1, ROXO_B] : ["O CONSERTO", "lá dentro,", "uma vez só", seg(t, tLa - .1, tLa + .3), VERDE_E, { k: seg(t, tDu + .4, tDu + .7) }]]);
    /* o Caio corre para a primeira linha; a Duda segura */
    const vai = eio(seg(t, tIa - .1, tIa + .9)), volta = eio(seg(t, tAv, tAv + .8)), xc = lerp(lerp(XC, 1300, vai), XD + 10, volta); virado(xc, () => caio(xc, YP, SP, [[INI[11], "animada"], [tAv - .05, "surpresa"], [tUm, "maravilhada"], [tDu, "feliz"]], t, (vai > 0 && vai < 1) || (volta > 0 && volta < 1) ? 1 : 0));
    const pega = eio(seg(t, tAv - .3, tAv + .7)), xd = lerp(XD, X1 + 10, pega); virado(xd, () => duda(xd, YP, SP, [[INI[11], "curiosa"], [tAv - .1, "surpresa"], [tLa - .05, "explicando"], [tCo - .05, "foco"], [tDu, "orgulhosa"]], t, pega > 0 && pega < 1 ? 1 : 0));
    tela(); const kb = surge(t, tAv, tLa + .1); if (kb > 0) balao("espera, Caio!", 1500, 584, kb, 1);
    matchCut(t, tMt, { x: 560, y: 356, w: 330, h: 72, r: 36, cor: "#fff" }, { x: 1036, y: 566, w: 300, h: 50, r: 12, cor: "#166534" }, .6, e => txt("Bom dia!", 0, 2, 40, 900, e < .5 ? NAVY : "#fde68a"));
    pilula("consertou uma vez, valeu para as duas!", 650, 868, surge(t, wt(11, "ficaram"), T - .4), YEL, 42);
    placar(t, 3, cam[2]);
  } };

/* ================= cena 12 — O MUSEU AMANHECEU ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "resolvido"), "carimbo"], [wt(12, "Corrigir"), "ding"], [wt(12, "museu"), "zum"], [wt(12, "programas"), "pop"], [wt(12, "funcionando"), "ding"], [wt(12, "cumprida"), "festa"]]; },
  draw(t) {
    const tRe = wt(12, "resolvido"), tCo = wt(12, "Corrigir"), tMu = wt(12, "museu"), tTo = wt(12, "todos"), tCu = wt(12, "cumprida"), tMi = wt(12, "Missao"), luz = eio(seg(t, tMu - .1, tMu + 1.6));
    const cam = camAt(t, [[INI[12], MURAL_X, 480, 1.22], [tRe + .6, MURAL_X, 480, 1.24], [tCo + .1, MURAL_X, 640, .86], [tMu - .5, MURAL_X, 640, .87], [tMu + .7, 960, 560, 1.02, "out"], [FIMC[12], 960, 570, .97]]);
    museu(t, cam, luz);
    if (t < tMu + .8) mural(t, () => 1, () => 1, () => 0);
    { const kr = 1 - seg(t, tMi - .4, tMi - .1); if (kr > 0) { g.save(); g.globalAlpha *= kr; relogio(960, 330, 150, t, false, luz); g.restore(); } } g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; if (t < tMi - .2) { rr(630, 505, 660, 80, 18); g.fill(); g.stroke(); txt("MUSEU DOS PROGRAMAS", 960, 547, 48, 900, NAVY); }
    VIT_X.forEach((x, i) => vitrineMini(i, x, 720, .92, t, t > tMu - .6 ? 2 : 1));
    const km = eio(seg(t, tMu - .5, tMu + .7)), anda = km > 0 && km < 1 ? 1 : 0, xd = lerp(MURAL_X - 810, 740, km), xc = lerp(MURAL_X + 810, 1180, km);
    duda(xd, 930, .68, [[INI[12], "orgulhosa"], [tCo - .05, "explicando"], [tMu, "maravilhada"], [tMi - .05, "feliz"]], t, anda); virado(xc, () => caio(xc, 930, .68, [[INI[12], "feliz"], [tCo - .05, "explicando"], [tMu, "maravilhada"], [tMi - .05, "feliz"]], t, anda));
    tela();
    const kc = surge(t, tCo, tMu - .2); if (kc > 0) { palavraMascara("CORRIGIR", 960, 752, seg(t, tCo + .05, tCo + .55) * (1 - seg(t, tMu - .8, tMu - .5)), 100, "mudar o programa para ele fazer o que devia"); }
    palavra("MISSÃO CUMPRIDA!", 960, 210, seg(t, tMi - .05, tMi + .35), 104); confete(t, tCu, 960, 300);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
function carro(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 9) * 1.5); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 6; g.lineJoin = "round"; g.fillStyle = "#ef4444"; g.beginPath(); g.moveTo(-170, 30); g.lineTo(-160, -20); g.quadraticCurveTo(-110, -34, -80, -40); g.quadraticCurveTo(-50, -96, 20, -96); g.quadraticCurveTo(80, -92, 104, -36); g.quadraticCurveTo(160, -28, 172, 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#bae6fd"; g.beginPath(); g.moveTo(-56, -40); g.quadraticCurveTo(-34, -78, 8, -78); g.lineTo(8, -40); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(22, -40); g.lineTo(22, -78); g.quadraticCurveTo(60, -74, 80, -40); g.closePath(); g.fill(); g.stroke(); [-100, 100].forEach(xx => { g.fillStyle = "#1e293b"; g.beginPath(); g.arc(xx, 34, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(xx, 34, 15, 0, 7); g.fill(); g.stroke(); }); g.restore(); }
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "mecanico"), "pop"], [wt(13, "peca"), "tec"], [wt(13, "defeito"), "alerta"], [wt(13, "medico"), "pop"], [wt(13, "pistas"), "ding"], [wt(13, "conta"), "pop"], [wt(13, "passo"), "tique"], [wt(13, "errou"), "alerta"]]; },
  draw(t) {
    const tMe = wt(13, "mecanico"), tPc = wt(13, "peca"), tDf = wt(13, "defeito"), tMd = wt(13, "medico"), tPg = wt(13, "perguntas"), tEx = wt(13, "exames"), tPi = wt(13, "pistas"), tDo = wt(13, "doenca"), tCt = wt(13, "conta"), tP1 = wt(13, "passo"), tP2 = wt(13, "passo", 1), tEr = wt(13, "errou");
    const cam = camAt(t, [[INI[13], 960, 540, 1], [tMe - .4, 960, 540, 1], [tMe + .2, 520, 536, 1.2], [tMd - .6, 530, 536, 1.21], [tMd, 960, 536, 1.2], [tCt - .7, 965, 536, 1.21], [tCt - .1, 1400, 536, 1.2], [tEr + .1, 1390, 536, 1.21], [FIMC[13] - .2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#fff7e0");
    cartaoBranco(400, 550, 500, 640, seg(t, tMe - .25, tMe + .2), -.015, () => { txt("O MECÂNICO", 0, -262, 48, 900, NAVY); carro(-20, -90, 1.05, t); [["bateria", tPc], ["freio", tPc + .7], ["farol", tDf]].forEach(([s, tt], i) => { const y = 24 + i * 72, k = seg(t, tt - .1, tt + .25); g.fillStyle = k > 0 ? (i === 2 ? "#fee2e2" : "#dcfce7") : "#f1f5f9"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-215, y - 29, 270, 58, 14); g.fill(); g.stroke(); txt(s, -190, y + 2, 38, 800, NAVY, "left"); visto(20, y, 22, k, i === 2); }); peca3d("chave", gira(t), 150, 90, .34, Math.sin(t * 3) * .22); txtFit("testa uma peça de cada vez", 0, 254, 430, 35, 800, NAVY); });
    cartaoBranco(960, 550, 500, 640, seg(t, tMd - .25, tMd + .2), .012, () => { txt("O MÉDICO", 0, -262, 48, 900, NAVY); const e = Math.max(0, Math.sin(t * 5)); if (t > tEx) brilho(-60, -60, 220, .6 * e, t, "96,165,250"); peca3d("estetoscopio", gira(t), -96, -64, .5, Math.sin(t * 2) * .05); peca3d("caderno", gira(t, 2), 132, -84, .34, .06); [["o que você sente?", tPg], ["exame de sangue", tEx]].forEach(([s, tt], i) => { const y = 108 + i * 68, k = seg(t, tt - .1, tt + .25); if (k <= 0) return; g.save(); g.globalAlpha *= cl(k * 2); g.fillStyle = "#fef9c3"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-215, y - 29, 430, 58, 14); g.fill(); g.stroke(); txt(s, -190, y + 2, 35, 800, NAVY, "left"); visto(180, y, 20, seg(t, tPi + i * .2, tPi + .3 + i * .2)); g.restore(); }); txt("junta as pistas", 0, 254, 38, 800, NAVY); });
    cartaoBranco(1520, 550, 500, 640, seg(t, tCt - .25, tCt + .2), -.012, () => { txt("A CONTA", 0, -262, 48, 900, NAVY); g.fillStyle = "#f1f5f9"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-190, -214, 380, 90, 16); g.fill(); g.stroke(); txt("12 × 3 + 4 = 41", 0, -166, 48, 900, t > tEr ? VERM_E : NAVY);
      [["1º", "12 × 3 = 36", tP1, 0], ["2º", "36 + 4 = 41", tP2, 1]].forEach(([p, s, tt, ruim], i) => { const y = -48 + i * 104, k = seg(t, tt - .1, tt + .25); if (k <= 0) return; g.save(); g.globalAlpha *= cl(k * 2); txt(p, -196, y, 40, 900, "#7c3aed", "left"); txt(s, -130, y, 48, 900, NAVY, "left"); if (!ruim) visto(196, y, 24, seg(t, tt + .3, tt + .6)); else { const c = eout(seg(t, tEr - .2, tEr + .3)); if (c > 0) { g.strokeStyle = "#dc2626"; g.lineWidth = 8; g.beginPath(); g.font = `900 48px ${F}`; g.ellipse(-130 + g.measureText("36 + 4 = 41").width - g.measureText("41").width / 2 + 5, y, 44, 38, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * c); g.stroke(); } } g.restore(); });
      const k4 = seg(t, tEr + .3, tEr + .6); if (k4 > 0) { g.save(); g.translate(0, 164); g.scale(back(cl(k4)), back(cl(k4))); g.fillStyle = "#dcfce7"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-150, -38, 300, 76, 16); g.fill(); g.stroke(); txt("36 + 4 = 40", 0, 2, 44, 900, VERDE_E); g.restore(); } txt("refaz passo a passo", 0, 254, 38, 800, NAVY); });
    tela();
    palavra("ONDE EU USO ISSO?", 960, 480, seg(t, INI[13] + .1, INI[13] + .5) * (1 - seg(t, tMe - .45, tMe - .15)), 100);
  } };

/* ================= cena 14 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 7 é clicado, a lanterna, a lupa e o caderno pulam das vitrines, o carimbo 3D
   desce e bate "MISSÃO 7 · É A SUA VEZ!", e a dupla corre e bate as mãos. Som de fechamento: "fecho". */
CENAS[14] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[14] + .1, "whoosh"], [wt(14, "Missao") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .95, "pop"], [v + 1.15, "pop"], [v + 1.35, "pop"], [v + 2.1, "carimbo"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tMi = wt(14, "Missao"), tCl = v + .5, tC = v + 2.1, tBate = v + 3.2, bate = t > tC ? Math.exp(-(t - tC) * 8) : 0;
    const cam = camAt(t, [[INI[14], 960, 560, .95], [FIM, 960, 580, 1]]);
    museu(t, cam, 1); [170, 1750].forEach((x, i) => vitrineMini(i ? 3 : 0, x, 760, .86, t, 2));
    tela();
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 34;
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[14] + .1, INI[14] + .5), 70);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 290, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 338, 50, 900, NAVY); g.restore();
    /* as ferramentas dos detetives pulam para fora */
    [["lanterna", 450, 530, .36], ["caderno", 1430, 520, .3], ["lupa", 960, 780, .3]].forEach(([n, x, y, s], i) => { const a = v + .8 + i * .2, k = seg(t, a, a + .5); if (k <= 0) return; const arco = Math.sin(Math.PI * k) * 160, sai = eio(seg(t, v + 2.35 + i * .08, v + 2.8 + i * .08)); g.save(); g.globalAlpha *= cl(k * 4) * (1 - sai); peca3d(n, gira(t, i), lerp(960, x, eout(k)), lerp(620, y, k) - arco - Math.abs(Math.sin((t - a) * 4)) * 24 * (k >= 1 ? 1 : 0), s, Math.sin(t * 3 + i) * .1); g.restore(); });
    /* o carimbo gigante */
    const kp = seg(t, v + 1.15, v + 1.55); if (kp > 0) { g.save(); g.translate(960, 540 + bate * 14); g.scale(.86 * back(cl(kp)), .86 * back(cl(kp))); g.rotate(-.03); g.fillStyle = "#fcd34d"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(-330, -130, 660, 260, 24); g.fill(); g.stroke(); txt("MISSÃO 7", 0, -72, 72, 900, NAVY); if (t <= tC) { g.setLineDash([18, 12]); g.strokeStyle = "#b45309"; g.lineWidth = 6; rr(-210, -20, 420, 116, 18); g.stroke(); g.setLineDash([]); } else marcaSuaVez(0, 40, 1.25); g.restore(); }
    const de = ein(seg(t, tC - .4, tC)), so = eio(seg(t, tC + .2, tC + .7)); if (t > tC - .4 && so < 1) { g.save(); g.globalAlpha *= 1 - so; peca3d("carimbo", gira(t) * .5, 960 + so * 160, lerp(60, 452, de) - so * 260, .62, so * .3, 1 + bate * .08, 1 - bate * .12); g.restore(); } estouro(960, 560, t, tC, "#fca5a5");
    caio(lerp(520, 830, corre), 905 - pulo, .6, [[INI[14], "feliz"], [tMi - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1400, 1090, corre), () => duda(lerp(1400, 1090, corre), 905 - pulo, .6, [[INI[14], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 690 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    botaoMissao("Missão 7", 960, 560, seg(t, tMi - .25, tMi + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };
function marcaSuaVez(x, y, s) { g.save(); g.translate(x, y); g.rotate(-.06); g.scale(s, s); g.strokeStyle = "#dc2626"; g.lineWidth = 8; g.fillStyle = "rgba(254,226,226,.92)"; rr(-190, -44, 380, 88, 16); g.fill(); g.stroke(); txt("É A SUA VEZ!", 0, 3, 50, 900, "#dc2626"); g.restore(); }

comTransicoes(CENAS, { 1: "iris", 2: "cortina", 3: "wipe", 4: "iris", 6: "cortina", 8: "wipe", 10: "iris", 12: "cortina", 13: "wipe", 14: "iris" });
iniciarVideo(CENAS);
