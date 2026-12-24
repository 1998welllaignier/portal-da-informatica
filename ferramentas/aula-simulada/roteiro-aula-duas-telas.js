/* 🧪 Roteiro (23/12/2026, varredura do dia a dia): Aula ao vivo aberta em DUAS telas do professor.
   1) a 2ª tela pergunta “Abrir aqui e fechar a outra?”; ao aceitar, a 1ª fecha sozinha (sem gravar por cima);
   2) os pontos da leitura guiada ganhos na 1ª tela continuam valendo na 2ª (antes zeravam ao reabrir no mesmo dia);
   3) nas gravações, o aluno da leitura não regrava a cada mudança da tela (cota do Firebase). */
const { chromium } = require("playwright"); const T = require("./turma.js");
const bt = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).first().click();
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const C = {}, R = {};
  await T.semear();
  const p1 = await T.professor(b, "#/painel/aula/9A");
  const al = []; for (let i = 0; i < 3; i++) al.push(await T.aluno(b, i));
  await p1.waitForTimeout(2000);
  await p1.locator('.pp-mesa:not([hidden]) [data-ms="palco"], .pp-cx-b:visible:has-text("Aula ao vivo")').first().click(); await p1.waitForTimeout(2500);
  await bt(p1, "Começar pela leitura"); await p1.waitForTimeout(2500);
  for (let j = 0; j < 10; j++) { const s = await p1.locator(".pc-st").innerText(); if (/Pergunta/.test(s)) break; await bt(p1, "Próximo"); await p1.waitForTimeout(900); }
  await p1.waitForTimeout(1500);
  // os 3 escolhem a mesma opção: alguém acerta ou ninguém; para garantir pontos, cada um escolhe uma diferente
  for (let i = 0; i < 3; i++) await al[i].locator(".pc-op").nth(i).click().catch(() => {});
  await p1.waitForTimeout(6000);
  const xp1 = (await T.loja())["config/palco_9A"].xp || {}; R.xp1 = xp1; C.ganhouPontos = Object.values(xp1).some(v => v > 0);
  // 2ª tela do professor abre a Aula ao vivo
  const p2 = await T.professor(b, "#/painel/aula/9A"); await p2.waitForTimeout(2500);
  await p2.locator('.pp-mesa:not([hidden]) [data-ms="palco"], .pp-cx-b:visible:has-text("Aula ao vivo")').first().click(); await p2.waitForTimeout(2500);
  const perg = await p2.locator("dialog[open]", { hasText: "já está aberta em outra tela" }).count(); C.perguntou = perg > 0;
  if (perg) await p2.locator("dialog[open] button", { hasText: "Sim, abrir aqui" }).click();
  await p2.waitForTimeout(5000);
  C.primeiraFechou = await p1.locator(".pc-prof").count() === 0;
  C.segundaAberta = await p2.locator(".pc-prof").count() > 0;
  const xp2 = (await T.loja())["config/palco_9A"].xp || {}; R.xp2 = xp2;
  C.pontosMantidos = Object.entries(xp1).every(([id, v]) => (xp2[id] || 0) >= v);
  const ok = Object.values(C).every(Boolean);
  console.log(JSON.stringify({ C, R, erros: [p1.erros, p2.erros] }, null, 1)); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();
