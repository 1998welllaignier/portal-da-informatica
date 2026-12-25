/* ============================================================================
   ✨ EFEITOS DE ACABAMENTO — Portal da Informática · Prof. Welington Laignier
   (06/12/2026, pedido do professor: os 12 termos de motion do reel "Como tirar a cara de IA
    das suas animações" viram peças prontas, que COMPLEMENTAM os estilos da régua; quem escolhe
    quando usar cada um é o diretor de arte, pela seção 5.7 do docs/CARDAPIO-ANIMACAO.md)

   Carregar DEPOIS do nucleo.js (usa g, W, H, cl, lerp, seg, eio, eout, ein, back, hash, rr, txt,
   NAVY, YEL, F, camAt, aplicaCam, cortinaDiagonal). Tudo é função só de t: pode ser desenhado em
   qualquer ordem, em vários processos (regra do renderizador).

   Índice (o nº é o do reel; a seção 5.7 diz QUANDO usar):
     1  easing ............ EASE, mover()
     2  motion blur ....... comRastro(), riscosVelocidade()
     3  pullback .......... pullback()  (gera os keyframes para camAt)
     4  parallax .......... camCamada()
     5  match cut ......... matchCut()
     6  track matte ....... letraJanela()
     7  wipe .............. wipe() (reta) + cortinaDiagonal() do núcleo
     8  glitch ............ glitch()  (curto e limitado de propósito)
     9  mask reveal ....... palavraMascara()
     10 split text ........ textoNaFala()  (a legenda já faz isso; esta é para títulos na cena)
     11 grain ............. grao()  (estático: não esconde congelamento do freezedetect)
     12 glow .............. brilho(), holofote()
   ============================================================================ */

/* ---------- 1. EASING: nada anda em velocidade constante ---------- */
const EASE = {
  suave: eio,                                   // começa e termina devagar (o padrão para quase tudo)
  chega: eout,                                  // entra rápido e freia (objeto que chega, câmera que pousa)
  sai: ein,                                     // arranca devagar e acelera (objeto que vai embora)
  pulinho: back,                                // passa um pouco e volta (adesivo colando, palavra)
  mola: k => k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(k * 14),   // passa, volta e acomoda (peça que "encaixa")
  antecipa: k => k < .25 ? -.12 * Math.sin(k / .25 * Math.PI / 2) : lerp(-.12, 1, eio((k - .25) / .75)),  // recua antes de ir
};
/** valor entre a e b de t0 a t0 + dur, com a suavização escolhida (nome de EASE ou função) */
function mover(t, t0, dur, a, b, tipo) { const f = typeof tipo === "function" ? tipo : (EASE[tipo] || eio); return lerp(a, b, f(seg(t, t0, t0 + dur))); }

/* ---------- 2. MOTION BLUR: o rastro que mostra a velocidade ---------- */
/** desenha o objeto nas posições de um instante atrás, cada vez mais fraco, e por cima o objeto nítido.
 *  pos(t) → [x, y] (no mundo, com a câmera já aplicada); desenha(x, y) desenha o objeto.
 *  Só aparece quando o objeto está rápido (acima de vmin px/s): parado, fica nítido. */
function comRastro(t, pos, desenha, op) {
  const o = Object.assign({ amostras: 6, janela: .07, vmin: 900, forca: .55 }, op || {});
  const [x, y] = pos(t), [xa, ya] = pos(t - .02), v = Math.hypot(x - xa, y - ya) / .02;
  if (v > o.vmin) {
    const f = cl((v - o.vmin) / o.vmin);
    for (let i = o.amostras; i >= 1; i--) { const ti = t - o.janela * i / o.amostras, [xi, yi] = pos(ti);
      g.save(); g.globalAlpha = o.forca * f * (1 - i / (o.amostras + 1)) * .5; desenha(xi, yi); g.restore(); }
  }
  desenha(x, y);
}
/** riscos de velocidade atrás de algo que corre na direção ang (rad); k 0..1 = força */
function riscosVelocidade(x, y, ang, k, t, cor) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = cor || "rgba(255,255,255,.85)"; g.lineCap = "round";
  for (let i = 0; i < 7; i++) { const yy = (hash(i) - .5) * 120, L = (120 + hash(i + 3) * 200) * k, x0 = -90 - hash(i + 9) * 80 - ((t * 900 + hash(i) * 300) % 160);
    g.globalAlpha = .25 + .5 * hash(i + 5); g.lineWidth = 4 + 6 * hash(i + 1); g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 - L, yy); g.stroke(); }
  g.restore();
}

/* ---------- 3. PULLBACK: a câmera sai do detalhe e mostra o todo ---------- */
/** keyframes para camAt: fica no detalhe até t0, recua até o "todo" em dur s (chega freando).
 *  detalhe/todo = [x, y, zoom]. Ex.: camAt(t, pullback(wt(3,"cidade"), 1.6, [800,400,2.2], [960,540,.8])) */
function pullback(t0, dur, detalhe, todo, antes) {
  const kf = [[(antes == null ? t0 - 1 : antes), ...detalhe], [t0, ...detalhe], [t0 + dur, ...todo, "out"]];
  return kf;
}

/* ---------- 4. PARALLAX: cada camada no seu ritmo ---------- */
/** aplica a câmera numa camada de profundidade p (0 = fundo parado, 1 = plano da ação, >1 = primeiro plano).
 *  [cx, cy, z] = câmera do quadro (de camAt); ref = ponto do mundo onde as camadas se alinham (o centro da cena).
 *  Uso: camCamada(cx,cy,z,t,.3,ref); fundo(); camCamada(cx,cy,z,t,1,ref); acao(); camCamada(cx,cy,z,t,1.4,ref); frente(); */
function camCamada(cx, cy, z, t, p, ref) {
  const [rx, ry] = ref || [960, 540], zp = Math.pow(z, p);   // o zoom também é mais fraco no fundo
  return aplicaCam(rx + (cx - rx) * p, ry + (cy - ry) * p, zp, t, p);
}

/* ---------- 5. MATCH CUT: a mesma forma atravessa o corte ---------- */
/** uma forma (retângulo arredondado, na TELA) que se transforma de "de" em "para" em volta do corte tc.
 *  de/para = { x, y, w, h, r, cor } (centro, tamanho, raio do canto: r = metade do menor lado vira círculo).
 *  Chame no draw das DUAS cenas (a que acaba e a que começa): o objeto real de cada cena deve coincidir
 *  com a forma no começo e no fim. dur = tempo total da passagem (padrão .5 s). */
function matchCut(t, tc, de, para, dur, conteudo) {
  const d = dur || .5, k = seg(t, tc - d / 2, tc + d / 2); if (k <= 0 || k >= 1) return;
  const e = eio(k), L = (a, b) => lerp(a, b, e), x = L(de.x, para.x), y = L(de.y, para.y), w = L(de.w, para.w), h = L(de.h, para.h), r = L(de.r, para.r);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.sin(Math.PI * k) * .15 + .85;
  g.fillStyle = e < .5 ? de.cor : para.cor; g.strokeStyle = NAVY; g.lineWidth = 6; rr(x - w / 2, y - h / 2, w, h, Math.min(r, w / 2, h / 2)); g.fill(); g.stroke();
  if (conteudo) { g.translate(x, y); conteudo(e); }
  g.restore();
}

/* ---------- 6. TRACK MATTE: a letra vira janela ---------- */
const _janela = {};
/** escreve s com letras-janela: dentro das letras aparece dentro(ctx2, w, h) (uma cena, uma foto desenhada…).
 *  Contorno azul-escuro grosso por fora para continuar legível. k 0..1 = entrada (pulinho). Só títulos curtos. */
function letraJanela(s, x, y, tam, k, dentro, t) {
  if (k <= 0) return; g.font = `900 ${tam}px ${F}`; const w = Math.ceil(g.measureText(s).width + tam * .5), h = Math.ceil(tam * 1.4);
  const key = s + "|" + tam; let J = _janela[key];
  if (!J) { J = _janela[key] = [document.createElement("canvas"), document.createElement("canvas")]; J.forEach(c3 => { c3.width = w; c3.height = h; }); }
  const [cv, cd] = J, d2 = cd.getContext("2d"); d2.setTransform(1, 0, 0, 1, 0, 0); d2.globalCompositeOperation = "source-over"; d2.clearRect(0, 0, w, h);
  d2.save(); dentro(d2, w, h, t); d2.restore();                                   // 1) o mundo de dentro, desenhado normalmente
  const c2 = cv.getContext("2d"); c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalCompositeOperation = "source-over"; c2.clearRect(0, 0, w, h);
  c2.font = `900 ${tam}px ${F}`; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillStyle = "#fff"; c2.fillText(s, w / 2, h / 2);
  c2.globalCompositeOperation = "source-in"; c2.drawImage(cd, 0, 0); c2.globalCompositeOperation = "source-over";   // 2) recortado pelas letras
  const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .12; g.strokeStyle = NAVY; g.strokeText(s, 0, 0);
  g.drawImage(cv, -w / 2, -h / 2);
  g.fillStyle = "rgba(0,0,0,0)"; g.fillText(s, 0, 0);   // tinta transparente: não aparece, mas registra o texto para o verificador (legenda, selo, bordas)
  g.restore();
}

/* ---------- 7. WIPE: uma cena varre a outra ---------- */
/** cortina reta (dir: "esq", "dir", "cima", "baixo"), com borda branca, desenhando B por cima de A. k 0..1.
 *  A diagonal continua no núcleo: cortinaDiagonal(k, desenhaB). */
function wipe(k, dir, desenhaB) {
  if (k <= 0) return; const e = eio(cl(k)); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath();
  let lx; if (dir === "dir") { lx = W * e; g.rect(0, 0, lx, H); } else if (dir === "cima") { lx = H * (1 - e); g.rect(0, lx, W, H); } else if (dir === "baixo") { lx = H * e; g.rect(0, 0, W, lx); } else { lx = W * (1 - e); g.rect(lx, 0, W, H); }
  g.clip(); desenhaB(); g.restore();
  if (k < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#fff"; if (dir === "cima" || dir === "baixo") g.fillRect(0, lx - 7, W, 14); else g.fillRect(lx - 7, 0, 14, H); g.restore(); }
}

/* ---------- 8. GLITCH: a imagem "quebra" ---------- */
let _glitchCv = null;   // criado só na primeira vez (o sons.js lê este arquivo fora do navegador)
/** quebra o quadro já desenhado (faixas deslocadas + sombra colorida), de t0 a t0 + dur.
 *  LIMITES (segurança de quem é sensível a luz piscando): dur no máximo .35 s, sem clarão, sem inverter cores,
 *  forca 0..1 (padrão .7). Chame no FIM do draw da cena (antes da legenda, que o núcleo desenha depois). */
function glitch(t, t0, dur, forca) {
  const d = Math.min(dur || .25, .35), k = seg(t, t0, t0 + d); if (k <= 0 || k >= 1) return;
  const f = (forca == null ? .7 : cl(forca)) * Math.sin(Math.PI * k), q = Math.floor(t * 30);   // muda a cada quadro, com semente
  if (!_glitchCv) { _glitchCv = document.createElement("canvas"); _glitchCv.width = W; _glitchCv.height = H; }
  const c2 = _glitchCv.getContext("2d"); c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, W, H); c2.drawImage(g.canvas, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const n = 7 + Math.floor(hash(q) * 6);
  for (let i = 0; i < n; i++) { const y = Math.floor(hash(q * 13 + i) * H), h = 8 + Math.floor(hash(q * 7 + i) * 70), dx = (hash(q * 31 + i) - .5) * 160 * f;
    g.drawImage(_glitchCv, 0, y, W, h, dx, y, W, h); }
  g.globalCompositeOperation = "lighter"; g.globalAlpha = .22 * f;
  g.filter = "hue-rotate(180deg)"; g.drawImage(_glitchCv, 10 * f, 0); g.filter = "none";
  g.restore();
}

/* ---------- 9. MASK REVEAL: a palavra sobe de trás de uma linha ---------- */
/** palavra-conceito amarela (mesmo visual de palavra()) que sobe de trás de uma linha amarela.
 *  k 0..1 = entrada; s2 (opcional) = segunda linha menor, branca, que sobe logo depois. */
function palavraMascara(s, x, y, k, tam, s2) {
  if (k <= 0) return; s = espacoLargo(s); if (s2) s2 = espacoLargo(s2); tam = tam || 110; const e = EASE.mola(cl(k * 1.15)), linha = eout(cl(k * 3));
  g.save(); g.translate(x, y);
  g.font = `900 ${tam}px ${F}`; const w = g.measureText(s).width;
  g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-w / 2 * linha - 20, tam * .62, (w + 40) * linha, 14, 7); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.rect(-w, -tam * 1.4, w * 2, tam * 2.02); g.clip();
  g.translate(0, (1 - e) * tam * 1.3); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .2; g.strokeStyle = NAVY; g.strokeText(s, 0, 0); g.fillStyle = YEL; g.fillText(s, 0, 0);
  g.restore();
  if (s2) { const k2 = eout(seg(k, .45, 1)); g.font = `800 ${Math.round(tam * .42)}px ${F}`; const w2 = Math.max(w, g.measureText(s2).width / 2 + 30); // 20/12/2026: subtítulo maior que a palavra não é mais cortado
    g.save(); g.beginPath(); g.rect(-w2, tam * .75, w2 * 2, tam * .9); g.clip(); g.translate(0, tam * 1.15 + (1 - k2) * tam * .7);
    g.font = `800 ${Math.round(tam * .42)}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = tam * .055; g.strokeStyle = NAVY; g.strokeText(s2, 0, 0); g.fillStyle = "#fff"; g.fillText(s2, 0, 0); g.restore(); }
  g.restore();
}

/* ---------- 10. SPLIT TEXT: um título que aparece palavra por palavra, no tempo da fala ---------- */
/** ps = as palavras do título, cada uma marcada pela fala: [["Entrada", wt(2,"entrada")], ["processamento", wt(2,"processamento")], …].
 *  Cada palavra entra com pulinho no segundo em que é dita. Desenha centrado em x, numa linha. */
function textoNaFala(t, ps, x, y, tam, cor) {
  tam = tam || 80; g.font = `900 ${tam}px ${F}`; const esp = g.measureText(" ").width, ws = ps.map(p => g.measureText(p[0]).width), tot = ws.reduce((a, b) => a + b, 0) + esp * (ps.length - 1);
  let xx = x - tot / 2;
  ps.forEach(([s, t0], i) => { const k = seg(t, t0 - .06, t0 + .22); if (k > 0) { const z = back(k); g.save(); g.translate(xx + ws[i] / 2, y + (1 - eout(k)) * 30); g.scale(z, z);
    g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .2; g.strokeStyle = NAVY; g.strokeText(s, 0, 0); g.fillStyle = cor || YEL; g.fillText(s, 0, 0); g.restore(); }
    xx += ws[i] + esp; });
}

/* ---------- 11. GRAIN: granulado leve, fixo (tira o "plástico" do digital) ---------- */
let _grao = null;
/** granulado fixo na tela. ESTÁTICO de propósito: granulado que muda a cada quadro esconderia um congelamento
 *  de verdade no freezedetect (regra "nada congela"). forca padrão .05 (bem sutil; não passar de .08).
 *  Para o vídeo todo: window.VIDEO.grao = .05 (o núcleo chama sozinho, antes do selo e da legenda). */
function grao(forca) {
  if (!_grao) { _grao = document.createElement("canvas"); _grao.width = 384; _grao.height = 384; const c2 = _grao.getContext("2d"), im = c2.createImageData(384, 384);
    for (let i = 0; i < 384 * 384; i++) { const v = Math.floor(hash(i * .731 + 17) * 255); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } c2.putImageData(im, 0, 0); }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = cl(forca == null ? .05 : forca, 0, .08); g.globalCompositeOperation = "overlay";
  g.fillStyle = g.createPattern(_grao, "repeat"); g.fillRect(0, 0, W, H); g.restore();
}

/* ---------- 12. GLOW: o brilho mostra onde olhar ---------- */
/** halo macio atrás do que importa (desenhe ANTES do objeto). k 0..1 = intensidade; pulsa de leve. */
function brilho(x, y, r, k, t, cor) {
  if (k <= 0) return; const p = 1 + .06 * Math.sin((t || 0) * 4), c = cor || "253,224,71";
  const rg = g.createRadialGradient(x, y, 0, x, y, r * p); rg.addColorStop(0, `rgba(${c},${.55 * k})`); rg.addColorStop(.45, `rgba(${c},${.22 * k})`); rg.addColorStop(1, `rgba(${c},0)`);
  g.save(); g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * p, 0, 7); g.fill(); g.restore();
}
/** holofote: escurece a tela em volta de um ponto (na TELA) para o olho ir direto nele. k 0..1. Não escurece a
 *  legenda nem o selo (o núcleo os desenha depois). Escurece no máximo 55%. */
function holofote(x, y, r, k) {
  if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const rg = g.createRadialGradient(x, y, r * .7, x, y, r * 1.6);
  rg.addColorStop(0, "rgba(8,12,28,0)"); rg.addColorStop(1, `rgba(8,12,28,${.55 * eio(cl(k))})`); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore();
}

/* ---------- 13. TRANSIÇÕES ENTRE CENAS (20/12/2026, regra 33: nada de corte seco sem motivo) ----------
   comTransicoes(CENAS, { 2: "iris", 5: "cortina", 9: "wipe" }) — chame ANTES do iniciarVideo(CENAS).
   Na entrada da cena k, a cena anterior continua viva por baixo e a nova entra por cima, em rodízio
   (nunca o mesmo tipo duas vezes seguidas): "cortina" (diagonal), "iris" (círculo abrindo), "wipe" (varre da
   esquerda), "wipe-cima" (sobe). dur = duração em segundos (padrão 0,6). */
function comTransicoes(C, mapa, dur) {
  dur = dur || .6;
  Object.keys(mapa).forEach(ks => { const k = +ks, tipo = mapa[ks], orig = C[k].draw;
    C[k].draw = function (t) {
      const t0 = INI[k]; if (t >= t0 + dur || !C[k - 1]) return orig.call(this, t);
      const kk = seg(t, t0, t0 + dur); C[k - 1].draw(t); g.setTransform(1, 0, 0, 1, 0, 0);
      const B = () => orig.call(this, t);
      if (tipo === "iris") iris(kk, 960, 480, B); else if (tipo === "cortina") cortinaDiagonal(kk, B); else wipe(kk, tipo === "wipe-cima" ? "cima" : "dir", B);
    }; });
}

/* ---------- 🎉 FINAL ANIMADO (24/12/2026, pedido do professor: "o final está muito seco… algo mais animador") ----------
   Peças do cartão final que entram DEPOIS da última fala (VIDEO.final = segundos a mais, a voz não muda).
   Use junto com o som "fecho" (o arpejo da vinheta "O circuito"), para o vídeo abrir e fechar com a mesma marca. */
/** setinha do mouse desenhada (nunca a mão com um dedo em pé) */
function cursorSeta(x, y, s, aperta) { g.save(); g.translate(x, y); g.scale(s * (1 - .12 * (aperta || 0)), s * (1 - .12 * (aperta || 0)));
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 62); g.lineTo(16, 48); g.lineTo(28, 74); g.lineTo(40, 68); g.lineTo(28, 43); g.lineTo(48, 42); g.closePath(); g.fill(); g.stroke(); g.restore(); }
/** estrelinhas que estouram de um ponto (clique, toca-aqui); t0 = instante do estouro */
function estouro(x, y, t, t0, cor) { const d = t - t0; if (d < 0 || d > .8) return; const k = d / .8; g.save(); g.globalAlpha *= 1 - k;
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r1 = 30 + 140 * eout(k), r0 = 20 + 90 * eout(k); g.strokeStyle = i % 2 ? (cor || YEL) : "#fff"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); }
  g.restore(); }
/** o botão da missão no portal: aparece (k), pulsa e é clicado pela setinha em tClique (estoura e some depois) */
function botaoMissao(texto, x, y, k, t, tClique, cor) {
  if (k <= 0) return; const ap = seg(t, tClique - .05, tClique + .08) * (1 - seg(t, tClique + .12, tClique + .3)), some = seg(t, tClique + .35, tClique + .6);
  if (some >= 1) return; const z = back(cl(k)) * (1 + .05 * Math.sin(t * 7) * (t < tClique ? 1 : 0)) * (1 - .1 * ap) * (1 + .4 * some);
  g.save(); g.globalAlpha *= 1 - some; g.translate(x, y); g.scale(z, z); g.font = `900 64px ${F}`; const w = g.measureText(texto).width + 150;
  if (t > tClique - .6) brilho(0, 0, w * .7, .8, t);
  g.fillStyle = "#0f172a"; rr(-w / 2 + 8, -52 + 12, w, 104, 52); g.fill();
  g.fillStyle = cor || "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-w / 2, -52 + 8 * ap, w, 104, 52); g.fill(); g.stroke();
  { const yy = 2 + 8 * ap, xx = -w / 2 + 62; g.fillStyle = "#fff"; g.beginPath(); g.moveTo(xx - 18, yy - 25); g.lineTo(xx + 24, yy); g.lineTo(xx - 18, yy + 25); g.closePath(); g.fill(); } txt(texto, 32, 4 + 8 * ap, 64, 900, "#fff"); g.restore();
  /* a setinha chega por baixo, à direita, e clica */
  const ch = seg(t, tClique - .7, tClique - .1); if (ch > 0 && some < .5) cursorSeta(lerp(x + 520, x + 90, eout(ch)), lerp(y + 300, y + 10, eout(ch)), 1.2, ap);
  estouro(x, y, t, tClique);
}
