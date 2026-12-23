/* 🎞️ VINHETAS NOVAS — peça comum, carregada DEPOIS do cenas.js da vinheta.
   Liga o vídeo e troca o renderAt do núcleo: a vinheta não tem legenda, nem etapa, nem o selo do canto
   (o nome do professor aparece grande, dentro da própria vinheta). */
const VN = window.VINHETA;
/** tamanho de fonte para o texto s caber em larguraMax (começa em tam e só diminui) */
function cabe(s, peso, tam, larguraMax) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(espacoLargo(s)).width + tam * .2; /* mede como será desenhado (espaço largo + contorno) */ return w > larguraMax ? Math.floor(tam * larguraMax / w) : tam; }
/** título com contorno grosso (amarelo com borda azul-marinho, o padrão dos vídeos); quebra em 2 linhas se for longo */
function tituloGrande(s, x, y, tam, larguraMax, cor, borda) {
  const pal = s.split(" "); let linhas = [s];
  if (pal.length > 2 && cabe(s, 900, tam, larguraMax) < tam * .72) { // longo: duas linhas equilibradas
    let melhor = null; for (let i = 1; i < pal.length; i++) { const a = pal.slice(0, i).join(" "), b = pal.slice(i).join(" "); g.font = `900 ${tam}px ${F}`; const d = Math.max(g.measureText(espacoLargo(a)).width, g.measureText(espacoLargo(b)).width); if (!melhor || d < melhor[0]) melhor = [d, [a, b]]; }
    linhas = melhor[1]; }
  const tt2 = Math.min(...linhas.map(l => cabe(l, 900, tam, larguraMax))), dy = tt2 * 1.08;
  linhas.forEach((l, i) => { const yy = y + (i - (linhas.length - 1) / 2) * dy; g.save(); g.font = `900 ${tt2}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
    g.lineWidth = tt2 * .2; g.strokeStyle = borda || NAVY; g.strokeText(espacoLargo(l), x, yy); g.fillStyle = cor || YEL; g.fillText(espacoLargo(l), x, yy); g.restore(); });
  return { linhas, tam: tt2 };
}
iniciarVideo(CENAS);
window.renderAt = async t => {
  t = Math.min(t, FIM - .001); window.__txt = []; window.__modo = "cena";
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]); g.globalCompositeOperation = "source-over"; g.filter = "none";
  CENAS[0].draw(t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]); g.globalCompositeOperation = "source-over"; g.filter = "none";
  if (VID.grao && typeof grao === "function") grao(VID.grao);
};
