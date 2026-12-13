// 027 · A traição de Judas — estilo Cartoon 3D. Sem texto, letras ou números (as "trinta moedas" são a bolsinha e as moedas de prata na palma).
// Para todas as idades: nenhuma violência; a narração vai do combinado com os sacerdotes até a ceia ("sou eu, mestre?") e NÃO cita o fim de Judas.
// Sem pisca-pisca: a luz muda de forma contínua. Linha do tempo = narração (027_traicao-judas.mp3, 76,08 s).
// Lugares: a cidade de Jerusalém (x = 240, de dia e à noite, com a casa da ceia em x = 232), o pátio do templo (x = -200) e a sala da ceia (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 76.08;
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
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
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

// ——— A CIDADE (x = 240): muralha, casas ao fundo, casas da rua, a casa da ceia (andar de cima) ———
const CDX = 240;
const JANELAS = [];   // janelinhas acesas: só à noite
let JANELA_CEIA;
const HX = CDX - 8.2, HZ = -3.6;   // a casa do homem do cântaro (sala do andar de cima)
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#c8b080', 40) })), CDX, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 5, 2), toon('#b8a080')), CDX, 2.5, -40, 0.06);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(box(3, 7.5, 3), toon('#c0a888')), CDX - 35 + i * 10, 3.75, -39.5, 0.06);
  for (let i = 0; i < 18; i++) { const x = CDX - 30 + i * 3.4, h = 3 + rnd(i * 5) * 3; casa(x, -44 - rnd(i) * 3, 3, h + 3, 3, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  for (let i = 0; i < 18; i++) JANELAS.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), CDX - 30 + i * 3.4 + rnd(i) * 1.2, 5.6 + rnd(i * 3) * 2.2, -42.4, 0));
  // casas da rua (mais perto)
  for (const [x, z, w, h, c] of [[-14, -9, 4, 4.2, '#efe4cc'], [-3.5, -10, 4.5, 5, '#e6dcc4'], [1.5, -11, 4, 3.6, '#f2e8d4'], [6.5, -9.5, 4.2, 4.6, '#efe4cc'], [11.5, -10, 4, 3.8, '#e6dcc4'], [-18.5, -10, 4, 4.6, '#f2e8d4']]) {
    casa(CDX + x, z, w, h, 3, c);
    JANELAS.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), CDX + x - w * 0.22, h * 0.62, z + 1.52, 0));
  }
  // a casa do homem do cântaro: dois andares, porta embaixo, janela grande em cima (a sala da ceia), escada por fora
  add(scene, new THREE.Mesh(box(4.2, 4.8, 3), toon('#ead8b4', { map: barro })), HX, 2.4, HZ, 0.05);
  add(scene, new THREE.Mesh(box(4.4, 0.24, 3.2), toon('#b8925a')), HX, 4.92, HZ, 0.03);
  add(scene, new THREE.Mesh(box(0.95, 1.8, 0.1), toon('#6a4428')), HX - 0.9, 0.9, HZ + 1.52, 0.03);
  add(scene, new THREE.Mesh(box(4.25, 0.14, 0.12), toon('#b8925a')), HX, 2.5, HZ + 1.52, 0.02);
  JANELA_CEIA = add(scene, new THREE.Mesh(box(1.5, 1.0, 0.08), new THREE.MeshBasicMaterial({ color: '#4a3424' })), HX + 0.6, 3.55, HZ + 1.52, 0.03);
  for (const [x, z] of [[-11.5, -6], [3.5, -6.5], [-1, -6], [9, -6]]) palmeira(CDX + x, z, 4.4);
  // o muro do canto (onde Judas espia)
  add(scene, new THREE.Mesh(box(1.1, 3.0, 0.7), toon('#e2d0ac', { map: barro })), CDX - 12.55, 1.5, 1.35, 0.04);
  for (const [x, z] of [[-4.6, -2.6], [4.2, -3.4], [12, -3]]) rocha(CDX + x, z, 0.45, Math.round(x * 3), 0.6);
}
const LUZ_JAN = new THREE.PointLight('#ffb860', 0, 6, 1.2); LUZ_JAN.position.set(HX + 0.6, 3.5, HZ + 2.3); scene.add(LUZ_JAN);

// ——— PÁTIO DO TEMPLO (x = -200): piso de pedra, colunata, porta dourada ———
const PX = -200;
{
  const piso = textura('#d8ccb4', g => { g.strokeStyle = 'rgba(120,100,80,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 30);
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: piso })), PX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(40, 7, 0.6), toon('#efe4cc')), PX, 3.5, -4.5, 0.05);
  add(scene, new THREE.Mesh(box(40, 0.5, 0.8), toon('#e0b850')), PX, 7.0, -4.4, 0.03);
  for (let i = 0; i < 11; i++) { const x = PX - 10 + i * 2; if (Math.abs(x - PX) < 0.5) continue; add(scene, new THREE.Mesh(cil(0.28, 0.32, 5.6, 14), toon('#f6efe0')), x, 2.8, -3.6, 0.03); add(scene, new THREE.Mesh(box(0.8, 0.25, 0.8), toon('#e8c860')), x, 5.7, -3.6, 0.02); }
  add(scene, new THREE.Mesh(box(22, 0.4, 1.2), toon('#e2d6bc')), PX, 6.0, -3.6, 0.03);
  // a grande porta dourada do templo
  add(scene, new THREE.Mesh(box(2.4, 4.0, 0.2), toon('#c89a3a')), PX + 0.2, 2.0, -4.12, 0.04);
  for (const dx of [-0.6, 0.6]) for (const dy of [1.1, 2.9]) add(scene, new THREE.Mesh(box(0.8, 1.3, 0.06), toon('#e8c050')), PX + 0.2 + dx, dy, -3.99, 0.02);
  add(scene, new THREE.Mesh(box(3.0, 0.35, 0.4), toon('#e0b850')), PX + 0.2, 4.2, -4.0, 0.03);
  for (const x of [-7, 7]) palmeira(PX + x, -5.8, 5.0);
}

// ——— A SALA DA CEIA (x = 400): paredes, janela com a noite, mesa comprida, pães, copos, tigela, lamparinas ———
const SX = 400, MZ0 = -4.65, MZ1 = -0.15, MW = 0.92, MH = 0.56;
const SEAT = { jesus: [0, -5.0] };
{
  const parede = textura('#d8bc90', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(12, 0.06, 16), toon('#ffffff', { map: chaoTx('#9a7a58', 6) })), SX, 0.0, -1, 0);
  add(scene, new THREE.Mesh(box(7, 4.4, 0.3), toon('#ffffff', { map: parede })), SX, 2.2, -6.3, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.4, 14), toon('#ffffff', { map: parede })), SX + s * 3.35, 2.2, 0.6, 0.04);
  add(scene, new THREE.Mesh(box(7, 0.2, 16), toon('#7a5a3a')), SX, 4.4, 0.6, 0.03);   // o teto (nada de céu acima das paredes)
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(7, 0.18, 0.22), toon('#5a3a24')), SX, 4.22, -5.6 + i * 2.2, 0.02);
  // a janela com a noite lá fora
  add(scene, new THREE.Mesh(box(1.3, 1.3, 0.1), toon('#6a4a30')), SX + 1.7, 2.45, -6.12, 0.03);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshBasicMaterial({ color: '#16204a', fog: false })), SX + 1.7, 2.45, -6.05, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), SX + 1.95, 2.7, -6.04, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.02, 6), new THREE.MeshBasicMaterial({ color: '#fff8e0', fog: false })), SX + 1.3 + rnd(i * 3) * 0.75, 2.1 + rnd(i * 7) * 0.75, -6.04, 0);
  add(scene, new THREE.Mesh(box(0.06, 1.05, 0.04), toon('#6a4a30')), SX + 1.7, 2.45, -6.02, 0);
  // tapetes e almofadas no chão, dos dois lados da mesa
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.1, 0.04, 4.8), toon(s < 0 ? '#a84a3a' : '#3a6a8a')), SX + s * 0.8, 0.03, -2.45, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.04, 1.0), toon('#a87a2a')), SX, 0.03, -5.0, 0);
  // a mesa
  const mz = (MZ0 + MZ1) / 2, ml = MZ1 - MZ0;
  add(scene, new THREE.Mesh(box(MW, 0.08, ml), toon('#8a5a34')), SX, MH - 0.04, mz, 0.03);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) add(scene, new THREE.Mesh(box(0.08, MH - 0.08, 0.08), toon('#6a4228')), SX + dx * (MW / 2 - 0.08), (MH - 0.08) / 2, mz + dz * (ml / 2 - 0.1), 0.02);
  add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, ml - 0.1), toon('#f2ead8')), SX, MH + 0.005, mz, 0);
  // pães, copos e pratos
  for (const z of [-3.9, -2.4, -0.9]) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), toon('#d89a4a')), SX - 0.12, MH + 0.06, z, 0.015).scale.set(1, 0.5, 1); add(scene, new THREE.Mesh(esfera(0.11, 14, 10), toon('#c8883a')), SX + 0.14, MH + 0.05, z + 0.35, 0.015).scale.set(1, 0.5, 1); }
  for (const z of [-3.2, -1.7, -0.5]) add(scene, new THREE.Mesh(cil(0.05, 0.04, 0.13, 12), toon('#b0703a')), SX + 0.2 * (z > -2 ? -1 : 1), MH + 0.07, z, 0.012);
  for (const z of [-4.05, -3.3, -2.55, -1.8, -1.05, -0.4]) for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.11, 0.09, 0.03, 16), toon('#d8c8a8')), SX + s * 0.3, MH + 0.02, z, 0.01);
  // as lamparinas (com chama)
  for (const z of [-3.0, -1.4]) { add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX, MH + 0.04, z, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 0.07, MH + 0.12, z, 0); }
  // nichos com lamparina na parede do fundo
  for (const dx of [-1.6, 0]) { add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), SX + dx, 2.0, -6.05, 0.02); add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX + dx, 2.1, -6.0, 0.012).scale.set(1.5, 0.6, 1); }
}
const PAO_JUDAS = add(scene, new THREE.Mesh(esfera(0.12, 14, 10), toon('#d89a4a')), SX + 0.22, MH + 0.06, -4.15, 0.015); PAO_JUDAS.scale.set(1, 0.5, 1);
const TIGELA = new THREE.Group(); scene.add(TIGELA);
{
  add(TIGELA, new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon('#a8603a', { side: THREE.DoubleSide })), 0, 0.15, 0, 0.012);
  add(TIGELA, new THREE.Mesh(new THREE.CircleGeometry(0.15, 20), toon('#7a3a2a')), 0, 0.13, 0, 0).rotation.x = -Math.PI / 2;
  TIGELA.position.set(SX + 0.22, MH, -4.5);
}
const LAMPS = [-3.0, -1.4, -5.6].map((z, i) => { const l = new THREE.PointLight('#ffb860', 0, 7, 1.2); l.position.set(SX + (i === 2 ? -0.8 : 0), i === 2 ? 2.4 : 1.1, z); scene.add(l); return l; });

const GLOWS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  judas: { pele: '#d0a07a', manto: '#c08a3a', faixa: '#6a4a22', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12', prata: true },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  d1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  d4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  d5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  d7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d8: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
  d9: { pele: '#b98a62', manto: '#7a6a5a', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  sacerdote: { pele: '#d9a87e', manto: '#3a5aa0', barra: '#e8c060', faixa: '#e8c060', turbante: '#f2ecdc', turbante2: '#e8c060', turbanteAlto: true, cabelo: '#8a8680', estilo: 'curto', barba: '#b8b4ac', prata: true },
  sac2: { pele: '#c99a72', manto: '#5a3a8a', barra: '#e8c060', faixa: '#e8c060', turbante: '#f2ecdc', turbante2: '#5a3a8a', cabelo: '#2a1d16', estilo: 'curto', barba: '#5a4a3a' },
  sac3: { pele: '#e2b98f', manto: '#2a6a7a', barra: '#e8c060', faixa: '#e8c060', turbante: '#f2ecdc', turbante2: '#2a6a7a', cabelo: '#8a8680', estilo: 'curto', barba: '#d8d4cc' },
  homem: { pele: '#c99a72', manto: '#b0905a', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a4a4a', faixa: '#3a2a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#6a5a4a' },
  mulher2: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  mulher3: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
};
const HD = { jesus: 2, judas: 2.5, sacerdote: 1.8, pedro: 1.6, joao: 1.6 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };   // mãos pousadas na frente (à mesa)
// mão até um ponto do mundo; sentado = o corpo do desenho desce 150
const maoAte = (k, side, Wp, sentado = false) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - (sentado ? 150 : 0)); };

// ——— os lugares à mesa: João e Pedro à esquerda; Judas à direita, bem ao lado de Jesus ———
const ESQ = ['joao', 'pedro', 'd1', 'd2', 'd3', 'd4'], DIR = ['judas', 'd5', 'd6', 'd7', 'd8', 'd9'], ZS = [-4.3, -3.55, -2.8, -2.05, -1.3, -0.55];
ESQ.forEach((k, i) => SEAT[k] = [-0.8, ZS[i]]); DIR.forEach((k, i) => SEAT[k] = [0.8, ZS[i]]);
const OLHA = { joao: 0.6, pedro: 0.5, d1: 0.4, d2: 0.3, d3: 0.3, d4: 0.2, judas: -0.6, d5: -0.5, d6: -0.4, d7: -0.3, d8: -0.3, d9: -0.2 };
function mesa(t, L, f = () => ({}), so = null) {
  const B = s => blinkAt(t, s);
  [...ESQ, ...DIR].forEach((k, i) => {
    if (so && !so.includes(k)) return;
    const [dx, z] = SEAT[k];
    pessoa(k, SX + dx, z, { e: 'happy', blink: B(i + 20), look: OLHA[k], sentado: true, ...MESA_M, ...(k === 'judas' ? { bolsaCinto: true } : {}), ...f(k, i) }, L);
  });
}

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
const lua = (x, z) => { LUA.visible = true; LUA.position.set(x, 26, z - 130); };

const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#ffd8a8', ki: 1.3, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
  dia: { top: '#4a9ae8', hor: '#cfe6f4', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusc: { top: '#2a2c60', hor: '#d88a6a', hs: '#ecd6d4', hg: '#5a4a50', hi: 2.0, kc: '#ffb888', ki: 1.4, luz: '#f4e4de', fog: '#8a6a78', nuv: '#c89a9a' },
  aurora: { top: '#5a6ac0', hor: '#ffc89a', hs: '#fff0e4', hg: '#8a7068', hi: 2.3, kc: '#ffd0a0', ki: 1.9, luz: '#fff4ea', fog: '#f0c8b0', nuv: '#fff0e8' },
  sala: { top: '#101a40', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaTriste: { top: '#101a40', hor: '#3a4878', hs: '#e8c8a8', hg: '#4a3430', hi: 1.65, kc: '#f0a878', ki: 1.0, luz: '#f4e2d4', fog: '#2a1e18', nuv: '#5a6488' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
function noiteCidade(k = 1) { JANELAS.forEach(j => j.visible = k > 0.5); JANELA_CEIA.material.color.set(mixc('#4a3424', '#ffc870', k)); LUZ_JAN.intensity = 2.0 * k; }
function salaLuz(k = 1) { LAMPS.forEach((l, i) => l.intensity = (i === 2 ? 1.2 : 1.6) * k); }
// fala: boca abrindo e fechando
const fala = (t, a, b, e1 = 'talk', e0 = 'neutral') => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; noiteCidade(0); salaLuz(0); PAO_JUDAS.visible = true; TIGELA.visible = true;
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.21) {
    // ——— 1 · "tipo assim: Judas, que era do grupo dos doze": Judas em primeiro plano; a câmera recua e mostra os doze com Jesus no meio ———
    L = ambiente(AMB.dia);
    camMove(t, 1.6, 3.1, [CDX + 1.0, 1.55, 3.6], [CDX + 0.1, 2.9, 12.5], [CDX + 0.95, 1.35, 0], [CDX + 0.1, 1.15, -1.2], 40);
    pessoa('jesus', CDX, -1.2, { e: 'happy', blink: B(1), look: 0.2, ...ABRE }, L);
    const tras = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'], meio = [['joao', -0.75], ['d7', 0.75], ['d8', -1.5], ['d9', 1.5]];
    tras.forEach((k, i) => pessoa(k, CDX - 2.0 + i * 0.8, -2.5, { e: 'happy', blink: B(i + 2), look: (i < 3 ? 0.5 : -0.5), ...SOLTO }, L));
    meio.forEach(([k, x], i) => pessoa(k, CDX + x, -1.35, { e: 'happy', blink: B(i + 9), look: x < 0 ? 0.6 : -0.6, ...SOLTO }, L));
    pessoa('pedro', CDX - 1.15, 0, { e: 'happy', blink: B(14), look: 0.5, ...SOLTO }, L);
    pessoa('judas', CDX + 1.1, 0, { e: 'happy', blink: false, look: -0.2, ...SOLTO }, L);
  } else if (t < 5.6) {
    // ——— 2 · "simplesmente some um pouco": o grupo segue com Jesus; Judas fica para trás, olha de lado e sai andando para a esquerda ———
    L = ambiente(AMB.dia);
    camAt([CDX - 1.4, 1.6, 6.2], [CDX - 1.4, 1.2, -1], 42);
    const g = (t - 3.21) * 0.55;
    pessoa('jesus', CDX - 0.9 + g, -2.6, { e: 'happy', blink: B(1), look: 0.6, ...SOLTO, ...passo(t, 6) }, L);
    pessoa('pedro', CDX - 1.8 + g, -3.0, { e: 'happy', blink: B(2), look: 0.6, ...SOLTO, ...passo(t, 6, 1) }, L);
    pessoa('joao', CDX - 0.1 + g, -3.1, { e: 'happy', blink: B(3), look: -0.6, ...SOLTO, ...passo(t, 6, 2) }, L);
    pessoa('d1', CDX - 2.7 + g, -3.4, { e: 'happy', blink: B(4), look: 0.6, ...SOLTO, ...passo(t, 6, 3) }, L);
    const sai = ease(t, 4.33, 5.45), anda = t >= 4.33 && t < 5.45;
    pessoa('judas', lerp(CDX - 1.55, CDX - 4.0, sai), 0.4, { e: 'disfarca', blink: false, look: t < 4.33 ? 1 : -1, ...SOLTO, ...(anda ? passo(t, 7.5) : {}) }, L);
  } else if (t < 10.54) {
    // ——— 3 · "e vai direto nos chefões religiosos perguntar quanto valia entregar Jesus": no pátio do templo, Judas chega aos três sacerdotes e pergunta o preço ———
    L = ambiente(AMB.dia);
    const perto = t >= 7.95;
    if (!perto) camAt([PX + 0.35, 1.75, 7.6], [PX + 0.35, 1.3, -0.6], 42);
    else camMove(t, 7.95, 10.5, [PX + 0.15, 1.55, 4.7], [PX + 0.15, 1.55, 4.4], [PX + 0.15, 1.25, -0.4], [PX + 0.15, 1.25, -0.4], 42);
    const xj = lerp(PX - 1.0, PX - 0.38, ease(t, 5.62, 6.9)), anda = t < 6.9;
    cards.judas.m.position.set(xj, 0, 0.1); cards.sacerdote.m.position.set(PX + 0.6, 0, 0); cam.updateMatrixWorld();
    let pj;
    if (t < 7.95) pj = { e: 'focus', look: 1, ...SOLTO, ...(anda ? passo(t, 7) : {}) };
    else if (t < 9.3) pj = { e: fala(t, 7.95, 9.3, 'talk', 'disfarca'), look: 1, armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.9 };   // a palma aberta, para cima: "quanto?"
    else { const of = V3(PX + 0.12, 1.0, 0.1); pj = { e: fala(t, 9.3, 10.0, 'falaFocus', 'focus'), look: 1, ...maoAte('judas', 1, of), ...maoAte('judas', -1, of.clone().add(V3(-0.1, -0.04, 0))) }; }   // oferece, com as duas mãos estendidas para o sacerdote: "entregar Jesus"
    pessoa('judas', xj, 0.1, { blink: false, ...pj }, L);
    const ouve = t >= 7.95, int = t >= 9.6;
    pessoa('sacerdote', PX + 0.6, 0, { e: int ? 'confuso' : ouve ? 'focus' : 'neutral', blink: B(3), look: -0.8, ...MAOS }, L);
    pessoa('sac2', PX + 1.05, -1.1, { e: int ? 'surprised' : 'neutral', blink: B(4), look: -0.8, ...MAOS }, L);
    pessoa('sac3', PX + 0.05, -1.35, { e: int ? 'confuso' : 'neutral', blink: B(5), look: -0.3, ...MAOS }, L);
  } else if (t < 13.15) {
    // ——— 4a · "eles nem piscam e soltam…": o sacerdote assente e entrega a bolsinha de moedas, de mão em mão ———
    L = ambiente(AMB.dia);
    camAt([PX + 0.15, 1.55, 4.4], [PX + 0.15, 1.25, -0.4], 42);
    cards.judas.m.position.set(PX - 0.38, 0, 0.1); cards.sacerdote.m.position.set(PX + 0.6, 0, 0); cam.updateMatrixWorld();
    const estende = ease(t, 11.5, 12.25), entregou = t >= 12.6;
    const meio = V3(PX + 0.11, 0.95, 0.05);
    const dS = V3(PX + 0.45, 0.82, 0.02).lerp(meio, estende);
    pessoa('sacerdote', PX + 0.6, 0, { e: 'happy', blink: false, look: -0.8, aceno: 7 * Math.max(0, Math.sin(clamp((t - 10.7) / 0.7) * Math.PI)), ...MAOS, ...(entregou ? {} : { ...maoAte('sacerdote', -1, dS), bolsa: 'e' }) }, L);
    const pega = ease(t, 12.0, 12.4), dJ = V3(PX - 0.2, 0.8, 0.1).lerp(meio, pega), volta = ease(t, 12.6, 13.1);
    const mj = entregou ? V3(meio.x, meio.y, meio.z).lerp(V3(PX - 0.15, 0.85, 0.12), volta) : dJ;
    pessoa('judas', PX - 0.38, 0.1, { e: entregou ? 'happy' : 'surprised', blink: false, look: 1, armL: 0.3, bendL: -0.3, ...(t >= 11.9 ? maoAte('judas', 1, mj) : SOLTO), ...(entregou ? { bolsa: 'd' } : {}) }, L);
    pessoa('sac2', PX + 1.05, -1.1, { e: 'happy', blink: B(4), look: -0.8, ...MAOS }, L);
    pessoa('sac3', PX + 0.05, -1.35, { e: 'focus', blink: B(5), look: -0.3, ...MAOS }, L);
  } else if (t < 14.45) {
    // ——— 4b · "moedas de prata": close da mão de Judas com as moedas de prata brilhando, apoiadas na palma ———
    L = ambiente(AMB.dia);
    cards.judas.m.position.set(PX - 0.38, 0, 0.1); cam.updateMatrixWorld();
    const m = doCartao('judas', 330, 470);
    camMove(t, 13.15, 14.45, [m.x, m.y + 0.1, m.z + 1.9], [m.x, m.y + 0.1, m.z + 1.7], [m.x, m.y, m.z], [m.x, m.y, m.z], 40);
    pessoa('judas', PX - 0.38, 0.1, { e: 'disfarca', blink: false, look: 0.6, bolsa: 'e', armL: 0.35, bendL: -1.3, ...ik(1, 400, 600), moedas: 'd', moedasK: 1.25 }, L);
  } else if (t < 16.18) {
    // ——— 4c · "e Judas fecha na hora": aperto de mão com o sacerdote; Judas segura a bolsinha e assente ———
    L = ambiente(AMB.dia);
    camAt([PX + 0.15, 1.55, 4.2], [PX + 0.15, 1.25, -0.4], 42);
    cards.judas.m.position.set(PX - 0.38, 0, 0.1); cards.sacerdote.m.position.set(PX + 0.6, 0, 0); cam.updateMatrixWorld();
    const ap = V3(PX + 0.11, 0.98 + 0.04 * Math.sin((t - 14.5) * 14) * ease(t, 14.5, 14.7) * (1 - ease(t, 15.6, 15.9)), 0.05);
    pessoa('judas', PX - 0.38, 0.1, { e: 'happy', blink: false, look: 1, bolsa: 'e', armL: 0.35, bendL: -1.3, ...maoAte('judas', 1, ap), aceno: 6 * ease(t, 14.7, 15.1) }, L);
    pessoa('sacerdote', PX + 0.6, 0, { e: 'happy', blink: false, look: -0.8, ...maoAte('sacerdote', -1, ap), armR: 0.3, bendR: -0.3, aceno: 6 * ease(t, 14.8, 15.2) }, L);
    pessoa('sac2', PX + 1.05, -1.1, { e: 'happy', blink: B(4), look: -0.8, ...MAOS }, L);
    pessoa('sac3', PX + 0.05, -1.35, { e: 'happy', blink: B(5), look: -0.3, ...MAOS }, L);
  } else if (t < 18.6) {
    // ——— 5a · "já ficando de olho numa brecha": Judas espia de trás do muro, a bolsinha na cintura ———
    L = ambiente(AMB.dia);
    camMove(t, 16.18, 18.6, [CDX - 11.6, 1.45, 4.9], [CDX - 11.6, 1.45, 4.5], [CDX - 11.6, 1.2, 1.0], [CDX - 11.6, 1.22, 1.0], 40);
    pessoa('judas', CDX - 11.45, 0.95, { e: 'focus', blink: false, look: -1, lean: -5, bolsaCinto: true, armL: 0.3, bendL: -0.3, ...PEITO }, L);
  } else if (t < 21.2) {
    // ——— 5b · "…sem virar confusão no meio do povo": o que ele vê — Jesus ensinando no meio de muita gente ———
    L = ambiente(AMB.dia);
    const JX = CDX + 6;
    camMove(t, 18.6, 21.2, [JX, 2.3, 7.4], [JX, 2.2, 6.9], [JX, 1.1, -0.9], [JX, 1.1, -0.9], 46);
    pessoa('jesus', JX, 0.2, { e: fala(t, 18.8, 21.0, 'talk', 'happy'), blink: false, look: 0, ...ABRE }, L);
    const P = [['povo1', -0.85, -0.7], ['povo2', 0.85, -0.7], ['pedro', -1.45, -0.2], ['joao', 1.45, -0.2], ['povo3', -1.4, -2.0], ['povo4', -0.5, -2.1], ['povo5', 0.5, -2.1], ['povo6', 1.4, -2.0], ['mulher2', -1.95, -2.9], ['mulher3', 1.95, -2.9]];
    P.forEach(([k, x, z], i) => pessoa(k, JX + x, z, { e: 'happy', blink: B(i + 3), look: x < 0 ? 0.7 : -0.7, ...(i % 3 === 0 ? MAOS : SOLTO), aceno: i % 2 ? 4 * Math.max(0, Math.sin(t * 2 + i)) : 0 }, L));
  } else if (t < 23.93) {
    // ——— 6a · "aí chega o dia da Páscoa": manhã na cidade; a câmera desce dos telhados até Jesus e os discípulos ———
    L = ambiente(AMB.aurora, AMB.dia, ease(t, 21.2, 23.9) * 0.6);
    camMove(t, 21.2, 23.5, [CDX + 0.3, 6.5, 17], [CDX + 0.3, 1.8, 7.0], [CDX + 0.3, 4.5, -30], [CDX + 0.3, 1.2, -1], 42);
    const grp = [['jesus', 0.6, -0.6], ['pedro', -0.35, -0.1], ['joao', 1.45, -0.2], ['judas', -1.1, -1.0], ['d1', 0.1, -1.5], ['d5', 1.1, -1.6], ['d6', 2.1, -1.2], ['d2', -1.6, -1.9]];
    grp.forEach(([k, x, z], i) => pessoa(k, CDX + x, z, { e: 'happy', blink: B(i + 1), look: k === 'jesus' ? 0 : (x < 0.6 ? 0.6 : -0.6), ...SOLTO, ...(k === 'judas' ? { bolsaCinto: true } : {}) }, L));
  } else if (t < 26.31) {
    // ——— 6b · "geral perguntando onde vai ser a ceia": Pedro, João e outro perguntam a Jesus, de mãos abertas ———
    L = ambiente(AMB.aurora, AMB.dia, 0.9);
    camAt([CDX + 0.1, 1.6, 6.2], [CDX + 0.1, 1.25, -0.5], 42);
    pessoa('jesus', CDX + 0.95, -0.6, { e: 'happy', blink: B(1), look: -0.8, ...MAOS }, L);
    pessoa('pedro', CDX + 0.05, 0, { e: fala(t, 24.0, 25.4, 'falaConfuso', 'confuso'), blink: false, look: 0.9, ...ABRE }, L);
    pessoa('joao', CDX - 0.75, -0.3, { e: fala(t, 24.6, 26.0, 'falaConfuso', 'confuso'), blink: false, look: 0.9, armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.9 }, L);
    pessoa('d1', CDX - 0.4, -1.4, { e: 'confuso', blink: B(4), look: 0.8, ...ABRE }, L);
  } else if (t < 29.44) {
    // ——— 7a · "e Jesus manda um recado bem específico": Jesus fala e aponta para a cidade; Pedro e João assentem ———
    L = ambiente(AMB.dia);
    camAt([CDX + 0.45, 1.6, 6.6], [CDX + 0.45, 1.28, -0.5], 42);
    const aponta = t >= 27.4;
    pessoa('jesus', CDX - 0.35, -0.5, { e: fala(t, 26.6, 29.3, 'talk', 'happy'), blink: false, look: -0.6, armR: 0.3, bendR: -0.3, ...(aponta ? { armL: 1.75, bendL: -0.1 } : { armL: 1.0, bendL: -0.6 }) }, L);
    pessoa('pedro', CDX + 0.5, 0.2, { e: 'focus', blink: B(2), look: -0.8, ...MAOS, aceno: 6 * Math.max(0, Math.sin((t - 27.6) * 5)) * ease(t, 27.6, 27.8) }, L);
    pessoa('joao', CDX + 1.25, -0.2, { e: 'focus', blink: B(3), look: -0.8, ...MAOS, aceno: 6 * Math.max(0, Math.sin((t - 28.0) * 5)) * ease(t, 28.0, 28.2) }, L);
  } else if (t < 33.03) {
    // ——— 7b · "pra um tal homem na cidade… com tudo roteirizado": o homem do cântaro, diante da casa de dois andares, recebe Pedro e João e mostra a sala de cima ———
    L = ambiente(AMB.dia);
    camMove(t, 29.44, 33.0, [HX + 0.9, 1.9, 6.4], [HX + 0.9, 2.0, 6.0], [HX + 0.9, 1.6, -1.5], [HX + 0.9, 1.75, -1.5], 42);
    const anda = t < 30.5, xh = lerp(HX - 0.2, HX + 0.4, ease(t, 29.44, 30.5));
    const mostra = t >= 30.95;
    pessoa('homem', xh, -0.6, mostra ? { e: 'happy', blink: B(6), look: 0.6, armR: 0.3, bendR: -0.3, armL: 2.45, bendL: -0.15, aceno: 4 * ease(t, 31.2, 31.5) } : { e: 'happy', blink: B(6), look: 0.6, jarroAgua: 0, ...(anda ? passo(t, 6) : {}) }, L);
    const chega = ease(t, 29.44, 30.6), anda2 = t < 30.6;
    const surpresa = t >= 31.6;
    pessoa('pedro', lerp(HX + 1.6, HX + 1.15, chega), -0.2, { e: surpresa ? 'surprised' : 'happy', blink: false, look: -0.8, ...(surpresa ? ABRE : SOLTO), ...(anda2 ? passo(t, 6, 1) : {}) }, L);
    pessoa('joao', lerp(HX + 1.95, HX + 1.75, chega), -0.4, { e: surpresa ? 'happy' : 'happy', blink: B(3), look: -0.8, ...(surpresa ? MAOS : SOLTO), ...(anda2 ? passo(t, 6, 2) : {}) }, L);
  } else if (t < 34.71) {
    // ——— 8a · "quando anoitece": a mesma casa, o céu escurece devagar e a janela de cima se acende ———
    const k = ease(t, 33.03, 34.6);
    L = ambiente(AMB.crepusc, AMB.noite, k); lua(HX - 6, HZ); noiteCidade(0.35 + 0.65 * ease(t, 33.4, 34.2));
    camMove(t, 33.03, 34.71, [HX + 0.6, 1.6, 8.5], [HX + 0.6, 1.7, 8.0], [HX + 0.4, 3.0, -3], [HX + 0.4, 3.1, -3], 42);
  } else if (t < 39.65) {
    // ——— 8b · "tá todo mundo à mesa, comendo junto, e Jesus solta do nada": a sala, a mesa comprida, os doze e Jesus na cabeceira ———
    L = ambiente(AMB.sala); salaLuz(1);
    camMove(t, 34.71, 39.6, [SX, 3.4, 4.2], [SX, 2.9, 3.0], [SX, 0.6, -2.7], [SX, 0.75, -3.2], 42);
    mesa(t, L, (k, i) => {
      if (k === 'judas') return {};
      if (i % 3 === 0) return { e: fala(t, 34.7 + i * 0.3, 37.5, 'talk', 'happy'), look: -OLHA[k] };
      if (i % 3 === 1) return { armL: 0.3, bendL: -0.3, ...ik(1, 360, 520), pao: 'metade' };
      return {};
    });
    pessoa('jesus', SX, SEAT.jesus[1], { e: t < 37.6 ? 'happy' : 'sad', blink: false, look: 0, sentado: true, ...(t < 37.6 ? { ...ik(-1, 240, 560), ...ik(1, 360, 560), pao: 'metades' } : MESA_M) }, L);
  } else if (t < 41.64) {
    // ——— 9 · "um de vocês vai me trair": Jesus em plano médio, triste, falando ———
    L = ambiente(AMB.sala); salaLuz(1);
    camMove(t, 39.65, 41.6, [SX - 0.05, 1.6, -2.7], [SX - 0.05, 1.6, -2.9], [SX - 0.05, 1.1, -5.0], [SX - 0.05, 1.1, -5.0], 40);
    TIGELA.visible = false;   // close de Jesus: nada da mesa na frente da lente
    pessoa('jesus', SX, SEAT.jesus[1], { e: fala(t, 39.65, 41.2, 'falaTriste', 'sad'), blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 44.2) {
    // ——— 10 · "[espanto] na mesma hora o clima desaba": todos espantados, mãos no rosto; a luz da sala baixa devagar ———
    const k = ease(t, 42.9, 44.1);
    L = ambiente(AMB.sala, AMB.salaTriste, k); salaLuz(1 - 0.35 * k);
    const cab = t >= 42.6;
    if (!cab) camAt([SX, 2.9, 3.0], [SX, 0.75, -3.2], 42); else camAt([SX, 1.55, 0.3], [SX, 1.05, -4.0], 50);
    const choque = t >= 41.75;
    mesa(t, L, (kk, i) => kk === 'judas' ? { e: 'disfarca', look: 1, ...MESA_M } : !choque ? {} : { e: t < 43.0 ? (i % 2 ? 'surprised' : 'medo') : 'sad', blink: false, look: OLHA[kk] * 1.4, ...(i % 2 ? ROSTO : { ...PEITO, ...PEITO_E }) }, cab ? ['joao', 'pedro', 'judas', 'd5'] : null);
    pessoa('jesus', SX, SEAT.jesus[1], { e: 'sad', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 46.99) {
    // ——— 11 · "um por um perguntando 'sou eu?'": cortes rápidos — cada par se aponta (mão no peito) e pergunta ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    const pares = [[44.2, 'pedro', 'x'], [45.13, 'd6', 'x'], [46.06, 'd2', 'x']];
    let n = 0; for (let i = 0; i < 3; i++) if (t >= pares[i][0]) n = i;
    const [t0, a, b] = pares[n], z = SEAT[a][1], dx = SEAT[a][0];
    camAt([SX + dx, 1.45, z + 2.4], [SX + dx, 1.0, z], 40);
    const vis = [a];
    mesa(t, L, (kk) => ({ e: fala(t, t0 + 0.1, t0 + 0.85, 'medo', 'sad'), blink: false, look: OLHA[kk] * 1.6, ...(dx < 0 ? { ...ik(1, 318, 480), armL: 0.3, bendL: -0.3 } : { ...ik(-1, 282, 480), armR: 0.3, bendR: -0.3 }) }), vis);
  } else if (t < 51.69) {
    // ——— 12 · "Jesus só diz que é quem tá ali, dividindo o prato, bem do lado": Jesus e Judas lado a lado, os dois molham o pão na mesma tigela ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    if (t < 50.7) camAt([SX + 0.6, 1.7, -1.1], [SX + 0.5, 1.0, -4.65], 44);
    else camAt([SX + 0.55, 1.6, -1.75], [SX + 0.45, 1.0, -4.65], 44);   // "bem do lado": plano a dois mais fechado, fixo, mirando entre os dois rostos
    cards.jesus.m.position.set(SX, 0, SEAT.jesus[1]); cards.judas.m.position.set(SX + SEAT.judas[0], 0, SEAT.judas[1]); cam.updateMatrixWorld();
    const tg = TIGELA.position, molho = V3(tg.x, MH + 0.2, tg.z);
    const kJ = ease(t, 48.9, 49.4), kJu = ease(t, 49.3, 49.8);
    const mJ = V3(SX + 0.2, 0.75, -4.75).lerp(molho, kJ), mJu = V3(SX + 0.6, 0.72, -4.25).lerp(molho.clone().add(V3(0.06, 0.02, 0.05)), kJu);
    pessoa('jesus', SX, SEAT.jesus[1], { e: fala(t, 47.07, 48.9, 'falaTriste', 'sad'), blink: false, look: t < 49.2 ? 0 : 0.7, sentado: true, armL: 0.3, bendL: -0.3, ...maoAte('jesus', 1, mJ, true), pao: 'metade' }, L);
    pessoa('judas', SX + SEAT.judas[0], SEAT.judas[1], { e: 'neutral', blink: false, look: -0.5, sentado: true, bolsaCinto: true, ...maoAte('judas', -1, mJu, true), armR: 0.3, bendR: -0.3, pao: 'metadeE' }, L);
    cards.judas.m.renderOrder = 2;
    pessoa('joao', SX - 0.8, -4.3, { e: 'sad', blink: B(3), look: 0.6, sentado: true, ...MESA_M }, L);
  } else if (t < 55.9) {
    // ——— 13 · "e ainda fala que pra essa pessoa teria sido melhor nem ter nascido": Jesus em close, triste e sério, com uma lágrima ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    camMove(t, 51.69, 55.9, [SX - 0.05, 1.6, -2.6], [SX - 0.05, 1.6, -2.85], [SX - 0.05, 1.1, -5.0], [SX - 0.05, 1.12, -5.0], 40);
    TIGELA.visible = false;
    pessoa('jesus', SX, SEAT.jesus[1], { e: fala(t, 52.2, 55.6, 'falaTriste', 'sad'), blink: false, look: 0.3, sentado: true, ...MESA_M, lagrima: ease(t, 53.6, 54.4) }, L);
  } else if (t < 61.99) {
    // ——— 14 · "Judas, com a cara mais neutra do mundo, ainda manda um 'sou eu, mestre?'": close de Judas, cara neutra, a bolsinha na cintura, mão no peito ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    const jx = SX + SEAT.judas[0], jz = SEAT.judas[1];
    camMove(t, 55.9, 61.9, [jx + 0.05, 1.12, jz + 2.25], [jx + 0.05, 1.12, jz + 1.95], [jx + 0.05, 0.92, jz], [jx + 0.05, 0.95, jz], 40);
    const pergunta = t >= 59.13;
    pessoa('judas', jx, jz, { e: pergunta ? fala(t, 60.2, 61.3, 'talk', 'neutral') : 'neutral', blink: B(7), look: pergunta ? -0.7 : 0, sentado: true, bolsaCinto: true, armR: 0.3, bendR: -0.3, ...(pergunta ? ik(-1, 300, 540) : MESA_M), ...(pergunta ? { armR: 0.3, bendR: -0.3 } : {}) }, L);
  } else if (t < 65.9) {
    // ——— 15 · "e Jesus olha e crava: 'você que tá dizendo'": os dois no quadro; Jesus olha para Judas e responde, firme; Judas desvia o olhar ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    const crava = t >= 64.03;
    if (!crava) camAt([SX + 0.6, 1.7, -1.1], [SX + 0.5, 1.0, -4.65], 44);
    else camMove(t, 64.03, 65.9, [SX + 0.1, 1.6, -2.75], [SX + 0.1, 1.6, -2.9], [SX + 0.05, 1.1, -5.0], [SX + 0.05, 1.1, -5.0], 40);
    cards.judas.m.position.set(SX + SEAT.judas[0], 0, SEAT.judas[1]); cam.updateMatrixWorld();
    const olha = t >= 62.59; if (crava) TIGELA.visible = false;
    pessoa('jesus', SX, SEAT.jesus[1], { e: crava ? fala(t, 64.03, 65.4, 'falaFocus', 'focus') : olha ? 'focus' : 'sad', blink: false, look: olha ? 1 : 0, sentado: true, ...MESA_M }, L);
    if (!crava) pessoa('judas', SX + SEAT.judas[0], SEAT.judas[1], { e: t >= 63.3 ? 'medo' : 'neutral', blink: false, look: t >= 63.3 ? 0.8 : -0.8, sentado: true, bolsaCinto: true, ...MESA_M }, L);
    if (!crava) pessoa('joao', SX - 0.8, -4.3, { e: 'sad', blink: B(3), look: 0.6, sentado: true, ...MESA_M }, L);
  } else if (t < 69.04) {
    // ——— 16a · "e fica essa sensação horrível": a mesa toda em silêncio, triste; a câmera sobe devagar ———
    L = ambiente(AMB.salaTriste); salaLuz(0.6);
    camMove(t, 65.9, 69.0, [SX, 2.6, 2.6], [SX, 3.5, 3.6], [SX, 0.75, -3.0], [SX, 0.6, -2.8], 42);
    mesa(t, L, (k) => k === 'judas' ? { e: 'neutral', look: -0.2 } : { e: 'sad', blink: false });
    pessoa('jesus', SX, SEAT.jesus[1], { e: 'sad', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 71.29) {
    // ——— 16b · "de que a traição nem sempre vem de fora": lá fora, a rua escura e a janela da sala acesa ———
    L = ambiente(AMB.noite); lua(HX - 6, HZ); noiteCidade(1);
    camMove(t, 69.04, 71.29, [HX + 0.6, 1.7, 8.0], [HX + 0.6, 2.3, 5.6], [HX + 0.4, 3.1, -3], [HX + 0.5, 3.4, -3], 42);
  } else {
    // ——— 17 · "às vezes ela senta na mesa, pega o pão e finge que tá tudo bem": Judas à mesa pega o pão e sorri, como se nada fosse ———
    L = ambiente(AMB.salaTriste); salaLuz(0.65);
    const jx = SX + SEAT.judas[0], jz = SEAT.judas[1];
    camMove(t, 71.29, 76.0, [jx - 0.35, 1.3, jz + 3.4], [jx - 0.35, 1.32, jz + 3.6], [jx - 0.35, 0.92, jz - 0.3], [jx - 0.35, 0.92, jz - 0.3], 42);
    cards.judas.m.position.set(jx, 0, jz); cam.updateMatrixWorld();
    const pao = PAO_JUDAS.position, kp = ease(t, 73.5, 73.95), pegou = t >= 73.95;
    const alvo = pegou ? V3(pao.x, pao.y + 0.05, pao.z).lerp(V3(jx - 0.15, 0.66, jz + 0.3), ease(t, 73.95, 74.4)) : V3(jx - 0.38, 0.7, jz + 0.05).lerp(V3(pao.x, pao.y + 0.05, pao.z), kp);
    PAO_JUDAS.visible = !pegou;
    cards.judas.m.renderOrder = 2;
    const finge = t >= 74.57, bolsa = t >= 75.3;
    pessoa('judas', jx, jz, { e: bolsa ? 'neutral' : finge ? 'sorrisoFalso' : 'neutral', blink: false, look: bolsa ? 0.7 : finge ? 1 : -0.6, cima: bolsa ? -0.8 : 0, sentado: true, bolsaCinto: true, armR: 0.3, bendR: -0.3, ...(t >= 73.3 ? maoAte('judas', -1, alvo, true) : MESA_M), ...(t >= 73.3 ? { armR: 0.3, bendR: -0.3 } : {}), ...(pegou ? { pao: 'metadeE' } : {}) }, L);
    pessoa('jesus', SX, SEAT.jesus[1], { e: 'sad', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
