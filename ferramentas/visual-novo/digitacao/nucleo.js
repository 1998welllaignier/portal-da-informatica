/* ============================================================
   🎮 NÚCLEO DOS JOGOS DE DIGITAÇÃO — AMOSTRA (01/01/2027): palavras, tempo, teclado e acertos, iguais para as três cenas.
   - As palavras usam só as teclas que o aluno já treinou no nível dele.
   - 40 segundos, contados do primeiro toque. Sem som. Movimento reduzido: a cena fica calma.
   - O texto que o aluno digita fica parado, embaixo da cena: nada se mexe perto dele.
   Uso: const j = DIGJOGO(caixa, { jogo: "peteca", nivel: 2, helena: false, robo: false, aoFim(r) {} }); j.para();
   ============================================================ */
(function () {
  "use strict";
  const LETRAS = { 1: "asdfghjklç", 2: "asdfghjklçqwertyuiop", 3: "asdfghjklçqwertyuiopzxcvbnm" };
  const PAL = ("sala fada fala gala alga asas saga falha salsa salada alça laça faça haja alfa falas fadas salas algas alças galhada " +
    "tela rede porta tigre papel letra regra praia ilha gato rato pato lápis prato trigo igreja leque quadro tijolo pipa flor grilo seta terra ferro jogo praça folha escola data dado arte peixe olho galo água rio ".replace(/[^ ]*[áéíóúâêôãõ][^ ]* /g, "") +
    "mouse teclado monitor nuvem byte caixa banana zebra capim janela menino bola bombom tecla cabo senha arquivo rede pasta imagem vizinho peteca dragão mapa livro caderno mesa cadeira computador programa código mochila amigo campo").split(" ").filter((w, i, L) => /^[a-zç]+$/.test(w) && L.indexOf(w) === i);
  const para = n => PAL.filter(w => [...w].every(c => LETRAS[n].includes(c)) && (n === 1 || [...w].some(c => !LETRAS[n - 1].includes(c))));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), DURA = 40;
  window.DIGPAL = { para, PAL, LETRAS };
  window.DIGJOGO = function (cx, op) {
    const D = window.DIGCENAS, C = D.CENAS[op.jogo], calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, todas = para(op.nivel || 1);
    cx.innerHTML = `<div class="dj"><div class="dj-alto"><div class="dj-pl"></div><div class="dj-pl"></div><div class="dj-pl"><b class="dj-pc">100%</b><span>de acertos</span></div><div class="dj-pl"><b class="dj-tp">0:40</b><span>tempo</span></div></div><div class="dj-cena"><canvas role="img" aria-label="${esc(C.nome)}"></canvas></div><div class="dj-frase" aria-live="off"></div><input class="dj-campo" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Digite aqui"></div>`;
    const $ = s => cx.querySelector(s), cv = $("canvas"), g = cv.getContext("2d"), campo = $(".dj-campo"); let raf = 0, vivo = true, ult = 0, k = 1, ini = 0, fimEm = 0, monte = [], ultimas = [], pos = 0, limpa = true, errada = false, errEm = -9, certos = 0, errosN = 0, tUlt = 0, limpas = 0, feitas = 0, roboEm = 0, chave = "";
    const j = { t: 0, helena: !!op.helena, avatar: op.avatar, ritmo: 1.1, comecou: false, alvo: null, falta: () => 0,
      palavra(naoComeca) { for (let n = 0; n < 80; n++) { if (!monte.length) monte = todas.slice().sort(() => Math.random() - .5); const w = monte.pop(); if (ultimas.includes(w) || (naoComeca || []).includes(w[0])) { if (n < 60) { monte.unshift(w); continue; } if ((naoComeca || []).includes(w[0])) continue; } ultimas.push(w); if (ultimas.length > 6) ultimas.shift(); return w; } return todas[0]; },
      palavraAgora: () => atual || "", solta() { j.alvo = null; pos = 0; } };
    const S = C.novo(j); let atual = C.varias ? "" : j.palavra(), prox = C.varias ? "" : j.palavra(); if (C.repoe) C.repoe(S, j);
    const mede = () => { const r = cv.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(r.width * d); cv.height = Math.round(r.width * .36 * d); k = cv.width / D.W; };
    const frase = () => { const w = C.varias ? (j.alvo ? j.alvo.w : "") : atual, h = !w ? `<span class="dj-aj">Digite a primeira letra de uma pena para escolher</span>` : `<i>${esc(w.slice(0, pos))}</i><u class="${errada ? "x" : ""}">${esc(w[pos] || "")}</u>${esc(w.slice(pos + 1))}${prox ? `<small>${esc(prox)}</small>` : ""}`; if (h !== chave) { chave = h; $(".dj-frase").innerHTML = h; } };
    const placar = () => { C.placar(S, j).forEach((q, i) => { const e = cx.querySelectorAll(".dj-pl")[i], h = `<b>${q[0]}</b><span>${q[1]}</span>`; if (e._h !== h) { e._h = h; e.innerHTML = h; } }); const n = certos + errosN, r = Math.max(0, Math.ceil(DURA - (ini ? j.t - ini : 0))); $(".dj-pc").textContent = (n ? Math.floor(100 * certos / n) : 100) + "%"; $(".dj-tp").textContent = "0:" + String(r).padStart(2, "0"); };
    const toque = c => { if (!vivo || fimEm) return; c = c.toLowerCase(); if (!/^[a-zç]$/.test(c)) return; if (!ini) { ini = j.t; j.comecou = true; tUlt = j.t; }
      if (C.varias && !j.alvo) { const p = S.P.filter(q => q.e === "voa" && q.w[0] === c).sort((a, b) => b.x - a.x)[0]; if (!p) { errosN++; errada = true; errEm = j.t; frase(); placar(); return; } j.alvo = p; pos = 0; limpa = true; }
      const w = C.varias ? j.alvo.w : atual; if (c === w[pos]) { certos++; pos++; errada = false; j.ritmo = Math.max(.22, Math.min(2.4, j.ritmo * .88 + Math.min(3, j.t - tUlt) * .12)); tUlt = j.t; if (j.alvo) j.alvo.dig = pos;
        if (pos >= w.length) { feitas++; if (limpa) limpas++; C.certa(S, j, j.alvo, limpa); pos = 0; limpa = true; if (C.varias) j.alvo = null; else { atual = prox; prox = j.palavra(); } } }
      else { errosN++; limpa = false; errada = true; errEm = j.t; C.letraErrada(S, j, j.alvo); } frase(); placar(); };
    const K = e => { if (!cx.isConnected) return api.para(); if (!vivo || op.robo || e.ctrlKey || e.metaKey || e.altKey || (e.target !== campo && /^(input|textarea|select)$/i.test(e.target.tagName))) return; if ((e.key || "").length === 1) { e.preventDefault(); if (!e.repeat) toque(e.key); } };
    campo.addEventListener("input", () => { const v = campo.value; campo.value = ""; [...v].forEach(toque); }); cv.parentElement.addEventListener("click", () => { if (!op.robo) campo.focus({ preventScroll: true }); });
    const robo = () => { if (fimEm || j.t < roboEm) return; const w = C.varias ? (j.alvo ? j.alvo.w : (S.P.filter(q => q.e === "voa" && j.t - q.t0 > 1).sort((a, b) => b.x - a.x)[0] || {}).w) : atual; if (!w) { roboEm = j.t + .2; return; } const erra = Math.random() < (op.jogo === "dragao" ? .025 : .04) && ini; toque(erra ? (w[pos] === "a" ? "s" : "a") : w[pos]); roboEm = j.t + .2 + Math.random() * .16 + (erra ? .35 : 0); };
    const quadro = ms => { raf = 0; if (!vivo) return; if (!cv.isConnected) return api.para(); const dt = Math.min(.05, (ms - (ult || ms)) / 1000); ult = ms; if (!document.hidden) { j.t += dt; if (op.robo && j.t > .9) robo(); if (!fimEm) C.passo(S, dt, j); if (errada && j.t - errEm > .5) { errada = false; frase(); } if (ini && !fimEm && j.t - ini >= DURA) { fimEm = j.t; } placar(); g.setTransform(k, 0, 0, k, 0, 0); D.comG(g, () => C.pinta(S, calmo ? Math.floor(j.t * 4) / 4 : j.t, j)); if (fimEm) { const n = certos + errosN, r = { jogo: op.jogo, valor: C.fim(S, j)[0], rotulo: C.fim(S, j)[1], pc: n ? Math.floor(100 * certos / n) : 0, limpas, feitas, robo: !!op.robo }; api.para(); op.aoFim && op.aoFim(r); return; } } raf = requestAnimationFrame(quadro); };
    const api = { para() { vivo = false; cancelAnimationFrame(raf); removeEventListener("keydown", K, true); removeEventListener("resize", mede); }, toque, S, j, estado: () => ({ atual, pos, certos, errosN, ini, limpas, feitas }) };
    addEventListener("keydown", K, true); addEventListener("resize", mede); mede(); frase(); placar(); raf = requestAnimationFrame(quadro); return api; };
})();
