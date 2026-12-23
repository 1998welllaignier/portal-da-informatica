/* 🧪 Roteiro (08/12/2026): 🎛️ controles do 🎮 Lobby vivo e 🛡️ anti-bagunça da 🎲 Praça (itens 8 a 10 da varredura).
   O professor muda na gaveta da Sala de espera, no meio da aula; vale na hora para quem já está no lobby, igual nas duas telas. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const esp = ms => new Promise(r => setTimeout(r, ms)), pts = pg => pg.locator(".es-pts").innerText().then(Number).catch(() => -1), feed = pg => pg.locator(".es-feed").innerText().catch(() => "");
/* o servidor da praça (carteiro) sozinho, com pedidos de mentira, em cada nível */
const servidor = (pg, calma) => pg.evaluate(async calma => { const P = window.PORTAL, J = P.juntos, c = J.carteiro("ZZ" + (calma || "nada")), d = P.nuvem.hoje(), r = {}; let t = Date.now() - 5000;
  await c.praca(Object.assign({ liga: true, onde: "ambos" }, calma ? { calma } : {})); const filas = { a: [], b: [], c: [] };
  const prog = () => Object.keys(filas).map(id => ({ tipo: "juntos", alunoId: id, dia: d, nome: id, fila: filas[id], praca: { st: "livre", onde: "espera", dia: d, em: Date.now() } }));
  const pede = async (de, o) => { filas[de].push(Object.assign({ id: "x" + (++t), em: t }, o)); await c.processar(prog(), { a: "A", b: "B", c: "C" }, {}); };
  const evs = async ac => ((await P.nuvem.db().collection("config").doc("juntos_ZZ" + (calma || "nada")).get()).data().eventos || []).filter(e => e.ac === ac).length;
  for (let i = 0; i < 6; i++) { await pede("a", { ac: "convite", para: "b", jogo: "velha" }); await pede("b", { ac: "recusa", para: "a", jogo: "velha" }); }
  r.recusasAteBloquear = await evs("convite");   // depois de N "agora não" o colega não recebe mais
  for (let i = 0; i < 8; i++) { await pede("c", { ac: "convite", para: i % 2 ? "a" : "b", jogo: "velha" }); await pede(i % 2 ? "a" : "b", { ac: "recusa", para: "c", jogo: "velha" }); }
  r.chamadosPorMinuto = (await evs("convite")) - r.recusasAteBloquear;
  const L = J.limPraca({ calma }); r.lim = L; c.parar(); return r; }, calma);
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {};
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, lobbyVivo: true } });
  const pr = await T.professor(b, "#/painel/aula/9A"); await esp(2500); const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1); await esp(5000);
  const nome1 = (await a1.locator(".es-nome").innerText()).trim(), abre = () => a0.locator(".es-colega.toca", { hasText: nome1 }).first().click();
  await abre(); const m0 = await a0.locator(".es-menu").innerText(); C.padraoNoAluno = /\+1 para os dois/.test(m0) && /20 segundos/.test(m0); await a0.locator(".es-menu-x").click();
  const pub0 = (await T.loja())["config/juntos_9A"].lobby; C.padraoPublicado = JSON.stringify(pub0) === JSON.stringify({ toca: 1, seg: 20, rel: "53", meta: 5, calma: "normal" });
  // o professor muda na gaveta 🎮, com os alunos já no lobby
  const gav = g => pr.locator(`.es-gav[data-g="${g}"]>summary`).click(), poe = async (k, v) => { await pr.locator(`.es-prof [data-aj="${k}"][data-v='${JSON.stringify(v)}']`).click(); await esp(700); };
  await gav("lobby"); await poe("tocaPt", 5); await poe("relSeg", 10); await poe("relPt", "105"); await poe("metaPt", 10); await poe("calma", "solto");
  C.gavetaAberta = await pr.locator('.es-gav[data-g="lobby"]').evaluate(x => x.open); await pr.locator(".es-prof").screenshot({ path: "/tmp/ajl-lobby.png" });
  const g1 = (await T.loja())["config/geral"]; C.salvo = JSON.stringify(g1.ajustes) === JSON.stringify({ tocaPt: 5, relSeg: 10, relPt: "105", metaPt: 10, calma: "solto" }) && g1.lobbyVivo === true;
  await esp(1500); await abre(); const m1 = await a0.locator(".es-menu").innerText(); C.naHoraSemRecarregar = /\+5 para os dois/.test(m1) && /10 segundos/.test(m1);
  C.metaNoAluno = /\+10 para todos/.test(await a0.locator(".es-meta-n").innerText());
  const p0 = await pts(a0), p1 = await pts(a1); await a0.locator('.es-menu [data-m="toca"]').click(); await esp(4500); C.tocaVale5 = await pts(a0) === p0 + 5 && await pts(a1) === p1 + 5; R.toca = [p0, await pts(a0), p1, await pts(a1)];
  // desafio de 10 s valendo 10
  await abre(); await a0.locator('.es-menu [data-m="desafio"]').click(); await a1.waitForSelector(".es-convite", { timeout: 9000 }); C.conviteDiz10 = /10 s/.test(await a1.locator(".es-convite").innerText());
  await a1.locator('.es-convite [data-r="sim"]').click(); await a0.waitForSelector(".es-rel-area", { timeout: 9000 }); const t0 = Date.now(); C.telas10 = /10 segundos/.test(await a0.locator(".es-rel-info").innerText()) && /10 segundos|Tempo/.test(await a1.locator(".es-rel-info").innerText());
  // no meio do desafio, o professor muda os pontos: vale o combinado quando o desafio começou
  for (let i = 0; i < 4; i++) { await a0.locator(".es-rel-area .es-alvo").click().catch(() => {}); await esp(150); } await poe("relPt", "0");
  const d0 = await pts(a0); await a0.waitForSelector(".es-rel.fim", { timeout: 20000 }); R.durou = Date.now() - t0; C.durou10 = R.durou < 16000; R.fim = (await a0.locator(".es-rel.fim").innerText()).replace(/\s+/g, " "); C.venceu10 = /\+10 pontos/.test(R.fim) && await pts(a0) >= d0 + 10;
  // figurinhas: mais solto = 3 s; mais calmo = 10 s (na hora)
  const fig = async f => { await a0.locator(`.es-fig[data-f="${f}"]`).click(); }; const nf = async () => ((await T.loja())["config/juntos_9A"].eventos || []).filter(e => e.ac === "fig").length;
  await fig("🔥"); await esp(3600); await fig("⭐"); await esp(3000); C.solto3s = await nf() === 2;
  await poe("calma", "calmo"); await esp(8500); await fig("👏"); await esp(5800); await fig("🎉"); await esp(2500); C.calmo10s = await nf() === 3; await esp(3500); await fig("🎉"); await esp(2500); C.calmoDepoisVai = await nf() === 4;
  // 🎲 praça: o nível na gaveta dela, publicado para a turma
  await gav("praca"); await pr.locator(`[data-pc="calma"][data-v='"calmo"']`).click(); await esp(1500); C.pracaSalva = (await T.loja())["config/geral"].praca.calma === "calmo" && (await T.loja())["config/juntos_9A"].praca.cfg.calma === "calmo"; await pr.locator(".es-prof").screenshot({ path: "/tmp/ajl-praca.png" });
  // 09/12/2026: com 10 mesas na tela, o texto das regras ficou mais para baixo (1800 letras)
  await a1.locator(".c-praca").click(); await esp(2500); /* 23/12/2026: a regra do mesmo colega fica em "ℹ️ Mais regras" (desenho B) */ await a1.locator(".pr-sheet .pr-mais summary").click(); await esp(400); R.regras = (await a1.locator(".es-palco").innerText()).replace(/\s+/g, " ").slice(0, 1800); C.regraNoAluno = /inteiros nas 2 primeiras/.test(R.regras); await a1.screenshot({ path: "/tmp/ajl-aluno-praca.png" });
  R.serv = { nada: await servidor(pr, null), calmo: await servidor(pr, "calmo"), solto: await servidor(pr, "solto") }; const S = R.serv;
  C.servNormal = S.nada.recusasAteBloquear === 2 && S.nada.chamadosPorMinuto === 3; C.servCalmo = S.calmo.recusasAteBloquear === 1 && S.calmo.chamadosPorMinuto === 2; C.servSolto = S.solto.recusasAteBloquear === 3 && S.solto.chamadosPorMinuto === 5;
  // a tela ⚙️ Ajustes mostra o mesmo estado
  const p2 = await T.professor(b, "#/painel/ajustes"); await p2.waitForSelector('#aj-box [data-g="lobby"]'); const rs = await p2.locator('#aj-box [data-g="lobby"]>summary').innerText(); R.resumo = rs; C.mesmoEstado = /toca aqui \+5/.test(rs) && /10 s/.test(rs) && /mais calmo/.test(rs);
  console.log(JSON.stringify(R, null, 1)); console.log("CONFERE", C); console.log("erros", pr.erros, p2.erros, a0.erros, a1.erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
