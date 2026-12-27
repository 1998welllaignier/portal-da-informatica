/* 📒 MEU BOLETIM (29/11/2026, decisão do professor em 28/11): o aluno escolhe o ano e o bimestre e vê a nota final,
   a parte da 📘 Apostila, a 📝 Prova e a 🧾 correção comentada (o que marcou, a certa e o porquê).
   A prova só aparece a partir da meia-noite do dia seguinte (ou quando o professor libera); quem garante são as regras
   do Firebase. As explicações das questões ficam embaralhadas em dados/provas-explicacoes/ e só se abrem com a resposta
   certa (a mesma proteção da prova). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const N = () => P.nuvem;
  const db = () => N().db();
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => n == null ? "–" : (Math.round(n * 100) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const dataBR = d => d ? d.split("-").reverse().slice(0, 2).join("/") : "";
  const DSEM = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

  /* explicações embaralhadas: cada uma só se abre com a resposta certa daquela questão */
  P.explicacoesProva = P.explicacoesProva || {};
  P.registrarExplicacoes = (aid, d) => { P.explicacoesProva[aid] = d; };
  function carregarExp(aid) {
    if (P.explicacoesProva[aid]) return Promise.resolve(P.explicacoesProva[aid]);
    return new Promise(res => { const sc = document.createElement("script"); sc.src = "dados/provas-explicacoes/" + aid + ".js?v=" + (window.vDados ? vDados("dados/provas-explicacoes/" + aid + ".js") : window.PORTAL_VERSAO || "1");  /* ⚡ 16/12: antes ficava sempre ?v=1 */
      sc.onload = () => res(P.explicacoesProva[aid] || {}); sc.onerror = () => res({}); document.head.appendChild(sc); });
  }
  function abrir(aid, qid, certa, cifra) {
    try {
      const b = Uint8Array.from(atob(cifra), c => c.charCodeAt(0));
      let ks = ""; for (let k = 0; ks.length < b.length; k++) ks += P.provaHash(aid, qid + "#" + k, certa);
      const out = b.map((x, i) => x ^ ks.charCodeAt(i));
      const txt = new TextDecoder().decode(out);
      return txt.startsWith("OK|") ? txt.slice(3) : "";
    } catch (e) { return ""; }
  }

  async function tela(mount) {
    const s = P.sess && P.sess.get();
    if (!s || !s.nuvem || s.prof || (s.alunoIds || []).length !== 1) {
      mount(`<section class="tela"><div class="painel"><h1>📒 Meu boletim</h1><p>Entre com o seu código para ver o seu boletim.</p><a class="btn" href="#/">Entrar</a></div></section>`); return; }
    const alunoId = s.alunoIds[0];
    const cat = P.catalogo || {}, pers = (cat.periodos || []).filter(p => p.inicio && p.inicio <= (N().hoje ? N().hoje() : "9999"));
    const atual = P.periodoAtual ? P.periodoAtual() : (pers[pers.length - 1] || {}).id;
    const anos = [...new Set(pers.map(p => String(p.inicio).slice(0, 4)))].sort().reverse();
    let pid = atual;
    /* ✨ 26/12/2026 (folha 5, desenho aprovado): a nota final num anel, no alto, e cada parte num bloco com a sua cor */
    const el = mount(`<section class="tela bol-tela"><div class="tl-hero bol-cab"><div class="bol-topo" id="bol-topo"><div class="bol-tit"><h1>📒 Meu boletim</h1></div></div>
        <div class="bol-sel"><label><span class="so-leitor">Ano</span> <select id="bol-ano">${anos.map(a => `<option ${String((pers.find(p => p.id === pid) || {}).inicio || "").startsWith(a) ? "selected" : ""}>${a}</option>`).join("")}</select></label>
        <label><span class="so-leitor">Bimestre</span> <select id="bol-bim"></select></label></div></div>
      <div id="bol-corpo"><div class="painel">${P.molde ? P.molde("lista", "Carregando o seu boletim…") : "Carregando o seu boletim…"}</div></div>
      <p class="bol-pe"><a class="btn btn-sec" href="#/apostilas">← Voltar</a> <span>Só você vê as suas notas. Dúvida em alguma nota? Fale com o ${esc(cat.professor || "professor")}.</span></p></section>`);
    const topo = el.querySelector("#bol-topo"), porTopo = (cls, anel, txt) => { topo.className = "bol-topo " + cls; topo.innerHTML = `${anel}<div class="bol-tit"><h1>📒 Meu boletim</h1>${txt}</div>`; };
    const anel = (nota, max, cor) => { const f = Math.max(0, Math.min(1, nota / max)); return `<div class="tl-anel" role="img" aria-label="${fmt(nota)} de ${max}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52" class="v" style="stroke:${cor}" stroke-dasharray="${(326.7 * f).toFixed(1)} 400"/></svg><span class="m"><b>${fmt(nota)}</b><i>de ${max}</i></span></div>`; };
    const selAno = el.querySelector("#bol-ano"), selBim = el.querySelector("#bol-bim"), corpo = el.querySelector("#bol-corpo");
    const encherBim = () => { const a = selAno.value, ps = pers.filter(p => String(p.inicio).startsWith(a));
      if (!ps.some(p => p.id === pid)) pid = (ps[ps.length - 1] || {}).id;
      selBim.innerHTML = ps.map(p => `<option value="${esc(p.id)}" ${p.id === pid ? "selected" : ""}>${esc(p.nome || p.id)}</option>`).join(""); };
    selAno.onchange = () => { encherBim(); carregar(); };
    selBim.onchange = () => { pid = selBim.value; carregar(); };
    encherBim();

    async function carregar() {
      porTopo("", "", ""); corpo.innerHTML = `<div class="painel">${P.molde ? P.molde("lista", "Carregando o seu boletim…") : "Carregando o seu boletim…"}</div>`;
      const per = pers.find(p => p.id === pid) || {}, bimNome = per.nome || "bimestre";
      let ap = null, pv = null, bloqueada = false, erro = false;
      try { const x = await db().collection("boletins").doc(alunoId + "_" + pid).get(); ap = x.exists ? x.data() : null; } catch (e) { erro = true; }
      try { const x = await db().collection("boletins").doc(alunoId + "_" + pid + "_prova").get(); pv = x.exists ? x.data() : null; } catch (e) { bloqueada = true; }
      if (erro || (!ap && !pv)) { corpo.innerHTML = `<div class="painel bol-vazio"><p class="bol-ic">📒</p><p><b>O seu boletim do ${esc(bimNome)} ainda está sendo preparado.</b></p><p>Ele aparece aqui depois que o professor fechar as notas. Volte mais tarde!</p></div>`; return; }
      const cfgB = await db().collection("config").doc("boletim_" + s.turma + "_" + pid).get().then(x => x.exists ? x.data() : {}).catch(() => ({}));
      const bloco = (cor, tit, n, max, resto, mais) => `<div class="bol-parte tl-cor ${cor}"><h2>${tit}</h2>${n == null ? "" : `<p class="bol-n">${mais ? "+" : ""}${fmt(n)} <small>de ${max}</small></p><div class="bol-barra"><i style="width:${Math.max(0, Math.min(100, n / parseFloat(String(max).replace(",", ".")) * 100))}%"></i></div>`}${resto}</div>`;
      const recTx = pv && pv.r != null ? `<p>📝 Recuperação: <b>${fmt(pv.r)}</b> de 10${pv.recUsada ? " (valeu esta nota)" : ""}</p>` : "", faltaTx = pv && (pv.faltaProva || []).length ? `<p class="bol-falta">Falta: ${esc(pv.faltaProva.join(" · "))}.</p>` : "";
      const apostila = ap ? bloco("c-az", "📘 Apostila", ap.A, "5,0", `<p>✅ Básico feito em <b>${ap.bas} de ${ap.nAulas || ap.bas}</b> aula${(ap.nAulas || ap.bas) === 1 ? "" : "s"} de missão <small>(vale até 4,0)</small></p>
        ${(ap.faltaApostila || []).length ? `<p class="bol-falta">Faltou: ${esc(ap.faltaApostila.join(" · "))}. Dá para recuperar fazendo o Básico dessas missões.</p>` : ""}`)
        + bloco("c-la", "⭐ Desafio e Turbo", ap.bonus || 0, "1,0", `<p>${ap.bonus > 0 ? "Já somado na 📘 Apostila. " : ""}Cada Desafio e cada Turbo vale +0,25.</p>`, true) : "";
      let provaHtml = "";
      if (pv) {
        const ok = pv.final >= 5, sitT = pv.sit && pv.sit.t ? pv.sit.t : ok ? "Aprovado" : "Abaixo da média";
        porTopo("bol-final " + (ok ? "ok" : "bad"), anel(pv.final, 10, ok ? "#4ade80" : "#fdba74"), `<p><span class="bol-sit">${ok ? "✅" : "⚠️"} ${esc(sitT)} · a média é 5,0</span></p><p>Nota final do ${esc(bimNome)} = ${pv.tarefas ? "📘 Apostila × 2 (neste bimestre não teve prova)" : `📘 Apostila${ap ? " " + fmt(ap.A) : ""} + ${pv.av ? "📝 Aula avaliativa" : "📝 Prova"} ${fmt(pv.B)}`}${pv.recUsada ? " · valeu a nota da 📝 recuperação, que foi maior" : ""}</p>`);
        // 📝 AULA AVALIATIVA (30/11/2026): no lugar da prova, com a explicação de como a nota foi calculada
        const fmt1 = n => (Math.round(n * 10) / 10).toFixed(1).replace(".", ",");
        if (pv.tarefas) provaHtml = bloco("c-rx", "📘 Só tarefas", null, "", `<p>Neste bimestre não teve prova: a nota é a da 📘 Apostila, dobrada.</p>${recTx}`);
        else if (pv.av) provaHtml = bloco("c-rx", "📝 Aula avaliativa <small>(no lugar da prova)</small>", pv.B, "5,0", `<p>${esc(pv.av.titulo || "")}${pv.av.dia ? ` · ${esc(dataBR(pv.av.dia))}` : ""}${pv.av.casa ? " · feita em casa" : ""}</p>
          <table class="bol-av">${(pv.av.partes || []).map(x => `<tr><td>${esc(x.rot)} (${x.pct}%)</td><td><b>${fmt1(x.val)}</b> de ${fmt1(x.max)}</td></tr>`).join("")}<tr><td><b>Nota de 0 a 10</b></td><td><b>${fmt1(pv.av.n10)}</b></td></tr><tr><td>Acertou de primeira</td><td>${pv.av.primeira} de ${pv.av.total}</td></tr></table>
          <details class="bol-como"><summary>💡 Como foi calculada</summary><p>Cada atividade certa de primeira vale 100%; cada tentativa errada antes de acertar tira um pouco (até ficar em 25%); atividade não feita vale 0. No boletim vale a metade da nota de 0 a 10.</p></details>${recTx}${faltaTx}`);
        else provaHtml = bloco("c-rx", "📝 Prova", pv.B, "5,0", `${pv.acertos != null ? `<p>Você acertou <b>${pv.acertos} de ${pv.nq || 10}</b> questões.</p>` : pv.provaManual ? `<p>Prova feita em papel.</p>` : ""}${recTx}${faltaTx}`);
      } else if (ap && ap.provaEm) {
        const lib = new Date(ap.provaEm + "T12:00:00"); lib.setDate(lib.getDate() + 1);
        const quando = `${DSEM[lib.getDay()]} (${String(lib.getDate()).padStart(2, "0")}/${String(lib.getMonth() + 1).padStart(2, "0")})`;
        provaHtml = `<div class="bol-espera"><p class="bol-ic">📒⏳</p><p><b>${cfgB.segurar ? "A nota da sua prova aparece aqui quando o professor liberar." : bloqueada || ap.provaEm <= N().hoje() ? `A nota da sua prova aparece aqui a partir de ${quando}.` : `A sua prova é no dia ${dataBR(ap.provaEm)}. A nota aparece aqui no dia seguinte.`}</b></p>
          <p>Enquanto isso, a parte da 📘 Apostila já está aqui.</p></div>`;
      }
      corpo.innerHTML = `<div class="bol-duas">${apostila}${provaHtml}</div><div id="bol-cor"></div>`; if (!pv) porTopo("", "", `<p>${esc(bimNome)}: a nota final aparece aqui quando sair a nota da prova.</p>`);
      if (pv && pv.aid && pv.acertos != null) correcao(pv.aid, el.querySelector("#bol-cor"));
    }
    async function correcao(aid, alvo) {
      alvo.innerHTML = `<div class="painel">${P.molde ? P.molde("lista", "Carregando a correção…") : "Carregando a correção…"}</div>`;
      let d = null; try { const x = await db().collection("provas").doc(alunoId + "_" + aid + "_1").get(); d = x.exists ? x.data() : null; } catch (e) {}
      if (!d) { alvo.innerHTML = ""; return; }
      await (P.prova && P.prova.carregar ? P.prova.carregar(aid).catch(() => null) : null);
      const Pv = (P.provas || {})[aid]; if (!Pv) { alvo.innerHTML = ""; return; }
      const exps = await carregarExp(aid);
      const qs = (d.qs || Object.keys(d.respostas || {})).map(id => Pv.questoes.find(q => q.id === id)).filter(Boolean);
      const itens = qs.map((q, i) => {
        const certa = q.opcoes.find(o => P.provaHash(aid, q.id, o) === q.h), marcou = (d.respostas || {})[q.id];
        const acertou = marcou != null && P.provaHash(aid, q.id, marcou) === q.h, exp = certa && exps[q.id] ? abrir(aid, q.id, certa, exps[q.id]) : "";
        return `<div class="bol-q ${acertou ? "bol-ok" : "bol-x"}"><span class="bol-num" aria-hidden="true">${i + 1}</span><p><span class="so-leitor">Questão ${i + 1}: ${acertou ? "certa" : "errada"}.</span> ${acertou ? "✅" : "❌"} ${q.tipo === "vf" ? "<i>Verdadeiro ou falso:</i> " : ""}${esc(q.p)}</p>
          <p>Você marcou: <b>${marcou == null ? "(em branco)" : esc(marcou)}</b>${acertou ? " ✔" : ` · Resposta certa: <b>${esc(certa || "?")}</b>`}</p>
          ${exp ? `<p class="bol-exp">💡 ${esc(exp)}</p>` : ""}</div>`;
      }).join("");
      alvo.innerHTML = `<div class="painel bol-cor"><h2>🧾 Correção comentada da prova</h2><p class="ajuda">Cada questão: o que você marcou, a resposta certa e o porquê.</p>${itens}</div>`;
    }
    await carregar();
  }
  P.boletim = { tela, explicacoes: carregarExp, abrir };
})();
