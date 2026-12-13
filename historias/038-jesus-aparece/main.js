// 038 · Jesus aparece aos discípulos — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (035_jesus-aparece-aos-discipulos.mp3, 74,56 s).
// Para todas as idades: as marcas das mãos e do lado são só marquinhas pequenas e suaves (sem sangue, sem ferida aberta).
// Jesus aparece dentro de uma luz suave em rampa (sem clarão); o brilho é um glow separado, nada de halo no cartão (lição 031).
// Lugares: a cidade (x = 240, a casa de dois andares em x = 232) e a sala de cima (x = 400), com a porta trancada na parede da frente (z = 7.9).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 74.56;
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
  // o muro do canto
  add(scene, new THREE.Mesh(box(1.1, 3.0, 0.7), toon('#e2d0ac', { map: barro })), CDX - 12.55, 1.5, 1.35, 0.04);
  for (const [x, z] of [[-4.6, -2.6], [4.2, -3.4], [12, -3]]) rocha(CDX + x, z, 0.45, Math.round(x * 3), 0.6);
}
const LUZ_JAN = new THREE.PointLight('#ffb860', 0, 6, 1.2); LUZ_JAN.position.set(HX + 0.6, 3.5, HZ + 2.3); scene.add(LUZ_JAN);

// ——— A SALA DE CIMA (x = 400): paredes, teto com vigas, janela, mesa comprida, lamparinas; a porta com tranca na parede da frente (z = 7.9) ———
const SX = 400, MZ0 = -4.65, MZ1 = -0.15, MW = 0.92, MH = 0.56;
const JZ = -5.2;                                   // Jesus em pé, logo depois da ponta da mesa
const PZ = 7.9, PW = 1.1, PH = 2.1;               // a porta: largura e altura do vão
let PORTA, TRANCA;
{
  const parede = textura('#d8bc90', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(12, 0.06, 16), toon('#ffffff', { map: chaoTx('#9a7a58', 6) })), SX, 0.0, 0.5, 0);
  add(scene, new THREE.Mesh(box(7, 4.4, 0.3), toon('#ffffff', { map: parede })), SX, 2.2, -6.3, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.4, 14.5), toon('#ffffff', { map: parede })), SX + s * 3.35, 2.2, 0.85, 0.04);
  // parede da frente com o vão da porta (três peças: esquerda, direita e verga)
  const lw = (7 - PW) / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lw, 4.6, 0.3), toon('#ffffff', { map: parede })), SX + s * (PW / 2 + lw / 2), 2.3, PZ, 0);
  add(scene, new THREE.Mesh(box(PW, 4.6 - PH, 0.3), toon('#ffffff', { map: parede })), SX, PH + (4.6 - PH) / 2, PZ, 0);
  // batente de madeira
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, PH + 0.1, 0.36), toon('#6a4a30')), SX + s * (PW / 2 + 0.06), PH / 2, PZ, 0.02);
  add(scene, new THREE.Mesh(box(PW + 0.24, 0.12, 0.36), toon('#6a4a30')), SX, PH + 0.06, PZ, 0.02);
  // lá fora: luz de manhã (só se vê quando a porta abre)
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#fff0c8', fog: false })), SX, 1.5, PZ + 0.6, 0).rotation.y = Math.PI;
  // a folha da porta (gira na dobradiça da esquerda, para dentro)
  PORTA = new THREE.Group(); PORTA.position.set(SX - PW / 2, 0, PZ - 0.12); scene.add(PORTA);
  add(PORTA, new THREE.Mesh(box(PW, PH, 0.08), toon('#7a5030')), PW / 2, PH / 2, 0, 0.03);
  for (const y of [0.45, 1.65]) add(PORTA, new THREE.Mesh(box(PW - 0.08, 0.1, 0.03), toon('#5a3a22')), PW / 2, y, -0.055, 0);
  for (const x of [0.28, 0.55, 0.82]) add(PORTA, new THREE.Mesh(box(0.02, PH - 0.1, 0.02), toon('#5a3a22')), x, PH / 2, -0.05, 0);
  // os suportes da tranca (fixos na parede, dos dois lados do vão) e a tranca (uma trave grossa de madeira)
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.14, 0.26, 0.2), toon('#4a3020')), SX + s * 0.66, 1.1, PZ - 0.26, 0.02);
  TRANCA = add(scene, new THREE.Mesh(box(1.55, 0.13, 0.11), toon('#8a5a30')), SX, 1.1, PZ - 0.3, 0.03);
  // nicho com lamparina ao lado da porta
  add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), SX + 1.6, 1.9, PZ - 0.2, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX + 1.6, 2.0, PZ - 0.24, 0.012).scale.set(1.5, 0.6, 1);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 1.66, 2.1, PZ - 0.24, 0);
  // teto com vigas
  add(scene, new THREE.Mesh(box(7, 0.2, 14.5), toon('#6a4a30')), SX, 4.5, 0.85, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(6.8, 0.18, 0.22), toon('#7a5a3a')), SX, 4.32, -5.6 + i * 2, 0);   // [038 revisão] vigas claras e sem contorno
  // a janela (fim de tarde, depois noite)
  add(scene, new THREE.Mesh(box(1.3, 1.3, 0.1), toon('#6a4a30')), SX + 1.7, 2.45, -6.12, 0.03);
  add(scene, new THREE.Mesh(box(0.06, 1.05, 0.04), toon('#6a4a30')), SX + 1.7, 2.45, -6.02, 0);
  // tapetes dos dois lados da mesa e na cabeceira
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.1, 0.04, 4.8), toon(s < 0 ? '#a84a3a' : '#3a6a8a')), SX + s * 0.8, 0.03, -2.45, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.04, 1.0), toon('#a87a2a')), SX, 0.03, JZ, 0);
  // a mesa (com a saia de pano nos lados compridos)
  const mz = (MZ0 + MZ1) / 2, ml = MZ1 - MZ0;
  add(scene, new THREE.Mesh(box(MW, 0.08, ml), toon('#8a5a34')), SX, MH - 0.04, mz, 0.03);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) add(scene, new THREE.Mesh(box(0.08, MH - 0.08, 0.08), toon('#6a4228')), SX + dx * (MW / 2 - 0.08), (MH - 0.08) / 2, mz + dz * (ml / 2 - 0.1), 0.02);
  add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, ml - 0.1), toon('#f2ead8')), SX, MH + 0.005, mz, 0);
  for (const sd of [-1, 1]) add(scene, new THREE.Mesh(box(0.02, MH - 0.06, ml), toon('#e2d4b4')), SX + sd * (MW / 2 + 0.01), (MH - 0.06) / 2 + 0.02, mz, 0.012);
  // pães, copos e pratos
  for (const z of [-3.9, -2.4, -0.9]) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), toon('#d89a4a')), SX - 0.12, MH + 0.06, z, 0.015).scale.set(1, 0.5, 1); add(scene, new THREE.Mesh(esfera(0.11, 14, 10), toon('#c8883a')), SX + 0.14, MH + 0.05, z + 0.35, 0.015).scale.set(1, 0.5, 1); }
  for (const z of [-3.2, -1.7, -0.5]) add(scene, new THREE.Mesh(cil(0.05, 0.04, 0.13, 12), toon('#b0703a')), SX + 0.2 * (z > -2 ? -1 : 1), MH + 0.07, z, 0.012);
  for (const z of [-4.05, -3.3, -2.55, -1.8, -1.05, -0.4]) for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.11, 0.09, 0.03, 16), toon('#d8c8a8')), SX + s * 0.3, MH + 0.02, z, 0.01);
  // as lamparinas da mesa
  for (const z of [-3.0, -1.4]) { add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX, MH + 0.04, z, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 0.07, MH + 0.12, z, 0); }
  // nichos com lamparina na parede do fundo
  for (const dx of [-1.4, -2.5]) { add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), SX + dx, 2.0, -6.05, 0.02); add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX + dx, 2.1, -6.0, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + dx + 0.07, 2.2, -5.98, 0); }
}
const JAN_VIDRO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshBasicMaterial({ color: '#3a3a70', fog: false })), SX + 1.7, 2.45, -6.05, 0);
const LAMPS = [-3.0, -1.4, -5.6].map((z, i) => { const l = new THREE.PointLight('#ffb860', 0, 7, 1.2); l.position.set(SX + (i === 2 ? -0.8 : 0), i === 2 ? 2.4 : 1.1, z); scene.add(l); return l; });
const LUZ_PORTA = new THREE.PointLight('#ffb860', 0, 6, 1.2); LUZ_PORTA.position.set(SX + 1.4, 2.0, PZ - 1.0); scene.add(LUZ_PORTA);
const LUZ_FORA = new THREE.PointLight('#fff0c8', 0, 7, 1.2); LUZ_FORA.position.set(SX, 1.4, PZ - 0.6); scene.add(LUZ_FORA);
const FLAMAS = [[SX + 0.07, MH + 0.14, -3.0], [SX + 0.07, MH + 0.14, -1.4], [SX - 1.33, 2.2, -5.95], [SX - 2.43, 2.2, -5.95], [SX + 1.66, 2.1, PZ - 0.28]];
for (const sd of [-1, 1]) for (const z of [-4.4, -2.7, -1.0]) {
  const x = SX + sd * 3.17;
  add(scene, new THREE.Mesh(box(0.3, 0.12, 0.5), toon('#b89a70')), x, 1.95, z, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), x, 2.05, z, 0.012).scale.set(1, 0.6, 1.5);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), x, 2.14, z + 0.07, 0);
  FLAMAS.push([x, 2.14, z + 0.07]);
}

const GLOWS = Array.from({ length: 32 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  tome: { pele: '#c99a72', manto: '#d08a2a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  d4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  d5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  d7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d8: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
};
const HD = { jesus: 2.5, pedro: 2, joao: 2, tome: 2.2, d4: 1.6, d5: 1.6, d6: 1.6 };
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
const pos = (k, x, z) => { cards[k].m.position.set(x, 0, z); };
// (034) a escala do cartão entra na conta (Jesus pode ter o cartão maior nos planos abertos)
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), u = 0.002 * m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = 0.002 * m.scale.x, r = (u - 300) * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const VIVA = { armL: 2.2, bendL: -0.35, armR: 2.2, bendR: -0.35 };   // braços para cima, alegria
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 240, 380), ...ik(1, 360, 380) };   // [038 revisão] as mãos nas bochechas (espanto)
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };
const MOSTRA = { ...ik(-1, 150, 470), ...ik(1, 450, 470) };          // as duas palmas abertas, viradas para quem vê
const POSTAS = { ...ik(-1, 285, 470), ...ik(1, 315, 470) };   // [038 revisão] mãos postas
const BENCAO = { armR: 2.45, bendR: -0.5 };                         // mão direita erguida (paz)
const maoAte = (k, side, Wp, sentado = false) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - (sentado ? 150 : 0)); };
function maoVis(k, side, Wp, sentado = false) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d);
  return maoAte(k, side, C.clone().add(d.multiplyScalar(tt)), sentado);
}
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const aceno = (t, a, d = 0.7, amp = 7) => t >= a && t < a + d ? amp * Math.max(0, Math.sin((t - a) / d * Math.PI * 2)) : 0;
// fala: boca abrindo e fechando (A e B com os MESMOS olhos e sobrancelhas — ver o checklist no LEIA-ME)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// ——— os lugares à mesa ———
// 1ª vez (sem Tomé, sem Judas): dez. 8 dias depois: Tomé no primeiro lugar da esquerda, ao lado de Jesus.
const ZS = [-4.3, -3.68, -3.06, -2.44, -1.82, -1.2];
const FILAS = {
  1: { E: ['joao', 'pedro', 'd1', 'd2', 'd3'], D: ['d4', 'd5', 'd6', 'd7', 'd8'] },
  2: { E: ['tome', 'joao', 'pedro', 'd1', 'd2', 'd3'], D: ['d4', 'd5', 'd6', 'd7', 'd8'] },
};
const fase = t => t < 52.1 ? 1 : 2;
function lugar(k, t) { const F = FILAS[fase(t)]; let i = F.E.indexOf(k); if (i >= 0) return [SX - 0.8, ZS[i], -1, i]; i = F.D.indexOf(k); return i >= 0 ? [SX + 0.8, ZS[i], 1, i] : null; }
function mesa(t, L, f = () => ({}), so = null) {
  const F = FILAS[fase(t)];
  [...F.E, ...F.D].forEach((k, n) => {
    if (so && !so.includes(k)) return;
    const [x, z, lado, i] = lugar(k, t);
    pessoa(k, x, z, { e: 'neutral', blink: blinkAt(t, n + 20), look: -lado * (0.6 - i * 0.08), sentado: true, ...MESA_M, ...f(k, i, lado, n) }, L);
  });
}
// Jesus: no 2º encontro anda até Tomé (57,7 → 58,5) e fica ao lado dele
const JT = [SX - 0.36, -4.95];
function jesusEm(t) { if (t < 57.7) return [SX, JZ]; const k = ease(t, 57.7, 58.5); return [lerp(SX, JT[0], k), lerp(JZ, JT[1], k)]; }
const TOME_PE = [SX - 0.85, -4.3];   // Tomé em pé (depois ajoelhado) ao lado do lugar dele

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
const lua = (x, z) => { LUA.visible = true; LUA.position.set(x, 26, z - 130); };
const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#7a84b8', hg: '#221e2e', hi: 0.9, kc: '#ffd8a8', ki: 0.5, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusc: { top: '#2a2c60', hor: '#d88a6a', hs: '#ecd6d4', hg: '#5a4a50', hi: 2.0, kc: '#ffb888', ki: 1.4, luz: '#f4e4de', fog: '#8a6a78', nuv: '#c89a9a' },
  sala: { top: '#101a40', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaMedo: { top: '#101a40', hor: '#3a4878', hs: '#d8c0b0', hg: '#40303a', hi: 1.6, kc: '#e0a080', ki: 0.95, luz: '#ecdcd4', fog: '#2a1e18', nuv: '#5a6488' },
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
// a sala: antes de Jesus aparecer, luz baixa e fria (medo); depois, quente
function sala(t) {
  let L;
  if (t < 52.1) { const k = ease(t, 11.6, 13.0); L = ambiente(AMB.salaMedo, AMB.sala, k); salaLuz(0.8 + 0.2 * k); }
  else { const k = ease(t, 56.1, 57.3); L = ambiente(AMB.salaMedo, AMB.sala, 0.5 + 0.5 * k); salaLuz(0.9 + 0.1 * k); }
  JAN_VIDRO.material.color.set(t < 10 ? mixc('#6a5a8a', '#24306a', ease(t, 2.4, 10)) : '#1a2458');
  return L;
}
const PAREDES = []; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && Math.abs(o.geometry.parameters.depth - 14.5) < 0.01 && o.geometry.parameters.width < 1) PAREDES.push(o); });
const PAREDE_E = PAREDES.find(o => o.position.x < SX), PAREDE_D = PAREDES.find(o => o.position.x > SX);
// os nichos das paredes de lado somem junto com a parede (senão ficam entre a câmera e as pessoas)
const NICHOS_E = [], NICHOS_D = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && Math.abs(Math.abs(o.position.x - SX) - 3.17) < 0.2 && o.position.y > 1.8 && o.position.y < 2.3) (o.position.x < SX ? NICHOS_E : NICHOS_D).push(o); });
function semParede(lado) { (lado < 0 ? PAREDE_E : PAREDE_D).visible = false; (lado < 0 ? NICHOS_E : NICHOS_D).forEach(o => o.visible = false); }
// ladoE: a fileira da esquerda vista da direita (na tela, z menor fica à DIREITA: Jesus à direita)
function ladoE(t, a, b, zc, fov = 33, dx = 4.7) { semParede(1); camMove(t, a, b, [SX + dx, 1.42, zc - 0.12], [SX + dx - 0.15, 1.42, zc - 0.12], [SX - 0.8, 1.1, zc - 0.12], [SX - 0.8, 1.1, zc - 0.12], fov); }
// ladoD: a fileira da direita vista da esquerda (na tela, z menor fica à ESQUERDA: Jesus à esquerda)
function ladoD(t, a, b, zc, fov = 33) { semParede(-1); camMove(t, a, b, [SX - 4.7, 1.42, zc - 0.12], [SX - 4.55, 1.42, zc - 0.12], [SX + 0.8, 1.3, zc - 0.12], [SX + 0.8, 1.3, zc - 0.12], fov); }
// [038 revisão] plano aberto mais baixo e fechado (fov 30): o quadro corta na altura do tampo e ninguém da frente aparece com os pés (lição 029)
function aberto(t, a, b, p0 = [SX, 3.6, 5.5], p1 = [SX, 3.3, 4.6]) { const recua = p1[2] > p0[2], A = [SX, 2.95, 3.25], Z = [SX, 3.05, 3.65]; camMove(t, a, b, recua ? A : Z, recua ? Z : A, [SX, 1.0, -3.6], [SX, 1.0, -3.6], 30); }
const MESA_OBJS = [];
scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.42 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.45 && o.position.z < 0) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }
const lampGlow = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!(MESA_LIMPA && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };
// (031) o cartão de Jesus cresce na razão das distâncias nos planos abertos (no máximo 1,3), para ele não ficar menor que os da frente
function jesusIgual(ref = 'd2') { const [jx, jz] = [cards.jesus.m.position.x, cards.jesus.m.position.z], l = lugar(ref, 30); const d = (x, z) => Math.hypot(cam.position.x - x, cam.position.z - z); cards.jesus.m.scale.setScalar(clamp(d(jx, jz) / d(l[0], l[1]), 1, 1.3)); }
// Jesus aparece: brilho suave em rampa atrás dele (sem clarão) e o cartão surge por opacidade; nada de halo desenhado no cartão
function aparicao(t, t0) { const sobe = ease(t, t0, t0 + 0.6), desce = ease(t, t0 + 1.1, t0 + 1.9); return { op: ease(t, t0 + 0.25, t0 + 0.95), luz: sobe * (1 - 0.75 * desce) }; }
function jesus(t, p, L, op = 1, luz = 0, esc = false) {
  const [x, z] = jesusEm(t); pos('jesus', x, z); if (esc) jesusIgual();
  if (luz > 0) glow(x, 1.25 * cards.jesus.m.scale.x, z - 0.35, 2.9 * cards.jesus.m.scale.x, 0.55 * luz);
  if (op > 0) pessoa('jesus', x, z, { blink: false, look: 0, ...p }, L, 0, op);
}
// a porta vista de dentro
function portaCam(t, a, b, d0 = 3.2, d1 = 3.0, x = SX + 0.45) { camMove(t, a, b, [x, 1.5, d0], [x, 1.5, d1], [x - 0.15, 1.15, PZ], [x - 0.15, 1.15, PZ], 46); LUZ_PORTA.intensity = 1.5; }
// close de Jesus de frente (em pé)
function closeJ(t, a, b, d0 = 2.6, d1 = 2.4, fov = 40) { const [x, z] = jesusEm(t); limpaMesa(true); camMove(t, a, b, [x, 1.62, z + d0], [x, 1.62, z + d1], [x, 1.42, z], [x, 1.42, z], fov); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; noiteCidade(0); salaLuz(0); LUZ_PORTA.intensity = 0; LUZ_FORA.intensity = 0;
  PAREDE_E.visible = true; PAREDE_D.visible = true; NICHOS_E.forEach(o => o.visible = true); NICHOS_D.forEach(o => o.visible = true); limpaMesa(false);
  PORTA.rotation.y = 0; TRANCA.position.set(SX, 1.1, PZ - 0.3); TRANCA.rotation.z = 0;
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 2.45) {
    // ——— 1 · "era fim de tarde": a cidade no fim da tarde; a câmera chega à janela de cima da casa, que se acende ———
    const k = ease(t, 0, 2.4);
    L = ambiente(AMB.crepusc, AMB.noite, 0.2 + 0.5 * k); noiteCidade(0.6 + 0.4 * k); lua(HX - 8, HZ);
    camMove(t, 0, 2.45, [HX + 0.6, 1.7, 9.0], [HX + 0.6, 2.4, 6.6], [HX + 0.4, 3.0, -3], [HX + 0.5, 3.4, -3], 42);
  } else if (t < 4.45) {
    // ——— 2 · "geral trancado dentro de casa": os dez à mesa, com medo, a cabeceira vazia ———
    L = sala(t); lampGlow(0.75);
    aberto(t, 2.45, 4.45, [SX, 3.5, 5.3], [SX, 3.3, 4.7]);
    mesa(t, L, (k, i, lado, n) => ({ e: 'medo', blink: false, look: Math.sin(t * 1.7 + n) > 0 ? 0.7 : -0.7, ...(n % 3 === 0 ? { ...PEITO, ...PEITO_E } : MESA_M) }));
  } else if (t < 6.75) {
    // ——— 3 · "porta fechada no cadeado mesmo": um discípulo corre a tranca de madeira pelos suportes e olha para trás, com medo ———
    L = sala(t); lampGlow(0.75);
    portaCam(t, 4.45, 6.75, 3.3, 3.0);
    const k = ease(t, 5.15, 5.95), bx = lerp(SX + 1.05, SX, k);
    TRANCA.position.set(bx, 1.1, PZ - 0.3);
    pos('d4', SX + 1.0, PZ - 0.75); cam.updateMatrixWorld();
    const solta = t >= 6.05;
    pessoa('d4', SX + 1.0, PZ - 0.75, { e: 'medo', blink: false, look: solta ? 0.9 : -0.8, armL: 0.3, bendL: -0.3, ...(solta ? PEITO : maoVis('d4', 1, V3(bx + 0.45, 1.1, PZ - 0.36))), ...(t < 5.15 ? passo(t, 8) : {}) }, L);
  } else if (t < 8.6) {
    // ——— 4 · "morrendo de medo": de lado — João, Pedro e outro, encolhidos, as mãos no peito, tremendo ———
    L = sala(t);
    ladoE(t, 6.75, 8.6, (ZS[0] + ZS[2]) / 2, 34); lampGlow(0.75);
    ['joao', 'pedro', 'd1'].forEach((k, i) => { const [x, z] = lugar(k, t); pessoa(k, x, z, { e: 'medo', blink: false, look: i === 1 ? 0.7 : -0.6, sentado: true, ...PEITO, ...PEITO_E, nega: Math.sin(t * 40 + i) * 1.5 }, L); });
  } else if (t < 10.6) {
    // ——— 5 · "e tentando entender o caos dos últimos dias": do outro lado — confusos, um cochicha com o vizinho ———
    L = sala(t);
    ladoD(t, 8.6, 10.6, (ZS[1] + ZS[3]) / 2, 34); lampGlow(0.75);
    const [x5, z5] = lugar('d5', t), [x6, z6] = lugar('d6', t), [x7, z7] = lugar('d7', t);
    pessoa('d5', x5, z5, { e: 'confuso', blink: false, look: 0.3, sentado: true, ...MESA_M, armR: 1.15, bendR: -0.9 }, L);
    pessoa('d6', x6, z6, { e: fala(t, 8.8, 10.3, 'falaMedo', 'medo'), blink: false, look: 1, sentado: true, cochicha: true, lean: 6, ...ik(-1, 250, 640) }, L);
    pessoa('d7', x7, z7, { e: 'confuso', blink: false, look: -1, sentado: true, lean: -4, ...MESA_M }, L);
  } else if (t < 13.3) {
    // ——— 6 · "do nada, Jesus aparece no meio da sala": de frente — uma luz suave cresce na cabeceira e Jesus surge dentro dela; todos levam um susto ———
    L = sala(t); lampGlow(0.75);
    aberto(t, 10.6, 13.3, [SX, 3.3, 4.8], [SX, 3.0, 4.0]);
    const a = aparicao(t, 11.35), sus = t >= 12.1;
    jesus(t, { e: 'calmo', ...SOLTO }, L, a.op, a.luz, true);
    mesa(t, L, (k, i, lado, n) => sus ? { e: 'choque', blink: false, look: -lado * 0.8, lean: lado * 3, ...(n % 2 ? ROSTO : { ...PEITO, ...PEITO_E }) } : { e: 'medo', blink: false, look: -lado * 0.3, ...MESA_M });
  } else if (t < 14.9) {
    // ——— 7 · "sem bater, sem nada": a porta continua trancada, ninguém bateu ———
    L = sala(t); lampGlow(0.9);
    portaCam(t, 13.3, 14.9, 3.6, 3.3, SX + 0.2);
  } else if (t < 17.15) {
    // ——— 8 · "e solta um 'paz pra vocês'": Jesus de perto, calmo, a mão erguida ———
    L = sala(t); lampGlow(0.9);
    closeJ(t, 14.9, 17.15, 3.1, 2.9);
    const ergue = t >= 15.6;
    jesus(t, { e: fala(t, 15.84, 16.95, 'falaCalmo', 'calmo'), ...(ergue ? { armL: 0.3, bendL: -0.3, ...BENCAO, palmas: 'd', marcas: 1 } : SOLTO) }, L);
  } else if (t < 19.0) {
    // ——— 9 · "dá pra sentir o susto": de lado — João, Pedro e o vizinho em choque, mão na boca; Jesus à direita ———
    L = sala(t);
    ladoE(t, 17.15, 19.0, (JZ + ZS[1]) / 2, 38, 5.9); lampGlow(0.9);
    jesus(t, { e: 'calmo', look: -0.6, armR: 0.3, bendR: -0.3, ...PALMA_E }, L);
    const sus = t >= 17.95;
    ['joao', 'pedro'].forEach((k, i) => { const [x, z] = lugar(k, t); pessoa(k, x, z, { e: sus ? 'choque' : 'medo', blink: false, look: 0.8, sentado: true, lean: sus ? -4 : 0, ...(sus ? (i === 1 ? { maoBoca: true, armL: 0.3, bendL: -0.3 } : ROSTO) : MESA_M) }, L); });
  } else if (t < 20.0) {
    // ——— 10 · "misturado com tristeza": do outro lado — três de olhos tristes, a mão no peito ———
    L = sala(t);
    ladoD(t, 19.0, 20.0, (ZS[0] + ZS[2]) / 2, 34); lampGlow(0.9);
    ['d4', 'd5', 'd6'].forEach((k, i) => { const [x, z] = lugar(k, t); pessoa(k, x, z, { e: 'sad', blink: false, look: -0.8, sentado: true, ...(i === 1 ? { ...PEITO, ...PEITO_E } : MESA_M) }, L); });
  } else if (t < 21.3) {
    // ——— 11 · "e dúvida no ar": de frente — todos se olham, confusos; Jesus, calmo, na cabeceira ———
    L = sala(t); lampGlow(0.9);
    aberto(t, 20.0, 21.3, [SX, 3.1, 4.2], [SX, 3.0, 3.9]);
    jesus(t, { e: 'calmo', ...SOLTO }, L, 1, 0, true);
    mesa(t, L, (k, i, lado, n) => ({ e: 'confuso', blink: false, look: n % 2 ? 0.9 : -0.9, ...MESA_M, ...(n % 3 === 1 ? (lado < 0 ? PALMA_D : PALMA_E) : {}) }));
  } else if (t < 23.3) {
    // ——— 12 · "aí ele mostra as mãos e o lado": Jesus em plano médio abre as duas palmas (marcas pequenas e suaves) e depois afasta a túnica do lado ———
    L = sala(t); lampGlow(0.9);
    closeJ(t, 21.3, 23.3, 3.5, 3.3, 40);
    const mostra = ease(t, 21.6, 21.95), lado = ease(t, 22.55, 22.9);
    let pj;
    if (t < 21.6) pj = SOLTO;
    else if (t < 22.55) pj = { ...MOSTRA, palmas: true, marcas: 1 };
    else pj = { ...ik(-1, 150, 470), ...ik(1, 372, 560), palmas: 'e', marcas: 1, lado: lado * 0.6 };
    jesus(t, { e: 'calmo', look: 0, ...pj }, L);
  } else if (t < 25.15) {
    // ——— 13 · "as marcas ali, cruas": mais perto — as palmas abertas, com as marquinhas, e o rosto sereno ———
    L = sala(t); lampGlow(0.9);
    closeJ(t, 23.3, 25.15, 2.25, 2.05, 38);
    jesus(t, { e: 'calmo', look: 0, ...ik(-1, 175, 480), ...ik(1, 425, 480), palmas: true, marcas: 1 }, L);
  } else if (t < 27.25) {
    // ——— 14 · "tipo 'sou eu, de verdade'": de 3/4 — Jesus sorri, a mão no peito ———
    L = sala(t); lampGlow(0.9); limpaMesa(true);
    const [x, z] = jesusEm(t);
    camMove(t, 25.15, 27.25, [x - 1.05, 1.6, z + 2.6], [x - 0.95, 1.6, z + 2.45], [x, 1.42, z], [x, 1.42, z], 40);
    jesus(t, { e: fala(t, 25.6, 27.0, 'falaFeliz', 'alegre'), look: 0.2, ...PEITO, armL: 0.6, bendL: -0.4 }, L);
  } else if (t < 29.5) {
    // ——— 15 · "e a alegria vem como uma onda": de frente — a alegria passa de um em um, da cabeceira para o fim da mesa, braços para cima ———
    L = sala(t); lampGlow(0.95);
    aberto(t, 27.25, 29.5, [SX, 3.2, 4.4], [SX, 3.4, 5.0]);
    jesus(t, { e: 'alegre', ...ABRE }, L, 1, 0, true);
    mesa(t, L, (k, i) => { const vem = t >= 27.5 + i * 0.22; return vem ? { e: 'alegre', blink: false, look: 0, ...VIVA, bob: -0.01 * Math.abs(Math.sin(t * 9 + i)) } : { e: 'choque', blink: false, look: 0, ...ROSTO }; });
  } else if (t < 31.15) {
    // ——— 16 · "porque não tem como desver aquilo": de lado — Pedro abraça João pelo ombro, os dois rindo para Jesus ———
    L = sala(t);
    ladoE(t, 29.5, 31.15, (JZ + ZS[1]) / 2, 38, 5.9); lampGlow(0.95);
    jesus(t, { e: 'alegre', look: -0.6, ...ABRE }, L);
    const [xj, zj] = lugar('joao', t), [xp, zp] = lugar('pedro', t);
    pos('joao', xj, zj); pos('pedro', xp, zp); cam.updateMatrixWorld();
    pessoa('pedro', xp, zp, { e: 'alegre', blink: false, look: 0.8, sentado: true, lean: 5, armL: 1.9, bendL: -0.4, ...maoVis('pedro', 1, doCartao('joao', 222, 610)) }, L);
    pessoa('joao', xj, zj, { e: 'happy', blink: false, look: 0.6, sentado: true, lean: -3, ...VIVA, maoAlheia: { de: [-40, 660], ate: [222, 606], pele: ELENCO.pedro.pele, manga: ELENCO.pedro.manto } }, L);
    cards.pedro.m.renderOrder = 1; cards.joao.m.renderOrder = 2;
  } else if (t < 32.9) {
    // ——— 17 · "ele repete 'paz'": Jesus de perto, a mão erguida de novo ———
    L = sala(t); lampGlow(0.95);
    closeJ(t, 31.15, 32.9, 3.2, 3.0);
    jesus(t, { e: fala(t, 32.0, 32.65, 'falaCalmo', 'calmo'), armL: 0.3, bendL: -0.3, ...(t >= 31.4 ? { ...BENCAO, palmas: 'd', marcas: 1 } : { armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 35.3) {
    // ——— 18 · "fala que agora eles também vão ser enviados": de lado — Jesus abre a mão para eles e aponta o caminho para fora; João e Pedro assentem ———
    L = sala(t);
    ladoE(t, 32.9, 35.3, (JZ + ZS[1]) / 2, 38, 5.9); lampGlow(0.95);
    const vai = t >= 34.3;
    jesus(t, { e: fala(t, 32.95, 35.2, 'falaCalmo', 'calmo'), look: -0.6, armR: 0.3, bendR: -0.3, ...(vai ? { armL: 1.45, bendL: -0.05 } : PALMA_E) }, L);
    ['joao', 'pedro'].forEach((k, i) => { const [x, z] = lugar(k, t); pessoa(k, x, z, { e: 'focus', blink: false, look: 0.8, sentado: true, ...MESA_M, aceno: aceno(t, 34.5 + i * 0.12) }, L); });
  } else if (t < 37.25) {
    // ——— 19 · "e ainda sopra sobre eles": de frente — Jesus sopra; um sopro de luzinhas quentes vai até cada um ———
    L = sala(t); lampGlow(0.9);
    aberto(t, 35.3, 37.25, [SX, 2.9, 3.6], [SX, 2.85, 3.3]);
    jesus(t, { e: t >= 35.7 ? 'sopra' : 'calmo', lean: t >= 35.7 ? 3 : 0, ...ABRE }, L, 1, 0, true);
    const [jx, jz] = jesusEm(t), s = cards.jesus.m.scale.x, boca = V3(jx, (1000 - 353) * 0.002 * s, jz + 0.1);
    const F = FILAS[1];
    [...F.E, ...F.D].forEach((k, n) => { const [x, z] = lugar(k, t); for (const ph of [0, 0.35]) { const kk = clamp((t - 35.8 - ph - (n % 5) * 0.1) / 1.1); if (kk <= 0.08 || kk >= 1) continue; const p = boca.clone().lerp(V3(x, 1.3, z), kk); p.y += Math.sin(kk * Math.PI) * 0.15; glow(p.x, p.y, p.z, 0.3, 0.7 * Math.sin(kk * Math.PI) * ease(kk, 0.15, 0.45)); } });
    mesa(t, L, (k, i) => ({ e: 'calmo', blink: false, look: 0, ...MESA_M }));
  } else if (t < 38.95) {
    // ——— 20 · "como quem acende algo por dentro": do outro lado — uma luz quente se acende no peito de cada um, de olhos fechados, sorrindo ———
    L = sala(t);
    ladoD(t, 37.25, 38.95, (ZS[0] + ZS[2]) / 2, 34); lampGlow(0.9);
    ['d4', 'd5', 'd6'].forEach((k, i) => { const [x, z] = lugar(k, t); pessoa(k, x, z, { e: 'serenoSorri', blink: false, look: -0.6, sentado: true, ...PEITO, ...PEITO_E, brilhoPeito: 0.85 * ease(t, 37.35 + i * 0.15, 38.0 + i * 0.15) }, L); });
  } else if (t < 41.0) {
    // ——— 21 · "dizendo pra receberem o Espírito": Jesus de perto, as mãos abertas para eles; uma luz suave cresce atrás dele ———
    L = sala(t); lampGlow(0.9);
    closeJ(t, 38.95, 41.0, 3.0, 2.8);
    const luz = ease(t, 39.9, 40.5) * (1 - 0.6 * ease(t, 40.6, 41.0));
    jesus(t, { e: fala(t, 39.0, 40.9, 'falaCalmo', 'calmo'), ...MOSTRA, palmas: true, marcas: 1 }, L, 1, luz);
  } else if (t < 42.6) {
    // ——— 22 · "e carregarem esse lance de perdão": de lado — Pedro estende a mão ao vizinho, que aceita; os dois sorriem ———
    L = sala(t);
    const [xp, zp] = lugar('pedro', t), [x1, z1] = lugar('d1', t);
    ladoE(t, 41.0, 42.6, (zp + z1) / 2, 30); lampGlow(0.9);
    pos('pedro', xp, zp); pos('d1', x1, z1); cam.updateMatrixWorld();
    const meio = V3(xp, 0.98, (zp + z1) / 2), kp = ease(t, 41.3, 41.85), kd = ease(t, 41.55, 42.0), ok = t >= 42.0;
    pessoa('pedro', xp, zp, { e: ok ? 'happy' : 'focus', blink: false, look: -0.8, sentado: true, ...ik(1, 350, 640), ...maoVis('pedro', -1, V3(xp, 0.66, zp + 0.12).lerp(meio, kp), true) }, L);
    pessoa('d1', x1, z1, { e: ok ? 'happy' : 'sad', blink: false, look: 0.8, sentado: true, ...ik(-1, 250, 640), ...maoVis('d1', 1, V3(x1, 0.66, z1 - 0.12).lerp(meio.clone().add(V3(0, 0, 0.04)), kd), true) }, L);
  } else if (t < 44.2) {
    // ——— 23 · "e responsabilidade": de frente — todos assentem, a mão no peito ———
    L = sala(t); lampGlow(0.9);
    aberto(t, 42.6, 44.2, [SX, 3.3, 4.6], [SX, 3.4, 5.0]);
    jesus(t, { e: 'calmo', ...SOLTO }, L, 1, 0, true);
    mesa(t, L, (k, i) => ({ e: 'focus', blink: false, look: 0, ...MESA_M, ...PEITO, aceno: aceno(t, 42.75 + i * 0.1, 0.8, 8) }));
  } else if (t < 45.55) {
    // ——— 24 · "só que Tomé não tava": à noite, Tomé anda sozinho pela rua da cidade ———
    L = ambiente(AMB.noite); noiteCidade(1); lua(CDX - 6, 0);
    const x = CDX + 2.2 - 1.1 * (t - 44.2);
    camAt([x - 0.1, 1.6, 4.4], [x - 0.1, 1.25, -0.5], 42);
    pessoa('tome', x, 0.0, { e: 'focus', blink: B(4), look: -0.6, ...SOLTO, ...passo(t, 7) }, L);
  } else if (t < 47.7) {
    // ——— 25 · "e quando contam 'a gente viu!'": na porta da casa, Pedro e João, radiantes, contam a Tomé ———
    L = ambiente(AMB.noite); noiteCidade(1); lua(HX - 6, HZ);
    camMove(t, 45.55, 47.7, [HX + 0.3, 1.7, 5.6], [HX + 0.3, 1.65, 5.2], [HX + 0.3, 1.35, -1.2], [HX + 0.3, 1.35, -1.2], 42);
    const anda = t < 46.0;
    pessoa('tome', HX - 0.45 + (anda ? -0.2 * (1 - ease(t, 45.55, 46.0)) : 0), -0.5, { e: t < 46.4 ? 'focus' : 'confuso', blink: false, look: 0.8, ...SOLTO, ...(anda ? passo(t, 7) : {}) }, L);
    pessoa('pedro', HX + 0.7, -0.25, { e: fala(t, 46.4, 47.4, 'falaFeliz', 'alegre'), blink: false, look: -0.8, ...(t >= 46.4 ? VIVA : ABRE) }, L);
    pessoa('joao', HX + 1.28, -0.6, { e: 'alegre', blink: false, look: -0.8, ...(t >= 46.6 ? { armL: 0.3, bendL: -0.3, armR: 2.2, bendR: -0.3 } : SOLTO), aceno: aceno(t, 46.7, 0.6, 6) }, L);
  } else if (t < 49.3) {
    // ——— 26 · "Tomé trava total": Tomé de perto, braços cruzados, balança a cabeça ———
    L = ambiente(AMB.noite); noiteCidade(1);
    camAt([HX - 0.45, 1.62, 2.1], [HX - 0.45, 1.42, -0.5], 40);
    pessoa('tome', HX - 0.45, -0.5, { e: 'confuso', blink: false, look: 0, cruza: true, nega: nega(t, 48.0, 49.1, 16) }, L);
  } else if (t < 52.1) {
    // ——— 27 · "'só acredito se eu encostar nas feridas'": Tomé fala para Pedro, cutucando a própria palma com o dedo; Pedro murcha ———
    L = ambiente(AMB.noite); noiteCidade(1);
    camMove(t, 49.3, 52.1, [HX + 0.15, 1.6, 3.9], [HX + 0.15, 1.6, 3.7], [HX + 0.15, 1.3, -0.5], [HX + 0.15, 1.3, -0.5], 42);
    const toca = t >= 50.2 && t < 51.3, cut = toca ? Math.max(0, Math.sin((t - 50.2) * 9)) * 14 : 0;
    pessoa('tome', HX - 0.45, -0.5, { e: fala(t, 49.31, 51.6, 'falaFocus', 'focus'), blink: false, look: 0.6,
      ...(t < 49.9 || t >= 51.5 ? { cruza: true } : { ...ik(-1, 262, 610), palmas: 'e', ...ik(1, 300 + cut * 0.3, 600 - cut), dedo: 'd' }) }, L);
    pessoa('pedro', HX + 0.75, -0.25, { e: 'sad', blink: false, look: -0.8, ...SOLTO }, L);
  } else if (t < 54.45) {
    // ——— 28 · "oito dias depois, mesma casa": a mesma casa; o céu passa devagar do dia para o fim da tarde e a janela de cima acende ———
    const k = ease(t, 52.1, 54.2);
    L = k < 0.5 ? ambiente(AMB.dia, AMB.crepusc, k * 2) : ambiente(AMB.crepusc, AMB.noite, (k - 0.5) * 1.2);
    noiteCidade(ease(t, 53.0, 54.0)); if (k > 0.5) lua(HX - 8, HZ);
    camMove(t, 52.1, 54.45, [HX + 0.6, 1.7, 9.0], [HX + 0.6, 2.4, 6.6], [HX + 0.4, 3.0, -3], [HX + 0.5, 3.4, -3], 42);
  } else if (t < 55.95) {
    // ——— 29 · "mesma porta trancada": a tranca no lugar; um discípulo confere com a mão ———
    L = sala(t); lampGlow(0.8);
    portaCam(t, 54.45, 55.95, 3.3, 3.0);
    pos('d4', SX + 1.0, PZ - 0.75); cam.updateMatrixWorld();
    pessoa('d4', SX + 1.0, PZ - 0.75, { e: 'focus', blink: false, look: -0.8, armL: 0.3, bendL: -0.3, ...maoVis('d4', 1, V3(SX + 0.5, 1.12, PZ - 0.36)) }, L);
  } else if (t < 57.7) {
    // ——— 30 · "Jesus aparece de novo": de frente — agora com Tomé à mesa; a luz suave cresce e Jesus surge na cabeceira ———
    L = sala(t); lampGlow(0.85);
    const a = aparicao(t, 56.55), viu = t >= 57.2;   // [038 reconferência] o cartão surge (≈56,8–57,5) já no plano aberto
    if (t < 56.75) {   // [038 revisão] Tomé de perto (de braços cruzados, ainda duvidando); a luz começa a crescer à direita dele, na cabeceira
      ladoE(t, 55.95, 56.75, -4.55, 24);
      const [xt, zt] = lugar('tome', t);
      glow(SX, 1.25, JZ - 0.35, 2.9, 0.55 * a.luz);
      pessoa('tome', xt, zt, { e: t >= 56.6 ? 'choque' : 'focus', blink: false, look: t >= 56.6 ? 0.9 : 0, sentado: true, ...(t >= 56.6 ? ROSTO : { cruza: true }) }, L);
    } else {
    aberto(t, 56.75, 57.7, [SX, 3.3, 4.8], [SX, 3.1, 4.2]);
    jesus(t, { e: 'calmo', ...SOLTO }, L, a.op, a.luz, true);
    mesa(t, L, (k, i, lado) => k === 'tome' ? { e: viu ? 'choque' : 'focus', blink: false, look: 0.8, ...(viu ? ROSTO : MESA_M) } : { e: viu ? 'alegre' : 'neutral', blink: false, look: -lado * 0.7, ...(viu ? ABRE : MESA_M) });
    }
  } else if (t < 58.95) {
    // ——— 31 · "e vai direto em Tomé": pelo lado esquerdo — Tomé já de pé, em choque; Jesus anda até ele ———
    L = sala(t); lampGlow(0.85); semParede(-1);
    camMove(t, 57.7, 58.95, [SX - 5.2, 1.55, -4.6], [SX - 5.0, 1.55, -4.6], [SX - 0.6, 1.2, -4.6], [SX - 0.6, 1.2, -4.6], 40);
    const anda = t < 58.5;
    jesus(t, { e: 'calmo', look: 0.7, ...SOLTO, ...(anda ? passo(t, 6) : {}) }, L);
    pessoa('tome', ...TOME_PE, { e: 'choque', blink: false, look: -0.8, ...ROSTO }, L);
    mesa(t, L, (k) => ({ e: 'alegre', blink: false, look: -0.6 }), ['d4', 'd5']);
  } else if (t < 60.95) {
    // ——— 32 · "'põe o dedo aqui'": mais perto — Jesus estende a palma a Tomé; Tomé encosta o dedo, devagar ———
    L = sala(t); lampGlow(0.85); semParede(-1);
    const zc = (JT[1] + TOME_PE[1]) / 2;
    camMove(t, 58.95, 60.95, [SX - 4.7, 1.45, zc], [SX - 4.5, 1.45, zc], [SX - 0.7, 1.15, zc], [SX - 0.7, 1.15, zc], 38);
    pos('jesus', ...JT); pos('tome', ...TOME_PE); cam.updateMatrixWorld();
    const estende = ease(t, 59.0, 59.45), palma = V3(JT[0] - 0.1, 1.08, lerp(JT[1] + 0.1, JT[1] + 0.33, estende));
    jesus(t, { e: fala(t, 59.04, 59.95, 'falaCalmo', 'calmo'), look: 0.8, armL: 0.3, bendL: -0.3, ...maoVis('jesus', 1, palma), palmas: 'd', marcas: 1 }, L);
    const toca = ease(t, 59.7, 60.2), dedo = V3(palma.x, palma.y - 0.01, palma.z + 0.06);
    pessoa('tome', ...TOME_PE, { e: t >= 59.7 ? 'choque' : 'medo', blink: false, look: -0.8, armR: 0.3, bendR: -0.3, ...maoVis('tome', -1, V3(TOME_PE[0] + 0.25, 1.08, TOME_PE[1] - 0.1).lerp(dedo, toca)), dedo: 'e' }, L);
    cards.jesus.m.renderOrder = 1; cards.tome.m.renderOrder = 2;
  } else if (t < 63.55) {
    // ——— 33 · "e Tomé desaba num 'meu Senhor e meu Deus'": de cima — Tomé de joelhos diante de Jesus, mãos postas, olhando para ele, com lágrimas de alegria ———
    L = sala(t); lampGlow(0.85); semParede(-1);
    const zc = (JT[1] + TOME_PE[1]) / 2;
    camMove(t, 60.95, 63.55, [SX - 3.3, 1.5, -6.0], [SX - 3.1, 1.5, -5.9], [SX - 0.6, 1.0, zc], [SX - 0.6, 1.0, zc], 44);   // 3/4 por trás de Jesus: os dois separados, Jesus inteiro
    jesus(t, { e: 'calmo', look: 0.8, ...SOLTO }, L);
    pessoa('tome', ...TOME_PE, { e: fala(t, 61.5, 62.95, 'falaChora', 'chora'), blink: false, look: -0.8, ajoelhado: ease(t, 60.95, 61.45), ...POSTAS, lagrima: ease(t, 61.3, 61.8) }, L);
  } else if (t < 65.55) {
    // ——— 34 · "enquanto Jesus solta": Jesus pousa a mão no ombro de Tomé, que ainda está de joelhos, em paz ———
    L = sala(t); lampGlow(0.85); semParede(-1);
    const zc = (JT[1] + TOME_PE[1]) / 2;
    camMove(t, 63.55, 65.55, [SX - 4.4, 1.45, zc], [SX - 4.2, 1.45, zc], [SX - 0.75, 1.05, zc], [SX - 0.75, 1.05, zc], 40);
    pos('jesus', ...JT); pos('tome', ...TOME_PE); cam.updateMatrixWorld();
    const ombro = doCartao('tome', 236, 455 + 210 - 6);
    jesus(t, { e: fala(t, 64.4, 65.5, 'falaCalmo', 'calmo'), look: 0.8, armL: 0.3, bendL: -0.3, ...maoVis('jesus', 1, ombro) }, L);
    pessoa('tome', ...TOME_PE, { e: 'serenoSorri', blink: false, look: -0.8, ajoelhado: true, ...POSTAS, lagrima: 1, maoAlheia: { de: [110, 400], ate: [224, 452], pele: ELENCO.jesus.pele, manga: ELENCO.jesus.manto } }, L);
    cards.jesus.m.renderOrder = 1; cards.tome.m.renderOrder = 2;
  } else if (t < 67.8) {
    // ——— 35 · "que tem uma força diferente em confiar sem ver": Jesus de frente, falando para quem assiste, a mão no peito ———
    L = sala(t); lampGlow(0.9);
    closeJ(t, 65.55, 67.8, 2.6, 2.4);
    jesus(t, { e: t >= 67.45 ? 'serenoSorri' : fala(t, 65.6, 67.4, 'falaCalmo', 'calmo'), look: 0, ...PEITO, armL: 0.6, bendL: -0.4 }, L);
  } else if (t < 72.15) {
    // ——— 36 · "no fim, fica a sensação de que a paz que ele trouxe não era clima bom": a sala inteira, calma; uma luz suave no peito de todos ———
    L = sala(t); lampGlow(0.95);
    aberto(t, 67.8, 72.15, [SX, 3.0, 3.9], [SX, 3.5, 5.4]);
    jesus(t, { e: 'calmo', look: 0.3, ...SOLTO }, L, 1, 0, true);
    pessoa('tome', ...TOME_PE, { e: 'serenoSorri', blink: false, look: -0.6, ajoelhado: true, ...POSTAS, brilhoPeito: 0.5 * ease(t, 69.6, 70.6) }, L);
    mesa(t, L, (k, i) => ({ e: i % 2 ? 'calmo' : 'serenoSorri', blink: false, look: 0, ...MESA_M, ...(i % 2 ? {} : PEITO), brilhoPeito: 0.5 * ease(t, 69.6 + i * 0.1, 70.6 + i * 0.1) }), FILAS[2].E.filter(k => k !== 'tome').concat(FILAS[2].D));
  } else {
    // ——— 37 · "era coragem nascendo no meio do medo": Pedro tira a tranca e abre a porta; a luz da manhã entra devagar ———
    L = sala(t); lampGlow(0.9);
    portaCam(t, 72.15, 75.36, 1.9, 1.6, SX + 0.1);
    const tira = ease(t, 72.45, 72.95), abre = ease(t, 73.05, 74.0), luz = ease(t, 73.1, 74.2);
    const bx = SX + 1.25 * tira, by = 1.1 + 0.25 * Math.sin(Math.PI * Math.min(1, tira * 1.2)) - 0.1 * tira;
    const encosta = ease(t, 72.95, 73.25);   // [038 revisão] depois de tirada, a trave é encostada na parede (não fica no ar)
    TRANCA.position.set(lerp(bx, SX + 1.35, encosta), lerp(by, 0.55, encosta), lerp(PZ - 0.3 - 0.25 * tira, PZ - 0.3, encosta)); TRANCA.rotation.z = 1.2 * encosta;
    PORTA.rotation.y = 1.05 * abre;
    LUZ_FORA.intensity = 2.2 * luz;
    glow(SX, 1.15, PZ - 0.2, 2.4, 0.35 * luz);
    pos('pedro', SX + 0.88, PZ - 0.85); cam.updateMatrixWorld();
    const p = t < 72.95 ? maoVis('pedro', 1, V3(bx - 0.3, by, PZ - 0.36 - 0.25 * tira)) : (t < 73.1 ? PEITO : PALMA_D);
    pessoa('pedro', SX + 0.88, PZ - 0.85, { e: t >= 73.0 ? 'alegre' : 'focus', blink: false, look: -0.6, armL: 0.3, bendL: -0.3, ...p }, mixc(L, '#fff6e4', luz * 0.5));
    pessoa('joao', SX - 0.88, PZ - 0.9, { e: t >= 73.2 ? 'alegre' : 'focus', blink: false, look: 0.6, ...SOLTO }, mixc(L, '#fff6e4', luz * 0.5));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
