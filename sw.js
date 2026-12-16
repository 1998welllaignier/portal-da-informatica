/* ============================================================
   ⚡ CARREGAR MAIS RÁPIDO NA SALA (16/12/2026; fila do portal, item 4)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   O "guarda-arquivos" do portal (service worker): depois da 1ª vez, cada computador guarda os arquivos do portal e
   não baixa de novo o que não mudou. Versão nova nunca atrasa:
   - 📄 a página (index.html, material.html…): sempre pergunta à internet primeiro (só usa a guardada se a internet cair);
   - 🔢 arquivo com ?v= (js, css, apostilas, Blockly): o endereço muda quando o arquivo muda, então usa o guardado na hora
     (e confere por trás, no máximo 1 vez por hora, caso alguém tenha esquecido de trocar o ?v=); ao chegar uma versão
     nova, a velha do mesmo arquivo sai da gaveta;
   - 🖼️ figuras e sons sem ?v=: mostra o guardado na hora e confere a internet por trás (na próxima vez já vem o novo);
   - 🔥 Firebase do gstatic (endereço com o número da versão): guardado para sempre;
   - o resto (Firestore, YouTube, Google, o servidor de teste /fb/) passa direto, sem guardar nada.
   Liga e desliga em ⚙️ Configurar › 🎛️ Ajustes › ⚡ (js/rapido.js registra e desliga). Teste: roteiro-rapido.js
   🚨 Para desligar em TODOS os computadores sem o painel: publique com LIGADO = false (apaga as gavetas e se desinstala).
   ============================================================ */
const LIGADO = true;
const GAVETA = "portal-1";   // trocar o número apaga tudo o que estava guardado (só se um dia precisar)

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter(k => k.startsWith("portal-") && (k !== GAVETA || !LIGADO)).map(k => caches.delete(k)));
  if (!LIGADO) { await self.registration.unregister(); return; }
  await self.clients.claim();
})()));

/* js/rapido.js manda "desligar" antes de desinstalar: para de guardar na hora (senão um pedido em andamento recria a gaveta) */
let parado = false;
self.addEventListener("message", e => { if (e.data === "desligar") { parado = true; e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("portal-")).map(k => caches.delete(k))))); } });

const MIDIA = /\.(png|jpe?g|webp|gif|svg|ico|woff2?|mp3|ogg|webmanifest)$/i;
self.addEventListener("fetch", e => {
  if (!LIGADO || parado) return;
  const r = e.request;
  if (r.method !== "GET" || r.headers.has("range")) return;   // áudio e vídeo em pedaços passam direto
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (u.pathname.startsWith("/fb/") || u.pathname.endsWith("/sw.js")) return;
    if (r.mode === "navigate" || r.destination === "document" || u.pathname.endsWith("/") || u.pathname.endsWith(".html")) return e.respondWith(paginaPrimeiro(r));
    if (u.searchParams.has("v")) return e.respondWith(guardadoPrimeiro(r, true));
    if (MIDIA.test(u.pathname)) return e.respondWith(guardadoEConfere(r));
    return;
  }
  if (u.hostname === "www.gstatic.com" && u.pathname.startsWith("/firebasejs/")) return e.respondWith(guardadoPrimeiro(r, false));
});

const serve = res => res && (res.ok || res.type === "opaque");
async function guardar(r, res, trocaVelha) {
  if (parado) return;
  try {
    const c = await caches.open(GAVETA);
    await c.put(r, res);
    if (trocaVelha) {   // a versão velha do mesmo arquivo não serve mais: sai da gaveta
      const u = new URL(r.url), ks = await c.keys();
      await Promise.all(ks.filter(k => { const x = new URL(k.url); return x.pathname === u.pathname && x.search !== u.search; }).map(k => c.delete(k)));
    }
  } catch (e) { /* disco cheio ou modo anônimo: segue sem guardar */ }
}
/* 🛟 rede de segurança: se alguém publicar um arquivo mudado sem trocar o ?v=, o guardado é conferido por trás
   (no máximo 1 vez por hora por arquivo; quase sempre a resposta é "não mudou"), e na abertura seguinte já vem o certo */
const conferido = new Map();
function conferePorTras(r) {
  const agora = Date.now(); if (agora - (conferido.get(r.url) || 0) < 3600e3) return; conferido.set(r.url, agora);
  fetch(r).then(res => { if (serve(res)) guardar(r, res, false); }).catch(() => {});
}
async function guardadoPrimeiro(r, trocaVelha) {
  const c = await caches.open(GAVETA), tem = await c.match(r);
  if (tem) { if (trocaVelha) conferePorTras(r); return tem; }
  const res = await fetch(r);
  if (serve(res)) guardar(r, res.clone(), trocaVelha);
  return res;
}
async function guardadoEConfere(r) {
  const c = await caches.open(GAVETA), tem = await c.match(r, { ignoreSearch: true });
  const rede = fetch(r).then(res => { if (res.ok) guardar(new Request(r.url.split("?")[0]), res.clone(), false); return res; });
  if (tem) { rede.catch(() => {}); return tem; }
  return rede;
}
async function paginaPrimeiro(r) {
  try {
    const res = await fetch(r.url, { cache: "no-cache", credentials: "same-origin" });   // confere com o servidor (rápido: 304 se nada mudou)
    if (res.ok) guardar(new Request(r.url.split("#")[0]), res.clone(), false);
    return res;
  } catch (e) {
    const tem = await caches.match(r.url.split("#")[0], { cacheName: GAVETA });
    if (tem) return tem;
    throw e;
  }
}
