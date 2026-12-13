// 025 · A conversão de Paulo — estilo Cartoon 3D. Sem texto, letras ou números. Jesus na estrada só como LUZ; a voz = ondas suaves de luz.
// Para todas as idades: a perseguição é leve (Saulo aponta com as cartas seladas; os cristãos se escondem), sem violência.
// SEM pisca-pisca: a luz do céu cresce em ~1,1 s e diminui devagar; os três dias são um ciclo suave de luz (1,65 s).
// Linha do tempo = narração (025_conversao-paulo.mp3); cada evento cai no segundo da palavra dele.
// Lugares: Jerusalém (x = 0), a estrada de Damasco (x = 200), a casa em Damasco (x = -200), a praça da sinagoga em Damasco (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 55.84;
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
scene.fog = new THREE.Fog('#f0dcc0', 70, 300);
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
const NUVENS = [];
for (let i = 0; i < 12; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 3 | 0) - 1.5) * 50 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a8a4a', '#6a7a40', '#8a9a5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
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
function portaArco(x, y, z, s = 1) {
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(s, s, 1), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), x, y, z, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8 * s, 0.9 * s, 1), new THREE.MeshBasicMaterial({ color: '#4a2e1a' })), x, y, z + 0.01, 0);
}

// ——— JERUSALÉM (x = 0): a rua, casas de pedra clara; a quina de uma casa à esquerda (onde os cristãos se escondem) ———
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#dcc49a', 40) })), 0, 0, -20, 0);
  const rua = new THREE.Mesh(box(40, 0.07, 3.2), toon('#ffffff', { map: chaoTx('#e8d4ac', 14) })); rua.position.set(0, 0.012, 0.4); scene.add(rua);
  // a casa da esquina (frente em z = 1,0; quina em x = -2,5)
  add(scene, new THREE.Mesh(box(3.9, 3.2, 4), toon('#ffffff', { map: barro })), -4.45, 1.6, -1.0, 0.05);
  add(scene, new THREE.Mesh(box(4.2, 0.25, 4.3), toon('#a8784a')), -4.45, 3.3, -1.0, 0.03);
  add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), -4.2, 2.0, 1.02, 0.02);
  // a casa do fundo, com porta em arco, e o arco da rua
  add(scene, new THREE.Mesh(box(6, 3.6, 3), toon('#ffffff', { map: barro })), 1.2, 1.8, -4.2, 0.05);
  add(scene, new THREE.Mesh(box(6.3, 0.25, 3.3), toon('#a8784a')), 1.2, 3.7, -4.2, 0.03);
  portaArco(0.6, 0.01, -2.68);
  add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), 2.8, 2.2, -2.68, 0.02);
  for (const [x, z, w, h, c] of [[6.8, -4.8, 3.6, 3.0, '#e6dcc4'], [10.5, -5.5, 3.2, 2.6, '#efe4cc'], [-9.5, -4.5, 3.4, 2.8, '#f2e8d4'], [-13, -6, 3, 2.4, '#e6dcc4'], [14, -6.5, 3.2, 3.0, '#efe4cc']]) casa(x, z, w, h, w, c);
  palmeira(4.6, -2.6, 3.8); oliveira(-1.3, -3.6, 1.0); palmeira(-7.4, -2.8, 4.2);
  for (const [x, z, s] of [[3.6, 2.2, 0.6], [-1.8, 2.6, 0.5], [6, 1.6, 0.7]]) arbusto(x, z, s);
  for (const [dx, c] of [[2.2, '#c8683a'], [2.6, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), dx, 0.3, -2.3, 0.02).scale.y = 1.25;
  // o templo e a muralha de Jerusalém lá no alto, ao fundo
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(4.2, 2.4, 0.8), toon('#e0c89c')), -16 + i * 4, 4.2, -38, 0.05);
  for (const dx of [-17, -6, 6, 17]) add(scene, new THREE.Mesh(box(1.8, 3.6, 1.8), toon('#d8bc8c')), dx, 4.8, -38.5, 0.05);
  add(scene, new THREE.Mesh(box(7, 4.6, 4), toon('#f4eee0')), 2, 6.3, -44, 0.06);
  add(scene, new THREE.Mesh(box(7.4, 0.7, 4.4), toon('#f2c230', { emissive: new THREE.Color('#5a4010'), emissiveIntensity: 0.3 })), 2, 8.9, -44, 0.05);
  add(scene, new THREE.Mesh(esfera(22, 28, 14), toon('#c8aa78')), 0, -14, -46, 0.08).scale.set(1.8, 0.9, 1);
}

// ——— A ESTRADA DE DAMASCO (x = 200): deserto, a estrada vai para a direita (+x); Damasco murada ao fundo, à direita ———
const EX = 200, XS = 201.5;   // XS: onde a luz alcança Saulo
const CIDX = 212, CIDZ = -50;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 160), toon('#ffffff', { map: chaoTx('#d8b984', 50) })), EX, 0, -20, 0);
  const rua = new THREE.Mesh(box(60, 0.07, 2.4), toon('#ffffff', { map: chaoTx('#ead2a2', 18) })); rua.position.set(EX, 0.012, 0.2); scene.add(rua);
  const rua2 = new THREE.Mesh(box(2.2, 0.07, 46), toon('#ffffff', { map: chaoTx('#ead2a2', 14) })); rua2.position.set(CIDX, 0.013, CIDZ / 2 + 0.6); scene.add(rua2);
  for (const [x, z, r] of [[-6, -3.2, 0.7], [-2.6, -4.2, 0.5], [3.8, -3.4, 0.6], [7.5, -4.6, 0.9], [-9, 2.6, 0.5], [5.5, 2.6, 0.4], [10.5, 2.4, 0.5], [-4.5, 3.4, 0.4], [14, -3, 0.7], [-13, -3.6, 0.8]]) rocha(EX + x, z, r, Math.round(x * 3));
  for (const [x, z, s] of [[-4.2, -2.6, 0.8], [1.2, -3.6, 0.7], [6.2, -2.4, 0.8], [-8, -2.2, 0.7], [11, -2.6, 0.8], [2.8, 2.4, 0.6], [-1.2, 2.8, 0.5]]) arbusto(EX + x, z, s);
  palmeira(EX + 9.5, -6.5, 4.0);
  // morros secos
  for (let i = 0; i < 12; i++) { const x = -60 + i * 10, z = -22 - rnd(i * 5) * 8, r = 7 + rnd(i) * 5; if (Math.abs(EX + x - CIDX) < 14) continue; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), EX + x, -r * 0.55, z, 0).scale.set(1.3, 0.8, 1); }
  for (const [x, z, r] of [[-60, -110, 34], [0, -120, 38], [60, -115, 34]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#c8b498')), EX + x, -r * 0.6, z, 0.0).scale.set(1.8, 1, 1);
  // DAMASCO: muralha com torres e portão; casas, cúpulas e palmeiras aparecendo por cima
  const mur = toon('#ead6ae');
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(14, 5, 2), mur), CIDX + s * 9, 2.5, CIDZ, 0.06);
  add(scene, new THREE.Mesh(box(4, 1.8, 2), mur), CIDX, 4.1, CIDZ, 0.05);
  for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(box(0.9, 0.7, 2.05), mur), CIDX - 15.5 + i * 2.38, 5.3, CIDZ, 0.04);
  for (const dx of [-16, -2.6, 2.6, 16]) { add(scene, new THREE.Mesh(box(2.6, 7, 2.6), toon('#e2caa0')), CIDX + dx, 3.5, CIDZ + 0.4, 0.06); add(scene, new THREE.Mesh(box(2.9, 0.5, 2.9), toon('#c8a070')), CIDX + dx, 7.2, CIDZ + 0.4, 0.04); }
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(1.6, 1.45, 1), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), CIDX, 0.01, CIDZ + 1.02, 0);
  for (let i = 0; i < 10; i++) { const x = CIDX - 14 + rnd(i * 3) * 28, z = CIDZ - 4 - rnd(i * 7) * 8, w = 2.4 + rnd(i) * 2, h = 5.5 + rnd(i * 5) * 3; casa(x, z, w, h, w, ['#f2e8d4', '#efe4cc', '#e6dcc4'][i % 3]); }
  for (const [dx, dz, r] of [[-6, -8, 2.4], [5, -7, 2.0], [0, -12, 3.0]]) { add(scene, new THREE.Mesh(box(r * 1.9, 7, r * 1.9), toon('#f4eee0')), CIDX + dx, 3.5, CIDZ + dz, 0.05); add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#5aa0c8')), CIDX + dx, 7, CIDZ + dz, 0.05).scale.y = 0.9; }
  for (const dx of [-11, 8, 13]) palmeira(CIDX + dx, CIDZ - 3, 7);
}

// ——— A CASA EM DAMASCO (x = -200): quarto de barro, janelinha, porta em arco à esquerda, esteira, lamparina ———
const QX = -200;
let LAMP_Q, JANELA, ASTRO_SOL, ASTRO_LUA;
{
  add(scene, new THREE.Mesh(box(14, 0.06, 10), toon('#ffffff', { map: chaoTx('#b89a70', 6) })), QX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(12, 4, 0.3), toon('#ffffff', { map: barro })), QX, 2, -1.6, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4, 6.6), toon('#ffffff', { map: barro })), QX + s * 4.5, 2, 1.5, 0.03);
  add(scene, new THREE.Mesh(box(12, 0.3, 8), toon('#8a6a48')), QX, 4.0, 0.5, 0);
  JANELA = add(scene, new THREE.Mesh(box(1.3, 0.8, 0.05), new THREE.MeshBasicMaterial({ color: '#8ac4ee' })), QX + 0.45, 2.15, -1.44, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.45, 0.1, 0.12), toon('#5a3a22')), QX + 0.45, 2.15 + s * 0.45, -1.4, 0.015);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.1, 1.0, 0.12), toon('#5a3a22')), QX + 0.45 + s * 0.7, 2.15, -1.4, 0.015);
  portaArco(QX - 1.15, 0.01, -1.43, 1.05);
  // o banco baixo onde Saulo fica sentado
  add(scene, new THREE.Mesh(box(1.5, 0.12, 0.5), toon('#8a5a30')), QX + 0.45, 0.5, -0.75, 0.025);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 0.45, 0.42), toon('#6a4224')), QX + 0.45 + s * 0.6, 0.22, -0.75, 0.02);
  // a esteira de Saulo
  add(scene, new THREE.Mesh(box(1.6, 0.05, 1.0), toon('#c8a060')), QX + 0.45, 0.03, -0.4, 0.015);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(1.6, 0.012, 0.03), toon('#9a7440')), QX + 0.45, 0.06, -0.8 + i * 0.2, 0);
  add(scene, new THREE.Mesh(box(0.5, 0.5, 0.4), toon('#7a5232')), QX + 1.75, 0.25, -1.1, 0.02);
  add(scene, new THREE.Mesh(esfera(0.12, 12, 8), toon('#c8683a')), QX + 1.75, 0.58, -1.1, 0.015).scale.set(1.4, 0.6, 1);
  ASTRO_SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false })), QX, 2.15, -1.405, 0);
  ASTRO_LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.11, 28), new THREE.MeshBasicMaterial({ color: '#f4f0dc', fog: false })), QX, 2.15, -1.405, 0);
  LAMP_Q = new THREE.PointLight('#ffb860', 0, 7, 1.3); LAMP_Q.position.set(QX + 1.6, 1.1, -0.4); scene.add(LAMP_Q);
  for (const [dx, c] of [[-3.0, '#c8683a'], [-3.4, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), QX + dx, 0.28, -1.1, 0.02).scale.y = 1.3;
  // a bacia de barro para o batismo
  add(scene, new THREE.Mesh(cil(0.42, 0.3, 0.22, 18), toon('#a85a30')), QX + 1.45, 0.11, -0.95, 0.02);
  add(scene, new THREE.Mesh(cil(0.36, 0.36, 0.02, 18), toon('#5aa8e8')), QX + 1.45, 0.2, -0.95, 0);
}

// ——— A PRAÇA DA SINAGOGA EM DAMASCO (x = 400): fachada com colunas, três degraus ———
const SX = 400;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#e0c8a0', 40) })), SX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(11, 5.2, 1.2), toon('#ffffff', { map: barro })), SX, 2.6, -4.6, 0.05);
  add(scene, new THREE.Mesh(box(11.6, 0.5, 1.8), toon('#c8a070')), SX, 5.4, -4.4, 0.04);
  portaArco(SX, 0.45, -3.98, 1.4);
  for (const dx of [-4.2, -2.6, 2.6, 4.2]) { add(scene, new THREE.Mesh(cil(0.26, 0.3, 4.6, 14), toon('#f2ead8')), SX + dx, 2.75, -3.6, 0.04); add(scene, new THREE.Mesh(box(0.75, 0.25, 0.75), toon('#e2d2b0')), SX + dx, 5.1, -3.6, 0.03); }
  for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(box(8 - i * 1.2, 0.15, 2.4 - i * 0.6), toon(['#e6d6b4', '#ddcca8', '#d4c09c'][i])), SX, 0.075 + i * 0.15, -2.6 - i * 0.3, 0.02);
  for (const [x, z, w, h, c] of [[-9, -5, 3.6, 3.2, '#efe4cc'], [9, -5.4, 3.6, 3.4, '#e6dcc4'], [-13, -7, 3.2, 2.8, '#f2e8d4'], [13.5, -7, 3.4, 3.0, '#efe4cc']]) casa(SX + x, z, w, h, w, c);
  palmeira(SX - 6.6, -3.2, 4.4); palmeira(SX + 6.8, -3.4, 4.2);
  for (const [x, z, s] of [[-4.5, 1.8, 0.6], [4.6, 1.6, 0.6]]) arbusto(SX + x, z, s);
  for (const [dx, dz, r] of [[-3, -12, 3.2], [4, -14, 2.6]]) { add(scene, new THREE.Mesh(box(r * 1.9, 6, r * 1.9), toon('#f4eee0')), SX + dx, 3, dz, 0.05); add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#5aa0c8')), SX + dx, 6, dz, 0.05).scale.y = 0.9; }
}

// ——— a LUZ do céu (Jesus na estrada é só luz): sol-brilho no alto, coluna de luz atrás de Saulo, mancha clara no chão, ondas da voz ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const CHAOLUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); CHAOLUZ.rotation.x = -Math.PI / 2; scene.add(CHAOLUZ);
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.0, 72), new THREE.MeshBasicMaterial({ color: '#fff2b8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(m); return m; });
const LUZOFF = () => { SOL.visible = SOL2.visible = FEIXE.visible = CHAOLUZ.visible = false; ONDAS.forEach(m => m.visible = false); };
// k = força da luz (0..1); src = posição do brilho no céu; fx/fz = base da coluna de luz (atrás de Saulo); onda = fase da voz (null = sem voz)
function luzCeu(k, src, fx, fz, onda = null, ondaAmp = 0) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src);
  SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0.95 * k; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set(1.6 + 2.6 * k, src.y + 4, 1); FEIXE.material.opacity = 0.85 * k;
  CHAOLUZ.visible = true; CHAOLUZ.position.set(fx, 0.04, fz + 1.0); CHAOLUZ.scale.set(3 + 3 * k, 2.4 + 2.4 * k, 1); CHAOLUZ.material.opacity = 0.55 * k;
  if (onda !== null && ondaAmp > 0) ONDAS.forEach((m, i) => { const ph = ((onda * 0.75) + i / 3) % 1; m.visible = true; m.position.copy(src); m.quaternion.copy(cam.quaternion); m.scale.setScalar((0.8 + ph * 4.2) * dd); m.material.opacity = 0.7 * ondaAmp * Math.sin(ph * Math.PI) * (1 - ph * 0.5); });
}
// força da luz ao longo do tempo: cresce em ~1,1 s ("luz", 14.00), fica forte até a queda, baixa devagar para a voz, some devagar depois do nome de Jesus
const LUZ = t => t < 13.95 ? 0 : t < 15.05 ? sm((t - 13.95) / 1.1) : t < 16.6 ? 1 : t < 19.8 ? lerp(1, 0.6, sm((t - 16.6) / 3.2)) : t < 30.4 ? 0.6 : lerp(0.6, 0, sm((t - 30.4) / 2.2));
// a voz: "Saulo, Saulo, por que você me persegue?" (21.44–25.6) e "era Jesus" (29.12–30.6)
const VOZ = t => Math.max(ease(t, 21.3, 21.8) * (1 - ease(t, 25.3, 26.0)), ease(t, 29.0, 29.4) * (1 - ease(t, 30.4, 31.0)));

// ——— o rolo de cartas caído no chão (3D) ———
const ROLO = new THREE.Group(); scene.add(ROLO);
{
  const r = new THREE.Mesh(cil(0.07, 0.07, 0.42, 12), toon('#f2e2b8')); r.rotation.z = Math.PI / 2; add(ROLO, r, 0, 0.07, 0, 0.015);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(cil(0.085, 0.085, 0.05, 12), toon('#c8a060')); c.rotation.z = Math.PI / 2; add(ROLO, c, s * 0.23, 0.07, 0, 0.012); }
  const l = new THREE.Mesh(cil(0.05, 0.05, 0.02, 12), toon('#c8202a')); l.rotation.x = Math.PI / 2; add(ROLO, l, 0, 0.07, 0.075, 0.01);
}
const SOMBRA_D = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: '#3a2a30', transparent: true, opacity: 0.32, depthWrite: false })); SOMBRA_D.rotation.x = -Math.PI / 2; scene.add(SOMBRA_D);

// ——— personagens ———
const ELENCO = {
  saulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#2e3550', turbante2: '#e8b830', capa: '#22304e' },
  guarda1: { pele: '#c99a72', manto: '#8a3a2a', barra: '#c99a4a', faixa: '#c99a4a', capacete: '#d0a24e', penacho: '#c0402a', barba: '#2a1d16', cabelo: '#2a1d16', estilo: 'curto' },
  guarda2: { pele: '#e2b98f', manto: '#6a4a2a', barra: '#c99a4a', faixa: '#3a2a1a', capacete: '#d0a24e', penacho: '#c0402a', cabelo: '#3a2418', estilo: 'curto' },
  cr1: { pele: '#c99a72', manto: '#5e8fa8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  cr2: { pele: '#e2b48c', manto: '#d07a3a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8c860', cilios: true },
  crianca: { pele: '#d9a87e', manto: '#6aa84a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto' },
  ananias: { pele: '#e2b98f', manto: '#3f8a86', barra: '#f2e6c8', faixa: '#2a5a5a', cabelo: '#d8d4cc', estilo: 'careca', barba: '#ece8e0', capuz: '#b8d8d0' },
  povo1: { pele: '#b98a62', manto: '#a85e5e', faixa: '#5a2a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e6d3b0', turbante2: '#8a6a3a' },
  povo2: { pele: '#e2b48c', manto: '#8a6ab0', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8a0d8', cilios: true },
};
const HD = { saulo: 2, ananias: 1.8, guarda1: 1.5, guarda2: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
cards.crianca.m.scale.setScalar(0.72);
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
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const OLHOS = { ...ik(-1, 262, 300), ...ik(1, 338, 300) };            // esfregando os olhos
const PROTEGE = { ...ik(-1, 236, 196) };                                // mão esquerda na testa, protegendo os olhos da luz
const CARTA = { armR: 0.55, bendR: -1.75 };                             // segurando o rolo selado na frente do peito
const PEDE = { armL: 0.85, bendL: -1.35, armR: 0.85, bendR: -1.35 };    // mãos abertas, perguntando
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v, dy); };

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  gloria: { top: '#f4d488', hor: '#fff0d0', hs: '#fff2d0', hg: '#a8946a', hi: 2.55, kc: '#ffe8b0', ki: 2.0, luz: '#fffaf0', fog: '#fff0d4' },
  casa: { top: '#3a2818', hor: '#6a4a30', hs: '#fff2e2', hg: '#8a7a68', hi: 2.3, kc: '#fff0dc', ki: 1.6, luz: '#fbf0e2', fog: '#6a4a30' },
  noite: { top: '#1a2038', hor: '#3a3048', hs: '#9a90c0', hg: '#3a3040', hi: 0.95, kc: '#7a80b0', ki: 0.3, luz: '#f0dcc8', fog: '#3a3048' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// trajeto de Saulo na estrada (x): anda de 196 até XS e para ("luz", 14.0)
const xSaulo = t => t < 8.4 ? 196 : t < 13.85 ? lerp(196, XS, (t - 8.4) / 5.45) : XS;
const andaEstrada = t => t >= 8.4 && t < 13.85;

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  LUZOFF(); LAMP_Q.intensity = 0; ASTRO_SOL.visible = ASTRO_LUA.visible = false; ROLO.visible = false; SOMBRA_D.visible = false;
  JANELA.material.color.set('#8ac4ee');
  const estrada = t >= 8.4 && t < 35.68, quarto = t >= 35.68 && t < 48.72;
  const kL = estrada ? LUZ(t) : 0;
  let L = estrada ? ambiente(AMB.dia, AMB.gloria, kL) : quarto ? ambiente(AMB.casa) : ambiente(AMB.dia);
  // momentos-chave sem piscada
  const chave = (t >= 3.3 && t < 8.4) || (t >= 13.9 && t < 35.68) || (t >= 41.6 && t < 48.72) || t >= 50.7;
  const B = s => !chave && blinkAt(t, s);

  if (t < 5.3) {
    // ——— 1 · "olha, tem coisa que só a Bíblia mesmo… Saulo tava numa vibe pesada": Jerusalém; a câmera chega em Saulo (cartas seladas na mão, dois guardas) ———
    camMove(t, 0, 3.3, [0.1, 3.4, 14.5], [-0.15, 1.5, 4.9], [0.1, 2.4, -6], [-0.15, 1.2, 0], 44);
    const pesada = t >= 4.64;
    pessoa('guarda1', -1.2, -0.7, { e: 'focus', blink: B(3), look: 0.3, ...SOLTO }, L);
    pessoa('guarda2', 0.9, -0.8, { e: 'focus', blink: B(4), look: -0.3, ...SOLTO }, L);
    pessoa('saulo', -0.15, 0.2, { e: 'angry', blink: B(1), look: 0, rubor: pesada ? ease(t, 4.64, 5.0) * 1.4 : 0, armL: 0.3, bendL: -0.3, ...CARTA, pergaminho: 1, lacre: true, aceno: pesada ? Math.sin(clamp((t - 4.64) / 0.5) * Math.PI) * 10 : 0 }, L);
  } else if (t < 8.4) {
    // ——— 2 · "caçando quem seguia Jesus": Saulo aponta; os cristãos, assustados, fogem para trás da quina da casa (a criança espia) ———
    camAt([-1.05, 1.5, 8.2], [-1.05, 1.1, 0], 44);
    const aponta = t >= 6.3;
    pessoa('saulo', -0.1, 0.4, { e: 'angry', blink: false, look: -0.9, rubor: 1, ...CARTA, pergaminho: 1, lacre: true, ...(aponta ? { armL: 1.6, bendL: -0.05 } : { armL: 0.3, bendL: -0.3 }) }, L);
    pessoa('guarda1', 0.6, -1.3, { e: 'focus', blink: false, look: -0.8, ...SOLTO }, L);
    const k = ease(t, 7.0, 7.7), anda = t >= 7.0 && t < 7.7;
    pessoa('cr1', lerp(-1.0, -1.5, k), -0.2, { e: 'medo', blink: false, look: 0.9, ...(anda ? { ...RUN, ...passo(t, 13) } : PEITO_E), ...(anda ? {} : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('cr2', lerp(-1.6, -2.05, k), -0.5, { e: 'medo', blink: false, look: 0.9, ...(anda ? { ...RUN, ...passo(t, 13, 1) } : ROSTO) }, L);
    pessoa('crianca', lerp(-2.05, -2.2, ease(t, 7.1, 7.9)), 0.1, { e: 'medo', blink: false, look: 1, ...(t >= 7.1 && t < 7.9 ? { ...RUN, ...passo(t, 14, 2) } : MAOS) }, L);
  } else if (t < 11.44) {
    // ——— 3 · "e indo direto pra Damasco com essa certeza toda": na estrada, Saulo anda firme com os guardas; Damasco murada ao fundo ———
    const xs = xSaulo(t);
    camAt([xs + 0.05, 1.7, 7.4], [xs + 0.4, 1.5, 0], 44);
    const certeza = t >= 9.92;
    pessoa('saulo', xs, 0.4, { e: certeza ? 'angry' : 'focus', blink: B(1), look: 0.6, armL: 0.3, bendL: -0.3, ...CARTA, pergaminho: 1, lacre: true, ...passo(t, 7), lean: 3 }, L);
    pessoa('guarda1', xs - 1.0, -0.2, { e: 'focus', blink: B(3), look: 0.6, ...SOLTO, ...passo(t, 7, 1.2) }, L);
    pessoa('guarda2', xs + 0.95, -0.35, { e: 'focus', blink: B(4), look: 0.6, ...SOLTO, ...passo(t, 7, 2.4) }, L);
  } else if (t < 17.04) {
    // ——— 4 · "no meio da estrada, do nada uma luz absurda do céu engoliu tudo": a luz cresce em ~1 s atrás e acima de Saulo; todos param e protegem os olhos ———
    const xs = xSaulo(t), anda = andaEstrada(t);
    camMove(t, 11.44, 14.6, [xs + 0.1, 1.6, 8.0], [XS + 0.1, 1.3, 6.6], [xs + 0.1, 1.9, 0], [XS + 0.1, 2.3, 0], 46);
    luzCeu(kL, V3(XS + 0.1, 7.2, -9), XS, -1.2);
    const viu = t >= 14.0;
    const e = viu ? 'medo' : 'focus';
    pessoa('saulo', xs, 0.4, { e: viu ? 'surprised' : 'focus', blink: false, look: 0, cima: viu ? 1 : 0, ...(viu ? { armL: 2.2 * ease(t, 14.0, 14.4) + 0.3, bendL: 1.0 * ease(t, 14.0, 14.4), ...CARTA, pergaminho: 1, lacre: true } : { armL: 0.3, bendL: -0.3, ...CARTA, pergaminho: 1, lacre: true }), ...(anda ? passo(t, 7) : {}), lean: viu ? -4 * ease(t, 14, 14.6) : 0 }, L);
    pessoa('guarda1', xs - 1.0, -0.2, { e, blink: false, look: viu ? 0 : 0.6, cima: viu ? 1 : 0, ...(viu ? { armR: 2.5, bendR: 1.0, armL: 0.3, bendL: -0.3 } : SOLTO), ...(anda ? passo(t, 7, 1.2) : {}) }, L);
    pessoa('guarda2', xs + 0.95, -0.35, { e, blink: false, look: viu ? 0 : 0.6, cima: viu ? 1 : 0, ...(viu ? { armL: 2.5, bendL: 1.0, armR: 0.3, bendR: -0.3 } : SOLTO), ...(anda ? passo(t, 7, 2.4) : {}) }, L);
  } else if (t < 20.03) {
    // ——— 5 · "ele caiu no chão como se o corpo tivesse desligado": Saulo estendido no chão (quique leve), as cartas caídas; os guardas, de pé, assustados ———
    camAt([XS - 0.1, 2.2, 6.3], [XS - 0.1, 0.85, 0], 44);
    L = ambiente(AMB.dia, AMB.gloria, kL * 0.45);
    luzCeu(kL * 0.55, V3(XS, 8.6, -11), XS, -1.6);
    const q = t - 17.04, quique = q < 0.45 ? Math.abs(Math.sin(q / 0.45 * Math.PI)) * 0.07 * (1 - q / 0.45) : 0;
    SOMBRA_D.visible = true; SOMBRA_D.position.set(XS, 0.03, 0.45); SOMBRA_D.scale.set(1.05, 0.32, 1);
    ROLO.visible = true; ROLO.position.set(XS + 1.1, 0, 0.95); ROLO.rotation.y = 0.4;
    pessoa('saulo', XS + 0.95, 0.45, { e: 'sleep', blink: false, look: 0, semSombra: true, armL: 0.25, bendL: -0.2, armR: 0.7, bendR: -0.3 }, L, 0.3 + quique, Math.PI / 2);
    pessoa('guarda1', XS - 1.05, -0.8, { e: 'medo', blink: false, look: 0.6, ...MAOS }, L);
    pessoa('guarda2', XS + 1.0, -0.9, { e: 'medo', blink: false, look: -0.6, ...PEITO, ...PEITO_E }, L);
  } else if (t < 26.12) {
    // ——— 6 · "e o mais doido? uma voz falou: Saulo, Saulo, por que você me persegue?": sentado no chão, olhando a luz; a voz são ondas suaves de luz; os guardas ouvem e não veem ninguém ———
    const fase = t - 21.3;
    camMove(t, 20.03, 26.12, [XS + 0.05, 1.1, 6.6], [XS + 0.05, 1.1, 5.9], [XS + 0.05, 1.55, 0], [XS + 0.05, 1.65, 0], 46);
    luzCeu(kL, V3(XS + 0.05, 5.6, -7.5), XS, -1.7, fase, VOZ(t));
    ROLO.visible = true; ROLO.position.set(XS + 0.75, 0, 0.75); ROLO.rotation.y = 0.4;
    const ouve = t >= 21.44;
    pessoa('saulo', XS, 0.4, { e: ouve ? 'medo' : 'surprised', blink: false, look: 0, cima: 1, ajoelhado: true, ...(ouve ? { ...PEITO, ...PEITO_E } : { ...PROTEGE, armR: 0.5, bendR: -0.4 }) }, L);
    const g1 = t >= 20.8 ? Math.sin((t - 20.8) * 1.6) : 0;
    pessoa('guarda1', XS - 0.95, -1.0, { e: 'confuso', blink: false, look: g1 > 0 ? -0.9 : 0.9, ...ik(1, 364, 260), armL: 0.3, bendL: -0.3 }, L);
    pessoa('guarda2', XS + 0.95, -1.1, { e: 'medo', blink: false, look: -g1 > 0 ? -0.9 : 0.9, ...MAOS }, L);
  } else if (t < 32.16) {
    // ——— 7 · "e ele, tremendo, tipo: quem é você? — ouvindo que era Jesus": close de Saulo tremendo; pergunta de mãos abertas; ao ouvir o nome, mão no peito; a luz vai embora devagar; esfrega os olhos ———
    camMove(t, 26.12, 32.16, [XS + 0.05, 1.12, 3.1], [XS + 0.05, 1.1, 2.75], [XS + 0.05, 1.02, 0], [XS + 0.05, 1.0, 0], 40);
    luzCeu(kL, V3(XS + 0.05, 4.6, -6), XS, -1.8, t - 29.0, VOZ(t));
    const treme = Math.sin(t * 34) * 1.3 * (t < 31.0 ? 1 : 0.4);
    const pergunta = t >= 27.36 && t < 29.0, nome = t >= 29.12 && t < 31.04, esfrega = t >= 31.04;
    let e = 'medo', bracos = { ...PEITO_E, armR: 0.3, bendR: -0.3 };
    if (pergunta) { e = talk(t, 27.92, 28.75) ? 'talk' : 'medo'; bracos = { armL: 0.85, bendL: -0.25, armR: 0.85, bendR: -0.25 }; }
    if (nome) { e = 'surprised'; bracos = { ...PEITO, ...PEITO_E }; }
    if (esfrega) { const tt = Math.sin(t * 3.2) * 0.12; e = 'cego'; bracos = { armL: 1.2 + tt, bendL: -0.9, armR: 1.15 - tt, bendR: -0.95 }; }
    pessoa('saulo', XS, 0.4, { e, blink: false, look: 0, cima: nome ? 0.8 : pergunta ? 0.6 : 0.3, ajoelhado: true, ...bracos, lean: treme, suor: t < 31.0 }, L);
  } else if (t < 35.68) {
    // ——— 8 · "quando levantou, tava cego, dependendo dos outros pra andar": de pé, olhos fechados, tateando; o guarda pega a mão dele e o leva ———
    const k = ease(t, 34.35, 35.68), dx = k * 1.25, anda = t >= 34.35;
    camMove(t, 32.16, 34.0, [XS + 0.2 + dx, 1.45, 3.4], [XS + 0.45 + dx, 1.45, 5.4], [XS + 0.2 + dx, 1.2, 0], [XS + 0.45 + dx, 1.1, 0], 42);
    const xs = XS + dx, xg = XS + 0.92 + dx;
    cards.saulo.m.position.set(xs, 0, 0.4); cards.guarda1.m.position.set(xg, 0, 0.5); cam.updateMatrixWorld();
    const tateia = Math.sin(t * 3.2) * 0.12;
    const pega = t >= 33.92, P = V3(xs + 0.46, 1.0, 0.45);
    const maoS = pega ? maoAte('saulo', 1, P) : { armR: 1.15 - tateia, bendR: -0.95 };
    pessoa('saulo', xs, 0.4, { e: 'cego', blink: false, look: 0, armL: 1.2 + tateia, bendL: -0.9, ...maoS, ...(anda ? passo(t, 6) : {}) }, L);
    const gk = ease(t, 33.4, 33.9);
    pessoa('guarda1', lerp(XS + 1.5, XS + 0.92, gk) + dx, 0.5, { e: 'sad', blink: false, look: -0.8, ...(pega ? maoAte('guarda1', -1, P) : { armL: 0.3, bendL: -0.3 }), armR: 0.3, bendR: -0.3, ...(anda || (t >= 33.4 && t < 33.9) ? passo(t, 6, 1) : {}) }, L);
  } else if (t < 40.64) {
    // ——— 9 · "em silêncio total, como se o mundo tivesse virado do avesso. Dias depois": o quarto em Damasco; três dias e três noites passam devagar (luz da janela); ele muda de posição a cada noite ———
    const T = 1.65, ph = (t - 35.68) / T, d = 0.5 + 0.5 * Math.cos(ph * Math.PI * 2);   // d = 1 de dia, 0 de noite
    const Lq = ambiente(AMB.noite, AMB.casa, d);
    JANELA.material.color.set(mixc('#141c3c', '#9ad4ff', d));
    LAMP_Q.intensity = lerp(2.2, 0.3, d);
    // o sol atravessa a janela de dia, a lua de noite (sempre dentro do vão)
    const fd = ((ph % 1) + 1) % 1, dia = fd < 0.25 || fd >= 0.75, fs = dia ? (fd < 0.25 ? fd + 0.25 : fd - 0.75) / 0.5 : (fd - 0.25) / 0.5;
    const astro = dia ? ASTRO_SOL : ASTRO_LUA; astro.visible = true; astro.position.set(QX + 0.45 + lerp(-0.45, 0.45, fs), 2.15 + Math.sin(fs * Math.PI) * 0.18 - 0.1, -1.405);
    camMove(t, 35.68, 40.64, [QX + 0.45, 1.4, 4.3], [QX + 0.45, 1.35, 3.9], [QX + 0.45, 1.2, -0.6], [QX + 0.45, 1.15, -0.6], 44);
    const ciclo = Math.floor(ph + 0.5);   // troca de pose no meio de cada noite
    const pose = [{ sentado: true, ...MAOS }, { ajoelhado: true, ...ORA }, { sentado: true, ...MAOS, aceno: 16 }, { sentado: true, ...ORA }][Math.min(3, ciclo)];
    pessoa('saulo', QX + 0.45, -0.4, { e: 'cego', blink: false, look: 0, ...pose }, Lq);
  } else if (t < 45.76) {
    // ——— 10 · "chega Ananias, toca nele e algo tipo escamas cai dos olhos": Ananias entra (com medo, mão no peito), vai até Saulo e põe a mão na cabeça dele; a câmera chega no rosto: as escamas caem e os olhos abrem ———
    LAMP_Q.intensity = 0.4;
    camMove(t, 42.3, 43.6, [QX - 0.3, 1.4, 5.4], [QX + 0.12, 1.32, 3.15], [QX - 0.3, 0.95, -0.4], [QX + 0.12, 1.2, -0.4], 42);
    const ka = ease(t, 40.95, 41.8), xa = lerp(QX - 1.15, QX - 0.22, ka), za = lerp(-1.0, -0.15, ka), anda = t >= 40.95 && t < 41.8;
    cards.saulo.m.position.set(QX + 0.45, 0, -0.4); cards.ananias.m.position.set(xa, 0, za); cam.updateMatrixWorld();
    const toca = t >= 41.79;
    const esc = ease(t, 44.04, 44.95), abre = t >= 44.72;
    pessoa('saulo', QX + 0.45, -0.4, { e: abre ? (t >= 45.15 ? 'happy' : 'surprised') : 'cego', blink: false, look: 0, cima: abre ? 0.3 : 0, sentado: true, ...ORA, escamas: esc, }, L);
    const maoA = toca ? maoAte('ananias', 1, doCartao('saulo', 232, 600)) : anda ? { armR: 0.3, bendR: -0.3 } : PEITO;
    pessoa('ananias', xa, za, { e: toca ? 'sereno' : 'medo', blink: false, look: 0.7, ...maoA, ...(toca ? PEITO_E : { armL: 0.3, bendL: -0.3 }), ...(anda ? passo(t, 8) : {}) }, L);
  } else if (t < 48.72) {
    // ——— 11 · "ele volta a enxergar e se batiza ali mesmo": olha em volta, emocionado; corte: ajoelhado, Ananias derrama a água do jarro na cabeça dele ———
    LAMP_Q.intensity = 0.4;
    if (t < 47.04) {
      camMove(t, 45.76, 47.04, [QX + 0.08, 1.3, 3.9], [QX + 0.08, 1.3, 3.7], [QX + 0.08, 1.0, -0.4], [QX + 0.08, 1.0, -0.4], 42);
      pessoa('saulo', QX + 0.45, -0.4, { e: 'happy', blink: false, look: Math.sin((t - 45.76) * 2.4) * 0.8, cima: 0.3, sentado: true, armL: 0.95, bendL: -0.35, armR: 0.95, bendR: -0.35 }, L);
      pessoa('ananias', QX - 0.32, -0.15, { e: 'happy', blink: false, look: 0.7, ...MAOS }, L);
    } else {
      camAt([QX + 0.2, 1.35, 4.1], [QX + 0.2, 1.0, -0.4], 42);
      const derr = ease(t, 47.24, 47.5);
      pessoa('saulo', QX + 0.5, -0.45, { e: 'happy', blink: false, look: 0, ajoelhado: true, ...ORA, pingos: derr > 0 ? t * 1.3 : undefined }, L);
      pessoa('ananias', QX - 0.04, -0.2, { e: 'happy', blink: false, look: 0.8, jarroAgua: lerp(0.3, 1.9, ease(t, 47.04, 47.3)), jarroY: 210, derrama: derr, aguaY: 300, fase: t }, L);
    }
  } else if (t < 50.24) {
    // ——— 12 · "e juro, a pessoa…": na praça da sinagoga de Damasco, Paulo prega empolgado; o povo fica surpreso ———
    camMove(t, 48.72, 50.24, [SX, 1.75, 7.0], [SX, 1.7, 6.5], [SX, 1.3, -1.5], [SX, 1.4, -1.5], 44);
    pessoa('saulo', SX, -2.85, { e: talk(t, 48.8, 50.2) ? 'talk' : 'happy', blink: false, look: 0, armL: 0.3, bendL: -0.3, armR: 2.5 + Math.sin(t * 4) * 0.15, bendR: -0.3 }, L, 0.45);
    const sp = t >= 49.48;
    pessoa('povo1', SX - 1.25, -1.25, { e: sp ? 'surprised' : 'neutral', blink: B(5), look: 0.5, ...MAOS }, L);
    pessoa('povo2', SX - 0.72, -1.25, { e: sp ? 'surprised' : 'neutral', blink: B(6), look: 0.5, ...PEITO }, L);
    pessoa('cr1', SX + 0.72, -1.25, { e: sp ? 'surprised' : 'neutral', blink: B(7), look: -0.5, ...ROSTO }, L);
    pessoa('crianca', SX + 1.2, -1.25, { e: sp ? 'surprised' : 'happy', blink: B(8), look: -0.6, ...MAOS }, L);
  } else if (t < 51.96) {
    // ——— 13 · "…que perseguia virou Paulo": dois do povo, espantados, apontam e cochicham; na palavra "virou Paulo" a câmera recua e a criança também se espanta (Paulo no mesmo quadro, à direita) ———
    camMove(t, 50.24, 51.96, [SX - 0.15, 1.6, 4.7], [SX - 0.15, 1.6, 4.4], [SX - 0.15, 1.4, -1.2], [SX - 0.15, 1.4, -1.2], 42);
    pessoa('saulo', SX, -2.85, { e: talk(t, 50.3, 51.9) ? 'talk' : 'happy', blink: false, look: 0, armL: 0.3, bendL: -0.3, armR: 2.5 + Math.sin(t * 4) * 0.15, bendR: -0.3 }, L, 0.45);
    const virou = t >= 50.8;
    pessoa('povo1', SX - 0.98, -0.9, { e: virou ? 'panico' : 'surprised', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, armR: 1.55, bendR: -0.4 }, L);
    pessoa('povo2', SX - 0.5, -1.25, { e: 'surprised', blink: false, look: -0.8, cochicha: true, armL: 0.3, bendL: -0.3 }, L);
    pessoa('crianca', SX + 0.62, -1.0, { e: virou ? 'surprised' : 'neutral', blink: false, look: -0.6, ...(virou ? { armR: 0.3, bendR: -0.3, armL: 1.6, bendL: -0.15 } : MAOS) }, L);
  } else if (t < 54.0) {
    // ——— 14 · "e a energia da história…": close de Paulo pregando com ardor (mão no peito, depois o punho que bate na palma, inclinado para frente) ———
    camMove(t, 51.96, 54.0, [SX, 1.85, 0.2], [SX, 1.85, -0.35], [SX, 1.72, -2.85], [SX, 1.75, -2.85], 40);
    const fala = talk(t, 52.0, 53.95), bate = t >= 52.72;
    const br = bate ? { ...ik(-1, 262, 560), ...ik(1, 330, 540 + Math.abs(Math.sin(t * 6)) * 30) } : { ...PEITO, armL: 1.0, bendL: -0.4 };
    pessoa('saulo', SX, -2.85, { e: fala ? 'chama' : 'focus', blink: false, look: 0, ...br, lean: Math.sin(t * 3) * 2 }, L, 0.45);
  } else {
    // ——— 15 · "…fica na gente como um choque que não passa": plano médio; Paulo ergue a mão; o povo, tocado, com a mão no peito ———
    camMove(t, 54.0, DUR, [SX, 1.6, 3.0], [SX, 1.6, 3.5], [SX, 1.45, -2], [SX, 1.45, -2], 42);
    const ap = t >= 54.28, fala = talk(t, 54.0, 55.4);
    pessoa('saulo', SX, -2.85, { e: fala ? 'talk' : 'happy', blink: false, look: 0, ...(ap ? { armL: 0.3, bendL: -0.3, armR: 2.6, bendR: -0.1 } : ABRE) }, L, 0.45);
    const tocado = t >= 54.5;
    pessoa('povo2', SX - 0.72, -1.55, { e: tocado ? 'sereno' : 'surprised', blink: false, look: 0.5, ...PEITO, armL: 0.3, bendL: -0.3, aceno: tocado ? Math.max(0, Math.sin((t - 54.5) * 3)) * 10 : 0 }, L);
    pessoa('cr1', SX + 0.72, -1.55, { e: tocado ? 'happy' : 'surprised', blink: false, look: -0.5, ...PEITO_E, armR: 0.3, bendR: -0.3 }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
