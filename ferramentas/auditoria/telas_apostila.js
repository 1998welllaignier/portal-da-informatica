#!/usr/bin/env node
/* ============================================================
   📱 TELAS DA APOSTILA (23/12/2026, 🎬; ideia da medição do 💻 em ferramentas/levantamento/verificar-telas.js)
   Abre, como ALUNO DA SÉRIE da apostila, cada página de cada missão (Lembra?, Para começar, Mão na massa, Básico,
   Desafio, Turbo, Onde eu uso, Fechamento, O que significa?) no PC da sala (1366×768) e no celular (390×844) e mede:
     ↔️ vaza para o lado · 🖼️ imagem quebrada · 💥 erro de JavaScript · 📭 página vazia (sem texto).
   Uso: (cd ferramentas/aula-simulada && node servidor.js 8790 &)
        SIM_URL=http://localhost:8790 node ferramentas/auditoria/telas_apostila.js <id-da-apostila> [--fotos pasta [--amostra]]
   ============================================================ */
process.chdir(__dirname + "/../levantamento");
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js"); const fs = require("fs");
const aid = process.argv[2], FOTOS = (process.argv.indexOf("--fotos") > 0 && process.argv[process.argv.indexOf("--fotos") + 1]) || "";
const serie = (aid.match(/informatica-(\d)ano/) || [])[1];
const ETAPAS = ["lembra", "comecar", "pratica", "basico", "desafio", "turbo", "onde", "fechar", "termos"];
const VPS = { pc: { width: 1366, height: 768 }, cel: { width: 390, height: 844 } };
const esp = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined });
  if (FOTOS) fs.mkdirSync(FOTOS, { recursive: true });
  const C = {}; global.window = global; global.PORTAL = { registrarConteudo: (i, d) => C[i] = d, registrarAtividades() {} }; require("../../dados/conteudo/" + aid + ".js");
  const missoes = (C[aid].missoes || []).map(m => m.id);
  let total = 0, telas = 0;
  for (const [k, vp] of Object.entries(VPS)) {
    const p = await T.pagina(b, "aluno", vp), erros = [];
    p.on("pageerror", e => erros.push(e.message));
    await p.addInitScript(s => { try { localStorage.setItem("pp-tema", "nenhum"); sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: s, turma: s + "A", modo: "sozinho", nomes: ["Ana Teste Souza"], apelidos: [""], avatares: [{ tipo: "f" }], teste: true, entrou: Date.now() })); } catch (e) {} }, serie);
    for (const mid of missoes) for (const et of ETAPAS) {
      const h = `#/missao/${aid}/${mid}/${et}`; erros.length = 0;
      await p.goto(T.BASE + "/" + h); await esp(1200);
      const r = await p.evaluate(et => {
        const fechar = [...document.querySelectorAll("button")].filter(x => /OK, entendi|Entendi|Fechar|Li e aprendi/.test(x.textContent) && x.offsetParent); fechar.slice(0, 2).forEach(x => x.click());
        const etapaCerta = location.hash.endsWith("/" + et);
        const vaza = []; if (document.documentElement.scrollWidth > innerWidth + 2) vaza.push(`página com ${document.documentElement.scrollWidth}px numa tela de ${innerWidth}`);
        document.querySelectorAll("main *").forEach(el => { const r = el.getBoundingClientRect(); if (r.width && r.right > innerWidth + 4 && getComputedStyle(el).position !== "fixed" && !el.closest("[style*=overflow], .tabela-rola, .rola, pre, .blk-area, .blocklyDiv, .injectionDiv")) vaza.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} vai até ${Math.round(r.right)}px: "${(el.innerText || "").trim().slice(0, 50)}"`); });
        const imgs = [...document.querySelectorAll("main img")].filter(im => im.complete && im.naturalWidth === 0 && im.src).map(im => im.src.slice(-70));
        const txt = (document.querySelector("main") || document.body).innerText.trim().length;
        return { etapaCerta, vaza: [...new Set(vaza)].slice(0, 4), imgs, vazia: txt < 40 };
      }, et);
      if (!r.etapaCerta) continue; telas++;
      const ach = [...r.vaza.map(x => "↔️ " + x), ...r.imgs.map(x => "🖼️ imagem quebrada " + x), ...(r.vazia ? ["📭 página quase vazia"] : []), ...[...new Set(erros)].map(x => "💥 " + x.slice(0, 140))];
      if (FOTOS && process.argv.includes("--amostra") && et === "pratica" && mid === missoes[0]) await p.screenshot({ path: `${FOTOS}/amostra-${aid}-${k}.png`, fullPage: true });
      if (ach.length) { total += ach.length; console.log(`${aid} ${mid}/${et} · ${k}`); ach.forEach(x => console.log("   " + x));
        if (FOTOS) await p.screenshot({ path: `${FOTOS}/${aid}-${mid}-${et}-${k}.png`, fullPage: true }); }
    }
    await p.context().close();
  }
  await b.close(); console.log(`📱 ${aid}: ${telas} telas abertas (PC + celular) · ${total} achado(s)`);
})();
