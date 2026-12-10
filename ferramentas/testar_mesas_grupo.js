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
/* ================= 🎲 LUDO (10/12/2026) ================= */
const L = G.ludo, tr = C.LD_TRILHA;
conf(tr.length === 52 && new Set(tr.map(String)).size === 52 && tr.every((q, i) => { const n = tr[(i + 1) % 52]; return Math.max(Math.abs(q[0] - n[0]), Math.abs(q[1] - n[1])) === 1; }), "ludo: o caminho tem 52 casas diferentes, cada uma vizinha da seguinte (e fecha a volta)");
conf(tr.every(([x, y]) => (x >= 6 && x <= 8) || (y >= 6 && y <= 8)) && [0, 1, 2, 3].every(k => [51, 52, 53, 54, 55].every(p => { const q = C.ldCasa(k, p); return !tr.some(t => String(t) === String(q)) && (q[0] === 7 || q[1] === 7); })), "o caminho fica na cruz e a reta colorida de cada cor fica fora dele, no meio do braço");
conf([0, 1, 2, 3].every(k => { const s = C.ldCasa(k, 0), b = C.ldCasa(k, -1, 0); return Math.abs(s[0] - b[0]) <= 5 && Math.abs(s[1] - b[1]) <= 5; }) && [0, 1, 2, 3].every(k => { const e = C.ldCasa(k, 50), r = C.ldCasa(k, 51); return Math.max(Math.abs(e[0] - r[0]), Math.abs(e[1] - r[1])) === 1; }), "a saída de cada cor fica ao lado da casinha dela, e a casa 50 encosta na reta colorida");
const novaL = (n, cfg) => { const m = { id: "l1", js: ["A", "B", "C", "D"].slice(0, n), fora: {}, fim: null }, s = {}; L.novo(m, s, 1000, cfg || {}); return [m, s]; };
const joga = (m, de, mv) => { const x = L.jogar(m, de, mv, {}); if (x && !("fim" in x)) m.vez = x.vez; return x; };
{ const [m] = novaL(2); conf(m.cor.A === 0 && m.cor.B === 2 && m.pos.A.length === 2 && m.pos.A.every(p => p === -1) && m.sai.join() === "1,6" && m.ate === 1000 + 8 * 60000, "2 jogadores: cores opostas, 2 peões na casinha, sai com 1 ou 6, partida de 8 min (padrão)");
  const [m4] = novaL(4, { ludoPeoes: 4, ludoSai: "6", ludoTempo: 0 }); conf(m4.pos.D.length === 4 && m4.sai.join() === "6" && !m4.ate && new Set(Object.values(m4.cor)).size === 4, "painel: 4 peões, só o 6 e sem limite de tempo valem");
  L._fila = [3]; let x = joga(m, "A", "dado"); conf(x && m.vez === "B" && m.pos.A.every(p => p === -1) && m.ult.f === "sem", "tirou 3 com todos na casinha: não sai e a vez passa");
  conf(L.jogar(m, "A", "dado", {}) === null, "fora da vez não vale");
  L._fila = [1]; x = joga(m, "B", "dado"); conf(m.pos.B[0] === 0 && m.vez === "A" && m.ult.so, "tirou 1: o peão sai sozinho (era a única jogada) e a vez passa");
  L._fila = [6]; x = joga(m, "A", "dado"); conf(m.pos.A[0] === 0 && m.vez === "A" && m.fase === "dado", "tirou 6: sai e joga de novo");
  L._fila = [4]; x = joga(m, "A", "dado"); conf(m.fase === "peao" || m.pos.A[0] === 4, "com um peão fora e outro na casinha, tirando 4 só o de fora anda"); 
}
{ const [m] = novaL(2); m.pos.A = [10, 20]; m.pos.B = [-1, -1]; m.vez = "A"; L._fila = [5]; joga(m, "A", "dado");
  conf(m.fase === "peao" && m.opc.join() === "0,1" && m.vez === "A", "dois peões podem andar: espera a escolha");
  conf(L.jogar(m, "A", "p3", {}) === null && L.jogar(m, "B", "p0", {}) === null, "peão que não existe ou fora da vez não vale");
  joga(m, "A", "p1"); conf(m.pos.A[1] === 25 && m.vez === "B", "escolheu o peão 2: andou 5 casas");
  // captura: B (cor 2) parado numa casa comum; A cai em cima
  m.pos.A = [3, -1]; m.pos.B = [-1, -1]; const alvoAbs = C.ldAbs(0, 5); m.pos.B[0] = (alvoAbs - 26 + 52) % 52; m.vez = "A"; L._fila = [2]; joga(m, "A", "dado");
  conf(m.pos.B[0] === -1 && m.vez === "A" && m.ult.comeu.join() === "B", "💥 caiu na casa de um peão de outra cor: ele volta para a casinha e quem capturou joga de novo");
  m.pos.A = [6, -1]; m.pos.B = [(C.ldAbs(0, 8) - 26 + 52) % 52, -1]; m.vez = "A"; L._fila = [2]; joga(m, "A", "dado"); conf(m.pos.B[0] !== -1 && m.vez === "B", "⭐ na casa da estrela ninguém é capturado");
  const pb = (C.ldAbs(0, 11) - 26 + 52) % 52; m.pos.A = [9, -1]; m.pos.B = [pb, pb]; m.vez = "A"; L._fila = [2]; joga(m, "A", "dado"); conf(m.pos.B.every(p => p === pb), "dois peões da mesma cor juntos ficam protegidos");
  m.pos.A = [53, 56]; m.vez = "A"; m.fase = "dado"; L._fila = [5]; joga(m, "A", "dado"); conf(m.pos.A[0] === 53 && m.vez === "B", "para chegar ao centro, só com o número exato (53 + 5 passa do 56: não anda)");
  m.vez = "A"; L._fila = [3]; const f = joga(m, "A", "dado"); conf(f && f.fim && f.fim.join() === "A" && f.mot === "chegou", "todos os peões no centro: venceu");
}
{ const [m] = novaL(3); m.pos.A = [10, -1]; m.pos.B = [-1, -1]; m.pos.C = [-1, -1]; m.vez = "A"; L._fila = [6, 6, 6]; for (let k = 0; k < 3; k++) { joga(m, "A", "dado"); if (m.fase === "peao") joga(m, "A", "p0"); }
  conf(m.vez === "B" && m.ult.f === "tres6", "três 6 seguidos: a vez passa");
  m.pos = { A: [20, 30], B: [40, -1], C: [56, 2] }; const t = L.fimTempo(m); conf(t.fim.join() === "C" && t.mot === "tempo" && m.ptsMao.A === 52, "⏰ fim por tempo: vence quem andou mais casas");
  L.sai(m, {}, "B"); conf(m.fora.B && C.ativos(m).length === 2, "quem sai no meio sai do tabuleiro"); }
L._fila = null;
{ const fins = {}; let ruim = 0, voltas = 0;
  for (let p = 0; p < 1500; p++) { const n = 2 + p % 3, [m] = novaL(n, { ludoPeoes: 2 + p % 3, ludoSai: p % 4 ? "16" : "6", ludoTempo: 0 }); let x, q = 0;
    do { let mv = m.fase === "peao" ? "p" + m.opc[Math.floor(Math.random() * m.opc.length)] : "dado";
      x = Math.random() < .02 ? L.tempo(m, {}) : L.jogar(m, m.vez, mv, {}); if (!x) { ruim++; break; } if (!("fim" in x)) m.vez = x.vez;
      if (Object.values(m.pos).some(l => l.some(v => v < -1 || v > 56))) { ruim++; break; } } while (!("fim" in x) && ++q < 6000);
    voltas += q; if (!x || !("fim" in x) || !m.pos[x.fim[0]].every(v => v === 56)) ruim++; fins[x && x.mot] = (fins[x && x.mot] || 0) + 1; }
  conf(!ruim, `1500 partidas aleatórias (2 a 4 jogadores, 2 a 4 peões): todas terminam com alguém no centro, nenhum peão fora do tabuleiro (média ${Math.round(voltas / 1500)} jogadas) ` + JSON.stringify(fins)); }
conf(!/[\u{1FA70}-\u{1FAFF}]/u.test(JSON.stringify(L.mesa) + L.sabia + L.tab(novaL(4)[0])), "ludo: nenhum emoji que o Windows 10 não mostra (o ícone é desenhado)");
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
