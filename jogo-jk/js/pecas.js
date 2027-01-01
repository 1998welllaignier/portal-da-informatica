/* ============================================================
   🧱 PEÇAS: transforma a planta (dados) numa lista de formas simples, que as duas vistas sabem desenhar (3D e leve).
   Formas: cx (caixa), cil (cilindro/cone), bola, chao (retângulo no piso), anel, disco, placa (texto na parede).
   y é sempre a base da forma. mi = miudeza (a qualidade baixa não contorna). par = parede (a vista leve corta baixinho).
   ============================================================ */
window.JK_PECAS = (() => {
  const NAVY = "#14213d", DIR = { s: 0, l: Math.PI / 2, n: Math.PI, o: -Math.PI / 2 };
  function montar(P) {
    const F = [], solidos = [];
    const cx = (x, y, z, w, h, d, cor, o) => F.push(Object.assign({ t: "cx", x, y, z, w, h, d, cor }, o));
    const cil = (x, y, z, r, h, cor, o) => F.push(Object.assign({ t: "cil", x, y, z, r, h, cor, n: 8 }, o));
    const bola = (x, y, z, r, cor, o) => F.push(Object.assign({ t: "bola", x, y, z, r, cor }, o));
    const chao = (x0, z0, x1, z1, cor, y) => F.push({ t: "chao", x0, z0, x1, z1, cor, y: y || 0 });
    const solido = (x, z, w, d, alt) => solidos.push({ x0: x - w / 2, z0: z - d / 2, x1: x + w / 2, z1: z + d / 2, alt });
    /* pisos */
    P.pisos.forEach((p, i) => { const y = (p.y || 0) + i * .004; if (!p.ladrilho) return chao(p.x0, p.z0, p.x1, p.z1, p.cor, y);
      const L = p.ladrilho; for (let x = p.x0, a = 0; x < p.x1; x += L, a++) for (let z = p.z0, b = 0; z < p.z1; z += L, b++) chao(x, z, Math.min(x + L, p.x1), Math.min(z + L, p.z1), (a + b) % 2 ? p.cor2 : p.cor, y); });
    const q = P.quadra; if (q) { const y = .045, e = .09, mx = (q.x0 + q.x1) / 2, mz = (q.z0 + q.z1) / 2, l = (a, b, c, d) => chao(a, b, c, d, q.linha, y + .02); chao(q.x0, q.z0, q.x1, q.z1, q.cor, y);
      l(q.x0, q.z0, q.x1, q.z0 + e); l(q.x0, q.z1 - e, q.x1, q.z1); l(q.x0, q.z0, q.x0 + e, q.z1); l(q.x1 - e, q.z0, q.x1, q.z1); l(mx - e / 2, q.z0, mx + e / 2, q.z1); F.push({ t: "anel", x: mx, z: mz, r: 1.8, e, cor: q.linha, y: y + .02 });
      [[q.x0, 1], [q.x1, -1]].forEach(([x, s]) => { const a = Math.min(x, x + s * 2.6), b = Math.max(x, x + s * 2.6); l(a, mz - 2.6, b, mz - 2.6 + e); l(a, mz + 2.6 - e, b, mz + 2.6); l(x + s * 2.6 - e / 2, mz - 2.6, x + s * 2.6 + e / 2, mz + 2.6); }); }
    /* paredes com portas e janelas */
    const BRANCO = "#f6ebce", FAIXA = "#1d7f8a", PORTA = "#0f6368", MURO = "#f4e9d2", E = .16;
    P.paredes.forEach(w => { const hz = w.de[1] === w.ate[1], c0 = hz ? w.de[0] : w.de[1], c1 = hz ? w.ate[0] : w.ate[1], fixo = hz ? w.de[1] : w.de[0];
      const cor = w.muro ? MURO : BRANCO, fx = FAIXA;
      const bloco = (a, b, y0, y1, cr, e, o) => { if (b - a < .01 || y1 - y0 < .01) return; const m = (a + b) / 2, k = e || E; hz ? cx(m, y0, fixo, b - a, y1 - y0, k, cr, Object.assign({ par: 1 }, o)) : cx(fixo, y0, m, k, y1 - y0, b - a, cr, Object.assign({ par: 1 }, o)); };
      const J = hz ? { jx: 1 } : { jz: 1 }, pano = (a, b, y0, y1, cr) => bloco(a, b, y0, y1, cr, E, Object.assign({ jy: y1 >= w.alt ? 2 : 1 }, J));   // j = lado emendado em outra parede: ali o contorno não aparece
      const cheio = (a, b) => { pano(a, b, 0, 1, fx); if (w.muro) return pano(a, b, 1, w.alt, cor); pano(a, b, 1, 1.1, "#f2c04a"); pano(a, b, 1.1, 1.14, cor); pano(a, b, 1.14, 1.26, "#2a4f9c"); pano(a, b, 1.26, w.alt, cor); }, sol = (a, b, alt) => { const m = (a + b) / 2; hz ? solido(m, fixo, b - a, E, alt) : solido(fixo, m, E, b - a, alt); };
      let p = c0 - (hz ? E / 2 : 0), fim = c1 + (hz ? E / 2 : 0); (w.vaos || []).slice().sort((a, b) => a.em - b.em).forEach(v => { const a = c0 + v.em - v.larg / 2, b = a + v.larg; cheio(p, a); sol(p, a, w.alt); p = b;
        if (v.tipo === "porta") { pano(a, b, 2.15, w.alt, cor); [a, b].forEach(k => bloco(k - .05, k + .05, 0, 2.15, PORTA, .24)); bloco(a - .05, b + .05, 2.15, 2.27, PORTA, .24); }
        else if (v.tipo === "fechada") { pano(a, b, 2.15, w.alt, cor); bloco(a, b, 0, 2.15, PORTA, .1); const k = (b - .2); hz ? cx(k, 1, fixo + .09, .08, .12, .08, "#ffd54a", { mi: 1, par: 1 }) : 0; sol(a, b, w.alt); }
        else if (v.tipo === "portao") { sol(a, b, w.alt); bloco(a, b, .1, .25, "#3b6fb6", .1); bloco(a, b, 1.9, 2.05, "#3b6fb6", .1); for (let k = a + .2; k < b; k += .4) bloco(k - .04, k + .04, 0, 2.2, "#3b6fb6", .07, { mi: 1 }); }
        else { pano(a, b, 0, 1, fx); bloco(a, b, 1, 1.1, "#3b6fb6", .24); pano(a, b, 2.2, w.alt, cor); bloco(a, b, 2.12, 2.2, "#3b6fb6", .2); const m = (a + b) / 2; bloco(m - .03, m + .03, 1.1, 2.12, "#3b6fb6", .08, { mi: 1 }); sol(a, b, w.alt); } });
      cheio(p, fim); sol(p, fim, w.alt); if (w.muro) bloco(c0, c1, w.alt, w.alt + .1, FAIXA, .26); });
    /* tetos (somem quando o aluno está dentro) */
    P.lugares.forEach(l => { if (!l.teto) return; const mx = (l.x0 + l.x1) / 2, mz = (l.z0 + l.z1) / 2; cx(mx, 3, mz, l.x1 - l.x0 + (l.aberto ? .6 : .1), .18, l.z1 - l.z0 + (l.aberto ? .3 : .1), l.teto, { g: "teto:" + l.id });
      if (!l.aberto) { const x = l.id === "lab" ? .6 : l.id === "sala1" ? 13.6 : mx; F.push({ t: "placa", x, y: 2.34, z: l.z1 + .1, w: 2.5, h: .46, dir: "s", texto: l.nome, fundo: "#14213d", cor: "#ffffff", rotulo: 1 }); } });
    /* coisas */
    const C = {
      baia: c => { const L = c.n * 1.7 + .4; cx(c.x, .68, c.z, L, .07, .72, "#f4f6fa"); [-1, 1].forEach(s => cx(c.x + s * (L / 2 - .06), 0, c.z, .08, 1.18, .7, "#e4e9f1")); cx(c.x, .3, c.z - .3, L - .1, .38, .04, "#e4e9f1"); for (let i = 1; i < c.n; i++) cx(c.x + (i - c.n / 2) * 1.7, .75, c.z - .04, .05, .43, .6, "#e4e9f1", { mi: 1 }); solido(c.x, c.z, L, .74, 1.2);
        for (let i = 0; i < c.n; i++) { const x = c.x + (i - (c.n - 1) / 2) * 1.7; cx(x, .75, c.z - .16, .2, .1, .16, "#334155", { mi: 1 }); cx(x, .84, c.z - .16, .56, .38, .06, "#26334d"); F.push({ t: "tela", x, y: .87, z: c.z - .125, w: .5, h: .32, baia: c.id });
          cx(x, .75, c.z + .16, .42, .03, .15, "#26334d", { mi: 1 }); cx(x + .34, .75, c.z + .2, .22, .015, .2, "#e0443e", { sc: 1 }); cx(x + .34, .76, c.z + .2, .07, .04, .1, "#26334d", { sc: 1 }); cx(x + .56, .75, c.z - .05, .2, .4, .42, "#26334d", { mi: 1 });
          cil(x, 0, c.z + .74, .17, .42, "#64748b", { mi: 1, n: 6 }); cx(x, .42, c.z + .74, .4, .07, .38, "#2f62c9"); cx(x, .52, c.z + .92, .38, .36, .05, "#2f62c9"); solido(x, c.z + .78, .36, .34, .9); } },
      bancada: c => { cx(c.x, .78, c.z, .8, .08, 2.6, "#f6d9a8"); [-1, 1].forEach(s => cx(c.x, 0, c.z + s * 1.2, .7, .78, .1, "#8b7cf6")); cx(c.x - .2, .86, c.z + .8, .3, .22, .4, "#ffd54a"); cx(c.x + .05, .86, c.z - .7, .4, .05, .6, "#3d4a66"); solido(c.x, c.z, .8, 2.6, 1); F.push({ t: "placa", x: -1.9, y: 1.5, z: c.z, w: 2.2, h: .8, dir: "l", texto: "Bancada da rede", fundo: "#ffd54a", cor: NAVY }); },
      quadro: c => { cx(c.x, 1, c.z + .05, 3.2, 1.3, .08, "#b9c4d6"); F.push({ t: "placa", x: c.x, y: 1.08, z: c.z + .11, w: 3, h: 1.14, dir: "s", texto: "Hoje: redes", fundo: "#ffffff", cor: "#0f766e", borda: 0 }); },
      mesaProf: c => { cx(c.x, .7, c.z, 1.5, .07, .7, "#f6d9a8"); cx(c.x, .06, c.z + .28, 1.4, .64, .06, "#14a396"); [-1, 1].forEach(s => cx(c.x + s * .68, 0, c.z, .07, .7, .6, "#14a396")); cx(c.x, .77, c.z, .42, .03, .3, "#334155", { mi: 1 }); cx(c.x, .8, c.z + .15, .42, .28, .03, "#334155", { mi: 1 }); solido(c.x, c.z, 1.5, .72, 1); },
      pilar: c => { cx(c.x, 0, c.z, .3, 1, .3, FAIXA, { par: 1 }); cx(c.x, 1, c.z, .3, 2, .3, BRANCO, { par: 1 }); solido(c.x, c.z, .32, .32, .5); },
      arvore: c => { const k = c.k || 1; F.push({ t: "disco", x: c.x, z: c.z, r: 1.5 * k, cor: "#6fb95e", y: .075 }); cil(c.x, 0, c.z, .17 * k, 2.6 * k, "#9a6236", { r2: .12 * k, n: 6 }); bola(c.x, 2.2 * k, c.z, 1.15 * k, "#3fa34d"); bola(c.x + .55 * k, 3.05 * k, c.z + .2, .75 * k, "#57b85c"); bola(c.x - .5 * k, 3 * k, c.z - .15, .8 * k, "#4aad54"); solido(c.x, c.z, .4, .4, .5); },
      banco: c => { const g = c.giro % 2; cx(c.x, .4, c.z, g ? .5 : 1.9, .09, g ? 1.9 : .5, "#e0944a"); [-1, 1].forEach(s => cx(c.x + (g ? 0 : s * .7), 0, c.z + (g ? s * .7 : 0), g ? .4 : .14, .4, g ? .14 : .4, "#b9c4d6")); solido(c.x, c.z, g ? .5 : 1.9, g ? 1.9 : .5, .5); },
      trave: c => { const s = c.giro === 1 ? -1 : 1; [-1, 1].forEach(l => { cx(c.x, 0, c.z + l * 1.5, .1, 2, .1, "#ffffff"); cx(c.x + s * .35, 0, c.z + l * 1.5, .7, .07, .07, "#ffffff", { mi: 1 }); solido(c.x, c.z + l * 1.5, .14, .14, .5); }); cx(c.x, 2, c.z, .1, .1, 3.1, "#ffffff"); },
      bebedouro: c => { cx(c.x, 0, c.z, 1, .85, .45, "#cbd5e1"); cx(c.x, .85, c.z - .16, 1, .4, .12, "#94a3b8"); [-.25, .25].forEach(d => cil(c.x + d, .85, c.z + .04, .04, .16, "#3b82f6", { mi: 1, n: 6 })); solido(c.x, c.z, 1, .5, 1.1); },
      lixeiras: c => ["#3b82f6", "#ef4444", "#22c55e", "#facc15"].forEach((cor, i) => { const x = c.x + (i - 1.5) * .62; cil(x, 0, c.z, .25, .8, cor, { r2: .28 }); cil(x, .8, c.z, .3, .09, NAVY, { mi: 1 }); solido(x, c.z, .52, .52, .9); }),
      mastro: c => { cil(c.x, 0, c.z, .5, .22, "#e2dbcb"); cil(c.x, .22, c.z, .055, 4.6, "#cbd5e1", { n: 6 }); cx(c.x + .62, 3.75, c.z, 1.15, .8, .04, "#22a455"); F.push({ t: "placa", x: c.x + .62, y: 3.87, z: c.z + .03, w: .82, h: .56, dir: "s", texto: "JK", fundo: "#ffd54a", cor: NAVY, borda: 0 }); solido(c.x, c.z, .8, .8, .5); },
      mural: c => { cx(c.x, 1.15, c.z, 1.9, 1, .07, "#b9783d", { par: 1 }); F.push({ t: "placa", x: c.x, y: 1.22, z: c.z + .05, w: 1.74, h: .86, dir: "s", texto: "Mural da turma", fundo: "#fff3c4", cor: NAVY, borda: 0 }); },
      flores: c => ["#f0604d", "#ffd54a", "#ec4899", "#ffffff", "#a78bfa"].forEach((cor, i) => { const a = i * 1.26, x = c.x + Math.cos(a) * .42, z = c.z + Math.sin(a) * .42; cx(x, .05, z, .04, .28, .04, "#2f8f46", { mi: 1, sc: 1 }); bola(x, .27, z, .11, cor, { mi: 1 }); }),
      vaso: c => { cil(c.x, 0, c.z, .2, .42, "#e0764a", { r2: .28 }); bola(c.x, .36, c.z, .36, "#3fa34d"); solido(c.x, c.z, .5, .5, .8); },
      suporte: c => { cx(c.x, 0, c.z, .5, .08, 1.6, "#94a3b8"); cx(c.x, .08, c.z, .08, .5, 1.5, "#ffd54a"); solido(c.x, c.z, .4, 1.6, .6); F.push({ t: "placa", x: 17.25, y: .9, z: c.z, w: 1.5, h: .4, dir: "o", texto: c.texto, fundo: "#14213d", cor: "#fff", rotulo: 1 }); cx(17.32, 0, c.z, .08, 1.3, 1.55, "#94a3b8"); }
    };
    /* móveis da JK, peças soltas: "olha" (s, n, l, o) diz para que lado a peça fica virada; medidas locais com a frente em +z */
    const virado = c => { const q = { s: 0, l: 1, n: 2, o: 3 }[c.olha || "s"], gira = (x, z) => q === 0 ? [x, z] : q === 1 ? [z, -x] : q === 2 ? [-x, -z] : [-z, x], lados = (w, d) => q % 2 ? [d, w] : [w, d], onde = (x, z) => { const [a, b] = gira(x, z); return [c.x + a, c.z + b]; };
      return { cx(x, y, z, w, h, d, cor, o) { const [a, b] = onde(x, z), [l, p] = lados(w, d); cx(a, y, b, l, h, p, cor, o); }, cil(x, y, z, r, h, cor, o) { const [a, b] = onde(x, z); cil(a, y, b, r, h, cor, o); }, solido(x, z, w, d, alt) { const [a, b] = onde(x, z), [l, p] = lados(w, d); solido(a, b, l, p, alt); },
        placa(x, y, z, w, h, texto, fundo, cor) { const [a, b] = onde(x, z); F.push({ t: "placa", x: a, y, z: b, w, h, dir: c.olha || "s", texto, fundo, cor, borda: 0 }); }, tela(x, y, z, w, h, s) { const [a, b] = onde(x, z), v = (q + (s < 0 ? 2 : 0)) % 4; F.push({ t: "tela", x: a, y, z: b, w: v === 0 || v === 3 ? w : -w, h, lado: v % 2, baia: c.id || 0 }); }   /* lado 1 = tela virada para leste ou oeste; largura negativa = virada ao contrário */ }; };
    const AZUL = "#2f62c9", PRETO = "#26334d", CLARO = "#f4f6fa", DIVISA = "#e4e9f1", ACO = "#cbd5e1";
    Object.assign(C, {
      carteira: c => { const m = virado(c); m.cx(0, .42, 0, .46, .06, .42, AZUL); m.cx(0, .56, -.2, .46, .36, .05, AZUL); m.cx(-.3, .68, .2, .26, .04, .5, AZUL); [[-.2, -.18], [.2, -.18], [-.2, .18], [.2, .18]].forEach(([x, z]) => m.cx(x, 0, z, .04, .42, .04, PRETO, { sc: 1 })); m.cx(-.24, .42, .06, .04, .26, .04, PRETO, { sc: 1 }); m.cx(0, .16, 0, .4, .02, .36, PRETO, { sc: 1 }); m.solido(-.05, 0, .6, .5, .9); },
      quadroBranco: c => { const m = virado(c), L = c.larg || 3; m.cx(0, 1, .03, L + .1, 1.3, .05, ACO); m.placa(0, 1.05, .065, L, 1.2, c.texto || "", "#ffffff", "#0f766e"); m.cx(0, .96, .09, L * .5, .04, .08, ACO, { mi: 1 }); },
      cortina: c => { const m = virado(c), L = c.larg || 2, n = Math.max(4, Math.round(L / .28)); m.cx(0, 2.3, .09, L + .3, .05, .05, ACO, { mi: 1 }); for (let i = 0; i < n; i++) if (!c.aberta || i < n * .28 || i >= n * .72) m.cx((i + .5) * L / n - L / 2, .92, .08, L / n, 1.38, i % 2 ? .05 : .09, i % 2 ? "#1f52b4" : "#2459c4", { sc: i % 2 }); },
      /* ilha da Informática: n lugares de cada lado (dupla: false = um lado só) */
      ilha: c => { const m = virado(c), n = c.n || 3, B = .95, L = n * B, lados = c.dupla === false ? [1] : [1, -1]; lados.forEach(s => { m.cx(0, .7, s * .34, L, .05, .66, CLARO); for (let i = 0; i <= n; i++) m.cx(i * B - L / 2, 0, s * .34, .04, 1.15, .68, DIVISA, { mi: 1 });
          for (let i = 0; i < n; i++) { const x = (i + .5) * B - L / 2; m.cx(x - .12, .75, s * .2, .16, .1, .14, PRETO, { mi: 1 }); m.cx(x - .12, .83, s * .2, .5, .32, .05, PRETO); m.cx(x + .3, .75, s * .24, .17, .36, .38, PRETO, { mi: 1 }); m.cx(x - .12, .75, s * .5, .4, .03, .14, PRETO, { sc: 1 }); m.cx(x + .22, .75, s * .54, .18, .012, .18, "#e0443e", { sc: 1 });
            m.tela(x - .12, .86, s * .23, .44, .26, s); m.cx(x, .42, s * 1, .42, .06, .4, AZUL); m.cx(x, .54, s * 1.19, .4, .34, .05, AZUL); m.cil(x, 0, s * 1, .05, .42, PRETO, { mi: 1, n: 6 }); m.solido(x, s * 1.02, .38, .36, .9); } }); m.cx(0, 0, 0, L + .04, 1.15, .04, DIVISA); m.solido(0, lados.length > 1 ? 0 : .34, L, lados.length > 1 ? 1.34 : .68, 1.2); },
      mesaRecreio: c => { const m = virado(c), L = c.larg || 2.4; m.cx(0, .7, 0, L, .06, .75, CLARO); [-1, 1].forEach(s => { m.cx(s * (L / 2 - .15), 0, 0, .06, .7, .6, PRETO, { mi: 1 }); m.cx(0, .42, s * .72, L, .05, .3, CLARO); [-1, 1].forEach(k => m.cx(k * (L / 2 - .2), 0, s * .72, .05, .42, .24, PRETO, { mi: 1 })); m.solido(0, s * .72, L, .3, .5); }); m.solido(0, 0, L, .75, .9); },
      bebedouroAco: c => { const m = virado(c); m.cx(0, 0, 0, .95, 1.35, .5, ACO); m.cx(0, .78, .36, .95, .06, .26, "#e5e9f2"); m.cx(0, .84, .47, .95, .07, .04, ACO, { mi: 1 }); [-.28, 0, .28].forEach(x => { m.cx(x, 1, .3, .05, .05, .12, "#94a3b8", { mi: 1 }); m.cx(x, .94, .35, .04, .07, .04, "#94a3b8", { mi: 1 }); }); m.solido(0, .1, .95, .75, 1.4); }
    });
    P.coisas.forEach(c => C[c.t](c));
    /* lá fora: morros e casinhas, só para o horizonte não ficar vazio (a vista leve não desenha) */
    const L = P.limites, fora = []; [[-34, -40, 15, "#5fae66"], [-6, -48, 20, "#4f9f63"], [26, -42, 17, "#5fae66"], [48, -8, 15, "#4f9f63"], [-50, -4, 16, "#4f9f63"], [-40, 36, 13, "#5fae66"], [10, 54, 18, "#4f9f63"], [44, 38, 14, "#5fae66"]].forEach(([x, z, r, cor]) => fora.push({ t: "bola", x, y: -r * 1.45, z, r, cor, sc: 1, fora: 1 }));
    [[-27, -6, "#ffd9a0"], [-27, 6, "#bfe3ff"], [-27, 16, "#ffc9c0"], [27, -4, "#d8ccff"], [27, 9, "#ffe08a"], [-12, 28, "#ffc9c0"], [0, 29, "#bfe3ff"], [14, 28, "#ffd9a0"], [-9, -20, "#d8ccff"], [7, -20, "#ffe08a"]].forEach(([x, z, cor]) => { fora.push({ t: "cx", x, y: 0, z, w: 6, h: 3.1, d: 5, cor, fora: 1 }, { t: "cx", x, y: 3.1, z, w: 6.7, h: .5, d: 5.7, cor: "#d9674f", fora: 1 }, { t: "cx", x, y: 3.6, z, w: 4.4, h: .5, d: 3.6, cor: "#d9674f", fora: 1 }); });
    return { formas: F, fora, solidos, limites: L };
  }
  return { montar, DIR, NAVY };
})();
