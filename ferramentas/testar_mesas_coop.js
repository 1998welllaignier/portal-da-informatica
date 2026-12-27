/* 🧪 Regras dos jogos cooperativos da Praça (js/mesas-coop.js), sem navegador: node ferramentas/testar_mesas_coop.js
   Confere a cifra de César, o fim de cada jogo (missão cumprida, metade, pouco), o tempo, quem perde a vez, o segredo, os desenhos de pixel art
   e partidas aleatórias inteiras que não podem travar. */
const fs = require("fs"), path = require("path"), vm = require("vm");
let agora = 1e12;
const ctx = { window: { PORTAL: { relogio: { agora: () => agora } } }, setTimeout, clearTimeout, setInterval, clearInterval, Date }; vm.createContext(ctx);
["mesas-jogos.js", "mesas-coop.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/" + f), "utf8"), ctx));
const J = ctx.window.PORTAL.mesasJogos, C = ctx.window.PORTAL.mesasCoop; let falhas = 0;
const conf = (ok, t) => { console.log((ok ? "✅ " : "❌ ") + t); if (!ok) falhas++; };
const cfg = { tempo: 20 };
const nova = (j, c) => { const m = { id: "x", a: "A", b: "B", vez: "A", perde: {}, fim: null }, s = {}; J[j].novo(m, s, agora, c || cfg); return [m, s]; };
const aplica = (m, x) => { if (!x) return x; if (!("fim" in x)) { m.vez = x.vez === undefined ? null : x.vez; if (x.prazo) m.prazo = x.prazo; } return x; };
const sorteia = l => l[Math.floor(Math.random() * l.length)];

// 🔐 cifra de César
conf(C.cesar("ABC", 3) === "DEF" && C.cesar("XYZ", 3) === "ABC" && C.cesar("DEF", -3) === "ABC" && C.cesar("MOUSE", 1) === "NPVTF", "cifra de César: anda para a frente, volta ao começo depois do Z e desfaz com a chave negativa");
conf(C.PALAVRAS.every(w => /^[A-Z]{3,8}$/.test(w)), "mensagens: só letras de A a Z, sem acento nem Ç");
{ const [m, s] = nova("cifra"); conf(m.vez === "A" && m.rem === "A" && m.fase === "cifrar" && m.ch >= 1 && m.ch <= 3, "mensagem secreta: começa com quem cifra e chave de 1 a 3 (normal)");
  conf(J.cifra.jogar(m, "B", "REDE|UHGH", s, agora, cfg) === null && J.cifra.jogar(m, "A", "BANANA|AAAAAA", s, agora, cfg) === null && J.cifra.jogar(m, "A", "REDE|UH", s, agora, cfg) === null, "fora da vez, palavra fora da lista ou cifra de tamanho errado não valem");
  const c = C.cesar("REDE", m.ch); aplica(m, J.cifra.jogar(m, "A", "REDE|" + c, s, agora, cfg));
  conf(m.fase === "decifrar" && m.vez === "B" && s.orig === "REDE" && !JSON.stringify(m).includes("REDE"), "a palavra original fica só no segredo (o documento dos alunos não tem)");
  aplica(m, J.cifra.jogar(m, "B", "REDE", s, agora, cfg)); conf(m.ok === 1 && m.fase === "ver" && m.ult.ok === 1 && m.ult.orig === "REDE", "decifrou certo: +1 mensagem para o time");
  agora += 7000; aplica(m, J.cifra.tempo(m, s, agora, cfg)); conf(m.rem === "B" && m.vez === "B" && m.fase === "cifrar" && m.r === 2 && s.orig === "", "depois de ver o resultado, os papéis trocam");
  aplica(m, J.cifra.jogar(m, "B", "SENHA|" + C.cesar("SENHA", m.ch + 1), s, agora, cfg)); aplica(m, J.cifra.jogar(m, "A", C.cesar(C.cesar("SENHA", m.ch + 1), -m.ch), s, agora, cfg));
  conf(m.ult.ok === 0 && m.ult.cer === 0, "cifra errada: a mensagem não chega certa, e a tela sabe que o erro foi na cifra");
  agora += 7000; aplica(m, J.cifra.tempo(m, s, agora, cfg)); const x = J.cifra.tempo(m, s, agora, cfg); aplica(m, x);
  conf(x.perdem[0] === "A" && m.fase === "ver" && m.ult.perdeu === "A" && m.hist.length === 3, "o tempo acabou para quem cifrava: a mensagem se perde e ele perde a vez"); }
{ const fins = {}; let ruim = 0; for (let p = 0; p < 500; p++) { const [m, s] = nova("cifra", { tempo: 20, coopCifra: sorteia(["facil", "normal", "dificil"]) }); let x, q = 0;
    do { if (m.fase === "ver" || Math.random() < .08) x = J.cifra.tempo(m, s, agora, cfg); else if (m.fase === "cifrar") { const w = sorteia(C.PALAVRAS); x = J.cifra.jogar(m, m.vez, w + "|" + C.cesar(w, Math.random() < .8 ? m.ch : m.ch + 1), s, agora, cfg); }
      else x = J.cifra.jogar(m, m.vez, Math.random() < .85 ? C.cesar(m.cif, -m.ch) : "Z".repeat(m.cif.length), s, agora, cfg);
      if (!x) { ruim++; break; } aplica(m, x); } while (!("fim" in x) && ++q < 200);
    if (!x || !("fim" in x) || m.hist.length !== m.R || m.ok !== m.hist.reduce((a, b) => a + b, 0) || x.nivel !== (m.ok === m.R ? 2 : m.ok * 2 >= m.R ? 1 : 0)) ruim++; fins[x && x.nivel] = (fins[x && x.nivel] || 0) + 1; }
  conf(!ruim, "mensagem secreta: 500 partidas aleatórias terminam e o nível bate com as mensagens certas " + JSON.stringify(fins)); }

// ❓ quiz da dupla
conf(C.QUIZ.length >= 30 && C.QUIZ.every(q => q[1].length === 4 && new Set(q[1]).size === 4 && q[2].length > 20), "quiz: 30 perguntas, 4 alternativas diferentes e explicação em cada uma");
{ const [m, s] = nova("quizdupla"); const certa = m.ords[0].indexOf("0");
  conf(m.N === 6 && m.vez === null && m.fase === "resp", "quiz: 6 perguntas (normal), os dois respondem ao mesmo tempo");
  aplica(m, J.quizdupla.jogar(m, "A", certa, s, agora)); conf(s.r.A === certa && !("r" in m) && m.ult === null && m.feito.A === 1 && m.fase === "resp", "a resposta fica em segredo até o colega responder");
  conf(J.quizdupla.jogar(m, "A", certa, s, agora) === null && J.quizdupla.jogar(m, "B", 7, s, agora) === null, "não dá para responder duas vezes nem fora das alternativas");
  aplica(m, J.quizdupla.jogar(m, "B", (certa + 1) % 4, s, agora)); conf(m.fase === "ver" && m.est === 1 && m.ult.st === 1, "um acertou e o outro errou: 1 estrela");
  agora += 8000; aplica(m, J.quizdupla.tempo(m, s, agora, cfg)); conf(m.i === 1 && m.fase === "resp" && !m.feito.A, "depois da explicação, vem a próxima pergunta");
  aplica(m, J.quizdupla.jogar(m, "B", m.ords[1].indexOf("0"), s, agora)); const x = J.quizdupla.tempo(m, s, agora, cfg); aplica(m, x);
  conf(x.perdem.length === 1 && x.perdem[0] === "A" && m.est === 2, "o tempo acabou: quem não respondeu perde a vez, e a estrela de quem respondeu vale"); }
{ const fins = {}; let ruim = 0; for (let p = 0; p < 500; p++) { const [m, s] = nova("quizdupla", { tempo: 20, coopQuiz: sorteia(["facil", "normal", "dificil"]) }); let x, q = 0;
    do { if (m.fase === "ver") x = J.quizdupla.tempo(m, s, agora, cfg); else { const quem = ["A", "B"].find(id => !m.feito[id] && Math.random() < .9); x = quem ? J.quizdupla.jogar(m, quem, Math.random() < .7 ? m.ords[m.i].indexOf("0") : sorteia([0, 1, 2, 3]), s, agora) : J.quizdupla.tempo(m, s, agora, cfg); }
      if (!x) { ruim++; break; } aplica(m, x); } while (!("fim" in x) && ++q < 200);
    if (!x || m.hist.length !== m.N || m.est !== m.hist.reduce((a, b) => a + b, 0) || new Set(s.qz.map(q => q.p)).size !== m.N) ruim++; fins[x && x.nivel] = (fins[x && x.nivel] || 0) + 1; }
  conf(!ruim, "quiz da dupla: 500 partidas aleatórias, sem pergunta repetida e com as estrelas somando certo " + JSON.stringify(fins)); }

// 🏃 revezamento do teclado
conf(C.igual("números", "números,", true) && C.igual("Mouse", "mouse", true) && !C.igual("numeros", "números,", true) && C.igual("numeros", "números,", false) && !C.igual("mous", "mouse", false), "revezamento: maiúscula e pontuação no fim não importam; o acento só não conta no fácil");
{ const [m, s] = nova("revez"); conf(m.pal.length >= 10 && m.vez === "A" && m.fimEm - agora === 120000, "revezamento: 2 frases, começa com quem abriu a mesa, 2 minutos (normal)");
  let x = J.revez.jogar(m, "A", "xyz", s, agora, cfg); aplica(m, x); conf(m.vez === "A" && m.err === 1 && m.i === 0 && x.mantem, "palavra errada: tenta de novo, sem passar a vez");
  aplica(m, J.revez.jogar(m, "A", m.pal[0], s, agora, cfg)); conf(m.i === 1 && m.vez === "B" && m.quem[0] === 1 && m.err === 0, "palavra certa: o bastão passa para o colega");
  x = J.revez.tempo(m, s, agora + 21000, cfg); aplica(m, x); conf(m.vez === "A" && m.i === 1 && x.perdem[0] === "B", "o tempo da vez acabou: o colega assume a MESMA palavra");
  x = J.revez.tempo(m, s, m.fimEm, cfg); conf(x.fim === null && x.mot === "tempo" && x.nivel === 0, "o tempo da corrida acabou: fim");
  conf(m.prazo <= m.fimEm, "o tempo da vez nunca passa do tempo da corrida"); }
{ let ruim = 0; const fins = {}; for (let p = 0; p < 300; p++) { const [m, s] = nova("revez", { tempo: 20, coopRev: sorteia(["facil", "normal", "dificil"]) }); let x, q = 0, t = agora;
    do { t += 3000; x = Math.random() < .1 ? J.revez.tempo(m, s, Math.max(t, m.prazo), cfg) : J.revez.jogar(m, m.vez, Math.random() < .85 ? m.pal[m.i] : "erro", s, t, cfg); if (!x) { ruim++; break; } aplica(m, x); } while (!("fim" in x) && ++q < 300);
    if (!x || !("fim" in x) || (x.mot === "pronto") !== (m.i === m.pal.length)) ruim++; fins[x && x.mot] = (fins[x && x.mot] || 0) + 1; }
  conf(!ruim, "revezamento: 300 corridas aleatórias terminam (pronto ou tempo) " + JSON.stringify(fins)); }

// 🎨 pixel art
{ const ms = C.MODELOS; let ruim = [];
  Object.entries(ms).forEach(([k, md]) => { const al = C.alvoDe(k), esq = al.filter((v, i) => v && i % 10 < 5).length, dir = al.filter((v, i) => v && i % 10 >= 5).length;
    if (md.px.length !== 10 || md.px.some(l => l.length !== 10) || al.some(v => v > md.pal.length) || esq < 8 || dir < 8 || Math.abs(esq - dir) > 14) ruim.push(k + ` (${esq}×${dir})`); });
  conf(!ruim.length, "pixel art: os " + Object.keys(ms).length + " desenhos têm 10 × 10, cores da paleta e trabalho para os dois lados " + ruim.join(", ")); }
{ const [m, s] = nova("pixel"); const al = C.alvoDe(m.mod), lado = id => al.map((v, i) => (i % 10 < 5) === (id === "A") ? i : -1).filter(i => i >= 0);
  conf(J.pixel.jogar(m, "A", lado("B")[0] + ".1", s) === null, "pixel art: ninguém pinta o lado do colega");
  conf(J.pixel.jogar(m, "A", "0.9", s) === null && J.pixel.jogar(m, "A", "x.y|", s) === null, "cor fora da paleta ou pacote estragado não valem");
  const pacote = id => lado(id).filter(i => al[i]).map(i => i + "." + al[i]).join("|");
  aplica(m, J.pixel.jogar(m, "A", pacote("A"), s)); conf(m.pct > 0 && m.pct < 100, "metade pintada: o time vê a porcentagem subir (" + m.pct + "%)");
  const fora = lado("B").find(i => !al[i]); aplica(m, J.pixel.jogar(m, "B", fora + ".1", s)); const k = C.contaPx(m); conf(k.sobra === 1, "pintar fora do desenho conta como erro");
  aplica(m, J.pixel.jogar(m, "B", fora + ".0", s)); const x = J.pixel.jogar(m, "B", pacote("B"), s); conf(x && x.fim === null && x.nivel === 2 && x.mot === "pronto", "a borracha apaga, e o desenho igualzinho termina a partida: missão cumprida");
  const [m2, s2] = nova("pixel"); conf(J.pixel.tempo(m2, s2).nivel === 0, "o tempo acabou sem pintar: nível 0"); }

// 🔌 todas as mesas cooperativas têm o que a praça precisa
const ks = ["cifra", "quizdupla", "revez", "pixel"];
conf(ks.every(k => J[k].coop && J[k].meta && J[k].mesa.coop && J[k].mesa.tipo.includes("juntos") && J[k].mesa.como.length === 3 && J[k].sabia && ["novo", "jogar", "tempo", "tela", "mini", "estado", "resumo", "sub", "info"].every(f => typeof J[k][f] === "function")), "as 4 mesas cooperativas têm cartão, como joga (3 passos), Você sabia?, regras, tela e miniatura do projetor");
conf(ks.every(k => !/[\u{1FA70}-\u{1FAFF}]/u.test(JSON.stringify(J[k].mesa) + J[k].sabia)), "nenhum emoji que o Windows 10 não mostra");
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
