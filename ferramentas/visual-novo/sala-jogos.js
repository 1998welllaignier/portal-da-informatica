(() => {
  /* NÚMEROS DE EXEMPLO (o aluno de teste ainda não jogou): recordes e colegas online */
  const EX_REC = { 0: 1250, 2: 87, 4: 430, 7: 64 }, EX_TURMA = "🏆 Recorde da turma: Ana, 2.340", EX_ON = 6;
  function monta() { const menu = document.querySelector(".jg-menu"); if (!menu || menu.dataset.maq) return; menu.dataset.maq = 1;
    const J = (window.PORTAL.jogosEspera || {}).lista || [], acha = id => J.find(j => j.id === id) || {};
    const cards = [...menu.querySelectorAll(".jg-card")];
    cards.forEach((c, i) => { c.style.animationDelay = (i * 0.04) + "s"; const r = document.createElement("small"); r.className = "jg-rec2" + (EX_REC[i] ? " tem" : "");
      r.textContent = EX_REC[i] ? `⭐ seu recorde: ${EX_REC[i].toLocaleString("pt-BR")}` : "⭐ faça o 1º recorde"; c.appendChild(r); });
    const novo = cards.find(c => c.querySelector(".jg-novo")) || cards[0], jn = acha(novo.dataset.j);
    const limpa = s => s.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
    const nome = (document.querySelector(".tb-nome, .topbar b") || {}).textContent || "", pn = (nome.trim().split(/\s+/)[0]) || "";
    const h = new Date().getHours(), ola = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
    const tela = menu.closest(".tela") || document.querySelector(".tela"), h1 = tela && tela.querySelector("h1");
    if (h1 && !tela.querySelector(".jg-ola")) { const o = document.createElement("p"); o.className = "jg-ola"; o.textContent = `${ola}, ${pn}! 👋`; h1.before(o); }
    const hero = document.createElement("section"); hero.className = "jg-hero";
    hero.innerHTML = `<div><span class="selo">${novo.querySelector(".jg-novo") ? "🆕 Novo na sala de jogos" : "⭐ Jogo da semana"}</span><h2>${novo.querySelector("b").textContent}</h2>
      <p>${(jn.como || []).slice(0, 2).map(limpa).join(" ")}</p><span class="rec">${EX_TURMA}</span><br><button type="button" class="jogar">Jogar agora ▶</button></div><div class="capa">${novo.querySelector(".jg-ic").textContent}</div>`;
    hero.querySelector(".jogar").onclick = () => novo.click();
    const topo = menu.parentNode.querySelector(".jg-menu-topo"); (topo || menu).before(hero);
    const abas = document.createElement("div"); abas.innerHTML = `<span class="jg-online"><i></i>${EX_ON} colegas jogando agora</span><div class="jg-abas" role="tablist"><span class="pol"></span>
      <button type="button" class="on" data-f="">Todos</button><button type="button" data-f="acao">🕹️ Ação</button><button type="button" data-f="info">💻 Informática</button></div>`;
    menu.before(abas); const pol = abas.querySelector(".pol");
    const poe = b => { pol.style.width = b.offsetWidth + "px"; pol.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
    abas.querySelectorAll("button").forEach(b => b.onclick = () => { abas.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); poe(b);
      cards.forEach(c => c.classList.toggle("some", !!b.dataset.f && !c.classList.contains(b.dataset.f))); });
    requestAnimationFrame(() => { pol.style.transition = "none"; poe(abas.querySelector("button.on")); pol.offsetWidth; pol.style.transition = ""; });
    const pr = (window.PORTAL.jogosEspera.proximos || (() => []))()[0];
    if (pr) { const d = Math.max(1, Math.ceil((new Date(pr.estreia) - new Date()) / 864e5)); const [a, m, dd] = pr.estreia.split("-");
      const e = document.createElement("div"); e.className = "jg-breve"; e.innerHTML = `<span class="jg-ic">${pr.ic}</span><span class="cad">🔒</span><b>${pr.nome}</b><small>⏳ Em breve: ${dd}/${m} · faltam ${d} dias</small>`; menu.appendChild(e); } }
  setInterval(monta, 150);
})();
