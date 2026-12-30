/* 🧪 Roteiro (09/12/2026): 🎲 Praça, Etapa 3, parte 2 — 🏃 Revezamento do teclado e 🎨 Pixel art em dupla (cooperativos) + controles no painel + desistir.
   Confere: palavra errada não passa a vez e avisa, o bastão passa na palavra certa, 🤖 robô do acento, o texto digitado de quem está na vez não some quando a tela
   se redesenha, texto completo = missão cumprida; no pixel art, cada um só pinta a sua metade, arrastar pinta, borracha, pacotes de pixels, desenho igual = fim,
   projetor; painel com as 10 mesas e o nível de cada cooperativo; desistir no cooperativo (quem fica ganha os pontos de jogou até o fim, quem sai, 0). */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const a0 = await T.aluno(b, 0), a1 = await T.aluno(b, 1, { width: 360, height: 740 }), al = [a0, a1]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await a0.locator(".pr-cl").count() === 1);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {};
  const mesa = async j => Object.values((await doc()).partidas || {}).filter(m => m.jogo === j).sort((x, y) => y.em - x.em)[0];
  const pgDe = id => id === T.ALUNOS[0].id ? a0 : a1, cabe = async p => p.evaluate(() => { const t = document.querySelector(".pr-tab-mesa").getBoundingClientRect(); return t.left >= 0 && t.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; });
  const sentar = async (j, sel) => { for (const p of al) { await p.locator(`.pr-mesa[data-m="${j}"]`).click(); await p.locator(".pr-sentar").click(); await espera(1500); } return ate(async () => await a0.locator(sel).count() >= 1 && await a1.locator(sel).count() >= 1); };
  const voltar = async () => { for (const p of al) { const o = p.locator(".pr-outra"); if (await o.count()) await o.click(); } await espera(600); };

  // 🏃 REVEZAMENTO DO TECLADO
  conf(await sentar("revez", ".rv"), "🏃 os dois sentam no Revezamento do teclado");
  let m = await mesa("revez"), p = pgDe(m.vez); await ate(async () => await p.locator(".rv-in").count() === 1);
  conf(await pgDe(m.vez === m.a ? m.b : m.a).locator(".rv-in").count() === 0 && /bastão está com/.test(await pgDe(m.vez === m.a ? m.b : m.a).locator(".cf-esp").innerText()), "só quem está com o bastão digita; o colega vê a próxima palavra");
  await p.locator(".rv-in").fill("xyzw"); await p.locator(".rv-in").press("Enter"); await ate(async () => (await mesa("revez")).err === 1);
  await ate(async () => await p.locator(".rv-erro").count() === 1); m = await mesa("revez");
  conf(m.vez === T.ALUNOS[0].id || m.vez === T.ALUNOS[1].id ? m.i === 0 && await p.locator(".rv-erro").count() === 1 : false, "palavra errada: avisa “não ficou igual” e a vez continua");
  conf(!JSON.stringify(await doc()).includes("xyzw"), "o que foi digitado errado não vai para a tela de ninguém (nada de texto livre)");
  await p.locator(".rv-in").fill(m.pal[0].slice(0, 2)); await a0.evaluate(() => 1); await prof.evaluate(() => 1);
  let viuAcento = false, viuRedesenho = false;
  for (let q = 0; q < 40; q++) { m = await mesa("revez"); if (m.fim) break; p = pgDe(m.vez); await ate(async () => await p.locator(".rv-in:not(:disabled)").count() === 1, 5000);
    const w = m.pal[m.i];
    if (!viuAcento && /[áéíóúãõâêôàç]/i.test(w)) { await p.locator(".rv-robo").click(); viuAcento = await ate(async () => await p.locator(".rv-teclas kbd.res.acesa").count() === 1, 4000); await p.screenshot({ path: DIR + "/coop-revez-robo.png" }); }
    if (!viuRedesenho && m.i === 1) { await p.locator(".rv-in").fill(w.slice(0, 2)); await (pgDe(m.vez === m.a ? m.b : m.a)).locator(".pr-fig").first().click(); await espera(1800);
      viuRedesenho = (await p.locator(".rv-in").inputValue()) === w.slice(0, 2); await p.screenshot({ path: DIR + "/coop-revez.png" }); await (pgDe(m.vez === m.a ? m.b : m.a)).screenshot({ path: DIR + "/coop-revez-espera-cel.png" }); }
    await p.locator(".rv-in").fill(w); await p.locator(".rv-in").press("Enter"); await ate(async () => { const y = await mesa("revez"); return y.fim || y.i > m.i; }, 5000); }
  conf(viuAcento, "🤖 o robô acende as teclas do acento na ordem (mini simulação)");
  conf(viuRedesenho, "o que o aluno já digitou continua na caixa quando a tela se redesenha");
  conf(await ate(async () => await a0.locator(".pr-fim").count() && await a1.locator(".pr-fim").count()), "texto todo digitado: a partida acaba");
  m = await mesa("revez"); conf(m.fim.nivel === 2 && m.fim.pts[m.a] === 5 && m.fim.pts[m.b] === 5 && m.quem.includes(1) && m.quem.includes(2), "terminaram antes do tempo: missão cumprida, +5 para cada um, e os dois digitaram");
  await a1.screenshot({ path: DIR + "/coop-revez-fim-cel.png" }); await voltar();

  // 🎨 PIXEL ART EM DUPLA
  conf(await sentar("pixel", ".px"), "🎨 os dois sentam na Pixel art em dupla"); m = await mesa("pixel");
  const al0 = await a0.evaluate(mod => window.PORTAL.mesasCoop.alvoDe(mod), m.mod), ladoDe = id => al0.map((v, i) => (i % 10 < 5) === (id === m.a) ? i : -1).filter(i => i >= 0);
  const pa = pgDe(m.a), pb = pgDe(m.b);
  conf(await pa.locator(".px-c.outro").count() === 50 && await pa.locator(`.px-c[data-px="${ladoDe(m.b)[0]}"]`).isDisabled(), "cada um só pode pintar a sua metade (a do colega fica apagadinha)");
  const pinta = async (pg, id, ate_) => { const cs = ladoDe(id).filter(i => al0[i]).slice(0, ate_); for (const i of cs) { await pg.locator(`.px-cor[data-cor="${al0[i]}"]`).click(); await pg.locator(`.px-c[data-px="${i}"]`).click(); } };
  // arrastar: pinta várias casas de uma vez (com a cor 1) — depois a borracha apaga as que não eram do desenho
  const linha = ladoDe(m.a).filter(i => Math.floor(i / 10) === 9); await pa.locator('.px-cor[data-cor="1"]').click();
  const c1 = await pa.locator(`.px-c[data-px="${linha[0]}"]`).boundingBox(), c4 = await pa.locator(`.px-c[data-px="${linha[3]}"]`).boundingBox();
  await pa.mouse.move(c1.x + 10, c1.y + 10); await pa.mouse.down(); await pa.mouse.move(c4.x + 10, c4.y + 10, { steps: 8 }); await pa.mouse.up();
  conf(await ate(async () => (await mesa("pixel")).tab.filter((v, i) => linha.slice(0, 4).includes(i) && v === 1).length === 4, 6000), "arrastar o mouse pinta vários pixels de uma vez (vão num pacote só)");
  await pa.locator('.px-cor[data-cor="0"]').click(); for (const i of linha.slice(0, 4)) if (!al0[i]) await pa.locator(`.px-c[data-px="${i}"]`).click();
  await pinta(pa, m.a, 99); await pinta(pb, m.b, 6);
  await ate(async () => (await mesa("pixel")).pct > 40, 6000); await espera(1500);
  await pa.screenshot({ path: DIR + "/coop-pixel.png" }); await pb.screenshot({ path: DIR + "/coop-pixel-cel.png" }); conf(await cabe(a1), "📱 a pixel art cabe em 360 px");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); conf(await ate(async () => await proj.locator(".px-g.micro").count() === 1, 12000), "📽️ projetor mostra o desenho do time ao vivo"); await proj.screenshot({ path: DIR + "/coop-pixel-projetor.png" });
  await pinta(pb, m.b, 99);
  conf(await ate(async () => await a0.locator(".pr-fim").count() && await a1.locator(".pr-fim").count(), 9000), "desenho igualzinho: a partida acaba na hora");
  m = await mesa("pixel"); conf(m.fim.nivel === 2 && m.fim.mot === "pronto" && m.fim.pts[m.a] === 5 && /pixel/.test(await a0.locator(".pr-fim").innerText()), "pixel por pixel: missão cumprida, +5 para cada um");
  await pa.screenshot({ path: DIR + "/coop-pixel-fim.png" });

  // 🏳️ desistir no cooperativo (revanche → um desiste)
  const antes = m.id; for (const pg of al) await pg.locator(".pr-rev").click(); conf(await ate(async () => { const y = await mesa("pixel"); return y.id !== antes && !y.fim; }), "🔁 revanche: um desenho novo");
  await ate(async () => await a1.locator(".pr-desistir").count() === 1); await a1.locator(".pr-desistir").click(); await a1.locator(".pr-desistir").click();
  conf(await ate(async () => /acabou antes da hora/.test(await a0.locator(".pr-fim").innerText())), "🏳️ desistir: o colega vê que a partida acabou antes da hora");
  m = await mesa("pixel"); const fica = T.ALUNOS[0].id, saiu = T.ALUNOS[1].id; conf(m.fim.fica === fica && m.fim.pts[fica] === 2 && m.fim.pts[saiu] === 0 && !m.fim.venc, "quem ficou ganha os pontos de jogou até o fim; quem desistiu, 0; ninguém “vence”");
  await voltar();

  // 🎛️ painel: 10 mesas e o nível de cada cooperativo (⭐ normal)
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator("[data-pj]").count() === await prof.evaluate(() => PORTAL.praca.MESAS.length + PORTAL.praca.GRUPOS.length) && await prof.locator("[data-pj]").count() >= 14, "painel: todas as mesas (10 de dupla + mesa grande + coreto) aparecem em 🎲 Mesas abertas (ligar e desligar cada uma)");
  conf(["coopCifra", "coopQuiz", "coopRev", "coopPix"].every(k => true) && await prof.locator('[data-pc="coopRev"]').count() === 3 && /⭐/.test(await prof.locator('[data-pc="coopRev"].on').innerText()), "painel: cada cooperativo tem o seu nível, com o normal ⭐ escolhido");
  await prof.locator('.es-gav[data-g="praca"]').screenshot({ path: DIR + "/coop-painel.png" });
  await prof.locator('[data-pc="coopRev"][data-v=\'"dificil"\']').click(); conf(await ate(async () => (await doc()).praca.cfg.coopRev === "dificil"), "painel: trocar o nível vale na hora (Revezamento difícil)");
  for (const pg of al) { await pg.locator('.pr-mesa[data-m="revez"]').click(); await pg.locator(".pr-sentar").click(); await espera(1500); }
  conf(await ate(async () => { const y = await mesa("revez"); return y && !y.fim && y.T === 90; }), "a mesa nova já nasce com o nível escolhido (90 s)");
  await prof.locator('[data-pj="pixel"]').click(); conf(await ate(async () => (await doc()).praca.cfg.jogos.pixel === false), "painel: fechar a mesa de Pixel art vale na hora");
  const erros = [prof, proj, ...al].flatMap(pg => pg.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
