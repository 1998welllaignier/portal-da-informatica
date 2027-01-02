/* 👥 Quem aparece no jogo. Os personagens da Escola JK são cópia fiel do avatar do portal (js/podio.js › PERSONAGENS);
   a Diretora Geane aqui usa calça larga comprida, a pedido do professor. */
window.JK_ELENCO = {
  prof: { tipo: "m", pele: 1, cabelo: "topete", corCabelo: 0, rosto: "barba", blusa: "lisa", cor1: 10, calca: "calca", corCalca: 6, objeto: "notebook" },
  geane: { tipo: "f", pele: 3, cabelo: "longo", corCabelo: 0, oculos: "fino", blusa: "regata", cor1: 8, calca: "pantalona", justa: 1, corCalca: 8, cinto: true },
  railena: { tipo: "f", pele: 4, cabelo: "longo", corCabelo: 0, blusa: "lisa", cor1: 9, calca: "calca", corCalca: 11, objeto: "bolsa" },
  vigia: { tipo: "m", pele: 3, cabelo: "curto", corCabelo: 0, blusa: "polo", friso: "#ffffff", cor1: 9, calca: "calca", jeans: 1, magro: 1, costas: ["VIGIA", "PATRIMONIAL"], peito: "SEMAD" },
  colega1: { tipo: "m", pele: 4, cabelo: "black", corCabelo: 0, blusa: "futebol", estilo: "gola", cor1: 7, cor2: 2, corCalcao: 7, corMeiao: 2, corChuteira: 7, numero: 6, calca: "bermuda" },
  goleiro: { tipo: "m", pele: 2, cabelo: "curto", corCabelo: 1, blusa: "futebol", estilo: "gola", cor1: 4, cor2: 0, corCalcao: 4, corMeiao: 0, corChuteira: 7, numero: 1, calca: "bermuda" },
  colega2: { tipo: "f", pele: 2, cabelo: "trancas", corCabelo: 1, blusa: "uniforme", calca: "calca", corCalca: 6, oculos: "redondo" }
};
/* O avatar que o aluno já montou: SÓ LEITURA do que o portal deixa na sessão (js/podio.js › daSessao, campo "avatares"; dupla = dois).
   Pega apenas o desenho: nunca nome, código, turma ou pontos. Fora do portal não existe, e a pessoa escolhe um dos seis prontos. */
window.JK_MEUS = (() => { try { const s = JSON.parse(sessionStorage.getItem("portalJK:sessao") || "null"), L = s && Array.isArray(s.avatares) ? s.avatares : [];
  return L.filter(a => a && typeof a === "object" && a.pele != null).slice(0, 2).map(a => Object.assign({ tipo: "m", cabelo: "curto", corCabelo: 1, blusa: "uniforme", calca: "calca", corCalca: 6 }, a, a.blusa === "time" ? { blusa: "futebol" } : {})); } catch (e) { return []; } })();
window.JK_PRONTOS = [
  { tipo: "f", pele: 3, cabelo: "cacheado", corCabelo: 0, blusa: "uniforme", calca: "calca", corCalca: 6 },
  { tipo: "m", pele: 2, cabelo: "curto", corCabelo: 1, blusa: "uniforme", calca: "calca", corCalca: 6 },
  { tipo: "f", pele: 5, cabelo: "coque", corCabelo: 0, blusa: "lisa", cor1: 2, calca: "bermuda", corCalca: 5 },
  { tipo: "m", pele: 4, cabelo: "black", corCabelo: 0, blusa: "lisa", cor1: 1, calca: "bermuda", corCalca: 6, oculos: "quadrado" },
  { tipo: "f", pele: 1, cabelo: "longo", corCabelo: 2, blusa: "polo", cor1: 4, calca: "calca", corCalca: 6 },
  { tipo: "m", pele: 3, cabelo: "espetado", corCabelo: 0, blusa: "lisa", cor1: 0, calca: "calca", corCalca: 9, bone: "tras", corBone: 5 }
];
