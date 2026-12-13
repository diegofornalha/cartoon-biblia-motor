// 040 · A vocação de Samuel — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (037_vocacao-samuel.mp3, 84,32 s).
// A voz que chama Samuel é SÓ uma luz suave sobre a arca (glow separado, em rampa, sem clarão e sem figura).
// A arca é uma caixa dourada simples, com varas e argolas, SEM querubins.
// Samuel é um menino (cartão a 0,68, como Isaque na 029). Eli é um sacerdote idoso de barba branca, com a vista falhando (véu leitoso suave nos olhos).
// Lugares: o templo por dentro (x = 0: arca, lâmpada, a esteira de Samuel; o canto de Eli à direita, depois das colunas),
// o templo por fora (x = 200, com a casa de Eli ao lado) e o pátio de dia (x = -200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 84.6;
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

// ——— céu (segue a câmera), estrelas e lua ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const ESTRELAS = (() => {
  const n = 260, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = rnd(i * 3.1) * Math.PI * 2, e = 0.12 + rnd(i * 7.7) * 1.2; p[i * 3] = Math.cos(a) * Math.cos(e) * 520; p[i * 3 + 1] = Math.sin(e) * 520; p[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff6dc', size: 3, sizeAttenuation: false, fog: false, depthWrite: false }));
  m.renderOrder = -9; ceu.add(m); return m;
})();
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-200, 200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 2 | 0) - 4) * 30 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), 0, 26, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(90,70,50,.35)'; g.lineWidth = 4; for (let y = 0; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x < 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '120,90,60'},${.05 + rnd(i * 3) * .06})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 8 + rnd(i) * 20, 5 + rnd(i + 1) * 10, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const OURO = toon('#f0c040', { emissive: new THREE.Color('#5a3a00'), emissiveIntensity: 0.35 });
const OURO2 = toon('#d8a428', { emissive: new THREE.Color('#4a3000'), emissiveIntensity: 0.3 });

// ——— O TEMPLO POR DENTRO (x = 0) ———
const AX = -1.6, AZ = -4.4;            // a arca, sobre um estrado de pedra, com a cortina atrás
const LX = -3.3, LZ = -3.2;            // a lâmpada de Deus (candelabro dourado baixo, de sete copinhos)
const MX = -1.7, MZ = -2.45;           // a esteira de Samuel, na frente da arca
const EBX = 2.75, EBZ = -3.15;         // a cama de Eli, no canto dele (depois das colunas)
const ES = [2.35, -2.25];              // Eli de pé junto à cama
const SE = [1.45, -2.1];               // Samuel em pé diante de Eli
const DCX = -1.62;                     // o centro do menino deitado (cabeça, corpo e travesseiro) para a câmera
const SK = [MX - 0.35, MZ + 0.05];     // onde o menino se ajoelha, diante da arca
const FZ = 6.0, FW = 1.9, FH = 2.7;    // a parede da frente e o vão da porta
const FLAMAS = [];
let PORTAS;
{
  add(scene, new THREE.Mesh(box(14, 0.06, 13), toon('#ffffff', { map: pedraTx('#b49a78', 4) })), 0, 0, -0.2, 0);
  const parede = pedraTx('#cdb48e', 2);
  add(scene, new THREE.Mesh(box(14, 4.8, 0.3), toon('#ffffff', { map: parede })), 0, 2.4, -5.75, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.8, 12.2), toon('#ffffff', { map: parede })), s * 6.6, 2.4, 0.2, 0.04);
  const lw = (14 - FW) / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lw, 4.8, 0.3), toon('#ffffff', { map: parede })), s * (FW / 2 + lw / 2), 2.4, FZ, 0);
  add(scene, new THREE.Mesh(box(FW, 4.8 - FH, 0.3), toon('#ffffff', { map: parede })), 0, FH + (4.8 - FH) / 2, FZ, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.16, FH + 0.12, 0.4), toon('#6a4a30')), s * (FW / 2 + 0.08), FH / 2, FZ, 0.02);
  add(scene, new THREE.Mesh(box(FW + 0.32, 0.16, 0.4), toon('#6a4a30')), 0, FH + 0.08, FZ, 0.02);
  // lá fora: a manhã (só se vê quando as portas abrem)
  // as duas folhas da porta (abrem para fora)
  PORTAS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * FW / 2, 0, FZ + 0.1); scene.add(g);
    add(g, new THREE.Mesh(box(FW / 2, FH, 0.1), toon('#7a5030')), -s * FW / 4, FH / 2, 0, 0.03);
    for (const y of [0.5, 2.1]) add(g, new THREE.Mesh(box(FW / 2 - 0.1, 0.12, 0.04), toon('#5a3a22')), -s * FW / 4, y, -0.07, 0);
    return g; });
  // teto com vigas
  add(scene, new THREE.Mesh(box(14, 0.2, 12.4), toon('#5a3e28')), 0, 4.8, 0.2, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(13.6, 0.2, 0.24), toon('#4a3220')), 0, 4.6, -5.2 + i * 1.8, 0.02);
  // a cortina atrás da arca (azul, roxo e vermelho) e o estrado de pedra
  const cort = textura('#3a3a8a', g => { const c = ['#3a3a8a', '#6a3a7a', '#8a2e3a']; for (let i = 0; i < 8; i++) { g.fillStyle = c[i % 3]; g.fillRect(i * 64, 0, 64, 512); } g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 16; i++) g.fillRect(i * 32 + 26, 0, 6, 512); }, 1);
  add(scene, new THREE.Mesh(box(3.6, 4.2, 0.06), toon('#ffffff', { map: cort })), AX, 2.15, -5.45, 0.02);
  add(scene, new THREE.Mesh(box(3.8, 0.12, 0.12), toon('#c8a050')), AX, 4.28, -5.4, 0.02);
  add(scene, new THREE.Mesh(box(2.6, 0.16, 1.7), toon('#ffffff', { map: pedraTx('#d8c4a0', 1) })), AX, 0.08, AZ, 0.03);
  // a arca: caixa dourada simples, com tampa, argolas e as duas varas (SEM querubins)
  add(scene, new THREE.Mesh(box(1.15, 0.62, 0.68), OURO), AX, 0.16 + 0.31 + 0.04, AZ, 0.035);
  add(scene, new THREE.Mesh(box(1.26, 0.09, 0.78), OURO2), AX, 0.16 + 0.66 + 0.04, AZ, 0.03);
  add(scene, new THREE.Mesh(box(1.17, 0.07, 0.7), toon('#c8901c')), AX, 0.16 + 0.12 + 0.04, AZ, 0);
  for (const sz of [-1, 1]) {
    add(scene, new THREE.Mesh(cil(0.03, 0.03, 2.3, 8), toon('#b8862a')), AX, 0.16 + 0.42, AZ + sz * 0.4, 0.015).rotation.z = Math.PI / 2;
    for (const sx of [-1, 1]) add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 12), OURO2), AX + sx * 0.42, 0.16 + 0.42, AZ + sz * 0.36, 0);
  }
  // a lâmpada de Deus: pé, haste e sete copinhos dourados com chama
  add(scene, new THREE.Mesh(cil(0.22, 0.28, 0.08, 16), OURO2), LX, 0.04, LZ, 0.02);
  add(scene, new THREE.Mesh(cil(0.035, 0.05, 0.56, 10), OURO), LX, 0.34, LZ, 0.015);
  for (let i = -3; i <= 3; i++) {
    const x = LX + i * 0.12;
    if (i) { const a = add(scene, new THREE.Mesh(cil(0.016, 0.016, 0.22 + Math.abs(i) * 0.02, 6), OURO), x, 0.48, LZ, 0.01); }
    add(scene, new THREE.Mesh(cil(0.05, 0.03, 0.06, 10), OURO), x, 0.6, LZ, 0.012);
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), x, 0.67, LZ, 0);
    FLAMAS.push([x, 0.68, LZ]);
  }
  add(scene, new THREE.Mesh(box(0.86, 0.035, 0.035), OURO), LX, 0.38, LZ, 0.01);
  // a esteira de Samuel (com listras), virada para a arca
  const est = textura('#b8683a', g => { g.fillStyle = '#e8c890'; for (let i = 0; i < 8; i++) g.fillRect(0, i * 64 + 20, 512, 14); g.fillStyle = '#5a7aa8'; g.fillRect(0, 0, 512, 10); g.fillRect(0, 502, 512, 10); }, 1);
  add(scene, new THREE.Mesh(box(1.7, 0.06, 0.8), toon('#ffffff', { map: est })), MX, 0.03, MZ, 0.02);
  // as colunas que separam o canto de Eli e uma cortina simples entre elas
  for (const z of [-5.2, -3.9]) { add(scene, new THREE.Mesh(cil(0.2, 0.24, 4.6, 12), toon('#d8c4a0')), 0.95, 2.3, z, 0.03); add(scene, new THREE.Mesh(box(0.56, 0.2, 0.56), toon('#c4ae88')), 0.95, 0.1, z, 0.02); }
  add(scene, new THREE.Mesh(box(0.05, 3.4, 1.1), toon('#b89060')), 0.95, 2.6, -4.55, 0.02);
  // a cama de Eli: estrado, colchão, travesseiro e manta dobrada
  add(scene, new THREE.Mesh(box(2.1, 0.38, 0.95), toon('#7a5030')), EBX, 0.19, EBZ, 0.03);
  add(scene, new THREE.Mesh(box(2.0, 0.14, 0.9), toon('#efe4cc')), EBX, 0.45, EBZ, 0.02);
  add(scene, new THREE.Mesh(esfera(0.26, 16, 10), toon('#efe6d2')), EBX - 0.72, 0.56, EBZ - 0.2, 0.02).scale.set(1.0, 0.3, 1.1);
  // a janelinha alta do canto de Eli (céu da noite)
  add(scene, new THREE.Mesh(box(1.0, 0.9, 0.1), toon('#6a4a30')), EBX, 3.1, -5.58, 0.03);
  // um nicho com lamparina na parede da direita
  add(scene, new THREE.Mesh(box(0.3, 0.12, 0.5), toon('#b89a70')), 6.4, 1.9, -2.6, 0.02);
  add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), 6.38, 2.0, -2.6, 0.012).scale.set(1, 0.6, 1.5);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), new THREE.MeshBasicMaterial({ color: '#ffd060' })), 6.36, 2.09, -2.53, 0);
  // jarros de azeite num canto
  for (const [dx, c] of [[-4.7, '#c8683a'], [-5.1, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), dx, 0.28, -4.9, 0.02).scale.y = 1.3;
}
const JAN_E = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.7), new THREE.MeshBasicMaterial({ color: '#2a3470', fog: false })), EBX, 3.1, -5.52, 0);
const LAMP_L = new THREE.PointLight('#ffb860', 0, 8, 1.2); LAMP_L.position.set(LX + 0.3, 1.1, LZ + 0.6); scene.add(LAMP_L);
const LAMP_E = new THREE.PointLight('#ffb860', 0, 6, 1.2); LAMP_E.position.set(5.6, 2.0, -2.4); scene.add(LAMP_E);
const VOZ_L = new THREE.PointLight('#fff2d8', 0, 6, 1.4); VOZ_L.position.set(AX, 1.6, AZ + 0.4); scene.add(VOZ_L);
const LUZ_FORA = new THREE.PointLight('#fff0c8', 0, 9, 1.2); LUZ_FORA.position.set(0, 1.6, FZ - 0.8); scene.add(LUZ_FORA);

const COBERTOR3 = add(scene, new THREE.Mesh(box(0.75, 0.022, 0.62), toon('#c8584a')), MX + 0.15, 0.072, MZ + 0.05, 0.012);
// lá fora da porta: céu de manhã, o pátio e duas oliveiras (no lugar do branco)
{
  const ceuCv = canvas(64, 256), g = ceuCv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5a9ae6'); gr.addColorStop(0.7, '#cfe2f4'); gr.addColorStop(1, '#f8ecd0'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ map: tex(ceuCv), fog: false })), 0, 5.5, FZ + 12, 0).rotation.y = Math.PI;
  add(scene, new THREE.Mesh(box(30, 0.06, 12), toon('#ffffff', { map: chaoTx('#d8c494', 8) })), 0, 0, FZ + 6.2, 0);
  oliveira(-2.6, FZ + 5.5, 1.0); oliveira(2.8, FZ + 7.5, 1.1);
  // moldura da porta (cobre o encontro serrilhado do batente com a parede)
  const mol = toon('#5a3e26');
  for (const sd of [-1, 1]) add(scene, new THREE.Mesh(box(0.24, FH + 0.3, 0.06), mol), sd * (FW / 2 + 0.12), (FH + 0.3) / 2, FZ - 0.24, 0.02);
  add(scene, new THREE.Mesh(box(FW + 0.48, 0.26, 0.06), mol), 0, FH + 0.15, FZ - 0.24, 0.02);
}
// ——— O TEMPLO POR FORA (x = 200), com a casa de Eli ao lado ———
const TX = 200;
const CASA_E = [TX + 8.6, -1.6];
let NUV_ESC;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#c8b080', 40) })), TX, 0.0, -20, 0);
  const parede = pedraTx('#dcc8a4', 3);
  add(scene, new THREE.Mesh(box(10, 4.8, 10), toon('#ffffff', { map: parede })), TX, 2.4, -5, 0.05);
  add(scene, new THREE.Mesh(box(11, 0.4, 11.2), toon('#c8b088')), TX, 5.0, -4.6, 0.04);
  for (const x of [-4, -2.2, 2.2, 4]) { add(scene, new THREE.Mesh(cil(0.24, 0.28, 4.8, 12), toon('#efe2c6')), TX + x, 2.4, 0.6, 0.03); add(scene, new THREE.Mesh(box(0.66, 0.2, 0.66), toon('#d4c09c')), TX + x, 0.1, 0.6, 0.02); }
  add(scene, new THREE.Mesh(box(2.0, 2.8, 0.1), toon('#6a4428')), TX, 1.4, 0.03, 0.03);
  add(scene, new THREE.Mesh(box(0.04, 2.7, 0.04), toon('#3a2418')), TX, 1.4, 0.1, 0);
  for (const [w, z, y] of [[5.2, 1.3, 0.08], [4.4, 0.9, 0.22]]) add(scene, new THREE.Mesh(box(w, 0.16, 0.8), toon('#d8c8a8')), TX, y, z, 0.02);
  add(scene, new THREE.Mesh(box(0.7, 0.42, 0.4), toon('#b8a07c')), TX - 1.45, 0.21, 1.15, 0.02);   // o assento de Eli, junto ao umbral
  // a casa de Eli
  add(scene, new THREE.Mesh(box(3.6, 3.0, 3.2), toon('#ead8b4', { map: chaoTx('#e2c89a', 2) })), CASA_E[0], 1.5, CASA_E[1] - 1.6, 0.05);
  add(scene, new THREE.Mesh(box(3.8, 0.22, 3.4), toon('#b8925a')), CASA_E[0], 3.1, CASA_E[1] - 1.6, 0.03);
  add(scene, new THREE.Mesh(box(0.95, 1.85, 0.1), toon('#6a4428')), CASA_E[0] - 0.6, 0.93, CASA_E[1] + 0.02, 0.03);
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.08), new THREE.MeshBasicMaterial({ color: '#ffc870' })), CASA_E[0] + 0.9, 1.8, CASA_E[1] + 0.02, 0.02);
  for (const [x, z, s] of [[-8, -3, 1.2], [13, -4, 1.1], [-12, -6, 1.3]]) oliveira(TX + x, z, s);
  for (const [x, z] of [[-6, 2], [5.5, 2.5], [12, 1.5]]) rocha(TX + x, z, 0.4, Math.round(x * 3), 0.6);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8a478', '#ac986c', '#c0ae80'][i % 3])), TX + x, -r * 0.55, -40 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
  // as nuvens pesadas sobre a casa de Eli (só aparecem no plano do recado)
  NUV_ESC = new THREE.Group(); scene.add(NUV_ESC);
  const nm = toon('#7a7894', { emissive: new THREE.Color('#3a3850'), emissiveIntensity: 0.5 });
  for (let i = 0; i < 9; i++) add(NUV_ESC, new THREE.Mesh(esfera(1.0 + rnd(i * 3) * 0.7, 14, 10), nm), (i - 4) * 1.15, rnd(i * 5) * 0.6, rnd(i * 9) * 1.2, 0.04).scale.set(1.3, 0.75, 1);
}
const LUZ_CASA = new THREE.PointLight('#ffb860', 0, 5, 1.2); LUZ_CASA.position.set(CASA_E[0] + 0.9, 1.8, CASA_E[1] + 1.0); scene.add(LUZ_CASA);

// ——— O PÁTIO DE DIA (x = -200): a fachada do templo ao fundo, o assento de Eli, o campo ao lado ———
const PX = -200;
let ASSENTO_P;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d2bc8a', 40) })), PX, 0.0, -20, 0);
  const parede = pedraTx('#dcc8a4', 3);
  add(scene, new THREE.Mesh(box(12, 4.8, 6), toon('#ffffff', { map: parede })), PX, 2.4, -10, 0.05);
  add(scene, new THREE.Mesh(box(13, 0.4, 6.6), toon('#c8b088')), PX, 5.0, -9.8, 0.04);
  for (const x of [-4.5, -2.4, 2.4, 4.5]) add(scene, new THREE.Mesh(cil(0.24, 0.28, 4.8, 12), toon('#efe2c6')), PX + x, 2.4, -6.6, 0.03);
  add(scene, new THREE.Mesh(box(2.0, 2.8, 0.1), toon('#6a4428')), PX, 1.4, -6.95, 0.03);
  ASSENTO_P = add(scene, new THREE.Mesh(box(0.7, 0.42, 0.4), toon('#b8a07c')), PX + 1.4, 0.21, -1.6, 0.02);   // o assento de Eli (só nos planos dele)
  for (const [x, z, s] of [[-8, -6, 1.3], [8.5, -5.5, 1.2], [-11, -2, 1.1]]) oliveira(PX + x, z, s);
  for (const [x, z, s] of [[-5.5, 0.5, 0.8], [6.5, 1.5, 0.7]]) arbusto(PX + x, z, s);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8b070', '#a8a466', '#c0b87a'][i % 3])), PX + x, -r * 0.55, -40 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
  // o campo seco (à direita, mais longe), onde a chuva cai
  add(scene, new THREE.Mesh(box(14, 0.07, 8), toon('#c8a868')), PX + 22, 0.01, -3, 0);
  for (let i = 0; i < 26; i++) add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.35, 5), toon('#b89a50')), PX + 16 + (i % 9) * 1.4 + rnd(i) * 0.4, 0.17, -5.5 + (i / 9 | 0) * 2.0 + rnd(i * 3) * 0.5, 0.01);
}
const NUV_CHUVA = new THREE.Group(); scene.add(NUV_CHUVA);
{ const nm = toon('#9aa4b8', { emissive: new THREE.Color('#9aa4b8'), emissiveIntensity: 0.2 }); for (let i = 0; i < 7; i++) add(NUV_CHUVA, new THREE.Mesh(esfera(1.0 + rnd(i * 4) * 0.5, 14, 10), nm), (i - 3) * 1.1, rnd(i * 5) * 0.5, rnd(i * 2) * 0.8, 0.04).scale.set(1.3, 0.7, 1); }
NUV_CHUVA.position.set(PX + 21, 5.4, -3.5);
const COLUNA_REF = add(scene, new THREE.Mesh(cil(0.22, 0.26, 3.2, 12), toon('#efe2c6')), PX + 0.55, 1.6, 0.2, 0.03);
const DEGRAU = add(scene, new THREE.Mesh(box(1.6, 0.6, 1.1), toon('#ffffff', { map: pedraTx('#d0bc98', 1) })), PX + 0.2, 0.3, -3.0, 0.03);
const CHUVA = Array.from({ length: 140 }, () => { const m = new THREE.Mesh(box(0.025, 0.32, 0.025), new THREE.MeshBasicMaterial({ color: '#cfe6ff', transparent: true, opacity: 0.85 })); scene.add(m); return m; });

const GLOWS = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); scene.add(m); return m; });
const GLOWS_V = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 248, 225))); scene.add(m); return m; });
const GLOWS_D = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(255, 240, 190)), transparent: true, opacity: 0, depthWrite: false, fog: false })); scene.add(m); return m; });
let _gi = 0, _gv = 0, _gd = 0;
function glowD(x, y, z, s, o) { const m = GLOWS_D[_gd++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function glowV(x, y, z, s, o) { const m = GLOWS_V[_gv++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
const lampGlow = (k = 1) => { for (const [x, y, z] of FLAMAS) glow(x, y + 0.01, z + 0.02, 0.13, 0.4 * k); glow(LX, 0.72, LZ + 0.05, 0.9, 0.22 * k); glow(6.36, 2.09, -2.5, 0.5, 0.45 * k); };
// a voz: SÓ uma luz suave sobre a arca, contra a cortina (sem figura, sem clarão)
function voz(k) { if (k <= 0.001) return; glowV(AX, 1.25, AZ - 0.25, 2.6, 0.42 * k); glowV(AX, 1.15, AZ - 0.2, 1.0, 0.55 * k); VOZ_L.intensity = 2.6 * k; }
// um chamado: sobe em 0,45 s e baixa em 1 s (contínuo, nunca pisca)
const chamado = (t, t0, sobe = 0.45, desce = 1.0) => t < t0 ? 0 : t < t0 + sobe ? sm((t - t0) / sobe) : 1 - sm((t - t0 - sobe) / desce);

// ——— personagens ———
const ELENCO = {
  samuel: { pele: '#eabf96', manto: '#f4ecd8', barra: '#c8a060', faixa: '#4a7ab0', cabelo: '#4a2c1a', estilo: 'curto' },
  samuelM: { pele: '#eabf96', manto: '#f4ecd8', barra: '#c8a060', faixa: '#4a7ab0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#5a3a24' },   // o mesmo Samuel, já moço (barba curta)
  eli: { pele: '#e2b48c', manto: '#4a5a9a', barra: '#d8a840', faixa: '#d8a840', estilo: 'careca', barba: '#f2f0ea', barbaLonga: true, velho: '#f2f0ea', turvo: true, turbante: '#f4f0e6', turbanteAlto: true, turbante2: '#d8a840' },
  hofni: { pele: '#d9a87e', manto: '#a8402a', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  fineias: { pele: '#c99a72', manto: '#7a3a8a', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  ofer: { pele: '#c99a72', manto: '#8a9a5a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  p1: { pele: '#e2b98f', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  p2: { pele: '#d0a07a', manto: '#c86a5a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  p3: { pele: '#b98a62', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  p4: { pele: '#e2b48c', manto: '#d0a040', faixa: '#7a4a2a', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  p5: { pele: '#c99a72', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#2a1d16', estilo: 'curto' },
  p6: { pele: '#d9a87e', manto: '#9a6a8a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'longo', cilios: true },
  p7: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto', barba: '#8a5a2a' },
  p8: { pele: '#b98a62', manto: '#a8784a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto' },
  p9: { pele: '#d9a87e', manto: '#6a6aa8', faixa: '#f2e6c8', cabelo: '#4a3a2a', estilo: 'curto', barba: '#4a3a2a' },
  p10: { pele: '#c99a72', manto: '#b8584a', faixa: '#5a2a1a', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
};
const HD = { samuelM: 1.6, samuel: 2.2, eli: 2.2, hofni: 1.5, fineias: 1.5, ofer: 1.5 };
const ESC = { samuel: 0.68, p5: 0.75, p8: 0.75 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, o = {}) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, o.y || 0, z); c.roll = o.roll || 0;
  if (o.esc) c.m.scale.setScalar(o.esc);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const pos = (k, x, z, esc) => { cards[k].m.position.set(x, 0, z); if (esc) cards[k].m.scale.setScalar(esc); cam.updateMatrixWorld(); };
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), u = 0.002 * m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = 0.002 * m.scale.x, r = (u - 300) * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const corre = (t, ph = 0) => { const w = t * 13 + ph; return { walk: w, bob: -Math.abs(Math.sin(w)) * 0.03, lean: 12, armL: 0.9 + 0.55 * Math.sin(w), bendL: -0.6, armR: 0.9 - 0.55 * Math.sin(w), bendR: -0.6 }; };   // braços dobrados, um sobe enquanto o outro desce (oposição)
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const VIVA = { armL: 2.2, bendL: -0.35, armR: 2.2, bendR: -0.35 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };
const MOSTRA = { ...ik(-1, 150, 470), ...ik(1, 450, 470) };
const APONTA_E = { armL: 1.55, bendL: -0.05 }, APONTA_D = { armR: 1.55, bendR: -0.05 };
const DEDO_CIMA = { ...ik(1, 372, 410), dedoFrente: true };   // mão à frente do peito, na altura do queixo, desenhada por cima da barba   // [revisão] mão à frente do peito, na altura do queixo, o indicador para o alto   // braço esticado para cima, ao lado da cabeça, indicador para o alto (não pode parecer coçar a cabeça)   // indicador para cima ("liguei os pontos")
const OUVE = { ...ik(1, 452, 330) };   // [revisão] a mão direita vai até a orelha (cotovelo abaixo do ombro), nunca acima da cabeça
const maoAte = (k, side, Wp) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v); };
function maoVis(k, side, Wp) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d);
  return maoAte(k, side, C.clone().add(d.multiplyScalar(tt)));
}
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const aceno = (t, a, d = 0.7, amp = 7) => t >= a && t < a + d ? amp * Math.max(0, Math.sin((t - a) / d * Math.PI * 2)) : 0;
// fala: boca abrindo e fechando (A e B com os MESMOS olhos e sobrancelhas — checklist do LEIA-ME)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// Samuel deitado na esteira (cartão deitado, roll +90°: a cabeça para a esquerda, no travesseiro), coberto
const ROLL = Math.PI / 2;
function samuelDeitado(t, e, L, extra = {}) { pessoa('samuel', MX + 0.68, MZ + 0.02, { e, blink: false, look: 0, semSombra: true, ...SOLTO, travesseiro: '#e8d8b0', cobertor: '#c8584a', ...extra }, L, { y: 0.27, roll: ROLL }); }
function eliDeitado(t, e, L) { pessoa('eli', EBX + 1.0, EBZ + 0.12, { e, blink: false, look: 0, semSombra: true, ...SOLTO, travesseiro: '#c8a87a', cobertor: '#6a7ab0' }, L, { y: 0.82, roll: ROLL }); }

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
const AMB = {
  noite: { top: '#0a1236', hor: '#2a3a70', hs: '#7a84b8', hg: '#221e2e', hi: 0.95, kc: '#c8d0ff', ki: 0.45, luz: '#e6e2ee', fog: '#1a2450', nuv: '#3a4470' },
  noiteFechada: { top: '#060a24', hor: '#1a2858', hs: '#6a74a8', hg: '#1a1828', hi: 0.85, kc: '#b8c0f0', ki: 0.4, luz: '#e0dcea', fog: '#141c40', nuv: '#2a3460' },
  dentro: { top: '#0a1236', hor: '#2a3a70', hs: '#e8d0b8', hg: '#4a3a40', hi: 1.55, kc: '#ffc890', ki: 0.8, luz: '#fff0e0', fog: '#2a2028', nuv: '#3a4470' },
  manhaDentro: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff0dc', hg: '#7a6a58', hi: 2.1, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#e0d0b0', nuv: '#ffffff' },
  aurora: { top: '#3a5aa8', hor: '#f4b080', hs: '#ffe4d0', hg: '#6a5a58', hi: 1.8, kc: '#ffc8a0', ki: 1.3, luz: '#fff0e4', fog: '#d8b0a0', nuv: '#ffd8c8' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  nublado: { top: '#6a7a98', hor: '#c8c8c0', hs: '#e8ecf0', hg: '#7a7a68', hi: 2.0, kc: '#eef0f4', ki: 1.4, luz: '#f4f6f8', fog: '#c8ccd0', nuv: '#dde2ea' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// dentro do templo à noite: a lâmpada acesa e a lamparina do canto de Eli
function dentro(k = 1) { LAMP_L.intensity = 2.4 * k; LAMP_E.intensity = 1.5 * k; lampGlow(k); return ambiente(AMB.dentro); }
const lua = (x, z, y = 26) => { LUA.visible = true; LUA.position.set(x, y, z - 130); };
function noiteFora(L0 = AMB.noite) { ESTRELAS.visible = true; LUZ_CASA.intensity = 1.6; return ambiente(L0); }

// plano a dois no canto de Eli: d = distância, dx = câmera de lado (+ = da esquerda), dy = subir o olhar
function dois(t, a, b, d0, d1, dx = 0, dy = 0) { const xc = (SE[0] + ES[0]) / 2, zc = (SE[1] + ES[1]) / 2; camMove(t, a, b, [xc - dx, 1.3, zc + d0], [xc - dx, 1.3, zc + d1], [xc, 0.95 + dy, zc], [xc, 0.95 + dy, zc], 40); }
// o momento-título: da esquerda e da frente, a luz sobre a arca no alto à esquerda, o menino à direita, olhando para ela
// [revisão] a câmera fica na linha que vai da luz (sobre a arca) até o menino, do lado de fora: a luz fica atrás dele, no terço de cima; a lâmpada e os jarros saem do quadro
const _dir = (() => { const dx = (MX - 0.35) - AX, dz = (MZ + 0.05) - (AZ - 0.25), n = Math.hypot(dx, dz); return [dx / n, dz / n]; })();
const camTit = (d, h) => [MX - 0.35 + _dir[0] * d, h, MZ + 0.05 + _dir[1] * d];
const TIT0 = [camTit(2.45, 1.4), camTit(2.3, 1.4), [MX - 0.35, 0.78, MZ + 0.05], [MX - 0.35, 0.78, MZ + 0.05]];
const TIT1 = [camTit(2.0, 1.35), camTit(1.9, 1.35), [MX - 0.35, 0.72, MZ + 0.05], [MX - 0.35, 0.72, MZ + 0.05]];
// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const [k, c] of Object.entries(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; c.m.scale.setScalar(ESC[k] || 1); }
  GLOWS.forEach(m => m.visible = false); GLOWS_V.forEach(m => m.visible = false); GLOWS_D.forEach(m => m.visible = false); _gi = 0; _gv = 0; _gd = 0;
  CHUVA.forEach(m => m.visible = false); DEGRAU.visible = false; COLUNA_REF.visible = t >= 73.8 && t < 76.1; COBERTOR3.visible = (t >= 17.75 && t < 18.75) || (t >= 30.0 && t < 35.45); ASSENTO_P.visible = t >= 53.35 && t < 56.6; NUV_CHUVA.visible = false; NUV_ESC.visible = false;
  LUA.visible = false; ESTRELAS.visible = false; LAMP_L.intensity = 0; LAMP_E.intensity = 0; VOZ_L.intensity = 0; LUZ_FORA.intensity = 0; LUZ_CASA.intensity = 0;
  PORTAS.forEach(g => g.rotation.y = 0); JAN_E.material.color.set('#2a3470');
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 4.35) {
    // ——— 1 · "naquela época tava um silêncio espiritual bizarro": o templo por fora, à noite, quieto; a câmera chega devagar ———
    L = noiteFora(); lua(TX - 14, 0, 30);
    camMove(t, 0, 4.35, [TX + 1.5, 3.2, 17], [TX + 0.8, 2.4, 11.5], [TX, 3.2, -4], [TX, 2.6, -4], 44);
  } else if (t < 6.8) {
    // ——— 2 · "quase não rolava visão nem recado": Eli sentado junto à porta, a mão em concha na orelha, olhando o céu — nada; baixa a mão e balança a cabeça ———
    L = noiteFora(); lua(TX - 6, 0, 34);
    camMove(t, 4.35, 6.8, [TX - 1.15, 1.6, 5.7], [TX - 1.2, 1.55, 5.2], [TX - 1.35, 1.05, 1.5], [TX - 1.35, 1.05, 1.5], 40);
    const ouve = t < 5.95;
    pessoa('eli', TX - 1.45, 1.55, { e: ouve ? 'semi' : 'sad', blink: false, look: 0.2, cima: ouve ? 0.8 : 0, sentado: true, ...(ouve ? { ...OUVE, armL: 0.3, bendL: -0.3 } : MAOS), nega: nega(t, 6.0, 6.75, 10) }, L);
  } else if (t < 9.05) {
    // ——— 3 · "e o Samuelzinho servia no templo": o menino abastece a lâmpada com azeite (o jarro inclina e o azeite cai no copinho) ———
    L = dentro();
    camMove(t, 6.8, 9.05, [LX - 0.4, 1.05, LZ + 3.2], [LX - 0.4, 1.0, LZ + 2.9], [LX - 0.4, 0.62, LZ], [LX - 0.4, 0.6, LZ], 42);
    const inc = ease(t, 7.6, 8.1), jarro = lerp(0.2, 1.9, inc), derr = ease(t, 8.0, 8.25);
    pessoa('samuel', LX - 0.72, LZ + 0.3, { e: 'focus', blink: B(2), look: 0.7, jarroAgua: jarro, derrama: derr, oleo: true, aguaY: 565, fase: t }, L);
  } else if (t < 11.45) {
    // ——— 4 · "ali do lado do Eli, que já tava com a visão toda falhando": Eli tateia com a mão à frente; Samuel pega a mão dele e o guia ———
    L = dentro();
    camMove(t, 9.05, 11.45, [0.3, 1.4, 2.0], [0.35, 1.45, 1.45], [0.3, 1.05, -2.0], [0.35, 1.15, -2.0], 42);
    pos('eli', 0.75, -2.0); pos('samuel', -0.15, -1.9);
    const pega = ease(t, 10.2, 10.7), maoEli = V3(0.75 - 0.5, 1.0, -1.95);
    const tateia = Math.sin(t * 3.2) * 0.05 * (1 - pega);
    pessoa('eli', 0.75, -2.0, { e: 'semi', blink: false, look: -0.3, lean: -3, cajado: true, ...maoVis('eli', -1, maoEli.clone().add(V3(tateia, tateia * 0.5, 0))), armR: 0.25, bendR: -0.3 }, L);
    pessoa('samuel', -0.15, -1.9, { e: pega > 0.5 ? 'happy' : 'focus', blink: false, look: 0.8, cima: 0.5, armL: 0.3, bendL: -0.3, ...maoVis('samuel', 1, V3(-0.15, 0.6, -1.85).lerp(maoEli, pega)) }, L);
    cards.eli.m.renderOrder = 1; cards.samuel.m.renderOrder = 2;
  } else if (t < 12.85) {
    // ——— 5 · "noite fechada": o templo por fora, o céu bem escuro, estrelas e a lua ———
    const k = ease(t, 11.45, 12.6);
    ESTRELAS.visible = true; LUZ_CASA.intensity = 1.2; L = ambiente(AMB.noite, AMB.noiteFechada, k); lua(TX + 10, 0, 34);
    camMove(t, 11.45, 12.85, [TX - 3, 1.4, 13], [TX - 3, 1.5, 12.2], [TX + 1, 4.5, -4], [TX + 1, 6.0, -4], 46);
  } else if (t < 14.15) {
    // ——— 6 · "a lâmpada ainda acesa": a lâmpada de Deus inteira, os sete copinhos com chama ———
    L = dentro();
    camMove(t, 12.85, 14.15, [LX + 0.1, 0.95, LZ + 2.3], [LX + 0.05, 0.92, LZ + 2.05], [LX, 0.45, LZ], [LX, 0.47, LZ], 40);
  } else if (t < 15.85) {
    // ——— 7 · "e a arca ali": a arca dourada sobre o estrado; Samuel dorme na esteira, na frente dela ———
    L = dentro();
    camMove(t, 14.15, 15.85, [DCX, 2.8, 1.9], [DCX, 2.6, 1.2], [DCX, 0.55, -3.4], [DCX, 0.55, -3.4], 42);
    samuelDeitado(t, 'sleep', L);
  } else if (t < 17.75) {
    // ——— 8 · "do nada, alguém chama 'Samuel!'": uma luz suave cresce sobre a arca; o menino abre os olhos ———
    L = dentro(); voz(chamado(t, 16.4, 0.45, 1.1));
    camMove(t, 15.85, 17.75, [DCX, 1.9, 1.7], [DCX, 1.8, 1.35], [DCX, 0.8, -3.6], [DCX, 0.85, -3.7], 42);
    samuelDeitado(t, t >= 17.0 ? 'focus' : 'sleep', L);
  } else if (t < 18.75) {
    // ——— 9 · "e ele levanta": corte — já sentado na esteira, olhando para o lado de Eli ———
    // [revisão] lev = ease(17.85, 18.5): ele sobe da esteira até ficar de pé (y -0,35 → 0, inclinação 20 → 0), as mãos de apoio viram soltas; o cobertor cai para o lado
    L = dentro();
    camAt([MX + 0.35, 1.75, MZ + 2.7], [MX + 0.25, 0.5, MZ], 42);
    const lev = ease(t, 17.85, 18.5), apoio = 1 - ease(t, 18.1, 18.5);
    COBERTOR3.position.set(MX + 0.15 + 0.55 * lev, 0.072, MZ + 0.05 + 0.1 * lev); COBERTOR3.rotation.y = 0.5 * lev;
    const braco = apoio > 0.5 ? { ...ik(-1, 180, 900), ...ik(1, 420, 900) } : SOLTO;
    pessoa('samuel', MX + 0.15, MZ + 0.1, { e: 'surprised', blink: false, look: 0.9, lean: lerp(20, 0, lev), ...braco }, L, { y: lerp(-0.35, 0, lev) });
  } else if (t < 20.45) {
    // ——— 10 · "correndo, vai no Eli todo pronto": o menino atravessa o templo correndo, da esteira até o canto de Eli ———
    // [revisão] câmera FIXA no meio do trajeto: ele atravessa o quadro correndo
    L = dentro();
    const x0 = MX + 0.8, x1 = SE[0] - 0.75, k = clamp((t - 18.75) / 1.6), x = lerp(x0, x1, k), xm = (x0 + x1) / 2;
    camAt([xm, 1.4, -2.05 + 6.2], [xm, 0.75, -2.05], 46);
    pessoa('samuel', x, -2.05, { e: 'focus', blink: false, look: 1, ...corre(t) }, L);
  } else if (t < 21.95) {
    // ——— 11 · "'tô aqui, você chamou'": Samuel diante de Eli, que acordou e está de pé junto à cama; a mão no peito, todo pronto ———
    L = dentro();
    dois(t, 20.45, 21.95, 4.5, 4.2);
    pessoa('eli', ES[0], ES[1], { e: 'semi', blink: false, look: -0.7, ...SOLTO }, L);
    pessoa('samuel', SE[0], SE[1], { e: fala(t, 20.53, 21.85, 'falaFeliz', 'alegre'), blink: false, look: 0.9, cima: 0.3, ...PEITO, armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 24.6) {
    // ——— 12 · "e o Eli: 'não, para, volta deitar'": de outro ângulo — Eli balança a cabeça e aponta de volta para a esteira ———
    L = dentro();
    dois(t, 21.95, 24.6, 4.0, 3.8, 0.7);
    const aponta = t >= 23.45;
    pessoa('eli', ES[0], ES[1], { e: fala(t, 22.4, 24.3, 'falaSereno', 'semi'), blink: false, look: -0.6, nega: nega(t, 22.6, 23.35, 14), ...(aponta ? { ...APONTA_E, armR: 0.3, bendR: -0.3 } : MAOS) }, L);
    pessoa('samuel', SE[0], SE[1], { e: aponta ? 'confuso' : 'alegre', blink: false, look: aponta ? -0.9 : 0.9, cima: 0.3, ...SOLTO }, L);
  } else if (t < 25.5) {
    // ——— 13 · "e isso acontece de novo": de volta à esteira; a luz suave sobre a arca outra vez; os olhos abrem ———
    L = dentro(); voz(chamado(t, 24.7, 0.4, 0.9));
    camAt([DCX, 2.3, 1.6], [DCX, 0.7, -3.5], 42);
    samuelDeitado(t, t >= 25.05 ? 'focus' : 'sleep', L);
  } else if (t < 26.35) {
    // ——— 14 · "de novo": correndo de novo até Eli (visto mais de perto) ———
    L = dentro();
    const x0 = -0.05, x1 = SE[0] - 0.6, k = clamp((t - 25.5) / 0.85), x = lerp(x0, x1, k), xm = (x0 + x1) / 2;
    camAt([xm + 0.3, 1.3, -2.05 + 5.0], [xm, 0.72, -2.05], 44);
    pessoa('samuel', x, -2.05, { e: 'focus', blink: false, look: 1, ...corre(t, 1) }, L);
  } else if (t < 27.2) {
    // ——— 15 · "e de novo": Eli balança a cabeça mais uma vez (visto da direita) ———
    L = dentro();
    dois(t, 26.35, 27.2, 4.2, 4.1, -0.6);
    pessoa('eli', ES[0], ES[1], { e: 'semi', blink: false, look: -0.6, nega: nega(t, 26.4, 27.15, 16), ...MAOS }, L);
    pessoa('samuel', SE[0], SE[1], { e: 'focus', blink: false, look: 0.9, cima: 0.3, ...PEITO, armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 28.05) {
    // ——— 16 · "três vezes": a terceira vez — a luz sobre a arca, o menino acorda de novo (de mais alto) ———
    L = dentro(); voz(chamado(t, 27.25, 0.4, 0.8));
    camAt([DCX + 0.3, 2.9, 2.0], [DCX, 0.55, -3.3], 40);
    samuelDeitado(t, t >= 27.6 ? 'focus' : 'sleep', L);
  } else if (t < 30.0) {
    // ——— 17 · "juro. e o mais doido?": a terceira — Eli de novo balança a cabeça; Samuel abre os braços, confuso ———
    L = dentro();
    dois(t, 28.05, 30.0, 4.6, 4.3);
    pessoa('eli', ES[0], ES[1], { e: 'semi', blink: false, look: -0.6, nega: nega(t, 28.1, 28.85, 16), ...MAOS }, L);
    const abre = t >= 28.8;
    pessoa('samuel', SE[0], SE[1], { e: abre ? 'confuso' : 'focus', blink: false, look: abre ? 0 : 0.9, cima: 0.3, ...(abre ? ABRE : SOLTO) }, L);
  } else if (t < 33.95) {
    // ——— 18 · "o Samuel nem sacava ainda como era reconhecer a voz do Senhor": sentado na esteira, confuso; a luz suave sobre a arca, atrás dele, e ele olhando para o outro lado ———
    L = dentro(); voz(0.75 * ease(t, 32.5, 33.2));
    camMove(t, 30.0, 33.95, [MX + 0.5, 1.6, MZ + 3.4], [MX + 0.45, 1.55, MZ + 3.0], [MX + 0.1, 1.05, MZ - 1.0], [MX + 0.1, 1.1, MZ - 1.0], 42);
    const coca = t >= 30.6 && t < 32.2;
    pessoa('samuel', MX + 0.15, MZ + 0.1, { e: 'confuso', blink: B(3), look: t < 31.6 ? -0.6 : 0.8, chao: true, ...(coca ? { ...ik(1, 420, 190), armL: 0.3, bendL: -0.3 } : SOLTO) }, L);
  } else if (t < 35.45) {
    // ——— 19 · "então pra ele era só…": Samuel fala sozinho e aponta para o lado de Eli ———
    L = dentro(); voz(0.75 * (1 - ease(t, 33.95, 34.8)));
    camAt([MX + 0.45, 1.05, MZ + 2.0], [MX + 0.3, 0.75, MZ], 40);
    pessoa('samuel', MX + 0.15, MZ + 0.1, { e: fala(t, 34.0, 35.4, 'falaConfuso', 'confuso'), blink: false, look: 0.8, chao: true, ...APONTA_D, armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 37.4) {
    // ——— 20 · "'o Eli tá me chamando de madrugada'": e Eli, na verdade, dorme tranquilo na cama dele ———
    L = dentro(); JAN_E.material.color.set('#1a2458');
    camMove(t, 35.45, 37.4, [EBX - 0.05, 2.3, EBZ + 5.4], [EBX - 0.05, 2.2, EBZ + 5.0], [EBX - 0.05, 0.8, EBZ], [EBX - 0.05, 0.8, EBZ], 42);
    eliDeitado(t, 'sleep', L);
  } else if (t < 40.15) {
    // ——— 21 · "aí o Eli finalmente liga os pontos e manda": Eli ergue o dedo e olha para o alto — entendeu; Samuel diante dele ———
    L = dentro();
    dois(t, 37.4, 40.15, 4.4, 4.1);
    const liga = t >= 38.6;
    pessoa('eli', ES[0], ES[1], { e: fala(t, 39.6, 40.0, 'falaSereno', 'semi'), blink: false, look: liga ? 0 : -0.6, cima: liga ? 0.7 : 0, ...(liga ? { ...DEDO_CIMA, armL: 0.3, bendL: -0.3 } : MAOS) }, L);
    pessoa('samuel', SE[0], SE[1], { e: 'focus', blink: false, look: 0.9, cima: 0.3, ...SOLTO }, L);
  } else if (t < 42.5) {
    // ——— 22 · "'deita e, se chamar de novo, responde'": da esquerda — Eli com a mão no ombro do menino, explica e aponta para o alto ———
    L = dentro();
    dois(t, 40.15, 42.5, 4.2, 4.0, 0.9);
    pos('eli', ES[0], ES[1]); pos('samuel', SE[0], SE[1]);
    const cima = t >= 41.0;
    pessoa('eli', ES[0], ES[1], { e: fala(t, 40.21, 42.4, 'falaSereno', 'semi'), blink: false, look: -0.7, ...maoVis('eli', -1, doCartao('samuel', 380, 470)), ...(cima ? { ...DEDO_CIMA } : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('samuel', SE[0], SE[1], { e: 'focus', blink: false, look: 0.9, cima: 0.3, ...SOLTO, aceno: aceno(t, 41.5, 0.6, 7) }, L);
    cards.samuel.m.renderOrder = 1; cards.eli.m.renderOrder = 2;
  } else if (t < 44.4) {
    // ——— 23 · "'fala, porque eu tô ouvindo'": de frente, mais perto — Eli ensina com a mão em concha na orelha; Samuel imita o gesto ———
    L = dentro();
    dois(t, 42.5, 44.4, 4.7, 4.55, -0.35, 0.1);
    pessoa('eli', ES[0], ES[1], { e: fala(t, 42.56, 44.3, 'falaSereno', 'semi'), blink: false, look: -0.7, ...OUVE, armL: 0.3, bendL: -0.3 }, L);
    const imita = t >= 43.2;
    pessoa('samuel', SE[0], SE[1], { e: imita ? 'alegre' : 'focus', blink: false, look: 0.9, cima: 0.3, ...(imita ? { ...OUVE, armL: 0.3, bendL: -0.3 } : SOLTO) }, L);
  } else if (t < 47.4) {
    // ——— 24 · "e quando a voz chama 'Samuel, Samuel'": deitado na esteira; a luz sobre a arca cresce duas vezes; os olhos abrem ———
    L = dentro(); voz(Math.max(chamado(t, 45.25, 0.45, 0.7), chamado(t, 46.25, 0.45, 1.1)));
    camMove(t, 44.4, 47.4, [DCX, 2.5, 2.0], [DCX, 2.0, 1.4], [DCX, 0.7, -3.4], [DCX, 0.8, -3.6], 42);
    samuelDeitado(t, t >= 45.75 ? 'focus' : 'sleep', L);
  } else if (t < 49.0) {
    // ——— 25 · MOMENTO-TÍTULO "ele responde certinho": de pé, ajoelha (descida contínua) de mãos postas, virado para a luz sobre a arca, e responde ———
    L = dentro(); voz(0.85);
    camMove(t, 47.4, 49.0, ...TIT0, 34);
    const aj = ease(t, 47.45, 47.95);
    pessoa('samuel', SK[0], SK[1], { e: fala(t, 47.68, 48.9, 'falaCalmo', 'calmo'), blink: false, look: 0, cima: 0.7, ajoelhado: aj, ...MAOS }, L);
  } else if (t < 51.3) {
    // ——— 26 · "e vem um recado pesadíssimo": mais perto — o menino de joelhos escuta, os olhos se arregalam ———
    L = dentro(); voz(0.85 + 0.15 * ease(t, 49.0, 50.0));
    camMove(t, 49.0, 51.3, ...TIT1, 34);
    const pesa = t >= 49.9;
    pessoa('samuel', SK[0], SK[1], { e: pesa ? 'medo' : 'calmo', blink: false, look: 0, cima: 0.7, ajoelhado: true, ...MAOS }, L);
  } else if (t < 53.35) {
    // ——— 27 · "que ia cair tudo sobre a casa do Eli": lá fora, nuvens pesadas descem sobre a casa de Eli; Eli à porta, olhando para cima ———
    L = noiteFora(); lua(TX - 6, 0, 34);
    NUV_ESC.visible = true; NUV_ESC.position.set(CASA_E[0] + lerp(-3, 0, ease(t, 51.3, 53.0)), lerp(7.2, 4.6, ease(t, 51.3, 53.2)), CASA_E[1] - 1.4);
    camMove(t, 51.3, 53.35, [CASA_E[0] - 0.6, 1.8, 7.5], [CASA_E[0] - 0.6, 1.7, 6.8], [CASA_E[0] - 0.4, 2.8, -1.5], [CASA_E[0] - 0.4, 2.6, -1.5], 44);
    pessoa('eli', CASA_E[0] - 0.6, CASA_E[1] + 0.75, { e: 'medo', blink: false, look: 0, cima: 0.7, cajado: true, armL: 0.3, bendL: -0.3 }, mixc(L, '#d8d4e4', 0.2));
  } else if (t < 55.3) {
    // ——— 28 · "porque ele sabia das tretas dos filhos": de dia, no pátio — os dois filhos de Eli tomam a cesta de quem veio ofertar, rindo; Eli, sentado, vê ———
    L = ambiente(AMB.dia);
    camMove(t, 53.35, 55.3, [PX + 0.05, 1.6, 6.3], [PX + 0.05, 1.55, 5.9], [PX + 0.05, 1.0, -1.0], [PX + 0.05, 1.0, -1.0], 48);
    pos('ofer', PX - 1.35, -0.8); pos('hofni', PX - 0.45, -0.9); pos('fineias', PX + 0.4, -0.7);
    const tira = ease(t, 53.6, 54.3), cesta = V3(PX - 1.35, 0.95, -0.7).lerp(V3(PX - 0.45, 1.05, -0.75), tira);
    CESTA.visible = true; CESTA.position.copy(cesta);
    pessoa('ofer', PX - 1.35, -0.8, { e: tira > 0.5 ? 'medo' : 'neutral', blink: false, look: 0.8, ...(tira < 0.5 ? { ...maoVis('ofer', 1, cesta.clone().add(V3(-0.15, 0, 0))), ...maoVis('ofer', -1, cesta.clone().add(V3(-0.3, 0, 0))) } : { ...MOSTRA }) }, L);
    pessoa('hofni', PX - 0.45, -0.9, { e: tira > 0.5 ? 'sorrisoFalso' : 'focus', blink: false, look: -1, ...maoVis('hofni', -1, cesta.clone().add(V3(0.12, 0, 0))), ...(tira > 0.5 ? maoVis('hofni', 1, cesta.clone().add(V3(0.3, 0, 0))) : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('fineias', PX + 0.4, -0.7, { e: 'sorrisoFalso', blink: false, look: -1, armL: 0.3, bendL: -0.3, ...PALMA_D }, L);
    pessoa('eli', PX + 1.4, -1.25, { e: 'sad', blink: false, look: -0.8, sentado: true, ...MAOS }, L);
  } else if (t < 56.6) {
    // ——— 29 · "e não segurou": Eli ergue a mão sem força na direção dos filhos e logo baixa, olhando para o chão; eles seguem rindo ———
    L = ambiente(AMB.dia);
    camAt([PX + 0.6, 1.35, 4.4], [PX + 0.6, 0.95, -1.0], 44);
    CESTA.visible = true; CESTA.position.set(PX - 0.1, 1.05, -0.75);
    const sobe = ease(t, 55.35, 55.7) * (1 - ease(t, 56.0, 56.4));
    pessoa('eli', PX + 1.4, -1.25, { e: 'sad', blink: false, look: sobe > 0.3 ? -0.8 : 0, armR: 0.3, bendR: -0.3, armL: lerp(0.55, 1.1, sobe), bendL: lerp(-2.75, -0.7, sobe), sentado: true }, L);
    pos('hofni', PX - 0.25, -0.9);
    pessoa('hofni', PX - 0.25, -0.9, { e: 'sorrisoFalso', blink: false, look: 1, ...maoVis('hofni', -1, V3(PX - 0.25, 1.05, -0.75)), ...maoVis('hofni', 1, V3(PX + 0.05, 1.05, -0.75)) }, L);
    pessoa('fineias', PX + 0.4, -0.7, { e: 'sorrisoFalso', blink: false, look: -1, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 57.45) {
    // ——— 30 · "de manhã": o templo por fora, o céu clareando ———
    const k = ease(t, 56.6, 57.45);
    L = ambiente(AMB.aurora, AMB.dia, 0.15 + 0.5 * k);
    camAt([TX + 1.2, 2.2, 12.5], [TX, 2.8, -4], 44);
  } else if (t < 59.2) {
    // ——— 31 · "o Samuel abre as portas do templo": por dentro, o menino empurra as duas folhas; a luz da manhã entra ———
    L = ambiente(AMB.dentro, AMB.manhaDentro, ease(t, 57.9, 58.9)); LAMP_L.intensity = 1.2;
    const abre = ease(t, 58.0, 58.85);
    PORTAS.forEach((g, i) => g.rotation.y = (i ? 1 : -1) * 1.25 * abre);
    LUZ_FORA.intensity = 2.4 * abre;
    camAt([2.7, 1.3, FZ - 2.9], [-0.05, 1.05, FZ - 0.2], 44);   // de lado: a porta fica à esquerda e os braços do menino vão até ela
    glow(0, 1.3, FZ + 0.6, 2.4, 0.18 * abre);
    // [revisão] as mãos seguem a borda de cada folha (calculada pela rotação da folha); o menino avança junto com a porta
    const zs = FZ - 0.42 + 0.75 * abre;
    pos('samuel', 0.0, zs);
    const borda = i => { const sd = i ? 1 : -1, th = PORTAS[i].rotation.y, lx = -sd * FW / 2; return V3(sd * FW / 2 + lx * Math.cos(th), 0.8, FZ + 0.1 - lx * Math.sin(th) - 0.06); };
    const [b0, b1] = [borda(0), borda(1)], u0 = paraCartao('samuel', b0)[0], u1 = paraCartao('samuel', b1)[0];
    const [bE, bD] = u0 < u1 ? [b0, b1] : [b1, b0];
    const solta = ease(t, 58.7, 59.0);
    const maos = solta < 0.5 ? { ...maoVis('samuel', -1, bE), ...maoVis('samuel', 1, bD) } : ABRE;
    pessoa('samuel', 0.0, zs, { e: abre > 0.7 ? 'alegre' : 'focus', blink: false, look: -0.6, lean: -4, ...maos }, mixc(L, '#fff6e4', abre * 0.4));
  } else if (t < 61.15) {
    // ——— 32 · "com um medo real de contar": o menino de perto, as mãos no peito, olha de lado para onde está Eli ———
    L = ambiente(AMB.manhaDentro); LUZ_FORA.intensity = 2.4; PORTAS.forEach((g, i) => g.rotation.y = (i ? 1 : -1) * 1.25);
    camMove(t, 59.2, 61.15, [0.75, 0.98, -0.2 + 1.85], [0.75, 0.98, -0.2 + 1.65], [0.75, 0.8, -0.2], [0.75, 0.8, -0.2], 40);
    pessoa('samuel', 0.75, -0.2, { e: 'medo', blink: false, look: t < 60.2 ? 0.9 : 0, ...PEITO, ...PEITO_E, nega: Math.sin(t * 40) * 1.2 }, L);
  } else if (t < 63.2) {
    // ——— 33 · "mas o Eli puxa e insiste": Eli, de pé com o cajado, puxa o menino pelo ombro para perto e insiste ———
    L = ambiente(AMB.manhaDentro); LUZ_FORA.intensity = 2.4;
    const xs = lerp(0.85, 1.15, ease(t, 61.7, 62.15));
    camMove(t, 61.15, 63.2, [1.5, 1.35, 3.7], [1.5, 1.35, 3.45], [1.5, 1.0, -0.3], [1.5, 1.0, -0.3], 42);
    pos('samuel', xs, -0.2); pos('eli', 1.95, -0.35);
    const puxa = t >= 61.55 && t < 62.3;
    pessoa('eli', 1.95, -0.35, { e: fala(t, 62.3, 63.1, 'falaSereno', 'semi'), blink: false, look: -0.8, cajado: true, ...(t < 61.55 ? { armL: 0.3, bendL: -0.3 } : puxa ? maoVis('eli', -1, doCartao('samuel', 390, 470)) : PALMA_E) }, L);
    pessoa('samuel', xs, -0.2, { e: 'medo', blink: false, look: 0.8, cima: 0.3, ...PEITO, ...PEITO_E, lean: puxa ? -4 : 0 }, L);
    cards.eli.m.renderOrder = 2;
  } else if (t < 65.75) {
    // ——— 34 · "e ele conta tudo sem esconder nada": da esquerda — o menino conta, as mãos abertas; Eli escuta, a cabeça baixa ———
    // [revisão] pose fixa (ABRE), só a boca anima; câmera 0,3 mais para a esquerda
    L = ambiente(AMB.manhaDentro); LUZ_FORA.intensity = 2.4;
    camMove(t, 63.2, 65.75, [0.75, 1.3, 3.95], [0.85, 1.3, 3.7], [1.5, 0.95, -0.3], [1.5, 0.95, -0.3], 40);
    pessoa('eli', 1.95, -0.35, { e: 'sad', blink: false, look: -0.8, cajado: true, armL: 0.3, bendL: -0.3, aceno: 5 }, L);
    pessoa('samuel', 1.15, -0.2, { e: fala(t, 63.5, 65.6, 'falaTriste', 'sad'), blink: false, look: 0.8, cima: 0.3, ...ABRE }, L);
  } else if (t < 70.15) {
    // ——— 35 · "e o Eli só solta um 'é o Senhor… que seja feito'": Eli de perto, a mão no peito, aceita; no fim fecha os olhos em paz ———
    // [revisão] boca neutra fora das sílabas (semiN = olhos de semi); no fim, olhos fechados em paz (serenoSorri)
    L = ambiente(AMB.manhaDentro); LUZ_FORA.intensity = 2.4;
    camMove(t, 65.75, 70.15, [1.95, 1.5, -0.35 + 3.2], [1.95, 1.5, -0.35 + 2.85], [1.95, 1.3, -0.35], [1.95, 1.32, -0.35], 40);
    const fim = t >= 69.55;
    pessoa('eli', 1.95, -0.35, { e: fim ? 'serenoSorri' : fala(t, 67.44, 69.4, 'falaSereno', 'semiN'), blink: false, look: 0, cajado: true, ...PEITO, armL: 0.3, bendL: -0.3, aceno: fim ? 6 : 0 }, L);
  } else if (t < 73.8) {
    // ——— 36 · "e dali pra frente a vida do Samuel meio que muda de eixo": lá fora, de manhã, o menino diante do templo; uma luz suave ao lado dele; a câmera gira em volta ———
    L = ambiente(AMB.dia);
    const a = lerp(-0.55, 0.75, ease(t, 70.15, 73.8)), c = [TX + 0.2, 2.4];
    camAt([c[0] + Math.sin(a) * 3.6, 1.35, c[1] + Math.cos(a) * 3.6], [c[0], 0.85, c[1]], 42);
    const pr = ease(t, 70.6, 71.6);
    const lado = V3(-Math.cos(a), 0, Math.sin(a));   // [revisão] à esquerda na tela, contra a parede clara (longe da porta escura)
    glowD(c[0] + lado.x * 0.62, 1.0, c[1] + lado.z * 0.62 - 0.15, 1.25, 0.95 * pr); glowV(c[0] + lado.x * 0.62, 1.0, c[1] + lado.z * 0.62 - 0.15, 0.6, 0.35 * pr);
    pessoa('samuel', c[0], c[1], { e: 'calmo', blink: B(4), look: 0.6, cima: 0.3, ...SOLTO }, L);
  } else if (t < 75.0) {
    // ——— 37 · "ele cresce com essa presença do lado dele": câmera FIXA, coluna de referência na mesma profundidade; o menino anda e vai crescendo ———
    L = ambiente(AMB.dia);
    const x = PX - 2.0 + 0.7 * (t - 73.8), esc = lerp(0.68, 1.0, ease(t, 73.95, 75.9));
    camAt([PX - 0.75, 1.5, 7.0], [PX - 0.75, 1.3, 0.2], 44);
    glowD(x - 0.7, 0.95 * esc + 0.25, 0.05, 1.25, 0.95); glowV(x - 0.7, 0.95 * esc + 0.25, 0.05, 0.6, 0.35);
    pessoa('samuel', x, 0.2, { e: 'calmo', blink: B(4), look: 0.4, ...SOLTO, ...passo(t, 6) }, L, { esc });
  } else if (t < 76.1) {
    // ——— 37b · [revisão] corte: o plano seguinte já abre com ele moço (sem troca à vista), de um ângulo mais baixo e mais perto, com a coluna ao lado ———
    L = ambiente(AMB.dia);
    const x = PX - 2.0 + 0.7 * (t - 73.8), esc = lerp(0.68, 1.0, ease(t, 73.95, 75.9));
    camAt([PX - 0.35, 1.2, 5.0], [PX - 0.35, 1.35, 0.2], 44);
    glowD(x - 0.7, 0.95 * esc + 0.25, 0.05, 1.25, 0.95); glowV(x - 0.7, 0.95 * esc + 0.25, 0.05, 0.6, 0.35);
    pessoa('samuelM', x, 0.2, { e: 'calmo', blink: B(4), look: 0.4, ...SOLTO, ...passo(t, 6) }, L, { esc });
  } else if (t < 77.85) {
    // ——— 38 · "tudo que ele fala se cumpre": Samuel (já moço) fala e aponta para o céu; e a chuva cai sobre o campo seco; o povo comemora ———
    const k = ease(t, 76.6, 77.3);
    L = ambiente(AMB.dia, AMB.nublado, k);
    camMove(t, 76.1, 77.85, [PX + 17.45, 1.8, 7.3], [PX + 17.45, 1.9, 7.0], [PX + 17.45, 2.3, -1], [PX + 17.45, 2.5, -1], 46);
    NUV_CHUVA.visible = true; NUV_CHUVA.position.set(PX + 19.0, 5.0, -3.5);
    const ch = ease(t, 77.2, 77.5);
    if (ch > 0) CHUVA.forEach((m, i) => { const y = 4.6 - ((t * 7 + rnd(i) * 4.6) % 4.6); m.visible = true; m.position.set(PX + 16.0 + rnd(i * 3) * 6.0, y, -5.5 + rnd(i * 7) * 4); m.material.opacity = 0.85 * ch; });
    const fala1 = t < 76.75;
    pessoa('samuelM', PX + 16.6, 1.3, { e: fala(t, 76.1, 76.9, 'falaCalmo', 'calmo'), blink: false, look: 0.6, cima: fala1 ? 0 : 0.6, ...(fala1 ? PALMA_E : { armL: 2.4, bendL: -0.15 }), armR: 0.3, bendR: -0.3 }, L, { esc: 1 });
    [['p1', 17.3, 0.9], ['p3', 18.1, 1.1], ['p2', 18.7, 0.6]].forEach(([k2, dx, z]) => pessoa(k2, PX + dx, z, { e: ch > 0.3 ? 'happy' : 'focus', blink: false, look: -0.6, cima: ch > 0.3 ? 0.7 : 0, ...(ch > 0.3 ? VIVA : SOLTO) }, L));
  } else if (t < 79.0) {
    // ——— 39 · "e geral em Israel passa a reconhecer": muita gente diante de Samuel (no degrau de pedra), assentindo, a mão no peito ———
    L = ambiente(AMB.dia); DEGRAU.visible = true;
    camMove(t, 77.85, 79.0, [PX + 0.2, 3.5, 8.4], [PX + 0.2, 3.2, 7.7], [PX + 0.2, 1.0, -1.3], [PX + 0.2, 1.05, -1.3], 48);
    pessoa('samuelM', PX + 0.2, -3.0, { e: 'calmo', blink: false, look: 0, ...ABRE }, L, { y: 0.6, esc: 1 });
    const G = [['p1', -1.45, 0.5], ['p2', -0.8, 0.8], ['p3', -0.45, -0.2], ['p4', 0.75, 0.8], ['p5', 1.4, 0.5], ['p6', 0.75, -0.3], ['p7', -1.6, -0.8], ['p8', 0.0, 1.0], ['ofer', 1.6, -0.9], ['p9', -1.1, -1.6], ['p10', 1.2, -1.6]];
    G.forEach(([k2, dx, z], i) => pessoa(k2, PX + 0.2 + dx, z, { e: 'happy', blink: false, look: -dx * 0.3, ...(i % 2 ? PEITO : MAOS), aceno: aceno(t, 78.0 + i * 0.08, 0.7, 7) }, L));
  } else if (t < 80.1) {
    // ——— 39b · [revisão] plano médio de Samuel no degrau, as mãos abertas para o povo ———
    L = ambiente(AMB.dia); DEGRAU.visible = true;
    camMove(t, 79.0, 80.1, [PX + 0.2, 1.75, -3.0 + 3.6], [PX + 0.2, 1.75, -3.0 + 3.4], [PX + 0.2, 1.4, -3.0], [PX + 0.2, 1.4, -3.0], 42);
    pessoa('samuelM', PX + 0.2, -3.0, { e: 'calmo', blink: false, look: 0, ...ABRE }, L, { y: 0.6, esc: 1 });
  } else {
    // ——— 40 · "que a voz que chamava na noite agora tinha encontrado alguém pra escutar": de volta àquela noite — o menino de joelhos diante da arca, a mão na orelha, escutando em paz ———
    L = dentro(); voz(0.8);
    camMove(t, 80.1, 84.32, camTit(2.6, 1.42), camTit(2.25, 1.4), TIT0[2], TIT0[3], 34);
    const ouve = t >= 82.4;
    pessoa('samuel', SK[0], SK[1], { e: 'calmo', blink: false, look: 0, cima: 0.6, ajoelhado: true, ...(ouve ? { ...OUVE, armL: 0.55, bendL: -2.75 } : MAOS) }, L);
  }

  if (!(t >= 53.35 && t < 56.6)) CESTA.visible = false;
  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

// a cesta de pães (de quem veio ofertar)
const CESTA = new THREE.Group(); scene.add(CESTA);
add(CESTA, new THREE.Mesh(cil(0.2, 0.15, 0.16, 14), toon('#b8864a')), 0, 0, 0, 0.02);
for (const [x, z] of [[-0.08, 0], [0.08, 0.02], [0, -0.06]]) add(CESTA, new THREE.Mesh(esfera(0.08, 12, 8), toon('#e0a050')), x, 0.1, z, 0.012).scale.set(1.2, 0.7, 1);

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
