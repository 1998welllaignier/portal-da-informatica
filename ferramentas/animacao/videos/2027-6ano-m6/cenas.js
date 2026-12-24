/* ============================================================================
   6º ano · Missão 6 · BOA CONVIVÊNCIA NA REDE: DO OUTRO LADO TEM GENTE! — animação em código (24/12/2026)
   MUNDO DO VÍDEO: a Cidade dos Balões. Cada mensagem é um balão que sai da janela de quem escreve e voa até as
   janelas dos outros; atrás de cada janela há gente de verdade. Balão solto não volta (pode ser copiado), balão em
   maiúsculas chega gritando, e o golpe é um balão dourado cheio de promessas.
   MAPA: MAPA.md (mesma pasta). Voz: Chilito (voz/voz.mp3, v1). Final animado (padrão desde 24/12/2026).
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const lara = (x, y, s, keys, t, passo) => pers(LARA, x, y, s, keys, t, { passo: passo || 0 });
const caua = (x, y, s, keys, t, passo) => pers(KAUA, x, y, s, keys, t, { passo: passo || 0 });
const ADULTO = { camisa: "#0f766e", cabelo: "#3f2a1d", tipo: "curto", calca: "#334155" };
const adulto = (x, y, s, keys, t) => pers(ADULTO, x, y, s, keys, t, { passo: 0 });
const virado = (x, desenha) => { g.save(); g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); desenha(); g.restore(); };
const emoji = (s, x, y, tam) => { g.font = `${tam}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const pisca = (t, a, b) => seg(t, a - .1, a + .2) * (1 - seg(t, b, b + .3));
const surge = (t, a, b) => seg(t, a - .15, a + .25) * (b == null ? 1 : 1 - seg(t, b - .3, b));
function cartaoBranco(x, y, w, h, k, rot, dentro, cor, sc) { adesivo(fora => { rr(-w / 2, -h / 2, w, h, 30); if (fora) return g.stroke(); g.fillStyle = cor || "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); dentro(); }, x, y, sc || 1, rot, k); }
function tz(s, x, y, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width, m = g.getTransform(), cx = x + (al === "left" ? w / 2 : al === "right" ? -w / 2 : 0);
  const fz = zonaLivre(m.a * cx + m.c * y + m.e, m.b * cx + m.d * y + m.f, w / 2 * m.a, tam * .6 * m.d); if (fz <= 0) return; g.save(); g.globalAlpha *= fz; txt(s, x, y, tam, peso, cor, al); g.restore(); }
function txtFit(s, x, y, maxW, tam, peso, cor, al) { g.font = `${peso} ${tam}px ${F}`; const w = g.measureText(s).width; if (w > maxW) tam = Math.floor(tam * maxW / w); tz(s, x, y, tam, peso, cor, al); }
function placa(s, x, y, k, cor, tam, corT) { pilula(s, x, y, k, cor || "#fff", tam || 40, corT || NAVY); }

/* ---------------- a Cidade dos Balões ---------------- */
const PREDIOS = [[-300, 330, 260, "#6d28d9"], [20, 250, 220, "#7c3aed"], [300, 360, 240, "#4c1d95"], [600, 280, 260, "#6d28d9"], [920, 220, 230, "#5b21b6"], [1210, 320, 250, "#7c3aed"], [1520, 260, 240, "#4c1d95"], [1820, 340, 260, "#6d28d9"], [2120, 290, 240, "#5b21b6"]];
function cidade(t, cam) {
  fundoCor("#fb923c", "#fde68a");
  camCamada(cam[0], cam[1], cam[2], t, .3);
  g.fillStyle = "#fef3c7"; g.beginPath(); g.arc(1400, 380, 110, 0, 7); g.fill();
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(124,58,237,.35)"; const x = -600 + i * 420, h = 260 + (i % 3) * 80; g.fillRect(x, 700 - h, 300, h + 400); }
  camCamada(cam[0], cam[1], cam[2], t, 1);
  PREDIOS.forEach(([x, topo, w, cor], i) => { g.fillStyle = cor; g.strokeStyle = NAVY; g.lineWidth = 6; g.fillRect(x, topo, w, 1200); g.strokeRect(x, topo, w, 1200);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const on = (r * 3 + c + i) % 4 !== 0; g.fillStyle = on ? "#fde047" : "#312e81"; rr(x + 22 + c * (w - 44) / 3, topo + 30 + r * 110, (w - 44) / 3 - 18, 70, 6); g.fill(); } });
  g.fillStyle = "#1e1b4b"; g.fillRect(-2000, 900, 6000, 800);
}
/** balão de mensagem: bola colorida com barbante e um cartãozinho com o texto */
function balaoAr(x, y, s, cor, texto, t, ph, k) {
  if (k != null && k <= 0) return; const z = s * (k == null ? 1 : back(cl(k))); ph = ph || 0; const dy = Math.sin(t * 2.2 + ph) * 8;
  g.save(); g.translate(x, y + dy); g.scale(z, z);
  g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 70); g.quadraticCurveTo(14, 110, -4, 150); g.stroke();
  g.fillStyle = cor; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 70, 82, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-10, 80); g.lineTo(10, 80); g.lineTo(0, 92); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(-26, -34, 14, 22, -.5, 0, 7); g.fill();
  if (texto) { g.font = `900 30px ${F}`; const w = Math.max(120, g.measureText(texto).width + 40); g.fillStyle = "#fff"; g.lineWidth = 4; rr(-w / 2, 150, w, 56, 14); g.fill(); g.stroke(); txt(texto, 0, 179, 30, 900, NAVY); }
  g.restore();
}
/** janela com uma pessoa atrás: rosto simples com a reação ("triste", "susto", "feliz", "neutro") */
function janelaPessoa(x, y, s, reacao, t, k) {
  if (k != null && k <= 0) return; const z = s * (k == null ? 1 : back(cl(k))); g.save(); g.translate(x, y); g.scale(z, z);
  g.fillStyle = "#fde047"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-80, -80, 160, 160, 12); g.fill(); g.stroke();
  g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(0, 10, 46, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#3f2a1d"; g.beginPath(); g.arc(0, -8, 46, Math.PI, 0); g.fill();
  g.fillStyle = NAVY; const sus = reacao === "susto"; g.beginPath(); g.arc(-16, 12, sus ? 7 : 5, 0, 7); g.arc(16, 12, sus ? 7 : 5, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath();
  if (reacao === "feliz") g.arc(0, 26, 16, .2, Math.PI - .2); else if (reacao === "triste") g.arc(0, 44, 14, Math.PI + .3, -.3); else if (sus) { g.ellipse(0, 36, 8, 11, 0, 0, 7); } else { g.moveTo(-12, 34); g.lineTo(12, 34); } g.stroke();
  if (reacao === "triste") { g.fillStyle = "#60a5fa"; g.beginPath(); g.ellipse(-22, 28 + (t * 40 % 30), 5, 8, 0, 0, 7); g.fill(); }
  g.lineWidth = 6; g.beginPath(); g.moveTo(-80, 0); g.lineTo(-56, 0); g.moveTo(56, 0); g.lineTo(80, 0); g.stroke();
  g.restore();
}
function celular(x, y, s, dentro, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); g.fillStyle = NAVY; rr(-120, -220, 240, 440, 34); g.fill(); g.save(); g.beginPath(); g.rect(-104, -196, 208, 392); g.clip(); g.fillStyle = "#e0f2fe"; g.fillRect(-104, -196, 208, 392); if (dentro) dentro(); g.restore(); g.restore(); }
function bolhaChat(x, y, w, texto, cor, tam) { g.fillStyle = cor || "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(x, y, w, 64, 16); g.fill(); g.stroke(); txtFit(texto, x + w / 2, y + 33, w - 20, tam || 24, 900, NAVY); }

/* ---------------- o quadro da netiqueta: 7 vagas que vão se completando ---------------- */
const REGRAS = [["🙂", "respeito"], ["🔇", "sem gritar"], ["🤔", "pense antes"], ["📸", "peça permissão"], ["📰", "não espalhe boato"], ["🔑", "senha é só sua"], ["🙋", "conte a um adulto"]];
function quadroRegras(t, x, y, s, tempos, ativa) {
  g.save(); g.translate(x, y); g.scale(s, s);
  REGRAS.forEach(([e, r], i) => { const cx = -690 + i * 230, q = tempos[i];
    if (q == null || t < q - .25) { g.save(); g.strokeStyle = "rgba(30,42,74,.45)"; g.lineWidth = 5; g.setLineDash([14, 10]); rr(cx - 100, -110, 200, 220, 22); g.stroke(); g.restore(); return; }
    const k = seg(t, q - .25, q + .2), on = i === ativa; g.save(); g.translate(cx, 0); g.scale(back(cl(k)), back(cl(k))); if (on) brilho(0, 0, 150, .8, t);
    g.fillStyle = on ? "#fef9c3" : "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-100, -110, 200, 220, 22); g.fill(); g.stroke(); emoji(e, 0, -40, 70); const pl = r.split(" "); if (pl.length > 1 && r.length > 11) { const m = Math.ceil(pl.length / 2); txtFit(pl.slice(0, m).join(" "), 0, 48, 186, 30, 900, NAVY); txtFit(pl.slice(m).join(" "), 0, 82, 186, 30, 900, NAVY); } else txtFit(r, 0, 60, 186, 32, 900, NAVY); g.restore(); });
  g.restore();
}

/* ================= cena 0 — ABERTURA ================= */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [.35, "voa"], [wt(0, "rede") - .1, "ding"], [wt(0, "outro") - .1, "pop"], [wt(0, "gente"), "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[0, 960, 620, .85], [FIMC[0], 960, 580, .92, "out"]]);
    cidade(t, cam);
    ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b", "#ec4899"].forEach((c, i) => balaoAr(((t * 160 + i * 430) % 2600) - 300, 640 - (i % 3) * 70, .7, c, "", t, i));
    tela();
    palavra("BOA CONVIVÊNCIA NA", 960, 170, seg(t, .1, .5), 60);
    letraJanela("REDE", 960, 360, 220, seg(t, .2, .8), (c2, w, h, tt) => { const gr = c2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fb923c"); gr.addColorStop(1, "#fde68a"); c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { c2.fillStyle = "#6d28d9"; c2.fillRect(i * w / 6, h * .55, w / 6 - 8, h * .5); c2.fillStyle = "#fde047"; c2.fillRect(i * w / 6 + 10, h * .65, 18, 14); }
      const cs = ["#ef4444", "#22c55e", "#3b82f6"]; for (let i = 0; i < 3; i++) { c2.fillStyle = cs[i]; c2.beginPath(); c2.ellipse(((tt * .15 + i * .33) % 1.2) * w - w * .1, h * (.3 + .1 * Math.sin(tt * 2 + i)), h * .09, h * .11, 0, 0, 7); c2.fill(); } }, t);
    palavraMascara("DO OUTRO LADO TEM GENTE!", 960, 560, seg(t, wt(0, "outro") - .2, wt(0, "outro") + .5), 60);
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(560, 760, 800, 84, 42); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 804, 46, 900, NAVY); g.restore();
  } };

/* ================= cena 1 — A MENSAGEM GRITADA ================= */
CENAS[1] = { chip: "NO GRUPO DA TURMA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "perdeu"), "sumiu"], [wt(1, "escreveu"), "tec"], [wt(1, "horrivel"), "alerta"], [wt(1, "foto"), "foto"], [wt(1, "triste"), "desce"]]; },
  draw(t) {
    const tPe = wt(1, "perdeu"), tBr = wt(1, "Bravo"), tEs = wt(1, "escreveu"), tMa = wt(1, "maiusculas"), tHo = wt(1, "horrivel"), tFo = wt(1, "foto"), tPd = wt(1, "pedir"), tLa = wt(1, "Lara", 1), tTr = wt(1, "triste");
    const cam = camAt(t, [[INI[1], 960, 540, 1], [tHo - .3, 760, 500, 1.15], [tLa - .4, 1200, 520, 1.05], [tTr - .1, 1380, 760, 2.0], [FIMC[1], 1380, 760, 2.05]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    caua(420, 880, .64, [[INI[1], "triste"], [tBr - .05, "preocupada"], [tEs - .05, "foco"], [tHo - .05, "confusa"]], t);
    g.save(); g.globalAlpha *= 1 - seg(t, tLa - .5, tLa - .1);
    celular(760, 520, 1.05, () => { g.fillStyle = "#7c3aed"; g.fillRect(-104, -196, 208, 50); tz("grupo da turma", 0, -170, 20, 900, "#fff");
      const k1 = seg(t, tHo - .3, tHo); if (k1 > 0) { g.save(); g.translate(0, -90); g.scale(back(cl(k1)) * (1 + .05 * Math.sin(t * 20) * (t < tFo ? 1 : 0)), back(cl(k1))); g.fillStyle = "#fecaca"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-96, -40, 192, 80, 14); g.fill(); g.stroke(); txt("QUE TIME", 0, -14, 26, 900, "#991b1b"); txt("HORRÍVEL!", 0, 16, 26, 900, "#991b1b"); g.restore(); }
      const k2 = seg(t, tFo - .2, tFo + .3); if (k2 > 0) { g.save(); g.globalAlpha *= k2; g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(-96, 0, 192, 150, 14); g.fill(); g.stroke(); g.fillStyle = "#86efac"; g.fillRect(-84, 12, 168, 110); g.strokeStyle = "#fff"; g.lineWidth = 3; g.strokeRect(-70, 24, 140, 86); g.beginPath(); g.moveTo(0, 24); g.lineTo(0, 110); g.stroke(); g.save(); g.translate(14, 78); g.rotate(1.1); g.fillStyle = "#7c3aed"; rr(-10, -22, 20, 40, 6); g.fill(); g.fillStyle = "#8a5534"; g.beginPath(); g.arc(0, -32, 11, 0, 7); g.fill(); g.fillStyle = "#1c1310"; g.beginPath(); g.arc(0, -36, 11, Math.PI, 0); g.fill(); g.restore(); txt("💥", -34, 60, 26, 900, NAVY); txt("sem pedir", 0, 136, 16, 900, "#991b1b"); g.restore(); } });
    g.restore();
    if (t > tHo - .1 && t < tFo) brilho(760, 430, 170, pisca(t, tHo, tFo), t, "248,113,113");
    const kL = seg(t, tLa - .6, tLa - .2); if (kL > 0) { g.save(); g.globalAlpha *= kL; virado(1380, () => lara(1380, 960, .72, [[INI[1], "surpresa"], [tTr - .2, "triste"]], t)); g.restore(); }
    tela();
    pilula("tudo em maiúsculas", 760, 200, seg(t, tMa - .1, tMa + .3) * (1 - seg(t, tFo - .3, tFo)), "#fecaca", 40, "#991b1b");
  } };

/* ================= cena 2 — A CIDADE DOS BALÕES ================= */
CENAS[2] = { chip: "A CIDADE DOS BALÕES",
  sons() { return [[wt(2, "Vamos"), "whoosh"], [wt(2, "balao"), "voa"], [wt(2, "janela"), "pop"], [wt(2, "gente"), "ding"], [wt(2, "sentimentos"), "sino"]]; },
  draw(t) {
    const tVa = wt(2, "Vamos"), tBa = wt(2, "balao"), tJa = wt(2, "janela", 1), tAt = wt(2, "atras"), tGe = wt(2, "gente"), tSe = wt(2, "sentimentos");
    const cam = camAt(t, pullback(tBa - .3, 2.2, [700, 420, 1.6], [960, 520, .9], INI[2]).concat([[tAt - .2, 960, 520, .9], [tGe - .2, 1100, 470, 1.2], [FIMC[2], 1100, 470, 1.22]]));
    cidade(t, cam);
    const voo = eio(seg(t, tBa, tJa + .4));
    const alvos = [[640, 470], [1000, 470], [1330, 470], [1640, 420]];
    alvos.forEach(([x, y], i) => { const k = seg(t, tJa - .2 + i * .25, tJa + .2 + i * .25); janelaPessoa(x, y, .6, t > Math.min(tSe - .1, tJa + .6 + i * .25) ? ["triste", "susto", "triste", "susto"][i] : "neutro", t, .001 + k); });
    const bx = lerp(430, 1000, voo), by = lerp(420, 220, voo) - Math.sin(Math.PI * voo) * 60; balaoAr(bx, by, .8, "#ef4444", "QUE TIME HORRÍVEL!", t, 0);
    if (voo > 0 && voo < 1) riscosVelocidade(bx - 120, by, 0, .8, t, "rgba(255,255,255,.8)");
    tela();
    placa("atrás de cada janela tem gente de verdade", 960, 190, seg(t, tGe - .1, tGe + .3), YEL, 42);
    virado(1790, () => caua(1790, 900, .42, [[INI[2], "preocupada"], [tSe - .05, "triste"]], t));
  } };

/* ================= cena 3 — APAGOU, MAS JÁ TINHAM COPIADO ================= */
CENAS[3] = { chip: "NÃO TEM VOLTA",
  sons() { return [[wt(3, "apagou"), "click"], [wt(3, "chegado"), "pop"], [wt(3, "copiado"), "glitch"], [wt(3, "sempre"), "alerta"]]; },
  draw(t) {
    const tAr = wt(3, "arrependeu"), tAp = wt(3, "apagou"), tCh = wt(3, "chegado"), tCo = wt(3, "copiado"), tSe = wt(3, "sempre");
    const cam = camAt(t, [[INI[3], 960, 540, 1], [FIMC[3], 960, 540, 1.04]]);
    cidade(t, cam);
    const est = seg(t, tAp, tAp + .3);
    if (est < 1) balaoAr(500, 380, .9 * (1 + .3 * est), "#ef4444", "foto da Lara", t, 0); else estouro(500, 380, t, tAp + .3);
    const copias = [[900, 300], [1150, 380], [1400, 290], [1650, 380], [1250, 220]];
    copias.forEach(([x, y], i) => balaoAr(x, y, .55, "#ef4444", "", t, i + 1, seg(t, tCo - .1 + i * .12, tCo + .2 + i * .12) + (t > tCh ? .001 : 0) * 0));
    if (t > tCo) glitch(t, tCo, .25, .5);
    caua(380, 880, .62, [[INI[3], "preocupada"], [tAp - .05, "foco"], [tCo - .05, "assustada"], [tSe - .05, "triste"]], t);
    tela();
    placa("o que vai para a internet pode ficar lá para sempre", 960, 190, seg(t, tSe - .15, tSe + .25), "#fee2e2", 40, "#7f1d1d");
  } };

/* ================= cena 4 — NETIQUETA ================= */
CENAS[4] = { chip: "NETIQUETA",
  sons() { return [[wt(4, "netiqueta"), "ding"], [wt(4, "net"), "pop"], [wt(4, "etiqueta"), "pop"], [wt(4, "maneiras"), "festa"]]; },
  draw(t) {
    const tNt = wt(4, "netiqueta"), tNe = wt(4, "net", 1), tEt = wt(4, "etiqueta"), tBo = wt(4, "boas");
    const cam = camAt(t, [[INI[4], 960, 540, 1], [FIMC[4], 960, 540, 1.04]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const kN = seg(t, tNe - .1, tNe + .3), kE = seg(t, tEt - .1, tEt + .3), junta = eio(seg(t, tBo - .5, tBo + .2));
    cartaoBranco(lerp(560, 690, junta), 560, 520, 300, kN, -.02, () => { txt("net", 0, -50, 100, 900, "#2563eb"); txt("em inglês: rede", 0, 60, 34, 800, NAVY); });
    cartaoBranco(lerp(1360, 1230, junta), 560, 520, 300, kE, .02, () => { txt("etiqueta", 0, -50, 90, 900, "#7c3aed"); txt("regras de boa educação", 0, 60, 30, 800, NAVY); });
    if (kN > 0 && kE > 0 && junta < .5) txt("+", 960, 560, 110, 900, NAVY);
    tela();
    palavraMascara("NETIQUETA", 960, 200, seg(t, tNt - .1, tNt + .5), 100, junta > .5 ? "as boas maneiras da internet" : "");
    lara(160, 900, .46, [[INI[4], "explicando"], [tBo - .05, "feliz"]], t);
  } };

/* --------- cenas 5 a 8: o quadro da netiqueta vai se completando --------- */
function temposRegras() { return [wt(5, "respeito"), wt(5, "maiusculas"), wt(5, "pense"), wt(6, "Peca"), wt(6, "espalhe"), wt(7, "senha"), wt(8, "conte")]; }

/* ================= cena 5 — RESPEITO, SEM GRITO, PENSE ANTES DE POSTAR ================= */
CENAS[5] = { chip: "REGRAS DA NETIQUETA",
  sons() { return [[wt(5, "respeito"), "pop"], [wt(5, "maiusculas"), "alerta"], [wt(5, "grito"), "zum"], [wt(5, "pense"), "pop"], [wt(5, "postar"), "ding"]]; },
  draw(t) {
    const tp = temposRegras(), tGr = wt(5, "grito"), tPo = wt(5, "postar"), tPu = wt(5, "publicar");
    const cam = camAt(t, [[INI[5], 960, 540, 1], [FIMC[5], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const at = t < tp[1] ? 0 : t < tp[2] ? 1 : 2; quadroRegras(t, 960, 380, .95, tp, at);
    /* a demonstração da regra falada, embaixo */
    const kG = surge(t, tGr, tp[2]); cartaoBranco(960, 720, 900, 200, kG, -.01, () => { txt("OI, TUDO BEM?", -200, -10, 50, 900, "#991b1b"); txt("=", 40, -10, 50, 900, NAVY); emoji("📢", 150, -10, 70); txt("parece grito!", 330, -10, 36, 900, "#991b1b"); });
    const kP = surge(t, tPo); cartaoBranco(960, 720, 900, 200, kP, .01, () => { txt("POSTAR", -410, -10, 56, 900, "#7c3aed", "left"); txt("= publicar mensagem, foto ou vídeo", -150, -10, 32, 800, NAVY, "left"); });
    tela();
    textoNaFala(t, [["respeito", tp[0]], ["·", tp[1] - .1], ["sem gritar", tp[1]], ["·", tp[2] - .1], ["pense antes", tp[2]]], 960, 180, 60);
    lara(150, 900, .44, [[INI[5], "explicando"], [tGr - .05, "surpresa"], [tPu - .05, "explicando"]], t);
  } };

/* ================= cena 6 — PERMISSÃO E BOATO ================= */
CENAS[6] = { chip: "REGRAS DA NETIQUETA",
  sons() { return [[wt(6, "Peca"), "pop"], [wt(6, "decide"), "ding"], [wt(6, "espalhe"), "pop"], [wt(6, "boato"), "alerta"], [wt(6, "machucar"), "sumiu"]]; },
  draw(t) {
    const tp = temposRegras(), tDe = wt(6, "decide"), tBo = wt(6, "boato"), tEn = wt(6, "engana");
    const cam = camAt(t, [[INI[6], 960, 540, 1], [FIMC[6], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const at = t < tp[4] ? 3 : 4; quadroRegras(t, 960, 380, .95, tp, at);
    const kA = surge(t, tp[3] + .2, tp[4]); cartaoBranco(960, 720, 900, 220, kA, -.01, () => { txt("“Posso postar essa foto?”", -110, -40, 40, 900, NAVY); const kd = seg(t, tDe - .1, tDe + .3); g.save(); g.globalAlpha *= .2 + .8 * kd; pilula("sim", -200, 50, 1, "#bbf7d0", 34, "#14532d"); pilula("não", 0, 50, 1, "#fecaca", 34, "#991b1b"); txt("a pessoa decide", 260, 50, 32, 900, "#7c3aed"); g.restore(); });
    const kB = surge(t, tBo); cartaoBranco(960, 720, 900, 220, kB, .01, () => { const u = seg(t, tEn, tEn + 1.2); for (let i = 0; i < 1 + Math.floor(u * 4); i++) { g.save(); g.translate(-390 + i * 95, -10); g.scale(.4, .4); g.fillStyle = "#94a3b8"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 70, 82, 0, 0, 7); g.fill(); g.stroke(); txt("?!", 0, 0, 60, 900, "#fff"); g.restore(); }
      txt("boato = notícia falsa", 240, -30, 36, 900, "#991b1b"); txt("engana e machuca", 240, 26, 30, 800, NAVY); });
    tela();
    textoNaFala(t, [["peça permissão", tp[3]], ["·", tp[4] - .1], ["não espalhe boato", tp[4]]], 960, 180, 60);
    virado(1790, () => caua(1790, 900, .44, [[INI[6], "curiosa"], [tBo - .05, "preocupada"]], t));
  } };

/* ================= cena 7 — A SENHA ================= */
CENAS[7] = { chip: "SENHA",
  sons() { return [[wt(7, "senha"), "ding"], [wt(7, "chave"), "pop"], [wt(7, "forte"), "ding"], [wt(7, "Nada"), "alerta"], [wt(7, "Junte"), "pop"], [wt(7, "meio"), "festa"]]; },
  draw(t) {
    const tp = temposRegras(), tSe = wt(7, "senha"), tCh = wt(7, "chave"), tAm = wt(7, "amigo"), tFo = wt(7, "forte"), tNa = wt(7, "Nada"), tUm = wt(7, "um"), tJu = wt(7, "Junte"), tMe = wt(7, "meio");
    const cam = camAt(t, [[INI[7], 960, 540, 1], [FIMC[7], 960, 540, 1.02]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    quadroRegras(t, 960, 290, .8, tp, 5);
    /* a chave de casa, guardada no bolso */
    const kc = surge(t, tCh, tFo); cartaoBranco(960, 650, 900, 300, kc, -.01, () => { emoji("🔑", -280, -10, 140); txt("é só sua", 80, -40, 60, 900, NAVY); txt("nem o melhor amigo pega", 80, 40, 34, 800, "#7c3aed"); if (t > tAm) visto(330, -60, 32, 1, true); });
    /* o medidor de força */
    const km = seg(t, tFo - .2, tFo + .3); if (km > 0) cartaoBranco(960, 650, 1100, 320, km, .01, () => { txt("senha forte: comprida + maiúsculas + minúsculas + números + símbolos", 0, -110, 26, 800, NAVY);
      const fracas = [["123456", tUm], ["nome", tNa + .3], ["time", tNa + .7]]; fracas.forEach(([s2, q], i) => { const k = seg(t, q - .1, q + .3); g.save(); g.globalAlpha *= .2 + .8 * k; pilula(s2, -380 + i * 190, -20, 1, "#fecaca", 30, "#991b1b"); g.restore(); });
      const nivel = t < tJu ? .2 : .2 + .8 * eio(seg(t, tJu, tJu + 1.2)); if (nivel > .95) { pilula("forte ✓", 330, -20, seg(t, tJu + 1.2, tJu + 1.5), "#bbf7d0", 30, "#14532d"); } g.fillStyle = "#e2e8f0"; rr(-420, 50, 840, 40, 20); g.fill(); g.fillStyle = nivel > .7 ? VERDE : nivel > .4 ? "#f59e0b" : VERM; rr(-420, 50, 840 * nivel, 40, 20); g.fill();
      if (t > tJu + .9) { g.save(); g.globalAlpha *= seg(t, tJu + .9, tJu + 1.3); txt("Pipoca#Lua7Bicicleta", -90, 130, 40, 900, VERDE); g.restore(); pilula("exemplo: não use esta!", 330, 130, seg(t, tJu + 1.6, tJu + 2), "#fecaca", 26, "#991b1b"); } });
    holofote(960, 780, 320, seg(t, tMe - .2, tMe + .2) * .22);
    tela();
    palavraMascara("SENHA", 960, 160, seg(t, tSe - .1, tSe + .5) * (1 - seg(t, tFo - .4, tFo - .1)), 90);
    caua(150, 900, .46, [[INI[7], "curiosa"], [tCh - .05, "foco"], [tNa - .05, "confusa"], [tMe - .05, "animada"]], t);
  } };

/* ================= cena 8 — DADOS PESSOAIS E DESCONHECIDOS ================= */
CENAS[8] = { chip: "CUIDADO!",
  sons() { return [[wt(8, "Dados"), "pop"], [wt(8, "desconhecido"), "misterio"], [wt(8, "perigo"), "alerta"], [wt(8, "pare"), "click"], [wt(8, "conte"), "ding"], [wt(8, "sozinho"), "sino"]]; },
  draw(t) {
    const tp = temposRegras(), tDa = wt(8, "Dados"), tDe = wt(8, "desconhecido"), tPe = wt(8, "perigo"), tPa = wt(8, "pare"), tCo = wt(8, "conte"), tSo = wt(8, "sozinho");
    const cam = camAt(t, [[INI[8], 960, 540, 1], [tCo - .4, 960, 540, 1], [tCo + .2, 1100, 560, 1.08], [FIMC[8], 1100, 560, 1.1]]);
    cidade(t, cam);
    const kd = surge(t, Math.min(tDa, FIMC[7] + .8), tDe); cartaoBranco(960, 420, 1200, 300, kd, -.01, () => { txt("dados pessoais", 0, -100, 44, 900, "#7c3aed"); ["nome completo", "endereço", "telefone", "escola", "onde estou agora"].forEach((s2, i) => pilula(s2, -460 + i * 230, 10, seg(t, tDa + .2 + i * .25, tDa + .5 + i * .25), "#ede9fe", 28, NAVY)); txt("não vão para quem você não conhece", 0, 100, 32, 900, "#991b1b"); });
    const kb = seg(t, tDe - .2, tDe + .3) * (1 - seg(t, tPa, tPa + .4)); if (kb > 0) { balaoAr(1250, 320, .8, "#64748b", "", t, 0, kb); ["foto?", "endereço?", "segredo dos adultos?"].forEach((s2, i) => pilula(s2, 1250, 470 + i * 70, seg(t, tDe + i * .35, tDe + .3 + i * .35) * kb, "#e2e8f0", 30, NAVY)); holofote(1250, 400, 280, kb * .22); }
    const kp = seg(t, tPe - .1, tPe + .3) * (1 - seg(t, tCo - .3, tCo)); if (kp > 0) { g.save(); g.translate(700, 520); g.scale(back(cl(kp)), back(cl(kp))); g.fillStyle = "#fde047"; g.strokeStyle = NAVY; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.lineTo(130, 100); g.lineTo(-130, 100); g.closePath(); g.fill(); g.stroke(); txt("!", 0, 30, 120, 900, NAVY); txt("PERIGO", 0, 150, 44, 900, "#991b1b"); g.restore(); }
    caua(lerp(420, 1000, eio(seg(t, tCo, tCo + 1.2))), 880, .62, [[INI[8], "curiosa"], [tDe - .05, "preocupada"], [tPa - .05, "foco"], [tSo - .05, "feliz"]], t, t > tCo && t < tCo + 1.2 ? 1 : 0);
    const ka = seg(t, tCo - .2, tCo + .3); if (ka > 0) virado(1380, () => adulto(1380, 880, .78, [[INI[8], "explicando"], [tSo - .05, "feliz"]], t));
    tela();
    const kc = seg(t, tCo - .1, tCo + .3); if (kc > 0) placa("🙋 conte a um adulto de confiança", 960, 190, kc, YEL, 44);
    quadroRegras(t, 960, 1200, .4, tp, 6);
  } };

/* ================= cena 9 — O BALÃO DOURADO (golpe) ================= */
CENAS[9] = { chip: "GOLPE!",
  sons() { return [[wt(9, "dourado"), "sino"], [wt(9, "Premio"), "pop"], [wt(9, "hoje"), "pop"], [wt(9, "codigo"), "pop"], [wt(9, "golpe"), "glitch"], [wt(9, "clique"), "rasga"]]; },
  draw(t) {
    const tDo = wt(9, "dourado"), tPr = wt(9, "Premio"), tPs = wt(9, "pressa"), tSe = wt(9, "senha"), tGo = wt(9, "golpe"), tCl = wt(9, "clique"), tRe = wt(9, "responda"), tCo = wt(9, "conte");
    const cam = camAt(t, [[INI[9], 960, 540, 1], [tGo - .3, 960, 500, 1.1], [FIMC[9], 960, 520, 1.04]]);
    cidade(t, cam);
    const quebra = seg(t, tGo, tGo + .3);
    if (quebra < 1) { brilho(960, 420, 260, .9, t); balaoAr(960, 400, 1.4 * (1 - .2 * quebra), "#facc15", "", t, 0); }
    else { g.save(); g.globalAlpha *= 1 - seg(t, tGo + .3, tGo + .8); g.fillStyle = "#facc15"; for (let i = 0; i < 8; i++) { const a = i / 8 * 7, d = 60 + 200 * seg(t, tGo + .3, tGo + .8); g.beginPath(); g.arc(960 + Math.cos(a) * d, 400 + Math.sin(a) * d, 26, 0, 7); g.fill(); } g.restore(); }
    if (t > tGo) glitch(t, tGo, .25, .5);
    [["VOCÊ GANHOU! 🎁", tPr, 640, 300], ["SÓ HOJE! ⏰", tPs, 1290, 300], ["MANDE O CÓDIGO 🔢", tSe, 960, 600]].forEach(([s2, q, x, y]) => { const k = seg(t, q - .1, q + .3) * (1 - seg(t, tCl - .3, tCl)); if (k > 0) { pilula(s2, x, y, k, "#fef9c3", 36, "#92400e"); g.save(); g.font = `900 36px ${F}`; g.translate(x + g.measureText(s2).width / 2 + 70, y - 34); g.strokeStyle = NAVY; g.lineWidth = 7; g.globalAlpha *= k; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); g.beginPath(); g.moveTo(22, 22); g.lineTo(46, 46); g.stroke(); g.restore(); } });
    const kn = seg(t, tCl - .2, tCl + .3); if (kn > 0) cartaoBranco(960, 700, 1200, 220, kn, -.01, () => { [["🔗✂", "não clique no link", tCl], ["🤐", "não responda", tRe], ["🙋", "conte a um adulto", tCo]].forEach(([e, s2, q], i) => { const k = seg(t, q - .1, q + .3); g.save(); g.globalAlpha *= .2 + .8 * k; emoji(e, -440 + i * 400, -30, 60); txt(s2, -440 + i * 400, 50, 30, 900, NAVY); g.restore(); }); });
    tela();
    palavraMascara("É GOLPE!", 960, 180, seg(t, tGo - .1, tGo + .5) * (1 - seg(t, tCl - .4, tCl - .1)), 96);
    lara(150, 900, .46, [[INI[9], "curiosa"], [tGo - .05, "surpresa"], [tCl - .05, "explicando"]], t);
  } };

/* ================= cena 10 — SE ALGUÉM FOR OFENDIDO ================= */
CENAS[10] = { chip: "APOIE O COLEGA",
  sons() { return [[wt(10, "compartilhe"), "pop"], [wt(10, "apoie"), "pop"], [wt(10, "print"), "foto"], [wt(10, "denuncie"), "ding"], [wt(10, "providencias"), "sino"]]; },
  draw(t) {
    const tOf = wt(10, "ofendido"), tCo = wt(10, "compartilhe"), tAp = wt(10, "apoie"), tPr = wt(10, "print"), tIm = wt(10, "imprimir"), tFo = wt(10, "foto"), tDe = wt(10, "denuncie"), tPv = wt(10, "providencias");
    const cam = camAt(t, [[INI[10], 960, 540, 1], [FIMC[10], 960, 540, 1.03]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    const cards = [["🚫", "não compartilhe a ofensa", tCo], ["🤝", "apoie o colega", tAp], ["📸", "guarde o print", tPr], ["🚩", "denuncie", tDe]];
    cards.forEach(([e, s2, q], i) => { const on = pisca(t, q, (cards[i + 1] || [0, 0, tPv + 1])[2]); cartaoBranco(300 + i * 400, 600, 360, 320, seg(t, q - .2, q + .2), i % 2 ? .02 : -.02, () => { if (on > 0) brilho(0, 0, 170, on, t); g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(-140, -120, 30, 0, 7); g.fill(); g.stroke(); txt(String(i + 1), -140, -118, 32, 900, NAVY); emoji(e, 0, -40, 90); txtFit(s2, 0, 80, 320, 32, 900, NAVY); }); });
    tela();
    termoIngles("print", "imprimir", "aqui: a foto da tela, que serve de prova", 900, 240, seg(t, tPr - .1, tPr + .4) * (1 - seg(t, tDe - .4, tDe - .1)));
    pilula("e se alguém for ofendido?", 960, 200, seg(t, tOf - .1, tOf + .3) * (1 - seg(t, tPr - .4, tPr - .1)), YEL, 44);
    pilula("avise a rede social, a escola ou um adulto", 960, 200, seg(t, tDe + .2, tDe + .6), "#fff", 38, NAVY);
    virado(1790, () => caua(1790, 900, .44, [[INI[10], "preocupada"], [tAp - .05, "explicando"], [tPv - .05, "feliz"]], t));
  } };

/* ================= cena 11 — VITÓRIA: A MESMA IDEIA, COM RESPEITO ================= */
CENAS[11] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[11] + .05, "whoosh"], [wt(11, "desculpas"), "sino"], [wt(11, "respeito"), "ding"], [wt(11, "topa"), "voa"], [wt(11, "deixou"), "carimbo"], [wt(11, "cumprida"), "festa"]]; },
  draw(t) {
    const tDs = wt(11, "desculpas"), tRe = wt(11, "respeito"), tEs = wt(11, "Escreveu"), tHo = wt(11, "hoje"), tTo = wt(11, "topa"), tFt = wt(11, "foto"), tDx = wt(11, "deixou"), tCu = wt(11, "cumprida");
    const cam = camAt(t, [[INI[11], 960, 540, 1], [tTo - .2, 960, 520, .95], [FIMC[11], 960, 520, .97]]);
    cidade(t, cam);
    const sobe = eio(seg(t, tTo, tTo + 1.4));
    const kb = seg(t, tEs - .2, tEs + .3); if (kb > 0) { const x = lerp(700, 1150, sobe), y = lerp(540, 340, sobe); g.save(); g.translate(x, y); g.scale(back(cl(kb)), back(cl(kb))); g.fillStyle = "#dcfce7"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-300, -90, 600, 180, 26); g.fill(); g.stroke(); txt("hoje não deu, mas no próximo", 0, -40, 30, 800, NAVY); txt("jogo a gente treina junto.", 0, 0, 30, 800, NAVY); const kt = seg(t, tTo - .1, tTo + .3); g.save(); g.globalAlpha *= kt; txt("Quem topa? 🙂", 0, 50, 34, 900, "#15803d"); g.restore(); g.restore(); }
    [[1380, 470], [1640, 420], [640, 470]].forEach(([x, y], i) => { const k = seg(t, tTo + .6 + i * .2, tTo + .9 + i * .2); janelaPessoa(x, y, .6, k > .5 ? "feliz" : "neutro", t, .001 + k); if (k > .5) emoji("❤️", x, y - 100 - 20 * Math.sin(t * 3 + i), 50); });
    const kf = seg(t, tFt - .2, tFt + .3) * (1 - seg(t, tCu - .3, tCu)); if (kf > 0) cartaoBranco(500, 330, 520, 200, kf, -.02, () => { g.fillStyle = "#86efac"; g.fillRect(-250, -80, 260, 160); ["🙂", "😀", "😄", "🙂"].forEach((e, i) => emoji(e, -220 + i * 60, 0, 40)); [0, 1, 2, 3].forEach(i => visto(60 + i * 50, 0, 20, seg(t, tDx - .2 + i * .1, tDx + .1 + i * .1))); });
    caua(380, 880, .62, [[INI[11], "triste"], [tDs - .05, "pensando"], [tRe - .05, "animada"], [tCu - .05, "orgulhosa"]], t);
    virado(1650, () => lara(1650, 880, .6, [[INI[11], "triste"], [tDs + .3, "feliz"], [tCu - .05, "orgulhosa"]], t));
    tela();
    placa("a mesma ideia, com respeito", 960, 190, seg(t, tRe - .1, tRe + .3) * (1 - seg(t, tFt - .4, tFt - .1)), YEL, 42);
    palavra("MISSÃO CUMPRIDA!", 960, 180, seg(t, tCu, tCu + .4), 62); confete(t, tCu, 960, 240);
  } };

/* ================= cena 12 — ONDE EU USO ISSO? ================= */
CENAS[12] = { chip: "ONDE EU USO ISSO?",
  sons() { return [[INI[12] + .1, "whoosh"], [wt(12, "grupo"), "pop"], [wt(12, "jogos"), "pop"], [wt(12, "chat"), "tique"], [wt(12, "festa"), "foto"], [wt(12, "concordam"), "ding"]]; },
  draw(t) {
    const tGr = wt(12, "grupo"), tJo = wt(12, "jogos"), tCh = wt(12, "chat"), tFe = wt(12, "festa"), tCo = wt(12, "concordam");
    const cam = camAt(t, [[INI[12], 960, 540, 1.04], [tGr - .3, 600, 520, 1.06], [tJo - 1, 620, 520, 1.06], [tJo - .3, 960, 520, 1.06], [tFe - 1, 980, 520, 1.06], [tFe - .3, 1320, 520, 1.06], [FIMC[12] - 1.2, 960, 540, 1, "out"]]);
    telaGrandeFundo(t, cam, "#ede9fe");
    cartaoBranco(480, 480, 440, 560, seg(t, tGr - .1, tGr + .4), -.02, () => { txt("💬 grupo da turma", 0, -230, 30, 900, NAVY); bolhaChat(-180, -170, 300, "bom dia, turma!", "#dcfce7"); bolhaChat(-120, -80, 300, "quem fez a tarefa?", "#fff"); bolhaChat(-180, 10, 300, "eu! te explico 🙂", "#dcfce7"); txt("sem brigas", 0, 200, 30, 900, "#15803d"); });
    cartaoBranco(960, 480, 440, 560, seg(t, tJo - .1, tJo + .4), .02, () => { txt("🎮 jogo on-line", 0, -230, 30, 900, NAVY); g.fillStyle = "#1e293b"; rr(-180, -180, 360, 240, 16); g.fill(); bolhaChat(-160, -160, 320, "jogador99: onde você mora?", "#fee2e2", 20); const k = seg(t, tCh, tCh + .4); g.save(); g.globalAlpha *= .2 + .8 * k; emoji("🔒", 0, -40, 70); txt("dados pessoais: não!", 0, 140, 30, 900, "#991b1b"); g.restore(); });
    cartaoBranco(1440, 480, 440, 560, seg(t, tFe - .1, tFe + .4), -.02, () => { txt("🎉 foto da festa", 0, -230, 30, 900, NAVY); g.fillStyle = "#fde68a"; rr(-180, -180, 360, 220, 14); g.fill(); ["🙂", "😀", "😄"].forEach((e, i) => { emoji(e, -100 + i * 100, -80, 70); visto(-100 + i * 100, 80, 26, seg(t, tCo - .3 + i * .15, tCo + i * .15)); }); txt("todos concordaram", 0, 180, 30, 900, "#15803d"); });
    tela();
    virado(1760, () => lara(1760, 900, .4, [[INI[12], "animada"], [tJo - .05, "curiosa"], [tFe - .05, "feliz"]], t));
    palavra("ONDE EU USO ISSO?", 960, 470, seg(t, INI[12] + .1, INI[12] + .5) * (1 - seg(t, tGr - .4, tGr)), 76);
  } };

/* ================= cena 13 — CARTÃO FINAL ANIMADO (padrão desde 24/12/2026) =================
   Depois da última fala: o botão da Missão 6 é clicado, um cacho de balões sobe pela cidade levando a faixa
   "MISSÃO 6 ✓", e o Cauã e a Lara correm e batem as mãos. Som de fechamento: "fecho". */
CENAS[13] = { chip: "",
  sons() { const v = FIM_VOZ; return [[INI[13] + .1, "whoosh"], [wt(13, "portal") - .2, "pop"], [v + .45, "click"], [v + .5, "fecho"], [v + .8, "voa"], [v + 3.15, "festa"], [v + 3.2, "pop"]]; },
  draw(t) {
    const v = FIM_VOZ, tPo = wt(13, "portal"), tCl = v + .5, tBate = v + 3.2;
    const cam = camAt(t, [[INI[13], 960, 560, .95], [FIM, 960, 580, 1]]);
    cidade(t, cam);
    tela();
    /* o cacho de balões sobe devagar com a faixa da missão */
    const ka = seg(t, v + .8, FIM); if (ka > 0) { const x = lerp(1500, 1300, ka), y = lerp(1000, 520, eout(ka));
      ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b", "#ec4899"].forEach((c, i) => balaoAr(x - 120 + i * 60, y - 230 - (i % 2) * 50, .55, c, "", t, i));
      g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; rr(x - 170, y - 40, 340, 80, 16); g.fill(); g.stroke(); txt("MISSÃO 6 ✓", x, y + 2, 40, 900, NAVY); }
    const corre = eio(seg(t, v + 2.4, v + 3.1)), pulo = Math.max(0, Math.sin(Math.PI * seg(t, v + 2.95, v + 3.6))) * 70;
    caua(lerp(560, 840, corre), 880 - pulo, .62, [[INI[13], "feliz"], [tPo - .05, "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0);
    virado(lerp(1360, 1080, corre), () => lara(lerp(1360, 1080, corre), 880 - pulo, .6, [[INI[13], "animada"], [v + .5, "maravilhada"], [tBate - .1, "feliz"]], t, corre > 0 && corre < 1 ? 1 : 0));
    estouro(960, 600 - pulo, t, tBate, "#fde047"); confete(t, tBate, 960, 560);
    palavra("AGORA É COM VOCÊS!", 960, 185, seg(t, INI[13] + .1, INI[13] + .5), 70);
    const kf = eout(seg(t, INI[13] + .3, INI[13] + .9)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 6; rr(540, 300, 840, 92, 46); g.fill(); g.stroke(); txt("Prof. Welington Laignier", 960, 348, 50, 900, NAVY); g.restore();
    botaoMissao("Missão 6", 960, 560, seg(t, tPo - .25, tPo + .2), t, tCl);
    confete(t, tCl, 960, 560);
  } };

/* transições do próprio meio em toda troca de cenário, em rodízio (regra 33) */
comTransicoes(CENAS, { 1: "cortina", 2: "iris", 4: "wipe", 8: "cortina", 10: "iris", 11: "wipe", 12: "cortina", 13: "iris" });
iniciarVideo(CENAS);
