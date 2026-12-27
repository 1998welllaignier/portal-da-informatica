/* 🔎📚 PENTE-FINO DO CONTEÚDO (27/12/2026). O professor pediu certeza: abre TODA página de TODA missão das apostilas, como aluno,
   no PC sem tela cheia (1366×641) e no celular (390×844), e lista só o que está errado:
     ERRO    erro de JavaScript ou página que não abriu
     TEXTO   "undefined", "NaN", "[object Object]", ${...} ou marcação sobrando na tela
     IMAGEM  figura que não carregou ou desenho vazio
     LARGO   a página rola para o lado · VAZA   peça que passa da borda da tela · CORTADO  texto cortado dentro da caixa
     VAZIA   página ou atividade sem nada dentro
     LETRA   contraste abaixo de 4,5 (3 em letra grande) · COBERTO  botão que não dá para tocar
     MENU    o menu da missão não coube (solto) na tela baixa
   Uso (dentro de ferramentas/aula-simulada, com o servidor ligado): SIM_URL=http://localhost:8930 AP="informatica-9ano-2027-1bim outra…" NOME=a node ../telas/pente-conteudo.js
   Saída: /tmp/conteudo-<NOME>.json, uma linha por problema na tela e fotos dos problemas em /tmp/conteudo-<apostila>-<missão>-<página>-<tamanho>.png */
const { chromium } = require("playwright"), T = require("../aula-simulada/turma.js"), fs = require("fs"), MEDE = require("./pente-medir.js");
const APS = (process.env.AP || "").split(/\s+/).filter(Boolean), NOME = process.env.NOME || "x", TAM = { baixa: [1366, 641], cel: [390, 844] }, R = [], CONTA = { paginas: 0, atividades: 0, medidas: 0 };
const EXTRA = () => {
  const o = { texto: [], imagem: [], vaza: [], cortado: [], vazia: [], menu: "" }, pag = document.querySelector(".mis-pag"); if (!pag) return { semPagina: (document.querySelector("#app, main") || document.body).innerText.slice(0, 140) };
  const curto = e => e.tagName.toLowerCase() + [...e.classList].slice(0, 2).map(c => "." + c).join(""), dono = e => { const a = e.closest(".atv"); return a ? (a.querySelector("h2,h3") || a).innerText.trim().slice(0, 45) + " › " : ""; };
  const w = document.createTreeWalker(pag, NodeFilter.SHOW_TEXT); let t; while (t = w.nextNode()) { const p = t.parentElement; if (!p || p.closest("script, style, code, pre, textarea, .blocklyDiv")) continue; const x = t.nodeValue; if (/\bundefined\b|\bNaN\b|\[object |\$\{|&lt;\/?\w+&gt;|<\/?(b|i|strong|em|br|p|span)\b/.test(x) && p.checkVisibility()) o.texto.push(dono(p) + x.trim().slice(0, 90)); }
  pag.querySelectorAll("img").forEach(i => { if (i.checkVisibility() && i.complete && !i.naturalWidth && !/ytimg|youtube/.test(i.src)) o.imagem.push(dono(i) + (i.getAttribute("src") || "sem src").slice(0, 90)); });
  pag.querySelectorAll("svg").forEach(s => { if (!s.childElementCount && s.checkVisibility()) o.imagem.push(dono(s) + "desenho vazio " + curto(s.parentElement)); });
  const rola = e => { let p = e.parentElement; while (p && p !== document.body) { const s = getComputedStyle(p); if (/auto|scroll|hidden|clip/.test(s.overflowX)) return true; p = p.parentElement; } return false; };
  pag.querySelectorAll("*").forEach(e => { if (e.closest("svg") && e.tagName.toLowerCase() !== "svg") return; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || !e.checkVisibility()) return;
    if ((r.right > innerWidth + 3 || r.left < -3) && !rola(e) && getComputedStyle(e).position !== "fixed" && o.vaza.length < 4) o.vaza.push(dono(e) + curto(e) + " " + Math.round(r.left) + "–" + Math.round(r.right));
    if (/BUTTON|TD|TH|H1|H2|H3|LABEL|P|LI/.test(e.tagName) && e.innerText && e.innerText.trim()) { const s = getComputedStyle(e); if (/hidden|clip/.test(s.overflowX + s.overflowY) && (e.scrollWidth > e.clientWidth + 4 || e.scrollHeight > e.clientHeight + 6) && s.webkitLineClamp === "none" && o.cortado.length < 4) o.cortado.push(dono(e) + curto(e) + " “" + e.innerText.trim().slice(0, 40) + "”"); } });
  if ((pag.querySelector("#pag-corpo") || pag).innerText.trim().length < 15) o.vazia.push("página sem texto");
  pag.querySelectorAll(".atv").forEach(a => { const c = a.querySelector(".atv-corpo") || a; if (!c.innerText.trim() && !c.querySelector("canvas, svg, img, input, iframe, video")) o.vazia.push(dono(a) + "atividade vazia"); });
  const n = document.querySelector(".mis-nav"); if (n && innerWidth > 900 && n.classList.contains("solta")) o.menu = "menu solto (" + n.offsetHeight + " px)"; o.n = pag.querySelectorAll(".atv").length; return o; };
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); await T.semear({ "config/geral": { modoAula: false, salaEspera: false }, "config/tema": { modo: "nenhum" }, "config/hoje_9A": null });
  const p = await T.professor(b, "#/painel", { width: 1366, height: 641 });
  const falha = (ap, m, pg, tam, tipo, x) => { R.push({ ap, m, pg, tam, tipo, x }); console.log(`${tipo} ${ap.replace("informatica-", "")} ${m}/${pg} @${tam} ${x}`); };
  for (const ap of APS) { p.erros.length = 0; await p.goto(T.BASE + "/#/testar/" + ap); await p.waitForFunction(a => window.PORTAL && PORTAL.conteudo && PORTAL.conteudo[a] && /#\/(apostila|missao)\//.test(location.hash), ap, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(700); await T.fecharJanelas(p);
    const ms = await p.evaluate(a => ((PORTAL.conteudo[a] || {}).missoes || []).map(m => m.id), ap).catch(() => []); if (!ms.length) { falha(ap, "-", "-", "-", "ERRO", "apostila não abriu"); continue; }
    for (const m of ms) { const pgs = await p.evaluate(([a, m]) => { try { return PORTAL.montarMissao(a, m).pages.map(x => ({ id: x.id, tipo: x.tipo })); } catch (e) { return "ERRO " + e.message; } }, [ap, m]);
      if (typeof pgs === "string") { falha(ap, m, "-", "-", "ERRO", pgs); continue; }
      for (const pg of pgs) { if (process.env.SO_PG && !process.env.SO_PG.split(",").includes(pg.id) && !process.env.SO_PG.split(",").includes(m + "/" + pg.id)) continue; p.erros.length = 0; CONTA.paginas++;
        // tudo feito, menos a página que vai abrir: ela aparece como o aluno a encontra, ainda por fazer
        await p.evaluate(([a, m, id]) => { const P = PORTAL, { pages } = P.montarMissao(a, m), g = P.getProg(a); g.visitas = g.visitas || {}; pages.forEach(x => { if (x.tipo === "leitura") g.visitas[m + "/" + x.id] = Date.now(); (x.atividades || []).forEach(y => { if (x.id === id) delete g.atv[y.id]; else g.atv[y.id] = { status: "certo", quando: Date.now() }; }); }); P.setProg(a, g); }, [ap, m, pg.id]);
        await p.setViewportSize({ width: 1366, height: 641 }); await p.evaluate(h => { if (location.hash === h) dispatchEvent(new HashChangeEvent("hashchange")); else location.hash = h; }, `#/missao/${ap}/${m}/${pg.id}`);
        await p.waitForFunction(id => { const a = document.querySelector(".mis-nav a.atual"); return a && a.getAttribute("href").endsWith("/" + id); }, pg.id, { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(420);
        await p.evaluate(() => { document.querySelectorAll("dialog[open]").forEach(d => d.close()); document.querySelectorAll(".cx-balao, .toast, .atv-ler-meio").forEach(x => x.remove()); if (!document.getElementById("z-pente")) { const s = document.createElement("style"); s.id = "z-pente"; s.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}.atv-lendo *{opacity:1!important}"; document.head.appendChild(s); } });
        for (const [k, [w, h]] of Object.entries(TAM)) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(160); if (k === "baixa") await p.evaluate(() => dispatchEvent(new Event("resize"))); CONTA.medidas++;
          const e = await p.evaluate(EXTRA).catch(x => ({ semPagina: "medição: " + String(x).slice(0, 120) })), antes = R.length;
          if (e.semPagina != null) { falha(ap, m, pg.id, k, "ERRO", "não abriu: " + e.semPagina.replace(/\s+/g, " ")); await p.screenshot({ path: `/tmp/conteudo-${ap}-${m}-${pg.id}-${k}.png` }).catch(() => {}); continue; }
          if (k === "baixa") CONTA.atividades += e.n; const me = await p.evaluate(MEDE).catch(() => ({ letra: {}, coberto: {} }));
          for (const [t, c] of [["texto", "TEXTO"], ["imagem", "IMAGEM"], ["vaza", "VAZA"], ["cortado", "CORTADO"], ["vazia", "VAZIA"]]) e[t].forEach(x => falha(ap, m, pg.id, k, c, x)); if (e.menu) falha(ap, m, pg.id, k, "MENU", e.menu); if (me.largo) falha(ap, m, pg.id, k, "LARGO", me.largo + " px");
          for (const [q, v] of Object.entries(me.letra)) if (!/a\.atual|\.mn-rot/.test(q)) falha(ap, m, pg.id, k, "LETRA", `${v.k} ${v.px}px “${v.tx}” ${q}`);
          for (const [q, v] of Object.entries(me.coberto || {})) if (!/topbar|trilho|cx-|tb-|plb|rodape/.test(v)) falha(ap, m, pg.id, k, "COBERTO", q + " por " + v);
          if (R.slice(antes).some(x => !/LETRA/.test(x.tipo))) await p.screenshot({ path: `/tmp/conteudo-${ap}-${m}-${pg.id}-${k}.png` }).catch(() => {}); }
        if (process.env.FOTOS) for (const [k, [w, h]] of Object.entries(TAM)) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(200); await (await p.$("main") || p).screenshot({ path: `${process.env.FOTOS}/${ap.replace("informatica-", "")}-${m}-${pg.id}-${k}.png` }).catch(() => {}); }   // SO_PG="bonus,rv/turbo" escolhe as páginas; FOTOS=/pasta guarda a foto inteira
        p.erros.forEach(x => falha(ap, m, pg.id, "-", "ERRO", x.slice(0, 200))); } }
    console.log(`— ${ap}: ${ms.length} missões vistas`); fs.writeFileSync(`/tmp/conteudo-${NOME}.json`, JSON.stringify({ CONTA, R })); }
  console.log("FIM", JSON.stringify(CONTA), R.length + " apontamentos"); await b.close();
})().catch(e => { console.log("❌ " + e.stack); process.exit(1); });
