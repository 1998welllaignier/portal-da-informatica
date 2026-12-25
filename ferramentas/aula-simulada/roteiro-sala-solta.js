/* 🧪 Roteiro (25/12/2026): 🚦 a sala de espera solta sozinha se o painel ficar 10 min sem sinal (config/vivo_<turma>). */
const { chromium } = require("playwright"); const T = require("./turma.js"); const MIN = 60000;
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje(), ini = Date.now() - 14 * MIN;
  const hoje = { dia: d, iniciadaDia: d, iniciadaEm: ini, espera: true, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3", travar: true }, S = x => T.semear(Object.assign({ "config/geral": { modoAula: true, salaEspera: true }, "config/hoje_9A": hoje }, x));
  // 1) painel com sinal há 2 min: ninguém solta
  await S({ "config/vivo_9A": { dia: d, ini, em: Date.now() - 2 * MIN } });
  const a = await T.aluno(b, 0); await a.waitForTimeout(3500); conf(/#\/espera/.test(a.url()) && await a.locator(".es-cards").count() === 1, "painel com sinal: continua na sala de espera"); await a.close();
  // 2) registro de OUTRO início (aula reiniciada): não solta
  await S({ "config/vivo_9A": { dia: d, ini: ini - 60 * MIN, em: Date.now() - 50 * MIN } });
  const a2 = await T.aluno(b, 1); await a2.waitForTimeout(3500); conf(/#\/espera/.test(a2.url()), "sinal velho, de outro início de aula: não solta"); await a2.close();
  // 3) o aluno está na sala quando o último sinal completa 10 min: solta, com aviso, e a missão abre
  await S({ "config/vivo_9A": { dia: d, ini, em: Date.now() - 9.6 * MIN } });
  const c = await T.aluno(b, 2); await T.comAvisos(c); await c.goto(T.BASE + "/#/espera"); await c.reload(); await c.waitForSelector("dialog.aviso-lido[open]", { timeout: 60000 }).catch(() => {});
  const t = (await c.locator("dialog.aviso-lido").allInnerTexts()).join(" "); conf(/As tarefas abriram sozinhas/.test(t), "10 min sem sinal: aviso ao aluno"); await c.waitForTimeout(3000);
  conf(/#\/missao\/informatica-9ano-4bim\/m3/.test(c.url()), "a sala soltou: " + c.url().split("#")[1]);
  await c.goto(T.BASE + "/#/missao/informatica-9ano-4bim/m3"); await c.waitForTimeout(2000); const e = await c.evaluate(() => window.PORTAL.trava.estado(window.PORTAL.sess.get(), "m3")); conf(e.aberta === true, "as tarefas da missão estão abertas");
  // 4) o professor volta: a largada fica registrada na hora em que soltou, com aviso
  const pr = await T.pagina(b, "prof"); await pr.goto(T.BASE + "/#/"); await T.comAvisos(pr); await pr.goto(T.BASE + "/#/painel/aula/9A"); await pr.reload();
  let L = {}; for (let i = 0; i < 20; i++) { await pr.waitForTimeout(1000); L = await T.loja(); if (L["config/hoje_9A"].largadaEm) break; }
  const lg = L["config/hoje_9A"].largadaEm, em = L["config/vivo_9A"].em; conf(lg && Math.abs(lg - (em + 10 * MIN)) < 2000, "professor voltou: largada registrada na hora em que a sala soltou");
  await pr.waitForTimeout(1500); conf(/abriu sozinha/.test((await pr.locator("dialog.aviso-lido").allInnerTexts()).join(" ")), "professor voltou: recebe o aviso"); await pr.close();
  // 5) painel aberto na espera: grava o sinal sozinho
  await S({ "config/vivo_9A": { dia: "2020-01-01" } }); const p2 = await T.professor(b, "#/painel/aula/9A"); await p2.waitForTimeout(8000); L = await T.loja(); conf(L["config/vivo_9A"].dia === d && L["config/vivo_9A"].ini === ini, "painel aberto: grava o sinal desta aula"); conf(!L["config/hoje_9A"].largadaEm, "…e não solta a turma");
  const er = [...c.erros, ...pr.erros, ...p2.erros]; conf(!er.length, "sem erros de JavaScript " + JSON.stringify(er).slice(0, 300)); console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();
