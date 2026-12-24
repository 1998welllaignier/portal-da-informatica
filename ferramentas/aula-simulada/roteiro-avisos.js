/* 🧪 Roteiro (24/12/2026): 📢 avisos programados — por turma/série/todas, com datas; faixa no lobby do aluno da turma certa,
   chave 📢 na 🎛️ Mesa da aula pula o aviso nesta aula, e a tela ⚙️ Configurar › 📢 Avisos cria e salva. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const d = T.hoje(), mais = n => new Date(new Date(d + "T12:00:00").getTime() + n * 864e5).toISOString().slice(0, 10);
  const avisos = [
    { id: "a1", liga: true, faixa: "📢 Aviso do 6º ano", vid: "", video: true, de: d, ate: mais(3), para: "series", series: ["6"], turmas: [] },
    { id: "a2", liga: true, faixa: "📢 Prova na semana que vem, 9º A!", vid: "https://youtu.be/dQw4w9WgXcQ", video: true, de: d, ate: mais(3), para: "turmas", series: [], turmas: ["9A"] },
    { id: "a3", liga: true, faixa: "📢 Aviso futuro", vid: "", video: true, de: mais(5), ate: mais(9), para: "todas" } ];
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, avisos },
    "config/hoje_9A": { dia: d, iniciadaDia: d, iniciadaEm: Date.now() - 60000, espera: true, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "m3", travar: true } });
  const R = {};
  const al = await T.aluno(b, 0); await al.waitForTimeout(3500); await T.fecharJanelas(al);
  const faixa = () => al.evaluate(() => { const f = document.querySelector(".es-aviso-semana"); return f && !f.hidden ? f.textContent.trim() : "(sem faixa)"; });
  R.faixaAluno = await faixa();
  const prof = await T.professor(b, "#/painel/aula/9A", { width: 1366, height: 768 }); await prof.waitForTimeout(4500);
  R.regra = await prof.evaluate(([d, m5]) => { const A = window.PORTAL.avisoSemana, g = { avisos: [
      { faixa: "s6", para: "series", series: ["6"] }, { faixa: "t9A", para: "turmas", turmas: ["9A"], de: d }, { faixa: "fut", de: m5 }, { faixa: "todas" }] };
    return [A.deHoje(g, "6B", "6").faixa, A.deHoje(g, "9A", "9").faixa, A.deHoje(g, "7A", "7").faixa, (A.deHoje(g, "7A", "7", m5) || {}).faixa, A.deHoje({ avisos: [{ faixa: "x", liga: false }] }, "9A", "9")].join(" | "); }, [d, mais(5)]);
  const chave = () => prof.evaluate(() => { const x = document.querySelector('.pp-mesa [data-ms="aviso"]'); return x ? x.getAttribute("aria-checked") + " · " + x.querySelector("small").textContent : "SEM CHAVE"; });
  R.chaveMesa = await chave();
  await prof.locator('.pp-mesa [data-ms="aviso"]').click(); await prof.waitForTimeout(3000);
  R.chaveDepois = await chave(); R.avisoEmGravado = !!((await T.loja())["config/hoje_9A"] || {}).avisoEm;
  await al.waitForTimeout(2000); R.faixaDepois = await faixa();
  await prof.goto(T.BASE + "/#/painel/avisos"); await prof.waitForTimeout(3000);
  R.cartoes = await prof.locator(".av-card").count();
  await prof.locator("#av-novo").click(); await prof.waitForTimeout(300);
  const novo = prof.locator(".av-card").last();
  await novo.locator('[data-k="faixa"]').fill("📢 Feliz ano novo!"); await novo.locator('[data-k="faixa"]').dispatchEvent("change"); await prof.waitForTimeout(200);
  await prof.locator(".av-card").last().locator('.av-para[value="turmas"]').check(); await prof.waitForTimeout(200);
  await prof.locator(".av-card").last().locator('.av-tur[value="9B"]').check().catch(async () => { await prof.locator(".av-card").last().locator(".av-tur").first().check(); }); await prof.waitForTimeout(200);
  await prof.locator("#av-salvar").click(); await prof.waitForTimeout(2000);
  const g2 = (await T.loja())["config/geral"] || {}; R.salvos = (g2.avisos || []).length; R.ultimo = JSON.stringify((g2.avisos || []).slice(-1)[0] || {});
  R.CONFERE = { faixa_da_turma: /Prova na semana que vem/.test(R.faixaAluno), regra: R.regra === "s6 | t9A | todas | fut | ",
    mesa_pula: /^true/.test(R.chaveMesa) && /^false/.test(R.chaveDepois) && R.avisoEmGravado && R.faixaDepois === "(sem faixa)",
    tela_salva: R.cartoes === 3 && R.salvos === 4 && /Feliz ano novo/.test(R.ultimo) && /"para":"turmas"/.test(R.ultimo) };
  console.log(R); console.log("erros", prof.erros, al.erros); await b.close(); })();
