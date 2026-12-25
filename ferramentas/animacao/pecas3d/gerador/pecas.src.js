/* 🧊 fonte do gerador: 1) materiais  2) as peças  3) a LISTA (tamanho, câmera, ângulos)  4) o gravador. Ver LEIA-ME.md */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import fonteJson from './poppins-3d.json';
  /* material de desenho animado: 3 faixas de luz, cor chapada (o estilo dos vídeos) */
  const faixas = new THREE.DataTexture(new Uint8Array([40, 60, 165, 255]), 4, 1, THREE.RedFormat); faixas.minFilter = faixas.magFilter = THREE.NearestFilter; faixas.needsUpdate = true;
  const toon = cor => new THREE.MeshToonMaterial({ color: cor, gradientMap: faixas });
  const plast = cor => toon(cor), metal = cor => toon(cor), luz = cor => new THREE.MeshBasicMaterial({ color: cor });
  const M = (geo, mat, x = 0, y = 0, z = 0, pai) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (pai) pai.add(m); return m; };
  const caixa = (w, h, d, rr = .06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(rr, w / 2, h / 2, d / 2));
  const telaCv = document.createElement('canvas'); telaCv.width = 768; telaCv.height = 448;
  { const c = telaCv.getContext('2d'), w = 768, h = 448; c.fillStyle = '#38bdf8'; c.fillRect(0, 0, w, h); ['#7dd3fc', '#ffd23f', '#f472b6'].forEach((cor, k) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * (.5 + k * .16) + Math.sin(x * .011 + k * 2) * 34); c.lineTo(w, h); c.fill(); }); }
  const telaTx = new THREE.CanvasTexture(telaCv); telaTx.colorSpace = THREE.SRGBColorSpace;
  function guitarra() { const g = new THREE.Group();
    const s = new THREE.Shape(); s.moveTo(-.28, 1.18); s.bezierCurveTo(-.34, 1.5, -.72, 1.72, -.94, 1.5); s.bezierCurveTo(-1.16, 1.2, -.86, .8, -.8, .45); s.bezierCurveTo(-.76, .1, -1.3, -.3, -1.22, -.92); s.bezierCurveTo(-1.1, -1.6, -.4, -1.72, .05, -1.66); s.bezierCurveTo(.75, -1.6, 1.3, -1.2, 1.18, -.6); s.bezierCurveTo(1.08, -.15, .74, .1, .78, .48); s.bezierCurveTo(.82, .8, 1.02, 1.05, .82, 1.26); s.bezierCurveTo(.6, 1.42, .34, 1.2, .28, 1.05); s.lineTo(-.28, 1.05);
    M(new THREE.ExtrudeGeometry(s, { depth: .26, bevelEnabled: true, bevelThickness: .1, bevelSize: .09, bevelSegments: 8, curveSegments: 40 }), plast('#f97316', .34, { clearcoat: .6, clearcoatRoughness: .12, envMapIntensity: .6 }), 0, 0, -.13, g);
    const e = new THREE.Shape(); e.moveTo(-.26, 1); e.lineTo(.3, 1); e.bezierCurveTo(.62, .7, .5, .2, .74, -.3); e.bezierCurveTo(.8, -.8, .4, -1, 0, -.98); e.bezierCurveTo(-.5, -.95, -.55, -.3, -.42, .2); e.closePath();
    M(new THREE.ExtrudeGeometry(e, { depth: .03, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 2 }), plast('#fff8ea', .3), 0, 0, .235, g);
    for (const y of [.62, .1]) M(caixa(.78, .24, .12, .06), plast('#334155', .35), 0, y, .3, g);
    M(caixa(.8, .26, .14, .05), metal('#dfe5ee'), 0, -.52, .3, g);
    for (const [x, y] of [[.5, -.62], [.62, -.3]]) { const k = M(new THREE.CylinderGeometry(.1, .11, .12, 24), plast('#ffd23f'), x, y, .32, g); k.rotation.x = Math.PI / 2; }
    M(caixa(.42, 3.15, .16, .05), plast('#d99a4e', .4), 0, 2.45, .2, g); M(caixa(.4, 2.95, .05, .02), plast('#5b3415', .45), 0, 2.4, .3, g);
    for (let i = 0; i < 13; i++) M(caixa(.41, .022, .03, .008), metal('#e8edf3'), 0, 3.72 - 2.6 * (1 - 2 ** (-(i + 1) / 9)), .335, g);
    for (const y of [3.3, 2.85, 2.45, 2.1]) { const d = M(new THREE.CylinderGeometry(.045, .045, .02, 16), plast('#fff'), 0, y, .327, g); d.rotation.x = Math.PI / 2; }
    const c = new THREE.Shape(); c.moveTo(-.2, 0); c.lineTo(.2, 0); c.bezierCurveTo(.26, .3, .4, .55, .36, .98); c.bezierCurveTo(.2, 1.12, -.14, 1.05, -.24, .86); c.closePath();
    M(new THREE.ExtrudeGeometry(c, { depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 4 }), plast('#f97316', .34, { envMapIntensity: .6 }), 0, 4, .13, g);
    for (let i = 0; i < 6; i++) { const k = M(new THREE.SphereGeometry(.065, 16, 12), metal('#f3f6fa'), i < 3 ? -.33 : .47, 4.25 + (i % 3) * .26, .2, g); k.scale.x = 1.4; }
    g.cordas = []; for (let i = 0; i < 6; i++) { const m = M(new THREE.CylinderGeometry(.011 + i * .0016, .011 + i * .0016, 4.55, 8), metal('#fafafa', .2), -.15 + i * .06, 1.76, .385, g); m.castShadow = false; g.cordas.push(m); }
    return g; }

  function bateria() { const g = new THREE.Group(); const tambor = (rad, alt, cor, x, y, z, rx) => { const t = new THREE.Group(); t.position.set(x, y, z); t.rotation.x = rx; M(new THREE.CylinderGeometry(rad, rad, alt, 64), plast(cor, .2, { clearcoat: 1 }), 0, 0, 0, t); for (const s of [1, -1]) { M(new THREE.CylinderGeometry(rad * .95, rad * .95, .03, 64), plast('#fffaf0', .5), 0, s * alt / 2, 0, t); const a = M(new THREE.TorusGeometry(rad, .05, 12, 64), metal('#eef2f7'), 0, s * alt / 2, 0, t); a.rotation.x = Math.PI / 2; } g.add(t); return t; };
    tambor(1.12, .95, '#e11d48', 0, 1.15, 0, Math.PI / 2); tambor(.52, .55, '#e11d48', -.6, 2.6, .1, .35); tambor(.52, .55, '#e11d48', .6, 2.6, .1, .35); tambor(.62, .5, '#e11d48', 1.5, 1.35, .5, .12);
    g.pratos = []; for (const [x, y] of [[-1.65, 3.15], [1.75, 3.3]]) { M(new THREE.CylinderGeometry(.035, .035, y, 12), metal('#cbd5e1'), x, y / 2, 0, g); const p = M(new THREE.ConeGeometry(.85, .13, 64), metal('#ffc83d', .28), x, y, 0, g); g.pratos.push(p); } return g; }

  function sintetizador() { const g = new THREE.Group(); M(caixa(3.6, .34, 1.15, .1), plast('#7c3aed', .3), 0, 2, 0, g); g.teclas = [];
    for (let i = 0; i < 14; i++) { const k = M(caixa(.225, .12, .72, .03), plast('#fffdf7', .3), -1.56 + i * .24, 2.2, .18, g); g.teclas.push(k); } for (let i = 0; i < 13; i++) if (![2, 6, 9].includes(i)) M(caixa(.13, .12, .42, .03), plast('#334155', .3), -1.44 + i * .24, 2.29, .04, g);
    for (let i = 0; i < 6; i++) { const k = M(new THREE.CylinderGeometry(.07, .08, .1, 20), plast(['#ffd23f', '#22d3ee', '#ff5fb0'][i % 3]), -1.4 + i * .32, 2.2, -.4, g); }
    for (const s of [1, -1]) { const p = M(new THREE.CylinderGeometry(.05, .05, 2.5, 12), metal('#94a3b8'), 0, 1, 0, g); p.rotation.z = s * .72; } g.children.forEach(m => m); return g; }

  function teclado() { const g = new THREE.Group(); M(caixa(4.7, .26, 1.85, .12), plast('#475a8a', .4), 0, .2, 0, g); g.teclas = []; const larg = 15, cor = (l, c) => (l === 0 && c === 0) ? '#ff5fb0' : (l === 2 && c === 14) ? '#ffd23f' : '#fdfdff';
    for (let l = 0; l < 4; l++) for (let c = 0; c < larg; c++) { const k = M(caixa(.255, .17, .3, .05), plast(cor(l, c), .35), -2.1 + c * .3, .4, -.62 + l * .345, g); g.teclas.push(k); }
    for (const [x, w] of [[-1.95, .5], [-1.4, .45], [0, 2.1], [1.42, .45], [1.95, .5]]) { const k = M(caixa(w, .17, .3, .05), plast(w > 2 ? '#22d3ee' : '#fdfdff', .35), x, .4, -.62 + 4 * .345 - .02, g); g.teclas.push(k); } g.rotation.x = .13; return g; }

  function rato() { const G0 = new THREE.Group(), g = new THREE.Group(); G0.add(g); g.position.set(0, .34, 0); g.rotation.x = .62; g.scale.setScalar(1.2);  const geo = new THREE.SphereGeometry(1, 64, 48); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = n => Math.sign(n) * Math.abs(n) ** .82; y = Math.max(y, -.22); p.setXYZ(i, e(x) * .56, (y + .22) * (.5 + .1 * z), e(z) * .86); } geo.computeVertexNormals(); M(geo, plast('#f4f5fb', .32, { envMapIntensity: .7 }), 0, .03, 0, g); { const fa = M(new THREE.TorusGeometry(1, .06, 12, 80), plast('#8b5cf6', .4), 0, .09, 0, g); fa.rotation.x = Math.PI / 2; fa.scale.set(.56, .86, 1); }
    const topo = z => { const y = Math.sqrt(Math.max(0, 1 - (Math.abs(z) / .86) ** 2.44)); return (y + .22) * (.5 + .1 * z / .86) + .035; }; const pts = []; for (let i = 0; i <= 20; i++) { const z = -.84 + i / 20 * 1.0; pts.push(new THREE.Vector3(0, topo(z), z)); } M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 8), plast('#5b6785'), 0, 0, 0, g);
    const ro = M(new THREE.CylinderGeometry(.14, .14, .1, 32), plast('#ffd23f', .4), 0, topo(-.42) - .02, -.42, g); ro.rotation.z = Math.PI / 2; g.roda = ro;
    const cabo = new THREE.CatmullRomCurve3([[0, .16, -.84], [.02, .15, -1.02], [-.06, .17, -1.14], [.05, .2, -1.27]].map(a => new THREE.Vector3(...a))); M(new THREE.TubeGeometry(cabo, 60, .05, 10), plast('#475a8a'), 0, 0, 0, g); M(new THREE.SphereGeometry(.052, 16, 12), plast('#475a8a'), .05, .2, -1.27, g); G0.roda = g.roda; return G0; }

  function monitor() { const g = new THREE.Group(); M(caixa(5.1, 3.08, .28, .14), plast('#334155', .35), 0, 2.72, 0, g); const t = M(new THREE.PlaneGeometry(4.78, 2.72), new THREE.MeshBasicMaterial({ map: telaTx, toneMapped: false }), 0, 2.76, .145, g); t.castShadow = false; t.receiveShadow = false; M(caixa(.62, 1.3, .22, .08), metal('#c6cfdd', .4), 0, .75, -.16, g); M(caixa(2.1, .14, 1.15, .07), metal('#c6cfdd', .4), 0, .08, 0, g); const l = M(new THREE.SphereGeometry(.035, 12, 10), luz('#5dff9b'), 2.3, 1.27, .15, g); l.castShadow = false; return g; }

  function processador() { const g = new THREE.Group(), p = new THREE.Group(); g.add(p); p.position.set(0, 1.72, .1); p.rotation.x = -.18;
    M(caixa(2.1, 2.1, .13, .03), plast('#22b07d', .45), 0, 0, 0, p); M(caixa(1.42, 1.42, .16, .07), metal('#e3e8f0', .3), 0, 0, .13, p); M(caixa(1.12, 1.12, .03, .05), metal('#c3ccd9', .42), 0, 0, .215, p);
    for (let i = 0; i < 13; i++) for (const [x, y] of [[-.9 + i * .15, .93], [-.9 + i * .15, -.93], [.93, -.9 + i * .15], [-.93, -.9 + i * .15]]) M(caixa(.085, .085, .04, .01), metal('#ffc53d', .25), x, y, .075, p);
    const v = 11; for (let i = 0; i < v; i++) for (const [x, y, w, h] of [[-.85 + i * .17, 1.12, .1, .22], [-.85 + i * .17, -1.12, .1, .22], [1.12, -.85 + i * .17, .22, .1], [-1.12, -.85 + i * .17, .22, .1]]) M(caixa(w, h, .06, .01), metal('#ffc53d', .25), x, y, 0, p); g.p = p; return g; }

  function cabo() { const g = new THREE.Group(), pts = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2 * 2.6 - .6, u = i / 90; pts.push(new THREE.Vector3(Math.cos(a) * (.82 + u * .1), .13 + u * .5, Math.sin(a) * (.72 + u * .1))); } pts.unshift(new THREE.Vector3(1.2, .13, -.1)); const f = pts[pts.length - 1]; pts.push(new THREE.Vector3(f.x * .9 - .1, f.y + .55, f.z + .15), new THREE.Vector3(-.15, 1.9, .25), new THREE.Vector3(.18, 2.3, .3));
    M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 320, .115, 16), plast('#ff5fb0', .4), 0, 0, 0, g); const pl = new THREE.Group(); pl.position.set(.32, 2.5, .32); pl.rotation.z = -.62; M(caixa(.52, .82, .32, .1), plast('#fdfdff', .35), 0, .1, 0, pl); M(caixa(.38, .5, .19, .02), metal('#dfe5ee'), 0, .72, 0, pl); for (const s of [-.09, .09]) M(caixa(.07, .07, .2, .005), plast('#334155'), s, .8, .003, pl); g.add(pl); return g; }

  function pendrive() { const g = new THREE.Group(), p = new THREE.Group(); g.add(p); p.position.y = 1.02; M(caixa(.82, 1.3, .36, .16), plast('#1d6bff', .25, { clearcoat: 1 }), 0, 0, 0, p); M(caixa(.56, .62, .24, .02), metal('#e3e8f0'), 0, .92, 0, p); for (const s of [-.13, .13]) M(caixa(.11, .11, .26, .005), plast('#334155'), s, 1.0, 0, p); M(caixa(.5, .16, .38, .05), plast('#ffd23f'), 0, -.18, 0, p); const o = M(new THREE.TorusGeometry(.15, .045, 12, 32), metal('#dfe5ee'), 0, -.72, 0, p);  g.p = p; g.scale.setScalar(.84); return g; }

  function mao3() { const mao = new THREE.Group(); const pele = plast('#f2b98c', .6, { clearcoat: .1 }); M(caixa(1.02, 1.08, .42, .2), pele, 0, 0, 0, mao);
    [[-.37, .92, .1, .74], [-.125, 1.04, .02, .9], [.125, 1.0, -.03, .84], [.37, .86, -.12, .64]].forEach(([x, y, a, l]) => { const d = M(new THREE.CapsuleGeometry(.135, l, 8, 20), pele, x, y - .1, .02, mao); d.rotation.z = a; }); const p = M(new THREE.CapsuleGeometry(.15, .56, 8, 20), pele, -.72, .12, .06, mao); p.rotation.z = .85;
    M(new THREE.CylinderGeometry(.34, .38, .5, 32), pele, 0, -.7, 0, mao); M(new THREE.CylinderGeometry(.52, .66, 3.4, 40), plast('#8b5cf6', .7, { clearcoat: 0 }), 0, -2.5, 0, mao); const pu = M(new THREE.TorusGeometry(.52, .09, 16, 48), plast('#7440e8', .7), 0, -.84, 0, mao); pu.rotation.x = Math.PI / 2; return mao; }
  const PI2 = Math.PI * 2, fonte = new FontLoader().parse(fonteJson);
  function palavra3(txt, cor) { const g = new THREE.Group(); let x = 0; for (const c of txt) { const geo = new TextGeometry(c, { font: fonte, size: 1.55, depth: .55, curveSegments: 12, bevelEnabled: true, bevelThickness: .07, bevelSize: .045, bevelSegments: 4 }); geo.computeBoundingBox(); const b = geo.boundingBox, w = b.max.x - b.min.x; geo.translate(-b.min.x, -b.min.y, -.27); M(geo, toon(cor), x, 0, 0, g); x += w + .1; } g.children.forEach(m => { m.position.x -= (x - .1) / 2; }); g.larg = x - .1; return g; }
  /* ---------- 🔎 detetive e frutas (7º M7 "os mistérios do museu", 25/12/2026) ---------- */
  const cil = (a, b, h, n = 40) => new THREE.CylinderGeometry(a, b, h, n), torno = (pts, cor, x, y, z, pai) => M(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 48), plast(cor), x, y, z, pai);
  const folha = (cor, e, pai, x, y, z, rz) => { const f = new THREE.Shape(); f.moveTo(0, 0); f.quadraticCurveTo(.42, .38, 0, 1.15); f.quadraticCurveTo(-.42, .38, 0, 0); const m = M(new THREE.ExtrudeGeometry(f, { depth: .07, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }), plast(cor), x, y, z, pai); m.rotation.z = rz; m.scale.setScalar(e); return m; };
  function lanterna() { const g = new THREE.Group(), p = new THREE.Group(); g.add(p); p.rotation.z = -PI2 / 4 + .32; M(cil(.36, .36, 2.0), plast('#5b3fd6'), 0, -.75, 0, p); for (let i = 0; i < 4; i++) M(cil(.4, .4, .1), plast('#2b2350'), 0, -1.45 + i * .26, 0, p); M(cil(.4, .32, .22), plast('#2b2350'), 0, -1.82, 0, p); M(cil(.74, .38, .62), plast('#ffd23f'), 0, .5, 0, p); M(cil(.82, .8, .26), plast('#ff9f2e'), 0, .92, 0, p); M(cil(.68, .68, .06), luz('#fff6c8'), 0, 1.05, 0, p); M(caixa(.24, .5, .18, .08), plast('#ff5fb0'), 0, -.32, .37, p); return g; }
  function lupa() { const g = new THREE.Group(); M(new THREE.TorusGeometry(1.12, .17, 20, 72), plast('#ffd23f'), 0, .85, 0, g); M(new THREE.TorusGeometry(.97, .045, 12, 72), plast('#ff9f2e'), 0, .85, .08, g); const c = new THREE.Group(); c.position.set(.9, -.06, 0); c.rotation.z = .78; g.add(c); M(cil(.13, .16, .4), metal('#dfe5ee'), 0, -.12, 0, c); M(new THREE.CapsuleGeometry(.23, 1.35, 10, 28), plast('#7c3aed'), 0, -1.12, 0, c); M(cil(.25, .25, .12), plast('#ffd23f'), 0, -.42, 0, c); return g; }
  function carimbo() { const g = new THREE.Group(); torno([[0, 1.0], [.2, 1.0], [.24, 1.35], [.17, 1.65], [.3, 1.95], [.47, 2.2], [.46, 2.5], [.28, 2.74], [0, 2.8]], '#c26a2e', 0, 0, 0, g); M(cil(.3, .52, .24), plast('#8a4419'), 0, .94, 0, g); M(caixa(2.5, .52, 1.15, .14), plast('#e08a45'), 0, .58, 0, g); M(caixa(2.36, .2, 1.02, .05), plast('#e11d48'), 0, .22, 0, g); M(caixa(1.5, .2, .06, .04), plast('#fff8ea'), 0, .6, .58, g); return g; }
  function caderno() { const g = new THREE.Group(); M(caixa(2.15, 2.8, .16, .1), plast('#1d6bff'), 0, 1.5, -.12, g); M(caixa(2.0, 2.64, .22, .04), plast('#fffdf5'), .04, 1.5, 0, g); M(caixa(2.15, 2.8, .14, .1), plast('#2f7bff'), 0, 1.5, .16, g); for (let i = 0; i < 7; i++) { const a = M(new THREE.TorusGeometry(.17, .045, 10, 24), metal('#dfe5ee'), -1.06, .45 + i * .35, .02, g); a.rotation.x = PI2 / 4; } M(caixa(1.45, .62, .08, .06), plast('#ffd23f'), .1, 2.1, .24, g); const t = palavra3('PISTAS', '#1e2a4a'); t.scale.set(.155, .155, .06); t.position.set(.1, 2.02, .3); t.children.forEach(m => { m.fino = true; }); g.add(t); const l = M(cil(.1, .1, 1.9, 6), plast('#ff9f2e'), .95, 1.05, .34, g); l.rotation.z = -.5; const q = M(new THREE.ConeGeometry(.1, .28, 6), plast('#fff1d0'), .49, .22, .34, g); q.rotation.z = PI2 / 2 - .5; return g; }
  function caju() { const g = new THREE.Group(); torno([[0, .55], [.42, .56], [.68, .8], [.78, 1.15], [.7, 1.6], [.55, 2.05], [.42, 2.35], [.2, 2.48], [0, 2.46]], '#ff6a2b', 0, 0, 0, g); const c = new THREE.CatmullRomCurve3([[-.34, .5, .02], [-.3, .12, .04], [.06, -.06, .05], [.38, .14, .04], [.32, .38, .02]].map(a => new THREE.Vector3(...a))); M(new THREE.TubeGeometry(c, 40, .235, 18), plast('#8d7f86'), 0, .06, 0, g); for (const i of [0, 40]) { const p = c.getPoint(i / 40); M(new THREE.SphereGeometry(.235, 22, 16), plast('#8d7f86'), p.x, p.y + .06, p.z, g); } M(cil(.06, .08, .5, 14), plast('#7a4a22'), 0, 2.66, 0, g); folha('#2fbf71', .95, g, .03, 2.6, 0, -.95); folha('#27a862', .8, g, -.03, 2.62, -.05, 1.05); return g; }
  function uva() { const g = new THREE.Group(), l = [[2.05, 5, .62], [1.62, 6, .74], [1.2, 5, .6], [.8, 4, .44], [.44, 3, .27], [.14, 1, 0]]; l.forEach(([y, n, r], k) => { for (let i = 0; i < n; i++) { const a = i / n * PI2 + k * .7; M(new THREE.SphereGeometry(.34, 28, 20), plast((i + k) % 3 ? '#a24bf0' : '#8a35dd'), Math.cos(a) * r, y, Math.sin(a) * r, g); } M(new THREE.SphereGeometry(.34, 20, 14), plast('#7a2bc9'), 0, y, 0, g); }); M(cil(.07, .09, .7, 14), plast('#7a4a22'), 0, 2.65, 0, g); folha('#5fd068', 1.05, g, .05, 2.45, .1, -1.15); folha('#3fb950', .9, g, -.05, 2.48, .05, 1.2); return g; }
  function acai() { const g = new THREE.Group(); M(cil(.1, .15, .75, 16), plast('#9a6a35'), 0, 2.95, 0, g); [[-1.05, 0, 0], [-.55, .32, 1], [0, .45, 2], [.55, .32, 1], [1.05, 0, 0], [-.3, -.35, 2], [.35, -.35, 1]].forEach(([x, z, e], k) => { const n = 6 + e, pts = [new THREE.Vector3(0, 2.7, 0), new THREE.Vector3(x * .75, 2.45, z * .7), new THREE.Vector3(x, 1.5, z), new THREE.Vector3(x * .95, .3, z)], c = new THREE.CatmullRomCurve3(pts); M(new THREE.TubeGeometry(c, 30, .04, 8), plast('#9a6a35'), 0, 0, 0, g).fino = true; for (let i = 0; i < n; i++) { const p = c.getPoint(.22 + i / (n - 1) * .78); M(new THREE.SphereGeometry(.245, 24, 16), plast((i + k) % 4 ? '#46206e' : '#5a2c88'), p.x + (i % 2 ? .13 : -.13), p.y, p.z + .06, g); } }); folha('#2fbf71', 1.25, g, .08, 2.85, 0, -1.2); folha('#27a862', 1.25, g, -.08, 2.85, 0, 1.2); return g; }
  function chave() { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-.27, -1.3); s.lineTo(-.27, 1.0); s.bezierCurveTo(-.75, 1.2, -.86, 1.85, -.42, 2.3); s.lineTo(-.3, 1.72); s.lineTo(0, 1.5); s.lineTo(.3, 1.72); s.lineTo(.42, 2.3); s.bezierCurveTo(.86, 1.85, .75, 1.2, .27, 1.0); s.lineTo(.27, -1.3); s.bezierCurveTo(.62, -1.5, .62, -2.2, 0, -2.25); s.bezierCurveTo(-.62, -2.2, -.62, -1.5, -.27, -1.3); const f = new THREE.Path(); f.absarc(0, -1.78, .23, 0, PI2); s.holes.push(f); const m = M(new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3, curveSegments: 24 }), metal('#cfd8e6'), 0, 0, -.11, g); M(caixa(.26, 1.5, .1, .05), plast('#ff5fb0'), 0, -.2, .2, g); g.rotation.z = -.62; const G = new THREE.Group(); G.add(g); return G; }
  function estetoscopio() { const g = new THREE.Group(), tubo = (pts, q, cor) => M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 90, q, 16), plast(cor), 0, 0, 0, g); for (const s of [-1, 1]) { tubo([[0, 1.15, 0], [s * .42, 1.5, 0], [s * .68, 2.3, 0], [s * .5, 3.0, .05], [s * .3, 3.2, .1]], .085, s > 0 ? '#1d6bff' : '#1d6bff'); M(new THREE.SphereGeometry(.15, 20, 14), plast('#334155'), s * .26, 3.22, .11, g); } tubo([[0, 1.18, 0], [0, .6, 0], [.35, .05, .1], [1.0, -.05, .15], [1.35, .45, .15], [1.3, .95, .15]], .1, '#1d6bff'); const d = new THREE.Group(); d.position.set(1.28, 1.32, .16); g.add(d); const a = M(cil(.46, .46, .2), metal('#dfe5ee'), 0, 0, 0, d); a.rotation.x = PI2 / 4; const b = M(cil(.34, .34, .06), plast('#ffd23f'), 0, 0, .12, d); b.rotation.x = PI2 / 4; return g; }
  const semLinha = (g, teste) => { g.traverse(m => { if (m.isMesh && teste(m)) m.fino = true; }); return g; };
  const vol = m => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, v = b.getSize(new THREE.Vector3()); return Math.min(v.x, v.y); };
  const faixa = (a, p) => { const o = []; for (let x = -a; x <= a + 1e-6; x += p) o.push(x); return o; };
  // nome: [objeto, largura, altura (px), pixels por unidade, centro y, inclinação da câmera (graus), ângulos, contorno branco]
  const LISTA = {
    guitarra: () => [semLinha(guitarra(), m => vol(m) < .1), 560, 1120, 150, 1.8, 6, faixa(24, 1), 0],
    bateria: () => [bateria(), 800, 700, 150, 1.75, 10, faixa(8, 1), 0],
    sintetizador: () => [sintetizador(), 700, 440, 165, 1.2, 16, faixa(8, 1), 0],
    mao: () => [mao3(), 560, 960, 190, -.5, 4, [-18], 0],
    hardA: () => [palavra3('HARD', '#ffc91f'), 860, 420, 135, .55, 8, faixa(14, 1), 0],
    wareA: () => [palavra3('WARE', '#ffc91f'), 900, 420, 135, .55, 8, faixa(14, 1), 0],
    hardB: () => [palavra3('HARD', '#dbe5f2'), 860, 420, 135, .55, 8, faixa(14, 1), 0],
    wareB: () => [palavra3('WARE', '#8b7cc0'), 900, 420, 135, .55, 8, faixa(14, 1), 0],
    teclado: () => [teclado(), 640, 400, 118, .25, 38, faixa(28, 1), 1],
    mouse: () => [rato(), 480, 560, 190, .55, 30, faixa(28, 1), 1],
    monitor: () => [monitor(), 620, 560, 104, 2.1, 10, faixa(28, 1), 1],
    processador: () => [semLinha(processador(), m => vol(m) < .087), 480, 520, 145, 1.35, 12, faixa(28, 1), 1],
    cabo: () => [cabo(), 480, 560, 142, 1.55, 24, faixa(28, 1), 1],
    pendrive: () => [pendrive(), 420, 560, 190, 1.05, 12, faixa(28, 1), 1],
    lanterna: () => [lanterna(), 640, 420, 170, -.25, 10, faixa(20, 1), 1],
    lupa: () => [lupa(), 620, 680, 150, .05, 6, faixa(24, 1), 1],
    carimbo: () => [carimbo(), 540, 560, 165, 1.42, 14, faixa(24, 1), 1],
    caderno: () => [caderno(), 520, 600, 170, 1.5, 8, faixa(24, 1), 1],
    caju: () => [caju(), 440, 600, 160, 1.5, 8, faixa(24, 2), 1],
    uva: () => [uva(), 440, 600, 160, 1.6, 8, faixa(24, 2), 1],
    acai: () => [acai(), 560, 640, 160, 1.7, 6, faixa(24, 2), 1],
    chave: () => [chave(), 560, 660, 135, 0, 6, faixa(24, 2), 1],
    estetoscopio: () => [estetoscopio(), 480, 620, 140, 1.6, 6, faixa(24, 2), 1] };
  const SS = 2, r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false }); r.setPixelRatio(1); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0);
  const S = new THREE.Scene(); S.add(new THREE.AmbientLight('#ffffff', 1.12)); const sol = new THREE.DirectionalLight('#ffffff', 2.06); sol.position.set(-3.5, 6, 6); S.add(sol);
  const Q = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // desenha a linha azul-escura em volta de cada parte (pela "cor de identidade") e, se pedir, a borda branca de adesivo
  const linha = new THREE.ShaderMaterial({ depthTest: false, transparent: true, blending: THREE.NoBlending, uniforms: { cor: { value: null }, id: { value: null }, px: { value: new THREE.Vector2() }, ro: { value: 4 * SS }, ri: { value: 1.6 * SS }, rb: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D cor, id; uniform vec2 px; uniform float ro, ri, rb; varying vec2 u; vec4 I(vec2 d){ return texture2D(id, u + d*px); }
      void main(){ vec4 a=I(vec2(0.)); float fora=0., dentro=0., branco=0.;
        for(int i=0;i<24;i++){ float t=float(i)*.2617994; vec2 d=vec2(cos(t),sin(t)); vec4 b=I(d*ri); if(distance(a,b)>.004) dentro=1.; b=I(d*ro); if(b.a>.5) fora=1.; b=I(d*ro*.5); if(b.a>.5) fora=1.;
          if(rb>0.) for(int j=1;j<=5;j++){ if(I(d*(ro+rb*float(j)/5.)).a>.5) branco=1.; } }
        vec3 navy=vec3(.1176,.1647,.2902); vec4 c=texture2D(cor,u);
        if(a.a>.5) { vec3 q=min(c.rgb/max(c.a,.001),1.); q=mix(q*12.92,1.055*pow(q,vec3(.41667))-.055,step(.0031308,q)); gl_FragColor=vec4(mix(q,navy,dentro),1.); } else if(fora>.5) gl_FragColor=vec4(navy,1.); else gl_FragColor=vec4(vec3(1.),branco); }` });
  Q.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), linha));
  window.LISTA = Object.keys(LISTA);
  window.gravaPeca = nome => { const t0 = performance.now(), [o, w, h, ppu, cy, inc, angs, borda] = LISTA[nome](); const W = w * SS, H = h * SS; r.setSize(W, H, false);
    const P = new THREE.Group(); P.add(o); S.add(P); const fov = 20, dist = h / ppu / 2 / Math.tan(fov * Math.PI / 360), cam = new THREE.PerspectiveCamera(fov, w / h, .1, 200), a = inc * Math.PI / 180; cam.position.set(0, cy + Math.sin(a) * dist, Math.cos(a) * dist); cam.lookAt(0, cy, 0);
    const opt = { colorSpace: THREE.SRGBColorSpace, samples: 4 }, rtC = new THREE.WebGLRenderTarget(W, H, opt), rtI = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    let n = 0; const ms = []; o.traverse(m => { if (m.isMesh) { n++; m.m1 = m.material; m.m2 = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(((n * 37) % 97 + 20) / 130, ((n * 61) % 89 + 20) / 130, ((n * 17) % 71 + 20) / 130), side: m.material.side }); ms.push(m); } });
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c2 = cv.getContext('2d'); c2.imageSmoothingQuality = 'high'; const saida = [];
    for (const g of (window.__so ? [angs[Math.floor(angs.length * .7)]] : angs)) { P.rotation.y = g * Math.PI / 180; r.setRenderTarget(rtC); r.clear(); r.render(S, cam); ms.forEach(m => { m.material = m.m2; if (m.fino) m.visible = false; }); r.setRenderTarget(rtI); r.clear(); r.render(S, cam); ms.forEach(m => { m.material = m.m1; m.visible = true; });
      r.setRenderTarget(null); linha.uniforms.cor.value = rtC.texture; linha.uniforms.id.value = rtI.texture; linha.uniforms.px.value.set(1 / W, 1 / H); linha.uniforms.rb.value = borda ? 9 * SS : 0; r.render(Q, qc); c2.clearRect(0, 0, w, h); c2.drawImage(r.domElement, 0, 0, w, h); saida.push(cv.toDataURL('image/webp', .94)); }
    S.remove(P); rtC.dispose(); rtI.dispose(); return { nome, w, h, ppu, cy, angs, passo: angs[1] - angs[0] || 0, seg: (performance.now() - t0) / 1000, saida }; };
  window.__pronto = true;
