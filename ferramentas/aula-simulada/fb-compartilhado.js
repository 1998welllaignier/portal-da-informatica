/* 🧪 Firebase de mentira COMPARTILHADO (turma simulada, 23/11/2026).
   Entra no lugar do firebase-app-compat.js (o Playwright troca o arquivo). Todas as páginas conectadas ao
   servidor da turma simulada (ferramentas/aula-simulada/servidor.js) veem os mesmos documentos, ao vivo.
   Papel da página: window.__fbPapel = "prof" (login Google do professor) ou "aluno" (entrada anônima). */
(function () {
  const CLI = Math.random().toString(36).slice(2, 10);
  const papel = window.__fbPapel || "aluno";
  const clone = o => o == null ? o : JSON.parse(JSON.stringify(o));
  let store = {};
  try { const x = new XMLHttpRequest(); x.open("GET", "/fb/tudo", false); x.send(); store = JSON.parse(x.responseText || "{}"); } catch (e) { console.warn("fb simulado: sem servidor", e); }
  const contar = (c, n) => { const L = window.__leituras = window.__leituras || {}; c = c.replace(/^prof\/diario\/turmas.*/, "diario"); L[c] = (L[c] || 0) + Math.max(1, n); };   // 📸 07/12/2026: conta as leituras como o Firebase (1 por documento)
  const ouvintes = new Set();   // { tipo:"doc"|"col", path, filtros, cb }
  function notificar(path) { ouvintes.forEach(o => { try { if (o.tipo === "doc" ? o.path === path : path.startsWith(o.path + "/") && path.slice(o.path.length + 1).indexOf("/") < 0) o.dispara(); } catch (e) { console.warn(e); } }); }
  let fila = [], tm = null;
  async function enviar(path, data) { if (window.__rede === "fora") await quandoVoltar(); fila.push({ path, data: data == null ? null : data }); if (!tm) tm = setTimeout(() => { const ops = fila; fila = []; tm = null;
    fetch("/fb/gravar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cli: CLI, ops }) }).catch(() => {}); }, 0); }
  try { const es = new EventSource("/fb/eventos"); es.onmessage = ev => { const m = JSON.parse(ev.data);
    if (m.tudo) { store = m.tudo; Object.keys(store).forEach(notificar); return; }
    if (m.cli === CLI) return; if (m.data == null) delete store[m.path]; else store[m.path] = m.data; notificar(m.path); }; } catch (e) {}

  /* 📡 26/12/2026: internet ruim de mentira, como a biblioteca de verdade se comporta (conferido com o firebase 10.12.2):
     window.__rede = "fora"  → doc.get() dá erro, coleção.get() volta VAZIA com metadata.fromCache, gravação fica esperando (sem erro) até voltar;
     window.__rede = { ms: 9000, so: "_m" } → só as leituras de documentos cujo caminho contém "so" demoram; { falha: true, so } → só elas falham. */
  const rede = () => window.__rede || "ok", foraDaRede = () => rede() === "fora", meta = c => ({ fromCache: !!c, hasPendingWrites: false });
  const espRede = async path => { const r = rede(); if (r === "fora") throw Object.assign(new Error("Failed to get document because the client is offline."), { code: "unavailable" });
    if (r && typeof r === "object" && path.includes(r.so || "")) { if (r.falha) throw Object.assign(new Error("Failed to get document because the client is offline."), { code: "unavailable" }); if (r.ms) await new Promise(ok => setTimeout(ok, r.ms)); } };
  /* 🔒 26/12/2026: window.__regra = true → vale a regra nova de docs/firestore.rules para config/: antes de entrar com código, só geral, tema, horarios e remarcadas */
  const negado = path => { if (!window.__regra || papel === "prof" || !path.startsWith("config/") || /^config\/(geral|tema|horarios|remarcadas)$/.test(path)) return null;
    if (Object.values(apps).some(a => { const u = a.auth().currentUser; return u && store["sessoes/" + u.uid]; })) return null; (window.__negados = window.__negados || []).push(path); return Object.assign(new Error("Missing or insufficient permissions."), { code: "permission-denied" }); };
  // a biblioteca de verdade segura as perguntas até o login anônimo voltar depois do F5 (FirebaseAuthCredentialsProvider): aqui também
  const loginVolta = async () => { if (!window.__regra || !window.__fbLembra || !sessionStorage.getItem("__fbUid")) return; for (let i = 0; i < 40 && !Object.values(apps).some(a => a.auth().currentUser); i++) await new Promise(ok => setTimeout(ok, 50)); };
  const quandoVoltar = () => new Promise(ok => { if (!foraDaRede()) return ok(); const iv = setInterval(() => { if (!foraDaRede()) { clearInterval(iv); ok(); } }, 100); });
  const FV = { serverTimestamp: () => ({ __fv: "ts" }), increment: n => ({ __fv: "inc", val: n }), arrayUnion: (...a) => ({ __fv: "u", val: a }), arrayRemove: (...a) => ({ __fv: "r", val: a }), delete: () => ({ __fv: "del" }) };
  function resolve(atual, v) {
    if (v && typeof v === "object" && v.__fv) { if (v.__fv === "ts") return window.__horaReal ? window.__horaReal() : Date.now();   /* ⏰ o servidor tem a hora certa mesmo com o relógio da página errado (roteiro-relogio.js) */
      if (v.__fv === "inc") return (+atual || 0) + v.val; if (v.__fv === "u") return [...new Set([...(Array.isArray(atual) ? atual : []), ...v.val])];
      if (v.__fv === "r") return (Array.isArray(atual) ? atual : []).filter(x => !v.val.includes(x)); if (v.__fv === "del") return undefined; }
    if (v && typeof v === "object" && !Array.isArray(v)) { const r = {}; Object.keys(v).forEach(k => { const x = resolve(undefined, v[k]); if (x !== undefined) r[k] = x; }); return r; }
    return v;
  }
  function merge(a, b) { const r = clone(a || {}) || {};
    for (const k in b) { const v = b[k];
      if (v && typeof v === "object" && !Array.isArray(v) && !v.__fv) r[k] = merge(r[k] && typeof r[k] === "object" ? r[k] : {}, v);
      else { const x = resolve(r[k], v); if (x === undefined) delete r[k]; else r[k] = x; } }
    return r; }
  function expande(o) { const r = {}; for (const k in o) { const ps = k.split("."); let c = r; ps.slice(0, -1).forEach(p => { c = c[p] = c[p] || {}; }); c[ps[ps.length - 1]] = o[k]; } return r; }
  const ProtoSnap = { data() { return clone(store[this.ref.path]); } };
  const snapDoc = path => Object.assign(Object.create(ProtoSnap), { metadata: meta(false), exists: path in store, id: path.split("/").pop(), ref: docRef(path) });
  function gravar(path, novo) { if (novo == null) delete store[path]; else store[path] = clone(novo); enviar(path, store[path]); notificar(path); }
  const ProtoDoc = { set(o, opt) { return this._set(o, opt); }, update(o) { return this._update(o); }, delete() { return this._delete(); } }, ProtoQ = { get() { return this._get(); } };   // como na biblioteca de verdade: js/guarda.js acompanha por aqui
  function docRef(path) { return Object.assign(Object.create(ProtoDoc), {
    id: path.split("/").pop(), path,
    get: async () => { await espRede(path); await loginVolta(); const ng = negado(path); if (ng) throw ng; contar(path.split("/").slice(0, -1).join("/"), 1); return snapDoc(path); },
    _set: async (o, opt) => { gravar(path, opt && opt.merge ? merge(store[path], o) : resolve(undefined, clone2(o))); await quandoVoltar(); },
    _update: async o => { gravar(path, merge(store[path] || {}, expande(o))); await quandoVoltar(); },
    _delete: async () => { gravar(path, null); await quandoVoltar(); },
    onSnapshot: (cb, err) => { const o = { tipo: "doc", path, dispara: () => cb(snapDoc(path)) }; let fim = false;
      const liga = () => { if (fim) return; const ng = negado(path); if (ng) return void (err && err(ng)); ouvintes.add(o); o.dispara(); }; if (window.__regra) setTimeout(() => loginVolta().then(liga), 0); else { ouvintes.add(o); setTimeout(o.dispara, 0); } return () => { fim = true; ouvintes.delete(o); }; },
    collection: c => colRef(path + "/" + c) }); }
  const clone2 = o => { const r = {}; for (const k in o) r[k] = o[k]; return r; };
  const testa = (d, [f, op, v]) => { const x = f.split(".").reduce((a, k) => a == null ? a : a[k], d);
    return op === "==" ? x === v : op === "!=" ? x !== v : op === ">" ? x > v : op === ">=" ? x >= v : op === "<" ? x < v : op === "<=" ? x <= v : op === "in" ? v.includes(x) : op === "array-contains" ? Array.isArray(x) && x.includes(v) : true; };
  function colRef(cpath, filtros = [], lim = 0) { const q = Object.assign(Object.create(ProtoQ), {
    path: cpath, id: cpath.split("/").pop(),
    doc: id => docRef(cpath + "/" + (id || ("auto" + Math.random().toString(36).slice(2, 10)))),
    add: async o => { const r = q.doc(); await r.set(o); return r; },
    where: (f, op, v) => colRef(cpath, filtros.concat([[f, op, v]]), lim), orderBy: () => q, limit: n => colRef(cpath, filtros, n),
    _get: async () => { const fora = foraDaRede(); let docs = fora ? [] : Object.keys(store).filter(p => p.startsWith(cpath + "/") && p.slice(cpath.length + 1).indexOf("/") < 0).map(snapDoc).filter(s => filtros.every(f => testa(s.data(), f)));
      if (lim) docs = docs.slice(0, lim); contar(cpath, docs.length); return { metadata: meta(fora), docs, empty: !docs.length, size: docs.length, forEach: fn => docs.forEach(fn), docChanges: () => docs.map(d => ({ type: "added", doc: d })) }; },
    onSnapshot: (cb, err) => { let tm2 = null; const o = { tipo: "col", path: cpath, dispara: () => { clearTimeout(tm2); tm2 = setTimeout(async () => cb(await q._get()), 30); } }; ouvintes.add(o); o.dispara(); return () => ouvintes.delete(o); } }); return q; }
  const fs = { collection: c => colRef(c), doc: p => docRef(p),
    batch: () => { const ops = []; return { set: (r, o, opt) => ops.push(() => r.set(o, opt)), update: (r, o) => ops.push(() => r.update(o)), delete: r => ops.push(() => r.delete()), commit: async () => { for (const f of ops) await f(); } }; },
    runTransaction: async fn => fn({ get: r => r.get(), set: (r, o, opt) => r.set(o, opt), update: (r, o) => r.update(o) }), enablePersistence: async () => {} };
  function novoAuth() {
    let user = papel === "prof" ? { uid: "prof", email: "professorwelingtonlaignier@gmail.com", isAnonymous: false, displayName: "Prof. Welington" } : null;
    // ⏰ 08/12/2026: com window.__fbLembra, o login anônimo volta depois de recarregar (como no Firebase de verdade): o sinal "estou aqui" é renovado
    if (!user && window.__fbLembra) try { const g = sessionStorage.getItem("__fbUid"); if (g) setTimeout(() => { if (!user) { user = { uid: g, isAnonymous: true }; obs.forEach(c => c(user)); } }, 300); } catch (e) {}
    const obs = new Set();
    return { get currentUser() { return user; }, setPersistence: async () => {}, onAuthStateChanged: cb => { obs.add(cb); setTimeout(() => cb(user)); return () => obs.delete(cb); },
      signOut: async () => { user = null; obs.forEach(c => c(user)); }, signInAnonymously: async () => { user = { uid: "anon" + Math.random().toString(36).slice(2, 9), isAnonymous: true }; if (window.__fbLembra) try { sessionStorage.setItem("__fbUid", user.uid); } catch (e) {} obs.forEach(c => c(user)); return { user }; },
      signInWithPopup: async () => ({ user }), getRedirectResult: async () => ({ user: null }) };
  }
  const apps = {};
  window.firebase = {
    initializeApp: (cfg, nome) => (apps[nome || "[DEFAULT]"] = apps[nome || "[DEFAULT]"] || (() => { const a = novoAuth(); return { auth: () => a, firestore: () => fs }; })()),
    auth: Object.assign(() => apps["[DEFAULT]"].auth(), { Auth: { Persistence: { SESSION: "session", LOCAL: "local" } }, GoogleAuthProvider: function () { this.setCustomParameters = () => {}; } }),
    firestore: Object.assign(() => fs, { DocumentReference: { prototype: ProtoDoc }, Query: { prototype: ProtoQ }, DocumentSnapshot: { prototype: ProtoSnap }, FieldValue: FV, Timestamp: { fromMillis: ms => ({ toMillis: () => ms, seconds: ms / 1000 }), now: () => ({ toMillis: () => Date.now() }) } })
  };
  window.__fbStore = () => store;
})();
