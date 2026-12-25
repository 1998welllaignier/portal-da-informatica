// lista os sons da vinheta (window.listaSons) abrindo a página no Chromium: node sons.cjs <index.html> > sons.json
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message)); p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto('file://' + process.argv[2]); await p.waitForFunction('window.__ready === true', { timeout: 60000 });
  const s = await p.evaluate(() => window.listaSons());
  if (erros.length) { console.error('ERROS NA PÁGINA:', erros.join(' | ')); process.exit(1); }
  console.log(JSON.stringify(s)); await b.close(); })();
