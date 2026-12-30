/* 🧪 Peças da turma simulada para os roteiros de teste (Playwright).
   const T = require("./turma"); await T.semear(); const prof = await T.professor(browser, "#/painel/aula/9A"); const a = await T.aluno(browser, 0); */
const fs = require("fs"), path = require("path");
const BASE = process.env.SIM_URL || "http://localhost:8790";
const FB = fs.readFileSync(path.join(__dirname, "fb-compartilhado.js"), "utf8"), YT = fs.readFileSync(path.join(__dirname, "yt-simulado.js"), "utf8");
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
// turma fictícia (nomes inventados; nenhum dado real de aluno)
const ALUNOS = ["Ana Teste Souza", "Bruno Teste Lima", "Carla Teste Rocha", "Davi Teste Alves", "Eva Teste Melo"].map((nome, i) => ({ id: "sim" + (i + 1), nome, turma: "9A", codigo: String(1001 + i), ativo: true }));
function semente(extra) {
  const s = {}, d = hoje();
  ALUNOS.forEach(a => { s["alunos/" + a.id] = a; s["acessos/9A_" + a.codigo] = { alunoId: a.id, turma: "9A", ativo: true }; });
  s["config/geral"] = { modoAula: true, salaEspera: true };
  s["config/hoje_9A"] = { dia: d, iniciadaDia: d, espera: true, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "m3", titulo: "Missão 3", travar: true, fixo: true };
  Object.assign(s, extra || {});
  // 29/11/2026: no portal, 🎙️ duelo e 🎮 lobby vivo nascem LIGADOS; nos roteiros antigos ficam desligados (cada roteiro novo liga o que testa)
  // 30/11/2026: o 📢 aviso da semana nasce ligado (até 04/12); nos roteiros antigos fica desligado (o roteiro-aviso.js liga)
  if (s["config/geral"]) s["config/geral"] = Object.assign({ duelo: { liga: false }, lobbyVivo: false, aviso: { liga: false } }, s["config/geral"]);
  // 👦👧 27/11/2026: todo aluno simulado já respondeu menino/menina (senão a pergunta obrigatória aparece e trava os roteiros antigos).
  // Quem quiser testar a pergunta apaga com { "progresso/<id>_avatar": null } ou põe o próprio doc.
  Object.keys(s).filter(k => /^alunos\//.test(k) && s[k]).forEach((k, i) => { const id = k.slice(7), kav = "progresso/" + id + "_avatar";
    if (!(kav in s)) s[kav] = { alunoId: id, turma: s[k].turma || "9A", tipo: "avatar", sexo: /^(Ana|Carla|Eva|Maria|Helena|Beatriz|Fernanda|Julia|Júlia|Luana|Larissa)/.test(s[k].nome || "") ? "f" : "m", sexoPor: "aluno", sexoEm: Date.now() }; });
  Object.keys(s).forEach(k => { if (s[k] === null) delete s[k]; });
  return s;
}
async function semear(extra) { await fetch(BASE + "/fb/semente", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(semente(extra)) }); }
// ⏰ 08/12/2026: relógio do Windows errado (ms a mais ou a menos) por papel: T.desvio.prof = 10 * 60000 antes de abrir a página
const desvio = { prof: 0, aluno: 0, lembrar: false };   // lembrar: o login do aluno volta depois de recarregar
const loja = async () => (await fetch(BASE + "/fb/tudo")).json();
async function pagina(browser, papel, vp) {
  // 🔎 27/12/2026: ALTURA=641 roda o roteiro na tela baixa; PENTE=1 leva o verificador de telas junto (ferramentas/telas/pente-carona.js)
  const v0 = vp || { width: 1366, height: 768 }, alt = +process.env.ALTURA; const ctx = await browser.newContext({ viewport: alt && v0.width > 1000 ? { width: v0.width, height: alt } : v0 });
  const pg = await ctx.newPage(); pg.erros = []; if (process.env.PENTE) require("../telas/pente-carona.js").ligar(pg);
  pg.on("pageerror", e => pg.erros.push(e.message)); pg.on("dialog", d => d.dismiss().catch(() => {}));
  ctx.on("page", p2 => { if (process.env.PENTE && p2 !== pg) require("../telas/pente-carona.js").ligar(p2); p2.erros = []; p2.on("pageerror", e => p2.erros.push(e.message)); });
  await ctx.addInitScript(p => { window.__fbPapel = p; }, papel);
  if (desvio.lembrar) await ctx.addInitScript(() => { window.__fbLembra = true; });
  if (desvio[papel]) await ctx.addInitScript(dz => { const D0 = Date, real = D0.now.bind(D0); window.__horaReal = real;
    window.Date = class extends D0 { constructor(...a) { if (a.length) super(...a); else super(real() + dz); } static now() { return real() + dz; } }; }, desvio[papel]);
  // 🎬📖 vinhetinhas (27/11/2026): desligadas nos roteiros antigos (eles testam o resto da aula sem esperar a vinheta); o roteiro-vinheta.js liga com VINHETA=1
  if (!process.env.VINHETA) await ctx.addInitScript(() => { try { localStorage.setItem("portal:vinhetas", "0"); } catch (e) {} });
  // 📋 26/12/2026: no painel, a lista da sala de espera e as "Mais opções" nascem fechadas; nos roteiros ficam abertas (quem testa isso limpa portal:esAbertas)
  await ctx.addInitScript(() => { try { if (!localStorage.getItem("portal:esAbertas")) localStorage.setItem("portal:esAbertas", '["lista","mais"]'); } catch (e) {} });
  // 📣 avisos "Li e entendi" (25/12/2026): desligados nos roteiros (senão a janela cobriria os cliques); quem testa os avisos chama T.comAvisos(pg)
  await ctx.addInitScript(() => { try { if (!localStorage.getItem("portal:avisosTeste")) localStorage.setItem("portal:avisosLidos", "0"); } catch (e) {} });
  await ctx.route("**/firebase-app-compat.js", r => r.fulfill({ body: FB, contentType: "application/javascript" }));
  await ctx.route("**/firebase-*-compat.js", r => r.request().url().includes("app-compat") ? r.fallback() : r.fulfill({ body: "", contentType: "application/javascript" }));
  await ctx.route("**/iframe_api*", r => r.fulfill({ body: YT, contentType: "application/javascript" }));
  await ctx.route(/youtube-nocookie\.com\/embed|youtube\.com\/embed/, r => r.fulfill({ body: "<html><body style='background:#222;color:#fff;font:20px sans-serif'>embed simulado</body></html>", contentType: "text/html" }));
  await ctx.route(/ytimg|googleapis\.com\/css|fonts\.gstatic/, r => r.abort());
  return pg;
}
async function professor(browser, hash, vp) { const pg = await pagina(browser, "prof", vp); await pg.goto(BASE + "/" + (hash || "#/painel"));
  await pg.waitForTimeout(3000); await fecharJanelas(pg); return pg; }
// fecha as janelas que abrem sozinhas no painel (avisos do dia, "vai dar aula agora?")
async function fecharJanelas(pg) { for (let i = 0; i < 4; i++) { const n = await pg.evaluate(() => { const d = [...document.querySelectorAll("dialog[open].pp-dlg")]; d.forEach(x => x.close()); return d.length; }); if (!n) break; await pg.waitForTimeout(400); } }
async function aluno(browser, i, vp) {
  const a = ALUNOS[i], pg = await pagina(browser, "aluno", vp);
  await pg.goto(BASE + "/");
  await pg.evaluate(a => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "9", turma: "9A", modo: "sozinho", nuvem: true, alunoIds: [a.id], nomes: [a.nome], apelidos: [""], avatares: [{ tipo: "m" }], entrou: Date.now() })), a);
  await pg.evaluate(async a => { const N = window.PORTAL.nuvem; const app = N.app(0); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously();
    await app.db.collection("progresso").doc(a.id + "_sessao").set({ alunoId: a.id, turma: "9A", tipo: "sessao", ping: (window.__horaReal || Date.now)(), uid: app.auth.currentUser.uid }, { merge: true });
    await app.db.collection("progresso").doc(a.id + "_entrada").set({ alunoId: a.id, turma: "9A", tipo: "entrada", dias: { [N.hoje()]: Date.now() } }, { merge: true }); }, a);
  // 08/12/2026: só recarrega depois que o servidor guardou os dois registros; antes, às vezes a recarga cancelava a gravação e o aluno ficava "offline" (falha intermitente no duelo)
  for (let k = 0; k < 50; k++) { const l = await loja(); if ((l["progresso/" + a.id + "_sessao"] || {}).alunoId && (l["progresso/" + a.id + "_entrada"] || {}).alunoId) break; await new Promise(r => setTimeout(r, 50)); }
  await pg.goto(BASE + "/#/espera"); await pg.reload();
  pg.aluno = a; return pg;
}
async function comAvisos(pg) { await pg.evaluate(() => { localStorage.setItem("portal:avisosTeste", "1"); localStorage.removeItem("portal:avisosLidos"); }); }
// 👆 26/12/2026: botões que só valem segurando até encher (js/efeitos.js)
async function segurar(loc, ms) { await loc.scrollIntoViewIfNeeded(); await loc.click({ delay: ms || 1500 }); }
// 🧭 30/12/2026: no painel do Servidor, as salas e o ajuste fino ficam em duas gavetas de dentro: abre clicando, como o professor
async function servidorTudo(pg) { for (const g of ["pc-salas", "pc-mais"]) { const d = pg.locator(`.es-gav[data-g="${g}"]`); if (!await d.evaluate(x => x.open)) await d.locator("> summary").click(); await pg.waitForTimeout(200); } }
module.exports = { servidorTudo, segurar, comAvisos, desvio, fecharJanelas, BASE, ALUNOS, semear, semente, loja, pagina, professor, aluno, hoje };
