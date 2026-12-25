/* ============================================================================
   🧩 BLOCOS DO EDITOR redesenhados em código (16/12/2026, vídeo do 7º ano · M3 Registros)
   Peça da biblioteca para as cenas "como fazer no computador" (T7) quando o assunto é o
   editor de blocos do portal (js/blocos.js): blocos com encaixe, entradas brancas (número e
   texto), gaveta da caixa de blocos, janela do editor, botão ▶ Rodar e a telinha de saída.
   Os textos dos blocos são os do editor real ("nova ficha", "na ficha … o campo … vale …",
   "campo … da ficha …", "mostrar na tela …", "definir … para …").
   Carregar depois do nucleo.js. Tudo é função de t (nada guardado entre quadros).
   ============================================================================ */
const COR_BLOCO = { ficha: "#a655b5", mostrar: "#c2612f", variavel: "#b8467a", numero: "#3b6fd4", texto: "#4f9a4a" };
const BL_H = 84, BL_F = 34;
/** largura de uma lista de partes: texto puro (string) ou entrada { s, tipo: "num"|"txt"|"var"|"blk", cor } */
function blocoLargura(partes) {
  g.font = `800 ${BL_F}px ${F}`; let w = 36;
  partes.forEach(p => { if (typeof p === "string") w += g.measureText(p).width + 18; else if (p.tipo === "blk") w += blocoLargura(p.partes) - 8 + 18; else w += g.measureText(p.s).width + 52 + 18; });
  return w + 18;
}
/** desenha um bloco com o canto esquerdo superior em (x, y). k 0..1 = entrada (cai e encaixa com mola).
 *  o = { cor, valor: true (bloco redondo, sem encaixe: é um valor), brilho: 0..1, saida: true (sem encaixe embaixo) }.
 *  Devolve a largura. */
function bloco(x, y, partes, k, t, o) {
  o = o || {}; if (k <= 0) return 0; const w = blocoLargura(partes), h = o.valor ? BL_H - 16 : BL_H, cor = o.cor || COR_BLOCO.ficha;
  const e = EASE.mola ? EASE.mola(cl(k)) : back(cl(k)); g.save(); g.translate(x, y - (1 - e) * 60); g.globalAlpha *= cl(k * 3);
  if (o.brilho > 0) brilho(w / 2, h / 2, w * .6, o.brilho, t);
  g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.fillStyle = cor;
  g.beginPath();
  if (o.valor) { g.roundRect(0, 0, w, h, h / 2); }
  else { const r = 14, n0 = 30, nw = 44, nh = 12; g.moveTo(r, 0); g.lineTo(n0, 0); g.lineTo(n0 + 10, nh); g.lineTo(n0 + nw - 10, nh); g.lineTo(n0 + nw, 0); g.lineTo(w - r, 0); g.quadraticCurveTo(w, 0, w, r);
    g.lineTo(w, h - r); g.quadraticCurveTo(w, h, w - r, h); if (!o.saida) { g.lineTo(n0 + nw, h); g.lineTo(n0 + nw - 10, h + nh); g.lineTo(n0 + 10, h + nh); g.lineTo(n0, h); } g.lineTo(r, h); g.quadraticCurveTo(0, h, 0, h - r); g.lineTo(0, r); g.quadraticCurveTo(0, 0, r, 0); g.closePath(); }
  g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(8, 6, w - 16, 10);
  let xx = 28; g.font = `800 ${BL_F}px ${F}`;
  partes.forEach(p => {
    if (typeof p === "string") { txt(p, xx, h / 2 + 2, BL_F, 800, "#fff", "left"); xx += g.measureText(p).width + 18; g.font = `800 ${BL_F}px ${F}`; return; }
    if (p.tipo === "blk") { const wi = bloco(xx, 8, p.partes, 1, t, { cor: p.cor, valor: true, brilho: p.brilho }); xx += wi + 10; g.font = `800 ${BL_F}px ${F}`; return; }
    const ww = g.measureText(p.s).width + 52, hh = h - 26;
    if (p.brilho > 0) brilho(xx + ww / 2, h / 2, ww * .9, p.brilho, t);
    g.fillStyle = p.tipo === "var" ? "rgba(0,0,0,.22)" : "#fff"; g.strokeStyle = p.tipo === "var" ? "rgba(255,255,255,.55)" : NAVY; g.lineWidth = 3;
    rr(xx, 13, ww, hh, hh / 2); g.fill(); g.stroke();
    txt(p.s + (p.tipo === "var" ? " ▾" : ""), xx + ww / 2 + (p.tipo === "var" ? 0 : 0), h / 2 + 2, BL_F - 2, 800, p.tipo === "var" ? "#fff" : NAVY);
    g.font = `800 ${BL_F}px ${F}`; xx += ww + 18; });
  g.restore(); return w;
}
/** janela do editor de blocos (x, y = canto superior esquerdo; w × h). gavetas = [[emoji, nome, cor]]; aberta = índice da gaveta acesa */
function janelaEditor(x, y, w, h, gavetas, aberta, kAberta, t) {
  g.save(); g.translate(x, y);
  g.fillStyle = "rgba(0,0,0,.25)"; rr(10, 16, w, h, 28); g.fill();
  g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(0, 0, w, h, 28); g.fill(); g.stroke();
  g.fillStyle = "#334155"; rr(0, 0, w, 70, [28, 28, 0, 0]); g.fill(); [["#f87171", 40], ["#fbbf24", 76], ["#4ade80", 112]].forEach(([c, cx]) => { g.fillStyle = c; g.beginPath(); g.arc(cx, 35, 12, 0, 7); g.fill(); });
  txt("Editor de blocos", w / 2, 37, 32, 800, "#fff");
  g.fillStyle = "#e2e8f0"; g.fillRect(0, 70, 280, h - 70); g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.moveTo(280, 70); g.lineTo(280, h); g.stroke();
  gavetas.forEach(([em, nome, cor], i) => { const yy = 96 + i * 78, acesa = i === aberta ? kAberta : 0;
    if (acesa > 0) { g.fillStyle = `rgba(253,224,71,${.55 * acesa})`; rr(10, yy - 6, 260, 70, 18); g.fill(); }
    g.fillStyle = cor; g.beginPath(); g.arc(44, yy + 29, 18, 0, 7); g.fill(); txt(em + " " + nome, 72, yy + 31, 28, 800, NAVY, "left"); });
  g.strokeStyle = "rgba(47,58,74,.07)"; g.lineWidth = 2; for (let gx = 300; gx < w; gx += 40) { g.beginPath(); g.moveTo(gx, 74); g.lineTo(gx, h - 4); g.stroke(); } for (let gy = 110; gy < h; gy += 40) { g.beginPath(); g.moveTo(284, gy); g.lineTo(w - 4, gy); g.stroke(); }
  g.restore();
}
/** botão ▶ Rodar (aperta = 0..1, afunda e volta) */
function botaoRodar(x, y, aperta, t) { const d = Math.sin(Math.PI * cl(aperta)) * 8; g.save(); g.translate(x, y + d);
  g.fillStyle = "#15803d"; rr(-104, -38 + 8 - d, 208, 76, 38); g.fill(); g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-104, -38, 208, 76, 38); g.fill(); g.stroke(); trianguloPlay(-64, 0, 15); txt("Rodar", 18, 2, 36, 900, "#fff"); g.restore(); }
/** triângulo de "play" desenhado: o caractere ▶ virava um emoji laranja quadrado (25/12/2026) */
function trianguloPlay(x, y, r) { g.fillStyle = "#fff"; g.lineJoin = "round"; g.beginPath(); g.moveTo(x - r * .8, y - r); g.lineTo(x + r, y); g.lineTo(x - r * .8, y + r); g.closePath(); g.fill(); }
/** telinha de saída do programa (o que o "mostrar na tela" escreve) */
function telaSaida(x, y, w, h, linhas, k, t) { g.save(); g.translate(x, y); g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(0, 0, w, h, 22); g.fill(); g.stroke();
  txt("📺 Tela do programa", 24, 34, 26, 800, "#93c5fd", "left");
  linhas.forEach((s, i) => { const kk = cl((k - i * .3) * 2); if (kk <= 0) return; g.save(); g.globalAlpha = kk; txt(s, w / 2, 100 + i * 70 - (1 - eout(kk)) * 20, 64, 900, "#fde68a"); g.restore(); });
  if (Math.floor(t * 2) % 2) { g.fillStyle = "#93c5fd"; g.fillRect(w - 46, h - 46, 18, 26); }
  g.restore(); }
