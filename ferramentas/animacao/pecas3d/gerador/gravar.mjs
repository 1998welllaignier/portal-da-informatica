// Grava peças 3D em arquivos .js prontos para o vídeo.
//   node gravar.mjs mouse,cabo          grava essas peças em ../   (sem nome = todas; umas 5 min)
//   node gravar.mjs mouse --amostra     só 1 posição, em amostra/mouse.webp, para olhar antes
// Usa o playwright que os vídeos já usam (ou o puppeteer-core, se for o que houver) e o Chrome de MG_CHROME ou /usr/bin/google-chrome.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { execSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const AQUI = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), amostra = args.includes("--amostra"), nomes = (args.find(a => !a.startsWith("--")) || "").split(",").filter(Boolean);
const acha = m => { for (const de of [AQUI, process.env.MG || "/home/claude/mg-styles-15", ...(process.env.NODE_PATH || "").split(":").filter(Boolean).map(p => path.dirname(p)), path.dirname(execSync("npm root -g").toString().trim())]) try { return createRequire(path.join(de, "x.js"))(m); } catch {} return null; };
const pw = acha("playwright") || acha("playwright-core"), pp = pw ? null : acha("puppeteer-core"); if (!pw && !pp) { console.error("falta o playwright (rode ferramentas/preparar_maquina.sh)"); process.exit(1); }
const cfg = { executablePath: process.env.MG_CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] };
const nav = pw ? await pw.chromium.launch(cfg) : await (pp.default || pp).launch({ ...cfg, headless: "shell", protocolTimeout: 600000 });
const pg = await nav.newPage(); let erros = 0; pg.on("pageerror", e => { erros++; console.error("ERRO", e.message); }); pg.on("console", m => { if (m.type() === "error") { erros++; console.error(m.text().slice(0, 500)); } });
await pg.goto("file://" + path.join(AQUI, "gravador.html")); await pg.waitForFunction("window.__pronto === true"); if (amostra) await pg.evaluate("window.__so = true");
const todas = await pg.evaluate("LISTA"), errados = nomes.filter(n => !todas.includes(n)); if (errados.length) { console.error("não está na LISTA do pecas.src.js:", errados.join(", "), "| existem:", todas.join(", ")); await nav.close(); process.exit(1); }
for (const n of nomes.length ? nomes : todas) { const R = await pg.evaluate(n => gravaPeca(n), n);
  if (amostra) { fs.mkdirSync(path.join(AQUI, "amostra"), { recursive: true }); fs.writeFileSync(path.join(AQUI, "amostra", n + ".webp"), Buffer.from(R.saida[0].split(",")[1], "base64")); }
  else fs.writeFileSync(path.join(AQUI, "..", n + ".js"), `(window.PECAS3D = window.PECAS3D || {}).${n} = ${JSON.stringify({ w: R.w, h: R.h, passo: R.passo, a0: R.angs[0], q: R.saida })};\n`);
  console.log(n, R.saida.length, "imagem(ns)", R.seg.toFixed(1), "s"); }
await nav.close(); process.exit(erros ? 1 : 0);
