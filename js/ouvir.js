/* ============================================================
   🔊 OUVIR A LEITURA (30/12/2026; item 2 do “Estamos no rumo certo?”) — Prof. Welington Laignier
   O 💡 Para começar lido em voz alta pela voz do próprio navegador (speechSynthesis). Nada é gravado nem enviado pelo portal.
   - Chave: ⚙️ Configurar › 🎛️ Ajustes da aula › ♿ Acessibilidade (P.ajustes.v("ouvir")): nao ⭐ · trilha · todos.
   - Só aparece se o navegador tem voz em português. Prefere a voz instalada no computador (funciona sem internet).
   - Lê uma frase de cada vez (o Chrome corta falas longas); ⏸ guarda a frase e continua dela.
   - Pinta o trecho que está sendo lido. Sair da página ou apertar Esc para a voz.
   Teste: ferramentas/aula-simulada/roteiro-ouvir.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, S = window.speechSynthesis;
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const voz = () => { try { const l = S.getVoices().filter(v => /^pt/i.test(v.lang)), nota = v => (/br/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0); return l.sort((a, b) => nota(b) - nota(a))[0] || null; } catch (e) { return null; } };
  const CHAVE = "portal:ouvirDevagar"; const lembra = v => { try { if (v == null) return localStorage.getItem(CHAVE) === "1"; localStorage.setItem(CHAVE, v ? "1" : "0"); } catch (e) { return false; } };
  /* o texto como se fala: sem emoji, com as setas e os sinais em palavras */
  const falado = t => String(t || "").replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u20E3]/gu, " ").replace(/\s*(→|➜|➡)\s*/g, ", depois ").replace(/(\S)\s\+\s(\S)/g, "$1 mais $2").replace(/\s=\s/g, " é igual a ")
    .replace(/\s×\s/g, " vezes ").replace(/\s÷\s/g, " dividido por ").replace(/[“”«»*_|•]/g, " ").replace(/https?:\/\/(\S+)/g, "$1").replace(/\s+/g, " ").trim();
  const frases = t => (t.match(/[^.!?…:;]+[.!?…:;]*\s*/g) || []).reduce((l, f) => { const u = l.length - 1; if (u >= 0 && (l[u] + f).length < 170) l[u] += f; else l.push(f); return l; }, []).map(f => f.trim()).filter(f => /[A-Za-zÀ-ú0-9]/.test(f));
  const BL = "p,li,h2,h3,h4,h5,blockquote,tr,figcaption,summary,pre";
  /* os pedaços do texto que aparecem na tela, na ordem; cada frase sabe de que pedaço veio */
  function fila(caixas) {
    const l = [];
    caixas.forEach(cx => cx.querySelectorAll(BL).forEach(e => { if (!e.getClientRects().length || e.closest("svg,[aria-hidden=true],button") || e.querySelector(BL) || (e.parentElement.closest("tr,summary") && cx.contains(e.parentElement.closest("tr,summary")))) return;
      const t = e.tagName === "TR" ? [...e.cells].map(c => c.textContent.trim()).filter(Boolean).join(", ") : e.textContent; frases(falado(t)).forEach(f => l.push({ e, f })); }));
    return l;
  }
  let vez = 0, atual = null;   // vez: cada começo e cada parada trocam o número; a fala antiga que terminar depois não manda mais
  const apaga = () => document.querySelectorAll(".ouv-agora").forEach(x => x.classList.remove("ouv-agora"));
  function parar() { vez++; try { S && S.cancel(); } catch (e) {} apaga(); if (atual) { const a = atual; atual = null; a.fim(); } }
  /* caixas: os elementos com o texto, na ordem da leitura. Devolve a barrinha (ou null, se este navegador não tem voz) */
  function barra(caixas) {
    if (!S || !window.SpeechSynthesisUtterance) return null;
    const el = h(`<div class="ouv" role="group" aria-label="Ouvir a leitura" hidden><button type="button" class="btn ouv-ir">🔊 Ouvir a leitura</button><button type="button" class="btn btn-sec ouv-para" hidden>⏹ Parar</button>
      <button type="button" class="btn btn-sec ouv-dev" aria-pressed="false">🐢 Devagar</button><small>🎧 Use o fone e acompanhe com os olhos o trecho pintado.</small></div>`);
    const ir = el.querySelector(".ouv-ir"), para = el.querySelector(".ouv-para"), dev = el.querySelector(".ouv-dev"); let l = [], i = 0, tocando = false;
    const pinta = () => { ir.textContent = tocando ? "⏸ Pausar" : i ? "▶️ Continuar" : "🔊 Ouvir a leitura"; para.hidden = !tocando && !i; dev.setAttribute("aria-pressed", String(lembra())); dev.classList.toggle("on", lembra()); };
    const fala = () => { const meu = ++vez, x = l[i]; if (!x || !el.isConnected) { i = 0; tocando = false; atual = null; apaga(); pinta(); return; }
      apaga(); x.e.classList.add("ouv-agora"); const r = x.e.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 20) x.e.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      const u = new SpeechSynthesisUtterance(x.f), v = voz(); if (v) u.voice = v; u.lang = v ? v.lang : "pt-BR"; u.rate = lembra() ? .75 : 1;
      u.onend = () => { if (meu !== vez) return; i++; fala(); };
      u.onerror = () => { if (meu !== vez) return; i = 0; parar(); P.toast && P.toast("🔇 Este computador não conseguiu ler em voz alta."); };
      P.__fala = u; S.speak(u); };   // guardado em P.__fala: sem isso o Chrome às vezes esquece de avisar o fim
    const pausa = () => { vez++; try { S.cancel(); } catch (e) {} tocando = false; pinta(); };
    ir.onclick = () => { if (tocando) return pausa(); if (!i) l = fila(caixas); if (!l.length) return; if (atual && atual.el !== el) parar(); try { S.cancel(); } catch (e) {} tocando = true; atual = { el, fim: () => { i = 0; tocando = false; pinta(); } }; fala(); pinta(); };
    para.onclick = () => { parar(); i = 0; pinta(); ir.focus(); };
    dev.onclick = () => { lembra(!lembra()); pinta(); if (tocando) { try { S.cancel(); } catch (e) {} fala(); } };
    const mostra = () => { if (voz()) { el.hidden = false; pinta(); } }; mostra();
    if (el.hidden) { S.addEventListener && S.addEventListener("voiceschanged", mostra); [400, 1500, 4000].forEach(t => setTimeout(mostra, t)); }   // o Chrome carrega a lista de vozes depois
    return el;
  }
  addEventListener("hashchange", parar); addEventListener("pagehide", parar);
  addEventListener("keydown", e => { if (e.key === "Escape" && atual && !document.querySelector("dialog[open]")) parar(); });
  /* o aluno tem o botão nesta apostila? (a chave do professor) */
  const ligado = trilha => { const v = P.ajustes ? P.ajustes.v("ouvir") : "nao"; return v === "todos" || (v === "trilha" && !!trilha); };
  P.ouvir = { barra, parar, ligado, voz, _frases: t => frases(falado(t)) };
})();
