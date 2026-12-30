/* 🧪 Roteiro (09/12/2026): 🎲 Praça, Etapa 4, parte 1 — 🪑🪑 Mesa grande com o 🀄 Dominó. Painel = servidor; 3 alunos (o 2º no celular, 360 px) e o projetor.
   Confere: sentar e ver as cadeiras, ▶️ Começar com 3, 7 peças para cada e 7 no monte, 🔐 a mão vai cifrada (o documento dos alunos não tem as peças
   e cada tela abre só a sua), só as peças que encaixam podem ser tocadas, comprar e passar, partida até o fim com pontos, projetor, sair no meio
   (quem fica vence, quem sai fica sem pontos) e os controles do painel. As regras em si ficam em ferramentas/testar_mesas_grupo.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const O = require("./olho.js"); (async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 360, height: 740 }), a2 = await T.aluno(b, 2), al = [a0, a1, a2]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await a0.locator(".pr-cl").count() === 2);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const grupo = async () => Object.values((await doc()).grupos || {}).sort((x, y) => y.em - x.em)[0];
  const pgDe = id => al[T.ALUNOS.findIndex(a => a.id === id)];
  for (const p of al) { await p.locator('.pr-aba[data-aba="grande"]').click(); await espera(300); }
  conf(await a0.locator('.pr-mesa[data-g="domino"]').count() === 1 && await a0.locator('.pr-mesa[data-g="ludo"]').count() === 1, "🪑🪑 a Mesa grande mostra o Dominó e o Ludo (10/12)");
  conf(await O.cabe(a1, ".gm-sentar, .gm-cad"), "👁️ 📱 no celular, os 4 lugares e o botão Entrar aparecem inteiros");
  await a0.locator(".gm-sentar").click(); await a1.locator(".gm-sentar").click();
  conf(await ate(async () => ((await doc()).praca.gsala || {}).domino.length === 2), "dois sentados esperando a mesa");
  await ate(async () => await a2.locator(".gm-cad.ocupada").count() === 2); conf(!(await a0.locator(".gm-comeca").isDisabled()), "com 2 sentados, ▶️ Começar agora fica liberado");
  await a2.screenshot({ path: DIR + "/grupo-sala.png" });
  await a2.locator(".gm-sentar").click(); await ate(async () => ((await doc()).praca.gsala || {}).domino.length === 3); await a0.locator(".gm-comeca").click();
  conf(await ate(async () => { const g = await grupo(); return g && !g.fim && g.js.length === 3; }), "▶️ Começar: a mesa abre com os 3");
  let g = await grupo(); const sg = ((await segredo()).esc || {})[g.id] || {};
  conf(g.monte === 7 && Object.values(g.nmao).every(n => n === 7) && Object.keys(sg.maos || {}).length === 3, "7 peças para cada um e 7 no monte");
  const pub = JSON.stringify(await doc()); conf(Object.values(sg.maos).every(l => !pub.includes(l.join("."))) && Object.keys(g.cm || {}).length === 3, "🔐 as mãos vão cifradas: o documento que os alunos leem não tem as peças");
  await ate(async () => (await Promise.all(al.map(p => p.locator(".gm-p").count()))).every(n => n === 7));
  const telaMao = async p => (await p.locator(".gm-p").evaluateAll(l => l.map(x => x.dataset.t))).sort().join(".");
  conf((await Promise.all(al.map(async (p, i) => await telaMao(p) === sg.maos[T.ALUNOS[i].id].slice().sort().join(".")))).every(Boolean), "cada tela abre só a própria mão (a chave certa desembaralha)");
  const pv = pgDe(g.vez); conf(await pv.locator(".gm-p.pode").count() === 7 && /SUA VEZ/.test(await pv.locator(".pr-faixa").innerText()), "quem começa pode jogar qualquer peça (a mesa está vazia)");
  await a0.screenshot({ path: DIR + "/grupo-inicio.png" });
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); conf(await ate(async () => await proj.locator(".gm-proj").count() === 1, 12000), "📽️ projetor mostra a mesa grande ao vivo");
  let compras = 0, lados = 0, jogadas = 0, viuSoEncaixe = false;
  for (let q = 0; q < 120; q++) { g = await grupo(); if (g.fim) break; const p = pgDe(g.vez), v = g.v; await ate(async () => await p.locator(".gm-p, .gm-compra, .gm-passa").first().isVisible(), 4000);
    if (!viuSoEncaixe && g.mesa.length) { const ts = await p.locator(".gm-p").evaluateAll(l => l.map(x => [x.dataset.t, x.disabled])); viuSoEncaixe = ts.every(([t, d]) => d === !t.split("-").map(Number).some(n => n === g.pontas[0] || n === g.pontas[1])); }
    if (await p.locator(".gm-p.pode").count()) { await p.locator(".gm-p.pode").first().click(); await espera(150); if (await p.locator(".gm-lado").count()) { lados++; await p.locator(".gm-lado").first().click(); } jogadas++; }
    else if (await p.locator(".gm-compra").count()) { await p.locator(".gm-compra").click(); compras++; } else if (await p.locator(".gm-passa").count()) await p.locator(".gm-passa").click();
    await ate(async () => { const y = await grupo(); return y.fim || y.v > v; }, 6000);
    if (jogadas === 4) { await espera(600); await pgDe((await grupo()).vez).screenshot({ path: DIR + "/grupo-jogo.png" }); await a1.screenshot({ path: DIR + "/grupo-jogo-cel.png" }); await proj.screenshot({ path: DIR + "/grupo-projetor.png" }); } }
  conf(viuSoEncaixe, "só as peças que encaixam nas pontas podem ser tocadas");
  conf(await a1.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o dominó cabe em 360 px");
  g = await grupo(); conf(!!g.fim && g.mesa.every((t, i) => !i || t.split("-")[0] === g.mesa[i - 1].split("-")[1]), `a partida vai até o fim (${g.fim && g.fim.mot}) e todas as peças da mesa encaixam (${jogadas} jogadas, ${compras} compras, ${lados} escolhas de lado)`);
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 3 veem o fim da partida");
  conf(await O.cabe(a1, ".pr-fim, .pr-fim-bts .btn") && !(await O.legivel(a1, ".pr-fim")).length, "👁️ 📱 o cartão do fim aparece inteiro no celular, com os botões à vista");
  const ven = g.fim.ven; conf(ven.length >= 1 && ven.every(id => g.fim.pts[id] === (ven.length > 1 ? 3 : 5)) && g.js.filter(id => !ven.includes(id)).every(id => g.fim.pts[id] === 2), "pontos: quem vence +5 (empate na frente +3 cada), quem jogou até o fim +2");
  await pgDe(ven[0]).screenshot({ path: DIR + "/grupo-fim.png" }); await espera(1500); await proj.screenshot({ path: DIR + "/grupo-projetor-fim.png" });
  conf(/Dominó/.test(await proj.locator(".pr-feed").innerText()), "📽️ o mural do projetor conta quem venceu");
  // sair no meio: 2 jogadores
  for (const p of [a0, a1]) await p.locator(".gm-denovo").click(); await a2.locator(".pr-outra").click();
  await ate(async () => ((await doc()).praca.gsala || {}).domino && (await doc()).praca.gsala.domino.length === 2); await a0.locator(".gm-comeca").click();
  conf(await ate(async () => { const y = await grupo(); return y && !y.fim && y.js.length === 2 && y.monte === 14; }), "🪑 Jogar de novo: mesa de 2, com 14 no monte");
  await ate(async () => await a1.locator(".pr-desistir").count() === 1); await a1.locator(".pr-desistir").click(); await a1.locator(".pr-desistir").click();
  conf(await ate(async () => /VOCÊ VENCEU/.test(await a0.locator(".pr-fim").innerText())), "🏳️ um sai no meio: o que ficou vence");
  g = await grupo(); conf(g.fim.pts[T.ALUNOS[1].id] === 0 && g.fim.pts[T.ALUNOS[0].id] === 5, "quem saiu fica sem pontos");
  // painel
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="domino"]').count() === 1 && await prof.locator('[data-pc="domCompra"]').count() === 2 && await prof.locator('[data-pc="gAuto"]').count() === 3, "painel: o Dominó liga e desliga, e tem compra do monte e começo automático (⭐ 45 s)");
  await prof.locator('[data-pc="domCompra"][data-v=\'"sem"\']').click(); conf(await ate(async () => (await doc()).praca.cfg.domCompra === "sem"), "painel: “sem compra” vale na hora");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: DIR + "/grupo-painel.png" });
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
