/* ============================================================
   ✨ EFEITOS APROVADOS (26/12/2026; o professor marcou "Quero" nos cinco na amostra ferramentas/visual-novo/amostra-efeitos.html)
   1) P.segurar   — botão perigoso só vale segurando até encher (um toque não faz nada). Basta o atributo data-segure e o conteúdo de P.segurar.html(texto);
                    quando enche, o botão recebe o evento "segurou". Sem apontador (leitor de tela, clique por programa), abre a pergunta de sempre.
   2) chave da 🎛️ Mesa que estica: P.chaves.guardar(box) antes de redesenhar e P.chaves.mexer(box, antes) depois (o desenho fica em css/portal.css).
   3) P.molde(tipo) — o formato da tela em cinza enquanto os dados chegam. P.molde.vigiar(raiz) faz o conteúdo entrar com suavidade.
   4) P.progresso(botão, texto) — o próprio botão vira a barra: .passo(0 a 1), .fim(texto), .erro().
   5) P.medalha(caixa, feitas, total, ganhou) — a medalha do Básico, que enche a cada tarefa. Só se mexe quando o número sobe, e depois para.
   Tudo respeita "reduzir movimento" do computador. Teste: ferramentas/aula-simulada/roteiro-efeitos.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, MS = 1300;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- 1) segurar para confirmar ---------- */
  let H = null, ultimo = 0;   // H: { b, t, ini, peTecla }
  const alvo = e => e.target && e.target.closest ? e.target.closest("[data-segure]") : null;
  function comeca(b, tecla) {
    if (H || b.disabled || b.dataset.segFeito) return;
    b.classList.add("seg-vai"); H = { b, tecla, ini: Date.now(), t: setTimeout(() => { const x = H; H = null; if (!x || !x.b.isConnected || x.b.disabled) return; x.b.classList.remove("seg-vai"); ultimo = Date.now(); x.b.dispatchEvent(new CustomEvent("segurou", { bubbles: true })); }, MS) };
  }
  function solta(dica) { if (!H) return; const x = H; H = null; clearTimeout(x.t); x.b.classList.remove("seg-vai"); ultimo = Date.now(); if (dica && P.toast) P.toast("👆 Segure o botão até encher. Um toque só não vale."); }
  document.addEventListener("pointerdown", e => { const b = alvo(e); if (!b || e.button) return; try { b.setPointerCapture(e.pointerId); } catch (x) {} comeca(b); });
  document.addEventListener("pointerup", () => { if (H && !H.tecla) solta(true); });
  document.addEventListener("pointercancel", () => { if (H && !H.tecla) solta(); });
  document.addEventListener("contextmenu", e => { if (alvo(e)) e.preventDefault(); });
  const TEC = e => e.key === " " || e.key === "Enter";
  document.addEventListener("keydown", e => { const b = alvo(e); if (!b || !TEC(e)) return; e.preventDefault(); if (!e.repeat) comeca(b, true); });
  document.addEventListener("keyup", e => { if (!TEC(e)) return; if (alvo(e)) e.preventDefault(); if (H && H.tecla) solta(true); });
  window.addEventListener("blur", () => solta());
  document.addEventListener("click", async e => { const b = alvo(e); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
    // leitor de tela e outros recursos de apoio "clicam" sem apontador: para eles, a pergunta de sempre
    if (e.detail === 0 && !b.disabled && Date.now() - ultimo > 600 && !H && P.confirmar && await P.confirmar(b.dataset.segure || "Tem certeza?")) b.dispatchEvent(new CustomEvent("segurou", { bubbles: true })); }, true);
  P.segurar = { html: t => `<i class="seg-i" aria-hidden="true"></i><span class="seg-t">${t}</span><em class="seg-e" aria-hidden="true">${t}</em>`, MS };

  /* ---------- 2) chaves da Mesa ---------- */
  P.chaves = {
    guardar: box => { const o = {}; box.querySelectorAll('[role="switch"][data-ms]').forEach(x => { o[x.dataset.ms] = x.getAttribute("aria-checked"); }); return o; },
    mexer: (box, antes) => box.querySelectorAll('[role="switch"][data-ms]').forEach(x => { const a = antes[x.dataset.ms], n = x.getAttribute("aria-checked"); if (a == null || a === n) return;
      const sw = x.querySelector(".ms-sw"); if (!sw) return; sw.classList.add(a === "true" ? "sw-era-on" : "sw-era-off"); void sw.offsetWidth; requestAnimationFrame(() => { sw.classList.remove("sw-era-on", "sw-era-off"); sw.classList.add("sw-anda"); }); })
  };

  /* ---------- 3) molde ---------- */
  const rep = (n, x) => Array(n).fill(x).join("");
  P.molde = (tipo, texto) => `<div class="molde molde-${tipo || "lista"}" role="status"><span class="molde-tx">${esc(texto || "Carregando…")}</span>${
    tipo === "tabela" ? `<i class="m-cab"></i>${rep(7, '<div class="m-l"><i></i><i></i><i></i><i></i></div>')}`
      : tipo === "cartoes" ? rep(3, `<div class="m-b"><i class="m-t"></i><div class="m-f">${rep(5, "<i></i>")}</div></div>`)
        : rep(3, '<div class="m-it"><i class="m-q"></i><span><i></i><i></i></span></div>')}</div>`;
  P.molde.vigiar = raiz => { if (!raiz || !window.MutationObserver) return; new Set([...raiz.querySelectorAll(".molde")].map(m => m.closest("[id]") || m.parentElement)).forEach(cx => { const o = new MutationObserver(() => { if (!cx.isConnected) return o.disconnect(); if (cx.querySelector(".molde")) return; o.disconnect(); cx.classList.add("chegou"); setTimeout(() => cx.classList.remove("chegou"), 450); }); o.observe(cx, { childList: true }); }); };

  /* ---------- 4) botão que vira progresso ---------- */
  P.progresso = (b, texto) => {
    const antes = b.innerHTML, larg = b.offsetWidth; let v = 0; b.disabled = true; b.style.width = Math.max(larg, 240) + "px"; b.classList.add("bt-prog"); b.setAttribute("aria-busy", "true");
    b.innerHTML = `<i></i><span>${esc(texto || "Só um instante…")}</span>`; const i = b.firstElementChild, t = b.lastElementChild, sai = () => { b.classList.remove("bt-prog", "bt-fim"); b.style.width = ""; b.removeAttribute("aria-busy"); b.disabled = false; b.innerHTML = antes; };
    return { passo(f, tx) { v = Math.max(v, Math.min(1, f || 0)); i.style.transform = `scaleX(${v})`; if (tx) t.textContent = tx; return this; },
      fim(tx, ms) { this.passo(1); b.classList.add("bt-fim"); t.textContent = tx || "✅ Pronto"; return new Promise(ok => setTimeout(() => { sai(); ok(); }, ms == null ? 1100 : ms)); }, erro: sai };
  };

  /* ---------- 5) medalha do Básico ---------- */
  let serie = 0; const nivel = f => f <= 0 ? 152 : 148 - f * 122;
  P.medalha = (cx, n, N, ganhou, deOnde) => {
    if (!cx) return; const f = N ? Math.max(0, Math.min(1, n / N)) : 0, tinha = cx.dataset.f != null ? +cx.dataset.f : deOnde == null ? f : deOnde;
    if (!cx.querySelector("svg")) { const id = "med" + (++serie); cx.classList.add("medalha");
      cx.innerHTML = `<svg viewBox="0 0 160 160" role="img"><title></title><defs><clipPath id="${id}"><circle cx="80" cy="88" r="52"/></clipPath></defs><path d="M48 4h26l14 38-24 12z" fill="#1f63c4"/><path d="M112 4H86L72 42l24 12z" fill="#134e6f"/><circle cx="80" cy="88" r="62" fill="#b45309"/><circle cx="80" cy="88" r="58" fill="#fbbf24"/><circle cx="80" cy="88" r="52" fill="#fff7dc"/><g clip-path="url(#${id})"><g class="med-n" style="transform:translateY(${nivel(tinha)}px)"><g class="med-o"><path d="M-20 0q15-11 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V130H-20z" fill="#16803c"/></g></g></g><path class="med-v" d="M56 90l17 17 33-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
    cx.querySelector("title").textContent = ganhou ? "Medalha do Básico completa" : `Medalha do Básico: ${n} de ${N} tarefas`; cx.dataset.f = f;
    const g = cx.querySelector(".med-n"), o = cx.querySelector(".med-o"); void g.getBoundingClientRect(); g.style.transform = `translateY(${nivel(f)}px)`; cx.classList.toggle("med-cheia", !!ganhou);
    if (f > tinha) { o.classList.remove("med-mexe"); void o.getBoundingClientRect(); o.classList.add("med-mexe"); }
  };
})();
