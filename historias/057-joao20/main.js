// 057 · Jesus sopra o Espírito (João 20:19-23) — estilo Cartoon 3D. Sem texto, letras ou números. Sem clarão.
// Linha do tempo = narração (054_joao-20-jesus-sopra-o-espirito.mp3, 61,12 s; a última palavra termina em 61,20); cada evento cai no segundo da palavra dele.
// Base: 038-jesus-aparece (a cidade, a sala de cima com a porta trancada, a mesa, o elenco, as palmas com as marcas, o lado, o sopro)
// e 054-primeiros-discipulos (pessoa/_pose, poseCartao/rostoCartao, misturaPose, glow atrás do cartão, AUDIT).
// Para todas as idades: as marcas são marquinhas pequenas e suaves (sem sangue). Deus e o Espírito só como luz.
// [lição 049] Jesus aparece por ESCALA dentro de uma luz suave (opaco o tempo todo, sem fade translúcido).
// [lição 051] o sopro nasce na boca REAL de Jesus (rostoCartao, com lean e escala), sai para o lado do rosto e pousa ATRÁS do peito de cada um.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 61.25;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ——— cenário: copiado de 038-jesus-aparece (céu, cidade em x = 240, sala de cima em x = 400) ———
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
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#f2b45a', fog: false })), SX, 1.5, PZ + 0.6, 0).rotation.y = Math.PI;   // [revisão 057] lá fora: luz dourada de lamparina (é noite)
  // a folha da porta (gira na dobradiça da esquerda, para dentro)
  PORTA = new THREE.Group(); PORTA.position.set(SX - PW / 2, 0, PZ - 0.12); scene.add(PORTA);
  add(PORTA, new THREE.Mesh(box(PW, PH, 0.08), toon('#7a5030')), PW / 2, PH / 2, 0, 0.03);
  for (const y of [0.45, 1.65]) add(PORTA, new THREE.Mesh(box(PW - 0.08, 0.1, 0.03), toon('#5a3a22')), PW / 2, y, -0.055, 0);
  for (const x of [0.28, 0.55, 0.82]) add(PORTA, new THREE.Mesh(box(0.02, PH - 0.1, 0.02), toon('#5a3a22')), x, PH / 2, -0.05, 0);
  // os suportes da tranca (fixos na parede, dos dois lados do vão) e a tranca (uma trave grossa de madeira)
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.14, 0.26, 0.2), toon('#4a3020')), SX + s * 0.66, 0.92, PZ - 0.26, 0.02);
  TRANCA = add(scene, new THREE.Mesh(box(1.55, 0.13, 0.11), toon('#8a5a30')), SX, 0.92, PZ - 0.3, 0.03);   // [revisão 057] tranca e suportes na altura do peito (0,92 m)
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
const LAMPS = [-3.0, -1.4, -5.6].map((z, i) => { const l = new THREE.PointLight('#ffb860', 0, 7, 1.2); l.position.set(SX + (i === 2 ? -0.8 : 0), i === 2 ? 2.4 : 1.8, z); scene.add(l); return l; });   // [revisão 057] lamparinas da mesa a 1,8 m: o tampo não estoura
const LUZ_PORTA = new THREE.PointLight('#ffb860', 0, 6, 1.2); LUZ_PORTA.position.set(SX + 1.4, 2.0, PZ - 1.0); scene.add(LUZ_PORTA);
const LUZ_FORA = new THREE.PointLight('#ffb050', 0, 7, 1.2); LUZ_FORA.position.set(SX, 1.4, PZ - 0.6); scene.add(LUZ_FORA);
const FLAMAS = [[SX + 0.07, MH + 0.14, -3.0], [SX + 0.07, MH + 0.14, -1.4], [SX - 1.33, 2.2, -5.95], [SX - 2.43, 2.2, -5.95], [SX + 1.66, 2.1, PZ - 0.28]];
for (const sd of [-1, 1]) for (const z of [-4.4, -2.7, -1.0]) {
  const x = SX + sd * 3.17;
  add(scene, new THREE.Mesh(box(0.3, 0.12, 0.5), toon('#b89a70')), x, 1.95, z, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), x, 2.05, z, 0.012).scale.set(1, 0.6, 1.5);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), x, 2.14, z + 0.07, 0);
  FLAMAS.push([x, 2.14, z + 0.07]);
}


const OBST = [{ x: SX, z: (MZ0 + MZ1) / 2, w: MW, d: MZ1 - MZ0, o: 'mesa' }];   // [lição 045] caixa da mesa (cartão dentro = ERRO)

// ——— brilhos (atrás do cartão: renderOrder 4 com teste de profundidade) e as luzinhas do sopro ———
const GLOWS = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); m.renderOrder = 4; scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
const LUZES = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 246, 214))); m.renderOrder = 5; scene.add(m); return m; });
let _li = 0;
function luzinha(P, s, o, src, idade) { const m = LUZES[_li++]; if (!m || o <= 0.001) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; m.userData = { src, idade }; }

// ——— personagens (o figurino de 038) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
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
};
const HD = { jesus: 2.5, pedro: 2.2, joao: 2, d1: 1.6, d4: 1.8, d5: 1.6, d6: 1.6 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.3, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); c.m.material.opacity = 1; c.m.material.alphaTest = 0.02;   // [049] ninguém fica translúcido
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao ? 1 : 0, e: p.e, blink: !!p.blink, anda: p.walk !== undefined, x, z, cima: p.cima || 0, lean: p.lean || 0, bob: p.bob || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const pos = (k, x, z, y = 0) => { cards[k].m.position.set(x, y, z); };
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] ponto do DESENHO (u, v na pose em pé) levado para onde ele fica de fato: soma a descida de quem senta/ajoelha e gira pelo lean em volta do pé
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + 330 * (po.ch || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);   // o centro dos olhos
const bocaCartao = k => poseCartao(k, 304, 353);                                // a boca (o bico do 'sopra')
const topoCartao = k => poseCartao(k, 300, 150);                                // o alto da cabeça
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const VIVA = { armL: 2.2, bendL: -0.35, armR: 2.2, bendR: -0.35 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [lição 029] variante com o cotovelo PARA BAIXO (a solução de maior cos(a1)): para alcançar à frente e para baixo sem o braço de cima passar no rosto de quem está ao lado
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  const a1 = Math.cos(phi + al) > Math.cos(phi - al) ? phi + al : phi - al, a2 = 2 * phi - a1;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; for (const q of ['palmas', 'dedo', 'dedoE', 'maoBoca']) if (P[q]) o[q] = P[q]; return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 278, 505) };
const PEITO2 = { ...ik(1, 322, 505), ...ik(-1, 278, 505) };            // as duas mãos no peito (medo)
const ROSTO = { ...ik(-1, 240, 380), ...ik(1, 360, 380) };              // as mãos nas bochechas (espanto)
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 445, 715), palmas: 'd' };
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 155, 715), palmas: 'e' };
const MOSTRA = { ...ik(-1, 150, 470), ...ik(1, 450, 470), palmas: true };   // as duas palmas abertas, viradas para quem vê
const MARCAS = { ...ik(-1, 178, 470), ...ik(1, 422, 470), palmas: true };   // as palmas mais perto do rosto (o close das marcas)
const BENCAO = { armL: 0.3, bendL: -0.3, ...ik(1, 478, 505), palmas: 'd' };      // a palma direita aberta à altura do peito (paz): fora da barba e do cabelo, dentro do quadro (lições 018/037)
const PALMA_P = { armR: 0.3, bendR: -0.3, ...ik(-1, 128, 590), palmas: 'e' };   // a palma esquerda estendida para o lado (na altura da cintura/peito, longe dos rostos dos sentados)
const VAI = { armR: 0.3, bendR: -0.3, armL: 2.6, bendL: -0.12 };                 // o braço esquerdo erguido para o alto e para fora ("vão")
const LADO = { ...ik(-1, 150, 470), ...ik(1, 372, 560), palmas: 'e' };      // a esquerda aberta, a direita segura a dobra da túnica
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const tremor = (t, i, a = 1.4) => Math.sin(t * 40 + i * 1.7) * a;
const aceno = (t, a, d = 0.7, amp = 7) => t >= a && t < a + d ? amp * Math.max(0, Math.sin((t - a) / d * Math.PI * 2)) : 0;
// a mão até um ponto do mundo, projetado no plano do cartão a partir da câmera (sentado: o ik está na pose em pé, então sobe 150)
function maoVis(k, side, Wp, sentado = false, baixo = false) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P);
  return (baixo ? ikBaixo : ik)(side, u, v - (sentado ? 150 : 0));
}

// ——— os lugares à mesa: dez (sem Tomé, sem Judas). Pedro no primeiro lugar da esquerda, ao lado da cabeceira ———
const ZS = [-4.3, -3.68, -3.06, -2.44, -1.82];
const FILA = { E: ['pedro', 'joao', 'd1', 'd2', 'd3'], D: ['d4', 'd5', 'd6', 'd7', 'd8'] };
const TODOS = [...FILA.E, ...FILA.D];
function lugar(k) { let i = FILA.E.indexOf(k); if (i >= 0) return [SX - 0.8, ZS[i], -1, i]; i = FILA.D.indexOf(k); return i >= 0 ? [SX + 0.8, ZS[i], 1, i] : null; }
function mesa(t, L, f = () => ({}), so = null) {
  TODOS.forEach((k, n) => {
    if (so && !so.includes(k)) return;
    const [x, z, lado, i] = lugar(k), o = f(k, i, lado, n) || {};
    if (o.skip) return;
    const { dx = 0, ...resto } = o;
    pessoa(k, x + dx, z, { e: 'neutral', blink: blinkAt(t, n + 20), look: -lado * (0.6 - i * 0.08), sentado: true, ...MESA_M, ...resto }, L);
  });
}
// Jesus: na cabeceira; em "passando o bastão" anda até Pedro (40,86 → 41,46) e põe a mão no ombro dele; em "o mais doido?" volta (42,55 → 43,15)
const JC = [SX, JZ], JP = [SX - 0.45, -4.82];
function jesusEm(t) {
  if (t >= 40.86 && t < 43.15) { if (t < 41.46) { const k = (t - 40.86) / 0.6; return [lerp(JC[0], JP[0], k), lerp(JC[1], JP[1], k)]; }
    if (t < 42.55) return JP; const k = (t - 42.55) / 0.6; return [lerp(JP[0], JC[0], k), lerp(JP[1], JC[1], k)]; }
  return JC;
}
const jesusAnda = t => (t > 40.86 && t < 41.46) || (t > 42.55 && t < 43.15);

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const lua = (x, z) => { LUA.visible = true; LUA.position.set(x, 26, z - 130); };
const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#7a84b8', hg: '#221e2e', hi: 0.9, kc: '#ffd8a8', ki: 0.5, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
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
// a sala: fria e baixa no medo; esquenta um pouco quando Jesus aparece e de vez em "muda tudo" (contínuo, sem pulo)
const calor = t => 0.25 * ease(t, 11.2, 13.0) + 0.75 * ease(t, 26.9, 28.9);
function sala(t) { const k = calor(t); const L = ambiente(AMB.salaMedo, AMB.sala, k); salaLuz(0.8 + 0.2 * k); JAN_VIDRO.material.color.set('#1a2458'); return L; }
const PAREDES = []; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && Math.abs(o.geometry.parameters.depth - 14.5) < 0.01 && o.geometry.parameters.width < 1) PAREDES.push(o); });
const PAREDE_E = PAREDES.find(o => o.position.x < SX), PAREDE_D = PAREDES.find(o => o.position.x > SX);
const NICHOS_E = [], NICHOS_D = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && Math.abs(Math.abs(o.position.x - SX) - 3.17) < 0.2 && o.position.y > 1.8 && o.position.y < 2.3) (o.position.x < SX ? NICHOS_E : NICHOS_D).push(o); });
function semParede(lado) { (lado < 0 ? PAREDE_E : PAREDE_D).visible = false; (lado < 0 ? NICHOS_E : NICHOS_D).forEach(o => o.visible = false); }
// ladoE: a fileira da esquerda vista da direita (na tela, z menor fica à DIREITA: a cabeceira à direita)
function ladoE(t, a, b, zc, fov = 34, dx = 5.9, y = 1.42, ly = 1.1) { semParede(1); camMove(t, a, b, [SX + dx, y, zc - 0.12], [SX + dx - 0.15, y, zc - 0.12], [SX - 0.8, ly, zc - 0.12], [SX - 0.8, ly, zc - 0.12], fov); }
// ladoD: a fileira da direita vista da esquerda (na tela, z menor fica à ESQUERDA: a cabeceira à esquerda)
function ladoD(t, a, b, zc, fov = 34, dx = 5.9, y = 1.42, ly = 1.15) { semParede(-1); camMove(t, a, b, [SX - dx, y, zc - 0.12], [SX - dx + 0.15, y, zc - 0.12], [SX + 0.8, ly, zc - 0.12], [SX + 0.8, ly, zc - 0.12], fov); }
// [lições 035/046] de frente, pelo eixo da mesa, do alto: a mira é calculada para a BORDA DE BAIXO do quadro passar no colo do par da frente
// (z = -1,82, colo a 0,42 m): ninguém sentado mostra as canelas, e o par da frente cabe inteiro na largura (meia-largura ≥ 1,1 m)
function aberto(t, a, b, z0 = 4.0, z1 = 3.7, y = 3.3, fov = 40) { const k = sm((t - a) / (b - a)), z = lerp(z0, z1, k);
  const th = Math.atan((y - 0.42) / (z + 1.82)) - fov / 2 * Math.PI / 180; camAt([SX, y, z], [SX, y - Math.tan(th) * (z + 5.2), -5.2], fov); }
const MESA_OBJS = [];
scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.42 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.45 && o.position.z < 0) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }
const lampGlow = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!(MESA_LIMPA && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };
// (031) nos planos de frente o cartão de Jesus cresce na razão das distâncias (no máximo 1,3), para ele não ficar menor que os da frente
function jesusIgual(ref = 'd2') { const m = cards.jesus.m, l = lugar(ref); const d = (x, z) => Math.hypot(cam.position.x - x, cam.position.z - z); return clamp(d(m.position.x, m.position.z) / d(l[0], l[1]), 1, 1.3); }
const atras = (P, d = 0.3) => P.clone().addScaledVector(V3(0, 0, -1).applyQuaternion(cam.quaternion), d);
// a aparição: a luz sobe devagar (10,45 → 11,4), Jesus cresce DENTRO dela (11,2 → 12,1, ease-out, opaco), a luz se apaga devagar (11,9 → 14,4)
const APA = { luz: t => ease(t, 10.45, 11.4) * (1 - ease(t, 11.9, 14.4)), esc: t => t < 11.2 ? 0 : lerp(0.08, 1, 1 - (1 - clamp((t - 11.2) / 0.9)) ** 2) };
// Jesus: desenha, escala (aparição × jesusIgual) e a luz atrás dele
function jesus(t, p, L, { esc = false, luzK = null, luzS = 2.4 } = {}) {
  const [x, z] = jesusEm(t), a = APA.esc(t);
  const lz = luzK ?? APA.luz(t);
  pos('jesus', x, z); const g = esc ? jesusIgual() : 1;
  // a luz: centro a ~1 m do chão (×g), atrás do cartão; um halo largo e um miolo menor
  if (lz > 0) { const C = atras(V3(x, g * lerp(0.55, 1.0, a), z), 0.4); glow(C.x, C.y, C.z, luzS * g, 0.5 * lz); glow(C.x, C.y, C.z, luzS * 0.45 * g, 0.55 * lz); }
  if (a <= 0) return;
  pessoa('jesus', x, z, { blink: false, look: 0, ...p, ...(jesusAnda(t) ? passo(t, 6.5) : {}) }, L);
  const m = cards.jesus.m;
  m.scale.setScalar(a * g); m.position.y = 0;   // [revisão 057] cresce com os pés no chão, dentro da luz (opaco o tempo todo)
}
// o brilho no peito de quem recebeu o sopro: glow 3D ATRÁS do cartão (lições 045/046), pulso suave de ±20%
function peito(t, k, o) { if (o <= 0.001 || !cards[k].m.visible) return; const P = atras(poseCartao(k, 300, 560), 0.25), pul = 0.85 + 0.15 * Math.max(0, Math.sin((t - 46) * 2 * Math.PI * 0.9 + k.length));
  glow(P.x, P.y, P.z, 1.6, 0.9 * o * pul, 1.0); }   // [revisão 057] opacidade ~0,9, escala 1,6 (achatado em 1,0 para não subir até o rosto), acima do tampo
const PEITO_K = (t, n) => ease(t, 45.85 + (n % 5) * 0.06, 46.35 + (n % 5) * 0.06);   // quando a luzinha pousa no peito de cada um
function peitos(t, so = TODOS) { if (t < 45.8) return; TODOS.forEach((k, n) => { if (so.includes(k)) peito(t, k, PEITO_K(t, n)); }); }
// [lição 043/051] o sopro: cada luzinha nasce na boca real de Jesus, fica ~0,3 s presa nela, sai PARA O LADO do rosto e vai, por cima do meio da mesa
// e abaixo dos rostos, até ATRÁS do peito de cada discípulo (curva de Bézier), onde vira o brilho do peito
// [revisão 057] cada luzinha: ~0,12 s presa à boca; até 0,2 s sai PELO LADO, na altura da boca, até passar da borda do rosto (u = 300 ± 235);
// só depois desce, por cima do tampo, até pousar no peito (poseCartao(k, 300, 560)) de quem recebe. Nunca escorre pela barba.
function sopro(t) {
  if (t < 44.2 || t > 46.8) return;
  const jv = cards.jesus.m.visible, [jx0, jz0] = jesusEm(t);
  const M = jv ? bocaCartao('jesus') : V3(jx0, (1000 - 353) * 0.002, jz0 + 0.02);
  const borda = lado => jv ? poseCartao('jesus', 300 + lado * 235, 353) : V3(jx0 + lado * 0.47, M.y, jz0 + 0.02);
  TODOS.forEach((k, n) => { if (!cards[k].m.visible) return; const [lx, lz, lado] = lugar(k);
    for (const [j, ph] of [0, 0.16].entries()) {
      const t0 = 44.22 + (n % 5) * 0.06 + ph + (lado > 0 ? 0.03 : 0), idade = t - t0; if (idade < 0) continue;
      const frente = V3(0, 0, 0.1), S = borda(lado).add(V3(0, 0.03, 0.12));
      let P, u = 0;
      if (idade < 0.12) P = M.clone().add(frente);
      else if (idade < 0.2) P = M.clone().add(frente).lerp(S, sm((idade - 0.12) / 0.08));
      else { u = clamp((idade - 0.2) / 1.35); if (u >= 1) continue;
        const jx = (rnd(n * 7.1 + j * 13.3) - 0.5) * 0.24, jy = (rnd(n * 3.7 + j * 5.9) - 0.5) * 0.12;
        const P1 = S.clone().add(V3(lado * (0.3 + jx), -0.4 + jy, 0.12)), P2 = V3(SX + lado * (0.3 + jx * 0.5), 0.65 + jy * 0.5, lerp(S.z, lz, 0.7));   // já fora do rosto: desce abaixo dos rostos dos sentados (< 0,86 m), acima do tampo
        const P3 = poseCartao(k, 300, 560).addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.05);
        const b0 = (1 - u) ** 3, b1 = 3 * u * (1 - u) ** 2, b2 = 3 * u * u * (1 - u), b3 = u ** 3;
        P = V3(0, 0, 0).addScaledVector(S, b0).addScaledVector(P1, b1).addScaledVector(P2, b2).addScaledVector(P3, b3); }
      const sz = clamp(0.016 * cam.position.distanceTo(P), 0.055, 0.16) * (idade < 0.12 ? 0.6 + 0.4 * idade / 0.12 : 1);
      luzinha(P, sz, (idade < 0.12 ? 0.6 * ease(idade, 0, 0.08) : 0.8) * (1 - ease(u, 0.85, 1)), 'jesus', idade);
    } });
}
// a porta vista de dentro
function portaCam(t, a, b, d0 = 3.2, d1 = 3.0, x = SX + 0.45, fov = 46, lx = x - 0.15) { camMove(t, a, b, [x, 1.5, d0], [x, 1.5, d1], [lx, 1.15, PZ], [lx, 1.15, PZ], fov); LUZ_PORTA.intensity = 1.5; }
// Jesus em plano médio, de frente, por cima da mesa (fov fechado: os primeiros lugares ficam fora do quadro, sem fatia na borda)
// conta: com 2,65 ≤ d ≤ 3,1 e fov 34 Jesus cabe (meia-largura ≥ 0,45) e o cotovelo mais aberto de Pedro/d4 (x ≈ 0,4, pose ROSTO) fica a ≥ 10,8° do eixo (meia-abertura 9,8°)
function closeJ(t, a, b, d0, d1, fov = 34, y = 1.55, ly = 1.25, dx = 0) { const [x0, z] = jesusEm(t), x = x0 + dx; camMove(t, a, b, [x, y, z + d0], [x, y, z + d1], [x, ly, z], [x, ly, z], fov); }

// ——— conferência (AUDIT, copiada de 054-primeiros-discipulos e adaptada à sala): nomeados no plano (_foco) inteiros, sem bloqueio, altura mínima (_alt),
// protagonista (r.prot), olhos fechados, passo com deslocamento (r.andando), cartão dentro da mesa (r.dentro), rosto clareado (r.clareia),
// brilho médio do quadro (r.brilho), opacidade do nomeado (q.op), objeto-chave (r.objChave: as palmas com as marcas) e luzinhas no rosto (r.particulas) ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _obj = null;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const projV = P => proj(P.x, P.y, P.z);
function caixaRosto(k) { const c = [[200, 150], [400, 150], [200, 420], [400, 420]].map(([u, v]) => projV(poseCartao(k, u, v)));
  return { x0: Math.min(...c.map(q => q[0])), x1: Math.max(...c.map(q => q[0])), y0: Math.min(...c.map(q => q[1])), y1: Math.max(...c.map(q => q[1])) }; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),
    elenco: vis.map(([k]) => k).sort().join(',') };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0)) * s, rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0)) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      { const q = om.position.clone().setY(om.position.y + 1).applyMatrix4(cam.matrixWorldInverse); if (q.z > -0.3 || Math.abs(q.x) / -q.z > Math.tan(cam.fov * Math.PI / 360) * W / H + 0.9 / -q.z) continue; }   // [057] atrás da lente ou fora do campo: não bloqueia
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd - 0.66 * (opo.ch || 0)) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, op: m.material.opacity, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });   // [057] a caixa do rosto acompanha a escala do cartão
  }
  // cartão dentro da caixa da mesa (+0,15 m)
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position; for (const o of OBST) if (Math.abs(P.x - o.x) < o.w / 2 + 0.15 && Math.abs(P.z - o.z) < o.d / 2 + 0.15) res.dentro.push(`${k} dentro da ${o.o}`); }
  // [051/054] luzinhas do sopro: acima do topo da cabeça de quem sopra = ERRO; depois de 0,35 s, ainda nos olhos/nariz de quem sopra = ERRO;
  // na frente do rosto de qualquer outro nomeado do plano = ERRO
  res.particulas = [];
  for (const m of LUZES) { if (!m.visible) continue; const { src, idade } = m.userData, q = projV(m.position), dq = cam.position.distanceTo(m.position);
    if (src && cards[src].m.visible) { const T = topoCartao(src); if (m.position.y > T.y - 0.05) res.particulas.push(`luzinha acima da cabeça de ${src}`);
      // [revisão 057] em NDC o y cresce para CIMA: a faixa proibida vai dos olhos (v 330) até abaixo da barba (v 480); depois de 0,2 s nenhuma luzinha fica nela
      if (idade > 0.2) { const R0 = caixaRosto(src), olhoY = projV(poseCartao(src, 300, 330))[1], barbaY = projV(poseCartao(src, 300, 480))[1];
        if (q[0] > R0.x0 && q[0] < R0.x1 && q[1] < olhoY && q[1] > barbaY && dq < cam.position.distanceTo(cards[src].m.position) + 0.05) res.particulas.push(`luzinha na faixa boca/barba de ${src} (idade ${idade.toFixed(2)})`); } }
    for (const k of _foco) { if (k === src || !cards[k].m.visible) continue; const R0 = caixaRosto(k);
      if (q[0] > R0.x0 && q[0] < R0.x1 && q[1] > R0.y0 && q[1] < R0.y1 && dq < cam.position.distanceTo(cards[k].m.position) + 0.05) res.particulas.push(`luzinha no rosto de ${k}`); } }
  if (_obj) res.objChave = _obj();
  return res;
}
let _semBrilho = false;
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }
const _px = new Uint8Array(W * H * 4);
function brilhoMedio() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _px); let s = 0, n = 0;
  for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) { const i = (y * W + x) * 4; s += 0.299 * _px[i] + 0.587 * _px[i + 1] + 0.114 * _px[i + 2]; n++; } return s / n; }
// o tamanho das palmas na tela (objeto-chave do close das marcas): da ponta dos dedos ao pulso da mão esquerda
function palmaAlt() { const a = projV(doCartao('jesus', 178, 410)), b = projV(doCartao('jesus', 178, 505)); return Math.abs(a[1] - b[1]) / 2; }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.m.scale.setScalar(1); }
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); _gi = 0; LUZES.forEach(m => { m.visible = false; m.userData = {}; }); _li = 0;
  LUA.visible = false; noiteCidade(0); salaLuz(0); LUZ_PORTA.intensity = 0; LUZ_FORA.intensity = 0;
  PAREDE_E.visible = true; PAREDE_D.visible = true; NICHOS_E.forEach(o => o.visible = true); NICHOS_D.forEach(o => o.visible = true); limpaMesa(false);
  PORTA.rotation.y = 0; TRANCA.position.set(SX, 0.92, PZ - 0.3); TRANCA.rotation.z = 0;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _obj = null;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.56) {
    // ——— 01 · "tipo assim: era fim de tarde do primeiro dia da semana": a cidade no fim da tarde; a câmera sobe até a janela de cima da casa, que se acende ———
    _cena = '01 cidade';
    const k = ease(t, 0, 3.4);
    L = ambiente(AMB.crepusc, AMB.noite, 0.15 + 0.55 * k); noiteCidade(0.5 + 0.5 * ease(t, 1.0, 3.0)); lua(HX - 8, HZ);
    camMove(t, 0, 3.56, [HX + 0.6, 1.7, 9.0], [HX + 0.6, 2.5, 6.4], [HX + 0.4, 3.0, -3], [HX + 0.5, 3.4, -3], 42);
  } else if (t < 5.8) {
    // ——— 02 · "e o pessoal tava trancado numa casa": lá dentro, um discípulo corre a tranca de madeira pelos suportes em "trancado" e olha para trás, com medo ———
    _cena = '02 tranca'; _foco = ['d4']; _alt = 0.25;
    L = sala(t); lampGlow(0.75);
    portaCam(t, 3.56, 5.8, 3.3, 3.0, SX + 0.75, 46);
    const k = ease(t, 4.36, 4.95), bx = lerp(SX + 1.05, SX, k);
    TRANCA.position.set(bx, 0.92, PZ - 0.3);
    pos('d4', SX + 1.0, PZ - 0.75); cam.updateMatrixWorld();
    const solta = ease(t, 5.0, 5.35);
    pessoa('d4', SX + 1.0, PZ - 0.75, { e: 'medo', blink: false, look: lerp(-0.8, 0.9, solta), ...misturaPose({ armL: 0.3, bendL: -0.3, ...maoVis('d4', 1, V3(bx + 0.45, 0.92, PZ - 0.36)) }, PEITO, solta) }, L);
  } else if (t < 7.45) {
    // ——— 03 · "porta fechada mesmo": de 3/4, mais perto — ele empurra a porta com a mão e ela nem mexe; em "mesmo" assente, de olhos arregalados ———
    _cena = '03 porta fechada'; _foco = ['d4']; _alt = 0.25;
    L = sala(t); lampGlow(0.75);
    camAt([SX + 0.2, 1.45, PZ - 4.0], [SX + 0.85, 1.15, PZ - 0.7], 40); LUZ_PORTA.intensity = 1.5;
    PORTA.rotation.y = -0.006 * Math.sin((t - 6.2) * 30) * ease(t, 6.2, 6.3) * (1 - ease(t, 6.6, 6.75));   // a folha só treme contra a tranca
    pos('d4', SX + 0.95, PZ - 0.8); cam.updateMatrixWorld();
    const em = ease(t, 5.95, 6.25) * (1 - ease(t, 6.75, 7.05));
    pessoa('d4', SX + 0.95, PZ - 0.8, { e: 'medo', blink: false, look: lerp(-0.7, 0.4, ease(t, 6.8, 7.1)), lean: -3 * em, aceno: aceno(t, 6.86, 0.5, 6), ...misturaPose(PEITO, { armL: 0.3, bendL: -0.3, ...maoVis('d4', 1, V3(SX + 0.3, 1.25, PZ - 0.2)) }, em) }, L);
  } else if (t < 9.95) {
    // ——— 04 · "morrendo de medo do que podia acontecer": de lado — Pedro, João e o vizinho encolhidos, as mãos no peito, tremendo; em "acontecer" se assustam e olham para a porta ———
    _cena = '04 medo'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 7.45, 9.95, ZS[1], 32); lampGlow(0.75);
    const sus = ease(t, 8.96, 9.2);
    ['pedro', 'joao', 'd1'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'medo', blink: false, look: lerp(i === 1 ? 0.6 : -0.5, -0.9, sus), sentado: true, ...PEITO2, nega: tremor(t, i), lean: -4 * sus, bob: -0.012 * Math.sin(Math.PI * clamp((t - 8.96) / 0.3)) }, L); });
  } else if (t < 11.05) {
    // ——— 05 · "do nada": de frente, pelo eixo da mesa — os dez com medo; uma luz suave começa a nascer na cabeceira vazia ———
    _cena = '05 do nada';
    L = sala(t); lampGlow(0.75);
    aberto(t, 9.95, 11.05, 4.2, 4.0);
    jesus(t, {}, L, { esc: true, luzS: 2.4 });
    mesa(t, L, (k, i, lado, n) => ({ e: 'medo', blink: false, look: ease(t, 10.5, 10.9) > 0.5 ? -lado * 0.8 : (Math.sin(t * 1.7 + n) > 0 ? 0.6 : -0.6), ...PEITO2, nega: tremor(t, n, 1) }));
  } else if (t < 12.4) {
    // ——— 06 · "Jesus aparece": a cabeceira mais de perto — Jesus cresce dentro da luz (opaco o tempo todo), calmo ———
    _cena = '06 aparece'; _foco = APA.esc(t) >= 0.999 ? ['jesus'] : []; _alt = APA.esc(t) >= 0.999 ? 0.4 : 0; _prot = 'jesus';   // [revisão 057] enquanto cresce do chão ele ainda não é o foco medido
    L = sala(t); lampGlow(0.8);
    closeJ(t, 11.05, 12.4, 3.1, 3.0);
    jesus(t, { e: 'calmo', ...ABRE, armL: 0.7, armR: 0.7 }, L, { luzS: 1.6, luzK: APA.luz(t) * ease(t, 11.05, 11.45) });   // [revisão 057] sem salto de brilho no corte
    mesa(t, L, (k, i, lado) => ({ e: 'medo', blink: false, look: -lado * 0.8, ...PEITO2 }));
  } else if (t < 13.95) {
    // ——— 07 · "bem no meio da sala, como se fosse…": de frente — Jesus no meio de todos; em choque, eles levam as mãos ao rosto ———
    _cena = '07 meio da sala'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t); lampGlow(0.85);
    aberto(t, 12.4, 13.95, 3.7, 4.0);
    jesus(t, { e: 'calmo', ...SOLTO }, L, { esc: true, luzS: 2.4 });
    mesa(t, L, (k, i, lado, n) => { const kk = ease(t, 12.45 + (n % 5) * 0.05, 12.85 + (n % 5) * 0.05); return { e: kk > 0.5 ? 'choque' : 'medo', blink: false, look: -lado * 0.85, lean: lado * 3 * kk, ...misturaPose(PEITO2, n % 2 ? ROSTO : PEITO2, kk) }; });
  } else if (t < 14.95) {
    // ——— 08 · "a coisa mais normal do mundo": de lado (pela esquerda) — Jesus, tranquilo, abre as mãos de leve em "normal" e sorri; ao lado, dois ainda em choque ———
    _cena = '08 normal'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t);
    ladoD(t, 13.95, 14.95, (JZ + ZS[1]) / 2, 38, 6.5, 1.45, 1.15); lampGlow(0.85);
    jesus(t, { e: 'alegre', look: 0.4, ...misturaPose(SOLTO, { ...ik(-1, 175, 640), ...ik(1, 425, 640), palmas: true, marcas: 0 }, ease(t, 14.1, 14.45)) }, L);
    ['d4', 'd5'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'choque', blink: false, look: -0.85, sentado: true, ...(i ? ROSTO : PEITO2) }, L); });
  } else if (t < 17.35) {
    // ——— 09 · "e solta: 'paz pra vocês'": Jesus de frente, ergue a mão direita (a palma ainda sem marca à vista) e fala, calmo ———
    _cena = '09 paz'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = sala(t); lampGlow(0.85);
    closeJ(t, 14.95, 17.35, 3.05, 2.95, 34, 1.55, 1.25);
    jesus(t, { e: fala(t, 15.88, 17.15, 'falaCalmo', 'calmo'), ...misturaPose(SOLTO, BENCAO, ease(t, 15.3, 15.8)), marcas: 0 }, L);
    mesa(t, L, (k, i, lado) => ({ e: 'choque', blink: false, look: -lado * 0.8, ...ROSTO }));
  } else if (t < 18.95) {
    // ——— 10 · "geral fica entre chocado": de lado — Pedro e João; em "chocado" recuam, a boca em "O", as mãos no rosto; Jesus à direita ———
    _cena = '10 chocado'; _foco = ['pedro', 'joao', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 17.35, 18.95, (JZ + ZS[1]) / 2, 38, 6.5); lampGlow(0.9);
    jesus(t, { e: 'calmo', look: -0.6, ...misturaPose(BENCAO, SOLTO, ease(t, 17.4, 17.8)), marcas: 0 }, L);
    const kk = ease(t, 18.3, 18.6);
    ['pedro', 'joao'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: t >= 18.32 ? 'choque' : 'medo', blink: false, look: 0.8, sentado: true, lean: -5 * kk, ...misturaPose(PEITO2, ROSTO, kk) }, L); });
  } else if (t < 20.2) {
    // ——— 11 · "e apavorado": do outro lado — três tremendo, as mãos no rosto, recuando ———
    _cena = '11 apavorado'; _foco = ['d5']; _alt = 0.25;
    L = sala(t);
    ladoD(t, 18.95, 20.2, ZS[1], 32); lampGlow(0.9);
    const kk = ease(t, 19.05, 19.35);
    ['d4', 'd5', 'd6'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'medo', blink: false, look: -0.85, sentado: true, lean: 5 * kk, nega: tremor(t, i, 2), ...misturaPose(PEITO2, i === 1 ? { maoBoca: true, ...PEITO } : ROSTO, kk) }, L); });
  } else if (t < 22.25) {
    // ——— 12 · "aí ele mostra as mãos e o lado": Jesus de frente abre as duas palmas em "mãos" (marquinhas suaves) e, em "lado", afasta a túnica do lado ———
    _cena = '12 maos e lado'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = sala(t); lampGlow(0.9);
    closeJ(t, 20.2, 22.25, 3.05, 2.95);
    const km = ease(t, 20.65, 21.1), kl = ease(t, 21.6, 21.95);
    const pj = kl > 0 ? { ...ik(-1, 150, 470), ...ik(1, lerp(450, 372, kl), lerp(470, 560, kl)), palmas: kl > 0.5 ? 'e' : true, marcas: 1, lado: 0.6 * ease(t, 21.85, 22.05) } : { ...misturaPose(SOLTO, MOSTRA, km), marcas: 1 };   // [revisão 057] alvo interpolado
    jesus(t, { e: 'calmo', look: 0, ...pj }, L);
    mesa(t, L, (k, i, lado) => ({ e: 'choque', blink: false, look: -lado * 0.8, ...ROSTO }));
  } else if (t < 23.75) {
    // ——— 13 · "as marcas ali": bem perto — as duas palmas abertas ao lado do rosto, com as marquinhas, e o rosto sereno ———
    _cena = '13 marcas'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus'; _obj = () => ({ nome: 'palmas', alt: palmaAlt() });
    L = sala(t); lampGlow(0.9);
    closeJ(t, 22.25, 23.75, 2.85, 2.75, 34, 1.5, 1.38);
    jesus(t, { e: 'calmo', look: 0, ...MARCAS, marcas: 1 }, L);
    mesa(t, L, (k, i, lado) => ({ e: 'choque', blink: false, look: -lado * 0.8, ...ROSTO }));
  } else if (t < 26.45) {
    // ——— 14 · "pra não ter dúvida nenhuma de que era ele de verdade": de lado — Jesus estende a palma (com a marca) para Pedro, na altura do peito;
    //     Pedro se inclina e olha de perto; em "verdade" Pedro e João se alegram ———
    _cena = '14 de verdade'; _foco = ['jesus', 'pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 23.75, 26.45, (JZ + ZS[1]) / 2, 38, 6.5); lampGlow(0.9);
    const est = ease(t, 23.8, 24.2), ve = ease(t, 25.44, 25.8);
    jesus(t, { e: 'calmo', look: -0.6, ...misturaPose(MOSTRA, PALMA_P, est), marcas: 1 }, L);
    const [xp, zp] = lugar('pedro'), [xj, zj] = lugar('joao'), inc = ease(t, 24.0, 24.6);
    pessoa('pedro', xp, zp, { e: ve > 0.5 ? 'alegre' : 'surprised', blink: false, look: 0.8, sentado: true, lean: 7 * inc * (1 - 0.6 * ve), ...misturaPose(misturaPose(ROSTO, MESA_M, ease(t, 24.0, 24.4)), PEITO, ve) }, L);   // [revisão 057] contínuo
    pessoa('joao', xj, zj, { e: ve > 0.5 ? 'alegre' : 'surprised', blink: false, look: 0.8, sentado: true, lean: 4 * inc, ...misturaPose(misturaPose(ROSTO, MESA_M, ease(t, 24.1, 24.5)), { ...ik(-1, 240, 640), ...PEITO }, ve) }, L);
  } else if (t < 28.2) {
    // ——— 15 · "e aí muda tudo": do outro lado — a luz da sala esquenta devagar; os três baixam as mãos do rosto e os ombros relaxam ———
    _cena = '15 muda tudo'; _foco = ['d5']; _alt = 0.25;
    L = sala(t);
    ladoD(t, 26.45, 28.2, ZS[1], 32); lampGlow(0.9 + 0.1 * calor(t));
    const kk = ease(t, 26.96, 27.6);
    ['d4', 'd5', 'd6'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: kk > 0.5 ? 'surprised' : 'choque', blink: false, look: -0.85, sentado: true, lean: 3 * (1 - kk), ...misturaPose(ROSTO, MESA_M, kk) }, L); });
  } else if (t < 30.3) {
    // ——— 16 · "o medo vai derretendo e vira uma alegria": de frente — a alegria passa de um em um (da cabeceira para o fim da mesa), os braços sobem ———
    _cena = '16 alegria'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    aberto(t, 28.2, 30.3, 4.0, 3.7);
    jesus(t, { e: 'alegre', ...misturaPose(SOLTO, ABRE, ease(t, 28.4, 28.8)) }, L, { esc: true });
    mesa(t, L, (k, i) => { const kk = ease(t, 28.8 + i * 0.22, 29.2 + i * 0.22); return { e: kk > 0.5 ? 'alegre' : 'surprised', blink: false, look: 0, ...misturaPose(MESA_M, VIVA, kk), bob: -0.01 * Math.abs(Math.sin(t * 9 + i)) * kk }; });
  } else if (t < 32.3) {
    // ——— 17 · "que dá até vergonha de lembrar": Pedro e João de perto — rindo; em "vergonha" Pedro fica corado e tapa a boca, sem graça ———
    _cena = '17 vergonha'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 30.3, 32.3, (ZS[0] + ZS[1]) / 2, 28, 5.7, 1.3, 1.0); lampGlow(1);
    const [xp, zp] = lugar('pedro'), [xj, zj] = lugar('joao'), v = ease(t, 30.88, 31.25);
    pessoa('pedro', xp, zp, { e: 'alegre', blink: false, look: 0.3, sentado: true, rubor: v, lean: 3 * v, ...misturaPose(VIVA, { maoBoca: true, ...PEITO_E }, v) }, L);
    pessoa('joao', xj, zj, { e: t < 31.3 ? 'alegre' : 'happy', blink: false, look: 0.7, sentado: true, ...VIVA, bob: -0.01 * Math.abs(Math.sin(t * 8)) }, L);
  } else if (t < 34.1) {
    // ——— 18 · "como tava tenso um minuto antes": de lado — Pedro passa o braço pelo ombro de João, os dois rindo; Jesus sorri à direita ———
    _cena = '18 tenso antes'; _foco = ['pedro', 'joao', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 32.3, 34.1, (JZ + ZS[1]) / 2, 38, 6.5); lampGlow(1);
    jesus(t, { e: 'alegre', look: -0.6, ...misturaPose(SOLTO, ABRE, 0.6) }, L);
    const [xp, zp] = lugar('pedro'), [xj, zj] = lugar('joao'), xp2 = xp + 0.04;   // o cartão de Pedro 0,04 m à frente do de João
    pos('joao', xj, zj); pos('pedro', xp2, zp); cam.updateMatrixWorld();
    pessoa('joao', xj, zj, { e: 'alegre', blink: false, look: 0.6, sentado: true, lean: 2, ...ABRE }, L);
    const ab = ease(t, 32.4, 32.9);
    pessoa('pedro', xp2, zp, { e: 'alegre', blink: false, look: -0.5, sentado: true, lean: -3 * ab, ...misturaPose({ maoBoca: true, ...PEITO_E }, { ...PEITO, ...maoVis('pedro', -1, poseCartao('joao', 360, 470), true) }, ab), rubor: 1 - ab }, L);
    cards.joao.m.renderOrder = 1; cards.pedro.m.renderOrder = 2;
  } else if (t < 36.25) {
    // ——— 19 · "ele repete 'paz pra vocês'": Jesus de frente, mais aberto (corpo inteiro acima da mesa), ergue de novo a mão e fala ———
    _cena = '19 repete paz'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    closeJ(t, 34.1, 36.25, 3.1, 3.0, 34, 1.6, 1.22);
    jesus(t, { e: fala(t, 35.04, 36.1, 'falaCalmo', 'calmo'), look: 0, ...misturaPose(SOLTO, BENCAO, ease(t, 34.4, 34.9)), marcas: 1 }, L);
    mesa(t, L, (k, i, lado) => ({ e: 'alegre', blink: false, look: -lado * 0.8, ...MESA_M }));
  } else if (t < 37.4) {
    // ——— 20 · "e manda a real": de frente, a mesa toda — todos se inclinam para ouvir; Jesus baixa a mão ———
    _cena = '20 manda a real'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    aberto(t, 36.25, 37.4, 3.9, 3.7);
    jesus(t, { e: fala(t, 36.3, 37.3, 'falaCalmo', 'calmo'), ...misturaPose(BENCAO, ABRE, ease(t, 36.3, 36.7)), marcas: 1 }, L, { esc: true });
    mesa(t, L, (k, i, lado) => ({ e: 'focus', blink: false, look: -lado * 0.8, lean: lado * -4 * ease(t, 36.3, 36.8), ...MESA_M }));
  } else if (t < 39.15) {
    // ——— 21 · "assim como eu fui enviado": Jesus de perto põe a mão no peito em "eu"; em "enviado" uma luz suave acende ATRÁS e acima dele (o Pai, só luz) ———
    _cena = '21 enviado'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    closeJ(t, 37.4, 39.15, 2.8, 2.7, 34, 1.55, 1.38);
    jesus(t, { e: fala(t, 37.4, 39.0, 'falaCalmo', 'calmo'), ...misturaPose(ABRE, PEITO, ease(t, 37.9, 38.25)), marcas: 1 }, L);
    { const [x, z] = jesusEm(t), C = atras(V3(x, 2.2, z), 0.45), k = ease(t, 38.4, 39.1); glow(C.x, C.y, C.z, 1.3, 0.45 * k, 2.6); glow(C.x, C.y + 0.4, C.z, 0.7, 0.35 * k, 1.6); }
    mesa(t, L, (k, i, lado) => ({ e: 'focus', blink: false, look: -lado * 0.8, ...MESA_M }));
  } else if (t < 40.75) {
    // ——— 22 · "agora é vocês que vão": de lado — Jesus abre a palma para Pedro e João em "vocês" e, em "vão", ergue o braço para o alto e para fora
    //     (por cima, longe do rosto de Pedro); os dois assentem ———
    _cena = '22 voces vao'; _foco = ['jesus', 'pedro', 'joao']; _alt = 0.25; _prot = 'jesus';
    L = sala(t);
    ladoE(t, 39.15, 40.75, (JZ + ZS[1]) / 2, 38, 6.5); lampGlow(1);
    const vc = ease(t, 39.45, 39.8), va = ease(t, 40.1, 40.45);
    jesus(t, { e: fala(t, 39.2, 40.7, 'falaCalmo', 'calmo'), look: -0.7, ...misturaPose(misturaPose(PEITO, PALMA_P, vc), VAI, va), marcas: 1 }, L);
    ['pedro', 'joao'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: va > 0.5 ? 'corajoso' : 'focus', blink: false, look: 0.8, sentado: true, ...MESA_M, aceno: aceno(t, 40.3 + i * 0.12) }, L); });
  } else if (t < 42.45) {
    // ——— 23 · "tipo passando o bastão": 23a (até 41,65) Jesus atravessa o quadro andando até Pedro; 23b mais perto — Pedro ergue a mão e, em "bastão",
    //     Jesus pousa a mão sobre a dele, à altura do peito, abaixo do queixo; Pedro assente, firme ———
    const b23 = t >= 41.62;
    _cena = b23 ? '23b bastao maos' : '23a bastao anda'; _foco = ['jesus', 'pedro']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    // (ladoE desconta 0,12 do centro: os centros reais são -4,78 e -4,585)
    if (!b23) ladoE(t, 40.75, 41.62, -4.66, 33, 5.3, 1.35, 1.05);
    else ladoE(t, 41.62, 42.45, -4.465, 28, 4.8, 1.3, 0.95);
    lampGlow(1);
    const [xp, zp] = lugar('pedro'), [jx, jz] = jesusEm(t);
    pos('pedro', xp, zp); pos('jesus', jx, jz); cam.updateMatrixWorld();
    const ENC = V3(SX - 0.62, 0.75, -4.56), kp = ease(t, 41.5, 41.8), kj = ease(t, 41.65, 41.95);
    pessoa('pedro', xp, zp, { e: 'corajoso', blink: false, look: 0.8, sentado: true, ...misturaPose(MESA_M, { ...ik(-1, 250, 640), ...maoVis('pedro', 1, ENC, true, true), palmas: 'd' }, kp), aceno: aceno(t, 42.0, 0.45, 6) }, L);
    jesus(t, { e: 'calmo', look: -0.8, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...maoVis('jesus', -1, ENC.clone().add(V3(0, 0.03, 0)), false, true) }, kj), marcas: 1 }, L);
    cards.pedro.m.renderOrder = 1; cards.jesus.m.renderOrder = 2;
  } else if (t < 43.85) {
    // ——— 24 · "e o mais doido?": de frente — Jesus volta andando para a cabeceira; todos se inclinam, curiosos ———
    _cena = '24 mais doido'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    aberto(t, 42.45, 43.85, 3.9, 3.7);
    jesus(t, { e: 'calmo', look: 0, ...SOLTO }, L, { esc: true });
    mesa(t, L, (k, i, lado) => ({ e: 'confuso', blink: false, look: -lado * 0.8, lean: -lado * 4 * ease(t, 42.6, 43.1), ...MESA_M }));
  } else if (t < 45.3) {
    // ——— 25 · "ele sopra em cima deles": Jesus de frente; em "sopra" faz bico e sopra — as luzinhas nascem na boca, ficam um instante e saem
    //     para baixo e para os lados (nunca por cima do nariz) ———
    _cena = '25 sopra'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = sala(t); lampGlow(1);
    closeJ(t, 43.85, 45.3, 3.05, 2.95);
    const inspira = ease(t, 43.9, 44.12), sopra = ease(t, 44.12, 44.3);
    jesus(t, { e: t >= 44.12 && t < 45.0 ? 'sopra' : 'calmo', lean: -2 * inspira * (1 - sopra) + 3 * sopra, ...misturaPose(SOLTO, ABRE, ease(t, 43.9, 44.3)), marcas: 1 }, L);
    mesa(t, L, (k, i, lado) => ({ e: 'focus', blink: false, look: -lado * 0.8, ...MESA_M }));
    sopro(t);
  } else if (t < 46.35) {
    // ——— 26 · "deles e diz": de lado, Pedro e João de perto — as luzinhas chegam pela direita (do lado de Jesus) e pousam no peito, acima do tampo;
    //     acende um brilho quente atrás do peito; eles levam a mão ao peito e sorriem ———
    _cena = '26 recebem'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 45.3, 46.35, (ZS[0] + ZS[1]) / 2, 30); lampGlow(1);
    ['pedro', 'joao'].forEach(k => { const [x, z, , i] = lugar(k), n = TODOS.indexOf(k), kk = PEITO_K(t, n);
      pessoa(k, x, z, { e: kk > 0.5 ? 'alegre' : 'surprised', blink: false, look: 0.8, sentado: true, ...misturaPose(MESA_M, PEITO, kk) }, L); });
    sopro(t); peitos(t, ['pedro', 'joao']);
  } else if (t < 48.2) {
    // ——— 27 · "'recebam o Espírito Santo'": de lado (pela esquerda) — Jesus abre as palmas para eles e fala; dois da fileira, com a luz no peito, sorriem ———
    _cena = '27 recebam'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = sala(t);
    ladoD(t, 46.35, 48.2, (JZ + ZS[1]) / 2, 38, 6.5, 1.45, 1.15); lampGlow(1);
    jesus(t, { e: fala(t, 46.4, 48.1, 'falaCalmo', 'calmo'), look: 0.6, ...MOSTRA, marcas: 1 }, L);
    ['d4', 'd5'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'alegre', blink: false, look: -0.8, sentado: true, ...PEITO }, L); });
    peitos(t, ['d4', 'd5']);
  } else if (t < 51.35) {
    // ——— 28 · "quem eles perdoarem vai ser perdoado": de lado — o vizinho, triste e de cabeça baixa; em "perdoarem" João estende a mão por cima da mesa,
    //     ele aceita; em "perdoado" os dois sorriem ———
    _cena = '28 perdoam'; _foco = ['joao', 'd1']; _alt = 0.25; _prot = 'joao';
    L = sala(t);
    const [xj, zj] = lugar('joao'), [x1, z1] = lugar('d1');
    ladoE(t, 48.2, 51.35, (zj + z1) / 2, 28, 5.7, 1.3, 1.0); lampGlow(1);
    pos('joao', xj, zj); pos('d1', x1, z1); cam.updateMatrixWorld();
    const meio = V3(xj + 0.12, 0.7, (zj + z1) / 2), kp = ease(t, 49.6, 50.1), kd = ease(t, 49.9, 50.35), ok = t >= 50.56;
    pessoa('joao', xj, zj, { e: ok ? 'alegre' : 'calmo', blink: false, look: 0.8, sentado: true, ...misturaPose(MESA_M, { ...ik(-1, 250, 640), ...maoVis('joao', 1, V3(xj + 0.12, 0.6, zj - 0.12).lerp(meio, kp), true) }, ease(t, 49.6, 49.75)) }, L);
    pessoa('d1', x1, z1, { e: ok ? 'alegre' : 'sad', blink: false, look: lerp(0.2, -0.8, ease(t, 49.7, 50.0)), sentado: true, lean: 6 * (1 - ease(t, 49.8, 50.4)), ...misturaPose(MESA_M, { ...ik(1, 350, 640), ...maoVis('d1', -1, V3(x1 + 0.12, 0.6, z1 + 0.12).lerp(meio.clone().add(V3(0, 0.02, 0)), kd), true) }, ease(t, 49.85, 50.0)) }, L);
    cards.joao.m.renderOrder = 1; cards.d1.m.renderOrder = 2;
    peitos(t, ['joao', 'd1']);
  } else if (t < 53.65) {
    // ——— 29 · "e quem segurarem, fica retido": do outro lado — três sérios, a mão no peito, assentem firme em "segurarem" e em "retido" ———
    _cena = '29 retido'; _foco = ['d5']; _alt = 0.25;
    L = sala(t);
    ladoD(t, 51.35, 53.65, ZS[1], 32); lampGlow(1);
    ['d4', 'd5', 'd6'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'firme', blink: B(i + 40), look: -0.8, sentado: true, ...PEITO, aceno: aceno(t, 51.7 + i * 0.08, 0.6, 7) + aceno(t, 52.78 + i * 0.08, 0.6, 7) }, L); });
    peitos(t, ['d4', 'd5', 'd6']);
  } else if (t < 55.3) {
    // ——— 30 · "e eu fico pensando como um": de lado — todos com a luz no peito; Pedro e João se levantam (animado) e se viram para a porta, decididos ———
    _cena = '30 levantam'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t);
    ladoE(t, 53.65, 55.3, ZS[1], 32); lampGlow(1);
    const lev = ease(t, 53.85, 54.45), vira = ease(t, 54.5, 54.85);
    ['pedro', 'joao'].forEach((k, i) => { const [x, z] = lugar(k); pessoa(k, x, z, { e: 'corajoso', blink: false, look: lerp(0.2, -0.9, vira), sentado: 1 - lev, lean: 5 * Math.sin(Math.PI * lev), ...misturaPose(MESA_M, SOLTO, lev) }, L); });
    { const [x, z] = lugar('d1'); pessoa('d1', x, z, { e: 'alegre', blink: false, look: 0.6, sentado: true, ...MESA_M }, L); }
    peitos(t, ['pedro', 'joao', 'd1']);
  } else if (t < 57.0) {
    // ——— 31 · "lugar fechado por medo pode": a porta trancada; Pedro e João, já de pé junto dela, olham a tranca; Pedro estende a mão para ela ———
    _cena = '31 lugar fechado'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t); lampGlow(1);
    portaCam(t, 55.3, 57.0, 2.3, 2.2, SX, 52, SX);
    pos('pedro', SX + 0.72, PZ - 0.85); cam.updateMatrixWorld();
    pessoa('pedro', SX + 0.72, PZ - 0.85, { e: 'focus', blink: false, look: -0.6, armL: 0.3, bendL: -0.3, ...misturaPose(SOLTO, maoVis('pedro', 1, V3(SX + 0.6, 0.92, PZ - 0.36)), ease(t, 56.4, 56.9)) }, L);
    pessoa('joao', SX - 0.72, PZ - 0.9, { e: 'focus', blink: false, look: 0.6, ...SOLTO }, L);
    peitos(t, ['pedro', 'joao']);
  } else {
    // ——— 32 · "em segundos, virar o começo de uma vida completamente nova": Pedro tira a tranca e a encosta na parede; em "virar" a porta abre e uma luz
    //     dourada entra devagar; Pedro e João sorriem ———
    _cena = '32 vida nova'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = sala(t); lampGlow(1);
    portaCam(t, 57.0, 61.25, 2.2, 2.0, SX, 52, SX);
    // [revisão 057] a trave: desliza pelos suportes (k1), vem para a FRENTE de Pedro (z = PZ - 1,0) sem subir (by ≤ 1,15, bx ≤ SX + 1,05) e, já descendo,
    // é encostada inclinada na parede ao lado da porta (destino físico); a mão a acompanha sem troca por limiar
    const k1 = ease(t, 57.15, 57.55), k2 = ease(t, 57.55, 57.85), k3 = ease(t, 57.8, 58.1);
    const bx = SX + 1.0 * k1 + 0.05 * k2 + 0.2 * k3, by = 0.92 - 0.02 * k2 - 0.28 * k3, bz = PZ - 0.3 - 0.7 * k2 + 0.6 * k3, rz = 1.25 * k3;
    TRANCA.position.set(bx, by, bz); TRANCA.rotation.z = rz;
    const abre = ease(t, 58.35, 59.8), luz = ease(t, 58.4, 60.6);
    PORTA.rotation.y = 1.05 * abre; PORTA.updateMatrixWorld(true);
    LUZ_FORA.intensity = 2.0 * luz;
    glow(SX, 1.15, PZ - 0.2, 2.4, 0.3 * luz);
    pos('pedro', SX + 0.72, PZ - 0.85); cam.updateMatrixWorld();
    const pega = V3(bx - 0.3 * Math.cos(rz), by - 0.3 * Math.sin(rz), bz - 0.06);                      // o punho de Pedro na trave
    const mTrave = maoVis('pedro', 1, pega.lerp(V3(SX + 1.2, 0.6, PZ - 0.5), ease(t, 57.6, 58.1)));
    const mPorta = maoVis('pedro', 1, PORTA.localToWorld(V3(PW - 0.1, 1.0, -0.06)));                  // a borda da folha (acompanha os primeiros ~0,4 rad)
    const pm = misturaPose(misturaPose(mTrave, mPorta, ease(t, 58.1, 58.35)), PALMA_D, ease(t, 58.8, 59.2));
    const Lp = mixc(L, '#ffe2b0', luz * 0.45);
    pessoa('pedro', SX + 0.72, PZ - 0.85, { e: t >= 58.2 ? 'alegre' : 'focus', blink: false, look: lerp(-0.6, -0.2, luz), armL: 0.3, bendL: -0.3, ...pm }, Lp);
    pessoa('joao', SX - 0.72, PZ - 0.9, { e: t >= 58.4 ? 'alegre' : 'focus', blink: false, look: lerp(0.6, 0.2, luz), ...misturaPose(SOLTO, ABRE, ease(t, 58.5, 59.1)) }, Lp);
    peitos(t, ['pedro', 'joao']);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); LUZES.forEach(m => m.visible = false); }
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoMedio(); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
