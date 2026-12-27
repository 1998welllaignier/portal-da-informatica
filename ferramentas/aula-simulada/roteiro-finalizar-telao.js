/* 🧪 Roteiro (25/12/2026): 🏁 Finalizar tira do ar o que estava na tela de todos (vídeo do palco e o 🔗 YouTube/⬜ quadro/🖥️ minha tela),
   mesmo aberto em outro computador. Antes ficava na tela dos alunos por cima do pódio. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const d = T.hoje(), ag = Date.now();
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true },
    "config/hoje_9A": { dia: d, iniciadaDia: d, iniciadaEm: ag - 120000, espera: false, largadaEm: ag - 60000, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3", travar: true },
    "config/palco_9A": { dia: d, momento: "video", vivoEm: ag },
    "config/sala_9A": { dia: d, modo: "youtube", vid: "dQw4w9WgXcQ", vivoEm: ag, sessao: "x1" } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(4000); await T.fecharJanelas(prof);
  // 27/12/2026: na 🎛️ Mesa, segurar até encher finaliza direto; sem a Mesa, abre a janela do cabeçalho
  const mesa = prof.locator('.pp-mesa:not([hidden]) [data-ms="finalizar"]');
  if (await mesa.count()) await T.segurar(mesa.first());
  else { await prof.locator("#pp-fim:visible").first().click(); await prof.waitForTimeout(800); await prof.locator("#ff-t").selectOption("9A").catch(() => {}); await prof.waitForTimeout(1500); await T.segurar(prof.locator("#ff-ok:not([disabled])")); }
  await prof.waitForTimeout(2500);
  await prof.waitForTimeout(3000);
  const L = await T.loja(), R = { podio: !!(L["config/podio_9A"] || {}).finalizadaEm, palco: (L["config/palco_9A"] || {}).momento, sala: (L["config/sala_9A"] || {}).modo };
  R.CONFERE = { finalizou: R.podio, palcoFechou: R.palco === "espera", salaFechou: !R.sala };
  console.log(R); console.log("erros", prof.erros); await b.close(); process.exit(Object.values(R.CONFERE).every(Boolean) && !prof.erros.length ? 0 : 1); })();
