// 050 · A mulher pecadora unge os pés de Jesus (Lucas 7:36-50) — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (047_mulher-pecadora-unge-jesus.mp3, 76,08 s).
// Base: 049-joao14 (sala, mesa, ladoE/ladoD, AUDIT) e 047-diaconos. Deus só como luz. Sem pisca-pisca. A mulher é mostrada com delicadeza e compaixão.
// Lugares: a rua e a casa de Simão (x = 240), a sala de Simão (x = 400) e o quadro ilustrado da parábola (x = -200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 76.9;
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
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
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
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);

// ——— A CIDADE (x = 240): muralha, casas ao fundo, a rua e a casa de Simão (porta, bacia e jarro vazios ao lado da porta) ———
const CDX = 240;
const HX = CDX - 8.2, HZ = -3.6;   // a casa de Simão (fachada em z = HZ + 1.5, porta em x = HX - 0.9)
const PORTA_X = HX - 0.9, PORTA_Z = HZ + 1.52;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#c8b080', 40) })), CDX, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 5, 2), toon('#b8a080')), CDX, 2.5, -40, 0.06);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(box(3, 7.5, 3), toon('#c0a888')), CDX - 35 + i * 10, 3.75, -39.5, 0.06);
  for (let i = 0; i < 18; i++) { const x = CDX - 30 + i * 3.4, h = 3 + rnd(i * 5) * 3; casa(x, -44 - rnd(i) * 3, 3, h + 3, 3, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  for (const [x, z, w, h, c] of [[-14, -9, 4, 4.2, '#efe4cc'], [-3.5, -10, 4.5, 5, '#e6dcc4'], [1.5, -11, 4, 3.6, '#f2e8d4'], [6.5, -9.5, 4.2, 4.6, '#efe4cc'], [11.5, -10, 4, 3.8, '#e6dcc4'], [-18.5, -10, 4, 4.6, '#f2e8d4']]) casa(CDX + x, z, w, h, 3, c);
  // a casa de Simão: grande, dois andares, porta de madeira, faixa de pedra, janelas
  add(scene, new THREE.Mesh(box(5.2, 4.8, 3), toon('#ecdcbc', { map: barro })), HX, 2.4, HZ, 0.05);
  add(scene, new THREE.Mesh(box(5.4, 0.24, 3.2), toon('#b8925a')), HX, 4.92, HZ, 0.03);
  add(scene, new THREE.Mesh(box(1.25, 2.1, 0.1), toon('#3a2618')), PORTA_X, 1.05, PORTA_Z, 0.03);   // o vão escuro da porta
  add(scene, new THREE.Mesh(box(1.55, 0.18, 0.2), toon('#8a5a34')), PORTA_X, 2.18, PORTA_Z + 0.04, 0.02);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.16, 2.2, 0.2), toon('#8a5a34')), PORTA_X + s * 0.7, 1.1, PORTA_Z + 0.04, 0.02);
  add(scene, new THREE.Mesh(box(5.25, 0.14, 0.12), toon('#b8925a')), HX, 2.5, PORTA_Z, 0.02);
  for (const dx of [0.6, 1.8]) add(scene, new THREE.Mesh(box(0.8, 0.9, 0.08), new THREE.MeshBasicMaterial({ color: '#5a4030' })), HX + dx, 3.55, PORTA_Z, 0.03);
  for (const [x, z] of [[-11.5, -6], [3.5, -6.5], [-1, -6], [9, -6]]) palmeira(CDX + x, z, 4.4);
  for (const [x, z] of [[-4.6, -2.6], [4.2, -3.4], [12, -3]]) rocha(CDX + x, z, 0.45, Math.round(x * 3), 0.6);
}
// a bacia e o jarro ao lado da porta: VAZIOS (fundo seco, folhinhas secas), ninguém usou
const BACIA = new THREE.Group(); scene.add(BACIA); BACIA.position.set(PORTA_X + 2.05, 0, PORTA_Z + 0.75);
{
  const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector2(0.12 + 0.24 * Math.sin(k * Math.PI / 2), k * 0.2)); }
  const b = add(BACIA, new THREE.Mesh(new THREE.LatheGeometry(pts, 24), toon('#b8683a', { side: THREE.DoubleSide })), 0, 0, 0, 0);
  add(BACIA, new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 28), toon('#8a4a2a')), 0, 0.2, 0, 0).rotation.x = Math.PI / 2;
  add(BACIA, new THREE.Mesh(new THREE.CircleGeometry(0.13, 20), toon('#d8b890')), 0, 0.012, 0, 0).rotation.x = -Math.PI / 2;   // o fundo seco
  for (let i = 0; i < 3; i++) add(BACIA, new THREE.Mesh(esfera(0.035, 8, 6), toon('#b08a4a')), -0.06 + i * 0.06, 0.02, (i % 2) * 0.05, 0).scale.set(1.6, 0.3, 0.8);
  const jp = []; for (let i = 0; i <= 14; i++) { const k = i / 14; jp.push(new THREE.Vector2(0.07 + 0.11 * Math.sin(k * Math.PI) * (k < 0.8 ? 1 : 0.5) + (k > 0.85 ? 0.02 : 0), k * 0.55)); }
  add(BACIA, new THREE.Mesh(new THREE.LatheGeometry(jp, 20), toon('#c87a48')), -0.5, 0, -0.15, 0);
  add(BACIA, new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 20), toon('#9a5a32')), -0.5, 0.55, -0.15, 0).rotation.x = Math.PI / 2;
  // a toalha dobrada, intocada, num banquinho
  add(BACIA, new THREE.Mesh(box(0.42, 0.3, 0.3), toon('#8a6a48')), 0.62, 0.15, -0.1, 0.02);
  add(BACIA, new THREE.Mesh(box(0.34, 0.08, 0.24), toon('#f2ead8')), 0.62, 0.34, -0.1, 0.015);
}

// ——— A SALA DE SIMÃO (x = 400): paredes com nichos, porta no fundo (à esquerda), janela, mesa baixa, Jesus na cabeceira ———
const SX = 400, MZ0 = -4.65, MZ1 = -2.35, MW = 0.92, MH = 0.56, ZF = -7.2;   // ZF: parede do fundo
const SEAT = { jesus: [0, -5.0] };
const DOOR_X = SX - 1.7;
const parede = textura('#e0c89c', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
let PAREDE_E, PAREDE_D, FUNDO = [];
{
  add(scene, new THREE.Mesh(box(12, 0.06, 18), toon('#ffffff', { map: chaoTx('#a88a68', 6) })), SX, 0.0, -1, 0);
  // parede do fundo com o vão da porta (à esquerda) e a janela (à direita)
  const dl = DOOR_X - 0.62, dr = DOOR_X + 0.62, wl = SX - 3.5, wr = SX + 3.5;
  FUNDO.push(add(scene, new THREE.Mesh(box(dl - wl, 4.4, 0.3), toon('#ffffff', { map: parede })), (wl + dl) / 2, 2.2, ZF, 0.04));
  FUNDO.push(add(scene, new THREE.Mesh(box(wr - dr, 4.4, 0.3), toon('#ffffff', { map: parede })), (dr + wr) / 2, 2.2, ZF, 0.04));
  FUNDO.push(add(scene, new THREE.Mesh(box(1.24, 2.1, 0.3), toon('#ffffff', { map: parede })), DOOR_X, 3.35, ZF, 0.04));
  for (const s of [-1, 1]) FUNDO.push(add(scene, new THREE.Mesh(box(0.14, 2.36, 0.36), toon('#8a5a34')), DOOR_X + s * 0.66, 1.15, ZF, 0.02));
  FUNDO.push(add(scene, new THREE.Mesh(box(1.46, 0.16, 0.36), toon('#8a5a34')), DOOR_X, 2.33, ZF, 0.02));
  // lá fora, pela porta: o pátio claro do fim de tarde
  FUNDO.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(6, 5), new THREE.MeshBasicMaterial({ color: '#f6d6a0', fog: false })), DOOR_X, 2.2, ZF - 2.2, 0));
  FUNDO.push(add(scene, new THREE.Mesh(box(6, 0.05, 2.4), toon('#d8b888')), DOOR_X, 0.0, ZF - 1.2, 0));
  for (const s of [-1, 1]) { PAREDE_E = s < 0 ? add(scene, new THREE.Mesh(box(0.3, 4.4, 15.4), toon('#ffffff', { map: parede })), SX - 3.35, 2.2, 0.35, 0.04) : PAREDE_E;
    if (s > 0) PAREDE_D = add(scene, new THREE.Mesh(box(0.3, 4.4, 15.4), toon('#ffffff', { map: parede })), SX + 3.35, 2.2, 0.35, 0.04); }
  add(scene, new THREE.Mesh(box(7, 4.6, 0.3), toon('#ffffff', { map: parede })), SX, 2.3, 7.9, 0.04);
  add(scene, new THREE.Mesh(box(7, 0.2, 15.6), toon('#6a4a30')), SX, 4.5, 0.3, 0);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(box(6.8, 0.18, 0.22), toon('#5a3a22')), SX, 4.32, -6.6 + i * 2, 0.02);
  // a janela do fundo: céu do fim de tarde
  FUNDO.push(add(scene, new THREE.Mesh(box(1.3, 1.3, 0.1), toon('#6a4a30')), SX + 1.6, 2.45, ZF + 0.18, 0.03));
  FUNDO.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshBasicMaterial({ color: '#f0b070', fog: false })), SX + 1.6, 2.45, ZF + 0.25, 0));
  FUNDO.push(add(scene, new THREE.Mesh(box(0.06, 1.05, 0.04), toon('#6a4a30')), SX + 1.6, 2.45, ZF + 0.28, 0));
  // tapetes
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.1, 0.04, 3.2), toon(s < 0 ? '#a84a3a' : '#3a6a8a')), SX + s * 0.8, 0.03, (MZ0 + MZ1) / 2, 0);
  add(scene, new THREE.Mesh(box(2.4, 0.04, 2.0), toon('#a87a2a')), SX, 0.03, -5.6, 0);
  // a mesa (baixa, com toalha)
  const mz = (MZ0 + MZ1) / 2, ml = MZ1 - MZ0;
  add(scene, new THREE.Mesh(box(MW, 0.08, ml), toon('#8a5a34')), SX, MH - 0.04, mz, 0.03);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(scene, new THREE.Mesh(box(0.08, MH - 0.08, 0.08), toon('#6a4228')), SX + dx * (MW / 2 - 0.08), (MH - 0.08) / 2, mz + dz * (ml / 2 - 0.1), 0.02);
  add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, ml - 0.1), toon('#f2ead8')), SX, MH + 0.005, mz, 0);
  for (const sd of [-1, 1]) add(scene, new THREE.Mesh(box(0.02, MH - 0.06, ml), toon('#e2d4b4')), SX + sd * (MW / 2 + 0.01), (MH - 0.06) / 2 + 0.02, mz, 0.012);
  // "tudo arrumadinho": pães, frutas, copos e pratos alinhados
  for (const z of [-4.0, -2.9]) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), toon('#d89a4a')), SX - 0.12, MH + 0.06, z, 0.015).scale.set(1, 0.5, 1); add(scene, new THREE.Mesh(esfera(0.11, 14, 10), toon('#c8883a')), SX + 0.14, MH + 0.05, z + 0.3, 0.015).scale.set(1, 0.5, 1); }
  add(scene, new THREE.Mesh(cil(0.16, 0.1, 0.08, 16), toon('#c8a060')), SX, MH + 0.05, -3.45, 0.012);
  for (const [dx, c] of [[-0.06, '#7a3a8a'], [0.06, '#8a4a9a'], [0, '#e8a23a']]) add(scene, new THREE.Mesh(esfera(0.06, 10, 8), toon(c)), SX + dx, MH + 0.12, -3.45 + (c === '#e8a23a' ? 0.05 : -0.02), 0.01);
  for (const z of [-4.3, -3.6, -2.9]) for (const s of [-1, 1]) { add(scene, new THREE.Mesh(cil(0.11, 0.09, 0.03, 16), toon('#d8c8a8')), SX + s * 0.3, MH + 0.02, z, 0.01); add(scene, new THREE.Mesh(cil(0.045, 0.035, 0.12, 12), toon('#b0703a')), SX + s * 0.38, MH + 0.07, z + 0.2, 0.012); }
  // lamparinas na mesa
  for (const z of [-3.95, -2.75]) { add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX, MH + 0.04, z, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 0.07, MH + 0.12, z, 0); }
  // o banco baixo de Jesus (almofada) e as almofadas dos convidados
  // (atrás do cartão de Jesus para a câmera dos pés: o banco nunca tapa as pernas nem os pés)
  // [050 revisão] o banco de Jesus é posto a cada quadro (BANCO, abaixo): de frente para a câmera, mais largo que as pernas e atrás delas
  // uma prateleira na parede direita com o frasco de óleo (fechado, intocado)
  add(scene, new THREE.Mesh(box(0.3, 0.08, 0.9), toon('#8a5a34')), SX + 3.12, 1.45, -1.0, 0.02);
}
const BANCO = new THREE.Group(); scene.add(BANCO);
add(BANCO, new THREE.Mesh(box(0.9, 0.26, 0.4), toon('#a8582a')), 0, 0.13, 0, 0.02);
add(BANCO, new THREE.Mesh(box(0.92, 0.05, 0.42), toon('#e2b04a')), 0, 0.285, 0, 0.012);
const OLEO = new THREE.Group(); scene.add(OLEO); OLEO.position.set(SX + 3.1, 1.49, -1.0);
{
  const op = []; for (let i = 0; i <= 14; i++) { const k = i / 14; op.push(new THREE.Vector2(0.04 + 0.07 * Math.sin(Math.min(1, k * 1.25) * Math.PI) * (k < 0.75 ? 1 : 0.3) + (k > 0.75 ? 0.025 : 0), k * 0.3)); }
  add(OLEO, new THREE.Mesh(new THREE.LatheGeometry(op, 20), toon('#4a8a7a')), 0, 0, 0, 0);
  add(OLEO, new THREE.Mesh(cil(0.032, 0.03, 0.05, 12), toon('#c8a060')), 0, 0.32, 0, 0.01);   // a rolha, fechada
  add(OLEO, new THREE.Mesh(new THREE.LatheGeometry([0, 1, 2, 3, 4, 5, 6].map(i => new THREE.Vector2(0.05 + 0.05 * Math.sin(i / 6 * Math.PI), i / 6 * 0.14)), 16), toon('#b8783a')), 0, 0, 0.28, 0);
  add(OLEO, new THREE.Mesh(cil(0.05, 0.06, 0.18, 12), toon('#b8783a')), 0, 0.09, -0.28, 0);
}
const LAMPS = [[SX, 1.1, -3.95], [SX, 1.1, -2.75], [SX - 0.8, 2.4, ZF + 0.6], [SX + 0.8, 2.3, -5.6]].map(([x, y, z]) => { const l = new THREE.PointLight('#ffb860', 0, 7, 1.2); l.position.set(x, y, z); scene.add(l); return l; });
const FLAMAS = [[SX + 0.07, MH + 0.14, -3.95], [SX + 0.07, MH + 0.14, -2.75]];
for (const sd of [-1, 1]) for (const z of [-5.6, -3.6, -1.6]) {
  const x = SX + sd * 3.17;
  add(scene, new THREE.Mesh(box(0.3, 0.12, 0.5), toon('#b89a70')), x, 1.95, z, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), x, 2.05, z, 0.012).scale.set(1, 0.6, 1.5);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), x, 2.14, z + 0.07, 0);
  FLAMAS.push([x, 2.14, z + 0.07]);
}
const NICHO_D = [], NICHO_E = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && o.position.y > 1.8 && o.position.y < 2.3 && o.position.z > -6 && o.position.z < -1) { if (Math.abs(o.position.x - (SX + 3.17)) < 0.12) NICHO_D.push(o); if (Math.abs(o.position.x - (SX - 3.17)) < 0.12) NICHO_E.push(o); } });
const TETO = []; scene.traverse(o => { if (o.isMesh && o.position.y > 4.2 && o.position.y < 4.7 && Math.abs(o.position.x - SX) < 4) TETO.push(o); });
const MESA_OBJS = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.45 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.65 && o.position.z < -2.3) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }

// ——— O QUADRO DA PARÁBOLA (x = -200): fundo de pergaminho pintado, chão claro, moldura dourada na frente da câmera ———
const QX = -200;
const MOLDURA = new THREE.Group(); scene.add(MOLDURA);
const PILHAS = [];
{
  const perg = textura('#f2dcae', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,248,225' : '170,130,80'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 40, 6 + rnd(i + 1) * 20, 0, 0, 7); g.fill(); } }, 1);
  add(scene, new THREE.Mesh(box(40, 0.06, 30), toon('#ffffff', { map: chaoTx('#e8cf98', 10) })), QX, 0.0, -5, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(30, 14), toon('#ffffff', { map: perg, emissive: new THREE.Color('#f4dcae'), emissiveIntensity: 0.35 })), QX, 6, -9, 0);
  // morros pintados e uma casinha no fundo (cenário de história)
  for (let i = 0; i < 5; i++) { const m = add(scene, new THREE.Mesh(esfera(1, 24, 12), toon(['#c8b878', '#b8a868', '#d0c088'][i % 3])), QX - 9 + i * 4.5, 0, -8.4, 0); m.scale.set(3.2, 1.6 + rnd(i) * 0.8, 0.4); }
  add(scene, new THREE.Mesh(box(1.6, 1.2, 0.4), toon('#f2e6cc')), QX + 3.4, 0.6, -7.6, 0.04);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.7, 4), toon('#b8783a')), QX + 3.4, 1.55, -7.6, 0.04).rotation.y = Math.PI / 4;
  // a mesinha do credor
  add(scene, new THREE.Mesh(box(1.1, 0.06, 0.55), toon('#8a5a34')), QX, 0.7, -2.25, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.08, 0.7, 0.45), toon('#6a4228')), QX + s * 0.48, 0.35, -2.25, 0.02);
  add(scene, new THREE.Mesh(cil(0.14, 0.14, 0.05, 18), toon('#f2c230', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.15 })), QX + 0.25, 0.75, -2.2, 0.012);
  // as pilhas de moedas: muitas (ao lado do primeiro devedor) e poucas (ao lado do segundo)
  const ouroM = toon('#f2c230', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.2 });
  const pilha = (x, z, colunas, sacos) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    colunas.forEach(([dx, dz, n]) => { for (let i = 0; i < n; i++) add(g, new THREE.Mesh(cil(0.11, 0.11, 0.045, 18), ouroM), dx + (rnd(i + dx * 9) - 0.5) * 0.02, 0.03 + i * 0.05, dz, 0.012); });
    sacos.forEach(([dx, dz, s]) => { add(g, new THREE.Mesh(esfera(0.2 * s, 16, 12), toon('#b08850')), dx, 0.17 * s, dz, 0.02).scale.set(1, 0.9, 1); add(g, new THREE.Mesh(cil(0.05 * s, 0.09 * s, 0.1 * s, 10), toon('#9a7440')), dx, 0.36 * s, dz, 0.015); });
    PILHAS.push(g); return g; };
  pilha(QX - 0.42, -0.25, [[0, 0, 13], [0.24, 0.05, 10], [-0.22, 0.08, 8], [0.1, -0.2, 12]], [[0.3, 0.12, 0.9], [-0.28, 0.05, 0.8]]);
  pilha(QX + 0.42, -0.25, [[0, 0, 2]], []);
  // a moldura: um quadro dourado em volta do que a câmera vê (posta no render, presa à câmera)
  const mold = toon('#d8a640', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.12 });
  for (const [w, h, x, y] of [[1, 0.06, 0, 0.47], [1, 0.06, 0, -0.47], [0.06, 1, 0.47, 0], [0.06, 1, -0.47, 0]]) add(MOLDURA, new THREE.Mesh(box(w, h, 0.03), mold), x, y, 0, 0.004);
}
const PILHA_MUITO = PILHAS[0], PILHA_POUCO = PILHAS[1];
// a moldura fica presa à câmera, cobrindo a borda do quadro (o "quadro ilustrado" da história)
function moldura(on) { MOLDURA.visible = on; if (!on) return; const d = 0.6, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360);
  MOLDURA.position.copy(cam.position).add(new THREE.Vector3(0, 0, -d).applyQuaternion(cam.quaternion)); MOLDURA.quaternion.copy(cam.quaternion); MOLDURA.scale.set(hh * W / H * 1.02, hh * 1.02, 1); }

// ——— brilhos ———
const GLOWS = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— lágrimas (lição 043): gota azul com contorno, em 3D na frente do cartão ———
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }

// ——— nuvenzinhas cinzentas ("rótulo", "erros"), que viram luz dourada no perdão ———
const NUVENS = Array.from({ length: 9 }, (_, i) => { const g = new THREE.Group(); scene.add(g); const mat = toon('#8a8690');
  for (const [dx, dy, r] of [[0, 0, 0.1], [-0.09, -0.02, 0.07], [0.09, -0.025, 0.075], [0.03, 0.05, 0.07]]) add(g, new THREE.Mesh(esfera(r, 14, 10), mat), dx, dy, 0, 0.012).scale.set(1.2, 0.85, 0.7);
  g.userData.mat = mat; return g; });
let _nv = 0;
function nuvem(P, s, cor = '#8a8690') { const g = NUVENS[_nv++]; if (!g || s <= 0.01) return; g.visible = true; g.position.copy(P); g.quaternion.copy(cam.quaternion); g.scale.setScalar(s); g.userData.mat.color.set(cor); }

// ——— o balão de pensamento de Simão (sem texto): nuvem branca com a mulher pequena, de cabeça baixa, e uma nuvenzinha cinza sobre ela ———
let BALAO, BOLHAS = [];
{
  const c = canvas(640, 520), g = c.getContext('2d');
  g.beginPath(); for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, x = 320 + Math.cos(a) * 250, y = 250 + Math.sin(a) * 190; g.moveTo(x + 70, y); g.arc(x, y, 70, 0, Math.PI * 2); }
  g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(320, 250, 255, 195, 0, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
  const o = canvas(600, 1000), og = o.getContext('2d');
  drawRobed(og, { e: 'sad', ajoelhado: 1, armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75, semSombra: true }, { pele: '#d8a882', manto: '#9a6a8a', faixa: '#e8d4b0', cabelo: '#4a2a1a', estilo: 'longo', cilios: true });
  g.drawImage(o, 0, 0, 600, 1000, 215, 150, 210, 350);
  g.save(); g.translate(320, 168); g.fillStyle = '#8a8690'; g.strokeStyle = INK; g.lineWidth = 7;
  for (const [x, y, r] of [[-30, 6, 26], [30, 6, 28], [0, -12, 32]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  for (const [x, y, r] of [[-30, 6, 26], [30, 6, 28], [0, -12, 32]]) { g.beginPath(); g.arc(x, y, r - 4, 0, 7); g.fill(); }
  g.restore();
  BALAO = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8125), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.05, depthWrite: true, fog: false }));
  BALAO.renderOrder = 6; scene.add(BALAO);
  for (const r of [0.05, 0.075]) { const b = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); const bo = new THREE.Mesh(new THREE.CircleGeometry(r + 0.014, 20), new THREE.MeshBasicMaterial({ color: INK, fog: false })); bo.position.z = -0.002; b.add(bo); scene.add(b); BOLHAS.push(b); }
}
function balao(k, H0, dir = 1) {   // H0 = topo da cabeça de Simão (mundo); o balão fica acima e para o lado de dir (na tela); k = 0..1 (tamanho cheio quando ≥1; some encolhendo)
  if (k <= 0.01) return; const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0);
  const s = Math.min(1, k);
  BALAO.visible = true; BALAO.quaternion.copy(cam.quaternion); BALAO.scale.setScalar(s); BALAO.position.copy(H0).addScaledVector(R, dir * 0.3).addScaledVector(U, 0.62);
  BOLHAS.forEach((b, i) => { b.visible = s > 0.5; b.quaternion.copy(cam.quaternion); b.position.copy(H0).addScaledVector(R, dir * (0.06 + 0.06 * i)).addScaledVector(U, 0.06 + 0.1 * i); });
}

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  mulher: { pele: '#d8a882', manto: '#9a6a8a', faixa: '#e8d4b0', cabelo: '#4a2a1a', estilo: 'longo', cilios: true },
  simao: { pele: '#e0b088', manto: '#2e4f86', barra: '#e0b84a', faixa: ['#e0b84a', '#f2ead8', '#e0b84a'], cabelo: '#8a8680', estilo: 'curto', barba: '#b0aaa0', turbante: '#f2ead8', turbante2: '#2e4f86' },
  c1: { pele: '#c99a72', manto: '#6a3a5a', faixa: '#e0b84a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#6a3a5a' },
  c2: { pele: '#d9a87e', manto: '#3a6a5a', faixa: '#f2ead8', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a', turbante: '#f2ead8', turbante2: '#3a6a5a' },
  c3: { pele: '#b98a62', manto: '#8a5a2a', faixa: '#e0b84a', cabelo: '#1e1612', estilo: 'curto', barba: '#8a8680', turbante: '#e8dcc0', turbante2: '#8a5a2a' },
  c4: { pele: '#e2b48c', manto: '#4a5a8a', faixa: '#f2ead8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a', turbante: '#f2ead8', turbante2: '#4a5a8a' },
  c5: { pele: '#d0a07a', manto: '#7a6a3a', faixa: '#3a2e1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#7a6a3a' },
  credor: { pele: '#e0b088', manto: '#8a2e4a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22', colar: '#f2c230', turbante: '#f2c230', turbante2: '#8a2e4a' },
  dev1: { pele: '#c99a72', manto: '#8a7a5a', faixa: '#5a4a32', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  dev2: { pele: '#e2b98f', manto: '#5a8aa0', faixa: '#2a4a5a', cabelo: '#8a5a2a', estilo: 'curto' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto' },
  povo7: { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo8: { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
};
const HD = { jesus: 2.5, mulher: 2.5, simao: 2.0, c3: 1.6, c4: 1.6, credor: 1.5, dev1: 1.5, dev2: 1.5 };
const ESCALA = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };   // ponto do desenho depois do p.lean
const desRot = (u, v, leanDeg) => rotCard(u, v, -leanDeg);
// onde um ponto do mundo APARECE no desenho do cartão k (projeção pelo raio da câmera no plano do cartão), já nas coordenadas do corpo:
// desfaz a inclinação (lean) e o deslocamento do corpo (dy = 210·ajoelhado ou 150·sentado)
function noDesenho(k, Wp, dy = 0, lean = 0) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = desRot(u, v, lean);
  return [u2, v2 - dy];
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo dobrando para fora, mas nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 322, 505) };
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 390, 620), palmas: 'd' };   // [050 revisão] a palma à frente do peito (longe do ombro: não vira tchau)
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 210, 620), palmas: 'e' };
const PALMA_Dp = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };
const PALMA_Ep = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMAS_S = { ...ik(-1, 190, 640), ...ik(1, 410, 640), palmas: true };   // [050 revisão] as duas mãos abertas na altura da cintura
const QUEIXO = { ...ik(-1, 250, 640), ...ik(1, 330, 452) };          // a mão sob o queixo (avaliando), cotovelo abaixo do ombro
const SEGURA = { ...ik(-1, 262, 640), ...ik(1, 338, 640) };          // as duas mãos segurando o frasco na frente do corpo
const ABRACA = { ...ik(-1, 270, 600), ...ik(1, 330, 600) };          // o frasco apertado junto ao peito
const APONTA_D = { ...ik(-1, 250, 640), ...ik(1, 480, 520) };        // dedo apontado para a direita da tela (julgar)
const APONTA_E = { ...ik(1, 350, 640), ...ik(-1, 120, 520) };
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaCalmo↔calmo, falaFeliz↔alegre, falaFirme↔firme, falaChora↔chora)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }

// ——— os lugares à mesa: Simão à esquerda de Jesus (fileira da esquerda, x = -0,8); convidados ———
const ESQ = ['simao', 'c1', 'c2'], DIR = ['c3', 'c4', 'c5'], ZS = [-4.3, -3.6, -2.9];
ESQ.forEach((k, i) => SEAT[k] = [-0.8, ZS[i]]); DIR.forEach((k, i) => SEAT[k] = [0.8, ZS[i]]);
const TODOS = ['jesus', ...ESQ, ...DIR];
const OLHA = { simao: 0.6, c1: 0.5, c2: 0.4, c3: -0.6, c4: -0.5, c5: -0.4 };
const J = () => SEAT.jesus[1];
const zS = k => SEAT[k][1], xS = k => SX + SEAT[k][0];
function mesa(t, L, f = () => ({}), so = null) {
  [...ESQ, ...DIR].forEach((k, i) => { if (so && !so.includes(k)) return; const [dx, z] = SEAT[k];
    pessoa(k, SX + dx, z, { e: 'focus', blink: B(t, i + 20), look: OLHA[k], sentado: true, ...MESA_M, ...f(k, i) }, L); });
}
// Jesus à mesa: sempre descalço (tirou as sandálias na entrada)
const jesusP = (p) => ({ sentado: true, pesDescalcos: true, ...p });

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const lyLado = fov => 0.1 + 5.4 * Math.tan(fov * Math.PI / 360);
// ladoE: a fileira da esquerda (Simão…) vista da direita — na tela, z menor fica à DIREITA (Jesus à direita). A mira alta corta o quadro logo abaixo do tampo (lição 027/035).
// [050 revisão] lados: câmera em y 1,35, mira em 1,05, fov 27 (cabeças a 35–55% da altura); a distância cresce para manter a largura que o fov pedido daria a 4,7 m
const FOV_L = 27, distL = fov => 4.7 * Math.tan(fov * Math.PI / 360) / Math.tan(FOV_L * Math.PI / 360);
function ladoE(t, a, b, zc, fov = 33) { PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); const d = distL(fov); camMove(t, a, b, [SX - 0.8 + d + 0.8, 1.35, zc - 0.12], [SX - 0.8 + d + 0.65, 1.35, zc - 0.12], [SX - 0.8, 1.05, zc - 0.12], [SX - 0.8, 1.05, zc - 0.12], FOV_L); }
function ladoD(t, a, b, zc, fov = 33) { PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false); const d = distL(fov); camMove(t, a, b, [SX + 0.8 - d - 0.8, 1.35, zc - 0.12], [SX + 0.8 - d - 0.65, 1.35, zc - 0.12], [SX + 0.8, 1.05, zc - 0.12], [SX + 0.8, 1.05, zc - 0.12], FOV_L); }
// aberto: alto, de frente para a cabeceira (cada cabeça fica acima do cartão de quem está mais perto); o teto some (a câmera olha para baixo)
function aberto(t, a, b, p0 = [SX, 6.2, 2.4], p1 = [SX, 6.05, 2.1]) { TETO.forEach(o => o.visible = false); camMove(t, a, b, p0, p1, [SX, 0.55, -3.75], [SX, 0.55, -3.75], 46); }
function closeJ(t, a, b, d0 = -2.3, d1 = -2.45, fov = 38) { limpaMesa(true); camMove(t, a, b, [SX, 1.52, d0], [SX, 1.52, d1], [SX, 1.1, J()], [SX, 1.12, J()], fov); }
function tresQ(t, a, b) { limpaMesa(true); camMove(t, a, b, [SX - 0.55, 1.5, -2.0], [SX - 0.5, 1.48, -2.15], [SX, 1.1, J()], [SX, 1.12, J()], 40); }

// ——— AOS PÉS: Jesus no banco da cabeceira, a mulher de joelhos à direita (na tela) e um pouco mais perto da câmera ———
// A câmera fica atrás e à direita da cabeceira (do lado da porta do fundo), alta: o tampo fica atrás de Jesus e dos convidados (ninguém "em pé" no quadro).
const PE_CAM = V3(SX + 2.3, 0, -6.75);
const pesF = () => { const f = V3(SX, 0, J()).sub(PE_CAM).setY(0).normalize(); return { f, r: V3(-f.z, 0, f.x), toCam: f.clone().negate() }; };
const MULHER_P = (() => { const { r, toCam } = pesF(); return V3(SX, 0, J()).addScaledVector(r, 0.72).addScaledVector(toCam, 0.25); })();
// os pés de Jesus no mundo (desenhados na base do cartão: u = 255/345, v = 956)
const peJ = (lado = 0) => doCartao('jesus', lado < 0 ? 262 : lado > 0 ? 340 : 300, 950);
// close da mulher: a câmera mira nela (mesma direção da câmera dos pés); hw ≥ 0,5 m na distância dela
function closeM(t, a, b, d0, d1, alvoY = 0.75, fov = 34, h0 = 1.3, h1 = h0) {
  FUNDO.forEach(o => o.visible = false); PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false);
  const { f } = pesF(), A = MULHER_P.clone(), P0 = A.clone().addScaledVector(f, -d0), P1 = A.clone().addScaledVector(f, -d1);
  camMove(t, a, b, [P0.x, h0, P0.z], [P1.x, h1, P1.z], [A.x, alvoY, A.z], [A.x, alvoY, A.z], fov);
}
function pesCam(t, a, b, d0, d1, alvoY = 0.62, fov = 40, h0 = 1.9, h1 = h0, ofs = 0.3) {
  FUNDO.forEach(o => o.visible = false); PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false);   // a câmera fica além da parede do fundo e da direita: as duas somem (estão atrás da lente)
  const { f, r } = pesF(), A = V3(SX, 0, J()).addScaledVector(r, ofs);
  const P0 = A.clone().addScaledVector(f, -d0), P1 = A.clone().addScaledVector(f, -d1);
  camMove(t, a, b, [P0.x, h0, P0.z], [P1.x, h1, P1.z], [A.x, alvoY, A.z], [A.x, alvoY, A.z], fov);
}

const AMB = {
  sala: { top: '#2a2a5a', hor: '#c87a5a', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#ffd8b0' },
  salaFrio: { top: '#2a2a5a', hor: '#c87a5a', hs: '#e8d8c8', hg: '#4a3a38', hi: 1.75, kc: '#f0c8a0', ki: 1.1, luz: '#f6ece6', fog: '#2a1e18', nuv: '#ffd8b0' },
  tarde: { top: '#4a78c8', hor: '#ffcf96', hs: '#fff0dc', hg: '#8a6a48', hi: 2.2, kc: '#ffdca8', ki: 1.9, luz: '#fff6ea', fog: '#f4d6a8', nuv: '#fff4e4' },
  dourado: { top: '#5a70c0', hor: '#ffc078', hs: '#fff0d0', hg: '#9a7048', hi: 2.3, kc: '#ffd090', ki: 2.1, luz: '#fff4e0', fog: '#f8cc90', nuv: '#fff0d8' },
  historia: { top: '#f2dcae', hor: '#f6e4c0', hs: '#fff6e4', hg: '#a88a60', hi: 2.4, kc: '#fff0d8', ki: 1.6, luz: '#fffaf2', fog: '#f2dcae', nuv: '#ffffff' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
function salaLuz(k = 1) { LAMPS.forEach((l, i) => l.intensity = 1.6 * k); }
let _lamp = 0;
const lampGlowAgora = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!(MESA_LIMPA && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };

// ——— perfume no ar: pontinhos dourados que sobem devagar dos pés, ondulando (pequenos, quentes, longe dos rostos) ———
function perfumeAr(t, t0, k = 1, P = peJ(), alt = 1.0, n = 10, lado = 1) {
  if (t < t0 || k <= 0) return; const { r } = pesF();
  for (let i = 0; i < n; i++) { const per = 2.2 + rnd(i) * 0.8, f = ((t - t0) / per + rnd(i + 7)) % 1; if (t - t0 < f * per) continue;
    const y = 0.15 + f * alt, sx = Math.sin((t + i) * 1.7) * 0.08 + (rnd(i * 3) - 0.5) * 0.3 - lado * 0.12 * f;
    const Q = P.clone().addScaledVector(r, sx); glow(Q.x, y, Q.z, 0.09 + 0.05 * rnd(i * 5), 0.85 * k * Math.sin(f * Math.PI)); }
}
// lágrimas que nascem no olho (lição 043): ~0,3 s presas no canto de fora do olho, depois se afastam PARA FORA do rosto e só então caem
// olhos: u = 300 ± 66, v = 288 (no desenho), mais o deslocamento do corpo (dy) e da cabeça (aceno); com a inclinação (lean)
function lagrimas(t, k, ts, dy, aceno, lean, chaoY = 0.06) {
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > 1.3) continue; const s = i % 2 ? 1 : -1;
    let u = 300 + s * 95, v = 290 + dy + aceno, cai = 0;
    if (a > 0.3) { const f = Math.min(1, (a - 0.3) / 0.22); u += s * 170 * sm(f); v -= 10 * Math.sin(f * Math.PI); }
    const [ru, rv] = rotCard(u, v, lean), P = doCartao(k, ru, rv);
    if (a > 0.52) { cai = a - 0.52; P.y -= 4.9 * cai * cai; P.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), s * 0.05 * cai); }
    if (P.y < chaoY) continue;
    P.addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.04);
    gota(P, a < 0.3 ? 0.55 + 0.45 * a / 0.3 : 1); }
}

// ——— conferência (AUDIT, copiada de 049-joao14): pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, com altura mínima (_alt) e alerta de olhos fechados ———
let _cena = '', _foco = [], _alt = 0, _ora = false;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'reverente'];
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, fechados: Object.entries(cards).filter(([k, c]) => c.m.visible && FECHA.includes((_pose[k] || {}).e)).map(([k]) => k) };
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd) * s + (ELENCO[k].turbanteAlto ? 0.1 : ELENCO[k].turbante ? 0.08 : 0), rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF });
  }
  return res;
}

// ——— cenas reutilizadas ———
// a mulher aos pés: posição, pose de joelhos curvada (lean para Jesus = esquerda da tela, cabeça baixa = aceno)
const MULHER_P10 = new THREE.Vector3();
let MPOS = null;   // [050 revisão] posição própria da mulher num plano (o beijo), senão MULHER_P
const MX = () => (MPOS || MULHER_P).x, MZ = () => (MPOS || MULHER_P).z;

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0; GOTAS.forEach(m => m.visible = false); _go = 0; NUVENS.forEach(g => g.visible = false); _nv = 0;
  BALAO.visible = false; BOLHAS.forEach(b => b.visible = false); MOLDURA.visible = false;
  salaLuz(0); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false); TETO.forEach(o => o.visible = true); NICHO_D.forEach(o => o.visible = true); NICHO_E.forEach(o => o.visible = true); FUNDO.forEach(o => o.visible = true);
  PILHA_MUITO.scale.set(1, 0.001, 1); PILHA_POUCO.scale.set(1, 0.001, 1); PILHA_MUITO.visible = PILHA_POUCO.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _lamp = 0; MPOS = null;
  let L;
  const sala = (k = 1) => { L = ambiente(AMB.sala); salaLuz(k); _lamp = 0.85 * k; };
  const frio = () => { L = ambiente(AMB.salaFrio); salaLuz(0.85); _lamp = 0.75; };
  // a mulher aos pés (pose base): ajoelhada, inclinada para Jesus, a cabeça baixa
  const mulherPes = (p) => pessoa('mulher', MX(), MZ(), { e: 'chora', blink: false, look: -0.9, ajoelhado: 1, ...p }, L);

  if (t < 3.15) {
    // ——— 01 · "um fariseu chamou Jesus pra jantar": fim de tarde na porta da casa de Simão; Simão abre a mão convidando; Jesus chega andando ———
    _cena = '01 convite'; _foco = ['simao', 'jesus']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([PORTA_X - 0.12, 1.55, PORTA_Z + 8.4], [PORTA_X - 0.12, 1.2, PORTA_Z], 40);
    const xj = lerp(PORTA_X - 0.85, PORTA_X - 0.45, ease(t, 0.0, 2.6));
    const convida = ease(t, 1.5, 1.9);
    pessoa('simao', PORTA_X + 0.6, PORTA_Z + 0.75, { e: t < 1.5 ? 'focus' : fala(t, 1.64, 2.9, 'falaFocus', 'focus'), blink: B(t, 3), look: -0.8, ...misturaPose(SOLTO, PALMA_Ep, convida) }, L);
    pessoa('jesus', xj, PORTA_Z + 0.85, { e: 'alegre', blink: B(t, 1), look: 0.8, ...SOLTO, ...(t < 2.6 ? passo(t, 6.5) : {}) }, L);
  } else if (t < 4.75) {
    // ——— 02 · "tudo bem arrumadinho": a mesa posta e alinhada; todos sentados retos, mãos sobre a mesa ———
    _cena = '02 arrumadinho'; _foco = TODOS;
    sala(1);
    aberto(t, 3.15, 4.75);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: B(t, 1), look: 0, ...MESA_M }), L);
    mesa(t, L, (k) => ({ e: 'focus', look: -OLHA[k] * 0.5 }));
  } else if (t < 7.25) {
    // ——— 03 · "clima meio de avaliação, sabe?": de lado — Simão, de olho em Jesus, leva a mão ao queixo, avaliando; o vizinho de braços cruzados ———
    _cena = '03 avaliacao'; _foco = ['simao', 'jesus']; _alt = 0.25;
    sala(0.95);
    ladoE(t, 4.75, 7.25, (J() + zS('simao')) / 2 + 0.06, 38);
    const q = ease(t, 5.3, 5.75);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: B(t, 1), look: -0.3, ...MESA_M }), L);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'firme', blink: false, look: 0.9, sentado: true, ...misturaPose(MESA_M, QUEIXO, q) }, L);
  } else if (t < 9.95) {
    // ——— 04 · "aí do nada entra uma pessoa": a porta do fundo; a mulher entra com o frasco nas mãos; Jesus e os convidados olham ———
    _cena = '04 entra'; _foco = t > 8.75 ? ['jesus', 'mulher'] : ['jesus']; _alt = 0;
    sala(1);
    TETO.forEach(o => o.visible = false);
    camMove(t, 7.25, 9.95, [SX - 0.2, 3.4, -1.9], [SX - 0.22, 3.35, -2.1], [SX - 0.55, 0.95, -6.3], [SX - 0.58, 0.95, -6.3], 54);
    const k = ease(t, 8.3, 9.9), mz = lerp(ZF - 0.9, ZF + 0.95, k), mx = lerp(DOOR_X, DOOR_X + 0.35, k);
    pessoa('mulher', mx, mz, { e: 'sad', blink: false, look: 0.4, ...SEGURA, alabastro: { a: 0 }, ...(t > 8.3 && t < 9.9 ? passo(t, 6) : {}) }, L);
    const vira = t > 8.55;
    pessoa('jesus', SX, J(), jesusP({ e: vira ? 'calmo' : 'calmo', blink: false, look: vira ? -0.6 : 0, ...MESA_M }), L);
    mesa(t, L, (kk, i) => ({ e: vira ? 'choque' : 'focus', blink: false, look: vira ? -0.7 : -OLHA[kk] * 0.5 }), ['simao', 'c3']);   // os de trás ficam fora do quadro (sem fatias na borda)
  } else if (t < 12.45) {
    // ——— 05 · "que a cidade inteira apontava como 'pecadora'": na rua, de dia — ela passa de cabeça baixa; o povo aponta o dedo; em "pecadora" uma nuvenzinha cinza aparece sobre ela e ela aperta o frasco ———
    _cena = '05 cidade aponta'; _foco = ['mulher']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    const cx = CDX + 1.0;
    camAt([cx - 0.15, 1.6, 7.0], [cx - 0.15, 1.1, -1], 46);
    const xm = lerp(cx - 0.45, cx + 0.1, clamp((t - 9.95) / 2.5));
    const aponta = ease(t, 10.3, 10.75), aperta = ease(t, 11.3, 11.7);
    pessoa('mulher', xm, 1.0, { e: 'sad', blink: false, look: -0.2, aceno: 22 * aperta, ...misturaPose(SEGURA, ABRACA, aperta), alabastro: { a: 0 }, ...passo(t, 5) }, L);
    const P = [['povo1', -1.15, 0.35, 1], ['povo2', -0.85, -1.0, 1], ['povo3', -0.1, -1.6, 1], ['povo4', 0.75, -1.05, -1], ['povo5', 1.0, 0.3, -1], ['povo6', -1.45, -2.2, 1], ['povo7', 0.55, -2.5, -1], ['povo8', 1.45, -2.0, -1]];
    P.forEach(([k, dx, z, s], i) => { const ap = clamp(aponta * 1.25 - i * 0.04); const alvo = s > 0 ? { armL: 0.3, bendL: -0.3, ...ik(1, 480, 500) } : { armR: 0.3, bendR: -0.3, ...ik(-1, 120, 500) };
      pessoa(k, cx + dx, z, { e: ap > 0.3 ? 'firme' : 'focus', blink: B(t, i + 30), look: s * 0.7, ...misturaPose(SOLTO, alvo, ap), dedo: s > 0 && ap > 0.6, dedoE: s < 0 && ap > 0.6 }, L); });
    const nk = ease(t, 11.36, 11.66);
    if (nk > 0) nuvem(V3(xm, 2.05 + 0.02 * Math.sin(t * 3), 1.05), 1.25 * nk);
  } else if (t < 15.15) {
    // ——— 06 · "segurando um frasco de perfume caríssimo": de perto, na sala — ela olha o frasco de alabastro nas mãos; em "caríssimo" um brilho suave percorre o frasco ———
    _cena = '06 frasco'; _foco = ['mulher']; _alt = 0.40;
    sala(1);
    const mx = DOOR_X + 0.35, mz = ZF + 0.95;
    camMove(t, 12.45, 15.15, [mx + 0.55, 1.35, mz + 2.75], [mx + 0.5, 1.33, mz + 2.55], [mx, 1.08, mz], [mx, 1.08, mz], 40);
    pessoa('mulher', mx, mz, { e: 'sad', blink: B(t, 8), look: 0.1, ...SEGURA, alabastro: { a: 0 } }, L);
    const P = doCartao('mulher', 300 + 24, 640 - 30 - 20);
    const br = ease(t, 14.05, 14.45) * (1 - ease(t, 14.9, 15.15) * 0.5);
    glow(P.x, P.y, P.z + 0.06, 0.3, 0.3 * br);
    for (let i = 0; i < 3; i++) { const f = clamp((t - 14.1 - i * 0.18) / 0.6); if (f > 0 && f < 1) glow(P.x + 0.08 * Math.cos(i * 2.1), P.y + 0.05 + f * 0.25, P.z + 0.07, 0.08, 0.9 * Math.sin(f * Math.PI)); }
  } else if (t < 17.2) {
    // ——— 07 · "e vai direto pros pés dele": ela atravessa o quadro até Jesus (câmera fixa) e AJOELHA aos pés dele, na tela ———
    _cena = '07 vai aos pes'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    const { r } = pesF();
    pesCam(t, 15.15, 17.2, 5.0, 5.0, 1.15, 50, 2.7, 2.7, 0.765);   // câmera fixa (lição 037)
    const { toCam } = pesF(), FIM = MULHER_P.clone().addScaledVector(toCam, 0.35);   // [050 revisão] termina À FRENTE dos pés, não ao lado
    const k = ease(t, 15.2, 16.25), S = FIM.clone().addScaledVector(r, 0.95).addScaledVector(toCam, -0.95), P = S.clone().lerp(FIM, k);
    const aj = ease(t, 16.3, 16.85);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: 0.7, ...MESA_M }), L);
    pessoa('mulher', P.x, P.z, { e: 'sad', blink: false, look: -0.8, ajoelhado: aj, lean: -10 * aj, ...SEGURA, alabastro: { a: 0 }, ...(k < 1 ? passo(t, 7) : {}) }, L);
  } else if (t < 19.45) {
    // ——— 08 · "ela começa a chorar de um jeito que as lágrimas…": de perto — ela chora; as lágrimas nascem nos olhos, saem para fora do rosto e caem ———
    _cena = '08 chorar'; _foco = ['mulher']; _alt = 0.40;
    sala(1);
    closeM(t, 17.2, 19.45, 3.25, 3.1, 0.72, 34, 1.3, 1.3);
    const ch = ease(t, 17.6, 17.9);
    mulherPes({ e: ch > 0.5 ? 'chora' : 'sad', lean: -6, ...SEGURA, alabastro: { a: 0 } });
    lagrimas(t, 'mulher', [17.8, 18.0, 18.5, 18.72, 19.0, 19.2], 210, 0, -6);
  } else if (t < 21.5) {
    // ——— 09 · "viram 'água' pra lavar os pés": de cima — ela se curva sobre os pés de Jesus, as mãos nos pés; as lágrimas caem e os pés brilham molhados ———
    _cena = '09 lavar'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    pesCam(t, 19.45, 21.5, 4.65, 4.5, 0.78, 38, 2.4, 2.35, 0.38);
    const curva = ease(t, 19.5, 19.9), lean = -16 * curva, ac = 40 * curva;
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: 0.8, ...MESA_M, pesMolhados: ease(t, 19.84, 20.9) }), L);
    poe('mulher', MX(), MZ());
    const mE = noDesenho('mulher', peJ(-1), 210, lean), mD = noDesenho('mulher', peJ(1), 210, lean);
    const esf = Math.sin(t * 7) * 10 * ease(t, 20.3, 20.5);
    const pose = misturaPose(SEGURA, { ...ik(-1, mE[0] + esf, mE[1] + 10), ...ik(1, mD[0] - esf, mD[1] + 10) }, curva);
    mulherPes({ lean, aceno: ac, ...pose });
    lagrimas(t, 'mulher', [19.55, 19.75, 20.0, 20.2, 20.45, 20.65, 20.9, 21.1], 210, ac, lean, 0.12);
  } else if (t < 24.4) {
    // ——— 10 · "seca com o próprio cabelo, beija sem parar": mais perto, do outro ângulo — ela segura uma mecha do cabelo comprido e enxuga os pés; em "beija", baixa a cabeça até os pés (lábios em bico) ———
    _cena = '10 cabelo beija'; _foco = ['mulher', 'jesus']; _alt = 0.25;
    sala(1);
    pesCam(t, 21.5, 24.4, 4.3, 4.1, 0.8, 40, 2.7, 2.6, 0.38);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: 0.8, ...MESA_M, pesMolhados: 1 - 0.7 * ease(t, 21.9, 23.0) }), L);
    // [050 revisão] beijo: 3 ciclos de descida até a testa encostar nos pés; olhos e boca fechados, rosto virado para os pés (nunca bico, nunca para a lente)
    const beija = t >= 23.15, dip = beija ? 0.5 - 0.5 * Math.cos((t - 23.15) * 2 * Math.PI / 0.55) : 0;
    const Q = window._Q10 || { L: 22, A: 240, r: -0.25, c: 0.45 };   // medido: a testa chega a 24 px dos pés no fundo de cada descida
    const lean = -16 - Q.L * dip, ac = 40 + Q.A * dip; window._ac = ac; window._ln = lean;
    { const { r, toCam } = pesF(); const ch = ease(t, 22.95, 23.2); MULHER_P10.copy(MULHER_P).addScaledVector(r, Q.r * ch).addScaledVector(toCam, Q.c * ch); MPOS = MULHER_P10; }   // ela avança de joelhos até os pés para beijar
    poe('mulher', MX(), MZ());
    const pe = noDesenho('mulher', peJ(0), 210, lean), mk = ease(t, 21.55, 22.05);
    const wipe = Math.sin((t - 22.05) * 8) * 26 * ease(t, 22.05, 22.3) * (1 - ease(t, 23.0, 23.15));
    const ate = [pe[0] + wipe, pe[1] - 20], mao = [lerp(176, ate[0] + 20, mk), lerp(560, ate[1] - 46, mk)];
    const pose = { ...ik(-1, mao[0], mao[1]), ...ik(1, pe[0] + 60, pe[1] - 10) };
    mulherPes({ e: beija ? 'reverente' : 'chora', lean, aceno: ac, acenoCabelo: ac - 40, rostoChao: dip > 0.55, ...pose, mecha: { k: mk * (1 - ease(t, 23.05, 23.2)), ate, mao, fase: t } });
  } else if (t < 26.45) {
    // ——— 11 · (título) "e ainda joga o perfume ali": ela ergue o frasco, quebra o lacre e derrama o perfume dourado nos pés; o perfume sobe como brilho suave ———
    _cena = '11 perfume'; _foco = ['mulher', 'jesus']; _alt = 0.40;
    sala(1);
    pesCam(t, 24.4, 26.45, 4.3, 4.2, 0.7, 42, 1.15, 1.15, 0.4);
    const lean = -8, sobe = ease(t, 24.45, 24.8), incl = ease(t, 24.84, 25.2);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: 0.8, ...MESA_M, pesPerfume: ease(t, 25.1, 25.9), pesMolhados: 0.3 }), L);
    poe('mulher', MX(), MZ());
    const pe = noDesenho('mulher', peJ(0), 210, lean);
    const alvoM = [lerp(300, 205, incl), lerp(640, 600 - 60 * sobe, 1)];
    const pose = { ...ik(-1, alvoM[0] - 38, alvoM[1] + 6 * incl), ...ik(1, alvoM[0] + 38, alvoM[1] - 6 * incl) };
    mulherPes({ e: 'chora', lean, aceno: 10, ...misturaPose(SEGURA, pose, sobe), alabastro: { a: 1.15 * incl, aberto: t > 24.75, k: ease(t, 24.95, 25.15), ate: [pe[0], pe[1] - 14], fase: t } });
    perfumeAr(t, 25.24, ease(t, 25.24, 25.6), peJ(0), 1.1, 12);
  } else if (t < 28.5) {
    // ——— 12 · "como se fosse a única coisa que importasse no mundo": de perto, ela olha para Jesus em paz; a sala escurece de leve, só eles ficam na luz quente; o perfume flutua ———
    _cena = '12 unica coisa'; _foco = ['mulher']; _alt = 0.40;
    L = ambiente(AMB.sala, AMB.salaFrio, ease(t, 26.6, 27.6) * 0.6); salaLuz(1 - 0.35 * ease(t, 26.6, 27.6)); _lamp = 0.6;
    closeM(t, 26.45, 28.5, 3.2, 3.05, 0.8, 34, 1.15, 1.12);
    poe('jesus', SX, J());
    mulherPes({ e: t < 27.95 ? 'reverente' : 'alegre', lean: -4, look: -0.7, ...SEGURA, alabastro: { a: 0, aberto: true } });
    const P = doCartao('mulher', 300, 300 + 210);
    glow(P.x, P.y + 0.6, P.z - 0.4, 1.3, 0.3 * ease(t, 26.6, 27.4));
    perfumeAr(t, 24.0, 1, peJ(0), 1.3, 10);
  } else if (t < 31.15) {
    // ——— 13 · "por dentro, o fariseu só julga": de lado, à mesa — Simão de cara fechada; em "julga" aponta o dedo para ela ———
    _cena = '13 julga'; _foco = ['simao', 'c1']; _alt = 0.25;
    frio();
    ladoE(t, 28.5, 31.15, (zS('simao') + zS('c1')) / 2 + 0.12, 36);
    const ap = ease(t, 30.2, 30.6);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'firme', blink: false, look: 0.9, sentado: true, ...misturaPose(MESA_M, APONTA_D, ap), dedo: ap > 0.6 }, L);
    pessoa('c1', xS('c1'), zS('c1'), { e: 'firme', blink: false, look: 0.9, sentado: true, cruza: true }, L);
  } else if (t < 34.95) {
    // ——— 14 · "se esse cara fosse de verdade, ia saber quem tá tocando nele": Simão pensa (boca fechada); surge o balão com a mulher e a nuvenzinha cinza; em "tocando" ele aponta para ela ———
    _cena = '14 pensamento'; _foco = ['simao']; _alt = 0.25;
    frio();
    ladoE(t, 31.15, 34.95, zS('simao') + 0.12, 26);
    const ap = ease(t, 33.85, 34.25);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'confuso', blink: false, look: t < 33.8 ? 0.9 : 0.6, sentado: true, ...misturaPose(QUEIXO, APONTA_D, ap), dedo: ap > 0.6 }, L);
    const H0 = doCartao('simao', 300, 70 + 150);
    balao(ease(t, 31.2, 31.45), H0, -0.4);
  } else if (t < 37.2) {
    // ——— 15 · "e Jesus, não, para…": de frente — Jesus levanta os olhos da mulher para Simão; em "para" abre a mão para ele ———
    _cena = '15 jesus'; _foco = ['jesus'];
    sala(1);
    closeJ(t, 34.95, 37.2);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 36.3, 37.1, 'falaCalmo', 'calmo'), blink: false, look: lerp(0.7, -0.6, ease(t, 35.2, 35.6)), ...misturaPose(MESA_M, PALMA_E, ease(t, 36.2, 36.6)) }), L);
  } else if (t < 39.15) {
    // ——— 16 · "ele responde o pensamento na lata": os dois de lado — Jesus fala com a mão aberta para Simão; o balão de Simão reaparece e estoura; Simão leva um choque ———
    _cena = '16 na lata'; _foco = ['jesus', 'simao']; _alt = 0.25;
    sala(1);
    ladoE(t, 37.2, 39.15, (J() + zS('simao')) / 2 + 0.06, 38);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 37.3, 39.0, 'falaCalmo', 'calmo'), blink: false, look: -0.8, ...PALMA_E }), L);
    const choque = t > 38.56;
    pessoa('simao', xS('simao'), zS('simao'), { e: choque ? 'choque' : 'confuso', blink: false, look: 0.9, sentado: true, lean: choque ? -4 * ease(t, 38.56, 38.8) : 0, ...MESA_M }, L);
    const H0 = doCartao('simao', 300, 70 + 150), bk = ease(t, 37.8, 38.0) * (1 - ease(t, 38.56, 38.8));
    balao(bk > 0.02 ? 0.62 * (bk < 1 && t > 38.56 ? bk : 1) : 0, H0, -0.3);
  } else if (t < 40.15) {
    // ——— 17 · "e conta a história": em 3/4, Jesus abre as duas mãos, começando a contar ———
    _cena = '17 conta'; _foco = ['jesus'];
    sala(1);
    tresQ(t, 39.15, 40.15);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 39.2, 40.1, 'falaCalmo', 'calmo'), blink: false, look: -0.3, ...misturaPose(MESA_M, PALMAS_S, ease(t, 39.25, 39.6)) }), L);
  } else if (t < 43.5) {
    // ——— 18 · "de dois devedores, um devendo muito e outro pouco": o quadro ilustrado — o credor no meio, um devedor de cada lado; em "muito" cresce uma pilha enorme de moedas; em "pouco", só duas ———
    _cena = '18 devedores'; _foco = ['credor', 'dev1', 'dev2']; _alt = 0.25;
    L = ambiente(AMB.historia);
    camMove(t, 40.15, 43.5, [QX, 1.5, 5.9], [QX, 1.47, 5.6], [QX, 0.95, -1.2], [QX, 0.95, -1.2], 44);
    moldura(true);
    PILHA_MUITO.visible = PILHA_POUCO.visible = true;
    PILHA_MUITO.scale.set(1, Math.max(0.001, ease(t, 41.96, 42.55)), 1); PILHA_POUCO.scale.set(1, Math.max(0.001, ease(t, 42.92, 43.2)), 1);
    pessoa('credor', QX, -2.85, { e: 'focus', blink: B(t, 41), look: t < 42.7 ? -0.6 : 0.6, ...(t < 41.9 ? SOLTO : t < 42.7 ? misturaPose(SOLTO, PALMA_Ep, ease(t, 41.9, 42.2)) : misturaPose(PALMA_Ep, PALMA_Dp, ease(t, 42.7, 42.95))) }, L);
    const m = ease(t, 42.1, 42.5);
    pessoa('dev1', QX - 0.85, -0.75, { e: m > 0.5 ? 'medo' : 'sad', blink: false, look: 0.6, ...misturaPose(SOLTO, { ...ik(-1, 250, 560), ...ik(1, 350, 560) }, m) }, L);
    pessoa('dev2', QX + 0.85, -0.75, { e: t > 43.1 ? 'sad' : 'focus', blink: B(t, 43), look: -0.6, ...SOLTO }, L);
  } else if (t < 45.05) {
    // ——— 19 · "e pergunta quem ama mais": os dois de lado — Jesus pergunta com a mão aberta; Simão pensa, a mão no queixo ———
    _cena = '19 pergunta'; _foco = ['jesus', 'simao']; _alt = 0.25;
    sala(1);
    ladoE(t, 43.5, 45.05, (J() + zS('simao')) / 2 + 0.06, 38);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 43.6, 45.0, 'falaCalmo', 'calmo'), blink: false, look: -0.8, ...PALMA_E }), L);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'confuso', blink: false, look: 0.9, sentado: true, ...misturaPose(MESA_M, QUEIXO, ease(t, 43.9, 44.3)) }, L);
  } else if (t < 46.55) {
    // ——— 20 · "depois de ser perdoado": no quadro — o credor abre os braços: as pilhas afundam no chão; os dois comemoram, o que devia muito pula mais alto ———
    _cena = '20 perdoado'; _foco = ['credor', 'dev1', 'dev2']; _alt = 0.25;
    L = ambiente(AMB.historia);
    camAt([QX, 1.45, 5.4], [QX, 0.95, -1.2], 44);
    moldura(true);
    PILHA_MUITO.visible = PILHA_POUCO.visible = true;
    const some = ease(t, 45.6, 46.05);
    PILHA_MUITO.scale.set(1, Math.max(0.001, 1 - some), 1); PILHA_POUCO.scale.set(1, Math.max(0.001, 1 - some), 1);
    for (let i = 0; i < 8; i++) { const f = clamp((t - 45.65 - i * 0.05) / 0.7); if (f > 0 && f < 1) glow(QX + (i < 5 ? -0.42 : 0.42) + (rnd(i) - 0.5) * 0.4, 0.2 + f * 1.0, -0.1, 0.12, 0.8 * Math.sin(f * Math.PI)); }
    const abre = ease(t, 45.35, 45.7), fes = ease(t, 45.75, 46.0);
    pessoa('credor', QX, -2.85, { e: abre > 0.5 ? 'alegre' : 'focus', blink: false, look: 0, ...misturaPose(SOLTO, ABRE, abre) }, L);
    pessoa('dev1', QX - 0.85, -0.75, { e: fes > 0.5 ? 'alegre' : 'medo', blink: false, look: 0.6, ...misturaPose({ ...ik(-1, 250, 560), ...ik(1, 350, 560) }, { armL: 2.5, bendL: -0.2, armR: 2.5, bendR: -0.2 }, fes) }, L, pula(t, 45.8, 7, 0.14));
    pessoa('dev2', QX + 0.85, -0.75, { e: fes > 0.5 ? 'alegre' : 'sad', blink: false, look: -0.6, ...misturaPose(SOLTO, PALMAS, fes) }, L, pula(t, 45.85, 7, 0.04, 1));
  } else if (t < 48.0) {
    // ——— 21 · "aí ele vira o jogo": de frente — Jesus tira o olhar de Simão e o leva até a mulher, abrindo a mão para ela ———
    _cena = '21 vira'; _foco = ['jesus'];
    sala(1);
    closeJ(t, 46.55, 48.0, -2.25, -2.4);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: lerp(-0.6, 0.8, ease(t, 46.95, 47.35)), ...misturaPose(PALMA_E, PALMA_D, ease(t, 47.04, 47.5)) }), L);
  } else if (t < 49.35) {
    // ——— 22 · "fala que na casa do fariseu": os dois de lado — Jesus fala firme e sereno; Simão escuta, sério ———
    _cena = '22 casa fariseu'; _foco = ['jesus', 'simao']; _alt = 0.25;
    sala(1);
    ladoE(t, 48.0, 49.35, (J() + zS('simao')) / 2 + 0.06, 40);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 48.0, 49.3, 'falaCalmo', 'calmo'), blink: false, look: -0.8, ...PALMA_E }), L);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'sad', blink: false, look: 0.9, sentado: true, ...MESA_M }, L);
  } else if (t < 51.45) {
    // ——— 23 · "ninguém nem ofereceu água pros pés": lembrança da chegada — Simão de braços cruzados na porta; Jesus olha a bacia; em "água", a bacia e o jarro VAZIOS, de perto ———
    L = ambiente(AMB.tarde);
    if (t < 50.45) {
      _cena = '23 agua'; _foco = ['jesus', 'simao']; _alt = 0.25;
      camMove(t, 49.35, 50.45, [PORTA_X + 0.95, 2.0, PORTA_Z + 7.6], [PORTA_X + 0.95, 1.95, PORTA_Z + 7.4], [PORTA_X + 1.0, 0.8, PORTA_Z + 0.6], [PORTA_X + 1.02, 0.8, PORTA_Z + 0.6], 44);
      pessoa('simao', PORTA_X + 0.15, PORTA_Z + 0.55, { e: 'firme', blink: false, look: 0.6, cruza: true }, L);
      pessoa('jesus', PORTA_X + 1.15, PORTA_Z + 0.95, { e: 'calmo', blink: false, look: t < 49.9 ? -0.6 : 0.95, ...SOLTO }, L);
    } else {
      _cena = '23b bacia vazia';
      camMove(t, 50.45, 51.45, [PORTA_X + 1.85, 1.45, PORTA_Z + 2.55], [PORTA_X + 1.87, 1.4, PORTA_Z + 2.4], [PORTA_X + 1.85, 0.1, PORTA_Z + 0.75], [PORTA_X + 1.86, 0.1, PORTA_Z + 0.75], 40);
    }
  } else if (t < 52.9) {
    // ——— 24 · "nem beijo de boas-vindas": mais perto, na porta — Simão de braços cruzados vira o rosto; nada de abraço nem beijo ———
    _cena = '24 beijo'; _foco = ['simao', 'jesus']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([PORTA_X + 0.75, 1.45, PORTA_Z + 6.6], [PORTA_X + 0.75, 1.1, PORTA_Z + 0.6], 34);
    const vira = ease(t, 51.7, 52.0);
    pessoa('simao', PORTA_X + 0.33, PORTA_Z + 0.6, { e: 'firme', blink: false, look: lerp(0.8, -0.9, vira), nega: -10 * vira, cruza: true }, L);
    pessoa('jesus', PORTA_X + 1.17, PORTA_Z + 0.75, { e: vira > 0.5 ? 'sad' : 'calmo', blink: false, look: -0.8, ...SOLTO }, L);
  } else if (t < 53.85) {
    // ——— 25 · "nem óleo": o frasco de óleo fechado na prateleira, intocado ———
    _cena = '25 oleo';
    sala(1); PAREDE_D.visible = true; TETO.forEach(o => o.visible = false); NICHO_D.forEach(o => o.visible = false);
    camMove(t, 52.9, 53.85, [SX + 2.05, 1.72, -0.2], [SX + 2.2, 1.7, -0.4], [SX + 3.1, 1.6, -1.0], [SX + 3.1, 1.6, -1.0], 40);
  } else if (t < 57.15) {
    // ——— 26 · "e aquela pessoa fez tudo com lágrimas e coragem": aos pés — Jesus abre a mão para ela; lágrimas caem; em "coragem" ela ergue a cabeça e olha para ele ———
    _cena = '26 fez tudo'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    pesCam(t, 53.85, 57.15, 4.4, 4.25, 0.62, 42, 2.15, 2.1, 0.38);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 53.9, 57.0, 'falaCalmo', 'calmo'), blink: false, look: 0.8, ...misturaPose(MESA_M, PALMA_D, ease(t, 54.1, 54.5)), pesPerfume: 1 }), L);
    const ergue = ease(t, 56.2, 56.6), lean = -14 * (1 - ergue), ac = 36 * (1 - ergue);
    mulherPes({ e: ergue > 0.5 ? 'alegre' : 'chora', look: -0.8, lean, aceno: ac, cima: 0.3 * ergue, ...SEGURA, alabastro: { a: 0, aberto: true } });
    lagrimas(t, 'mulher', [55.45, 55.65, 55.9], 210, ac, lean, 0.12);
    perfumeAr(t, 24.0, 1, peJ(0), 1.0, 8);
  } else if (t < 60.9) {
    // ——— 27 · "então os muitos erros foram perdoados porque amou muito": de perto — nuvenzinhas cinzentas em volta dela; em "perdoados" viram luz dourada e sobem; em "amou" a luz quente cresce atrás dela ———
    _cena = '27 perdoados'; _foco = ['mulher']; _alt = 0.40;
    sala(1);
    closeM(t, 57.15, 60.9, 3.6, 3.45, 0.85, 36, 1.35, 1.35);
    const perd = ease(t, 58.72, 59.4), luz = ease(t, 59.6, 60.3);
    mulherPes({ e: t < 58.72 ? 'sad' : perd < 0.6 ? 'chora' : 'alegre', look: -0.6, cima: 0.25 * perd, ...SEGURA, alabastro: { a: 0, aberto: true } });
    const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), C = doCartao('mulher', 300, 430 + 210);
    const POS = [[-0.62, 0.42], [0.62, 0.38], [-0.7, 0.0], [0.72, -0.05], [-0.42, 0.72], [0.45, 0.7], [0.05, 0.85]];
    POS.forEach(([dx, dy], i) => { const ap = ease(t, 57.64 + i * 0.08, 57.9 + i * 0.08), sobe = clamp((t - 58.72 - i * 0.05) / 0.9);
      if (ap <= 0 || sobe >= 1) return;
      const P = C.clone().addScaledVector(R, dx * (1 + 0.3 * sobe)); P.y += dy + sobe * sobe * 1.2 + 0.02 * Math.sin(t * 3 + i);
      nuvem(P, 0.85 * ap * (1 - sobe * 0.7), mixc('#8a8690', '#ffd070', clamp(sobe * 3)));
      if (sobe > 0) glow(P.x, P.y, P.z + 0.05, 0.3 * (1 - sobe * 0.5), 0.5 * Math.sin(sobe * Math.PI)); });
    const T0 = doCartao('mulher', 300, 120 + 210);
    glow(T0.x, T0.y + 0.45, T0.z - 0.4, 2.0, 0.38 * luz);
  } else if (t < 62.7) {
    // ——— 28 · "a mesa toda fica em choque": a mesa inteira — os convidados se viram uns para os outros e, em "choque", ficam de boca aberta ———
    _cena = '28 choque'; _foco = TODOS;
    sala(1);
    if (t < 61.75) {
      TETO.forEach(o => o.visible = false); camMove(t, 60.9, 61.75, [SX, 5.5, 1.3], [SX, 5.45, 1.2], [SX, 0.65, -3.75], [SX, 0.65, -3.75], 46);
      pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: 0.6, ...MESA_M }), L);
      mesa(t, L, (k, i) => ({ e: t > 61.04 ? 'confuso' : 'focus', blink: false, look: t > 61.04 ? (i % 2 ? 0.8 : -0.8) * Math.sign(OLHA[k]) : -OLHA[k] * 0.6 }));
    } else {   // [050 revisão] de lado, três convidados: em "choque" (62,36) a boca abre em "O"
      _cena = '28b choque lado'; _foco = DIR; _alt = 0.25;
      ladoD(t, 61.75, 62.7, zS('c4') + 0.12, 48);
      mesa(t, L, (k, i) => ({ e: t > 62.3 ? 'choque' : 'confuso', blink: false, look: -0.9 }), DIR);
    }
  } else if (t < 65.2) {
    // ——— 29 · "quem é esse que perdoa assim?": do outro lado — um convidado cochicha no ouvido do outro; em "perdoa" os dois olham para Jesus, confusos ———
    _cena = '29 cochicho'; _foco = ['c3', 'c4']; _alt = 0.25;
    sala(1);
    ladoD(t, 62.7, 65.2, (zS('c3') + zS('c4')) / 2 + 0.12, 36);
    const olha = t > 64.12;
    pessoa('c4', xS('c4'), zS('c4'), { e: olha ? 'confuso' : 'choque', blink: false, look: olha ? -0.9 : -0.8, sentado: true, ...MESA_M }, L);
    pessoa('c3', xS('c3'), zS('c3'), { e: 'confuso', blink: false, look: olha ? -0.9 : 0.8, sentado: true, lean: olha ? 0 : 5, ...(olha ? MESA_M : { ...ik(-1, 250, 640) }), cochicha: !olha }, L);
  } else if (t < 67.3) {
    // ——— 30 · "e Jesus só olha pra ela e manda": aos pés — Jesus olha para ela com ternura; ela ergue os olhos para ele ———
    _cena = '30 olha pra ela'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    pesCam(t, 65.2, 67.3, 4.3, 4.15, 0.75, 42, 1.8, 1.8, 0.38);
    pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: false, look: lerp(0.2, 0.85, ease(t, 65.7, 66.0)), ...misturaPose(MESA_M, PALMA_D, ease(t, 66.6, 67.0)), pesPerfume: 1 }), L);
    mulherPes({ e: t < 66.3 ? 'sad' : 'alegre', look: -0.8, cima: 0.3 * ease(t, 66.2, 66.5), lean: -4, ...SEGURA, alabastro: { a: 0, aberto: true } });
  } else if (t < 70.0) {
    // ——— 31 · "tua fé te salvou, vai em paz": mais perto — Jesus fala sorrindo; em "vai" ela se levanta, sorrindo, com o frasco vazio nas mãos ———
    _cena = '31 vai em paz'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    L = ambiente(AMB.sala); salaLuz(1.1); _lamp = 0.9;
    pesCam(t, 67.3, 70.0, 4.5, 4.4, 0.95, 40, 1.35, 1.35, 0.4);
    pessoa('jesus', SX, J(), jesusP({ e: fala(t, 67.32, 69.5, 'falaFeliz', 'alegre'), blink: false, look: 0.85, ...PALMA_D, pesPerfume: 1 }), L);
    const lev = ease(t, 68.8, 69.4);
    mulherPes({ e: 'alegre', look: -0.8, cima: 0.3 * (1 - lev), ajoelhado: 1 - lev, lean: 0, ...SEGURA, alabastro: { a: 0, aberto: true } });
  } else if (t < 72.95) {
    // ——— 32 · "e eu fico pensando como deve ser respirar pela primeira vez": ela sai pela porta para a rua dourada, para e respira fundo ———
    _cena = '32 respirar'; _foco = ['mulher']; _alt = 0.25;
    L = ambiente(AMB.dourado);
    camAt([PORTA_X + 0.55, 1.5, PORTA_Z + 5.4], [PORTA_X + 0.55, 1.2, PORTA_Z], 40);
    const k = ease(t, 70.0, 71.55), x = lerp(PORTA_X, PORTA_X + 0.75, k), z = lerp(PORTA_Z + 0.35, PORTA_Z + 2.0, k);
    const resp = ease(t, 71.9, 72.5) * (1 - 0.4 * ease(t, 72.6, 72.95));
    pessoa('mulher', x, z, { e: t > 71.9 ? 'reverente' : 'alegre', blink: false, look: 0, cima: 0.35 * resp, bob: -0.012 * resp, ...misturaPose(SEGURA, ABRACA, resp), alabastro: { a: 0, aberto: true }, ...(k < 1 ? passo(t, 6) : {}) }, L);
    const P = doCartao('mulher', 300, 120);
    glow(P.x + 0.6, P.y + 0.6, P.z - 0.8, 2.4, 0.35 + 0.2 * resp);
  } else {
    // ——— 33 · "depois de anos sendo só rótulo": ela sorri na rua; atrás, os que apontavam baixam o dedo e sorriem também ———
    _cena = '33 rotulo'; _foco = ['mulher']; _alt = 0.40;
    L = ambiente(AMB.dourado);
    const cx = CDX + 1.0;
    camMove(t, 72.95, DUR, [cx, 1.5, 5.6], [cx, 1.5, 5.3], [cx, 1.1, -1], [cx, 1.1, -1], 40);
    pessoa('mulher', cx, 1.0, { e: 'alegre', blink: B(t, 9), look: 0.1, ...SEGURA, alabastro: { a: 0, aberto: true } }, L);
    const baixa = ease(t, 74.3, 75.4);
    [['povo1', -1.25, -1.4, 1], ['povo4', 1.25, -1.5, -1], ['povo3', -0.5, -2.6, 1], ['povo5', 0.55, -2.7, -1]].forEach(([k, dx, z, s], i) => {
      const alvo = s > 0 ? { armL: 0.3, bendL: -0.3, ...ik(1, 420, 470) } : { armR: 0.3, bendR: -0.3, ...ik(-1, 180, 470) };
      pessoa(k, cx + dx, z, { e: baixa > 0.5 ? 'alegre' : 'firme', blink: false, look: s * 0.6, ...misturaPose(alvo, SOLTO, baixa), dedo: s > 0 && baixa < 0.4, dedoE: s < 0 && baixa < 0.4 }, L); });
  }

  { const dx = SX - cam.position.x, dz = J() - cam.position.z, l = Math.hypot(dx, dz) || 1; BANCO.position.set(SX + dx / l * 0.25, 0, J() + dz / l * 0.25); BANCO.rotation.y = Math.atan2(-dx, -dz); }
  if (_lamp > 0) lampGlowAgora(_lamp);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { render(t); return auditoria(); };
window._cards = cards;
window._toque = t => { render(t); const ac = window._ac || 0, ln = window._ln || 0; const [u, v] = rotCard(300, 160 + 210 + ac, ln), T = doCartao('mulher', u, v).project(cam), P = peJ(0).project(cam); return [((T.x - P.x) * W / 2).toFixed(0), ((P.y - T.y) * H / 2).toFixed(0), Math.hypot((T.x - P.x) * W / 2, (T.y - P.y) * H / 2).toFixed(0)]; };   // [050 revisão] distância testa→pés no quadro (px)
render(0);
window.READY = true;
