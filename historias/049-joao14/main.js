// 049 · João 14 — "Eu sou o caminho, a verdade e a vida" — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (046_joao-14-caminho-verdade-vida.mp3, 74,56 s).
// Base: 032-ultima-ceia (sala de cima, mesa, ladoE/ladoD, tampo na frente). Deus só como luz (brilho quente atrás/acima). Sem pisca-pisca: toda luz muda de forma contínua.
// Lugares: o caminho e a casa de luz (x = -200), a cidade de dia (x = 240, as "obras") e a sala da ceia (x = 400). Judas já saiu (João 13:30): à mesa estão Jesus e onze.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 75.36;   // [049 revisão] até o último quadro do mp4 (áudio + respiro): a câmera do plano final anda até o fim, sem congelar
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
const FLAMAS = [[SX + 0.07, MH + 0.14, -3.0], [SX + 0.07, MH + 0.14, -1.4], [SX - 1.6, 2.2, -5.95], [SX, 2.2, -5.95]];
// [049] o lugar do sexto da fileira da direita fica vazio (Judas já tinha saído, João 13:30): só a almofada e o prato

// ——— O CAMINHO E A CASA DE LUZ (x = -200): campo dourado, caminho de pedras que acendem, casa grande com muitas janelas ———
// Deus só como luz: o brilho quente atrás e acima da casa; ninguém desenhado lá dentro.
const PX = -200, HX2 = PX + 4, HZ2 = -18;
const CEU_JAN = [], PEDRAS = [], FLORES = [];
let PORTA;
const parL = toon('#fff4dc', { emissive: new THREE.Color('#ffe2a8'), emissiveIntensity: 0.35 });
const ouro = toon('#e8b84a', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.2 });
{
  add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: chaoTx('#c4d68a', 44) })), PX, 0.0, -20, 0);
  for (let i = 0; i < 10; i++) { const m = add(scene, new THREE.Mesh(esfera(1, 24, 14), toon(['#a8c878', '#b8d088', '#98b870'][i % 3])), PX - 46 + i * 10 + rnd(i) * 4, 0, -52 - rnd(i * 3) * 12, 0); m.scale.set(10 + rnd(i * 5) * 6, 4 + rnd(i * 7) * 3, 6); }
  // nuvens baixas atrás e dos lados da casa
  for (let i = 0; i < 9; i++) { if (i === 4) continue; const g = new THREE.Group(); scene.add(g); const s = 2.0 + rnd(i * 11) * 1.2;
    for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0).scale.set(1.3, .7, .8);
    g.position.set(HX2 - 16 + i * 4, 0.5 + rnd(i) * 0.6, HZ2 - 4.5 - rnd(i * 2) * 3); }
  // a casa: bloco central alto (4 andares), duas alas, telhados dourados
  add(scene, new THREE.Mesh(box(6, 10, 4), parL), HX2, 5, HZ2, 0.06);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.8, 4), ouro), HX2, 11.4, HZ2, 0.05).rotation.y = Math.PI / 4;
  for (const sd of [-1, 1]) {
    add(scene, new THREE.Mesh(box(3, 6.5, 3.4), parL), HX2 + sd * 4.5, 3.25, HZ2 + 0.2, 0.06);
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.8, 4), ouro), HX2 + sd * 4.5, 7.4, HZ2 + 0.2, 0.05).rotation.y = Math.PI / 4;
  }
  for (const y of [2.6, 4.7, 6.9, 9.0]) add(scene, new THREE.Mesh(box(6.2, 0.16, 4.2), ouro), HX2, y, HZ2, 0.02);
  const jan = (x, y, z, w = 0.8, h = 1.1) => { add(scene, new THREE.Mesh(box(w + 0.2, h + 0.2, 0.08), ouro), x, y, z, 0.015); CEU_JAN.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#ffe08a', fog: false })), x, y, z + 0.05, 0)); };
  for (const y of [3.6, 5.8, 8.0]) for (const dx of [-1.8, 0, 1.8]) jan(HX2 + dx, y, HZ2 + 2.0);
  for (const dx of [-1.8, 1.8]) jan(HX2 + dx, 1.4, HZ2 + 2.0);
  for (const sd of [-1, 1]) for (const y of [1.6, 4.0]) for (const dx of [-0.7, 0.7]) jan(HX2 + sd * 4.5 + dx, y, HZ2 + 1.9, 0.7, 1.0);
  add(scene, new THREE.Mesh(box(1.6, 2.4, 0.08), ouro), HX2, 1.2, HZ2 + 2.0, 0.015);
  PORTA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.15), new THREE.MeshBasicMaterial({ color: '#fff0b8', fog: false })), HX2, 1.08, HZ2 + 2.06, 0);
}
CEU_JAN.forEach((m, i) => m.userData.o = rnd(i * 5.7 + 1));   // ordem em que as janelas acendem em "muitas moradas"
// o caminho: vem da esquerda (trecho reto em z = 2,2, onde se anda de lado), dobra e vai reto até a porta
const CURVA = new THREE.CatmullRomCurve3([[-16, 2.2], [-6, 2.2], [-1.8, 2.1], [-0.2, 0.6], [0.25, -3], [-0.1, -9], [0, -15.6]].map(([x, z]) => V3(HX2 + x, 0.03, z)), false, 'centripetal');
const CL = CURVA.getLength();
{
  const N = 200, P3 = [], idx = [];
  for (let i = 0; i <= N; i++) { const u = i / N, P = CURVA.getPointAt(u), T = CURVA.getTangentAt(u), l = Math.hypot(T.x, T.z) || 1, nx = -T.z / l, nz = T.x / l;
    for (const sd of [-1, 1]) P3.push(P.x + sd * 0.8 * nx, 0.035, P.z + sd * 0.8 * nz); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.setIndex(idx); g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, toon('#ecdcae', { side: THREE.DoubleSide })));
  for (let s = 0.3; s < CL - 0.2; s += 0.62) { const P = CURVA.getPointAt(s / CL), mat = toon('#fff0c8', { emissive: new THREE.Color('#ffc860'), emissiveIntensity: 0.9 });
    const m = add(scene, new THREE.Mesh(cil(0.3, 0.32, 0.06, 14), mat), P.x, 0.05, P.z, 0.02); m.scale.set(1.2, 1, 0.9); m.rotation.y = rnd(s * 7) * 3; PEDRAS.push({ m, s }); }
}
function sDe(x, z) { let best = 0, bd = 1e9; for (let i = 0; i <= 600; i++) { const P = CURVA.getPointAt(i / 600), d = (P.x - x) ** 2 + (P.z - z) ** 2; if (d < bd) { bd = d; best = i / 600 * CL; } } return best; }
// onde Jesus fica de pé em "eu sou o caminho" (na dobra: atrás dele o caminho vai reto até a casa)
const JC = { x: HX2 - 0.35, z: 0.85 }; const SJC = sDe(JC.x, JC.z);
{
  const cores = ['#ff8ab0', '#ffffff', '#ffd84a', '#9ac8ff', '#ff9a5a'];
  for (let s = SJC + 0.5, i = 0; s < SJC + 16; s += 0.7, i++) {
    const u = s / CL, P = CURVA.getPointAt(u), T = CURVA.getTangentAt(u), l = Math.hypot(T.x, T.z) || 1, sd = i % 2 ? 1 : -1, nx = -T.z / l * sd, nz = T.x / l * sd;
    const g = new THREE.Group(); g.position.set(P.x + nx * (1.05 + rnd(i) * 0.25), 0, P.z + nz * (1.05 + rnd(i) * 0.25)); scene.add(g);
    add(g, new THREE.Mesh(cil(0.025, 0.03, 0.42, 6), toon('#4f8a3a')), 0, 0.21, 0, 0);
    add(g, new THREE.Mesh(esfera(0.09, 10, 8), toon('#6aa84a')), 0.08, 0.14, 0, 0.01).scale.set(1, 0.4, 0.6);
    const c = cores[i % 5]; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; add(g, new THREE.Mesh(esfera(0.085, 10, 8), toon(c)), Math.cos(a) * 0.1, 0.46 + Math.sin(a) * 0.1, 0, 0.012).scale.set(1, 1, 0.5); }
    add(g, new THREE.Mesh(esfera(0.06, 10, 8), toon('#f2b23a')), 0, 0.46, 0.035, 0.012);
    FLORES.push({ g, s, i });
  }
}
function caminhoLuz(f) { for (const p of PEDRAS) { const k = clamp(f(p.s)); p.m.material.emissiveIntensity = lerp(0.0, 0.95, k); p.m.material.color.set(mixc('#a89878', '#fff2cc', k)); } }
function janelasCeu(f) { CEU_JAN.forEach((m, i) => m.material.color.set(mixc('#6a5040', '#ffe08a', clamp(f(m.userData.o, i))))); }
function flores(f) { for (const F of FLORES) { const k = clamp(f(F.s, F.i)); F.g.visible = k > 0.01; F.g.scale.setScalar(1.35 * Math.max(0.01, sm(k))); } }

// ——— chão e esteiras na cidade, para as "obras" ———
const CX1 = CDX, CX2 = CDX + 7;
for (const x of [CX1, CX2]) add(scene, new THREE.Mesh(box(1.1, 0.04, 0.7), toon('#a8584a')), x + 0.5, 0.03, 0.15, 0);

const GLOWS = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  tome: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  filipe: { pele: '#d0a07a', manto: '#d0883a', faixa: '#6a4a22', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  tiago: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  d3: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  d4: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d5: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  d6: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d7: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
  homem: { pele: '#c99a72', manto: '#b0905a', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  homem2: { pele: '#b98a62', manto: '#7a6a5a', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', barba: '#8a8680' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto' },
  povo7: { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo8: { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
};
const HD = { jesus: 2.5, tome: 2.0, pedro: 2.0, filipe: 2.0, joao: 1.8, tiago: 1.5, homem: 1.6, homem2: 1.6 };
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
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, gesto: p.dedo ? (p.dedo === 'e' ? 'e' : 'd') : p.palmas || null };
  // [049] onde a mão do gesto está no desenho (cinemática do braço: dois segmentos de 120 a partir do ombro)
  const fk = side => { const a1 = side < 0 ? -(p.armL ?? 0.2) : (p.armR ?? 0.2), a2 = a1 + (side < 0 ? -(p.bendL ?? 0.12) : (p.bendR ?? 0.12)); return [OMBRO[side] + 120 * (Math.sin(a1) + Math.sin(a2)), 455 + 120 * (Math.cos(a1) + Math.cos(a2))]; };
  const gs = _pose[k].gesto; _pose[k].maos = gs ? (gs === true ? [fk(-1), fk(1)] : gs === 'e' ? [fk(-1)] : [fk(1)]) : [];
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const corre = (t, ph = 0, dir = 1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.9 + 0.8 * s, bendL: -1.1, armR: 0.9 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo dobrando para fora, mas nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };       // mãos pousadas na frente (à mesa)
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 372, 500) };   // [049 revisão 2] a mão de lado no peito, ao lado da barba (sem palma de frente: não vira 'oi' nem 'mão no queixo')   // [049 revisão] sentado: a mão aberta no peito, acima do tampo e fora da barba        // mão direita no peito ("eu sou", "mim")
const PEITO_D = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };   // de pé: a mão direita no peito, a esquerda solta
const PEITO2 = { ...ik(-1, 278, 510), ...ik(1, 322, 505) };       // as duas mãos no peito (aflição)
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };   // a mão direita aberta para quem está à direita na tela
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };
const PALMA_Dp = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };   // versões de pé
const PALMA_Ep = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };   // sentado: as duas mãos abertas acima do tampo
const PALMAS_CIMA = { ...ik(-1, 236, 590), ...ik(1, 364, 590), palmas: true };   // olhar as próprias mãos abertas
const NAO_E = { ...ik(1, 350, 640), ...ik(-1, 230, 520), palmas: 'e' };   // [049 revisão] a palma do lado de fora (em ladoE, Jesus está à direita na tela)
const NAO = { ...ik(-1, 250, 640), ...ik(1, 370, 520), palmas: 'd' };          // "não, para": a palma à frente do peito, nunca acima do ombro
const APONTA_CIMA = { ...ik(1, 350, 640), ...ik(-1, 90, 280) };   // [049 revisão] dedo esquerdo para o alto (p.dedo = 'e'), chegando por uma pose lateral baixa          // "confiem em Deus": o braço esquerdo apontando para o alto, longe da cabeça
const MOSTRA_CASA = { ...ik(1, 322, 505), ...ik(-1, 40, 330), palmas: 'e' };   // a mão aberta para baixo e para o lado, mostrando o caminho (longe da cabeça: não vira aceno)   // de pé, a mão no peito e a outra aberta para a casa lá atrás, no alto
const CALMA = k => ({ ...ik(-1, 226, 586 + 46 * k), ...ik(1, 374, 586 + 46 * k) });   // "não deixa pirar": as duas mãos baixando devagar, palmas para baixo
const ACENO_PEITO = (t) => ({ armL: 0.3, bendL: -0.3, ...ik(1, 470 + Math.sin(t * 9) * 14, 480), palmas: 'd' });
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaCalmo↔calmo, falaFeliz↔alegre, falaFirme↔firme, falaConfuso↔confuso, falaMedo↔medo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);
// mão até onde o ponto do mundo APARECE para a câmera, no plano do cartão; sd = quanto está sentado (o corpo desce 150·sd)
function maoVis(k, side, Wp, sd = 0, aj = 0) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P);
  return ik(side, u, v - 150 * sd - 210 * aj);
}

// ——— os lugares à mesa: Tomé ao lado de Jesus à esquerda; Filipe ao lado de Jesus à direita ———
const ESQ = ['tome', 'pedro', 'joao', 'd2', 'd3', 'd4'], DIR = ['filipe', 'tiago', 'd5', 'd6', 'd7'], ZS = [-4.3, -3.68, -3.06, -2.44, -1.82, -1.2];
ESQ.forEach((k, i) => SEAT[k] = [-0.8, ZS[i]]); DIR.forEach((k, i) => SEAT[k] = [0.8, ZS[i]]);
const TODOS = ['jesus', ...ESQ, ...DIR];
const OLHA = { tome: 0.6, pedro: 0.5, joao: 0.4, d2: 0.3, d3: 0.3, d4: 0.2, filipe: -0.6, tiago: -0.5, d5: -0.4, d6: -0.3, d7: -0.3 };
function mesa(t, L, f = () => ({}), so = null) {
  [...ESQ, ...DIR].forEach((k, i) => {
    if (so && !so.includes(k)) return;
    const [dx, z] = SEAT[k];
    pessoa(k, SX + dx, z, { e: 'focus', blink: B(t, i + 20), look: OLHA[k], sentado: true, ...MESA_M, ...f(k, i) }, L, _aberto && (k === 'd4' || k === 'd7') ? -0.12 : 0);
  });
}
const J = () => SEAT.jesus[1];
const zS = k => SEAT[k][1], xS = k => SX + SEAT[k][0];

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const lua = (x, z) => { LUA.visible = true; LUA.position.set(x, 26, z - 130); };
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
// [049] mira alta: o quadro corta logo abaixo do tampo (a mesa ocupa ≤15% da parte de baixo; lição 027) — ly = 0,25 + 5,4·tan(fov/2)
// [049] os nichos das paredes de lado somem junto com a parede (senão ficam soltos na frente da lente)
const NICHO_D = [], NICHO_E = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && o.position.y > 1.8 && o.position.y < 2.3 && Math.abs(o.position.z + 2.7) < 2.2) { if (Math.abs(o.position.x - (SX + 3.17)) < 0.12) NICHO_D.push(o); if (Math.abs(o.position.x - (SX - 3.17)) < 0.12) NICHO_E.push(o); } });
const lyLado = fov => 1.05;
// plano a dois Jesus + vizinho (Tomé ou Filipe): fov 33 e o centro 0,30 m para o lado do vizinho — Jesus (mais perto da lente) e o vizinho cabem inteiros
const ZDOIS = () => J() + 0.30;   // [049 revisão] mira e câmera na altura dos rostos (menos parede)
// dz: deslocamento da câmera em z (negativo = para a cabeceira), quando quem fala não é Jesus — Jesus sai da frente do gesto
function ladoE(t, a, b, zc, fov = 30, dz = 0) { PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); const ly = lyLado(fov); camMove(t, a, b, [SX + 4.7, ly, zc + dz], [SX + 4.55, ly, zc + dz], [SX - 0.8, ly, zc], [SX - 0.8, ly, zc], fov); }
// ladoD: a fileira da direita (Judas…) vista da esquerda — na tela, z menor fica à ESQUERDA (Jesus à esquerda)
function ladoD(t, a, b, zc, fov = 30, dz = 0) { PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false); const ly = lyLado(fov); camMove(t, a, b, [SX - 4.7, ly, zc + dz], [SX - 4.55, ly, zc + dz], [SX + 0.8, ly, zc], [SX + 0.8, ly, zc], fov); }
// plano aberto da mesa: alto, longe, fov fechado (ninguém cortado nas bordas)
// [049] plano aberto da mesa visto do alto (lição 044: todos à mesa aparecem): com a câmera a ~6,5 m de altura cada cabeça fica ACIMA
// do cartão de quem está mais perto (h > 1,5 + 0,565·d); o teto some só nesses planos (a câmera olha para baixo, nunca vê o céu)
const TETO = []; scene.traverse(o => { if (o.isMesh && o.position.y > 4.2 && o.position.y < 4.7 && Math.abs(o.position.x - SX) < 4) TETO.push(o); });
const ABERTO0 = [SX, 6.6, 2.6];   // [049 revisão] a 4,6 m/fov 38 as fileiras se tapavam e as pontas cortavam (AUDIT): fica a 6,6 m
// as lamparinas do tampo somem nos planos abertos (de cima, a chama virava mancha no meio da mesa)
const LAMP_MESA = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && Math.abs(o.position.x - SX - 0.035) < 0.06 && (Math.abs(o.position.z + 3.0) < 0.01 || Math.abs(o.position.z + 1.4) < 0.01) && o.position.y < MH + 0.2) LAMP_MESA.push(o); });
let _aberto = false;
function aberto(t, a, b, p0 = ABERTO0, p1 = [SX, 6.45, 2.3]) { _aberto = true; TETO.forEach(o => o.visible = false); LAMP_MESA.forEach(o => o.visible = false); camMove(t, a, b, p0, p1, [SX, 0.55, -2.7], [SX, 0.55, -2.7], 42); }
// close de Jesus: mira alta, e a mesa da frente limpa (sem pães e copos maiores que os dele)
const MESA_OBJS = [];
scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.42 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.45 && o.position.z < 0) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }

// [049 revisão] a luz no peito é um brilho 3D separado, um pouco à frente do cartão (o brilho desenhado no cartão deixava a figura translúcida)
function luzPeito(k, o) { const m = cards[k].m; if (!m.visible || o <= 0.001) return; const P = m.position, sd = (_pose[k] || {}).sd || 0, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize();
  glow(P.x + d.x * 0.12, P.y + 1.05 - 0.3 * sd, P.z + d.z * 0.12, 0.45, o); }
// [049 revisão] ajudar a levantar: o homem AJOELHADO na esteira (de frente, sentado parecia em pé); ~0,4 s parado no chão, depois as mãos se encontram e ele sobe
function levanta(t, quem, hom, CX, t0, L) {
  const pega = ease(t, t0 + 0.4, t0 + 0.7), sobe = ease(t, t0 + 0.75, t0 + 1.45), aj = 1 - sobe;
  const xq = CX - 0.28, xh = CX + 0.31;
  poe(quem, xq, 0.1); poe(hom, xh, 0.15);
  const P = V3((xq + xh) / 2, lerp(0.68, 1.06, sobe), 0.2);
  pessoa(quem, xq, 0.1, { e: 'alegre', blink: false, look: 0.8, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoVis(quem, 1, P) }, pega) }, L);
  pessoa(hom, xh, 0.15, { e: sobe > 0.5 ? 'alegre' : pega > 0.3 ? 'surprised' : 'sad', blink: false, look: -0.8, ajoelhado: aj, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...maoVis(hom, -1, P, 0, aj) }, pega) }, L);
}
const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#ffd8a8', ki: 1.3, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  ceu: { top: '#6a90e0', hor: '#ffe4b4', hs: '#fff6e6', hg: '#a89a70', hi: 2.0, kc: '#fff0d0', ki: 1.8, luz: '#fffaf0', fog: '#ffe8c8', nuv: '#ffffff' },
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
let _lamp = 0; const lampGlow = (k = 1) => { _lamp = k; };   // [049] desenhado no fim do quadro, depois de a câmera esconder (ou não) as paredes
const lampGlowAgora = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!((MESA_LIMPA || _aberto) && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };   // [049] sem brilho solto onde a parede sumiu
// [049] closes de Jesus com fov 38: a meia-largura (dist×tan(19°)×0,5625) fica ≥ 0,46 m até o último quadro (lição 030)
function closeJ(t, a, b, d0 = -2.3, d1 = -2.45, fov = 38) { limpaMesa(true); camMove(t, a, b, [SX, 1.55, d0], [SX, 1.55, d1], [SX, 1.2, J()], [SX, 1.2, J()], fov); }   // [049 revisão] mira em y 1,2: o tampo fica em ≤15% de baixo
// 3/4: um pouco para a esquerda da mesa (ângulo claramente diferente do close de frente)
function tresQ(t, a, b) { limpaMesa(true); camMove(t, a, b, [SX - 0.55, 1.5, -2.0], [SX - 0.5, 1.48, -2.15], [SX, 1.1, J()], [SX, 1.12, J()], 40); }
// luz quente atrás da cabeça de Jesus (Deus só como luz; nunca um véu sobre o rosto)
const luzAtras = (o, s = 2.6, dy = 0) => glow(SX, 1.55 + dy, J() - 0.5, s, o);

// ——— conferência (auto-revisão, copiada de 047-diaconos): pessoas nomeadas no plano (_foco) ———
let _cena = '', _foco = [], _alt = 0, _ora = false;   // _alt: altura mínima na tela das pessoas do _foco; _ora: plano de oração (olhos fechados permitidos)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep'];
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, fechados: Object.entries(cards).filter(([k, c]) => c.m.visible && FECHA.includes((_pose[k] || {}).e)).map(([k]) => k) };
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd) * s + (ELENCO[k].turbanteAlto ? 0.1 : 0), rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    // [049 revisão] a mão do gesto (palma ou dedo) não pode ficar atrás de um cartão mais perto da câmera
    let maoBloq = null;
    for (const [u, vv] of (po.maos || [])) {
      const r = (u - 300) * 0.002 * s, Hm = V3(P.x + r * ax, P.y + (1000 - vv - 150 * po.sd - 210 * po.aj) * 0.002 * s, P.z + r * az), Hp = proj(Hm.x, Hm.y, Hm.z), dH = cam.position.distanceTo(Hm);
      for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dH - 0.15) continue;
        const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
        const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], rr = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
        const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd) * os, oQ.z)[1];
        if (Hp[0] > Math.min(l, rr) && Hp[0] < Math.max(l, rr) && Hp[1] > yb && Hp[1] < yt) maoBloq = o; } }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, maoBloq, dist: dF });
  }
  // [049 revisão] quem está com o passo ligado: posição no mundo (a conferência acusa "andar no lugar", |v| < 0,5 m/s)
  res.anda = vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x, c.m.position.z]);
  return res;
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; noiteCidade(0); salaLuz(0);
  janelaSala(false); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false); TETO.forEach(o => o.visible = true); LAMP_MESA.forEach(o => o.visible = true); _aberto = false; NICHO_D.forEach(o => o.visible = true); NICHO_E.forEach(o => o.visible = true);
  caminhoLuz(() => 1); janelasCeu(() => 1); flores(() => 0); PORTA.material.color.set('#fff0b8');
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _lamp = 0;
  let L;
  const triste = (k = 1) => { L = ambiente(AMB.salaTriste); salaLuz(0.85); lampGlow(0.8); };
  const quente = (k = 1) => { L = ambiente(AMB.salaTriste, AMB.sala, k); salaLuz(0.85 + 0.15 * k); lampGlow(0.85); };

  if (t < 1.9) {
    // ——— 01 · "tipo assim, naquela noite": a casa de dois andares à noite, a janela de cima acesa; a câmera chega perto ———
    _cena = '01 casa noite';
    L = ambiente(AMB.noite); lua(HX - 6, HZ); noiteCidade(1);
    camMove(t, 0, 1.9, [HX + 0.6, 1.7, 9.0], [HX + 0.6, 1.95, 7.4], [HX + 0.4, 3.0, -3], [HX + 0.4, 3.25, -3], 42);
  } else if (t < 5.0) {
    // ——— 02 · "na mesa, dava pra sentir o clima pesado": os doze à mesa (Jesus na cabeceira); em "pesado" a luz esfria e os rostos fecham ———
    _cena = '02 mesa pesada'; _foco = TODOS;
    const pesa = ease(t, 3.7, 4.5);
    L = ambiente(AMB.sala, AMB.salaTriste, pesa); salaLuz(1 - 0.15 * pesa); lampGlow(0.85);
    aberto(t, 1.9, 5.0);
    const serio = t >= 4.04;   // cada um fecha o rosto em 4,04 + i·0,07
    pessoa('jesus', SX, J(), { e: serio ? 'sad' : 'calmo', blink: B(t, 1), look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => t >= 4.04 + i * 0.07 ? { e: ['sad', 'focus', 'medo'][i % 3], blink: false, look: OLHA[k] * 0.6 } : { e: 'focus', look: -OLHA[k] * 0.5 });
  } else if (t < 6.6) {
    // ——— 03 · "geral inquieto": de lado, Pedro e João se olham, aflitos, as mãos mexendo na mesa ———
    _cena = '03 inquieto'; _foco = ['pedro', 'joao']; _alt = 0.25;
    triste();
    ladoE(t, 5.0, 6.6, (zS('pedro') + zS('joao')) / 2, 30);
    const lk = Math.sin((t - 5.0) * 4.2);
    pessoa('pedro', xS('pedro'), zS('pedro'), { e: 'medo', blink: false, look: lk > 0 ? -0.9 : 0.6, sentado: true, ...ik(-1, 250, 640), ...ik(1, 350 + 20 * Math.sin(t * 6), 620) }, L);
    pessoa('joao', xS('joao'), zS('joao'), { e: 'confuso', blink: false, look: lk > 0 ? 0.9 : -0.5, sentado: true, ...PEITO2 }, L);
  } else if (t < 8.1) {
    // ——— 04 · "cheio de pergunta engasgada": do outro lado, Filipe ergue o dedo para perguntar, abre a boca… e desiste; Tiago, com medo ———
    _cena = '04 engasgada'; _foco = ['filipe', 'tiago']; _alt = 0.25;
    triste();
    ladoD(t, 6.6, 8.1, (zS('filipe') + zS('tiago')) / 2, 30);
    const sobe = ease(t, 6.7, 7.05) * (1 - ease(t, 7.45, 7.85));
    pessoa('filipe', xS('filipe'), zS('filipe'), { e: t > 6.96 && t < 7.4 ? fala(t, 6.96, 7.4, 'falaConfuso', 'confuso') : 'confuso', blink: false, look: -0.8, sentado: true, ...misturaPose(MESA_M, { ...ik(-1, 250, 640), ...ik(1, 420, 470) }, sobe), dedo: sobe > 0.6 }, L);
    pessoa('tiago', xS('tiago'), zS('tiago'), { e: 'medo', blink: false, look: -0.9, sentado: true, ...PEITO2 }, L);
  } else if (t < 10.5) {
    // ——— 05 · "e Jesus olha e solta: 'não deixa o coração de vocês pirar'": Jesus olha um por um; as duas mãos baixam devagar, acalmando ———
    _cena = '05 jesus olha'; _foco = ['jesus'];
    L = ambiente(AMB.salaTriste, AMB.sala, ease(t, 9.9, 10.5) * 0.3); salaLuz(0.9); lampGlow(0.8);
    closeJ(t, 8.1, 10.5);
    const olhar = lerp(-0.35, 0.35, ease(t, 8.7, 9.5));
    pessoa('jesus', SX, J(), { e: fala(t, 9.92, 10.5, 'falaCalmo', 'calmo'), blink: false, look: t < 9.6 ? olhar : lerp(0.35, 0, ease(t, 9.6, 9.95)), sentado: true, ...misturaPose(MESA_M, CALMA(ease(t, 10.0, 11.2)), ease(t, 9.75, 10.1)) }, L);
  } else if (t < 12.1) {
    // ——— 06 · "o coração de vocês pirar": Tomé, com as duas mãos no peito, aflito; Jesus estende a mão aberta para ele e ele se acalma ———
    _cena = '06 coracao'; _foco = ['jesus', 'tome']; _alt = 0.25;
    quente(0.35);
    ladoE(t, 10.5, 12.1, ZDOIS(), 33);
    const acalma = ease(t, 11.55, 12.05);
    pessoa('jesus', SX, J(), { e: fala(t, 10.5, 11.9, 'falaCalmo', 'calmo'), blink: false, look: -0.8, sentado: true, ...misturaPose(MESA_M, PALMA_E, ease(t, 10.55, 10.9)) }, L);
    pessoa('tome', xS('tome'), zS('tome'), { e: t < 11.7 ? 'medo' : 'calmo', blink: false, look: 0.8, sentado: true, ...misturaPose(PEITO2, MESA_M, acalma) }, L);
  } else if (t < 15.8) {
    // ——— 07 · "confiem em Deus e confiem em mim": em 3/4 — o braço passa por uma pose lateral baixa e o dedo aponta para o alto, com o olhar para cima (luz quente acima, longe da lamparina); em "mim", a mão no peito ———
    _cena = '07 confiem'; _foco = ['jesus'];
    quente(0.5);
    tresQ(t, 12.1, 15.8);
    const LAT = { ...ik(1, 350, 640), ...ik(-1, 100, 600) };
    const sobe1 = ease(t, 12.1, 12.3), sobe2 = ease(t, 12.3, 12.55), desce1 = ease(t, 13.45, 13.65), desce2 = ease(t, 13.65, 13.95), casa = ease(t, 15.0, 15.4);
    glow(SX - 0.3, 2.3, J() - 0.4, 1.6, 0.6 * ease(t, 12.6, 13.1) * (1 - 0.6 * ease(t, 13.6, 14.6)));   // luz acima, separada da lamparina, crescendo em "Deus" (12,9)
    let pose = t < 12.3 ? misturaPose(MESA_M, LAT, sobe1) : misturaPose(LAT, APONTA_CIMA, sobe2);
    if (t >= 13.45) pose = t < 13.65 ? misturaPose(APONTA_CIMA, LAT, desce1) : misturaPose(LAT, PEITO, desce2);
    if (t >= 15.0) pose = misturaPose(PEITO, PALMA_E, casa);
    const aponta = t >= 12.4 && t < 13.55;
    pessoa('jesus', SX, J(), { e: fala(t, 12.16, 15.75, 'falaCalmo', 'calmo'), blink: false, look: 0.1, cima: aponta ? 1 : 0, sentado: true, ...pose, ...(aponta ? { dedo: 'e' } : {}) }, L);
  } else if (t < 18.2) {
    // ——— 08 · "na casa do Pai tem 'muitas moradas'": a casa grande de luz; em "muitas moradas" as janelas vão acendendo, uma a uma ———
    _cena = '08 moradas';
    L = ambiente(AMB.ceu);
    camMove(t, 15.8, 18.2, [HX2, 2.6, HZ2 + 33], [HX2, 3.0, HZ2 + 27], [HX2, 5.6, HZ2], [HX2, 5.8, HZ2], 42);
    janelasCeu((o) => ease(t, 16.84 + o * 1.0, 16.84 + o * 1.0 + 0.3));
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.35 + 0.2 * ease(t, 16.8, 18.0));
    glow(HX2, 1.3, HZ2 + 2.3, 2.6, 0.5);
  } else if (t < 20.2) {
    // ——— 09 · "que ele ia na frente preparar um lugar": Jesus anda pelo caminho para a casa; as pedras à frente acendem; em "preparar" a luz corre até a porta, que acende em 19,4–19,9 ———
    _cena = '09 na frente'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.ceu);
    camAt([HX2 - 2.2, 2.0, 9.5], [HX2 - 1.2, 2.2, -10], 42);
    const s0 = sDe(HX2 - 2.75, 2.2), sJ = s0 + 1.9 * clamp((t - 18.2) / 2.0), P = CURVA.getPointAt(sJ / CL);
    const sF = CL - s0;
    caminhoLuz(s => Math.max(clamp((sJ + 1.2 - s) / 0.8), ease(t, 19.12 + (s - sJ) / sF * 0.2, 19.22 + (s - sJ) / sF * 0.2)));
    const porta = ease(t, 19.4, 19.9);
    PORTA.material.color.set(mixc('#c8a878', '#fff0b8', porta));
    glow(HX2, 1.3, HZ2 + 2.3, 2.8, 0.6 * porta);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.45);
    pessoa('jesus', P.x, P.z + 0.25, { e: 'alegre', blink: B(t, 2), look: 0.5, ...SOLTO, ...passo(t, 6.5) }, L);
  } else if (t < 21.5) {
    // ——— 10 · "e depois ainda voltaria": Jesus volta pelo caminho, vindo para a câmera, de braços abertos ———
    _cena = '10 voltaria'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.ceu);
    camAt([HX2 + 0.5, 1.55, 6.6], [HX2 + 0.2, 1.9, -6], 40);
    const k = clamp((t - 20.2) / 1.3), z = lerp(-2.4, -0.7, k), P = CURVA.getPointAt(sDe(HX2, z) / CL);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.45);
    pessoa('jesus', P.x, z, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, ABRE, ease(t, 20.3, 20.8)), ...passo(t, 6.5) }, L);
  } else if (t < 22.9) {
    // ——— 11 · "pra levar todo mundo junto": Jesus na frente, estendendo a mão para trás; os discípulos em duas fileiras, todos andando pelo caminho (~1,8 m/s) ———
    // [049 revisão 2] câmera FIXA, alta (y 2,2, mira em 1,0) atrás do grupo: todos vão juntos pelo caminho, para a casa (2,1 m em 1,4 s).
    // Jesus vai na frente, à direita, olhando para trás e estendendo a mão; a câmera alta faz as cabeças da fileira de trás aparecerem acima da da frente.
    _cena = '11 todos juntos'; _foco = ['jesus', 'pedro', 'filipe']; _alt = 0.25;   // (ninguém é nomeado na frase; Tomé e os outros vão nas fileiras de trás) _alt = 0.25;
    L = ambiente(AMB.ceu);
    const k = clamp((t - 21.5) / 1.4), Z = lerp(0.6, -1.5, k), XC = HX2 + 0.2;
    camAt([XC, 2.2, 7.6], [XC, 1.0, -2], 34);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.45);
    // de trás para a frente da lente (os mais longe primeiro)
    // Jesus na frente, no centro, visto pelo vão do meio de cada fileira (os rostos não ficam atrás de nenhum cartão)
    const G = [['jesus', 0.0, -1.6], ['joao', -0.95, -0.9], ['d2', 0.95, -0.9], ['tome', -0.75, -0.2], ['d5', 0.75, -0.2], ['pedro', -0.55, 0.45], ['filipe', 0.55, 0.45]];
    G.forEach(([k2, dx, dz], i) => pessoa(k2, XC + dx, Z + dz, { e: 'alegre', blink: B(t, i + 3), look: k2 === 'jesus' ? -0.7 : 0.3, ...(k2 === 'jesus' ? { armR: 0.3, bendR: -0.3, ...ik(-1, 200, 520), palmas: 'e' } : SOLTO), ...passo(t, 7.5, i * 0.9) }, L));   // Jesus, olhando para trás, chama com a palma aberta (no vão do meio: a mão fica à vista)
  } else if (t < 25.6) {
    // ——— 12 · "ninguém vai ficar pra trás": João ficou para trás, triste; Jesus para, olha para trás e estende a mão; João corre e segura a mão dele ———
    _cena = '12 ninguem'; _foco = ['jesus', 'joao']; _alt = 0.25;
    L = ambiente(AMB.ceu);
    const xJ = HX2 - 3.6, cxc = xJ - 0.8;
    camAt([cxc, 1.5, 2.3 + 7.0], [cxc, 1.85, -6], 40);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.45);
    const anda = 1 - ease(t, 22.9, 23.5);
    poe('jesus', xJ, 2.35); poe('joao', xJ - 1.8, 2.2);
    const corre0 = 23.95, chega = 24.75, kc = ease(t, corre0, chega);
    const xJo = lerp(xJ - 1.7, xJ - 0.68, kc);
    poe('joao', xJo, 2.2);
    const P = V3(xJ - 0.34, 1.0, 2.35);
    const pegou = t >= chega;
    const estende = ease(t, 23.72, 24.1);
    const mJ = pegou ? maoVis('jesus', -1, P) : misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, 110, 560), palmas: 'e' }, estende);
    pessoa('jesus', xJ, 2.35, { e: 'alegre', blink: false, look: t < 23.6 ? 0.4 : -0.9, ...SOLTO, ...mJ }, L);
    const correndo = t >= corre0 && t < chega;
    const mJo = pegou ? { armL: 0.3, bendL: -0.3, ...maoVis('joao', 1, P) } : correndo ? corre(t, 0, 1) : { ...SOLTO };
    pessoa('joao', xJo, 2.2, { e: t < 23.85 ? 'sad' : 'alegre', blink: false, look: 0.8, ...mJo, ...(correndo ? {} : {}) }, L);
  } else if (t < 29.16) {
    // ——— 13 · "só que ele fecha: 'vocês conhecem o caminho pra onde eu vou'": de volta à mesa — Jesus fala sereno e abre a mão para o lado ———
    _cena = '13 conhecem caminho'; _foco = ['jesus'];
    quente(0.6);
    closeJ(t, 25.6, 29.16, -2.25, -2.4);
    pessoa('jesus', SX, J(), { e: fala(t, 25.9, 28.95, 'falaCalmo', 'calmo'), blink: false, look: t < 27.8 ? 0 : 0.3, sentado: true, ...misturaPose(MESA_M, PALMA_D, ease(t, 27.7, 28.1)) }, L);
  } else if (t < 31.9) {
    // ——— 14 · "e Tomé já corta: 'não, para…'": de lado — Tomé se inclina e levanta a palma à frente do peito, confuso; Jesus escuta ———
    _cena = '14 tome corta'; _foco = ['tome', 'jesus']; _alt = 0.25;
    quente(0.4);
    ladoE(t, 29.16, 31.9, ZDOIS(), 33);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.8, sentado: true, ...MESA_M }, L);
    pessoa('tome', xS('tome'), zS('tome'), { e: fala(t, 30.27, 31.85, 'falaConfuso', 'confuso'), blink: false, look: 0.9, sentado: true, lean: -5 * ease(t, 29.3, 29.8), ...misturaPose(MESA_M, NAO_E, ease(t, 29.95, 30.35)) }, L);
  } else if (t < 34.88) {
    // ——— 15 · "a gente nem sabe pra onde você tá indo, como é que vai saber o caminho?": Tomé sozinho, mais perto — abre as duas mãos, perdido ———
    _cena = '15 tome caminho'; _foco = ['tome']; _alt = 0.25;
    quente(0.4);
    ladoE(t, 31.9, 34.88, zS('tome'), 24);
    pessoa('tome', xS('tome'), zS('tome'), { e: fala(t, 31.9, 34.1, 'falaConfuso', 'confuso'), blink: false, look: 0.8, sentado: true, ...misturaPose(NAO_E, PALMAS_S, ease(t, 33.1, 33.5)) }, L);
  } else if (t < 37.4) {
    // ——— 16 · "Jesus, bem calmo e direto": Jesus olha para Tomé, sereno ———
    _cena = '16 calmo direto'; _foco = ['jesus'];
    quente(0.6);
    closeJ(t, 34.88, 37.4, -2.3, -2.42);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: lerp(-0.55, -0.2, ease(t, 36.8, 37.3)), sentado: true, ...MESA_M }, L);
  } else if (t < 38.9) {
    // ——— 17 · "a frase que dá um nó na cabeça": do outro lado, Filipe e Tiago ficam confusos e se entreolham ———
    _cena = '17 no na cabeca'; _foco = ['filipe', 'tiago']; _alt = 0.25;
    quente(0.6);
    ladoD(t, 37.4, 38.9, (zS('filipe') + zS('tiago')) / 2, 30);
    const no = t >= 38.16;
    pessoa('filipe', xS('filipe'), zS('filipe'), { e: no ? 'confuso' : 'focus', blink: false, look: no ? 0.8 : -0.8, sentado: true, ...MESA_M }, L);
    pessoa('tiago', xS('tiago'), zS('tiago'), { e: no ? 'confuso' : 'focus', blink: false, look: no ? -0.8 : -0.9, sentado: true, ...MESA_M }, L);
  } else if (t < 40.0) {
    // ——— 18 · "EU SOU": Jesus grande no quadro, a mão no peito; uma luz quente cresce atrás dele ———
    _cena = '18 eu sou'; _foco = ['jesus']; _alt = 0.40;
    quente(0.8);
    closeJ(t, 38.9, 40.0, -2.4, -2.5);
    luzAtras(0.55 * ease(t, 39.4, 40.0));
    pessoa('jesus', SX, J(), { e: fala(t, 39.49, 40.0, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...misturaPose(MESA_M, PEITO, ease(t, 39.25, 39.7)) }, L);
  } else if (t < 44.64) {
    // ——— 19 · "o caminho, a verdade e a vida… pra chegar no Pai é por mim": Jesus de pé no começo do caminho, a mão no peito;
    //      "caminho": as pedras acendem dos pés dele até a casa · "verdade": a luz quente atrás da casa cresce · "vida": flores nascem dos dois lados
    //      "pra chegar no Pai": a outra mão mostra a casa · "é por mim": de novo as duas mãos no peito ———
    _cena = '19 caminho verdade vida'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.ceu);
    camMove(t, 40.0, 44.64, [JC.x + 0.2, 2.4, JC.z + 4.7], [JC.x + 0.2, 2.35, JC.z + 4.4], [JC.x + 0.1, 1.45, JC.z - 4], [JC.x + 0.1, 1.45, JC.z - 4], 44);
    caminhoLuz(s => s < SJC - 0.4 ? 0.15 : ease(t, 40.05 + (s - SJC) * 0.04, 40.3 + (s - SJC) * 0.04));
    janelasCeu(() => 1);
    const ver = ease(t, 40.88, 41.6);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.18 + 0.4 * ver + 0.12 * ease(t, 43.3, 43.8));
    flores((s, i) => ease(t, 41.76 + i * 0.035, 42.2 + i * 0.035));
    const mostra = ease(t, 42.6, 43.0) * (1 - ease(t, 43.8, 44.15));
    const pose = t < 43.8 ? misturaPose(PEITO_D, MOSTRA_CASA, mostra) : misturaPose(PEITO_D, PEITO2, ease(t, 43.8, 44.15));
    pessoa('jesus', JC.x, JC.z, { e: fala(t, 40.0, 44.45, 'falaCalmo', 'calmo'), blink: false, look: 0, ...pose }, L);
  } else if (t < 46.4) {
    // ——— 20 · "se vocês me conhecem": de novo a mesa inteira — Jesus abre as mãos para todos; eles escutam ———
    _cena = '20 me conhecem'; _foco = TODOS;
    quente(0.8);
    aberto(t, 44.64, 46.4);
    pessoa('jesus', SX, J(), { e: fala(t, 44.7, 46.3, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...misturaPose(MESA_M, PALMAS_S, ease(t, 44.7, 45.1)) }, L);
    mesa(t, L, (k) => ({ e: 'focus', look: -OLHA[k] * 0.7 }));
  } else if (t < 48.6) {
    // ——— 21 · "vocês conhecem e já viram o Pai": em 3/4 — Jesus com a mão no peito; em "viram o Pai" a luz quente cresce atrás dele ———
    _cena = '21 viram o pai'; _foco = ['jesus'];
    quente(0.8);
    tresQ(t, 46.4, 48.6);
    luzAtras(0.6 * ease(t, 47.3, 48.0));
    pessoa('jesus', SX, J(), { e: fala(t, 46.4, 48.4, 'falaCalmo', 'calmo'), blink: false, look: 0.15, sentado: true, ...misturaPose(MESA_M, PEITO, ease(t, 46.4, 46.8)) }, L);
  } else if (t < 50.7) {
    // ——— 22 · "aí Filipe tenta simplificar tudo": Filipe, animado, abre as mãos ———
    _cena = '22 filipe'; _foco = ['filipe']; _alt = 0.25;
    quente(0.8);
    ladoD(t, 48.6, 50.7, zS('filipe'), 24);
    pessoa('filipe', xS('filipe'), zS('filipe'), { e: fala(t, 48.8, 50.6, 'falaFeliz', 'alegre'), blink: false, look: -0.8, sentado: true, ...misturaPose(MESA_M, PALMAS_S, ease(t, 49.4, 49.8)) }, L);
  } else if (t < 52.72) {
    // ——— 23 · "'então mostra o Pai e pronto'": Filipe estende as mãos para Jesus; em "pronto", junta as mãos ———
    _cena = '23 mostra o pai'; _foco = ['filipe', 'jesus']; _alt = 0.25;
    quente(0.8);
    ladoD(t, 50.7, 52.72, ZDOIS(), 33);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
    const pede = ease(t, 50.7, 51.05), junta = ease(t, 51.85, 52.15);
    const PEDE = { ...ik(-1, 215, 500), ...ik(1, 400, 500), palmas: true };
    const pose = t < 51.85 ? misturaPose(MESA_M, PEDE, pede) : misturaPose(PEDE, { ...ik(-1, 286, 500), ...ik(1, 314, 500) }, junta);
    pessoa('filipe', xS('filipe'), zS('filipe'), { e: fala(t, 50.76, 52.45, 'falaFeliz', 'alegre'), blink: false, look: -0.9, sentado: true, ...pose }, L);
  } else if (t < 55.4) {
    // ——— 24 · "Jesus responde com ternura e firmeza": de frente — ternura (sereno, a mão aberta para Filipe); em "firmeza", o olhar fica firme ———
    _cena = '24 ternura firmeza'; _foco = ['jesus'];
    quente(0.8);
    closeJ(t, 52.72, 55.4, -2.3, -2.42);
    const firme = t >= 54.56 && t < 55.35;
    pessoa('jesus', SX, J(), { e: firme ? fala(t, 54.6, 55.35, 'falaFirme', 'firme') : fala(t, 53.24, 54.45, 'falaCalmo', 'calmo'), blink: false, look: 0.4, sentado: true, ...misturaPose(MESA_M, PALMA_D, ease(t, 53.2, 53.6)) }, L);
  } else if (t < 58.4) {
    // ——— 25 · "depois de tanto tempo ainda não perceberam": os dois de lado — Jesus fala com a mão aberta para Filipe; Filipe se dá conta ———
    _cena = '25 tanto tempo'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    quente(0.8);
    ladoD(t, 55.4, 58.4, ZDOIS(), 33);
    pessoa('jesus', SX, J(), { e: fala(t, 55.45, 58.3, 'falaCalmo', 'calmo'), blink: false, look: 0.8, sentado: true, ...misturaPose(MESA_M, PALMA_D, ease(t, 55.5, 55.9)) }, L);
    pessoa('filipe', xS('filipe'), zS('filipe'), { e: t < 57.68 ? 'confuso' : 'surprised', blink: false, look: -0.9, sentado: true, ...MESA_M }, L);
  } else if (t < 60.56) {
    // ——— 26 · "ver ele é ver o Pai": Jesus de perfil-3/4 pelo outro lado, a mão no peito; em "ver o Pai" a luz quente cresce atrás ———
    _cena = '26 ver o pai'; _foco = ['jesus']; _alt = 0.40;
    quente(0.9);
    limpaMesa(true); PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false);
    camMove(t, 58.4, 60.56, [SX - 2.6, 1.5, J() + 1.3], [SX - 2.45, 1.5, J() + 1.2], [SX, 1.15, J()], [SX, 1.15, J()], 34);
    glow(SX + 0.5, 1.6, J() - 0.6, 2.6, 0.6 * ease(t, 59.6, 60.3));
    pessoa('jesus', SX, J(), { e: fala(t, 58.45, 60.4, 'falaCalmo', 'calmo'), blink: false, look: -0.6, sentado: true, ...misturaPose(MESA_M, PEITO, ease(t, 58.9, 59.3)) }, L);
  } else if (t < 62.0) {
    // ——— 27 · "porque eles tão unidos": a mesa inteira; uma coluna de luz quente desce do alto até Jesus, atrás dele ———
    _cena = '27 unidos'; _foco = TODOS;
    quente(0.9);
    aberto(t, 60.56, 62.0);
    const k = ease(t, 60.7, 61.3);
    [[1.9, 2.4], [2.8, 2.6], [3.7, 2.8]].forEach(([y, s], i) => glow(SX, lerp(y + 1.2, y, k), J() - 0.45, s, 0.45 * k));
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (kk, i) => ({ e: t < 61.16 + i * 0.06 ? 'focus' : 'surprised', look: -OLHA[kk] * 0.7 }));
  } else if (t < 63.6) {
    // ——— 28 · "e as obras falam por si": de dia, na rua — um homem ajoelhado na esteira; Jesus segura a mão dele e o ajuda a se levantar; o povo se espanta ———
    _cena = '28 obras'; _foco = ['jesus', 'homem']; _alt = 0.25;
    L = ambiente(AMB.dia);
    camAt([CX1 + 0.015, 1.7, 4.75], [CX1 + 0.015, 0.95, 0], 33);
    levanta(t, 'jesus', 'homem', CX1, 62.0, L);
    const esp = t > 62.9;
    [['povo1', -1.2, -1.8, 'focus'], ['povo2', 1.45, -1.9, 'alegre'], ['povo3', -0.75, -3.2, 'focus'], ['povo4', 0.7, -2.7, 'focus']].forEach(([k, dx, z, e0], i) => pessoa(k, CX1 + 0.2 + dx, z, { e: esp ? (k === 'povo2' ? 'alegre' : 'surprised') : e0, blink: B(t, i + 30), look: dx < 0 ? 0.6 : -0.6, ...(esp ? ABRE : SOLTO) }, L));
  } else if (t < 65.8) {
    // ——— 29 · "e o mais doido é que ele ainda promete": de volta à mesa, em 3/4 — Jesus sorri e estende a mão aberta para eles ———
    _cena = '29 promete'; _foco = ['jesus'];
    quente(1);
    tresQ(t, 63.6, 65.8);
    pessoa('jesus', SX, J(), { e: fala(t, 63.65, 65.7, 'falaFeliz', 'alegre'), blink: false, look: -0.2, sentado: true, ...misturaPose(MESA_M, PALMA_E, ease(t, 65.1, 65.5)) }, L);
  } else if (t < 68.4) {
    // ——— 30 · "que quem confia nele vai fazer o que ele faz": Tomé e Pedro olham para as próprias mãos abertas, espantados, e sorriem ———
    _cena = '30 quem confia'; _foco = ['tome', 'pedro']; _alt = 0.25;
    quente(1);
    ladoE(t, 65.8, 68.4, (zS('tome') + zS('pedro')) / 2, 30);
    const maos = ease(t, 66.85, 67.25), sorri = t >= 67.6;
    ['tome', 'pedro'].forEach((k, i) => pessoa(k, xS(k), zS(k), { e: t < 66.96 ? 'focus' : sorri ? 'alegre' : 'surprised', blink: false, look: t < 66.9 ? 0.9 : 0, sentado: true, ...misturaPose(MESA_M, PALMAS_CIMA, maos) }, L));
  } else if (t < 70.4) {
    // ——— 31 · "e até coisa maior": na rua, Pedro faz o mesmo — ajuda outro homem, ajoelhado na esteira, a se levantar; agora há muito mais gente, e todos comemoram ———
    _cena = '31 coisa maior'; _foco = ['pedro', 'homem2']; _alt = 0.25;
    L = ambiente(AMB.dia);
    camAt([CX2 + 0.015, 1.7, 4.75], [CX2 + 0.015, 0.95, 0], 33);
    levanta(t, 'pedro', 'homem2', CX2, 68.4, L);
    const festa = ease(t, 69.55, 69.9);
    [['povo1', -1.6, -1.4], ['povo2', -0.55, -1.6], ['povo3', 0.6, -1.6], ['povo4', 1.65, -1.4], ['povo5', -1.95, -2.7], ['povo6', -0.75, -2.9], ['povo7', 0.5, -2.95], ['povo8', 1.8, -2.7]].forEach(([k, dx, z], i) =>
      pessoa(k, CX2 + 0.2 + dx * 0.85, z, { e: festa > 0.5 ? 'alegre' : 'surprised', blink: false, look: dx < 0 ? 0.6 : -0.6, ...misturaPose(SOLTO, PALMAS, festa) }, L, pula(t, 69.6, 6, 0.06, i)));
  } else if (t < 71.55) {
    // ——— 32 · "como se, mesmo indo embora": a câmera atrás de Jesus — ele vai pelo caminho florido em direção à casa e acena por cima do ombro ———
    _cena = '32 indo embora'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.ceu);
    flores(() => 1);
    camAt([HX2 + 0.35, 1.75, 5.6], [HX2 + 0.1, 2.3, -10], 42);
    glow(HX2, 9.5, HZ2 - 3.5, 26, 0.5);
    const z = lerp(0.3, -1.5, clamp((t - 70.4) / 1.15)), P = CURVA.getPointAt(sDe(HX2, z) / CL);
    pessoa('jesus', P.x, z, { e: 'calmo', blink: false, look: -0.4, ...misturaPose(SOLTO, ACENO_PEITO(t), ease(t, 70.5, 70.85)), ...passo(t, 6.5) }, L);
  } else if (t < 73.4) {
    // ——— 33 · "ele deixasse uma coragem acesa no peito": Pedro e João, de lado — o rosto ganha coragem e uma luz quente acende no peito deles (brilho 3D separado, nunca no cartão) ———
    _cena = '33 coragem'; _foco = ['pedro', 'joao']; _alt = 0.25;
    quente(1);
    ladoE(t, 71.55, 73.4, (zS('pedro') + zS('joao')) / 2, 30);
    const acende = ease(t, 72.5, 73.2);
    ['pedro', 'joao'].forEach((k, i) => { pessoa(k, xS(k), zS(k), { e: t < 72.36 + i * 0.08 ? 'calmo' : 'corajoso', blink: false, look: 0.6 - 1.2 * i, sentado: true, ...MESA_M }, L); luzPeito(k, 0.5 * acende); });
  } else {
    // ——— 34 · "no peito de quem ficou": a mesa inteira — todos com a luz acesa no peito; Jesus sorri na cabeceira; a câmera sobe até o último quadro do mp4 ———
    _cena = '34 quem ficou'; _foco = TODOS;
    quente(1);
    aberto(t, 73.4, DUR, ABERTO0, [SX, 7.0, 3.3]);
    pessoa('jesus', SX, J(), { e: 'serenoSorri', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k) => ({ e: 'corajoso', look: -OLHA[k] * 0.6 }));
    [...ESQ, ...DIR].forEach(k => luzPeito(k, 0.5));
  }

  if (_lamp > 0) lampGlowAgora(_lamp);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { render(t); return auditoria(); };
window._cards = cards;
render(0);
window.READY = true;
