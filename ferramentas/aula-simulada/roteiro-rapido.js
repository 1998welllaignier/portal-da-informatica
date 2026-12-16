/* 🧪 Roteiro (16/12/2026): ⚡ CARREGAR MAIS RÁPIDO NA SALA (sw.js + js/rapido.js + dados/versoes.js).
   1. dados/versoes.js está em dia com os arquivos (senão: python3 ferramentas/subir_versao.py --versoes).
   2. O guarda-arquivos se instala, guarda o que a página usou e, com a internet DESLIGADA, o portal abre do mesmo jeito.
   3. O aluno pede a apostila com a impressão do arquivo (vDados), não com a versão do portal.
   4. Versão nova de um arquivo tira a velha da gaveta; a página (index.html) sempre vem da internet quando ela existe.
   5. ⚙️ 🎛️ Ajustes › ⚡ Desligado: o computador apaga o que guardou e se desinstala; Ligado: volta a guardar. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const fs = require("fs"), path = require("path"), crypto = require("crypto");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
const RAIZ = path.resolve(__dirname, "../..");
(async () => {
  // 1 · o mapa das impressões confere com os arquivos
  const txt = fs.readFileSync(path.join(RAIZ, "dados/versoes.js"), "utf8"), mapa = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
  const errados = Object.entries(mapa).filter(([f, h]) => !fs.existsSync(path.join(RAIZ, f)) || crypto.createHash("md5").update(fs.readFileSync(path.join(RAIZ, f))).digest("hex").slice(0, 8) !== h).map(([f]) => f);
  const faltam = ["dados/conteudo", "dados/atividades", "dados/roteiros", "dados/provas"].flatMap(d => fs.readdirSync(path.join(RAIZ, d)).filter(f => f.endsWith(".js")).map(f => d + "/" + f)).filter(f => !mapa[f]);
  conf(!errados.length && !faltam.length, `dados/versoes.js em dia (${Object.keys(mapa).length} arquivos)` + (errados.length + faltam.length ? ` → rode: python3 ferramentas/subir_versao.py --versoes · ${errados.concat(faltam).slice(0, 5).join(", ")}` : ""));
  const hIdx = crypto.createHash("md5").update(txt).digest("hex").slice(0, 8);
  conf(fs.readFileSync(path.join(RAIZ, "index.html"), "utf8").includes("dados/versoes.js?v=" + hIdx), "index.html pede o dados/versoes.js com a impressão certa (" + hIdx + ")");

  const b = await chromium.launch();
  await T.semear();
  const pg = await T.pagina(b, "aluno"); const ctx = pg.context();
  await ctx.addInitScript(() => { try { localStorage.setItem("sw-teste", "1"); } catch (e) {} });
  // 2 · instala, guarda e abre sem internet
  await pg.goto(T.BASE + "/"); await espera(2500);
  const ctl = await pg.evaluate(async () => { await navigator.serviceWorker.ready; return true; }).catch(() => false);
  await pg.reload(); await espera(2500);
  conf(ctl && await pg.evaluate(() => !!navigator.serviceWorker.controller), "guarda-arquivos instalado e cuidando da página");
  const s1 = await pg.evaluate(() => window.PORTAL.rapido.situacao());
  conf(s1.ligado && s1.n >= 40, `guardou os arquivos da página (${s1.n} arquivos)`);
  // a apostila com a impressão do arquivo
  const aid = "informatica-9ano-4bim";
  await pg.evaluate(aid => Promise.race([window.PORTAL.carregarApostila(aid), new Promise(r => setTimeout(r, 8000))]), aid); await espera(500);
  const pedidos = await pg.evaluate(() => performance.getEntriesByType("resource").map(e => e.name).filter(n => /dados\/(conteudo|atividades)\//.test(n)));
  conf(pedidos.some(n => n.includes("dados/conteudo/" + aid + ".js?v=" + mapa["dados/conteudo/" + aid + ".js"])), "a apostila vem com ?v=<impressão do arquivo> → " + (pedidos[0] || "nenhum pedido").replace(/.*\//, ""));
  await ctx.setOffline(true);
  await pg.goto(T.BASE + "/"); await espera(2500);
  const semRede = await pg.evaluate(() => ({ topo: document.querySelector("#topbar").innerText.length, app: document.querySelector("#app").innerText.length }));
  conf(semRede.topo > 0 && semRede.app > 50, "📴 sem internet o portal abre do mesmo jeito (do que está guardado) → " + JSON.stringify(semRede));
  await ctx.setOffline(false);
  // 4 · versão nova tira a velha da gaveta; a página vem da internet
  const troca = await pg.evaluate(async () => {
    await fetch("js/sons.js?v=velha1"); await new Promise(r => setTimeout(r, 400));
    await fetch("js/sons.js?v=nova22"); await new Promise(r => setTimeout(r, 600));
    const c = await caches.open("portal-1"), ks = (await c.keys()).map(k => k.url).filter(u => u.includes("js/sons.js"));
    return ks.map(u => u.replace(/.*\?/, ""));
  });
  conf(troca.includes("v=nova22") && !troca.includes("v=velha1"), "versão nova de um arquivo tira a velha da gaveta → " + troca.join(", "));
  const idx = await pg.evaluate(async () => (await fetch("index.html")).headers.get("cache-control"));
  conf(idx === "no-store", "a página (index.html) vem da internet, não da gaveta (cabeçalho do servidor: " + idx + ")");
  // 5 · desligar e ligar pelo ajuste
  await pg.evaluate(() => window.PORTAL.ajustes.aplicar({ ajustes: { guardarPC: false } })); await espera(1500);
  const off = await pg.evaluate(async () => ({ regs: (await navigator.serviceWorker.getRegistrations()).length, gavetas: (await caches.keys()).filter(k => k.startsWith("portal-")).length, flag: localStorage.getItem("guardar-off") }));
  conf(off.regs === 0 && off.gavetas === 0 && off.flag === "1", "⚡ Desligado: apagou o que guardou e se desinstalou → " + JSON.stringify(off));
  await pg.reload(); await espera(2000);
  conf(await pg.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length) === 0, "desligado continua desligado depois de recarregar");
  await pg.evaluate(() => window.PORTAL.ajustes.aplicar({ ajustes: { guardarPC: true } })); await espera(2000);
  conf(await pg.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length === 1 && !localStorage.getItem("guardar-off")), "⚡ Ligado de novo: volta a guardar");
  // o painel mostra a gaveta ⚡ com a situação deste computador
  const prof = await T.professor(b, "#/painel/ajustes"); await espera(1500);
  conf(await prof.locator('.es-gav[data-g="rapido"]').count() === 1, "painel: gaveta ⚡ Portal guardado nos computadores");
  await prof.locator('.es-gav[data-g="rapido"] > summary').click(); await espera(800);
  const st = await prof.locator("#aj-rap-st").innerText().catch(() => "");
  conf(/Este (computador|navegador)/.test(st), "a gaveta diz o que este computador guardou → " + st);
  await prof.locator('.es-gav[data-g="rapido"]').screenshot({ path: "/tmp/rapido-gaveta.png" }).catch(() => {});
  const erros = [pg, prof].flatMap(p => p.erros || []).filter(e => !/Failed to fetch|ERR_INTERNET_DISCONNECTED|offline/i.test(e));
  conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0);
})();
