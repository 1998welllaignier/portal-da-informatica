/* 🧪 Roteiro (10/12/2026): 🎲 Praça, Etapa 4 — o 🎲 Ludo na 🪑🪑 Mesa grande. Painel = servidor; 4 alunos (o 2º no celular, 360 px) e o projetor.
   Confere: o Ludo aparece na Mesa grande com o ícone desenhado, mesa cheia com 4 começa sozinha, cada um com a sua cor e 2 peões na casinha,
   só quem tem a vez vê 🎲 Jogar o dado, o dado é sorteado pelo painel, só os peões que podem andar brilham, partida até o fim (alguém no centro
   ou o ⏰ tempo da partida), pontos, projetor, mural, sair no meio, recarregar o painel no meio da partida e os controles do painel.
   As regras em si ficam em ferramentas/testar_mesas_grupo.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  // ⏰ partida de 6 min: o roteiro joga uns minutos e depois adianta o relógio da partida (m.ate) para conferir o fim por tempo
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", ludoTempo: 6 } } });
  let prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3)]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 3);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {};
  const grupo = async () => Object.values((await doc()).grupos || {}).filter(g => g.jogo === "ludo").sort((x, y) => y.em - x.em)[0];
  const pgDe = id => al[T.ALUNOS.findIndex(a => a.id === id)];
  for (const p of al) { await p.locator('.pr-aba[data-aba="grande"]').click(); await espera(300); }
  const grade = await al[0].locator(".pr-grade").innerText();
  conf(await al[0].locator('.pr-mesa[data-g="ludo"] .ld-ico').count() === 1 && !/em breve/i.test(grade) && /Ludo/.test(grade), "🪑🪑 a Mesa grande mostra o Ludo (ícone desenhado, sem “em breve”)");
  for (const p of al) { await p.locator('.pr-mesa[data-g="ludo"]').click(); await espera(250); }
  await al[0].locator(".gm-sentar").click(); await al[1].locator(".gm-sentar").click(); await al[2].locator(".gm-sentar").click();
  await ate(async () => ((await doc()).praca.gsala || {}).ludo && (await doc()).praca.gsala.ludo.length === 3);
  await ate(async () => await al[3].locator(".gm-cad.ocupada").count() === 3); await al[3].screenshot({ path: DIR + "/ludo-sala.png" });
  await al[3].locator(".gm-sentar").click();
  conf(await ate(async () => { const g = await grupo(); return g && !g.fim && g.js.length === 4; }), "a 4ª cadeira enche a mesa e a partida começa sozinha");
  let g = await grupo();
  conf(new Set(Object.values(g.cor)).size === 4 && Object.values(g.pos).every(l => l.length === 2 && l.every(p => p === -1)) && g.sai.join() === "1,6" && g.ate > 0, "cada um com a sua cor, 2 peões na casinha, sai com 1 ou 6 e a partida tem hora para acabar");
  await ate(async () => (await Promise.all(al.map(p => p.locator(".ld-tab").count()))).every(n => n === 1));
  const comDado = await Promise.all(al.map(p => p.locator(".ld-rolar").count()));
  conf(comDado.reduce((a, n) => a + n, 0) === 1 && comDado[T.ALUNOS.findIndex(a => a.id === g.vez)] === 1, "só quem tem a vez vê o botão 🎲 Jogar o dado");
  conf(/SUA VEZ/.test(await pgDe(g.vez).locator(".pr-faixa").innerText()), "a faixa avisa “SUA VEZ” para quem joga");
  await al[0].screenshot({ path: DIR + "/ludo-inicio.png" });
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); conf(await ate(async () => await proj.locator(".gm-proj .ld-tab").count() === 1, 12000), "📽️ o projetor mostra o tabuleiro ao vivo");
  let dados = 0, escolhas = 0, viuBrilho = true, saiu = false, comeu = false, recarregou = false;
  const jogarAte = async (lim, parar) => { for (let q = 0; q < lim; q++) { g = await grupo(); if (!g || g.fim || (parar && await parar(g))) return; const p = pgDe(g.vez), v = g.v;
      await ate(async () => await p.locator(".ld-rolar, .ld-peao.pode").first().isVisible(), 5000);
      if (await p.locator(".ld-peao.pode").count()) { const n = await p.locator(".ld-peao.pode").count(); if (n !== g.opc.length) viuBrilho = false; await p.locator(".ld-peao.pode").first().click(); escolhas++; }
      else if (await p.locator(".ld-rolar").count()) { await p.locator(".ld-rolar").click(); dados++; }
      await ate(async () => { const y = await grupo(); return y.fim || y.v > v; }, 6000);
      const y = await grupo(); if (y.ult && y.ult.f === "anda" && y.ult.de0 < 0) saiu = true; if (y.ult && (y.ult.comeu || []).length) comeu = true;
      if (dados === 6 && !recarregou) { recarregou = true; await prof.reload(); await prof.waitForTimeout(3500); }   // 🔄 o painel recarrega no meio
      if (dados === 10) { await espera(700); await pgDe((await grupo()).vez).screenshot({ path: DIR + "/ludo-jogo.png" }); await al[1].screenshot({ path: DIR + "/ludo-jogo-cel.png" }); await proj.screenshot({ path: DIR + "/ludo-projetor.png" }); } } };
  await jogarAte(60, async y => y.fase === "peao" && escolhas >= 2);
  g = await grupo(); if (!g.fim && g.fase === "peao") { await espera(600); await pgDe(g.vez).screenshot({ path: DIR + "/ludo-escolha.png" }); }
  await jogarAte(40);
  conf(dados >= 10 && saiu, `o dado é sorteado pelo painel e os peões saem da casinha (${dados} dados, ${escolhas} escolhas${comeu ? ", com captura" : ""})`);
  conf(viuBrilho, "só os peões que podem andar brilham (e dá para tocar neles)");
  conf(recarregou && !(await grupo()).fim, "🔄 recarregar o painel no meio não encerra a partida do Ludo");
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o tabuleiro cabe em 360 px");
  // ⏰ adianta o fim da partida: o painel fecha pelo tempo e vence quem andou mais
  g = await grupo(); if (!g.fim) { const errosAntes = prof.erros || []; await prof.close();   // fecha o painel, muda a hora de acabar no "banco" e abre de novo
    const x = await doc(); x.grupos[g.id].ate = 1; await fetch(T.BASE + "/fb/gravar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cli: "roteiro", path: "config/juntos_9A", data: x }) });
    prof = await T.professor(b, "#/painel/aula/9A"); prof.erros = errosAntes.concat(prof.erros || []); }
  conf(await ate(async () => !!(await grupo()).fim, 15000), "⏰ quando o tempo da partida acaba, o painel encerra");
  g = await grupo(); const ven = g.fim.ven, pr = g.ptsMao || {};
  conf(ven.length >= 1 && (g.fim.mot !== "tempo" || ven.every(id => pr[id] === Math.max(...Object.values(pr)))), `vence quem chegou ou quem andou mais casas (${g.fim.mot})`);
  conf(ven.every(id => g.fim.pts[id] === (ven.length > 1 ? 3 : 5)) && g.js.filter(id => !ven.includes(id)).every(id => g.fim.pts[id] === 2), "pontos: quem vence +5 (empate na frente +3), quem jogou até o fim +2");
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 4 veem o fim da partida");
  conf(/Pachisi/.test(await al[0].locator(".pr-fim").innerText()), "💡 Você sabia? do Ludo no fim");
  await pgDe(ven[0]).screenshot({ path: DIR + "/ludo-fim.png" }); await espera(1500);
  conf(/Ludo/.test(await proj.locator(".pr-feed").innerText()), "📽️ o mural do projetor conta quem venceu");
  // sair no meio, com 2 jogadores
  for (const p of [al[0], al[1]]) await p.locator(".gm-denovo").click(); for (const p of [al[2], al[3]]) await p.locator(".pr-outra").click();
  await ate(async () => ((await doc()).praca.gsala || {}).ludo && (await doc()).praca.gsala.ludo.length === 2); await al[0].locator(".gm-comeca").click();
  conf(await ate(async () => { const y = await grupo(); return y && !y.fim && y.js.length === 2 && new Set(Object.values(y.cor)).size === 2; }), "🪑 Jogar de novo: mesa de 2 (cores opostas)");
  g = await grupo(); conf(JSON.stringify(Object.values(g.cor).sort()) === "[0,2]", "com 2 jogadores, as cores ficam em cantos opostos");
  await ate(async () => await al[1].locator(".pr-desistir").count() === 1); await al[1].locator(".pr-desistir").click(); await al[1].locator(".pr-desistir").click();
  conf(await ate(async () => /VOCÊ VENCEU/.test(await al[0].locator(".pr-fim").innerText())), "🏳️ um sai no meio: o que ficou vence");
  g = await grupo(); conf(g.fim.pts[T.ALUNOS[1].id] === 0 && g.fim.pts[T.ALUNOS[0].id] === 5, "quem saiu fica sem pontos");
  // painel
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="ludo"]').count() === 1 && await prof.locator('[data-pc="ludoPeoes"]').count() === 3 && await prof.locator('[data-pc="ludoSai"]').count() === 2 && await prof.locator('[data-pc="ludoTempo"]').count() === 4, "painel: o Ludo liga e desliga, e tem peões (⭐ 2), saída (⭐ 1 ou 6) e tempo da partida (⭐ 8 min)");
  await prof.locator('[data-pc="ludoSai"][data-v=\'"6"\']').click(); conf(await ate(async () => (await doc()).praca.cfg.ludoSai === "6"), "painel: “só o 6” vale na hora");
  await prof.locator('[data-pj="ludo"]').click(); conf(await ate(async () => (await doc()).praca.cfg.jogos.ludo === false), "painel: desligar o Ludo tira a mesa");
  await ate(async () => await al[0].locator('.pr-mesa[data-g="ludo"]').count() === 0, 6000).then(async () => { if (await al[0].locator(".pr-outra").count()) await al[0].locator(".pr-outra").click(); });
  conf(await ate(async () => await al[0].locator('.pr-mesa[data-g="ludo"]').count() === 0, 6000), "a mesa do Ludo some da tela do aluno");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: DIR + "/ludo-painel.png" });
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
