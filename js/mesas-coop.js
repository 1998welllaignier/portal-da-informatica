/* 🤝 MESAS COOPERATIVAS DA PRAÇA, Etapa 3, parte 2 (09/12/2026): 🔐 Mensagem secreta, ❓ Quiz da dupla, 🏃 Revezamento do teclado e 🎨 Pixel art em dupla.
   Plano em docs/LOBBY-MULTIJOGADOR.md. Mesmo modelo de js/mesas-jogos.js (leia o topo de lá), com o que muda nos jogos de fazer JUNTOS:
     coop: true       = os dois jogam do mesmo lado: ganham juntos ou perdem juntos (pontos em js/juntos.js, fecharMesa)
     meta             = o que o time precisa fazer para cumprir a missão (aparece na mesa, em "Como ganhar pontos")
     novo(m, s, agora, cfg) · jogar(m, de, mv, s, agora, cfg) · tempo(m, s, agora, cfg): cfg = config/geral.praca (o nível de cada jogo)
     a resposta pode trazer: prazo (hora exata do próximo fim de tempo) · perdem: [quem deixou o tempo acabar] · fim: null + nivel
       nivel 2 = missão cumprida (pontos de vitória para os dois) · 1 = chegou à metade (pontos de empate) · 0 = jogou até o fim
     resumo(m)        = uma linha para o mural ("decifraram 3 de 4 mensagens") · sub(m, eu) = a explicação no fim da partida
     segredo: true    = a parte secreta (s) muda durante o jogo e é guardada em prof/praca_<turma> a cada jogada
   Fatos dos textos conferidos em 09/12/2026 (Regra de ouro 1): Suetônio, "Vida de César", 56 (cifra de 3 letras); "pixel" = picture element;
   Full HD = 1920 × 1080 pixels; ENIAC (1946), cerca de 27 toneladas; teclado ABNT2 (acento agudo ao lado do P; til ao lado do Ç). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const embaralhar = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sorte = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const outroDe = (m, id) => id === m.a ? m.b : m.a;
  const nivelDe = (feito, total, meta) => feito >= total * (meta || 1) - 1e-9 ? 2 : feito * 2 >= total ? 1 : 0;
  const quemTx = (u, id) => id === u.eu ? "você" : u.esc(u.nOutro);

  /* ================= 🔐 MENSAGEM SECRETA (cifra de César) =================
     Rodadas: o REMETENTE escolhe uma palavra e cifra (cada letra anda N casas para a frente); o DESTINATÁRIO decifra (anda N casas para trás).
     A palavra original fica só com o servidor (s.orig) até o fim da rodada. Depois, os papéis trocam. */
  const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const PALAVRAS = ["REDE", "SENHA", "MOUSE", "DADOS", "NUVEM", "PIXEL", "PASTA", "TELA", "CABO", "CHIP", "BYTE", "TECLA", "SALVAR", "LUPA", "SITE", "LINK"];
  const cesar = (w, n) => String(w).split("").map(c => AB[(AB.indexOf(c) + n + 26) % 26]).join("");
  const CIFRA_NIV = { facil: { R: 4, ch: [1, 2] }, normal: { R: 4, ch: [1, 3] }, dificil: { R: 6, ch: [1, 5] } };
  const cifNiv = c => CIFRA_NIV[(c || {}).coopCifra] || CIFRA_NIV.normal;
  const tVez = c => (((c || {}).tempo || 20) + 25) * 1000;   // escrever letra por letra leva mais tempo que uma jogada comum
  const VER_CIFRA = 6000;
  const cifra = {
    coop: true, segredo: true, meta: "todas as mensagens chegaram certas",
    mesa: { id: "cifra", nome: "Mensagem secreta", da: "da Mensagem secreta", no: "na Mensagem secreta", ic: "🔐✉️", dur: "⏳ 4 min", tipo: ["longo", "juntos"], coop: true,
      como: [["🔒✉️", "Vocês dois são <b>agentes secretos</b> do mesmo time. Um <b>cifra</b> a mensagem (deixa-a embaralhada) e o outro <b>decifra</b> (desembaralha). Depois, vocês trocam."],
        ["🔑➡️", "A <b>chave</b> diz quantas casas cada letra anda no alfabeto. Com a chave 3, o A vira D e o B vira E. Depois do Z, volta para o começo: com a chave 3, o Z vira C. Para <b>decifrar</b>, ande as casas para <b>trás</b>."],
        ["🤝⭐", "A mensagem só chega certa se os <b>dois</b> acertarem. Cada mensagem certa é um ponto do time. O 🤖 robô ajuda a contar as casas!"]],
      tutTempo: "⏱️ Cada um tem um tempo para cifrar ou decifrar. Se o tempo acabar, a mensagem se perde e vocês passam para a próxima." },
    sabia: "Há mais de 2 mil anos, o general romano <b>Júlio César</b> mandava mensagens com as letras andando <b>3 casas</b> no alfabeto. Por isso essa cifra se chama <b>cifra de César</b>. Hoje, o cadeado 🔒 dos sites (HTTPS) usa uma <b>criptografia</b> muito mais forte, feita pelo computador.",
    novo(m, s, agora, cfg) { const n = cifNiv(cfg); m.R = n.R; m.r = 1; m.rem = m.a; m.dest = m.b; m.ch = sorte(n.ch[0], n.ch[1]); m.fase = "cifrar"; m.vez = m.a; m.cif = ""; m.ok = 0; m.hist = []; m.ult = null; m.prazo = agora + tVez(cfg); s.orig = ""; s.cer = 0; },
    jogar(m, de, mv, s, agora, cfg) {
      if (m.vez !== de || typeof mv !== "string") return null;
      if (m.fase === "cifrar") { const [w, c] = mv.split("|"); if (!PALAVRAS.includes(w) || !/^[A-Z]{3,8}$/.test(c || "") || c.length !== w.length) return null;
        s.orig = w; s.cer = cesar(w, m.ch) === c ? 1 : 0; m.cif = c; m.fase = "decifrar"; m.vez = m.dest; return { vez: m.dest, prazo: agora + tVez(cfg) }; }
      if (m.fase === "decifrar") { if (!/^[A-Z]{3,8}$/.test(mv) || mv.length !== m.cif.length) return null; const ok = mv === s.orig ? 1 : 0;
        m.ult = { orig: s.orig, cif: m.cif, cer: s.cer, dec: mv, ok, ch: m.ch, rem: m.rem, dest: m.dest, perdeu: "" }; m.hist = m.hist.concat(ok); m.ok += ok; m.fase = "ver"; m.vez = null;
        return { vez: null, prazo: agora + VER_CIFRA }; }
      return null; },
    tempo(m, s, agora, cfg) {
      if (m.fase === "ver") { if (m.r >= m.R) return { fim: null, mot: "fim", nivel: nivelDe(m.ok, m.R) };
        m.r++; [m.rem, m.dest] = [m.dest, m.rem]; m.ch = sorte(cifNiv(cfg).ch[0], cifNiv(cfg).ch[1]); m.cif = ""; s.orig = ""; s.cer = 0; m.fase = "cifrar"; m.vez = m.rem; return { vez: m.rem, prazo: agora + tVez(cfg) }; }
      const quem = m.vez; m.ult = { orig: s.orig || "", cif: m.cif || "", cer: s.cer || 0, dec: "", ok: 0, ch: m.ch, rem: m.rem, dest: m.dest, perdeu: quem || "" };
      m.hist = m.hist.concat(0); m.fase = "ver"; m.vez = null; return { vez: null, prazo: agora + VER_CIFRA - 1500, perdem: quem ? [quem] : [] }; },
    resumo: m => `decifraram ${m.ok} de ${m.R} mensagens secretas`,
    sub: m => `O time decifrou <b>${m.ok} de ${m.R}</b> mensagens.${m.ok === m.R ? " Nenhuma se perdeu no caminho!" : ""}`,
    estado: m => `mensagem ${Math.min(m.r, m.R)} de ${m.R} · ${m.ok} certa${m.ok === 1 ? "" : "s"}`,
    info: (m, id) => id === m.rem && m.fase !== "ver" ? "🔒 cifra" : id === m.dest && m.fase !== "ver" ? "🔓 decifra" : "🕵️ agente",
    cabeca: m => `🕵️ Mensagem <b>${Math.min(m.r, m.R)} de ${m.R}</b> · ${m.hist.map(x => x ? "✅" : "❌").join(" ")}${m.hist.length < m.R ? " ✉️".repeat(m.R - m.hist.length) : ""} · certas: <b>${m.ok}</b>`,
    faixa: m => m.fase === "cifrar" ? "Cifre a mensagem para o colega" : "Decifre a mensagem que chegou",
    faixaToda: (m) => m.fase === "ver" ? "📬 <b>Vejam como a mensagem chegou…</b> A próxima já vem" : null,
    minha: (m, eu) => m.vez === eu,
    tela(m, u) {
      const mem = u.mem, rk = m.r + ":" + m.fase; if (mem.rk !== rk) { mem.rk = rk; mem.txt = ""; mem.w = ""; mem.ajuda = 0; if (m.fase === "cifrar" && m.rem === u.eu) mem.opts = embaralhar(PALAVRAS).slice(0, 3); }
      const regua = (sel) => `<div class="cf-ab">${AB.split("").map(l => `<button type="button" class="cf-l${sel ? "" : " so"}" data-l="${l}" ${sel ? "" : "disabled"}>${l}</button>`).join("")}</div>`;
      const caixas = (w, cls) => `<div class="cf-cx ${cls || ""}">${w.split("").map(l => `<i>${l === " " ? "" : l}</i>`).join("")}</div>`;
      const exemplo = `<div class="cf-ex" aria-label="exemplo da chave ${m.ch}">${"ABC".split("").map(l => `<span><b>${l}</b><em>➡️ ${m.ch} casa${m.ch > 1 ? "s" : ""}</em><b class="cf-v">${cesar(l, m.ch)}</b></span>`).join("")}<span><b>Z</b><em>➡️ volta ao começo</em><b class="cf-v">${cesar("Z", m.ch)}</b></span></div>`;
      const chave = `<p class="cf-ch">🔑 <b>Chave ${m.ch}</b>: cada letra anda <b>${m.ch} casa${m.ch > 1 ? "s" : ""}</b> no alfabeto${m.fase === "decifrar" ? " (para decifrar, ande para <b>trás</b>)" : ""}.</p>`;
      const robo = `<button type="button" class="btn btn-sec btn-peq cf-robo">🤖 Me ajuda, robô!</button>`;
      if (m.fase === "ver" && m.ult) { const x = m.ult, certo = x.orig ? cesar(x.orig, x.ch) : "";
        let why = "";
        if (x.perdeu) why = `⏱️ O tempo acabou para <b>${quemTx(u, x.perdeu)}</b>${x.orig ? `. A mensagem era <b>${x.orig}</b>.` : " antes de a mensagem sair."}`;
        else if (x.ok) why = `✅ <b>A mensagem chegou certinha!</b> ${quemTx(u, x.rem) === "você" ? "Você cifrou" : u.esc(u.nOutro) + " cifrou"} e ${quemTx(u, x.dest) === "você" ? "você decifrou" : u.esc(u.nOutro) + " decifrou"}.`;
        else if (!x.cer) { const i = [...x.cif].findIndex((c, k) => c !== certo[k]); why = `❌ A cifra saiu com um erro: na ${i + 1}ª letra, o <b>${x.orig[i]}</b> andando ${x.ch} casa${x.ch > 1 ? "s" : ""} vira <b>${certo[i]}</b>, mas foi <b>${x.cif[i]}</b>. Com a cifra errada, não há como decifrar certo!`; }
        else { const i = [...x.dec].findIndex((c, k) => c !== x.orig[k]); why = `❌ A cifra estava certa, mas a decifração errou a ${i + 1}ª letra: o <b>${x.cif[i]}</b> voltando ${x.ch} casa${x.ch > 1 ? "s" : ""} vira <b>${x.orig[i]}</b>, não <b>${x.dec[i]}</b>.`; }
        return `<div class="cf"><p class="cf-cab">${cifra.cabeca(m)}</p><div class="cf-ver${x.ok ? " ok" : " nao"}">${x.orig ? `<div class="cf-viagem"><div><small>Mensagem</small>${caixas(x.orig)}</div><span>🔒➡️</span><div><small>Cifrada (chave ${x.ch})</small>${caixas(x.cif || "?".repeat(x.orig.length))}</div><span>➡️🔓</span><div><small>Decifrada</small>${caixas(x.dec || "?".repeat(x.orig.length))}</div></div>` : ""}<p>${why}</p></div></div>`; }
      const eRem = m.rem === u.eu, minha = m.vez === u.eu;
      if (m.fase === "cifrar" && !eRem) return `<div class="cf"><p class="cf-cab">${cifra.cabeca(m)}</p><p class="cf-esp">⏳ <b>${u.esc(u.nOutro)}</b> está escolhendo e cifrando uma mensagem secreta para você…</p>${chave}${exemplo}<p class="cf-dica">💡 Já vá treinando: quando a mensagem chegar, cada letra vai <b>voltar ${m.ch} casa${m.ch > 1 ? "s" : ""}</b>.</p></div>`;
      if (m.fase === "decifrar" && eRem) return `<div class="cf"><p class="cf-cab">${cifra.cabeca(m)}</p><p class="cf-esp">⏳ <b>${u.esc(u.nOutro)}</b> está decifrando a sua mensagem…</p><div class="cf-viagem"><div><small>Você mandou</small>${caixas(m.cif)}</div></div>${chave}</div>`;
      if (m.fase === "cifrar" && minha && !mem.w) return `<div class="cf"><p class="cf-cab">${cifra.cabeca(m)}</p><p class="cf-passo">1️⃣ <b>Escolha a mensagem secreta</b> que você vai mandar para ${u.esc(u.nOutro)}:</p><div class="cf-opts">${(mem.opts || []).map(w => `<button type="button" class="btn cf-op" data-w="${w}">✉️ ${w}</button>`).join("")}</div>${chave}${exemplo}</div>`;
      // 2️⃣ escrever letra por letra (cifrar a palavra escolhida ou decifrar a que chegou)
      const base = m.fase === "cifrar" ? mem.w : m.cif, alvo = m.fase === "cifrar" ? "cifrada" : "decifrada", n = base.length, tx = (mem.txt || "").slice(0, n);
      // 🤖 o robô mostra, na régua, a letra de agora andando as casas (não escreve por você: você toca na letra que ele mostrou)
      const rb = mem.rb && mem.rb.rk === rk && mem.rb.k === tx.length ? mem.rb : null, passo = rb ? Math.min(rb.ids.length - 1, Math.floor((Date.now() - rb.t0) / 650)) : -1;
      const reguaRb = rb ? regua(minha).replace(/data-l="([A-Z])"/g, (x, l) => AB.indexOf(l) === rb.ids[passo] ? x + ` data-rb="${passo === rb.ids.length - 1 ? "fim" : "anda"}"` : x) : regua(minha);
      const dir = m.fase === "cifrar" ? 1 : -1, fala = !rb ? "" : passo < rb.ids.length - 1 ? `🤖 A ${rb.k + 1}ª letra é <b>${rb.de}</b>. Olhe na régua: vou andar ${m.ch} casa${m.ch > 1 ? "s" : ""} para ${dir > 0 ? "a frente" : "trás"}: ${"👉".repeat(passo) || "👀"}`
        : `🤖 <b>${rb.de}</b> ${dir > 0 ? "➡️" : "⬅️"} ${m.ch} casa${m.ch > 1 ? "s" : ""} = <b>${AB[rb.ids[passo]]}</b>. Agora toque no <b>${AB[rb.ids[passo]]}</b> que está piscando!`;
      return `<div class="cf"><p class="cf-cab">${cifra.cabeca(m)}</p>${chave}
        <div class="cf-trab"><div><small>${m.fase === "cifrar" ? "A sua mensagem" : "Chegou esta mensagem cifrada"}</small>${caixas(base, "base")}</div>
          <div><small>Mensagem ${alvo} (toque nas letras)</small><div class="cf-cx resp">${base.split("").map((_, k) => `<i class="${k === tx.length ? "agora" : ""}">${tx[k] || ""}</i>`).join("")}</div></div></div>
        ${reguaRb}
        <p class="cf-bts">${robo}<button type="button" class="btn btn-sec btn-peq cf-apaga" ${tx.length ? "" : "disabled"}>⌫ Apagar</button><button type="button" class="btn btn-ok cf-envia" ${tx.length === n ? "" : "disabled"}>📨 Enviar</button></p>
        <p class="cf-rob" aria-live="polite">${fala}</p></div>`; },
    ligar(b, m, u) { const mem = u.mem;
      b.querySelectorAll(".cf-op").forEach(x => x.onclick = () => { mem.w = x.dataset.w; mem.txt = ""; u.repintar(); });
      const base = m.fase === "cifrar" ? mem.w : m.cif; if (!base || m.vez !== u.eu) return;
      b.querySelectorAll(".cf-l").forEach(x => x.onclick = () => { if ((mem.txt || "").length >= base.length) return; mem.txt = (mem.txt || "") + x.dataset.l; u.repintar(); });
      const ap = b.querySelector(".cf-apaga"); if (ap) ap.onclick = () => { mem.txt = (mem.txt || "").slice(0, -1); u.repintar(); };
      const en = b.querySelector(".cf-envia"); if (en) en.onclick = () => { en.disabled = true; en.textContent = "⏳ Enviando…"; u.enviar(m.fase === "cifrar" ? mem.w + "|" + mem.txt : mem.txt); };
      const rb = b.querySelector(".cf-robo"); if (rb) rb.onclick = () => { const k = (mem.txt || "").length; if (k >= base.length) return; const de = base[k], dir = m.fase === "cifrar" ? 1 : -1;
        const ids = [AB.indexOf(de)]; for (let q = 1; q <= m.ch; q++) ids.push((AB.indexOf(de) + dir * q + 26) % 26);
        mem.rb = { rk: mem.rk, k, de, ids, t0: Date.now() }; u.repintar(); };
      const an = mem.rb && mem.rb.rk === mem.rk && mem.rb.k === (mem.txt || "").length ? mem.rb : null;   // a animação continua mesmo que a tela se redesenhe
      if (an && Date.now() - an.t0 < 650 * (an.ids.length - 1) + 50) { clearTimeout(mem.rbT); mem.rbT = setTimeout(u.repintar, 650 - (Date.now() - an.t0) % 650 + 10); if (rb) rb.disabled = true; } },
    mini: m => `<div class="cf-mini">${Array.from({ length: m.R }, (_, i) => `<i>${i < m.hist.length ? (m.hist[i] ? "✅" : "❌") : i === m.hist.length ? "✉️" : "·"}</i>`).join("")}</div>`
  };

  /* ================= ❓ QUIZ DA DUPLA =================
     Os dois respondem a mesma pergunta ao mesmo tempo, em segredo (as respostas ficam em s.r até os dois responderem ou o tempo acabar).
     Estrelas do time: cada um que acerta dá 1 (os dois acertaram = 2). A alternativa certa é a 1ª da lista abaixo; na partida, a ordem é sorteada. */
  const QUIZ = [
    ["Qual destas peças é de <b>entrada</b> (manda informação para o computador)?", ["Teclado", "Monitor", "Impressora", "Caixa de som"], "O teclado manda para o computador as letras que você digita. Monitor, impressora e caixa de som são de <b>saída</b>: entregam o resultado."],
    ["Qual destas peças é de <b>saída</b> (mostra ou entrega o resultado)?", ["Monitor", "Mouse", "Teclado", "Microfone"], "O monitor mostra as imagens que o computador produz. Mouse, teclado e microfone são de <b>entrada</b>."],
    ["O que é <b>hardware</b>?", ["A parte física do computador, que dá para tocar", "Os programas instalados", "A internet", "Uma senha"], "Hardware é tudo o que dá para tocar: teclado, mouse, monitor, placas. Os programas são o <b>software</b>."],
    ["Qual destes é um exemplo de <b>software</b>?", ["O navegador de internet", "O mouse", "O gabinete", "O cabo de rede"], "Software é programa: o navegador, o editor de texto, os jogos. Mouse, gabinete e cabo são hardware."],
    ["Qual destas senhas é a mais <b>forte</b>?", ["Lua$Verde72!", "123456", "minhasenha", "abcdef"], "Senha forte mistura letras maiúsculas e minúsculas, números e símbolos, e não é fácil de adivinhar."],
    ["Para que serve a <b>memória RAM</b>?", ["Guardar o que está sendo usado agora, enquanto o computador está ligado", "Guardar os arquivos para sempre", "Imprimir os trabalhos", "Ligar o computador à internet"], "A RAM guarda só o que está aberto agora e se esvazia quando o computador desliga. Quem guarda os arquivos é o SSD ou o HD."],
    ["O que significa a sigla <b>CPU</b>?", ["Unidade Central de Processamento", "Computador Pessoal Útil", "Cabo Para Unir", "Central de Programas Úteis"], "CPU vem do inglês <i>Central Processing Unit</i>: Unidade Central de Processamento. É o processador, que faz as contas do computador."],
    ["O cadeado 🔒 ao lado do endereço do site mostra que…", ["a conexão com o site é protegida (criptografada)", "o site é proibido", "o site está fechado", "o site é pago"], "O cadeado (HTTPS) mostra que o que você manda viaja embaralhado. Atenção: ele não garante que o site seja honesto."],
    ["Chegou: “Você ganhou um prêmio! Clique no link e mande a sua senha.” O que fazer?", ["Não clicar e avisar um adulto", "Clicar logo, antes que acabe", "Mandar a senha", "Repassar para os amigos"], "É um golpe para roubar senhas (o nome é <i>phishing</i>, “pescaria”). Ninguém sério pede a sua senha por mensagem."],
    ["Qual atalho <b>copia</b> o que está selecionado?", ["Ctrl + C", "Ctrl + V", "Ctrl + Z", "Ctrl + P"], "Ctrl + C copia, Ctrl + V cola, Ctrl + Z desfaz e Ctrl + P imprime."],
    ["Qual atalho <b>cola</b> o que foi copiado?", ["Ctrl + V", "Ctrl + C", "Ctrl + Z", "Ctrl + P"], "Ctrl + V cola. Para lembrar: o C de copiar vem antes, e o V fica logo ao lado do C no teclado."],
    ["Qual atalho <b>desfaz</b> a última coisa que você fez?", ["Ctrl + Z", "Ctrl + C", "Ctrl + V", "Ctrl + P"], "Ctrl + Z desfaz. Apagou sem querer? Ctrl + Z traz de volta."],
    ["O que é um <b>navegador</b>?", ["O programa que abre os sites, como o Chrome", "Um cabo de internet", "Um tipo de vírus", "Uma peça do gabinete"], "Navegador é o programa que abre as páginas da internet: Chrome, Edge e Firefox são exemplos."],
    ["O que é um <b>pixel</b>?", ["Cada pontinho que forma a imagem da tela", "Um tipo de vírus", "Um cabo de vídeo", "Uma tecla"], "A imagem da tela é feita de milhares de pontinhos coloridos, os pixels. O nome vem do inglês <i>picture element</i>: elemento da imagem."],
    ["Segurando a tecla <b>Shift</b> e apertando uma letra, você…", ["escreve a letra maiúscula", "apaga a letra", "pula de linha", "desliga o computador"], "Shift + letra = letra maiúscula. Shift + número escreve o símbolo de cima da tecla (Shift + 2 = @)."],
    ["Qual tecla apaga a letra que está à <b>esquerda</b> do cursor?", ["Backspace", "Delete", "Enter", "Tab"], "O Backspace (a seta para a esquerda, em cima do Enter) apaga para trás. O Delete apaga a letra da direita."],
    ["Para onde vai o arquivo que você exclui no Windows?", ["Para a Lixeira", "Para a impressora", "Para o mouse", "Para a internet"], "Ele vai para a Lixeira, e dá para restaurar. Só some de vez quando a Lixeira é esvaziada."],
    ["O que é guardar um arquivo “na <b>nuvem</b>”?", ["Guardar em computadores da internet, para abrir de qualquer lugar", "Guardar no céu", "Apagar o arquivo", "Imprimir o arquivo"], "A nuvem são computadores ligados à internet que guardam os seus arquivos, como o Google Drive. Você abre de qualquer lugar com o seu login."],
    ["Quantos <b>bits</b> tem 1 <b>byte</b>?", ["8", "2", "10", "100"], "Bit é o menor pedacinho de informação: 0 ou 1. Um byte junta 8 bits, o suficiente para guardar uma letra."],
    ["O que é um <b>vírus</b> de computador?", ["Um programa feito para causar estragos ou roubar dados", "Uma peça quebrada", "Uma gripe do técnico", "Um tipo de mouse"], "Vírus é um programa malicioso. O antivírus ajuda a encontrar e bloquear esses programas."],
    ["Qual destes é um <b>sistema operacional</b>?", ["Windows", "Google", "Mouse", "Wi-Fi"], "O sistema operacional é o programa principal, que faz o computador funcionar: Windows, Linux e Android são exemplos."],
    ["Qual destes arquivos é uma <b>imagem</b>?", ["foto.png", "musica.mp3", "trabalho.docx", "jogo.exe"], "A extensão (as letras depois do ponto) diz o tipo do arquivo: .png é imagem, .mp3 é som, .docx é texto do Word e .exe é programa."],
    ["O que é o <b>Wi-Fi</b>?", ["Um jeito de ligar os aparelhos à rede sem fio", "Um cabo azul", "Um programa de desenho", "Uma impressora"], "O Wi-Fi liga o celular e o computador à rede pelo ar, por ondas de rádio, sem cabo."],
    ["O que é <b>cyberbullying</b>?", ["Ofender, ameaçar ou humilhar alguém pela internet", "Um jogo on-line", "Um antivírus", "Um tipo de senha"], "É o bullying feito pela internet. Se acontecer com você ou com um colega: não responda, guarde as provas (print) e avise um adulto."],
    ["Antes de <b>compartilhar</b> uma notícia, o que é bom fazer?", ["Conferir em sites confiáveis se ela é verdadeira", "Compartilhar rápido", "Trocar o título", "Mandar para todos os grupos"], "Notícia falsa (<i>fake news</i>) se espalha rápido. Conferir em mais de um site confiável antes de compartilhar evita espalhar mentira."],
    ["Qual peça guarda os arquivos mesmo com o computador <b>desligado</b>?", ["O SSD ou o HD", "A memória RAM", "O monitor", "O mouse"], "SSD e HD guardam os arquivos sem precisar de energia. A RAM se esvazia quando o computador desliga."],
    ["Numa planilha, o que é a célula <b>B4</b>?", ["O quadradinho da coluna B com a linha 4", "A linha B inteira", "A 4ª planilha", "Um gráfico"], "A célula tem o endereço da coluna (letra) e da linha (número): B4 = coluna B, linha 4."],
    ["Qual símbolo todo endereço de <b>e-mail</b> tem?", ["@ (arroba)", "#", "$", "&"], "Todo e-mail tem a @ (arroba) entre o nome e o provedor, como em nome@provedor.com."],
    ["Para que serve o <b>antivírus</b>?", ["Procurar e bloquear programas maliciosos", "Deixar a internet mais rápida", "Imprimir mais rápido", "Desenhar"], "O antivírus vigia o computador e bloqueia vírus e outros programas maliciosos."],
    ["Num texto, o que faz a tecla <b>Enter</b>?", ["Pula para a linha de baixo", "Apaga a palavra", "Deixa a letra maiúscula", "Fecha o programa"], "O Enter começa uma linha nova (um novo parágrafo). Num formulário, ele também confirma o que você escreveu."]
  ];
  const QUIZ_NIV = { facil: { N: 5, mais: 15 }, normal: { N: 6, mais: 10 }, dificil: { N: 8, mais: 5 } };
  const qNiv = c => QUIZ_NIV[(c || {}).coopQuiz] || QUIZ_NIV.normal;
  /* ❓ 26/12/2026: as perguntas vêm prontas do painel (js/quiz-turma.js: o assunto da turma) e a pergunta da vez viaja na partida (m.q).
     Sem o arquivo, ou numa partida que já estava aberta, valem as 30 gerais. O Firebase não aceita lista dentro de lista: por isso { p, o, e }. */
  const perguntas = n => P.quizTurma && P.quizTurma.sortear ? P.quizTurma.sortear(n, P.quizDe) : embaralhar(QUIZ).slice(0, n).map(q => ({ p: q[0], o: q[1], e: q[2] }));
  const daVez = m => m.q ? [m.q.p, m.q.o, m.q.e] : QUIZ[(m.qs || [])[m.i]] || ["?", ["?", "?", "?", "?"], ""];
  const VER_QUIZ = 7000, LETRAS = ["A", "B", "C", "D"];
  const quiz = {
    coop: true, segredo: true, meta: "pelo menos 3 de cada 4 estrelas",
    mesa: { id: "quizdupla", nome: "Quiz da dupla", da: "do Quiz da dupla", no: "no Quiz da dupla", ic: "❓🤝", dur: "⏳ 3 min", tipo: ["longo", "juntos"], coop: true,
      como: [["❓❓", "A mesma pergunta de Informática aparece para os <b>dois ao mesmo tempo</b>. Cada um responde <b>em segredo</b>, no seu computador."],
        ["⭐", "Cada um que acerta ganha <b>1 estrela</b> para o time: os dois acertaram = <b>2 estrelas</b>. Depois, os dois veem a resposta certa e a explicação."],
        ["🎯🤝", "Leia com calma: o time cumpre a missão com <b>3 de cada 4 estrelas</b>. Errou? Leia a explicação: a pergunta pode voltar outro dia!"]],
      tutTempo: "⏱️ Cada pergunta tem um tempo. Quem não responder a tempo não ganha a estrela daquela pergunta." },
    sabia: "O <b>ENIAC</b>, um dos primeiros computadores eletrônicos, ficou pronto em 1946 e pesava cerca de <b>27 toneladas</b>: ocupava uma sala inteira. Hoje, um celular faz muito mais contas por segundo do que ele.",
    novo(m, s, agora, cfg) { const n = qNiv(cfg); m.N = n.N; s.qz = perguntas(n.N); m.q = s.qz[0]; m.ords = s.qz.map(() => embaralhar([0, 1, 2, 3]).join("")); m.i = 0; m.fase = "resp"; m.feito = {}; m.est = 0; m.hist = []; m.ult = null; m.vez = null;
      m.prazo = agora + (((cfg || {}).tempo || 20) + n.mais) * 1000; s.r = {}; },
    revela(m, s, agora) { const ord = m.ords[m.i], r = s.r || {}, certa = ord.indexOf("0"), ok = id => r[id] != null && r[id] === certa ? 1 : 0, st = ok(m.a) + ok(m.b);
      m.ult = { i: m.i, ra: r[m.a] != null ? r[m.a] : -1, rb: r[m.b] != null ? r[m.b] : -1, certa, st }; m.est += st; m.hist = m.hist.concat(st); m.fase = "ver"; m.vez = null; s.r = {}; return agora + VER_QUIZ; },
    jogar(m, de, mv, s, agora) { const k = +mv; if (m.fase !== "resp" || m.feito[de] || !(k >= 0 && k < 4) || !Number.isInteger(k)) return null;
      s.r = s.r || {}; s.r[de] = k; m.feito = Object.assign({}, m.feito, { [de]: 1 });
      if (!(m.feito[m.a] && m.feito[m.b])) return { vez: null, mantem: true };
      return { vez: null, prazo: quiz.revela(m, s, agora) }; },
    tempo(m, s, agora, cfg) {
      if (m.fase === "ver") { if (m.i + 1 >= m.N) return { fim: null, mot: "fim", nivel: nivelDe(m.est, m.N * 2, .75) };
        m.i++; if (s.qz && s.qz[m.i]) m.q = s.qz[m.i]; m.fase = "resp"; m.feito = {}; m.ult = null; return { vez: null, prazo: agora + (((cfg || {}).tempo || 20) + qNiv(cfg).mais) * 1000 }; }
      const faltou = [m.a, m.b].filter(id => !m.feito[id]); return { vez: null, prazo: quiz.revela(m, s, agora), perdem: faltou }; },
    resumo: m => `fizeram ${m.est} de ${m.N * 2} estrelas no Quiz da dupla`,
    sub: m => `O time fez <b>${m.est} de ${m.N * 2}</b> estrelas ⭐ (a missão pedia ${Math.ceil(m.N * 2 * .75)}).`,
    estado: m => `pergunta ${Math.min(m.i + 1, m.N)} de ${m.N} · ⭐ ${m.est}`,
    info: (m, id) => m.fase === "resp" ? (m.feito[id] ? "✅ respondeu" : "🤔 pensando…") : "📖 lendo",
    cabeca: m => `❓ Pergunta <b>${Math.min(m.i + 1, m.N)} de ${m.N}</b> · estrelas do time: <b>${m.est}</b> ⭐ (meta: ${Math.ceil(m.N * 2 * .75)})`,
    faixa: () => "Responda",
    faixaToda: (m, eu, nO) => m.fase === "ver" ? "💡 <b>Leiam a explicação.</b> A próxima pergunta já vem" : m.feito[eu] ? `✅ Resposta enviada. Esperando <b>${nO}</b> responder…` : `❓ <b>RESPONDA!</b> Pergunta ${m.i + 1} de ${m.N}`,
    minha: (m, eu) => m.fase === "resp" && !m.feito[eu],
    tela(m, u) { const q = daVez(m), ord = m.ords[m.i].split("").map(Number), ver = m.fase === "ver" && m.ult, eu = u.eu, ra = ver ? (eu === m.a ? m.ult.ra : m.ult.rb) : -1, ro = ver ? (eu === m.a ? m.ult.rb : m.ult.ra) : -1;
      if (!ver && m.feito[eu] == null) u.mem.marcou = null;
      const alt = (k, j) => { const cls = ver ? (j === m.ult.certa ? " certa" : j === ra || j === ro ? " errada" : "") : u.mem.marcou === j ? " marcada" : "";
        const marcas = ver ? `${j === ra ? `<i class="qd-eu">você</i>` : ""}${j === ro ? `<i class="qd-ele">${u.esc(u.nOutro)}</i>` : ""}` : "";
        return `<button type="button" class="qd-alt${cls}" data-mv="${j}" ${!ver && !m.feito[eu] && m.fase === "resp" ? "" : "disabled"}><b>${LETRAS[j]}</b><span>${q[1][k]}</span>${marcas}</button>`; };
      return `<div class="qd"><p class="cf-cab">${quiz.cabeca(m)} ${m.hist.map(x => `<i class="qd-h">${"⭐".repeat(x) || "▫️"}</i>`).join("")}</p>
        <p class="qd-p">${q[0]}</p><div class="qd-alts">${ord.map((k, j) => alt(k, j)).join("")}</div>
        ${ver ? `<div class="qd-exp${m.ult.st ? " ok" : ""}"><p><b>${m.ult.st === 2 ? "⭐⭐ Os dois acertaram!" : m.ult.st === 1 ? "⭐ Um de vocês acertou: o time ganhou 1 estrela." : "Desta vez ninguém acertou."}</b></p><p>💡 ${q[2]}</p></div>`
        : `<p class="qd-seg">🤫 ${m.feito[u.outro] ? u.esc(u.nOutro) + " já respondeu (em segredo)." : u.esc(u.nOutro) + " ainda está pensando."}</p>`}</div>`; },
    ligar(b, m, u) { b.querySelectorAll(".qd-alt[data-mv]").forEach(x => x.addEventListener("click", () => { u.mem.marcou = +x.dataset.mv; x.classList.add("marcada"); })); },
    mini: m => `<div class="cf-mini">${Array.from({ length: m.N }, (_, i) => `<i>${i < m.hist.length ? ("⭐".repeat(m.hist[i]) || "▫️") : i === m.hist.length ? "❓" : "·"}</i>`).join("")}</div>`
  };

  /* ================= 🏃 REVEZAMENTO DO TECLADO =================
     O time digita um texto juntos, uma palavra cada um, contra o relógio. Errou a palavra? Tenta de novo (o erro não vai para a tela de ninguém:
     só a palavra certa é publicada, então não existe texto livre). O tempo da vez acabou? O colega assume a MESMA palavra. */
  const FRASES = [
    "O mouse move a setinha na tela.",
    "A senha forte mistura letras, números e símbolos.",
    "Antes de clicar num link, confira se o site é confiável.",
    "O teclado serve para digitar letras e números.",
    "Salve o arquivo para não perder o seu trabalho.",
    "A impressora passa o arquivo da tela para o papel.",
    "Nunca conte a sua senha para ninguém.",
    "O monitor mostra as imagens do computador.",
    "A Lixeira guarda os arquivos que você excluiu.",
    "O processador faz as contas do computador."
  ];
  const REV_NIV = { facil: { T: 180, acento: false }, normal: { T: 120, acento: true }, dificil: { T: 90, acento: true } };
  const rNiv = c => REV_NIV[(c || {}).coopRev] || REV_NIV.normal;
  const tiraPont = s => String(s || "").normalize("NFC").trim().replace(/[.,!?;:]+$/, "").toLowerCase();
  const semAcento = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
  const igual = (dig, pal, acento) => { const a = tiraPont(dig), b = tiraPont(pal); return a === b || (!acento && semAcento(a) === semAcento(b)); };
  const ACENTOS = { "á": ["´", "A"], "é": ["´", "E"], "í": ["´", "I"], "ó": ["´", "O"], "ú": ["´", "U"], "ã": ["~", "A"], "õ": ["~", "O"], "â": ["^", "A"], "ê": ["^", "E"], "ô": ["^", "O"], "à": ["Shift", "`", "A"], "ç": ["Ç"] };
  const revez = {
    coop: true, meta: "terminaram o texto antes do tempo",
    mesa: { id: "revez", nome: "Revezamento do teclado", da: "do Revezamento do teclado", no: "no Revezamento do teclado", ic: "🏃⌨️", dur: "⚡ 2 min", tipo: ["rapido", "juntos"], coop: true,
      como: [["🏃🔁", "É uma corrida de <b>revezamento</b>: vocês digitam um texto juntos, <b>uma palavra cada um</b>. Terminou a sua? O bastão passa para o colega."],
        ["⌨️↩️", "Digite a palavra <b>igualzinha</b>, com os acentos, e aperte <b>Enter</b>. Errou? Confira letra por letra e tente de novo. O 🤖 robô mostra como fazer o acento."],
        ["⏱️🏁", "O time tem um tempo para terminar o texto todo. Se a sua vez demorar demais, o colega <b>assume a palavra</b>!"]],
      tutTempo: "⏱️ Cada vez tem um tempo; se acabar, o bastão passa e o colega digita a mesma palavra. A corrida toda também tem um tempo." },
    sabia: "O teclado do computador se chama <b>QWERTY</b> por causa das 6 primeiras letras da linha de cima. No Brasil, o padrão é o <b>ABNT2</b>, que tem a tecla <b>Ç</b> e as teclas de acento.",
    novo(m, s, agora, cfg) { const n = rNiv(cfg), f = embaralhar(FRASES).slice(0, 2); m.pal = f.join(" ").split(" "); m.quem = m.pal.map(() => 0); m.i = 0; m.err = 0; m.ac = n.acento ? 1 : 0;
      m.fimEm = agora + n.T * 1000; m.T = n.T; m.vez = m.a; m.prazo = Math.min(agora + ((cfg || {}).tempo || 20) * 1000, m.fimEm); },
    jogar(m, de, mv, s, agora, cfg) { if (m.vez !== de || typeof mv !== "string" || mv.length > 40) return null;
      if (!igual(mv, m.pal[m.i], m.ac)) { m.err++; return { vez: de, mantem: true }; }
      m.quem = m.quem.slice(); m.quem[m.i] = de === m.a ? 1 : 2; m.i++; m.err = 0;
      if (m.i >= m.pal.length) return { fim: null, mot: "pronto", nivel: 2 };
      const o = outroDe(m, de); return { vez: o, prazo: Math.min(agora + ((cfg || {}).tempo || 20) * 1000, m.fimEm) }; },
    tempo(m, s, agora, cfg) { if (agora >= m.fimEm - 300) return { fim: null, mot: "tempo", nivel: m.i * 2 >= m.pal.length ? 1 : 0 };
      const q = m.vez, o = outroDe(m, q); m.err = 0; return { vez: o, prazo: Math.min(agora + ((cfg || {}).tempo || 20) * 1000, m.fimEm), perdem: [q] }; },
    resumo: m => m.i >= m.pal.length ? "terminaram o Revezamento do teclado a tempo" : `digitaram ${m.i} de ${m.pal.length} palavras no Revezamento do teclado`,
    sub: m => m.i >= m.pal.length ? `O time digitou as <b>${m.pal.length} palavras</b> antes do tempo acabar!` : `O tempo acabou com <b>${m.i} de ${m.pal.length}</b> palavras digitadas.`,
    estado: m => `palavra ${Math.min(m.i + 1, m.pal.length)} de ${m.pal.length}`,
    info: (m, id) => `palavras: <b>${m.quem.filter(x => x === (id === m.a ? 1 : 2)).length}</b>`,
    cabeca: m => `🏃 Palavra <b>${Math.min(m.i + 1, m.pal.length)} de ${m.pal.length}</b> · 🏁 tempo da corrida: <b class="rv-total" data-fim="${m.fimEm}">${Math.max(0, Math.ceil((m.fimEm - P.relogio.agora()) / 1000))} s</b>`,
    faixa: m => `Digite: <b>${m.pal[m.i] || ""}</b>`,
    tela(m, u) { const mem = u.mem, minha = !m.fim && m.vez === u.eu, w = m.pal[m.i] || "";
      if (mem.i !== m.i || mem.vez !== m.vez) { mem.i = m.i; mem.vez = m.vez; mem.txt = ""; mem.err0 = m.err; }
      const errou = minha && m.err > (mem.err0 || 0), ac = [...w.toLowerCase()].filter(c => ACENTOS[c]);
      return `<div class="rv"><p class="cf-cab">${revez.cabeca(m)}</p>
        <p class="rv-texto">${m.pal.map((p, k) => `<span class="${k < m.i ? "q" + m.quem[k] : k === m.i ? "agora" : ""}">${u.esc(p)}</span>`).join(" ")}</p>
        <p class="rv-leg"><i class="q1"></i> ${u.esc(m.a === u.eu ? "você" : u.nOutro)} · <i class="q2"></i> ${u.esc(m.b === u.eu ? "você" : u.nOutro)}${m.ac ? "" : " · nível fácil: o acento não é cobrado"}</p>
        ${minha ? `<div class="rv-vez"><span class="rv-bastao">🏃 O bastão está com você! Digite:</span><b class="rv-w">${u.esc(w)}</b>
          <input class="rv-in${errou ? " erro" : ""}" type="text" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="digite a palavra ${u.esc(w)}" value="${u.esc(mem.txt || "")}">
          <button type="button" class="btn btn-ok rv-ok">↩️ Enter</button></div>
          ${errou ? `<p class="rv-erro">❌ Não ficou igual. Confira letra por letra${ac.length && m.ac ? " (e o acento!)" : ""} e tente de novo.</p>` : ""}
          ${ac.length ? `<p class="cf-bts"><button type="button" class="btn btn-sec btn-peq rv-robo">🤖 Como faço o ${ac[0]}?</button></p><div class="rv-teclas" aria-live="polite">${revez.teclas(m, mem, ac[0])}</div>` : ""}`
        : `<p class="cf-esp">⏳ O bastão está com <b>${u.esc(u.nOutro)}</b>. Prepare-se: a próxima palavra é <b>${u.esc(m.pal[m.i + 1] || "a última!")}</b>.</p>`}</div>`; },
    // 🤖 o robô acende as teclas na ordem certa (mini simulação); quem digita é o aluno. Desenhado pelo tempo: sobrevive à tela se redesenhar
    teclas(m, mem, c) { const r = mem.rbw; if (!r || r.i !== m.i) return ""; const ks = ACENTOS[c], n = Math.floor((Date.now() - r.t0) / 700);
      return ks.map((k, q) => `<kbd class="${n > q ? "acesa" : ""}">${k}</kbd>`).join("<span>+</span>") + `<span>=</span><kbd class="res${n > ks.length ? " acesa" : ""}">${c}</kbd><small>${ks.length > 1 && ks[0] !== "Shift" ? `Aperte e solte o <b>${ks[0]}</b> (a tela ainda não muda) e depois aperte o <b>${ks[1]}</b>.` : ks[0] === "Shift" ? "Segure o <b>Shift</b>, aperte a tecla <b>`</b> (ao lado do P) e solte; depois aperte o <b>A</b>." : "O Ç tem tecla própria no teclado ABNT2, ao lado do L."}</small>`; },
    ligar(b, m, u) { const mem = u.mem, inp = b.querySelector(".rv-in");
      const tot = b.querySelector(".rv-total"); if (tot) { clearInterval(mem.iv); mem.iv = setInterval(() => { if (!tot.isConnected) return clearInterval(mem.iv); const r = Math.max(0, Math.ceil((+tot.dataset.fim - P.relogio.agora()) / 1000)); tot.textContent = r + " s"; tot.classList.toggle("pouco", r <= 15); }, 500); }
      if (!inp) return; const manda = () => { const v = inp.value.trim(); if (!v) return; inp.disabled = true; const ok = b.querySelector(".rv-ok"); if (ok) ok.disabled = true; mem.err0 = m.err; u.enviar(v); };
      inp.oninput = () => { mem.txt = inp.value; inp.classList.remove("erro"); };
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); manda(); } };
      b.querySelector(".rv-ok").onclick = manda;
      setTimeout(() => { if (inp.isConnected && !inp.disabled) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }, 30);
      const rb = b.querySelector(".rv-robo"); if (rb) rb.onclick = () => { mem.rbw = { i: m.i, t0: Date.now() }; u.repintar(); };
      const r = mem.rbw; if (r && r.i === m.i && Date.now() - r.t0 < 700 * 4) { clearTimeout(mem.rbT); mem.rbT = setTimeout(u.repintar, 700 - (Date.now() - r.t0) % 700 + 10); } },
    mini: m => `<div class="rv-mini"><i style="width:${Math.round(m.i * 100 / m.pal.length)}%"></i></div>`
  };

  /* ================= 🎨 PIXEL ART EM DUPLA =================
     Os dois copiam um desenho de 10 × 10 pixels: quem é "a" pinta as colunas 1 a 5 e quem é "b", as colunas 6 a 10, AO MESMO TEMPO.
     Para não escrever no banco a cada clique, a tela junta os pixels pintados e manda um pacote a cada 1,2 s ("i.c|i.c|…"). */
  const PX_N = 10, PX_MEIO = 5;
  const MODELOS = {   // . = sem cor; 1 a 4 = cores da paleta do desenho (desenhos originais, feitos para o portal)
    pasta: { nome: "Pasta de arquivos", pal: ["#5b3a0a", "#f4b400", "#ffd95a"], px: ["..........", ".1111.....", "122221....", "1222211111", "1333333331", "1333333331", "1333333331", "1333333331", "1111111111", ".........."] },
    monitor: { nome: "Monitor", pal: ["#263238", "#42a5f5", "#90a4ae"], px: ["1111111111", "1222222221", "1222222221", "1222222221", "1222222221", "1222222221", "1111111111", "....33....", "...3333...", ".........."] },
    coracao: { nome: "Coração (curtir)", pal: ["#7f0000", "#e53935", "#ff8a80"], px: [".11....11.", "1221..1221", "1232112221", "1322222221", "1222222221", ".12222221.", "..122221..", "...1221...", "....11....", ".........."] },
    disquete: { nome: "Disquete (Salvar)", pal: ["#1a237e", "#3f51b5", "#e0e0e0", "#9e9e9e"], px: ["111111111.", "1233333421", "1233333421", "1233333221", "1222222221", "1244444421", "1244444421", "1244444421", "1111111111", ".........."] },
    nuvem: { nome: "Nuvem (guardar na internet)", pal: ["#1565c0", "#e3f2fd", "#90caf9"], px: ["..........", "..........", "...1111...", "..122221..", ".11222211.", "1222222221", "1222233221", "1233333321", ".11111111.", ".........."] },
    bateria: { nome: "Bateria carregando", pal: ["#263238", "#43a047", "#c8e6c9"], px: ["..........", "..........", "111111111.", "1222223311", "1222223311", "1222223311", "1222223311", "111111111.", "..........", ".........."] },
    lupa: { nome: "Lupa (Pesquisar)", pal: ["#37474f", "#b3e5fc", "#8d6e63"], px: ["..1111....", ".122221...", "12222221..", "12222221..", "12222221..", ".122221...", "..11113...", "......33..", ".......33.", "........3."] },
    cadeado: { nome: "Cadeado (senha)", pal: ["#5d4037", "#9e9e9e", "#ffb300", "#4e342e"], px: ["...2222...", "..2....2..", "..2....2..", ".11111111.", ".13333331.", ".13344331.", ".13344331.", ".13333331.", ".11111111.", ".........."] }
  };
  const alvoDe = mod => MODELOS[mod].px.join("").split("").map(c => c === "." ? 0 : +c);
  const PIX_NIV = { facil: 180, normal: 120, dificil: 90 };
  const meuLado = (m, id, i) => (i % PX_N < PX_MEIO) === (id === m.a);
  function contaPx(m) { const al = alvoDe(m.mod); let alvo = 0, certo = 0, sobra = 0, a = 0, b = 0, ta = 0, tb = 0;
    al.forEach((v, i) => { const esq = i % PX_N < PX_MEIO, t = m.tab[i]; if (v) { alvo++; esq ? ta++ : tb++; if (t === v) { certo++; esq ? a++ : b++; } } else if (t) sobra++; });
    return { alvo, certo, sobra, a, b, ta, tb, nota: Math.max(0, certo - sobra) / alvo }; }
  const pixel = {
    coop: true, meta: "copiaram o desenho inteiro, pixel por pixel",
    mesa: { id: "pixel", nome: "Pixel art em dupla", da: "da Pixel art em dupla", no: "na Pixel art em dupla", ic: "🎨🟦", dur: "⚡ 2 min", tipo: ["rapido", "juntos"], coop: true,
      como: [["🖼️🔍", "A imagem da tela é feita de quadradinhos coloridos chamados <b>pixels</b>. Vocês vão copiar um desenho, <b>pixel por pixel</b>."],
        ["⬅️➡️", "Cada um pinta <b>uma metade</b>: as colunas 1 a 5 ficam com um, e as 6 a 10, com o outro. Escolha a cor e toque (ou arraste) nos quadradinhos. Os dois pintam ao mesmo tempo!"],
        ["🤝✅", "O desenho só fica pronto com as <b>duas metades</b>. Pintou errado? Pinte por cima ou use a 🧽 borracha. Ficou igualzinho? Missão cumprida!"]],
      tutTempo: "⏱️ Aqui ninguém espera a vez: os dois pintam ao mesmo tempo até o relógio acabar." },
    sabia: "A palavra <b>pixel</b> vem do inglês <i>picture element</i>, “elemento da imagem”. Uma tela Full HD tem 1920 × 1080 pixels: são mais de <b>2 milhões</b> de quadradinhos acendendo juntos!",
    novo(m, s, agora, cfg) { const ks = Object.keys(MODELOS); m.mod = ks[Math.floor(Math.random() * ks.length)]; m.tab = Array(PX_N * PX_N).fill(0); m.vez = null; m.T = PIX_NIV[(cfg || {}).coopPix] || PIX_NIV.normal; m.prazo = agora + m.T * 1000; m.pct = 0; },
    jogar(m, de, mv) { if (typeof mv !== "string" || mv.length > 400) return null; const np = MODELOS[m.mod].pal.length; let n = 0; const t = m.tab.slice();
      mv.split("|").slice(0, 50).forEach(x => { const [i, c] = x.split(".").map(Number); if (Number.isInteger(i) && i >= 0 && i < PX_N * PX_N && Number.isInteger(c) && c >= 0 && c <= np && meuLado(m, de, i)) { t[i] = c; n++; } });
      if (!n) return null; m.tab = t; const k = contaPx(m); m.pct = Math.round(k.nota * 100);
      if (k.certo === k.alvo && !k.sobra) return { fim: null, mot: "pronto", nivel: 2 };
      return { vez: null, mantem: true }; },
    tempo(m) { const k = contaPx(m); return { fim: null, mot: "tempo", nivel: k.certo === k.alvo && !k.sobra ? 2 : k.nota >= .5 ? 1 : 0 }; },
    resumo: m => m.pct >= 100 ? `copiaram a ${MODELOS[m.mod].nome.toLowerCase()} pixel por pixel` : `copiaram ${m.pct}% da ${MODELOS[m.mod].nome.toLowerCase()} em pixel art`,
    sub: m => { const k = contaPx(m); return k.certo === k.alvo && !k.sobra ? `O time copiou os <b>${k.alvo} pixels</b> do desenho, sem errar nenhum!` : `O time acertou <b>${k.certo} de ${k.alvo}</b> pixels${k.sobra ? ` e pintou ${k.sobra} a mais, fora do desenho` : ""} (${m.pct}% do desenho).`; },
    estado: m => `${MODELOS[m.mod].nome.toLowerCase()} · ${m.pct}% pronto`,
    info: (m, id) => { const k = contaPx(m); return id === m.a ? `lado esquerdo: <b>${k.a}</b> de ${k.ta}` : `lado direito: <b>${k.b}</b> de ${k.tb}`; },
    cabeca: m => `🎨 Desenho: <b>${MODELOS[m.mod].nome}</b> · pronto: <b class="px-pct">${m.pct}%</b>`,
    faixa: () => "Pinte o seu lado",
    faixaToda: (m, eu) => `🎨 <b>PINTEM JUNTOS!</b> Você pinta o lado ${eu === m.a ? "<b>esquerdo</b> (colunas 1 a 5)" : "<b>direito</b> (colunas 6 a 10)"}`,
    minha: () => true,
    tela(m, u) { const mem = u.mem, md = MODELOS[m.mod], al = alvoDe(m.mod), pend = mem.pend || {};
      if (mem.cor == null || mem.cor > md.pal.length) mem.cor = 1;
      Object.keys(pend).forEach(i => { if (m.tab[i] === pend[i] && !(mem.fila || {})[i]) delete pend[i]; });
      const cor = c => c ? md.pal[c - 1] : "";
      const cel = (v, i, big) => `<${big ? "button type=\"button\"" : "i"} class="px-c${big && !meuLado(m, u.eu, i) ? " outro" : ""}${big && i % PX_N === PX_MEIO ? " meio" : ""}" ${big ? `data-px="${i}" ${meuLado(m, u.eu, i) && !m.fim ? "" : "disabled"} aria-label="pixel linha ${Math.floor(i / PX_N) + 1}, coluna ${i % PX_N + 1}"` : ""} style="${v ? "background:" + cor(v) : ""}"></${big ? "button" : "i"}>`;
      const tela = m.tab.map((v, i) => cel(pend[i] != null ? pend[i] : v, i, true)).join("");
      return `<div class="px"><p class="cf-cab">${pixel.cabeca(m)}</p><div class="px-jogo">
        <div class="px-modelo"><small>🖼️ O modelo: cada quadradinho é <b>um pixel</b></small><div class="px-g mini">${al.map((v, i) => cel(v, i)).join("")}</div><p class="px-lados"><span>⬅️ ${u.esc(m.a === u.eu ? "você" : u.nOutro)}</span><span>${u.esc(m.b === u.eu ? "você" : u.nOutro)} ➡️</span></p></div>
        <div class="px-tela"><div class="px-g big${u.eu === m.a ? " esq" : " dir"}">${tela}</div></div></div>
        <div class="px-pal">${md.pal.map((c, k) => `<button type="button" class="px-cor${mem.cor === k + 1 ? " on" : ""}" data-cor="${k + 1}" style="background:${c}" aria-label="cor ${k + 1}"></button>`).join("")}<button type="button" class="px-cor borr${mem.cor === 0 ? " on" : ""}" data-cor="0" aria-label="borracha">🧽</button><span class="px-dica">Escolha a cor e pinte o <b>seu lado</b>. Dá para arrastar!</span></div></div>`; },
    ligar(b, m, u) { const mem = u.mem; mem.pend = mem.pend || {}; mem.fila = mem.fila || {};
      b.querySelectorAll(".px-cor").forEach(x => x.onclick = () => { mem.cor = +x.dataset.cor; b.querySelectorAll(".px-cor").forEach(z => z.classList.toggle("on", z === x)); });
      const md = MODELOS[m.mod], g = b.querySelector(".px-g.big"); if (!g || m.fim) return;
      const mandar = () => { mem.tm = null; const ks = Object.keys(mem.fila); if (!ks.length) return; const tx = ks.map(i => i + "." + mem.fila[i]).join("|"); mem.fila = {}; u.enviar(tx); };
      const pinta = el => { if (!el || !el.dataset || el.dataset.px == null || el.disabled) return; const i = +el.dataset.px; if (mem.pend[i] === mem.cor && m.tab[i] === mem.cor) return;
        mem.pend[i] = mem.cor; mem.fila[i] = mem.cor; el.style.background = mem.cor ? md.pal[mem.cor - 1] : ""; if (!mem.tm) mem.tm = setTimeout(mandar, 1200); };
      // arrastar: o botão do mouse (ou o dedo) fica apertado e cada quadradinho por onde passa é pintado
      g.onpointerdown = e => { mem.arr = true; try { g.releasePointerCapture(e.pointerId); } catch (x) {} pinta(e.target.closest(".px-c")); e.preventDefault(); };
      g.onpointermove = e => { if (!mem.arr) return; pinta(document.elementFromPoint(e.clientX, e.clientY)); };
      if (!mem.solta) { mem.solta = () => { mem.arr = false; }; window.addEventListener("pointerup", mem.solta); window.addEventListener("pointercancel", mem.solta); } },
    mini: m => { const md = MODELOS[m.mod]; return `<div class="px-g micro">${m.tab.map(v => `<i style="${v ? "background:" + md.pal[v - 1] : ""}"></i>`).join("")}</div>`; }
  };

  P.mesasJogos = P.mesasJogos || {};
  Object.assign(P.mesasJogos, { cifra, quizdupla: quiz, revez, pixel });
  P.mesasCoop = { cesar, PALAVRAS, QUIZ, perguntas, FRASES, MODELOS, igual, contaPx, alvoDe, CIFRA_NIV, QUIZ_NIV, REV_NIV, PIX_NIV };
})();
