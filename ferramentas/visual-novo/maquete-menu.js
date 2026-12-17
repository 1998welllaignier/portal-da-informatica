(() => {
  /* pílula: segue o mouse e volta para o "atual" quando o mouse sai */
  function pilula(caixa, itens, atual) {
    let p = caixa.querySelector(":scope > .pilula"); if (!p) { p = document.createElement("div"); p.className = "pilula"; caixa.prepend(p); }
    const vai = (el, sem) => { if (!el) { p.style.opacity = 0; return; } const r = el.getBoundingClientRect(), c = caixa.getBoundingClientRect();
      if (sem) p.style.transition = "none"; p.style.opacity = 1; p.style.width = r.width + "px"; p.style.height = r.height + "px";
      p.style.transform = `translate(${r.left - c.left - caixa.clientLeft}px, ${r.top - c.top - caixa.clientTop}px)`; if (sem) { p.offsetWidth; p.style.transition = ""; } };
    let agora = null; const vai2 = (el, sem) => { agora = el; vai(el, sem); };
    itens().forEach(el => el.onmouseenter = () => vai2(el)); caixa.onmouseleave = () => vai2(atual());
    new ResizeObserver(() => vai(agora, true)).observe(document.body); vai2(atual(), true); return vai2;
  }
  function trilha() { const nav = document.querySelector(".mis-nav"); if (!nav || nav.dataset.pil) return; nav.dataset.pil = 1;
    const itens = () => [...nav.querySelectorAll(".mn-trilha li > a, .mn-trilha li > .mn-tranca")];
    pilula(nav, itens, () => nav.querySelector(".mn-trilha a.atual")); }
  /* barrinha 🧰 */
  function trilho() { if (document.querySelector(".trilho") || !document.querySelector(".cx-bt")) return;
    const T = [["calc", "🧮", "Calculadora"], ["conv", "📏", "Conversor"], ["dic", "📖", "Dicionário"], ["rasc", "📝", "Rascunho"]];
    const t = document.createElement("nav"); t.className = "trilho"; t.setAttribute("aria-label", "Ferramentas");
    t.innerHTML = `<div class="tr-cab"><b>🧰</b><span>Ferramentas</span></div><button type="button" class="tr-seta" aria-label="Abrir">›</button><hr>
      <div class="tr-lista">${T.map(([k, ic, n]) => `<button type="button" class="tr-it" data-k="${k}" aria-label="${n}"><i>${ic}</i><span>${n}</span></button>`).join("")}</div>`;
    document.body.appendChild(t); const lista = t.querySelector(".tr-lista"), bal = document.createElement("div"); bal.className = "tr-balao"; document.body.appendChild(bal);
    let sel = null; const its = () => [...lista.querySelectorAll(".tr-it")]; const vai = pilula(lista, its, () => sel);
    its().forEach(b => { const e0 = b.onmouseenter; b.onmouseenter = () => { e0(); if (t.classList.contains("aberto")) return; const r = b.getBoundingClientRect();
        bal.textContent = b.getAttribute("aria-label"); bal.style.left = (t.getBoundingClientRect().right + 12) + "px"; bal.style.top = (r.top + r.height / 2 - 17) + "px"; bal.classList.add("on"); };
      b.addEventListener("mouseleave", () => bal.classList.remove("on"));
      b.onclick = () => { sel = b; vai(b); bal.classList.remove("on"); const P = window.PORTAL; P.caixa.abrir(); setTimeout(() => { const a = document.querySelector(`.cx-abas [data-a="${b.dataset.k}"]`); a && a.click(); }, 60); }; });
    t.querySelector(".tr-cab").onclick = () => { if (innerWidth <= 600) window.PORTAL.caixa.abrir(); };
    t.querySelector(".tr-seta").onclick = () => { t.classList.toggle("aberto"); bal.classList.remove("on"); setTimeout(() => vai(sel, true), 470); }; }
  /* botão que desliza nos Ajustes */
  const antes = {};
  document.addEventListener("pointerdown", e => { const b = e.target.closest(".seg .es-pc-op"); if (!b) return; const s = b.closest(".seg"), g = s.querySelector(".seg-polegar");
    antes[s.closest(".es-pc-lin").getAttribute("aria-label")] = g ? [g.style.transform, g.style.width] : null; }, true);
  function segs() { document.querySelectorAll(".es-pc-lin:not([data-seg])").forEach(l => { const bs = [...l.querySelectorAll(":scope > .es-pc-op")]; if (!bs.length) return; l.dataset.seg = 1;
    const s = document.createElement("span"); s.className = "seg"; l.insertBefore(s, bs[0]); bs.forEach(b => s.appendChild(b)); const g = document.createElement("i"); g.className = "seg-polegar"; s.prepend(g);
    const on = s.querySelector(".es-pc-op.on"); if (!on) { g.style.opacity = 0; return; } const fim = [`translateX(${on.offsetLeft}px)`, on.offsetWidth + "px"];
    const a = antes[l.getAttribute("aria-label")]; delete antes[l.getAttribute("aria-label")];
    if (a) { g.style.transition = "none"; [g.style.transform, g.style.width] = a; g.offsetWidth; g.style.transition = ""; requestAnimationFrame(() => { [g.style.transform, g.style.width] = fim; }); }
    else [g.style.transform, g.style.width] = fim; }); }
  setInterval(() => { trilha(); trilho(); segs(); }, 150);
})();
