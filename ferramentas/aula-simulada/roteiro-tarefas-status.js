/* 🧪 Roteiro (08/12/2026): 🔑 P14 — o painel diz das tarefas o MESMO que vale na tela do aluno, em cada jeito de abrir e fechar:
   não iniciada · sala de espera · largada · Fechar agora · Liberar a turma · só um aluno · fim do horário · finalizada · modo desligado. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = [], hj = T.hoje(), esp = ms => new Promise(r => setTimeout(r, ms)), MIN = 60000;
  await T.semear({ "config/hoje_9A": { dia: hj, iniciadaDia: "", espera: false, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3", travar: true, fixo: true } });
  const pr = await T.professor(b, "#/painel/aula/9A"), a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1); await esp(3500); await T.fecharJanelas(pr);
  const aluno = pg => pg.evaluate(async () => { const P = window.PORTAL; P.trava.limpar(); return (await P.trava.estado0(P.sess.get(), "m3")).aberta; });
  const grava = (doc, o) => pr.evaluate(([d, x]) => window.PORTAL.nuvem.db().collection("config").doc(d).set(x, { merge: true }), [doc, o]);
  async function caso(k, txt, aberta, aberta1) { await esp(1200); const sinal = (await pr.locator(".pp-st-s", { hasText: "Tarefas:" }).innerText()).replace(/\s+/g, " "), linha = await pr.locator(".pp-emerg .st").innerText(), v = [await aluno(a0), await aluno(a1)];
    R.push([k, sinal, linha, v]); C[k] = txt.test(sinal) && sinal.endsWith(linha) && v[0] === aberta && v[1] === (aberta1 === undefined ? aberta : aberta1); }
  const ag = Date.now();
  await caso("naoIniciada", /fechadas até você iniciar/, false);
  await grava("hoje_9A", { iniciadaDia: hj, iniciadaEm: ag, espera: true }); await caso("salaDeEspera", /fechadas até a 🏁 largada/, false); await pr.screenshot({ path: "/tmp/tarefas-espera.png" });
  await grava("liberar_9A", { alunos: { sim2: ag + 60 * MIN } }); await caso("soUmAluno", /largada · 🔓 1 aluno liberado à parte/, false, true); await grava("liberar_9A", { alunos: { sim2: 0 } });
  await grava("hoje_9A", { largadaEm: ag }); await caso("largada", /🟢 abertas até \d\d:\d\d/, true);
  await pr.locator('[data-tr="fecha"]').click(); await esp(3500); await T.fecharJanelas(pr); await caso("fecharAgora", /fechadas por você até/, false);
  await pr.locator('[data-tr="normal"]').click(); await esp(3500); await T.fecharJanelas(pr); await caso("voltarAoNormal", /🟢 abertas até/, true);
  await grava("hoje_9A", { largadaEm: 0 }); await grava("liberar_9A", { ate: ag + 30 * MIN }); await caso("liberarTurma", /liberadas por você até/, true); await grava("liberar_9A", { ate: 0 });
  // iniciada há 3 horas e nunca finalizada (o horário acabou sozinho)
  await grava("hoje_9A", { largadaEm: ag - 170 * MIN, iniciadaEm: ag - 180 * MIN }); await caso("horarioAcabou", /o horário da aula acabou/, false);
  await grava("hoje_9A", { iniciadaDia: "", finalizadaEm: ag }); await grava("liberar_9A", { fechadaAte: ag + 30 * MIN }); await caso("finalizada", /aula finalizada/, false); await grava("liberar_9A", { fechadaAte: 0 });
  await grava("geral", { modoAula: false }); await caso("modoDesligado", /sempre abertas/, true);
  // ⚙️ o sinal tem controle, como os outros
  await pr.locator('.pp-status [data-st="cfg"]').click(); await esp(500); C.temControle = /Tarefas abertas ou fechadas/.test(await pr.locator(".pp-st-dlg").innerText()); await T.fecharJanelas(pr);
  await grava("geral", { statusAula: { ocultos: ["tarefas"] } }); await esp(1000); C.controleEsconde = await pr.locator(".pp-st-s", { hasText: "Tarefas:" }).count() === 0;
  console.log(R); console.log("CONFERE", C); console.log("erros", pr.erros.concat(a0.erros, a1.erros)); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
