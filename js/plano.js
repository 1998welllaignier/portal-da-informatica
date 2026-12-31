/* ============================================================
   📋 PLANO NO PAINEL (31/12/2026; fila do portal, item 7) — Prof. Welington Laignier
   A lista do que falta, do que está na fila e do que já foi feito, para o professor acompanhar pelo celular.
   - Lê o próprio docs/PLANO-DE-ACAO.md: nada para atualizar à mão, e nenhuma leitura no Firebase.
   - Só mostra. Cada item aparece curto; tocar abre o texto inteiro.
   - Lugar: ⚙️ Configurar › 📋 Plano (#/painel/plano). Arquivo só do professor (data-painel no index.html).
   Teste: ferramentas/aula-simulada/roteiro-plano.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PARTES = [["espera", /^### ⏳ Esperando o professor/, "⏳ Esperando o senhor", "Só anda com a sua resposta."], ["portal", /^### 🛠️ Fila do portal/, "🛠️ Fila do portal", "O Claude faz nesta ordem."],
    ["videos", /^### 🎬 Fila de materiais/, "🎬 Fila de vídeos e materiais", "A outra fila, que anda ao mesmo tempo."], ["ideias", /^## 💡 IDEIAS/, "💡 Ideias para o futuro", "Primeiro o desenho, depois o seu sim."], ["feito", /^## ✅ FEITO/, "✅ Feito", "Do mais novo para o mais antigo."]];
  const FEITOS = 20;
  const limpo = s => s.replace(/~~.*?~~/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`_]{1,3}/g, "").replace(/\s+/g, " ").trim();
  /* o título curto: o primeiro negrito, se vier logo no começo; senão, o começo da frase */
  function titulo(t) {
    const m = t.match(/^((?:✅|▶️|🟡|⏸️)?\s*(?:[^\w\s*]{1,8}\s*)*)\*\*(.+?)\*\*/u); let x = limpo(m ? m[1] + m[2] : t).replace(/^[—–:.\s]+/, "").replace(/[:;.,]$/, "");
    if (m && x.length < 26) { const resto = limpo(t.slice(m[0].length)).split(/(?<=[a-zà-ú)”0-9])[.;]\s| · /)[0]; if (resto) x = (x + (/^[:(,]/.test(resto) ? (resto[0] === "(" ? " " : "") : ": ") + resto).replace(/[:;.,]$/, ""); }
    if (!m) x = x.split(/(?<=[a-zà-ú)”])[.:;]\s/)[0]; if (x.length > 110) x = x.slice(0, 107).replace(/\s+\S*$/, "") + "…"; return x;
  }
  const inteiro = t => esc(t).replace(/~~(.+?)~~/g, "<s>$1</s>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  function ler(md) {
    const r = {}; let k = null, it = null; PARTES.forEach(p => { r[p[0]] = []; });
    md.split("\n").forEach(l => {
      if (/^#{2,3} /.test(l)) { const p = PARTES.find(x => x[1].test(l)); k = p ? p[0] : null; it = null; return; }
      if (!k) return; const m = l.match(/^(?:\d+\.|-) (.+)/);
      if (m) { it = { t: m[1], mais: [], data: (m[1].match(/^\**(\d\d)\/(\d\d)\/(\d{4})/) || []).slice(1).reverse().join("") }; r[k].push(it); } else if (it && /^\s+\S/.test(l)) it.mais.push(l.trim().replace(/^- /, ""));
    });
    const feito = x => /^✅/.test(x.t); ["espera", "portal", "videos"].forEach(q => { r[q + "_ok"] = r[q].filter(feito).length; r[q] = r[q].filter(x => !feito(x)); });
    r.feito_n = r.feito.length; r.feito = r.feito.map((x, i) => [x, i]).sort((a, b) => (b[0].data || "").localeCompare(a[0].data || "") || a[1] - b[1]).map(x => x[0]).slice(0, FEITOS); return r;
  }
  const item = x => { const dt = x.data ? `${x.data.slice(6)}/${x.data.slice(4, 6)}` : ""; let t = titulo(x.t); if (dt) t = t.replace(/^\d\d\/\d\d\/\d{4}\s*[—–-]*\s*/, "");
    return `<details class="pl-item"><summary>${dt ? `<small>${dt}</small> ` : ""}${esc(t)}</summary><div>${[x.t].concat(x.mais).map(y => `<p>${inteiro(y)}</p>`).join("")}</div></details>`; };
  async function tela(box) {
    box.innerHTML = `<h2>📋 Plano</h2><p class="ajuda">Carregando a lista…</p>`; let md = "", em = "";
    try { const r = await fetch("docs/PLANO-DE-ACAO.md?t=" + Date.now(), { cache: "no-store" }); if (!r.ok) throw new Error(r.status); md = await r.text(); const d = new Date(r.headers.get("last-modified") || NaN); if (!isNaN(d)) em = d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }); }
    catch (e) { box.innerHTML = `<h2>📋 Plano</h2><p>⚠️ Não deu para abrir a lista agora. Confira a internet e toque em 🔄.</p><button type="button" class="btn btn-sec" id="pl-de-novo">🔄 Tentar de novo</button>`; box.querySelector("#pl-de-novo").onclick = () => tela(box); return; }
    const r = ler(md);
    box.innerHTML = `<h2>📋 Plano</h2><p class="ajuda">O que falta, o que está na fila e o que já foi feito. Toque num item para ler tudo.${em ? ` Lista atualizada em ${esc(em)}.` : ""}</p>
      <nav class="pl-res" aria-label="Ir para">${PARTES.map(([k, , t]) => `<button type="button" data-ir="${k}"><b>${k === "feito" ? r.feito_n : r[k].length}</b><span>${t}</span></button>`).join("")}</nav>
      ${PARTES.map(([k, , t, aj]) => `<section class="pl-parte" id="pl-${k}"><h3>${t}</h3><p class="ajuda">${aj}${r[k + "_ok"] ? ` ✅ ${r[k + "_ok"]} já resolvido${r[k + "_ok"] > 1 ? "s" : ""}.` : ""}</p>${r[k].length ? r[k].map(item).join("") : "<p>Nada aqui agora. 🎉</p>"}${k === "feito" && r.feito_n > FEITOS ? `<p class="ajuda">Aqui estão os ${FEITOS} mais novos de ${r.feito_n}.</p>` : ""}</section>`).join("")}`;
    box.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => box.querySelector("#pl-" + b.dataset.ir).scrollIntoView({ block: "start", behavior: "smooth" }));
  }
  P.plano = { tela, ler, titulo };
})();
