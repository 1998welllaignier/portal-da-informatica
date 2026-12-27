/* ============================================================
   ✨ VISUAL NOVO 🅳+, ETAPA 2 (18/12/2026; maquetes aprovadas em 17/12 em ferramentas/visual-novo/)
   Peças que o visual novo põe na tela, SÓ com html.vn (js/visual.js) e SÓ com dados reais:
   1) 🎯 bento na lista de missões: cartão grande da próxima missão (a 1ª sem o Básico) com anel, missões concluídas,
      Sala de jogos e Meu boletim (os mesmos links das faixas de antes); anel pequeno em cada cartão de missão.
   2) painel: o resumo da aula vira cartões (só classes: o texto de cada sinal não muda).
   3) menu: pílula que desliza na trilha da missão; a 🧰 vira uma barrinha (só quando não há aviso preso à aba);
      botão que desliza nas opções dos 🎛️ Ajustes e da sala de espera.
   4) 🎮 Sala de jogos: saudação, destaque do jogo novo, abas Todos/Ação/Informática, recorde de cada cartão,
      ⏳ Em breve e miniaturas (a própria animação do “Veja como se joga”).
   Desligado, nada disto roda (e o css/visual.css esconde o que já estava na tela).
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, H = document.documentElement;
  const ligado = () => H.classList.contains("vn");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calmo = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const anel = (pct, r) => { const c = 2 * Math.PI * r; return `<svg viewBox="0 0 ${2 * r + 16} ${2 * r + 16}" aria-hidden="true"><circle class="fundo" cx="${r + 8}" cy="${r + 8}" r="${r}"/><circle class="cheio" cx="${r + 8}" cy="${r + 8}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-alvo="${c * (1 - pct / 100)}"/></svg>`; };
  const enche = raiz => setTimeout(() => raiz.querySelectorAll(".cheio[data-alvo]").forEach(c => { c.style.strokeDashoffset = c.dataset.alvo; }), calmo() ? 0 : 300);
  // números "a/b" do texto do cartão (📖 Leitura a/b · 🟢 Básico a/b)
  const contas = el => (String(el && el.textContent || "").match(/(\d+)\/(\d+)/g) || []).map(x => x.split("/").map(Number));

  /* ---------- 1) bento da lista de missões ---------- */
  function bento() {
    const g = document.querySelector(".grid-missoes"); if (!g || g.previousElementSibling && g.previousElementSibling.classList.contains("bento")) return;
    const cards = [...g.querySelectorAll(".card-missao")]; if (!cards.length) return;
    cards.forEach(c => { const p = c.querySelector(".cm-prog"); if (!p || p.querySelector(".anel-p")) return;
      const m = contas(p), f = m.reduce((s, x) => s + x[0], 0), t = m.reduce((s, x) => s + x[1], 0), ok = c.classList.contains("ok");
      const pct = ok ? 100 : t ? Math.round(f / t * 100) : 0;
      const a = document.createElement("span"); a.className = "anel-p"; a.innerHTML = anel(pct, 17) + `<span aria-hidden="true">${pct === 100 ? "✔" : pct + "%"}</span>`; p.prepend(a); });
    const normais = cards.filter(c => !c.classList.contains("ag-trancada")), hoje = cards.find(c => c.classList.contains("da-hoje")), abertas = normais.filter(c => !c.classList.contains("repo-nao"));   // 📌 27/12/2026: a missão de hoje primeiro; na reposição, só as liberadas
    const prox = hoje || abertas.find(c => !c.classList.contains("ok")) || normais.find(c => !c.classList.contains("ok")) || normais[normais.length - 1]; if (!prox) return;
    const m = contas(prox.querySelector(".cm-prog")), feitas = m.reduce((s, x) => s + x[0], 0), total = m.reduce((s, x) => s + x[1], 0);
    const pct = prox.classList.contains("ok") ? 100 : total ? Math.round(feitas / total * 100) : 0, todasOk = normais.every(c => c.classList.contains("ok"));
    const nOk = normais.filter(c => c.classList.contains("ok")).length;
    const tit = (prox.querySelector(".cm-tit") || {}).textContent || "", ic = (prox.querySelector(".cm-ic") || {}).innerHTML || "🎯";
    const b = document.createElement("div"); b.className = "bento";
    b.innerHTML = `<a class="bt bt-hoje" href="${esc(prox.getAttribute("href"))}"><span class="txt"><small>${todasOk ? "🏆 Todas as missões feitas" : prox === hoje ? "📌 Missão de hoje" : "🎯 Sua próxima missão"}</small><span class="mic">${ic}</span>
        <b>${esc(tit)}</b><span class="det">${total ? `${feitas} de ${total} atividades feitas${total > feitas ? ` · faltam ${total - feitas}` : ""}` : "Abra para começar"}</span><span class="ir">${feitas ? "Continuar ▶" : "Começar ▶"}</span></span>
        <span class="anel">${anel(pct, 60)}<span class="meio"><b>${pct}%</b><i>feito</i></span></span></a>
      <div class="bt bt-feitas"><small>Missões concluídas</small><span class="ic" aria-hidden="true">🏅</span><span class="num">${nOk}<sup>de ${normais.length}</sup></span><span class="leg">com o 🟢 Básico feito</span></div>`;
    g.parentNode.insertBefore(b, g); enche(b); enche(g);
  }

  /* ---------- 2) painel: resumo da aula em cartões ---------- */
  function painel() {
    document.querySelectorAll(".pp-st-sinais:not(.bento-p)").forEach(box => box.classList.add("bento-p"));
    document.querySelectorAll(".bento-p .pp-st-s").forEach(s => { const t = s.textContent || "";
      s.classList.toggle("grande", /Dentro agora/.test(t)); s.classList.toggle("longo", !/Dentro agora/.test(t) && t.length > 46); });
  }

  /* ---------- 3) menu: pílula, barrinha 🧰 e botão que desliza ---------- */
  function pilula(caixa, itens, atual, parada) {   // parada: a faixa fica no item atual (no menu da missão, seguir o mouse deixava o nome claro no branco)
    let p = caixa.querySelector(":scope > .pilula"); if (!p) { p = document.createElement("div"); p.className = "pilula"; p.setAttribute("aria-hidden", "true"); caixa.prepend(p); }
    const vai = (el, sem) => { if (!el || !el.isConnected) { p.style.opacity = 0; return; } const r = el.getBoundingClientRect(), c = caixa.getBoundingClientRect();
      if (sem) p.style.transition = "none"; p.style.opacity = 1; p.style.width = r.width + "px"; p.style.height = r.height + "px";
      p.style.transform = `translate(${r.left - c.left - caixa.clientLeft}px, ${r.top - c.top - caixa.clientTop}px)`; if (sem) { void p.offsetWidth; p.style.transition = ""; } };
    let agora = null; const vai2 = (el, sem) => { agora = el; vai(el, sem); };
    if (!parada) { itens().forEach(el => el.addEventListener("mouseenter", () => vai2(el))); caixa.addEventListener("mouseleave", () => vai2(atual())); }
    try { new ResizeObserver(() => vai(agora, true)).observe(caixa); } catch (e) {}
    vai2(atual(), true); return vai2;
  }
  function trilha() { const nav = document.querySelector(".mis-nav"); if (!nav || nav.dataset.pil) return; nav.dataset.pil = "1";
    pilula(nav, () => [...nav.querySelectorAll(".mn-trilha li > a, .mn-trilha li > .mn-tranca")], () => nav.querySelector(".mn-trilha a.atual"), true); }
  const ABAS = [["calc", "🧮", "Calculadora"], ["conv", "📏", "Conversor"], ["dic", "📖", "Dicionário"], ["rasc", "📝", "Rascunho"]];
  function trilho() {
    const bt = document.querySelector(".cx-bt"), t0 = document.querySelector(".trilho");
    // a barrinha só existe onde a 🧰 existe (27/12/2026: também com o aviso do dia aberto, que agora fica preso a ela)
    if (!bt) { if (t0) t0.remove(); document.body.classList.remove("vn-trilho"); const b0 = document.querySelector(".tr-balao"); if (b0) b0.remove(); return; }
    const naProva = /^#\/prova/.test(location.hash || "");
    if (t0) { t0.querySelectorAll('[data-k="dic"]').forEach(x => { x.hidden = naProva; }); return; }
    const t = document.createElement("nav"); t.className = "trilho"; t.setAttribute("aria-label", "Ferramentas");
    t.innerHTML = `<button type="button" class="tr-cab" aria-label="Abrir a caixa de ferramentas"><b aria-hidden="true">🧰</b><span>Ferramentas</span></button><button type="button" class="tr-seta" aria-label="Mostrar os nomes">›</button><hr>
      <div class="tr-lista">${ABAS.map(([k, ic, n]) => `<button type="button" class="tr-it" data-k="${k}" aria-label="${n}" ${k === "dic" && naProva ? "hidden" : ""}><i aria-hidden="true">${ic}</i><span>${n}</span></button>`).join("")}</div>`;
    document.body.appendChild(t); document.body.classList.add("vn-trilho");
    const lista = t.querySelector(".tr-lista"), bal = document.createElement("div"); bal.className = "tr-balao"; bal.setAttribute("aria-hidden", "true"); document.body.appendChild(bal);
    let sel = null; const its = () => [...lista.querySelectorAll(".tr-it:not([hidden])")]; const vai = pilula(lista, its, () => sel);
    const abrir = k => { P.caixa && P.caixa.abrir(); if (k) setTimeout(() => { const a = document.querySelector(`.cx-abas [data-a="${k}"]`); if (a) a.click(); }, 60); };
    its().forEach(b => { b.addEventListener("mouseenter", () => { if (t.classList.contains("aberto") || innerWidth <= 600) return; const r = b.getBoundingClientRect();
        bal.textContent = b.getAttribute("aria-label"); bal.style.left = (t.getBoundingClientRect().right + 12) + "px"; bal.style.top = (r.top + r.height / 2 - 17) + "px"; bal.classList.add("on"); });
      b.addEventListener("mouseleave", () => bal.classList.remove("on"));
      b.onclick = () => { sel = b; vai(b); bal.classList.remove("on"); abrir(b.dataset.k); }; });
    t.querySelector(".tr-cab").onclick = () => abrir(null);
    t.querySelector(".tr-seta").onclick = () => { t.classList.toggle("aberto"); bal.classList.remove("on"); setTimeout(() => vai(sel, true), 470); };
  }
  const antes = {};
  document.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest(".seg .es-pc-op"); if (!b) return; const s = b.closest(".seg"), g = s.querySelector(".seg-polegar"), l = s.closest(".es-pc-lin");
    if (l) antes[l.getAttribute("aria-label") || ""] = g ? [g.style.transform, g.style.width] : null; }, true);
  /* a marca verde acompanha a opção quando a tela muda de tamanho (virar o celular) ou quando a gaveta abre (27/12/2026: ficava no lugar antigo e alargava a página) */
  const olhaSeg = window.ResizeObserver && new ResizeObserver(l => l.forEach(({ target: s }) => { if (!s.isConnected) return olhaSeg.unobserve(s); const on = s.querySelector(".es-pc-op.on"), g = s.querySelector(".seg-polegar"); if (!on || !g || !on.offsetHeight) return;
    g.style.top = on.offsetTop + "px"; g.style.bottom = "auto"; g.style.height = on.offsetHeight + "px"; g.style.transform = `translateX(${on.offsetLeft}px)`; g.style.width = on.offsetWidth + "px"; }));
  function segs() { document.querySelectorAll(".es-pc-lin:not([data-seg]):not(.aj-jogos):not(.es-pc-varias)").forEach(l => { const bs = [...l.querySelectorAll(":scope > .es-pc-op")]; if (bs.length < 2) return; l.dataset.seg = "1";
    const s = document.createElement("span"); s.className = "seg"; l.insertBefore(s, bs[0]); bs.forEach(b => s.appendChild(b)); const g = document.createElement("i"); g.className = "seg-polegar"; g.setAttribute("aria-hidden", "true"); s.prepend(g);
    const on = s.querySelector(".es-pc-op.on"); if (!on) { g.style.opacity = 0; return; } if (olhaSeg) olhaSeg.observe(s); if (on.offsetHeight) { g.style.top = on.offsetTop + "px"; g.style.bottom = "auto"; g.style.height = on.offsetHeight + "px"; }   // opção na 2ª linha: a marca vai junto
    const fim = [`translateX(${on.offsetLeft}px)`, on.offsetWidth + "px"];
    const k = l.getAttribute("aria-label") || "", a = antes[k]; delete antes[k];
    if (a && !calmo()) { g.style.transition = "none"; [g.style.transform, g.style.width] = a; void g.offsetWidth; g.style.transition = ""; requestAnimationFrame(() => { [g.style.transform, g.style.width] = fim; }); }
    else [g.style.transform, g.style.width] = fim; }); }

  /* ---------- 4) 🎮 Sala de jogos ---------- */
  const vivos = new Set(); let laco = false;
  function quadro(cv, j, t) { const c = cv.getContext("2d"); c.clearRect(0, 0, 360, 220); try { j.demo(c, t % (j.demoDur || 4), 360, 220, P.jogosEspera.D); } catch (e) {} }
  function anda() { const t = performance.now() / 1000; vivos.forEach(x => { if (!x.cv.isConnected) { vivos.delete(x); return; } quadro(x.cv, x.j, t - x.t0); }); if (vivos.size) requestAnimationFrame(anda); else laco = false; }
  const liga = x => { if (calmo()) return; vivos.add(x); if (!laco) { laco = true; requestAnimationFrame(anda); } };
  const limpa = s => String(s || "").replace(/<[^>]*>/g, "").replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
  function salaJogos() {
    const menu = document.querySelector(".jg-menu"); if (!menu || menu.dataset.vn) return; menu.dataset.vn = "1";
    const JE = P.jogosEspera || {}, J = JE.lista || [], acha = id => J.find(j => j.id === id);
    const cards = [...menu.querySelectorAll(".jg-card")]; if (!cards.length) return;
    cards.forEach((c, i) => { c.style.animationDelay = (i * 0.04) + "s"; const rec = +c.dataset.rec || 0; const r = document.createElement("small"); r.className = "jg-rec2" + (rec ? " tem" : "");
      r.textContent = rec ? `⭐ seu recorde: ${rec.toLocaleString("pt-BR")}` : "⭐ faça o 1º recorde"; c.appendChild(r); });
    // destaque e saudação só na 🎮 Sala de jogos (no aquecimento da sala de espera, só os cartões)
    const sala = /^#\/jogos/.test(location.hash || "");
    if (sala) {
      const novo = cards.find(c => c.querySelector(".jg-novo") && !c.classList.contains("jg-so-pc")) || cards[0], jn = acha(novo.dataset.j) || {};
      const s = P.sess && P.sess.get && P.sess.get(), pn = s && s.nomes && s.nomes[0] ? ((s.apelidos && s.apelidos[0]) || s.nomes[0].split(" ")[0]) : "";
      const hh = new Date().getHours(), ola = hh < 12 ? "Bom dia" : hh < 18 ? "Boa tarde" : "Boa noite";
      const tela = menu.closest(".tela") || document.querySelector(".tela"), h1 = tela && tela.querySelector("h1");
      if (h1 && pn && !tela.querySelector(".jg-ola")) { const o = document.createElement("p"); o.className = "jg-ola"; o.textContent = `${ola}, ${pn}! 👋`; h1.before(o); }
      const hero = document.createElement("section"); hero.className = "jg-hero"; const rec = +novo.dataset.rec || 0;
      hero.innerHTML = `<div><span class="selo">${novo.querySelector(".jg-novo") ? "🆕 Novo na Sala de jogos" : "⭐ Jogo em destaque"}</span><h2>${esc((novo.querySelector("b") || {}).textContent)}</h2>
        <p>${esc((jn.como || []).slice(0, 2).map(limpa).join(" "))}</p>${rec ? `<span class="rec">⭐ Seu recorde: ${rec.toLocaleString("pt-BR")}</span><br>` : ""}<button type="button" class="jogar">Jogar agora ▶</button></div><div class="capa" aria-hidden="true">${esc((novo.querySelector(".jg-ic") || {}).textContent)}</div>`;
      hero.querySelector(".jogar").onclick = () => novo.click();
      const topo = menu.parentNode.querySelector(".jg-menu-topo"); (topo || menu).before(hero);
      if (jn.demo) { const cp = hero.querySelector(".capa"); cp.innerHTML = `<canvas width="360" height="220"></canvas>`; cp.classList.add("tem-mini"); const cv = cp.querySelector("canvas"); quadro(cv, jn, (jn.demoDur || 4) * .55); liga({ cv, j: jn, t0: performance.now() / 1000 }); }
      const pr = (JE.proximos ? JE.proximos() : [])[0];
      if (pr && pr.estreia) { const d = Math.max(1, Math.ceil((new Date(pr.estreia + "T12:00:00") - new Date()) / 864e5)), [, m, dd] = pr.estreia.split("-");
        const e = document.createElement("div"); e.className = "jg-breve"; e.innerHTML = `<span class="jg-ic">${esc(pr.ic)}</span><span class="cad" aria-hidden="true">🔒</span><b>${esc(pr.nome)}</b><small>⏳ Em breve: ${dd}/${m} · faltam ${d} dia${d > 1 ? "s" : ""}</small>`;
        menu.appendChild(e); if (pr.demo) { const ic = e.querySelector(".jg-ic"); ic.innerHTML = `<canvas width="360" height="220"></canvas>`; quadro(ic.querySelector("canvas"), pr, (pr.demoDur || 4) * .55); } }
    }
    const tipos = new Set(cards.map(c => c.classList.contains("acao") ? "acao" : "info"));
    if (tipos.size > 1) { const abas = document.createElement("div"); abas.className = "jg-abas-cx"; abas.innerHTML = `<div class="jg-abas" role="tablist" aria-label="Filtrar os jogos"><span class="pol" aria-hidden="true"></span>
        <button type="button" class="on" role="tab" aria-selected="true" data-f="">Todos</button><button type="button" role="tab" aria-selected="false" data-f="acao">🕹️ Ação</button><button type="button" role="tab" aria-selected="false" data-f="info">💻 Informática</button></div>`;
      menu.before(abas); const pol = abas.querySelector(".pol"), poe = b => { pol.style.width = b.offsetWidth + "px"; pol.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
      abas.querySelectorAll("button").forEach(b => b.onclick = () => { abas.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false"); }); poe(b);
        cards.forEach(c => c.classList.toggle("some", !!b.dataset.f && !c.classList.contains(b.dataset.f))); });
      requestAnimationFrame(() => { pol.style.transition = "none"; poe(abas.querySelector("button.on")); void pol.offsetWidth; pol.style.transition = ""; }); }
    // miniaturas: o próprio jogo desenhado, parado no cartão e andando com o mouse em cima
    cards.forEach(c => { const j = acha(c.dataset.j), ic = c.querySelector(".jg-ic"); if (!j || !j.demo || !ic) return;
      const em = ic.textContent; ic.innerHTML = `<canvas width="360" height="220" aria-hidden="true"></canvas><span class="jg-emo" aria-hidden="true">${esc(em)}</span>`; ic.classList.add("tem-mini");
      const cv = ic.querySelector("canvas"), x = { cv, j, t0: 0 }, pausa = (j.demoDur || 4) * .55; quadro(cv, j, pausa);
      c.addEventListener("mouseenter", () => { x.t0 = performance.now() / 1000; liga(x); }); c.addEventListener("mouseleave", () => { vivos.delete(x); quadro(cv, j, pausa); }); });
  }

  /* ---------- quando a tela muda ---------- */
  let pend = false;
  const rodar = () => { pend = false; if (!ligado()) { document.body && document.body.classList.remove("vn-trilho"); return; }
    for (const f of [bento, painel, trilha, trilho, segs, salaJogos]) { try { f(); } catch (e) { if (window.console) console.warn("visual novo", f.name, e); } } };
  const pede = () => { if (!pend) { pend = true; requestAnimationFrame(rodar); } };
  const comeca = () => { try { new MutationObserver(pede).observe(document.body, { childList: true, subtree: true }); } catch (e) {} pede(); };
  if (document.body) comeca(); else document.addEventListener("DOMContentLoaded", comeca);
  addEventListener("hashchange", pede);
  try { new MutationObserver(pede).observe(H, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
  P.visualPecas = { rodar };
})();
