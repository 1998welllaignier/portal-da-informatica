// tira as 3 telas; CSS=arquivo opcional injetado (o "depois")
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js");
const fs = require("fs"); const CSS = process.env.CSS ? fs.readFileSync(process.env.CSS, "utf8") : ""; const PFX = process.env.PFX || "antes";
const OUT = process.env.OUT || "/tmp/"; const AP = process.env.AP || "informatica-9ano-4bim";
(async () => { const b = await chromium.launch();
  const css = async a => { await a.evaluate(() => { [...document.querySelectorAll("button")].filter(b => /OK, entendi/.test(b.textContent)).forEach(b => b.click()); const sm = [...document.querySelectorAll("a,button")].find(x => /Saiba mais/.test(x.textContent)); if (sm) { const box = sm.parentElement; const x = [...box.querySelectorAll("button")].find(y => y !== sm); if (x) x.click(); } }); await a.waitForTimeout(300); if (CSS) await a.addStyleTag({ content: CSS }); await a.evaluate(() => document.querySelectorAll(".tema-neve,.neve,[class*=floco]").forEach(e => e.remove())); await a.waitForTimeout(700); };
  const VP = { width: 1366, height: 1000 };
  await T.semear(); let a = await T.aluno(b, 0, VP); await a.evaluate(() => localStorage.setItem("pp-tema", "nenhum")); await a.reload(); await a.waitForTimeout(4000);
  await css(a); await a.screenshot({ path: OUT + PFX + "-espera.png" }); await a.context().close();
  await T.semear({ "config/hoje_9A": null, "config/geral": { modoAula: false, salaEspera: false } });
  a = await T.aluno(b, 1, VP); await a.evaluate(() => localStorage.setItem("pp-tema", "nenhum")); await a.reload(); await a.waitForTimeout(2000);
  await a.goto(T.BASE + "/#/apostila/" + AP); await a.waitForTimeout(3500); await css(a);
  await a.screenshot({ path: OUT + PFX + "-lista.png" }); console.log("lista", await a.evaluate(() => location.hash));
  await a.goto(T.BASE + "/#/missao/" + AP + "/m3"); await a.waitForTimeout(4000); await css(a);
  await a.screenshot({ path: OUT + PFX + "-missao.png" }); console.log("missao", await a.evaluate(() => location.hash));
  console.log("erros", a.erros); await b.close(); })();
