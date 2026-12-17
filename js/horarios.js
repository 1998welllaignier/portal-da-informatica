/* ============================================================
   🗓️ HORÁRIOS DAS TURMAS COM DATA DE INÍCIO (17/12/2026, desenho aprovado pelo professor)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   Antes os horários ficavam só no código (dados/catalogo.js, turma.aula = { dia, ini }, toda aula com 1h15).
   Agora o professor muda tudo no painel (⚙️ Configurar › 🗓️ Horários) e escolhe a data em que o horário novo começa a valer.
   Antes da data, continua valendo o horário de antes (o Diário e as notas de 2026 não mudam).

   Um documento só, que todos leem (aluno e painel; a regra config/{doc} já deixa ler e só o professor grava):
     config/horarios = {
       versoes: [ { desde: "AAAA-MM-DD", dias: [1..5], em, turmas: { "<id>": { dia, ini: "HH:MM", fim: "HH:MM" } } } ],
       anterior: { versoes: [...] , em }   ← o que havia antes do último 💾 (para o ⭐ Voltar ao horário de antes)
     }
   Cada versão traz TODAS as turmas com aula a partir da data:
     - turma do catálogo que não está na versão = 🗑️ tirada a partir da data (alunos, notas e Diário ficam guardados);
     - turma da versão que não existe no catálogo = 🆕 turma nova (série = 1º caractere do id; nome "6º E").
   Ficam fora do editor (sempre com o horário do catálogo): a 🧪 turma de teste, os 🎒 Agregados e as turmas arquivadas.

   Consulta (síncrona, com o documento guardado também neste computador):
     P.horarios.naData(id, dia)        → { dia, ini, fim } da aula da turma naquele dia (ou null: sem horário)
     P.horarios.turmaNaData(t, dia)    → a turma "como ela é naquele dia" (sem aula no dia → aula.dia = -1, como o 📆 Remarcar)
     P.horarios.dur(t)                 → minutos da aula da turma (fim − começo; sem fim, a duração padrão do catálogo)
   O catálogo (P.catalogo) é ajustado sozinho para o horário de HOJE (aplicar), então quem lê turma.aula "agora" já
   recebe o horário certo. Quem olha um dia do passado ou do futuro (Diário, Panorama, Remarcar, relatório) usa naData.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const CHAVE = "portal:horarios";
  const iso = x => { const d = x instanceof Date ? x : new Date(typeof x === "number" ? x : String(x).length === 10 ? x + "T12:00:00" : x);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const min = h => { const [a, b] = String(h).split(":").map(Number); return a * 60 + (b || 0); };
  const hm = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const cat = () => P.catalogo || { series: [] };
  const durPadrao = () => cat().duracaoAula || 75;
  const db = () => P.nuvem && P.nuvem.pronto && P.nuvem.db ? P.nuvem.db() : null;

  // a foto do catálogo como veio do código (o "horário de antes" de tudo), tirada uma vez
  let BASE = null;
  function base() {
    if (BASE) return BASE;
    if (!P.catalogo || !P.catalogo.series) return { turmas: {}, fora: {} };
    BASE = { turmas: {}, fora: {}, serieDe: {} };
    P.catalogo.series.forEach(s => (s.turmas || []).forEach(t => {
      if (t.horarioNovo) return;   // turma criada pelo editor: não é do código
      const editavel = !t.teste && !t.livre && !t.arquivada && !s.agregados;
      (editavel ? BASE.turmas : BASE.fora)[t.id] = t.aula ? { dia: t.aula.dia, ini: t.aula.ini } : null;
      BASE.serieDe[t.id] = s.id;
    }));
    return BASE;
  }
  let doc = { versoes: [] }, lido = false, falhas = 0;
  try { const c = JSON.parse(localStorage.getItem(CHAVE) || "null"); if (c && Array.isArray(c.versoes)) doc = c; } catch (e) {}
  const versoes = () => (doc.versoes || []).filter(v => v && v.desde && v.turmas).slice().sort((a, b) => a.desde < b.desde ? -1 : 1);

  const H = P.horarios = {
    iso, min, hm,
    doc: () => doc,
    versoes,
    /* as turmas que o editor mostra (sem teste, Agregados e arquivadas) no horário que vale a partir de "dia" */
    editaveis(dia) { const b = base(), v = H.versaoEm(dia || iso(Date.now()));
      return v ? Object.assign({}, v.turmas) : Object.fromEntries(Object.entries(b.turmas).filter(([, a]) => a && a.ini).map(([id, a]) => [id, { dia: a.dia, ini: a.ini, fim: hm(min(a.ini) + durPadrao()) }])); },
    versaoEm(dia) { const d = iso(dia); return versoes().filter(v => v.desde <= d).pop() || null; },
    /* a próxima versão que ainda vai começar (ou null) */
    futura() { const d = iso(Date.now()); return versoes().find(v => v.desde > d) || null; },
    ehEditavel(id) { const b = base(); return id in b.turmas || versoes().some(v => id in v.turmas); },
    naData(id, dia) {
      const b = base(), d = iso(dia == null ? Date.now() : dia);
      if (id in b.fora) { const a = b.fora[id]; return a ? Object.assign({}, a) : null; }
      const v = versoes().filter(x => x.desde <= d).pop();
      if (v) { const a = v.turmas[id]; return a ? { dia: a.dia, ini: a.ini, fim: a.fim } : null; }
      const a = b.turmas[id]; return a ? Object.assign({}, a) : null;   // antes de qualquer versão: o horário do código
    },
    turmaNaData(t, dia) {
      if (!t || !H.ehEditavel(t.id)) return t;
      const a = H.naData(t.id, dia);
      if (a) return Object.assign({}, t, { aula: a });
      if (t.aula && t.aula.ini) return Object.assign({}, t, { aula: Object.assign({}, t.aula, { dia: -1 }), semAulaNaData: true });
      return Object.assign({}, t, { aula: null, semAulaNaData: true });
    },
    dur(t) { const a = t && t.aula; if (a && a.ini && a.fim) { const m = min(a.fim) - min(a.ini); if (m > 0) return m; } return durPadrao(); },
    durMs(t) { return H.dur(t) * 60000; },
    /* ajusta o catálogo para o horário de hoje: aula de cada turma, 🆕 turmas novas e 🗑️ tiradas */
    aplicar() {
      if (!P.catalogo || !P.catalogo.series) return;
      const b = base(), hoje = iso(Date.now()), vs = versoes();
      const novas = new Set(); vs.forEach(v => Object.keys(v.turmas).forEach(id => { if (!(id in b.turmas) && !(id in b.fora)) novas.add(id); }));
      // 🆕 turma nova: entra no catálogo já ao salvar (para o 📥 Importar alunos), com aula só a partir da data
      P.catalogo.series.forEach(s => { s.turmas = (s.turmas || []).filter(t => !t.horarioNovo || novas.has(t.id)); });
      novas.forEach(id => { const s = P.catalogo.series.find(x => x.id === id[0] && !x.agregados); if (!s || s.turmas.some(t => t.id === id)) return;
        s.turmas.push({ id, nome: `${id[0]}º ${id.slice(1)}`, horarioNovo: true }); s.turmas.sort((x, y) => x.teste - y.teste || String(x.id).localeCompare(String(y.id))); });
      P.catalogo.series.forEach(s => (s.turmas || []).forEach(t => {
        if (t.id in b.fora) return;
        const a = H.naData(t.id, hoje);
        if (a) { t.aula = a; delete t.semHorario; delete t.tirada; }
        else { t.aula = null; t.semHorario = true; if (t.id in b.turmas) t.tirada = true; else delete t.tirada; }
      }));
    },
    usar(novo) { doc = novo && Array.isArray(novo.versoes) ? novo : { versoes: [] };
      try { localStorage.setItem(CHAVE, JSON.stringify(doc)); } catch (e) {}
      H.aplicar(); },
    /* lê o documento; sem rede (ou a nuvem ainda abrindo), fica o guardado neste computador e tenta de novo daqui a pouco */
    async carregar() { const b = db(); if (!b) return doc;
      try { const x = P.nuvem.app && P.nuvem.app(0); if (x && x.pronto) await x.pronto;
        const sn = await b.collection("config").doc("horarios").get(); H.usar(sn.exists ? sn.data() : { versoes: [] }); lido = true; }
      catch (e) { if (falhas++ < 20) setTimeout(() => H.carregar(), 3000); }
      return doc; },
    lido: () => lido,
    /* 💾 grava a versão nova (vale a partir de "desde"); as versões que começavam na mesma data ou depois são trocadas por ela */
    async salvar(desde, turmas, dias) {
      const b = db(); if (!b) throw new Error("sem conexão com a nuvem");
      const atual = await b.collection("config").doc("horarios").get().then(s => s.exists ? s.data() : { versoes: [] }).catch(() => doc);
      const vs = (atual.versoes || []).filter(v => v.desde < desde);
      vs.push({ desde, dias: (dias || [1, 2, 3, 4, 5]).slice().sort(), turmas, em: Date.now() });
      const novo = { versoes: vs, anterior: { versoes: atual.versoes || [], em: Date.now() } };
      await b.collection("config").doc("horarios").set(novo);
      H.usar(novo); return novo;
    },
    /* ⭐ volta ao que havia antes do último 💾 */
    async voltar() {
      const b = db(); if (!b) throw new Error("sem conexão com a nuvem");
      const atual = await b.collection("config").doc("horarios").get().then(s => s.exists ? s.data() : { versoes: [] });
      const novo = { versoes: (atual.anterior && atual.anterior.versoes) || [], anterior: { versoes: atual.versoes || [], em: Date.now() } };
      await b.collection("config").doc("horarios").set(novo);
      H.usar(novo); return novo;
    },
    /* problemas de um horário (para as linhas vermelhas e a pergunta antes de salvar) */
    problemas(turmas, dias) {
      const xs = Object.entries(turmas).map(([id, a]) => ({ id, ...a })), out = {};
      const marca = (id, txt) => { (out[id] = out[id] || []).push(txt); };
      xs.forEach(t => {
        if (!t.ini || !t.fim) marca(t.id, "sem hora");
        else if (min(t.fim) <= min(t.ini)) marca(t.id, "o fim vem antes do começo");
        if (dias && !dias.includes(t.dia)) marca(t.id, "ficou num dia sem aula");
        xs.forEach(o => { if (o.id !== t.id && o.dia === t.dia && o.ini && o.fim && t.ini && t.fim && min(o.ini) < min(t.fim) && min(t.ini) < min(o.fim)) marca(t.id, "bate com o " + o.id[0] + "º " + o.id.slice(1)); });
      });
      return out;
    },
    _usar(novo) { H.usar(novo); }   // testes
  };
  H.aplicar();
  // os computadores dos alunos pegam o horário novo sozinhos: lê ao abrir e de novo a cada 10 minutos (e na virada do dia)
  let tent = 0; const tentar = () => { if (db()) H.carregar(); else if (tent++ < 40) setTimeout(tentar, 500); };
  setTimeout(tentar, 200);
  let diaVisto = iso(Date.now());
  setInterval(() => { const d = iso(Date.now()); if (d !== diaVisto) { diaVisto = d; H.aplicar(); } H.carregar(); }, 10 * 60000);
})();
