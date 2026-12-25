/* ============================================================
   📊 RELATÓRIO DA TURMA NO BIMESTRE (25/12/2026; desenho aprovado pelo professor)
   📒 Diário › 📊 Relatório da turma (#/painel/diario/<turma>/turma): uma página com a frase-resumo, a presença em cada
   aula, as notas, os assuntos do mais difícil para o mais fácil, quem precisa de atenção, os destaques e a palavra do professor.
   - As contas vêm do painel.js › telaDiario › contasDaTurma() (as mesmas da ✅ Chamada e do 🧮 Boletim); aqui só se desenha.
   - Outro bimestre do mesmo ano: telaDiario com { resumo: true, turma: true } e P._periodoForca, sem nenhuma leitura a mais.
   - A palavra do professor fica em prof/diario/turmas/<turma>.palavraPor[<bimestre>] (só o professor lê).
   - 🔒 Nunca mostra laudo, atendimento, Modo Helena, Trilha nem comportamento. 🙈 Esconder nomes vale para a tela, o PDF e o 📋 Copiar.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => P.util.esc(s), br = d => d.slice(8) + "/" + d.slice(5, 7);
  const nt = n => (Math.round(n * 100) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const pl = (n, um, mais) => n === 1 ? um : mais;
  const FAIXAS = [["9,0 a 10", x => x >= 8.95], ["7,0 a 8,9", x => x >= 6.95 && x < 8.95], ["5,0 a 6,9", x => x >= 5 && x < 6.95], ["abaixo de 5,0", x => x < 5]];

  /* os textos do relatório, uma vez só: a tela e o 📋 Copiar usam os mesmos */
  function partes(R, esconder) {
    const num = {}; let k = 0; const nome = a => esconder ? "Aluno " + (num[a.id] = num[a.id] || ++k) : a.nome;
    const L = R.alunos, com = L.filter(x => x.temNota), ok = com.filter(x => x.ok), rec = com.filter(x => x.rec), baixo = com.filter(x => !x.ok && !x.rec), sem = L.length - com.length;
    const media = com.length ? com.reduce((s, x) => s + x.nota, 0) / com.length : null;
    const aten = R.atencao.map(x => [nome(x.a), x.av.join("; ")]), dest = R.destaques.map(x => [nome(x.a), x.av.join("; ")]);
    const semFalta = R.semFalta.length && R.semFalta.length <= 12 ? R.semFalta.map(nome).join(", ") : "";
    const frase = [`A turma teve *${R.pct}% de presença*${com.length ? ` e *${ok.length} de ${L.length} ${pl(L.length, "aluno", "alunos")} ${pl(ok.length, "está", "estão")} na média*` : ""}.`,
      com.length ? "" : R.tarefas ? "" : "As notas aparecem depois da avaliação.",
      R.assuntos.length > 1 ? `O assunto mais difícil foi *“${R.assuntos[0].curto}”*, com ${R.assuntos[0].pct}% de acertos na 1ª tentativa.` : "",
      aten.length ? `*${aten.length === 1 ? "1 aluno precisa" : aten.length + " alunos precisam"} da sua atenção.*` : "Ninguém precisa de atenção especial."].filter(Boolean).join(" ");
    const cartoes = [[R.pct + "%", "de presença"], media != null && [nt(Math.round(media * 10) / 10), "média da turma"], com.length && [ok.length, "na média (5,0 ou mais)"], rec.length && [rec.length, pl(rec.length, "precisa de recuperação", "precisam de recuperação")],
      baixo.length && [baixo.length, "abaixo de 5,0 depois da recuperação"], sem && com.length && [sem, pl(sem, "falta fazer a avaliação", "faltam fazer a avaliação")]].filter(Boolean);
    const faixas = com.length ? FAIXAS.map(([t, f]) => [t, com.filter(x => f(x.nota)).length]).concat(sem ? [["sem avaliação", sem]] : []) : [];
    return { nome, frase, cartoes, faixas, aten, dest, semFalta };
  }

  const barra = (t, n, m, v) => `<div class="rt-h"><span>${t}</span><p>${n ? `<i style="width:${Math.round(n / m * 100)}%"></i>` : ""}</p><b>${v}</b></div>`;
  function html(R, op) {
    const X = partes(R, op.esconder), li = (L, vazio) => L.length ? `<ul>${L.map(([n, t]) => `<li><b>${esc(n)}</b>: ${esc(t)}</li>`).join("")}</ul>` : `<p class="ra-nada">${vazio}</p>`;
    const cab = `<div class="painel ra-barra rel-tela"><label>Período <select id="rt-per">${op.periodos.map(p => `<option value="${esc(p.id)}" ${p.id === R.pid ? "selected" : ""}>${esc(p.nome)}</option>`).join("")}</select></label>
      <span class="row-btns"><button type="button" class="btn btn-sec" id="rt-nomes" aria-pressed="${!!op.esconder}">${op.esconder ? "👀 Mostrar nomes" : "🙈 Esconder nomes"}</button><button type="button" class="btn btn-sec" id="rt-copiar">📋 Copiar</button><button type="button" class="btn btn-ok" id="rt-pdf">🖨️ PDF</button></span></div>`;
    if (!R.dias.length) return cab + `<div class="painel"><p>Ainda não há aula com chamada nesta turma neste bimestre. O relatório aparece sozinho depois da primeira aula.</p></div>`;
    const mxF = Math.max(...X.faixas.map(f => f[1]), 1), mxD = Math.max(...R.dias.map(d => d.tot), 1), dif = R.assuntos.length > 1 && R.assuntos[0].pct < 70 ? R.assuntos[0] : null;
    return cab + `<article class="rel-doc ra-doc rt-doc"><h2>📊 Relatório da turma · ${esc(op.turma)}</h2><p class="ra-sub">${esc(R.bim)}${R.parcial ? " (até " + br(R.parcial) + ")" : ""} · ${R.dias.length} ${pl(R.dias.length, "aula", "aulas")} · ${R.alunos.length} ${pl(R.alunos.length, "aluno", "alunos")}</p>
      <p class="ra-frase">${esc(X.frase).replace(/\*(.+?)\*/g, "<b>$1</b>")}</p>
      <div class="ra-n">${X.cartoes.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("")}</div>
      <div class="ra-g">
        <section class="ra-b"><h3>🗓️ Quantos vieram em cada aula</h3><div class="rt-cols">${R.dias.map(d => `<div title="${esc(d.titulo)}: ${d.n} de ${d.tot}"><b>${d.n}</b><i style="height:${Math.max(2, Math.round(d.n / mxD * 110))}px"></i><span>${br(d.d)}<small>${esc(d.curto)}</small></span></div>`).join("")}</div>${R.dias.every(d => d.tot === mxD) ? `<p class="rt-m">De ${mxD} alunos.</p>` : ""}</section>
        <section class="ra-b"><h3>🧮 Como ficaram as notas</h3>${X.faixas.length ? X.faixas.map(([t, n]) => barra(t, n, mxF, n)).join("") + `<p class="rt-m">Quantos alunos em cada faixa.</p>` : `<p class="ra-nada">As notas aparecem depois da avaliação.</p>`}</section>
        <section class="ra-b rt-w"><h3>🧩 Assuntos, do mais difícil para o mais fácil</h3>${R.assuntos.length ? `<div class="rt-2"><div class="rt-ass"><p class="rt-m">Acertos na 1ª tentativa, sem dica</p>${R.assuntos.map(x => barra(`${x.sig ? `<b>${esc(x.sig)}</b><br>` : ""}${esc(x.curto)}`, x.pct, 100, x.pct + "%")).join("")}</div>
          <div><p class="rt-m">Tarefas que mais derrubaram a turma (quantos erraram na 1ª vez)</p>${R.erros.length ? `<ul>${R.erros.map(x => `<li><b>${esc(x.t)}</b>${x.sig ? ` (${esc(x.sig)})` : ""}: ${x.e} de ${x.n}</li>`).join("")}</ul>` : `<p class="ra-nada">Nenhuma tarefa se destacou pelos erros.</p>`}${dif ? `<p class="rt-m">💡 Vale retomar ${dif.sig ? "a " : ""}<b>${esc(dif.sig || dif.curto)}</b> numa revisão ou no começo do próximo bimestre.</p>` : ""}</div></div>` : `<p class="ra-nada">Aparece quando pelo menos 3 alunos tiverem feito tarefas da mesma missão.</p>`}</section>
        <section class="ra-b ra-a"><h3>⚠️ Precisam da sua atenção</h3>${li(X.aten, "Ninguém. A turma vai bem.")}</section>
        <section class="ra-b rt-e"><h3>🌟 Destaques</h3>${li(X.dest, X.semFalta ? "" : "Aparecem conforme as notas e as missões entram.")}${X.semFalta ? `<p class="ra-mini"><b>Nenhuma falta:</b> ${esc(X.semFalta)}</p>` : ""}</section>
      </div>
      <section class="ra-b ra-v rt-p ${(op.palavra || "").trim() ? "" : "rel-tela"}"><h3>📝 Minha palavra sobre a turma</h3><textarea id="rt-pal" class="pp-area rel-tela" rows="3" placeholder="Escreva se quiser. Ex.: turma participativa; rende melhor com atividades em dupla.">${esc(op.palavra || "")}</textarea><p class="ra-reg-txt">${esc(op.palavra || "").replace(/\n/g, "<br>")}</p><div class="rel-tela"><button type="button" class="btn btn-peq" id="rt-salvar">💾 Salvar</button>${op.esconder ? ` <span class="rt-m">🙈 Os nomes estão escondidos. Confira se a sua palavra não cita ninguém.</span>` : ""}</div></section></article>
      <p class="ajuda rel-tela">As presenças são as da ✅ Chamada (falta justificada não derruba a frequência, como na 🗓️ Frequência) e as notas são as do 🧮 Boletim: corrigiu lá, muda aqui. Nas tarefas, vale a última vez que o aluno fez.</p>`;
  }

  function texto(R, op) {
    const X = partes(R, op.esconder), bl = (t, L) => L.length ? ["", t, ...L.map(([n, x]) => `- ${n}: ${x}`)] : [];
    return [`Relatório da turma · ${op.turma} · ${R.bim}${R.parcial ? " (até " + br(R.parcial) + ")" : ""}`, `${R.dias.length} ${pl(R.dias.length, "aula", "aulas")} · ${R.alunos.length} ${pl(R.alunos.length, "aluno", "alunos")}`, "", X.frase.replace(/\*/g, ""),
      ...(X.cartoes.length ? ["", "Números", ...X.cartoes.map(([n, t]) => `- ${n} ${t}`)] : []), ...bl("Quantos vieram", R.dias.map(d => [`${br(d.d)} (${d.curto || "aula"})`, `${d.n} de ${d.tot}`])), ...bl("Notas (quantos alunos)", X.faixas),
      ...bl("Assuntos, do mais difícil para o mais fácil (acertos na 1ª tentativa)", R.assuntos.map(x => [(x.sig ? x.sig + ", " : "") + x.curto, x.pct + "%"])), ...bl("Tarefas que mais derrubaram a turma", R.erros.map(x => [x.t, `${x.e} de ${x.n} erraram na 1ª vez`])),
      ...bl("Precisam de atenção", X.aten), ...bl("Destaques", X.dest), ...(X.semFalta ? ["", "Nenhuma falta: " + X.semFalta] : []), ...((op.palavra || "").trim() ? ["", "Palavra do professor: " + op.palavra.trim()] : [])].join("\n");
  }
  P.relTurma = { html, texto };
})();
