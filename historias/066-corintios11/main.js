// 066 · 1 Coríntios 11 — "a Ceia do Senhor" (narração 063_corintios-11-ceia-do-senhor.mp3, 49,60 s; a última palavra termina em 49,68) — estilo Cartoon 3D.
// Sem texto, letras ou números. Sem sangue: o cálice é de VINHO ESCURO (roxo-ameixa). Sem clarão: toda luz sobe em rampa (≤ 30 em 0,5 s, brilho médio ≤ 215).
// Deus (o Senhor) só como LUZ: colunas que descem de FORA do quadro, atrás e ao lado das pessoas, e uma conta de luz que vai para as mãos de Paulo.
// Dois lugares: o pátio de uma casa em CORINTO (x = -200; mesa comprida em x, quem senta fica ATRÁS dela, de frente para a lente: o tampo sempre na frente)
// e a SALA DA CEIA de Jesus (x = 400; a de 062-joao16, com o pão grande e o cálice de 032-ultima-ceia na cabeceira).
// A história de Corinto (vv. 17-22, 33) não está na narração (que cobre os vv. 23-26); ela entra de leve, sem fala, nos planos de Paulo:
// o rico COME TUDO (bochechas cheias, pilha de pães), o pobre FICA COM FOME (tigela vazia nas mãos, cara triste); em "arremata" Paulo pede com a palma
// que esperem, e o rico reparte. AUDIT = a auditoria() de 062-joao16 (versão de 12/12 02:03), com as regras novas da 066 (ver testeQuebra).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 50.40;   // áudio (49,60) + respiro de 0,8 s do render.sh: a câmera do plano final anda até o último quadro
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

// ——— [066] na cabeceira, diante de Jesus: o pão redondo GRANDE e o cálice de vinho escuro (de 032, maiores: objeto-chave ≥ 10% da altura) ———
const ouroC = toon('#d8a038');
function fazCalice(esc, vinho = '#4a1a3a') { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(cil(0.06, 0.07, 0.02, 16), ouroC), 0, 0.01, 0, 0.01);
  add(g, new THREE.Mesh(cil(0.016, 0.016, 0.09, 10), ouroC), 0, 0.065, 0, 0.01);
  add(g, new THREE.Mesh(cil(0.08, 0.035, 0.1, 18), ouroC), 0, 0.16, 0, 0.012);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.072, 18), toon(vinho)), 0, 0.211, 0, 0).rotation.x = -Math.PI / 2;
  g.scale.setScalar(esc); return g; }
const CALICE = fazCalice(1.5); CALICE.position.set(SX - 0.36, MH, -4.72);   // à esquerda de Jesus, perto dele (no 3/4 pela direita e de lado não tapa o rosto)
const PAO_J = add(scene, new THREE.Mesh(esfera(0.16, 18, 12), toon('#d89a4a')), SX + 0.3, MH + 0.08, -4.62, 0.015); PAO_J.scale.set(1, 0.6, 1);
const PAOK = 1.3, CALK = 1.3;   // [066 revisão] o tamanho NA TELA do pão e do cálice 3D no quadro em que a mão pega: largura 3D × (distância ao cartão / distância ao objeto), medida no tresQ em 11,22 e 26,95 s
// a chama da lamparina do meio da mesa (z = -3,0): cresce em "manter VIVO"
let CHAMA = null; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'ConeGeometry' && Math.abs(o.position.z + 3.0) < 0.01 && o.position.y < 1) CHAMA = o; });
CHAMA.material.color.set('#ff5a14'); contorno(CHAMA, 0.012);   // [066 revisão · regra 42] chama laranja-vermelha com contorno (o cone creme sobre a toalha creme parecia chapéu de festa)
const LUZ_CHAMA = new THREE.PointLight('#ffb050', 0, 3, 1.5); LUZ_CHAMA.position.set(SX + 0.07, MH + 0.3, -3.0); scene.add(LUZ_CHAMA);
const MARK = new THREE.Object3D(); scene.add(MARK);   // posição do objeto DESENHADO no cartão que passa de mão em mão (AUDIT de "dar")

// ——— O PÁTIO EM CORINTO (x = -200): chão de pedra, muro com colunas, telhado de telha, mesa comprida ao longo de x ———
const CX = -200, CMX0 = -1.95, CMX1 = 1.3, CMZ = -0.3, CMD = 0.6, CMH = 0.56, ZC = -0.84;
const SENT = { velho: -1.75, mulher: -0.9, rico: 0.0, pobre: 0.8 };   // 0,85 m entre um e outro: um plano de UM sentado não pega fatia do vizinho
const CORINTO = ['velho', 'mulher', 'rico', 'pobre'];
const PAU = [CX - 2.65, -0.35];   // onde Paulo fica de pé, na ponta esquerda da mesa
let TAMPO_C = null;
const PILHA = new THREE.Group(), PILHA_PAES = [], TIGELA = new THREE.Group();
let PAO_R = null, PAO_C = null, CALICE_C = null;
const LAMPS_C = [];
{
  const piso = textura('#d8c4a0', g => { g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '150,120,80'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 18, 4 + rnd(i + 1) * 10); } }, 8);
  add(scene, new THREE.Mesh(box(40, 0.06, 40), toon('#ffffff', { map: piso })), CX, 0, -4, 0);
  // o muro do fundo, as colunas (pátio coberto) e o telhado de telhas
  add(scene, new THREE.Mesh(box(16, 3.6, 0.3), toon('#ffffff', { map: barro })), CX, 1.8, -3.8, 0.04);
  add(scene, new THREE.Mesh(box(16.4, 0.22, 1.6), toon('#b8583a')), CX, 3.72, -3.3, 0.03);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(16.4, 0.06, 0.12), toon('#9a4a30')), CX, 3.86, -3.95 + i * 0.16, 0);
  for (let i = -4; i <= 4; i++) { add(scene, new THREE.Mesh(cil(0.15, 0.18, 3.0, 14), toon('#f2ead8')), CX + i * 1.8 + 0.3, 1.5, -2.75, 0.03); add(scene, new THREE.Mesh(box(0.46, 0.14, 0.46), toon('#e8dcc0')), CX + i * 1.8 + 0.3, 3.05, -2.75, 0.02); add(scene, new THREE.Mesh(box(0.46, 0.1, 0.46), toon('#e8dcc0')), CX + i * 1.8 + 0.3, 0.05, -2.75, 0.02); }
  add(scene, new THREE.Mesh(box(16.4, 0.3, 0.5), toon('#e8dcc0')), CX, 3.2, -2.75, 0.03);
  // portas e nichos no muro, plantas em vasos
  for (const dx of [-5.1, 4.5]) { add(scene, new THREE.Mesh(box(1.2, 2.2, 0.08), toon('#7a4a2a')), CX + dx, 1.1, -3.62, 0.02); }
  for (const dx of [-2.1, 2.7]) { add(scene, new THREE.Mesh(cil(0.22, 0.16, 0.45, 12), toon('#c0603a')), CX + dx, 0.23, -3.3, 0.02); for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.22, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), CX + dx + (k - 1) * 0.16, 0.62 + (k % 2) * 0.12, -3.3, 0.02); }
  // a cidade atrás do muro: casas, palmeiras e oliveiras (aparecem acima do telhado)
  casa(CX - 6, -8, 4, 5.2, 3, '#e6cfa6'); casa(CX + 1, -9, 5, 6.0, 3, '#e2c69a'); casa(CX + 7, -8, 4, 4.8, 3, '#ead6b0');
  palmeira(CX - 3, -6.5, 6.2); palmeira(CX + 4.5, -6.2, 5.6); oliveira(CX - 8.5, -5.5, 1.3);
  // casas dos lados (o pátio fechado)
  casa(CX - 9.5, -1, 3, 3.6, 8, '#e6cfa6'); casa(CX + 9.5, -1, 3, 3.6, 8, '#e2c69a');
  // o tapete e as almofadas atrás da mesa
  add(scene, new THREE.Mesh(box(CMX1 - CMX0 + 0.6, 0.03, 1.4), toon('#a84a3a')), CX + (CMX0 + CMX1) / 2, 0.02, CMZ - 0.35, 0);
  for (const k of CORINTO) add(scene, new THREE.Mesh(box(0.56, 0.12, 0.46), toon('#d8a040')), CX + SENT[k], 0.08, ZC, 0.02);
  // a mesa: tampo, toalha e a saia da frente (esconde as pernas da mesa)
  const ml = CMX1 - CMX0, mx = (CMX0 + CMX1) / 2;
  TAMPO_C = add(scene, new THREE.Mesh(box(ml, 0.08, CMD), toon('#8a5a34')), CX + mx, CMH - 0.04, CMZ, 0.03);
  add(scene, new THREE.Mesh(box(ml - 0.06, 0.01, CMD - 0.06), toon('#f2ead8')), CX + mx, CMH + 0.005, CMZ, 0);
  add(scene, new THREE.Mesh(box(ml + 0.02, CMH - 0.06, 0.02), toon('#e2d4b4')), CX + mx, (CMH - 0.06) / 2 + 0.02, CMZ + CMD / 2 + 0.01, 0.012);
  for (const sx of [-1, 1]) add(scene, new THREE.Mesh(box(0.08, CMH - 0.08, 0.08), toon('#6a4228')), CX + mx + sx * (ml / 2 - 0.08), (CMH - 0.08) / 2, CMZ - CMD / 2 + 0.08, 0.02);
  // a pilha de pães do rico (prato grande, cinco pães): à direita dele, entre ele e o pobre
  add(PILHA, new THREE.Mesh(cil(0.2, 0.17, 0.03, 20), toon('#d8c8a8')), 0, 0.015, 0, 0.01);
  for (const [dx, dy, dz] of [[-0.08, 0.05, 0.03], [0.08, 0.05, 0.02], [0, 0.05, -0.08], [-0.03, 0.12, 0], [0.05, 0.17, -0.02]]) { const m = add(PILHA, new THREE.Mesh(esfera(0.085, 14, 10), toon('#d89a4a')), dx, dy, dz, 0.012); m.scale.set(1, 0.6, 1); PILHA_PAES.push(m); }
  scene.add(PILHA); PILHA.position.set(CX + 0.36, CMH, CMZ - 0.05);
  // o prato do rico com o último pão (o que ele parte no fim)
  add(scene, new THREE.Mesh(cil(0.14, 0.12, 0.025, 18), toon('#d8c8a8')), CX - 0.06, CMH + 0.012, CMZ - 0.12, 0.01);
  PAO_R = add(scene, new THREE.Mesh(esfera(0.16, 16, 10), toon('#d89a4a')), CX - 0.06, CMH + 0.06, CMZ - 0.12, 0.013); PAO_R.scale.set(1, 0.6, 1);
  // a tigela VAZIA do pobre (de barro, o fundo escuro aparece: não tem nada dentro)
  add(TIGELA, new THREE.Mesh(cil(0.12, 0.08, 0.08, 18), toon('#a8683a')), 0, 0.04, 0, 0.014);
  add(TIGELA, new THREE.Mesh(new THREE.CircleGeometry(0.105, 18), toon('#4a2a18')), 0, 0.081, 0, 0).rotation.x = -Math.PI / 2;
  scene.add(TIGELA);
  // o prato do meio (velho e mulher) com um pão, que acende quando a luz chega, e o cálice da mesa
  add(scene, new THREE.Mesh(cil(0.15, 0.13, 0.025, 18), toon('#d8c8a8')), CX - 1.33, CMH + 0.012, CMZ - 0.08, 0.01);
  PAO_C = add(scene, new THREE.Mesh(esfera(0.11, 16, 10), toon('#d89a4a')), CX - 1.33, CMH + 0.06, CMZ - 0.08, 0.013); PAO_C.scale.set(1, 0.6, 1);
  CALICE_C = fazCalice(1.1); CALICE_C.position.set(CX - 0.62, CMH, CMZ - 0.1);
  // copos e lamparinas de barro
  for (const dx of [-0.42, 1.18]) { add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), CX + dx, CMH + 0.04, CMZ - 0.12, 0.012).scale.set(1.5, 0.6, 1); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), CX + dx + 0.07, CMH + 0.12, CMZ - 0.12, 0);
    const l = new THREE.PointLight('#ffb860', 0, 5, 1.2); l.position.set(CX + dx, CMH + 0.5, CMZ); scene.add(l); LAMPS_C.push(l); }
  for (const dx of [-1.55, 1.02]) add(scene, new THREE.Mesh(cil(0.045, 0.035, 0.11, 12), toon('#b0703a')), CX + dx, CMH + 0.06, CMZ + 0.02, 0.012);
}
const MESA_BOX_C = new THREE.Box3(V3(CX + CMX0 - 0.03, 0, CMZ - CMD / 2 - 0.03), V3(CX + CMX1 + 0.03, CMH, CMZ + CMD / 2 + 0.03));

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
// ——— personagens: Jesus e os onze na sala da ceia; Paulo e os coríntios no pátio ———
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
  // Corinto (Paulo com as cores da série: 046/053/059)
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  rico: { pele: '#e2b48c', manto: '#2f7a8a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  pobre: { pele: '#c99a72', manto: '#a8987a', faixa: '#6a5a40', cabelo: '#2a1d16', estilo: 'curto' },
  mulher: { pele: '#e0b48c', manto: '#c0604a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#f0d8a8', cilios: true },
  velho: { pele: '#d9a87e', manto: '#5a7aa8', faixa: '#3a4a6a', cabelo: '#c8c4bc', estilo: 'careca', barba: '#d8d4cc', rugas: true },
};
const HD = { jesus: 2.5, tome: 2.0, pedro: 1.6, filipe: 2.0, joao: 1.6, paulo: 2.2, rico: 2.0, pobre: 2.0, mulher: 1.8, velho: 1.8 };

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
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice) });   // [066] AUDIT de "receber"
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
SEAT.tome[1] = SEAT.filipe[1] = -4.32;   // [066 revisão] 0,68 m de Jesus: mais perto (0,45) as cabeças se sobrepunham na tela; é o mínimo sem sobrepor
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
  ceu: { top: '#3f86e6', hor: '#c4e2f8', hs: '#fff6e6', hg: '#a89a70', hi: 1.6, kc: '#fff0d0', ki: 1.4, luz: '#fffaf0', fog: '#ffe8c8', nuv: '#ffffff' },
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
// [066 revisão] Jesus 0,8 m mais perto da lente e o vizinho a 0,45 m dele: (a + 0,45) ≤ 0,5025·T e (0,9 − a) ≤ 0,5625·T → T ≥ 1,27; a = 0,2, T = 1,32;
//   câmera nivelada em c = 0,56 + 0,7·T = 1,49 (o tampo fica em 15% de baixo: abaixar mais a mira o faria subir)
const ZDOIS = () => J() + 0.28;
const dois = (sd, t, a, b, dz = 0) => lado(sd, t, a, b, ZDOIS(), 1.54, 1.64, 7.5, dz, 0.05);   // (vizinho a 0,68 m: T ≥ 1,47 + folga, c = 0,56 + 0,7·T)
// close de Jesus na cabeceira, por cima da mesa vazia: mira 1,3 (o tampo fica em ≤ 15% de baixo; lição 027)
// [066 revisão] close NIVELADO na altura em que o tampo fica em 15% de baixo (c = 0,56 + 0,7·T, T ≈ 0,88): a parede em cima cai de ~46% para ~36%
function closeJ(t, a, b, d0 = -2.3, d1 = -2.45, fov = 37) { limpaMesa(true); camMove(t, a, b, [SX, 1.24, d0], [SX, 1.24, d1], [SX, 1.24, J()], [SX, 1.24, J()], fov); }
// 3/4 pela esquerda da mesa (ângulo claramente diferente do close de frente)
function tresQ(t, a, b, fov0 = 40, fov1 = 40) { limpaMesa(true); JAN_MOLD.forEach(o => o.visible = false); camMove(t, a, b, [SX - 0.6, 1.32, -2.1], [SX - 0.55, 1.32, -2.3], [SX, 1.32, J()], [SX, 1.32, J()], fov0, fov1); }   // [066 revisão] nivelado
// 3/4 pela DIREITA da mesa (espelho do tresQ: o "parte" muda de ângulo e não dá jump cut)
function tresQD(t, a, b, fov0 = 38, fov1 = 36) { limpaMesa(true); JAN_MOLD.forEach(o => o.visible = false); camMove(t, a, b, [SX + 0.62, 1.3, -2.15], [SX + 0.56, 1.3, -2.35], [SX, 1.3, J()], [SX, 1.3, J()], fov0, fov1); }   // [066 revisão] nivelado
// ——— [066] mão até onde o ponto do mundo APARECE para a câmera, no plano do cartão (de 032 maoVis): [u, v] no espaço do DESENHO (sem o deslocamento do sentado).
//     O cartão precisa já estar posto (poe) e a câmera, pronta.
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
// [066 revisão 2] ponto do MUNDO onde as mãos de dois cartões se encontram NA TELA, ao alcance dos dois braços (≤ 228 do ombro no desenho):
//   procura na reta entre as mãos de partida, a partir do meio
function encontro(kA, sA, A0, kB, sB, B0, ls = [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.3, 0.7, 0.25, 0.75, 0.2, 0.8, 0.15, 0.85]) {
  for (const l of ls) { const M = A0.clone().lerp(B0, l), a = uvVis(kA, M, 1), b = uvVis(kB, M, 1);
    if (Math.hypot(a[0] - OMBRO[sA], a[1] - 455) < 228 && Math.hypot(b[0] - OMBRO[sB], b[1] - 455) < 228 && a[1] > 455 && b[1] > 455) return { M, a, b, l }; }
  return null; }
// [066 revisão 2] a mão anda em LINHA RETA do alvo de A ao de B (o misturaPose passa pelo braço esticado quando o cotovelo troca de lado, e o objeto na mão "salta")
// [066 revisão 3] o cotovelo fica SEMPRE do mesmo lado (para fora), do primeiro ao último quadro, mesmo com a mão subindo perto do ombro: sem "<" no meio
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikOut(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
// altura na tela de um objeto DESENHADO no cartão (pão, cálice): da linha v0 à v1 do desenho, na coluna u (com o deslocamento da pose)
function altCartao(k, u, v0, v1) { const a = poseCartao(k, u, v0), b = poseCartao(k, u, v1); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }
// onde fica, no desenho, o pão e o cálice de uma pose (a mesma conta do toon2.js)
const maoDe = (P, sd) => bracoPos(_angPad(P), sd).mao;
function paoInteiroUV(P, K = PAOK) { const l = maoDe(P, -1), r = maoDe(P, 1); return { u: (l[0] + r[0]) / 2, v: (l[1] + r[1]) / 2 - 24 * K, h: 46 * K }; }
function metadeUV(P, sd, K = PAOK, naMao = false) { const h = maoDe(P, sd); return { u: h[0] - (naMao ? 0 : sd * 40 * K), v: h[1] - 28 * K, h: 42 * K }; }
function caliceUV(P, modo, K = CALK) { const l = maoDe(P, -1), r = maoDe(P, 1), m = modo === 'e' ? l : r; const x = modo === 'maos' ? (l[0] + r[0]) / 2 : m[0], y = modo === 'maos' ? (l[1] + r[1]) / 2 + 30 : m[1]; return { u: x, v: y - 37 * K, top: y - 116 * K, bot: y + 41 * K }; }
// poses de pé (Paulo)
// [066] ik com o cotovelo para FORA e abaixo do ombro (mãos abertas à altura do peito: o ik() às vezes cruzava os braços em "X")
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const NAO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 370, 520), palmas: 'd' };          // [regra 3] "não": a palma à frente do peito, cotovelo baixo
const OFERECE_P = { armL: 0.3, bendL: -0.3, ...ik(1, 480, 545), concha: 'd' };       // a mão direita em concha estendida para a mesa (a luz sai dela)
const ESPERA_P = { armL: 0.3, bendL: -0.3, ...ik(1, 505, 515), palmas: 'd' };        // "esperem": a palma aberta para o rico, na altura do peito
const ABRE_P = { ...ik(-1, 95, 545), ...ik(1, 505, 545), palmas: true };             // "vocês": as duas mãos abertas para a mesa
// poses sentado (Jesus: mão esquerda no peito, ABAIXO da barba, espelho do PEITO_J de 062)
const PEITO_JE = { ...ik(-1, 240, 585), palmas: 'e' };
// Corinto, sentado atrás da mesa e visto de frente: as mãos pousam no tampo na beira de trás (v 560 → y 0,58)
const MESA_C = { ...ik(-1, 240, 560), ...ik(1, 360, 560) };
const ROSTO_DE = { velho: 0.35, mulher: 0.2, rico: 0.25, pobre: -0.45 };
// o rico comendo (antes de Paulo falar): a mão direita vai da pilha à boca e volta, num ciclo contínuo (sem troca por limiar), com o pão na mão e as bochechas cheias
const RICO_PILHA = { ...ik(-1, 240, 560), ...ik(1, 450, 560) }, RICO_BOCA = { ...ik(-1, 240, 560), ...ik(1, 342, 398) };
function ricoCome(t, k = 1) { const c = (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 1.15)) * k;
  return { ...misturaPose(RICO_PILHA, RICO_BOCA, c), bracoFrente: 'd', paoMao: 'd', bochecha: 0.45 + 0.45 * c * k + 0.1 * (1 - k) }; }
// o pobre com a tigela vazia nas duas mãos (a tigela segue as mãos: regra 16)
function tigelaNasMaos(t, lado = 'duas') {
  const P = poseCartao('pobre', 300, 530 + 150), Q = V3(P.x, P.y - 0.04, P.z + 0.13); TIGELA.position.copy(Q); TIGELA.rotation.set(0.5, 0, 0);
  const l = uvVis('pobre', V3(Q.x - 0.13, Q.y + 0.04, Q.z), 1), r = uvVis('pobre', V3(Q.x + 0.13, Q.y + 0.04, Q.z), 1);
  return lado === 'duas' ? { ...ik(-1, l[0], l[1]), ...ik(1, r[0], r[1]) } : { ...ik(1, r[0], r[1]) }; }
// Corinto: câmera de frente (o tampo fica entre a lente e quem senta). xc = centro em x (relativo a CX), T = meia-altura no plano de quem senta
function frenteC(t, a, b, xc, T, c, mira, D, push = 0.15) { const fov = 2 * Math.atan(T / D) * 180 / Math.PI;
  camMove(t, a, b, [CX + xc, c, ZC + D], [CX + xc, c, ZC + D - push], [CX + xc, mira, ZC], [CX + xc, mira, ZC], fov); }
function corinto(t, L, f = () => ({})) { CORINTO.forEach((k, i) => { const o = f(k, i); if (o === null) return; pessoa(k, CX + SENT[k], ZC, { e: 'calmo', blink: B(t, i + 40), look: ROSTO_DE[k], sentado: true, ...MESA_C, ...o }, L); }); }

// ——— AUDIT: a auditoria() de 064-rute copiada INTEIRA (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…).
//     [066] + a mesa de Corinto no tampoNaFrente e no OBST, objeto-chave DESENHADO no cartão (_obj com função), FOME sem sorriso, RECEBER com a mão em concha, VINHO escuro. ———
const CITA = [
  [0.96, 8.40, ['paulo']],          // "Paulo chega pros coríntios e fala: 'eu não inventei isso, eu recebi do próprio Senhor e tô passando do jeitinho que veio'"
  [9.28, 11.84, ['jesus']],         // "Jesus ia ser traído, ele pega o pão"
  [26.44, 27.68, ['jesus']],        // "ele pega o cálice"
  [34.32, 35.76, ['paulo']],        // "aí Paulo arremata"
]
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const OBST = [{ o: 'mesa', m: TAMPO }, { o: 'mesa de Corinto', m: TAMPO_C }];    // [045/048] objetos sólidos: ninguém dentro do tampo (a cabeceira sob Jesus fica fora, de propósito)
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
function tampoNaFrente(P) { const C = cam.position, alvo = V3(P.x, 0.3, P.z), dir = alvo.clone().sub(C), len = dir.length();   // [066] as duas mesas (a da ceia e a de Corinto)
  return [MESA_BOX, MESA_BOX_C].some(bx => { const hit = new THREE.Ray(C.clone(), dir.clone().normalize()).intersectBox(bx, V3()); return !!hit && C.distanceTo(hit) <= len; }); }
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
  if (_obj) { res.objChave = { nome: _obj[0], alt: typeof _obj[1] === 'function' ? _obj[1]() : altObj(_obj[1]) };   // [066] função = objeto DESENHADO no cartão (pão, cálice)
  if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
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
  // ——— [066] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [066 revisão · lição 047] cabeça abaixo de 60% da altura para TODOS do _foco (o audit.mjs só confere o protagonista), fora dos planos do alto
  if (!_aberto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
  // [066 · fome leve] quem está com fome (tigela vazia nas mãos: _fome) não sorri: a fome se lê pela tigela vazia e pela cara triste
  for (const k of _fome) if (cards[k].m.visible && ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura'].includes((_pose[k] || {}).e)) res.caixas.push(`FOME: ${k} com a tigela vazia e cara de alegria ('${_pose[k].e}')`);
  // [066 · regra 32] "receber": perto da palavra (−0,35 a +0,1 s), quem recebe tem a mão em CONCHA (palma para cima) ou já segura o objeto
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
  // [066 · sem sangue] o vinho dos cálices 3D é ESCURO: vermelho-vivo (R > 140 e R − max(G, B) > 80, em sRGB) = ERRO
  for (const [cg, nome] of [[CALICE, 'cálice da ceia'], [CALICE_C, 'cálice de Corinto']]) if (visivel(cg)) { const hx = cg.children[3].material.color.getHex(), r = hx >> 16 & 255, gg = hx >> 8 & 255, b = hx & 255;
    if (r > 140 && r - Math.max(gg, b) > 80) res.caixas.push(`VINHO vermelho-vivo no ${nome} (parece sangue)`); }
  // [066 revisão 2 · regra 32] o objeto passado não SALTA: entre dois quadros seguidos (1/30 s, mesmo plano) desloca ≤ 5% da largura e muda de altura ≤ 15%
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null;
    const a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [066 revisão 3] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano (o braço "vira" em "<")
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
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

const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim
const lk = (k, i) => OLHA[k] * 0.8;   // olhar de cada um para Jesus, na cabeceira (plano do alto)
const AMB_C = { top: '#4a68b8', hor: '#f4b878', hs: '#ffe6c8', hg: '#7a6448', hi: 1.9, kc: '#ffd2a0', ki: 1.45, luz: '#fff2e2', fog: '#f0c49a', nuv: '#ffe2c8' };   // fim de tarde em Corinto
let _fome = [];
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  LUA.visible = false; salaLuz(0); LAMPS_C.forEach(l => l.intensity = 0);
  janelaSala(false); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false); TETO.forEach(o => o.visible = true); LAMP_MESA.forEach(o => o.visible = true); _aberto = false; NICHO_D.forEach(o => o.visible = true); NICHO_E.forEach(o => o.visible = true);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _lamp = 0; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; for (const k in _afasta) delete _afasta[k]; for (const k in ESC) delete ESC[k];
  JAN_MOLD.forEach(o => o.visible = true); TOALHA.forEach(o => o.material.color.set('#f2ead8')); for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  // objetos: cada um some no quadro em que a mão o pega (e não volta)
  PAO_J.visible = t < 11.84; CALICE.visible = t < 27.68;   // [066 revisão] o objeto 3D fica nas mãos até o fim do plano e é levado ATÉ o plano do cartão (mesmo tamanho na tela do desenhado)
  PAO_J.position.set(SX + 0.3, MH + 0.08, -4.62); CALICE.position.set(SX - 0.36, MH, -4.72); PAO_R.visible = t < 42.78; CALICE_C.visible = !(t >= 37.62 && t < 38.6);
  PILHA_PAES.forEach(m => m.visible = true); CHAMA.scale.setScalar(1); CHAMA.position.y = MH + 0.12; LUZ_CHAMA.intensity = 0;
  TIGELA.position.set(CX + SENT.pobre + 0.05, CMH, CMZ - 0.12); TIGELA.rotation.set(0, 0, 0);   // depois de 37,3 s a tigela fica no tampo, na frente dele
  let L;
  const quente = (k = 1) => { L = ambiente(AMB.salaTriste, AMB.sala, k); salaLuz(0.85 + 0.15 * k); lampGlow(0.85); };
  const tarde = (k = 1) => { L = ambiente(AMB_C); LAMPS_C.forEach(l => l.intensity = 0.8); hemi.intensity *= k; key.intensity *= k; };
  // a sala escurece em rampa quando a luz divina desce (luz aditiva sobre parede clara não se lê); os cartões mantêm a cor
  const penumbra = k => { hemi.intensity *= 1 - 0.45 * k; key.intensity *= 1 - 0.45 * k; LAMPS.forEach(l => l.intensity *= 1 - 0.4 * k); };
  // Corinto antes de Paulo falar: o rico come da pilha; o pobre segura a tigela VAZIA, triste (fome leve, sem nada de feio)
  const antes = (extra = {}) => { poe('pobre', CX + SENT.pobre, ZC); const tg = tigelaNasMaos(t); _fome = ['pobre'];
    corinto(t, L, k => ({ rico: { ...ricoCome(t), e: 'alegre', look: 0.1 }, pobre: { e: 'sad', look: -0.55, ...tg }, ...extra }[k] ?? {})); };
  const pauloDePe = p => pessoa('paulo', PAU[0], PAU[1], { e: 'calmo', blink: B(t, 3), look: 0.5, ...SOLTO_P, ...p }, L);

  if (t < 0.96) {
    // ——— 01 · "tipo assim,": o problema de Corinto — o rico come tudo (pão na boca, bochechas cheias, a pilha ao lado); o pobre, ao lado, segura a tigela vazia e olha a pilha ———
    _cena = '01 comem tudo'; _foco = ['rico', 'pobre']; _alt = 0.25;
    tarde();
    frenteC(t, 0, 0.96, 0.4, 1.62, 1.71, 1.71, 4.4, 0);
    antes();
  } else if (t < 2.48) {
    // ——— 02 · "Paulo chega pros coríntios e": câmera FIXA; Paulo entra andando de perfil (1,35 m em 1,2 s = 1,1 m/s) e para na ponta da mesa em "coríntios" (2,16) ———
    _cena = '02 paulo chega'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camAt([CX - 2.7, 1.15, PAU[1] + 6.4], [CX - 2.7, 1.05, PAU[1]], 2 * Math.atan(2.67 / 6.4) * 180 / Math.PI);   // meia-largura 1,5 m: de −4,2 a −1,2 (o velho inteiro)
    const kx = clamp((t - 0.96) / 1.2), anda = t < 2.16, x = lerp(CX - 3.65, PAU[0], kx);
    antes();
    pessoa('paulo', x, PAU[1], { e: 'calmo', blink: B(t, 3), look: lerp(0.6, 0.4, ease(t, 2.1, 2.4)), ...SOLTO_P, ...(anda ? { walk: (t - 2.16) * 6.5 + 4 * Math.PI, bob: -Math.abs(Math.sin((t - 2.16) * 6.5)) * 0.012 } : {}) }, L);
  } else if (t < 4.40) {
    // ——— 03 · "fala: 'eu não inventei isso,'": 3/4 de Paulo, a mesa atrás dele; em "não" (3,28) a palma à frente do peito; em "isso" (3,92) a mão volta ———
    _cena = '03 nao inventei'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 2.48, 4.40, [CX - 3.75, 1.55, 3.45], [CX - 3.65, 1.55, 3.25], [CX - 2.6, 1.12, -0.45], [CX - 2.6, 1.12, -0.45], 40);
    antes();
    pauloDePe({ e: fala(t, 2.48, 4.3, 'falaCalmo', 'calmo'), look: 0.35, ...misturaPose(misturaPose(SOLTO_P, NAO_P, ease(t, 3.15, 3.45)), SOLTO_P, ease(t, 3.95, 4.3)) });
  } else if (t < 6.00) {
    // ——— 04 · "eu recebi do próprio Senhor": Paulo de frente, as mãos em CONCHA para cima; o Senhor só como LUZ: uma coluna dourada desce atrás dele, ao lado,
    //      e uma conta de luz desce pelo lado (longe do rosto) e CHEGA às mãos em "recebi" (4,60–4,88) ———
    _cena = '04 recebi'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 4.40, 6.00, [PAU[0], 1.38, 2.75], [PAU[0], 1.38, 2.6], [PAU[0], 1.24, PAU[1]], [PAU[0], 1.24, PAU[1]], 36);
    const lz = ease(t, 4.4, 4.95); hemi.intensity *= 1 - 0.3 * lz; key.intensity *= 1 - 0.3 * lz;
    coluna('p', PAU[0] + 0.30, PAU[1] - 0.75, 0, 0.95 * lz, 0.6);   // [066 revisão] meia-largura no z da coluna ≈ 0,68 m: a coluna fica a ~28% da borda
    antes();
    const olha = ease(t, 4.42, 4.72); if (olha > 0.99) _cima = ['paulo'];
    pauloDePe({ e: 'calmo', blink: false, look: 0.15, cima: 1.15 * olha, ...misturaPose(SOLTO_P, CONCHA, ease(t, 4.4, 4.6)) });
    const Hm = frente(poseCartao('paulo', 300, 532), 0.05), x0 = PAU[0], z0 = PAU[1];
    const ponta = fio('q', curva([[x0 + 0.34, 1.3, z0 - 0.08], [x0 + 0.24, 1.05, z0 + 0.02], [Hm.x, Hm.y, Hm.z]]), t, clamp((t - 4.42) / 0.44), 0.95, 7, 0.5, 0.12, 'Senhor → Paulo');
    if (t >= 4.42) _dar = { nome: 'luz do Senhor para Paulo', obj: ponta, destino: Hm, palavra: 4.88, desde: 4.55, recebe: 'paulo' };
    const Ha = atras(poseCartao('paulo', 300, 540), 0.06); glowT('q', Ha.x, Ha.y, Ha.z, 0.5, 0.7 * ease(t, 4.8, 5.2), 0.4);
  } else if (t < 8.40) {
    // ——— 05 · "e tô passando do jeitinho que veio": Paulo estende a mão em concha para a mesa; em "passando" (6,36) a luz sai da mão, passa BAIXA (abaixo dos rostos)
    //      e chega ao pão do meio da mesa em "jeitinho" (6,80–7,40); o pão acende e o velho e a mulher sorriem. O rico ainda come e o pobre ainda espera ———
    _cena = '05 passando'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 6.00, 8.40, [CX - 1.85, 1.85, 5.6], [CX - 1.85, 1.85, 5.4], [CX - 1.85, 0.95, -0.5], [CX - 1.85, 0.95, -0.5], 44);
    const ri = ease(t, 7.0, 7.4);
    antes({ velho: { look: lerp(0.35, 0.5, ri), ...troca(t, 7.15, 'calmo', 'alegre') }, mulher: { look: lerp(-0.3, -0.5, ri), ...troca(t, 7.25, 'calmo', 'alegre') } });
    pauloDePe({ e: fala(t, 6.0, 8.3, 'falaCalmo', 'calmo'), look: 0.6, ...reta(CONCHA, OFERECE_P, ease(t, 6.0, 6.35)) });
    const Hm = frente(poseCartao('paulo', 482, 536), 0.05), Pd = V3(PAO_C.position.x, CMH + 0.12, PAO_C.position.z);
    glowT('q', Hm.x, Hm.y, Hm.z, 0.3, 0.8 * (1 - ease(t, 6.4, 6.9)));
    const ponta = fio('q', curva([[Hm.x, Hm.y, Hm.z], [lerp(Hm.x, Pd.x, 0.5), 0.92, -0.2], [Pd.x, Pd.y, Pd.z]]), t, ease(t, 6.36, 6.95), 0.95, 8, 0.5, 0.12, 'Paulo → mesa');
    if (t >= 6.4) _dar = { nome: 'a luz que Paulo passa', obj: ponta, destino: Pd, palavra: 7.0, desde: 6.4 };
    glowT('q', Pd.x, Pd.y - 0.02, Pd.z, 0.5, 0.8 * ease(t, 6.9, 7.35), 0.35);
  } else if (t < 9.28) {
    // ——— 06 · "na mesma noite em que": a sala da ceia, de noite, do alto; Jesus na cabeceira com o pão e o cálice na frente ———
    _cena = '06 mesma noite'; _foco = TODOS;
    quente(0.5);
    aberto(t, 8.40, 9.28, [SX, 6.75, 2.8], ABERTO0);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: B(t, 1), look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => ({ e: 'calmo', look: lk(k, i) }));
  } else if (t < 10.80) {
    // ——— 07 · "Jesus ia ser traído,": close de Jesus; em "traído" (10,12) o rosto fica triste (troca com a piscada) ———
    _cena = '07 traido'; _foco = ['jesus']; _alt = 0.25;
    quente(0.4);
    closeJ(t, 9.28, 10.80, -2.3, -2.42, 38);
    pessoa('jesus', SX, J(), { ...troca(t, 10.12, 'calmo', 'sad'), look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 11.84) {
    // ——— 08 · "ele pega o pão,": 3/4 — as duas mãos vão ao pão grande (10,92), seguram dos lados (11,22) e o erguem até o peito ———
    _cena = '08 pega o pao'; _foco = ['jesus']; _alt = 0.25; _objMin = 0.10;
    quente(0.6);
    tresQ(t, 10.80, 11.84, 36, 35);
    poe('jesus', SX, J());
    // [066 revisão] o pão 3D é levado PELAS MÃOS do tampo até a frente do peito, no plano do cartão (o desenhado do plano 09 tem o mesmo tamanho: K = 0,32 / 0,264)
    const sobe = ease(t, 11.25, 11.7); PAO_J.position.lerpVectors(V3(SX + 0.3, MH + 0.08, -4.62), V3(SX, 0.68, J() + 0.1), sobe);
    const pl = uvVis('jesus', PAO_J.position.clone().add(V3(-0.15, -0.02, 0)), 1), pr = uvVis('jesus', PAO_J.position.clone().add(V3(0.15, -0.02, 0)), 1);
    const SEGURA = { ...ikOut(-1, pl[0], pl[1]), ...ikOut(1, pr[0], pr[1]) };
    const pose = reta(MESA_M, SEGURA, ease(t, 10.92, 11.22));
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.15, sentado: true, ...pose }, L);
    _obj = ['pão', PAO_J];
  } else if (t < 13.07) {
    // ——— 09 · "agradece,": close de Jesus com o pão diante do peito; ele olha para o alto, alegre; uma coluna de luz dourada desce ao lado, atrás dele ———
    _cena = '09 agradece'; _foco = ['jesus']; _alt = 0.25; _objMin = 0.10;
    quente(0.8);
    closeJ(t, 11.84, 13.07, -2.32, -2.44, 38);
    const lz = ease(t, 11.84, 12.5); penumbra(0.8 * lz);
    coluna('p', SX + 0.72, J() - 0.8, 0, 1.2 * lz, 0.75);
    const olha = ease(t, 11.88, 12.2); if (olha > 0.99) _cima = ['jesus'];
    const pose = { ...ik(-1, 205, 540), ...ik(1, 395, 540) };
    pessoa('jesus', SX, J(), { e: 'alegre', blink: false, look: 0, cima: 1.15 * olha, sentado: true, ...pose, pao: 'inteiro', paoK: PAOK }, L);
    _obj = ['pão', () => { const q = paoInteiroUV(pose); return altCartao('jesus', q.u, q.v - q.h, q.v + q.h); }];
  } else if (t < 14.28) {
    // ——— 10 · "parte e solta": 3/4 pela direita — as mãos vão ao meio do pão e, em "parte" (13,07), puxam devagar: o pão se abre em duas metades (0,55 s) ———
    _cena = '10 parte'; _foco = ['jesus']; _alt = 0.25; _objMin = 0.10;
    quente(0.8);
    tresQD(t, 13.07, 14.28, 37, 35);
    const ERGUE = { ...ik(-1, 205, 540), ...ik(1, 395, 540) }, JUNTA = ERGUE, ABRE = { ...ikFora(-1, 170, 550), ...ikFora(1, 430, 550) };   // [066 revisão] parte com as mãos nos lados do pão (sem mãos no meio); (170, 530) cruzava os braços: v 550 é o mais alto com o cotovelo para fora
    const pose = misturaPose(misturaPose(ERGUE, JUNTA, ease(t, 13.07, 13.24)), ABRE, ease(t, 13.28, 13.85)), partiu = t >= 13.26;
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: 0, sentado: true, ...pose, pao: partiu ? 'metades' : 'inteiro', paoK: PAOK }, L);
    _obj = ['pão', () => { const q = partiu ? metadeUV(pose, -1) : paoInteiroUV(pose); return altCartao('jesus', q.u, q.v - q.h, q.v + q.h); }];
  } else if (t < 17.44) {
    // ——— 11 · "'isso aqui é meu corpo, entregue por vocês;'": 11a de lado, Jesus e Tomé (Jesus fala com as metades nas mãos) ·
    //      11b INSERT das mãos (15,75–16,60, câmera na altura do tampo, fov 24): em "entregue" (15,89) a mão esquerda leva uma metade até a mão em concha de Tomé
    //      (chega em 16,15, antes de "por", 16,32) · 11c de lado de novo, Tomé com o pão. O cálice 3D fica escondido durante a passagem (não parece que Tomé o pega) ———
    const ins = t >= 15.75 && t < 16.6;
    _cena = ins ? '11b insert entregue' : (t < 15.75 ? '11a meu corpo' : '11c meu corpo'); _foco = ins ? [] : ['jesus', 'tome']; _alt = ins ? 0 : 0.25; _objMin = ins ? 0.10 : 0;
    quente(0.9); CALICE.visible = false;
    if (ins) { limpaMesa(true); PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); camMove(t, 15.75, 16.6, [SX + 2.0, 0.84, -4.66], [SX + 1.94, 0.84, -4.66], [SX - 0.3, 0.7, -4.66], [SX - 0.3, 0.7, -4.66], 27); }
    else dois(1, t, t < 15.75 ? 14.28 : 16.6, t < 15.75 ? 15.75 : 17.44);
    poe('jesus', SX, J()); poe('tome', xS('tome'), zS('tome'));
    const ABRE = { ...ikFora(-1, 170, 550), ...ikFora(1, 430, 550) }, REPOUSO_T = { ...ik(-1, 250, 640), ...ik(1, 350, 640) }, SEGURA_T = { ...ik(-1, 250, 640), ...ikFora(1, 430, 535) };
    const deu = t >= 16.15;
    let pj, pt, kT = PAOK, naMao = false;
    if (ins) {
      // [066 revisão 2] INSERT: a mão de Jesus começa ALTA (a base do pão meia altura acima do tampo); de 15,95 a 16,15 as duas mãos vão ao MESMO ponto da tela
      //   (encontro(): ao alcance dos dois braços), o pão anda com a mão de Jesus até o toque e só então troca de cartão. A metade fica CENTRADA na mão (paoNaMao)
      //   e o paoK de Tomé compensa a distância dele à câmera (mesmo tamanho na tela nos dois cartões).
      naMao = true; kT = PAOK * cam.position.distanceTo(cards.tome.m.position) / cam.position.distanceTo(cards.jesus.m.position);
      const J_UP = { ...ABRE, ...ik(-1, 210, 488) }, T_UP = { ...ik(-1, 250, 640), ...ik(1, 430, 505), concha: 'd' };
      const A0 = poseCartao('jesus', ...maoDe(J_UP, -1).map((v, i) => i ? v + 150 : v)), B0 = poseCartao('tome', ...maoDe(T_UP, 1).map((v, i) => i ? v + 150 : v));
      const E = encontro('jesus', -1, A0, 'tome', 1, B0, [0.72, 0.68, 0.76, 0.64, 0.8, 0.6, 0.55, 0.5]) || { a: maoDe(J_UP, -1), b: maoDe(T_UP, 1) }; window._enc = E.l;
      const J_M = { ...ABRE, ...ik(-1, E.a[0], E.a[1]) }, T_M = { ...ik(-1, 250, 640), ...ik(1, E.b[0], E.b[1]), concha: 'd' };
      const k = ease(t, 15.82, 16.15);   // 10 quadros: o pão anda ≤ 5% da largura por quadro
      // a mão anda em LINHA RETA de alvo em alvo (o ik resolve o braço a cada quadro; o misturaPose passava pelo ponto de braço esticado e o pão afundava atrás do tampo)
      const ja = maoDe(J_UP, -1), ta = maoDe(T_UP, 1), jm = [lerp(ja[0], E.a[0], k), lerp(ja[1], E.a[1], k)], tm = [lerp(ta[0], E.b[0], k), lerp(ta[1], E.b[1], k)];
      // [066 revisão 3] o braço esquerdo de Jesus usa SEMPRE o mesmo lado de cotovelo (o mais baixo no ponto de encontro): ikRamo com s fixo, na ida e no recolhimento
      const sJ = [1, -1].find(r => bracoPos({ ...SOLTO, ...ikRamo(-1, E.a[0], E.a[1], r) }, -1).cot[1] >= bracoPos({ ...SOLTO, ...ikRamo(-1, E.a[0], E.a[1], -r) }, -1).cot[1]);   // o lado em que o cotovelo fica mais BAIXO (sem "Λ" nem "<")
      const kr = ease(t, 16.22, 16.6), jr = [lerp(E.a[0], 250, kr), lerp(E.a[1], 620, kr)];   // e Jesus recolhe a mão em linha reta
      pj = deu ? { ...ABRE, ...ikRamo(-1, jr[0], jr[1], sJ) } : { ...ABRE, ...ikRamo(-1, jm[0], jm[1], sJ) };
      // depois do toque, Tomé recolhe a mão para perto de si (o pão sai de trás da barba de Jesus), em linha reta
      const kv = ease(t, 16.18, 16.55), tv = [lerp(E.b[0], 395, kv), lerp(E.b[1], 520, kv)];
      pt = deu ? { ...ik(-1, 250, 640), ...ikOut(1, tv[0], tv[1]) } : { ...ik(-1, 250, 640), ...ikOut(1, tm[0], tm[1]), concha: 'd' };
    } else {
      // 11a / 11c (de lado): Tomé já com a mão em concha no fim de 11a; em 11c ele traz a metade para perto do peito
      pj = t < 15.75 ? ABRE : misturaPose({ ...ABRE, ...ik(-1, 250, 640) }, { ...ABRE, ...ik(-1, 250, 640) }, 1);
      pt = t < 15.75 ? misturaPose(REPOUSO_T, { ...ik(-1, 250, 640), ...ik(1, 440, 520), concha: 'd' }, ease(t, 15.4, 15.74)) : reta({ ...ik(-1, 250, 640), ...ikOut(1, 395, 520) }, SEGURA_T, ease(t, 16.6, 17.05));
    }
    pessoa('jesus', SX, J(), { e: fala(t, 14.28, 17.3, 'falaCalmo', 'calmo'), blink: false, look: -0.7, sentado: true, ...pj, pao: deu ? 'metade' : 'metades', paoK: PAOK, paoNaMao: naMao && !deu }, L);
    pessoa('tome', xS('tome'), zS('tome'), { e: deu ? 'alegre' : 'calmo', blink: false, look: 0.8, sentado: true, ...pt, ...(deu ? { pao: 'metade', paoK: kT, paoNaMao: naMao, concha: undefined } : {}) }, L);
    const qJ = metadeUV(pj, -1, PAOK, naMao), qT = metadeUV(pt, 1, kT, naMao);
    MARK.position.copy(deu ? poseCartao('tome', qT.u, qT.v) : poseCartao('jesus', qJ.u, qJ.v));
    if (t >= 15.7 && t < 16.6) _dar = { nome: 'a metade do pão para Tomé', obj: MARK, destino: deu ? MARK.position.clone() : poseCartao('tome', qT.u, qT.v), palavra: 16.32, desde: 15.7, recebe: 'tome', dono: deu ? 'tome' : 'jesus',
      alt: () => deu ? altCartao('tome', qT.u, qT.v - qT.h, qT.v + qT.h) : altCartao('jesus', qJ.u, qJ.v - qJ.h, qJ.v + qJ.h) };
    if (ins) _obj = ['metade do pão', () => deu ? altCartao('tome', qT.u, qT.v - qT.h, qT.v + qT.h) : altCartao('jesus', qJ.u, qJ.v - qJ.h, qJ.v + qJ.h)];
  } else if (t < 19.24) {
    // ——— 12 · "faz isso pra lembrar de mim": close de Jesus com a outra metade na mão direita; em "mim" (18,56) a mão esquerda vai ao peito (abaixo da barba) ———
    _cena = '12 lembrar de mim'; _foco = ['jesus']; _alt = 0.25;
    quente(0.9);
    closeJ(t, 17.44, 19.24, -2.42, -2.52, 38);
    const base = { ...ik(-1, 250, 640), ...ik(1, 405, 530) };
    pessoa('jesus', SX, J(), { e: fala(t, 17.44, 18.9, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...misturaPose(base, { ...base, ...PEITO_JE }, ease(t, 18.32, 18.68)), pao: 'metade', paoK: PAOK }, L);
  } else if (t < 21.84) {
    // ——— 13 · "e não é um 'lembrar' qualquer, sabe?": a mesa do alto; cada um ergue o seu pedaço de pão até o peito, um depois do outro, olhando para Jesus ———
    _cena = '13 nao qualquer'; _foco = TODOS;
    quente(1);
    aberto(t, 19.24, 21.84);
    const ergue = (i, P) => misturaPose(MESA_M, { ...MESA_M, ...ik(1, 350, 515) }, ease(t, 19.4 + i * 0.05, 19.85 + i * 0.05));
    pessoa('jesus', SX, J(), { e: 'alegre', blink: false, look: 0, sentado: true, ...ergue(0), pao: 'metade', paoK: PAOK }, L);
    mesa(t, L, (k, i) => ({ e: 'alegre', blink: B(t, i + 9), look: lk(k, i), ...ergue(i + 1), pao: 'metade' }));
  } else if (t < 23.84) {
    // ——— 14 · "é tipo manter vivo": close da lamparina no meio da mesa (pães e copos em volta); em "vivo" (22,96) a chama cresce e esquenta a mesa (rampa de 0,5 s) ———
    _cena = '14 manter vivo'; _foco = []; _objMin = 0.10;   // (Jesus ao fundo, fora do _foco: plano do objeto)
    // [066 revisão · regra 42] câmera mais alta, a lamparina INTEIRA no terço de baixo; a sala escurece (fundo mais escuro) e a chama laranja-vermelha,
    //   com contorno, cresce em "vivo" (22,96) com um brilho ATRÁS dela (do lado de lá, longe da lente)
    quente(1);
    camMove(t, 21.84, 23.84, [SX + 0.08, 1.35, -1.15], [SX + 0.07, 1.35, -1.3], [SX + 0.03, 0.85, -3.6], [SX + 0.03, 0.85, -3.6], 36);
    salaLuz(0.35); hemi.intensity *= 0.62; key.intensity *= 0.62; TOALHA.forEach(o => o.material.color.set('#a8784a'));   // toalha escura: a chama se destaca
    const vivo = ease(t, 22.8, 23.3);
    CHAMA.scale.set(1 + 0.9 * vivo, 1 + 1.5 * vivo, 1 + 0.9 * vivo); CHAMA.position.y = MH + 0.12 + 0.06 * vivo; LUZ_CHAMA.intensity = 0.3 + 0.5 * vivo;
    const Gc = atras(V3(SX + 0.07, MH + 0.15 + 0.06 * vivo, -3.0), 0.12); glowT('q', Gc.x, Gc.y, Gc.z, 0.22 + 0.22 * vivo, 0.45 + 0.35 * vivo);
    _obj = ['chama e lamparina', LAMP_MESA.filter(o => Math.abs(o.position.z + 3.0) < 0.01)];
    _lamp = 0;   // sem o brilho padrão das chamas (só o desta)
    pessoa('jesus', SX, J(), { e: 'calmo', blink: B(t, 1), look: 0, sentado: true, ...MESA_M }, L);
    // os onze ficam fora deste quadro (câmera ao longo do meio da mesa): não são desenhados neste plano (regra 26: decidido por plano)
  } else if (t < 25.44) {
    // ——— 15 · "o que tava prestes a acontecer.": de lado, Jesus e Filipe; Jesus sério e triste, a sala escurece um pouco; Filipe olha para ele, preocupado ———
    _cena = '15 prestes'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    quente(0.7);
    dois(-1, t, 23.84, 25.44);
    penumbra(0.3 * ease(t, 23.9, 24.7)); CHAMA.scale.setScalar(1);
    pessoa('jesus', SX, J(), { e: 'sad', blink: B(t, 2), look: 0.25, sentado: true, ...MESA_M }, L);
    pessoa('filipe', xS('filipe'), zS('filipe'), { ...troca(t, 24.4, 'calmo', 'sad'), look: -0.8, sentado: true, ...MESA_M }, L);
  } else if (t < 26.44) {
    // ——— 16 · "depois da ceia,": a mesa do alto, calma; o cálice continua diante de Jesus ———
    _cena = '16 depois da ceia'; _foco = TODOS;
    quente(1);
    aberto(t, 25.44, 26.44, ABERTO0, [SX, 6.5, 2.4]);
    pessoa('jesus', SX, J(), { e: 'calmo', blink: B(t, 1), look: 0, sentado: true, ...MESA_M }, L);
    mesa(t, L, (k, i) => ({ e: 'calmo', look: lk(k, i) }));
  } else if (t < 27.68) {
    // ——— 17 · "ele pega o cálice": 3/4 — as mãos vão ao cálice (26,60), seguram o bojo dos lados em "cálice" (26,95–27,00) e o trazem para perto do peito ———
    _cena = '17 pega o calice'; _foco = ['jesus']; _alt = 0.25; _objMin = 0.10;
    quente(0.9);
    tresQ(t, 26.44, 27.68, 36, 35);
    poe('jesus', SX, J());
    // [066 revisão] a taça 3D (com o pé) é levada PELAS MÃOS, já encostadas no bojo, até a frente do peito, no plano do cartão; o desenhado do plano 18 tem o mesmo tamanho (K 1,02) e o pé à vista
    const sobe = ease(t, 27.0, 27.5); CALICE.position.lerpVectors(V3(SX - 0.36, MH, -4.72), V3(SX, 0.58, J() + 0.12), sobe);
    const bo = CALICE.position.clone().add(V3(0, 0.16 * 1.5, 0)), cl = uvVis('jesus', bo.clone().add(V3(-0.12, 0, 0)), 1), cr = uvVis('jesus', bo.clone().add(V3(0.12, 0, 0)), 1);
    const pose = misturaPose(MESA_M, { ...ik(-1, cl[0], cl[1]), ...ik(1, cr[0], cr[1]) }, ease(t, 26.6, 26.95));
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.1, sentado: true, ...pose }, L);
    _obj = ['cálice', CALICE];
  } else if (t < 31.28) {
    // ——— 18 · "e manda 'esse cálice é a nova aliança no meu sangue;'": close de Jesus com o cálice (vinho escuro) nas duas mãos; em "nova aliança" (29,44)
    //      ele ergue o cálice um pouco, para eles, e uma coluna dourada desce atrás, à esquerda dele ———
    _cena = '18 nova alianca'; _foco = ['jesus']; _alt = 0.25; _objMin = 0.10;
    quente(1);
    closeJ(t, 27.68, 31.28, -2.28, -2.5, 38);
    const lz = ease(t, 29.3, 30.0); penumbra(0.8 * lz);
    coluna('p', SX - 0.72, J() - 0.8, 0, 1.2 * lz, 0.75);
    const pose = misturaPose({ ...ik(-1, 245, 488), ...ik(1, 355, 488) }, { ...ik(-1, 245, 478), ...ik(1, 355, 478) }, ease(t, 29.44, 29.85));
    pessoa('jesus', SX, J(), { e: fala(t, 28.24, 31.1, 'falaCalmo', 'calmo'), blink: false, look: 0, sentado: true, ...pose, calice: 'maos', caliceK: CALK, caliceFrente: true }, L);
    _obj = ['cálice', () => { const q = caliceUV(pose, 'maos'); return altCartao('jesus', q.u, q.top, q.bot); }];
  } else if (t < 32.52) {
    // ——— 19 · "toda vez que beber,": de lado — Jesus estende o cálice para Tomé; Tomé segura a haste (31,60) e bebe em "beber" (31,84): o cálice por cima da boca ———
    _cena = '19 beber'; _foco = ['jesus', 'tome']; _alt = 0.25;
    quente(1);
    dois(1, t, 31.28, 32.52);
    poe('jesus', SX, J()); poe('tome', xS('tome'), zS('tome'));
    // [066 revisão] o encontro das mãos fica FORA do corpo de Jesus (u 95, v 560: abaixo da barba, a 0,41 m do meio dele), na frente do peito de Tomé: nada passa na barba
    const SEGURA = { ...ik(-1, 225, 545), ...ik(1, 350, 640) }, ESTENDE = { ...ikFora(-1, 95, 535), ...ik(1, 350, 640) };
    const Jm = poseCartao('jesus', 95, 535 + 150), mt = uvVis('tome', Jm, 1);
    const PEGA_T = { ...ik(-1, 250, 640), ...ik(1, mt[0], mt[1]), concha: 'd' }, BEBE = { ...ik(-1, 250, 640), ...ik(1, 352, 486) };
    const passou = t >= 31.6;
    const pj = passou ? reta(ESTENDE, MESA_M, ease(t, 31.62, 32.0)) : reta(SEGURA, ESTENDE, ease(t, 31.28, 31.6));
    const pt = passou ? reta({ ...PEGA_T, concha: undefined }, BEBE, ease(t, 31.62, 32.0)) : reta({ ...ik(-1, 250, 640), ...ik(1, 350, 640) }, PEGA_T, ease(t, 31.28, 31.58));
    pessoa('jesus', SX, J(), { e: 'calmo', blink: false, look: -0.7, sentado: true, ...pj, ...(passou ? {} : { calice: 'e', caliceK: CALK }) }, L);
    pessoa('tome', xS('tome'), zS('tome'), { e: 'calmo', blink: false, look: 0.6, sentado: true, ...pt, ...(passou ? { calice: 'd', caliceK: CALK, caliceFrente: true, bracoFrente: 'd', concha: undefined } : {}) }, L);
    const qJ = caliceUV(pj, 'e'), qT = caliceUV(passou ? pt : PEGA_T, 'd');
    MARK.position.copy(passou ? poseCartao('tome', qT.u, qT.v) : poseCartao('jesus', qJ.u, qJ.v));
    _dar = { nome: 'o cálice para Tomé', obj: MARK, destino: poseCartao('tome', qT.u, qT.v), palavra: 31.84, desde: 31.28, recebe: 'tome', dono: passou ? 'tome' : 'jesus' };
  } else if (t < 34.32) {
    // ——— 20 · "faz isso em memória de mim": 3/4 de Jesus; em "memória" (33,24) as mãos se abrem para eles; em "mim" (33,68) a mão vai ao peito ———
    _cena = '20 memoria'; _foco = ['jesus']; _alt = 0.25;
    quente(1);
    tresQ(t, 32.52, 34.32, 40, 37);
    pessoa('jesus', SX, J(), { e: fala(t, 32.52, 34.2, 'falaCalmo', 'calmo'), blink: false, look: -0.2, sentado: true, ...reta(reta(MESA_M, PALMAS_S, ease(t, 33.08, 33.4)), PEITO_J, ease(t, 33.5, 33.85)) }, L);
  } else if (t < 35.76) {
    // ——— 21 · "aí Paulo arremata:": Corinto em 3/4; em "arremata" (34,80) Paulo ergue a palma para o rico ("esperem"); o rico para de comer e olha para ele ———
    _cena = '21 arremata'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 34.32, 35.76, [CX - 1.75, 1.7, 5.8], [CX - 1.75, 1.7, 5.65], [CX - 1.75, 1.0, -0.5], [CX - 1.75, 1.0, -0.5], 46);
    const para = ease(t, 35.0, 35.4);
    antes({ rico: { ...ricoCome(t, 1 - para), ...troca(t, 35.25, 'alegre', 'surprised'), look: lerp(0.1, -0.8, ease(t, 35.0, 35.3)) }, velho: { look: -0.7 }, mulher: { look: -0.6 } });
    pauloDePe({ e: fala(t, 34.32, 35.6, 'falaCalmo', 'calmo'), look: 0.6, ...misturaPose(SOLTO_P, ESPERA_P, ease(t, 34.72, 35.05)) });
  } else if (t < 37.32) {
    // ——— 22 · "sempre que esse pão é comido": o rico olha o pobre e lhe dá o pão que tinha na mão (chega à mão em concha em 36,30);
    //      o pobre leva o pão à boca e COME em "comido" (36,72), alegre ———
    _cena = '22 pao comido'; _foco = ['rico', 'pobre']; _alt = 0.25;
    tarde();
    frenteC(t, 35.76, 37.32, 0.4, 1.62, 1.71, 1.71, 4.4, 0);
    poe('rico', CX + SENT.rico, ZC); poe('pobre', CX + SENT.pobre, ZC);
    const tg = tigelaNasMaos(t, 'direita');
    const Rm = poseCartao('rico', 450, 560 + 150), Pm = poseCartao('pobre', 150, 545 + 150), M = Rm.clone().lerp(Pm, 0.5), mr = uvVis('rico', M, 1), mp = uvVis('pobre', M, 1);
    const R_DA = { ...ik(-1, 240, 560), ...ik(1, mr[0], mr[1] + 22) }, P_RECEBE = { ...ik(-1, mp[0], mp[1]), concha: 'e' }, P_BOCA = { ...ik(-1, 262, 398) };
    const deu = t >= 36.3;
    const pr = deu ? reta(R_DA, MESA_C, ease(t, 36.35, 36.8)) : reta(RICO_PILHA, R_DA, ease(t, 35.9, 36.3));
    const pp = deu ? reta({ ...P_RECEBE, concha: undefined }, P_BOCA, ease(t, 36.3, 36.7)) : reta({ ...ik(-1, 150, 560) }, P_RECEBE, ease(t, 35.8, 36.15));
    if (!deu) _fome = ['pobre'];
    corinto(t, L, k => ({
      rico: { e: 'alegre', blink: false, look: lerp(-0.3, 0.75, ease(t, 35.76, 36.0)), ...pr, ...(deu ? {} : { paoMao: 'd', bracoFrente: 'd' }), bochecha: 0.4 * (1 - ease(t, 36.4, 37.0)) },
      pobre: { ...troca(t, 36.45, 'surprised', 'alegre'), look: -0.6, ...pp, ...tg, ...(deu ? { paoMao: 'e', bracoFrente: 'e', bochecha: 0.6 * ease(t, 36.6, 36.9) } : {}) },
    }[k] ?? {}));
    const hr = maoDe(pr, 1), hp = maoDe(pp, -1);
    MARK.position.copy(deu ? poseCartao('pobre', hp[0], hp[1] - 22) : poseCartao('rico', hr[0], hr[1] - 22));
    if (t >= 35.95) _dar = { nome: 'o pão do rico para o pobre', obj: MARK, destino: poseCartao('pobre', hp[0], hp[1] - 22), palavra: 36.4, desde: 35.95, recebe: 'pobre', dono: deu ? 'pobre' : 'rico' };
  } else if (t < 38.60) {
    // ——— 23 · "e esse cálice é bebido,": a mulher sozinha, de frente; a mão pega o cálice da mesa (37,62) e o leva à boca: bebe em "bebido" (38,04) ———
    _cena = '23 calice bebido'; _foco = ['mulher']; _alt = 0.25; _objMin = 0.10;
    tarde();
    frenteC(t, 37.32, 38.60, SENT.mulher, 0.89, 1.35, 1.35, 3.3, 0.1);
    poe('mulher', CX + SENT.mulher, ZC);
    const cc = uvVis('mulher', V3(CALICE_C.position.x, CMH + 0.065 * 1.1, CALICE_C.position.z), 1), PEGA = { ...ik(-1, 240, 560), ...ik(1, cc[0], cc[1]) }, BEBE = { ...ik(-1, 240, 560), ...ik(1, 350, 470) };
    const pegou = t >= 37.62, pose = misturaPose(misturaPose(MESA_C, PEGA, ease(t, 37.36, 37.62)), BEBE, ease(t, 37.66, 37.98));
    corinto(t, L, k => k === 'mulher' ? { e: 'calmo', blink: false, look: 0.2, ...pose, ...(pegou ? { calice: 'd', caliceK: 0.75, caliceFrente: true, bracoFrente: 'd' } : {}) } : {});
    _obj = pegou ? ['cálice', () => { const q = caliceUV(pose, 'd', 0.75); return altCartao('mulher', q.u, q.top, q.bot); }] : ['cálice', CALICE_C];
  } else if (t < 39.56) {
    // ——— 24 · "vocês tão anunciando": Paulo, mais perto; em "anunciando" (39,04) as duas mãos se abrem para a mesa ———
    _cena = '24 anunciando'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 38.60, 39.56, [CX - 3.1, 1.45, 2.6], [CX - 3.05, 1.45, 2.45], [CX - 2.55, 1.15, -0.4], [CX - 2.55, 1.15, -0.4], 44);
    corinto(t, L, k => ({ pobre: { e: 'alegre', look: -0.6 }, rico: { e: 'alegre', look: -0.6 } }[k] ?? { look: -0.6 }));
    pauloDePe({ e: fala(t, 38.6, 39.5, 'falaCalmo', 'calmo'), look: 0.5, ...misturaPose(SOLTO_P, ABRE_P, ease(t, 38.92, 39.28)) });
  } else if (t < 40.85) {
    // ——— 25 · "a morte dele —": o rico e o pobre lado a lado, com pão; em "morte" (39,68) os dois baixam os olhos (reverentes) e a tarde escurece um pouco, em rampa ———
    _cena = '25 morte'; _foco = ['rico', 'pobre']; _alt = 0.25;
    const dim = ease(t, 39.6, 40.4); tarde(1 - 0.22 * dim); LAMPS_C.forEach(l => l.intensity = 0.8 + 0.3 * dim);
    frenteC(t, 39.56, 40.85, 0.4, 1.62, 1.71, 1.71, 4.0, 0);
    corinto(t, L, k => ({ rico: troca(t, 39.7, 'calmo', 'reverente'), pobre: { ...troca(t, 39.78, 'calmo', 'reverente') } }[k] ?? {}));
  } else if (t < 42.44) {
    // ——— 26 · "até o dia em que ele volte.": a mulher, de frente; uma coluna de luz dourada desce de fora do quadro, atrás dela, ao lado (longe da cabeça);
    //      a tarde clareia de novo, em rampa; em "volte" (41,76) ela olha para o alto, alegre ———
    _cena = '26 volte'; _foco = ['mulher']; _alt = 0.25;
    const sobe = ease(t, 40.9, 41.8); tarde(0.78 + 0.22 * sobe);
    frenteC(t, 40.85, 42.44, SENT.mulher, 0.89, 1.35, 1.35, 3.3, 0.1);
    coluna('p', CX + SENT.mulher + 0.55, ZC - 2.0, 0, 1.0 * sobe, 0.55);
    const olha = ease(t, 41.35, 41.72); if (olha > 0.99) _cima = ['mulher'];
    corinto(t, L, k => k === 'mulher' ? { ...troca(t, 41.5, 'calmo', 'alegre'), look: 0.15, cima: 1.15 * olha } : {});
  } else if (t < 45.04) {
    // ——— 27 · "e eu fico pensando como um gesto tão simples": o rico sozinho, perto; ele ergue o último pão (42,5–42,9) e, em "gesto" (43,84),
    //      o parte devagar em duas metades, como Jesus fez ———
    _cena = '27 gesto simples'; _foco = ['rico']; _alt = 0.25; _objMin = 0.10;
    tarde();
    frenteC(t, 42.44, 45.04, 0, 0.89, 1.35, 1.35, 3.3, 0.1);
    poe('rico', CX, ZC);
    const pc = uvVis('rico', PAO_R.position, 1), K = 1.2, PEGA = { ...ik(-1, pc[0] - 66, pc[1] + 29), ...ik(1, pc[0] + 66, pc[1] + 29) }, ERGUE = { ...ik(-1, 232, 540), ...ik(1, 368, 540) }, JUNTA = ERGUE, ABRE = { ...ikFora(-1, 190, 550), ...ikFora(1, 410, 550) };
    const pegou = t >= 42.78, partiu = t >= 43.98;
    const pose = misturaPose(misturaPose(misturaPose(misturaPose(MESA_C, PEGA, ease(t, 42.5, 42.78)), ERGUE, ease(t, 42.85, 43.25)), JUNTA, ease(t, 43.8, 43.96)), ABRE, ease(t, 44.0, 44.55));
    corinto(t, L, k => k === 'rico' ? { e: 'alegre', blink: false, look: 0, ...pose, ...(pegou ? { pao: partiu ? 'metades' : 'inteiro', paoK: K } : {}) } : {});
    _obj = pegou ? ['pão', () => { const q = partiu ? metadeUV(pose, 1, K) : paoInteiroUV(pose, K); return altCartao('rico', q.u, q.v - q.h, q.v + q.h); }] : ['pão', PAO_R];
  } else if (t < 47.04) {
    // ——— 28 · "carrega um peso tão real,": 3/4 pela direita — o rico leva a metade da direita até a mão em concha do pobre (chega em "peso", 45,50);
    //      os dois seguram a sua metade e se olham; em "real" (46,16) uma luz quente acende ATRÁS deles ———
    _cena = '28 peso real'; _foco = ['rico', 'pobre']; _alt = 0.25;
    tarde();
    frenteC(t, 45.04, 47.04, 0.4, 1.62, 1.71, 1.71, 4.4, 0);   // [066 revisão] de frente, nivelada (no 3/4 o tampo e a cabeça não cabiam juntos na regra)   // nivelada (regra 9), 3/4 pela direita
    poe('rico', CX, ZC); poe('pobre', CX + SENT.pobre, ZC);
    const K = 1.2, ABRE = { ...ikFora(-1, 190, 550), ...ikFora(1, 410, 550) }, Rm = poseCartao('rico', 410, 550 + 150), Pm = poseCartao('pobre', 160, 548 + 150), M = Rm.clone().lerp(Pm, 0.5), mr = uvVis('rico', M, 1), mp = uvVis('pobre', M, 1);
    const R_DA = { ...ABRE, ...ik(1, mr[0], mr[1]) }, P_RECEBE = { ...ik(-1, mp[0], mp[1]), concha: 'e' }, P_SEGURA = { ...ik(-1, 200, 545) };
    const deu = t >= 45.5;
    const pr = deu ? reta(R_DA, { ...ABRE, ...ik(1, 400, 590) }, ease(t, 45.55, 46.0)) : reta(ABRE, R_DA, ease(t, 45.06, 45.5));
    const pp = deu ? reta({ ...P_RECEBE, concha: undefined }, P_SEGURA, ease(t, 45.55, 46.05)) : reta({ ...ik(-1, 240, 560) }, P_RECEBE, ease(t, 45.04, 45.4));
    corinto(t, L, k => ({
      rico: { e: 'alegre', blink: false, look: 0.7, ...pr, pao: deu ? 'metadeE' : 'metades', paoK: K, paoNaMao: true },   // [066 revisão 2] metades centradas na mão: a troca de cartão não salta
      pobre: { e: deu ? 'alegre' : 'surprised', blink: false, look: -0.7, ...pp, ...(deu ? { pao: 'metadeE', paoK: K, paoNaMao: true } : {}) },
    }[k] ?? {}));
    const qR = metadeUV(pr, 1, K, true), qP = metadeUV(deu ? pp : P_RECEBE, -1, K, true);
    MARK.position.copy(deu ? poseCartao('pobre', qP.u, qP.v) : poseCartao('rico', qR.u, qR.v));
    _dar = { nome: 'a metade do rico para o pobre', obj: MARK, destino: poseCartao('pobre', qP.u, qP.v), palavra: 45.56, desde: 45.04, recebe: 'pobre', dono: deu ? 'pobre' : 'rico' };
    const G = atras(poseCartao('rico', 300, 560), 0.25).lerp(atras(poseCartao('pobre', 300, 560), 0.25), 0.5);
    glowT('q', G.x, G.y, G.z, 1.3, 0.55 * ease(t, 45.95, 46.55), 1.1);
  } else {
    // ——— 29 · "como se a lembrança virasse presença na hora.": a mesa inteira, de frente e do alto; todos comem juntos; em "presença" (48,48)
    //      uma coluna de luz dourada desce atrás da mesa (de fora do quadro), entre a mulher e o rico; a câmera recua até o fim ———
    // [066 revisão] plano MÉDIO do alto dos quatro sentados (≥ 20% da altura); a coluna dourada desce de fora do quadro ATRÁS das colunas e do telhado
    //   (z −3,65, entre o pórtico e o muro) e a luz chega à mesa (uma poça quente no tampo, entre a mulher e o rico). Paulo fica fora deste quadro.
    _cena = '29 presenca'; _foco = [...CORINTO]; _aberto = true; _alt = 0.20;   // plano do ALTO (y − alvo ≥ 1,2): o tampo na frente, visto de cima
    tarde();
    camMove(t, 47.04, DUR, [CX - 0.475, 2.55, 4.6], [CX - 0.475, 2.55, 4.52], [CX - 0.475, 0.78, ZC], [CX - 0.475, 0.8, ZC], 59.5);
    const lz = ease(t, 48.3, 49.1);
    coluna('p', CX - 0.45, -3.65, 0, 1.0 * lz, 0.6);
    glowT('q', CX - 0.45, CMH + 0.03, CMZ - 0.05, 1.1, 0.45 * ease(t, 48.6, 49.3), 0.32);
    corinto(t, L, (k, i) => ({ e: 'alegre', blink: B(t, i + 50), look: { velho: 0.3, mulher: 0.2, rico: 0.35, pobre: -0.35 }[k], cima: k === 'mulher' ? 0 : 0, ...(k === 'rico' || k === 'pobre' ? { ...MESA_C, ...ik(k === 'rico' ? 1 : -1, k === 'rico' ? 360 : 240, 540), pao: k === 'rico' ? 'metade' : 'metadeE', paoK: 1.0 } : {}) }));
    pauloDePe({ e: 'alegre', look: 0.6, ...misturaPose(SOLTO_P, { ...ik(-1, 255, 520), ...ik(1, 345, 520), concha: true }, ease(t, 48.4, 48.8)) });   // [066 revisão · regra 4] mãos em concha à frente do peito
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  if (_lamp > 0) lampGlowAgora(_lamp);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node audit-teste062.mjs historias/066-corintios11 <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  // — herdadas —
  if (T === 'cortado' && _cena.startsWith('22')) c('pobre').position.x += 0.6;
  if (T === 'bloqueado' && _cena.startsWith('22')) { const P = c('pobre').position; c('rico').position.set(P.x, 0, P.z + 0.8); c('rico').rotation.set(0, yawDe(c('rico')), 0); }
  if (T === 'citado' && _cena.startsWith('21')) _foco = [];
  if (T === 'planoCurto' && _cena.startsWith('18') && t > 29.5 && t < 29.8) _cena = '18b curto';
  if (T === 'particula' && _cena.startsWith('04')) { const F = rostoCartao('paulo'); const m = glowT('q', F.x, F.y, F.z + 0.15, 0.12, 1); if (m) _parts.push(['teste', m]); }
  if (T === 'disco' && _cena.startsWith('04')) glowT('p', PAU[0] + 0.5, 1.5, PAU[1] - 0.5, 0.6, 0.8);
  if (T === 'aureola' && _cena.startsWith('09')) coluna('p', SX, J() - 0.5, 0, 0.8, 0.9);
  if (T === 'fala' && _cena.startsWith('18')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'brilho' && _cena.startsWith('25')) { const k = ease(t, 40.0, 40.2); hemi.intensity *= 1 + 9 * k; key.intensity *= 1 + 6 * k; }
  if (T === 'ceuCinza' && _cena.startsWith('26')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'darNaoChega' && _cena.startsWith('11') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.6, 0));
  if (T === 'fioDestinoFora' && _cena.startsWith('05')) { const f = _fios.find(f => f.nome === 'Paulo → mesa'); if (f) f.destino = f.destino.clone().add(V3(-4, 0, 0)); }
  if (T === 'mesa15' && _cena.startsWith('22')) camAt([cam.position.x, 0.8, cam.position.z], [_alvo.x, 0.8, _alvo.z], cam.fov);   // câmera baixa: o tampo sobe no quadro
  // — novas da 066 —
  // [066 · regra 9 em Corinto] a câmera ATRÁS da fileira (o tampo fica atrás de quem senta): precisa acusar "SENTADO sem o tampo" (tampoNaFrente com MESA_BOX_C)
  if (T === 'mesaCorinto' && _cena.startsWith('25')) camAt([_alvo.x, 1.9, ZC - 4.2], [_alvo.x, 1.02, ZC], cam.fov);
  // [066 · regra 8/27] objeto-chave DESENHADO no cartão pequeno: o pão do "parte" com paoK 0,4
  if (T === 'paoPequeno' && _cena.startsWith('10')) { const ERGUE = { ...ik(-1, 205, 540), ...ik(1, 395, 540) }; _obj = ['pão', () => { const q = paoInteiroUV(ERGUE, 0.4); return altCartao('jesus', q.u, q.v - q.h, q.v + q.h); }]; }
  // [066 · fome leve] quem está com fome (tigela vazia) sorrindo
  if (T === 'fomeSorri' && _cena.startsWith('01')) _pose.pobre.e = 'alegre';
  // [066 · regra 32] quem recebe sem a mão em concha (e ainda sem o objeto) na palavra
  if (T === 'recebeSemConcha' && _cena.startsWith('04')) { _pose.paulo.concha = null; _pose.paulo.segura = false; }
  // [066 revisão] cabeça de quem está em dois no foco abaixo de 60% (câmera alta demais): Tomé, o segundo do foco
  if (T === 'cabecaDois' && _cena.startsWith('11a')) camAt([cam.position.x, cam.position.y + 1.0, cam.position.z], [_alvo.x, _alvo.y + 1.0, _alvo.z], cam.fov);
  // [066 revisão] o objeto passado sem dono num quadro, e escondido atrás de outro cartão
  if (T === 'darSemDono' && _cena.startsWith('22') && _dar) _pose[_dar.dono].segura = false;
  if (T === 'darEscondido' && _cena.startsWith('19') && _dar && _dar.dono === 'tome') MARK.position.copy(atras(poseCartao('jesus', 300, 560), 0.3));
  // [066 revisão 2] o pão "salta" no toque: desloca 0,3 m num quadro
  if (T === 'darSalta' && _cena.startsWith('11b') && t >= 16.15) MARK.position.add(V3(0, 0, 0.3));
  // [066 revisão 3] o cotovelo esquerdo de Jesus vira para o outro lado no recolhimento (o defeito do "<")
  if (T === 'cotoveloVira' && _cena.startsWith('11b') && t >= 16.4) { const P = _pose.jesus.arms, m = bracoPos(P, -1).mao, s0 = ramoDe(P, -1); Object.assign(P, ikRamo(-1, m[0], m[1], -s0)); }
  // [066] o vinho do cálice vermelho-vivo (parece sangue)
  if (T === 'vinhoVermelho' && _cena.startsWith('17')) CALICE.children[3].material.color.set('#d01818');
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
