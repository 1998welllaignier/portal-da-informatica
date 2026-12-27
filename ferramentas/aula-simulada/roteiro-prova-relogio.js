/* 🧪 Roteiro (27/12/2026, revisão): 📝 a prova conta o tempo pela hora do SERVIDOR.
   Prova até daqui a 60 min. Aluno com o Windows 90 min adiantado (antes: "prova fechada"), 45 min atrasado (antes: ganhava 45 min) e certo: os três veem o mesmo tempo. */
const { chromium } = require("playwright"); const T = require("./turma.js"); const MIN = 60000;
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}; let erros = [];
  await T.semear(); T.desvio.lembrar = true;
  const pr = await T.professor(b, "#/painel"); await pr.waitForTimeout(2000);
  await pr.evaluate(async () => { const P = window.PORTAL, ag = Date.now(); await P.nuvem.db().collection("config").doc(P.docProva("9A")).set({ aberta: true, dia: P.nuvem.hoje(), abertaEm: ag, ate: ag + 60 * 60000, missoes: ["m1"] }, { merge: true }); });
  const casos = [["certo", 0], ["adiantado", 90 * MIN], ["atrasado", -45 * MIN]];
  for (let i = 0; i < casos.length; i++) { const [k, dz] = casos[i]; T.desvio.aluno = dz; const al = await T.aluno(b, i); T.desvio.aluno = 0;
    await al.waitForTimeout(6000); if (!/#\/prova\//.test(al.url())) { await al.evaluate(() => { location.hash = "#/prova/informatica-9ano-4bim"; }); await al.waitForTimeout(4000); }
    for (let n = 0; n < 8 && !(await al.locator("#pv-rel").count()); n++) { const x = al.locator("button:visible", { hasText: /Li e entendi|Começar a prova|Iniciar a prova|Começar/ }).first(); if (await x.count()) await x.click({ timeout: 3000 }).catch(() => {}); await al.waitForTimeout(1500); }
    R[k] = { rota: al.url().split("#")[1], rel: await al.locator("#pv-rel").innerText({ timeout: 3000 }).catch(() => ""), dif: await al.evaluate(() => window.PORTAL.relogio.dif()) };
    if (!R[k].rel) R[k].tela = (await al.locator("#app").innerText().catch(() => "")).slice(0, 300);
    const m = +((R[k].rel.match(/faltam (\d+) min/) || [])[1] || 0); C[k] = m >= 55 && m <= 60; erros = erros.concat(al.erros); await al.context().close(); }
  console.log(JSON.stringify(R, null, 1)); console.log("CONFERE", C); console.log("erros", erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
