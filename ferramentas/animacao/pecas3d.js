/* 🧊 pecas3d.js — peças em 3D "no nosso estilo" (contorno azul-escuro, cor chapada, borda de adesivo), já gravadas em várias posições.
 * Regra do professor (25/12/2026): 3D SÓ nas cenas com OBJETO para mostrar (peças, aparelhos, instrumentos); o resto segue em 2D.
 * No index.html, DEPOIS do nucleo.js e ANTES do cenas.js:
 *   <script src="../../pecas3d.js"></script>
 *   <script src="../../pecas3d/teclado.js"></script>      (só as peças que o vídeo usa)
 * Na cena:  peca3d("teclado", Math.sin(t * 1.5) * 24, 960, 540, .8)      → o ângulo em graus faz a peça girar
 * O vídeo só começa a gravar (window.__ready) quando todas as peças carregaram, e peça que falta dá erro (o verificador reprova). Como criar peça nova: pecas3d/gerador/LEIA-ME.md */
window.PECAS3D = window.PECAS3D || {};
const pecas3dProntas = typeof Image === "undefined" ? null : new Promise(ok => document.readyState === "complete" ? ok() : window.addEventListener("load", ok)).then(() => Promise.all(Object.entries(PECAS3D).map(async ([nome, p]) => {
  p.im = await Promise.all(p.q.map(u => { const im = new Image(); im.src = u; return im.decode().then(() => im); }));
}))).then(() => { window.__pecas3dOk = true; }).catch(e => { console.error("PEÇA 3D NÃO CARREGOU: o vídeo sairia errado", e); });
if (pecas3dProntas) { let pronto = false; Object.defineProperty(window, "__ready", { configurable: true, get: () => pronto && !!window.__pecas3dOk, set: v => { pronto = v; } }); }
/** desenha a peça no ângulo ang (graus; passa do limite, fica no limite), com o CENTRO da figura em x, y. s = escala; rot = inclinação (rad); sx, sy = esticar/amassar */
function peca3d(nome, ang, x, y, s, rot, sx, sy) {
  const p = PECAS3D[nome]; if (!p || !p.im) { if (window.__pecas3dOk) throw new Error(`peça 3D "${nome}" não está no index.html`); return; } // com erro, o verificador reprova
  const i = p.passo ? Math.round(cl((ang - p.a0) / p.passo, 0, p.im.length - 1)) : 0;
  g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s * (sx || 1), s * (sy || 1)); g.drawImage(p.im[i], -p.w / 2, -p.h / 2); g.restore();
}
/** sombra oval no chão, embaixo da peça (w = meia largura; k = força, 0 a 1) */
function sombra3d(x, y, w, k) { g.save(); g.globalAlpha *= .28 * k; g.fillStyle = "#1a0f2e"; g.beginPath(); g.ellipse(x, y, w, w * .16, 0, 0, 7); g.fill(); g.restore(); }
