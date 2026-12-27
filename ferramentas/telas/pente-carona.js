/* 🔎🚌 PENTE-FINO DE CARONA (27/12/2026): com PENTE=1, cada roteiro de teste leva o verificador junto. A cada espera do roteiro, se a tela mudou,
   mede: texto "undefined"/"NaN", imagem quebrada, página larga, letra apagada e botão coberto. Assim são vistas todas as telas por onde os testes passam
   (partidas inteiras, duelo, Trem, Revanche, prova, folhas). ALTURA=641 roda tudo na tela baixa do PC.
   Saída: /tmp/carona/<roteiro>.json e uma foto por estado novo em /tmp/carona/<roteiro>-<n>.png  ·  Resumo: python3 ferramentas/telas/pente-carona.py */
const fs = require("fs"), path = require("path"), MEDE = require("./pente-medir.js");
const nome = path.basename(process.argv[1] || "x", ".js").replace("roteiro-", ""), dir = "/tmp/carona", R = { erros: {}, estados: 0 }, vistos = new Set(); let n = 0;
const GERAL = () => { const o = {}, topo = [...document.querySelectorAll("dialog[open]")].pop() || document.body, w = document.createTreeWalker(topo, NodeFilter.SHOW_TEXT), curto = e => e.tagName.toLowerCase() + [...e.classList].slice(0, 2).map(c => "." + c).join(""); let t;
  while (t = w.nextNode()) { const p = t.parentElement; if (!p || p.closest("script, style, code, pre, textarea") || !p.checkVisibility()) continue; if (/\bundefined\b|\bNaN\b|\[object |\$\{|\bInvalid Date\b/.test(t.nodeValue)) o["TEXTO " + curto(p) + " “" + t.nodeValue.trim().slice(0, 70) + "”"] = 1; }
  document.querySelectorAll("img").forEach(i => { if (i.checkVisibility() && i.complete && !i.naturalWidth && !/ytimg|youtube|google/.test(i.src)) o["IMAGEM " + (i.getAttribute("src") || "").slice(0, 80)] = 1; }); return o; };
const ASSINA = () => { const d = [...document.querySelectorAll("dialog[open]")].pop(), r = d || document.querySelector(".pc-prof, .pc-aluno, .rl-cobre, .pr-jogo, .jg-tela, .pr-tela") || document.querySelector("#app, main") || document.body; return location.hash + "|" + r.className + "|" + [...r.querySelectorAll("[class]")].slice(0, 220).map(e => typeof e.className === "string" ? e.className.split(" ")[0] : "").filter((c, i, a) => a.indexOf(c) === i).join(","); };
async function olhar(pg) { try { if (pg.isClosed()) return; const a = await pg.evaluate(ASSINA); if (vistos.has(a)) return; vistos.add(a); R.estados++; const hash = a.split("|")[0], m = await pg.evaluate(MEDE), g = await pg.evaluate(GERAL), novos = [];
  const add = (k, v) => { if (!R.erros[k]) { R.erros[k] = { v, hash, foto: n }; novos.push(k); } };
  Object.keys(g).forEach(k => add(k, 1)); if (m.largo) add("LARGO " + hash.replace(/[\w-]*\d[\w-]*/g, "#"), m.largo); Object.entries(m.letra).forEach(([q, v]) => add("LETRA " + q, v)); Object.entries(m.coberto).forEach(([q, v]) => add("COBERTO " + q, v));
  if (n < 60) await pg.screenshot({ path: `${dir}/${nome}-${n}.png`, animations: "allow", timeout: 4000 }).catch(() => {}); n++; } catch (e) {} }
function ligar(pg) { fs.mkdirSync(dir, { recursive: true }); const real = pg.waitForTimeout.bind(pg); pg.waitForTimeout = async ms => { const t = Date.now(); if (ms >= 350) { await real(Math.min(ms, 350)); await olhar(pg); } const r = ms - (Date.now() - t); if (r > 0) await real(r); };
  const iv = setInterval(() => { if (pg.isClosed()) return clearInterval(iv); olhar(pg); }, 2500); iv.unref(); }   // os roteiros dos jogos em grupo esperam por fora da página
process.on("exit", () => { if (process.env.PENTE) try { fs.writeFileSync(`${dir}/${nome}.json`, JSON.stringify(R)); } catch (e) {} });
module.exports = { ligar };
