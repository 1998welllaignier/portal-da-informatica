(() => {
  /* NÚMEROS DE EXEMPLO (o aluno de teste não fez atividades): [leitura feita, leitura total, básico feito, básico total] */
  const EX = { 0: [3, 3, 9, 9], 1: [3, 3, 6, 6], 2: [1, 1, 3, 8] }, HOJE = 2;
  const anel = (pct, r, cls) => { const c = 2 * Math.PI * r; return `<svg viewBox="0 0 ${2 * r + 16} ${2 * r + 16}"><circle class="fundo" cx="${r + 8}" cy="${r + 8}" r="${r}"/><circle class="cheio" cx="${r + 8}" cy="${r + 8}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-alvo="${c * (1 - pct / 100)}"/></svg>`; };
  function monta() { const g = document.querySelector(".grid-missoes"); if (!g || document.querySelector(".bento")) return;
    const cards = [...g.querySelectorAll(".card-missao")];
    cards.forEach((c, i) => { const p = c.querySelector(".cm-prog"); const t = p.querySelector("span:not(.mini-bar)"); let ex = EX[i];
      if (ex) t.textContent = `📖 Leitura ${ex[0]}/${ex[1]} · 🟢 Básico ${ex[2]}/${ex[3]}${ex[2] === ex[3] ? " ✔" : ""}`;
      const m = (t.textContent.match(/(\d+)\/(\d+)/g) || []).map(x => x.split("/").map(Number)); const f = m.reduce((s, x) => s + x[0], 0), tot = m.reduce((s, x) => s + x[1], 0);
      const pct = tot ? Math.round(f / tot * 100) : 0; const a = document.createElement("span"); a.className = "anel-p"; a.innerHTML = anel(pct, 17) + `<span>${pct === 100 ? "✔" : pct + "%"}</span>`; p.prepend(a); });
    const h = cards[HOJE], ex = EX[HOJE], feitas = ex[0] + ex[2], total = ex[1] + ex[3], pct = Math.round(feitas / total * 100);
    const b = document.createElement("div"); b.className = "bento";
    b.innerHTML = `<a class="bt bt-hoje" href="${h.getAttribute("href")}"><div class="txt"><small>🎯 Missão de hoje</small><span class="mic">${h.querySelector(".cm-ic").innerHTML}</span>
        <b>${h.querySelector(".cm-tit").textContent}</b><span class="det">${feitas} de ${total} atividades feitas · faltam ${total - feitas}</span><span class="ir">Continuar ▶</span></div>
        <div class="anel">${anel(pct, 60)}<div class="meio"><b>${pct}%</b><i>feito</i></div></div></a>
      <a class="bt bt-pts" href="#/espera"><small>Seus pontos</small><span class="ic">⭐</span><span class="num">128</span><span class="leg">pontos no bimestre</span></a>
      <a class="bt bt-copa" href="#/espera"><small>Copa das turmas</small><span class="ic">⚔️</span><span class="num">2º<sup>lugar</sup></span><span class="leg">o 9º A está em 2º</span></a>
      <a class="bt bt-jogos" href="#/jogos"><small>Sala de jogos</small><span class="ic">🎮</span><span class="leg">Todos os jogos do portal</span><span class="ir">Jogar ▶</span></a>
      <a class="bt bt-bol" href="#/boletim"><small>Meu boletim</small><span class="ic">📒</span><span class="leg">Notas e correção da prova</span><span class="ir">Ver →</span></a>`;
    g.parentNode.insertBefore(b, g);
    setTimeout(() => document.querySelectorAll(".anel .cheio, .anel-p .cheio").forEach(c => c.style.strokeDashoffset = c.dataset.alvo), 350); }
  setInterval(monta, 150);
})();
