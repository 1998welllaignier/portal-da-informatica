/* ============================================================
   🌳 PLANTA DA RUA (só dados): pracinha, calçadas, ruas, estacionamento e corredor de trás. Peças em js/pecas-rua.js.
   Medidas em metros, como em planta.js. O chão da pracinha fica em y = -.6; a rua, um pouco mais baixa.
   ⚠️ Nunca pôr: nome de rua ou de loja (os letreiros dizem só o tipo: FARMÁCIA, LOTÉRICA, MODA), endereço, placa de carro, câmeras, caixas de energia nem como se entra pelos fundos.
   ============================================================ */
window.JK_RUA = (() => {
  const PED = "#dedad0", CIM = "#bdb8ac", ASF = "#a1978b", TAT = "#dcb552", y = -.6, arr = (a, b, n, f) => Array.from({ length: n }, (_, i) => f(a + (b - a) * (n < 2 ? .5 : i / (n - 1)), i));
  /* a calçada de frente para o nascente sobe até ficar no nível do prédio */
  const sobe = z => z >= 24 ? 0 : z <= 4 ? .6 : (24 - z) / 20 * .6;
  const LX = z => z < 5 ? 41.8 : z < 28 ? 41.8 + (z - 5) * .108 : 44.3, SZ = x => 48.5 + (41.2 - x) * .0808;   // linha da guia: leste e sul
  const leste = [-40, -20, -5, 4, 14, 24, 28, 36, 44.2].map(z => [LX(z), z, sobe(z)]), canto = [[44.1, 45.8], [43.3, 47.4], [42.2, 48.3]], sul = [41.2, 20, 0, -17].map(x => [x, SZ(x)]), oeste = [[-18.9, 52.8], [-20.6, 51.3], [-21.8, 48.6], [-22.9, 42], [-23.6, 36], [-23.6, -4], [-23.6, -40]], guia = [...leste, ...canto, ...sul, ...oeste];
  const dentro = (V, d) => V.map(([x, z]) => [x - d, z]), faixa = (A, B, o) => A.slice(1).map((_, i) => Object.assign({ V: [A[i], A[i + 1], B[i + 1], B[i]] }, o));
  /* linha paralela à guia, d metros para dentro */
  const para = d => [...[25.3, 28, 36, 43.4].map(z => [LX(z) - d, z]), [43.4 - d * .8, 46.6 - d * .8], ...[41.2 - d * .5, 20, 0, -16].map(x => [x, SZ(x) - d]), [-19.4 + d * .6, 51.4 - d * .7], [-21.6 + d, 47], [-22.9 + d, 41], [-23.6 + d, 36.8]];
  const P1 = para(1.15), P2 = para(1.5), B = para(2.5), rua = (d0, d1, a = 98, b = -60) => [[a, SZ(a) + d0], [b, SZ(b) + d0], [b, SZ(b) + d1], [a, SZ(a) + d1]];
  const terreno = [
    /* ruas */
    { V: rua(-.5, 9.5), cor: ASF, y: -.78 }, ...faixa(leste.concat([[44.3, 58]]), leste.concat([[44.3, 58]]).map(([x, z, s]) => [x + 9, z, s]), { cor: ASF, y: -.776 }), { V: [[-21, -40], [-21, 54], [-31.6, 54], [-31.6, -40]], cor: "#b39a80", y: -.772 },
    { V: [[42, 42], [56, 42], [56, 58], [32, 58], [32, 49], [42, 48]], cor: ASF, y: -.784 }, { V: [[-34, 46], [-16, 46], [-16, 62], [-34, 62]], cor: ASF, y: -.784 },
    { V: rua(9.5, 12.4, 43.6), cor: CIM, y: -.62 }, { V: rua(9.5, 12.4, 98, 53.6), cor: CIM, y: -.62 },
    /* a rua lateral segue em frente, depois da esquina */
    { V: [[43.4, 55], [53.8, 55], [53.8, 104], [43.4, 104]], cor: ASF, y: -.788 }, { V: [[53.2, 40], [53.4, 45.6], [54.5, SZ(54.5)], [98, SZ(98)], [98, 36], [56, 36]], cor: CIM, y: -.625 }, { V: [[40, 59], [43.6, 59], [43.6, 104], [40, 104]], cor: CIM, y: -.625 }, { V: [[53.6, 58], [57, 58], [57, 104], [53.6, 104]], cor: CIM, y: -.625 }, { V: [[43.8, 57.9], [48.4, 57.9], [48.4, 58.25], [43.8, 58.25]], cor: "#eeebe2", y: -.765 }, ...[48.5, 48.85].map(x => ({ V: [[x, 59], [x + .14, 59], [x + .14, 100], [x, 100]], cor: "#d9b04a", y: -.765 })), ...faixa(leste.map(([x, z, s]) => [x + 9, z, s]), leste.map(([x, z, s]) => [x + 12, z, s]), { cor: CIM, y: -.62 }), { V: [[-31.6, -40], [-31.6, 53], [-33.6, 53], [-33.6, -40]], cor: CIM, y: -.62 },
    /* faixa de pedestre e tracinhos do meio */
    ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ V: [[-13, 1.1], [-10.2, 1.1], [-10.2, 1.65], [-13, 1.65]].map(([x, d]) => [x, SZ(x) + d + i * 1.15]), cor: "#eeebe2", y: -.765 })), ...arr(-40, 40, 21, x => ({ V: [[x, 4.7], [x + 1.8, 4.7], [x + 1.8, 4.82], [x, 4.82]].map(([a, d]) => [a, SZ(a) + d]), cor: "#dcd8cd", y: -.765 })).filter(p => p.V[0][0] < -15 || p.V[0][0] > -9),
    /* calçada de cimento, com o piso tátil amarelo, e o miolo de bloquinhos */
    ...faixa([-40, -20, -5, 4, 14, 24].map(z => [39.9, z, sobe(z)]), [-40, -20, -5, 4, 14, 24].map(z => [LX(z), z, sobe(z)]), { cor: CIM, y }), { V: [[39.9, 24], [LX(24), 24], ...leste.slice(-3), ...canto, ...sul, ...oeste.slice(0, 5), [-20, 36], [-1.7, 32.6], [11.6, 25.2]], cor: CIM, y: y - .01 }, { V: [[-22, -40], [-22, 36.5], [-23.6, 36.5], [-23.6, -40]], cor: CIM, y: y - .004 },
    { V: [...B.slice(0, -1), [-20.4, 37.4], [-1.4, 37.4], [-1.4, 35.6], [4, 35.6], [12.6, 33.8], [13.4, 27], [41.5, 26.6]].filter((v, i) => i !== 0), cor: "#b7bbc0", bloq: 1, y }, ...faixa(P1, P2, { cor: TAT, y: y + .008 }), ...arr(26, 52, 1, () => ({ V: [[41.4, 32.4], [LX(33) - 1.3, 32.4], [LX(33) - 1.3, 32.75], [41.4, 32.75]], cor: TAT, y: y + .008 })),
    /* corredor de trás e lateral: cimento. Estacionamento: bloquinhos */
    { V: [[.07, 0], [39.07, 0], [39.07, 17.78], [40.2, 17.78], [40.2, -5], [15.4, -3.2], [.07, -3.2]], cor: "#b3ada0", y: .012 }, { V: [[-21.9, -3.2], [.07, -3.2], [.07, 1], [-21.9, 1]], cor: "#b3ada0", y: .012 }, { V: [[-2, .95], [.07, .95], [.07, 7.3], [-.6, 7.3], [-.6, 32.6], [-2, 32.6]], cor: "#b7bbc0", bloq: 1, y: .014 }, { V: [[11.6, -3.1], [15.4, -3.2], [40.2, -5], [40.2, -14.6], [11.6, -14.6]], cor: "#b7bbc0", bloq: 1, y: .004 }, { V: [[40.2, -12.4], [40.2, -8.2], [41.9, -8.6], [41.9, -12]], cor: "#e6e3da", y: .012 },
    /* vagas pintadas */
    ...[16.6, 19.2, 21.8, 24.4, 27, 29.6, 32.2, 34.8].map(x => ({ V: [[x, -14], [x + .1, -14], [x + .1, -9.3], [x, -9.3]], cor: "#dccf9a", y: .018 })), { V: [[16.6, -13.9], [34.9, -13.9], [34.9, -13.8], [16.6, -13.8]], cor: "#dccf9a", y: .018 }
  ];
  const c = (t, x, z, o) => Object.assign({ t, x, z, y }, o), T = (V, mudas) => ({ t: "floreira", y, V, mudas }), G = (V, o) => Object.assign({ t: "leito", y, V }, o), PEDRA = { dentro: PED, f: .07 };
  const coisas = [
    /* ---- canteiros do lado da rua lateral ---- */
    G([[30, 27.4], [37.4, 27.4], [35.9, 29.5], [31, 30]]), G([[38.1, 27.4], [41, 27.4], [41, 32], [38.4, 31.8], [33.4, 30.5], [36.1, 29.9], [37.4, 28.7]]), ...[[31.5, 28.6], [34.1, 28.5], [36.2, 28.2], [39.4, 29.9]].map(([x, z]) => c("vasoFlor", x, z, { r: .75 })),
    T([[31.2, 33.1], [34, 33.9], [36.7, 33.7], [36.8, 43], [35.9, 43], [35.8, 38.8], [34, 38.4], [32.7, 37], [32.1, 35.2], [33.6, 35], [31, 34.2]], [[35.6, 34.5], [36.3, 36], [36.3, 38], [36.3, 40], [36.3, 42], [33.3, 36.6]]), c("vasoFlor", 34.6, 36.6, { r: .85 }),
    G([[29.2, 35.4], [31, 34.5], [31.8, 35.3], [32.4, 37.1], [33.8, 38.7], [35.6, 39.1], [35.7, 43.4], [34.9, 43.4]]), G([[37.2, 35.6], [39.3, 36.6], [40.9, 38.4], [40.9, 44.6], [39.9, 45.5], [38.4, 45.3], [37.2, 44]]), c("vasoFlor", 39.4, 38.5, { r: .75 }), c("vasoFlor", 38.3, 40.2, { r: .75 }), c("cerca", 39.5, 42.3, { w: 2, d: 3.6 }), c("cerca", 38.9, 44.5, { w: 1.5, d: .7 }),
    G([[27.1, 37.7], [28.1, 38], [32.1, 42.3], [28.5, 42.4], [26.2, 41.2], [25.9, 39.5]]), T([[24.7, 41], [25.9, 41.5], [28.4, 42.7], [32.6, 42.6], [33.8, 44], [28.1, 44], [25.1, 42.6]], [[26.3, 42.3], [28.4, 43.3], [30, 43.3], [31.6, 43.3]]), G([[26.9, 44.4], [33.5, 44.4], [34.8, 45.9], [27.5, 46.9], [26.6, 45.9]], PEDRA), c("cerca", 28.6, 45.5, { w: 2.4, d: 1.2 }), c("vasoFlor", 32.1, 45.2, { r: .6 }),
    /* ---- meio da pracinha: árvore da entrada, pérgula com flores e floreira em zigue-zague ---- */
    G([[16.2, 31], [26.2, 31], [26.2, 35.2], [24.9, 36], [24.9, 39.6], [17, 39.6], [16.2, 38.6]]), T([[16.4, 31.2], [26, 31.2], [26, 32.2], [22.4, 32.2], [21.4, 33.1], [18.2, 33.1], [17.4, 34], [17.4, 39.2], [16.4, 39.2]], [[18, 32.1], [20, 32.2], [23.6, 31.7], [25, 31.7], [16.9, 34.6], [16.9, 36.2], [16.9, 38]]), c("pergola", 21.4, 37.1, { larg: 5 }),
    T([[16.8, 40.6], [23.6, 40.6], [23.6, 41.5], [20.6, 41.5], [19.6, 42.2], [16.8, 42.2]], [[17.6, 41.3], [19, 41.3], [20.6, 41], [22.4, 41]]), G([[16.8, 42.4], [19.8, 42.4], [20.8, 41.7], [23.3, 41.7], [23.9, 43.2], [23.9, 47], [22.4, 48], [16.8, 48.4]]), ...[[18.2, 44.1], [22, 43.9], [20.1, 45.9]].map(([x, z]) => c("vasoFlor", x, z, { r: .85 })), c("cerca", 18, 47.4, { w: 1.6, d: .7 }),
    c("arvorona", 22.8, 28.9), c("banco", 22.8, 30.5), c("banco", 20.6, 28.8, { giro: 1 }), c("banco", 25, 28.8, { giro: 1 }),
    /* ---- coreto e as palmeiras caiadas ---- */
    c("coreto", 10.4, 44.6), G([[13.2, 48.2], [14.9, 48.1], [14.9, 37.8], [14.2, 37.8], [14.6, 42]], {}), G([[6.6, 48.9], [7.3, 48.4], [8.1, 48.8], [9, 48.4], [9.9, 48.8], [10.6, 49.4], [9.9, 49.9], [8.9, 49.7], [8, 50.2], [6.9, 49.9]], {}), c("palmeiras", 8.5, 49.2, { caiado: 1, pes: [[-.9, 0, 3.4], [-.3, .2, 4.3], [.35, -.1, 3.8], [1, .2, 4.5]] }),
    /* ---- parquinho: gramado em forma de gota ---- */
    G([[8, 37.6], [7.5, 39.5], [6.6, 42.3], [5, 45.4], [2.6, 47.6], [.1, 48.9], [-1.9, 49.2], [-3.4, 48.3], [-4.3, 46.4], [-4.2, 44.2], [-3.3, 42.5], [-1.5, 41.3], [1.6, 40.8], [2.4, 40.2], [2.4, 37.6]], { dentro: "#9fae62" }), c("brinquedo", 3.9, 40.9, { olha: "s", teto: "#d94b3c", teto2: "#b93a2f", tubo: "#e9843a", escada: "#3fa34d" }), c("brinquedo", -.9, 45.1, { olha: "l", teto: "#3b6fd1", teto2: "#2c56ab", tubo: "#2fa05a", escada: "#e2543f", arco: "#7ad03a" }),
    { t: "leito", y, x: 1.9, z: 49.6, r: .9, dentro: "#86bb4e" }, c("palmeiras", 1.9, 49.6, { toco: 1, caiado: 1, pes: [[-.3, 0, 3.2], [.3, .15, 2.6], [.05, -.3, 2.9]] }),
    /* ---- canto do mural: guias em curva, palmeiras e dracena ---- */
    { t: "leito", y, x: -6.1, z: 46.9, r: 1.5 }, c("palmeiras", -6.1, 46.9, { pes: [[-.7, .2, 3.6], [-.1, -.4, 4.4], [.5, .3, 3.9], [.1, .6, 3.3]] }),
    G([[-13.5, 45.1], [-12, 45.7], [-11, 47.3], [-10, 48.8], [-8.4, 49.5], [-6.3, 49.3], [-6.1, 50.1], [-8.6, 50.5], [-10.8, 49.8], [-12, 48], [-12.9, 46.6], [-13.8, 46]]), G([[-15.4, 41.3], [-13, 41.3], [-14.1, 43.6]], PEDRA), G([[-12.1, 41.9], [-11, 44], [-13.3, 44]], PEDRA), G([[-11.3, 41.2], [-8, 41.1], [-6.3, 41.7], [-3.9, 40.9], [-4.9, 42.5], [-6.6, 42.7], [-8.6, 42.1], [-10.3, 42.5]]),
    c("dracena", -14, 49.8), c("cerca", -7.4, 41.6, { w: 1.6, d: .6 }),
    /* ---- postes, lixeirinhas e bancos ---- */
    ...[[37.1, 31.9], [31.2, 31.6], [27.2, 35.5], [36.9, 45.4], [25.3, 44], [15.6, 36.4], [15.6, 47.6], [12.8, 36.6], [5.9, 48.9], [-4.9, 43.2], [-9.4, 45.2], [-15.8, 46.2], [-16.4, 40.4], [1.4, 39.4]].map(([x, z]) => c("poste", x, z)),
    ...[38, 27, 16, 4.5, -6.5, -16].map(x => c("posteAlto", x, SZ(x) - 2.3, { olha: "s" })), ...[28.5, 39].map(z => c("posteAlto", LX(z) - 2.2, z, { olha: "s" })),
    c("lixeirinha", 25.7, 48.2), c("lixeirinha", 41.9, 34.6), c("lixeirinha", -4.6, 39.6),
    ...[36, 31, 21, 12.6, 4.6, -3, -9.5].map(x => c("banco", x, SZ(x) - 2.15)), ...[30, 36.6, 41.6].map(z => c("banco", 41.8, z, { giro: 1 })), ...[-17.6, -12.6, -7.2].map(x => c("banco", x, 39.4)), c("banco", -18, 46.2, { giro: 1 }), c("banco", -9, 46.4), c("banco", -16.4, 43.2, { giro: 1 }), c("banco", 15.8, 44.4, { giro: 1 }), c("banco", 5.7, 47, {}), c("banco", 28.3, 33),
    /* guia branca em volta da quadra toda; ninguém passa para a rua */
    { t: "meioFio", y, V: guia },
    /* ---- corredor de trás e estacionamento ---- */
    { t: "grelha", x: 9, z: -1, olha: "s", larg: 60, y: .012 }, ...[[3, -2], [12, -2.2], [21, -2.4], [30, -3], [37.4, -3.4]].map(([x, z]) => ({ t: "tampa", x, z })), { t: "ripado", x: 31.2, z: -.08, olha: "n", larg: 14.6 },
    { t: "muroTorto", de: [15.4, -3.2], ate: [40.1, -5], alt: 2.5, lado: 1 }, { t: "muroAntigo", x0: .07, x1: 11.5, z: -3.2, lado: 1, alt: 2.9 }, { t: "torre", x: 12.5, z: -4.1 }, { t: "muroAntigo", x0: 8.5, x1: 40.2, z: -14.7, lado: 1, alt: 4.3, pintado: 1 }, { t: "paredao", x0: 13.3, x1: 36.6, z: -14.7 }, { t: "muroFundo", x: 11.5, z0: -14.6, z1: -3.2, alt: 2.9 }, { t: "despensa", x0: 11.6, x1: 15, z0: -13.7, z1: -10.2 }, { t: "casaBomba", x0: 11.75, x1: 13.55, z0: -9.65, z1: -8, cano: -4.7 },
    /* quartinho do gás, como na planta: porta de correr virada para o corredor de trás */
    { t: "portaGas", x: 10.95, z: -.08, olha: "n", lado: 1 }, ...[9.3, 9.75, 10.2, 10.65].map(x => ({ t: "botijao", x, z: .62 })),
    /* atrás da cozinha menor: pia de inox, telhadinho e a mureta; no fim, o poste */
    { t: "piaInox", x: 1.5, z: -.1, olha: "n", larg: 1.5 }, { t: "telhadinho", x0: .2, x1: 3.8, de: [-.1, -3.08], alt: [2.84, 2.42] }, { t: "muretaTorta", V: [[10.9, -3.05], [.25, -2.4], [.25, -3.1]], alt: .9 }, { t: "posteFundo", x: -21.3, z: -2.2, fios: [[-32.2, 6.5, 8], [.2, 6, .3]] },
    /* grelha verde entre a quadra e o pátio, para escoar a água */
    { t: "grelha", x: -1.3, z: 16.8, olha: "l", larg: 31.2, y: .016 },
    /* portão verde de chapa entre o corredor da quadra e a parte de trás */
    { t: "portaoChapa", x0: -1.79, x1: -.4, fim: 0, z: 1 },
    /* arandelas nos muros, dos dois lados */
    ...[16.8, 20.7, 24.6, 28.5, 32.4, 36.3].flatMap(x => [1, -1].map(s => ({ t: "arandelaMuro", x, z: -3.2 - (x - 15.4) * .0729 + s * .1, olha: s > 0 ? "s" : "n" }))), ...[3, 7, 10.6].map(x => ({ t: "arandelaMuro", x, z: -3.09, olha: "s" })),
    /* portãozinho de duas folhas entre o corredor de trás e o estacionamento, aberto para o aluno passar */
    { t: "portaoRua", x: 14.47, z: -3.25, olha: "s", larg: 1.6, h: 2.05, abre: 84, passa: 1 }, { t: "muroAntigo", x0: 12.85, x1: 13.53, z: -3.25, lado: 1, alt: 2.4 },
    { t: "portaoRua", x: 40.2, z: -10.3, olha: "l", larg: 4.1, abre: 32 }, { t: "moto", x: 27, z: -5.1, olha: "l" }, { t: "moto", x: 38.6, z: -13.9, olha: "o", cor: "#2b2f38" }, { t: "quadriciclo", x: 36.2, z: -13.2, olha: "l" }, { t: "carro", x: 20.5, z: -11.6, olha: "n", cor: "#5d5a66" }, { t: "carro", x: 25.7, z: -11.6, olha: "s", cor: "#f2f2ef" }, { t: "mato", x0: 29, x1: 39.8, z0: -4.55, z1: -5.35, n: 26 }, { t: "mato", x0: 39.9, x1: 39.9, z0: -5.4, z1: -7.9, n: 6 }, { t: "barril", x: 40.85, z: -13.1 }, { t: "barril", x: 40.9, z: -13.9, cor: "#3d6bb0" }
  ];
  /* do outro lado das ruas: casas e lojas sem nome, só para o horizonte (não dá para ir até lá) */
  const sulL = [[37.9, 7.4, 3.7, "#2f3138", { faixa: "#f3d64a", toldo: "#d9443f", portas: 1, cp: ["#50402f"] }], [32.2, 3.8, 3.6, "#8d6bb0", { portas: 1, toldo: "#d9dde2" }], [26.6, 7.2, 3.9, "#e8dfc6", { faixa: "#f0d36b", toldo: "#e7e9ec" }], [19, 7.4, 3.6, "#e6a93c", { toldo: "#e6a93c" }], [11.4, 7.2, 4.2, "#353a44", { faixa: "#5f6673" }], [4, 7, 3.5, "#4f7fc0", { toldo: "#dfe3e8" }], [-3.6, 7.6, 3.6, "#d8707a", { faixa: "#f3ece0" }], [-12.4, 9.4, 6.8, "#dba3a0", { alto: 1, portas: 3 }], [-21.4, 7.6, 3.6, "#7fb7a6", { toldo: "#e9e4d6" }], [-30, 8.4, 6.6, "#eeeae2", { alto: 1, portas: 3, faixa: "#c94f45" }]];
  const longe = [
    /* esquina: a farmácia, a loja de toldo vermelho e as casas da rua que segue */
    { t: "casaPreta", x: 54.2, z: -8.4, olha: "o", w: 8.6, y: 0 },
    { t: "lojaPreta", x: 56.3, z: 42.4, olha: "o", w: 7.4, y: -.62 }, { t: "predioAmarelo", x: 56.3, z: 31.9, olha: "o", w: 13.4, y: -.62 }, ...["#8d939c", "#f1f0ea", "#c9302c", "#c9302c"].map((cor, i) => ({ t: "moto", x: 52, z: 39.4 + i * 1.15, olha: "l", y: -.78, cor })),
    { t: "meioFio", y, V: [...leste.slice(0, -1).map(([x, z, s]) => [x + 9, z, s]), [53.3, 45.6], [54.4, SZ(54.4) + .1], [98, SZ(98)]] },
    { t: "farmacia", x: 61.3, z: 60, olha: "n", y: -.6 }, { t: "meioFio", y, V: [[98, SZ(98) + 9.5], [55, SZ(55) + 9.5], [53.7, 58.3], [53.7, 104]] }, { t: "meioFio", y, V: [[43.5, 104], [43.5, 59], [42.4, SZ(42.4) + 9.5], [-20, SZ(-20) + 9.5]] }, { t: "arvore", x: 42.5, z: 63.5, k: 1.15, y: -.62 },
    ...[[80, 8, 3.3, "#c98a62"], [89.4, 9, 3.6, "#d9a06a"], [99, 9, 3.4, "#e8dfc6"]].map(([z, w, h, cor]) => ({ t: "loja", x: 57, z, olha: "o", w, h, cor, telha: 1, portas: 2, y: -.62 })), ...[[74.5, 8, 3.4, "#9cc2a8"], [84, 9, 3.3, "#e6cfa8"], [94, 9, 3.6, "#b9cfe0"]].map(([z, w, h, cor]) => ({ t: "loja", x: 40.4, z, olha: "l", w, h, cor, telha: 1, portas: 2, y: -.62 })),
    { t: "carro", x: 52.4, z: 79, olha: "s", cor: "#2b2f38", y: -.77 }, { t: "carro", x: 52.5, z: 86, olha: "s", cor: "#b9b0a0", y: -.77 }, { t: "carro", x: 44.8, z: 77, olha: "n", cor: "#f4f4f1", y: -.77 }, ...[56.6, 59.4].map((x, i) => ({ t: "moto", x, z: SZ(x) + 8.5, olha: "n", y: -.78, cor: i ? "#2b2f38" : "#c23b2e" })), { t: "posteRua", x: 54.4, z: 76, y: -.62 },
    ...sulL.map(([x, w, h, cor, o], i) => Object.assign({ t: "loja", x, z: SZ(x) + 12.6, olha: "n", w, h, cor, d: 9, y: -.62 }, o)), ...[38, 30.5, 22, 7, 0].map((x, i) => ({ t: "moto", x, z: SZ(x) + 8.6, olha: "n", y: -.78, cor: ["#c23b2e", "#2b2f38", "#2f5f9c"][i % 3] })), { t: "carro", x: 14.6, z: SZ(14.6) + 8.3, olha: "l", cor: "#c9cdd2", y: -.78 },
    ...[34, 20, -4, -27].map(x => ({ t: "posteRua", x, z: SZ(x) + 10.2, y: -.62 })),
    ...[[20.4, 9.4, 3.6, "#ead9b8", { telha: 1 }], [11.2, 9, 3.5, "#c8ddd6", { telha: 1 }], [2, 9, 3.6, "#f0c9a8", { telha: 1 }], [-18.2, 9, 6.4, "#f3f2ee", { alto: 1, varanda: 1, portas: 2, faixa: "#202228", cp: ["#202228"] }], [-28, 9.4, 4.6, "#e8b8a8", { telha: 1 }]].map(([z, w, h, cor, o]) => Object.assign({ t: "loja", x: LX(z) + 12.2, z, olha: "o", w, h, cor, d: 9, y: -.62 + sobe(z) }, o)), ...[[24, "#dfe2e6"], [17, "#8b2f2a"], [2, "#f2f2ee"], [-16, "#5b6470"]].map(([z, cor]) => ({ t: "carro", x: LX(z) + 7.9, z, olha: "s", cor, y: -.77 + sobe(z) })), ...[26, 2].map(z => ({ t: "posteRua", x: LX(z) + 9.8, z, y: -.62 + sobe(z) })),
    { t: "galpao", x: -33.8, z: 24, olha: "l", w: 44, h: 3.8, y: -.62 }, { t: "galpao", x: -33.8, z: -6, olha: "l", w: 14, h: 4.4, cor: "#4f8fc4", y: -.62 }, { t: "carro", x: -24.9, z: 29, olha: "s", cor: "#2b2f38", y: -.77 }, ...[34, 8].map(z => ({ t: "posteRua", x: -32.2, z, y: -.62 })),
    /* vizinhos de trás */
    { t: "casaTras", x: 11.35, z: -9.6, d: 9.6 }, { t: "palmeiras", x: 9.4, z: -3.9, leve: 1, copa: 2.3, pes: [[0, 0, 8], [1, -.5, 6.2], [-.8, .2, 5]] }, { t: "arvorona", x: 3.5, z: -15 }, { t: "palmeiras", x: 2.4, z: -5, leve: 1, copa: 2.1, pes: [[0, 0, 5.2], [-1.3, -.6, 6.2]] }, { t: "arvorona", x: -6, z: -9 }, { t: "arvorona", x: 20, z: -21 }
  ];
  return { terreno, coisas, longe };
})();
