// 022 · Lázaro — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (um brilho quente na boca do túmulo).
// Para todas as idades: não se mostra o corpo; o luto é o túmulo fechado e gente chorando; Lázaro sai enfaixado, de rosto livre, com espanto e alegria.
// Linha do tempo = narração (022_lazaro.mp3); cada evento cai no segundo da palavra dele.
// Lugares: Betânia (x = 0), o quarto de Lázaro (x = -200), o acampamento de Jesus junto ao rio (x = 200), o túmulo na gruta (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 54.96;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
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
for (let i = 0; i < 15; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 3 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const porta = new THREE.Shape(); porta.moveTo(-0.6, 0); porta.lineTo(-0.6, 1.5); porta.absarc(0, 1.5, 0.6, Math.PI, 0, true); porta.lineTo(0.6, 0); porta.closePath();
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);

// ——— BETÂNIA (x = 0): a casa de Lázaro (porta em arco) e a rua da aldeia; a estrada de entrada à esquerda ———
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d8b984', 40) })), 0, 0.0, -20, 0);
  const rua = new THREE.Mesh(box(60, 0.07, 2.6), toon('#ffffff', { map: chaoTx('#e6cfa0', 14) })); rua.position.set(-12, 0.012, 1.0); scene.add(rua);
  // a casa de Lázaro, Marta e Maria
  add(scene, new THREE.Mesh(box(6, 3.2, 4), toon('#ffffff', { map: barro })), 0.6, 1.6, -3.4, 0.05);
  add(scene, new THREE.Mesh(box(6.4, 0.25, 4.4), toon('#a8784a')), 0.6, 3.3, -3.4, 0.03);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.5, 6), toon('#6a4628')), -1.9 + i * 1.0, 3.05, -1.3, 0.012).rotation.x = Math.PI / 2;
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), 0.0, 0.01, -1.38, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8, 0.9, 1), new THREE.MeshBasicMaterial({ color: '#4a2e1a' })), 0.0, 0.01, -1.37, 0);
  add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), 2.2, 1.9, -1.38, 0.02);
  for (const [dx, c] of [[-1.6, '#c8683a'], [-1.2, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.26, 14, 10), toon(c)), dx, 0.3, -1.0, 0.02).scale.y = 1.25;
  // vizinhos, palmeiras, figueira
  for (const [x, z, w, h, c] of [[-6.5, -4.5, 3.4, 2.6, '#efe4cc'], [6.8, -4.8, 3.6, 2.8, '#e6dcc4'], [-11, -6, 3, 2.4, '#f2e8d4'], [11, -6.5, 3.2, 3.0, '#efe4cc'], [-16, -5, 3.4, 2.6, '#e6dcc4']]) casa(x, z, w, h, w, c);
  palmeira(-3.6, -2.6, 4.2); palmeira(4.3, -2.8, 3.8); oliveira(-8.5, -2.6, 1.1); oliveira(-20, -1.8, 1.2); palmeira(-25, -3, 4.4);
  for (const [x, z, s] of [[-4.6, 2.6, 0.7], [3.6, 2.8, 0.6], [-13, -2.2, 0.8], [-22, 2.6, 0.7]]) arbusto(x, z, s);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), x, -r * 0.55, -40 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— O QUARTO (x = -200): parede de barro, janelinha, cama baixa com lençol, lamparina ———
const QX = -200;
let LAMP_Q;
{
  add(scene, new THREE.Mesh(box(14, 0.06, 10), toon('#ffffff', { map: chaoTx('#b89a70', 6) })), QX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(12, 4, 0.3), toon('#ffffff', { map: barro })), QX, 2, -1.6, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4, 6), toon('#ffffff', { map: barro })), QX + s * 4.5, 2, 1.2, 0.03);
  add(scene, new THREE.Mesh(box(12, 0.3, 8), toon('#8a6a48')), QX, 4.0, 0.5, 0);
  add(scene, new THREE.Mesh(box(0.9, 0.7, 0.05), new THREE.MeshBasicMaterial({ color: '#8ac4ee' })), QX + 1.9, 2.3, -1.44, 0.03);
  add(scene, new THREE.Mesh(box(0.06, 0.7, 0.08), toon('#5a3a22')), QX + 1.9, 2.3, -1.42, 0);
  // a cama: estrado de madeira, colchão e lençol; Lázaro deita com a cabeça à esquerda
  add(scene, new THREE.Mesh(box(2.4, 0.35, 1.0), toon('#8a5a30')), QX, 0.18, -0.6, 0.03);
  add(scene, new THREE.Mesh(box(2.3, 0.3, 0.95), toon('#efe4cc')), QX, 0.5, -0.6, 0.02);
  add(scene, new THREE.Mesh(esfera(0.4, 18, 12), toon('#9ab8e0')), QX - 0.5, 0.74, -0.98, 0.02).scale.set(1.1, 0.34, 0.6);   // o travesseiro
  add(scene, new THREE.Mesh(box(0.5, 0.06, 0.06), toon('#3a2a20')), QX + 1.6, 1.0, -1.42, 0);
  add(scene, new THREE.Mesh(box(0.5, 0.5, 0.4), toon('#7a5232')), QX + 1.65, 0.25, -1.1, 0.02);
  add(scene, new THREE.Mesh(esfera(0.12, 12, 8), toon('#c8683a')), QX + 1.65, 0.58, -1.1, 0.015).scale.set(1.4, 0.6, 1);
  LAMP_Q = new THREE.PointLight('#ffb860', 0, 6, 1.4); LAMP_Q.position.set(QX + 1.65, 1.0, -0.6); scene.add(LAMP_Q);
  for (const [dx, c] of [[-2.6, '#c8683a'], [-3.0, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), QX + dx, 0.28, -1.1, 0.02).scale.y = 1.3;
}
// o cobertor por cima das pernas (na frente do cartão deitado)
const COBERTOR = { visible: false };

// ——— O ACAMPAMENTO JUNTO AO RIO (x = 200): grama, rio azul atrás, oliveira, pedras para sentar ———
const JX = 200;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b8b878', 40) })), JX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(160, 0.08, 6), toon('#4a9ad8')), JX, 0.02, -7.5, 0);
  for (let i = 0; i < 20; i++) add(scene, new THREE.Mesh(box(0.8 + rnd(i) * 1.2, 0.02, 0.06), new THREE.MeshBasicMaterial({ color: '#cfeeff' })), JX - 14 + i * 1.5 + rnd(i * 3), 0.07, -6 - rnd(i * 7) * 3, 0);
  oliveira(JX - 1.9, -2.2, 1.3); oliveira(JX + 4.5, -3.6, 1.1); palmeira(JX + 7, -4.2, 4.2); palmeira(JX - 6.5, -4.6, 4.6);
  for (const [x, z, r] of [[-0.85, -0.2, 0.32], [0.55, -0.1, 0.3], [1.55, -0.4, 0.3]]) rocha(JX + x, z, r, Math.round(x * 3), 0.8);
  for (const [x, z, s] of [[-3.5, 1.5, 0.7], [3.2, 1.2, 0.6], [-5, -2, 0.8]]) arbusto(JX + x, z, s);
  for (let i = 0; i < 6; i++) { const x = -40 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#a8a870')), JX + x, -r * 0.55, -30 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— O TÚMULO (x = 400): paredão de pedra com a boca escura e a pedra redonda que rola ———
const CX = 400, CZ = -2.2, BW = 2.2, BH = 2.4, PR = 1.5;
const PEDRA = new THREE.Group(); scene.add(PEDRA);
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d2b480', 40) })), CX, 0, -20, 0);
  const rochaTx = textura('#b89a70', g => { for (let i = 0; i < 260; i++) { g.fillStyle = rnd(i) > .5 ? 'rgba(120,90,60,.25)' : 'rgba(230,210,170,.25)'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 26, 6 + rnd(i * 2) * 12, rnd(i * 9) * 3, 0, 7); g.fill(); } }, 1);
  const rm = toon('#ffffff', { map: rochaTx }), rm2 = toon('#c8ac80', { map: rochaTx });
  const lado = 5;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, BH, 1.2), rm), CX + s * (BW / 2 + lado / 2), BH / 2, CZ - 0.6, 0.05);
  add(scene, new THREE.Mesh(box(BW + 2 * lado, 4.4 - BH, 1.24), rm), CX, BH + (4.4 - BH) / 2, CZ - 0.58, 0.04);   // uma peça só por cima: sem emenda vertical
  for (const [x, y, z, r] of [[-4.2, 4.4, -1.6, 2.2], [-1.6, 4.8, -2.2, 2.0], [1.4, 4.9, -2.0, 2.3], [4.0, 4.2, -1.4, 2.0], [-6.4, 2.6, -1.0, 2.0], [6.6, 2.4, -1.2, 2.1], [0, 6.0, -4, 3.0], [-3, 6.2, -5, 3.0], [3.4, 5.8, -5, 3.0]])
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), rm2), CX + x, y, CZ + z, 0.05).scale.set(1, 0.7, 0.7);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, BH, 3), toon('#4a3424')), CX + s * (BW / 2 + 0.1), BH / 2, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.2, 3), toon('#3a281c')), CX, BH + 0.1, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(BW + 0.4, BH + 0.4), new THREE.MeshBasicMaterial({ color: '#1e140e' })), CX, BH / 2, CZ - 4.0, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.04, 3), toon('#7a5a3a')), CX, 0.06, CZ - 2.6, 0);
  const pt = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#a89a88'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(60,50,45,.6)'; g.lineWidth = 9;
    g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 40, 0, 7); g.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.beginPath(); g.moveTo(128 + Math.cos(a) * 44, 128 + Math.sin(a) * 44); g.lineTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.stroke(); }
    return tex(c); })();
  const disco = new THREE.CylinderGeometry(PR, PR, 0.5, 40); disco.rotateX(Math.PI / 2);
  add(PEDRA, new THREE.Mesh(disco, [toon('#9a8c7a'), toon('#ffffff', { map: pt }), toon('#ffffff', { map: pt })]), 0, 0, 0, 0.05);
  // canaleta de pedra onde a pedra rola
  add(scene, new THREE.Mesh(box(8, 0.12, 0.7), toon('#a89478')), CX + 1.5, 0.06, CZ + 0.3, 0.02);
  for (const [x, z] of [[-8, 1], [8.5, 0.5], [-11, -1]]) palmeira(CX + x, CZ + z, 4.4);
  for (const [x, z] of [[-3.6, 0.4], [4.8, 0.8], [-5.5, 1.4], [6.2, 1.6]]) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), toon('#6a9a44')), CX + x, 0.3, CZ + z, 0.03).scale.y = 0.7;
  // flores do luto junto ao túmulo
  for (let i = 0; i < 7; i++) { const x = CX - 1.6 + (i % 2 ? 0.12 : 0) - i * 0.12, z = CZ + 0.7 + (i % 3) * 0.12; add(scene, new THREE.Mesh(cil(0.012, 0.012, 0.3, 4), toon('#4a7a3a')), x, 0.15, z, 0); add(scene, new THREE.Mesh(esfera(0.06, 8, 6), toon(['#f2f0f6', '#e8d040', '#d88aa8'][i % 3])), x, 0.32, z, 0.01); }
  for (let i = 0; i < 8; i++) { const x = -40 + i * 12, r = 10 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c'][i % 2])), CX + x, -r * 0.55, -36 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}
const PEDRA_FECHA = CX, PEDRA_ABRE = CX + BW / 2 + PR + 0.05;
function pedra(x) { PEDRA.position.set(x, PR, CZ + 0.3); PEDRA.rotation.set(0, 0, -(x - PEDRA_ABRE) / PR); }

const GLOWS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// luz de Deus saindo da boca do túmulo: um disco claro lá dentro
const LUZ_TUMULO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(BW + 0.4, BH + 0.4), new THREE.MeshBasicMaterial({ color: '#ffe6a8', transparent: true, opacity: 0, fog: false })), CX, BH / 2, CZ - 3.95, 0);

// ——— personagens ———
const ELENCO = {
  lazaro: { pele: '#d9a87e', manto: '#4f8a6a', barra: '#e6d3b0', faixa: '#c8a040', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  lazaroF: { pele: '#d9a87e', manto: '#f4efe2', capuz: '#f6f1e4', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },   // enfaixado, pano branco na cabeça, rosto livre
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  marta: { pele: '#e2b48c', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8b040', cilios: true },
  maria: { pele: '#d9a87e', manto: '#3a6ab0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#f2e6c8', cilios: true },
  mens: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto' },                     // o mensageiro (jovem, sem barba)
  disc1: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  disc2: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  luto1: { pele: '#c99a72', manto: '#5a5060', faixa: '#3a3240', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#4a4252' },
  luto2: { pele: '#e2b48c', manto: '#4a4a62', barra: '#8a8aa0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#3a3a52', cilios: true },
  luto3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
};
const HD = { lazaro: 2, lazaroF: 2, jesus: 2, marta: 1.7, maria: 1.7 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, roll = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.roll = roll;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const RUN = { armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4 };
const PRESO = { armL: 0.1, bendL: 0.05, armR: 0.1, bendR: 0.05 };   // braços enfaixados junto ao corpo
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };       // mãos perto do rosto (chorando)
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v, dy); };

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  tarde: { top: '#5a64b8', hor: '#f6a878', hs: '#ffd8b4', hg: '#6a4a48', hi: 2.1, kc: '#ffb070', ki: 1.8, luz: '#ffe8d4', fog: '#e8b898' },
  casa: { top: '#3a2818', hor: '#6a4a30', hs: '#fff2e2', hg: '#8a7a68', hi: 2.3, kc: '#fff0dc', ki: 1.6, luz: '#fbf0e2', fog: '#6a4a30' },
  luto: { top: '#6a88b8', hor: '#e6dccc', hs: '#f4eee6', hg: '#7a7060', hi: 2.2, kc: '#f4ead8', ki: 1.8, luz: '#fbf4ea', fog: '#e0d8c8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}
function rota(t, K) {
  if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], anda: false };
  for (let i = 0; i < K.length - 1; i++) { const [a, x0, z0] = K[i], [b, x1, z1] = K[i + 1]; if (t < b) { const k = (t - a) / (b - a), kk = sm(k); const anda = Math.hypot(x1 - x0, z1 - z0) > 0.05; return { x: lerp(x0, x1, anda ? lerp(k, kk, 0.35) : kk), z: lerp(z0, z1, anda ? lerp(k, kk, 0.35) : kk), anda }; } }
  const e = K[K.length - 1]; return { x: e[1], z: e[2], anda: false };
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0; LAMP_Q.intensity = 0; COBERTOR.visible = false; LUZ_TUMULO.material.opacity = 0;
  pedra(PEDRA_FECHA);
  const quarto = t >= 5.62 && t < 6.87, rio = t >= 8.55 && t < 11.0, tumulo = (t >= 13.07 && t < 16.37) || t >= 31.54;
  const L = quarto ? ambiente(AMB.casa) : rio ? ambiente(AMB.dia, AMB.tarde, ease(t, 9.86, 10.9)) : tumulo || (t >= 16.37 && t < 31.54) ? ambiente(AMB.luto) : ambiente(AMB.dia);
  // momentos-chave sem piscada
  const chave = (t >= 1.6 && t < 2.6) || (t >= 21.97 && t < 31.54) || (t >= 35.75 && t < 46.68);
  const B = s => !chave && blinkAt(t, s);

  if (t < 3.29) {
    // ——— 1 · "bom, segura essa… Lázaro": a aldeia de Betânia; a câmera chega em Lázaro na porta de casa, acenando ———
    camMove(t, 0, 1.9, [0.4, 3.2, 12], [0.4, 1.5, 4.4], [0.4, 1.8, -6], [0.4, 1.2, 0], 44);
    const ac = t >= 1.7;
    pessoa('lazaro', 0.4, 0.2, { e: ac ? 'happy' : 'neutral', blink: B(1), look: 0, ...SOLTO, ...(ac ? { armR: 2.55 + Math.sin(t * 9) * 0.22, bendR: -0.35 } : {}) }, L);
  } else if (t < 5.62) {
    // ——— 2 · "que era super próximo de Jesus": os dois lado a lado, Jesus com a mão no ombro dele, rindo juntos ———
    camAt([0.0, 1.45, 5.0], [0.0, 1.15, 0], 40);
    const xj = -0.46, xl = 0.5;
    cards.jesus.m.position.set(xj, 0, 0.25); cards.lazaro.m.position.set(xl, 0, 0.15); cam.updateMatrixWorld();
    const ri = t >= 4.4;
    pessoa('lazaro', xl, 0.15, { e: ri ? 'ri' : 'happy', blink: B(1), look: -0.8, ...SOLTO, armL: 0.5, bendL: -0.9 }, L);
    pessoa('jesus', xj, 0.25, { e: talk(t, 3.4, 4.4) ? 'talk' : 'happy', blink: B(2), look: 0.8, armL: 0.3, bendL: -0.3, ...maoAte('jesus', 1, doCartao('lazaro', 225, 445)) }, L);
  } else if (t < 6.87) {
    // ——— 3 · "ficou doente": na cama, cansado e suado; Marta ajoelhada põe a mão na testa dele; Maria ao lado, preocupada ———
    LAMP_Q.intensity = 1.2; glow(QX + 1.65, 0.75, -1.05, 0.5, 0.3);
    camAt([QX - 0.1, 1.55, 4.6], [QX - 0.1, 0.95, -0.6], 44);
    pessoa('lazaro', QX + 0.95, -0.5, { e: 'sleep', blink: false, look: 0, semSombra: true, ...SOLTO, suor: true, cobertor: '#f4ead8' }, L, 0.93, Math.PI / 2);
    const testa = V3(QX - 0.55, 1.1, -0.5);
    cards.marta.m.position.set(QX - 0.2, 0, -1.25); cam.updateMatrixWorld();
    pessoa('marta', QX - 0.2, -1.25, { e: 'sad', blink: B(3), look: -0.6, armR: 0.3, bendR: -0.3, ...maoAte('marta', -1, testa), lean: -4 }, L);
    pessoa('maria', QX + 0.75, -1.3, { e: 'sad', blink: B(4), look: -0.7, ...MAOS }, L);
  } else if (t < 8.55) {
    // ——— 4 · "a galera avisou correndo": Marta na porta aponta a estrada; o mensageiro sai correndo, atravessando o quadro ———
    const xm = lerp(-0.5, -2.5, (t - 6.87) / 1.68);
    camAt([-0.9, 1.5, 6.6], [-0.9, 1.1, 0], 44);
    pessoa('marta', 0.35, -0.2, { e: 'medo', blink: B(3), look: -0.9, armR: 0.3, bendR: -0.3, armL: 1.7, bendL: -0.05 }, L);
    pessoa('mens', xm, 0.6, { e: 'focus', blink: B(5), look: -1, ...RUN, walk: t * 15, bob: -Math.abs(Math.sin(t * 15)) * 0.03, lean: -9 }, L);
  } else if (t < 11.0) {
    // ——— 5 · "e mesmo assim Jesus demorou pra chegar": junto ao rio, o mensageiro dá o recado; Jesus fica, sereno; o sol vai baixando ———
    camAt([JX + 0.15, 1.45, 6.4], [JX + 0.15, 0.95, -0.2], 44);
    pessoa('jesus', JX - 0.85, -0.25, { e: t < 9.4 ? 'neutral' : 'sereno', blink: B(2), look: 0.7, sentado: true, ...MAOS }, L, 0);
    pessoa('disc1', JX + 0.55, -0.15, { e: t >= 9.9 ? 'confuso' : 'neutral', blink: B(6), look: t >= 9.9 ? -0.8 : 0.6, sentado: true, ...MAOS }, L, 0);
    const fala = talk(t, 8.6, 9.5);
    pessoa('mens', JX + 1.15, 0.3, { e: fala ? 'talk' : t >= 9.86 ? 'medo' : 'focus', blink: B(5), look: -1, suor: true, ...(fala || t >= 9.86 ? { ...PEITO_E, armR: 1.0, bendR: -0.3 } : SOLTO) }, L);
  } else if (t < 13.07) {
    // ——— 6 · "quando ele finalmente apareceu": Jesus e dois discípulos chegam a Betânia pela estrada ———
    const xj = lerp(-9.2, -6.6, (t - 11.0) / 2.07);
    camAt([xj - 0.7, 1.5, 7.6], [xj - 0.7, 1.1, 0.4], 44);
    pessoa('jesus', xj, 1.0, { e: 'sad', blink: B(2), look: 0.8, ...SOLTO, ...passo(t, 7) }, L);
    pessoa('disc1', xj - 0.95, 0.2, { e: 'neutral', blink: B(6), look: 0.8, ...SOLTO, ...passo(t, 7, 1.3) }, L);
    pessoa('disc2', xj - 1.75, -0.2, { e: 'neutral', blink: B(7), look: 0.8, ...SOLTO, ...passo(t, 7, 2.4) }, L);
  } else if (t < 16.37) {
    // ——— 7 · "já tinham enterrado Lázaro fazia quatro dias": o túmulo fechado com a pedra; flores; o povo de luto ———
    camMove(t, 13.07, 16.37, [CX - 0.6, 2.6, CZ + 11.5], [CX - 0.9, 1.7, CZ + 7.4], [CX - 0.3, 1.5, CZ], [CX - 0.9, 1.1, CZ + 1.8], 46);
    pessoa('luto1', CX - 1.65, CZ + 1.7, { e: 'sad', blink: B(8), look: 0.6, ...MAOS, aceno: 14 }, L);
    pessoa('luto2', CX - 0.95, CZ + 2.4, { e: 'sad', blink: false, look: 0.3, ...ROSTO, lagrima: 1 }, L);
    pessoa('luto3', CX - 0.2, CZ + 2.0, { e: 'sad', blink: B(9), look: -0.4, ...MAOS, aceno: 14 }, L);
  } else if (t < 18.85) {
    // ——— 8 · "e Marta e Maria tavam tipo assim, arrasadas": as duas na porta de casa, chorando, abraçadas pelo ombro ———
    camMove(t, 16.37, 18.85, [0.1, 1.45, 4.6], [0.1, 1.42, 4.2], [0.1, 1.2, -0.5], [0.1, 1.2, -0.5], 40);
    cards.marta.m.position.set(-0.45, 0, -0.45); cards.maria.m.position.set(0.6, 0, -0.55); cam.updateMatrixWorld();
    pessoa('maria', 0.6, -0.55, { e: 'sad', blink: B(4), look: -0.3, ...ROSTO, lagrima: 1, aceno: 10 }, L);
    pessoa('marta', -0.45, -0.45, { e: 'sad', blink: B(3), look: 0.4, armL: 0.3, bendL: -0.3, ...maoAte('marta', 1, doCartao('maria', 225, 450)), lagrima: ease(t, 16.5, 17.0) }, L);
  } else if (t < 21.97) {
    // ——— 9 · "arrasadas e meio sem acreditar": Jesus chega; Maria se ajoelha aos pés dele, chorando; Marta balança a cabeça ———
    camAt([-5.95, 1.45, 5.6], [-5.95, 1.05, 0.2], 42);
    const xj = -6.65;
    pessoa('jesus', xj, 0.3, { e: 'sad', blink: B(2), look: 0.9, armL: 0.3, bendL: -0.3, ...(t >= 19.6 ? ik(1, 470, 640) : SOLTO) }, L);
    const aj = t >= 19.2;
    pessoa('maria', xj + 0.9, 0.55, aj ? { e: 'sad', blink: B(4), look: -1, ajoelhado: true, ...ROSTO, lagrima: 1 }
      : { e: 'sad', blink: B(4), look: -1, ...ROSTO, lagrima: 1, ...passo(t, 7) }, L);
    const nega = t >= 20.25 && t < 21.3 ? Math.sin((t - 20.25) * 14) * 16 : 0;
    pessoa('marta', xj + 1.65, -0.1, { e: 'sad', blink: B(3), look: -0.8, ...PEITO, ...PEITO_E, nega, lagrima: 1 }, L);
  } else if (t < 23.88) {
    // ——— 10 · "aí vem a parte que me pega": a câmera chega devagar no rosto de Jesus ———
    camMove(t, 21.97, 23.88, [-6.65, 1.45, 3.3], [-6.65, 1.45, 2.4], [-6.65, 1.35, 0.3], [-6.65, 1.38, 0.3], 40);
    pessoa('jesus', -6.65, 0.3, { e: 'sad', blink: false, look: 0.5, ...SOLTO }, L);
  } else if (t < 26.78) {
    // ——— 11 · "Jesus vê todo mundo chorando": o que ele vê — as irmãs e o povo, todos chorando ———
    camAt([-5.4, 1.5, 4.9], [-5.4, 1.15, -0.6], 42);
    pessoa('marta', -5.9, -0.2, { e: 'sad', blink: B(3), look: -0.1, ...ROSTO, lagrima: 1 }, L);
    pessoa('maria', -4.9, -0.15, { e: 'sad', blink: B(4), look: 0.1, ...ROSTO, lagrima: 1 }, L);
    pessoa('luto2', -6.3, -1.4, { e: 'sad', blink: B(8), look: 0.2, ...MAOS, lagrima: 1 }, L);
    pessoa('luto1', -5.4, -1.6, { e: 'sad', blink: B(9), look: 0, ...ROSTO, lagrima: 1, aceno: 10 }, L);
    pessoa('luto3', -4.5, -1.4, { e: 'sad', blink: B(10), look: -0.2, ...MAOS, lagrima: 1 }, L);
  } else if (t < 31.54) {
    // ——— 12 · "e ele também desaba, chora de verdade, sem pose nenhuma": close de Jesus chorando (sem piscada) ———
    camMove(t, 26.78, 31.54, [-6.65, 1.45, 2.45], [-6.65, 1.45, 2.15], [-6.65, 1.36, 0.3], [-6.65, 1.36, 0.3], 40);
    const sol = t >= 28.4 ? Math.sin((t - 28.4) * 5) * 1.2 : 0;
    pessoa('jesus', -6.65, 0.3, { e: 'sad', blink: false, look: 0, ...SOLTO, choro: ease(t, 27.3, 28.4), choroFase: t * 0.7, aceno: 8 * ease(t, 27.3, 28.0), lean: sol }, L);
  } else if (t < 33.43) {
    // ——— 13 · "depois ele vai até o túmulo": Jesus caminha até a gruta, as irmãs e o povo atrás ———
    const xj = lerp(CX - 4.2, CX - 2.1, ease(t, 31.4, 33.3));
    camAt([xj + 0.05, 1.8, CZ + 9.6], [xj + 0.15, 1.2, CZ + 1.2], 46);
    const anda = t < 33.2;
    pessoa('jesus', xj, CZ + 2.6, { e: 'sad', blink: B(2), look: 0.8, ...SOLTO, ...(anda ? passo(t, 7) : {}) }, L);
    pessoa('marta', xj - 0.75, CZ + 1.9, { e: 'sad', blink: B(3), look: 0.8, ...MAOS, ...(anda ? passo(t, 7, 1) : {}) }, L);
    pessoa('maria', xj - 1.15, CZ + 1.3, { e: 'sad', blink: B(4), look: 0.8, ...MAOS, ...(anda ? passo(t, 7, 2) : {}) }, L);
    pessoa('luto1', CX + 0.5, CZ + 1.4, { e: 'sad', blink: B(8), look: -0.8, ...MAOS }, L);
    pessoa('luto3', CX + 1.5, CZ + 1.7, { e: 'sad', blink: B(9), look: -0.8, ...MAOS }, L);
  } else if (t < 35.75) {
    // ——— 14 · "manda tirarem a pedra": Jesus aponta; plano aberto: dois homens empurram pela esquerda e a pedra rola de lado, abrindo a boca da gruta ———
    const k = ease(t, 34.4, 35.6), px = lerp(PEDRA_FECHA, PEDRA_ABRE, k);
    pedra(px);
    if (t < 34.3) {
      camAt([CX - 1.75, 1.6, CZ + 7.4], [CX - 1.4, 1.25, CZ + 1.4], 44);
      pessoa('jesus', CX - 2.0, CZ + 2.6, { e: 'talk', blink: false, look: 0.9, armL: 0.3, bendL: -0.3, armR: 1.65, bendR: -0.1 }, L);
    } else {
      camAt([CX + 1.35, 2.2, CZ + 15.8], [CX + 1.35, 1.6, CZ + 0.3], 46);
      for (const [k2, dz, dx] of [['luto1', 0.6, 0], ['luto3', 1.0, -0.5]]) {
        const x = px - 0.7 + dx * 1.1, z = CZ + dz + 0.3;
        cards[k2].m.position.set(x, 0, z); cam.updateMatrixWorld();
        const alvo = V3(x + 0.42, 1.15, CZ + 0.6);
        pessoa(k2, x, z, { e: 'focus', blink: false, look: 0.8, ...maoAte(k2, 1, alvo), ...maoAte(k2, -1, alvo.clone().add(V3(0.05, -0.3, 0))), lean: 10, ...(k > 0.02 && k < 0.98 ? passo(t, 6) : {}) }, L);
      }
    }
  } else if (t < 38.06) {
    // ——— 15 · "ele grita pra Lázaro sair": Jesus, com o braço estendido para a boca aberta da gruta, chama alto ———
    camAt([CX - 1.8, 1.55, CZ + 7.0], [CX - 1.75, 1.35, CZ + 2.6], 42);
    pedra(PEDRA_ABRE);
    const chama = t >= 36.0;
    const fala = talk(t, 36.0, 37.6) || (t >= 36.0 && t < 37.6);
    pessoa('jesus', CX - 2.05, CZ + 2.6, chama ? { e: fala ? 'chama' : 'focus', blink: false, look: 1, armL: 0.3, bendL: -0.3, armR: 1.75, bendR: -0.05, lean: -3 }
      : { e: 'sereno', blink: false, look: 0, cima: 1, ...ABRE, armL: 0.7, armR: 0.7 }, L);
    LUZ_TUMULO.material.opacity = 0.0;
  } else if (t < 39.41) {
    // ——— 16 · "e não, para": as irmãs prendem a respiração, olhando a gruta ———
    camAt([CX - 2.75, 1.45, CZ + 7.0], [CX - 2.75, 1.2, CZ + 2.1], 40);
    pedra(PEDRA_ABRE);
    pessoa('marta', CX - 3.25, CZ + 2.2, { e: 'surprised', blink: false, look: 1, ...PEITO, ...PEITO_E }, L);
    pessoa('maria', CX - 2.25, CZ + 2.05, { e: 'medo', blink: false, look: 1, ...ROSTO }, L);
  } else if (t < 43.16) {
    // ——— 17 · "Lázaro sai mesmo, ainda todo enrolado nas faixas": a gruta acesa por dentro com luz quente; ele vem andando, claro e sorrindo ———
    pedra(PEDRA_ABRE);
    LUZ_TUMULO.material.opacity = 0.85;
    const k = ease(t, 39.6, 42.2), z = lerp(CZ - 1.3, CZ + 1.4, k), anda = t >= 39.6 && t < 42.2;
    camMove(t, 39.41, 43.16, [CX, 1.5, CZ + 4.6], [CX, 1.45, CZ + 4.9], [CX, 1.25, CZ - 0.6], [CX, 1.25, CZ + 1.3], 42);
    glow(CX, 1.4, CZ - 3.2, 3.4, 0.55);
    pessoa('lazaroF', CX, z, { e: 'happy', blink: false, look: 0, faixas: 1, ...PRESO, brilho: 0.5, ...(anda ? { walk: t * 6, bob: -Math.abs(Math.sin(t * 6)) * 0.01 } : {}) }, L);
  } else if (t < 46.68) {
    // ——— 18 · "como se tivesse voltando de um lugar que ninguém explica": Lázaro olha as próprias faixas, depois para a luz, maravilhado ———
    pedra(PEDRA_ABRE);
    LUZ_TUMULO.material.opacity = 0.55;
    camMove(t, 43.16, 46.68, [CX, 1.45, CZ + 3.9], [CX, 1.45, CZ + 3.55], [CX, 1.3, CZ + 1.4], [CX, 1.32, CZ + 1.4], 40);
    const olha = t < 44.6;
    pessoa('lazaroF', CX, CZ + 1.4, { e: olha ? 'surprised' : 'happy', blink: false, look: olha ? 0.5 : 0, cima: olha ? 0 : 0.6, faixas: 1, ...(olha ? { armL: 0.1, bendL: 0.05, armR: 0.7, bendR: -1.5 } : { armL: 0.45, bendL: -0.2, armR: 0.45, bendR: -0.2 }), brilho: 0.6 }, L);
  } else if (t < 49.42) {
    // ——— 19 · "e fica aquele silêncio pesado no ar": todos parados, de boca aberta, olhando Lázaro; Jesus sereno ———
    pedra(PEDRA_ABRE);
    LUZ_TUMULO.material.opacity = 0.45;
    camAt([CX - 1.0, 1.6, CZ + 10.4], [CX - 1.0, 1.15, CZ + 1.8], 42);
    pessoa('lazaroF', CX - 0.3, CZ + 1.4, { e: 'happy', blink: false, look: -0.6, faixas: 1, ...PRESO }, L);
    pessoa('jesus', CX + 0.55, CZ + 1.2, { e: 'sereno', blink: false, look: -0.6, ...SOLTO }, L);
    pessoa('marta', CX - 1.25, CZ + 2.9, { e: 'surprised', blink: false, look: 0.9, ...PEITO, ...PEITO_E }, L);
    pessoa('maria', CX - 1.95, CZ + 2.6, { e: 'surprised', blink: false, look: 1, ...ROSTO }, L);
    pessoa('luto2', CX - 2.5, CZ - 0.3, { e: 'surprised', blink: false, look: 1, ...ROSTO }, L);
  } else {
    // ——— 20 · "a vida é bem mais misteriosa…": as irmãs correm e abraçam Lázaro; Jesus olha, sereno ———
    pedra(PEDRA_ABRE);
    LUZ_TUMULO.material.opacity = 0.45;
    const xl = CX - 0.3, zl = CZ + 1.4, cx = xl - 0.31;
    if (t < 50.6) camMove(t, 49.42, 50.6, [cx, 1.5, zl + 7.0], [cx, 1.45, zl + 6.2], [cx, 1.15, zl], [cx, 1.15, zl], 40);
    else if (t < 52.8) camAt([cx, 1.45, zl + 6.2], [cx, 1.15, zl], 40);
    else camMove(t, 52.8, 54.96, [cx, 1.45, zl + 6.2], [cx, 1.5, zl + 6.9], [cx, 1.15, zl], [cx, 1.12, zl], 40);
    const corre = ease(t, 49.42, 50.3), junto = t >= 50.3;
    const xm = lerp(xl - 0.75, xl - 0.58, corre), xa = lerp(xl + 0.75, xl + 0.58, corre);
    cards.lazaroF.m.position.set(xl, 0, zl); cards.marta.m.position.set(xm, 0, zl + 0.12); cards.maria.m.position.set(xa, 0, zl + 0.12); cam.updateMatrixWorld();
    pessoa('lazaroF', xl, zl, { e: junto ? 'sereno' : 'happy', blink: false, look: 0, faixas: 1, ...PRESO, lagrima: junto ? ease(t, 50.6, 51.2) : 0 }, L);
    const mm = junto ? { ...maoAte('marta', 1, doCartao('lazaroF', 300, 490)), ...maoAte('marta', -1, doCartao('lazaroF', 190, 610)) } : { ...RUN, walk: t * 12, bob: -Math.abs(Math.sin(t * 12)) * 0.02 };
    pessoa('marta', xm, zl + 0.12, { e: 'happy', blink: false, look: 0.8, ...mm, lagrima: 1 }, L);
    const ma = junto ? { ...maoAte('maria', -1, doCartao('lazaroF', 300, 530)), ...maoAte('maria', 1, doCartao('lazaroF', 410, 610)) } : { ...RUN, walk: t * 12 + 1, bob: -Math.abs(Math.sin(t * 12 + 1)) * 0.02 };
    pessoa('maria', xa, zl + 0.12, { e: 'happy', blink: false, look: -0.8, ...ma, lagrima: 1 }, L);
    pessoa('jesus', xl - 1.2, zl - 0.3, { e: 'sereno', blink: false, look: 0.7, ...MAOS }, L);   // ao lado do grupo, inteiro
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
