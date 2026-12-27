/* 🎲 PRAÇA DAS MESAS — tela do aluno (Etapa 2 do lobby multijogador, 29/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
   Mundo escolhido pelo professor Welington Laignier: uma praça com mesas de jogos, como as praças da cidade.
   🌳 Banquinho = jogos de sozinho (a biblioteca de sempre, js/jogos-base.js) · 🪑 Mesinhas = jogos em dupla ·
   🪑🪑 Mesa grande = grupo de 2 a 4 (Etapa 4) · 🎪 Coreto = a turma toda (Etapa 4).
   Tudo passa pelo "servidor" (o painel do professor, js/juntos.js): ele confere a vez, o tempo e a jogada; aqui só se desenha.
   Anti-bagunça: nada de texto livre; 1 convite por vez e 3 por minuto; quem disse "agora não" 2 vezes não recebe mais
   convite daquele colega; 🔕 "não quero convites"; o mural nunca mostra o nome de quem perdeu; sem som na tela dos colegas. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESAS = [
    { id: "velha", nome: "Jogo da velha", da: "do Jogo da velha", no: "no Jogo da velha", ic: "⭕❌", dur: "⚡ 1 min", tipo: ["rapido", "contra"], como: [["👆", "Na sua vez, clique num quadradinho vazio para pôr a sua marca."], ["⭕⭕⭕", "Faça <b>3 em linha</b>: deitado, em pé ou na diagonal."], ["🛡️", "<b>Bloqueie</b> o colega antes que ele faça 3!"]] },
    { id: "lig4", nome: "Lig 4", da: "do Lig 4", no: "no Lig 4", ic: "🔴🟡", dur: "⏳ 4 min", tipo: ["longo", "contra"], como: [["👆⬇️", "Na sua vez, clique numa <b>coluna</b>: a sua ficha cai até o fundo."], ["🔴🔴🔴🔴", "Faça <b>4 em linha</b>: deitado, em pé ou na diagonal."], ["🛡️🟡", "<b>Bloqueie</b> o colega antes que ele faça 4!"]] },
    { id: "ppt", nome: "Pedra, papel e tesoura", da: "de Pedra, papel e tesoura", no: "em Pedra, papel e tesoura", ic: "✊✋✌️", dur: "⚡ 1 min", tipo: ["rapido", "contra"], como: [["🤫", "Os dois escolhem <b>ao mesmo tempo</b>, em segredo: ninguém vê a escolha do outro antes."], ["✊✌️", "✊ Pedra quebra ✌️ tesoura · ✌️ tesoura corta ✋ papel · ✋ papel embrulha ✊ pedra."], ["🏆", "Ganha quem vencer mais rodadas: a melhor de 3 (ou de 5)."]] }
  ].concat(Object.values(P.mesasJogos || {}).map(j => j.mesa));   // 🃏 memória, ⚫ damas e 🚢 batalha naval (js/mesas-jogos.js, 08/12/2026) + 🤝 os cooperativos (js/mesas-coop.js, 09/12/2026)
  const MJ = P.mesasJogos || {};
  const GRP = P.mesasGrupo || {}, GRUPOS = Object.values(GRP).map(j => j.mesa);   // 🪑🪑 Mesa grande (js/mesas-grupo.js, 09/12/2026) + 🎪 coreto (js/coreto.js, 10/12/2026)
  const GRANDE = GRUPOS.filter(x => !x.turma), CORETO = GRUPOS.filter(x => x.turma);
  const ABAS = [["banco", "👤 Solo", "sozinho"], ["mesinhas", "👥 Duo", "em dupla"], ["grande", "🛡️ Squad", "grupo de 2 a 4"], ["coreto", "🎉 Evento", "a turma toda"]];
  const FILTROS = [["todos", "Todos"], ["rapido", "⚡ Rápidos"], ["longo", "⏳ Longos"], ["contra", "⚔️ Contra"], ["juntos", "🤝 Juntos"]];
  const PPT = { pedra: "✊", papel: "✋", tesoura: "✌️" }, PPT_N = { pedra: "Pedra", papel: "Papel", tesoura: "Tesoura" };
  // 💡 Você sabia? (Regra de ouro 1: fatos conferidos em 29/11/2026: Wikipedia "Solved game"/"Connect Four" e arXiv 2410.05551)
  const SABIA = {
    rede: "Cada jogada sua viajou do seu computador até o computador do professor, que fez o papel de <b>servidor</b>, e de lá até o computador do colega. Os jogos on-line funcionam assim: é o modelo <b>cliente-servidor</b>.",
    velha: "Se os dois jogadores jogarem sem errar nenhuma vez, o jogo da velha <b>sempre termina empatado</b>. Por isso, para vencer, é preciso aproveitar um descuido do colega!",
    lig4: "Em 1988, dois pesquisadores, James D. Allen e Victor Allis, cada um por conta própria, mostraram com a ajuda do <b>computador</b> que quem começa no Lig 4 pode sempre vencer, se jogar perfeitamente."
  };
  const corSt = { livre: ["livre", "🟢 livre"], dnd: ["conc", "🔕 concentrado"], jog: ["ocup", "🎮 jogando"], esp: ["fila", "⏳ esperando"] };

  function abrir(box, ctx) {
    // ctx: { turma, ids, nomes, onde: "espera"|"jogos", ganhar(n, el), jogosOpts, sair() }
    const J = P.juntos, eu = ctx.ids[0], meuNome = (ctx.nomes || []).map(n => String(n || "").split(" ")[0]).join(" & ");
    let st = { praca: null, partidas: {}, liga: true }, aba = "mesinhas", filtro = "todos", escolhida = "lig4", alvo = null, dnd = false, pararBanco = null, vivo = true;
    let convite = null, aguardo = null, mesaVista = null, fimVisto = {}, tutAberto = null, feedGrupo = null; const memo = {};   // memo: o que só esta tela lembra de cada mesa (pedra escolhida, frota)
    box.innerHTML = `<div class="pr-tela" tabindex="-1">
      <div class="pr-topo"><span class="pr-ic">🎮</span><h2>SERVIDOR DA TURMA</h2><span class="pr-sub">jogos com os colegas</span><span class="pr-eu">🙂 ${esc(meuNome)}</span><button type="button" class="pr-sair">✕ Sair</button></div>
      <div class="pr-corpo"></div><div class="pr-sobre"></div></div>`;
    const tela = box.querySelector(".pr-tela"), corpo = tela.querySelector(".pr-corpo"), sobre = tela.querySelector(".pr-sobre");
    /* 🖥️ tela cheia da praça (igual aos jogos): se a Aula ao vivo, a roleta ou uma janela abrir por cima, sai da tela cheia na hora */
    const cheiaOn = () => { try { if (document.fullscreenElement !== tela && tela.requestFullscreen) tela.requestFullscreen({ navigationUI: "hide" }).catch(() => {}); } catch (e) {} };
    const cheiaOff = () => { try { if (document.fullscreenElement && tela.contains(document.fullscreenElement) || document.fullscreenElement === tela) document.exitFullscreen().catch(() => {}); } catch (e) {} };
    const vigia = new MutationObserver(ms => { if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches("dialog, .pc-aluno, .rol-aluno, .rl-cobre, .sala-dlg, .pp-dlg, .pc-volta") || (n.querySelector && n.querySelector(".pc-aluno, .rol-aluno")))))) cheiaOff(); });
    vigia.observe(document.body, { childList: true });
    cheiaOn();
    // 🔌 o servidor (painel do professor) só existe na aula: sem ele, as mesas ficam fechadas
    const T = J.entrar({ turma: ctx.turma, ids: ctx.ids, nomes: ctx.nomes, onEvento: (e, meu, velho) => { try { evento(e, meu, velho); } catch (x) { console.warn("praça", x); } }, onEstado: x => { st = x; try { pintar(); } catch (e) { console.warn("praça", e); } } });
    // 🔐 chave secreta desta tela (Mesa grande): só vai no documento do próprio aluno; a mão do dominó chega cifrada com ela
    const chave = (() => { if (!GRP._c) return ""; const k = "praca:chave:" + eu + ":" + P.nuvem.hoje(); let v = ""; try { v = sessionStorage.getItem(k) || ""; } catch (e) {} if (!/^[0-9a-f]{8,40}$/.test(v)) { v = GRP._c.novaChave(); try { sessionStorage.setItem(k, v); } catch (e) {} } return v; })();
    const presenca = () => T.praca(Object.assign({ st: dnd ? "dnd" : "livre", onde: ctx.onde === "jogos" ? "jogos" : "espera" }, chave ? { k: chave } : {}));
    presenca();
    const ivPres = setInterval(() => { if (vivo) presenca(); }, 120000);   // 23/12/2026: "ainda estou aqui" a cada 2 min (sem isso, o painel tirava o aluno depois de 30 min)
    const aoFechar = () => fechar(); window.addEventListener("pagehide", aoFechar);   // fechou a aba ou o PC: sai na hora (não vira fantasma na sala)
    const cfg = () => J.cfgPraca(st.praca && st.praca.cfg);
    const servidorOn = () => !!(st.hoje && st.praca && P.relogio.agora() - (st.praca.vivoEm || 0) < 150000);
    const aberta = () => { const c = cfg(); return servidorOn() && st.liga && c.liga && (c.onde === "ambos" || c.onde === ctx.onde); };
    const quem = () => (st.praca && st.praca.quem) || [];
    const minhaMesa = () => Object.values(st.partidas || {}).filter(m => m.a === eu || m.b === eu).sort((a, b) => b.em - a.em)[0] || null;
    const ativaDe = id => Object.values(st.partidas || {}).find(m => !m.fim && (m.a === id || m.b === id));
    const esperaDe = id => Object.keys((st.praca && st.praca.espera) || {}).find(j => st.praca.espera[j] === id);
    const avSvg = (av, s, corpo) => P.avatar ? P.avatar.svg(av || P.avatar.PADRAO, s, !corpo) : "🙂";
    const mesaDef = id => MESAS.find(x => x.id === id) || GRUPOS.find(x => x.id === id);
    const minhaGrupo = () => Object.values(st.grupos || {}).filter(g => g.js.includes(eu)).sort((a, b) => b.em - a.em)[0] || null;
    let grupoVisto = null, escG = null, escC = null; const fimVistoG = {};
    const pontosTx = () => { const [v, e, f] = J.PONTOS[cfg().pts] || J.PONTOS["532"]; return v ? `🏆 venceu <b>+${v}</b> · 🤝 empate <b>+${e}</b> para os dois · 💪 perdeu, mas jogou até o fim <b>+${f}</b>` : "🎈 Hoje as salas são <b>só por diversão</b> (não valem pontos)."; };
    // 🤝 jogos de fazer juntos: o time ganha os mesmos pontos (09/12/2026)
    const pontosCoop = id => { const [v, e, f] = J.PONTOS[cfg().pts] || J.PONTOS["532"], G = MJ[id] || {}; return v ? `🤝 <b>vocês dois jogam do mesmo lado</b> e ganham os mesmos pontos: 🏆 ${G.meta || "missão cumprida"} <b>+${v}</b> para cada · 👍 chegaram à metade <b>+${e}</b> · 💪 jogaram até o fim <b>+${f}</b> (quem desiste ou sai no meio: 0)` : "🎈 Hoje as salas são <b>só por diversão</b> (não valem pontos)."; };
    const tutVisto = j => { try { return localStorage.getItem("praca:tut:" + eu + ":" + j) === "1"; } catch (e) { return false; } };
    const marcarTut = j => { try { localStorage.setItem("praca:tut:" + eu + ":" + j, "1"); } catch (e) {} };

    /* ---------------- desenho ---------------- */
    function pintar() {
      if (!vivo || !box.isConnected) return fechar();
      const g = minhaGrupo();
      if (g && ((!g.fim && !(g.fora || {})[eu]) || grupoVisto === g.id)) { aba = GRP[g.jogo] && GRP[g.jogo].mesa.turma ? "coreto" : "grande"; return pintarGrupo(g); }
      const m = minhaMesa();
      if (m && (!m.fim || mesaVista === m.id)) { if (aba === "banco") trocarAba("mesinhas", true); return pintarMesa(m); }
      if (aba === "banco") return;   // a biblioteca de jogos sozinho já está montada
      if (aba === "grande") return pintarGrande();
      if (aba === "coreto") return CORETO.length ? pintarCoreto() : pintarEmBreve();
      pintarMesinhas();
    }
    function cabAbas() {
      return `<div class="pr-abas" role="tablist">${ABAS.map(([k, n, sub]) => `<button type="button" role="tab" class="pr-aba${aba === k ? " on" : ""}" data-aba="${k}" aria-selected="${aba === k}">${n}<small>${sub}</small></button>`).join("")}</div>`;
    }
    function ligarAbas() { corpo.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => trocarAba(b.dataset.aba)); }
    function trocarAba(k, quieto) {
      if (pararBanco) { pararBanco(); pararBanco = null; }
      aba = k;
      if (k === "banco") { corpo.innerHTML = cabAbas() + `<div class="pr-banco"><p class="pr-banco-tx">👤 <b>Solo:</b> jogos para jogar sozinho e bater o seu recorde.</p><div class="pr-banco-box painel"></div></div>`; ligarAbas();
        const b = corpo.querySelector(".pr-banco-box"); if (P.jogosEspera && ctx.jogosOpts) pararBanco = P.jogosEspera.abrir(b, ctx.jogosOpts); else b.innerHTML = `<p>Os jogos de sozinho ficam na 🎮 Sala de jogos.</p>`; return; }
      if (!quieto) pintar();
    }
    /* ---------------- 🪑🪑 Mesa grande (2 a 4 colegas) ---------------- */
    function pintarGrande() {
      const c = cfg(), ok = aberta(), gs = (st.praca && st.praca.gsala) || {}, lista = GRANDE.filter(x => c.jogos[x.id] !== false), q = quem();
      if (!escG || !lista.find(x => x.id === escG)) escG = lista[0] ? lista[0].id : null;
      const md = escG && mesaDef(escG), sent = (escG && gs[escG]) || [], euSent = sent.includes(eu), [pv, pe, pf] = J.PONTOS[c.pts] || J.PONTOS["532"];
      const pessoa = id => q.find(x => x.id === id) || { n: "colega" }, ativas = Object.values(st.grupos || {}).filter(g => !g.fim);
      const fechada = !ok ? `<div class="pr-fechada">🎮 <b>As salas estão fechadas agora.</b> Elas abrem na hora da aula, quando o professor libera.</div>` : "";
      corpo.innerHTML = cabAbas() + `<div class="pr-mesinhas pr-grande"><div class="pr-esq">${fechada}
        <div class="pr-grade">${lista.map(x => { const n = (gs[x.id] || []).length, jog = ativas.filter(g => g.jogo === x.id).length;
          return `<button type="button" class="pr-mesa${escG === x.id ? " on" : ""}" data-g="${x.id}"><span class="pr-tampo"><span class="pr-mic">${x.icTx || x.ic}</span><b>${esc(x.nome)}</b>
            <span class="pr-tags"><i class="pr-selo lar">${x.dur}</i><i class="pr-selo azul">👥 ${x.min} a ${x.max}</i></span></span><span class="pr-lug">${jog ? `<i class="ocup">🎮 ${jog} jogando</i>` : ""}<i class="vago">${n ? `🎮 ${n} de ${x.max} na sala` : "🟢 sala vazia"}</i></span></button>`; }).join("")}
</div>
        ${md ? `<div class="pr-escolha pr-sheet" data-j="${md.id}"><span class="pr-mic" aria-hidden="true">${md.icTx || md.ic}</span>
          <div class="ps-tx"><h3>${euSent ? "Você está na sala!" : "Squad " + esc(md.da)}</h3>
            <p class="ps-sub">${euSent ? (sent.length < md.min ? `Falta <b>${md.min - sent.length} colega${md.min - sent.length === 1 ? "" : "s"}</b>. Espere aqui.` : `Já são <b>${sent.length}</b>! Começa sozinho quando a sala encher, ou toque em <b>▶️ Começar agora</b>.`) : `De <b>${md.min} a ${md.max}</b> colegas. Toque em <b>🎮 Entrar</b> e espere a turma chegar.`}</p>
            <p class="pr-regras">${pv ? `🏆 quem vence <b>+${pv}</b> · 💪 jogou até o fim <b>+${pf}</b>` : "🎈 Hoje é <b>só por diversão</b>."}</p>
            <details class="pr-mais"><summary>ℹ️ Mais regras</summary>A partida começa sozinha quando a sala enche, ou ${c.gAuto || 45} segundos depois de ter ${md.min} na sala.${pv ? ` 🤝 Empate na frente: <b>+${pe}</b> para cada. Quem sai no meio: 0.` : ""}<br>⏱️ Você tem <b>${c.tempo} segundos</b> na sua vez; se o tempo acabar, você perde a vez.</details>
            <button type="button" class="pr-link pr-como" data-como="${md.id}">❓ Como joga</button></div>
          <div class="gm-cadeiras">${Array.from({ length: md.max }, (_, i) => { const id = sent[i]; return `<div class="gm-cad${id ? " ocupada" : ""}"><span class="pr-av">${id ? avSvg(pessoa(id).av, 54) : "👤"}</span><small>${id ? esc(id === eu ? "você" : pessoa(id).n) : "lugar vago"}</small></div>`; }).join("")}</div>
          <div class="pr-bts">${euSent ? `<button type="button" class="btn btn-ok gm-comeca" ${sent.length >= md.min ? "" : "disabled"}>▶️ Começar agora (${sent.length})</button><button type="button" class="btn btn-sec pr-levantar">✕ Sair da sala</button>`
            : `<button type="button" class="btn btn-ok gm-sentar" ${ok && sent.length < md.max ? "" : "disabled"}>🎮 Entrar</button>`}</div></div>` : `<p class="pr-vazio">Nenhum squad aberto hoje.</p>`}</div>
        <div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed" aria-live="polite"></div></div></div>`;
      ligarAbas(); repintarFeed();
      corpo.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { escG = b.dataset.g; pintar(); if (cfg().tutorial === "auto" && !tutVisto(escG)) tutorial(escG); });
      const cm = corpo.querySelector(".pr-como"); if (cm) cm.onclick = () => tutorial(cm.dataset.como);
      const sn = corpo.querySelector(".gm-sentar"); if (sn) sn.onclick = () => { if (!aberta()) return; T.enviar("fila", { jogo: escG }); sn.disabled = true; sn.textContent = "⏳ Entrando…"; };
      const co = corpo.querySelector(".gm-comeca"); if (co) co.onclick = () => { T.enviar("comeca", { jogo: escG }); co.disabled = true; co.textContent = "⏳ Começando…"; };
      const lv = corpo.querySelector(".pr-levantar"); if (lv) lv.onclick = () => { T.enviar("sai", { dados: { o: "fila" } }); lv.disabled = true; };
    }
    function pintarGrupo(g) {
      { const G0 = GRP[g.jogo], mm = memo[g.id] = memo[g.id] || {};   // 🛑 jogo com digitação (Stop): só redesenha quando muda o que aparece, para não atrapalhar quem está escrevendo
        if (G0 && G0.chave && !g.fim) { const k = G0.chave(g, eu) + "|" + !!(g.fora || {})[eu]; if (mm.__k === k && corpo.querySelector(".pr-grupo")) return; mm.__k = k; } }
      const G = GRP[g.jogo], md = G.mesa, c = cfg(), nome = id => g.ns[g.js.indexOf(id)] || "", av = id => ((quem().find(x => x.id === id) || {}).av) || null;
      const falta = g.prazo ? Math.max(0, Math.ceil((g.prazo - P.relogio.agora()) / 1000)) : 0;
      let mao = [], semChave = false;
      if (G.segredo) {   // 🔐 jogo com mão secreta (dominó): só a chave desta tela abre a mão
        if (!g.fim && g.cm && g.cm[eu] && chave) { const t = GRP._c.decifrar(g.cm[eu], chave, g.id + ":" + g.v); mao = t && t !== "-" ? t.split(".") : []; if (G.abre && !G.abre(mao)) { mao = []; semChave = true; } }
        else if (!g.fim) semChave = true; }
      const turma = !!md.turma, u = { eu, esc, nome, mao, semChave, agora: P.relogio.agora(), joga: !g.fim && g.js.includes(eu) && !(g.fora || {})[eu], mem: memo[g.id] = memo[g.id] || {}, enviar: mv => T.enviar("jogada", { jogo: g.jogo, dados: { pid: g.id, m: mv } }), repintar: () => { if (vivo && corpo.querySelector(".pr-grupo")) pintar(); } };
      const faixa = g.fim ? "" : turma ? `🎉 <b>${G.faixa ? G.faixa(g, u) : "Jogue!"}</b> <span class="pr-tempo">⏱️ ${falta} s</span>` : g.vez === eu ? `👉 <b>SUA VEZ!</b> ${G.faixa ? G.faixa(g, u) : ""} <span class="pr-tempo">⏱️ ${falta} s</span>` : `⏳ Vez de <b>${esc(nome(g.vez))}</b>: está pensando na jogada… <span class="pr-tempo">⏱️ ${falta} s</span>`;
      const pulou = g.pulou && !g.fim ? `<p class="pr-pulou">⏭ ${g.pulou === eu ? "Você perdeu a vez" : esc(nome(g.pulou)) + " perdeu a vez"} (o tempo acabou).</p>` : "";
      if (!g.fim) grupoVisto = g.id;
      corpo.innerHTML = `<div class="pr-partida pr-grupo j-${g.jogo}">
        <div class="pr-mtopo"><b>${md.icTx || md.ic} ${turma ? "🎉 Evento · " + esc(md.nome) : "Squad " + esc(md.da)}</b><span class="pr-mtopo-n">${turma ? "" : g.ns.map(esc).join(" · ")}</span><button type="button" class="btn btn-sec btn-peq pr-como2">❓ Como joga</button>${g.fim ? "" : `<button type="button" class="btn btn-sec btn-peq pr-desistir">🏳️ Sair da partida</button>`}</div>
        ${faixa ? `<p class="pr-faixa${g.vez === eu || turma ? " minha" : ""}">${faixa}</p>` : ""}${pulou}
        ${turma ? `<p class="cr-quantos">🎉 ${G.mesa.nome} com <b>${g.js.filter(id => !(g.fora || {})[id]).length}</b> colegas</p>` : `<div class="gm-jogs">${g.js.map(id => `<div class="gm-jog${id === g.vez && !g.fim ? " vez" : ""}${(g.fora || {})[id] ? " fora" : ""}"><span class="pr-av">${avSvg(av(id), 50)}</span><b>${esc(nome(id))}${id === eu ? " (você)" : ""}</b><small>${(g.fora || {})[id] ? "saiu da sala" : G.info ? G.info(g, id) : ""}</small></div>`).join("")}</div>`}
        <div class="pr-tab-mesa">${G.tela(g, u)}</div></div>`;
      if (G.ligar && !g.fim) G.ligar(corpo, g, u);
      corpo.querySelector(".pr-como2").onclick = () => tutorial(g.jogo);
      const ds = corpo.querySelector(".pr-desistir"); if (ds) ds.onclick = () => dobro(ds, "🏳️ Sair? Você fica sem os pontos. Toque de novo", () => T.enviar("sai", { dados: { o: "mesa" } }));
      if (!g.fim && fimVistoG.abriu !== g.id) { fimVistoG.abriu = g.id; sobre.innerHTML = ""; tutAberto = null; if (c.tutorial === "auto" && !tutVisto(g.jogo)) tutorial(g.jogo); }
      if (g.fim && !fimVistoG[g.id]) mostrarFimG(g);
    }
    function mostrarFimG(g) {
      fimVistoG[g.id] = 1; const f = g.fim, G = GRP[g.jogo], nome = id => g.ns[g.js.indexOf(id)] || "", meus = (f.pts || {})[eu] || 0, ven = f.ven || [], nomes = ven.map(nome).map(esc).reduce((t, n, k, l) => !k ? n : t + (k === l.length - 1 ? " e " : ", ") + n, ""), coopG = G.coop && !["encerrada", "largada"].includes(f.mot) && !(g.fora || {})[eu];
      const tit = f.mot === "encerrada" ? ["⏹️", "O professor encerrou esta sala."] : f.mot === "largada" ? ["🏁", "A aula vai começar!"] : (g.fora || {})[eu] ? ["🏳️", "Você saiu da partida"]
        : coopG ? (G.titulos || [["💪", "DESTA VEZ NÃO DEU, MAS VOCÊS JOGARAM ATÉ O FIM!"], ["👍", "MISSÃO CUMPRIDA EM PARTE!"], ["🏆", "MISSÃO CUMPRIDA, TURMA!"]])[g.nivel || 0]
        : ven.includes(eu) ? (ven.length > 1 ? ["🤝", "EMPATE NA FRENTE!"] : ["🏆", "VOCÊ VENCEU!"]) : ["💪", `Desta vez, ${nomes} ${ven.length > 1 ? "venceram" : "venceu"}!`];
      const sub = G.subFim && G.subFim(g, nome, eu, esc) || (f.mot === "saiu" || f.mot === "ausente" || f.mot === "desistiu" ? "Os outros colegas saíram da sala." : "");
      sobre.innerHTML = `<div class="pr-veu"></div><div class="pr-fim" role="dialog" aria-label="Fim da partida"><p class="pr-fim-ic">${tit[0]}</p><h2>${tit[1]}</h2>${sub ? `<p class="pr-fim-sub">${sub}</p>` : ""}
        ${meus ? `<p class="pr-pts">⭐ +${meus}</p>` : (J.PONTOS[cfg().pts] || [0])[0] ? `<p class="pr-fim-sub">Sem pontos desta vez.</p>` : ""}
        <div class="pr-sabia"><span>💡</span><p><b>Você sabia?</b> ${G.sabia}</p></div>
        <div class="pr-fim-bts">${["encerrada", "largada"].includes(f.mot) ? "" : `<button type="button" class="btn gm-denovo">🎮 Jogar de novo</button>`}<button type="button" class="btn btn-sec pr-outra">🎮 Outra sala</button></div></div>`;
      const tm = !!G.mesa.turma, voltar = () => { sobre.innerHTML = ""; grupoVisto = null; aba = tm ? "coreto" : "grande"; pintar(); };
      const dn = sobre.querySelector(".gm-denovo"); if (dn) { if (tm) dn.textContent = "🎉 Jogar de novo"; dn.onclick = () => { if (tm) escC = g.jogo; else escG = g.jogo; voltar(); if (aberta()) T.enviar("fila", { jogo: g.jogo }); }; }
      sobre.querySelector(".pr-outra").onclick = voltar;
    }
    /* ---------------- 🎪 Coreto (a turma toda, 10/12/2026) ---------------- */
    function pintarCoreto() {
      const c = cfg(), ok = aberta(), gs = (st.praca && st.praca.gsala) || {}, gse = (st.praca && st.praca.gsalaEm) || {}, lista = CORETO.filter(x => c.jogos[x.id] !== false), q = quem();
      if (!escC || !lista.find(x => x.id === escC)) escC = (lista.find(x => (gs[x.id] || []).length) || lista[0] || {}).id || null;
      const md = escC && mesaDef(escC), sent = (escC && gs[escC]) || [], euSent = sent.includes(eu), [pv, pe, pf] = J.PONTOS[c.pts] || J.PONTOS["532"], G = md && GRP[md.id];
      const pessoa = id => q.find(x => x.id === id) || { n: "colega" }, ativas = Object.values(st.grupos || {}).filter(g => !g.fim && GRP[g.jogo] && GRP[g.jogo].mesa.turma);
      const resta = escC && gse[escC] && sent.length >= (md || {}).min ? Math.max(0, Math.ceil(((c.crConta || 30) * 1000 - (P.relogio.agora() - gse[escC])) / 1000)) : null;
      const fechada = !ok ? `<div class="pr-fechada">🎉 <b>O evento está fechado agora.</b> Ele abre na hora da aula, quando o professor libera.</div>` : "";
      corpo.innerHTML = cabAbas() + `<div class="pr-mesinhas pr-grande pr-coreto"><div class="pr-esq">${fechada}
        <div class="pr-grade">${lista.map(x => { const n = (gs[x.id] || []).length, jog = ativas.filter(g => g.jogo === x.id).length;
          return `<button type="button" class="pr-mesa${escC === x.id ? " on" : ""}" data-c="${x.id}"><span class="pr-tampo"><span class="pr-mic">${x.icTx || x.ic}</span><b>${esc(x.nome)}</b>
            <span class="pr-tags"><i class="pr-selo lar">${x.dur}</i><i class="pr-selo azul">👥 a turma toda</i>${GRP[x.id].coop ? `<i class="pr-selo verde">🤝 juntos</i>` : ""}</span></span><span class="pr-lug">${jog ? `<i class="ocup">🎉 jogando agora</i>` : ""}<i class="vago">${n ? `🙋 ${n} na sala` : "🟢 sala vazia"}</i></span></button>`; }).join("")}</div>
        ${md ? `<div class="pr-escolha pr-sheet" data-j="${md.id}"><span class="pr-mic" aria-hidden="true">${md.icTx || md.ic}</span>
          <div class="ps-tx"><h3>${euSent ? "Você está na sala!" : esc(md.nome)}</h3>
            <p class="ps-sub">${euSent ? (sent.length < md.min ? `Falta <b>${md.min - sent.length} colega</b> para o relógio começar.` : `<b>${sent.length} colegas</b> já entraram. Começa quando o relógio chegar a zero.`) : `A turma toda joga junto. Toque em <b>🎉 Entrar</b>: com ${md.min} ou mais na sala, o relógio começa.`}</p>
            <p class="pr-regras">${pv ? (G && G.coop ? `🤝 todos do mesmo lado · 🏆 ${G.meta} <b>+${pv}</b> para todos` : `🏆 quem fizer mais ⭐ <b>+${pv}</b> · 💪 jogou até o fim <b>+${pf}</b>`) : "🎈 Hoje é <b>só por diversão</b>."}</p>
            <details class="pr-mais"><summary>ℹ️ Mais regras</summary>Quando tiver ${md.min} ou mais na sala, começa a contagem de ${c.crConta || 30} segundos: quem entrar até o fim joga. Quem está na sala também pode tocar em ▶️ Começar agora.${pv ? (G && G.coop ? ` 👍 Em parte: <b>+${pe}</b>.` : ` 🤝 Empate no 1º lugar: <b>+${pe}</b> para cada.`) + " Quem sai no meio: 0." : ""}</details>
            <button type="button" class="pr-link pr-como" data-como="${md.id}">❓ Como joga</button></div>
          <div class="cr-sala">${sent.length ? sent.map(id => `<span class="cr-sala-p${id === eu ? " eu" : ""}"><span class="pr-av">${avSvg(pessoa(id).av, 40)}</span><small>${esc(id === eu ? "você" : pessoa(id).n)}</small></span>`).join("") : `<p class="pr-vazio">Ninguém na sala ainda. Seja o primeiro!</p>`}</div>
          ${resta != null ? `<p class="cr-conta" aria-live="polite"><span class="ps-cn">Começa em</span> <b class="cr-conta-n">${resta}</b> <span class="ps-cn">s</span></p>` : ""}
          <div class="pr-bts">${euSent ? `<button type="button" class="btn btn-ok gm-comeca" ${sent.length >= md.min ? "" : "disabled"}>▶️ Começar agora (${sent.length})</button><button type="button" class="btn btn-sec pr-levantar">✕ Sair da sala</button>`
            : `<button type="button" class="btn btn-ok gm-sentar" ${ok ? "" : "disabled"}>🎉 Entrar</button>`}</div></div>` : `<p class="pr-vazio">Nenhum jogo do evento aberto hoje.</p>`}</div>
        <div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed" aria-live="polite"></div></div></div>`;
      ligarAbas(); repintarFeed();
      corpo.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { escC = b.dataset.c; pintar(); if (cfg().tutorial === "auto" && !tutVisto(escC)) tutorial(escC); });
      const cm = corpo.querySelector(".pr-como"); if (cm) cm.onclick = () => tutorial(cm.dataset.como);
      const sn = corpo.querySelector(".gm-sentar"); if (sn) sn.onclick = () => { if (!aberta()) return; T.enviar("fila", { jogo: escC }); sn.disabled = true; sn.textContent = "⏳ Entrando…"; };
      const co = corpo.querySelector(".gm-comeca"); if (co) co.onclick = () => { T.enviar("comeca", { jogo: escC }); co.disabled = true; co.textContent = "⏳ Começando…"; };
      const lv = corpo.querySelector(".pr-levantar"); if (lv) lv.onclick = () => { T.enviar("sai", { dados: { o: "fila" } }); lv.disabled = true; };
    }
    function pintarEmBreve() {
      const g = aba === "grande";
      corpo.innerHTML = cabAbas() + `<div class="pr-breve"><p class="pr-breve-ic">${g ? "🛡️" : "🎉"}</p><h3>${g ? "O squad está sendo montado!" : "O evento está sendo montado!"}</h3>
        <p>${g ? "Aqui vão ficar os jogos de 2 a 4 colegas, como o <b>dominó</b> e o <b>ludo</b>." : "Aqui vão ficar os jogos da <b>turma toda</b>, como o quiz da turma, a forca e o torneio."} Eles chegam na próxima atualização do servidor.</p>
        <p>Enquanto isso, jogue no <button type="button" class="pr-link" data-aba="mesinhas">👥 Duo</button> ou no <button type="button" class="pr-link" data-aba="banco">👤 Solo</button>.</p></div>`;
      ligarAbas();
    }
    function pintarMesinhas() {
      const c = cfg(), ok = aberta(), q = quem(), esp = (st.praca && st.praca.espera) || {}, mesas = Object.values(st.partidas || {}).filter(m => !m.fim);
      const lista = MESAS.filter(x => c.jogos[x.id] && (filtro === "todos" || x.tipo.includes(filtro)));
      if (escolhida && !lista.find(x => x.id === escolhida)) escolhida = lista[0] ? lista[0].id : null;
      const md = escolhida && mesaDef(escolhida), eS = escolhida ? esp[escolhida] : null, nomeQ = id => ((q.find(x => x.id === id) || {}).n || "colega");
      const colegas = q.filter(x => x.id !== eu && !ctx.ids.includes(x.id)).map(x => { const at = ativaDe(x.id), ee = esperaDe(x.id), s = at ? "jog" : x.st === "dnd" ? "dnd" : ee ? "esp" : "livre";
        return Object.assign({}, x, { s, txt: at ? `🎮 ${(mesaDef(at.jogo) || {}).nome || "sala"}` : ee ? `⏳ esperando` : corSt[s][1] }); });
      if (alvo && !colegas.find(x => x.id === alvo && x.s === "livre")) alvo = null;
      const fechada = !ok ? `<div class="pr-fechada">${!servidorOn() ? "🎮 <b>As salas estão fechadas agora.</b> Elas abrem na hora da aula, quando o professor libera. Enquanto isso, o 👤 Solo está aberto para você jogar sozinho." : !st.liga ? "⏸️ <b>O professor pausou os jogos com os colegas por um momento.</b> Enquanto isso, o 👤 Solo está aberto." : !c.liga ? "🎮 <b>Hoje as salas não vão abrir.</b> O 👤 Solo está aberto para você jogar sozinho." : ctx.onde === "jogos" ? "🎮 <b>Hoje as salas abrem só na sala de espera</b>, antes da aula começar." : "🎮 <b>Hoje as salas abrem só para quem terminar o Básico</b> da missão. Capriche!"}</div>` : "";
      corpo.innerHTML = cabAbas() + `<div class="pr-mesinhas">
        <div class="pr-esq">
          
          ${fechada}
          <div class="pr-grade">${lista.map(x => { const jog = mesas.filter(m => m.jogo === x.id).length, quemE = esp[x.id];
            return `<button type="button" class="pr-mesa${escolhida === x.id ? " on" : ""}" data-m="${x.id}"><span class="pr-tampo"><span class="pr-mic">${x.ic}</span><b>${esc(x.nome)}</b>
              <span class="pr-tags"><i class="pr-selo ${x.tipo.includes("rapido") ? "azul" : "lar"}">${x.dur}</i><i class="pr-selo ${x.coop ? "verde" : "roxo"}">${x.coop ? "🤝 juntos" : "⚔️ " + (x.id === "ppt" ? "melhor de " + (c.ppt === 5 ? 5 : 3) : "contra")}</i></span></span>
              <span class="pr-lug">${jog ? `<i class="ocup">🎮 ${jog} jogando</i>` : ""}${quemE && quemE !== eu ? `<i class="vago">⏳ ${esc(nomeQ(quemE))} esperando</i>` : quemE === eu ? `<i class="vago">⏳ você está esperando</i>` : `<i class="vago">🟢 lugar vago</i>`}</span></button>`; }).join("") || `<p class="pr-vazio">${filtro === "juntos" ? "🤝 Os jogos de fazer <b>juntos</b> (cooperativos) estão fechados agora." : "Nenhuma sala desse tipo aberta hoje."}</p>`}</div>
          ${md ? `<div class="pr-escolha pr-sheet" data-j="${md.id}"><span class="pr-mic" aria-hidden="true">${md.ic}</span>
            <div class="ps-tx"><h3>${eS === eu ? "Você está na sala!" : esc(md.nome)}</h3>
              <p class="ps-sub">${eS === eu ? `Falta <b>1 colega</b>. Assim que alguém entrar, <b>o jogo começa sozinho</b>.` : eS ? `<b>${esc(nomeQ(eS))}</b> está esperando um parceiro. Toque em <b>🎮 Jogar com ${esc(nomeQ(eS))}</b>!` : `Toque em <b>🎮 Entrar</b> e espere um colega, ou chame alguém da lista.`}</p>
              <p class="pr-regras">${md.coop ? pontosCoop(md.id) : pontosTx()}</p>
              <details class="pr-mais"><summary>ℹ️ Mais regras</summary>${c.dupla === "metade" && (J.PONTOS[c.pts] || [1])[0] ? `🔁 Com o <b>mesmo colega</b>, os pontos valem inteiros nas ${J.limPraca(cfg()).pares} primeiras partidas; depois, a metade. Varie de parceiro!<br>` : ""}${md.tutTempo || `⏱️ Você tem <b>${c.tempo} segundos</b> na sua vez; se o tempo acabar, você perde a vez.`}</details>
              <button type="button" class="pr-link pr-como" data-como="${md.id}">❓ Como joga</button></div>
            <div class="ps-lug">${[eS || null, null].map(id => id ? `<span class="ps-l ok"><span class="pr-av">${avSvg((q.find(x => x.id === id) || {}).av, 46)}</span><small>${esc(id === eu ? "você" : nomeQ(id))}</small></span>` : `<span class="ps-l"><span class="ps-e">${eS ? "⏳" : "👤"}</span><small>${eS ? "esperando…" : "lugar vago"}</small></span>`).join("")}</div>
            <div class="pr-bts">${aguardo ? `<p class="pr-aguardo">📨 Esperando ${esc(aguardo.n)} responder…</p>` : ""}
              ${eS && eS !== eu ? `<button type="button" class="btn btn-ok pr-sentar" ${ok ? "" : "disabled"}>🎮 Jogar com ${esc(nomeQ(eS))}</button>` : eS === eu ? `<button type="button" class="btn btn-sec pr-levantar">✕ Sair da sala</button>` : `<button type="button" class="btn btn-ok pr-sentar" ${ok ? "" : "disabled"}>🎮 Entrar</button>`}
              ${eS === eu ? "" : `<button type="button" class="btn pr-chamar" ${ok && alvo && !aguardo ? "" : "disabled"}>📨 ${alvo ? "Chamar " + esc((colegas.find(x => x.id === alvo) || {}).n || "") : "Chamar um colega"}</button>
              ${alvo ? "" : `<p class="pr-dica">📨 Para chamar: toque no <b>nome de um colega</b> ao lado.</p>`}`}</div></div>` : ""}
        </div>
        <aside class="pr-col"><span class="pr-selo roxo">Colegas no servidor · ${colegas.length}</span>
          <div class="pr-lista">${colegas.length ? colegas.map(x => `<button type="button" class="pr-cl${alvo === x.id ? " sel" : ""}" data-c="${esc(x.id)}" ${x.s === "livre" ? "" : "disabled"}><span class="pr-av">${avSvg(x.av, 46)}</span><b>${esc(x.n)}</b><span class="pr-st ${corSt[x.s][0]}">${esc(x.txt)}</span></button>`).join("") : `<p class="pr-vazio">Ninguém mais no servidor ainda. Chame os colegas! 😉</p>`}</div>
          ${c.surpresa !== false ? `<button type="button" class="btn pr-surpresa" ${ok && !aguardo && colegas.some(x => x.s === "livre") ? "" : "disabled"} title="O portal sorteia um colega livre (de preferência um com quem você ainda não jogou hoje) e um jogo de fazer juntos">🎁 Parceiro surpresa <small>+1 ⭐ extra para cada um</small></button>` : ""}
          <button type="button" class="pr-dnd${dnd ? " on" : ""}">${dnd ? "🔔 Quero receber convites de novo" : "🔕 Não quero convites agora"}</button></aside>
        <div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed" aria-live="polite"></div></div></div>`;
      ligarAbas(); repintarFeed();
      corpo.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filtro = b.dataset.f; pintar(); });
      corpo.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { escolhida = b.dataset.m; pintar(); if (cfg().tutorial === "auto" && !tutVisto(escolhida)) tutorial(escolhida); });
      corpo.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { alvo = alvo === b.dataset.c ? null : b.dataset.c; pintar(); });
      const cm = corpo.querySelector(".pr-como"); if (cm) cm.onclick = () => tutorial(cm.dataset.como);
      const sn = corpo.querySelector(".pr-sentar"); if (sn) sn.onclick = () => { if (!aberta()) return; T.enviar("fila", { jogo: escolhida }); sn.disabled = true; sn.textContent = "⏳ Entrando…"; };
      const lv = corpo.querySelector(".pr-levantar"); if (lv) lv.onclick = () => { T.enviar("sai", { dados: { o: "fila" } }); lv.disabled = true; };
      const ch = corpo.querySelector(".pr-chamar"); if (ch) ch.onclick = () => { const c = colegas.find(x => x.id === alvo); if (!c || !aberta()) return;
        T.enviar("convite", { para: c.id, jogo: escolhida }); aguardo = { id: c.id, n: c.n, jogo: escolhida };
        feed(`📨 Você chamou <b>${esc(c.n)}</b> para a sala ${esc(mesaDef(escolhida).da)}. Esperando a resposta…`);
        // 📡 P21 (04/12/2026): quem leva o convite é o painel do professor (o "servidor"); se ele parou de responder há mais de 1 min,
        //    o convite não chega — avisa logo, em vez de deixar "Esperando…" sem explicação
        const semServ = () => P.relogio.agora() - ((st.praca && st.praca.vivoEm) || 0) > 65000;
        const msgServ = `📡 O convite não chegou até <b>${esc(c.n)}</b>: os jogos com os colegas estão parados no computador do professor agora. Avise o professor e tente de novo. <small>(Professor: deixe o painel aberto na aba 🎤 Aula.)</small>`;
        if (semServ()) setTimeout(() => { if (aguardo && aguardo.id === c.id) { aguardo = null; feed(msgServ); pintar(); } }, 8000);
        setTimeout(() => { if (aguardo && aguardo.id === c.id) { aguardo = null; feed(semServ() ? msgServ : `⏳ <b>${esc(c.n)}</b> não respondeu a tempo. Tente outro colega!`); pintar(); } }, J.limPraca(cfg()).conv + 2000); alvo = null; pintar(); };
      // 🎁 parceiro surpresa (10/12/2026): sorteia um colega livre (de preferência um com quem ainda não jogou hoje) e um jogo de fazer juntos
      const su = corpo.querySelector(".pr-surpresa"); if (su) su.onclick = () => { if (!aberta() || aguardo) return; const pares = ((st.praca || {})._p || {}).pares || {}, livres = colegas.filter(x => x.s === "livre");
        const novos = livres.filter(x => !pares[[eu, x.id].sort().join("+")]), lc = novos.length ? novos : livres; if (!lc.length) return;
        const jogos = MESAS.filter(x => c.jogos[x.id] && x.coop), jl = jogos.length ? jogos : MESAS.filter(x => c.jogos[x.id]); if (!jl.length) return;
        const cl = lc[Math.floor(Math.random() * lc.length)], jg = jl[Math.floor(Math.random() * jl.length)];
        T.enviar("convite", { para: cl.id, jogo: jg.id, dados: { sur: 1 } }); aguardo = { id: cl.id, n: cl.n, jogo: jg.id };
        feed(`🎁 <b>Parceiro surpresa:</b> o sorteio escolheu <b>${esc(cl.n)}</b> para a sala ${esc(jg.da)}${novos.length ? "" : " (você já jogou com todos os colegas livres hoje, então este não vale o +1 extra)"}. Esperando a resposta…`);
        setTimeout(() => { if (aguardo && aguardo.id === cl.id) { aguardo = null; feed(`⏳ <b>${esc(cl.n)}</b> não respondeu a tempo. Sorteie de novo!`); pintar(); } }, J.limPraca(cfg()).conv + 2000); alvo = null; pintar(); };
      const dd = corpo.querySelector(".pr-dnd"); dd.onclick = () => { dnd = !dnd; presenca(); P.toast && P.toast(dnd ? "🔕 Ninguém vai chamar você agora. Você ainda pode chamar e entrar nas salas." : "🔔 Os colegas podem chamar você de novo."); pintar(); };
    }

    /* ---------------- 🪑 a mesa (partida) ---------------- */
    function pintarMesa(m) {
      const md = mesaDef(m.jogo), eA = m.a === eu, outro = eA ? m.b : m.a, nOutro = eA ? m.nb : m.na, c = cfg();
      const av = id => ((quem().find(x => x.id === id) || {}).av) || null, cor = id => id === m.a ? "a" : "b";
      const falta = m.prazo ? Math.max(0, Math.ceil((m.prazo - P.relogio.agora()) / 1000)) : 0;
      const G = MJ[m.jogo], uu = G && { eu, outro, nOutro, esc, mem: memo[m.id] = memo[m.id] || {}, enviar: mv => T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: mv } }), repintar: () => { if (vivo && corpo.querySelector(".pr-partida")) pintar(); } };
      const minhaVez = m.vez === eu || (m.jogo === "ppt" && !(m.feito || {})[eu]) || !!(G && G.minha && G.minha(m, eu));
      let faixa = "", tab = G ? G.tela(m, uu) : "";
      if (!m.fim) {
        const toda = G && G.faixaToda && G.faixaToda(m, eu, esc(nOutro));
        if (toda) faixa = `${toda} <span class="pr-tempo">⏱️ ${falta} s</span>`;
        else if (m.jogo === "ppt") faixa = m.feito && m.feito[eu] ? `⏳ Você já escolheu. Esperando <b>${esc(nOutro)}</b> escolher… <span class="pr-tempo">⏱️ ${falta} s</span>` : `👉 <b>ESCOLHA!</b> Rodada ${m.rod} <span class="pr-tempo">⏱️ ${falta} s</span>`;
        else faixa = m.vez === eu ? `👉 <b>SUA VEZ!</b> ${G ? G.faixa(m, eu) : m.jogo === "lig4" ? "Clique numa coluna" : "Clique num quadradinho"} <span class="pr-tempo">⏱️ ${falta} s</span>` : `⏳ Vez de <b>${esc(nOutro)}</b>: está pensando na jogada… <span class="pr-tempo">⏱️ ${falta} s</span>`;
      }
      const pulou = m.pulou && !m.fim ? `<p class="pr-pulou">⏭ ${m.pulou === eu ? "Você perdeu a vez" : esc(nOutro) + " perdeu a vez"} (o tempo acabou).</p>` : "";
      const lado = (id, n, k) => `<div class="pr-lado ${k}"><div class="pr-ped"><span class="pr-av-g">${avSvg(av(id), 150, true)}</span><i class="pr-base"></i></div><div class="pr-nm ${cor(id)}">${G ? (G.marca ? G.marca(cor(id)) : "") : m.jogo === "lig4" ? (cor(id) === "a" ? "🔴 " : "🟡 ") : m.jogo === "velha" ? (cor(id) === "a" ? "❌ " : "⭕ ") : ""}${esc(n)}${id === eu ? " (você)" : ""}</div>
        <div class="pr-vit">${G ? G.info(m, id) : m.jogo === "ppt" ? `Rodadas: <b>${(m.placar || {})[id] || 0}</b> de ${m.alvo}` : `Vitórias hoje: <b>${((st.praca || {}).vit || {})[id] || 0}</b>`}</div></div>`;
      if (G) { /* já desenhado pelo próprio jogo */ }
      else if (m.jogo === "velha") tab = `<div class="pr-velha">${m.tab.map((v, i) => `<button type="button" class="pr-cel${v ? " v" + v : ""}${(m.linha || []).includes(i) ? " linha" : ""}${m.ult === i ? " ult" : ""}" data-i="${i}" ${!m.fim && m.vez === eu && !v ? "" : "disabled"} aria-label="casa ${i + 1}">${v === 1 ? "X" : v === 2 ? "O" : ""}</button>`).join("")}</div>`;
      else if (m.jogo === "lig4") tab = `<div class="pr-lig4${!m.fim && m.vez === eu ? " minha" : ""}">${[0, 1, 2, 3, 4, 5, 6].map(cn => `<button type="button" class="pr-col4" data-c="${cn}" ${!m.fim && m.vez === eu && !m.tab[cn] ? "" : "disabled"} aria-label="coluna ${cn + 1}">${[0, 1, 2, 3, 4, 5].map(r => { const i = r * 7 + cn, v = m.tab[i]; return `<i class="${v ? "f" + v : ""}${(m.linha || []).includes(i) ? " linha" : ""}${m.ult === i ? " ult" : ""}"></i>`; }).join("")}</button>`).join("")}</div>`;
      else { const u = m.ultRod; tab = `<div class="pr-ppt">${u ? `<p class="pr-ppt-ult">Rodada ${u.rod}: você ${u[eu] ? PPT[u[eu]] : "⏱️ (não escolheu)"} × ${u[outro] ? PPT[u[outro]] : "⏱️ (não escolheu)"} ${esc(nOutro)} → ${u.ganha === eu ? "<b>ponto seu!</b> 🎉" : u.ganha ? `ponto de ${esc(nOutro)}` : "empate na rodada"}</p>` : ""}
        <div class="pr-ppt-bts">${Object.keys(PPT).map(k => `<button type="button" class="pr-ppt-b" data-e="${k}" ${!m.fim && !(m.feito || {})[eu] ? "" : "disabled"}><span>${PPT[k]}</span>${PPT_N[k]}</button>`).join("")}</div>
        <p class="pr-ppt-seg">🤫 ${(m.feito || {})[outro] ? esc(nOutro) + " já escolheu (em segredo)." : esc(nOutro) + " ainda não escolheu."}</p></div>`; }
      corpo.innerHTML = `<div class="pr-partida j-${m.jogo}${G && G.coop ? " coop" : ""}">
        <div class="pr-mtopo"><b>${md.ic} Sala ${esc(md.da)}</b><span class="pr-mtopo-n">${esc(m.na)} ${G && G.coop ? "🤝" : "×"} ${esc(m.nb)}</span><button type="button" class="btn btn-sec btn-peq pr-como2">❓ Como joga</button>${m.fim ? "" : `<button type="button" class="btn btn-sec btn-peq pr-desistir">🏳️ Desistir</button>`}</div>
        ${m.fim ? "" : `<p class="pr-faixa${minhaVez ? " minha" : ""}">${faixa}</p>`}${pulou}
        ${G && !G.coop ? `<p class="pr-cel-info">${esc(eA ? m.na : m.nb)} (você): ${G.info(m, eu)} · ${esc(nOutro)}: ${G.info(m, outro)}</p>` : ""}<div class="pr-arena">${lado(eu, eA ? m.na : m.nb, "esq")}<div class="pr-tab-mesa">${tab}</div>${lado(outro, nOutro, "dir")}</div>
        <div class="pr-figs"><span>Figurinhas:</span>${J.FIGS.map(f => `<button type="button" class="pr-fig" data-fig="${f}">${f}</button>`).join("")}</div></div>`;
      corpo.querySelectorAll(".pr-cel[data-i]").forEach(b => b.onclick = () => { b.disabled = true; T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: +b.dataset.i } }); b.classList.add("enviando"); });
      corpo.querySelectorAll(".pr-col4").forEach(b => b.onclick = () => { corpo.querySelectorAll(".pr-col4").forEach(x => x.disabled = true); T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: +b.dataset.c } }); b.classList.add("enviando"); });
      corpo.querySelectorAll(".pr-ppt-b").forEach(b => b.onclick = () => { corpo.querySelectorAll(".pr-ppt-b").forEach(x => x.disabled = true); b.classList.add("escolhida"); T.enviar("jogada", { jogo: "ppt", dados: { pid: m.id, m: b.dataset.e } }); });
      if (G) { corpo.querySelectorAll(".pr-tab-mesa [data-mv]").forEach(b => b.onclick = () => { corpo.querySelectorAll(".pr-tab-mesa [data-mv]").forEach(x => { x.disabled = true; }); b.classList.add("enviando"); uu.enviar(+b.dataset.mv); }); if (G.ligar && !m.fim) G.ligar(corpo, m, uu); }
      let ultFig = 0; corpo.querySelectorAll(".pr-fig").forEach(b => b.onclick = () => { if (Date.now() - ultFig < J.limLobby(st.lobby).fig) { b.classList.add("espera"); setTimeout(() => b.classList.remove("espera"), 400); return; } ultFig = Date.now(); T.enviar("fig", { fig: b.dataset.fig, para: outro }); balao("esq", b.dataset.fig); });
      corpo.querySelector(".pr-como2").onclick = () => tutorial(m.jogo);
      const ds = corpo.querySelector(".pr-desistir"); if (ds) ds.onclick = () => dobro(ds, G && G.coop ? "🏳️ Tem certeza? A partida acaba para os dois. Toque de novo" : "🏳️ Tem certeza? O colega vence. Toque de novo", () => T.enviar("sai", { dados: { o: "mesa" } }));
      // mesa nova: limpa o resultado da anterior ANTES do tutorial (08/12/2026: limpar depois apagava o tutorial de quem foi chamado e travava o ❓ Como joga)
      if (!m.fim && mesaVista !== m.id) { mesaVista = m.id; sobre.innerHTML = ""; tutAberto = null; if (c.tutorial === "auto" && !tutVisto(m.jogo)) tutorial(m.jogo); }
      if (m.fim && !fimVisto[m.id]) mostrarFim(m);
    }
    function balao(lado, txt) { const l = corpo.querySelector(".pr-lado." + lado + " .pr-ped"); if (!l) return; const b = document.createElement("span"); b.className = "pr-balao"; b.textContent = txt; l.appendChild(b); setTimeout(() => b.remove(), 2200); }
    function mostrarFim(m) {
      fimVisto[m.id] = 1; const f = m.fim, eA = m.a === eu, nOutro = eA ? m.nb : m.na, meus = (f.pts || {})[eu] || 0, ganhei = f.venc === eu, md = mesaDef(m.jogo);
      const G = MJ[m.jogo], coop = !!(G && G.coop && f.coop), cfim = coop && !["encerrada", "largada"].includes(f.mot);
      const titC = !cfim ? null : f.fica ? (f.fica === eu ? ["💪", "A partida acabou antes da hora"] : ["🏳️", "Você saiu da partida"]) : f.nivel === 2 ? ["🏆", "MISSÃO CUMPRIDA, DUPLA!"] : f.nivel === 1 ? ["👍", "BOA, DUPLA! Chegaram à metade!"] : ["💪", "Valeu o esforço, dupla!"];
      const subC = !cfim ? null : f.fica ? (f.mot === "ausente" ? (f.fica === eu ? `${esc(nOutro)} perdeu a vez ${J.limPraca(cfg()).aus} vezes seguidas e saiu da sala.` : `Você perdeu a vez ${J.limPraca(cfg()).aus} vezes seguidas e saiu da sala.`) : f.mot === "desistiu" ? (f.fica === eu ? `${esc(nOutro)} desistiu da partida.` : "Você desistiu da partida.") : (f.fica === eu ? `${esc(nOutro)} saiu do servidor.` : "Você saiu do servidor no meio da partida."))
        : G.sub(m, eu) + (f.nivel === 2 ? "" : ` A missão: <b>${G.meta}</b>.`);
      const tit = titC ? titC : f.mot === "encerrada" ? ["⏹️", "O professor encerrou esta sala."] : f.mot === "atraso" && !f.venc ? ["⏱️", "O tempo acabou!"] : f.mot === "largada" ? ["🏁", "A aula vai começar!"] : !f.venc ? ["🤝", "EMPATE!"] : ganhei ? ["🏆", "VOCÊ VENCEU!"] : ["💪", `Desta vez, ${esc(nOutro)} venceu!`];
      const sub = subC ? subC : MJ[m.jogo] && !["encerrada", "largada", "ausente", "desistiu", "saiu"].includes(f.mot) ? MJ[m.jogo].sub(m, eu, ganhei) : f.mot === "linha" ? (ganhei ? (m.jogo === "lig4" ? "4 em linha!" : "3 em linha!") : "Na próxima, fique de olho nas linhas dele 😉") : f.mot === "placar" ? `Placar: ${(m.placar || {})[eu] || 0} × ${(m.placar || {})[eA ? m.b : m.a] || 0}`
        : f.mot === "ausente" ? (ganhei ? `${esc(nOutro)} perdeu a vez ${J.limPraca(cfg()).aus} vezes seguidas e saiu da sala.` : `Você perdeu a vez ${J.limPraca(cfg()).aus} vezes seguidas e saiu da sala.`) : f.mot === "desistiu" ? (ganhei ? `${esc(nOutro)} desistiu da partida.` : "Você desistiu da partida.")
        : f.mot === "saiu" ? (ganhei ? `${esc(nOutro)} saiu do servidor.` : "Você saiu do servidor no meio da partida.") : f.mot === "empate" ? "O tabuleiro encheu e ninguém fez linha." : "";
      const k = Object.keys(SABIA), sj = SABIA[m.jogo] || (MJ[m.jogo] || {}).sabia, sab = sj && Math.random() < .5 ? sj : SABIA.rede;
      sobre.innerHTML = `<div class="pr-veu"></div><div class="pr-fim${coop && f.nivel === 2 ? " missao" : ""}" role="dialog" aria-label="Fim da partida"><p class="pr-fim-ic">${tit[0]}</p><h2>${tit[1]}</h2>${sub ? `<p class="pr-fim-sub">${sub}</p>` : ""}
        ${meus ? `<p class="pr-pts">⭐ +${meus}${coop && !f.fica ? " <small>para cada um</small>" : ""}</p>${f.sur ? `<p class="pr-fim-sub">🎁 Já conta o <b>+1 ⭐ do parceiro surpresa</b>: valeu por jogar com alguém novo!</p>` : ""}` : (J.PONTOS[cfg().pts] || [0])[0] ? `<p class="pr-fim-sub">Sem pontos desta vez.</p>` : ""}
        ${f.meia ? `<p class="pr-aviso">🔁 Esta partida valeu <b>metade dos pontos</b>, porque vocês já jogaram ${J.limPraca(cfg()).pares} juntos. Chame outro colega para valer pontos cheios!</p>` : f.avisoMeia ? `<p class="pr-aviso">🔁 Vocês já jogaram <b>${J.limPraca(cfg()).pares} partidas juntos</b> hoje. A partir da próxima, os pontos valem <b>a metade</b>. Chame outro colega para valer pontos cheios!</p>` : ""}
        <div class="pr-sabia"><span>💡</span><p><b>Você sabia?</b> ${sab}</p></div>
        <div class="pr-fim-bts">${["encerrada", "largada"].includes(f.mot) ? "" : `<button type="button" class="btn pr-rev">🔁 Revanche <small>(${esc(nOutro)} também precisa tocar)</small></button>`}<button type="button" class="btn btn-sec pr-outra">🎮 Outra sala</button><button type="button" class="btn btn-sec pr-outro">👥 Outro colega</button></div></div>`;
      void k;
      const voltar = () => { sobre.innerHTML = ""; mesaVista = null; aba = "mesinhas"; pintar(); };
      const rv = sobre.querySelector(".pr-rev"); if (rv) rv.onclick = () => { T.enviar("revanche", { jogo: m.jogo, dados: { pid: m.id } }); rv.disabled = true; rv.innerHTML = `⏳ Esperando ${esc(nOutro)} topar a revanche…`; };
      sobre.querySelector(".pr-outra").onclick = voltar;
      sobre.querySelector(".pr-outro").onclick = () => { escolhida = m.jogo; voltar(); };
    }
    /* ❓ tutorial com o guia 🤖 Byte (Etapa 5 do lobby, 10/12/2026): o Byte desenhado (o mesmo do 🤖 Byte: a Aventura, js/pixel-byte.js)
       apresenta os passos um por vez e aponta para o passo da vez; ⏭ Pular sempre à mão. Controle `tutGuia` na gaveta 🎲:
       "passo" ⭐ (um passo por vez) · "juntos" (todos de uma vez, com o Byte) · "sem" (só os passos, sem o guia). */
    function byteGuia() { const pb = P.pixelByte; if (!pb) return `<span class="pr-guia-emo" aria-hidden="true">🤖</span>`;
      return `<span class="pr-guia-byte" aria-hidden="true"><span class="pr-guia-f1">${pb.svg("byte", 5)}</span><span class="pr-guia-f2">${pb.svg("byte2", 5)}</span></span>`; }
    function tutorial(j) {
      const md = mesaDef(j); if (!md || tutAberto) return; tutAberto = j; marcarTut(j);
      const c = cfg(), modo = ["passo", "juntos", "sem"].includes(c.tutGuia) ? c.tutGuia : "passo", n = md.como.length;
      const tempoTx = md.tutTempo ? md.tutTempo + ` Quem deixar o tempo acabar ${J.limPraca(c).aus} vezes seguidas sai da sala.` : `⏱️ Você tem <b>${c.tempo} segundos</b> na sua vez. Jogou antes? Passa na hora para o colega. Se o tempo acabar, você <b>perde a vez</b>; perdeu ${J.limPraca(c).aus} vezes seguidas, sai da sala.`;
      const ola = `Oi! Eu sou o <b>Byte</b>. São só ${n} passos.${c.tutorial === "auto" ? " <small>(Eu apareço sozinho só na 1ª vez; depois, fico no botão ❓ Como joga.)</small>" : ""}`;
      const div = document.createElement("div"); div.className = "pr-tut-wrap";
      div.innerHTML = `<div class="pr-veu"></div><div class="pr-tut pr-tut-${modo}" role="dialog" aria-label="Como joga"><div class="pr-tut-topo"><h2>❓ Como joga: ${esc(md.nome)}</h2><button type="button" class="btn btn-sec btn-peq pr-tut-x">✕ Fechar</button></div>
        ${modo === "sem" ? "" : `<div class="pr-guia">${byteGuia()}<p class="pr-guia-fala" aria-live="polite">${ola}</p></div>`}
        ${modo === "passo" ? `<p class="pr-tut-pontos" aria-hidden="true">${md.como.map((_, i) => `<i data-i="${i}"></i>`).join("")}</p>` : ""}
        <div class="pr-passos" style="--n:${n}">${md.como.map(([ic, tx], i) => `<div class="pr-passo" data-i="${i}"><b class="pr-passo-n">${i + 1}</b><span>${ic}</span><p>${tx}</p></div>`).join("")}</div>
        <p class="pr-tut-tempo">${tempoTx}</p>
        <div class="pr-tut-bts"><button type="button" class="btn btn-sec pr-tut-pula">⏭ Pular</button>${modo === "passo" ? `<button type="button" class="btn btn-sec pr-tut-ant">◀ Voltar</button><button type="button" class="btn btn-ok pr-tut-prox">Próximo ▶</button>` : ""}<button type="button" class="btn btn-ok pr-tut-ok">Entendi, bora jogar! ▶</button></div></div>`;
      sobre.appendChild(div);
      const fecha = () => { div.remove(); tutAberto = null; };
      div.querySelectorAll(".pr-tut-x, .pr-tut-pula, .pr-tut-ok").forEach(b => b.onclick = fecha); div.querySelector(".pr-veu").onclick = fecha;
      if (modo !== "passo") return;
      // 👣 um passo por vez: o passo da vez acende, os já vistos ficam, os próximos esperam escondidos; o Byte fala o número do passo
      let i = 0; const fala = div.querySelector(".pr-guia-fala"), ant = div.querySelector(".pr-tut-ant"), prox = div.querySelector(".pr-tut-prox"), ok = div.querySelector(".pr-tut-ok"), tempo = div.querySelector(".pr-tut-tempo");
      const mostra = () => {
        div.querySelectorAll(".pr-passo").forEach(el => { const k = +el.dataset.i; el.classList.toggle("vez", k === i); el.classList.toggle("visto", k < i); el.classList.toggle("depois", k > i); });
        div.querySelectorAll(".pr-tut-pontos i").forEach(el => el.classList.toggle("on", +el.dataset.i <= i));
        if (fala) fala.innerHTML = i === 0 ? ola : `<b>Passo ${i + 1} de ${n}.</b> ${i === n - 1 ? "É o último! Depois, é só jogar." : "Leu? Toque em <b>Próximo ▶</b>."}`;
        const ult = i === n - 1; ant.hidden = i === 0; prox.hidden = ult; ok.hidden = !ult; tempo.hidden = !ult;
        const vez = div.querySelector(".pr-passo.vez"); if (vez && vez.scrollIntoView) try { vez.scrollIntoView({ block: "nearest" }); } catch (e) {}
      };
      prox.onclick = () => { if (i < n - 1) { i++; mostra(); } }; ant.onclick = () => { if (i > 0) { i--; mostra(); } };
      mostra();
    }

    /* ---------------- mural e convites ---------------- */
    let linhas = [];
    function feed(html) { linhas.unshift({ html, em: Date.now() }); linhas = linhas.slice(0, 4); repintarFeed(); }
    function repintarFeed() { const f = corpo.querySelector(".pr-feed"); if (f) f.innerHTML = linhas.map(l => `<p>${l.html}</p>`).join("") || `<p class="pr-vazio">As novidades do servidor aparecem aqui.</p>`; }
    // várias pessoas sentando seguidas viram 1 linha só ("🪑 Ana, Davi e +2 sentaram nas mesas")
    function feedSentou(n1, n2) { const agora = Date.now();
      if (feedGrupo && agora - feedGrupo.em < 8000 && linhas[0] && linhas[0] === feedGrupo.l) { [n1, n2].forEach(n => { if (!feedGrupo.ns.includes(n)) feedGrupo.ns.push(n); }); feedGrupo.em = agora; const ns = feedGrupo.ns;
        feedGrupo.l.html = `🎮 <b>${ns.slice(0, 2).map(esc).join("</b>, <b>")}</b>${ns.length > 2 ? ` e <b>+${ns.length - 2}</b>` : ""} entraram nas salas`; repintarFeed(); return; }
      feed(`🎮 <b>${esc(n1)}</b> e <b>${esc(n2)}</b> entraram numa sala`); feedGrupo = { em: agora, ns: [n1, n2], l: linhas[0] }; }
    function evento(e, meu, velho) {
      const jogo = mesaDef(e.jogo), dd = e.dados || {};
      if (velho) { const pts = (dd.pts || {})[eu]; if (pts > 0 && ctx.ganhar && creditar(e.id)) ctx.ganhar(pts, corpo); return; }   // partida que acabou enquanto o PC recarregava
      if (e.ac === "convite" && e.para === eu && jogo) {
        if (ativaDe(eu)) return T.enviar("recusa", { para: e.de, jogo: e.jogo });
        mostrarConvite(e); return; }
      if (e.ac === "recusa" && e.para === eu && jogo) { if (aguardo && aguardo.id === e.de) aguardo = null; feed(`🙂 <b>${esc(e.nome || "O colega")}</b> não pode agora. Tente outro colega!`); pintar(); return; }
      if (e.ac === "ginicio") { if ((dd.js || []).includes(eu)) { aguardo = null; tirarConvite(); } else feed(`🛡️ <b>${esc(e.nome || "")}</b> começaram uma partida ${esc((jogo || {}).da || "")}`); return; }
      if (e.ac === "gfim") { const pts = (dd.pts || {})[eu]; if (pts > 0 && ctx.ganhar && creditar(e.id)) ctx.ganhar(pts, corpo.querySelector(".gm-jogs") || corpo); if (dd.res) feed(`🏆 ${esc(dd.res)}!`); return; }
      if (e.ac === "pinicio") { if (e.de === eu || e.para === eu) { aguardo = null; tirarConvite(); } else feedSentou(e.nome || "", dd.nb || ""); return; }
      if (e.ac === "pfim" && (e.de === eu || e.para === eu)) { const pts = (dd.pts || {})[eu]; if (pts > 0 && ctx.ganhar && creditar(e.id)) ctx.ganhar(pts, corpo.querySelector(".pr-lado.esq") || corpo); }
      if (e.ac === "pfim" && jogo && dd.coop) { if (dd.res) feed(`${dd.nivel === 2 ? "🏆" : "🤝"} <b>${esc(e.nome || "")}</b> e <b>${esc(dd.nb || "")}</b> ${esc(dd.res)}${dd.nivel === 2 ? "!" : ""}`); return; }   // 🤝 cooperativo: o time aparece junto
      if (e.ac === "pfim" && jogo && dd.mot !== "encerrada" && dd.mot !== "largada") { feed(dd.venc ? `🏆 <b>${esc(e.nome || "")}</b> venceu ${esc(jogo.no)}!` : `🤝 <b>${esc(e.nome || "")}</b> e <b>${esc(dd.nb || "")}</b> empataram ${esc(jogo.no)}`); return; }
      if (e.ac === "fig" && e.para === eu) balao("dir", e.fig);
    }
    // 🔒 cada fim de partida dá pontos uma vez só (mesmo se o PC recarregar e o aviso chegar de novo)
    function creditar(id) { const k = "praca:pts:" + eu + ":" + P.nuvem.hoje(); let l = []; try { l = JSON.parse(localStorage.getItem(k) || "[]"); } catch (x) {} if (l.includes(id)) return false; l = l.concat([id]).slice(-60); try { localStorage.setItem(k, JSON.stringify(l)); } catch (x) {} return true; }
    function tirarConvite() { if (convite) { convite.remove(); convite = null; } }
    function mostrarConvite(e) {
      tirarConvite(); const jg = mesaDef(e.jogo), div = document.createElement("div"), sur = !!(e.dados || {}).sur; div.className = "pr-convite" + (sur ? " surpresa" : "");
      div.innerHTML = (sur ? `<span class="pr-selo verde">🎁 Parceiro surpresa!</span><p>${jg.ic} O sorteio de <b>${esc(e.nome || "um colega")}</b> caiu em <b>você</b>, na sala ${esc(jg.da)}! Jogando até o fim, <b>cada um ganha +1 ⭐ extra</b>.</p>`
        : `<span class="pr-selo lar">📨 Chamado para a sala</span><p>${jg.ic} <b>${esc(e.nome || "Um colega")}</b> chamou você para a sala ${esc(jg.da)}!</p>`) + `
        <div class="pr-conv-bts"><button type="button" class="btn btn-ok" data-r="sim">🎮 Entrar ✔</button><button type="button" class="btn btn-sec" data-r="nao">Agora não</button></div><small>⏳ O chamado some sozinho em ${J.limPraca(cfg()).conv / 1000} s.</small>`;
      tela.appendChild(div); convite = div;
      div.onclick = ev => { const b = ev.target.closest("button"); if (!b) return; tirarConvite();
        if (b.dataset.r === "sim") { T.enviar("aceita", { para: e.de, jogo: e.jogo, dados: { conv: e.id } }); feed(`🎮 Indo para a sala com <b>${esc(e.nome || "")}</b>…`); }
        else T.enviar("recusa", { para: e.de, jogo: e.jogo }); };
      setTimeout(() => { if (convite === div) tirarConvite(); }, J.limPraca(cfg()).conv);
    }

    // ⏱️ o relógio na tela anda sozinho (o tempo de verdade é o do servidor)
    const iv = setInterval(() => { if (!box.isConnected) return fechar(); const t = corpo.querySelector(".pr-tempo"), gg = minhaGrupo(), m = gg && !gg.fim && grupoVisto === gg.id ? gg : minhaMesa(); if (t && m && m.prazo && !m.fim) { const r = Math.max(0, Math.ceil((m.prazo - P.relogio.agora()) / 1000)); t.textContent = "⏱️ " + r + " s"; t.classList.toggle("pouco", r <= 5); }
      const cn = corpo.querySelector(".cr-conta-n"); if (cn) { const gse = (st.praca && st.praca.gsalaEm) || {}; if (escC && gse[escC]) cn.textContent = Math.max(0, Math.ceil(((cfg().crConta || 30) * 1000 - (P.relogio.agora() - gse[escC])) / 1000)); } }, 500);
    // confirmação sem janela por cima (uma janela tiraria a praça da tela cheia): o 1º toque pergunta, o 2º confirma
    function dobro(b, pergunta, acao) { if (b.dataset.certeza) { delete b.dataset.certeza; return acao(); } const antes = b.innerHTML; b.dataset.certeza = "1"; b.innerHTML = pergunta; b.classList.add("certeza");
      setTimeout(() => { if (b.isConnected && b.dataset.certeza) { delete b.dataset.certeza; b.innerHTML = antes; b.classList.remove("certeza"); } }, 4000); }
    const bSair = tela.querySelector(".pr-sair");
    bSair.onclick = () => { const m = minhaMesa(), sai = () => { fechar(); if (ctx.sair) ctx.sair(); };
      if (m && !m.fim) return dobro(bSair, "✕ Sair no meio da partida? Toque de novo", sai); sai(); };
    // ⏸️ 23/12/2026: o relógio da vez passou do fim e nada aconteceu = o servidor (o painel do professor) parou. Avisa dentro da partida, em vez de deixar o relógio parado em 0 s.
    const ivOff = setInterval(() => { if (!box.isConnected) return clearInterval(ivOff); const gg = minhaGrupo(), m = gg && !gg.fim ? gg : minhaMesa();
      const off = !!(m && !m.fim && m.prazo && P.relogio.agora() > m.prazo + 10000); let bo = tela.querySelector(".pr-off");
      if (off && !bo) { bo = document.createElement("div"); bo.className = "pr-off"; bo.setAttribute("role", "status"); bo.innerHTML = "⏸️ <b>O computador do professor parou de responder.</b> Espere um pouquinho: a partida continua quando ele voltar."; tela.appendChild(bo); }
      else if (!off && bo) bo.remove(); }, 1000);
    pintar();
    function fechar() {
      if (!vivo) return; vivo = false; clearInterval(iv); clearInterval(ivPres); clearInterval(ivOff); window.removeEventListener("pagehide", aoFechar); try { vigia.disconnect(); } catch (e) {} if (pararBanco) { pararBanco(); pararBanco = null; }
      try { T.enviar("sai", { dados: { o: "praca" } }); T.praca(null); } catch (e) {} try { T.sair(); } catch (e) {} cheiaOff(); tirarConvite();
    }
    return fechar;
  }

  /* ---------------- 📽️ projetor: as mesas ao vivo, as vitórias e o mural (rota #/painel/pracatela/<turma>) ---------------- */
  function projetor(box, turma, rotulo) {
    const db = P.nuvem.app(0).db, hoje = P.nuvem.hoje();
    box.innerHTML = `<div class="pr-proj"><div class="pr-topo"><span class="pr-ic">🎮</span><h2>SERVIDOR DA TURMA · ${esc(rotulo || turma)} · AO VIVO</h2><span class="pr-sub pr-proj-n"></span><span class="pr-eu">Prof. Welington Laignier</span></div>
      <div class="pr-proj-corpo"><div class="pr-proj-mesas"></div><aside class="pr-proj-lado"><div class="pr-proj-vit"></div><div class="pr-proj-copa" hidden></div></aside></div><div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed"></div></div></div>`;
    const tab = m => MJ[m.jogo] ? MJ[m.jogo].mini(m) : m.jogo === "velha" ? `<div class="pr-mini-v">${m.tab.map(v => `<i class="${v ? "v" + v : ""}">${v === 1 ? "X" : v === 2 ? "O" : ""}</i>`).join("")}</div>`
      : m.jogo === "lig4" ? `<div class="pr-mini-l">${m.tab.map(v => `<i class="${v ? "f" + v : ""}"></i>`).join("")}</div>`
      : `<div class="pr-mini-p">❔ × ❔<small>${(m.placar || {})[m.a] || 0} × ${(m.placar || {})[m.b] || 0}</small></div>`;
    /* 📐 o evento da turma cabe inteiro no projetor (27/12/2026: em tela baixa, as alternativas C e D ficavam fora da tela, e ali ninguém rola) */
    const caber = () => { const e = box.querySelector(".cr-proj"), m = box.querySelector(".pr-mural"); if (m) m.hidden = !!e && !e.classList.contains("sala"); if (!e) return; e.style.zoom = "";
      for (let z = 1, i = 0; i < 6; i++) { const r = e.getBoundingClientRect(), livre = innerHeight - r.top - 16, lado = e.clientWidth / e.scrollWidth; if ((r.height <= livre + 1 && lado > .995) || z <= .5) break; z = Math.max(.5, z * Math.max(.8, Math.min(1, lado, Math.sqrt(livre / r.height))) - .01); e.style.zoom = z.toFixed(3); } };
    addEventListener("resize", caber);
    // ⚔️ Copa das turmas (10/12/2026): embaixo das vitórias de hoje; relê a cada 2 min
    const copa = () => { if (!box.isConnected || !P.copa) return; P.copa.ler(turma).then(l => { const cb = box.querySelector(".pr-proj-copa"), h = P.copa.html(l, turma, true); if (cb) { cb.innerHTML = h; cb.hidden = !h; } }).catch(() => {}); setTimeout(copa, 125000); }; copa();
    const un = db.collection("config").doc("juntos_" + turma).onSnapshot(sn => { if (!box.isConnected) return un();
      const x = sn.exists ? sn.data() : {}, ok = x.dia === hoje, pr = ok ? x.praca || {} : {}, c = P.juntos.cfgPraca(pr.cfg), mesas = ok ? Object.values(x.partidas || {}) : [];
      const ativas = mesas.filter(m => !m.fim).sort((a, b) => a.em - b.em).slice(0, 6), grupos = ok ? Object.values(x.grupos || {}) : [], gAtivas = grupos.filter(g => !g.fim && !(GRP[g.jogo] && GRP[g.jogo].mesa.turma)).slice(0, 3), cAt = grupos.filter(g => !g.fim && GRP[g.jogo] && GRP[g.jogo].mesa.turma).sort((a, b) => b.em - a.em)[0];
      box.querySelector(".pr-proj-n").textContent = ativas.length ? `${ativas.length} ${ativas.length === 1 ? "sala jogando" : "salas jogando"}` : "nenhuma sala jogando agora";
      const mb = box.querySelector(".pr-proj-mesas");
      if (c.proj === "esconder") mb.innerHTML = `<p class="pr-vazio pr-grande">🙈 O professor escondeu as salas do projetor.</p>`;
      else mb.innerHTML = ativas.length ? ativas.map(m => { const md = MESAS.find(z => z.id === m.jogo) || {}; return `<div class="pr-mesa pr-mini"><span class="pr-tampo"><i class="pr-selo ${md.coop ? "verde" : "roxo"}">${md.ic || ""} ${esc(md.nome || "")}</i><b>${esc(m.na)} ${md.coop ? "🤝" : "×"} ${esc(m.nb)}</b>${tab(m)}<small>${MJ[m.jogo] ? MJ[m.jogo].estado(m) + (m.vez ? " · " : "") : ""}${m.jogo === "ppt" ? `rodada ${m.rod}` : !m.vez ? "" : `vez de ${esc(m.vez === m.a ? m.na : m.nb)}`}</small></span></div>`; }).join("")
        : gAtivas.length ? "" : `<p class="pr-vazio pr-grande">🎮 As salas estão vazias. Quem vai ser o primeiro a entrar?</p>`;
      // 🪑🪑 mesas grandes ao vivo (Etapa 4)
      if (c.proj !== "esconder" && gAtivas.length) mb.innerHTML += gAtivas.map(g => { const G = GRP[g.jogo]; if (!G) return ""; const md = G.mesa;
        return `<div class="pr-mesa pr-mini gm-proj"><span class="pr-tampo"><i class="pr-selo lar">${md.icTx || md.ic} ${esc(md.nome)} · squad</i><b>${g.ns.map(esc).join(" · ")}</b>${G.mini(g)}<small>${G.estado(g)}${g.vez ? ` · vez de ${esc(g.ns[g.js.indexOf(g.vez)] || "")}` : ""}</small></span></div>`; }).join("");
      // 🎪 coreto (10/12/2026): o jogo da turma toda ocupa o topo do projetor; sem jogo, a sala aberta chama a turma
      const salaC = CORETO.map(md => [md, (pr.gsala || {})[md.id] || []]).filter(([md, l]) => l.length && c.jogos[md.id] !== false).sort((a, b) => b[1].length - a[1].length)[0];
      if (cAt) box.querySelector(".pr-proj-n").textContent = "🎉 evento ao vivo" + (ativas.length ? " · " + box.querySelector(".pr-proj-n").textContent : "");
      if (c.proj !== "esconder" && cAt) { const G = GRP[cAt.jogo], nm = id => cAt.ns[cAt.js.indexOf(id)] || "";
        mb.innerHTML = `<div class="cr-proj"><p class="cr-proj-t"><b>🎉 EVENTO · ${G.mesa.icTx || G.mesa.ic} ${esc(G.mesa.nome)}</b><span>👥 ${cAt.js.filter(id => !(cAt.fora || {})[id]).length} colegas jogando</span><span class="pr-tempo cr-proj-tempo" data-ate="${cAt.prazo || 0}"></span></p>${G.proj(cAt, nm)}</div>` + (ativas.length || gAtivas.length ? mb.innerHTML : ""); }
      else if (c.proj !== "esconder" && salaC) { const [md, l] = salaC, em = (pr.gsalaEm || {})[md.id];
        mb.innerHTML = `<div class="cr-proj sala"><p class="cr-proj-sala-ic">🎉</p><h3>A sala ${esc(md.da)} está aberta!</h3><p><b>${l.length}</b> ${l.length === 1 ? "colega na sala" : "colegas na sala"}${em && l.length >= md.min ? ` · começa em <b class="cr-proj-conta" data-ate="${em + (c.crConta || 30) * 1000}"></b>` : " · esperando o 2º colega"}</p><p class="cr-proj-dica">Para entrar: 🎮 Servidor › 🎉 Evento › ${md.icTx || md.ic} ${esc(md.nome)}</p></div>` + (ativas.length || gAtivas.length ? mb.innerHTML : ""); }
      if (gAtivas.length) { const tg = `${gAtivas.length} squad${gAtivas.length > 1 ? "s" : ""}`; box.querySelector(".pr-proj-n").textContent = ativas.length ? box.querySelector(".pr-proj-n").textContent + " · " + tg : tg + " jogando"; }
      // 🏆 vitórias de hoje: do 1º ao último (padrão do professor, 29/11/2026), ou só os 3 primeiros, ou escondido
      const vit = pr.vit || {}, jog = pr.jog || {}, nomes = {}; (pr.quem || []).forEach(q => { nomes[q.id] = q.n; }); mesas.forEach(m => { nomes[m.a] = nomes[m.a] || m.na; nomes[m.b] = nomes[m.b] || m.nb; }); grupos.forEach(g => g.js.forEach((id, i) => { nomes[id] = nomes[id] || g.ns[i]; }));
      let rk = Object.keys(Object.assign({}, jog, vit)).filter(id => nomes[id]).map(id => [id, vit[id] || 0]).sort((a, b) => b[1] - a[1] || String(nomes[a[0]]).localeCompare(nomes[b[0]]));
      if (c.proj === "top3") rk = rk.slice(0, 3);
      const vb = box.querySelector(".pr-proj-vit");
      vb.hidden = c.proj === "esconder";
      vb.innerHTML = `<span class="pr-selo ama">🏆 Vitórias de hoje${c.proj === "top3" ? " · 3 primeiros" : ""}</span>${rk.length ? `<ol>${rk.map(([id, n], i) => `<li><span>${["🥇", "🥈", "🥉"][i] || (i + 1) + "º"}</span><b>${esc(nomes[id])}</b><i>${n}</i></li>`).join("")}</ol>` : `<p class="pr-vazio">Ainda ninguém jogou hoje.</p>`}`;
      // mural: as vitórias e os empates (nunca o nome de quem perdeu)
      const ls = (x.eventos || []).filter(e => (e.ac === "gfim" && (e.dados || {}).res) || e.ac === "pfim" && (e.dados || {}).mot !== "encerrada" && (e.dados || {}).mot !== "largada" && (!(e.dados || {}).coop || (e.dados || {}).res)).slice(-4).reverse().map(e => { const md = MESAS.find(z => z.id === e.jogo) || {}, dd = e.dados || {};
        if (e.ac === "gfim") return `🏆 ${esc(dd.res)}!`;
        if (dd.coop) return `${dd.nivel === 2 ? "🏆" : "🤝"} <b>${esc(e.nome)}</b> e <b>${esc(dd.nb || "")}</b> ${esc(dd.res)}${dd.nivel === 2 ? "!" : ""}`;
        return (e.dados || {}).venc ? `🏆 <b>${esc(e.nome)}</b> venceu ${esc(md.no || "")}!` : `🤝 <b>${esc(e.nome)}</b> e <b>${esc((e.dados || {}).nb || "")}</b> empataram ${esc(md.no || "")}`; });
      box.querySelector(".pr-feed").innerHTML = ls.length ? ls.map(l => `<p>${l}</p>`).join("") : `<p class="pr-vazio">As vitórias aparecem aqui.</p>`;
      caber();
    }, () => {});
    const ivP = setInterval(() => { if (!box.isConnected) return clearInterval(ivP); box.querySelectorAll("[data-ate]").forEach(el => { const r = Math.max(0, Math.ceil((+el.dataset.ate - P.relogio.agora()) / 1000)); el.textContent = el.classList.contains("cr-proj-conta") ? r + " s" : "⏱️ " + r + " s"; }); }, 500);   // ⏱️ relógio do coreto no projetor
    return () => { try { un(); } catch (e) {} clearInterval(ivP); removeEventListener("resize", caber); };
  }

  P.praca = { abrir, projetor, MESAS, GRUPOS, GRANDE, CORETO };
})();
