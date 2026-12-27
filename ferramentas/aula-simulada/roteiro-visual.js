/* 🧪 Roteiro (17/12/2026): ✨ visual novo 🅳+ (css/visual.css, js/visual.js). Confere: o aluno abre com o visual novo (⭐ ligado),
   o professor desliga em ⚙️ Configurar › 🎨 Tema (config/tema.visual = false) e o aluno, ao recarregar, volta ao visual de antes;
   ligar de novo volta; a página inicial 8 bits continua com a letra de videogame; os botões coloridos do painel não mudam. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), R = {};
  await T.semear({ "config/tema": { modo: "nenhum" }, "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null });
  const al = await T.aluno(b, 0); await al.goto(T.BASE + "/#/apostila/informatica-9ano-4bim"); await al.waitForTimeout(3500);
  R.alunoLigado = await al.evaluate(() => document.documentElement.classList.contains("vn"));
  R.letra = await al.evaluate(() => getComputedStyle(document.body).fontFamily);
  // ✨ etapa 2: bento (próxima missão com anel, missões concluídas) e anel nos cartões, com os números reais
  await al.waitForTimeout(800);
  R.bento = await al.evaluate(() => { const b = document.querySelector(".bento"); return b ? { hoje: !!b.querySelector(".bt-hoje .anel"), tit: (b.querySelector(".bt-hoje b") || {}).textContent || "", feitas: (b.querySelector(".bt-feitas .num") || {}).textContent || "",
    aneis: document.querySelectorAll(".card-missao .anel-p").length, cards: document.querySelectorAll(".card-missao").length, jogos: !b.querySelector(".bt-jogos") && (() => { const j = document.querySelector("#cta-jogos"); return !j || j.getClientRects().length > 0; })() } : null; });
  await al.goto(T.BASE + "/#/missao/informatica-9ano-4bim/m3/comecar"); await al.waitForTimeout(3500);
  R.esperaAviso = await al.locator(".cx-balao").count() ? await al.locator(".trilho .tr-cab").isVisible() && !(await al.locator(".cx-bt").isVisible()) : true;   // 27/12/2026: com o aviso do dia aberto, continua a barrinha nova
  await al.locator(".cx-bl-ok").click().catch(() => {}); await al.waitForTimeout(600);
  R.pilula = await al.locator(".mis-nav > .pilula").count(); R.trilho = await al.locator(".trilho .tr-it").count(); R.cxVisivel = !(await al.locator(".cx-bt").isVisible()) && await al.locator(".trilho .tr-cab").isVisible();   // 🧰 21/12: a barrinha de vidro substitui a aba laranja
  await al.locator('.trilho .tr-it[data-k="calc"]').click().catch(() => {}); await al.waitForTimeout(800);
  R.trilhoAbreCaixa = await al.locator(".cx-abas, .cx").count() > 0;
  await al.goto(T.BASE + "/#/jogos"); await al.waitForTimeout(3500);
  R.sala = await al.evaluate(() => ({ hero: !!document.querySelector(".jg-hero h2"), abas: document.querySelectorAll(".jg-abas button").length, minis: document.querySelectorAll(".jg-card .jg-ic canvas").length,
    cards: document.querySelectorAll(".jg-card").length, rec: document.querySelectorAll(".jg-card .jg-rec2").length }));
  await al.locator('.jg-abas button[data-f="acao"]').click().catch(() => {}); await al.waitForTimeout(400);
  R.filtroAcao = await al.evaluate(() => [...document.querySelectorAll(".jg-card")].filter(c => !c.classList.contains("some")).every(c => c.classList.contains("acao")));
  const pr = await T.professor(b, "#/painel/importar"); await pr.waitForTimeout(1500);
  R.painelBento = await pr.evaluate(() => ({ box: !!document.querySelector(".pp-st-sinais.bento-p"), grande: document.querySelectorAll(".bento-p .pp-st-s.grande").length,
    textoIgual: [...document.querySelectorAll(".bento-p .pp-st-s")].some(x => /Dentro agora: \d+ de \d+/.test(x.textContent)) }));
  R.finalizarCor = await pr.evaluate(() => { const x = document.querySelector("#pp-fim"); return x ? getComputedStyle(x).backgroundColor : ""; });
  // ✨ etapa 3: aba de dentro em verde-água, janela com cantos de 24 px
  R.abaAtual = await pr.evaluate(() => { const a = document.querySelector(".pp-mis.atual"); return a ? getComputedStyle(a).backgroundImage : ""; });
  await pr.locator("#cfg-tema").click(); await pr.waitForTimeout(1500);
  R.janela = await pr.evaluate(() => { const d = document.querySelector("dialog.pp-dlg[open]"); return d ? getComputedStyle(d).borderTopLeftRadius : "sem janela"; });
  R.caixinha = await pr.locator("#tm-vn").count();
  await pr.locator("#tm-vn").uncheck(); await pr.waitForTimeout(1500);
  R.gravouDesligado = ((await T.loja())["config/tema"] || {}).visual === false && ((await T.loja())["config/tema"] || {}).modo === "nenhum";
  await al.reload(); await al.waitForTimeout(4000);
  R.alunoDesligado = await al.evaluate(() => !document.documentElement.classList.contains("vn"));
  await pr.locator("#tm-vn").check(); await pr.waitForTimeout(1500);
  await al.reload(); await al.waitForTimeout(4000);
  R.alunoLigadoDeNovo = await al.evaluate(() => document.documentElement.classList.contains("vn"));
  // ✨ etapa 4: a 📝 tela da prova no projetor continua escura (o fundo claro apagava o texto) e o cartaz usa a letra do portal
  await pr.goto(T.BASE + "/#/painel/provatela/9A"); await pr.waitForTimeout(3500); await T.fecharJanelas(pr);
  R.provaFundo = await pr.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const cz = await b.newPage(); await cz.goto(T.BASE + "/cartaz.html"); await cz.waitForTimeout(2000);
  R.cartaz = await cz.evaluate(async () => { await document.fonts.ready; return { letra: getComputedStyle(document.body).fontFamily, carregou: document.fonts.check('700 20px "Space Grotesk"') && [...document.fonts].some(f => f.family.replace(/"/g, "") === "Nunito" && f.status === "loaded") }; }); await cz.close();
  const ini = await T.pagina(b, "aluno"); await ini.goto(T.BASE + "/#/"); await ini.waitForTimeout(3000);
  R.inicio8bits = await ini.evaluate(() => { const h = document.querySelector(".inicio-jogo h1, .inicio-jogo h2"), f = [...document.querySelectorAll(".ij-fase")]; return h ? getComputedStyle(h).fontFamily + " | ultima=" + (f.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).pop() || {}).dataset?.k : "sem título"; });   // 🏠 21/12/2026: página inicial nova (jogo moderno), Agregados por último
  R.CONFERE = { alunoLigado: R.alunoLigado, letraNova: /Nunito/.test(R.letra), caixinhaNoTema: R.caixinha === 1, gravouDesligado: R.gravouDesligado,
    alunoDesligado: R.alunoDesligado, alunoLigadoDeNovo: R.alunoLigadoDeNovo, inicioNova: /Space Grotesk/.test(R.inicio8bits) && /ultima=★/.test(R.inicio8bits),
    finalizarVermelho: /rgb\((1[5-9]\d|2\d\d), ?\d{1,2}, ?\d{1,2}\)/.test(R.finalizarCor) || R.finalizarCor === "",
    bentoProximaMissao: !!(R.bento && R.bento.hoje && /Miss/.test(R.bento.tit) && /^\d+de \d+$/.test(R.bento.feitas.replace(/\s+/g, " ").replace(" de", "de")) && R.bento.aneis === R.bento.cards && R.bento.jogos),
    pilulaNaTrilha: R.pilula === 1, barrinhaFerramentas: R.trilho >= 3 && R.trilhoAbreCaixa && R.esperaAviso && R.cxVisivel,
    salaDeJogos: R.sala.hero && R.sala.abas === 3 && R.sala.minis >= 1 && R.sala.rec === R.sala.cards && R.filtroAcao,
    provaNoProjetorEscura: R.provaFundo === "rgb(11, 20, 55)", cartazLetraDoPortal: /^"?Nunito/.test(R.cartaz.letra) && R.cartaz.carregou,
    abaVerdeAgua: /gradient/.test(R.abaAtual), janelaRedonda: R.janela === "24px",
    painelCartoesSemMudarTexto: R.painelBento.box && R.painelBento.grande === 1 && R.painelBento.textoIgual,
    semErroJs: !al.erros.length && !pr.erros.length && !ini.erros.length };
  console.log(R); console.log("erros", al.erros, pr.erros, ini.erros); await b.close(); })();
