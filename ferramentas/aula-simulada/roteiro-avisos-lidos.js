/* 🧪 Roteiro (25/12/2026): 📣 regra "aviso lido e confirmado" + o que mudou hoje.
   A) aluno que chega com a aula já começada: aviso ⏰ (1 min e meio de avatar), ✅ Li e entendi fica gravado, avatar com 90 s
   B) sem aula: nenhum aviso, avatar com 240 s
   C) professor: cartão 📣 com as novidades, uma vez só (prof/avisosLidos)
   D) 🎟️ visita de outra série: a tarefa feita na aula do 6º A vale presença (P 🎟️) na última aula do 9º A que ele perdeu */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const ymd = dt => dt.toLocaleDateString("sv-SE");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje(), ag = Date.now(), erros = [];
  const P2 = process.env.PARTE === "2";   // parte 2 (visita: D e E): roteiro-avisos-lidos-2.js
  const entrar = async cod => { const al = await T.pagina(b, "aluno"); await al.goto(T.BASE + "/#/serie/9"); await T.comAvisos(al); await al.reload(); await al.waitForTimeout(2000);
    await al.locator('label.opt-turma:has(input[value="9A"])').click(); await al.locator("#c1").fill(cod); await al.locator("#bcont").click(); await al.waitForTimeout(2000);
    await al.locator("#sim").click().catch(() => {}); await al.waitForTimeout(3000); erros.push(...al.erros); return al; };
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, iniciadaEm: ag - 600000, espera: false, largadaEm: ag - 300000, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3" },
    "progresso/sim2_sexo": { alunoId: "sim2", turma: "9A", sexo: "m" }, "progresso/sim3_sexo": { alunoId: "sim3", turma: "9A", sexo: "f" } });
  if (!P2) {
  // A
  const a1 = await entrar("1002");
  const txt = await a1.locator("dialog.aviso-lido").innerText().catch(() => "");
  conf(/A aula já começou/.test(txt) && /1 minuto e meio/.test(txt), "A) aviso ⏰ bem visível para quem chegou com a aula começada");
  await a1.screenshot({ path: "/tmp/aviso-lido-aluno.png" });
  await a1.keyboard.press("Escape"); await a1.waitForTimeout(400);
  conf(await a1.locator("dialog.aviso-lido[open]").count() === 1, "A) o Esc não fecha: precisa tocar em ✅ Li e entendi");
  await a1.locator(".aviso-lido .al-ok").click(); await a1.waitForSelector("#av-s", { timeout: 15000 }).catch(() => {});
  const s1 = +(await a1.locator("#av-s").innerText().catch(() => "0"));
  conf(s1 > 0 && s1 <= 90, "A) avatar com 1 min e meio (" + s1 + " s)");
  let L = await T.loja(); conf(Object.keys((L["progresso/sim2_avisos"] || {}).lidos || {}).some(k => k.startsWith("avatar-atrasado-")), "A) a confirmação fica gravada (progresso/<aluno>_avisos)");
  // B
  await T.semear({ "config/hoje_9A": { dia: "2020-01-01", iniciadaDia: "" } });
  const a2 = await entrar("1003");
  const tB = await a2.locator("dialog.aviso-lido").innerText().catch(() => ""); conf(/presença é marcada/.test(tB) && !/já começou/.test(tB), "B) sem aula: só o aviso da presença, nada de atraso"); await a2.locator(".aviso-lido .al-ok").click(); await a2.waitForTimeout(2000);
  await a2.waitForSelector("#av-s", { timeout: 15000 }).catch(() => {}); const s2 = +(await a2.locator("#av-s").innerText().catch(() => "0")); conf(s2 > 200, "B) sem aula: avatar com 4 minutos (" + s2 + " s)");
  // C
  const pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/painel/convidados"); await T.comAvisos(pr); await pr.reload(); await pr.waitForTimeout(3000); await T.fecharJanelas(pr);
  for (let i = 0; i < 25 && !(await pr.locator("dialog.aviso-lido").count()); i++) { await T.fecharJanelas(pr); await pr.waitForTimeout(1000); }
  const nov = await pr.locator("dialog.aviso-lido .al-item").count();
  conf(nov >= 5 && /Sala de convidados/.test(await pr.locator("dialog.aviso-lido").innerText()), "C) professor: cartão 📣 com as novidades (" + nov + ")");
  await pr.screenshot({ path: "/tmp/aviso-lido-prof.png" });
  await pr.locator(".aviso-lido .al-ok").click(); await pr.waitForTimeout(1500);
  L = await T.loja(); conf(Object.keys((L["prof/avisosLidos"] || {}).lidos || {}).length >= 5, "C) confirmação em prof/avisosLidos");
  await pr.reload(); await pr.waitForTimeout(6000); await T.fecharJanelas(pr); await pr.waitForTimeout(3000);
  conf(await pr.locator("dialog.aviso-lido").count() === 0, "C) depois de confirmar, não aparece de novo");
  erros.push(...pr.erros);
  } else {
  // D: sim1 (9º A, segunda) faltou na última segunda e assistiu à aula do 6º A na quinta seguinte
  const hj = new Date(d + "T12:00:00"); let qui = new Date(hj); qui.setDate(hj.getDate() - 1); while (qui.getDay() !== 4) qui.setDate(qui.getDate() - 1);
  const seg = new Date(qui); seg.setDate(qui.getDate() - 3); const V = ymd(qui), S = ymd(seg);
  const alunos = (await T.loja())["alunos/sim1"] || {};
  await T.semear({ "alunos/sim1": Object.assign({}, alunos, { visitas: { [V]: { turma: "6A", em: ag } } }),
    ["progresso/sim1_informatica-6ano-4bim_m4"]: { alunoId: "sim1", turma: "9A", aid: "informatica-6ano-4bim", mid: "m4", basico: 5, basicoOk: true, basicoOkEm: { [V]: ag }, dias: { [V]: ag } },
    ["progresso/sim2_informatica-9ano-4bim_m3"]: { alunoId: "sim2", turma: "9A", aid: "informatica-9ano-4bim", mid: "m3", basico: 5, basicoOk: true, basicoOkEm: { [S]: ag }, dias: { [S]: ag } } });
  const p2 = await T.professor(b, "#/painel/diario/9A/frequencia"); await p2.waitForTimeout(4000); await T.fecharJanelas(p2);
  const cel = await p2.evaluate(S => { const th = [...document.querySelectorAll(".pp-freq thead th")], i = th.findIndex(x => x.textContent.startsWith(S.slice(8, 10) + "/" + S.slice(5, 7)));
    const tr = [...document.querySelectorAll(".pp-freq tbody tr")].find(r => /Ana/.test(r.textContent)); return i < 0 || !tr ? "não achou " + i : tr.children[i].innerText + " | " + (tr.children[i].querySelector("[title]") || {}).title; }, S);
  conf(/P/.test(cel) && /🎟️/.test(cel) && /6º A/.test(cel), "D) 🎟️ a visita ao 6º A vale presença na aula de " + S.slice(8) + "/" + S.slice(5, 7) + " do 9º A: " + cel);
  // D2: na segunda anterior ninguém teve aula nem chamada (feriado sem registro): a 2ª visita não inventa aula lá (senão a turma toda levaria falta)
  const menos = (x, n) => { const y = new Date(x + "T12:00:00"); y.setDate(y.getDate() - n); return ymd(y); }, S0 = menos(S, 7), V0 = menos(V, 7);
  await T.semear({ "alunos/sim1": Object.assign({}, alunos, { visitas: { [V]: { turma: "6A", em: ag }, [V0]: { turma: "6A", em: ag } } }),
    ["progresso/sim1_informatica-6ano-4bim_m4"]: { alunoId: "sim1", turma: "9A", aid: "informatica-6ano-4bim", mid: "m4", basico: 5, basicoOk: true, basicoOkEm: { [V]: ag }, dias: { [V]: ag, [V0]: ag } },
    ["progresso/sim1_entrada"]: { alunoId: "sim1", turma: "9A", tipo: "entrada", dias: { [V]: +new Date(V + "T14:00:00"), [V0]: +new Date(V0 + "T14:00:00") } },
    ["progresso/sim2_informatica-9ano-4bim_m3"]: { alunoId: "sim2", turma: "9A", aid: "informatica-9ano-4bim", mid: "m3", basico: 5, basicoOk: true, basicoOkEm: { [S]: ag }, dias: { [S]: ag } },
    // D3: a falta foi marcada à mão na chamada
    ["prof/diario/turmas/9A/aulas/" + S]: { data: S, presencas: { sim1: "F", sim2: "P" } } });
  const ler = async () => { await p2.reload(); await p2.waitForTimeout(5000); await T.fecharJanelas(p2); return p2.evaluate(() => ({ dias: [...document.querySelectorAll(".pp-freq thead th")].map(x => x.textContent.slice(0, 5)), ana: ([...document.querySelectorAll(".pp-freq tbody tr")].find(r => /Ana/.test(r.textContent)) || {}).innerText })); };
  const f = await ler(), br = x => x.slice(8) + "/" + x.slice(5, 7);
  conf(!f.dias.includes(br(S0)), "D2) dia sem aula nenhuma (" + br(S0) + ") não vira aula por causa da visita");
  const quadro = await p2.locator(".pp-outra-q").innerText().catch(() => ""); conf(/Ana Teste Souza/.test(quadro) && /segunda-feira/.test(quadro) && /quinta-feira/.test(quadro) && /Concluiu o Básico/.test(quadro) && /Conta como presente e com o visto/.test(quadro), "D3) 🗓️ Frequência: quadro em palavras: " + quadro.replace(/\s+/g, " ").slice(0, 420));
  await p2.locator(".pp-outra-q").scrollIntoViewIfNeeded().catch(() => {}); await p2.screenshot({ path: "/tmp/visita-frequencia.png" });
  await p2.evaluate(S => sessionStorage.setItem("painel:diario:9A", S), S); await p2.goto(T.BASE + "/#/painel/diario/9A/chamada"); await p2.waitForTimeout(3500); await T.fecharJanelas(p2);
  const ch = await p2.locator("body").innerText(); conf(/Faltou aqui, mas fez a aula em outra turma/.test(ch) && /faltou nesta aula e fez a aula do 6º A na quinta-feira/.test(ch), "D3) ✅ Chamada: escrito por extenso no dia da falta");
  await p2.locator(".pp-outra-t").first().scrollIntoViewIfNeeded().catch(() => {}); await p2.screenshot({ path: "/tmp/visita-chamada.png" });
  await p2.goto(T.BASE + "/#/painel/diario/9A/registro"); await p2.waitForTimeout(3500); conf(/fez a aula do 6º A na quinta-feira/.test(await p2.locator(".pp-reg").innerText().catch(() => "")), "D3) 📝 Registro das aulas: escrito por extenso");
  conf(/🎟️/.test(f.ana || ""), "D3) falta marcada à mão: a visita vale mesmo assim: " + (f.ana || "").replace(/\s+/g, " "));
  await p2.goto(T.BASE + "/#/painel/relatorio/sim1/bim"); await p2.waitForTimeout(6000); await T.fecharJanelas(p2);
  const rel = await p2.evaluate(() => [...document.querySelectorAll("h3")].filter(x => x.querySelector(".rel-pres")).map(x => x.innerText.replace(/\s+/g, " ")));
  conf(rel.some(x => x.includes(br(S)) && /Faltou nesta aula, mas fez a aula do 6º A/.test(x)) && rel.some(x => x.includes(br(V)) && /no lugar da aula de/.test(x)), "D4) 📄 relatório igual ao diário: " + JSON.stringify(rel));
  // E: quem JÁ estava no portal recebe o aviso 🎟️ quando o professor inclui (até 30 s); quem frequenta outra turma sempre (🏫) não recebe
  await T.semear({ "config/liberar_9A": { outra: { sim2: "6A" } } });
  const v1 = await T.aluno(b, 1); await T.comAvisos(v1); await v1.reload(); await v1.waitForTimeout(5000);
  conf(await v1.locator("dialog.aviso-lido").count() === 0, "E) 🏫 frequenta outra turma sempre: sem aviso de visita");
  await T.semear({ "config/liberar_9A": { outra: { sim1: "6A" }, outraDia: { sim1: d } } });
  const v2 = await T.aluno(b, 0); await T.comAvisos(v2); await v2.reload(); await v2.waitForSelector("dialog.aviso-lido", { timeout: 40000 }).catch(() => {}); await v2.waitForTimeout(31000);
  conf(await v2.locator("dialog.aviso-lido").count() === 1 && /aula do 6º A/.test(await v2.locator("dialog.aviso-lido").innerText()), "E) 🎟️ visitante de hoje que já estava no portal: recebe o aviso, uma vez só");
  erros.push(...v1.erros, ...v2.erros);
  erros.push(...p2.erros);
  }
  conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();
