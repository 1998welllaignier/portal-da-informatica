/* 🧪 Regras do 🎪 Coreto (js/coreto.js), sem navegador: node ferramentas/testar_coreto.js
   🧠 Quiz da turma: perguntas sorteadas, resposta só de quem está na partida e uma vez só, a certa nunca vai para o documento dos alunos antes da hora,
   placar, fim com o 1º lugar (e empate); 🤖 Forca do robô: voto secreto, a mais votada vale, letra repetida não vale, erros desmontam o robô,
   palavra salva, nível do cooperativo; partidas aleatórias que não podem travar nem deixar campo "undefined" (o Firestore recusa). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: { PORTAL: {} }, crypto: require("crypto").webcrypto }; vm.createContext(ctx);
for (const f of ["pixel-byte.js", "mesas-coop.js", "mesas-grupo.js", "coreto.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/" + f), "utf8"), ctx);
const P = ctx.window.PORTAL, Q = P.mesasGrupo.quizt, F = P.mesasGrupo.forca, CO = P.coreto; let falhas = 0;
const conf = (ok, t) => { console.log((ok ? "✅ " : "❌ ") + t); if (!ok) falhas++; };
const semUndef = (o, cam = "") => { if (o === undefined) return cam || "raiz"; if (o && typeof o === "object") for (const k of Object.keys(o)) { const r = semUndef(o[k], cam + "." + k); if (r) return r; } return ""; };
const nova = (J, n, cfg) => { const m = { id: "c1", js: ["A", "B", "C", "D", "E", "F"].slice(0, n), fora: {}, fim: null }, s = {}; J.novo(m, s, 0, cfg || {}); return [m, s]; };
conf(P.mesasGrupo.stop.mesa.turma && Q.mesa.turma && Q.simultaneo && F.mesa.turma && F.simultaneo && F.coop && Q.mesa.max >= 30 && P.mesasGrupo.domino && P.mesasGrupo.ludo, "os 2 jogos entram no coreto (turma toda, ao mesmo tempo) sem tirar o dominó e o ludo");
/* ---------- 🧠 quiz ---------- */
{ const [m, s] = nova(Q, 3); const B = s.qz;   // 27/12/2026: as perguntas vêm prontas do painel e ficam no segredo (js/quiz-turma.js)
  conf(m.n === 8 && new Set(B.map(q => q.p)).size === 8 && m.fase === "perg" && m.i === 0 && m.pz === 23000, "quiz: 8 perguntas diferentes (padrão), a 1ª com 3 s a mais");
  const pub = JSON.stringify(m), q = B[0]; conf(m.q.ops.length === 4 && q.o.every(o => m.q.ops.includes(o)) && !("certa" in m) && m.cert === -1 && typeof s.certa[0] === "number" && m.q.ops[s.certa[0]] === q.o[0], "as 4 alternativas embaralhadas; a certa fica só no segredo do professor");
  conf(Q.jogar(m, "Z", "a0", s) === null && Q.jogar(m, "A", "a7", s) === null, "quem não está na partida, ou alternativa que não existe, não vale");
  let x = Q.jogar(m, "A", "a" + s.certa[0], s); conf(x && x.mantem && m.nresp === 1 && m.resp.A && !JSON.stringify(m).includes('"minha"'), "respondeu: conta quem respondeu, sem mostrar o quê");
  conf(Q.jogar(m, "A", "a1", s) === null, "não dá para mudar a resposta");
  Q.jogar(m, "B", "a" + ((s.certa[0] + 1) % 4), s); x = Q.jogar(m, "C", "a" + s.certa[0], s);
  conf(x && x.prazoMs && m.fase === "ver" && m.cert === s.certa[0] && m.pl.A === 1 && m.pl.B === 0 && m.pl.C === 1 && m.dist[s.certa[0]] === 2 && m.expl === q.e, "todos responderam: mostra a certa, quantos marcaram cada uma, a explicação e o placar");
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
/* ---------- 🛑 stop ---------- */
{ const S = P.mesasGrupo.stop, [m, s] = nova(S, 3);
  conf(m.nr === 2 && m.ts === 90 && m.tc === 30 && m.fase === "letra" && m.cats.length === 5 && m.cats[0] === "info" && m.cats[1] === "prog" && /^[A-Z]$/.test(m.letra), "stop: 2 rodadas (padrão), 5 categorias (2 de Informática + 3 clássicas), começa sorteando a letra");
  S.tempo(m, s); conf(m.fase === "escrita", "depois da letra, todos escrevem");
  const L = m.letra, bom = c => L + "aaa " + c;
  conf(S.jogar(m, "A", "stop", s) === null, "STOP sem tudo preenchido não vale");
  S.jogar(m, "A", "r" + JSON.stringify(m.cats.map(bom)), s); conf(!JSON.stringify(m).includes(bom("info")) && s.resp.A.length === 5, "as respostas ficam no segredo até a conferência");
  S.jogar(m, "B", "r" + JSON.stringify([bom("info"), "Xyz", "", L + "<script>", L + " porra"]), s); S.jogar(m, "C", "r" + JSON.stringify(m.cats.map((c, i) => i === 0 ? bom("info") : L + "bb" + "xyzw"[i])), s);
  let x = S.jogar(m, "A", "stop", s); conf(x && x.prazoMs && m.fase === "parando" && m.stopPor === "A", "🛑 STOP de quem preencheu tudo: todo mundo para");
  S.jogar(m, "C", "r" + JSON.stringify(m.cats.map((c, i) => i === 0 ? bom("info") : L + "cc" + "xyzw"[i])), s); conf(s.resp.C[1] === L + "ccy", "no STOP ainda chega o que estava escrito (a rede atrasa)");
  S.tempo(m, s); const tb = m.cf;
  conf(m.fase === "conf" && tb.info.length === 3 && tb.prog.find(z => z.id === "B").a === "letra" && tb[m.cats[2]].find(z => z.id === "B").a === "vazio" && tb[m.cats[4]].find(z => z.id === "B").a === "feio" && tb[m.cats[4]].find(z => z.id === "B").t === "🙊" && !/</.test(JSON.stringify(tb)), "conferência: vazia, outra letra e palavrão (🙊) já valem 0; nada de código na resposta");
  conf(S.jogar(m, "A", "x:prog|A", s) === null && S.jogar(m, "A", "x:prog|B", s) === null, "não dá para votar na própria resposta nem na que já vale 0");
  S.jogar(m, "A", "x:" + m.cats[2] + "|C", s); S.jogar(m, "B", "x:" + m.cats[2] + "|C", s); S.jogar(m, "B", "x:" + m.cats[3] + "|C", s); S.jogar(m, "B", "x:" + m.cats[3] + "|C", s);
  conf(Object.keys(m.ruim[m.cats[2] + "|C"]).length === 2 && !m.ruim[m.cats[3] + "|C"], "👎 liga e desliga (tocar de novo tira o voto)");
  S.jogar(m, "A", "ok", s); S.jogar(m, "B", "ok", s); x = S.jogar(m, "C", "ok", s);
  conf(x && m.fase === "res" && tb.info.every(z => z.p === 5) && tb.prog.find(z => z.id === "A").p === 10 && tb[m.cats[2]].find(z => z.id === "C").p === 0 && tb[m.cats[2]].find(z => z.id === "C").a === "anulada" && tb[m.cats[3]].find(z => z.id === "C").p === 10, "pontos: repetida 5, só você 10, anulada pela turma 0 (todos conferiram: conta na hora)");
  conf(m.pl.A === m.rodPts.A && m.pl.A === 5 + 10 * 4 && m.pl.B === 15, "placar da rodada somado ao total");
  S.tempo(m, s); conf(m.r === 1 && m.fase === "letra" && m.letra !== m.letras[0] && m.cf && !Object.keys(m.cf).length, "2ª rodada com outra letra");
  S.tempo(m, s); S.tempo(m, s); S.tempo(m, s); S.tempo(m, s); const f = S.tempo(m, s); conf(f.fim && f.fim.join() === "A" && f.mot === "placar", "fim: vence quem somou mais");
  const C2 = CO; conf(C2.normal("Maçã ") === "maca" && C2.feio("pqp") && C2.feio("Porra") && !C2.feio("Viaduto") && !C2.feio("Piranha") && !C2.feio("Corneta") && !C2.feio("Pastel"), "normaliza (sem acento e minúscula); o filtro pega palavrão e deixa passar viaduto, piranha, corneta, pastel"); }
/* ---------- ✏️ desenhe e adivinhe ---------- */
{ const D = P.mesasGrupo.desenhe, [m, s] = nova(D, 4), Q0 = "--".repeat(24), fig = (q, i, f) => q.slice(0, i * 2) + CO.dzCod(f) + q.slice(i * 2 + 2);
  conf(D.mesa.turma && D.simultaneo && !D.coop && m.nr === 4 && m.td === 60 && m.fase === "esc" && m.ops.length === 6 && new Set(m.ops).size === 6 && m.pz === 15000 && new Set(m.ordem).size === 4, "desenhe: 5 rodadas (padrão), no máximo uma por aluno (4 alunos = 4); 6 palavras diferentes; a 1ª escolha tem 3 s a mais");
  const des = m.des, outros = m.js.filter(id => id !== des), [o1, o2, o3] = outros;
  conf(D.jogar(m, o1, "w2", s) === null && D.jogar(m, des, "w9", s) === null && D.jogar(m, o1, "g1", s) === null, "só o desenhista escolhe a palavra (e só uma das 6); ninguém adivinha antes da hora");
  let x = D.jogar(m, des, "w3", s); conf(x && x.prazoMs === 60000 && m.fase === "des" && s.w === 3 && !JSON.stringify(m).includes('"w"') && m.cert === -1, "escolheu: a palavra vai só para o segredo do professor; começa o desenho (60 s, padrão)");
  conf(D.jogar(m, o1, "g3", s) === null, "com o quadro vazio, ninguém adivinha (nada de chute antes da 1ª figurinha)");
  conf(D.jogar(m, des, "dABC", s) === null && D.jogar(m, des, "d" + fig(Q0, 0, 999), s) === null && D.jogar(m, o1, "d" + fig(Q0, 0, 1), s) === null, "quadro com tamanho errado, figurinha que não existe, ou quadro de quem não é o desenhista: não vale");
  x = D.jogar(m, des, "d" + fig(fig(Q0, 0, 1), 7, 30), s); conf(x && x.mantem && m.qd.startsWith("01") && CO.dzCasas(m.qd)[7] === 30, "o quadro do desenhista vai para todos (2 figurinhas)");
  conf(D.jogar(m, des, "d" + m.qd, s) === null, "o mesmo quadro de novo não grava (economiza o banco)");
  x = D.jogar(m, o1, "g3", s); conf(x && x.mantem && m.nresp === 1 && m.resp[o1] && !JSON.stringify(m).includes('"minha":{"'), "adivinhou: conta quem tentou, sem mostrar o quê");
  conf(D.jogar(m, o1, "g1", s) === null && D.jogar(m, des, "g3", s) === null, "uma tentativa só; o desenhista não adivinha");
  D.jogar(m, o2, "g0", s); x = D.jogar(m, o3, "g3", s);
  conf(x && x.prazoMs && m.fase === "ver" && m.cert === 3 && m.acert.length === 2 && m.pl[o1] === 1 && m.pl[o2] === 0 && m.pl[o3] === 1 && m.dpts === 2 && m.pl[des] === 2 && m.dist[3] === 2 && m.expl.length > 10, "todos tentaram: mostra a certa e a explicação; +1 para quem acertou; metade ou mais acertou = +2 para o desenhista");
  x = D.tempo(m, s, {}); conf(m.r === 1 && m.fase === "esc" && m.des !== des && x.prazoMs === 12000 && m.qd === Q0 && m.nresp === 0, "2ª rodada: outro desenhista, quadro limpo, 12 s para escolher");
  const d2 = m.des, antes = JSON.stringify(m.pl); x = D.tempo(m, s, {}); conf(m.fase === "ver" && m.semEsc && m.cert === -1 && !m.acert.length && JSON.stringify(m.pl) === antes, "o desenhista não escolheu (a tela não mandou): a rodada não vale para ninguém");
  D.tempo(m, s, {}); const d3 = m.des, ad = m.js.filter(id => id !== d3); D.jogar(m, d3, "w0", s); D.jogar(m, d3, "d" + fig(Q0, 5, 2), s); D.jogar(m, ad[0], "g0", s); D.jogar(m, ad[1], "g4", s);
  x = D.tempo(m, s, {}); conf(m.fase === "ver" && m.acert.length === 1 && m.dpts === 1, "o tempo acabou: 1 de 3 acertou = +1 para o desenhista");
  D.tempo(m, s, {}); const d4 = m.des; D.sai(m, s, d4); conf(m.saiu, "o desenhista saiu no meio: a rodada fica marcada");
  x = D.tempo(m, s, {}); conf(m.fase === "ver" && !m.dpts, "rodada de quem saiu: ninguém ganha");
  const f = D.tempo(m, s, {}); conf(f.fim && f.mot === "placar" && !f.fim.includes(d4), "acabaram os desenhistas: vence quem tem mais ⭐ (quem saiu não conta)");
  const [m2] = nova(D, 6, { crDesR: "3", crDesT: 45 }); conf(m2.nr === 3 && m2.td === 45, "painel: 3 desenhistas e 45 s valem");
  conf(CO.DZ_FIG.length >= 80 && CO.DZ_FIG.length < 36 * 36 && new Set(CO.DZ_FIG.map(z => z[0])).size === CO.DZ_FIG.length && CO.DZ_PAL.length >= 24 && CO.DZ_PAL.every(([p, d]) => p && d.length > 20 && /[.!]$/.test(d)), "figurinhas sem repetir e palavras com explicação");
  conf(!/[\u{1FA70}-\u{1FAFF}\u{1F971}-\u{1F97A}\u{1F7E0}-\u{1F7EB}\u{1F6FB}-\u{1F6FF}\u{1F90C}-\u{1F90F}\u{1F972}]/u.test(CO.DZ_FIG.map(z => z[0]).join("") + JSON.stringify(D.mesa) + D.sabia), "nenhuma figurinha que o Windows 10 não mostra (todas de antes da versão 12)"); }
/* ---------- ✊ torneio ---------- */
{ const R = P.mesasGrupo.torneio, ids = n => Array.from({ length: n }, (_, i) => "J" + i), novaT = (n, cfg) => { const m = { id: "t1", js: ids(n), fora: {}, fim: null }, s = {}; R.novo(m, s, 0, cfg || {}); return [m, s]; };
  const quem = (m, id) => R.minha(m, id), joga = (m, s, id, k) => R.jogar(m, id, "e" + k, s);
  { const [m, s] = novaT(6); const l = m.ch["0"];
    conf(R.mesa.turma && R.simultaneo && m.nr === 3 && l.length === 4 && l.filter(p => !p.b).length === 2 && l.filter(p => p.b).length === 2 && new Set(l.flatMap(p => [p.a, p.b]).filter(Boolean)).size === 6 && m.fase === "chave" && m.alvo === 2, "torneio com 6: chave de 8 (3 rodadas), 2 passam direto, cada um aparece uma vez; melhor de 3 (padrão)");
    conf(l.every((p, i) => i % 2 || !(!p.b && !(l[i + 1] || {}).b)), "nunca dois “passa direto” se enfrentam");
    conf(R.jogar(m, "J0", "e0", s) === null, "na tela da chave ninguém joga");
    R.tempo(m, s); conf(m.fase === "esc" && R.abertas(m).length === 2, "depois da chave, as 2 partidas jogam ao mesmo tempo");
    const [p1, p2] = R.abertas(m), bye = l.find(p => !p.b).a;
    conf(R.jogar(m, bye, "e0", s) === null && R.jogar(m, "X", "e0", s) === null && R.jogar(m, p1.a, "e5", s) === null, "quem passou direto, quem não está no torneio, ou escolha que não existe: não vale");
    let x = joga(m, s, p1.a, 0); conf(x && x.mantem && m.ja[p1.a] && !JSON.stringify(m).includes('"e":') && s.e[p1.a] === 0, "a escolha fica no segredo; o documento só diz que já escolheu");
    conf(joga(m, s, p1.a, 1) === null, "não dá para trocar a escolha");
    joga(m, s, p1.b, 2); joga(m, s, p2.a, 1); x = joga(m, s, p2.b, 1);
    conf(x && x.prazoMs && m.fase === "ver" && p1.pa === 1 && p1.pb === 0 && p1.ult.a === 0 && p1.ult.b === 2 && p1.ult.v === "a" && p2.ult.v === "" && p2.pa === 0 && p2.pb === 0, "todos escolheram: mostra na hora; ✊ ganha de ✌️; empate não conta ponto");
    R.tempo(m, s); joga(m, s, p1.a, 1); joga(m, s, p1.b, 0); x = R.tempo(m, s);
    conf(p1.ven === p1.a && p1.pa === 2 && p2.pa + p2.pb === 1 && !p2.ven, "✋ ganha de ✊: 2 a 0, passa; o tempo acabou e só um escolheu no outro jogo: ponto para quem escolheu");
    R.tempo(m, s); conf(m.fase === "esc" && R.abertas(m).length === 1 && R.jogar(m, p1.a, "e0", s) === null, "quem já passou espera; só a partida que falta joga");
    const lider = p2.pa ? "a" : "b"; joga(m, s, p2[lider], 2); x = joga(m, s, p2[lider === "a" ? "b" : "a"], 1);
    conf(x && x.prazoMs && p2.ven === p2[lider], "✌️ ganha de ✋: a outra partida também termina");
    R.tempo(m, s); conf(m.r === 1 && m.fase === "chave" && m.ch["1"].length === 2 && m.ch["1"].every(p => p.a && p.b) && m.ch["1"].every(p => [p.a, p.b].filter(id => l.find(z => !z.b && z.a === id)).length === 1), "semifinal: cada um que passou direto enfrenta um vencedor");
    const v = m.ch["1"][0].a; R.sai(m, s, v); conf(m.ch["1"][0].ven === m.ch["1"][0].b && m.ch["1"][0].wo === "saiu", "saiu do torneio: o adversário passa (W.O.)");
    R.tempo(m, s); const sf = R.abertas(m)[0]; let q = 0; while (!sf.ven && q++ < 20) { R.tempo(m, s); if (m.fase === "esc") R.tempo(m, s); }
    conf(!!sf.ven && sf.j <= 9, "ninguém escolhe: o sorteio decide e a partida não trava (" + sf.j + " jogadas)");
    x = R.tempo(m, s); conf(m.r === 2 && m.ch["2"].length === 1 && R.mesa && x.prazoMs, "final!");
    const fi = m.ch["2"][0]; R.tempo(m, s); joga(m, s, fi.a, 0); joga(m, s, fi.b, 2); R.tempo(m, s); joga(m, s, fi.a, 0); joga(m, s, fi.b, 2); const f = R.tempo(m, s);
    conf(f.fim && f.fim.length === 1 && f.fim[0] === fi.a && f.mot === "torneio", "a final acaba: 1 campeão");
    m.fim = { ven: f.fim }; conf(/campeão/.test(R.subFim(m, id => id, fi.a)) && /chegou até: <b>Final/.test(R.subFim(m, id => id, fi.b)), "o fim diz até onde cada um chegou"); }
  { const [m, s] = novaT(2, { crTorM: "1", crTorT: 10 }); R.tempo(m, s); const p = R.abertas(m)[0]; joga(m, s, p.a, 1); joga(m, s, p.b, 2); const f = R.tempo(m, s);
    conf(m.nr === 1 && m.tj === 10 && f.fim && f.fim[0] === p.b, "painel: com 2 é só a final; “quem vencer a 1ª” acaba em 1 jogada; 10 s"); }
  { const [m] = novaT(40); conf(m.nr === 6 && m.ch["0"].filter(p => p.b).length === 8 && R.desde(m) === 2, "com 40: chave de 64, 24 passam direto e 8 partidas na 1ª rodada; a árvore começa nas oitavas");
    conf(!/"\[|\]\]/.test(JSON.stringify(m.ch).replace(/"[^"]*"/g, '""')) && !Array.isArray(m.ch), "a chave não tem lista dentro de lista (o Firestore não aceita)"); }
  { let ruim = 0, onde = "", fins = 0; for (let p = 0; p < 400; p++) { const [m, s] = novaT(2 + p % 39, { crTorM: p % 2 ? "1" : "3" }); let x = {}, q = 0;
      do { if (m.fase === "esc") for (const id of m.js) if (Math.random() < .8) R.jogar(m, id, "e" + Math.floor(Math.random() * 3), s);
        if (Math.random() < .02) { const vivos = m.js.filter(id => !m.fora[id]); if (vivos.length > 2) R.sai(m, s, vivos[0]); }
        x = R.tempo(m, s); const u = semUndef(m); if (u) { ruim++; onde = u; break; } } while (!("fim" in x) && ++q < 900);
      if (!("fim" in x)) { ruim++; onde = onde || "não terminou"; } else if (x.fim.length === 1) fins++; }
    conf(!ruim && fins === 400, "400 torneios aleatórios de 2 a 40 terminam com 1 campeão, sem campo undefined " + (onde ? "(" + onde + ")" : "")); } }
/* ---------- 👾 chefão ---------- */
{ const C = P.mesasGrupo.chefao, [m, s] = nova(C, 4);
  conf(C.mesa.turma && C.simultaneo && C.coop && m.n === 8 && m.vmax === Math.ceil(4 * 8 * .6) && m.vida === m.vmax && m.cor === 3 && m.fase === "perg", "chefão: 8 perguntas (padrão); vida = 4 jogadores × 8 × 60% = " + m.vmax + "; 3 ❤️");
  const certa = () => s.certa[m.i], errada = () => (s.certa[m.i] + 1) % 4;
  C.jogar(m, "A", "a" + certa(), s); C.jogar(m, "B", "a" + certa(), s); C.jogar(m, "C", "a" + errada(), s); let x = C.jogar(m, "D", "a" + errada(), s);
  conf(x && m.fase === "ver" && m.golpe === 2 && m.vida === m.vmax - 2 && !m.ataque && m.cor === 3 && m.pl.A === 1, "2 de 4 acertaram: 2 golpes; metade acertou, o chefão não ataca");
  C.tempo(m, s, {}); C.jogar(m, "A", "a" + certa(), s); x = C.tempo(m, s, {});
  conf(m.golpe === 1 && m.ataque && m.cor === 2 && m.vida === m.vmax - 3, "só 1 acertou (o tempo acabou): 1 golpe, e o chefão ataca: a turma perde um ❤️");
  C.tempo(m, s, {}); x = C.tempo(m, s, {}); conf(m.ataque && m.cor === 1, "ninguém acertou: mais um ❤️");
  C.tempo(m, s, {}); C.tempo(m, s, {}); const f = C.tempo(m, s, {}); conf(m.cor === 0 && f.fim && f.fim.length === 4 && f.nivel === 0 && f.mot === "chefao", "sem os 3 ❤️, o chefão foge: acaba, todos do mesmo lado, nível 0 (tirou menos da metade)");
  const [m2, s2] = nova(C, 2, { crChefe: "curto", crChefeF: "facil" }); conf(m2.n === 6 && m2.vmax === Math.max(4, Math.ceil(2 * 6 * .45)), "painel: 6 perguntas e vida fácil");
  let q = 0; while (q++ < 20) { if (m2.fase === "perg") { C.jogar(m2, "A", "a" + s2.certa[m2.i], s2); C.jogar(m2, "B", "a" + s2.certa[m2.i], s2); } const y = C.tempo(m2, s2, {}); if (y.fim) { conf(m2.vida === 0 && y.nivel === 2 && m2.cor === 3, "todos acertam: o Rei Vírus cai antes do fim = missão cumprida (nível 2)"); break; } }
  const [m3, s3] = nova(C, 3); for (let i = 0; i < 40 && !("fim" in (C.tempo(m3, s3, {}) || {})); i++) { if (m3.fase === "perg") C.jogar(m3, "A", "a" + s3.certa[m3.i], s3); }
  conf(/svg/.test(C.arena(m)) || /👾/.test(C.arena(m)), "a arena desenha o Rei Vírus, a barra de vida e os ❤️"); }
/* ---------- 🖼️ mural ---------- */
{ const M = P.mesasGrupo.mural, [m, s] = nova(M, 3), al = CO.muAlvo(m.mod), pal = CO.muPal(m.mod), d = M.donosDe(m), cor = i => pal.indexOf(al[i]) + 1;
  conf(M.mesa.turma && M.coop && CO.MU_MOD[m.mod] && m.T === 180 && m.nalvo === al.replace(/\./g, "").length && !("tab" in m) && /^[0.]+$/.test(m.mu), "mural: desenho nosso em pixel art, 3 min (padrão), começa vazio; não usa m.tab (o painel lê m.tab como lista)");
  const meusA = d.map((x, i) => x === "A" ? i : -1).filter(i => i >= 0), deB = d.findIndex(x => x === "B"), fundo = al.indexOf(".");
  conf(meusA.length > 0 && Math.abs(meusA.length - m.nalvo / 3) <= 1, "cada um recebe uma faixa do desenho (" + meusA.length + " de " + m.nalvo + ")");
  conf(M.jogar(m, "A", deB + ".1", s) === null && M.jogar(m, "A", fundo + ".1", s) === null && M.jogar(m, "A", meusA[0] + ".99", s) === null, "não pinta o pedaço do colega, nem o fundo, nem cor que não existe");
  let x = M.jogar(m, "A", meusA.slice(0, 3).map(i => i + "." + cor(i)).join("|"), s); conf(x && x.mantem && m.ok === 3 && m.pl.A === 3, "pintou 3 certos: 3 pontos no placar de quem acertou");
  M.jogar(m, "A", meusA.slice(3).map(i => i + "." + ((cor(i) % pal.length) + 1)).join("|"), s); conf(M.pode(m, "A", deB, d) === false, "com a parte errada, ainda não ajuda os colegas");
  for (let k = 0; k < meusA.length; k += 50) M.jogar(m, "A", meusA.slice(k, k + 50).map(i => i + "." + cor(i)).join("|"), s);
  conf(M.minhaOk(m, "A", d) && M.pode(m, "A", deB, d), "terminou a parte sem erro: pode ajudar no pedaço dos colegas");
  M.sai(m, s, "C"); const deC = d.findIndex(x => x === "C"); conf(M.pode(m, "B", deC, d), "quem saiu deixa o pedaço livre para todos");
  const resto = al.split("").map((c, i) => c !== "." && m.mu[i] !== c ? i : -1).filter(i => i >= 0); let fim = null;
  for (let k = 0; k < resto.length && !fim; k += 50) { const y = M.jogar(m, "B", resto.slice(k, k + 50).filter(i => M.pode(m, "B", i, M.donosDe(m))).map(i => i + "." + cor(i)).join("|"), s) || M.jogar(m, "A", resto.slice(k, k + 50).map(i => i + "." + cor(i)).join("|"), s); if (y && y.fim) fim = y; }
  conf(fim && fim.nivel === 2 && m.pct === 100, "o mural ficou igual ao modelo: missão cumprida na hora");
  const [m2, s2] = nova(M, 2, { crMural: "2" }); const f2 = M.tempo(m2, s2); conf(m2.T === 120 && f2.nivel === 0 && f2.fim.length === 2, "painel: 2 min; o tempo acabou com o mural vazio: jogou até o fim"); }
/* ---------- partidas aleatórias ---------- */
{ let ruim = 0, onde = "", fins = {};
  for (let p = 0; p < 1000; p++) { const J = [Q, F, P.mesasGrupo.stop, P.mesasGrupo.desenhe, P.mesasGrupo.chefao][p % 5], n = 2 + p % 5, [m, s] = nova(J, n, { crQuiz: ["curto", "normal", "longo"][p % 3], crForca: String(1 + p % 3) }); let x, q = 0;
    do { const ids = m.js.filter(id => !m.fora[id]); for (const id of ids) if (Math.random() < .75) { const mv = J === P.mesasGrupo.desenhe ? ["w" + Math.floor(Math.random() * 6), "g" + Math.floor(Math.random() * 6), "d" + Array.from({ length: 24 }, () => Math.random() < .3 ? CO.dzCod(Math.floor(Math.random() * CO.DZ_FIG.length)) : "--").join("")][Math.floor(Math.random() * 3)] : J === Q || J === P.mesasGrupo.chefao ? "a" + Math.floor(Math.random() * 4) : J === F ? "l" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)] : ["r" + JSON.stringify((m.cats || []).map(() => (m.letra || "A") + Math.random().toString(36).slice(2, 5))), "stop", "ok", "x:" + (m.cats || ["info"])[0] + "|" + ids[ids.length - 1]][Math.floor(Math.random() * 4)]; const y = J.jogar(m, id, mv, s, {}); if (y && !y.mantem) { x = y; break; } }
      if (Math.random() < .03 && ids.length > 2) J.sai(m, s, ids[0]);
      x = J.tempo(m, s, {}); const u = semUndef(m); if (u) { ruim++; onde = u; break; } } while (!("fim" in x) && ++q < 400);
    if (!x || !("fim" in x)) { ruim++; onde = onde || "não terminou"; } else fins[x.mot + (x.nivel != null ? x.nivel : "")] = (fins[x.mot + (x.nivel != null ? x.nivel : "")] || 0) + 1; }
  conf(!ruim, "1000 partidas aleatórias de 2 a 6 jogadores terminam, sem nenhum campo undefined " + (onde ? "(" + onde + ") " : "") + JSON.stringify(fins)); }
conf(!/[\u{1FA70}-\u{1FAFF}]/u.test(JSON.stringify(Q.mesa) + JSON.stringify(F.mesa) + JSON.stringify(P.mesasGrupo.stop.mesa) + Q.sabia + F.sabia + P.mesasGrupo.stop.sabia + JSON.stringify(CO.STOP_CATS)), "nenhum emoji que o Windows 10 não mostra");
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
