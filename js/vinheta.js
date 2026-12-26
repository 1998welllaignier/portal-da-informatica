/* ============================================================
   🎬📖 VINHETINHAS DE ETAPA — Prof. Welington Laignier (27/11/2026, aprovadas pelo professor)
   Antes do 🎬 vídeo da missão e da 📖 leitura guiada, uma mini vinheta no estilo Pixel Neon aparece AO MESMO TEMPO
   em todas as telas (alunos, projetor e professor), desenhada pelo próprio navegador (sem arquivo de vídeo).
   - 🎬 Vídeo (8 s): cortina fechada "HORA DO VÍDEO DA MISSÃO" → cortina abre "ATENÇÃO E SILÊNCIO / JÁ VAI COMEÇAR!"
     → contagem 3, 2, 1 (só na tela, com bip) → "VAI!" (bip mais agudo) → o vídeo começa sozinho.
   - 📖 Leitura (12 s): o livro abre "LEITURA GUIADA" → os 3 combinados (todos leem o mesmo trecho · a roleta sorteia
     quem lê · preste atenção: depois tem pergunta) → "QUEM SERÁ O PRIMEIRO?" com a roleta girando.
   SOM: só na janela que já toca o som da aula (projetor, nas 2 telas; o painel, na 1 tela). Os PCs dos alunos não têm som.
   Voz: Chilito (06/12/2026; antes Gemini/Charon), guardada em midia/vinhetas/. Efeitos da régua 5.7 (docs/CARDAPIO-ANIMACAO.md). Os bips são feitos aqui mesmo (Web Audio).
   Uso: P.vinheta.mostrar(host, { tipo: "video"|"leitura", em: <ms no relógio da aula>, dur: <ms> }, agora, { som: bool })
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const DUR = { video: 8000, leitura: 12000 };
  const VOZ = { video: "midia/vinhetas/voz-video.mp3?v=20261206a", leitura: "midia/vinhetas/voz-leitura.mp3?v=20261206a" };   // voz do Chilito (06/12/2026)
  const AM = "#ffc43c", AZ = "#5abeff", BR = "#f0f0f0", VM = "#e63c46";
  /* 🎬 desde 06/12/2026 a vinheta é um VÍDEO curtinho (estilo do vídeo dos efeitos, feito em ferramentas/animacao/videos/vinheta-*),
     tocado em sincronia em todas as telas; o desenho Pixel Neon abaixo continua como reserva, se o vídeo não carregar a tempo. */
  const WEBM = (() => { try { return !!document.createElement("video").canPlayType('video/webm; codecs="vp9, opus"'); } catch (e) { return false; } })();
  const EXT = WEBM ? "webm" : "mp4";   // Chrome/Edge/Firefox: WebM (VP9); quem não toca WebM recebe o MP4
  const MP4 = { video: `midia/vinhetas/vinheta-video.${EXT}?v=20261207c`, leitura: `midia/vinhetas/vinheta-leitura.${EXT}?v=20261207c` };
  const usaVideo = () => { try { return localStorage.getItem("portal:vinhetas-video") !== "0"; } catch (e) { return true; } };
  let aquecido = false;
  function aquecer() {   // baixa os dois vídeos com antecedência (ficam no cache do navegador), para a vinheta começar na hora
    if (aquecido || !usaVideo()) return; aquecido = true;
    Object.values(MP4).forEach(u => { try { fetch(u, { cache: "force-cache" }).catch(() => {}); } catch (e) {} });
  }
  /* ⚡ 26/12/2026 (varredura A62): antes os 2 vídeos (2,3 MB) baixavam em qualquer página, até no celular em casa. Agora só quando a aula da turma
     está iniciada: o aluno ao saber da aula (js/espera.js e js/palco.js), o painel e o projetor ao abrir a Aula ao vivo. "espalha" = até quantos ms
     esperar por sorteio, para os 30 computadores não pedirem todos juntos. Se não der tempo, vale o desenho de reserva. */
  const preparar = espalha => { if (aquecido || !ligada()) return; setTimeout(aquecer, 500 + Math.random() * (espalha || 0)); };
  const ease = u => u * u * (3 - 2 * u), cl = u => Math.max(0, Math.min(1, u));
  let fonteOk = null;
  const fonte = () => fonteOk = fonteOk || (window.FontFace ? new FontFace("VT323", "url(css/fontes/VT323.ttf)").load().then(f => { document.fonts.add(f); }).catch(() => {}) : Promise.resolve());
  const ligada = () => { if (!P.ajustes.v("vinhetas")) return false; try { return localStorage.getItem("portal:vinhetas") !== "0"; } catch (e) { return true; } };

  /* ---------- desenho (tela lógica 640 × 360; o canvas tem 1280 × 720) ---------- */
  /* ✨ efeitos da régua 5.7 (06/12/2026): parallax nas estrelas, easing com mola, mask reveal nos títulos, split text na fala,
     glow no que está sendo dito, motion blur nos números e na roleta, match cut (telão → relógio; roleta pequena → grande), grão fixo */
  const mola = u => u >= 1 ? 1 : 1 - Math.exp(-6 * u) * Math.cos(u * 14), eout = u => 1 - Math.pow(1 - u, 3), seg = (t, a, b) => cl((t - a) / (b - a));
  const ESTRELAS = Array.from({ length: 140 }, (_, i) => [(i * 137) % 640, (i * 89 + (i * i) % 37) % 300, i % 3]);
  const CAMADAS = [[.2, "#38427a", 1], [.55, "#788cdc", 1], [1.3, "#d2dcff", 2]];   // fundo devagar · meio · frente rápido
  let GRAO = null;
  function fundo(c, t) {
    const g = c.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, "#080a1e"); g.addColorStop(1, "#141638"); c.fillStyle = g; c.fillRect(0, 0, 640, 360);
    ESTRELAS.forEach(([x, y, k]) => { const [v, cor, tam] = CAMADAS[k]; c.fillStyle = cor; c.fillRect(Math.round((((x - t * 14 * v) % 640) + 640) % 640), y, tam, tam); });
  }
  function grao(c) {   // granulado fixo, bem leve (tira o "plástico"; fixo para não parecer chuvisco)
    if (!GRAO) { GRAO = document.createElement("canvas"); GRAO.width = 160; GRAO.height = 90; const g = GRAO.getContext("2d"), im = g.createImageData(160, 90);
      for (let i = 0; i < 160 * 90; i++) { const v = Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 255); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }
    c.save(); c.globalAlpha = .05; c.globalCompositeOperation = "overlay"; c.drawImage(GRAO, 0, 0, 640, 360); c.restore();
  }
  function brilho(c, x, y, r, cor, f) {
    if (f <= 0 || r <= 0) return; c.save(); c.globalCompositeOperation = "lighter";
    const g = c.createRadialGradient(x, y, 0, x, y, r * 1.6); g.addColorStop(0, cor.replace("A", (.55 * f).toFixed(3))); g.addColorStop(1, cor.replace("A", "0"));
    c.fillStyle = g; c.fillRect(x - r * 1.6, y - r * 1.6, r * 3.2, r * 3.2); c.restore();
  }
  function tarja(c, cx, y, partes, tam) {   // título em tarja escura, letra pixel estreita (tamanho em px da tela lógica)
    c.font = `${tam}px VT323, monospace`; c.textBaseline = "top"; const w = partes.reduce((s, [t]) => s + c.measureText(t).width, 0); let x = cx - w / 2;
    c.fillStyle = "#060814"; c.fillRect(Math.round(x - 8), Math.round(y - 3), Math.round(w + 16), Math.round(tam * .86));
    partes.forEach(([t, cor]) => { c.fillStyle = cor; c.fillText(t, x, y - tam * .1); x += c.measureText(t).width; });
  }
  function tarjaSobe(c, cx, y, partes, tam, k) {   // mask reveal: a tarja sobe de trás de uma linha amarela (com mola)
    if (k <= 0) return; c.font = `${tam}px VT323, monospace`; const w = partes.reduce((s2, [t2]) => s2 + c.measureText(t2).width, 0), lin = eout(cl(k * 3)), base = y + tam * .86;
    c.fillStyle = AM; c.fillRect(Math.round(cx - (w / 2 + 12) * lin), Math.round(base + 1), Math.round((w + 24) * lin), 2);
    c.save(); c.beginPath(); c.rect(cx - w / 2 - 14, y - 8, w + 28, tam * .86 + 9); c.clip(); tarja(c, cx, y + Math.round((1 - mola(cl(k))) * tam), partes, tam); c.restore();
  }
  function tarjaFala(c, cx, y, partes, tam, t) {   // split text: cada pedaço aparece no segundo em que a voz o diz
    c.font = `${tam}px VT323, monospace`; c.textBaseline = "top"; const ws = partes.map(([t2]) => c.measureText(t2).width), w = ws.reduce((a, b) => a + b, 0); if (t < partes[0][2] - .05) return;
    c.fillStyle = "#060814"; c.fillRect(Math.round(cx - w / 2 - 8), Math.round(y - 3), Math.round(w + 16), Math.round(tam * .86));
    let x = cx - w / 2; partes.forEach(([t2, cor, t0], i) => { const k = seg(t, t0 - .05, t0 + .15); if (k > 0) { c.save(); c.globalAlpha = k; c.fillStyle = cor; c.fillText(t2, x, y - tam * .1 + Math.round((1 - eout(k)) * 6)); c.restore(); } x += ws[i]; });
  }
  function nome(c) {
    const s = "PROF. WELINGTON LAIGNIER"; c.font = "20px VT323, monospace"; c.textBaseline = "top"; const w = c.measureText(s).width, x = 320 - w / 2, y = 330;
    c.fillStyle = "#000"; for (const dx of [-1.5, 0, 1.5]) for (const dy of [-1.5, 0, 1.5]) c.fillText(s, x + dx, y + dy);
    c.fillStyle = "#ffd628"; c.fillText(s, x, y);
  }
  function cinema(c, abre) {
    c.fillStyle = abre > .5 ? "#e6eeff" : "#141e3c"; c.fillRect(150, 60, 340, 190);
    for (const lado of [0, 1]) { const larg = Math.round(170 * (1 - abre)); if (larg <= 0) continue; const x0 = lado ? 490 - larg : 150;
      c.fillStyle = "#aa1e28"; c.fillRect(x0, 56, larg, 198); c.fillStyle = "#78101a"; for (let x = x0 + 6; x < x0 + larg; x += 12) c.fillRect(x, 56, 2, 198); }
    c.fillStyle = "#78101a"; c.fillRect(140, 46, 360, 12);
    for (let i = 0; i < 14; i++) { c.fillStyle = "#1e1e32"; c.fillRect(60 + i * 38, 290, 28, 30); c.fillStyle = "#3c325a"; c.fillRect(60 + i * 38, 284, 28, 8); }
  }
  function olho(c, x, y) { c.fillStyle = BR; c.strokeStyle = "#000"; c.beginPath(); c.ellipse(x, y, 18, 10, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#3c78f0"; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); c.fillStyle = "#000"; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
  function mudo(c, x, y) { c.fillStyle = "#283250"; c.fillRect(x - 16, y - 6, 8, 12); c.beginPath(); c.moveTo(x - 8, y - 6); c.lineTo(x + 2, y - 14); c.lineTo(x + 2, y + 14); c.lineTo(x - 8, y + 6); c.fill();
    c.strokeStyle = VM; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 8, y - 8); c.lineTo(x + 20, y + 8); c.moveTo(x + 20, y - 8); c.lineTo(x + 8, y + 8); c.stroke(); c.lineWidth = 1; }
  function contagem(c, u) {
    c.strokeStyle = "#c8c8dc"; c.lineWidth = 3; c.beginPath(); c.arc(320, 170, 100, 0, 7); c.stroke(); c.strokeStyle = "#787896"; c.lineWidth = 2; c.beginPath(); c.arc(320, 170, 80, 0, 7); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.moveTo(320, 60); c.lineTo(320, 280); c.moveTo(210, 170); c.lineTo(430, 170); c.stroke();
    c.fillStyle = "rgba(60,70,110,.85)"; c.beginPath(); c.moveTo(320, 170); c.arc(320, 170, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); c.fill();
  }
  function livro(c, x, y, ab) {
    c.fillStyle = "#faf4dc"; c.strokeStyle = "#000";
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + s * 90 * ab, y - 10); c.lineTo(x + s * 90 * ab, y + 90); c.lineTo(x, y + 100); c.closePath(); c.fill(); c.stroke(); }
    c.strokeStyle = "#b4aa8c"; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x - 78 * ab, y + 10 + i * 14); c.lineTo(x - 12, y + 12 + i * 14); c.moveTo(x + 12, y + 12 + i * 14); c.lineTo(x + 78 * ab, y + 10 + i * 14); c.stroke(); } c.lineWidth = 1;
  }
  const CORES = ["#e64650", "#ffc43c", "#5abeff", "#78dc8c", "#be78ff", "#ff8c3c"];
  function roleta(c, x, y, r, ang) {
    CORES.forEach((cor, i) => { c.fillStyle = cor; c.strokeStyle = "#000"; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, (ang + i * 60) * Math.PI / 180, (ang + (i + 1) * 60) * Math.PI / 180); c.closePath(); c.fill(); c.stroke(); });
    c.fillStyle = BR; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 8, y - r - 14); c.lineTo(x + 8, y - r - 14); c.lineTo(x, y - r + 4); c.closePath(); c.fill(); c.stroke();
  }
  function interrog(c, x, y) { c.fillStyle = "#8c50dc"; c.strokeStyle = "#000"; c.fillRect(x - 22, y - 22, 44, 44); c.strokeRect(x - 22, y - 22, 44, 44); c.fillStyle = BR; c.font = "40px VT323, monospace"; c.textBaseline = "middle"; c.textAlign = "center"; c.fillText("?", x, y); c.textAlign = "left"; }
  const sobe = (t, t0) => Math.round(9 * (1 - ease(cl((t - t0) / .3))));

  /* 🎬 VÍDEO — voz do Chilito (voz-vinheta-video-v1, 06/12/2026): 0,00 "Hora do vídeo da missão!" · 1,62 "Atenção e silêncio…" · 3,31 "que já vai começar!" (fim 4,36)
     · match cut 4,45–4,75 (o telão vira o relógio) · contagem 4,6 / 5,6 / 6,6 · VAI! 7,6 */
  function quadroVideo(c, t) {
    fundo(c, t);
    if (t < 4.6) { const abre = mola(seg(t, 1.55, 2.35)); cinema(c, cl(abre));
      if (abre > .6) { const kO = seg(t, 1.62, 2.0), kM = seg(t, 2.3, 2.7);   // glow no que está sendo dito: primeiro os olhos, depois o silêncio
        brilho(c, 250, 150, 34, "rgba(255,230,150,A)", kO * (t < 2.3 ? 1 : .45)); brilho(c, 390, 150, 34, "rgba(255,230,150,A)", kM);
        olho(c, 250, 150); mudo(c, 390, 150); c.font = "17px VT323, monospace"; c.fillStyle = "#141e3c"; c.textBaseline = "top"; c.fillText("OLHOS NA TELA", 215, 170); c.fillText("SEM CONVERSA", 350, 170); }
      brilho(c, 320, 150, 130 * cl(abre), "rgba(200,220,255,A)", cl(abre));
      if (t < 1.55) { brilho(c, 380, 38, 40, "rgba(255,196,60,A)", seg(t, .55, .9)); tarjaSobe(c, 320, 20, [["HORA DO ", BR], ["VÍDEO", AM], [" DA MISSÃO", BR]], 36, seg(t, .0, .55)); }
      else tarjaFala(c, 320, 20, [["ATENÇÃO E ", BR, 1.62], ["SILÊNCIO", AM, 2.3]], 36, t);
      tarjaSobe(c, 320, 260, [["JÁ VAI COMEÇAR!", AZ]], 32, seg(t, 3.25, 3.75));
      const m = seg(t, 4.45, 4.75); if (m > 0) {   // match cut: o telão encolhe e vira o círculo do relógio
        const e = eout(m), x = 150 + (220 - 150) * e, y = 60 + (70 - 60) * e, w = 340 + (200 - 340) * e, h = 190 + (200 - 190) * e;
        c.save(); c.fillStyle = "#0c1230"; c.strokeStyle = "#c8c8dc"; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y, w, h, 100 * e); c.fill(); c.stroke(); c.restore(); }
    } else { const PASSOS = [[4.6, "3"], [5.6, "2"], [6.6, "1"], [7.6, "VAI!"]]; const [a0, n] = PASSOS.filter(p => t >= p[0] - .1).pop() || PASSOS[0];
      contagem(c, cl((t - a0 + .1) / 1)); brilho(c, 320, 170, 80, "rgba(255,230,150,A)", n === "VAI!" ? 1.3 : .9);
      const esc = q => 1 + .6 * (1 - eout(cl((q - a0 + .1) / .28))), tam = n === "VAI!" ? 100 : 130;
      c.textBaseline = "middle"; c.textAlign = "center";
      for (let r = 3; r >= 1; r--) { const q = t - r * .03, s2 = esc(q); if (s2 < 1.05) continue; c.globalAlpha = .18 * (4 - r) / 3; c.font = `${tam * s2 * 1.04}px VT323, monospace`; c.fillStyle = n === "VAI!" ? AM : BR; c.fillText(n, 320, 172); }   // motion blur: rastro do número chegando
      c.globalAlpha = 1; c.font = `${tam * esc(t)}px VT323, monospace`; c.fillStyle = n === "VAI!" ? AM : BR; c.fillText(n, 320, 172); c.textAlign = "left";
      tarja(c, 320, 20, [["JÁ VAI COMEÇAR!", AZ]], 32); }
    grao(c); nome(c);
  }
  /* 📖 LEITURA — voz do Chilito (voz-vinheta-leitura-v1, 06/12/2026): 0,00 título · 1,71 "Todos leem…" · 3,66 "A roleta…" · 5,52 "…tem pergunta" · 6,90 "prestem atenção!"
     · 8,21 "Quem será o primeiro?" (fim 9,36) · match cut 8,2–8,8 (a roleta pequena vem para o centro) · a roleta freia até ~11,6 */
  const ITENS = [1.71, 3.66, 5.52];
  function quadroLeitura(c, t) {
    fundo(c, t);
    if (t < 1.66) { const ab = mola(seg(t, .1, .9)); brilho(c, 320, 165, 120 * cl(ab), "rgba(255,230,150,A)", cl(ab)); livro(c, 320, 110, Math.max(.05, ab)); tarjaSobe(c, 320, 20, [["LEITURA ", BR], ["GUIADA", AM]], 40, seg(t, .05, .6)); }
    else {
      const v = ITENS.map(a => seg(t, a - .05, a + .3)), atual = t < ITENS[1] ? 0 : t < ITENS[2] ? 1 : 2, pisca = t > 6.9 && t < 7.9 && Math.floor(t * 6) % 2 === 0;
      const sai = seg(t, 8.15, 8.6), mc = seg(t, 8.2, 8.8);   // no "Quem será o primeiro?", os combinados saem e a roleta 2 vem para o centro
      const luz = i => (i === atual ? 1 : .35) * (1 - sai);   // glow só no combinado que está sendo dito
      if (sai < 1) { c.save(); c.globalAlpha = 1 - sai;
        tarjaSobe(c, 320, 20, [["COMO ", BR], ["FUNCIONA", AM]], 32, seg(t, 1.66, 2.1));
        if (v[0]) { brilho(c, 110, 165, 50, "rgba(255,230,150,A)", luz(0) * v[0]); livro(c, 110, 120, .45 * mola(v[0])); tarjaFala(c, 110, 235, [["1. TODOS LEEM", BR, 1.71]], 20, t); tarjaFala(c, 110, 258, [["O MESMO TRECHO", BR, 2.3]], 20, t); }
        if (v[2]) { brilho(c, 530, 165, pisca ? 66 : 50, "rgba(190,140,255,A)", (pisca ? 1.4 : 1) * luz(2) * v[2]); c.save(); c.translate(530, 165); const z = mola(v[2]); c.scale(z, z); interrog(c, 0, 0); c.restore();
          tarjaFala(c, 530, 235, [["3. PRESTE ", BR, 6.9], ["ATENÇÃO", pisca ? VM : AM, 7.25]], 20, t); tarjaFala(c, 530, 258, [["DEPOIS TEM PERGUNTA", BR, 5.52]], 20, t); }
        if (v[1]) { tarjaFala(c, 320, 235, [["2. A ", BR, 3.66], ["ROLETA", AM, 3.85]], 20, t); tarjaFala(c, 320, 258, [["SORTEIA QUEM LÊ", BR, 4.4]], 20, t); }
        c.restore(); }
      if (v[1]) {   // a roleta: pequena no combinado 2 → match cut para o centro → gira e FREIA (easing) com rastro (motion blur)
        const e = eout(mc), x = 320, y = 165 + (175 - 165) * e, r = (46 + (80 - 46) * e) * (t < 8.2 ? mola(v[1]) : 1);
        brilho(c, x, y, r + 10, t < 8.2 ? "rgba(255,230,150,A)" : "rgba(255,255,255,A)", t < 8.2 ? luz(1) : .7 + .3 * mc);
        const ang = q => q < 8.2 ? 20 + (q - 3.66) * 120 : 20 + (8.2 - 3.66) * 120 + 1700 * eout(seg(q, 8.2, 11.6));
        const vel = Math.abs(ang(t) - ang(t - .03)) / .03;
        if (vel > 250) for (let k = 3; k >= 1; k--) { c.save(); c.globalAlpha = .16 * (4 - k) / 3; roleta(c, x, y, r, ang(t - k * .025)); c.restore(); }
        roleta(c, x, y, r, ang(t)); }
      if (t >= 8.15) tarjaSobe(c, 320, 20, [["QUEM SERÁ O ", BR], ["PRIMEIRO", AM], ["?", BR]], 32, seg(t, 8.15, 8.7));
    }
    grao(c); nome(c);
  }

  /* ---------- som (bips da contagem + voz) ---------- */
  function bips(tipo, t0) {   // agenda os bips a partir de agora (t0 = segundos já passados da vinheta)
    if (tipo !== "video") return null;
    let ac; try { ac = (P.sons && P.sons.ctx && P.sons.ctx()) || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume().catch(() => {}); } catch (e) { return null; }
    const mg = ac.createGain(); mg.connect(ac.destination);   // um "volume geral" desta vinheta: ⏭ pular desliga tudo de uma vez
    const bip = (quando, f, d, vol) => { const at = ac.currentTime + quando - t0; if (at < ac.currentTime - .05) return;
      const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o2.frequency.value = f * 2; o.connect(g); o2.connect(g); g.connect(mg);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .005); g.gain.exponentialRampToValueAtTime(.001, at + d); o.start(at); o2.start(at); o.stop(at + d + .05); o2.stop(at + d + .05); };
    [4.6, 5.6, 6.6].forEach(q => bip(q, 880, .18, .25)); bip(7.6, 1320, .6, .32);
    return mg;
  }

  /* ---------- mostrar ---------- */
  function mostrar(host, vin, agora, op) {
    op = op || {}; if (!host || !vin || !vin.tipo || !vin.em) return;
    const dur = vin.dur || DUR[vin.tipo] || 8000, fim = vin.em + dur;
    if (agora() >= fim - 150) return parar(host);
    const chave = vin.tipo + vin.em; if (host._vin && host._vin.chave === chave) { host._vin.fim = fim; return; }
    parar(host);
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const ov = document.createElement("div"); ov.className = "vin-ov"; ov.setAttribute("aria-label", vin.tipo === "video" ? "Vinheta: hora do vídeo" : "Vinheta: leitura guiada");
    ov.innerHTML = `<canvas width="1280" height="720"></canvas>`; host.appendChild(ov);
    const cv = ov.querySelector("canvas"), c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const V = host._vin = { chave, fim, ov, raf: 0, audio: null };
    if (usaVideo() && MP4[vin.tipo]) {   // 🎬 caminho principal: o vídeo da vinheta, sincronizado pelo relógio da aula
      const vd = document.createElement("video"); vd.src = MP4[vin.tipo]; vd.playsInline = true; vd.preload = "auto"; vd.muted = !op.som;
      if (!op.som) vd.setAttribute("muted", ""); else vd.removeAttribute("muted");
      ov.appendChild(vd); V.video = vd;
      const tAula = () => Math.max(0, (agora() - vin.em) / 1000);
      let comecou = false;
      const tocar = () => { if (host._vin !== V) return; try { vd.currentTime = tAula(); } catch (e) {}
        vd.play().then(() => { comecou = true; }).catch(() => { vd.muted = true; vd.play().then(() => { comecou = true; }).catch(() => {}); }); };
      const espera = vin.em - agora(); espera > 0 ? setTimeout(tocar, espera) : tocar();
      const segue = () => { if (host._vin !== V) return; if (agora() >= V.fim) return parar(host);
        if (comecou && !vd.paused && Math.abs(vd.currentTime - tAula()) > .3) { try { vd.currentTime = tAula(); } catch (e) {} }   // corrige atraso
        V.raf = requestAnimationFrame(segue); };
      V.raf = requestAnimationFrame(segue);
      // reserva: se em 1,2 s o vídeo não começou (internet lenta, arquivo faltando), volta para o desenho Pixel Neon
      V.reserva = setTimeout(() => { if (host._vin !== V || comecou) return; try { vd.pause(); vd.remove(); } catch (e) {} V.video = null; cancelAnimationFrame(V.raf); desenhar(host, vin, agora, op, V, c); }, Math.max(0, espera) + 1200);
      vd.addEventListener("error", () => { if (host._vin !== V || comecou) return; clearTimeout(V.reserva); try { vd.remove(); } catch (e) {} V.video = null; cancelAnimationFrame(V.raf); desenhar(host, vin, agora, op, V, c); });
      return;
    }
    desenhar(host, vin, agora, op, V, c);
  }
  /* reserva (e o modo antigo): a vinheta desenhada pelo navegador, com a voz e os bips separados */
  function desenhar(host, vin, agora, op, V, c) {
    const ov = V.ov;
    if (op.som) {   // 🔊 só na janela que toca o som da aula
      const t0 = Math.max(0, (agora() - vin.em) / 1000);
      try { if (t0 < 1.5) { const a = new Audio(VOZ[vin.tipo]); a.volume = 1; V.audio = a; const vai = () => { a.currentTime = Math.max(0, (agora() - vin.em) / 1000); a.play().catch(() => {}); };
        const espera = vin.em - agora(); espera > 0 ? setTimeout(vai, espera) : vai(); } } catch (e) {}
      V.ac = bips(vin.tipo, Math.max(0, (agora() - vin.em) / 1000));
    }
    fonte().then(() => {
      const pinta = () => { if (!ov.isConnected) return; const t = (agora() - vin.em) / 1000;
        if (agora() >= V.fim) return parar(host);
        c.setTransform(2, 0, 0, 2, 0, 0); (vin.tipo === "video" ? quadroVideo : quadroLeitura)(c, Math.max(0, t));
        const fe = cl((t - (V.fim - vin.em) / 1000 + .35) / .35); if (fe > 0) { c.fillStyle = `rgba(255,255,255,${fe})`; c.fillRect(0, 0, 640, 360); }   // clarão no fim
        V.raf = requestAnimationFrame(pinta); };
      pinta(); });
  }
  function parar(host) {
    const V = host && host._vin; if (!V) return; host._vin = null; cancelAnimationFrame(V.raf); clearTimeout(V.reserva);
    try { if (V.video) { V.video.pause(); V.video.removeAttribute("src"); V.video.load(); } } catch (e) {}
    try { if (V.audio) { V.audio.pause(); V.audio.src = ""; } } catch (e) {} try { if (V.ac) V.ac.disconnect(); } catch (e) {} if (V.ov && V.ov.isConnected) V.ov.remove();
  }
  P.vinheta = { mostrar, parar, ligada, DUR, aquecer, preparar, ativa: host => !!(host && host._vin) };
})();
