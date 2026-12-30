/* 🧪 Roteiro (08/12/2026): 🎲 Praça, Etapa 3 — 🃏 memória, 👑 damas e 🚢 batalha naval. Painel = servidor; 2 alunos (o 2º no celular, 360 px) e o projetor.
   Confere: par certo joga de novo, cartas diferentes viram sozinhas e passam a vez, segredo fora do documento dos alunos, recarregar o painel no meio,
   captura obrigatória, frota escondida, tiro com coordenada, fim com pontos, revanche, mesa fechada no painel e nada passando da tela no celular.
   As regras em si (perft das damas, partidas aleatórias) ficam em ferramentas/testar_mesas_jogos.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 360, height: 740 }), al = [a0, a1]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await a0.locator(".pr-cl").count() === 1);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const mesa = async j => Object.values((await doc()).partidas || {}).filter(m => m.jogo === j).sort((x, y) => y.em - x.em)[0];
  const pgDe = id => id === T.ALUNOS[0].id ? a0 : a1, cabe = async p => p.evaluate(() => { const t = document.querySelector(".pr-tab-mesa").getBoundingClientRect(); return t.left >= 0 && t.right <= innerWidth + 1; });
  const sentar = async (j, sel) => { for (const p of al) { await p.locator(`.pr-mesa[data-m="${j}"]`).click(); await p.locator(".pr-sentar").click(); await espera(1500); } return ate(async () => await a0.locator(sel).count() >= 1 && await a1.locator(sel).count() >= 1); };
  const voltar = async () => { for (const p of al) { const o = p.locator(".pr-outra"); if (await o.count()) await o.click(); } await espera(600); };
  await a0.screenshot({ path: DIR + "/mesas3-praca.png" });

  // 🃏 memória
  conf(await sentar("memoria", ".mm-tab"), "🃏 os dois sentam no Jogo da memória");
  let m = await mesa("memoria"), d = ((await segredo()).esc || {})[m.id].d;
  conf(d.length === 16 && !JSON.stringify(await doc()).includes(d[0]), "as cartas viradas ficam só com o professor (não vão para o documento dos alunos)");
  const virar = async i => { const x = await mesa("memoria"), p = pgDe(x.vez); await p.locator(`.mm-c[data-mv="${i}"]`).click(); return ate(async () => (await mesa("memoria")).jn > x.jn); };
  const par = k => d.map((c, i) => c.split(":")[0] === k ? i : -1).filter(i => i >= 0), ks = [...new Set(d.map(c => c.split(":")[0]))];
  let q = m.vez; for (const i of par(ks[0])) await virar(i); m = await mesa("memoria");
  conf(m.vez === q && m.placar[q] === 1, "achou o par: ponto e joga de novo"); await espera(500);
  conf(/Par seu/.test(await pgDe(q).locator(".mj-rec").innerText()), "a tela explica o par (a peça e o que ela faz)");
  await virar(par(ks[1])[0]); await virar(par(ks[2])[0]); m = await mesa("memoria"); await ate(async () => await a0.locator(".mm-c.dif").count() === 2, 3000);
  conf(m.vez !== q && await a0.locator(".mm-c.dif").count() === 2, "não é par: as duas aparecem e a vez passa"); await a0.screenshot({ path: DIR + "/mesas3-memoria.png" }); await a1.screenshot({ path: DIR + "/mesas3-memoria-cel.png" });
  conf(await cabe(a1), "📱 memória cabe em 360 px"); await espera(3800);
  conf(await a0.locator(".mm-c.dif").count() === 0 && await a1.locator(".mm-c.vir").count() === 2, "depois de 3,5 s, as cartas diferentes voltam sozinhas");
  await prof.reload(); await espera(6000); await T.fecharJanelas(prof);
  for (const k of ks.slice(1)) for (const i of par(k)) await virar(i);
  conf(await ate(async () => await a0.locator(".pr-fim").count() && await a1.locator(".pr-fim").count()), "o painel recarregou no meio e a partida foi até o fim");
  m = await mesa("memoria"); conf(m.fim && m.fim.mot === "pares" && m.fim.pts[m.fim.venc] === 5, "memória: vence quem tem mais pares (+5)"); await a0.screenshot({ path: DIR + "/mesas3-fim.png" }); await voltar();

  // 👑 damas
  conf(await sentar("damas", ".dm-tab"), "👑 os dois sentam nas Damas"); m = await mesa("damas");
  const lance = async (de, para) => { const x = await mesa("damas"), p = pgDe(x.vez), o = p.locator(`.dm-es[data-i="${de}"]`); await ate(async () => await p.locator(".dm-p.pode").count() > 0); if (!(await o.getAttribute("class")).includes("sel")) await o.click(); await p.locator(`.dm-es.alvo[data-i="${para}"]`).click(); return ate(async () => (await mesa("damas")).ult === para); };
  conf(await pgDe(m.b).evaluate(() => +[...document.querySelectorAll(".dm-es")].pop().dataset.i < 8), "cada um vê as próprias pedras embaixo");
  await lance(42, 35); await lance(17, 26); await a0.screenshot({ path: DIR + "/mesas3-damas-a.png" });
  const pa = pgDe(m.a), pb = pgDe(m.b); await ate(async () => await pa.locator(".dm-p.pode").count() > 0);
  conf(/capturar/.test(await pa.locator(".pr-faixa").innerText()) && await pa.locator(".dm-p.pode").count() === 1, "captura obrigatória: só a pedra que captura pode ser tocada"); await a0.screenshot({ path: DIR + "/mesas3-damas.png" }); await a1.screenshot({ path: DIR + "/mesas3-damas-cel.png" });
  await lance(35, 17); m = await mesa("damas"); conf(m.tab.filter(v => v === 2 || v === 4).length === 11 && m.vez === m.b, "a peça capturada sai e a vez passa");
  conf(await cabe(a1), "📱 damas cabem em 360 px");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await ate(async () => await proj.locator(".dm-mini").count() === 1, 12000); conf(await proj.locator(".dm-mini").count() === 1, "📽️ projetor mostra o tabuleiro"); await proj.screenshot({ path: DIR + "/mesas3-projetor.png" });
  await pb.locator(".pr-desistir").click(); await pb.locator(".pr-desistir").click(); conf(await ate(async () => /desistiu/.test(await pa.locator(".pr-fim").innerText())), "🏳️ desistir funciona nas Damas"); await voltar();

  // 🚢 batalha naval
  conf(await sentar("naval", ".bn-montar"), "🚢 os dois sentam na Batalha naval"); conf(await a0.locator(".bn-c.nav").count() === 11, "a frota já vem sorteada (11 casas)");
  const f1 = await a0.evaluate(() => [...document.querySelectorAll(".bn-montar .bn-c")].map(x => +x.classList.contains("nav")).join("")); await a0.locator(".bn-sorteia").click(); await espera(300);
  conf(f1 !== await a0.evaluate(() => [...document.querySelectorAll(".bn-montar .bn-c")].map(x => +x.classList.contains("nav")).join("")), "🎲 sortear outra posição muda a frota"); await a0.screenshot({ path: DIR + "/mesas3-frota.png" });
  await a0.locator(".bn-pronto").click(); conf(await ate(async () => /Esperando/.test(await a0.locator(".pr-faixa").innerText())), "quem terminou vê que está esperando o colega");
  await a1.locator(".bn-pronto").click(); conf(await ate(async () => await a0.locator(".bn-jogo").count() && await a1.locator(".bn-jogo").count()), "os dois prontos: a partida começa"); m = await mesa("naval"); const fr = (await segredo()).esc[m.id];
  conf(fr && fr[m.a] && fr[m.b] && !JSON.stringify(m).includes(fr[m.a]) && !JSON.stringify(m).includes(fr[m.b]), "as frotas ficam em segredo");
  const tiro = async i => { const x = await mesa("naval"), p = pgDe(x.vez); await p.locator(`.bn-mar.g [data-mv="${i}"]`).click(); return ate(async () => { const y = await mesa("naval"); return y.fim || (y.ultT && y.ultT.i === i && y.ultT.de === x.vez); }); };
  const nB = fr[m.b].split("|").map(n => n.split(".").map(Number)), agua = f => { const s = new Set(f.split(/[|.]/).map(Number)); return [...Array(64).keys()].find(i => !s.has(i)); };
  await tiro(nB[0][0]); m = await mesa("naval"); conf(m.vez === m.a && m.ultT.r === 2, "acertou: atira de novo"); await tiro(agua(fr[m.b])); m = await mesa("naval"); conf(m.vez === m.b, "água: a vez passa"); await tiro(agua(fr[m.a]));
  await espera(700); conf(/atirou em [A-H][1-8]/.test(await a0.locator(".mj-rec").innerText()), "a tela diz a coordenada do tiro (ex.: B4)");
  for (const i of nB[0].slice(1)) await tiro(i); m = await mesa("naval"); conf(m.nav[m.b] === 3 && m.ultT.r === 3, "navio inteiro atingido: afundou"); await espera(700); await pgDe(m.a).screenshot({ path: DIR + "/mesas3-naval.png" }); await a0.screenshot({ path: DIR + "/mesas3-naval-pc.png" }); await a1.screenshot({ path: DIR + "/mesas3-naval-cel.png", fullPage: true }); conf(await cabe(a1), "📱 batalha naval cabe em 360 px");
  for (const n of nB.slice(1)) for (const i of n) await tiro(i);
  conf(await ate(async () => /afundou a frota toda/.test(await pgDe(m.a).locator(".pr-fim").innerText())), "frota toda afundada: vence");
  const antes = m.id; for (const p of al) await p.locator(".pr-rev").click(); conf(await ate(async () => { const x = await mesa("naval"); return x.id !== antes && x.fase === "montar" && x.vez === null; }) && await ate(async () => await a0.locator(".bn-montar").count() === 1), "🔁 revanche começa de novo pela frota");
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof); conf(await prof.locator("[data-pj]").count() === await prof.evaluate(() => PORTAL.praca.MESAS.length + PORTAL.praca.GRUPOS.length) && await prof.locator("[data-pj]").count() >= 14, "painel: todas as mesas aparecem em 🎲 Mesas abertas (dupla, mesa grande e coreto)");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: DIR + "/mesas3-painel.png" });
  await prof.locator('[data-pj="damas"]').click(); conf(await ate(async () => (await doc()).praca.cfg.jogos.damas === false), "painel: fechar a mesa de Damas vale na hora");
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
