/* 🧪 Roteiro (24/12/2026, pedido do professor: tirar o aluno da aula = sair também do ranking e do 🔴 Ao vivo):
   aluno 🚪 fora some do placar e da tabela do Ao vivo (fica no bloco “🚪 Fora da aula”); ↩️ Trazer de volta e ele volta com os mesmos pontos. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const d = T.hoje(), ag = Date.now(), aid = "informatica-9ano-4bim";
  const ent = id => ({ alunoId: id, turma: "9A", tipo: "entrada", dias: { [d]: ag - 60000 } });
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, espera: false, largadaEm: ag - 60000, aid, mid: "m3", travar: true, fixo: true,
      fora: { sim1: { dia: d, motivo: "comportamento", em: ag - 30000, nome: "Ana", chamada: "P", tela: true } } },
    "progresso/sim1_entrada": ent("sim1"), "progresso/sim2_entrada": ent("sim2"),
    "progresso/sim1_espera": { tipo: "espera", alunoId: "sim1", turma: "9A", dia: d, pontos: 40, atualizado: ag },
    "progresso/sim2_espera": { tipo: "espera", alunoId: "sim2", turma: "9A", dia: d, pontos: 20, atualizado: ag } });
  const R = {};
  const placar = await T.professor(b, "#/painel/placar/9A"); await placar.waitForTimeout(5000);
  if (await placar.locator("#pl-volta").isVisible().catch(() => false)) { await placar.locator("#pl-volta").click(); await placar.waitForTimeout(800); }
  const lerPlacar = () => placar.evaluate(() => Object.fromEntries([...document.querySelectorAll(".pl-lin")].map(l => [l.querySelector(".pl-nome").textContent.trim().split(" ")[0], +l.querySelector(".pl-pts").textContent.replace(/\D/g, "")])));
  R.placarComAnaFora = await lerPlacar();
  const vivo = await T.professor(b, "#/painel"); await vivo.waitForTimeout(2000); await T.fecharJanelas(vivo);
  await vivo.evaluate(() => { const x = document.createElement("button"); x.id = "pp-vivo"; document.body.appendChild(x); x.click(); }); await vivo.waitForTimeout(4000);
  await vivo.evaluate(() => { const s = document.querySelector("#pv-t"); if (s && s.value !== "9A") { s.value = "9A"; s.dispatchEvent(new Event("change")); } }); await vivo.waitForTimeout(3000);
  const linhas = () => vivo.evaluate(() => [...document.querySelectorAll(".pv-tab tbody tr")].map(tr => tr.innerText.trim().split(/\s+/)[0]));
  R.aoVivoLinhas = await linhas();
  await vivo.waitForTimeout(3000); R.aoVivoLinhas = await linhas();
  R.blocoFora = await vivo.evaluate(() => { const b = document.querySelector("#pv-c .pp-fora-bloco"); return b ? b.innerText.replace(/\s+/g, " ") : "SEM BLOCO"; });
  R.botoesTirar = await vivo.evaluate(() => document.querySelectorAll("#pv-c [data-fora-tirar]").length);
  await vivo.locator("#pv-c [data-fora-volta]").first().click({ timeout: 5000 }); await vivo.waitForTimeout(3500);
  R.aoVivoDepois = await linhas();
  R.placarDepois = await lerPlacar();
  R.CONFERE = { placar_sem_ana: !("Ana" in R.placarComAnaFora) && R.placarComAnaFora.Bruno === 20,
    aoVivo_sem_ana: !R.aoVivoLinhas.includes("Ana") && R.aoVivoLinhas.includes("Bruno") && /Ana/.test(R.blocoFora) && R.botoesTirar === 1,
    volta_com_os_pontos: R.placarDepois.Ana === 40 && R.aoVivoDepois.includes("Ana") };
  console.log(R); console.log("erros", placar.erros, vivo.erros); await b.close(); })();
