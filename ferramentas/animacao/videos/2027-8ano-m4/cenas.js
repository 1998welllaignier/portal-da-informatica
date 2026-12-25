/* ============================================================================
   8º ano · Missão 4 · BUSCA BINÁRIA: PROCURAR PELO MEIO! — animação em código (25/12/2026)
   MUNDO DO VÍDEO: a Torre do Eco, um prédio de cem andares. A Bia esconde um prêmio, o Léo tem sete fichas de elevador e a
   torre só responde "mais alto" ou "mais baixo"; a metade onde o prêmio não pode estar apaga as janelas (descartar).
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   3D "no nosso estilo" (regra de 25/12/2026): só nos OBJETOS — presente, fichas de elevador, livro, celular e servidor.
   ============================================================================ */
const CENAS = [];
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const BIA8 = { camisa: "#e11d48", cabelo: "#4a2c17", tipo: "longo", pele: "#e0ac80", calca: "#334155", enfeite: "estrela" };
const leo = (x, y, s, keys, t, passo) => pers(LEO, x, y, s, keys, t, { passo: passo || 0 });
const bia = (x, y, s, keys, t, passo) => pers(BIA8, x, y, s, keys, t, { passo: passo || 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
const gira = (t, f) => Math.sin(t * 1.5 + (f || 0)) * 24;            // toda peça 3D balança devagar: nunca fica parada
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], cl(k)))).join(",")})`; };
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
const VERM_E = "#b91c1c", VERDE_E = "#15803d", CIANO = "#0e7490";

/* ================= A NOITE E A TORRE ================= */
function fundoNoite(t, cam, luz) { luz = luz || 0; const [cx, cy, z] = cam; fundoCor(mix("#0f1b4c", "#7dd3fc", luz), mix("#4c2a7a", "#fff1c9", luz));
  camCamada(cx, cy, z, t, .25); for (let i = 0; i < 70; i++) { const a = (1 - luz) * (.35 + .65 * Math.sin(t * (1.3 + hash(i)) + i)); if (a > 0) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(hash(i + 5) * 2500 - 300, hash(i + 70) * 640 - 40, 2 + 3 * hash(i), 0, 7); g.fill(); } }
  for (let i = 0; i < 4; i++) { const x = ((i * 720 + t * 10) % 2880) - 400, y = 200 + (i % 2) * 110; g.save(); g.globalAlpha = luz > .5 ? .9 : .3; g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, 38, 0, 7); g.arc(x + 46, y - 16, 50, 0, 7); g.arc(x + 100, y, 36, 0, 7); g.fill(); g.restore(); }
  camCamada(cx, cy, z, t, .5); for (let i = -2; i < 16; i++) { const x = i * 170 - 60, h = 190 + hash(i + 9) * 260; g.fillStyle = mix("#1b1f5e", "#a5c8e8", luz); g.fillRect(x, 880 - h, 150, h + 400); g.fillStyle = mix("#f7c948", "#e8f4ff", luz); for (let r = 0; r < Math.floor(h / 46); r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > .55) { g.save(); g.globalAlpha = .35 + .2 * Math.sin(t * .9 + i + r * 2 + c); g.fillRect(x + 22 + c * 40, 896 - h + r * 46, 22, 24); g.restore(); } }
  camCamada(cx, cy, z, t, 1); g.fillStyle = mix("#1a1645", "#86c06b", luz); g.fillRect(-1600, 878, 5200, 900); g.fillStyle = mix("#5b51b8", "#4d8f3f", luz); g.fillRect(-1600, 874, 5200, 10); }
const TRX = 150, TRW = 420, TRB = 880, TRH = 700, SX = 612;
const yF = (n, o) => (o && o.yb || TRB) - (n - .5) * (o && o.h || TRH) / 100;
/** a Torre do Eco inteira: lit(n) = 0..1 de cada andar (1 a 100). o = { x, w, yb, h, eco (0..1, com cor), num (mostra 1, 25, 50, 75, 100) } */
function torre(t, lit, o) { o = o || {}; const x = o.x == null ? TRX : o.x, w = o.w || TRW, yb = o.yb || TRB, h = o.h || TRH, dh = h / 100, topo = yb - h; g.save(); g.strokeStyle = NAVY; g.lineWidth = 7; g.lineJoin = "round";
  /* antena e ondas do eco */
  g.beginPath(); g.moveTo(x + w / 2, topo - 30); g.lineTo(x + w / 2, topo - 74); g.stroke(); g.fillStyle = Math.sin(t * 5) > 0 ? "#f43f5e" : "#fda4af"; g.beginPath(); g.arc(x + w / 2, topo - 78, 11, 0, 7); g.fill(); g.lineWidth = 4; g.stroke();
  if (o.eco > 0) for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; g.save(); g.globalAlpha *= (1 - u) * o.eco; g.strokeStyle = o.ecoCor || YEL; g.lineWidth = 8; for (const l of [0, Math.PI]) { g.beginPath(); g.arc(x + w / 2, topo - 78, 26 + u * 90, l - .6, l + .6); g.stroke(); } g.restore(); }
  g.lineWidth = 7; g.fillStyle = "#7c3aed"; g.beginPath(); g.moveTo(x - 14, topo); g.lineTo(x + 40, topo - 34); g.lineTo(x + w - 40, topo - 34); g.lineTo(x + w + 14, topo); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#312e81"; g.fillRect(x, topo, w, h);
  for (let n = 1; n <= 100; n++) { const l = lit(n), y = yb - n * dh; g.fillStyle = mix("#1e1b4b", (n % 2 ? "#fde047" : "#facc15"), l * (.88 + .12 * Math.sin(t * 2 + n * .7))); g.fillRect(x + 14, y + dh * .16, w - 28, dh * .7); }
  g.fillStyle = "#312e81"; for (let c = 1; c < 9; c++) g.fillRect(x + 14 + c * (w - 28) / 9 - 4, topo, 8, h); g.strokeRect(x, topo, w, h);
  if (o.num) [100, 75, 50, 25, 1].forEach(n => { const y = yF(n, { yb, h }); g.fillStyle = "#fff"; g.lineWidth = 3; rr(x - 66, y - 19, 58, 38, 9); g.fill(); g.stroke(); tz(String(n), x - 37, y + 2, 26, 900, NAVY); }); g.restore(); }
/** elevador de vidro no trilho ao lado da torre, no andar n (pode ser fração) */
function elevador(t, n, quem, luz) { const y = yF(n); g.save(); g.strokeStyle = NAVY; g.lineWidth = 5; g.fillStyle = "rgba(186,230,253,.28)"; g.fillRect(SX - 30, TRB - TRH, 60, TRH); g.strokeRect(SX - 30, TRB - TRH, 60, TRH); g.lineWidth = 4; g.beginPath(); g.moveTo(SX, TRB - TRH); g.lineTo(SX, y - 26); g.stroke(); if (luz > 0) brilho(SX, y, 90, luz, t); g.fillStyle = "#e0f2fe"; g.lineWidth = 5; rr(SX - 38, y - 27, 76, 54, 12); g.fill(); g.stroke(); g.fillStyle = quem || "#16a34a"; g.beginPath(); g.arc(SX, y + 1, 15, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#ef4444"; g.fillRect(SX - 34, y - 27, 68, 8); g.restore(); }
/** onde o elevador está: v = [[tempo de chegada, andar]…] */
const andarEm = (t, v, ini, vg) => { let a = ini == null ? 1 : ini; v.forEach(([q, n]) => { a = lerp(a, n, eio(seg(t, q - (vg || .75), q))); }); return a; };
function placaAndar(t, n, k, cor, txtp) { if (k <= 0) return; const y = cl(yF(n), 176, 850); g.save(); g.translate(796, y); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = cor || YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(-140, 0); g.lineTo(-108, -34); g.lineTo(118, -34); g.lineTo(118, 34); g.lineTo(-108, 34); g.closePath(); g.fill(); g.stroke(); tz(txtp || "andar " + n, 4, 3, 42, 900, NAVY); g.restore(); }
/** painel das sete fichas 3D. usada(i) = 0..1; ok(i) = 0..1 do ✓ nas que sobraram; ke(i) = entrada */
function painelFichas(t, usada, o) { o = o || {}; g.save(); g.fillStyle = "rgba(0,0,0,.28)"; rr(962, 160, 900, 226, 30); g.fill(); g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(950, 148, 900, 226, 30); g.fill(); g.stroke(); g.fillStyle = "#22d3ee"; rr(970, 166, 860, 54, 16); g.fill(); g.lineWidth = 4; g.stroke(); tz("FICHAS DE ELEVADOR", 1400, 195, 36, 900, NAVY);
  for (let i = 0; i < 7; i++) { const x = 1036 + i * 121, y = 296, u = usada(i), ke = o.ke ? o.ke(i) : 1; g.save(); g.setLineDash([10, 8]); g.strokeStyle = "rgba(148,163,184,.8)"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 46, 0, 7); g.stroke(); g.restore(); if (ke > 0 && u < 1) { const e = ein(u), q = 1 - EASE.mola(cl(ke)); if (u > 0) brilho(x, y, 90, Math.sin(Math.PI * u), t); g.save(); g.globalAlpha *= 1 - seg(u, .6, 1); peca3d("fichaElev", gira(t, i * .5), x - e * 90, y - q * 260 + e * 150, .235, e * -2); g.restore(); } const ok = o.ok ? o.ok(i) : 0; if (ok > 0) visto(x + 30, y + 30, 20, ok); } g.restore(); }
/** a resposta da torre: MAIS ALTO ▲ / MAIS BAIXO ▼ / ACHOU! */
function resposta(t, r, k, y) { if (k <= 0) return; const C = { alto: ["#fb923c", "MAIS ALTO!", -1], baixo: ["#60a5fa", "MAIS BAIXO!", 1], achou: ["#4ade80", "ACHOU!", 0] }[r]; g.save(); g.translate(1400, y || 474); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = C[0]; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-300, -52, 600, 104, 30); g.fill(); g.stroke(); tz(C[1], C[2] ? 52 : 0, 5, 62, 900, NAVY); if (C[2]) { const yy = Math.sin(t * 7) * 7; poly([[-272, 24 * -C[2] + yy], [-232, 24 * C[2] + yy], [-192, 24 * -C[2] + yy]], "#fff", NAVY, 5); } g.restore(); }
const ECO = { alto: "#fb923c", baixo: "#60a5fa", achou: "#4ade80" };
/** uma rodada na torre. V = [[chegada, andar, resposta, tempo da resposta]…]; D = [[tempo, de, até]…]; fim = tempo do ACHOU */
function rodada(t, V, D, o) { o = o || {}; const vg = o.vg || .75, n = andarEm(t, V, o.ini, vg); let iv = -1, ir = -1; V.forEach((v, i) => { if (t > v[0] - .1) iv = i; if (t > v[3]) ir = i; });
  const lit = m => { let l = 1; D.forEach(([q, a, b]) => { if (m >= a && m <= b) { const u = b > a ? (o.desce && o.desce(q) ? (b - m) : (m - a)) / (b - a) : 0; l = Math.min(l, 1 - seg(t, q + u * .5, q + u * .5 + .18)); } }); return Math.max(.06, l); };
  const r = ir >= 0 ? V[ir][2] : null, kr = ir >= 0 ? seg(t, V[ir][3], V[ir][3] + (o.vg ? .14 : .25)) * (1 - (V[ir + 1] ? seg(t, V[ir + 1][0] - vg - .05, V[ir + 1][0] - vg + .2) : 0)) : 0;
  torre(t, lit, { num: true, eco: kr, ecoCor: r ? ECO[r] : null }); elevador(t, n, null, kr * .8); if (iv >= 0) placaAndar(t, V[iv][1], seg(t, V[iv][0] - .1, V[iv][0] + .2) * (V[iv + 1] ? 1 - seg(t, V[iv + 1][0] - vg - .05, V[iv + 1][0] - vg + .15) : 1), ir === iv && r === "achou" ? "#4ade80" : YEL); resposta(t, r || "alto", kr * (o.semResp ? 1 - seg(t, o.semResp - .3, o.semResp) : 1)); return { lit, r, kr }; }
const LX = 1180, BX = 1620, PY = 905, PS = .64;

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.35, "pop"], [wt(0, "binaria"), "ding"], [wt(0, "meio") - .15, "sumiu"]]; },
  draw(t) {
    const tMe = wt(0, "meio"), cam = camAt(t, [[0, 960, 600, .93], [FIMC[0], 960, 555, 1, "out"]]); fundoNoite(t, cam); const O = { x: 1330, w: 380, yb: 880, h: 660 };
    torre(t, n => n <= 50 ? Math.max(.06, 1 - seg(t, tMe - .1 + n * .006, tMe + .1 + n * .006)) : 1, Object.assign({ eco: 1, ecoCor: "#22d3ee" }, O));
    const n = lerp(2, 50, eio(seg(t, .3, wt(0, "pelo"))));  const y = yF(n, O); g.fillStyle = "rgba(186,230,253,.3)"; g.strokeStyle = NAVY; g.lineWidth = 5; g.fillRect(1722, 220, 64, 660); g.strokeRect(1722, 220, 64, 660); brilho(1754, y, 110, .8, t); g.fillStyle = "#e0f2fe"; rr(1712, y - 32, 84, 64, 14); g.fill(); g.stroke(); g.fillStyle = "#16a34a"; g.beginPath(); g.arc(1754, y + 2, 18, 0, 7); g.fill(); g.stroke();
    tela(); letraJanela("BUSCA", 670, 236, 210, seg(t, .1, .6), (c2, w, h, tt) => { c2.fillStyle = "#f59e0b"; c2.fillRect(0, 0, w, h); for (let r = 0; r < 9; r++) for (let c = 0; c < 22; c++) { const on = Math.sin(tt * 1.6 + r * 1.9 + c * 2.7) > -.75; c2.fillStyle = on ? (c % 2 ? "#fef9c3" : "#fde047") : "#8b5cf6"; c2.beginPath(); c2.roundRect(c * w / 22 + 4, r * h / 9 + 5, w / 22 - 8, h / 9 - 9, 5); c2.fill(); } }, t);
    palavra("BINÁRIA", 670, 430, seg(t, wt(0, "binaria") - .1, wt(0, "binaria") + .3), 170, 0); palavraMascara("PROCURAR PELO MEIO!", 670, 612, seg(t, wt(0, "procurar") - .15, wt(0, "procurar") + .5), 68);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(270, 800, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 670, 844, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — O DESAFIO DA BIA ================= */
CENAS[1] = { chip: "A TORRE DO ECO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "premio"), "pop"], [wt(1, "andares"), "voa"], [wt(1, "Torre"), "misterio"], ...[0, 1, 2, 3, 4, 5, 6].map(i => [wt(1, "sete") + i * .12, "tec"]), [wt(1, "alto"), "ding"], [wt(1, "baixo"), "ding"], [wt(1, "chances"), "alerta"]]; },
  draw(t) {
    const tPr = wt(1, "premio"), tCe = wt(1, "cem"), tTo = wt(1, "Torre"), tLe = wt(1, "Leo"), tSe = wt(1, "sete"), tVi = wt(1, "viagem"), tAl = wt(1, "alto"), tBa = wt(1, "baixo"), tSo = wt(1, "So", 2), tPa = wt(1, "Parece");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [FIMC[1], 960, 540, 1.02]]); fundoNoite(t, cam);
    const voo = eio(seg(t, tCe - .3, tTo + .1)), esc = seg(t, tTo + .1, tTo + .5); torre(t, n => esc > 0 ? .55 + .45 * Math.sin(t * 9 - n * .35) * (1 - seg(t, tLe - .3, tLe + .4)) + .45 * seg(t, tLe - .3, tLe + .4) : 1, { num: true, eco: pisca(t, tTo, tLe) + pisca(t, tAl, tBa - .1) + pisca(t, tBa, tSo - .3), ecoCor: t > tBa ? ECO.baixo : t > tAl ? ECO.alto : YEL }); elevador(t, 1, null, 0);
    const kp = seg(t, tPr - .3, tPr + .1); if (kp > 0 && voo < 1) { const x = lerp(BX - 190, TRX + 210, voo), y = lerp(720, 420, voo) - Math.sin(Math.PI * voo) * 220; peca3d("presente", gira(t), x, y, .46 * back(cl(kp)) * (1 - voo * .78), voo * 1.4); } if (voo >= 1 && t < tLe + 1.6) { const kq = surge(t, tTo + .1, tLe + 1.4); [[250, 300], [440, 470], [300, 640], [470, 780]].forEach(([x, y], i) => { g.save(); g.translate(x, y + Math.sin(t * 4 + i) * 8); g.scale(kq * .62, kq * .62); marca("?", 0, 0, 1, t + i); g.restore(); }); }
    pilula("100 andares", 360, 846, surge(t, tCe, tSe), YEL, 44);
    if (t > tLe - .1) { g.save(); g.globalAlpha *= seg(t, tLe - .1, tLe + .3); painelFichas(t, () => 0, { ke: i => seg(t, tSe - .1 + i * .12, tSe + .35 + i * .12) }); g.restore(); }
    const kv = seg(t, tVi - .1, tVi + .3) * (1 - seg(t, tSo - .3, tSo)); if (kv > 0) { g.save(); g.globalAlpha *= kv; [["alto", 448, tAl], ["baixo", 560, tBa]].forEach(([r, y, q]) => { g.save(); g.globalAlpha *= .3 + .7 * seg(t, q - .1, q + .1); g.translate(1400, y); g.scale(.82, .82); g.translate(-1400, 0); resposta(t, r, 1, 1e-6); g.restore(); }); g.restore(); }
    leo(LX, PY, PS, [[INI[1], "curiosa"], [tLe - .05, "animada"], [tVi, "curiosa"], [tSo - .05, "assustada"], [tPa, "preocupada"]], t); virado(BX, () => bia(BX, PY, PS, [[INI[1], "animada"], [tCe, "feliz"], [tVi - .05, "explicando"], [tSo, "orgulhosa"]], t));
    tela(); pilula("só 7 chances para 100 andares?!", 1400, 480, seg(t, tSo - .1, tSo + .3), "#fecaca", 48, "#991b1b");
  } };

/* ================= cena 2 — UM POR UM: AS FICHAS ACABAM ================= */
const V2 = () => [[23.9, 1], [25.7, 2], [27.6, 3], [28.4, 4], [29.1, 5], [29.8, 6], [30.9, 7]];
CENAS[2] = { chip: "UM POR UM",
  sons() { return [[INI[2] + .1, "whoosh"], ...V2().map(([q]) => [q - .3, "tec"]), [wt(2, "Mais"), "ding"], [wt(2, "Mais", 1), "ding"], [wt(2, "nada"), "sumiu"], [wt(2, "acabaram"), "alerta"]]; },
  draw(t) {
    const V = V2(), tNa = wt(2, "nada"), tAc = wt(2, "As"), tM1 = wt(2, "Mais"), tM2 = wt(2, "Mais", 1);
    const cam = camAt(t, [[INI[2], 960, 540, 1], [tAc - .2, 960, 540, 1.02], [tAc + .5, 1180, 506, 1.14], [FIMC[2], 1180, 506, 1.16]]); fundoNoite(t, cam);
    /* a base da torre, de perto: andares 1 a 9 */
    g.save(); g.fillStyle = "#312e81"; g.strokeStyle = NAVY; g.lineWidth = 7; g.fillRect(TRX, 60, TRW, 820); g.strokeRect(TRX, 60, TRW, 820); const hA = 82; for (let n = 1; n <= 9; n++) { const y = 880 - n * hA, v = V.find(([, m]) => m === n), visto2 = v ? seg(t, v[0] + .1, v[0] + .35) : 0; for (let c = 0; c < 4; c++) { g.fillStyle = mix("#fde047", "#334155", visto2 * .85); g.lineWidth = 4; rr(TRX + 92 + c * 80, y + 14, 62, hA - 28, 8); g.fill(); g.stroke(); } g.fillStyle = "#fff"; rr(TRX + 14, y + 20, 60, 42, 10); g.fill(); g.stroke(); tz(String(n), TRX + 44, y + 43, 32, 900, NAVY); if (visto2 > 0) visto(TRX + TRW - 16, y + 41, 24, visto2, true); } g.restore();
    const gr = g.createLinearGradient(0, 60, 0, 200); gr.addColorStop(0, "rgba(15,27,76,1)"); gr.addColorStop(1, "rgba(15,27,76,0)"); g.fillStyle = gr; g.fillRect(TRX - 10, 50, TRW + 20, 150);
    const n = V.reduce((a, [q, m]) => lerp(a, m, eio(seg(t, q - .5, q - .05))), .4), y = 880 - (n - .5) * hA; g.fillStyle = "rgba(186,230,253,.28)"; g.strokeStyle = NAVY; g.lineWidth = 5; g.fillRect(600, 60, 110, 820); g.strokeRect(600, 60, 110, 820); g.fillStyle = "#e0f2fe"; rr(592, y - 40, 126, 80, 16); g.fill(); g.stroke(); g.fillStyle = "#ef4444"; g.fillRect(598, y - 40, 114, 10); g.save(); rr(596, y - 28, 118, 64, 8); g.clip(); leo(655, y + 78, .3, [[INI[2], "foco"], [tNa, "triste"]], t); g.restore();
    const k7 = V.map(([q]) => seg(t, q - .15, q + .45)); painelFichas(t, i => k7[i]); resposta(t, "alto", pisca(t, tM1, tM1 + .9) + pisca(t, tM2, tM2 + .9));
    leo(LX, PY, PS, [[INI[2], "animada"], [tM1 - .05, "foco"], [V[3][0], "preocupada"], [tNa - .05, "surpresa"], [tAc - .05, "triste"]], t); virado(BX, () => bia(BX, PY, PS, [[INI[2], "curiosa"], [tNa, "orgulhosa"]], t));
    if (t > tAc) marca("gota", LX + 78, 648, seg(t, tAc, tAc + .3), t);
    tela(); pilula("andar 7, e nada de prêmio", 1400, 480, surge(t, tNa, tAc - .1), "#fecaca", 46, "#991b1b"); palavra("ACABARAM!", 1210, 470, seg(t, wt(2, "acabaram") - .1, wt(2, "acabaram") + .25), 100);
  } };

/* ================= cena 3 — O SEGREDO: CHUTE O MEIO ================= */
CENAS[3] = { chip: "O SEGREDO",
  sons() { return [[INI[3] + .1, "whoosh"], [wt(3, "segredo"), "ding"], [wt(3, "jogo"), "pop"], [44.5, "tec"], [44.8, "tec"], [45.1, "tec"], [wt(3, "meio"), "zum"], [wt(3, "cinquenta"), "ding"]]; },
  draw(t) {
    const tSg = wt(3, "segredo"), tJo = wt(3, "jogo"), tNi = wt(3, "Ninguem"), tE = wt(3, "O", 2), tMe = wt(3, "meio"), t50 = wt(3, "cinquenta");
    const cam = camAt(t, [[INI[3], 1300, 640, 1.5], [tJo - .7, 1300, 640, 1.52], [tJo, 960, 540, 1], [FIMC[3], 960, 540, 1.02]]); fundoNoite(t, cam);
    virado(1620, () => bia(1620, PY, .7, [[INI[3], "feliz"], [tSg - .05, "explicando"], [tNi, "orgulhosa"], [tE, "explicando"], [t50 - .05, "animada"]], t)); leo(1130, PY, .62, [[INI[3], "triste"], [tSg, "curiosa"], [t50 - .05, "maravilhada"]], t); marca("lampada", 1620, 500, surge(t, tSg - .1, tJo - .3), t);
    const k = seg(t, tJo - .3, tJo + .1); if (k > 0) cartaoBranco(530, 500, 860, 640, k, -.012, () => { txt("ADIVINHE O NÚMERO", 0, -250, 62, 900, "#7c3aed"); txt("de 1 a 100", 0, -186, 44, 800, "#475569");
      [[1, 44.5], [2, 44.8], [3, 45.05]].forEach(([n, q], i) => { const kk = seg(t, q - .1, q + .2); if (kk <= 0) return; g.save(); g.translate(-240 + i * 240, -76); g.scale(back(kk), back(kk)); g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-66, -56, 132, 112, 20); g.fill(); g.stroke(); txt(String(n), 0, 4, 80, 900, "#64748b"); g.restore(); visto(-190 + i * 240, -32, 26, seg(t, q + .15, q + .4), true); });
      const kq = seg(t, tJo + .3, tJo + .7) * (1 - seg(t, 44.15, 44.4)); if (kq > 0) { g.save(); g.globalAlpha *= kq; g.translate(0, 10); g.rotate(Math.sin(t * 2.4) * .08); const z = 1 + .05 * Math.sin(t * 4); g.scale(z, z); txt("?", 0, 0, 230, 900, "#a78bfa"); g.restore(); }
      /* a régua de 1 a 100 com o meio */
      const y = 210; g.fillStyle = "#c4b5fd"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-370, y - 18, 740, 36, 18); g.fill(); g.stroke(); txt("1", -350, y + 60, 40, 900, NAVY); txt("100", 340, y + 60, 40, 900, NAVY); const km = seg(t, tMe - .1, tMe + .25); if (km > 0) { g.save(); g.globalAlpha *= km; g.fillStyle = "#7c3aed"; g.fillRect(-4, y - 40, 8, 80); g.restore(); } const kc = seg(t, t50 - .15, t50 + .2); if (kc > 0) { brilho(0, 92, 170, .9, t); g.save(); g.translate(0, 92); g.scale(back(cl(kc)), back(cl(kc))); g.fillStyle = YEL; g.lineWidth = 7; rr(-100, -70, 200, 140, 28); g.fill(); g.stroke(); txt("50", 0, 6, 110, 900, NAVY); g.restore(); } else { const u = (t * .5) % 1; g.fillStyle = "#a78bfa"; g.beginPath(); g.arc(-350 + 700 * (.5 + .5 * Math.sin(t * 1.6)), y, 13, 0, 7); g.fill(); g.stroke(); } });
    tela(); pilula("chutar 1, 2, 3… demora demais", 1370, 200, surge(t, tNi + .9, tE), "#fecaca", 44, "#991b1b"); pilula("o esperto chuta o MEIO!", 1370, 200, seg(t, tMe - .1, tMe + .3), YEL, 52);
    matchCut(t, FIMC[3] - .02, { x: 530, y: 592, w: 200, h: 140, r: 28, cor: YEL }, { x: 796, y: 516, w: 226, h: 68, r: 16, cor: YEL }, .5, e => txt("50", 0, 5, lerp(110, 46, e), 900, NAVY));
  } };

/* ================= cena 4 — A METADE APAGA: DESCARTAR ================= */
CENAS[4] = { chip: "PELO MEIO",
  sons() { return [[INI[4] + .1, "whoosh"], [wt(4, "cinquenta") - .5, "voa"], [wt(4, "Mais"), "ding"], [wt(4, "apagou") - .2, "sumiu"], [wt(4, "Descartar"), "ding"], [wt(4, "certeza"), "tec"]]; },
  draw(t) {
    const t5 = wt(4, "cinquenta"), tMa = wt(4, "Mais"), tMt = wt(4, "metade"), tAp = wt(4, "apagou"), tLa = wt(4, "la"), tDe = wt(4, "Descartar"), tJo = wt(4, "jogar");
    const cam = camAt(t, [[INI[4], 960, 540, 1], [tMt - .5, 960, 540, 1], [tMt + .4, 940, 540, 1.03], [tDe - .5, 940, 540, 1.03], [tDe + .2, 960, 540, 1], [FIMC[4], 960, 540, 1.02]]); fundoNoite(t, cam);
    rodada(t, [[t5 + .2, 50, "alto", tMa]], [[tAp - .35, 1, 50]], { ini: 1, semResp: tDe - .1 }); if (t < t5 - .5) placaAndar(t, 50, surge(t, INI[4], t5 - .5), YEL);
    const kx = seg(t, tLa - .1, tLa + .3) ; if (kx > 0) { g.save(); g.globalAlpha *= kx; txtC("aqui não está", TRX + TRW / 2, 700, 48, "#fecaca"); g.restore(); }
    const kg = seg(t, t5 - .2, t5 + .4); painelFichas(t, i => i === 0 ? kg : 0, { ke: i => seg(t, INI[4] + .1 + i * .06, INI[4] + .5 + i * .06) });
    leo(LX, PY, PS, [[INI[4], "animada"], [t5, "curiosa"], [tMt - .05, "surpresa"], [tLa, "maravilhada"], [tDe, "curiosa"]], t); virado(BX, () => bia(BX, PY, PS, [[INI[4], "feliz"], [tMt, "orgulhosa"], [tDe - .05, "explicando"]], t));
    tela(); const kd = seg(t, tDe - .1, tDe + .5); if (kd > 0) { palavraMascara("DESCARTAR", 1400, 452, kd, 104); pilula("jogar fora onde ele não pode estar", 1400, 584, seg(t, tJo - .1, tJo + .3), "#fff", 38, NAVY); }
  } };

/* ================= cena 5 — QUATRO FICHAS ================= */
CENAS[5] = { chip: "PELO MEIO",
  sons() { return [[wt(5, "sobrou"), "zum"], [wt(5, "setenta") - .3, "voa"], [wt(5, "Mais"), "ding"], [wt(5, "oitenta") - .3, "voa"], [wt(5, "Mais", 1), "ding"], [wt(5, "oitenta", 1) - .3, "voa"], [wt(5, "Achou"), "festa"], [wt(5, "quatro"), "ding"]]; },
  draw(t) {
    const tSo = wt(5, "sobrou"), t75 = wt(5, "setenta"), m1 = wt(5, "Mais"), t88 = wt(5, "oitenta"), m2 = wt(5, "Mais", 1), t81 = wt(5, "oitenta", 1), tAc = wt(5, "Achou"), tQ = wt(5, "quatro");
    const cam = camAt(t, [[INI[5], 960, 540, 1.02], [t75 - .6, 960, 540, 1.02], [t75, 950, 540, 1], [tAc - .3, 950, 540, 1.02], [tAc + .3, 960, 540, 1], [FIMC[5], 960, 540, 1.02]]); fundoNoite(t, cam);
    const V = [[t75 + .7, 75, "alto", m1], [t88 + .5, 88, "baixo", m2], [t81 + .6, 81, "achou", tAc]];
    rodada(t, V, [[-9, 1, 50], [m1 + .35, 51, 75], [m2 + .35, 88, 100]], { ini: 50 });
    /* o pedaço que sobrou */
    const kb = surge(t, tSo, t75 + .2); if (kb > 0) { g.save(); g.globalAlpha *= kb; g.strokeStyle = "#22d3ee"; g.lineWidth = 9; rr(TRX - 8, yF(100) - 8, TRW + 16, yF(51) - yF(100) + 14, 12); g.stroke(); g.restore(); pilula("sobrou: 51 a 100", TRX + TRW / 2, 338, kb, "#22d3ee", 40, NAVY); }
    const ka = seg(t, tAc - .1, tAc + .35); if (ka > 0) { const y = yF(81); brilho(TRX + TRW / 2, y, 200, .9, t); peca3d("presente", gira(t), TRX + TRW / 2, y - 6 - Math.abs(Math.sin(t * 4)) * 14, .36 * back(cl(ka))); estouro(TRX + TRW / 2, y, t, tAc, "#fde047"); }
    const us = [1, seg(t, t75, t75 + .6), seg(t, t88 - .1, t88 + .5), seg(t, t81 - .1, t81 + .5), 0, 0, 0]; painelFichas(t, i => us[i], { ok: i => i > 3 ? seg(t, tQ + .4 + (i - 4) * .15, tQ + .7 + (i - 4) * .15) : 0 });
    leo(LX, PY - (t > tAc ? Math.abs(Math.sin(t * 6)) * 12 : 0), PS, [[INI[5], "curiosa"], [t75, "foco"], [t88, "animada"], [tAc - .05, "feliz"]], t); virado(BX, () => bia(BX, PY, PS, [[INI[5], "explicando"], [t88, "curiosa"], [tAc - .05, "maravilhada"]], t));
    tela(); confete(t, tAc, 1400, 560); pilula("só 4 fichas!", 1400, 574, seg(t, tQ - .1, tQ + .3), YEL, 52);
  } };

/* ================= cena 6 — BUSCA BINÁRIA ================= */
CENAS[6] = { chip: "BUSCA BINÁRIA",
  sons() { return [[INI[6] + .05, "whoosh"], [wt(6, "busca"), "ding"], [wt(6, "meio"), "tec"], [wt(6, "metade"), "sumiu"], [wt(6, "Binaria", 0), "ding"], [wt(6, "duas"), "pop"], [wt(6, "corta"), "rasga"]]; },
  draw(t) {
    const tBu = wt(6, "busca"), tMe = wt(6, "meio"), tJo = wt(6, "metade"), tB2 = wt(6, "Binaria", 1), tDu = wt(6, "duas"), tCo = wt(6, "corta"), cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.03]]); telaGrandeFundo(t, cam, "#e8edff");
    /* fila de 16 itens: marca o meio e joga fora a metade, e de novo */
    const f1 = 1 - seg(t, tB2 - .5, tB2 - .1); if (f1 > 0) { g.save(); g.globalAlpha *= f1; let a = 0, b = 15; const cortes = [[tMe, tJo, 0, 7], [tJo + .55, tJo + .85, 11, 15]]; for (let i = 0; i < 16; i++) { const k = seg(t, INI[6] + .2 + i * .04, INI[6] + .5 + i * .04); if (k <= 0) continue; let q = 0; cortes.forEach(([, tj, x0, x1]) => { if (i >= x0 && i <= x1) q = Math.max(q, ein(seg(t, tj + Math.abs(i - x0) * .03, tj + .55 + Math.abs(i - x0) * .03))); }); const meio = (i === 7 && t > tMe - .1) || (i === 11 && t > tJo + .45); const x = 330 + i * 84, y = 560 + q * 420; g.save(); g.globalAlpha *= 1 - q; g.translate(x, y); g.rotate(q * (i % 2 ? .8 : -.8)); g.scale(back(cl(k)), back(cl(k))); if (meio) brilho(0, 0, 110, 1, t); g.fillStyle = meio ? YEL : "#a78bfa"; g.strokeStyle = NAVY; g.lineWidth = 5; const s = meio ? 44 + 3 * Math.sin(t * 8) : 35; rr(-s, -s - 14, s * 2, s * 2 + 28, 14); g.fill(); g.stroke(); txt(meio ? "?" : "", 0, 4, 56, 900, NAVY); g.restore(); } g.restore(); }
    /* BINÁRIA = em duas partes */
    const f2 = seg(t, tB2 - .1, tB2 + .3); if (f2 > 0) { const sep = eio(seg(t, tCo - .1, tCo + .5)) * 70, k2 = seg(t, tDu - .1, tDu + .3); [-1, 1].forEach(l => { g.save(); g.translate(960 + l * sep, 580 + Math.sin(t * 2 + l) * 5); g.rotate(l * sep * .0009); g.globalAlpha *= f2; g.fillStyle = l < 0 ? "#fb923c" : "#22d3ee"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); if (l < 0) g.roundRect(-460, -120, 460, 240, [40, 0, 0, 40]); else g.roundRect(0, -120, 460, 240, [0, 40, 40, 0]); g.fill(); g.stroke(); g.globalAlpha *= .15 + .85 * k2; txt(l < 0 ? "1ª parte" : "2ª parte", l * 230, 5, 76, 900, NAVY); g.restore(); }); if (sep < 60 && t > tCo - .5) { g.save(); g.setLineDash([22, 14]); g.strokeStyle = "#dc2626"; g.lineWidth = 9; g.beginPath(); g.moveTo(960, 420); g.lineTo(960, lerp(420, 740, seg(t, tCo - .5, tCo))); g.stroke(); g.restore(); } }
    tela(); palavraMascara("BUSCA BINÁRIA", 960, 214, seg(t, tBu - .1, tBu + .5), 104);
    pilula("olha o meio e joga fora a metade", 960, 850, surge(t, tMe, tB2 - .3), YEL, 50); pilula("binária = em duas partes", 960, 850, seg(t, tDu - .1, tDu + .3), YEL, 54);
    leo(190, PY, .56, [[INI[6], "curiosa"], [tJo, "surpresa"], [tB2, "feliz"]], t); virado(1740, () => bia(1740, PY, .56, [[INI[6], "explicando"], [tCo, "animada"]], t));
  } };

/* ================= cena 7 — O ALGORITMO EM CINCO PASSOS ================= */
const PASSOS7 = [["MEIO", "olhe o item", "do meio"], ["É ELE?", "se for,", "achou!"], ["É MAIOR?", "jogue fora o meio", "e a esquerda"], ["É MENOR?", "jogue fora o meio", "e a direita"], ["REPITA", "com a parte", "que sobrou"]];
CENAS[7] = { chip: "ALGORITMO",
  sons() { const q = tP7(); return [[INI[7] + .05, "whoosh"], [wt(7, "algoritmo"), "ding"], ...q.map(a => [a, "pop"]), [wt(7, "Achou"), "ding"], [wt(7, "esquerda"), "sumiu"], [wt(7, "direita"), "sumiu"], [wt(7, "sobrou", 1), "zum"]]; },
  draw(t) {
    const q = tP7(), tAl = wt(7, "algoritmo"), tFi = wt(7, "sobrou", 1), tEs = wt(7, "esquerda"), tDi = wt(7, "direita"), tAc = wt(7, "Achou"), at = q.filter(a => t > a - .15).length - 1;
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]); telaGrandeFundo(t, cam, "#eafaf3");
    PASSOS7.forEach(([ti, a, b], i) => { const x = 220 + i * 370, y = 545 - (i === at ? 22 : 0), k = seg(t, q[i] - .2, q[i] + .2), kv = seg(t, tAl + .3 + i * .1, tAl + .6 + i * .1); if (k <= 0) { if (kv > 0) { g.save(); g.globalAlpha *= kv; g.setLineDash([18, 13]); g.lineDashOffset = -t * 24; g.strokeStyle = "#86c7a8"; g.lineWidth = 6; rr(x - 160, 305, 320, 480, 28); g.stroke(); txt(String(i + 1), x, 545, 130, 900, "#bfe3d1"); g.restore(); } return; } if (i === at) brilho(x, y, 330, .8, t);
      cartaoBranco(x, y, 330, 490, k, 0, () => { g.fillStyle = YEL; g.beginPath(); g.arc(0, -190, 38, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), 0, -187, 50, 900, NAVY); txtFit(ti, 0, -108, 290, 54, 900, "#0f766e"); txtFit(a, 0, 150, 300, 36, 800, NAVY); txtFit(b, 0, 196, 300, 36, 800, NAVY);
        const n = 7, w = 40, sai = i === 2 ? seg(t, tEs - .7, tEs + .1) : i === 3 ? seg(t, tDi - .7, tDi + .1) : i === 4 ? 1 : 0; for (let c = 0; c < n; c++) { const fora = (i === 2 && c <= 3) || (i === 3 && c >= 3) || (i === 4 && c <= 3), m = i === 4 ? c === 5 : c === 3, d = fora ? ein(sai) : 0; g.save(); g.globalAlpha *= fora ? 1 - .82 * sai : 1; g.translate((c - 3) * 42, 24 + d * 30); g.fillStyle = m ? (i === 1 && t > tAc ? "#4ade80" : YEL) : "#a7f3d0"; g.strokeStyle = NAVY; g.lineWidth = 4; const h = m ? 62 + 4 * Math.sin(t * 6) : 48; rr(-w / 2, -h / 2, w, h, 8); g.fill(); g.stroke(); if (m && i !== 4 && i !== 1) txt("?", 0, 3, 34, 900, NAVY); g.restore(); } if (i === 1) visto(0, 24, 26, seg(t, tAc - .05, tAc + .25)); if (i === 2 || i === 3) { const l = i === 2 ? 1 : -1, v = Math.sin(t * 5) * 6; g.strokeStyle = "#0f766e"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(l * (14 + v), 94); g.lineTo(l * (112 + v), 94); g.moveTo(l * (90 + v), 76); g.lineTo(l * (112 + v), 94); g.lineTo(l * (90 + v), 112); g.stroke(); } if (i === 4) { g.save(); g.translate(0, 92); g.rotate(t * 2.2); g.strokeStyle = "#0f766e"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.arc(0, 0, 24, .4, 5.4); g.stroke(); g.restore(); } }); });
    const kr = seg(t, tFi - .2, tFi + .7); if (kr > 0) { g.save(); g.strokeStyle = "#0f766e"; g.lineWidth = 13; g.lineCap = "round"; g.setLineDash([30, 20]); g.lineDashOffset = -t * 70; g.beginPath(); const P = u => [lerp(1700, 220, u), 806 + Math.sin(Math.PI * u) * 82]; for (let i = 0; i <= 40 * kr; i++) { const p = P(i / 40); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); g.setLineDash([]); if (kr >= 1) poly([[196, 846], [220, 800], [250, 842]], "#0f766e", NAVY, 4); g.restore(); }
    tela(); palavraMascara("ALGORITMO", 960, 176, seg(t, tAl - .1, tAl + .5), 104); pilula("a receita, passo a passo", 960, 560, seg(t, INI[7] + .3, INI[7] + .7) * (1 - seg(t, tAl - .2, tAl + .1)), "#fff", 60, NAVY);
  } };
const tP7 = () => [wt(7, "Um"), wt(7, "Dois"), wt(7, "Tres"), wt(7, "Quatro"), wt(7, "Cinco", 1)];

/* ================= cenas 8 e 9 — A LISTA DE OITO ITENS ================= */
const L8 = [3, 7, 12, 18, 25, 31, 40, 52], XC = i => 295 + i * 190, tN8 = () => [127.0, 127.3, 127.7, 128.1, 128.8, 129.9, 130.7, 131.6];
function cartas(t, k, o) { o = o || {}; L8.forEach((v, i) => { const kk = k(i); if (o.vaga > 0 && kk < 1) { g.save(); g.globalAlpha *= o.vaga * (1 - kk); g.setLineDash([18, 13]); g.lineDashOffset = -t * 24; g.strokeStyle = "#94a3d8"; g.lineWidth = 6; rr(XC(i) - 78, 306, 156, 208, 22); g.stroke(); g.setLineDash([]); txt("?", XC(i), 416, 96, 900, "#b9c4ee"); g.restore(); } if (kk <= 0) return; const ap = o.fora ? o.fora(i) : 0, lz = o.luz ? o.luz(i) : 0, x = XC(i), y = 410 + ap * 26; if (lz > 0) brilho(x, y, 190, lz, t, o.corLuz); g.save(); g.globalAlpha *= 1 - .74 * ap; g.translate(x, y - lz * 16 - Math.abs(Math.sin(t * 1.8 + i * .6)) * 4); g.scale(back(cl(kk)), back(cl(kk))); g.fillStyle = lz > .2 ? (o.corCarta || "#fef08a") : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-80, -106, 160, 212, 22); g.fill(); g.stroke(); txt(String(v), 0, 6, 92, 900, NAVY); g.restore(); const kp = o.pos ? o.pos(i) : 0; if (kp > 0) { g.save(); g.globalAlpha *= (1 - .7 * ap) * kp; const pl = o.posLuz ? o.posLuz(i) : 0; if (pl > 0) brilho(x, 566, 100, pl, t); g.fillStyle = "#1d4ed8"; g.beginPath(); g.arc(x, 566, 30 + pl * (10 + 3 * Math.sin(t * 7)), 0, 7); g.fill(); if (pl > 0) { g.strokeStyle = YEL; g.lineWidth = 7 * pl; g.stroke(); } txt(String(i + 1), x, 569, 38 + pl * 10, 900, "#fff"); g.restore(); } }); if (o.pos && o.pos(0) > .5) { g.save(); g.globalAlpha *= o.pos(0); txt("posição", 122, 569, 34, 800, "#1d4ed8"); g.restore(); } }
CENAS[8] = { chip: "NA LISTA",
  sons() { return [[INI[8] + .05, "whoosh"], [wt(8, "trinta"), "ding"], ...tN8().map(q => [q, "tec"]), [wt(8, "oito"), "pop"], [wt(8, "um", 2), "pop"], [wt(8, "nove"), "pop"], [wt(8, "dividido"), "pop"], [wt(8, "quatro"), "ding"], [wt(8, "virgula"), "sumiu"], [wt(8, "quatro", 1), "ding"]]; },
  draw(t) {
    const N = tN8(), tTr = wt(8, "trinta"), tOi = wt(8, "Sao"), tAc = wt(8, "achar"), tSo = wt(8, "some"), t1 = 139.9, t9 = wt(8, "nove"), tD = wt(8, "dividido"), t4 = wt(8, "quatro"), tDe = wt(8, "Despreze"), tVi = wt(8, "virgula"), tP = wt(8, "posicao", 1);
    const cam = camAt(t, [[INI[8], 960, 540, 1], [FIMC[8], 960, 540, 1.02]]); telaGrandeFundo(t, cam, "#e8edff");
    cartas(t, i => seg(t, N[i] - .15, N[i] + .15), { pos: i => seg(t, tOi - .1 + i * .06, tOi + .2 + i * .06), luz: i => i === 3 ? seg(t, tP - .1, tP + .3) : 0, posLuz: i => i === 0 || i === 7 ? pisca(t, tSo + .3, tD) : 0, vaga: seg(t, INI[8] + .2, INI[8] + .6) });
    const kq = seg(t, tSo - .3, tSo + .1); if (kq > 0) cartaoBranco(960, 762, 1080, 210, kq, 0, () => { const F2 = [["(1 + 8)", -356, t1], ["÷ 2", -124, tD], ["=", 12, t4]]; F2.forEach(([s, x, q]) => { const k = seg(t, q - .1, q + .2); if (k > 0) { g.save(); g.translate(x, 0); g.scale(back(k), back(k)); txt(s, 0, 6, 92, 900, "#fff"); g.restore(); } else { g.fillStyle = "rgba(255,255,255,.14)"; rr(x - (s.length > 3 ? 150 : 60), -44, s.length > 3 ? 300 : 120, 88, 16); g.fill(); } }); const k9 = surge(t, t9, tD + .3); if (k9 > 0) { g.save(); g.globalAlpha *= k9; txt("1 + 8 = 9", 310, 6, 66, 900, "#fde68a"); g.restore(); } const k4 = seg(t, t4 - .05, t4 + .25); if (k4 > 0) { const c = ein(seg(t, tVi, tVi + .6)); txt("4", 118, 6, 120, 900, "#fde68a"); g.save(); g.globalAlpha *= 1 - c; g.translate(206, 8 + c * 90); g.rotate(c * .7); txt(",5", 0, 6, 92, 900, t > tDe ? "#fca5a5" : "#fde68a"); if (t > tDe) { g.strokeStyle = "#ef4444"; g.lineWidth = 9; g.beginPath(); g.moveTo(-52, 26); g.lineTo(-52 + 104 * seg(t, tDe, tDe + .3), 26 - 52 * seg(t, tDe, tDe + .3)); g.stroke(); } g.restore(); const kp = seg(t, tP - .1, tP + .3); if (kp > 0) { g.save(); g.globalAlpha *= kp; txt("posição 4", 350, 6, 54, 900, "#4ade80"); g.restore(); } } }, "#0f172a");
    leo(180, PY, .5, [[INI[8], "curiosa"], [tAc, "pensando"], [t4, "surpresa"], [tP, "feliz"]], t); virado(1745, () => bia(1745, PY, .5, [[INI[8], "explicando"], [tP, "animada"]], t));
    tela(); pilula("procurar: 31", 1180, 172, seg(t, tTr - .1, tTr + .3), YEL, 54); pilula("8 itens", 960, 740, surge(t, tOi, tAc), "#fff", 54, NAVY); const km = seg(t, tP - .1, tP + .3); if (km > 0) pilula("MEIO", XC(3), 266, km, "#4ade80", 40, NAVY);
    pilula("como achar o meio?", 960, 740, surge(t, tAc, tSo - .35), "#fff", 50, NAVY);
  } };
CENAS[9] = { chip: "NA LISTA",
  sons() { return [[wt(9, "dezoito"), "pop"], [wt(9, "maior"), "ding"], [wt(9, "sai"), "sumiu"], [wt(9, "meio"), "tec"], [wt(9, "seis"), "ding"], [wt(9, "Achou"), "festa"], [wt(9, "Duas"), "pop"], [wt(9, "sequencial"), "tec"], [wt(9, "seis", 1), "pop"]]; },
  draw(t) {
    const t18 = wt(9, "dezoito"), tT = wt(9, "Trinta"), tMa = wt(9, "maior"), tSa = wt(9, "sai"), tSo = wt(9, "Sobram"), tMe = wt(9, "meio"), tS = wt(9, "seis"), tAc = wt(9, "Achou"), tDu = wt(9, "Duas"), tOl = wt(9, "Olhando"), tSq = wt(9, "sequencial"), tS2 = wt(9, "seis", 1);
    const cam = camAt(t, [[INI[9], 960, 540, 1.02], [FIMC[9], 960, 540, 1]]); telaGrandeFundo(t, cam, "#e8edff"); const seq = t > tOl ? Math.min(5, Math.floor((t - tOl) / .5)) : -1;
    cartas(t, () => 1, { pos: () => 1, fora: i => i < 4 ? seg(t, tSa + (3 - i) * .12, tSa + .4 + (3 - i) * .12) * (t > tOl ? 1 - .7 * seg(t, tOl, tOl + .3) : 1) : 0, luz: i => seq >= 0 ? (i <= seq ? .5 : 0) : i === 3 ? 1 - seg(t, tSa, tSa + .3) : i === 5 ? Math.max(seg(t, tS - .1, tS + .2), .45 * pisca(t, tSo, tMe + .3)) : i > 3 ? .45 * pisca(t, tSo, tMe + .3) : 0, corCarta: t > tAc && seq < 0 ? "#bbf7d0" : seq >= 0 ? "#fed7aa" : null });
    const kc = surge(t, tT, tSo - .1); if (kc > 0) cartaoBranco(960, 762, 720, 180, kc, 0, () => { txt("31", -190, 6, 110, 900, "#fde68a"); g.save(); g.scale(1, 1); txt(">", 0, 4, 110, 900, "#4ade80"); g.restore(); txt("18", 190, 6, 110, 900, "#fff"); }, "#0f172a");
    const k2 = surge(t, tSo, tAc - .1); if (k2 > 0) cartaoBranco(960, 762, 980, 180, k2, 0, () => { txt("(5 + 8) ÷ 2 = 6,5", -90, 6, 76, 900, "#fff"); txt("→ 6", 370, 6, 90, 900, "#4ade80"); }, "#0f172a");
    if (t > tAc - .1) { [["BINÁRIA", 2, tDu, 645, "#bbf7d0", VERDE_E], ["SEQUENCIAL", 6, tS2, 1285, "#fed7aa", "#9a3412"]].forEach(([n, v, q, x, c, ct], i) => { const k = seg(t, (i ? tSq : tDu) - .15, (i ? tSq : tDu) + .2); if (k <= 0) return; cartaoBranco(x, 770, 590, 220, k, i ? .012 : -.012, () => { txt(n, 0, -64, 50, 900, ct); const vv = i ? (t > q - .1 ? 6 : seq + 1) : v; txt(String(vv), -120, 42, 116, 900, NAVY); txt("comparações", 86, 44, 42, 800, NAVY); }, c); }); }
    if (seq >= 0) { const x = XC(Math.min(5, (t - tOl) / .5 - .3 < 0 ? 0 : seq)); poly([[x - 24, 250], [x + 24, 250], [x, 288]].map(([a, b]) => [a, b + Math.sin(t * 8) * 6]), "#f97316", NAVY, 5); }
    leo(180, PY, .5, [[INI[9], "foco"], [tAc - .05, "feliz"], [tOl, "curiosa"], [tS2, "surpresa"]], t); virado(1745, () => bia(1745, PY, .5, [[INI[9], "explicando"], [tAc - .05, "animada"], [tOl, "explicando"]], t));
    tela(); pilula("procurar: 31", 1180, 172, 1 - seg(t, tAc - .2, tAc), YEL, 54); palavra("ACHOU!", 960, 200, surge(t, tAc, tOl + .3), 110); confete(t, tAc, XC(5), 380); pilula("e olhando um por um?", 960, 200, seg(t, tOl + .3, tOl + .6), "#fff", 48, NAVY); pilula("sai o 18 e tudo à esquerda", 960, 899, surge(t, tSa + .2, tSo - .2), "#fecaca", 38, "#991b1b");
  } };

/* ================= cena 10 — REGRA DE OURO ================= */
CENAS[10] = { chip: "REGRA DE OURO",
  sons() { return [[INI[10] + .1, "alerta"], [wt(10, "ouro"), "ding"], [wt(10, "ordenada"), "carimbo"], [wt(10, "embaralhados") - .3, "voa"], [wt(10, "noventa"), "tec"], [wt(10, "nao"), "alerta"]]; },
  draw(t) {
    const tRe = wt(10, "regra"), tSo = wt(10, "so"), tOr = wt(10, "ordenada"), tIm = wt(10, "Imagine"), tEm = wt(10, "embaralhados"), t90 = wt(10, "noventa"), tMa = wt(10, "mais"), tNa = wt(10, "nao"), cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.03]]); fundoNoite(t, cam);
    /* pedaço da torre: dez andares que se embaralham (os mesmos números nos dois estados) */
    const ord = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10], emb = [40, 10, 90, 70, 20, 100, 50, 30, 80, 60], u = eio(seg(t, tEm - .5, tEm + .5)), kt = seg(t, INI[10] + .2, INI[10] + .7); g.save(); g.globalAlpha *= kt; g.fillStyle = "#7c3aed"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.moveTo(150, 196); g.lineTo(200, 150); g.lineTo(570, 150); g.lineTo(620, 196); g.closePath(); g.fill(); g.stroke(); if (t > t90 - .1) for (const i of [1, 2]) brilho(385, 233 + i * 67, 230, .7, t, "248,113,113"); for (let i = 0; i < 10; i++) { const y = 200 + i * 67, tr = Math.sin(Math.PI * u) * (i % 2 ? 150 : -150), v = u < .5 ? ord[i] : emb[i], dest = t > t90 - .1 && (i === 1 || i === 2); g.save(); g.translate(385 + tr, y + 33); g.rotate(tr * .0008); g.fillStyle = dest ? "#fecaca" : "#fde047"; g.lineWidth = 6; rr(-220, -31, 440, 62, 10); g.fill(); g.stroke(); g.fillStyle = "#312e81"; for (const x of [-196, 120]) { rr(x, -19, 76, 38, 8); g.fill(); } txt(String(v), 0, 4, 52, 900, dest ? VERM_E : NAVY); g.restore(); } g.restore();
    const kr = seg(t, tRe - .1, tRe + .35), des = eio(seg(t, tIm - .2, tIm + .4)); if (kr > 0) { g.save(); holofote(1290, 420, 420, .2 * kr * (1 - des)); cartaoBranco(1290, lerp(420, 300, des), 960, 360, kr, -.015, () => { txt("REGRA DE OURO", 0, -110, 74, 900, "#92400e"); g.fillStyle = "#92400e"; g.fillRect(-330, -58, 660, 8); const k1 = seg(t, tSo - .1, tSo + .3); g.save(); g.globalAlpha *= k1; txt("a busca binária só funciona", 0, 10, 54, 800, NAVY); g.restore(); const k2 = seg(t, tOr - .15, tOr + .15); if (k2 > 0) { g.save(); g.translate(0, 104); g.scale(back(k2), back(k2)); g.fillStyle = "#15803d"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-300, -42, 600, 88, 24); g.fill(); g.stroke(); txt("em lista ORDENADA", 0, 5, 56, 900, "#fff"); g.restore(); } }, "#fde68a", lerp(1, .8, des)); g.restore(); }
    const ka = seg(t, tMa - .15, tMa + .2); if (ka > 0) { g.save(); g.translate(1290, 610); g.scale(back(cl(ka)), back(cl(ka))); g.rotate(t > tNa ? Math.sin(t * 3.2) * 2.6 : 0); poly([[0, -110], [92, 0], [40, 0], [40, 100], [-40, 100], [-40, 0], [-92, 0]], "#fb923c", NAVY, 8); g.restore(); if (t > tNa) { marca("?", 1120, 560, seg(t, tNa, tNa + .3), t); marca("?", 1460, 560, seg(t, tNa + .15, tNa + .45), t + 1); } }
    leo(840, PY, .6, [[INI[10], "surpresa"], [tSo, "curiosa"], [tEm - .1, "assustada"], [tMa, "confusa"]], t); virado(1690, () => bia(1690, PY, .62, [[INI[10], "explicando"], [tIm, "preocupada"], [tNa, "explicando"]], t));
    tela(); pilula("mais alto… para que lado?", 1225, 800, seg(t, tNa - .1, tNa + .3), "#fecaca", 38, "#991b1b");
  } };

/* ================= cena 11 — TÃO RÁPIDA ================= */
CENAS[11] = { chip: "POR QUE É TÃO RÁPIDA?",
  sons() { return [[INI[11] + .05, "whoosh"], [wt(11, "corta"), "rasga"], [wt(11, "oito"), "pop"], [wt(11, "quatro"), "ding"], [wt(11, "oito", 1), "tec"], [wt(11, "cem"), "pop"], [wt(11, "sete"), "ding"], [wt(11, "mil"), "pop"], [wt(11, "dez"), "ding"], [wt(11, "milhao"), "voa"], [wt(11, "vinte"), "festa"]]; },
  draw(t) {
    const R = [["8 itens", "8", 4, wt(11, "oito"), wt(11, "quatro"), wt(11, "oito", 1)], ["100 itens", "100", 7, wt(11, "cem"), wt(11, "sete"), wt(11, "cem", 1)], ["1.000 itens", "1.000", 10, wt(11, "mil"), wt(11, "dez"), wt(11, "mil", 1)], ["1 milhão", "1.000.000", 20, wt(11, "milhao"), wt(11, "vinte"), wt(11, "milhao") + .2]], tPi = wt(11, "pior"), tCo = wt(11, "corta");
    const cam = camAt(t, pullback(R[3][3] - .2, 1.1, [960, 540, 1.04], [960, 540, 1], INI[11])); telaGrandeFundo(t, cam, "#fff7e0"); const kh = seg(t, R[0][3] - .5, R[0][3] - .1);
    /* antes da tabela: a barra cortada pela metade, e de novo */
    const f0 = 1 - seg(t, R[0][3] - .5, R[0][3] - .2); if (f0 > 0) { g.save(); g.globalAlpha *= f0 * seg(t, INI[11] + .2, INI[11] + .6); let L = 1280, x = 320; [tCo, tCo + .75, tCo + 1.5].forEach((q, i) => { const u = eio(seg(t, q, q + .4)); L = lerp(L, L / 2, u); }); g.fillStyle = "#c4b5fd"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(320, 470, 1280, 130, 24); g.globalAlpha *= .25; g.fill(); g.globalAlpha *= 4; g.stroke(); g.fillStyle = "#7c3aed"; rr(320, 470, L, 130, 24); g.fill(); g.stroke(); g.restore(); }
    if (kh > 0) { g.save(); g.globalAlpha *= kh; g.fillStyle = "#fed7aa"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(420, 222, 820, 80, 24); g.fill(); g.stroke(); txt("SEQUENCIAL (um por um)", 830, 265, 50, 900, "#9a3412"); g.fillStyle = "#bbf7d0"; rr(1280, 222, 560, 80, 24); g.fill(); g.stroke(); txt("BINÁRIA", 1560, 265, 54, 900, VERDE_E); g.restore(); }
    R.forEach(([rot, sq, bn, q, qb, qs], i) => { const y = 392 + i * 142, k = seg(t, q - .2, q + .15); if (k < 1 && kh > 0) { g.save(); g.globalAlpha *= kh * (1 - k); g.setLineDash([22, 16]); g.lineDashOffset = -t * 30; g.strokeStyle = "#d6c38a"; g.lineWidth = 5; rr(76, y - 54, 1768, 110, 22); g.stroke(); g.restore(); } if (k <= 0) return; g.save(); g.globalAlpha *= cl(k * 2); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(70, y - 60, 1780, 122, 24); g.fill(); g.stroke(); txtFit(rot, 230, y + 4, 280, 60, 900, NAVY); const ks = seg(t, qs - .15, qs + .35); if (ks > 0) { g.save(); rr(420, y - 46, 500, 94, 12); g.clip(); g.fillStyle = "#fb923c"; if (i === 0) for (let c = 0; c < 8; c++) { if (c / 8 < ks) { rr(430 + c * 62, y - 26, 52, 52, 8); g.fill(); } } else if (i === 1) { for (let c = 0; c < 100; c++) if (c / 100 < ks) g.fillRect(430 + (c % 25) * 20.4, y - 40 + Math.floor(c / 25) * 21, 16, 17); } else if (i === 2) { for (let c = 0; c < 50; c++) if (c / 50 < ks) for (let l = 0; l < 20; l++) g.fillRect(424 + c * 9.9, y - 45 + l * 4.6, 7.4, 3); } else { const d = 5, off = (t * 90) % d; for (let xx = 424; xx < 424 + 520 * ks; xx += d) for (let yy = y - 44; yy < y + 46; yy += d) g.fillRect(xx - off, yy, d - 2.5, d - 2.5); } g.restore(); txtFit(sq, 1090, y + 4, 280, 68, 900, "#c2410c"); }
      const kb = seg(t, qb - .15, qb + .4); if (kb > 0) { if (i === 3) brilho(1740, y, 170, .9, t, "74,222,128"); for (let c = 0; c < bn; c++) if (c / bn < kb) { g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(1284 + (c % 10) * 37, y - (bn > 10 ? 38 : 16) + Math.floor(c / 10) * 40, 31, 31, 6); g.fill(); g.stroke(); } const z = back(cl(kb)); g.save(); g.translate(1752, y + 4); g.scale(z, z); txt(String(bn), 0, 0, 84, 900, VERDE_E); g.restore(); } g.restore(); });
    tela(); palavraMascara("CORTA PELA METADE", 960, 210, seg(t, tCo - .2, tCo + .3) * (1 - seg(t, R[0][3] - .5, R[0][3] - .2)), 84); pilula("no pior caso: o que dá mais trabalho", 960, 148, seg(t, tPi - .1, tPi + .3), YEL, 42);
    if (f0 > 0) { leo(420, PY, .6, [[INI[11], "curiosa"], [tCo, "surpresa"]], t); virado(1500, () => bia(1500, PY, .6, [[INI[11], "explicando"]], t)); }
  } };

/* ================= cena 12 — DIVIDIR PARA CONQUISTAR ================= */
CENAS[12] = { chip: "A ESTRATÉGIA",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "cortando"), "rasga"], [wt(12, "pedacos"), "rasga"], [wt(12, "menores"), "rasga"], [wt(12, "dividir"), "ding"], [wt(12, "conquistar"), "festa"]]; },
  draw(t) {
    const Q = [wt(12, "cortando"), wt(12, "pedacos"), wt(12, "menores")], tDi = wt(12, "dividir"), tCo = wt(12, "conquistar"), cam = camAt(t, [[INI[12], 960, 540, 1], [FIMC[12], 960, 540, 1.03]]); telaGrandeFundo(t, cam, "#e8edff");
    let n = 1; Q.forEach(q => { if (t > q) n *= 2; }); const ul = Q.filter(q => t > q).pop() || INI[12], u = eout(seg(t, ul, ul + .45)), LT = 1240, gap = 26, w = (LT - gap * (n - 1)) / n, h = 230 - 20 * Math.log2(n), cores = ["#fb923c", "#22d3ee", "#a78bfa", "#4ade80"]; for (let i = 0; i < n; i++) { const xf = 960 - LT / 2 + i * (w + gap) + w / 2, par = Math.floor(i / 2), wp = (LT - gap * (n / 2 - 1)) / (n / 2), xp = n > 1 ? 960 - LT / 2 + par * (wp + gap) + wp / 2 + (i % 2 ? w / 2 : -w / 2) : xf, x = lerp(xp, xf, u), k = n === 1 ? seg(t, INI[12] + .2, INI[12] + .6) : 1, y = 510 + Math.sin(t * 2.4 + i * .8) * 7; g.save(); g.translate(x, y); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = n === 1 ? "#f87171" : cores[i % 4]; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-w / 2, -h / 2, w, h, 26); g.fill(); g.stroke(); if (n === 1) txt("PROBLEMA GRANDE", 0, 6, 104, 900, "#fff"); else if (n < 8) txt(n === 2 ? "problema menor" : "menor", 0, 5, n === 2 ? 56 : 58, 900, NAVY); g.restore(); const ko = seg(t, tCo - .1 + i * .09, tCo + .2 + i * .09); if (n === 8) { if (ko > 0) visto(x, y, 46, ko); else tz("?", x, y + 5, 80, 900, NAVY); } }
    tela(); const kt = seg(t, tDi - .1, tDi + .5); palavraMascara("DIVIDIR PARA CONQUISTAR", 960, 230, kt, 98); pilula("cortar em pedaços menores e resolver", 960, 800, seg(t, tCo + .2, tCo + .6), YEL, 50);
    leo(200, PY, .56, [[INI[12], "assustada"], [Q[1], "curiosa"], [tCo, "feliz"]], t); virado(1730, () => bia(1730, PY, .56, [[INI[12], "explicando"], [tCo, "animada"]], t));
  } };

/* ================= cena 13 — A REVANCHE ================= */
CENAS[13] = { chip: "A REVANCHE",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "escondeu"), "misterio"], ...V13().slice(0, 4).map(v => [v[0] - .1, "tec"]), [wt(13, "vinte", 1) + .4, "festa"], [wt(13, "Cinco", 1) || 225.4, "pop"], [wt(13, "duas"), "ding"], [wt(13, "cumprida"), "festa"]]; },
  draw(t) {
    const V = V13(), tEs = wt(13, "escondeu"), tSe = wt(13, "Sempre"), tAc = V[4][3], tDu = wt(13, "duas"), tMi = wt(13, "Missao"), tCu = wt(13, "cumprida"), t5 = 225.4;
    const cam = camAt(t, [[INI[13], 960, 540, 1], [tSe - .3, 960, 540, 1], [tSe + .4, 950, 540, 1.02], [tAc, 950, 540, 1.02], [tAc + .8, 960, 540, 1, "out"], [FIMC[13], 960, 540, .98]]); fundoNoite(t, cam);
    rodada(t, V, [[V[0][3] + .05, 50, 100], [V[1][3] + .05, 1, 25], [V[2][3] + .05, 37, 49], [V[3][3] + .05, 31, 36]], { ini: 1, semResp: tMi - .1, vg: .3 });
    const voo = eio(seg(t, tEs - .1, tEs + 1)); if (t > tEs - .6 && voo < 1) peca3d("presente", gira(t), lerp(BX - 180, TRX + 210, voo), lerp(720, 560, voo) - Math.sin(Math.PI * voo) * 260, .44 * (1 - voo * .75), voo * 1.3);
    const ka = seg(t, tAc - .1, tAc + .3); if (ka > 0) { const y = yF(28); brilho(TRX + TRW / 2, y, 200, .9, t); peca3d("presente", gira(t), TRX + TRW / 2, y - 6 - Math.abs(Math.sin(t * 4)) * 14, .36 * back(cl(ka))); estouro(TRX + TRW / 2, y, t, tAc, "#fde047"); }
    painelFichas(t, i => i < 5 ? seg(t, V[i][0] - .45, V[i][0] + .05) : 0, { ok: i => i > 4 ? seg(t, tDu - .1 + (i - 5) * .15, tDu + .2 + (i - 5) * .15) : 0 });
    leo(LX, PY - (t > tAc ? Math.abs(Math.sin(t * 6)) * 12 : 0), PS, [[INI[13], "animada"], [tSe, "foco"], [tAc - .05, "feliz"]], t); virado(BX, () => bia(BX, PY, PS, [[INI[13], "orgulhosa"], [tSe, "curiosa"], [tAc - .05, "animada"], [tMi, "feliz"]], t));
    tela(); confete(t, tAc, 1400, 560); pilula("5 fichas usadas, 2 sobrando", 1400, 572, surge(t, t5, tMi - .1), YEL, 44); palavra("MISSÃO CUMPRIDA!", 1400, 490, seg(t, tMi - .05, tMi + .35), 82); confete(t, tCu, 960, 420);
  } };
const V13 = () => [[220.5, 50, "baixo", 220.6], [221.5, 25, "alto", 221.6], [222.5, 37, "baixo", 222.6], [223.4, 31, "baixo", 223.5], [224.35, 28, "achou", 224.55]];

/* ================= cena 14 — ONDE EU USO ISSO? ================= */
CENAS[14] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "dicionario"), "pop"], [wt(14, "meio"), "rasga"], [wt(14, "contatos"), "pop"], [wt(14, "pular"), "voa"], [wt(14, "sites"), "pop"], [wt(14, "guarda"), "tec"], [wt(14, "milesimos"), "ding"]]; },
  draw(t) {
    const tD = wt(14, "dicionario"), tMe = wt(14, "meio"), tFr = wt(14, "frente"), tTr = wt(14, "tras"), tC = wt(14, "contatos"), tOr = wt(14, "ordem"), tPu = wt(14, "pular"), tN = wt(14, "nome"), tS = wt(14, "sites"), tB = wt(14, "bancos"), tG = wt(14, "guarda"), tMi = wt(14, "milesimos");
    const cam = camAt(t, [[INI[14], 960, 540, 1], [tD - .3, 960, 540, 1], [tD + .3, 940, 545, 1.05], [tC, 960, 545, 1.05], [tS, 980, 545, 1.05], [FIMC[14], 980, 545, 1.06]]); telaGrandeFundo(t, cam, "#fff7e0");
    [[400, tD], [960, tC], [1520, tS]].forEach(([x, q], i) => { const k = seg(t, tD - .2, tD + .2) * (1 - seg(t, q - .15, q + .1)); if (k > 0) { g.save(); g.globalAlpha *= k; g.setLineDash([22, 16]); g.lineDashOffset = -t * 30; g.strokeStyle = "#d6c38a"; g.lineWidth = 7; rr(x - 240, 240, 480, 620, 30); g.stroke(); g.setLineDash([]); txt(String(i + 1), x, 560, 150, 900, "#e8d9a8"); g.restore(); } });
    cartaoBranco(400, 550, 500, 640, seg(t, tD - .25, tD + .2), -.015, () => { txt("DICIONÁRIO", 0, -262, 50, 900, NAVY); peca3d("livro", gira(t), 0, -50, .68 * (1 + .08 * pisca(t, tMe, tMe + .5)), Math.sin(t * 1.4) * .03); if (t > tMe) pilula("meio", 0, -200, seg(t, tMe - .1, tMe + .2), YEL, 36); [["◀", -1, tTr], ["▶", 1, tFr]].forEach(([, l, q]) => { const k = seg(t, q - .15, q + .15); g.save(); g.globalAlpha *= .25 + .75 * k; const v = k * Math.sin(t * 6) * 8; poly([[l * (60 + v), 104], [l * (130 + v), 144], [l * (60 + v), 184]], "#fb923c", NAVY, 5); g.restore(); }); txtFit("abre no meio", 0, 254, 440, 42, 800, NAVY); });
    cartaoBranco(960, 550, 500, 640, seg(t, tC - .25, tC + .2), .012, () => { txt("CONTATOS", 0, -262, 50, 900, NAVY); peca3d("celularLista", gira(t), -138, -20, .56, -.04); const nomes = ["Ana", "Bruno", "Caio", "Davi", "Eva", "Gabi", "Hugo", "Iara", "João", "Lia", "Maria", "Mário", "Nina", "Otávio"], u = eio(seg(t, tPu - .1, tPu + .6)), of = lerp(0, 9, u) + .15 * Math.sin(t * 2); g.save(); rr(-4, -206, 226, 380, 20); g.fillStyle = "#e0f2fe"; g.strokeStyle = NAVY; g.lineWidth = 5; g.fill(); g.stroke(); g.clip(); nomes.forEach((n, i) => { const y = -168 + (i - of) * 66; if (y < -240 || y > 210) return; const alvo = i === 10 && t > tN - .5; g.fillStyle = alvo ? "#fde047" : "#fff"; g.strokeStyle = "#94a3b8"; g.lineWidth = 2; rr(8, y - 28, 202, 56, 12); g.fill(); g.stroke(); txt(n, 24, y + 2, 36, 800, NAVY, "left"); }); g.restore(); txtFit("em ordem alfabética", 0, 254, 440, 40, 800, NAVY); });
    cartaoBranco(1520, 550, 500, 640, seg(t, tS - .25, tS + .2), -.012, () => { txt("BANCO DE DADOS", 0, -262, 46, 900, NAVY); if (t > tMi) brilho(-110, -20, 220, .8 * Math.max(0, Math.sin(t * 6)), t, "34,211,238"); peca3d("servidor", gira(t), -116, -20, .56); [["sites de busca", tS + .3], ["tudo em ordem", wt(14, "ordem", 1)]].forEach(([s, q], i) => { const k = seg(t, q - .1, q + .2); if (k > 0) { g.save(); g.translate(112, -120 + i * 100); g.scale(back(k), back(k)); g.fillStyle = i ? "#dcfce7" : "#e0f2fe"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-108, -36, 216, 72, 16); g.fill(); g.stroke(); txtFit(s, 0, 2, 196, 32, 900, NAVY); g.restore(); } }); const km = seg(t, tMi - .1, tMi + .2); if (km > 0) { g.save(); g.translate(112, 98); g.scale(back(km), back(km)); poly([[14, -62], [-40, 12], [-6, 12], [-18, 66], [42, -14], [6, -14]], YEL, NAVY, 5); g.restore(); } txtFit("responde na hora", 0, 254, 440, 42, 800, NAVY); });
    tela(); palavra("ONDE EU USO ISSO?", 960, 480, seg(t, INI[14] + .1, INI[14] + .5) * (1 - seg(t, tD - .45, tD - .15)), 100);
  } };

/* ================= cena 15 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 4 é clicado, a metade de baixo da torre apaga e acende em onda, o presente 3D cai no
   meio, estoura em confete com "É PELO MEIO!" e a dupla corre e bate as mãos. Som de fechamento: "fecho". */
CENAS[15] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[15] + .1, "whoosh"], [wt(15, "Missao") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .85, "voa"], [v + 1.5, "tec"], [v + 2.05, "pop"], [v + 3.1, "festa"], [v + 3.15, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tMi = wt(15, "Missao"), tCl = v + .5, tCai = v + 1.5, tAb = v + 2.1, tBate = v + 3.15; const cam = camAt(t, [[INI[15], 960, 560, .97], [FIM, 960, 560, 1]]); fundoNoite(t, cam, 1);
    const onda = n => t < tCl ? 1 : .35 + .65 * Math.max(0, Math.sin((t - tCl) * 6 - n * .09)); torre(t, onda, { x: 90, w: 260, yb: 880, h: 620, eco: seg(t, tCl, tCl + .3), ecoCor: "#fb923c" }); torre(t, onda, { x: 1570, w: 260, yb: 880, h: 620, eco: seg(t, tCl, tCl + .3), ecoCor: "#fb923c" });
    tela(); const corre = eio(seg(t, v + 2.3, v + 3.05)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.9, v + 3.55))) * 36;
    const kc = ein(seg(t, v + .85, tCai)), qu = t > tCai ? Math.exp(-(t - tCai) * 7) * Math.abs(Math.cos((t - tCai) * 14)) : 0, ab = seg(t, tAb, tAb + .3); if (t > v + .85 && ab < 1) { g.save(); g.globalAlpha *= 1 - ab; peca3d("presente", gira(t), 960, lerp(-160, 560, kc) - qu * 60, .62 * (1 + ab * .5), 0, 1 + qu * .12, 1 - qu * .1); g.restore(); }
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[15] + .1, INI[15] + .5), 70);
    const kf = eout(seg(t, INI[15] + .3, INI[15] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 290, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 338, 50, 900, NAVY); g.restore();
    estouro(960, 540, t, tAb, "#fde047"); confete(t, tAb, 960, 520);
    const kp = seg(t, tAb + .05, tAb + .4); if (kp > 0) { brilho(960, 520, 320, .7 * kp, t); palavra("É PELO MEIO!", 960, 520, kp, 100); }
    leo(lerp(520, 840, corre), 905 - pulo, .62, [[INI[15], "feliz"], [tMi - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0); virado(lerp(1400, 1080, corre), () => bia(lerp(1400, 1080, corre), 905 - pulo, .62, [[INI[15], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 690 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560); botaoMissao("Missão 4", 960, 540, seg(t, tMi - .25, tMi + .2), t, tCl); confete(t, tCl, 960, 540);
  } };

comTransicoes(CENAS, { 1: "iris", 3: "cortina", 6: "iris", 7: "wipe", 8: "cortina", 10: "iris", 11: "wipe", 12: "cortina", 13: "iris", 14: "wipe", 15: "cortina" });
iniciarVideo(CENAS);
