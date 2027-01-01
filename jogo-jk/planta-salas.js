/* ============================================================
   🪑 SALAS MONTADAS PELO PROFESSOR na página "Monte a sala da JK": diretoria, coordenação, auditório e laboratório.
   Cada móvel: [peça, x, z, para onde olha, opções], em metros, contados do canto de dentro da sala (o mesmo desenho da página).
   Porta aberta: v soma 1 = abre para fora, 2 = dobradiça do outro lado.
   ============================================================ */
(() => {
  const P = JK_PLANTA, piso = { cor: "#f7f8fa", cor2: "#eceff3", ladrilho: 1.02 };
  const sala = (pl, { id, nome, x0, z0, x1, z1, placa, abre, k = 1 }, moveis) => {
    pl.pisos.push(Object.assign({ x0, z0, x1, z1 }, piso)); pl.lugares.unshift({ id, nome, x0, z0, x1, z1, teto: 3, fechado: true, abre, placa });
    moveis.forEach(([t, x, z, olha, o]) => pl.coisas.push(Object.assign({ t, x: x0 + .08 + x, z: z0 + .08 + z * k, olha }, o)));
  };
  const cima = P.andar, AC = "ar", CO = "cortina", FP = "folhaPorta", aco = "#8b969e";

  sala(cima, { id: "dir", nome: "Diretoria", x0: 7.35, z0: 21.43, x1: 10.37, z1: 24.33, placa: { x: 7.25, z: 22.1, dir: "o" }, abre: [8.9, 23] }, [
    [FP, -.08, .59, "l", { larg: .86, v: 2 }], [FP, 2.36, 2.82, "n", { larg: .86, v: 1 }], [CO, 2.78, 1.41, "o", { larg: 1.9, aberta: 1 }], [AC, 2.86, 1.2, "o"],
    ["mesaEsc", 2.05, .6, "o"], ["cadeira", 2.6, .65, "o"], ["mesaEsc", .6, 1.4, "s", { com: "papeis" }], ["cadeira", .55, 1.95, "n"], ["cadeiraGiro", 1.35, .28, "s"],
    ["armario", .65, 2.51, "n", { cor: aco }], ["armario", 2.62, 2.25, "o", { cor: aco }]
  ]);

  sala(cima, { id: "coord", nome: "Coordenação", x0: 3.37, z0: 28.48, x1: 10.37, z1: 32, placa: { x: 3.97, z: 28.38, dir: "n" }, abre: [3.97, 28.48] }, [
    [FP, .53, -.08, "s", { larg: .9 }], ...[1.55, 4.14].map(x => [CO, x, 3.27, "n", { larg: 1.5, aberta: 1 }]), [AC, 3.2, 3.35, "n"], ["cortica", 3.2, 0, "s", { so: 1 }],
    ["mesaEsc", 2.4, .6, "o", { com: "computador" }], ["cadeira", 2.95, .6, "o"], ["cadeira", 1.7, .85, "l"], ["mesaImp", 4.25, .3, "s", { larg: 1.4, cor: "branca" }],
    ["mesaEsc", 1.35, 2.4, "s"], ["cadeira", 1.4, 2.95, "n"], ["cadeira", 1.15, 1.8, "s"], ["cadeira", 2.85, 2.65, "o"], ["mesaEsc", 4, 3.05, "s", { com: "papeis" }], ["cadeira", 4.3, 2.5, "s"],
    ["armario", .24, 1.5, "l", { larg: 1.05, cor: aco }], ["gaveteiro", 5.4, 3.05, "o"],
    /* banheirinho do canto */ ["vaso", 6.5, 2.84, "o"], ["lavatorio", 6.64, 2.1, "o"]
  ]);

  sala(P, { id: "ciencias", nome: "Laboratório", x0: 19.4, z0: 0, x1: 25.97, z1: 7.3, k: 1.02, placa: { x: 25.3, z: 7.4, dir: "s" }, abre: [25.3, 7.3] }, [
    [FP, 5.82, 7.08, "n", { larg: .95 }], ...[1.72, 4.72].map(x => [CO, x, .01, "s", { larg: 1.9, aberta: 1 }]),
    ["bancadaMarmore", 3.2, .3, "s", { larg: 6.4 }], ["bancadaMarmore", 6.1, 2.8, "o", { larg: 4.4, pias: 1, torneiras: 1 }], ["bancadaMarmore", .3, 3.05, "l", { larg: 4.9, pias: 2, torneiras: 2 }],
    ["ilhaMdf", 3.15, 2.95, "s"], ["plateia", 3.15, 1.95, "s", { n: 3, filas: 1 }], ["plateia", 3.15, 4.05, "n", { n: 3, filas: 1 }],
    ["quadroBranco", 3, 6.98, "n", { texto: "Vamos descobrir!" }], ["mesaProf", 2.1, 5.7, "n"], ["cadeiraAlm", 2.1, 6.35, "n"], ["esqueleto", 5.3, 1.2, "n"],
    ...[["cranio", 3.1, 3.4], ["cerebro", 4.3, 3.3], ["coracao", 2.25, 3.15], ["dente", 3.15, 2.65]].map(([t, x, z]) => [t, x, z, "s", { y: .74 }]),
    ...[["olho", 4.3, .4], ["microscopio", .45, .45], ["vidraria", 1.3, .35], ["erlenmeyer", 2.35, .45], ["bequer", 3, .3], ["dna", 4.05, .3]].map(([t, x, z]) => [t, x, z, "s", { y: .9 }])
  ]);

  sala(P, { id: "auditorio", nome: "Auditório", x0: 17.62, z0: 10.48, x1: 28.37, z1: 17.78, k: 1.02, placa: { x: 27.7, z: 10.38, dir: "n" }, abre: [27.7, 10.48] }, [
    [FP, 10, -.08, "s", { larg: .95, v: 2 }], ...[1.9, 5.4, 8.9].map(x => [CO, x, 6.99, "n", { aberta: 1 }]), [AC, 8.75, 7, "n"], [AC, 2.3, 7, "n"],
    ["plateia", 4.05, 3.45, "l", { n: 9, filas: 8 }], ["quadroBranco", 10.58, 3.55, "o", { texto: "Bem-vindos!" }], ["mesaProf", 9.15, 6.1, "o", { larg: 1.8, prof: .7 }], ["cadeiraAlm", 9.85, 6.25, "o"]
  ]);
})();
