/* 📘 Lê do portal (servidor da turma simulada ligado) as missões de 2027 de um bimestre, com as respostas da Tela da aula, e grava /tmp/guias/dados-<b>bim.json para o gerar_guia.py. Uso: NODE_PATH=/opt/npm-tools/node_modules node ferramentas/guias_2027/ler_portal.js 1 */
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js");
const bim = process.argv[2] || "1";
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const pg = await T.pagina(b, "x"); await pg.goto(T.BASE + "/"); await pg.waitForTimeout(1500);
  const r = await pg.evaluate(async (bim) => { const P = window.PORTAL, out = {}; const div = document.createElement("div"); document.body.appendChild(div);
    for (const s of ["6","7","8","9"]) { const aid = `informatica-${s}ano-2027-${bim}bim`; await P.carregarApostila(aid); const C = P.conteudo[aid]; const R = P.roteiros[aid] || {};
      const ap = { aid, missoes: [] };
      for (const m of C.missoes) { await P.aula.render(div, aid, m.id, null, null); const r = (P.roteiros[aid]||{})[m.id] || {};
        const grupos = [...div.querySelectorAll("#aula-resp details.aula-nivel")].map(d => ({ rot: d.querySelector("summary").innerText.trim(),
          ats: [...d.querySelectorAll(".aula-resp")].map(x => { const c = x.cloneNode(true); c.querySelectorAll("details").forEach(z => z.remove()); const tit = (c.querySelector(".aula-resp-tit")||{}).textContent || ""; const t0 = c.querySelector(".aula-resp-tit"); if (t0) t0.remove();
            c.querySelectorAll("li,p,br,tr").forEach(e => e.insertAdjacentText("afterend", "\n")); c.querySelectorAll("td,th").forEach(e => e.insertAdjacentText("afterend", " | "));
            return { tit: tit.trim(), prof: x.classList.contains("prof"), txt: c.textContent.split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean) }; }) }));
        ap.missoes.push({ id: m.id, icone: m.icone, titulo: m.titulo, objetivo: m.objetivo || "", ondeUso: m.ondeUso, palavras: (()=>{ const d=document.createElement("div"); d.innerHTML=[].concat(m.comecar||[]).map(x=>typeof x==="string"?x:JSON.stringify(x)).join(" "); return d.textContent.split(/\s+/).filter(w=>/[A-Za-zÀ-ú0-9]/.test(w)).length; })(), video: ((P.videosMissao||{})[aid]||{})[m.id] || null, resumo: m.resumo, alertas: m.alertas, keys: Object.keys(m), datas: r.datas || "", onde: r.onde || null, atencao: r.atencao || [], termos: (m.termos||[]).map(t => t.termo || t.t || t[0] || JSON.stringify(t).slice(0,40)), grupos });
      }
      out[s] = ap; }
    return out; }, bim);
  require("fs").mkdirSync("/tmp/guias", { recursive: true }); require("fs").writeFileSync(`/tmp/guias/dados-${bim}bim.json`, JSON.stringify(r, null, 1));
  console.log("erros", pg.erros); await b.close(); })();
