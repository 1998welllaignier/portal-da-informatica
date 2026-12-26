/* ============================================================
   🛟 GUARDADO OU NÃO? (26/12/2026, varredura "não perder nada"; desenho aprovado pelo professor) — só no PAINEL
   1) Sinal no quadro 📊 (canto direito): ✅ Tudo guardado · ⏳ Guardando… · ⚠️ Sem internet: N coisas esperando, não feche.
      Sem internet, o Firebase não dá erro: a gravação fica esperando na memória e se perde se a aba fechar. Por isso o aviso ao fechar.
   2) Lista que não veio do servidor: sem internet, a leitura de uma lista volta VAZIA, sem erro (metadata.fromCache). Aqui ela vira erro
      ("sem-servidor"), e o painel mostra 📡 Sem resposta do servidor, em vez de uma turma vazia.
   3) P.guarda.motivo(): "net" (sem internet), "cota" (o limite grátis do dia acabou; volta de madrugada) ou "ok".
   Acompanha por cima da biblioteca (DocumentReference.set/update/delete, WriteBatch.commit e Query.get), então vale para o painel inteiro.
   Teste: ferramentas/aula-simulada/roteiro-nao-perder.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const F = typeof firebase !== "undefined" && firebase.firestore; if (!F) { P.guarda = { ligar() {}, limpar: v => v, cru: d => d.data(), por() {}, motivo: async () => "net", semServidor: () => false }; return; }
  // sinais automáticos do próprio painel (não são trabalho do professor)
  const AUTO = /^config\/(vivo_|placar|podio|palco|sala_|musica)|_sessao$|^prof\/(avisosLidos|copia|foto)/;
  const esperando = new Map(); let ligado = false, chip = null, erro = 0, desde = 0, prazo = 0;
  const soma = (k, d) => { const n = (esperando.get(k) || 0) + d; if (n > 0) esperando.set(k, n); else esperando.delete(k); if (!esperando.size) desde = 0; else if (!desde) desde = Date.now(); pintar(); };
  const acompanhar = (k, p) => { if (!ligado || AUTO.test(k)) return p; soma(k, 1); Promise.resolve(p).then(() => soma(k, -1), () => { erro = Date.now(); soma(k, -1); }); return p; };
  const estado = () => { const n = esperando.size, fora = navigator.onLine === false; if (n && (fora || Date.now() - desde > 6000)) return "fora"; if (n) return Date.now() - desde > 500 ? "indo" : "ok"; if (fora) return "net"; return Date.now() - erro < 20000 ? "erro" : "ok"; };
  function pintar() {
    if (!chip) return; const e = estado(), n = esperando.size, coisas = n === 1 ? "1 coisa esperando" : n + " coisas esperando";
    const tx = { ok: "✅ Tudo guardado", indo: "⏳ Guardando…", fora: `⚠️ Sem internet: ${coisas}, não feche`, net: "⚠️ Sem internet", erro: "❌ Não foi guardado: faça de novo" }[e];
    if (chip._tx !== tx) { chip._tx = tx; chip.className = "pp-guarda g-" + e; if (e === "ok") chip.innerHTML = '✅<span class="g-longo"> Tudo guardado</span>'; else chip.textContent = tx; chip.title = tx; }   // na faixa fina (Diário): só o ✅
    clearTimeout(prazo); if (n || e !== "ok") prazo = setTimeout(pintar, 700);
  }
  /* 🧼 26/12/2026 (varredura A74): o que o ALUNO grava no computador dele chega aqui como veio. Alguém com más intenções poderia pôr um comando no lugar
     de um número, e ele rodaria na tela do professor. Por isso, no painel, todo texto vindo dessas gavetas passa por aqui: "<" vira "‹" e, se
     houver jeito de comando, as aspas também mudam (só na tela; nada é regravado). Teste: roteiro-dados-limpos.js */
  const GAVETA_ALUNO = /^(progresso|provas|sessoes|exp_)/;
  const COMANDO = /\bon[a-z]+\s*=|javascript\s*:/i;   // só nesse caso as aspas são trocadas: os jogos mandam listas em texto ('r["…"]') que precisam delas
  const textoLimpo = s => { if (!/<|\\u00/.test(s) && !COMANDO.test(s)) return s;
    if (/^\s*[[{]/.test(s)) { try { return JSON.stringify(limpar(JSON.parse(s))); } catch (e) {} }
    s = s.replace(/<|\\u003c/gi, "‹"); return COMANDO.test(s) || /\\u00/.test(s) ? s.replace(/"/g, "”").replace(/'/g, "’") : s; };
  function limpar(v) {
    if (typeof v === "string") return textoLimpo(v); if (Array.isArray(v)) return v.map(limpar);
    if (!v || typeof v !== "object" || (Object.getPrototypeOf(v) !== Object.prototype && Object.getPrototypeOf(v) !== null)) return v;   // data/hora do Firebase passa como está
    const r = {}; Object.keys(v).forEach(k => { r[textoLimpo(k)] = limpar(v[k]); }); return r;
  }
  let dataCrua = null;
  function ligarLimpeza() { ["DocumentSnapshot", "QueryDocumentSnapshot"].forEach(C => { const pr = F[C] && F[C].prototype; if (!pr || !Object.prototype.hasOwnProperty.call(pr, "data") || pr.data._limpo) return; const o = pr.data; if (C === "DocumentSnapshot") dataCrua = o;
    pr.data = function () { const d = o.apply(this, arguments); return d && this.ref && GAVETA_ALUNO.test(this.ref.path) ? limpar(d) : d; }; pr.data._limpo = true; }); }
  const embrulha = (C, m, caminho) => { const pr = F[C] && F[C].prototype, o = pr && pr[m]; if (!o || o._guarda) return; pr[m] = function () { return acompanhar(caminho(this), o.apply(this, arguments)); }; pr[m]._guarda = true; };
  let lote = 0;
  function ligar() {   // chamado quando o painel abre com a conta do professor
    if (ligado) return; ligado = true; ligarLimpeza();
    ["set", "update", "delete"].forEach(m => embrulha("DocumentReference", m, d => d.path || "?")); embrulha("WriteBatch", "commit", () => "lote-" + (++lote));
    const q = F.Query && F.Query.prototype, g = q && q.get;
    if (g && !g._guarda) { q.get = function () { return Promise.resolve(g.apply(this, arguments)).then(s => { if (ligado && s && s.metadata && s.metadata.fromCache && !s.docs.length) throw Object.assign(new Error("Sem resposta do servidor"), { code: "sem-servidor" }); return s; }); }; q.get._guarda = true; }
    addEventListener("online", pintar); addEventListener("offline", pintar);
    addEventListener("beforeunload", ev => { if (esperando.size && Date.now() - desde > 300) { ev.preventDefault(); ev.returnValue = ""; } });
  }
  function por(caixa) {   // o sinal mora no cabeçalho do quadro 📊 (que é redesenhado; o sinal volta para lá)
    const cab = caixa && (caixa.querySelector(".pp-st-cab") || caixa); if (!cab) return;
    if (!chip) { chip = document.createElement("span"); chip.className = "pp-guarda g-ok"; chip.setAttribute("role", "status"); chip.textContent = "✅ Tudo guardado"; }
    if (chip.parentNode !== cab) { const b = cab.querySelector(".pp-st-bts"); if (b) cab.insertBefore(chip, b); else cab.appendChild(chip); } pintar();
  }
  const semServidor = e => !!e && (e.code === "sem-servidor" || e.code === "unavailable" || e.code === "resource-exhausted" || /client is offline|Quota exceeded/i.test(e.message || ""));
  /* a biblioteca trata "sem internet" e "acabou a cota" do mesmo jeito; uma pergunta direta ao servidor (config/geral, que é aberto) separa os dois */
  async function motivo() {
    if (navigator.onLine === false) return "net";
    try { const o = firebase.app().options; if (!o || !o.projectId) return "net"; const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${o.projectId}/databases/(default)/documents/config/geral?key=${o.apiKey}`, { signal: c.signal, cache: "no-store" }); clearTimeout(t); return r.status === 429 ? "cota" : "ok"; } catch (e) { return "net"; }
  }
  P.guarda = { ligar, limpar, cru: d => dataCrua ? dataCrua.call(d) : d.data(), por, motivo, semServidor, esperando: () => esperando.size };
})();
