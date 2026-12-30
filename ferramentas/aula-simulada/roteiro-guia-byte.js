/* 🧪 Roteiro (10/12/2026): 🎲 Praça, Etapa 5 — o guia 🤖 Byte dos tutoriais (❓ Como joga).
   Confere: o Byte desenhado (não o emoji) com o balão de fala; um passo por vez (⭐ padrão) com 👇 no passo da vez,
   os próximos escondidos, ◀ Voltar e Próximo ▶, "Entendi" e o tempo só no último; ⏭ Pular sempre à mão; jogo de 4 passos
   (🎪 coreto) em 4 colunas; no celular, um passo só; os controles do painel 🤖 Guia do tutorial ("juntos" mostra tudo
   de uma vez e "sem" tira o Byte) chegando na tela do aluno. Prints em $PRINTS (ou /tmp): guia-*.png. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { liga: true } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 360, height: 740 }); await espera(3500);
  for (const p of [a0, a1]) await p.locator(".c-praca").click();
  await ate(async () => await a0.locator(".pr-mesa").count() > 5);
  // padrão: tutorial sozinho na 1ª vez, com o Byte e um passo por vez
  await a0.locator('.pr-mesa[data-m="velha"]').click(); await ate(async () => await a0.locator(".pr-tut").count() === 1, 4000);
  conf(await a0.locator(".pr-tut.pr-tut-passo").count() === 1, "⭐ padrão: o tutorial abre sozinho na 1ª vez, um passo por vez");
  conf(await a0.locator(".pr-guia-byte svg").count() === 2 && await a0.locator(".pr-guia-emo").count() === 0, "🤖 o guia é o Byte desenhado (2 quadros do andar), não o emoji");
  conf(/Eu sou o Byte/.test(await a0.locator(".pr-guia-fala").innerText()) && /3 passos/.test(await a0.locator(".pr-guia-fala").innerText()), "o balão do Byte se apresenta e diz quantos passos são");
  const estado = async p => p.$$eval(".pr-tut .pr-passo", xs => xs.map(x => x.classList.contains("vez") ? "V" : x.classList.contains("visto") ? "v" : "d").join(""));
  conf(await estado(a0) === "Vdd", "passo 1 aceso; os outros esperam escondidos (?)");
  conf(!(await a0.locator(".pr-tut-ok").isVisible()) && await a0.locator(".pr-tut-prox").isVisible() && !(await a0.locator(".pr-tut-ant").isVisible()) && await a0.locator(".pr-tut-pula").isVisible(), "no 1º passo: Próximo ▶ e ⏭ Pular (sem ◀ Voltar e sem Entendi)");
  await espera(700); await a0.screenshot({ path: DIR + "/guia-passo1.png" });
  await a0.locator(".pr-tut-prox").click(); await espera(300);
  conf(await estado(a0) === "vVd" && /Passo 2 de 3/.test(await a0.locator(".pr-guia-fala").innerText()), "Próximo ▶: passo 2 aceso, o 1 continua à vista e o Byte diz “Passo 2 de 3”");
  await a0.locator(".pr-tut-ant").click(); await espera(200); conf(await estado(a0) === "Vdd", "◀ Voltar volta ao passo 1");
  await a0.locator(".pr-tut-prox").click(); await a0.locator(".pr-tut-prox").click(); await espera(300);
  conf(await estado(a0) === "vvV" && await a0.locator(".pr-tut-ok").isVisible() && !(await a0.locator(".pr-tut-prox").isVisible()) && await a0.locator(".pr-tut-tempo").isVisible(), "último passo: aparecem o tempo da vez e “Entendi, bora jogar! ▶”");
  await espera(700); await a0.screenshot({ path: DIR + "/guia-passo3.png" });
  await a0.locator(".pr-tut-ok").click(); conf(await a0.locator(".pr-tut").count() === 0, "Entendi fecha o tutorial");
  await a0.locator('.pr-mesa[data-m="velha"]').click(); await espera(400); conf(await a0.locator(".pr-tut").count() === 0, "2ª vez na mesma mesa: não abre sozinho");
  await a0.locator(".pr-como").click(); conf(await a0.locator(".pr-tut").count() === 1, "❓ Como joga abre de novo"); await a0.locator(".pr-tut-pula").click();
  conf(await a0.locator(".pr-tut").count() === 0, "⏭ Pular fecha no meio");
  // 🎪 coreto: 4 passos em 4 colunas
  await a0.locator('.pr-aba[data-aba="coreto"]').click(); await espera(300); await a0.locator('.pr-mesa[data-c="stop"]').click();
  await ate(async () => await a0.locator(".pr-tut").count() === 1, 4000);
  const cols = await a0.$eval(".pr-tut .pr-passos", el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  conf(await a0.locator(".pr-tut .pr-passo").count() === 4 && cols === 4 && /4 passos/.test(await a0.locator(".pr-guia-fala").innerText()), `🛑 Stop (4 passos): 4 colunas e “São só 4 passos” (${cols} colunas)`);
  await a0.locator(".pr-tut-prox").click(); await espera(500); await a0.screenshot({ path: DIR + "/guia-coreto.png" }); await a0.locator(".pr-tut-x").click();
  // 📱 celular: só o passo da vez
  await a1.locator('.pr-mesa[data-m="lig4"]').click(); await ate(async () => await a1.locator(".pr-tut").count() === 1, 4000);
  const vis = await a1.$$eval(".pr-tut .pr-passo", xs => xs.filter(x => getComputedStyle(x).display !== "none").length);
  const larg = await a1.evaluate(() => { const t = document.querySelector(".pr-tut"); return t.scrollWidth <= t.clientWidth + 1; });
  conf(vis === 1 && larg, `📱 no celular (360 px), só o passo da vez aparece e nada passa da largura (${vis} visível)`);
  await espera(500); await a1.screenshot({ path: DIR + "/guia-celular.png" }); await a1.locator(".pr-tut-pula").click();
  // 🎛️ painel: 🤖 Guia do tutorial
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(500); await T.servidorTudo(prof);
  conf(/um passo por vez ⭐/.test(await prof.locator('[data-pc="tutGuia"][data-v=\'"passo"\']').innerText()) && await prof.locator('.es-pc-op.on[data-pc="tutGuia"]').count() === 1, "painel: gaveta 🎲 tem o 🤖 Guia do tutorial com ⭐ em “um passo por vez”");
  await prof.locator('[data-pc="tutGuia"][data-v=\'"juntos"\']').click();
  conf(await ate(async () => ((((await T.loja())["config/geral"] || {}).praca) || {}).tutGuia === "juntos"), "a escolha fica salva (config/geral.praca.tutGuia)");
  await espera(3000); await a0.locator('.pr-aba[data-aba="mesinhas"]').click(); await espera(300); await a0.locator('.pr-mesa[data-m="velha"]').click(); await espera(300); await a0.locator(".pr-como").click(); await espera(300);
  conf(await a0.locator(".pr-tut.pr-tut-juntos").count() === 1 && await a0.locator(".pr-guia-byte").count() === 1 && await a0.locator(".pr-tut-prox").count() === 0 && await a0.locator(".pr-tut-ok").isVisible() && await estado(a0) === "ddd", "“todos juntos”: o Byte e os 3 passos de uma vez, com Entendi");
  await a0.screenshot({ path: DIR + "/guia-juntos.png" }); await a0.locator(".pr-tut-x").click();
  await prof.locator('[data-pc="tutGuia"][data-v=\'"sem"\']').click(); await espera(3500); await a0.locator(".pr-como").click(); await espera(300);
  conf(await a0.locator(".pr-tut.pr-tut-sem").count() === 1 && await a0.locator(".pr-guia").count() === 0 && await a0.locator(".pr-tut .pr-passo").count() === 3, "“sem o guia”: só os passos, sem o Byte");
  await a0.locator(".pr-tut-x").click();
  const erros = [].concat(prof.erros || [], a0.erros || [], a1.erros || []); conf(!erros.length, "nenhum erro nas páginas " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? `\n❌ ${falhas} falha(s)` : "\n✅ tudo certo"); await b.close(); process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
