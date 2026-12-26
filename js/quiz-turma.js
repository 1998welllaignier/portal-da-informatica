/* ============================================================
   ❓ QUIZ COM O ASSUNTO DA TURMA (26/12/2026, lista curta da varredura aprovada pelo professor)
   O ❓ Quiz da dupla, o 🧠 Quiz da turma e o 👾 Chefão da turma usavam as mesmas 30 perguntas para todas as séries, o ano inteiro.
   Agora o painel (que faz o papel de servidor) sorteia "O que significa…?" com as palavras das missões que a turma já estudou
   (até a missão de hoje) e só completa com as 30 gerais quando faltar. A 🎲 sala de convidados e os 🎒 Agregados continuam nas gerais.
   É brincadeira: não vale nota, e nada sai do banco da prova.
   Só o painel carrega este arquivo. A pergunta vai pronta para a tela do aluno: { p, o: [certa, errada, errada, errada], e: explicação }.
   Teste: ferramentas/aula-simulada/roteiro-lista-curta.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, B = {}, usadas = {};
  const mist = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\(.*?\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  const parecidos = (a, b) => a === b || (" " + a + " ").includes(" " + b + " ") || (" " + b + " ").includes(" " + a + " ");
  // as palavras das missões estudadas viram perguntas; as erradas são o significado de OUTRAS palavras da mesma apostila, de tamanho parecido
  function montar(C, mids) {
    const st = P.util.semTags, esc = P.util.esc, vistos = new Set(), T = [];
    C.missoes.filter(m => /^m\d+$/.test(m.id)).forEach(m => (m.termos || []).forEach(t => { if (!t.termo || !t.def) return; const nome = st(t.termo).trim(), d = P.espiral.defCurta(t), k = nz(nome);
      if (!k || vistos.has(k) || d.length < 8 || d.length > 130) return; vistos.add(k); T.push({ nome, k, d, mid: m.id }); }));
    return T.filter(t => mids.includes(t.mid)).map(t => { const ds = " " + nz(t.d) + " ";
      if (ds.includes(" " + t.k + " ")) return null;   // a própria palavra na explicação entregaria a resposta
      const errs = T.filter(x => x !== t && !parecidos(x.k, t.k) && nz(x.d) !== ds.trim() && !(" " + nz(x.d) + " ").includes(" " + t.k + " ")).sort((a, b) => Math.abs(a.d.length - t.d.length) - Math.abs(b.d.length - t.d.length)).slice(0, 9);
      return errs.length < 3 ? null : { p: `O que significa <b>${esc(t.nome)}</b>?`, certa: esc(t.d), errs: errs.map(x => esc(x.d)), e: `<b>${esc(t.nome)}</b>: ${esc(t.d)}.` }; }).filter(Boolean);
  }
  /* chamado pelo "carteiro" (js/juntos.js) quando a sala abre e, no máximo a cada 3 minutos, durante o uso */
  async function preparar(tid) {
    const b = B[tid] = B[tid] || { em: 0, L: [] }; if (Date.now() - b.em < 180000) return; b.em = Date.now();
    try { const s = P.catalogo.series.find(x => x.turmas.some(t => t.id === tid)), t = s && s.turmas.find(x => x.id === tid); if (!t || t.livre) return;
      const h = await P.nuvem.db().collection("config").doc("hoje_" + tid).get().then(x => x.exists ? x.data() : {}), eh = h.dia === P.nuvem.hoje(), daSerie = P.catalogo.apostilas.filter(a => a.serie === s.id && !a.trilha && !a.oculta);
      const ap = (eh && daSerie.find(a => a.id === h.aid)) || daSerie.find(a => P.doPeriodo(a)); if (!ap) return;
      await P.carregarApostila(ap.id); const C = P.conteudo[ap.id], ms = C.missoes.filter(m => /^m\d+$/.test(m.id)).map(m => m.id), i = eh ? ms.indexOf(h.mid) : -1;
      b.L = montar(C, i >= 0 ? ms.slice(0, i + 1) : eh && h.mid === "rv" ? ms : ms.slice(0, 1)); b.aid = ap.id;
    } catch (e) { b.em = 0; console.warn("quiz da turma", e); }
  }
  // n perguntas: primeiro as da turma (as que ainda não caíram neste computador), depois as gerais
  function sortear(n, tid) {
    const u = usadas[tid] = usadas[tid] || new Set(), L = (B[tid] || {}).L || [], novas = mist(L.filter(q => !u.has(q.p))), velhas = mist(L.filter(q => u.has(q.p)));
    const da = novas.concat(velhas).slice(0, n); da.forEach(q => u.add(q.p)); if (L.every(q => u.has(q.p))) u.clear();
    const r = da.map(q => ({ p: q.p, o: [q.certa].concat(mist(q.errs).slice(0, 3)), e: q.e }));
    return mist(r.concat(mist(P.mesasCoop.QUIZ).slice(0, n - r.length).map(q => ({ p: q[0], o: q[1], e: q[2] }))));
  }
  P.quizTurma = { preparar, sortear, montar, _b: B };
})();
