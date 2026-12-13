// 072 · Lucas 7 — Jesus perdoa a pecadora, na casa de Simão, o fariseu (narração 069_lucas-7-perdao-da-pecadora.mp3, 80,24 s; a última palavra termina em 80,32) — estilo Cartoon 3D.
// Sem texto, letras ou números (as moedas da parábola são lisas). Deus só como LUZ suave atrás (coluna de fora do quadro). Nada sensual: o gesto aos pés é de REVERÊNCIA
// (câmera ALTA, de lado: regra 1/37), o rosto dela nunca junto do rosto dele, a mão de ninguém no rosto de outro (31). Simão desconfiado (sobrancelha erguida), nunca com raiva (39).
// Base: o motor/AUDIT de 066-corintios11 (cópia mais recente: ikFora/ikOut/reta, cotovelo que não troca de lado, salto do _dar) e os cenários de 050-mulher-unge
// (a casa e a sala de Simão, a bacia e o óleo intocados, o quadro da parábola, o balão de pensamento). O frasco de alabastro agora é 3D e vai SEMPRE pela mão (regra 16).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 81.06;   // áudio (80,24) + respiro de 0,8 s do render.sh: a câmera do plano final anda até o último quadro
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
let PAREDE_E, PAREDE_D, FUNDO = [], TAMPO = null;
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
  add(scene, new THREE.Mesh(box(2.4, 0.04, 2.0), toon('#a87a2a')), SX, 0.045, -5.6, 0);   // [072 · regra 49] 1,5 cm acima dos tapetes de lado (z-fighting)
  // a mesa (baixa, com toalha)
  const mz = (MZ0 + MZ1) / 2, ml = MZ1 - MZ0;
  TAMPO = add(scene, new THREE.Mesh(box(MW, 0.08, ml), toon('#8a5a34')), SX, MH - 0.04, mz, 0.03);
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
// ——— lágrimas (lição 043): gota azul com contorno, em 3D na frente do cartão ———
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }
// [revisão · regra 106] o TRAÇO da lágrima: faixa azul com contorno, do canto do olho até a gota (plano voltado para a câmera, girado na direção A→B)
const tracoCv = (() => { const c = canvas(160, 40), g = c.getContext('2d'); g.lineCap = 'round'; g.beginPath(); g.moveTo(18, 20); g.lineTo(142, 20); g.strokeStyle = INK; g.lineWidth = 30; g.stroke();
  g.beginPath(); g.moveTo(18, 20); g.lineTo(142, 20); g.strokeStyle = '#8fd4f6'; g.lineWidth = 16; g.stroke(); return c; })();
const TRACOS = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(tracoCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; m.visible = false; scene.add(m); return m; });
// o fio em duas passadas: primeiro TODO o contorno (faixa de tinta), depois o miolo âmbar por cima (sem listras nas emendas)
const fioCv = ink => { const c = canvas(160, 40), g = c.getContext('2d'); g.lineCap = 'round'; g.beginPath(); g.moveTo(18, 20); g.lineTo(142, 20);
  if (ink) { g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); } else { g.strokeStyle = '#f5b83c'; g.lineWidth = 17; g.stroke(); } return c; };
const FIOS = Array.from({ length: 20 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(fioCv(i % 2 === 0)), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = i % 2 === 0 ? 5 : 6; m.visible = false; scene.add(m); return m; });
let _tr = 0, _tracosReg = [], _fi2 = 0;
function traco2(m, A, B, w) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), d = B.clone().sub(A), dx = d.dot(R), dy = d.dot(U), L = Math.hypot(dx, dy);
  if (L < 1e-4) return; m.visible = true; m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), Math.atan2(dy, dx))); m.scale.set(L * 160 / 124, w * 40 / 30, 1); }
function traco(A, B, w = 0.022, pool = TRACOS) { const m = pool === TRACOS ? TRACOS[_tr++] : pool[_fi2++]; if (!m) return; if (pool !== TRACOS) { const m2 = pool[_fi2++]; if (m2) traco2(m2, A, B, w); } const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), d = B.clone().sub(A);
  const dx = d.dot(R), dy = d.dot(U), L = Math.hypot(dx, dy); if (L < 1e-4) { m.visible = false; return; }
  const ex = L * 160 / 124;   // as pontas arredondadas da textura ficam além de A e B
  m.visible = true; m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), Math.atan2(dy, dx))); m.scale.set(ex, w * 40 / 30, 1); }   // a faixa azul+contorno ocupa 30 dos 40 px da textura
// ——— [072] a CABECEIRA continua sob Jesus: nos planos de frente e de lado o tampo fica entre a câmera e ele (regra 9); nos planos do ALTO ela some (os pés ficam à vista)
const CAB = new THREE.Group(); scene.add(CAB);
add(CAB, new THREE.Mesh(box(MW, 0.08, 0.72), toon('#8a5a34')), SX, MH - 0.04, MZ0 - 0.38, 0.03);
add(CAB, new THREE.Mesh(box(MW - 0.1, 0.01, 0.7), toon('#f2ead8')), SX, MH + 0.012, MZ0 - 0.38, 0);
for (const sd of [-1, 1]) add(CAB, new THREE.Mesh(box(0.02, MH - 0.06, 0.72), toon('#e2d4b4')), SX + sd * (MW / 2 + 0.012), (MH - 0.06) / 2 + 0.02, MZ0 - 0.38, 0.012);
const MESA_BOX = new THREE.Box3(V3(SX - MW / 2 - 0.03, 0, MZ0 - 0.75), V3(SX + MW / 2 + 0.03, MH, MZ1));   // com a cabeceira
// [072] Jesus fica num banco ALTO (JY = 0,25 m) com os pés num ESCABELO: os pés sobem e a mulher, curvada, chega com a cabeça até eles (regra 37)
// [072 revisão] sem escabelo (o tampo dele cobria a boca dela): Jesus no banco, pés no chão (JY = 0), pés 1,3× (os de 1,75× pareciam pães)
const JY = 0, PESK = 1.5;   // [revisão · item 16] 1,5× (1,75× pareciam pães; com 1,3× os pés ficam < 3% da altura nos inserts com Jesus inteiro)
const ESCABELO = new THREE.Object3D();
const MESA_BOX0 = new THREE.Box3(V3(SX - MW / 2 - 0.03, 0, MZ0), V3(SX + MW / 2 + 0.03, MH, MZ1));         // sem a cabeceira

// ——— [072] o FRASCO de alabastro em 3D (creme, corpo redondo, gargalo comprido, selo dourado). Ele é sempre posto PELA MÃO (regra 16):
//     a posição sai das mãos da mulher a cada quadro (frascoNaMao); 'duas' = entre as duas mãos (pega pelo corpo), 'd' = só a mão direita (pega pelo gargalo)
const FRASCO = new THREE.Group(); scene.add(FRASCO);
const FR_TILT = new THREE.Group(); FRASCO.add(FR_TILT);
{ const corpo = esfera(0.072, 20, 14); corpo.scale(1, 1.45, 1);
  add(FR_TILT, new THREE.Mesh(corpo, toon('#f8f0de')), 0, 0.105, 0, 0.012);
  for (const [y, s] of [[0.07, 1.0], [0.13, 0.96]]) { const v = new THREE.Mesh(new THREE.TorusGeometry(0.071 * s, 0.004, 6, 24), toon('#e2d2b4')); v.rotation.x = Math.PI / 2; add(FR_TILT, v, 0, y, 0, 0); }
  add(FR_TILT, new THREE.Mesh(cil(0.022, 0.03, 0.09, 14), toon('#f2e8d2')), 0, 0.245, 0, 0.01);
  add(FR_TILT, new THREE.Mesh(cil(0.03, 0.03, 0.014, 14), toon('#e8dcc0')), 0, 0.293, 0, 0.008); }
const FR_SELO = add(FR_TILT, new THREE.Mesh(cil(0.03, 0.032, 0.022, 14), toon('#d8a038')), 0, 0.31, 0, 0.008);
const FR_BOCA = new THREE.Object3D(); FR_BOCA.position.set(0, 0.305, 0); FR_TILT.add(FR_BOCA);
const aCam = (P, d) => P.clone().add(cam.position.clone().sub(P).normalize().multiplyScalar(d));   // ponto puxado d metros para a câmera, no raio dela (a projeção não muda)
let _frasco = null;   // { dono, modo, G (pega no mundo) } — para a AUDIT (regra 16)
const _fwd = new THREE.Vector3(), _qz = new THREE.Quaternion();
// [revisão · item 1] a MÃO que segura o frasco pelo gargalo fica À FRENTE dele (o frasco 3D tapava a mão desenhada no cartão: parecia braço sem mão)
const maoCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(22, 40); g.quadraticCurveTo(26, 16, 64, 18); g.quadraticCurveTo(108, 18, 108, 56); g.quadraticCurveTo(110, 100, 66, 104); g.quadraticCurveTo(24, 106, 22, 72); g.closePath();
  g.fillStyle = '#d8a882'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // punho fechado em volta do gargalo
  g.lineWidth = 5; g.lineCap = 'round'; for (const y of [42, 62, 82]) { g.beginPath(); g.moveTo(108, y - 4); g.quadraticCurveTo(92, y + 2, 84, y + 4); g.stroke(); } return c; })();
const MAO_FR = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.12), new THREE.MeshBasicMaterial({ map: tex(maoCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); MAO_FR.renderOrder = 7; MAO_FR.visible = false; scene.add(MAO_FR);
function frascoNaMao(k, modo = 'duas', tilt = 0, aberto = false) {
  const hs = _maos[k]; if (!hs) return;
  const G = modo === 'duas' ? hs[0].clone().add(hs[1]).multiplyScalar(0.5) : modo === 'e' ? hs[0].clone() : hs[1].clone();
  const pega = modo === 'duas' ? 0.105 : 0.235;   // 'e'/'d': pela mão no gargalo   // altura da pega no frasco (corpo ou gargalo)
  const F = aCam(G, 0.1);   // 0,1 m à frente da mão, no RAIO da câmera (com a câmera alta, 'frente' na horizontal descia o frasco na tela)
  FRASCO.visible = true; FRASCO.quaternion.identity();
  cam.getWorldDirection(_fwd); _fwd.y = 0; _fwd.normalize(); _qz.setFromAxisAngle(_fwd, -tilt); FR_TILT.quaternion.copy(_qz);   // tilt > 0: a boca vai para a ESQUERDA da tela
  const off = V3(0, pega, 0).applyQuaternion(_qz); FRASCO.position.copy(F).sub(off);
  FR_SELO.visible = !aberto;
  _frasco = { dono: k, modo, G: F.clone() };
  if (modo !== 'duas' && TESTE !== 'maoSome') { MAO_FR.visible = true; MAO_FR.position.copy(aCam(G, 0.2)); MAO_FR.quaternion.copy(cam.quaternion); MAO_FR.scale.setScalar(cards[k].m.scale.x); _frasco.mao = MAO_FR; }
}
const bocaFrasco = () => FR_BOCA.getWorldPosition(new THREE.Vector3());
// o fio de perfume (contas âmbar com contorno, em curva) da boca do frasco até os pés; k = até onde a ponta já chegou (0..1)
const PERF = Array.from({ length: 44 }, () => { const m = add(scene, new THREE.Mesh(esfera(0.022, 12, 10), new THREE.MeshBasicMaterial({ color: '#f5b83c', fog: false, visible: false })), 0, -9, 0, 0); m.visible = false; return m; });   // [revisão · item 1] as contas só marcam o trajeto (AUDIT); o desenho é a faixa FIOS   // [revisão · item 1] âmbar CHAPADO (o toon saía escuro na câmera alta: o fio lia como um traço preto), com contorno
const PERF_PONTA = new THREE.Object3D(); scene.add(PERF_PONTA);
function fioPerfume(t, A, Bp, k) {
  PERF.forEach(m => m.visible = false); if (k <= 0.001) return null;
  const C = A.clone().lerp(Bp, 0.5); C.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), -0.02);   // [072 revisão] o fio CAI quase reto, de cima para os pés
  const cv = new THREE.QuadraticBezierCurve3(A, C, Bp), n = PERF.length;
  for (let i = 0; i < n; i++) { const u = (i / n + t * 0.4) % 1; if (u > k) continue; const m = PERF[i]; m.visible = true; m.position.copy(cv.getPointAt(u)); m.scale.setScalar(0.95 + 0.1 * Math.sin(i * 2.3 + t * 9)); }
  // [revisão · item 1] o FIO sólido: faixa âmbar com contorno (voltada para a câmera) da boca do frasco até a ponta, por cima das contas
  { const kk = Math.min(1, k); traco(aCam(cv.getPointAt(0), 0.03), aCam(cv.getPointAt(kk), 0.03), 0.05, FIOS); }   // uma faixa só (o fio cai quase reto)
  PERF_PONTA.position.copy(cv.getPointAt(Math.min(1, k))); return PERF_PONTA;
}

// ——— [072] onde um ponto do mundo APARECE no desenho do cartão k (de 050): desfaz o lean e o deslocamento do corpo (dy)
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
function noDesenho(k, Wp, dy = 0, lean = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = rotCard(u, v, -lean); return [u2, v2 - dy]; }
// coordenadas da CABEÇA (sem o deslocamento do corpo, sem o aceno, sem o lean) de um ponto do mundo no cartão k
function localCabeca(k, Wp) { const po = _pose[k] || {}, desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
  const [u, v] = noDesenho(k, Wp, 0, po.lean || 0); return [u - (po.nega || 0), v - desce - (po.aceno || 0)]; }
// os pés de Jesus (desenhados na base do cartão: u = 262/340, v = 950; os pés não descem com o sentado)
const peJ = (lado = 0) => doCartao('jesus', lado < 0 ? 262 : lado > 0 ? 340 : 300, 950);

// ——— [072 · regra 12 · revisão v2] LÁGRIMAS: gota CURTA que nasce na BORDA de fora do contorno, na altura do olho (|u − 300| = 150, v 300, girada com o p.cabeca),
//     fica 0,15 s presa ao contorno com um rastro de no máximo 1/4 da largura do olho (10 de 44), e então cai RETA (só o y desce; x e z fixos).
//     Nada de haste atravessando a bochecha (as "agulhas" da v73). O desenho é no mundo (gota 3D à frente do cartão); a AUDIT confere em coordenadas da cabeça.
let _gotasReg = [];
function lagrimas(t, k, ts, chaoY = 0.05) {
  const po = _pose[k] || {}, ac = po.aceno || 0, ng = po.nega || 0;
  if (po.rostoChao) return;   // de costas ou com a nuca para a câmera não há lágrima
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > 1.4) continue; const s = i % 2 ? 1 : -1;
    const cb = (po.cab || 0) * Math.PI / 180, rc = (u, v) => { const x = u - 300, y = v - 430; return [300 + x * Math.cos(cb) - y * Math.sin(cb), 430 + x * Math.sin(cb) + y * Math.cos(cb)]; };
    const pc = (du, v) => { const [u2, v2] = rc(300 + s * du, v); return poseCartao(k, u2 + ng, v2 + ac); };
    const cu = TESTE === 'lagrimaOrelha' ? 205 : 150;
    // depois de solta, só o y muda
    let P, fase;
    if (a <= 0.15) { P = pc(cu, 300 + 10 * a / 0.15); fase = 'olho'; }
    else { P = pc(cu, 310);   /* no plano 08 a cabeça fica parada: a borda de soltura é a mesma em todo quadro (a AUDIT barra o andar na horizontal) */ const c = a - 0.15; P.y -= 4.9 * c * c; fase = 'cai'; }
    if (TESTE === 'lagrimaSobe' && fase === 'cai') P.y += 0.25 * (a - 0.15);
    if (TESTE === 'lagrimaNariz' && fase === 'cai') P.copy(poseCartao(k, 300 + s * 20, 300 + ac + 120 * Math.min(1, (a - 0.15) / 0.3)));
    if (TESTE === 'lagrimaAgulha' && fase === 'cai') P.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), -s * 0.3 * (a - 0.15));
    if (P.y < chaoY) continue;
    gota(aCam(P, 0.04), a < 0.15 ? 0.6 + 0.4 * a / 0.15 : 1);
    // rastro curtinho preso ao contorno enquanto a gota nasce (≤ 1/4 da largura do olho)
    let rastro = 0; if (a < 0.3) { const R0 = pc(cu, 290), R1 = pc(cu, 300); traco(aCam(R0, 0.035), aCam(R1, 0.035), 0.012); rastro = 10; }
    if (TESTE === 'lagrimaAgulha') { traco(aCam(pc(60, 300), 0.035), aCam(pc(cu, 300), 0.035), 0.012); rastro = 90; }
    _gotasReg.push({ id: `${k}${i}@${t0}`, P: P.clone(), fase, dono: k, rastro });
  }
}
// perfume no ar: pontinhos dourados que sobem devagar dos pés, ondulando, do lado de FORA (para a esquerda da tela, longe do rosto dela)
function perfumeAr(t, t0, k = 1, P = peJ(), alt = 0.9, n = 8) {
  if (t < t0 || k <= 0) return; const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; r.normalize();
  for (let i = 0; i < n; i++) { const per = 2.2 + rnd(i) * 0.8, f = ((t - t0) / per + rnd(i + 7)) % 1; if (t - t0 < f * per) continue;
    const y = 0.12 + f * alt, sx = Math.sin((t + i) * 1.7) * 0.05 - 0.12 - 0.3 * f - rnd(i * 3) * 0.15;
    const Q = P.clone().addScaledVector(r, sx); const m = glow(Q.x, y, Q.z, 0.08 + 0.04 * rnd(i * 5), 0.8 * k * Math.sin(f * Math.PI)); if (m) _parts.push(['perfume', m]); }
}

// ——— o balão de pensamento de Simão (sem texto, de 050): nuvem branca com a mulher pequena, de joelhos e de cabeça baixa (sem nuvem sobre ela) ———
let BALAO, BOLHAS = [];
{
  const c = canvas(640, 520), g = c.getContext('2d');
  g.beginPath(); for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, x = 320 + Math.cos(a) * 250, y = 250 + Math.sin(a) * 190; g.moveTo(x + 70, y); g.arc(x, y, 70, 0, Math.PI * 2); }
  g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(320, 250, 255, 195, 0, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
  const o = canvas(600, 1000), og = o.getContext('2d');
  drawRobed(og, { e: 'sad', ajoelhado: 1, look: -0.6, armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75, semSombra: true }, { pele: '#d8a882', manto: '#9a6a8a', faixa: '#e8d4b0', cabelo: '#4a2a1a', estilo: 'longo', cilios: true });
  g.drawImage(o, 0, 0, 600, 1000, 215, 120, 210, 350);
  BALAO = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8125), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.05, depthWrite: true, fog: false }));
  BALAO.renderOrder = 6; scene.add(BALAO);
  for (const r of [0.05, 0.075]) { const b = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); const bo = new THREE.Mesh(new THREE.CircleGeometry(r + 0.014, 20), new THREE.MeshBasicMaterial({ color: INK, fog: false })); bo.position.z = -0.002; b.add(bo); scene.add(b); BOLHAS.push(b); }
}
let _balao = null;
function balao(k, H0, dir = 1, sobe = 0.62, lado = 0.3) {   // H0 = topo da cabeça de Simão (mundo); k = 0..1 (tamanho)
  if (k <= 0.01) return; const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0), s = Math.min(1, k);
  BALAO.visible = true; BALAO.quaternion.copy(cam.quaternion); BALAO.scale.setScalar(s); BALAO.position.copy(H0).addScaledVector(R, dir * lado).addScaledVector(U, sobe);
  BOLHAS.forEach((b, i) => { b.visible = s > 0.5; b.quaternion.copy(cam.quaternion); b.position.copy(H0).addScaledVector(R, dir * (0.06 + 0.06 * i)).addScaledVector(U, 0.06 + 0.1 * i); });
  _balao = { dono: 'simao' };
}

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
const ESC = {};
const cards = {};
const MXC = { mulher: 260 };   // [072] margem extra do canvas (unidades do desenho) de cada lado: a mulher se curva até os pés (lean até ~40°) sem a cabeça sair do cartão (regra 34)
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, mx = MXC[k] || 0, c = canvas((800 + 2 * mx) * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6 + 0.004 * mx, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.blink && ['sad', 'medo', 'confuso', 'firme', 'choque', 'falaConfuso', 'falaTriste'].includes(p.e)) p = { ...p, blink: false };   // [072 revisão] nunca piscar com sobrancelha inclinada (parece raiva)
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { blink: !!p.blink, cab: p.cabeca || 0, aceno: p.aceno || 0, nega: p.nega || 0, aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice) });   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, (800 + 2 * (MXC[k] || 0)) * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100 + (MXC[k] || 0), 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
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
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du + ((_pose[k] || {}).nega || 0), 292 + dv + ((_pose[k] || {}).aceno || 0));   // [072] com o aceno (cabeça curvada)
const topoCartao = k => poseCartao(k, 300 + ((_pose[k] || {}).nega || 0), 150 + ((_pose[k] || {}).aceno || 0));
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
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);   // [072 revisão] sem piscada a ±0,3 s das palavras-chave
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 });
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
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
// ——— AUDIT: a auditoria() de 064-rute copiada INTEIRA (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…).
//     [066] + a mesa de Corinto no tampoNaFrente e no OBST, objeto-chave DESENHADO no cartão (_obj com função), FOME sem sorriso, RECEBER com a mão em concha, VINHO escuro. ———
const CITA = [
  [1.20, 3.72, ['simao']],               // "um fariseu chamado Simão convidou Jesus"
  [3.12, 3.72, ['jesus']],
  [4.56, 6.36, ['jesus']],               // "Jesus entrou, deitou ali na mesa"
  [10.16, 13.20, ['mulher']],            // "aparece uma pessoa da cidade, conhecida por geral como pecadora"
  [17.40, 18.48, ['jesus', 'mulher']],   // "vai direto pros pés de Jesus por trás"
  [28.28, 29.28, ['simao']],             // "Simão só pensou por dentro"
  [34.64, 36.76, ['jesus']],             // "e Jesus, como se tivesse lido a mente"
  [37.76, 38.30, ['simao']],             // "Simão, deixa eu te contar"
  [47.76, 48.80, ['simao']],             // "Simão respondeu"
  [50.48, 52.24, ['jesus']],             // "e Jesus: então, você entendeu"
  [53.44, 54.24, ['jesus']],             // "aí Jesus virou o jogo"
  [72.40, 74.68, ['jesus', 'mulher']],   // "Jesus só olhou pra ela e falou pra ir em paz"
];
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _partida = null, _camKey = null, _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const OBST = [{ o: 'mesa', m: TAMPO }, { o: 'parede do fundo', m: FUNDO[0] }, { o: 'parede do fundo', m: FUNDO[1] }];    // [045/048] objetos sólidos: ninguém dentro do tampo (a cabeceira sob Jesus fica fora, de propósito)
const GLOWS = [...POOLS.q, ...POOLS.b];   // [055] glows que podem ter dono (glowPeito marca userData.dono)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
// o ponto (no mundo) está escondido atrás de algum cartão visível mais perto da câmera?
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
// [regra 9] o raio câmera → colo (x, 0,3, z) de quem está sentado corta a mesa antes de chegar nele?
function tampoNaFrente(P) { const C = cam.position, alvo = V3(P.x, 0.3, P.z), dir = alvo.clone().sub(C), len = dir.length();   // [066] as duas mesas (a da ceia e a de Corinto)
  return [CAB.visible ? MESA_BOX : MESA_BOX0].some(bx => { const hit = new THREE.Ray(C.clone(), dir.clone().normalize()).intersectBox(bx, V3()); return !!hit && C.distanceTo(hit) <= len; }); }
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
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.36 * s * ax, P.y + h, P.z + sd * 0.36 * s * az)[0]))
      .concat([120, 480].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    const _po = _pose[k] || {}, _T0 = doCartao(k, 300, 150 + 210 * (_po.aj || 0) + (_po.aj ? 0 : 150 * (_po.sd || 0)));   // [072] tamanho do corpo sem a curvatura (aceno/lean)
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (proj(_T0.x, _T0.y, _T0.z)[1] - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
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
    if (po.sd > 0.5 && !_aberto && cam.position.y - _alvo.y < 1.2) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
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
      if (uu < -100 - (MXC[k] || 0) || uu > 700 + (MXC[k] || 0)) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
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
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1 && m.position.clone().sub(cam.position).setY(0).dot(cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize()) < cards[k].m.position.clone().sub(cam.position).setY(0).dot(cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize()) + 0.05) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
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
  if (!_aberto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2 && ((_pose[q.k] || {}).aceno || 0) < 100) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
  // [066 · fome leve] quem está com fome (tigela vazia nas mãos: _fome) não sorri: a fome se lê pela tigela vazia e pela cara triste
  for (const k of _fome) if (cards[k].m.visible && ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura'].includes((_pose[k] || {}).e)) res.caixas.push(`FOME: ${k} com a tigela vazia e cara de alegria ('${_pose[k].e}')`);
  // [066 · regra 32] "receber": perto da palavra (−0,35 a +0,1 s), quem recebe tem a mão em CONCHA (palma para cima) ou já segura o objeto
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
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
  auditExtra(res, vis); res.partida = _partida; res.camKey = _camKey;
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
let _fome = [];
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)

// ——— os lugares à mesa (de 050): Simão à esquerda de Jesus (fileira x = −0,8); convidados ———
const ESQ = ['simao', 'c1', 'c2'], DIR = ['c3', 'c4', 'c5'], ZS = [-4.3, -3.6, -2.9];
ESQ.forEach((k, i) => SEAT[k] = [-0.8, ZS[i]]); DIR.forEach((k, i) => SEAT[k] = [0.8, ZS[i]]);
const CONV = [...ESQ, ...DIR], TODOS = ['jesus', ...CONV];
const OLHA = { simao: 0.6, c1: 0.5, c2: 0.4, c3: -0.6, c4: -0.5, c5: -0.4 };
const J = () => SEAT.jesus[1];
const zS = k => SEAT[k][1], xS = k => SX + SEAT[k][0];
const jesusP = p => ({ sentado: true, pesDescalcos: true, pesK: PESK, ...p });   // Jesus à mesa: descalço (como em 050)
// a mulher aos pés: LONGE = de joelhos, ereta, atrás e à direita dele (os rostos a ≥ 0,8 m: regra 37); PERTO = quando se curva sobre os pés
// [072 revisão] a mulher aos pés: de joelhos DIANTE dos pés (do lado da câmera alta, à direita deles); vista de cima a 38–40°, a cabeça dela fica logo acima e ao lado dos pés
const MP = V3(SX + 0.62, 0, -5.68), MP_I = MP,   // nos inserts ela fica no mesmo lugar: de joelhos à direita dos pés, a cabeça AO LADO deles (sem cobri-los)
  MP_PORTA = V3(SX - 1.45, 0, -6.2), MP_LONGE = MP;
// [regra 58 · revisão] "falar com alguém" = palma PARA CIMA estendida ao destinatário, abaixo do ombro (nunca a palma vertical de "pare/oi")
const CONVIDA_P = { armR: 0.3, bendR: -0.3, ...ikFora(-1, 110, 570), concha: 'e' };   // [revisão · item 7] mão acima da faixa do quadril (v < 585)       // de pé: a esquerda estendida, palma para cima
const FALA_E = { ...ik(1, 350, 640), ...ikFora(-1, 112, 568), concha: 'e' };   // [revisão · item 7] palma para cima estendida para Simão, ACIMA do quadril e abaixo do ombro              // sentado: para quem está à esquerda na tela (Simão)
const FALA_D = { ...ik(-1, 250, 640), ...ikFora(1, 418, 582), concha: 'd' };   // [revisão · item 7] acima do quadril (a 610 lia como mão na cintura)   // palma para cima diante do peito, voltada para ela (longe do rosto dela)              // sentado: para quem está à direita (ela)
// [revisão · regra 5] troca de expressão SEM piscar e de olhos abertos (triste → calmo → alegre), longe da palavra-chave
const FALA_D29 = { ...FALA_D, ...ikFora(1, 398, 584) };   // [revisão] no plano 29 (câmera mais longe, ela mais perto dele na tela) a palma fica um pouco mais curta: fora do rosto dela (regra 31)
const muda = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: false });
const muda3 = (t, T1, T2, A, M, C) => ({ e: t < T1 ? A : t < T2 ? M : C, blink: false });
// curvar-se diante dos pés: pouco lean (≤ 12°, regra 34), a cabeça desce e vai um pouco para os pés; b = 0..1
const curvaPes = b => ({ lean: -8 * b, aceno: 170 * b, acenoCabelo: 150 * b, nega: 0, negaCabelo: 0 });   // a cabeça fica AO LADO dos pés, sem cobri-los
// o frasco no chão, em pé, ao lado dos joelhos dela (do lado dos pés): base no chão (sem mão = no chão, nunca no ar)
let FR_CHAO = V3(MP_I.x + 0.1, 0, MP_I.z - 0.3);
function frascoChao(P = MP_I) { FR_CHAO = V3(P.x + 0.1, 0, P.z - 0.3); FRASCO.visible = true; FR_TILT.quaternion.identity(); FRASCO.quaternion.identity(); FRASCO.position.copy(FR_CHAO); FR_SELO.visible = _t < 26.62; _frasco = { chao: true }; }
const maoChaoUV = lean => noDesenho('mulher', V3(MP_I.x + 0.1, 0.235, MP_I.z - 0.3), 210, lean);
// a luz do perdão: coluna quente de fora do quadro, CENTRADA atrás dela (do lado oposto à câmera alta), com a poça tocando os joelhos
// derramar o perfume (planos 12 e 25b): a mão ESQUERDA leva o frasco do chão até um ponto ACIMA dos pés (o ombro dela fica acima dos pés na câmera de 30°),
//   o frasco gira de boca para baixo e o fio cai sobre os pés; o rosto fica a ≥ 1 largura de cabeça do frasco
let _ajoelhada = null;
function derrama(t, t0, tAbre, tIncl, tFio, palavra, doChao) {
  poe('mulher', MP_I.x, MP_I.z);
  const cv = curvaPes(0.7), sobe = ease(t, tAbre - 0.25 * (doChao ? 1 : 0.4), tAbre + 0.12), incl = ease(t, tIncl, tFio), pega = doChao ? ease(t, t0, tAbre - 0.25) : 1;
  const acima = noDesenho('mulher', peJ(-1).add(V3(0, 0.26, 0)), 210, cv.lean), chao = maoChaoUV(cv.lean), de = doChao ? chao : [262, 640];
  // o frasco vai por BAIXO (à frente da cintura) e só então sobe sobre os pés: nunca passa na frente do rosto
  const baixo = [acima[0] + 30, Math.max(de[1], 660)], k1 = clamp(sobe * 2), k2 = clamp(sobe * 2 - 1);
  const alvoE = sobe < 0.5 ? [lerp(de[0], baixo[0], k1), lerp(de[1], baixo[1], k1)] : [lerp(baixo[0], acima[0], k2), lerp(baixo[1], acima[1], k2)];
  _ajoelhada(MP_I, { e: 'sad', look: -1, cabeca: -8, ...cv, ...ikRamo(-1, alvoE[0], alvoE[1], -1), ...ik(1, 335, 530) }, 'e', -2.75 * incl);   // [revisão · regra 4] a outra mão no PEITO (a 650 do lado lia como mão na cintura)
  if (doChao && pega < 1) frascoChao();
  // [revisão · item 1] o fio cai na VERTICAL da tela: o ponto dos pés logo abaixo da boca do frasco (entre o pé esquerdo e o direito)
  const bx = proj(...bocaFrasco().toArray())[0], pa = proj(...peJ(-1).toArray())[0], pb = proj(...peJ(1).toArray())[0], fq = clamp((bx - pa) / ((pb - pa) || 1e-6), 0, 1);
  const Pp = peJ(-1).lerp(peJ(1), fq).add(V3(0, 0.04, 0)), ponta = incl > 0.98 ? fioPerfume(t, bocaFrasco(), aCam(Pp, 0.05), ease(t, tFio, palavra)) : null;
  if (ponta) _dar = { nome: 'o perfume nos pés', obj: ponta, destino: aCam(Pp, 0.05), palavra, desde: tFio };
  perfumeAr(t, palavra + 0.1, ease(t, palavra + 0.1, palavra + 0.5), peJ(0), 0.9, 8);
  _obj = ['frasco', tamanhoFrasco]; _carinho.push({ k: 'mulher', alvo: peJ(0) }); _derrama = incl > 0.3;
  _aosPes = { perto: t > palavra, pes: true };
}
const luzPerdao = k => coluna('p', MP.x - 0.32, MP.z, 0, 0.9 * k, 0.5);
// [revisão] nenhuma piscada a ±0,3 s das palavras-chave
const CHAVE = [2.72, 3.12, 4.88, 5.52, 10.16, 13.2, 14.92, 15.92, 18.04, 20.32, 21.28, 23.32, 25.12, 27.2, 28.8, 31.2, 32.92, 33.2, 35.92, 36.76, 37.76, 41.04, 42.56, 43.48, 44.56, 46.68, 49.36, 52.24, 53.84, 55.92, 57.2, 58.72, 60.68, 61.2, 62.0, 62.56, 65.36, 66.4, 69.04, 70.88, 73.04, 74.68, 77.12, 78.64];
const pertoChave = (t, d = 0.3) => CHAVE.some(c => Math.abs(t - c) < d);
const PALMA_Ep = { armR: 0.3, bendR: -0.3, ...ikFora(-1, 100, 560), palmas: 'e' };     // de pé: a palma esquerda aberta para a esquerda (convidar)
const QUEIXO = { ...ik(-1, 250, 640), ...ikRamo(1, 340, 462, 1) };                     // [regra 3] a mão sob a barba, cotovelo para fora e abaixo do ombro, sem aceno
const SEGURA = { ...ik(-1, 262, 640), ...ik(1, 338, 640) };                              // as duas mãos no corpo do frasco, na frente do corpo
const SEGURA_ALTO = { ...ik(-1, 262, 600), ...ik(1, 338, 600) };                         // o frasco junto ao peito
// tamanho do frasco na tela: a MAIOR dimensão (deitado para derramar, ele fica largo e baixo), em fração da altura
function tamanhoFrasco() { const b = new THREE.Box3().setFromObject(FRASCO, true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) { const q = proj(X, Y, Z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return Math.max((y1 - y0) / 2, (x1 - x0) / 2 * W / H); }
const INS = { d: 5.4, z: -5.42, ay: 0.6, fov: 24, p: 38 };   // de joelhos até o peito de Jesus (o rosto dele fica FORA do quadro)   // insert dos pés: teleobjetiva do alto (38°), para ela não ficar gigante na frente dele
const INS_P = INS;   // insert do perfume: 30° (o ombro dela fica acima dos pés na tela: o frasco fica ACIMA dos pés, longe do rosto)   // insert dos pés: 40° de cima
const TRES = { d: 3.55, z: -5.14, ay: 0.8, fov: 50.3, p: 35 };   // Simão, Jesus e ela, do alto
const DOIS_A = { d: 3.5, z: -5.3, ay: 0.65, fov: 46, p: 38 };   // Jesus e ela, do alto
// [072] curvar-se até os pés: o cartão inteiro gira (pivô nos joelhos, no chão) para a esquerda e a cabeça desce (aceno); b = 0..1
const curvada = (b, extra = 0) => ({ lean: -20 * b - extra, aceno: 290 * b, acenoCabelo: 270 * b, nega: -175 * b, negaCabelo: -175 * b });   // [072] o insert dos pés, do alto
// [regra 48] a mão anda em linha reta e o cotovelo fica SEMPRE do lado em que começou (ikRamo com o ramo da pose de partida)
const retaRamo = (A, Bp, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, s0 = ramoDe(pa, sd);
    // [revisão · regras 4/82/96] se a reta passa pela faixa do QUADRIL do lado do corpo (v 585–700, |u−300| > 60), a mão vai POR DENTRO:
    //   primeiro rente à barriga até o meio do corpo, acima da faixa (W), e só então para o destino
    const naFaixa = q => q[1] > 585 && q[1] < 700, longe = Math.hypot(a[0] - b[0], a[1] - b[1]) > 30;
    //   (mão que está do LADO na faixa entra primeiro para perto do meio na mesma altura, com o braço quase reto)
    let u, v; if (longe && (naFaixa(a) || naFaixa(b)) && TESTE !== 'quadril') { const lado = q => naFaixa(q) && Math.abs(q[0] - 300) > 60, M = q => [300 + sd * 52, q[1]];
      const pts = [a, ...(lado(a) ? [M(a)] : []), [300 + sd * 45, 575], ...(lado(b) ? [M(b)] : []), b], ls = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = ls.reduce((x, y) => x + y, 0) || 1;
      let d = k * tot, i = 0; while (i < ls.length - 1 && d > ls[i]) { d -= ls[i]; i++; } const f = ls[i] ? Math.min(1, d / ls[i]) : 1; u = lerp(pts[i][0], pts[i + 1][0], f); v = lerp(pts[i][1], pts[i + 1][1], f); }
    else { u = lerp(a[0], b[0], k); v = lerp(a[1], b[1], k); }
    Object.assign(o, ikRamo(sd, u, v, s0)); }
  const P = k > 0.5 ? Bp : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
const SOLTO_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };
function mesa(t, L, f = () => ({}), so = null) {
  CONV.forEach((k, i) => { if (so && !so.includes(k)) return; const [dx, z] = SEAT[k];
    pessoa(k, SX + dx, z, { e: 'calmo', blink: B(t, i + 20), look: OLHA[k], sentado: true, ...MESA_M, ...f(k, i) }, L); });
}

// ——— câmera ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// [regra 9] planos de lado (de 066): câmera do lado OPOSTO da fileira, nivelada na altura c; T = meia-altura visível no plano da fileira
function lado(sd, t, a, b, zc, T = 1.5, c = 1.66, D = 5.5, dz = 0, push = 0.25) {
  if (sd > 0) { PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); } else { PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false); }
  const xr = SX - 0.8 * sd, fov = 2 * Math.atan(T / D) * 180 / Math.PI;
  camMove(t, a, b, [xr + sd * D, c, zc + dz], [xr + sd * (D - push), c, zc + dz], [xr, c, zc], [xr, c, zc], fov);
}
const ZDOIS = () => J() + 0.28;
const dois = (sd, t, a, b, dz = 0) => lado(sd, t, a, b, ZDOIS(), 1.54, 1.64, 7.5, dz, 0.05);
// aberto: alto, de frente para a cabeceira; o teto some
let _aberto = false, _altoP = false;
function aberto(t, a, b, p0 = [SX, 6.2, 2.4], p1 = [SX, 6.05, 2.1], fov = 46) { _aberto = true; TETO.forEach(o => o.visible = false); camMove(t, a, b, p0, p1, [SX, 0.55, -3.75], [SX, 0.55, -3.75], fov); }
// ALTO: do lado direito da sala (+x), alto, olhando para −x: Simão à esquerda (atrás), Jesus no meio, a mulher à direita (na frente). Tela: direita = −z.
//   o = { d (distância em x), h (altura), z (centro em z), ay (mira), fov, x (mira em x), dz (desvio da câmera em z) }; a cabeceira some (os pés à vista)
function alto(t, a, b, o0, o1 = o0) {
  const k = sm((t - a) / (b - a)), L = (n, def) => lerp(o0[n] ?? def, o1[n] ?? o0[n] ?? def, k);
  const d = L('d', 4.5), ay0 = L('ay', 0.8), h = (o0.h !== undefined) ? L('h', 2.6) : ay0 + d * Math.tan(L('p', 38) * Math.PI / 180), z = L('z', J() - 0.3), ay = L('ay', 0.8), fov = L('fov', 42), xm = L('x', SX), dz = L('dz', 0);
  camAt([xm + d, h, z + dz], [xm, ay, z], fov);
  if (xm + d > SX + 3.1) { PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); }
  CAB.visible = false; _altoP = true;
}
// a câmera em t = a e t = b (para decidir POR PLANO quem do fundo cabe inteiro: regra 26)
function cabeInteiro(camFn, a, b, P, alto = 1.75) {
  for (const tt of [a + 1e-3, b - 1e-3]) { camFn(tt); const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; r.normalize();
    for (const s of [-1, 1]) for (const h of [0.1, alto]) { const Q = P.clone().addScaledVector(r, s * 0.32); Q.y = h; const q = proj(Q.x, Q.y, Q.z); if (q[2] > 1 || Math.abs(q[0]) > 0.99 || q[1] > 0.99 || q[1] < -0.99) return false; } }
  return true; }

const AMB = {
  sala: { top: '#2a2a5a', hor: '#c87a5a', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#ffd8b0' },
  tarde: { top: '#4a78c8', hor: '#ffcf96', hs: '#fff0dc', hg: '#8a6a48', hi: 2.2, kc: '#ffdca8', ki: 1.9, luz: '#fff6ea', fog: '#f4d6a8', nuv: '#fff4e4' },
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
function salaLuz(k = 1) { LAMPS.forEach(l => l.intensity = 1.6 * k); }
let _lamp = 0;
const lampGlowAgora = (k = 1) => { for (const [x, y, z] of FLAMAS) if (!(MESA_LIMPA && y < 1) && !(x > SX + 3 && !PAREDE_D.visible) && !(x < SX - 3 && !PAREDE_E.visible)) glow(x, y, z, 0.5, 0.45 * k); };

// ——— [072] AUDIT extra desta história (cada regra com um caso em testeQuebra que PRECISA falhar) ———
let _derrama = false, _presentes = [], _aosPes = null, _insert = [], _gotaPrev = {}, _gotaCur = {}, _gotaT = -1, _rosto37 = true;
let _quadAnt = null;
function auditExtra(res, vis) {
  insAudit(res);   // [revisão v2] o insert baixo dos pés (desenhado)
  // [revisão v2 · item 2/3] nos planos 3D: a cabeça dela ou o frasco na faixa entre o QUADRIL e os JOELHOS de Jesus (risco de leitura sensual) = ERRO (teste: ?teste=colo3d)
  if (cards.jesus.m.visible && cards.mulher.m.visible) { const q = [[170, 600], [430, 600], [430, 800], [170, 800]].map(([u, v]) => proj(...poseCartao('jesus', u, v).toArray()));
    const xs = q.map(p => p[0]), ys = q.map(p => p[1]), dentro = p => p[0] > Math.min(...xs) && p[0] < Math.max(...xs) && p[1] > Math.min(...ys) && p[1] < Math.max(...ys);
    if (TESTE === 'colo3d' && FRASCO.visible) FRASCO.position.copy(poseCartao('jesus', 300, 700));
    if (dentro(proj(...rostoCartao('mulher').toArray()))) res.caixas.push('CABEÇA dela na faixa do quadril/joelhos de Jesus');
    if (FRASCO.visible && dentro(proj(FRASCO.position.x, FRASCO.position.y + 0.1, FRASCO.position.z))) res.caixas.push('FRASCO na faixa do quadril/joelhos de Jesus'); }
  // [revisão · itens 7/54,1 · regras 4/82, de 075] MÃO NO QUADRIL com o cotovelo para FORA: mão na faixa do quadril (v 585–700), cotovelo ≥ 45 px para fora do ombro
  //   e ≥ 25 px para fora da mão, com a mão no LADO do corpo, por 2 quadros seguidos = ERRO (teste: ?teste=quadril)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] > 585 && b.mao[1] < 700 && Math.abs(b.mao[0] - 300) > 60 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) q[k + sd] = 1; } }   // a mão do LADO do corpo (|u−300| > 60): as mãos juntas na frente (segurar o frasco, pousadas) não são quadril
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 1) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      res.caixas.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  if (_frasco && _frasco.dono && _frasco.modo !== 'duas' && !(_frasco.mao && _frasco.mao.visible)) res.caixas.push('FRASCO pelo gargalo SEM a mão à vista (o frasco 3D tapa a mão: item 1)');   // teste: ?teste=maoSome
  if (BANCO.visible && !cards.jesus.m.visible) res.caixas.push('BANCO de Jesus solto no quadro sem Jesus (placa no ar: itens 14/26)');   // [revisão] teste: ?teste=bancoSolto
  // [regra 12] LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u0, v0] = localCabeca(g.dono, g.P), cb = -((_pose[g.dono] || {}).cab || 0) * Math.PI / 180;   // desfaz o giro do p.cabeca (rosto)
    const u = 300 + (u0 - 300) * Math.cos(cb) - (v0 - 430) * Math.sin(cb), v = 430 + (u0 - 300) * Math.sin(cb) + (v0 - 430) * Math.cos(cb), du = Math.abs(u - 300);
    // [revisão v2] nasce na BORDA do contorno (|u−300| 135–165, v 285–325); rastro > 0,3 da largura do rosto (90 de 300) = "agulha" = ERRO;
    //   depois de solta, andar na HORIZONTAL (> 0,3% da largura num quadro, na tela) = ERRO
    if (g.fase === 'olho' && (du < 135 || du > 165 || v < 285 || v > 325)) res.caixas.push(`LÁGRIMA de ${g.dono} não nasce na borda do rosto (|u−300| ${du.toFixed(0)}, v ${v.toFixed(0)})`);
    if ((g.rastro || 0) > 0.3 * 300) res.caixas.push(`LÁGRIMA de ${g.dono} em "agulha" (rastro ${g.rastro} > 0,3 do rosto)`);
    { const pv = _gotaPrev[g.id]; if (pv && pv.fase === 'cai' && g.fase === 'cai' && _t - pv.t > 0.001 && _t - pv.t < 0.04 && Math.abs(u0 - pv.u) > 3) res.caixas.push(`LÁGRIMA de ${g.dono} anda na HORIZONTAL (${(u0 - pv.u).toFixed(1)} no cartão)`); }   // medido no cartão: a câmera que anda não conta
    if (v > 330 && v < 480 && du < 110) res.caixas.push(`LÁGRIMA de ${g.dono} passa pelo nariz/boca (|u−300| ${du.toFixed(0)}, v ${v.toFixed(0)})`);   // [revisão · 106] a faixa do nariz, da boca e das bochechas rosadas (|u−300| < 110); o canto do olho → contorno desce por fora dela
    const a = _gotaPrev[g.id]; if (a && _t - a.t > 0.001 && _t - a.t < 0.04 && g.P.y > a.y + 0.001) res.caixas.push(`LÁGRIMA de ${g.dono} SOBE ${((g.P.y - a.y) * 100).toFixed(1)} cm num quadro`);
    _gotaCur[g.id] = { t: _t, y: g.P.y, u: u0, fase: g.fase }; }
  // [revisão · perfume] fio ou gota do perfume dentro da caixa do rosto de alguém = ERRO; e ao derramar, o frasco fica a ≥ 1 largura de cabeça do rosto dela
  const caixaRosto = k => { const F = rostoCartao(k), s0 = cards[k].m.scale.x, R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), a = proj(F.x - 0.24 * s0 * R0.x, F.y - 0.24 * s0, F.z - 0.24 * s0 * R0.z), b = proj(F.x + 0.24 * s0 * R0.x, F.y + 0.24 * s0, F.z + 0.24 * s0 * R0.z);
    return [Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])]; };
  for (const [k] of vis) { const [x0, x1, y0, y1] = caixaRosto(k);
    for (const m of PERF) if (m.visible) { const q = proj(m.position.x, m.position.y, m.position.z); if (q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1) { res.caixas.push(`PERFUME passa pelo rosto de ${k}`); break; } } }
  if (_derrama && FRASCO.visible && cards.mulher.m.visible) { const F = rostoCartao('mulher'), C = FR_TILT.localToWorld(V3(0, 0.15, 0)), a = proj(F.x, F.y, F.z), b = proj(C.x, C.y, C.z), R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const h = proj(F.x + 0.6 * R0.x, F.y, F.z + 0.6 * R0.z), larg = Math.abs(h[0] - a[0]), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W);
    if (d < larg) res.caixas.push(`FRASCO a menos de uma largura de cabeça do rosto ao derramar (${(d / larg).toFixed(2)})`); }
  // [revisão] o frasco NUNCA passa na frente do rosto de ninguém (parecia beber)
  if (FRASCO.visible) { const C = FR_TILT.localToWorld(V3(0, 0.15, 0)), q = proj(C.x, C.y, C.z); for (const [k] of vis) { const [x0, x1, y0, y1] = caixaRosto(k); if (q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1 && cam.position.distanceTo(C) < cam.position.distanceTo(rostoCartao(k))) res.caixas.push(`FRASCO na frente do rosto de ${k}`); } }
  // [revisão] olhos FECHADOS (piscada) com sobrancelha inclinada (triste, medo, confuso, firme…) parece raiva = ERRO; piscada a ±0,15 s de palavra-chave = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.blink) continue;
    if (['sad', 'medo', 'confuso', 'firme', 'angry', 'focus', 'choque', 'corajoso', 'falaTriste', 'falaConfuso', 'falaMedo', 'falaFirme'].includes(po.e)) res.caixas.push(`${k} pisca com sobrancelha em V ('${po.e}')`);
    if (pertoChave(_t, 0.15)) res.caixas.push(`${k} pisca na palavra-chave`); }
  // [revisão · regra 6] rosto meio cortado pela borda do quadro (inteiro dentro ou inteiro fora)
  for (const [k] of vis) { const [x0, x1, y0, y1] = caixaRosto(k); const dentro = (a, b) => (a > -1 && b < 1), fora = (a, b) => (b < -1 || a > 1);
    if (!(dentro(x0, x1) && dentro(y0, y1)) && !(fora(x0, x1) || fora(y0, y1))) res.caixas.push(`ROSTO de ${k} cortado pela borda`); }
  // [revisão · regra 31] a mão de alguém a menos de 10% da largura da BORDA do rosto de outro, na tela, estando perto dele no mundo (< 0,8 m)
  for (const [o, hs] of Object.entries(_maos)) { if (!cards[o].m.visible) continue; for (const [k] of vis) { if (k === o) continue; const F = rostoCartao(k), f = proj(F.x, F.y, F.z), R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), e = proj(F.x + 0.24 * cards[k].m.scale.x * R0.x, F.y, F.z + 0.24 * cards[k].m.scale.x * R0.z), rr = Math.abs(e[0] - f[0]) / 2;
    for (const Hm of hs) { if (Hm.distanceTo(F) > 1.2 || (_aberto && cam.position.distanceTo(Hm) > cam.position.distanceTo(F))) continue; const q = proj(Hm.x, Hm.y, Hm.z), d = Math.hypot((q[0] - f[0]) / 2, (q[1] - f[1]) / 2 * H / W); if (d - rr < (_aberto ? 0 : 0.10)) { res.caixas.push(`MÃO de ${o} perto do rosto de ${k} (regra 31)`); break; } } } }
  // [revisão] rosto de quem está no _foco coberto > 15% por cenário (escabelo, mesa, frasco…): raios da câmera a 16 pontos do rosto
  { const ign = new Set(); for (const c of Object.values(cards)) ign.add(c.m); for (const tp in POOLS) POOLS[tp].forEach(m => ign.add(m)); GOTAS.forEach(m => ign.add(m)); PERF.forEach(m => ign.add(m)); ign.add(BALAO); BOLHAS.forEach(b => ign.add(b)); ign.add(ceu);
    const alvos = []; scene.traverseVisible(o => { if (o.isMesh && !ign.has(o) && !(o.parent && ign.has(o.parent)) && !(o.material && o.material.side === THREE.BackSide)) alvos.push(o); });
    const rc = new THREE.Raycaster();
    for (const k of _foco) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), s0 = cards[k].m.scale.x, R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion); R0.y = 0; R0.normalize(); let n = 0, tampa = 0;
      for (const i of [-0.75, -0.25, 0.25, 0.75]) for (const j of [-0.75, -0.25, 0.25, 0.75]) { const P = F.clone().addScaledVector(R0, i * 0.2 * s0); P.y += j * 0.2 * s0; const dir = P.clone().sub(cam.position), L0 = dir.length(); rc.set(cam.position, dir.normalize()); rc.far = L0 - 0.03; n++;
        if (rc.intersectObjects(alvos, false).length) tampa++; }
      if (tampa / n > 0.15) res.caixas.push(`ROSTO de ${k} coberto ${(100 * tampa / n).toFixed(0)}% por cenário`); } }
  // [regra 16] FRASCO pela mão: a pega fica a ≤ 2,5% da largura da mão de quem segura; frasco visível sem dono = solto no ar
  if (FRASCO.visible && _frasco && _frasco.chao) { if (FRASCO.position.y > 0.01) res.caixas.push('FRASCO no chão flutuando'); }
  else if (FRASCO.visible) { if (!_frasco) res.caixas.push('FRASCO solto no ar (sem mão)');
    else { const hs = _maos[_frasco.dono], M = _frasco.modo === 'duas' ? hs[0].clone().add(hs[1]).multiplyScalar(0.5) : _frasco.modo === 'e' ? hs[0].clone() : hs[1].clone(), Gp = FR_TILT.localToWorld(V3(0, _frasco.modo === 'duas' ? 0.105 : 0.235, 0));
      const a = proj(M.x, M.y, M.z), b = proj(Gp.x, Gp.y, Gp.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (dd > 0.025) res.caixas.push(`FRASCO a ${(dd * 100).toFixed(1)}% da largura da mão de ${_frasco.dono} (regra 16)`);
      if (!cards[_frasco.dono].m.visible) res.caixas.push(`FRASCO na mão de ${_frasco.dono}, que não está no quadro`); } }
  // [regra 37 · lição 047] AOS PÉS: na palavra do gesto, a cabeça ou uma mão dela a ≤ 60 px dos pés dele, e os pés com ≥ 4% da altura
  if (_aosPes && cards.mulher.m.visible && cards.jesus.m.visible) {
    const pe = [peJ(-1), peJ(1), peJ(0)].map(P => proj(P.x, P.y, P.z)), px = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
    const pts = [rostoCartao('mulher'), topoCartao('mulher'), ...(_aosPes.maos === false ? [] : _maos.mulher), ...(_dar && _dar.obj === PERF_PONTA ? [PERF_PONTA.position] : [])].map(P => px(proj(P.x, P.y, P.z)));
    let dmin = 1e9; for (const a of pts) for (const b of pe.map(px)) dmin = Math.min(dmin, Math.hypot(a[0] - b[0], a[1] - b[1]));
    res.aosPes = Math.round(dmin);
    if (_aosPes.perto && dmin > 60) res.caixas.push(`AOS PÉS: a cabeça/mão da mulher a ${dmin.toFixed(0)} px dos pés de Jesus (> 60)`);
    const A = doCartao('jesus', 300, 958 - 24 * PESK), Bq = doCartao('jesus', 300, 958 + 18 * PESK), hp = Math.abs(proj(A.x, A.y, A.z)[1] - proj(Bq.x, Bq.y, Bq.z)[1]) / 2;
    if (_aosPes.pes && hp < 0.03) res.caixas.push(`AOS PÉS: os pés de Jesus com ${(hp * 100).toFixed(1)}% da altura (< 3%: Jesus inteiro no quadro, pés 1,5×)`); }
  // [regra 37] o rosto dela nunca junto do rosto dele: ≥ 25% da largura na tela e ≥ 0,8 m no mundo
  if (_rosto37 && cards.mulher.m.visible && cards.jesus.m.visible) { const Fa = rostoCartao('mulher'), Fb = rostoCartao('jesus'), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25 && dM < 0.9 && pa[2] < 1 && pb[2] < 1 && Math.abs(pa[0]) < 1 && Math.abs(pb[0]) < 1) res.caixas.push(`ROSTOS da mulher e de Jesus a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8 && Math.abs(Fa.y - Fb.y) < 0.35) res.caixas.push(`ROSTOS da mulher e de Jesus a ${dM.toFixed(2)} m (< 0,8)`); }
  // [regra 39] Simão desconfiado, nunca com cara de raiva
  if (cards.simao.m.visible && ['angry', 'firme', 'falaFirme', 'chama', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso'].includes((_pose.simao || {}).e)) res.caixas.push(`SIMÃO com cara de raiva ('${_pose.simao.e}', regra 39)`);
  // [regra 41] coluna de luz divina a ≥ 15% da largura da borda (|x| ≤ 0,70 em NDC, no z dela)
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70 && Math.abs(q[0]) < 1.3) { res.caixas.push(`LUZ DIVINA colada na borda (x ${q[0].toFixed(2)}, regra 41)`); break; } }
  // [068] BALÃO de pensamento dentro do quadro e sem cobrir rosto nenhum
  if (BALAO.visible) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), s = BALAO.scale.x;
    const cs = [-1, 1].flatMap(a => [-1, 1].map(b => { const Q = BALAO.position.clone().addScaledVector(R, a * 0.47 * s).addScaledVector(U, b * 0.38 * s); return proj(Q.x, Q.y, Q.z); }));
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    if (x0 < -1 || x1 > 1 || y0 < -1 || y1 > 1) res.caixas.push(`BALÃO sai do quadro (x ${x0.toFixed(2)}..${x1.toFixed(2)}, y ${y0.toFixed(2)}..${y1.toFixed(2)})`);
    for (const [k, c] of vis) { const F = rostoCartao(k), fr = 0.24 * c.m.scale.x, f0 = proj(F.x - fr * R.x, F.y - fr, F.z - fr * R.z), f1 = proj(F.x + fr * R.x, F.y + fr, F.z + fr * R.z);
      if (x1 > Math.min(f0[0], f1[0]) && x0 < Math.max(f0[0], f1[0]) && y1 > Math.min(f0[1], f1[1]) && y0 < Math.max(f0[1], f1[1])) res.caixas.push(`BALÃO cobre o rosto de ${k}`); } }
  // [regra 26 / 6] quem está na sala e cabe no quadro tem de estar desenhado; e ninguém fora do _foco aparece fatiado na borda (cabeça cortada ou meio corpo)
  const caixaTela = (P, alt) => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; r.normalize(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
    for (const s of [-1, 1]) for (const h of [0.1, alt]) { const Q = P.clone().addScaledVector(r, s * 0.3); Q.y = P.y + h; const q = proj(Q.x, Q.y, Q.z); if (q[2] > 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    return { x0, x1, y0, y1, atras }; };
  for (const [k, P, alt] of _presentes) if (!cards[k].m.visible) { const c = caixaTela(P, alt); if (!c.atras && c.x0 > -1 && c.x1 < 1 && c.y1 < 1 && c.y1 > -1) res.caixas.push(`${k} está na sala, cabe INTEIRO no quadro e não foi desenhado (regra 26)`); }
  for (const [k, c] of vis) { if (_foco.includes(k) || _insert.includes(k)) continue; const T = topoCartao(k), bx = caixaTela(c.m.position, (T.y - c.m.position.y));
    if (bx.atras) continue; if ((bx.x0 < -1 && bx.x1 > -1) || (bx.x0 < 1 && bx.x1 > 1)) res.caixas.push(`FATIA de ${k} na borda (x ${bx.x0.toFixed(2)}..${bx.x1.toFixed(2)})`);
    else if (bx.y1 > 1 && bx.y0 < 1 && bx.x1 > -1 && bx.x0 < 1) res.caixas.push(`cabeça de ${k} cortada no alto do quadro`); }
}

// ═════════ [revisão v2 · itens 2, 3 e 4 do clímax] INSERT BAIXO E DE LADO, NA ALTURA DO CHÃO ═════════
// Os gestos aos pés (chorar sobre os pés, secar com o cabelo, beijar, perfumar) são DESENHADOS num quadro 2D no traço dos cartões
// (contorno ameixa, cores chapadas), por cima do mundo 3D filmado do chão: no quadro só ficam os pés de Jesus sobre o escabelo, a canela
// saindo da barra da túnica pela borda esquerda (quadril e joelhos FORA do quadro), as mãos dela, o frasco e a cabeça dela de PERFIL.
// Jesus inteiro aparece nos planos médios, antes e depois. Tudo aqui é função pura de t; a AUDIT (insAudit) lê o mesmo estado (_ins).
const PINS = (() => { const c = canvas(W, H); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false }));
  m.renderOrder = 30; m.visible = false; scene.add(m); return { c, g: c.getContext('2d'), m }; })();
const PJ = { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c' }, PM = { pele: '#d8a882', manto: '#9a6a8a', faixa: '#e8d4b0', cabelo: '#4a2a1a' };
const GY0 = 1480, ST0 = GY0 - 170;   // linha do chão e topo do escabelo no desenho (o 3D é calibrado para o chão cair em GY0)
let _ins = null;
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const P2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const bump = (t, c, w) => { const x = (t - c) / w; return Math.abs(x) >= 1 ? 0 : 0.5 + 0.5 * Math.cos(x * Math.PI); };
function tinta(g, w = 9) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function tracoG(g, pts, w, cor, ink = 9) { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.strokeStyle = INK; g.lineWidth = w + 2 * ink; g.stroke(); g.strokeStyle = cor; g.lineWidth = w; g.stroke(); }
// ——— os pés de Jesus de perfil (dedos para a direita), apoiados no escabelo; (x, y) = calcanhar no chão do pé ———
function pePath(x, y) { const p = new Path2D(); p.moveTo(x + 10, y); p.quadraticCurveTo(x - 24, y - 6, x - 16, y - 58); p.lineTo(x - 4, y - 112); p.lineTo(x + 82, y - 112);
  p.quadraticCurveTo(x + 150, y - 66, x + 246, y - 50); p.quadraticCurveTo(x + 304, y - 46, x + 302, y - 16); p.quadraticCurveTo(x + 298, y + 2, x + 256, y + 1); p.closePath(); return p; }
// topo do pé (y da superfície de cima) na coluna x, para a lágrima, o fio e o beijo pousarem nele
function topoPe(x, hx, hy) { const u = x - hx; if (u < -4) return hy - 112; if (u < 82) return hy - 112; if (u < 246) return hy - 112 + (u - 82) / 164 * 62; if (u < 302) return hy - 50 + (u - 246) / 56 * 20; return hy; }
function desenhaPes(g, s) { const hx = 112, hy = ST0, sh = [[hx + 22, hy - 10], [hx, hy]];   // pé de trás (mais escuro) e o da frente
  // canela e barra da túnica saindo pela borda esquerda (o joelho fica fora do quadro)
  const A = [hx + 40, hy - 108], U = [-0.86, -0.5], N = [0.5, -0.86];
  const shin = [[A[0] - 46 * N[0] * -1, A[1] + 46 * N[1] * -1], [A[0] + 46 * N[0] * -1, A[1] - 46 * N[1] * -1]];
  for (const [i, [x, y]] of sh.entries()) { const cor = i === 0 ? '#c99f78' : PJ.pele;
    g.beginPath(); g.moveTo(x - 4, y - 104); g.lineTo(x - 150, y - 400); g.lineTo(x - 40, y - 440); g.lineTo(x + 84, y - 108); g.closePath(); g.fillStyle = cor; g.fill(); tinta(g);   // canela quase em pé
    const p = pePath(x, y); g.fillStyle = cor; g.fill(p); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p);
    g.lineWidth = 4; for (const k of [0, 1, 2]) { g.beginPath(); g.arc(x + 286 - k * 16, y - 26 - k * 3, 9, -1.2, 0.6); g.stroke(); }
    if (s.molhado > 0.02 && i === 1) { g.globalAlpha = 0.75 * s.molhado; g.fillStyle = '#ffffff'; for (const [dx, dy] of [[150, -78], [205, -62], [118, -100]]) { g.beginPath(); g.ellipse(x + dx, y + dy, 16, 5, -0.35, 0, 7); g.fill(); } g.globalAlpha = 1; }
    if (s.perfumado > 0.02 && i === 1) { g.globalAlpha = Math.min(1, s.perfumado); g.fillStyle = '#f5b83c'; g.beginPath(); g.ellipse(x + 232, y - 46, 34 * s.perfumado + 6, 9, -0.3, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1; } }
  // a túnica: cobre a canela a partir da barra (com a faixa) e sai pela borda esquerda e de cima
  // a túnica desce até o meio da canela: a barra (com a faixa) fica no quadro, o joelho fica fora (acima e à esquerda)
  const TU = [[hx - 150, hy - 250], [hx + 30, hy - 330], [hx - 10, hy - 760], [-400, hy - 760], [-400, hy - 180]];
  g.beginPath(); g.moveTo(...TU[0]); for (const p of TU.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = PJ.manto; g.fill(); tinta(g);
  g.beginPath(); g.moveTo(hx - 140, hy - 272); g.lineTo(hx + 18, hy - 342); g.strokeStyle = PJ.barra; g.lineWidth = 22; g.lineCap = 'butt'; g.stroke();
  _ins.feet = [pePath(...sh[1]), pePath(...sh[0])]; _ins.pe = { hx, hy }; _ins.tunica = TU; }
function desenhaEscabelo(g) { const x0 = -30, x1 = 470;
  g.beginPath(); g.moveTo(x0 + 18, ST0 - 24); g.lineTo(x1 + 18, ST0 - 24); g.lineTo(x1, ST0); g.lineTo(x0, ST0); g.closePath(); g.fillStyle = '#b07a46'; g.fill(); tinta(g, 8);
  g.beginPath(); g.rect(x0, ST0, x1 - x0, GY0 - ST0); g.fillStyle = '#8a5a34'; g.fill(); tinta(g, 9);
  g.beginPath(); g.moveTo(x0 + 70, GY0); g.lineTo(x0 + 70, ST0 + 70); g.quadraticCurveTo((x0 + x1) / 2, ST0 + 40, x1 - 70, ST0 + 70); g.lineTo(x1 - 70, GY0); g.closePath(); g.fillStyle = '#5e3c22'; g.fill(); tinta(g, 7); }
// ——— o frasco de alabastro de lado; (x, y) = a pega (o gargalo), ang = giro (0 = boca para cima) ———
function desenhaFrasco(g, x, y, ang, selo) { g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.ellipse(0, 112, 60, 82, 0, 0, 7); g.fillStyle = '#f8f0de'; g.fill(); tinta(g, 8);
  g.lineWidth = 5; g.strokeStyle = '#e2d2b4'; for (const yy of [80, 128]) { g.beginPath(); g.ellipse(0, yy, 57, 10, 0, 0, Math.PI); g.stroke(); }
  g.beginPath(); g.rect(-17, -46, 34, 82); g.fillStyle = '#f8f0de'; g.fill(); tinta(g, 8);
  g.beginPath(); g.ellipse(0, -50, 24, 9, 0, 0, 7); g.fillStyle = '#efe4cc'; g.fill(); tinta(g, 7);
  if (selo) { g.beginPath(); g.ellipse(0, -60, 18, 13, 0, 0, 7); g.fillStyle = '#e8b830'; g.fill(); tinta(g, 6); }
  g.restore(); const b = rot([0, -56], ang); return [x + b[0], y + b[1]]; }
const altFrascoIns = () => (194 * INS_K / H);   // ~10% da altura (o objeto do verbo, regra 8)
// ——— a cabeça dela de PERFIL (rosto para a esquerda); H = centro, a = inclinação (negativo = rosto para baixo) ———
function cabecaPerfil(g, Hc, a, olho, s) { g.save(); g.translate(...Hc); g.rotate(a);
  g.beginPath(); g.ellipse(0, 0, 150, 160, 0, 0, 7); g.fillStyle = PM.pele; g.fill(); tinta(g);
  g.beginPath(); g.moveTo(-146, -18); g.quadraticCurveTo(-176, 10, -150, 36); g.fillStyle = PM.pele; g.fill(); tinta(g, 8);   // nariz
  g.globalAlpha = 0.5; g.fillStyle = '#f08a8a'; g.beginPath(); g.ellipse(-70, 52, 30, 16, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  if (olho === 'aberto') { g.beginPath(); g.ellipse(-98, -4, 10, 15, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(-101, -9, 3.5, 4.5, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); }
  else { g.beginPath(); g.arc(-98, olho === 'chora' ? 8 : -6, 20, olho === 'chora' ? Math.PI * 1.15 : Math.PI * 0.15, olho === 'chora' ? Math.PI * 1.85 : Math.PI * 0.85); tinta(g, 6); }
  g.lineWidth = 5; g.strokeStyle = INK; for (const k of [0, 1]) { g.beginPath(); g.moveTo(-116, -2 - k * 9); g.lineTo(-130, -8 - k * 12); g.stroke(); }   // cílios
  g.beginPath(); if (olho === 'chora' || olho === 'triste') { g.moveTo(-124, -36); g.lineTo(-80, -50); } else { g.moveTo(-124, -46); g.quadraticCurveTo(-100, -56, -78, -48); } tinta(g, 7);   // sobrancelha (a ponta da frente sobe no choro)
  g.beginPath(); if (s.boca === 'beijo') g.ellipse(-130, 84, 8, 6, 0, 0, 7); else { g.moveTo(-138, 90); g.quadraticCurveTo(-122, s.boca === 'triste' ? 82 : 96, -106, 90); } tinta(g, 6);
  // cabelo: o topo e a nuca (sem orelha), a franja até a testa
  g.beginPath(); g.moveTo(-132, -70); g.quadraticCurveTo(-110, -150, 0, -162); g.quadraticCurveTo(140, -160, 156, -10); g.quadraticCurveTo(160, 90, 110, 140); g.quadraticCurveTo(70, 60, 40, 10);
  g.quadraticCurveTo(-20, -60, -132, -70); g.closePath(); g.fillStyle = PM.cabelo; g.fill(); tinta(g);
  g.restore(); }
const loc = (Hc, a, p) => { const r = rot(p, a); return [Hc[0] + r[0], Hc[1] + r[1]]; };
// ——— as poses-chave (pixels do desenho) ———
const PO = {
  curva: { H: [392, 1000], a: -0.42 },     // debruçada sobre os pés, a cabeça logo acima deles (chorar, secar)
  beija: { H: [350, 1094], a: -0.62 },     // o rosto desce até o peito do pé, de perfil, olhos fechados
  ereta: { H: [680, 790], a: -0.12 },      // ajoelhada, quase ereta (perfumar: o frasco fica longe do rosto)
};
const mixP = (A, B, k) => ({ H: P2(A.H, B.H, k), a: lerp(A.a, B.a, k) });
const pescoco = P => loc(P.H, P.a, [92, 150]);
const QUAD = [860, GY0 - 150], JOELHO = [560, GY0 - 40];
// ——— o estado do insert no tempo t: qual = 1 (21,2–28,2) ou 2 (61,0–63,4) ———
function insEstado(t, qual) {
  const s = { qual, olho: 'chora', boca: 'triste', lagrimas: [], mecha: null, fio: null, molhado: 0, perfumado: 0 };
  const hx = 112, hy = ST0, peTop = x => topoPe(x, hx, hy);
  let P, tL, beijo, perf;
  if (qual === 1) { tL = [21.75, 21.95, 22.2, 22.4, 22.65, 22.85]; beijo = [25.12, 25.85]; perf = { t0: 26.3, sobe: [26.62, 26.85], incl: [26.78, 26.98], palavra: 27.2, selo: [26.42, 26.62] }; }
  else { tL = [61.0, 61.1, 61.2]; /* a última solta antes de o rosto descer para o beijo (cai 0,37 s) */ beijo = [62.0]; perf = { t0: 62.2, sobe: [62.26, 62.45], incl: [62.42, 62.6], palavra: 62.74, selo: null }; }
  const curvaK = qual === 1 ? ease(t, 21.2, 21.55) : ease(t, 61.0, 61.15);
  P = mixP({ H: [600, 880], a: -0.2 }, PO.curva, curvaK); P.N = null;
  const dip = Math.max(...beijo.map(c => bump(t, c, qual === 1 ? 0.32 : 0.16)));
  P = mixP(P, PO.beija, dip);
  const ergue = ease(t, perf.t0, perf.t0 + 0.3); P = mixP(P, PO.ereta, ergue); P.N = pescoco(P);
  s.P = P;
  if (t >= perf.t0 - 0.05 || dip > 0.05) s.olho = 'fechado';
  if (ergue > 0.5) { s.olho = 'aberto'; s.boca = 'calma'; }
  if (qual === 1 && t > 23.2 && t < perf.t0) { s.olho = 'fechado'; s.boca = 'calma'; }
  // lágrimas (de PERFIL): nascem no canto do olho (o de trás, longe do nariz), escorrem pela bochecha até a borda do queixo/mandíbula (só descem,
  //   por trás da boca) e de lá caem RETAS até o pé; gota curta, sem haste
  const LG0 = [-82, 10], LG1 = [-70, 136];
  for (const [i, t0] of tL.entries()) { const a = t - t0; if (a < 0) continue;
    if (a < 0.12) { const p = loc(P.H, P.a, LG0); s.lagrimas.push({ id: `${qual}-${i}`, x: p[0], y: p[1], fase: 'nasce', esc: 0.5 + 0.5 * a / 0.12, loc: LG0 }); continue; }
    if (a < 0.37) { const lp = P2(LG0, LG1, sm((a - 0.12) / 0.25)), p = loc(P.H, P.a, lp); s.lagrimas.push({ id: `${qual}-${i}`, x: p[0], y: p[1], fase: 'escorre', esc: 1, loc: lp }); continue; }
    const b0 = loc(PO.curva.H, PO.curva.a, LG1), xr = b0[0];   // solta com a cabeça parada na pose 'curva': depois de solta, o x fica FIXO
    const y = b0[1] + 18 + 0.5 * 2600 * (a - 0.37) ** 2; if (y > peTop(xr) - 14) { s.molhado = Math.max(s.molhado, 1 - clamp((a - 0.8) / 1.2)); continue; }
    s.lagrimas.push({ id: `${qual}-${i}`, x: xr, y, fase: 'cai', esc: 1 }); }
  if (qual === 1) s.molhado = Math.max(s.molhado, t > 22.0 && t < 23.25 ? 0.9 : 0, t >= 23.25 ? 0.9 * (1 - ease(t, 23.6, 24.6)) : 0);
  // secar com o cabelo (23,25–24,8): uma mecha CONTÍNUA sai de trás da cabeça e passa sobre o peito do pé; a mão dela a segura perto do pé e vai e volta
  if (qual === 1 && t > 23.25 && t < 24.8) { const k = ease(t, 23.3, 23.6) * (1 - ease(t, 24.55, 24.8)), w = Math.sin((t - 23.6) * 8) * 46 * ease(t, 23.6, 23.75);
    const a0 = loc(P.H, P.a, [40, 140]), fim = [238 + w, peTop(238 + w) - 8];
    s.mecha = { k, a0, fim, c1: [a0[0] - 40, a0[1] + 200], c2: [fim[0] + 90, fim[1] + 10] }; }   // pende da cabeça (abaixo do braço) e deita no peito do pé
  // perfume: a mão de trás pega o frasco do joelho, leva ACIMA das canelas (do lado dela) e o vira de boca para baixo; o fio cai reto sobre os pés
  // o frasco fica de pé no CHÃO, ao lado do joelho, seguro pelo gargalo (longe do queixo)
  const naJ = [575, GY0 - 196], pour = [450, 1140], sobe = ease(t, ...perf.sobe), incl = ease(t, ...perf.incl);
  s.frasco = { grip: P2(naJ, pour, sobe), ang: lerp(0, -2.0, incl), selo: qual === 1 && t < perf.selo[1] + 0.001 };
  if (incl >= 0.999) { const m = loc(s.frasco.grip, 0, rot([0, -56], s.frasco.ang)); const tip = (t - perf.incl[1]) / (perf.palavra - perf.incl[1]);
    const yb = peTop(m[0]) - 6, kf = clamp(TESTE === 'fioCurto' ? tip * 0.5 : tip); s.fio = { a: m, b: [m[0], lerp(m[1], yb, kf)], chega: kf >= 1 };
    if (kf >= 1) s.perfumado = ease(t, perf.palavra, perf.palavra + 0.4); }
  // as mãos: a da FRENTE fica nos pés (chorar, beijar), segura a mecha (secar) e, no perfume, tira o selo e desce ao JOELHO; a de trás segura o frasco
  const sobrePe = [hx + 322, ST0 - 8];   // a mão segura a PONTA dos dedos, na beira do escabelo (o braço passa longe das lágrimas e não cobre o peito do pé)
  let mf = sobrePe; if (s.mecha) mf = P2(s.mecha.fim, s.mecha.a0, 0.18);
  if (t >= perf.t0) { const kn = [600, GY0 - 150]; if (perf.selo) { const ss = loc(s.frasco.grip, 0, [0, -60]); const v1 = ease(t, perf.t0, perf.selo[0] + 0.05), v2 = ease(t, perf.selo[1], perf.selo[1] + 0.25);
      mf = P2(P2(sobrePe, ss, v1), kn, v2); s.seloMao = t > perf.selo[1] - 0.06 && v2 < 0.95 ? mf : null; } else mf = P2(sobrePe, kn, ease(t, perf.t0, perf.t0 + 0.3)); }
  s.maoF = mf; s.maoT = s.frasco.grip;
  return s; }
function desenhaMulher(g, s) { const P = s.P, sh = [P.N[0] + 24, P.N[1] + 46], shT = [P.N[0] + 44, P.N[1] + 30];
  // pernas dobradas no chão (joelho à frente, solas atrás: o marcador do ajoelhado)
  g.beginPath(); g.moveTo(500, GY0); g.quadraticCurveTo(488, GY0 - 120, 600, GY0 - 128); g.lineTo(930, GY0 - 112); g.quadraticCurveTo(1010, GY0 - 100, 1000, GY0); g.closePath(); g.fillStyle = PM.manto; g.fill(); tinta(g);
  for (const dx of [0, 30]) { g.beginPath(); g.ellipse(986 + dx * 0.3 - 10, GY0 - 62 - dx * 0.4, 22, 40, -0.25, 0, 7); g.fillStyle = dx ? '#c4936e' : '#b88663'; g.fill(); tinta(g, 7); }
  // braço de TRÁS (segura o frasco), atrás do tronco
  tracoG(g, [shT, P2(shT, s.maoT, 0.5).map((v, i) => v + (i ? 26 : 0)), s.maoT], 58, '#83587a');
  // tronco curvado (do quadril ao pescoço), com a faixa
  const mid = P2(QUAD, P.N, 0.5), dir = [P.N[0] - QUAD[0], P.N[1] - QUAD[1]], L = Math.hypot(...dir), nrm = [dir[1] / L, -dir[0] / L], ctrl = [mid[0] + nrm[0] * 50, mid[1] + nrm[1] * 50];
  g.lineCap = 'round'; g.beginPath(); g.moveTo(...QUAD); g.quadraticCurveTo(...ctrl, ...P.N); g.strokeStyle = INK; g.lineWidth = 258; g.stroke(); g.strokeStyle = PM.manto; g.lineWidth = 240; g.stroke();
  { const f = P2(QUAD, P.N, 0.2), d2 = [dir[0] / L * 16, dir[1] / L * 16]; g.beginPath(); g.moveTo(f[0] - d2[0], f[1] - d2[1]); g.lineTo(f[0] + d2[0], f[1] + d2[1]); g.strokeStyle = PM.faixa; g.lineWidth = 236; g.lineCap = 'butt'; g.stroke(); }
  // cabelo comprido caindo pelas costas (atrás da cabeça)
  { const n = loc(P.H, P.a, [110, 60]); g.beginPath(); g.moveTo(...loc(P.H, P.a, [40, -40])); g.quadraticCurveTo(n[0] + 90, n[1] - 30, n[0] + 70, n[1] + 200); g.lineTo(n[0] - 10, n[1] + 170); g.quadraticCurveTo(n[0] - 20, n[1] + 40, ...loc(P.H, P.a, [0, 60])); g.closePath(); g.fillStyle = PM.cabelo; g.fill(); tinta(g); }
  cabecaPerfil(g, P.H, P.a, s.olho, s);
  _ins.rosto = { H: P.H, a: P.a, rx: 150, ry: 160 }; }
function desenhaInsert(t, qual) {
  const g = PINS.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  _ins = { qual, t }; const s = insEstado(t, qual); _ins.s = s;
  // [revisão v2] o close: escala 1,35 (o calcanhar a 40 px da borda esquerda), com o chão do desenho (GY0) caindo no chão do 3D (_insGY)
  const K = INS_K, ex = 40 - 60 * K, ey = _insGY - K * GY0; g.setTransform(K, 0, 0, K, ex, ey); _ins.M = [K, ex, ey]; const dy = 0; _ins.dy = 0;
  desenhaEscabelo(g); desenhaPes(g, s);
  desenhaMulher(g, s);
  // o frasco e a mão de trás por cima dele (a mão fica À VISTA no frasco)
  if (TESTE === 'colo') s.frasco.grip = [40, ST0 - 380];
  if (TESTE === 'frascoBoca') s.frasco.grip = loc(s.P.H, s.P.a, [-120, 150]);
  const boca = desenhaFrasco(g, ...s.frasco.grip, s.frasco.ang, s.frasco.selo); _ins.frasco = { grip: s.frasco.grip, boca, ang: s.frasco.ang };
  const maoT = TESTE === 'frascoSolto' ? [s.maoT[0] + 120, s.maoT[1]] : s.maoT;
  g.beginPath(); g.ellipse(maoT[0] + 4, maoT[1] + 6, 32, 28, 0, 0, 7); g.fillStyle = PM.pele; g.fill(); tinta(g, 8); _ins.maoT = maoT;
  for (const yy of [-6, 8]) { g.beginPath(); g.moveTo(maoT[0] - 16, maoT[1] + yy); g.lineTo(maoT[0] + 12, maoT[1] + yy); tinta(g, 4); }
  // o fio de perfume: âmbar sólido com contorno, RETO para baixo
  if (s.fio) { const a = s.fio.a, b = TESTE === 'fioRosto' ? loc(s.P.H, s.P.a, [-60, 30]) : s.fio.b; tracoG(g, [a, b], 22, '#f5b83c', 9); _ins.fio = { a, b, chega: s.fio.chega };
    if (s.perfumado > 0) for (let i = 0; i < 6; i++) { const f = ((t - 27 + rnd(i) * 3) / 1.6) % 1, x = 300 - 120 * f + Math.sin((t + i) * 2) * 16 - rnd(i * 3) * 60, y = ST0 - 70 - 330 * f;
      g.globalAlpha = 0.85 * Math.sin(f * Math.PI) * s.perfumado; g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(x, y, 9 + 5 * rnd(i * 5), 0, 7); g.fill(); g.globalAlpha = 1; } }
  const shF = [s.P.N[0] - 10, s.P.N[1] + 56], maoF = TESTE === 'pesTapados' ? [s.maoF[0] - 40, s.maoF[1] + 30] : s.maoF;
  tracoG(g, [shF, P2(shF, maoF, 0.5).map((v, i) => v + (i ? 30 : 0)), maoF], 60, PM.manto);
  // a mecha de cabelo (contínua da cabeça até o pé) POR CIMA do braço; a mão a segura
  if (s.mecha && s.mecha.k > 0.01) { const m = s.mecha, p = new Path2D(); const fim = P2(m.a0, m.fim, m.k); p.moveTo(...m.a0); p.bezierCurveTo(...m.c1, ...P2(m.a0, m.c2, m.k), ...fim);
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 40; g.stroke(p); g.strokeStyle = PM.cabelo; g.lineWidth = 24; g.stroke(p);
    // a ponta abre em fios (pincel de cabelo) sobre o peito do pé: lê como cabelo, não como manga
    for (const dx of [-34, -12, 12, 34]) { g.beginPath(); g.moveTo(fim[0] + 26, fim[1] - 30); g.quadraticCurveTo(fim[0] + dx * 0.6, fim[1] - 18, fim[0] + dx, fim[1] + 2); g.strokeStyle = INK; g.lineWidth = 14; g.stroke(); g.strokeStyle = PM.cabelo; g.lineWidth = 6; g.stroke(); }
    g.strokeStyle = '#7a4a30'; g.lineWidth = 4; g.setLineDash([22, 18]); g.stroke(p); g.setLineDash([]);
    _ins.mecha = { p, fim }; }
  g.beginPath(); g.ellipse(...maoF, TESTE === 'pesTapados' ? 120 : 30, TESTE === 'pesTapados' ? 80 : 26, 0, 0, 7); g.fillStyle = PM.pele; g.fill(); tinta(g, 8); _ins.maoF = { c: maoF, r: TESTE === 'pesTapados' ? 120 : 30 };
  if (s.seloMao) { g.beginPath(); g.ellipse(s.seloMao[0] - 4, s.seloMao[1] - 22, 16, 11, 0, 0, 7); g.fillStyle = '#e8b830'; g.fill(); tinta(g, 6); }
  // lágrimas: gota curta azul com contorno (o rastro tem no máximo 1/4 da largura do olho)
  _ins.lagrimas = [];
  for (const l of s.lagrimas) { let { x, y } = l; if (TESTE === 'lagrimaAgulha' && l.fase === 'cai') x += (t * 300) % 200; if (TESTE === 'lagrimaSobe' && l.fase === 'cai') y -= (t * 600) % 120; const e = l.esc;
    g.beginPath(); g.moveTo(x, y - 22 * e); g.quadraticCurveTo(x + 15 * e, y + 6 * e, x, y + 14 * e); g.quadraticCurveTo(x - 15 * e, y + 6 * e, x, y - 22 * e); g.fillStyle = '#8fd4f6'; g.fill(); tinta(g, 5);
    _ins.lagrimas.push({ ...l, x, y, comp: 36 * e }); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  PINS.m.material.map.needsUpdate = true; }
let _insGY = GY0; const INS_K = 1.35;
const insT = p => [_ins.M[0] * p[0] + _ins.M[1], _ins.M[0] * p[1] + _ins.M[2]];
function insertPes(t, qual) {
  // câmera BAIXA, de lado (do lado da mesa, olhando para o fundo): o chão e a parede do fundo atrás; nenhum cartão no quadro
  camAt([SX + 0.32, 0.36, -4.9], [SX + 0.32, 0.33, -6.5], 52);
  CAB.visible = false; ESCABELO.visible = false;
  _insGY = (1 - proj(SX + 0.32, 0, -5.75)[1]) / 2 * H;
  const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360), m = PINS.m;
  m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); m.scale.set(hh * W / H, hh, 1); m.visible = true;
  desenhaInsert(t, qual);
  _obj = ['frasco', altFrascoIns]; _objMin = 0.08;
}
// ——— AUDIT do insert (cada regra com um caso em testeQuebra/TESTE que PRECISA falhar) ———
let _insPrev = {}, _insCur = {}, _insCurT = -1;
function insAudit(res) { if (!_ins || !_ins.s) return; const I = _ins, s = I.s, dy = I.dy, R = I.rosto, g = PINS.g;
  const largRosto = 2 * R.rx, dentroRosto = (x, y) => { const p = rot([x - R.H[0], y - R.H[1]], -R.a); return (p[0] / (R.rx + 10)) ** 2 + (p[1] / (R.ry + 10)) ** 2 < 1; };
  // (1) LÁGRIMA: gota com mais de 0,3 da largura do rosto, que anda na HORIZONTAL depois de solta, ou que nasce longe da borda do rosto = ERRO
  if (_t !== _insCurT) { _insPrev = _insCur; _insCur = {}; _insCurT = _t; }   // a AUDIT renderiza 2× por quadro: compara com o quadro ANTERIOR
  const cur = _insCur; for (const l of I.lagrimas) { if (l.comp > 0.3 * largRosto) res.caixas.push(`LÁGRIMA comprida (${l.comp.toFixed(0)} px > 0,3 do rosto)`);
    const pv = _insPrev[l.id]; if (pv && l.fase === 'cai' && pv.fase === 'cai' && Math.abs(_t - pv.t) < 0.04 && Math.abs(l.x - pv.x) > 2) res.caixas.push(`LÁGRIMA anda na horizontal (${(l.x - pv.x).toFixed(0)} px num quadro)`);
    if (pv && Math.abs(_t - pv.t) < 0.04 && l.y < pv.y - 1) res.caixas.push('LÁGRIMA sobe');
    if (l.fase === 'nasce') { const p = rot([l.x - R.H[0], l.y - R.H[1]], -R.a); if (Math.hypot(p[0] + 86, p[1] - 4) > 30) res.caixas.push('LÁGRIMA não nasce no canto do olho'); }
    if (l.fase !== 'cai') { const p = rot([l.x - R.H[0], l.y - R.H[1]], -R.a); if (p[0] < -100 && p[1] > 20) res.caixas.push('LÁGRIMA passa pelo nariz/boca'); }
    if (l.fase === 'cai' && dentroRosto(l.x, l.y)) res.caixas.push('LÁGRIMA caindo por dentro do rosto');
    cur[l.id] = { x: l.x, y: l.y, fase: l.fase, t: _t }; }
  // (2) COLO: a cabeça dela ou o frasco na faixa entre o quadril e os joelhos dele (aqui, sobre a túnica: o quadril e o joelho ficam fora do quadro) = ERRO
  g.setTransform(I.M[0], 0, 0, I.M[0], I.M[1], I.M[2]); const tun = new Path2D(); tun.moveTo(...I.tunica[0]); for (const p of I.tunica.slice(1)) tun.lineTo(...p); tun.closePath();
  const fC = loc(I.frasco.grip, I.frasco.ang, [0, 100]);
  for (const [nome, p] of [['cabeça dela', R.H], ['frasco', fC], ['frasco (gargalo)', I.frasco.grip]]) if (g.isPointInPath(tun, ...insT(p)) || p[1] < I.pe.hy - 420 && p[0] < 260) res.caixas.push(`${nome} na faixa do quadril/joelhos de Jesus`);
  // (3) PERFUME: o fio nunca passa pelo rosto; a boca do frasco a ≥ 1 largura de cabeça do rosto ao derramar; o fio chega aos pés NA palavra
  if (I.fio) { for (let k = 0; k <= 10; k++) { const p = P2(I.fio.a, I.fio.b, k / 10); if (dentroRosto(...p)) { res.caixas.push('PERFUME passa pelo rosto dela'); break; } }
    if (Math.abs(I.fio.b[0] - I.fio.a[0]) > 6) res.caixas.push('o FIO de perfume não cai reto'); }
  if (Math.abs(s.frasco.ang) > 0.5 && Math.hypot(I.frasco.boca[0] - R.H[0], I.frasco.boca[1] - R.H[1]) < largRosto) res.caixas.push('FRASCO a menos de uma largura de cabeça do rosto ao derramar');
  { const pal = s.qual === 1 ? 27.2 : 62.74; if (Math.abs(_t - pal - 0.1) < 0.02 && !(I.fio && I.fio.chega)) res.caixas.push('o perfume NÃO chega aos pés na palavra'); }
  // (4) FRASCO pela mão (a mão de trás a ≤ 2,5% da largura da pega) — regra 16
  if (Math.hypot(I.maoT[0] - I.frasco.grip[0], I.maoT[1] - I.frasco.grip[1]) > 0.025 * W) res.caixas.push('FRASCO sem a mão (solto no ar)');
  // (5) PÉS À VISTA: amostra o pé da frente; mão, mecha, cabeça ou frasco cobrindo > 30% dele = ERRO (secar com o cabelo sem esconder os pés)
  { let n = 0, cob = 0; const F = I.feet[0]; for (let x = I.pe.hx - 10; x < I.pe.hx + 300; x += 12) for (let y = I.pe.hy - 110; y < I.pe.hy; y += 10) { if (!g.isPointInPath(F, ...insT([x, y]))) continue; n++;
      let c = Math.hypot(x - I.maoF.c[0], y - I.maoF.c[1]) < I.maoF.r + 8 || dentroRosto(x, y);
      if (!c && I.mecha) { g.lineWidth = 40; c = g.isPointInStroke(I.mecha.p, ...insT([x, y])); }
      if (!c) { const p = rot([x - I.frasco.grip[0], y - I.frasco.grip[1]], -I.frasco.ang); c = (p[0] / 64) ** 2 + ((p[1] - 112) / 86) ** 2 < 1 || (Math.abs(p[0]) < 22 && p[1] > -60 && p[1] < 40); }
      if (c) cob++; }
    if (n && cob / n > 0.3) res.caixas.push(`PÉS cobertos ${(cob / n * 100).toFixed(0)}% (mão/mecha/cabeça/frasco)`); }
  // (6) BEIJAR: na palavra "beijando"/"beijo", a boca dela encosta no peito do pé (≤ 40 px)
  { const pal = s.qual === 1 ? 25.12 : 62.0; if (Math.abs(_t - pal) < 0.02) { const b = loc(R.H, R.a, [-124, 88]), yt = topoPe(b[0], I.pe.hx, I.pe.hy); const d = b[0] > I.pe.hx + 302 ? 99 : Math.abs(b[1] - yt);
      if (d > 40 || TESTE === 'beijaLonge') res.caixas.push(`BEIJO longe do pé (${d.toFixed(0)} px)`); } }
  // (7) a MECHA é contínua da cabeça até o pé (ponta encostada no peito do pé)
  if (I.mecha && s.mecha.k > 0.99) { const yt = topoPe(I.mecha.fim[0], I.pe.hx, I.pe.hy); if (Math.abs(I.mecha.fim[1] - yt) > 20) res.caixas.push('MECHA não chega ao pé'); }
  // (8) tudo dentro do quadro: cabeça inteira, frasco a ≥ 5% das bordas
  { const tp = insT([R.H[0], R.H[1] - R.ry]), rt = insT([R.H[0] + R.rx, R.H[1]]); if (tp[1] < 0 || rt[0] > W) res.caixas.push('cabeça dela cortada no insert'); const b = insT(I.frasco.grip); if (b[0] < 0.05 * W || b[0] > 0.95 * W) res.caixas.push('frasco na borda'); }
  g.setTransform(1, 0, 0, 1, 0, 0); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  GOTAS.forEach(m => m.visible = false); _go = 0; PINS.m.visible = false; _ins = null; TRACOS.forEach(m => m.visible = false); _tr = 0; FIOS.forEach(m => m.visible = false); _fi2 = 0; _tracosReg = []; BALAO.visible = false; BOLHAS.forEach(b => b.visible = false); MOLDURA.visible = false;
  PERF.forEach(m => m.visible = false); FRASCO.visible = false; MAO_FR.visible = false; _frasco = null; _gotasReg = []; _balao = null;
  LUA.visible = false; salaLuz(0); PAREDE_E.visible = true; PAREDE_D.visible = true; limpaMesa(false); TETO.forEach(o => o.visible = true);
  NICHO_D.forEach(o => o.visible = true); NICHO_E.forEach(o => o.visible = true); FUNDO.forEach(o => o.visible = true); CAB.visible = true; ESCABELO.visible = true;
  PILHA_MUITO.scale.set(1, 0.001, 1); PILHA_POUCO.scale.set(1, 0.001, 1); PILHA_MUITO.visible = PILHA_POUCO.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _lamp = 0; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  _aberto = false; _altoP = false; _derrama = false; _presentes = []; _aosPes = null; _insert = []; _rosto37 = true; _partida = null; _camKey = null;
  let L;
  const sala = (k = 1) => { L = ambiente(AMB.sala); salaLuz(k); _lamp = 0.85 * k; };
  // a mulher (sempre com o frasco PELA MÃO)
  const mulher = (P, p, modo = 'duas', tilt = 0, aberto = t > 26.62) => { pessoa('mulher', P.x, P.z, { blink: false, look: -0.8, ...SEGURA, ...p }, L); if (modo !== null) frascoNaMao('mulher', modo, tilt, aberto); };
  const jesus = p => pessoa('jesus', SX, J(), jesusP({ e: 'calmo', blink: B(t, 1), look: 0, ...MESA_M, pesPerfume: ease(t, 27.2, 27.9), pesMolhados: 0.8 * ease(t, 21.9, 22.8) * (1 - 0.6 * ease(t, 23.6, 24.6)), ...p }), L, JY);
  const ajoelhada = (P, p = {}, modo, tilt) => mulher(P, { e: 'sad', ajoelhado: 1, ...p }, modo, tilt); _ajoelhada = ajoelhada;
  // figurantes do fundo: cada um só entra no plano se cabe INTEIRO no 1º e no último quadro (regra 26, decidido por plano)
  const fundoMesa = (camFn, a, b, f = () => ({}), lista = CONV) => { const so = lista.filter(k => cabeInteiro(camFn, a, b, V3(xS(k), 0, zS(k)), 1.75)); camFn(t); mesa(t, L, f, so); };

  if (t < 4.50) {
    // ——— 01 · "tipo assim: um fariseu chamado Simão convidou Jesus pra jantar,": fim de tarde na porta da casa de Simão; Jesus chega andando (câmera fixa);
    //      em "convidou" (2,72) Simão estende a mão com a PALMA PARA CIMA, para a porta (regra 58: nada de palma vertical de "pare") ———
    _cena = '01 convite'; _foco = ['simao', 'jesus']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([PORTA_X - 0.25, 1.5, PORTA_Z + 8.0], [PORTA_X - 0.25, 1.15, PORTA_Z], 40);
    const kx = clamp((t - 0.3) / 1.5), anda = t > 0.3 && t < 1.8, xj = lerp(PORTA_X - 1.18, PORTA_X - 0.3, kx);
    const convida = ease(t, 2.5, 2.85);
    pessoa('simao', PORTA_X + 0.55, PORTA_Z + 0.75, { e: t < 2.72 ? 'calmo' : fala(t, 2.72, 4.2, 'falaCalmo', 'calmo'), blink: B(t, 3), look: -0.8, ...retaRamo(SOLTO, CONVIDA_P, convida) }, L);
    pessoa('jesus', xj, PORTA_Z + 0.85, { e: 'alegre', blink: B(t, 1), look: 0.8, ...SOLTO, ...(anda ? passo(t, 6.5) : {}) }, L);
  } else if (t < 6.80) {
    // ——— 02 · "Jesus entrou, deitou ali na mesa,": do alto, de lado, mais perto — Jesus entra andando até a cabeceira e, em "deitou" (5,52),
    //      senta-se no banco (0,45 s), recostando-se um pouco ———
    _cena = '02 deitou'; _foco = ['jesus']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 4.5, 6.8, { d: 3.3, z: -5.3, ay: 0.95, fov: 46, p: 32 }, { d: 3.2, z: -5.25, ay: 0.95, fov: 46, p: 32 });
    fundoMesa(camF, 4.5, 6.8, k => ({ look: -0.5 }), ['simao', 'c1', 'c2']);
    const kx = clamp((t - 4.6) / 0.7), anda = t > 4.6 && t < 5.3, senta = ease(t, 5.42, 5.87);
    pessoa('jesus', SX, lerp(J() - 0.72, J(), kx), { e: 'alegre', blink: B(t, 1), look: 0, sentado: senta, lean: 4 * senta, pesDescalcos: true, pesK: PESK, ...SOLTO, ...(anda ? passo(t, 6.5) : {}) }, L, 0);
  } else if (t < 9.20) {
    // ——— 03 · "clima todo certinho e controlado.": de lado, Simão e Jesus à mesa; Simão observa Jesus, de sobrancelha erguida; em "controlado" (8,28) a mão vai ao queixo ———
    _cena = '03 certinho'; _foco = ['jesus', 'simao']; _alt = 0.25;
    sala(1);
    lado(1, t, 6.80, 9.20, ZDOIS() + 0.06, 1.42, 0.63 + 0.7 * 1.42, 7.5, 0, 0.05);
    jesus({ look: -0.3 });
    pessoa('simao', xS('simao'), zS('simao'), { ...muda(t, 7.5, 'calmo', 'confuso'), look: 0.9, sentado: true, ...reta(MESA_M, QUEIXO, ease(t, 8.1, 8.5)) }, L);
  } else if (t < 11.80) {
    // ——— 04 · "aí do nada aparece uma pessoa da cidade,": de dentro da sala, a porta do fundo; a mulher entra andando com o frasco nas mãos ———
    const vem = t >= 10.16;
    _cena = '04 aparece'; _foco = vem ? ['mulher'] : []; _alt = 0.25;
    sala(1);
    camAt([DOOR_X - 0.35, 1.45, -1.9], [DOOR_X + 0.05, 1.05, ZF], 42);
    const k = clamp((t - 9.45) / 2.0), anda = t > 9.45 && t < 11.45, P = V3(lerp(DOOR_X - 0.05, MP_PORTA.x, k), 0, lerp(ZF - 1.1, MP_PORTA.z, k));
    mulher(P, { e: 'sad', look: 0.3, ...(anda ? passo(t, 6.5) : {}) });
    const camF = tt => camAt([DOOR_X - 0.35, 1.45, -1.9], [DOOR_X + 0.05, 1.05, ZF], 42);
    if (cabeInteiro(camF, 9.2, 11.8, V3(SX, JY, J()), 1.7)) jesus({}); else _presentes.push(['jesus', V3(SX, JY, J()), 1.45]);
    _presentes.push(...CONV.map(k => [k, V3(xS(k), 0, zS(k)), 1.4]));
  } else if (t < 14.20) {
    // ——— 05 · "conhecida por geral como 'pecadora',": do lado esquerdo da sala, mais perto — ela INTEIRA e grande, parada perto da porta,
    //      baixa a cabeça e aperta o frasco junto ao peito ———
    _cena = '05 conhecida'; _foco = ['mulher']; _alt = 0.40;
    sala(1); PAREDE_E.visible = false; NICHO_E.forEach(o => o.visible = false);
    const camF = tt => camMove(tt, 11.80, 14.20, [SX - 3.0, 2.2, -3.75], [SX - 2.95, 2.18, -3.85], [MP_PORTA.x, 1.0, MP_PORTA.z], [MP_PORTA.x, 1.0, MP_PORTA.z], 50);
    fundoMesa(camF, 11.8, 14.2, k => ({ look: -0.6, e: 'confuso' }), ESQ);
    _presentes.push(['jesus', V3(SX, JY, J()), 1.45]);
    const baixa = ease(t, 12.9, 13.3);
    mulher(MP_PORTA, { e: 'sad', look: 0.4, aceno: 14 * baixa, ...reta(SEGURA, SEGURA_ALTO, baixa) });
  } else if (t < 16.50) {
    // ——— 06 · "segurando um frasco de perfume caro,": de perto — ela olha o frasco de alabastro nas mãos; em "caro" (15,92) um brilho quente passa por trás do frasco ———
    _cena = '06 frasco'; _foco = ['mulher']; _alt = 0.40; _objMin = 0.10;
    sala(1);
    const M = MP_PORTA;
    camMove(t, 14.20, 16.50, [M.x - 0.95, 1.45, M.z + 2.55], [M.x - 0.9, 1.43, M.z + 2.4], [M.x, 1.02, M.z], [M.x, 1.02, M.z], 40);
    mulher(M, { e: 'sad', look: 0.1, ...SEGURA_ALTO });
    _obj = ['frasco', FRASCO];
    const G = atras(FRASCO.position.clone().add(V3(0, 0.12, 0)), 0.08), br = ease(t, 15.85, 16.2);
    glowT('q', G.x, G.y, G.z, 0.4, 0.5 * br);
    for (let i = 0; i < 3; i++) { const f = clamp((t - 15.95 - i * 0.15) / 0.55); if (f > 0 && f < 1) { const m = glow(G.x + 0.07 * Math.cos(i * 2.1), G.y + 0.04 + f * 0.18, G.z + 0.1, 0.07, 0.9 * Math.sin(f * Math.PI)); if (m) _parts.push(['brilho', m]); } }
  } else if (t < 19.40) {
    // ——— 07 · "e vai direto pros pés de Jesus por trás.": do alto (câmera FIXA, 38°), ela vem por trás de Jesus até a frente dos pés dele e, depois de "trás" (18,48), ajoelha (0,5 s) ———
    _cena = '07 vai aos pes'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 16.5, 19.4, { d: 3.8, z: -5.7, ay: 0.75, fov: 48.5, p: 35 });
    fundoMesa(camF, 16.5, 19.4, k => ({ look: -0.5 }), ['simao', 'c1', 'c2']);
    const k = clamp((t - 16.95) / 0.95), anda = t > 16.95 && t < 17.9, P = V3(MP.x, 0, lerp(-6.22, MP.z, k)), aj = ease(t, 18.55, 19.05);
    jesus({ look: lerp(0, 0.7, ease(t, 17.4, 17.8)) });
    mulher(P, { e: 'sad', look: -0.7, ajoelhado: aj, ...(anda ? passo(t, 6.5) : {}) });
  } else if (t < 21.20) {
    // ——— 08 · "juro, começou a chorar": de perto e do alto (40°) — de joelhos diante dos pés, ela começa a chorar (20,32);
    //      as lágrimas nascem na borda do rosto, saem para fora e caem ———
    _cena = '08 chora'; _foco = ['mulher']; _alt = 0.40;
    sala(1);
    const M = MP;
    camMove(t, 19.40, 21.20, [M.x + 1.95, 0.8 + 1.64, M.z - 0.05], [M.x + 1.85, 0.8 + 1.56, M.z - 0.05], [M.x, 0.8, M.z], [M.x, 0.8, M.z], 44);
    PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); CAB.visible = false; _altoP = true;
    _presentes.push(['jesus', V3(SX, JY, J()), 1.45]);
    ajoelhada(M, { e: t < 20.2 ? 'sad' : 'chora', look: -0.7, cabeca: -6 });
    lagrimas(t, 'mulher', [20.3, 20.45, 20.7, 20.9, 21.0]);
  } else if (t < 28.20) {
    // ——— 09 · "tanto que molhou os pés dele com lágrima, secou com o próprio cabelo, ficou beijando os pés e ainda passou o perfume.":
    //      [revisão v2] UM insert BAIXO e de LADO, na altura do chão (desenhado no traço dos cartões): os pés de Jesus no escabelo, a canela saindo
    //      da barra pela borda (quadril e joelhos fora), e ela de PERFIL — as lágrimas caem retas nos pés (21,75–22,85), a mecha CONTÍNUA da cabeça
    //      passa no peito do pé (23,3–24,6), o rosto desce até o pé em "beijando" (25,12) e de novo (25,85), e o frasco sai do joelho para cima
    //      das canelas, do lado dela, e o fio cai reto nos pés em "perfume" (27,20); a outra mão tira o selo e desce ao joelho ———
    _cena = '09 aos pes (insert baixo)'; _foco = []; _alt = 0; _insert = ['jesus']; _prot = 'mulher';
    sala(1);
    insertPes(t, 1);
  } else if (t < 30.05) {
    // ——— 13 · "Simão só pensou por dentro:": de lado, Simão sozinho; sobrancelha erguida (desconfiado, sem raiva), a mão no queixo em "pensou" (28,80) ———
    _cena = '13 simao pensa'; _foco = ['simao']; _alt = 0.25;
    sala(1);
    lado(1, t, 28.20, 30.05, zS('simao'), 0.9, 1.22, 5.5, 0, 0.12);
    _presentes.push(['mulher', MP, 1.3], ['jesus', V3(SX, JY, J()), 1.45]);
    pessoa('simao', xS('simao'), zS('simao'), { e: 'confuso', blink: B(t, 5), look: 0.9, sentado: true, ...reta(MESA_M, QUEIXO, ease(t, 28.75, 29.15)) }, L);
  } else if (t < 34.50) {
    // ——— 14 · "'se esse cara fosse profeta de verdade, sabia quem tá encostando nele',": de lado, Simão e Jesus; o BALÃO de pensamento (sem texto) sobe acima de Simão ———
    _cena = '14 balao'; _foco = ['simao', 'jesus']; _alt = 0.25;
    sala(1);
    lado(1, t, 30.05, 34.50, -4.66, 1.5, 0.64 + 0.7 * 1.45, 7.2, 0, 0.12);
    _presentes.push(['mulher', MP, 1.3]);
    jesus({ look: 0.8 });
    pessoa('simao', xS('simao'), zS('simao'), { e: 'confuso', blink: B(t, 5), look: t < 33.15 ? 0.6 : 0.9, sentado: true, ...QUEIXO }, L);
    balao(0.8 * ease(t, 30.1, 30.45), topoCartao('simao'), -1, 0.62, 0.04);
  } else if (t < 40.10) {
    // ——— 15 · "e Jesus, como se tivesse lido a mente, soltou: 'Simão, deixa eu te contar uma coisa'.": do alto (38°) — Simão, Jesus e ela ajoelhada diante dos pés;
    //      em "lido a mente" (35,92) Jesus olha para Simão e o balão some; em "soltou" (36,76) estende a mão com a palma PARA CIMA para Simão e fala ———
    _cena = '15 leu a mente'; _foco = ['jesus', 'simao', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 34.5, 40.1, TRES, { ...TRES, d: TRES.d - 0.05 });
    fundoMesa(camF, 34.5, 40.1, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ e: fala(t, 36.76, 39.4, 'falaCalmo', 'calmo'), blink: false, look: lerp(0.7, -0.8, ease(t, 35.6, 35.95)), ...retaRamo(MESA_M, FALA_E, ease(t, 36.5, 36.9)) });
    pessoa('simao', xS('simao'), zS('simao'), { e: t < 36.3 ? 'confuso' : 'surprised', blink: false, look: 0.8, sentado: true, ...(t < 36.3 ? QUEIXO : reta(QUEIXO, MESA_M, ease(t, 36.3, 36.7))) }, L);
    ajoelhada(MP, { e: 'sad', look: -0.8, cabeca: -6, ...SEGURA });
    const bk = 0.45 * (1 - ease(t, 35.9, 36.2)); balao(bk, topoCartao('simao'), -1, 0.45, 0.05);
  } else if (t < 44.00) {
    // ——— 16 · "ele falou de dois devedores, um devendo muito e outro pouco,": o quadro ilustrado — o credor no meio, um devedor de cada lado;
    //      em "muito" (42,56) cresce a pilha GRANDE de moedas lisas; em "pouco" (43,48), só duas ———
    _cena = '16 devedores'; _foco = ['credor', 'dev1', 'dev2']; _alt = 0.25;
    L = ambiente(AMB.historia);
    camMove(t, 40.10, 44.00, [QX, 1.5, 5.5], [QX, 1.47, 5.25], [QX, 0.95, -1.2], [QX, 0.95, -1.2], 44);
    moldura(true);
    PILHA_MUITO.visible = PILHA_POUCO.visible = true;
    PILHA_MUITO.scale.set(1, Math.max(0.001, ease(t, 42.5, 42.95)), 1); PILHA_POUCO.scale.set(1, Math.max(0.001, ease(t, 43.45, 43.75)), 1);
    const DIRP = { ...ikFora(-1, 110, 570), ...ikFora(1, 470, 570), concha: true };   // [revisão] a esquerda FICA estendida (para o que devia muito) e a direita vai para o que devia pouco: sem passar pelo quadril nem virar o cotovelo
    pessoa('credor', QX, -2.85, { e: 'calmo', blink: B(t, 41), look: t < 43.2 ? -0.6 : 0.6, ...(t < 42.3 ? SOLTO : t < 43.2 ? retaRamo(SOLTO, CONVIDA_P, ease(t, 42.3, 42.6)) : retaRamo(retaRamo(SOLTO, CONVIDA_P, 1), DIRP, ease(t, 43.2, 43.5))) }, L);
    pessoa('dev1', QX - 0.85, -0.75, { e: 'sad', blink: false, look: 0.6, ...retaRamo(SOLTO, { ...ik(-1, 250, 560), ...ik(1, 350, 560) }, ease(t, 42.6, 42.95)) }, L);
    pessoa('dev2', QX + 0.85, -0.75, { e: t > 43.6 ? 'sad' : 'calmo', blink: false, look: -0.6, ...SOLTO }, L);
  } else if (t < 45.40) {
    // ——— 17 · "os dois perdoados,": no quadro — o credor abre os braços; as duas pilhas afundam no chão (44,56); os dois devedores comemoram ———
    _cena = '17 perdoados'; _foco = ['credor', 'dev1', 'dev2']; _alt = 0.25;
    L = ambiente(AMB.historia);
    camAt([QX, 1.45, 5.4], [QX, 0.95, -1.2], 44);
    moldura(true);
    PILHA_MUITO.visible = PILHA_POUCO.visible = true;
    const some = ease(t, 44.5, 44.95); PILHA_MUITO.scale.set(1, Math.max(0.001, 1 - some), 1); PILHA_POUCO.scale.set(1, Math.max(0.001, 1 - some), 1);
    for (let i = 0; i < 8; i++) { const f = clamp((t - 44.6 - i * 0.05) / 0.7); if (f > 0 && f < 1) glow(QX + (i < 5 ? -0.42 : 0.42) + (rnd(i) - 0.5) * 0.4, 0.2 + f * 0.6, -0.1, 0.12, 0.8 * Math.sin(f * Math.PI)); }
    const abre = ease(t, 44.15, 44.5), fes = ease(t, 44.7, 44.95), pula = (a, f, amp, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
    pessoa('credor', QX, -2.85, { e: 'alegre', blink: false, look: 0, ...retaRamo(SOLTO, { ...ikFora(-1, 90, 560), ...ikFora(1, 510, 560), concha: true }, abre) }, L);
    pessoa('dev1', QX - 0.85, -0.75, { e: fes > 0.5 ? 'alegre' : 'sad', blink: false, look: 0.6, ...retaRamo({ ...ik(-1, 250, 560), ...ik(1, 350, 560) }, { ...ikFora(-1, 110, 420), ...ikFora(1, 490, 420), palmas: true }, fes) }, L, pula(44.8, 7, 0.14));
    pessoa('dev2', QX + 0.85, -0.75, { e: fes > 0.5 ? 'alegre' : 'sad', blink: false, look: -0.6, ...retaRamo(SOLTO, { ...ikFora(-1, 120, 540), ...ikFora(1, 480, 540), palmas: true }, fes) }, L, pula(44.85, 7, 0.05, 1));
  } else if (t < 47.60) {
    // ——— 18 · "e perguntou quem ia amar mais;": do alto, mais perto de Jesus e Simão (sem ninguém na frente) — Jesus pergunta com a palma para cima; Simão pensa, a mão no queixo ———
    _cena = '18 pergunta'; _foco = ['jesus', 'simao', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 45.4, 47.6, { ...TRES }, { ...TRES, d: TRES.d - 0.05 });
    fundoMesa(camF, 45.4, 47.6, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ e: fala(t, 45.45, 47.1, 'falaCalmo', 'calmo'), blink: false, look: -0.8, ...FALA_E });
    pessoa('simao', xS('simao'), zS('simao'), { e: 'confuso', blink: false, look: 0.8, sentado: true, ...reta(MESA_M, QUEIXO, ease(t, 46.0, 46.4)) }, L);
    ajoelhada(MP, { e: 'sad', look: -0.8, cabeca: -6, ...SEGURA });
  } else if (t < 50.20) {
    // ——— 19 · "Simão respondeu 'quem foi mais perdoado',": de lado, Simão sozinho, mais perto — responde, sem graça (sobrancelha erguida, sem raiva) ———
    _cena = '19 responde'; _foco = ['simao']; _alt = 0.25;
    sala(1);
    lado(1, t, 47.60, 50.20, zS('simao'), 0.9, 1.22, 5.5, 0, 0.12);
    _presentes.push(['mulher', MP, 1.3], ['jesus', V3(SX, JY, J()), 1.45]);
    pessoa('simao', xS('simao'), zS('simao'), { e: fala(t, 48.08, 50.0, 'falaConfuso', 'confuso'), blink: false, look: 0.9, sentado: true, ...reta(QUEIXO, MESA_M, ease(t, 47.7, 48.1)) }, L);
  } else if (t < 53.10) {
    // ——— 20 · "e Jesus: 'então, você entendeu'.": do alto — Jesus fala com Simão, a palma para cima estendida para ele; a mulher aos pés, quieta ———
    _cena = '20 entendeu'; _foco = ['jesus', 'simao', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 50.2, 53.1, { ...TRES, dz: -0.15 }, { ...TRES, d: TRES.d - 0.05, dz: -0.15 });
    fundoMesa(camF, 50.2, 53.1, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ e: fala(t, 50.48, 52.7, 'falaCalmo', 'calmo'), blink: false, look: -0.8, ...FALA_E });
    pessoa('simao', xS('simao'), zS('simao'), { e: 'sad', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
    ajoelhada(MP, { e: 'sad', look: -0.8, cabeca: -6, ...SEGURA });
  } else if (t < 54.90) {
    // ——— 21 · "aí Jesus virou o jogo:": mais perto, do alto — em "virou" (53,84) Jesus tira os olhos de Simão, olha para a mulher e estende a palma (para cima) para ela ———
    _cena = '21 virou'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 53.1, 54.9, DOIS_A, { ...DOIS_A, d: DOIS_A.d - 0.1 });
    fundoMesa(camF, 53.1, 54.9, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ blink: false, look: lerp(-0.8, 0.8, ease(t, 53.5, 53.8)), ...retaRamo(FALA_E, FALA_D, ease(t, 53.5, 53.95)) });
    ajoelhada(MP, { e: 'sad', look: -0.7, cabeca: -6, cima: 0.2 * ease(t, 54.2, 54.5), ...SEGURA });
    if (cabeInteiro(camF, 53.1, 54.9, V3(xS('simao'), 0, zS('simao')), 1.75)) pessoa('simao', xS('simao'), zS('simao'), { e: 'sad', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
    else _presentes.push(['simao', V3(xS('simao'), 0, zS('simao')), 1.6]);
  } else if (t < 56.80) {
    // ——— 22 · "'você nem me deu água pros pés,": lembrança da chegada — a bacia e o jarro VAZIOS ao lado da porta de Simão ———
    _cena = '22 agua';
    L = ambiente(AMB.tarde);
    camMove(t, 54.90, 56.80, [PORTA_X + 1.85, 1.45, PORTA_Z + 2.55], [PORTA_X + 1.87, 1.4, PORTA_Z + 2.4], [PORTA_X + 1.85, 0.1, PORTA_Z + 0.75], [PORTA_X + 1.86, 0.1, PORTA_Z + 0.75], 40);
    _obj = ['bacia vazia', BACIA]; _objMin = 0.10;
  } else if (t < 58.30) {
    // ——— 23 · "nem beijo de boas-vindas,": lembrança na porta — Simão de braços cruzados, sem abraço nem beijo; ele desvia o rosto; Jesus fica parado, triste ———
    _cena = '23 beijo'; _foco = ['simao', 'jesus']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([PORTA_X + 0.75, 1.45, PORTA_Z + 6.6], [PORTA_X + 0.75, 1.1, PORTA_Z + 0.6], 34);
    const vira = ease(t, 57.25, 57.6);
    pessoa('simao', PORTA_X + 0.33, PORTA_Z + 0.6, { e: 'calmo', blink: false, look: lerp(0.8, -0.9, vira), nega: -10 * vira, cruza: true }, L);
    pessoa('jesus', PORTA_X + 1.17, PORTA_Z + 0.75, { ...muda(t, 57.7, 'calmo', 'sad'), look: -0.8, ...SOLTO }, L);
  } else if (t < 59.40) {
    // ——— 24 · "nem óleo…": o frasco de óleo de Simão, fechado, intocado na prateleira ———
    _cena = '24 oleo';
    sala(1); PAREDE_D.visible = true; TETO.forEach(o => o.visible = false); NICHO_D.forEach(o => o.visible = false);
    camMove(t, 58.30, 59.40, [SX + 2.05, 1.72, -0.2], [SX + 2.2, 1.7, -0.4], [SX + 3.1, 1.6, -1.0], [SX + 3.1, 1.6, -1.0], 40);
    _obj = ['óleo fechado', OLEO]; _objMin = 0.10;
  } else if (t < 61.00) {
    // ——— 25 · "e essa pessoa aqui me recebeu com lágrimas, beijo": do alto (38°) — Jesus estende a palma (para cima) para ela, longe do rosto dela;
    //      em "lágrimas" (61,20) caem lágrimas sobre os pés; em "beijo" (62,00) ela se curva até os pés ———
    _cena = '25 recebeu'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 59.4, 61.0, DOIS_A, { ...DOIS_A, d: DOIS_A.d - 0.07 });
    fundoMesa(camF, 59.4, 61.0, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ e: fala(t, 59.48, 61.0, 'falaCalmo', 'calmo'), blink: false, look: 0.8, ...(t < 61.3 ? retaRamo(MESA_M, FALA_D, ease(t, 59.6, 60.0)) : retaRamo(FALA_D, MESA_M, ease(t, 61.3, 61.6))) });
    if (cabeInteiro(camF, 59.4, 61.0, V3(xS('simao'), 0, zS('simao')), 1.75)) pessoa('simao', xS('simao'), zS('simao'), { e: 'sad', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
    else _presentes.push(['simao', V3(xS('simao'), 0, zS('simao')), 1.6]);
    // [revisão v2] sem a nuca-disco nem as lágrimas no plano médio: ela, ajoelhada, olha para ele com o frasco nas mãos; o choro e o beijo vão para o insert baixo
    ajoelhada(MP, { e: 'sad', look: -0.9, ...SEGURA });
  } else if (t < 63.40) {
    // ——— 25b · "…lágrimas, beijo e perfume'": [revisão v2] o MESMO insert baixo e de lado: lágrimas retas nos pés (61,05–61,6),
    //      o rosto desce até o pé em "beijo" (62,0), e o frasco sobe do joelho e o fio cai reto nos pés (chega em 62,74) ———
    _cena = '25b aos pes (insert baixo)'; _foco = []; _alt = 0; _insert = ['jesus']; _prot = 'mulher';
    sala(1);
    insertPes(t, 2);
  } else if (t < 67.40) {
    // ——— 26 · "e mandou na lata que os muitos pecados dela estavam perdoados.": de perto e do alto — ela, de cabeça baixa; a sala escurece de leve;
    //      uma coluna de luz quente desce de fora do quadro ATRÁS dela, centrada, com a poça tocando os joelhos; antes de "perdoados" (66,40) o rosto passa,
    //      de olhos abertos, de triste para calmo e então para alegre (sem piscar na palavra) ———
    _cena = '26 perdoados'; _foco = ['mulher']; _alt = 0.40;
    L = ambiente(AMB.sala); salaLuz(1 - 0.3 * ease(t, 64.4, 65.4)); _lamp = 0.6; const dim = ease(t, 64.4, 65.4); hemi.intensity *= 1 - 0.25 * dim; key.intensity *= 1 - 0.25 * dim;
    const M = MP;
    camMove(t, 63.40, 67.40, [M.x + 2.0, 0.8 + 1.68, M.z - 0.05], [M.x + 1.85, 0.8 + 1.56, M.z - 0.05], [M.x, 0.8, M.z], [M.x, 0.8, M.z], 46);
    PAREDE_D.visible = false; NICHO_D.forEach(o => o.visible = false); CAB.visible = false; _altoP = true;
    _presentes.push(['jesus', V3(SX, JY, J()), 1.45]);
    luzPerdao(0.62 * ease(t, 65.4, 66.3));
    const ergue = ease(t, 65.9, 66.25);
    ajoelhada(M, { ...muda3(t, 65.7, 65.95, 'sad', 'calmo', 'alegre'), look: -0.5, aceno: 30 * (1 - ergue) * ease(t, 63.5, 63.9), cima: 0.3 * ergue });
  } else if (t < 69.40) {
    // ——— 27 · "a mesa inteira ficou em choque": a mesa toda, do alto — os convidados se entreolham e, em "choque" (69,04), ficam de boca aberta;
    //      a mulher, ajoelhada diante dos pés de Jesus, ainda com a luz atrás dela ———
    _cena = '27 choque'; _foco = [...TODOS, 'mulher'];
    sala(1);
    aberto(t, 67.40, 69.40, [SX + 0.3, 6.0, 1.9], [SX + 0.3, 5.9, 1.7]);
    jesus({ look: 0.5 });
    mesa(t, L, (k, i) => ({ e: t < 68.95 + i * 0.03 ? 'confuso' : 'choque', blink: false, look: t < 68.9 ? (i % 2 ? 0.7 : -0.7) * Math.sign(OLHA[k]) : OLHA[k] }));
    ajoelhada(MP, { e: 'alegre', look: -0.6, ...SEGURA });
    luzPerdao(1);
  } else if (t < 72.20) {
    // ——— 28 · "tipo 'quem é esse que perdoa pecado?',": de lado, dois convidados — um cochicha (a mão junto à PRÓPRIA boca); em "perdoa" (70,88) os dois olham para Jesus ———
    _cena = '28 quem e esse'; _foco = ['c3', 'c4']; _alt = 0.25;
    sala(1);
    lado(-1, t, 69.40, 72.20, (zS('c3') + zS('c4')) / 2, 1.5, 0.56 + 0.7 * 1.5, 5.5, 0, 0.15);
    _presentes.push(['mulher', MP, 1.3], ['jesus', V3(SX, JY, J()), 1.45]);
    const olha = t > 70.6;
    pessoa('c3', xS('c3'), zS('c3'), { e: 'confuso', blink: false, look: olha ? -0.9 : -0.8, sentado: true, ...MESA_M }, L);
    pessoa('c4', xS('c4'), zS('c4'), { e: 'confuso', blink: false, look: olha ? -0.9 : 0.8, sentado: true, ...(olha ? MESA_M : { ...ik(-1, 250, 640) }), cochicha: !olha }, L);
    if (!olha) _maos.c4[1] = poseCartao('c4', 404, 366);   // a mão do cochicho (desenhada fora do ik) entra na AUDIT da regra 31
  } else if (t < 75.40) {
    // ——— 29 · "e Jesus só olhou pra ela e falou pra ir em paz,": do alto — antes de "olhou" o rosto dela passa de triste a calmo e a alegre, de olhos abertos;
    //      Jesus sorri e fala com a palma para cima estendida para ela; em "paz" (74,68) ela se levanta (0,55 s); a luz continua atrás dela ———
    _cena = '29 vai em paz'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 72.2, 75.4, { ...DOIS_A, d: DOIS_A.d + 0.3 }, { ...DOIS_A, d: DOIS_A.d + 0.2 });
    fundoMesa(camF, 72.2, 75.4, k => ({ look: -0.4 }), ['c1', 'c2']);
    jesus({ e: t < 73.95 ? 'alegre' : fala(t, 73.95, 75.0, 'falaAlegre', 'alegre'), blink: false, look: 0.8, ...retaRamo(MESA_M, FALA_D29, ease(t, 72.6, 73.0)) });
    const lev = ease(t, 74.75, 75.3);
    ajoelhada(MP, { ...muda3(t, 72.45, 72.7, 'sad', 'calmo', 'alegre'), look: -0.8, cima: 0.25 * ease(t, 72.5, 72.8) * (1 - lev), ajoelhado: 1 - lev, ...SEGURA_ALTO });
    luzPerdao(1 - lev);
    if (cabeInteiro(camF, 72.2, 75.4, V3(xS('simao'), 0, zS('simao')), 1.75)) pessoa('simao', xS('simao'), zS('simao'), { e: 'sad', blink: false, look: 0.8, sentado: true, ...MESA_M }, L);
    else _presentes.push(['simao', V3(xS('simao'), 0, zS('simao')), 1.6]);
  } else if (t < 78.40) {
    // ——— 30 · (depois de "paz"): ela vai embora, de perfil, atravessando o quadro (câmera FIXA), com o frasco vazio junto ao peito ———
    _cena = '30 sai'; _foco = ['mulher']; _alt = 0.25;
    sala(1);
    const camF = tt => alto(tt, 75.4, 78.4, { d: 5.2, h: 2.6, z: -6.0, ay: 1.05, fov: 42 });
    fundoMesa(camF, 75.4, 78.4, k => ({ look: -0.4 }), ['simao', 'c1', 'c2']);
    const k = clamp((t - 75.6) / 1.3), anda = t > 75.6 && t < 76.9, P = V3(MP.x, 0, lerp(-5.62, -6.55, k));
    if (cabeInteiro(camF, 75.4, 78.4, V3(SX, JY, J()), 1.7)) jesus({ e: 'alegre', look: 0.85 }); else _presentes.push(['jesus', V3(SX, JY, J()), 1.45]);
    mulher(P, { e: 'alegre', look: 0.6, ...SEGURA_ALTO, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { mulher: proj(P.x, 0.9, P.z)[0] }; _camKey = 'fixa30';
  } else {
    // ——— 31 · "e eu fico pensando como um gesto sincero consegue calar uma sala inteira.": a mesa inteira, do alto, em silêncio; a câmera sobe devagar ———
    _cena = '31 sala inteira'; _foco = TODOS;
    sala(1);
    aberto(t, 78.40, DUR, [SX, 5.8, 1.6], [SX, 6.3, 2.3]);
    jesus({ look: 0.3 });
    mesa(t, L, (k, i) => ({ e: 'sad', blink: B(t, i + 60), look: OLHA[k] * 0.4 }));
    perfumeAr(t, 74.0, 0.7, peJ(0), 0.6, 6);
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  { const dx = SX - cam.position.x, dz = J() - cam.position.z, l = Math.hypot(dx, dz) || 1; BANCO.position.set(SX + dx / l * 0.25, JY, J() + dz / l * 0.25); BANCO.rotation.y = Math.atan2(-dx, -dz); }
  BANCO.visible = cards.jesus.m.visible || TESTE === 'bancoSolto';   // [revisão · itens 14/26] sem Jesus no quadro, o banco dele não fica solto (placa no ar)
  if (_lamp > 0) lampGlowAgora(_lamp);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node audit-teste.mjs historias/072-lucas7-pecadora <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  // — herdadas de 066 —
  if (T === 'cortado' && _cena.startsWith('06')) { c('mulher').position.x += 0.9; c('mulher').updateMatrixWorld(); }
  if (T === 'citado' && _cena.startsWith('19')) _foco = [];
  if (T === 'fala' && _cena.startsWith('20')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'aureola' && _cena.startsWith('26')) coluna('p', MP.x + 0.4, MP.z, 0, 0.9, 0.7);
  if (T === 'mesa15' && _cena.startsWith('13')) camAt([cam.position.x, 0.75, cam.position.z], [_alvo.x, 0.75, _alvo.z], cam.fov);
  if (T === 'ajoelhadoBaixo' && _cena.startsWith('08')) camAt([cam.position.x, 1.2, cam.position.z], [_alvo.x, 0.9, _alvo.z], cam.fov);
  if (T === 'cotoveloVira' && _cena.startsWith('21') && t >= 54.3) { const P = _pose.jesus.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'darNaoChega' && _cena.startsWith('12') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.5, 0));
  if (T === 'darSalta' && _cena.startsWith('12') && _dar && t > 27.05) PERF_PONTA.position.add(V3(0, 0.25, 0));
  if (T === 'carinhoProibido' && _cena.startsWith('11')) _pose.mulher.e = 'calmo';
  // — novas da 072 —
  if (T === 'frascoLonge' && _cena.startsWith('06')) FRASCO.position.x += 0.25;
  if (T === 'frascoSolto' && _cena.startsWith('07')) _frasco = null;
  if (T === 'balaoFora' && _cena.startsWith('14')) BALAO.position.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), -3);
  if (T === 'balaoRosto' && _cena.startsWith('14')) BALAO.position.copy(rostoCartao('simao')).add(V3(0.2, 0, 0));
  if (T === 'colunaBorda' && _cena.startsWith('26')) coluna('p', MP.x - 0.3, MP.z - 0.85, 0, 0.9, 0.5);
  if (T === 'mulherFalta' && _cena.startsWith('15')) { c('mulher').visible = false; FRASCO.visible = false; _presentes.push(['mulher', MP, 1.3]); }
  if (T === 'fatia' && _cena.startsWith('13')) { pessoa('c1', SX + 2.0, -4.0, { e: 'calmo', sentado: true, ...MESA_M }, '#ffffff'); }
  if (T === 'pesLonge' && _cena.startsWith('11')) { pessoa('mulher', MP.x, MP.z - 0.9, { e: 'sad', ajoelhado: 1, look: -1, ...SEGURA }, '#ffffff'); _aosPes = { perto: true, pes: true }; }
  if (T === 'pesPequenos' && _cena.startsWith('10')) camAt([cam.position.x + 3, cam.position.y + 1.2, cam.position.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
  if (T === 'rostoColado' && _cena.startsWith('21')) { pessoa('mulher', SX + 0.25, J() - 0.2, { e: 'sad', ...SEGURA }, '#ffffff'); }
  if (T === 'simaoRaiva' && _cena.startsWith('13')) _pose.simao.e = 'firme';
  if (T === 'partidaCurta' && _cena.startsWith('30')) _partida = { mulher: 0.1 };
  if (T === 'fioRosto' && _cena.startsWith('12') && t > 27.0) { const F = rostoCartao('mulher'); PERF[0].visible = true; PERF[0].position.copy(aCam(F, 0.1)); }
  if (T === 'frascoBoca' && _cena.startsWith('12') && _derrama) FRASCO.position.copy(aCam(rostoCartao('mulher'), 0.15));
  if (T === 'olhosV' && _cena.startsWith('26')) Object.assign(_pose.mulher, { blink: true, e: 'sad' });
  if (T === 'piscaPalavra' && _cena.startsWith('26') && Math.abs(t - 66.4) < 0.1) _pose.mulher.blink = true;
  if (T === 'rostoMeio' && _cena.startsWith('08')) { const r0 = V3(1, 0, 0).applyQuaternion(cam.quaternion); camAt(cam.position.clone().addScaledVector(r0, 0.42).toArray(), _alvo.clone().addScaledVector(r0, 0.42).toArray(), cam.fov); }
  if (T === 'maoPerto' && _cena.startsWith('25')) { const F = rostoCartao('mulher'); _maos.jesus[1] = F.clone().add(V3(0, 0.05, 0)); }
  if (T === 'rostoCoberto' && _cena.startsWith('08')) { const F = rostoCartao('mulher'); TESTE_CX.visible = true; TESTE_CX.position.copy(aCam(F, 0.4)); }
  if (T === 'frascoFlutua' && _cena.startsWith('09')) FRASCO.position.y += 0.2;
}
const TESTE_CX = add(scene, new THREE.Mesh(box(0.3, 0.3, 0.3), toon('#7a4a2a')), 0, -9, 0, 0.01); TESTE_CX.visible = false;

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
