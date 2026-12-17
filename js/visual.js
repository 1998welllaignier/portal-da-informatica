/* ✨ VISUAL NOVO 🅳+ (17/12/2026): liga a classe html.vn antes de a página aparecer (sem piscar o visual antigo).
   O professor liga e desliga em ⚙️ Configurar › 🎨 Tema do portal (config/tema.visual; ⭐ ligado).
   Este computador guarda a última escolha (localStorage "pp-visual") e confere a nuvem quando ela abre.
   Fica de fora: o tema 🎮 Byte 8 bits (tem a cara dele) e quem abrir com ?visual=0 (para comparar). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, H = document.documentElement;
  const ler = () => { try { const u = new URLSearchParams(location.search).get("visual"); if (u === "0" || u === "1") return u === "1"; return localStorage.getItem("pp-visual") !== "0"; } catch (e) { return true; } };
  const ligar = on => { H.classList.toggle("vn", !!on && !H.classList.contains("tema-byte")); };
  P.visual = {
    ligado: () => H.classList.contains("vn"),
    aplicar(on, guardar) { if (guardar !== false) { try { localStorage.setItem("pp-visual", on ? "1" : "0"); } catch (e) {} } ligar(on); },
    reaplicar() { ligar(ler()); }
  };
  ligar(ler());
  // a escolha do professor, na nuvem (o mesmo documento do 🎨 Tema)
  let tent = 0;
  (function nuvem() {
    const N = P.nuvem; if (!N || !N.app) { if (tent++ < 30) setTimeout(nuvem, 500); return; }
    try { N.app(0).db.collection("config").doc("tema").get().then(sn => { const v = sn.exists ? sn.data().visual : undefined;
      let url = null; try { url = new URLSearchParams(location.search).get("visual"); } catch (e) {}
      if (url == null) P.visual.aplicar(v !== false); }).catch(() => {}); } catch (e) {}
  })();
  // o tema 🎮 Byte troca a classe do <html> depois: confere de novo
  try { new MutationObserver(() => { if (H.classList.contains("tema-byte") && H.classList.contains("vn")) H.classList.remove("vn"); }).observe(H, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
})();
