/* ============================================================
   ⌨️ TREINO DE DIGITAÇÃO (31/12/2026, desenho aprovado pelo professor) — Prof. Welington Laignier
   Um jogo da sala (js/jogos-base.js): aparece na 🚦 sala de espera e na 🎮 Sala de jogos.
   - 5 níveis, por fileiras do teclado. Prontos: 1 (meio), 2 (cima) e 3 (baixo). O 4 (acentos) e o 5 (frases da missão) vêm depois.
     Passou com 90% de acertos, abre o próximo. O nível 1 é só da fileira do meio (âncoras F e J).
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
  /* linhas: as primeiras são de aquecimento, sempre nesta ordem; as outras vêm embaralhadas. Só letras já treinadas (o teste confere) */
  const NIVEIS = [
    { nome: "Fileira do meio", teclas: "A S D F G · H J K L Ç", letras: "asdfghjklç", cor: "#15803d",
      aquece: ["fff jjj fff jjj fj fj", "ddd kkk ddd kkk dk dk", "sss lll sss lll sl sl", "aaa ççç aaa ççç aç aç", "asdf jklç asdf jklç"],
      linhas: ["a sala das fadas", "faça a salada", "a fada fala", "alça alças laça laças", "ggg hhh ggg hhh gh gh", "a falha da fala", "asas da fada", "fgh jhg fgh jhg", "a saga da fada", "salsa salada alga algas", "das salas as falas", "sala fala gala fada", "a gala das fadas", "asdfg çlkjh asdfg çlkjh"] },
    { nome: "Fileira de cima", teclas: "Q W E R T · Y U I O P", letras: "asdfghjklçqwertyuiop", cor: "#2468c4",
      aquece: ["rrr uuu rrr uuu ru ru", "ttt yyy ttt yyy ty ty", "eee iii www ooo qqq ppp", "qwert poiuy qwert poiuy"],
      linhas: ["quero o seu retrato", "a tia fala alto", "o tigre ruge", "o gato pula a grade", "eu gosto de pera", "pede a sua pasta", "a porta da sala", "o rato roeu a roupa do rei", "leia o quadro", "a regra do jogo", "quatro tijolos", "pegue o papel", "a ideia do grupo", "hoje eu sei ler", "a praia da ilha", "proteja a sua rede", "siga a seta", "desligue a tela", "digite as letras", "a pipa do pedro"] },
    { nome: "Fileira de baixo", teclas: "Z X C V B · N M", letras: "asdfghjklçqwertyuiopzxcvbnm", cor: "#b4530a",
      aquece: ["vvv mmm vvv mmm vm vm", "ccc nnn bbb nnn cn bn", "zxcvb mnbvc zxcvb"],
      linhas: ["o menino come banana", "a zebra come capim", "clique com o mouse", "abra a caixa azul", "o computador ligou", "cada um na sua vez", "a nuvem guarda fotos", "vamos fazer um bolo", "nunca conte a sua senha", "um byte tem oito bits", "marque a caixinha", "a bola caiu no campo", "salve o seu trabalho", "feche a janela", "o vizinho comprou um bombom", "converse com a turma", "bom dia e boa sorte"] },
    { nome: "Acentos e maiúsculas", teclas: "á ã é ç · Shift", breve: true }, { nome: "Frases da missão de hoje", teclas: "o texto muda a cada aula", breve: true }];
  const FILEIRAS = ["qwertyuiop", "asdfghjklç", "zxcvbnm"], DEDO = {};
  [["qaz", 0, "mínimo da mão esquerda"], ["wsx", 1, "anelar da mão esquerda"], ["edc", 2, "médio da mão esquerda"], ["rfvtgb", 3, "indicador da mão esquerda"], ["yhnujm", 4, "indicador da mão direita"], ["ik", 5, "médio da mão direita"], ["ol", 6, "anelar da mão direita"], ["pç", 7, "mínimo da mão direita"]]
    .forEach(([l, n, d]) => [...l].forEach(c => { DEDO[c] = [n, d]; }));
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
        limpa(); const N = NIVEIS[n - 1], fila = N.aquece.concat(embaralha(N.linhas)), rec = ppm(n), meta = Math.max(rec * 1.25, 12) * 5 * DURA / 60;
        let li = 0, ci = 0, certos = 0, errosN = 0, seq = 0, maior = 0, limpas = 0, errou = false, t0 = 0, vivo = true, errada = false; const erros = {};
        a.innerHTML = `<div class="dg-jogo"><div class="dg-placar"><div><b class="dg-ppm">0</b>palavras por minuto</div><div><b class="dg-pct">100%</b>de acertos</div><div class="fg"><b class="dg-seq">🔥 0</b>seguidos</div><div><b class="dg-t">⏱️ 1:00</b></div></div>
          <div class="dg-fr" aria-live="off"></div>
          <div class="dg-pista" aria-hidden="true"><span class="eu"><i>🚀</i></span>${rec ? `<span class="fan"><i>👻</i></span>` : ""}</div>
          <p class="dg-dica" role="status"></p><div class="dg-kb" aria-hidden="true">${FILEIRAS.map(l => `<div>${[...l].map(c => `<span class="dg-k d${DEDO[c][0]}${c === "f" || c === "j" ? " anc" : ""}" data-k="${c}">${c.toUpperCase()}</span>`).join("")}</div>`).join("")}<div><span class="dg-k esp" data-k=" ">espaço</span></div></div></div>`;
        const $ = s => a.querySelector(s), seg = () => t0 ? Math.min(DURA, (performance.now() - t0) / 1000) : 0;
        const pintaTexto = () => { const l = fila[li % fila.length], pr = fila[(li + 1) % fila.length], c = l[ci];
          $(".dg-fr").innerHTML = `<div><i>${esc(l.slice(0, ci))}</i><u class="${errada ? "x" : ""}">${c === " " ? "&nbsp;" : esc(c)}</u>${esc(l.slice(ci + 1))}</div><div class="dg-pr">${esc(pr)}</div>`;
          a.querySelectorAll(".dg-k.x").forEach(k => k.classList.remove("x")); const k = a.querySelector(`.dg-k[data-k="${c}"]`); if (k) k.classList.add("x");
          const dedo = c === " " ? "o <b>polegar</b> na barra de espaço" : `o <b>dedo ${DEDO[c][1]}</b> no <b>${c.toUpperCase()}</b>`;
          $(".dg-dica").innerHTML = `${rec ? "🚀 você agora &nbsp;·&nbsp; 👻 o seu recorde. " : ""}${!t0 ? "O tempo começa no primeiro toque. " : ""}Use ${dedo}.`; };
        const pintaPlacar = () => { const s = seg(), tot = certos + errosN, r = Math.ceil(DURA - s); $(".dg-ppm").textContent = s >= 2 ? ppmDe(certos, s) : 0; $(".dg-pct").textContent = (tot ? Math.floor(100 * certos / tot) : 100) + "%"; $(".dg-seq").textContent = "🔥 " + seq; $(".dg-t").textContent = "⏱️ " + (r >= 60 ? "1:00" : "0:" + String(r).padStart(2, "0"));
          $(".eu").style.width = Math.max(4, Math.min(100, 100 * certos / meta)) + "%"; const f = $(".fan"); if (f) f.style.width = Math.max(4, Math.min(100, 100 * (rec * 5 * s / 60) / meta)) + "%"; };
        const K = e => { if (!a.isConnected) return limpa(); if (!vivo || e.ctrlKey || e.altKey || e.metaKey || document.querySelector("dialog[open]")) return; if (e.target && /^(input|textarea|select)$/i.test(e.target.tagName)) return;
          const q = (e.key || "").length === 1 ? e.key.toLowerCase() : ""; if (!q) return; e.preventDefault(); e.stopPropagation(); if (e.repeat) return;
          if (!t0) t0 = performance.now(); const l = fila[li % fila.length], c = l[ci];
          if (q === c) { certos++; seq++; maior = Math.max(maior, seq); ci++; errada = false; if (ci >= l.length) { if (!errou) { limpas++; api.ponto($(".dg-fr")); } li++; ci = 0; errou = false; } }
          else { errosN++; seq = 0; errou = errada = true; erros[c] = (erros[c] || 0) + 1; }
          pintaTexto(); pintaPlacar(); };
        addEventListener("keydown", K, true);
        const iv = setInterval(() => { if (!a.isConnected) return limpa(); if (!vivo) return; if (t0) pintaPlacar(); if (seg() >= DURA) { vivo = false; limpa(); fim(n, { certos, errosN, maior, limpas, erros }); } }, 200);
        limpa = () => { vivo = false; clearInterval(iv); removeEventListener("keydown", K, true); };
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
        pintaTexto(); pintaPlacar();
      }
      function fim(n, r) {
        const tot = r.certos + r.errosN, pc = tot ? Math.floor(100 * r.certos / tot) : 0, v = ppmDe(r.certos, DURA), vale = r.certos >= MIN, passou = vale && pc >= PASSA, jaPassou = pct(n) >= PASSA, antes = ppm(n), N = NIVEIS[n - 1], px = NIVEIS[n];
        const recorde = passou && v > antes; let turma = false;
        if (vale) { if (pc > pct(n)) api.salvar("pct" + n, pc); if (r.maior > api.ler("seq")) api.salvar("seq", r.maior); if (passou) { if (recorde) api.salvar("ppm" + n, v); if (!api.ler("prim")) api.salvar("prim", v); turma = (api.recorde(v) || {}).turma; } }
        const abriu = passou && !jaPassou && px && !px.breve, letras = Object.entries(r.erros).filter(([c]) => c !== " ").sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => x[0].toUpperCase()), pt = P.ajustes ? P.ajustes.v("jogoPt") : 5;
        a.innerHTML = `<div class="dg-fim"><div class="dg-med" aria-hidden="true">${recorde ? "🏅" : passou ? "👏" : "💪"}</div><h3>${!vale ? "Treino curto demais para valer" : recorde ? (antes ? "Recorde novo: " : "Seu primeiro recorde: ") + plural(v, "palavra", "palavras") + " por minuto!" : passou ? `Muito bem: ${plural(v, "palavra", "palavras")} por minuto!` : "Quase lá! Vá mais devagar para acertar mais"}</h3>
          <p class="dg-aj">Nível ${n} · ${esc(N.nome)} · ${pc}% de acertos${passou && !recorde && antes ? ` · seu recorde: ${antes}` : ""}${turma ? " · 🏆 recorde da turma!" : ""}</p>
          ${cartoes([api.pontua ? ["+" + r.limpas * pt, `pontos: ${plural(r.limpas, "linha certinha", "linhas certinhas")}, ${pt} pontos cada`] : [r.limpas, r.limpas === 1 ? "linha sem nenhum erro" : "linhas sem nenhum erro"], [r.maior, "toques seguidos sem errar"], letras.length ? [letras.join(" e "), letras.length > 1 ? "são as letras para treinar mais" : "é a letra para treinar mais"] : r.certos ? ["100%", "nenhuma letra errada"] : ["—", "comece pela letra amarela"]])}
          ${abriu ? `<p class="dg-abriu">🔓 Abriu o nível ${n + 1}: ${esc(px.nome.toLowerCase())}</p>` : !passou && vale ? `<p class="dg-abriu q">Com ${PASSA}% de acertos, ${jaPassou ? "o treino vale recorde" : px && !px.breve ? `abre o nível ${n + 1}` : "este nível fica completo"}. Olhe a cor da tecla antes de apertar, sem pressa.</p>` : ""}
          <p class="dg-bts">${abriu ? `<button type="button" class="btn btn-grande btn-ok" data-n="${n + 1}">▶ Ir para o nível ${n + 1}</button><button type="button" class="btn btn-sec" data-n="${n}">🔁 Treinar de novo</button>` : `<button type="button" class="btn btn-grande btn-ok" data-n="${n}">🔁 Treinar de novo</button>`}<button type="button" class="btn btn-sec" data-x="niv">⌨️ Níveis</button><button type="button" class="btn btn-sec" data-x="sair">🎮 Outro jogo</button></p></div>`;
        a.querySelectorAll("[data-n]").forEach(b => { b.onclick = () => treino(+b.dataset.n); }); a.querySelector('[data-x="niv"]').onclick = niveis; a.querySelector('[data-x="sair"]').onclick = api.sair;
        // quem ainda está digitando quando o tempo acaba não aperta o botão sem querer (espaço e Enter)
        const bts = [...a.querySelectorAll("button")]; bts.forEach(b => { b.disabled = true; }); const tm = setTimeout(() => { bts.forEach(b => { b.disabled = false; }); if (bts[0].isConnected) bts[0].focus({ preventScroll: true }); }, 1200); limpa = () => clearTimeout(tm);
      }
      niveis(); return () => limpa(); } });
  P.digitacao = { NIVEIS, DEDO, FILEIRAS, duraTeste: s => { DURA = s; } };   // duraTeste: só para o roteiro de teste não esperar 1 minuto
})();
