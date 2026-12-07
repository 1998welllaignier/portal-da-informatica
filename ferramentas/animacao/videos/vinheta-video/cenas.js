/* ============================================================================
   🎬 Vinhetinha "Hora do vídeo da missão" (8 s) — estilo do vídeo dos efeitos (escolha do professor, 06/12/2026)
   MUNDO: o cinema da turma — telão com cortina vermelha, a plateia de avatares de costas e o Cronobô de lanterninha.
   MAPA (régua 3 + 5.7, decidido pelo Claude):
   0 · "Hora do vídeo da missão!"  T1 abertura · track matte em VÍDEO, mask reveal, holofotes varrendo, parallax da plateia
   1 · "Atenção e silêncio… que já vai começar!"  T12 regra (personagem atuando) · cortina abre com mola, glow no telão,
       cartões-adesivo na fala, o Cronobô pede silêncio ("Psiu!") e a plateia para de pular
     → contagem (4,6 · 5,6 · 6,6 · VAI! 7,6): match cut telão → relógio, motion blur nos números, holofote, mergulho no VAI!
   ============================================================================ */
const CENAS = [];
const QUIETOS = () => wt(1, "silencio");   // a partir do "silêncio", a plateia para de pular

/* ---------- o cinema ---------- */
function luzinhas(t) { for (let i = 0; i < 22; i++) { const x = 120 + i * 80, on = (Math.floor(t * 4) + i) % 2; g.fillStyle = on ? "#fde68a" : "#a16207"; g.beginPath(); g.arc(x, 70, 9, 0, 7); g.fill(); if (on) brilho(x, 70, 26, .6, t); } }
function telao(t, abre, kLuz) {
  const X = 460, Y = 150, Wt = 1000, Ht = 500;
  g.fillStyle = "#0b0f2a"; rr(X - 30, Y - 30, Wt + 60, Ht + 60, 18); g.fill();
  g.fillStyle = abre > .02 ? "#eef2ff" : "#0c1230"; g.fillRect(X, Y, Wt, Ht);
  if (kLuz > 0) { const rg = g.createRadialGradient(960, 400, 50, 960, 400, 620); rg.addColorStop(0, `rgba(255,255,255,${.5 * kLuz})`); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(X, Y, Wt, Ht); }
  for (const lado of [0, 1]) { const larg = (Wt / 2 + 40) * (1 - cl(abre)); if (larg <= 1) continue; const x0 = lado ? X + Wt + 20 - larg : X - 20;
    const gr = g.createLinearGradient(x0, 0, x0 + larg, 0); gr.addColorStop(0, "#b91c1c"); gr.addColorStop(.5, "#dc2626"); gr.addColorStop(1, "#991b1b"); g.fillStyle = gr; g.fillRect(x0, Y - 20, larg, Ht + 40);
    g.fillStyle = "rgba(0,0,0,.22)"; for (let x = x0 + 18; x < x0 + larg - 6; x += 44) g.fillRect(x, Y - 20, 10, Ht + 40); }
  g.fillStyle = "#7f1d1d"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(X - 50, Y - 70, Wt + 100, 64, 14); g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { g.fillStyle = YEL; g.beginPath(); g.arc(X - 10 + i * 93, Y - 38, 7, 0, 7); g.fill(); }
}
/** plateia de costas (cabeças com cabelo); fileira de trás menor. Pulam até ficarem quietos. */
function plateia(t, fileira) {
  const quieto = seg(t, QUIETOS(), QUIETOS() + .4), n = fileira ? 9 : 7, r = fileira ? 52 : 74, y = fileira ? 840 : 960, dx = fileira ? 190 : 260, x0 = fileira ? 200 : 180;
  for (let i = 0; i < n; i++) { const x = x0 + i * dx + (fileira ? 0 : 40), b = (1 - quieto) * Math.abs(Math.sin(t * 3 + i * 1.7)) * -16, cor = CORES[(i + (fileira ? 3 : 0)) % 8];
    g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - r * 1.05, y + r * .55 + b, r * 2.1, r * 1.6, r * .5); g.fill(); g.stroke();
    g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(x, y + b, r * .82, 0, 7); g.fill(); g.stroke();
    g.fillStyle = ["#2b1a10", "#5a2e17", "#111827", "#7c2d12"][i % 4]; g.beginPath(); g.arc(x, y - r * .1 + b, r * .84, Math.PI * 1.02, Math.PI * 1.98 + Math.PI); g.fill(); }
}
function poltronas() { g.fillStyle = "#3b0764"; for (let i = 0; i < 9; i++) { rr(80 + i * 205, 905, 170, 70, 18); g.fill(); } }
function holofotes(t, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = "lighter";
  [[300, 1.1], [1620, -1.1]].forEach(([x, dir], i) => { const a = Math.PI / 2 + dir * .35 + Math.sin(t * 1.6 + i * 2) * .32; g.fillStyle = `rgba(255,236,170,${.16 * k})`;
    g.beginPath(); g.moveTo(x, -20); g.lineTo(x + Math.cos(a - .09) * 1400, -20 + Math.sin(a - .09) * 1400); g.lineTo(x + Math.cos(a + .09) * 1400, -20 + Math.sin(a + .09) * 1400); g.closePath(); g.fill(); });
  g.restore(); }
function cena0Fundo(t, cam) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#1b1440"; g.fillRect(0, 0, W, H);
  camCamada(cam[0], cam[1], cam[2], t, .6); luzinhas(t);
  camCamada(cam[0], cam[1], cam[2], t, 1); telao(t, 0, 0);
  camCamada(cam[0], cam[1], cam[2], t, 1.25); plateia(t, 1);
  camCamada(cam[0], cam[1], cam[2], t, 1.5); poltronas(); plateia(t, 0);
}

/* ============ 0 · HORA DO VÍDEO DA MISSÃO ============ */
CENAS[0] = { chip: "",
  sons() { return [[.02, "whoosh"], [wt(0, "video"), "pop"], [wt(0, "missao"), "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 520, 1.12], [FIMC[0], 960, 540, 1, "out"]]);
    cena0Fundo(t, cam); g.setTransform(1, 0, 0, 1, 0, 0); holofotes(t, seg(t, 0, .4));
    palavraMascara("HORA DO", 960, 185, seg(t, 0, .5), 86);
    letraJanela("VÍDEO", 960, 435, 220, seg(t, wt(0, "video") - .15, wt(0, "video") + .3), (c, w, h, tt) => {
      const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#f43f5e"); gr.addColorStop(.5, YEL); gr.addColorStop(1, "#3b82f6"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(15,23,42,.85)"; for (let x = -60 + (tt * 160) % 60; x < w; x += 60) c.fillRect(x, h * .7, 34, 22);   // furinhos de filme passando na parte de baixo das letras (fora do acento do Í, 07/12/2026)
    }, t);
    palavraMascara("DA MISSÃO", 960, 625, seg(t, wt(0, "missao") - .2, wt(0, "missao") + .4), 86);
  } };

/* ============ 1 · ATENÇÃO E SILÊNCIO → CONTAGEM → VAI! ============ */
const C0 = 4.6, PASSOS = [[4.6, "3"], [5.6, "2"], [6.6, "1"], [7.6, "VAI!"]];
CENAS[1] = { chip: "",
  sons() { return [[wt(1, "atencao") - .05, "whoosh"], [wt(1, "atencao") + .3, "pop"], [wt(1, "silencio"), "pop"], [wt(1, "comecar"), "ding"], [4.1, "whoosh"],
    [4.6, "bip"], [5.6, "bip"], [6.6, "bip"], [7.6, "bipvai"], [7.62, "festa"]]; },
  draw(t) {
    const tc = 4.35, mergulho = seg(t, 7.6, 8.0);
    const cam = camAt(t, [[INI[1], 960, 540, 1], [7.6, 960, 450, 1.08], [8.0, 960, 430, 3.2, "in"]]);
    const abre = EASE.mola(seg(t, wt(1, "atencao") - .05, wt(1, "atencao") + .75)), kLuz = seg(t, wt(1, "atencao"), wt(1, "atencao") + .6);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#1b1440"; g.fillRect(0, 0, W, H);
    camCamada(cam[0], cam[1], cam[2], t, .6); luzinhas(t);
    camCamada(cam[0], cam[1], cam[2], t, 1);
    if (t < tc) { brilho(960, 400, 640, kLuz * .8, t, "220,230,255"); telao(t, abre, kLuz);
      // os combinados aparecem NO telão, na palavra
      cartao(760, 390, 400, 150, "#1d4ed8", "👀 Olhos na tela", "", seg(t, wt(1, "atencao") + .25, wt(1, "atencao") + .6), t, -.03);
      cartao(1160, 390, 400, 150, "#7c3aed", "🤫 Sem conversa", "", seg(t, wt(1, "silencio") - .1, wt(1, "silencio") + .3), t, .03);
    } else {   // a contagem de cinema (o "relógio" do filme)
      const [a0, n] = PASSOS.filter(p => t >= p[0] - .1).pop() || PASSOS[0], u = cl((t - a0 + .1) / 1);
      g.fillStyle = "#0b0f2a"; rr(430, 120, 1060, 560, 18); g.fill();
      brilho(960, 430, 330, n === "VAI!" ? 1.1 : .7, t);
      g.fillStyle = "#1e293b"; g.strokeStyle = "#e2e8f0"; g.lineWidth = 10; g.beginPath(); g.arc(960, 430, 260, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "rgba(148,163,184,.45)"; g.beginPath(); g.moveTo(960, 430); g.arc(960, 430, 220, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); g.closePath(); g.fill();
      g.strokeStyle = "rgba(226,232,240,.6)"; g.lineWidth = 4; g.beginPath(); g.arc(960, 430, 220, 0, 7); g.moveTo(960, 170); g.lineTo(960, 690); g.moveTo(700, 430); g.lineTo(1220, 430); g.stroke();
      const esc = q => 1 + .7 * (1 - EASE.chega(cl((q - a0 + .1) / .3))), tam = n === "VAI!" ? 190 : 260, cor = n === "VAI!" ? YEL : "#fff";
      for (let r = 4; r >= 1; r--) { const s2 = esc(t - r * .035); if (s2 < 1.04) continue; g.save(); g.globalAlpha = .14 * (5 - r) / 4; g.translate(960, 440); g.scale(s2, s2); g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = cor; g.fillText(n, 0, 0); g.restore(); }   // motion blur
      g.save(); g.translate(960, 440); const s3 = esc(t); g.scale(s3, s3); g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .14; g.strokeStyle = NAVY; g.strokeText(n, 0, 0); g.fillStyle = cor; g.fillText(n, 0, 0); g.restore();
      if (n === "VAI!") confete(t, 7.62, 960, 430);
    }
    camCamada(cam[0], cam[1], cam[2], t, 1.25); plateia(t, 1);
    camCamada(cam[0], cam[1], cam[2], t, 1.5); poltronas(); plateia(t, 0);
    // o Cronobô, lanterninha do cinema: chega, pede silêncio e comemora no VAI!
    camCamada(cam[0], cam[1], cam[2], t, 1.1);
    const xc = mover(t, wt(1, "atencao"), .7, 2200, 1690, "chega"), vai = t > 7.6;
    cronobo(xc, 860, .95, t, { olhos: vai ? "feliz" : "normal", pecas: 8, bracoD: t > QUIETOS() ? (vai ? -2.5 : -2.75 + Math.sin(t * 5) * .08) : -.25, bracoE: vai ? 2.5 : .25 });
    g.setTransform(1, 0, 0, 1, 0, 0);
    balao("Psiu!", 1640, 440, seg(t, QUIETOS(), QUIETOS() + .35) * (1 - seg(t, 4.3, 4.6)), -1);
    matchCut(t, tc, { x: 960, y: 400, w: 1000, h: 500, r: 10, cor: "#eef2ff" }, { x: 960, y: 430, w: 540, h: 540, r: 270, cor: "#1e293b" }, .55);
    if (t > C0 - .2 && t < 7.6) holofote(960, 430, 300, seg(t, C0 - .2, C0 + .3) * .8);
    palavraMascara("JÁ VAI COMEÇAR!", 960, 760, seg(t, wt(1, "comecar") - .55, wt(1, "comecar") + .4) * (1 - seg(t, 4.3, 4.6)), 76);
    clarao(t, 8.0, .5, "#fff");
  } };

iniciarVideo(CENAS);
