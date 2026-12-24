/* ============================================================================
   6º ano · Missão 4 · PASTAS E ARQUIVOS: O TRABALHO PERDIDO NA BAGUNÇA! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: o Dia da Mudança. A área de trabalho do Cauã é um quarto em dia de mudança, tudo jogado;
   cada arquivo é um objeto com uma etiqueta "nome.extensão", cada pasta é uma caixa de mudança que cabe dentro
   de outra caixa, e o caminho é a sequência de etiquetas das caixas. No fim, o caminhão da mudança parte.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
/* Lara e Cauã: os personagens fixos do 6º, definidos na biblioteca (mundo-tv.js) */
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const caua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
/** texto do mundo que some sozinho quando a câmera o leva para baixo do selo, da etapa ou da legenda */
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(",");
function placa(s, x, y, k, cor, tam, corT) { pilula(s, x, y, k, cor || "#fff", tam || 40, corT || NAVY); }
const PAPELAO = "#d9a066", PAPELAO2 = "#b97a3e";

/* ---------------- o quarto da mudança ---------------- */
function quarto(t, cam, arrumado) {
  fundoCor("#fde7c7", "#fbd5a5");
  camCamada(cam[0], cam[1], cam[2], t, .45);
  g.fillStyle = "#fff4e0"; g.fillRect(-1400, 0, 4800, 800);
  /* a janela com o céu e o caminhão lá fora */
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1420, 220, 340, 250, 16); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(1500 + Math.sin(t * .3) * 20, 290, 28, 0, 7); g.arc(1535 + Math.sin(t * .3) * 20, 280, 34, 0, 7); g.fill();
  g.beginPath(); g.moveTo(1590, 220); g.lineTo(1590, 470); g.moveTo(1420, 345); g.lineTo(1760, 345); g.stroke();
  /* o relógio da parede */
  g.fillStyle = "#fff"; g.beginPath(); g.arc(300, 330, 70, 0, 7); g.fill(); g.stroke(); g.save(); g.translate(300, 330); g.rotate(t * 2); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -50); g.stroke(); g.restore(); g.save(); g.translate(300, 330); g.rotate(t * .17); g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(34, 0); g.stroke(); g.restore();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#c08457"; g.fillRect(-2000, 800, 6000, 1400); g.fillStyle = "#a16a3d"; g.fillRect(-2000, 796, 6000, 10);
  g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 3; for (let x = -1800; x < 3800; x += 200) { g.beginPath(); g.moveTo(x, 806); g.lineTo(x - 140, 1100); g.stroke(); }
}
/** caixa de mudança (a pasta): tampa com abas que abrem (aberta 0..1) e etiqueta escrita */
function caixa(x, y, s, etq, aberta, cor) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = cor || PAPELAO; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-150, -110, 300, 220, 10); g.fill(); g.stroke();
  g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -110); g.lineTo(0, -40); g.stroke();
  const a = (aberta || 0) * 2.1; g.lineWidth = 6; g.strokeStyle = NAVY;
  for (const lado of [-1, 1]) { g.save(); g.translate(lado * 150, -110); g.rotate(lado * a); g.fillStyle = PAPELAO2; g.beginPath(); g.moveTo(0, 0); g.lineTo(-lado * 150, 0); g.lineTo(-lado * 150, -18); g.lineTo(0, -18); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  if (etq) { g.fillStyle = "#fff"; g.lineWidth = 4; rr(-112, -6, 224, 70, 10); g.fill(); g.stroke(); txtFit(etq, 0, 29, 200, 34, 900, NAVY); }
  g.restore();
}
/** etiqueta de arquivo "nome.ext" com furinho e barbante */
function etiquetaArq(nome, ext, x, y, s, k, rot, luzExt) {
  if (k <= 0) return; adesivo(fora => { g.font = `900 40px ${F}`; const w1 = g.measureText(nome).width, w2 = g.measureText(ext).width, W2 = w1 + w2 + 110; rr(-W2 / 2, -40, W2, 80, 16); if (fora) return g.stroke();
    g.fillStyle = "#fffbeb"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(-W2 / 2 + 26, 0, 9, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-W2 / 2 + 18, -6); g.quadraticCurveTo(-W2 / 2 - 10, -30, -W2 / 2 - 24, -14); g.stroke();
    if (luzExt > 0) { g.fillStyle = `rgba(253,224,71,${luzExt})`; rr(-W2 / 2 + 50 + w1 - 6, -30, w2 + 12, 60, 10); g.fill(); }
    txt(nome, -W2 / 2 + 50, 2, 40, 900, NAVY, "left"); txt(ext, -W2 / 2 + 50 + w1, 2, 40, 900, "#c2410c", "left"); }, x, y, s, rot || 0, k); }
/** objeto-arquivo desenhado (o que está "dentro" de cada tipo) */
function objArq(tipo, x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 6;
  if (tipo === "texto") { g.fillStyle = "#fff"; rr(-60, -80, 120, 160, 10); g.fill(); g.stroke(); g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-40, -50 + i * 26); g.lineTo(i === 4 ? 10 : 40, -50 + i * 26); g.stroke(); } }
  else if (tipo === "foto") { g.fillStyle = "#fff"; rr(-80, -64, 160, 128, 8); g.fill(); g.stroke(); g.fillStyle = "#7dd3fc"; g.fillRect(-68, -52, 136, 104); g.fillStyle = "#16a34a"; g.beginPath(); g.moveTo(-68, 52); g.lineTo(-10, -10); g.lineTo(40, 52); g.fill(); g.fillStyle = "#facc15"; g.beginPath(); g.arc(38, -24, 16, 0, 7); g.fill(); }
  else if (tipo === "musica") { g.fillStyle = "#7c3aed"; g.beginPath(); g.ellipse(-30, 50, 30, 22, -.4, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(50, 30, 30, 22, -.4, 0, 7); g.fill(); g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(-4, 44); g.lineTo(-4, -70); g.lineTo(76, -90); g.lineTo(76, 24); g.stroke(); }
  else if (tipo === "video") { g.fillStyle = "#1e293b"; rr(-80, -50, 160, 110, 10); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-14, -18); g.lineTo(26, 5); g.lineTo(-14, 28); g.closePath(); g.fill(); g.fillStyle = "#fde047"; for (let i = 0; i < 4; i++) g.fillRect(-72 + i * 40, -70, 26, 16); }
  else if (tipo === "pdf") { g.fillStyle = "#fff"; rr(-60, -80, 120, 160, 10); g.fill(); g.stroke(); g.fillStyle = "#dc2626"; rr(-50, 20, 100, 44, 8); g.fill(); txt("PDF", 0, 43, 30, 900, "#fff"); }
  g.restore();
}
/** monitor do Cauã com a área de trabalho (dentro) */
function monitor(x, y, w, h, dentro) { g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 8; rr(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 24); g.fill(); g.stroke(); g.fillStyle = "#334155"; g.fillRect(x - 36, y + h / 2 + 22, 72, 60); rr(x - 150, y + h / 2 + 80, 300, 26, 13); g.fill();
  g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); dentro(); g.restore(); }
function iconeArq(nome, x, y, s, cor, k, luz) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * back(cl(k)), s * back(cl(k))); if (luz > 0) brilho(0, -10, 80, luz, null); g.fillStyle = cor || "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-34, -56, 68, 84, 8); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.fillRect(-22, -38, 44, 6); g.fillRect(-22, -24, 44, 6); g.fillRect(-22, -10, 30, 6); txtFit(nome, 0, 52, 130, 22, 800, "#fff"); g.restore(); }
/** pasta amarela do Explorador (ícone) */
function pastaAmarela(x, y, s, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * back(cl(k)), s * back(cl(k))); g.fillStyle = "#f59e0b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-70, -50, 60, 24, 6); g.fill(); g.stroke(); g.fillStyle = "#fbbf24"; rr(-70, -36, 140, 92, 10); g.fill(); g.stroke(); g.restore(); }
/** janela do sistema (Explorador, Salvar como): barra de título e corpo */
function janela(x, y, w, h, titulo, k, dentro) { if (k <= 0) return; adesivo(fora => { rr(-w / 2, -h / 2, w, h, 16); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.fillStyle = "#e2e8f0"; rr(-w / 2, -h / 2, w, 60, [16, 16, 0, 0]); g.fill(); g.beginPath(); g.moveTo(-w / 2, -h / 2 + 60); g.lineTo(w / 2, -h / 2 + 60); g.stroke(); txt(titulo, -w / 2 + 24, -h / 2 + 31, 28, 900, NAVY, "left");
  /* botões de janela do Windows, à direita: minimizar, maximizar, fechar */ g.lineWidth = 4; g.strokeStyle = NAVY; const bx = w / 2 - 150; g.beginPath(); g.moveTo(bx - 12, -h / 2 + 32); g.lineTo(bx + 12, -h / 2 + 32); g.stroke(); g.strokeRect(bx + 44, -h / 2 + 20, 24, 22); g.beginPath(); g.moveTo(bx + 100, -h / 2 + 20); g.lineTo(bx + 122, -h / 2 + 42); g.moveTo(bx + 122, -h / 2 + 20); g.lineTo(bx + 100, -h / 2 + 42); g.stroke(); dentro(); }, x, y, 1, 0, k); }
function setaMouse(x, y, s, ap) { cursorSeta(x, y, s, ap); }
/** tecla grande */
function tecla(rot, x, y, w, k, aperta) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y + 14 * (aperta || 0)); g.scale(z, z); g.fillStyle = "#94a3b8"; rr(-w / 2, -60 + 14, w, 120, 20); g.fill(); g.fillStyle = "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-w / 2, -60 - 14 * (1 - (aperta || 0)) + 14 * (aperta || 0) * 0, w, 120, 20); g.fill(); g.stroke(); txt(rot, 0, -2 - 14 * (1 - (aperta || 0)), 56, 900, NAVY); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "pop"], [.9, "pop"], [wt(0, "arquivos") - .1, "ding"], [wt(0, "bagunca") - .1, "misterio"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 600, .82], [FIMC[0], 960, 560, .9, "out"]]);
    quarto(t, cam);
    [[420, 760, "ESCOLA"], [960, 780, "FOTOS"], [1500, 760, "MÚSICAS"]].forEach(([x, y, e], i) => caixa(x, y, .7, e, .25 + .2 * Math.sin(t * 2 + i), i % 2 ? "#e0b07a" : PAPELAO));
    tela();
    palavra("PASTAS E", 960, 170, seg(t, .1, .5), 96);
    letraJanela("ARQUIVOS", 960, 340, 200, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fff4e0"); gr.addColorStop(1, "#fbd5a5"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { const px = ((i * .14 + tt * .08) % 1.2 - .1) * w; c2.fillStyle = i % 2 ? "#d9a066" : "#b97a3e"; c2.fillRect(px, h * .45, h * .3, h * .3); c2.fillStyle = "#fff"; c2.fillRect(px + h * .05, h * .55, h * .2, h * .08); } }, t);
    palavraMascara("O TRABALHO PERDIDO NA BAGUNÇA!", 960, 520, seg(t, wt(0, "trabalho") - .2, wt(0, "trabalho") + .5), 58);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 790, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 834, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — CADÊ O TRABALHO? ================= */
CENAS[1] = { chip: "CADÊ O TRABALHO?",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "hoje"), "tique"], [wt(1, "jogado"), "pop"], [wt(1, "tres"), "click"], [wt(1, "foto"), "foto"], [wt(1, "quatro"), "click"], [wt(1, "musica"), "som"], [wt(1, "Cade"), "alerta"]]; },
  draw(t) {
    const tHo = wt(1, "hoje"), tQu = wt(1, "quarto"), tJo = wt(1, "jogado"), tTr = wt(1, "tres"), tFo = wt(1, "foto"), tQ4 = wt(1, "quatro"), tMu = wt(1, "musica"), tCa = wt(1, "Cade");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tTr - .4, 1150, 470, 1.25], [tCa - .5, 1150, 470, 1.25], [tCa - .1, 520, 640, 2.3], [FIMC[1], 520, 640, 2.35]]);
    quarto(t, cam);
    monitor(1150, 430, 900, 500, () => { g.fillStyle = "#2563eb"; g.fillRect(700, 180, 900, 500); for (let i = 0; i < 12; i++) { g.save(); g.translate(770 + (i % 6) * 150 + (hash(i) - .5) * 70, 270 + Math.floor(i / 6) * 180 + (hash(i + 9) - .5) * 90); g.rotate((hash(i + 3) - .5) * .6); iconeArq("sem título " + (i + 1), 0, 0, .9, "#fff", seg(t, INI[1] + .2 + i * .06, INI[1] + .5 + i * .06), (i === 2 && pisca(t, tTr, tQ4)) || (i === 3 && pisca(t, tQ4, tCa)) ? 1 : 0); g.restore(); }
      const kF = surge(t, tFo, tQ4); if (kF > 0) { g.save(); g.globalAlpha *= kF; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(900, 260, 500, 360, 14); g.fill(); g.stroke(); objArq("foto", 1150, 440, 1.8, t); g.restore(); }
      const kM = surge(t, tMu, tCa + .4); if (kM > 0) { g.save(); g.globalAlpha *= kM; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(900, 260, 500, 360, 14); g.fill(); g.stroke(); objArq("musica", 1150, 440, 1.3 + .08 * Math.sin(t * 8), t); g.restore(); } });
    caua(520, 880, .62, [[INI[1], "foco"], [tTr - .05, "curiosa"], [tFo, "confusa"], [tMu, "preocupada"], [tCa - .05, "assustada"]], t);
    tela();
    pilula("entrega: HOJE", 960, 170, seg(t, tHo - .1, tHo + .3) * (1 - seg(t, tTr - .6, tTr - .3)), YEL, 40);
  } };

/* ================= cena 2 — ARQUIVO E PASTA ================= */
CENAS[2] = { chip: "ARQUIVO E PASTA",
  sons() { return [[wt(2, "Lara"), "pop"], [wt(2, "arrumar"), "whoosh"], [wt(2, "arquivo"), "ding"], [wt(2, "texto"), "pop"], [wt(2, "foto"), "pop"], [wt(2, "musica"), "pop"], [wt(2, "video"), "pop"], [wt(2, "pasta"), "ding"], [wt(2, "Dentro"), "carimbo"]]; },
  draw(t) {
    const tLa = wt(2, "Lara"), tAr = wt(2, "arrumar"), tAq = wt(2, "arquivo"), tTx = wt(2, "texto"), tFo = wt(2, "foto"), tMu = wt(2, "musica"), tVi = wt(2, "video"), tPa = wt(2, "pasta"), tOr = wt(2, "organiza"), tDe = wt(2, "Dentro");
    const mergulho = seg(t, tAr, tAr + .8);
    const cam = camAt(t, [[INI[2], 520, 640, 2.35], [tLa - .2, 900, 540, 1], [tAr, 1150, 430, 1.1], [tAr + .7, 1150, 430, 4], [tAr + .71, 960, 540, 1], [FIMC[2], 960, 540, 1.02]]);
    if (t < tAr + .7) { quarto(t, cam); monitor(1150, 430, 900, 500, () => { g.fillStyle = "#2563eb"; g.fillRect(700, 180, 900, 500); for (let i = 0; i < 12; i++) iconeArq("sem título " + (i + 1), 770 + (i % 6) * 150, 270 + Math.floor(i / 6) * 180, .9, "#fff", 1, 0); });
      caua(520, 880, .62, [[INI[2], "assustada"], [tLa, "curiosa"]], t); const kl = seg(t, tLa - .5, tLa + .2); lara(lerp(-120, 300, eout(kl)), 880, .62, [[INI[2], "explicando"]], t, kl < 1 ? 1 : 0); }
    else {
      telaGrandeFundo(t, cam, "#fff4e0");
      const tipos = [["texto", tTx, "lista.txt"], ["foto", tFo, "praia.jpg"], ["musica", tMu, "hino.mp3"], ["video", tVi, "festa.mp4"]];
      tipos.forEach(([tp, q, e], i) => { const k = surge(t, q, tPa); if (k <= 0) return; const x = 420 + i * 360; g.save(); g.globalAlpha *= k; objArq(tp, x, 520 + Math.sin(t * 2 + i) * 8, 1.1, t); g.restore(); const [n, ex] = e.split("."); etiquetaArq(n, "." + ex, x, 680, .8, k, (i % 2 ? .05 : -.05), 0); });
      const kp = seg(t, tPa - .1, tPa + .4); if (kp > 0) { caixa(760, 600, 1.3 * back(cl(kp)), "PASTA", seg(t, tOr, tOr + .5), PAPELAO); const kd = seg(t, tDe - .1, tDe + .5); if (kd > 0) { caixa(1250, 640, .7 * back(cl(kd)), "pasta dentro", .6, "#e0b07a"); setaTracejada(1120, 600, 900, 560, kd, t); } objArq("texto", 700, 420 - 30 * seg(t, tOr, tOr + .5), .6, t); objArq("foto", 820, 430 - 30 * seg(t, tOr, tOr + .5), .55, t); }
    }
    riscosVelocidade(960, 540, Math.PI / 2, mergulho * (1 - seg(t, tAr + .65, tAr + .7)), t);
    tela();
    palavraMascara("ARQUIVO", 960, 160, seg(t, tAq - .1, tAq + .5) * (1 - seg(t, tPa - .4, tPa - .1)), 96, "tudo o que fica guardado no computador");
    palavraMascara("PASTA", 960, 160, seg(t, tPa - .1, tPa + .5), 96, "a caixa que organiza os arquivos");
    if (t > tAr + .7) lara(140, 900, .42, [[INI[2], "explicando"], [tDe - .05, "feliz"]], t);
  } };

/* ================= cena 3 — A EXTENSÃO ================= */
CENAS[3] = { chip: "EXTENSÃO",
  sons() { return [[wt(3, "nome"), "pop"], [wt(3, "extensao"), "ding"], [wt(3, "ponto"), "tique"], [wt(3, "etiqueta"), "carimbo"]]; },
  draw(t) {
    const tNo = wt(3, "nome"), tEx = wt(3, "extensao"), tFi = wt(3, "final"), tPo = wt(3, "ponto"), tTi = wt(3, "tipo"), tEt = wt(3, "etiqueta"), tSe = wt(3, "sem");
    const cam = camAt(t, [[INI[3], 960, 540, 1.02], [FIMC[3], 960, 540, 1.06]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    const k = seg(t, INI[3] + .1, INI[3] + .6), luzN = pisca(t, tNo, tEx), luzE = seg(t, tFi - .1, tFi + .3);
    etiquetaArq("trabalho", ".docx", 960, 500, 2.2, k, -.02, luzE);
    if (luzN > 0) { g.save(); g.globalAlpha = luzN; pilula("nome", 760, 650, 1, "#fff", 40, NAVY); g.restore(); }
    holofote(1260, 500, 300, seg(t, tPo - .1, tPo + .3) * (1 - seg(t, tEt - .3, tEt)) * .25);
    const kc = seg(t, tEt - .1, tEt + .4); if (kc > 0) { caixa(1600, 720, .7 * back(cl(kc)), "ESCOLA", 0, PAPELAO); setaTracejada(1460, 640, 1300, 580, kc, t); }
    if (t > tSe) visto(1720, 600, 36, seg(t, tSe, tSe + .3));
    tela();
    palavraMascara("EXTENSÃO", 960, 160, seg(t, tEx - .1, tEx + .5), 96, "o final do nome, depois do ponto: mostra o tipo");
    caua(1790, 900, .42, [[INI[3], "curiosa"], [tEt - .05, "maravilhada"]], t);
  } };

/* --------- cenas 4 e 5: cada extensão cola com o programa que abre (7 vagas) --------- */
const EXTS = [[".txt", "Bloco de Notas", "texto"], [".docx", "editor de texto", "texto"], [".jpg", "visualizador de fotos", "foto"], [".png", "visualizador de fotos", "foto"], [".mp3", "tocador de música", "musica"], [".mp4", "tocador de vídeo", "video"], [".pdf", "leitor de PDF ou navegador", "pdf"]];
function quadroExt(t, tempos, ativa) {
  EXTS.forEach(([e, p, tp], i) => { const x = 280 + (i % 4) * 450, y = 430 + Math.floor(i / 4) * 300, q = tempos[i];
    if (q == null || t < q - .3) { g.save(); g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 5; g.setLineDash([16, 12]); rr(x - 200, y - 120, 400, 240, 24); g.stroke(); g.restore(); return; }
    const k = seg(t, q - .3, q + .2), on = i === ativa; if (on) brilho(x, y, 230, .8, t);
    adesivo(fora => { rr(-200, -120, 400, 240, 24); if (fora) return g.stroke(); g.fillStyle = on ? "#fef9c3" : "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); txt(e, -110, -60, 54, 900, "#c2410c"); objArq(tp, 110, -40, .6, t); txtFit(p, 0, 70, 360, 30, 800, NAVY); }, x, y, 1, (i % 2 ? .02 : -.02), k); });
}
CENAS[4] = { chip: "EXTENSÕES",
  sons() { return [[wt(4, "TXT"), "pop"], [wt(4, "DOCX"), "pop"], [wt(4, "JPG"), "pop"], [wt(4, "PNG"), "pop"]]; },
  draw(t) {
    const q = [wt(4, "TXT"), wt(4, "DOCX"), wt(4, "JPG"), wt(4, "PNG")];
    const cam = camAt(t, [[INI[4], 960, 560, 1.02], [FIMC[4], 960, 560, 1.02]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    const at = t < q[1] ? 0 : t < q[2] ? 1 : t < q[3] ? 2 : 3; quadroExt(t, [q[0], q[1], q[2], q[3]], at);
    tela();
    placa("cada extensão abre num programa", 960, 170, seg(t, INI[4] + .1, INI[4] + .5), YEL, 42);
    lara(140, 900, .4, [[INI[4], "explicando"]], t);
  } };
CENAS[5] = { chip: "EXTENSÕES",
  sons() { return [[wt(5, "MP3"), "pop"], [wt(5, "MP4"), "pop"], [wt(5, "PDF"), "pop"]]; },
  draw(t) {
    const q = [INI[5] - 10, INI[5] - 10, INI[5] - 10, INI[5] - 10, wt(5, "MP3"), wt(5, "MP4"), wt(5, "PDF")];
    const cam = camAt(t, [[INI[5], 960, 560, 1.02], [FIMC[5], 960, 560, 1.02]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    const at = t < q[5] ? 4 : t < q[6] ? 5 : 6; quadroExt(t, q, at);
    tela();
    textoNaFala(t, [[".mp3", q[4]], ["·", q[5] - .1], [".mp4", q[5]], ["·", q[6] - .1], [".pdf", q[6]]], 960, 170, 72);
    virado(1790, () => caua(1790, 900, .4, [[INI[5], "curiosa"], [q[6] - .05, "feliz"]], t));
  } };

/* ================= cena 6 — JPEG ================= */
CENAS[6] = { chip: "JPEG",
  sons() { return [[wt(6, "JPEG"), "ding"], [wt(6, "Joint"), "pop"], [wt(6, "Grupo"), "pop"], [wt(6, "XL"), "sino"], [wt(6, "JXL"), "carimbo"]]; },
  draw(t) {
    const tJp = wt(6, "JPEG"), tJo = wt(6, "Joint"), tGr = wt(6, "Grupo"), tFo = wt(6, "formato"), tXL = wt(6, "XL"), tJx = wt(6, "JXL");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.04]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    const kp = surge(t, tJo, tXL); cartaoBranco(960, 560, 1300, 360, kp, -.01, () => { const L = [["J", "Joint", "Conjunto"], ["P", "Photographic", "de Fotografia"], ["E", "Experts", "Especialistas"], ["G", "Group", "Grupo"]];
      L.forEach(([l, en, pt], i) => { const x = -480 + i * 320, kk = seg(t, tJo - .1 + i * .35, tJo + .2 + i * .35); g.save(); g.globalAlpha *= .25 + .75 * kk; txt(l, x, -80, 110, 900, "#c2410c"); txt(en, x, 30, 36, 900, NAVY); g.restore(); const kt = seg(t, tGr + i * .3, tGr + .3 + i * .3); if (kt > 0) { g.save(); g.globalAlpha *= kt; txt(pt, x, 100, 30, 800, "#475569"); g.restore(); } }); });
    const kx = seg(t, tXL - .1, tXL + .4); if (kx > 0) { etiquetaArq("foto", ".jxl", 960, 560, 1.8, kx, -.03, seg(t, tJx - .1, tJx + .3)); const kn = seg(t, tJx, tJx + .3); if (kn > 0) { g.save(); g.translate(1320, 440); g.rotate(.2); g.scale(back(kn), back(kn)); g.fillStyle = "#16a34a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-80, -32, 160, 64, 32); g.fill(); g.stroke(); txt("NOVO", 0, 2, 34, 900, "#fff"); g.restore(); } }
    tela();
    palavraMascara("JPEG", 960, 160, seg(t, tJp - .1, tJp + .5) * (1 - seg(t, tXL - .4, tXL - .1)), 100, "a sigla em inglês que deu nome ao .jpg");
    palavraMascara("JPEG XL", 960, 160, seg(t, tXL - .1, tXL + .5), 90, "o .jpg da geração nova, do mesmo grupo");
    lara(140, 900, .42, [[INI[6], "explicando"], [tXL - .05, "animada"]], t);
  } };

/* ================= cena 7 — JPEG XL × JPG ================= */
CENAS[7] = { chip: "JXL × JPG",
  sons() { return [[wt(7, "menor"), "pop"], [wt(7, "transparente"), "pop"], [wt(7, "cores"), "pop"], [wt(7, "animado"), "pop"], [wt(7, "abrem"), "ding"], [wt(7, "Mas"), "tique"], [wt(7, "celular"), "foto"], [wt(7, "programas"), "alerta"]]; },
  draw(t) {
    const tMe = wt(7, "menor"), tTr = wt(7, "transparente"), tCo = wt(7, "cores"), tAn = wt(7, "animado"), tCh = wt(7, "Chrome"), tAb = wt(7, "abrem"), tMa = wt(7, "Mas"), tCe = wt(7, "celular"), tPr = wt(7, "programas"), tFn = wt(7, "Formato");
    const cam = camAt(t, [[INI[7], 520, 540, 1.15], [tMa - .4, 520, 540, 1.15], [tMa + .1, 1400, 540, 1.15], [tFn - .2, 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    cartaoBranco(520, 540, 760, 640, 1, -.01, () => { txt(".jxl · JPEG XL", 0, -270, 44, 900, "#c2410c");
      const it = [["menor, mesma qualidade", tMe], ["fundo transparente", tTr], ["mais cores", tCo], ["pode ser animado", tAn], ["os navegadores já abrem", tCh]];
      it.forEach(([s2, q], i) => { const k = seg(t, q - .1, q + .3); g.save(); g.globalAlpha *= .2 + .8 * k; visto(-300, -180 + i * 90, 26, k > .5 ? 1 : .001); txt(s2, -260, -178 + i * 90, 34, 800, NAVY, "left"); g.restore(); });
      const z = 1 - .3 * seg(t, tMe, tMe + .6); g.save(); g.translate(250, 262); g.scale(z * .85, z * .85); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 && t > tTr ? "#e2e8f0" : "#fff"; g.fillRect(-80 + i * 40, -60 + j * 40, 40, 40); } objArq("foto", 0, 0 + (t > tAn ? Math.sin(t * 6) * 8 : 0), .7, t); g.restore(); });
    cartaoBranco(1400, 540, 760, 640, seg(t, tMa - .1, tMa + .4), .01, () => { txt(".jpg · o mais usado", 0, -270, 44, 900, "#2563eb");
      const kc = seg(t, tCe - .1, tCe + .3); g.save(); g.globalAlpha *= .2 + .8 * kc; g.fillStyle = "#1e293b"; rr(-260, -180, 160, 280, 24); g.fill(); g.fillStyle = "#7dd3fc"; g.fillRect(-246, -160, 132, 220); txt(".jpg", -180, -40, 34, 900, NAVY); txt("muitos celulares", 120, -80, 30, 800, NAVY); txt("salvam em .jpg", 120, -40, 30, 800, NAVY); g.restore();
      const kp = seg(t, tPr - .1, tPr + .3); if (kp > 0) { g.save(); g.globalAlpha *= kp; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-300, 150, 600, 110, 14); g.fill(); g.stroke(); visto(-262, 205, 24, 1, true); txt("muitos programas não abrem o .jxl", -228, 205, 28, 800, "#b91c1c", "left"); g.restore(); } });
    tela();
    placa("formato novo demora para chegar a todo lugar", 960, 170, seg(t, tFn - .1, tFn + .3), YEL, 40);
  } };

/* ================= cena 8 — O CAMINHO: caixa dentro de caixa ================= */
CENAS[8] = { chip: "O CAMINHO",
  sons() { return [[wt(8, "caminho"), "ding"], [wt(8, "pastas"), "pop"], [wt(8, "Documentos"), "pop"], [wt(8, "Escola"), "pop"], [wt(8, "Informatica"), "pop"], [wt(8, "trabalho"), "pop"], [wt(8, "Caixa") - .5, "whoosh"], [wt(8, "Caixa"), "festa"]]; },
  draw(t) {
    const tOn = wt(8, "onde"), tCm = wt(8, "caminho"), tPs = wt(8, "pastas"), tDo = wt(8, "Documentos"), tEs = wt(8, "Escola"), tIn = wt(8, "Informatica"), tTb = wt(8, "trabalho"), tAr = wt(8, "arquivo", 1), tCx = wt(8, "Caixa");
    const nest = eio(seg(t, tCx - .7, tCx + .5));
    const cam = camAt(t, [[INI[8], 960, 560, 1], [tDo - .2, 960, 560, 1], [tIn - .2, 1020, 560, 1.05], [tCx - .8, 960, 560, 1], [tCx + .3, 900, 600, 1.08], [FIMC[8], 900, 600, 1.1]]);
    quarto(t, cam);
    /* a regra do jogo: quatro lugares tracejados esperando o caminho */
    const POS = [[420, 640, 1.05, "Documentos", "#d9a066", tDo], [900, 660, .85, "Escola", "#e0b07a", tEs], [1320, 680, .68, "Informática", "#ecc08a", tIn]];
    if (t > tPs - .3 && t < tTb + .5) { g.save(); g.globalAlpha *= seg(t, tPs - .3, tPs + .2) * .6; g.strokeStyle = NAVY; g.lineWidth = 5; g.setLineDash([16, 12]); POS.forEach(([x, y, sc], i) => { if (t < POS[i][5] - .2) rr(x - 150 * sc, y - 110 * sc, 300 * sc, 220 * sc, 10), g.stroke(); }); if (t < tTb - .2) { rr(1560, 560, 280, 90, 16); g.stroke(); } g.restore(); }
    /* as caixas, cada uma na sua fala; em "Caixa dentro de caixa" a de dentro entra na de fora */
    for (let i = POS.length - 1; i >= 0; i--) { const [x, y, sc, n, cor, q] = POS[i], k = seg(t, q - .2, q + .3); if (k <= 0) continue;
      const alvo = i === 0 ? [x, y, sc] : [420, 600, sc * .5], u = i === 0 ? 0 : seg(nest, (POS.length - 1 - i) * .35, (POS.length - 1 - i) * .35 + .65);
      const xx = lerp(x, alvo[0], eio(u)), yy = lerp(y, alvo[1], eio(u)) - Math.sin(Math.PI * u) * 120, ss = lerp(sc, alvo[2], eio(u)) * back(cl(k));
      if (u >= 1) continue; const luz = pisca(t, q, (POS[i + 1] || [0, 0, 0, 0, 0, tTb])[5]); if (luz > 0) brilho(xx, yy, 240 * ss, luz, t); caixa(xx, yy, ss, n, 0, cor); }
    const kt = seg(t, tTb - .2, tTb + .3), uf = seg(nest, 0, .4); if (kt > 0 && uf < 1) etiquetaArq("trabalho", ".docx", lerp(1700, 1320, eio(uf)), lerp(605, 640, eio(uf)) - Math.sin(Math.PI * uf) * 100, .75 * (1 - .5 * uf), kt, 0, pisca(t, tTb, tAr));
    if (t < tDo - .2) { const k0 = seg(t, INI[8] + .1, INI[8] + .5) * (1 - seg(t, tDo - .5, tDo - .2)); etiquetaArq("trabalho", ".docx", 960, 600 + Math.sin(t * 3) * 10, 1.1, k0, -.03, 0); if (k0 > 0) txt("?", 1180, 520 - Math.abs(Math.sin(t * 4)) * 20, 90, 900, NAVY); }
    tela();
    palavraMascara("CAMINHO", 960, 150, seg(t, tCm - .1, tCm + .5), 90);
    const caminho = [["Documentos", tDo], ["›", tEs - .1], ["Escola", tEs], ["›", tIn - .1], ["Informática", tIn], ["›", tTb - .1], ["trabalho.docx", tTb]];
    g.save(); g.globalAlpha *= seg(t, tDo - .3, tDo); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(300, 356, 1320, 88, 44); g.fill(); g.stroke(); txt(caminho.filter(([w, q]) => t > q - .05).map(c => c[0]).join(" "), 960, 401, 42, 900, NAVY); g.restore();
    pilula("caixa dentro de caixa!", 1250, 505, seg(t, tCx - .1, tCx + .3), YEL, 46);
    const kx = seg(t, tCx + .2, tCx + .7); if (kx > 0) { const N = [["Documentos", 600, 330, "#d9a066"], ["Escola", 470, 250, "#e0b07a"], ["Informática", 340, 170, "#ecc08a"]]; N.forEach(([n, w, h, c], i) => { const k = seg(kx, i * .25, i * .25 + .4); if (k <= 0) return; g.save(); g.globalAlpha *= k; g.fillStyle = c; g.strokeStyle = NAVY; g.lineWidth = 5; rr(1250 - w / 2, 720 - h / 2 + i * 22, w, h, 16); g.fill(); g.stroke(); txt(n, 1250 - w / 2 + 16, 720 - h / 2 + i * 22 + 26, 26, 900, NAVY, "left"); g.restore(); }); if (kx > .8) etiquetaArq("trabalho", ".docx", 1250, 790, .42, seg(kx, .8, 1), 0, .4); }
    virado(1790, () => caua(1790, 900, .44, [[INI[8], "pensando"], [tCm - .05, "curiosa"], [tCx - .05, "maravilhada"]], t));
  } };

/* ================= cena 9 — O EXPLORADOR DE ARQUIVOS ================= */
CENAS[9] = { chip: "EXPLORADOR",
  sons() { return [[wt(9, "Explorador"), "ding"], [wt(9, "amarela"), "pop"], [wt(9, "ver"), "click"], [wt(9, "abrir"), "click"], [wt(9, "organizar"), "click"]]; },
  draw(t) {
    const tEx = wt(9, "Explorador"), tWi = wt(9, "Windows"), tAm = wt(9, "amarela"), tVe = wt(9, "ver"), tAb = wt(9, "abrir"), tOr = wt(9, "organizar");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#dbeafe");
    matchCut(t, INI[9] + .3, { x: 960, y: 650, w: 450, h: 330, r: 20, cor: PAPELAO }, { x: 960, y: 620, w: 1300, h: 540, r: 16, cor: "#fff" }, .6);
    const nivel = t < tAb ? 0 : t < tAb + .6 ? 1 : t < tAb + 1.2 ? 2 : 3, NIV = [["Documentos", "Imagens", "Músicas"], ["Escola", "Jogos", "Receitas"], ["Informática", "Ciências", "Matemática"]];
    janela(960, 620, 1300, 540, "Explorador de Arquivos", seg(t, INI[9] + .5, INI[9] + .9), () => {
      g.fillStyle = "#f1f5f9"; g.fillRect(-630, -194, 1260, 56); txt(["Este Computador", "Documentos", "Documentos › Escola", "Documentos › Escola › Informática"][nivel], -600, -165, 30, 800, NAVY, "left");
      if (nivel < 3) NIV[nivel].forEach((n, i) => { pastaAmarela(-420 + i * 380, 20, 1.3, 1); txt(n, -420 + i * 380, 140, 32, 800, NAVY); if (i === 0 && pisca(t, tVe, tOr + 1)) { g.strokeStyle = "#2563eb"; g.lineWidth = 6; rr(-420 + i * 380 - 130, -100, 260, 280, 20); g.stroke(); } });
      else { etiquetaArq("trabalho", ".docx", 0, 20, 1.2, 1, 0, .6); }
    });
    const kc = seg(t, tVe - .5, tVe); if (kc > 0 && nivel < 3) setaMouse(lerp(1400, 560, eout(kc)), lerp(860, 600, eout(kc)), 1.1, pisca(t, tAb, tAb + .2) + pisca(t, tAb + .6, tAb + .8) + pisca(t, tAb + 1.2, tAb + 1.4));
    tela();
    palavraMascara("EXPLORADOR DE ARQUIVOS", 960, 175, seg(t, tEx - .1, tEx + .5), 58, "ver, abrir e organizar pastas e arquivos");
    const ki = seg(t, tAm - .1, tAm + .3); if (ki > 0) pastaAmarela(1770, 240, .9, ki);
    lara(140, 900, .42, [[INI[9], "explicando"], [tOr - .05, "feliz"]], t);
  } };

/* ================= cena 10 — SALVAR E SALVAR COMO ================= */
CENAS[10] = { chip: "SALVAR",
  sons() { return [[wt(10, "salvar"), "ding"], [wt(10, "armazenamento"), "voa"], [wt(10, "Arquivo"), "click"], [wt(10, "Salvar"), "click"], [wt(10, "nome"), "tec"], [wt(10, "Salvar", 2), "click"], [wt(10, "copia"), "pop"]]; },
  draw(t) {
    const tSa = wt(10, "salvar"), tAm = wt(10, "armazenamento"), tDe = wt(10, "desligado"), tAq = wt(10, "Arquivo"), tSc = wt(10, "Salvar"), tEs = wt(10, "escolha"), tNo = wt(10, "nome"), tS2 = wt(10, "Salvar", 2), tCo = wt(10, "copia");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#dbeafe");
    /* 1) salvar: o papel voa para a caixa (o armazenamento) */
    const k1 = surge(t, Math.min(tSa, INI[10] + .4), tAq); if (k1 > 0) { g.save(); g.globalAlpha *= k1; const u = eio(seg(t, tAm - .2, tAm + .6)); objArq("texto", lerp(560, 1360, u), lerp(520, 600, u) - Math.sin(Math.PI * u) * 160, .9, t); caixa(1360, 680, .9, "armazenamento", 1 - seg(t, tAm + .5, tAm + .8), PAPELAO); if (t > tDe) { g.fillStyle = "#1e293b"; rr(400, 640, 300, 180, 14); g.fill(); txt("desligado", 550, 730, 30, 800, "#94a3b8"); } g.restore(); }
    /* 2) o menu Arquivo e a janela Salvar como */
    const k2 = seg(t, tAq - .2, tAq + .3); if (k2 > 0) janela(960, 560, 1200, 600, "Editor de texto", k2, () => {
      g.fillStyle = "#f1f5f9"; g.fillRect(-590, -240, 1180, 50); txt("Arquivo", -540, -214, 28, 900, NAVY, "left");
      const km = seg(t, tAq, tAq + .2) * (1 - seg(t, tEs - .2, tEs)); if (km > 0) { g.save(); g.globalAlpha *= km; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-570, -190, 320, 200, 10); g.fill(); g.stroke(); ["Novo", "Abrir", "Salvar", "Salvar como"].forEach((s2, i) => { const on = i === 3 && t > tSc; if (on) { g.fillStyle = "#dbeafe"; g.fillRect(-566, -182 + i * 48, 312, 44); } txt(s2, -540, -160 + i * 48, 28, 800, NAVY, "left"); }); g.restore(); }
      const kd = seg(t, tEs - .2, tEs + .2); if (kd > 0) { g.save(); g.globalAlpha *= kd; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-420, -170, 840, 400, 14); g.fill(); g.stroke(); txt("Salvar como", -390, -136, 30, 900, NAVY, "left");
        txt("onde:", -390, -60, 28, 800, "#475569", "left"); pastaAmarela(-200, -64, .5, 1); txt("Documentos › Escola", -150, -60, 28, 800, NAVY, "left");
        txt("nome:", -390, 30, 28, 800, "#475569", "left"); g.strokeStyle = "#94a3b8"; g.lineWidth = 3; rr(-280, 2, 560, 56, 8); g.stroke(); const nome = "trabalho de ciências", nn = Math.floor(seg(t, tNo, tNo + 1.2) * nome.length); txt(nome.slice(0, nn) + (Math.sin(t * 10) > 0 ? "|" : ""), -262, 30, 28, 800, NAVY, "left");
        const on = pisca(t, tS2, tCo); g.fillStyle = on > .5 ? "#1d4ed8" : "#2563eb"; rr(180, 120, 200, 64, 12); g.fill(); txt("Salvar", 280, 152, 30, 900, "#fff"); g.restore(); }
    });
    tela();
    palavraMascara("SALVAR", 960, 150, seg(t, tSa - .1, tSa + .5) * (1 - seg(t, tAq - .4, tAq - .1)), 96, "guardar no armazenamento");
    placa("Salvar como também faz uma cópia com outro nome", 960, 160, seg(t, tCo - .2, tCo + .2), YEL, 38);
    virado(1790, () => caua(1790, 900, .4, [[INI[10], "curiosa"], [tS2 - .05, "animada"]], t));
  } };

/* ================= cena 11 — CTRL + S ================= */
CENAS[11] = { chip: "CTRL + S",
  sons() { return [[wt(11, "Control"), "tec"], [wt(11, "S"), "tec"], [wt(11, "controle"), "pop"], [wt(11, "save"), "pop"], [wt(11, "primeira"), "click"]]; },
  draw(t) {
    const tCt = wt(11, "Control"), tS = wt(11, "S"), tCq = wt(11, "controle"), tSv = wt(11, "save"), tPr = wt(11, "primeira");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [FIMC[11], 960, 540, 1.04]]);
    telaGrandeFundo(t, cam, "#dbeafe");
    const ap = pisca(t, tS, tS + .6);
    tecla("Ctrl", 720, 520, 260, seg(t, tCt - .2, tCt + .2), pisca(t, tCt, tS + .6)); if (t > tCt - .1) txt("+", 900, 520, 90, 900, NAVY); tecla("S", 1080, 520, 180, seg(t, tS - .2, tS + .2), ap);
    if (ap > .5) estouro(900, 480, t, tS + .05);
    const kc = seg(t, tCq - .1, tCq + .3); if (kc > 0) pilula("Ctrl = Control = controle", 720, 700, kc, "#fff", 36, NAVY);
    const ks = seg(t, tSv - .1, tSv + .3); if (ks > 0) pilula("S = save = salvar", 1150, 780, ks, "#fff", 36, NAVY);
    const kp = seg(t, tPr - .1, tPr + .4); if (kp > 0) janela(1460, 420, 520, 300, "Salvar como", kp, () => { txt("1ª vez: escolha", 0, -20, 30, 800, NAVY); txt("onde e o nome", 0, 30, 30, 800, NAVY); });
    tela();
    termoIngles("save", "salvar", "o S do atalho", 960, 180, seg(t, tSv - .1, tSv + .4) * (1 - seg(t, tPr - .3, tPr)));
    palavraMascara("ATALHO", 960, 160, seg(t, tCt - .3, tCt + .2) * (1 - seg(t, tSv - .4, tSv - .1)), 90, "Ctrl + S salva");
    lara(140, 900, .42, [[INI[11], "animada"], [tPr - .05, "explicando"]], t);
  } };

/* ================= cena 12 — NOME BOM × NOME RUIM ================= */
CENAS[12] = { chip: "NOME BOM",
  sons() { return [[wt(12, "importa"), "ding"], [wt(12, "redacao"), "pop"], [wt(12, "sem"), "sumiu"], [wt(12, "passeio"), "pop"], [wt(12, "IMG"), "sumiu"], [wt(12, "novo"), "desce"], [wt(12, "letras"), "desce"]]; },
  draw(t) {
    const tIm = wt(12, "importa"), tRe = wt(12, "redacao"), tSe = wt(12, "sem"), tPa = wt(12, "passeio"), tIg = wt(12, "IMG"), tGe = wt(12, "generico"), tNv = wt(12, "novo"), tLe = wt(12, "letras"), tPe = wt(12, "perder");
    const cam = camAt(t, [[INI[12], 960, 540, 1], [FIMC[12], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    txt("✔ nome bom", 560, 330, 44, 900, VERDE); txt("✘ nome ruim", 1360, 330, 44, 900, VERM);
    etiquetaArq("redação meio ambiente", ".docx", 560, 430, .8, seg(t, tRe - .2, tRe + .2), -.02, 0); etiquetaArq("sem título 3", ".jpg", 1360, 430, .8, seg(t, tSe - .2, tSe + .2), .02, 0);
    etiquetaArq("passeio da turma", ".jpg", 560, 570, .8, seg(t, tPa - .2, tPa + .2), .02, 0); etiquetaArq("IMG_0001", ".jpg", 1360, 570, .8, seg(t, tIg - .2, tIg + .2), -.02, 0);
    /* os genéricos caem no balde */
    g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 6; const kb = seg(t, tGe - .3, tGe); if (kb > 0) { g.save(); g.globalAlpha *= kb; g.beginPath(); g.moveTo(1220, 760); g.lineTo(1500, 760); g.lineTo(1470, 880); g.lineTo(1250, 880); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    [["novo arquivo (2)", tNv], ["qwerty", tLe]].forEach(([n, q], i) => { const k = seg(t, q - .1, q + .3), u = eio(seg(t, q + .4, q + 1.1)); if (k <= 0) return; g.save(); etiquetaArq(n, ".txt", lerp(960, 1300 + i * 120, u), lerp(700, 790 - i * 10, u), .6 * (1 - .45 * u), k, u * (i ? -.5 : .5), 0); g.restore(); });
    tela();
    palavraMascara("O NOME IMPORTA!", 960, 160, seg(t, tIm - .1, tIm + .5), 80, "um nome bom diz o que tem dentro");
    placa("nome genérico = tempo perdido procurando", 960, 820, seg(t, tPe - .1, tPe + .3), YEL, 36);
    lara(140, 900, .42, [[INI[12], "explicando"], [tGe - .05, "pensando"]], t);
  } };

/* ================= cena 13 — RENOMEAR ================= */
CENAS[13] = { chip: "RENOMEAR",
  sons() { return [[wt(13, "direito"), "click"], [wt(13, "Renomear"), "ding"], [wt(13, "trocar"), "tec"]]; },
  draw(t) {
    const tCo = wt(13, "conserto"), tDi = wt(13, "direito"), tRn = wt(13, "Renomear"), tTr = wt(13, "trocar");
    const cam = camAt(t, [[INI[13], 960, 540, 1.05], [FIMC[13], 960, 540, 1.1]]);
    telaGrandeFundo(t, cam, "#dbeafe");
    const nome = t < tTr ? "IMG_0001.jpg" : "passeio da turma.jpg".slice(0, Math.max(1, Math.floor(seg(t, tTr, tTr + 1.2) * 20)));
    const sel = t > tRn && t < tTr; g.save(); g.translate(760, 560); pastaAmarela(0, -40, 0, 0); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-60, -130, 120, 150, 10); g.fill(); g.stroke(); if (sel) { g.fillStyle = "#2563eb"; rr(-280, 50, 560, 60, 8); g.fill(); } txtFit(nome, 0, 80, 540, 34, 800, sel ? "#fff" : NAVY); g.restore();
    const km = seg(t, tDi, tDi + .2) * (1 - seg(t, tTr - .2, tTr)); if (km > 0) { g.save(); g.globalAlpha *= km; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(900, 420, 360, 260, 14); g.fill(); g.stroke(); ["Abrir", "Copiar", "Renomear", "Excluir"].forEach((s2, i) => { const on = i === 2 && t > tRn - .1; if (on) { g.fillStyle = "#dbeafe"; g.fillRect(906, 432 + i * 60, 348, 56); } txt(s2, 930, 460 + i * 60, 32, on ? 900 : 700, NAVY, "left"); }); g.restore(); }
    const kc = seg(t, tDi - .6, tDi - .1); if (kc > 0 && t < tTr) setaMouse(lerp(1300, 800, eout(kc)), lerp(860, 520, eout(kc)), 1.1, pisca(t, tDi, tDi + .2));
    tela();
    palavraMascara("RENOMEAR", 960, 160, seg(t, tRn - .1, tRn + .5), 96, "trocar o nome");
    pilula("nome ruim tem conserto", 960, 160, seg(t, tCo - .1, tCo + .3) * (1 - seg(t, tRn - .4, tRn - .1)), YEL, 44);
    virado(1790, () => caua(1790, 900, .42, [[INI[13], "curiosa"], [tTr - .05, "feliz"]], t));
  } };

/* ================= cena 14 — ACHOU! (vitória) ================= */
CENAS[14] = { chip: "ACHOU!",
  sons() { return [[INI[14] + .05, "whoosh"], [wt(14, "extensoes"), "zum"], [wt(14, "DOCX"), "ding"], [wt(14, "sete"), "carimbo"], [wt(14, "Renomeou"), "tec"], [wt(14, "guardou"), "voa"], [wt(14, "Escola"), "pop"], [wt(14, "nunca"), "alerta"], [wt(14, "cumprida"), "festa"]]; },
  draw(t) {
    const tEx = wt(14, "extensoes"), tDc = wt(14, "DOCX"), tSe = wt(14, "sete"), tRe = wt(14, "Renomeou"), tGu = wt(14, "guardou"), tNu = wt(14, "nunca"), tCu = wt(14, "cumprida");
    const cam = camAt(t, [[INI[14], 960, 540, 1], [tDc - .3, 960, 540, 1], [tDc + .05, 520, 620, 1.9], [tSe + .4, 520, 620, 1.9], [tRe - .1, 960, 540, 1], [tCu - .3, 960, 540, 1], [FIMC[14], 960, 540, .97]]);
    quarto(t, cam);
    const fileiras = [["sem título 3", ".jpg"], ["sem título 4", ".mp3"], ["sem título 7", ".docx"], ["sem título 8", ".png"]];
    const voa = eio(seg(t, tGu - .2, tGu + .8)), sai = eio(seg(t, tGu, tGu + 1));
    fileiras.forEach(([n, e], i) => { const ehDoc = e === ".docx", x = 640 + (i % 2) * 460, y = 380 + Math.floor(i / 2) * 140; if (ehDoc && (t > tRe)) return; g.save(); if (!ehDoc && t > tDc) g.globalAlpha *= .4 * (1 - sai); if (!ehDoc) g.globalAlpha *= 1 - seg(t, tDc - .35, tDc) * (1 - seg(t, tSe + .4, tRe - .1));
      etiquetaArq(n, e, x - (ehDoc ? 0 : 600 * sai), y, .72, seg(t, INI[14] + .1 + i * .1, INI[14] + .4 + i * .1), (i % 2 ? .03 : -.03), ehDoc ? pisca(t, tDc, tRe) : pisca(t, tEx, tDc) * .5); g.restore(); });
    holofote(640, 520, 300, seg(t, tDc - .1, tDc + .3) * (1 - seg(t, tRe - .2, tRe + .1)) * .22);
    if (t > tRe) { const nm = "trabalho de ciências"; etiquetaArq(nm, ".docx", lerp(640, 1320, voa), lerp(520, 560, voa) - Math.sin(Math.PI * voa) * 180, .72 * (1 - .45 * voa), 1 - seg(t, tGu + .75, tGu + .95), 0, .3); }
    /* a caixa ESCOLA (etiqueta sempre à vista) e a CIÊNCIAS, que entra nela */
    caixa(1320, 720, 1.1, "ESCOLA", .9, PAPELAO);
    const desce = eio(seg(t, tGu + .8, tGu + 1.4)); g.save(); g.beginPath(); g.rect(1000, 0, 700, 720 - 110 * 1.1 + 4); g.clip(); g.globalAlpha *= seg(t, tGu, tGu + .4); caixa(1320, lerp(520, 700, desce), .55, "CIÊNCIAS", 1 - desce, "#ecc08a"); g.restore();
    caua(380, 880, .6, [[INI[14], "foco"], [tEx, "curiosa"], [tDc - .05, "surpresa"], [tRe - .05, "animada"], [tCu - .05, "orgulhosa"]], t);
    virado(1700, () => lara(1700, 880, .6, [[INI[14], "curiosa"], [tRe - .05, "feliz"], [tNu - .05, "explicando"], [tCu - .05, "feliz"]], t));
    tela();
    const kn = seg(t, tNu - .15, tNu + .3) * (1 - seg(t, tCu - .3, tCu)); cartaoBranco(960, 300, 1100, 200, kn, -.01, () => { emoji("🚫", -440, 0, 90); txt("nunca apague nem mexa", 60, -34, 52, 900, "#991b1b"); txt("nos arquivos dos colegas", 60, 34, 52, 900, "#991b1b"); }, "#fee2e2");
    palavra("MISSÃO CUMPRIDA!", 960, 190, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 260);
  } };

/* ================= cena 15 — ONDE EU USO ISSO? ================= */
CENAS[15] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[15] + .1, "whoosh"], [wt(15, "galeria"), "pop"], [wt(15, "albuns"), "foto"], [wt(15, "boletim"), "pop"], [wt(15, "Downloads"), "desce"], [wt(15, "secretaria"), "pop"], [wt(15, "turma"), "tique"]]; },
  draw(t) {
    const tGa = wt(15, "galeria"), tAl = wt(15, "albuns"), tBo = wt(15, "boletim"), tDw = wt(15, "Downloads"), tSc = wt(15, "secretaria"), tTu = wt(15, "turma");
    const cam = camAt(t, [[INI[15], 960, 540, 1.04], [tGa - .3, 600, 520, 1.06], [tBo - 1, 620, 520, 1.06], [tBo - .3, 960, 520, 1.06], [tSc - 1, 980, 520, 1.06], [tSc - .3, 1320, 520, 1.06], [FIMC[15] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#fff4e0");
    cartaoBranco(480, 480, 440, 560, seg(t, tGa - .1, tGa + .4), -.02, () => { txt("📱 galeria do celular", 0, -230, 30, 900, NAVY); g.fillStyle = "#1e293b"; rr(-130, -180, 260, 400, 30); g.fill(); g.fillStyle = "#f8fafc"; g.fillRect(-116, -160, 232, 360);
      ["praia", "festa", "escola", "pets"].forEach((n, i) => { const k = seg(t, tAl - .1 + i * .15, tAl + .2 + i * .15); g.save(); g.globalAlpha *= .3 + .7 * k; pastaAmarela(-55 + (i % 2) * 110, -80 + Math.floor(i / 2) * 150, .6, 1); txt(n, -55 + (i % 2) * 110, -10 + Math.floor(i / 2) * 150, 22, 800, NAVY); g.restore(); }); });
    cartaoBranco(960, 480, 440, 560, seg(t, tBo - .1, tBo + .4), .02, () => { txt("⬇️ baixou um PDF", 0, -230, 30, 900, NAVY); const u = eio(seg(t, tDw - .3, tDw + .6)); objArq("pdf", 0, lerp(-90, 60, u), .8 * (1 - .4 * u), t); pastaAmarela(0, 150, 1, 1); txt("Downloads", 0, 230, 28, 900, NAVY); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tSc - .1, tSc + .4), -.02, () => { txt("🏫 secretaria da escola", 0, -230, 28, 900, NAVY); g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-170, -170, 340, 400, 12); g.fill(); g.stroke();
      ["6º A", "6º B", "6º C"].forEach((n, i) => { const on = pisca(t, tTu + i * .3, tTu + .3 + i * .3); g.fillStyle = on > .5 ? YEL : "#fbbf24"; rr(-140, -140 + i * 120, 280, 96, 10); g.fill(); g.stroke(); txt(n, 0, -92 + i * 120, 34, 900, NAVY); }); });
    tela();
    virado(1760, () => lara(1760, 900, .4, [[INI[15], "animada"], [tBo - .05, "curiosa"], [tSc - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[15] + .1, INI[15] + .5) * (1 - seg(t, tGa - .4, tGa)), 76);
  } };

/* ================= cena 16 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala (VIDEO.final): o botão da Missão 4 é clicado, o caminhão da mudança passa pelo quarto com
   a faixa "MISSÃO 4 ✓" (para no meio, buzina e parte), e o Cauã e a Lara correm e batem as mãos. Som: "fecho". */
CENAS[16] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[16] + .1, "whoosh"], [wt(16, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .7, "voa"], [v + 1.55, "sino"], [v + 2.4, "whoosh"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(16, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[16], 960, 540, .95], [FIM, 960, 560, 1]]);
    quarto(t, cam);
    tela();
    /* o caminhão da mudança: entra, para no meio com a faixa legível, buzina e parte */
    const ent = eio(seg(t, v + .7, v + 1.5)), par = eio(seg(t, v + 2.3, v + 3.2)); if (ent > 0 && par < 1) { const x = lerp(-420, 960, ent) + lerp(0, 1500, par), y = 770 + Math.abs(Math.sin(t * 9)) * 3 * (ent < 1 || par > 0 ? 1 : 0);
      g.save(); g.translate(x, y); g.scale(.75, .75); g.fillStyle = "#2563eb"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-300, -150, 330, 190, 14); g.fill(); g.stroke(); g.fillStyle = "#f97316"; rr(30, -90, 150, 130, 14); g.fill(); g.stroke(); g.fillStyle = "#7dd3fc"; rr(74, -72, 76, 50, 6); g.fill(); g.stroke();
      [[-210, 50], [-60, 50], [120, 50]].forEach(([wx, wy]) => { g.fillStyle = "#1e293b"; g.beginPath(); g.arc(wx, wy, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(wx, wy, 13, 0, 7); g.fill(); });
      g.fillStyle = YEL; rr(-285, -128, 300, 92, 14); g.fill(); g.stroke(); txt("MISSÃO 4 ✓", -135, -80, 44, 900, NAVY); g.restore();
      if (ent > 0 && ent < 1 || par > 0) riscosVelocidade(x - 260, y - 40, 0, .8, t, "rgba(255,255,255,.85)"); const bz = pisca(t, v + 1.55, v + 1.9); if (bz > 0) { g.save(); g.globalAlpha *= bz; txt("bi-bi!", x + 170, y - 160, 44, 900, NAVY); g.restore(); } }
    /* o Cauã e a Lara correm um para o outro, pulam e batem as mãos */
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    caua(lerp(560, 840, corre), 880 - pulo, .62, [[INI[16], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1360, 1080, corre), () => lara(lerp(1360, 1080, corre), 880 - pulo, .6, [[INI[16], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[16] + .1, INI[16] + .5), 70);
    const kf = eout(seg(t, INI[16] + .3, INI[16] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 4", 960, 560, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };

/* transições do próprio meio em toda troca de cenário, em rodízio (regra 33) */
comTransicoes(CENAS, { 1: "cortina", 3: "iris", 8: "cortina", 9: "wipe", 12: "cortina", 14: "iris", 15: "wipe", 16: "cortina" });
iniciarVideo(CENAS);
