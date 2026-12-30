/* 🧪 Roteiro (10/12/2026): 🎪 Coreto — o ✏️ Desenhe e adivinhe. Painel = servidor; 4 alunos (o 2º no celular) e o projetor.
   Confere: entrar na sala, a escolha secreta da palavra (só o desenhista vê os botões; a escolha não vai para o documento da turma),
   montar o quadro só com figurinhas (aba, figurinha, casa, tocar de novo tira, borracha), o quadro chegando ao vivo nos colegas e no projetor,
   ninguém adivinha com o quadro vazio, uma tentativa só, a resposta com a explicação, os pontos (+1 quem acerta, +2 o desenhista),
   a tela do desenhista que escolhe sozinha quando o tempo vai acabar, o fim e os controles do painel. As regras em si ficam em ferramentas/testar_coreto.js. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms)), DIR = process.env.PRINTS || "/tmp";
const ate = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await espera(150); } return false; };
const O = require("./olho.js"); (async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 45, liga: true, tutorial: "botao", crConta: 20, crDesR: "3", crDesT: 45 } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2000);
  const al = [await T.aluno(b, 0), await T.aluno(b, 1, { width: 360, height: 740 }), await T.aluno(b, 2), await T.aluno(b, 3)]; await espera(3500);
  for (const p of al) await p.locator(".c-praca").click(); await ate(async () => await al[0].locator(".pr-cl").count() === 3);
  const doc = async () => (await T.loja())["config/juntos_9A"] || {}, segredo = async () => (await T.loja())["prof/praca_9A"] || {};
  const jogo = async () => Object.values((await doc()).grupos || {}).filter(g => g.jogo === "desenhe").sort((x, y) => y.em - x.em)[0];
  const ids = T.ALUNOS.slice(0, 4).map(a => a.id), pag = id => al[ids.indexOf(id)];
  for (const p of al) { await p.locator('.pr-aba[data-aba="coreto"]').click(); await espera(200); await p.locator('.pr-mesa[data-c="desenhe"]').click(); await espera(200); }
  conf(await al[0].locator('.pr-mesa[data-c="desenhe"]').count() === 1, "🎪 o ✏️ Desenhe e adivinhe aparece no Coreto");
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await espera(1000);
  for (const p of al) { await p.locator(".gm-sentar").click(); await espera(300); }
  await ate(async () => (await doc()).praca.gsala.desenhe.length === 4); await al[0].locator(".gm-comeca").click();
  conf(await ate(async () => { const g = await jogo(); return g && !g.fim && g.js.length === 4 && g.fase === "esc"; }), "▶️ começa com os 4, na escolha da palavra");
  let g = await jogo(); const d1 = g.des, D1 = pag(d1), outros1 = g.js.filter(id => id !== d1);
  await ate(async () => await D1.locator(".dz-op[data-w]").count() === 6);
  conf(await D1.locator(".dz-op[data-w]").count() === 6 && await pag(outros1[0]).locator(".dz-op[data-w]").count() === 0 && await pag(outros1[0]).locator(".dz-escolha .dz-op").count() === 6, "só o desenhista tem os botões de escolher; os colegas veem as 6 palavras");
  await D1.screenshot({ path: DIR + "/desenhe-escolha.png" }); await proj.screenshot({ path: DIR + "/desenhe-projetor-escolha.png" });
  const palavra = g.ops[2]; await D1.locator('.dz-op[data-w="2"]').click();
  conf(await ate(async () => (await jogo()).fase === "des"), "escolheu: começa o desenho");
  conf(!JSON.stringify(await jogo()).includes('"w":') && (((await segredo()).esc || {})[g.id] || {}).w === 2, "🤫 a palavra escolhida vai só para o segredo do professor");
  conf(await ate(async () => (await D1.locator(".dz-secreta").innerText()).includes(palavra)), `o desenhista vê a palavra dele (${palavra})`);
  const G1 = pag(outros1[0]);
  conf(await G1.locator(".dz-op[data-g]:not([disabled])").count() === 0, "com o quadro vazio, os botões de adivinhar ficam travados");
  // monta o quadro: 💻 na casa 0, troca de aba e põe 🌐 na casa 1, põe e tira 🔥, borracha
  await D1.locator('.dz-fig[data-f="0"]').click(); await D1.locator('.dz-casa[data-c="0"]').click();
  await D1.locator('.dz-aba[data-aba="1"]').click(); await D1.locator(".dz-fig").first().click(); await D1.locator('.dz-casa[data-c="1"]').click();
  await D1.locator('.dz-casa[data-c="7"]').click(); await D1.locator('.dz-casa[data-c="7"]').click();
  await D1.locator('.dz-aba[data-aba="2"]').click(); await D1.locator(".dz-fig").nth(0).click(); await D1.locator('.dz-casa[data-c="2"]').click();
  await D1.locator('.dz-fig.borr').click(); await D1.locator('.dz-casa[data-c="2"]').click();
  await D1.locator(".dz-fig").nth(0).click(); await D1.locator('.dz-casa[data-c="3"]').click();
  conf(await D1.locator(".dz-casa.cheia").count() === 3, "no quadro do desenhista: 3 figurinhas (tocar de novo tirou uma, a borracha apagou outra)");
  conf(await ate(async () => (await jogo()).qd.replace(/-/g, "").length === 6), "o quadro chega ao painel (1 pacote por segundo, não a cada toque)");
  conf(await ate(async () => await G1.locator(".dz-casa.cheia").count() === 3 && await al[1].locator(".dz-casa.cheia").count() === (ids.indexOf(d1) === 1 ? 3 : 3)), "👀 os colegas (e o celular) veem o mesmo quadro ao vivo");
  conf(await ate(async () => await proj.locator(".dz-quadro.grande .dz-casa.cheia").count() === 3), "📽️ o projetor mostra o quadro grande");
  await D1.screenshot({ path: DIR + "/desenhe-desenhista.png" }); await G1.screenshot({ path: DIR + "/desenhe-adivinha.png" }); await al[1].screenshot({ path: DIR + "/desenhe-cel.png" }); conf(await O.cabe(proj, ".cr-proj, .cr-proj .dz-op"), "👁️ 📽️ o desenho e as palavras cabem no projetor"); await proj.screenshot({ path: DIR + "/desenhe-projetor.png" });
  // o desenhista continua montando enquanto um colega tenta: o quadro dele não se perde
  const certo = g.ops.indexOf(palavra), errado = (certo + 1) % 6;
  await G1.locator(`.dz-op[data-g="${certo}"]`).click(); await D1.locator(".dz-fig").nth(1).click(); await D1.locator('.dz-casa[data-c="9"]').click();
  conf(await ate(async () => (await jogo()).nresp === 1) && await G1.locator(".dz-op[data-g]:not([disabled])").count() === 0, "tentou uma vez: os botões travam (uma tentativa só)");
  await espera(1500); conf(await D1.locator(".dz-casa.cheia").count() === 4, "a tela do desenhista não se redesenha no meio do desenho (nada se perde)");
  await pag(outros1[1]).locator(`.dz-op[data-g="${errado}"]`).click(); await pag(outros1[2]).locator(`.dz-op[data-g="${certo}"]`).click();
  conf(await ate(async () => (await jogo()).fase === "ver"), "todos tentaram: aparece a resposta na hora");
  g = await jogo(); conf(g.cert === certo && g.pl[outros1[0]] === 1 && g.pl[outros1[1]] === 0 && g.pl[outros1[2]] === 1 && g.pl[d1] === 2, "pontos: +1 para quem acertou; 2 de 3 acertaram = +2 para o desenhista");
  conf(await ate(async () => /Você acertou/.test(await G1.locator(".cr-ver").innerText()) && /\+2/.test(await D1.locator(".cr-ver").innerText()) && /Não foi desta vez/.test(await pag(outros1[1]).locator(".cr-ver").innerText())), "cada um vê o seu resultado e a explicação da palavra");
  await G1.screenshot({ path: DIR + "/desenhe-resposta.png" }); await proj.screenshot({ path: DIR + "/desenhe-projetor-resposta.png" });
  // 2ª rodada: o desenhista não escolhe; a tela dele escolhe sozinha faltando 2,5 s e ele fica sabendo qual é
  conf(await ate(async () => { const x = await jogo(); return x.r === 1 && x.fase === "esc" && x.des !== d1; }, 12000), "2ª rodada: outro desenhista");
  g = await jogo(); const d2 = g.des, D2 = pag(d2), antes2 = g.pl[d2] || 0;
  conf(await ate(async () => (await jogo()).fase === "des", 15000), "o desenhista não escolheu: a tela dele escolheu sozinha antes do tempo acabar");
  g = await jogo(); const w2 = (((await segredo()).esc || {})[g.id] || {}).w;
  conf(typeof w2 === "number" && await ate(async () => (await D2.locator(".dz-secreta").innerText()).includes(g.ops[w2])), "…e ele vê qual palavra foi");
  await D2.locator(".dz-fig").first().click(); await D2.locator('.dz-casa[data-c="0"]').click();
  await ate(async () => (await jogo()).qd !== "--".repeat(24));
  for (const id of g.js.filter(id => id !== d2)) await ate(async () => { const bt = pag(id).locator(`.dz-op[data-g="${w2}"]:not([disabled])`); if (await bt.count()) { await bt.click(); return true; } return false; });
  conf(await ate(async () => (await jogo()).fase === "ver") && (await jogo()).pl[d2] === antes2 + 2, "todos acertaram: +2 para o desenhista");
  // 3ª rodada (3 desenhistas, painel): passa direto e acaba
  conf(await ate(async () => (await jogo()).r === 2, 12000), "3ª rodada");
  g = await jogo(); const D3 = pag(g.des); await ate(async () => await D3.locator(".dz-op[data-w]").count() === 6); await D3.locator('.dz-op[data-w="0"]').click();
  await ate(async () => (await jogo()).fase === "des"); await D3.locator(".dz-fig").first().click(); await D3.locator('.dz-casa[data-c="4"]').click(); await ate(async () => (await jogo()).qd !== "--".repeat(24));
  for (const id of g.js.filter(id => id !== g.des)) await ate(async () => { const bt = pag(id).locator('.dz-op[data-g="0"]:not([disabled])'); if (await bt.count()) { await bt.click(); return true; } return false; });
  conf(await ate(async () => !!(await jogo()).fim, 15000), "3 desenhistas (painel): a partida termina");
  g = await jogo(); const mx = Math.max(...Object.values(g.pl)); conf(g.fim.ven.length >= 1 && g.fim.ven.every(id => g.pl[id] === mx) && g.fim.mot === "placar", "vence quem fez mais ⭐");
  conf(await ate(async () => (await Promise.all(al.map(p => p.locator(".pr-fim").count()))).every(n => n === 1)), "os 4 veem o fim");
  await al[0].screenshot({ path: DIR + "/desenhe-fim.png" });
  conf(await al[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "📱 o Desenhe e adivinhe cabe em 360 px");
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(400); await T.servidorTudo(prof);
  conf(await prof.locator('[data-pj="desenhe"]').count() === 1 && await prof.locator('[data-pc="crDesR"]').count() === 3 && await prof.locator('[data-pc="crDesT"]').count() === 3, "painel: o Desenhe liga e desliga; desenhistas e tempo");
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou", e.message.slice(0, 600)); process.exit(1); });
