/* 🎞️ VINHETA "O PORTAL" TODA EM 3D (amostra de 25/12/2026, pedido do professor: "toda 3D, chique, top, padrão Tabajara, 10 s")
   0–2,85 s: a câmera voa por um túnel de teclas, mouses, monitores, chips e pen drives girando e atravessa um anel-portal amarelo
   com redemoinho; clarão. 2,85–10 s: do outro lado, o portal gigante gira atrás; PORTAL DA INFORMÁTICA aparece, a MISSÃO cai e
   quica, as letras do título giram e se encaixam uma a uma, entram a série e a placa do professor, confete, a luz varre as letras
   e a câmera orbita devagar; no fim, tudo vira luz.
   Estilo dos vídeos: cor chapada em faixas (toon), contorno azul-escuro desenhado por um passe de "cor de identidade" (o mesmo do
   gerador das peças 3D) e fundo azul-marinho com estrelas.
   Fonte → portal3d.min.js:  cd ../../pecas3d/gerador && NODE_PATH=$PWD/node_modules npx esbuild ../../vinhetas/portal3d/src.js --bundle --format=iife --minify --outfile=../../vinhetas/portal3d/portal3d.min.js
   (o three e o esbuild ficam no node_modules do gerador: npm install lá, uma vez). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import fonteJson from './poppins-black-3d.json';

const VN = Object.assign({ missao: 'MISSÃO 5', titulo: 'DECOMPOR E REAPROVEITAR', serie: '7º ANO', dur: 10 }, window.VINHETA || {});
const W = 1920, H = 1080, SS = 2, DUR = VN.dur, T_PORTAL = 2.85;
window.DEMO = { width: W, height: H, fps: 30, duration: DUR };

/* ---------- utilidades de tempo (tudo é função de t: o mesmo quadro sai sempre igual) ---------- */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const eout = k => 1 - Math.pow(1 - k, 3);
const back = k => { const c = 1.9; return k <= 0 ? 0 : 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const quica = k => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375; return n * (k -= 2.625 / d) * k + .984375; };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- materiais no estilo dos vídeos ---------- */
const faixas = new THREE.DataTexture(new Uint8Array([70, 120, 200, 255]), 4, 1, THREE.RedFormat); faixas.minFilter = faixas.magFilter = THREE.NearestFilter; faixas.needsUpdate = true;
const cache = {};
const toon = cor => cache[cor] || (cache[cor] = new THREE.MeshToonMaterial({ color: cor, gradientMap: faixas }));
const basico = (opt) => new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false }, opt));
const M = (geo, mat, x = 0, y = 0, z = 0, pai) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (pai) pai.add(m); return m; };
const caixa = (w, h, d, rr = .06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(rr, w / 2, h / 2, d / 2));
const COR = { amarelo: '#ffc91f', navy: '#1e2a4a', roxo: '#8b5cf6', ciano: '#22d3ee', rosa: '#ff5fb0', verde: '#22c55e', branco: '#f8fafc', laranja: '#fb923c', azul: '#3b82f6' };
const fonte = new FontLoader().parse(fonteJson);

/* ---------- texto em 3D (uma malha por letra, com o pivô no centro da base) ---------- */
function letras3(txt, cor, size, depth) {
  const g = new THREE.Group(); g.letras = []; let x = 0; const esp = size * .3;
  for (const c of txt) {
    if (c === ' ') { x += esp; continue; }
    if (!fonte.data.glyphs[c]) { console.warn('letra fora da fonte 3D:', c); continue; }
    const geo = new TextGeometry(c, { font: fonte, size, depth, curveSegments: 6, bevelEnabled: true, bevelThickness: size * .045, bevelSize: size * .03, bevelSegments: 2 });
    geo.computeBoundingBox(); const b = geo.boundingBox, w = b.max.x - b.min.x, gl = fonte.data.glyphs[c], adv = gl.ha / 1000 * size, cx = b.min.x + w / 2; /* cx antes do translate (ele recalcula a caixa) */
    geo.translate(-cx, 0, -depth / 2);
    const piv = new THREE.Group(); piv.position.x = x + cx; const lado = '#' + new THREE.Color(cor).multiplyScalar(.7).getHexString(); M(geo, [toon(cor), toon(lado)], 0, 0, 0, piv); g.add(piv); g.letras.push(piv);
    x += adv + size * .03;
  }
  const L = x - size * .03; g.letras.forEach(p => { p.position.x -= L / 2; p.x0 = p.position.x; }); g.larg = L; return g;
}
/** título em 1 ou 2 linhas, do maior tamanho que cabe na largura */
function titulo3(txt, larguraMax) {
  const mede = (s, size) => { let x = 0; for (const c of s) { if (c === ' ') { x += size * .3; continue; } const gl = fonte.data.glyphs[c]; if (gl) x += gl.ha / 1000 * size + size * .03; } return x; };
  const pal = txt.split(' '); let linhas = [txt], size = 1.7;
  if (mede(txt, size) > larguraMax && pal.length > 1) {
    let melhor = null; for (let i = 1; i < pal.length; i++) { const a = pal.slice(0, i).join(' '), b = pal.slice(i).join(' '); const d = Math.max(mede(a, 1), mede(b, 1)); if (!melhor || d < melhor[0]) melhor = [d, [a, b]]; }
    linhas = melhor[1];
  }
  size = Math.min(1.7, ...linhas.map(l => larguraMax / mede(l, 1)));
  const g = new THREE.Group(); g.letras = [];
  linhas.forEach((l, i) => { const lg = letras3(l, COR.amarelo, size, size * .34); lg.position.y = (linhas.length - 1) / 2 * size * 1.28 - i * size * 1.28 - size * .38; g.add(lg); g.letras.push(...lg.letras); });
  g.size = size; g.nLinhas = linhas.length; return g;
}
/** placa (caixa arredondada) com texto desenhado na frente (aceita qualquer caractere: º, minúsculas) */
function placa(texto, w, h, d, corCaixa, corTexto, tamFonte) {
  const g = new THREE.Group(); M(caixa(w, h, d, Math.min(h * .48, .5)), toon(corCaixa), 0, 0, 0, g);
  const cv = document.createElement('canvas'); const px = 220; cv.width = Math.round(w * px); cv.height = Math.round(h * px); const c = cv.getContext('2d');
  c.fillStyle = corTexto; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${Math.round(tamFonte * px)}px Poppins3D`; c.fillText(texto, cv.width / 2, cv.height / 2 + tamFonte * px * .06);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const f = M(new THREE.PlaneGeometry(w, h), basico({ map: tx, transparent: true }), 0, 0, d / 2 + .004, g); f.mesmaId = true; return g;
}

/* ---------- objetos do túnel (desenhos nossos, nenhuma marca) ---------- */
function tecla(letra, cor) { const g = new THREE.Group(); M(caixa(1, .5, 1, .14), toon(cor), 0, 0, 0, g); M(caixa(.78, .12, .78, .06), toon(cor), 0, .3, 0, g);
  if (letra && fonte.data.glyphs[letra]) { const geo = new TextGeometry(letra, { font: fonte, size: .42, depth: .08, curveSegments: 4, bevelEnabled: false }); geo.computeBoundingBox(); const b = geo.boundingBox; geo.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); const m = M(geo, toon(COR.navy), 0, .37, 0, g); m.rotation.x = -Math.PI / 2; m.fino = true; }
  return g; }
function rato() { const g = new THREE.Group(); const geo = new THREE.SphereGeometry(1, 40, 30); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = n => Math.sign(n) * Math.abs(n) ** .82; y = Math.max(y, -.22); p.setXYZ(i, e(x) * .56, (y + .22) * (.5 + .1 * z), e(z) * .86); }
  geo.computeVertexNormals(); M(geo, toon('#f4f5fb'), 0, 0, 0, g); const r = M(new THREE.CylinderGeometry(.13, .13, .1, 24), toon(COR.amarelo), 0, .5, -.4, g); r.rotation.z = Math.PI / 2;
  const fa = M(new THREE.TorusGeometry(1, .06, 10, 60), toon(COR.roxo), 0, .06, 0, g); fa.rotation.x = Math.PI / 2; fa.scale.set(.56, .86, 1); return g; }
const telaCv = document.createElement('canvas'); telaCv.width = 512; telaCv.height = 300;
{ const c = telaCv.getContext('2d'), w = 512, h = 300; c.fillStyle = '#38bdf8'; c.fillRect(0, 0, w, h); ['#7dd3fc', '#ffd23f', '#f472b6'].forEach((cor, k) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * (.5 + k * .16) + Math.sin(x * .017 + k * 2) * 22); c.lineTo(w, h); c.fill(); }); }
const telaTx = new THREE.CanvasTexture(telaCv); telaTx.colorSpace = THREE.SRGBColorSpace;
function monitor() { const g = new THREE.Group(); M(caixa(3.4, 2.1, .22, .12), toon('#334155'), 0, .4, 0, g); const t = M(new THREE.PlaneGeometry(3.12, 1.82), basico({ map: telaTx }), 0, .4, .115, g); t.mesmaId = true;
  M(caixa(.4, .8, .16, .06), toon('#c6cfdd'), 0, -.9, -.1, g); M(caixa(1.5, .1, .8, .05), toon('#c6cfdd'), 0, -1.3, 0, g); return g; }
function chip() { const g = new THREE.Group(); M(caixa(2, 2, .14, .04), toon('#22b07d'), 0, 0, 0, g); M(caixa(1.3, 1.3, .16, .08), toon('#e3e8f0'), 0, 0, .12, g);
  for (const [x, y, w, h] of [[0, 1.08, 1.7, .16], [0, -1.08, 1.7, .16], [1.08, 0, .16, 1.7], [-1.08, 0, .16, 1.7]]) M(caixa(w, h, .06, .02), toon('#ffc53d'), x, y, 0, g); return g; }
function pendrive() { const g = new THREE.Group(); M(caixa(.82, 1.3, .36, .16), toon('#1d6bff'), 0, 0, 0, g); M(caixa(.56, .62, .24, .02), toon('#e3e8f0'), 0, .92, 0, g); M(caixa(.5, .16, .38, .05), toon(COR.amarelo), 0, -.18, 0, g); return g; }

/** redemoinho do portal (desenhado uma vez; gira com o disco) */
function redemoinho() { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'), R = 512;
  const gr = c.createRadialGradient(R, R, 0, R, R, R); gr.addColorStop(0, '#fff7cc'); gr.addColorStop(.18, '#ffd84d'); gr.addColorStop(.45, '#7c3aed'); gr.addColorStop(.8, '#1e3a8a'); gr.addColorStop(1, '#0b1437'); c.fillStyle = gr; c.fillRect(0, 0, 1024, 1024);
  const cores = ['#22d3ee', '#ff5fb0', '#ffd84d', '#a78bfa', '#ffffff'];
  for (let b = 0; b < 10; b++) { c.strokeStyle = cores[b % cores.length]; c.globalAlpha = .55; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) { c.lineWidth = 22 - k * 6; c.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120, a = b / 10 * Math.PI * 2 + u * 4.2 + k * .05, r = 40 + u * 460; const x = R + Math.cos(a) * r, y = R + Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
  c.globalAlpha = 1; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx; }
const redTx = redemoinho();
function portal(R, tubo) { const g = new THREE.Group(); M(new THREE.TorusGeometry(R, tubo, 24, 120), toon(COR.amarelo), 0, 0, 0, g);
  const anelInt = M(new THREE.TorusGeometry(R - tubo * 1.1, tubo * .28, 12, 120), toon(COR.laranja), 0, 0, tubo * .2, g); anelInt.fino = false;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const b = M(caixa(tubo * .7, tubo * .7, tubo * .7, .08), toon(i % 2 ? COR.ciano : COR.rosa), Math.cos(a) * R, Math.sin(a) * R, tubo * .75, g); b.rotation.z = a; }
  g.disco = M(new THREE.CircleGeometry(R - tubo * .9, 96), basico({ map: redTx }), 0, 0, -.05, g); g.disco.semLinha = true; return g; }

/* ---------- cena, câmera, luz ---------- */
const canvas = document.getElementById('c');
const r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false }); r.setPixelRatio(1); r.setSize(W, H, false); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0);
const S = new THREE.Scene(); const amb = new THREE.AmbientLight('#ffffff', 1.05); S.add(amb); const sol = new THREE.DirectionalLight('#ffffff', 2.1); S.add(sol); S.add(sol.target);
const cam = new THREE.PerspectiveCamera(50, W / H, .1, 300);

/* túnel */
const TUN = new THREE.Group(); S.add(TUN); const itens = [];
const LETRAS = 'PORTALINFORMÁTICA', CORES_T = [COR.branco, COR.amarelo, COR.ciano, COR.rosa, COR.roxo, COR.verde, COR.laranja];
for (let i = 0; i < 34; i++) {
  const tipo = [0, 1, 0, 2, 0, 3, 0, 4, 0, 0][i % 10]; let o;
  if (tipo === 0) o = tecla(LETRAS[i % LETRAS.length], CORES_T[i % CORES_T.length]); else if (tipo === 1) o = rato(); else if (tipo === 2) o = monitor(); else if (tipo === 3) o = chip(); else o = pendrive();
  const esc = [1.05, .95, .62, .62, .85][tipo]; o.scale.setScalar(esc);
  const z = -6 - i * 1.6, a = i * 2.39996, rad = 3.6 + (i % 3) * 1.1; o.userData = { z, a, rad, vx: (hash(i) - .5) * 3, vy: (hash(i + 9) - .5) * 3.4, ph: hash(i + 3) * 6 };
  TUN.add(o); itens.push(o);
}
const portalT = portal(4.3, .5); portalT.position.z = -62; TUN.add(portalT);

/* palco */
const PAL = new THREE.Group(); S.add(PAL);
const portalG = portal(8.6, .62); portalG.position.set(0, .4, -9); PAL.add(portalG);
const satel = []; for (let i = 0; i < 8; i++) { const o = i % 4 === 1 ? rato() : i % 4 === 3 ? pendrive() : tecla(LETRAS[(i * 3) % LETRAS.length], CORES_T[(i + 2) % CORES_T.length]); o.scale.setScalar(i % 4 === 1 ? .55 : .62); o.userData = { a: i / 8 * Math.PI * 2, ph: hash(i + 40) * 6 }; PAL.add(o); satel.push(o); }
const topo = letras3('PORTAL DA INFORMÁTICA', COR.branco, .5, .16); topo.position.y = 4.75; PAL.add(topo);
const missao = letras3(VN.missao.toUpperCase(), COR.ciano, 1.0, .32); PAL.add(missao);
const tit = titulo3(VN.titulo.toUpperCase(), 15.2); PAL.add(tit);
const yTit = tit.nLinhas > 1 ? .55 : .85; tit.position.y = yTit;
const yMis = yTit + (tit.nLinhas > 1 ? tit.size * 1.28 : tit.size * .55) + .9;
const serie = placa(VN.serie, 2.7, .92, .42, COR.branco, COR.navy, .5); PAL.add(serie);
const yBase = yTit - (tit.nLinhas > 1 ? tit.size * 1.28 : tit.size * .62) - .55;
const prof = placa('Prof. Welington Laignier', 7.4, 1.0, .42, COR.amarelo, COR.navy, .56); PAL.add(prof);
const confete = []; { const geo = new THREE.BoxGeometry(.2, .11, .02); for (let i = 0; i < 90; i++) { const m = M(geo, basico({ color: CORES_T[i % CORES_T.length] }), 0, 0, 0, PAL); m.semLinha = true; m.userData = { vx: (hash(i + 100) - .5) * 15, vy: 7 + hash(i + 200) * 8, vz: (hash(i + 300) - .2) * 5, rx: hash(i + 400) * 14, ry: hash(i + 500) * 14 }; confete.push(m); } }

/* ---------- passe de identidade (contorno azul-escuro) e pós-processo ---------- */
const opt = { colorSpace: THREE.SRGBColorSpace, samples: 4 };
const rtC = new THREE.WebGLRenderTarget(W * SS, H * SS, opt), rtI = new THREE.WebGLRenderTarget(W * SS, H * SS, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), rtP = new THREE.WebGLRenderTarget(W * SS, H * SS, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
const malhas = []; let n = 0;
S.traverse(m => { if (!m.isMesh) return; malhas.push(m); m.m1 = m.material; });
S.traverse(m => { if (!m.isMesh) return; if (m.mesmaId && m.parent) { const irmao = m.parent.children.find(x => x.isMesh && !x.mesmaId); if (irmao) return; } n++; m.idCor = new THREE.Color().setRGB(((n * 37) % 97 + 20) / 130, ((n * 61) % 89 + 20) / 130, ((n * 17) % 71 + 20) / 130); });
malhas.forEach(m => { if (m.mesmaId) { const irmao = m.parent.children.find(x => x.isMesh && !x.mesmaId); m.idCor = irmao ? irmao.idCor : m.idCor; } const base = m.idCor || new THREE.Color(1, 1, 1); m.m2 = Array.isArray(m.material) ? [new THREE.MeshBasicMaterial({ color: base }), new THREE.MeshBasicMaterial({ color: base.clone().offsetHSL(.31, 0, 0).multiplyScalar(.8) })] : new THREE.MeshBasicMaterial({ color: base, side: m.material.side }); });
const Q = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const pos = new THREE.ShaderMaterial({ depthTest: false, uniforms: { cor: { value: rtC.texture }, id: { value: rtI.texture }, px: { value: new THREE.Vector2(1 / (W * SS), 1 / (H * SS)) }, ro: { value: 5 * SS }, ri: { value: 2.2 * SS }, clarao: { value: 0 }, tempo: { value: 0 }, fase: { value: 0 } },
  vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `uniform sampler2D cor, id; uniform vec2 px; uniform float ro, ri, clarao, tempo, fase; varying vec2 u;
    vec4 I(vec2 d){ return texture2D(id, u + d*px); }
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    vec3 srgb(vec3 q){ q=min(q,1.); return mix(q*12.92, 1.055*pow(q, vec3(.41667))-.055, step(.0031308, q)); }
    vec3 fundo(vec2 p){ vec3 a=vec3(.043,.078,.216), b=vec3(.118,.227,.541); vec3 c=mix(b, a, smoothstep(0., 1., p.y));
      vec2 q=(p-vec2(.5,.52))*vec2(1.78,1.); c+= vec3(.35,.22,.6)*.35*exp(-dot(q,q)*3.2)*fase;
      vec2 g=p*vec2(96.,54.); vec2 ce=floor(g); float s=h(ce); if(s>.965){ vec2 o=vec2(h(ce+3.1),h(ce+7.7))*.7+.15; float d=length(fract(g)-o); float tw=.55+.45*sin(tempo*3.+s*60.); c+=vec3(1.)*smoothstep(.09,.0,d)*tw*.85; }
      return c; }
    void main(){ vec4 a=I(vec2(0.)); float fora=0., dentro=0.;
      for(int i=0;i<16;i++){ float t=float(i)*.3926991; vec2 d=vec2(cos(t),sin(t)); vec4 b=I(d*ri); if(a.a>.5 && distance(a,b)>.004) dentro=1.; b=I(d*ro); if(b.a>.5) fora=1.; b=I(d*ro*.5); if(b.a>.5) fora=1.; }
      vec3 navy=vec3(.1176,.1647,.2902); vec4 c=texture2D(cor,u); vec3 q=srgb(c.rgb/max(c.a,.001)); vec3 col;
      if(a.a>.5) col=mix(q, navy, dentro); else if(fora>.5) col=navy; else col=mix(fundo(u), q, c.a);
      col=mix(col, vec3(1.,.98,.9), clarao);
      vec2 v=u-.5; col*=1.-dot(v,v)*.45;
      gl_FragColor=vec4(col,1.); }` });
Q.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), pos));
const Q2 = new THREE.Scene(); const copia = new THREE.ShaderMaterial({ depthTest: false, uniforms: { t: { value: rtP.texture } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }' });
Q2.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), copia));

/* ---------- o quadro no tempo t ---------- */
function monta(t) {
  const tun = t < T_PORTAL; TUN.visible = tun; PAL.visible = !tun; pos.uniforms.tempo.value = t;
  if (tun) {
    const k = eio(seg(t, 0, T_PORTAL)), z = lerp(3, -63, k * .93 + seg(t, T_PORTAL - .35, T_PORTAL) * .07);
    cam.fov = lerp(55, 68, seg(t, 1.8, T_PORTAL)); cam.position.set(Math.sin(t * 1.3) * .35, Math.cos(t * 1.1) * .25, z); cam.up.set(Math.sin(t * .8) * .12, 1, 0); cam.lookAt(0, 0, z - 12);
    itens.forEach((o, i) => { const d = o.userData, a = d.a + t * .55; o.position.set(Math.cos(a) * d.rad, Math.sin(a) * d.rad, d.z); o.rotation.set(d.ph + t * d.vx, d.ph * 1.3 + t * d.vy, t * .4); });
    portalT.rotation.z = t * .35; portalT.disco.rotation.z = -t * 2.4;
    sol.position.set(-6, 8, z + 4); sol.target.position.set(0, 0, z - 8);
    pos.uniforms.clarao.value = Math.pow(seg(t, T_PORTAL - .5, T_PORTAL), 2.2); pos.uniforms.fase.value = .4;
  } else {
    const u = t - T_PORTAL, k = eio(seg(t, T_PORTAL, DUR));
    const yaw = lerp(-.09, .07, k), dist = lerp(21, 18.2, k) - seg(t, DUR - .7, DUR) * 2.5;
    cam.fov = 42; cam.up.set(0, 1, 0); cam.position.set(Math.sin(yaw) * dist, .3 + Math.sin(u * .9) * .25, Math.cos(yaw) * dist); cam.lookAt(0, -.1, 0);
    portalG.rotation.z = u * .18; portalG.disco.rotation.z = -u * 1.1; portalG.disco.material.color.setScalar(lerp(1, .42, eio(seg(t, 3.9, 4.6)))); const sp = back(seg(t, T_PORTAL, T_PORTAL + .9)); portalG.scale.setScalar(lerp(.6, 1, sp));
    satel.forEach((o, i) => { const d = o.userData, a = d.a + u * .32, R = 12.4 + Math.sin(u + d.ph) * .4; o.position.set(Math.cos(a) * R, Math.sin(a) * R * .6 + .4, -10 + Math.sin(a) * 1.5); o.rotation.set(d.ph + u * .8, d.ph + u * 1.1, u * .3); const e = back(seg(t, T_PORTAL + .2 + i * .06, T_PORTAL + .8 + i * .06)); o.scale.setScalar((i % 4 === 1 ? .55 : .62) * e + 1e-4); });
    { const e = back(seg(t, T_PORTAL + .15, T_PORTAL + .65)); topo.scale.setScalar(e + 1e-4); topo.position.y = 4.75 + Math.sin(u * 1.4) * .05; }
    { const kk = seg(t, 3.15, 3.95); missao.position.y = lerp(12, yMis, quica(kk)); missao.rotation.y = Math.sin(u * 1.1) * .06; missao.scale.setScalar(kk > 0 ? 1 : 1e-4);
      const sq = Math.max(0, 1 - Math.abs(t - 3.55) / .12) * .18; missao.scale.y = (kk > 0 ? 1 : 1e-4) * (1 - sq); }
    const nL = tit.letras.length, janela = 1.45;
    tit.letras.forEach((p, i) => { const t0 = 4.0 + i * (janela / Math.max(1, nL - 1)), e = seg(t, t0, t0 + .5), b = back(e);
      p.rotation.x = lerp(-Math.PI * .5, 0, b) + Math.sin(u * 2 + i * .5) * .025 * seg(t, 6, 7); p.position.y = lerp(1.6, 0, eout(e)) + Math.sin(u * 2.2 + i * .45) * .06 * seg(t, 5.8, 6.6);
      p.scale.setScalar(e > 0 ? lerp(.3, 1, eout(e)) : 1e-4); });
    { const e = back(seg(t, 5.65, 6.15)); serie.scale.setScalar(e + 1e-4); serie.position.set(0, yBase + Math.sin(u * 1.6) * .05, .3); serie.rotation.y = Math.sin(u * 1.2) * .08; }
    { const e = seg(t, 6.15, 6.85); prof.position.set(0, yBase - 1.3 + Math.sin(u * 1.5 + 1) * .05, .3); prof.rotation.x = lerp(Math.PI * .5, 0, back(e)); prof.scale.setScalar(e > 0 ? 1 : 1e-4); }
    confete.forEach((m, i) => { const d = m.userData, s = t - 6.85; if (s < 0) { m.visible = false; return; } m.visible = true; m.position.set(d.vx * s, -1 + d.vy * s - 6 * s * s, .8 + d.vz * s); m.rotation.set(d.rx * s, d.ry * s, s * 3); });
    const ls = seg(t, 6.6, 9.6); sol.position.set(lerp(-14, 14, eio(ls)), lerp(9, 6, ls), 10); sol.target.position.set(0, 0, 0);
    pos.uniforms.clarao.value = Math.max(Math.pow(1 - seg(t, T_PORTAL, T_PORTAL + .45), 2), Math.pow(seg(t, DUR - .55, DUR), 2.4) * .92);
    pos.uniforms.fase.value = 1;
  }
  cam.aspect = W / H; cam.updateProjectionMatrix();
}
function desenha() {
  r.setRenderTarget(rtC); r.setClearColor(0, 0); r.clear(); r.render(S, cam);
  malhas.forEach(m => { m.material = m.m2; if (m.fino || m.semLinha) m.vis0 = m.visible, m.visible = false; });
  r.setRenderTarget(rtI); r.clear(); r.render(S, cam);
  malhas.forEach(m => { m.material = m.m1; if (m.fino || m.semLinha) m.visible = m.vis0; });
  r.setRenderTarget(rtP); r.render(Q, qc); r.setRenderTarget(null); r.render(Q2, qc);
}
window.renderAt = async t => { monta(Math.min(t, DUR - .001)); desenha(); };
window.listaSons = () => { const s = [[.05, 'zum'], [.35, 'whoosh'], [1.5, 'whoosh'], [2.6, 'voa'], [3.15, 'desce'], [3.55, 'pop']];
  const nL = tit.letras.length; for (let i = 0; i < nL; i += 2) s.push([4.0 + i * (1.45 / Math.max(1, nL - 1)), 'tec']);
  s.push([5.65, 'pop'], [6.15, 'whoosh'], [6.85, 'ding'], [9.4, 'sino']); return s.sort((a, b) => a[0] - b[0]); };
const ff = new FontFace('Poppins3D', 'url(../../fontes/Poppins-Black.ttf)');
ff.load().then(f => { document.fonts.add(f);
  /* redesenha as placas com a fonte certa */
  [serie, prof].forEach((pl, i) => { const pm = pl.children.find(x => x.mesmaId); const cv = pm.material.map.image, c = cv.getContext('2d'); const txt = i ? 'Prof. Welington Laignier' : VN.serie, tam = i ? .56 : .5, px = 220;
    c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = COR.navy; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${Math.round(tam * px)}px Poppins3D`; c.fillText(txt, cv.width / 2, cv.height / 2 + tam * px * .06); pm.material.map.needsUpdate = true; });
  monta(0); desenha(); window.__ready = true; }).catch(e => console.error('fonte não carregou', e));
