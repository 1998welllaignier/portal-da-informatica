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
    { id: "lobby", t: "🎮 Lobby vivo", ajuda: "O que vale cada brincadeira entre os colegas na sala de espera. 🛡️ Anti-bagunça: <b>mais calmo</b> = figurinha a cada 10 s, comemorar a cada 2 min e 1 boneco dançando por vez; <b>normal</b> = 5 s, 1 min e 2 bonecos; <b>mais solto</b> = 3 s, 30 s e 4 bonecos.", itens: [
      ["tocaPt", 1, "🙌 Toca aqui (para os dois)", [[1, "+1"], [2, "+2"], [5, "+5"]]],
      ["relSeg", 20, "⚡ Tempo do desafio relâmpago", [[10, "10 s"], [20, "20 s"], [30, "30 s"]]],
      ["relPt", "53", "⚡ Pontos do desafio (venceu · empate)", [["53", "5 · 3"], ["105", "10 · 5"], ["0", "Só diversão (0)"]]],
      ["metaPt", 5, "🎯 Cada medalha da meta (para todos)", [[5, "+5"], [10, "+10"], [20, "+20"]]],
      ["calma", "normal", "🛡️ Anti-bagunça", [["calmo", "Mais calmo"], ["normal", "Normal"], ["solto", "Mais solto"]]]] },
    { id: "leitura", t: "📖 Pontos da leitura guiada", ajuda: "Vale na hora, até com a leitura aberta. A pergunta vale também no 🚂 Trem da Revisão e na ⚔️ Revanche. No 🌟 Modo Helena, acertar na 2ª tentativa vale metade.", itens: [
      ["lerPt", 10, "🎙️ Quem lê em voz alta", [[5, "+5"], [10, "+10"], [20, "+20"]]],
      ["pergPt", 5, "🤔 Acertar a pergunta", [[3, "+3"], [5, "+5"], [10, "+10"]]]] },
    { id: "copa", t: "⚔️ Copa das turmas", ajuda: "As turmas da mesma série disputam pela <b>média de pontos por aluno presente</b> no placar da aula (a turma pequena não perde só por ter menos gente). Conta a aula depois do 🏁 Finalizar. Aparece no lobby do aluno e no projetor do servidor.", itens: [
      ["copa", true, "⚔️ Mostrar a copa", [[true, "Ligada"], [false, "Desligada"]]],
      ["copaJan", 4, "📅 Aulas que contam", [[1, "Só a última"], [4, "As últimas 4"], [99, "Todas"]]]] },
    { id: "vinheta", t: "🎬 Vinhetas de abertura", ajuda: "A vinheta que aparece em todas as telas antes do vídeo e da leitura. Desligada, o vídeo e a leitura começam direto. Durante a aula, o ⏭ Pular vinheta continua lá.", itens: [
      ["vinhetas", true, "🎬📖 Vinhetas do vídeo e da leitura", [[true, "Ligadas"], [false, "Desligadas"]]]] },
    { id: "placar", t: "🏆 Pontos do placar", ajuda: "A missão completa vale sempre 1000 pontos. Aqui você escolhe quanto pesa cada tarefa dentro dos 1000 (🎮 Mão na massa · 🟢 Básico · 🟡 Desafio · 🔴 Turbo). Não muda a nota do bimestre. Prefira trocar entre uma aula e outra: os pontos de quem está no meio da missão são refeitos.", itens: [
      ["placar", "hoje", "⚖️ Peso das tarefas", [["hoje", "Difícil vale mais (60 · 100 · 150 · 200)"], ["basico", "Básico vale mais (60 · 200 · 150 · 150)"], ["iguais", "Todas iguais (100 cada)"]]]] },
    { id: "visto", t: "🎯 Visto com domínio", ajuda: "O mínimo de acertos no 🟢 Básico para ganhar o ✔ visto. Só vale nas apostilas de 2027 (nas de 2026, basta terminar o Básico). O visto conta na nota: prefira escolher no começo do bimestre. Quem já ganhou o visto não perde no Diário.", itens: [
      ["visto", 70, "📘 Apostila da turma", [[50, "50%"], [60, "60%"], [70, "70%"], [80, "80%"]]],
      ["vistoTrilha", 50, "👣 Trilha Passo a Passo", [[40, "40%"], [50, "50%"], [60, "60%"], [70, "70%"]]]] },
    { id: "tol", t: "🔒 Tolerância do horário", ajuda: "Se você não tocar em 🏁 Finalizar, as tarefas fecham sozinhas este tempo depois do fim da aula. O mesmo tempo vale antes do início: aula iniciada dentro dele conta como aula no horário. Com 30 min, as tarefas de uma turma ainda estão abertas quando a próxima começa.", itens: [
      ["tol", 15, "⏱️ Minutos antes e depois", [[0, "0 min"], [10, "10 min"], [15, "15 min"], [30, "30 min"]]],
      ["soltaSem", 10, "🚦 Sala de espera solta sozinha se o seu painel ficar sem sinal por", [[0, "Nunca"], [10, "10 min"], [15, "15 min"], [20, "20 min"]]]] },
    { id: "prova", t: "📝 Questões da prova", ajuda: "Quantas questões cada aluno recebe, divididas entre as missões marcadas (se o banco tiver menos, entram todas). A prova continua valendo até 5,0. O número fica combinado quando você toca em 📝 Ligar o Dia de prova: mudar aqui depois não mexe na prova que já está ligada.", itens: [
      ["nq", 10, "📘 Prova da turma", [[6, "6"], [8, "8"], [10, "10"], [12, "12"]]],
      ["nqTrilha", 6, "👣 Trilha Passo a Passo", [[4, "4"], [6, "6"], [8, "8"]]]] },
    { id: "lab", t: "♾️ Laboratório sem fim", ajuda: "As perguntas sem fim para quem já terminou tudo. Desligado, a etapa some da missão; os pontos que o aluno já ganhou nela continuam. Os pontos são por acerto, conforme o combo (1 · 5 · 10 · 20 seguidas); a cada 10 acertos vem o bônus da volta. ⏸️ A pausa aparece depois de 3 erros rápidos seguidos. Quem já está no laboratório pega a mudança ao abrir a missão de novo.", itens: [
      ["lab", true, "♾️ Laboratório", [[true, "Ligado"], [false, "Desligado"]]],
      ["labPt", "cheio", "⚡ Pontos", [["cheio", "10 · 15 · 20 · 30 (volta +50)"], ["metade", "5 · 8 · 10 · 15 (volta +25)"], ["zero", "Só treino (0)"]]],
      ["labPausa", 5, "⏸️ Pausa contra o chute", [[0, "Sem pausa"], [5, "5 s"], [10, "10 s"]]]] },
    { id: "sala", t: "🎮 Sala de jogos fora da aula", ajuda: "Em casa ou fora do horário. Fechada, ela só abre para quem termina o 🟢 Básico de uma missão (ou a prova, no modo 🎮 Pode ficar), como já é na hora da aula. Os 🎒 Agregados continuam com ela sempre aberta.", itens: [
      ["salaFora", true, "🎮 Fora da aula", [[true, "Aberta"], [false, "Fechada"]]]] },
    { id: "copia", t: "💾 Cópia de segurança", ajuda: "De quanto em quanto tempo fazer a cópia (⚙️ Configurar › 📅 Ano letivo › 💾). 🤖 Automática (quando o Google Drive estiver configurado): passou esse tempo, a cópia vai sozinha para a pasta do seu Drive no seu primeiro toque no painel, e a pasta se arruma sozinha (ficam as 4 últimas e a última de cada bimestre). Sem a automática, o 🔔 Avisos lembra todo dia até você fazer.", itens: [
      ["copiaDias", 7, "🔁 Fazer a cópia a cada", [[7, "7 dias"], [14, "14 dias"], [30, "30 dias"], [0, "Nunca (desligado)"]]],
      ["copiaAuto", true, "🤖 Cópia automática no Drive", [[true, "Ligada"], [false, "Desligada"]]]] },
    { id: "acess", t: "♿ Acessibilidade", ajuda: "🔊 Ouvir: um botão no 💡 Para começar que lê o texto em voz alta, com a voz do próprio navegador, e pinta o trecho que está sendo lido. Precisa de fone (na sala) ou do som ligado (em casa). O botão só aparece se o computador tiver voz em português. Não vale ponto nem conta como leitura feita. Não aparece no projetor.", itens: [
      ["ouvir", "nao", "🔊 Ouvir a leitura", [["nao", "Desligado"], ["trilha", "Só na 👣 Trilha"], ["todos", "Para todos"]]]] },
    { id: "rapido", t: "⚡ Portal guardado nos computadores", ajuda: "Depois da 1ª vez, cada computador guarda os arquivos do portal (páginas, apostilas, figuras) e não baixa de novo o que não mudou: a sala abre mais rápido e gasta menos internet. Versão nova do portal chega na hora, como sempre. <b>Desligado</b>, cada computador apaga o que guardou e volta a baixar tudo a cada vez (use só se algum computador ficar estranho). Vale para os computadores que abrirem o portal depois da troca.", itens: [
      ["guardarPC", true, "⚡ Guardar o portal no computador", [[true, "Ligado"], [false, "Desligado"]]]] }];
  const LAB_PT = { cheio: [10, 15, 20, 30, 50], metade: [5, 8, 10, 15, 25], zero: [0, 0, 0, 0, 0] };   // acerto com 1, 5, 10 e 20 seguidas · bônus da volta
  const ITENS = G.flatMap(g => g.itens), DEF = {}; ITENS.forEach(([k, pd, nome, ops]) => { DEF[k] = { pd, nome, ops }; });
  let atual = {}, lido = false;
  const v = k => { const d = DEF[k], x = atual[k]; return d.ops.some(o => o[0] === x) ? x : d.pd; };
  const escondidos = () => Array.isArray(atual.escondidos) ? atual.escondidos : [];

  /* g = o documento config/geral que alguém acabou de ler (só chamar quando a leitura deu certo) */
  function aplicar(g) { atual = Object.assign({}, (g || {}).ajustes || {}); lido = true; if (P.calendario) P.calendario.aplicar(g); if (P.rapido) P.rapido.aplicar(v("guardarPC")); return g; }
  /* aluno que abre a missão direto: garante os valores antes de desenhar (usa a leitura que a trava já faz, guardada por 1 min) */
  async function carregar() { if (lido || !P.trava || !P.trava.geral || !P.nuvem || !P.nuvem.pronto) return;
    try { await Promise.race([P.trava.geral(), new Promise(ok => setTimeout(ok, 4000))]); } catch (e) {} }
  async function salvar(mud) { await P.nuvem.db().collection("config").doc("geral").set({ ajustes: mud }, { merge: true }); Object.assign(atual, mud); }

  /* ---------------- ⚙️ Configurar › 🎛️ Ajustes da aula ---------------- */
  const abertas = new Set();
  const rot = (k, x) => (DEF[k].ops.find(o => o[0] === x) || [])[1];
  const linha = ([k, pd, nome, ops]) => `<div class="es-pc-lin" role="group" aria-label="${esc(nome)}"><span>${nome}</span>${ops.map(([x, r]) => `<button type="button" class="es-pc-op${v(k) === x ? " on" : ""}" aria-pressed="${v(k) === x}" data-aj="${k}" data-v='${JSON.stringify(x)}'>${r}${pd === x ? " ⭐" : ""}</button>`).join("")}</div>`;
  /* o mesmo grupo de controles em outro quadro do painel (ex.: a gaveta 🎮 da Sala de espera): mesmo registro, mesmo estado */
  const grupo = id => { const g = G.find(x => x.id === id); return `<p class="ajuda">${g.ajuda} ⭐ = padrão; vale para todas as turmas.</p>${g.itens.map(linha).join("")}`; };
  function ligar(box, depois) {
    box.querySelectorAll("[data-aj]").forEach(b => b.onclick = async () => { const k = b.dataset.aj, x = JSON.parse(b.dataset.v); if (v(k) === x) return;
      box.querySelectorAll("[data-aj]").forEach(y => { y.disabled = true; });
      try { await salvar({ [k]: x }); P.toast && P.toast(`✔ ${DEF[k].nome}: ${rot(k, x)}`); } catch (e) { await P.aviso("Não deu para salvar o ajuste: " + (e.message || e)); } depois(); });
  }
  function painel(box) {
    const JE = P.jogosEspera, esp = escondidos();
    const mudou = ITENS.filter(([k, pd]) => v(k) !== pd).length + (esp.length ? 1 : 0);
    const jogos = () => { if (!JE) return ""; const l = JE.estreados();
      return `<p class="ajuda"><b>Jogos que já estrearam</b> (toque para esconder ou mostrar):</p><div class="es-pc-lin aj-jogos">${l.map(j => { const e = esp.includes(j.id); return `<button type="button" class="es-pc-op${e ? "" : " on"}" aria-pressed="${!e}" data-esc="${esc(j.id)}">${e ? "🙈" : "👁️"} ${esc(j.ic + " " + j.nome)}${e ? " (escondido)" : ""}</button>`; }).join("")}</div>`; };
    const R = k => rot(k, v(k)), RES = { acess: () => `🔊 ouvir: ${R("ouvir").toLowerCase()}`, espera: () => `jogos ${R("jogoPt")} · avatar ${R("avatarPt").toLowerCase()}`, jogos: () => `${R("jogosDia").toLowerCase()} por dia${esp.length ? ` · 🙈 ${esp.length} escondido${esp.length > 1 ? "s" : ""}` : ""}`.replace("todos por dia", "todos, todo dia"),
      lobby: () => `toca aqui ${R("tocaPt")} · desafio ${R("relSeg")} (${R("relPt").toLowerCase()}) · medalha ${R("metaPt")} · ${R("calma").toLowerCase()}`,
      leitura: () => `quem lê ${R("lerPt")} · pergunta ${R("pergPt")}`, vinheta: () => R("vinhetas").toLowerCase(), placar: () => R("placar").replace(/ \(.*/, "").toLowerCase(), visto: () => `turma ${R("visto")} · Trilha ${R("vistoTrilha")}`, tol: () => `${v("tol")} min antes e depois`,
      prova: () => `turma ${v("nq")} · Trilha ${v("nqTrilha")}`, lab: () => v("lab") ? `ligado · ${({ cheio: "pontos cheios", metade: "metade dos pontos", zero: "só treino" })[v("labPt")]} · ${v("labPausa") ? `pausa de ${v("labPausa")} s` : "sem pausa"}` : "desligado", sala: () => R("salaFora").toLowerCase(), copa: () => v("copa") ? `ligada · ${R("copaJan").toLowerCase()}` : "desligada", rapido: () => R("guardarPC").toLowerCase(), copia: () => v("copiaDias") ? `a cada ${v("copiaDias")} dias · 🤖 ${v("copiaAuto") ? "automática" : "só lembrar"}` : "desligada" };
    box.innerHTML = `<h2>🎛️ Ajustes da aula</h2><p>Valem para <strong>todas as turmas</strong> e ficam salvos na hora. ⭐ = padrão. ${mudou ? `<b>${mudou} fora do padrão.</b>` : "Tudo no padrão agora."}</p>
      ${G.map(g => `<details class="es-gav" data-g="${g.id}"${abertas.has(g.id) ? " open" : ""}><summary>${g.t} <small>${esc(RES[g.id]())}</small></summary><div class="es-gav-in"><p class="ajuda">${g.ajuda}</p>${g.itens.map(linha).join("")}${g.id === "jogos" ? jogos() : ""}${g.id === "rapido" ? `<div class="aj-rapido"><p class="ajuda" id="aj-rap-st">⚡ Este computador: conferindo…</p><button type="button" class="btn btn-sec btn-peq" id="aj-rap-limpa">🧹 Limpar o que este computador guardou</button></div>` : ""}</div></details>`).join("")}
      <div class="row-btns"><button type="button" class="btn btn-sec" id="aj-padrao" ${mudou ? "" : "disabled"}>↩️ Voltar tudo ao padrão ⭐</button></div>`;
    box.querySelectorAll(".es-gav").forEach(d => d.addEventListener("toggle", () => d.open ? abertas.add(d.dataset.g) : abertas.delete(d.dataset.g)));
    const grava = async (mud, msg) => { box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      try { await salvar(mud); P.toast && P.toast(msg); } catch (e) { await P.aviso("Não deu para salvar o ajuste: " + (e.message || e)); } painel(box); };
    ligar(box, () => painel(box));
    // ⚡ o que ESTE computador guardou (16/12/2026): só informa e deixa limpar; o liga e desliga de cima vale para todos
    const rst = box.querySelector("#aj-rap-st");
    const pintaRap = () => P.rapido ? P.rapido.situacao().then(r => { rst.textContent = !r.pode ? "⚡ Este navegador não consegue guardar o portal (fica como antes)."
      : r.ligado ? `⚡ Este computador: ${r.n} arquivos guardados (uns ${r.mb} MB).` : "⚡ Este computador: ainda não está guardando (começa ao recarregar a página)."; }) : (rst.textContent = "");
    if (rst) { pintaRap(); box.querySelector("#aj-rap-limpa").onclick = async () => { await P.rapido.limpar(); P.toast && P.toast("🧹 Pronto: na próxima abertura ele baixa tudo de novo."); pintaRap(); }; }
    box.querySelectorAll("[data-esc]").forEach(b => b.onclick = () => { const id = b.dataset.esc, tira = !esp.includes(id), j = JE.lista.find(y => y.id === id);
      if (tira && JE.liberados().length <= 1) return P.aviso("Deixe pelo menos um jogo aparecendo.");
      grava({ escondidos: tira ? esp.concat(id) : esp.filter(y => y !== id) }, tira ? `🙈 ${j.nome}: escondido` : `👁️ ${j.nome}: aparecendo de novo`); });
    box.querySelector("#aj-padrao").onclick = async () => { if (!await P.confirmar("Voltar todos os ajustes desta tela ao padrão ⭐? Os jogos escondidos voltam a aparecer.")) return;
      const m = { escondidos: [] }; ITENS.forEach(([k, pd]) => { m[k] = pd; }); grava(m, "↩️ Tudo no padrão ⭐"); };
  }
  P.ajustes = { v, aplicar, carregar, painel, grupo, ligar, escondidos,
    lobby: () => ({ toca: v("tocaPt"), seg: v("relSeg"), rel: v("relPt"), meta: v("metaPt"), calma: v("calma") }),   // o painel publica isto para a turma (juntos.js)
    labPontos: () => LAB_PT[v("labPt")], pesos: () => PESOS[v("placar")], tolMs: () => v("tol") * 60000 };
})();
