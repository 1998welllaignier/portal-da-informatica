/* 🪑🪑 MESA GRANDE DA PRAÇA (Etapa 4 do lobby, parte 1, 09/12/2026): jogos de 2 a 4 colegas. Primeiro jogo: 🁫 Dominó. Plano em docs/LOBBY-MULTIJOGADOR.md
   As mesas de grupo ficam separadas das de dupla: config/juntos_<turma>.grupos (as de dupla, em .partidas, não mudaram).
   Quem manda é o painel do professor (o "servidor", js/juntos.js); aqui ficam as REGRAS e o DESENHO de cada jogo de grupo:
     mesa                       = cartão (nome, ícone, duração, 2 a 4 jogadores, como joga)
     novo(m, s, agora, cfg)     = começa (m.js = os jogadores, na ordem da vez; s = segredo, que só o professor lê)
     jogar(m, de, mv, s, cfg)   → null (não vale) | { vez } | { fim: [quem venceu], mot }
     tempo(m, s)                = o tempo da vez acabou: { vez } (perdeu a vez)
     sai(m, s, id)              = um jogador saiu no meio (a mesa segue se sobrarem 2)
     maos(m, s, chaves)         = 🔐 publica a mão de cada jogador CIFRADA com a chave secreta dele (ver abaixo)
     tela / ligar / mini / estado / resumo = o que aparece para o aluno, no projetor e no painel
   🔐 Mão secreta: o painel do professor não pode escrever nos documentos dos alunos (regras do Firebase), e o documento da praça é lido por
   todos. Então cada tela inventa uma CHAVE aleatória e manda só no próprio documento (que os colegas não leem); o painel cifra a mão de cada um
   com a chave dele e publica embaralhada. Só a tela dona da chave desembaralha. É criptografia de verdade (um "fluxo" de números misturados com
   as letras, como as cifras de fluxo), usada aqui para um jogo; senha e dado pessoal nunca passam por isso.
   Fatos conferidos em 09/12/2026 (Regra de ouro 1): o dominó comum tem 28 peças, do 0-0 ao 6-6 (7 números: 21 pares diferentes + 7 carroças). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const embaralhar = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 🔐 cifra de fluxo (mão secreta) ---------- */
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const fluxo = semente => { let a = semente | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) & 255; }; };
  const cifrar = (txt, chave, sal) => { const r = fluxo(fnv(chave + "|" + sal)); return String(txt).split("").map(c => ((c.charCodeAt(0) & 255) ^ r()).toString(16).padStart(2, "0")).join(""); };
  const decifrar = (hex, chave, sal) => { const r = fluxo(fnv(chave + "|" + sal)); let o = ""; for (let i = 0; i + 1 < String(hex).length; i += 2) o += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ r()); return o; };
  const novaChave = () => { const a = new Uint8Array(12); try { crypto.getRandomValues(a); } catch (e) { for (let i = 0; i < 12; i++) a[i] = Math.floor(Math.random() * 256); } return [...a].map(x => x.toString(16).padStart(2, "0")).join(""); };

  const ativos = m => m.js.filter(id => !(m.fora || {})[id]);
  const prox = (m, id) => { const l = ativos(m); if (!l.length) return null; let i = m.js.indexOf(id); for (let k = 1; k <= m.js.length; k++) { const x = m.js[(i + k) % m.js.length]; if (!(m.fora || {})[x]) return x; } return l[0]; };

  /* ================= 🁫 DOMINÓ (2 a 4 jogadores, 28 peças do 0-0 ao 6-6) =================
     Cada um recebe 7 peças. Com 2 ou 3 jogadores, as que sobram ficam no MONTE: quem não tem peça que encaixe compra até encaixar
     (ou até o monte acabar, e aí passa). Com 4, não sobra monte: quem não tem peça passa. Começa quem tem a maior carroça (peça de números iguais).
     Vence quem "bate" (joga a última peça). Se ninguém consegue jogar (o jogo TRANCOU), vence quem tem menos pontos na mão. */
  const PECAS = []; for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) PECAS.push(a + "-" + b);
  const lados = t => t.split("-").map(Number), soma = t => lados(t)[0] + lados(t)[1];
  const cabe = (t, n) => lados(t).includes(n);
  const podeJogar = (m, mao) => !m.mesa.length ? mao.slice() : mao.filter(t => cabe(t, m.pontas[0]) || cabe(t, m.pontas[1]));
  const pontosMao = l => l.reduce((x, t) => x + soma(t), 0);
  const domino = {
    mesa: { id: "domino", nome: "Dominó", da: "do Dominó", no: "no Dominó", ic: "", icTx: "", dur: "⏳ 6 min", min: 2, max: 4,   // ícone = uma peça desenhada (o Windows 10 não mostra os emojis de dominó)
      como: [["👆", "Na sua vez, toque numa peça que <b>encaixe</b> numa das pontas da mesa: o número da peça tem de ser <b>igual</b> ao da ponta. Se ela couber nas duas pontas, escolha o lado ⬅️ ou ➡️."],
        ["🛒⏭", "Não tem peça que encaixe? Com 2 ou 3 jogadores, <b>compre</b> do monte até encaixar. Sem monte (ou com 4 jogadores), <b>passe</b> a vez."],
        ["🏆", "Vence quem <b>bater</b> (jogar a última peça). Se ninguém conseguir jogar, o jogo <b>tranca</b> e vence quem tiver menos pontos nas peças da mão."]] },
    sabia: "O dominó tem <b>28 peças</b> porque são todos os pares possíveis com os números de 0 a 6: 21 pares de números diferentes e 7 <b>carroças</b> (números iguais). Contar combinações assim é um assunto da Matemática e da Computação. E a sua mão viajou <b>cifrada</b>: só a sua tela tinha a chave para ver as suas peças!",
    novo(m, s, agora, cfg) {
      const p = embaralhar(PECAS); s.maos = {}; m.js.forEach((id, i) => { s.maos[id] = p.slice(i * 7, i * 7 + 7); });
      const resto = p.slice(m.js.length * 7), sem = (cfg || {}).domCompra === "sem"; s.monte = sem ? [] : resto; s.dorme = sem ? resto : []; m.compra = sem ? 0 : 1;   // sem compra, as que sobram "dormem" fora do jogo
      // começa quem tem a maior carroça; sem carroça, a peça de mais pontos
      let ini = m.js[0], best = -1; m.js.forEach(id => s.maos[id].forEach(t => { const [a, b] = lados(t), v = a === b ? 100 + a : soma(t); if (v > best) { best = v; ini = id; } }));
      m.mesa = []; m.pontas = [-1, -1]; m.vez = ini; m.monte = s.monte.length; m.nmao = {}; m.js.forEach(id => { m.nmao[id] = 7; }); m.passes = 0; m.ult = null; m.v = 0; },
    jogar(m, de, mv, s) { if (m.vez !== de || typeof mv !== "string") return null; const mao = s.maos[de]; if (!mao) return null;
      const ok = podeJogar(m, mao);
      if (mv === "compra") { if (ok.length || !s.monte.length) return null; mao.push(s.monte.pop()); m.monte = s.monte.length; m.nmao[de] = mao.length; m.ult = { de, f: "compra" }; m.v++; return { vez: de, mantem: true }; }
      if (mv === "passa") { if (ok.length || s.monte.length) return null; m.passes++; m.ult = { de, f: "passa" }; m.v++;
        if (m.passes >= ativos(m).length) return domino.trancou(m, s); return { vez: prox(m, de) }; }
      const [t, ld] = mv.split(":"); if (!ok.includes(t) || !["E", "D"].includes(ld)) return null;
      const [a, b] = lados(t);
      if (!m.mesa.length) { m.mesa = [t]; m.pontas = [a, b]; }
      else if (ld === "E") { if (!cabe(t, m.pontas[0])) return null; const fica = a === m.pontas[0] ? b : a; m.mesa = [fica + "-" + m.pontas[0]].concat(m.mesa); m.pontas = [fica, m.pontas[1]]; }
      else { if (!cabe(t, m.pontas[1])) return null; const fica = a === m.pontas[1] ? b : a; m.mesa = m.mesa.concat(m.pontas[1] + "-" + fica); m.pontas = [m.pontas[0], fica]; }
      mao.splice(mao.indexOf(t), 1); m.nmao[de] = mao.length; m.passes = 0; m.ult = { de, f: "joga", t, ld }; m.v++;
      if (!mao.length) return { fim: [de], mot: "bateu" };
      return { vez: prox(m, de) }; },
    trancou(m, s) { const ps = {}; ativos(m).forEach(id => { ps[id] = pontosMao(s.maos[id] || []); }); const mn = Math.min(...Object.values(ps)); m.ptsMao = ps;
      return { fim: ativos(m).filter(id => ps[id] === mn), mot: "trancou" }; },
    tempo(m, s) { m.ult = { de: m.vez, f: "tempo" }; m.v++; return { vez: prox(m, m.vez) }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; if (s.maos) delete s.maos[id]; m.nmao[id] = 0; m.v++; if (m.vez === id) m.vez = prox(m, id); },
    acabou(m, s) { if (s && s.maos) { m.maosFim = {}; Object.keys(s.maos).forEach(id => { m.maosFim[id] = s.maos[id].join("."); }); } },
    maos(m, s, chaves) { m.cm = {}; m.js.forEach(id => { if (s.maos && s.maos[id] && chaves[id]) m.cm[id] = cifrar(s.maos[id].join(".") || "-", chaves[id], m.id + ":" + m.v); }); },
    estado: m => `${m.mesa.length} peça${m.mesa.length === 1 ? "" : "s"} na mesa${m.compra ? ` · monte ${m.monte}` : ""}`,
    resumo: (m, nomes) => m.fim.mot === "trancou" ? `${nomes} venceu${m.fim.ven.length > 1 ? "ram" : ""} o Dominó trancado (menos pontos na mão)` : `${nomes} bateu no Dominó`,
    /* ---------- desenho ---------- */
    peca(t, cls, extra) { const [a, b] = lados(t), lado = n => `<span class="dm-l n${n}">${"<i></i>".repeat(n)}</span>`; return `<span class="dmo ${cls || ""}" ${extra || ""} aria-label="peça ${a} e ${b}">${lado(a)}${lado(b)}</span>`; },
    tela(m, u) { const mem = u.mem, minha = !m.fim && m.vez === u.eu, mao = u.mao || [], ok = minha ? podeJogar(m, mao) : [];
      if (mem.sel && !ok.includes(mem.sel)) mem.sel = null; if (ok.length === 1 && !m.mesa.length) mem.sel = null;
      const duas = t => m.mesa.length && cabe(t, m.pontas[0]) && cabe(t, m.pontas[1]) && m.pontas[0] !== m.pontas[1];
      const ult = m.ult, nm = id => id === u.eu ? "Você" : u.esc(u.nome(id));
      const rec = !ult ? (m.vez === u.eu ? "Você começa: tem a maior carroça (ou a peça de mais pontos)! Jogue qualquer peça." : `${nm(m.vez)} começa: tem a maior carroça (ou a peça de mais pontos).`)
        : ult.f === "joga" ? `${nm(ult.de)} jogou ${domino.peca(ult.t, "mini")} ${ult.ld === "E" ? "na ponta da esquerda" : "na ponta da direita"}.` : ult.f === "compra" ? `🛒 ${nm(ult.de)} comprou uma peça do monte.` : ult.f === "passa" ? `⏭ ${nm(ult.de)} passou: não tinha peça que encaixasse.` : `⏱️ O tempo de ${nm(ult.de)} acabou e a vez passou.`;
      const mesa = m.mesa.length ? m.mesa.map((t, i) => domino.peca(t, (lados(t)[0] === lados(t)[1] ? "carroca " : "") + (ult && ult.f === "joga" && ((ult.ld === "E" && i === 0) || (ult.ld === "D" && i === m.mesa.length - 1)) ? "nova" : ""))).join("") : `<p class="gm-vazia">A mesa está vazia. ${minha ? "Jogue a primeira peça!" : ""}</p>`;
      const sel = mem.sel && duas(mem.sel);
      return `<div class="gm-dom">
        <div class="gm-mesa"><span class="gm-ponta">${m.mesa.length ? `⬅️ ponta <b>${m.pontas[0]}</b>` : ""}</span><div class="gm-fila">${mesa}</div><span class="gm-ponta">${m.mesa.length ? `ponta <b>${m.pontas[1]}</b> ➡️` : ""}</span></div>
        <p class="mj-rec" aria-live="polite">${rec}</p>
        ${m.compra ? `<p class="gm-monte">🛒 Monte: <b>${m.monte}</b> peça${m.monte === 1 ? "" : "s"}</p>` : ""}
        <div class="gm-mao"><p class="gm-mao-t">🖐️ A sua mão (${mao.length} peça${mao.length === 1 ? "" : "s"})${minha ? ok.length ? " · as que <b>brilham</b> encaixam" : " · <b>nenhuma encaixa</b>" : ""}</p>
          <div class="gm-pecas">${u.semChave ? `<p class="gm-vazia">🔐 Abrindo a sua mão…</p>` : mao.map(t => `<button type="button" class="gm-p${ok.includes(t) ? " pode" : ""}${mem.sel === t ? " sel" : ""}" data-t="${t}" ${ok.includes(t) ? "" : "disabled"}>${domino.peca(t)}</button>`).join("")}</div>
          ${sel ? `<p class="cf-bts">Em qual ponta? <button type="button" class="btn gm-lado" data-ld="E">⬅️ Esquerda (${m.pontas[0]})</button><button type="button" class="btn gm-lado" data-ld="D">Direita (${m.pontas[1]}) ➡️</button></p>` : ""}
          ${minha && !ok.length ? `<p class="cf-bts">${m.monte ? `<button type="button" class="btn btn-ok gm-compra">🛒 Comprar do monte</button>` : `<button type="button" class="btn btn-ok gm-passa">⏭ Passar a vez</button>`}</p>` : ""}</div></div>`; },
    ligar(b, m, u) { const mem = u.mem, ok = !m.fim && m.vez === u.eu;
      if (!ok) return; const envia = mv => { b.querySelectorAll(".gm-p, .gm-lado, .gm-compra, .gm-passa").forEach(x => { x.disabled = true; }); mem.sel = null; u.enviar(mv); };
      b.querySelectorAll(".gm-p.pode").forEach(x => x.onclick = () => { const t = x.dataset.t, [ca, cb] = [cabe(t, m.pontas[0]), cabe(t, m.pontas[1])];
        if (!m.mesa.length) return envia(t + ":D");
        if (ca && cb && m.pontas[0] !== m.pontas[1]) { mem.sel = t; return u.repintar(); }
        envia(t + ":" + (ca ? "E" : "D")); });
      b.querySelectorAll(".gm-lado").forEach(x => x.onclick = () => envia(mem.sel + ":" + x.dataset.ld));
      const c = b.querySelector(".gm-compra"); if (c) c.onclick = () => envia("compra");
      const p = b.querySelector(".gm-passa"); if (p) p.onclick = () => envia("passa"); },
    mini: m => `<div class="gm-mini">${m.mesa.slice(-8).map(t => domino.peca(t, "mini")).join("") || "mesa vazia"}</div>`
  };

  domino.mesa.ic = domino.mesa.icTx = domino.peca("5-6", "mini ico");
  P.mesasGrupo = { domino };
  P.mesasGrupo._c = { cifrar, decifrar, novaChave, ativos, prox, PECAS, podeJogar, pontosMao };
  Object.defineProperty(P.mesasGrupo, "_c", { enumerable: false });
})();
