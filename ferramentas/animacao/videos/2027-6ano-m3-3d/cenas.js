/* ============================================================================
   6º ano · Missão 3 · HARDWARE E SOFTWARE: A BANDA DO COMPUTADOR! — animação em código (20/12/2026)
   MUNDO DO VÍDEO: um palco de show. Os instrumentos são o hardware (as peças que dá para pegar), a
   música que sai deles é o software (dá para ver funcionando, não dá para pegar), o maestro é o
   sistema operacional e cada música do repertório é um aplicativo. O Kauã acha que o celular quebrou;
   no fim descobre que quem travou foi a "música" (o jogo).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v2).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
// Lara e Kauã: os personagens fixos do 6º, definidos na biblioteca (mundo-tv.js)
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const kaua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }

/* ---------------- o palco ---------------- */
function palco(t, cam, luzes) {
  fundoCor("#1e1b4b", "#3b0764");
  camCamada(cam[0], cam[1], cam[2], t, .4);
  // holofotes do fundo
  for (let i = 0; i < 4; i++) { const a = Math.sin(t * .8 + i * 1.7) * .35, x = 200 + i * 520; g.save(); g.translate(x, -40); g.rotate(a); const gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, `rgba(253,224,71,${.28 * (luzes == null ? 1 : luzes)})`); gr.addColorStop(1, "rgba(253,224,71,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(-30, 0); g.lineTo(30, 0); g.lineTo(220, 900); g.lineTo(-220, 900); g.fill(); g.restore(); }
  camCamada(cam[0], cam[1], cam[2], t, .7);
  // cortinas
  g.fillStyle = "#b91c1c"; g.strokeStyle = NAVY; g.lineWidth = 6; for (const lado of [-1, 1]) { g.beginPath(); const x0 = lado < 0 ? -400 : 2320; g.moveTo(x0, -100); g.lineTo(960 + lado * 760, -100); g.quadraticCurveTo(960 + lado * 700, 400, 960 + lado * (820 + 20 * Math.sin(t)), 900); g.lineTo(x0, 900); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = "#991b1b"; g.fillRect(-400, -100, 2720, 70);
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#92400e"; g.fillRect(-2000, 760, 6000, 1400); g.fillStyle = "#b45309"; g.fillRect(-2000, 756, 6000, 18);
  g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 3; for (let x = -1800; x < 3800; x += 160) { g.beginPath(); g.moveTo(x, 774); g.lineTo(x - 120, 1100); g.stroke(); }
}
function quarto(t, cam) {
  fundoCor("#c7d2fe", "#e0e7ff");
  camCamada(cam[0], cam[1], cam[2], t, .5);
  g.fillStyle = "#ede9fe"; g.fillRect(-1200, 0, 4400, 760);
  g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1480, 130, 300, 230, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(1630, 130); g.lineTo(1630, 360); g.moveTo(1480, 245); g.lineTo(1780, 245); g.stroke();
  camCamada(cam[0], cam[1], cam[2], t, 1);
  g.fillStyle = "#a16207"; g.fillRect(-2000, 760, 6000, 1400); g.fillStyle = "#854d0e"; g.fillRect(-2000, 756, 6000, 10);
  // a cama
  g.fillStyle = "#60a5fa"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(1300, 600, 520, 170, 20); g.fill(); g.stroke(); g.fillStyle = "#fff"; rr(1330, 570, 160, 70, 26); g.fill(); g.stroke(); g.fillStyle = "#1d4ed8"; g.fillRect(1300, 760, 30, 60); g.fillRect(1790, 760, 30, 60);
}
/* instrumentos (hardware) */
function guitarra(x, y, s, t, toca) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.5 + Math.sin(t * 6) * .04 * toca); g.fillStyle = "#f97316"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 60, 70, 80, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -20, 52, 56, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#1e293b"; g.beginPath(); g.arc(0, 30, 18, 0, 7); g.fill(); g.fillStyle = "#a16207"; g.fillRect(-10, -220, 20, 200); g.strokeRect(-10, -220, 20, 200); g.fillStyle = "#78350f"; rr(-18, -260, 36, 50, 8); g.fill(); g.stroke(); g.restore(); }
function bateria(x, y, s, t, toca) { const b = Math.abs(Math.sin(t * 8)) * toca; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#e11d48"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 40, 110, 100, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.ellipse(0, 40, 72, 64, 0, 0, 7); g.fill(); g.stroke();
  [[-150, -60], [150, -60]].forEach(([dx, dy], i) => { g.fillStyle = "#fde047"; g.beginPath(); g.ellipse(dx, dy - (i ? b : 0) * 8, 70, 16, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#64748b"; g.fillRect(dx - 4, dy, 8, 140); }); g.restore(); }
function teclado(x, y, s, t, toca) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-170, -40, 340, 80, 12); g.fill(); g.stroke(); for (let i = 0; i < 10; i++) { const on = toca > 0 && Math.floor(t * 6) % 10 === i; g.fillStyle = on ? YEL : "#fff"; g.fillRect(-160 + i * 32, -28, 28, 58); } g.fillStyle = "#64748b"; g.fillRect(-140, 40, 12, 120); g.fillRect(128, 40, 12, 120); g.restore(); }
/** notas musicais (o software): saem do ponto (x, y) e sobem; forca 0..1 */
function notas(x, y, t, forca, cor) { if (forca <= 0) return; for (let i = 0; i < 6; i++) { const u = (t * .5 + i / 6) % 1, nx = x + Math.sin(u * 6 + i) * 70, ny = y - u * 300; g.save(); g.globalAlpha *= forca * (1 - u); g.translate(nx, ny); g.rotate(Math.sin(t * 3 + i) * .3); txtC(i % 2 ? "♪" : "♫", 0, 0, 64, cor || "#fde047"); g.restore(); } }
function maestro(x, y, s, t, rege) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-70, -150, 140, 190, 30); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-20, -150); g.lineTo(0, -100); g.lineTo(20, -150); g.fill(); g.fillStyle = "#e0ac7e"; g.beginPath(); g.arc(0, -200, 54, 0, 7); g.fill(); g.stroke(); g.fillStyle = NAVY; g.beginPath(); g.arc(-18, -205, 6, 0, 7); g.arc(18, -205, 6, 0, 7); g.fill(); g.beginPath(); g.arc(0, -185, 16, .2, Math.PI - .2); g.stroke();
  const a = -1 + Math.sin(t * 5) * .6 * rege; g.save(); g.translate(60, -120); g.rotate(a); g.strokeStyle = NAVY; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(80, 0); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.moveTo(80, 0); g.lineTo(190, 0); g.stroke(); g.restore(); g.restore(); }
function celular(x, y, s, t, dentro, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.fillStyle = NAVY; rr(-110, -200, 220, 400, 34); g.fill(); g.save(); g.beginPath(); g.rect(-96, -180, 192, 360); g.clip(); g.fillStyle = "#38bdf8"; g.fillRect(-96, -180, 192, 360); if (dentro) dentro(); g.restore(); g.restore(); }
function rodinha(x, y, r, t) { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t * 6; g.fillStyle = `rgba(255,255,255,${.25 + .75 * i / 8})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .22, 0, 7); g.fill(); } }
function chip(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#eab308"; for (let n = 0; n < 6; n++) { const p = -50 + n * 20; g.fillRect(p - 4, -70, 8, 140); g.fillRect(-70, p - 4, 140, 8); } g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-52, -52, 104, 104, 10); g.fill(); g.stroke(); g.fillStyle = "#94a3b8"; rr(-30, -30, 60, 60, 6); g.fill(); g.restore(); }
function pendrive(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-22, -100, 44, 40, 4); g.fill(); g.stroke(); g.fillStyle = "#2563eb"; rr(-36, -64, 72, 140, 16); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 40, 12, 0, 7); g.fill(); g.restore(); }
function cabo(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = NAVY; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(-80, 60); g.bezierCurveTo(-40, -60 + Math.sin(t * 3) * 10, 40, 80, 70, -40); g.stroke(); g.strokeStyle = "#475569"; g.lineWidth = 7; g.stroke(); g.fillStyle = "#64748b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(56, -80, 30, 46, 6); g.fill(); g.stroke(); g.restore(); }

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.4, "pop"], [1, "tique"], [1.5, "tique"], [wt(0, "banda") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 560, .86], [FIMC[0], 960, 600, .78, "out"]]);
    palco(t, cam, 1);
    guitarra(560, 560, .9, t, 1); bateria(960, 620, .8, t, 1); teclado(1380, 600, .9, t, 1); notas(960, 440, t, seg(t, .5, 1.2));
    tela();
    palavra("HARDWARE E SOFTWARE", 960, 150, seg(t, .1, .5), 56);
    letraJanela("BANDA", 960, 360, 220, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fde047"); gr.addColorStop(1, "#f97316"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h); c2.fillStyle = "#7c2d12"; c2.font = `900 ${h * .45}px sans-serif`; for (let i = 0; i < 6; i++) c2.fillText(i % 2 ? "♪" : "♫", ((i * .19 + tt * .1) % 1) * w, h * (.55 + .25 * Math.sin(tt * 3 + i))); }, t);
    palavraMascara("DO COMPUTADOR!", 960, 580, seg(t, wt(0, "banda") - .2, wt(0, "banda") + .5), 66);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 800, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 844, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O CELULAR TRAVOU ================= */
CENAS[1] = { chip: "TRAVOU!",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "travou"), "glitch"], [wt(1, "girando"), "tique"], [wt(1, "bravo"), "alerta"], [wt(1, "Lara"), "pop"], [wt(1, "calma"), "sino"], [wt(1, "hardware"), "misterio"], [wt(1, "ha"), "pop"]]; },
  draw(t) {
    const tTr = wt(1, "travou"), tGi = wt(1, "girando"), tBr = wt(1, "bravo"), tJo = wt(1, "jogar"), tLa = wt(1, "Lara"), tCa = wt(1, "calma"), tHw = wt(1, "hardware"), tHa = wt(1, "ha");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tTr - .3, 760, 420, 1.35], [tBr - .3, 900, 520, 1.05], [tLa - .3, 960, 540, 1]]);
    quarto(t, cam);
    const levanta = seg(t, tJo - .3, tJo + .2) * (1 - seg(t, tLa, tLa + .4));
    kaua(760, 790, .66, [[INI[1], "feliz"], [tTr, "surpresa"], [tBr - .1, "preocupada"], [tJo - .1, "assustada"], [tCa, "triste"], [tHa - .05, "confusa"]], t);
    celular(640 - 140 * levanta, 560 - 320 * levanta, .55, t, () => { g.fillStyle = "#4ade80"; g.fillRect(-96, -180, 192, 360); emoji("👾", 0, -40, 80); if (t > tTr) { g.fillStyle = "rgba(15,23,42,.55)"; g.fillRect(-96, -180, 192, 360); rodinha(0, 40, 40, t); } }, -.1 * levanta);
    if (t > tTr && t < tLa) glitch(t, tTr, .25, .6);
    const kl = seg(t, tLa - .6, tLa); if (kl > 0) lara(lerp(-150, 430, eout(kl)), 790, .64, [[tLa - .6, "preocupada"], [tCa - .05, "explicando"], [tHw - .05, "curiosa"]], t, kl < 1 ? 1 : 0);
    balao("calma!", 430, 290, seg(t, tCa - .1, tCa + .2) * (1 - seg(t, tHw - .3, tHw - .1)), 1);
    balao("hardware ou software?", 430, 290, seg(t, tHw - .1, tHw + .2) * (1 - seg(t, tHa - .1, tHa + .1)), 1);
    balao("hã?", 760, 290, seg(t, tHa - .1, tHa + .2), -1);
    tela();
  } };

/* ================= cena 2 — O COMPUTADOR É UMA BANDA ================= */
CENAS[2] = { chip: "A BANDA",
  sons() { return [[wt(2, "banda"), "festa"], [wt(2, "duas"), "pop"], [wt(2, "instrumentos"), "ding"], [wt(2, "musica"), "ding"]]; },
  draw(t) {
    const tBa = wt(2, "banda"), tDu = wt(2, "duas"), tIn = wt(2, "instrumentos"), tMu = wt(2, "musica");
    const cam = camAt(t, pullback(tBa - .2, 1.6, [960, 560, 1.4], [960, 540, .9], INI[2]));
    palco(t, cam, seg(t, tBa - .3, tBa + .5));
    const ki = seg(t, tBa - .1, tBa + .5); if (ki > 0) { g.save(); g.globalAlpha *= ki; guitarra(560, 560, .9, t, 1); bateria(960, 620, .8, t, 1); teclado(1380, 600, .9, t, 1); g.restore(); }
    notas(560, 360, t, seg(t, tMu - .2, tMu + .4)); notas(1380, 420, t, seg(t, tMu, tMu + .5));
    tela();
    kaua(140, 900, .42, [[INI[2], "curiosa"], [tBa, "surpresa"], [tMu, "feliz"]], t);
    pilula("instrumentos", 560, 810, seg(t, tIn - .05, tIn + .3), "#fff", 50);
    pilula("+", 960, 810, seg(t, tMu - .2, tMu), YEL, 50);
    pilula("música", 1380, 810, seg(t, tMu - .05, tMu + .3), YEL, 50);
    palavra("2 PARTES QUE TRABALHAM JUNTAS", 940, 170, seg(t, tDu - .1, tDu + .3), 46);
  } };

/* ================= cena 3 — HARDWARE ================= */
const HW = [["teclado", (x, y, t) => { g.save(); g.translate(x, y); g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-110, -40, 220, 80, 12); g.fill(); g.stroke(); for (let r = 0; r < 3; r++) for (let q = 0; q < 8; q++) { g.fillStyle = "#f8fafc"; rr(-100 + q * 25.5, -32 + r * 22, 20, 16, 4); g.fill(); } g.restore(); }],
  ["mouse", (x, y) => emoji("🖱️", x, y, 100)], ["monitor", (x, y) => emoji("🖥️", x, y, 110)], ["processador", (x, y) => chip(x, y, .8)], ["cabo", (x, y, t) => cabo(x, y, .9, t)], ["pen", (x, y) => pendrive(x, y + 10, .6)]];
/* cena 3 — HARDWARE, com objetos em 3D (peca3d e sombra3d, de pecas3d.js): exemplo de uso da técnica, 25/12/2026 */
const nota3 = (x, y, d, i) => { const u = d / 1.5; if (d < 0 || u >= 1) return; g.save(); g.globalAlpha *= 1 - seg(u, .7, 1); const z = back(cl(d / .22)); g.translate(x + Math.sin(d * 4 + i) * 40 + (i % 3 - 1) * 170 * u, y - 380 * eout(u)); g.rotate(Math.sin(d * 5 + i) * .25); g.scale(z, z); txtC(i % 2 ? "♪" : "♫", 0, 0, 100, ["#fde047", "#67e8f9", "#f9a8d4"][i % 3]); g.restore(); };
const HW3 = [["teclado", "teclado", 575, 375, .8], ["mouse", "mouse", 1085, 396, .46], ["monitor", "monitor", 1590, 378, .52], ["processador", "processador", 575, 712, .49], ["cabo", "cabo", 1085, 706, .47], ["pen", "pendrive", 1590, 704, .5]];
CENAS[3] = { chip: "HARDWARE",
  sons() { const s = [[wt(3, "hardware") - .08, "ding"], [wt(3, "fisicas"), "pop"], [wt(3, "tocar") - .5, "voa"], [wt(3, "tocar"), "festa"], [wt(3, "mao"), "festa"], [wt(3, "mao") + .4, "whoosh"], [wt(3, "hardware", 1), "ding"], [wt(3, "hard", 2) - .05, "voa"], [wt(3, "duro") + .02, "carimbo"], [wt(3, "duro") + .5, "whoosh"], [wt(3, "tudo"), "ding"], [wt(3, "tudo") + .1, "festa"]]; HW3.forEach(([p]) => { s.push([wt(3, p) - .25, "voa"], [wt(3, p) + .05, "pop"]); }); return s; },
  draw(t) {
    const tHw = wt(3, "hardware"), tFi = wt(3, "fisicas"), tTo = wt(3, "tocar"), tMa = wt(3, "mao"), tH2 = wt(3, "hardware", 1), tIn = wt(3, "ingles"), tHa = wt(3, "hard", 2), tDu = wt(3, "duro"), tTu = wt(3, "tudo"), tSai = tMa + .3, tVira = tDu + .5, dB = t - (tDu + .02);
    const some = (a, b) => seg(t, a, a + .3) * (1 - seg(t, b, b + .2));
    const noPalco = () => {
      const treme = dB > 0 ? Math.exp(-dB * 7) * 20 : 0;
      const c = camAt(t, [[INI[3], 1000, 560, 1.06], [INI[3] + 1.4, 960, 545, .98], [tTo - .8, 960, 545, .98], [tTo - .1, 1010, 555, 1.12], [tSai, 1010, 555, 1.12], [tH2 + .3, 960, 540, .98], [tHa - .2, 960, 540, .98], [tHa + .3, 900, 545, 1.05], [tVira + .5, 890, 550, 1.08]]);
      const cam = [c[0] + Math.sin(dB * 60) * treme * .5, c[1] + Math.sin(dB * 50 + 1) * treme, c[2]]; palco(t, cam, 1);
      // 1) os instrumentos, em 3D: balançam no lugar e saem com antecipação
      const sai = seg(t, tSai, tSai + .5), an = Math.sin(sai * Math.PI * .5), fora = ein(sai) * 1500 - Math.sin(cl(sai * 3) * Math.PI) * 50;
      if (sai < 1) {
        const b = Math.abs(Math.sin(t * 4.4));
        sombra3d(480 - fora, 852, 190, 1); peca3d("sintetizador", Math.sin(t * 1.1 + 1) * 8, 480 - fora, 690, .82);
        sombra3d(1590 + fora, 872, 300, 1); peca3d("bateria", Math.sin(t * .9) * 8, 1590 + fora, 640, .88, 0, 1 + b * .008, 1 - b * .014);
        const toca = [tTo, tMa].reduce((a, q) => a + (t > q ? Math.exp(-(t - q) * 5) * Math.cos((t - q) * 24) : 0), 0), pulo = Math.sin(seg(t, tHw - .05, tHw + .4) * Math.PI);
        sombra3d(1060, 892 , 200, 1 - sai); peca3d("guitarra", -6 + Math.sin(t * 1.3) * 18, 1060, 500 - pulo * 34 + ein(sai) * 1100, .78, .1 + Math.sin(t * 2.2) * .02 - toca * .07);
        [0, 1, 2].forEach(i => nota3(1090, 470, t - (INI[3] + .7 + i * .75), i)); [0, 1, 2].forEach(i => { nota3(1090, 600, t - tTo - i * .08, i); nota3(1090, 600, t - tMa - i * .08, i + 3); });
        // a mão da Lara chega, toca e dedilha
        const e = back(seg(t, tTo - .6, tTo)), d = Math.sin(seg(t, tMa - .12, tMa + .22) * Math.PI) * 70; if (t > tTo - .6) peca3d("mao", 0, lerp(1900, 1235, e) + ein(sai) * 900, lerp(1300, 800, e) + d + Math.sin(t * 2.4) * 4 + ein(sai) * 500, .74, -.72 - d * .003);
      }
      // 2) a palavra em 3D: HARD vira aço, sobe e bate no chão
      const kE = seg(t, tH2 - .15, tH2 + .35), kW = seg(t, tH2 - .05, tH2 + .45); if (kE > 0) {
        const aco = seg(t, tHa - .06, tHa + .2), cai = seg(t, tDu - .15, tDu + .02), alto = eout(aco) * (1 - cai * cai) * 230, am = dB > 0 ? Math.exp(-dB * 11) * .16 : 0, gira = (k, i) => 14 * (1 - eout(k)) + Math.sin(t * 1.5 + i) * 8, ch = 748, s = 1.03;
        sombra3d(640, ch + 86, 310 - alto * .5, kE); sombra3d(1372, ch + 86, 330, kW);
        const yH = ch + (1 - back(kE)) * 420 - alto + am * 60, yW = ch + (1 - back(kW)) * 420, aH = gira(kE, 0) * (1 - .5 * aco), aW = gira(kW, .5);
        if (aco < 1) { peca3d("hardA", aH, 636, yH, s, 0, 1 + am * .5, 1 - am); peca3d("wareA", aW, 1375 + aco * 14, yW, s); }
        if (aco > 0) { g.save(); g.globalAlpha *= aco; peca3d("wareB", aW, 1375 + aco * 14, yW, s); peca3d("hardB", aH, 636, yH, s, 0, 1 + am * .5, 1 - am); g.restore(); }
        if (dB > 0 && dB < .7) { const u = dB / .7, nuv = []; for (let i = 0; i < 14; i++) { const l = i % 2 ? 1 : -1, j = i >> 1; nuv.push([640 + l * (250 + eout(u) * (60 + j * 34)), ch + 84 - (j % 3) * 26 * eout(u) - hash(i) * 10, (44 - j * 3.4) * Math.sin(cl(u * 1.15 + .12) * Math.PI)]); }
          [[NAVY, 6], ["#fff7d6", 0]].forEach(([c, m]) => { g.fillStyle = c; nuv.forEach(([x, y, r]) => { if (r > 3) { g.beginPath(); g.arc(x, y, r + m, 0, 7); g.fill(); } }); }); }
      }
      tela();
      { const k = seg(t, tHw - .08, tHw + .4), v = 1 - seg(t, tSai - .1, tSai + .1); if (k > 0 && v > 0) { g.save(); g.globalAlpha = v; palavraMascara("HARDWARE", 560, 190, k, 108); pilula("as peças físicas", 560, 330, seg(t, tFi - .1, tFi + .25), "#fff", 50); g.restore(); } }
      pilula("palavra em inglês", 960, 330, some(tIn - .1, tHa - .12), "#fff", 52);
      { const k = some(tDu - .04, tVira + .4); if (k > 0) palavra("HARD = DURO", 860, 290, k, 140); }
    };
    // 3) a tela grande: cada peça gira e cola na vaga dela, na palavra
    const naTelaGrande = () => {
      const at = HW3.filter(([w]) => t >= wt(3, w) - .2).pop(), i0 = HW3.indexOf(at), fim = seg(t, tTu - .1, tTu + .5), alvoX = i => i < 0 ? 960 : lerp(960, HW3[i][2], .07), alvoY = i => i < 0 ? 540 : lerp(540, HW3[i][3], .07);
      const kc = at ? eio(seg(t, wt(3, at[0]) - .2, wt(3, at[0]) + .25)) : 1, cx = lerp(lerp(alvoX(i0 - 1), alvoX(i0), kc), 960, fim), cy = lerp(lerp(alvoY(i0 - 1), alvoY(i0), kc), 540, fim);
      telaGrandeFundo(t, [cx, cy, lerp(1.025, 1, fim)], "#eef2f8");
      HW3.forEach(([w, n, x, y, s], i) => { const tw = wt(3, w), k = seg(t, tw - .26, tw + .12), viva = (1 - seg(t, tw + .45, tw + .75)) * (1 - fim), d = t - tw;
        if (k < 1) { g.save(); g.globalAlpha *= 1 - k; g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 6; g.setLineDash([20, 15]); rr(x - 190, y - 120, 380, 240, 34); g.stroke(); g.restore(); }
        if (k <= 0) return; if (i === i0) brilho(x, y, 270, viva * k, t);
        const f = Math.sin(seg(t, tTu + i * .07, tTu + .38 + i * .07) * Math.PI), z = s * lerp(1.9, 1, eout(k)) * (1 + .1 * viva * k + .1 * f), ang = 28 * (1 - 2 * eio(seg(t, tw - .26, tw + .3))) * (1 - seg(t, tw + .3, tw + .9)) + Math.sin((t - tw) * 1.5 + 3.6) * 24 * seg(t, tw + .2, tw + .9);
        g.save(); g.globalAlpha *= cl(k * 3); g.shadowColor = "rgba(30,45,60,.32)"; g.shadowBlur = 26; g.shadowOffsetY = 14 + (1 - k) * 60; peca3d(n, ang, x, y - f * 28 - (1 - eout(k)) * 150 + Math.sin(t * 2 + i) * 5, z, (1 - eout(k)) * -.35); g.restore();
        const nome = n === "pendrive" ? "pen drive" : n, kl = seg(t, tw - .02, tw + .25); pilula(nome, x, y + 144, kl, viva > .3 ? YEL : "#fff", 40); g.font = `800 40px ${F}`; const lw = g.measureText(nome).width / 2 + 34; visto(x + lw, y + 116, 26, seg(t, tTu - .05 + i * .06, tTu + .2 + i * .06)); });
      tela(); pilula("HARDWARE = o que dá para pegar", 830, 152, seg(t, tVira + .3, tVira + .6), YEL, 46); confete(t, tTu + .05, 960, 420);
    };
    const kv = seg(t, tVira, tVira + .55); if (kv < 1) noPalco(); cortinaDiagonal(kv, naTelaGrande);
    tela(); lara(150, 905, .5, [[INI[3], "feliz"], [tHw - .05, "explicando"], [tTo - .05, "animada"], [tH2 - .05, "curiosa"], [tDu - .05, "surpresa"], [wt(3, "teclado") - .3, "explicando"], [tTu - .05, "feliz"]], t);
  } };

/* ================= cena 4 — SOFTWARE ================= */
const SW = [["navegador", "🌐"], ["jogos", "🎮"], ["editor", "📝"], ["aplicativos", "📱"]];
CENAS[4] = { chip: "SOFTWARE",
  sons() { const s = [[wt(4, "software"), "ding"], [wt(4, "macio"), "pop"], [wt(4, "pegar"), "sumiu"]]; SW.forEach(([w]) => s.push([wt(4, w), "pop"])); return s; },
  draw(t) {
    const tSw = wt(4, "software"), tMa = wt(4, "macio"), tVe = wt(4, "ver"), tPe = wt(4, "pegar"), tQ = SW.map(([w]) => wt(4, w));
    const cam = camAt(t, [[INI[4], 960, 540, 1], [FIMC[4], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#1e1b4b");
    for (let i = 0; i < 5; i++) notas(200 + i * 380, 870, t + i * .7, .45, "#a78bfa"); // a música sempre tocando ao fundo (nada parado)
    // as notas na tela de um computador: dá para ver, mas a mão passa reto
    const kt = seg(t, tVe - .2, tVe + .3) * (1 - seg(t, tQ[0] - .4, tQ[0] - .1)); if (kt > 0) { g.save(); g.globalAlpha *= kt; g.fillStyle = "#0f172a"; g.strokeStyle = "#fff"; g.lineWidth = 6; rr(560, 360, 800, 420, 24); g.fill(); g.stroke(); notas(960, 700, t, 1); const u = seg(t, tPe - .3, tPe + .6); g.save(); g.translate(lerp(1500, 900, eio(u)), 560); emoji("✋", 0, 0, 120); g.restore(); if (u > .6) txtC("não dá para pegar!", 960, 330, 46, "#fecaca"); g.restore(); }
    SW.forEach(([w, e], i) => { const k = seg(t, tQ[i] - .35, tQ[i] + .1); if (k <= 0) { if (t > tVe - .3) { g.save(); g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = 5; g.setLineDash([16, 12]); rr(330 + i * 420 - 170, 410, 340, 300, 30); g.stroke(); g.restore(); } return; } const x = 330 + i * 420, y = 560, z = back(k); g.save(); g.translate(x, y + Math.sin(t * 2 + i) * 8); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-170, -150, 340, 300, 30); g.fill(); g.stroke(); emoji(e, 0, -30, 110); txt(w === "editor" ? "editor de texto" : w, 0, 95, 30, 900, NAVY); g.restore(); notas(x, y - 160, t, k * .6); });
    tela();
    kaua(1790, 900, .42, [[INI[4], "curiosa"], [tPe - .05, "surpresa"], [tQ[0], "feliz"]], t);
    termoIngles("software", "os programas", "soft = macio", 960, 200, seg(t, tSw - .1, tSw + .4) * (1 - seg(t, tVe - .4, tVe - .1)));
    pilula("SOFTWARE = os programas", 960, 170, seg(t, tQ[0] - .05, tQ[0] + .3), YEL, 44);
  } };

/* ================= cena 5 — O QUE É UM PROGRAMA ================= */
CENAS[5] = { chip: "PROGRAMA",
  sons() { return [[wt(5, "programa"), "ding"], [wt(5, "instrucoes"), "pop"], [wt(5, "texto"), "tique"], [wt(5, "musica"), "tique"]]; },
  draw(t) {
    const tPr = wt(5, "programa"), tIn = wt(5, "instrucoes"), tSe = wt(5, "segue"), tTx = wt(5, "texto"), tMu = wt(5, "musica");
    const cam = camAt(t, [[INI[5], 960, 540, 1.02], [FIMC[5], 960, 540, 1]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    // a partitura: cada linha é uma instrução, que acende quando o computador "segue"
    cartaoBranco(760, 560, 820, 540, seg(t, tIn - .2, tIn + .3), -.015, () => { txt("🎼 instruções", 0, -220, 40, 900, NAVY); ["1. abrir o editor", "2. pôr a letra na tela", "3. guardar o texto"].forEach((s, i) => { const on = pisca(t, tSe + i * .35, tSe + .35 + i * .35) + (i === 2 ? seg(t, tSe + .7, tSe + .9) : 0); g.fillStyle = on > .5 ? "#fef9c3" : "#f8fafc"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-340, -140 + i * 110, 680, 84, 18); g.fill(); g.stroke(); txt(s, -310, -98 + i * 110, 36, 800, NAVY, "left"); }); });
    const kr = seg(t, tTx - .1, tTx + .3); if (kr > 0) { g.save(); g.translate(1480, 460); g.scale(back(kr), back(kr)); emoji("📝", 0, 0, 120); g.restore(); }
    const km = seg(t, tMu - .1, tMu + .3); if (km > 0) { g.save(); g.translate(1480, 680); g.scale(back(km), back(km)); emoji("🎵", 0, 0, 120); g.restore(); notas(1480, 620, t, km * .6, "#7c3aed"); }
    tela();
    lara(140, 900, .42, [[INI[5], "explicando"], [tSe - .05, "foco"], [tMu - .05, "feliz"]], t);
    palavraMascara("PROGRAMA", 960, 150, seg(t, tPr - .1, tPr + .5), 90, "instruções que o computador segue");
  } };

/* ================= cena 6 — UM PRECISA DO OUTRO ================= */
CENAS[6] = { chip: "UM PRECISA DO OUTRO",
  sons() { return [[wt(6, "parado"), "sumiu"], [wt(6, "toca"), "sumiu"], [wt(6, "lembrar"), "ding"], [wt(6, "pega"), "pop"], [wt(6, "clica"), "click"]]; },
  draw(t) {
    const tUm = wt(6, "precisa"), tPa = wt(6, "parado"), tNa = wt(6, "nada"), tTo = wt(6, "toca"), tFu = wt(6, "funcionar"), tLe = wt(6, "lembrar"), tPg = wt(6, "pega"), tCl = wt(6, "clica");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const kA = seg(t, tPa - .3, tPa + .2) * (1 - seg(t, tLe - .4, tLe - .1)), kB = seg(t, tTo - .3, tTo + .2) * (1 - seg(t, tLe - .4, tLe - .1));
    cartaoBranco(520, 480, 640, 520, kA, -.02, () => { txt("instrumento sem música", 0, -200, 32, 900, NAVY); guitarra(-60, 60, .7, t, 0); txtC("z z z", 130, -60 + Math.sin(t * 2) * 8, 52, "#94a3b8"); txt("hardware sem software: nada", 0, 210, 28, 800, "#b91c1c"); });
    cartaoBranco(1400, 480, 640, 520, kB, .02, () => { txt("música sem instrumento", 0, -200, 32, 900, NAVY); for (let i = 0; i < 4; i++) { const y = ((t * 120 + i * 90) % 300) - 100; g.save(); g.globalAlpha *= .6; txtC("♪", -150 + i * 100, y, 60, "#cbd5e1"); g.restore(); } txt("software sem hardware: não toca", 0, 210, 28, 800, "#b91c1c"); });
    const kL = seg(t, tLe - .2, tLe + .3); if (kL > 0) {
      cartaoBranco(560, 500, 680, 460, seg(t, tLe - .1, tLe + .4), -.02, () => { txt("HARDWARE", 0, -170, 52, 900, "#ea580c"); emoji("✋", -100, 10, 130); emoji("🖱️", 90, 10, 110); txt("é o que você PEGA", 0, 160, 40, 900, NAVY); });
      cartaoBranco(1360, 500, 680, 460, seg(t, tLe + .3, tLe + .8), .02, () => { txt("SOFTWARE", 0, -170, 52, 900, "#7c3aed"); g.save(); g.translate(0, 10); g.fillStyle = "#38bdf8"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-150, -90, 300, 180, 16); g.fill(); g.stroke(); emoji("🎮", -40, 0, 80); g.restore(); txt("é o que você CLICA", 0, 160, 40, 900, NAVY); }); }
    tela();
    kaua(1830, 900, .4, [[INI[6], "pensando"], [tLe - .05, "animada"], [tCl, "feliz"]], t);
    palavra("UM PRECISA DO OUTRO!", 960, 160, seg(t, tUm - .1, tUm + .3) * (1 - seg(t, tLe - .4, tLe - .1)), 62);
    pilula("um jeito fácil de lembrar", 960, 160, seg(t, tLe - .05, tLe + .3), YEL, 40);
  } };

/* ================= cena 7 — O MAESTRO: sistema operacional ================= */
CENAS[7] = { chip: "O MAESTRO",
  sons() { return [[wt(7, "maestro"), "ding"], [wt(7, "sistema"), "ding"], [wt(7, "liga"), "pop"], [wt(7, "comanda"), "festa"], [wt(7, "janelas"), "pop"], [wt(7, "pecas"), "pop"]]; },
  draw(t) {
    const tMa = wt(7, "maestro"), tSi = wt(7, "sistema"), tPr = wt(7, "primeiro"), tLi = wt(7, "liga"), tCo = wt(7, "comanda"), tAr = wt(7, "area"), tJa = wt(7, "janelas"), tPe = wt(7, "pecas");
    const cam = camAt(t, [[INI[7], 960, 540, .92], [tMa - .3, 960, 500, 1.05], [tLi - .3, 1300, 450, 1.1], [tCo - .3, 960, 540, .92]]);
    palco(t, cam, 1);
    const toca = seg(t, tCo - .2, tCo + .3);
    guitarra(420, 580, .75, t, toca); bateria(700, 640, .65, t, toca); teclado(1580, 620, .75, t, toca); notas(700, 420, t, toca);
    maestro(1080, 740, .9, t, seg(t, tMa - .2, tMa + .3));
    // a tela que liga com o maestro: área de trabalho, janela, peças
    const kL = seg(t, tLi - .2, tLi + .4); if (kL > 0) { g.save(); g.translate(1300, 330); g.scale(back(kL), back(kL)); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-200, -130, 400, 260, 20); g.fill(); g.stroke(); const gr = g.createLinearGradient(0, -110, 0, 110); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#a7f3d0"); g.fillStyle = gr; g.fillRect(-180, -110, 360, 220);
      if (t > tAr - .1) { emoji("📁", -140, -70, 40); emoji("🎮", -140, -10, 40); g.fillStyle = "#1e293b"; g.fillRect(-180, 80, 360, 30); }
      const kj = seg(t, tJa - .1, tJa + .3); if (kj > 0) { g.save(); g.scale(kj, kj); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-70, -80, 220, 140, 10); g.fill(); g.stroke(); g.fillStyle = "#7c3aed"; g.fillRect(-70, -80, 220, 26); g.restore(); }
      g.restore(); }
    const kp = seg(t, tPe - .1, tPe + .3); if (kp > 0) { g.save(); g.strokeStyle = `rgba(253,224,71,${kp})`; g.lineWidth = 6; g.setLineDash([16, 12]); g.lineDashOffset = -t * 60; [[420, 480], [700, 560], [1580, 560]].forEach(([x, y]) => { g.beginPath(); g.moveTo(1150, 600); g.lineTo(x, y); g.stroke(); }); g.restore(); }
    tela();
    palavraMascara("SISTEMA OPERACIONAL", 960, 150, seg(t, tSi - .1, tSi + .5), 72, "o maestro: o primeiro programa que funciona");
  } };

/* ================= cena 8 — OS SISTEMAS MAIS CONHECIDOS ================= */
CENAS[8] = { chip: "SISTEMAS",
  sons() { return [[wt(8, "Windows"), "pop"], [wt(8, "Linux"), "pop"], [wt(8, "computadores"), "ding"], [wt(8, "Android"), "pop"], [wt(8, "iOS"), "pop"], [wt(8, "celulares"), "ding"]]; },
  draw(t) {
    const tWi = wt(8, "Windows"), tLi = wt(8, "Linux"), tCo = wt(8, "computadores"), tAn = wt(8, "Android"), tIo = wt(8, "iOS"), tCe = wt(8, "celulares");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    const caixa = (x, w, titulo, ic, k, luz) => cartaoBranco(x, 520, w, 520, k, 0, () => { if (luz > 0) brilho(0, -200, 200, luz, t); txt(ic + " " + titulo, 0, -200, 40, 900, NAVY); });
    caixa(520, 760, "computadores", "💻", seg(t, tWi - .3, tWi), pisca(t, tCo, tAn - .2));
    caixa(1400, 760, "celulares", "📱", seg(t, tAn - .3, tAn), pisca(t, tCe, FIMC[8]));
    [["Windows", 360, tWi], ["Linux", 680, tLi], ["Android", 1240, tAn], ["iOS", 1560, tIo]].forEach(([s, x, q]) => { const k = seg(t, q - .1, q + .3); if (k <= 0) return; const z = back(k); g.save(); g.translate(x, 560); g.scale(z, z); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-140, -90, 280, 180, 30); g.fill(); g.stroke(); txt(s, 0, 4, 48, 900, NAVY); g.restore(); });
    tela();
    lara(960, 900, .42, [[INI[8], "explicando"], [tAn - .05, "animada"]], t);
    pilula("sistemas operacionais mais conhecidos", 960, 150, seg(t, INI[8] + .1, INI[8] + .5), YEL, 40);
  } };

/* ================= cena 9 — AS MÚSICAS: os aplicativos ================= */
const APPS = [["navegador", "🌐", "abre os sites"], ["editor", "📝", "escreve trabalhos"], ["calculadora", "🧮", "faz contas"], ["tocador", "🎧", "toca músicas"], ["jogo", "🎮", "diverte!"]];
CENAS[9] = { chip: "APLICATIVOS",
  sons() { const s = [[wt(9, "aplicativos"), "ding"], [wt(9, "Chrome"), "tique"], [wt(9, "Edge"), "tique"], [wt(9, "Firefox"), "tique"]]; APPS.forEach(([w]) => s.push([wt(9, w), "pop"])); return s; },
  draw(t) {
    const tAp = wt(9, "aplicativos"), tTa = wt(9, "tarefa"), tQ = APPS.map(([w]) => wt(9, w)), tCh = wt(9, "Chrome"), tEd = wt(9, "Edge"), tFi = wt(9, "Firefox"), tDi = wt(9, "diverte");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [FIMC[9], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    APPS.forEach(([w, e, s], i) => { const k = seg(t, tQ[i] - .35, tQ[i] + .1); if (k <= 0) { g.save(); g.strokeStyle = "#94a3b8"; g.lineWidth = 5; g.setLineDash([16, 12]); rr(260 + i * 350 - 155, 370, 310, 340, 28); g.stroke(); g.restore(); txt("♪", 260 + i * 350, 540, 80, 900, "#cbd5e1"); return; } const x = 260 + i * 350, y = 540, z = back(k), on = pisca(t, tQ[i], (tQ[i + 1] || tDi + 1)); g.save(); g.translate(x, y + Math.sin(t * 2 + i) * 6); g.scale(z, z); if (on > 0) brilho(0, 0, 200, on, t); g.fillStyle = on > .5 ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-155, -170, 310, 340, 28); g.fill(); g.stroke(); emoji(e, 0, -50, 100); txt(w === "tocador" ? "tocador de música" : w === "editor" ? "editor de texto" : w, 0, 60, w === "tocador" ? 24 : 28, 900, NAVY); txt(s, 0, 110, 24, 800, "#475569"); g.restore(); notas(x, y - 180, t, on * .7); });
    [["Chrome", tCh], ["Edge", tEd], ["Firefox", tFi]].forEach(([s, q], i) => pilula(s, 160 + i * 110, 790, seg(t, q - .05, q + .3) * (1 - seg(t, tQ[1] - .3, tQ[1])), "#fff", 26));
    tela();
    kaua(1830, 900, .4, [[INI[9], "animada"], [tQ[4] - .05, "feliz"]], t);
    palavraMascara("APLICATIVOS (APPS)", 960, 150, seg(t, tAp - .1, tAp + .5), 70, "as músicas: cada um faz uma tarefa");
  } };

/* ================= cena 10 — ATUALIZAÇÃO ================= */
CENAS[10] = { chip: "ATUALIZAR",
  sons() { return [[wt(10, "aviso"), "sino"], [wt(10, "Atualizacao"), "ding"], [wt(10, "melhora"), "pop"], [wt(10, "corrige"), "pop"], [wt(10, "seguranca"), "pop"]]; },
  draw(t) {
    const tAv = wt(10, "aviso"), tAt = wt(10, "Atualizacao"), tMe = wt(10, "melhora"), tCo = wt(10, "corrige"), tSe = wt(10, "seguranca");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, .98]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    celular(620, 520, 1.1, t, () => { g.fillStyle = "#e0f2fe"; g.fillRect(-96, -180, 192, 360); const ka = seg(t, tAv - .1, tAv + .3); if (ka > 0) { g.save(); g.scale(back(ka), back(ka)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-84, -80, 168, 150, 14); g.fill(); g.stroke(); txt("Atualizar", 0, -50, 22, 900, NAVY); txt("agora?", 0, -22, 22, 900, NAVY); g.fillStyle = "#22c55e"; rr(-60, 10, 120, 40, 12); g.fill(); txt("SIM", 0, 31, 20, 900, "#fff"); g.restore(); }
      const kb = seg(t, tAt, FIMC[10] - .5); if (kb > 0) { g.fillStyle = "#cbd5e1"; rr(-70, 110, 140, 18, 9); g.fill(); g.fillStyle = "#22c55e"; rr(-70, 110, 140 * kb, 18, 9); g.fill(); } });
    [["✨ melhora o software", tMe], ["🐞 corrige erros", tCo], ["🔒 mais segurança", tSe]].forEach(([s, q], i) => { const k = seg(t, q - .1, q + .3); if (k <= 0) return; g.save(); g.translate(1300, 380 + i * 160); g.scale(back(k), back(k)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-300, -55, 600, 110, 55); g.fill(); g.stroke(); txt(s, 0, 3, 40, 900, NAVY); g.restore(); });
    tela();
    lara(140, 900, .42, [[INI[10], "curiosa"], [tAt - .05, "explicando"]], t);
    palavraMascara("ATUALIZAÇÃO", 960, 150, seg(t, tAt - .1, tAt + .5), 80, "o fabricante melhora o software");
  } };

/* ================= cena 11 — O KAUÃ ENTENDEU ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .1, "whoosh"], [wt(11, "inteira"), "ding"], [wt(11, "funcionando"), "ding"], [wt(11, "jogo"), "alerta"], [wt(11, "fechou"), "click"], [wt(11, "voltou"), "festa"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tEn = wt(11, "entendeu"), tIn = wt(11, "inteira"), tFu = wt(11, "funcionando"), tJo = wt(11, "jogo"), tSo = wt(11, "software"), tFe = wt(11, "fechou"), tAb = wt(11, "abriu"), tVo = wt(11, "voltou"), tCu = wt(11, "cumprida");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tIn - .3, 900, 460, 1.2], [tVo + .3, 960, 540, 1]]);
    quarto(t, cam);
    const fechado = t > tFe && t < tAb, ok = t > tVo - .2;
    celular(1000, 460, .75, t, () => { if (fechado) { g.fillStyle = "#e0f2fe"; g.fillRect(-96, -180, 192, 360); emoji("👾", -50, -100, 36); emoji("📁", 30, -100, 36); return; } g.fillStyle = "#4ade80"; g.fillRect(-96, -180, 192, 360); emoji("👾", 0, -40 + (ok ? Math.sin(t * 6) * 20 : 0), 80); if (!ok) { g.fillStyle = "rgba(15,23,42,.5)"; g.fillRect(-96, -180, 192, 360); rodinha(0, 40, 40, t); } });
    holofote(1000, 460, 280, seg(t, tJo - .1, tJo + .3) * (1 - seg(t, tFe - .2, tFe + .1)) * .45);
    visto(1130, 250, 40, seg(t, tIn, tIn + .3) * (1 - seg(t, tJo - .3, tJo))); visto(1130, 340, 40, seg(t, tFu, tFu + .3) * (1 - seg(t, tJo - .3, tJo)));
    kaua(720, 790, .66, [[INI[11], "pensando"], [tEn, "surpresa"], [tSo - .05, "animada"], [tFe, "foco"], [tVo, "feliz"], [tCu - .05, "orgulhosa"]], t);
    lara(380, 790, .64, [[INI[11], "curiosa"], [tVo, "animada"]], t);
    tela();
    pilula("tela inteira, peças funcionando: o hardware está bem", 960, 160, seg(t, tIn - .05, tIn + .3) * (1 - seg(t, tJo - .3, tJo)), "#bbf7d0", 34, "#14532d");
    pilula("quem travou foi o jogo: problema de SOFTWARE!", 960, 160, seg(t, tJo - .05, tJo + .3) * (1 - seg(t, tCu - .3, tCu)), YEL, 36);
    palavra("MISSÃO CUMPRIDA!", 960, 200, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "trava"), "glitch"], [wt(12, "quebra"), "alerta"], [wt(12, "instala"), "pop"], [wt(12, "oficina"), "pop"], [wt(12, "troca"), "tique"], [wt(12, "reinstala"), "tique"]]; },
  draw(t) {
    const tTr = wt(12, "trava"), tQu = wt(12, "quebra"), tIn = wt(12, "instala"), tOf = wt(12, "oficina"), tTc = wt(12, "troca"), tRe = wt(12, "reinstala");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tTr - .3, 600, 520, 1.06], [tIn - 1, 620, 520, 1.06], [tIn - .3, 960, 520, 1.06], [tOf - 1, 980, 520, 1.06], [tOf - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#eef2f8");
    cartaoBranco(480, 470, 440, 540, seg(t, tTr - .1, tTr + .4), -.02, () => { txt("📱 deu problema?", 0, -210, 30, 900, NAVY);
      g.save(); g.translate(-90, -40); g.scale(.4, .4); celular(0, 0, 1, t, () => { g.fillStyle = "rgba(15,23,42,.5)"; g.fillRect(-96, -180, 192, 360); rodinha(0, 0, 40, t); }); g.restore(); txt("travou:", -90, 80, 24, 800, NAVY); txt("software", -90, 112, 26, 900, "#7c3aed");
      const kq = seg(t, tQu - .1, tQu + .3); if (kq > 0) { g.save(); g.translate(90, -40); g.scale(.4, .4); celular(0, 0, 1, t, () => { g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(-80, -150); g.lineTo(10, -20); g.lineTo(-40, 40); g.lineTo(60, 160); g.moveTo(10, -20); g.lineTo(90, -60); g.stroke(); }); g.restore(); txt("quebrou:", 90, 80, 24, 800, NAVY); txt("hardware", 90, 112, 26, 900, "#ea580c"); } });
    cartaoBranco(960, 470, 440, 540, seg(t, tIn - .1, tIn + .4), .02, () => { txt("⬇️ instalar um jogo", 0, -210, 30, 900, NAVY); emoji("🎮", 0, -40, 120); const kb = seg(t, tIn, tIn + 2.5); g.fillStyle = "#cbd5e1"; rr(-150, 70, 300, 24, 12); g.fill(); g.fillStyle = "#22c55e"; rr(-150, 70, 300 * kb, 24, 12); g.fill(); txt("software novo", 0, 170, 28, 900, "#7c3aed"); });
    cartaoBranco(1440, 470, 440, 540, seg(t, tOf - .1, tOf + .4), -.02, () => { txt("🔧 oficina de celular", 0, -210, 30, 900, NAVY);
      [["troca peças", "hardware", "#ea580c", tTc], ["reinstala o sistema", "software", "#7c3aed", tRe]].forEach(([a, b, c, q], i) => { const k = seg(t, q - .1, q + .2) * (i === 0 ? 1 - seg(t, tRe - .2, tRe) : 1); g.save(); g.translate(0, -70 + i * 170); g.fillStyle = k > .5 ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-180, -60, 360, 120, 24); g.fill(); g.stroke(); txt(a, 0, -16, 28, 800, NAVY); txt(b, 0, 26, 28, 900, c); g.restore(); }); });
    tela();
    virado(1835, () => lara(1835, 900, .4, [[INI[12], "animada"], [tIn - .05, "curiosa"], [tOf - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tTr - .4, tTr)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ================= */
CENAS[13] = { chip: "",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "portal"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[13], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    palco(t, cam, 1);
    guitarra(300, 600, .7, t, 1); teclado(1660, 640, .7, t, 1);
    kaua(620, 790, .64, [[INI[13], "feliz"]], t); lara(1300, 790, .62, [[INI[13], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[13] + .1, INI[13] + .5), 76);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 400, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 452, 54, 900, NAVY); g.restore();
  } };

// transições do próprio meio em toda troca de cenário, em rodízio (regra 33)
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 3: "wipe", 7: "cortina", 8: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
