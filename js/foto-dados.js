/* ============================================================
   📸 FOTO DOS DADOS (07/12/2026, pedido do professor: "painel que lê menos")
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   O 🗺️ Panorama e a 📅 Minha semana liam TODO o progresso de TODAS as turmas a cada abertura (a parte pesada: um documento
   por aluno e por missão). Agora essa parte fica guardada neste computador (a "foto") e só é lida de novo quando pode ter mudado.
   (07/12/2026, mais tarde: a pergunta das ❔ aulas sem registro, que aparece ao abrir o painel, usa a mesma foto.)
   O que o PROFESSOR muda (chamada, registro, ocorrência, cronograma, 📆 remarcar, lista de alunos) NÃO entra na foto: é pouco
   documento e continua lido na hora. Por isso nenhum botão precisa "lembrar" de atualizar nada, nem quando a mudança vem de
   outro computador. A foto de uma turma é refeita sozinha quando:
     1) não existe (navegador limpo) ou é de outro dia;
     2) a lista de alunos da turma mudou (entrou, saiu, trocou de turma);
     3) a turma teve (ou está tendo) aula depois da foto: pelo horário do dia (já com 📆 remarcar) ou pelo ▶️ Iniciar / 🏁 Finalizar.
   O que sobra (aluno que fez tarefa em casa no mesmo dia) aparece na foto do dia seguinte ou no 🔄 Atualizar agora.
   Guardado em localStorage "portalJK:foto:<turma>": só códigos internos dos alunos, apostila, missão e dias (sem nomes, sem notas);
   sai do computador quando o professor clica em Sair. Liga/desliga: config/geral.fotoDados (⭐ ligada). Teste: roteiro-foto-dados.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const PRE = "portalJK:foto:", V = 1;
  const cat = () => P.catalogo || {};
  const assina = ids => ids.slice().sort().join(",");
  const ms = v => v == null ? 0 : typeof v === "number" ? v : v.toMillis ? v.toMillis() : (v.seconds || 0) * 1000;
  function pegar(tid) { try { const f = JSON.parse(localStorage.getItem(PRE + tid) || "null"); return f && f.v === V && Array.isArray(f.prog) ? f : null; } catch (e) { return null; } }
  const lendo = {};
  const F = P.fotoDados = {
    /* guarda a leitura que acabou de ser feita (em = hora de ANTES da leitura, para nada escapar no meio) */
    guardar(tid, ids, prog, em) {
      const f = { v: V, dia: P.nuvem.hoje(), em, ids: assina(ids), prog: prog.filter(p => p.dias && p.alunoId).map(p => [p.alunoId, p.aid || "", p.mid || "", Object.keys(p.dias)]) };
      try { localStorage.setItem(PRE + tid, JSON.stringify(f)); } catch (e) { try { localStorage.removeItem(PRE + tid); } catch (e2) {} }   // sem espaço: lê de novo na próxima, sem perder nada
    },
    /* esta foto ainda serve? t = turma do catálogo; H = config/hoje_<turma> */
    serve(f, t, ids, H, agora) {
      if (!f || f.dia !== P.nuvem.hoje() || f.ids !== assina(ids) || f.em > agora) return false;
      const dur = P.horarios ? P.horarios.durMs(t) : (cat().duracaoAula || 75) * 60000, tol = P.ajustes.tolMs();
      // a foto foi tirada antes do fim da aula, e a aula já começou (tolerância antes e depois)
      const pegou = ini => agora >= ini - tol && f.em < ini + dur + tol;
      const d = new Date(agora), tR = P.remarcar ? P.remarcar.naData(t, agora) : t;
      if (tR.aula && tR.aula.ini && tR.aula.dia === d.getDay()) { const [h, m] = tR.aula.ini.split(":").map(Number); if (pegou(new Date(d).setHours(h, m, 0, 0))) return false; }
      H = H || {};
      if (H.iniciadaDia === f.dia && pegou(ms(H.iniciadaEm))) return false;   // iniciada fora do horário
      if (ms(H.finalizadaEm) > f.em) return false;
      return true;
    },
    /* progresso da turma para o Panorama e a Minha semana: a foto, se servir; senão lê e guarda. Devolve { prog, em } */
    async progresso(t, ids, H, ler, forcar) {
      const f = forcar ? null : pegar(t.id), agora = Date.now();
      if (F.serve(f, t, ids, H, agora)) return { em: f.em, prog: f.prog.map(([alunoId, aid, mid, dias]) => ({ alunoId, aid: aid || undefined, mid: mid || undefined, dias: Object.fromEntries(dias.map(d => [d, 1])) })) };
      // duas partes do painel pedindo a mesma turma ao mesmo tempo: uma leitura só
      if (lendo[t.id]) return lendo[t.id];
      return lendo[t.id] = (async () => { const prog = await ler(); F.guardar(t.id, ids, prog, agora); return { prog, em: agora }; })().finally(() => { delete lendo[t.id]; });
    },
    limpar() { try { Object.keys(localStorage).filter(k => k.indexOf(PRE) === 0).forEach(k => localStorage.removeItem(k)); } catch (e) {} }
  };
})();
