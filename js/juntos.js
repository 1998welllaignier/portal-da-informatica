/* 🎮 JUNTOS: como as telas dos alunos conversam (Etapa 0 do lobby multijogador, 28/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
   As regras do Firebase não mudam: o aluno só grava os PRÓPRIOS documentos e não lê os dos colegas. Então:
   - ALUNO → PAINEL: o aluno grava os pedidos em progresso/<aluno>_juntos  { tipo: "juntos", alunoId, turma, dia, fila: [ {id, ac, para, jogo, dados, em} ] }
     (só os 20 mais novos ficam);
   - PAINEL → TODOS: o painel do professor (aba Aula aberta, que já ouve todo o progresso da turma) confere cada pedido (limites, se a
     sala está ligada) e publica em config/juntos_<turma>  { dia, liga, eventos: [últimos 40], vistos: {aluno: em}, atualizado }.
   Atraso esperado: 1 a 2 s. Por isso os jogos são de vez, de somar ou de comparar (nada de reflexo cara a cara).
   Anti-bagunça: tudo pré-pronto (sem texto livre), 1 figurinha a cada 5 s (normal; o nível se escolhe no painel), 1 "toca aqui" por dupla por aula, e o professor desliga tudo. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const N = () => P.nuvem;
  const hoje = () => N().hoje();
  const MAX_FILA = 20, MAX_EVENTOS = 40;
  // ações que o painel aceita (o resto é ignorado) e os limites de cada uma
  const ACOES = { fig: 1, toca: 1, comemora: 1, boasvindas: 1, convite: 1, aceita: 1, recusa: 1, fila: 1, jogada: 1, sai: 1, revanche: 1, comeca: 1 };
  const FIGS = ["👏", "🔥", "😂", "⭐", "🤝", "🎉", "👋"];
  /* 🛡️ ANTI-BAGUNÇA (08/12/2026, itens 9 e 10 da varredura): 3 níveis escolhidos no painel; "normal" ⭐ são os limites de sempre.
     Lobby (config/geral.ajustes.calma): fig = tempo entre figurinhas, danca = tempo entre comemorações, max = bonecos dançando ao mesmo tempo.
     Praça (config/geral.praca.calma): conv = quanto o chamado espera, porMin = chamados por minuto, rec = "agora não" que bloqueiam,
     aus = vezes perdidas seguidas que tiram da mesa, pares = partidas com pontos cheios com o mesmo colega. */
  const LIM_LOBBY = { calmo: { fig: 10000, danca: 120000, max: 1 }, normal: { fig: 5000, danca: 60000, max: 2 }, solto: { fig: 3000, danca: 30000, max: 4 } };
  const LIM_PRACA = { calmo: { conv: 20000, porMin: 2, rec: 1, aus: 2, pares: 2 }, normal: { conv: 30000, porMin: 3, rec: 2, aus: 3, pares: 3 }, solto: { conv: 45000, porMin: 5, rec: 3, aus: 4, pares: 5 } };
  const limLobby = l => LIM_LOBBY[(l || {}).calma] || LIM_LOBBY.normal, limPraca = c => LIM_PRACA[(c || {}).calma] || LIM_PRACA.normal;
  const REL_PONTOS = { "53": [5, 3], "105": [10, 5], "0": [0, 0] };   // ⚡ desafio relâmpago: venceu · empate
  const FILAS = {};   // fila de pedidos de cada aluno (compartilhada entre o lobby vivo e a praça)
  const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);


  /* 🎲 PRAÇA DAS MESAS (Etapa 2 do lobby multijogador, 29/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
     Regras dos jogos de dupla. Quem manda é o painel do professor (o "servidor"): ele confere a vez, o tempo e a jogada,
     e só publica o resultado. O aluno só desenha o que o servidor publicou. */
  const JOGOS = {
    velha: { nome: "Jogo da velha", ic: "⭕❌", cel: 9 },
    lig4: { nome: "Lig 4", ic: "🔴🟡", cel: 42 },
    ppt: { nome: "Pedra, papel e tesoura", ic: "✊✋✌️" }
  };
  // 🎲 Etapa 3 (08/12/2026): memória, damas e batalha naval trazem as próprias regras (js/mesas-jogos.js)
  // 🤝 Etapa 3, parte 2 (09/12/2026): os cooperativos (js/mesas-coop.js) entram do mesmo jeito, marcados com coop: true
  const MJ = P.mesasJogos || {}; Object.keys(MJ).forEach(k => { JOGOS[k] = { nome: MJ[k].mesa.nome, ic: MJ[k].mesa.ic, coop: !!MJ[k].coop }; });
  const LINHAS3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function venceuVelha(t) { for (const l of LINHAS3) if (t[l[0]] && t[l[0]] === t[l[1]] && t[l[1]] === t[l[2]]) return { v: t[l[0]], l }; return null; }
  function venceuLig4(t) { const at = (c, r) => (c >= 0 && c < 7 && r >= 0 && r < 6) ? t[r * 7 + c] : 0;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const v = at(c, r); if (!v) continue;
      for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) if (at(c + dc, r + dr) === v && at(c + 2 * dc, r + 2 * dr) === v && at(c + 3 * dc, r + 3 * dr) === v) return { v, l: [0, 1, 2, 3].map(k => (r + k * dr) * 7 + c + k * dc) }; }
    return null; }
  const PPT_GANHA = { pedra: "tesoura", tesoura: "papel", papel: "pedra" };
  // pontos de cada fim (venceu · empate · jogou até o fim), escolhidos no painel
  const PONTOS = { "532": [5, 3, 2], "1053": [10, 5, 3], "0": [0, 0, 0] };
  // 🤝 nível de cada cooperativo (fácil · normal ⭐ · difícil; o que cada nível muda está em js/mesas-coop.js)
  const CFG_PADRAO = { liga: true, onde: "ambos", jogos: Object.keys(JOGOS).reduce((o, k) => { o[k] = true; return o; }, {}), tempo: 20, pts: "532", dupla: "metade", ppt: 3, proj: "todos", tutorial: "auto", tutGuia: "passo", calma: "normal",
    coopCifra: "normal", coopQuiz: "normal", coopRev: "normal", coopPix: "normal", domCompra: "com", gAuto: 45, ludoPeoes: 2, ludoSai: "16", ludoTempo: 8,
    crConta: 30, crQuiz: "normal", crTempo: 20, crForca: "2", crVoto: 12, crStopR: 2, crStopT: 90, crStopC: 30, crDesR: "5", crDesT: 60, crTorM: "3", crTorT: 15, crChefe: "normal", crChefeF: "normal", surpresa: true, crMural: "3" };   // 🎪 coreto (10/12/2026)
  // 🪑🪑 Mesa grande (Etapa 4, 09/12/2026): os jogos de 2 a 4 (js/mesas-grupo.js) ligam e desligam na mesma lista de mesas
  const GR = P.mesasGrupo || {}; Object.keys(GR).forEach(k => { CFG_PADRAO.jogos[k] = true; });
  const cfgPraca = c => { const x = Object.assign({}, CFG_PADRAO, c || {}); x.jogos = Object.assign({}, CFG_PADRAO.jogos, (c || {}).jogos || {}); return x; };

  /* ---------------- lado do ALUNO ---------------- */
  function entrar({ turma, ids, nomes, onEvento, onEstado }) {
    const d = hoje(), eu = ids[0], meuNome = String((nomes || [])[0] || "").split(" ")[0];
    const ref = N().app(0).db.collection("progresso").doc(eu + "_juntos");
    // 🎲 29/11/2026: o lobby vivo e a Praça das Mesas usam o mesmo documento; a fila é UMA só por aluno (senão um apagava o pedido do outro)
    const F = FILAS[eu] = FILAS[eu] && FILAS[eu].dia === d ? FILAS[eu] : { dia: d, fila: [] };
    let unsub = null, vistos = new Set(), primeira = true;
    const enviar = (ac, extra) => {
      if (!ACOES[ac]) return null;
      F.ult = Math.max((F.ult || 0) + 1, P.relogio.agora());   // ⏰ sempre crescente: o painel só aceita pedido mais novo que o último
      const it = Object.assign({ id: novoId(), ac, em: F.ult }, extra || {});
      F.fila = F.fila.concat([it]).slice(-MAX_FILA);
      ref.set({ tipo: "juntos", alunoId: eu, turma, dia: d, nome: meuNome, fila: F.fila }, { merge: true }).catch(e => console.warn("sala", e));
      return it.id;
    };
    // 🎲 presença na Praça das Mesas: { st: "livre" | "dnd" | null, onde: "espera" | "jogos", em, dia } (null = saiu da praça)
    const praca = st => ref.set({ tipo: "juntos", alunoId: eu, turma, dia: d, nome: meuNome, praca: st ? Object.assign({ dia: d, em: P.relogio.agora() }, st) : null }, { merge: true }).catch(e => console.warn("praça", e));
    try {
      unsub = N().app(0).db.collection("config").doc("juntos_" + turma).onSnapshot(sn => {
        const x = sn.exists ? sn.data() : {}; const valeHoje = x.dia === d;
        onEstado && onEstado({ liga: valeHoje ? x.liga !== false : true, meta: valeHoje ? x.meta || null : null, danca: x.danca || "vitoria", lobby: valeHoje ? x.lobby || null : null, partidas: valeHoje ? x.partidas || {} : {}, grupos: valeHoje ? x.grupos || {} : {}, praca: valeHoje ? x.praca || null : null, hoje: valeHoje });
        const evs = valeHoje ? x.eventos || [] : [];
        // na 1ª leitura, o que já aconteceu antes de eu entrar só é marcado como visto (não pipoca tudo de novo na tela)
        evs.forEach(e => { if (vistos.has(e.id)) return; vistos.add(e.id); if (!onEvento) return;
          if (!primeira) onEvento(e, e.de === eu || e.para === eu);
          else if ((e.ac === "pfim" || e.ac === "gfim") && Date.now() - (e.em || 0) < 5 * 60000) onEvento(e, e.de === eu || e.para === eu, true); });   // 23/12/2026: a partida acabou enquanto o PC recarregava: os pontos ainda entram
        primeira = false;
      }, () => {});
    } catch (e) {}
    return { enviar, praca, eu, sair: () => { try { unsub && unsub(); } catch (e) {} } };
  }

  /* ---------------- lado do PAINEL (o "carteiro") ---------------- */
  // processa os pedidos novos de todos os alunos e publica os eventos; chamado a cada mudança no progresso da turma
  function carteiro(turmaId) {
    const db = N().app(0).db, ref = db.collection("config").doc("juntos_" + turmaId), refSeg = db.collection("prof").doc("praca_" + turmaId);
    let estado = null, carregando = null, gravando = Promise.resolve(), relogio = null, vivoPub = 0, segUlt = "";
    // 👑 23/12/2026: só UM painel manda (ex.: notebook + PC da sala, os dois na aba Aula). Vale o aberto por último; o outro fica quieto e só volta se o outro parar.
    const SRV = novoId(), SRV_DESDE = Date.now(); let passivo = false, checadoEm = 0;
    const checarLider = () => { if (Date.now() - checadoEm < 10000) return; checadoEm = Date.now();
      ref.get().then(sn => { const x = sn.exists ? sn.data() : {}, o = x.srv || {}, vivoOutro = Date.now() - (x.atualizado || 0) < 90000;
        if (o.id && o.id !== SRV && o.desde > SRV_DESDE && vivoOutro) { if (!passivo) console.warn("🎮 outro painel assumiu o servidor da turma; este fica quieto"); passivo = true; }
        else if (passivo && (!vivoOutro || o.id === SRV)) { passivo = false; carregando = null; estado = null; carregar(); } }).catch(() => {}); };
    const PR0 = () => ({ cfg: cfgPraca(null), quem: {}, conv: {}, convEm: {}, espera: {}, rec: {}, pares: {}, vit: {}, jog: {}, esc: {}, gsala: {}, gsalaEm: {}, chaves: {} });
    const novo = (d, x) => ({ dia: d, liga: x.liga !== false, eventos: [], vistos: {}, tocas: {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", lobby: P.ajustes.lobby(), meta: null, partidas: {}, grupos: {}, pr: PR0() });
    const carregar = () => carregando || (carregando = ref.get().then(sn => {
      const x = sn.exists ? sn.data() : {}, d = hoje();
      if (x.dia === d) { estado = { dia: d, liga: x.liga !== false, eventos: x.eventos || [], vistos: x.vistos || {}, tocas: x.tocas || {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", lobby: x.lobby || P.ajustes.lobby(), meta: x.meta || null, partidas: x.partidas || {}, grupos: x.grupos || {}, pr: PR0() };
        const pp = (x.praca && x.praca._p) || {}; Object.assign(estado.pr, { espera: (x.praca && x.praca.espera) || {}, gsala: (x.praca && x.praca.gsala) || {}, gsalaEm: (x.praca && x.praca.gsalaEm) || {}, rec: pp.rec || {}, pares: pp.pares || {}, vit: (x.praca && x.praca.vit) || {}, jog: (x.praca && x.praca.jog) || {}, cfg: cfgPraca(x.praca && x.praca.cfg) }); }
      else estado = novo(d, x);
      // 🤫 a parte secreta (cartas viradas, frotas, mãos do dominó) fica num documento só do professor: recarregar o painel não estraga a partida
      const abertasMJ = Object.values(estado.partidas).filter(m => !m.fim && MJ[m.jogo]).concat(Object.values(estado.grupos).filter(g => !g.fim)); if (!abertasMJ.length) return;
      return refSeg.get().then(s2 => { const y = s2.exists ? s2.data() : {}; abertasMJ.forEach(m => { if (y.dia === d && (y.esc || {})[m.id]) estado.pr.esc[m.id] = y.esc[m.id]; }); }).catch(() => {});
    }).catch(() => { estado = novo(hoje(), {}); }));
    // o que vai para a tela dos alunos: as escolhas secretas do pedra, papel e tesoura NUNCA saem daqui antes de os dois escolherem
    const pracaPub = () => { const r = estado.pr; return { cfg: r.cfg, quem: Object.entries(r.quem).map(([id, q]) => ({ id, n: q.n, av: q.av || null, st: q.st, onde: q.onde })),
      espera: r.espera, gsala: r.gsala, gsalaEm: r.gsalaEm, vit: r.vit, jog: r.jog, vivoEm: P.relogio.agora(), _p: { rec: r.rec, pares: r.pares } }; };
    // ⚡ 23/12/2026: no máximo 1 gravação por segundo (antes era 1 por jogada de cada aluno; com 30 alunos o Firebase grátis não aguentava). Vai sempre o estado mais novo.
    let pubTimer = null, pubProm = null, pubUlt = 0;
    const publicar = () => { if (passivo) return Promise.resolve(); const falta = 1000 - (Date.now() - pubUlt); if (falta <= 0 && !pubTimer) return publicarJa();
      if (!pubTimer) pubProm = new Promise(ok => { pubTimer = setTimeout(() => { pubTimer = null; ok(publicarJa()); }, Math.max(0, falta)); }); return pubProm; };
    const publicarJa = () => { if (passivo || !estado) return Promise.resolve(); const e = estado; vivoPub = pubUlt = Date.now(); gravando = gravando.then(() => ref.set({ srv: { id: SRV, desde: SRV_DESDE }, dia: e.dia, liga: e.liga, eventos: e.eventos.slice(-MAX_EVENTOS), vistos: e.vistos, tocas: e.tocas, meta: e.meta, danca: e.danca || "vitoria", lobby: e.lobby, partidas: e.partidas, grupos: e.grupos, praca: pracaPub(), atualizado: Date.now() }).catch(err => console.warn("sala painel", err))); return gravando; };
    const guardarSegredo = () => { const e = {}; Object.values(estado.partidas).concat(Object.values(estado.grupos)).forEach(m => { if (!m.fim && (MJ[m.jogo] || GR[m.jogo]) && estado.pr.esc[m.id]) e[m.id] = estado.pr.esc[m.id]; });
      const dados = JSON.parse(JSON.stringify({ dia: estado.dia, esc: e })), txt = JSON.stringify(dados); if (txt === segUlt || passivo) return; segUlt = txt; gravando = gravando.then(() => refSeg.set(dados).catch(err => console.warn("praça segredo", err))); };
    const quizPronto = () => { if (P.quizTurma) P.quizTurma.preparar(turmaId); }; quizPronto();   // ❓ 26/12/2026: perguntas com o assunto da turma (js/quiz-turma.js)
    const evento = ev => { estado.eventos.push(Object.assign({ id: novoId(), em: Date.now() }, ev)); };

    /* ---------- 🎲 Praça das Mesas: as mesas (partidas) ---------- */
    const ativa = id => Object.values(estado.partidas).find(m => !m.fim && (m.a === id || m.b === id));
    const nomeDe = id => (estado.pr.quem[id] || {}).n || "";
    const par = (a, b) => [a, b].sort().join("+");
    function abrirMesa(jogo, a, b) {
      quizPronto();
      const r = estado.pr, pid = jogo + "-" + novoId(), comeca = Math.random() < .5 ? a : b;
      const m = { id: pid, jogo, a: comeca, b: comeca === a ? b : a, em: Date.now(), vez: comeca, prazo: P.relogio.agora() + r.cfg.tempo * 1000, perde: {}, fim: null };
      m.na = nomeDe(m.a); m.nb = nomeDe(m.b);
      if (MJ[jogo]) { P.quizDe = turmaId; MJ[jogo].novo(m, r.esc[pid] = {}, P.relogio.agora(), r.cfg); }
      else if (jogo === "velha") m.tab = Array(9).fill(0);
      else if (jogo === "lig4") m.tab = Array(42).fill(0);
      else { m.vez = null; m.rod = 1; m.placar = { [m.a]: 0, [m.b]: 0 }; m.alvo = Math.ceil((r.cfg.ppt === 5 ? 5 : 3) / 2); m.feito = {}; r.esc[pid] = {}; }
      m.perde[m.a] = 0; m.perde[m.b] = 0;
      estado.partidas[pid] = m; if (jogo === "memoria" || (MJ[jogo] && MJ[jogo].segredo)) guardarSegredo();
      [a, b].forEach(id => { Object.keys(r.espera).forEach(j => { if (r.espera[j] === id) delete r.espera[j]; }); delete r.conv[id]; tirarDasSalas(id); });
      evento({ ac: "pinicio", de: m.a, para: m.b, jogo, nome: m.na, dados: { pid, nb: m.nb } });
      // só as 12 mesas mais novas ficam guardadas (as que já acabaram saem primeiro)
      const ks = Object.keys(estado.partidas).sort((x, y) => estado.partidas[x].em - estado.partidas[y].em); while (ks.length > 12) { const k = ks.find(z => estado.partidas[z].fim); if (!k) break;   // 23/12/2026: partida em andamento nunca é apagada
        delete estado.partidas[k]; ks.splice(ks.indexOf(k), 1); }
      return m;
    }
    function fecharMesa(m, venc, mot, nivel) {
      if (m.fim) return; const r = estado.pr, [pv, pe, pf] = PONTOS[r.cfg.pts] || PONTOS["532"], k = par(m.a, m.b), ja = r.pares[k] || 0;
      const meia = r.cfg.dupla === "metade" && ja >= limPraca(r.cfg).pares, aj = v => meia ? Math.round(v / 2) : v, pts = {}, G = MJ[m.jogo], coop = !!(G && G.coop);
      let fica = null, niv = null;
      if (coop) {   // 🤝 cooperativo: o time ganha junto (missão cumprida = pontos de vitória · metade = de empate · senão, de jogou até o fim); quem desiste ou sai: 0
        if (mot === "encerrada" || mot === "largada") { pts[m.a] = aj(pf); pts[m.b] = aj(pf); }
        else if (venc) { fica = venc; pts[venc] = aj(pf); pts[venc === m.a ? m.b : m.a] = 0; }
        else { niv = nivel === 2 ? 2 : nivel === 1 ? 1 : 0; pts[m.a] = pts[m.b] = aj([pf, pe, pv][niv]); if (niv === 2) [m.a, m.b].forEach(id => { r.vit[id] = (r.vit[id] || 0) + 1; }); }
        venc = null;
      }
      else if (mot === "atraso" && !venc) { pts[m.a] = 0; pts[m.b] = 0; }
      else if (mot === "encerrada" || mot === "largada") { pts[m.a] = aj(pf); pts[m.b] = aj(pf); }
      else if (!venc) { pts[m.a] = aj(pe); pts[m.b] = aj(pe); }
      else { const perd = venc === m.a ? m.b : m.a; pts[venc] = aj(pv); pts[perd] = mot === "desistiu" || mot === "ausente" || mot === "saiu" || mot === "atraso" ? 0 : aj(pf); }
      if (venc && !["encerrada", "largada"].includes(mot)) r.vit[venc] = (r.vit[venc] || 0) + 1;
      // 🎁 parceiro surpresa: jogaram até o fim com um colega novo = +1 para cada (quem desistiu, saiu ou sumiu não ganha)
      const bonus = m.sur && pv && !["encerrada", "largada", "desistiu", "ausente", "saiu", "atraso"].includes(mot) && !(coop && fica); if (bonus) { pts[m.a] += 1; pts[m.b] += 1; }
      [m.a, m.b].forEach(id => { r.jog[id] = (r.jog[id] || 0) + 1; }); r.pares[k] = ja + 1;
      m.fim = { venc: venc || null, mot, pts, sur: bonus ? 1 : 0, meia, avisoMeia: r.cfg.dupla === "metade" && ja + 1 === limPraca(r.cfg).pares, em: Date.now() }; m.vez = null; m.rev = {};
      if (coop) { m.fim.coop = 1; m.fim.fica = fica; m.fim.nivel = niv; }
      if (MJ[m.jogo] && MJ[m.jogo].acabou) MJ[m.jogo].acabou(m, r.esc[m.id]);
      delete r.esc[m.id]; if (G && G.segredo) guardarSegredo();
      const dd = { pid: m.id, venc: venc || null, mot, pts, nb: m.nb }; if (coop) Object.assign(dd, { coop: 1, nivel: niv, fica, res: niv == null ? "" : String(G.resumo(m)).slice(0, 120) });
      evento({ ac: "pfim", de: venc || m.a, para: venc ? (venc === m.a ? m.b : m.a) : m.b, jogo: m.jogo, nome: venc ? nomeDe(venc) : m.na, dados: dd });
    }
    // jogos da Etapa 3: aplica o que a regra do jogo respondeu
    function seguir(m, x) {
      // 🤝 cooperativos: "perdem" = quem deixou o tempo acabar (conta para o "perdeu a vez N vezes seguidas, sai da mesa")
      if (x.perdem && x.perdem.length) { const aus = limPraca(estado.pr.cfg).aus; x.perdem.forEach(id => { m.perde[id] = (m.perde[id] || 0) + 1; }); m.pulou = x.perdem.length === 1 ? x.perdem[0] : null;
        const saiu = x.perdem.find(id => m.perde[id] >= aus); if (saiu) { fecharMesa(m, saiu === m.a ? m.b : m.a, "ausente"); return true; } }
      if ("fim" in x) { fecharMesa(m, x.fim, x.mot, x.nivel); return true; }
      m.vez = x.vez === undefined ? null : x.vez; if (x.prazo) m.prazo = x.prazo; else if (!x.mantem) m.prazo = P.relogio.agora() + estado.pr.cfg.tempo * 1000 + (x.extra || 0); return true; }
    function jogar(m, de, mv) {
      const r = estado.pr, outro = de === m.a ? m.b : m.a, k = de === m.a ? 1 : 2;
      if (MJ[m.jogo]) { const G = MJ[m.jogo], s = r.esc[m.id] || (!G.segredo && m.jogo !== "memoria" && m.jogo !== "naval" ? (r.esc[m.id] = {}) : null);   // jogo sem segredo: recarregar o painel não encerra a mesa
        if (!s) { fecharMesa(m, null, "encerrada"); return true; }   // a parte secreta se perdeu: os dois ganham os pontos de participação
        const x = MJ[m.jogo].jogar(m, de, mv, s, P.relogio.agora(), r.cfg); if (!x) return false; m.perde[de] = 0; m.pulou = null; if (m.jogo === "naval" && x.mantem || m.jogo === "naval" && m.fase === "jogo" && !m.ultT) guardarSegredo();
        const sg = seguir(m, x); if (MJ[m.jogo].segredo && !m.fim) guardarSegredo(); return sg; }
      if (m.jogo === "ppt") { if (!PPT_GANHA[mv] || m.feito[de]) return false; r.esc[m.id] = r.esc[m.id] || {}; r.esc[m.id][de] = mv; m.feito[de] = 1; m.perde[de] = 0; resolverPpt(m); return true; }
      if (m.vez !== de) return false;
      if (m.jogo === "velha") { const i = +mv; if (!(i >= 0 && i < 9) || m.tab[i]) return false; m.tab[i] = k; m.ult = i; }
      else { const c = +mv; if (!(c >= 0 && c < 7)) return false; let rr = -1; for (let y = 5; y >= 0; y--) if (!m.tab[y * 7 + c]) { rr = y; break; } if (rr < 0) return false; m.tab[rr * 7 + c] = k; m.ult = rr * 7 + c; }
      m.perde[de] = 0;
      const v = m.jogo === "velha" ? venceuVelha(m.tab) : venceuLig4(m.tab);
      if (v) { m.linha = v.l; fecharMesa(m, de, "linha"); return true; }
      if (m.tab.every(Boolean)) { fecharMesa(m, null, "empate"); return true; }
      m.vez = outro; m.prazo = P.relogio.agora() + r.cfg.tempo * 1000; return true;
    }
    function resolverPpt(m, tempo) {
      const r = estado.pr, e = r.esc[m.id] || {}, A = e[m.a], B = e[m.b];
      if (!tempo && !(A && B)) return;
      let ganha = null;
      if (A && B) { if (PPT_GANHA[A] === B) ganha = m.a; else if (PPT_GANHA[B] === A) ganha = m.b; }
      else if (A || B) ganha = A ? m.a : m.b;                                              // quem não escolheu a tempo perde a rodada
      [m.a, m.b].forEach(id => { if (!e[id]) m.perde[id] = (m.perde[id] || 0) + 1; });
      m.ultRod = { [m.a]: A || null, [m.b]: B || null, ganha, rod: m.rod };
      if (ganha) m.placar[ganha]++;
      r.esc[m.id] = {}; m.feito = {}; m.rod++;
      const quemSaiu = [m.a, m.b].find(id => m.perde[id] >= limPraca(r.cfg).aus);
      if (quemSaiu) return fecharMesa(m, quemSaiu === m.a ? m.b : m.a, "ausente");
      const camp = [m.a, m.b].find(id => m.placar[id] >= m.alvo);
      if (camp) return fecharMesa(m, camp, "placar");
      m.prazo = P.relogio.agora() + r.cfg.tempo * 1000;
    }
    // ⏱️ o relógio do servidor: quem não joga a tempo perde a vez; 3 vezes seguidas = sai da mesa (o colega vence)
    function tick() {
      checarLider(); if (!estado || passivo) return; const agora = Date.now(), agoraS = P.relogio.agora(), r = estado.pr; let mudou = false;
      Object.values(estado.partidas).forEach(m => { if (m.fim || !m.prazo || agoraS < m.prazo) return; mudou = true;
        if (m.jogo === "ppt") return resolverPpt(m, true);
        if (MJ[m.jogo]) { const x = MJ[m.jogo].tempo && MJ[m.jogo].tempo(m, r.esc[m.id] || (r.esc[m.id] = {}), agoraS, r.cfg); if (x) { const sg = seguir(m, x); if (MJ[m.jogo].segredo && !m.fim) guardarSegredo(); return sg; } }
        m.perde[m.vez] = (m.perde[m.vez] || 0) + 1;
        if (m.perde[m.vez] >= limPraca(r.cfg).aus) return fecharMesa(m, m.vez === m.a ? m.b : m.a, "ausente");
        m.pulou = m.vez; m.vez = m.vez === m.a ? m.b : m.a; m.prazo = agoraS + r.cfg.tempo * 1000; });
      // ⏰ jogo de grupo com hora para acabar (Ludo, 10/12/2026): passou de m.ate, o próprio jogo diz quem venceu
      Object.values(estado.grupos || {}).forEach(g => { if (!g.fim && g.ate && agoraS >= g.ate && GR[g.jogo] && GR[g.jogo].fimTempo) { mudou = true; seguirG(g, GR[g.jogo].fimTempo(g, r.esc[g.id] || {})); } });
      Object.values(estado.grupos || {}).forEach(g => { if (g.fim || !g.prazo || agoraS < g.prazo) return; mudou = true;
        if (GR[g.jogo] && GR[g.jogo].simultaneo) return seguirG(g, GR[g.jogo].tempo(g, r.esc[g.id] || (r.esc[g.id] = {}), r.cfg));   // 🎪 coreto: acabou o tempo da rodada
        const q = g.vez; g.perde[q] = (g.perde[q] || 0) + 1;
        if (g.perde[q] >= limPraca(r.cfg).aus) return tirarDoGrupo(g, q, "ausente"); g.pulou = q; seguirG(g, GR[g.jogo].tempo(g, r.esc[g.id] || {})); });
      Object.keys(r.gsala).forEach(j => { if (GR[j] && r.gsalaEm[j] && (r.gsala[j] || []).length >= GR[j].mesa.min && agoraS - r.gsalaEm[j] > esperaSala(j) * 1000) { abrirGrupo(j); mudou = true; } });
      Object.keys(r.conv).forEach(de => { if (agora - r.conv[de].em > limPraca(r.cfg).conv) { delete r.conv[de]; mudou = true; } });
      Object.values(estado.partidas).forEach(m => { if (m.fim && m.rev && Object.keys(m.rev).length && agora - m.fim.em > 60000) { m.rev = {}; mudou = true; } });
      if (mudou || (r.cfg.liga && agora - vivoPub > 60000)) publicar();
    }
    const ligarRelogio = () => { if (!relogio) relogio = setInterval(() => { try { tick(); } catch (e) { console.warn("praça relógio", e); } }, 1000); };
    const podeJogar = id => { const q = estado.pr.quem[id], c = estado.pr.cfg; return !!(q && q.st && c.liga && estado.liga && (c.onde === "ambos" || c.onde === q.onde)) && !emGrupo(id); };

    /* ---------- 🪑🪑 Mesa grande: jogos de 2 a 4 (Etapa 4, 09/12/2026; regras em js/mesas-grupo.js) ----------
       gsala[jogo] = quem está sentado esperando aquela mesa. Começa sozinha quando enche, quando alguém toca em ▶️ Começar (com 2 ou mais),
       ou depois de gAuto segundos com o mínimo sentado. A mão de cada um vai cifrada com a chave dele (chaves[id], que só o professor lê). */
    const esperaSala = j => GR[j] && GR[j].mesa.turma ? (estado.pr.cfg.crConta || 30) : (estado.pr.cfg.gAuto || 45);   // 🎪 coreto: contagem da sala · 🪑🪑 mesa grande: começo automático
    const emGrupo = id => Object.values(estado.grupos || {}).find(g => !g.fim && g.js.includes(id) && !(g.fora || {})[id]);
    const tirarDasSalas = id => { const r = estado.pr; Object.keys(r.gsala).forEach(j => { r.gsala[j] = (r.gsala[j] || []).filter(x => x !== id); if (!r.gsala[j].length) { delete r.gsala[j]; delete r.gsalaEm[j]; } }); };
    function abrirGrupo(jogo) {
      quizPronto();
      const r = estado.pr, G = GR[jogo], ids = (r.gsala[jogo] || []).filter(id => !G.segredo || r.chaves[id]).slice(0, G.mesa.max); if (ids.length < G.mesa.min) return null;
      ids.forEach(tirarDasSalas); Object.keys(r.espera).forEach(j => { if (ids.includes(r.espera[j])) delete r.espera[j]; });
      const gid = jogo + "-" + novoId(), g = { id: gid, jogo, grupo: 1, js: ids.slice().sort(() => Math.random() - .5), em: Date.now(), perde: {}, fora: {}, fim: null };
      g.ns = g.js.map(nomeDe); g.js.forEach(id => { g.perde[id] = 0; });
      P.quizDe = turmaId; G.novo(g, r.esc[gid] = {}, P.relogio.agora(), r.cfg); g.prazo = P.relogio.agora() + (g.pz || r.cfg.tempo * 1000); if (G.maos) G.maos(g, r.esc[gid], r.chaves);
      estado.grupos[gid] = g; guardarSegredo();
      evento({ ac: "ginicio", de: g.js[0], jogo, nome: g.ns.join(", "), dados: { gid, js: g.js } });
      const ks = Object.keys(estado.grupos).sort((x, y) => estado.grupos[x].em - estado.grupos[y].em); while (ks.length > 6) { const k = ks.find(z => estado.grupos[z].fim); if (!k) break; delete estado.grupos[k]; ks.splice(ks.indexOf(k), 1); }
      return g;
    }
    function fecharGrupo(g, ven, mot) {
      if (g.fim) return; const r = estado.pr, [pv, pe, pf] = PONTOS[r.cfg.pts] || PONTOS["532"], pts = {}, fim = ["encerrada", "largada"].includes(mot);
      const coop = GR[g.jogo].coop, niv = g.nivel || 0;   // 🤝 coreto cooperativo: nivel 2 = missão cumprida (vitória), 1 = metade (empate), 0 = jogou até o fim
      g.js.forEach(id => { pts[id] = (g.fora || {})[id] ? 0 : fim ? pf : coop ? [pf, pe, pv][niv] : (ven || []).includes(id) ? (ven.length > 1 ? pe : pv) : pf; r.jog[id] = (r.jog[id] || 0) + 1; });
      if (!fim && coop && niv === 2) (ven || []).forEach(id => { if (!(g.fora || {})[id]) r.vit[id] = (r.vit[id] || 0) + 1; });
      else if (!fim && !coop && ven && ven.length === 1) r.vit[ven[0]] = (r.vit[ven[0]] || 0) + 1;
      if (GR[g.jogo].acabou) GR[g.jogo].acabou(g, r.esc[g.id]);
      g.fim = { ven: fim ? [] : (ven || []), mot, pts, em: Date.now() }; g.vez = null; g.cm = {}; delete r.esc[g.id]; guardarSegredo();
      const nomes = g.fim.ven.map(nomeDe).filter(Boolean).join(" e ");
      evento({ ac: "gfim", de: g.fim.ven[0] || g.js[0], jogo: g.jogo, nome: nomes, dados: { gid: g.id, ven: g.fim.ven, mot, pts, res: fim || !nomes ? "" : String(GR[g.jogo].resumo(g, nomes)).slice(0, 120) } });
    }
    function seguirG(g, x) { if ("fim" in x) { if (x.nivel != null) g.nivel = x.nivel; return fecharGrupo(g, x.fim, x.mot); } g.vez = x.vez == null ? null : x.vez; if (!x.mantem) g.prazo = P.relogio.agora() + (x.prazoMs || estado.pr.cfg.tempo * 1000); if (GR[g.jogo].maos) GR[g.jogo].maos(g, estado.pr.esc[g.id], estado.pr.chaves); guardarSegredo(); }
    function tirarDoGrupo(g, id, mot) { if (g.fim || (g.fora || {})[id]) return; const s = estado.pr.esc[g.id] || {}; GR[g.jogo].sai(g, s, id);
      const ficam = g.js.filter(x => !g.fora[x]); if (ficam.length < 2) return fecharGrupo(g, ficam, mot);
      g.prazo = P.relogio.agora() + estado.pr.cfg.tempo * 1000; if (GR[g.jogo].maos) GR[g.jogo].maos(g, s, estado.pr.chaves); }
    function pedidoGrupo(de, it) {
      const r = estado.pr, jogo = it.jogo, dd = it.dados || {}, G = GR[jogo]; if (!G) return false;
      if (it.ac === "fila") { if (!podeJogar(de) || ativa(de) || r.cfg.jogos[jogo] === false || (G.segredo && !r.chaves[de])) return true;
        tirarDasSalas(de); Object.keys(r.espera).forEach(j => { if (r.espera[j] === de) delete r.espera[j]; });
        r.gsala[jogo] = (r.gsala[jogo] || []).concat(de); if (r.gsala[jogo].length === G.mesa.min && !r.gsalaEm[jogo]) r.gsalaEm[jogo] = P.relogio.agora();
        if (r.gsala[jogo].length >= G.mesa.max) abrirGrupo(jogo); return true; }
      if (it.ac === "comeca") { if ((r.gsala[jogo] || []).includes(de) && r.gsala[jogo].length >= G.mesa.min) abrirGrupo(jogo); return true; }
      if (it.ac === "jogada") { const g = estado.grupos[dd.pid]; if (!g || g.fim || g.jogo !== jogo || (G.simultaneo ? !g.js.includes(de) || (g.fora || {})[de] : g.vez !== de)) return true; const s = r.esc[g.id] || (G.segredo ? null : (r.esc[g.id] = {})); if (!s) { fecharGrupo(g, [], "encerrada"); return true; }   // sem segredo (Ludo), recarregar o painel não encerra
        const x = G.jogar(g, de, dd.m, s, r.cfg); if (!x) return true; g.perde[de] = 0; g.pulou = null; seguirG(g, x); return true; }
      return false;
    }
    // a praça de cada pedido: devolve true quando o pedido era da praça (e já foi tratado aqui)
    function pedidoPraca(de, it) {
      const r = estado.pr, jogo = it.jogo, dd = it.dados || {};
      if (GR[jogo] && pedidoGrupo(de, it)) return true;
      if (it.ac === "convite" && JOGOS[jogo]) {
        if (!podeJogar(de) || !podeJogar(it.para) || !r.cfg.jogos[jogo] || ativa(de) || ativa(it.para)) return true;
        if ((r.quem[it.para] || {}).st === "dnd") return true;                          // 🔕 "não quero convites agora"
        if (r.conv[de] && Date.now() - r.conv[de].em < limPraca(r.cfg).conv) return true;     // 1 convite esperando por vez
        const ult = (r.convEm[de] || []).filter(t => Date.now() - t < 60000); if (ult.length >= limPraca(r.cfg).porMin) return true;   // 3 por minuto
        if ((r.rec[de + ">" + it.para] || 0) >= limPraca(r.cfg).rec) return true;          // disse "agora não" 2 vezes: não recebe mais deste colega hoje (sem aviso)
        r.convEm[de] = ult.concat(Date.now()); const id = String(it.id || novoId()).slice(0, 20);
        // 🎁 parceiro surpresa (10/12/2026): o colega foi sorteado pela tela; vale o bônus só se os dois ainda não jogaram juntos hoje
        const sur = !!((it.dados || {}).sur && r.cfg.surpresa !== false && !r.pares[par(de, it.para)]);
        r.conv[de] = Object.assign({ para: it.para, jogo, em: Date.now(), id }, sur ? { sur: 1 } : {});
        evento(Object.assign({ ac: "convite", id, de, para: it.para, jogo, nome: nomeDe(de) }, sur ? { dados: { sur: 1 } } : {})); return true;
      }
      if (it.ac === "aceita" && JOGOS[jogo]) {
        const c = r.conv[it.para]; if (!c || c.para !== de || c.jogo !== jogo || Date.now() - c.em > limPraca(r.cfg).conv + 3000) return true;
        if (!podeJogar(de) || !podeJogar(it.para) || ativa(de) || ativa(it.para) || !r.cfg.jogos[jogo]) { delete r.conv[it.para]; return true; }
        const mn = abrirMesa(jogo, it.para, de); if (c.sur && mn) mn.sur = 1; return true;
      }
      if (it.ac === "recusa" && JOGOS[jogo]) {
        const c = r.conv[it.para]; if (c && c.para === de) { delete r.conv[it.para]; r.rec[it.para + ">" + de] = (r.rec[it.para + ">" + de] || 0) + 1; }
        evento({ ac: "recusa", de, para: it.para, jogo, nome: nomeDe(de) }); return true;
      }
      if (it.ac === "fila" && JOGOS[jogo]) {
        if (!podeJogar(de) || ativa(de) || !r.cfg.jogos[jogo]) return true;
        const outro = r.espera[jogo];
        if (outro && outro !== de && podeJogar(outro) && !ativa(outro) && (r.quem[outro] || {}).st) { delete r.espera[jogo]; abrirMesa(jogo, outro, de); }
        else { Object.keys(r.espera).forEach(j => { if (r.espera[j] === de) delete r.espera[j]; }); r.espera[jogo] = de; }
        return true;
      }
      if (it.ac === "jogada" && JOGOS[jogo]) { const m = estado.partidas[dd.pid]; if (m && !m.fim && (m.a === de || m.b === de) && m.jogo === jogo) jogar(m, de, dd.m); return true; }
      if (it.ac === "revanche" && JOGOS[jogo]) {
        const m = estado.partidas[dd.pid]; if (!m || !m.fim || (m.a !== de && m.b !== de) || Date.now() - m.fim.em > 60000) return true;
        m.rev = m.rev || {}; m.rev[de] = 1; const outro = de === m.a ? m.b : m.a;
        if (m.rev[outro] && podeJogar(de) && podeJogar(outro) && !ativa(de) && !ativa(outro) && r.cfg.jogos[m.jogo]) { m.rev = {}; const n = abrirMesa(m.jogo, de, outro);
          if (n.a === m.a) { [n.a, n.b, n.na, n.nb] = [n.b, n.a, n.nb, n.na]; n.vez = n.vez === null ? null : n.a;   // na revanche, começa quem não começou
            if (MJ[n.jogo] && MJ[n.jogo].coop) { P.quizDe = turmaId; MJ[n.jogo].novo(n, r.esc[n.id] = {}, P.relogio.agora(), r.cfg); if (MJ[n.jogo].segredo) guardarSegredo(); } }   // 🤝 os papéis do cooperativo seguem a ordem nova
        }
        return true;
      }
      if (it.ac === "sai" && (dd.o === "fila" || dd.o === "mesa" || dd.o === "praca")) {
        Object.keys(r.espera).forEach(j => { if (r.espera[j] === de) delete r.espera[j]; }); tirarDasSalas(de);
        if (dd.o !== "fila") { const m = ativa(de); if (m) fecharMesa(m, de === m.a ? m.b : m.a, dd.o === "mesa" ? "desistiu" : "saiu"); delete r.conv[de];
          const g = emGrupo(de); if (g) tirarDoGrupo(g, de, dd.o === "mesa" ? "desistiu" : "saiu"); }
        return true;
      }
      return false;
    }
    // presença: quem está na praça agora (o painel lê o campo "praca" do documento de cada aluno)
    function lerPresenca(prog, nomes, avs) {
      const r = estado.pr, d = hoje(), q = {};
      prog.forEach(p => { if (p.tipo !== "juntos" || p.dia !== d || !p.praca || !p.praca.st || p.praca.dia !== d) return;
        if (P.relogio.agora() - (p.praca.em || 0) > 5 * 60000) return;   // 23/12/2026: o aluno avisa "estou aqui" a cada 2 min; sumiu 5 min = saiu
        q[p.alunoId] = { n: (nomes && nomes[p.alunoId]) || p.nome || "", av: (avs && avs[p.alunoId]) || null, st: p.praca.st === "dnd" ? "dnd" : "livre", onde: p.praca.onde === "jogos" ? "jogos" : "espera" };
        if (typeof p.praca.k === "string" && /^[0-9a-f]{8,40}$/.test(p.praca.k)) r.chaves[p.alunoId] = p.praca.k; });   // 🔐 a chave da mão secreta (nunca vai para o documento dos alunos)
      const antes = JSON.stringify(r.quem); r.quem = q;
      // quem saiu da praça: sai da espera e, se estava numa mesa, o colega vence
      Object.keys(r.espera).forEach(j => { if (!q[r.espera[j]]) delete r.espera[j]; });
      Object.values(estado.partidas).forEach(m => { if (!m.fim && (!q[m.a] || !q[m.b])) fecharMesa(m, q[m.a] ? m.a : m.b, "saiu"); });
      Object.keys(r.gsala).forEach(j => { (r.gsala[j] || []).forEach(id => { if (!q[id]) tirarDasSalas(id); }); });
      Object.values(estado.grupos || {}).forEach(g => { if (!g.fim) g.js.forEach(id => { if (!q[id] && !(g.fora || {})[id]) tirarDoGrupo(g, id, "saiu"); }); });
      return antes !== JSON.stringify(q);
    }

    async function processar(prog, nomeDe, avDe) {
      if (passivo) return; await carregar(); if (passivo || !estado) return; const d = hoje(); if (estado.dia !== d) { const c = estado.pr.cfg; estado = novo(d, estado); estado.pr.cfg = c; }
      let mudou = lerPresenca(prog, nomeDe, avDe); if (Object.keys(estado.pr.quem).length) quizPronto();
      prog.forEach(p => {
        if (p.tipo !== "juntos" || p.dia !== d || !Array.isArray(p.fila)) return;
        const de = p.alunoId, ult = estado.vistos[de] || 0;
        p.fila.filter(it => it && it.em > ult).sort((a, b) => a.em - b.em).forEach(it => {
          estado.vistos[de] = Math.max(estado.vistos[de] || 0, it.em); mudou = true;
          if (!estado.liga && it.ac !== "sai") return;                                   // 🔕 professor desligou as interações
          if (!ACOES[it.ac]) return;
          if (pedidoPraca(de, it)) return;                                               // 🎲 pedidos da Praça das Mesas
          const ev = { id: String(it.id || "").slice(0, 20), ac: it.ac, de, nome: (nomeDe && nomeDe[de]) || p.nome || "", em: Date.now() };
          if (it.para) ev.para = String(it.para);
          if (it.jogo) ev.jogo = String(it.jogo).slice(0, 30);
          if (it.ac === "fig") {
            if (!FIGS.includes(it.fig)) return;
            if (it.em - (estado.ultFig[de] || 0) < limLobby(estado.lobby).fig) return;   // 1 a cada 5 s (pela hora do próprio pedido)
            estado.ultFig[de] = it.em; ev.fig = it.fig;
          }
          if (it.ac === "comemora") {                                                     // 🕺 desligado no painel, ou antes de 1 minuto: ignora
            if (estado.danca === "off" || it.em - ((estado.ultDanca || {})[de] || 0) < limLobby(estado.lobby).danca) return;
            (estado.ultDanca = estado.ultDanca || {})[de] = it.em;
          }
          if (it.ac === "toca" || it.ac === "boasvindas") {
            if (!ev.para) return; const par = it.ac + ":" + [de, ev.para].sort().join("+");
            if (estado.tocas[par]) return;                                                 // 1 por dupla por aula
            estado.tocas[par] = 1;
          }
          if (it.dados && typeof it.dados === "object") ev.dados = JSON.parse(JSON.stringify(it.dados).slice(0, 600));
          estado.eventos.push(ev);
        });
      });
      if (mudou) { estado.eventos = estado.eventos.slice(-MAX_EVENTOS); await publicar(); }
      if (estado.pr.cfg.liga) ligarRelogio();
    }
    async function ligar(v) { await carregar(); estado.liga = !!v; await publicar(); }
    // 🎯 meta da turma (Etapa 1): { degraus: [a, b, c], soma } — só números, calculados pelo painel com os pontos da sala de espera
    async function meta(m) { await carregar(); if (JSON.stringify(estado.meta) === JSON.stringify(m)) return; estado.meta = m; await publicar(); }
    // 🕺 modo do comemorar: "vitoria" (padrão: só depois de uma conquista), "livre" ou "off"
    async function danca(m) { await carregar(); m = ["vitoria", "livre", "off"].includes(m) ? m : "vitoria"; if (estado.danca === m) return; estado.danca = m; await publicar(); }
    // 🎛️ pontos, tempo e anti-bagunça do lobby (⚙️ Ajustes da aula): publicados para a turma toda usar os mesmos valores, na hora
    async function lobby(l) { await carregar(); if (JSON.stringify(estado.lobby) === JSON.stringify(l)) return; estado.lobby = l; await publicar(); }
    async function ligada() { await carregar(); return estado.liga; }
    // 🎲 controles da praça (config/geral.praca, escolhidos no painel) e ações do professor
    async function praca(cfg) { await carregar(); const c = cfgPraca(cfg); if (JSON.stringify(c) === JSON.stringify(estado.pr.cfg)) return; estado.pr.cfg = c;
      if (!c.liga) { Object.values(estado.partidas).forEach(m => { if (!m.fim) fecharMesa(m, null, "encerrada"); }); Object.values(estado.grupos || {}).forEach(g => { if (!g.fim) fecharGrupo(g, [], "encerrada"); }); }
      Object.keys(estado.pr.gsala).forEach(j => { if (!c.jogos[j]) { delete estado.pr.gsala[j]; delete estado.pr.gsalaEm[j]; } });
      Object.keys(estado.pr.espera).forEach(j => { if (!c.jogos[j]) delete estado.pr.espera[j]; });
      await publicar(); if (c.liga) ligarRelogio(); }
    async function encerrar(pid) { await carregar(); Object.values(estado.partidas).forEach(m => { if (!m.fim && (!pid || m.id === pid)) fecharMesa(m, null, "encerrada"); });
      Object.values(estado.grupos || {}).forEach(g => { if (!g.fim && (!pid || g.id === pid)) fecharGrupo(g, [], "encerrada"); }); await publicar(); }
    async function tirarDaFila(id) { await carregar(); Object.keys(estado.pr.espera).forEach(j => { if (estado.pr.espera[j] === id) delete estado.pr.espera[j]; }); await publicar(); }
    // 🏁 na largada, as mesas de quem estava na sala de espera acabam sozinhas (+ os pontos de "jogou até o fim" para os dois)
    async function largada() { await carregar(); let n = 0; Object.values(estado.partidas).forEach(m => { const q = estado.pr.quem; if (!m.fim && (q[m.a] || {}).onde !== "jogos" && (q[m.b] || {}).onde !== "jogos") { fecharMesa(m, null, "largada"); n++; } });
      Object.keys(estado.pr.espera).forEach(j => { if ((estado.pr.quem[estado.pr.espera[j]] || {}).onde !== "jogos") delete estado.pr.espera[j]; });
      Object.values(estado.grupos || {}).forEach(g => { if (!g.fim && g.js.every(id => (estado.pr.quem[id] || {}).onde !== "jogos")) { fecharGrupo(g, [], "largada"); n++; } });
      Object.keys(estado.pr.gsala).forEach(j => { estado.pr.gsala[j].filter(id => (estado.pr.quem[id] || {}).onde !== "jogos").forEach(tirarDasSalas); }); if (n) await publicar(); }
    const mesas = () => estado ? Object.values(estado.partidas).concat(Object.values(estado.grupos || {})) : [];
    const parar = () => { clearInterval(relogio); relogio = null; };
    return { processar, ligar, ligada, meta, danca, lobby, praca, encerrar, tirarDaFila, largada, mesas, parar, _tick: tick, passivo: () => passivo };
  }

  P.juntos = { entrar, carteiro, FIGS, limLobby, limPraca, REL_PONTOS, JOGOS, PONTOS, CFG_PADRAO, cfgPraca, venceuVelha, venceuLig4 };
})();
