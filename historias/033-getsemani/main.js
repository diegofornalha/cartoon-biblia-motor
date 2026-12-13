// 033 · Jesus no Getsêmani — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (brilho suave acima de Jesus na oração).
// Para todas as idades: nenhuma violência; o "suor" é só gotinhas normais na testa. A narração termina em "quem me trai tá chegando":
// Judas e os soldados só aparecem chegando com tochas, sem armas na mão, sem beijo e sem prisão. Sem anjo (a narração não fala dele).
// Sem pisca-pisca: a luz muda de forma contínua; as tochas não tremulam. Linha do tempo = narração (030_jesus-getsemani.mp3, 79,28 s).
// Lugar: o horto das oliveiras à noite (x = 0), com luar azul e Jerusalém ao longe.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 79.28;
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
const OLIV = {};
function oliveira(x, z, s = 1) {
  const ms = OLIV[x + ',' + z] = [];
  ms.push(add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025)); ms[0].rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) { const m = add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03); m.scale.set(1.2, 0.8, 1); ms.push(m); }
}

// ——— o céu da noite: estrelas paradas (nada pisca) ———
const ESTRELAS = [];
for (let i = 0; i < 70; i++) ESTRELAS.push(add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 9) * 0.45, 8), new THREE.MeshBasicMaterial({ color: '#f4f0ff', fog: false })), -170 + rnd(i * 3) * 340, 40 + rnd(i * 5) * 170, -330, 0));
const LUA_HALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(190, 210, 255), 0)); scene.add(LUA_HALO);

// ——— O HORTO DAS OLIVEIRAS (x = 0) à noite. Entrada (os oito ficam sentados) em x ≈ -7; os três em T; a pedra da oração em R ———
const TX = -0.25, TZ = 0.3;            // onde Pedro, Tiago e João ficam
const RX = 5.0, RZ = -1.7;             // a pedra
const KX = 4.15, KZ = -1.05;           // onde Jesus se ajoelha (à esquerda da pedra)
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#7a8656', 40) })), 0, 0.0, -20, 0);
  // trilha de terra batida (de onde vêm as tochas e por onde o grupo entra)
  for (let i = 0; i < 46; i++) { const x = -40 + i * 0.8, r = i > 40 ? 0.75 * (1 - (i - 40) / 7) : 0.75; const d = add(scene, new THREE.Mesh(new THREE.CircleGeometry(r, 20), toon('#9a8a66')), x, 0.035 + i * 0.0001, 0.9 + Math.sin(i * 0.7) * 0.12, 0); d.rotation.x = -Math.PI / 2; }
  for (const [x, z, s] of [[-0.4, -1.55, 1.15], [2.3, -3.6, 1.2], [7.2, -3.4, 1.2], [-3.3, -3.6, 1.3], [0.9, -7.0, 1.4], [9.6, -1.4, 1.1],
    [-8.6, -2.6, 1.2], [-5.4, -2.9, 1.1], [-11.6, -2.8, 1.2], [12.5, -5.5, 1.3], [-14.5, -5.5, 1.2], [4.6, -9.5, 1.4], [-6.5, -9.0, 1.3],
    [10.5, -10, 1.3], [-12, -11, 1.4], [6.2, -5.8, 1.0], [-1.8, -10.5, 1.3], [14.5, -2.6, 1.1]]) oliveira(x, z, s);
  rocha(RX, RZ, 0.72, 1, 0.8);
  rocha(RX + 0.9, RZ - 0.5, 0.45, 2, 0.6); rocha(-5.8, -4.6, 0.4, 3, 0.6); rocha(-10.5, -0.9, 0.42, 4, 0.6); rocha(8.0, -0.4, 0.35, 5, 0.6);
  for (const [x, z, s] of [[-3.6, -0.9, 0.7], [2.9, -2.6, 0.6], [-6.4, -1.4, 0.8], [7.0, -1.2, 0.7], [-12.6, -1.8, 0.7], [11.6, -0.4, 0.7]]) arbusto(x, z, s);
  // Jerusalém ao longe: muralha, torres e casinhas com janelas acesas (paradas)
  add(scene, new THREE.Mesh(box(110, 5, 2), toon('#8a7c6a')), -6, 2.5, -55, 0.06);
  for (let i = 0; i < 10; i++) add(scene, new THREE.Mesh(box(3, 7, 3), toon('#94866e')), -50 + i * 10, 3.5, -54.5, 0.06);
  for (let i = 0; i < 22; i++) { const x = -44 + i * 4, h = 3 + rnd(i * 5) * 3; add(scene, new THREE.Mesh(box(3.2, h + 3, 3), toon(['#a89a84', '#9c8e78', '#b0a28c'][i % 3])), x, (h + 3) / 2, -59 - rnd(i) * 3, 0.05);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), x + rnd(i) * 0.8 - 0.4, 2.2 + h * 0.6, -57.4, 0); }
}
// luz da oração (Deus só como luz): um brilho suave acima e atrás de Jesus e um facho largo e bem transparente
const FACHO = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,246,214,0)'); gr.addColorStop(0.35, 'rgba(255,246,214,.75)'); gr.addColorStop(1, 'rgba(255,246,214,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const h = g.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = h; g.fillRect(0, 0, 64, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(c, 0)); scene.add(m); return m; })();
const LUZ_ORA = new THREE.PointLight('#fff0c8', 0, 2.6, 1.5); scene.add(LUZ_ORA);
// as tochas (luz quente que chega devagar, sem tremular)
const LUZ_TOCHA = new THREE.PointLight('#ffa850', 0, 7, 1.4); scene.add(LUZ_TOCHA);

const GLOWS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 190, 110))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  tiago: { pele: '#d0a07a', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  judas: { pele: '#d0a07a', manto: '#c08a3a', faixa: '#6a4a22', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12', prata: true },
  d1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  d4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  d5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  d7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d8: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
  g1: { pele: '#d9a87e', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  g2: { pele: '#c99a72', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  g3: { pele: '#b98a62', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  g4: { pele: '#e2b48c', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  g5: { pele: '#d0a07a', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
};
const HD = { jesus: 2.2, pedro: 1.8, tiago: 1.6, joao: 1.6 };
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
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };            // mãos postas
const PALMA = { ...ik(-1, 170, 520), ...ik(1, 430, 520) };                      // mãos abertas, baixas, palmas para cima (entrega)
const TOCHA = { tochaL: true, armL: 0.6, bendL: -1.6 };                        // tocha erguida na mão esquerda
const maoXY = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side; return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; };
const CHAMA = (() => { const [u, v] = maoXY(-1, TOCHA.armL, TOCHA.bendL); return [u, v - 115]; })();
const COLO = { ...ik(-1, 232, 650), ...ik(1, 368, 650) };                    // mãos no colo (sentado no chão)
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
// a lua num ponto da tela (u, v de -1 a 1), bem longe, atrás das árvores; acesa desde o início do plano
function lua(u, v, s = 1) {
  const d = V3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), p = cam.position.clone().addScaledVector(d, 170);
  LUA.visible = true; LUA.position.copy(p); LUA.quaternion.copy(cam.quaternion); LUA.scale.setScalar(s);
  LUA_HALO.visible = true; LUA_HALO.position.copy(cam.position.clone().addScaledVector(d, 172)); LUA_HALO.quaternion.copy(cam.quaternion); LUA_HALO.scale.setScalar(30 * s); LUA_HALO.material.opacity = 0.45;
}
const GLOW_ORA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 246, 220), 0)); scene.add(GLOW_ORA);
// a luz da oração: k 0..1, sobe devagar (nunca pisca)
function luzOracao(k) {
  if (k <= 0) return;
  GLOW_ORA.visible = true; GLOW_ORA.position.set(KX + 0.02, 1.55, KZ - 0.35); GLOW_ORA.quaternion.copy(cam.quaternion); GLOW_ORA.scale.setScalar(1.25); GLOW_ORA.material.opacity = 0.5 * k;
  FACHO.visible = true; FACHO.position.set(KX + 0.02, 2.6, KZ - 0.5); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(0.45, 3.2, 1); FACHO.material.opacity = 0.2 * k;
  LUZ_ORA.position.set(KX, 1.9, KZ + 0.7); LUZ_ORA.intensity = 0.9 * k;
}

const AMB = {
  luar: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 2.0, kc: '#c8d6ff', ki: 1.3, luz: '#e6eaf8', fog: '#1c2a5a', nuv: '#45588c' },
  pesado: { top: '#08102e', hor: '#223260', hs: '#9cacdc', hg: '#262c44', hi: 1.75, kc: '#aebce8', ki: 1.05, luz: '#d8deee', fog: '#16224a', nuv: '#3a4a78' },
  tochas: { top: '#0b1640', hor: '#323c70', hs: '#bcc4ec', hg: '#3a3244', hi: 2.0, kc: '#dcd4e8', ki: 1.2, luz: '#ece6ea', fog: '#202c58', nuv: '#45588c' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// [revisão] noite: chão, oliveiras e pedras puxados para o azul (kNoite 0,6); cartões (MeshBasic) ficam intactos
const kNoite = 0.6, AZUL = new THREE.Color('#7f94d0');
scene.traverse(o => { const m = o.material; if (o.isMesh && m && m.isMeshToonMaterial && m !== nuvMat && !m.userData.noite) { m.userData.noite = true; m.color.lerp(_c1.copy(m.color).multiply(AZUL), kNoite); } });
const fala = (t, a, b, e1 = 'talk', e0 = 'neutral') => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// os onze (sem Judas, que já saiu): Pedro, Tiago e João + oito
const OITO = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'];
// os oito sentados na entrada do horto (duas fileiras)
const SENTA8 = [[-8.9, 0.1], [-8.2, -0.25], [-7.5, 0.15], [-6.8, -0.3], [-9.25, -0.9], [-8.55, -1.15], [-7.85, -0.95], [-7.1, -1.2]];
function oitoSentados(t, L, e = 'tired') { OITO.forEach((k, i) => pessoa(k, SENTA8[i][0], SENTA8[i][1], { e: i % 3 === 0 ? 'sleep' : e, blink: blinkAt(t, i + 30), look: 0.5, chao: true, ...COLO, aceno: i % 3 === 0 ? 12 : 0, ...respira(t, i) }, L)); }
// os três sentados ao pé da oliveira, em T: João, Tiago e Pedro (Pedro do lado de onde Jesus chega)
const T3 = { joao: [TX - 0.5, TZ + 0.05], tiago: [TX, TZ - 0.12], pedro: [TX + 0.5, TZ + 0.08] };
function tresDormindo(t, L, f = () => ({})) {
  pessoa('joao', ...T3.joao, { e: 'sleep', blink: true, look: 0, chao: true, ...COLO, aceno: 14, lean: 6, ...respira(t, 1), ...f('joao') }, L);
  pessoa('tiago', ...T3.tiago, { e: 'sleep', blink: true, look: 0, chao: true, ...COLO, aceno: 16, lean: -3, ...respira(t, 2), ...f('tiago') }, L);
  pessoa('pedro', ...T3.pedro, { e: 'sleep', blink: true, look: 0, chao: true, ...COLO, aceno: 12, lean: -7, ...respira(t, 3), ...f('pedro') }, L);
}
// Judas e os soldados com tochas (sem armas na mão): formação em volta de (x, z)
const TROPA = [['judas', 0, 0.35], ['g1', -0.72, -0.35], ['g2', 0.72, -0.4], ['g3', -1.35, -1.05], ['g4', 0.05, -1.15], ['g5', 1.4, -1.1]];
function tropa(t, x, z, L, anda, e = 'focus', esc = 1) {
  let n = 0;
  for (const [k, dx, dz] of TROPA) {
    const tem = k !== 'judas' && k !== 'g4', s = k.charCodeAt(k.length - 1);
    pessoa(k, x + dx * esc, z + dz * esc, { e: k === 'judas' ? 'neutral' : e, blink: false, look: 0.6, ...(tem ? { ...TOCHA, armR: 0.3, bendR: -0.3 } : SOLTO), ...(k === 'judas' ? { bolsaCinto: true } : {}), ...(anda ? passo(t, 6, s) : {}) }, L);
    if (tem) { cards[k].m.rotation.set(0, yawDe(cards[k].m), 0); cards[k].m.updateMatrixWorld(); const f = doCartao(k, CHAMA[0], CHAMA[1]); glow(f.x, f.y, f.z + 0.05, 1.1, 0.55); n++; }
  }
  LUZ_TOCHA.position.set(x, 1.1, z + 1.2);
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  for (const k of ['6.2,-5.8', '4.6,-9.5']) OLIV[k].forEach(m => m.visible = true);
  LUA.visible = false; LUA_HALO.visible = false; GLOW_ORA.visible = false; FACHO.visible = false; LUZ_ORA.intensity = 0; LUZ_TOCHA.intensity = 0;
  scene.fog.near = 25; scene.fog.far = 140;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 4.35) {
    // ——— 1 · "depois de cantarem um hino, Jesus sai com o pessoal": os onze e Jesus andando pela trilha à noite, cantando; a câmera chega em Jesus ———
    L = ambiente(AMB.luar);
    const g = (t - 0) * 0.5, x0 = -27 + g;
    camMove(t, 0, 2.6, [x0 + 0.2, 2.6, 11.5], [x0 + 0.2, 1.75, 6.6], [x0 + 0.2, 1.2, 0], [x0 + 0.2, 1.15, 0], 42);
    lua(-0.55, 0.62);
    const canta = t < 2.45;
    const G = [['jesus', 0.2, 1.0], ['pedro', -0.75, 1.05], ['joao', 1.15, 1.0], ['tiago', -1.6, 0.6], ['d1', 2.0, 0.55], ['d2', -0.3, 0.2], ['d3', 0.65, 0.15], ['d4', -1.2, -0.3], ['d5', 1.55, -0.35], ['d6', -2.3, -0.2], ['d7', 2.5, -0.5], ['d8', 0.2, -0.75]];
    G.forEach(([k, dx, z], i) => pessoa(k, x0 + dx, z, { e: canta ? (Math.floor(t * 0.9 + i * 0.37) % 2 ? 'happy' : 'talk') : (k === 'jesus' ? 'sad' : 'neutral'), blink: k === 'jesus' ? false : B(i + 3), look: k === 'jesus' ? 0 : 0.4, ...SOLTO, ...passo(t, 6, i) }, L));
  } else if (t < 5.95) {
    // ——— 2 · "pro jardim do Getsêmani": o horto de oliveiras com luar; o grupo entra pela trilha (já dentro do quadro) ———
    L = ambiente(AMB.luar);
    camMove(t, 4.35, 5.95, [-6.0, 2.4, 10.8], [-5.8, 2.1, 9.2], [-5.3, 1.5, -3], [-5.2, 1.4, -3], 42);
    lua(0.45, 0.6);
    const g = (t - 4.35) * 0.5;
    const G = [['jesus', -5.6, 0.9], ['pedro', -6.4, 1.1], ['joao', -4.9, 1.2], ['tiago', -7.1, 0.7], ['d1', -6.0, 0.3], ['d2', -7.6, 0.2], ['d3', -6.8, -0.1], ['d4', -8.3, 0.6]];
    G.forEach(([k, x, z], i) => pessoa(k, x + g, z, { e: 'neutral', blink: B(i + 3), look: 0.6, ...SOLTO, ...passo(t, 6, i) }, L));
  } else if (t < 7.18) {
    // ——— 3a · "e manda: 'sentem aqui'": Jesus fala com os discípulos e mostra o chão com a palma da mão ———
    L = ambiente(AMB.luar);
    camAt([-6.2, 1.6, 5.4], [-6.2, 1.22, 0], 42);
    lua(-0.5, 0.72);
    pessoa('jesus', -5.75, 0.8, { e: fala(t, 6.0, 7.15, 'falaTriste', 'sad'), blink: false, look: -0.6, armL: 0.3, bendL: -0.3, ...ik(1, 470, 650) }, L);
    [['pedro', -6.55, 0.35], ['d1', -7.3, 0.05], ['tiago', -6.1, -0.6], ['joao', -6.9, -0.75], ['d2', -5.1, -0.4]].forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'neutral', blink: B(i + 4), look: 0.7, ...SOLTO }, L));
  } else if (t < 8.84) {
    // ——— 3b · "vou ali orar": os oito já sentados; Jesus aponta para dentro do horto ———
    L = ambiente(AMB.luar);
    camAt([-7.35, 2.0, 7.6], [-7.35, 0.95, -0.4], 42);
    lua(-0.55, 0.62);
    oitoSentados(t, L, 'neutral');
    const ap = t >= 7.72;
    pessoa('jesus', -6.65, 0.75, { e: fala(t, 7.72, 8.7, 'falaTriste', 'sad'), blink: false, look: 0.9, armL: 0.3, bendL: -0.3, ...(ap ? { armR: 1.65, bendR: -0.1 } : SOLTO) }, L);
  } else if (t < 11.78) {
    // ——— 4 · "mas leva Pedro, Tiago e João junto": Jesus chama com a mão; cada um se levanta e vai até ele na palavra do nome ———
    L = ambiente(AMB.luar);
    camAt([-6.6, 1.65, 10.5], [-6.6, 1.05, 0], 42);
    lua(0.55, 0.65);
    oitoSentados(t, L);
    const acena = Math.max(0, Math.sin((t - 9.2) * 6)) * ease(t, 9.1, 9.3);
    pessoa('jesus', -5.1, 0.55, { e: 'sad', blink: false, look: -0.8, armL: 0.3, bendL: -0.3, armR: 1.2, bendR: -1.0 - 0.6 * acena }, L);
    // os três estavam em pé ATRÁS dos sentados; na palavra do nome cada um contorna e vai até Jesus (nunca parado na frente dos oito)
    for (const [k, t0, x0, z0, x1, z1] of [['pedro', 9.6, -7.4, -1.9, -5.75, 1.25], ['tiago', 10.2, -7.95, -1.95, -6.25, 0.95], ['joao', 10.75, -8.5, -1.9, -5.6, 0.15]]) {
      const k2 = ease(t, t0, t0 + 0.95), anda = t >= t0 && t < t0 + 0.95;
      pessoa(k, lerp(x0, x1, k2), lerp(z0, z1, k2), { e: t >= t0 ? 'sad' : 'neutral', blink: B(k.length), look: 0.8, ...SOLTO, ...(anda ? passo(t, 7, k.length) : {}) }, L);
    }
  } else if (t < 14.01) {
    // ——— 5 · "porque a parada tava pesando real": os quatro entram no horto; Jesus na frente, cabisbaixo ———
    L = ambiente(AMB.luar, AMB.pesado, ease(t, 12.5, 14.0));
    const g = (t - 11.78) * 0.45;
    camAt([-2.25 + g, 1.6, 6.8], [-2.25 + g, 1.15, 0], 42);
    lua(-0.5, 0.66);
    pessoa('jesus', -1.7 + g, 0.4, { e: 'sad', blink: false, look: 0, aceno: 10 * ease(t, 12.6, 13.2), ...SOLTO, ...passo(t, 5) }, L);
    pessoa('pedro', -2.55 + g, -0.2, { e: 'sad', blink: B(2), look: 0.6, ...SOLTO, ...passo(t, 5, 1) }, L);
    pessoa('tiago', -3.2 + g, 0.1, { e: 'sad', blink: B(3), look: 0.6, ...SOLTO, ...passo(t, 5, 2) }, L);
    pessoa('joao', -2.95 + g, -0.85, { e: 'sad', blink: B(4), look: 0.6, ...SOLTO, ...passo(t, 5, 3) }, L);
  } else if (t < 17.06) {
    // ——— 6 · "ele fica tomado de tristeza e angústia": close de Jesus, mão no peito; a luz pesa um pouco ———
    L = ambiente(AMB.pesado);
    camMove(t, 14.01, 17.0, [1.05, 1.55, 3.4], [1.05, 1.55, 3.05], [1.05, 1.3, 0.0], [1.05, 1.3, 0.0], 40);
    lua(-0.55, 0.7, 0.8);
    const ang = t >= 16.0;
    pessoa('jesus', 1.05, 0.0, { e: ang ? 'angustia' : 'sad', blink: false, look: 0, ...PEITO, ...(ang ? PEITO_E : { armL: 0.3, bendL: -0.3 }) }, L);
  } else if (t < 24.28) {
    // ——— 7 · "olha pra eles e solta: 'minha alma tá triste até a morte; fica aqui e vigia comigo'": Jesus fala aos três; eles assentem ———
    L = ambiente(AMB.pesado);
    if (t < 19.4) camAt([0.1, 1.4, 6.8], [0.1, 1.0, 0], 42); else camAt([1.45, 1.5, 3.4], [1.45, 1.25, 0], 40);
    lua(0.55, 0.7);
    const fica = t >= 22.01 && t < 23.2;
    pessoa('jesus', t < 19.4 ? 1.1 : 1.25, 0.0, { e: fala(t, 19.52, 21.5, 'falaAngustia', t < 18.0 ? 'sad' : 'angustia'), blink: false, look: -0.9, ...(fica ? { armL: 0.3, bendL: -0.3, ...ik(1, 470, 660) } : t >= 19.4 && t < 21.6 ? { ...PEITO, armL: 0.3, bendL: -0.3 } : SOLTO), ...(t >= 22.0 ? { e: fala(t, 22.01, 23.6, 'falaTriste', 'sad') } : {}) }, L);
    const sim = (s) => 7 * Math.max(0, Math.sin((t - 22.85 - s) * 7)) * ease(t, 22.85 + s, 23.0 + s) * (1 - ease(t, 23.7 + s, 23.9 + s));
    pessoa('pedro', 0.4, 0.35, { e: t >= 20.4 ? 'sad' : 'neutral', blink: B(2), look: 0.9, ...SOLTO, aceno: sim(0) }, L);
    pessoa('tiago', -0.3, 0.05, { e: t >= 20.4 ? 'sad' : 'neutral', blink: B(3), look: 0.9, ...SOLTO, aceno: sim(0.1) }, L);
    pessoa('joao', -1.0, 0.3, { e: t >= 20.4 ? 'sad' : 'neutral', blink: B(4), look: 0.9, ...MAOS, aceno: sim(0.2) }, L);
  } else if (t < 28.98) {
    // ——— 8 · "juro que dá um nó só de imaginar… aí ele se afasta um pouco": os três sentados, tristes, olham Jesus se afastar entre as oliveiras ———
    L = ambiente(AMB.pesado);
    camAt([-0.6, 1.3, 6.0], [0.4, 0.85, -1.0], 42);
    lua(0.5, 0.72);
    pessoa('joao', ...T3.joao, { e: 'sad', blink: B(4), look: 0.8, chao: true, ...COLO }, L);
    pessoa('tiago', ...T3.tiago, { e: 'sad', blink: B(3), look: 0.8, chao: true, ...COLO }, L);
    pessoa('pedro', ...T3.pedro, { e: 'sad', blink: B(2), look: 0.8, chao: true, ...COLO }, L);
    const k = ease(t, 27.76, 28.98), anda = t >= 27.76;
    pessoa('jesus', lerp(1.7, 3.0, k), lerp(-1.4, -1.7, k), { e: 'sad', blink: false, look: anda ? 0.8 : -0.6, ...SOLTO, ...(anda ? passo(t, 5) : {}) }, L);
  } else if (t < 31.3) {
    // ——— 9 · "cai com o rosto no chão e pede": ao lado da pedra, Jesus de joelhos, curvado até o chão; em "pede" ele levanta o rosto ———
    L = ambiente(AMB.pesado);
    camAt([KX, 2.1, KZ + 2.2], [KX, 0.85, KZ], 42);
    lua(-0.5, 0.62);
    const ergue = ease(t, 30.44, 30.9), cai = 1 - ergue;   // corte em "cai" (28,98): já prostrado; em "pede" (30,44) se ergue
    pessoa('jesus', KX, KZ, { e: 'angustia', blink: false, look: 0, cima: 0.6 * ergue, ajoelhado: true, lean: 0, aceno: 95 * cai,
      ...(cai > 0.5 ? { maosChao: true } : ORA) }, L, 0.03);
  } else if (t < 34.38) {
    // ——— 10 · "'Pai, se der, afasta esse cálice…'": close de Jesus de joelhos, olhando para o alto; gotas de suor na testa ———
    L = ambiente(AMB.pesado);
    camMove(t, 31.3, 34.38, [KX, 1.15, KZ + 2.9], [KX, 1.15, KZ + 2.6], [KX, 0.95, KZ], [KX, 0.95, KZ], 40);
    lua(-0.6, 0.75, 0.7);
    pessoa('jesus', KX, KZ, { e: fala(t, 31.3, 34.1, 'falaAngustia', 'angustia'), blink: false, look: 0, cima: 0.6, ajoelhado: true, ...ORA, suorTesta: ease(t, 32.0, 33.0), lagrima: ease(t, 33.2, 33.9) }, L);
  } else if (t < 37.25) {
    // ——— 11 · "mas não do meu jeito, e sim do teu": uma luz suave desce de cima; o rosto se acalma ———
    L = ambiente(AMB.pesado);
    camMove(t, 34.38, 37.25, [KX + 0.05, 0.9, KZ + 3.8], [KX + 0.05, 0.9, KZ + 3.5], [KX + 0.05, 1.5, KZ], [KX + 0.05, 1.5, KZ], 42);
    lua(0.6, 0.82, 0.6);
    for (const k of ['6.2,-5.8', '4.6,-9.5']) OLIV[k].forEach(m => m.visible = false);
    const paz = t >= 35.85;
    luzOracao(ease(t, 34.4, 36.4));
    pessoa('jesus', KX, KZ, { e: paz ? fala(t, 35.85, 36.9, 'falaSereno', 'sereno') : fala(t, 34.38, 35.5, 'falaAngustia', 'angustia'), blink: false, look: 0, cima: 0.6, ajoelhado: true, ...ORA, suorTesta: 1 - 0.5 * ease(t, 36.0, 37.2), lagrima: paz ? 0 : 1 }, L);
  } else if (t < 38.86) {
    // ——— 12 · "quando ele volta": Jesus volta andando entre as oliveiras ———
    L = ambiente(AMB.pesado);
    camAt([2.2, 1.55, 4.8], [2.2, 1.1, -1], 42);
    lua(0.55, 0.7);
    const k = (t - 37.25) / 1.61;
    pessoa('jesus', lerp(3.4, 1.9, k), lerp(-1.4, -0.9, k), { e: 'sad', blink: false, look: -0.8, ...SOLTO, ...passo(t, 6), suorTesta: 0.5 }, L);
  } else if (t < 40.2) {
    // ——— 13 · "os três tão dormindo": Pedro, Tiago e João dormindo sentados ao pé da oliveira ———
    L = ambiente(AMB.pesado);
    camAt([TX, 1.0, TZ + 4.3], [TX, 0.72, TZ], 42);
    lua(0.55, 0.78, 0.7);
    tresDormindo(t, L);
  } else if (t < 43.76) {
    // ——— 14 · "e ele encara Pedro tipo: 'não deu nem uma hora?'": Jesus em pé ao lado de Pedro, que acorda assustado ———
    L = ambiente(AMB.pesado);
    camAt([TX + 0.35, 1.35, TZ + 6.2], [TX + 0.35, 0.95, TZ], 42);
    lua(0.55, 0.7);
    const acorda = t >= 41.2;
    tresDormindo(t, L, k => k === 'pedro' && acorda ? { e: t < 42.0 ? 'surprised' : 'sad', blink: false, aceno: t < 42.0 ? 0 : 8, lean: 0, look: 0.9 } : {});
    pessoa('jesus', TX + 1.15, TZ - 0.25, { e: fala(t, 42.12, 43.5, 'falaTriste', 'sad'), blink: false, look: -0.9, ...SOLTO, ...(t >= 42.1 ? { armL: 0.3, bendL: -0.3, ...ik(1, 460, 560) } : {}) }, L);
  } else if (t < 46.84) {
    // ——— 15 · "vigiem e orem… o espírito até quer": Jesus em plano médio: mãos postas em "orem", mão no peito em "espírito" ———
    L = ambiente(AMB.pesado);
    camMove(t, 43.76, 46.8, [TX + 1.15, 1.55, TZ + 3.0], [TX + 1.15, 1.55, TZ + 2.75], [TX + 1.15, 1.3, TZ - 0.25], [TX + 1.15, 1.3, TZ - 0.25], 40);
    lua(-0.55, 0.72, 0.7);
    const pose = t < 44.8 ? ABRE : t < 45.74 ? ORA : { ...PEITO, armL: 0.3, bendL: -0.3 };
    pessoa('jesus', TX + 1.15, TZ - 0.25, { e: fala(t, 43.76, 46.7, 'falaTriste', 'sad'), blink: false, look: -0.4, ...pose }, L);
  } else if (t < 48.19) {
    // ——— 16 · "mas o corpo é fraco": os três bocejando, olhos pesados, cabeças caindo ———
    L = ambiente(AMB.pesado);
    camAt([TX, 1.0, TZ + 4.3], [TX, 0.72, TZ], 42);
    lua(0.55, 0.78, 0.7);
    const cai = ease(t, 47.4, 48.1);
    pessoa('joao', ...T3.joao, { e: cai > 0.5 ? 'sleep' : 'tired', blink: false, look: 0, chao: true, ...COLO, aceno: 14 * cai, lean: 6 * cai }, L);
    pessoa('tiago', ...T3.tiago, { e: 'boceja', blink: false, look: 0, chao: true, ...ROSTO, ...respira(t, 2) }, L);
    pessoa('pedro', ...T3.pedro, { e: 'tired', blink: false, look: 0, chao: true, ...COLO, aceno: 6 + 6 * cai, lean: -4 * cai }, L);
  } else if (t < 50.25) {
    // ——— 17 · "ele repete isso mais duas vezes": plano alto do horto; Jesus volta para a pedra; a lua já mais baixa ———
    L = ambiente(AMB.pesado);
    camMove(t, 48.19, 50.25, [0.3, 5.4, 10.5], [3.3, 5.4, 11.8], [0.3, 0.5, -1.0], [3.5, 0.5, -1.0], 42);
    lua(-0.55, 0.62);
    tresDormindo(t, L);
    const k = ease(t, 48.3, 50.2);
    pessoa('jesus', lerp(1.9, KX - 0.15, k), lerp(-0.6, KZ, k), { e: 'sad', blink: false, look: 0.8, ...SOLTO, ...passo(t, 5) }, L);
  } else if (t < 52.26) {
    // ——— 18 · "ora de novo": a segunda oração, de joelhos junto à pedra ———
    L = ambiente(AMB.pesado);
    camMove(t, 50.25, 52.26, [KX - 1.0, 1.25, KZ + 3.2], [KX - 0.9, 1.2, KZ + 3.0], [KX + 0.15, 0.95, KZ], [KX + 0.15, 0.95, KZ], 42);
    lua(-0.45, 0.72, 0.8);
    pessoa('jesus', KX, KZ, { e: 'angustia', blink: false, look: 0.3, cima: 0.6, ajoelhado: true, ...ORA, suorTesta: 1 }, L);
  } else if (t < 54.77) {
    // ——— 19 · "volta, encontra geral apagado": Jesus chega e encontra os três dormindo de novo ———
    L = ambiente(AMB.pesado);
    camAt([TX + 0.35, 1.35, TZ + 6.2], [TX + 0.35, 0.95, TZ], 42);
    lua(0.55, 0.7);
    tresDormindo(t, L);
    const k = ease(t, 52.26, 53.2), anda = t < 53.2;
    pessoa('jesus', lerp(TX + 2.3, TX + 1.15, k), TZ - 0.25, { e: t >= 53.05 ? 'sad' : 'neutral', blink: false, look: -0.9, ...SOLTO, ...(anda ? passo(t, 6) : {}), aceno: 8 * ease(t, 53.6, 54.2) }, L);
  } else if (t < 56.29) {
    // ——— 20 · "os olhos pesados": close de Pedro, as pálpebras pesando e a cabeça caindo ———
    L = ambiente(AMB.pesado);
    const [px, pz] = T3.pedro;
    camAt([px + 0.05, 0.9, pz + 2.4], [px + 0.05, 0.78, pz], 40);
    lua(0.6, 0.78, 0.6);
    const cai = ease(t, 55.4, 56.1);
    pessoa('pedro', px, pz, { e: cai > 0.6 ? 'sleep' : 'tired', blink: false, look: 0, chao: true, ...COLO, aceno: 4 + 12 * cai, lean: -4 * cai }, L);
  } else if (t < 59.53) {
    // ——— 21 · "e ele ficando cada vez mais sozinho naquele peso": Jesus de joelhos sozinho na pedra; a câmera recua e sobe ———
    L = ambiente(AMB.pesado);
    camMove(t, 56.29, 59.5, [KX - 0.1, 1.25, KZ + 2.7], [KX - 0.6, 3.6, KZ + 8.5], [KX + 0.2, 0.95, KZ], [KX + 0.2, 1.4, KZ - 1.0], 42);
    lua(-0.4, 0.66);
    pessoa('jesus', KX, KZ, { e: 'angustia', blink: false, look: 0, cima: 0.3, ajoelhado: true, ...ORA, suorTesta: 1, aceno: 10 }, L);
    tresDormindo(t, L);
    oitoSentados(t, L, 'sleep');
  } else if (t < 63.4) {
    // ——— 22 · "na terceira volta ele já fala: 'ainda dormem?'": Jesus em pé diante dos três ainda dormindo ———
    L = ambiente(AMB.pesado);
    camAt([TX + 0.35, 1.35, TZ + 6.2], [TX + 0.35, 0.95, TZ], 42);
    lua(0.55, 0.7);
    const acorda = t >= 62.8;
    tresDormindo(t, L, k => acorda ? { e: 'surprised', blink: false, aceno: 0, lean: 0, look: 0.8 } : {});
    const k = ease(t, 59.53, 60.6), anda = t < 60.6;
    pessoa('jesus', lerp(TX + 2.3, TX + 1.15, k), TZ - 0.25, { e: fala(t, 61.76, 62.9, 'falaFocus', 'sad'), blink: false, look: -0.9, ...(anda ? { ...SOLTO, ...passo(t, 6) } : t >= 61.7 ? { armL: 0.3, bendL: -0.3, armR: 0.75, bendR: -0.7 } : SOLTO) }, L);
  } else if (t < 64.95) {
    // ——— 23 · "chegou a hora…": close de Jesus, firme; ele olha para o lado de onde vem uma luz quente ———
    L = ambiente(AMB.pesado, AMB.tochas, ease(t, 64.0, 65.0) * 0.4);
    camAt([TX + 1.15, 1.55, TZ + 2.7], [TX + 1.15, 1.32, TZ - 0.25], 40);
    lua(0.6, 0.75, 0.7);
    { const o = ease(t, 64.2, 64.9); if (o > 0) { const d = V3(-0.95, -0.05, 0.5).unproject(cam).sub(cam.position).normalize(); const q = cam.position.clone().addScaledVector(d, 2.2); glow(q.x, q.y, q.z, 1.6, 0.55 * o); } }
    pessoa('jesus', TX + 1.15, TZ - 0.25, { e: fala(t, 63.4, 64.4, 'falaFocus', 'focus'), blink: false, look: t >= 64.2 ? -1 : 0, ...SOLTO }, L);
  } else if (t < 66.68) {
    // ——— 24 · "quem me trai tá chegando": entre as oliveiras, Judas na frente e os soldados com tochas, vindo devagar ———
    L = ambiente(AMB.tochas);
    camAt([-8.4, 1.45, 6.6], [-11.6, 1.1, 0.0], 42);
    lua(0.5, 0.75);
    const k = (t - 64.95) / 1.73;
    tropa(t, lerp(-12.9, -11.6, k), lerp(0.2, 0.6, k), L, true);
    LUZ_TOCHA.intensity = 1.4;
  } else if (t < 70.4) {
    // ——— 25 · "e é aquele segundo em que dá pra sentir o mundo virando": os três já de pé, com medo; Jesus na frente, calmo; a câmera gira devagar ———
    const k = ease(t, 66.68, 70.4);
    L = ambiente(AMB.pesado, AMB.tochas, 0.5 + 0.3 * k);
    const a = lerp(-0.18, 0.2, k), cx = TX + 0.7, cz = TZ - 0.2, r = 5.4;
    camAt([cx + Math.sin(a) * r, 1.6, cz + Math.cos(a) * r], [cx, 1.15, cz], 42);
    lua(0.55, 0.72);
    pessoa('jesus', TX + 1.35, TZ + 0.45, { e: 'focus', blink: false, look: -1, ...SOLTO }, L);
    pessoa('pedro', TX + 0.45, TZ - 0.25, { e: 'medo', blink: false, look: -1, ...PEITO, armL: 0.3, bendL: -0.3 }, L);
    pessoa('tiago', TX - 0.2, TZ - 0.6, { e: 'medo', blink: false, look: -1, ...ROSTO }, L);
    pessoa('joao', TX + 0.95, TZ - 0.9, { e: 'surprised', blink: false, look: -1, ...SOLTO }, L);
    // as tochas ao longe, à esquerda, chegando
    for (let i = 0; i < 4; i++) { const x = lerp(-6.4, -5.2, k) + i * 0.75, z = -2.6 - (i % 2) * 0.8; glow(x, 1.35 + (i % 2) * 0.1, z, 1.2, 0.6); }
    LUZ_TOCHA.position.set(-4.0, 2.0, -1.5); LUZ_TOCHA.intensity = 0.8 + 0.6 * k;
  } else if (t < 74.7) {
    // ——— 26 · "o que me quebra é ver essa mistura de medo e entrega": close de Jesus: em "medo" uma lágrima; em "entrega" o rosto em paz e as mãos abertas ———
    L = ambiente(AMB.pesado, AMB.tochas, 0.6);
    camMove(t, 70.4, 74.7, [TX + 1.35, 1.55, TZ + 3.5], [TX + 1.35, 1.55, TZ + 3.15], [TX + 1.35, 1.3, TZ + 0.45], [TX + 1.35, 1.32, TZ + 0.45], 40);
    lua(0.62, 0.75, 0.7);
    const medo = t >= 72.94, entrega = t >= 73.62;
    pessoa('jesus', TX + 1.35, TZ + 0.45, { e: entrega ? 'sereno' : medo ? 'angustia' : 'sad', blink: false, look: -0.3, cima: entrega ? 0.4 : 0, ...(entrega ? PALMA : ORA), lagrima: entrega ? 0.5 : medo ? 1 : 0, suorTesta: 0.4 }, L);
  } else {
    // ——— 27 · "como se ele estivesse tremendo por dentro e mesmo assim indo em frente": Jesus parado, trêmulo, depois anda ao encontro das tochas; os três atrás ———
    L = ambiente(AMB.tochas);
    camAt([-1.0, 1.35, 8.0], [-1.2, 1.15, -1], 42);
    lua(0.55, 0.72);
    const treme = t >= 75.7 && t < 77.3 ? Math.sin(t * 50) * 0.006 : 0;
    const k = ease(t, 77.3, 79.25), anda = t >= 77.3;
    pessoa('jesus', lerp(-0.85, -1.9, k) + treme, lerp(1.5, 0.2, k), { e: anda ? 'sereno' : 'focus', blink: false, look: -1, ...(anda ? { ...SOLTO, ...passo(t, 4.5) } : ORA) }, L);
    pessoa('pedro', 0.05, 0.45, { e: 'medo', blink: false, look: -1, ...PEITO, armL: 0.3, bendL: -0.3 }, L);
    pessoa('tiago', 0.45, -0.3, { e: 'medo', blink: false, look: -1, ...ROSTO }, L);
    pessoa('joao', -0.4, -0.35, { e: 'sad', blink: false, look: -1, ...MAOS }, L);
    tropa(t, -2.3, -3.0, L, false, 'focus', 0.62);
    LUZ_TOCHA.intensity = 1.4;
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
