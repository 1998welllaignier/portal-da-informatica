/* 🧪 Roteiro (05/12/2026): 🖥️ MONTE O PC (cooperativo, 🎲 Praça das Mesas). Roda na 🧪 turma de teste (9T): painel = servidor; 2 alunos
   (um no computador da sala, outro no CELULAR). Confere: a mesa só aparece na turma de teste (padrão do teste ao vivo), filtro 🤝 Juntos,
   tutorial, convite, encomenda, mãos divididas (ninguém tem tudo), ficha da peça com setas e palavra explicada, peça fora de hora (explica e
   passa a vez), lugar errado, pegadinha na 📦 caixa, arrastar com o mouse, tocar-e-tocar no celular, passar a vez, PC liga (festa, resumo,
   💡, +5 para cada), projetor, revanche, tempo da bancada (+2 com menos da metade), desistir (0 para quem sai, 2 para quem fica) e gavetas. */
process.env.SIM_TURMA = "9T";
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
const mesa = async () => { const x = (await T.loja())["config/juntos_9T"] || {}; return Object.values(x.partidas || {}).filter(m => m.jogo === "montepc").sort((a, b) => b.em - a.em)[0] || null; };
const esperarMudar = async (m0, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 9000)) { const m = await mesa(); if (m && (m.fim || (m.msg && (!m0.msg || m.msg.em !== m0.msg.em)))) return m; await espera(300); } return mesa(); };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 30, liga: true } } });
  const prof = await T.professor(b, "#/painel/aula/9T"); await prof.waitForTimeout(2500);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 390, height: 844 }); await espera(4000);
  for (const p of [a0, a1, prof]) await p.emulateMedia({ reducedMotion: "reduce" });   // sem animação contínua (o Playwright espera a peça "parar" para clicar)
  for (const p of [a0, a1]) p.on("console", c => { if (/MPCDBG/.test(c.text())) console.log("   ", c.text()); });
  const al = [a0, a1], nome = i => T.ALUNOS[i].nome.split(" ")[0], pg = id => id === T.ALUNOS[0].id ? a0 : a1;
  // 🧪 a mesa só vale na turma de teste (padrão de fábrica durante o teste ao vivo)
  const lib = await a0.evaluate(() => { const c = PORTAL.juntos.cfgPraca(null); return { t: PORTAL.montepc.liberado(c, "9T"), a: PORTAL.montepc.liberado(c, "9A"), todas: PORTAL.montepc.liberado(Object.assign({}, c, { mpcOnde: "todas" }), "9A"), off: PORTAL.montepc.liberado(Object.assign({}, c, { jogos: { montepc: false } }), "9T") }; });
  conf(lib.t && !lib.a && lib.todas && !lib.off, "🧪 padrão: Monte o PC só na turma de teste (9T sim, 9A não; 'todas' libera; desligado esconde)");
  for (const p of al) { await p.locator(".c-praca").click(); await espera(300); }
  await espera(5000);
  conf(await a0.locator(".pr-mesa").count() === 4 && await a0.locator('.pr-mesa[data-m="montepc"]').count() === 1, "praça da turma de teste: 4 mesas, com 🖥️ Monte o PC");
  await a0.locator('.pr-chip[data-f="juntos"]').click(); await espera(300);
  conf(await a0.locator(".pr-mesa").count() === 1 && /juntos/i.test(await a0.locator(".pr-mesa").innerText()), "filtro 🤝 Juntos mostra só o Monte o PC (selo 🤝 juntos)");
  await a0.locator('.pr-mesa[data-m="montepc"]').click(); await espera(500);
  conf(await a0.locator(".pr-tut").count() === 1 && /encomenda/.test(await a0.locator(".pr-tut").innerText()), "1ª vez: o tutorial ❓ Como joga abre sozinho e fala da encomenda");
  await a0.screenshot({ path: "/tmp/mpc-1-tutorial.png" }); await a0.locator(".pr-tut-pula").click();
  conf(/PC ligado/.test(await a0.locator(".pr-regras").innerText()), "regras de pontos do cooperativo na escolha da mesa");
  await a0.screenshot({ path: "/tmp/mpc-2-mesa.png" });
  await a0.locator(".pr-cl", { hasText: nome(1) }).click(); await a0.locator(".pr-chamar").click(); await espera(4500);
  conf(await a1.locator(".pr-convite").count() === 1, "o colega (no celular) recebe o chamado");
  await a1.locator('.pr-convite [data-r="sim"]').click(); await espera(4500);
  for (const p of al) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  conf(await a0.locator(".mpc-banc").count() === 1 && await a1.locator(".mpc-banc").count() === 1, "os dois sentam na bancada");
  let m = await mesa();
  const maos = [m.mao[m.a].length, m.mao[m.b].length], tot = Object.keys(m.it).length;
  conf(m.dif === "normal" && maos[0] + maos[1] === tot && Math.abs(maos[0] - maos[1]) <= 1 && Object.values(m.it).filter(k => /gpugamer|fontefraca|rampouca|ramnote|disquete/.test(k)).length === 2, `encomenda "${m.enc}", normal: ${tot} peças (2 pegadinhas) divididas ${maos.join(" + ")}`);
  conf(m.mao[m.a].some(p => m.it[p] === "gabinete"), "quem começa recebe o gabinete");
  conf(/Encomenda/.test(await a0.locator(".mpc-enc").innerText()) && /Encomenda/.test(await a1.locator(".mpc-enc").innerText()), "a encomenda do cliente aparece para os dois");
  const pA = pg(m.a), pB = pg(m.b);
  conf(/SUA VEZ/.test(await pA.locator(".pr-faixa").innerText()) && /Vez de/.test(await pB.locator(".pr-faixa").innerText()), "faixa: 👉 SUA VEZ / ⏳ Vez de… está pensando na jogada");
  // 📄 ficha da peça: toque numa peça → desenho com setas + palavra explicada
  const pecaB = m.mao[m.b].find(p => ["cpu", "cpuint"].includes(m.it[p])) || m.mao[m.b][0];
  await pB.locator(`.mpc-carta[data-p="${pecaB}"]`).click(); await espera(400);
  conf(await pB.locator(".mpc-ficha-svg path[marker-end]").count() >= 1 && /Para que serve/.test(await pB.locator(".mpc-lado").innerText()), "ficha da peça: desenho com setas + o que é / para que serve / onde fica");
  const tl = pB.locator(".mpc-lado .mpc-termo").first();
  if (await tl.count()) { await tl.click(); await espera(300); conf(await pB.locator(".mpc-termo-dlg").count() === 1 && /significa|sigla|é/.test(await pB.locator(".mpc-termo-dlg").innerText()), "📖 palavra explicada abre o significado (sem sair da tela cheia)"); await pB.screenshot({ path: "/tmp/mpc-3-termo.png" }); await pB.locator(".mpc-termo-dlg .mpc-x").click(); }
  else conf(false, "📖 a ficha tem palavra explicada");
  await pA.screenshot({ path: "/tmp/mpc-4-bancada-vazia.png" }); await pB.screenshot({ path: "/tmp/mpc-4-celular.png" });
  // ❌ fora de hora: quem começa tenta pôr uma peça que precisa da placa-mãe (antes do gabinete)
  const errada = m.mao[m.a].find(p => !/gabinete|disquete|ramnote|gpugamer|fontefraca|rampouca/.test(m.it[p]) && m.it[p] !== "placamae" && !/fonte/.test(m.it[p]));
  const lugarDe = k => ({ placamae: "placa", fonte400: "fonte", fonte650: "fonte", cpu: "soquete", cpuint: "soquete", cooler: "soquete", pasta: "soquete", ram8: "ram", ram16: "ram", ram32: "ram", ssd500: "armaz", ssd1: "armaz", gpu: "video", gabinete: "base" })[k];
  if (errada) {
    await pA.locator(`.mpc-carta[data-p="${errada}"]`).click(); await espera(300);
    console.log("   sel:", await pA.locator(".mpc-carta.sel").count(), await pA.locator(".mpc-alvo").count(), await pA.evaluate(() => { const a = document.querySelector('.mpc-alvo[data-l="base"]'), r = a.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.className + " " + (e.closest(".mpc-alvo") ? "ok" : ""); }));
    await pA.locator(`.mpc-alvo[data-l="base"]`).click();
    m = await esperarMudar(m); await espera(1200);
    { const L = await T.loja(); console.log("   fila:", JSON.stringify(((L["progresso/" + m.a + "_juntos"] || {}).fila || []).slice(-2))); }
    console.log("   jogada errada:", m.it[errada], JSON.stringify(m.msg), m.vez === m.b, m.erros);
    conf(m.msg && !m.msg.ok && m.vez === m.b && m.erros === 1, "peça no lugar errado / fora de hora não entra e a vez passa");
    conf(/não entrou/.test(await pA.locator(".mpc-msg").innerText()) && /não entrou/.test(await pB.locator(".mpc-msg").innerText()), "a explicação do porquê aparece para os dois");
    await pA.screenshot({ path: "/tmp/mpc-5-erro.png" });
  }
  // a partir daqui: cada um joga a jogada certa (o roteiro pergunta às próprias regras do jogo qual é); 1 vez arrastando com o mouse, 1 pegadinha na caixa
  let arrastou = false, devolveu = false, passou = false, tentativa = 0, foraDeHora = false;
  while (!m.fim && tentativa++ < 40) {
    const de = m.vez, p = pg(de);
    const mv = await p.evaluate(([m, de]) => { const M = PORTAL.montepc, mao = m.mao[de] || [];
      for (const q of mao) { const d = M.def(m.it[q]); if (d.trap) { const r = M.conferir(m, de, { t: "devolver", p: q }); if (r && r.ok) return { t: "devolver", p: q }; } else { const r = M.conferir(m, de, { t: "por", p: q, l: d.lugar }); if (r && r.ok) return { t: "por", p: q, l: d.lugar }; } }
      return { t: "passar" }; }, [m, de]);
    if (mv.t === "passar") { await p.locator(".mpc-passar").click(); passou = true; }
    else if (mv.t === "devolver") { await p.locator(`.mpc-carta[data-p="${mv.p}"]`).click(); await espera(250); await p.locator(".mpc-caixa").click(); devolveu = true; }
    else if (!arrastou && p === a0 && mv.l !== "base") {   // 🖱️ arrastar de verdade com o mouse (pointer events)
      const c = await p.locator(`.mpc-carta[data-p="${mv.p}"]`).boundingBox(), al2 = await p.locator(`.mpc-alvo[data-l="${mv.l}"]`).boundingBox();
      await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2); await p.mouse.down(); await p.mouse.move(c.x + 30, c.y + 10, { steps: 4 });
      await p.mouse.move(al2.x + al2.width / 2, al2.y + al2.height / 2, { steps: 10 }); await p.screenshot({ path: "/tmp/mpc-6-arrastando.png" }); await p.mouse.up(); arrastou = true;
    } else { await p.locator(`.mpc-carta[data-p="${mv.p}"]`).click(); await espera(250); await p.locator(`.mpc-alvo[data-l="${mv.l}"]`).click(); }
    const ant = m; m = await esperarMudar(m); await espera(700);
    if (mv.t !== "passar" && !(m.fim || (m.msg && m.msg.ok))) { conf(false, "jogada certa aceita (" + JSON.stringify(mv) + ")"); break; }
    if (Object.keys(m.pc || {}).length === 4 && !foraDeHora) { foraDeHora = true; await pg(m.vez).screenshot({ path: "/tmp/mpc-7-meio.png" }); await pg(m.vez === m.a ? m.b : m.a).screenshot({ path: "/tmp/mpc-7-meio-celular.png" }); }
    void ant;
  }
  conf(arrastou, "🖱️ arrastar a peça com o mouse até o lugar funciona");
  conf(devolveu, "📦 pegadinha devolvida na caixa conta como jogada certa");
  conf(m.fim && m.fim.mot === "ligou", "🖥️ com todas as peças no lugar, O PC LIGA");
  await espera(2500);
  conf(await a0.locator(".mpc-fim.ligou").count() === 1 && await a1.locator(".mpc-fim.ligou").count() === 1, "tela de festa nos dois (PC ligado)");
  conf((m.fim.pts || {})[m.a] === 5 && (m.fim.pts || {})[m.b] === 5, "pontos: PC montado = 5 para cada um");
  conf(await a0.locator(".mpc-res").count() >= 7 && await a0.locator(".mpc-fim .pr-sabia").count() === 1, "resumo do que cada peça faz + 💡 Você sabia?");
  conf(await a0.locator(".mpc-fim .mpc-tela-liga").count() === 1, "animação: a tela do PC acende");
  await a0.screenshot({ path: "/tmp/mpc-8-ligou.png" }); await a1.screenshot({ path: "/tmp/mpc-8-ligou-celular.png", fullPage: true });
  // 📽️ projetor: mural com a vitória da dupla
  const proj = await T.professor(b, "#/painel/pracatela/9T"); await espera(2500);
  conf(/ligaram um PC/.test(await proj.locator(".pr-feed").innerText()), "📽️ projetor: o mural mostra que a dupla ligou um PC");
  conf(/1/.test(await proj.locator(".pr-proj-vit").innerText()), "📽️ projetor: as vitórias de hoje contam para os dois");
  // 🔁 revanche → a partida 2 acaba pelo TEMPO da bancada (relógio do servidor adiantado 5 min)
  for (const p of al) await p.locator(".pr-rev").click(); await espera(5000);
  m = await mesa();
  conf(m && !m.fim && m.rev === undefined || (m && !m.fim), "🔁 revanche: nova bancada, nova encomenda sorteada");
  await proj.screenshot({ path: "/tmp/mpc-9-projetor.png" });
  conf(await proj.locator(".mpc-mini").count() === 1, "📽️ projetor: miniatura da bancada (peças que entraram)");
  for (const p of al) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  await prof.evaluate(() => { const n0 = Date.now.bind(Date); Date.now = () => n0() + 6 * 60000; }); await espera(4000);
  m = await mesa();
  conf(m.fim && m.fim.mot === "tempo" && m.fim.pts[m.a] === 2 && m.fim.pts[m.b] === 2, "⏰ tempo da bancada acabou com menos da metade: 2 para cada");
  await espera(1500); conf(/tempo da bancada/i.test(await a0.locator(".mpc-fim").innerText()), "tela de fim explica que o tempo acabou e quantas peças entraram");
  await a1.screenshot({ path: "/tmp/mpc-10-tempo-celular.png" });
  // 🏳️ partida 3: desistir (2 toques) → quem desistiu 0, quem ficou 2
  for (const p of al) await p.locator(".pr-rev").click(); await espera(5000);
  for (const p of al) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  m = await mesa(); const sai = pg(m.a);
  await sai.locator(".pr-desistir").click(); await espera(200); await sai.locator(".pr-desistir").click(); m = await esperarMudar(m); await espera(1500);
  conf(m.fim && m.fim.mot === "desistiu" && m.fim.pts[m.a] === 0 && m.fim.pts[m.b] === 2, "🏳️ desistiu: 0 para quem saiu, 2 para quem ficou até o fim");
  conf(!/VENCEU/.test(await pg(m.b).locator(".mpc-fim").innerText()), "cooperativo: ninguém aparece como 'vencedor' quando o colega desiste");
  // 🎛️ gavetas do painel
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(500);
  const g = await prof.locator('.es-gav[data-g="praca"]').innerText();
  conf(/Monte o PC/.test(g) && /Normal.*⭐/.test(g) && /Ligado ⭐/.test(g) && /turma de teste ⭐/.test(g), "painel: liga/desliga (Ligado ⭐), dificuldade (Normal ⭐) e onde (só a turma de teste ⭐ durante o teste)");
  await prof.locator('[data-pc="mpcDif"][data-v=\'"facil"\']').click(); await espera(1200);
  conf(((await T.loja())["config/geral"].praca || {}).mpcDif === "facil", "painel: escolher a dificuldade salva");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: "/tmp/mpc-11-painel.png" });
  await prof.locator('[data-pjv="0"]').click(); await espera(1200);
  conf(((await T.loja())["config/geral"].praca || {}).jogos.montepc === false, "painel: desligar o Monte o PC salva");
  await espera(3000); await a0.locator(".pr-outra").click(); await espera(800);
  conf(await a0.locator('.pr-mesa[data-m="montepc"]').count() === 0, "desligado no painel: a mesa some da praça");
  const erros = [...al, prof, proj].flatMap(p => p.erros);
  console.log("erros", erros);
  console.log(falhas ? `❌ ${falhas} conferência(s) falharam` : "✅ tudo certo"); await b.close(); process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
