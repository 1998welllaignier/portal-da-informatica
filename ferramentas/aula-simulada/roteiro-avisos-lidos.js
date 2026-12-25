/* 🧪 Roteiro (25/12/2026): 📣 regra "aviso lido e confirmado" + o que mudou hoje.
   A) aluno que chega com a aula já começada: aviso ⏰ (1 min e meio de avatar), ✅ Li e entendi fica gravado, avatar com 90 s
   B) sem aula: nenhum aviso, avatar com 240 s
   C) professor: cartão 📣 com as novidades, uma vez só (prof/avisosLidos)
   D) 🎟️ visita de outra série: a tarefa feita na aula do 6º A vale presença (P 🎟️) na última aula do 9º A que ele perdeu */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const ymd = dt => dt.toLocaleDateString("sv-SE");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje(), ag = Date.now(), erros = [];
  const entrar = async cod => { const al = await T.pagina(b, "aluno"); await al.goto(T.BASE + "/#/serie/9"); await T.comAvisos(al); await al.reload(); await al.waitForTimeout(2000);
    await al.locator('label.opt-turma:has(input[value="9A"])').click(); await al.locator("#c1").fill(cod); await al.locator("#bcont").click(); await al.waitForTimeout(2000);
    await al.locator("#sim").click().catch(() => {}); await al.waitForTimeout(3000); erros.push(...al.erros); return al; };
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, iniciadaEm: ag - 600000, espera: false, largadaEm: ag - 300000, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3" },
    "progresso/sim2_sexo": { alunoId: "sim2", turma: "9A", sexo: "m" }, "progresso/sim3_sexo": { alunoId: "sim3", turma: "9A", sexo: "f" } });
  // A
  const a1 = await entrar("1002");
  const txt = await a1.locator("dialog.aviso-lido").innerText().catch(() => "");
  conf(/A aula já começou/.test(txt) && /1 minuto e meio/.test(txt), "A) aviso ⏰ bem visível para quem chegou com a aula começada");
  await a1.screenshot({ path: "/tmp/aviso-lido-aluno.png" });
  await a1.keyboard.press("Escape"); await a1.waitForTimeout(400);
  conf(await a1.locator("dialog.aviso-lido[open]").count() === 1, "A) o Esc não fecha: precisa tocar em ✅ Li e entendi");
  await a1.locator(".aviso-lido .al-ok").click(); await a1.waitForTimeout(2500);
  const s1 = +(await a1.locator("#av-s").innerText().catch(() => "0"));
  conf(s1 > 0 && s1 <= 90, "A) avatar com 1 min e meio (" + s1 + " s)");
  let L = await T.loja(); conf(Object.keys((L["progresso/sim2_avisos"] || {}).lidos || {}).some(k => k.startsWith("avatar-atrasado-")), "A) a confirmação fica gravada (progresso/<aluno>_avisos)");
  // B
  await T.semear({ "config/hoje_9A": { dia: "2020-01-01", iniciadaDia: "" } });
  const a2 = await entrar("1003");
  conf(await a2.locator("dialog.aviso-lido").count() === 0, "B) sem aula: nenhum aviso");
  const s2 = +(await a2.locator("#av-s").innerText().catch(() => "0")); conf(s2 > 200, "B) sem aula: avatar com 4 minutos (" + s2 + " s)");
  // C
  const pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/painel/convidados"); await T.comAvisos(pr); await pr.reload(); await pr.waitForTimeout(3000); await T.fecharJanelas(pr);
  await pr.waitForSelector("dialog.aviso-lido", { timeout: 15000 }).catch(() => {});
  const nov = await pr.locator("dialog.aviso-lido .al-item").count();
  conf(nov >= 5 && /Sala de convidados/.test(await pr.locator("dialog.aviso-lido").innerText()), "C) professor: cartão 📣 com as novidades (" + nov + ")");
  await pr.screenshot({ path: "/tmp/aviso-lido-prof.png" });
  await pr.locator(".aviso-lido .al-ok").click(); await pr.waitForTimeout(1500);
  L = await T.loja(); conf(Object.keys((L["prof/avisosLidos"] || {}).lidos || {}).length >= 5, "C) confirmação em prof/avisosLidos");
  await pr.reload(); await pr.waitForTimeout(6000); await T.fecharJanelas(pr); await pr.waitForTimeout(3000);
  conf(await pr.locator("dialog.aviso-lido").count() === 0, "C) depois de confirmar, não aparece de novo");
  erros.push(...pr.erros);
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
  erros.push(...p2.erros); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();
