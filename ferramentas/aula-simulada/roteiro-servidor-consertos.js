/* 🧪 Roteiro (23/12/2026): consertos de bastidor do 🖥️ Servidor da turma.
   Confere: com DOIS painéis abertos, só um manda (o aberto por último) e a partida vai até o fim com pontos;
   o painel fecha no meio da partida → a criança vê o aviso "o computador do professor parou de responder";
   o painel volta → o aviso some e a partida continua. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
const doc = async p => (await (await fetch(T.BASE + "/fb/tudo")).json())[p] || {};
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 15, liga: true, tutorial: "botao" } } });
  const prof1 = await T.professor(b, "#/painel/aula/9A"); await espera(2500);
  const [a0, a1] = [await T.aluno(b, 0), await T.aluno(b, 1)]; await espera(4000);
  for (const p of [a0, a1]) { await p.locator(".c-praca").click(); await espera(300); } await espera(4500);
  const srv1 = (await doc("config/juntos_9A")).srv || {};
  conf(!!srv1.id, "o painel se identifica no documento da turma (srv)");
  // 2º painel abre (ex.: notebook do professor): ele assume, e o 1º fica quieto
  const prof2 = await T.professor(b, "#/painel/aula/9A"); await espera(15000);
  const s2a = ((await doc("config/juntos_9A")).srv || {}).id; await espera(5000); const s2b = ((await doc("config/juntos_9A")).srv || {}).id;
  conf(s2a && s2a !== srv1.id && s2a === s2b, "com 2 painéis, o aberto por último manda e não fica trocando (" + [srv1.id, s2a, s2b].join(" → ") + ")");
  // partida de velha até o fim, com os dois painéis abertos
  await a0.locator('.pr-mesa[data-m="velha"]').click(); await espera(500); await a0.locator(".pr-sentar").click(); await espera(3500);
  await a1.locator('.pr-mesa[data-m="velha"]').click(); await espera(500); await a1.locator(".pr-sentar").click(); await espera(4500);
  conf(await a0.locator(".pr-velha").count() === 1 && await a1.locator(".pr-velha").count() === 1, "os dois entram na sala do Jogo da velha");
  const vez = async () => (await a0.locator(".pr-faixa.minha").count()) ? a0 : a1;
  const p1 = await vez(), p2 = p1 === a0 ? a1 : a0; const pts = pg => pg.locator(".es-pts").innerText().then(Number).catch(() => -1); const antes = await pts(p1);
  for (const [p, i] of [[p1, 0], [p2, 3], [p1, 1], [p2, 4], [p1, 2]]) { await p.locator(`.pr-cel[data-i="${i}"]`).click(); await espera(3000); }
  await espera(1500);
  conf(/VOCÊ VENCEU/.test(await p1.locator(".pr-fim").innerText().catch(() => "")), "a partida acaba certinho com dois painéis abertos");
  conf(await pts(p1) === antes + 5, `os pontos entram uma vez só (+5: ${antes} → ${await pts(p1)})`);
  // revanche e o painel fecha no meio
  await p1.locator(".pr-rev").click(); await p2.locator(".pr-rev").click(); await espera(5000);
  conf(await p1.locator(".pr-velha").count() === 1 && await p1.locator(".pr-fim").count() === 0, "revanche começa");
  await prof2.context().close(); await prof1.context().close();
  conf(await a0.locator(".pr-off").count() === 0, "logo depois de o painel fechar, ainda sem aviso (pode ser só um atraso)");
  await espera(28000);
  conf(await a0.locator(".pr-off").count() === 1 && await a1.locator(".pr-off").count() === 1, "o relógio da vez passou e nada aconteceu: aparece o aviso “o computador do professor parou de responder”");
  await a0.screenshot({ path: "/tmp/servidor-parou.png" });
  // o professor volta
  const prof3 = await T.professor(b, "#/painel/aula/9A"); await espera(9000);
  conf(await a0.locator(".pr-off").count() === 0 && await a1.locator(".pr-off").count() === 0, "o painel voltou: o aviso some");
  conf(await a0.locator(".pr-velha").count() === 1, "a partida continua na tela");
  await b.close();
  console.log(falhas ? `\n❌ ${falhas} falha(s)` : "\n✅ Tudo certo"); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message); process.exit(1); });
