/* 🧪 Regras do 🎪 Coreto (js/coreto.js), sem navegador: node ferramentas/testar_coreto.js
   🧠 Quiz da turma: perguntas sorteadas, resposta só de quem está na partida e uma vez só, a certa nunca vai para o documento dos alunos antes da hora,
   placar, fim com o 1º lugar (e empate); 🤖 Forca do robô: voto secreto, a mais votada vale, letra repetida não vale, erros desmontam o robô,
   palavra salva, nível do cooperativo; partidas aleatórias que não podem travar nem deixar campo "undefined" (o Firestore recusa). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: { PORTAL: {} }, crypto: require("crypto").webcrypto }; vm.createContext(ctx);
for (const f of ["mesas-coop.js", "mesas-grupo.js", "coreto.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/" + f), "utf8"), ctx);
const P = ctx.window.PORTAL, Q = P.mesasGrupo.quizt, F = P.mesasGrupo.forca, CO = P.coreto; let falhas = 0;
const conf = (ok, t) => { console.log((ok ? "✅ " : "❌ ") + t); if (!ok) falhas++; };
const semUndef = (o, cam = "") => { if (o === undefined) return cam || "raiz"; if (o && typeof o === "object") for (const k of Object.keys(o)) { const r = semUndef(o[k], cam + "." + k); if (r) return r; } return ""; };
const nova = (J, n, cfg) => { const m = { id: "c1", js: ["A", "B", "C", "D", "E", "F"].slice(0, n), fora: {}, fim: null }, s = {}; J.novo(m, s, 0, cfg || {}); return [m, s]; };
conf(Q.mesa.turma && Q.simultaneo && F.mesa.turma && F.simultaneo && F.coop && Q.mesa.max >= 30 && P.mesasGrupo.domino && P.mesasGrupo.ludo, "os 2 jogos entram no coreto (turma toda, ao mesmo tempo) sem tirar o dominó e o ludo");
/* ---------- 🧠 quiz ---------- */
{ const [m, s] = nova(Q, 3); const B = P.mesasCoop.QUIZ;
  conf(m.n === 8 && new Set(m.qs).size === 8 && m.fase === "perg" && m.i === 0 && m.pz === 23000, "quiz: 8 perguntas diferentes (padrão), a 1ª com 3 s a mais");
  const pub = JSON.stringify(m), q = B[m.qs[0]]; conf(m.q.ops.length === 4 && q[1].every(o => m.q.ops.includes(o)) && !("certa" in m) && m.cert === -1 && typeof s.certa[0] === "number" && m.q.ops[s.certa[0]] === q[1][0], "as 4 alternativas embaralhadas; a certa fica só no segredo do professor");
  conf(Q.jogar(m, "Z", "a0", s) === null && Q.jogar(m, "A", "a7", s) === null, "quem não está na partida, ou alternativa que não existe, não vale");
  let x = Q.jogar(m, "A", "a" + s.certa[0], s); conf(x && x.mantem && m.nresp === 1 && m.resp.A && !JSON.stringify(m).includes('"minha"'), "respondeu: conta quem respondeu, sem mostrar o quê");
  conf(Q.jogar(m, "A", "a1", s) === null, "não dá para mudar a resposta");
  Q.jogar(m, "B", "a" + ((s.certa[0] + 1) % 4), s); x = Q.jogar(m, "C", "a" + s.certa[0], s);
  conf(x && x.prazoMs && m.fase === "ver" && m.cert === s.certa[0] && m.pl.A === 1 && m.pl.B === 0 && m.pl.C === 1 && m.dist[s.certa[0]] === 2 && m.expl === q[2], "todos responderam: mostra a certa, quantos marcaram cada uma, a explicação e o placar");
  conf(Q.jogar(m, "B", "a0", s) === null, "vendo a resposta, ninguém responde");
  x = Q.tempo(m, s, {}); conf(m.i === 1 && m.fase === "perg" && m.nresp === 0 && x.prazoMs === 20000, "o tempo da tela da resposta acaba: vem a próxima pergunta (20 s, padrão)");
  x = Q.tempo(m, s, {}); conf(m.fase === "ver" && m.acert.length === 0, "ninguém respondeu e o tempo acabou: mostra a certa assim mesmo");
  Q.sai(m, s, "C"); conf(m.fora.C && !Q.mesa.max === false, "quem sai no meio sai do placar");
  m.i = m.n - 1; m.fase = "ver"; m.pl = { A: 3, B: 3, C: 9 }; const f = Q.tempo(m, s, {}); conf(f.fim && f.fim.join() === "A,B" && f.mot === "placar", "no fim vence quem fez mais ⭐ (empate: os dois; quem saiu não conta)");
  const [m2] = nova(Q, 2, { crQuiz: "curto", crTempo: 15 }); conf(m2.n === 5 && m2.pz === 18000, "painel: 5 perguntas de 15 s valem"); }
/* ---------- 🤖 forca ---------- */
{ const [m, s] = nova(F, 3); const w = s.w;
  conf(m.n === 2 && m.mask === "_".repeat(w.length) && !JSON.stringify(m).includes(w) && m.dica && m.fase === "voto" && m.erros === 0, "forca: 2 palavras (padrão); a palavra só aparece como tracinhos (fica no segredo)");
  conf(CO.FORCA.every(([p, d]) => /^[A-Z]+$/.test(p) && d.length > 10), "todas as palavras são de A a Z (sem acento) e têm dica");
  const ok = w[0], erro = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find(l => !w.includes(l));
  conf(F.jogar(m, "A", "l1", s) === null && F.jogar(m, "Z", "lA", s) === null, "letra que não é de A a Z, ou quem não está na partida, não vale");
  F.jogar(m, "A", "l" + ok, s); conf(F.jogar(m, "A", "l" + erro, s) === null && m.nvot === 1 && m.vq.A && !("voto" in m), "cada um vota uma vez; o painel conta quem votou e os votos de cada letra");
  F.jogar(m, "B", "l" + ok, s); let x = F.jogar(m, "C", "l" + erro, s);
  conf(x && x.prazoMs && m.ult.l === ok && m.ult.ok && m.mask.includes(ok) && m.pl.A === 1 && m.pl.B === 1 && m.pl.C === 0 && m.fase !== "voto", "todos votaram: a letra mais votada vale e quem votou nela ganha +1 ⭐");
  F.tempo(m, s); conf(m.fase === "voto" && m.nvot === 0, "depois de mostrar a letra, começa outra votação");
  F.jogar(m, "A", "l" + erro, s); x = F.tempo(m, s); conf(m.erros === 1 && !m.ult.ok && m.tent.includes(erro), "o tempo acabou com 1 voto: vale; letra errada tira uma peça do robô");
  F.tempo(m, s); conf(F.jogar(m, "B", "l" + ok, s) === null && F.jogar(m, "B", "l" + erro, s) === null, "letra já tentada não pode ser votada de novo");
  x = F.tempo(m, s); conf(m.ult.ninguem && m.erros === 1, "ninguém votou: não conta como erro");
  // derruba o robô
  F.tempo(m, s); const erradas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(l => !w.includes(l) && !m.tent.includes(l));
  for (let i = 0; i < 5; i++) { F.jogar(m, "A", "l" + erradas[i], s); F.tempo(m, s); if (m.fase === "ver") F.tempo(m, s); }
  conf(m.erros === 6 && m.fase === "pal" && m.pal === w && !m.ganhou, "6 erros: o robô desmonta e a palavra aparece");
  F.tempo(m, s); const w2 = s.w; conf(m.k === 1 && m.erros === 0 && m.mask === "_".repeat(w2.length), "vem a 2ª palavra, com o robô inteiro");
  for (const l of [...new Set(w2.split(""))]) { F.jogar(m, "B", "l" + l, s); F.tempo(m, s); if (m.fase === "ver") F.tempo(m, s); }
  conf(m.salvos === 1 && m.fase === "pal" && m.ganhou, "a turma acertou todas as letras: robô salvo");
  const f = F.tempo(m, s); conf(f.fim && f.fim.length === 3 && f.nivel === 1, "fim: salvou 1 de 2 = nível 1 (metade); todos do mesmo lado");
  const [m3, s3] = nova(F, 2, { crForca: "1", crVoto: 8 }); for (const l of [...new Set(s3.w.split(""))]) { F.jogar(m3, "A", "l" + l, s3); F.jogar(m3, "B", "l" + l, s3); F.tempo(m3, s3); }
  const f3 = F.tempo(m3, s3); conf(m3.n === 1 && m3.vt === 8 && f3.nivel === 2, "painel: 1 palavra e votação de 8 s; salvou todas = nível 2 (missão cumprida)");
  conf(/<svg/.test(F.robo(0)) && (F.robo(6).match(/rb-cai/g) || []).length === 6 && (F.robo(2).match(/rb-cai/g) || []).length === 2, "o robô perde uma peça por erro (desenhado em SVG)"); }
/* ---------- partidas aleatórias ---------- */
{ let ruim = 0, onde = "", fins = {};
  for (let p = 0; p < 600; p++) { const J = p % 2 ? Q : F, n = 2 + p % 5, [m, s] = nova(J, n, { crQuiz: ["curto", "normal", "longo"][p % 3], crForca: String(1 + p % 3) }); let x, q = 0;
    do { const ids = m.js.filter(id => !m.fora[id]); for (const id of ids) if (Math.random() < .75) { const mv = J === Q ? "a" + Math.floor(Math.random() * 4) : "l" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)]; const y = J.jogar(m, id, mv, s, {}); if (y && !y.mantem) { x = y; break; } }
      if (Math.random() < .03 && ids.length > 2) J.sai(m, s, ids[0]);
      x = J.tempo(m, s, {}); const u = semUndef(m); if (u) { ruim++; onde = u; break; } } while (!("fim" in x) && ++q < 400);
    if (!x || !("fim" in x)) { ruim++; onde = onde || "não terminou"; } else fins[x.mot + (x.nivel != null ? x.nivel : "")] = (fins[x.mot + (x.nivel != null ? x.nivel : "")] || 0) + 1; }
  conf(!ruim, "600 partidas aleatórias de 2 a 6 jogadores terminam, sem nenhum campo undefined " + (onde ? "(" + onde + ") " : "") + JSON.stringify(fins)); }
conf(!/[\u{1FA70}-\u{1FAFF}]/u.test(JSON.stringify(Q.mesa) + JSON.stringify(F.mesa) + Q.sabia + F.sabia), "nenhum emoji que o Windows 10 não mostra");
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
