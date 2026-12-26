/* 🧪 Roteiro (24/12/2026): 🎛️ Mesa da aula — aparece depois do ▶️ Iniciar, cada chave liga e desliga no mesmo lugar,
   o estado vem do Firebase, a tela de todos é uma de cada vez, e os comandos repetidos somem da aba Aula. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const d = T.hoje(), ag = Date.now();
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true },
    "config/hoje_9A": { dia: d, iniciadaDia: d, iniciadaEm: ag - 120000, espera: true, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3", travar: true } });
  const al = await T.aluno(b, 0); await al.waitForTimeout(2000); await T.fecharJanelas(al);
  const prof = await T.professor(b, "#/painel/aula/9A", { width: 1366, height: 768 }); await prof.waitForTimeout(4000);
  const R = {}, est = () => prof.evaluate(() => Object.fromEntries([...document.querySelectorAll(".pp-mesa [role=switch]")].map(x => [x.dataset.ms, x.getAttribute("aria-checked") === "true"])));
  const toca = async (k, ok) => { await prof.locator(`.pp-mesa [data-ms="${k}"]`).click(); await prof.waitForTimeout(700); if (ok) { await prof.locator("dialog[open] .btn-ok").first().click(); } await prof.waitForTimeout(2500); };
  R.mesaVisivel = await prof.locator(".pp-mesa:visible").count();
  R.inicio = await est();
  R.repetidosEscondidos = await prof.evaluate(() => ["#pp-fim", "#pp-vivo", "#pp-placar", "#tc-bt", ".es-largada"].map(s => { const e = document.querySelector(s); return s + ":" + (!e ? "não existe" : e.offsetParent ? "VISÍVEL" : "escondido"); }).join(" "));
  await toca("tarefas", true); const loja1 = await T.loja(); R.largadaGravada = !!(loja1["config/hoje_9A"] || {}).largadaEm; R.depoisLargada = (await est()).tarefas;
  await toca("cheia"); R.telaCheia = ((await T.loja())["config/tela_9A"] || {}).cheia === true && (await est()).cheia;
  await toca("travar"); R.destravou = ((await T.loja())["config/hoje_9A"] || {}).travar === false && !(await est()).travar;
  await toca("quadro"); await prof.waitForTimeout(1500);
  R.quadroLigado = (await est()).quadro; R.alunoVeQuadro = await al.evaluate(() => { const x = document.querySelector(".sala-dlg"); return !!(x && x.open); });
  // a lousa cobre a página: desliga pelo ⏹ do próprio quadro e confere que a Mesa acompanha
  await prof.locator(".sala-quadro-tag button").click(); await prof.waitForTimeout(3500);
  R.quadroDesligou = !(await est()).quadro; R.alunoLiberado = await al.evaluate(() => { const x = document.querySelector(".sala-dlg"); return !(x && x.open); });
  await toca("tarefas", true); R.voltouEspera = !(await est()).tarefas && ((await T.loja())["config/hoje_9A"] || {}).largadaEm === 0;
  await toca("praca"); R.servidorDesligado = !(await est()).praca;
  await toca("praca"); R.servidorLigado = (await est()).praca;
  await prof.screenshot({ path: "/tmp/claude-0/s/109505267194/scratchpad/mesa/mesa-real.png" }).catch(() => {});
  await toca("leitura"); await prof.waitForTimeout(3000);
  R.leituraAbriu = await prof.evaluate(() => { const a = window.PORTAL.palco.aberto(); return !!(a && a.d().momento === "leitura"); });
  R.alunoNaLeitura = await al.evaluate(() => !!document.querySelector(".pc-aluno, .pc-tela, [class*=pc-al]"));
  await prof.evaluate(() => window.PORTAL.palco.aberto().fechar(true)); await prof.waitForTimeout(3000);
  R.leituraDesligou = !(await est()).leitura;
  R.CONFERE = { leitura: R.leituraAbriu && R.leituraDesligou, mesa: R.mesaVisivel === 1 && R.inicio.tarefas === undefined /* 26/12: na sala de espera é o botão 🏁 Dar a largada */ && R.inicio.travar === true, repetidos: !/VISÍVEL/.test(R.repetidosEscondidos),
    largada: R.largadaGravada && R.depoisLargada, telaCheia: R.telaCheia, travar: R.destravou, quadro: R.quadroLigado && R.alunoVeQuadro && R.quadroDesligou && R.alunoLiberado,
    voltaEspera: R.voltouEspera, servidor: R.servidorDesligado && R.servidorLigado };
  console.log(R); console.log("erros", prof.erros, al.erros); await b.close(); })();
