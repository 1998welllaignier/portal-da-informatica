/* 🧪 Roteiro (25/12/2026): 🎲 SALA DE CONVIDADOS. O professor abre a sala no painel (🎲), ganha códigos de 6 números com QR,
   dois convidados entram por …/#/sala/<código> com um nome, jogam o Jogo da velha pelo Servidor (a tela do professor é o servidor),
   jogam um jogo de sozinho, e o professor fecha a sala: os códigos param de valer e tudo o que os convidados gravaram é apagado. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { praca: { tempo: 20, liga: true } } });
  const prof = await T.professor(b, "#/painel");
  conf(await prof.locator('.pp-topo a[href="#/painel/convidados"]').count() === 1, "🎲 no topo do painel");
  await prof.locator('.pp-topo a[href="#/painel/convidados"]').click(); await espera(2500); await T.fecharJanelas(prof);
  conf(await prof.locator('[data-cv="abrir"]').count() === 1, "sala fechada: aparece 🟢 Abrir a sala");
  await prof.locator("#cv-n").selectOption("4"); await prof.locator('[data-cv="abrir"]').click(); await espera(2500);
  conf(await prof.locator(".cv-lug").count() === 4, "4 lugares");
  conf(await prof.locator(".cv-lug .cv-qr svg").count() === 4, "cada lugar tem um QR");
  let lj = await T.loja(); const S = lj["prof/convidados"] || {}, L = S.lugares || [];
  conf(L.length === 4 && L.every(l => /^\d{6}$/.test(l.cod)) && L.every(l => (lj["acessos/CV_" + l.cod] || {}).ativo === true), "códigos de 6 números gravados em acessos/CV_<código>");
  conf(!JSON.stringify(Object.keys(lj).filter(k => k.startsWith("config/")).map(k => lj[k])).includes(L[0].cod), "os códigos não ficam em nenhum documento público (config/)");
  await prof.screenshot({ path: "/tmp/sala-convidados-painel.png" });
  // dois convidados entram (um pelo QR com o código no endereço, o outro digitando)
  const g1 = await T.pagina(b, "conv", { width: 412, height: 860 }); await g1.goto(T.BASE + "/#/sala/" + L[0].cod); await espera(2500);
  conf(await g1.locator("#cv-cod").inputValue() === L[0].cod, "pelo QR: o código já vem preenchido");
  await g1.locator("#cv-nome").fill("Vinícius"); await g1.locator("#cv-form button").click(); await espera(3000);
  conf(await g1.locator("#cta-praca").count() === 1 && await g1.locator(".jogos5-box button").count() > 3, "convidado entrou: jogos em grupo + jogos de sozinho");
  await g1.screenshot({ path: "/tmp/sala-convidados-celular.png" });
  const g2 = await T.pagina(b, "conv"); await g2.goto(T.BASE + "/#/jogar"); await espera(2500);
  await g2.locator('a[href="#/sala"]').first().click(); await espera(1500);
  await g2.locator("#cv-cod").fill("999999"); await g2.locator("#cv-nome").fill("Rosa"); await g2.locator("#cv-form button").click(); await espera(2500);
  conf(/não vale/.test(await g2.locator(".cv-entrar").innerText().catch(() => "")), "código inventado não entra");
  await g2.locator("#cv-cod").fill(L[1].cod.slice(0, 3) + " " + L[1].cod.slice(3)); await g2.locator("#cv-nome").fill("Rosa"); await g2.locator("#cv-form button").click(); await espera(3000);
  conf(await g2.locator("#cta-praca").count() === 1, "pelo 🎮 Jogos do portal › 🎲 Tenho um código: entra digitando (com espaço no meio)");
  await espera(2000);
  const txt = await prof.locator(".cv-grid").innerText();
  conf(/Vinícius/.test(txt) && /Rosa/.test(txt) && /2 de 4/.test(await prof.locator("[data-cv-oc]").innerText()), "o painel mostra quem ocupou cada lugar (2 de 4)");
  // jogo em grupo: Jogo da velha
  for (const g of [g1, g2]) { await g.locator("#cta-praca").click(); await espera(400); }
  await espera(5000);
  conf(await g1.locator(".pr-cl", { hasText: "Rosa" }).count() === 1, "no Servidor, o Vinícius vê a Rosa");
  await g1.locator('.pr-mesa[data-m="velha"]').click(); await espera(400); if (await g1.locator(".pr-tut").count()) await g1.locator(".pr-tut-pula").click();
  await g1.locator(".pr-cl", { hasText: "Rosa" }).click(); await g1.locator(".pr-chamar").click(); await espera(4500);
  conf(await g2.locator(".pr-convite").count() === 1, "a Rosa recebe o chamado");
  await g2.locator('.pr-convite [data-r="sim"]').click(); await espera(4500);
  for (const g of [g1, g2]) if (await g.locator(".pr-tut").count()) await g.locator(".pr-tut-pula").click();
  conf(await g1.locator(".pr-velha").count() === 1 && await g2.locator(".pr-velha").count() === 1, "os dois jogam o Jogo da velha");
  const p1 = (await g1.locator(".pr-faixa.minha").count()) ? g1 : g2; await p1.locator('.pr-cel[data-i="4"]').click(); await espera(3500);
  conf(await g1.locator(".pr-cel.v1, .pr-cel.v2").count() === 1 && await g2.locator(".pr-cel.v1, .pr-cel.v2").count() === 1, "a jogada aparece nas duas telas");
  lj = await T.loja(); conf(!Object.keys(lj).some(k => /^progresso\/sim\d/.test(k) && JSON.stringify(lj[k]).includes("cv")), "nada dos convidados vai para os alunos");
  // fechar a sala
  await prof.locator('[data-cv="fechar"]').click(); await espera(500); await prof.locator('.pp-caixa button[value="sim"]').click(); await espera(3500);
  lj = await T.loja();
  conf(L.every(l => !lj["acessos/CV_" + l.cod]), "fechar: os códigos são apagados");
  conf(!Object.keys(lj).some(k => k.startsWith("progresso/") && (lj[k] || {}).turma === "CV"), "fechar: tudo o que os convidados gravaram é apagado");
  conf(await prof.locator('[data-cv="abrir"]').count() === 1, "o painel volta para 🟢 Abrir a sala");
  const g3 = await T.pagina(b, "conv"); await g3.goto(T.BASE + "/#/sala/" + L[2].cod); await espera(1500); await g3.locator("#cv-nome").fill("Pedro"); await g3.locator("#cv-form button").click(); await espera(2500);
  conf(/não vale/.test(await g3.locator(".cv-entrar").innerText().catch(() => "")), "depois de fechar, o código não entra mais");
  // o professor abre #/sala no mesmo navegador do painel: não sai do painel
  await prof.goto(T.BASE + "/#/sala"); await espera(2000);
  conf(/painel do professor/.test(await prof.locator(".tela").innerText()), "no navegador do painel, a sala avisa para usar outro aparelho (não desloga o professor)");
  const erros = [prof, g1, g2, g3].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();
