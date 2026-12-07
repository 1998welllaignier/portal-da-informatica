/* 🧪 Roteiro (07/12/2026): a pergunta "❔ Aulas sem nenhum registro" (ao abrir o painel) usa a 📸 foto dos dados.
   Confere: a mesma lista com a foto ligada e desligada; a 2ª abertura não relê o progresso; a aula de hoje com alunos não é
   perguntada depois que acaba (mesmo com foto da manhã); aula remarcada: pergunta do dia novo, não do antigo. Relógio fixo. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}, s = {};
  ["6C", "7D", "8C", "8D", "9A", "9D"].forEach(t => { for (let i = 1; i <= 4; i++) { const id = "p" + t + i; s["alunos/" + id] = { nome: `Aluno ${i} Teste`, turma: t, codigo: "40" + i + "0", ativo: true };
    if (t !== "7D") s[`progresso/${id}_entrada`] = { alunoId: id, turma: t, tipo: "entrada", dias: { "2026-11-09": 1, "2026-11-11": 1, "2026-11-12": 1 } }; } });
  // remarcação do 7º D: ter 10/11 → sex 13/11, 10:20
  s["config/remarcadas"] = { itens: { "7D_2026-11-10": { turma: "7D", de: "2026-11-10", para: "2026-11-13", ini: "10:20", aid: "", mid: "", titulo: "" } } };
  s["config/hoje_9A"] = { dia: "" }; await T.semear(s);
  const pr = await T.pagina(b, "prof"); await pr.clock.install({ time: new Date("2026-11-18T06:00:00") });
  const abrir = async hora => { await pr.clock.setFixedTime(new Date(hora)); await pr.goto("about:blank"); await pr.goto(T.BASE + "/#/painel"); await pr.evaluate(() => sessionStorage.clear()); await pr.reload();
    for (let i = 0; i < 40; i++) { await pr.waitForTimeout(500); if (await pr.locator("dialog.pp-pend").count()) break; await pr.evaluate(() => document.querySelectorAll("dialog[open].pp-dlg:not(.pp-pend)").forEach(d => d.close())); }
    return pr.evaluate(() => ({ itens: [...document.querySelectorAll(".pp-pend-item")].map(x => x.dataset.t + " " + x.dataset.d + " " + x.querySelector("strong").textContent.split("· ").pop()).sort(), prog: (window.__leituras || {}).progresso || 0 })); };
  const a1 = await abrir("2026-11-18T06:00:00"), a2 = await abrir("2026-11-18T06:05:00"); R.lista = a1.itens; R.leituras = [a1.prog, a2.prog];
  C.perguntou = a1.itens.length > 0; C.mesmaListaNa2a = JSON.stringify(a1.itens) === JSON.stringify(a2.itens); C.releMenos = a2.prog < a1.prog;
  C.remarcadaDiaNovo = a1.itens.includes("7D 2026-11-13 10:20"); C.remarcadaNaoNoAntigo = !a1.itens.some(x => x.startsWith("7D 2026-11-10"));
  // alunos do 8º C (qua 07:30) entram hoje, depois da foto da manhã; o 8º D (09:00) não tem ninguém
  await pr.evaluate(async () => { for (let i = 1; i <= 4; i++) await window.PORTAL.nuvem.db().collection("progresso").doc("p8C" + i + "_entrada").set({ dias: { "2026-11-18": 1 } }, { merge: true }); }); await pr.waitForTimeout(500);
  const a3 = await abrir("2026-11-18T12:00:00"); R.depois = a3.itens.filter(x => x.includes("2026-11-18"));
  C.aulaComAlunosNaoPergunta = !a3.itens.some(x => x.startsWith("8C 2026-11-18")); C.aulaVaziaPergunta = a3.itens.some(x => x.startsWith("8D 2026-11-18"));
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("config").doc("geral").set({ fotoDados: false }, { merge: true })); await pr.waitForTimeout(400);
  const a4 = await abrir("2026-11-18T12:05:00"); C.igualComESemFoto = JSON.stringify(a3.itens) === JSON.stringify(a4.itens); R.leituras.push(a3.prog, a4.prog);
  console.log(R); console.log("CONFERE", C); console.log("erros", pr.erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
