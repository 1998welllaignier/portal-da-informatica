/* 🧪 Roteiro (25/12/2026): 📣 os avisos da varredura (docs/VARREDURA-AVISOS.md), cada um uma vez, lido e confirmado.
   1) 1ª missão aberta: pontos + visto + placar num cartão só; não volta; em OUTRO computador também não volta (progresso/<aluno>_avisos)
   2) fim da aula: 10 min antes, "as tarefas fecham sozinhas"  3) Sala de jogos antes do Básico  4) Trilha na hora
   5) reposição em casa com prazo  6) tela cheia  7) liberado só para ele  8) o professor vê no relatório do aluno */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const MIN = 60000, AID = "informatica-9ano-4bim";
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje(), erros = [];
  const lerCx = async (pg, ms) => { await pg.waitForSelector("dialog.aviso-lido[open]", { timeout: ms || 9000 }).catch(() => {}); return (await pg.locator("dialog.aviso-lido[open]").allInnerTexts()).join(" ¶ "); };
  const okTudo = async pg => { for (let i = 0; i < 6 && await pg.locator("dialog.aviso-lido[open]").count(); i++) { await pg.locator("dialog.aviso-lido[open]").last().locator(".al-ok").click(); await pg.waitForTimeout(500); } };
  const abre = async (i, hash) => { const p = await T.aluno(b, i); await T.comAvisos(p); await p.goto(T.BASE + "/" + hash); await p.reload(); return p; };
  const aula = (iniMin, extra) => ({ "config/geral": { modoAula: true }, "config/hoje_9A": Object.assign({ dia: d, iniciadaDia: d, iniciadaEm: Date.now() - iniMin * MIN, espera: false, largadaEm: Date.now() - iniMin * MIN, aid: AID, mid: "m3", titulo: "Missão 3", travar: true }, extra || {}) });
  const A27 = "informatica-9ano-2027-1bim";   // 🌀 modelo em espiral: tem a regra do visto com 70%
  await T.semear(aula(5, { aid: A27, mid: "m1" }));
  const P2 = process.env.PARTE === "2"; let t = "";   // parte 2: roteiro-avisos-regras-2.js (rodam ao mesmo tempo)
  if (!P2) {
  // 1
  const p = await abre(0, `#/missao/${A27}/m1`); t = await lerCx(p);
  conf(/Como você ganha pontos/.test(t) && /visto/.test(t) && /70%/.test(t) && /placar da aula/.test(t), "1) pontos + visto (70%) + placar num cartão só");
  await p.screenshot({ path: "/tmp/aviso-regras.png" }); await okTudo(p); await p.reload(); await p.waitForTimeout(5000);
  conf(await p.locator("dialog.aviso-lido").count() === 0, "1) recarregou: não aparece de novo, e no começo da aula não fala do fim");
  const L = await T.loja(), lid = (L["progresso/sim1_avisos"] || {}).lidos || {}; conf(lid["regra-pontos-1"] && lid["regra-pontos-1"].t, "1) gravado com a hora e o título");
  const p1 = await abre(0, `#/missao/${A27}/m1`); await p1.waitForTimeout(6000); conf(await p1.locator("dialog.aviso-lido").count() === 0, "1) em outro computador também não repete"); erros.push(...p1.erros); await p1.close();
  // 3
  await p.goto(T.BASE + "/#/jogos"); t = await lerCx(p); conf(/Sala de jogos ainda está fechada/.test(t), "3) Sala de jogos antes do Básico: explica por quê"); await okTudo(p);
  // 8
  const pr = await T.professor(b, "#/painel/relatorio/sim1"); await pr.waitForTimeout(4000); const rt = await pr.locator(".rel-doc").innerText().catch(() => ""); conf(/Avisos que o aluno leu/.test(rt) && /Como você ganha pontos/.test(rt), "8) 📄 relatório do aluno: avisos que ele leu e confirmou"); erros.push(...pr.erros);
  // 4
  await T.semear({ "config/liberar_9A": { trilha: { sim1: true } } }); t = await lerCx(p, 12000); conf(/Trilha Passo a Passo/.test(t), "4) passou para a 👣 Trilha: aviso na hora"); await okTudo(p); erros.push(...p.erros); await p.close();
  } else {
  // 7
  await T.semear({ "config/liberar_9A": { trilha: {}, alunos: { sim2: Date.now() + 26 * 60 * MIN } } });
  const p2 = await abre(1, "#/apostilas"); t = await lerCx(p2, 40000); conf(/liberou tarefas para você/.test(t) && /até \d\d\/\d\d/.test(t), "7) liberado só para ele: diz até quando"); await okTudo(p2); erros.push(...p2.erros); await p2.close();
  // 2: a aula (75 min) começou há 68
  await T.semear(Object.assign({ "config/liberar_9A": { alunos: {} } }, aula(68))); const p3 = await abre(2, `#/missao/${AID}/m3`); await p3.waitForTimeout(3000); t = await lerCx(p3);
  conf(/A aula termina às \d\dh\d\d/.test(t) && /fecham sozinhas às \d\dh\d\d/.test(t), "2) perto do fim: avisa que as tarefas fecham sozinhas: " + (t.match(/A aula termina[^¶]*?salvo\./s) || [""])[0].replace(/\s+/g, " ")); await okTudo(p3); erros.push(...p3.erros); await p3.close();
  // 5
  await T.semear({ "config/hoje_9A": { dia: "2020-01-01", iniciadaDia: "" }, "config/liberar_9A": { repo: { sim4: { mids: ["m1", "m2"], ate: Date.now() + 3 * 24 * 60 * MIN } } } });
  const p4 = await abre(3, `#/apostila/${AID}`); t = await lerCx(p4); conf(/fazer de casa/.test(t) && /Missão 1, Missão 2/.test(t) && /até \d\d\/\d\d/.test(t), "5) reposição em casa: quais missões e até quando"); await okTudo(p4); erros.push(...p4.erros); await p4.close();
  // 6
  await T.semear(Object.assign({ "config/liberar_9A": { repo: {} }, "config/tela_9A": { cheia: true, dia: d, em: Date.now() } }, aula(5)));
  const p5 = await T.aluno(b, 4); await p5.addInitScript(() => { Object.defineProperty(screen, "height", { get: () => 2000 }); Object.defineProperty(screen, "width", { get: () => 3000 }); }); await T.comAvisos(p5); await p5.goto(T.BASE + "/#/apostilas"); await p5.reload(); await p5.waitForSelector(".tela-cheia-dlg[open]", { timeout: 9000 }).catch(() => {}); conf(/professor fica sabendo/.test(await p5.locator(".tela-cheia-dlg").innerText().catch(() => "")), "6) a janela da tela cheia diz que a saída é contada");
  await p5.locator("#tc-ok").click().catch(() => {}); t = await lerCx(p5); const cheia = await p5.evaluate(() => !!document.fullscreenElement); conf(!cheia || /tela cheia/.test(t), "6) entrou na tela cheia: aviso para confirmar (tela cheia no teste: " + cheia + ")");
  if (cheia) { await okTudo(p5); await p5.waitForTimeout(2500); conf(await p5.locator("dialog[open]").count() === 0, "6) confirmou: nada fica por cima"); } erros.push(...p5.erros); await p5.close();
  }
  conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300)); console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();
