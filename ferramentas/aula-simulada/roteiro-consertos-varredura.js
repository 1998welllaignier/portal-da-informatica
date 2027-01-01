/* 🧪 Roteiro (26/12/2026, resto da 🔍 varredura): ▶ resumo que leva à tarefa que falta, 🧩 ícones dos blocos no próprio portal, 🧍 avatar com um relógio só,
   ⌨️ jogos de teclado marcados no celular, ❓ ajuda curta da aba Aula, ⚙️ Configurar na última parte usada e 🏛️ SIGE só em semana com aula. PARTE=2 (roteiro-consertos-varredura-2.js): o painel. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; }; const un = s => String(s || "").replace(/\s+/g, " ").trim();
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), erros = [];
  await T.semear({ "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null });
  if (process.env.PARTE !== "2") {
  // ▶ resumo
  const a = await T.aluno(b, 0), aid = "informatica-9ano-4bim", vai = async h => { await a.evaluate(h => { location.hash = h; }, h); await a.waitForTimeout(1500); await T.fecharJanelas(a); };
  await vai(`#/missao/${aid}/m1/comecar`); await vai(`#/missao/${aid}/m1/relatorio`); await a.waitForSelector(".rel-fim-nao");
  let t = un(await a.locator(".rel-fim-nao").first().innerText()); conf(/\(0 de \d+\)/.test(t) && !/Falta pouco/.test(t), "com 0 feitas, não diz “Falta pouco!”: " + t);
  conf(await a.locator(".rel-cont").count() === 2 && await a.locator(".r-lista li:not(.r-ok) .r-ir").count() > 5 && await a.locator(".r-lista li.r-ok .r-ir").count() === 0, "só as linhas que faltam levam à tarefa");
  conf(await a.locator(".cx-balao").count() === 0, "o balão da 🧰 não cobre o resumo"); await a.screenshot({ path: "/tmp/cv-1-resumo.png" }); const alvo = await a.locator(".rel-cont").first().getAttribute("href");
  await a.locator(".r-lista .r-ir").last().click(); await a.waitForTimeout(1500); conf(a.url().endsWith(alvo) , "tarefa trancada leva para a primeira que falta: " + a.url().split("#")[1]);
  await vai(`#/missao/${aid}/m1/relatorio`); await a.locator(".rel-cont").first().click(); await a.waitForTimeout(1500); conf(a.url().endsWith(alvo), "▶ Continuar abre a etapa certa");
  // faz quase tudo do Básico: faltam 2
  await a.evaluate(aid => { const P = PORTAL, { pages } = P.montarMissao(aid, "m1"), g = P.getProg(aid); pages.forEach(p => { if (p.tipo === "leitura") g.visitas["m1/" + p.id] = Date.now(); });
    const i = pages.findIndex(p => p.id === "basico"), L = pages.slice(0, i + 1).flatMap(p => p.atividades || []).filter(x => !x.opcional && !(P.tipos[x.tipo] || {}).semStatus), bs = L.filter(x => x.nivel === "basico"), fora = bs.slice(-2);
    L.filter(x => !fora.includes(x)).forEach(x => { g.atv[x.id] = { status: "certo", quando: Date.now() }; }); P.setProg(aid, g); window.__ult = fora[1].id; }, aid);
  await vai(`#/missao/${aid}/m1/comecar`); await vai(`#/missao/${aid}/m1/relatorio`); t = un(await a.locator(".rel-fim-nao").first().innerText()); conf(/Falta pouco!/.test(t), "faltando 2, aí sim: " + t);
  const ult = await a.evaluate(() => window.__ult); await a.locator(`.r-ir[data-atv="${ult}"]`).click(); await a.waitForTimeout(2500);
  conf(await a.evaluate(id => { const r = document.getElementById("atv-" + id).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }, ult), "a linha rola até a tarefa que falta");
  // 🧩 blocos: ícones do próprio portal
  const fora = []; a.on("request", r => { if (/blockly-demo|appspot/.test(r.url())) fora.push(r.url()); }); const med = []; a.on("response", r => { if (/lib\/blockly\/media\//.test(r.url())) med.push(r.status()); });
  await a.evaluate(async () => { const B = await PORTAL.carregarBlockly(), d = document.createElement("div"); d.style.cssText = "width:600px;height:300px"; document.body.appendChild(d); const c = document.createElement("div"); document.body.appendChild(c); window.__at = null;
    PORTAL.tipos.blocos.montar ? 0 : 0; B.inject(d, { trashcan: true, zoom: { controls: true }, renderer: "zelos", media: "lib/blockly/media/", toolbox: { kind: "flyoutToolbox", contents: [] } }); }); await a.waitForTimeout(1200);
  conf(!fora.length && med.length > 0 && med.every(x => x === 200), "ícones dos blocos vêm do portal (" + med.length + " arquivos)"); erros.push(...a.erros);
  // 🧍 avatar: um relógio só
  const v = await T.pagina(b, "aluno", { width: 390, height: 844 }); await v.goto(T.BASE + "/#/"); await v.waitForTimeout(1500);
  await v.evaluate(() => { PORTAL.avatar.editor(x => { document.body.innerHTML = x; return document.body.firstElementChild; }, { nome: "Ana", segundos: 240 }); }); await v.waitForTimeout(900);
  conf(await v.locator(".av-tempo:visible").count() === 1 && !(await v.locator("#av-pula").isVisible()), "avatar novo: um relógio só, e sem o botão que ainda não serve"); await v.screenshot({ path: "/tmp/cv-2-avatar.png" });
  conf(await v.evaluate(() => document.querySelector("#av-ok").getBoundingClientRect().bottom <= innerHeight + 1), "o relógio e o botão de salvar cabem na mesma tela, sem rolar"); erros.push(...v.erros);
  // ⌨️ jogos no celular
  const cx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), j = await cx.newPage(); j.on("pageerror", e => erros.push(String(e))); await j.goto(T.BASE + "/#/"); await j.waitForTimeout(2000);
  await j.evaluate(() => { document.body.innerHTML = '<div id="cx"></div>'; PORTAL.jogosEspera.abrir(document.getElementById("cx"), { todos: true, telaCheia: false, recordes: {} }); }); await j.waitForTimeout(800);
  const cs = await j.locator(".jg-card").evaluateAll(l => l.map(x => x.classList.contains("jg-so-pc"))); conf(cs.includes(true) && cs.indexOf(true) > cs.lastIndexOf(false), "celular: " + cs.filter(Boolean).length + " jogos de teclado com selo, no fim da lista"); await j.screenshot({ path: "/tmp/cv-3-jogos.png" });
  await j.evaluate(() => document.querySelector(".jg-so-pc").click()); t = un(await j.locator(".jg-como").innerText()); conf(/Jogue no computador/.test(t) && await j.locator('[data-x="jogar"]').count() === 0, "o jogo de teclado avisa em vez de abrir travado");
  await j.locator('.jg-como-corpo [data-x="menu"]').click(); await j.locator('[data-j="corta-virus"]').click(); t = un(await j.locator(".jg-controle").innerText()); conf(/Arraste o dedo/.test(t) && !/mouse/.test(t), "o texto fala do dedo: " + t); await cx.close();
  conf(await a.evaluate(() => { const E = PORTAL.jogosEspera.ESTREIA; return new Set(Object.values(E).filter(x => x > "2027")).size === 15 && E["monte-pc"] < "2027-04" && E["atalho-relampago"] < "2027-04" && E["robo-labirinto"] >= "2027-04" && E["robo-labirinto"] < "2027-07"; }), "15 estreias em datas diferentes, perto da aula do assunto");
  } else {
  // ❓ ajuda, ⚙️ Configurar
  const p = await T.professor(b, "#/painel/aula/9A"); await p.waitForSelector(".pp-ajuda"); await T.fecharJanelas(p); await p.waitForTimeout(1500); await T.fecharJanelas(p); await p.evaluate(() => { document.querySelector(".pp-ajuda").open = true; }); await p.waitForTimeout(300);
  const aj = p.locator(".pp-ajuda-c"); t = un(await aj.locator("ol").innerText()); conf(await aj.locator("ol li").count() === 6 && /Mesa da aula/.test(t) && t.split(" ").length < 130, "ajuda da Aula: 6 passos, " + t.split(" ").length + " palavras");
  conf(await aj.locator(".pp-aj-i").count() > 15 && await aj.locator(".pp-aj-i[open]").count() === 0 && !/começar as duas juntas/.test(await aj.innerText()), "o resto fica fechado, por assunto"); await p.screenshot({ path: "/tmp/cv-4-ajuda.png" });
  conf(!/Para falar à turma/.test(await p.locator("body").innerText()) || await p.evaluate(() => PORTAL.nuvem.hoje() <= "2026-12-18"), "a fala antiga de novembro não aparece mais");
  await p.evaluate(() => { location.hash = "#/painel/horarios"; }); await p.waitForTimeout(1500); await p.evaluate(() => { location.hash = "#/painel/aula"; }); await p.waitForTimeout(1500); await T.fecharJanelas(p); await p.locator('.pp-abas a:has-text("Configurar")').click(); await p.waitForTimeout(1500); conf(/#\/painel\/horarios$/.test(p.url()), "⚙️ Configurar volta na última parte usada"); erros.push(...p.erros);
  // 📝 prova em papel aparece na aba Prova
  const pid = await p.evaluate(() => PORTAL.periodoAtual()); await T.semear({ "prof/diario/turmas/9A": { notas: { prova: { sim1: 4.5 } }, notasPor: { [pid]: { prova: { sim1: 4.5 } } } } }); await p.evaluate(() => { location.hash = "#/painel/prova/9A"; }); await p.reload(); await p.waitForTimeout(3000); await T.fecharJanelas(p);
  t = un(await p.locator("h2:has-text('Notas (')").innerText()); conf(/0 de \d+ fizeram pelo portal · 1 com nota digitada/.test(t) && await p.locator("td:has-text('digitada no')").count() === 1, "prova em papel: " + t);
  // 🏛️ SIGE nas férias
  const sige = async quando => { const q = await T.pagina(b, "prof"); await q.clock.install({ time: new Date(quando) }); await q.goto(T.BASE + "/#/painel"); await q.waitForSelector("#pp-sino, .pp-abas", { timeout: 20000 }); await q.waitForTimeout(5000); const x = await q.locator("dialog.pp-avisos").innerText().catch(() => ""); erros.push(...q.erros); await q.close(); return x; };
  const s1 = await sige("2026-12-18T18:50:00"), s2 = await sige("2026-12-25T18:50:00"); conf(/dia de registrar no SIGE/.test(s1), "sexta com aula na semana: o 🏛️ SIGE lembra"); conf(!!s2 && !/dia de registrar no SIGE/.test(s2), "sexta de férias: não lembra (os outros avisos continuam)");
  }
  conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300)); console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ " + e.stack); process.exit(1); });
