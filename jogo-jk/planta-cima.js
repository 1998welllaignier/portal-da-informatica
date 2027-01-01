/* ============================================================
   🏫 ANDAR DE CIMA da Escola JK: mesmos tipos de dados da planta.js. Aqui y = 0 é o piso de cima (3,1 m acima do térreo).
   Medidas do projeto; nomes conferidos pelo professor. O Arquivo não aparece no jogo, por segurança.
   ============================================================ */
JK_PLANTA.andar = {
  base: 3.1,
  limites: { x0: -1, z0: -1, x1: 40.2, z1: 33 },
  pisos: [
    { x0: .07, z0: 0, x1: 39.07, z1: 7.3, cor: "#eef1f4" }, { x0: 3.37, z0: 10.48, x1: 39.07, z1: 17.78, cor: "#eef1f4" }, { x0: 3.37, z0: 17.68, x1: 10.37, z1: 32, cor: "#eef1f4" },
    { x0: .07, z0: 7.3, x1: 35.35, z1: 10.48, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.06 }, { x0: .07, z0: 10.48, x1: 3.37, z1: 28.33, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.1 },
    { x0: 17.62, z0: 10.48, x1: 24.77, z1: 17.78, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.02 }, { x0: 3.37, z0: 17.68, x1: 10.37, z1: 21.43, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1 }, { x0: 4.92, z0: 21.43, x1: 7.35, z1: 24.33, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.2 }
  ],
  lugares: [
    { id: "s10", nome: "Sala 10", x0: 17.62, z0: 10.48, x1: 24.77, z1: 17.78, teto: 3, fechado: true, placa: { x: 22.4, z: 10.38, dir: "n" } },
    { id: "prof", nome: "Sala dos professores", x0: 3.37, z0: 17.68, x1: 10.37, z1: 21.43, teto: 3, fechado: true, placa: { x: 3.27, z: 20.1, dir: "o" } },
    { id: "prof2", nome: "Sala dos professores", x0: 4.92, z0: 21.43, x1: 7.35, z1: 24.33, teto: 3, fechado: true },
    { id: "c1", nome: "Corredor de cima", x0: .07, z0: 7.3, x1: 39.07, z1: 10.48, teto: 3, aberto: true },
    { id: "c2", nome: "Corredor de cima", x0: .07, z0: 10.48, x1: 3.37, z1: 32, teto: 3, aberto: true }
  ],
  salas: [
    { nome: "Sala 07", x0: .07, z0: 0, x1: 7.17, z1: 7.3, placa: { x: 4.7, z: 7.4, dir: "s" } }, { nome: "Sala 06", x0: 7.17, z0: 0, x1: 13.73, z1: 7.3, placa: { x: 11.5, z: 7.4, dir: "s" } },
    { nome: "Banheiro feminino", x0: 13.73, z0: 0, x1: 16.57, z1: 7.3, placa: { x: 15.17, z: 7.4, dir: "s" } }, { nome: "Banheiro masculino", x0: 16.57, z0: 0, x1: 19.41, z1: 7.3, placa: { x: 17.98, z: 7.4, dir: "s" } },
    { nome: "Sala 05", x0: 19.41, z0: 0, x1: 25.97, z1: 7.3, placa: { x: 23.5, z: 7.4, dir: "s" } }, { nome: "Sala 04", x0: 25.97, z0: 0, x1: 32.5, z1: 7.3, placa: { x: 30.2, z: 7.4, dir: "s" } }, { nome: "Sala 03", x0: 32.5, z0: 0, x1: 39.07, z1: 7.3, placa: { x: 34.6, z: 7.4, dir: "s" } },
    { nome: "Sala 12", x0: 3.37, z0: 10.48, x1: 10.37, z1: 17.68, placa: { x: 8.1, z: 10.38, dir: "n" } }, { nome: "Sala 11", x0: 10.37, z0: 10.48, x1: 17.62, z1: 17.78, placa: { x: 15.2, z: 10.38, dir: "n" } },
    { nome: "Sala 09", x0: 24.77, z0: 10.48, x1: 31.92, z1: 17.78, placa: { x: 29.6, z: 10.38, dir: "n" } }, { nome: "Sala 08", x0: 31.92, z0: 10.48, x1: 39.07, z1: 17.78, placa: { x: 34.2, z: 10.38, dir: "n" } },
    { nome: "Secretaria", x0: 3.37, z0: 24.33, x1: 10.37, z1: 32, placa: { x: 3.27, z: 26.6, dir: "o" } }, { nome: "Diretoria", x0: 7.35, z0: 21.43, x1: 10.37, z1: 24.33, placa: { x: 7.25, z: 23.3, dir: "o" } },
    { nome: "Fem.", x0: 3.37, z0: 21.43, x1: 4.92, z1: 22.87, placa: { x: 5.02, z: 22.33, dir: "l" } }, { nome: "Masc.", x0: 3.37, z0: 22.87, x1: 4.92, z1: 24.33, placa: { x: 5.02, z: 23.53, dir: "l" } }
  ],
  paredes: [
    { de: [.07, 7.3], ate: [39.07, 7.3], alt: 3, vaos: [6.4, 13.06, 14.35, 16, 17.16, 18.8, 25.3, 31.87, 33.17].map(em => ({ em, larg: .95, tipo: "fechada" })) },
    { de: [3.37, 10.48], ate: [39.07, 10.48], alt: 3, liso: [[17.7, 24.69, 1]], vaos: [...[9.73, 16.94, 31.24, 32.6].map(em => ({ em, larg: .95, tipo: "fechada" })), { em: 24.08, larg: 1, tipo: "porta" }] },
    { de: [.07, 7.3], ate: [.07, 32], alt: 3, vaos: [{ em: 8.89, larg: 2.4, tipo: "janela" }] }, { de: [39.07, 7.3], ate: [39.07, 10.48], alt: 3, vaos: [{ em: 8.89, larg: 2.9, tipo: "vidraca" }] }, { de: [.07, 32], ate: [3.37, 32], alt: 3, vaos: [{ em: 1.72, larg: 2.9, tipo: "vidraca" }] },
    { de: [3.37, 10.48], ate: [3.37, 32], alt: 3, liso: [[17.76, 21.35, 1]], vaos: [{ em: 18.4, larg: .95, tipo: "porta" }, { em: 25.01, larg: .95, tipo: "fechada" }] },
    { de: [17.62, 10.48], ate: [17.62, 17.78], alt: 3, liso: [[10.56, 17.7, 1]] }, { de: [24.77, 10.48], ate: [24.77, 17.78], alt: 3, liso: [[10.56, 17.7, -1]] },
    { de: [3.37, 17.78], ate: [39.07, 17.78], alt: 3, liso: [[17.7, 24.69, -1]], vaos: [19.5, 22.9].map(em => ({ em, larg: 2, tipo: "janela" })) },
    { de: [3.37, 17.68], ate: [10.37, 17.68], alt: 3, liso: [[3.45, 10.29, 1]] }, { de: [10.37, 17.68], ate: [10.37, 32], alt: 3, liso: [[17.76, 21.35, -1]], vaos: [{ em: 19.5, larg: 2, tipo: "janela" }] },
    { de: [3.37, 21.43], ate: [4.92, 21.43], alt: 3, liso: [[3.45, 5, -1]] }, { de: [7.35, 21.43], ate: [10.37, 21.43], alt: 3, liso: [[7.27, 10.29, -1]] },
    { de: [4.92, 21.43], ate: [4.92, 24.33], alt: 3, liso: [[21.35, 24.25, 1]], vaos: [22.33, 23.5].map(em => ({ em, larg: .75, tipo: "fechada" })) }, { de: [7.35, 21.43], ate: [7.35, 24.33], alt: 3, liso: [[21.35, 24.25, -1]], vaos: [{ em: 22.1, larg: .85, tipo: "fechada" }] },
    { de: [3.37, 24.33], ate: [10.37, 24.33], alt: 3, liso: [[5, 7.27, -1]] }, { de: [39.07, 0], ate: [39.07, 7.3], alt: 3 }, { de: [39.07, 10.48], ate: [39.07, 17.78], alt: 3 }, { de: [.07, 0], ate: [.07, 7.3], alt: 3 }, { de: [.07, 0], ate: [39.07, 0], alt: 3 }
  ],
  coisas: [
    /* vãos das escadas, com guarda-corpo branco do lado que não desce */
    { t: "vaoEscada", x0: .15, z0: 28.33, x1: 3.29, z1: 31.92, guarda: [.15, 28.33, 1.66, 28.33] }, { t: "vaoEscada", x0: 35.35, z0: 7.38, x1: 38.99, z1: 10.4, guarda: [35.35, 8.95, 35.35, 10.4] },
    { t: "elevador", x: 1.1, z: 25.3, olha: "n" },
    /* Sala 10: cadeiras azuis de braço e quadro branco do lado da porta de entrada */
    { t: "quadroBranco", x: 24.67, z: 13.6, olha: "o", larg: 3, texto: "Bom estudo!" }, { t: "mesaProf", x: 23.7, z: 16.6, olha: "o" }, ...[12, 13.15, 14.3, 15.45, 16.6].flatMap(z => [18.6, 19.8, 21, 22.2].map(x => ({ t: "carteira", x, z, olha: "l" }))),
    ...[19.5, 22.9].map(x => ({ t: "cortina", x, z: 17.69, olha: "n", larg: 2, aberta: 1 })), { t: "ar", x: 21.2, z: 17.68, olha: "n" },
    /* Sala dos professores, com o cantinho */
    { t: "mesaReuniao", x: 7, z: 19.6, larg: 3.2 }, { t: "armario", x: 9.2, z: 21.1, olha: "n" }, { t: "armario", x: 8.1, z: 21.1, olha: "n" }, { t: "quadroAvisos", x: 7, z: 17.76, olha: "s" }, { t: "ar", x: 3.47, z: 20.2, olha: "l" }, { t: "cortina", x: 10.28, z: 19.5, olha: "o", larg: 2, aberta: 1 }
  ]
};
/* caminhos das escadas: [x, z, altura]; dir = para onde se anda ao entrar nela (igual embaixo e em cima) */
JK_PLANTA.escadas = [
  { pe: [1.1, 27.9], topo: [2.5, 27.9], dir: [0, 1], caixa: { x0: .2, x1: 3.3, z0: 24, z1: 31.9 }, pontos: [[1.02, 28.05, 0], [.98, 30.4, 1.55], [.98, 31.15, 1.55], [2.5, 31.15, 1.55], [2.5, 30.5, 1.55], [2.5, 28.25, 3.1], [2.5, 27.7, 3.1]] },
  { pe: [34.9, 9.65], topo: [34.9, 8.1], dir: [1, 0], caixa: { x0: 30, x1: 38.95, z0: 7.45, z1: 10.35 }, pontos: [[35.05, 9.65, 0], [37.4, 9.65, 1.55], [38.2, 9.65, 1.55], [38.2, 8.12, 1.55], [37.5, 8.12, 1.55], [35.25, 8.12, 3.1], [34.7, 8.12, 3.1]] }
];
JK_PLANTA.elevador = [1.1, 23.9];   // a porta é do lado das mesas
