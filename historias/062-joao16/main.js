// 062 · João 16 — "o Espírito da verdade" (narração 059_joao-16-espirito-da-verdade.mp3, 53,04 s; a última palavra termina em 53,12) — estilo Cartoon 3D.
// Sem texto, letras ou números. Sem clarão: toda luz sobe em rampa (brilho médio ≤ 30 em 0,5 s e ≤ 215). Deus Pai e o Espírito só como LUZ, nunca um disco (regra 28):
// colunas de luz que descem de FORA do quadro, atrás e ao lado das pessoas. O Pai = luz dourada; o Espírito = luz branco-azulada; a "mensagem" = um fio de contas de luz.
// Base: 049-joao14 (sala da ceia, mesa vista do alto, ladoE/ladoD, close de Jesus, 3/4, caminho de luz em x = -200). A AUDIT é a auditoria() de 064-rute, copiada inteira,
// com as regras próprias da 062 (mesa, luz divina, fala, regra 39). toon2.js = o de 064-rute. misturaPose interpola o ALVO da mão (regra 5), não os ângulos.
// A narração cobre João 16:12-15 (não fala da mulher que dá à luz nem de "eu venci o mundo": o vídeo segue a narração palavra por palavra).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 53.84;   // [049 revisão] até o último quadro do mp4 (áudio + respiro): a câmera do plano final anda até o fim, sem congelar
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


// ——— A SALA DA CEIA (x = 400): paredes, janela com a noite, mesa comprida, pães, copos, tigela, lamparinas ———
const SX = 400, MZ0 = -4.65, MZ1 = -0.15, MW = 0.92, MH = 0.56;
const SEAT = { jesus: [0, -5.0] };
let TAMPO = null;
const TOALHA = [];   // [revisão v63 · 6] a toalha escurece nos planos do alto (#b88a5a): o fio de luz não sumia no creme   // [062 refeito] o tampo principal (sem a cabeceira, que fica sob Jesus de propósito): entra em OBST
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
  TAMPO = add(scene, new THREE.Mesh(box(MW, 0.08, ml), toon('#8a5a34')), SX, MH - 0.04, mz, 0.03);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) add(scene, new THREE.Mesh(box(0.08, MH - 0.08, 0.08), toon('#6a4228')), SX + dx * (MW / 2 - 0.08), (MH - 0.08) / 2, mz + dz * (ml / 2 - 0.1), 0.02);
  TOALHA.push(add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, ml - 0.1), toon('#f2ead8')), SX, MH + 0.005, mz, 0));
  // [032] a cabeceira continua sob Jesus (de lado, o tampo esconde as pernas dele) e uma saia de pano nos lados compridos
  add(scene, new THREE.Mesh(box(MW, 0.08, 0.75), toon('#8a5a34')), SX, MH - 0.04, MZ0 - 0.32, 0);
  TOALHA.push(add(scene, new THREE.Mesh(box(MW - 0.1, 0.01, 0.75), toon('#f2ead8')), SX, MH + 0.005, MZ0 - 0.32, 0));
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
const parL = toon('#e2c27e', { emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0.06 });   // [revisão v63 · 10] planos externos ≤ 175   // [062] creme mais quente: o topo do quadro na cena 14 não fica sem cor (regra 33)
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
  scene.add(new THREE.Mesh(g, toon('#d8c592', { side: THREE.DoubleSide })));
  for (let s = 0.3; s < CL - 0.2; s += 1.0) { const P = CURVA.getPointAt(s / CL), mat = toon('#fff0c8', { emissive: new THREE.Color('#ffc860'), emissiveIntensity: 0.6 });   // [revisão v63 · 7] passo 1,0
    const m = add(scene, new THREE.Mesh(cil(0.3, 0.32, 0.06, 14), mat), P.x, 0.05, P.z, P.z < -1.5 ? 0 : 0.02); m.scale.set(1.2, 1, 0.6); m.rotation.y = rnd(s * 7) * 3; PEDRAS.push({ m, s }); }   // distantes sem contorno; scale.z 0,6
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
function caminhoLuz(f) { for (const p of PEDRAS) { const k = clamp(f(p.s)); p.m.material.emissiveIntensity = lerp(0.0, 0.7, k); p.m.material.color.set(mixc('#a89878', '#fff2cc', k)); } }
function janelasCeu(f) { CEU_JAN.forEach((m, i) => m.material.color.set(mixc('#6a5040', '#f2c868', clamp(f(m.userData.o, i))))); }
function flores(f) { for (const F of FLORES) { const k = clamp(f(F.s, F.i)); F.g.visible = k > 0.01; F.g.scale.setScalar(1.35 * Math.max(0.01, sm(k))); } }

// ——— brilhos aditivos (pools): q = quente (lamparinas, peito, contas douradas), b = branco (contas do fio, peito do Espírito),
//     p = luz do PAI (coluna dourada), e = luz do ESPÍRITO (coluna branco-azulada). Só p e e são "luz divina" (regra 28 na AUDIT). ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
const _gi = { q: 0, b: 0, p: 0, e: 0 };
let _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] luz divina = COLUNA que desce de FORA do quadro: peças alongadas (sy ≥ 3·s) e uma poça achatada embaixo; nunca uma peça redonda no quadro
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);            // o miolo, fino e comprido
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);                 // a poça no chão (achatada)
}
// o fio de luz (a "mensagem"): contas pequenas andando sempre pela curva; k = até onde o fio já chegou (0..1). Entram em _parts (AUDIT de partícula no rosto)
// [revisão v63] nome ≠ null: o fio é uma TRANSFERÊNCIA da metáfora (Pai → Jesus → Espírito → eles) e entra na AUDIT (contas à vista ≥ 60% e destino no quadro)
let _fios = [];
function fio(tipo, curva, t, k, o = 1, n = 14, vel = 0.5, s = 0.13, nome = null) {
  if (o <= 0.001 || k <= 0.001) return;
  const reg = nome ? { nome, contas: [], destino: curva.getPointAt(1) } : null; if (reg) _fios.push(reg);
  const pos = []; for (let i = 0; i < n; i++) pos.push((i / n + t * vel) % 1); if (k < 1) pos.push(k);
  let ponta = null;
  for (const u of pos) { if (u > k) continue; const P = curva.getPointAt(u), m = glowT(tipo, P.x, P.y, P.z, s * (u === k ? 1.35 : 1), o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); if (reg) reg.contas.push(m); if (u === k) ponta = m; } }
  if (k >= 1) { const P = curva.getPointAt(1); ponta = glowT(tipo, P.x, P.y, P.z, s * 1.35, o * 0.9); if (ponta) { _parts.push(['fio', ponta]); if (reg) reg.contas.push(ponta); } }   // [regra 32] a conta da frente fica no destino depois que chega
  return ponta;
}
const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal');
const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave na palavra (≥0,5 s: nunca pisca)

// ——— personagens (Jesus e os onze; Judas já saiu, João 13:30) ———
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
};
const HD = { jesus: 2.5, tome: 2.0, pedro: 2.2, filipe: 2.0, joao: 2.2, tiago: 1.6 };
const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
// ponto ATRÁS do cartão (afastado da câmera): onde o fio entra no peito ou na mão sem passar na frente do corpo
const frente = (P, d = 0.05) => atras(P, -d);   // [revisão v63] destino das contas: À FRENTE do cartão, nunca atrás
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto. tipo 'q' = quente, 'b' = branca (o Espírito)
function glowPeito(k, o, s = 0.9, v = 560, tipo = 'q') { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT(tipo, P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }   // [055/064] dono do glow: AUDIT de auréola
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
// ik de 049: cotovelo dobrando para fora, mas nunca acima do ombro (lição 029)
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · 062 refeito] interpola o ALVO da mão (o punho no cartão), nunca os ângulos: a mão anda em linha reta de A até B e o ik resolve o braço a cada quadro.
// Palmas/dedo do destino só aparecem depois da metade do caminho.
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
// ik com o RAMO escolhido (s = +1 / −1): o mesmo cálculo do ik(), sem a escolha automática do cotovelo
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
// de que ramo é uma pose parada (a solução mais próxima dos ângulos dela)
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// Mesmo ramo nas duas pontas: a mão anda em linha reta de A até B. Ramos diferentes (cotovelo para fora na mesa, para dentro na palma aberta):
// a mão passa por W, o ponto de braço ESTICADO entre as duas direções, onde os dois ramos coincidem, e o braço não dá salto.
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.concha) o.concha = P.concha; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };                     // mãos pousadas no tampo
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 372, 505) };                      // [regra 4] sentado: a mão direita no peito (v ≈ 505), ao lado da barba
// [062 · regra 4] mão no MEIO do peito para os discípulos (sem barba longa): o alvo fica a ~0,1 m do ombro para dentro, e o cotovelo cai PARA FORA e para baixo.
// Em 49,0 s o PEITO antigo (372, 505), colado no ombro, dobrava o braço para o lado e o cotovelo de João entrava em Pedro. A mão sai do lado de FORA do par:
// Pedro (à direita na tela) usa a direita e João (à esquerda) usa a esquerda.
const PEITO_D = { ...ik(-1, 250, 640), ...ikRamo(1, 330, 505, 1) };            // cotovelo em (430, 567)
const PEITO_E = { ...ikRamo(-1, 280, 505, -1), ...ik(1, 350, 640) };           // cotovelo em (179, 570)
// [revisão v63 · 5] Jesus: a mão no peito ABAIXO da barba (v 585), palma à vista; o PEITO antigo (372, 505) sumia sob a barba
const PEITO_J = { ...ik(-1, 250, 640), ...ik(1, 360, 585), palmas: 'd' };
// [revisão v63 · 2/3, regra 32] RECEBER: as duas mãos juntas em concha, palmas PARA CIMA, acima do tampo (toon2 p.concha)
const CONCHA = { ...ik(-1, 262, 545), ...ik(1, 338, 545), concha: true };
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 505) };                 // de pé: a mão direita no peito
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };       // a mão direita aberta para quem está à direita na tela
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };       // a mão esquerda aberta para a esquerda
const PALMA_ALTA = { ...ik(-1, 250, 640), ...ik(1, 470, 525), palmas: 'd' };    // a mão direita aberta, um pouco mais alta (recebe a luz), longe da cabeça
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };     // sentado: as duas mãos abertas acima do tampo
const PALMAS_L = { ...ik(-1, 100, 545), ...ik(1, 500, 545), palmas: true };     // "tanta coisa": as duas mãos bem abertas
const NAO = { ...ik(-1, 250, 640), ...ik(1, 370, 520), palmas: 'd' };           // [regra 3] "não": a palma à frente do peito, nunca acima do ombro
const APONTA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 520), dedo: true };   // [revisão v63 · 8] braço mais esticado para Jesus   // curto: o dedo fica à vista, antes do cartão de quem está na frente       // o dedo da mão direita apontando para a direita da tela
const ESPANTO_P = { ...ik(-1, 230, 590), ...ik(1, 370, 590), palmas: true };   // [revisão v63 · 13] mais baixo e junto ao corpo    // de pé: palmas abertas à frente do peito (maravilha)
const B = (t, s) => blinkAt(t, s);
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 });
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— os lugares à mesa: Tomé ao lado de Jesus à esquerda; Filipe ao lado de Jesus à direita ———
const ESQ = ['tome', 'pedro', 'joao', 'd2', 'd3', 'd4'], DIR = ['filipe', 'tiago', 'd5', 'd6', 'd7'], ZS = [-4.3, -3.68, -3.06, -2.44, -1.82, -1.2];
ESQ.forEach((k, i) => SEAT[k] = [-0.8, ZS[i]]); DIR.forEach((k, i) => SEAT[k] = [0.8, ZS[i]]);
const TODOS = ['jesus', ...ESQ, ...DIR];
const OLHA = { tome: 0.6, pedro: 0.5, joao: 0.4, d2: 0.3, d3: 0.3, d4: 0.2, filipe: -0.6, tiago: -0.5, d5: -0.4, d6: -0.3, d7: -0.3 };
function mesa(t, L, f = () => ({}), so = null) {
  [...ESQ, ...DIR].forEach((k, i) => {
    if (so && !so.includes(k)) return;
    const [dx, z] = SEAT[k];
    pessoa(k, SX + dx, z, { e: 'calmo', blink: B(t, i + 20), look: OLHA[k], sentado: true, ...MESA_M, ...f(k, i) }, L, _aberto && (k === 'd4' || k === 'd7') ? -0.12 : 0);
  });
}
const J = () => SEAT.jesus[1];
const zS = k => SEAT[k][1], xS = k => SX + SEAT[k][0];
// [revisão v63 · 11] planos a dois: cada um se afasta 0,12 m do outro ao longo da mesa (as cabeças não colam); no plano com Jesus, o vizinho (atrás) fica com ESC 0,95
const _afasta = {};
const zP = k => zS(k) + (_afasta[k] || 0);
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
const CASA = [];      // [revisão v63 · 14] as peças da casa de luz: no plano 09 a ala entrava pela borda direita
scene.traverse(o => { if (!o.isMesh || o.parent !== scene || Math.abs(o.position.x - HX2) >= 9 || o.position.z >= HZ2 + 3 || o.position.z <= HZ2 - 4) return; const sz = new THREE.Box3().setFromObject(o).getSize(V3(0, 0, 0)); if (Math.max(sz.x, sz.z) < 14) CASA.push(o); });   // sem o chão (150 m)
const JAN_MOLD = [];  // [revisão v63 · 14] a janela da sala inteira (moldura, vidro, lua, estrelas, travessa): no 3/4 a moldura virava uma "quina" escura no alto
scene.traverse(o => { if (o.isMesh && o.parent === scene && Math.abs(o.position.x - (SX + 1.7)) < 0.8 && Math.abs(o.position.y - 2.45) < 0.8 && o.position.z < -5.9) JAN_MOLD.push(o); });
const JAN_SALA = [];
scene.traverse(o => { if (o.isMesh && o.material.isMeshBasicMaterial && !o.material.transparent && Math.abs(o.position.z + 6.045) < 0.02 && o.position.x > SX + 1.2 && o.position.x < SX + 2.2) JAN_SALA.push(o); });
function janelaSala(dia) { JAN_SALA.forEach(o => { if (o.geometry.type === 'PlaneGeometry') o.material.color.set(dia ? '#9ac8ee' : '#16204a'); else o.visible = !dia; }); }
// a parede esquerda da sala (some nos planos de lado, em que a câmera fica do lado de fora)
let PAREDE_E, PAREDE_D; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && o.geometry.parameters.depth === 14) { if (Math.abs(o.position.x - (SX - 3.35)) < 0.01) PAREDE_E = o; if (Math.abs(o.position.x - (SX + 3.35)) < 0.01) PAREDE_D = o; } });
// [049] os nichos das paredes de lado somem junto com a parede (senão ficam soltos na frente da lente)
const NICHO_D = [], NICHO_E = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && o.position.y > 1.8 && o.position.y < 2.3 && Math.abs(o.position.z + 2.7) < 2.2) { if (Math.abs(o.position.x - (SX + 3.17)) < 0.12) NICHO_D.push(o); if (Math.abs(o.position.x - (SX - 3.17)) < 0.12) NICHO_E.push(o); } });
const TETO = []; scene.traverse(o => { if (o.isMesh && o.position.y > 4.2 && o.position.y < 4.7 && Math.abs(o.position.x - SX) < 4) TETO.push(o); });
const ABERTO0 = [SX, 6.6, 2.6];   // [049 revisão] a 4,6 m/fov 38 as fileiras se tapavam e as pontas cortavam (AUDIT): fica a 6,6 m
// as lamparinas do tampo somem nos planos abertos (de cima, a chama virava mancha no meio da mesa)
const LAMP_MESA = []; scene.traverse(o => { if (o.isMesh && o.parent === scene && Math.abs(o.position.x - SX - 0.035) < 0.06 && (Math.abs(o.position.z + 3.0) < 0.01 || Math.abs(o.position.z + 1.4) < 0.01) && o.position.y < MH + 0.2) LAMP_MESA.push(o); });
let _aberto = false;
function aberto(t, a, b, p0 = ABERTO0, p1 = [SX, 6.45, 2.3]) { _aberto = true; TOALHA.forEach(o => o.material.color.set('#b88a5a')); TETO.forEach(o => o.visible = false); LAMP_MESA.forEach(o => o.visible = false); camMove(t, a, b, p0, p1, [SX, 0.55, -2.7], [SX, 0.55, -2.7], 42); }
// close de Jesus: mira alta, e a mesa da frente limpa (sem pães e copos maiores que os dele)
const MESA_OBJS = [];
scene.traverse(o => { if (o.isMesh && o.parent === scene && o.geometry.type !== 'BoxGeometry' && Math.abs(o.position.x - SX) < 0.42 && o.position.y > MH - 0.02 && o.position.y < MH + 0.2 && o.position.z > -4.45 && o.position.z < 0) MESA_OBJS.push(o); });
let MESA_LIMPA = false;
function limpaMesa(on) { MESA_LIMPA = on; MESA_OBJS.forEach(o => o.visible = !on); }

const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#ffd8a8', ki: 1.3, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  ceu: { top: '#3a78d6', hor: '#9fc8ec', hs: '#fff6e6', hg: '#a89a70', hi: 1.3, kc: '#fff0d0', ki: 1.1, luz: '#fffaf0', fog: '#ffe8c8', nuv: '#ffffff' },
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
function salaLuz(k = 1) { LAMPS.forEach((l, i) => l.intensity = (i === 2 ? 1.2 : 1.6) * k); }
let _lamp = 0; const lampGlow = (k = 1) => { _lamp = k; };   // [049] desenhado no fim do quadro, depois de a câmera esconder (ou não) as paredes
const lampGlowAgora = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!((MESA_LIMPA || _aberto) && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };   // [049] sem brilho solto onde a parede sumiu

// ——— câmera ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// [regra 9] planos de lado, sempre do lado OPOSTO da fileira (o tampo fica entre a câmera e quem está sentado), câmera nivelada na altura c.
// T = meia-altura visível no plano da fileira. Conta: o tampo (0,56 m) fica em ≤ 15% de baixo se c ≥ 0,56 + 0,7·T; a cabeça (1,40 m sentado) fica acima de 40% se c ≤ 1,40 + 0,2·T.
// sd = +1: câmera em +x, vê a fileira da esquerda (Tomé, Pedro, João…; na tela, Jesus à DIREITA); sd = −1: câmera em −x, fileira da direita (Filipe, Tiago…; Jesus à ESQUERDA)
function lado(sd, t, a, b, zc, T = 1.5, c = 1.66, D = 5.5, dz = 0, push = 0.25) {
  if (sd > 0) { PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); } else { PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false); }
  const xr = SX - 0.8 * sd, fov = 2 * Math.atan(T / D) * 180 / Math.PI;
  camMove(t, a, b, [xr + sd * D, c, zc + dz], [xr + sd * (D - push), c, zc + dz], [xr, c, zc], [xr, c, zc], fov);
}
// plano a dois Jesus + vizinho: Jesus fica 0,8 m mais perto da lente. Conta (D = 7,5; T = 1,54 na fileira, 1,37 em Jesus): meia-largura em Jesus 0,77 ≥ 0,29 + 0,45;
// no vizinho 0,87 ≥ 0,41 + 0,45; tampo do vizinho 0,5 + (0,56 − 1,655)/3,08 = 14%; cabeça de Jesus 0,5 + (1,40 − 1,655)/2,74 = 41%
const ZDOIS = () => J() + 0.29;
const dois = (sd, t, a, b, dz = 0, T = 1.56, c = 1.665) => lado(sd, t, a, b, ZDOIS(), T, c, 7.5, dz, 0.05);
// [revisão v63 · 11] o afastamento possível em cada plano a dois: o lateral nivelado só comporta T ≤ 1,66 (tampo ≤ 15% e cabeça ≥ 40%), e os pares já ocupavam 95–99% da largura
const AFASTA_DOIS = 0.03;
// close de Jesus na cabeceira, por cima da mesa vazia: mira 1,3 (o tampo fica em ≤ 15% de baixo; lição 027)
function closeJ(t, a, b, d0 = -2.3, d1 = -2.45, fov = 38, mira = 1.32) { limpaMesa(true); camMove(t, a, b, [SX, 1.58, d0], [SX, 1.58, d1], [SX, mira, J()], [SX, mira, J()], fov); }
// 3/4 pela esquerda da mesa (ângulo claramente diferente do close de frente)
function tresQ(t, a, b, fov0 = 40, fov1 = 40) { limpaMesa(true); JAN_MOLD.forEach(o => o.visible = false); camMove(t, a, b, [SX - 0.6, 1.55, -2.1], [SX - 0.55, 1.55, -2.3], [SX, 1.38, J()], [SX, 1.38, J()], fov0, fov1); }

// ——— AUDIT: a auditoria() de 064-rute copiada INTEIRA (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…). ———
const CITA = [
  [0.08, 2.40, ['jesus']],          // "Jesus virou pra galera e mandou um"
  [6.64, 8.52, ['jesus']],          // "tipo assim, ele viu na hora"
  [11.76, 13.88, ['jesus']],        // "ele prometeu que depois ia chegar o"
  [28.88, 32.08, ['jesus']],        // "Jesus fala que isso tudo ia acabar apontando pra ele"
  [32.08, 35.64, ['jesus']],        // "o que o Espírito ia entregar pra eles vinha dele mesmo"
  [35.64, 39.56, ['jesus']],        // "e aí ele solta a bomba: tudo que é do Pai é meu"
  [42.24, 45.20, ['jesus']],        // "do Pai pra Jesus, e de Jesus pro Espírito"
];
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const OBST = [{ o: 'mesa', m: TAMPO }];    // [045/048] objetos sólidos: ninguém dentro do tampo (a cabeceira sob Jesus fica fora, de propósito)
const GLOWS = [...POOLS.q, ...POOLS.b];   // [055] glows que podem ter dono (glowPeito marca userData.dono)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
const MESA_BOX = new THREE.Box3(V3(SX - MW / 2 - 0.03, 0, MZ0 - 0.72), V3(SX + MW / 2 + 0.03, MH, MZ1));
// o ponto (no mundo) está escondido atrás de algum cartão visível mais perto da câmera?
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
// [regra 9] o raio câmera → colo (x, 0,3, z) de quem está sentado corta a mesa antes de chegar nele?
function tampoNaFrente(P) { const C = cam.position, alvo = V3(P.x, 0.3, P.z), dir = alvo.clone().sub(C), len = dir.length(), hit = new THREE.Ray(C.clone(), dir.normalize()).intersectBox(MESA_BOX, V3()); return !!hit && C.distanceTo(hit) <= len; }
function auditoria() {
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = FIG.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1 && cam.position.distanceTo(Hm) < cam.position.distanceTo(Fw) - 0.05) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    // [055] glow preso a esta pessoa: não passa do topo da cabeça na projeção
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const hs = 0.7 * g.scale.y / 2, gy = proj(g.position.x, g.position.y + hs, g.position.z)[1];
      const gx0 = proj(g.position.x - 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z - 0.7 * g.scale.x / 2 * az)[0], gx1 = proj(g.position.x + 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z + 0.7 * g.scale.x / 2 * az)[0];
      const hx0 = proj(T.x - fr * ax, T.y, T.z - fr * az)[0], hx1 = proj(T.x + fr * ax, T.y, T.z + fr * az)[0];
      if (gy > yTopo - 0.005 && Math.max(gx0, gx1) > Math.min(hx0, hx1) && Math.min(gx0, gx1) < Math.max(hx0, hx1)) res.caixas.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
    // [062 · regra 9] tampo de quem está sentado ocupa ≤ 15% de baixo (fora dos planos do alto)
    const po = _pose[k] || {};
    if (po.sd > 0.5 && !_aberto) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [revisão 064 em 063-elias-baal, copiada] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052 + 062] pose no chão sem ângulo de cima (regra 1): AJOELHADO > 0,5 com câmera y − alvo.y < 1,2 = ERRO.
  //   SENTADO > 0,5 com câmera baixa só vale à mesa, com o tampo ENTRE a câmera e ele (regra 9, lição 029); sem tampo = ERRO. Do alto (y − alvo ≥ 1,2) vale sempre.
  for (const [k, c] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    if ((po.aj || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
    else if ((po.sd || 0) > 0.5 && dy < 1.2 && !tampoNaFrente(c.m.position)) res.caixas.push(`${k} SENTADO com câmera baixa e SEM o tampo entre a câmera e ele`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,   // [062] getHex = sRGB (o uniform guarda linear: '#101a40' media lum 3)
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta que abre nesta história; o bloco fica para o teste)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (não há nesta história; o bloco fica para o teste)
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  // (1) bebê no colo: escala ≤ 0,6 e os dois antebraços em volta da manta (mãos na faixa da manta, v 520–650, u 190–410)
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  // (2) abraço: rosto com rosto (≤ 0,6 m), quem toca À FRENTE (≥ 0,04 m) e uma mão de quem toca nas COSTAS do outro
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  // (3) carinho de personagem feminina: expressão proibida ou rosto virado para LONGE do objeto do gesto
  for (const { k, alvo: A, bebe } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (bebe) { const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), s = Math.abs(pa[0] - pf[0]) > 0.005 ? Math.sign(pa[0] - pf[0]) : -1;
      if (Math.abs(po.look) > 0.1 || po.cabeca * s < 5) res.caixas.push(`bebê: o rosto de ${k} não aponta para o bebê (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`); }
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  // (4) toque: quem toca fica ≥ 0,04 m À FRENTE de quem é tocado (lição 042)
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  // (5) "dar"/"entregar" (regra 32): o objeto (a conta de luz da frente) precisa estar visível e chegar ao destino (≤ 0,12 m) até a palavra
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  // (6) cena íntima (regra 37): as cabeças a menos de 25% da largura do quadro uma da outra (ou a menos de 0,8 m) = ERRO (não há nesta história; o bloco fica para o teste)
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] regras da luz divina, da fala e das sobrancelhas ———
  // [regra 28] luz divina (Pai = p, Espírito = e) com o centro dentro do quadro, redonda (razão < 1,6) e à vista = DISCO
  // [regra 13] luz divina cobrindo o ponto logo acima do topo da cabeça de quem está no _foco = luz sobre a cabeça
  for (const tp of ['p', 'e']) for (const m of POOLS[tp]) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  // [revisão v63 · NOVA] TRANSFERÊNCIA (fio da metáfora): < 60% das contas à vista (dentro do quadro e não escondidas atrás de um cartão, pela profundidade na direção da câmera)
  //   ou o DESTINO fora do quadro = ERRO
  { const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    const escondida = Pw => { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = prof(Pw);
      for (const [o, oc] of vis) { const om = oc.m; if (prof(om.position) > dP - 0.02) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
        const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
        if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return true; }
      return false; };
    res.fios = [];
    for (const f of _fios) { if (!f.contas.length) continue;
      const ok = f.contas.filter(m => { const q = proj(m.position.x, m.position.y, m.position.z); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1 && !escondida(m.position); }).length, fr = ok / f.contas.length;
      const D = proj(f.destino.x, f.destino.y, f.destino.z), dentro = D[2] < 1 && Math.abs(D[0]) < 0.98 && Math.abs(D[1]) < 0.98;
      res.fios.push(`${f.nome} ${(fr * 100).toFixed(0)}%${dentro ? '' : ' destino FORA'}`);
      if (fr < 0.6) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: só ${ok}/${f.contas.length} contas à vista (< 60%)`);
      if (!dentro) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: destino fora do quadro`); } }
  // [regra 11] fala(t,a,b,A,B) com A e B de olhos diferentes
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  // [regra 30] fala alegre só com falaAlegre: 'falaFeliz' e 'talk' (boca em "o") = ERRO
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  // [regra 39 · nova] sobrancelha de raiva ('focus', 'corajoso') em alguém desta história (todos escutam, se espantam ou se alegram) = ERRO
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  res.caixas = [...new Set(res.caixas)];
  return res;
}
let _semBrilho = false;
const _buf = new Uint8Array(W * H * 4);
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }
function topoQuadro() { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = [0, 0, 0]; let m = 0;
  for (let i = 0; i < b.length; i += 4 * 13) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; m++; } return c.map(v => v / m); }
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }

// ——— os caminhos do fio de luz ———
const lk = (k, i) => OLHA[k] * 0.8;   // olhar de cada um para Jesus, na cabeceira (plano do alto)
// a mensagem correndo pelo meio da mesa, da frente de Jesus até o pé da mesa (acima do tampo, abaixo dos rostos)
const FIO_MESA = curva([[SX, 0.8, -4.4], [SX + 0.1, 0.84, -3.5], [SX - 0.1, 0.84, -2.5], [SX + 0.1, 0.84, -1.5], [SX, 0.8, -0.45]]);   // y ≤ 0,84: fica ≥ 0,27 m abaixo do rosto de Jesus (AUDIT de partícula)

// "chegando neles": do meio da mesa, um fio branco curto vai até o prato na frente de cada um, e o prato acende (visto do alto; nada atrás da cabeça)
function chegaPrato(k, t, kk) { const [dx, z] = SEAT[k], sd = Math.sign(dx), z2 = z + 0.02;
  fio('b', curva([[SX, 0.8, z2], [SX + sd * 0.2, 0.74, z2], [SX + sd * 0.32, MH + 0.06, z2]]), t, kk, 0.95, 5, 0.6, 0.2, `chega ${k}`);   // [revisão v63 · 6] 0,12 → 0,2
  glowT('b', SX + sd * 0.32, MH + 0.05, z2, 0.42, 0.75 * ease(kk, 0.7, 1), 0.3); }
const TESTE = new URLSearchParams(location.search).get('teste') || '';   // [064] casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  LUA.visible = false; salaLuz(0);
  janelaSala(false); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false); TETO.forEach(o => o.visible = true); LAMP_MESA.forEach(o => o.visible = true); _aberto = false; NICHO_D.forEach(o => o.visible = true); NICHO_E.forEach(o => o.visible = true);
  caminhoLuz(() => 0); janelasCeu(() => 0.15); flores(() => 0); PORTA.material.color.set('#c8a878');
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _parts = []; _falaErr = []; _lamp = 0;
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; for (const k in _afasta) delete _afasta[k]; for (const k in ESC) delete ESC[k];
  CASA.forEach(o => o.visible = true); JAN_MOLD.forEach(o => o.visible = true); TOALHA.forEach(o => o.material.color.set('#f2ead8')); parL.emissiveIntensity = 0.06; for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  let L;
  const quente = (k = 1) => { L = ambiente(AMB.salaTriste, AMB.sala, k); salaLuz(0.85 + 0.15 * k); lampGlow(0.85); };
  const ceuDia = () => { L = ambiente(AMB.ceu); };
  // a sala escurece em rampa quando a luz divina desce (luz aditiva sobre parede clara não se lê); os cartões mantêm a cor
  const penumbra = k => { hemi.intensity *= 1 - 0.45 * k; key.intensity *= 1 - 0.45 * k; LAMPS.forEach(l => l.intensity *= 1 - 0.4 * k); };

  if (t < 1.48) {
    // ——— 01 · "Jesus virou pra galera e": a mesa vista do alto; os onze conversam entre si; Jesus vira o olhar para eles (0,56) e em "galera" (1,00) eles se voltam para Jesus ———
    // [revisão v63 · 9] começa direto em 3/4, com Jesus grande (no plano do alto ele tinha 7% da altura); em "virou" (0,56) o olhar vai de 0,8 a 0, para a galera
    _cena = '01 virou'; _foco = ['jesus']; _alt = 0.25;
    quente(0.3);
    tresQ(t, 0, 1.48, 38, 37);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: B(t, 1), look: lerp(0.8, 0, ease(t, 0.56, 0.95)), sentado: true, ...MESA_M }, L);
  } else if (t < 4.64) {
    // ——— 02 · "mandou um: 'ainda tenho TANTA coisa pra falar'": close de Jesus; em "mandou" (1,48) as mãos se abrem; em "tanta" (3,12) se abrem bem largas ———
    _cena = '02 tanta coisa'; _foco = ['jesus']; _alt = 0.25;
    quente(0.3);
    closeJ(t, 1.48, 4.64, -2.25, -2.45, 38);
    const pose = misturaPose(misturaPose(MESA_M, PALMAS_S, ease(t, 1.5, 1.85)), PALMAS_L, ease(t, 3.12, 3.5));
    pessoa('jesus', SX, J(), { e: fala(t, 2.40, 4.48, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...pose }, L);
  } else if (t < 6.64) {
    // ——— 03 · "mas vocês não aguentam agora": de lado, Pedro e João escutam; em "aguentam" (5,28) os ombros caem, cansados (0,47 s de transição) ———
    _cena = '03 nao aguentam'; _foco = ['pedro', 'joao']; _alt = 0.25;
    quente(0.1);
    _afasta.pedro = -0.05; _afasta.joao = 0.05;
    const zc = (zS('pedro') + zS('joao')) / 2;
    lado(1, t, 4.64, 6.64, zc, 1.66, 1.727, 5.5, 0, 0);   // [062] mais aberto: com a inclinação e o afastamento, os braços tocavam a borda
    const cai = ease(t, 5.28, 5.75);
    ['pedro', 'joao'].forEach((k, i) => pessoa(k, xS(k), zP(k), { ...troca(t, 5.28, 'calmo', 'tired'), look: lerp(0.7, 0.3, cai), sentado: true, lean: (i ? -3 : 3) * cai, bob: -0.025 * cai, ...MESA_M }, L));
  } else if (t < 8.52) {
    // ——— 04 · "tipo assim, ele viu na hora": Jesus olha de um lado ao outro da mesa; em "viu" (7,76) a mão vai ao peito, com carinho ———
    _cena = '04 ele viu'; _foco = ['jesus']; _alt = 0.25;
    quente(0.1);
    closeJ(t, 6.64, 8.52, -2.45, -2.35, 38, 1.3);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: lerp(-0.5, 0.5, ease(t, 6.8, 7.6)) * (1 - ease(t, 7.76, 8.2)), sentado: true, ...misturaPose(MESA_M, PEITO_J, ease(t, 7.76, 8.15)) }, L);
  } else if (t < 10.36) {
    // ——— 05 · "que a mente tava no limite": do outro lado — Filipe cansado; em "limite" (9,44) ele afunda os ombros; Jesus estende a mão aberta para ele ———
    _cena = '05 limite'; _foco = ['filipe', 'jesus']; _prot = 'filipe'; _alt = 0.25;
    quente(0.1);
    // Filipe é o protagonista e afunda: sem ESC 0,95 nem afastamento (a cabeça descia abaixo de 40% e o cartão tocava a borda)
    dois(-1, t, 8.52, 10.36);
    const cai = ease(t, 9.44, 9.9);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0.8, sentado: true, ...misturaPose(MESA_M, PALMA_D, ease(t, 9.7, 10.1)) }, L);
    pessoa('filipe', xS('filipe'), zP('filipe'), { e: 'tired', blink: false, look: -0.6, sentado: true, lean: -3 * cai, bob: -0.03 * cai, ...MESA_M }, L);
  } else if (t < 11.76) {
    // ——— 06 · "e o mais doido?": a mesa do alto — em "doido" (10,88) todos se voltam para Jesus, curiosos ———
    _cena = '06 mais doido'; _foco = TODOS;
    quente(0.4);
    aberto(t, 10.36, 11.76);
    pessoa('jesus', SX, J(), { e: 'alegre', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => ({ ...troca(t, 10.88 + (i % 6) * 0.04, 'tired', 'surprised'), look: lk(k, i) }));
  } else if (t < 13.88) {
    // ——— 07 · "ele prometeu que depois ia chegar o": Jesus sorri e fala; em "prometeu" (12,00) a mão no peito; em "chegar" (13,44) as duas mãos se abrem para eles ———
    _cena = '07 prometeu'; _foco = ['jesus']; _alt = 0.25;
    quente(0.6);
    tresQ(t, 11.76, 13.88, 40, 37);
    const pose = misturaPose(misturaPose(MESA_M, PEITO_J, ease(t, 12.0, 12.35)), PALMAS_S, ease(t, 13.3, 13.7));   // [regra 5] encadeado, sem `cond ? A : B`
    pessoa('jesus', SX, J(), { e: fala(t, 11.8, 13.8, 'falaAlegre', 'alegre'), blink: false, look: -0.2, sentado: true, ...pose }, L);
  } else if (t < 15.56) {
    // ——— 08 · MOMENTO-TÍTULO "o Espírito da verdade": Pedro e João grandes no quadro; em "Espírito" (13,88) uma coluna de luz branca desce de fora do quadro, atrás deles;
    //      eles olham para o alto e sorriem (a luz fica ATRÁS dos cartões, entre as cabeças, nunca sobre elas) ———
    _cena = '08 espirito da verdade'; _foco = ['pedro', 'joao']; _prot = 'pedro'; _alt = 0.40;
    quente(0.7);
    _afasta.pedro = -0.12; _afasta.joao = 0.12;
    const zc = (zS('pedro') + zS('joao')) / 2;
    lado(1, t, 13.88, 15.56, zc, 1.66, 1.727, 5.3, 0, 0);
    const luz = ease(t, 13.88, 14.75), olha = ease(t, 14.0, 14.4);
    coluna('e', SX - 1.9, zc, 0, 0.95 * luz + 0.1 * pulso(t, 14.72), 0.7);
    if (olha > 0.99) _cima = ['pedro', 'joao'];
    ['pedro', 'joao'].forEach((k, i) => pessoa(k, xS(k), zP(k), { ...troca(t, 14.1, 'surprised', 'alegre'), look: (i ? 0.25 : -0.25) * olha, cima: 1.15 * olha, sentado: true, ...MESA_M }, L));
  } else if (t < 18.28) {
    // ——— 09 · "pra ir guiando aos poucos, sem atropelar": no caminho de dia — Pedro anda (0,88 m/s, câmera fixa) e a coluna de luz vai na frente, no passo dele;
    //      as pedras acendem uma a uma, só até onde a luz chegou ("aos poucos", 16,40) ———
    _cena = '09 guiando'; _foco = ['pedro']; _alt = 0.25;
    ceuDia();
    const XC = HX2 - 11.5;
    CASA.forEach(o => o.visible = false);   // [revisão v63 · 14] a ala amarela entrava pela borda direita
    camAt([XC, 1.6, 2.2 + 8.0], [XC, 1.25, -6], 42);
    const xp = lerp(XC - 1.2, XC + 1.2, clamp((t - 15.56) / 2.72)), xl = xp + 0.85, sl = sDe(xl, 2.2);
    caminhoLuz(s => clamp((sl + 0.3 - s) / 0.5));
    coluna('e', xl, 1.7, 0, 0.75 * ease(t, 15.56, 15.9), 0.6);
    pessoa('pedro', xp, 2.25, { e: 'alegre', blink: B(t, 4), look: 0.7, ...SOLTO, ...passo(t, 6.5) }, L);
  } else if (t < 20.56) {
    // ——— 10 · "levando até a real completa": Pedro chega à dobra do caminho; em "até" (18,64) a luz corre pelo caminho inteiro até a casa; em "completa" (19,36) a porta e as janelas acendem ———
    _cena = '10 completa'; _foco = ['pedro']; _alt = 0.25;
    ceuDia();
    camAt([HX2 - 2.2, 2.0, 9.5], [HX2 - 1.2, 2.2, -10], 42);
    const s0 = sDe(HX2 - 2.6, 2.2), sP = s0 + 1.85 * clamp((t - 18.28) / 2.28), P = CURVA.getPointAt(sP / CL), sF = CL - s0;
    caminhoLuz(s => Math.max(clamp((sP + 1.2 - s) / 0.5), ease(t, 18.64 + (s - sP) / sF * 0.6, 18.94 + (s - sP) / sF * 0.6)));
    const PL = CURVA.getPointAt(Math.min(CL, sP + 1.0) / CL);
    coluna('e', PL.x, PL.z - 0.35, 0, 0.75, 0.6);
    const casa = ease(t, 19.36, 19.95);
    janelasCeu(o => 0.15 + 0.85 * ease(t, 19.36 + o * 0.35, 19.66 + o * 0.35));
    PORTA.material.color.set(mixc('#c8a878', '#f4d890', casa));
    pessoa('pedro', P.x, P.z + 0.25, { e: 'alegre', blink: B(t, 4), look: 0.6, ...SOLTO, ...passo(t, 6.5) }, L);
  } else if (t < 22.48) {
    // ——— 11 · "esse Espírito não ia inventar moda": close de Jesus; a luz branca desce ao lado dele (atrás, fora da cabeça); em "não" (21,28) a palma à frente do peito ———
    _cena = '11 inventar moda'; _foco = ['jesus']; _alt = 0.25;
    quente(0.8);
    closeJ(t, 20.56, 22.48, -2.4, -2.5, 44, 1.4);   // [revisão v63 · 4/8] fov 44: a coluna fica ≥ 15% da largura longe da borda
    const lz = ease(t, 20.72, 21.4); penumbra(lz);
    coluna('e', SX + 0.5, J() - 0.9, 0, 1.3 * lz, 0.7);
    pessoa('jesus', SX, J(), { e: fala(t, 20.6, 22.4, 'falaCalmo', 'calmo'), blink: false, look: 0.15, sentado: true, ...misturaPose(MESA_M, NAO, ease(t, 21.05, 21.4)) }, L);
  } else if (t < 24.16) {
    // ——— 12 · "nem falar por conta própria": do lado de Filipe — Jesus segue com a palma à frente do peito; Filipe escuta e concorda com a cabeça ———
    _cena = '12 conta propria'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    quente(0.8);
    _afasta.filipe = AFASTA_DOIS; ESC.filipe = 0.95;
    dois(-1, t, 22.48, 24.16);
    pessoa('jesus', SX, J(), { e: fala(t, 22.5, 24.08, 'falaCalmo', 'calmo'), blink: false, look: 0.8, sentado: true, ...NAO }, L);
    pessoa('filipe', xS('filipe'), zP('filipe'), { e: 'calmo', blink: false, look: -0.8, sentado: true, bob: -Math.abs(Math.sin((t - 23.0) * 5)) * 0.012 * ease(t, 23.0, 23.3), ...MESA_M }, L);
  } else if (t < 25.96) {
    // ——— 13 · "ia só repassar o que ouvia": Tomé e Pedro de lado; atrás deles a coluna de luz branca; contas douradas descem do alto para dentro dela ("ouvia");
    //      em "repassar" (24,64) contas brancas saem da coluna até o peito de cada um, que acende ———
    // [revisão v63 · 3] a coluna fica ACIMA das cabeças (y0 1,85); as contas douradas descem até a base dela ("ouvia"); em "repassar" (24,64) contas brancas
    //      saem da base e descem, na FRENTE dos cartões, até as mãos em concha de Tomé e de Pedro (chegam em 25,2, antes de "ouvia")
    _cena = '13 repassar'; _foco = ['tome', 'pedro']; _alt = 0.25;
    quente(0.8);
    _afasta.tome = -0.12; _afasta.pedro = 0.12;
    const zc = (zS('tome') + zS('pedro')) / 2, xc = SX - 1.9, yb = 1.85;
    lado(1, t, 24.16, 25.96, zc, 1.66, 1.727, 5.5, 0, 0);
    coluna('e', xc, zc, yb, 0.85 * ease(t, 24.16, 24.5) + 0.15 * pulso(t, 25.36), 0.7, 7);
    fio('q', curva([[xc, 3.6, zc], [xc, 2.8, zc], [xc, yb + 0.1, zc]]), t, ease(t, 24.2, 24.6), 0.9, 8, 0.6, 0.15, 'ouvia (desce na coluna)');
    ['tome', 'pedro'].forEach((k, i) => {
      pessoa(k, xS(k), zP(k), { ...troca(t, 25.0 + i * 0.1, 'calmo', 'alegre'), look: i ? -0.5 : 0.5, sentado: true, ...misturaPose(MESA_M, CONCHA, ease(t, 24.3 + i * 0.06, 24.65 + i * 0.06)) }, L);
      const Pm = frente(poseCartao(k, 300, 528), 0.05);
      fio('b', curva([[xc, yb, zc], [Pm.x, 1.0, zc], [Pm.x, Pm.y, Pm.z]]), t, ease(t, 24.64, 25.2), 0.95, 9, 0.6, 0.15, `repassa ${k}`);   // pelo VÃO entre as cabeças, depois de lado até a concha
      glowT('b', Pm.x, Pm.y, Pm.z, 0.32, 0.6 * ease(t, 25.1, 25.5));
      glowPeito(k, 0.5 * ease(t, 25.2, 25.7), 0.9, 560, 'b');
    });
  } else if (t < 28.88) {
    // ——— 14 · "e ainda ia avisar sobre coisas que tão por vir": Pedro e João na dobra do caminho; em "avisar" (26,72) a luz segue pelo caminho até a casa,
    //      e em "coisas… por vir" (27,36–28,16) flores nascem pelo caminho, atrás dela ———
    _cena = '14 por vir'; _foco = ['pedro', 'joao']; _alt = 0.25;
    ceuDia();
    camMove(t, 25.96, 28.88, [JC.x + 0.12, 2.4, JC.z + 4.95], [JC.x + 0.12, 2.38, JC.z + 4.8], [JC.x + 0.04, 0.55, JC.z - 4], [JC.x + 0.04, 0.55, JC.z - 4], 47);   // [062] mira mais baixa: o topo do quadro é só a casa (sem céu e fachada misturados; regra 33)
    caminhoLuz(s => s < SJC + 0.6 ? 1 : 0);
    const sl = lerp(SJC + 5.0, SJC + 14.5, ease(t, 26.72, 28.5)), PL = CURVA.getPointAt(Math.min(CL, sl) / CL);
    caminhoLuz(s => s < SJC + 0.6 ? 1 : clamp((sl + 0.3 - s) / 0.6));
    coluna('e', PL.x, PL.z, 0, 0.8, 0.75);
    flores((s, i) => s < sl - 0.8 ? ease(t, 27.36 + (s - SJC) * 0.05, 27.8 + (s - SJC) * 0.05) : 0);
    janelasCeu(() => 1); PORTA.material.color.set('#f4d890');
    parL.emissiveIntensity = 0.06;   // [revisão v63 · 10] a fachada não estoura (brilho do plano ≤ 175)
    const ve = ease(t, 26.72, 27.1);
    pessoa('pedro', JC.x - 0.5, JC.z, { ...troca(t, 27.4, 'surprised', 'alegre'), look: 0.5, ...misturaPose(SOLTO, ESPANTO_P, ve) }, L);
    pessoa('joao', JC.x + 0.75, JC.z + 0.1, { ...troca(t, 27.5, 'surprised', 'alegre'), look: -0.5, ...misturaPose(SOLTO, ESPANTO_P, ease(t, 26.85, 27.25)) }, L);
  } else if (t < 30.88) {
    // ——— 15 · "Jesus fala que isso tudo": close de Jesus, falando; em "tudo" (30,08) as mãos se abrem ———
    _cena = '15 isso tudo'; _foco = ['jesus']; _alt = 0.25;
    quente(0.8);
    closeJ(t, 28.88, 30.88, -2.3, -2.42, 37);
    pessoa('jesus', SX, J(), { e: fala(t, 28.9, 30.8, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...misturaPose(MESA_M, PALMAS_S, ease(t, 29.95, 30.3)) }, L);
  } else if (t < 32.08) {
    // ——— 16 · "ia acabar apontando pra ele": Tomé e Jesus de lado — em "apontando" (30,88) Tomé aponta para Jesus e a luz branca desce ao lado de Jesus (atrás, longe da cabeça) ———
    _cena = '16 apontando'; _foco = ['jesus', 'tome']; _alt = 0.25;
    quente(0.8);
    // [revisão v63 · 8] câmera mais perto (7,0 m) e mais aberta (T 1,6); a coluna fica do lado de JESUS (oposto ao de Tomé), atrás dele, ≥ 15% longe da borda
    _afasta.tome = AFASTA_DOIS; ESC.tome = 0.95;
    lado(1, t, 30.88, 32.08, ZDOIS(), 1.56, 1.665, 7.0, 0, 0.05);
    const lz = ease(t, 30.88, 31.5); penumbra(lz);
    coluna('e', SX - 2.2, ZDOIS() - 0.7, 0, 1.2 * lz, 0.7);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.8, sentado: true, ...MESA_M }, L);
    pessoa('tome', xS('tome'), zP('tome'), { e: 'alegre', blink: false, look: 0.9, sentado: true, ...misturaPose(MESA_M, APONTA_D, ease(t, 30.9, 31.25)) }, L);
  } else if (t < 35.64) {
    // ——— 17 · "porque o que o Espírito ia entregar pra eles vinha dele mesmo": Jesus e Filipe de lado; em "Espírito" (32,64) a coluna branca acende atrás, entre os dois;
    //      um fio sai de Jesus até a coluna; em "entregar" (33,28) outro fio vai da coluna ao peito de Filipe, que acende; em "dele" (34,56) Jesus põe a mão no peito ———
    // [revisão v63 · 2] a coluna do Espírito fica ACIMA das cabeças (y0 1,85), entre os dois; Jesus abre a palma para Filipe (PALMA_D); em "Espírito" (32,64)
    //      contas saem da mão dele e sobem em arco (y ≈ 2,0) até a base da coluna; em "entregar" (33,28) descem da base até as mãos em CONCHA de Filipe
    //      (chegam em 33,62, antes do fim da palavra); tudo na FRENTE dos cartões; em "dele" (34,56) Jesus põe a mão no peito (abaixo da barba)
    _cena = '17 entregar'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    quente(0.85);
    _afasta.filipe = AFASTA_DOIS; ESC.filipe = 0.95;
    dois(-1, t, 32.08, 35.64);
    const xc = SX + 1.7, zc = (J() + zP('filipe')) / 2 - 0.05, yb = 1.85;
    pessoa('jesus', SX, J(), { e: fala(t, 32.1, 35.5, 'falaCalmo', 'calmo'), blink: false, look: 0.8, sentado: true, ...misturaPose(misturaPose(MESA_M, PALMA_D, ease(t, 32.2, 32.55)), PEITO_J, ease(t, 34.4, 34.8)) }, L);
    pessoa('filipe', xS('filipe'), zP('filipe'), { ...troca(t, 33.7, 'calmo', 'alegre'), look: -0.8, sentado: true, ...misturaPose(MESA_M, CONCHA, ease(t, 32.7, 33.05)) }, L);
    coluna('e', xc, zc, yb, 0.8 * ease(t, 32.64, 33.2), 0.6, 7);
    const PJ = frente(poseCartao('jesus', 500, 560), 0.05), PF = frente(poseCartao('filipe', 300, 528), 0.05);
    fio('b', curva([[PJ.x, PJ.y, PJ.z], [lerp(PJ.x, xc, 0.5), 2.0, lerp(PJ.z, zc, 0.5)], [xc, yb, zc]]), t, ease(t, 32.64, 33.15), 0.95, 9, 0.55, 0.15, 'Jesus → Espírito');
    // [regra 32] a conta da frente CHEGA nas mãos de Filipe até o fim de "entregar" (33,68); a AUDIT confere (_dar)
    const ponta = fio('b', curva([[xc, yb, zc], [PF.x, 0.75, zP('filipe') - 0.3], [PF.x, PF.y, PF.z]]),   // desce pelo VÃO entre Jesus e Filipe, depois de lado até a concha
      t, ease(t, 33.10, 33.62), 0.95, 9, 0.55, 0.15, 'Espírito → Filipe');
    if (t >= 33.15) _dar = { nome: 'luz do Espírito para Filipe', obj: ponta, destino: PF, palavra: 33.68, desde: 33.15 };
    glowT('b', PF.x, PF.y, PF.z, 0.32, 0.6 * ease(t, 33.55, 33.95));
    glowPeito('filipe', 0.5 * ease(t, 33.7, 34.2), 0.9, 560, 'b');
  } else if (t < 37.47) {
    // ——— 18 · "e aí ele solta a bomba": 3/4 de Jesus, a câmera chega mais perto; em "bomba" (36,64) ele abre as mãos para eles ———
    _cena = '18 bomba'; _foco = ['jesus']; _alt = 0.25;
    quente(0.9);
    tresQ(t, 35.64, 37.47, 40, 34);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.3, sentado: true, ...misturaPose(MESA_M, PALMAS_S, ease(t, 36.55, 36.95)) }, L);
  } else if (t < 39.56) {
    // ——— 19 · MOMENTO-TÍTULO "tudo que é do Pai é meu": Jesus grande no quadro; em "Pai" (38,16) uma coluna de luz DOURADA desce ao lado dele, de fora do quadro;
    //      em "meu" (38,80) a mão vai ao peito e um fio dourado sai da coluna até o peito dele ———
    // [revisão v63 · 4/5] a coluna dourada a 0,5 m de Jesus (fov 44: longe da borda), mais clara e quente que a parede (penumbra 0,75);
    //      em "meu" (38,80) a mão vai ao peito ABAIXO da barba e o fio dourado vem da coluna até ela, na frente do cartão
    _cena = '19 do pai e meu'; _foco = ['jesus']; _alt = 0.40;
    quente(1);
    closeJ(t, 37.47, 39.56, -2.4, -2.5, 44, 1.4);
    const xc = SX + 0.5, zc = J() - 0.9, lz = ease(t, 38.0, 38.7); penumbra(0.75 * lz);
    coluna('p', xc, zc, 0, 1.4 * lz, 0.75);
    pessoa('jesus', SX, J(), { e: fala(t, 37.5, 39.44, 'falaCalmo', 'calmo'), blink: false, look: 0.2, sentado: true, ...misturaPose(MESA_M, PEITO_J, ease(t, 38.5, 38.85)) }, L);
    const PJ = frente(poseCartao('jesus', 360, 585), 0.05);
    fio('q', curva([[xc, 1.6, zc], [xc, 1.05, J() + 0.3], [PJ.x, PJ.y, PJ.z]]), t, ease(t, 38.8, 39.3), 0.95, 8, 0.55, 0.14, 'Pai → Jesus (meu)');   // contorna Jesus pelo LADO (antes passava atrás do cartão)
    glowPeito('jesus', 0.45 * ease(t, 39.1, 39.5), 0.9, 560, 'q');
  } else if (t < 42.24) {
    // ——— 20 · "então é como se a mensagem fluísse certinha": a mesa do alto; da frente de Jesus sai um fio de luz dourada que corre pelo meio da mesa até o pé;
    //      "fluísse" (40,96): o fio chega ao fim da mesa; os onze olham o fio passar ———
    _cena = '20 mensagem flui'; _foco = TODOS;
    quente(1);
    aberto(t, 39.56, 42.24);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0, sentado: true, ...misturaPose(MESA_M, PALMAS_S, ease(t, 39.6, 40.0)) }, L);
    mesa(t, L, (k, i) => ({ e: t < 41.44 + (i % 6) * 0.04 ? 'surprised' : 'alegre', blink: false, look: lk(k, i) * 0.4 }));
    fio('q', FIO_MESA, t, ease(t, 40.3, 41.4), 0.95, 22, 0.3, 0.26, 'mensagem pela mesa');   // [revisão v63 · 6] 0,16 → 0,26
  } else if (t < 43.48) {
    // ——— 21 · "do Pai pra Jesus": close de Jesus — a coluna dourada desce ao lado (42,24–42,7, "Pai" 42,40) e contas douradas descem até a mão aberta dele, em "Jesus" (42,88) ———
    // [revisão v63 · 4] coluna dourada a 0,5 m (fov 44); mais perto que o close de 19 e de 22, para não dar tranco no corte; contas até a palma, NA FRENTE do cartão
    _cena = '21 pai pra jesus'; _foco = ['jesus']; _alt = 0.25;
    quente(1);
    closeJ(t, 42.24, 43.48, -2.6, -2.7, 44, 1.4);
    const xc = SX + 0.5, zc = J() - 0.9; penumbra(0.75 * (0.6 + 0.4 * ease(t, 42.24, 42.7)));
    coluna('p', xc, zc, 0, 0.5 + 0.9 * ease(t, 42.24, 42.7), 0.75);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0.5, sentado: true, ...misturaPose(MESA_M, PALMA_ALTA, ease(t, 42.3, 42.65)) }, L);
    const PM = frente(poseCartao('jesus', 470, 525), 0.05);
    fio('q', curva([[xc, 1.9, zc], [lerp(xc, PM.x, 0.6), 1.45, lerp(zc, PM.z, 0.5)], [PM.x, PM.y, PM.z]]), t, ease(t, 42.4, 42.9), 0.95, 9, 0.55, 0.14, 'Pai → Jesus');
    glowT('q', PM.x, PM.y, PM.z, 0.4, 0.6 * ease(t, 42.85, 43.2));
  } else if (t < 45.20) {
    // ——— 22 · "e de Jesus pro Espírito": 3/4 — da mão esquerda aberta de Jesus sai um fio branco até a coluna de luz branca, à esquerda; em "Espírito" (44,40) a coluna acende ———
    // [revisão v63 · 1] os TRÊS no mesmo quadro: a coluna do Pai (dourada, fraca, 0,4) à direita, Jesus no meio, a do Espírito à esquerda (espelhada, x − 0,5);
    //      da palma esquerda de Jesus as contas vão até a coluna do Espírito, que acende em "Espírito" (44,40)
    _cena = '22 jesus pro espirito'; _foco = ['jesus']; _alt = 0.25;
    quente(1);
    closeJ(t, 43.48, 45.20, -2.3, -2.4, 44, 1.4);
    const xc = SX - 0.5, zc = J() - 0.9;
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.6, sentado: true, ...misturaPose(MESA_M, PALMA_E, ease(t, 43.5, 43.85)) }, L);
    const PM = frente(poseCartao('jesus', 100, 560), 0.05);
    penumbra(0.75);
    coluna('p', SX + 0.5, zc, 0, 0.4, 0.75);
    coluna('e', xc, zc, 0, 0.35 + 0.95 * ease(t, 44.1, 44.75), 0.7);
    fio('b', curva([[PM.x, PM.y, PM.z], [lerp(PM.x, xc, 0.5), 1.4, lerp(PM.z, zc, 0.5)], [xc, 1.5, zc]]), t, ease(t, 43.68, 44.4), 0.95, 9, 0.55, 0.14, 'Jesus → Espírito');
  } else if (t < 47.52) {
    // ——— 23 · "chegando neles no tempo certo": a mesa do alto — uma luz branca acende no peito de cada um, um depois do outro ("neles", 45,60), todos acesos em "certo" (46,56) ———
    _cena = '23 chegando neles'; _foco = TODOS;
    quente(1);
    aberto(t, 45.20, 47.52);
    pessoa('jesus', SX, J(), { e: 'alegre', blink: false, look: 0, sentado: true, ...PALMAS_S }, L);
    const ordem = ['tome', 'filipe', 'pedro', 'tiago', 'joao', 'd5', 'd2', 'd6', 'd3', 'd7', 'd4'];
    mesa(t, L, (k, i) => { const a = 45.6 + ordem.indexOf(k) * 0.08; return { ...troca(t, a + 0.25, 'surprised', 'alegre'), look: lk(k, i) }; });
    for (const k of ordem) chegaPrato(k, t, ease(t, 45.6 + ordem.indexOf(k) * 0.08, 45.95 + ordem.indexOf(k) * 0.08));
    fio('q', FIO_MESA, t, 1, 0.7 * (1 - ease(t, 45.2, 46.0)), 22, 0.3, 0.26);
  } else if (t < 50.24) {
    // ——— 24 · "sei lá, dá um aperto bom pensar": Pedro e João, com a luz no peito; em "aperto" (48,56) a mão vai ao peito ———
    _cena = '24 aperto bom'; _foco = ['pedro', 'joao']; _alt = 0.25;
    quente(1);
    _afasta.pedro = -0.12; _afasta.joao = 0.12;
    lado(1, t, 47.52, 50.24, (zS('pedro') + zS('joao')) / 2, 1.66, 1.727, 5.5, 0, 0);
    ['pedro', 'joao'].forEach((k, i) => { pessoa(k, xS(k), zP(k), { e: 'alegre', blink: B(t, 6 + i), look: i ? -0.4 : 0.4, sentado: true, ...misturaPose(MESA_M, k === 'joao' ? PEITO_E : PEITO_D, ease(t, 48.4 + i * 0.08, 48.8 + i * 0.08)) }, L); glowPeito(k, 0.5, 0.9, 560, 'b'); });
  } else if (t < 52.40) {
    // ——— 25 · "que tem coisa que a gente só entende quando tá pronto": João sozinho, mais perto — pensativo; em "entende" (50,96) o rosto se ilumina; em "pronto" (52,08) concorda com a cabeça ———
    _cena = '25 entende'; _foco = ['joao']; _alt = 0.25;
    quente(1);
    const zJo = zS('joao');
    lado(1, t, 50.24, 52.40, zJo, 1.0, 1.32, 5.5, 0, 0.2);
    pessoa('joao', xS('joao'), zJo, { ...troca(t, 50.96, 'calmo', 'alegre'), look: 0.6, sentado: true, bob: -Math.abs(Math.sin((t - 52.08) * 7)) * 0.012 * ease(t, 52.08, 52.2), ...misturaPose(MESA_M, PEITO_E, ease(t, 50.96, 51.35)) }, L);
    glowPeito('joao', 0.5, 0.9, 560, 'b');
  } else {
    // ——— 26 · "pra ouvir": a mesa inteira, do alto — todos com a luz no peito, olhando para Jesus, que sorri; a câmera sobe até o último quadro ———
    _cena = '26 pra ouvir'; _foco = TODOS;
    quente(1);
    aberto(t, 52.40, DUR, ABERTO0, [SX, 7.0, 3.3]);
    pessoa('jesus', SX, J(), { e: 'alegre', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => ({ e: 'alegre', blink: B(t, i + 9), look: lk(k, i) }));
    for (const k of [...ESQ, ...DIR]) chegaPrato(k, t, 1);
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  if (_lamp > 0) lampGlowAgora(_lamp);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node audit-teste062.mjs historias/062-joao16 <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  // — regras herdadas (064) —
  if (T === 'cortado' && _cena.startsWith('05')) c('filipe').position.x -= 0.9;
  if (T === 'bloqueado' && _cena.startsWith('24')) { const P = c('pedro').position; c('joao').position.set(P.x + 1.0, 0, P.z); c('joao').rotation.set(0, yawDe(c('joao')), 0); }
  if (T === 'pequeno' && _cena.startsWith('25')) { const d = cam.position.clone().sub(_alvo).multiplyScalar(3); camAt([_alvo.x + d.x, _alvo.y + d.y, _alvo.z + d.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov); }   // 4× mais longe
  if (T === 'cabecaBaixa' && _cena.startsWith('04')) camAt([cam.position.x, cam.position.y + 1.2, cam.position.z], [_alvo.x, _alvo.y + 1.2, _alvo.z], cam.fov);
  if (T === 'clareia' && _cena.startsWith('04')) { const F = rostoCartao('jesus'); glow(F.x, F.y, F.z + 0.15, 0.5, 0.9); }
  if (T === 'cima' && _cena.startsWith('08')) { _cima = ['pedro']; _pose.pedro.cima = 0.5; }
  if (T === 'dentro' && _cena.startsWith('06')) c('d3').position.set(SX, 0, -2.4);
  if (T === 'citado' && _cena.startsWith('02')) _foco = [];
  if (T === 'fechados' && (_cena.startsWith('15') || _cena.startsWith('16'))) _pose.jesus.e = 'serenoSorri';   // 15 + 16 = 3,2 s de olhos fechados
  if (T === 'planoCurto' && _cena.startsWith('15') && t > 29.5 && t < 29.8) _cena = '15b curto';
  if (T === 'particula' && _cena.startsWith('04')) { const F = rostoCartao('jesus'); const m = glowT('b', F.x, F.y, F.z + 0.15, 0.12, 1); if (m) _parts.push(['teste', m]); }
  if (T === 'ajoelhado' && _cena.startsWith('09')) _pose.pedro.aj = 1;
  if (T === 'cabecaFatiada' && _cena.startsWith('04')) _pose.jesus.lean = -45;
  if (T === 'aureolaPeito' && _cena.startsWith('25')) { const m = glowPeito('joao', 0.8, 2.6, 560, 'b'); if (m) m.userData.dono = 'joao'; }
  if (T === 'maoRosto' && _cena.startsWith('24')) { const F = rostoCartao('joao'), Hm = F.clone().add(cam.position.clone().sub(F).normalize().multiplyScalar(0.15)); _maos.pedro = [Hm, Hm]; }   // a mão de Pedro 0,15 m à frente do rosto de João
  if (T === 'ceuCinza' && _cena.startsWith('09')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'portaSemMao' && _cena.startsWith('04')) _porta = { phi: 0.5, movendo: true, mao: null, folha: null };
  if (T === 'passoParado' && _cena.startsWith('09')) c('pedro').position.x = HX2 - 11.5;
  if (T === 'transfParado' && _cena.startsWith('04')) _transf = { nome: 'teste', objs: [c('jesus')], P0: c('jesus').position.clone(), P: c('jesus').position.clone(), naPalavra: true, fim: true };
  if (T === 'bebeGrande' && _cena.startsWith('25')) { _pose.joao.obede = true; _pose.joao.obedeEsc = 0.8; _pose.joao.arms = { ...ik(-1, 250, 600), ...ik(1, 350, 600) }; }
  if (T === 'bebeSemColo' && _cena.startsWith('25')) { _pose.joao.obede = true; _pose.joao.obedeEsc = 0.6; _pose.joao.arms = { ...SOLTO }; }
  if (T === 'abracoLonge' && _cena.startsWith('24')) _abraco = { quem: 'joao', outro: 'pedro' };
  if (T === 'carinhoCalmo' && _cena.startsWith('24')) { _carinho = [{ k: 'joao', alvo: rostoCartao('pedro') }]; _pose.joao.e = 'calmo'; }
  if (T === 'toqueAtras' && _cena.startsWith('24')) { const dP = cam.position.distanceTo(c('pedro').position), dJ = cam.position.distanceTo(c('joao').position); _toques = dP > dJ ? [['pedro', 'joao']] : [['joao', 'pedro']]; }
  if (T === 'eiraJuntos' && _cena.startsWith('24')) { const P = c('pedro').position; c('joao').position.set(P.x, 0, P.z + 0.35); c('joao').rotation.set(0, yawDe(c('joao')), 0); _eira = ['pedro', 'joao']; }   // as cabeças juntas
  // — regras da 062 —
  if (T === 'darNaoChega' && _cena.startsWith('17') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.6, 0));   // o destino fora do alcance da conta
  if (T === 'mesa' && _cena.startsWith('25')) camAt([2 * _alvo.x - cam.position.x, cam.position.y, cam.position.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov);   // câmera do lado de FORA da fileira: o tampo fica atrás de João
  if (T === 'mesa15' && _cena.startsWith('25')) camAt([cam.position.x, 0.75, cam.position.z], [_alvo.x, 0.75, _alvo.z], cam.fov);  // câmera baixa: o tampo sobe no quadro
  if (T === 'disco' && _cena.startsWith('08')) glowT('e', SX - 1.9, 2.4, (zS('pedro') + zS('joao')) / 2 + 0.9, 1.0, 0.8);
  if (T === 'aureola' && _cena.startsWith('19')) coluna('p', SX, J() - 0.5, 0, 0.8, 0.9);
  if (T === 'fala' && _cena.startsWith('19')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'falaFeliz' && _cena.startsWith('07')) _pose.jesus.e = 'falaFeliz';
  if (T === 'brilho' && _cena.startsWith('08')) { const k = ease(t, 14.4, 14.6); hemi.intensity *= 1 + 9 * k; key.intensity *= 1 + 6 * k; }   // a sala estoura em 0,2 s (os cartões não mudam)
  if (T === 'focus' && _cena.startsWith('12')) _pose.filipe.e = 'focus';
  // [revisão v63] transferência: as contas de "Espírito → Filipe" escondidas ATRÁS do cartão de Filipe (o defeito da v63) · e o destino fora do quadro
  if (T === 'fioEscondido' && _cena.startsWith('17')) { const f = _fios.find(f => f.nome === 'Espírito → Filipe'); if (f) { const Q = atras(poseCartao('filipe', 300, 600), 0.15); f.contas.forEach((m, i) => m.position.set(Q.x, Q.y + i * 0.02, Q.z)); } }
  if (T === 'fioDestinoFora' && _cena.startsWith('22')) { const f = _fios.find(f => f.nome === 'Jesus → Espírito'); if (f) f.destino = f.destino.clone().add(V3(-3, 0, 0)); }   // [regra 39] sobrancelha de raiva em quem escuta
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
