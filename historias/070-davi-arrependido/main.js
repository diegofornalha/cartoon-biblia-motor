// 070 · 2 Samuel 12 — "Davi e o arrependimento" (narração 067_samuel-12-davi-arrependido.mp3, 50,88 s) — estilo Cartoon 3D.
// Sem texto, letras ou números. Sem violência, sem morte mostrada: Urias só como SILHUETA escura de soldado, de longe, andando no pôr do sol; a "espada" é um objeto cravado
// diante da porta do palácio. Bate-Seba não aparece: "tomou a esposa dele" se conta pela PARÁBOLA de Natã (a ovelhinha única do pobre, tomada por quem tinha um rebanho).
// "Tu és esse homem": Natã estende a PALMA aberta, à altura do peito, cotovelo baixo (regra 3), nunca o dedo. Arrependimento: Davi abaixa a cabeça e se ajoelha
// SÓ com câmera alta em 3/4 (regra 1), boca de tristeza (falaN). Perdão: uma coluna de luz quente que desce de FORA do quadro, atrás e ao lado de Davi (Deus só como luz).
// Lugares: sala do trono (x = 0), montes da lembrança (x = 200), pasto da parábola (x = 400), campo do pôr do sol (x = 600), palácio por fora (x = −200).
// AUDIT = a auditoria() de 066-corintios11 (com o salto do "dar" > 5%/quadro e o cotovelo que troca de lado) + regras novas da 070 (ver testeQuebra).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 51.68;   // áudio (50,88) + respiro de 0,8 s do render.sh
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


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);

// ═════════ A SALA DO TRONO (x = 0): piso de pedra, parede do fundo com cortinas roxas, colunas, o trono sobre um estrado (à esquerda de Davi: a luz do perdão não cai sobre ele),
//           lamparinas de pé, tapete vermelho e, à direita, o VASO de barro num pedestal (ele se parte em "quebrado") ═════════
const TX = 0, DV = [TX + 0.6, -1.6], NT = [TX - 0.6, -1.4];   // onde Davi e Natã ficam de pé
const PED = [TX + 0.6, -2.3], PED_H = 0.45;   // [070 revisão 3] baixo e logo ATRÁS de Davi, no eixo das câmeras de frente: o corpo dele esconde o vaso (sem fatia na borda); no fim as metades ficam no chão ao lado dele
const PEDESTAL = [];                    // o pedestal do vaso
const LAMPS = [];
let PAREDE_T = null;
{
  const piso = textura('#cdb894', g => { g.strokeStyle = 'rgba(110,80,50,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '140,110,70'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 18, 4 + rnd(i + 1) * 10); } }, 6);
  add(scene, new THREE.Mesh(box(12, 0.06, 18), toon('#ffffff', { map: piso })), TX, 0, 0, 0);
  const parede = textura('#e0c89c', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
  PAREDE_T = add(scene, new THREE.Mesh(box(10, 6.2, 0.3), toon('#ffffff', { map: parede })), TX, 3.1, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 6.2, 16), toon('#ffffff', { map: parede })), TX + s * 4.6, 3.1, 3.2, 0.04);
  add(scene, new THREE.Mesh(box(9.6, 0.2, 16.5), toon('#6a4a30')), TX, 6.2, 3.0, 0);   // teto
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(box(9.0, 0.18, 0.24), toon('#5a3a22')), TX, 6.02, -4 + i * 2, 0.02);
  // cortinas roxas e a faixa dourada
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.9, 5.2, 0.12), toon('#6a2a6a')), TX + s * 3.05, 2.75, -4.38, 0.03); add(scene, new THREE.Mesh(box(0.94, 0.18, 0.14), toon('#e0b040')), TX + s * 3.05, 5.3, -4.36, 0.02); }
  add(scene, new THREE.Mesh(box(9.6, 0.28, 0.1), toon('#c89a3a')), TX, 5.7, -4.42, 0.02);
  // colunas de pedra clara
  for (const s of [-1, 1]) for (const z of [-3.9, -0.4]) { add(scene, new THREE.Mesh(cil(0.24, 0.28, 5.8, 16), toon('#efe4cc')), TX + s * 3.7, 2.9, z, 0.03); add(scene, new THREE.Mesh(box(0.7, 0.2, 0.7), toon('#e2d4b4')), TX + s * 3.7, 5.85, z, 0.02); add(scene, new THREE.Mesh(box(0.7, 0.16, 0.7), toon('#e2d4b4')), TX + s * 3.7, 0.11, z, 0.02); }
  // o estrado e o trono (atrás de Davi, a 1 m dele)
  add(scene, new THREE.Mesh(box(2.4, 0.16, 1.5), toon('#b8925a')), TX + 0.9, 0.08, -3.45, 0.03);
  add(scene, new THREE.Mesh(box(2.0, 0.1, 1.3), toon('#9a3030')), TX + 0.9, 0.205, -3.45, 0);
  add(scene, new THREE.Mesh(box(1.1, 0.55, 0.8), toon('#c89a3a')), TX + 0.9, 0.53, -3.55, 0.03);
  add(scene, new THREE.Mesh(box(0.95, 0.12, 0.7), toon('#a83a3a')), TX + 0.9, 0.86, -3.5, 0.02);
  add(scene, new THREE.Mesh(box(1.1, 1.7, 0.16), toon('#c89a3a')), TX + 0.9, 1.4, -3.93, 0.03);
  add(scene, new THREE.Mesh(box(0.8, 1.2, 0.04), toon('#a83a3a')), TX + 0.9, 1.45, -3.84, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(esfera(0.1, 12, 8), toon('#e8b830')), TX + 0.9 + s * 0.55, 2.3, -3.93, 0.015);
  // tapete vermelho (2 cm acima do piso, sem z-fighting) até o estrado
  add(scene, new THREE.Mesh(box(1.6, 0.02, 9), toon('#a83a3a')), TX + 0.1, 0.045, 1.6, 0);
  add(scene, new THREE.Mesh(box(1.3, 0.025, 9), toon('#c8a040')), TX + 0.1, 0.05, 1.6, 0).scale.set(1, 1, 1);
  add(scene, new THREE.Mesh(box(1.1, 0.03, 9.02), toon('#a83a3a')), TX + 0.1, 0.055, 1.6, 0);
  // lamparinas de pé
  for (const [x, z] of [[TX - 3.6, -4.15], [TX + 3.4, 0.8], [TX - 3.0, 0.6]]) { add(scene, new THREE.Mesh(cil(0.05, 0.07, 1.5, 10), toon('#8a6a3a')), x, 0.75, z, 0.015); add(scene, new THREE.Mesh(cil(0.22, 0.1, 0.16, 14), toon('#c89a3a')), x, 1.56, z, 0.015);
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 8), new THREE.MeshBasicMaterial({ color: '#ffb030' })), x, 1.74, z, 0);
    const l = new THREE.PointLight('#ffb860', 0, 8, 1.2); l.position.set(x, 1.9, z); scene.add(l); LAMPS.push(l); }
  // o pedestal do vaso
  PEDESTAL.push(add(scene, new THREE.Mesh(cil(0.2, 0.26, PED_H - 0.06, 16), toon('#e6d8b8')), PED[0], (PED_H - 0.06) / 2, PED[1], 0.025));
  PEDESTAL.push(add(scene, new THREE.Mesh(box(0.56, 0.06, 0.56), toon('#d8c8a4')), PED[0], PED_H - 0.03, PED[1], 0.02));
}
// [070 revisão] a ESPADA pendurada na parede do fundo da sala do trono, na diagonal: lâmina cinza-azulada com um fio de brilho na aresta, guarda e punho dourados;
//   a SOMBRA dela na parede (escura, alongada) se estende no plano 16. Nada cravado no chão.
const ESPADA = new THREE.Group(); scene.add(ESPADA);
add(ESPADA, new THREE.Mesh(box(0.2, 1.4, 0.04), toon('#8ea4c8')), 0, -0.62, 0, 0.012);
add(ESPADA, new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 4), toon('#8ea4c8')), 0, -1.43, 0, 0.012).rotation.set(Math.PI, Math.PI / 4, 0);
add(ESPADA, new THREE.Mesh(box(0.035, 1.38, 0.05), new THREE.MeshBasicMaterial({ color: '#eaf4ff' })), 0.045, -0.62, 0.002, 0);   // o fio de brilho
add(ESPADA, new THREE.Mesh(box(0.6, 0.09, 0.08), toon('#c89a3a')), 0, 0.1, 0, 0.012);
add(ESPADA, new THREE.Mesh(cil(0.04, 0.04, 0.34, 10), toon('#5a3420')), 0, 0.3, 0, 0.012);
add(ESPADA, new THREE.Mesh(esfera(0.07, 12, 8), toon('#e0b040')), 0, 0.5, 0, 0.012);
ESPADA.position.set(TX - 4.4, 2.75, -2.2); ESPADA.rotation.set(0, Math.PI / 2, 0.5, 'YXZ');   // na parede da ESQUERDA (fora dos closes de Davi e Natã)
const SOMBRA_E = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.8), new THREE.MeshBasicMaterial({ color: '#1a1020', transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
SOMBRA_E.geometry.translate(0, -0.9, 0); scene.add(SOMBRA_E); SOMBRA_E.position.set(TX - 4.444, 2.68, -2.1); SOMBRA_E.rotation.set(0, Math.PI / 2, 0.5, 'YXZ');
const FLAMAS_T = [[TX - 3.6, 1.78, -4.15], [TX + 3.4, 1.78, 0.8], [TX - 3.0, 1.78, 0.6]];
// o VASO: duas metades (LatheGeometry, metade direita φ 0..π e esquerda φ π..2π), com faixas escuras pintadas; a rachadura em zigue-zague aparece antes de partir
const VASO_PERFIL = [[0.0, 0.0], [0.11, 0.0], [0.16, 0.06], [0.2, 0.2], [0.19, 0.36], [0.12, 0.47], [0.085, 0.53], [0.085, 0.58], [0.12, 0.62]].map(([r, y]) => new THREE.Vector2(r, y));
const vasoTx = (() => { const c = canvas(64, 256), g = c.getContext('2d'); g.fillStyle = '#c4683a'; g.fillRect(0, 0, 64, 256); g.fillStyle = '#5a2a18'; for (const v of [70, 92, 170]) g.fillRect(0, v, 64, 9); g.fillStyle = '#e8a060'; g.fillRect(0, 120, 64, 22); return tex(c); })();
const vasoMat = new THREE.MeshToonMaterial({ color: '#ffffff', map: vasoTx, gradientMap: grad3, side: THREE.DoubleSide });
const VASO = [0, Math.PI].map(ph => { const g = new THREE.Group(); scene.add(g); const m = new THREE.Mesh(new THREE.LatheGeometry(VASO_PERFIL, 20, ph, Math.PI), vasoMat); g.add(m);
  const o = new THREE.Mesh(new THREE.LatheGeometry(VASO_PERFIL.map(v => new THREE.Vector2(v.x + 0.012, v.y)), 20, ph, Math.PI), new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide })); o.position.y = -0.005; g.add(o);
  // a face do corte (miolo de barro mais claro), virada para dentro
  return g; });
const RACHA = new THREE.Group(); scene.add(RACHA);
{ const pts = [[0, 0.6], [0.03, 0.5], [-0.03, 0.42], [0.03, 0.32], [-0.025, 0.22], [0.02, 0.12], [0, 0.03]];
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(box(0.018, L, 0.01), new THREE.MeshBasicMaterial({ color: '#1e1014' })); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = Math.atan2(x0 - x1, y1 - y0); RACHA.add(m); } }
const VASO_P0 = V3(PED[0], PED_H, PED[1]);
// k: 0 = inteiro; racha 0..1 = a rachadura cresce de cima para baixo; parte 0..1 = as metades se afastam e caem do pedestal
function vaso(racha, parte) {
  const sep = ease(parte, 0, 0.45), cai = clamp((parte - 0.35) / 0.65), q = cai * cai;
  VASO.forEach((g, i) => { const s = i === 0 ? 1 : -1;   // [070 revisão 3] as metades caem para os DOIS lados do pedestal e ficam no chão
    const k = ease(parte, 0.3, 0.85), x = PED[0] + s * (0.05 * sep + 0.2 * k), y = PED_H * (1 - q), z = PED[1] + 0.04 * sep - 0.05 * k;   // [070 revisão 4] caem para a FRENTE, sobre o tapete, à vista no plano 17
    g.position.set(x, y, z); g.rotation.set(1.4 * ease(parte, 0.35, 1), (i === 0 ? -0.9 : 0.6) * k, -s * 0.35 * sep, 'YXZ'); g.visible = true; });   // tombam para TRÁS: o comprimento fica na profundidade, escondido atrás de Davi nos planos de frente
  RACHA.visible = racha > 0.02 && parte < 0.12; RACHA.position.set(PED[0], PED_H, PED[1] + 0.205); RACHA.children.forEach((m, i) => m.visible = i / RACHA.children.length < racha);
}

// ═════════ OS MONTES (x = 200): capim dourado, colinas ao longe, oliveiras e ovelhas (a lembrança: a unção e a fuga de Saul) ═════════
const MX = 200;
// ═════════ O PASTO DA PARÁBOLA (x = 400): o pobre com a ovelhinha, o rebanho de Davi atrás, a casinha do pobre ═════════
const PX = 400;
// ═════════ O CAMPO NO PÔR DO SOL (x = 600): a silhueta de Urias indo para a frente de batalha, as tendas do exército ao longe ═════════
const UX = 600;
for (const [cx, cor] of [[MX, '#b8b860'], [PX, '#aab45a'], [UX, '#b8905a']]) {
  add(scene, new THREE.Mesh(box(90, 0.06, 90), toon('#ffffff', { map: capim(cor, 14) })), cx, 0, -20, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(esfera(9 + rnd(i * 3 + cx) * 6, 20, 12), toon(cx === UX ? ['#8a6a4a', '#7a5a42', '#9a7a52'][i % 3] : ['#8aa84a', '#7a9a44', '#9ab45a'][i % 3])), cx - 36 + i * 12, -4, -34 - rnd(i + cx) * 8, 0.04).scale.set(1.4, 0.55, 1);
}
// montes: oliveiras e pedras
oliveira(MX - 3.2, -4.5, 1.1); oliveira(MX + 5.5, -5.5, 1.2); oliveira(MX + 9.0, -3.5, 1.0); rocha(MX + 1.2, -3.2, 0.5, 1); rocha(MX - 1.5, -2.6, 0.35, 2); rocha(MX + 6.0, -2.0, 0.45, 3);
arbusto(MX - 4.2, -1.8, 1.2); arbusto(MX + 7.4, -1.5, 1.0);
// pasto: a casinha do pobre (pequena, de barro) e a cerca do rebanho de Davi
casa(PX - 3.0, -4.2, 2.2, 2.0, 1.8, '#d8b888'); add(scene, new THREE.Mesh(box(0.7, 1.2, 0.05), toon('#6a4a2a')), PX - 3.0, 0.6, -3.28, 0.02);
for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(0.08, 0.7, 0.08), toon('#8a6a44')), PX + 2.0 + i * 0.6, 0.35, -8.4, 0.015);
for (const y of [0.3, 0.6]) add(scene, new THREE.Mesh(box(5.0, 0.06, 0.05), toon('#8a6a44')), PX + 4.4, y, -8.4, 0.012);
oliveira(PX - 5.5, -6, 1.1); oliveira(PX + 7.5, -7, 1.2); arbusto(PX - 1.6, -3.0, 0.9);
// campo do pôr do sol: tendas do exército ao longe (cones), estandartes escuros, o sol baixo atrás das colinas
for (let i = 0; i < 9; i++) { const x = UX + 2 + i * 1.7 + rnd(i) * 0.6, z = -16 - rnd(i * 3) * 4; add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.4, 4), toon(['#d8c8a0', '#c8b890'][i % 2])), x, 0.7, z, 0.03).rotation.y = 0.78; }
for (let i = 0; i < 3; i++) { const x = UX + 4 + i * 4.2, z = -15; add(scene, new THREE.Mesh(cil(0.03, 0.03, 2.6, 6), toon('#4a3a2a')), x, 1.3, z, 0.01); add(scene, new THREE.Mesh(box(0.6, 0.4, 0.02), toon('#7a2a2a')), x + 0.3, 2.35, z, 0.01); }
rocha(UX - 3.5, -3.0, 0.5, 4); rocha(UX + 3.2, -4.0, 0.4, 5); arbusto(UX - 2.2, -2.4, 0.9);
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(5.5, 32), new THREE.MeshBasicMaterial({ color: '#ffd890', fog: false })), UX - 14, 6, -140, 0);

// ═════════ O PALÁCIO POR FORA (x = -200): praça de lajes, a fachada com colunas e porta, três degraus (deslocados: sem z-fighting)  ═════════
const EX = -200;
{
  const laje = textura('#e0cca4', g => { g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } }, 10);
  add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: laje })), EX, 0, -10, 0);
  add(scene, new THREE.Mesh(box(16, 7.5, 3), toon('#ffffff', { map: barro })), EX, 3.75, -8.5, 0.05);
  add(scene, new THREE.Mesh(box(16.6, 0.5, 3.6), toon('#c89a3a')), EX, 7.75, -8.5, 0.04);
  add(scene, new THREE.Mesh(box(10, 1.6, 2), toon('#efe4cc')), EX, 8.8, -8.8, 0.04);
  add(scene, new THREE.Mesh(box(10.4, 0.25, 2.3), toon('#c89a3a')), EX, 9.7, -8.8, 0.03);
  for (let i = -3; i <= 3; i++) { if (i === 0) continue; add(scene, new THREE.Mesh(cil(0.3, 0.34, 6.2, 16), toon('#f4ead4')), EX + i * 2.0, 3.55, -6.6, 0.04); add(scene, new THREE.Mesh(box(0.8, 0.25, 0.8), toon('#e2d4b4')), EX + i * 2.0, 6.75, -6.6, 0.03); }
  add(scene, new THREE.Mesh(box(13, 0.4, 1.0), toon('#efe4cc')), EX, 6.95, -6.6, 0.03);
  // a porta grande (escura) e as janelas
  add(scene, new THREE.Mesh(box(2.0, 3.4, 0.1), toon('#5a3420')), EX, 1.9, -6.98, 0.03);
  add(scene, new THREE.Mesh(box(2.3, 0.25, 0.14), toon('#c89a3a')), EX, 3.7, -6.96, 0.02);
  for (const s of [-1, 1]) for (const x of [3.0, 5.0]) add(scene, new THREE.Mesh(box(0.8, 1.2, 0.06), toon('#4a3020')), EX + s * x, 4.6, -6.98, 0.02);
  // três degraus: cada um 3 cm mais alto e mais fundo que o de cima (faces de cima em planos diferentes)
  for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(box(9 - i * 0.6, 0.18, 1.2 - i * 0.35), toon(['#e6d8b8', '#ddd0ae', '#d4c6a4'][i])), EX, 0.09 + i * 0.18, -5.6 - i * 0.18, 0.02);
  // estandartes roxos
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.9, 2.4, 0.05), toon('#6a2a6a')), EX + s * 3.0, 4.6, -6.92, 0.02);
  casa(EX - 13, -9, 5, 5.0, 4, '#e6cfa6'); casa(EX + 13, -9, 5, 5.5, 4, '#e2c69a'); palmeira(EX - 9.5, -6.5, 5.8); palmeira(EX + 9.5, -6.2, 6.2);
}

// ——— as ovelhas (de 043-bom-pastor): lã em nuvem, cara escura, orelhas de lado ———
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036', manchas = null) {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara), M = manchas ? toon(manchas) : null;
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r], i) => add(corpo, new THREE.Mesh(nuvem(r), M && (i === 2 || i === 5) ? M : L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  return { G, H: Hd, pernas, corpo, rabo, sombra };
}
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1, y = 0, pernas = 0 } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = y < 0.05;
  const pul = walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.03;
  a.pernas.forEach((p, i) => { p.rotation.z = walk === null ? pernas * Math.sin(t * 9 + i * 1.7) * 0.25 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5; });
  a.corpo.position.y = pul;
  a.H.position.set(0.36, 0.74 + pul - 0.18 * cab, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + Math.sin(t * 1.3 + x * 3) * 0.05);
  a.rabo.position.y = 0.62 + Math.sin(t * 7 + x) * 0.015;
}
// a OVELHINHA do pobre (pequena, branquinha) e os rebanhos (o grande de Davi, no pasto; algumas nos montes da lembrança)
const OVELHINHA = ovelha('#fffcf4', '#4a3a40');
const REBANHO = ['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#d8b888', '#f6f0e2', '#b8885a', '#fffaf2'].map(c => ovelha(c));
const REB_POS = [[PX + 2.6, -6.6], [PX + 3.5, -7.2], [PX + 4.4, -6.5], [PX + 5.3, -7.3], [PX + 3.0, -7.6], [PX + 4.0, -7.7], [PX + 5.9, -6.7], [PX + 6.6, -7.5], [PX + 2.2, -7.4]];
const _REB_ANTIGO = [[0.5], [PX + 1.2, -4.4]];
const MONTE_OV = [ovelha('#fbf8f0'), ovelha('#f2ead8'), ovelha('#d8b888')];
const MONTE_POS = [[MX + 4.6, -2.4], [MX + 5.4, -3.2], [MX + 2.4, -3.6]];
const MARK = new THREE.Object3D(); scene.add(MARK);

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
// ——— personagens: Davi rei (manto roxo, coroa, barba ruiva), Natã (profeta, manto azul-acinzentado, cabelo grisalho longo),
//     na lembrança: Davi moço (cores de 064-rute), Samuel (velho, branco) e Saul (rei, manto vermelho-escuro, lança em pé);
//     na parábola: o pobre (manto de saco); Urias (só silhueta escura de soldado, de longe); servos do palácio ———
const ELENCO = {
  davi: { pele: '#e8c098', manto: '#6a3a8a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#a8482a', estilo: 'curto', barba: '#a8482a', coroa: '#e8b830' },
  nata: { pele: '#d0a07a', manto: '#4a6a7a', barra: '#c8b890', faixa: '#2a3a42', cabelo: '#9a9690', estilo: 'longo', barba: '#b0aca4' },
  daviJ: { pele: '#e8c098', manto: '#c89a50', faixa: '#7a4a2a', cabelo: '#b8482a', estilo: 'curto' },
  samuel: { pele: '#d9a87e', manto: '#efe6d2', barra: '#8a6a3a', faixa: '#8a6a3a', cabelo: '#ece8e0', estilo: 'careca', barba: '#ece8e0', rugas: true },
  saul: { pele: '#d9a87e', manto: '#8a2a2a', barra: '#e8b830', faixa: '#3a1a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#d8a030' },
  pobre: { pele: '#c99a72', manto: '#a8987a', faixa: '#6a5a40', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  urias: { pele: '#b98a62', manto: '#7a3a2a', faixa: '#3a2a1a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', capacete: '#b88a3a' },
  servo1: { pele: '#c99a72', manto: '#5a7aa8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  servo2: { pele: '#d9a87e', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  servo3: { pele: '#b98a62', manto: '#5a8a7a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto' },
  servo4: { pele: '#e2b48c', manto: '#d0883a', faixa: '#6a4a22', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
};
const HD = { davi: 2.4, nata: 2.2, daviJ: 1.8, samuel: 1.8, saul: 1.6, pobre: 1.8, urias: 1.4, servo1: 1.0, servo2: 1.0, servo3: 1.0, servo4: 1.0 };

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
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo });   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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

// ——— ambientes ———
const AMB = {
  sala: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaFria: { top: '#1a2050', hor: '#3a4878', hs: '#c4d0f2', hg: '#3a3a5a', hi: 1.75, kc: '#a8b8f0', ki: 1.0, luz: '#eaeef8', fog: '#2a2a40', nuv: '#5a6488' },
  memoria: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#9a8458', hi: 2.1, kc: '#ffe0a8', ki: 1.8, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  pasto: { top: '#4a8ee0', hor: '#d4ecf8', hs: '#fff6e6', hg: '#8a7a58', hi: 2.1, kc: '#fff0d8', ki: 1.8, luz: '#fff8ee', fog: '#f0e4c8', nuv: '#ffffff' },
  dia: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusculo: { top: '#3a3a80', hor: '#f09050', hs: '#ffc8a0', hg: '#5a4050', hi: 1.6, kc: '#ff9a60', ki: 1.3, luz: '#ffe0d0', fog: '#c08070', nuv: '#f0a080' },
  porDoSol: { top: '#4a3a7a', hor: '#ff9848', hs: '#ffb880', hg: '#5a3a40', hi: 1.5, kc: '#ff8a48', ki: 1.2, luz: '#ffe0d0', fog: '#d08058', nuv: '#ffa070' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '';
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(','); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// câmera a partir do alvo: yaw em graus (0 = de frente, + = da direita), distância horizontal d, altura da câmera acima do alvo dy
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
// ——— mãos e objetos (de 066) ———
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
// [070] a mão anda em linha reta de A até B com o RAMO do cotovelo FIXO (o do gesto: a pose com a mão mais alta), do primeiro ao último quadro: o cotovelo nunca troca de lado (regra 48)
const ramoGesto = (A, B, sd) => { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(B), sd).mao; return ramoDe(_angPad(a[1] < b[1] ? A : B), sd); };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoGesto(A, B, sd))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const SOLTO_O = SOLTO_P;   // as mãos caídas, já resolvidas pelo ikOut (o mesmo ramo dos gestos: o cotovelo nunca troca de lado)
// poses de pé
const TU_N = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };   // [070 revisão · regra 3] "tu és esse homem": o braço estendido para Davi, à altura do peito, palma para CIMA, a ponta dos dedos para ele
const PALMA_N = { ...SOLTO_O, ...ikFora(1, 482, 548), palmas: 'd' };        // [regra 3 · "tu és esse homem"] a palma aberta para Davi, à altura do peito, cotovelo baixo; nunca o dedo
const ABRE_N = { ...ikFora(-1, 232, 508), ...ikFora(1, 368, 508), concha: true };   // [070 revisão 3] as duas mãos abertas À FRENTE do peito, palmas para cima   // "lembra tudo": as duas mãos abertas à frente do peito
const CONCHA_N = { ...SOLTO_O, ...ikFora(1, 470, 575), concha: 'd' };       // "foi perdoado": a mão em concha, palma para cima, estendida para Davi
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };       // mãos postas (de 040-samuel)
const ABRE_D = { ...ikFora(-1, 100, 525), ...ikFora(1, 500, 525), palmas: true };  // "tudo": Davi abre os braços
const EXPLICA_D = { ...SOLTO_O, ...ikFora(1, 430, 610), palmas: 'd' };      // "nem tenta se justificar": a mão começa a subir e desiste
const LANCA_S = { armL: 0.3, bendL: -0.3, ...ikFora(1, 485, 600) };   // a mão fora do corpo: a lança em pé fica à vista, ao lado da cabeça          // Saul com a lança em pé na mão direita
const corre = (t, f = 9) => { const s = Math.sin(t * f); return { armL: 0.25 + 0.8 * s, bendL: -1.1, armR: 0.25 - 0.8 * s, bendR: -1.1, walk: t * f, bob: -Math.abs(Math.sin(t * f)) * 0.02, lean: 10 }; };
// o centro do peito de k, puxado para a frente do cartão (onde a ovelhinha fica no colo)
const peitoW = (k, v = 530, d = 0.26) => frente(poseCartao(k, 300, v), d);
const OVE_S = 0.6, OVE_C = 0.6 * OVE_S;   // escala da ovelhinha e a altura do centro do corpo acima dos pés
function ovelhinhaEm(C, t, ry = -0.75, s = OVE_S) { bicho(OVELHINHA, C.x, C.z, ry, t, { s, y: C.y - 0.6 * s, pernas: 0.6 }); }
// as duas mãos de k nos lados da ovelhinha (centro C, no mundo): o alvo é onde o lado da ovelha APARECE no plano do cartão
const S_OUT = { '-1': ramoDe({ ...SOLTO_P, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO_P, ...ikFora(1, 350, 540) }, 1) };
function maosEm(k, C, w = 0.15) { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikRamo(-1, a[0], a[1] + 20, S_OUT['-1']), ...ikRamo(1, b[0], b[1] + 20, S_OUT['1']) }; }
const maosDe = P => [bracoPos(_angPad(P), -1).mao, bracoPos(_angPad(P), 1).mao];
const mixMaos = (A, B, k) => { const [a0, a1] = maosDe(A), [b0, b1] = maosDe(B); return { ...ikRamo(-1, lerp(a0[0], b0[0], k), lerp(a0[1], b0[1], k), S_OUT['-1']), ...ikRamo(1, lerp(a1[0], b1[0], k), lerp(a1[1], b1[1], k), S_OUT['1']) }; };
// [070 revisão 3] juntar as mãos no peito a partir do braço solto: o cotovelo fica junto do corpo e só o antebraço sobe (interpola o ângulo do cotovelo; o ombro quase não gira),
//   em vez de levar a mão em reta pela cintura (que abria o cotovelo e lia "mão na cintura"). O dobrar fica sempre do mesmo lado (bend negativo do começo ao fim): regra 48.
const flexiona = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B), k1 = clamp(k / 0.7), k2 = clamp((k - 0.7) / 0.3);   // 1º só o antebraço sobe (cotovelo parado junto do corpo), depois o ombro acomoda
  return { armL: lerp(a.armL, b.armL, k2), bendL: lerp(a.bendL, b.bendL, k1), armR: lerp(a.armR, b.armR, k2), bendR: lerp(a.bendR, b.bendR, k1) }; };

// ——— AUDIT: a auditoria() de 064-rute copiada INTEIRA (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…).
//     [066] + a mesa de Corinto no tampoNaFrente e no OBST, objeto-chave DESENHADO no cartão (_obj com função), FOME sem sorriso, RECEBER com a mão em concha, VINHO escuro. ———
const CITA = [
  [1.04, 2.48, ['nata', 'davi']],     // "o Natã chega no Davi"
  [4.40, 5.76, ['nata', 'davi']],     // "tu é esse homem"
  [9.28, 10.96, ['nata', 'davi']],    // "ele lembra tudo que Davi já tinha recebido"
  [12.84, 14.40, ['saul', 'daviJ']],  // "foi livrado do Saul"
  [20.80, 22.88, ['nata', 'davi']],   // "Natã fala sem rodeio que Davi armou"
  [22.88, 24.92, ['urias']],          // "pra Urias morrer na espada"
  [36.52, 42.04, ['davi']],           // "Davi nem tenta se justificar… pequei contra o Senhor"
  [42.04, 43.60, ['nata']],           // "e Natã responde que o pecado foi"
  [43.60, 46.08, ['davi']],           // "perdoado e Davi não ia morrer" (o plano 20b segue até o fim)
]
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const OBST = [];   // nenhum cartão perto de caixa sólida nesta história (o bloco fica)
const MH = 0.56; let _aberto = false;   // (ninguém senta nesta história)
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
function tampoNaFrente() { return false; }   // não há mesa nesta história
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
    const angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // [070 revisão · regra 1] ANGULO da câmera, não a diferença de altura
    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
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
  // ——— [070] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [070 · regra 3] "tu és esse homem" sem ameaça: depois de 'desde', quem aponta tem a PALMA aberta (nunca o dedo), o cotovelo ABAIXO do ombro (v ≥ 470),
  //   a mão à altura do peito (v 480–640) e do lado de quem é apontado, na tela
  if (_aponta && _t >= _aponta.desde && cards[_aponta.k].m.visible && _pose[_aponta.k]) { const { k, alvo, side } = _aponta, po = _pose[k], b = bracoPos(po.arms, side);
    if (po.dedo) res.caixas.push(`AMEAÇA: ${k} aponta com o DEDO em riste (use a palma aberta)`);
    if (!po.palmas && !po.concha) res.caixas.push(`AMEAÇA: ${k} aponta sem a palma aberta`);
    if (b.cot[1] < 470) res.caixas.push(`AMEAÇA: cotovelo de ${k} na altura do ombro ou acima (v ${b.cot[1].toFixed(0)} < 470)`);
    if (b.mao[1] < 480 || b.mao[1] > 640) res.caixas.push(`AMEAÇA: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const Hm = poseCartao(k, b.mao[0], b.mao[1]), F = rostoCartao(k), A = rostoCartao(alvo), ph = proj(Hm.x, Hm.y, Hm.z)[0], pf = proj(F.x, F.y, F.z)[0], pa = proj(A.x, A.y, A.z)[0];
    if (Math.sign(ph - pf) !== Math.sign(pa - pf)) res.caixas.push(`${k} aponta para o lado oposto de ${alvo}`); }
  // [068 → 070 · regra 41] coluna de luz divina (peças alongadas do pool 'p', as que estão dentro do quadro na vertical) a ≥ 15% da largura da borda: |x| ≤ 0,70 em NDC
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05 || m.scale.y < 2.5 * m.scale.x) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70) { res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${q[0].toFixed(2)})`); break; } }
  // [070 revisão 2] a COLUNA 3D (cilindro) da luz do perdão: o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  if (LUZ_CIL.visible && _luzCil > 0.05) { const P = LUZ_CIL.position, pts = []; for (let y = 0; y <= 8; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1) pts.push(q); }
    if (pts.some(q => Math.abs(q[0]) > 0.70)) res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${Math.max(...pts.map(q => Math.abs(q[0]))).toFixed(2)})`);
    const dC = cam.position.distanceTo(P.clone().setY(1)), rx = 0.24 / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z), A = proj(P.x, T.y + 0.08, P.z);
      if (Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) > cam.position.distanceTo(T) - 0.3) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }
  // [070 revisão 3 · regra 52] QUALQUER cartão visível com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
    if (qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }
  // [070 revisão 3 · regra 54] o CÉU em toda a altura visível: a cada 5% da altura, da borda de cima até o horizonte, a cor do céu (a mesma conta do shader, na direção do raio
  //   que passa pelo centro da faixa) tem max−min ≥ 25 quando a luminância é < 230
  if (visivel(ceu) && TETO_VISTO()) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // [070 revisão 3 · regras 6/9] o banquinho e as metades do vaso: nunca uma FATIA na borda de LADO (cantos visíveis — dentro do quadro e não escondidos atrás de um cartão —
  //   junto com cantos para fora da borda esquerda/direita). Corte na borda de baixo (o pé de um objeto no chão) é enquadramento normal.
  for (const [nome, objs] of [['banquinho', PEDESTAL], ['metade do vaso', [VASO[0]]], ['metade do vaso', [VASO[1]]]]) { const b = new THREE.Box3(); objs.forEach(o => b.expandByObject(o, true));
    let vis1 = 0, foraLado = 0, xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1) continue; xs.push(q[0]);
      if (Math.abs(q[0]) > 1 && Math.abs(q[1]) < 1) foraLado++; else if (Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1 && !atrasDeCartao(V3(x, y, z), vis)) vis1++; }
    if (vis1 && foraLado) res.caixas.push(`${nome} FATIADO na borda de lado do quadro (x ${Math.min(...xs).toFixed(2)}…${Math.max(...xs).toFixed(2)})`); }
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
const FORA = ['06', '07', '08', '09', '12', '13', '14'];   // planos ao ar livre: só neles o topo do quadro é céu (regra 33)
const TETO_VISTO = () => FORA.includes(_cena.slice(0, 2));


// [070 revisão] a luz do perdão: MESMA posição nos planos 20 e 21, atrás de Davi e ao lado da cabeça; a poça no chão chega aos joelhos dele
const LUZ_P = [DV[0] - 0.5, DV[1] - 0.45];
// [070 revisão 2] a coluna é um CILINDRO 3D (aditivo, dourado saturado, mais claro no miolo e sumindo nas bordas): com a câmera alta, os cartões-brilho empilhados
//   se abriam em dois fachos; o cilindro fica um só facho, vertical, do chão até fora do quadro. A poça no chão (glow achatado) encosta nos joelhos de Davi.
const luzCilMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  uniforms: { cor: { value: new THREE.Color('#ffb83a') }, op: { value: 0 } },
  vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 cor; uniform float op; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-4.0, -3.6, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
const LUZ_CIL = new THREE.Group(); scene.add(LUZ_CIL);
LUZ_CIL.add(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 8, 28, 1, true), luzCilMat));
const luzMiolo = luzCilMat.clone(); luzMiolo.uniforms = { cor: { value: new THREE.Color('#ffe6a0') }, op: { value: 0 } };
LUZ_CIL.add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 8, 20, 1, true), luzMiolo));
LUZ_CIL.position.set(LUZ_P[0], 4, LUZ_P[1]); LUZ_CIL.visible = false;
let _luzCil = 0;
function perdao(o) { LUZ_CIL.visible = o > 0.01; luzCilMat.uniforms.op.value = 0.6 * o; luzMiolo.uniforms.op.value = 0.38 * o; _luzCil = o;
  POCA.visible = o > 0.01; POCA.material.opacity = 0.75 * o; }
const POCA = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.25, 0.8, 1); m.position.set(DV[0] - 0.25, 0.075, DV[1] + 0.05); m.visible = false; scene.add(m); return m; })();   // [070 revisão 3] a poça dourada pura (mistura normal, não aditiva), encostando nos joelhos de Davi
// ——— render ———
let _aponta = null, _partida = null;   // [070 · regra 3] "tu és esse homem": quem aponta e para quem (AUDIT: palma, cotovelo baixo, mão à altura do peito, do lado de quem é apontado)
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  LAMPS.forEach(l => l.intensity = 0); LUA.visible = false; SOL.visible = false;
  [OVELHINHA, ...REBANHO, ...MONTE_OV].forEach(a => a.G.visible = false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; LUZ_CIL.visible = false; _luzCil = 0; if (typeof POCA !== 'undefined') POCA.visible = false; SOMBRA_E.scale.set(1, 1, 1); for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  // o vaso: inteiro até "quebrado" (34,56); a rachadura cresce antes; depois as duas metades caem e ficam no chão até o fim
  vaso(ease(t, 34.30, 34.56), clamp((t - 34.56) / 0.75));
  let L;
  // a sala do trono: k = luz (o ar pesado escurece em rampa), frio = 0..1 (a sentença deixa a luz azulada)
  const sala = (k = 1, frio = 0) => { L = ambiente(AMB.sala, AMB.salaFria, frio); hemi.intensity *= k; key.intensity *= k; LAMPS.forEach(l => l.intensity = 1.5 * k * (1 - 0.4 * frio));
    for (const [x, y, z] of FLAMAS_T) glow(x, y, z, 0.55, 0.5 * k); };
  const pesado = () => 1 - 0.5 * ease(t, 6.2, 9.0);   // [070 revisão] depois do "ar pesado", a sala fica bem mais escura (rampa longa: ≤ 30 em 0,5 s) até a sentença
  // Davi e Natã sempre no mesmo lugar da sala (o elenco do lugar é o mesmo em todos os planos de lá)
  const natã = p => pessoa('nata', NT[0], NT[1], { e: 'firme', blink: B(t, 5), look: 0.5, ...SOLTO_O, ...p }, L);
  const davi = p => pessoa('davi', DV[0], DV[1], { e: 'calmo', blink: B(t, 7), look: -0.5, ...SOLTO_O, ...p }, L);
  const rebanho = () => REBANHO.forEach((a, i) => bicho(a, REB_POS[i][0], REB_POS[i][1], 0.6 + rnd(i) * 1.6, t, { cab: (Math.sin(t * 0.8 + i) + 1) / 2 }));   // o rebanho de Davi, longe, atrás da cerca

  if (t < 2.48) {
    // ——— 01 · "tipo assim: o Natã chega no Davi": câmera FIXA na sala do trono; Natã entra andando pela esquerda (1,3 m em 1,3 s) e para diante de Davi, que está de pé diante do trono ———
    _cena = '01 nata chega'; _foco = ['nata', 'davi']; _alt = 0.25;
    sala();
    camAt([-0.68, 1.75, -1.5 + 8.5], [-0.68, 1.95, -1.5], 41);
    const k = clamp((t - 0.9) / 1.3), anda = t > 0.9 && t < 2.2, x = lerp(NT[0] - 1.3, NT[0], k), z = lerp(NT[1] + 0.15, NT[1], k);
    pessoa('nata', x, z, { e: 'firme', blink: B(t, 5), look: 0.6, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) }, L);
    davi({ look: -0.5 * ease(t, 1.0, 1.5) });
  } else if (t < 4.40) {
    // ——— 02 · "e solta, na cara dura,": os dois, de 3/4 pela esquerda (Natã mais perto); Natã fala firme, sem rodeio ———
    _cena = '02 cara dura'; _foco = ['nata', 'davi']; _alt = 0.25;
    sala();
    camMove(t, 2.48, 4.40, pos([0, 1.3, -1.5], -14, 6.2, 0.15), pos([0, 1.3, -1.5], -12, 5.9, 0.15), [0, 1.3, -1.5], [0, 1.3, -1.5], 38);
    natã({ e: fala(t, 2.88, 4.3, 'falaFirme', 'firme'), blink: false, look: 0.6 });
    davi({ look: -0.6 });
  } else if (t < 5.76) {
    // ——— 03 · "'tu é esse homem'": Natã estende a PALMA aberta para Davi, à altura do peito, cotovelo baixo (nada de dedo em riste: não é ameaça);
    //      Davi leva um choque (troca de expressão sincronizada com uma piscada) ———
    _cena = '03 tu es'; _foco = ['nata', 'davi']; _alt = 0.25; _prot = 'nata';
    sala();
    camMove(t, 4.40, 5.76, pos([0.0, 1.3, -1.5], 16, 5.95, 0.1), pos([0.0, 1.3, -1.5], 14, 5.7, 0.1), [0.0, 1.3, -1.5], [0.0, 1.3, -1.5], 38);
    natã({ e: fala(t, 4.40, 5.6, 'falaFirme', 'firme'), blink: false, look: 0.7, ...reta(SOLTO_O, TU_N, ease(t, 4.40, 4.75)) });
    _aponta = { k: 'nata', alvo: 'davi', side: 1, desde: 4.75 };
    davi({ ...troca(t, 4.85, 'calmo', 'choque'), look: -0.7 });
  } else if (t < 9.28) {
    // ——— 04 · "e eu juro que dá pra sentir o ar ficando pesado.": close de Davi (≥ 40%), em choque e depois com medo; a sala escurece em rampa (≤ 30 em 0,5 s) ———
    _cena = '04 ar pesado'; _foco = ['davi']; _alt = 0.40;
    sala(pesado());
    camMove(t, 5.76, 9.28, pos([DV[0], 1.3, DV[1]], 10, 3.0, 0.08), pos([DV[0], 1.32, DV[1]], 8, 2.6, 0.06), [DV[0], 1.3, DV[1]], [DV[0], 1.32, DV[1]], 36);
    natã({ e: 'firme', look: 0.6, ...TU_N });
    davi({ ...troca(t, 7.0, 'choque', 'medo'), look: -0.5, cabeca: -3 * ease(t, 7.2, 8.0) });
  } else if (t < 10.96) {
    // ——— 05 · "ele lembra tudo que Davi já tinha recebido:": os dois, de 3/4 pela direita (Davi mais perto); Natã abre as duas mãos (enumera), Davi escuta, com medo ———
    _cena = '05 lembra'; _foco = ['nata', 'davi']; _alt = 0.25; _prot = 'nata';
    sala(pesado());
    camMove(t, 9.28, 10.96, pos([0, 1.3, -1.5], 18, 6.0, 0.15), pos([0, 1.3, -1.5], 15, 5.8, 0.15), [0, 1.3, -1.5], [0, 1.3, -1.5], 38);
    natã({ e: fala(t, 9.28, 10.9, 'falaFirme', 'firme'), blink: false, look: 0.6, ...flexiona(TU_N, ABRE_N, ease(t, 9.4, 9.8)) });
    davi({ e: 'medo', look: -0.6 });
  } else if (t < 12.84) {
    // ——— 06 · "foi ungido rei,": a lembrança (luz dourada) nos montes; Davi moço de JOELHOS (câmera alta 3/4) e Samuel derrama o óleo do frasco sobre a cabeça dele em "ungido" (12,00) ———
    _cena = '06 ungido'; _foco = ['daviJ', 'samuel']; _alt = 0.25; _prot = 'daviJ'; _ora = true;
    L = ambiente(AMB.memoria);
    const al = [MX + 0.3, 0.9, 0.0];
    camMove(t, 10.96, 12.84, pos(al, -8, 4.1, 3.1), pos(al, -11, 3.9, 3.0), al, al, 40);
    MONTE_OV.forEach((a, i) => bicho(a, MONTE_POS[i][0], MONTE_POS[i][1], 2.2 + i * 0.7, t, { cab: (Math.sin(t + i) + 1) / 2 }));
    const SJ = [MX - 0.12, 0.3], DJ = [MX + 0.74, -0.3];
    pessoa('daviJ', DJ[0], DJ[1], { e: 'reverente', blink: false, look: 0, ajoelhado: 1, ...MAOS }, L);
    poe('samuel', SJ[0], SJ[1]);
    // o bico do frasco acima do topo da cabeça de Davi, como APARECE no plano do cartão de Samuel
    const topo = uvVis('samuel', topoCartao('daviJ')), a = -1.0 * ease(t, 11.55, 11.95), bico = [topo[0] - 4, topo[1] - 140];
    const fim = [bico[0] + Math.sin(-1.0) * 78, bico[1] + Math.cos(-1.0) * 78], ini = [430, 640];
    const mao = [lerp(ini[0], fim[0], ease(t, 11.12, 11.5)), lerp(ini[1], fim[1], ease(t, 11.0, 11.36))];   // a mão vai em diagonal, por fora, até acima da cabeça de Davi (longe do próprio rosto)
    pessoa('samuel', SJ[0], SJ[1], { e: 'calmo', blink: B(t, 11), look: 0.55, ...SOLTO_P, ...ikRamo(1, mao[0], mao[1], S_OUT['1']), frasco: a, oleo: ease(t, 11.95, 12.12), oleoY: topo[1] + 8, fase: t }, L);
  } else if (t < 14.40) {
    // ——— 07 · "foi livrado do Saul,": câmera FIXA; Saul (coroa, lança EM PÉ, nada de golpe) à esquerda, bravo; Davi moço foge correndo para a direita e cruza mais de 1/3 do quadro ———
    _cena = '07 livrado'; _foco = ['saul', 'daviJ']; _alt = 0.25; _prot = 'daviJ';
    L = ambiente(AMB.memoria);
    const cx = MX - 2.2;
    camAt([cx, 0.95, 0.3 + 8.3], [cx, 1.75, 0.3], 40);   // [070 revisão] câmera mais baixa, mirando um pouco para cima: menos chão vazio
    pessoa('saul', MX - 3.4, 0.25, { e: 'angry', blink: B(t, 13), look: 0.7, ...LANCA_S, lanca: 0.1 }, L);
    const k = clamp((t - 12.9) / 1.35), x = lerp(MX - 2.55, MX - 1.3, k), corrida = t > 12.9 && t < 14.25;
    pessoa('daviJ', x, 0.35, { e: 'medo', blink: false, look: 0.7, ...(corrida ? corre(t) : { ...SOLTO_O, lean: 4 * (1 - ease(t, 14.25, 14.4)) }) }, L);
  } else if (t < 16.84) {
    // ——— 08 · "ganhou casa, poder, tudo,": diante do palácio (a casa); em "poder" (15,24) os servos se curvam dos dois lados; em "tudo" (16,13) Davi abre os braços ———
    _cena = '08 casa poder tudo'; _foco = ['davi']; _alt = 0.25;
    L = ambiente(AMB.dia);
    camMove(t, 14.40, 16.84, [EX, 2.0, 9.0], [EX, 1.6, 6.2], [EX, 2.3, 0.5], [EX, 1.4, 0.5], 40, 40);
    const cur = ease(t, 15.24, 15.62);
    [['servo1', -1.3, -0.4, 1], ['servo2', -2.15, -1.0, 1], ['servo3', 1.3, -0.4, -1], ['servo4', 2.15, -1.0, -1]].forEach(([k, dx, z, s], i) =>
      pessoa(k, EX + dx, z, { e: cur > 0.5 ? 'reverente' : 'calmo', blink: cur > 0.5 ? false : B(t, 30 + i), look: 0.6 * s, lean: 10 * s * cur, ...reta(SOLTO_O, MAOS, cur) }, L));
    pessoa('davi', EX, 0.5, { e: 'alegre', blink: B(t, 7), look: 0, ...reta(SOLTO_O, ABRE_D, ease(t, 16.0, 16.4)) }, L);
  } else if (t < 17.70) {
    // ——— 09a · "e mesmo assim escolheu": [070 revisão] a MOLDURA da parábola: Natã conta, a mão estendida em concha; a luz da sala esquenta (dourado da lembrança) antes do corte para o pasto ———
    _cena = '09a natã conta'; _foco = ['nata']; _alt = 0.40;
    sala(0.5); const dour = ease(t, 16.9, 17.7); L = mixc(L, '#ffe0a0', 0.5 * dour); hemi.color.lerp(new THREE.Color('#ffd890'), 0.4 * dour);
    camMove(t, 16.84, 17.70, pos([NT[0] + 0.12, 1.3, NT[1]], 8, 3.55, 0.05), pos([NT[0] + 0.12, 1.3, NT[1]], 8, 3.4, 0.05), [NT[0] + 0.12, 1.3, NT[1]], [NT[0] + 0.12, 1.3, NT[1]], 36);
    natã({ e: fala(t, 16.84, 17.65, 'falaFirme', 'firme'), blink: false, look: 0.6, ...TU_N });
    davi({ e: 'medo' });
  } else if (t < 19.57) {
    // ——— 09 · "escolheu fazer o que era errado.": a parábola de Natã, no pasto, no tom dourado da LEMBRANÇA (o mesmo dos planos 6 e 7): o pobre abraça a sua ÚNICA ovelhinha;
    //      Davi (o rebanho dele fica longe, atrás da cerca) chega perto e a TOMA das mãos dele: passa de mão em mão de 18,15 a 18,62 e chega ao colo de Davi antes de "errado" (18,72) ———
    _cena = '09 escolheu'; _foco = ['pobre', 'davi']; _alt = 0.25; _prot = 'davi';
    L = ambiente(AMB.memoria);
    camAt(pos([PX + 0.1, 1.1, 0.1], 0, 5.65, 0.15), [PX + 0.1, 1.1, 0.1], 40);
    rebanho();
    const xd = lerp(PX + 0.75, PX + 0.3, clamp((t - 17.72) / 0.38)), andaD = t > 17.72 && t < 18.1;
    poe('pobre', PX - 0.5, 0.05); poe('davi', xd, 0.16);
    const Cp = peitoW('pobre'), Cd = peitoW('davi'), M = Cp.clone().lerp(Cd, 0.5);
    const C = t < 18.08 ? Cp : t < 18.3 ? Cp.clone().lerp(M, ease(t, 18.08, 18.3)) : M.clone().lerp(Cd, ease(t, 18.3, 18.62));
    const dono = t < 18.3 ? 'pobre' : 'davi';
    ovelhinhaEm(C, t);
    const naP = maosEm('pobre', C), naD = maosEm('davi', C);
    const vazio = { ...ikRamo(-1, 250, 560, S_OUT['-1']), ...ikRamo(1, 470, 560, S_OUT['1']), palmas: true };   // o pobre fica com as mãos abertas no ar, vazias
    const mP = t < 18.3 ? naP : t < 18.65 ? mixMaos(naP, vazio, ease(t, 18.3, 18.65)) : mixMaos(vazio, SOLTO_O, ease(t, 19.0, 19.5));
    const mD = t < 17.74 ? SOLTO_O : t < 18.08 ? mixMaos(SOLTO_O, naD, ease(t, 17.74, 18.08)) : naD;
    pessoa('pobre', PX - 0.5, 0.05, { ...troca(t, 18.1, 'ternura', 'medo'), look: 0.4, cabeca: t < 18.1 ? 6 : 0, ...mP, palmas: t >= 18.5 && t < 19.2 ? true : null, segura: dono === 'pobre' }, L);
    pessoa('davi', xd, 0.16, { e: 'sorrisoFalso', blink: false, look: -0.6, ...mD, segura: dono === 'davi', ...(andaD ? passo(t, 6.5) : {}) }, L);
    _dar = { nome: 'ovelhinha', obj: OVELHINHA.G, destino: OVELHINHA.G.position.clone().setX(Cd.x).setZ(Cd.z).setY(Cd.y - OVE_C * 1), palavra: 18.72, desde: 18.1, dono, recebe: 'davi', alt: () => altObj(OVELHINHA.G) };
    _obj = ['ovelhinha', [OVELHINHA.G]];
  } else if (t < 20.80) {
    // ——— 10 · "e o mais doido?": de volta à sala: close de Natã, sério, um pouco inclinado para Davi ———
    // [070 revisão] de volta ao ROSTO de Davi depois da parábola (a moldura fecha)
    _cena = '10 mais doido'; _foco = ['davi']; _alt = 0.40;
    sala(0.5);
    camMove(t, 19.57, 20.80, pos([DV[0], 1.32, DV[1]], 8, 2.9, 0.06), pos([DV[0], 1.32, DV[1]], 8, 2.75, 0.06), [DV[0], 1.32, DV[1]], [DV[0], 1.32, DV[1]], 36);
    natã({ e: 'firme', look: 0.7 });
    davi({ e: 'medo', blink: false, look: -0.6 });
  } else if (t < 22.88) {
    // ——— 11 · "Natã fala sem rodeio que Davi armou": os dois, de 3/4 pela esquerda; Natã fala firme com a palma aberta para Davi; Davi com medo, o olhar fugindo ———
    _cena = '11 sem rodeio'; _foco = ['nata', 'davi']; _alt = 0.25; _prot = 'nata';
    sala(0.5);
    camMove(t, 20.80, 22.88, pos([0, 1.3, -1.5], -8, 6.0, 0.15), pos([0, 1.3, -1.5], -8, 5.7, 0.15), [0, 1.3, -1.5], [0, 1.3, -1.5], 38);
    natã({ e: fala(t, 21.24, 22.8, 'falaFirme', 'firme'), blink: false, look: 0.7, ...reta(SOLTO_O, TU_N, ease(t, 21.3, 21.7)) });
    davi({ e: 'medo', look: lerp(-0.6, 0.5, ease(t, 21.8, 22.3)) });
  } else if (t < 24.92) {
    // ——— 12 · "pra Urias morrer na espada": só a SILHUETA escura de um soldado (Urias), de capacete e lança em pé, andando no pôr do sol para as tendas do exército, ao longe;
    //      câmera FIXA, ele cruza o quadro; nada de luta, nada de morte: o dia escurece devagar ———
    _cena = '12 urias'; _foco = ['urias']; _alt = 0.25;
    L = ambiente(AMB.porDoSol); SOL.visible = true;
    const esc = ease(t, 23.6, 24.9); hemi.intensity *= 1 - 0.25 * esc; key.intensity *= 1 - 0.25 * esc;
    camAt([UX, 1.3, 7.8], [UX, 1.3, 0], 40);
    const k = clamp((t - 22.92) / 1.95), x = lerp(UX - 1.1, UX + 1.1, k), anda = t > 22.92 && t < 24.87;
    pessoa('urias', x, 0, { e: 'calmo', blink: false, look: 0.7, ...SOLTO_P, ...ikFora(1, 485, 600), lanca: 0.1, ...(anda ? passo(t, 6.5) : {}) }, '#3a2a34');
  } else if (t < 27.12) {
    // ——— 13 · "e depois ainda tomou a esposa dele,": a parábola continua: Davi vai embora com a ovelhinha no colo (câmera fixa); o pobre fica com as mãos vazias, estendidas, triste ———
    // [070 revisão] no tom dourado da lembrança, SEM o rebanho atrás (a ovelhinha no colo não se mistura); Davi parte em "tomou" (25,68) e cruza ≥ 1/3 da largura, câmera fixa
    _cena = '13 tomou'; _foco = ['pobre', 'davi']; _alt = 0.25; _prot = 'davi';
    L = ambiente(AMB.memoria);
    camAt(pos([PX + 0.56, 1.1, 0.1], 0, 7.9, 0.15), [PX + 0.56, 1.1, 0.1], 40);
    const k = clamp((t - 25.68) / 1.3), xd = lerp(PX + 0.3, PX + 1.62, k), anda = t > 25.68 && t < 26.98;
    poe('davi', xd, 0.16);
    const C = peitoW('davi');
    ovelhinhaEm(C, t);
    pessoa('davi', xd, 0.16, { e: 'sorrisoFalso', blink: false, look: 0.7, ...maosEm('davi', C), segura: true, ...(anda ? passo(t, 6.5) : {}) }, L);
    pessoa('pobre', PX - 0.5, 0.05, { e: 'sad', blink: B(t, 21), look: 0.6, ...ikFora(-1, 250, 560), ...ikFora(1, 475, 555), palmas: true }, L);
    const Pd = cards.davi.m.position; _partida = { davi: proj(Pd.x, Pd.y + 0.9, Pd.z)[0] };
  } else if (t < 29.20) {
    // ——— 14 · "como se desse pra passar batido.": Davi assobia de lado ('disfarca'), com a ovelhinha escondida atrás das costas (o braço direito atrás) — só a cabecinha aparece ———
    // [070 revisão] o braço direito dobrado para TRÁS (bracoTras), a ovelhinha escondida pelo corpo: só a cabecinha sai atrás da cintura; sem o rebanho neste plano
    _cena = '14 passar batido'; _foco = ['davi']; _alt = 0.40;
    L = ambiente(AMB.memoria);
    const XD = PX + 1.62;
    camMove(t, 27.12, 29.20, pos([XD, 1.22, 0.16], 6, 3.1, 0.06), pos([XD, 1.24, 0.16], 4, 2.9, 0.06), [XD, 1.22, 0.16], [XD, 1.24, 0.16], 38);
    poe('davi', XD, 0.16);
    const C = atras(poseCartao('davi', 335, 700), 0.22);
    ovelhinhaEm(C, t, -0.2, 0.48);
    pessoa('davi', XD, 0.16, { e: 'disfarca', blink: false, look: 0, semBraco: 'd', bracoTras: 'd', ...SOLTO_O, bob: Math.sin(t * 5) * 0.004 }, L);
  } else if (t < 31.56) {
    // ——— 15 · "aí vem a sentença que dá um frio:": a sala, de frente, os dois; a luz esfria (azulada) em rampa; Natã fala com a palma à frente do peito; Davi em choque ———
    _cena = '15 sentenca'; _foco = ['nata', 'davi']; _alt = 0.25;
    sala(0.5 + 0.3 * ease(t, 29.4, 30.6), ease(t, 29.4, 30.9));
    camMove(t, 29.20, 31.56, pos([0, 1.3, -1.5], 0, 6.2, 0.15), pos([0, 1.3, -1.5], 0, 5.9, 0.15), [0, 1.3, -1.5], [0, 1.3, -1.5], 38);
    natã({ e: fala(t, 29.44, 31.4, 'falaFirme', 'firme'), blink: false, look: 0.6, ...reta(SOLTO_O, TU_N, ease(t, 29.6, 30.0)) });
    davi({ e: 'choque', blink: false, look: -0.6 });
  } else if (t < 33.84) {
    // ——— 16 · "a espada não ia sair da casa dele,": o palácio no crepúsculo, sem ninguém; uma ESPADA cravada no chão diante da porta (objeto, sem violência); a câmera se aproxima ———
    // [070 revisão] a espada está DENTRO da casa: pendurada na parede da sala do trono (luz fria); a sombra dela se estende pela parede
    _cena = '16 espada'; _foco = []; _alt = 0;
    sala(0.8, 1);
    SOMBRA_E.scale.set(1, 1 + 0.9 * ease(t, 31.7, 33.6), 1);
    const E = ESPADA.position;
    camMove(t, 31.56, 33.84, [E.x + 4.6, E.y - 0.8, E.z - 1.0], [E.x + 4.0, E.y - 0.75, E.z - 0.9], [E.x, E.y - 0.8, E.z - 0.4], [E.x, E.y - 0.8, E.z - 0.4], 40);
    _obj = ['espada', [ESPADA]]; _objMin = 0.10;
  } else if (t < 36.52) {
    // ——— 17 · "porque aquilo tinha quebrado algo lá dentro.": dentro do palácio, close do vaso de barro no pedestal; a rachadura desce e, em "quebrado" (34,56), ele se parte em dois
    //      e as metades caem do pedestal (transformação ≥ 15% e movimento ≥ 15% da altura) ———
    _cena = '17 quebrado'; _foco = []; _alt = 0;
    sala(0.8, 1);
    camMove(t, 33.84, 36.52, [PED[0] - 0.1, 1.75, PED[1] + 2.5], [PED[0] - 0.1, 1.7, PED[1] + 2.35], [PED[0] - 0.05, 0.42, PED[1] - 0.15], [PED[0] - 0.05, 0.38, PED[1] - 0.15], 48, 52);
    const P = VASO[0].position.clone().add(V3(0, 0.3, 0));
    _transf = { nome: 'vaso', objs: VASO, P0: VASO_P0.clone().add(V3(0.0, 0.3, 0)), P, naPalavra: t >= 34.56 && t < 34.8, fim: t > 36.3 };
  } else if (t < 38.44) {
    // ——— 18 · "Davi nem tenta se justificar,": Davi de frente; a mão direita começa a subir (como quem vai explicar) e desiste ———
    _cena = '18 nem tenta'; _foco = ['davi']; _alt = 0.40;
    sala(0.8, 1);
    camMove(t, 36.52, 38.44, pos([DV[0], 1.42, DV[1]], 0, 3.4, 0.08), pos([DV[0], 1.42, DV[1]], 0, 3.2, 0.08), [DV[0], 1.42, DV[1]], [DV[0], 1.42, DV[1]], 30);
    natã({ e: 'firme', look: 0.6 });
    const sobe = ease(t, 37.05, 37.4) * (1 - ease(t, 37.75, 38.25));
    davi({ e: fala(t, 37.2, 37.55, 'falaTriste', 'sad'), blink: false, look: -0.3, ...(t < 38.12 ? reta(SOLTO_O, EXPLICA_D, sobe) : flexiona(SOLTO_O, MAOS, ease(t, 38.12, 38.42))) });   // [070 revisão 3] desiste e junta as mãos à frente do peito antes de abaixar a cabeça
  } else if (t < 42.04) {
    // ——— 19 · "só abaixa a cabeça e fala 'pequei contra o Senhor'.": [070 revisão] câmera ALTA (≥ 35° de cima) e de lado; em "abaixa" (38,56) o queixo desce até o peito
    //      e as mãos vão para a frente do peito; em "cabeça" (39,04–39,54) ele se ajoelha (as solas aparecem atrás da barra); fala com a boca de tristeza (falaN) ———
    _cena = '19 pequei'; _foco = ['davi']; _alt = 0.25; _ora = true;
    sala(0.8, 1);
    const al = [DV[0] + 0.15, 0.7, DV[1]];   // [070 revisão] mira à direita de Davi: Natã fica inteiro FORA do quadro (sem fatia na borda)
    camMove(t, 38.44, 42.04, pos(al, 20, 3.2, 3.0), pos(al, 18, 3.0, 2.85), al, [DV[0] + 0.15, 0.62, DV[1]], 35);
    natã({ e: 'calmo', look: 0.6 });
    const aj = ease(t, 39.04, 39.54), qx = ease(t, 38.56, 38.85);
    davi({ e: fala(t, 40.32, 41.9, 'falaTriste', 'sad'), blink: false, look: -0.2, cima: -0.8 * qx, queixo: qx - 0.3 * ease(t, 40.1, 40.4), lean: 6 * qx, ajoelhado: aj, solas: true, ...MAOS });
  } else if (t < 43.60) {
    // ——— 20a · "e Natã responde que o pecado foi": [070 revisão 3] plano a dois, câmera alta (≥ 35°) pela direita; Natã estende a mão em concha para Davi (de joelhos, à vista) ———
    _cena = '20a responde'; _foco = ['nata']; _alt = 0.25; _prot = 'nata'; _ora = true;
    sala(0.8, 1);
    const al = [-0.1, 0.7, -1.5];
    camMove(t, 42.04, 43.60, pos(al, -14, 4.4, 3.45), pos(al, -13, 4.35, 3.4), al, al, 42);
    natã({ e: fala(t, 42.16, 43.55, 'falaCalmo', 'calmo'), blink: false, look: 0.6, ...reta(SOLTO_O, CONCHA_N, ease(t, 42.3, 42.7)) });
    pessoa('davi', DV[0], DV[1], { e: 'sad', blink: false, look: -0.3, cima: -0.7, queixo: 0.6, ajoelhado: 1, solas: true, ...MAOS }, L);
  } else {
    // ——— 20b · "perdoado e Davi não ia morrer, mas fica aquela sensação amarga…": [070 revisão 4] UM plano contínuo (antes 20b + 21, que davam jump cut em 46,08).
    //      Close ALTO de Davi (~38° de cima): em "perdoado" (43,76) a coluna de luz dourada desce de fora do quadro atrás e à esquerda dele, a poça encosta nos joelhos,
    //      o cartão esquenta e ele ergue o rosto, aliviado. De 45,5 s em diante a câmera recua devagar e mostra o banquinho e a metade do vaso ao lado dele;
    //      em "amarga" (47,36–47,76) ele baixa o olhar e o queixo, de olhos ABERTOS (calmo → triste, sem sobrancelha em V); a luz enfraquece um pouco ———
    _cena = '20b perdoado'; _foco = ['davi']; _alt = t < 45.5 ? 0.35 : 0.30; _prot = 'davi'; _ora = true;
    const lz = ease(t, 43.62, 45.1) * (1 - 0.35 * ease(t, 46.5, 49.0)), aq = ease(t, 43.62, 45.1);
    sala(0.8 + 0.1 * aq, 1 - 0.5 * aq);
    const re = ease(t, 45.5, DUR), a0 = [DV[0] + 0.08, 0.6, DV[1]], a1 = [DV[0] + 0.03, 0.5, DV[1] - 0.2], al = a0.map((v, i) => lerp(v, a1[i], re));
    const pa = t < 45.5 ? pos(a0, 22, lerp(3.0, 2.95, ease(t, 43.6, 45.5)), lerp(2.4, 2.35, ease(t, 43.6, 45.5))) : pos(al, 22, lerp(2.95, 3.2, re), lerp(2.35, 2.55, re));
    camAt(pa, al, lerp(40, 44, re));
    perdao(lz);
    natã({ e: 'calmo', look: 0.6, ...CONCHA_N });   // (fora do quadro, à esquerda, em todo o plano)
    const am = ease(t, 47.36, 47.76);
    pessoa('davi', DV[0], DV[1], { ...(t < 46 ? troca(t, 44.0, 'sad', 'calmo') : { e: t < 47.56 ? 'calmo' : 'sad', blink: false }), look: lerp(0.2, 0.3, am),
      cima: t < 44 ? -0.7 : lerp(0.6 * ease(t, 44.1, 44.6), -0.5, am), queixo: t < 44 ? 0.6 : lerp(0.6 * (1 - ease(t, 44.0, 44.5)), 0.3, am), ajoelhado: 1, solas: true, ...MAOS }, mixc(L, '#ffc870', 0.4 * lz));
  }

  if (TESTE) testeQuebra(TESTE, t);
  if (!TESTE || !['aureola', 'luzBorda'].includes(TESTE)) LUZ_CIL.position.set(LUZ_P[0], 4, LUZ_P[1]);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node audit-teste062.mjs historias/070-davi-arrependido <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cortado' && _cena.startsWith('05')) c('nata').position.x -= 1.4;
  if (T === 'citado' && _cena.startsWith('07')) _foco = ['daviJ'];
  if (T === 'ajoelhadoRaso' && _cena.startsWith('19')) camAt([_alvo.x + 2.8, _alvo.y + 1.5, _alvo.z + 3.0], [_alvo.x, _alvo.y, _alvo.z], cam.fov);   // y − alvo = 1,5 (passava na regra antiga) mas só ~20° de cima
  if (T === 'partidaCurta' && _cena.startsWith('13')) { const P = cards.davi.m.position; _partida = { davi: proj(PX + 0.3 + 0.3 * clamp((t - 25.68) / 1.3), P.y + 0.9, P.z)[0] }; }
  if (T === 'cabecaFora' && _cena.startsWith('08')) { camAt([EX, 0.9, 2.6], [EX, 0.3, 0.5], 40); _foco = []; _alt = 0; }   // [regra 52] câmera perto e baixa, mirando o chão: as cabeças saem por cima com o tronco dentro   // [regra 52] servos sem cabeça na borda de cima
  if (T === 'ceuFaixa' && _cena.startsWith('09')) skyMat.uniforms.hor.value.setRGB(0.45, 0.45, 0.46);   // [regra 54] faixa cinza perto do horizonte
  if (T === 'ajoelhadoBaixo' && _cena.startsWith('19')) camAt([cam.position.x, 1.2, cam.position.z], [_alvo.x, 1.1, _alvo.z], cam.fov);
  if (T === 'disco' && _cena.startsWith('20')) glowT('p', DV[0] - 0.9, 1.6, DV[1] - 0.8, 0.6, 0.8);
  if (T === 'aureola' && _cena.startsWith('20')) { const P = atras(topoCartao('davi'), 0.4); LUZ_CIL.position.set(P.x, 4, P.z); }
  if (T === 'luzBorda' && _cena.startsWith('20')) LUZ_CIL.position.set(DV[0] + 2.6, 4, DV[1] - 1.2);
  if (T === 'fala' && _cena.startsWith('11')) fala(t, 0, 1, 'falaFirme', 'calmo');
  if (T === 'brilho' && _cena.startsWith('04')) { const k = ease(t, 7.0, 7.2); hemi.intensity *= 1 + 8 * k; key.intensity *= 1 + 6 * k; }
  if (T === 'ceuCinza' && _cena.startsWith('12')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'passoParado' && _cena.startsWith('12')) c('urias').position.x = UX;
  // [066 → 070] a ovelhinha "salta" 0,3 m num quadro; o cotovelo esquerdo de Davi vira no meio da passagem; a ovelhinha sem dono num quadro
  if (T === 'darSalta' && _cena.startsWith('09') && t >= 18.4) OVELHINHA.G.position.add(V3(0.3, 0, 0));
  if (T === 'cotoveloVira' && _cena.startsWith('09') && t >= 18.45) { const P = _pose.davi.arms, m = bracoPos(P, -1).mao, s0 = ramoDe(P, -1); Object.assign(P, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'darSemDono' && _cena.startsWith('09') && _dar) _pose[_dar.dono].segura = false;
  if (T === 'ovelhaPequena' && _cena.startsWith('09')) OVELHINHA.G.scale.setScalar(0.25);
  // [070 · regra 29] o vaso que "quebra" sem as metades se moverem
  if (T === 'vasoParado' && _cena.startsWith('17')) { vaso(1, 0.08); _transf.P = VASO[0].position.clone().add(V3(0, 0.3, 0)); }
  // [070 · regra 3, nova] "tu és esse homem" com o DEDO em riste; e com a mão erguida perto da cabeça (cotovelo acima do ombro)
  if (T === 'apontaDedo' && _cena.startsWith('03') && _pose.nata) { _pose.nata.palmas = null; _pose.nata.dedo = true; }
  if (T === 'apontaAlto' && _cena.startsWith('03') && _pose.nata && t > 4.8) Object.assign(_pose.nata.arms, ikRamo(1, 470, 300, 1));
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
