/* 🧪 Roteiro (17/12/2026): ✨ visual novo 🅳+ (css/visual.css, js/visual.js). Confere: o aluno abre com o visual novo (⭐ ligado),
   o professor desliga em ⚙️ Configurar › 🎨 Tema (config/tema.visual = false) e o aluno, ao recarregar, volta ao visual de antes;
   ligar de novo volta; a página inicial 8 bits continua com a letra de videogame; os botões coloridos do painel não mudam. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), R = {};
  await T.semear({ "config/tema": { modo: "nenhum" }, "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null });
  const al = await T.aluno(b, 0); await al.goto(T.BASE + "/#/apostila/informatica-9ano-4bim"); await al.waitForTimeout(3500);
  R.alunoLigado = await al.evaluate(() => document.documentElement.classList.contains("vn"));
  R.letra = await al.evaluate(() => getComputedStyle(document.body).fontFamily);
  const pr = await T.professor(b, "#/painel/importar"); await pr.waitForTimeout(1500);
  R.finalizarCor = await pr.evaluate(() => { const x = document.querySelector("#pp-fim"); return x ? getComputedStyle(x).backgroundColor : ""; });
  await pr.locator("#cfg-tema").click(); await pr.waitForTimeout(1500);
  R.caixinha = await pr.locator("#tm-vn").count();
  await pr.locator("#tm-vn").uncheck(); await pr.waitForTimeout(1500);
  R.gravouDesligado = ((await T.loja())["config/tema"] || {}).visual === false && ((await T.loja())["config/tema"] || {}).modo === "nenhum";
  await al.reload(); await al.waitForTimeout(4000);
  R.alunoDesligado = await al.evaluate(() => !document.documentElement.classList.contains("vn"));
  await pr.locator("#tm-vn").check(); await pr.waitForTimeout(1500);
  await al.reload(); await al.waitForTimeout(4000);
  R.alunoLigadoDeNovo = await al.evaluate(() => document.documentElement.classList.contains("vn"));
  const ini = await T.pagina(b, "aluno"); await ini.goto(T.BASE + "/#/"); await ini.waitForTimeout(3000);
  R.inicio8bits = await ini.evaluate(() => { const h = document.querySelector(".inicio-jogo h1, .inicio-jogo h2"); return h ? getComputedStyle(h).fontFamily : "sem título"; });
  R.CONFERE = { alunoLigado: R.alunoLigado, letraNova: /Nunito/.test(R.letra), caixinhaNoTema: R.caixinha === 1, gravouDesligado: R.gravouDesligado,
    alunoDesligado: R.alunoDesligado, alunoLigadoDeNovo: R.alunoLigadoDeNovo, inicio8bits: /PressStart|Courier/.test(R.inicio8bits),
    finalizarVermelho: /rgb\((1[5-9]\d|2\d\d), ?\d{1,2}, ?\d{1,2}\)/.test(R.finalizarCor) || R.finalizarCor === "",
    semErroJs: !al.erros.length && !pr.erros.length && !ini.erros.length };
  console.log(R); console.log("erros", al.erros, pr.erros, ini.erros); await b.close(); })();
