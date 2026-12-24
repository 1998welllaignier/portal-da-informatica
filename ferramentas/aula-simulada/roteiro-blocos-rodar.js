/* 🧪 Roteiro (19/12/2026, pedido do professor): nos blocos, ▶️ Rodar errado NÃO conta como tentativa (só dica e resolução pesam);
   fica em st.rodadas, o aluno vê o aviso (testar não tira ponto; o professor acompanha), erro rápido conta como chute
   (pausa com texto dos blocos) e com 5 ou mais erros aparece o aviso de que o professor foi avisado. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const aid = "informatica-9ano-2027-1bim", d = T.hoje(), R = {};
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, espera: false, largadaEm: Date.now() - 60000, aid, mid: "m4", titulo: "Missão 4", travar: false, fixo: true } });
  const a = await T.aluno(b, 0);
  await a.evaluate(x => location.hash = "#/missao/" + x + "/m1/comecar", aid); await a.waitForTimeout(2500); await T.fecharJanelas(a);
  // acha a 1ª página com tarefa de blocos (hoje é a M4 do 9º 2027, a missão do dia acima) e libera as anteriores
  const alvo = await a.evaluate(async aid => { const P = window.PORTAL; await P.carregarApostila(aid);
    for (const m of P.conteudo[aid].missoes) { const pages = P.montarMissao(aid, m.id).pages; const i = pages.findIndex(p => (p.atividades || []).some(x => x.tipo === "blocos"));
      if (i < 0) continue; const s = P.sess.get(), k = "portalJK:v1:" + aid + ":" + s.turma + ":id:" + s.alunoIds.join("+");
      const pr = P.store.get(k, null) || { visitas: {}, atv: {}, atualizado: 0 }; pages.slice(0, i).forEach(p => { pr.visitas[m.id + "/" + p.id] = 1;
        (p.atividades || []).forEach(x => { if (!x.opcional) pr.atv[x.id] = Object.assign({ tentativas: 0, dicas: 0, r2: 1 }, pr.atv[x.id] || {}, { status: "certo", quando: Date.now() }); }); });
      pr.atualizado = Date.now(); P.store.set(k, pr);
      return { mid: m.id, pg: pages[i].id, atv: pages[i].atividades.find(x => x.tipo === "blocos").id, k }; } return null; }, aid);
  R.achouTarefaDeBlocos = !!alvo; console.log("tarefa:", alvo);
  await a.evaluate(x => location.hash = "#/missao/" + x.aid + "/" + x.mid + "/" + x.pg, Object.assign({ aid }, alvo)); await a.waitForTimeout(3500); await T.fecharJanelas(a);
  const box = a.locator(".atv", { has: a.locator("[data-rodar]") }).first();
  const st = () => a.evaluate(x => { const P = window.PORTAL, pr = P.store.get(x.k, {}); return (pr.atv || {})[x.atv] || {}; }, alvo);
  // 📖 toca no 👌 OK do aviso de leitura (o aviso aparece depois que o editor carrega) e roda pelo botão de verdade
  await a.waitForTimeout(1500); await a.evaluate(() => document.querySelectorAll(".atv-ler-ok").forEach(b => b.click())); await a.waitForTimeout(400);
  const rodar = () => box.locator("[data-rodar]").evaluate(e => e.click());
  await rodar(); await a.waitForTimeout(4500);   // 1º erro, devagar (não é chute)
  let s1 = await st(); const fb1 = await box.innerText();
  R.rodarNaoContaTentativa = (s1.tentativas || 0) === 0 && s1.rodadas === 1;
  R.avisoTestarNaoTiraPonto = /rodar de novo não tira ponto/.test(fb1) && /o professor acompanha/.test(fb1);
  for (let i = 0; i < 4; i++) { await rodar(); await a.waitForTimeout(300); }   // 3 erros rápidos seguidos (o 1º deste grupo ainda não é rápido) = chute
  const pausa = await a.locator(".atv-pausa").innerText().catch(() => "");
  R.chuteContaNosBlocos = ((await st()).chutes || 0) >= 2;
  R.pausaFalaDosBlocos = /Rodar sem pensar conta como chute/.test(pausa);
  await a.waitForFunction(() => !document.querySelector(".atv-pausa"), null, { timeout: 15000 }).catch(() => {});
  await a.waitForTimeout(4500); await rodar(); await a.waitForTimeout(800);
  const s5 = await st(); const fb5 = await box.innerText();
  R.cincoErrosAvisaProfessor = s5.rodadas >= 5 && /o professor foi avisado e pode vir te ajudar/.test(fb5);
  R.aindaSemTentativa = (s5.tentativas || 0) === 0;
  await box.locator(".atv-fb, .feedback, [class*=fb]").first().screenshot({ path: "/tmp/blocos-aviso.png" }).catch(() => box.screenshot({ path: "/tmp/blocos-aviso.png" }).catch(() => {}));
  // 🔴 no painel do professor: o Ao vivo mostra quem está errando muito nos blocos
  await a.waitForTimeout(3000);
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2500); await T.fecharJanelas(prof);
  await prof.locator('.pp-mesa:not([hidden]) [data-ms="vivo"], #pp-vivo:visible').first().click(); await prof.waitForTimeout(4000);
  const at = await prof.locator(".pp-vivo-dlg .pv-atencao").innerText().catch(() => "");
  await prof.locator(".pp-vivo-dlg .pv-atencao").screenshot({ path: "/tmp/blocos-aovivo.png" }).catch(() => {});
  R.professorVeNoAoVivo = /Errando muito nos blocos/.test(at); if (!R.professorVeNoAoVivo) console.log("atenção:", at.slice(0, 300));
  console.log("CONFERE:", JSON.stringify(R, null, 1).replace(/"/g, ""));
  console.log("erros", a.erros, prof.erros); await b.close(); })();
