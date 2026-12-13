// 034 · O caminho de Emaús — estilo Cartoon 3D. Sem texto, letras ou números. Anjos = silhuetas de luz sem rosto.
// Para todas as idades: a morte de Jesus só como três cruzes em silhueta, de longe; Jesus some com um brilho suave em rampa (sem clarão).
// Sem pisca-pisca: a luz muda de forma contínua. Linha do tempo = narração (031_caminho-emaus.mp3, 76,64 s).
// Lugares: a estrada de Emaús (x = 0, Jerusalém ao longe em (-110, -50)), a casa em Emaús por fora (x = 200), a sala da casa (x = 400),
// o Gólgota em lembrança (x = -200) e o jardim do túmulo vazio (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 76.64;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);
const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
// [026] noite = chão e cenário escuros também: todo material toon do cenário guarda a cor base e é tingido por tingir(k)
const TOONS = [];
const toon = (color, extra = {}) => { const m = new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra }); TOONS.push([m, m.color.clone()]); return m; };
const _tc = new THREE.Color();
function tingir(k) { _tc.set(mixc('#ffffff', '#4a5488', k)); for (const [m, c] of TOONS) m.color.copy(c).multiply(_tc); }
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
const nuvMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 25; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400, -400][i % 5];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 5 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// estrelas e lua (só à noite; acesas desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
for (let i = 0; i < 60; i++) add(ESTRELAS, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 3) * 0.35, 6), new THREE.MeshBasicMaterial({ color: '#fff8e0', fog: false, transparent: true, opacity: 0.85 })), (rnd(i) - 0.5) * 220, 22 + rnd(i * 7) * 60, -140 - rnd(i * 5) * 20, 0);

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const terraTx = () => { const t = textura('#d8bf8a', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(30, 1); return t; };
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
const pedraTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1);
const JANELA_MAT = new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false });

// Jerusalém ao longe (de 031-domingo-ramos), montada num grupo para poder virar de frente para a estrada; janelinhas acesas à noite
const JER_JAN = [];
function jerusalemLonge(G, s = 1) {
  const a = (m, x, y, z, th) => add(G, m, x, y, z, th);
  const mound = a(new THREE.Mesh(esfera(40 * s, 30, 14), toon('#c8a87a')), 0, -26 * s, -6 * s, 0.0); mound.scale.set(1.5, 0.9, 0.6);
  a(new THREE.Mesh(box(56 * s, 6 * s, 2 * s), toon('#d8bf90', { map: pedraTx })), 0, 6 * s, 0, 0.08);
  for (let i = 0; i < 8; i++) a(new THREE.Mesh(box(3.4 * s, 9 * s, 3.4 * s), toon('#dcc498')), -26 * s + i * 7.4 * s, 7.5 * s, 0.4 * s, 0.08);
  for (let i = 0; i < 9; i++) a(new THREE.Mesh(box(1.4 * s, 1.2 * s, 2.4 * s), toon('#c8ac7c')), -24 * s + i * 6 * s, 9.6 * s, 0, 0.05);
  for (let i = 0; i < 18; i++) { const x = -26 * s + i * 3.1 * s + rnd(i) * s, h = (3 + rnd(i * 5) * 4) * s, z = -(4 + rnd(i * 3) * 6) * s;
    a(new THREE.Mesh(box(2.8 * s, h, 2.8 * s), toon(['#f2e8d4', '#e6dcc4', '#efe4cc'][i % 3])), x, 8 * s + h / 2, z, 0.06);
    JER_JAN.push(a(new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 1.1 * s), JANELA_MAT), x - 0.4 * s, 8 * s + h * 0.6, z + 1.45 * s, 0)); }
  a(new THREE.Mesh(box(22 * s, 4 * s, 12 * s), toon('#e8dcc0')), 6 * s, 10 * s, -8 * s, 0.07);
  a(new THREE.Mesh(box(9 * s, 12 * s, 8 * s), toon('#fbf6ea')), 6 * s, 18 * s, -9 * s, 0.08);
  a(new THREE.Mesh(box(9.6 * s, 1.0 * s, 8.6 * s), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), 6 * s, 24.5 * s, -9 * s, 0.06);
  for (let i = 0; i < 8; i++) JER_JAN.push(a(new THREE.Mesh(new THREE.PlaneGeometry(1.0 * s, 1.2 * s), JANELA_MAT), -24 * s + i * 7 * s, 4.2 * s, 1.05 * s, 0));
}

// ——— A ESTRADA DE EMAÚS (x = 0): estrada de terra ao longo de x, oliveiras, colinas; Jerusalém ao longe, no fim da estrada ———
const MX = 0;
const JER = new THREE.Group(); scene.add(JER);
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: chaoTx('#c8b880', 60) })), MX, 0, -40, 0);
  add(scene, new THREE.Mesh(box(200, 0.07, 2.6), toon('#ffffff', { map: terraTx() })), MX, 0.005, 0, 0);
  for (let i = 0; i < 26; i++) { const x = -60 + i * 4.6 + rnd(i) * 2, z = -3.6 - rnd(i * 3) * 6; oliveira(MX + x, z, 0.9 + rnd(i * 5) * 0.4); }
  for (let i = 0; i < 30; i++) arbusto(MX - 60 + i * 4 + rnd(i * 2) * 2, -2.1 - rnd(i) * 0.6, 0.6 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 16; i++) rocha(MX - 50 + i * 7 + rnd(i) * 3, -2.4 - rnd(i * 9) * 2, 0.3 + rnd(i * 5) * 0.25, i, 0.6);
  for (let i = 0; i < 12; i++) arbusto(MX - 40 + i * 7 + rnd(i * 6) * 2, 3.6 + rnd(i) * 3, 0.7);
  for (let i = 0; i < 8; i++) { const x = -90 + i * 26, r = 14 + rnd(i * 4) * 8; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8ac78', '#aca06c', '#c0b080'][i % 3])), MX + x, -r * 0.55, -62 - rnd(i) * 12, 0.06).scale.set(1.5, 0.9, 1); }
  jerusalemLonge(JER, 0.9); JER.position.set(MX - 110, 0, -50); JER.rotation.y = 1.17;
}

// ——— A CASA EM EMAÚS, por fora (x = 200): a casa com a porta aberta e acesa, vizinhança, a estrada passando na frente ———
const EX = 200, EZF = -1.6;   // frente da casa em z = EZF (todos ficam em z >= EZF + 0.9)
const PORTA_LUZ = new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false });
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#c8b880', 40) })), EX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 0.07, 2.4), toon('#ffffff', { map: terraTx() })), EX, 0.005, 0.5, 0);
  add(scene, new THREE.Mesh(box(4.8, 3.0, 3.4), toon('#ead8b4', { map: barro })), EX + 0.6, 1.5, EZF - 1.7, 0.05);
  add(scene, new THREE.Mesh(box(5.0, 0.22, 3.6), toon('#b8925a')), EX + 0.6, 3.1, EZF - 1.7, 0.03);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.4, 6), toon('#6a4628')), EX - 1.6 + i * 0.9, 2.8, EZF + 0.1, 0.012).rotation.x = Math.PI / 2;
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.85), PORTA_LUZ), EX - 0.6, 0.93, EZF + 0.015, 0);   // o vão da porta, aceso por dentro
  add(scene, new THREE.Mesh(box(1.15, 0.14, 0.14), toon('#7a5232')), EX - 0.6, 1.92, EZF + 0.05, 0.02);
  const folha = add(scene, new THREE.Mesh(box(0.08, 1.85, 0.9), toon('#6a4428')), EX - 1.1, 0.93, EZF + 0.48, 0.02);   // a folha da porta, aberta para fora
  folha.rotation.y = 0.15;
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), PORTA_LUZ), EX + 1.6, 1.85, EZF + 0.015, 0);
  add(scene, new THREE.Mesh(box(0.9, 0.1, 0.12), toon('#7a5232')), EX + 1.6, 1.5, EZF + 0.06, 0.02);
  for (const [x, z, w, h, c] of [[-6.5, -6.5, 4, 3.4, '#efe4cc'], [6.8, -6.2, 4.2, 3.0, '#e6dcc4'], [-2.5, -10, 4, 4.2, '#f2e8d4'], [3.6, -11, 4.4, 3.8, '#efe4cc'], [11, -9, 4, 3.2, '#e6dcc4'], [-11, -9.5, 4, 3.6, '#f2e8d4']]) casa(EX + x, z, w, h, w * 0.8, c);
  palmeira(EX + 4.4, -3.4, 4.2); oliveira(EX - 4.6, -3.6, 1.1); arbusto(EX + 3.0, -2.0, 0.7); arbusto(EX - 3.2, -2.1, 0.6);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 22, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8ac78', '#aca06c', '#c0b080'][i % 3])), EX + x, -r * 0.55, -45 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}
const LUZ_PORTA = new THREE.PointLight('#ffb860', 0, 5, 1.2); LUZ_PORTA.position.set(EX - 0.6, 1.2, EZF + 0.8); scene.add(LUZ_PORTA);

// ——— A SALA DA CASA (x = 400): paredes, teto, janela, mesa curta com Jesus à cabeceira e os dois discípulos dos lados ———
const SX = 400, MH = 0.56, MZ0 = -2.3, MZ1 = -0.3, MW = 0.8;
const SEAT = { jesus: [0, -2.5], cleopas: [-0.62, -1.9], amigo: [0.62, -1.9] };
let JANELA_SALA;
const PAO = new THREE.Group(); scene.add(PAO);
{
  const parede = textura('#d8bc90', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,110,70'},${.05 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(8, 0.06, 12), toon('#ffffff', { map: chaoTx('#9a7a58', 6) })), SX, 0.0, 0, 0);
  add(scene, new THREE.Mesh(box(5.6, 3.2, 0.3), toon('#ffffff', { map: parede })), SX, 1.6, -3.75, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 3.2, 10), toon('#ffffff', { map: parede })), SX + s * 2.65, 1.6, 1.2, 0.04);
  add(scene, new THREE.Mesh(box(5.6, 0.2, 10), toon('#7a5a3a')), SX, 3.2, 1.2, 0.03);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(5.6, 0.16, 0.2), toon('#5a3a24')), SX, 3.04, -3.2 + i * 2.0, 0.02);
  // a janela com o céu lá fora (fim de tarde → noite)
  add(scene, new THREE.Mesh(box(1.1, 1.1, 0.1), toon('#6a4a30')), SX + 1.35, 1.95, -3.58, 0.03);
  JANELA_SALA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.88), new THREE.MeshBasicMaterial({ color: '#3a3a70', fog: false })), SX + 1.35, 1.95, -3.52, 0);
  add(scene, new THREE.Mesh(box(0.06, 0.88, 0.04), toon('#6a4a30')), SX + 1.35, 1.95, -3.5, 0);
  // nicho com lamparina, jarro no canto
  add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), SX - 1.35, 1.7, -3.52, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), SX - 1.35, 1.8, -3.48, 0.012).scale.set(1.5, 0.6, 1);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX - 1.28, 1.88, -3.48, 0);
  add(scene, new THREE.Mesh(cil(0.16, 0.22, 0.6, 14), toon('#b0703a')), SX - 2.05, 0.3, -3.2, 0.02);
  // tapete, almofada de cada um
  add(scene, new THREE.Mesh(box(2.2, 0.03, 2.6), toon('#a84a3a')), SX, 0.03, -1.6, 0);
  for (const k of ['jesus', 'cleopas', 'amigo']) add(scene, new THREE.Mesh(box(0.6, 0.08, 0.5), toon('#3a6a8a')), SX + SEAT[k][0], 0.07, SEAT[k][1] - 0.05, 0.01);
  // a mesa (baixa, comprida no sentido da câmera)
  const mz = (MZ0 + MZ1) / 2, ml = MZ1 - MZ0;
  add(scene, new THREE.Mesh(box(MW, 0.07, ml), toon('#8a5a34')), SX, MH - 0.035, mz, 0.03);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(scene, new THREE.Mesh(box(0.07, MH - 0.07, 0.07), toon('#6a4228')), SX + dx * (MW / 2 - 0.06), (MH - 0.07) / 2, mz + dz * (ml / 2 - 0.08), 0.02);
  add(scene, new THREE.Mesh(box(MW - 0.08, 0.01, ml - 0.08), toon('#f2ead8')), SX, MH + 0.005, mz, 0);
  // pequenos: dois copos, a lamparina com chama, um pratinho
  for (const [x, z] of [[-0.2, -0.85], [0.2, -0.85]]) add(scene, new THREE.Mesh(cil(0.04, 0.035, 0.1, 12), toon('#b0703a')), SX + x, MH + 0.055, z, 0.01);
  add(scene, new THREE.Mesh(esfera(0.055, 10, 8), toon('#a8582a')), SX, MH + 0.03, -0.6, 0.01).scale.set(1.5, 0.6, 1);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), SX + 0.06, MH + 0.09, -0.6, 0);
  add(scene, new THREE.Mesh(cil(0.11, 0.09, 0.025, 16), toon('#d8c8a8')), SX, MH + 0.015, -2.05, 0.01);
  // o pão redondo no pratinho, perto de Jesus
  add(PAO, new THREE.Mesh(esfera(0.1, 14, 10), toon('#d89a4a')), 0, 0, 0, 0.012).scale.set(1.15, 0.55, 1.15);
  PAO.position.set(SX, MH + 0.06, -2.05);
}
const LAMPS = [[SX, 1.1, -0.6], [SX - 1.35, 2.1, -2.4]].map(([x, y, z], i) => { const l = new THREE.PointLight('#ffb860', 0, i ? 9 : 6, 1.2); l.position.set(x, y, z); scene.add(l); return l; });

// ——— GÓLGOTA (x = -200), em lembrança: o monte com três cruzes, só silhuetas escuras, sempre de longe (padrão de 026) ———
const GX = -200, GZ = -50;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#a89a70', 40) })), GX, 0, -20, 0);
  const monte = add(scene, new THREE.Mesh(esfera(30, 40, 20), toon('#8a7a5c')), GX, 0, GZ, 0.0); monte.scale.set(1.6, 0.4, 0.9);
  const sil = new THREE.MeshBasicMaterial({ color: '#221a26', fog: false });
  for (const [dx, h] of [[-6.5, 4.4], [0, 5.2], [6.5, 4.4]]) {
    const y0 = 12 * Math.sqrt(1 - (dx / 48) ** 2) - 0.3, x = GX + dx, z = GZ;
    add(scene, new THREE.Mesh(box(0.34, h, 0.34), sil), x, y0 + h / 2, z, 0);
    add(scene, new THREE.Mesh(box(h * 0.6, 0.3, 0.3), sil), x, y0 + h * 0.76, z, 0);
    add(scene, new THREE.Mesh(esfera(0.24, 14, 10), sil), x, y0 + h * 0.76 + 0.32, z + 0.18, 0);
    add(scene, new THREE.Mesh(cil(0.26, 0.2, 1.5, 10), sil), x, y0 + h * 0.76 - 0.6, z + 0.18, 0);
  }
  for (let i = 0; i < 9; i++) rocha(GX - 12 + i * 3 + rnd(i) * 1.5, -6 - rnd(i * 3) * 6, 0.5 + rnd(i * 5) * 0.5, i, 0.6);
  for (let i = 0; i < 6; i++) arbusto(GX - 9 + i * 3.6, -2 - rnd(i) * 3, 0.7);
}

// ——— O JARDIM DO TÚMULO (x = -400), em lembrança: paredão de pedra, a boca aberta, a pedra redonda rolada de lado, o banco vazio (de 026) ———
const CX = -400, CZ = -2.2, BW = 2.2, BH = 2.4, PR = 1.5;
const PEDRA = new THREE.Group(); scene.add(PEDRA);
let LAMP_T, FUNDO;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b8b07a', 40) })), CX, 0, -20, 0);
  const rochaTx = textura('#b89a70', g => { for (let i = 0; i < 260; i++) { g.fillStyle = rnd(i) > .5 ? 'rgba(120,90,60,.25)' : 'rgba(230,210,170,.25)'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 26, 6 + rnd(i * 2) * 12, rnd(i * 9) * 3, 0, 7); g.fill(); } }, 1);
  const rm = toon('#ffffff', { map: rochaTx }), rm2 = toon('#c8ac80', { map: rochaTx });
  const lado = 5;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, BH, 1.2), rm), CX + s * (BW / 2 + lado / 2), BH / 2, CZ - 0.6, 0.05);
  add(scene, new THREE.Mesh(box(BW + 2 * lado, 4.4 - BH, 1.24), rm), CX, BH + (4.4 - BH) / 2, CZ - 0.58, 0.04);
  for (const [x, y, z, r] of [[-4.2, 4.4, -1.6, 2.2], [-1.6, 4.8, -2.2, 2.0], [1.4, 4.9, -2.0, 2.3], [4.0, 4.2, -1.4, 2.0], [-6.4, 2.6, -1.0, 2.0], [6.6, 2.4, -1.2, 2.1], [0, 6.0, -4, 3.0], [-3, 6.2, -5, 3.0], [3.4, 5.8, -5, 3.0]])
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), rm2), CX + x, y, CZ + z, 0.05).scale.set(1, 0.7, 0.7);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, BH, 3), toon('#7a5a40')), CX + s * (BW / 2 + 0.1), BH / 2, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.2, 3), toon('#6a4a34')), CX, BH + 0.1, CZ - 2.6, 0);
  FUNDO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(BW + 0.4, BH + 0.4), new THREE.MeshBasicMaterial({ color: '#1e140e' })), CX, BH / 2, CZ - 4.0, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.04, 3), toon('#8a6a4a')), CX, 0.06, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(box(BW - 0.1, 0.55, 0.9), toon('#a89478')), CX, 0.28, CZ - 3.45, 0.03);
  add(scene, new THREE.Mesh(box(0.95, 0.14, 0.55), toon('#fbf8ee')), CX - 0.35, 0.63, CZ - 3.4, 0.02);
  add(scene, new THREE.Mesh(box(0.95, 0.1, 0.5), toon('#efe8d8')), CX - 0.35, 0.75, CZ - 3.4, 0.02);
  add(scene, new THREE.Mesh(box(0.4, 0.12, 0.32), toon('#fbf8ee')), CX + 0.6, 0.62, CZ - 3.4, 0.02);
  LAMP_T = new THREE.PointLight('#ffd890', 0, 7, 1.0); LAMP_T.position.set(CX, 1.6, CZ - 2.4); scene.add(LAMP_T);
  const pt = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#a89a88'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(60,50,45,.6)'; g.lineWidth = 9;
    g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 40, 0, 7); g.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.beginPath(); g.moveTo(128 + Math.cos(a) * 44, 128 + Math.sin(a) * 44); g.lineTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.stroke(); }
    return tex(c); })();
  const disco = new THREE.CylinderGeometry(PR, PR, 0.5, 40); disco.rotateX(Math.PI / 2);
  add(PEDRA, new THREE.Mesh(disco, [toon('#9a8c7a'), toon('#ffffff', { map: pt }), toon('#ffffff', { map: pt })]), 0, 0, 0, 0.05);
  add(scene, new THREE.Mesh(box(8, 0.12, 0.7), toon('#a89478')), CX + 1.5, 0.06, CZ + 0.3, 0.02);
  for (const [x, z] of [[-8, 1], [8.5, 0.5], [-11, -1]]) palmeira(CX + x, CZ + z, 4.4);
  for (let i = 0; i < 16; i++) { const x = CX - 9 + rnd(i * 3) * 4, z = 1 + rnd(i * 7) * 2.5; add(scene, new THREE.Mesh(cil(0.012, 0.012, 0.3, 4), toon('#4a7a3a')), x, 0.15, z, 0); add(scene, new THREE.Mesh(esfera(0.07, 8, 6), toon(['#f2f0f6', '#e8d040', '#d88aa8'][i % 3])), x, 0.32, z, 0.01); }
  oliveira(CX - 9.6, -2.6, 1.2); oliveira(CX - 16, -2.4, 1.2); oliveira(CX - 12, -4.6, 1.1);
  for (let i = 0; i < 8; i++) { const x = -40 + i * 12, r = 10 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8a478', '#ac986c'][i % 2])), CX + x, -r * 0.55, -36 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}
const PEDRA_ABRE = CX + BW / 2 + PR + 0.05;
PEDRA.position.set(PEDRA_ABRE, PR, CZ + 0.3); PEDRA.rotation.set(0, 0, 0);

const GLOWS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const JESUS = { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' };
const ELENCO = {
  jesus: JESUS,
  jesusV: { ...JESUS, capuz: '#a89070' },   // na estrada: com o capuz de viajante (eles não o reconhecem)
  cleopas: { pele: '#d0a07a', manto: '#7a8a4a', faixa: '#4a5226', cabelo: '#3a2a1a', estilo: 'curto', barba: '#3a2a1a' },
  amigo: { pele: '#e2b48c', manto: '#4a6a9a', faixa: '#e8d8b0', cabelo: '#5a3a22', estilo: 'curto' },
  madalena: { pele: '#e2b48c', manto: '#8a3a5a', barra: '#f2e6c8', faixa: '#5a2238', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c86a8a', cilios: true },
  mulher2: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  mulher3: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  anjo1: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo2: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const HD = { jesus: 2, jesusV: 2, cleopas: 2, amigo: 2, madalena: 1.5, mulher2: 1.3, mulher3: 1.3, anjo1: 1, anjo2: 1 };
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
const poe = (k, x, z) => cards[k].m.position.set(x, 0, z);
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), u = 0.002 * m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
// à mesa, Jesus fica mais longe que os dois: o cartão dele cresce na razão das distâncias, para os três terem o mesmo tamanho na tela
function jesusIgual() { const d = k => Math.hypot(cam.position.x - (SX + SEAT[k][0]), cam.position.z - SEAT[k][1]); cards.jesus.m.scale.setScalar(d('jesus') / d('cleopas')); }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
// correr: passo rápido, corpo inclinado para a frente, braços balançando (dir = -1 correndo para a esquerda)
const corre = (t, ph = 0, dir = -1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 7 * dir, armL: 0.55 + 0.45 * s, bendL: -1.5, armR: 0.55 - 0.45 * s, bendR: -1.5 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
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
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };   // palma aberta, para cima, de lado
const maoAte = (k, side, Wp, sentado = false) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - (sentado ? 150 : 0)); };
// fala: boca abrindo e fechando (expressão combinada: só a boca anima)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
const lua = (dx = -14, dz = 0, y = 26) => { LUA.visible = true; LUA.position.set(cam.position.x + dx, y, cam.position.z - 135 + dz); };
const estrelas = () => { ESTRELAS.visible = true; ESTRELAS.position.set(cam.position.x, 0, cam.position.z); };

const AMB = {
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#8a7458', hi: 2.25, kc: '#ffdcb0', ki: 1.95, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  crepusc: { top: '#2e3068', hor: '#e8906a', hs: '#f2dcd0', hg: '#5a4a50', hi: 2.05, kc: '#ffbc90', ki: 1.55, luz: '#f8e8de', fog: '#a87a78', nuv: '#e0a090' },
  noite: { top: '#0e1638', hor: '#34426e', hs: '#c4cae8', hg: '#3a3446', hi: 1.9, kc: '#d8dcf4', ki: 1.25, luz: '#eeeaf0', fog: '#1e2850', nuv: '#3a4468' },
  lembra: { top: '#4a3058', hor: '#d89a80', hs: '#d8b8b0', hg: '#3a3038', hi: 1.6, kc: '#d89a80', ki: 1.0, luz: '#e8d8d0', fog: '#c08070', nuv: '#9a7080' },
  sombrio: { top: '#2a2440', hor: '#8a5a5a', hs: '#c8b0b0', hg: '#3a3038', hi: 1.6, kc: '#d89a80', ki: 1.0, luz: '#e8d8d0', fog: '#5a4048', nuv: '#7a6070' },
  aurora: { top: '#5a6ac0', hor: '#ffc89a', hs: '#fff0e4', hg: '#8a7068', hi: 2.3, kc: '#ffd0a0', ki: 1.9, luz: '#fff4ea', fog: '#f0c8b0', nuv: '#fff0e8' },
  sala: { top: '#101a40', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// a tarde caindo na estrada, devagar e sem saltos, do começo até a chegada em Emaús
const tardeEstrada = t => ambiente(AMB.tarde, AMB.crepusc, ease(t, 2, 50) * 0.85);

// ——— os três na estrada ———
// ordem na estrada (da esquerda para a direita): Jesus, Cléopas, o amigo; xd = posição de Cléopas
function tres(t, xd, L, pj, pc, pa, o = {}) {
  const zj = o.zj ?? 0.15, dxj = o.dxj ?? -0.74, dxa = o.dxa ?? 0.7;
  if (pj) pessoa(o.jesus || 'jesusV', xd + dxj, zj, pj, L);
  if (pc) pessoa('cleopas', xd, 0.42, pc, L);
  if (pa) pessoa('amigo', xd + dxa, -0.12, pa, L);
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; ESTRELAS.visible = false; JER_JAN.forEach(j => j.visible = false);
  LAMPS.forEach(l => l.intensity = 0); LUZ_PORTA.intensity = 0; LAMP_T.intensity = 0; FUNDO.material.color.set('#1e140e');
  PAO.visible = true; tingir(0);
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.62) {
    // ——— 1 · "no mesmo dia, dois discípulos tavam indo pra Emaús": fim de tarde; a câmera desce até os dois andando pela estrada, cabisbaixos ———
    L = tardeEstrada(t);
    const xd = MX - 4 + 0.7 * t, xc = xd + 0.35;
    camMove(t, 0, 2.2, [xc, 2.9, 7.4], [xc, 1.6, 5.4], [xc, 2.2, 0], [xc, 1.15, 0], 42);
    tres(t, xd, L, null, { e: 'sad', blink: B(2), look: 0.5, ...SOLTO, ...passo(t, 6) }, { e: 'sad', blink: B(3), look: -0.5, ...SOLTO, ...passo(t, 6, 2) });
  } else if (t < 6.56) {
    // ——— 2 · "uns 11 km de Jerusalém": plano aberto, de frente: a estrada leva até Jerusalém, lá longe; os dois vêm andando para cá ———
    L = tardeEstrada(t); scene.fog.far = 340;
    const xd = MX + 5.5 + 0.7 * (t - 3.62);
    camMove(t, 3.62, 6.56, [MX + 16.5, 2.5, 3.9], [MX + 16, 2.4, 3.6], [MX - 110, 6, -50], [MX - 110, 5.5, -50], 42);
    tres(t, xd, L, null, { e: 'sad', blink: B(2), look: 0.5, ...SOLTO, ...passo(t, 6) }, { e: 'sad', blink: B(3), look: -0.5, ...SOLTO, ...passo(t, 6, 2) });
  } else if (t < 10.65) {
    // ——— 3 · "e indo no papo pesado, tentando entender tudo que rolou com Jesus": os dois conversando, tristes e confusos ———
    L = tardeEstrada(t);
    const xd = MX + 2 + 0.7 * (t - 6.56), xc = xd + 0.3;
    camAt([xc, 1.45, 3.55], [xc, 1.13, 0], 42);
    const c1 = t < 8.1 || t >= 9.35;
    pessoa('cleopas', xd, 0.42, { e: t < 8.1 ? fala(t, 6.9, 8.0, 'falaTriste', 'sad') : fala(t, 9.4, 10.5, 'falaTriste', 'sad'), blink: B(2), look: 0.6, armR: 0.3, bendR: -0.3, ...(c1 ? PALMA_E : { armL: 0.3, bendL: -0.3 }), ...passo(t, 6) }, L);
    pessoa('amigo', xd + 0.62, -0.12, { e: fala(t, 8.1, 9.35, 'falaConfuso', 'confuso'), blink: B(3), look: -0.6, armR: 0.3, bendR: -0.3, ...ik(-1, 262, 445), ...passo(t, 6, 2) }, L);
  } else if (t < 13.6) {
    // ——— 4 · "aí do nada Jesus encosta e começa a andar junto": um viajante de capuz vem de trás pela estrada e alcança os dois ———
    L = tardeEstrada(t);
    const xd = MX + 5 + 0.7 * (t - 10.65), kc = ease(t, 12.9, 14.4), xc = xd - lerp(0.2, 0.02, kc);
    camAt([xc, lerp(1.75, 1.55, kc), lerp(6.6, 5.4, kc)], [xc, 1.15, lerp(-0.6, 0, kc)], 42);
    const k = ease(t, 10.72, 12.6), olha = t >= 11.92;
    pessoa('jesusV', xd - lerp(1.0, 0.74, k), lerp(-2.6, 0.15, k), { e: 'calmo', blink: B(1), look: 0.6, ...SOLTO, ...passo(t, t < 12.6 ? 7.5 : 6, 1) }, L);
    pessoa('cleopas', xd, 0.42, { e: olha ? 'neutral' : 'sad', blink: B(2), look: olha ? -0.9 : 0.5, ...SOLTO, ...passo(t, 6) }, L);
    pessoa('amigo', xd + 0.7, -0.12, { e: olha ? 'neutral' : 'sad', blink: B(3), look: olha ? -0.9 : -0.5, ...SOLTO, ...passo(t, 6, 2) }, L);
  } else if (t < 16.05) {
    // ——— 5a · "só que eles simplesmente não reconhecem": os três andando; os dois olham para ele sem reconhecer, ele sereno ———
    L = tardeEstrada(t);
    const xd = MX + 5 + 0.7 * (t - 10.65), kc = ease(t, 12.9, 14.4), xc = xd - lerp(0.2, 0.02, kc);
    camAt([xc, lerp(1.75, 1.55, kc), lerp(6.6, 5.4, kc)], [xc, 1.15, lerp(-0.6, 0, kc)], 42);   // continua o movimento do plano 4, sem corte
    const nao = t >= 15.12;
    tres(t, xd, L, { e: 'calmo', blink: B(1), look: 0.7, ...SOLTO, ...passo(t, 6, 1) },
      { e: nao ? 'confuso' : 'neutral', blink: false, look: -0.9, ...SOLTO, ...passo(t, 6), nega: nao ? 7 * Math.sin((t - 15.12) * 12) * (1 - ease(t, 15.5, 15.9)) : 0 },
      { e: nao ? 'confuso' : 'neutral', blink: false, look: -0.9, ...SOLTO, ...passo(t, 6, 2) });
  } else if (t < 18.1) {
    // ——— 5b · "como se tivesse um véu nos olhos": os dois de perto, olhando para ele com cara de quem não conhece ———
    L = tardeEstrada(t);
    const xd = MX + 8.7 + 0.7 * (t - 16.05), xc = xd - 0.37;
    camAt([xc, 1.42, 3.6], [xc, 1.15, 0], 42);   // Jesus e Cléopas de perto (o amigo fica fora do quadro, à direita)
    tres(t, xd, L, { e: 'calmo', blink: B(1), look: 0.8, ...SOLTO, ...passo(t, 6, 1) },
      { e: 'confuso', blink: false, look: -0.4, ...SOLTO, ...passo(t, 6) }, null);
  } else if (t < 20.35) {
    // ——— 6 · "ele solta: 'tão falando do quê?'": Jesus de perto, andando, a palma aberta para os dois ———
    L = tardeEstrada(t);
    const xd = MX + 10.1 + 0.7 * (t - 18.1), xj = xd - 0.74;
    camAt([xj + 0.05, 1.45, 3.1], [xj + 0.05, 1.2, 0], 40);
    pessoa('jesusV', xj, 0.15, { e: fala(t, 19.05, 19.95, 'falaCalmo', 'calmo'), blink: B(1), look: 0.8, armL: 0.3, bendL: -0.3, ...(t >= 18.9 ? PALMA_D : { armR: 0.3, bendR: -0.3 }), ...passo(t, 6, 1) }, L);
  } else if (t < 22.45) {
    // ——— 7 · "e eles param com aquela cara de luto": os dois param de andar, viram para ele, tristes ———
    L = tardeEstrada(t);
    const anda = t < 20.95, xd = MX + 11.7 + 0.7 * Math.min(t - 20.35, 0.6) - 0.15 * ease(t, 20.75, 20.95) + 0.15;
    const xc = MX + 11.7 + 0.42 - 0.05;
    camMove(t, 20.35, 22.45, [xc, 1.6, 5.4], [xc, 1.55, 4.9], [xc, 1.15, 0], [xc, 1.15, 0], 42);
    const luto = t >= 21.4;
    tres(t, xd, L, { e: 'calmo', blink: B(1), look: 0.7, ...SOLTO, ...(anda ? passo(t, 6, 1) : {}) },
      { e: 'sad', blink: false, look: -0.9, ...SOLTO, ...(anda ? passo(t, 6) : {}), aceno: luto ? 6 * ease(t, 21.4, 21.9) : 0 },
      { e: 'sad', blink: false, look: -0.9, ...SOLTO, ...(anda ? passo(t, 6, 2) : {}), aceno: luto ? 6 * ease(t, 21.5, 22.0) : 0 });
  } else if (t < 26.65) {
    // ——— 8 · "'não, para… você é a única pessoa que não sabe?'": Cléopas balança a cabeça e abre as mãos, sem acreditar; o amigo, triste ———
    L = tardeEstrada(t);
    const xd = MX + 12.27, xc = xd + 0.12;
    camMove(t, 22.45, 26.6, [xc, 1.45, 3.9], [xc, 1.45, 3.65], [xc, 1.15, 0], [xc, 1.15, 0], 42);
    const pergunta = t >= 24.2;
    pessoa('cleopas', xd, 0.42, { e: pergunta ? fala(t, 24.28, 25.95, 'falaConfuso', 'confuso') : fala(t, 22.88, 23.95, 'falaTriste', 'sad'), blink: false, look: -0.9,
      nega: t < 23.7 ? 9 * Math.sin((t - 22.88) * 13) * ease(t, 22.88, 23.0) * (1 - ease(t, 23.4, 23.7)) : 0, ...(pergunta ? ABRE : SOLTO) }, L);
    pessoa('amigo', xd + 0.62, -0.12, { e: 'sad', blink: B(3), look: -0.9, ...SOLTO }, L);
  } else if (t < 28.15) {
    // ——— 9 · "e contam tudo": parados na estrada, os dois contam, gesticulando; Jesus escuta, sereno ———
    L = tardeEstrada(t);
    const xd = MX + 12.27, xc = xd - 0.05;
    camAt([xc, 1.6, 5.4], [xc, 1.15, 0], 42);
    tres(t, xd, L, { e: 'calmo', blink: B(1), look: 0.7, ...SOLTO },
      { e: fala(t, 26.84, 27.55, 'falaTriste', 'sad'), blink: false, look: -0.9, armR: 0.3, bendR: -0.3, ...PALMA_E },
      { e: fala(t, 27.45, 28.15, 'falaTriste', 'sad'), blink: false, look: -0.9, ...PALMA_E, armR: 0.3, bendR: -0.3 });
  } else if (t < 29.42) {
    // ——— 10 · "mataram Jesus": lembrança — de LONGE, as três cruzes em silhueta no monte, contra o céu que escurece ———
    L = ambiente(AMB.lembra); scene.fog.far = 400;
    camMove(t, 28.15, 29.42, [GX, 7, 45], [GX, 7, 43], [GX, 12, GZ], [GX, 12, GZ], 26);
  } else if (t < 31.05) {
    // ——— 11 · "a esperança foi junto": Cléopas de perto, triste, a mão no peito, a cabeça baixando ———
    L = tardeEstrada(t);
    const xd = MX + 12.27;
    camAt([xd + 0.02, 1.4, 2.6], [xd, 1.2, 0.42], 40);
    pessoa('cleopas', xd, 0.42, { e: fala(t, 29.44, 30.5, 'falaTriste', 'sad'), blink: false, look: -0.4, ...PEITO_E, armR: 0.3, bendR: -0.3, aceno: 10 * ease(t, 30.0, 30.7) }, L);
  } else if (t < 33.15) {
    // ——— 12a · "e ainda teve o choque das mulheres": lembrança — de manhãzinha, três mulheres diante do túmulo aberto, espantadas ———
    L = ambiente(AMB.aurora);
    camMove(t, 31.05, 33.15, [CX - 0.85, 1.6, CZ + 10.4], [CX - 0.85, 1.55, CZ + 9.8], [CX - 0.85, 1.3, CZ + 1], [CX - 0.85, 1.3, CZ + 1], 42);
    const ch = t >= 31.76;
    pessoa('madalena', CX - 0.85, CZ + 3.6, { e: ch ? 'surprised' : 'sad', blink: false, look: 0.8, ...(ch ? ROSTO : { armL: 0.3, bendL: -0.3, ...ik(1, 400, 640), frasco: 0 }) }, L);
    pessoa('mulher2', CX - 1.7, CZ + 3.2, { e: ch ? 'surprised' : 'sad', blink: false, look: 0.8, ...(ch ? { ...PEITO, ...PEITO_E } : SOLTO) }, L);
    pessoa('mulher3', CX - 0.02, CZ + 3.15, { e: ch ? 'surprised' : 'sad', blink: false, look: -0.3, ...(ch ? ROSTO : { armL: 0.3, bendL: -0.3, ...ik(1, 400, 640), frasco: 0 }) }, L);
  } else if (t < 34.6) {
    // ——— 12b · "dizendo que o túmulo tava vazio": a câmera entra na gruta: o banco vazio e o lençol dobrado ———
    L = ambiente(AMB.aurora);
    const luz = ease(t, 33.2, 33.9);
    LAMP_T.intensity = 2.0 * luz; FUNDO.material.color.set(mixc('#1e140e', '#7a5a38', luz));
    camMove(t, 33.15, 34.6, [CX, 1.4, CZ + 3.4], [CX, 1.32, CZ + 2.6], [CX, 0.9, CZ - 3.4], [CX, 0.9, CZ - 3.4], 42);
  } else if (t < 36.75) {
    // ——— 13 · "e que anjos falaram que ele tá vivo": dois anjos — silhuetas de luz, sem rosto — na frente da gruta; as mulheres, espantadas e depois alegres ———
    L = ambiente(AMB.aurora);
    camAt([CX - 0.4, 1.75, CZ + 13.2], [CX - 0.4, 1.3, CZ + 2], 42);
    const ap = ease(t, 34.62, 35.25), vivo = t >= 35.84;
    for (const [k, x] of [['anjo1', 0.3], ['anjo2', 1.2]]) { pessoa(k, CX + x, CZ + 1.45, { look: 0, armL: 0.5, bendL: -0.3, armR: 0.5, bendR: -0.3 }, '#ffffff', 0, ap); cards[k].m.renderOrder = 3; }
    glow(CX + 0.75, 1.3, CZ + 1.2, 3.0, 0.25 * ap);
    pessoa('madalena', CX - 0.75, CZ + 3.6, { e: vivo ? 'alegre' : 'surprised', blink: false, look: 0.9, ...(vivo ? { ...PEITO, ...PEITO_E } : ROSTO) }, L);
    pessoa('mulher2', CX - 2.0, CZ + 3.3, { e: vivo ? 'alegre' : 'surprised', blink: false, look: 0.9, ...PEITO, ...PEITO_E }, L);
    pessoa('mulher3', CX - 1.35, CZ + 3.0, { e: vivo ? 'alegre' : 'surprised', blink: false, look: 0.9, ...ROSTO }, L);
  } else if (t < 38.4) {
    // ——— 14a · "Jesus dá aquela chamada": de volta à estrada; Jesus vira para os dois, firme e carinhoso; os dois se espantam ———
    L = tardeEstrada(t);
    const xd = MX + 12.27, xc = xd - 0.05;
    camAt([xc, 1.55, 5.0], [xc, 1.15, 0], 42);
    const ch = t >= 37.52;
    tres(t, xd, L, { e: 'focus', blink: false, look: 0.8, armR: 0.3, bendR: -0.3, ...(ch ? PALMA_E : { armL: 0.3, bendL: -0.3 }) },
      { e: ch ? 'surprised' : 'sad', blink: false, look: -0.9, ...SOLTO }, { e: ch ? 'surprised' : 'sad', blink: false, look: -0.9, ...SOLTO });
  } else if (t < 40.45) {
    // ——— 14b · "'vocês tão demorando pra sacar'": Jesus de perto, falando firme, e no fim um sorriso ———
    L = tardeEstrada(t);
    const xj = MX + 12.27 - 0.74;
    camMove(t, 38.4, 40.45, [xj + 0.05, 1.45, 3.0], [xj + 0.05, 1.45, 2.8], [xj + 0.05, 1.2, 0], [xj + 0.05, 1.2, 0], 40);
    pessoa('jesusV', xj, 0.15, { e: t < 40.0 ? fala(t, 38.48, 39.95, 'falaFocus', 'focus') : 'calmo', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, ...PALMA_D }, L);
  } else if (t < 43.55) {
    // ——— 15 · "e vai explicando, do começo ao fim das escrituras": andando de novo; Jesus abre um pergaminho entre as mãos, de ponta a ponta; os dois olham ———
    L = tardeEstrada(t);
    const xd = MX + 14 + 0.6 * (t - 40.45), xc = xd - 0.05;
    camAt([xc, 1.5, 5.1], [xc, 1.12, 0], 42);
    const d = lerp(24, 150, ease(t, 41.5, 42.6));
    tres(t, xd, L, { e: fala(t, 40.6, 43.4, 'falaCalmo', 'calmo'), blink: false, look: 0.4, ...ik(-1, 300 - d, 585), ...ik(1, 300 + d, 585), pergaminhoMaos: true, ...passo(t, 5, 1) },
      { e: 'focus', blink: B(2), look: -0.9, ...SOLTO, ...passo(t, 5) }, { e: 'focus', blink: B(3), look: -0.9, ...SOLTO, ...passo(t, 5, 2) });
  } else if (t < 45.45) {
    // ——— 16 · "como tudo fazia sentido": plano aberto e baixo; Jesus aponta para o horizonte, para o céu da tarde; os dois olham e assentem ———
    L = tardeEstrada(t);
    const xd = MX + 16;
    camMove(t, 43.55, 45.45, [xd - 0.1, 1.0, 6.1], [xd - 0.1, 1.05, 5.7], [xd - 0.9, 2.3, -20], [xd - 0.9, 2.4, -20], 44);
    tres(t, xd, L, { e: fala(t, 43.6, 44.9, 'falaCalmo', 'calmo'), blink: false, look: -1, armR: 0.3, bendR: -0.3, armL: 2.45, bendL: -0.15 },
      { e: 'focus', blink: false, look: -1, ...SOLTO, aceno: 6 * Math.max(0, Math.sin((t - 44.5) * 6)) * ease(t, 44.5, 44.6) },
      { e: 'focus', blink: false, look: -1, ...SOLTO, aceno: 6 * Math.max(0, Math.sin((t - 44.65) * 6)) * ease(t, 44.65, 44.75) },
      { dxj: -0.74, dxa: 0.72, zj: 0.05 });
  } else if (t < 49.45) {
    // ——— 17 · "é como se o peito deles fosse esquentando por dentro enquanto ele fala": andando; uma luz quente cresce devagar no peito dos dois ———
    L = tardeEstrada(t);
    const xd = MX + 18 + 0.6 * (t - 45.45), xc = xd - 0.05;
    camAt([xc, 1.5, 4.7], [xc, 1.12, 0], 42);
    const bp = 0.85 * ease(t, 46.0, 47.8), quente = t >= 47.0;
    tres(t, xd, L, { e: fala(t, 45.5, 48.6, 'falaCalmo', 'calmo'), blink: false, look: 0.7, ...SOLTO, ...passo(t, 5, 1) },
      { e: quente ? 'alegre' : 'sad', blink: B(2), look: -0.9, brilhoPeito: bp, armL: 0.3, bendL: -0.3, ...(t >= 47.4 ? PEITO : { armR: 0.3, bendR: -0.3 }), ...passo(t, 5) },
      { e: quente ? 'alegre' : 'sad', blink: B(3), look: -0.9, brilhoPeito: bp, ...SOLTO, ...passo(t, 5, 2) });
  } else if (t < 51.4) {
    // ——— 18 · "quando chegam, ele faz que vai embora": a casa em Emaús, a porta acesa; os dois param na porta, ele segue andando e acena ———
    const k = ease(t, 49.45, 54.3);
    L = ambiente(AMB.crepusc, AMB.noite, 0.2 + 0.45 * k); tingir(0.15 + 0.35 * k); LUZ_PORTA.intensity = 1.6;
    camAt([EX + 0.15, 1.75, 7.4], [EX + 0.15, 1.35, -1.0], 42); lua(-16, 0, 40);
    const para = ease(t, 49.45, 49.95), anda = t < 49.95;
    pessoa('cleopas', EX - 0.35 + 0.35 * para, 0.15, { e: 'neutral', blink: B(2), look: 1, ...SOLTO, ...(anda ? passo(t, 6) : {}) }, L);
    pessoa('amigo', EX - 0.95 + 0.35 * para, -0.4, { e: 'neutral', blink: B(3), look: 1, ...SOLTO, ...(anda ? passo(t, 6, 2) : {}) }, L);
    const xj = EX + 0.45 + 0.6 * ease(t, 49.45, 51.3), tchau = t >= 50.85;
    pessoa('jesusV', xj, 0.35, { e: 'calmo', blink: B(1), look: tchau ? -0.8 : 0.4, armR: 0.3, bendR: -0.3, ...(tchau ? { armL: 2.4 + 0.25 * Math.sin((t - 50.85) * 9), bendL: -0.2 } : { armL: 0.3, bendL: -0.3 }), ...(t < 51.3 ? passo(t, 6, 1) : {}) }, L);
  } else if (t < 54.35) {
    // ——— 19 · "mas eles insistem pra ficar porque já tava tarde": Cléopas segura a mão dele; o amigo aponta a casa; ele vira e aceita, sorrindo; a noite chega ———
    const k = ease(t, 49.45, 54.3);
    L = ambiente(AMB.crepusc, AMB.noite, 0.2 + 0.45 * k); tingir(0.15 + 0.35 * k); LUZ_PORTA.intensity = 1.6;
    camAt([EX + 0.45, 1.65, 6.0], [EX + 0.45, 1.25, -0.6], 42); lua(-16, 0, 40);
    const xj = EX + 1.35, xc = EX + 0.42;
    poe('jesusV', xj, 0.35); poe('cleopas', xc, 0.2);
    const maos = V3(xj - 0.42, 0.88, 0.3);
    const aceita = t >= 52.9;
    pessoa('jesusV', xj, 0.35, { e: aceita ? 'calmo' : 'neutral', blink: B(1), look: -0.9, armR: 0.3, bendR: -0.3, ...(t >= 51.7 ? maoAte('jesusV', -1, maos.clone().add(V3(0.04, 0.02, 0))) : { armL: 0.3, bendL: -0.3 }), aceno: aceita ? 6 * Math.max(0, Math.sin((t - 52.9) * 7)) * (1 - ease(t, 53.6, 53.8)) : 0 }, L);
    pessoa('cleopas', xc, 0.2, { e: fala(t, 51.76, 52.6, 'falaFeliz', 'alegre'), blink: false, look: 1, armL: 0.3, bendL: -0.3, ...(t >= 51.55 ? maoAte('cleopas', 1, maos) : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('amigo', EX - 0.25, -0.35, { e: fala(t, 52.8, 53.8, 'falaFeliz', 'alegre'), blink: false, look: 1, armR: 0.3, bendR: -0.3, ...(t >= 52.8 ? { armL: 2.3, bendL: -0.15 } : { armL: 1.6, bendL: -0.3 }) }, L);
  } else if (t < 56.1) {
    // ——— 20 · "na mesa, ele pega o pão": a sala à luz da lamparina; Jesus à cabeceira pega o pão redondo ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a');
    camMove(t, 54.35, 56.1, [SX, 1.3, 2.1], [SX, 1.3, 1.9], [SX, 1.05, -1.9], [SX, 1.05, -1.9], 50); jesusIgual();
    const [jx, jz] = SEAT.jesus; poe('jesus', SX + jx, jz);
    const pega = t >= 55.28, sobe = ease(t, 55.6, 55.95);
    const alvo = PAO.position.clone().add(V3(0, 0.03, 0)), peito = V3(SX, 0.9, jz + 0.1);
    const m = pega ? alvo.clone().lerp(peito, sobe) : null;
    PAO.visible = !pega;
    pessoa('jesus', SX + jx, jz, { e: 'calmo', blink: B(1), look: 0, sentado: true, ...(t >= 55.0 ? { ...maoAte('jesus', -1, (m || alvo).clone().add(V3(-0.1, 0, 0)), true), ...maoAte('jesus', 1, (m || alvo).clone().add(V3(0.1, 0, 0)), true) } : MESA_M), ...(pega ? { pao: 'inteiro' } : {}) }, L);
    pessoa('cleopas', SX + SEAT.cleopas[0], SEAT.cleopas[1], { e: 'alegre', blink: B(2), look: 0.8, sentado: true, ...MESA_M }, L);
    pessoa('amigo', SX + SEAT.amigo[0], SEAT.amigo[1], { e: 'alegre', blink: B(3), look: -0.8, sentado: true, ...MESA_M }, L);
  } else if (t < 57.9) {
    // ——— 21 · "agradece, parte": Jesus de perto, o pão erguido, os olhos para o alto; na palavra "parte", as mãos se abrem e o pão vira duas metades ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a'); PAO.visible = false;
    const [jx, jz] = SEAT.jesus;
    camMove(t, 56.1, 57.9, [SX, 1.45, jz + 2.35], [SX, 1.45, jz + 2.15], [SX, 1.2, jz], [SX, 1.2, jz], 40);
    const ab = ease(t, 57.4, 57.75);
    pessoa('jesus', SX + jx, jz, { e: 'calmo', cima: ease(t, 56.15, 56.5) * (1 - ease(t, 57.2, 57.4)), blink: false, look: 0, sentado: true, ...ik(-1, 240 - 60 * ab, 470 + 20 * ab), ...ik(1, 360 + 60 * ab, 470 + 20 * ab), pao: t >= 57.5 ? 'metades' : 'inteiro' }, L);
  } else if (t < 59.0) {
    // ——— 22 · "e entrega": Jesus estende uma metade do pão para cada um, de mão em mão ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a'); PAO.visible = false;
    camAt([SX, 1.3, 2.0], [SX, 1.05, -1.9], 50); jesusIgual();
    const [jx, jz] = SEAT.jesus, cx = SX + SEAT.cleopas[0], ax = SX + SEAT.amigo[0], cz = SEAT.cleopas[1];
    poe('jesus', SX + jx, jz); poe('cleopas', cx, cz); poe('amigo', ax, cz);
    const parte = 1, partiu = true, estende = ease(t, 57.9, 58.45), entregou = t >= 58.55;
    const mE = V3(SX - 0.22, 0.75, jz + 0.15).lerp(V3(SX - 0.32, 0.75, -2.05), estende);
    const mD = V3(SX + 0.22, 0.75, jz + 0.15).lerp(V3(SX + 0.32, 0.75, -2.05), estende);
    pessoa('jesus', SX + jx, jz, { e: 'calmo', blink: false, look: 0, sentado: true, ...maoAte('jesus', -1, mE, true), ...maoAte('jesus', 1, mD, true), ...(entregou ? {} : { pao: partiu ? 'metades' : 'inteiro' }) }, L);
    const pegaC = ease(t, 58.05, 58.5), volta = ease(t, 58.6, 58.95);
    const mc = V3(cx + 0.2, 0.7, cz + 0.05).lerp(V3(SX - 0.36, 0.75, -2.0), pegaC * (1 - volta)), ma = V3(ax - 0.2, 0.7, cz + 0.05).lerp(V3(SX + 0.36, 0.75, -2.0), pegaC * (1 - volta));
    pessoa('cleopas', cx, cz, { e: 'neutral', blink: B(2), look: 0.8, sentado: true, armL: 0.3, bendL: -0.3, ...(t >= 58.0 ? maoAte('cleopas', 1, mc, true) : ik(1, 350, 640)), ...(entregou ? { pao: 'metade' } : {}) }, L);
    pessoa('amigo', ax, cz, { e: 'neutral', blink: B(3), look: -0.8, sentado: true, armR: 0.3, bendR: -0.3, ...(t >= 58.0 ? maoAte('amigo', -1, ma, true) : ik(-1, 250, 640)), ...(entregou ? { pao: 'metadeE' } : {}) }, L);
  } else if (t < 61.6) {
    // ——— 23 · "e aí os olhos abrem, eles reconhecem": os dois, com o pão na mão, olham para ele e arregalam os olhos; depois, a alegria ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a'); PAO.visible = false;
    camMove(t, 59.0, 61.6, [SX, 1.3, 2.1], [SX, 1.3, 1.9], [SX, 1.05, -1.9], [SX, 1.05, -1.9], 50); jesusIgual();
    const abre = t >= 60.16, alegre = t >= 60.95;
    const e = alegre ? 'alegre' : abre ? 'surprised' : 'neutral';
    pessoa('jesus', SX + SEAT.jesus[0], SEAT.jesus[1], { e: 'calmo', blink: false, look: 0, sentado: true, ...MESA_M }, L);
    pessoa('cleopas', SX + SEAT.cleopas[0], SEAT.cleopas[1], { e, blink: false, look: 0.9, sentado: true, armL: 0.3, bendL: -0.3, ...ik(1, 360, 600), pao: 'metade' }, L);
    pessoa('amigo', SX + SEAT.amigo[0], SEAT.amigo[1], { e, blink: false, look: -0.9, sentado: true, armR: 0.3, bendR: -0.3, ...ik(-1, 240, 600), pao: 'metadeE' }, L);
  } else if (t < 62.75) {
    // ——— 24 · "Jesus": ele, de perto, sorrindo para os dois ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a'); PAO.visible = false;
    const [jx, jz] = SEAT.jesus;
    camAt([SX, 1.45, jz + 2.2], [SX, 1.2, jz], 40);
    pessoa('jesus', SX + jx, jz, { e: 'happy', blink: false, look: 0, sentado: true, ...MESA_M }, L);
  } else if (t < 64.2) {
    // ——— 25 · "e ele some na hora": um brilho suave cresce em rampa à volta dele, ele se apaga dentro da luz e a luz baixa devagar; o lugar fica vazio ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#24306a'); PAO.visible = false;
    camAt([SX, 1.3, 1.95], [SX, 1.05, -1.9], 50); jesusIgual();
    const sobe = ease(t, 62.8, 63.45), desce = ease(t, 63.6, 64.2), some = ease(t, 63.0, 63.65);
    const [jx, jz] = SEAT.jesus;
    if (some < 1) pessoa('jesus', SX + jx, jz, { e: 'calmo', blink: false, look: 0, sentado: true, ...MESA_M }, L, 0, 1 - some);
    glow(SX + jx, 1.05, jz + 0.05, 2.6, 0.5 * sobe * (1 - desce));
    const sp = t >= 63.1;
    pessoa('cleopas', SX + SEAT.cleopas[0], SEAT.cleopas[1], { e: sp ? 'surprised' : 'alegre', blink: false, look: 0.9, sentado: true, armL: 0.3, bendL: -0.3, ...ik(1, 360, 600), pao: 'metade' }, L);
    pessoa('amigo', SX + SEAT.amigo[0], SEAT.amigo[1], { e: sp ? 'surprised' : 'alegre', blink: false, look: -0.9, sentado: true, armR: 0.3, bendR: -0.3, ...ik(-1, 240, 600), pao: 'metadeE' }, L);
  } else if (t < 68.05) {
    // ——— 26 · "'juro que nosso coração tava queimando no caminho'": o lugar dele vazio; os dois se olham, a mão no peito, e a luz no peito volta a acender ———
    L = ambiente(AMB.sala); LAMPS.forEach((l, i) => l.intensity = i ? 0.8 : 1.5); JANELA_SALA.material.color.set('#1a2458'); PAO.visible = false;
    camMove(t, 64.2, 68.05, [SX, 1.3, 1.95], [SX, 1.3, 1.7], [SX, 1.05, -1.9], [SX, 1.05, -1.9], 50);
    const bp = 0.8 * ease(t, 65.9, 66.7);
    pessoa('cleopas', SX + SEAT.cleopas[0], SEAT.cleopas[1], { e: (t < 65.1 ? 'surprised' : fala(t, 65.1, 67.3, 'falaFeliz', 'alegre')), blink: false, look: 0.9, sentado: true, ...PEITO_E, ...ik(1, 360, 600), pao: 'metade', brilhoPeito: bp }, L);
    pessoa('amigo', SX + SEAT.amigo[0], SEAT.amigo[1], { e: t < 65.1 ? 'surprised' : 'alegre', blink: false, look: -0.9, sentado: true, ...PEITO, ...ik(-1, 240, 600), pao: 'metadeE', brilhoPeito: bp, aceno: 6 * Math.max(0, Math.sin((t - 66.6) * 6)) * ease(t, 66.6, 66.7) * (1 - ease(t, 67.6, 67.8)) }, L);
  } else if (t < 69.55) {
    // ——— 27 · "e saem correndo": noite em Emaús; os dois saem pela porta acesa e disparam pela estrada, para a esquerda ———
    L = ambiente(AMB.noite); tingir(1); LUZ_PORTA.intensity = 1.8;
    const k = ease(t, 68.1, 68.5), xr = EX - 0.6 - 3.2 * Math.max(0, t - 68.25) * k;
    const xc = Math.min(EX - 0.3, xr + 0.18);
    camAt([xc, 1.65, 5.6], [xc, 1.2, -0.8], 42); lua(-12, 0, 44); estrelas();
    const corrE = t >= 68.25;
    pessoa('cleopas', xr - 0.2, -0.45, { e: 'alegre', blink: false, look: -1, ...(corrE ? corre(t, 0) : SOLTO) }, L);
    pessoa('amigo', xr + 0.55, 0.05, { e: 'alegre', blink: false, look: -1, ...(corrE ? corre(t, 1.7) : SOLTO) }, L);
  } else if (t < 71.5) {
    // ——— 28 · "de volta pra Jerusalém pra contar pros outros": plano aberto à noite: a estrada leva até Jerusalém com as janelas acesas; os dois correndo ———
    L = ambiente(AMB.noite); tingir(1); scene.fog.far = 340; JER_JAN.forEach(j => j.visible = true);
    const xr = MX + 4 - 3.0 * (t - 69.55);
    camAt([xr + 8.5, 2.6, 3.8], [MX - 110, 5.5, -50], 42); lua(-30, 30); estrelas();
    pessoa('cleopas', xr - 0.2, 0.35, { e: 'alegre', blink: false, look: -1, ...corre(t, 0) }, L);
    pessoa('amigo', xr + 0.5, -0.25, { e: 'alegre', blink: false, look: -1, ...corre(t, 1.7) }, L);
  } else if (t < 74.3) {
    // ——— 29 · "porque tem coisas que acontecem tão forte": os dois correndo de perto, sorrindo, a luz quente no peito ———
    L = ambiente(AMB.noite); tingir(1);
    const xr = MX - 6 - 3.0 * (t - 71.5), xc = xr + 0.25;
    camAt([xc, 1.5, 4.7], [xc, 1.12, 0], 42); lua(-10); estrelas();
    pessoa('cleopas', xr - 0.1, 0.42, { e: 'alegre', blink: false, look: -1, ...corre(t, 0), brilhoPeito: 0.55 }, L);
    pessoa('amigo', xr + 0.55, -0.12, { e: 'alegre', blink: false, look: -1, ...corre(t, 1.7), brilhoPeito: 0.55 }, L);
  } else {
    // ——— 30 · "que mudam até o jeito da gente lembrar de respirar": eles param, ofegantes, se olham sorrindo e respiram fundo; a câmera recua devagar ———
    L = ambiente(AMB.noite); tingir(1);
    const para = ease(t, 74.3, 74.75), xr = MX - 14.4 - 0.7 * para, xc = xr + 0.25;
    camMove(t, 74.3, 76.6, [xc, 1.45, 3.6], [xc, 1.6, 4.6], [xc, 1.12, 0], [xc, 1.15, 0], 42); lua(-10); estrelas();
    const resp = t >= 74.75, fundo = 0.5 - 0.5 * Math.cos(Math.max(0, t - 74.75) * 2.4);   // respiração lenta (~2,6 s por ciclo)
    const pp = s => resp ? { ...SOLTO, ...PEITO_E, bob: -0.012 * fundo, lean: 0 } : corre(t, s);
    pessoa('cleopas', xr - 0.1, 0.42, { e: resp && t > 75.4 ? 'happy' : 'alegre', blink: false, look: resp ? 0.8 : -1, ...pp(0), brilhoPeito: 0.55 }, L);
    pessoa('amigo', xr + 0.55, -0.12, { e: resp && t > 75.6 ? 'happy' : 'alegre', blink: false, look: resp ? -0.8 : -1, ...pp(1.7), brilhoPeito: 0.55 }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
