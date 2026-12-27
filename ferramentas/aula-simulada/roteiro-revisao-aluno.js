/* 🧪 Roteiro (27/12/2026): achados da REVISÃO COMPLETA na tela do aluno. "Nada volta ao estilo anterior sem a gente perceber."
   PARTE=menu|resto|placar|conteudo (sem nada: todas). Menu da missão acompanha a rolagem em 641 e 768 · missão de hoje no cartão grande · "Sem tema" sem gorro ·
   letra nova na espera e no Servidor · jogos sem código no horário certo · celular: barra numa linha, faixa do tema curta. */
const { chromium } = require("playwright"); const T = require("./turma.js"); const PARTE = process.env.PARTE || "menu,resto,placar,conteudo";
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}, AP = "informatica-9ano-4bim", d = T.hoje(); let erros = []; T.desvio.lembrar = true;
  const G = { modoAula: true, salaEspera: true, lobbyVivo: true }, H = x => Object.assign({ dia: d, iniciadaDia: d, iniciadaEm: Date.now() - 6e5, espera: false, largadaEm: Date.now() - 3e5, aid: AP, mid: "m3", titulo: "Missão 3", travar: true, fixo: true }, x);
  if (PARTE.includes("menu")) { await T.semear({ "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null, "config/tema": { modo: "nenhum" } });
    const p = await T.aluno(b, 0, { width: 1366, height: 768 }); await p.waitForTimeout(1000);
    for (const m of ["m1", "m2", "m3", "m4"]) { await p.setViewportSize({ width: 1366, height: 768 }); await p.goto(T.BASE + "/#/missao/" + AP + "/" + m); await p.waitForTimeout(1500); await T.fecharJanelas(p);
      for (const h of [768, 641]) { await p.setViewportSize({ width: 1366, height: h }); await p.waitForTimeout(500);
        const x = await p.evaluate(() => { const n = document.querySelector(".mis-nav"); return { h: n.offsetHeight, max: innerHeight - 86, c: n.className, itens: n.querySelectorAll(".mn-trilha li").length, some: [...n.querySelectorAll(".mn-trilha li, .mn-med p, .mn-status li")].filter(e => !e.offsetHeight).length }; });
        R[m + "_" + h] = x; C[m + "_" + h + "_acompanha"] = !/solta/.test(x.c) && x.h <= x.max && x.some === 0; await p.screenshot({ path: `/tmp/rv-menu-${m}-${h}.png` }); } }
    erros = erros.concat(p.erros); await p.context().close(); }
  if (PARTE.includes("resto")) { await T.semear({ "config/geral": G, "config/tema": { modo: "nenhum" }, "config/hoje_9A": H() });
    const p = await T.aluno(b, 1, { width: 1366, height: 768 }); await p.waitForTimeout(3000); await T.fecharJanelas(p); await p.goto(T.BASE + "/#/apostila/" + AP); await p.waitForTimeout(1800); await T.fecharJanelas(p);
    R.cartao = await p.evaluate(() => { const x = document.querySelector(".bt-hoje"); return x ? x.innerText.replace(/\s+/g, " ") + " → " + x.getAttribute("href") : ""; }); C.missaoDeHojeNoCartao = /Miss[ãa]o de hoje/i.test(R.cartao) && /\/m3$/.test(R.cartao);
    C.semTemaSemGorro = await p.evaluate(() => !document.querySelector(".av-enf") && !/tema-natal/.test(document.documentElement.className)); await p.screenshot({ path: "/tmp/rv-lista.png" });
    // 📱 celular
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(500); R.barraCel = await p.evaluate(() => document.querySelector("#topbar").offsetHeight); C.barraUmaLinha = R.barraCel <= 62; await p.screenshot({ path: "/tmp/rv-lista-cel.png" });
    // 🎮 jogos sem código: a hora vem da mesma conta das tarefas
    const K = [["feriado", "2026-09-07T13:40:00-03:00", 0], ["aula9A", "2026-11-23T13:40:00-03:00", 1], ["fimDeSemana", "2026-11-22T13:40:00-03:00", 0], ["ferias", "2027-01-21T13:40:00-03:00", 0], ["turmaDeTeste", "2026-11-27T14:30:00-03:00", 0]];
    R.jogos = {}; for (const [k, q, fecha] of K) { const ctx = await b.newContext({ viewport: { width: 1000, height: 700 }, timezoneId: "America/Belem" }), z = await ctx.newPage(); await z.clock.setFixedTime(new Date(q)); await z.goto(T.BASE + "/#/jogar"); await z.waitForTimeout(2500);
      const tx = (await z.locator("#app").innerText()).replace(/\s+/g, " "); R.jogos[k] = tx.slice(0, 140); C["jogos_" + k] = /hor[áa]rio de aula|hora da aula|fechad|durante a aula/i.test(tx) === !!fecha; await ctx.close(); }
    erros = erros.concat(p.erros); await p.context().close();
    // 🔤 letra nova na sala de espera, no primeiro tema da data e depois do "Sem tema"
    await T.semear({ "config/geral": G, "config/tema": { modo: "nenhum" } }); const e = await T.aluno(b, 0, { width: 1366, height: 641 }); await e.waitForTimeout(4000); await T.fecharJanelas(e);
    R.letra = await e.evaluate(() => [...new Set([...document.querySelectorAll(".es-lobby *")].filter(x => x.offsetHeight && [...x.childNodes].some(n => n.nodeType === 3 && /[a-z]{3}/i.test(n.nodeValue))).map(x => getComputedStyle(x).fontFamily.split(",")[0].replace(/"/g, "")))]);
    C.letraNova = R.letra.length > 0 && !R.letra.includes("Poppins"); C.esperaSemGorro = await e.evaluate(() => !document.querySelector(".av-enf")); await e.screenshot({ path: "/tmp/rv-espera.png" }); erros = erros.concat(e.erros); await e.context().close(); }
  if (PARTE.includes("placar")) { await T.semear({ "config/geral": G, "config/tema": { modo: "natal" }, "config/hoje_9A": H() });   // 📱 o placar aberto não cobre a 🧰; a faixa do tema não empurra a tarefa
    const pr = await T.professor(b, "#/painel/placar/9A"); await pr.waitForTimeout(2500); const p = await T.aluno(b, 0, { width: 390, height: 844 }); await p.waitForTimeout(1500); await p.goto(T.BASE + "/#/missao/" + AP + "/m3"); await p.waitForTimeout(4500); await T.fecharJanelas(p);
    await p.evaluate(() => { const x = document.querySelector(".cx-bl-ok"); x && x.click(); }); await p.waitForTimeout(500); C.placarApareceu = await p.locator(".plb-bola").count() === 1; await p.screenshot({ path: "/tmp/rv-placar-cel.png" });
    R.titulo = await p.evaluate(() => Math.round(document.querySelector(".pag-cab h1").getBoundingClientRect().top + scrollY)); C.tarefaNaoDesce = R.titulo < 260;
    C.caixaToca = await p.locator(".trilho .tr-cab").click({ timeout: 2500 }).then(() => true).catch(() => false); erros = erros.concat(pr.erros, p.erros); }
  if (PARTE.includes("conteudo")) { await T.semear({ "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null, "config/tema": { modo: "nenhum" } });   // ⭐ Bônus e 👾 Chefão mostravam "undefined"; menu de 2027 (mais etapas) em 641; folha impressa sem a 🧰
    const p = await T.professor(b, "#/painel", { width: 1366, height: 641 });
    for (const [ap, m, pg, k] of [["informatica-6ano-4bim", "m2", "bonus", "bonus"], ["informatica-6ano-2027-1bim", "rv", "chefao", "chefao"], ["informatica-6ano-2027-1bim", "m1", "basico", "menu27"]]) { await p.goto(T.BASE + "/#/testar/" + ap + "/" + m); await p.waitForTimeout(2500); await T.fecharJanelas(p);
      await p.evaluate(([a, m, pg]) => { const P = PORTAL, { pages } = P.montarMissao(a, m), g = P.getProg(a); pages.forEach(x => { if (x.tipo === "leitura") g.visitas[m + "/" + x.id] = Date.now(); if (x.id !== pg) (x.atividades || []).forEach(y => { g.atv[y.id] = { status: "certo", quando: Date.now() }; }); }); P.setProg(a, g); location.hash = `#/missao/${a}/${m}/${pg}`; }, [ap, m, pg]); await p.waitForTimeout(1500);
      const x = await p.evaluate(() => { dispatchEvent(new Event("resize")); return { t: (document.querySelector(".nivel-info") || {}).innerText || "", u: /undefined/.test(document.querySelector(".mis-pag").innerText), solta: document.querySelector(".mis-nav").classList.contains("solta") }; }); R[k] = x; C[k] = !x.u && !x.solta && (k === "menu27" || x.t.length > 30); }
    await p.goto(T.BASE + "/#/missao/informatica-6ano-2027-1bim/m1/relatorio"); await p.waitForTimeout(1500); await p.emulateMedia({ media: "print" }); C.folhaSemCaixa = await p.evaluate(() => ![...document.querySelectorAll(".trilho, .cx-balao, .mus-ui")].some(e => e.checkVisibility())); erros = erros.concat(p.erros); }
  console.log(JSON.stringify(R, null, 1)); console.log("CONFERE", C); console.log("erros", erros); await b.close(); if (Object.values(C).some(x => !x) || erros.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
