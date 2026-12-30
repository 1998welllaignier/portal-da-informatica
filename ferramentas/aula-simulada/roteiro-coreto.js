/* 🧪 Roteiro (10/12/2026): 🎲 Praça, Etapa 4 — o 🎪 Coreto (turma toda): 🧠 Quiz da turma e 🤖 Forca do robô. Painel = servidor; 5 alunos (o 2º no celular) e o projetor.
   Confere: a aba 🎪 Coreto com os 2 jogos, entrar na sala, contagem que aparece com 2 e começa sozinha, ▶️ Começar agora, o projetor chamando a turma,
   a pergunta igual em todas as telas, a resposta certa fora do documento dos alunos, a revelação (certa, quantos marcaram, explicação, placar), o fim com
   pontos, a forca com votação (a mais votada vale, o robô perde peça no erro), pontos iguais para a turma (cooperativo) e os controles do painel.
   As regras em si ficam em ferramentas/testar_coreto.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const O = require("./olho.js"); (async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", crConta: 20, crQuiz: "curto", crTempo: 15, crForca: "1" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3), await T.aluno(b, 4)]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 4);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const jogo = async j => Object.values((await doc()).grupos || {}).filter(g => g.jogo === j).sort((x, y) => y.em - x.em)[0];
  const pgDe = id => al[T.ALUNOS.findIndex(a => a.id === id)];
  for (const p of al) { await p.locator('.pr-aba[data-aba="coreto"]').click(); await espera(250); }
  conf(await al[0].locator('.pr-mesa[data-c="quizt"]').count() === 1 && await al[0].locator('.pr-mesa[data-c="forca"]').count() === 1 && !/está sendo montado/.test(await al[0].locator(".pr-corpo").innerText()), "🎪 a aba Coreto mostra o 🧠 Quiz da turma e a 🤖 Forca do robô");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await espera(1500);
  /* ---------- 🧠 quiz ---------- */
  for (const p of al.slice(0, 3)) { await p.locator('.pr-mesa[data-c="quizt"]').click(); await espera(200); await p.locator(".gm-sentar").click(); await espera(400); }
  conf(await ate(async () => ((await doc()).praca.gsala || {}).quizt && (await doc()).praca.gsala.quizt.length === 3), "3 alunos entram na sala do quiz");
  await al[3].locator('.pr-mesa[data-c="quizt"]').click(); conf(await ate(async () => await al[3].locator(".cr-conta").count() === 1 && /Começa em/.test(await al[3].locator(".cr-conta").innerText()), 6000), "com 2 ou mais, aparece a contagem para quem ainda não entrou");
  await espera(400); await al[3].screenshot({ path: DIR + "/coreto-sala.png" });
  conf(await ate(async () => /sala do Quiz da turma está aberta/i.test(await proj.locator(".pr-proj-mesas").innerText()), 8000), "📽️ o projetor chama a turma: “A sala do Quiz da turma está aberta!”");
  conf(!(await O.legivel(proj, ".cr-proj")).length, "👁️ o chamado do projetor dá para ler"); await proj.screenshot({ path: DIR + "/coreto-projetor-sala.png" });
  await al[3].locator(".gm-sentar").click(); await al[4].locator('.pr-mesa[data-c="quizt"]').click(); await espera(200); await al[4].locator(".gm-sentar").click();
  await ate(async () => (await doc()).praca.gsala.quizt.length === 5); await al[0].locator(".gm-comeca").click();
  conf(await ate(async () => { const g = await jogo("quizt"); return g && !g.fim && g.js.length === 5; }), "▶️ Começar agora: o quiz começa com os 5");
  let g = await jogo("quizt"); const sg = ((await segredo()).esc || {})[g.id] || {};
  conf(g.n === 5 && typeof (sg.certa || [])[0] === "number" && g.cert === -1 && !("certa" in g), "5 perguntas (painel); a resposta certa fica só no segredo do professor");
  await ate(async () => (await Promise.all(al.map(p => p.locator(".cr-op").count()))).every(n => n === 4));
  const perg = await Promise.all(al.map(p => p.locator(".cr-perg").innerText())); conf(perg.every(t => t === perg[0]), "a mesma pergunta aparece em todas as telas");
  await espera(600); conf(await O.cabe(proj, ".cr-proj .cr-op") && !(await O.legivel(proj, ".cr-proj")).length, "👁️ 📽️ a pergunta e as 4 alternativas cabem inteiras no projetor, e tudo dá para ler");
  await al[0].screenshot({ path: DIR + "/coreto-quiz.png" });
  let rodadas = 0, viuRevela = false;
  for (let q = 0; q < 12; q++) { g = await jogo("quizt"); if (g.fim) break; if (g.fase !== "perg") { await ate(async () => { const y = await jogo("quizt"); return y.fim || y.fase === "perg"; }, 10000); continue; }
    const i = g.i, certa = ((((await segredo()).esc || {})[g.id] || {}).certa || [])[i];
    for (const [k, p] of al.entries()) { const op = k < 3 ? certa : (certa + 1) % 4; await ate(async () => await p.locator(`.cr-op[data-a="${op}"]:not([disabled])`).count() === 1, 5000); await p.locator(`.cr-op[data-a="${op}"]`).click().catch(() => {}); if (k === 1 && q === 0) { await espera(500); await p.screenshot({ path: DIR + "/coreto-quiz-cel.png" }); } }
    if (await ate(async () => (await jogo("quizt")).fase === "ver", 6000)) { rodadas++;
      if (!viuRevela) { await ate(async () => await al[3].locator(".cr-ver").count() === 1); viuRevela = /Não foi desta vez/.test(await al[3].locator(".cr-ver").innerText()) && /Você acertou/.test(await al[0].locator(".cr-ver").innerText());
        await al[0].screenshot({ path: DIR + "/coreto-quiz-resposta.png" }); await espera(400); await proj.screenshot({ path: DIR + "/coreto-projetor-quiz.png" }); } }
    await ate(async () => { const y = await jogo("quizt"); return y.fim || (y.fase === "perg" && y.i > i); }, 12000); }
  conf(viuRevela, "na revelação: quem acertou vê “+1 ⭐” e quem errou vê “Não foi desta vez”, com a explicação");
  g = await jogo("quizt"); conf(!!g.fim && rodadas === 5, `o quiz vai até o fim (${rodadas} perguntas)`);
  const ven = g.fim.ven; conf(ven.length === 3 && ven.every(id => g.fim.pts[id] === 3) && g.js.filter(id => !ven.includes(id)).every(id => g.fim.pts[id] === 2), "fim: os 3 que acertaram tudo empatam no 1º (+3 cada) e os outros jogaram até o fim (+2)");
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 5 veem o fim do quiz");
  await al[0].screenshot({ path: DIR + "/coreto-quiz-fim.png" });
  conf(await ate(async () => /Quiz da turma/.test(await proj.locator(".pr-feed").innerText())), "📽️ o mural do projetor conta quem foi o 1º do quiz");
  for (const p of al) await p.locator(".pr-outra").click();
  /* ---------- 🤖 forca (começa sozinha pela contagem) ---------- */
  for (const p of al.slice(0, 4)) { await p.locator('.pr-mesa[data-c="forca"]').click(); await espera(200); await p.locator(".gm-sentar").click(); await espera(300); }
  conf(await ate(async () => { const y = await jogo("forca"); return y && !y.fim && y.js.length === 4; }, 30000), "🤖 forca: com 4 na sala, a contagem de 20 s acaba e o jogo começa sozinho");
  g = await jogo("forca"); const w = (((await segredo()).esc || {})[g.id] || {}).w || "";
  conf(w && !JSON.stringify(await doc()).includes('"' + w + '"') && g.mask === "_".repeat(w.length), "a palavra fica no segredo do professor; a turma vê os tracinhos e a dica");
  const ordem = "AEOIRSNTCDMLUPGHBFVXZJQKWY".split(""); let erros = 0, votos = 0, fotoErro = false;
  await ate(async () => (await Promise.all(al.slice(0, 4).map(p => p.locator(".fc-t").count()))).every(n => n === 26));
  await al[0].screenshot({ path: DIR + "/coreto-forca.png" });
  for (let q = 0; q < 30; q++) { g = await jogo("forca"); if (g.fim) break; if (g.fase !== "voto") { await ate(async () => { const y = await jogo("forca"); return y.fim || y.fase === "voto"; }, 8000); continue; }
    const l = ordem.find(x => !g.tent.includes(x)), r = g.tent.length;
    for (const p of al.slice(0, 4)) { await ate(async () => await p.locator(`.fc-t[data-l="${l}"]:not([disabled])`).count() === 1, 5000); await p.locator(`.fc-t[data-l="${l}"]`).click().catch(() => {}); votos++; }
    await ate(async () => { const y = await jogo("forca"); return y.fim || y.tent.length > r; }, 8000); const y = await jogo("forca");
    if (y.ult && !y.ult.ok && !fotoErro) { fotoErro = true; await espera(900); await al[2].screenshot({ path: DIR + "/coreto-forca-erro.png" }); await proj.screenshot({ path: DIR + "/coreto-projetor-forca.png" }); }
    if (y.ult && !y.ult.ok) erros++; }
  g = await jogo("forca"); conf(!!g.fim && votos >= 8, `a forca vai até o fim (${votos} votos, ${erros} letras erradas, robô ${g.salvos ? "salvo 🎉" : "desmontou"})`);
  conf(g.erros === Math.min(erros, 6) || g.salvos === 1, "cada letra errada tirou uma peça do robô");
  const pts = Object.values(g.fim.pts); conf(pts.length === 4 && pts.every(v => v === pts[0]) && pts[0] === (g.salvos ? 5 : 2), "cooperativo: a turma toda ganha os mesmos pontos");
  conf(await ate(async () => (await Promise.all(al.slice(0, 4).map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 4 veem o fim da forca");
  await al[0].screenshot({ path: DIR + "/coreto-forca-fim.png" });
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o coreto cabe em 360 px");
  /* ---------- painel ---------- */
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="quizt"]').count() === 1 && await prof.locator('[data-pj="forca"]').count() === 1 && await prof.locator('[data-pc="crConta"]').count() === 3 && await prof.locator('[data-pc="crQuiz"]').count() === 3 && await prof.locator('[data-pc="crTempo"]').count() === 3 && await prof.locator('[data-pc="crForca"]').count() === 3 && await prof.locator('[data-pc="crVoto"]').count() === 3, "painel: os 2 jogos ligam e desligam; contagem, perguntas, tempo, palavras e votação");
  { const l = await O.legivel(prof, ".es-pc-varias"); conf(!l.length, "👁️ painel: as salas abertas dão para ler, todas " + l.join(" · ")); }
  await prof.locator('[data-pj="quizt"]').click(); conf(await ate(async () => (await doc()).praca.cfg.jogos.quizt === false), "painel: desligar o quiz vale na hora");
  if (await al[4].locator(".pr-outra").count()) await al[4].locator(".pr-outra").click();
  conf(await ate(async () => await al[4].locator('.pr-mesa[data-c="quizt"]').count() === 0, 6000), "o quiz some da tela do aluno");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: DIR + "/coreto-painel.png" });
  const erros2 = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros2.length, "sem erros de JavaScript " + JSON.stringify(erros2).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
