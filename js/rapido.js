/* ============================================================
   ⚡ CARREGAR MAIS RÁPIDO NA SALA (16/12/2026; fila do portal, item 4)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   - Liga o guarda-arquivos (sw.js) neste computador. Depois da 1ª vez, o portal abre com o que já está guardado e só
     baixa o que mudou.
   - window.vDados(caminho): a versão de um arquivo de dados (apostila, atividades, roteiro, prova, Blockly…) pela
     impressão digital em dados/versoes.js (feita pelo ferramentas/subir_versao.py). Assim, publicar uma versão nova do
     portal não obriga os computadores a baixar de novo as apostilas que não mudaram.
   - Controle: ⚙️ Configurar › 🎛️ Ajustes da aula › ⚡ (guardarPC, vale para todos os computadores; chega de carona em
     config/geral pelo P.ajustes.aplicar). Desligado: cada computador apaga o que guardou e para de guardar.
   - Nos testes automáticos (navigator.webdriver) fica desligado, a não ser com localStorage "sw-teste" = "1".
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const sw = navigator.serviceWorker, LS = window.localStorage;
  const ls = (k, v) => { try { if (v === undefined) return LS.getItem(k); if (v === null) LS.removeItem(k); else LS.setItem(k, v); } catch (e) { return null; } };
  const pode = !!sw && window.isSecureContext && (!navigator.webdriver || ls("sw-teste") === "1");

  window.vDados = caminho => ((window.PORTAL_VERSOES || {})[caminho]) || window.PORTAL_VERSAO || "";

  const apagarGavetas = () => window.caches ? caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("portal-")).map(k => caches.delete(k)))) : Promise.resolve();
  const registrar = () => sw.register("sw.js").catch(e => console.warn("⚡ guarda-arquivos:", e));
  async function desligar() {
    if (!sw) return;
    if (sw.controller) sw.controller.postMessage("desligar");
    const rs = await sw.getRegistrations().catch(() => []);
    await Promise.all(rs.map(r => r.unregister()));
    await apagarGavetas();
  }

  if (pode) {
    if (ls("guardar-off") === "1") desligar();
    else if (document.readyState === "complete") registrar();
    else window.addEventListener("load", registrar);   // depois da página pronta, para não disputar a internet com ela
  }

  /* o painel (config/geral.ajustes.guardarPC) liga ou desliga em todos os computadores */
  function aplicar(ligado) {
    if (!pode) return;
    if (ligado === false) { if (ls("guardar-off") !== "1") { ls("guardar-off", "1"); desligar(); } }
    else if (ls("guardar-off") === "1") { ls("guardar-off", null); registrar(); }
  }
  /* o que este computador guardou: { ligado, n (arquivos), mb } */
  async function situacao() {
    const r = { pode, ligado: pode && ls("guardar-off") !== "1" && !!(sw && sw.controller), n: 0, mb: 0 };
    try { const ks = await caches.keys(); for (const k of ks.filter(x => x.startsWith("portal-"))) r.n += (await (await caches.open(k)).keys()).length; } catch (e) {}
    try { const est = await navigator.storage.estimate(); r.mb = Math.round((est.usage || 0) / 1048576); } catch (e) {}
    return r;
  }
  P.rapido = { aplicar, situacao, limpar: apagarGavetas };
})();
