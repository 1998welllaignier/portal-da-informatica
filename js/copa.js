/* ⚔️ COPA DAS TURMAS (turma × turma, lobby Etapa 4; aprovado pelo professor em 10/12/2026)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   As turmas da MESMA série disputam entre si (ex.: 9º A × 9º B × 9º C × 9º D). Como cada turma tem a sua aula num dia
   e a presença muda muito, o que vale é a MÉDIA DE PONTOS POR ALUNO PRESENTE no placar da aula (não o total, para a turma
   pequena não perder só por ter menos gente).
   - O 🏁 Finalizar aula do painel grava em config/historico_<turma>.copa[dia] = { m: média, n: alunos com pontos }.
   - A copa soma as últimas aulas de cada turma (🎛️ Ajustes da aula › ⚔️ Copa das turmas: ⭐ últimas 4 aulas · 1 · todas)
     e faz a média delas. Turma sem aula finalizada aparece como "ainda sem aula". A 🧪 turma de teste não entra.
   - Aparece no lobby do aluno (sala de espera) e no projetor da praça. Liga e desliga nos Ajustes (⭐ ligada).
   - Leitura: um documento por turma da série, guardado por 2 minutos (não relê a cada mudança da tela). Teste: roteiro-copa.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const liga = () => !P.ajustes || P.ajustes.v("copa") !== false;
  const jan = () => (P.ajustes && +P.ajustes.v("copaJan")) || 4;
  // as turmas que disputam: da mesma série, sem a turma livre (Agregados), as arquivadas e a de teste
  const turmasDaSerie = t => { const se = ((P.catalogo && P.catalogo.series) || []).find(s => (s.turmas || []).some(x => x.id === t)); if (!se || se.agregados) return [];
    return (se.turmas || []).filter(x => !x.livre && !x.arquivada && !x.teste); };
  // média das últimas N aulas finalizadas (com pelo menos 1 aluno com pontos)
  const conta = (copa, n) => { const ano = P.calendario ? P.calendario.anoLetivo() : "", dias = Object.keys(copa || {}).filter(d => ((copa[d] || {}).n || 0) > 0 && (!ano || !/^\d{4}-/.test(d) || d.slice(0, 4) === ano))   // 26/12/2026: só o ano letivo em uso (a turma nova não herda os pontos da antiga)
     .sort().reverse().slice(0, n >= 99 ? 9999 : n);
    if (!dias.length) return null; return { m: Math.round(dias.reduce((s, d) => s + (+copa[d].m || 0), 0) / dias.length), aulas: dias.length }; };
  // a média de uma aula a partir do ranking do placar (cada linha do ranking: { pontos })
  const mediaAula = rk => { const l = (rk || []).filter(e => (e.pontos || 0) > 0); return l.length ? { m: Math.round(l.reduce((s, e) => s + e.pontos, 0) / l.length), n: l.length } : null; };
  const guarda = {};
  function ler(turma) {
    const ts = turmasDaSerie(turma); if (!ts.length || !liga()) return Promise.resolve(null);
    const k = ts.map(x => x.id).join(",") + "|" + jan(); if (guarda[k] && Date.now() - guarda[k].em < 120000) return guarda[k].p;
    const db = P.nuvem && P.nuvem.app ? P.nuvem.app(0).db : null; if (!db) return Promise.resolve(null);
    const p = Promise.all(ts.map(t => db.collection("config").doc("historico_" + t.id).get().then(x => (x.exists && x.data().copa) || {}).catch(() => ({}))))
      .then(cs => ts.map((t, i) => Object.assign({ id: t.id, nome: t.nome }, conta(cs[i], jan()) || { m: null, aulas: 0 }))
        .sort((a, b) => (b.m == null ? -1 : b.m) - (a.m == null ? -1 : a.m) || String(a.nome).localeCompare(String(b.nome))));
    guarda[k] = { em: Date.now(), p }; return p;
  }
  // o quadro da copa (lobby e projetor); "minha" = a turma de quem está olhando
  function html(lista, minha, grande) {
    if (!lista || lista.length < 2) return "";
    let pos = 0, ant = null; const lin = lista.map((x, i) => { if (x.m !== ant) { pos = i + 1; ant = x.m; } const med = x.m == null ? "" : ["🥇", "🥈", "🥉"][pos - 1] || pos + "º";
      return `<li class="${x.id === minha ? "eu" : ""}${x.m == null ? " sem" : ""}"><span>${med || "·"}</span><b>${esc(x.nome)}${x.id === minha ? " (a sua)" : ""}</b><i>${x.m == null ? "ainda sem aula" : x.m + " pts"}</i></li>`; }).join("");
    const n = jan();
    return `<div class="copa${grande ? " grande" : ""}"><p class="copa-t">⚔️ Copa das turmas</p><ol>${lin}</ol><p class="copa-r">Média de pontos por aluno presente ${n >= 99 ? "em todas as aulas" : n === 1 ? "na última aula" : `nas últimas ${n} aulas`}. Cada um conta!</p></div>`;
  }
  P.copa = { ler, html, conta, mediaAula, turmasDaSerie, liga };
})();
