/* 🧪 Roteiro (08/12/2026): ⏰ relógio do Windows errado (causa do P15). Três aulas com o servidor sempre na hora certa:
   A) o PC do professor 10 min adiantado · B) um PC de aluno 10 min adiantado · C) todos certos (nada muda, nenhum aviso).
   Confere: 👥 quem está dentro, 👀 acompanhando a leitura, 🎡 roleta girando na tela do aluno, 🎲 Praça e o aviso ⏰ com o controle. */
const { chromium } = require("playwright"); const T = require("./turma.js"); const MIN = 60000;
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}, esp = ms => new Promise(r => setTimeout(r, ms)); let erros = [];
  async function aula(k, prof, alunos) {
    await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { liga: true } } });
    T.desvio.lembrar = true; T.desvio.prof = prof; const pr = await T.professor(b, "#/painel/aula/9A"); const al = [];
    for (let i = 0; i < alunos.length; i++) { T.desvio.aluno = alunos[i]; al.push(await T.aluno(b, i)); } T.desvio.prof = T.desvio.aluno = 0;
    // o "estou aqui" real só vem do servidor: apaga a ajuda do "entrou hoje", que escondia o defeito
    await pr.evaluate(async n => { for (let i = 1; i <= n; i++) await window.PORTAL.nuvem.db().collection("progresso").doc("sim" + i + "_entrada").delete(); }, al.length);
    await esp(9000); await T.fecharJanelas(pr);
    const status = (await pr.locator(".pp-status").innerText() + " " + await pr.locator(".pp-mesa:not([hidden])").innerText().catch(() => "")).replace(/\s+/g, " "); R[k] = { status: status.slice(0, 700) };
    C[k + "_dentro"] = new RegExp("Dentro agora: " + al.length + " de").test(status);
    const errado = Math.abs(prof) >= 2 * MIN; C[k + "_aviso"] = /relógio deste computador está 10 min adiantado/.test(status) === errado;
    if (errado) { await pr.screenshot({ path: "/tmp/relogio-aviso.png" }); const h0 = await pr.evaluate(() => location.hash);
      await pr.locator(".pp-st-a", { hasText: "relógio" }).click(); await esp(500); C[k + "_avisoNaoSaiDaTela"] = await pr.evaluate(() => location.hash) === h0;
      await pr.locator('.pp-status [data-st="cfg"]').click(); await esp(500); C[k + "_controleLigado"] = await pr.locator("#st-rlg").isChecked(); await pr.locator("#st-rlg").uncheck();
      await pr.locator(".pp-st-dlg button[value=ok]").click(); await esp(1200); C[k + "_controleDesliga"] = !/relógio deste computador/.test(await pr.locator(".pp-status").innerText()); }
    // 🎲 Praça: o aluno precisa saber que o painel está levando os jogos
    const ult = al[al.length - 1]; await ult.locator(".c-praca").click(); await al[0].locator(".c-praca").click(); await esp(5000);
    await ult.locator('.pr-mesa[data-m="velha"]').click(); await esp(400); if (await ult.locator(".pr-tut").count()) await ult.locator(".pr-tut-pula").click();
    await ult.locator(".pr-cl", { hasText: "Ana" }).click().catch(() => {}); await ult.locator(".pr-chamar").click().catch(() => {}); await esp(4500);
    C[k + "_pracaConvite"] = await al[0].locator(".pr-convite").count() === 1; await al[0].locator('.pr-convite [data-r="sim"]').click().catch(() => {}); await esp(4000);
    const tp = await Promise.all([al[0], ult].map(p => p.locator(".pr-tempo").first().innerText().catch(() => ""))); R[k].tempoMesa = tp;
    C[k + "_pracaTempo"] = tp.every(x => { const n = +(x.match(/\d+/) || [99])[0]; return n > 0 && n <= 20; });
    // 🎡 roleta das Ferramentas: gira e para em todas as telas
    await pr.locator('.pp-mesa:not([hidden]) [data-ms="roleta"], .pp-cx-b:visible:has-text("Roleta")').first().click(); await esp(2500); R[k].roleta = (await pr.locator(".rl-caixa").innerText()).replace(/\s+/g, " ").slice(-90);
    C[k + "_roletaTemTodos"] = new RegExp("de " + al.length + " online").test(R[k].roleta);
    if (await pr.locator(".rl-girar").count()) { await pr.locator(".rl-girar").click(); await esp(1500);
      const ang = () => Promise.all(al.map(p => p.locator(".rol-aluno .rl-svg").evaluate(x => x.style.transform).catch(() => ""))); const a1 = await ang(); await esp(700); const a2 = await ang();
      C[k + "_roletaGiraNosAlunos"] = a1.every((x, i) => x && a2[i] && x !== a2[i]); await esp(6500);
      const nome = await pr.locator(".rl-nome h1").innerText(); C[k + "_roletaNome"] = (await Promise.all(al.map(p => p.locator(".rol-aluno").innerText().catch(() => "")))).every(x => x.includes(nome)); await pr.locator(".rl-volta").click(); } else await pr.locator(".rl-x").click();
    // 📖 leitura: todos "acompanhando"
    await pr.locator('.pp-mesa:not([hidden]) [data-ms="palco"], .es-aovivo:visible').first().click(); await esp(3500); await pr.locator(".pc-b", { hasText: "Começar pela leitura" }).first().click(); await esp(20000);
    if (!(await pr.locator(".pc-prof.pc-turma-aberta").count()) && await pr.locator(".pc-fab").isVisible()) { await pr.locator(".pc-fab").click(); await esp(2500); }
    const rel = await pr.locator(".pc-rel").textContent(); R[k].leitura = rel.replace(/\s+/g, " ").slice(0, 160);
    C[k + "_entraram"] = new RegExp("✅ ?" + al.length + " de").test(rel.replace(/\s+/g, " ")); C[k + "_acompanhando"] = new RegExp("👀 ?" + al.length + " acompanhando").test(rel.replace(/\s+/g, " "));
    R[k].dif = await Promise.all([pr, ...al].map(p => p.evaluate(() => window.PORTAL.relogio ? window.PORTAL.relogio.dif() : null)));
    erros = erros.concat(pr.erros, ...al.map(a => a.erros)); for (const p of [pr, ...al]) await p.context().close(); }
  const quais = (process.env.CASOS || "ABC");
  if (quais.includes("A")) await aula("A", 10 * MIN, [0, 0]);
  if (quais.includes("B")) await aula("B", 0, [0, 10 * MIN]);
  if (quais.includes("C")) await aula("C", 0, [0, 0]);
  console.log(JSON.stringify(R, null, 1)); console.log("CONFERE", C); console.log("erros", erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
