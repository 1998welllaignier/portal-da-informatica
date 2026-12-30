/* 🧪 Roteiro (08/12/2026): 🎛️ Ajustes da aula (⚙️ Configurar). Sem nada salvo, tudo vale como antes; cada controle tocado no
   painel é gravado em config/geral.ajustes e chega ao aluno (pontos, jogos, leitura, vinheta, placar, visto, tolerância). */
process.env.VINHETA = "1";
const { chromium } = require("playwright"); const T = require("./turma.js");
const bt = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).first().click(), esp = ms => new Promise(r => setTimeout(r, ms));
/* o que o portal do aluno calcula: XP de quem fez só um pedaço, visto com 60% e com 45%, e se a aula que acabou há 5 min ainda está aberta */
const contas = pg => pg.evaluate(async () => { const P = window.PORTAL, A = "informatica-9ano-4bim", Z = "informatica-9ano-2027-1bim", r = {};
  await P.carregarApostila(A); await P.carregarApostila(Z); await P.carregarApostila(Z + "-trilha");
  const so = (aid, mid, pag, st) => { const o = {}; P.montarMissao(aid, mid).pages.filter(p => p.id === pag).forEach(p => (p.atividades || []).forEach(a => { o[a.id] = Object.assign({ status: "certo" }, st || {}); })); return o; };
  const peso = w => { let m = 0, b = 0; P.montarMissao(A, "m3").pages.forEach(p => (p.atividades || []).forEach(a => { if (!w[p.id] || a.opcional || (P.tipos[a.tipo] || {}).semStatus) return; m += w[p.id]; if (p.id === "basico") b += w[p.id]; })); return Math.round(1000 * b / m); };
  r.xp = P.podio.xpPartes(A, "m3", so(A, "m3", "basico")).tarefas; r.doc = P.podio.xpDoc(A, "m3", so(A, "m3", "basico"));
  const o = { lembra: 50, onde: 60, fechar: 60, chefao: 200 };
  r.esperado = { hoje: peso({ ...o, pratica: 60, basico: 100, desafio: 150, turbo: 200 }), basico: peso({ ...o, pratica: 60, basico: 200, desafio: 150, turbo: 150 }) };
  r.limiar = P.statusMissao(Z, "m1").limiar; r.limiarTrilha = P.statusMissao(Z + "-trilha", "m1").limiar;
  const t = { id: "x", aula: { dia: 2, ini: "09:00" } }; r.noHor = P.trava.noHorario(t, new Date(2026, 9, 6, 10, 20).getTime()); r.noHor20 = P.trava.noHorario(t, new Date(2026, 9, 6, 10, 35).getTime());
  return r; });
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {};
  await T.semear();
  // 1) nada salvo = tudo como sempre foi
  const a0 = await T.aluno(b, 0); await a0.waitForSelector(".es-cards", { timeout: 15000 });
  const tx0 = await a0.locator(".es-cards").innerText() + (await a0.locator(".es-skin").innerText());
  C.padraoPontos = /\+5 por acerto/.test(tx0) && /\+10 pontos/.test(tx0);
  const c0 = await contas(a0); R.c0 = c0; C.padraoPlacar = c0.xp === c0.esperado.hoje; C.padraoVisto = c0.limiar === 0.7 && c0.limiarTrilha === 0.5; C.padraoTol = c0.noHor === true && c0.noHor20 === false;
  // 2) o professor mexe em tudo, tocando nos botões
  const pr = await T.professor(b, "#/painel/ajustes"); await pr.waitForSelector("#aj-box .es-gav"); await T.fecharJanelas(pr);
  C.gavetas = await pr.locator("#aj-box .es-gav").count() === 15;   // 30/12/2026: + ♿ Acessibilidade · 10/12/2026: + ⚔️ Copa das turmas · 15/12/2026: + 💾 lembrete da cópia · 16/12/2026: + ⚡ portal guardado C.tudoNoPadrao = /Tudo no padrão/.test(await pr.locator("#aj-box").innerText()) && await pr.locator("#aj-padrao").isDisabled();
  await pr.screenshot({ path: "/tmp/aj-fechado.png" });
  const abre = g => pr.locator(`#aj-box [data-g="${g}"]>summary`).click(), poe = async (k, v) => { await pr.locator(`[data-aj="${k}"][data-v='${JSON.stringify(v)}']`).click(); await esp(350); };
  await abre("espera"); await poe("jogoPt", 10); C.gavetaFicaAberta = await pr.locator('[data-g="espera"]').evaluate(x => x.open); await poe("avatarPt", 20);
  await abre("jogos"); await poe("jogosDia", 4); const jogo = await pr.locator("[data-esc]").first().getAttribute("data-esc"), nEstreados = await pr.locator("[data-esc]").count(); await pr.locator("[data-esc]").first().click(); await esp(350);
  await abre("leitura"); await poe("lerPt", 20); await poe("pergPt", 10); await abre("vinheta"); await poe("vinhetas", false);
  await abre("placar"); await poe("placar", "basico"); await abre("visto"); await poe("visto", 80); await poe("vistoTrilha", 60); await abre("tol"); await poe("tol", 0);
  await pr.screenshot({ path: "/tmp/aj-aberto.png", fullPage: true });
  const g = (await T.loja())["config/geral"]; R.salvo = g.ajustes; C.salvou = JSON.stringify(g.ajustes) === JSON.stringify({ jogoPt: 10, avatarPt: 20, jogosDia: 4, escondidos: [jogo], lerPt: 20, pergPt: 10, vinhetas: false, placar: "basico", visto: 80, vistoTrilha: 60, tol: 0 }); C.naoApagouOResto = g.modoAula === true && g.salaEspera === true;
  await pr.setViewportSize({ width: 360, height: 740 }); await esp(400); C.celularSemRolarDeLado = await pr.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); await pr.screenshot({ path: "/tmp/aj-360.png", fullPage: true }); await pr.setViewportSize({ width: 1366, height: 768 });
  // 3) chega ao aluno
  const a1 = await T.aluno(b, 1); await a1.waitForSelector(".es-cards", { timeout: 15000 });
  const tx1 = await a1.locator(".es-cards").innerText() + (await a1.locator(".es-skin").innerText()); C.alunoPontos = /\+10 por acerto/.test(tx1) && /\+20 pontos/.test(tx1);
  const c1 = await contas(a1); R.c1 = c1; C.alunoPlacar = c1.xp === c1.esperado.basico && c1.doc - c0.doc === c1.xp - c0.xp && c1.xp !== c0.xp; C.alunoVisto = c1.limiar === 0.8 && c1.limiarTrilha === 0.6; C.tolZero = c1.noHor === false;
  await a1.locator('[data-op="jogos"]').click(); await a1.waitForSelector(".jg-menu"); await esp(600); const ids = await a1.locator(".jg-card").evaluateAll(l => l.map(x => x.dataset.j)); R.jogos = [nEstreados, ids];
  C.quatroJogos = ids.length === Math.min(4, nEstreados - 1); C.escondeu = !ids.includes(jogo);
  // 4) leitura: sem vinheta, pontos novos, e todas as telas mostram o que foi somado
  const pa = await T.professor(b, "#/painel/aula/9A"); await pa.evaluate(() => localStorage.removeItem("portal:vinhetas")); await pa.locator('.pp-mesa:not([hidden]) [data-ms="palco"], .pp-cx-b:visible:has-text("Aula ao vivo")').first().click(); await esp(2500);
  await bt(pa, "Começar pela leitura"); await esp(1500); C.semVinheta = !((await T.loja())["config/palco_9A"] || {}).vinheta && await a1.locator(".vin-ov").count() === 0; await esp(1500);
  for (let k = 0; k < 8; k++) { if (/Pergunta/.test(await pa.locator(".pc-st").innerText())) break; await bt(pa, "Próximo"); await esp(800); }
  await a0.locator(".pc-op").nth(0).click(); await a1.locator(".pc-op").nth(1).click(); await esp(5000);
  const p = (await T.loja())["config/palco_9A"]; R.palco = [p.perg, p.xp]; const ids2 = Object.keys(p.xp || {});
  C.perguntaVale10 = p.perg.revelada && p.perg.pts === 10 && ids2.every(i => p.xp[i] === 10);
  const telas = (await a0.locator(".pc-meu").innerText().catch(() => "")) + (await a1.locator(".pc-meu").innerText().catch(() => "")); R.telas = telas; C.alunoVeO10 = ids2.length === 0 || /\+10 XP/.test(telas); C.alguemAcertou = ids2.length > 0;
  // quem lê em voz alta: o botão diz +20 e soma 20
  await bt(pa, "Próximo"); await esp(900); await bt(pa, "Sortear quem lê"); await pa.waitForSelector(".rl-girar"); await pa.locator(".rl-girar").click(); await pa.waitForSelector(".rl-nome", { timeout: 15000 }); await esp(500);
  await pa.locator(".rl-vai").click(); await esp(900); const leu = pa.locator(".pc-b", { hasText: "Leu!" }).first(); C.botaoLeu20 = /\+20 XP/.test(await leu.innerText()); await leu.click(); await esp(900);
  { const q = (await T.loja())["config/palco_9A"], s2 = o => Object.values(o || {}).reduce((a, x) => a + x, 0); C.leitorSoma20 = s2(q.xp) - s2(p.xp) === 20; }
  // 5) ↩️ tudo ao padrão
  await pr.bringToFront(); await pr.locator("#aj-padrao").click(); await esp(500); await pr.locator("dialog[open] button, .pp-dlg[open] button").filter({ hasText: /Sim|OK|Confirmar|Continuar/i }).first().click(); await esp(800);
  C.voltou = /Tudo no padrão/.test(await pr.locator("#aj-box").innerText()) && (await T.loja())["config/geral"].ajustes.escondidos.length === 0;
  // 6) valor estranho gravado = vale o padrão (nunca quebra a aula)
  C.valorEstranho = await a1.evaluate(() => { const A = window.PORTAL.ajustes; A.aplicar({ ajustes: { tol: "abc", visto: 0, placar: "x", jogoPt: -5, escondidos: "nada" } }); return A.v("tol") === 15 && A.v("visto") === 70 && A.pesos().turbo === 200 && A.v("jogoPt") === 5 && A.escondidos().length === 0; });
  console.log(R); console.log("CONFERE", C); console.log("erros", pr.erros, pa.erros, a0.erros, a1.erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
