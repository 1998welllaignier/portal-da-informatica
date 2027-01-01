/* ============================================================
   🏫 ANDAR DE CIMA da Escola JK: mesmos tipos de dados da planta.js. Aqui y = 0 é o piso de cima (3,1 m acima do térreo).
   Medidas do projeto; nomes conferidos pelo professor. O Arquivo não aparece no jogo, por segurança.
   ============================================================ */
const SALAS_CIMA = [
  ...[{ id: "s06", nome: "Sala 06", x0: 7.17, x1: 13.73, porta: 13.06, jan: [9, 12], recado: "Leia mais!" }, { id: "s05", nome: "Sala 05", x0: 19.41, x1: 25.97, porta: 25.3, jan: [21.2, 24.2], recado: "Bom dia, turma!" }, { id: "s04", nome: "Sala 04", x0: 25.97, x1: 32.5, porta: 26.65, jan: [27.8, 30.8], recado: "Capriche!" }, { id: "s03", nome: "Sala 03", x0: 32.5, x1: 39.07, porta: 33.17, jan: [34.3, 37.3], recado: "Bom estudo!" }].map(s => Object.assign({ z0: 0, z1: 7.3, norte: 1, fila: 5.8 }, s)),
  ...[{ id: "s12", nome: "Sala 12", x0: 3.37, x1: 10.37, z1: 17.68, porta: 9.69, jan: [], recado: "Capriche!" }, { id: "s11", nome: "Sala 11", x0: 10.37, x1: 17.62, porta: 16.94, jan: [12.2, 15.7], recado: "Bom dia, turma!" }, { id: "s10", nome: "Sala 10", x0: 17.62, x1: 24.77, porta: 24.08, jan: [19.5, 22.9], recado: "Bom estudo!" }, { id: "s09", nome: "Sala 09", x0: 24.77, x1: 31.92, porta: 31.24, jan: [26.6, 30], recado: "Leia mais!" }, { id: "s08", nome: "Sala 08", x0: 31.92, x1: 39.07, porta: 32.6, jan: [33.8, 37.2], recado: "Capriche!" }].map(s => Object.assign({ z0: 10.48, z1: 17.78, fila: 11.8 }, s))
].map(JK_SALA);
JK_PLANTA.andar = {
  base: 3.1, placaVerde: 1,
  limites: { x0: -1, z0: -1, x1: 40.2, z1: 33 },
  pisos: [
    { x0: .07, z0: 0, x1: 39.07, z1: 7.3, cor: "#eef1f4" }, { x0: 3.37, z0: 10.48, x1: 39.07, z1: 17.78, cor: "#eef1f4" }, { x0: 3.37, z0: 17.68, x1: 10.37, z1: 32, cor: "#eef1f4" },
    { x0: .07, z0: 7.3, x1: 35.35, z1: 10.48, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.06 }, { x0: .07, z0: 10.48, x1: 3.37, z1: 28.33, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.1 },
    ...SALAS_CIMA.map(s => s.piso), { x0: 3.37, z0: 17.68, x1: 10.37, z1: 21.43, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1 }, { x0: 4.92, z0: 21.43, x1: 7.35, z1: 24.33, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.2 }, { x0: 3.37, z0: 24.33, x1: 10.37, z1: 28.48, cor: "#f5f0e4", cor2: "#e9e2d1", ladrilho: 1 }
  ],
  lugares: [
    ...SALAS_CIMA.map(s => s.lugar),
    { id: "prof", nome: "Sala dos professores", x0: 3.37, z0: 17.68, x1: 10.37, z1: 21.43, teto: 3, fechado: true, placa: { x: 3.27, z: 18.4, dir: "o" } },
    { id: "prof2", nome: "Sala dos professores", x0: 4.92, z0: 21.43, x1: 7.35, z1: 24.33, teto: 3, fechado: true },
    { id: "sec", nome: "Secretaria", x0: 3.37, z0: 24.33, x1: 10.37, z1: 28.48, teto: 3, fechado: true, placa: { x: 3.27, z: 25.01, dir: "o" } },
    { id: "c1", nome: "Corredor de cima", x0: .07, z0: 7.3, x1: 39.07, z1: 10.48, teto: 3, aberto: true },
    { id: "c2", nome: "Corredor de cima", x0: .07, z0: 10.48, x1: 3.37, z1: 32, teto: 3, aberto: true }
  ],
  salas: [
    { nome: "Sala AEE", x0: .07, z0: 0, x1: 7.17, z1: 7.3, placa: { x: 6.4, z: 7.4, dir: "s" } }, 
    { nome: "Banheiro fem.", x0: 13.73, z0: 0, x1: 16.57, z1: 7.3, placa: { x: 14.35, z: 7.4, dir: "s" } }, { nome: "Banheiro masc.", x0: 16.57, z0: 0, x1: 19.41, z1: 7.3, placa: { x: 17.16, z: 7.4, dir: "s" } },
    
    { nome: "", x0: 8.395, z0: 28.48, x1: 10.37, z1: 30.075 },
    { nome: "Fem.", x0: 3.37, z0: 21.43, x1: 4.92, z1: 22.87, placa: { x: 5.02, z: 22.33, dir: "l" } }, { nome: "Masc.", x0: 3.37, z0: 22.87, x1: 4.92, z1: 24.33, placa: { x: 5.02, z: 23.53, dir: "l" } }
  ],
  paredes: [
    { de: [.07, 7.3], ate: [39.07, 7.3], alt: 3, liso: [[7.25, 13.65, -1], [19.49, 25.89, -1], [26.05, 32.42, -1], [32.58, 38.99, -1]], vaos: [...[6.4, 14.35, 16, 17.16, 18.8].map(em => ({ em, larg: .95, tipo: "fechada" })), ...[13.06, 25.3, 26.65, 33.17].map(em => ({ em, larg: 1.05, tipo: "porta" }))] },
    { de: [3.37, 10.48], ate: [39.07, 10.48], alt: 3, liso: [[3.45, 10.29, 1], [10.45, 17.54, 1], [17.7, 24.69, 1], [24.85, 31.84, 1], [32, 38.99, 1]], vaos: [...[9.69, 16.94, 24.08, 31.24, 32.6].map(em => ({ em, larg: 1.05, tipo: "porta" }))] },
    { de: [.07, 7.3], ate: [.07, 32], alt: 3, vaos: [{ em: 8.89, larg: 3, tipo: "vidraca", barras: 1, vira: 1 }] }, { de: [39.07, 7.3], ate: [39.07, 10.48], alt: 3, vaos: [{ em: 8.89, larg: 2.9, tipo: "vidraca" }] }, { de: [.07, 32], ate: [3.37, 32], alt: 3, vaos: [{ em: 1.72, larg: 2.9, tipo: "vidraca" }] },
    { de: [3.37, 10.48], ate: [3.37, 32], alt: 3, liso: [[10.56, 17.6, 1], [17.76, 21.35, 1], [24.41, 28.4, 1], [28.56, 31.92, 1]], vaos: [...[12.4, 15.6].map(em => ({ em, larg: 2, tipo: "janelaAlta" })), { em: 18.4, larg: 1.05, tipo: "porta" }, { em: 25.01, larg: 1.05, tipo: "porta" }] },
    ...[10.37, 17.62, 24.77, 31.92].map(x => ({ de: [x, 10.48], ate: [x, 17.78], alt: 3, liso: [[10.56, 17.7, 1], [10.56, x > 11 ? 17.7 : 17.6, -1]] })), ...[7.17, 13.73, 16.57, 19.41, 25.97, 32.5].map(x => ({ de: [x, 0], ate: [x, 7.3], alt: 3, liso: [...([13.73, 16.57].includes(x) ? [] : [[.08, 7.22, 1]]), ...([13.73, 25.97, 32.5].includes(x) ? [[.08, 7.22, -1]] : [])] })),
    { de: [3.37, 17.78], ate: [39.07, 17.78], alt: 3, liso: [[10.45, 17.54, -1], [17.7, 24.69, -1], [24.85, 31.84, -1], [32, 38.99, -1]], vaos: [12.2, 15.7, 19.5, 22.9, 26.6, 30, 33.8, 37.2].map(em => ({ em, larg: 2, tipo: "janela" })) },
    { de: [3.37, 17.68], ate: [10.37, 17.68], alt: 3, liso: [[3.45, 10.29, 1], [3.45, 10.29, -1]] }, { de: [10.37, 17.68], ate: [10.37, 32], alt: 3, liso: [[17.76, 21.35, -1], [21.51, 24.25, -1], [24.41, 28.4, -1], [30.07, 31.92, -1]], vaos: [{ em: 19.5, larg: 2, tipo: "janela" }, { em: 22.92, larg: 2, tipo: "janela" }, { em: 26.3, larg: 1.8, tipo: "janela" }] },
    { de: [3.37, 21.43], ate: [4.92, 21.43], alt: 3, liso: [[3.45, 5, -1]] }, { de: [7.35, 21.43], ate: [10.37, 21.43], alt: 3, liso: [[7.27, 10.29, -1], [7.43, 10.29, 1]] },
    { de: [4.92, 21.43], ate: [4.92, 24.33], alt: 3, liso: [[21.35, 24.25, 1]], vaos: [22.33, 23.5].map(em => ({ em, larg: .75, tipo: "fechada" })) }, { de: [7.35, 21.43], ate: [7.35, 24.33], alt: 3, liso: [[21.35, 24.25, -1], [21.51, 24.25, 1]], vaos: [{ em: 22.1, larg: .86, tipo: "porta" }] },
    { de: [3.37, 24.33], ate: [10.37, 24.33], alt: 3, liso: [[5, 7.27, -1], [7.43, 10.29, -1], [3.45, 10.29, 1]], vaos: [{ em: 9.76, larg: 1.04, tipo: "porta" }] }, { de: [3.37, 28.48], ate: [10.37, 28.48], alt: 3, liso: [[3.45, 10.29, -1], [3.45, 8.395, 1]], vaos: [{ em: 3.97, larg: .9, tipo: "porta" }] }, { de: [3.37, 32], ate: [10.37, 32], alt: 3, liso: [[3.45, 10.29, -1]], vaos: [{ em: 5, larg: 1.5, tipo: "janela" }, { em: 7.59, larg: 1.5, tipo: "janela" }, { em: 9.79, larg: .8, tipo: "janela" }] },
    /* paredes de dentro da coordenação: cantinho fechado e banheirinho */
    { de: [8.475, 28.48], ate: [8.475, 30.16], alt: 3, liso: [[28.56, 30.21, -1]] }, { de: [8.475, 30.075], ate: [10.37, 30.075], alt: 3, liso: [[8.395, 10.29, 1]] }, { de: [9.215, 30.075], ate: [9.215, 32], alt: 3, liso: [[30.15, 31.92, -1], [30.15, 31.92, 1]], vaos: [{ em: 30.62, larg: .74, tipo: "porta" }] }, { de: [39.07, 0], ate: [39.07, 7.3], alt: 3, liso: [[.08, 7.22, -1]] }, { de: [39.07, 10.48], ate: [39.07, 17.78], alt: 3, liso: [[10.56, 17.7, -1]] }, { de: [.07, 0], ate: [.07, 7.3], alt: 3 }, { de: [.07, 0], ate: [39.07, 0], alt: 3, liso: [[7.25, 13.65, 1], [19.49, 25.89, 1], [26.05, 32.42, 1], [32.58, 38.99, 1]], vaos: [9, 12, 21.2, 24.2, 27.8, 30.8, 34.3, 37.3].map(em => ({ em, larg: 2, tipo: "janela" })) }
  ],
  coisas: [
    /* vãos das escadas, com guarda-corpo branco do lado que não desce */
    { t: "vaoEscada", x0: .15, z0: 28.33, x1: 3.29, z1: 31.92, guarda: [.15, 28.33, 1.66, 28.33] }, { t: "vaoEscada", x0: 35.35, z0: 7.38, x1: 38.99, z1: 10.4, guarda: [35.35, 8.95, 35.35, 10.4] },
    { t: "elevador", x: 1.1, z: 25.3, olha: "n" },
    /* ponta do corredor, conforme as fotos: cadeiras na vidraça, extintor e bebedouro; murais entre as portas */
    { t: "cadeira", x: .6, z: 8.7, olha: "l" }, { t: "cadeira", x: .6, z: 9.5, olha: "l" }, { t: "extintor", x: 1.75, z: 7.38, olha: "s" }, { t: "bebedouroAco", x: 3, z: 7.72, olha: "s" }, { t: "filtro", x: 3.62, z: 7.38, olha: "s" }, { t: "arcoiris", x: 6.4, z: 7.38, olha: "s" },
    { t: "muralCorredor", x: 10, z: 7.38, olha: "s", larg: 3, arte: 1, texto: "MURAL INTERATIVO 8º E 9º ANOS" }, { t: "saida", x: 10.6, z: 7.38, olha: "s" }, { t: "muralCorredor", x: 22.1, z: 7.38, olha: "s", larg: 2.4, texto: "NOSSOS TRABALHOS" },
    { t: "muralCorredor", x: 13, z: 10.4, olha: "n", larg: 2.4, texto: "FIQUE POR DENTRO" }, { t: "hidrante", x: 18.3, z: 10.4, olha: "n" }, { t: "extintor", x: 27.4, z: 10.4, olha: "n" },
    ...SALAS_CIMA.flatMap(s => s.coisas),
    /* Sala dos professores, com o cantinho */
    { t: "mesaReuniao", x: 7.45, z: 20.25, larg: 2.7 }, { t: "cafe", x: 7.5, z: 20.38 }, { t: "armarinhos", x: 7.42, z: 18.02, olha: "s", larg: 5.6, n: 14 }, { t: "geladeira", x: 6.9, z: 22.98, olha: "o" }, { t: "gavetoes", x: 6.95, z: 23.77, olha: "o", larg: .88 }, { t: "quadroAvisos", x: 8.9, z: 21.33, olha: "n" }, { t: "ar", x: 10.27, z: 19.5, olha: "o" }, { t: "cortina", x: 10.28, z: 19.5, olha: "o", larg: 2, aberta: 1 },
    /* Secretaria, conforme as fotos */
    { t: "placaPorta", x: 9.79, z: 24.43, olha: "s", nome: "Diretoria" }, { t: "armario", x: 4.85, z: 24.66, olha: "s", cor: "#7f8a92" }, { t: "armario", x: 5.82, z: 24.66, olha: "s", cor: "#7f8a92" }, { t: "trofeus", x: 5.33, z: 24.66, olha: "s", larg: 1.9 },
    { t: "mesaEsc", x: 6.7, z: 25.35, olha: "s", larg: 1.1 }, { t: "cadeira", x: 6.75, z: 24.78, olha: "s" }, { t: "mesaEsc", x: 7.9, z: 25.35, olha: "s", larg: 1.1, com: "papeis" }, { t: "cadeira", x: 7.85, z: 24.78, olha: "s" },
    { t: "mesaEsc", x: 9.4, z: 26.6, olha: "o", larg: 1.1, painel: 1 }, { t: "cadeiraGiro", x: 9.96, z: 26.5, olha: "o" }, { t: "cortina", x: 10.28, z: 26.3, olha: "o", larg: 1.9, aberta: 1, cinza: 1 }, { t: "ar", x: 10.27, z: 26.3, olha: "o" },
    { t: "gaveteiro", x: 10, z: 27.5, olha: "o", garrafa: 1 }, { t: "mesaEsc", x: 9, z: 27.5, olha: "n", com: "computador" }, { t: "mesaEsc", x: 7.1, z: 26.95, olha: "n", com: "atendimento" }, { t: "cadeira", x: 7.1, z: 27.55, olha: "n" }, { t: "cesto", x: 6.3, z: 26.8 },
    { t: "mesaEsc", x: 7.7, z: 28.15, olha: "n", larg: 1.1, prof: .5, com: "impressora" }, { t: "retrato", x: 6.87, z: 28.39, olha: "n" }, { t: "armario", x: 6.05, z: 28.15, olha: "n", cor: "#8b969e" }, { t: "armario", x: 5.08, z: 28.15, olha: "n", cor: "#bcc4ca" }, { t: "trofeus", x: 5.56, z: 28.15, olha: "n", larg: 1.9, placas: 7 },
    { t: "longarina", x: 3.73, z: 26.45, olha: "l", n: 3 }, { t: "cortica", x: 3.46, z: 26.8, olha: "l" }
  ]
};
/* caminhos das escadas: [x, z, altura]; dir = para onde se anda ao entrar nela (igual embaixo e em cima) */
JK_PLANTA.escadas = [
  { pe: [1.1, 27.9], topo: [2.5, 27.9], dir: [0, 1], caixa: { x0: .2, x1: 3.3, z0: 24, z1: 31.9 }, pontos: [[1.02, 28.05, 0], [.98, 30.4, 1.55], [.98, 31.15, 1.55], [2.5, 31.15, 1.55], [2.5, 30.5, 1.55], [2.5, 28.25, 3.1], [2.5, 27.7, 3.1]] },
  { pe: [34.9, 9.65], topo: [34.9, 8.1], dir: [1, 0], caixa: { x0: 30, x1: 38.95, z0: 7.45, z1: 10.35 }, pontos: [[35.05, 9.65, 0], [37.4, 9.65, 1.55], [38.2, 9.65, 1.55], [38.2, 8.12, 1.55], [37.5, 8.12, 1.55], [35.25, 8.12, 3.1], [34.7, 8.12, 3.1]] }
];
JK_PLANTA.elevador = [1.1, 23.9];   // a porta é do lado das mesas
