// 032 · A Última Ceia — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (029_a-ultima-ceia.mp3, 80,72 s).
// Para todas as idades: nada de sangue nem violência; o "sangue derramado" é dito, e a imagem é o cálice de vinho nas mãos de Jesus.
// Sem pisca-pisca: a luz muda de forma contínua. A narração (Lucas 22) não fala do lava-pés, então ele não entra.
// Lugares: a cidade de Jerusalém (x = 240, com o portão em x = 264 e a casa de dois andares em x = 232) e a sala da ceia (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 80.72;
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

// ——— A SALA DA CEIA (x = 400): paredes, janela com a noite, mesa comprida, pães, copos, tigela, lamparinas ———
const SX = 400, MZ0 = -4.65, MZ1 = -0.15, MW = 0.92, MH = 0.56;
const SEAT = { jesus: [0, -5.0] };
{
  const parede = textura('#d8bc90', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(12, 0.06, 16), toon('#ffffff', { map: chaoTx('#9a7a58', 6) })), SX, 0.0, -1, 0);
  add(scene, new THREE.Mesh(box(7, 4.4, 0.3), toon('#ffffff', { map: parede })), SX, 2.2, -6.3, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.4, 14), toon('#ffffff', { map: parede })), SX + s * 3.35, 2.2, 0.6, 0.04);
  add(scene, new THREE.Mesh(box(7, 4.6, 0.3), toon('#ffffff', { map: parede })), SX, 2.3, 7.9, 0.04);   // [032] parede da frente (o plano do ponto de vista de Jesus não vê o céu)
  // [032] teto com vigas (a câmera nunca vê o céu escuro por cima da sala)
  add(scene, new THREE.Mesh(box(7, 0.2, 14.5), toon('#6a4a30')), SX, 4.5, 0.85, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(6.8, 0.18, 0.22), toon('#5a3a22')), SX, 4.32, -5.6 + i * 2, 0.02);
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
  // [032] a cabeceira continua sob Jesus (de lado, o tampo esconde as pernas dele) e uma saia de pano nos lados compridos
  add(scene, new THREE.Mesh(box(MW, 0.08, 0.75), toon('#8a5a34')), SX, MH - 0.04, MZ0 - 0.32, 0);
  add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, 0.75), toon('#f2ead8')), SX, MH + 0.005, MZ0 - 0.32, 0);
  for (const sd of [-1, 1]) add(scene, new THREE.Mesh(box(0.02, MH - 0.06, ml + 0.6), toon('#e2d4b4')), SX + sd * (MW / 2 + 0.01), (MH - 0.06) / 2 + 0.02, (MZ0 - 0.6 + MZ1) / 2, 0.012);
  // pães, copos e pratos
  for (const z of [-3.9, -2.4, -0.9]) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), toon('#d89a4a')), SX - 0.12, MH + 0.06, z, 0.015).scale.set(1, 0.5, 1); add(scene, new THREE.Mesh(esfera(0.11, 14, 10), toon('#c8883a')), SX + 0.14, MH + 0.05, z + 0.35, 0.015).scale.set(1, 0.5, 1); }
  for (const z of [-3.2, -1.7, -0.5]) add(scene, new THREE.Mesh(cil(0.05, 0.04, 0.13, 12), toon('#b0703a')), SX + 0.2 * (z > -2 ? -1 : 1), MH + 0.07, z, 0.012);
  for (const z of [-4.05, -3.3, -2.55, -1.8, -1.05, -0.4]) for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.11, 0.09, 0.03, 16), toon('#d8c8a8')), SX + s * 0.3, MH + 0.02, z, 0.01);
  // as lamparinas (com chama)
  for (const z of [-3.0, -1.4]) { add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX, MH + 0.04, z, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 0.07, MH + 0.12, z, 0); }
  // nichos com lamparina na parede do fundo
  for (const dx of [-1.6, 0]) { add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), SX + dx, 2.0, -6.05, 0.02); add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX + dx, 2.1, -6.0, 0.012).scale.set(1.5, 0.6, 1); }
}
const LAMPS = [-3.0, -1.4, -5.6].map((z, i) => { const l = new THREE.PointLight('#ffb860', 0, 7, 1.2); l.position.set(SX + (i === 2 ? -0.8 : 0), i === 2 ? 2.4 : 1.1, z); scene.add(l); return l; });

const GLOWS = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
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
  dono: { pele: '#d0a07a', manto: '#7a5a8a', faixa: '#e8c060', cabelo: '#8a8680', estilo: 'careca', barba: '#d8d4cc' },
  homem: { pele: '#c99a72', manto: '#b0905a', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
};
const HD = { jesus: 2.5, judas: 1.8, pedro: 2, joao: 2, dono: 1.6, homem: 1.6, d5: 1.6, d6: 1.6 };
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
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo dobrando para fora, mas nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };   // mãos pousadas na frente (à mesa)
// mão até um ponto do mundo; sentado = o corpo do desenho desce 150
const maoAte = (k, side, Wp, sentado = false) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - (sentado ? 150 : 0)); };

// ——— os lugares à mesa: João e Pedro à esquerda; Judas à direita, bem ao lado de Jesus ———
const ESQ = ['joao', 'pedro', 'd1', 'd2', 'd3', 'd4'], DIR = ['judas', 'd5', 'd6', 'd7', 'd8', 'd9'], ZS = [-4.3, -3.68, -3.06, -2.44, -1.82, -1.2];   // [032] assentos mais juntos: nos planos abertos ninguém fica cortado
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
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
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

// ——— o portão da cidade (x = CDX + 24): duas torres, arco em cima, muro dos lados ———
const GX = CDX + 24, GZ = -3.2;
{
  for (const s of [-1, 1]) {
    add(scene, new THREE.Mesh(box(1.6, 5.2, 1.8), toon('#d8c4a0', { map: barro })), GX + s * 2.0, 2.6, GZ, 0.05);
    add(scene, new THREE.Mesh(box(1.9, 0.3, 2.1), toon('#b8925a')), GX + s * 2.0, 5.35, GZ, 0.03);
    add(scene, new THREE.Mesh(box(7, 3.6, 1.0), toon('#cdb890', { map: barro })), GX + s * 6.3, 1.8, GZ - 0.2, 0.05);
  }
  add(scene, new THREE.Mesh(box(2.6, 1.0, 1.8), toon('#d8c4a0', { map: barro })), GX, 4.5, GZ, 0.05);
  for (const x of [-4.5, 4.8]) palmeira(GX + x, GZ - 5, 4.6);
  for (const [x, z] of [[-3.2, 1.6], [3.4, 2.0]]) rocha(GX + x, z, 0.4, Math.round(x * 5), 0.6);
}

// ——— na mesa, diante de Jesus: o cálice e o pão redondo ———
const CALICE = new THREE.Group(); scene.add(CALICE);
{
  const ouro = toon('#d8a038');
  add(CALICE, new THREE.Mesh(cil(0.06, 0.07, 0.02, 16), ouro), 0, 0.01, 0, 0.01);
  add(CALICE, new THREE.Mesh(cil(0.016, 0.016, 0.09, 10), ouro), 0, 0.065, 0, 0.01);
  add(CALICE, new THREE.Mesh(cil(0.08, 0.035, 0.1, 18), ouro), 0, 0.16, 0, 0.012);
  add(CALICE, new THREE.Mesh(new THREE.CircleGeometry(0.072, 18), toon('#7a1e3a')), 0, 0.205, 0, 0).rotation.x = -Math.PI / 2;
  CALICE.position.set(SX - 0.2, MH, -4.55);
}
const PAO_J = add(scene, new THREE.Mesh(esfera(0.12, 16, 10), toon('#d89a4a')), SX + 0.2, MH + 0.06, -4.55, 0.015); PAO_J.scale.set(1, 0.5, 1);
const FLAMAS = [[SX + 0.07, MH + 0.14, -3.0], [SX + 0.07, MH + 0.14, -1.4], [SX - 1.6, 2.2, -5.95], [SX, 2.2, -5.95]];
// [032] nichos com lamparina nas paredes de lado (aparecem nos planos de lado, atrás das cabeças)
for (const sd of [-1, 1]) for (const z of [-4.4, -2.7, -1.0]) {
  const x = SX + sd * 3.17;
  add(scene, new THREE.Mesh(box(0.3, 0.12, 0.5), toon('#b89a70')), x, 1.95, z, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), x, 2.05, z, 0.012).scale.set(1, 0.6, 1.5);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), x, 2.14, z + 0.07, 0);
  FLAMAS.push([x, 2.14, z + 0.07]);
}
for (const dx of [-1.6, 0]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + dx + 0.07, 2.2, -5.98, 0);

// a janela da sala: céu de dia (plano 9) ou de noite (o resto)
const JAN_SALA = [];
scene.traverse(o => { if (o.isMesh && o.material.isMeshBasicMaterial && !o.material.transparent && Math.abs(o.position.z + 6.045) < 0.02 && o.position.x > SX + 1.2 && o.position.x < SX + 2.2) JAN_SALA.push(o); });
function janelaSala(dia) { JAN_SALA.forEach(o => { if (o.geometry.type === 'PlaneGeometry') o.material.color.set(dia ? '#9ac8ee' : '#16204a'); else o.visible = !dia; }); }
// a parede esquerda da sala (some nos planos de lado, em que a câmera fica do lado de fora)
let PAREDE_E, PAREDE_D; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && o.geometry.parameters.depth === 14) { if (Math.abs(o.position.x - (SX - 3.35)) < 0.01) PAREDE_E = o; if (Math.abs(o.position.x - (SX + 3.35)) < 0.01) PAREDE_D = o; } });
// [032] planos de lado, sempre filmando do lado OPOSTO da mesa (o tampo e a saia em primeiro plano escondem as pernas)
// ladoE: a fileira da esquerda (João, Pedro…) vista da direita — na tela, z menor fica à DIREITA (Jesus à direita)
function ladoE(t, a, b, zc, fov = 33) { PAREDE_D.visible = false; camMove(t, a, b, [SX + 4.7, 1.42, zc - 0.12], [SX + 4.55, 1.42, zc - 0.12], [SX - 0.8, 1.3, zc - 0.12], [SX - 0.8, 1.3, zc - 0.12], fov); }
// ladoD: a fileira da direita (Judas…) vista da esquerda — na tela, z menor fica à ESQUERDA (Jesus à esquerda)
function ladoD(t, a, b, zc, fov = 33) { PAREDE_E.visible = false; camMove(t, a, b, [SX - 4.7, 1.42, zc - 0.12], [SX - 4.55, 1.42, zc - 0.12], [SX + 0.8, 1.3, zc - 0.12], [SX + 0.8, 1.3, zc - 0.12], fov); }
// plano aberto da mesa: alto, longe, fov fechado (ninguém cortado nas bordas)
function aberto(t, a, b, p0 = [SX, 3.6, 5.5], p1 = [SX, 3.3, 4.6]) { camMove(t, a, b, p0, p1, [SX, 0.7, -3.2], [SX, 0.7, -3.2], 34); }
// close de Jesus: mira alta, e a mesa da frente limpa (sem pães e copos maiores que os dele)
const MESA_OBJS = [];
scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.42 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.45 && o.position.z < 0) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }
function close(t, a, b, d0 = -2.45, d1 = -2.65) { limpaMesa(true); camMove(t, a, b, [SX, 1.52, d0], [SX, 1.52, d1], [SX, 1.1, -5.0], [SX, 1.13, -5.0], 36); }
// posição de um cartão antes de desenhar (para mirar a mão)
const pos = (k, x, z) => { cards[k].m.position.set(x, 0, z); };
// mão até onde o ponto do mundo APARECE para a câmera, no plano do cartão (corrige a profundidade)
function maoVis(k, side, Wp, sentado = false) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d);
  return maoAte(k, side, C.clone().add(d.multiplyScalar(tt)), sentado);
}
const ombroCalice = (k, side, Wp, sentado) => maoVis(k, side, Wp, sentado);
const lampGlow = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!(MESA_LIMPA && y < 1)) glow(x, y, z, 0.5, 0.45 * k); };
const J = () => SEAT.jesus[1];

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; noiteCidade(0); salaLuz(0);
  CALICE.visible = true; PAO_J.visible = true; janelaSala(false); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false);
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 2.32) {
    // ——— 1 · "chegou o dia da Páscoa": manhã na cidade; a câmera desce dos telhados até Jesus e os discípulos ———
    L = ambiente(AMB.aurora, AMB.dia, ease(t, 0, 2.3) * 0.6);
    camMove(t, 0, 2.2, [CDX + 0.3, 5.0, 14], [CDX + 0.3, 1.8, 7.4], [CDX + 0.3, 3.6, -30], [CDX + 0.3, 1.2, -1], 42);
    const grp = [['jesus', 0.3, 0.0], ['pedro', -0.6, -0.45], ['joao', 1.2, -0.5], ['judas', -1.05, -1.2], ['d1', -0.2, -1.4], ['d5', 0.75, -1.5], ['d6', 1.6, -1.3], ['d2', -1.2, -2.2], ['d3', 1.55, -2.3], ['d7', 0.3, -2.4]];
    grp.forEach(([k, x, z], i) => pessoa(k, CDX + x, z, { e: 'happy', blink: B(i + 1), look: k === 'jesus' ? 0 : (x < 0.4 ? 0.6 : -0.6), ...SOLTO, ...(k === 'judas' ? { bolsaCinto: true } : {}) }, L));
  } else if (t < 6.68) {
    // ——— 2 · "Jesus solta pra Pedro e João: 'vai lá e prepara tudo pra gente comer'": Jesus fala com os dois e aponta a cidade ———
    L = ambiente(AMB.aurora, AMB.dia, 0.6 + 0.4 * ease(t, 2.3, 6.6));
    camMove(t, 2.32, 6.68, [CDX + 0.3, 1.6, 6.6], [CDX + 0.3, 1.6, 6.2], [CDX + 0.3, 1.28, -0.5], [CDX + 0.3, 1.28, -0.5], 42);
    const aponta = t >= 4.96;
    pessoa('jesus', CDX - 0.35, -0.5, { e: fala(t, 4.44, 6.6, 'falaFeliz', 'happy'), blink: false, look: 0.6, armR: 0.3, bendR: -0.3, ...(aponta ? { armL: 1.45, bendL: -0.1 } : { armL: 1.0, bendL: -0.6 }) }, L);
    pessoa('pedro', CDX + 0.55, 0.2, { e: t < 3.44 ? 'happy' : 'focus', blink: B(2), look: -0.8, ...MAOS, aceno: 6 * Math.max(0, Math.sin((t - 5.6) * 5)) * ease(t, 5.6, 5.8) }, L);
    pessoa('joao', CDX + 1.3, -0.2, { e: t < 3.76 ? 'happy' : 'focus', blink: B(3), look: -0.8, ...MAOS, aceno: 6 * Math.max(0, Math.sin((t - 5.9) * 5)) * ease(t, 5.9, 6.1) }, L);
  } else if (t < 9.25) {
    // ——— 3 · "e eles: 'tá, mas onde?'": Pedro e João, de palmas abertas, perguntando ———
    L = ambiente(AMB.dia);
    camAt([CDX + 0.5, 1.55, 5.4], [CDX + 0.5, 1.25, -0.5], 42);
    pessoa('jesus', CDX - 0.35, -0.5, { e: 'happy', blink: B(1), look: 0.6, ...MAOS }, L);
    pessoa('pedro', CDX + 0.55, 0.2, { e: fala(t, 7.6, 8.1, 'falaConfuso', 'confuso'), blink: false, look: -0.8, ...ABRE }, L);
    pessoa('joao', CDX + 1.3, -0.2, { e: fala(t, 8.12, 9.0, 'falaConfuso', 'confuso'), blink: false, look: -0.8, armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.9 }, L);
  } else if (t < 11.76) {
    // ——— 4 · "aí ele manda um roteiro absurdo": Jesus explica gesticulando; os dois se espantam ———
    L = ambiente(AMB.dia);
    camMove(t, 9.25, 11.76, [CDX + 0.3, 1.6, 6.0], [CDX + 0.45, 1.55, 5.4], [CDX + 0.3, 1.28, -0.5], [CDX + 0.45, 1.28, -0.5], 42);
    const g = Math.sin((t - 9.4) * 4.2) * 0.25;
    pessoa('jesus', CDX - 0.35, -0.5, { e: fala(t, 9.4, 11.7, 'falaFeliz', 'happy'), blink: false, look: 0.6, armL: 0.9 + g, bendL: -1.2, ...ik(1, 330, 560) }, L);
    const esp = t >= 10.56;
    pessoa('pedro', CDX + 0.55, 0.2, { e: esp ? 'surprised' : 'focus', blink: false, look: -0.8, ...(esp ? ROSTO : MAOS) }, L);
    pessoa('joao', CDX + 1.3, -0.2, { e: esp ? 'surprised' : 'focus', blink: false, look: -0.8, ...(esp ? ABRE : MAOS) }, L);
  } else if (t < 13.28) {
    // ——— 5 · "entrem na cidade": Pedro e João atravessam o portão da cidade, andando para a câmera ———
    L = ambiente(AMB.dia);
    camMove(t, 11.76, 13.28, [GX, 1.7, 5.8], [GX, 1.65, 5.0], [GX, 1.6, -3], [GX, 1.5, -3], 42);
    const k = ease(t, 11.76, 13.28);
    pessoa('pedro', GX - 0.42, lerp(-4.2, 0.6, k), { e: 'happy', blink: B(2), look: 0.5, ...SOLTO, ...passo(t, 7) }, L);
    pessoa('joao', GX + 0.42, lerp(-4.6, 0.2, k), { e: 'happy', blink: B(3), look: -0.5, ...SOLTO, ...passo(t, 7, 1.5) }, L);
  } else if (t < 15.28) {
    // ——— 6 · "sigam um cara carregando um cântaro de água": o homem com o cântaro grande na cabeça na frente; Pedro e João 1,2 m atrás, de olho nele ———
    L = ambiente(AMB.dia);
    const x0 = CDX - 1.5;
    const d = (t - 13.28) * 0.55, cx = x0 + 0.3 - d;
    camAt([cx, 1.65, 6.6], [cx, 1.35, -0.5], 42);
    pessoa('homem', x0 - 0.55 - d, -0.3, { e: 'happy', blink: B(6), look: -0.6, jarro: true, jarroK: 1.6, ...ik(-1, 200, 640), ...ik(1, 400, 640), ...passo(t, 6) }, L);
    pessoa('pedro', x0 + 0.65 - d, 0.0, { e: 'focus', blink: false, look: -1, ...SOLTO, ...passo(t, 6, 1) }, L);
    pessoa('joao', x0 + 1.4 - d, -0.3, { e: 'focus', blink: false, look: -1, ...SOLTO, ...passo(t, 6, 2.5) }, L);
    pessoa('povo1', x0 + 3.4, -2.6, { e: 'happy', blink: B(8), look: -0.5, ...MAOS }, L);
    pessoa('povo2', x0 - 4.0, -2.8, { e: 'happy', blink: B(9), look: 0.5, ...SOLTO }, L);
  } else if (t < 17.88) {
    // ——— 7 · "e perguntem pro dono da casa pelo aposento": diante da casa de dois andares, Pedro pergunta ao dono ———
    L = ambiente(AMB.dia);
    camMove(t, 15.28, 17.88, [HX + 0.65, 1.75, 6.5], [HX + 0.65, 1.8, 6.2], [HX + 0.65, 1.45, -1.5], [HX + 0.65, 1.5, -1.5], 42);
    pessoa('dono', HX - 0.3, -1.0, { e: 'focus', blink: B(5), look: 0.7, ...MAOS }, L);
    const pede = t >= 15.8;
    pessoa('pedro', HX + 0.8, -0.3, { e: fala(t, 15.8, 17.6, 'falaFeliz', 'happy'), blink: false, look: -0.8, ...(pede ? { armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.9 } : SOLTO), ...(t >= 16.64 ? { armL: 2.5, bendL: -0.1 } : {}) }, L);
    pessoa('joao', HX + 1.55, -0.5, { e: 'happy', blink: B(3), look: -0.8, ...MAOS }, L);
  } else if (t < 23.12) {
    // ——— 8 · "o mais doido é que eles vão e acontece exatamente assim, tudo certinho": o dono sorri, assente e mostra a sala lá em cima ———
    L = ambiente(AMB.dia);
    camMove(t, 17.88, 23.0, [HX + 0.65, 1.8, 6.2], [HX + 0.6, 2.3, 7.3], [HX + 0.65, 1.5, -1.5], [HX + 0.6, 2.2, -2.5], 42);
    const mostra = t >= 19.8;
    pessoa('dono', HX - 0.3, -1.0, mostra ? { e: 'happy', blink: B(5), look: 0.6, armR: 0.3, bendR: -0.3, armL: 2.45, bendL: -0.15 } : { e: 'happy', blink: B(5), look: 0.7, ...MAOS, aceno: 7 * Math.max(0, Math.sin(clamp((t - 18.2) / 0.8) * Math.PI)) }, L);
    const esp = t >= 20.52, feliz = t >= 21.92;
    pessoa('pedro', HX + 0.8, -0.3, { e: feliz ? 'happy' : esp ? 'surprised' : 'happy', blink: false, look: esp && !feliz ? 0.8 : -0.8, ...(esp ? ABRE : SOLTO) }, L);
    pessoa('joao', HX + 1.55, -0.5, { e: feliz ? 'happy' : esp ? 'surprised' : 'happy', blink: false, look: -0.8, ...(esp && !feliz ? ROSTO : MAOS) }, L);
  } else if (t < 27.8) {
    // ——— 9 · "sala grande lá em cima, já mobiliada, como se alguém tivesse organizado antes": a sala vazia e pronta; os dois entram e se encantam ———
    L = ambiente(AMB.sala); salaLuz(1); lampGlow(); janelaSala(true);
    camMove(t, 23.12, 27.8, [SX, 2.9, 5.4], [SX, 2.7, 4.9], [SX, 0.7, -3.0], [SX, 0.8, -3.2], 42);
    const k = ease(t, 23.3, 24.9), anda = t < 24.9;
    const enc = t >= 25.36;
    pessoa('pedro', lerp(SX - 0.88, SX - 0.75, k), -0.6, { e: enc ? 'happy' : 'surprised', blink: false, look: 0.6, ...(enc ? { armL: 1.0, bendL: -0.3, armR: 0.3, bendR: -0.3 } : SOLTO), ...(anda ? passo(t, 6) : {}) }, L);
    pessoa('joao', lerp(SX + 0.88, SX + 0.75, k), -0.6, { e: enc ? 'happy' : 'surprised', blink: false, look: -0.6, ...(enc ? { armL: 0.3, bendL: -0.3, armR: 1.0, bendR: -0.3 } : ROSTO), ...(anda ? passo(t, 6, 2) : {}) }, L);
  } else if (t < 28.8) {
    // ——— 10 · "quando dá a hora": lá fora anoitece e a janela de cima se acende ———
    const k = ease(t, 27.8, 28.7);
    L = ambiente(AMB.crepusc, AMB.noite, 0.3 + 0.7 * k); lua(HX - 6, HZ); noiteCidade(0.5 + 0.5 * k);
    camMove(t, 27.8, 28.8, [HX + 0.6, 1.7, 8.4], [HX + 0.6, 1.9, 7.6], [HX + 0.4, 3.0, -3], [HX + 0.4, 3.2, -3], 42);
  } else if (t < 32.48) {
    // ——— 11 · "Jesus senta com todo mundo, e dá pra sentir o peso no ar": os treze à mesa; a alegria vai virando silêncio ———
    const pesa = ease(t, 30.4, 31.8);
    L = ambiente(AMB.sala, AMB.salaTriste, pesa * 0.5); salaLuz(1 - 0.2 * pesa); lampGlow();
    aberto(t, 28.8, 32.48);
    const serio = t >= 30.8;
    mesa(t, L, (k, i) => serio ? { e: i % 2 ? 'focus' : 'neutral', blink: false } : (i % 3 === 0 ? { e: fala(t, 28.9 + i * 0.2, 30.4, 'falaFeliz', 'happy'), look: -OLHA[k] } : {}));
    pessoa('jesus', SX, J(), { e: serio ? 'focus' : 'happy', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 36.51) {
    // ——— 12 · "ele fala que tava desejando muito aquela refeição antes de sofrer": Jesus em plano médio, mão no peito ———
    L = ambiente(AMB.salaTriste); salaLuz(0.85);
    close(t, 32.48, 36.51); lampGlow(0.8);
    const sofre = t >= 35.6;
    pessoa('jesus', SX, J(), { e: (sofre ? fala(t, 32.6, 36.2, 'falaTriste', 'sad') : fala(t, 32.6, 36.2, 'falaFocus', 'focus')), blink: false, look: 0.1, sentado: true, ...(t >= 33.4 ? { ...MESA_M, ...PEITO } : MESA_M) }, L);
  } else if (t < 38.64) {
    // ——— 13a · "e que não ia comer nem beber de novo": de frente — a mesa inteira ouvindo, séria, e Jesus falando na cabeceira ———
    L = ambiente(AMB.salaTriste); salaLuz(0.85); lampGlow(0.8);
    aberto(t, 36.51, 38.64, [SX, 3.3, 4.6], [SX, 3.1, 3.9]);
    pessoa('jesus', SX, J(), { e: fala(t, 36.6, 38.5, 'falaTriste', 'sad'), blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => ({ e: i % 3 === 0 ? 'sad' : 'focus', blink: false, look: -OLHA[k] * 0.6 }));
  } else if (t < 40.84) {
    // ——— 13b · "até 'o reino' chegar": Jesus de olhos fechados, sereno; uma luz suave e quente atrás dele ———
    L = ambiente(AMB.salaTriste); salaLuz(0.85);
    close(t, 38.64, 40.84); lampGlow(0.8);
    const k = ease(t, 39.0, 40.2);
    glow(SX, 1.55, J() - 0.5, 2.6, 0.55 * k);
    pessoa('jesus', SX, J(), { e: k > 0.5 ? 'sereno' : 'focus', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 43.24) {
    // ——— 14 · "aí ele pega o cálice, agradece": em 3/4 — Jesus pega o cálice da mesa e o ergue, de olhos fechados, sorrindo de boca fechada ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9);
    limpaMesa(true); camAt([SX, 1.42, -1.9], [SX, 1.08, -5.0], 40); lampGlow(0.85);
    pos('jesus', SX, J()); cam.updateMatrixWorld();
    const cp = V3(CALICE.position.x, MH + 0.08, CALICE.position.z);
    const pegou = t >= 41.62, sobe = ease(t, 41.62, 42.2);
    CALICE.visible = !pegou;
    let pj;
    if (t < 41.0) pj = MESA_M;
    else if (!pegou) pj = { ...maoVis('jesus', -1, V3(SX - 0.3, 0.6, -4.8).lerp(cp, ease(t, 41.0, 41.5)), true), ...ik(1, 350, 640) };
    else pj = { ...maoVis('jesus', -1, cp.clone().lerp(V3(SX - 0.05, 0.66, J() + 0.12), sobe), true), ...(t >= 42.24 ? maoVis('jesus', 1, V3(SX + 0.05, 0.66, J() + 0.12), true) : ik(1, 350, 640)) };
    pessoa('jesus', SX, J(), { e: t >= 42.24 ? 'serenoSorri' : 'focus', blink: false, look: 0, sentado: true, ...pj, ...(pegou ? { calice: t >= 42.24 ? 'maos' : 'e' } : {}) }, L);
  } else if (t < 46.4) {
    // ——— 15 · "manda repartir; pega o pão, agradece também": 15a Jesus dá o cálice a João · 15b João passa a Pedro (de lado, do outro lado da mesa) · 15c Jesus pega o pão e o ergue ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9);
    const zJo = SEAT.joao[1], zP = SEAT.pedro[1], xE = SX + SEAT.joao[0];
    CALICE.visible = false;
    if (t < 44.05) {
      ladoE(t, 43.24, 44.05, (J() + zJo) / 2); lampGlow(0.85);
      pos('jesus', SX, J()); pos('joao', xE, zJo); cam.updateMatrixWorld();
      const p1 = V3(SX - 0.4, 0.72, (J() + zJo) / 2);
      const kJ = ease(t, 43.3, 43.7), entregou = t >= 43.78;
      const mJ = entregou ? p1.clone().lerp(V3(SX, 0.62, J() + 0.2), ease(t, 43.78, 43.98)) : V3(SX, 0.68, J() + 0.2).lerp(p1, kJ);
      pessoa('jesus', SX, J(), { e: 'focus', blink: false, look: -0.7, sentado: true, ...ik(1, 350, 640), ...maoVis('jesus', -1, mJ, true), ...(entregou ? {} : { calice: 'e', caliceK: 1.3 }) }, L);
      const mJo = entregou ? p1.clone().lerp(V3(xE, 0.7, zJo - 0.06), ease(t, 43.78, 43.98)) : V3(xE, 0.62, zJo - 0.14).lerp(p1, ease(t, 43.4, 43.72));
      pessoa('joao', xE, zJo, { e: entregou ? 'serenoSorri' : 'focus', blink: false, look: 0.8, sentado: true, ...ik(-1, 250, 640), ...maoVis('joao', 1, mJo, true), ...(entregou ? { calice: 'd', caliceK: 1.3 } : {}) }, L);
    } else if (t < 44.85) {
      ladoE(t, 44.05, 44.85, (zJo + zP) / 2); lampGlow(0.85);
      pos('joao', xE, zJo); pos('pedro', xE, zP); cam.updateMatrixWorld();
      const p2 = V3(xE, 0.72, (zJo + zP) / 2);
      const entregou = t >= 44.55;
      const mJo = entregou ? p2.clone().lerp(V3(xE, 0.62, zJo + 0.14), ease(t, 44.55, 44.8)) : V3(xE, 0.7, zJo + 0.1).lerp(p2, ease(t, 44.05, 44.45));
      pessoa('joao', xE, zJo, { e: 'focus', blink: false, look: -0.8, sentado: true, ...ik(1, 350, 640), ...maoVis('joao', -1, mJo, true), ...(entregou ? {} : { calice: 'e', caliceK: 1.3 }) }, L);
      const mP = entregou ? p2.clone().lerp(V3(xE, 0.7, zP - 0.04), ease(t, 44.55, 44.8)) : V3(xE, 0.62, zP - 0.14).lerp(p2, ease(t, 44.2, 44.5));
      pessoa('pedro', xE, zP, { e: entregou ? 'serenoSorri' : 'focus', blink: false, look: 0.8, sentado: true, ...ik(-1, 250, 640), ...maoVis('pedro', 1, mP, true), ...(entregou ? { calice: 'd', caliceK: 1.3 } : {}) }, L);
    } else {
      limpaMesa(true); camAt([SX, 1.52, -2.3], [SX, 1.08, -5.0], 34); lampGlow(0.85);
      pos('jesus', SX, J()); cam.updateMatrixWorld();
      const pp = V3(PAO_J.position.x, MH + 0.08, PAO_J.position.z), pegou = t >= 45.2;
      PAO_J.visible = !pegou;
      const ergue = ease(t, 45.28, 45.8), y = lerp(0.64, 0.7, ergue);
      const pj = !pegou ? { ...MESA_M, ...maoVis('jesus', 1, V3(SX + 0.15, 0.6, -4.85).lerp(pp, ease(t, 44.85, 45.15)), true) }
        : { ...maoVis('jesus', -1, V3(SX - 0.07, y, J() + 0.14), true), ...maoVis('jesus', 1, pp.clone().lerp(V3(SX + 0.07, y, J() + 0.14), ease(t, 45.2, 45.5)), true), pao: 'inteiro' };
      pessoa('jesus', SX, J(), { e: t >= 45.28 ? 'serenoSorri' : 'focus', blink: false, look: 0, sentado: true, ...pj }, L);
    }
  } else if (t < 51.6) {
    // ——— 16 · "parte e entrega, dizendo que aquilo era o corpo dele, sendo dado por eles": 16a close — o pão se parte devagar · 16b de lado — dá a metade a João, mão no peito, mão aberta para eles ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9);
    PAO_J.visible = false; CALICE.visible = false;
    if (t < 47.6) {
      limpaMesa(true); camAt([SX, 1.52, -2.3], [SX, 1.08, -5.0], 34); lampGlow(0.85);
      pos('jesus', SX, J()); cam.updateMatrixWorld();
      const abre = ease(t, 46.72, 47.2), y = 0.7;
      pessoa('jesus', SX, J(), { e: 'focus', blink: false, look: 0, sentado: true, ...maoVis('jesus', -1, V3(SX - 0.07 - 0.1 * abre, y, J() + 0.14), true), ...maoVis('jesus', 1, V3(SX + 0.07 + 0.1 * abre, y, J() + 0.14), true), pao: abre > 0.12 ? 'metades' : 'inteiro' }, L);
    } else {
      const zJo = SEAT.joao[1], xE = SX + SEAT.joao[0];
      ladoE(t, 47.6, 51.6, (J() + zJo) / 2); lampGlow(0.85);
      pos('jesus', SX, J()); pos('joao', xE, zJo); cam.updateMatrixWorld();
      const meio = V3(SX - 0.4, 0.7, (J() + zJo) / 2);
      const dar = ease(t, 47.62, 47.98), deu = t >= 48.08, volta = ease(t, 48.1, 48.5);
      const repousoE = V3(SX, 0.62, J() + 0.3), mD = V3(SX, 0.64, J() - 0.12);
      const mE = deu ? meio.clone().lerp(repousoE, volta) : V3(SX, 0.66, J() + 0.3).lerp(meio, dar);
      let pj = { ...maoVis('jesus', -1, mE, true), ...maoVis('jesus', 1, mD, true), pao: deu ? 'metade' : 'metades' };
      if (t >= 49.3 && t < 50.28) pj = { ...pj, ...PEITO_E };                         // "o corpo dele": a mão (já livre) no peito
      if (t >= 50.28) pj = { ...pj, armL: 1.0, bendL: -0.5 };                         // "sendo dado por eles": a mão aberta para eles
      pessoa('jesus', SX, J(), { e: fala(t, 47.92, 51.4, 'falaFocus', 'focus'), blink: false, look: t < 48.6 ? -0.8 : -0.3, sentado: true, ...pj }, L);
      const mJo = deu ? meio.clone().lerp(V3(xE, 0.7, zJo - 0.06), ease(t, 48.08, 48.5)) : V3(xE, 0.62, zJo - 0.14).lerp(meio, ease(t, 47.65, 48.0));
      pessoa('joao', xE, zJo, { e: deu ? 'sad' : 'focus', blink: false, look: 0.8, sentado: true, ...ik(-1, 250, 640), ...maoVis('joao', 1, mJo, true), ...(deu ? { pao: 'metade' } : {}) }, L);
    }
  } else if (t < 53.6) {
    // ——— 17 · "pra lembrarem dele sempre": a mesa toda, serena, cada um com o seu pedaço de pão erguido acima do tampo ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9); lampGlow(0.85);
    PAO_J.visible = false; CALICE.visible = false;
    aberto(t, 51.6, 53.6, [SX, 3.7, 5.8], [SX, 3.5, 5.2]);
    mesa(t, L, (k, i) => ({ e: i % 2 ? 'sereno' : 'focus', blink: false, look: -OLHA[k] * 0.5, armL: 0.3, bendL: -0.3, ...ik(1, 330, 470), pao: 'metade' }));
    pessoa('jesus', SX, J(), { e: 'sereno', blink: false, look: 0, sentado: true, ...ik(-1, 250, 640), ...ik(1, 330, 470), pao: 'metade' }, L);
  } else if (t < 55.68) {
    // ——— 18 · "depois ele pega o cálice de novo": o cálice voltou à mesa; Jesus o pega com as duas mãos ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9);
    PAO_J.visible = false;
    limpaMesa(true); camAt([SX, 1.52, -2.4], [SX, 1.1, -5.0], 36); lampGlow(0.85);
    pos('jesus', SX, J()); cam.updateMatrixWorld();
    const cp = V3(CALICE.position.x, MH + 0.08, CALICE.position.z);
    const pegou = t >= 54.62, sobe = ease(t, 54.62, 55.3);
    CALICE.visible = !pegou;
    let pj;
    if (t < 54.1) pj = MESA_M;
    else if (!pegou) pj = { ...maoVis('jesus', -1, V3(SX - 0.3, 0.6, -4.8).lerp(cp, ease(t, 54.1, 54.55)), true), ...ik(1, 350, 640) };
    else pj = { ...maoVis('jesus', -1, cp.clone().lerp(V3(SX - 0.05, 0.66, J() + 0.12), sobe), true), ...(t >= 55.2 ? maoVis('jesus', 1, V3(SX + 0.05, 0.66, J() + 0.12), true) : ik(1, 350, 640)) };
    pessoa('jesus', SX, J(), { e: 'focus', blink: false, look: 0, sentado: true, ...pj, ...(pegou ? { calice: t >= 55.2 ? 'maos' : 'e' } : {}) }, L);
  } else if (t < 60.08) {
    // ——— 19 · "uma nova aliança no sangue dele, derramado por eles": Jesus fala com o cálice nas mãos; luz quente atrás; estende o cálice para eles ———
    L = ambiente(AMB.salaTriste); salaLuz(0.9);
    PAO_J.visible = false; CALICE.visible = false;
    close(t, 55.68, 60.08, -2.4, -2.6); lampGlow(0.85);
    pos('jesus', SX, J()); cam.updateMatrixWorld();
    const al = ease(t, 57.0, 57.6) * (1 - 0.4 * ease(t, 58.6, 59.4));
    glow(SX, 1.5, J() - 0.5, 2.6, 0.5 * al);
    const estende = ease(t, 58.52, 59.1);
    const y = lerp(0.66, 0.7, ease(t, 57.0, 57.5)), z = J() + 0.12 + 0.25 * estende;
    pessoa('jesus', SX, J(), { e: fala(t, 55.75, 59.9, 'falaTriste', 'sad'), blink: false, look: 0, sentado: true, ...maoVis('jesus', -1, V3(SX - 0.05, y - 0.04 * estende, z), true), ...maoVis('jesus', 1, V3(SX + 0.05, y - 0.04 * estende, z), true), calice: 'maos' }, L);
  } else if (t < 61.3) {
    // ——— 20a · "e todo mundo fica meio sem chão": de frente — todos espantados ———
    const k = ease(t, 60.3, 61.3);
    L = ambiente(AMB.salaTriste); salaLuz(0.85 - 0.05 * k); lampGlow(0.8);
    aberto(t, 60.08, 61.3, [SX, 3.4, 4.9], [SX, 3.3, 4.6]);
    pessoa('jesus', SX, J(), { e: 'sad', blink: false, look: 0, sentado: true, calice: 'maos', ...ik(-1, 270, 640), ...ik(1, 330, 640) }, L);
    mesa(t, L, (kk, i) => ({ e: t < 60.56 ? 'focus' : (i % 2 ? 'medo' : 'surprised'), blink: false, look: -OLHA[kk] * 0.5, ...(t < 60.56 ? MESA_M : i % 2 ? { ...PEITO, ...PEITO_E } : ROSTO) }));
  } else if (t < 62.44) {
    // ——— 20b · (continua) plano médio de lado: três discípulos com medo, mão no peito ———
    L = ambiente(AMB.salaTriste); salaLuz(0.8);
    ladoE(t, 61.3, 62.44, SEAT.d1[1], 38); lampGlow(0.8);
    ['pedro', 'd1', 'd2'].forEach((k, i) => pessoa(k, SX + SEAT[k][0], SEAT[k][1], { e: i === 1 ? 'surprised' : 'medo', blink: false, look: i === 0 ? -0.6 : 0.6, sentado: true, ...ik(-1, 284, 480), ...ik(1, 316, 480) }, L));
  } else if (t < 64.48) {
    // ——— 21 · "e bem no meio dessa cena íntima": a câmera avança baixa sobre a mesa, entre as lamparinas, até Jesus ———
    L = ambiente(AMB.salaTriste); salaLuz(0.8); lampGlow(0.85);
    PAO_J.visible = false; CALICE.visible = true;
    camMove(t, 62.44, 64.48, [SX, 1.9, 1.6], [SX, 1.75, 0.5], [SX, 1.0, -5.0], [SX, 1.0, -5.0], 40);
    mesa(t, L, (k) => ({ e: 'sad', blink: false }));
    pessoa('jesus', SX, J(), { e: 'sad', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 65.92) {
    // ——— 22a · "ele solta que a mão...": Jesus, triste, fala ———
    L = ambiente(AMB.salaTriste); salaLuz(0.8);
    PAO_J.visible = false;
    close(t, 64.48, 65.92, -2.45, -2.6); lampGlow(0.8);
    pessoa('jesus', SX, J(), { e: fala(t, 64.5, 65.9, 'falaTriste', 'sad'), blink: false, look: 0.2, sentado: true, ...MESA_M }, L);
  } else if (t < 67.96) {
    // ——— 22b · "...de quem ia trair tava ali na mesa": de lado, do outro lado da mesa — Judas pousa a mão com o pão em cima do tampo; Jesus olha; Judas desvia o olhar ———
    L = ambiente(AMB.salaTriste); salaLuz(0.8);
    PAO_J.visible = false;
    const xD = SX + SEAT.judas[0], zJu = SEAT.judas[1];
    ladoD(t, 65.92, 67.96, (J() + zJu) / 2); lampGlow(0.8);
    pos('jesus', SX, J()); pos('judas', xD, zJu); cam.updateMatrixWorld();
    const poe = ease(t, 66.2, 66.7);
    pessoa('jesus', SX, J(), { e: fala(t, 66.0, 67.3, 'falaTriste', 'sad'), blink: false, look: 0.7, sentado: true, ...MESA_M }, L);
    pessoa('judas', xD, zJu, { e: t >= 66.9 ? 'disfarca' : 'neutral', blink: false, look: t >= 66.9 ? 0.9 : -0.6, sentado: true, bolsaCinto: true, ...ik(-1, 250, 640), ...maoVis('judas', 1, V3(xD - 0.05, 0.66, zJu + 0.12).lerp(V3(SX + 0.5, MH + 0.05, -4.4), poe), true), pao: 'metade' }, L);
  } else if (t < 69.92) {
    // ——— 23 · "e a galera começa a se olhar": de frente — cada um vira a cabeça para o vizinho ———
    L = ambiente(AMB.salaTriste); salaLuz(0.75); lampGlow(0.8);
    aberto(t, 67.96, 69.92, [SX, 3.3, 4.6], [SX, 3.2, 4.2]);
    pessoa('jesus', SX, J(), { e: 'sad', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => { const vira = Math.sin((t - 67.96) * 2.6 + i * 1.3); return k === 'judas' ? { e: 'disfarca', look: -0.6, blink: false, ...MESA_M } : { e: i % 2 ? 'medo' : 'confuso', blink: false, look: vira > 0 ? 0.9 : -0.9, ...MESA_M }; });
  } else if (t < 72.96) {
    // ——— 24 · "perguntando baixinho quem teria coragem de fazer isso": de lado, do outro lado da mesa — Pedro cochicha com João; depois um com o outro ———
    L = ambiente(AMB.salaTriste); salaLuz(0.75);
    const par2 = t >= 71.28;
    const [a, b, t0] = par2 ? ['d2', 'd1', 71.28] : ['pedro', 'joao', 69.92];
    const za = SEAT[a][1], zb = SEAT[b][1], xE = SX + SEAT[a][0];
    ladoE(t, t0, par2 ? 72.96 : 71.28, (za + zb) / 2); lampGlow(0.8);
    pessoa(a, xE, za, { e: fala(t, t0 + 0.1, t0 + 1.4, 'falaMedo', 'medo'), blink: false, look: 1, sentado: true, cochicha: true, lean: 7, ...ik(-1, 250, 640) }, L);
    pessoa(b, xE, zb, { e: t >= t0 + 0.6 ? 'surprised' : 'medo', blink: false, look: -1, sentado: true, lean: -4, ...MESA_M }, L);
  } else if (t < 77.2) {
    // ——— 25 · "no fim, fica aquela sensação de despedida que ninguém queria encarar": a mesa toda em silêncio; a câmera sobe e recua devagar ———
    const k = ease(t, 73.0, 76.5);
    L = ambiente(AMB.salaTriste); salaLuz(0.75 - 0.1 * k); lampGlow(0.8);
    PAO_J.visible = false;
    aberto(t, 72.96, 77.2, [SX, 3.2, 4.4], [SX, 3.8, 5.8]);
    mesa(t, L, (kk, i) => kk === 'judas' ? { e: 'neutral', look: -0.3, blink: false } : { e: 'sad', blink: false, look: i % 2 ? 0 : -OLHA[kk] * 0.3 });
    pessoa('jesus', SX, J(), { e: 'sad', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else {
    // ——— 26 · "como se o amor e a dor tivessem sentado juntos pra jantar": João recosta a cabeça no ombro de Jesus; Jesus, sereno, põe a mão no ombro dele; a câmera recua para a mesa inteira ———
    L = ambiente(AMB.salaTriste, AMB.sala, ease(t, 77.4, 79.5) * 0.4); salaLuz(0.75); lampGlow(0.85);
    PAO_J.visible = false;
    camMove(t, 77.2, 80.6, [SX - 0.27, 1.42, -2.8], [SX, 3.6, 5.6], [SX - 0.27, 1.02, -4.9], [SX, 0.7, -2.6], 48);
    pos('jesus', SX, J()); pos('joao', SX - 0.6, J() + 0.04); cam.updateMatrixWorld();
    const ombro = doCartao('joao', 372, 455 + 150 - 8);   // o ombro de João do lado de Jesus; a mão é desenhada por cima, no cartão de João
    const pousa = t >= 77.25;
    mesa(t, L, (kk, i) => kk === 'judas' ? { e: 'neutral', look: -0.3, blink: false } : { e: 'sad', blink: false, look: -OLHA[kk] * 0.3 }, [...ESQ, ...DIR].filter(k => k !== 'joao' && !(t < 78.2 && (k === 'pedro' || k === 'd1'))));
    pessoa('joao', SX - 0.6, J() + 0.04, { e: 'sad', blink: false, look: 0.9, sentado: true, lean: 11, ...MESA_M, ...(pousa ? { maoAlheia: { de: [560, 540], ate: [372, 452], pele: ELENCO.jesus.pele, manga: ELENCO.jesus.manto } } : {}) }, L);
    pessoa('jesus', SX, J(), { e: t >= 77.6 ? 'serenoSorri' : 'sad', blink: false, look: -0.4, sentado: true, ...ik(1, 350, 640), ...(pousa ? maoAte('jesus', -1, ombro, true) : ik(-1, 250, 640)) }, L);
    cards.jesus.m.renderOrder = 1; cards.joao.m.renderOrder = 2;
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
