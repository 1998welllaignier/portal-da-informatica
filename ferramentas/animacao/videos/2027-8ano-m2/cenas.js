/* ============================================================================
   8º ano · Missão 2 · MEXENDO NA LISTA: INSERIR, REMOVER E CONTAR! — animação em código (19/12/2026)
   MUNDO DO VÍDEO: a entrada do show da turma no pátio. A lista FILA é a fila da entrada; cada pessoa
   usa uma pulseira que acende o número da sua posição (as pulseiras mudam sozinhas quando alguém
   entra ou sai, porque o número vem do lugar onde a pessoa está); na porta, a Bia tem o contador de
   cliques.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito, voz-2027-8ano-m2-v2.mp3 (crivo 🟢 em 19/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const LEO = { camisa: "#16a34a", cabelo: "#1c1310", tipo: "curto", pele: "#a86b45", calca: "#1e3a8a" };
const BIA8 = { camisa: "#e11d48", cabelo: "#4a2c17", tipo: "longo", pele: "#e0ac80", calca: "#334155", enfeite: "estrela" };
const GENTE = {
  Ana: { camisa: "#f59e0b", cabelo: "#2b1a12", tipo: "longo", pele: "#c98b5e", calca: "#1e3a8a" },
  Bia: BIA8,
  Caio: { camisa: "#2563eb", cabelo: "#111827", tipo: "curto", pele: "#8a5534", calca: "#334155" },
  Duda: { camisa: "#a855f7", cabelo: "#7c2d12", tipo: "longo", pele: "#f1c27d", calca: "#0f766e" },
  Enzo: { camisa: "#14b8a6", cabelo: "#1c1310", tipo: "curto", pele: "#e0ac80", calca: "#1e293b" },
  Gabi: { camisa: "#ec4899", cabelo: "#a16207", tipo: "longo", pele: "#5c3a24", calca: "#4c1d95" } };
const COR_LISTA = "#745ba5";
const leo = (x, y, s, keys, t, passo) => pers(LEO, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });
const bia = (x, y, s, keys, t, passo) => pers(BIA8, x, y, s, keys, t, passo == null ? { passo: 0 } : { passo });

/* ---------------- o mundo: pátio, portão e a fila ---------------- */
const YF = 700, SF = .62;                     // quadril de quem está na fila (pés em ~YF + 93) e escala
const SLOT = p => 1300 - (p - 1) * 230;       // x da posição p (1 = perto do portão)
const PORTA = 1800;                            // centro do portão do show
/** fundo do pátio no fim da tarde, com varal de luzes e o muro da escola (parallax) */
function patio(t, cam, noite) {
  fundoCor(noite ? "#1e1b4b" : "#fb923c", noite ? "#7c3aed" : "#fde68a");
  camCamada(cam[0], cam[1], cam[2], t, .25);
  g.fillStyle = noite ? "rgba(255,255,255,.8)" : "rgba(255,247,200,.9)"; g.beginPath(); g.arc(300, 170, 60, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const x = ((i * 610 + t * 14) % 3300) - 700, y = 110 + (i % 2) * 70; g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.arc(x, y, 40, 0, 7); g.arc(x + 50, y - 12, 50, 0, 7); g.arc(x + 100, y, 38, 0, 7); g.fill(); }
  camCamada(cam[0], cam[1], cam[2], t, .55);
  // muro da escola com janelas
  g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-900, 330, 3800, 330, 0); g.fill(); g.stroke();
  for (let x = -800; x < 2900; x += 260) { g.fillStyle = noite ? "#fde68a" : "#7dd3fc"; rr(x, 380, 150, 110, 10); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 75, 380); g.lineTo(x + 75, 490); g.stroke(); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  // chão do pátio
  g.fillStyle = "#cbd5e1"; g.fillRect(-2000, 660, 7000, 1400); g.fillStyle = "#94a3b8"; for (let x = -2000; x < 5000; x += 160) g.fillRect(x, 660, 4, 600);
  g.fillStyle = "#e2e8f0"; g.fillRect(-2000, 660, 7000, 14);
  // varal de luzes
  g.strokeStyle = "#334155"; g.lineWidth = 3; g.beginPath(); for (let x = -300; x <= 2300; x += 20) { const y = 240 + Math.sin((x + 300) / 260 * Math.PI) * 26; x === -300 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (let x = -280, i = 0; x <= 2300; x += 70, i++) { const y = 252 + Math.sin((x + 300) / 260 * Math.PI) * 26, on = .55 + .45 * Math.sin(t * 4 + i); g.fillStyle = `hsla(${(i * 47) % 360},90%,${55 + 15 * on}%,1)`; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); }
}
/** o portão do show (arco de luzes) */
function portao(t, k) {
  if (k <= 0) return; g.save(); g.globalAlpha *= cl(k);
  g.strokeStyle = NAVY; g.lineWidth = 6; g.fillStyle = "#7c3aed";
  rr(PORTA - 130, 330, 40, 470, 10); g.fill(); g.stroke(); rr(PORTA + 90, 330, 40, 470, 10); g.fill(); g.stroke();
  g.fillStyle = "#4c1d95"; rr(PORTA - 170, 270, 340, 90, 24); g.fill(); g.stroke(); txt("🎤 SHOW", PORTA, 318, 40, 900, YEL);
  for (let i = 0; i < 10; i++) { const a = Math.PI + i / 9 * Math.PI, x = PORTA + Math.cos(a) * 190, y = 360 + Math.sin(a) * 70; g.fillStyle = Math.floor(t * 6 + i) % 2 ? YEL : "#fff"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  g.fillStyle = "rgba(253,224,71,.18)"; g.fillRect(PORTA - 90, 360, 180, 440);
  g.restore();
}
/** a placa luminosa TAMANHO, pendurada no muro */
function placaTamanho(x, y, n, k, pulso, t) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y + Math.sin(t * 2) * 3); g.scale(z, z);
  g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(-90, -70); g.lineTo(-60, -44); g.moveTo(90, -70); g.lineTo(60, -44); g.stroke();
  if (pulso > 0) brilho(0, 0, 200, pulso, t);
  g.fillStyle = "#0f172a"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-170, -46, 340, 92, 20); g.fill(); g.stroke();
  txt("TAMANHO", -46, 2, 32, 900, "#93c5fd"); g.fillStyle = YEL; g.beginPath(); g.arc(110, 0, 34, 0, 7); g.fill(); txt(String(n), 110, 3, 44, 900, NAVY);
  g.restore();
}
/** pulseira acesa (aparece acima da cabeça) com o número da posição */
function pulseira(x, y, n, aceso, t, cor) {
  g.save(); g.translate(x, y);
  if (aceso > 0) brilho(0, 0, 70, .6 * aceso, t, "253,224,71");
  g.strokeStyle = NAVY; g.lineWidth = 4; g.fillStyle = cor || "#334155"; rr(-46, -20, 92, 40, 20); g.fill(); g.stroke();
  g.fillStyle = aceso > 0 ? `rgba(253,224,71,${.35 + .65 * aceso})` : "#64748b"; g.beginPath(); g.arc(0, 0, 24, 0, 7); g.fill(); g.stroke();
  if (aceso > 0) { g.globalAlpha *= cl(aceso * 2); txt(n ? String(n) : "", 0, 2, 30, 900, NAVY); }
  g.restore();
}
/** caminho de uma pessoa: x0 e uma lista de [t0, t1, x1] (ease suave entre cada trecho) */
function caminho(t, x0, mv) { let x = x0, anda = 0;
  for (const [a, b, x1] of mv) { if (t < a) break; const k = seg(t, a, b); x = lerp(x, x1, eio(k)); if (k > 0 && k < 1) anda = 1; if (k < 1) break; x = x1; }
  return [x, anda]; }
/** a posição (1, 2, …) que a pulseira mostra: vem do lugar onde a pessoa está (null se fora da fila) */
const posDe = x => { const p = Math.round((1300 - x) / 230) + 1; return (x > 150 && x < 1380 && p >= 1 && p <= 6) ? p : null; };

/* o roteiro da fila inteira (tempos pela fala) — calculado uma vez */
let ROT = null;
function roteiroFila() {
  if (ROT) return ROT;
  const r = {}, i1 = INI[1];
  const tA = wt(1, "Ana"), tB = wt(1, "Bia"), tC = wt(1, "Caio"), tD = wt(1, "Duda");
  const t4 = wt(4, "andou"), tS = wt(4, "saiu"), t6 = wt(6, "entrou"), tG = wt(6, "Gabi");
  const tE = wt(3, "Enzo"), tEn = wt(12, "contador"), FORA = -350;
  // na cena 12 cada um entra no show (passa pelo portão), um por um
  const entra = i => [[tEn + i * .55, tEn + i * .55 + 1.1, PORTA + 40]];
  r.Ana = [FORA, [[i1 + .2, tA, SLOT(1)], [t6, t6 + .9, SLOT(2)], ...entra(1)]];
  r.Bia = [FORA, [[i1 + .5, tB, SLOT(2)], [tS, tS + 1.6, PORTA]]];
  r.Caio = [FORA, [[i1 + .8, tC, SLOT(3)], [t4, t4 + .9, SLOT(2)], [t6, t6 + .9, SLOT(3)], ...entra(2)]];
  r.Duda = [FORA, [[i1 + 1.1, tD, SLOT(4)], [t4, t4 + .9, SLOT(3)], [t6, t6 + .9, SLOT(4)], ...entra(3)]];
  r.Enzo = [FORA, [[tE - .3, tE + 1.7, SLOT(5)], [t4, t4 + .9, SLOT(4)], [t6, t6 + .9, SLOT(5)], ...entra(4)]];
  r.Gabi = [2300, [[tG - .2, tG + 1.4, 1450], [t6, t6 + .9, SLOT(1)], ...entra(0)]];
  ROT = r; return r;
}
/** desenha a fila (atrás do Léo). o = { foco: nome → 0..1, luz: 0..1 (pulseiras acesas), nomes: 0..1 } */
function fila(t, o) {
  o = o || {}; const R = roteiroFila(), pessoas = [];
  for (const nome in R) { const [x, anda] = caminho(t, R[nome][0], R[nome][1]); pessoas.push({ nome, x, anda }); }
  pessoas.sort((a, b) => a.x - b.x);
  let n = 0;
  pessoas.forEach(p => { if (p.x < -250 || p.x > 2250) return;
    const dentro = p.x > PORTA - 20 && p.nome !== "Bia", sai = dentro ? seg(p.x, PORTA - 20, PORTA + 40) : 0; if (sai >= 1) return;
    const pos = p.nome === "Bia" && p.x > 1400 ? null : posDe(p.x); if (pos) n++;
    g.save(); g.globalAlpha *= 1 - sai;
    const foco = o.foco ? (o.foco[p.nome] || 0) : 0; if (foco > 0) brilho(p.x, YF - 60, 170, foco, t);
    const pose = p.nome === "Bia" && p.x > 1400 ? "animada" : foco > .3 ? "feliz" : "foco";
    pers(GENTE[p.nome], p.x, YF, SF, [[0, pose]], t, { passo: p.anda ? Math.sin(t * 12) : 0 });
    if (!(p.nome === "Bia" && p.x > 1400)) { const luz = o.luz == null ? 1 : (typeof o.luz === "function" ? o.luz(p.nome) : o.luz); pulseira(p.x, YF - 250, pos, luz * (pos ? 1 : .2), t, GENTE[p.nome].camisa); }
    const kn = o.nomes == null ? 1 : o.nomes; if (kn > 0) pilula(p.nome, p.x, YF - 318, kn, "#fff", 26);
    g.restore(); });
  return n;
}
/** as 3 vagas das operações (no alto da tela). ks = [inserir no fim, numa posição, remover] (0..1 carimbo) */
const OPS = [["➕", "inserir no fim"], ["➕", "inserir numa posição"], ["➖", "remover"]];
function vagasHUD(t, k, ks, acende) {
  if (k <= 0) return; tela(); g.save(); g.globalAlpha *= cl(k);
  OPS.forEach(([em, nome], i) => { const x = 500 + i * 460, y = 145, w = 430;
    const a = acende === i ? .5 + .5 * Math.sin(t * 8) : 0;
    g.fillStyle = a > 0 ? `rgba(253,224,71,${.5 + .4 * a})` : "rgba(255,255,255,.9)"; g.strokeStyle = NAVY; g.lineWidth = 4; g.setLineDash(ks[i] > 0 ? [] : [12, 9]); rr(x - w / 2, y - 34, w, 68, 34); g.fill(); g.stroke(); g.setLineDash([]);
    txt(em + " " + nome, x - 22, y + 2, 26, 900, NAVY);
    visto(x + w / 2 - 34, y, 26, ks[i], false); });
  g.restore();
}
const kOps = t => [seg(t, wt(3, "fim"), wt(3, "fim") + .35), seg(t, wt(6, "Inserir"), wt(6, "Inserir") + .35), seg(t, wt(4, "Remover"), wt(4, "Remover") + .35)];
/** cartão branco com conteúdo desenhado no centro (entra como adesivo) */
function cartaoBranco(x, y, w, h, k, rot, dentro) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 34); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, 1, rot, k); }
const telaGrande = (t, cam) => telaGrandeFundo(t, cam, "#eef2f8");

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.5, "pop"], [wt(0, "inserir") - .1, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 540, 1.14], [FIMC[0], 960, 540, 1, "out"]]);
    patio(t, cam, true); portao(t, 1);
    tela();
    letraJanela("LISTA", 960, 290, 250, seg(t, .2, .8), (c2, w, h, tt) => {
      const gr = c2.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#7c3aed"); gr.addColorStop(1, "#ec4899"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) { const x = ((tt * 150 + i * 110) % (w + 220)) - 110, y = h * .55; c2.fillStyle = ["#f59e0b", "#2563eb", "#a855f7", "#14b8a6", "#ec4899", "#e11d48", "#16a34a"][i]; c2.beginPath(); c2.arc(x, y, 34, 0, 7); c2.fill();
        c2.fillStyle = "#fde68a"; c2.beginPath(); c2.arc(x, y - 58, 18, 0, 7); c2.fill(); c2.fillStyle = "#1e2a4a"; c2.font = "900 22px Poppins"; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillText(String(i + 1), x, y - 57); } }, t);
    palavraMascara("INSERIR, REMOVER E CONTAR!", 960, 520, seg(t, wt(0, "inserir") - .15, wt(0, "inserir") + .6), 70);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 620, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 664, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A FILA DO SHOW: Ana, Bia, Caio e Duda ================= */
CENAS[1] = { chip: "A FILA DO SHOW",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "FILA"), "pop"], ...["Ana", "Bia", "Caio", "Duda"].map(n => [wt(1, n), "tique"]), [wt(1, "pulseira"), "ding"]]; },
  draw(t) {
    const tP = wt(1, "pulseira"), tF = wt(1, "FILA");
    const cam = camAt(t, [[INI[1], 1500, 520, 1.18], [tF - .3, 1100, 540, 1.02], [tP - .3, 960, 520, 1.06], [wt(1, "posicao") - .2, 960, 540, 1]]);
    patio(t, cam, false); portao(t, 1);
    fila(t, { luz: nm => seg(t, tP + ["Ana", "Bia", "Caio", "Duda"].indexOf(nm) * .18, tP + .3 + ["Ana", "Bia", "Caio", "Duda"].indexOf(nm) * .18), foco: { Ana: seg(t, wt(1, "Ana"), wt(1, "Ana") + .2) * (1 - seg(t, wt(1, "Bia"), wt(1, "Bia") + .3)), Bia: seg(t, wt(1, "Bia"), wt(1, "Bia") + .2) * (1 - seg(t, wt(1, "Caio"), wt(1, "Caio") + .3)), Caio: seg(t, wt(1, "Caio"), wt(1, "Caio") + .2) * (1 - seg(t, wt(1, "Duda"), wt(1, "Duda") + .3)), Duda: seg(t, wt(1, "Duda"), wt(1, "Duda") + .2) * (1 - seg(t, wt(1, "Cada"), wt(1, "Cada") + .3)) } });
    leo(1580, 730, .66, [[INI[1], "animada"], [tF - .05, "explicando"], [tP - .05, "feliz"]], t);
    tela(); const kL = seg(t, tF - .1, tF + .4) * (1 - seg(t, tP - .3, tP)); if (kL > 0) pilula("lista FILA", 960, 250, kL, COR_LISTA, 44);
  } };

/* ================= cena 2 — OPERAÇÃO: as 3 vagas ================= */
CENAS[2] = { chip: "OPERAÇÕES",
  sons() { return [[INI[2] + .1, "whoosh"], [wt(2, "Chega"), "pop"], [wt(2, "sai"), "desce"], [wt(2, "passar"), "voa"], [wt(2, "operacao"), "ding"], [wt(2, "inserir", 0), "pop"], [wt(2, "inserir", 1), "pop"], [wt(2, "remover"), "pop"]]; },
  draw(t) {
    const tO = wt(2, "operacao"), tT = wt(2, "tres");
    const cam = camAt(t, [[INI[2], 960, 500, 1.08], [tO - .3, 960, 520, 1.04], [tT - .3, 960, 560, 1]]);
    telaGrande(t, cam);
    // chega gente, sai gente, passa na frente
    const kI = 1 - seg(t, tO - .4, tO);
    if (kI > 0) { g.save(); g.globalAlpha *= kI;
      [["Chega", "🙋 chega gente", "#16a34a"], ["sai", "🚶 sai gente", "#e11d48"], ["passar", "⏩ passa na frente", "#f59e0b"]].forEach(([w, s, c], i) => pilula(s, 480 + i * 480, 420 + (i % 2) * 60, seg(t, wt(2, w) - .05, wt(2, w) + .3), c, 46));
      const kM = seg(t, wt(2, "muda") - .1, wt(2, "muda") + .3); if (kM > 0) { const sh = Math.sin(t * 20) * 6 * kM; for (let i = 0; i < 5; i++) { g.fillStyle = ["#f59e0b", "#2563eb", "#a855f7", "#14b8a6", "#ec4899"][i]; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(660 + i * 150 + (i % 2 ? sh : -sh), 650, 44, 0, 7); g.fill(); g.stroke(); } }
      g.restore(); }
    // OPERAÇÃO + as 3 vagas tracejadas (com o espaço do carimbo)
    const kV = seg(t, tT - .2, tT + .3);
    if (kV > 0) OPS.forEach(([em, nome], i) => { const ki = seg(t, wt(2, i < 2 ? "inserir" : "remover", i < 2 ? i : 0) - .1, wt(2, i < 2 ? "inserir" : "remover", i < 2 ? i : 0) + .35);
      adesivo(fora => { rr(-250, -150, 500, 300, 36); if (fora) return g.stroke(); g.fillStyle = "rgba(255,255,255,.9)"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.setLineDash([16, 12]); g.stroke(); g.setLineDash([]);
        txt(em, 0, -60, 70, 900, NAVY); txt(nome, 0, 30, 38, 900, NAVY); g.strokeStyle = "#94a3b8"; g.lineWidth = 4; g.setLineDash([8, 8]); g.beginPath(); g.arc(190, -100, 34, 0, 7); g.stroke(); g.setLineDash([]); }, 440 + i * 520, 640, .95, (i - 1) * .03, ki); });
    tela(); palavraMascara("OPERAÇÃO", 960, 250, seg(t, tO - .1, tO + .6), 100);
  } };

/* ================= cena 3 — INSERIR NO FIM: chegou o Enzo ================= */
CENAS[3] = { chip: "INSERIR NO FIM",
  sons() { return [[wt(3, "Enzo"), "whoosh"], [wt(3, "Inserir"), "pop"], [wt(3, "fim"), "carimbo"], [wt(3, "Ninguem"), "tique"], [wt(3, "cinco"), "ding"]]; },
  draw(t) {
    const tE = wt(3, "Enzo"), tN = wt(3, "Ninguem"), tT = wt(3, "tamanho");
    const cam = camAt(t, [[INI[3], 700, 560, 1.1], [tE + .4, 520, 560, 1.16], [tN - .3, 960, 540, 1], [tT - .2, 900, 520, 1.04]]);
    patio(t, cam, false); portao(t, 1);
    const n = fila(t, { foco: { Enzo: seg(t, tE, tE + .3) * (1 - seg(t, tN, tN + .4)) } });
    leo(1580, 730, .66, [[INI[3], "foco"], [tN - .05, "explicando"]], t);
    placaTamanho(330, 250, n, seg(t, tT - .2, tT + .3), seg(t, wt(3, "cinco") - .1, wt(3, "cinco") + .3) * (1 - seg(t, wt(3, "cinco") + .8, wt(3, "cinco") + 1.4)), t);
    // "ninguém muda": as 4 pulseiras dão uma piscadinha
    tela(); const kI = seg(t, wt(3, "Inserir") - .1, wt(3, "Inserir") + .6) * (1 - seg(t, tT - .5, tT - .1)); if (kI > 0) palavraMascara("INSERIR", 960, 235, kI, 78);
    vagasHUD(t, seg(t, INI[3], INI[3] + .4), kOps(t), t > wt(3, "fim") - .3 && t < wt(3, "fim") + 1 ? 0 : -1);
  } };

/* ================= cena 4 — REMOVER: a Bia saiu, os de trás andam para a frente ================= */
CENAS[4] = { chip: "REMOVER",
  sons() { return [[wt(4, "saiu"), "whoosh"], [wt(4, "Remover"), "carimbo"], [wt(4, "andou"), "voa"], [wt(4, "Caio"), "tique"], [wt(4, "dois"), "ding"], [wt(4, "quatro"), "desce"]]; },
  draw(t) {
    const tS = wt(4, "saiu"), tA = wt(4, "andou"), tC = wt(4, "Caio"), tT = wt(4, "tamanho");
    const cam = camAt(t, [[INI[4], 1150, 540, 1.04], [tS + .2, 1350, 520, 1.1], [wt(4, "pulseiras") - .3, 900, 540, 1], [tC - .3, 1000, 480, 1.3], [tT - .3, 900, 520, 1.02]]);
    patio(t, cam, false); portao(t, 1);
    const n = fila(t, { foco: { Caio: seg(t, tC - .1, tC + .3) * (1 - seg(t, tT - .3, tT)) } });
    leo(1580, 730, .66, [[INI[4], "foco"], [tS + .3, "feliz"], [tA - .05, "explicando"]], t);
    placaTamanho(330, 250, n, 1, seg(t, wt(4, "quatro") - .1, wt(4, "quatro") + .3) * (1 - seg(t, wt(4, "quatro") + .8, wt(4, "quatro") + 1.4)), t);
    // holofote no Caio: 3 → 2
    const kh = seg(t, tC - .2, tC + .2) * (1 - seg(t, tT - .4, tT)); if (kh > 0) { tela(); holofote(...naTelaCam(cam, t, SLOT(2), YF - 120), 230, kh * .7); aplicaCam(cam[0], cam[1], cam[2], t); }
    tela(); const kR = seg(t, wt(4, "Remover") - .1, wt(4, "Remover") + .6) * (1 - seg(t, wt(4, "pulseiras") - .4, wt(4, "pulseiras"))); if (kR > 0) palavraMascara("REMOVER", 960, 235, kR, 78);
    const k32 = seg(t, wt(4, "tres") - .1, wt(4, "tres") + .3) * (1 - seg(t, tT - .2, tT + .2)); if (k32 > 0) pilula("Caio: 3 → 2", 960, 240, k32, "#2563eb", 44);
    vagasHUD(t, 1, kOps(t), t > wt(4, "Remover") - .3 && t < wt(4, "Remover") + 1 ? 2 : -1);
  } };
/** onde um ponto do mundo aparece na tela, com a câmera cam (sem a deriva) */
function naTelaCam(cam, t, x, y) { aplicaCam(cam[0], cam[1], cam[2], t); const p = naTela(x, y); tela(); return p; }

/* ================= cena 5 — DESLOCAR ================= */
CENAS[5] = { chip: "DESLOCAR",
  sons() { return [[wt(5, "deslocar"), "ding"], [wt(5, "sai"), "desce"], [wt(5, "frente"), "voa"], [wt(5, "entra"), "pop"], [wt(5, "tras", 1), "voa"]]; },
  draw(t) {
    const tD = wt(5, "deslocar"), tS = wt(5, "sai"), tF = wt(5, "frente"), tE = wt(5, "entra"), tT = wt(5, "tras", 1);
    const cam = camAt(t, [[INI[5], 960, 520, 1.06], [tS - .3, 960, 470, 1], [tE - .3, 960, 630, 1]]);
    telaGrande(t, cam);
    const cores = ["#f59e0b", "#2563eb", "#a855f7", "#14b8a6"];
    // fileira de cima: alguém sai (o 2º) e os de trás andam para a frente
    const kA = seg(t, tS - .3, tS + .2);
    if (kA > 0) { g.save(); g.globalAlpha *= cl(kA); txt("quando alguém SAI", 960, 360, 40, 900, "#e11d48");
      const anda = eio(seg(t, tF - .2, tF + .7)), sai = seg(t, tS, tS + .6);
      for (let i = 0; i < 4; i++) { let x = 600 + i * 240, y = 470, a = 1; if (i === 1) { y -= sai * 120; a = 1 - sai; } if (i > 1) x -= anda * 240; const p = i > 1 ? (anda > .5 ? i : i + 1) : i + 1;
        g.save(); g.globalAlpha *= a; g.fillStyle = cores[i]; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 70, y - 60, 140, 120, 24); g.fill(); g.stroke(); g.fillStyle = YEL; g.beginPath(); g.arc(x, y, 32, 0, 7); g.fill(); g.stroke(); txt(String(p), x, y + 3, 36, 900, NAVY); g.restore(); }
      if (anda > 0) { g.save(); g.globalAlpha *= cl(anda * 3) * (1 - seg(t, tE - .4, tE)); g.strokeStyle = "#16a34a"; g.fillStyle = "#16a34a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(1280, 580); g.lineTo(940, 580); g.stroke(); poly([[900, 580], [950, 550], [950, 610]], "#16a34a"); g.restore(); pilula("← para a frente", 1110, 650, seg(t, tF, tF + .3), "#16a34a", 34); }
      g.restore(); }
    // fileira de baixo: alguém entra antes e eles andam para trás
    const kB = seg(t, tE - .3, tE + .2);
    if (kB > 0) { g.save(); g.globalAlpha *= cl(kB); txt("quando alguém ENTRA antes", 960, 780, 40, 900, "#2563eb");
      const anda = eio(seg(t, tT - .3, tT + .6)), entra = seg(t, tE, tE + .6);
      for (let i = 0; i < 3; i++) { const x = 600 + i * 240 + anda * 240, p = anda > .5 ? i + 2 : i + 1; g.fillStyle = cores[i + 1]; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 70, 830, 140, 120 * 0 + 110, 24); g.fill(); g.stroke(); g.fillStyle = YEL; g.beginPath(); g.arc(x, 885, 30, 0, 7); g.fill(); g.stroke(); txt(String(p), x, 888, 34, 900, NAVY); }
      if (entra > 0) { const y = lerp(700, 885, eio(entra)); g.save(); g.globalAlpha *= cl(entra * 2); g.fillStyle = "#ec4899"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(530, y - 55, 140, 110, 24); g.fill(); g.stroke(); g.restore(); }
      pilula("para trás →", 1400, 885, seg(t, tT, tT + .3), "#2563eb", 34);
      g.restore(); }
    tela(); palavraMascara("DESLOCAR", 960, 210, seg(t, tD - .1, tD + .6), 96);
  } };

/* ================= cena 6 — INSERIR NUMA POSIÇÃO: a Gabi na posição 1 ================= */
CENAS[6] = { chip: "INSERIR NUMA POSIÇÃO",
  sons() { return [[wt(6, "Gabi"), "whoosh"], [wt(6, "Inserir"), "carimbo"], [wt(6, "entrou"), "voa"], [wt(6, "cinco"), "ding"]]; },
  draw(t) {
    const tG = wt(6, "Gabi"), tI = wt(6, "Inserir"), tE = wt(6, "entrou"), tC = wt(6, "cinco");
    const cam = camAt(t, [[INI[6], 1400, 520, 1.12], [tI - .3, 1250, 540, 1.04], [tE - .3, 900, 540, 1], [tC - .3, 900, 520, 1.02]]);
    patio(t, cam, false); portao(t, 1);
    const n = fila(t, { foco: { Gabi: seg(t, tG, tG + .3) * (1 - seg(t, tC - .2, tC)) } });
    leo(1580, 730, .66, [[INI[6], "surpresa"], [tI - .05, "explicando"], [tE + .8, "feliz"]], t);
    placaTamanho(330, 250, n, 1, seg(t, tC - .1, tC + .3) * (1 - seg(t, tC + .8, tC + 1.4)), t);
    // riscos de movimento no passinho para trás
    const kp = seg(t, tE, tE + .9); if (kp > 0 && kp < 1) for (let p = 1; p <= 4; p++) riscosVelocidade(SLOT(p) + 60 - kp * 230, YF - 40, Math.PI, Math.sin(Math.PI * kp), t, "rgba(30,42,74,.5)");
    tela(); const kI = seg(t, tI - .1, tI + .6) * (1 - seg(t, tE - .4, tE)); if (kI > 0) palavraMascara("INSERIR NUMA POSIÇÃO", 900, 235, kI, 62);
    const kP = seg(t, wt(6, "um") - .05, wt(6, "um") + .3) * (1 - seg(t, tC - .3, tC)); if (kP > 0) pilula("Gabi → posição 1", 960, 240, kP, "#ec4899", 44);
    vagasHUD(t, 1, kOps(t), t > tI - .3 && t < tI + 1 ? 1 : -1);
  } };

/* ================= cena 7 — RESUMO DAS 3 OPERAÇÕES ================= */
CENAS[7] = { chip: "RESUMINDO",
  sons() { return [[INI[7] + .1, "whoosh"], [wt(7, "fim"), "carimbo"], [wt(7, "posicao"), "carimbo"], [wt(7, "remover"), "carimbo"]]; },
  draw(t) {
    const tF = wt(7, "fim"), tP = wt(7, "posicao"), tR = wt(7, "remover");
    const cam = camAt(t, pullback(INI[7] + .2, 1.4, [440, 560, 1.25], [960, 560, 1], INI[7]));
    const cam2 = t < tP - .3 ? cam : camAt(t, [[tP - .3, 960, 560, 1], [tR - .3, 1000, 560, 1.03]]);
    telaGrande(t, cam2);
    const mini = (i, x, y, k) => { const cores = ["#f59e0b", "#2563eb", "#a855f7", "#14b8a6"]; const a = eio(seg(t, k + .2, k + 1.1));
      const caixa = (xx, yy, cor, al) => { g.save(); g.globalAlpha *= al; g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 4; rr(xx - 32, yy - 32, 64, 64, 14); g.fill(); g.stroke(); g.restore(); };
      for (let j = 0; j < 4; j++) { let xx = x - 160 + j * 80, yy = y, al = 1;
        if (i === 1 && j > 0) xx += a * 80; if (i === 2 && j === 1) { yy -= a * 80; al = 1 - a; } if (i === 2 && j > 1) xx -= a * 80;
        caixa(xx, yy, cores[j], al); }
      if (i === 0) { const kk = seg(t, k + .2, k + .8); caixa(x + 160, y - (1 - kk) * 60, "#16a34a", kk); }
      if (i === 1) { const kk = seg(t, k + .6, k + 1.2); caixa(x - 80, y - (1 - kk) * 60, "#ec4899", kk); } };
    [[tF, "ninguém muda de lugar"], [tP, "empurra para trás →"], [tR, "← puxa para a frente"]].forEach(([tt, frase], i) => {
      const x = 440 + i * 520, k = seg(t, INI[7] + i * .15, INI[7] + .45 + i * .15);
      adesivo(fora => { rr(-240, -230, 480, 460, 36); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
        txt(OPS[i][0] + " " + OPS[i][1], 0, -170, 32, 900, NAVY); }, x, 520, 1, (i - 1) * .025, k);
      if (k > 0) { mini(i, x, 520, tt); pilula(frase, x, 680, seg(t, tt + .3, tt + .7), i === 0 ? "#16a34a" : i === 1 ? "#2563eb" : "#e11d48", 28); visto(x + 200, 330, 34, seg(t, tt - .1, tt + .3), false); } });
  } };

/* ================= cena 8 — CONTADOR: a Bia na porta ================= */
CENAS[8] = { chip: "CONTADOR",
  sons() { const s = [[wt(8, "porta"), "whoosh"], [wt(8, "contador", 1), "ding"], [wt(8, "zero"), "pop"], [wt(8, "soma"), "pop"]]; [0, 1, 2].forEach(i => s.push([wt(8, "contou") + .3 + i * .7, "click"])); return s; },
  draw(t) {
    const tC = wt(8, "contou"), tK = wt(8, "contador", 1), tZ = wt(8, "zero"), tS = wt(8, "soma");
    const cam = camAt(t, [[INI[8], 700, 560, 1.12], [tK - .3, 960, 540, 1], [tS - .2, 1000, 520, 1.04]]);
    telaGrande(t, cam);
    bia(520, 700, .95, [[INI[8], "animada"], [tK - .05, "explicando"], [tS - .05, "feliz"]], t);
    // o contador de cliques (a cada clique, soma 1)
    const cl0 = tC + .3, nCl = t < cl0 ? 0 : Math.min(3, 1 + Math.floor((t - cl0) / .7)), aperta = t > cl0 && t < cl0 + 2.1 ? Math.sin(((t - cl0) % .7) / .7 * Math.PI) : 0;
    const kD = seg(t, INI[8] + .2, INI[8] + .6);
    adesivo(fora => { rr(-150, -120, 300, 240, 50); if (fora) return g.stroke(); g.fillStyle = "#94a3b8"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
      g.fillStyle = "#0f172a"; rr(-110, -90, 220, 110, 16); g.fill(); txt(String(nCl).padStart(3, "0"), 0, -33, 70, 900, "#4ade80");
      g.fillStyle = "#e11d48"; g.beginPath(); g.arc(0, 75 + aperta * 8, 38, 0, 7); g.fill(); g.stroke(); }, 860, 470, .95, -.05, kD);
    // o conceito: começa em 0, soma 1
    const kA = seg(t, tK - .1, tK + .4);
    cartaoBranco(1450, 520, 560, 420, kA, .03, () => { txt("variável", 0, -150, 40, 900, "#b8467a");
      const v = t < tS ? 0 : Math.min(3, 1 + Math.floor((t - tS) / .6));
      g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-90, -90, 180, 130, 22); g.fill(); g.stroke(); txt(String(v), 0, -22, 80, 900, NAVY);
      pilula("começa em 0", 0, 90, seg(t, tZ - .05, tZ + .3), "#2563eb", 30); pilula("+1 a cada vez", 0, 160, seg(t, tS - .05, tS + .3), "#16a34a", 30); });
    tela(); palavraMascara("CONTADOR", 1450, 230, seg(t, tK - .1, tK + .6), 84);
  } };

/* ================= cena 9 — O DESAFIO: quantas notas ≥ 5? ================= */
const NT = [8, 4, 6, 3, 9], NTW = ["oito", "quatro", "seis", "tres", "nove"];
CENAS[9] = { chip: "DESAFIO",
  sons() { return [[wt(9, "desafio"), "desce"], ...NTW.map(w => [wt(9, w), "tique"]), [wt(9, "maiores"), "alerta"], [wt(9, "percorre"), "whoosh"], [wt(9, "testa"), "ding"]]; },
  draw(t) {
    const tD = wt(9, "desafio"), tM = wt(9, "maiores"), tP = wt(9, "percorre"), tT = wt(9, "testa");
    const cam = camAt(t, [[INI[9], 960, 560, 1.04], [tD + .2, 960, 500, 1.1], [tP - .3, 960, 540, 1]]);
    estudio(t, cam, "#1e3a8a", "#0f172a");
    // placa do desafio cai
    const kq = EASE.mola(cl(seg(t, tD - .1, tD + .7)));
    if (kq > 0) { g.save(); g.translate(960, lerp(-300, 330, kq)); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 7; rr(-560, -150, 1120, 300, 40); g.fill(); g.stroke();
      txt("🏆 DESAFIO DO LÉO", 0, -100, 40, 900, "#e11d48");
      NT.forEach((v, i) => { const x = -360 + i * 180, k = seg(t, wt(9, NTW[i]) - .05, wt(9, NTW[i]) + .3); if (k <= 0) return; const z = back(k);
        const testa = tP > 0 && t > tP ? seg(t, tP + i * .45, tP + .3 + i * .45) * (1 - seg(t, tP + .45 + i * .45, tP + .8 + i * .45)) : 0;
        g.save(); g.translate(x, 0); g.scale(z * (1 + .15 * testa), z * (1 + .15 * testa)); if (testa > 0) brilho(0, 0, 90, testa, t); g.fillStyle = "#e0e7ff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-62, -50, 124, 100, 20); g.fill(); g.stroke(); txt(String(v), 0, 3, 54, 900, NAVY); g.restore(); });
      pilula("quantas são ≥ 5?", 0, 110, seg(t, tM - .1, tM + .3), YEL, 38);
      g.restore(); }
    leo(380, 800, .7, [[INI[9], "curiosa"], [tD - .05, "surpresa"], [tM - .05, "pensando"], [tP - .05, "foco"]], t);
    pilula("percorrer = passar por todos", 1300, 760, seg(t, tP + .2, tP + .6), "#16a34a", 36);
    pilula("testar um por um", 1300, 850, seg(t, tT, tT + .35), "#2563eb", 36);
  } };

/* ================= cena 10 — CONTANDO: o portão ≥ 5 ================= */
const NTW10 = ["Oito", "Quatro", "Seis", "Tres", "Nove"];
CENAS[10] = { chip: "CONTANDO",
  sons() { const s = [[wt(10, "zero"), "pop"]]; NTW10.forEach((w, i) => s.push([wt(10, w) + .5, NT[i] >= 5 ? "click" : "alerta"])); s.push([wt(10, "Resposta"), "ding"], [wt(10, "notas"), "festa"]); return s; },
  draw(t) {
    const tZ = wt(10, "zero"), tR = wt(10, "Resposta");
    const cam = camAt(t, [[INI[10], 960, 520, 1.06], [tZ + .3, 960, 540, 1], [tR - .3, 1000, 520, 1.04]]);
    telaGrande(t, cam);
    // o portão do teste
    g.fillStyle = "#1e293b"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(880, 300, 40, 400, 10); g.fill(); g.stroke(); rr(1080, 300, 40, 400, 10); g.fill(); g.stroke(); rr(860, 250, 280, 90, 24); g.fill(); g.stroke(); txt("nota ≥ 5 ?", 1000, 297, 38, 900, YEL);
    // as notas passam uma por uma
    let cont = 0;
    NT.forEach((v, i) => { const t0 = wt(10, NTW10[i]); if (t < t0 - .6) return; const passa = v >= 5;
      const a = seg(t, t0 - .6, t0 + .3), b = seg(t, t0 + .3, t0 + 1.1);
      let x = lerp(300, 1000, eio(a)), y = 560; if (passa) { x = lerp(x, 1380 + i * 85, eio(b)); y = lerp(560, 640, eio(b)); } else { y = lerp(560, 790, eio(b)); x = lerp(x, 640 + i * 70, eio(b)); }
      if (passa && t > t0 + .5) cont++;
      const cor = t > t0 + .2 ? (passa ? "#22c55e" : "#f87171") : "#e0e7ff";
      g.save();  g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 62, y - 50, 124, 100, 20); g.fill(); g.stroke(); txt(String(v), x, y + 3, 54, 900, NAVY);
      if (t > t0 + .2) txt(passa ? "✓" : "✗", x + 50, y - 50, 40, 900, passa ? "#15803d" : "#b91c1c"); g.restore(); });
    // o contador
    const kc = seg(t, tZ - .1, tZ + .3);
    adesivo(fora => { rr(-170, -110, 340, 220, 36); if (fora) return g.stroke(); g.fillStyle = "#0f172a"; g.fill(); txt("contador", 0, -60, 34, 900, "#93c5fd"); txt(String(cont), 0, 25, 100, 900, "#4ade80"); }, 1550, 330, 1, .03, kc);
    if (t > tR - .1) brilho(1550, 355, 200, .8 * (1 - seg(t, tR + 1.5, tR + 2.5)), t, "74,222,128");
    tela(); palavra("3 notas!", 1550, 560, seg(t, wt(10, "notas") - .1, wt(10, "notas") + .3), 80); confete(t, wt(10, "notas"), 1550, 420);
  } };

/* ================= cena 11 — NO EDITOR DE BLOCOS ================= */
const GAV = [["📺", "Mostrar", COR_BLOCO.mostrar], ["🔢", "Número", COR_BLOCO.numero], ["📦", "Variável", COR_BLOCO.variavel], ["🔀", "Se", "#5b80a5"], ["👉", "Para cada", "#5ba55b"], ["📝", "Listas", COR_LISTA]];
const NOTAS11 = [8, 4, 6, 3, 9, 5], NOTAS11W = ["oito", "quatro", "seis", "tres", "nove", "cinco"];
function listaNotas11(x, y, t, kItem, brilhoI) {
  const cw = 70; g.save(); g.translate(x, y);
  g.fillStyle = COR_LISTA; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-26, -96, cw * 6 + 52, 200, 26); g.fill(); g.stroke(); txt("📝 notas", cw * 3, -62, 32, 900, "#fff");
  NOTAS11.forEach((v, i) => { const xx = i * cw, k = kItem(i); g.fillStyle = "rgba(255,255,255,.25)"; rr(xx + 3, -32, cw - 6, 84, 14); g.fill();
    const b = brilhoI(i); if (b > 0) brilho(xx + cw / 2, 10, 80, b, t, v >= 5 ? "74,222,128" : "248,113,113");
    if (k > 0) { const z = back(cl(k)); g.save(); g.translate(xx + cw / 2, 10); g.scale(z, z); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-30, -32, 60, 64, 12); g.fill(); g.stroke(); txt(String(v), 0, 3, 32, 900, NAVY); g.restore(); } });
  g.restore();
}
CENAS[11] = { chip: "NO EDITOR",
  sons() { const s = [[INI[11] + .1, "whoosh"], [wt(11, "variavel"), "click"], [wt(11, "Dentro"), "click"], [wt(11, "item"), "click"], [wt(11, "alterar"), "click"], [wt(11, "mostrar"), "click"], [wt(11, "Rode"), "click"], [wt(11, "quatro", 1), "ding"]]; NOTAS11W.forEach(w => s.push([wt(11, w), "tique"])); return s; },
  draw(t) {
    const tV = wt(11, "variavel"), tD = wt(11, "Dentro"), tI = wt(11, "item"), tA = wt(11, "alterar"), tM = wt(11, "mostrar"), tR = wt(11, "Rode"), t4 = wt(11, "quatro", 1);
    const cam = camAt(t, [[INI[11], 960, 540, .94], [wt(11, "lista") - .3, 1300, 420, 1.06], [tV - .3, 820, 440, 1.04], [tD - .3, 800, 520, 1.02], [tR - .3, 1000, 560, 1.02]]);
    fundoCor("#c7d2fe", "#e0e7ff"); aplicaCam(cam[0], cam[1], cam[2], t);
    janelaEditor(40, 150, 1350, 720, GAV, tA < t ? 2 : tI < t ? 3 : tD < t ? 4 : 2, seg(t, INI[11] + .2, INI[11] + .5), t);
    // percorrer de verdade quando roda: cada nota acende (verde passa, vermelho não)
    const run = i => seg(t, tR + .2 + i * .25, tR + .4 + i * .25) * (1 - seg(t, tR + .5 + i * .25, tR + .8 + i * .25));
    listaNotas11(1440, 300, t, i => seg(t, wt(11, NOTAS11W[i]) - .05, wt(11, NOTAS11W[i]) + .3), run);
    const kD = seg(t, tD - .1, tD + .4), kI = seg(t, tI - .1, tI + .4);
    // braços dos blocos "para cada" e "se" (a boca onde os blocos de dentro encaixam)
    if (kD > 0) { g.save(); g.globalAlpha *= cl(kD * 2); g.fillStyle = "#5ba55b"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(385, 440, 40, 250, 0); g.fill(); g.stroke(); rr(385, 680, 300, 34, [0, 0, 14, 14]); g.fill(); g.stroke(); g.restore(); }
    if (kI > 0) { g.save(); g.globalAlpha *= cl(kI * 2); g.fillStyle = "#5b80a5"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(425, 540, 40, 110, 0); g.fill(); g.stroke(); rr(425, 640, 260, 30, [0, 0, 14, 14]); g.fill(); g.stroke(); g.restore(); }
    bloco(385, 250, ["definir", { s: "azuis", tipo: "var" }, "para", { s: "0", brilho: seg(t, wt(11, "zero") - .1, wt(11, "zero") + .3) * (1 - seg(t, wt(11, "zero") + .8, wt(11, "zero") + 1.2)) }], seg(t, tV - .1, tV + .4), t, { cor: COR_BLOCO.variavel });
    bloco(385, 356, ["para cada item", { s: "n", tipo: "var" }, "na lista", { s: "notas", tipo: "var" }], kD, t, { cor: "#5ba55b" });
    bloco(425, 456, ["se", { s: "n ≥ 5", brilho: seg(t, wt(11, "maior") - .1, wt(11, "maior") + .3) * (1 - seg(t, wt(11, "maior") + .9, wt(11, "maior") + 1.3)) }], kI, t, { cor: "#5b80a5" });
    bloco(465, 556, ["alterar", { s: "azuis", tipo: "var" }, "por", { s: "1" }], seg(t, tA - .1, tA + .4), t, { cor: COR_BLOCO.variavel });
    bloco(385, 736, ["mostrar na tela", { s: "azuis", tipo: "var" }], seg(t, tM - .1, tM + .4), t, { cor: COR_BLOCO.mostrar, saida: true });
    pilula("dentro do para cada", 1000, 400, seg(t, tD, tD + .3) * (1 - seg(t, tI - .2, tI + .1)), "#5ba55b", 30);
    botaoRodar(1200, 800, seg(t, tR - .1, tR + .3), t);
    telaSaida(1450, 560, 400, 260, ["4"], seg(t, t4 - .15, t4 + .4), t);
    tela();
  } };

/* ================= cena 12 — VITÓRIA: a fila entra no show ================= */
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { const s = [[INI[12] + .1, "whoosh"], ...["Gabi", "Ana", "Caio", "Duda", "Enzo"].map(n => [wt(12, n), "tique"]), [wt(12, "cumprida"), "festa"]]; for (let i = 0; i < 5; i++) s.push([wt(12, "contador") + i * .55 + 1, "click"]); return s; },
  draw(t) {
    const tK = wt(12, "contador"), tCu = wt(12, "cumprida"), nomes = ["Gabi", "Ana", "Caio", "Duda", "Enzo"];
    const cam = camAt(t, pullback(INI[12] + .3, 1.6, [1300, 520, 1.25], [1050, 540, .96], INI[12]));
    patio(t, cam, true); portao(t, 1);
    const foco = {}; nomes.forEach((n, i) => foco[n] = seg(t, wt(12, n) - .05, wt(12, n) + .25) * (1 - seg(t, wt(12, n) + .5, wt(12, n) + .8)));
    fila(t, { foco });
    leo(1580, 730, .66, [[INI[12], "foco"], [tK - .05, "orgulhosa"], [tCu - .05, "feliz"]], t);
    // o contador da porta, na mão da Bia
    const n = Math.max(0, Math.min(5, Math.floor((t - tK - 1) / .55) + 1));
    adesivo(fora => { rr(-90, -60, 180, 120, 26); if (fora) return g.stroke(); g.fillStyle = "#0f172a"; g.fill(); txt(String(n).padStart(3, "0"), 0, 3, 52, 900, "#4ade80"); }, PORTA + 105, 560, .9, .04, seg(t, tK - .2, tK + .2));
    tela(); palavra("MISSÃO CUMPRIDA!", 960, 230, seg(t, tCu, tCu + .4), 80); confete(t, tCu, 960, 300);
  } };

/* ================= cena 13 — ONDE EU USO ISSO? ================= */
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[13] + .1, "whoosh"], [wt(13, "inserir"), "pop"], [wt(13, "lixeira"), "desce"], [wt(13, "icone"), "ding"], [wt(13, "seguir"), "pop"], [wt(13, "presenca"), "pop"], [wt(13, "contador"), "click"]]; },
  draw(t) {
    const tC = wt(13, "carrinho"), tIn = wt(13, "inserir"), tL = wt(13, "lixeira"), tIc = wt(13, "icone"), tP = wt(13, "playlist"), tS = wt(13, "seguir"), tPr = wt(13, "presenca"), tK = wt(13, "contador");
    const cam = camAt(t, [[INI[13], 960, 540, 1.04], [tC - .3, 480, 520, 1.12], [tP - .4, 960, 520, 1.1], [tPr - .3, 1440, 540, 1.12], [FIMC[13] - 1, 960, 540, 1, "out"]]);
    telaGrande(t, cam);
    // 1) carrinho da loja on-line
    const nProd = (t > tIn ? 1 : 0) + (t > tIn + .5 ? 1 : 0) + (t > tIn + 1 ? 1 : 0) - (t > tL + .2 ? 1 : 0);
    adesivo(fora => { rr(-200, -300, 400, 600, 44); if (fora) return g.stroke(); g.fillStyle = "#1f2937"; g.fill(); g.fillStyle = "#f8fafc"; rr(-176, -262, 352, 524, 24); g.fill();
      txt("🛒", 90, -210, 60, 900, NAVY); g.fillStyle = "#e11d48"; g.beginPath(); g.arc(130, -240, 24, 0, 7); g.fill(); txt(String(Math.max(0, nProd)), 130, -238, 28, 900, "#fff");
      if (t > tIc) brilho(130, -240, 70, .8 * (1 - seg(t, tIc + 1.2, tIc + 2)), t);
      ["👟", "🎧", "📘"].forEach((e, i) => { const k = seg(t, tIn + i * .5, tIn + .3 + i * .5), tira = i === 1 ? seg(t, tL, tL + .5) : 0; if (k <= 0 || tira >= 1) return; const y = -120 + i * 110 - (i === 2 ? eio(seg(t, tL + .3, tL + .8)) * 110 : 0); g.save(); g.globalAlpha *= k * (1 - tira); g.translate(tira * 120, 0); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-150, y - 40, 300, 80, 16); g.fill(); g.stroke(); txt(e + " produto " + (i + 1), -40, y + 2, 26, 800, NAVY); txt("🗑️", 110, y + 2, 30, 900, NAVY); g.restore(); });
      }, 480, 500, .95, -.03, seg(t, tC - .1, tC + .4));
    pilula("adicionar = inserir", 480, 860 - 40, seg(t, tIn, tIn + .3) * (1 - seg(t, tL - .3, tL)), "#16a34a", 30); pilula("🗑️ = remover", 480, 820, seg(t, tL, tL + .3) * (1 - seg(t, tIc - .3, tIc)), "#e11d48", 30); pilula("número = tamanho", 480, 820, seg(t, tIc, tIc + .3), YEL, 30);
    // 2) playlist com "tocar a seguir"
    adesivo(fora => { rr(-230, -260, 460, 520, 34); if (fora) return g.stroke(); g.fillStyle = "#0f172a"; g.fill(); txt("🎵 playlist", 0, -200, 34, 900, "#fff");
      const ins = eio(seg(t, tS, tS + .8)), musicas = ["Música A", "Música B", "Música C"];
      musicas.forEach((m, i) => { const y = -120 + i * 90 + (i >= 1 ? ins * 90 : 0); g.fillStyle = "#1e293b"; rr(-190, y - 36, 380, 72, 14); g.fill(); txt((i + 1 + (i >= 1 && ins > .5 ? 1 : 0)) + ". " + m, -150, y + 2, 26, 800, "#e2e8f0", "left"); });
      if (ins > 0) { g.save(); g.globalAlpha *= ins; g.fillStyle = "#7c3aed"; rr(-190, -30 - 36 + (1 - ins) * -60, 380, 72, 14); g.fill(); txt("2. Música nova ⏭", -150, -28, 26, 800, "#fff", "left"); g.restore(); } }, 960, 500, .95, .03, seg(t, tP - .1, tP + .4));
    pilula("tocar a seguir = inserir no meio", 960, 820, seg(t, tS, tS + .3) * (1 - seg(t, tPr - .3, tPr)), "#7c3aed", 28);
    // 3) lista de presença com contador
    adesivo(fora => { rr(-230, -260, 460, 520, 34); if (fora) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); txt("📋 presença", 0, -200, 34, 900, NAVY);
      let c = 0; for (let i = 0; i < 5; i++) { const veio = i !== 2, k = seg(t, tK - .2 + i * .3, tK + .1 + i * .3); if (veio && k > .5) c++; const y = -120 + i * 70; g.strokeStyle = NAVY; g.lineWidth = 3; g.strokeRect(-170, y - 22, 44, 44); if (k > 0) txt(veio ? "✓" : "✗", -148, y + 2, 34, 900, veio ? "#16a34a" : "#e11d48"); g.fillStyle = "#cbd5e1"; rr(-100, y - 10, 180, 20, 10); g.fill(); }
      g.fillStyle = "#0f172a"; rr(90, 150, 110, 80, 16); g.fill(); txt(String(c), 145, 192, 46, 900, "#4ade80"); }, 1440, 500, .95, -.02, seg(t, tPr - .1, tPr + .4));
    tela(); palavra("ONDE EU USO ISSO?", 960, 470, seg(t, FIMC[12] + .1, FIMC[12] + .5) * (1 - seg(t, tC - .4, tC)), 76);
  } };

/* ================= cena 14 — CARTÃO FINAL ================= */
CENAS[14] = { chip: "",
  sons() { return [[INI[14] + .1, "whoosh"], [wt(14, "listas"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[14], 960, 540, 1.06], [FIM, 960, 540, 1]]);
    patio(t, cam, true); portao(t, 1);
    leo(420, 760, .66, [[INI[14], "feliz"]], t); bia(1500, 760, .64, [[INI[14], "animada"]], t);
    tela(); palavra("AGORA É COM VOCÊS!", 960, 230, seg(t, INI[14] + .1, INI[14] + .5), 76);
    const kf = eout(seg(t, INI[14] + .3, INI[14] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(520, 760, 880, 100, 50); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 812, 54, 900, NAVY); g.restore();
  } };

iniciarVideo(CENAS);
