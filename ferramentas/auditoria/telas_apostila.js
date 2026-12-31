#!/usr/bin/env node
/* ============================================================
   📱 TELAS DA APOSTILA (23/12/2026, 🎬; ideia da medição do 💻 em ferramentas/levantamento/verificar-telas.js)
   Abre, como ALUNO DA SÉRIE da apostila, cada página de cada missão (Lembra?, Para começar, Mão na massa, Básico,
   Desafio, Turbo, Onde eu uso, Fechamento, O que significa?) no notebook do professor (1279×585), no PC da sala
   (1366×768) e no celular (390×844) e mede:
     ↔️ vaza para o lado · 🖼️ imagem quebrada · 💥 erro de JavaScript ou arquivo que não abre · 📭 página vazia (sem texto)
     ✂️ texto cortado · 👁️ texto sem contraste para ler · 🔘 botão coberto por outra coisa (31/12/2026, 💻)
   Uso: (cd ferramentas/aula-simulada && node servidor.js 8790 &)
        SIM_URL=http://localhost:8790 node ferramentas/auditoria/telas_apostila.js <id-da-apostila> [--fotos pasta [--amostra]]
   ============================================================ */
process.chdir(__dirname + "/../levantamento");
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js"); const fs = require("fs");
const aid = process.argv[2], FOTOS = (process.argv.indexOf("--fotos") > 0 && process.argv[process.argv.indexOf("--fotos") + 1]) || "";
const serie = (aid.match(/informatica-(\d)ano/) || [])[1];
const ETAPAS = ["lembra", "comecar", "pratica", "basico", "desafio", "turbo", "onde", "fechar", "termos"];
const O = require("../aula-simulada/olho.js"), VPS = { nb: { width: 1279, height: 585 }, pc: { width: 1366, height: 768 }, cel: { width: 390, height: 844 } };
const esp = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined });
  if (FOTOS) fs.mkdirSync(FOTOS, { recursive: true });
  const C = {}; global.window = global; global.PORTAL = { registrarConteudo: (i, d) => C[i] = d, registrarAtividades() {} }; require("../../dados/conteudo/" + aid + ".js");
  const missoes = (C[aid].missoes || []).map(m => m.id);
  let total = 0, telas = 0;
  for (const [k, vp] of Object.entries(VPS)) {
    const p = await T.pagina(b, "aluno", vp), erros = [];
    p.on("pageerror", e => erros.push(e.message)); p.on("console", m => { if (m.type() === "error" && !/ERR_FAILED|ERR_TUNNEL|ERR_BLOCKED|Failed to load/.test(m.text())) erros.push("console: " + m.text()); }); p.on("response", r => { if (r.status() >= 400 && r.url().startsWith(T.BASE)) erros.push("não abriu (" + r.status() + "): " + r.url().slice(T.BASE.length, T.BASE.length + 100)); });
    await p.addInitScript(s => { try { localStorage.setItem("pp-tema", "nenhum"); sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: s, turma: s + "A", modo: "sozinho", nomes: ["Ana Teste Souza"], apelidos: [""], avatares: [{ tipo: "f" }], teste: true, entrou: Date.now() })); } catch (e) {} }, serie);
    for (const mid of missoes) for (const et of ETAPAS) {
      const h = `#/missao/${aid}/${mid}/${et}`; erros.length = 0;
      await p.goto(T.BASE + "/" + h); await esp(1200);
      const r = await p.evaluate(et => {
        const fechar = [...document.querySelectorAll("button")].filter(x => /OK, entendi|Entendi|Fechar|Li e aprendi/.test(x.textContent) && x.offsetParent); fechar.slice(0, 2).forEach(x => x.click());
        const etapaCerta = location.hash.endsWith("/" + et);
        const vaza = []; if (document.documentElement.scrollWidth > innerWidth + 2) vaza.push(`página com ${document.documentElement.scrollWidth}px numa tela de ${innerWidth}`);
        document.querySelectorAll("main *").forEach(el => { const r = el.getBoundingClientRect(); const rola = () => { for (let q = el.parentElement; q && q.tagName !== "MAIN"; q = q.parentElement) if (/auto|scroll/.test(getComputedStyle(q).overflowX)) return true; return false; };   // tabela que rola dentro da própria caixa está certa
          if (r.width && r.right > innerWidth + 4 && !rola() && getComputedStyle(el).position !== "fixed" && !el.closest("[style*=overflow], .tabela-rola, .rola, pre, .blk-area, .blocklyDiv, .injectionDiv")) vaza.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} vai até ${Math.round(r.right)}px: "${(el.innerText || "").trim().slice(0, 50)}"`); });
        const imgs = [...document.querySelectorAll("main img")].filter(im => im.complete && im.naturalWidth === 0 && im.src).map(im => im.src.slice(-70));
        const txt = (document.querySelector("main") || document.body).innerText.trim().length;
        return { etapaCerta, vaza: [...new Set(vaza)].slice(0, 4), imgs, vazia: txt < 40 };
      }, et);
      if (!r.etapaCerta) continue; telas++;
      /* passeia pela página: abre o que está recolhido, carrega as imagens preguiçosas e confere cada botão no meio da tela */
      const m = await p.evaluate(async () => { const M = document.querySelector("main") || document.body, vis = e => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden"; M.querySelectorAll(".atv-ler-ok").forEach(b => b.click()); await new Promise(ok => setTimeout(ok, 500)); M.querySelectorAll("details:not([open])").forEach(d => { d.open = true; });
        const nome = e => `${e.tagName.toLowerCase()}.${String(e.className && e.className.baseVal != null ? e.className.baseVal : e.className).split(" ").slice(0, 2).join(".")} "${(e.innerText || e.value || "").trim().replace(/\s+/g, " ").slice(0, 45)}"`;
        const corta = [], cobre = []; M.querySelectorAll("*").forEach(e => { if (e.closest("svg,.blocklyDiv,.injectionDiv,[aria-hidden=true],canvas") || !vis(e)) return; if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return;
          const R = document.createRange(); let dir = -Infinity, baixo = -Infinity; e.childNodes.forEach(n => { if (n.nodeType === 3 && n.nodeValue.trim()) { R.selectNodeContents(n); const c = R.getBoundingClientRect(); dir = Math.max(dir, c.right); baixo = Math.max(baixo, c.bottom); } });   // onde o TEXTO termina, não a caixa
          for (let q = e, i = 0; q && q !== M && i < 5; i++, q = q.parentElement) { const z = getComputedStyle(q), c = q.getBoundingClientRect(); if (/auto|scroll/.test(z.overflowX + z.overflowY)) break; if (c.width > 4 && (/hidden|clip/.test(z.overflowX) && dir > c.right + 3 || /hidden|clip/.test(z.overflowY) && baixo > c.bottom + 5)) { corta.push(nome(e)); break; } } });
        for (const b of M.querySelectorAll("button,select,input:not([type=hidden]),a.btn,summary")) { if (!vis(b) || b.disabled || b.closest(".blocklyDiv,.injectionDiv")) continue; b.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); const c = b.getBoundingClientRect(); if (c.width < 6 || c.height < 6) continue; const x = c.left + c.width / 2, y = c.top + c.height / 2; if (x < 0 || x > innerWidth) { cobre.push("fora da tela: " + nome(b)); continue; } const tampa = [[.5, .5], [.08, .5], [.92, .5], [.5, .2], [.5, .8]].map(([k, z]) => document.elementFromPoint(c.left + c.width * k, c.top + c.height * z)).find(t => t && !b.contains(t) && !t.contains(b) && !(b.labels && [...b.labels].some(l => l.contains(t))));   // meio e beiradas
          if (tampa && !(b.closest(".atv") && /Começar o simulador/.test((tampa.closest("button,div") || tampa).innerText || ""))) cobre.push(nome(b) + " por " + nome(tampa)); }
        for (const im of M.querySelectorAll("img")) { im.scrollIntoView({ block: "center", behavior: "instant" }); if (!im.complete) await Promise.race([new Promise(ok => { im.onload = im.onerror = ok; }), new Promise(ok => setTimeout(ok, 2500))]); }
        const imgs = [...M.querySelectorAll("img")].filter(im => im.src && im.naturalWidth === 0 && !/ytimg/.test(im.src)).map(im => im.src.slice(-70)); scrollTo(0, 0); return { corta: [...new Set(corta)].slice(0, 5), cobre: [...new Set(cobre)].slice(0, 5), imgs }; });
      m.imgs.forEach(x => { if (!r.imgs.includes(x)) r.imgs.push(x); }); const leg = await p.evaluate(() => { const a = document.querySelector(".mn-trilha .atual .mn-rot"); return a ? a.textContent.trim().slice(0, 40) : "\u0000"; }).then(async at => (await O.legivel(p, "main")).filter(x => !x.startsWith(at)).slice(0, 5));
      const ach = [...r.vaza.map(x => "↔️ " + x), ...r.imgs.map(x => "🖼️ imagem quebrada " + x), ...m.corta.map(x => "✂️ cortado: " + x), ...m.cobre.map(x => "🔘 coberto: " + x), ...leg.map(x => "👁️ pouco contraste: " + x), ...(r.vazia ? ["📭 página quase vazia"] : []), ...[...new Set(erros)].map(x => "💥 " + x.slice(0, 140))];
      if (FOTOS && process.argv.includes("--amostra") && et === "pratica" && mid === missoes[0]) await p.screenshot({ path: `${FOTOS}/amostra-${aid}-${k}.png`, fullPage: true });
      if (ach.length) { total += ach.length; console.log(`${aid} ${mid}/${et} · ${k}`); ach.forEach(x => console.log("   " + x));
        if (FOTOS) await p.screenshot({ path: `${FOTOS}/${aid}-${mid}-${et}-${k}.png`, fullPage: true }); }
    }
    await p.context().close();
  }
  await b.close(); console.log(`📱 ${aid}: ${telas} telas abertas (notebook, PC e celular) · ${total} achado(s)`);
})();
