/* ============================================================
   ⌨️ TREINO DE DIGITAÇÃO (31/12/2026, desenho aprovado pelo professor) — Prof. Welington Laignier
   Um jogo da sala (js/jogos-base.js): aparece na 🚦 sala de espera e na 🎮 Sala de jogos.
   - 5 níveis: 1 (fileira do meio), 2 (cima), 3 (baixo), 4 (acentos, maiúsculas, ponto e vírgula) e 5 (frases da missão de hoje, tiradas
     da apostila: ideias, glossário e Onde eu uso isso?; nunca do verdadeiro ou falso nem do resumo, que são tarefas). Passou com 90% de acertos, abre o próximo. O nível 1 é só da fileira do meio (âncoras F e J).
   - Nos níveis 4 e 5 as letras chegam por um campo escondido: é o único jeito certo de receber o acento (´ e depois A = á) em qualquer
     computador. A tela mostra os dois passos, um de cada vez.
   - Cada treino dura 1 minuto, contado do primeiro toque. A letra errada não anda: o aluno acha a certa.
   - Medidas: palavras por minuto (1 palavra = 5 toques certos, o padrão internacional), % de acertos e toques seguidos sem errar.
   - 🚀 você agora × 👻 o seu próprio recorde: nunca aparece a velocidade de um colega durante o treino.
   - Pontos da sala: +5 (jogoPt) por linha sem nenhum erro.
   - Guardado em progresso/<aluno>_espera.recordes: "digitacao" (o recorde, que vai para o mural) e "digitacao_ppm1", "_pct1" (melhor de
     cada nível), "_seq" (maior sequência) e "_prim" (a velocidade do primeiro treino, para mostrar o quanto melhorou).
   Teste: ferramentas/aula-simulada/roteiro-digitacao.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, J = P.jogosEspera; if (!J) return;
  let DURA = 60; const PASSA = 90, MIN = 25;   // segundos · % para abrir o próximo · toques certos para o treino valer
  /* linhas: as primeiras são de aquecimento, sempre nesta ordem; as outras vêm embaralhadas. Só letras já treinadas (o teste confere). Nada de palavra com duplo sentido para adolescente (regra do professor, 01/01/2027) */
  const NIVEIS = [
    { nome: "Fileira do meio", teclas: "A S D F G · H J K L Ç", letras: "asdfghjklç", cor: "#15803d",
      aquece: ["fff jjj fff jjj fj fj", "ddd kkk ddd kkk dk dk", "sss lll sss lll sl sl", "aaa ççç aaa ççç aç aç", "asdf jklç asdf jklç"],
      linhas: ["a sala das fadas", "faça a salada", "a fada fala", "alça alças laça laças", "ggg hhh ggg hhh gh gh", "a falha da fala", "asas da fada", "fgh jhg fgh jhg", "a saga da fada", "salsa salada alga algas", "das salas as falas", "a sala da fada fala", "as falhas da sala", "asdfg çlkjh asdfg çlkjh"] },
    { nome: "Fileira de cima", teclas: "Q W E R T · Y U I O P", letras: "asdfghjklçqwertyuiop", cor: "#2468c4",
      aquece: ["rrr uuu rrr uuu ru ru", "ttt yyy ttt yyy ty ty", "eee iii www ooo qqq ppp", "qwert poiuy qwert poiuy"],
      linhas: ["quero o seu retrato", "a tia fala alto", "o tigre ruge", "o gato pula a grade", "eu gosto de pera", "pede a sua pasta", "a porta da sala", "o rato roeu a roupa do rei", "leia o quadro", "a regra do jogo", "quatro tijolos", "pegue o papel", "a ideia do grupo", "hoje eu sei ler", "a praia da ilha", "proteja a sua rede", "siga a seta", "desligue a tela", "digite as letras", "o poste da rua"] },
    { nome: "Fileira de baixo", teclas: "Z X C V B · N M", letras: "asdfghjklçqwertyuiopzxcvbnm", cor: "#b4530a",
      aquece: ["vvv mmm vvv mmm vm vm", "ccc nnn bbb nnn cn bn", "zxcvb mnbvc zxcvb"],
      linhas: ["o menino leva a mochila", "a zebra corre no campo", "clique com o mouse", "abra a caixa azul", "o computador ligou", "cada um na sua vez", "a nuvem guarda fotos", "vamos fazer um bolo", "nunca conte a sua senha", "um byte tem oito bits", "marque a caixinha", "o time venceu o jogo", "salve o seu trabalho", "feche a janela", "o vizinho comprou um bombom", "converse com a turma", "bom dia e boa sorte"] },
    { nome: "Acentos e maiúsculas", teclas: "á ã ê · Shift · ponto e vírgula", letras: "abcdefghijklmnopqrstuvwxyzçáàâãéêíóôõúABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÂÊÔÃÕÇ.,", campo: true, cor: "#7c3aed",
      aquece: ["á é í ó ú á é í ó ú", "ão õe ão õe ão õe", "â ê ô à â ê ô à", "Ana Bia Caio Davi Eva Gil", "sim, não, já, só, lá."],
      linhas: ["O café está na mesa.", "A maçã é da Júlia.", "João tem três irmãos.", "Você já salvou o arquivo.", "A impressão saiu ótima.", "Não conte a sua senha.", "Olá, eu sou o André.", "O avião pousou às seis.", "Amanhã é sábado.", "A câmera está ligada.", "A sua opinião é importante.", "Carajás fica no Pará.", "O robô é do laboratório.", "A lição está no caderno.", "Vovô mora em Curionópolis.", "O ônibus já chegou.", "Façam silêncio, por favor.", "A televisão é da vovó.", "Lá em casa, a água é fria."] },
    { nome: "Frases da missão de hoje", teclas: "o texto muda a cada aula", letras: "abcdefghijklmnopqrstuvwxyzçáàâãéêíóôõúABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÂÃÉÊÍÓÔÕÚÇ .,:;-", campo: true, missao: true, cor: "#be185d", aquece: [], linhas: [] }];
  /* sem missão hoje (em casa, nas férias), ou missão com poucas frases: estas completam */
  const GERAIS = ["O computador guarda tudo em bits: zeros e uns.", "Salve o trabalho antes de desligar o computador.", "Uma boa senha é longa e só você conhece.", "Antes de compartilhar, confira quem publicou.", "O mouse, o teclado e o microfone são dispositivos de entrada.", "O monitor e a impressora são dispositivos de saída.", "A memória guarda o que está em uso agora.", "Organize os seus arquivos em pastas com nomes claros.", "Na internet, respeito também faz parte da conversa.", "Um algoritmo é uma sequência de passos para resolver um problema."];
  const FILEIRAS = ["qwertyuiop", "asdfghjklç", "zxcvbnm"], FIL45 = ["qwertyuiop´", "asdfghjklç~", "<zxcvbnm,.;>"], DEDO = {};
  [["qaz", 0, "mínimo da mão esquerda"], ["wsx", 1, "anelar da mão esquerda"], ["edc", 2, "médio da mão esquerda"], ["rfvtgb", 3, "indicador da mão esquerda"], ["yhnujm", 4, "indicador da mão direita"], ["ik", 5, "médio da mão direita"], ["ol", 6, "anelar da mão direita"], ["pç´~;", 7, "mínimo da mão direita"], [",", 5, "médio da mão direita"], [".", 6, "anelar da mão direita"], ["<", 0, "mínimo da mão esquerda"], [">", 7, "mínimo da mão direita"]]
    .forEach(([l, n, d]) => [...l].forEach(c => { DEDO[c] = [n, d]; }));
  /* o caminho de cada letra no teclado brasileiro (ABNT2). á = [´] e depois [a]; ê = [Shift + ~] e depois [e]; M = [Shift + m]. "<" e ">" são os dois Shift */
  const MARCA = { "\u0301": ["´", 0], "\u0300": ["´", 1, "`"], "\u0303": ["~", 0], "\u0302": ["~", 1, "^"] }, NOMES = { ",": "a vírgula", ".": "o ponto", ";": "o ponto e vírgula" };
  const comShift = l => [DEDO[l] && DEDO[l][0] <= 3 ? ">" : "<", l];   // o Shift é o da outra mão
  function passos(c) { if (c === ":") return [comShift(";")]; const min = c.toLowerCase(), tecla = l => c === min ? [l] : comShift(l); if (min === "ç") return [tecla("ç")];
    const [base, m] = [...min.normalize("NFD")]; if (!m) return [tecla(base)]; const [k, sh] = MARCA[m]; return [sh ? comShift(k) : [k], tecla(base)]; }
  /* frases da missão: só com teclas que o treino ensina, com começo, meio e ponto final */
  const limpo = t => String(t || "").replace(/<[^>]+>/g, "").replace(/\*\*/g, "").replace(/&nbsp;/g, " ").replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  function frasesDe(m) { const L = m.objetivo ? ["Hoje eu vou aprender a " + m.objetivo] : [], sai = new Set();
    (m.comecar || []).forEach(b => { if (b.t === "p") L.push(b.h); if (b.t === "lista") (b.itens || []).forEach(i => L.push(i.h)); }); (m.termos || []).forEach(t => L.push(t.termo + ": " + t.def)); ((m.ondeUso || {}).itens || []).forEach(x => L.push(typeof x === "string" ? x : x.texto));
    L.forEach(t => limpo(t).split(/(?<=[.!?])\s+/).forEach(f => { f = f.replace(/^[^A-Za-zÀ-ú“]+/, "").trim(); if (f && !/[.!?:;,]$/.test(f)) f += "."; if (/^[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][A-Za-záàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ ,.:;-]+[A-Za-záàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]\.$/.test(f) && !/ -|- /.test(f) && f.length >= 20 && f.length <= 130 && f.split(" ").length >= 4) sai.add(f); })); return [...sai]; }
  const quebra = (f, max) => { const o = []; let l = ""; f.split(" ").forEach(p => { if (l && (l + " " + p).length > max) { o.push(l); l = p; } else l = l ? l + " " + p : p; }); if (l) { if (o.length && l.length < 8) o[o.length - 1] += " " + l; else o.push(l); } return o; };
  /* a missão da aula de hoje deste aluno (a turma onde ele assiste; na 👣 Trilha, a apostila da Trilha) */
  async function missaoHoje() { const s = P.sess && P.sess.get(), N = P.nuvem; if (!s || !s.nuvem || !s.turma || !N || !N.pronto || !P.trava || !P.trava.aulaDe) return null;
    const { h } = await P.trava.aulaDe(s, await P.trava.lib(s)); if (!h || h.dia !== N.hoje() || !h.aid || !h.mid) return null;
    const tr = s.trilha && P.catalogo.apostilas.find(x => x.trilha && x.base === h.aid), aid = tr ? tr.id : h.aid; await P.carregarApostila(aid); const C = P.conteudo && P.conteudo[aid]; return (C && C.missoes.find(x => x.id === h.mid)) || null; }
  async function textoDaMissao() { let m = null; try { m = await Promise.race([missaoHoje(), new Promise(ok => setTimeout(() => ok(null), 5000))]); } catch (e) { console.warn("digitação", e); }
    const F = m ? frasesDe(m) : [], i = Math.floor(Math.random() * F.length), L = F.slice(i).concat(F.slice(0, i)); let n = L.join(" ").length; if (n < 420) embaralha(GERAIS).forEach(g => { if (n < 420) { L.push(g); n += g.length; } });   // cada treino começa numa frase diferente
    return { linhas: L.flatMap(f => quebra(f, 38)), titulo: m && F.length ? limpo(m.titulo) : "" }; }
  const embaralha = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, u, v) => `${n} ${n === 1 ? u : v}`, ppmDe = (certos, seg) => seg > 0 ? Math.round(certos / 5 / (seg / 60)) : 0;

  J.registrar({ id: "digitacao", nome: "Treino de digitação", ic: "⌨️", cat: "info", tipo: "dom", estreia: "2026-12-31", controle: "⌨️ Use as duas mãos no teclado.",
    como: ["✋ Ponha os indicadores no F e no J: eles têm um risquinho para sentir com o dedo.", "🟡 Digite a letra amarela. A cor da tecla mostra o dedo certo.", "🔥 Linha sem erro vale pontos. Vá com calma: acertar vale mais que correr.", "🔓 Com 90% de acertos, abre o próximo nível."],
    demo(ctx, t, W, H, D) { D.fundo(ctx, W, H, "#e0f2fe", "#f8fafc"); const w = "fada", n = Math.min(4, Math.floor(t * 1.2)); ctx.fillStyle = "#0f172a"; D.rr(ctx, 90, 24, 180, 52, 12); ctx.fill();
      [...w].forEach((c, i) => { if (i === n) { ctx.fillStyle = "#facc15"; D.rr(ctx, 116 + i * 34, 32, 30, 36, 6); ctx.fill(); } D.texto(ctx, 131 + i * 34, 50, c, i < n ? "#4ade80" : i === n ? "#0f172a" : "#cbd5e1", 28); });
      [..."ASDFGHJ"].forEach((c, i) => D.tecla(ctx, 26 + i * 45, 120, c, n < 4 && c.toLowerCase() === w[n] && (t * 1.2) % 1 > .5)); },
    criar(api) {
      const a = api.area, esc = api.esc; let limpa = () => {}; a.classList.add("dg");
      const pct = n => api.ler("pct" + n), ppm = n => api.ler("ppm" + n), aberto = n => n === 1 || (pct(n - 1) >= PASSA && !NIVEIS[n - 1].breve);
      const atual = () => { let n = 1; while (n < NIVEIS.length && aberto(n + 1) && pct(n) >= PASSA) n++; return n; };
      const outros = () => ["chuva-letras", "palavra"].map(id => J.liberados().find(j => j.id === id)).filter(Boolean);
      const cartoes = L => `<div class="dg-lin">${L.map(([b, t]) => `<div class="dg-d"><b>${b}</b>${t}</div>`).join("")}</div>`;
      function niveis() {
        limpa(); limpa = () => {}; const eu = atual(), rec = Math.max(...NIVEIS.map((_, i) => ppm(i + 1))), prim = api.ler("prim");
        a.innerHTML = `<div class="dg-menu"><p class="dg-aj">Comece pelo meio do teclado. Passou com ${PASSA}% de acertos, abre o próximo nível.</p>
          <div class="dg-niv">${NIVEIS.map((x, i) => { const n = i + 1, ok = aberto(n), feito = pct(n) >= PASSA;
            return `<button type="button" class="dg-n${ok ? "" : " tr"}" data-n="${n}" style="--c:${x.cor || "#dfe6ef"}"${ok ? "" : " disabled"}><span class="dg-num">${n}</span><b>${esc(x.nome)}</b><small>${esc(x.teclas)}</small><span class="dg-st">${x.breve ? "🔜 Em breve" : !ok ? `🔒 Abre com ${PASSA}% no nível ${n - 1}` : feito ? `✔ ${pct(n)}% · ${plural(ppm(n), "palavra", "palavras")} por minuto` : n === eu ? `▶ Você está aqui${pct(n) ? ` · ${pct(n)}%` : ""}` : `${pct(n)}%`}</span></button>`; }).join("")}</div>
          ${rec ? cartoes([[rec, "palavras por minuto: o seu recorde"], [api.ler("seq"), "toques seguidos sem errar: a sua maior sequência"], rec > prim ? ["+" + (rec - prim), "palavras por minuto desde o primeiro treino"] : ["1 min", "por dia já faz diferença: treine de novo amanhã"]]) : ""}
          <p class="dg-bts"><button type="button" class="btn btn-grande btn-ok" data-n="${eu}">▶ ${rec ? "Continuar no" : "Começar pelo"} nível ${eu}</button>${outros().map(j => `<button type="button" class="btn btn-sec" data-ir="${esc(j.id)}">${j.ic} ${esc(j.nome)}</button>`).join("")}</p></div>`;
        a.querySelectorAll("[data-n]").forEach(b => { b.onclick = () => treino(+b.dataset.n); }); a.querySelectorAll("[data-ir]").forEach(b => { b.onclick = () => api.ir(b.dataset.ir); });
        a.querySelector(".dg-bts .btn-ok").focus({ preventScroll: true });
      }
      function treino(n) {
        limpa(); if (!NIVEIS[n - 1].missao) return comeca(n, null); let fica = true; limpa = () => { fica = false; };
        a.innerHTML = P.molde ? P.molde("lista") : `<p class="dg-aj">Preparando as frases…</p>`; textoDaMissao().then(t => { if (fica && a.isConnected) comeca(n, t); });
      }
      function comeca(n, tx) {
        limpa(); const N = NIVEIS[n - 1], fila = tx ? tx.linhas : N.aquece.concat(embaralha(N.linhas)), rec = ppm(n), linhasT = N.campo ? FIL45 : FILEIRAS, meta = Math.max(rec * 1.25, 12) * 5 * DURA / 60;
        let li = 0, ci = 0, certos = 0, errosN = 0, seq = 0, maior = 0, limpas = 0, pagas = 0, errou = false, t0 = 0, vivo = true, errada = false, morta = false, aviso = "", caps = false; const erros = {};
        a.innerHTML = `<div class="dg-jogo"><div class="dg-placar"><div><b class="dg-ppm">0</b>palavras por minuto</div><div><b class="dg-pct">100%</b>de acertos</div><div class="fg"><b class="dg-seq">🔥 0</b>seguidos</div><div><b class="dg-t">⏱️ 1:00</b></div></div>
          <div class="dg-fr" aria-live="off"></div>
          <div class="dg-pista" aria-hidden="true"><span class="eu"><i>🚀</i></span>${rec ? `<span class="fan"><i>👻</i></span>` : ""}</div>
          <p class="dg-dica" role="status"></p><div class="dg-kb${N.campo ? " larga" : ""}" aria-hidden="true">${linhasT.map(l => `<div>${[...l].map(c => `<span class="dg-k d${DEDO[c][0]}${c === "f" || c === "j" ? " anc" : ""}" data-k="${esc(c)}">${c === "<" || c === ">" ? "Shift" : c === "´" ? `<i class="alto">´ \`</i>` : c === "~" ? "~ ^" : c === ";" ? "; :" : c.toUpperCase()}</span>`).join("")}</div>`).join("")}<div><span class="dg-k esp" data-k=" ">espaço</span></div></div>${N.campo ? `<input class="dg-campo" type="text" aria-label="Digite aqui o texto mostrado" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">` : ""}</div>`;
        const $ = s => a.querySelector(s), seg = () => t0 ? Math.min(DURA, (performance.now() - t0) / 1000) : 0;
        const pintaTexto = () => { const l = fila[li % fila.length], pr = fila[(li + 1) % fila.length], c = l[ci];
          $(".dg-fr").innerHTML = `<div><i>${esc(l.slice(0, ci))}</i><u class="${errada ? "x" : ""}">${c === " " ? "&nbsp;" : esc(c)}</u>${esc(l.slice(ci + 1))}</div><div class="dg-pr">${esc(pr)}</div>`;
          const T = passos(c), ps = T[morta && T.length > 1 ? 1 : 0]; a.querySelectorAll(".dg-k.x").forEach(k => k.classList.remove("x")); ps.forEach(q => { const k = [...a.querySelectorAll(".dg-k")].find(x => x.dataset.k === q); if (k) k.classList.add("x"); });
          $(".dg-dica").innerHTML = `${caps ? "🔠 <b>O Caps Lock está ligado:</b> aperte a tecla Caps Lock para desligar. " : aviso || (rec ? "🚀 você agora &nbsp;·&nbsp; 👻 o seu recorde. " : "")}${!t0 ? (tx && tx.titulo ? `Frases da <b>${esc(tx.titulo)}</b>. ` : "") + "O tempo começa no primeiro toque. " : ""}${dica(c, T, ps)}`; };
        const tec = q => q === "´" || q === "~" ? q : q.toUpperCase(), dica = (c, T, ps) => { const l = ps[ps.length - 1], sh = ps.length > 1 ? `segure o <b>Shift</b> da mão ${ps[0] === ">" ? "direita" : "esquerda"} e toque no <b>${tec(l)}</b>` : "";
          if (T.length > 1 && !morta) { const m = MARCA[[...c.toLowerCase().normalize("NFD")][1]]; return `Primeiro o acento <b class="dg-ac"><i${/[´`]/.test(m[2] || m[0]) ? ` class="alto"` : ""}>${m[2] || m[0]}</i></b>${sh ? `: ${sh}` : ""}. Depois, a letra <b>${esc(c.toLowerCase().normalize("NFD")[0].toUpperCase())}</b>.`; }
          if (T.length > 1) return `Agora ${sh || `a letra <b>${tec(l)}</b>`}.`;
          if (sh) return c === ":" ? `Dois-pontos: ${sh}.` : `Letra maiúscula: ${sh}.`;
          return c === " " ? "Use o <b>polegar</b> na barra de espaço." : c === "-" ? "O <b>tracinho</b> fica na fileira dos números, ao lado do 0." : `Use o <b>dedo ${DEDO[c][1]}</b> ${NOMES[c] ? `n${NOMES[c]}` : `no <b>${tec(c)}</b>`}.`; };
        const pintaPlacar = () => { const s = seg(), tot = certos + errosN, r = Math.ceil(DURA - s); $(".dg-ppm").textContent = s >= 2 ? ppmDe(certos, s) : 0; $(".dg-pct").textContent = (tot ? Math.floor(100 * certos / tot) : 100) + "%"; $(".dg-seq").textContent = "🔥 " + seq; $(".dg-t").textContent = "⏱️ " + (r >= 60 ? "1:00" : "0:" + String(r).padStart(2, "0"));
          $(".eu").style.width = Math.max(4, Math.min(100, 100 * certos / meta)) + "%"; const f = $(".fan"); if (f) f.style.width = Math.max(4, Math.min(100, 100 * (rec * 5 * s / 60) / meta)) + "%"; };
        const toque = q => { if (!vivo) return; if (!t0) t0 = performance.now(); const l = fila[li % fila.length], c = l[ci]; morta = false; aviso = "";
          if (q === c) { certos++; seq++; maior = Math.max(maior, seq); ci++; errada = false; if (ci >= l.length) { if (!errou) { limpas++; if (api.ponto($(".dg-fr"))) pagas++; } li++; ci = 0; errou = false; } }
          else { errosN++; seq = 0; errou = errada = true; erros[c] = (erros[c] || 0) + 1; const s1 = x => x.normalize("NFD").replace(/[\u0300-\u0303]/g, ""); if (N.campo && q.length === 1) aviso = q.toLowerCase() === c.toLowerCase() ? (q === c.toLowerCase() ? "⚠️ Faltou o Shift. " : "⚠️ Aqui a letra é minúscula. ") : s1(q).toLowerCase() === s1(c).toLowerCase() ? (s1(c) === c ? "⚠️ Aqui não tem acento. " : "⚠️ Faltou o acento certo. ") : ""; }
          pintaTexto(); pintaPlacar(); };
        const campo = $(".dg-campo"), livre = () => document.querySelector("dialog[open]");
        const K = e => { if (!a.isConnected) return limpa(); if (!vivo || e.ctrlKey && !e.altKey || e.altKey && !campo || e.metaKey || livre()) return; if (e.target && e.target !== campo && /^(input|textarea|select)$/i.test(e.target.tagName)) return;
          if (campo) { if (e.target !== campo && (e.key || "").length === 1) campo.focus({ preventScroll: true }); if (e.repeat && e.key !== "Backspace") e.preventDefault(); const cp = !!(e.getModifierState && e.getModifierState("CapsLock")), mt = e.key === "Dead"; if (cp !== caps || mt) { caps = cp; if (mt) { morta = true; aviso = ""; } pintaTexto(); } if (e.key !== "Escape" && e.key !== "Tab") e.stopPropagation(); return; }
          const q = (e.key || "").length === 1 ? e.key.toLowerCase() : ""; if (!q) return; e.preventDefault(); e.stopPropagation(); if (e.repeat) return; toque(q); };
        if (campo) { const recebe = () => { const v = campo.value.normalize("NFC"); campo.value = ""; if (!v || !a.isConnected || livre()) return; toque(v); };   // "´b" (acento que não combina) conta como um erro só
          campo.addEventListener("input", e => { if (/^insertFrom(Paste|Drop)/.test(e.inputType || "")) { campo.value = ""; return; } if (!e.isComposing) recebe(); }); campo.addEventListener("compositionend", recebe);
          campo.addEventListener("blur", () => setTimeout(() => { if (vivo && a.isConnected && !livre() && document.activeElement === document.body) campo.focus({ preventScroll: true }); }, 50)); $(".dg-fr").addEventListener("click", () => campo.focus({ preventScroll: true })); }
        addEventListener("keydown", K, true);
        const iv = setInterval(() => { if (!a.isConnected) return limpa(); if (!vivo) return; if (t0) pintaPlacar(); if (seg() >= DURA) { vivo = false; limpa(); fim(n, { certos, errosN, maior, limpas, pagas, erros, titulo: tx && tx.titulo }); } }, 200);
        limpa = () => { vivo = false; clearInterval(iv); removeEventListener("keydown", K, true); };
        if (campo) campo.focus({ preventScroll: true }); else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
        pintaTexto(); pintaPlacar();
      }
      function fim(n, r) {
        const tot = r.certos + r.errosN, pc = tot ? Math.floor(100 * r.certos / tot) : 0, v = ppmDe(r.certos, DURA), vale = r.certos >= MIN, passou = vale && pc >= PASSA, jaPassou = pct(n) >= PASSA, antes = ppm(n), N = NIVEIS[n - 1], px = NIVEIS[n];
        const recorde = passou && v > antes; let turma = false;
        if (vale) { if (pc > pct(n)) api.salvar("pct" + n, pc); if (r.maior > api.ler("seq")) api.salvar("seq", r.maior); if (passou) { if (recorde) api.salvar("ppm" + n, v); if (!api.ler("prim")) api.salvar("prim", v); turma = (api.recorde(v) || {}).turma; } }
        const abriu = passou && !jaPassou && px && !px.breve, letras = Object.entries(r.erros).filter(([c]) => c !== " ").sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => N.campo ? x[0] : x[0].toUpperCase()), pt = P.ajustes ? P.ajustes.v("jogoPt") : 5;
        a.innerHTML = `<div class="dg-fim"><div class="dg-med" aria-hidden="true">${recorde ? "🏅" : passou ? "👏" : "💪"}</div><h3>${!vale ? "Treino curto demais para valer" : recorde ? (antes ? "Recorde novo: " : "Seu primeiro recorde: ") + plural(v, "palavra", "palavras") + " por minuto!" : passou ? `Muito bem: ${plural(v, "palavra", "palavras")} por minuto!` : "Quase lá! Vá mais devagar para acertar mais"}</h3>
          <p class="dg-aj">Nível ${n} · ${esc(r.titulo || N.nome)} · ${pc}% de acertos${passou && !recorde && antes ? ` · seu recorde: ${antes}` : ""}${turma ? " · 🏆 recorde da turma!" : ""}</p>
          ${cartoes([api.pontua ? ["+" + r.pagas * pt, `pontos: ${plural(r.pagas, "linha certinha", "linhas certinhas")}, ${pt} pontos cada`] : [r.limpas, r.limpas === 1 ? "linha sem nenhum erro" : "linhas sem nenhum erro"], [r.maior, "toques seguidos sem errar"], letras.length ? [letras.join(" e "), letras.length > 1 ? "são as letras para treinar mais" : "é a letra para treinar mais"] : r.certos ? ["100%", "nenhuma letra errada"] : ["—", "comece pela letra amarela"]])}
          ${abriu ? `<p class="dg-abriu">🔓 Abriu o nível ${n + 1}: ${esc(px.nome.toLowerCase())}</p>` : !passou && vale ? `<p class="dg-abriu q">Com ${PASSA}% de acertos, ${jaPassou ? "o treino vale recorde" : px && !px.breve ? `abre o nível ${n + 1}` : "este nível fica completo"}. Olhe a cor da tecla antes de apertar, sem pressa.</p>` : ""}
          <p class="dg-bts">${abriu ? `<button type="button" class="btn btn-grande btn-ok" data-n="${n + 1}">▶ Ir para o nível ${n + 1}</button><button type="button" class="btn btn-sec" data-n="${n}">🔁 Treinar de novo</button>` : `<button type="button" class="btn btn-grande btn-ok" data-n="${n}">🔁 Treinar de novo</button>`}<button type="button" class="btn btn-sec" data-x="niv">⌨️ Níveis</button><button type="button" class="btn btn-sec" data-x="sair">🎮 Outro jogo</button></p></div>`;
        a.querySelectorAll("[data-n]").forEach(b => { b.onclick = () => treino(+b.dataset.n); }); a.querySelector('[data-x="niv"]').onclick = niveis; a.querySelector('[data-x="sair"]').onclick = api.sair;
        // quem ainda está digitando quando o tempo acaba não aperta o botão sem querer (espaço e Enter)
        const bts = [...a.querySelectorAll("button")]; bts.forEach(b => { b.disabled = true; }); const tm = setTimeout(() => { bts.forEach(b => { b.disabled = false; }); if (bts[0].isConnected) bts[0].focus({ preventScroll: true }); }, 1200); limpa = () => clearTimeout(tm);
      }
      niveis(); return () => limpa(); } });
  P.digitacao = { NIVEIS, DEDO, FILEIRAS, GERAIS, passos, frasesDe, quebra, duraTeste: s => { DURA = s; } };   // duraTeste: só para o roteiro de teste não esperar 1 minuto
})();
