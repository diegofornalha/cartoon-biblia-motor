// 046 · A conversão de Saulo (2ª narração: 043_conversao-saulo.mp3) — estilo Cartoon 3D. Sem texto, letras ou números.
// Deus só como LUZ; a voz = anéis suaves de luz. Sem flash: a luz cresce em rampa (≤ ~3 variações de brilho por segundo).
// Perseguição sem violência: Saulo bravo, cartas lacradas, cristãos com medo. Cenário e elenco vindos de 028-paulo.
// Lugares: Jerusalém (x = 0), estrada de Damasco (x = 200), quarto na casa de Judas (x = -200), pátio de Ananias (x = -400),
// praça de Damasco (x = 400), a rua Direita (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 75.36;   // mp3 (74,56) + 0,8 s de respiro, com a câmera final ainda andando
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaMedo↔medo, falaCalmo↔calmo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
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
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400, -400, 600][i % 5];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 5 | 0) - 1.5) * 50 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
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
function portaArco(x, y, z, s = 1, ry = 0, cor = '#7a4a24', cor2 = '#4a2e1a') {
  const a = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(s, s, 1), new THREE.MeshBasicMaterial({ color: cor })), x, y, z, 0); a.rotation.y = ry;
  const b = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8 * s, 0.9 * s, 1), new THREE.MeshBasicMaterial({ color: cor2 })), x + Math.sin(ry) * 0.01, y, z + Math.cos(ry) * 0.01, 0); b.rotation.y = ry;
}

// ——— JERUSALÉM (x = 0) ———
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#dcc49a', 40) })), 0, 0, -20, 0);
  const rua = new THREE.Mesh(box(40, 0.07, 3.2), toon('#ffffff', { map: chaoTx('#e8d4ac', 14) })); rua.position.set(0, 0.012, 0.4); scene.add(rua);
  add(scene, new THREE.Mesh(box(3.9, 3.2, 4), toon('#ffffff', { map: barro })), -4.45, 1.6, -1.0, 0.05);
  add(scene, new THREE.Mesh(box(4.2, 0.25, 4.3), toon('#a8784a')), -4.45, 3.3, -1.0, 0.03);
  add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), -4.2, 2.0, 1.02, 0.02);
  add(scene, new THREE.Mesh(box(6, 3.6, 3), toon('#ffffff', { map: barro })), 1.2, 1.8, -4.2, 0.05);
  add(scene, new THREE.Mesh(box(6.3, 0.25, 3.3), toon('#a8784a')), 1.2, 3.7, -4.2, 0.03);
  portaArco(0.6, 0.01, -2.68);
  add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), 2.8, 2.2, -2.68, 0.02);
  for (const [x, z, w, h, c] of [[6.8, -4.8, 3.6, 3.0, '#e6dcc4'], [10.5, -5.5, 3.2, 2.6, '#efe4cc'], [-9.5, -4.5, 3.4, 2.8, '#f2e8d4'], [-13, -6, 3, 2.4, '#e6dcc4'], [14, -6.5, 3.2, 3.0, '#efe4cc']]) casa(x, z, w, h, w, c);
  palmeira(4.6, -2.6, 3.8); oliveira(-1.3, -3.6, 1.0); palmeira(-7.4, -2.8, 4.2);
  for (const [x, z, s] of [[3.6, 2.2, 0.6], [-1.8, 2.6, 0.5], [6, 1.6, 0.7]]) arbusto(x, z, s);
  for (const [dx, c] of [[2.2, '#c8683a'], [2.6, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), dx, 0.3, -2.3, 0.02).scale.y = 1.25;
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(4.2, 2.4, 0.8), toon('#e0c89c')), -16 + i * 4, 4.2, -38, 0.05);
  for (const dx of [-17, -6, 6, 17]) add(scene, new THREE.Mesh(box(1.8, 3.6, 1.8), toon('#d8bc8c')), dx, 4.8, -38.5, 0.05);
  add(scene, new THREE.Mesh(box(7, 4.6, 4), toon('#f4eee0')), 2, 6.3, -44, 0.06);
  add(scene, new THREE.Mesh(box(7.4, 0.7, 4.4), toon('#f2c230', { emissive: new THREE.Color('#5a4010'), emissiveIntensity: 0.3 })), 2, 8.9, -44, 0.05);
  add(scene, new THREE.Mesh(esfera(22, 28, 14), toon('#c8aa78')), 0, -14, -46, 0.08).scale.set(1.8, 0.9, 1);
}

// ——— A ESTRADA DE DAMASCO (x = 200) ———
const EX = 200, XS = 201.5;
const CIDX = 212, CIDZ = -50;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 160), toon('#ffffff', { map: chaoTx('#d8b984', 50) })), EX, 0, -20, 0);
  const rua = new THREE.Mesh(box(60, 0.07, 2.4), toon('#ffffff', { map: chaoTx('#ead2a2', 18) })); rua.position.set(EX, 0.012, 0.2); scene.add(rua);
  const rua2 = new THREE.Mesh(box(2.2, 0.07, 46), toon('#ffffff', { map: chaoTx('#ead2a2', 14) })); rua2.position.set(CIDX, 0.013, CIDZ / 2 + 0.6); scene.add(rua2);
  for (const [x, z, r] of [[-6, -3.2, 0.7], [-2.6, -4.2, 0.5], [3.8, -3.4, 0.6], [7.5, -4.6, 0.9], [-9, 2.6, 0.5], [5.5, 2.6, 0.4], [10.5, 2.4, 0.5], [-4.5, 3.4, 0.4], [14, -3, 0.7], [-13, -3.6, 0.8]]) rocha(EX + x, z, r, Math.round(x * 3));
  for (const [x, z, s] of [[-4.2, -2.6, 0.8], [1.2, -3.6, 0.7], [6.2, -2.4, 0.8], [-8, -2.2, 0.7], [11, -2.6, 0.8], [2.8, 2.4, 0.6], [-1.2, 2.8, 0.5]]) arbusto(EX + x, z, s);
  palmeira(EX + 9.5, -6.5, 4.0);
  for (let i = 0; i < 12; i++) { const x = -60 + i * 10, z = -22 - rnd(i * 5) * 8, r = 7 + rnd(i) * 5; if (Math.abs(EX + x - CIDX) < 14) continue; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), EX + x, -r * 0.55, z, 0).scale.set(1.3, 0.8, 1); }
  for (const [x, z, r] of [[-60, -110, 34], [0, -120, 38], [60, -115, 34]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#c8b498')), EX + x, -r * 0.6, z, 0.0).scale.set(1.8, 1, 1);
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

// ——— O QUARTO NA CASA DE JUDAS (x = -200): banco, esteira, janelinha, lamparina, bacia; pão e cântaro intocados no banquinho ———
const QX = -200;
let LAMP_Q, JANELA, ASTRO_SOL, ASTRO_LUA, PRATO;
{
  add(scene, new THREE.Mesh(box(14, 0.06, 10), toon('#ffffff', { map: chaoTx('#b89a70', 6) })), QX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(12, 4, 0.3), toon('#ffffff', { map: barro })), QX, 2, -1.6, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4, 6.6), toon('#ffffff', { map: barro })), QX + s * 4.5, 2, 1.5, 0.03);
  add(scene, new THREE.Mesh(box(12, 0.3, 8), toon('#8a6a48')), QX, 4.0, 0.5, 0);
  JANELA = add(scene, new THREE.Mesh(box(1.3, 0.8, 0.05), new THREE.MeshBasicMaterial({ color: '#8ac4ee' })), QX + 0.45, 2.15, -1.44, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.45, 0.1, 0.12), toon('#5a3a22')), QX + 0.45, 2.15 + s * 0.45, -1.4, 0.015);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.1, 1.0, 0.12), toon('#5a3a22')), QX + 0.45 + s * 0.7, 2.15, -1.4, 0.015);
  portaArco(QX - 1.15, 0.01, -1.43, 1.05);
  add(scene, new THREE.Mesh(box(1.5, 0.12, 0.5), toon('#8a5a30')), QX + 0.45, 0.5, -0.75, 0.025);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 0.45, 0.42), toon('#6a4224')), QX + 0.45 + s * 0.6, 0.22, -0.75, 0.02);
  add(scene, new THREE.Mesh(box(1.6, 0.05, 1.0), toon('#c8a060')), QX + 0.45, 0.03, -0.4, 0.015);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(1.6, 0.012, 0.03), toon('#9a7440')), QX + 0.45, 0.06, -0.8 + i * 0.2, 0);
  // banquinho com o prato de pão e o cântaro de água (intocados nos três dias)
  add(scene, new THREE.Mesh(box(0.7, 0.45, 0.45), toon('#7a5232')), QX + 1.55, 0.225, -0.95, 0.02);
  PRATO = new THREE.Group(); scene.add(PRATO); PRATO.position.set(QX + 1.0, 0.585, -0.75);
  add(PRATO, new THREE.Mesh(cil(0.2, 0.16, 0.04, 20), toon('#e8dcc0')), 0, 0, 0, 0.012);
  add(PRATO, new THREE.Mesh(esfera(0.12, 14, 10), toon('#d89a4a')), 0, 0.06, 0, 0.015).scale.set(1.2, 0.6, 1);
  add(scene, new THREE.Mesh(esfera(0.1, 14, 10), toon('#c8683a')), QX + 1.82, 0.56, -1.05, 0.015).scale.set(1, 1.2, 1);
  add(scene, new THREE.Mesh(cil(0.04, 0.05, 0.08, 10), toon('#c8683a')), QX + 1.82, 0.7, -1.05, 0.012);
  ASTRO_SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false })), QX, 2.15, -1.405, 0);
  ASTRO_LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.11, 28), new THREE.MeshBasicMaterial({ color: '#f4f0dc', fog: false })), QX, 2.15, -1.405, 0);
  LAMP_Q = new THREE.PointLight('#ffb860', 0, 7, 1.3); LAMP_Q.position.set(QX + 1.6, 1.1, -0.4); scene.add(LAMP_Q);
  for (const [dx, c] of [[-3.0, '#c8683a'], [-3.4, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), QX + dx, 0.28, -1.1, 0.02).scale.y = 1.3;
  add(scene, new THREE.Mesh(cil(0.42, 0.3, 0.22, 18), toon('#a85a30')), QX + 1.45 - 3.6, 0.11, -0.95, 0.02);
  add(scene, new THREE.Mesh(cil(0.36, 0.36, 0.02, 18), toon('#5aa8e8')), QX + 1.45 - 3.6, 0.2, -0.95, 0);
}

// ——— O PÁTIO DE ANANIAS (x = -400): casa com porta, figueira, esteira de oração; céu aberto (para a luz da visão) ———
const AX = -400, AN_X = AX + 3.1;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: chaoTx('#d8c094', 30) })), AX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(7, 3.0, 3), toon('#ffffff', { map: barro })), AX - 2.2, 1.5, -4.2, 0.05);
  add(scene, new THREE.Mesh(box(7.3, 0.25, 3.3), toon('#7a9a8a')), AX - 2.2, 3.1, -4.2, 0.03);
  portaArco(AX - 3.0, 0.01, -2.68, 1.0, 0, '#3f7a76', '#2a4a48');
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.06), new THREE.MeshBasicMaterial({ color: '#4a3a2a' })), AX - 0.9, 2.0, -2.68, 0.02);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(box(1.4, 0.9, 0.4), toon('#e2cca0')), AX + 2.2 + i * 1.42, 0.45, -3.4, 0.03);
  oliveira(AX + 8.6, -6.5, 1.1);
  palmeira(AX - 7.2, -5.2, 4.4);
  for (const [x, z, w, h, c] of [[8, -12, 3.6, 3.0, '#efe4cc'], [-11, -11, 3.4, 3.4, '#e6dcc4'], [13, -15, 3.2, 2.8, '#f2e8d4']]) casa(AX + x, z, w, h, w, c);
  add(scene, new THREE.Mesh(box(1.4, 0.04, 0.9), toon('#c86a4a')), AX + 3.1, 0.03, -0.35, 0.012);
  for (const [x, z, s] of [[1.6, 1.6, 0.6], [-1.9, 1.4, 0.5]]) arbusto(AX + x, z, s);
  for (const [x, z, r] of [[-40, -90, 26], [30, -100, 30]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#c8b498')), AX + x, -r * 0.6, z, 0.0).scale.set(1.8, 1, 1);
}

// ——— A PRAÇA DE DAMASCO (x = 400): fachada com colunas, degraus ———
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

// ——— A RUA DIREITA (x = 600): rua longa e reta (eixo z), casas dos dois lados; a casa de Judas à direita, com porta azul e vasos ———
const RX = 600, JZ = -9;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 160), toon('#ffffff', { map: chaoTx('#dcc49a', 40) })), RX, 0, -30, 0);
  const rua = new THREE.Mesh(box(2.8, 0.07, 80), toon('#ffffff', { map: chaoTx('#ecd8b0', 20) })); rua.position.set(RX, 0.012, -30); scene.add(rua);
  const cores = ['#f2e8d4', '#efe4cc', '#e6dcc4', '#ecdcbc'];
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++) {
    const z = 4 - i * 4.4, w = 3.6, h = 2.8 + rnd(i * 3 + s) * 1.4, d = 4.0;
    if (s > 0 && Math.abs(z - JZ) < 1) continue;
    casa(RX + s * (1.4 + 0.6 + w / 2), z, w, h, d, cores[(i + (s > 0 ? 1 : 0)) % 4]);
    if (i % 2 === 0) portaArco(RX + s * 2.0 - s * 0.012, 0.01, z + 0.6, 0.62, -s * Math.PI / 2);
  }
  // a casa de Judas (frente para a rua, em x = RX + 2.0)
  const jw = 4.0;
  add(scene, new THREE.Mesh(box(3.6, 3.4, jw), toon('#f6e6c6', { map: barro })), RX + 2.0 + 1.8, 1.7, JZ, 0.05);
  add(scene, new THREE.Mesh(box(3.8, 0.25, jw + 0.2), toon('#a8784a')), RX + 2.0 + 1.8, 3.5, JZ, 0.03);
  portaArco(RX + 2.0 - 0.012, 0.01, JZ, 0.95, -Math.PI / 2, '#3a6ab0', '#24447a');
  for (const dz of [-1.0]) { add(scene, new THREE.Mesh(cil(0.2, 0.14, 0.4, 14), toon('#c8683a')), RX + 1.75, 0.2, JZ + dz, 0.02); add(scene, new THREE.Mesh(esfera(0.26, 12, 8), toon('#5a9a44')), RX + 1.75, 0.55, JZ + dz, 0.02); }
  add(scene, new THREE.Mesh(box(0.06, 0.5, 0.7), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), RX + 1.98, 2.3, JZ + 1.2, 0.02);
  // o arco no fim da rua
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.4, 5, 1.4), toon('#e2caa0')), RX + s * 2.2, 2.5, -62, 0.05);
  add(scene, new THREE.Mesh(box(5.8, 1.2, 1.4), toon('#e2caa0')), RX, 5.6, -62, 0.05);
  palmeira(RX - 5.5, -20, 5); palmeira(RX + 5.6, -34, 5);
}

// ——— a LUZ do céu (Deus só como luz): brilho no alto, coluna de luz atrás, mancha clara no chão, anéis da voz ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const CHAOLUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); CHAOLUZ.rotation.x = -Math.PI / 2; scene.add(CHAOLUZ);
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.0, 72), new THREE.MeshBasicMaterial({ color: '#fff2b8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(m); return m; });
const LUZOFF = () => { SOL.visible = SOL2.visible = FEIXE.visible = CHAOLUZ.visible = false; ONDAS.forEach(m => m.visible = false); };
// k = força (0..1); src = brilho no céu; fx/fz = base da coluna; onda = fase da voz; chao = tamanho extra da mancha no chão ("explodiu em volta")
function luzCeu(k, src, fx, fz, onda = null, ondaAmp = 0, chao = 0, ondaMax = 5.0, tam = 1) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src);
  SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14 * tam; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0.95 * k; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set(1.6 + 2.6 * k, src.y + 4, 1); FEIXE.material.opacity = 0.75 * k;
  CHAOLUZ.visible = true; CHAOLUZ.position.set(fx, 0.04, fz + 1.2); CHAOLUZ.scale.set(3 + 3 * k + chao * 6, 2.4 + 2.4 * k + chao * 5, 1); CHAOLUZ.material.opacity = 0.5 * k;
  if (onda !== null && ondaAmp > 0) ONDAS.forEach((m, i) => { const ph = ((onda * 0.75) + i / 3) % 1; m.visible = true; m.position.copy(src); m.quaternion.copy(cam.quaternion); m.scale.setScalar((0.8 + ph * (ondaMax - 0.8)) * dd); m.material.opacity = 0.7 * ondaAmp * Math.sin(ph * Math.PI) * (1 - ph * 0.5); });
}
// a luz da estrada: cresce em rampa única ~1,3 s em "luz" (13.68), fica forte, desce devagar depois da voz
const LUZ = t => t < 13.55 ? 0 : t < 14.85 ? sm((t - 13.55) / 1.3) : t < 16.4 ? 1 : t < 18.0 ? lerp(1, 0.82, sm((t - 16.4) / 1.6)) : t < 25.9 ? 0.82 : t < 26.6 ? lerp(0.82, 0.95, sm((t - 25.9) / 0.7)) : t < 30.6 ? 0.95 : lerp(0.95, 0, sm((t - 30.6) / 2.6));
// a voz (anéis): "uma voz: Saulo, Saulo, por que você me persegue?" (17.2–21.3) e "sou Jesus… entra na cidade… fazer" (24.3–29.2)
const VOZ = t => Math.max(ease(t, 17.15, 17.6) * (1 - ease(t, 21.0, 21.5)), ease(t, 24.25, 24.7) * (1 - ease(t, 28.9, 29.5)));
// a voz para Ananias (visão): "vai na rua Direita…" — os anéis só aparecem nos planos do pátio
const VOZ_A = t => ease(t, 43.9, 44.3);

// ——— objetos 3D: rolo de cartas lacradas; algemas (vazias) na mão do guarda; véu escuro da cegueira (ponto de vista) ———
const ROLO = new THREE.Group(); scene.add(ROLO);
{
  const r = new THREE.Mesh(cil(0.06, 0.06, 0.34, 12), toon('#f2e2b8')); r.rotation.z = Math.PI / 2; add(ROLO, r, 0, 0, 0, 0.012);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(cil(0.075, 0.075, 0.04, 12), toon('#c8a060')); c.rotation.z = Math.PI / 2; add(ROLO, c, s * 0.19, 0, 0, 0.01); }
  const l = new THREE.Mesh(cil(0.045, 0.045, 0.02, 12), toon('#c8202a')); l.rotation.x = Math.PI / 2; add(ROLO, l, 0, 0, 0.065, 0.008);
}
const ALGEMA = new THREE.Group(); scene.add(ALGEMA);
const metal = toon('#7a7c88', { emissive: new THREE.Color('#202030'), emissiveIntensity: 0.3 });
const ALG_ELOS = [];
{
  for (let i = 0; i < 5; i++) { const e = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.009, 6, 12), metal); ALGEMA.add(e); ALG_ELOS.push(e); }
  for (let i = 0; i < 2; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 8, 22), metal); contorno(a, 0.01); ALGEMA.add(a); ALG_ELOS.push(a); }
}
// algemas penduradas da mão (ponto P, mundo); bal = balanço
function algemas(P, bal) {
  ALGEMA.visible = true; ALGEMA.position.copy(P); ALGEMA.rotation.set(0, 0, 0);
  for (let i = 0; i < 5; i++) { const k = i / 4, e = ALG_ELOS[i]; e.position.set(Math.sin(bal) * 0.06 * k, -0.04 - k * 0.16, 0.02); e.rotation.set(0, i % 2 ? Math.PI / 2 : 0, 0); }
  ALG_ELOS[5].position.set(-0.08 + Math.sin(bal) * 0.06, -0.27, 0.02); ALG_ELOS[5].rotation.set(0, 0.5, 0.3);
  ALG_ELOS[6].position.set(0.07 + Math.sin(bal) * 0.06, -0.29, 0.02); ALG_ELOS[6].rotation.set(0, -0.5, -0.3);
}
const POEIRA = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(esfera(0.12, 12, 8), toon('#e8d4a8', { transparent: true, opacity: 0 })); scene.add(m); return m; });
function poeira(x, z, t0, t) { const f = clamp((t - t0) / 0.9); POEIRA.forEach((m, i) => { const a = (i / 7) * Math.PI * 2 + 0.3; m.visible = f > 0 && f < 1; m.position.set(x + Math.cos(a) * (0.35 + 0.5 * f), 0.08 + 0.12 * f, z + Math.sin(a) * (0.2 + 0.3 * f) + 0.2); m.scale.setScalar(0.7 + 1.2 * f); m.material.opacity = 0.7 * (1 - f); }); }
const CANTARO = new THREE.Group(); scene.add(CANTARO);
{ add(CANTARO, new THREE.Mesh(esfera(0.14, 16, 12), toon('#c8683a')), 0, 0.15, 0, 0.012).scale.set(1, 1.15, 1); add(CANTARO, new THREE.Mesh(cil(0.055, 0.065, 0.1, 12), toon('#c8683a')), 0, 0.33, 0, 0.01); add(CANTARO, new THREE.Mesh(cil(0.075, 0.075, 0.02, 12), toon('#8a3a1a')), 0, 0.38, 0, 0.008); }
const VEU = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: '#0e0c1c', transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
VEU.position.set(0, 0, -0.2); VEU.renderOrder = 999; cam.add(VEU);
// luz quente da visão / do fim (glow de fundo, nunca por cima do rosto)
const GLOW = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))), 0, 0, 0, 0);
function glow(x, y, z, s, o) { GLOW.visible = o > 0.001; GLOW.position.set(x, y, z); GLOW.quaternion.copy(cam.quaternion); GLOW.scale.setScalar(s); GLOW.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  saulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#2e3550', turbante2: '#e8b830', capa: '#22304e' },
  guarda1: { pele: '#c99a72', manto: '#8a3a2a', barra: '#c99a4a', faixa: '#c99a4a', capacete: '#d0a24e', penacho: '#c0402a', barba: '#2a1d16', cabelo: '#2a1d16', estilo: 'curto' },
  guarda2: { pele: '#e2b98f', manto: '#6a4a2a', barra: '#c99a4a', faixa: '#3a2a1a', capacete: '#d0a24e', penacho: '#c0402a', cabelo: '#3a2418', estilo: 'curto' },
  sacerdote: { pele: '#e2b98f', manto: '#fbfaf4', barra: '#e8b830', faixa: '#3a5aa0', cabelo: '#9a9690', estilo: 'curto', barba: '#c8c4bc', turbante: '#ffffff', turbante2: '#e8b830', turbanteAlto: true },
  cr1: { pele: '#c99a72', manto: '#5e8fa8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  cr2: { pele: '#e2b48c', manto: '#d07a3a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8c860', cilios: true },
  crianca: { pele: '#d9a87e', manto: '#6aa84a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto' },
  ananias: { pele: '#e2b98f', manto: '#3f8a86', barra: '#f2e6c8', faixa: '#2a5a5a', cabelo: '#d8d4cc', estilo: 'careca', barba: '#ece8e0', capuz: '#b8d8d0' },
  povo2: { pele: '#e2b48c', manto: '#8a6ab0', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8a0d8', cilios: true },
};
const HD = { saulo: 2, ananias: 1.8, guarda1: 1.5, guarda2: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const ESC = { crianca: 0.72 };
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0, roll = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.roll = roll;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); if ((k > 0.5 ? B : A).palmas) o.palmas = true; return o; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const RUN = { armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4 };
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const PROTEGE = { ...ik(-1, 236, 196) };                                  // mão esquerda na testa, protegendo os olhos da luz
const PROTEGE_D = { ...ik(1, 364, 196) };
const CARTA = { armR: 0.55, bendR: -1.75 };                               // segurando o rolo lacrado na frente do peito
const PEDE = { ...ik(-1, 200, 520), ...ik(1, 400, 520), palmas: true };   // mãos abertas à frente, palmas à mostra, perguntando (nunca 'mão na cintura')
const AMORT = { ...ik(-1, 120, 660), ...ik(1, 480, 660) };                // braços à frente, amortecendo a queda (= maosChao 0)
const NAO = { ...ik(-1, 236, 500), ...ik(1, 364, 500), palmas: true };                  // palmas à frente do peito ("não", travar)
const FORTE = { ...ik(-1, 120, 400), ...ik(1, 480, 400) };                // força recuperada: punhos na altura dos ombros, cotovelos abaixo
const TATEIA = t => ({ armL: 1.2 + Math.sin(t * 3.2) * 0.12, bendL: -0.9, armR: 1.15 - Math.sin(t * 3.2) * 0.12, bendR: -0.95 });
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - dy, 0); };
// mãos no chão (1) → braços à frente (0) → pose B (ik), contínuo: u de 1 a -1
function maosChaoAte(u, B) { if (u > 0) return { maosChao: u }; return misturaPose(AMORT, B, -u); }

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  gloria: { top: '#ecc878', hor: '#f8e4bc', hs: '#fff2d0', hg: '#a8946a', hi: 2.35, kc: '#ffe8b0', ki: 1.8, luz: '#fff6e6', fog: '#fff0d4' },
  casa: { top: '#3a2818', hor: '#6a4a30', hs: '#fff2e2', hg: '#8a7a68', hi: 2.3, kc: '#fff0dc', ki: 1.6, luz: '#fbf0e2', fog: '#6a4a30' },
  noite: { top: '#1a2038', hor: '#3a3048', hs: '#9a90c0', hg: '#3a3040', hi: 0.95, kc: '#7a80b0', ki: 0.3, luz: '#f0dcc8', fog: '#3a3048' },
  tarde: { top: '#4a7ac8', hor: '#f8d8a8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f4d6b0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// trajetos na estrada
const xEstrada = t => t < 11.6 ? lerp(EX - 0.75, EX + 0.75, clamp((t - 8.55) / 3.05)) : lerp(XS - 1.0, XS, clamp((t - 11.6) / 1.4));
// posição da mão direita/esquerda no desenho (coordenadas do cartão), a partir dos ângulos; aj = deslocamento de joelhos (210·aj)
const maoD = (p, aj = 0) => { const a1 = p.armR, a2 = a1 + p.bendR; return [386 + Math.sin(a1) * 120 + Math.sin(a2) * 120, 455 + Math.cos(a1) * 120 + Math.cos(a2) * 120 + 210 * aj]; };
// pulso da respiração pesada
const resp = t => Math.sin(t * 4.2);

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; }
  LUZOFF(); POEIRA.forEach(m => m.visible = false); CANTARO.visible = false; PRATO.position.x = QX + 1.0; LAMP_Q.intensity = 0; ASTRO_SOL.visible = ASTRO_LUA.visible = false; ROLO.visible = false; ALGEMA.visible = false; GLOW.visible = false;
  VEU.material.opacity = 0; VEU.visible = false;
  JANELA.material.color.set('#8ac4ee');
  let L = ambiente(AMB.dia);
  const estrada = t >= 8.55 && t < 39.0;
  const kL = estrada ? LUZ(t) : 0;
  if (estrada) L = ambiente(AMB.dia, AMB.gloria, kL);
  const B = s => blinkAt(t, s);

  if (t < 3.55) {
    // ——— 1 · "tipo assim: Saulo tava numa vibe pesadíssima": Jerusalém; a câmera chega em Saulo (cartas lacradas, dois guardas); em "pesadíssima" o rosto avermelha ———
    camMove(t, 0, 2.2, [-0.15, 1.8, 7.2], [-0.15, 1.45, 5.4], [-0.15, 1.3, 0], [-0.15, 1.15, 0], 44);
    const pes = ease(t, 2.52, 3.1);
    pessoa('guarda1', -0.95, -0.9, { e: 'focus', blink: B(3), look: 0.3, ...SOLTO }, L);
    pessoa('guarda2', 0.75, -0.9, { e: 'focus', blink: B(4), look: -0.3, ...SOLTO }, L);
    pessoa('saulo', -0.15, 0.2, { e: 'angry', blink: false, look: 0, rubor: 0.4 + pes, armL: 0.3, bendL: -0.3, ...CARTA, pergaminho: 1, lacre: true, lean: 2 * pes }, L);
  } else if (t < 5.45) {
    // ——— 2 · "respirando ameaça mesmo": close; o peito sobe e desce pesado, rosto vermelho, o rolo lacrado apertado na mão ———
    camMove(t, 3.55, 5.45, [-0.15, 1.5, 2.65], [-0.15, 1.48, 2.3], [-0.15, 1.34, 0], [-0.15, 1.34, 0], 40);
    const r = resp(t);
    pessoa('saulo', -0.15, 0.2, { e: 'angry', blink: false, look: 0, rubor: 1.4, armL: 0.3 + 0.05 * r, bendL: -0.3, ...CARTA, pergaminho: 1, lacre: true, bob: -0.012 * (1 + r) * 0.5, lean: 3 + 1.5 * ease(t, 4.2, 4.6) }, L);
  } else if (t < 7.0) {
    // ——— 3 · "e foi lá pegar autorização": o sumo sacerdote entrega o rolo lacrado de mão em mão (esq. do sacerdote → dir. de Saulo) ———
    camMove(t, 5.45, 7.0, [0.05, 1.5, 4.9], [0.05, 1.45, 4.5], [0.05, 1.2, -0.5], [0.05, 1.18, -0.5], 42);
    const SA = [-0.45, -0.5], SC = [0.55, -0.6];
    poe('saulo', ...SA); poe('sacerdote', ...SC);
    const P = V3(0.07, 1.08, -0.42);
    const repousoS = doCartao('sacerdote', 262, 600), peitoSaulo = doCartao('saulo', 340, 590);
    const kS = ease(t, 5.55, 6.05), kR = ease(t, 5.85, 6.16), kV = ease(t, 6.35, 6.85);
    const maoSac = repousoS.clone().lerp(P, kS * (1 - ease(t, 6.4, 6.9)));
    const maoSau = t < 6.35 ? peitoSaulo.clone().lerp(P, kR) : P.clone().lerp(peitoSaulo, kV);
    const rolo = t < 6.16 ? repousoS.clone().lerp(P, kS) : P.clone().lerp(peitoSaulo, kV);
    ROLO.visible = true; ROLO.position.copy(rolo).add(V3(0, 0, 0.06)); ROLO.rotation.set(0, 0, 0); ROLO.scale.setScalar(0.85);
    pessoa('sacerdote', ...SC, { e: 'focus', blink: false, look: -0.6, ...maoAte('sacerdote', -1, maoSac), armR: 0.3, bendR: -0.3 }, L);
    pessoa('saulo', ...SA, { e: t >= 6.16 ? 'angry' : 'focus', blink: false, look: 0.6, rubor: 0.8, armL: 0.3, bendL: -0.3, ...maoAte('saulo', 1, maoSau) }, L);
  } else if (t < 8.55) {
    // ——— 4 · "pra caçar quem era do caminho": Saulo aponta bravo com o rolo; os cristãos, com medo, recuam para trás da quina da casa ———
    ROLO.scale.setScalar(1);
    camAt([-1.05, 1.5, 8.2], [-1.05, 1.1, 0], 44);
    const ap = ease(t, 7.0, 7.35);
    pessoa('saulo', -0.1, 0.4, { e: 'angry', blink: false, look: -0.9, rubor: 1, ...misturaPose({ armL: 0.3, bendL: -0.3 }, { armL: 1.6, bendL: -0.05 }, ap), ...CARTA, pergaminho: 1, lacre: true }, L);
    pessoa('guarda1', 0.6, -1.3, { e: 'focus', blink: false, look: -0.8, ...SOLTO }, L);
    const k = ease(t, 7.55, 8.3), anda = t >= 7.55 && t < 8.3;
    // fuga de perfil, na frente da casa (z = 1,9): começam em 7,3, braços alternando, e saem de vista pela esquerda; a mãe puxa a criança pela mão
    const f = clamp((t - 7.3) / 1.2), dxf = -2.4 * f, corre = t >= 7.3, sw = Math.sin((t - 7.3) * 14);
    const braco = ph => ({ armL: 0.8 + 0.6 * Math.sin((t - 7.3) * 14 + ph), bendL: -1.1, armR: 0.8 - 0.6 * Math.sin((t - 7.3) * 14 + ph), bendR: -1.1 });
    const xc1 = -1.95 + dxf, xc2 = -1.45 + dxf, xcr = -1.0 + dxf;
    poe('cr2', xc2, 1.9); poe('crianca', xcr, 1.95);
    const MP = doCartao('cr2', 380, 620).lerp(doCartao('crianca', 220, 560), 0.5);
    pessoa('cr1', xc1, 1.9, { e: 'medo', blink: false, look: -0.9, ...(corre ? { ...braco(0), ...passo(t, 14), lean: -7 } : { ...PEITO_E, armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('cr2', xc2, 1.9, { e: 'medo', blink: false, look: 0.9, ...(corre ? { ...braco(1.5), ...passo(t, 14, 1), lean: -6 } : ROSTO), ...(corre ? maoAte('cr2', 1, MP) : {}) }, L);
    pessoa('crianca', xcr, 1.95, { e: 'medo', blink: false, look: -0.9, ...(corre ? { ...braco(3), ...passo(t, 15, 2), lean: -6, ...maoAte('crianca', -1, MP) } : MAOS) }, L);
  } else if (t < 11.6) {
    // ——— 5 · "em Damasco e levar algemado pra Jerusalém": na estrada (câmera fixa), Saulo e os guardas atravessam rumo a Damasco murada;
    //          em "algemado" o guarda ergue as algemas vazias; em "Jerusalém" Saulo aponta para trás (de onde vieram) ———
    camAt([EX - 0.05, 1.55, 8.6], [EX + 0.35, 1.75, -4], 42);
    const xs = xEstrada(t);
    const alg = ease(t, 9.75, 10.1), volta = ease(t, 10.5, 10.85);
    pessoa('saulo', xs, 0.4, { e: 'angry', blink: false, look: volta > 0.5 ? -0.8 : 0.6, rubor: 0.8, ...misturaPose({ armL: 0.3, bendL: -0.3 }, { armL: 1.45, bendL: -0.1 }, volta), ...CARTA, pergaminho: 1, lacre: true, ...passo(t, 7), lean: 2 }, L);
    pessoa('guarda1', xs - 0.65, -0.4, { e: 'focus', blink: B(3), look: 0.6, ...SOLTO, ...passo(t, 7, 1.2) }, L);
    const g2 = misturaPose({ armR: 0.3, bendR: -0.3 }, { armR: 1.25, bendR: -0.6 }, alg);
    pessoa('guarda2', xs + 0.65, -0.5, { e: 'focus', blink: B(4), look: -0.4, armL: 0.3, bendL: -0.3, ...g2, ...passo(t, 7, 2.4) }, L);
    // a mão direita do guarda 2 (ombro 386,455 + braço) no mundo
    const a1 = g2.armR, a2 = a1 + g2.bendR, hx = 386 + Math.sin(a1) * 120 + Math.sin(a2) * 120, hy = 455 + Math.cos(a1) * 120 + Math.cos(a2) * 120;
    const P = doCartao('guarda2', hx, hy - 6); P.z += 0.04;
    algemas(P, Math.sin(t * 7) * 0.5);
  } else if (t < 15.45) {
    // ——— 6 · "no meio da estrada, do nada, uma luz do céu explodiu em volta": eles entram e param (câmera fixa); a luz cresce em rampa atrás e acima;
    //          todos protegem os olhos; em "explodiu em volta" a claridade se abre no chão em volta deles ———
    const xs = xEstrada(t), anda = t < 13.0;
    if (t < 13.0) camAt([XS - 0.3, 1.6, 7.6], [XS - 0.3, 1.6, 0], 44);
    else camMove(t, 13.0, 15.3, [XS - 0.3, 1.6, 7.6], [XS, 1.35, 5.3], [XS - 0.3, 1.6, 0], [XS, 1.6, 0], 44);
    luzCeu(kL, V3(XS + 0.1, 6.2, -9), XS, -1.4, null, 0, ease(t, 14.3, 15.1));
    const viu = ease(t, 13.85, 14.3);
    const e = t >= 13.85 ? 'medo' : 'focus';
    pessoa('saulo', xs, 0.4, { e: t >= 13.85 ? 'medo' : 'angry', blink: false, look: 0, cima: viu, rubor: 0.8 * (1 - viu), ...misturaPose({ armL: 0.3, bendL: -0.3 }, PROTEGE, viu), ...CARTA, pergaminho: 1, lacre: true, ...(anda ? passo(t, 7) : {}), lean: -4 * viu }, L);
    pessoa('guarda1', xs - 0.65, -0.4, { e, blink: false, look: t >= 13.85 ? 0 : 0.6, cima: viu, ...misturaPose(SOLTO, { ...PROTEGE_D, armL: 0.3, bendL: -0.3 }, ease(t, 13.95, 14.4)), ...(anda ? passo(t, 7, 1.2) : {}) }, L);
    pessoa('guarda2', xs + 0.65, -0.5, { e, blink: false, look: t >= 13.85 ? 0 : 0.6, cima: viu, ...misturaPose(SOLTO, { ...PROTEGE, armR: 0.3, bendR: -0.3 }, ease(t, 14.0, 14.45)), ...(anda ? passo(t, 7, 2.4) : {}) }, L);
  } else if (t < 17.3) {
    // ——— 7 · "e ele caiu no chão": câmera mais alta; Saulo desce de joelhos com as mãos no chão (~0,5 s); o rolo cai da mão e quica no chão; os guardas recuam ———
    camAt([XS, 3.1, 4.0], [XS, 0.6, 0.3], 44);
    luzCeu(kL, V3(XS, 7.5, -10), XS, -1.4, null, 0, 1);
    const q = ease(t, 15.8, 16.15), mc = ease(t, 15.85, 16.15), ln = 20 * ease(t, 15.8, 16.15);
    poe('saulo', XS, 0.4);
    const solta = t >= 15.7;
    const bracos = t < 15.85 ? misturaPose({ ...PROTEGE, ...CARTA }, AMORT, ease(t, 15.62, 15.8)) : { maosChao: Math.max(0.001, mc) };
    if (solta) {   // o rolo sai da mão direita no ponto real dela e cai até o chão, com um quique pequeno
      const hm = maoD(misturaPose({ ...PROTEGE, ...CARTA }, AMORT, ease(15.7, 15.62, 15.8)), 0), P0 = doCartao('saulo', hm[0] - 10, hm[1] - 70), f = clamp((t - 15.7) / 0.42), y = f < 1 ? lerp(P0.y, 0.06, f * f) : 0.06 + Math.abs(Math.sin(clamp((t - 16.12) / 0.3) * Math.PI)) * 0.06 * (t < 16.42 ? 1 : 0);
      ROLO.visible = true; ROLO.position.set(lerp(P0.x, XS + 0.85, clamp((t - 15.7) / 0.7)), y, lerp(P0.z, 1.0, clamp((t - 15.7) / 0.7)) + 0.05); ROLO.rotation.set(0, 0.4 + clamp((t - 15.7) / 0.7) * 0.5, 0);
    }
    poeira(XS + 0.2, 0.4, 16.1, t);
    pessoa('saulo', XS, 0.4, { e: 'medo', blink: false, look: 0, cima: lerp(0.4, -0.6, q), ajoelhado: q, ...bracos, giroChao: ln, chaoDy: 500 * 0.35 * Math.sin(ln * Math.PI / 180), ...(solta ? {} : { pergaminho: 1, lacre: true }) }, L, 0.35 * Math.sin(ln * Math.PI / 180), -ln * Math.PI / 180);
    const rec = ease(t, 15.75, 16.4);
    pessoa('guarda1', XS - 0.6 - 0.1 * rec, -1.6, { e: 'medo', blink: false, look: 0.6, ...misturaPose(PROTEGE_D, MAOS, rec), lean: -5 * rec }, L);
    pessoa('guarda2', XS + 0.6 + 0.1 * rec, -1.65, { e: 'medo', blink: false, look: -0.6, ...misturaPose({ ...PROTEGE, armR: 0.3, bendR: -0.3 }, { ...PEITO, ...PEITO_E }, rec), lean: 5 * rec }, L);
  } else if (t < 19.55) {
    // ——— 8 · "e aí vem uma voz: Saulo, Saulo": câmera baixa; Saulo de joelhos, mãos no chão, ergue o rosto para a luz; anéis de luz saem do brilho no céu ———
    camMove(t, 17.3, 19.55, [XS, 0.95, 5.0], [XS, 0.95, 4.6], [XS, 1.75, 0], [XS, 1.8, 0], 48);
    luzCeu(kL, V3(XS, 5.4, -8), XS, -1.6, t - 17.2, VOZ(t), 1, 4.2, 0.75);
    ROLO.visible = true; ROLO.position.set(XS + 0.85, 0.06, 1.05); ROLO.rotation.set(0, 0.9, 0);
    const ol = ease(t, 17.5, 18.1);
    ROLO.position.set(XS + 0.85, 0.06, 1.05);
    pessoa('saulo', XS, 0.4, { e: 'medo', blink: false, look: 0, cima: lerp(-0.6, 1, ol), ajoelhado: 1, maosChao: 1, giroChao: 20 * (1 - ol), chaoDy: 500 * 0.35 * Math.sin(20 * (1 - ol) * Math.PI / 180) }, L, 0.35 * Math.sin(20 * (1 - ol) * Math.PI / 180), -20 * (1 - ol) * Math.PI / 180);
    pessoa('guarda1', XS - 1.25, -1.2, { e: 'medo', blink: false, look: Math.sin((t - 17.3) * 1.4) * 0.8, ...MAOS }, L);
    pessoa('guarda2', XS + 1.25, -1.3, { e: 'medo', blink: false, look: -Math.sin((t - 17.3) * 1.2) * 0.8, ...PEITO, ...PEITO_E }, L);
  } else if (t < 21.44) {
    // ——— 9 · "por que você me persegue?": plano médio; Saulo tira as mãos do chão e leva ao peito, olhando a luz; os anéis passam no alto ———
    camMove(t, 19.55, 21.44, [XS + 0.05, 1.2, 3.3], [XS + 0.05, 1.18, 3.05], [XS + 0.05, 1.12, 0], [XS + 0.05, 1.14, 0], 42);
    luzCeu(kL, V3(XS + 0.05, 4.3, -6), XS, -1.7, t - 17.2, VOZ(t), 0.5, 3.2, 0.6);
    const u = 1 - 2 * ease(t, 19.7, 20.3);
    pessoa('saulo', XS, 0.4, { e: 'medo', blink: false, look: 0, cima: 1, ajoelhado: 1, ...maosChaoAte(u, { ...PEITO, ...PEITO_E }) }, L);
  } else if (t < 24.13) {
    // ——— 10 · "ele, todo tremendo, pergunta quem era": close (outro ângulo); Saulo treme; na pergunta abre as mãos, falando com medo ———
    camMove(t, 21.44, 24.13, [XS + 0.5, 1.12, 2.3], [XS + 0.45, 1.1, 2.1], [XS + 0.05, 1.0, 0], [XS + 0.05, 1.0, 0], 40);
    luzCeu(kL, V3(XS - 0.4, 4.0, -5), XS, -1.7, null, 0, 0, 5, 0.6);
    const treme = Math.sin(t * 16) * 0.8;
    const pe = ease(t, 22.75, 23.1);
    pessoa('saulo', XS, 0.4, { e: fala(t, 22.88, 23.95, 'falaMedo', 'medo'), blink: false, look: 0, cima: 0.7, ajoelhado: 1, ...misturaPose({ ...PEITO, ...PEITO_E }, PEDE, pe), lean: treme, suor: true }, L);
  } else if (t < 26.96) {
    // ——— 11 · "e a voz manda na lata: sou Jesus…": câmera baixa; a luz grande no céu com anéis; em "Jesus" Saulo leva a mão ao peito, em choque ———
    camMove(t, 24.13, 26.96, [XS, 1.0, 3.0], [XS, 1.0, 2.8], [XS, 1.2, 0], [XS, 1.22, 0], 46);
    luzCeu(kL, V3(XS + 0.3, 3.9, -6), XS, -1.6, t - 24.2, VOZ(t), 0.5, 3.4, 0.6);
    ROLO.visible = true; ROLO.position.set(XS + 0.85, 0.06, 1.05); ROLO.rotation.set(0, 0.9, 0);
    const je = ease(t, 25.95, 26.35);
    pessoa('saulo', XS, 0.4, { e: t >= 25.95 ? 'choque' : 'medo', blink: false, look: 0, cima: 1, ajoelhado: 1, ...misturaPose(PEDE, { ...PEITO, ...PEITO_E }, je) }, L);
  } else if (t < 29.64) {
    // ——— 12 · "entra na cidade que vão te dizer o que fazer": ponto de vista de Saulo: a estrada leva ao portão de Damasco; os anéis da voz continuam no céu ———
    camMove(t, 26.96, 29.64, [XS - 0.6, 1.25, 3.0], [XS + 0.2, 1.4, -2.0], [CIDX, 2.6, CIDZ], [CIDX, 2.8, CIDZ], 40);
    luzCeu(kL * 0.6, V3(XS + 3.5, 9.5, -22), XS + 2, -14, t - 24.2, VOZ(t), 0, 4.2, 0.6); FEIXE.visible = CHAOLUZ.visible = false;
  } else if (t < 32.69) {
    // ——— 13 · "os que tavam com ele ouviram tudo, mas não viram ninguém": os guardas — um com a mão na orelha, o outro procurando; os dois olham em volta de mãos abertas ———
    camMove(t, 29.64, 32.69, [XS, 1.4, 5.3], [XS, 1.4, 5.0], [XS, 1.2, 0], [XS, 1.2, 0], 42);
    luzCeu(kL, V3(XS, 5.8, -9), XS, -2.2);
    ROLO.visible = true; ROLO.position.set(XS + 0.85, 0.06, 1.05); ROLO.rotation.set(0, 0.9, 0);
    const ou = ease(t, 30.35, 30.75) * (1 - ease(t, 31.5, 31.85)), nv = ease(t, 31.6, 32.0);
    const olha = Math.sin((t - 29.64) * 2.2);
    pessoa('saulo', XS, 0.4, { e: 'medo', blink: false, look: 0, cima: 0.8, ajoelhado: 1, ...PEITO, ...PEITO_E }, L);
    pessoa('guarda1', XS - 0.72, -0.35, { e: 'confuso', blink: false, look: olha * 0.9, ...misturaPose(misturaPose(SOLTO, { ...ik(-1, 140, 300), armR: 0.3, bendR: -0.3 }, ou), PEDE, nv) }, L);
    pessoa('guarda2', XS + 0.72, -0.4, { e: 'confuso', blink: false, look: -olha * 0.9, ...misturaPose(MAOS, PEDE, nv) }, L);
  } else if (t < 35.15) {
    // ——— 14 · "e quando Saulo levantou e abriu os olhos…": de joelhos e olhos fechados, ele se levanta (~0,55 s); em "abriu" os olhos abrem e procuram em volta ———
    camMove(t, 32.69, 35.15, [XS, 1.25, 3.9], [XS, 1.35, 3.7], [XS, 0.95, 0], [XS, 1.1, 0], 42);
    luzCeu(kL, V3(XS, 5.4, -9), XS, -2.2);
    ROLO.visible = true; ROLO.position.set(XS + 0.85, 0.06, 1.05); ROLO.rotation.set(0, 0.9, 0);
    const up = 1 - ease(t, 33.55, 34.1), ab = ease(t, 34.0, 34.45);
    const proc = t > 34.5 ? Math.sin((t - 34.5) * 4.2) * 0.8 : 0;
    pessoa('saulo', XS, 0.4, { e: t < 34.0 ? 'cego' : 'abrindoCego', abre: ab, blink: false, look: proc, ajoelhado: up, ...misturaPose({ ...PEITO, ...PEITO_E }, PEDE, ease(t, 34.4, 34.9)), lean: 4 * Math.sin(Math.PI * clamp((t - 33.55) / 0.55)) }, L);
  } else if (t < 36.11) {
    // ——— 15 · "nada": o ponto de vista dele — a estrada escurece até quase preto (rampa única de 0,6 s) ———
    camAt([XS + 0.1, 1.6, 0.6], [XS + 1.5, 1.5, -12], 44);
    VEU.visible = true; VEU.material.opacity = ease(t, 35.2, 35.75);
  } else if (t < 37.4) {
    // ——— 16 · "cegueira total": close; olhos fechados, sobrancelhas de preocupação, mãos tateando no ar ———
    camMove(t, 36.11, 37.4, [XS, 1.48, 2.5], [XS, 1.48, 2.3], [XS, 1.3, 0], [XS, 1.3, 0], 40);
    VEU.visible = true; VEU.material.opacity = 0.4 * (1 - ease(t, 36.11, 36.6));
    pessoa('saulo', XS, 0.4, { e: 'cego', blink: false, look: 0, ...TATEIA(t) }, L);
  } else if (t < 38.2) {
    // ——— 17a · "tiveram que levar ele": close nas mãos; a mão do guarda encontra a mão de Saulo, que tateava, e a segura ———
    camAt([XS + 0.42, 1.0, 1.9], [XS + 0.42, 0.85, 0.35], 40);
    poe('saulo', XS, 0.4); poe('guarda1', XS + 0.8, 0.3);
    const pega = ease(t, 37.5, 37.85), P = V3(XS + 0.45, 0.80 + 0.03 * Math.sin(Math.PI * pega), 0.4);
    const tat = { armR: 1.15 - Math.sin(t * 3.2) * 0.12, bendR: -0.95 };
    const maoS = misturaPose({ armL: 1.2, bendL: -0.9, ...tat }, { armL: 1.2, bendL: -0.9, ...maoAte('saulo', 1, P) }, pega);
    pessoa('saulo', XS, 0.4, { e: 'cego', blink: false, look: 0, ...maoS }, L);
    const maoG = misturaPose({ armL: 0.3, bendL: -0.3 }, maoAte('guarda1', -1, P), ease(t, 37.4, 37.85));
    pessoa('guarda1', XS + 0.8, 0.3, { e: 'sad', blink: false, look: -0.8, ...maoG, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 39.05) {
    // ——— 17b · "pela mão": câmera fixa; o guarda vai na frente e leva Saulo pela mão, atravessando o quadro ———
    const xs = lerp(XS - 0.39, XS + 0.66, clamp((t - 38.2) / 0.85));
    camAt([XS + 0.35, 1.3, 7.3], [XS + 0.35, 1.0, 0], 44);
    poe('saulo', xs, 0.4); poe('guarda1', xs + 0.85, 0.3);
    const P = V3(xs + 0.43, 1.0, 0.4);
    pessoa('saulo', xs, 0.4, { e: 'cego', blink: false, look: 0, armL: 1.2 + Math.sin(t * 3.2) * 0.1, bendL: -0.9, ...maoAte('saulo', 1, P), ...passo(t, 8) }, L);
    pessoa('guarda1', xs + 0.85, 0.3, { e: 'sad', blink: false, look: -0.8, ...maoAte('guarda1', -1, P), armR: 0.3, bendR: -0.3, ...passo(t, 8, 1) }, L);
  } else if (t < 41.95) {
    // ——— 18 · "e ele ficou três dias sem comer nem beber": três passagens completas do sol pela janela (T = 1,03 s); o quarto só escurece até 35%;
    //          uma postura por dia, com cortes de ângulo: oração → cabeça baixa (em "sem comer" afasta o prato) → deitado na esteira ———
    const T = 3.1 / 3, ph = (t - 38.85) / T - 0.25, d = 0.5 + 0.5 * Math.cos(ph * Math.PI * 2);
    const Lq = ambiente(AMB.noite, AMB.casa, 0.35 + 0.65 * d);
    JANELA.material.color.set(mixc('#0c1230', '#a8dcff', d));
    LAMP_Q.intensity = lerp(1.6, 0.3, d);
    const fd = ((ph % 1) + 1) % 1, dia = fd < 0.25 || fd >= 0.75, fs = dia ? (fd < 0.25 ? fd + 0.25 : fd - 0.75) / 0.5 : (fd - 0.25) / 0.5;
    const astro = dia ? ASTRO_SOL : ASTRO_LUA; astro.visible = true; astro.position.set(QX + 0.45 + lerp(-0.5, 0.5, fs), 2.15 + Math.sin(fs * Math.PI) * 0.2 - 0.12, -1.405);
    if (t < 39.9) {
      camMove(t, 39.05, 39.9, [QX + 0.75, 1.4, 4.3], [QX + 0.75, 1.38, 4.1], [QX + 0.75, 1.1, -0.6], [QX + 0.75, 1.1, -0.6], 44);
      pessoa('saulo', QX + 0.45, -0.4, { e: 'cego', blink: false, look: 0, cima: 0.3, sentado: 1, ...ORA }, Lq);
    } else if (t < 40.92) {
      camMove(t, 39.9, 40.92, [QX + 1.35, 1.25, 3.4], [QX + 1.35, 1.25, 3.25], [QX + 0.9, 1.0, -0.6], [QX + 0.9, 1.0, -0.6], 42);
      poe('saulo', QX + 0.45, -0.4);
      const afasta = ease(t, 40.2, 40.5) * (1 - ease(t, 40.65, 40.9)), em = ease(t, 40.35, 40.55);
      PRATO.position.x = QX + 1.0 + 0.16 * em;
      const alvo = V3(QX + 1.0 + 0.16 * em - 0.13, 0.66, -0.75);
      const mD = maoAte('saulo', 1, alvo, 150);
      pessoa('saulo', QX + 0.45, -0.4, { e: 'cego', blink: false, look: 0.3 * afasta, cima: 0, sentado: 1, ...misturaPose(MAOS, { ...MAOS, ...mD }, afasta), lean: 6 * (1 - afasta) + 3 }, Lq);
    } else {
      camMove(t, 40.92, 41.95, [QX + 0.2, 2.2, 3.9], [QX + 0.2, 2.15, 3.7], [QX + 0.2, 0.2, 0.0], [QX + 0.2, 0.2, 0.0], 44);
      pessoa('saulo', QX + 1.1, 0.05, { e: 'cego', blink: false, look: 0, semSombra: true, ...SOLTO, travesseiro: '#c8a060', cobertor: '#8a6a9a' }, Lq, 0.33, Math.PI / 2);
    }
  } else if (t < 44.0) {
    // ——— 19 · "aí entra Ananias, que recebe uma visão": no pátio da casa dele, Ananias ora de joelhos; em "visão" uma luz cresce no céu atrás dele, e ele olha para cima ———
    L = ambiente(AMB.tarde);
    camMove(t, 41.95, 44.0, [AN_X, 2.1, 3.7], [AN_X, 2.05, 3.4], [AN_X, 1.0, -0.4], [AN_X, 1.1, -0.4], 46);
    const kv = ease(t, 43.3, 44.3);
    luzCeu(kv * 0.8, V3(AN_X + 0.4, 2.75, -6.5), AN_X + 0.3, -4.2, t - 43.9, VOZ_A(t), 0, 3.0, 0.6);
    pessoa('ananias', AN_X, -0.4, { e: t >= 43.5 ? 'surprised' : 'calmo', blink: false, look: 0, cima: ease(t, 43.5, 43.9), ajoelhado: 1, ...ORA }, L);
  } else if (t < 46.48) {
    // ——— 20 · "tipo: vai na rua Direita, na casa de Judas": a rua longa e reta de Damasco; a câmera desce a rua e vira para a porta azul da casa de Judas ———
    camMove(t, 44.0, 45.3, [RX, 1.7, 6.0], [RX, 1.65, -1.0], [RX, 1.5, -40], [RX + 0.6, 1.4, -30], 44);
    if (t >= 45.3) camMove(t, 45.3, 46.05, [RX, 1.65, -1.0], [RX - 0.3, 1.5, JZ + 3.4], [RX + 0.6, 1.4, -30], [RX + 2.0, 1.15, JZ], 44);
  } else if (t < 47.68) {
    // ——— 21 · "que Saulo tá orando": dentro da casa, Saulo de joelhos, de olhos fechados, orando ———
    L = ambiente(AMB.casa); LAMP_Q.intensity = 0.4;
    camMove(t, 46.48, 47.68, [QX + 0.45, 1.3, 3.0], [QX + 0.45, 1.28, 2.7], [QX + 0.45, 1.0, -0.4], [QX + 0.45, 1.0, -0.4], 42);
    pessoa('saulo', QX + 0.45, -0.4, { e: 'cego', blink: false, look: 0, cima: 0.3, sentado: 1, ...ORA }, L);
  } else if (t < 50.3) {
    // ——— 22 · "e Ananias quase trava porque, né": plano mais fechado; Ananias arregala os olhos, ergue as palmas à frente do peito e congela, tremendo ———
    L = ambiente(AMB.tarde);
    camMove(t, 47.68, 50.3, [AN_X + 0.4, 1.75, 2.6], [AN_X + 0.35, 1.72, 2.4], [AN_X, 0.85, -0.4], [AN_X, 0.85, -0.4], 42);
    luzCeu(0.6, V3(AN_X - 0.5, 2.6, -6.5), AN_X - 0.3, -4.2, t - 43.9, VOZ_A(t) * (1 - ease(t, 47.0, 47.9)), 0, 3.2);
    const tr = ease(t, 48.5, 48.85);
    pessoa('ananias', AN_X, -0.4, { e: 'medo', blink: false, look: 0, cima: 0.3 * (1 - tr), ajoelhado: 1, ...misturaPose(ORA, NAO, tr), lean: -3 * tr + (t > 48.85 ? Math.sin(t * 30) * 0.8 : 0) }, L);
  } else if (t < 52.64) {
    // ——— 23 · "todo mundo sabia o terror que esse nome carregava": na praça de Damasco, os cristãos cochicham com medo; em "terror" um cobre a boca, a criança se agarra ———
    camMove(t, 50.3, 52.64, [SX + 0.1, 1.35, 4.2], [SX + 0.1, 1.33, 3.9], [SX + 0.1, 1.15, 0], [SX + 0.1, 1.15, 0], 42);
    const te = ease(t, 50.8, 51.15);
    pessoa('cr2', SX - 0.55, -0.1, { e: 'medo', blink: false, look: 0.9, cochicha: true, armL: 0.3, bendL: -0.3 }, L);
    pessoa('cr1', SX + 0.3, -0.2, { e: te > 0 ? 'choque' : 'medo', blink: false, look: -0.6, ...(te > 0.5 ? { maoBoca: true } : misturaPose(SOLTO, { armR: 1.3, bendR: -2.0 }, te * 2)), armL: 0.3, bendL: -0.3 }, L);
    pessoa('crianca', SX + 0.85, 0.05, { e: 'medo', blink: false, look: -0.9, ...misturaPose(MAOS, ROSTO, te) }, L);
  } else if (t < 54.4) {
    // ——— 24 · "mas Ananias vai mesmo assim": câmera fixa; Ananias, firme, atravessa a praça a passos decididos ———
    const xa = lerp(SX - 0.55, SX + 0.55, clamp((t - 52.64) / 1.76));
    camAt([SX, 1.45, 7.6], [SX, 1.15, 0], 44);
    pessoa('ananias', xa, 0.3, { e: 'corajoso', blink: false, look: 0.7, ...SOLTO, ...passo(t, 7), lean: 3 }, L);
  } else if (t < 57.0) {
    // ——— 25 · "põe as mãos nele e fala que Jesus mandou": no quarto; Ananias, de pé, põe a mão na cabeça de Saulo (sentado) e fala com calma ———
    L = ambiente(AMB.casa); LAMP_Q.intensity = 0.4;
    camMove(t, 54.4, 57.0, [QX + 0.08, 1.35, 4.9], [QX + 0.08, 1.33, 4.6], [QX + 0.08, 1.05, -0.4], [QX + 0.08, 1.05, -0.4], 42);
    const SA = [QX + 0.45, -0.4], AN = [QX - 0.32, -0.15];
    poe('saulo', ...SA); poe('ananias', ...AN);
    CANTARO.visible = true; CANTARO.position.set(QX - 0.02, 0, 0.25);
    const im = ease(t, 54.45, 54.85);
    const cab = doCartao('saulo', 292, 132 + 150);
    const ombro = doCartao('ananias', 386, 455), repouso = doCartao('ananias', 360, 640);
    const mao = repouso.clone().lerp(cab, im);
    const de = paraCartao('saulo', ombro), ate = paraCartao('saulo', mao); de[1] -= 150; ate[1] -= 150;
    pessoa('saulo', ...SA, { e: 'cego', blink: false, look: 0, sentado: 1, ...ORA, maoAlheia: im > 0.02 ? { de, ate, pele: ELENCO.ananias.pele, manga: ELENCO.ananias.manto, topo: true } : undefined }, L);
    pessoa('ananias', ...AN, { e: fala(t, 55.52, 56.75, 'falaCalmo', 'calmo'), blink: false, look: 0.7, armL: 0.3, bendL: -0.3, ...(im > 0.02 ? { semBraco: 'd' } : { armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 61.68) {
    // ——— 26 · "e na mesma hora caem 'escamas' dos olhos de Saulo e ele volta a ver": close do rosto; floquinhos claros caem dos olhos; os olhos abrem ———
    L = ambiente(AMB.casa); LAMP_Q.intensity = 0.4;
    camMove(t, 57.0, 61.68, [QX + 0.45, 1.18, 1.75], [QX + 0.45, 1.18, 1.55], [QX + 0.45, 1.1, -0.4], [QX + 0.45, 1.1, -0.4], 40);
    poe('saulo', QX + 0.45, -0.4); poe('ananias', QX - 0.32, -0.15);
    const sai = 1 - ease(t, 57.2, 57.75);
    const cab = doCartao('saulo', 292, 132 + 150), ombro = doCartao('ananias', 386, 455), repouso = doCartao('ananias', 360, 640);
    const de = paraCartao('saulo', ombro), ate = paraCartao('saulo', repouso.clone().lerp(cab, sai)); de[1] -= 150; ate[1] -= 150;
    const esc = clamp((t - 58.3) / 1.9), ab = ease(t, 60.45, 60.75);
    glow(QX + 0.45, 1.25, -1.2, 2.6, 0.35 * ease(t, 60.4, 61.2));
    pessoa('saulo', QX + 0.45, -0.4, { e: 'abrindo', abre: ab, blink: false, look: 0, cima: 0.2 * ab, sentado: 1, ...ORA, escamas: esc, maoAlheia: sai > 0.02 ? { de, ate, pele: ELENCO.ananias.pele, manga: ELENCO.ananias.manto, topo: true } : undefined }, L);
  } else if (t < 63.56) {
    // ——— 27+28 · "ele levanta, é batizado": mesma câmera; Saulo se levanta e se inclina; Ananias pega o cântaro do chão (62,0–62,4),
    //          ergue acima do turbante, inclina e derrama na cabeça dele; gotas descem pelo rosto ———
    L = ambiente(AMB.casa); LAMP_Q.intensity = 0.4;
    camMove(t, 62.35, 62.85, [QX + 0.1, 1.35, 5.0], [QX + 0.06, 1.6, 3.6], [QX + 0.1, 1.12, -0.4], [QX + 0.06, 1.35, -0.4], 42);
    const SA = [QX + 0.45, -0.4], AN = [QX - 0.32, -0.15];
    poe('saulo', ...SA); poe('ananias', ...AN);
    const lv = ease(t, 61.84, 62.35), inc = ease(t, 62.4, 62.7), lnS = -10 * inc;
    // ponto de pegar: cântaro no chão, à direita de Ananias
    const pega = ease(t, 62.0, 62.2), ergue = ease(t, 62.25, 62.6), tilt = ease(t, 62.6, 62.85), derr = ease(t, 62.8, 63.0);
    const temJarro = t >= 62.22;
    if (!temJarro) { CANTARO.visible = true; CANTARO.position.set(QX - 0.02, 0, 0.25); }
    // alvo do jato: o alto do turbante de Saulo (girado pela inclinação), no cartão de Ananias
    const a = lnS * Math.PI / 180, hx = 300 + (130 - 975) * -Math.sin(a), hy = 975 + (130 - 975) * Math.cos(a);
    const [ax, ay] = paraCartao('ananias', doCartao('saulo', hx, hy));
    const jarro = temJarro ? { jarroAgua: lerp(0.15, 1.75, tilt), jarroY: lerp(880, 95, ergue), derrama: derr, aguaX: ax, aguaY: ay + 75, fase: t } : {};
    const maoPega = misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 440, 880) }, pega);
    pessoa('ananias', ...AN, { e: 'alegre', blink: false, look: 0.8, ...(temJarro ? {} : maoPega), ...jarro, lean: 12 * pega * (1 - ergue) }, L);
    pessoa('saulo', ...SA, { e: inc > 0.5 ? 'serenoSorri' : 'alegre', blink: false, look: 0, sentado: 1 - lv, ...misturaPose(misturaPose(ORA, SOLTO, lv), ORA, inc), lean: 8 * Math.sin(Math.PI * lv) * (1 - inc) + lnS, pingos: derr > 0.5 ? t * 1.3 : undefined }, L);
  } else if (t < 65.44) {
    // ——— 29 · "come, recupera as forças": de joelhos, Saulo leva o pão à boca; depois se levanta e mostra os braços fortes, alegre ———
    L = ambiente(AMB.casa); LAMP_Q.intensity = 0.4;
    camMove(t, 63.56, 65.44, [QX + 0.45, 1.3, 4.2], [QX + 0.45, 1.3, 4.0], [QX + 0.45, 1.0, -0.4], [QX + 0.45, 1.05, -0.4], 42);
    const boca = ease(t, 63.6, 63.85) * (1 - ease(t, 64.0, 64.25)), up = ease(t, 64.2, 64.7), fo = ease(t, 64.75, 65.05);
    const bracoD = misturaPose({ armR: 0.6, bendR: -1.6 }, ik(1, 330, 395), boca);
    pessoa('saulo', QX + 0.45, -0.4, { e: fala(t, 63.9, 64.35, 'falaAlegre', 'alegre'), blink: false, look: 0, ajoelhado: 1 - up, ...misturaPose({ armL: 0.3, bendL: -0.3, ...bracoD }, FORTE, fo), pao: 'metade', paoEsc: 1.5, lean: 5 * Math.sin(Math.PI * up) }, L);
  } else if (t < 67.15) {
    // ——— 30 · "e fica com o pessoal de Damasco": na praça, Saulo no meio dos cristãos, todos alegres ———
    camMove(t, 65.44, 67.15, [SX, 1.45, 4.7], [SX, 1.45, 4.45], [SX, 1.1, -1.2], [SX, 1.1, -1.2], 46);
    if (false) pessoa('cr2', SX - 0.65, -2.1, { e: 'alegre', blink: B(6), look: 0.3, ...ABRE }, L);
    if (false) pessoa('povo2', SX + 0.65, -2.15, { e: 'alegre', blink: B(7), look: -0.3, ...PEITO_E, armR: 0.3, bendR: -0.3 }, L);
    pessoa('ananias', SX - 0.85, -1.3, { e: 'alegre', blink: B(8), look: 0.6, ...SOLTO }, L);
    pessoa('cr1', SX + 0.85, -1.3, { e: 'alegre', blink: B(9), look: -0.6, ...SOLTO }, L);
    pessoa('saulo', SX, -1.0, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, ABRE, ease(t, 65.6, 66.0)) }, L);
  } else if (t < 71.96) {
    // ——— 31 · "o mais doido é sentir que uma vida inteira pode virar do avesso num instante": Saulo olha o rolo lacrado das cartas;
    //          em "virar do avesso" ele baixa o braço e o deixa cair no chão; em "num instante" abre as mãos, sorrindo ———
    L = ambiente(AMB.tarde);
    const SPX = SX + 2.4;
    camMove(t, 67.15, 71.96, [SPX, 1.35, 4.6], [SPX, 1.35, 4.3], [SPX, 1.1, 0], [SPX, 1.1, 0], 42);
    poe('saulo', SPX, 0);
    const baixa = ease(t, 69.6, 69.95), solta = t >= 69.95, ab = ease(t, 70.7, 71.15);
    if (solta) { const hm = maoD(misturaPose(CARTA, { armR: 0.35, bendR: -0.4 }, 1)), P0 = doCartao('saulo', hm[0] - 10, hm[1] - 70), f = clamp((t - 69.95) / 0.38); ROLO.visible = true; ROLO.position.set(lerp(P0.x, SPX + 0.55, f), f < 1 ? lerp(P0.y, 0.06, f * f) : 0.06 + Math.abs(Math.sin(clamp((t - 70.33) / 0.28) * Math.PI)) * 0.05 * (t < 70.61 ? 1 : 0), lerp(P0.z, 0.55, f) + 0.05); ROLO.rotation.set(0, 0.3 + f * 0.6, 0); }
    const bD = solta ? misturaPose({ armR: 0.25, bendR: -0.2 }, { armR: 1.0, bendR: -0.3 }, ab) : misturaPose(CARTA, { armR: 0.35, bendR: -0.4 }, baixa);
    pessoa('saulo', SPX, 0, { e: t < 69.84 ? 'calmo' : 'alegre', blink: false, look: t < 69.6 ? 0.3 : 0, ...misturaPose({ armL: 0.3, bendL: -0.3 }, { armL: 1.0, bendL: -0.3 }, ab), armR: bD.armR, bendR: bD.bendR, ...(solta ? {} : { pergaminho: 1, lacre: true }) }, L);
  } else {
    // ——— 32 · "como se a luz tivesse acertado por dentro também": close; mão no peito, uma luz quente acende no peito (rampa), sorriso em paz ———
    L = ambiente(AMB.tarde);
    const SPX = SX + 2.4;
    camMove(t, 71.96, DUR, [SPX, 1.45, 3.0], [SPX, 1.45, 2.6], [SPX, 1.25, 0], [SPX, 1.27, 0], 40);
    ROLO.visible = true; ROLO.position.set(SPX + 0.55, 0.06, 0.6); ROLO.rotation.set(0, 0.9, 0);
    const lz = ease(t, 72.2, 73.6);
    glow(SPX, 1.5, -1.5, 3.2, 0.3 * lz);
    pessoa('saulo', SPX, 0, { e: t < 72.2 ? 'alegre' : 'serenoSorri', blink: false, look: 0, ...misturaPose({ armL: 1.0, bendL: -0.3, armR: 0.3, bendR: -0.3 }, { ...PEITO, armL: 0.3, bendL: -0.3 }, ease(t, 71.96, 72.4)), brilhoPeito: lz }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), c.roll);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
