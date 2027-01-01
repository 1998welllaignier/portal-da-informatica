/* ============================================================
   🗺️ PLANTA DO JOGO (só dados; o código não sabe onde fica nada)
   ESTA É UMA ESCOLA DE MENTIRINHA, para a amostra técnica. Quando o professor aprovar a planta da Escola JK,
   troca-se só este arquivo. Medidas em METROS: x cresce para a direita (leste), z cresce para baixo (sul), 1 = 1 metro.
   ⚠️ Nunca pôr aqui: câmeras, alarme, chaves, entrada dos fundos, quadro de energia, onde ficam roteadores/servidores,
   dinheiro ou documentos da escola de verdade. Para isso, desenhar algo genérico.
   ============================================================ */
window.JK_PLANTA = {
  nome: "Escola de mentirinha (amostra)",
  limites: { x0: -20, z0: -12, x1: 20, z1: 21 },
  inicio: { x: 5, z: 12.5, olha: "n" },
  pisos: [
    { x0: -20, z0: -12, x1: 20, z1: 21, cor: "#86cf72" },
    { x0: -18, z0: 0, x1: 18, z1: 19, cor: "#e9e3d6", cor2: "#e2dbcb", ladrilho: 2 },
    { x0: -18, z0: -3, x1: 18, z1: 0, cor: "#d9ecec", cor2: "#c8e2e3", ladrilho: 1 },
    { x0: -18, z0: -11, x1: -2, z1: -3, cor: "#efe6f7" },
    { x0: -2, z0: -11, x1: 12, z1: -3, cor: "#f5f6f8", cor2: "#e9ecf1", ladrilho: 1 },
    { x0: 12, z0: -11, x1: 18, z1: -3, cor: "#efe6f7" },
    { x0: 7, z0: 5, x1: 16, z1: 16, cor: "#86cf72", y: .05 }
  ],
  quadra: { x0: -16, z0: 5.5, x1: 0, z1: 16.5, cor: "#2aa198", linha: "#ffffff" },
  /* lugares com nome; "teto" some quando o aluno está dentro */
  lugares: [
    { id: "lab", nome: "Sala de Informática", x0: -2, z0: -11, x1: 12, z1: -3, teto: "#e8735f" },
    { id: "secretaria", nome: "Secretaria", x0: -10, z0: -11, x1: -2, z1: -3, teto: "#e8735f", embreve: true },
    { id: "biblioteca", nome: "Biblioteca", x0: -18, z0: -11, x1: -10, z1: -3, teto: "#e8735f", embreve: true },
    { id: "sala1", nome: "Sala de aula", x0: 12, z0: -11, x1: 18, z1: -3, teto: "#e8735f", embreve: true },
    { id: "corredor", nome: "Corredor", x0: -18, z0: -3, x1: 18, z1: .2, teto: "#f0876f", aberto: true },
    { id: "quadra", nome: "Quadra", x0: -16, z0: 5.5, x1: 0, z1: 16.5 },
    { id: "jardim", nome: "Jardim", x0: 7, z0: 5, x1: 16, z1: 16 },
    { id: "patio", nome: "Pátio", x0: -18, z0: 0, x1: 18, z1: 19 }
  ],
  /* paredes retas; "vaos": em = metros a partir do começo até o meio do vão */
  paredes: [
    { de: [-18, -3], ate: [18, -3], alt: 3, vaos: [
      { em: 4, larg: 1.1, tipo: "fechada" }, { em: 1.8, larg: 1.6, tipo: "janela" }, { em: 6.3, larg: 1.6, tipo: "janela" },
      { em: 12, larg: 1.1, tipo: "fechada" }, { em: 9.7, larg: 1.6, tipo: "janela" }, { em: 14.3, larg: 1.6, tipo: "janela" },
      { em: 18.6, larg: 1.4, tipo: "porta" }, { em: 21.6, larg: 2, tipo: "janela" }, { em: 24.6, larg: 2, tipo: "janela" }, { em: 27.6, larg: 2, tipo: "janela" },
      { em: 31.6, larg: 1.1, tipo: "fechada" }, { em: 34.2, larg: 1.6, tipo: "janela" }] },
    { de: [-18, -11], ate: [18, -11], alt: 3 },
    { de: [-18, -11], ate: [-18, -3], alt: 3 }, { de: [-10, -11], ate: [-10, -3], alt: 3 }, { de: [-2, -11], ate: [-2, -3], alt: 3 }, { de: [12, -11], ate: [12, -3], alt: 3 }, { de: [18, -11], ate: [18, -3], alt: 3 },
    { de: [-20, -12], ate: [20, -12], alt: 2.3, muro: true }, { de: [-20, -12], ate: [-20, 21], alt: 2.3, muro: true }, { de: [20, -12], ate: [20, 21], alt: 2.3, muro: true },
    { de: [-20, 21], ate: [20, 21], alt: 2.3, muro: true, vaos: [{ em: 25, larg: 4, tipo: "portao" }] }
  ],
  /* móveis e coisas: tipo (desenhado em js/pecas.js), lugar e giro em quartos de volta */
  coisas: [
    { t: "baia", x: 6.7, z: -5.7, n: 4, id: 0 }, { t: "baia", x: 6.7, z: -7.9, n: 4, id: 1 }, { t: "baia", x: 6.7, z: -10.1, n: 4, id: 2 },
    { t: "bancada", x: -1.45, z: -7, giro: 1 }, { t: "quadro", x: .8, z: -10.9 }, { t: "mesaProf", x: 1, z: -9.6 },
    { t: "pilar", x: -17.6, z: -.1 }, { t: "pilar", x: -13.2, z: -.1 }, { t: "pilar", x: -8.8, z: -.1 }, { t: "pilar", x: -4.4, z: -.1 }, { t: "pilar", x: 4.4, z: -.1 }, { t: "pilar", x: 8.8, z: -.1 }, { t: "pilar", x: 13.2, z: -.1 }, { t: "pilar", x: 17.6, z: -.1 },
    { t: "arvore", x: 9.2, z: 7.4 }, { t: "arvore", x: 14, z: 9.2, k: 1.2 }, { t: "arvore", x: 9.8, z: 13.6, k: 1.1 }, { t: "arvore", x: -18.9, z: 3 }, { t: "arvore", x: -18.9, z: 18, k: 1.1 }, { t: "arvore", x: 18.9, z: 17.5 }, { t: "arvore", x: 18.9, z: 3.2, k: .9 },
    { t: "banco", x: 6.2, z: 7.5, giro: 1 }, { t: "banco", x: 6.2, z: 13, giro: 1 }, { t: "banco", x: 12, z: 4.3 }, { t: "banco", x: -4, z: 4.3 }, { t: "banco", x: -12, z: 4.3 },
    { t: "trave", x: -15.6, z: 11, giro: 1 }, { t: "trave", x: -.4, z: 11, giro: 3 },
    { t: "bebedouro", x: 16.6, z: -2.55 }, { t: "lixeiras", x: 3.3, z: 17.9 }, { t: "mastro", x: -2, z: 2.6 }, { t: "mural", x: -14.2, z: -2.84 },
    { t: "flores", x: 12.4, z: 11.8 }, { t: "flores", x: 14.6, z: 14.2 }, { t: "flores", x: 8.2, z: 10.4 }, { t: "flores", x: 12, z: 6.2 },
    { t: "vaso", x: -.6, z: -2.55 }, { t: "vaso", x: 1.9, z: -2.55 }, { t: "suporte", x: 16.9, z: 2.2, texto: "Patinete" }, { t: "suporte", x: 16.9, z: 4.2, texto: "Bicicleta" }
  ],
  rodas: [
    { tipo: "patinete", x: 15.9, z: 2.2, olha: "o" },
    { tipo: "bicicleta", x: 15.8, z: 4.2, olha: "o" }
  ],
  bancada: { x: -.55, z: -7 },
  /* os desenhos são os que já existem no avatar (js/podio.js); aqui fica só o lugar e o que cada um fala no passeio */
  pessoas: [
    { id: "prof", nome: "Prof. Welington", com: "o Prof. Welington", x: 2.6, z: .9, olha: "s", alto: 1.14 },
    { id: "geane", nome: "Diretora Geane", com: "a Diretora Geane", x: -6.4, z: 1.6, olha: "s", alto: 1.1 },
    { id: "railena", nome: "Secretária Railena", com: "a Secretária Railena", x: -4.6, z: -1.9, olha: "s", alto: 1.1 },
    { id: "colega1", nome: "Colega da quadra", com: "o colega", x: -4.2, z: 8.2, olha: "o" },
    { id: "colega2", nome: "Colega do jardim", com: "a colega", x: 11.3, z: 9.4, olha: "o", rota: [[11.3, 9.4], [11.3, 12], [13, 12.8], [12, 8]] }
  ]
};
