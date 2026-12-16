// mede a fluidez da rolagem na lista com a CPU desacelerada 4x e sem placa de vídeo (como uma G210 sem aceleração)
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js"); const fs = require("fs");
(async () => { const b = await chromium.launch({ args: ["--disable-gpu"] }); await T.semear({ "config/hoje_9A": null, "config/geral": { modoAula: false, salaEspera: false } });
  for (const css of (process.env.CSS || "dirD.css").split(",").concat("").reverse()) { const a = await T.aluno(b, 1, { width: 1366, height: 768 }); await a.evaluate(() => localStorage.setItem("pp-tema", "nenhum"));
    await a.goto(T.BASE + "/#/apostila/informatica-9ano-4bim"); await a.waitForTimeout(3000); if (css) await a.addStyleTag({ content: fs.readFileSync(css, "utf8") }); await a.waitForTimeout(1200);
    const cdp = await a.context().newCDPSession(a); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const r = await a.evaluate(() => new Promise(res => { const ts = []; let y = 0, dir = 1; const f = t => { ts.push(t); y += 40 * dir; if (y > 1200 || y < 0) dir *= -1; scrollTo(0, y); if (ts.length < 180) requestAnimationFrame(f); else { const d = ts.slice(1).map((x, i) => x - ts[i]); d.sort((p, q) => p - q); res({ fps: Math.round(1000 / (d.reduce((p, q) => p + q) / d.length)), pior: Math.round(d[Math.floor(d.length * .95)]) }); } }; requestAnimationFrame(f); }));
    console.log(css || "hoje", r); await a.context().close(); } await b.close(); })();
