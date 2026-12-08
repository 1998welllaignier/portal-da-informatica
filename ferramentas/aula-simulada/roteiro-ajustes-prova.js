/* 🧪 Roteiro (08/12/2026): 🎛️ questões da 📝 prova, ♾️ laboratório e 🎮 Sala de jogos fora da aula (itens 11 a 13 da varredura).
   O número de questões congela no 📝 Ligar; recarregar no meio da prova não muda nada, mesmo com o professor mexendo no controle. */
const { chromium } = require("playwright"); const T = require("./turma.js"); const esp = ms => new Promise(r => setTimeout(r, ms));
const salvar = (pr, o) => pr.evaluate(o => window.PORTAL.nuvem.db().collection("config").doc("geral").set({ ajustes: o }, { merge: true }), o);
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), C = {}, R = {}, d = T.hoje(), aid = "informatica-9ano-4bim";
  await T.semear({ "config/hoje_9A": { dia: "" } });
  const pr = await T.professor(b, "#/painel/prova/9A"); await esp(3500); await T.fecharJanelas(pr); const doc = await pr.evaluate(() => window.PORTAL.docProva("9A"));
  // 🎮 Sala de jogos fora da aula: aberta ⭐ → fechada → abre pelo fim da missão
  const abrirAluno = async i => { const a = await T.aluno(b, i); await esp(1500); await T.fecharJanelas(a); return a; };
  const a2 = await abrirAluno(2); const ir = async (a, h) => { await a.evaluate(h => { location.hash = h; }, h); await esp(3000); await T.fecharJanelas(a); };
  await ir(a2, "#/jogos"); C.salaPadraoAberta = await a2.locator(".jogos5-box").count() === 1;
  await salvar(pr, { salaFora: false }); const a3 = await abrirAluno(3); await ir(a3, "#/apostila/" + aid); R.cta = (await a3.locator("#cta-jogos").innerText()).replace(/\s+/g, " "); C.ctaFechada = /fechada por enquanto/.test(R.cta); await a3.screenshot({ path: "/tmp/ajp-sala.png" });
  await ir(a3, "#/jogos"); C.salaFechada = await a3.locator(".jogos5-box").count() === 0;
  await a3.evaluate(() => sessionStorage.setItem("jogos-liberados", "9A|" + new Date().toDateString())); await ir(a3, "#/jogos"); C.abrePeloFim = await a3.locator(".jogos5-box").count() === 1; await salvar(pr, { salaFora: true });
  // 📝 prova: gaveta, escolhe 6, liga, aluno recebe 6; muda para 12 com a prova ligada e recarrega: continua 6
  const gv = pr.locator(".pp-nq-gav"); C.resumo = /turma 10 · Trilha 6/.test(await gv.locator("summary").innerText()); await gv.locator("summary").click();
  const poe = async (k, v) => { await pr.locator(`#pv-nq [data-aj="${k}"][data-v='${v}']`).click(); await esp(600); }; await poe("nq", 6); await poe("nqTrilha", 4); C.gavetaFica = await gv.evaluate(x => x.open) && /turma 6 · Trilha 4/.test(await gv.locator("summary").innerText());
  await pr.locator(".painel", { hasText: "Questões da prova" }).first().screenshot({ path: "/tmp/ajp-prova.png" });
  await pr.evaluate(() => { document.querySelectorAll("[data-m]").forEach((c, i) => { if (c.type === "checkbox") c.checked = true; }); const h = document.querySelector("#pv-ate"); if (h) { h.value = "23:59"; h.dispatchEvent(new Event("change")); } });
  await pr.locator("#pv-on").click(); await esp(2500); const cf = (await T.loja())["config/" + doc] || {}; R.cfg = [cf.aberta, cf.nq, cf.nqTrilha, cf.missoes]; C.ligouCom6 = cf.aberta === true && cf.nq === 6 && cf.nqTrilha === 4;
  const a0 = await abrirAluno(0); await ir(a0, "#/apostilas"); if (!/prova/.test(a0.url())) await ir(a0, "#/prova/" + aid); const nq = async a => a.locator(".pv-mapa button").count(), n1 = await nq(a0);
  await salvar(pr, { nq: 12 }); await esp(500); await a0.reload(); await esp(4500); const n2 = await nq(a0); R.questoes = [n1, n2]; C.aluno6 = n1 >= 6 && n1 <= 7; C.recarregouIgual = n2 === n1;
  // prova ligada antes desta versão (sem nq gravado) = 10, como sempre
  await pr.evaluate(async doc => { const r = window.PORTAL.nuvem.db().collection("config").doc(doc), x = (await r.get()).data(); delete x.nq; delete x.nqTrilha; await r.set(x); }, doc); const a1 = await abrirAluno(1); await ir(a1, "#/prova/" + aid); R.antiga = await nq(a1); C.provaAntiga10 = R.antiga - n1 === 4;
  await pr.evaluate(doc => window.PORTAL.nuvem.db().collection("config").doc(doc).set({ aberta: false }, { merge: true }), doc);
  // ♾️ laboratório
  const lab = async (aj) => { const a = await T.aluno(b, 4); await esp(1200);
    const r = await a.evaluate(async ([aid, aj]) => { const P = window.PORTAL; await P.carregarApostila(aid); const ap = P.ajustes.aplicar; ap({ ajustes: aj }); P.ajustes.aplicar = () => {};
      const o = { tem: P.montarMissao(aid, "m3").pages.some(p => p.id === "lab"), xpGuardado: P.podio.xpPartes(aid, "m3", { "m3-lab": { xp: 80, ac: 5 } }).lab }; if (!o.tem) return o;
      history.replaceState(null, "", "#/missao/" + aid + "/m3/lab"); const at = P.montarMissao(aid, "m3").pages.find(p => p.id === "lab").atividades[0], nova = () => { const x = document.createElement("div"); document.body.prepend(x); return x; }; let st = {}, c = nova();
      P.tipos.lab.render(c, at, { st, salvar() {} }); o.placar = c.innerText.replace(/\s+/g, " ").slice(0, 420); const es = ms => new Promise(z => setTimeout(z, ms));
      const todas = () => [...c.querySelectorAll(".lab-op")], vez = async certo => { for (let k = 0; k < 120 && !todas().some(x => !x.disabled); k++) await es(80); const ops = todas(); if (!ops.length) return null; ops[0].click(); await es(60); const ok = !!c.querySelector(".fb-ok"); const t = c.querySelector(".lab-fb").innerText; const p = c.querySelector(".lab-prox"); if (p) p.click(); await es(60); return { ok, t }; };
      // o teste chuta a 1ª opção: recomeça do zero até acertar numa das 2 primeiras (antes de a precisão e a volta mexerem nos pontos)
      for (let t = 0; t < 12 && !st.ac; t++) { st = {}; c.remove(); c = nova(); P.tipos.lab.render(c, at, { st, salvar() {} }); for (let k = 0; k < 2 && !st.ac; k++) { const x = await vez(); if (x && x.ok) o.primeiro = x.t; } } o.xp = st.xp; o.ac = st.ac;
      for (let k = 0; k < 14 && !o.pausou; k++) { await vez(); if (c.querySelector(".lab-pausa")) { o.pausou = true; o.seg = +c.querySelector(".lab-pausa-n b").textContent; } } return o; }, [aid, aj]); await a.close(); return r; };
  const [L1, L2, L3, L0] = await Promise.all([lab({}), lab({ labPt: "metade", labPausa: 10 }), lab({ labPt: "zero", labPausa: 0 }), lab({ lab: false })]);
  R.lab = { L1, L2, L3, L0 };
  C.labPadrao = L1.tem && /acerto vale 10/.test(L1.placar) && /\+50/.test(L1.placar) && L1.xp === 10; C.labMetade = /acerto vale 5/.test(L2.placar) && /\+25/.test(L2.placar) && L2.xp > 0 && L2.xp <= 5; C.labPausa10 = !L2.seg || L2.seg === 10;
  C.labTreino = /só treino/.test(L3.placar) && !/acerto vale/.test(L3.placar) && L3.xp === 0 && L3.ac > 0 && !L3.pausou; C.labDesligado = L0.tem === false && L0.xpGuardado === 80;
  console.log(JSON.stringify(R, null, 1)); console.log("CONFERE", C); console.log("erros", pr.erros, a0.erros, a1.erros, a2.erros, a3.erros); await b.close(); if (Object.values(C).some(x => !x)) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
