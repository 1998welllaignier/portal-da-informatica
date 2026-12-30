/* 🧪 Roteiro (10/12/2026): 🎪 Coreto — o ✊ Torneio de pedra, papel e tesoura (chave de eliminação). Painel = servidor; 5 alunos (o 2º no celular) e o projetor.
   Confere: entrar na sala, a chave sorteada no projetor (com 5, três passam direto), a escolha secreta (o documento da turma só diz "já escolheu"),
   a revelação ✊ × ✌️ nas duas telas, quem passou direto esperando, a semifinal e a final, o campeão no fim, o celular e os controles do painel.
   As regras em si (empate, tempo, sorteio, W.O., 400 torneios aleatórios) ficam em ferramentas/testar_coreto.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", crConta: 20, crTorM: "1", crTorT: 15 } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3), await T.aluno(b, 4)]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 4);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const jogo = async () => Object.values((await doc()).grupos || {}).filter(g => g.jogo === "torneio").sort((x, y) => y.em - x.em)[0];
  const ids = T.ALUNOS.slice(0, 5).map(a => a.id), pag = id => al[ids.indexOf(id)];
  for (const p of al) { await p.locator('.pr-aba[data-aba="coreto"]').click(); await espera(200); await p.locator('.pr-mesa[data-c="torneio"]').click(); await espera(200); }
  conf(await al[0].locator('.pr-mesa[data-c="torneio"]').count() === 1, "🎪 o ✊ Torneio aparece no Coreto");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await espera(1000);
  for (const p of al) { await p.locator(".gm-sentar").click(); await espera(300); }
  await ate(async () => (await doc()).praca.gsala.torneio.length === 5); await al[0].locator(".gm-comeca").click();
  conf(await ate(async () => { const g = await jogo(); return g && !g.fim && g.js.length === 5 && g.fase === "chave"; }), "▶️ o torneio começa com os 5, mostrando a chave");
  let g = await jogo(); const l0 = g.ch["0"], real = l0.find(p => p.b), byes = l0.filter(p => !p.b).map(p => p.a);
  conf(g.nr === 3 && l0.length === 4 && byes.length === 3 && new Set(l0.flatMap(p => [p.a, p.b]).filter(Boolean)).size === 5, "com 5: chave de 8 (3 rodadas), três passam direto e cada um aparece uma vez");
  conf(await ate(async () => await proj.locator(".tr-arv .tr-par").count() >= 4 && await proj.locator(".tr-taca").count() === 1), "📽️ a chave aparece no projetor (rodadas e a taça)");
  await proj.screenshot({ path: DIR + "/torneio-projetor-chave.png" });
  conf(await ate(async () => (await jogo()).fase === "esc", 9000), "começa a 1ª rodada");
  const A = pag(real.a), B = pag(real.b);
  conf(await ate(async () => await A.locator(".tr-bt").count() === 3 && await B.locator(".tr-bt").count() === 3) && await pag(byes[0]).locator(".tr-bt").count() === 0 && /passou direto/.test(await pag(byes[0]).locator(".cr-torneio").innerText()), "os 2 da partida têm ✊ ✋ ✌️; quem passou direto espera");
  await A.screenshot({ path: DIR + "/torneio-escolha.png" }); await al[1].screenshot({ path: DIR + "/torneio-cel-1.png" });
  await A.locator('.tr-bt[data-e="0"]').click();
  conf(await ate(async () => (await jogo()).ja[real.a] === 1) && !JSON.stringify(await jogo()).includes('"e":{') && ((((await segredo()).esc || {})[g.id] || {}).e || {})[real.a] === 0, "🤫 a escolha vai só para o segredo; o documento da turma só diz que já escolheu");
  conf(await ate(async () => /também já escolheu|Esperando/.test(await A.locator(".tr-meu").innerText())), "quem escolheu vê “Você escolheu… em segredo”");
  await B.locator('.tr-bt[data-e="2"]').click();
  conf(await ate(async () => (await jogo()).fase === "ver"), "os dois escolheram: mostra na hora");
  conf(await ate(async () => /Ponto seu/.test(await A.locator(".tr-meu").innerText()) && /✊/.test(await B.locator(".tr-rev").innerText()) && /Você venceu esta partida/.test(await A.locator(".tr-meu").innerText())), "✊ ganha de ✌️: as duas telas mostram as escolhas, e quem venceu passa (quem vencer a 1ª, painel)");
  await A.screenshot({ path: DIR + "/torneio-revela.png" }); await proj.screenshot({ path: DIR + "/torneio-projetor-revela.png" });
  conf(/Desta vez não deu/.test(await B.locator(".tr-meu").innerText()), "quem perdeu vê a mensagem e continua de olho na chave");
  conf(await ate(async () => { const x = await jogo(); return x.r === 1 && x.ch["1"].length === 2; }, 9000), "🏆 semifinal montada");
  // semifinal e final: cada um escolhe ao acaso até sair o campeão (empate joga de novo)
  let voltas = 0, celFoto = false;
  while (!(await jogo()).fim && voltas++ < 120) {
    for (const p of al) { const bt = p.locator(".tr-bt:not([disabled])"); if (await bt.count() === 3) { if (p === al[1] && !celFoto) { celFoto = true; await p.screenshot({ path: DIR + "/torneio-cel.png" }); } await bt.nth(Math.floor(Math.random() * 3)).click(); } }
    if ((await jogo()).r === 2 && !(await jogo()).fim) await proj.screenshot({ path: DIR + "/torneio-projetor-final.png" });
    await espera(400); }
  g = await jogo(); conf(!!g.fim && g.fim.ven.length === 1 && g.fim.mot === "torneio" && g.ch["2"][0].ven === g.fim.ven[0], "a final acaba com 1 campeão");
  conf(g.fim.pts[g.fim.ven[0]] === 5 && Object.keys(g.fim.pts).filter(id => id !== g.fim.ven[0]).every(id => g.fim.pts[id] === 2), "pontos: campeão +5; todos que jogaram até o fim +2");
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 5 veem o fim");
  const camp = pag(g.fim.ven[0]); conf(/VOCÊ VENCEU/.test(await camp.locator(".pr-fim").innerText()) && /chegou até/.test(await B.locator(".pr-fim").innerText()), "o campeão vê “VOCÊ VENCEU”; os outros, até onde chegaram");
  await camp.screenshot({ path: DIR + "/torneio-fim.png" }); await espera(800); await proj.screenshot({ path: DIR + "/torneio-projetor-fim.png" });
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o torneio cabe em 360 px");
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="torneio"]').count() === 1 && await prof.locator('[data-pc="crTorM"]').count() === 2 && await prof.locator('[data-pc="crTorT"]').count() === 3, "painel: o Torneio liga e desliga; melhor de 3 ou 1 jogada; tempo para escolher");
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
