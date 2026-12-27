/* 🔎 PENTE-FINO DO VISUAL (27/12/2026). O professor viu a caixa de ferramentas antiga voltar e perguntou: "quem garante que não está acontecendo em outras coisas?"
   Abre as telas do portal no simulador em 3 tamanhos (PC sem tela cheia 1366×641, PC 1366×768 e celular 390×844) e lista:
     LETRA   texto difícil de ler (contraste abaixo de 4,5; letra grande abaixo de 3)
     ANTIGO  peça colorida que fica IGUAL com o visual novo ligado ou desligado (não ganhou o visual novo)
     COBERTO botão que não dá para tocar porque outra peça está por cima
     SUMIU   botão que aparece num tamanho de PC e some no outro
     LARGO   a página rola para o lado
   Uso (dentro de ferramentas/aula-simulada, com o servidor ligado): SIM_URL=http://localhost:8930 PARTE=aluno|prof|janelas node ../telas/pente-fino.js
   Saída: /tmp/pente-<parte>.json e fotos em /tmp/pente-<parte>-<tela>-<tamanho>.png */
const { chromium } = require("playwright"), T = require("../aula-simulada/turma.js"), fs = require("fs");
const PARTE = process.env.PARTE || "aluno", TAM = { baixa: [1366, 641], pc: [1366, 768], cel: [390, 844] }, R = {}, hj = T.hoje(), AP = "informatica-9ano-4bim";
const MEDE = require("./pente-medir.js");
const ANTIGO = () => { const E = [...document.querySelectorAll("button, .btn, a, div, section, nav, header, summary, span, td, th, li, p, i, aside, input, select, dialog")].filter(e => { const r = e.getBoundingClientRect(); return r.width > 24 && r.height > 14 && e.checkVisibility(); }), K = ["backgroundColor", "backgroundImage", "borderTopColor", "borderRadius", "boxShadow", "fontFamily", "color"], le = () => E.map(e => { const s = getComputedStyle(e); return K.map(k => s[k]).join("¦"); });
  const st = document.createElement("style"); st.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}"; document.head.appendChild(st); const h = document.documentElement, tinha = h.classList.contains("vn"); h.classList.add("vn"); const a = le(); h.classList.remove("vn"); const b = le(); h.classList.toggle("vn", tinha); st.remove();
  const o = {}; E.forEach((e, i) => { if (a[i].split("¦").slice(0, 5).join() !== b[i].split("¦").slice(0, 5).join()) return; const [bg, im] = a[i].split("¦"), cor = (im !== "none" && !/url/.test(im) ? im : bg).match(/[\d.]+/g) || []; const v = cor.slice(0, 3).map(Number); if (cor[3] === "0" || v.length < 3) return; const mx = Math.max(...v), mn = Math.min(...v); if (mx - mn < 60) return; const c = e.tagName.toLowerCase() + [...e.classList].slice(0, 2).map(x => "." + x).join(""); (o[c] = o[c] || { n: 0, cor: (im !== "none" ? im.slice(0, 70) : bg), tx: (e.innerText || "").replace(/\s+/g, " ").slice(0, 30) }).n++; }); return o; };
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const ver = async (p, tela, fn, tams) => { for (const k of tams || Object.keys(TAM)) { const [w, h] = TAM[k]; await p.setViewportSize({ width: w, height: h }); if (fn) await fn(); await p.waitForTimeout(450); const m = await p.evaluate(MEDE).catch(e => ({ erro: String(e).slice(0, 200) })); await p.screenshot({ path: `/tmp/pente-${PARTE}-${tela}-${k}.png` }).catch(() => {}); if (k === "pc") m.antigo = await p.evaluate(ANTIGO).catch(() => ({})); (R[tela] = R[tela] || {})[k] = m; } };
  const S = require("./pente-telas.js"); await S[PARTE]({ b, T, ver, hj, AP, R });
  const res = {}; for (const [t, x] of Object.entries(R)) { const r = {}; for (const [k, m] of Object.entries(x)) { for (const [q, v] of Object.entries(m.letra || {})) (r.LETRA = r.LETRA || {})[q] = Object.assign({ em: k }, v); for (const [q, v] of Object.entries(m.coberto || {})) (r.COBERTO = r.COBERTO || {})[q] = v + " @" + k; if (m.largo) (r.LARGO = r.LARGO || {})[k] = m.largo; if (m.erro) (r.ERRO = r.ERRO || {})[k] = m.erro; }
    if (x.pc && x.pc.antigo && Object.keys(x.pc.antigo).length) r.ANTIGO = x.pc.antigo; if (x.pc && x.baixa && x.pc.bots && x.baixa.bots) { const f = (A, B) => [...new Set(A)].filter(y => !B.includes(y)); const s1 = f(x.pc.bots, x.baixa.bots), s2 = f(x.baixa.bots, x.pc.bots); if (s1.length || s2.length) r.SUMIU = { soNoAlto: s1.slice(0, 8), soNoBaixo: s2.slice(0, 8) }; } if (Object.keys(r).length) res[t] = r; }
  fs.writeFileSync(`/tmp/pente-${PARTE}.json`, JSON.stringify({ telas: Object.keys(R), res }, null, 1)); console.log(PARTE, Object.keys(R).length + " telas;", Object.entries(res).map(([t, r]) => t + ": " + Object.entries(r).map(([k, v]) => k + " " + (k === "SUMIU" ? v.soNoAlto.length + v.soNoBaixo.length : Object.keys(v).length)).join(", ")).join("\n  "));
  await b.close();
})().catch(e => { console.log("❌ " + e.stack); process.exit(1); });
