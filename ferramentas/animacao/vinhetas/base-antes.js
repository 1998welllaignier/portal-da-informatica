/* 🎞️ VINHETAS NOVAS (23/12/2026) — peça comum, carregada ANTES do nucleo.js.
   A vinheta não tem voz: o núcleo precisa de FALAS/TEMPOS/CORTES/FIM, então damos uma "cena" só, sem palavras.
   Os textos (missão, título, série) vêm de params.js (o gerar.sh escreve) ou do padrão abaixo (para abrir no navegador). */
window.VINHETA = Object.assign({ missao: "MISSÃO 2", titulo: "LISTAS NO PROGRAMA", serie: "7º ANO", dur: 7.5 }, window.VINHETA || {});
window.FALAS = [""]; window.TEMPOS = [[0]]; window.CORTES = []; window.FIM = window.VINHETA.dur;
window.VIDEO = Object.assign({ grao: .03 }, window.VIDEO || {});
