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

  Object.assign(GR, { quizt, forca, stop });
  P.coreto = { quizt, forca, stop, FORCA, QT_N, ERROS, placar, normal, feio, STOP_CATS };
})();
