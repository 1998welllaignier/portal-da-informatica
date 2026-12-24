/* 🧪 Roteiro (24/12/2026, varredura do dia a dia): 🧰 Ferramentas da aula › ⬜ Quadro para a turma → o professor risca →
   o risco aparece no computador do aluno, onde ele estiver no portal; "⏹ Parar e liberar" solta o aluno. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true } });
  const al = await T.aluno(b, 0); await al.waitForTimeout(2000); await T.fecharJanelas(al);
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2500);
  const bt = prof.locator('.pp-mesa:not([hidden]) [data-ms="quadro"], .pp-cx-b:visible:has-text("Quadro para a turma")').first();
  console.log("botão ⬜ Quadro para a turma na barra:", await bt.count());
  await bt.click(); await prof.waitForTimeout(1500);
  const cv = prof.locator(".lousa-quadro canvas").last(); const bb = await cv.boundingBox();
  console.log("quadro aberto no professor:", !!bb);
  await prof.mouse.move(bb.x + bb.width * .3, bb.y + bb.height * .4); await prof.mouse.down();
  for (let i = 1; i <= 20; i++) await prof.mouse.move(bb.x + bb.width * (.3 + i * .02), bb.y + bb.height * .5, { steps: 2 });
  await prof.mouse.up(); await prof.waitForTimeout(3500);
  const st = await al.evaluate(() => { const d = document.querySelector(".sala-dlg"); return d && d.open ? "aberta" : "não"; });
  console.log("janela do quadro no aluno:", st);
  const ent = al.locator(".sala-entrar button"); if (await ent.count()) { await ent.first().click().catch(() => {}); await al.waitForTimeout(1500); }
  const px = await al.evaluate(() => { const c = document.querySelector("canvas.sala-quadro-cv"); if (!c || !c.width) return -1; const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0 && (d[i] < 200 || d[i + 1] < 200 || d[i + 2] < 200)) n++; return n; });
  console.log("risco no aluno (pixels):", px, px > 50 ? "OK" : "FALHOU");
  await prof.locator(".sala-quadro-tag button").click().catch(e => console.log("sem botão parar", e.message)); await prof.waitForTimeout(3500);
  console.log("aluno liberado:", await al.evaluate(() => { const d = document.querySelector(".sala-dlg"); return !(d && d.open) ? "sim" : "NÃO"; }));
  console.log("erros", prof.erros, al.erros); await b.close(); })();
