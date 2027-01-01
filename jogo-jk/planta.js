/* ============================================================
   🗺️ PLANTA DO JOGO (só dados; o código não sabe onde fica nada)
   ESCOLA JK, primeira parte: Sala de Informática, corredor, recreio e pátio da entrada. O resto aparece de porta fechada.
   Medidas em METROS: x cresce para a direita (leste), z cresce para baixo (sul), 1 = 1 metro.
   ⚠️ Nunca pôr aqui: câmeras, alarme, chaves, entrada dos fundos, quadro de energia, onde ficam roteadores/servidores,
   dinheiro ou documentos da escola de verdade. Para isso, desenhar algo genérico.
   ============================================================ */
/* salas de aula: todas iguais na arrumação (quadro na parede ao lado da porta, carteiras viradas para ele, dois ares na parede da janela).
   norte = a porta fica no corredor do lado de z maior e as janelas em z menor */
window.JK_SALA = ({ id, nome, x0, x1, z0, z1, porta, norte, jan, fila, recado }) => {
  const leste = porta > (x0 + x1) / 2, X = d => leste ? x1 - d : x0 + d, Z = d => norte ? z1 - d : z0 + d, prof = z1 - z0, para = leste ? "l" : "o", de = leste ? "o" : "l", janela = norte ? "s" : "n";
  return { lugar: { id, nome, x0, z0, x1, z1, teto: 3, fechado: true, abre: [porta, Z(0)], placa: { x: porta, z: Z(-.1), dir: norte ? "s" : "n" } }, piso: { x0, z0, x1, z1, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.02 },
    coisas: [{ t: "quadroBranco", x: X(.1), z: Z(3.12), olha: de, larg: 3, texto: recado }, { t: "mesaProf", x: X(1.07), z: Z(6.12), olha: de }, /* fileiras de 1,2 em 1,2 m, com os corredores em cima da malha do caminho automático */ ...[0, 1.2, 2.4, 3.6, 4.8].map(b => ({ t: "fileira", x: X(4.2), z: norte ? fila - b : fila + b, xs: [2.5, 3.65, 4.8, 5.95].map(X), olha: para })),
      ...jan.map(x => ({ t: "cortina", x, z: Z(prof - .09), olha: janela, larg: 2, aberta: 1 })), ...[1.55, 4.25].map(a => ({ t: "ar", x: x0 + a, z: Z(prof - .1), olha: janela }))] };
};
const SALAS_BAIXO = [
  { id: "s02", nome: "Sala 02", x0: 25.97, x1: 32.5, porta: 26.65, jan: [27.8, 30.8], recado: "Bom dia, turma!" }, { id: "s01", nome: "Sala 01", x0: 32.5, x1: 39.07, porta: 33.16, jan: [34.3, 37.3], recado: "Capriche!" }
].map(s => JK_SALA(Object.assign({ z0: 0, z1: 7.3, norte: 1, fila: 5.7 }, s)));
window.JK_PLANTA = { placaVerde: 1,
  nome: "Escola JK",
  limites: { x0: -21, z0: -1.5, x1: 42, z1: 50.5 },
  centro: [19, 16],
  inicio: { x: 24.5, z: 21.6, olha: "o" },
  fora: "Pátio da entrada",
  pisos: [
    { x0: -26, z0: -4, x1: 46, z1: 54, cor: "#d9c3a2", y: -.62 },
    { x0: -24, z0: -1, x1: 42, z1: 50, cor: "#b7bbc0", bloquete: 1, y: -.62 },
    { x0: -20, z0: 1, x1: .1, z1: 32.6, cor: "#b5e0d4" }, { x0: -20, z0: 32.6, x1: -1.7, z1: 36.4, cor: "#b5e0d4" }, { x0: -21.9, z0: -.4, x1: .07, z1: 1, cor: "#b7bbc0", bloquete: 1 }, { x0: -16.8, z0: 3.4, x1: -3.2, z1: 30.4, cor: "#f2c93f" },
    { x0: .07, z0: 0, x1: 39.07, z1: 7.3, cor: "#eef1f4" },
    { x0: 17.62, z0: 10.48, x1: 39.07, z1: 17.78, cor: "#eef1f4" }, { x0: .07, z0: 2.45, x1: 3.62, z1: 7.3, cor: "#ddd3c0", rejunte: "#857b6b" }, { x0: .07, z0: 0, x1: 3.62, z1: 2.45, cor: "#ddd3c0", rejunte: "#857b6b" }, { x0: 3.62, z0: 0, x1: 10.6, z1: 7.3, cor: "#ddd3c0", rejunte: "#857b6b" }, { x0: 8.78, z0: 2.1, x1: 8.94, z1: 4.1, cor: "#3f444d" }, ...SALAS_BAIXO.map(s => s.piso),
    { x0: -.6, z0: 7.3, x1: 10.35, z1: 33.3, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1 },
    { x0: 10.35, z0: 25.2, x1: 11.6, z1: 33.3, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.25 },
    { x0: 10.35, z0: 7.3, x1: 39.07, z1: 10.48, cor: "#f1f3f5", cor2: "#e5eaee", ladrilho: 1.06 },
    { x0: 10.35, z0: 10.48, x1: 17.62, z1: 17.78, cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.04 },
    { x0: 10.35, z0: 17.78, x1: 40.2, z1: 25.2, cor: "#b7bbc0", bloquete: 1 },
    /* pracinha */
    { x0: 14.9, z0: 32.5, x1: 26, z1: 48.6, cor: "#8fbf55", y: -.6 }, { x0: 28, z0: 33, x1: 38.5, z1: 48.6, cor: "#8fbf55", y: -.6 }, { x0: 31, z0: 27, x1: 38.6, z1: 31.5, cor: "#8fbf55", y: -.6 }, { x0: -5.8, z0: 38, x1: 5, z1: 49, cor: "#8fbf55", y: -.6 },
    { x0: 21.5, z0: 38, x1: 23.1, z1: 48.6, cor: "#b7bbc0", bloquete: 1, y: -.6 }
  ],
  /* altura do chão: fora destes lugares é a pracinha (0,6 m mais baixa); rampas e degraus ligam os dois */
  chao: { fora: -.6, altos: [[-20.1, .9, -1.6, 36.5], [-1.8, .9, -.5, 32.7], [-.7, -.1, 11.7, 33.4], [10.3, -.1, 40.3, 25.3], [15.95, 25.2, 19.45, 25.9]], rampas: [["x", -1.7, 3.3, 33.42, 34.78, 0, -.6], ["x", 15.95, 13, 25.4, 26.68, 0, -.3], ["x", 13, 11.6, 25.4, 26.68, -.3, -.3], ["z", 26.68, 29.7, 11.6, 13, -.3, -.6]], degraus: [[15.95, 19.45, 25.9, 27.04]] },
  quadra: { x0: -16.8, z0: 3.4, x1: -3.2, z1: 30.4, linha: "#ffffff", area: "#b5e0d4" },
  /* lugares com nome. fechado = sala onde se entra; teto = altura do forro (só se vê de baixo) */
  lugares: [
    ...SALAS_BAIXO.map(s => s.lugar),
    { id: "coz", nome: "Cozinha", x0: 3.62, z0: 0, x1: 8.86, z1: 7.3, teto: 3, fechado: true }, { id: "coz2", nome: "Entrada da cozinha", x0: 8.86, z0: 1.05, x1: 10.6, z1: 7.3, teto: 3, fechado: true }, { id: "coz3", nome: "Cozinha pequena", x0: .07, z0: 0, x1: 3.62, z1: 2.45, teto: 3, fechado: true }, { id: "desp", nome: "Estoque da cozinha", x0: .07, z0: 2.45, x1: 3.62, z1: 7.3, teto: 3, fechado: true },
    { id: "lab", nome: "Sala de Informática", x0: 10.35, z0: 10.48, x1: 17.62, z1: 17.78, teto: 3, fechado: true, placa: { x: 16.9, z: 10.38, dir: "n" } },
    { id: "corredor", nome: "Corredor", x0: 10.35, z0: 7.3, x1: 39.07, z1: 10.48, teto: 3, furo: { x0: 35.35, z0: 7.3, x1: 39.07, z1: 10.48 }, aberto: true, semRodas: true },
    { id: "recreio", nome: "Recreio", x0: .07, z0: 7.3, x1: 10.35, z1: 32, teto: 3, furo: { x0: .07, z0: 28.33, x1: 3.34, z1: 32 }, aberto: true, semRodas: true },
    { id: "quadra", nome: "Quadra coberta", x0: -20, z0: 1, x1: .07, z1: 36.4, semRodas: true },
    { id: "frente", nome: "Frente do recreio", x0: -.6, z0: 25.2, x1: 11.6, z1: 33.3, semRodas: true },
    { id: "patio", nome: "Pátio da entrada", x0: 10.35, z0: 17.78, x1: 40.2, z1: 25.2 },
    { id: "pracinha", nome: "Pracinha", x0: -21, z0: 25.2, x1: 42, z1: 50.5 }
  ],
  /* salas de porta fechada por enquanto: tampa e plaquinha */
  salas: [
    { nome: "", x0: 8.86, z0: 0, x1: 10.6, z1: 1.05 }, { nome: "", x0: 10.6, z0: 0, x1: 13.7, z1: 7.3 },
  ],
  /* andar de cima, visto do lado de fora (some quando o aluno entra no prédio) */
  cima: { alt: 3.3, blocos: [{ x0: .07, z0: 0, x1: 39.07, z1: 17.78 }, { x0: .07, z0: 17.68, x1: 10.37, z1: 32 }],
    janelas: [...[12.2, 15.7, 19.5, 22.9, 26.6, 30, 33.8, 37.2].map(x => [x, 17.78, "s", 1.9]), ...[19.3, 22.9, 26.4].map(z => [10.37, z, "l", 1.9]), [39.07, 8.89, "l", 2.9, 1], [1.72, 32, "s", 2.9, 1], [5, 32, "s", 1.5], [7.59, 32, "s", 1.5], [9.79, 32, "s", .8]] },
  /* paredes retas; "vaos": x ou z do meio do vão. liso = trecho [de, até, lado] todo creme por dentro da sala. grade = mureta com tela */
  paredes: [
    { de: [.07, 7.3], ate: [39.07, 7.3], alt: 3, liso: [[.15, 3.54, -1], [3.74, 8.72, -1, "#ffffff"], [8.94, 10.52, -1, "#ffffff"], [13.78, 16.47, -1, "#ffffff"], [16.63, 19.32, -1, "#ffffff"], [19.48, 25.89, -1], [26.05, 32.42, -1], [32.58, 38.99, -1]], vaos: [{ em: 5.85, larg: 2.3, tipo: "balcao" }, { em: 9.53, larg: 1.05, tipo: "porta" }, ...[14.37, 15.95, 17.14, 18.74].map(em => ({ em, larg: .92, tipo: "porta" })), { em: 25.3, larg: .95, tipo: "porta" }, ...[26.65, 33.16].map(em => ({ em, larg: 1.05, tipo: "porta" }))] },
    { de: [10.35, 10.48], ate: [39.07, 10.48], alt: 3, frente: -1, liso: [[10.43, 17.54, 1], [17.7, 28.29, 1], [28.45, 38.99, 1]], vaos: [{ em: 16.9, larg: 1.05, tipo: "porta" }, { em: 27.7, larg: .95, tipo: "porta" }, { em: 29, larg: .95, tipo: "porta" }] },
    { de: [10.35, 17.78], ate: [39.07, 17.78], alt: 3, liso: [[10.43, 17.54, -1], [17.7, 28.29, -1], [28.45, 38.99, -1]], vaos: [...[12.4, 19.6, 23.1, 26.6, 30.4, 33.8, 37.3].map(em => ({ em, larg: 2, tipo: "janela" }))] },
    { de: [10.35, 10.48], ate: [10.35, 17.78], alt: 3, liso: [[10.56, 17.7, 1]] }, { de: [17.62, 10.48], ate: [17.62, 17.78], alt: 3, liso: [[10.56, 17.7, -1], [10.56, 17.7, 1]] },
    { de: [39.07, 0], ate: [39.07, 17.78], alt: 3, liso: [[.08, 7.22, -1], [10.56, 17.7, -1]], vaos: [{ em: 8.89, larg: 2.9, tipo: "vidraca" }] }, { de: [.07, 0], ate: [39.07, 0], alt: 3, liso: [[.15, 3.54, 1, "#ffffff"], [3.7, 8.78, 1, "#ffffff"], [13.78, 16.47, 1, "#ffffff"], [16.63, 19.32, 1, "#ffffff"], [19.48, 25.89, 1], [26.05, 32.42, 1], [32.58, 38.99, 1]], vaos: [1.5, 4.9, 7.55, 21.2, 24.2, 27.8, 30.8, 34.3, 37.3].map(em => ({ em, larg: 1.9, tipo: "janela" })).concat([15.13, 17.98].map(em => ({ em, larg: .8, tipo: "janelaAlta" }))) }, { de: [.07, 0], ate: [.07, 7.3], alt: 3, liso: [[2.58, 7.16, 1], [.08, 2.37, 1, "#ffffff"]] },
    /* cozinha por dentro */
    { de: [3.62, 0], ate: [3.62, 7.2], alt: 3, liso: [[2.58, 7.16, -1], [.08, 2.37, -1, "#ffffff"], [.13, 7.18, 1, "#ffffff"]], vaos: [{ em: 1.75, larg: 1.05, tipo: "porta" }, { em: 3.1, larg: 1.05, tipo: "porta" }] }, { de: [.07, 2.45], ate: [3.62, 2.45], alt: 3, liso: [[.15, 3.54, 1], [.15, 3.54, -1, "#ffffff"]] },
    { de: [8.86, 0], ate: [8.86, 7.3], alt: 3, cor: "#e9eef0", liso: [[.08, 7.22, -1, "#ffffff"], [1.13, 7.22, 1, "#ffffff"]], vaos: [{ em: 3.1, larg: 2, tipo: "vao" }] },
    { de: [8.86, 1.05], ate: [10.6, 1.05], alt: 3, liso: [[8.94, 10.52, 1, "#ffffff"]] }, { de: [10.6, 0], ate: [10.6, 7.3], alt: 3, liso: [[1.13, 7.22, -1, "#ffffff"]] },
    ...[13.7, 16.55, 19.4, 25.97, 32.5].map(x => ({ de: [x, 0], ate: [x, 7.3], alt: 3, liso: x > 19 ? [[.08, 7.22, 1], x > 25 ? [.08, 7.22, -1] : [.08, 7.22, -1, "#ffffff"]] : [[.08, 7.22, 1, "#ffffff"], ...(x > 16 ? [[.08, 7.22, -1, "#ffffff"]] : [])] })), { de: [28.37, 10.48], ate: [28.37, 17.78], alt: 3, liso: [[10.56, 17.7, -1], [10.56, 17.7, 1]] },
    { de: [.07, 23.7], ate: [.07, 32], alt: 3 }, { de: [.07, 32], ate: [3.4, 32], alt: 3, vaos: [{ em: 1.72, larg: 2.9, tipo: "vidraca" }] }, /* lado da escada: só parede; vidro é só na frente */ { de: [3.37, 28.25], ate: [3.37, 32], alt: 3.1 },
    { de: [.07, 7.3], ate: [.07, 23.7], alt: 3, grade: .45, vaos: [{ em: 9.3, larg: 2.2, tipo: "aberta" }] },
    /* muro do fundo da quadra, atrás da grade, com as cores das paredes */
    { de: [-21.9, -.4], ate: [-.02, -.4], alt: 3.1 },
    /* quadra: mureta baixa com tela; na ponta da frente, a arquibancada, com o portão da rampa */
    { de: [-20, 1], ate: [-20, 36.4], alt: 3.3, grade: .45, pe: -.6, corPe: "#f0e5c9" }, { de: [-20, 1], ate: [.07, 1], alt: 3.3, grade: .45, pe: -.6, corPe: "#f0e5c9" },
    { de: [-20, 36.4], ate: [-1.7, 36.4], alt: 2.9, liso: [[-20, -1.7, -1]], semListra: true }, { de: [-1.7, 32.6], ate: [-1.7, 36.4], alt: 2.7, grade: .12, pe: -.6, vaos: [{ em: 34.1, larg: 1.3, tipo: "telaDupla", aberto: -1, uma: 1 }] },
    /* grade que separa a arquibancada da quadra, com o portãozinho da quadra ao lado do da arquibancada */
    { de: [-20, 32.6], ate: [-1.7, 32.6], alt: 2.7, grade: .12, vaos: [{ em: -2.55, larg: 1.2, tipo: "telaDupla", aberto: -1, uma: 1 }] }, { de: [-1.7, 32.6], ate: [-.6, 32.6], alt: 2.7, grade: .12, pe: -.6 },
    { de: [-.6, 32], ate: [-.6, 33.3], alt: 2.7, grade: .12, pe: -.6 }, { de: [-.6, 32], ate: [.07, 32], alt: 2.7, grade: .12, pe: -.6 }, { de: [-.6, 33.3], ate: [11.6, 33.3], alt: 2.7, grade: .12, pe: -.6 }, { de: [11.6, 25.2], ate: [11.6, 33.3], alt: 2.7, grade: .12, pe: -.6 },
    { de: [11.6, 25.2], ate: [40.2, 25.2], alt: 2.7, grade: .12, pe: -.6, vaos: [{ em: 17.7, larg: 3.5, tipo: "portaoArco", aberto: -1 }] }, { de: [40.2, 17.78], ate: [40.2, 25.2], alt: 2.7, grade: .12, pe: -.6 }, { de: [39.07, 17.78], ate: [40.2, 17.78], alt: 2.7, grade: .12, pe: -.6 }
  ],
  /* móveis e coisas: tipo (desenhado em js/pecas.js), lugar e para que lado olha */
  coisas: [
    /* Sala de Informática */
    { t: "ilha", x: 11.98, z: 13.45, n: 3, id: 0 }, { t: "ilha", x: 15.4, z: 13.45, n: 2, id: 1 }, { t: "ilha", x: 11.98, z: 16.15, n: 3, id: 2 }, { t: "ilha", x: 15.4, z: 16.15, n: 2, id: 3 },
    { t: "quadroBranco", x: 17.52, z: 13.5, olha: "o", larg: 3, texto: "Hoje: redes" }, { t: "mesaProf", x: 17.05, z: 16.5, olha: "o" }, { t: "bancada", x: 10.86, z: 11.35, larg: 1.5 },
    { t: "cortina", x: 12.4, z: 17.69, olha: "n", larg: 2, aberta: 1 }, { t: "ar", x: 14.6, z: 17.68, olha: "n" }, { t: "ar", x: 11.9, z: 17.68, olha: "n" },
    /* corredor de baixo, conforme as fotos */
    { t: "placaPorta", x: 9.53, z: 7.42, olha: "s", nome: "Cozinha" },
    { t: "aviso", x: 10.4, z: 7.39, olha: "s" }, { t: "saida", x: 12.3, z: 7.38, olha: "s" }, { t: "muralCorredor", x: 22.2, z: 7.38, olha: "s", larg: 3.2, texto: "MURAL DA NOSSA ESCOLA", cores: ["#dfe5ee", "#ffd54a", "#cfd8e3", "#f0604d", "#e8ecf2"] },
    { t: "muralCorredor", x: 29.1, z: 7.38, olha: "s", larg: 1.7, texto: "AVISOS" }, { t: "muralCorredor", x: 31.7, z: 7.38, olha: "s", larg: 1.4, texto: "TRABALHOS" },
    { t: "hidrante", x: 18.3, z: 10.4, olha: "n" }, { t: "tvRodas", x: 20.2, z: 10.05, olha: "n" },
    /* Cozinha, conforme as fotos */
    { t: "bancadaPia", x: 6.24, z: .42, olha: "s", larg: 5.04, pias: [-.99, 1], itens: [["liquidificador", -2.2], ["garrafa", -.05, "#2b3140"], ["pote", .25, "#dbe7f0"], ["pote", 1.45, "#ffffff"], ["pote", 1.65, "#8ecae6"], ["pote", 1.85, "#f0604d"], ["pote", 2.05, "#e5d9b6"], ["garrafa", 2.3, "#e8b4c0"]] },
    { t: "bancadaPia", x: 4.05, z: 5.81, olha: "l", larg: 2.7, pias: [.35], itens: [["garrafa", .75, "#dfe9f2"]] }, { t: "cartazes", x: 3.73, z: 6.3, olha: "l" }, { t: "geladeira", x: 4.06, z: 4.08, olha: "l" }, { t: "placaPorta", x: 3.8, z: 3.1, olha: "l", nome: "Estoque" },
    { t: "bancadaPia", x: 8, z: 6.86, olha: "n", larg: 1.5, itens: [["caixa", -.35], ["pote", .2, "#ffffff"]] }, { t: "bancadaPia", x: 8.42, z: 5.7, olha: "o", larg: 1.7, pias: [0], itens: [["garrafa", .5, "#8ecae6"]] },
    { t: "bancadaPia", x: 1.2, z: .42, olha: "s", larg: 2, pias: [.35] }, { t: "bancadaPia", x: .5, z: 1.45, olha: "l", larg: 1.4 },
    { t: "fogao", x: 8, z: 1.85, olha: "o" }, { t: "fogao", x: 10.05, z: 1.75, olha: "o", larg: .8, bocas: 2 }, { t: "mesaCozinha", x: 6.4, z: 5.2 }, { t: "cadeira", x: 5.6, z: 5.2, olha: "l" }, { t: "cadeiraVerde", x: 6.4, z: 5.95, olha: "n" }, { t: "ventilador", x: 8.76, z: 1.62, olha: "o" }, { t: "ventilador", x: 8.76, z: 4.75, olha: "o" },
    ...SALAS_BAIXO.flatMap(s => s.coisas),
    /* Recreio */
    { t: "quadroAvisos", x: 10.27, z: 14.2, olha: "o" },
    ...[12.2, 13.95, 15.7, 17.45].flatMap(z => [{ t: "mesaRecreio", x: 1.8, z, larg: 2.6 }, { t: "mesaRecreio", x: 5.6, z, larg: 3.5 }]), { t: "lixeiras", x: 1.4, z: 7.75 }, { t: "bebedouroAco", x: 3.3, z: 7.72 },
    { t: "pilar", x: 3.5, z: 11.5 }, ...[17.5, 24.2, 28.2, 31.8].flatMap(z => [.3, 3.5, 10.35].filter(x => !(x === 10.35 && z < 17))  .map(x => ({ t: "pilar", x, z }))),
    { t: "elevador", x: 1.1, z: 25.3, olha: "n" }, { t: "escada", x: 1.72, z: 30.13, olha: "n", larg: 3, comp: 3.6, aberta: 1 }, { t: "escada", x: 37.15, z: 8.89, olha: "o", larg: 2.94, comp: 3.6 },
    /* Quadra */
    ...[-17.6, -13.7, -9.9, -6.1, -2.3].map(x => ({ t: "arandela", x, z: -.31, olha: "s" })),
    { t: "coberta", x0: -20, x1: -.1, z0: 1, z1: 32.6, zf: 36.9, tesouras: [1.2, 6.6, 12.7, 17.4, 22.6, 27.6, 32.4] }, { t: "muroVizinho", x: -22, z0: -3, z1: 42 }, ...[1.2, 6.6, 12.7, 17.4, 22.6, 27.6, 32.4].flatMap(z => [-19.8, -.4].map(x => ({ t: "poste2", x, z }))),
    { t: "trave", x: -10, z: 3.3, olha: "s" }, { t: "trave", x: -10, z: 30.5, olha: "n" }, { t: "arquibancada", x0: -19.6, x1: -4.4, z0: 33.85, z1: 36.25 }, { t: "folha", x: -.1, z: 8.2 }, { t: "folha", x: -.1, z: 10.4 }, { t: "mural", x0: -19.7, x1: -2, z: 36.5 },
    /* Pátio da entrada */
    { t: "portico", x: 17.9, z: 25, larg: 5.2, texto: ["Escola Municipal", "de Ensino Fundamental", "Juscelino Kubitschek"] }, { t: "grelha", x: 24.8, z: 18.24, olha: "s", larg: 28.5 }, { t: "placaInaug", x: 12.6, z: 18.75, olha: "s" }, { t: "mastros", x: 16.6, z: 19.6 }, { t: "banco", x: 23.1, z: 20 }, { t: "bicicletario", x: 27.15, z: 24.82, olha: "s", larg: 4.7 }, { t: "banco", x: 28, z: 20 }, { t: "banco", x: 33, z: 20 },
    { t: "suporte", x: 39.3, z: 20, texto: "Patinete" }, { t: "suporte", x: 39.3, z: 22.4, texto: "Bicicleta" },
    /* do lado de fora da grade */
    { t: "degraus", x: 17.7, z: 25.3, larg: 3.5 }, { t: "rampa", x0: 3.3, x1: -1.7, z: 34.1, larg: 1.36 }, /* rampa em L: desce junto da grade até o canto, vira e segue para a pracinha */
    { t: "rampa", x0: 13, x1: 15.95, z: 26.05, larg: 1.25, ate: -.3 }, { t: "rampa", x0: 11.72, x1: 13, z: 26.05, larg: 1.25, de: -.3, ate: -.3, lados: [-1] }, { t: "rampa", eixo: "z", x0: 26.67, x1: 25.42, z: 12.36, larg: 1.26, de: -.3, ate: -.3, lados: [-1] }, { t: "rampa", eixo: "z", x0: 29.7, x1: 26.67, z: 12.36, larg: 1.26, de: -.3 },
    { t: "banco", y: -.6, x: 22.8, z: 30.9 }, { t: "banco", y: -.6, x: 20.8, z: 28.8, giro: 1 }, { t: "banco", y: -.6, x: 24.8, z: 28.8, giro: 1 }, { t: "banco", y: -.6, x: 39.3, z: 28.2, giro: 1 }, { t: "banco", y: -.6, x: 14.1, z: 36, giro: 1 },
    { t: "canteiro", y: -.6, x0: 15.1, z0: 32.7, x1: 25.4, z1: 33.5 }, { t: "canteiro", y: -.6, x0: 15.1, z0: 33.5, x1: 15.9, z1: 41.2 }, { t: "canteiro", y: -.6, x0: 28.4, z0: 33.2, x1: 34.2, z1: 34 }, { t: "canteiro", y: -.6, x0: 33.9, z0: 34, x1: 34.7, z1: 45 },
    { t: "poste", y: -.6, x: 27, z: 31.5 }, { t: "poste", y: -.6, x: 14, z: 31 }, { t: "poste", y: -.6, x: 40, z: 35 },
    { t: "arvore", y: -.6, x: 22.8, z: 28.8, k: 1.5 }, { t: "arvore", y: -.6, x: 24.6, z: 47.3, k: 1.3 }, { t: "arvore", y: -.6, x: 34, z: 29.3, k: .7 }, { t: "arvore", y: -.6, x: 18, z: 38, k: .8 }, { t: "arvore", y: -.6, x: 33, z: 39, k: .8 }, { t: "arvore", y: -.6, x: -4.4, z: 40, k: 1 }, { t: "arvore", y: -.6, x: 3, z: 40, k: .8 }, { t: "quiosque", y: -.6, x: 8.3, z: 45.9 },
    { t: "pergola", y: -.6, x: 22.3, z: 38, larg: 4.6 }, { t: "escorregador", y: -.6, x: 2.6, z: 42.3, teto: "#e2543f", tubo: "#3fa34d" }, { t: "escorregador", y: -.6, x: -2.6, z: 46, teto: "#3b6fd1", tubo: "#14b8a6" },
    ...[[-10.8, 45.2], [-12.6, 42.6], [20.3, 44.5], [29.8, 43.6]].map(([x, z]) => ({ t: "palmeira", y: -.6, x, z })), ...[[17.4, 35.6], [17.6, 46.4], [20, 41.2], [25, 35.4], [30.6, 36.2], [31.4, 46.4], [36.4, 36], [36.6, 43], [33.4, 30.2], [36.6, 30]].map(([x, z]) => ({ t: "flor", y: -.6, x, z })),
    { t: "banco", y: -.6, x: -14, z: 45, giro: 1 }, { t: "banco", y: -.6, x: -8.2, z: 43, giro: 1 }, { t: "banco", y: -.6, x: -11, z: 48.6 }, { t: "banco", y: -.6, x: 27, z: 49.3 }, { t: "banco", y: -.6, x: 17, z: 49.3 }, { t: "banco", y: -.6, x: 39.4, z: 41, giro: 1 },
    /* limites da calçada, ao lado do prédio */
    { t: "fim", x: 41.1, z: 25.2, larg: 1.8 }, { t: "fim", x: -20.5, z: 36.4, larg: 1 }
  ],
  /* casas da rua, só para o horizonte */
  casas: [[-34, -8, "#ffd9a0"], [-34, 46, "#ffc9c0"], [52, 2, "#d8ccff"], [52, 14, "#ffe08a"], [52, 27, "#ffc9c0"], [52, 40, "#bfe3ff"], [-14, 62, "#ffc9c0"], [0, 61, "#bfe3ff"], [14, 62, "#ffd9a0"], [28, 61, "#d8ccff"], [41, 62, "#ffe08a"], [-10, -12, "#d8ccff"], [6, -12, "#ffe08a"], [22, -12, "#ffc9c0"], [36, -12, "#bfe3ff"]],
  rodas: [
    { tipo: "patinete", x: 38.2, z: 20, olha: "o" },
    { tipo: "bicicleta", x: 38.1, z: 22.4, olha: "o" }
  ],
  bancada: { x: 11.65, z: 11.35, seta: 10.9, onde: "A bancada fica dentro da sala, à direita de quem entra." },
  /* volta do teste de velocidade */
  volta: [[24.5, 21.6], [9, 21], [8.4, 15], [5, 9.6], [-6, 12], [9, 9], [16.9, 9.2], [16.9, 11.4], [13, 11.4], [16.9, 9.2], [9, 9], [20, 21]],
  /* os desenhos são os que já existem no avatar (js/podio.js); aqui fica só o lugar e o que cada um fala no passeio */
  pessoas: [
    { id: "prof", nome: "Prof. Welington", com: "o Prof. Welington", x: 15.5, z: 9.7, olha: "n", alto: 1.14 },
    { id: "geane", nome: "Diretora Geane", com: "a Diretora Geane", x: 20.6, z: 20.2, olha: "l", alto: 1.1 },
    { id: "railena", nome: "Secretária Railena", com: "a Secretária Railena", x: 8.2, z: 21.6, olha: "l", alto: 1.1 },
    { id: "vigia", nome: "Vigia", com: "o vigia", x: 14.2, z: 23.5, olha: "l", alto: 1.12, nitido: 1, espera: 1.6, rota: [[21.4, 23.5], [14.2, 23.5]] },
    { id: "colega1", nome: "Colega da quadra", com: "o colega", x: -4.4, z: 13.6, olha: "l" },
    { id: "colega2", nome: "Colega do pátio", com: "a colega", x: 29, z: 22.6, olha: "o", rota: [[29, 22.6], [34, 23.2], [35, 21.6], [30, 21.4]] }
  ]
};
