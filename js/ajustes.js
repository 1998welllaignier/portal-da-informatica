/* ============================================================
   🎛️ AJUSTES DA AULA (08/12/2026; os 7 itens 🔴 de docs/VARREDURA-CONTROLES.md)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   Os valores que antes eram fixos no código: pontos, vinhetas, visto com domínio, tolerância e jogos do dia.
   - UM registro só: config/geral.ajustes = { chave: valor }. Sem nada salvo (ou valor fora da lista), vale o padrão ⭐,
     que é o valor de sempre.
   - Quem precisa de um valor chama P.ajustes.v("chave") NA HORA de usar (nunca guarda numa constante).
   - Os valores chegam de carona em quem já lê config/geral (aplicar), sem leitura a mais no Firebase.
   - Controle: ⚙️ Configurar › 🎛️ Ajustes da aula. Teste: ferramentas/aula-simulada/roteiro-ajustes.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* 🏆 a missão inteira vale sempre 1000: estes números são o PESO de cada tarefa dentro dos 1000 */
  const PESOS = { hoje: { pratica: 60, basico: 100, desafio: 150, turbo: 200 }, basico: { pratica: 60, basico: 200, desafio: 150, turbo: 150 }, iguais: { pratica: 100, basico: 100, desafio: 100, turbo: 100 } };
  // [chave, padrão ⭐, nome, [[valor, rótulo]…]]
  const G = [
    { id: "espera", t: "🚦 Pontos da sala de espera", ajuda: "Vale para os jogos de aquecimento e para o avatar. Quem já está com a sala de espera aberta pega o valor novo quando recarregar a página.", itens: [
      ["jogoPt", 5, "🎮 Cada acerto nos jogos", [[3, "+3"], [5, "+5"], [10, "+10"]]],
      ["avatarPt", 10, "🧑‍🎨 Salvar o avatar (1 vez por dia)", [[0, "Sem bônus"], [10, "+10"], [20, "+20"]]]] },
    { id: "jogos", t: "🌳 Jogos de sozinho", ajuda: "Quantos jogos aparecem por dia na sala de espera (o rodízio troca sozinho). 🙈 Esconder tira o jogo da sala de espera e da 🎮 Sala de jogos; os recordes ficam guardados e ele volta quando você quiser. Para soltar um jogo antes da estreia: 🎤 Aula › 🚦 Sala de espera › 🌳 Jogos de sozinho.", itens: [
      ["jogosDia", 6, "🔁 Jogos por dia", [[4, "4"], [6, "6"], [99, "Todos"]]]] },
    { id: "leitura", t: "📖 Pontos da leitura guiada", ajuda: "Vale na hora, até com a leitura aberta. A pergunta vale também no 🚂 Trem da Revisão e na ⚔️ Revanche. No 🌟 Modo Helena, acertar na 2ª tentativa vale metade.", itens: [
      ["lerPt", 10, "🎙️ Quem lê em voz alta", [[5, "+5"], [10, "+10"], [20, "+20"]]],
      ["pergPt", 5, "🤔 Acertar a pergunta", [[3, "+3"], [5, "+5"], [10, "+10"]]]] },
    { id: "vinheta", t: "🎬 Vinhetas de abertura", ajuda: "A vinheta que aparece em todas as telas antes do vídeo e da leitura. Desligada, o vídeo e a leitura começam direto. Durante a aula, o ⏭ Pular vinheta continua lá.", itens: [
      ["vinhetas", true, "🎬📖 Vinhetas do vídeo e da leitura", [[true, "Ligadas"], [false, "Desligadas"]]]] },
    { id: "placar", t: "🏆 Pontos do placar", ajuda: "A missão completa vale sempre 1000 pontos. Aqui você escolhe quanto pesa cada tarefa dentro dos 1000 (🎮 Mão na massa · 🟢 Básico · 🟡 Desafio · 🔴 Turbo). Não muda a nota do bimestre. Prefira trocar entre uma aula e outra: os pontos de quem está no meio da missão são refeitos.", itens: [
      ["placar", "hoje", "⚖️ Peso das tarefas", [["hoje", "Difícil vale mais (60 · 100 · 150 · 200)"], ["basico", "Básico vale mais (60 · 200 · 150 · 150)"], ["iguais", "Todas iguais (100 cada)"]]]] },
    { id: "visto", t: "🎯 Visto com domínio", ajuda: "O mínimo de acertos no 🟢 Básico para ganhar o ✔ visto. Só vale nas apostilas de 2027 (nas de 2026, basta terminar o Básico). O visto conta na nota: prefira escolher no começo do bimestre. Quem já ganhou o visto não perde no Diário.", itens: [
      ["visto", 70, "📘 Apostila da turma", [[50, "50%"], [60, "60%"], [70, "70%"], [80, "80%"]]],
      ["vistoTrilha", 50, "👣 Trilha Passo a Passo", [[40, "40%"], [50, "50%"], [60, "60%"], [70, "70%"]]]] },
    { id: "tol", t: "🔒 Tolerância do horário", ajuda: "Se você não tocar em 🏁 Finalizar, as tarefas fecham sozinhas este tempo depois do fim da aula. O mesmo tempo vale antes do início: aula iniciada dentro dele conta como aula no horário. Com 30 min, as tarefas de uma turma ainda estão abertas quando a próxima começa.", itens: [
      ["tol", 15, "⏱️ Minutos antes e depois", [[0, "0 min"], [10, "10 min"], [15, "15 min"], [30, "30 min"]]]] }];
  const ITENS = G.flatMap(g => g.itens), DEF = {}; ITENS.forEach(([k, pd, nome, ops]) => { DEF[k] = { pd, nome, ops }; });
  let atual = {}, lido = false;
  const v = k => { const d = DEF[k], x = atual[k]; return d.ops.some(o => o[0] === x) ? x : d.pd; };
  const escondidos = () => Array.isArray(atual.escondidos) ? atual.escondidos : [];

  /* g = o documento config/geral que alguém acabou de ler (só chamar quando a leitura deu certo) */
  function aplicar(g) { atual = Object.assign({}, (g || {}).ajustes || {}); lido = true; return g; }
  /* aluno que abre a missão direto: garante os valores antes de desenhar (usa a leitura que a trava já faz, guardada por 1 min) */
  async function carregar() { if (lido || !P.trava || !P.trava.geral || !P.nuvem || !P.nuvem.pronto) return;
    try { await Promise.race([P.trava.geral(), new Promise(ok => setTimeout(ok, 4000))]); } catch (e) {} }
  async function salvar(mud) { await P.nuvem.db().collection("config").doc("geral").set({ ajustes: mud }, { merge: true }); Object.assign(atual, mud); }

  /* ---------------- ⚙️ Configurar › 🎛️ Ajustes da aula ---------------- */
  const abertas = new Set();
  function painel(box) {
    const JE = P.jogosEspera, esp = escondidos(), rot = (k, x) => (DEF[k].ops.find(o => o[0] === x) || [])[1];
    const mudou = ITENS.filter(([k, pd]) => v(k) !== pd).length + (esp.length ? 1 : 0);
    const linha = ([k, pd, nome, ops]) => `<div class="es-pc-lin" role="group" aria-label="${esc(nome)}"><span>${nome}</span>${ops.map(([x, r]) => `<button type="button" class="es-pc-op${v(k) === x ? " on" : ""}" aria-pressed="${v(k) === x}" data-aj="${k}" data-v='${JSON.stringify(x)}'>${r}${pd === x ? " ⭐" : ""}</button>`).join("")}</div>`;
    const jogos = () => { if (!JE) return ""; const l = JE.estreados();
      return `<p class="ajuda"><b>Jogos que já estrearam</b> (toque para esconder ou mostrar):</p><div class="es-pc-lin aj-jogos">${l.map(j => { const e = esp.includes(j.id); return `<button type="button" class="es-pc-op${e ? "" : " on"}" aria-pressed="${!e}" data-esc="${esc(j.id)}">${e ? "🙈" : "👁️"} ${esc(j.ic + " " + j.nome)}${e ? " (escondido)" : ""}</button>`; }).join("")}</div>`; };
    const R = k => rot(k, v(k)), RES = { espera: () => `jogos ${R("jogoPt")} · avatar ${R("avatarPt").toLowerCase()}`, jogos: () => `${R("jogosDia").toLowerCase()} por dia${esp.length ? ` · 🙈 ${esp.length} escondido${esp.length > 1 ? "s" : ""}` : ""}`.replace("todos por dia", "todos, todo dia"),
      leitura: () => `quem lê ${R("lerPt")} · pergunta ${R("pergPt")}`, vinheta: () => R("vinhetas").toLowerCase(), placar: () => R("placar").replace(/ \(.*/, "").toLowerCase(), visto: () => `turma ${R("visto")} · Trilha ${R("vistoTrilha")}`, tol: () => `${v("tol")} min antes e depois` };
    box.innerHTML = `<h2>🎛️ Ajustes da aula</h2><p>Valem para <strong>todas as turmas</strong> e ficam salvos na hora. ⭐ = padrão. ${mudou ? `<b>${mudou} fora do padrão.</b>` : "Tudo no padrão agora."}</p>
      ${G.map(g => `<details class="es-gav" data-g="${g.id}"${abertas.has(g.id) ? " open" : ""}><summary>${g.t} <small>${esc(RES[g.id]())}</small></summary><div class="es-gav-in"><p class="ajuda">${g.ajuda}</p>${g.itens.map(linha).join("")}${g.id === "jogos" ? jogos() : ""}</div></details>`).join("")}
      <div class="row-btns"><button type="button" class="btn btn-sec" id="aj-padrao" ${mudou ? "" : "disabled"}>↩️ Voltar tudo ao padrão ⭐</button></div>`;
    box.querySelectorAll(".es-gav").forEach(d => d.addEventListener("toggle", () => d.open ? abertas.add(d.dataset.g) : abertas.delete(d.dataset.g)));
    const grava = async (mud, msg) => { box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      try { await salvar(mud); P.toast && P.toast(msg); } catch (e) { await P.aviso("Não deu para salvar o ajuste: " + (e.message || e)); } painel(box); };
    box.querySelectorAll("[data-aj]").forEach(b => b.onclick = () => { const k = b.dataset.aj, x = JSON.parse(b.dataset.v); if (v(k) !== x) grava({ [k]: x }, `✔ ${DEF[k].nome}: ${rot(k, x)}`); });
    box.querySelectorAll("[data-esc]").forEach(b => b.onclick = () => { const id = b.dataset.esc, tira = !esp.includes(id), j = JE.lista.find(y => y.id === id);
      if (tira && JE.liberados().length <= 1) return P.aviso("Deixe pelo menos um jogo aparecendo.");
      grava({ escondidos: tira ? esp.concat(id) : esp.filter(y => y !== id) }, tira ? `🙈 ${j.nome}: escondido` : `👁️ ${j.nome}: aparecendo de novo`); });
    box.querySelector("#aj-padrao").onclick = async () => { if (!await P.confirmar("Voltar todos os ajustes desta tela ao padrão ⭐? Os jogos escondidos voltam a aparecer.")) return;
      const m = { escondidos: [] }; ITENS.forEach(([k, pd]) => { m[k] = pd; }); grava(m, "↩️ Tudo no padrão ⭐"); };
  }
  P.ajustes = { v, aplicar, carregar, painel, escondidos, pesos: () => PESOS[v("placar")], tolMs: () => v("tol") * 60000 };
})();
