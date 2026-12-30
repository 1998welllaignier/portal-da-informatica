/* 🧪 Roteiro (10/12/2026): o fim da Etapa 4 do lobby — 👾 Chefão da turma, 🖼️ Mural de pixels, 🎁 Parceiro surpresa e ⚔️ Copa das turmas.
   Painel = servidor; 4 alunos (o 2º no celular) e o projetor da praça.
   Confere: chefão (golpes, barra de vida, ataque com menos da metade, Rei Vírus derrotado = missão cumprida para todos), mural (cada um pinta o seu
   pedaço, não pinta o do colega, ajuda depois de terminar, mural pronto = missão cumprida), parceiro surpresa (sorteio, convite verde, marca da mesa e
   sem bônus com o mesmo colega de novo), copa (lobby do aluno e projetor, a turma dele destacada, média por aluno) e os controles do painel.
   As regras em si ficam em ferramentas/testar_coreto.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const O = require("./olho.js"); (async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", crConta: 20, crChefe: "curto", crTempo: 15, crMural: "4" } },
    "config/historico_9A": { porDia: {}, copa: { "2026-12-01": { m: 40, n: 5 }, "2026-12-08": { m: 50, n: 4 } } }, "config/historico_9B": { porDia: {}, copa: { "2026-12-02": { m: 60, n: 3 } } },
    "config/historico_9T": { porDia: {}, copa: { "2026-12-02": { m: 999, n: 1 } } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3)]; await espera(3500);
  /* ---------- ⚔️ copa no lobby ---------- */
  conf(await ate(async () => await al[0].locator(".es-copa:not([hidden]) .copa li").count() === 4), "⚔️ a Copa das turmas aparece no lobby: as 4 turmas do 9º (a de teste não entra)");
  const lis = await al[0].locator(".es-copa li").allInnerTexts();
  conf(/9º B/.test(lis[0]) && /60/.test(lis[0]) && /9º A/.test(lis[1]) && /45/.test(lis[1]) && /a sua/.test(lis[1]) && /ainda sem aula/.test(lis[3]), "a 9º B (média 60) em 1º, a 9º A (média 45 das 2 aulas) em 2º, destacada; quem não teve aula aparece sem nota");
  await al[0].screenshot({ path: DIR + "/copa-lobby.png" });
  conf(await al[0].evaluate(() => { const c = PORTAL.copa; return JSON.stringify(c.mediaAula([{ pontos: 100 }, { pontos: 50 }, { pontos: 0 }])) === '{"m":75,"n":2}' && c.conta({ a: { m: 10, n: 2 }, b: { m: 30, n: 1 }, c: { m: 99, n: 0 } }, 4).m === 20; }), "a média da aula conta só quem fez pontos; aula vazia não entra na copa");
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 3);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const jogo = j => async () => Object.values((await doc()).grupos || {}).filter(g => g.jogo === j).sort((x, y) => y.em - x.em)[0];
  const ids = T.ALUNOS.slice(0, 4).map(a => a.id), pag = id => al[ids.indexOf(id)];
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A");
  conf(await ate(async () => await proj.locator(".pr-proj-copa:not([hidden]) .copa li").count() === 4), "📽️ a copa aparece no projetor da praça");
  /* ---------- 👾 chefão ---------- */
  const entrar = async j => { for (const p of al) { await p.locator('.pr-aba[data-aba="coreto"]').click(); await espera(200); await p.locator(`.pr-mesa[data-c="${j}"]`).click(); await espera(150); await p.locator(".gm-sentar").click(); await espera(250); }
    await ate(async () => ((await doc()).praca.gsala[j] || []).length === 4); await al[0].locator(".gm-comeca").click(); };
  await entrar("chefao"); const ch = jogo("chefao");
  conf(await ate(async () => { const g = await ch(); return g && !g.fim && g.vmax === Math.ceil(4 * 6 * .6) && g.cor === 3; }), "👾 o Chefão começa: vida = 4 × 6 perguntas × 60% (painel: 6 perguntas), 3 ❤️");
  conf(await ate(async () => await al[0].locator(".ch-arena .ch-rei svg").count() === 1 && await proj.locator(".ch-arena.grande").count() === 1), "o Rei Vírus em pixel art, com a barra de vida, na tela e no projetor");
  let q = 0, viuAtaque = false;
  while (!(await ch()).fim && q++ < 12) { await ate(async () => (await ch()).fase === "perg", 12000); const g = await ch(); if (g.fim) break; const certa = ((((await segredo()).esc || {})[g.id] || {}).certa || [])[g.i];
    await Promise.all(al.map(async (p, k) => { const op = g.i === 0 ? (k === 0 ? certa : (certa + 1) % 4) : certa; await ate(async () => await p.locator(`.cr-op[data-a="${op}"]:not([disabled])`).count() === 1, 9000); await p.locator(`.cr-op[data-a="${op}"]`).click().catch(() => {}); }));   // os 4 respondem juntos, como na sala (um por vez, num computador lento, o tempo da pergunta acabava)
    await ate(async () => (await ch()).fase === "ver" || !!(await ch()).fim, 8000); const v = await ch();
    if (g.i === 0) { viuAtaque = v.ataque && v.cor === 2 && v.vida === v.vmax - 1; await espera(700); await al[0].screenshot({ path: DIR + "/chefao-ataque.png" }); conf(await O.cabe(proj, ".cr-proj .cr-op") && !(await O.legivel(proj, ".cr-proj .cr-proj-t")).length, "👁️ 📽️ o Chefão e as 4 alternativas cabem no projetor"); await proj.screenshot({ path: DIR + "/chefao-projetor.png" }); }
    await ate(async () => (await ch()).fase === "perg" || !!(await ch()).fim, 9000); }
  conf(viuAtaque, "1ª pergunta: só 1 de 4 acertou = 1 golpe, e o chefão atacou (a turma perdeu um ❤️)");
  let g = await ch(); conf(!!g.fim && g.vida === 0 && g.nivel === 2 && g.fim.ven.length === 4 && g.js.every(id => g.fim.pts[id] === 5), "todos acertaram as outras: o Rei Vírus caiu = missão cumprida, +5 para todos");
  conf(await ate(async () => /REI VÍRUS DERROTADO/.test(await al[2].locator(".pr-fim").innerText())), "o fim mostra “Rei Vírus derrotado”");
  await al[2].screenshot({ path: DIR + "/chefao-fim.png" });
  /* ---------- 🖼️ mural ---------- */
  for (const p of al) { await p.locator(".pr-outra").click().catch(() => {}); await espera(200); }
  await entrar("mural"); const mu = jogo("mural");
  conf(await ate(async () => { const x = await mu(); return x && !x.fim && x.mu && !("tab" in x); }), "🖼️ o Mural começa (sem m.tab, para não quebrar o quadro do painel)");
  await ate(async () => await al[0].locator(".mu-c.meu").count() > 0);
  const pintarMeu = async (p, so) => { const g = await mu(); const al0 = await p.evaluate(m => PORTAL.coreto.muAlvo(m), g.mod), pal = await p.evaluate(m => PORTAL.coreto.muPal(m), g.mod);
    const cells = await p.locator(so || ".mu-c.meu").evaluateAll(l => l.map(x => +x.dataset.px));
    for (const [k, c] of pal.entries()) { const meus = cells.filter(i => al0[i] === c); if (!meus.length) continue; await p.locator(`.mu-cor[data-cor="${k + 1}"]`).click(); for (const i of meus) { await p.locator(`.mu-c[data-px="${i}"]`).click({ force: true }).catch(() => {}); } }
    return cells.length; };
  const outroDono = await al[0].locator(".mu-c.outro").first().getAttribute("data-px");
  conf(outroDono !== null && await al[0].locator(`.mu-c[data-px="${outroDono}"]`).isDisabled(), "o pedaço do colega fica travado para quem ainda não terminou a parte dele");
  await al[0].screenshot({ path: DIR + "/mural-aluno.png" });
  const n0 = await pintarMeu(al[0]); await espera(2500);
  conf(await ate(async () => (await mu()).ok >= n0) && /Sua parte está pronta/.test(await al[0].locator(".mu-meu").innerText()), "pintou a parte dele certinho: aparece “Sua parte está pronta! Agora ajude”");
  conf(await ate(async () => await al[0].locator(".mu-c.ajuda").count() > 0), "agora ele pode pintar (borda verde) o que falta no pedaço dos colegas");
  await pintarMeu(al[1]); await pintarMeu(al[2]); await espera(1500); conf(await O.cabe(proj, ".cr-proj"), "👁️ 📽️ o mural de pixels cabe no projetor"); await proj.screenshot({ path: DIR + "/mural-projetor.png" });
  await pintarMeu(al[0], ".mu-c.ajuda");   // a Ana ajuda a terminar o pedaço do Davi
  conf(await ate(async () => !!(await mu()).fim, 12000), "o mural ficou igual ao modelo antes do tempo");
  g = await mu(); conf(g.nivel === 2 && g.pct === 100 && g.js.every(id => g.fim.pts[id] === 5) && g.pl[ids[0]] > g.pl[ids[1]], "missão cumprida para todos (+5); a Ana, que ajudou, acertou mais quadradinhos");
  conf(await ate(async () => /MURAL PRONTO/.test(await al[3].locator(".pr-fim").innerText())), "o fim mostra “Mural pronto”, até para o Davi, que não pintou");
  /* ---------- 🎁 parceiro surpresa ---------- */
  for (const p of al) { await p.locator(".pr-outra").click().catch(() => {}); await espera(200); await p.locator('.pr-aba[data-aba="mesinhas"]').click().catch(() => {}); }
  await ate(async () => await al[0].locator(".pr-surpresa:not([disabled])").count() === 1);
  await al[0].screenshot({ path: DIR + "/surpresa-botao.png" }); await al[0].locator(".pr-surpresa").click();
  let quem = -1; conf(await ate(async () => { for (const [k, p] of al.entries()) if (k && await p.locator(".pr-convite.surpresa").count()) { quem = k; return true; } return false; }), "🎁 o sorteio manda um convite verde, de parceiro surpresa, para um colega");
  await al[quem].screenshot({ path: DIR + "/surpresa-convite.png" });
  await al[quem].locator('.pr-convite [data-r="sim"]').click();
  const mesa = async () => Object.values((await doc()).partidas || {}).filter(m => !m.fim).sort((x, y) => y.em - x.em)[0];
  conf(await ate(async () => { const m = await mesa(); return m && m.sur === 1 && [m.a, m.b].includes(ids[0]) && [m.a, m.b].includes(ids[quem]); }), "aceitou: a mesa nasce marcada como parceiro surpresa");
  const m1 = await mesa(); conf((await T.loja())["config/juntos_9A"].partidas[m1.id] && ["cifra", "quizdupla", "revez", "pixel"].includes(m1.jogo), "o jogo sorteado é de fazer juntos (" + m1.jogo + ")");
  await prof.locator('.es-gav[data-g="mesas"] > summary').click().catch(() => {}); await espera(500);
  await prof.locator(`[data-enc="${m1.id}"]`).click().catch(() => {}); await espera(300); await prof.locator(`[data-enc="${m1.id}"]`).click().catch(() => {});
  conf(await ate(async () => { const m = (await doc()).partidas[m1.id]; return m && m.fim && !m.fim.sur; }), "encerrada pelo professor: sem o +1 extra (só vale jogando até o fim)");
  for (const p of [al[0], al[quem]]) await p.locator(".pr-outra").click().catch(() => {});
  /* ---------- controles ---------- */
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="chefao"]').count() === 1 && await prof.locator('[data-pj="mural"]').count() === 1 && await prof.locator('[data-pc="crChefe"]').count() === 3 && await prof.locator('[data-pc="crChefeF"]').count() === 3 && await prof.locator('[data-pc="crMural"]').count() === 3 && await prof.locator('[data-pc="surpresa"]').count() === 2, "painel: chefão e mural ligam e desligam; perguntas, vida, tempo do mural e o parceiro surpresa");
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 tudo cabe em 360 px");
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
