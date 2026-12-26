/* ⏰ RELÓGIO DOS TESTES (26/12/2026, varredura): quase todos os roteiros usam a data de hoje com o material do 4º bimestre de 2026, que termina em 31/12/2026.
   Para continuarem valendo em 2027, a partir de 28/12/2026 o testar-tudo.sh faz cada roteiro rodar na mesma hora e no mesmo dia da semana, mas dentro da última
   semana de aula simulada de dezembro de 2026 (o relógio volta um número inteiro de semanas, no node e nas páginas). Quem precisa de 2027 usa p.clock.install
   (roteiro-virada-*.js, roteiro-relatorio-turma.js), que manda no relógio da página. Para experimentar: FORCA_SEMANAS=1 bash testar-tudo.sh */
const SEM = 7 * 864e5, n = process.env.FORCA_SEMANAS ? +process.env.FORCA_SEMANAS : Math.max(0, Math.ceil((Date.now() - Date.parse("2026-12-28T03:00:00Z")) / SEM));
if (n) {
  const dz = -n * SEM, troca = dz => { const D0 = Date, real = D0.now.bind(D0); globalThis.Date = class Date extends D0 { constructor(...a) { if (a.length) super(...a); else super(real() + dz); } static now() { return real() + dz; } }; };
  troca(dz);
  const { chromium } = require("playwright"), abre = chromium.launch.bind(chromium);
  chromium.launch = async op => { const b = await abre(op), nc = b.newContext.bind(b); b.newContext = async o => { const c = await nc(o); await c.addInitScript(troca, dz); return c; }; b.newPage = async o => (await b.newContext(o)).newPage(); return b; };
}
