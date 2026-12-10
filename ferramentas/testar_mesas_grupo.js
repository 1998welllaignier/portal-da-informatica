/* 🧪 Regras da 🪑🪑 Mesa grande (js/mesas-grupo.js), sem navegador: node ferramentas/testar_mesas_grupo.js
   Dominó: 28 peças, 7 para cada, monte com 2 ou 3, quem começa, encaixe nas pontas, comprar e passar só quando pode, bater, trancar,
   quem sai no meio; 🔐 a mão cifrada só abre com a chave certa; partidas aleatórias de 2, 3 e 4 jogadores que não podem travar. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: { PORTAL: {} }, crypto: require("crypto").webcrypto }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/mesas-grupo.js"), "utf8"), ctx);
const G = ctx.window.PORTAL.mesasGrupo, C = G._c, D = G.domino; let falhas = 0;
const conf = (ok, t) => { console.log((ok ? "✅ " : "❌ ") + t); if (!ok) falhas++; };
const sorteia = l => l[Math.floor(Math.random() * l.length)];
const nova = (n, cfg) => { const m = { id: "g1", js: ["A", "B", "C", "D"].slice(0, n), fora: {}, fim: null }, s = {}; D.novo(m, s, 0, cfg || {}); return [m, s]; };
conf(C.PECAS.length === 28 && new Set(C.PECAS).size === 28, "dominó: 28 peças diferentes, do 0-0 ao 6-6");
{ const [m, s] = nova(2); conf(s.maos.A.length === 7 && s.maos.B.length === 7 && s.monte.length === 14 && m.monte === 14 && m.compra === 1, "2 jogadores: 7 peças para cada e 14 no monte");
  const best = id => Math.max(...s.maos[id].map(t => { const [a, b] = t.split("-").map(Number); return a === b ? 100 + a : a + b; }));
  conf(best(m.vez) >= best(m.vez === "A" ? "B" : "A"), "começa quem tem a maior carroça (ou a peça de mais pontos)");
  const [m4, s4] = nova(4); conf(s4.monte.length === 0 && Object.values(s4.maos).every(l => l.length === 7), "4 jogadores: todas as 28 peças distribuídas, sem monte");
  const [m3, s3] = nova(3, { domCompra: "sem" }); conf(s3.monte.length === 0 && m3.compra === 0, "painel “sem compra”: não tem monte"); }
{ const [m, s] = nova(2); const v = m.vez, o = v === "A" ? "B" : "A";
  conf(D.jogar(m, o, s.maos[o][0] + ":D", s) === null, "fora da vez não vale");
  conf(D.jogar(m, v, "compra", s) === null && D.jogar(m, v, "passa", s) === null, "com peça que encaixa, não dá para comprar nem passar");
  const t = s.maos[v][0], x = D.jogar(m, v, t + ":D", s); m.vez = x.vez; conf(x && x.vez === o && m.mesa[0] === t && s.maos[v].length === 6 && m.nmao[v] === 6, "a 1ª peça vai para a mesa e a vez passa");
  // força uma mão sem encaixe para o outro
  s.maos[o] = C.PECAS.filter(p => !p.split("-").map(Number).some(n => n === m.pontas[0] || n === m.pontas[1])).slice(0, 3);
  conf(D.jogar(m, o, "passa", s) === null, "sem encaixe mas com monte: não pode passar, tem de comprar");
  const antes = s.maos[o].length; const y = D.jogar(m, o, "compra", s); conf(y && y.vez === o && y.mantem && s.maos[o].length === antes + 1 && m.monte === 13, "comprar: a peça vai para a mão, o monte diminui e a vez continua");
  const lado = m.pontas[1]; const enc = C.PECAS.find(p => p.split("-").map(Number).includes(lado) && !m.mesa.includes(p) && !Object.values(s.maos).flat().includes(p));
  if (enc) { s.maos[o].push(enc); const z = D.jogar(m, o, enc + ":D", s); conf(z && m.pontas[1] !== undefined && m.mesa[m.mesa.length - 1].split("-")[0] === String(lado), "a peça encaixa na ponta certa (o número igual fica colado)"); } }
{ const k1 = C.novaChave(), k2 = C.novaChave(), txt = "6-6.3-2.0-0", c = C.cifrar(txt, k1, "g1:3");
  conf(/^[0-9a-f]+$/.test(c) && c !== txt && C.decifrar(c, k1, "g1:3") === txt && C.decifrar(c, k2, "g1:3") !== txt && C.cifrar(txt, k1, "g1:4") !== c, "🔐 a mão cifrada só abre com a chave certa (e muda a cada jogada)");
  const [m, s] = nova(3); D.maos(m, s, { A: k1, B: k2 }); conf(m.cm.A && m.cm.B && !m.cm.C && !JSON.stringify(m).includes(s.maos.A[0] + ".") && C.decifrar(m.cm.A, k1, m.id + ":" + m.v) === s.maos.A.join("."), "o documento dos alunos só tem as mãos embaralhadas"); }
{ const fins = {}; let ruim = 0;
  for (let p = 0; p < 1500; p++) { const n = 2 + p % 3, [m, s] = nova(n, { domCompra: p % 5 ? "com" : "sem" }); let x, q = 0;
    do { const mao = s.maos[m.vez], ok = C.podeJogar(m, mao); let mv;
      if (ok.length) { const t = sorteia(ok), [a, b] = t.split("-").map(Number); mv = t + ":" + (!m.mesa.length ? "D" : [a, b].includes(m.pontas[0]) && (Math.random() < .5 || ![a, b].includes(m.pontas[1])) ? "E" : "D"); }
      else mv = s.monte.length ? "compra" : "passa";
      if (Math.random() < .02) x = D.tempo(m, s); else x = D.jogar(m, m.vez, mv, s); if (!x) { ruim++; break; } if (!("fim" in x)) m.vez = x.vez; } while (!("fim" in x) && ++q < 800);
    const total = m.mesa.length + Object.values(s.maos).reduce((a, l) => a + l.length, 0) + s.monte.length + s.dorme.length;
    const liga = m.mesa.every((t, i) => !i || t.split("-")[0] === m.mesa[i - 1].split("-")[1]);
    if (!x || !("fim" in x) || total !== 28 || !liga || !x.fim.length) ruim++; fins[x && x.mot] = (fins[x && x.mot] || 0) + 1; }
  conf(!ruim, "1500 partidas aleatórias de 2, 3 e 4: terminam, nenhuma peça some e a fila da mesa sempre encaixa " + JSON.stringify(fins)); }
{ const [m, s] = nova(3); const v = m.vez; D.sai(m, s, v); conf(m.fora[v] && m.vez !== v && !s.maos[v] && C.ativos(m).length === 2, "quem sai no meio: a mão sai do jogo e a vez vai para o próximo"); }
conf(!/[\u{1FA70}-\u{1FAFF}]/u.test(JSON.stringify(D.mesa) + D.sabia), "nenhum emoji que o Windows 10 não mostra");
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
