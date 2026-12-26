/* 🎪 CORETO DA PRAÇA (Etapa 4 do lobby, 10/12/2026): jogos da TURMA TODA. Plano em docs/LOBBY-MULTIJOGADOR.md
   Como combinado no pacote de 28/11: "abre uma sala com contagem regressiva, e quem entrar até o fim joga".
   Os jogos do coreto usam a mesma estrutura da 🪑🪑 Mesa grande (js/mesas-grupo.js + bloco "Mesa grande" de js/juntos.js), com 3 diferenças:
     mesa.turma = true      → aparecem na aba 🎪 Coreto (não na Mesa grande), cabem até 40 e a sala começa sozinha depois de "conta" segundos
     simultaneo = true      → todos jogam AO MESMO TEMPO (não tem "vez"); o painel só aceita a resposta de quem está na partida
     coop = true            → a turma inteira joga do mesmo lado (fim com "nivel": 2 = missão cumprida, 1 = metade, 0 = jogou até o fim)
   As respostas e a palavra da forca ficam no segredo do professor (prof/praca_<turma>); no documento que todos leem só vai o que pode aparecer.
   Jogo novo do coreto: copie um dos dois abaixo (novo / jogar / tempo / sai / tela / proj / estado / resumo / subFim) e ponha em P.mesasGrupo.
   Fatos: as perguntas do quiz são as do ❓ Quiz da dupla (P.mesasCoop.QUIZ, conferidas em 09/12/2026); as dicas da forca foram conferidas em 10/12/2026. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const GR = P.mesasGrupo = P.mesasGrupo || {}, C = GR._c || {};
  const ativos = m => m.js.filter(id => !(m.fora || {})[id]);
  const embaralhar = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc0 = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const placar = (m, nome, eu, n) => { const l = ativos(m).map(id => [id, (m.pl || {})[id] || 0]).sort((a, b) => b[1] - a[1] || String(nome(a[0])).localeCompare(String(nome(b[0]))));
    let pos = 0, ant = null; const rk = l.map(([id, p], i) => { if (p !== ant) { pos = i + 1; ant = p; } return { id, p, pos }; });
    const meu = rk.find(x => x.id === eu), top = rk.slice(0, n || 5), med = ["🥇", "🥈", "🥉"];
    return `<ol class="cr-rk">${top.map(x => `<li class="${x.id === eu ? "eu" : ""}${x.pos <= 3 && x.p ? " p" + x.pos : ""}"><span>${x.p ? med[x.pos - 1] || x.pos + "º" : "·"}</span><b>${esc0(nome(x.id))}${x.id === eu ? " (você)" : ""}</b><i>${x.p} ⭐</i></li>`).join("")}</ol>${meu && !top.includes(meu) ? `<p class="cr-rk-eu">Você: <b>${meu.pos}º lugar</b> · ${meu.p} ⭐</p>` : ""}`; };

  /* ================= 🧠 QUIZ DA TURMA (todo mundo responde a mesma pergunta ao mesmo tempo) =================
     Cada pergunta: todos respondem em segredo; quando todos responderem (ou o tempo acabar), aparece a certa, quantos marcaram cada uma e a explicação.
     Acertou = +1 ⭐ no placar do quiz. Sem bônus de rapidez: a internet da escola leva 1 ou 2 s, e isso não pode decidir o jogo. */
  const LETRAS = ["A", "B", "C", "D"], VER = 6500;
  const daVez = (m, s) => { const z = ((s || {}).qz || [])[m.i]; if (z) return z; const q = ((P.mesasCoop || {}).QUIZ || [])[(m.qs || [])[m.i]] || ["?", ["?", "?", "?", "?"], ""]; return { p: q[0], o: q[1], e: q[2] }; };
  const QT_N = { curto: 5, normal: 8, longo: 10 };
  const quizt = {
    mesa: { id: "quizt", nome: "Quiz da turma", da: "do Quiz da turma", no: "no Quiz da turma", ic: "🧠", icTx: "🧠", dur: "⚡ 3 a 5 min", min: 2, max: 40, turma: true,
      como: [["🎪", "Entre na sala do evento. Quando houver <b>2 ou mais</b>, começa a contagem: quem entrar até o fim joga."],
        ["👆", "A pergunta aparece para <b>todos ao mesmo tempo</b>. Toque na resposta certa antes do tempo acabar. Não dá para mudar depois!"],
        ["📊", "Quando todos responderem, aparece a certa, quantos marcaram cada uma e a <b>explicação</b>. Acertou? <b>+1 ⭐</b>."],
        ["🏆", "No fim, vence quem tiver mais ⭐. Responder rápido não dá ponto a mais: vale <b>pensar com calma</b>!"]] },
    simultaneo: true,
    sabia: "Todas as telas receberam a mesma pergunta ao mesmo tempo, mas a resposta certa ficou guardada só no <b>computador do professor</b>, que fez o papel de <b>servidor</b>. É assim que os jogos de perguntas on-line evitam que alguém “cole” espiando o código da página!",
    novo(m, s, agora, cfg) { const n = QT_N[(cfg || {}).crQuiz] || 8;
      s.qz = P.mesasCoop.perguntas(n); m.n = s.qz.length;   // ❓ 26/12/2026: o assunto da turma (js/quiz-turma.js); ficam só no computador do professor
      m.i = -1; m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; }); m.vez = null; m.v = 0; s.certa = []; s.esc = {};
      m.pz = ((cfg || {}).crTempo || 20) * 1000 + 3000; quizt.proxima(m, s); },   // a 1ª pergunta tem 3 s a mais (a turma está chegando na tela)
    proxima(m, s) { m.i++; const z = daVez(m, s), q = [z.p, z.o, z.e], ord = embaralhar([0, 1, 2, 3]);
      m.q = { t: q[0], ops: ord.map(k => q[1][k]) }; s.certa[m.i] = ord.indexOf(0); s.esc = {}; m.resp = {}; m.nresp = 0; m.fase = "perg"; m.cert = -1; m.dist = [0, 0, 0, 0]; m.acert = []; m.expl = ""; m.v++; },
    jogar(m, de, mv, s, cfg) { if (m.fase !== "perg" || !/^a[0-3]$/.test(mv) || !ativos(m).includes(de) || (s.esc || {})[de] != null) return null;
      s.esc = s.esc || {}; s.esc[de] = +mv[1]; m.resp[de] = 1; m.nresp = Object.keys(m.resp).length; m.v++;
      if (ativos(m).every(id => s.esc[id] != null)) return quizt.ver(m, s);
      return { vez: null, mantem: true }; },
    ver(m, s) { const certa = (s.certa || [])[m.i]; m.fase = "ver"; m.cert = certa == null ? -1 : certa; m.dist = [0, 0, 0, 0];
      Object.values(s.esc || {}).forEach(k => { m.dist[k]++; }); m.acert = ativos(m).filter(id => (s.esc || {})[id] === certa);
      m.acert.forEach(id => { m.pl[id] = (m.pl[id] || 0) + 1; }); m.minha = {}; Object.keys(s.esc || {}).forEach(id => { m.minha[id] = s.esc[id]; });
      m.expl = daVez(m, s).e; m.v++; return { vez: null, prazoMs: VER }; },
    tempo(m, s, cfg) { if (m.fase === "perg") return quizt.ver(m, s);
      if (m.i + 1 >= m.n) { const l = ativos(m), mx = Math.max(0, ...l.map(id => m.pl[id] || 0)); return { fim: l.filter(id => (m.pl[id] || 0) === mx), mot: "placar" }; }
      quizt.proxima(m, s); m.minha = {}; return { vez: null, prazoMs: ((cfg || {}).crTempo || 20) * 1000 }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; delete m.resp[id]; m.nresp = Object.keys(m.resp).length; m.v++; },
    estado: m => `pergunta ${m.i + 1} de ${m.n} · ${m.fase === "perg" ? `${m.nresp} de ${ativos(m).length} já responderam` : "vendo a resposta"}`,
    resumo: (m, nomes) => `${nomes} ${m.fim.ven.length > 1 ? "fizeram" : "fez"} mais pontos no Quiz da turma`,
    subFim: (m, nome, eu, esc) => { const mx = Math.max(0, ...ativos(m).map(id => m.pl[id] || 0)); return `Placar final: ${(m.pl || {})[eu] || 0} de ${m.n} acertos para você. O 1º lugar fez <b>${mx}</b>.`; },
    faixa: m => m.fase === "perg" ? "Toque na resposta certa" : "Veja a resposta certa",
    /* ---------- desenho ---------- */
    tela(m, u) { const eu = u.eu, ja = (m.resp || {})[eu], minha = (m.minha || {})[eu], ver = m.fase === "ver", tot = ativos(m).length;
      const ops = m.q.ops.map((t, k) => { const cl = ver ? (k === m.cert ? " certa" : k === minha ? " errada" : " apagada") : (u.mem.esc === k && m.i === u.mem.i ? " marcada" : "");
        return `<button type="button" class="cr-op l${k}${cl}" data-a="${k}" ${ver || ja || !u.joga ? "disabled" : ""}><span class="cr-op-l">${LETRAS[k]}</span><span class="cr-op-t">${t}</span>${ver ? `<span class="cr-op-n">${m.dist[k]}</span>` : ""}</button>`; }).join("");
      const info = ver ? `<div class="cr-ver ${m.acert.includes(eu) ? "ok" : "nao"}"><b>${m.acert.includes(eu) ? "✅ Você acertou! +1 ⭐" : minha == null ? "⏱️ Você não respondeu a tempo." : "❌ Não foi desta vez."}</b> ${m.acert.length} de ${tot} acertaram.<p>💬 ${m.expl}</p></div>`
        : ja ? `<p class="cr-espera">✅ Resposta enviada! Esperando a turma: <b>${m.nresp} de ${tot}</b> já responderam.</p>` : `<p class="cr-espera">⏳ ${m.nresp} de ${tot} já responderam.</p>`;
      return `<div class="cr-quiz"><p class="cr-num">🧠 Pergunta <b>${m.i + 1}</b> de ${m.n}</p><h3 class="cr-perg">${m.q.t}</h3><div class="cr-ops">${ops}</div>${info}
        <div class="cr-lado"><p class="cr-lado-t">🏆 Placar do quiz</p>${placar(m, u.nome, eu, 5)}</div></div>`; },
    ligar(b, m, u) { if (m.fase !== "perg" || (m.resp || {})[u.eu]) return;
      b.querySelectorAll(".cr-op[data-a]").forEach(x => x.onclick = () => { u.mem.esc = +x.dataset.a; u.mem.i = m.i; b.querySelectorAll(".cr-op").forEach(y => { y.disabled = true; }); x.classList.add("marcada"); u.enviar("a" + x.dataset.a); }); },
    proj(m, nome) { const ver = m.fase === "ver", tot = ativos(m).length, mx = Math.max(1, ...m.dist);
      return `<div class="cr-p-quiz"><p class="cr-num">🧠 Pergunta <b>${m.i + 1}</b> de ${m.n}</p><h3 class="cr-perg">${m.q.t}</h3>
        <div class="cr-ops">${m.q.ops.map((t, k) => `<div class="cr-op l${k}${ver ? (k === m.cert ? " certa" : " apagada") : ""}"><span class="cr-op-l">${LETRAS[k]}</span><span class="cr-op-t">${t}</span>${ver ? `<span class="cr-barra"><i style="width:${Math.round(m.dist[k] / mx * 100)}%"></i></span><span class="cr-op-n">${m.dist[k]}</span>` : ""}</div>`).join("")}</div>
        ${ver ? `<p class="cr-p-expl">💬 ${m.expl}</p>` : `<p class="cr-p-cont"><b>${m.nresp}</b> de ${tot} já responderam</p>`}
        <div class="cr-lado"><p class="cr-lado-t">🏆 Placar</p>${placar(m, nome, null, 8)}</div></div>`; },
    mini: m => `<p class="cr-mini">🧠 ${m.i + 1}/${m.n}</p>`
  };

  /* ================= 🤖 FORCA DA TURMA (a turma toda contra o tempo, para salvar o robô) =================
     Sem o desenho do enforcado (decisão aprovada em 28/11/2026): a cada letra errada, o robô Bip perde uma peça. 6 erros = ele desmonta.
     Cada rodada, todos votam numa letra ao mesmo tempo; a letra MAIS votada é a que vale (empate: sorteio entre as mais votadas).
     A turma joga do mesmo lado: salvou o robô em todas as palavras = missão cumprida; em algumas = metade; em nenhuma = jogou até o fim.
     As palavras não têm acento (para o teclado da tela ser só de A a Z). Dicas conferidas em 10/12/2026 (são definições simples de cada termo). */
  const FORCA = [["TECLADO", "Peça de entrada cheia de teclas, usada para digitar letras e números."], ["MONITOR", "Peça de saída: a tela que mostra as imagens do computador."],
    ["MOUSE", "Peça de entrada que move a setinha na tela e clica."], ["IMPRESSORA", "Peça de saída que passa para o papel o que está no computador."],
    ["INTERNET", "A grande rede que liga computadores do mundo inteiro."], ["NAVEGADOR", "O programa que você usa para abrir sites."],
    ["SENHA", "O segredo que protege a sua conta. Não se conta para ninguém!"], ["ARQUIVO", "Um texto, uma foto ou uma música guardada no computador."],
    ["PASTA", "O lugar do computador onde você organiza os arquivos."], ["PLANILHA", "Tabela de linhas e colunas que faz contas sozinha."],
    ["ROTEADOR", "O aparelho que espalha a internet pela casa ou pela escola, pelo cabo ou pelo Wi-Fi."], ["ALGORITMO", "Uma sequência de passos, em ordem, para resolver um problema."],
    ["PIXEL", "O pontinho colorido que, junto com milhões de outros, forma as imagens da tela."], ["PROGRAMA", "Um conjunto de instruções que o computador segue."],
    ["HARDWARE", "A parte física do computador: tudo o que dá para tocar."], ["SOFTWARE", "Os programas do computador: a parte que não dá para tocar."],
    ["CURSOR", "A setinha ou o tracinho que mostra onde você está na tela."], ["LIXEIRA", "Para onde vão os arquivos apagados no Windows, antes de sumirem de vez."],
    ["SERVIDOR", "Um computador que guarda informações e entrega para outros computadores."], ["JANELA", "No Windows, cada programa aberto aparece dentro de uma…"],
    ["REDE", "Computadores ligados entre si, trocando informações, formam uma…"], ["DOWNLOAD", "Trazer um arquivo da internet para o seu computador é fazer um…"]];
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), ERROS = 6, VER_F = 3200, VER_PAL = 5000, FV_N = { "1": 1, "2": 2, "3": 3 };
  const forca = {
    mesa: { id: "forca", nome: "Forca do robô", da: "da Forca do robô", no: "na Forca do robô", ic: "🤖", icTx: "🤖", dur: "⚡ 2 a 4 min", min: 2, max: 40, turma: true,
      como: [["🎪", "Entre na sala do evento. Quando houver <b>2 ou mais</b>, começa a contagem: quem entrar até o fim joga."],
        ["🔤", "A turma tem de descobrir a palavra de Informática (leia a <b>dica</b>!). A cada rodada, <b>todos votam</b> numa letra. Vale a letra <b>mais votada</b>."],
        ["🤖", "Letra errada? O robô Bip <b>perde uma peça</b>. Com 6 erros, ele desmonta. Descubram a palavra antes disso!"],
        ["🤝", "A turma toda joga <b>do mesmo lado</b>: salvar o robô em todas as palavras é missão cumprida. Votou numa letra que estava na palavra? <b>+1 ⭐</b> no seu placar."]] },
    simultaneo: true, coop: true, meta: "salvar o robô em todas as palavras",
    titulos: [["💪", "O ROBÔ DESMONTOU… MAS VOCÊS JOGARAM ATÉ O FIM!"], ["👍", "VOCÊS SALVARAM O ROBÔ EM PARTE!"], ["🏆", "ROBÔ SALVO! MISSÃO CUMPRIDA, TURMA!"]],
    sabia: "A letra que valeu foi escolhida por <b>votação</b>: o computador do professor contou os votos de todas as telas e achou a mais votada. Contar votos é um trabalho que o computador faz muito bem, e é parecido com o que acontece numa <b>urna eletrônica</b>.",
    novo(m, s, agora, cfg) { const n = FV_N[(cfg || {}).crForca] || 2; s.pal = embaralhar(FORCA.map((_, i) => i)).slice(0, n); m.n = n; m.k = -1; m.salvos = 0; m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; });
      m.vez = null; m.v = 0; m.vt = (cfg || {}).crVoto || 12; m.pz = m.vt * 1000 + 3000; forca.palavra(m, s); },
    palavra(m, s) { m.k++; const [w, d] = FORCA[s.pal[m.k]]; s.w = w; m.dica = d; m.tam = w.length; m.mask = w.replace(/./g, "_"); m.tent = []; m.erros = 0; m.fase = "voto"; forca.zera(m, s); m.ult = null; m.pal = ""; m.v++; },
    zera(m, s) { s.voto = {}; m.votos = {}; m.vq = {}; m.nvot = 0; },
    jogar(m, de, mv, s) { if (m.fase !== "voto" || !/^l[A-Z]$/.test(mv) || !ativos(m).includes(de)) return null; const l = mv[1]; if (m.tent.includes(l) || (s.voto || {})[de]) return null;
      s.voto = s.voto || {}; s.voto[de] = l; m.vq[de] = 1; m.votos[l] = (m.votos[l] || 0) + 1; m.nvot = Object.keys(s.voto).length; m.v++;
      if (ativos(m).every(id => s.voto[id])) return forca.conta(m, s);
      return { vez: null, mantem: true }; },
    conta(m, s) { const vs = Object.entries(m.votos || {}); m.v++;
      if (!vs.length) { m.ult = { l: "", ok: false, n: 0, ninguem: true }; m.fase = "ver"; forca.zera(m, s); return { vez: null, prazoMs: VER_F }; }
      const mx = Math.max(...vs.map(x => x[1])), emp = vs.filter(x => x[1] === mx).map(x => x[0]), l = emp[Math.floor(Math.random() * emp.length)], w = s.w || "";
      const ok = w.includes(l); m.tent = m.tent.concat(l); m.mask = w.split("").map((c, i) => m.tent.includes(c) ? c : "_").join("");
      if (!ok) m.erros++;
      Object.keys(s.voto || {}).forEach(id => { if (w.includes(s.voto[id])) m.pl[id] = (m.pl[id] || 0) + 1; });   // votou numa letra da palavra: +1 ⭐ (mesmo que outra tenha vencido)
      m.ult = { l, ok, n: mx, emp: emp.length > 1, ninguem: false }; forca.zera(m, s);
      if (!m.mask.includes("_")) { m.salvos++; m.fase = "pal"; m.pal = w; m.ganhou = true; return { vez: null, prazoMs: VER_PAL }; }
      if (m.erros >= ERROS) { m.fase = "pal"; m.pal = w; m.ganhou = false; return { vez: null, prazoMs: VER_PAL }; }
      m.fase = "ver"; return { vez: null, prazoMs: VER_F }; },
    tempo(m, s) { if (m.fase === "voto") return forca.conta(m, s);
      if (m.fase === "pal") { if (m.k + 1 >= m.n) return { fim: ativos(m), mot: "forca", nivel: m.salvos === m.n ? 2 : m.salvos ? 1 : 0 }; forca.palavra(m, s); return { vez: null, prazoMs: m.vt * 1000 }; }
      m.fase = "voto"; m.v++; return { vez: null, prazoMs: m.vt * 1000 }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; m.v++; },
    estado: m => `palavra ${m.k + 1} de ${m.n} · ${m.mask.split("").join(" ")} · ${m.erros} erro${m.erros === 1 ? "" : "s"}`,
    resumo: (m) => m.salvos === m.n ? `A turma salvou o robô em todas as palavras da Forca` : `A turma salvou o robô em ${m.salvos} de ${m.n} palavras da Forca`,
    subFim: (m, nome, eu) => `🤖 A turma salvou o robô em <b>${m.salvos} de ${m.n}</b> palavra${m.n === 1 ? "" : "s"}. Você acertou <b>${(m.pl || {})[eu] || 0}</b> letra${((m.pl || {})[eu] || 0) === 1 ? "" : "s"}.`,
    faixa: m => m.fase === "voto" ? "Vote numa letra" : "Veja a letra mais votada",
    /* ---------- desenho ---------- */
    robo(erros, cls, novo) { const P0 = i => erros >= i, cai = (i, tx) => P0(i) ? `class="rb-cai${novo && i === erros ? " rb-novo" : ""}" style="--tx:${tx}"` : "";
      return `<svg class="rb ${cls || ""}" viewBox="0 0 120 130" role="img" aria-label="robô Bip com ${ERROS - erros} peças">
        <rect x="6" y="118" width="108" height="8" rx="4" fill="#94a3b8"/>
        <g ${cai(1, "-30px")}><line x1="60" y1="18" x2="60" y2="6" stroke="#1d1d3a" stroke-width="3"/><circle cx="60" cy="6" r="5" fill="#f43f5e" stroke="#1d1d3a" stroke-width="2"/></g>
        <g ${cai(2, "-40px")}><rect x="16" y="56" width="14" height="34" rx="6" fill="#38bdf8" stroke="#1d1d3a" stroke-width="2.5"/></g>
        <g ${cai(3, "40px")}><rect x="90" y="56" width="14" height="34" rx="6" fill="#38bdf8" stroke="#1d1d3a" stroke-width="2.5"/></g>
        <g ${cai(4, "-24px")}><rect x="42" y="94" width="13" height="22" rx="4" fill="#64748b" stroke="#1d1d3a" stroke-width="2.5"/></g>
        <g ${cai(5, "24px")}><rect x="65" y="94" width="13" height="22" rx="4" fill="#64748b" stroke="#1d1d3a" stroke-width="2.5"/></g>
        <rect x="32" y="52" width="56" height="44" rx="10" fill="#0ea5e9" stroke="#1d1d3a" stroke-width="3"/><circle cx="60" cy="74" r="7" fill="${erros >= ERROS ? "#64748b" : "#facc15"}" stroke="#1d1d3a" stroke-width="2"/>
        <g ${cai(6, "8px")}><rect x="36" y="18" width="48" height="34" rx="9" fill="#e0f2fe" stroke="#1d1d3a" stroke-width="3"/>
          ${erros >= ERROS ? `<path d="M46 30l8 8M54 30l-8 8M66 30l8 8M74 30l-8 8" stroke="#1d1d3a" stroke-width="3"/>` : `<circle cx="50" cy="34" r="5" fill="#1d1d3a"/><circle cx="70" cy="34" r="5" fill="#1d1d3a"/><circle cx="51.5" cy="32.5" r="1.6" fill="#fff"/><circle cx="71.5" cy="32.5" r="1.6" fill="#fff"/>`}
          <path d="${erros >= 3 ? "M50 46q10-6 20 0" : "M50 43q10 6 20 0"}" stroke="#1d1d3a" stroke-width="2.5" fill="none"/></g></svg>`; },
    letras(m) { return `<div class="fc-pal" aria-label="palavra com ${m.tam} letras">${(m.fase === "pal" ? m.pal : m.mask).split("").map((c, i) => `<span class="${c === "_" ? "" : "ok"}${m.fase === "pal" && m.mask[i] === "_" ? " faltou" : ""}">${c === "_" ? "" : c}</span>`).join("")}</div>`; },
    rec(m) { const u = m.ult; if (m.fase === "pal") return m.ganhou ? `🎉 <b>A turma salvou o robô!</b> A palavra era <b>${m.pal}</b>.` : `🤖💥 O robô desmontou! A palavra era <b>${m.pal}</b>.`;
      if (!u) return `Leiam a dica e votem numa letra. Vale a <b>mais votada</b>!`;
      if (u.ninguem) return `⏱️ Ninguém votou nesta rodada.`;
      return `🗳️ A letra mais votada foi <b>${u.l}</b> (${u.n} voto${u.n === 1 ? "" : "s"}${u.emp ? ", empate decidido no sorteio" : ""}): ${u.ok ? "✅ está na palavra!" : "❌ não está na palavra. O robô perdeu uma peça!"}`; },
    tela(m, u) { const eu = u.eu, meu = m.fase === "voto" && (m.vq || {})[eu] ? (u.mem.k === m.k && u.mem.r === m.tent.length && u.mem.l) || "?" : null, pode = m.fase === "voto" && !meu && u.joga;
      return `<div class="cr-forca"><div class="fc-cena">${forca.robo(m.erros, "", m.fase !== "voto" && m.ult && !m.ult.ok && !m.ult.ninguem)}<div class="fc-info"><p class="cr-num">🤖 Palavra <b>${m.k + 1}</b> de ${m.n} · ❤️ ${ERROS - m.erros} peça${ERROS - m.erros === 1 ? "" : "s"} no robô</p>
          <p class="fc-dica">💡 <b>Dica:</b> ${m.dica} <small>(${m.tam} letras)</small></p>${forca.letras(m)}<p class="mj-rec" aria-live="polite">${forca.rec(m)}</p></div></div>
        <div class="fc-teclas">${ABC.map(l => { const t = m.tent.includes(l), ok = t && m.mask.includes(l); return `<button type="button" class="fc-t${t ? (ok ? " certa" : " errada") : ""}${meu === l ? " voto" : ""}" data-l="${l}" ${t || !pode ? "disabled" : ""}>${l}${!t && m.fase === "voto" && (m.votos || {})[l] ? `<small>${m.votos[l]}</small>` : ""}</button>`; }).join("")}</div>
        <p class="cr-espera">${m.fase === "voto" ? (meu ? `✅ Você votou no <b>${meu}</b>. ` : "") + `🗳️ <b>${m.nvot}</b> de ${ativos(m).length} já votaram.` : ""}</p>
        <div class="cr-lado"><p class="cr-lado-t">⭐ Quem mais achou letras</p>${placar(m, u.nome, eu, 5)}</div></div>`; },
    ligar(b, m, u) { if (m.fase !== "voto") return; b.querySelectorAll(".fc-t[data-l]:not([disabled])").forEach(x => x.onclick = () => { u.mem.k = m.k; u.mem.r = m.tent.length; u.mem.l = x.dataset.l; b.querySelectorAll(".fc-t").forEach(y => { y.disabled = true; }); x.classList.add("voto"); u.enviar("l" + x.dataset.l); }); },
    proj(m, nome) { return `<div class="cr-p-forca"><div class="fc-cena">${forca.robo(m.erros, "grande", m.fase !== "voto" && m.ult && !m.ult.ok && !m.ult.ninguem)}<div class="fc-info"><p class="cr-num">🤖 Palavra <b>${m.k + 1}</b> de ${m.n} · ❤️ ${ERROS - m.erros} peça${ERROS - m.erros === 1 ? "" : "s"}</p>
        <p class="fc-dica">💡 ${m.dica}</p>${forca.letras(m)}<p class="mj-rec">${forca.rec(m)}</p>
        <p class="fc-tent">Letras já tentadas: ${m.tent.length ? m.tent.map(l => `<b class="${m.mask.includes(l) ? "ok" : "nao"}">${l}</b>`).join(" ") : "nenhuma"}</p>
        ${m.fase === "voto" ? `<p class="cr-p-cont">🗳️ <b>${m.nvot}</b> de ${ativos(m).length} já votaram</p>` : ""}</div></div>
        <div class="cr-lado"><p class="cr-lado-t">⭐ Quem mais achou letras</p>${placar(m, nome, null, 8)}</div></div>`; },
    mini: m => `<p class="cr-mini">🤖 ${m.mask.split("").join(" ")}</p>`
  };


  /* ================= 🛑 STOP (adedanha) DA TURMA =================
     Sorteia uma letra; cada um escreve uma palavra com essa letra em cada categoria. Quem preencher tudo pode gritar 🛑 STOP: todo mundo para.
     Decisão do professor (10/12/2026): no Stop, o aluno DIGITA (sem o anti-bagunça de "nada de texto livre"). Para não virar bagunça:
       · o portal zera sozinho a resposta vazia, a que não começa com a letra e a que tem palavrão (aparece 🙊, ninguém lê);
       · na CONFERÊNCIA, a turma toca 👎 nas respostas que não valem (ex.: "Banana" em Animal); com metade ou mais dos outros votos, vale 0.
     Pontos de cada rodada (como no Stop de papel): resposta que só você escreveu 10 · resposta repetida 5 · inválida 0. Vence quem somar mais.
     As respostas ficam no segredo do professor até a conferência (ninguém copia do colega). */
  const STOP_CATS = { info: "💻 Peça ou aparelho de Informática", prog: "🌐 Programa, site ou aplicativo", fruta: "🍎 Fruta", animal: "🐾 Animal", cidade: "🏙️ Cidade",
    nome: "🙂 Nome de pessoa", cor: "🎨 Cor", comida: "🍲 Comida", escola: "✏️ Objeto da escola" };
  const STOP_LETRAS = "ABCDEFGJLMNOPRSTV".split(""), ST_LETRA = 3000, ST_PARA = 3500, ST_RES = 7000;
  const semAcento = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
  const normal = t => semAcento(t).toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
  const limpa = t => String(t || "").replace(/[^A-Za-zÀ-ÿ\s'-]/g, "").replace(/\s+/g, " ").trimStart().slice(0, 24);
  // 🙊 filtro de palavrão (raízes, sem acento): basta aparecer para a resposta virar 🙊 e valer 0. Palavras curtas só valem inteiras.
  const FEIO_RAIZ = ["porr", "caralh", "merd", "bost", "fod", "bucet", "pirok", "piroc", "arrombad", "desgrac", "vagabund", "otari", "cacet", "bund", "xerec", "xoxot", "punhet", "babac", "imbecil", "idiot"];
  const FEIO_INT = ["cu", "fdp", "pqp", "vsf", "tnc", "krl", "prr", "cuzao", "bct", "puta", "puto", "putas", "putos", "viado", "viados", "corno", "cornos"];
  const feio = t => normal(t).split(" ").some(x => FEIO_INT.includes(x) || FEIO_RAIZ.some(r => x.startsWith(r)));   // palavras de verdade parecidas (viaduto, corneta, piranha, rolinha) passam
  const stop = {
    mesa: { id: "stop", nome: "Stop", da: "do Stop", no: "no Stop", ic: "🛑", icTx: "🛑", dur: "⏳ 4 a 6 min", min: 2, max: 40, turma: true,
      como: [["🔤", "O portal sorteia uma <b>letra</b>. Escreva uma palavra com essa letra em cada categoria (ex.: letra <b>M</b>: Fruta = <b>Manga</b>, Informática = <b>Mouse</b>)."],
        ["🛑", "Preencheu tudo? Toque em <b>STOP</b>: todo mundo para de escrever. Se ninguém tocar, o tempo acaba sozinho."],
        ["👎", "Na <b>conferência</b>, toque 👎 nas respostas dos colegas que não valem (ex.: “Banana” em Animal). Com metade ou mais dos votos, vale 0."],
        ["🏆", "Resposta que <b>só você</b> escreveu: <b>10</b>. Repetida: <b>5</b>. Vazia, com outra letra ou anulada: <b>0</b>. Vence quem somar mais."]] },
    simultaneo: true,
    sabia: "Na conferência, o computador do professor comparou as palavras de todo mundo para achar as <b>repetidas</b>. Antes, ele tirou os acentos e as letras maiúsculas (“Maçã” e “maca” viram a mesma palavra): isso se chama <b>normalizar</b> o texto, e os buscadores da internet fazem a mesma coisa!",
    novo(m, s, agora, cfg) { const c = cfg || {}; m.nr = +c.crStopR || 2; m.ts = +c.crStopT || 90; m.tc = +c.crStopC || 30; m.r = -1; m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; });
      m.vez = null; m.v = 0; s.resp = {}; m.letras = embaralhar(STOP_LETRAS).slice(0, m.nr); stop.rodada(m, s); m.pz = ST_LETRA; },
    rodada(m, s) { m.r++; m.letra = m.letras[m.r]; const fixas = ["info", "prog"], resto = embaralhar(Object.keys(STOP_CATS).filter(k => !fixas.includes(k))).slice(0, 3);
      m.cats = fixas.concat(resto); m.fase = "letra"; m.stopPor = null; m.cf = {}; m.ruim = {}; m.pront = {}; m.rodPts = {}; s.resp = {}; m.v++; },
    ok1: (m, t) => { const n = normal(t); return !!n && n[0] === m.letra.toLowerCase(); },
    jogar(m, de, mv, s) { if (!ativos(m).includes(de) || typeof mv !== "string") return null;
      if (mv[0] === "r") { if (!["escrita", "parando"].includes(m.fase)) return null; let l; try { l = JSON.parse(mv.slice(1)); } catch (e) { return null; }
        if (!Array.isArray(l)) return null; s.resp = s.resp || {}; s.resp[de] = m.cats.map((_, i) => limpa(l[i])); return { vez: null, mantem: true }; }
      if (mv === "stop") { const r = (s.resp || {})[de] || []; if (m.fase !== "escrita" || !m.cats.every((_, i) => stop.ok1(m, r[i]))) return null;
        m.fase = "parando"; m.stopPor = de; m.v++; return { vez: null, prazoMs: ST_PARA }; }
      if (mv[0] === "x") { if (m.fase !== "conf") return null; const [cat, id] = mv.slice(2).split("|"); if (!m.cf[cat] || id === de) return null;
        const a = m.cf[cat].find(x => x.id === id); if (!a || a.a) return null; const k = cat + "|" + id, v = m.ruim[k] = m.ruim[k] || {};
        if (v[de]) delete v[de]; else v[de] = 1; if (!Object.keys(v).length) delete m.ruim[k]; m.v++; return { vez: null, mantem: true }; }
      if (mv === "ok") { if (m.fase !== "conf" || m.pront[de]) return null; m.pront[de] = 1; m.v++; if (ativos(m).every(id => m.pront[id])) return stop.conta(m, s); return { vez: null, mantem: true }; }
      return null; },
    confere(m, s) { m.fase = "conf"; m.cf = {}; m.cats.forEach((cat, i) => { m.cf[cat] = ativos(m).map(id => { const t = ((s.resp || {})[id] || [])[i] || "", f = feio(t);
        return { id, t: f ? "🙊" : t.trim(), a: !t.trim() ? "vazio" : f ? "feio" : !stop.ok1(m, t) ? "letra" : "" }; }); }); m.v++; },
    precisa: m => Math.max(1, Math.ceil((ativos(m).length - 1) / 2)),
    conta(m, s) { const pts = {}; ativos(m).forEach(id => { pts[id] = 0; }); const pr = stop.precisa(m);
      m.cats.forEach(cat => { const l = m.cf[cat] || [], val = l.filter(x => !x.a && Object.keys(m.ruim[cat + "|" + x.id] || {}).length < pr), cont = {};
        val.forEach(x => { const n = normal(x.t); cont[n] = (cont[n] || 0) + 1; });
        l.forEach(x => { x.p = val.includes(x) ? (cont[normal(x.t)] > 1 ? 5 : 10) : 0; if (!x.a && !val.includes(x)) x.a = "anulada"; if (pts[x.id] != null) pts[x.id] += x.p; }); });
      Object.keys(pts).forEach(id => { m.pl[id] = (m.pl[id] || 0) + pts[id]; }); m.rodPts = pts; m.fase = "res"; m.v++; return { vez: null, prazoMs: ST_RES }; },
    tempo(m, s) { if (m.fase === "letra") { m.fase = "escrita"; m.v++; return { vez: null, prazoMs: m.ts * 1000 }; }
      if (m.fase === "escrita") { m.fase = "parando"; m.stopPor = null; m.v++; return { vez: null, prazoMs: ST_PARA }; }
      if (m.fase === "parando") { stop.confere(m, s); return { vez: null, prazoMs: m.tc * 1000 }; }
      if (m.fase === "conf") return stop.conta(m, s);
      if (m.r + 1 >= m.nr) { const l = ativos(m), mx = Math.max(0, ...l.map(id => m.pl[id] || 0)); return { fim: l.filter(id => (m.pl[id] || 0) === mx), mot: "placar" }; }
      stop.rodada(m, s); return { vez: null, prazoMs: ST_LETRA }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; m.v++; if (m.fase === "conf" && ativos(m).length && ativos(m).every(x => m.pront[x])) { /* o relógio fecha a conferência */ } },
    chave: m => m.fase + "|" + m.r + "|" + m.v,
    estado: m => `rodada ${m.r + 1} de ${m.nr} · letra ${m.letra} · ${({ letra: "sorteando", escrita: "escrevendo", parando: "STOP!", conf: "conferência", res: "pontos" })[m.fase]}`,
    resumo: (m, nomes) => `${nomes} ${m.fim.ven.length > 1 ? "fizeram" : "fez"} mais pontos no Stop`,
    subFim: (m, nome, eu) => { const mx = Math.max(0, ...ativos(m).map(id => m.pl[id] || 0)); return `Você fez <b>${(m.pl || {})[eu] || 0}</b> pontos. O 1º lugar fez <b>${mx}</b>.`; },
    faixa: m => ({ letra: "Sorteando a letra…", escrita: `Escreva palavras com a letra <b>${m.letra}</b>`, parando: "🛑 STOP! Lápis no chão!", conf: "Toque 👎 nas respostas que não valem", res: "Veja os pontos da rodada" })[m.fase],
    /* ---------- desenho ---------- */
    chip(m, cat, x, u, vota) { const n = Object.keys(m.ruim[cat + "|" + x.id] || {}).length, meu = !!(m.ruim[cat + "|" + x.id] || {})[u.eu], res = m.fase === "res";
      const motivo = { vazio: "vazia", letra: `não começa com ${m.letra}`, feio: "palavrão", anulada: "anulada pela turma" }[x.a] || "";
      return `<${vota ? "button type=\"button\"" : "span"} class="st-chip${x.a ? " nao" : ""}${meu ? " meu" : ""}${x.id === u.eu ? " eu" : ""}" ${vota ? `data-x="${cat}|${x.id}"` : ""}><small>${u.esc(u.nome(x.id))}</small><b>${x.t ? u.esc(x.t) : "—"}</b>${res ? `<i class="st-p p${x.p}">${x.p}</i>` : x.a ? `<i>${motivo}</i>` : n ? `<i>👎 ${n}</i>` : ""}</${vota ? "button" : "span"}>`; },
    tela(m, u) { const eu = u.eu, mem = u.mem, rodou = mem.r !== m.r; if (rodou) { mem.r = m.r; mem.txt = m.cats.map(() => ""); mem.foco = 0; mem.fim = false; }
      const cab = `<div class="st-cab"><span class="st-letra${m.fase === "letra" ? " rola" : ""}">${m.fase === "letra" ? "?" : m.letra}</span><div><p class="cr-num">🛑 Rodada <b>${m.r + 1}</b> de ${m.nr}</p><p class="st-dica">${m.fase === "letra" ? "🎲 Sorteando a letra…" : `Todas as palavras começam com <b>${m.letra}</b>.`}</p></div></div>`;
      let corpo = "";
      if (m.fase === "letra" || m.fase === "escrita" || m.fase === "parando") { const trava = m.fase !== "escrita" || !u.joga;
        corpo = `<div class="st-form">${m.cats.map((c, i) => { const t = mem.txt[i] || "", ok = stop.ok1(m, t); return `<label class="st-lin"><span>${STOP_CATS[c]}</span><input class="st-in${t && !ok ? " erro" : ""}" data-i="${i}" maxlength="24" autocomplete="off" spellcheck="false" value="${u.esc(t)}" ${trava ? "disabled" : ""} placeholder="${m.fase === "letra" ? "" : "Começa com " + m.letra}"><i>${t ? (ok ? "✅" : "⚠️") : ""}</i></label>`; }).join("")}</div>
          ${m.fase === "parando" ? `<p class="st-parou">🛑 <b>STOP${m.stopPor ? " de " + (m.stopPor === eu ? "você" : u.esc(u.nome(m.stopPor))) : ": o tempo acabou"}!</b> Lápis no chão. Já vem a conferência…</p>`
            : m.fase === "escrita" && u.joga ? `<p class="cf-bts"><button type="button" class="btn st-stop" ${m.cats.every((_, i) => stop.ok1(m, mem.txt[i])) ? "" : "disabled"}>🛑 STOP!</button></p><p class="st-aviso">O 🛑 STOP acende quando as ${m.cats.length} respostas começam com <b>${m.letra}</b>.</p>` : ""}`; }
      else { const vota = m.fase === "conf" && u.joga && !m.pront[eu];
        corpo = `${m.fase === "conf" ? `<p class="st-aviso">👎 Toque nas respostas dos colegas que <b>não valem</b> (ex.: não é ${STOP_CATS[m.cats[2]].replace(/^\S+\s/, "").toLowerCase()}). Com <b>${stop.precisa(m)}</b> 👎 ou mais, vale 0. ${m.pront[eu] ? "✅ Você já conferiu." : ""}</p>` : `<p class="st-aviso">⭐ Só você escreveu: <b>10</b> · repetida: <b>5</b> · não vale: <b>0</b>. Nesta rodada você fez <b>${(m.rodPts || {})[eu] || 0}</b>.</p>`}
          <div class="st-conf">${m.cats.map(c => `<div class="st-cat"><p>${STOP_CATS[c]}</p><div>${(m.cf[c] || []).map(x => stop.chip(m, c, x, u, vota && x.id !== eu && !x.a)).join("")}</div></div>`).join("")}</div>
          ${vota ? `<p class="cf-bts"><button type="button" class="btn btn-ok st-pronto">✅ Já conferi</button></p>` : ""}`; }
      return `<div class="cr-stop">${cab}${corpo}<div class="cr-lado"><p class="cr-lado-t">🏆 Placar do Stop</p>${placar(m, u.nome, eu, 5)}</div></div>`; },
    ligar(b, m, u) { const mem = u.mem;
      const envia = () => { mem.sujo = false; mem.envEm = Date.now(); u.enviar("r" + JSON.stringify(mem.txt)); };
      if (m.fase === "parando" && u.joga && mem.fim !== m.r) { mem.fim = m.r; if (mem.txt.some(Boolean)) envia(); }   // STOP: manda o que estava escrito na hora
      clearInterval(mem.iv); if (m.fase === "escrita" && u.joga) mem.iv = setInterval(() => { if (!b.isConnected) return clearInterval(mem.iv); if (mem.sujo && Date.now() - (mem.envEm || 0) > 2000) envia(); }, 700);   // a cada 2 s, só se mudou
      const ins = [...b.querySelectorAll(".st-in")], bt = b.querySelector(".st-stop");
      ins.forEach(inp => { const i = +inp.dataset.i;
        inp.oninput = () => { const v = limpa(inp.value); if (v !== inp.value) inp.value = v; mem.txt[i] = v; mem.sujo = true; mem.foco = i; mem.pos = inp.selectionStart;
          const ok = stop.ok1(m, v); inp.classList.toggle("erro", !!v && !ok); inp.nextElementSibling.textContent = v ? (ok ? "✅" : "⚠️") : ""; if (bt) bt.disabled = !m.cats.every((_, k) => stop.ok1(m, mem.txt[k])); };
        inp.onfocus = () => { mem.foco = i; };
        inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); const nx = ins[i + 1]; if (nx) nx.focus(); else if (bt && !bt.disabled) bt.click(); } }; });
      if (m.fase === "escrita" && ins[mem.foco || 0] && !ins[0].disabled) setTimeout(() => { const x = ins[mem.foco || 0]; if (x && x.isConnected) { x.focus(); const p = mem.pos != null ? mem.pos : x.value.length; try { x.setSelectionRange(p, p); } catch (e) {} } }, 30);
      if (bt) bt.onclick = () => { bt.disabled = true; bt.textContent = "🛑 Parando…"; envia(); setTimeout(() => u.enviar("stop"), 150); };
      b.querySelectorAll("[data-x]").forEach(x => x.onclick = () => u.enviar("x:" + x.dataset.x));
      const pr = b.querySelector(".st-pronto"); if (pr) pr.onclick = () => { pr.disabled = true; u.enviar("ok"); }; },
    proj(m, nome) { const u = { eu: null, esc: esc0, nome, joga: false, mem: {} };
      const topo = `<div class="st-cab grande"><span class="st-letra${m.fase === "letra" ? " rola" : ""}">${m.fase === "letra" ? "?" : m.letra}</span><div><p class="cr-num">🛑 Rodada <b>${m.r + 1}</b> de ${m.nr}</p><p class="st-dica">${({ letra: "🎲 Sorteando a letra…", escrita: `Todas as palavras começam com <b>${m.letra}</b>. Quem preencher tudo pode gritar 🛑 STOP!`, parando: `🛑 <b>STOP${m.stopPor ? " de " + esc0(nome(m.stopPor)) : ": o tempo acabou"}!</b>`, conf: "👎 Conferência: a turma marca o que não vale", res: "⭐ Pontos da rodada" })[m.fase]}</p></div></div>`;
      const cats = `<div class="st-cats-p">${m.cats.map(c => `<span>${STOP_CATS[c]}</span>`).join("")}</div>`;
      const conf = ["conf", "res"].includes(m.fase) ? `<div class="st-conf">${m.cats.map(c => `<div class="st-cat"><p>${STOP_CATS[c]}</p><div>${(m.cf[c] || []).map(x => stop.chip(m, c, x, u, false)).join("")}</div></div>`).join("")}</div>` : cats;
      return `<div class="cr-p-stop">${topo}${conf}<div class="cr-lado"><p class="cr-lado-t">🏆 Placar</p>${placar(m, nome, null, 8)}</div></div>`; },
    mini: m => `<p class="cr-mini">🛑 ${m.letra}</p>`
  };


  /* ================= ✏️ DESENHE E ADIVINHE (só com figurinhas prontas) =================
     Combinado no pacote de 28/11/2026: "desenhe e adivinhe só com figurinhas prontas" (nada de desenho livre nem de texto).
     A cada rodada, um aluno é o DESENHISTA: o portal mostra 6 palavras de Informática para todos, e ele escolhe uma em segredo
     (a escolha vai só para o painel do professor). Ele monta a palavra num quadro de 6 × 4 casas, só com figurinhas prontas.
     Os colegas veem o quadro mudar ao vivo e tocam na palavra que acham que é (uma tentativa só por rodada).
     Pontos: acertou = +1 ⭐ · o desenhista ganha +2 ⭐ se metade ou mais acertou, +1 ⭐ se alguém acertou. Sem bônus de rapidez.
     Cada aluno desenha no máximo uma vez por partida. Vence quem fizer mais ⭐ (empate na frente = +3 cada).
     Fatos: as explicações são definições simples de cada termo, conferidas em 10/12/2026; as figurinhas são todas de antes da versão 12 dos emojis
     (o Windows 10 da sala mostra até a 12, ver "🧩 Emojis que o Windows 10 mostra" no padrão). */
  const DZ_PAL = [["Computador", "Máquina que recebe dados, faz contas com eles e mostra o resultado."], ["Teclado", "Peça de entrada cheia de teclas, usada para digitar letras e números."],
    ["Mouse", "Peça de entrada que move a setinha na tela e clica."], ["Impressora", "Peça de saída que passa para o papel o que está no computador."],
    ["Monitor", "Peça de saída: a tela que mostra as imagens do computador."], ["Fone de ouvido", "Peça de saída de som que você põe nos ouvidos."],
    ["Celular", "Telefone que também é um pequeno computador: tem internet, câmera e aplicativos."], ["Câmera", "Aparelho de entrada que captura fotos e vídeos."],
    ["Internet", "A grande rede que liga computadores do mundo inteiro."], ["Wi-Fi", "O jeito de ligar os aparelhos à rede sem fio, pelo ar."],
    ["Senha", "O segredo que protege a sua conta. Não se conta para ninguém!"], ["Vírus de computador", "Programa feito para atrapalhar: ele se espalha e pode estragar arquivos ou roubar dados."],
    ["E-mail", "Correio eletrônico: a mensagem chega pela internet na caixa de entrada da pessoa."], ["Nuvem", "Guardar os arquivos em computadores da internet (servidores), para abrir de qualquer lugar."],
    ["Download", "Trazer um arquivo da internet para o seu aparelho."], ["Upload", "Mandar um arquivo do seu aparelho para a internet."],
    ["Lixeira", "Para onde vão os arquivos apagados no Windows, antes de sumirem de vez."], ["Pasta", "O lugar do computador onde você organiza os arquivos."],
    ["Bateria", "Guarda a energia que faz o celular ou o notebook funcionar sem tomada."], ["Carregador", "Leva a energia da tomada até a bateria do aparelho."],
    ["Videogame", "Aparelho (ou programa) feito para jogar, ligado à TV ou portátil (de segurar na mão)."], ["Robô", "Máquina que segue um programa para fazer tarefas sozinha."],
    ["Pesquisa na internet", "Procurar uma informação num buscador, digitando palavras-chave."], ["Mensagem de texto", "Texto enviado de um aparelho para outro, como num aplicativo de conversa."],
    ["Pen drive", "Pecinha que guarda arquivos e se liga na entrada USB."], ["Notebook", "Computador portátil: tela, teclado e bateria numa peça só."],
    ["Selfie", "Foto que a pessoa tira de si mesma, quase sempre com o celular."], ["Backup", "Cópia de segurança dos arquivos, guardada em outro lugar para não perder nada."],
    ["Videochamada", "Ligação em que as pessoas conversam e se veem pela câmera."], ["Música on-line", "Ouvir música pela internet, sem precisar guardar o arquivo no aparelho."]];
  // as figurinhas (todas de antes da versão 12 dos emojis); o código de cada uma é a posição na lista, em base 36 com 2 letras
  const DZ_ABAS = [["💻", "Aparelhos", "💻 🖥️ ⌨️ 🖱️ 🖨️ 📱 📷 📹 🎧 🔋 🔌 💾 💿 📺 📡 🕹️ 🎮 🤖 ☎️ 🎤 🔊"],
    ["🌐", "Internet", "🌐 ☁️ 📶 📧 ✉️ 📨 💬 📁 📂 📄 🗑️ 🔒 🔓 🔑 🔍 🎵 🖼️ 🐛 👾 ⚠️ 🔔"],
    ["➡️", "Sinais", "➡️ ⬅️ ⬆️ ⬇️ 🔄 ➕ ➖ ❌ ✅ ❓ ❗ ⚡ 🔥 💡 ⭐ ❤️ 🚫 💯 🔢 ⏳ 🕐"],
    ["🙂", "Gente e coisas", "🙂 😀 😱 😡 😴 👀 👂 👆 ✋ 👍 🤳 🗣️ 👪 🏠 🏫 🌍 📚 ✏️ 💰 🎁 🎂 ⚽ 🍕 🐟"]];
  const DZ_FIG = []; DZ_ABAS.forEach((a, k) => a[2].split(" ").forEach(e => DZ_FIG.push([e, k])));
  const DZ_COL = 6, DZ_LIN = 4, DZ_N = DZ_COL * DZ_LIN, DZ_VAZIO = "--".repeat(DZ_N), DZ_ESC = 12000, DZ_VER = 6500, DZ_OPS = 6, DZ_R = { "3": 3, "5": 5, "8": 8 };
  const dzCod = i => i.toString(36).padStart(2, "0"), dzCasas = q => Array.from({ length: DZ_N }, (_, i) => { const c = String(q || DZ_VAZIO).slice(i * 2, i * 2 + 2); return c === "--" ? -1 : parseInt(c, 36); });
  const dzQtd = q => dzCasas(q).filter(i => i >= 0).length;
  const dzQuadro = (q, cls, edit, sel) => `<div class="dz-quadro ${cls || ""}" role="img" aria-label="quadro com ${dzQtd(q)} figurinhas">${dzCasas(q).map((f, i) => `<${edit ? `button type="button" data-c="${i}"` : "span"} class="dz-casa${f >= 0 ? " cheia" : ""}${edit && sel === i ? " sel" : ""}">${f >= 0 && DZ_FIG[f] ? DZ_FIG[f][0] : ""}</${edit ? "button" : "span"}>`).join("")}</div>`;
  const desenhe = {
    mesa: { id: "desenhe", nome: "Desenhe e adivinhe", da: "do Desenhe e adivinhe", no: "no Desenhe e adivinhe", ic: "✏️", icTx: "✏️", dur: "⏳ 4 a 7 min", min: 2, max: 40, turma: true,
      como: [["✏️", "A cada rodada, um colega é o <b>desenhista</b>: ele escolhe em segredo uma das 6 palavras e monta a palavra no quadro, <b>só com figurinhas</b> (nada de letras)."],
        ["👀", "Os outros veem o quadro mudar ao vivo e tocam na palavra que acham que é. Pense bem: é <b>uma tentativa só</b> por rodada!"],
        ["⭐", "Acertou? <b>+1 ⭐</b>. O desenhista ganha <b>+2 ⭐</b> se metade ou mais da turma acertou (ou +1 ⭐ se pelo menos um acertou)."],
        ["🏆", "Cada um desenha no máximo uma vez. No fim, vence quem tiver mais ⭐. Adivinhar rápido não dá ponto a mais: vale <b>pensar com calma</b>!"]] },
    simultaneo: true,
    sabia: "Para o computador, cada figurinha (emoji) é um <b>número</b>: o padrão <b>Unicode</b> dá um código para cada uma. É por isso que o emoji que você manda de um celular chega como o mesmo emoji em outro aparelho, mesmo que o desenho mude um pouco de um sistema para outro.",
    novo(m, s, agora, cfg) { const c = cfg || {}; m.nr = Math.min(DZ_R[c.crDesR] || 5, m.js.length); m.td = +c.crDesT || 60; m.ordem = embaralhar(m.js).slice(0, m.nr); m.r = -1;
      m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; }); m.vez = null; m.v = 0; s.w = null; desenhe.rodada(m, s); m.pz = DZ_ESC + 3000; },   // a 1ª escolha tem 3 s a mais (a turma está chegando na tela)
    rodada(m, s) { m.r++; while (m.r < m.nr && (m.fora || {})[m.ordem[m.r]]) m.r++;   // o desenhista da vez saiu: pula para o próximo
      if (m.r >= m.nr) { m.fase = "acabou"; return; }
      m.des = m.ordem[m.r]; m.ops = embaralhar(DZ_PAL.map((_, i) => i)).slice(0, DZ_OPS).map(i => DZ_PAL[i][0]); m.qd = DZ_VAZIO; m.fase = "esc";
      m.resp = {}; m.nresp = 0; m.cert = -1; m.dist = Array(DZ_OPS).fill(0); m.acert = []; m.expl = ""; m.minha = {}; m.dpts = 0; m.saiu = false; m.semEsc = false; s.w = null; s.g = {}; m.v++; },
    adiv: m => ativos(m).filter(id => id !== m.des),
    jogar(m, de, mv, s) { if (!ativos(m).includes(de) || typeof mv !== "string") return null;
      if (de === m.des) {
        if (mv[0] === "w") { const k = +mv.slice(1); if (m.fase !== "esc" || !/^w[0-5]$/.test(mv)) return null; s.w = k; m.fase = "des"; m.v++; return { vez: null, prazoMs: m.td * 1000 }; }
        if (mv[0] === "d") { const q = mv.slice(1); if (m.fase !== "des" || q.length !== DZ_N * 2 || !dzCasas(q).every(f => f === -1 || (f >= 0 && f < DZ_FIG.length)) || !/^([0-9a-z]{2}|--)+$/.test(q)) return null;
          if (q === m.qd) return null; m.qd = q; m.v++; return { vez: null, mantem: true }; }
        return null; }
      if (mv[0] === "g") { if (m.fase !== "des" || !/^g[0-5]$/.test(mv) || (s.g || {})[de] != null || !dzQtd(m.qd)) return null;   // só adivinha depois da 1ª figurinha
        s.g = s.g || {}; s.g[de] = +mv[1]; m.resp[de] = 1; m.nresp = Object.keys(m.resp).length; m.v++;
        if (desenhe.adiv(m).every(id => s.g[id] != null)) return desenhe.ver(m, s);
        return { vez: null, mantem: true }; }
      return null; },
    ver(m, s) { const w = s.w, l = desenhe.adiv(m); m.fase = "ver"; m.cert = w == null ? -1 : w; m.dist = Array(DZ_OPS).fill(0); m.minha = {};
      Object.keys(s.g || {}).forEach(id => { m.dist[s.g[id]]++; m.minha[id] = s.g[id]; });
      m.acert = w == null ? [] : l.filter(id => (s.g || {})[id] === w); m.acert.forEach(id => { m.pl[id] = (m.pl[id] || 0) + 1; });
      m.dpts = m.saiu || !m.acert.length ? 0 : m.acert.length * 2 >= l.length ? 2 : 1; if (m.dpts && m.pl[m.des] != null) m.pl[m.des] += m.dpts;
      const p = DZ_PAL.find(x => x[0] === m.ops[m.cert]); m.expl = p ? p[1] : ""; m.v++; return { vez: null, prazoMs: DZ_VER }; },
    fimJogo(m) { const l = ativos(m), mx = Math.max(0, ...l.map(id => m.pl[id] || 0)); return { fim: l.filter(id => (m.pl[id] || 0) === mx), mot: "placar" }; },
    tempo(m, s, cfg) {
      if (m.fase === "esc") { m.semEsc = true; return desenhe.ver(m, s); }   // a tela do desenhista escolhe sozinha antes do fim; se nem assim chegou (saiu, caiu a internet), a rodada passa
      if (m.fase === "des") return desenhe.ver(m, s);
      desenhe.rodada(m, s); if (m.fase === "acabou" || ativos(m).length < 2) return desenhe.fimJogo(m);
      return { vez: null, prazoMs: DZ_ESC }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; delete m.resp[id]; m.nresp = Object.keys(m.resp).length; if (id === m.des && ["esc", "des"].includes(m.fase)) m.saiu = true; m.v++; },
    chave: (m, eu) => [m.fase, m.r, eu === m.des && m.fase === "des" ? "" : m.qd + "|" + m.nresp + "|" + m.v].join("|"),
    estado: m => `rodada ${m.r + 1} de ${m.nr} · ${({ esc: "escolhendo a palavra", des: `desenhando · ${m.nresp} de ${desenhe.adiv(m).length} já tentaram`, ver: "vendo a resposta", acabou: "fim" })[m.fase] || ""}`,
    resumo: (m, nomes) => `${nomes} ${m.fim.ven.length > 1 ? "fizeram" : "fez"} mais pontos no Desenhe e adivinhe`,
    subFim: (m, nome, eu) => { const mx = Math.max(0, ...ativos(m).map(id => m.pl[id] || 0)); return `Você fez <b>${(m.pl || {})[eu] || 0}</b> ⭐. O 1º lugar fez <b>${mx}</b>.`; },
    faixa: (m, u) => m.fase === "esc" ? (u && u.eu === m.des ? "Escolha a sua palavra" : "O desenhista está escolhendo…") : m.fase === "des" ? (u && u.eu === m.des ? "Monte a palavra com figurinhas" : "Adivinhe a palavra") : "Veja a resposta",
    /* ---------- desenho ---------- */
    mem(u, m) { const k = "praca:dz:" + m.id + ":" + m.r, mem = u.mem; if (mem.r !== m.r) { mem.r = m.r; mem.q = m.qd || DZ_VAZIO; mem.fig = mem.fig == null ? 0 : mem.fig; mem.aba = mem.aba || 0; mem.w = null; mem.sujo = false;
        try { const x = sessionStorage.getItem(k); if (x != null) mem.w = +x; } catch (e) {} }   // recarregou a página no meio: a palavra escolhida volta
      mem.chaveW = k; return mem; },
    tela(m, u) { const eu = u.eu, sou = eu === m.des, nomeD = sou ? "Você" : u.esc(u.nome(m.des)), mem = desenhe.mem(u, m), tot = desenhe.adiv(m).length;
      const cab = `<p class="cr-num">✏️ Rodada <b>${m.r + 1}</b> de ${m.nr} · desenhista: <b>${nomeD}</b></p>`;
      let corpo = "";
      if (m.fase === "esc") corpo = sou && u.joga ? `<div class="dz-escolha"><p class="dz-tit">🤫 Escolha a palavra que você vai montar. <b>Ninguém vai ver a sua escolha!</b></p><div class="dz-ops">${m.ops.map((t, k) => `<button type="button" class="dz-op" data-w="${k}">${u.esc(t)}</button>`).join("")}</div>
          <p class="st-aviso">Não escolheu até o fim do tempo? O portal escolhe uma para você.</p></div>`
        : `<div class="dz-escolha"><p class="dz-tit">🤫 <b>${nomeD}</b> está escolhendo em segredo uma destas palavras. Daqui a pouco, ele vai montá-la com figurinhas!</p><div class="dz-ops">${m.ops.map(t => `<span class="dz-op">${u.esc(t)}</span>`).join("")}</div></div>`;
      else if (m.fase === "des" && sou && u.joga) { const sel = mem.fig, palavra = mem.w != null ? m.ops[mem.w] : null;
        corpo = `<p class="dz-secreta">🤫 Sua palavra: <b>${palavra ? u.esc(palavra) : "?"}</b></p>
          <div class="dz-mesa">${dzQuadro(mem.q, "", true, -1)}
            <div class="dz-paleta"><div class="dz-abas">${DZ_ABAS.map((a, k) => `<button type="button" class="dz-aba${mem.aba === k ? " on" : ""}" data-aba="${k}" title="${a[1]}">${a[0]}<small>${a[1]}</small></button>`).join("")}</div>
              <div class="dz-figs">${DZ_FIG.map((f, i) => f[1] === mem.aba ? `<button type="button" class="dz-fig${sel === i ? " on" : ""}" data-f="${i}" aria-label="figurinha ${f[0]}">${f[0]}</button>` : "").join("")}<button type="button" class="dz-fig borr${sel === -1 ? " on" : ""}" data-f="-1" title="Borracha: toque numa casa para apagar">🧽</button></div>
              <p class="dz-ajuda">1️⃣ Toque numa figurinha · 2️⃣ toque numa casa do quadro. Na mesma figurinha de novo, ela sai. <button type="button" class="pr-link dz-limpa">🗑️ Limpar o quadro</button></p></div></div>
          <p class="st-aviso">Os colegas veem o quadro ao vivo. ⭐ Você ganha <b>+2</b> se metade ou mais acertar (ou +1 se alguém acertar).</p>`; }
      else { const ver = m.fase === "ver", ja = (m.resp || {})[eu], minha = (m.minha || {})[eu], pode = m.fase === "des" && !ja && u.joga && !sou && dzQtd(m.qd) > 0;
        const ops = m.ops.map((t, k) => { const cl = ver ? (k === m.cert ? " certa" : k === minha ? " errada" : " apagada") : (u.mem.g === k && u.mem.gr === m.r ? " marcada" : "");
          return `<button type="button" class="dz-op${cl}" data-g="${k}" ${pode ? "" : "disabled"}>${u.esc(t)}${ver ? `<small>${m.dist[k]}</small>` : ""}</button>`; }).join("");
        const info = ver ? (sou ? `<div class="cr-ver ${m.dpts ? "ok" : "nao"}"><b>${m.dpts ? `✏️ Que desenho! +${m.dpts} ⭐ para você.` : "✏️ Desta vez ninguém acertou."}</b> ${m.acert.length} de ${tot} acertaram.<p>💬 <b>${u.esc(m.ops[m.cert] || "")}:</b> ${m.expl}</p></div>`
            : `<div class="cr-ver ${m.acert.includes(eu) ? "ok" : "nao"}"><b>${m.acert.includes(eu) ? "✅ Você acertou! +1 ⭐" : minha == null ? "⏱️ Você não tentou a tempo." : "❌ Não foi desta vez."}</b> ${m.saiu ? "O desenhista saiu da partida. " : m.semEsc ? "A palavra não chegou: esta rodada não vale. " : ""}${m.acert.length} de ${tot} acertaram.<p>💬 <b>${u.esc(m.ops[m.cert] || "")}:</b> ${m.expl}</p></div>`)
          : sou ? `<p class="cr-espera">✏️ O tempo de desenhar acabou.</p>` : ja ? `<p class="cr-espera">✅ Resposta enviada! <b>${m.nresp} de ${tot}</b> já tentaram.</p>` : `<p class="cr-espera">${dzQtd(m.qd) ? `👀 Que palavra é essa? Toque nela. <b>Uma tentativa só!</b>` : `⏳ Esperando a 1ª figurinha de ${nomeD}…`} · ${m.nresp} de ${tot} já tentaram.</p>`;
        corpo = `<div class="dz-jogo">${dzQuadro(m.qd, ver ? "ver" : "")}<div class="dz-ops um">${ops}</div></div>${info}`; }
      return `<div class="cr-desenhe">${cab}${corpo}<div class="cr-lado"><p class="cr-lado-t">🏆 Placar</p>${placar(m, u.nome, eu, 5)}</div></div>`; },
    ligar(b, m, u) { const mem = desenhe.mem(u, m), eu = u.eu;
      const escolhe = x => { mem.w = +x.dataset.w; try { sessionStorage.setItem(mem.chaveW, x.dataset.w); } catch (e) {} b.querySelectorAll(".dz-op").forEach(y => { y.disabled = true; }); x.classList.add("marcada"); u.enviar("w" + x.dataset.w); };
      const ws = [...b.querySelectorAll(".dz-op[data-w]")]; ws.forEach(x => x.onclick = () => escolhe(x)); clearTimeout(mem.auto);
      if (ws.length && m.prazo) mem.auto = setTimeout(() => { if (b.isConnected && !ws[0].disabled) escolhe(ws[Math.floor(Math.random() * ws.length)]); }, Math.max(0, m.prazo - u.agora - 2500));   // faltando 2,5 s, a tela escolhe sozinha (e o desenhista fica sabendo qual é)
      b.querySelectorAll(".dz-op[data-g]:not([disabled])").forEach(x => x.onclick = () => { u.mem.g = +x.dataset.g; u.mem.gr = m.r; b.querySelectorAll(".dz-op").forEach(y => { y.disabled = true; }); x.classList.add("marcada"); u.enviar("g" + x.dataset.g); });
      clearInterval(mem.iv); if (!(m.fase === "des" && eu === m.des && u.joga)) return;
      const envia = () => { mem.sujo = false; mem.envEm = Date.now(); u.enviar("d" + mem.q); };
      mem.iv = setInterval(() => { if (!b.isConnected) return clearInterval(mem.iv); if (mem.sujo && Date.now() - (mem.envEm || 0) > 900) envia(); }, 300);   // manda o quadro no máximo 1 vez por segundo (não grava a cada toque)
      const pinta = () => { b.querySelectorAll(".dz-casa").forEach((c, i) => { const f = dzCasas(mem.q)[i]; c.textContent = f >= 0 && DZ_FIG[f] ? DZ_FIG[f][0] : ""; c.classList.toggle("cheia", f >= 0); }); };
      const pinta2 = () => { b.querySelectorAll(".dz-fig").forEach(x => x.classList.toggle("on", +x.dataset.f === mem.fig)); };
      b.querySelectorAll(".dz-casa[data-c]").forEach(c => c.onclick = () => { const i = +c.dataset.c, l = dzCasas(mem.q), novo = mem.fig === -1 || l[i] === mem.fig ? -1 : mem.fig;
        l[i] = novo; mem.q = l.map(f => f < 0 ? "--" : dzCod(f)).join(""); mem.sujo = true; pinta(); c.classList.add("pulo"); setTimeout(() => c.classList.remove("pulo"), 250); });
      b.querySelectorAll(".dz-fig").forEach(x => x.onclick = () => { mem.fig = +x.dataset.f; pinta2(); });
      b.querySelectorAll(".dz-aba").forEach(x => x.onclick = () => { mem.aba = +x.dataset.aba; b.querySelectorAll(".dz-aba").forEach(y => y.classList.toggle("on", y === x));
        b.querySelector(".dz-figs").innerHTML = DZ_FIG.map((f, i) => f[1] === mem.aba ? `<button type="button" class="dz-fig${mem.fig === i ? " on" : ""}" data-f="${i}" aria-label="figurinha ${f[0]}">${f[0]}</button>` : "").join("") + `<button type="button" class="dz-fig borr${mem.fig === -1 ? " on" : ""}" data-f="-1" title="Borracha: toque numa casa para apagar">🧽</button>`;
        b.querySelectorAll(".dz-fig").forEach(y => y.onclick = () => { mem.fig = +y.dataset.f; pinta2(); }); });
      const lp = b.querySelector(".dz-limpa"); if (lp) lp.onclick = () => { if (lp.dataset.ok) { mem.q = DZ_VAZIO; mem.sujo = true; pinta(); lp.textContent = "🗑️ Limpar o quadro"; delete lp.dataset.ok; } else { lp.dataset.ok = 1; lp.textContent = "🗑️ Limpar tudo? Toque de novo"; setTimeout(() => { if (lp.isConnected) { lp.textContent = "🗑️ Limpar o quadro"; delete lp.dataset.ok; } }, 3000); } }; },
    proj(m, nome) { const ver = m.fase === "ver", tot = desenhe.adiv(m).length, mx = Math.max(1, ...m.dist);
      const topo = `<p class="cr-num">✏️ Rodada <b>${m.r + 1}</b> de ${m.nr} · desenhista: <b>${esc0(nome(m.des))}</b></p>`;
      const meio = m.fase === "esc" ? `<p class="cr-p-cont">🤫 <b>${esc0(nome(m.des))}</b> está escolhendo em segredo uma destas palavras…</p>` : dzQuadro(m.qd, "grande" + (ver ? " ver" : ""));
      const ops = `<div class="dz-ops um">${m.ops.map((t, k) => `<div class="dz-op${ver ? (k === m.cert ? " certa" : " apagada") : ""}">${esc0(t)}${ver ? `<span class="cr-barra"><i style="width:${Math.round(m.dist[k] / mx * 100)}%"></i></span><small>${m.dist[k]}</small>` : ""}</div>`).join("")}</div>`;
      return `<div class="cr-p-desenhe">${topo}<div class="dz-jogo">${meio}${ops}</div>${ver ? `<p class="cr-p-expl">💬 <b>${esc0(m.ops[m.cert] || "")}:</b> ${m.expl} <b>${m.acert.length} de ${tot}</b> acertaram.</p>` : m.fase === "des" ? `<p class="cr-p-cont"><b>${m.nresp}</b> de ${tot} já tentaram</p>` : ""}
        <div class="cr-lado"><p class="cr-lado-t">🏆 Placar</p>${placar(m, nome, null, 8)}</div></div>`; },
    mini: m => `<p class="cr-mini">✏️ ${dzCasas(m.qd).filter(f => f >= 0).slice(0, 6).map(f => DZ_FIG[f][0]).join("")}</p>`
  };


  /* ================= ✊ TORNEIO DE PEDRA, PAPEL E TESOURA (chave de eliminação, a turma toda) =================
     Combinado no pacote de 28/11/2026: "o torneio" do coreto; pedido de 10/12/2026: pedra, papel e tesoura com chave de eliminação, a chave no projetor.
     O portal sorteia a CHAVE (como numa Copa): duplas se enfrentam e quem vence passa para a próxima rodada, até a final.
     Se o número de jogadores não fecha a chave (ex.: 6), alguns PASSAM DIRETO na 1ª rodada (sorteados), e nunca dois "passa direto" se enfrentam.
     Todas as partidas da rodada acontecem AO MESMO TEMPO: cada um escolhe ✊ ✋ ✌️ em segredo (a escolha fica só no painel do professor até os dois escolherem).
     Empate: joga de novo. Não escolheu a tempo: o outro ganha a jogada. Nenhum dos dois escolheu: sorteio. Saiu do torneio: o adversário passa (W.O.).
     Cada partida é "melhor de 3" ⭐ (2 vitórias) ou "quem vencer a 1ª" (painel). Depois de 9 jogadas sem decidir, o sorteio decide (para não travar).
     Pontos: o campeão ganha os de vitória e conta 1 vitória no projetor; todos que jogaram até o fim, os de "jogou até o fim". */
  const TR_IC = ["✊", "✋", "✌️"], TR_NOME = ["pedra", "papel", "tesoura"], TR_GANHA = [2, 0, 1];   // pedra ganha da tesoura, papel da pedra, tesoura do papel
  const TR_VER = 3800, TR_CHAVE = 5000, TR_MAXJ = 9;
  const trRodNome = n => n === 1 ? "Final" : n === 2 ? "Semifinal" : n === 4 ? "Quartas de final" : n === 8 ? "Oitavas de final" : null;   // n = partidas da rodada
  const trNomeR = (m, r) => trRodNome(Math.pow(2, m.nr - r - 1)) || `${r + 1}ª rodada`;
  const torneio = {
    mesa: { id: "torneio", nome: "Torneio de pedra, papel e tesoura", da: "do Torneio", no: "no Torneio", ic: "✊", icTx: "✊🏆", dur: "⏳ 3 a 6 min", min: 2, max: 40, turma: true,
      como: [["🏆", "O portal sorteia a <b>chave</b>, como numa Copa: você enfrenta um colega e quem vence passa para a próxima rodada, até a <b>final</b>."],
        ["🤫", "Escolha ✊ pedra, ✋ papel ou ✌️ tesoura <b>em segredo</b>. A escolha só aparece quando os dois escolherem. ✊ ganha de ✌️, ✌️ ganha de ✋ e ✋ ganha de ✊."],
        ["🔁", "Empate? Joga de novo. Não escolheu a tempo? O colega ganha a jogada. Se faltar gente para fechar a chave, alguém <b>passa direto</b> na 1ª rodada (sorteio)."],
        ["📽️", "Perdeu? Continue de olho: a chave aparece na sua tela e no projetor. O <b>campeão</b> ganha os pontos de vitória; quem jogou até o fim também ganha."]] },
    simultaneo: true,
    sabia: "A chave do torneio é um tipo de <b>árvore</b>, uma estrutura que a Computação usa muito: cada partida é um galho, e o vencedor sobe até a final. Com 32 jogadores, bastam <b>5 rodadas</b> para achar o campeão, porque a cada rodada a turma cai pela <b>metade</b> (32 → 16 → 8 → 4 → 2 → 1).",
    novo(m, s, agora, cfg) { const c = cfg || {}, n = m.js.length; m.tj = +c.crTorT || 15; m.alvo = c.crTorM === "1" ? 1 : 2; let P = 2; while (P < n) P *= 2;
      m.nr = Math.log2(P); m.vez = null; m.v = 0; m.jg = 0; m.r = 0; m.ch = {}; s.e = {};
      const ids = embaralhar(m.js), byes = P - n, l = Array(P / 2).fill(null);   // os primeiros "byes" sorteados passam direto (cada um enfrenta uma vaga vazia)
      // quem passa direto fica espalhado na chave (um por dupla de partidas, quando dá), para encontrar quem jogou, e não outro que passou direto
      const pos = embaralhar(Array.from({ length: P / 4 || 1 }, (_, k) => k * 2)).concat(embaralhar(Array.from({ length: P / 4 }, (_, k) => k * 2 + 1))).slice(0, byes);
      pos.forEach((q, i) => { l[q] = torneio.partida(ids[i], null); }); let k = byes; for (let i = 0; i < l.length; i++) if (!l[i]) { l[i] = torneio.partida(ids[k], ids[k + 1]); k += 2; }
      m.ch["0"] = l; m.fase = "chave"; m.ja = {}; m.pz = TR_CHAVE + 3000; torneio.decide(m); },
    partida: (a, b) => ({ a, b: b || "", pa: 0, pb: 0, ven: b ? "" : a, j: 0, ult: null, wo: b ? "" : "bye" }),
    atual: m => m.ch[String(m.r)] || [],
    abertas: m => torneio.atual(m).filter(p => !p.ven),
    minha: (m, id) => torneio.atual(m).find(p => p.a === id || p.b === id),
    decide(m) { torneio.atual(m).forEach(p => { if (p.ven) return; const fa = (m.fora || {})[p.a], fb = (m.fora || {})[p.b]; if (fa || fb) { p.ven = fa && fb ? "" : fa ? p.b : p.a; p.wo = "saiu"; if (fa && fb) p.ven = p.a; } }); },
    jogar(m, de, mv, s) { if (m.fase !== "esc" || !/^e[0-2]$/.test(mv) || !ativos(m).includes(de)) return null; const p = torneio.minha(m, de); if (!p || p.ven || (s.e || {})[de] != null) return null;
      s.e = s.e || {}; s.e[de] = +mv[1]; m.ja[de] = 1; m.v++;
      if (torneio.abertas(m).every(q => s.e[q.a] != null && s.e[q.b] != null)) return torneio.resolve(m, s);   // todas as partidas da rodada já escolheram: mostra na hora
      return { vez: null, mantem: true }; },
    resolve(m, s) { const e = s.e || {}; m.jg++;
      torneio.abertas(m).forEach(p => { const ka = e[p.a] != null ? e[p.a] : -1, kb = e[p.b] != null ? e[p.b] : -1; p.j++; let v = null, sorteio = false;
        if (ka < 0 && kb < 0) { v = Math.random() < .5 ? "a" : "b"; sorteio = true; }   // nenhum dos dois escolheu: sorteio (para não travar)
        else if (ka < 0) v = "b"; else if (kb < 0) v = "a"; else if (ka !== kb) v = TR_GANHA[ka] === kb ? "a" : "b";
        if (!v && p.j >= TR_MAXJ) { v = Math.random() < .5 ? "a" : "b"; sorteio = true; }
        if (v === "a") p.pa++; else if (v === "b") p.pb++;
        p.ult = { a: ka, b: kb, v: v || "", s: sorteio ? 1 : 0 };
        if (p.pa >= m.alvo) p.ven = p.a; else if (p.pb >= m.alvo) p.ven = p.b; });
      s.e = {}; m.ja = {}; m.fase = "ver"; m.v++; return { vez: null, prazoMs: TR_VER }; },
    proxRodada(m) { const l = torneio.atual(m), nova = []; for (let i = 0; i < l.length; i += 2) nova.push(torneio.partida(l[i].ven, l[i + 1] ? l[i + 1].ven : null));
      m.r++; m.ch[String(m.r)] = nova; torneio.decide(m); m.fase = "chave"; m.v++; },
    campeao: m => m.r === m.nr - 1 && torneio.atual(m)[0] && torneio.atual(m)[0].ven,
    tempo(m, s) {
      if (m.fase === "esc") return torneio.resolve(m, s);
      if (m.fase === "ver" || m.fase === "chave") {
        const c = torneio.campeao(m); if (c) return { fim: [c], mot: "torneio" };
        if (!torneio.abertas(m).length) { torneio.proxRodada(m); const c2 = torneio.campeao(m); if (c2) return { fim: [c2], mot: "torneio" }; return { vez: null, prazoMs: TR_CHAVE }; }
        m.fase = "esc"; m.ja = {}; m.v++; return { vez: null, prazoMs: m.tj * 1000 }; }
      return { vez: null, prazoMs: m.tj * 1000 }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; if (s && s.e) delete s.e[id]; torneio.decide(m); m.v++; },
    estado: m => `${trNomeR(m, m.r)} · ${torneio.abertas(m).length} de ${torneio.atual(m).filter(p => p.b).length} partidas jogando · ${({ chave: "chave nova", esc: "escolhendo", ver: "mostrando" })[m.fase] || ""}`,
    resumo: (m, nomes) => `${nomes} ${m.fim.ven.length > 1 ? "foram campeões" : "foi campeão"} do Torneio de pedra, papel e tesoura`,
    subFim: (m, nome, eu) => { const c = (m.fim.ven || [])[0], ate = torneio.chegou(m, eu);
      return c === eu ? `🏆 Você é o <b>campeão</b> do torneio da turma!` : `🏆 Campeão: <b>${nome(c)}</b>. ${ate != null ? `Você chegou até: <b>${ate}</b>.` : ""}`; },
    chegou(m, id) { let ult = null; for (let r = 0; r <= m.r; r++) { const p = (m.ch[String(r)] || []).find(q => q.a === id || q.b === id); if (p && p.b) ult = trNomeR(m, r); } return ult; },
    faixa: (m, u) => { const p = u && torneio.minha(m, u.eu); return m.fase === "chave" ? `${trNomeR(m, m.r)}: veja a chave` : m.fase === "ver" ? "Veja quem venceu a jogada" : p && !p.ven && u.joga ? "Escolha ✊ ✋ ✌️ em segredo" : "Acompanhe as partidas"; },
    /* ---------- desenho ---------- */
    lado(p, k, nome, eu, ver) { const id = p[k], ult = p.ult, ch = ult ? ult[k] : -1, ganhou = p.ven && p.ven === id;
      return `<span class="tr-lad${id === eu ? " eu" : ""}${ganhou ? " ven" : p.ven ? " perd" : ""}"><b>${id ? esc0(nome(id)) + (id === eu ? " (você)" : "") : "—"}</b>${ver && ult && p.b ? `<i class="tr-esc">${ch >= 0 ? TR_IC[ch] : "⏱️"}</i>` : ""}<em>${p.b ? (k === "a" ? p.pa : p.pb) : ""}</em></span>`; },
    cartao(m, p, nome, eu) { const ver = m.fase === "ver" || !!p.ven, j = !p.ven && m.fase === "esc";
      if (!p.b) return `<div class="tr-par bye">${torneio.lado(p, "a", nome, eu, false)}<small>➡️ passou direto (sem adversário)</small></div>`;
      return `<div class="tr-par${p.ven ? " feita" : ""}${p.a === eu || p.b === eu ? " minha" : ""}">${torneio.lado(p, "a", nome, eu, ver)}${torneio.lado(p, "b", nome, eu, ver)}
        <small>${p.ven ? (p.wo === "saiu" ? "🏳️ W.O. (o colega saiu)" : "🏆 " + esc0(nome(p.ven)) + " passa") : j ? `${(m.ja || {})[p.a] ? "✅" : "⏳"} ${(m.ja || {})[p.b] ? "✅" : "⏳"} escolhendo…` : p.ult && !p.ult.v ? "🔁 empate: joga de novo" : p.ult && p.ult.s ? "🎲 decidido no sorteio" : ""}</small></div>`; },
    arvore(m, nome, eu, desde) { let cols = "";
      for (let r = desde; r < m.nr; r++) { const l = m.ch[String(r)], n = Math.pow(2, m.nr - r - 1);
        cols += `<div class="tr-col${r === m.r ? " agora" : ""}"><p class="tr-col-t">${trNomeR(m, r)}</p><div class="tr-col-l">${(l || Array.from({ length: n }, () => null)).map(p => p ? torneio.cartao(m, p, nome, eu) : `<div class="tr-par vazio"><span class="tr-lad"><b>?</b></span><span class="tr-lad"><b>?</b></span></div>`).join("")}</div></div>`; }
      const c = torneio.campeao(m); return `<div class="tr-arv">${cols}<div class="tr-col camp"><p class="tr-col-t">🏆 Campeão</p><div class="tr-col-l"><div class="tr-taca">${c ? `🏆<b>${esc0(nome(c))}</b>` : "🏆<b>?</b>"}</div></div></div></div>`; },
    desde: m => Math.max(0, m.nr - 4),   // a árvore mostra só as rodadas de até 8 partidas (oitavas, quartas, semi e final); rodada maior aparece em cartões
    tela(m, u) { const eu = u.eu, p = torneio.minha(m, eu), mem = u.mem, nome = u.nome, rodada = trNomeR(m, m.r);
      if (mem.jg !== m.jg) { mem.jg = m.jg; mem.k = null; }
      let meu = "";
      if (!p) meu = (m.fora || {})[eu] ? "" : `<p class="tr-msg">👀 ${torneio.chegou(m, eu) ? `Você chegou até: <b>${torneio.chegou(m, eu)}</b>. ` : ""}Acompanhe a chave: quem vai ser o campeão?</p>`;
      else if (!p.b) meu = `<p class="tr-msg ok">➡️ Você <b>passou direto</b> nesta rodada (não tinha adversário). Espere a ${trNomeR(m, m.r + 1)}!</p>`;
      else { const sou = p.a === eu ? "a" : "b", ele = sou === "a" ? "b" : "a", outro = p[ele], ult = p.ult, ja = (m.ja || {})[eu], vs = `<p class="tr-vs"><span class="eu">Você <b>${sou === "a" ? p.pa : p.pb}</b></span><i>×</i><span><b>${sou === "a" ? p.pb : p.pa}</b> ${esc0(nome(outro))}</span></p><p class="tr-alvo">${rodada} · ${m.alvo === 2 ? "melhor de 3 (vence quem fizer 2)" : "quem vencer a 1ª jogada passa"}</p>`;
        const rev = ult && (m.fase === "ver" || p.ven) ? `<div class="tr-rev"><span>${ult[sou] >= 0 ? TR_IC[ult[sou]] : "⏱️"}<small>você</small></span><b>×</b><span>${ult[ele] >= 0 ? TR_IC[ult[ele]] : "⏱️"}<small>${esc0(nome(outro))}</small></span></div>
          <p class="tr-res">${!ult.v ? "🔁 Empate! Vão jogar de novo." : ult.v === sou ? (ult.s ? "🎲 O sorteio deu a jogada para você." : ult[ele] < 0 ? `✅ Ponto seu: ${esc0(nome(outro))} não escolheu a tempo.` : `✅ Ponto seu! ${TR_IC[ult[sou]]} ganha de ${TR_IC[ult[ele]]}.`) : (ult.s ? `🎲 O sorteio deu a jogada para ${esc0(nome(outro))}.` : ult[sou] < 0 ? "⏱️ Você não escolheu a tempo: ponto do colega." : `❌ Ponto de ${esc0(nome(outro))}: ${TR_IC[ult[ele]]} ganha de ${TR_IC[ult[sou]]}.`)}</p>` : "";
        if (p.ven) meu = `<div class="tr-meu">${vs}${rev}<p class="tr-msg ${p.ven === eu ? "ok" : "nao"}">${p.ven === eu ? (p.wo === "saiu" ? `🏳️ ${esc0(nome(outro))} saiu: você passa!` : "🎉 <b>Você venceu esta partida!</b>") + (m.r < m.nr - 1 ? ` Espere a ${trNomeR(m, m.r + 1)}.` : "") : "💪 Desta vez não deu. Fique de olho na chave e torça!"}</p></div>`;
        else if (m.fase === "esc" && u.joga) meu = `<div class="tr-meu">${vs}${ja ? `<p class="tr-msg">✅ Você escolheu ${mem.k != null ? TR_IC[mem.k] : ""} <b>em segredo</b>. ${(m.ja || {})[outro] ? `${esc0(nome(outro))} também já escolheu!` : `Esperando ${esc0(nome(outro))}…`}</p>`
            : `<div class="tr-bts">${TR_IC.map((ic, k) => `<button type="button" class="tr-bt" data-e="${k}"><span>${ic}</span>${TR_NOME[k]}</button>`).join("")}</div>`}</div>`;
        else meu = `<div class="tr-meu">${vs}${rev || `<p class="tr-msg">🏁 Prepare-se: a partida já vai começar!</p>`}</div>`; }
      return `<div class="cr-torneio"><p class="cr-num">✊ <b>${rodada}</b> · ${torneio.abertas(m).length} partida${torneio.abertas(m).length === 1 ? "" : "s"} em jogo</p>${meu}
        <details class="tr-ver-chave"${p && p.b && !p.ven ? "" : " open"}><summary>🏆 Ver a chave do torneio</summary>${m.r < torneio.desde(m) ? `<p class="tr-msg">A ${trNomeR(m, m.r)} tem ${torneio.atual(m).length} partidas: a chave mostra a partir das ${trNomeR(m, torneio.desde(m)).toLowerCase()}.</p>` : ""}${torneio.arvore(m, nome, eu, torneio.desde(m))}</details></div>`; },
    ligar(b, m, u) { b.querySelectorAll(".tr-bt").forEach(x => x.onclick = () => { u.mem.k = +x.dataset.e; u.mem.jg = m.jg; b.querySelectorAll(".tr-bt").forEach(y => { y.disabled = true; }); x.classList.add("on"); u.enviar("e" + x.dataset.e); }); },
    proj(m, nome) { const atual = torneio.atual(m).filter(p => p.b), grande = m.r < torneio.desde(m);
      return `<div class="cr-p-torneio"><p class="cr-num">✊ <b>${trNomeR(m, m.r)}</b> · ${m.alvo === 2 ? "melhor de 3" : "quem vencer a 1ª passa"} · ${torneio.abertas(m).length} de ${atual.length} partida${atual.length === 1 ? "" : "s"} em jogo</p>
        ${grande ? `<div class="tr-grade">${atual.map(p => torneio.cartao(m, p, nome, null)).join("")}</div><p class="tr-msg">➡️ Os vencedores desta rodada vão para a chave abaixo.</p>` : ""}
        ${torneio.arvore(m, nome, null, torneio.desde(m))}</div>`; },
    mini: m => `<p class="cr-mini">✊ ${trNomeR(m, m.r)}</p>`
  };


  /* ================= 👾 CHEFÃO DA TURMA: o Rei Vírus (a turma toda do mesmo lado) =================
     Aprovado pelo professor em 10/12/2026. O Rei Vírus (personagem nosso, o mesmo do 🤖 Byte: a Aventura) invadiu a praça.
     Cada pergunta (banco do ❓ Quiz da dupla) aparece para todos ao mesmo tempo, respondida em segredo, como no 🧠 Quiz da turma.
     Cada acerto é um GOLPE: tira 1 de vida do chefão. Se MENOS da metade acertar, o chefão ataca e a turma perde um ❤️ (são 3).
     A vida do chefão cresce com o tamanho da turma: jogadores × perguntas × (60% ⭐ · 45% fácil · 75% difícil).
     Vitória da turma: zerou a vida = missão cumprida (nivel 2) · tirou metade ou mais = em parte (1) · senão = jogou até o fim (0).
     Os 3 ❤️ acabaram? O chefão foge com o que sobrou de vida (a partida acaba ali; ninguém "morre").
     No placar, cada um vê quantos golpes deu (sem bônus de rapidez). */
  const CH_N = { curto: 6, normal: 8, longo: 10 }, CH_F = { facil: .45, normal: .6, dificil: .75 }, CH_COR = 3;
  const chefao = {
    mesa: { id: "chefao", nome: "Chefão da turma", da: "do Chefão da turma", no: "no Chefão da turma", ic: "👾", icTx: "👾", dur: "⚡ 3 a 5 min", min: 2, max: 40, turma: true,
      como: [["👾", "O <b>Rei Vírus</b> invadiu o servidor! A turma toda luta junta contra ele, <b>do mesmo lado</b>."],
        ["👆", "A pergunta aparece para todos ao mesmo tempo. Cada resposta certa é um <b>golpe</b>: tira 1 de vida do chefão."],
        ["❤️", "Se <b>menos da metade</b> da turma acertar, o chefão ataca e vocês perdem um ❤️. Se os 3 ❤️ acabarem, ele foge!"],
        ["🏆", "Zerou a vida dele? <b>Missão cumprida</b> para todos! Responder rápido não dá golpe a mais: pense com calma!"]] },
    simultaneo: true, coop: true, meta: "zerar a vida do Rei Vírus",
    titulos: [["💪", "O REI VÍRUS ESCAPOU… MAS VOCÊS LUTARAM ATÉ O FIM!"], ["👍", "VOCÊS DEIXARAM O REI VÍRUS FRACO!"], ["🏆", "REI VÍRUS DERROTADO! MISSÃO CUMPRIDA, TURMA!"]],
    sabia: "Nos jogos, a <b>barra de vida</b> do chefão é só um número guardado na memória do computador. Cada golpe é uma <b>subtração</b>, e a barra é desenhada de novo na tela, do tamanho do número que sobrou.",
    novo(m, s, agora, cfg) { const c = cfg || {}; quizt.novo(m, s, agora, Object.assign({}, c, { crQuiz: c.crChefe || "normal" }));
      s.qz = P.mesasCoop.perguntas(CH_N[c.crChefe] || 8); m.n = s.qz.length; m.i = -1; quizt.proxima(m, s); m.vmax = Math.max(4, Math.ceil(m.js.length * m.n * (CH_F[c.crChefeF] || .6))); m.vida = m.vmax; m.cor = CH_COR; m.golpe = 0; m.ataque = false; m.ultI = -1; },
    efeito(m) { if (m.fase !== "ver" || m.ultI === m.i) return; m.ultI = m.i; const tot = ativos(m).length; m.golpe = m.acert.length; m.vida = Math.max(0, m.vida - m.golpe);
      m.ataque = m.vida > 0 && m.golpe * 2 < tot; if (m.ataque) m.cor = Math.max(0, m.cor - 1); },
    nivel: m => m.vida <= 0 ? 2 : m.vida * 2 <= m.vmax ? 1 : 0,
    jogar(m, de, mv, s, cfg) { const x = quizt.jogar(m, de, mv, s, cfg); chefao.efeito(m); return x; },
    tempo(m, s, cfg) {
      if (m.fase === "perg") { const x = quizt.ver(m, s); chefao.efeito(m); return x; }
      if (m.vida <= 0 || m.cor <= 0 || m.i + 1 >= m.n) return { fim: ativos(m), mot: "chefao", nivel: chefao.nivel(m) };
      quizt.proxima(m, s); m.minha = {}; m.ataque = false; m.golpe = 0; return { vez: null, prazoMs: ((cfg || {}).crTempo || 20) * 1000 }; },
    sai: quizt.sai,
    estado: m => `pergunta ${m.i + 1} de ${m.n} · vida ${m.vida} de ${m.vmax} · ${"❤️".repeat(m.cor)}${m.fase === "perg" ? ` · ${m.nresp} de ${ativos(m).length} responderam` : ""}`,
    resumo: m => m.vida <= 0 ? "A turma derrotou o Rei Vírus no Chefão da turma" : `A turma tirou ${m.vmax - m.vida} de ${m.vmax} de vida do Rei Vírus`,
    subFim: (m, nome, eu) => `👾 A turma tirou <b>${m.vmax - m.vida} de ${m.vmax}</b> de vida do Rei Vírus. Você deu <b>${(m.pl || {})[eu] || 0}</b> golpe${((m.pl || {})[eu] || 0) === 1 ? "" : "s"}.`,
    faixa: m => m.fase === "perg" ? "Acerte para dar um golpe!" : m.ataque ? "O chefão atacou!" : "Veja o golpe da turma",
    /* ---------- desenho ---------- */
    arena(m, grande) { const pv = Math.round(m.vida / m.vmax * 100), ver = m.fase === "ver", px = P.pixelByte && P.pixelByte.svg ? P.pixelByte.svg("rei", grande ? 9 : 6, 'class="ch-rei-svg" role="img" aria-label="Rei Vírus"') : "<span style=\"font-size:4rem\">👾</span>";
      return `<div class="ch-arena${grande ? " grande" : ""}"><div class="ch-rei${ver && m.golpe ? " leva" : ""}${m.vida <= 0 ? " caiu" : ""}">${px}${ver && m.golpe ? `<b class="ch-dano">−${m.golpe}</b>` : ""}</div>
        <div class="ch-info"><p class="ch-nome">👾 Rei Vírus</p><div class="ch-barra" role="progressbar" aria-valuenow="${m.vida}" aria-valuemax="${m.vmax}"><i style="width:${pv}%" class="${pv <= 25 ? "fraco" : pv <= 50 ? "meio" : ""}"></i><span>${m.vida} / ${m.vmax}</span></div>
          <p class="ch-cor">Turma: ${"❤️".repeat(m.cor)}${"🖤".repeat(CH_COR - m.cor)}</p>
          <p class="ch-msg">${!ver ? "⚔️ Cada resposta certa é um golpe!" : m.vida <= 0 ? `💥 <b>${m.golpe} golpe${m.golpe === 1 ? "" : "s"}!</b> O Rei Vírus caiu!` : m.ataque ? `💥 ${m.golpe} golpe${m.golpe === 1 ? "" : "s"}… mas menos da metade acertou: <b>o chefão atacou!</b> A turma perdeu um ❤️.` : `💥 <b>${m.golpe} golpe${m.golpe === 1 ? "" : "s"}!</b> Metade ou mais acertou: o chefão não conseguiu atacar.`}</p></div></div>`; },
    tela(m, u) { return `<div class="cr-chefao">${chefao.arena(m, false)}${quizt.tela(m, u).replace("🏆 Placar do quiz", "⚔️ Golpes de cada um").replace("✅ Você acertou! +1 ⭐", "✅ Você acertou! Foi um golpe! ⚔️")}</div>`; },
    ligar: (b, m, u) => quizt.ligar(b, m, u),
    proj(m, nome) { return `<div class="cr-chefao">${chefao.arena(m, true)}${quizt.proj(m, nome).replace("🏆 Placar", "⚔️ Golpes")}</div>`; },
    mini: m => `<p class="cr-mini">👾 ${m.vida}/${m.vmax}</p>`
  };


  /* ================= 🖼️ MURAL DE PIXELS (a turma toda copia um desenho, cada um com o seu pedaço) =================
     Aprovado pelo professor em 10/12/2026: copiar juntos um desenho modelo, NUNCA desenho livre (para não sair nada impróprio).
     Os modelos são os personagens nossos em pixel art (js/pixel-byte.js): o robô Byte, o Rei Vírus, o Bug e o Portal.
     Os quadradinhos coloridos do modelo são divididos entre os jogadores, em faixas (cada um tem o seu pedaço, marcado na tela).
     Só dá para pintar os quadradinhos do desenho (o fundo fica vazio). Terminou a sua parte sem erro? Pode AJUDAR: pintar o que ainda está errado
     ou vazio no pedaço dos colegas. Quem sai da partida deixa o pedaço livre para todos. Pacote a cada 1,2 s (não grava a cada toque).
     Fim: ficou igual ao modelo (100%) = missão cumprida · metade ou mais = em parte · senão = jogou até o fim. */
  const MU_MOD = { byte: "o robô Byte", rei: "o Rei Vírus", bug: "o Bug", portal: "o Portal" }, MU_T = { "2": 120, "3": 180, "4": 240 };
  const muGrade = mod => ((P.pixelByte || {}).grades || {})[mod] || ["KK", "KK"];
  const muPal = mod => { const l = []; muGrade(mod).join("").split("").forEach(c => { if (c !== "." && !l.includes(c)) l.push(c); }); return l; };
  const muCor = c => (((P.pixelByte || {}).cores || {})[c]) || "#888";
  const muAlvo = mod => muGrade(mod).join("");
  const mural = {
    mesa: { id: "mural", nome: "Mural de pixels", da: "do Mural de pixels", no: "no Mural de pixels", ic: "🖼️", icTx: "🖼️", dur: "⏳ 2 a 4 min", min: 2, max: 40, turma: true,
      como: [["🖼️", "A turma toda vai copiar <b>um desenho</b> em pixel art, quadradinho por quadradinho. Cada pixel é um quadradinho colorido da tela."],
        ["🧩", "Cada um tem <b>o seu pedaço</b> do desenho (ele aparece destacado). Escolha a cor igual à do modelo e toque (ou arraste) nos quadradinhos."],
        ["🤝", "Terminou a sua parte sem erro? <b>Ajude os colegas</b>: você pode pintar o que ainda falta no pedaço deles."],
        ["🏆", "Ficou igualzinho ao modelo antes do tempo acabar? <b>Missão cumprida</b> para todos!"]] },
    simultaneo: true, coop: true, meta: "deixar o mural igualzinho ao modelo",
    titulos: [["💪", "O MURAL NÃO FICOU PRONTO… MAS VOCÊS PINTARAM ATÉ O FIM!"], ["👍", "MAIS DA METADE DO MURAL PRONTA!"], ["🏆", "MURAL PRONTO! MISSÃO CUMPRIDA, TURMA!"]],
    sabia: "Cada pixel da tela é formado por três luzinhas: <b>vermelha, verde e azul</b> (RGB, do inglês <i>red, green, blue</i>). Misturando a força de cada uma, a tela forma todas as cores que você vê!",
    novo(m, s, agora, cfg) { const ks = Object.keys(MU_MOD); m.mod = ks[Math.floor(Math.random() * ks.length)]; const g = muGrade(m.mod); m.w = g[0].length; m.h = g.length;
      const al = muAlvo(m.mod); m.mu = al.replace(/[^.]/g, "0"); m.donos = embaralhar(m.js); m.nalvo = al.replace(/\./g, "").length; m.ok = 0; m.pct = 0; m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; });
      m.vez = null; m.v = 0; m.T = MU_T[(cfg || {}).crMural] || 180; m.pz = m.T * 1000 + 3000; m.fase = "pinta"; },
    // dono de cada quadradinho do desenho: os quadradinhos coloridos, em ordem, divididos em faixas iguais
    dono(m, i) { const al = muAlvo(m.mod); if (al[i] === ".") return null; let k = 0; for (let j = 0; j < i; j++) if (al[j] !== ".") k++; return m.donos[Math.floor(k * m.donos.length / m.nalvo)]; },
    donosDe(m) { const al = muAlvo(m.mod), d = []; let k = 0; for (let i = 0; i < al.length; i++) { if (al[i] === ".") { d.push(null); continue; } d.push(m.donos[Math.floor(k * m.donos.length / m.nalvo)]); k++; } return d; },
    minhaOk(m, id, d) { const al = muAlvo(m.mod); d = d || mural.donosDe(m); return d.every((x, i) => x !== id || m.mu[i] === al[i]); },
    pode(m, id, i, d) { const al = muAlvo(m.mod); if (al[i] === "." || i >= al.length) return false; const x = d[i]; return x === id || !!(m.fora || {})[x] || (m.mu[i] !== al[i] && mural.minhaOk(m, id, d)); },
    conta(m) { const al = muAlvo(m.mod); let ok = 0; for (let i = 0; i < al.length; i++) if (al[i] !== "." && m.mu[i] === al[i]) ok++; m.ok = ok; m.pct = Math.round(ok / m.nalvo * 100); },
    jogar(m, de, mv, s) { if (m.fase !== "pinta" || typeof mv !== "string" || mv.length > 600 || !ativos(m).includes(de)) return null; const al = muAlvo(m.mod), pal = muPal(m.mod), d = mural.donosDe(m), t = m.mu.split(""); let n = 0;
      mv.split("|").slice(0, 60).forEach(x => { const [i, c] = x.split(".").map(Number); if (!Number.isInteger(i) || !Number.isInteger(c) || c < 0 || c > pal.length || !mural.pode(m, de, i, d)) return;
        const nv = c ? pal[c - 1] : "0"; if (t[i] === nv) return; if (nv === al[i] && t[i] !== al[i]) m.pl[de] = (m.pl[de] || 0) + 1; t[i] = nv; n++; });
      if (!n) return null; m.mu = t.join(""); mural.conta(m); m.v++;
      if (m.ok === m.nalvo) return { fim: ativos(m), mot: "mural", nivel: 2 };
      return { vez: null, mantem: true }; },
    tempo(m) { mural.conta(m); return { fim: ativos(m), mot: "mural", nivel: m.ok === m.nalvo ? 2 : m.pct >= 50 ? 1 : 0 }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; m.v++; },
    estado: m => `${MU_MOD[m.mod]} · ${m.pct}% pronto`,
    resumo: m => m.pct >= 100 ? `A turma copiou ${MU_MOD[m.mod]} inteiro no Mural de pixels` : `A turma deixou ${m.pct}% do Mural de pixels pronto`,
    subFim: (m, nome, eu) => `🖼️ O mural (${MU_MOD[m.mod]}) ficou <b>${m.pct}%</b> pronto. Você acertou <b>${(m.pl || {})[eu] || 0}</b> quadradinho${((m.pl || {})[eu] || 0) === 1 ? "" : "s"}.`,
    faixa: () => "Pinte o seu pedaço do mural",
    /* ---------- desenho ---------- */
    grade(m, cls, f) { return `<div class="mu-g ${cls}" style="--w:${m.w}">${f}</div>`; },
    modelo(m, cls) { return mural.grade(m, cls || "mini", muAlvo(m.mod).split("").map(c => `<i${c !== "." ? ` style="background:${muCor(c)}"` : ""}></i>`).join("")); },
    tela(m, u) { const mem = u.mem, al = muAlvo(m.mod), pal = muPal(m.mod), d = mural.donosDe(m), pend = mem.pend = mem.pend || {}, eu = u.eu;
      if (mem.cor == null || mem.cor > pal.length) mem.cor = 1;
      Object.keys(pend).forEach(i => { if (m.mu[i] === (pend[i] ? pal[pend[i] - 1] : "0") && !(mem.fila || {})[i]) delete pend[i]; });
      const meus = d.filter(x => x === eu).length, okMeus = d.filter((x, i) => x === eu && m.mu[i] === al[i]).length, ajuda = meus && okMeus === meus;
      const cel = (i) => { const c = pend[i] != null ? (pend[i] ? pal[pend[i] - 1] : "0") : m.mu[i], fundo = al[i] === "."; if (fundo) return `<i class="mu-f"></i>`;
        const pode = u.joga && mural.pode(m, eu, i, d), meu = d[i] === eu;
        return `<button type="button" class="mu-c${meu ? " meu" : pode ? " ajuda" : " outro"}${c !== "0" && c !== al[i] ? " errado" : ""}" data-px="${i}" ${pode ? "" : "disabled"}${c !== "0" ? ` style="background:${muCor(c)}"` : ""} aria-label="quadradinho ${Math.floor(i / m.w) + 1}, ${i % m.w + 1}"></button>`; };
      return `<div class="cr-mural"><p class="cr-num">🖼️ Desenho: <b>${MU_MOD[m.mod]}</b> · pronto: <b>${m.pct}%</b> (${m.ok} de ${m.nalvo})</p>
        <div class="mu-jogo"><div class="mu-mod"><small>🖼️ O modelo</small>${mural.modelo(m)}<p class="mu-meu">${!u.joga ? "" : ajuda ? "✅ <b>Sua parte está pronta!</b> Agora ajude: os quadradinhos com borda verde ainda faltam no pedaço dos colegas." : `🧩 Sua parte (borda azul): <b>${okMeus} de ${meus}</b> certos.`}</p>
          <div class="mu-pal">${pal.map((c, k) => `<button type="button" class="mu-cor${mem.cor === k + 1 ? " on" : ""}" data-cor="${k + 1}" style="background:${muCor(c)}" aria-label="cor ${k + 1}"></button>`).join("")}<button type="button" class="mu-cor borr${mem.cor === 0 ? " on" : ""}" data-cor="0" aria-label="borracha">🧽</button></div></div>
          <div class="mu-tela">${mural.grade(m, "big", al.split("").map((_, i) => cel(i)).join(""))}</div></div>
        <div class="cr-lado"><p class="cr-lado-t">🎨 Quem mais acertou</p>${placar(m, u.nome, eu, 5).replace(/ ⭐/g, " 🟩")}</div></div>`; },
    ligar(b, m, u) { const mem = u.mem, pal = muPal(m.mod); mem.pend = mem.pend || {}; mem.fila = mem.fila || {};
      b.querySelectorAll(".mu-cor").forEach(x => x.onclick = () => { mem.cor = +x.dataset.cor; b.querySelectorAll(".mu-cor").forEach(z => z.classList.toggle("on", z === x)); });
      const g = b.querySelector(".mu-g.big"); if (!g || !u.joga) return;
      const mandar = () => { mem.tm = null; const ks = Object.keys(mem.fila); if (!ks.length) return; const tx = ks.slice(0, 60).map(i => i + "." + mem.fila[i]).join("|"); ks.slice(0, 60).forEach(i => { delete mem.fila[i]; }); u.enviar(tx); if (Object.keys(mem.fila).length) mem.tm = setTimeout(mandar, 1200); };
      const pinta = el => { if (!el || !el.dataset || el.dataset.px == null || el.disabled) return; const i = +el.dataset.px; if (mem.pend[i] === mem.cor) return;
        mem.pend[i] = mem.cor; mem.fila[i] = mem.cor; el.style.background = mem.cor ? muCor(pal[mem.cor - 1]) : ""; if (!mem.tm) mem.tm = setTimeout(mandar, 1200); };
      g.onpointerdown = e => { mem.arr = true; try { g.releasePointerCapture(e.pointerId); } catch (x) {} pinta(e.target.closest(".mu-c")); e.preventDefault(); };
      g.onpointermove = e => { if (!mem.arr) return; pinta(document.elementFromPoint(e.clientX, e.clientY)); };
      if (!mem.solta) { mem.solta = () => { mem.arr = false; }; window.addEventListener("pointerup", mem.solta); window.addEventListener("pointercancel", mem.solta); } },
    proj(m, nome) { const al = muAlvo(m.mod);
      return `<div class="cr-mural"><p class="cr-num">🖼️ Desenho: <b>${MU_MOD[m.mod]}</b> · pronto: <b>${m.pct}%</b> (${m.ok} de ${m.nalvo})</p>
        <div class="mu-jogo proj"><div class="mu-mod"><small>🖼️ O modelo</small>${mural.modelo(m)}<div class="mu-barra"><i style="width:${m.pct}%"></i></div></div>
          <div class="mu-tela">${mural.grade(m, "big", al.split("").map((c, i) => c === "." ? `<i class="mu-f"></i>` : `<i class="mu-c${m.mu[i] !== "0" && m.mu[i] !== c ? " errado" : ""}"${m.mu[i] !== "0" ? ` style="background:${muCor(m.mu[i])}"` : ""}></i>`).join(""))}</div></div>
        <div class="cr-lado"><p class="cr-lado-t">🎨 Quem mais acertou</p>${placar(m, nome, null, 8).replace(/ ⭐/g, " 🟩")}</div></div>`; },
    mini: m => `<p class="cr-mini">🖼️ ${m.pct}%</p>`
  };

  Object.assign(GR, { quizt, forca, stop, desenhe, torneio, chefao, mural });
  P.coreto = { quizt, forca, stop, desenhe, torneio, chefao, mural, MU_MOD, muAlvo, muPal, FORCA, QT_N, ERROS, placar, normal, feio, STOP_CATS, DZ_PAL, DZ_FIG, DZ_ABAS, dzCasas, dzCod };
})();
