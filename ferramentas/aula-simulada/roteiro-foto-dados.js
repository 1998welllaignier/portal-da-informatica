/* 🧪 Roteiro (07/12/2026): 📸 Foto dos dados (Panorama e Minha semana lendo menos) + 📆 aula remarcada na Minha semana.
   O relógio das páginas é fixo (qua 18/11/2026), para não depender do dia em que o teste roda. Não usa dado real. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const R = {}, C = {};
  const turmas = ["6A", "6B", "6C", "7A", "7B", "7C", "7D", "8A", "8B", "8C", "8D", "9A", "9B", "9C", "9D"], sem = {};
  turmas.forEach(t => { for (let i = 1; i <= 10; i++) { const id = `f${t}${i}`; sem["alunos/" + id] = { id, nome: `Aluno ${i} Teste ${t}`, turma: t, codigo: String(2000 + i), ativo: true };
    const aid = `informatica-${t[0]}ano-4bim`, seg = { 1: "2026-11-09", 2: "2026-11-10", 3: "2026-11-11", 4: "2026-11-12" };
    ["m1", "m2", "m3"].forEach(m => { sem[`progresso/${id}_${aid}_${m}`] = { alunoId: id, turma: t, aid, mid: m, dias: { "2026-11-09": 1, "2026-11-10": 1, "2026-11-11": 1, "2026-11-12": 1 } }; });
    ["entrada", "sessao", "tela", "palco"].forEach(k => { sem[`progresso/${id}_${k}`] = { alunoId: id, turma: t, tipo: k }; }); } });
  // duas remarcações: 8º A, de qua 18/11 para sáb 21/11 às 10:15; 9º C, de ter 17/11 para qui 19/11 às 07:05, com a M2 escolhida
  const it = (turma, de, para, ini, x) => ({ ["" + turma + "_" + de]: Object.assign({ turma, de, para, ini, aid: "", mid: "", titulo: "" }, x || {}) });
  await T.semear(Object.assign(sem, { "config/hoje_9A": { dia: "" }, "config/geral": { modoAula: true },
    "config/remarcadas": { itens: Object.assign({}, it("8A", "2026-11-18", "2026-11-21", "10:15"), it("9C", "2026-11-17", "2026-11-19", "07:05", { mid: "m2", titulo: "Missão 2" })) } }));
  const pr = await T.pagina(b, "prof"); const hora = s => pr.clock.setFixedTime(new Date(s));
  await pr.clock.install({ time: new Date("2026-11-18T06:00:00") }); await hora("2026-11-18T06:00:00");
  await pr.goto(T.BASE + "/#/painel/config"); await pr.waitForTimeout(6000); await T.fecharJanelas(pr);
  const aula = await pr.evaluate(() => { const r = {}; window.PORTAL.catalogo.series.forEach(s => s.turmas.forEach(t => { if (t.aula) r[t.id] = t.aula; })); return r; }); R.horarios = JSON.stringify(aula);
  const zera = () => pr.evaluate(() => { window.__leituras = {}; }), le = () => pr.evaluate(() => Object.assign({}, window.__leituras));
  const abrir = async () => { await pr.evaluate(() => { location.hash = "#/painel/diario"; }); await pr.waitForTimeout(2500); await T.fecharJanelas(pr); await zera(); await pr.evaluate(() => { location.hash = "#/painel/panorama"; }); await pr.waitForSelector(".pan-turma", { timeout: 20000 }); await pr.waitForTimeout(800); return le(); };
  const tot = l => Object.values(l).reduce((a, x) => a + x, 0);
  await pr.evaluate(() => window.PORTAL.fotoDados.limpar());   // a pergunta das ❔ aulas sem registro, ao abrir o painel, já tira a foto: aqui começa do zero
  const l1 = await abrir(), l2 = await abrir(); R.primeira = l1; R.segunda = l2; R.totais = [tot(l1), tot(l2)];
  C.primeiraLeuProgresso = l1.progresso >= 1000; C.segundaNaoLeuProgresso = !l2.progresso; C.mostraHora = /Dados dos alunos das\s+06:00/.test(await pr.locator("#pan-foto").innerText());
  await pr.screenshot({ path: "/tmp/foto-panorama.png" });
  const txt = () => pr.locator("#corpo").innerText(); const antes = await txt();
  // mesma tela com a foto e sem a foto (desligada)
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("config").doc("geral").set({ fotoDados: false }, { merge: true })); const l3 = await abrir(); C.desligadaLeTudo = l3.progresso >= 1000; C.telaIgualComESemFoto = (await txt()) === antes;
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("config").doc("geral").set({ fotoDados: true }, { merge: true }));
  // o professor muda algo (de qualquer computador): aparece na hora, sem ler o progresso
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("prof/diario/turmas/6C/aulas").doc("2026-11-16").set({ data: "2026-11-16", ocorrencia: { tipo: "professor", nota: "" } }, { merge: true }));
  const l4 = await abrir(); C.mudancaDoProfessorNaHora = !l4.progresso && /Eu não fui/.test(await pr.locator(".pan-turma", { has: pr.locator('a[href*="/6C/"]') }).first().innerText());
  // aluno novo: relê só a turma dele
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("alunos").doc("novo7B").set({ nome: "Novo Teste", turma: "7B", ativo: true, codigo: "3333" }));
  const l5 = await abrir(); C.alunoNovoSoATurma = l5.progresso === 80;
  // aula terminada: relê só a turma que teve aula; depois, não relê mais (8º A remarcado não conta hoje)
  const deHoje = Object.keys(aula).filter(t => aula[t].dia === 3 && t !== "8A" && turmas.includes(t)), prim = deHoje.map(t => aula[t].ini).sort()[0], n1 = deHoje.filter(t => aula[t].ini === prim).length; R.deHoje = deHoje;
  const [H, M] = prim.split(":").map(Number), fim = new Date(2026, 10, 18, H, M + 91); await pr.clock.setFixedTime(fim);
  const segIni = deHoje.map(t => aula[t].ini).sort()[n1]; const outras = deHoje.filter(t => { const [h, m] = aula[t].ini.split(":").map(Number); return new Date(2026, 10, 18, h, m - 15) <= fim; }).length;
  const l6 = await abrir(); R.depoisDaAula = [prim, segIni, outras, l6.progresso]; C.depoisDaAulaSoElas = l6.progresso === 80 * outras;
  await pr.clock.setFixedTime(new Date(2026, 10, 18, 23, 0)); await abrir(); const l7 = await abrir(); C.depoisNaoReleMais = !l7.progresso;
  // 🏁 Finalizar fora do horário: relê só ela
  await pr.evaluate(() => window.PORTAL.nuvem.db().collection("config").doc("hoje_6A").set({ finalizadaEm: Date.now() + 1 }, { merge: true })); const l8 = await abrir(); C.finalizadaRele = l8.progresso === 80;
  // 🔄 Atualizar agora: relê tudo
  await pr.clock.setFixedTime(new Date(2026, 10, 18, 23, 10)); await zera(); await pr.locator("#pan-foto [data-foto]").click(); await pr.waitForTimeout(2500); const l9 = await le(); C.atualizarLeTudo = l9.progresso >= 1000 && /23:10/.test(await pr.locator("#pan-foto").innerText());
  C.semNomesGuardados = await pr.evaluate(() => { const v = Object.keys(localStorage).filter(k => k.startsWith("portalJK:foto:")).map(k => localStorage.getItem(k)).join(""); window.__tam = v.length; return v.length > 1000 && !/Teste/.test(v); }); R.tamanho = await pr.evaluate(() => window.__tam);
  // 📅 Minha semana com as remarcadas
  await zera(); await pr.evaluate(() => { const x = [...document.querySelectorAll("button")].find(e => /semana/i.test(e.title + e.id + e.textContent)); x.click(); }); await pr.waitForSelector(".sw-grade"); await pr.waitForTimeout(600); const l10 = await le(); R.semanaLeituras = tot(l10); C.semanaSemProgresso = !l10.progresso;
  const dias = await pr.locator(".sw-dia").allInnerTexts(); R.dias = dias.map(x => x.replace(/\s+/g, " "));
  const dia = n => R.dias.find(x => x.startsWith(n)) || "";
  C.quartaMostraQueFoi = /8º A.{0,60}foi para sáb 21\/11/.test(dia("Quarta")); C.sabadoMostraNova = /10:15 8º A.*M\d previsto.*era qua 18\/11/.test(dia("Sábado")); C.tercaFoi = /9º C.{0,60}foi para qui 19\/11/.test(dia("Terça")); C.quintaNova = /07:05 9º C.*M2.*era ter 17\/11/.test(dia("Quinta"));
  await pr.screenshot({ path: "/tmp/foto-semana.png" });
  await pr.setViewportSize({ width: 360, height: 740 }); await pr.waitForTimeout(400); await pr.screenshot({ path: "/tmp/foto-semana-cel.png" });
  C.celularSemRolarDeLado = await pr.evaluate(() => { const d = document.querySelector(".pp-semana-dlg"); return d.scrollWidth <= d.clientWidth + 1; });
  await T.fecharJanelas(pr); await pr.setViewportSize({ width: 1366, height: 768 });
  // dia seguinte: foto nova sozinha
  await pr.clock.setFixedTime(new Date(2026, 10, 19, 6, 0)); await abrir();
  // 26/12/2026: no dia novo, a foto é tirada já ao abrir o painel (o plano de casa usa a mesma foto): confere que ela é do dia novo, e que não há 2ª leitura
  const f11 = await pr.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf("portalJK:foto:") === 0).map(k => JSON.parse(localStorage.getItem(k)).dia)), l11 = await abrir(); C.diaNovoFotoNova = f11.length > 5 && f11.every(d => d === "2026-11-19") && !l11.progresso;
  // ⚙️ controle + Sair limpa
  await pr.evaluate(() => { location.hash = "#/painel/ano"; }); await pr.waitForTimeout(2500); R.botao = await pr.locator("#foto-dados").count(); if (R.botao) { await pr.locator("#foto-dados").click(); await pr.waitForTimeout(1500); } C.controleDesliga = ((await T.loja())["config/geral"] || {}).fotoDados === false;
  await pr.evaluate(() => localStorage.setItem("portalJK:foto:6A", "{}")); await pr.evaluate(() => document.querySelector("#pp-sair").click()); await pr.waitForTimeout(800); C.sairLimpa = await pr.evaluate(() => !Object.keys(localStorage).some(k => k.startsWith("portalJK:foto:")));
  console.log(R); console.log("CONFERE", C); console.log("erros", pr.erros);
  await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
