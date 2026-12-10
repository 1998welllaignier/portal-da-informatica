/* 🧪 Roteiro (09/12/2026): 🎲 Praça, Etapa 3, parte 2 — 🔐 Mensagem secreta e ❓ Quiz da dupla (cooperativos). Painel = servidor; 2 alunos (o 2º no celular, 360 px) e o projetor.
   Confere: escolher e cifrar a mensagem letra por letra, palavra original só no segredo do professor, 🤖 robô mostrando na régua, decifrar, cifra errada explicada,
   papéis que trocam, fim cooperativo com os mesmos pontos para os dois; no quiz, resposta em segredo até o colega responder, estrelas do time, explicação,
   missão cumprida contando vitória para os dois, mural e projetor. As regras em si ficam em ferramentas/testar_mesas_coop.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", cesar = (w, n) => w.split("").map(c => AB[(AB.indexOf(c) + n + 26) % 26]).join("");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", coopQuiz: "facil" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 360, height: 740 }), al = [a0, a1]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await a0.locator(".pr-cl").count() === 1);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const mesa = async j => Object.values((await doc()).partidas || {}).filter(m => m.jogo === j).sort((x, y) => y.em - x.em)[0];
  const pgDe = id => id === T.ALUNOS[0].id ? a0 : a1, cabe = async p => p.evaluate(() => { const t = document.querySelector(".pr-tab-mesa").getBoundingClientRect(); return t.left >= 0 && t.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; });
  const sentar = async (j, sel) => { for (const p of al) { await p.locator(`.pr-mesa[data-m="${j}"]`).click(); await p.locator(".pr-sentar").click(); await espera(1500); } return ate(async () => await a0.locator(sel).count() >= 1 && await a1.locator(sel).count() >= 1); };
  const voltar = async () => { for (const p of al) { const o = p.locator(".pr-outra"); if (await o.count()) await o.click(); } await espera(600); };
  await a0.locator('.pr-chip[data-f="juntos"]').click(); await espera(300);
  conf(await a0.locator(".pr-mesa").count() === 4 && /juntos/i.test(await a0.locator(".pr-grade").innerText()), "filtro 🤝 Juntos: as 4 mesas cooperativas, com o selo “juntos”");
  await a0.locator('.pr-mesa[data-m="cifra"]').click(); await espera(300);
  conf(/mesmo lado/.test(await a0.locator(".pr-regras").innerText()) && /todas as mensagens chegaram certas/.test(await a0.locator(".pr-regras").innerText()), "a mesa explica os pontos do time e a missão");
  await a0.screenshot({ path: DIR + "/coop-praca.png" }); await a0.locator('.pr-chip[data-f="todos"]').click();

  // 🔐 MENSAGEM SECRETA
  conf(await sentar("cifra", ".cf"), "🔐 os dois sentam na Mensagem secreta");
  const rodada = async (errar) => { let m = await mesa("cifra"); const r0 = m.r, rem = pgDe(m.rem), dest = pgDe(m.dest);
    await ate(async () => await rem.locator(".cf-op").count() === 3); const w = await rem.locator(".cf-op").first().getAttribute("data-w"); await rem.locator(".cf-op").first().click(); await espera(200);
    const c = cesar(w, m.ch + (errar ? 1 : 0)); for (const l of c) { await rem.locator(`.cf-l[data-l="${l}"]`).click(); await espera(60); }
    if (r0 === 1) { await rem.screenshot({ path: DIR + "/coop-cifra-cifrar.png" }); await dest.screenshot({ path: DIR + "/coop-cifra-espera.png" }); }
    await rem.locator(".cf-envia").click(); await ate(async () => (await mesa("cifra")).fase === "decifrar"); m = await mesa("cifra");
    if (r0 === 1) { const sg = ((await segredo()).esc || {})[m.id] || {}; conf(sg.orig === w && !JSON.stringify(m).includes('"' + w + '"') && m.cif === c, "a palavra original fica só no segredo do professor; o colega recebe só a cifrada"); }
    await ate(async () => await dest.locator(".cf-l:not(:disabled)").count() === 26);
    if (r0 === 1) { await dest.locator(".cf-robo").click(); conf(await ate(async () => await dest.locator('.cf-l[data-rb="fim"]').count() === 1, 4000) && await dest.locator('.cf-l[data-rb="fim"]').getAttribute("data-l") === cesar(c[0], -m.ch) && /Agora toque/.test(await dest.locator(".cf-rob").innerText()), "🤖 o robô anda na régua e mostra a letra certa (sem escrever por você)");
      await dest.screenshot({ path: DIR + "/coop-cifra-robo.png" }); }
    for (const l of cesar(c, -m.ch)) { await dest.locator(`.cf-l[data-l="${l}"]`).click(); await espera(60); } await dest.locator(".cf-envia").click();
    await ate(async () => (await mesa("cifra")).fase === "ver"); await ate(async () => await a0.locator(".cf-ver").count() && await a1.locator(".cf-ver").count()); return { w, c, rem, dest }; };
  let x = await rodada(false); let m = await mesa("cifra");
  conf(m.ok === 1 && await a0.locator(".cf-ver.ok").count() === 1 && /chegou certinha/.test(await a1.locator(".cf-ver").innerText()), "decifrou certo: os dois veem a viagem da mensagem e +1 para o time");
  await a0.screenshot({ path: DIR + "/coop-cifra-ok.png" }); await a1.screenshot({ path: DIR + "/coop-cifra-ok-cel.png" }); conf(await cabe(a1), "📱 a mensagem secreta cabe em 360 px");
  const rem1 = m.rem; await ate(async () => (await mesa("cifra")).r === 2, 9000); m = await mesa("cifra"); conf(m.rem !== rem1 && m.vez === m.rem, "depois de 6 s, os papéis trocam (quem decifrou agora cifra)");
  x = await rodada(true); conf(/cifra saiu com um erro/.test(await a0.locator(".cf-ver").innerText()), "cifra errada: a tela mostra em qual letra foi o erro"); await a1.screenshot({ path: DIR + "/coop-cifra-erro-cel.png" });
  await ate(async () => (await mesa("cifra")).r === 3, 9000); await rodada(false); await ate(async () => (await mesa("cifra")).r === 4, 9000); await rodada(false);
  conf(await ate(async () => await a0.locator(".pr-fim").count() && await a1.locator(".pr-fim").count(), 10000), "4 mensagens: a partida acaba");
  m = await mesa("cifra"); conf(m.fim.coop && m.fim.nivel === 1 && m.fim.pts[m.a] === 3 && m.fim.pts[m.b] === 3 && /3 de 4/.test(await a0.locator(".pr-fim").innerText()) && /metade/i.test(await a0.locator(".pr-fim").innerText()), "3 de 4 certas: chegaram à metade, +3 para cada um");
  await a0.screenshot({ path: DIR + "/coop-cifra-fim.png" });
  conf(/decifraram 3 de 4/.test(await a0.locator(".pr-fim").innerText() + JSON.stringify((await doc()).eventos.filter(e => e.ac === "pfim").pop())), "o mural recebe a linha do time (decifraram 3 de 4)");
  const ant = m.id; for (const pg of al) await pg.locator(".pr-rev").click();
  conf(await ate(async () => { const y = await mesa("cifra"); return y.id !== ant && !y.fim && y.fase === "cifrar" && y.vez === y.rem && y.rem === y.a; }) && await ate(async () => await pgDe((await mesa("cifra")).rem).locator(".cf-op").count() === 3), "🔁 revanche: começa quem não começou, e é ele quem cifra");
  await ate(async () => await a1.locator(".pr-desistir").count() === 1); await a1.locator(".pr-desistir").click(); await a1.locator(".pr-desistir").click(); await ate(async () => await a0.locator(".pr-fim").count() === 1);
  await voltar();

  // ❓ QUIZ DA DUPLA
  conf(await sentar("quizdupla", ".qd"), "❓ os dois sentam no Quiz da dupla"); m = await mesa("quizdupla"); conf(m.N === 5, "o nível fácil do painel vale: 5 perguntas");
  const responde = async (p, certo) => { const y = await mesa("quizdupla"), k = y.ords[y.i].indexOf("0"), j = certo ? k : (k + 1) % 4; await p.locator(`.qd-alt[data-mv="${j}"]`).click(); };
  await responde(a0, true); await ate(async () => (await mesa("quizdupla")).feito[T.ALUNOS[0].id]);
  m = await mesa("quizdupla"); conf(!m.ult && /já respondeu/.test(await a1.locator(".qd-seg").innerText()) && /Esperando/.test(await a0.locator(".pr-faixa").innerText()), "a resposta fica em segredo: o colega só vê que ela já respondeu");
  await a1.screenshot({ path: DIR + "/coop-quiz-cel.png" }); conf(await cabe(a1), "📱 o quiz cabe em 360 px");
  await responde(a1, false); await ate(async () => (await mesa("quizdupla")).fase === "ver"); await ate(async () => await a0.locator(".qd-exp").count() === 1);
  conf(await a0.locator(".qd-alt.certa").count() === 1 && await a0.locator(".qd-alt.errada").count() === 1 && /Um de vocês acertou/.test(await a0.locator(".qd-exp").innerText()) && /💡/.test(await a0.locator(".qd-exp").innerText()), "revelação: a certa em verde, a errada em vermelho, 1 estrela e a explicação");
  await a0.screenshot({ path: DIR + "/coop-quiz-ver.png" });
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await ate(async () => await proj.locator(".cf-mini").count() === 1, 12000);
  conf(/🤝/.test(await proj.locator(".pr-proj-mesas").innerText()) && /pergunta/.test(await proj.locator(".pr-proj-mesas").innerText()), "📽️ projetor mostra a mesa do time (nomes com 🤝)"); await proj.screenshot({ path: DIR + "/coop-projetor.png" });
  for (let q = 1; q < 5; q++) { await ate(async () => (await mesa("quizdupla")).i === q && (await mesa("quizdupla")).fase === "resp", 10000); await ate(async () => await a0.locator(".qd-alt:not(:disabled)").count() === 4 && await a1.locator(".qd-alt:not(:disabled)").count() === 4);
    await responde(a0, true); await responde(a1, true); await ate(async () => (await mesa("quizdupla")).fase === "ver"); }
  conf(await ate(async () => await a0.locator(".pr-fim").count() && await a1.locator(".pr-fim").count(), 10000), "5 perguntas: a partida acaba");
  m = await mesa("quizdupla"); conf(m.est === 9 && m.fim.nivel === 2 && m.fim.pts[m.a] === 5 && m.fim.pts[m.b] === 5 && /MISSÃO CUMPRIDA/.test(await a1.locator(".pr-fim").innerText()) && /para cada um/.test(await a0.locator(".pr-pts").innerText()), "9 de 10 estrelas: missão cumprida, +5 para cada um");
  await a0.screenshot({ path: DIR + "/coop-quiz-fim.png" });
  await ate(async () => (await proj.locator(".pr-proj-vit li").count()) === 2, 8000); conf(await proj.locator(".pr-proj-vit li").count() === 2 && /fizeram 9 de 10 estrelas/.test(await proj.locator(".pr-feed").innerText()), "📽️ missão cumprida conta vitória para os dois, e o mural mostra o time");
  await proj.screenshot({ path: DIR + "/coop-projetor-fim.png" });
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
