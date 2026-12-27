/* 🧊 BASE DAS VINHETAS 3D (25/12/2026): o que é comum às três (portal3d, fabrica3d, cubo3d).
   Estilo dos vídeos: cor chapada em faixas (toon), contorno azul-escuro (passe de "cor de identidade", como nas peças 3D),
   sombra de verdade, brilho só no que é luz (mesh.brilho = 0 a 1) e fundo azul-marinho com estrelas e raios.
   Tudo é função de t: o mesmo quadro sai sempre igual.
   Para montar os três .min.js: bash ferramentas/animacao/vinhetas/base3d/montar3d.sh */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import fonteJson from './poppins-black-3d.json';
export { THREE };

export const VN = Object.assign({ missao: 'MISSÃO 5', titulo: 'DECOMPOR E REAPROVEITAR', serie: '7º ANO', dur: 10 }, window.VINHETA || {});
export const W = 1920, H = 1080, SS = 2, DUR = VN.dur, NOME = 'Prof. Welington Laignier';
window.DEMO = { width: W, height: H, fps: 30, duration: DUR };

/* ---------- tempo ---------- */
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t, a, b) => cl((t - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
export const eout = k => 1 - Math.pow(1 - k, 3);
export const ein = k => k * k * k;
export const back = (k, c = 1.9) => k <= 0 ? 0 : k >= 1 ? 1 : 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
export const quica = k => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375; return n * (k -= 2.625 / d) * k + .984375; };
export const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const batida = (t, t0, d) => t < t0 ? 0 : Math.max(0, 1 - (t - t0) / d);
export const Z = 1e-4; /* escala "invisível" */

/* ---------- materiais ---------- */
const faixas = new THREE.DataTexture(new Uint8Array([70, 120, 200, 255]), 4, 1, THREE.RedFormat); faixas.minFilter = faixas.magFilter = THREE.NearestFilter; faixas.needsUpdate = true;
const cache = {};
export const toon = cor => cache[cor] || (cache[cor] = new THREE.MeshToonMaterial({ color: cor, gradientMap: faixas }));
export const basico = opt => new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false }, opt));
export const COR = { amarelo: '#ffc91f', navy: '#1e2a4a', roxo: '#8b5cf6', ciano: '#22d3ee', rosa: '#ff5fb0', verde: '#22c55e', branco: '#f8fafc', laranja: '#fb923c', azul: '#3b82f6', aco: '#cbd5e1', chumbo: '#475a8a', escuro: '#26345c' };
export const FESTA = [COR.branco, COR.amarelo, COR.ciano, COR.rosa, COR.roxo, COR.verde, COR.laranja];
export const M = (geo, mat, x = 0, y = 0, z = 0, pai) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = !mat.isMeshBasicMaterial; if (pai) pai.add(m); return m; };
export const luzM = (geo, cor, brilho, x, y, z, pai) => { const m = M(geo, basico({ color: cor }), x, y, z, pai); m.brilho = brilho; return m; };
export const caixa = (w, h, d, rr = .06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(rr, w / 2.01, h / 2.01, d / 2.01));
export const cil = (r1, r2, h, n = 32) => new THREE.CylinderGeometry(r1, r2, h, n);

/** cópia do material, para mudar cor ou corte de UMA malha sem mexer nas outras */
export const proprio = (m, mais = {}) => { const c = x => { const y = x.clone(); y.gradientMap = x.gradientMap; Object.assign(y, mais); return y; }; m.material = Array.isArray(m.material) ? m.material.map(c) : c(m.material); return m.material; };

/* ---------- texto ---------- */
export const fonte = new FontLoader().parse(fonteJson);
const escurece = (cor, k) => '#' + new THREE.Color(cor).multiplyScalar(k).getHexString();
/** uma malha por letra; g.letras = pivôs (centro da base), com x0 = lugar final */
export function letras3(txt, cor, size, depth) {
  const g = new THREE.Group(); g.letras = []; let x = 0;
  for (const c of txt) {
    if (c === ' ') { x += size * .3; continue; }
    if (!fonte.data.glyphs[c]) { console.error('letra fora da fonte 3D:', c); continue; }
    const geo = new TextGeometry(c, { font: fonte, size, depth, curveSegments: 6, bevelEnabled: true, bevelThickness: size * .045, bevelSize: size * .03, bevelSegments: 2 });
    geo.computeBoundingBox(); const b = geo.boundingBox, cx = (b.min.x + b.max.x) / 2, larg = b.max.x - b.min.x; /* antes do translate, que recalcula a caixa */
    geo.translate(-cx, 0, -depth / 2);
    const p = new THREE.Group(); p.position.x = x + cx; p.larg = larg; M(geo, [toon(cor), toon(escurece(cor, .66))], 0, 0, 0, p); g.add(p); g.letras.push(p);
    x += fonte.data.glyphs[c].ha / 1000 * size + size * .03;
  }
  g.larg = x - size * .03; g.letras.forEach(p => { p.position.x -= g.larg / 2; p.x0 = p.position.x; }); return g;
}
const mede = s => { let x = 0; for (const c of s) { if (c === ' ') { x += .3; continue; } const gl = fonte.data.glyphs[c]; if (gl) x += gl.ha / 1000 + .03; } return x - .03; };
const EL = 1.2; /* entrelinha */
/** título em 1 ou 2 linhas, no maior tamanho que cabe; as letras já ficam em coordenadas do grupo (p.x0, p.y0) */
export function titulo3(txt, larguraMax, cor = COR.amarelo, sizeMax = 2.5) {
  const pal = txt.split(' '); let linhas = [txt];
  if (larguraMax / mede(txt) < 1.75 && pal.length > 1) {
    let melhor = null; for (let i = 1; i < pal.length; i++) { const a = pal.slice(0, i).join(' '), b = pal.slice(i).join(' '), d = Math.max(mede(a), mede(b)); if (!melhor || d < melhor[0]) melhor = [d, [a, b]]; }
    linhas = melhor[1];
  }
  const size = Math.min(linhas.length > 1 ? 1.95 : sizeMax, ...linhas.map(l => larguraMax / mede(l)));
  const g = new THREE.Group(); g.letras = []; g.size = size; g.nLinhas = linhas.length; g.larg = 0;
  linhas.forEach((l, i) => { const lg = letras3(l, cor, size, size * .34), y = ((linhas.length - 1) / 2 - i) * EL * size - size * .35; g.larg = Math.max(g.larg, lg.larg);
    lg.letras.forEach(p => { p.y0 = p.position.y = y; p.linha = i; g.add(p); g.letras.push(p); }); });
  g.meia = ((linhas.length - 1) * EL + .72) * size / 2; return g;
}
/** alturas de cada texto, com o bloco inteiro centrado em y = 0 */
export function alturas(tit) {
  const h = tit.meia, a = { tit: 0, mis: h + .62 + tit.size * .16, serie: -h - .98 }; a.topo = a.mis + 1.72; a.prof = a.serie - 1.42;
  const meio = (a.topo + .6 + a.prof - .55) / 2; for (const k in a) a[k] -= meio; return a;
}
/** placa com texto desenhado na frente (aceita qualquer letra) */
const placas = [];
export function placa(linhas, w, h, d, corCaixa, corTexto, tam, raio) {
  linhas = [].concat(linhas); const g = new THREE.Group(); const corpo = M(caixa(w, h, d, raio ?? .16), toon(corCaixa), 0, 0, 0, g);
  const cv = document.createElement('canvas'), px = 200; cv.width = Math.round(w * px); cv.height = Math.round(h * px); const c = cv.getContext('2d');
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const pinta = () => { c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = corTexto; c.textAlign = 'center'; c.textBaseline = 'middle'; let tm = tam * px; c.font = `900 ${Math.round(tm)}px Poppins3D`; const lm = Math.max(...linhas.map(l => c.measureText(l).width)), cabe = cv.width * .94; if (lm > cabe) { tm *= cabe / lm; c.font = `900 ${Math.floor(tm)}px Poppins3D`; } /* texto comprido encolhe, nunca corta */
    linhas.forEach((l, i) => c.fillText(l, cv.width / 2, cv.height / 2 + (i - (linhas.length - 1) / 2) * tm * 1.15 + tm * .05)); tx.needsUpdate = true; };
  placas.push(pinta); g.escreve = novo => { novo = [].concat(novo); if (novo.join() !== linhas.join()) { linhas = novo; pinta(); } }; const f = M(new THREE.PlaneGeometry(w, h), basico({ map: tx, transparent: true }), 0, 0, d / 2 + .006, g); f.semLinha = true; /* senão os cantos retos do desenho ganham contorno */ g.corpo = corpo; return g;
}

/* ---------- objetos de informática (desenhos nossos, nenhuma marca) ---------- */
export function tecla(letra, cor) { const g = new THREE.Group(); M(caixa(1.1, .42, 1.1, .14), toon(cor), 0, 0, 0, g); M(caixa(.86, .16, .86, .07), toon(cor), 0, .27, 0, g);
  if (letra && fonte.data.glyphs[letra]) { const geo = new TextGeometry(letra, { font: fonte, size: .56, depth: .05, curveSegments: 5, bevelEnabled: false }); geo.computeBoundingBox(); const b = geo.boundingBox; geo.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); const m = M(geo, toon(cor === COR.navy ? COR.branco : COR.navy), 0, .34, 0, g); m.rotation.x = -Math.PI / 2; m.idDe = g.children[1]; }
  return g; }
export function rato() { const g = new THREE.Group(), geo = new THREE.SphereGeometry(1, 40, 30), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = n => Math.sign(n) * Math.abs(n) ** .82; y = Math.max(y, -.22); p.setXYZ(i, e(x) * .56, (y + .22) * (.5 + .1 * z), e(z) * .86); }
  geo.computeVertexNormals(); M(geo, toon('#f4f5fb'), 0, 0, 0, g); const r = M(cil(.14, .14, .1, 24), toon(COR.amarelo), 0, .5, -.42, g); r.rotation.z = Math.PI / 2; M(caixa(.02, .05, .6, .01), toon(COR.navy), 0, .52, -.25, g).rotation.x = -.35;
  const fa = M(new THREE.TorusGeometry(1, .07, 10, 60), toon(COR.roxo), 0, .06, 0, g); fa.rotation.x = Math.PI / 2; fa.scale.set(.56, .86, 1); M(caixa(.9, .04, 1.5, .02), toon(COR.chumbo), 0, -.02, 0, g); return g; }
const telaCv = document.createElement('canvas'); telaCv.width = 512; telaCv.height = 300;
{ const c = telaCv.getContext('2d'), w = 512, h = 300; c.fillStyle = '#38bdf8'; c.fillRect(0, 0, w, h); ['#7dd3fc', '#ffd23f', '#f472b6'].forEach((cor, k) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * (.5 + k * .16) + Math.sin(x * .017 + k * 2) * 22); c.lineTo(w, h); c.fill(); }); }
const telaTx = new THREE.CanvasTexture(telaCv); telaTx.colorSpace = THREE.SRGBColorSpace;
export function monitor() { const g = new THREE.Group(); M(caixa(3.4, 2.1, .24, .12), toon('#334155'), 0, .4, 0, g); M(new THREE.PlaneGeometry(3.12, 1.82), basico({ map: telaTx }), 0, .4, .126, g); M(caixa(.4, .8, .16, .06), toon(COR.aco), 0, -.9, -.1, g); M(caixa(1.5, .12, .8, .05), toon(COR.aco), 0, -1.3, 0, g); return g; }
export function chip() { const g = new THREE.Group(); M(caixa(2, 2, .16, .04), toon('#22b07d'), 0, 0, 0, g); M(caixa(1.3, 1.3, .18, .08), toon('#e3e8f0'), 0, 0, .12, g);
  for (let i = 0; i < 6; i++) for (const [x, y, w, h] of [[-.8 + i * .32, 1.08, .16, .26], [-.8 + i * .32, -1.08, .16, .26], [1.08, -.8 + i * .32, .26, .16], [-1.08, -.8 + i * .32, .26, .16]]) M(caixa(w, h, .08, .02), toon('#ffc53d'), x, y, 0, g); return g; }
export function pendrive() { const g = new THREE.Group(); M(caixa(.82, 1.3, .36, .16), toon('#1d6bff'), 0, 0, 0, g); M(caixa(.56, .62, .24, .02), toon('#e3e8f0'), 0, .92, 0, g); for (const s of [-.13, .13]) M(caixa(.11, .11, .27, .005), toon('#334155'), s, 1.0, 0, g); M(caixa(.5, .16, .38, .05), toon(COR.amarelo), 0, -.18, 0, g); return g; }

/* ---------- confete: dois canhões, um de cada lado (nunca nasce em cima do texto) ---------- */
export function confete3(pai, n, { x = 11, y = -6.5, z = 1, cubos = false } = {}) { const geo = cubos ? new THREE.BoxGeometry(.24, .24, .24) : new THREE.BoxGeometry(.26, .15, .03), v = [];
  for (let i = 0; i < n; i++) { const m = M(geo, cubos ? toon(FESTA[i % 7]) : basico({ color: FESTA[i % 7] }), 0, 0, 0, pai), l = i % 2 ? 1 : -1; m.semLinha = true; m.castShadow = false; m.u = { x: l * x, vx: -l * (2 + hash(i + 100) * 11), vy: 11 + hash(i + 200) * 9, vz: (hash(i + 300) - .35) * 5, rx: hash(i + 400) * 14, ry: hash(i + 500) * 14, at: hash(i + 600) * .5 }; v.push(m); }
  return t => v.forEach(m => { const d = m.u, s = t - d.at; m.visible = s > 0; if (s <= 0) return; const fr = (1 - Math.exp(-s * 1.1)) / 1.1; /* freio do ar */ m.position.set(d.x + d.vx * fr, y + d.vy * fr * 1.35 - 3.1 * s * s * .8, z + d.vz * fr); m.rotation.set(d.rx * s, d.ry * s, s * 3); }); }

/** estouro de fogos: n faíscas de luz saindo de um ponto (t0 = quando estoura) */
export function fogos3(pai, x, y, z, t0, cor, n = 20, R = 3) { const v = []; for (let i = 0; i < n; i++) { const m = luzM(new THREE.BoxGeometry(.12, .5, .12), i % 3 ? cor : '#ffffff', 1, 0, 0, 0, pai); m.semLinha = true; m.a = i / n * Math.PI * 2; m.q = .55 + .45 * hash(i * 3 + t0); v.push(m); }
  return t => { const s = seg(t, t0, t0 + 1.1), e = eout(s); v.forEach(m => { m.visible = s > 0 && s < 1; const q = e * R * m.q; m.position.set(x + Math.cos(m.a) * q, y + Math.sin(m.a) * q - s * s * .8, z); m.rotation.z = m.a - Math.PI / 2; m.scale.set(1 - s, (1 - s) * (1.4 - e * .8), 1); }); }; }

/* ---------- cena ---------- */
export const r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false, preserveDrawingBuffer: true, alpha: false }); r.setPixelRatio(1); r.setSize(W, H, false); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0); r.shadowMap.enabled = true; r.localClippingEnabled = true; r.shadowMap.type = THREE.PCFShadowMap;
export const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, W / H, .1, 300);
export const amb = new THREE.AmbientLight('#ffffff', 1.05), sol = new THREE.DirectionalLight('#ffffff', 2.1); S.add(amb, sol, sol.target);
export function sombras(tam, perto = 1, longe = 60) { sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -tam, right: tam, top: tam, bottom: -tam, near: perto, far: longe }); sol.shadow.bias = -.0008; sol.shadow.normalBias = .04; }

const quad = (frag, uniforms) => { const s = new THREE.Scene(); const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: frag }); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); s.m = m; return s; };
const qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), lin = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
const rtC = new THREE.WebGLRenderTarget(W * SS, H * SS, { colorSpace: THREE.SRGBColorSpace, samples: 4 }), rtI = new THREE.WebGLRenderTarget(W * SS, H * SS, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), rtP = new THREE.WebGLRenderTarget(W * SS, H * SS, lin);
const rtB = new THREE.WebGLRenderTarget(480, 270, lin), rtB2 = new THREE.WebGLRenderTarget(480, 270, lin);
const borra = quad(`uniform sampler2D t; uniform vec2 d; varying vec2 u; void main(){ vec4 s=vec4(0.); float p=0.; for(int i=-9;i<=9;i++){ float w=exp(-float(i*i)/32.); s+=texture2D(t,u+d*float(i))*w; p+=w; } gl_FragColor=s/p; }`, { t: { value: null }, d: { value: new THREE.Vector2() } });
export const U = { cor: { value: rtC.texture }, id: { value: rtI.texture }, luz: { value: rtB.texture }, px: { value: new THREE.Vector2(1 / (W * SS), 1 / (H * SS)) }, ro: { value: 5 * SS }, ri: { value: 2 * SS },
  clarao: { value: 0 }, tempo: { value: 0 }, estrelas: { value: 1 }, raios: { value: 0 }, halo: { value: 0 }, centro: { value: new THREE.Vector2(.5, .5) }, escuro: { value: 0 }, corA: { value: new THREE.Color().setRGB(.043, .078, .216) }, corB: { value: new THREE.Color().setRGB(.118, .227, .541) }, corH: { value: new THREE.Color().setRGB(.45, .3, .85) } };
const pos = quad(`uniform sampler2D cor, id, luz; uniform vec2 px, centro; uniform float ro, ri, clarao, tempo, estrelas, raios, halo, escuro; uniform vec3 corA, corB, corH; varying vec2 u;
  vec4 I(vec2 d){ return texture2D(id, u + d*px); }
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 srgb(vec3 q){ q=clamp(q,0.,1.); return mix(q*12.92, 1.055*pow(q, vec3(.41667))-.055, step(.0031308, q)); }
  vec3 fundo(vec2 p){ vec3 c=mix(corB, corA, smoothstep(0., 1., p.y)); vec2 q=(p-centro)*vec2(1.778,1.); float L=length(q), a=atan(q.y,q.x);
    c+=corH*halo*exp(-L*L*3.4);
    float rr=smoothstep(.15,.85,.5+.5*sin(a*14.+tempo*.35))*exp(-L*1.15); c+=corH*raios*rr*.55;
    vec2 g=p*vec2(96.,54.), ce=floor(g); float s=h(ce); if(s>.965){ vec2 o=vec2(h(ce+3.1),h(ce+7.7))*.7+.15; c+=vec3(1.)*smoothstep(.11,.0,length(fract(g)-o))*(.55+.45*sin(tempo*3.+s*600.))*estrelas; }
    return c; }
  void main(){ vec4 a=I(vec2(0.)); float fora=0., dentro=0.;
    for(int i=0;i<16;i++){ float t=float(i)*.3926991; vec2 d=vec2(cos(t),sin(t)); vec4 b=I(d*ri); if(a.a>.5 && distance(a,b)>.004) dentro=1.; b=I(d*ro); if(b.a>.5) fora=1.; b=I(d*ro*.5); if(b.a>.5) fora=1.; }
    vec3 navy=vec3(.1,.137,.255); vec4 c=texture2D(cor,u); vec3 q=srgb(c.rgb/max(c.a,.001)), col;
    if(a.a>.5) col=mix(q, navy, dentro); else if(fora>.5 && c.a<.5) col=navy; else col=mix(fundo(u), q, c.a);
    col*=1.-escuro; vec3 l=texture2D(luz,u).rgb; col=1.-(1.-min(col,1.))*(1.-min(l,1.));
    vec2 v=u-.5; col*=1.-dot(v,v)*.5; vec3 k=vec3(1.,.96,.84)*clarao; col=1.-(1.-col)*(1.-min(k,1.));
    gl_FragColor=vec4(col,1.); }`, U);
const copia = quad('uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }', { t: { value: rtP.texture } });

let malhas = [];
function identidades() { let n = 0; const nova = () => { n++; return new THREE.Color().setRGB(((n * 37) % 97 + 20) / 130, ((n * 61) % 89 + 20) / 130, ((n * 17) % 71 + 20) / 130); };
  S.traverse(m => { if (m.isMesh) malhas.push(m); });
  malhas.forEach(m => { if (!m.idDe) m.idCor = nova(); });
  malhas.forEach(m => { const c = (m.idDe || m).idCor, arr = Array.isArray(m.material); m.m1 = m.material;
    const m0 = arr ? m.material[0] : m.material, corte = m0.clippingPlanes || null, liso = (cor, mais) => new THREE.MeshBasicMaterial(Object.assign({ color: cor, side: m0.side, clippingPlanes: corte }, mais));
    m.m2 = arr ? [liso(c), liso(nova())] : liso(c);
    m.m3 = m.brilho && !arr ? liso(m.material.color, { map: m.material.map, transparent: m.material.transparent, opacity: m.material.opacity }) : liso(0); if (m0.transparent && !m.brilho) { m.m3.visible = false; } }); }
const troca = (qual, esconde) => malhas.forEach(m => { m.material = m[qual]; if (esconde && m.semLinha) { m.v0 = m.visible; m.visible = false; } });
const volta = () => malhas.forEach(m => { if (m.semLinha) m.visible = m.v0; });
function desenha() {
  r.setRenderTarget(rtC); r.clear(); r.render(S, cam);
  const sm = r.shadowMap.enabled; r.shadowMap.autoUpdate = false;
  troca('m2', true); r.setRenderTarget(rtI); r.clear(); r.render(S, cam); volta();
  malhas.forEach(m => { if (m.brilho && !Array.isArray(m.m1)) m.m3.color.copy(m.m1.color).multiplyScalar(m.brilho); });
  troca('m3'); r.setRenderTarget(rtB); r.clear(); r.render(S, cam); troca('m1'); r.shadowMap.autoUpdate = true;
  for (let i = 0; i < 2; i++) { const e = i ? 2.2 : 1; borra.m.uniforms.t.value = rtB.texture; borra.m.uniforms.d.value.set(e / 480, 0); r.setRenderTarget(rtB2); r.render(borra, qc); borra.m.uniforms.t.value = rtB2.texture; borra.m.uniforms.d.value.set(0, e / 270); r.setRenderTarget(rtB); r.render(borra, qc); }
  r.setRenderTarget(rtP); r.render(pos, qc); r.setRenderTarget(null); r.render(copia, qc);
}
/** liga tudo: monta(t) põe cada coisa no lugar; sons = [[segundo, nome]] */
export function iniciar(monta, sons) {
  const quadro = t => { t = Math.min(t, DUR - .001); U.tempo.value = t; monta(t); cam.updateProjectionMatrix(); desenha(); };
  /* o 3D pode cair no meio da gravação (contexto perdido) e voltar sozinho: espera ele voltar e desenha de novo, senão sai tela branca (27/12/2026) */
  const caiu = () => r.getContext().isContextLost();
  window.renderAt = async t => { for (let n = 0; n < 5; n++) { for (let i = 0; caiu() && i < 200; i++) await new Promise(f => setTimeout(f, 50)); quadro(t); r.getContext().finish(); if (!caiu()) return; } throw new Error('o 3D caiu e não voltou'); }; window.listaSons = () => sons.slice().sort((a, b) => a[0] - b[0]);
  new FontFace('Poppins3D', 'url(../../fontes/Poppins-Black.ttf)').load().then(f => { document.fonts.add(f); placas.forEach(p => p()); identidades(); quadro(0); window.__ready = true; }).catch(e => console.error('a vinheta 3D não abriu:', e && e.stack || e));
}
