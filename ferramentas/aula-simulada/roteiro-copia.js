/* 🧪 Roteiro (15/12/2026): 💾 Cópia de segurança — ⚙️ Configurar › 📅 Ano letivo › 💾.
   Confere: sem cópia, o 🔔 avisa e a virada de ano pede a cópia antes; o botão baixa os DOIS arquivos;
   o .json traz as coleções (alunos, 📒 Diário com as aulas, provas…) e o .xlsx abre (Leia-me, Notas, Aulas (SIGE),
   Freq. por turma) com as MESMAS notas do 📒 Diário; prof/copia guarda a data; a caixa passa a "hoje";
   o lembrete respeita os 🎛️ Ajustes (14 dias: sem aviso com 10 dias; padrão 7: aviso "há 10 dias").
   A planilha é aberta pelo Python (openpyxl), como o Excel faria. Nenhum dado real: a turma 9A fictícia. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const aid = "informatica-9ano-4bim", R = {}, PASTA = fs.mkdtempSync(path.join(os.tmpdir(), "copia-"));
  const ex = {
    "prof/diario/turmas/9A/aulas/2026-11-26": { presencas: { sim1: "P", sim2: "F", sim3: "P" }, carimbos: { sim1: 1 }, encontro: "Missão 1", registro: "Aula sobre a missão 1." },
    "prof/diario/turmas/9A/aulas/2026-12-03": { presencas: { sim1: "P", sim2: "J", sim3: "F" }, encontro: "Missão 2", registro: "Missão 2 com a turma." },
    ["provas/sim1_" + aid + "_1"]: { alunoId: "sim1", turma: "9A", aid, tentativa: 1, respostas: { m1v1: "Verdadeiro" }, qs: ["m1v1", "m1v2", "m2e1"], nq: 3, acertos: 2, nota: 3.33, dia: "2026-11-26" },
    "config/hoje_9A": { dia: "" } };
  await T.semear(ex);
  // 1) 🔔 sem nenhuma cópia: o aviso aparece ao abrir o painel
  let pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/painel"); await pr.waitForTimeout(5000);
  R.avisoSem = await pr.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.innerText).join(" | "));
  await T.fecharJanelas(pr);
  // 2) a caixa e a virada de ano
  await pr.goto(T.BASE + "/#/painel/ano"); await pr.waitForTimeout(3500); await T.fecharJanelas(pr);
  R.caixaAntes = (await pr.locator("#copia").innerText()).replace(/\s+/g, " ");
  await pr.evaluate(() => { document.querySelector("details.pp-perigo").open = true; }); await pr.locator("#novo").click(); await pr.waitForTimeout(1200);
  R.virada = await pr.locator(".pp-caixa-msg").innerText().catch(() => "");
  await pr.locator(".pp-caixa button", { hasText: "Não, voltar" }).click().catch(() => {}); await pr.waitForTimeout(500);
  R.ninguemDesativado = (await T.loja())["alunos/sim1"].ativo === true;
  // 3) 💾 fazer a cópia: dois arquivos baixados
  const baixados = []; pr.on("download", d => baixados.push(d));
  await pr.locator("#cp-fazer").click();
  for (let k = 0; k < 60 && baixados.length < 2; k++) await pr.waitForTimeout(250);
  await pr.waitForTimeout(1500);
  R.msgFim = await pr.locator(".pp-caixa-msg").innerText().catch(() => "");
  await pr.screenshot({ path: path.join(PASTA, "copia-feita.png") });
  await pr.locator(".pp-caixa button", { hasText: "OK" }).click().catch(() => {}); await pr.waitForTimeout(1500);
  R.nomes = baixados.map(d => d.suggestedFilename());
  const arq = {}; for (const d of baixados) { const p = path.join(PASTA, d.suggestedFilename()); await d.saveAs(p); arq[/\.json$/.test(p) ? "json" : "xlsx"] = p; }
  const J = arq.json ? JSON.parse(fs.readFileSync(arq.json, "utf8")) : { colecoes: {} };
  R.json = { formato: J.formato, alunos: Object.keys(J.colecoes.alunos || {}).length, aulas9A: Object.keys(J.colecoes["prof/diario/turmas/9A/aulas"] || {}), provas: Object.keys(J.colecoes.provas || {}).length, registro: ((J.colecoes["prof/diario/turmas/9A/aulas"] || {})["2026-11-26"] || {}).registro, falhas: J.falhas };
  // a planilha, aberta como o Excel abriria
  const py = `import openpyxl,json,sys\nwb=openpyxl.load_workbook(sys.argv[1])\nout={}\nfor ws in wb.worksheets:\n  out[ws.title]=[[c for c in r] for r in ws.iter_rows(values_only=True)]\nprint(json.dumps(out,ensure_ascii=False,default=str))`;
  let X = {}; try { X = JSON.parse(execFileSync("python3", ["-I", "-c", py, arq.xlsx || "x"]).toString()); } catch (e) { R.xlsxErro = String(e).slice(0, 300); }
  R.abas = Object.keys(X);
  const notas = X["Notas"] || [], aulas = X["Aulas (SIGE)"] || [], fq = Object.entries(X).find(([k]) => /^Freq\./.test(k));
  R.linhaAna = notas.find(l => l && l[2] === "Ana Teste Souza") || null;
  R.aulas = aulas.slice(1).filter(l => l && l[0]);
  R.freq = fq ? fq[1].slice(0, 4) : null;
  // as mesmas notas do 📒 Diário (aba Boletim)
  await pr.goto(T.BASE + "/#/painel/diario/9A/boletim"); await pr.waitForTimeout(4500); await T.fecharJanelas(pr);
  R.diarioAna = await pr.evaluate(() => { const tr = [...document.querySelectorAll("tr")].find(x => /Ana Teste Souza/.test(x.innerText)); return tr ? tr.innerText.replace(/\s+/g, " ") : ""; });
  // 4) prof/copia e a caixa depois
  const L = await T.loja(); R.profCopia = L["prof/copia"] || null;
  await pr.goto(T.BASE + "/#/painel/ano"); await pr.waitForTimeout(3500); await T.fecharJanelas(pr);
  R.caixaDepois = (await pr.locator("#copia").innerText()).replace(/\s+/g, " ");
  await pr.locator("#copia").screenshot({ path: path.join(PASTA, "copia-caixa.png") }).catch(() => {});
  const erros1 = pr.erros.slice(); await pr.context().close();
  // 5) o lembrete pelos 🎛️ Ajustes: última cópia há 10 dias
  const dez = Date.now() - 10 * 864e5 - 3600e3;
  await T.semear(Object.assign({}, ex, { "prof/copia": { ultimaEm: dez, total: 1 }, "config/geral": { modoAula: true, salaEspera: true, ajustes: { copiaDias: 14 } } }));
  pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/painel"); await pr.waitForTimeout(5000);
  R.aviso14 = await pr.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.innerText).join(" | ")); await pr.context().close();
  await T.semear(Object.assign({}, ex, { "prof/copia": { ultimaEm: dez, total: 1 } }));
  pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/painel"); await pr.waitForTimeout(5000);
  R.aviso7 = await pr.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.innerText).join(" | "));
  // a gaveta 💾 nos Ajustes
  await T.fecharJanelas(pr); await pr.goto(T.BASE + "/#/painel/ajustes"); await pr.waitForTimeout(3000); await T.fecharJanelas(pr);
  R.gaveta = /Lembrete da cópia de segurança/.test(await pr.locator("#aj-box").innerText());
  const erros2 = pr.erros.slice();
  console.log(JSON.stringify(R, null, 1).slice(0, 4000));
  const ana = R.linhaAna || [];
  console.log("CONFERE", {
    avisoSemCopia: /Cópia de segurança:.*ainda não fez nenhuma/.test(R.avisoSem),
    caixaSemCopia: /Nenhuma cópia feita ainda/.test(R.caixaAntes),
    viradaPedeCopia: /não fez uma cópia de segurança hoje/.test(R.virada) && R.ninguemDesativado,
    doisArquivos: R.nomes.length === 2 && R.nomes.some(n => /\.json$/.test(n)) && R.nomes.some(n => /\.xlsx$/.test(n)),
    mensagemFim: /Cópia feita!/.test(R.msgFim),
    jsonCompleto: R.json.formato === 1 && R.json.alunos === 5 && R.json.aulas9A.length === 2 && R.json.provas === 1 && R.json.registro === "Aula sobre a missão 1.",
    abas: ["Leia-me", "Notas", "Aulas (SIGE)"].every(a => R.abas.includes(a)) && R.abas.some(a => /^Freq\./.test(a)),
    notasIguaisAoDiario: !!ana.length && [ana[3], ana[4], (+ana[7]).toFixed(1).replace(".", ","), (+ana[11]).toFixed(1).replace(".", ","), ana[12]].every(x => R.diarioAna.includes(String(x))),   // frequência, vistos, apostila, final e situação
    aulasSIGE: R.aulas.length === 2 && R.aulas.some(l => l[1] === "26/11/2026" && l[2] === "Missão 1" && l[3] === "Aula sobre a missão 1." && l[5] >= 1 && /Bruno/.test(l[7] || "")),
    freqPorAluno: !!R.freq && R.freq.some(l => l && l[1] === "Ana Teste Souza" && l.includes("P")),
    dataGravada: !!(R.profCopia && R.profCopia.ultimaEm && R.profCopia.total > 0),
    caixaHoje: /Última cópia: hoje/.test(R.caixaDepois),
    lembrete14semAviso: !/Cópia de segurança:/.test(R.aviso14),
    lembrete7comAviso: /Cópia de segurança:.*há 10 dias/.test(R.aviso7),
    gavetaNosAjustes: R.gaveta });
  console.log("prints em", PASTA);
  console.log("erros", erros1, erros2); await b.close(); })();
