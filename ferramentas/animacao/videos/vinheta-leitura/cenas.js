/* ============================================================================
   📖 Vinhetinha "Leitura guiada" (12 s) — estilo do vídeo dos efeitos (escolha do professor, 06/12/2026)
   MUNDO: a Arena Céu com um livro gigante flutuando; a turma de avatares lê junto; a roleta decide quem começa.
   MAPA (régua 3 + 5.7, decidido pelo Claude):
   0 · "Hora da leitura guiada!"  T1 abertura · livro abre com mola, mask reveal no título, parallax nas nuvens, glow
   1 · "Todos leem o mesmo trecho."  T4 lugar · pullback da linha destacada para a arena inteira (todos olhando a mesma página)
   2 · "A roleta sorteia quem lê… e depois tem pergunta: prestem atenção!"  T5 lista · 3 cartões-adesivo na fala,
       glow no cartão falado, holofote no "prestem atenção", o Cronobô aponta
   3 · "Quem será o primeiro?"  T17 pergunta · match cut (a roleta do cartão vai para o centro), roleta gira e freia
       com motion blur, sem nomes (só "?", pedido do professor 07/12) e sem parar (o sorteio de verdade é o do portal, logo depois)
   ============================================================================ */
const CENAS = [];
const LIVRO = { x: 960, y: 330 };
const turmaSemNomes = t => [[620, 650], [760, 700], [900, 640], [1040, 700], [1180, 650], [1320, 690], [700, 600], [1250, 600]].forEach(([x, y], i) => avatar(x, y, 42, CORES[i], null, t, i));   // a turma, sem nomes (07/12/2026)
function livro(x, y, s, ab, t, destaque) {   // livro aberto (ab 0..1), com as linhas do texto; destaque = linha que brilha (0..1)
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = "round";
  g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.ellipse(0, 250, 420 * ab + 60, 40, 0, 0, 7); g.fill();
  g.fillStyle = "#7c2d12"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(-440 * ab - 20, -190, 880 * ab + 40, 400, 26); g.fill(); g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = "#fffbeb"; g.beginPath(); g.moveTo(0, -170); g.quadraticCurveTo(sd * 220 * ab, -200, sd * 420 * ab, -175); g.lineTo(sd * 420 * ab, 185); g.quadraticCurveTo(sd * 220 * ab, 160, 0, 190); g.closePath(); g.fill(); g.lineWidth = 5; g.stroke(); }
  if (ab > .6) { g.globalAlpha = seg(ab, .6, 1);
    for (let i = 0; i < 8; i++) for (const sd of [-1, 1]) { const yy = -120 + i * 36, x0 = sd < 0 ? -380 : 40, w = 340 - (i % 3) * 40;
      const alvo = sd < 0 && i === 3; if (alvo && destaque > 0) { g.fillStyle = `rgba(253,224,71,${.85 * destaque})`; rr(x0 - 10, yy - 14, w + 20, 28, 10); g.fill(); }
      g.fillStyle = alvo && destaque > 0 ? NAVY : "#cbd5e1"; rr(x0, yy - 6, w, 12, 6); g.fill(); }
    g.globalAlpha = 1; }
  g.restore();
}
function mundo(t, cam) {
  ceu(); camCamada(cam[0], cam[1], cam[2], t, .25); sol(1560, 170, t); nuvens(t, 10, 60, 360, 22);
  camCamada(cam[0], cam[1], cam[2], t, 1);
}

/* ============ 0 · HORA DA LEITURA GUIADA ============ */
CENAS[0] = { chip: "",
  sons() { return [[.02, "whoosh"], [.3, "pop"], [wt(0, "guiada"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, 1.1], [FIMC[0], 960, 520, 1.25, "out"]]); mundo(t, cam);
    const ab = EASE.mola(seg(t, .1, .9)); brilho(LIVRO.x, LIVRO.y + 60, 520, ab, t); livro(LIVRO.x, LIVRO.y + 120, .9, Math.max(.06, ab), t, 0);
    g.setTransform(1, 0, 0, 1, 0, 0);
    palavraMascara("LEITURA GUIADA", 960, 820, seg(t, 0, .7), 112);
  } };

/* ============ 1 · TODOS LEEM O MESMO TRECHO (pullback) ============ */
CENAS[1] = { chip: "",
  sons() { return [[wt(1, "Todos") - .1, "voa"], [wt(1, "trecho"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, pullback(wt(1, "Todos") - .05, 1.5, [802, 291, 2.3], [960, 560, 1], INI[1]));
    mundo(t, cam); arena(t, false);
    const dst = seg(t, wt(1, "mesmo") - .2, wt(1, "trecho") + .1);
    brilho(LIVRO.x, LIVRO.y, 420, .8, t); livro(LIVRO.x, 300, .75, 1, t, Math.max(.35, dst));
    turmaSemNomes(t);
    g.setTransform(1, 0, 0, 1, 0, 0);
    cartao(960, 860 - 40, 760, 120, "#1d4ed8", "1 · Todos leem o mesmo trecho", "", seg(t, wt(1, "mesmo") - .15, wt(1, "mesmo") + .25), t, -.01);
  } };

/* ============ 2 · OS COMBINADOS (roleta · pergunta · atenção) ============ */
const CART = [[560, 520, "#1d4ed8", "1 · Todos leem", "o mesmo trecho"], [1040, 520, "#16a34a", "2 · A roleta", "sorteia quem lê"], [1520, 520, "#7c3aed", "3 · Tem pergunta", "prestem atenção!"]];
const angRoleta = q => q < 8.0 ? (q - 3.66) * 2.2 : (8.0 - 3.66) * 2.2 + 26 * EASE.chega(seg(q, 8.0, 11.9));   // freia, mas não para
/** clack-clack da roleta: um clique cada vez que uma fatia passa pelo ponteiro (vai ficando mais espaçado quando ela freia) */
function cliques(t0, t1) { const out = []; let ult = Math.floor(angRoleta(t0) / (Math.PI / 4)), tl = -1;
  for (let q = t0; q < t1; q += .004) { const f = Math.floor(angRoleta(q) / (Math.PI / 4)); if (f !== ult) { ult = f; if (q - tl >= .055) { out.push([q, "click"]); tl = q; } } }
  return out; }
function cartaoCombinado(i, t, k, luz) {
  const [x, y, cor, tit, sub] = CART[i]; if (k <= 0) return;
  brilho(x, y - 20, 300, luz * k, t);
  adesivo(fora => { rr(-240, -230, 480, 460, 40); if (fora) return g.stroke(); g.fillStyle = cor; g.fill(); g.fillStyle = "rgba(255,255,255,.14)"; rr(-226, -216, 452, 160, 30); g.fill();
    txt(tit, 0, 150, 42, 900, "#fff"); txt(sub, 0, 200, 32, 700, "#fef3c7");
    if (i === 0) { g.save(); g.scale(.36, .36); livro(0, -120, 1, 1, t, 1); g.restore(); }
    if (i === 2) { txt("❓", 0, -60, 150, 400, "#fff"); } }, x, y, .92, (i - 1) * .03, k);
}
CENAS[2] = { chip: "",
  sons() { return [[wt(2, "roleta"), "pop"], [wt(2, "sorteia"), "whoosh"], [wt(2, "pergunta"), "pop"], [wt(2, "prestem"), "alerta"]].concat(cliques(wt(2, "roleta") + .2, FIMC[2])); },
  draw(t) {
    const cam = [960, 540, 1]; mundo(t, cam); arena(t, false); turmaSemNomes(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "rgba(15,23,42,.35)"; g.fillRect(0, 0, W, H);
    const atual = t < wt(2, "e") ? 1 : 2, luz = i => i === atual ? 1 : .25;
    cartaoCombinado(0, t, 1, luz(0)); cartaoCombinado(1, t, seg(t, wt(2, "roleta") - .1, wt(2, "roleta") + .3), luz(1)); cartaoCombinado(2, t, seg(t, wt(2, "pergunta") - .15, wt(2, "pergunta") + .25), luz(2));
    if (t > wt(2, "roleta") - .1) { const k = EASE.pulinho(seg(t, wt(2, "roleta") - .1, wt(2, "roleta") + .3)); g.save(); g.translate(1040, 430); g.scale(k, k); roleta(0, 0, 120, angRoleta(t), t, true, true); g.restore(); }
    holofote(1520, 470, 300, seg(t, wt(2, "prestem") - .2, wt(2, "prestem") + .3) * .9);
    const xc = mover(t, wt(2, "pergunta"), .6, -300, 150, "chega");
    cronobo(xc, 900, .8, t, { olhos: "normal", pecas: 8, bracoD: t > wt(2, "prestem") ? -1.9 + Math.sin(t * 6) * .1 : -.3 });
  } };

/* ============ 3 · QUEM SERÁ O PRIMEIRO? (match cut + roleta freando) ============ */
CENAS[3] = { chip: "",
  sons() { return [[INI[3] + .05, "whoosh"], [wt(3, "primeiro"), "misterio"]].concat(cliques(INI[3], FIMC[3] - .05)); },
  draw(t) {
    const cam = [960, 540, 1]; mundo(t, cam); arena(t, false); turmaSemNomes(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "rgba(15,23,42,.35)"; g.fillRect(0, 0, W, H);
    const mc = EASE.suave(seg(t, INI[3], INI[3] + .6)), x = lerp(1040, 960, mc), y = lerp(430, 560, mc), r = lerp(120, 300, mc);
    if (mc < 1) { g.save(); g.globalAlpha = 1 - mc; cartaoCombinado(0, t, 1, .25); cartaoCombinado(2, t, 1, .25); g.restore(); }
    brilho(x, y, r + 140, .5 + .5 * mc, t);
    const vel = Math.abs(angRoleta(t) - angRoleta(t - .03)) / .03;
    if (vel > 5) for (let k = 3; k >= 1; k--) { g.save(); g.globalAlpha = .15 * (4 - k) / 3; roleta(x, y, r, angRoleta(t - k * .03), t, true, true); g.restore(); }   // motion blur
    roleta(x, y, r, angRoleta(t), t, true, true);
    cronobo(1690, 930, .9, t, { olhos: "normal", pecas: 8, bracoD: -2.9 + Math.sin(t * 4) * .1, bracoE: .3 });
    balao("Hmm…", 1660, 470, seg(t, wt(3, "primeiro"), wt(3, "primeiro") + .35), -1);
    palavraMascara("QUEM SERÁ O PRIMEIRO?", 860, 150, seg(t, wt(3, "Quem") - .1, wt(3, "Quem") + .6), 76);
    clarao(t, 12.0, .5, "#fff");
  } };

iniciarVideo(CENAS);
