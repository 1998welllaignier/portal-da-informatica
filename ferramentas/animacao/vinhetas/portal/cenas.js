/* 🎞️ VINHETA "O PORTAL ABRE" (amostra de 23/12/2026)
   No escuro, um monitor se desenha e liga; ícones de informática saem da tela e giram em órbita, voltam para dentro,
   a tela vira o PORTAL DA INFORMÁTICA (letras-janela), a câmera entra na tela e aparece o cartão da missão
   com o professor. 7 s. */
const CENAS = [];
const T_LIGA = 1.1, T_SAI = 1.75, T_VOLTA = 3.05, T_LOGO = 4.0, T_ENTRA = 5.6, T_CARTAO = 5.95, T_PROF = 6.5; // 10 s (pedido do professor: com calma)
const MX = 960, MY = 470, MW = 760, MH = 450;   // o monitor
const ICONES = ["🖱️", "⌨️", "📶", "🧩", "🔒", "☁️", "🤖", "🌐", "💾", "📱"];

function ceu(t, luz) {
  const gr = g.createRadialGradient(MX, MY, 60, MX, MY, 1300); gr.addColorStop(0, `rgb(${30 + 40 * luz},${50 + 50 * luz},${110 + 60 * luz})`); gr.addColorStop(1, "#070d22");
  g.fillStyle = gr; g.fillRect(-600, -600, W + 1200, H + 1200);
  for (let i = 0; i < 90; i++) { const x = hash(i) * W, y = hash(i + 40) * H, a = .25 + .5 * Math.abs(Math.sin(t * (1 + hash(i + 3) * 2) + i)); g.fillStyle = `rgba(191,219,254,${a})`; g.fillRect(x, y, 2 + (i % 3), 2 + (i % 3)); }
  // anéis de luz saindo do centro (depois que a tela liga)
  if (luz > 0) for (let i = 0; i < 5; i++) { const f = ((t * .35 + i / 5) % 1); g.strokeStyle = `rgba(125,211,252,${(1 - f) * .25 * luz})`; g.lineWidth = 3; g.beginPath(); g.ellipse(MX, MY, 300 + f * 900, (300 + f * 900) * .42, 0, 0, 7); g.stroke(); }
}
/** o monitor: o contorno se desenha (k0), a tela liga como TV antiga (k1) e mostra o que for */
function monitor(t, k0, k1, dentro) {
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // contorno se desenhando
  const per = 2 * (MW + MH), L = per * eout(k0);
  g.strokeStyle = "#93c5fd"; g.lineWidth = 10; g.shadowColor = "#60a5fa"; g.shadowBlur = 24 * k0; g.setLineDash([L, per]); rr(MX - MW / 2, MY - MH / 2, MW, MH, 34); g.stroke(); g.setLineDash([]); g.shadowBlur = 0;
  const kp = seg(k0, .6, 1); if (kp > 0) { g.globalAlpha = kp; g.fillStyle = "#1e293b"; g.strokeStyle = "#93c5fd"; g.lineWidth = 8; rr(MX - 50, MY + MH / 2, 100, 70, 10); g.fill(); g.stroke(); rr(MX - 170, MY + MH / 2 + 62, 340, 26, 13); g.fill(); g.stroke(); g.globalAlpha = 1; }
  // tela
  g.save(); rr(MX - MW / 2 + 16, MY - MH / 2 + 16, MW - 32, MH - 32, 22); g.clip();
  g.fillStyle = "#0b1229"; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH);
  if (k1 > 0) { const lin = seg(k1, 0, .45), abre = seg(k1, .4, 1); // linha branca → abre na vertical
    if (abre <= 0) { g.fillStyle = "#fff"; g.fillRect(MX - (MW / 2) * eout(lin), MY - 3, MW * eout(lin), 6); }
    else { const h = (MH - 32) * eout(abre); g.save(); g.beginPath(); g.rect(MX - MW / 2, MY - h / 2, MW, h); g.clip();
      const gr = g.createLinearGradient(0, MY - MH / 2, 0, MY + MH / 2); gr.addColorStop(0, "#2563eb"); gr.addColorStop(1, "#7c3aed"); g.fillStyle = gr; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH);
      g.fillStyle = `rgba(255,255,255,${.6 * (1 - abre)})`; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH); if (dentro) dentro(); g.restore(); } }
  g.restore();
  // brilho de vidro
  g.fillStyle = "rgba(255,255,255,.06)"; g.beginPath(); g.moveTo(MX - MW / 2 + 30, MY - MH / 2 + 20); g.lineTo(MX - 60, MY - MH / 2 + 20); g.lineTo(MX - 260, MY + MH / 2 - 20); g.lineTo(MX - MW / 2 + 30, MY + MH / 2 - 20); g.fill();
  g.restore();
}
/** posição do ícone i: sai da tela, gira em órbita (frente/trás) e volta para dentro */
function posIcone(i, t) {
  const n = ICONES.length, a0 = i / n * Math.PI * 2, ks = eout(seg(t, T_SAI + i * .05, T_SAI + i * .05 + .6)), kv = ein(seg(t, T_VOLTA + i * .03, T_VOLTA + i * .03 + .45));
  const u = t - T_SAI, a = a0 + u * 2.2 + u * u * 1.6, R = 640 * ks * (1 - kv), x = MX + Math.cos(a) * R, y = MY - 30 + Math.sin(a) * R * .3, prof = Math.sin(a); // gira cada vez mais rápido ("carregando"); prof > 0 = na frente
  return { x, y, prof, z: (.55 + .45 * ks) * (1 - .7 * kv) * (1 + .28 * prof), vis: t > T_SAI + i * .05 && kv < 1 };
}
function icone(i, t, frente) {
  const p = posIcone(i, t); if (!p.vis || (p.prof > 0) !== frente) return;
  ((desenha) => desenha(p.x, p.y))((x, y) => { const s = p.z;
    g.save(); g.globalAlpha *= .75 + .25 * p.prof; brilho(x, y, 90 * s, .6, t, "125,211,252"); g.fillStyle = "#fff"; g.strokeStyle = "#1d4ed8"; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 64 * s, 0, 7); g.fill(); g.stroke(); emo(ICONES[i], x, y, 76 * s); g.restore(); });
}
function logoNaTela(t) { // PORTAL DA INFORMÁTICA com letras-janela (dentro das letras, o céu de ícones passando)
  const k = seg(t, T_LOGO, T_LOGO + .5); if (k <= 0) return;
  letraJanela("PORTAL", MX, MY - 60, 150, k, (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#fb923c"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
    c2.fillStyle = "rgba(255,255,255,.28)"; for (let i = -2; i < 12; i++) { const x = i * 90 + ((tt * 160) % 90); c2.beginPath(); c2.moveTo(x, 0); c2.lineTo(x + 40, 0); c2.lineTo(x - 20, h); c2.lineTo(x - 60, h); c2.fill(); } }, t); // letras lisas, só um brilho correndo dentro
  { const kd = seg(t, T_LOGO + .2, T_LOGO + .6); if (kd > 0) { g.save(); g.globalAlpha = kd; tituloGrande("DA INFORMÁTICA", MX, MY + 95 + (1 - eout(kd)) * 40, 72, MW - 80); g.restore(); } } // entra inteiro, subindo com fade
}
function cartao(t) {
  const k = seg(t, T_CARTAO, T_CARTAO + .5); if (k <= 0) return; const y = lerp(-300, 330, back(k)); // desce com uma sobra só
  g.save(); g.translate(MX, y); g.rotate(Math.sin(t * 1.2) * .008);
  const CW = 1400, CH = 360; g.fillStyle = "rgba(7,13,34,.35)"; rr(-CW / 2 + 12, -CH / 2 + 16, CW, CH, 44); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = "#1d4ed8"; g.lineWidth = 10; rr(-CW / 2, -CH / 2, CW, CH, 44); g.fill(); g.stroke();
  const gr = g.createLinearGradient(-CW / 2, 0, CW / 2, 0); gr.addColorStop(0, "#2563eb"); gr.addColorStop(1, "#7c3aed"); g.fillStyle = gr; rr(-CW / 2, -CH / 2, CW, 92, [44, 44, 0, 0]); g.fill();
  txt(VN.missao, 0, -CH / 2 + 48, 50, 900, "#fff");
  const kt = seg(t, T_CARTAO, T_CARTAO + .4); // o título já vem com o cartão
  if (kt > 0) { g.save(); g.beginPath(); g.rect(-CW / 2 + 20, -CH / 2 + 96, CW - 40, 190); g.clip(); g.translate(0, (1 - EASE.mola(cl(kt * 1.1))) * 180); tituloGrande(VN.titulo, 0, 20, 108, CW - 160); g.restore(); }
  pilula(VN.serie, 0, CH / 2 - 48, seg(t, T_CARTAO + .55, T_CARTAO + .9), "#1d4ed8", 34, "#fff");
  g.restore();
}
function profFaixa(t) {
  const k = seg(t, T_PROF, T_PROF + .6); if (k <= 0) return;
  // o professor entra pela direita, acenando, e a faixa com o nome entra pela esquerda
  const P = pose(t, [[T_PROF, "animada"], [T_PROF + .9, "feliz"]]); if (t < T_PROF + .9) P.bd = [2.6 + Math.sin(t * 9) * .3, .3];
  brilho(1540, 800, 320, .7 * k, t, "125,211,252");
  g.fillStyle = "rgba(7,13,34,.3)"; g.beginPath(); g.ellipse(1540, 1018, 70 * k, 13 * k, 0, 0, 7); g.fill();
  personagem(PROF, lerp(2150, 1540, eout(k)), 905, .74, P, t, null, { passo: k < 1 ? Math.sin(t * 16) * 3 : 0 }); // entra correndo pela direita, já de corpo inteiro
  const kf = seg(t, T_PROF + .15, T_PROF + .6), x = lerp(-700, 860, back(kf));
  g.save(); g.translate(x, 900); /* a faixa do nome perto do professor */ g.font = `900 56px ${F}`; const w = g.measureText("Prof. Welington Laignier").width + 120;
  g.fillStyle = "rgba(7,13,34,.35)"; rr(-w / 2 + 8, -46 + 10, w, 92, 46); g.fill(); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-w / 2, -46, w, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 0, 3, 56, 900, NAVY); g.restore();
}
CENAS[0] = { chip: "",
  sons() { const s = [[.05, "zum"], [T_LIGA, "bip"], [T_LIGA + .25, "ding"], [T_SAI, "whoosh"], [T_SAI + .6, "voa"], [T_VOLTA, "desce"], [T_LOGO - .04, "ding"], [T_LOGO, "festa"], [T_ENTRA, "whoosh"], [T_CARTAO, "pop"], [T_CARTAO + .3, "ding"], [T_PROF, "sino"], [T_PROF + .2, "pop"]];
    ICONES.forEach((_, i) => s.push([T_SAI + i * .05, "toque"])); return s; },
  draw(t) {
    const kE = eio(seg(t, T_ENTRA, T_CARTAO + .1)); // a câmera entra na tela do monitor
    const z = lerp(1, 3.1, kE) * (1 + .06 * ein(seg(t, FIM - .7, FIM))); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(MX, MY); g.scale(z, z); g.translate(-MX, -MY);
    const luz = seg(t, T_LIGA + .2, T_LIGA + .8);
    ceu(t, luz);
    ICONES.forEach((_, i) => icone(i, t, false));   // os de trás
    monitor(t, seg(t, .05, T_LIGA), seg(t, T_LIGA, T_LIGA + .7), () => {
      // dentro da tela: grade andando e, depois, o logo
      g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 2; for (let x = MX - MW / 2 + ((t * 40) % 40); x < MX + MW / 2; x += 40) { g.beginPath(); g.moveTo(x, MY - MH / 2); g.lineTo(x, MY + MH / 2); g.stroke(); }
      for (let y = MY - MH / 2 + ((t * 40) % 40); y < MY + MH / 2; y += 40) { g.beginPath(); g.moveTo(MX - MW / 2, y); g.lineTo(MX + MW / 2, y); g.stroke(); }
      const kp = seg(t, T_LOGO - .1, T_LOGO + .03); if (kp > 0 && kp < 1) { g.fillStyle = `rgba(255,255,255,${Math.sin(kp * Math.PI)})`; g.fillRect(MX - MW / 2, MY - MH / 2, MW, MH); } // clarão curtinho quando os ícones entram (no som)
    });
    logoNaTela(t);
    ICONES.forEach((_, i) => icone(i, t, true));    // os da frente
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (kE > .55) { g.fillStyle = `rgba(37,99,235,${seg(kE, .55, .72)})`; g.fillRect(0, 0, W, H); /* cobre rápido: sem PORTAL fantasma */ // dentro da tela: o fundo azul do portal
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#1d4ed8"); gr.addColorStop(1, "#6d28d9"); g.globalAlpha = seg(kE, .55, .72); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
      [[120, 120], [1800, 110], [110, 620], [1810, 560], [600, 1010], [1250, 1020], [330, 840], [1200, 620]].forEach(([x, y], i) => { g.globalAlpha = .16 * seg(kE, .55, 1); emo(ICONES[i % ICONES.length], x + Math.sin(t * .8 + i) * 18, y + Math.cos(t * .7 + i) * 14, 92, Math.sin(t + i) * .2); }); g.globalAlpha = 1; } // ícones de fundo em lugares fixos, longe dos textos
    cartao(t); profFaixa(t);
    // fim: corta na batida (sem clarão)
  } };
