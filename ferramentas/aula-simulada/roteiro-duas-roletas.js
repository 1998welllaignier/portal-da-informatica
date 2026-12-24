/* 🧪 Roteiro (07/12/2026): 🎡 duas roletas (a das Ferramentas serve para qualquer coisa; a da leitura, só para a leitura) e
   🔁 P39: os botões repetidos escondidos, que voltam pelo ⚙️ do 📊 Status. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}, hj = T.hoje(), esp = ms => new Promise(r => setTimeout(r, ms));
  // Ana já leu hoje; nos avatares da turma simulada, Bruno e Davi são meninos. O duelo está LIGADO: a roleta de fora não pode usar
  await T.semear({ "config/roleta_9A": { dia: hj, ja: ["sim1"] }, "config/geral": { modoAula: true, salaEspera: true, duelo: { liga: true } } });
  const pr = await T.professor(b, "#/painel/aula/9A"); const al = [await T.aluno(b, 0), await T.aluno(b, 1), await T.aluno(b, 2)]; await esp(4000); await T.fecharJanelas(pr);
  // sala de espera: um botão só
  C.salaUmBotao = await pr.locator(".es-aovivo").count() === 1 && /Abrir a Aula ao vivo/.test(await pr.locator(".es-aovivo").innerText());
  await pr.locator(".es-prof").screenshot({ path: "/tmp/dr-sala.png" });
  C.quadroNome = await pr.locator('.pp-mesa:not([hidden]) [data-ms="quadro"], .pp-cx-b:visible:has-text("Quadro para a turma")').first().count() === 1; C.linkSoNaAulaAoVivo = !(await pr.locator(".pp-cx-b", { hasText: "Vídeo do YouTube" }).isVisible());
  const girar = async () => { await pr.locator(".rl-girar").click(); await esp(3000); R.girando = await al[0].locator(".rol-aluno").innerText().catch(() => ""); await esp(5500); };
  await pr.locator('.pp-mesa:not([hidden]) [data-ms="roleta"], .pp-cx-b:visible:has-text("Roleta")').first().click(); await pr.waitForSelector(".rl-girar");
  const cx0 = await pr.locator(".rl-caixa").innerText(); R.caixa = cx0.replace(/\s+/g, " ").slice(0, 200);
  C.semFraseDeLeitura = !/leitura|ler|leram|Duelo/i.test(cx0); C.umaRoletaSo = /Girar a roleta/.test(await pr.locator(".rl-girar").innerText()); C.quemLeuPodeSair = /de 3 online/.test(cx0) && /Na roleta: 3/.test(cx0);
  await girar(); await pr.screenshot({ path: "/tmp/dr-prof.png" }); await al[0].screenshot({ path: "/tmp/dr-aluno.png" });
  const d1 = (await T.loja())["config/roleta_9A"], nome1 = await pr.locator(".rl-nome h1").innerText(), sup = await pr.locator(".rl-nome .rl-sup").innerText(); R.sorteio = [sup, nome1, d1];
  const fem = /^(Ana|Carla)/.test(nome1); C.textoProf = sup.includes(fem ? "A escolhida foi" : "O escolhido foi");
  const tx = await Promise.all(al.map(a => a.locator(".rol-aluno").innerText().catch(() => ""))); R.alunos = tx.map(x => x.replace(/\s+/g, " "));
  C.textoAlunos = tx.every(x => x.includes(nome1) && (fem ? /escolhida foi/ : /escolhido foi/).test(x) && !/ler/i.test(x)); C.sorteadoSabe = tx.filter(x => /É VOCÊ/.test(x)).length === 1;
  C.listasSeparadas = d1.jaGeral.length === 1 && JSON.stringify(d1.ja) === '["sim1"]';
  // sorteia outros dois: ninguém repete
  for (let i = 0; i < 2; i++) { await pr.locator(".rl-de-novo").click(); await pr.waitForSelector(".rl-girar"); await girar(); }
  const d2 = (await T.loja())["config/roleta_9A"]; C.ninguemRepete = new Set(d2.jaGeral).size === 3; await pr.locator(".rl-volta").click();
  // 🎤 Aula ao vivo aberta: a da leitura continua igual e não sabe dos sorteios de fora
  await pr.locator('.pp-mesa:not([hidden]) [data-ms="palco"], .es-aovivo:visible').first().click(); await esp(3500); C.linkNaAulaAoVivo = await pr.locator(".pc-b", { hasText: "colar link do YouTube" }).count() === 1; await pr.locator(".pc-b", { hasText: "Começar pela leitura" }).first().click(); await esp(3000);
  await pr.locator(".pc-b", { hasText: "Sortear quem lê" }).first().click(); await pr.waitForSelector(".rl-girar");
  const cx1 = await pr.locator(".rl-caixa").innerText(); R.leitura = cx1.replace(/\s+/g, " ").slice(-200); C.leituraIgual = /Roleta da leitura/.test(cx1) && /Na roleta: 2 de 3/.test(cx1) && /já leram hoje: Ana/.test(cx1); C.dueloSoNaLeitura = /roletas/.test(await pr.locator(".rl-girar").innerText());
  await pr.locator(".rl-x").click();
  // ⬇ Ir ao painel: a 🎡 das Ferramentas funciona com a Aula ao vivo aberta
  await pr.locator(".pc-b", { hasText: "Ir ao painel" }).first().click(); await esp(800); await pr.locator('.pp-mesa:not([hidden]) [data-ms="roleta"], .pp-cx-b:visible:has-text("Roleta")').first().click(); await esp(2500);
  C.funcionaComAulaAberta = await pr.locator(".rl-girar").count() === 1 && !/leitura/i.test(await pr.locator(".rl-caixa").innerText());
  await girar(); C.apareceDuranteALeitura = (await al[1].locator(".rol-aluno").innerText().catch(() => "")).includes(await pr.locator(".rl-nome h1").innerText()); await al[1].screenshot({ path: "/tmp/dr-aluno-leitura.png" }); await pr.locator(".rl-volta").click();
  C.leituraContinua = (((await T.loja())["config/palco_9A"] || {}).momento) === "leitura";
  // 🔴 Ao vivo e 🏆 placar sem os repetidos; a barra continua com os dois
  const p2 = await T.professor(b, "#/painel/turma/9A"); await p2.locator("#pp-vivo").click(); await esp(2500);
  C.aoVivoLimpo = !(await p2.locator("#pv-placar").isVisible()) && !(await p2.locator("#pv-fim").isVisible()); C.barraTem = await p2.locator("#pp-placar").count() === 1 && await p2.locator("#pp-fim").count() === 1; await T.fecharJanelas(p2);
  // ⚙️ do 📊 Status: volta tudo
  await p2.locator('[data-st="ajustes"], .pp-status button[title*="Ajust"], .pp-status button:has-text("⚙️")').first().click(); await esp(600); C.controlePadraoDesligado = !(await p2.locator("#st-rep").isChecked()); await p2.locator("#st-rep").check(); await p2.locator('.pp-st-dlg button[value="ok"]').click(); await esp(1200);
  await p2.locator("#pp-vivo").click(); await esp(2500); C.voltaAoVivo = await p2.locator("#pv-placar").isVisible() && await p2.locator("#pv-fim").isVisible(); await p2.close();
  const p5 = await T.professor(b, "#/painel/aula/9A"); await p5.waitForSelector('.es-aovivo[data-m="video"]', { timeout: 15000 }).catch(() => {}); R.sala = [await p5.locator(".es-aovivo").allInnerTexts(), (await p5.locator(".es-prof").innerText().catch(() => "sem quadro")).slice(0, 200)]; C.voltaSala = R.sala[0].length === 2; C.voltaLink = await p5.locator(".pp-cx-b", { hasText: "Vídeo do YouTube" }).isVisible();
  const p4 = await T.professor(b, "#/painel/placar/9A"); await esp(2500); C.voltaPlacar = await p4.locator("#pl-roleta").isVisible(); await p4.close();   // por último: depois do horário, o placar finaliza a aula sozinho
  await p5.evaluate(() => window.PORTAL.nuvem.db().collection("config").doc("geral").set({ statusAula: { repetidos: false } }, { merge: true })); await esp(500);
  const p3 = await T.professor(b, "#/painel/placar/9A"); await esp(2500); C.placarSemRoleta = !(await p3.locator("#pl-roleta").isVisible()); C.placarTemFinalizar = await p3.locator("#pl-fim").isVisible(); await p3.close();
  console.log(R); console.log("CONFERE", C); console.log("erros", pr.erros, p5.erros, ...al.map(a => a.erros)); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
