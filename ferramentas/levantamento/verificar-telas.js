/* 🔎 Verificador automático de telas (23/12/2026, 💻 Claude Code; nasceu na varredura do 🖥️ Servidor da turma).
   O olho deixa passar o que este programa mede em toda letra e todo botão da tela:
   - 🌗 CONTRASTE: texto com menos de 3:1 contra o fundo de verdade (o primeiro fundo opaco atrás dele);
   - ↔️ VAZA PARA O LADO: a página ou uma caixa mais larga que a tela (rolagem de lado no celular);
   - 🔤 LETRA PEQUENA: texto visível com menos de 13 px;
   - 👆 BOTÃO PEQUENO: botão ou link com menos de 32 × 32 px (dedo de criança no celular);
   - 🖼️ IMAGEM QUEBRADA: <img> que não carregou;
   - 🌐 ARQUIVO QUE FALHOU: pedido de rede com erro (404, bloqueado);
   - 💥 ERRO DE JAVASCRIPT no console.
   Uso (com o simulador da aula ligado: cd ferramentas/aula-simulada && node servidor.js 8790):
     SIM_URL=http://localhost:8790 node ferramentas/levantamento/verificar-telas.js "#/apostilas" "#/apostila/informatica-9ano-4bim" "#/missao/informatica-9ano-4bim/m3/basico"
   Opções: VISUAL=0 (visual antigo) · CEL=0 (só PC) · FOTOS=pasta/ (guarda a foto de cada tela) · QUEM=aluno|prof
   Limites conhecidos: fundo em degradê vai para “contraste incerto” (o programa não sabe a cor exata atrás da letra);
   fundo translúcido (rgba fraco) é pulado e conta o fundo de trás. Confira sempre na foto antes de “consertar”. */
process.chdir(__dirname);
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js"); const fs = require("fs");
const HASHES = process.argv.slice(2), FOTOS = process.env.FOTOS || "", QUEM = process.env.QUEM || "aluno";
const VPS = Object.assign({ pc: { width: 1366, height: 768 } }, process.env.CEL === "0" ? {} : { cel: { width: 390, height: 844 } });
const esp = ms => new Promise(r => setTimeout(r, ms));
if (!HASHES.length) { console.log('Diga as telas: node verificar-telas.js "#/apostilas" "#/apostila/<id>" …'); process.exit(1); }
async function medir(p) {
  return p.evaluate(() => {
    const rgb = s => { const m = String(s).match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
    const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const fundo = el => { for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e);
        if (cs.backgroundImage && cs.backgroundImage !== "none" && !/url\(/.test(cs.backgroundImage)) { const c = cs.backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,6}/gi); if (c && rgb(c[0])[3] !== 0) return Object.assign(rgb(c[0]), { grad: true }); }
        const c = rgb(cs.backgroundColor); if (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent" && (c[3] === undefined || c[3] > .6)) return c; }
      return [255, 255, 255]; };
    const nome = el => { const c = []; for (let e = el; e && e !== document.body && c.length < 3; e = e.parentElement) c.push(e.tagName.toLowerCase() + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "")); return c.join(" < "); };
    const vis = el => { if (!el || !el.offsetParent && getComputedStyle(el).position !== "fixed") return false; const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity < .2) return false; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 && r.bottom > 0; };
    const out = { contraste: [], incerto: [], pequena: [], botao: [], vaza: [], imagem: [] };
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t.length < 2 || !/[a-zA-ZÀ-ú0-9]/.test(t)) continue; const el = n.parentElement; if (!vis(el)) continue;
      const cs = getComputedStyle(el), fg = rgb(cs.color), bg = fundo(el), L1 = lum(fg), L2 = lum(bg), c = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
      if (c < 3) out[bg.grad ? "incerto" : "contraste"].push(`${c.toFixed(1)}:1 "${t.slice(0, 40)}" ← ${nome(el)} (letra rgb(${fg.slice(0, 3)}) · fundo rgb(${bg.slice(0, 3)}))`);
      if (parseFloat(cs.fontSize) < 13) out.pequena.push(`${cs.fontSize} "${t.slice(0, 40)}" ← ${nome(el)}`); }
    document.querySelectorAll("button, a[href], [role=button], input, select").forEach(el => { if (!vis(el)) return; const r = el.getBoundingClientRect(); if (r.width < 32 || r.height < 32) out.botao.push(`${Math.round(r.width)}×${Math.round(r.height)} "${(el.innerText || el.value || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" ← ${nome(el)}`); });
    if (document.documentElement.scrollWidth > innerWidth + 2) out.vaza.push(`a página tem ${document.documentElement.scrollWidth} px de largura numa tela de ${innerWidth}`);
    document.querySelectorAll("body *").forEach(el => { if (!vis(el)) return; const r = el.getBoundingClientRect(); if (r.right > innerWidth + 4 && getComputedStyle(el).position !== "fixed" && !el.closest("[style*=overflow], .tabela-rola, table")) out.vaza.push(`passa ${Math.round(r.right - innerWidth)} px da tela ← ${nome(el)}`); });
    out.vaza = [...new Set(out.vaza)].slice(0, 12);
    document.querySelectorAll("img").forEach(im => { if (im.complete && im.naturalWidth === 0 && im.src) out.imagem.push(im.src.slice(-80)); });
    for (const k in out) out[k] = [...new Set(out[k])]; return out; });
}
(async () => { const b = await chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined });
  let total = 0; if (FOTOS) fs.mkdirSync(FOTOS, { recursive: true });
  for (const h of HASHES) for (const [k, vp] of Object.entries(VPS)) {
    const p = await T.pagina(b, QUEM, vp), erros = [], rede = [];
    p.on("pageerror", e => erros.push(e.message)); p.on("console", m => { if (m.type() === "error") erros.push(m.text().slice(0, 160)); });
    p.on("requestfailed", r => { if (!/ytimg|gstatic|google|youtube|fonts\./.test(r.url())) rede.push(r.url().slice(-90)); }); p.on("response", r => { if (r.status() >= 400) rede.push(r.status() + " " + r.url().slice(-90)); });
    await p.addInitScript(v => { try { localStorage.setItem("pp-tema", "nenhum"); if (v === "0") localStorage.setItem("pp-visual-novo", "0");
      sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "9", turma: "9A", modo: "sozinho", nomes: ["Ana Teste Souza"], apelidos: [""], avatares: [{ tipo: "f" }], teste: true, entrou: Date.now() })); } catch (e) {} }, process.env.VISUAL || "1");
    await p.goto(T.BASE + "/" + h); await esp(3500);
    await p.evaluate(() => [...document.querySelectorAll("button")].filter(x => /OK, entendi|Entendi|Fechar|Li e aprendi/.test(x.textContent) && x.offsetParent).slice(0, 2).forEach(x => x.click())).catch(() => {}); await esp(500);
    const r = await medir(p); r.js = [...new Set(erros)]; r.rede = [...new Set(rede)];
    const nomes = { contraste: "🌗 contraste baixo", incerto: "🌗? contraste incerto (fundo em degradê: confira na foto)", vaza: "↔️ vaza para o lado", pequena: "🔤 letra pequena", botao: "👆 botão pequeno", imagem: "🖼️ imagem quebrada", rede: "🌐 arquivo que falhou", js: "💥 erro de JavaScript" };
    const n = Object.values(r).reduce((s, x) => s + x.length, 0); total += n;
    console.log(`\n=== ${h} · ${k} (${vp.width}×${vp.height}): ${n ? n + " achado(s)" : "✅ nada"}`);
    for (const [kk, t] of Object.entries(nomes)) if (r[kk].length) { console.log(`  ${t}: ${r[kk].length}`); r[kk].slice(0, 15).forEach(x => console.log("     " + x)); if (r[kk].length > 15) console.log(`     … e mais ${r[kk].length - 15}`); }
    if (FOTOS) await p.screenshot({ path: `${FOTOS}/${h.replace(/[^a-z0-9]+/gi, "_")}-${k}.png`, fullPage: true });
    await p.context().close(); }
  await b.close(); console.log(`\nTotal: ${total} achado(s). Confira cada um na foto antes de consertar (o programa mede; quem decide é você).`); })();
