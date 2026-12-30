/* ⏰ Quantas semanas o relógio dos testes volta (regra explicada no relogio-testes.js). Um lugar só, usado pelas páginas (relogio-testes.js) e pelo servidor de teste (servidor.js). */
const SEM = 7 * 864e5, n = process.env.FORCA_SEMANAS ? +process.env.FORCA_SEMANAS : Math.max(0, Math.ceil((Date.now() - Date.parse("2026-12-28T03:00:00Z")) / SEM));
module.exports = { SEM, n };
