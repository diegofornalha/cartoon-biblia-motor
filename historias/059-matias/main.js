// 059 · A escolha de Matias (Atos 1:12-26) — estilo Cartoon 3D. Narração 056_escolha-matias.mp3 (67,36 s; a última palavra termina em 67,44).
// Sem texto, letras ou números. Deus só como LUZ (brilho quente atrás e acima do grupo, em rampa, sem clarão). A morte de Judas NÃO aparece:
// quando a narração fala dela, a tela mostra só o LUGAR VAZIO na roda dos apóstolos (um tapetinho sem ninguém) e os rostos tristes.
// As sortes = duas pedrinhas lisas e coloridas, sem marca (amarela = José, da túnica amarela; verde = Matias, da túnica verde), dentro de um vaso de barro.
// Base: 056-romanos8 (utilitários, pessoa, poseCartao, ik, AUDIT), 052-ascensao (os onze, o monte, a subida, figurino) e 047-diaconos (escolha num grupo).
// Lugares: a sala de cima (x = 0), a casa vista de fora (x = 200), o rio Jordão (x = 400), o monte das Oliveiras (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 67.5;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaCorajoso↔corajoso, falaTriste↔sad, falaSurpreso↔surprised, falaFeliz↔alegre, falaCalmo↔calmo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 70, 300);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 900); scene.add(cam);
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
for (let i = 0; i < 18; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [200, 400, 600][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 3 | 0) - 2.5) * 40 + rnd(i) * 10, 44 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
const OBST = [];    // [045/048] objetos sólidos: { x, z, r } (círculo no chão) ou { m } (caixa do objeto); nenhum cartão dentro
function rocha(x, z, r, i = 0, sy = 0.7) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a8a4a', '#6a7a40', '#8a9a5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h) {
  OBST.push({ x, z, r: 0.25, o: 'palmeira' });
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, 0.75 * s, z, 0.025); tr.rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  OBST.push({ m: add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04), o: 'casa' });
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
function campo(X, cor, rep = 60) {
  add(scene, new THREE.Mesh(box(190, 0.06, 200), toon('#ffffff', { map: chaoTx(cor, rep) })), X, 0, -30, 0);
  for (const [x, z, r] of [[-60, -120, 34], [10, -130, 40], [70, -115, 34]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#b8c09a')), X + x, -r * 0.6, z, 0).scale.set(1.8, 1, 1);
}

// ——— A SALA DE CIMA (x = 0): piso de tábuas, paredes de barro, vigas no teto, duas janelas altas (luz prática), ânforas e almofadas ———
const SX = 0;
const tabuas = textura('#b88a58', g => { g.strokeStyle = 'rgba(80,50,25,.45)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64 + 8); g.lineTo(512, i * 64 + 8); g.stroke(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,200,150' : '120,80,40'},.12)`; g.fillRect(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 60, 6); } }, 5);
const barro = textura('#e6cfa4', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
{ add(scene, new THREE.Mesh(box(14, 0.06, 14), toon('#ffffff', { map: tabuas })), SX, 0, -0.6, 0);
  add(scene, new THREE.Mesh(box(14, 6.2, 0.3), toon('#ffffff', { map: barro })), SX, 3.1, -6.75, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 6.2, 14), toon('#ffffff', { map: barro })), SX + s * 6.75, 3.1, -0.6, 0);
  add(scene, new THREE.Mesh(box(14, 0.2, 14), toon('#a88660')), SX, 6.1, -0.6, 0);                                  // o teto (lição 027: a câmera alta nunca vê céu)
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(14, 0.22, 0.26), toon('#7a5434')), SX, 5.9, -6.2 + i * 1.9, 0.02);   // vigas
  add(scene, new THREE.Mesh(box(14, 0.5, 0.1), toon('#c9a878')), SX, 0.25, -6.58, 0);                               // rodapé
  for (const x of [-3.2, 3.2]) {   // janelas altas na parede do fundo: céu claro emoldurado (fonte prática; a luz de Deus nunca fica nelas)
    add(scene, new THREE.Mesh(box(1.3, 1.25, 0.06), new THREE.MeshBasicMaterial({ color: '#bfe0f4' })), SX + x, 3.45, -6.58, 0);
    add(scene, new THREE.Mesh(box(1.5, 0.12, 0.14), toon('#7a5434')), SX + x, 4.12, -6.55, 0.015); add(scene, new THREE.Mesh(box(1.5, 0.12, 0.14), toon('#7a5434')), SX + x, 2.78, -6.55, 0.015);
    for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 1.45, 0.14), toon('#7a5434')), SX + x + s * 0.7, 3.45, -6.55, 0.015);
    add(scene, new THREE.Mesh(box(0.06, 1.25, 0.08), toon('#7a5434')), SX + x, 3.45, -6.54, 0.01); }
  for (const [x, z, c] of [[-6.1, -6.1, '#c8683a'], [-5.6, -6.2, '#b85a30'], [6.0, -6.1, '#c8683a'], [6.1, -3.0, '#b85a30']]) { const m = add(scene, new THREE.Mesh(esfera(0.3, 14, 10), toon(c)), SX + x, 0.36, z, 0.02); m.scale.y = 1.3; OBST.push({ x: SX + x, z, r: 0.35, o: 'ânfora' }); }
  for (const [x, z, c] of [[-6.1, -4.4, '#8a3a4a'], [-6.1, -3.6, '#3a6a8a'], [6.1, -5.0, '#6a8a3a'], [6.1, 1.6, '#8a6a3a']]) add(scene, new THREE.Mesh(box(0.5, 0.18, 0.7), toon(c)), SX + x, 0.12, z, 0.015);
  add(scene, new THREE.Mesh(box(1.6, 0.06, 0.4), toon('#8a6040')), SX, 2.0, -6.45, 0.015);   // prateleira com lamparinas apagadas
  for (const dx of [-0.5, 0, 0.5]) add(scene, new THREE.Mesh(esfera(0.08, 12, 8), toon('#c8a070')), SX + dx, 2.08, -6.4, 0.01).scale.set(1.5, 0.6, 1);
}
// os tapetinhos da roda dos apóstolos (onze lugares; o 7º fica VAZIO até Matias)
const ARC_C = [SX, 0.2], ARC_R = 3.4, ARC_A0 = 219.8, ARC_DA = 9.4;   // arco raso: os onze lugares numa fila curva, com o povo bem atrás (1,8 m de chão livre)
// o lugar vazio (7º) tem folga dos dois lados (+3,2° = 0,19 m cada): entre Tomé e o vizinho sobra ~0,8 m de chão com o tapetinho à vista
const ANG = i => ARC_A0 + ARC_DA * i + (i >= 7 ? 3.2 : 0) + (i >= 8 ? 3.2 : 0);
const SLOT = i => { const a = ANG(i) * Math.PI / 180; return [ARC_C[0] + ARC_R * Math.cos(a), ARC_C[1] + ARC_R * Math.sin(a)]; };
const GAP = 7;
const tapeteTx = textura('#e8d6aa', g => { g.fillStyle = '#b8483a'; g.fillRect(0, 40, 512, 46); g.fillRect(0, 426, 512, 46); g.fillStyle = '#3a6a8a'; g.fillRect(0, 236, 512, 40); }, 1);
const TAPETES = Array.from({ length: 11 }, (_, i) => { const [x, z] = SLOT(i); const m = add(scene, new THREE.Mesh(box(0.42, 0.03, 0.32), toon('#ffffff', { map: tapeteTx })), x, 0.045, z, 0.012); m.rotation.y = -(ANG(i) - 270) * Math.PI / 180; return m; });

// ——— A CASA VISTA DE FORA (x = 200): sobrado de barro com a sala de cima, escada externa, janelas acesas ———
const EX = 200;
{ campo(EX, '#d6c08c');
  add(scene, new THREE.Mesh(box(5.4, 2.8, 4.2), toon('#ffffff', { map: barro })), EX, 1.4, -2, 0.05);
  add(scene, new THREE.Mesh(box(4.6, 2.4, 3.6), toon('#ffffff', { map: barro })), EX + 0.2, 4.0, -2.2, 0.05);
  add(scene, new THREE.Mesh(box(5.8, 0.22, 4.6), toon('#b8925a')), EX, 2.88, -2, 0.03);
  add(scene, new THREE.Mesh(box(5.0, 0.22, 4.0), toon('#b8925a')), EX + 0.2, 5.28, -2.2, 0.03);
  for (const dx of [-1.0, 0.3, 1.5]) { add(scene, new THREE.Mesh(box(0.62, 0.8, 0.06), new THREE.MeshBasicMaterial({ color: '#ffd890' })), EX + dx, 4.05, -0.38, 0); add(scene, new THREE.Mesh(box(0.76, 0.1, 0.1), toon('#7a5434')), EX + dx, 4.5, -0.36, 0.01); }
  add(scene, new THREE.Mesh(box(0.9, 1.6, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), EX - 1.2, 0.8, 0.12, 0.02);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(0.8, 0.3, 0.34), toon('#c8ac80')), EX + 3.1, 0.15 + i * 0.3, 0.6 - i * 0.34, 0.015);   // escada externa
  add(scene, new THREE.Mesh(box(0.8, 2.8, 0.3), toon('#d8c098')), EX + 3.1, 1.4, -2.6, 0.02);
  for (const [x, z, w, h, c] of [[-7, -5, 3.4, 3.0, '#efe4cc'], [6.8, -6, 3.2, 3.6, '#e6dcc4'], [-4, -12, 4, 4.4, '#f2e8d4'], [3, -14, 4, 3.4, '#efe4cc'], [10, -11, 3.6, 3.0, '#e6dcc4'], [-11, -10, 3.4, 3.8, '#efe4cc']]) casa(EX + x, z, w, h, w, c);
  palmeira(EX - 4.4, -1.6, 4.0); oliveira(EX + 5.2, 0.6, 0.9);
}

// ——— O RIO JORDÃO (x = 400): margens de areia, água azul, juncos ———
const RX = 400;
{ campo(RX, '#cfc08a');
  add(scene, new THREE.Mesh(box(40, 0.04, 3.4), toon('#5aa8d8', { emissive: new THREE.Color('#1a3a5a'), emissiveIntensity: 0.2 })), RX, 0.045, -1.1, 0);
  for (const [x, z] of [[-3.2, 0.9], [2.6, 0.85], [-1.8, -3.0], [3.4, -3.1], [4.8, 0.9]]) for (let k = 0; k < 5; k++) { const c = add(scene, new THREE.Mesh(cil(0.015, 0.02, 0.7 + rnd(k + x) * 0.4, 5), toon('#6a8a3a')), RX + x + k * 0.07, 0.38, z + (k % 2) * 0.05, 0.008); c.rotation.z = (k - 2) * 0.08; }
  oliveira(RX - 5, -5, 1.1); palmeira(RX + 5.6, -5.5, 4.4); oliveira(RX + 2.2, -6.2, 0.9);
  for (const [x, z, r] of [[-2.4, 0.75, 0.22], [1.6, 0.8, 0.18], [3.0, -2.9, 0.25]]) rocha(RX + x, z, r, Math.round(x * 5));
}
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.34, 32), new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });

// ——— O MONTE DAS OLIVEIRAS (x = 600) ———
const MX = 600;
{ campo(MX, '#b8c07e');
  for (const [x, z, r] of [[-14, -16, 9], [12, -18, 10]]) add(scene, new THREE.Mesh(esfera(r, 24, 12), toon('#a8b470')), MX + x, -r * 0.7, z, 0).scale.set(1.6, 1, 1);
  oliveira(MX - 4.4, -4.2, 1.0); oliveira(MX + 4.6, -5.2, 1.1); oliveira(MX - 7, -8, 1.2);
  for (const [x, z, s] of [[-2.6, 0.9, 0.6], [3.0, 1.0, 0.5], [-5.2, -1.0, 0.6]]) arbusto(MX + x, z, s);
}
const SOMBRA_J = (() => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ color: '#1e1428', transparent: true, opacity: 0.25, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); return m; })();
const NUVEM = new THREE.Group(); scene.add(NUVEM);
const nuvBril = toon('#fff4e0', { emissive: new THREE.Color('#ffe8c0'), emissiveIntensity: 0.55, fog: false });
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, s = 0.35 + rnd(i) * 0.25; add(NUVEM, new THREE.Mesh(esfera(s, 16, 12), nuvBril), Math.cos(a) * 0.9, (rnd(i * 5) - 0.5) * 0.3, Math.sin(a) * 0.3 - 0.2, 0).scale.set(1.5, 0.8, 1.0); }

// ——— luz de Deus (só luz): brilho no céu e coluna suave (ao ar livre); brilho quente alto, ATRÁS do grupo (na sala) ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const CHAOLUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); CHAOLUZ.rotation.x = -Math.PI / 2; scene.add(CHAOLUZ);
const LUZES = [SOL, SOL2, FEIXE, CHAOLUZ];
function luzCeu(k, src, fx, fz, chao = 0, tam = 1, larg = 1) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src); SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14 * tam; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0.95 * k; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set((1.4 + 2.0 * k) * larg, src.y + 4, 1); FEIXE.material.opacity = 0.7 * k;
  CHAOLUZ.visible = true; CHAOLUZ.position.set(fx, 0.06, fz + 0.4); CHAOLUZ.scale.set(2 + 2 * k + chao * 6, 1.6 + 1.6 * k + chao * 5, 1); CHAOLUZ.material.opacity = 0.25 * k;
}
const GLOWS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }

// ——— as pedrinhas das sortes (3D só enquanto caem; na mão são desenhadas no cartão por p.pedrinha) ———
const COR_J = '#f2c62e', COR_M = '#3ec85a';
const PEDRA_J = add(scene, new THREE.Mesh(esfera(0.056, 16, 12), toon(COR_J)), 0, 0, 0, 0.01), PEDRA_M = add(scene, new THREE.Mesh(esfera(0.056, 16, 12), toon(COR_M)), 0, 0, 0, 0.01);
PEDRA_J.scale.set(1, 0.8, 1); PEDRA_M.scale.set(1, 0.8, 1);   // [revisão] raio ~0,06 (= a pedra desenhada 28×22 no cartão)
// [revisão] a pedra desenhada na mão (cartão) não é um objeto 3D: este marcador invisível, do mesmo tamanho, fica no lugar dela para a AUDIT medir a altura (r.objChave)
const PEDRA_PROXY = new THREE.Mesh(esfera(0.056, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); PEDRA_PROXY.scale.set(1, 0.8, 1); scene.add(PEDRA_PROXY);
// [revisão 11] o vaso das sortes (3D) sobre um banquinho baixo atrás e à esquerda de Pedro, até ele pegá-lo (44,75 s); depois é desenhado no cartão (p.urna)
const VASO3D = new THREE.Group(); scene.add(VASO3D);
{ const c = add(VASO3D, new THREE.Mesh(esfera(0.12, 18, 12), toon('#c0643a')), 0, 0.1, 0, 0.012); c.scale.set(1, 0.9, 1);
  add(VASO3D, new THREE.Mesh(cil(0.055, 0.075, 0.09, 14), toon('#c0643a')), 0, 0.23, 0, 0.01);
  add(VASO3D, new THREE.Mesh(cil(0.068, 0.068, 0.02, 14), toon('#4a2412')), 0, 0.28, 0, 0.008);
  add(VASO3D, new THREE.Mesh(cil(0.123, 0.123, 0.025, 18), toon('#e8b860')), 0, 0.1, 0, 0); }
const BANCO_P = [-0.42, -0.85];   // (x, z) do banquinho, colado ao lado esquerdo de Pedro (a mão dele alcança o gargalo)
{ add(scene, new THREE.Mesh(box(0.32, 0.05, 0.28), toon('#8a6040')), BANCO_P[0], 0.475, BANCO_P[1], 0.015);
  for (const [dx, dz] of [[-0.12, -0.1], [0.12, -0.1], [-0.12, 0.1], [0.12, 0.1]]) add(scene, new THREE.Mesh(box(0.05, 0.45, 0.05), toon('#6a4a30')), BANCO_P[0] + dx, 0.225, BANCO_P[1] + dz, 0.01);
  OBST.push({ x: BANCO_P[0], z: BANCO_P[1], r: 0.2, o: 'banquinho' }); }
VASO3D.position.set(BANCO_P[0], 0.5, BANCO_P[1]);
const GOTAS = [];   // (sem lágrimas nesta história; a AUDIT de 056 percorre a lista)

// ——— personagens ———
const AP = (pele, manto, faixa, cabelo, barba, estilo = 'curto') => ({ pele, manto, faixa, cabelo, estilo, barba });
const MULHER = (pele, manto, capuz) => ({ pele, manto, barra: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz, cilios: true });
const ELENCO = {
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  tome: { pele: '#c99a72', manto: '#d08a2a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  a1: AP('#c99a72', '#6a8a4a', '#3a4a2a', '#2a1d16', '#2a1d16'), a2: AP('#e2b48c', '#8a5a3a', '#f2e6c8', '#4a2c1a', '#4a2c1a'),
  a3: AP('#b98a62', '#4a7a9a', '#2a3a4a', '#1e1612', '#5a4a3a', 'careca'), a4: AP('#d9a87e', '#9a8a6a', '#5a4a32', '#6a4a2a', '#6a4a2a'),
  a5: AP('#d0a07a', '#6a4a7a', '#f2e6c8', '#2a1d16', '#2a1d16'), a6: AP('#e2b98f', '#5a8a7a', '#2a4a3a', '#8a5a2a', undefined),
  a7: AP('#c99a72', '#a85a7a', '#5a2a3a', '#2a1d16', '#2a1d16'), a8: AP('#d9a87e', '#7a8ab0', '#3a4a6a', '#4a3a2a', '#8a8680', 'careca'),
  matias: { pele: '#d9a87e', manto: '#3f9a4e', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  jose: { pele: '#c99a72', manto: '#d8a830', faixa: '#7a4a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#5a4a3a' },
  maria: MULHER('#e2b48c', '#3f6fb0', '#8ab4e0'), m1: MULHER('#d9a87e', '#c0483a', '#efe0bc'), m2: MULHER('#c99a72', '#9a5ac0', '#e8d8f0'), m3: MULHER('#e2b98f', '#3f8a86', '#a8d0c8'),
  p1: AP('#d9a87e', '#d07a4a', '#7a3a22', '#3a2618', '#3a2618'), p2: MULHER('#ecc29c', '#d07a9a', '#f2e0e8'), p3: AP('#c08a60', '#5a8ab0', '#f2e6c8', '#2a1d16', undefined),
  p4: MULHER('#d9a87e', '#6ab07a', '#e8dcc0'), p5: AP('#e2b98f', '#b8903a', '#6a4a2a', '#8a5a2a', '#8a5a2a'), p6: AP('#c99a72', '#8a6a9a', '#f2e6c8', '#2a1d16', '#2a1d16', 'careca'),
  p7: MULHER('#e2b48c', '#e08a4a', '#f2e6c8'), p8: AP('#d0a07a', '#5a6a8a', '#e6d3b0', '#1e1612', '#1e1612'), p9: AP('#d9a87e', '#9a7a5a', '#3a2a1a', '#6a6660', '#8a8680'),
  p10: AP('#c99a72', '#7a9a4a', '#3a4a2a', '#3a2418', '#3a2418'), p11: MULHER('#d9a87e', '#b8506a', '#f0d8c8'), p12: AP('#e2b48c', '#4a8aa0', '#f2e6c8', '#4a2c1a', undefined), p13: AP('#c08a60', '#a8884a', '#5a4a2a', '#2a1d16', '#2a1d16'),
  q1: AP('#c99a72', '#8a5a3a', '#3a2a1a', '#2a1d16', '#2a1d16'), q2: MULHER('#e2b48c', '#5a7ab0', '#e0e8f4'), q3: AP('#d9a87e', '#6a8a6a', '#f2e6c8', '#4a2c1a', undefined),
  q4: AP('#b98a62', '#a86a4a', '#4a2a1a', '#1e1612', '#1e1612'), q5: MULHER('#d9a87e', '#c8a040', '#f2e6c8'), q6: AP('#e2b98f', '#7a6a9a', '#f2e6c8', '#6a4a2a', '#6a4a2a'),
  q7: AP('#c08a60', '#4a8a6a', '#2a4a3a', '#2a1d16', undefined, 'careca'), q8: MULHER('#ecc29c', '#b05a5a', '#f0dcd0'), q9: AP('#d0a07a', '#8a8a5a', '#4a4a2a', '#3a2418', '#3a2418'), q10: MULHER('#c99a72', '#5a9aa0', '#d8ecec'),
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  batista: { pele: '#c99a72', manto: '#a07848', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'longo', barba: '#2a1d16', pelos: true },
};
const HD = { pedro: 2.4, matias: 2.4, jose: 2.3, joao: 1.9, tome: 1.9, maria: 1.8, jesus: 1.6, batista: 1.6, a5: 1.6, a6: 1.6 };
const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] o ponto REAL da pose (ajoelhado, sentado, bob e a rotação do lean, pivô no pé (300, 975)); todo efeito de rosto usa rostoCartao
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
const passo = (t, f = 7, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; return o; };
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
const maoAte = (k, side, Wp, desc = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - desc); };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ORA = { ...ik(-1, 290, 585), ...ik(1, 310, 585) };                       // mãos postas à frente do peito
const PEITO2 = { ...ik(-1, 272, 520), ...ik(1, 328, 520) };                    // as duas mãos no peito
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 525) };                  // mão direita no peito
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 278, 525) };
const PEDE = { ...ik(-1, 165, 595), ...ik(1, 435, 595), palmas: true };        // mãos abertas à frente, palmas à mostra
const ABRE = { ...ik(-1, 110, 430), ...ik(1, 490, 430), palmas: true };        // braços abertos, mãos na altura do ombro, palmas à mostra ("energia"; nunca mão na cintura)
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 445, 700), palmas: 'd' };   // palma aberta para a direita da tela, à frente do peito
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 155, 700), palmas: 'e' };
const LOUVA = { ...ik(-1, 40, 280), ...ik(1, 560, 280) };                     // braços erguidos (mãos longe da cabeça)
const DEDO = { armL: 0.3, bendL: -0.3, ...ik(1, 486, 400), dedo: true };     // dedo erguido ao lado do rosto, cotovelo abaixo do ombro
const LADO = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 580) };
const MEIO_D = { armL: 0.3, bendL: -0.3, ...ik(1, 380, 560) };
const sobeDedo = k => k < 0.5 ? misturaPose(SOLTO, MEIO_D, sm(k * 2)) : misturaPose(MEIO_D, DEDO, sm(k * 2 - 1));   // [revisão 9] sobe pela frente do peito (380, 560), nunca na horizontal
const MEIO_L = { ...ik(-1, 150, 450), ...ik(1, 450, 450) };
const louva = k => k < 0.5 ? misturaPose(SOLTO, MEIO_L, sm(k * 2)) : misturaPose(MEIO_L, LOUVA, sm(k * 2 - 1));   // [revisão 9] erguer os braços passando por (150,450)/(450,450)
const B = (t, s) => blinkAt(t, s);
const assente = (t, a, b) => (t > a && t < b) ? -Math.abs(Math.sin((t - a) * Math.PI * 2 / 0.5)) * 0.014 : 0;   // aceno de cabeça (bob curto)

// ——— o vaso das sortes nas mãos de Pedro (desenhado no cartão, toon2 p.urna) ———
const URNA_S = 0.8;
// pose do vaso: centro (u, v), inclinação inc, seg = 2 | 'e'; as mãos vão aos lados do bojo (girados junto com o vaso)
function urna(u, v, inc = 0, seg = 2) { const rot = (x, y) => [u + x * Math.cos(inc) - y * Math.sin(inc), v + x * Math.sin(inc) + y * Math.cos(inc)];
  const e = rot(-64, 8), d = rot(64, 8); return { urna: { u, v, inc, seg, esc: URNA_S }, ...ik(-1, ...e), ...(seg === 2 ? ik(1, ...d) : {}) }; }
const bocaUrna = (u, v, inc = 0) => [u + 92 * URNA_S * Math.sin(inc), v - 92 * URNA_S * Math.cos(inc)];
const UV = [300, 640], T_PEGA = 44.66;   // [revisão 11] Pedro pega o vaso do banquinho em 44,66 s   // onde Pedro segura o vaso (na barriga)
const DJ = 0.65;         // José e Matias ficam a 0,68 m de Pedro (as cabeças têm ~0,64 m: nunca uma tapa a outra), 0,2 m à frente

// ——— câmera e luz ———
let _alvoY = 0, _movendo = false;
function camAt(p, l, fov = 40) { if (!_movendo) _mv = { p0: p, p1: p, l0: l, l1: l, fov, fov1: fov }; cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _alvoY = l[1]; }
let _mv = null;   // [revisão 3] o movimento de câmera do plano inteiro (a fatia é decidida UMA vez por plano, nos 5 pontos do trajeto)
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { _mv = { p0, p1, l0, l1, fov, fov1 }; const k = sm((t - a) / (b - a)); _movendo = true; camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); _movendo = false; }
const AMB = {
  sala: { top: '#e8d4b0', hor: '#f2e2c4', hs: '#fff2e0', hg: '#8a6a48', hi: 2.25, kc: '#ffe6c4', ki: 1.7, luz: '#fff4e6', fog: '#e8d0a8' },
  salaQuieta: { top: '#d8c4a4', hor: '#e2d2b8', hs: '#efe4d6', hg: '#7a6448', hi: 2.0, kc: '#f0dcc4', ki: 1.35, luz: '#f2ebe2', fog: '#d8c4a0' },
  salaLuz: { top: '#f0dcb0', hor: '#f8e8c8', hs: '#fff4dc', hg: '#9a7a50', hi: 2.3, kc: '#ffe4b0', ki: 1.8, luz: '#fff6e4', fog: '#f0d8a8' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  tarde: { top: '#4a7ac8', hor: '#f8d8a8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f4d6b0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— o elenco da sala em cada quadro (continuidade, lição 042) ———
// a roda: dez apóstolos em onze tapetinhos (o 7º vazio); Pedro no meio, na frente da roda; o povo atrás e dos lados (com Maria e as mulheres)
const RODA = ['joao', 'a2', 'a1', 'a3', 'a4', 'a5', 'tome', null, 'a6', 'a7', 'a8'];
const PEDRO = [SX, -0.75];
const POS = {};
RODA.forEach((k, i) => { if (k) POS[k] = SLOT(i); });
['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'].forEach((k, i) => POS[k] = [SX - 3.6 + i * 0.9, -5.0 - (i % 2) * 0.3]);
['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'].forEach((k, i) => POS[k] = [SX - 4.05 + i * 0.9, -6.0 + (i % 2) * 0.15]);
Object.assign(POS, { maria: [SX - 3.0, -1.2], m1: [SX - 3.75, -1.85], m2: [SX - 3.65, -0.35], p10: [SX - 4.4, -1.1], jose: [SX - 1.85, 0.4],
  m3: [SX + 3.0, -1.2], p11: [SX + 3.75, -1.85], p12: [SX + 3.65, -0.35], p13: [SX + 4.4, -1.1], matias: [SX + 1.85, 0.4] });
const SALA = [...RODA.filter(Boolean), 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'maria', 'm1', 'm2', 'p10', 'jose', 'm3', 'p11', 'p12', 'p13', 'matias'];
// quem ficaria cortado na borda do quadro (fatia) não é desenhado: ou cabe inteiro, ou fica fora (os nomeados do _foco nunca somem)
const _cq = new THREE.PerspectiveCamera(40, W / H, 0.05, 900);
function fatia1(x, z, C) { const a = Math.atan2(C.position.x - x, C.position.z - z), ax = Math.cos(a), az = -Math.sin(a);
  const xs = [-1, 1].flatMap(sd => [0.15, 1.85].map(h => _v.set(x + sd * 0.42 * ax, h, z + sd * 0.42 * az).project(C).toArray()));
  if (xs.some(p => p[2] > 1)) return false; const dentro = xs.filter(p => Math.abs(p[0]) < 1).length; return dentro > 0 && dentro < xs.length; }
// [revisão 3] fatiado em QUALQUER ponto do movimento do plano = fora no plano inteiro (ninguém surge nem some no meio do plano)
function fatia(x, z) { const m = _mv; if (!m) return fatia1(x, z, cam);
  for (const k of [0, 0.25, 0.5, 0.75, 1]) { _cq.position.set(...m.p0.map((v, i) => lerp(v, m.p1[i], k))); _cq.up.set(0, 1, 0); _cq.fov = lerp(m.fov, m.fov1, k); _cq.updateProjectionMatrix();
    _cq.lookAt(...m.l0.map((v, i) => lerp(v, m.l1[i], k))); _cq.updateMatrixWorld(); if (fatia1(x, z, _cq)) return true; }
  return false; }
// Pedro, sempre no meio (PEDRO): também some se fosse ficar fatiado na borda e não for do _foco
let _sempre = [];   // [revisão] closes de inserto: quem está no close é desenhado mesmo fatiado na borda (não é do _foco porque o rosto fica fora)
function pedro(p, L) { if (!_foco.includes('pedro') && !_sempre.includes('pedro') && fatia(...PEDRO)) return; pessoa('pedro', ...PEDRO, p, L); }
// f(k, i) devolve a pose deste quadro (pode trazer x, z, skip)
function sala(t, L, f = () => ({})) {
  SALA.forEach((k, i) => { const o = f(k, i) || {}; if (o.skip) return; const [x0, z0] = POS[k], x = o.x ?? x0, z = o.z ?? z0;
    if (!_foco.includes(k) && !_sempre.includes(k) && fatia(x, z)) return;
    const { x: _x, z: _z, ...p } = o;
    pessoa(k, x, z, { e: 'calmo', blink: B(t, i + 7), look: x < SX ? 0.5 : -0.5, ...SOLTO, ...p }, L); });
}

// ——— conferência (AUDIT, copiada de 056-romanos8 — a mais nova — com o rosto REAL da pose [051]) ———
// pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, altura mínima (_alt), protagonista (_prot), olhar para o alto (_cima),
// passos com deslocamento (r.andando), cartão dentro de objeto (r.dentro), rosto clareado (r.clareia), brilho do quadro (r.brilho),
// objeto-chave do verbo (r.objChave), partícula no rosto ou acima da cabeça (r.particulas);
// [059] + lição 052: ajoelhado > 0,5 com câmera baixa (y − alvo.y < 1,2) = ERRO (r.caixas)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [];
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return (y1 - y0) / 2; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  delete res.andando;   // [059] o deslocamento dos passos é medido em x E z (r.passos): quem anda para o fundo da sala também conta
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    // [050/051] partícula na frente do rosto (mais perto da câmera) ou acima do topo da cabeça, na faixa do rosto
    const fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr && !(nome === 'lágrima' && o.userData.bochecha && o.userData.dono === k)) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (nome !== 'chuva' && Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && P.y > -0.1 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  // [052] pose no chão só com câmera alta
  for (const [k] of vis) if ((_pose[k] || {}).aj > 0.5 && cam.position.y - _alvoY < 1.2) { res.caixas.push(`${k} ajoelhado com câmera baixa (y − alvo ${(cam.position.y - _alvoY).toFixed(2)} < 1,2)`); break; }
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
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
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }

// ——— a luz de Deus na sala: brilho quente ALTO, atrás do grupo, entre as janelas (nunca numa janela nem sobre um rosto) ———
function luzSala(k) { if (k <= 0.001) return; glow(SX, 3.9, -6.3, 5.5 + 2 * k, 0.55 * k, 3.6 + 1.2 * k); glow(SX, 3.5, -6.2, 9, 0.22 * k, 5); }
// luz quente ATRÁS do peito de alguém (lição 045/046): sai pelas bordas do corpo, nunca por cima do rosto
function glowPeito(k, o, s = 1.2) { if (o <= 0.001) return; const P = poseCartao(k, 300, 600), sc = cards[k].m.scale.x, back = V3(0, 0, -1).applyQuaternion(cam.quaternion);
  glow(P.x + back.x * 0.12, P.y, P.z + back.z * 0.12, s * sc, o, s * sc * 1.05); }

// pedrinha que cai de A até B (parábola curta), escondida ao chegar se `some`
function cai(m, A, Bp, k, alto = 0.06) { if (k <= 0 || k >= 1) return false; m.visible = true; m.position.copy(A).lerp(Bp, k); m.position.y += alto * Math.sin(Math.PI * k) * (1 - k); return true; }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); _gi = 0; LUZES.forEach(m => m.visible = false); NUVEM.visible = false; SOMBRA_J.visible = false;
  PEDRA_J.visible = PEDRA_M.visible = false; ONDAS.forEach(m => m.visible = false); _mv = null; VASO3D.visible = t < T_PEGA;
  TAPETES.forEach(m => m.visible = true);
  _cena = ''; _foco = []; _sempre = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0;
  _parts = [['pedrinha', PEDRA_J], ['pedrinha', PEDRA_M]];
  let L = ambiente(AMB.sala);

  if (t < 1.6) {
    // ——— 01 · "tipo assim,": a casa de Jerusalém vista de fora; a câmera chega perto da sala de cima, de janelas acesas (plano de lugar ≤ 1,6 s, com push-in) ———
    _cena = '01 sala de cima';
    L = ambiente(AMB.dia);
    camMove(t, 0, 1.6, [EX + 0.9, 2.4, 13.5], [EX + 0.6, 3.3, 9.6], [EX + 0.4, 3.6, -1], [EX + 0.3, 3.9, -1], 42);
  } else if (t < 3.44) {
    // ——— 02 · "tinha umas 120 pessoas reunidas,": dentro, câmera ALTA: a sala cheia, todos de joelhos orando, de mãos postas (Maria de véu azul à esquerda) ———
    _cena = '02 reunidas'; _ora = true;
    camMove(t, 1.6, 3.44, [SX + 0.2, 3.8, 3.5], [SX + 0.1, 3.7, 3.0], [SX, 0.75, -2.7], [SX, 0.75, -2.7], 54);
    sala(t, L, (k, i) => ({ e: 'sereno', blink: false, look: 0, lean: POS[k][0] < SX ? 6 : -6, ...ORA }));   // [revisão 8] o povo ora DE PÉ, de cabeça baixa; só Pedro está de joelhos
    pedro({ e: 'sereno', blink: false, look: 0, ajoelhado: 1, ...ORA }, L);
  } else if (t < 5.64) {
    // ——— 03 · "e Pedro levanta no meio de todo mundo": câmera alta de 3/4; Pedro, de joelhos no meio, se LEVANTA (3,92–4,5), e os outros continuam orando ———
    _cena = '03 Pedro levanta'; _foco = ['pedro']; _alt = 0.25; _ora = true;
    camAt([SX + 1.5, 3.55, 3.3], [SX + 0.1, 0.95, -1.1], 42);
    const lv = ease(t, 3.92, 4.5);
    sala(t, L, (k, i) => ({ e: 'sereno', blink: false, look: 0, lean: POS[k][0] < SX ? 6 : -6, ...ORA }));
    pedro({ e: t < 3.9 ? 'sereno' : 'corajoso', blink: false, look: lv > 0.9 ? -0.3 : 0, ajoelhado: 1 - lv, ...misturaPose(ORA, SOLTO, ease(t, 4.3, 4.7)) }, L);
  } else if (t < 8.2) {
    // ——— 04 · "com aquela energia de 'preciso falar uma coisa agora'": Pedro de pé, câmera alta; fala animado: em "energia" abre os braços, em "preciso" põe a mão no peito,
    //          em "coisa" ergue o dedo; o povo em volta, de pé, abre os olhos e olha para ele ———
    _cena = '04 energia'; _foco = ['pedro']; _alt = 0.4;
    camMove(t, 5.64, 8.2, [SX + 0.7, 3.25, 2.55], [SX + 0.65, 3.2, 2.35], [SX, 1.3, -0.75], [SX, 1.3, -0.75], 40);
    const ab = ease(t, 6.0, 6.35) * (1 - ease(t, 6.85, 7.1)), pe = ease(t, 6.9, 7.2) * (1 - ease(t, 7.6, 7.8)), dd = ease(t, 7.6, 8.1);
    let pose = misturaPose(SOLTO, ABRE, ab); if (t > 6.85) pose = misturaPose(pose, PEITO, pe); if (t > 7.6) pose = sobeDedo(dd);
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: (POS[k][0] < SX ? 0.6 : -0.6), ...misturaPose(ORA, SOLTO, ease(t, 5.9 + (i % 4) * 0.12, 6.4 + (i % 4) * 0.12)) }));
    pedro({ e: fala(t, 5.7, 8.2, 'falaCorajoso', 'corajoso'), blink: false, look: 0, ...pose }, L);
  } else if (t < 9.44) {
    // ——— 05 · "agora": plano aberto alto; Pedro de dedo erguido no meio; o povo, de pé, olha para ele e ACENA que sim ———
    _cena = '05 agora'; _foco = ['pedro'];
    camAt([SX - 0.2, 3.4, 3.7], [SX, 1.2, -3.0], 54);
    sala(t, L, (k, i) => ({ e: 'calmo', blink: false, look: POS[k][0] < SX ? 0.5 : -0.5, bob: assente(t, 8.45 + (i % 3) * 0.07, 9.3) }));
    pedro({ e: 'corajoso', blink: false, look: 0, ...DEDO }, L);
  } else if (t < 11.0) {
    // ——— 06 · "ele lembra Judas": Pedro de perto, o rosto cai em tristeza; ele olha e estende a palma para o lugar vazio, atrás, à direita ———
    _cena = '06 lembra Judas'; _foco = ['pedro']; _alt = 0.4;
    camMove(t, 9.44, 11.0, [SX - 0.05, 1.75, 2.7], [SX - 0.05, 1.75, 2.5], [SX + 0.05, 1.35, -0.75], [SX + 0.05, 1.35, -0.75], 40);
    sala(t, L, (k, i) => ({ e: 'sad', blink: B(t, i), look: 0.3 }));
    pedro({ e: t < 9.95 ? 'calmo' : fala(t, 9.95, 10.95, 'falaTriste', 'sad'), blink: false, look: 0.8, ...misturaPose(SOLTO, PALMA_D, ease(t, 10.0, 10.4)) }, L);
  } else if (t < 13.3) {
    // ——— 07 · "que fazia parte do grupo — mas que acabou": a roda dos apóstolos, câmera alta: dez de pé nos tapetinhos e UM tapetinho vazio; os vizinhos olham para ele ———
    _cena = '07 o grupo'; _foco = ['tome', 'a6']; _alt = 0;
    L = ambiente(AMB.sala, AMB.salaQuieta, ease(t, 11.0, 13.3) * 0.5);
    { const [gx, gz] = SLOT(GAP); camMove(t, 11.0, 13.3, [gx + 0.2, 3.4, gz + 6.4], [gx + 0.2, 3.3, gz + 6.0], [gx - 0.05, 0.9, gz], [gx - 0.05, 0.9, gz], 44); }
    sala(t, L, (k, i) => ({ e: 'sad', blink: B(t, i), look: k === 'tome' ? 0.9 : k === 'a6' ? -0.9 : 0.2 }));
    pedro({ e: 'sad', blink: false, look: 0.8, ...PALMA_D }, L);
  } else if (t < 16.2) {
    // ——— 08 · "guiando a galera que prendeu Jesus, e aí solta o detalhe": Maria e João, tristes; ela põe a mão no peito, ele baixa a cabeça ———
    _cena = '08 Maria e João'; _foco = ['maria', 'joao']; _alt = 0.25;
    L = ambiente(AMB.salaQuieta, AMB.sala, 0.5);
    camMove(t, 13.3, 16.2, [SX - 2.65, 1.9, 2.9], [SX - 2.65, 1.85, 2.6], [SX - 2.75, 1.15, -1.6], [SX - 2.75, 1.15, -1.6], 42);
    sala(t, L, (k, i) => k === 'maria' ? { e: 'sad', blink: false, look: 0.5, ...misturaPose(SOLTO, PEITO2, ease(t, 13.7, 14.2)) } : k === 'joao' ? { x: POS.joao[0] + 0.35, e: 'sad', blink: false, look: -0.4, lean: -3 * ease(t, 14.0, 14.6) } : { e: 'sad', blink: B(t, i), look: 0.4 });
  } else if (t < 19.2) {
    // ——— 09 · "mais pesado: com o dinheiro da traição,": Pedro de perto, triste, mão no peito, falando baixo ———
    _cena = '09 mais pesado'; _foco = ['pedro']; _alt = 0.4;
    L = ambiente(AMB.salaQuieta, AMB.sala, 0.5);
    camMove(t, 16.2, 19.2, [SX + 0.3, 1.7, 2.2], [SX + 0.3, 1.7, 2.0], [SX + 0.1, 1.38, -0.75], [SX + 0.1, 1.38, -0.75], 40);
    sala(t, L, (k, i) => ({ e: 'sad', blink: B(t, i), look: -0.3 }));
    pedro({ e: fala(t, 16.25, 19.15, 'falaTriste', 'sad'), blink: false, look: 0.2, ...misturaPose(SOLTO, PEITO, ease(t, 16.5, 16.9)) }, L);
  } else if (t < 22.4) {
    // ——— 10 · "Judas comprou um campo e morreu de um jeito tão brutal": SÓ o lugar vazio — Tomé, o tapetinho vazio e o vizinho, de cabeça baixa; a câmera desce devagar ———
    _cena = '10 lugar vazio'; _foco = []; _alt = 0; _sempre = ['tome', 'a6'];   // os dois vizinhos emolduram o lugar vazio, nas bordas   // [revisão 12] mais perto (dist ~3,5, fov 36): o tapetinho vazio no centro, ≥10% da altura
    L = ambiente(AMB.salaQuieta);
    const [gx, gz] = SLOT(GAP);
    camMove(t, 19.2, 22.4, [gx, 2.2, gz + 3.35], [gx, 2.1, gz + 3.15], [gx, 0.75, gz - 0.2], [gx, 0.75, gz - 0.2], 36);
    _obj = ['tapetinho vazio', [TAPETES[GAP]]]; _objMin = 0.10;
    sala(t, L, (k, i) => ({ e: 'sad', blink: false, look: k === 'tome' ? 0.6 : k === 'a6' ? -0.6 : 0, lean: k === 'tome' ? 3 : k === 'a6' ? -3 : 0 }));
  } else if (t < 25.64) {
    // ——— 11 · "que o lugar ficou conhecido como 'campo de sangue'.": a sala inteira, quieta e triste, de cabeça baixa; a câmera sobe devagar ———
    _cena = '11 silencio'; _foco = [];
    L = ambiente(AMB.salaQuieta);
    camMove(t, 22.4, 25.64, [SX + 0.3, 3.3, 3.5], [SX + 0.3, 3.6, 4.1], [SX + 0.1, 1.2, -3.0], [SX + 0.1, 1.2, -3.0], 54);
    sala(t, L, (k, i) => ({ e: 'sad', blink: B(t, i), look: 0, lean: (i % 2 ? -2 : 2) }));
    pedro({ e: 'sad', blink: false, look: 0, ...PEITO }, L);
  } else if (t < 27.0) {
    // ——— 12 · "E o mais doido?": Pedro ergue a cabeça, os olhos se abrem de espanto e ele ergue a palma ———
    _cena = '12 mais doido'; _foco = ['pedro']; _alt = 0.4;
    L = ambiente(AMB.salaQuieta, AMB.sala, ease(t, 25.7, 26.4));
    camAt([SX - 0.25, 1.62, 2.4], [SX - 0.05, 1.4, -0.75], 40);
    const ac = ease(t, 25.75, 26.2);
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: 0 }));
    pedro({ e: t < 25.8 ? 'sad' : fala(t, 25.85, 26.64, 'falaSurpreso', 'surprised'), blink: false, look: 0, ...misturaPose(PEITO, PEDE, ac) }, L);
  } else if (t < 30.72) {
    // ——— 13 · "Pedro fala que isso já tava meio que previsto nos salmos,": Pedro com o rolo fechado nas duas mãos; em "previsto" abre o rolo (só traços, sem letras) e mostra ———
    _cena = '13 salmos'; _foco = ['pedro']; _alt = 0.4;
    camMove(t, 27.0, 30.72, [SX + 0.35, 1.6, 2.45], [SX + 0.35, 1.6, 2.2], [SX + 0.1, 1.3, -0.75], [SX + 0.1, 1.3, -0.75], 40);
    const ab = ease(t, 28.75, 29.55);
    const pose = { ...ik(-1, lerp(282, 168, ab), lerp(640, 610, ab)), ...ik(1, lerp(318, 432, ab), lerp(640, 610, ab)) };
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: 0 }));
    pedro({ e: fala(t, 27.1, 30.6, 'falaFeliz', 'alegre'), blink: false, look: t < 29.0 ? 0 : 0, ...pose, salmo: ab }, L);
  } else if (t < 34.68) {
    // ——— 14 · "tipo 'vai ficar vazio e outra pessoa vai ocupar o lugar'": o tapetinho vazio na roda (câmera alta, ângulo novo); em "outra pessoa" uma luz quente e suave
    //          desce sobre o lugar vazio (Deus só como luz) e os apóstolos olham para ela, com esperança ———
    _cena = '14 vazio e ocupar'; _foco = ['tome', 'a6']; _alt = 0;
    const [gx, gz] = SLOT(GAP), lz = ease(t, 32.4, 33.5);
    L = ambiente(AMB.salaQuieta, AMB.salaLuz, lz);
    camMove(t, 30.72, 34.68, [gx + 0.9, 5.2, gz + 3.9], [gx + 0.8, 5.1, gz + 3.6], [gx, 0.3, gz], [gx, 0.3, gz], 44);   // [revisão 6] de cima, mirando o tapetinho
    sala(t, L, (k, i) => { const d = Math.hypot(POS[k][0] - gx, POS[k][1] - gz); return { e: lz > 0.4 && d < 2.6 ? 'calmo' : 'sad', blink: false, look: POS[k][0] < gx ? 0.7 : -0.7, cima: 0.2 * lz }; });
    pedro({ e: 'calmo', blink: false, look: 0.8, ...PALMA_D }, L);
    // [revisão 6] sem glow vertical (lavava a fileira de trás): só uma mancha de luz quente no chão, ~1,6 m, sobre o tapetinho vazio
    CHAOLUZ.visible = true; CHAOLUZ.position.set(gx, 0.07, gz); CHAOLUZ.scale.set(1.6, 1.6, 1); CHAOLUZ.material.opacity = 0.55 * lz;
  } else if (t < 36.48) {
    // ——— 15 · "então eles decidem": os apóstolos olham uns para os outros e ACENAM que sim; Pedro de frente, firme ———
    _cena = '15 decidem'; _foco = ['pedro']; _alt = 0.25;
    camAt([SX - 0.55, 2.2, 3.9], [SX - 0.55, 1.15, -1.4], 44);
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: POS[k][0] < SX ? 0.6 : -0.6, bob: assente(t, 35.3 + (i % 3) * 0.08, 36.3) }));
    pedro({ e: 'firme', blink: false, look: -0.3, bob: assente(t, 35.3, 36.2), ...misturaPose(SOLTO, PEITO, ease(t, 35.0, 35.4)) }, L);
  } else if (t < 38.96) {
    // ——— 16 · "que precisa entrar alguém que acompanhou tudo desde o começo,": Pedro procura no povo — olha para um lado e para o outro, com a palma aberta ———
    _cena = '16 alguém'; _foco = ['pedro']; _alt = 0.4;
    camMove(t, 36.48, 38.96, [SX, 1.75, 2.4], [SX, 1.75, 2.2], [SX, 1.35, -0.75], [SX, 1.35, -0.75], 40);
    const olha = t < 37.3 ? 0 : t < 38.1 ? -1 : 1;   // (os olhos mudam de lado com transição curta)
    const lk = lerp(lerp(0, -1, ease(t, 37.1, 37.4)), 1, ease(t, 37.95, 38.25));
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: 0 }));
    pedro({ e: fala(t, 36.5, 38.9, 'falaCalmo', 'calmo'), blink: false, look: lk, ...(lk < 0 ? misturaPose(SOLTO, PALMA_E, -lk) : misturaPose(SOLTO, PALMA_D, lk)) }, L);
  } else if (t < 40.56) {
    // ——— 17 · "do batismo com João": lembrança no rio Jordão — João Batista com a mão erguida sobre Jesus, na água; a luz desce do céu ATRÁS de Jesus;
    //          na margem, José (amarelo) e Matias (verde) assistem ———
    _cena = '17 batismo'; _foco = ['jesus', 'jose', 'matias']; _alt = 0; _ora = true;
    L = ambiente(AMB.dia);
    camMove(t, 38.96, 40.56, [RX + 0.08, 1.5, 6.55], [RX + 0.08, 1.5, 6.4], [RX + 0.08, 0.95, -1.0], [RX + 0.08, 0.95, -1.0], 46);
    const jx = RX - 0.2, jz = -1.25;
    // [revisão 5] Jesus DESCE na água e VOLTA (ease; os olhos sempre bem acima da água) e a mão de João fica no ombro dele o tempo todo
    const des = ease(t, 39.25, 39.65) * (1 - ease(t, 39.85, 40.3)), yj = -0.32 - 0.26 * des;
    luzCeu(0.6, V3(jx + 0.4, 14, -9), jx, jz - 0.8, 0, 0.8, 0.45);
    pessoa('jesus', jx, jz, { e: 'sereno', blink: false, look: 0, ...ORA }, L, yj);
    const bx = jx + 0.62, bz = jz + 0.04; poe('batista', bx, bz, -0.32);   // o cartão de quem toca 0,04 m à frente (lição 042)
    pessoa('batista', bx, bz, { e: 'calmo', blink: false, look: -0.8, armR: 0.3, bendR: -0.3, ...maoAte('batista', -1, poseCartao('jesus', 380, 560)) }, L, -0.32);
    ONDAS.forEach((m, i) => { const f = ((t - 38.96) / 1.1 + i / 3) % 1; m.visible = true; m.position.set(jx, 0.075, jz + 0.05); m.scale.setScalar(0.9 + 1.6 * f); m.material.opacity = 0.6 * (1 - f); });
    pessoa('jose', RX - 0.82, 0.2, { e: 'alegre', blink: false, look: 0.7, ...PEITO2 }, L);
    pessoa('matias', RX + 1.0, 0.2, { e: 'alegre', blink: false, look: -0.7, ...PEITO2 }, L);
  } else if (t < 42.0) {
    // ——— 18 · "até Jesus subir ao céu,": lembrança no monte — Jesus sobe devagar na luz (a sombra no chão encolhe); José e Matias olham para o alto ———
    _cena = '18 subir ao céu'; _foco = ['jesus', 'jose', 'matias']; _alt = 0; _cima = ['jose', 'matias'];
    L = ambiente(AMB.tarde);
    camAt([MX + 0.15, 1.15, 5.4], [MX + 0.1, 1.85, -1.5], 46);
    const u = clamp((t - 40.7) / 0.3), y = t < 41.0 ? 0.75 * 0.3 * (u * u * u - u * u * u * u / 2) : 0.75 * (0.15 + (t - 41.0));   // [revisão 10] parte do chão (y = 0), rampa de velocidade sem tranco
    luzCeu(0.55, V3(MX + 0.3, 16, -12), MX, -2.3, 0, 0.8, 0.5);
    glow(MX, y + 1.0, -2.6, 2.6, 0.45);   // atrás de Jesus
    pessoa('jesus', MX, -2.2, { e: 'alegre', blink: false, look: 0, ...ik(-1, 215, 585), ...ik(1, 385, 585), palmas: true }, L, y);   // mãos abertas à frente do peito
    SOMBRA_J.visible = true; SOMBRA_J.position.set(MX, 0.05, -2.2); SOMBRA_J.scale.setScalar(Math.max(0.25, 1 - y * 0.6)); SOMBRA_J.material.opacity = 0.25 * Math.max(0.2, 1 - y);
    NUVEM.visible = true; NUVEM.position.set(MX, 3.45, -2.6); NUVEM.quaternion.copy(cam.quaternion); NUVEM.scale.setScalar(1.0);
    pessoa('jose', MX - 0.62, 0.2, { e: 'alegre', blink: false, look: 0.4, cima: 1.1, ...PEITO2 }, L);
    pessoa('matias', MX + 0.62, 0.2, { e: 'alegre', blink: false, look: -0.4, cima: 1.1, ...PEITO2 }, L);
  } else if (t < 43.1) {
    // ——— 19a · "pra ser testemunha": José, de volta à sala, mão no peito, sorrindo (ele viu tudo) ———
    _cena = '19a José testemunha'; _foco = ['jose']; _alt = 0.4;
    camMove(t, 42.0, 43.1, [POS.jose[0] - 0.1, 1.65, POS.jose[1] + 2.75], [POS.jose[0] - 0.1, 1.65, POS.jose[1] + 2.6], [POS.jose[0], 1.3, POS.jose[1]], [POS.jose[0], 1.3, POS.jose[1]], 40);
    sala(t, L, (k, i) => k === 'jose' ? { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, PEITO, ease(t, 42.15, 42.5)) } : { e: 'calmo', blink: B(t, i), look: 0.3 });
    pedro({ e: 'calmo', blink: false, look: -0.6, ...SOLTO }, L);
  } else if (t < 44.3) {
    // ——— 19b · "da ressurreição.": Matias, do outro lado da sala, mão no peito, sorrindo ———
    _cena = '19b Matias testemunha'; _foco = ['matias']; _alt = 0.4;
    camMove(t, 43.1, 44.3, [POS.matias[0] + 0.1, 1.65, POS.matias[1] + 2.75], [POS.matias[0] + 0.1, 1.65, POS.matias[1] + 2.6], [POS.matias[0], 1.3, POS.matias[1]], [POS.matias[0], 1.3, POS.matias[1]], 40);
    sala(t, L, (k, i) => k === 'matias' ? { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, PEITO, ease(t, 43.2, 43.55)) } : { e: 'calmo', blink: B(t, i), look: -0.3 });
    pedro({ e: 'calmo', blink: false, look: 0.6, ...SOLTO }, L);
  } else if (t < 46.3) {
    // ——— 20 · "colocam dois nomes na roda": Pedro, no meio da roda, ergue o vaso de barro vazio e mostra a todos (os apóstolos atrás) ———
    _cena = '20 dois nomes'; _foco = ['pedro']; _alt = 0.25;
    camMove(t, 44.3, 46.3, [SX + 0.1, 2.6, 4.3], [SX + 0.1, 2.55, 4.0], [SX - 0.05, 1.2, -1.6], [SX - 0.05, 1.2, -1.6], 44);
    // [revisão 11] o vaso estava no banquinho ao lado de Pedro: a mão esquerda vai ao gargalo (44,3–44,66), ele o traz para a frente da barriga, a direita o segura e ele o ergue
    poe('pedro', ...PEDRO);
    const [u0, v0] = paraCartao('pedro', V3(BANCO_P[0], 0.5 + 0.137, PEDRO[1])), GARG = 55;
    const vai = ease(t, 44.3, 44.66), traz = ease(t, 44.72, 45.15), dir = ease(t, 45.0, 45.25), er = ease(t, 45.3, 45.7) * (1 - ease(t, 45.9, 46.25));
    let pose;
    if (t < T_PEGA) pose = { armR: 0.3, bendR: -0.3, ...misturaPose(SOLTO, ik(-1, u0, v0 - GARG), vai) };
    else { const u = lerp(u0, UV[0], traz), v = lerp(v0, UV[1], traz) - 90 * er;
      const so = { urna: { u, v, inc: 0, seg: 'e', esc: URNA_S }, ...ik(-1, u, v - GARG) }, duas = urna(u, v);
      pose = dir < 0.02 ? { ...so, armR: 0.3, bendR: -0.3 } : dir > 0.98 ? duas : { ...so, ...(() => { const m = misturaPose(SOLTO, duas, dir); return { armR: m.armR, bendR: m.bendR }; })() }; }
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: POS[k][0] < SX ? 0.5 : -0.5 }));
    pedro({ e: fala(t, 44.4, 46.2, 'falaCalmo', 'calmo'), blink: false, look: t < 44.8 ? 0.5 : 0, ...pose }, L);
  } else if (t < 48.7) {
    // ——— 21 · "José Barsabás (Justo)": José SAI do povo (1,9 m) até Pedro e solta a pedrinha AMARELA no vaso; em "Justo", mão no peito, humilde ———
    const perto = t >= 47.45;   // [revisão 2] 21b: close de ~1,2 s no vaso, para a pedrinha amarela se ler
    _sempre = perto ? ['pedro', 'jose'] : []; _cena = perto ? '21b pedra de José' : '21a José'; _foco = perto ? [] : ['jose', 'pedro']; _alt = perto ? 0 : 0.25;
    if (perto) camAt([SX - 0.3, 1.3, 0.9], [SX - 0.25, 1.15, -0.6], 32);
    else camAt([SX - 0.74, 1.6, 8.6], [SX - 0.74, 1.0, -0.5], 38);   // câmera FIXA: José cruza ~1,2 m do quadro (anda 1,53 m)
    const [x0, z0] = POS.jose, x1 = PEDRO[0] - DJ, z1 = PEDRO[1] + 0.2, k = ease(t, 46.4, 47.5), anda = t > 46.5 && t < 47.4;
    const jx = lerp(x0, x1, k), jz = lerp(z0, z1, k);
    const uJ = [UV[0] - 85 * ease(t, 46.9, 47.25) * (1 - ease(t, 47.95, 48.4)), UV[1]];   // Pedro estende o vaso para o lado de José
    pedro({ e: 'calmo', blink: false, look: -0.6, ...urna(...uJ) }, L);
    const boca = doCartao('pedro', ...bocaUrna(...uJ)); poe('jose', jx, jz);
    const sobre = boca.clone().add(V3(0, 0.14, 0)), solta = 47.62;
    const estende = ease(t, 47.2, 47.55) * (1 - ease(t, 47.75, 47.95)), peito = ease(t, 47.85, 48.2);
    const pose = misturaPose(misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoAte('jose', 1, sobre) }, estende), PEITO, peito);
    sala(t, L, (kk, i) => kk === 'jose' ? { x: jx, z: jz, e: t < 47.8 ? 'calmo' : 'alegre', blink: false, look: k < 0.95 ? 0.5 : 0.6, ...pose, ...(t < solta ? { pedrinha: { cor: COR_J, lado: 'd' } } : {}), ...(anda ? passo(t, 8.5) : {}) }
      : { e: 'calmo', blink: B(t, i), look: POS[kk][0] < SX ? 0.5 : -0.5 });
    const hJ = bracoPos(pose, 1).mao, mao = doCartao('jose', hJ[0], hJ[1] - 16).add(V3(0, 0, 0.03));
    const caindo = cai(PEDRA_J, mao, boca, (t - solta) / 0.25, 0.02);
    if (perto && t < solta) { PEDRA_PROXY.position.copy(mao); _obj = ['pedrinha de José', [PEDRA_PROXY]]; _objMin = 0.10; }
    else if (perto && caindo) { _obj = ['pedrinha de José', [PEDRA_J]]; _objMin = 0.10; }
  } else if (t < 50.5) {
    // ——— 22 · "e Matias": Matias SAI do povo (1,9 m) do outro lado e solta a pedrinha VERDE no vaso ———
    const perto = t >= 49.6;   // [revisão 2] 22b: close de 0,9 s no vaso (pedrinha verde)
    _sempre = perto ? ['pedro', 'matias'] : []; _cena = perto ? '22b pedra de Matias' : '22a Matias'; _foco = perto ? [] : ['matias', 'pedro', 'jose']; _alt = perto ? 0 : 0.25;
    if (perto) camAt([SX + 0.3, 1.3, 0.9], [SX + 0.25, 1.15, -0.6], 32);
    else camAt([SX + 0.67, 1.6, 8.6], [SX + 0.67, 1.0, -0.5], 39.5);
    const [x0, z0] = POS.matias, x1 = PEDRO[0] + DJ, z1 = PEDRO[1] + 0.2, k = ease(t, 48.78, 49.62), anda = t > 48.86 && t < 49.54;
    const mx = lerp(x0, x1, k), mz = lerp(z0, z1, k);
    const uM = [UV[0] + 85 * ease(t, 49.1, 49.45) * (1 - ease(t, 50.15, 50.45)), UV[1]];   // Pedro estende o vaso para o lado de Matias (e volta ao centro antes do corte)
    pedro({ e: 'calmo', blink: false, look: 0.6, ...urna(...uM) }, L);
    const boca = doCartao('pedro', ...bocaUrna(...uM)); poe('matias', mx, mz);
    const sobre = boca.clone().add(V3(0, 0.14, 0)), solta = 49.8;
    const estende = ease(t, 49.45, 49.75) * (1 - ease(t, 50.05, 50.35));
    const pose = misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...maoAte('matias', -1, sobre) }, estende);
    const xJ = PEDRO[0] - DJ, zJ = PEDRO[1] + 0.2;
    sala(t, L, (kk, i) => kk === 'matias' ? { x: mx, z: mz, e: 'calmo', blink: false, look: k < 0.95 ? -0.5 : -0.6, ...pose, ...(t < solta ? { pedrinha: { cor: COR_M, lado: 'e' } } : {}), ...(anda ? passo(t, 8.5) : {}) }
      : kk === 'jose' ? { x: xJ, z: zJ, e: 'calmo', blink: false, look: 0.6, ...PEITO }
      : { e: 'calmo', blink: B(t, i), look: POS[kk][0] < SX ? 0.5 : -0.5 });
    const hM = bracoPos(pose, -1).mao, mao = doCartao('matias', hM[0], hM[1] - 16).add(V3(0, 0, 0.03));
    const caindo = cai(PEDRA_M, mao, boca, (t - solta) / 0.25, 0.02);
    if (perto && t < solta) { PEDRA_PROXY.position.copy(mao); _obj = ['pedrinha de Matias', [PEDRA_PROXY]]; _objMin = 0.10; }
    else if (perto && caindo) { _obj = ['pedrinha de Matias', [PEDRA_M]]; _objMin = 0.10; }
  } else if (t < 52.8) {
    // ——— 23 · "e fazem uma oração bem direta:": plano aberto alto; todos de pé, olhos fechados, mãos postas (Pedro com o vaso); em "tu" a luz quente começa ATRÁS e acima do grupo ———
    _cena = '23 oração'; _foco = []; _ora = true;
    const lz = ease(t, 51.9, 52.8);
    L = ambiente(AMB.sala, AMB.salaLuz, 0.6 * lz);
    camMove(t, 50.5, 52.8, [SX + 0.3, 3.4, 4.0], [SX + 0.3, 3.3, 3.6], [SX, 1.25, -3.0], [SX, 1.25, -3.0], 54);
    luzSala(0.6 * lz);
    sala(t, L, (k, i) => k === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'sereno', blink: false, look: 0, ...ORA } : k === 'matias' ? { x: PEDRO[0] + DJ, z: PEDRO[1] + 0.2, e: 'sereno', blink: false, look: 0, ...ORA }
      : { e: 'sereno', blink: false, look: 0, ...misturaPose(SOLTO, ORA, ease(t, 50.55 + (i % 4) * 0.1, 51.0 + (i % 4) * 0.1)) });
    pedro({ e: 'sereno', blink: false, look: 0, ...urna(...UV) }, L);
  } else if (t < 55.92) {
    // ——— 24 · "'tu que conhece o coração de todo mundo, mostra quem é'": José, Pedro e Matias orando; em "coração" uma luz quente acende ATRÁS do peito dos dois;
    //          em "mostra quem é" Pedro abre os olhos e olha para o alto ———
    _cena = '24 mostra quem é'; _foco = ['jose', 'pedro', 'matias']; _alt = 0.25; _ora = t < 54.6; _prot = 'pedro';
    L = ambiente(AMB.sala, AMB.salaLuz, 0.6);
    camMove(t, 52.8, 55.92, [SX, 1.55, 5.7], [SX, 1.55, 5.4], [SX, 1.15, -0.65], [SX, 1.15, -0.65], 40);
    luzSala(0.6);
    const co = ease(t, 52.8, 53.4), ol = ease(t, 54.56, 54.9);
    _cima = t > 54.95 ? ['pedro'] : [];
    sala(t, L, (k, i) => k === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'sereno', blink: false, look: 0, ...ORA } : k === 'matias' ? { x: PEDRO[0] + DJ, z: PEDRO[1] + 0.2, e: 'sereno', blink: false, look: 0, ...ORA }
      : { e: 'sereno', blink: false, look: 0, ...ORA });
    pedro({ e: ol > 0.2 ? 'calmo' : 'sereno', blink: false, look: 0, cima: 1.1 * ol, ...urna(...UV) }, L);
    glowPeito('jose', 0.5 * co, 1.0); glowPeito('matias', 0.5 * co, 1.0);
  } else if (t < 57.62) {
    // ——— 25 · "aí lançam sortes,": Pedro de perto sacode o vaso (chacoalha), vira a boca do vaso para a direita, e UMA pedrinha VERDE cai na palma da outra mão ———
    _cena = '25 sortes'; _foco = ['pedro']; _alt = 0.4;
    L = ambiente(AMB.sala, AMB.salaLuz, 0.4);
    camAt([SX + 0.08, 1.45, 1.95], [SX + 0.08, 1.22, -0.75], 40);
    const env = ease(t, 56.1, 56.3) * (1 - ease(t, 56.85, 57.0)), ch = Math.sin((t - 56.1) * 2 * Math.PI * 5.5) * env;
    const vira = ease(t, 57.0, 57.3), inc = 1.05 * vira, um = t > 56.95;
    const u = UV[0] + 16 * ch, v = UV[1] - 6 * Math.abs(ch);
    const pU = urna(u, v, inc + 0.1 * ch, um ? 'e' : 2);
    const palma = { ...ik(1, 416, 700), palmas: 'd' }, chegou = 57.48;
    const mR = misturaPose(urna(u, v, 0, 2), palma, ease(t, 56.95, 57.2));
    const pose = um ? { ...pU, armR: mR.armR, bendR: mR.bendR, ...(t > 57.1 && t < chegou ? { palmas: 'd' } : {}) } : pU;   // [revisão 1] com a pedra, a palma vira concha (toon2)
    sala(t, L, (k, i) => ({ e: 'calmo', blink: B(t, i), look: 0 }));
    pedro({ e: t < 57.4 ? 'focus' : 'surprised', blink: false, look: 0.3, ...pose, ...(t >= chegou ? { pedrinha: { cor: COR_M, lado: 'd' } } : {}) }, L);
    const b = bocaUrna(u, v, inc), Bw = doCartao('pedro', ...b).add(V3(0, 0, 0.03)), Pm = doCartao('pedro', 416, 684).add(V3(0, 0, 0.04));   // = a pedra desenhada na concha (416, 700 − 16)
    cai(PEDRA_M, Bw, Pm, (t - 57.3) / (chegou - 57.3), 0.03);
  } else if (t < 59.4) {
    // ——— 26 · "e cai em Matias, e pronto:": Pedro mostra a pedrinha verde na palma, virado para Matias; Matias se espanta e põe a mão no peito, sorrindo; José sorri e aponta a palma para ele ———
    const perto = t < 58.55;   // [revisão 2] 26a: ~0,9 s de close da palma com a pedra verde (≥10% da altura); 26b: Matias reage
    L = ambiente(AMB.sala, AMB.salaLuz, 0.4);
    const mo = ease(t, 57.65, 57.95), mm = ease(t, 58.55, 58.85), ma = ease(t, 58.75, 59.05);
    const hx = perto ? lerp(416, 440, mo) : lerp(440, 470, mm), hy = perto ? lerp(700, 660, mo) : lerp(660, 640, mm);
    poe('pedro', ...PEDRO);
    if (perto) { _cena = '26a pedra verde'; _foco = []; _sempre = ['pedro', 'matias', 'jose']; _alt = 0;
      // [regra 198 · revisão v60] doCartao usa o giro do cartão para a câmera ATUAL: antes ele pegava a câmera do quadro ANTERIOR e o 1º quadro do plano (1729)
      //   saía com o close em outro lugar. Agora parte de uma câmera fixa e repete até assentar (o mesmo ponto em que o plano ficava do 2º quadro em diante)
      camAt([PEDRO[0], 1.5, PEDRO[1] + 1.5], [PEDRO[0], 1.1, PEDRO[1]], 30);
      for (let i = 0; i < 6; i++) { poe('pedro', ...PEDRO); const P = doCartao('pedro', 440, 644); camAt([P.x + 0.05, P.y + 0.25, PEDRO[1] + 1.5], [P.x, P.y, PEDRO[1]], 30); } }
    else { _cena = '26b cai em Matias'; _foco = ['matias', 'pedro', 'jose']; _alt = 0.4; _prot = 'matias'; camAt([SX, 1.5, 5.0], [SX, 1.12, -0.6], 40); }
    pedro({ e: 'alegre', blink: false, look: 0.8, ...urna(UV[0], UV[1], 0, 'e'), ...ik(1, hx, hy), pedrinha: { cor: COR_M, lado: 'd' } }, L);
    if (perto) { PEDRA_PROXY.position.copy(doCartao('pedro', hx, hy - 16)).add(V3(0, 0, 0.02)); _obj = ['pedrinha verde', [PEDRA_PROXY]]; _objMin = 0.10; }
    sala(t, L, (k, i) => k === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'alegre', blink: false, look: 0.8, ...misturaPose(SOLTO, PALMA_D, ease(t, 58.6, 58.9)) }
      : k === 'matias' ? { x: PEDRO[0] + DJ, z: PEDRO[1] + 0.2, e: t < 58.8 ? 'surprised' : 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, PEITO2, ma) }
      : { e: 'alegre', blink: B(t, i), look: 0.3 });
  } else if (t < 62.4) {
    // ——— 27 · "Matias entra e fecha de novo o grupo dos doze,": câmera alta fixa; Matias anda até o tapetinho vazio e entra na roda; em "doze" os doze erguem os braços ———
    _cena = '27 doze'; _foco = ['matias', 'pedro']; _alt = 0;
    L = ambiente(AMB.sala, AMB.salaLuz, 0.4);
    camAt([SX + 0.9, 3.1, 3.4], [SX + 0.55, 1.0, -1.9], 50);
    const [gx, gz] = SLOT(GAP), x0 = PEDRO[0] + DJ, z0 = PEDRO[1] + 0.2, k = clamp((t - 59.7) / 1.35), anda = t > 59.7 && t < 61.05;
    // trajeto: sai do lado de Pedro, passa por dentro da roda (longe dos outros) e chega ao tapetinho vazio
    const mx = lerp(x0, gx, sm(k)), mz = lerp(z0, gz + 0.05, k);
    const up = ease(t, 61.7, 62.05);
    sala(t, L, (kk, i) => kk === 'matias' ? { x: mx, z: mz, e: 'alegre', blink: false, look: 0, ...louva(up), ...(anda ? passo(t, 8) : {}) }
      : kk === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'alegre', blink: false, look: 0.5, ...PALMA_D }
      : RODA.includes(kk) ? { e: 'alegre', blink: false, look: POS[kk][0] < gx ? 0.5 : -0.5, ...louva(up) }
      : { e: 'alegre', blink: B(t, i), look: 0.3 });
    const mR = up < 0.5 ? misturaPose(SOLTO, ik(1, 450, 450), sm(up * 2)) : misturaPose(ik(1, 450, 450), ik(1, 560, 280), sm(up * 2 - 1));
    pedro({ e: 'alegre', blink: false, look: 0.6, ...urna(UV[0], UV[1], 0, 'e'), armR: mR.armR, bendR: mR.bendR }, L);
  } else if (t < 64.64) {
    // ——— 28 · "e dá aquela sensação de que, mesmo no caos,": Matias no seu lugar, entre Tomé e o vizinho, que sorriem e estendem a palma para ele ———
    _cena = '28 no lugar'; _foco = ['tome', 'matias', 'a6']; _alt = 0.25; _prot = 'matias';
    L = ambiente(AMB.sala, AMB.salaLuz, 0.4);
    const [gx, gz] = SLOT(GAP);
    camMove(t, 62.4, 64.64, [gx + 0.1, 2.4, gz + 5.9], [gx + 0.1, 2.4, gz + 5.6], [gx, 1.15, gz], [gx, 1.15, gz], 46);
    const ap = ease(t, 62.6, 63.0);
    sala(t, L, (kk, i) => kk === 'matias' ? { x: gx, z: gz + 0.05, e: 'alegre', blink: false, look: 0, ...PEITO2 }
      : kk === 'tome' ? { e: 'alegre', blink: false, look: 0.6, ...misturaPose(SOLTO, PALMA_D, ap) }
      : kk === 'a6' ? { e: 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, PALMA_E, ap) }
      : kk === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'alegre', blink: false, look: 0.5 }
      : { e: 'alegre', blink: B(t, i), look: 0 });
  } else {
    // ——— 29 · "tinha uma direção segurando tudo.": a sala inteira, os doze e o povo, em paz; a luz quente (Deus) cresce ATRÁS e acima de todos; a câmera recua devagar ———
    _cena = '29 direção'; _foco = ['pedro', 'matias', 'jose'];
    const lz = ease(t, 65.0, 66.8);
    L = ambiente(AMB.sala, AMB.salaLuz, 0.4 + 0.6 * lz);
    camMove(t, 64.64, DUR, [SX + 0.2, 3.25, 3.9], [SX + 0.2, 3.5, 4.6], [SX + 0.1, 1.35, -3.0], [SX + 0.1, 1.35, -3.0], 54);
    luzSala(0.45 + 0.45 * lz);
    const [gx, gz] = SLOT(GAP);
    sala(t, L, (kk, i) => kk === 'matias' ? { x: gx, z: gz + 0.05, e: 'alegre', blink: false, look: 0, ...PEITO2 }
      : kk === 'jose' ? { x: PEDRO[0] - DJ, z: PEDRO[1] + 0.2, e: 'alegre', blink: false, look: 0.3 }
      : { e: i % 3 ? 'alegre' : 'calmo', blink: B(t, i), look: 0, cima: 0.3 * lz });
    pedro({ e: 'alegre', blink: false, look: 0, cima: 0.3 * lz, ...urna(UV[0], UV[1], 0, 2) }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); LUZES.forEach(m => m.visible = false); }
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
