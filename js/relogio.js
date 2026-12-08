/* ============================================================
   ⏰ RELÓGIO ÚNICO DA AULA (08/12/2026; causa do P15 em docs/PROBLEMAS-DO-PAINEL.md)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   O PROBLEMA: o "estou aqui" do aluno é gravado com a hora do SERVIDOR, mas o painel comparava com o relógio do WINDOWS do
   professor. Com esse relógio 3 minutos adiantado, todos apareciam "offline" (0 de 32 entraram, roleta "ninguém online").
   Do mesmo jeito, num PC de aluno adiantado a 🎡 roleta não aparecia e a 🎲 Praça dizia que o professor não estava levando os jogos.
   A REGRA: todo horário que um computador grava e OUTRO compara usa P.relogio.agora() dos dois lados, nunca Date.now().
   (Date.now() continua certo para contas dentro do mesmo computador: animação, tempo de jogo, cronômetro local.)

   Como mede (agora() = relógio do Windows + dif):
   - PAINEL: P.relogio.prof() grava e lê prof/relogio ao abrir e a cada 15 min (1 gravação + 1 leitura).
   - ALUNO: quase nunca gasta a mais (só mede por conta própria se a hora parecer errada). Escuta o próprio progresso/<aluno>_sessao, que js/nuvem.js já escuta e já renova a cada
     60 s com a hora do servidor; quando o sinal novo chega, a diferença aparece.
   - Outras abas do mesmo computador (placar, projetor) usam a mesma medida (localStorage).
   Diferença de até 3 s conta como zero: em computador com a hora certa, nada muda.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const CH = "portalJK:relogio", FOLGA = 3000, VALE = 30 * 60000;
  const ms = v => v == null ? 0 : typeof v === "number" ? v : v.toMillis ? v.toMillis() : (v.seconds || 0) * 1000;
  let dif = 0, medido = false;
  function definir(d, guardar) {
    dif = Math.abs(d) <= FOLGA ? 0 : Math.round(d); medido = true;
    if (guardar) try { localStorage.setItem(CH, JSON.stringify({ dif, em: Date.now() })); } catch (e) {}
  }
  function doGuardado(txt) { try { const x = JSON.parse(txt || "null"); if (x && typeof x.dif === "number" && Math.abs(Date.now() - x.em) < VALE) definir(x.dif, false); } catch (e) {} }
  try { doGuardado(localStorage.getItem(CH)); } catch (e) {}
  addEventListener("storage", e => { if (e.key === CH) doGuardado(e.newValue); });

  /* ---------------- painel do professor ---------------- */
  let profEm = 0, medindo = false;
  // grava a hora do servidor e lê de volta; ida e volta demorada (ou relógio mexido no meio) = medida ruim, fica a anterior
  async function medir(ref, extra) {
    const t0 = Date.now(); await ref.set(Object.assign({ relogio: firebase.firestore.FieldValue.serverTimestamp() }, extra || {}), { merge: true });
    const t1 = Date.now(), sn = await ref.get(), srv = ms(sn.exists && sn.data().relogio);
    if (!srv || t1 < t0 || t1 - t0 > 10000) return false;
    definir(srv - (t0 + t1) / 2, true); return true;
  }
  async function medirProf() {
    if (medindo) return; medindo = true; let ok = false;
    try { ok = await medir(P.nuvem.app(0).db.collection("prof").doc("relogio")); } catch (e) {}
    profEm = ok ? Date.now() : Date.now() - VALE / 2 + 60000;   // não deu: tenta de novo em 1 min
    medindo = false;
  }
  function prof() { const passou = Date.now() - profEm; if (passou > VALE / 2 || passou < 0) medirProf(); }   // "< 0": acertaram o relógio para trás

  /* ---------------- aluno ---------------- */
  let chave = "", solta = null, ult = 0, amostras = [];
  function ligarAluno() {
    let s = null; try { s = P.sess && P.sess.get && P.sess.get(); } catch (e) {}
    const ids = s && s.nuvem && !s.prof && s.alunoIds || [], k = ids.length ? ids[0] + "|" + s.entrou : "";
    if (k === chave) return;
    if (solta) { try { solta(); } catch (e) {} solta = null; }
    chave = ""; ult = 0; amostras = [];
    if (!k || !P.nuvem || !P.nuvem.app) return;
    let x; try { x = P.nuvem.app(0); } catch (e) { return; }
    if (!x.auth.currentUser) return;   // o login ainda não voltou: tenta na próxima passada
    chave = k; let primeira = true;
    try { solta = x.db.collection("progresso").doc(ids[0] + "_sessao").onSnapshot(sn => {
      const pg = ms(sn.exists && sn.data().ping), novo = pg && pg !== ult, era1 = primeira; ult = pg; primeira = false;
      if (sn.metadata && sn.metadata.hasPendingWrites) return;
      // a 1ª leitura pode ser um sinal antigo, então não serve de medida; mas, se ela está longe da hora deste computador,
      // ou o sinal é velho ou o relógio está errado: mede na hora (1 gravação + 1 leitura, só nesse caso)
      if (era1) { if (pg && Math.abs(pg - Date.now()) > 60000) medir(x.db.collection("progresso").doc(ids[0] + "_palco"), { alunoId: ids[0], turma: s.turma, tipo: "palco" }).catch(() => {}); return; }
      if (!novo) return;
      // o sinal chega sempre um pouquinho atrasado; a maior diferença das últimas 5 é a que menos demorou na rede
      amostras = amostras.concat([pg - Date.now()]).slice(-5);
      if (Math.max(...amostras) - Math.min(...amostras) > 60000) amostras = amostras.slice(-1);   // acertaram o relógio no meio: vale a nova
      definir(Math.max(...amostras), true);
    }, () => { solta = null; setTimeout(() => { chave = ""; }, 30000); }); } catch (e) { chave = ""; }
  }
  setInterval(ligarAluno, 1000);

  P.relogio = {
    agora: () => Date.now() + dif,          // a hora do servidor, para comparar com o que outro computador gravou
    dif: () => dif,                         // servidor − Windows (negativo = este computador está adiantado)
    medido: () => medido,
    prof
  };
})();
