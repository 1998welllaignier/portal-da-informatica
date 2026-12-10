/* 🪑🪑 MESA GRANDE DA PRAÇA (Etapa 4 do lobby, 09 e 10/12/2026): jogos de 2 a 4 colegas: 🁫 Dominó (com mão secreta) e 🎲 Ludo (10/12). Plano em docs/LOBBY-MULTIJOGADOR.md
   As mesas de grupo ficam separadas das de dupla: config/juntos_<turma>.grupos (as de dupla, em .partidas, não mudaram).
   Quem manda é o painel do professor (o "servidor", js/juntos.js); aqui ficam as REGRAS e o DESENHO de cada jogo de grupo:
     mesa                       = cartão (nome, ícone, duração, 2 a 4 jogadores, como joga)
     novo(m, s, agora, cfg)     = começa (m.js = os jogadores, na ordem da vez; s = segredo, que só o professor lê)
     jogar(m, de, mv, s, cfg)   → null (não vale) | { vez } | { fim: [quem venceu], mot }
     tempo(m, s)                = o tempo da vez acabou: { vez } (perdeu a vez)
     sai(m, s, id)              = um jogador saiu no meio (a mesa segue se sobrarem 2)
     maos(m, s, chaves)         = 🔐 publica a mão de cada jogador CIFRADA com a chave secreta dele (ver abaixo)
     tela / ligar / mini / estado / resumo = o que aparece para o aluno, no projetor e no painel
     opcionais: segredo (true = tem mão secreta: usa maos/abre e cada tela precisa da chave) · fimTempo(m, s) (com m.ate, a partida acaba na hora)
                info(m, id) (o que aparece embaixo do nome) · faixa(m, u) (o que fazer na "SUA VEZ") · subFim(m, nome, eu, esc) (a frase do fim)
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
    segredo: true, abre: mao => mao.every(x => /^[0-6]-[0-6]$/.test(x)),   // 🔐 a mão vem cifrada; "abre" confere se a chave abriu direito
    info: (m, id) => `🖐️ ${(m.nmao || {})[id] || 0} peça${(m.nmao || {})[id] === 1 ? "" : "s"}`,
    faixa: () => "Jogue uma peça que encaixe",
    subFim(m, nome, eu, esc) { const ven = m.fim.ven, nomes = ven.map(nome).map(esc).join(" e ");
      return m.fim.mot === "bateu" ? `${ven.includes(eu) ? "Você bateu" : nomes + " bateu"}: jogou a última peça!` : m.fim.mot === "trancou" ? `O jogo <b>trancou</b>: ninguém conseguia jogar. Venceu quem tinha menos pontos na mão: ${m.js.filter(id => (m.ptsMao || {})[id] != null).map(id => `${esc(nome(id))} ${m.ptsMao[id]}`).join(" · ")}.` : ""; },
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


  /* ================= 🎲 LUDO (2 a 4 jogadores; o painel sorteia o dado) =================
     Fatos conferidos em 10/12/2026 (Regra de ouro 1): o Ludo vem do Pachisi, jogo da Índia; foi patenteado na Inglaterra em 1896 com o nome
     "Ludo", que em latim quer dizer "eu jogo"; o caminho comum do tabuleiro tem 52 casas. As regras de casa variam muito de lugar para lugar;
     as daqui são as mais comuns no Brasil, simplificadas e ajustáveis no painel (peões por jogador, o número que tira da casinha e o tempo da partida).
     Tabuleiro de 15 × 15 casas: o caminho comum tem 52 casas; cada cor anda 51 casas no caminho, entra na sua reta colorida (5 casas) e chega ao
     centro (a casa 56 de cada peão). Posição de cada peão: -1 = na casinha; 0 a 50 = no caminho; 51 a 55 = na reta colorida; 56 = chegou. */
  const LD_CORES = [["vermelho", "#ef4444", "#7f1d1d"], ["verde", "#22c55e", "#14532d"], ["amarelo", "#facc15", "#713f12"], ["azul", "#3b82f6", "#1e3a8a"]];
  const LD_TRILHA = (() => { const t = [], add = (x, y) => t.push([x, y]);
    for (let x = 1; x <= 5; x++) add(x, 6); for (let y = 5; y >= 0; y--) add(6, y); add(7, 0); for (let y = 0; y <= 5; y++) add(8, y);
    for (let x = 9; x <= 14; x++) add(x, 6); add(14, 7); for (let x = 14; x >= 9; x--) add(x, 8); for (let y = 9; y <= 14; y++) add(8, y);
    add(7, 14); for (let y = 14; y >= 9; y--) add(6, y); for (let x = 5; x >= 0; x--) add(x, 8); add(0, 7); add(0, 6); return t; })();   // 52 casas, a partir da saída do vermelho
  const LD_SEGURAS = [0, 8, 13, 21, 26, 34, 39, 47];   // as 4 saídas e as 4 estrelas (casas de cada cor + 8)
  const giro = ([x, y], k) => { for (let i = 0; i < k; i++) [x, y] = [14 - y, x]; return [x, y]; };   // gira o tabuleiro 90° (sentido do relógio)
  const LD_BASE = [[1.5, 1.5], [3.5, 1.5], [1.5, 3.5], [3.5, 3.5]];   // as 4 rodinhas da casinha vermelha
  const ldCasa = (k, p, i) => p < 0 ? giro(LD_BASE[(i || 0) % 4], k) : p <= 50 ? LD_TRILHA[(p + 13 * k) % 52] : p <= 55 ? giro([p - 50, 7], k) : null;   // casa (coluna, linha) de um peão
  const ldAbs = (k, p) => (p + 13 * k) % 52;
  const ldAnda = (pos, d, sai) => pos < 0 ? (sai.includes(d) ? 0 : null) : pos + d <= 56 ? pos + d : null;
  const ldProg = l => l.reduce((a, p) => a + (p < 0 ? 0 : p + 1), 0);   // quanto o jogador já andou (para o fim por tempo)
  const ldOpcoes = (m, id) => { const d = m.dado, l = m.pos[id] || [], vistos = {}, op = [];
    l.forEach((p, i) => { const n = ldAnda(p, d, m.sai); if (n == null || vistos[p]) return; vistos[p] = 1; op.push(i); }); return op; };   // peões na mesma casa = a mesma jogada
  const rolar = () => { if (ludo._fila && ludo._fila.length) return ludo._fila.shift();   // _fila: só os testes usam (dados combinados)
    try { const a = new Uint32Array(1); for (;;) { crypto.getRandomValues(a); if (a[0] < 4294967292) return a[0] % 6 + 1; } } catch (e) { return 1 + Math.floor(Math.random() * 6); } };
  const ludo = {
    mesa: { id: "ludo", nome: "Ludo", da: "do Ludo", no: "no Ludo", ic: "", icTx: "", dur: "⏳ até 8 min", min: 2, max: 4,
      como: [["🎲", "Na sua vez, toque em <b>Jogar o dado</b>. Para tirar um peão da casinha, o dado tem de dar o número da saída (o professor escolhe: <b>1 ou 6</b>, ou só o 6)."],
        ["👆", "Toque no peão que <b>brilha</b> para ele andar o número do dado. Se só um peão pode andar, ele anda sozinho. Tirou <b>6</b>? Joga de novo (3 seis seguidos: a vez passa)."],
        ["💥", "Parou na casa de um peão de outra cor? Ele <b>volta para a casinha</b> e você joga de novo. Nas casas com ⭐, nas saídas e com 2 peões da mesma cor juntos, ninguém é capturado."],
        ["🏆", "Leve <b>todos os seus peões</b> pela volta e pela reta da sua cor até o centro. Para chegar, o dado tem de dar o número <b>exato</b>. Se o tempo da partida acabar, vence quem andou mais."]] },
    sabia: "O Ludo vem do <b>Pachisi</b>, um jogo muito antigo da Índia, e foi registrado na Inglaterra em <b>1896</b>. O nome é latim e quer dizer <b>“eu jogo”</b>. Aqui o dado foi sorteado pelo <b>computador do professor</b>, com um gerador de números aleatórios: nenhuma tela consegue escolher o número!",
    segredo: false,
    novo(m, s, agora, cfg) { const c = cfg || {}, n = m.js.length, cores = n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3], np = +c.ludoPeoes || 2;
      m.cor = {}; m.pos = {}; m.js.forEach((id, i) => { m.cor[id] = cores[i]; m.pos[id] = Array(np).fill(-1); });
      m.sai = c.ludoSai === "6" ? [6] : [1, 6]; m.np = np; m.vez = m.js[0]; m.fase = "dado"; m.dado = 0; m.opc = []; m.seis = 0; m.ult = null; m.v = 0;
      const min = c.ludoTempo == null ? 8 : +c.ludoTempo; m.ate = min > 0 ? agora + min * 60000 : 0; },
    jogar(m, de, mv, s) { if (m.vez !== de || typeof mv !== "string") return null;
      if (mv === "dado") { if (m.fase !== "dado") return null; const d = m.dado = rolar(); m.v++; m.seis = d === 6 ? m.seis + 1 : 0;
        if (m.seis >= 3) { m.seis = 0; m.ult = { de, f: "tres6", d }; return ludo.passa(m, de); }
        const op = ldOpcoes(m, de);
        if (!op.length) { m.ult = { de, f: "sem", d }; return d === 6 ? (m.fase = "dado", m.opc = [], { vez: de }) : ludo.passa(m, de); }
        if (op.length === 1) return ludo.mover(m, de, op[0], true);
        m.fase = "peao"; m.opc = op; m.ult = { de, f: "dado", d }; return { vez: de }; }
      const i = /^p\d$/.test(mv) ? +mv.slice(1) : -1; if (m.fase !== "peao" || !m.opc.includes(i)) return null; return ludo.mover(m, de, i, false); },
    passa(m, de) { m.fase = "dado"; m.opc = []; m.seis = 0; return { vez: prox(m, de) }; },
    mover(m, de, i, so) { const k = m.cor[de], l = m.pos[de], de0 = l[i], para = ldAnda(de0, m.dado, m.sai), d = m.dado; l[i] = para; m.v++;
      const comeu = [];
      if (para >= 0 && para <= 50) { const a = ldAbs(k, para);
        if (!LD_SEGURAS.includes(a)) ativos(m).forEach(id => { if (id === de) return; const ko = m.cor[id], aqui = m.pos[id].map((p, j) => p >= 0 && p <= 50 && ldAbs(ko, p) === a ? j : -1).filter(j => j >= 0);
          if (aqui.length === 1) { m.pos[id][aqui[0]] = -1; comeu.push(id); } }); }   // 2 peões da mesma cor juntos ficam protegidos
      m.ult = { de, f: "anda", d, p: i, de0, para, so, comeu };
      if (l.every(p => p === 56)) return { fim: [de], mot: "chegou" };
      m.fase = "dado"; m.opc = [];
      if (comeu.length || (d === 6 && m.seis)) return { vez: de };   // 6 ou captura: joga de novo
      m.seis = 0; return { vez: prox(m, de) }; },
    tempo(m, s) { m.ult = { de: m.vez, f: "tempo" }; m.v++; return ludo.passa(m, m.vez); },
    fimTempo(m) { const ps = {}; ativos(m).forEach(id => { ps[id] = ldProg(m.pos[id]); }); const mx = Math.max(...Object.values(ps)); m.ptsMao = ps; m.v++;
      return { fim: ativos(m).filter(id => ps[id] === mx), mot: "tempo" }; },
    sai(m, s, id) { (m.fora = m.fora || {})[id] = 1; m.v++; if (m.vez === id) { m.vez = prox(m, id); m.fase = "dado"; m.opc = []; m.seis = 0; } },
    estado: m => { const em = ativos(m).reduce((a, id) => a + m.pos[id].filter(p => p === 56).length, 0); return `${em} peão${em === 1 ? "" : "es"} no centro${m.dado ? ` · último dado: ${m.dado}` : ""}`; },
    resumo: (m, nomes) => m.fim.mot === "tempo" ? `${nomes} ${m.fim.ven.length > 1 ? "andaram" : "andou"} mais no Ludo quando o tempo acabou` : `${nomes} levou todos os peões ao centro no Ludo`,
    info: (m, id) => { const l = m.pos[id] || [], c = LD_CORES[m.cor[id]] || LD_CORES[0], ch = l.filter(p => p === 56).length;
      return `<i class="ld-bola" style="background:${c[1]}"></i> ${c[0]} · 🏁 ${ch} de ${l.length}`; },
    faixa: (m, u) => m.fase === "peao" ? `Toque no peão que <b>brilha</b> para andar <b>${m.dado}</b>` : "Toque em 🎲 <b>Jogar o dado</b>",
    subFim(m, nome, eu, esc) { return m.fim.mot === "chegou" ? `${m.fim.ven.includes(eu) ? "Você levou" : esc(nome(m.fim.ven[0])) + " levou"} todos os peões ao centro!`
      : m.fim.mot === "tempo" ? `⏰ O tempo da partida acabou. Venceu quem andou mais casas: ${m.js.filter(id => (m.ptsMao || {})[id] != null).map(id => `${esc(nome(id))} ${m.ptsMao[id]}`).join(" · ")}.` : ""; },
    /* ---------- desenho: o tabuleiro em SVG (10 unidades por casa) ---------- */
    dado(d, cls) { return `<span class="ld-dado ${cls || ""}" aria-label="dado ${d || "?"}">${d ? `<span class="dm-l n${d}">${"<i></i>".repeat(d)}</span>` : "<b>?</b>"}</span>`; },
    tab(m, op) { op = op || {}; const U = 10, cor = k => LD_CORES[k], ret = (x, y, w, h, f, ex) => `<rect x="${x * U}" y="${y * U}" width="${w * U}" height="${h * U}" fill="${f}" ${ex || ""}/>`;
      const usadas = new Set(Object.values(m.cor || {})), estrela = (x, y) => { const cx = x * U + 5, cy = y * U + 5; let p = ""; for (let i = 0; i < 10; i++) { const r = i % 2 ? 1.7 : 4, a = Math.PI / 5 * i - Math.PI / 2; p += `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `; } return `<polygon points="${p}" fill="#facc15" stroke="#1d1d3a" stroke-width=".5"/>`; };
      let o = `<svg class="ld-tab${op.mini ? " mini" : ""}" viewBox="-1 -1 152 152" role="img" aria-label="Tabuleiro do Ludo">` + ret(-.05, -.05, 15.1, 15.1, "#fff", 'stroke="#1d1d3a" stroke-width="1.6" rx="4"');
      [[0, 0], [9, 0], [9, 9], [0, 9]].forEach(([x, y], k) => { const c = cor(k), apagada = !usadas.has(k);
        o += ret(x, y, 6, 6, c[1], `stroke="#1d1d3a" stroke-width=".8"${apagada ? ' opacity=".35"' : ""}`) + ret(x + 1, y + 1, 4, 4, "#fff", 'rx="5" stroke="#1d1d3a" stroke-width=".6"');
        [0, 1, 2, 3].forEach(i => { const [cx, cy] = ldCasa(k, -1, i); o += `<circle cx="${cx * U + 5}" cy="${cy * U + 5}" r="4.2" fill="${c[1]}" opacity=".35"/>`; }); });
      LD_TRILHA.forEach(([x, y], a) => { const k = [0, 13, 26, 39].indexOf(a); o += ret(x, y, 1, 1, k >= 0 ? cor(k)[1] : "#fff", 'stroke="#1d1d3a" stroke-width=".4"'); if (LD_SEGURAS.includes(a) && k < 0) o += estrela(x, y); });
      [0, 1, 2, 3].forEach(k => { for (let p = 51; p <= 55; p++) { const [x, y] = ldCasa(k, p); o += ret(x, y, 1, 1, cor(k)[1], 'stroke="#1d1d3a" stroke-width=".4"'); } });
      const C = 75; [[0, [[60, 60], [60, 90]]], [1, [[60, 60], [90, 60]]], [2, [[90, 60], [90, 90]]], [3, [[60, 90], [90, 90]]]].forEach(([k, [[ax, ay], [bx, by]]]) => { o += `<polygon points="${ax},${ay} ${bx},${by} ${C},${C}" fill="${cor(k)[1]}" stroke="#1d1d3a" stroke-width=".5"/>`; });
      o += `<text x="75" y="78.5" text-anchor="middle" font-size="9">🏁</text>`;
      // 👣 o rastro da última jogada (as casas por onde o peão passou)
      const u = m.ult; if (u && u.f === "anda" && !op.mini && m.cor) { const k = m.cor[u.de]; for (let p = Math.max(u.de0, 0); p < u.para; p++) { const q = ldCasa(k, p); if (q) o += `<circle cx="${q[0] * U + 5}" cy="${q[1] * U + 5}" r="1.6" fill="${cor(k)[2]}" opacity=".55"/>`; } }
      // peões: os da mesma casa ficam um pouco de lado
      const casas = {}; Object.keys(m.pos || {}).forEach(id => { if ((m.fora || {})[id]) return; const k = m.cor[id]; m.pos[id].forEach((p, i) => { if (p === 56) return; const q = ldCasa(k, p, i), ch = q.join(","); (casas[ch] = casas[ch] || []).push({ id, k, i, q }); }); });
      const pecas = []; Object.values(casas).forEach(l => l.forEach((x, j) => { const n = l.length, dx = n > 1 ? (j - (n - 1) / 2) * 4.2 : 0, cx = x.q[0] * U + 5 + dx, cy = x.q[1] * U + 5 - (n > 1 ? 1 : 0), c = cor(x.k);
        const pode = op.pode && x.id === op.eu && op.pode.includes(x.i), nova = u && u.f === "anda" && u.de === x.id && u.p === x.i;
        pecas.push([pode ? 1 : 0, `<g class="ld-peao${pode ? " pode" : ""}${nova ? " nova" : ""}" ${pode ? `data-lp="${x.i}" tabindex="0" role="button" aria-label="mover o peão ${x.i + 1}"` : ""}>${pode ? `<circle cx="${cx}" cy="${cy}" r="7" class="ld-brilho"/>` : ""}
          <ellipse cx="${cx}" cy="${cy + 3.4}" rx="3.6" ry="1.2" fill="#1d1d3a" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="3.7" fill="${c[1]}" stroke="#1d1d3a" stroke-width="1"/><circle cx="${cx - 1.1}" cy="${cy - 1.2}" r="1.1" fill="#fff" opacity=".8"/></g>`]); }));
      pecas.sort((a, b) => a[0] - b[0]).forEach(([, h]) => { o += h; });   // os peões que podem andar ficam por cima (dá para tocar mesmo com outro na mesma casa)
      // 🏁 os que chegaram ao centro
      Object.keys(m.pos || {}).forEach(id => { const k = m.cor[id], n = m.pos[id].filter(p => p === 56).length, [dx, dy] = [[-9, 0], [0, -9], [9, 0], [0, 9]][k];
        if (n) o += `<circle cx="${C + dx}" cy="${C + dy}" r="3.4" fill="${cor(k)[1]}" stroke="#1d1d3a" stroke-width="1"/><text x="${C + dx}" y="${C + dy + 1.9}" text-anchor="middle" font-size="5" font-weight="700" fill="#1d1d3a">${n}</text>`; });
      if (u && (u.comeu || []).length && !op.mini) { const q = ldCasa(m.cor[u.de], u.para); if (q) o += `<text x="${q[0] * U + 8}" y="${q[1] * U + 1}" font-size="7">💥</text>`; }
      return o + "</svg>"; },
    tela(m, u) { const minha = !m.fim && m.vez === u.eu, ult = m.ult, nm = id => id === u.eu ? "Você" : u.esc(u.nome(id)), nc = id => (LD_CORES[m.cor[id]] || [""])[0];
      const rec = !ult ? `${nm(m.vez)} começa${m.vez === u.eu ? "!" : "."} Para sair da casinha, o dado tem de dar ${m.sai.join(" ou ")}.`
        : ult.f === "dado" ? `🎲 ${nm(ult.de)} tirou <b>${ult.d}</b>${ult.de === u.eu ? ": escolha o peão" : " e está escolhendo o peão"}.`
        : ult.f === "sem" ? `🎲 ${nm(ult.de)} tirou <b>${ult.d}</b> e nenhum peão podia andar${ult.d === 6 ? ", mas o 6 dá outra jogada" : ""}.`
        : ult.f === "tres6" ? `🎲 Três 6 seguidos! A vez de ${nm(ult.de)} passou.`
        : ult.f === "tempo" ? `⏱️ O tempo de ${nm(ult.de)} acabou e a vez passou.`
        : `🎲 ${nm(ult.de)} tirou <b>${ult.d}</b>: ${ult.de0 < 0 ? "um peão saiu da casinha" : ult.para === 56 ? "um peão chegou ao centro 🏁" : `o peão andou ${ult.d} casa${ult.d === 1 ? "" : "s"}`}${ult.so ? " (era a única jogada)" : ""}.${(ult.comeu || []).length ? ` 💥 Capturou ${ult.comeu.map(id => id === u.eu ? "um peão seu" : `um peão ${nc(id)}`).join(" e ")}: volta para a casinha!` : ""}${ult.de === m.vez && !m.fim && (ult.d === 6 || (ult.comeu || []).length) ? " Joga de novo!" : ""}`;
      const resta = m.ate && !m.fim ? Math.max(0, Math.ceil((m.ate - u.agora) / 60000)) : 0;
      return `<div class="gm-ludo">${ludo.tab(m, { eu: u.eu, pode: minha && m.fase === "peao" ? m.opc : null })}
        <div class="ld-lado"><p class="mj-rec" aria-live="polite">${rec}</p>
          <div class="ld-dado-box">${ludo.dado(m.dado, u.mem.rolaV != null && m.v > u.mem.rolaV ? (u.mem.rolaV = null, "rola") : "")}${minha && m.fase === "dado" ? `<button type="button" class="btn btn-ok ld-rolar">🎲 Jogar o dado</button>` : ""}</div>
          <p class="ld-sai">🚪 Sai da casinha com <b>${m.sai.join(" ou ")}</b>${m.ate ? ` · ⏰ ${m.fim ? "tempo de partida" : resta <= 1 ? "<b>menos de 1 min</b> de partida" : `faltam ~${resta} min de partida`}` : ""}</p>
          <p class="ld-leg"><span>⭐ casa protegida</span><span><i class="ld-bola" style="background:#e2e8f0"></i><i class="ld-bola" style="background:#e2e8f0;margin-left:-6px"></i> 2 da mesma cor = protegidos</span></p></div></div>`; },
    ligar(b, m, u) { if (m.fim || m.vez !== u.eu) return; const envia = mv => { b.querySelectorAll(".ld-rolar").forEach(x => { x.disabled = true; x.textContent = "🎲 Rolando…"; }); b.querySelectorAll("[data-lp]").forEach(x => x.removeAttribute("data-lp")); if (mv === "dado") u.mem.rolaV = m.v; u.enviar(mv); };
      const r = b.querySelector(".ld-rolar"); if (r) r.onclick = () => envia("dado");
      b.querySelectorAll("[data-lp]").forEach(x => { const f = () => envia("p" + x.dataset.lp); x.addEventListener("click", f); x.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }); }); },
    mini: m => ludo.tab(m, { mini: true })
  };
  ludo.mesa.ic = ludo.mesa.icTx = `<span class="ld-ico" aria-hidden="true"><i style="background:#ef4444"></i><i style="background:#22c55e"></i><i style="background:#3b82f6"></i><i style="background:#facc15"></i></span>`;

  domino.mesa.ic = domino.mesa.icTx = domino.peca("5-6", "mini ico");
  P.mesasGrupo = { domino, ludo };
  P.mesasGrupo._c = { cifrar, decifrar, novaChave, ativos, prox, PECAS, podeJogar, pontosMao, LD_TRILHA, LD_SEGURAS, ldCasa, ldAbs, ldOpcoes, ldProg };
  Object.defineProperty(P.mesasGrupo, "_c", { enumerable: false });
})();
