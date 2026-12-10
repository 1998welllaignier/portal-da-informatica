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
  const QT_N = { curto: 5, normal: 8, longo: 10 };
  const quizt = {
    mesa: { id: "quizt", nome: "Quiz da turma", da: "do Quiz da turma", no: "no Quiz da turma", ic: "🧠", icTx: "🧠", dur: "⚡ 3 a 5 min", min: 2, max: 40, turma: true,
      como: [["🎪", "Entre na sala do coreto. Quando tiver <b>2 ou mais</b>, começa a contagem: quem entrar até o fim joga."],
        ["👆", "A pergunta aparece para <b>todos ao mesmo tempo</b>. Toque na resposta certa antes do tempo acabar. Não dá para mudar depois!"],
        ["📊", "Quando todos responderem, aparece a certa, quantos marcaram cada uma e a <b>explicação</b>. Acertou? <b>+1 ⭐</b>."],
        ["🏆", "No fim, vence quem tiver mais ⭐. Responder rápido não dá ponto a mais: vale <b>pensar com calma</b>!"]] },
    simultaneo: true,
    sabia: "Todas as telas receberam a mesma pergunta ao mesmo tempo, mas a resposta certa ficou guardada só no <b>computador do professor</b>, que fez o papel de <b>servidor</b>. É assim que os jogos de perguntas on-line evitam que alguém “cole” espiando o código da página!",
    novo(m, s, agora, cfg) { const B = (P.mesasCoop || {}).QUIZ || [], n = Math.min(QT_N[(cfg || {}).crQuiz] || 8, B.length);
      m.qs = embaralhar(B.map((_, i) => i)).slice(0, n); m.n = n; m.i = -1; m.pl = {}; m.js.forEach(id => { m.pl[id] = 0; }); m.vez = null; m.v = 0; s.certa = []; s.esc = {};
      m.pz = ((cfg || {}).crTempo || 20) * 1000 + 3000; quizt.proxima(m, s); },   // a 1ª pergunta tem 3 s a mais (a turma está chegando na tela)
    proxima(m, s) { m.i++; const q = ((P.mesasCoop || {}).QUIZ || [])[m.qs[m.i]] || ["?", ["?", "?", "?", "?"], ""], ord = embaralhar([0, 1, 2, 3]);
      m.q = { t: q[0], ops: ord.map(k => q[1][k]) }; s.certa[m.i] = ord.indexOf(0); s.esc = {}; m.resp = {}; m.nresp = 0; m.fase = "perg"; m.cert = -1; m.dist = [0, 0, 0, 0]; m.acert = []; m.expl = ""; m.v++; },
    jogar(m, de, mv, s, cfg) { if (m.fase !== "perg" || !/^a[0-3]$/.test(mv) || !ativos(m).includes(de) || (s.esc || {})[de] != null) return null;
      s.esc = s.esc || {}; s.esc[de] = +mv[1]; m.resp[de] = 1; m.nresp = Object.keys(m.resp).length; m.v++;
      if (ativos(m).every(id => s.esc[id] != null)) return quizt.ver(m, s);
      return { vez: null, mantem: true }; },
    ver(m, s) { const certa = (s.certa || [])[m.i]; m.fase = "ver"; m.cert = certa == null ? -1 : certa; m.dist = [0, 0, 0, 0];
      Object.values(s.esc || {}).forEach(k => { m.dist[k]++; }); m.acert = ativos(m).filter(id => (s.esc || {})[id] === certa);
      m.acert.forEach(id => { m.pl[id] = (m.pl[id] || 0) + 1; }); m.minha = {}; Object.keys(s.esc || {}).forEach(id => { m.minha[id] = s.esc[id]; });
      m.expl = (((P.mesasCoop || {}).QUIZ || [])[m.qs[m.i]] || [])[2] || ""; m.v++; return { vez: null, prazoMs: VER }; },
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
    ["INTERNET", "A grande rede que liga computadores do mundo inteiro."], ["NAVEGADOR", "O programa que a gente usa para abrir sites."],
    ["SENHA", "O segredo que protege a sua conta. Não se conta para ninguém!"], ["ARQUIVO", "Um texto, uma foto ou uma música guardada no computador."],
    ["PASTA", "O lugar do computador onde a gente organiza os arquivos."], ["PLANILHA", "Tabela de linhas e colunas que faz contas sozinha."],
    ["ROTEADOR", "O aparelho que espalha a internet pela casa ou pela escola, pelo cabo ou pelo Wi-Fi."], ["ALGORITMO", "Uma sequência de passos, em ordem, para resolver um problema."],
    ["PIXEL", "O pontinho colorido que, junto com milhões de outros, forma as imagens da tela."], ["PROGRAMA", "Um conjunto de instruções que o computador segue."],
    ["HARDWARE", "A parte física do computador: tudo o que dá para tocar."], ["SOFTWARE", "Os programas do computador: a parte que não dá para tocar."],
    ["CURSOR", "A setinha ou o tracinho que mostra onde você está na tela."], ["LIXEIRA", "Para onde vão os arquivos apagados no Windows, antes de sumirem de vez."],
    ["SERVIDOR", "Um computador que guarda informações e entrega para outros computadores."], ["JANELA", "No Windows, cada programa aberto aparece dentro de uma…"],
    ["REDE", "Computadores ligados entre si, trocando informações, formam uma…"], ["DOWNLOAD", "Trazer um arquivo da internet para o seu computador é fazer um…"]];
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), ERROS = 6, VER_F = 3200, VER_PAL = 5000, FV_N = { "1": 1, "2": 2, "3": 3 };
  const forca = {
    mesa: { id: "forca", nome: "Forca do robô", da: "da Forca do robô", no: "na Forca do robô", ic: "🤖", icTx: "🤖", dur: "⚡ 2 a 4 min", min: 2, max: 40, turma: true,
      como: [["🎪", "Entre na sala do coreto. Quando tiver <b>2 ou mais</b>, começa a contagem: quem entrar até o fim joga."],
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

  Object.assign(GR, { quizt, forca });
  P.coreto = { quizt, forca, FORCA, QT_N, ERROS, placar };
})();
