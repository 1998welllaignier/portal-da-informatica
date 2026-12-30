/* 🧪 Roteiro (10/12/2026): 🎪 Coreto — o 🛑 Stop. Painel = servidor; 4 alunos (o 2º no celular) e o projetor.
   Confere: entrar na sala, a letra sorteada, digitar sem perder o que escreveu quando a tela se atualiza, o 🛑 STOP só acende com tudo certo,
   STOP para todo mundo, a conferência com 🙊 no palavrão e 0 na resposta com outra letra, o 👎 da turma anulando, os pontos (10 · 5 · 0),
   o projetor, o fim e os controles do painel. As regras em si ficam em ferramentas/testar_coreto.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const O = require("./olho.js"); (async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", crConta: 20, crStopR: 1, crStopT: 90, crStopC: 45 } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3)]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 3);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const jogo = async () => Object.values((await doc()).grupos || {}).filter(g => g.jogo === "stop").sort((x, y) => y.em - x.em)[0];
  for (const p of al) { await p.locator('.pr-aba[data-aba="coreto"]').click(); await espera(200); await p.locator('.pr-mesa[data-c="stop"]').click(); await espera(200); }
  conf(await al[0].locator('.pr-mesa[data-c="stop"]').count() === 1, "🎪 o Stop aparece no Coreto");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await espera(1000);
  for (const p of al) { await p.locator(".gm-sentar").click(); await espera(300); }
  await ate(async () => (await doc()).praca.gsala.stop.length === 4); await al[0].locator(".gm-comeca").click();
  conf(await ate(async () => { const g = await jogo(); return g && !g.fim && g.js.length === 4; }), "▶️ o Stop começa com os 4");
  conf(await ate(async () => (await jogo()).fase === "escrita", 8000), "a letra é sorteada e começa a escrita");
  let g = await jogo(); const L = g.letra, cats = g.cats;
  await ate(async () => await al[0].locator(".st-in:not([disabled])").count() === 5);
  conf((await Promise.all(al.map(p => p.locator(".st-letra").innerText()))).every(t => t.trim() === L), `a mesma letra (${L}) em todas as telas`);
  await proj.screenshot({ path: DIR + "/stop-projetor-letra.png" });
  // Ana preenche tudo; Bruno (celular) escreve devagar enquanto a tela recebe atualizações; Carla erra a letra e escreve palavrão; Davi copia a Ana numa categoria
  const ana = cats.map((c, i) => L + "ana" + "bcdef"[i]);
  for (const [i, t] of ana.entries()) await al[0].locator(`.st-in[data-i="${i}"]`).fill(t);
  for (const ch of (L + "rubo").split("")) { await al[1].locator('.st-in[data-i="0"]').type(ch); await espera(350); }
  await al[1].locator('.st-in[data-i="1"]').type(L + "bru"); await espera(2500);
  conf(await al[1].locator('.st-in[data-i="0"]').inputValue() === L + "rubo" && await al[1].locator('.st-in[data-i="1"]').inputValue() === L + "bru", "📱 digitando devagar: nada do que foi escrito se perde quando a tela se atualiza");
  await al[2].locator('.st-in[data-i="0"]').fill("Zebra"); await al[2].locator('.st-in[data-i="1"]').fill(L + " porra"); await al[2].locator('.st-in[data-i="2"]').fill(L + "carla");
  await al[3].locator('.st-in[data-i="0"]').fill(ana[0]); await al[3].locator('.st-in[data-i="1"]').fill(L + "davi");
  conf(await al[2].locator('.st-in.erro').count() === 1 && await al[2].locator(".st-stop").isDisabled(), "⚠️ palavra com outra letra fica marcada e o 🛑 STOP não acende");
  await espera(500); conf(!(await al[0].locator(".st-stop").isDisabled()), "com as 5 certas, o 🛑 STOP acende");
  await al[1].screenshot({ path: DIR + "/stop-escrita-cel.png" }); await al[0].screenshot({ path: DIR + "/stop-escrita.png" });
  const resp0 = JSON.stringify((((await segredo()).esc || {})[g.id] || {}).resp || {}); conf(!JSON.stringify(await doc()).includes(ana[1]) && resp0.includes(ana[1]), "as respostas vão para o segredo do professor (o documento da turma não tem)");
  await al[0].locator(".st-stop").click();
  conf(await ate(async () => (await jogo()).fase === "parando"), "🛑 STOP: todo mundo para");
  conf(await ate(async () => await al[3].locator(".st-parou").count() === 1 && await al[3].locator(".st-in:not([disabled])").count() === 0), "na tela dos colegas: “STOP de Ana!” e os campos travam");
  conf(await ate(async () => (await jogo()).fase === "conf", 8000), "vem a conferência");
  g = await jogo(); const t = g.cf;
  conf(t[cats[0]].find(x => x.id === T.ALUNOS[2].id).a === "letra" && t[cats[1]].find(x => x.id === T.ALUNOS[2].id).t === "🙊" && t[cats[0]].find(x => x.id === T.ALUNOS[1].id).t === L + "rubo", "conferência: outra letra vale 0, palavrão vira 🙊, e o que o celular escreveu chegou");
  await ate(async () => await al[1].locator("[data-x]").count() > 0); await al[0].screenshot({ path: DIR + "/stop-conferencia.png" }); conf(await O.cabe(proj, ".cr-proj, .cr-proj .st-cat"), "👁️ 📽️ a conferência do Stop cabe no projetor"); await proj.screenshot({ path: DIR + "/stop-projetor-conf.png" });
  // a turma anula a resposta da Carla na 3ª categoria
  const k = `${cats[2]}|${T.ALUNOS[2].id}`; for (const p of [al[0], al[1]]) await p.locator(`[data-x="${k}"]`).click();
  conf(await ate(async () => Object.keys(((await jogo()).ruim || {})[k] || {}).length === 2), "👎 dois colegas anulam uma resposta");
  for (const p of al) { if (await p.locator(".st-pronto").count()) await p.locator(".st-pronto").click(); }
  conf(await ate(async () => (await jogo()).fase === "res", 8000), "todos tocaram em ✅ Já conferi: os pontos saem na hora");
  g = await jogo(); const tb = g.cf, id = i => T.ALUNOS[i].id;
  conf(tb[cats[0]].find(x => x.id === id(0)).p === 5 && tb[cats[0]].find(x => x.id === id(3)).p === 5 && tb[cats[1]].find(x => x.id === id(0)).p === 10 && tb[cats[2]].find(x => x.id === id(2)).p === 0, "pontos: repetida 5, só você 10, anulada 0");
  await espera(600); await al[0].screenshot({ path: DIR + "/stop-pontos.png" });
  conf(await ate(async () => !!(await jogo()).fim, 15000), "1 rodada (painel): o Stop termina");
  g = await jogo(); conf(g.fim.ven.join() === id(0) && g.fim.pts[id(0)] === 5, "vence quem somou mais (+5)");
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 4 veem o fim");
  await al[0].screenshot({ path: DIR + "/stop-fim.png" });
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o Stop cabe em 360 px");
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="stop"]').count() === 1 && await prof.locator('[data-pc="crStopR"]').count() === 3 && await prof.locator('[data-pc="crStopT"]').count() === 3 && await prof.locator('[data-pc="crStopC"]').count() === 3, "painel: o Stop liga e desliga; rodadas, tempo de escrever e de conferir");
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
