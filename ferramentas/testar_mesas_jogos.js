/* 🧪 Regras dos jogos de mesa da Praça (js/mesas-jogos.js), sem navegador: node ferramentas/testar_mesas_jogos.js
   Damas: "perft" = quantas sequências de lances existem até N lances, comparado com os números conhecidos das damas brasileiras (7, 49, 302, 1469, 7473, 37628).
   Depois, partidas aleatórias inteiras dos 3 jogos: nenhuma pode travar, e a soma das peças, pares e navios tem de bater. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: { PORTAL: { relogio: { agora: () => Date.now() } } }, setTimeout, sessionStorage: undefined }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/mesas-jogos.js"), "utf8"), ctx);
const J = ctx.window.PORTAL.mesasJogos, L = J._t; let falhas = 0; const conf = (ok, t) => { console.log((ok ? "✅ " : "❌ ") + t); if (!ok) falhas++; };
const nova = j => { const m = { id: "x", a: "A", b: "B", vez: "A", perde: {}, fim: null }, s = {}; J[j].novo(m, s, Date.now()); return [m, s]; };
const cop = m => JSON.parse(JSON.stringify(m)), sorteia = l => l[Math.floor(Math.random() * l.length)];
// perft: um lance com várias capturas conta como um só
function perft(m, d) { if (!d) return 1; let n = 0; const k = m.vez === "A" ? 1 : 2;
  L.lances(m, k).forEach(l => { const c = cop(m), x = J.damas.jogar(c, m.vez, l.de + "-" + l.para); if ("fim" in x) { n += d === 1 ? 1 : 0; return; } const mesmo = x.vez === m.vez; c.vez = x.vez; n += perft(c, mesmo ? d : d - 1); }); return n; }
const certo = [7, 49, 302, 1469, 7473, 37628]; certo.forEach((v, i) => { const n = perft(nova("damas")[0], i + 1); conf(n === v, `damas: ${i + 1} lance(s) = ${n} (esperado ${v})`); });
{ const [m] = nova("damas"); conf(J.damas.jogar(m, "B", "17-24") === null && J.damas.jogar(m, "A", "40-32") === null && J.damas.jogar(m, "A", "abc") === null, "damas: jogada fora da vez, reta ou sem sentido não vale"); }
{ const fins = {}; for (let p = 0; p < 1500; p++) { const [m] = nova("damas"); let x, q = 0; do { x = J.damas.jogar(m, m.vez, (l => l.de + "-" + l.para)(sorteia(L.lances(m, m.vez === "A" ? 1 : 2)))); if (!x) break; m.vez = x.vez || m.vez; } while (!("fim" in x) && ++q < 2000); const k = x ? x.mot || "?" : "travou"; fins[k] = (fins[k] || 0) + 1; }
  conf(!fins.travou && !fins["?"], "damas: 1500 partidas aleatórias terminam " + JSON.stringify(fins)); }
{ const fins = {}; let ruim = 0; for (let p = 0; p < 1500; p++) { const [m, s] = nova("memoria"); if (new Set(s.d).size !== 16) ruim++; let x, q = 0; do { const i = sorteia(m.tab.map((v, i) => v || (m.ab.length === 1 && m.ab[0].i === i) ? -1 : i).filter(i => i >= 0)); x = J.memoria.jogar(m, m.vez, i, s); if (!x) { ruim++; break; } m.vez = x.vez || m.vez; } while (!("fim" in x) && ++q < 5000);
    if (m.placar.A + m.placar.B !== 8) ruim++; const k = (x || {}).mot; fins[k] = (fins[k] || 0) + 1; } conf(!ruim, "memória: 1500 partidas, sempre 8 pares " + JSON.stringify(fins)); }
{ let ruim = 0; for (let p = 0; p < 1500; p++) { const [m, s] = nova("naval"), fa = L.sortearFrota(), fb = L.sortearFrota(); if (!L.frotaVale(fa) || !L.frotaVale(fb)) ruim++;
    if (!J.naval.jogar(m, "A", fa, s).mantem) ruim++; let x = J.naval.jogar(m, "B", fb, s), q = 0; m.vez = x.vez;
    do { const o = m.vez === "A" ? "B" : "A"; x = J.naval.jogar(m, m.vez, sorteia(m.tiros[o].map((t, i) => t ? -1 : i).filter(i => i >= 0)), s); if (!x) { ruim++; break; } m.vez = x.vez || m.vez; } while (!("fim" in x) && ++q < 200);
    const perd = x && x.fim === "A" ? "B" : "A"; if (!x || m.tiros[perd].filter(t => t === 3).length !== 11 || m.nav[perd] !== 0) ruim++; }
  conf(!ruim, "batalha naval: 1500 partidas, frota sempre válida e 11 casas afundadas no fim"); }
conf(["0.1.2.3|8.9.10|40.41|60.61", "5.6.7.8|24.25.26|40.41|60.61", "0.1.2.3|24.25.26|40.41", "0.1.2.4|24.25.26|40.41|60.61", "", null].every(f => !L.frotaVale(f)), "batalha naval: navios encostados, quebrados na borda, faltando ou tortos são recusados");
{ const [m, s] = nova("naval"); conf(J.naval.tempo(m, s).fim === null, "batalha naval: ninguém escolheu a frota = ninguém vence"); J.naval.jogar(m, "B", L.sortearFrota(), s); conf(J.naval.tempo(m, s).fim === "B", "batalha naval: só um escolheu a frota = ele vence"); }
console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); process.exit(falhas ? 1 : 0);
