/* 🧪 Roteiro (24/12/2026): 🎮 jogos para convidados — cartão na página inicial, #/jogar abre os jogos de sozinho sem código
   (recorde e nome só no navegador, nada no Firebase) e fecha no horário de aula e com a Sala de jogos fora da aula fechada. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const R = {};
  await T.semear({ "config/geral": { ajustes: { salaFora: true } } });
  const relogio = iso => `(() => { const base = new Date("${iso}").getTime(), t0 = Date.now(), D = Date; class F extends D { constructor(...a) { if (a.length) super(...a); else super(base + (D.now() - t0)); } static now() { return base + (D.now() - t0); } } window.Date = F; })()`;
  const nova = async iso => { const pg = await T.pagina(b, "conv"); await pg.context().addInitScript(relogio(iso)); return pg; };
  // hora fora de aula: domingo 10h (relógio falso)
  const p = await nova("2026-12-27T13:00:00Z"); const erros = p.erros;
  await p.goto(T.BASE + "/#/"); await p.waitForTimeout(2500);
  R.cartao = await p.locator('a.ij-jogar[href="#/jogar"]').count();
  await p.locator("a.ij-jogar").click(); await p.waitForTimeout(3000);
  R.jogos = await p.locator(".jogos5-box button, .jogos5-box a").count();
  R.nome = await p.locator("#cv-nome").count();
  const antes = Object.keys(await T.loja()).length;
  await p.locator("#cv-nome").fill("Tio Well"); await p.locator("#cv-nome").dispatchEvent("change");
  R.nomeGuardado = await p.evaluate(() => (JSON.parse(localStorage.getItem("portal:convidado") || "{}")).nome);
  await p.locator(".jogos5-box button").first().click().catch(() => {}); await p.waitForTimeout(2500);
  R.abriuJogo = await p.evaluate(() => document.querySelectorAll(".jogos5-box canvas, .jogos5-box [class*=jg-], dialog[open]").length > 0);
  R.nadaNoFirebase = Object.keys(await T.loja()).length === antes;
  // horário de aula: quinta 13h40 (6º A às 13:30)
  const p2 = await nova("2026-12-10T16:40:00Z"); await p2.goto(T.BASE + "/#/jogar"); await p2.waitForTimeout(3000);
  R.fechadoNaAula = /horário de aula/.test(await p2.locator(".tela").innerText().catch(() => "")) && await p2.locator(".jogos5-box").count() === 0;
  // 27/12/2026: a mesma hora nas férias (24/12, depois do fim das aulas): aberto
  { const p4 = await nova("2026-12-24T16:40:00Z"); await p4.goto(T.BASE + "/#/jogar"); await p4.waitForTimeout(3000); R.abertoNasFerias = await p4.locator(".jogos5-box").count() === 1; await p4.close(); }
  // professor fechou a Sala de jogos fora da aula
  await T.semear({ "config/geral": { ajustes: { salaFora: false } } });
  const p3 = await nova("2026-12-27T13:00:00Z"); await p3.goto(T.BASE + "/#/jogar"); await p3.waitForTimeout(3500);
  R.fechadoPeloProfessor = /fechados por enquanto/.test(await p3.locator(".tela").innerText().catch(() => ""));
  R.CONFERE = { cartao: R.cartao === 1, abre: R.jogos > 3 && R.nome === 1 && R.nomeGuardado === "Tio Well", semFirebase: R.nadaNoFirebase, abertoNasFerias: R.abertoNasFerias, fechaNaAula: R.fechadoNaAula, fechaProfessor: R.fechadoPeloProfessor };
  console.log(R); console.log("erros", erros); await b.close(); })();
