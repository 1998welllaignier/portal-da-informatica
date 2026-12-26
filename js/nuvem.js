/* ============================================================
   NUVEM — login dos alunos por código e registro automático
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   Usa o Firebase (plano gratuito). Os nomes e os códigos dos
   alunos NÃO ficam neste repositório: ficam só no banco de dados,
   protegido pelas regras de segurança (veja docs/firestore.rules).
   Sem internet, o portal continua funcionando no modo antigo
   (nome digitado, progresso só no navegador).
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};

  const CONFIG = {
    apiKey: "AIzaSyCc3PtZ_gnHJgzwHR55xD3VcnCImTYvtBk",
    authDomain: "portal-da-informatica.firebaseapp.com",
    projectId: "portal-da-informatica",
    storageBucket: "portal-da-informatica.firebasestorage.app",
    messagingSenderId: "826782703812",
    appId: "1:826782703812:web:d97d4da2a86970fc1ce991"
  };
  const EMAIL_PROFESSOR = "professorwelingtonlaignier@gmail.com";

  const N = P.nuvem = { pronto: false, erro: null, EMAIL_PROFESSOR };
  if (typeof firebase === "undefined" || !firebase.initializeApp) { N.erro = "sem-sdk"; return; }

  /* Um "app" por aluno: o aluno 1 usa o app principal; o colega da dupla usa o app "dupla".
     Cada um tem a sua entrada anônima, a sua sessão e grava só o próprio progresso. */
  const apps = [];
  const MANTER = "pp-manter-conectado";
  function manter() { try { return localStorage.getItem(MANTER) === "1"; } catch (e) { return false; } }
  function app(i) {
    if (apps[i]) return apps[i];
    const a = i === 0 ? firebase.initializeApp(CONFIG) : firebase.initializeApp(CONFIG, "dupla" + i);
    const auth = a.auth();
    // a entrada vale só enquanto a aba estiver aberta (computadores compartilhados). Exceção (28/11/2026): no computador
    // em que o professor marcou "💻 Manter conectado" no login do painel, o app principal guarda a entrada até ele clicar em Sair.
    const pronto = auth.setPersistence(i === 0 && manter() ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION).catch(() => null);
    apps[i] = { a, auth, db: a.firestore(), pronto };
    return apps[i];
  }
  try { app(0); N.pronto = true; } catch (e) { N.erro = e.message; return; }
  N.app = app;
  N.db = () => app(0).db;
  N.auth = () => app(0).auth;
  N.FV = firebase.firestore.FieldValue;
  /* 💻 Manter o professor conectado neste computador (escolha guardada no próprio computador) */
  N.manterConectado = manter;
  N.definirManter = async function (on) {
    try { if (on) localStorage.setItem(MANTER, "1"); else localStorage.removeItem(MANTER); } catch (e) {}
    await app(0).auth.setPersistence(on ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION).catch(() => null);
  };

  /* 🕐 23/12/2026: o “dia” vem da hora certa (P.relogio, medida com o servidor), não só do Windows: num PC com a data errada
     (bateria do relógio fraca), o aluno ficava “aguardando o professor iniciar” a aula toda e aparecia como faltou. */
  const hoje = () => { const d = new Date(P.relogio && P.relogio.agora ? P.relogio.agora() : Date.now()); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  N.hoje = hoje;
  const restaurados = {}, enviados = {};
  const limpo = o => JSON.parse(JSON.stringify(o == null ? null : o));
  const esperarAuth = auth => new Promise(ok => { const u = auth.onAuthStateChanged(x => { u(); ok(x); }); });

  async function anonimo(i) {
    const x = app(i); await x.pronto;
    const atual = await esperarAuth(x.auth);
    if (atual && atual.isAnonymous) return atual;
    if (atual) await x.auth.signOut();
    const r = await x.auth.signInAnonymously();
    return r.user;
  }

  /* 1) Confere o código: devolve { acessoId, alunoId, nome } ou null */
  N.conferirCodigo = async function (i, turmaId, codigo) {
    await anonimo(i);
    const id = turmaId + "_" + codigo;
    const snap = await app(i).db.collection("acessos").doc(id).get();
    if (snap.exists) {
      const d = snap.data();
      if (!d.ativo || d.turma !== turmaId) return null;
      return { acessoId: id, alunoId: d.alunoId, nome: d.nome || "", trilha: !!d.trilha, turma: turmaId, serie: d.serie || "" };   // 🎒 serie: só nos Agregados (26/11/2026)
    }
    // 🏫 18/11/2026: o aluno escolheu a turma onde ASSISTE à aula, mas o código é da turma dele. Procura o código nas outras
    //    turmas da mesma série e aceita se o professor marcou que ele frequenta esta turma (config/liberar_<turma dele>.outra)
    const tt = P.turma && P.turma(turmaId); if (!tt) return null;
    const serie = (P.catalogo.series || []).find(x => x.turmas.some(y => y.id === turmaId)); if (!serie) return null;
    for (const y of serie.turmas) {
      if (y.id === turmaId) continue;
      const sn = await app(i).db.collection("acessos").doc(y.id + "_" + codigo).get().catch(() => null);
      if (!sn || !sn.exists) continue;
      const d = sn.data(); if (!d.ativo || d.turma !== y.id) continue;
      // 🔒 26/12/2026: a marca "assiste em outra turma" só abre para quem já entrou; como o código é válido, a sessão é gravada antes de perguntar (e sai se não valer)
      const sRef = app(i).db.collection("sessoes").doc(app(i).auth.currentUser.uid);
      const jaTem = await sRef.get().then(x => x.exists).catch(() => false);   // quem já está dentro (troca de turma no meio da aula) não perde a sessão
      if (!jaTem) await sRef.set({ acessoId: y.id + "_" + codigo, alunoId: d.alunoId, turma: y.id, criadoEm: N.FV.serverTimestamp() }).catch(() => {});
      const lb = await app(i).db.collection("config").doc("liberar_" + y.id).get().catch(() => null), vale = !!(lb && lb.exists && ((lb.data().outra || {})[d.alunoId]) === turmaId);
      if (!vale && !jaTem) await sRef.delete().catch(() => {});
      if (vale) return { acessoId: y.id + "_" + codigo, alunoId: d.alunoId, nome: d.nome || "", trilha: !!d.trilha, turma: y.id, assiste: turmaId };
    }
    return null;
  };

  /* 2) O aluno confirmou "Sou eu": grava a sessão e a entrada do dia */
  N.confirmar = async function (i, info, turmaId) {
    const x = app(i);
    const u = await anonimo(i);
    await x.db.collection("sessoes").doc(u.uid).set({ acessoId: info.acessoId, alunoId: info.alunoId, turma: turmaId, criadoEm: N.FV.serverTimestamp() });
    await registrarEntrada(i, info.alunoId, turmaId);
  };
  async function registrarEntrada(i, alunoId, turmaId) {
    const ref = app(i).db.collection("progresso").doc(alunoId + "_entrada");
    const dia = hoje();
    // dias[dia] = última entrada do dia; entradas[dia] = todas as entradas do dia (📄 relatório do aluno, 18/11/2026)
    const ag = Date.now();
    await ref.set({ alunoId, turma: turmaId, tipo: "entrada", dias: { [dia]: ag }, entradas: { [dia]: { [String(ag)]: true } }, atualizado: N.FV.serverTimestamp() }, { merge: true });
  }

  /* 🔐 UM COMPUTADOR POR VEZ (20/11/2026, pedido do professor): o mesmo código não pode ficar aberto em dois computadores
     ao mesmo tempo (evita o "espertinho" que entra com o código do colega para errar as questões por ele).
     progresso/<aluno>_sessao = { uid (navegador dono), ping (hora do servidor, renovada a cada 60 s), pc, tentativas }.
     Quem entra primeiro fica; outro computador só entra se o primeiro ficar 2,5 min sem sinal (aba fechada, PC desligado)
     ou se o professor liberar no painel (config/liberar_<turma>.sessaoLivre[aluno]). Tudo pela hora do servidor. */
  const ms = v => v == null ? 0 : typeof v === "number" ? v : v.toMillis ? v.toMillis() : (v.seconds || 0) * 1000;
  const VIVO = 150000;
  // 💻 número do computador da sala (20/11/2026): o atalho da área de trabalho de cada PC abre o portal com ?pc=N
  //    (ex.: …/?pc=6) e o número fica guardado neste navegador; sem número, vale um código aleatório de 4 letras.
  //    Também vale digitar uma vez …/#/pc/6 (o "#" passa por qualquer redirecionamento do endereço curto professorwell.com.br).
  try { const q = new URLSearchParams(location.search).get("pc"); if (q && /^\d{1,2}$/.test(q)) localStorage.setItem("portalJK:pc", "PC" + (+q));
    const hm = location.hash.match(/^#\/?pc[=\/](\d{1,2})$/i); if (hm) { localStorage.setItem("portalJK:pc", "PC" + (+hm[1])); history.replaceState(null, "", location.pathname + location.search + "#/");
      setTimeout(() => { try { P.toast && P.toast("💻 Este computador agora é o PC " + (+hm[1]) + ". Pode fechar e entrar normalmente."); } catch (e) {} }, 1200); } } catch (e) {}
  const pcId = () => { try { let k = localStorage.getItem("portalJK:pc"); if (!k) { k = Math.random().toString(36).slice(2, 6).toUpperCase(); localStorage.setItem("portalJK:pc", k); } return k; } catch (e) { return "?"; } };
  N.sessaoChecar = async function (i, alunoId, turmaId) {
    const x = app(i), u = x.auth.currentUser, ref = x.db.collection("progresso").doc(alunoId + "_sessao");
    await ref.set({ alunoId, turma: turmaId, tipo: "sessao", agora: N.FV.serverTimestamp() }, { merge: true });
    const [sn, lb] = await Promise.all([ref.get(), x.db.collection("config").doc("liberar_" + turmaId).get().catch(() => null)]);
    const d = sn.exists ? sn.data() : {}, agora = ms(d.agora), livre = ms(((lb && lb.exists && lb.data().sessaoLivre) || {})[alunoId]);
    const liberado = livre && agora - livre < 600000 && agora - livre > -60000;   // a liberação do professor vale 10 min
    const outro = d.uid && u && d.uid !== u.uid && d.pc !== pcId() && agora - ms(d.ping) < VIVO && !liberado;
    if (outro) { await ref.set({ bloqueio: { em: N.FV.serverTimestamp(), pc: pcId(), pcDono: d.pc || "?" }, tentativas: N.FV.increment(1) }, { merge: true }).catch(() => {}); return { ok: false }; }
    await ref.set({ uid: u.uid, ping: N.FV.serverTimestamp(), pc: pcId(), bloqueio: null }, { merge: true });
    return { ok: true };
  };
  let vigia = null;
  N.sessaoVigiar = function (s, aoSair) {
    if (!s || !s.nuvem || !(s.alunoIds || []).length) return;
    const chave = s.alunoIds.join("+") + s.entrou; if (vigia && vigia.chave === chave) return;
    if (vigia) vigia.parar();
    // o sinal só é renovado se o código ainda é deste navegador (transação): um computador que voltou do "sono" não toma de volta
    // 📡 P15 (04/12/2026): logo depois de recarregar, o login anônimo ainda não voltou (currentUser = null) e o primeiro sinal
    //    era pulado — o "estou aqui" só chegava 1 minuto depois. Agora tenta de novo a cada 3 s até o login voltar (até 10 vezes).
    // 💰 26/12/2026 (varredura A58): no dia a dia o sinal só renova o "ping" (sem ler antes e sem escrever o dono: se outro computador assumiu, o ouvinte
    //    abaixo avisa e este sai). A conferência completa fica para a 1ª vez e para quando o computador ficou mais de 100 s parado (dormiu).
    let tentativas = 0; const ultPing = {};
    const unsubs = [], ping = () => s.alunoIds.forEach((id, i) => { const u = app(i).auth.currentUser;
      if (!u) { if (tentativas++ < 10) setTimeout(() => { if (vigia && vigia.chave === chave) ping(); }, 3000); return; } const db = app(i).db, ref = db.collection("progresso").doc(id + "_sessao");
      const agoraP = Date.now(), seguido = ultPing[id] && agoraP - ultPing[id] < 100000; ultPing[id] = agoraP;
      if (seguido) return void ref.set({ alunoId: id, turma: s.turma, tipo: "sessao", ping: N.FV.serverTimestamp() }, { merge: true }).catch(() => { ultPing[id] = 0; });
      db.runTransaction(async t => { const sn = await t.get(ref), d = sn.exists ? sn.data() : {};
        if (d.uid && d.uid !== u.uid) return false;
        t.set(ref, { alunoId: id, turma: s.turma, tipo: "sessao", uid: u.uid, ping: N.FV.serverTimestamp(), pc: pcId() }, { merge: true }); return true;
      }).then(ok => { if (ok === false && vigia && vigia.chave === chave) { vigia.parar(); aoSair && aoSair(); } }).catch(() => { ultPing[id] = 0; }); });
    ping(); const iv = setInterval(ping, 60000); setTimeout(() => N.retomar().catch(() => {}), 1500);
    s.alunoIds.forEach((id, i) => { try { unsubs.push(app(i).db.collection("progresso").doc(id + "_sessao").onSnapshot(sn => {
      const d = sn.exists ? sn.data() : {}, u = app(i).auth.currentUser;
      if (d.uid && u && d.uid !== u.uid && vigia && vigia.chave === chave) { vigia.parar(); aoSair && aoSair(); } }, () => {})); } catch (e) {} });
    vigia = { chave, parar: () => { clearInterval(iv); unsubs.forEach(f => { try { f(); } catch (e) {} }); vigia = null; } };
  };
  N.sessaoSoltar = async function (s) {   // ao clicar em Sair: libera o código na hora
    if (vigia) vigia.parar();
    if (!s || !s.nuvem) return;
    await Promise.all((s.alunoIds || []).map((id, i) => app(i).db.collection("progresso").doc(id + "_sessao").set({ alunoId: id, turma: s.turma, tipo: "sessao", ping: 0 }, { merge: true }).catch(() => {})));
  };
  N.pcId = pcId;

  /* A sessão do navegador ainda vale? (a aba pode ter sido fechada) */
  N.sessaoValida = async function (s) {
    if (!s || !s.nuvem) return true;
    try {
      for (let i = 0; i < s.alunoIds.length; i++) {
        const x = app(i); await x.pronto;
        const u = await esperarAuth(x.auth);
        if (!u) return false;
      }
      return true;
    } catch (e) { return false; }
  };

  const ate = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(r, ms))]);
  N.ate = ate;
  N.sair = async function () {
    Object.keys(restaurados).forEach(k => delete restaurados[k]);
    Object.keys(enviados).forEach(k => delete enviados[k]); Object.keys(BASE).forEach(k => delete BASE[k]); Object.keys(timers).forEach(k => clearTimeout(timers[k]));
    for (let i = 0; i < apps.length; i++) {
      try {
        const u = apps[i].auth.currentUser;
        if (u && u.isAnonymous) { await ate(apps[i].db.collection("sessoes").doc(u.uid).delete().catch(() => null), 2500); await ate(apps[i].auth.signOut(), 2500); }   // 🚪 sem internet a gravação fica esperando: não prende o Sair
      } catch (e) { /* segue */ }
    }
  };

  /* ---------------- progresso das missões ---------------- */
  // parte do progresso local que pertence a uma missão
  function recorte(aid, mid, prog) {
    const { pages } = P.montarMissao(aid, mid);
    const atv = {}, vis = {};
    pages.forEach(pg => {
      if (prog.visitas[mid + "/" + pg.id]) vis[pg.id.replace(/[^\w-]/g, "_")] = prog.visitas[mid + "/" + pg.id];
      // ♾️ 26/11/2026: o Laboratório sem fim não tem "status" (é sem fim); antes ficava de fora e o XP dele não chegava ao painel, ao placar nem ao pódio
      (pg.atividades || []).forEach(at => { const st = prog.atv[at.id]; if (st && (st.status || (at.tipo === "lab" && (st.tot || st.xp)))) atv[at.id] = st; });
    });
    // 🌟 Vez da Helena (25/11/2026): as cartas não são atividades da página; vão junto pelo prefixo "<missão>-hz-"
    Object.keys(prog.atv || {}).forEach(k => { if (k.indexOf(mid + "-hz-") === 0 && prog.atv[k] && prog.atv[k].status) atv[k] = prog.atv[k]; });
    return { atv, vis };
  }

  /* 🛟 NÃO PERDER NADA (26/12/2026, varredura): nunca gravar uma missão sem antes ter lido o que já está guardado nela.
     Antes, se a leitura falhava ou demorava, a missão abria vazia e a primeira tarefa feita trocava tudo o que estava na nuvem.
     BASE = o que a nuvem tem de cada aluno em cada missão (lido uma vez por sessão). Na hora de gravar, junta tarefa por tarefa:
     fica a mais nova. Se a leitura falhar, não grava: marca como pendente e tenta de novo sozinho.
     O que ainda não foi enviado fica anotado neste navegador (portalJK:pend:<aluno>) e segue na próxima vez que ele entrar aqui. */
  const BASE = {}, lendo = {}, kBase = (alunoId, aid, mid) => alunoId + "|" + aid + "/" + mid;
  function lerBase(i, alunoId, aid, mid) {
    const k = kBase(alunoId, aid, mid); if (BASE[k]) return Promise.resolve(BASE[k]); if (lendo[k]) return lendo[k];
    return lendo[k] = app(i).db.collection("progresso").doc(alunoId + "_" + aid + "_" + mid).get().then(sn => {
      if (sn.metadata && sn.metadata.fromCache) throw new Error("sem resposta do servidor");
      const d = sn.exists ? sn.data() : {}; let atv = {}; try { atv = typeof d.atv === "string" ? JSON.parse(d.atv) : (d.atv || {}); } catch (e) { atv = {}; }
      return BASE[k] = { atv, vis: d.vis || {}, ok: !!d.basicoOk };
    }).finally(() => { delete lendo[k]; });
  }
  // de cada tarefa, fica a da nuvem quando aqui não há nada ou quando ela é mais nova (♾️ laboratório: a que tem mais respostas)
  const daNuvem = (loc, st) => { if (!st) return false; if (!st.status && loc && (loc.tot || 0) >= (st.tot || 0)) return false; return !loc || !loc.status || ((st.quando || 0) > (loc.quando || 0) && !!st.status); };
  function juntar(loc, nuv) { const r = Object.assign({}, loc); let veio = false; Object.entries(nuv || {}).forEach(([id, st]) => { if (daNuvem(loc[id], st)) { r[id] = st; veio = true; } }); return { r, veio }; }
  const chavePend = s => "portalJK:pend:" + ((s && s.alunoIds) || []).join("+");
  const lerPend = s => { try { return JSON.parse(localStorage.getItem(chavePend(s)) || "{}") || {}; } catch (e) { return {}; } };
  const gravPend = (s, o) => { try { if (Object.keys(o).length) localStorage.setItem(chavePend(s), JSON.stringify(o)); else localStorage.removeItem(chavePend(s)); } catch (e) {} document.dispatchEvent(new CustomEvent("nuvem:pendencias")); };
  N.pendencias = s => { s = s || (P.sess && P.sess.get()); return s && s.nuvem ? Object.keys(lerPend(s)) : []; };

  const timers = {}, falhas = {}, rodando = {}, proxima = {}, vez = {};
  N.agendar = function (aid, espera) {
    const s = P.sess && P.sess.get();
    if (!s || !s.nuvem) return;
    vez[aid] = (vez[aid] || 0) + 1; const pd = lerPend(s); if (!pd[aid]) { pd[aid] = Date.now(); gravPend(s, pd); }
    clearTimeout(timers[aid]);
    timers[aid] = setTimeout(() => N.enviar(aid).then(() => { falhas[aid] = 0; }, e => { console.warn("nuvem:", e); falhas[aid] = (falhas[aid] || 0) + 1; N.agendar(aid, Math.min(60000, 4000 * falhas[aid])); }), espera || 1500);
  };
  addEventListener("online", () => { const s = P.sess && P.sess.get(); if (s && s.nuvem) Object.keys(lerPend(s)).forEach(aid => N.agendar(aid, 800)); });
  // 📤 o que ficou guardado só neste navegador na última vez (saiu ou fechou sem internet) segue agora
  N.retomar = async function () {
    const s = P.sess && P.sess.get(); if (!s || !s.nuvem) return;
    for (const aid of Object.keys(lerPend(s))) { try { await P.carregarApostila(aid); await N.restaurar(aid); } catch (e) {} N.agendar(aid, 500); }
  };

  // uma gravação por vez em cada apostila; o que mudar no meio vai na seguinte
  N.enviar = function (aid) {
    if (rodando[aid]) return proxima[aid] = proxima[aid] || rodando[aid].catch(() => {}).then(() => { delete proxima[aid]; return N.enviar(aid); });
    return rodando[aid] = enviarJa(aid).finally(() => { delete rodando[aid]; });
  };
  async function enviarJa(aid) {
    const s = P.sess.get(); if (!s || !s.nuvem) return;
    const C = P.conteudo[aid]; if (!C) return;
    const ap = P.apostila(aid) || {}, minhaVez = vez[aid] || 0;
    const dia = hoje(), corr = (P.relogio && P.relogio.agora ? P.relogio.agora() : Date.now()) - Date.now();
    // o dia em que a tarefa foi feita: hoje, ou o dia certo quando ela ficou guardada no computador e só agora está seguindo
    const diaDe = q => { if (!q || Math.abs(Date.now() - q) < 12 * 3600000) return dia; const d = new Date(q + corr), x = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); return x > dia ? dia : x; };
    for (const m of C.missoes) {
      const loc = recorte(aid, m.id, P.getProg(aid));
      if (!Object.keys(loc.atv).length && !Object.keys(loc.vis).length) continue;
      const chave = aid + "/" + m.id;
      let xpL = null; try { if (P.podio && P.podio.xpDoc) xpL = P.podio.xpDoc(aid, m.id, P.getProg(aid).atv || {}); } catch (e) {}
      const assinatura = JSON.stringify([loc, P.statusMissao(aid, m.id), xpL]);
      if (enviados[chave] === assinatura) continue;
      let veioAlgo = false;
      for (let i = 0; i < s.alunoIds.length; i++) {
        const alunoId = s.alunoIds[i], base = await lerBase(i, alunoId, aid, m.id);
        const J = juntar(loc.atv, base.atv), atv = J.r, vis = Object.assign({}, base.vis, loc.vis);
        const novas = Object.entries(loc.atv).filter(([id, st]) => atv[id] === st && JSON.stringify(st) !== JSON.stringify(base.atv[id])).map(([, st]) => st);
        const visNovas = Object.keys(loc.vis).filter(k => !base.vis[k]).map(k => +loc.vis[k] || 0), ult = novas.length ? Math.max(...novas.map(st => st.quando || 0)) : Math.max(0, ...visNovas);
        const prog = P.getProg(aid), pj = { visitas: Object.assign({}, prog.visitas), atv: Object.assign({}, prog.atv, atv) };
        // as chaves das visitas na nuvem são as da página sem sinais; as que já estão aqui ficam como estão
        Object.entries(base.vis).forEach(([pg, t]) => { if (!pj.visitas[m.id + "/" + pg]) pj.visitas[m.id + "/" + pg] = t; });
        // volta para este computador só o que faltava ou é mais novo; a tarefa que ele está refazendo agora continua como está na tela
        if (i === 0 && J.veio) { const at2 = Object.assign({}, prog.atv); Object.keys(atv).forEach(id => { if (atv[id] !== loc.atv[id] && (!at2[id] || at2[id].status)) at2[id] = atv[id]; }); P.setProg(aid, Object.assign({}, prog, { visitas: pj.visitas, atv: at2 }), true); veioAlgo = true; }
        const st = P.statusMissao(aid, m.id, pj);
        let xpVisto = null; try { if (P.podio && P.podio.xpDoc) xpVisto = P.podio.xpDoc(aid, m.id, pj.atv); } catch (e) {}
        const okB = !!st.basicoOk;   // 🎯 21/11/2026: no modelo em espiral, o visto pede o aproveitamento mínimo (statusMissao)
        const dias = { [dia]: Date.now() }; if (novas.length && novas.every(x => diaDe(x.quando) !== dia)) delete dias[dia]; novas.forEach(x => { const d = diaDe(x.quando); dias[d] = Math.max(dias[d] || 0, d === dia ? Date.now() : x.quando); });
        await app(i).db.collection("progresso").doc(alunoId + "_" + aid + "_" + m.id).set(limpo({
          alunoId, turma: s.turma, aid, mid: m.id, unidade: ap.unidade || "", ano: new Date().getFullYear(),
          leitura: st.leitura, basico: st.basico, ...(st.aprov != null ? { basicoAprov: Math.round(st.aprov * 100), basicoLimiar: Math.round(st.limiar * 100) } : {}), desafio: st.desafio, turbo: st.turbo, revisao: st.revisao,
          // 🔒 o visto não volta atrás (17/11/2026): se entrar tarefa obrigatória nova numa missão já concluída, quem já tinha
          //    o Básico continua com ele (só grava basicoOk:false em quem nunca concluiu)
          ...(okB || m.id === "rc" || !base.ok ? { basicoOk: m.id === "rc" ? false : okB } : {}), atv: JSON.stringify(atv), vis,  // atv em texto: o Firestore não aceita listas dentro de listas
          ...(m.id === "rc" && Array.isArray(P.recMissoes) && P.notaRecuperacao ? (x => x ? { notaRec: x.nota, recFeitas: x.feitas, recTotal: x.total, recMissoes: P.recMissoes } : {})(P.notaRecuperacao(aid)) : {}),
          dupla: s.alunoIds.length > 1 ? s.alunoIds.filter(x => x !== alunoId) : [],
          // 🏆 26/11/2026: o XP da missão exatamente como a barra do aluno mostra; o placar, o Ao vivo e o pódio usam este número
          ...(xpVisto != null ? { xp: xpVisto } : {}),
          ...(okB && m.id !== "rc" ? { basicoOkEm: { [diaDe(ult)]: Date.now() } } : {}),   // 💰 23/12/2026: no mesmo envio (antes era uma 2ª gravação a cada resposta)
          dias, atualizado: Date.now()
        }), { merge: true });
        BASE[kBase(alunoId, aid, m.id)] = { atv, vis, ok: base.ok || (okB && m.id !== "rc") };
      }
      if (!veioAlgo) enviados[chave] = assinatura;
      N.ultimoEnvio = Date.now();
      document.dispatchEvent(new CustomEvent("nuvem:enviado", { detail: { aid, mid: m.id } }));
    }
    if ((vez[aid] || 0) === minhaVez) { const pd = lerPend(s); if (pd[aid]) { delete pd[aid]; gravPend(s, pd); } }
  }

  /* Ao abrir uma apostila: traz da nuvem o que o aluno já fez em outro computador. Se alguma missão não puder ser lida, dá erro:
     quem chamou mostra “Buscando o que você já fez…” e tenta de novo. */
  N.restaurado = aid => { const s = P.sess.get(); return !s || !s.nuvem || !!restaurados[s.alunoIds[0] + "|" + aid]; };
  const trazendo = {};
  N.restaurar = function (aid) {
    const s = P.sess.get(); if (!s || !s.nuvem) return Promise.resolve();
    const chave = s.alunoIds[0] + "|" + aid; if (restaurados[chave]) return Promise.resolve();
    const C = P.conteudo[aid]; if (!C) return Promise.resolve();
    return trazendo[chave] = trazendo[chave] || (async () => {
      let erro = null; const docs = await Promise.all(C.missoes.map(m => lerBase(0, s.alunoIds[0], aid, m.id).catch(e => { erro = e; return null; })));
      const prog = P.getProg(aid); let mudou = false, falta = false;   // lido só agora: o que o aluno respondeu enquanto esperava continua valendo
      docs.forEach((b, k) => { if (!b) return; const mid = C.missoes[k].id;
        const J = juntar(prog.atv, b.atv); if (J.veio) { prog.atv = J.r; mudou = true; }
        Object.entries(b.vis).forEach(([pg, t]) => { if (!prog.visitas[mid + "/" + pg]) { prog.visitas[mid + "/" + pg] = t; mudou = true; } });
        const r = recorte(aid, mid, prog).atv; if (Object.keys(r).some(id => !b.atv[id] || ((r[id].quando || 0) > (b.atv[id].quando || 0) && r[id].status))) falta = true; });
      if (mudou) P.setProg(aid, prog, true);
      if (erro) throw erro;
      restaurados[chave] = true; if (falta) N.agendar(aid);
      document.dispatchEvent(new CustomEvent("nuvem:restaurado", { detail: { aid, mudou } }));
    })().finally(() => { delete trazendo[chave]; });
  };
})();
