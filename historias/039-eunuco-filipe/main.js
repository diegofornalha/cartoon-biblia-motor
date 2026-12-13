// 039 · Filipe e o etíope (At 8.26-40) — estilo Cartoon 3D. Sem texto, letras ou números (o rolo de Isaías só tem traços).
// Deus só como luz: o anjo é uma silhueta de luz sem rosto, do tamanho de um humano; o Espírito é um brilho quente e suave.
// Sem clarão nem pisca-pisca: toda luz sobe e desce em rampa. Linha do tempo = narração (036_eunuco-etiopico-filipe.mp3, 70,08 s).
// Lugares: a aldeia em Samaria (x = -400), a estrada do deserto para Gaza (x = 0, Jerusalém ao longe à esquerda),
// a lembrança do cordeiro (x = -200), o oásis com água à beira da estrada (x = 200) e a lembrança de Jesus (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 70.1;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);
const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra });
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
function contorno(m, th = 0.035, mat = inkMat) {
  m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, s = new THREE.Vector3(); b.getSize(s);
  const o = new THREE.Mesh(m.geometry, mat); o.scale.set(1 + 2 * th / Math.max(s.x, .01), 1 + 2 * th / Math.max(s.y, .01), 1 + 2 * th / Math.max(s.z, .01)); m.add(o); return m;
}
const add = (parent, m, x, y, z, th) => { m.position.set(x, y, z); parent.add(m); if (th !== 0) contorno(m, th ?? 0.035); return m; };
const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 25; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400, -400][i % 5];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 5 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const terraTx = () => { const t = textura('#d2b27c', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(30, 1); return t; };
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#8a9a4a', '#7a8a3a', '#9aaa5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(i % 2 ? '#4f8a3a' : '#6aa04a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
// acácia do deserto: tronco torto e copa achatada em guarda-chuva
function acacia(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.09 * s, 0.15 * s, 1.8 * s, 8), toon('#7a5a3a')), x, 0.9 * s, z, 0.025).rotation.z = 0.15;
  for (const [dx, dy, r] of [[0.1, 1.95, 1.0], [-0.6, 1.85, 0.65], [0.8, 1.9, 0.7]]) add(scene, new THREE.Mesh(esfera(r * s, 16, 10), toon('#8a9a48')), x + dx * s, dy * s, z, 0.03).scale.set(1.3, 0.32, 1.0);
}
function junco(x, z, s = 1) { for (let k = 0; k < 5; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, (0.9 + rnd(x * 7 + z * 3 + k) * 0.6) * s, 4), toon(k % 2 ? '#5a9a3e' : '#7ab04a')), x + (k - 2) * 0.09 * s, 0.45 * s, z + rnd(k + x) * 0.1, 0.01); c.rotation.z = (k - 2) * 0.12; } }
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
}
const pedraTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1);
const duna = (x, z, r, c, sx = 1.6, sy = 0.32) => add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(c)), x, -r * 0.05, z, 0.05).scale.set(sx, sy, 1);

// Jerusalém ao longe (de 034-emaus), num grupo para virar de frente para a estrada
function jerusalemLonge(G, s = 1) {
  const a = (m, x, y, z, th) => add(G, m, x, y, z, th);
  const mound = a(new THREE.Mesh(esfera(40 * s, 30, 14), toon('#c8a87a')), 0, -26 * s, -6 * s, 0.0); mound.scale.set(1.5, 0.9, 0.6);
  a(new THREE.Mesh(box(56 * s, 6 * s, 2 * s), toon('#d8bf90', { map: pedraTx })), 0, 6 * s, 0, 0.08);
  for (let i = 0; i < 8; i++) a(new THREE.Mesh(box(3.4 * s, 9 * s, 3.4 * s), toon('#dcc498')), -26 * s + i * 7.4 * s, 7.5 * s, 0.4 * s, 0.08);
  for (let i = 0; i < 18; i++) { const x = -26 * s + i * 3.1 * s + rnd(i) * s, h = (3 + rnd(i * 5) * 4) * s, z = -(4 + rnd(i * 3) * 6) * s;
    a(new THREE.Mesh(box(2.8 * s, h, 2.8 * s), toon(['#f2e8d4', '#e6dcc4', '#efe4cc'][i % 3])), x, 8 * s + h / 2, z, 0.06); }
  a(new THREE.Mesh(box(22 * s, 4 * s, 12 * s), toon('#e8dcc0')), 6 * s, 10 * s, -8 * s, 0.07);
  a(new THREE.Mesh(box(9 * s, 12 * s, 8 * s), toon('#fbf6ea')), 6 * s, 18 * s, -9 * s, 0.08);
  a(new THREE.Mesh(box(9.6 * s, 1.0 * s, 8.6 * s), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), 6 * s, 24.5 * s, -9 * s, 0.06);
}

// ——— A ALDEIA EM SAMARIA (x = -400): rua de terra, casas claras, palmeiras ———
const SAM = -400;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d4bc8c', 40) })), SAM, 0, -20, 0);
  add(scene, new THREE.Mesh(box(60, 0.07, 3.0), toon('#ffffff', { map: terraTx() })), SAM, 0.005, 0, 0);
  for (const [x, z, w, h, c] of [[-6, -4.6, 4, 3.4, '#efe4cc'], [-1.4, -5.2, 4.2, 3.0, '#e6dcc4'], [3.4, -4.8, 4, 3.6, '#f2e8d4'], [8, -5, 4.4, 3.2, '#efe4cc'], [-10.5, -5.5, 4, 3.6, '#e6dcc4'], [1, -10, 5, 4.2, '#f2e8d4'], [-5, -11, 4, 3.8, '#efe4cc'], [6.5, -11, 4.4, 3.6, '#e6dcc4']]) casa(SAM + x, z, w, h, w * 0.8, c);
  palmeira(SAM - 3.6, -2.6, 4.2); palmeira(SAM + 5.8, -2.8, 4.0); arbusto(SAM - 2.2, -2.2, 0.7); arbusto(SAM + 1.6, -2.4, 0.6);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 22, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8ac78', '#aca06c', '#c0b080'][i % 3])), SAM + x, -r * 0.55, -45 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— A ESTRADA DO DESERTO PARA GAZA (x = 0): estrada ao longo de x, dunas, pedras, acácias; Jerusalém ao longe, à esquerda ———
const MX = 0;
const JER = new THREE.Group(); scene.add(JER);
function deserto(X0, comJer) {
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: chaoTx('#e2c890', 60) })), X0, 0, -40, 0);
  add(scene, new THREE.Mesh(box(200, 0.07, 3.4), toon('#ffffff', { map: terraTx() })), X0, 0.005, 0.3, 0);
  for (let i = 0; i < 18; i++) rocha(X0 - 60 + i * 7 + rnd(i) * 3, -2.6 - rnd(i * 9) * 3, 0.3 + rnd(i * 5) * 0.3, i, 0.6);
  for (let i = 0; i < 20; i++) arbusto(X0 - 60 + i * 6 + rnd(i * 2) * 3, -2.4 - rnd(i) * 1.2, 0.5 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 10; i++) acacia(X0 - 55 + i * 12 + rnd(i * 3) * 4, -7 - rnd(i * 5) * 6, 0.9 + rnd(i) * 0.3);
  for (let i = 0; i < 10; i++) arbusto(X0 - 40 + i * 9 + rnd(i * 6) * 2, 4.4 + rnd(i) * 3, 0.6);
  for (let i = 0; i < 12; i++) { const x = -90 + i * 16 + rnd(i) * 6, r = 10 + rnd(i * 4) * 8; duna(X0 + x, -40 - rnd(i) * 20, r, ['#e8c890', '#dcb880', '#f0d4a0'][i % 3]); }
  for (let i = 0; i < 7; i++) { const x = -90 + i * 30, r = 16 + rnd(i * 4) * 8; add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.7, 7), toon(['#c49a6a', '#b88c60', '#cca476'][i % 3])), X0 + x, r * 0.3, -90 - rnd(i) * 20, 0.1); }
  if (comJer) { jerusalemLonge(JER, 0.9); JER.position.set(X0 - 120, 0, -62); JER.rotation.y = 1.25; }
}
deserto(MX, true);

// ——— O OÁSIS (x = 200): a mesma estrada, e à beira dela um laguinho com palmeiras e juncos ———
const LX = 200, LXC = LX - 3.6, LCX = LX + 1.0, LCZ = -4.0, LRX = 4.6, LRZ = 2.6, AG = -0.55;
const aguaTx = textura('#3f8fc8', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(200,236,255,${.25 + rnd(i) * .3})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 40, 3, 0, 0, 7); g.fill(); } }, 1); aguaTx.repeat.set(4, 3);
{
  deserto(LX, false);
  const beira = add(scene, new THREE.Mesh(new THREE.CircleGeometry(1, 56), toon('#b8966a')), LCX, 0.042, LCZ, 0); beira.rotation.x = -Math.PI / 2; beira.scale.set(LRX + 0.35, LRZ + 0.3, 1);
  const agua = add(scene, new THREE.Mesh(new THREE.CircleGeometry(1, 56), toon('#ffffff', { map: aguaTx, emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.45 })), LCX, 0.05, LCZ, 0); agua.rotation.x = -Math.PI / 2; agua.scale.set(LRX, LRZ, 1);
  for (let i = 0; i < 26; i++) { const a = Math.PI * (0.92 + i / 25 * 1.16); junco(LCX + Math.cos(a) * (LRX + 0.4), LCZ + Math.sin(a) * (LRZ + 0.35), 1.0); }
  for (const [x, z, h] of [[-3.5, -7.4, 4.4], [0.6, -7.8, 4.0], [4.4, -7.2, 4.6], [-6.4, -5.6, 3.8], [7.2, -5.2, 4.2]]) palmeira(LCX + x, z, h);
  for (const [x, z, s] of [[-4.9, -2.6, .35], [5.4, -2.4, .45], [6.2, -3.6, .3]]) rocha(LCX + x, z, s, 3, 0.6);
}
// tamanho do mergulho na água: 0 fora do lago, 1 bem dentro (corpo afunda AG)
const fundo = (x, z) => { const r = Math.hypot((x - LCX) / LRX, (z - LCZ) / LRZ); return clamp((1 - r) / 0.3); };

// ——— A LEMBRANÇA DO CORDEIRO (x = -200): trilha de terra em tom de fim de tarde ———
const OV = -200;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#c8b080', 40) })), OV, 0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 0.07, 2.4), toon('#ffffff', { map: terraTx() })), OV, 0.005, 0.3, 0);
  for (let i = 0; i < 14; i++) rocha(OV - 30 + i * 4.4 + rnd(i) * 2, -2.2 - rnd(i * 9) * 2, 0.25 + rnd(i * 5) * 0.3, i, 0.6);
  for (let i = 0; i < 6; i++) acacia(OV - 24 + i * 9 + rnd(i) * 3, -6 - rnd(i * 5) * 4, 1.0);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8a478', '#ac986c'][i % 2])), OV + x, -r * 0.55, -36 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}
// o cordeiro (3D, lã branca, cara escura), de frente para +x, com pernas que andam
const CORD = (() => {
  const G = new THREE.Group(); scene.add(G);
  const la = toon('#f6f2ea'), esc = toon('#3a3036');
  for (const [dx, dy, dz, r] of [[0, .5, 0, .26], [-.2, .52, .08, .2], [.18, .54, -.06, .2], [-.08, .66, 0, .2], [.12, .64, .08, .18], [-.26, .48, -.08, .18]]) add(G, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.015);
  const Hd = new THREE.Group(); Hd.position.set(.38, .6, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.13, 12, 8), esc), 0.02, 0, 0, 0.012).scale.set(1.3, 1, .9);
  add(Hd, new THREE.Mesh(new THREE.IcosahedronGeometry(.08, 1), la), -0.04, 0.1, 0, 0.01);
  for (const s2 of [-1, 1]) {
    add(Hd, new THREE.Mesh(esfera(.05, 8, 6), esc), -0.04, 0.06, s2 * .13, 0.008).scale.set(.6, 1, 1.8);
    add(Hd, new THREE.Mesh(esfera(.032, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.1, 0.03, s2 * 0.07, 0.006);
    add(Hd, new THREE.Mesh(esfera(.018, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.125, 0.03, s2 * 0.08, 0);
  }
  add(Hd, new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.016, 6, 16), toon('#c8a060')), -0.08, -0.04, 0, 0).rotation.y = Math.PI / 2;   // laço da corda no pescoço
  const pernas = [];
  for (const [dx, dz] of [[-.2, .1], [-.2, -.1], [.2, .1], [.2, -.1]]) { const p = new THREE.Group(); p.position.set(dx, .36, dz); G.add(p); add(p, new THREE.Mesh(cil(.035, .035, .36, 6), esc), 0, -.18, 0, 0.01); pernas.push(p); }
  G.visible = false; return { G, H: Hd, pernas };
})();
function cordeiro(x, z, w) {
  CORD.G.visible = true; CORD.G.position.set(x, Math.abs(Math.sin(w)) * 0.015, z);
  CORD.pernas.forEach((p, i) => p.rotation.z = Math.sin(w + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.4);
  CORD.H.rotation.z = -0.35 + Math.sin(w * 2) * 0.03;   // cabeça baixa, quieto
}

// ——— A LEMBRANÇA DE JESUS (x = 400): o alto de uma colina, de manhãzinha ———
const GL = 400;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b8b07a', 40) })), GL, 0, -20, 0);
  for (let i = 0; i < 16; i++) { const x = GL - 9 + rnd(i * 3) * 18, z = 0.8 + rnd(i * 7) * 3; add(scene, new THREE.Mesh(cil(0.012, 0.012, 0.3, 4), toon('#4a7a3a')), x, 0.15, z, 0); add(scene, new THREE.Mesh(esfera(0.07, 8, 6), toon(['#f2f0f6', '#e8d040', '#d88aa8'][i % 3])), x, 0.32, z, 0.01); }
  for (let i = 0; i < 8; i++) { const x = -40 + i * 12, r = 10 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#a8a470', '#9c9864'][i % 2])), GL + x, -r * 0.6, -26 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
  acacia(GL - 4.5, -3.5, 1.0); acacia(GL + 5, -4.2, 1.1);
}

// ——— o cavalo (3D, de frente para +x), feito a partir do burro de 031-domingo-ramos: pernas longas, crina, rabo de pelo ———
const SOMBRA_TX = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,.45)'); gr.addColorStop(1, 'rgba(30,20,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
const listrado = (cor, cor2) => { const c = canvas(128, 128), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 128, 128); g.fillStyle = cor2; g.fillRect(0, 14, 128, 12); g.fillRect(0, 102, 128, 12); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 56, 128, 6); return tex(c); };
function cavaloMake() {
  const G = new THREE.Group(); scene.add(G);
  const T = { rx: 0.8, ry: 0.36, rz: 0.3, legH: 0.92, legR: 0.075 };
  const mc = toon('#a8683c'), claro = toon('#d8aa7c'), escuro = toon('#3a2418');
  const by = T.legH + T.ry * 0.75;
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.9), new THREE.MeshBasicMaterial({ map: SOMBRA_TX, transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.045; G.add(sombra);
  const corpo = new THREE.Group(); corpo.position.y = by; G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 22, 14), mc), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
  add(corpo, new THREE.Mesh(esfera(1, 18, 10), claro), 0, -T.ry * 0.4, 0, 0).scale.set(T.rx * 0.8, T.ry * 0.6, T.rz * 0.92);
  // manta real no lombo (vermelha com barra dourada) e a coleira de arreio
  const mat = toon('#ffffff', { map: listrado('#c0302a', '#f2c230') });
  add(corpo, new THREE.Mesh(box(0.7, 0.04, (T.rz + 0.03) * 2), mat), -0.05, T.ry * 0.93, 0, 0.012);
  for (const s of [-1, 1]) { const a = add(corpo, new THREE.Mesh(box(0.7, 0.4, 0.025), mat), -0.05, T.ry * 0.93 - 0.2, s * (T.rz + 0.03), 0.012); a.rotation.x = s * 0.18; }
  const pernas = [];
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const p = new THREE.Group(); p.position.set(sx * T.rx * 0.62, T.legH + 0.05, sz * T.rz * 0.55); G.add(p);
    add(p, new THREE.Mesh(cil(T.legR, T.legR * 0.85, T.legH, 10), mc), 0, -T.legH / 2, 0, 0.025);
    add(p, new THREE.Mesh(cil(T.legR * 1.2, T.legR * 1.3, 0.1, 10), escuro), 0, -T.legH + 0.05, 0, 0.02);
    pernas.push({ p, fase: (sx > 0) === (sz > 0) ? 0 : Math.PI });
  }
  const rabo = new THREE.Group(); rabo.position.set(-T.rx * 0.95, by + T.ry * 0.35, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(cil(0.06, 0.1, 0.75, 8), escuro), 0, -0.36, 0, 0.015); rabo.rotation.z = -0.35;
  const Hd = new THREE.Group(); Hd.position.set(T.rx * 0.8, by + T.ry * 0.35, 0); G.add(Hd);
  const pes = add(Hd, new THREE.Mesh(cil(0.2, 0.28, 0.6, 10), mc), 0.16, 0.24, 0, 0.025); pes.rotation.z = -0.55;
  for (let i = 0; i < 10; i++) { const k = i / 9; add(Hd, new THREE.Mesh(box(0.13, 0.16, 0.09), escuro), -0.14 + k * 0.42, 0.18 + k * 0.6, 0, 0.01).rotation.z = -0.55; }   // crina contínua, da cernelha até as orelhas
  const Cb = new THREE.Group(); Cb.position.set(0.3, 0.62, 0); Cb.rotation.z = -0.7; Hd.add(Cb);   // a cabeça, mais à frente na ponta do pescoço
  add(Cb, new THREE.Mesh(esfera(1, 16, 12), mc), 0.3, -0.04, 0, 0.03).scale.set(0.42, 0.17, 0.16);
  const foc = add(Cb, new THREE.Mesh(esfera(1, 14, 10), claro), 0.62, -0.08, 0, 0.025); foc.scale.set(0.17, 0.14, 0.15);
  for (const s of [-1, 1]) {
    add(Cb, new THREE.Mesh(esfera(0.022, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.76, -0.04, s * 0.07, 0);
    const o = add(Cb, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 8), mc), 0.0, 0.16, s * 0.08, 0.015); o.rotation.set(s * 0.25, 0, 0.5); o.scale.z = 0.6;
    add(Cb, new THREE.Mesh(esfera(0.05, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.18, 0.06, s * 0.13, 0.01);
    add(Cb, new THREE.Mesh(esfera(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), 0.2, 0.06, s * 0.165, 0);
  }
  add(Cb, new THREE.Mesh(esfera(0.06, 10, 8), toon('#f2c230')), 0.02, 0.24, 0, 0.012).scale.set(0.8, 1.5, 0.8);   // penacho dourado
  add(Cb, new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 6, 16), toon('#f2c230')), 0.5, -0.06, 0, 0).rotation.y = Math.PI / 2;   // cabresto
  G.userData.Cb = Cb;
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 18), toon('#c0302a')), T.rx * 0.78, by + 0.18, 0, 0.012).rotation.set(0, Math.PI / 2, 0.55);   // coleira do arreio
  G.visible = false; return { G, H: Hd, pernas, rabo, corpo, by };
}
const CAVALO = cavaloMake();
function cavalo(x, z, t, walk) {
  const a = CAVALO; a.G.visible = true; a.G.position.set(x, 0, z);
  a.pernas.forEach(({ p, fase }) => p.rotation.z = walk === null ? 0 : Math.sin(walk + fase) * 0.42);
  a.corpo.position.y = a.by + (walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02);
  a.H.rotation.set(0, 0, walk === null ? Math.sin(t * 1.3) * 0.04 : Math.sin(walk * 2) * 0.04);
  a.rabo.rotation.x = Math.sin(t * 2.2) * 0.25;
}

// ——— a carruagem do etíope: caixa vermelha e dourada sobre duas rodas, toldo listrado, baú do tesouro, varais até o cavalo ———
// local: frente para +x; X = centro da caixa. Etíope sentado em X + ETX, cocheiro em pé na frente (X + COX), Filipe depois em X + FIX.
const FLOOR = 0.62, PAN = 0.42, RODA = 0.5, ETX = -0.2, FIX = -0.75, COX = 0.85, DCAV = 2.55;
const CARRO = (() => {
  const G = new THREE.Group(); scene.add(G);
  const pintura = (() => { const c = canvas(256, 64), g = c.getContext('2d'); g.fillStyle = '#b0302a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#f2c230'; g.fillRect(0, 0, 256, 9); g.fillRect(0, 55, 256, 9);
    g.fillStyle = '#f2c230'; for (let i = 0; i < 6; i++) { const x = 22 + i * 43; g.beginPath(); g.moveTo(x, 18); g.lineTo(x + 12, 32); g.lineTo(x, 46); g.lineTo(x - 12, 32); g.closePath(); g.fill(); }
    const t = tex(c); return t; })();
  const lado = toon('#ffffff', { map: pintura }), madeira = toon('#6a4228'), ouro = toon('#f2c230');
  add(G, new THREE.Mesh(box(2.2, 0.08, 1.26), madeira), 0, FLOOR, 0, 0.02);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(2.2, PAN, 0.06), lado), 0, FLOOR + PAN / 2 + 0.04, s * 0.6, 0.02);
  add(G, new THREE.Mesh(box(0.06, 0.72, 1.26), lado), 1.1, FLOOR + 0.36 + 0.04, 0, 0.02);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(2.24, 0.05, 0.1), ouro), 0, FLOOR + PAN + 0.06, s * 0.6, 0.012);   // corrimão dourado
  add(G, new THREE.Mesh(box(1.0, 0.36, 0.5), madeira), -0.5, FLOOR + 0.2, -0.3, 0.02);   // banco
  add(G, new THREE.Mesh(cil(0.05, 0.05, 1.6, 8), madeira), -0.25, RODA, 0, 0.015).rotation.x = Math.PI / 2;   // eixo
  // toldo listrado sobre a parte de trás, com quatro hastes
  const toldo = toon('#ffffff', { map: (() => { const c = canvas(128, 128), g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2e6c8' : '#2a6ab0'; g.fillRect(i * 16, 0, 16, 128); } return tex(c); })() });
  for (const [x, z] of [[-1.12, 0.58], [-1.12, -0.58], [0.34, 0.58], [0.34, -0.58]]) add(G, new THREE.Mesh(cil(0.025, 0.025, 2.2, 6), ouro), x, FLOOR + 1.1, z, 0.01);
  add(G, new THREE.Mesh(box(1.6, 0.06, 1.3), toldo), -0.39, FLOOR + 2.2, 0, 0.015);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) add(G, new THREE.Mesh(box(0.14, 0.12, 0.02), toon(i % 2 ? '#f2c230' : '#2a6ab0')), -1.15 + i * 0.19, FLOOR + 2.12, s * 0.66, 0.008);
  // baú do tesouro aberto, num pedestal atrás do etíope (moedas de ouro aparecendo)
  const bau = new THREE.Group(); bau.position.set(0.28, FLOOR + 0.34, -0.38); G.add(bau);
  add(bau, new THREE.Mesh(box(0.38, 0.62, 0.3), madeira), 0, -0.31 + 0.02, 0, 0.015);
  add(bau, new THREE.Mesh(box(0.38, 0.22, 0.28), toon('#7a4a24')), 0, 0.11 + 0.02, 0, 0.015);
  for (const x of [-0.14, 0.14]) add(bau, new THREE.Mesh(box(0.04, 0.23, 0.3), ouro), x, 0.13, 0, 0.008);
  add(bau, new THREE.Mesh(box(0.34, 0.06, 0.24), ouro), 0, 0.25, 0, 0.01);
  for (let i = 0; i < 9; i++) add(bau, new THREE.Mesh(cil(0.04, 0.04, 0.015, 12), ouro), -0.12 + (i % 3) * 0.12 + rnd(i) * 0.03, 0.29 + (i / 3 | 0) * 0.015, -0.06 + (i % 2) * 0.1, 0.005).rotation.x = 0.3 * rnd(i * 2);
  const tampa = new THREE.Group(); tampa.position.set(0, 0.25, -0.15); bau.add(tampa);   // dobradiça atrás
  add(tampa, new THREE.Mesh(box(0.4, 0.04, 0.3), toon('#7a4a24')), 0, 0.0, 0.15, 0.012);
  const selo = add(tampa, new THREE.Mesh(cil(0.08, 0.08, 0.012, 20), ouro), 0, -0.03, 0.15, 0.006);   // selo real: disco dourado com coroa (sem letras)
  for (const dx of [-0.04, 0, 0.04]) add(selo, new THREE.Mesh(new THREE.ConeGeometry(0.016, dx ? 0.04 : 0.055, 6), toon('#c8901a')), dx, -0.012, 0.0, 0.003).rotation.x = Math.PI;
  // rodas (raios dourados)
  const rodas = [];
  for (const s of [-1, 1]) {
    const r = new THREE.Group(); r.position.set(-0.25, RODA, s * 0.72); G.add(r);
    add(r, new THREE.Mesh(new THREE.TorusGeometry(RODA - 0.04, 0.05, 8, 32), madeira), 0, 0, 0, 0.015);
    add(r, new THREE.Mesh(cil(0.09, 0.09, 0.14, 12), ouro), 0, 0, 0, 0.012).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) add(r, new THREE.Mesh(box(0.035, (RODA - 0.06) * 2, 0.035), ouro), 0, 0, 0, 0.006).rotation.z = i * Math.PI / 4;
    rodas.push(r);
  }
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshBasicMaterial({ map: SOMBRA_TX, transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.045; G.add(sombra);
  G.visible = false; return { G, rodas, tampa };
})();
const VARAS = [0, 1].map(() => { const m = new THREE.Mesh(cil(0.035, 0.035, 1, 6), toon('#6a4228')); scene.add(m); return m; });
const REDEAS = [0, 1].map(() => { const m = new THREE.Mesh(cil(0.012, 0.012, 1, 5), toon('#3a2418')); scene.add(m); return m; });
const CORDA = new THREE.Mesh(cil(0.013, 0.013, 1, 5), toon('#c8a060')); scene.add(CORDA);
function barra(m, a, b) { const d = b.clone().sub(a); m.visible = true; m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
// a carruagem inteira em X (anda = cavalo andando; a roda gira conforme X)
function carro(X, t, anda = true) {
  CARRO.G.visible = true; CARRO.G.position.set(X, 0, CZ);
  CARRO.rodas.forEach(r => r.rotation.z = -X / RODA); CARRO.tampa.rotation.x = -1.9 * TAMPA;
  cavalo(X + DCAV, CZ, t, anda ? X * 3.4 : null);
  for (const s of [-1, 1]) barra(VARAS[s < 0 ? 0 : 1], V3(X + 1.1, FLOOR + 0.1, CZ + s * 0.4), V3(X + DCAV + 0.5, 1.12, CZ + s * 0.36));
}
const cabecaCavalo = () => { CAVALO.G.updateMatrixWorld(true); return CAVALO.G.userData.Cb.localToWorld(V3(0.5, -0.06, 0)); };

// ——— anéis e gotas na água ———
const ANEIS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const GOTAS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#9ad8ff' })); scene.add(m); return m; });
let _ai = 0;
let CZ = 0, TAMPA = 1;   // TAMPA: 0 fechada .. 1 aberta   // [039] profundidade da estrada onde a carruagem passa (0 = meio da estrada)
function anel(t, t0, x, z, dur = 1.3) { if (t < t0 || t > t0 + dur) return; const m = ANEIS[_ai++ % ANEIS.length], k = (t - t0) / dur; m.visible = true; m.position.set(x, 0.065, z); m.scale.setScalar(0.7 + k * 2.4); m.material.opacity = 0.85 * (1 - k); }
function respingo(t, t0, x, z) {
  if (t < t0 || t >= t0 + 0.6) return; const k = (t - t0) / 0.6;
  GOTAS.forEach((m, i) => { const a = i / 16 * Math.PI * 2, sd = Math.cos(a) >= 0 ? 1 : -1; m.visible = true; m.position.set(x + sd * (0.38 + Math.abs(Math.cos(a)) * 0.15 + k * 0.35), 0.25 + k * 0.55 - k * k * 0.9 + (i % 3) * 0.06, z + Math.sin(a) * 0.2 + 0.15); });
}

// ——— brilhos (luz quente, aditiva, sempre em rampa) ———
const GLOWS = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  filipe: { pele: '#e2b48c', manto: '#4a7ab0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  // o etíope: alto oficial da rainha — pele escura, turbante branco e dourado, manto azul-real com barra dourada, capa vermelha, colar de ouro
  etiope: { pele: '#5a3826', manto: '#2a5ab0', barra: '#f2c230', faixa: ['#f2c230', '#c0302a', '#f2c230'], capa: '#c0302a', colar: '#f2c230', cabelo: '#1a1210', estilo: 'curto', turbante: '#f6f0e0', turbante2: '#f2c230' },
  cocheiro: { pele: '#6a4430', manto: '#c8a060', faixa: '#7a3a22', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210', turbante: '#c0402a', turbante2: '#f2e6c8' },
  anjo: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pastor: { pele: '#c99a72', manto: '#8a7a5a', faixa: '#4a3a20', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#a89070' },
};
const HD = { filipe: 2, etiope: 2, cocheiro: 1.4, anjo: 1.3, jesus: 1.6, pastor: 1.2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const poe = (k, x, z, y = 0) => cards[k].m.position.set(x, y, z);
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), u = 0.002 * m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
// correr (dir = 1 correndo para a direita)
const corre = (t, ph = 0, dir = 1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.9 + 0.8 * s, bendL: -1.1, armR: 0.9 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };
const SENTA = { sentado: true };
// o rolo aberto entre as mãos (sentado: o desenho do corpo desce 150, então as mãos vão em coordenadas do corpo)
const LER = (d = 85, v = 560) => ({ ...ik(-1, 300 - d, v), ...ik(1, 300 + d, v), pergaminhoMaos: true });
const maoAte = (k, side, Wp, sentado = false) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - (sentado ? 150 : 0)); };
// fala: só a boca anima (A e B sempre com os mesmos olhos e sobrancelhas — ver CHECKLIST)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// gente na carruagem
function etiopeNoCarro(X, p, L, bob = 0) { pessoa('etiope', X + ETX, CZ - 0.05, { semSombra: true, ...SENTA, ...p }, L, FLOOR + bob); }
function filipeNoCarro(X, p, L, bob = 0) { pessoa('filipe', X + FIX, CZ, { semSombra: true, ...SENTA, ...p }, L, FLOOR + bob); }
function cocheiro(X, t, L, anda = true, bob = 0) {
  poe('cocheiro', X + COX, CZ + 0.05, FLOOR + bob);
  const p = { e: 'focus', blink: blinkAt(t, 9), look: 0.7, semSombra: true, ...ik(-1, 330, 600), ...ik(1, 420, 590) };
  pessoa('cocheiro', X + COX, CZ + 0.05, p, L, FLOOR + bob);
  const c = cabecaCavalo();
  barra(REDEAS[0], doCartao('cocheiro', 330, 600), c.clone().add(V3(0, 0, 0.12)));
  barra(REDEAS[1], doCartao('cocheiro', 420, 590), c.clone().add(V3(0, 0, -0.12)));
}
const sacode = (t, anda) => anda ? Math.abs(Math.sin(t * 9)) * 0.012 : 0;

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3f86d8', hor: '#f6e2b8', hs: '#fff4e4', hg: '#9a8058', hi: 2.3, kc: '#fff0d6', ki: 2.05, luz: '#fff8ee', fog: '#f2dcb4', nuv: '#ffffff' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#8a7458', hi: 2.25, kc: '#ffdcb0', ki: 1.95, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  lembra: { top: '#b07a48', hor: '#f4c27c', hs: '#ffe2bc', hg: '#6a5038', hi: 1.9, kc: '#ffc890', ki: 1.2, luz: '#f8e8d4', fog: '#e0aa70', nuv: '#f0c898' },
  aurora: { top: '#5a6ac0', hor: '#ffd0a0', hs: '#fff0e4', hg: '#8a7068', hi: 2.3, kc: '#ffd0a0', ki: 1.9, luz: '#fff4ea', fog: '#f0c8b0', nuv: '#fff0e8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// o dia vai virando tarde dourada devagar, do oásis até o fim
const diaTarde = t => ambiente(AMB.dia, AMB.tarde, ease(t, 46, 68));

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  ANEIS.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false); _ai = 0;
  CARRO.G.visible = false; CAVALO.G.visible = false; CORD.G.visible = false; CORDA.visible = false;
  VARAS.forEach(m => m.visible = false); REDEAS.forEach(m => m.visible = false);
  scene.fog.near = 60; scene.fog.far = 260; CZ = 0; TAMPA = ease(t, 13.9, 14.4);
  aguaTx.offset.x = t * 0.02;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.36) {
    // ——— 1a · "do nada um anjo chega pro Filipe": Filipe andando na rua da aldeia; um brilho cresce à direita dele e o anjo de luz aparece ———
    L = ambiente(AMB.dia);
    const fx = SAM - 0.2 + 0.7 * ease(t, 0, 1.7);
    camMove(t, 0, 3.36, [SAM + 0.75, 1.55, 6.6], [SAM + 0.75, 1.5, 6.2], [SAM + 0.75, 1.1, 0], [SAM + 0.75, 1.1, 0], 42);
    const ap = ease(t, 2.0, 2.55), vira = t >= 2.25;
    glow(SAM + 1.25, 1.2, -0.45, 3.2, 0.55 * ease(t, 1.85, 2.4));
    if (ap > 0) pessoa('anjo', SAM + 1.25, -0.2, { ...SOLTO, look: -1 }, '#ffffff', 0, ap);
    pessoa('filipe', fx, 0.35, { e: vira ? 'surprised' : 'neutral', blink: vira ? false : B(1), look: vira ? 1 : 0.6, ...(t < 1.7 ? { ...SOLTO, ...passo(t, 6) } : t < 2.4 ? SOLTO : PEITO_E) }, L);
  } else if (t < 4.85) {
    // ——— 1b · "e manda ele descer pro sul": o anjo aponta adiante (para a direita, a estrada do sul); Filipe olha e assente ———
    L = ambiente(AMB.dia);
    camMove(t, 3.36, 4.85, [SAM + 1.05, 1.45, 5.5], [SAM + 1.08, 1.45, 5.3], [SAM + 1.05, 1.15, 0], [SAM + 1.08, 1.15, 0], 42);
    glow(SAM + 1.25, 1.2, -0.45, 3.0, 0.5);
    const aponta = ease(t, 3.6, 4.0);
    pessoa('anjo', SAM + 1.25, -0.2, { look: 1, armL: 0.3, bendL: -0.3, armR: lerp(0.3, 1.75, aponta), bendR: lerp(-0.3, 0.05, aponta) }, '#ffffff');
    const ass = t > 4.3 ? Math.max(0, Math.sin((t - 4.3) * 10)) * 12 : 0;
    pessoa('filipe', SAM + 0.5, 0.35, { e: t < 4.2 ? 'surprised' : 'focus', blink: false, look: 1, aceno: ass, ...PEITO_E, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 7.89) {
    // ——— 2 · "na estrada pra Gaza, um lugar deserto mesmo": o deserto aberto, a estrada vazia; a câmera desce até Filipe andando sozinho ———
    L = ambiente(AMB.dia); scene.fog.far = 340;
    const fx = MX - 2.2 + 1.1 * (t - 4.85);
    camMove(t, 4.85, 7.89, [MX - 3, 6.5, 15], [fx + 0.4, 1.7, 5.4], [MX - 0.8, 0.8, -3], [fx + 0.4, 1.05, 0], 42);
    pessoa('filipe', fx, 0.8, { e: 'focus', blink: B(1), look: 0.7, ...SOLTO, ...passo(t, 6) }, L);
  } else if (t < 9.92) {
    // ——— 3 · "e ele vai sem nem discutir": Filipe de perto, andando firme; assente com a cabeça ———
    L = ambiente(AMB.dia);
    const fx = MX + 0.35 + 1.1 * (t - 7.89);
    camAt([fx + 0.25, 1.5, 3.4], [fx + 0.1, 1.15, 0], 42);
    const ass = t > 8.9 && t < 9.7 ? Math.max(0, Math.sin((t - 8.9) * 9)) * 12 : 0;
    pessoa('filipe', fx, 0.8, { e: 'focus', blink: false, look: 0.8, aceno: ass, ...SOLTO, ...passo(t, 6) }, L);
  } else if (t < 12.29) {
    // ——— 4 · "no caminho, ele tromba com um etíope": a carruagem vem por trás pela estrada e encosta nele; Filipe para e dá um passo de lado ———
    L = ambiente(AMB.dia);
    const P = MX + 6; CZ = 0.3;
    // a carruagem chega por trás a trote e freia; a cabeça do cavalo para logo atrás de Filipe (sem encostar), que se vira e recua para a beira
    const Xs = P - 5.15, u = clamp((t - 9.92) / 1.15), X = Xs - 2.6 * (1 - u) * (1 - u), anda4 = u < 1;
    const fx = P - 1.4 + 1.1 * Math.min(t - 9.92, 0.92) + 0.55 * ease(t, 10.85, 11.35);
    camMove(t, 11.0, 11.5, [P + 2.6, 1.8, 7.6], [P - 1.6, 1.8, 7.2], [P - 2.3, 1.2, 0.3], [P - 4.3, 1.3, 0.3], 42);   // depois do susto, a câmera desliza até o etíope
    carro(X, t, anda4); cocheiro(X, t, L, anda4, sacode(t, anda4));
    etiopeNoCarro(X, { e: t > 11.3 ? 'surprised' : 'calmo', blink: false, look: t > 11.3 ? 1 : 0, ...LER(80) }, L, sacode(t, anda4));
    const desvia = ease(t, 10.85, 11.35);
    pessoa('filipe', fx, lerp(1.6, 2.4, desvia), { e: t >= 10.84 ? 'surprised' : 'focus', blink: false, look: t >= 10.84 ? -0.8 : 0.8, ...(t < 10.85 ? { ...SOLTO, ...passo(t, 6) } : t < 11.35 ? { ...SOLTO, ...passo(t, 8), lean: 4 } : { armL: 0.7, bendL: -0.5, armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 15.2) {
    // ——— 5a · "um eunuco que era tipo o chefe do cofre da Candace": o etíope de perto na carruagem — turbante, capa, colar de ouro; na palavra "cofre", a mão no baú de moedas ———
    L = ambiente(AMB.dia);
    const X = MX + 20 + 1.6 * (t - 12.29), b = sacode(t, true);
    camAt([X - 0.22, 1.85, 4.0], [X - 0.22, 1.7, 0], 32);
    carro(X, t); cocheiro(X, t, L, true, b);
    poe('etiope', X + ETX, -0.05, FLOOR + b);
    const toca = ease(t, 13.85, 14.2);
    const mao = toca > 0 ? maoAte('etiope', 1, V3(X + 0.28, FLOOR + 0.64, -0.3), true) : {};
    const pm = toca > 0 ? { armR: lerp(0.3, mao.armR, toca), bendR: lerp(-0.3, mao.bendR, toca) } : { armR: 0.3, bendR: -0.3 };
    etiopeNoCarro(X, { e: 'calmo', blink: false, look: toca > 0.5 ? 0.8 : 0, armL: 0.45, bendL: -1.3, ...pm, pergaminho: undefined }, L, b);
  } else if (t < 16.77) {
    // ——— 5b · "voltando de Jerusalém": plano aberto; a carruagem vem pela estrada, com Jerusalém lá atrás ———
    L = ambiente(AMB.dia); scene.fog.far = 360;
    const X = MX + 2 + 1.6 * (t - 15.2);
    camAt([X + 10.5, 2.4, 8.0], [X - 0.6, 1.4, -0.6], 42);
    carro(X, t); cocheiro(X, t, L, true, sacode(t, true));
    etiopeNoCarro(X, { e: 'calmo', blink: false, look: 0.5, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 }, L, sacode(t, true));
  } else if (t < 19.6) {
    // ——— 6 · "sentado no carro, lendo Isaías em voz alta": o etíope com o rolo aberto entre as mãos (só traços), lendo em voz alta ———
    L = ambiente(AMB.dia);
    const X = MX + 12 + 1.6 * (t - 16.77), b = sacode(t, true);
    camAt([X - 0.33, 1.85, 3.5], [X - 0.32, 1.7, 0], 32);
    carro(X, t); cocheiro(X, t, L, true, b);
    etiopeNoCarro(X, { e: fala(t, 17.6, 19.4, 'falaCalmo', 'calmo'), blink: false, look: 0, ...LER(88) }, L, b);
  } else if (t < 21.75) {
    // ——— 7a · "aí o Espírito cutuca Filipe: 'cola nesse carro'": Filipe à beira da estrada; uma luz quente e pequena cresce junto do ombro dele; ele olha e aponta a estrada ———
    L = ambiente(AMB.dia);
    const P = MX + 30;
    camAt([P + 0.1, 1.55, 4.6], [P + 0.1, 1.2, 0], 42);
    // o Espírito: só luz — um brilho quente, pequeno, ao lado do ombro (nunca sobre o rosto), em rampa
    const luz = ease(t, 20.3, 20.75) * (1 - ease(t, 21.3, 21.75));
    glow(P - 0.6, 1.9, 0.0, 0.75, 0.75 * luz);
    const sente = t >= 20.44, olha = t >= 21.49;
    const aponta = ease(t, 21.45, 21.7);
    pessoa('filipe', P, 0.3, { e: olha ? 'focus' : sente ? 'surprised' : 'neutral', blink: sente ? false : B(1), look: olha ? 1 : sente ? -0.9 : 0.3,
      armL: 0.3, bendL: -0.3, armR: lerp(0.3, 1.5, aponta), bendR: lerp(-0.3, 0.0, aponta) }, L);
  } else if (t < 22.68) {
    // ——— 7b · o que Filipe vê: a carruagem seguindo pela estrada, inteira, com o etíope lendo ———
    L = ambiente(AMB.dia);
    const P = MX + 30, X = P + 3 + 1.6 * (t - 21.75);
    camAt([P - 0.6, 2.0, 5.6], [X + 1.3, 1.15, -0.2], 42);
    carro(X, t); cocheiro(X, t, L, true, sacode(t, true));
    etiopeNoCarro(X, { e: fala(t, 21.75, 22.6, 'falaCalmo', 'calmo'), blink: false, look: 0, ...LER(85) }, L, sacode(t, true));
  } else if (t < 26.04) {
    // ——— 8 · "e Filipe corre e manda a pergunta mais direta do mundo": Filipe dispara pela estrada e alcança a carruagem, correndo ao lado ———
    L = ambiente(AMB.dia);
    // câmera fixa: Filipe atravessa o quadro correndo até emparelhar com a carruagem, que segue devagar
    const P = MX + 36, X = P + 3.2 + 0.15 * (t - 22.68), b = sacode(t, true);
    const tc = 23.2, alvo = X + FIX - 0.1;
    const corrida = P + 1.6 + 1.6 * Math.max(0, t - tc);
    const fx = Math.min(corrida, alvo), junto = corrida >= alvo;
    camAt([P + 2.2, 1.7, 9.0], [P + 3.0, 1.25, 0], 42);
    carro(X, t); cocheiro(X, t, L, true, b);
    etiopeNoCarro(X, { e: fala(t, 22.68, 24.6, 'falaCalmo', 'calmo'), blink: false, look: t > 25.2 ? -0.8 : 0, ...LER(85) }, L, b);
    const chama = t >= 25.0;
    const pf = t < tc ? { ...SOLTO } : junto ? { ...passo(t, 5), lean: 3, armL: 0.3, bendL: -0.3, ...(chama ? { armR: 1.7, bendR: -0.2 } : { armR: 0.3, bendR: -0.3 }) } : corre(t, 0, 1);
    pessoa('filipe', fx, 1.15, { e: chama ? 'alegre' : 'focus', blink: false, look: 1, ...pf }, L);
  } else if (t < 29.2) {
    // ——— 9 · "'você tá entendendo isso aí?'" e o etíope responde: Filipe ao lado da carruagem, apontando o rolo; a carruagem para; o etíope olha para ele, sem entender ———
    L = ambiente(AMB.dia);
    const P = MX + 46, X = P + 1.6 * 1.6 * (1 - Math.pow(1 - clamp((t - 26.04) / 1.6), 2)) / 2, anda = t < 27.5, b = sacode(t, anda);
    camAt([X - 0.75, 1.6, 5.6], [X - 0.55, 1.38, 0], 42);
    carro(X, t, anda); cocheiro(X, t, L, anda, b);
    etiopeNoCarro(X, { e: t < 27.84 ? 'calmo' : 'confuso', blink: false, look: -0.9, ...LER(85) }, L, b);
    const fx = X + FIX - 0.35;
    poe('filipe', fx, 1.15);
    const rolo = V3(X + ETX, FLOOR + 0.9, -0.05);
    const pf = t < 27.3 ? maoAte('filipe', 1, rolo) : { armR: 0.3, bendR: -0.3 };
    pessoa('filipe', fx, 1.15, { e: fala(t, 26.04, 27.5, 'falaFeliz', 'alegre'), blink: false, look: 0.9, armL: 0.3, bendL: -0.3, ...pf, ...(anda ? passo(t, 7) : {}) }, L);
  } else if (t < 31.6) {
    // ——— 10 · "'como é que eu vou entender sem alguém explicar?'": o etíope de perto, o rolo numa mão, a outra palma aberta, sem entender ———
    L = ambiente(AMB.dia);
    const X = MX + 46 + 1.28;
    camAt([X - 0.3, 1.85, 3.7], [X - 0.28, 1.7, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    const ombros = t > 30.3 && t < 31.1 ? Math.sin((t - 30.3) / 0.8 * Math.PI) * 0.15 : 0;
    etiopeNoCarro(X, { e: fala(t, 29.2, 31.45, 'falaConfuso', 'confuso'), blink: false, look: -0.6, armL: 1.15 + ombros, bendL: -0.9, armR: 1.15 + ombros, bendR: -0.9, pergaminho: 1 }, L);
  } else if (t < 33.6) {
    // ——— 11 · "e puxa Filipe pra sentar junto": o etíope estende a mão; Filipe a segura, pisa no estribo, sobe por cima da borda e se senta ao lado dele ———
    L = ambiente(AMB.dia);
    const X = MX + 46 + 1.28;
    camAt([X - 0.58, 1.65, 5.0], [X - 0.55, 1.3, 0], 42);
    carro(X, t, false); cocheiro(X, t, L, false);
    const pisa = ease(t, 32.15, 32.4), k = sm(clamp((t - 32.4) / 0.9)), senta = ease(t, 33.3, 33.5);
    const x0 = X + FIX - 0.22, z0 = 1.05;
    // o pulo: os pés passam por cima da borda (topo em FLOOR + PAN) antes de o cartão cruzar a lateral; depois desce até o piso
    const kz = sm(clamp((k - 0.15) / 0.5));
    let fx = lerp(x0, X + FIX, k), fz = lerp(z0, 0.0, kz), fy = (k < 0.3 ? (FLOOR + 0.5) * sm(k / 0.3) : lerp(FLOOR + 0.5, FLOOR, sm((k - 0.3) / 0.7))) - 0.04 * pisa * (1 - k);
    let sentado = false;
    if (t >= 33.3) { fy = FLOOR - 0.3 * senta; }
    if (t >= 33.5) { sentado = true; fy = FLOOR; }
    poe('filipe', fx, fz, fy); poe('etiope', X + ETX, -0.05, FLOOR);
    // o ponto onde as mãos se seguram: acompanha o ombro de Filipe
    const pega = t >= 31.85 && t < 33.3;
    const M = doCartao('filipe', 470, sentado ? 520 : 380);
    // leva o ponto da mão de Filipe, pela linha de visão, até o plano do cartão do etíope (as mãos se encontram na tela)
    const dir = M.clone().sub(cam.position), Me = cam.position.clone().add(dir.multiplyScalar((-0.05 - cam.position.z) / dir.z));
    const me = pega ? maoAte('etiope', -1, Me, true) : {};
    etiopeNoCarro(X, { e: 'alegre', blink: false, look: -1, armR: 0.3, bendR: -0.3, ...(pega ? me : { armL: 0.45, bendL: -1.3 }), pergaminho: 1 }, L);
    const mf = pega ? ik(1, 470, 380) : {};
    const pf = sentado ? { ...SENTA, semSombra: true, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 } : { semSombra: k > 0.05, lean: 8 * Math.sin(Math.PI * k), armL: 0.6, bendL: -0.4, armR: 0.3, bendR: -0.3, ...mf };
    pessoa('filipe', fx, fz, { e: 'alegre', blink: false, look: 1, ...pf }, L, fy);
  } else if (t < 36.3) {
    // ——— 12 · "justo na parte pesada do texto": os dois sentados lado a lado, o rolo aberto; o etíope aponta o trecho, sério ———
    L = ambiente(AMB.dia);
    const X = MX + 46 + 1.28;
    camMove(t, 33.6, 36.3, [X - 0.5, 1.86, 5.0], [X - 0.5, 1.85, 4.7], [X - 0.5, 1.7, 0], [X - 0.5, 1.7, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    etiopeNoCarro(X, { e: 'sad', blink: false, look: 0, ...LER(80) }, L);
    filipeNoCarro(X, { e: 'focus', blink: false, look: 1, armL: 0.45, bendL: -1.3, ...ik(1, 470, 560) }, L);
  } else if (t < 38.88) {
    // ——— 13 · "alguém sendo levado como ovelha pro abate": lembrança em tom de entardecer — um cordeiro quieto, de cabeça baixa, levado por uma corda ———
    L = ambiente(AMB.lembra); scene.fog.far = 200;
    const xp = OV - 1.0 + 0.55 * (t - 36.3), xo = xp - 1.25;
    camAt([xp - 0.62, 1.15, 5.6], [xp - 0.62, 0.92, 0], 42);
    pessoa('pastor', xp, 0.05, { e: 'sad', blink: B(4), look: -0.8, ...ik(-1, 180, 640), armR: 0.3, bendR: -0.3, ...passo(t, 4) }, L);
    cordeiro(xo, 0.45, t * 4);
    cam.updateMatrixWorld(); CORD.G.updateMatrixWorld(true);
    barra(CORDA, doCartao('pastor', 180, 640), CORD.H.localToWorld(V3(-0.08, -0.04, 0)));
  } else if (t < 41.97) {
    // ——— 14 · "aí vem o ponto de virada: 'isso é sobre quem?'": o etíope tira os olhos do rolo, vira para Filipe e pergunta, a palma aberta para ele ———
    L = ambiente(AMB.dia);
    const X = MX + 46 + 1.28;
    camMove(t, 38.88, 41.0, [X + 0.05, 1.9, 5.4], [X - 0.38, 1.86, 4.7], [X - 0.48, 1.7, 0], [X - 0.46, 1.7, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    const vira = t >= 39.84, pergunta = t >= 40.6;
    etiopeNoCarro(X, { e: pergunta ? fala(t, 40.69, 41.9, 'falaConfuso', 'confuso') : vira ? 'confuso' : 'sad', blink: false, look: vira ? -1 : 0,
      ...(pergunta ? { armL: 1.1, bendL: -0.9, armR: 0.45, bendR: -1.3, pergaminho: 1 } : LER(80)) }, L);
    filipeNoCarro(X, { e: 'focus', blink: false, look: 1, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 }, L);
  } else if (t < 45.3) {
    // ——— 15 · "e Filipe começa dali e, basicamente, conecta tudo com Jesus": Filipe explica, a mão no rolo; em "conecta", junta as duas mãos ———
    L = ambiente(AMB.dia);
    const X = MX + 46 + 1.28;
    camAt([X + 0.45, 2.9, 4.9], [X - 0.48, 1.6, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    etiopeNoCarro(X, { e: 'focus', blink: false, look: -1, ...LER(80) }, L);
    const junta = ease(t, 44.2, 44.6);
    const aponta = ik(1, 520, 540);
    const pf = t < 44.2 ? { armL: 0.45, bendL: -1.3, ...aponta } : { ...ik(-1, lerp(214, 285, junta), 560), ...ik(1, lerp(520, 315, junta), lerp(540, 560, junta)) };
    filipeNoCarro(X, { e: fala(t, 42.1, 45.2, 'talk', 'neutral'), blink: false, look: 1, ...pf }, L);
  } else if (t < 46.8) {
    // ——— 16 · "Jesus": lembrança — Jesus no alto da colina, de braços abertos, com uma luz quente atrás ———
    L = ambiente(AMB.aurora);
    camMove(t, 45.3, 46.8, [GL, 1.5, 4.2], [GL, 1.5, 3.8], [GL, 1.2, 0], [GL, 1.2, 0], 42);
    glow(GL, 1.55, -1.2, 4.2, 0.55 * ease(t, 45.3, 45.8));
    pessoa('jesus', GL, 0, { e: 'happy', blink: false, look: 0, ...ABRE }, L);
  } else if (t < 48.56) {
    // ——— 17 · "como se as peças finalmente encaixassem": o etíope entende — o rosto se abre num sorriso, o rolo brilha quente e o peito acende ———
    L = diaTarde(t);
    const X = MX + 46 + 1.28;
    camMove(t, 46.8, 48.56, [X - 0.46, 1.86, 4.8], [X - 0.44, 1.85, 4.5], [X - 0.48, 1.7, 0], [X - 0.46, 1.7, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    const ok = t >= 47.3, acende = ease(t, 47.3, 48.4);
    glow(X + ETX, FLOOR + 0.88, 0.25, 0.9, 0.55 * acende);
    etiopeNoCarro(X, { e: ok ? 'alegre' : 'confuso', blink: false, look: ok ? -0.6 : 0, ...LER(80), brilhoPeito: 0.5 * acende }, L);
    filipeNoCarro(X, { e: 'alegre', blink: false, look: 1, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 }, L);
  } else if (t < 50.11) {
    // ——— 18 · "quando eles veem água no caminho": o oásis à beira da estrada; a carruagem chega e para; os dois apontam a água ———
    L = diaTarde(t); scene.fog.far = 300;
    const X = LXC - 0.4 + 0.4 * (1 - Math.pow(1 - clamp((t - 48.56) / 1.4), 2)), anda = t < 49.9, b = sacode(t, anda);
    camAt([LXC - 0.6, 4.8, 8.2], [LXC + 0.5, 0.2, -2.8], 42);
    carro(X, t, anda); cocheiro(X, t, L, anda, b);
    const ap = ease(t, 49.0, 49.35);
    etiopeNoCarro(X, { e: t >= 49.2 ? 'alegre' : 'focus', blink: false, look: 1, armL: 0.45, bendL: -1.3, armR: lerp(0.45, 1.7, ap), bendR: lerp(-1.3, 0.0, ap) }, L, b);
    filipeNoCarro(X, { e: t >= 49.2 ? 'alegre' : 'focus', blink: false, look: 1, armL: 0.45, bendL: -1.3, armR: lerp(0.45, 1.5, ap), bendR: lerp(-1.3, -0.1, ap) }, L, b);
  } else if (t < 54.7) {
    // ——— 19 · "o etíope já tá aceso por dentro, e fala: 'então me batiza agora', eles descem": a luz cresce no peito; ele aponta a água; os dois se erguem e pulam do carro para o chão ———
    L = diaTarde(t);
    const X = LXC;
    if (t < 54.0) camMove(t, 50.11, 54.0, [X - 0.36, 1.88, 4.9], [X - 0.32, 1.86, 4.6], [X - 0.38, 1.7, 0], [X - 0.34, 1.7, 0], 32);
    else camMove(t, 54.0, 54.35, [X - 0.32, 1.86, 4.6], [X - 0.45, 1.75, 6.4], [X - 0.34, 1.7, 0], [X - 0.45, 1.2, 0], 32);
    carro(X, t, false); cocheiro(X, t, L, false);
    const peito = ease(t, 50.3, 51.6), aponta = ease(t, 52.2, 52.6);
    if (t < 54.0) {
      const pe = t < 52.2 ? { ...PEITO, ...PEITO_E } : { ...PEITO_E, armR: lerp(0.4, 2.3, aponta), bendR: lerp(-2.4, 0.1, aponta) };
      etiopeNoCarro(X, { e: fala(t, 52.64, 53.9, 'falaFeliz', 'alegre'), blink: false, look: t < 52.2 ? -0.5 : 1, brilhoPeito: 0.4 + 0.45 * peito, ...pe }, L);
      filipeNoCarro(X, { e: 'alegre', blink: false, look: 1, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 }, L);
    } else {
      // de sentado para em pé atrás da lateral (a troca não se vê: a cabeça fica na mesma altura), erguem-se e pulam por cima da borda
      const ergue = ease(t, 54.0, 54.2), k = ease(t, 54.2, 54.7);
      const kz = sm(clamp(k / 0.5));
      const y = (q) => k > 0 ? lerp(FLOOR + 0.2, 0, sm(k)) + 0.55 * Math.sin(Math.PI * k) : lerp(FLOOR - 0.3, FLOOR + 0.2, ergue);
      const pp = { blink: false, e: 'alegre', lean: 8 * (1 - k), semSombra: k < 0.9, armL: 0.7, bendL: -0.4, armR: 0.7, bendR: -0.4 };
      pessoa('filipe', X + FIX - 0.1 * k, lerp(0.0, 1.15, kz), { ...pp, look: 1 }, L, y());
      pessoa('etiope', X + ETX + 0.15 * k, lerp(-0.05, 1.1, kz), { ...pp, look: -0.6, brilhoPeito: 0.85 }, L, y());
    }
  } else if (t < 55.5) {
    // ——— 20 · "eles descem" (cont.): os dois entram no laguinho; a cada passo a água sobe pelo corpo ———
    L = diaTarde(t);
    camAt([LX + 3.4, 2.2, 3.6], [LX + 0.8, 0.6, -1.7], 42);
    carro(LXC, t, false); cocheiro(LXC, t, L, false);
    const k = ease(t, 54.7, 55.45);
    const fxp = lerp(LX + 0.5, LX + 0.45, k), fzp = lerp(-0.5, -2.7, k), exp = lerp(LX + 1.3, LX + 1.35, k), ezp = lerp(-0.6, -2.8, k);
    pessoa('filipe', fxp, fzp, { e: 'alegre', blink: false, look: 0.6, ...SOLTO, ...passo(t, 6) }, L, AG * fundo(fxp, fzp));
    pessoa('etiope', exp, ezp, { e: 'alegre', blink: false, look: -0.6, ...SOLTO, ...passo(t, 6, 2) }, L, AG * fundo(exp, ezp));
    anel(t, 55.0, fxp, fzp, 1.0); anel(t, 55.1, exp, ezp, 1.0);
  } else if (t < 57.52) {
    // ——— 21 · "rola o batismo, e assim que saem da água": a mão de Filipe nas costas dele; o etíope se inclina para trás, a cabeça passa um instante sob a água e sobe; os dois saem andando ———
    L = diaTarde(t);
    camMove(t, 55.5, 57.52, [LX + 0.9, 1.4, 1.6], [LX + 0.9, 1.5, 2.5], [LX + 0.9, 0.75, -2.6], [LX + 0.9, 0.95, -1.4], 42);
    const desce = ease(t, 55.65, 55.95) * (1 - ease(t, 56.35, 56.7));
    const inc = (-12 * ease(t, 55.4, 55.65) - 4 * ease(t, 55.65, 55.95)) * (1 - ease(t, 56.35, 56.7));
    const sai = ease(t, 56.95, 57.52);
    const fx = LX + 0.45, ex = LX + 1.35, fz = lerp(-2.7, -1.15, sai), ez = lerp(-2.8, -1.2, sai);
    const anda = t >= 56.95;
    const naMao = t >= 55.5 && t < 56.75;
    pessoa('etiope', ex, ez, { e: naMao && t < 56.4 ? 'sereno' : 'alegre', blink: false, look: -0.5, ...(anda ? { ...ABRE, ...passo(t, 6, 2) } : ORA), lean: inc, pingos: t > 56.5 ? t * 1.5 + 0.3 : undefined }, L, AG * fundo(ex, ez) - desce * 0.4);   // [revisão] a água chega no máximo ao queixo, olhos à vista
    const fy = AG * fundo(fx, fz);
    poe('filipe', fx, fz, fy);
    const costas = naMao ? maoAte('filipe', 1, doCartao('etiope', 230, 560)) : { armR: 0.3, bendR: -0.3 };
    pessoa('filipe', fx, fz, { e: naMao ? 'calmo' : 'alegre', blink: false, look: 1, armL: 0.5, bendL: -0.5, ...costas, ...(anda ? passo(t, 6) : {}), pingos: anda ? t * 1.5 : undefined }, L, fy);
    anel(t, 55.8, ex, ez, 1.2); anel(t, 56.45, ex, ez, 1.2); respingo(t, 56.45, ex, ez);
  } else if (t < 59.41) {
    // ——— 22 · "o Filipe simplesmente some": na beira, os dois molhados e felizes; uma luz suave envolve Filipe e ele se apaga dentro dela ———
    L = diaTarde(t);
    camMove(t, 57.52, 58.4, [LX + 0.9, 1.5, 2.5], [LX + 0.9, 1.5, 3.6], [LX + 0.9, 0.95, -1.4], [LX + 0.9, 1.1, -1.15], 42);   // continua o recuo do plano anterior, sem corte
    const sobe = ease(t, 58.3, 58.75), desce = ease(t, 59.0, 59.41), some = ease(t, 58.75, 58.95);
    glow(LX + 0.45, 1.4, -0.95, 1.6, 0.6 * sobe * (1 - desce * 0.5));
    if (some < 1) pessoa('filipe', LX + 0.45, -1.15, { e: 'calmo', blink: false, look: 1, ...SOLTO, pingos: t * 1.5 }, L, 0, 1 - some);
    const ve = t >= 58.6;
    pessoa('etiope', LX + 1.35, -1.2, { e: ve ? 'surprised' : 'alegre', blink: false, look: -1, ...(ve ? { armL: 0.7, bendL: -0.6, armR: 0.3, bendR: -0.3 } : ABRE), pingos: t * 1.5 + 0.3 }, L);
  } else if (t < 60.9) {
    // ——— 23 · "arrebatado": a luz sobe ligeira para o céu; o etíope, embaixo, acompanha com os olhos ———
    L = diaTarde(t);
    camAt([LX + 1.6, 0.95, 4.0], [LX + 1.45, 1.95, -1.2], 45);
    const k = ease(t, 59.41, 60.7), apaga = 1 - ease(t, 60.3, 60.85);
    // a luz sobe deixando um rastro de dois brilhos menores
    for (const [d, s0, o0] of [[0, 1.0, 0.55], [0.07, 0.6, 0.32], [0.14, 0.4, 0.2]]) { const kk = clamp(k - d); glow(LX + 0.45, lerp(1.4, 6.0, kk), lerp(-0.95, -2, kk), s0, o0 * apaga * (kk > 0 ? 1 : 0)); }
    pessoa('etiope', LX + 1.35, -1.2, { e: 'surprised', blink: false, look: 0, cima: 1, armL: 0.7, bendL: -0.6, armR: 0.3, bendR: -0.3, pingos: t * 1.5 + 0.3 }, L);
  } else if (t < 62.11) {
    // ——— 24 · "tipo teleporte mesmo": o etíope olha o lugar vazio ao lado dele, sem entender ———
    L = diaTarde(t);
    camAt([LX + 1.0, 1.6, 2.4], [LX + 0.95, 1.45, -1.2], 42);
    const nao = t > 61.2 ? 5 * Math.sin((t - 61.2) * 11) * (1 - ease(t, 61.6, 62.0)) : 0;
    pessoa('etiope', LX + 1.35, -1.2, { e: 'confuso', blink: false, look: -1, nega: nao, armL: 0.7, bendL: -0.6, armR: 0.3, bendR: -0.3, pingos: t * 1.5 + 0.3 }, L);
  } else if (t < 64.85) {
    // ——— 25 · "o mais doido é que o etíope nem entra em pânico": ele respira, põe a mão no peito e sorri, em paz ———
    L = diaTarde(t);
    camMove(t, 62.11, 64.85, [LX + 1.35, 1.65, 3.0], [LX + 1.35, 1.62, 2.7], [LX + 1.35, 1.35, -1.2], [LX + 1.35, 1.35, -1.2], 42);
    const paz = t >= 62.9;
    pessoa('etiope', LX + 1.35, -1.2, { e: paz ? (t >= 63.9 ? 'alegre' : 'calmo') : 'confuso', blink: false, look: paz ? 0 : -0.7, ...(paz ? { ...PEITO, ...PEITO_E } : { armL: 0.7, bendL: -0.6, armR: 0.3, bendR: -0.3 }), brilhoPeito: 0.5 * ease(t, 63.0, 64.0), pingos: t * 1.5 + 0.3 }, L);
  } else if (t < 66.88) {
    // ——— 26 · "só segue viagem cheio de alegria": de volta à estrada, a carruagem anda; o etíope de braços erguidos, feliz ———
    L = diaTarde(t);
    const X = LX + 12 + 1.6 * (t - 64.85), b = sacode(t, true);
    camAt([X + 0.05, 1.85, 5.0], [X + 0.1, 1.45, 0], 42);
    carro(X, t); cocheiro(X, t, L, true, b);
    const w = Math.sin(t * 6);
    etiopeNoCarro(X, { e: 'alegre', blink: false, look: 0.5, armL: 2.35 + 0.15 * w, bendL: 0.25, armR: 2.35 - 0.15 * w, bendR: 0.25, brilhoPeito: 0.5 }, L, b);
  } else {
    // ——— 27 · "como quem acabou de achar algo que tava faltando a vida inteira": o rolo apertado no peito, o sorriso em paz; a câmera recua e a carruagem segue para a tarde dourada ———
    L = diaTarde(t); scene.fog.far = 320;
    const X = LX + 18 + 1.6 * (t - 66.88), b = sacode(t, true);
    camMove(t, 66.88, 70.1, [X - 0.25, 1.75, 2.9], [X + 1.9, 2.5, 11.8], [X - 0.22, 1.52, 0], [X + 1.9, 1.2, 0], 42);
    carro(X, t); cocheiro(X, t, L, true, b);
    etiopeNoCarro(X, { e: t < 68.0 ? 'calmo' : 'happy', blink: false, look: 0.3, ...PEITO, ...PEITO_E, pergaminho: 1, brilhoPeito: 0.55 }, L, b);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
