// 048 · Pedras vivas, povo escolhido (1 Pedro 2; narração 045_1-pedro-2-pedras-vivas.mp3) — estilo Cartoon 3D. Sem texto, letras ou números.
// Ensino com imagens: Jesus e a pedra viva rejeitada e escolhida; crianças e adultos encaixam pedras coloridas e formam a casa; sacerdócio;
// a pedra angular em Sião; tropeçar nela; povo escolhido; do escuro para a luz (rampa suave); antes/agora.
// Deus só como LUZ (luzCeu, glow). Objetos que surgem nunca fazem fade: são colocados à vista ou o corte já os mostra assentados.
// Lugares: monte Sião com a obra (x = 0), campo (x = 200), pátio de Pedro (x = 400), altar (x = -200), vale escuro (x = 600), lugar da chuva (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 75.5;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaMedo↔medo, falaCalmo↔calmo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 70, 300);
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
for (let i = 0; i < 24; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400, -200, 600, -400][i % 6];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 6 | 0) - 1.5) * 50 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
const OBST = [];   // objetos sólidos: nenhum cartão pode ficar dentro da caixa deles (AUDIT)
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; OBST.push(m); return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a8a4a', '#6a7a40', '#8a9a5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {   // [048] num grupo (para poder inclinar no vento); devolve o grupo
  const G = new THREE.Group(); G.position.set(x, 0, z); scene.add(G);
  const tr = add(G, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), 0, 0.8 * s, 0, 0.025); tr.rotation.z = 0.12; OBST.push(tr);
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(G, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), dx * s, dy * s, 0, 0.03).scale.set(1.2, 0.8, 1);
  return G;
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  OBST.push(add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04));
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const porta = new THREE.Shape(); porta.moveTo(-0.6, 0); porta.lineTo(-0.6, 1.5); porta.absarc(0, 1.5, 0.6, Math.PI, 0, true); porta.lineTo(0.6, 0); porta.closePath();
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
function portaArco(x, y, z, s = 1, ry = 0, cor = '#7a4a24', cor2 = '#4a2e1a') {
  const a = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(s, s, 1), new THREE.MeshBasicMaterial({ color: cor })), x, y, z, 0); a.rotation.y = ry;
  const b = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8 * s, 0.9 * s, 1), new THREE.MeshBasicMaterial({ color: cor2 })), x + Math.sin(ry) * 0.01, y, z + Math.cos(ry) * 0.01, 0); b.rotation.y = ry;
}

// ——— O MONTE SIÃO (x = 0): platô alto com a obra da casa de pedras vivas; cidadezinha atrás; o vale lá embaixo ———
const HX = 0, HZ = -3, BW = 0.44, BH = 0.28, FZc = HZ + 3 * BW;   // FZc = centro da parede da frente (face da frente em FZc + BW/2)
const CORES = ['#e8574a', '#f2a33a', '#f2d04a', '#6cc04a', '#4aa8e0', '#9a6ad0', '#ef7fb0'];
// textura de pedra (multiplica a cor): pintinhas claras e escuras, borda mais escura (bisel) e uma ou duas rachaduras finas
const pedraTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { g.fillStyle = rnd(i) > 0.5 ? `rgba(90,70,50,${0.06 + rnd(i * 3) * 0.1})` : 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(rnd(i * 7) * 256, rnd(i * 11) * 256, 3 + rnd(i * 5) * 10, 2 + rnd(i * 13) * 6, rnd(i) * 3, 0, 7); g.fill(); }
  const gr = (x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, 'rgba(70,50,40,.38)'); q.addColorStop(1, 'rgba(70,50,40,0)'); return q; };
  g.fillStyle = gr(0, 0, 0, 30); g.fillRect(0, 0, 256, 30); g.fillStyle = gr(0, 256, 0, 226); g.fillRect(0, 226, 256, 30); g.fillStyle = gr(0, 0, 30, 0); g.fillRect(0, 0, 30, 256); g.fillStyle = gr(256, 0, 226, 0); g.fillRect(226, 0, 30, 256);
  g.strokeStyle = 'rgba(70,50,40,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 60); g.lineTo(80, 90); g.lineTo(96, 140); g.moveTo(190, 170); g.lineTo(210, 210); g.stroke();
  return tex(c); })();
const BLOCO_MAT = CORES.map(c => toon(c, { map: pedraTx, emissive: new THREE.Color(c), emissiveIntensity: 0.12 }));
const BLOCOS = [];
const SLOT = {};   // blocos que alguém coloca à vista (S11): A (menino, col 1 linha 2), B (col 2 linha 3), C (col 4 linha 3)
let TELHADO, PORTA_C, JANELAS_C = [], OLIV_M = [];
{
  add(scene, new THREE.Mesh(cil(14, 24, 7, 72), [toon('#a8946a'), toon('#ffffff', { map: chaoTx('#c8c486', 26) }), toon('#a8946a')]), HX, -3.5, HZ, 0);
  add(scene, new THREE.Mesh(box(600, 0.06, 600), toon('#ffffff', { map: chaoTx('#9ab86a', 90) })), HX, -7, HZ, 0);
  for (const [x, z, r] of [[-70, -120, 40], [20, -140, 46], [90, -110, 36], [-120, -60, 30], [130, -50, 34]]) add(scene, new THREE.Mesh(esfera(r, 22, 12), toon('#a8b878')), HX + x, -7 - r * 0.45, z, 0).scale.set(1.6, 1, 1);
  // o alicerce (chão batido) e a pilha de pedras cinzas dos construtores
  add(scene, new THREE.Mesh(box(3.5, 0.03, 3.5), toon('#d8ccaa')), HX, 0.015, HZ, 0);
  for (const [x, y, z, r] of [[2.6, 0.13, -4.2, 0.2], [3.1, 0.13, -4.0, -0.3], [2.85, 0.39, -4.1, 0.1], [3.5, 0.13, -4.6, 0.5]]) { const m = add(scene, new THREE.Mesh(box(0.42, 0.26, 0.42), toon('#a8a49c')), HX + x, y, z, 0.02); m.rotation.y = r; }
  // os blocos coloridos (pedras vivas): frente e fundo com 7 colunas, lados com 5; 6 fileiras
  const poeBloco = (x, y, z, ci, st, ry = 0) => { const m = add(scene, new THREE.Mesh(box(BW - 0.02, BH - 0.02, BW - 0.02), BLOCO_MAT[ci]), x, y, z, 0.018); m.rotation.y = ry; m.userData = { x, y, z, st }; BLOCOS.push(m); OBST.push(m); return m; };
  const stDe = r => r <= 1 ? 1 : r === 2 ? 2 : 3;
  for (let r = 0; r < 6; r++) {
    const y = BH / 2 + r * BH;
    for (let i = 0; i < 7; i++) {
      const x = HX + (i - 3) * BW, ci = Math.floor(rnd(r * 17 + i * 3 + 1) * 7);
      // frente: cantoneira (col 0, fileiras 0–1), porta (col 3, fileiras 0–3), janelas (col 1 e 5, fileira 3)
      const pula = (i === 0 && r <= 1) || (i === 3 && r <= 3) || ((i === 1 || i === 5) && r === 3);
      if (!pula) { const m = poeBloco(x, y, FZc, ci, stDe(r)); if (i === 1 && r === 2) SLOT.A = m; if (i === 4 && r === 2) SLOT.B = m; if (i === 6 && r === 2) SLOT.C = m; }
      poeBloco(x, y, HZ - 3 * BW, (ci + 3) % 7, stDe(r));
    }
    for (let j = 0; j < 5; j++) for (const s of [-1, 1]) poeBloco(HX + s * 3 * BW, y, HZ + (j - 2) * BW, Math.floor(rnd(r * 31 + j * 7 + s * 5) * 7), stDe(r));
  }
  SLOT.A.userData.st = SLOT.B.userData.st = SLOT.C.userData.st = 2.5;
  SLOT.A.scale.setScalar(0.86); SLOT.A.material = BLOCO_MAT[4];   // a pedra azul do menino (um pouco menor)
  // porta e janelas (por dentro): escuras; acendem quentes quando "Deus habita"
  PORTA_C = add(scene, new THREE.Mesh(box(BW, 4 * BH, 0.04), new THREE.MeshBasicMaterial({ color: '#4a2e1a' })), HX, 2 * BH, FZc - 0.05, 0); PORTA_C.userData.st = 3;
  for (const i of [1, 5]) { const j = add(scene, new THREE.Mesh(box(BW, BH, 0.04), new THREE.MeshBasicMaterial({ color: '#3a2a22' })), HX + (i - 3) * BW, BH / 2 + 3 * BH, FZc - 0.05, 0); j.userData.st = 3; JANELAS_C.push(j); }
  TELHADO = add(scene, new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.15, 4), toon('#c8683a')), HX, 6 * BH + 0.575, HZ, 0.035); TELHADO.rotation.y = Math.PI / 4; TELHADO.userData.st = 3;
  // a cidadezinha de Sião (atrás) e árvores
  for (const [x, z, w, h, c] of [[-7, -11, 2.6, 2.2, '#efe4cc'], [-10, -6.5, 2.4, 2.0, '#e6dcc4'], [7.5, -10, 2.8, 2.4, '#f2e8d4'], [10.2, -5.8, 2.4, 2.0, '#efe4cc'], [3.5, -13.5, 3.0, 2.6, '#e6dcc4'], [-3.5, -14, 2.8, 2.2, '#f2e8d4']]) casa(HX + x, z, w, h, w, c);
  OLIV_M = [oliveira(HX - 5.2, HZ - 2.2, 0.9), oliveira(HX + 6.4, HZ - 0.4, 1.0)]; palmeira(HX - 8.4, HZ + 1.0, 4.2);
  for (const [x, z, s] of [[-4.2, 1.6, 0.6], [5.2, 2.4, 0.5], [-6.5, -1, 0.6], [7.8, 1.2, 0.6]]) arbusto(HX + x, z, s);
}
// a pedra angular (pedra viva): dourada, um pouco maior que os blocos, com brilho próprio regulável
const PEDRA = add(scene, new THREE.Mesh(box(0.52, 0.6, 0.7), toon('#d8b25a', { map: pedraTx, emissive: new THREE.Color('#e0a030'), emissiveIntensity: 0.2 })), 0, 0, 0, 0.012); OBST.push(PEDRA);
const P_REJ = V3(HX + 3.6, 0.3, 0.9), P_CANTO = V3(HX - 3 * BW, 0.3, FZc + 0.12);
// brilhinhos (estrelas de 4 pontas) em volta da pedra
const estrelaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 2, 64, 64, 40); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,252,235,1)'; g.beginPath(); g.moveTo(64, 4); g.quadraticCurveTo(68, 60, 124, 64); g.quadraticCurveTo(68, 68, 64, 124); g.quadraticCurveTo(60, 68, 4, 64); g.quadraticCurveTo(60, 60, 64, 4); g.fill(); return c; })();
const ESTRELAS = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(estrelaCv)); scene.add(m); return m; });
function estrelas(P, k, t, raio = 0.6) {
  ESTRELAS.forEach((m, i) => { const a = i / 7 * Math.PI * 2 + 0.4, tw = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.9);
    m.visible = k > 0.01; m.position.set(P.x + Math.cos(a) * raio, P.y + 0.25 + Math.sin(a) * raio * 0.7 + 0.1, P.z + 0.45); m.quaternion.copy(cam.quaternion); m.scale.setScalar(0.22 * k * tw); m.material.opacity = 0.95 * k; });
}
const PGLOW = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 120))), 0, 0, 0, 0);
function pedraGlow(P, s, o, dz = 0.45) { PGLOW.visible = o > 0.001; PGLOW.position.set(P.x, P.y + 0.1, P.z - dz); PGLOW.quaternion.copy(cam.quaternion); PGLOW.scale.setScalar(s); PGLOW.material.opacity = o; }

// ——— O CAMPO (x = 200): colinas, povo espalhado, rochas para sentar ———
const CX = 200;
{
  add(scene, new THREE.Mesh(box(220, 0.06, 200), toon('#ffffff', { map: chaoTx('#c4c482', 50) })), CX, 0, -30, 0);
  for (const [x, z, r] of [[-14, -18, 7], [0, -24, 8], [15, -19, 7], [-30, -30, 12], [32, -32, 12]]) add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(['#b8bc78', '#aab470', '#c0c07e'][Math.abs(x) % 3])), CX + x, -r * 0.72, z, 0).scale.set(1.5, 1, 1);
  for (const [x, z, r] of [[-60, -120, 34], [10, -130, 40], [70, -115, 34]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#b8c09a')), CX + x, -r * 0.6, z, 0).scale.set(1.8, 1, 1);
  oliveira(CX - 6.5, -6, 1.0); oliveira(CX + 6.8, -7, 1.1); oliveira(CX + 12, -14, 1.0); palmeira(CX - 11, -10, 4.4);
  for (const [x, z, r] of [[-3.6, -2.6, 0.5], [4.2, -3.0, 0.6], [-8, 1.5, 0.5], [8, 2, 0.4]]) rocha(CX + x, z, r, Math.round(x * 3));
  for (const [x, z, s] of [[-5.5, -1.2, 0.6], [5.6, -1.0, 0.6], [2.6, -5, 0.6], [-2.4, -6, 0.5]]) arbusto(CX + x, z, s);
  for (const [x, z, w, h, c] of [[-16, -16.5, 2.6, 2.2, '#efe4cc'], [-13.5, -17.5, 2.2, 1.8, '#e6dcc4'], [1, -21, 2.6, 2.2, '#f2e8d4'], [14, -17.5, 2.4, 2.0, '#efe4cc']]) casa(CX + x, z, w, h, w, c, 0);
}
const ROCHA_C = rocha(CX - 0.95, 0.0, 0.32, 5, 0.7);        // a pedra onde a menina sozinha se senta (S32/S33)
const ROCHA_T = rocha(CX - 0.75, -0.15, 0.3, 9, 0.75);      // a pedra onde o homem cansado se senta (S3)

// ——— O PÁTIO DE PEDRO (x = 400): parede de barro, banco, oliveira, vasos ———
const PX = 400;
let MESA;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: chaoTx('#d8c094', 30) })), PX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(9, 3.2, 1.2), toon('#ffffff', { map: barro })), PX, 1.6, -3.0, 0.05);
  add(scene, new THREE.Mesh(box(9.3, 0.25, 1.5), toon('#8a6a48')), PX, 3.3, -3.0, 0.03);
  portaArco(PX + 2.2, 0.01, -2.38, 1.0, 0, '#5a7aa0', '#34485e');
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), PX - 2.4, 2.0, -2.38, 0.02);
  OBST.push(add(scene, new THREE.Mesh(box(1.8, 0.42, 0.5), toon('#8a5a30')), PX - 0.1, 0.21, -0.55, 0.025));   // banco
  // [048] mesinha baixa na frente do banco (esconde as pernas de Pedro sentado: lê como 'sentado à mesa')
  MESA = new THREE.Group(); scene.add(MESA);
  add(MESA, new THREE.Mesh(box(1.25, 0.06, 0.5), toon('#9a6a3a')), PX - 0.1, 0.56, 0.32, 0.02);
  add(MESA, new THREE.Mesh(box(1.2, 0.5, 0.04), toon('#7a5030')), PX - 0.1, 0.28, 0.55, 0.015);
  for (const [dx, c] of [[-3.3, '#c8683a'], [-3.7, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), PX + dx, 0.28, -2.1, 0.02).scale.y = 1.3;
  oliveira(PX + 4.2, -4.6, 1.0); palmeira(PX - 5.2, -4.4, 4.2);
  for (const [x, z, w, h, c] of [[-9, -8, 3.4, 3.0, '#efe4cc'], [8.5, -9, 3.2, 2.8, '#e6dcc4']]) casa(PX + x, z, w, h, w, c);
}

// ——— O ALTAR (x = -200): altar de pedras rústicas, tronco para sentar, campo aberto ———
const AX = -200;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#cfc08a', 36) })), AX, 0, -20, 0);
  for (const [x, z, r] of [[-20, -22, 8], [6, -26, 9], [24, -20, 7]]) add(scene, new THREE.Mesh(esfera(r, 22, 12), toon('#b8bc80')), AX + x, -r * 0.7, z, 0).scale.set(1.5, 1, 1);
  for (const [x, z, r] of [[-60, -110, 32], [30, -120, 36]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#c0b898')), AX + x, -r * 0.6, z, 0).scale.set(1.8, 1, 1);
  oliveira(AX - 4.6, -4.5, 1.0); oliveira(AX + 5.4, -5.2, 1.1); palmeira(AX + 8.5, -8, 4.4);
  for (const [x, z, s] of [[-2.8, 1.8, 0.5], [3.4, 1.6, 0.6], [-6, -1, 0.6]]) arbusto(AX + x, z, s);
  for (const [x, z, w, h, c] of [[-12, -14, 3.0, 2.6, '#efe4cc'], [11, -15, 3.2, 2.8, '#e6dcc4']]) casa(AX + x, z, w, h, w, c);
}
const ALTAR = V3(AX + 1.0, 0, -1.2);
{
  const pm = [toon('#b8a488'), toon('#a8957a'), toon('#c4b294')];
  let i = 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - (r === 2 ? 1 : 0); c++) { const m = add(scene, new THREE.Mesh(box(0.36, 0.26, 0.6), pm[i++ % 3]), ALTAR.x - 0.36 + c * 0.36 + (r === 2 ? 0.18 : 0), 0.13 + r * 0.26, ALTAR.z, 0.02); m.rotation.y = (rnd(i) - 0.5) * 0.12; OBST.push(m); }
  add(scene, new THREE.Mesh(box(1.12, 0.06, 0.66), toon('#9a8a70')), ALTAR.x, 0.81, ALTAR.z, 0.015);
  for (let k = 0; k < 4; k++) add(scene, new THREE.Mesh(cil(0.04, 0.04, 0.55, 6), toon('#6a4a2a')), ALTAR.x - 0.15 + k * 0.1, 0.87, ALTAR.z, 0.01).rotation.z = Math.PI / 2 + (k - 1.5) * 0.3;
}
const TRONCO = (() => { const m = add(scene, new THREE.Mesh(cil(0.14, 0.14, 2.6, 14), toon('#8a6038')), AX - 0.6, 0.14, 0.15, 0.02); m.rotation.z = Math.PI / 2; OBST.push(m); return m; })();
const FUMACA = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(esfera(0.16, 12, 8), toon('#d8d4cc', { transparent: true, opacity: 0 })); scene.add(m); return m; });
function fumaca(t, k) { // k = força da fumaça (1 cheia … 0 apagada); puffs sobem do altar em ciclo
  FUMACA.forEach((m, i) => { const ph = ((t * 0.45) + i / 9) % 1; m.visible = k > 0.01; m.position.set(ALTAR.x + Math.sin(ph * 5 + i) * 0.12 + ph * 0.25, 0.95 + ph * 2.0, ALTAR.z); m.scale.setScalar((0.7 + ph * 1.6) * (0.5 + 0.5 * k)); m.material.opacity = 0.8 * k * Math.sin(Math.PI * Math.min(1, ph * 1.15)); });
}

// ——— O VALE ESCURO (x = 600): paredão de rocha escura à esquerda, campo aberto à direita, para onde todos saem ———
const VX = 600;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b8b47a', 36) })), VX, 0, -20, 0);
  const rm = [toon('#6a5a58'), toon('#5a4c4c'), toon('#776664')];
  for (const [x, y, z, r, i] of [[-4.6, 1.6, -1.6, 2.2, 0], [-4.0, 3.4, -3.2, 2.4, 1], [-6.2, 2.4, 0.6, 2.0, 2], [-2.6, 1.0, -4.0, 1.6, 1], [-5.4, 4.8, -1.0, 2.0, 0], [-1.2, 4.6, -5.0, 2.2, 2], [-7.2, 1.0, 2.2, 1.5, 0]]) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rm[i]), VX + x, y, z, 0.04); m.rotation.set(i, i * 2, 0); OBST.push(m); }
  for (const [x, z, r] of [[16, -24, 8], [-2, -30, 10], [30, -28, 12]]) add(scene, new THREE.Mesh(esfera(r, 22, 12), toon('#b4bc7c')), VX + x, -r * 0.7, z, 0).scale.set(1.5, 1, 1);
  oliveira(VX + 5.2, -5, 1.0); oliveira(VX + 9, -9, 1.1);
  for (const [x, z, s] of [[3.4, 1.4, 0.6], [6.4, -1.5, 0.6]]) arbusto(VX + x, z, s);
}

// ——— O LUGAR DA CHUVA (x = -400): campo, árvore, nuvenzinha cinza de chuva ———
const NX = -400;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: chaoTx('#b8b884', 30) })), NX, 0, -20, 0);
  for (const [x, z, r] of [[-14, -20, 7], [10, -22, 8]]) add(scene, new THREE.Mesh(esfera(r, 22, 12), toon('#a8b47a')), NX + x, -r * 0.7, z, 0).scale.set(1.5, 1, 1);
  oliveira(NX - 3.6, -3.8, 1.0); oliveira(NX + 4.4, -5.2, 1.0);
  for (const [x, z, s] of [[-2.2, 1.2, 0.5], [2.8, 1.4, 0.5]]) arbusto(NX + x, z, s);
  for (const [x, z, w, h, c] of [[-9, -10, 3.0, 2.6, '#efe4cc'], [8.5, -11, 3.2, 2.8, '#e6dcc4']]) casa(NX + x, z, w, h, w, c);
}
const NUVEM = new THREE.Group(); scene.add(NUVEM);
for (const [dx, dy, r] of [[0, 0, 0.42], [-0.45, -0.06, 0.32], [0.46, -0.05, 0.34], [0.18, 0.2, 0.3], [-0.2, 0.18, 0.28]]) add(NUVEM, new THREE.Mesh(esfera(r, 16, 10), toon('#8a8c98')), dx, dy, 0, 0.02).scale.set(1.2, 0.85, 0.9);
const CHUVA = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(cil(0.008, 0.008, 0.16, 4), new THREE.MeshBasicMaterial({ color: '#a8c4e8' })); scene.add(m); return m; });
function chuva(t, base, k) { // gotas caindo da nuvem; k = quanto ainda chove (ao parar, as gotas que já caíam terminam de cair)
  CHUVA.forEach((m, i) => { const per = 0.55, ph0 = (t / per + rnd(i * 3.1)), ph = ph0 % 1, nasc = (Math.floor(ph0) * per - rnd(i * 3.1) * per);
    m.visible = nasc < k; m.position.set(base.x - 0.55 + rnd(i * 7.3) * 1.1, base.y - 0.25 - ph * base.y, base.z - 0.25 + (rnd(i * 5.1) - 0.5) * 0.1); });
}
// a coroa dourada (sacerdócio real), em 3D: Jesus a põe na cabeça do menino
const COROA = new THREE.Group(); scene.add(COROA);
{
  const ouro = toon('#f2c230', { emissive: new THREE.Color('#5a4010'), emissiveIntensity: 0.4 });
  add(COROA, new THREE.Mesh(cil(0.13, 0.12, 0.07, 20, 1, true), ouro), 0, 0, 0, 0.012);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(COROA, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 6), ouro), Math.sin(a) * 0.12, 0.07, Math.cos(a) * 0.12, 0.008); }
  add(COROA, new THREE.Mesh(esfera(0.022, 10, 8), toon('#d8323a')), 0, 0.0, 0.13, 0.006);
}
// a pedra (bloco) que o menino carrega e a que ele encosta: usa o bloco azul SLOT.A em S10/S11
// ——— a LUZ do céu (Deus só como luz): brilho no alto, coluna de luz atrás, mancha clara no chão, anéis da voz ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const CHAOLUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); CHAOLUZ.rotation.x = -Math.PI / 2; scene.add(CHAOLUZ);
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.0, 72), new THREE.MeshBasicMaterial({ color: '#fff2b8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(m); return m; });
const LUZOFF = () => { SOL.visible = SOL2.visible = FEIXE.visible = CHAOLUZ.visible = false; ONDAS.forEach(m => m.visible = false); };
// k = força (0..1); src = brilho no céu; fx/fz = base da coluna; onda = fase da voz; chao = tamanho extra da mancha no chão ("explodiu em volta")
function luzCeu(k, src, fx, fz, onda = null, ondaAmp = 0, chao = 0, ondaMax = 5.0, tam = 1) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src);
  SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14 * tam; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0.95 * k; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set(1.6 + 2.6 * k, src.y + 4, 1); FEIXE.material.opacity = 0.75 * k;
  CHAOLUZ.visible = true; CHAOLUZ.position.set(fx, 0.04, fz + 1.2); CHAOLUZ.scale.set(3 + 3 * k + chao * 6, 2.4 + 2.4 * k + chao * 5, 1); CHAOLUZ.material.opacity = 0.5 * k;
  if (onda !== null && ondaAmp > 0) ONDAS.forEach((m, i) => { const ph = ((onda * 0.75) + i / 3) % 1; m.visible = true; m.position.copy(src); m.quaternion.copy(cam.quaternion); m.scale.setScalar((0.8 + ph * (ondaMax - 0.8)) * dd); m.material.opacity = 0.7 * ondaAmp * Math.sin(ph * Math.PI) * (1 - ph * 0.5); });
}
const POEIRA = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(esfera(0.12, 12, 8), toon('#e8d4a8', { transparent: true, opacity: 0 })); scene.add(m); return m; });
function poeira(x, z, t0, t) { const f = clamp((t - t0) / 0.9); POEIRA.forEach((m, i) => { const a = (i / 7) * Math.PI * 2 + 0.3; m.visible = f > 0 && f < 1; m.position.set(x + Math.cos(a) * (0.35 + 0.5 * f), 0.08 + 0.12 * f, z + Math.sin(a) * (0.2 + 0.3 * f) + 0.2); m.scale.setScalar(0.7 + 1.2 * f); m.material.opacity = 0.7 * (1 - f); }); }
const VEU = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: '#0e0c1c', transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
VEU.position.set(0, 0, -0.2); VEU.renderOrder = 999; cam.add(VEU);
// luz quente da visão / do fim (glow de fundo, nunca por cima do rosto)
const GLOW = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))), 0, 0, 0, 0);
const GLOW2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))), 0, 0, 0, 0);
// luz quente ATRÁS do peito de alguém (no lugar do brilhoPeito pintado no cartão): sai pelas bordas do corpo
function glowPeito(k, o, s = 1.6) { const m = cards[k].m, sc = m.scale.x, P = doCartao(k, 300, 560); GLOW2.visible = o > 0.001; GLOW2.position.set(P.x - 0.06 * Math.sin(yawDe(m)), P.y + (_pose[k]?.aj || 0) * -0.42 * sc + (_pose[k]?.sd || 0) * -0.3 * sc, P.z - 0.06 * Math.cos(yawDe(m))); GLOW2.quaternion.copy(cam.quaternion); GLOW2.scale.setScalar(s * sc); GLOW2.material.opacity = o; }
function glow(x, y, z, s, o) { GLOW.visible = o > 0.001; GLOW.position.set(x, y, z); GLOW.quaternion.copy(cam.quaternion); GLOW.scale.setScalar(s); GLOW.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  pedroV: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#f2f0ec', estilo: 'curto', barba: '#f6f4f0', rugas: true },   // Pedro já velho (como na 044)
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  menino: { pele: '#d9a87e', manto: '#5aa84a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto' },
  menina: { pele: '#e2b48c', manto: '#e8803a', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  menino2: { pele: '#c99a72', manto: '#3a7ac8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  menina2: { pele: '#d9a87e', manto: '#9a5ac0', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  h1: { pele: '#c99a72', manto: '#8a6a44', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  h2: { pele: '#e2b98f', manto: '#6a7a8a', faixa: '#3a3a3a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a', turbante: '#d8c8a0', turbante2: '#8a6a44' },
  h3: { pele: '#d0a07a', manto: '#c8a030', faixa: '#6a4a1a', cabelo: '#3a2418', estilo: 'curto' },
  m1: { pele: '#e2b48c', manto: '#3f8a86', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#a8d0c8', cilios: true },
  m2: { pele: '#c99a72', manto: '#c0483a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#efe0bc', cilios: true },
  velho: { pele: '#d9a87e', manto: '#7a6a5a', faixa: '#4a3a2a', cabelo: '#d8d4cc', estilo: 'careca', barba: '#ece8e0', rugas: true },
  velha: { pele: '#e2b98f', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#d8d4cc', estilo: 'longo', capuz: '#d8d0e0', cilios: true, rugas: true },
  orgulhoso: { pele: '#e2b98f', manto: '#6a2a6a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#f2ead8', turbante2: '#e8b830' },
};
const HD = { pedroV: 2.2, jesus: 2.0, menino: 1.7, menina: 1.7, menino2: 1.6, menina2: 1.6, orgulhoso: 1.6, velha: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const ESC = { menino: 0.72, menina: 0.72, menino2: 0.72, menina2: 0.72 };
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
const _pose = {}; let _andando = {};
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.walk !== undefined) _andando[k] = x; 
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e };
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); if ((k > 0.5 ? B : A).palmas) o.palmas = true; return o; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const RUN = { armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4 };
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const PROTEGE = { ...ik(-1, 250, 230) };                                  // mão esquerda na testa, protegendo os olhos da luz
const PROTEGE_D = { ...ik(1, 364, 196) };
const CARTA = { armR: 0.55, bendR: -1.75 };                               // segurando o rolo lacrado na frente do peito
const PEDE = { ...ik(-1, 165, 595), ...ik(1, 435, 595), palmas: true };   // mãos abertas à frente, palmas à mostra, perguntando (nunca 'mão na cintura')
const AMORT = { ...ik(-1, 120, 660), ...ik(1, 480, 660) };                // braços à frente, amortecendo a queda (= maosChao 0)
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545) };                  // palmas à frente do peito ("não", travar)
const FORTE = { ...ik(-1, 120, 400), ...ik(1, 480, 400) };                // força recuperada: punhos na altura dos ombros, cotovelos abaixo
const TATEIA = t => ({ armL: 1.2 + Math.sin(t * 3.2) * 0.12, bendL: -0.9, armR: 1.15 - Math.sin(t * 3.2) * 0.12, bendR: -0.95 });
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - dy, 0); };
// mãos no chão (1) → braços à frente (0) → pose B (ik), contínuo: u de 1 a -1
function maosChaoAte(u, B) { if (u > 0) return { maosChao: u }; return misturaPose(AMORT, B, -u); }

const LOUVA = { ...ik(-1, 40, 280), ...ik(1, 560, 280) };              // braços erguidos em louvor (mãos ao lado e acima dos ombros, longe da cabeça)
const CHAMA = { ...ik(1, 500, 470), palmas: true };                      // braço estendido para a frente/lado, palma aberta ("vem")
const DEDO = { ...ik(1, 486, 400) };                                     // dedo erguido ao lado do rosto ("lembra")
const QUEIXO = { ...ik(1, 330, 420) };                                   // queixo apoiado na mão (tédio)
// posição da mão no desenho (u,v), a partir dos ângulos
const maoPos = (p, side) => { if (side > 0) { const a1 = p.armR, a2 = a1 + p.bendR; return [386 + Math.sin(a1) * 120 + Math.sin(a2) * 120, 455 + Math.cos(a1) * 120 + Math.cos(a2) * 120]; }
  const a1 = -p.armL, a2 = a1 - p.bendL; return [214 + Math.sin(a1) * 120 + Math.sin(a2) * 120, 455 + Math.cos(a1) * 120 + Math.cos(a2) * 120]; };
const nega = (t, a, b) => (t > a && t < b) ? Math.sin((t - a) * 17) * 16 * Math.sin(Math.PI * (t - a) / (b - a)) : 0;

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov, fov1) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov1 ? lerp(fov, fov1, k) : fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  gloria: { top: '#ecc878', hor: '#f8e4bc', hs: '#fff2d0', hg: '#a8946a', hi: 2.35, kc: '#ffe8b0', ki: 1.8, luz: '#fff6e6', fog: '#fff0d4' },
  nublado: { top: '#7a8494', hor: '#c8c4bc', hs: '#e6e4e0', hg: '#6a6a60', hi: 2.0, kc: '#e4e2dc', ki: 1.2, luz: '#e8e6e2', fog: '#c8c4bc' },
  tempestade: { top: '#3a3a4c', hor: '#6a6670', hs: '#b8b4c0', hg: '#4a4a48', hi: 1.5, kc: '#a8a8b8', ki: 0.7, luz: '#d8d4dc', fog: '#6a6670' },
  noite: { top: '#141a30', hor: '#2a2840', hs: '#6a6a90', hg: '#2a2a38', hi: 0.8, kc: '#5a6090', ki: 0.25, luz: '#7a7c9a', fog: '#2a2840' },
  tarde: { top: '#4a7ac8', hor: '#f8d8a8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f4d6b0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}
// a casa: nível de construção (0 = só o alicerce, 1 = cantoneira + 2 fileiras, 2 = 3 fileiras, 3 = pronta com telhado)
const MAT_A = BLOCO_MAT[4].clone(); SLOT.A.material = MAT_A;
function casaNivel(n, brilho = 0.12, luzDentro = 0) {
  for (const m of BLOCOS) { const u = m.userData; m.visible = u.st <= n; m.position.set(u.x, u.y, u.z); }
  PORTA_C.visible = TELHADO.visible = n >= 3; JANELAS_C.forEach(j => j.visible = n >= 3);
  BLOCO_MAT.forEach(mt => mt.emissiveIntensity = brilho); MAT_A.emissiveIntensity = brilho;
  const cor = mixc('#3a2a22', '#ffd27a', luzDentro); JANELAS_C.forEach(j => j.material.color.set(cor)); PORTA_C.material.color.set(mixc('#4a2e1a', '#ffc860', luzDentro));
  PEDRA.visible = n >= 1; if (n >= 1) { PEDRA.position.copy(P_CANTO); PEDRA.rotation.set(0, 0, 0); }
}
function pedraNoChao() { PEDRA.visible = true; PEDRA.position.copy(P_REJ); PEDRA.rotation.set(0, 0.35, 0); }
const pedraBrilho = k => { PEDRA.material.emissiveIntensity = k; };
// folhas e poeira do vento (o caos em volta da casa)
const FOLHAS = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.34), new THREE.MeshBasicMaterial({ color: ['#6a8a3a', '#8a6a3a', '#9a9a5a', '#7a7a70'][i % 4], side: THREE.DoubleSide })); scene.add(m); return m; });
function vento(t, k) { FOLHAS.forEach((m, i) => { const r = 6 + rnd(i) * 3, a = t * (0.9 + rnd(i * 3) * 0.6) + i; m.visible = k > 0.02; m.position.set(HX + Math.cos(a) * r, 1 + rnd(i * 5) * 5 + Math.sin(t * 3 + i) * 0.3, HZ + Math.sin(a) * r * 0.8); m.rotation.set(t * 4 + i, t * 3, i); m.scale.setScalar(k); }); }
const TEMP = new THREE.Group(); scene.add(TEMP);   // nuvens escuras da tempestade (em volta do monte, longe da casa)
for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; for (const [dx, dy, r] of [[0, 0, 2.2], [-1.8, -0.3, 1.6], [1.9, -0.2, 1.7]]) add(TEMP, new THREE.Mesh(esfera(r, 14, 10), toon('#4a4a58')), Math.cos(a) * 16 + dx, 9 + rnd(i) * 3 + dy, HZ + Math.sin(a) * 12 - 4, 0).scale.set(1.3, 0.7, 1); }

const CHAO_LUZ = () => { };
// ——— conferência (auto-revisão): pessoas nomeadas no plano (_foco) ———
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
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF });
  }
  // [048] cartão dentro da caixa de um objeto sólido (rocha, tronco, altar, banco, casa, blocos, pedra) = ERRO
  res.dentro = [];
  const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const caixas = OBST.filter(visivel).map(o => [o, new THREE.Box3().setFromObject(o, true)]);
  for (const [k, c] of vis) {
    const m = c.m, sc = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    for (const u of [-0.22, 0, 0.22]) for (const h of [0.08, 0.5]) {
      const q = new THREE.Vector3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az);
      for (const [o, b] of caixas) if (b.containsPoint(q)) { res.dentro.push(k + ' em ' + (o.geometry?.type || 'obj') + '@' + o.getWorldPosition(new THREE.Vector3()).toArray().map(v => v.toFixed(1)).join(',')); break; }
    }
  }
  // [048] a porta da casa fica livre quando a casa pronta está no quadro: nenhum cartão mais perto cobre o centro da porta
  if (PORTA_C.visible && visivel(PORTA_C)) { const D = proj(HX, 2 * BH, FZc + 0.25), dP = cam.position.distanceTo(V3(HX, 2 * BH, FZc + 0.25));
    if (Math.abs(D[0]) < 1 && Math.abs(D[1]) < 1) for (const [k, c] of vis) { const om = c.m, os = om.scale.x, oa = yawDe(om), Q = om.position; if (cam.position.distanceTo(Q) > dP) continue;
      const l = proj(Q.x - 0.3 * os * Math.cos(oa), Q.y, Q.z + 0.3 * os * Math.sin(oa))[0], r = proj(Q.x + 0.3 * os * Math.cos(oa), Q.y, Q.z - 0.3 * os * Math.sin(oa))[0], yb = proj(Q.x, Q.y, Q.z)[1], yt = proj(Q.x, Q.y + 1.8 * os, Q.z)[1];
      if (D[0] > Math.min(l, r) && D[0] < Math.max(l, r) && D[1] > yb && D[1] < yt) res.dentro.push(k + ' tapa a porta'); } }
  res.dentro = [...new Set(res.dentro)];
  res.andando = { ..._andando };
  return res;
}

// quem é nomeado / protagonista em cada plano e a altura mínima na tela (fração da altura do quadro)
const FOCO = [[0, ['pedroV'], 0.3, 'S1'], [2.0, [], 0, 'S2'], [3.3, [], 0, 'S3'], [5.08, ['pedroV'], 0.3, 'S4'], [6.05, ['jesus'], 0.25, 'S5'], [7.88, ['jesus'], 0.3, 'S6'], [9.2, ['jesus'], 0.25, 'S7'],
  [10.45, ['jesus'], 0.25, 'S8'], [13.72, ['menino'], 0.4, 'S9'], [15.25, ['menino'], 0.4, 'S10'], [19.95, ['menino', 'm1', 'velho'], 0.15, 'S11'], [22.35, [], 0, 'S12-14'],
  [26.85, ['pedroV', 'menino'], 0.3, 'S15'], [29.25, ['menino', 'menina', 'menino2'], 0.15, 'S16a'], [31.5, ['menino', 'menina', 'menino2'], 0.15, 'S16b'], [33.05, ['menino'], 0.3, 'S17'], [36.5, ['menina', 'velha'], 0.25, 'S18'],
  [37.5, ['menino2'], 0.35, 'S19'], [38.62, ['menina'], 0.4, 'S20'], [39.78, ['pedroV'], 0.3, 'S21'], [41.05, [], 0, 'S22'], [42.88, ['menina'], 0.35, 'S23'], [45.35, [], 0, 'S24'], [47.0, ['orgulhoso'], 0.25, 'S24'],
  [48.5, ['pedroV', 'orgulhoso'], 0.3, 'S25'], [50.45, ['pedroV'], 0.3, 'S26'], [52.88, [], 0, 'S27'], [54.88, ['jesus', 'menino'], 0.3, 'S28'], [56.28, [], 0, 'S29'], [59.72, [], 0, 'S30'],
  [63.72, ['pedroV'], 0.3, 'S31'], [66.38, ['menina2'], 0.15, 'S32'], [69.1, ['menina2', 'menina'], 0.25, 'S33'], [70.92, ['menino2'], 0.3, 'S34-35'], [73.72, ['menino2', 'jesus'], 0.3, 'S34-35']];
function focoDe(t) { let f = FOCO[0]; for (const r of FOCO) if (t >= r[0]) f = r; _foco = f[1]; _alt = f[2]; _cena = f[3]; _ora = ['S19', 'S16a', 'S16b', 'S23', 'S31', 'S8'].includes(f[3]); }
// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  focoDe(t); _andando = {};
  for (const c of Object.values(cards)) c.m.visible = false;
  LUZOFF(); GLOW.visible = PGLOW.visible = GLOW2.visible = false; ROCHA_C.visible = ROCHA_T.visible = true; OLIV_M.forEach(o => o.rotation.z = 0); MESA.visible = false; ESTRELAS.forEach(m => m.visible = false); FUMACA.forEach(m => m.visible = false); FOLHAS.forEach(m => m.visible = false);
  CHUVA.forEach(m => m.visible = false); NUVEM.visible = false; COROA.visible = false; TEMP.visible = false; POEIRA.forEach(m => m.visible = false);
  VEU.visible = false;
  casaNivel(3); pedraBrilho(0.25);
  let L = ambiente(AMB.dia);
  const B = s => blinkAt(t, s);

  if (t < 2.0) {
    // ——— S1 · "tipo assim, Pedro escreve": Pedro, já velho, sentado no banco do pátio, escreve no rolo aberto no colo (linhas onduladas, sem letras) ———
    MESA.visible = true;
    camMove(t, 0, 2.0, [PX - 0.1, 1.2, 3.1], [PX - 0.1, 1.18, 2.9], [PX - 0.1, 0.98, 0], [PX - 0.1, 0.96, 0], 32);
    const k = clamp(0.12 + t * 0.26), li = Math.min(3, Math.floor(k * 4)), f = k * 4 - li;
    const ue = 300 - 96 + 16 * 12 * f, ve = 560 - 34 + li * 23;
    pessoa('pedroV', PX - 0.1, -0.22, { e: 'focus', blink: false, look: 0.2, sentado: 1, ...ik(-1, 186, 560), ...ik(1, ue + 4 + Math.sin(t * 22) * 4, ve - 10), escreve: { k, y: 560 } }, L);
  } else if (t < 3.3) {
    // ——— S2 · "pra um povo espalhado": campo visto do alto; grupinhos e pessoas sozinhas longe uns dos outros, em profundidade ———
    L = ambiente(AMB.dia, AMB.nublado, 0.3);
    camMove(t, 2.0, 3.3, [CX, 5.6, 8.5], [CX, 5.3, 8.0], [CX, 0.2, -9], [CX, 0.2, -9], 46);
    const G = [['h1', -2.4, -2.2], ['m1', -1.8, -2.5], ['velha', 2.6, -7.5], ['h3', 3.2, -7.8], ['menina2', 2.0, -7.2], ['velho', -2.8, -12], ['m2', -0.6, -16.5], ['h2', 0.0, -16.8], ['menino2', 3.0, -20]];
    G.forEach(([k, x, z], i) => pessoa(k, CX + x, z, { e: 'tired', blink: B(i), look: (rnd(i) - 0.5), ...SOLTO }, L));
  } else if (t < 5.08) {
    // ——— S3 · "cansado de apanhar da vida": três pessoas cansadas (céu nublado): um sentado na pedra de cabeça baixa, uma com a mão na testa, o velho curvado no cajado ———
    L = ambiente(AMB.nublado); ROCHA_C.visible = false;
    camMove(t, 3.3, 5.08, [CX + 0.05, 1.3, 6.2], [CX + 0.05, 1.25, 5.7], [CX + 0.05, 1.0, 0], [CX + 0.05, 0.95, 0], 40);
    pessoa('h1', CX - 0.75, 0.32, { e: 'abatido', blink: false, look: 0, sentado: 1, ...ik(-1, 250, 640, 0), ...ik(1, 350, 640) }, L);
    pessoa('m1', CX + 0.05, -0.3, { e: 'abatido', blink: false, look: -0.3, ...PROTEGE, armR: 0.3, bendR: -0.3, lean: -3 }, L);
    pessoa('velho', CX + 0.8, 0.1, { e: 'abatido', blink: false, look: -0.4, armL: 0.3, bendL: -0.3, ...ik(1, 430, 640), cajado: true, lean: -7, bob: Math.sin(t * 2) * 0.004 }, L);
  } else if (t < 6.05) {
    // ——— S4 · "e manda:": Pedro em pé, close, chama com a mão aberta ———
    L = ambiente(AMB.dia);
    camAt([PX - 0.2, 1.5, 2.9], [PX - 0.2, 1.32, 0], 38);
    const ch = ease(t, 5.15, 5.45), VEM = { ...ik(1, 470, 560) }; VEM.bendR += -0.5 * Math.max(0, Math.sin((t - 5.3) * 8)) * ch;   // "vem cá": a mão direita dobra para dentro ~2 vezes
    pessoa('pedroV', PX - 0.25, -0.1, { e: fala(t, 5.12, 6.0, 'falaFeliz', 'alegre'), blink: false, look: 0.2, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, VEM, ch), palmas: ch > 0.5 ? 'd' : false }, L);
  } else if (t < 7.88) {
    // ——— S5 · "chega mais perto de Jesus": no monte, os três cansados andam (câmera fixa) até Jesus, que abre os braços; a pedra dourada no chão ao lado dele ———
    casaNivel(0); pedraNoChao(); pedraBrilho(0.3);
    camAt([HX + 2.75, 1.45, 10.0], [HX + 2.75, 1.0, 0.5], 40);
    const k = clamp((t - 6.15) / 1.35), anda = t > 6.15 && t < 7.5;   // velocidade constante (passo com deslocamento real)
    pessoa('m1', HX + lerp(1.5, 2.6, k), 0.75, { e: 'calmo', blink: false, look: 0.8, ...SOLTO, ...(anda ? passo(t, 8) : {}) }, L);
    pessoa('h1', HX + lerp(1.3, 2.1, k), 0.15, { e: 'calmo', blink: false, look: 0.8, ...SOLTO, ...(anda ? passo(t, 8, 1.3) : {}) }, L);
    pessoa('velho', HX + lerp(1.3, 2.0, k), 1.25, { e: 'calmo', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, ...ik(1, 430, 640), cajado: true, lean: -4, ...(anda ? passo(t, 7, 2.4) : {}) }, L);
    pessoa('jesus', HX + 3.5, 0.3, { e: 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, ABRE, ease(t, 6.08, 6.5)) }, L);
  } else if (t < 9.2) {
    // ——— S6 · "essa pedra viva": close; Jesus pousa a mão na pedra dourada, que brilha de leve (viva) ———
    casaNivel(0); pedraNoChao();
    camMove(t, 7.88, 9.2, [HX + 3.65, 1.2, 4.4], [HX + 3.65, 1.15, 4.1], [HX + 3.65, 0.85, 0.6], [HX + 3.65, 0.85, 0.6], 38);
    const pul = 0.5 + 0.1 * Math.sin(t * 2.4);
    pedraBrilho(lerp(0.3, pul, ease(t, 7.95, 8.5))); pedraGlow(P_REJ, 1.6, 0.5 * ease(t, 7.95, 8.5), 0.85);
    poe('jesus', HX + 3.5, 0.3);
    const mao = ease(t, 7.92, 8.35);
    pessoa('jesus', HX + 3.5, 0.3, { e: 'calmo', blink: false, look: 0.5, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, maoAte('jesus', 1, V3(HX + 3.73, 0.64, 0.56)), mao) }, L);
  } else if (t < 10.45) {
    // ——— S7 · "que geral rejeitou": dois construtores olham a pedra, balançam a cabeça, palmas de "não" e viram o rosto; Jesus olha para eles, calmo ———
    casaNivel(0); pedraNoChao(); pedraBrilho(0.35);
    camAt([HX + 3.1, 1.4, 7.3], [HX + 3.1, 1.0, 0.5], 40);
    const n = ease(t, 9.45, 9.75), vira = ease(t, 10.0, 10.3);
    pessoa('h2', HX + 2.25, 0.3, { e: 'firme', blink: false, look: vira > 0.5 ? -0.9 : 0.8, nega: nega(t, 9.5, 10.2), ...misturaPose(SOLTO, NAO, n), lean: -3 * vira }, L);
    pessoa('h3', HX + 2.85, 0.9, { e: 'firme', blink: false, look: vira > 0.5 ? -0.9 : 0.8, nega: nega(t, 9.55, 10.25), ...misturaPose({ cruza: false, ...SOLTO }, NAO, n), lean: -3 * vira }, L);
    pessoa('jesus', HX + 3.5, 0.3, { e: 'calmo', blink: false, look: -0.6, ...SOLTO }, L);
  } else if (t < 13.72) {
    // ——— S8 · "mas que pra Deus é escolhida e preciosa": a luz desce do céu sobre a pedra (rampa); em "escolhida" a pedra se acende dourada; em "preciosa" brilhinhos;
    //          os construtores voltam o rosto, espantados ———
    casaNivel(0); pedraNoChao();
    camMove(t, 10.45, 13.72, [HX + 3.25, 0.95, 7.0], [HX + 3.35, 0.95, 6.0], [HX + 3.35, 1.9, 0.3], [HX + 3.4, 1.6, 0.3], 44);
    const lz = ease(t, 10.5, 11.5), es = ease(t, 11.6, 12.3), pr = ease(t, 12.6, 13.1);
    L = ambiente(AMB.dia, AMB.gloria, lz * 0.45);
    luzCeu(lz * 0.65, V3(HX + 4.3, 11, -5), HX + 4.3, -1.2, null, 0, 0, 5, 0.8);
    pedraBrilho(0.4 + 0.9 * es); pedraGlow(P_REJ, 1.6 + 1.4 * es, 0.4 + 0.5 * es, 0.85); estrelas(P_REJ, pr, t, 0.62);
    const volta = ease(t, 11.0, 11.35);
    pessoa('h2', HX + 2.25, 0.3, { e: volta > 0.5 ? 'surprised' : 'firme', blink: false, look: volta > 0.5 ? 0.8 : -0.9, ...SOLTO, lean: -3 * (1 - volta) }, L);
    pessoa('h3', HX + 2.85, 0.9, { e: volta > 0.5 ? 'surprised' : 'firme', blink: false, look: volta > 0.5 ? 0.8 : -0.9, ...SOLTO, lean: -3 * (1 - volta) }, L);
    pessoa('jesus', HX + 3.5, 0.3, { e: 'serenoSorri', blink: false, look: 0, ...SOLTO }, L);
  } else if (t < 15.25) {
    // ——— S9 · "e o mais doido?": a pedra já assentada no canto da obra; o menino, com a sua pedrinha azul nas mãos, olha espantado ———
    casaNivel(1, 0.12); pedraBrilho(0.6); pedraGlow(P_CANTO, 1.4, 0.35);
    const kx = P_CANTO.x - 0.75, kz = FZc + 0.75;
    camMove(t, 13.72, 15.25, [kx + 0.05, 0.95, kz + 2.8], [kx + 0.05, 0.95, kz + 2.6], [kx + 0.05, 0.78, kz], [kx + 0.05, 0.78, kz], 38);
    SLOT.A.visible = false;
    poe('menino', kx, kz); const pd = { ...ik(-1, 250, 610), ...ik(1, 350, 610) };
    pessoa('menino', kx, kz, { e: 'surprised', blink: false, look: 0.7, ...pd }, L);
    blocoNaMao('menino', 300, 560, 0.18);
  } else if (t < 19.95) {
    // ——— S10 · "quando você se encosta nessa pedra, você também vira pedra viva": o menino encosta a mão na pedra angular;
    //           em "vira" a pedrinha azul na mão dele se acende e uma luz quente acende no peito ———
    casaNivel(1, 0.12);
    const kx0 = P_CANTO.x - 1.25, kx1 = P_CANTO.x - 0.5, kz = FZc + 0.6;
    camAt([P_CANTO.x - 0.75, 0.95, kz + 4.4], [P_CANTO.x - 0.75, 0.62, kz], 38);
    const anda = clamp((t - 15.3) / 1.0), kx = lerp(kx0, kx1, anda);
    const enc = ease(t, 16.45, 16.9), vv = ease(t, 18.84, 19.5);
    pedraBrilho(0.6 + 0.3 * vv); pedraGlow(P_CANTO, 1.4 + 0.6 * vv, 0.35 + 0.2 * vv);
    poe('menino', kx, kz);
    const toque = maoAte('menino', 1, V3(P_CANTO.x - 0.16, 0.5, P_CANTO.z + 0.36));
    const pE = { armL: 0.25, bendL: -0.75 };
    pessoa('menino', kx, kz, { e: vv > 0.5 ? 'alegre' : 'calmo', blink: false, look: vv > 0.5 ? 0 : 0.7, ...pE, ...misturaPose({ armR: 0.3, bendR: -0.3 }, toque, enc), ...(t > 15.3 && t < 16.3 ? passo(t, 8) : {}) }, L);
    glowPeito('menino', 0.75 * vv, 1.7);
    const [u, v] = maoPos(pE, -1);
    blocoNaMao('menino', u, v - 36, 0.2 + 1.2 * vv);
    SLOT.A.visible = true;
    if (vv > 0) glow(SLOT.A.position.x, SLOT.A.position.y, SLOT.A.position.z - 0.3, 0.9 * vv, 0.6 * vv);
  } else if (t < 22.35) {
    // ——— S11 · "e junto com outras pessoas vai formando": a obra com 3 fileiras; o menino encaixa a pedra azul (junto), a mulher a dela (pessoas) e o velho a dele (formando) ———
    casaNivel(2, 0.14); pedraBrilho(0.6);
    camAt([HX + 0.2, 1.1, FZc + 6.6], [HX + 0.2, 0.85, FZc], 38);
    const Z = FZc + 0.45;
    colocar('menino', HX - 0.5, Z, -1, SLOT.A, 20.4, 20.9, t, L, { e: 'alegre', look: -0.6 });
    colocar('velho', HX + 0.05, Z, 1, SLOT.B, 21.0, 21.45, t, L, { e: 'alegre', look: 0.5 });
    colocar('m1', HX + 0.9, Z, 1, SLOT.C, 21.65, 22.1, t, L, { e: 'alegre', look: 0.5 });
  } else if (t < 26.85) {
    // ——— S12–S14 · "uma casa espiritual, tipo um lugar onde Deus habita, no meio do caos": a casa pronta, as pessoas em volta;
    //              em "habita" a luz desce e as janelas e a porta se acendem por dentro; em "caos" a câmera sobe e mostra a tempestade em volta do monte,
    //              com a casa iluminada no meio ———
    const lz = ease(t, 24.35, 25.15), caos = ease(t, 25.3, 26.2);
    L = ambiente(AMB.dia, AMB.tempestade, caos);
    const Lp = mixc(L, '#fff6e6', caos * 0.8);   // quem está na luz da casa continua claro
    casaNivel(3, 0.14 + 0.16 * lz, lz); pedraBrilho(0.6 + 0.2 * lz);
    if (t < 25.3) camMove(t, 22.35, 25.3, [HX + 3.4, 2.1, FZc + 9.6], [HX + 3.0, 2.0, FZc + 8.4], [HX + 0.15, 1.0, HZ + 1.0], [HX + 0.15, 1.05, HZ + 1.0], 44);
    else camMove(t, 25.3, 26.7, [HX + 3.0, 2.0, FZc + 8.4], [HX + 7.5, 7.0, FZc + 17], [HX + 0.15, 1.05, HZ + 1.0], [HX, 0.6, HZ], 44, 46);
    luzCeu(lz * 0.8, V3(HX - 0.5, 12, HZ - 6), HX, HZ + 0.5, null, 0, 0.15 * caos, 5, 0.7);
    if (caos > 0) { TEMP.visible = true; vento(t, caos); glow(HX, 1.2, HZ + 1.5, 6 * caos, 0.6 * caos); OLIV_M.forEach((o, i) => o.rotation.z = caos * (0.16 + 0.06 * Math.sin(t * 5 + i * 2))); }
    const acena = s => ({ armL: 0.3, bendL: -0.3, armR: 2.3 + Math.sin(t * 7 + s) * 0.25, bendR: -0.4 });
    pessoa('menino', HX + 0.3, FZc + 3.0, { e: 'alegre', blink: B(1), look: 0.3, ...acena(0) }, Lp);
    pessoa('menina', HX + 1.75, FZc + 3.3, { e: 'alegre', blink: B(2), look: 0.3, ...LOUVA }, Lp);
    pessoa('m1', HX + 1.25, FZc + 1.6, { e: 'alegre', blink: B(3), look: -0.4, armL: 1.75 + Math.sin(t * 7 + 1.5) * 0.2, bendL: -0.15, armR: 0.3, bendR: -0.3 }, Lp);
    pessoa('velho', HX + 1.8, FZc + 1.7, { e: 'alegre', blink: B(4), look: -0.5, armL: 0.3, bendL: -0.3, ...ik(1, 430, 640), cajado: true }, Lp);
    // (h3 saiu do plano: a porta fica livre)
  } else if (t < 29.25) {
    // ——— S15 · "aí ele joga a responsa com carinho": Pedro põe a mão no ombro do menino, sorrindo; o menino olha para ele ———
    L = ambiente(AMB.dia);
    camMove(t, 26.85, 29.25, [PX - 0.2, 1.25, 3.8], [PX - 0.2, 1.22, 3.6], [PX - 0.2, 1.0, 0], [PX - 0.2, 1.0, 0], 38);
    poe('menino', PX + 0.1, 0); poe('pedroV', PX - 0.38, 0.15);
    const om = doCartao('menino', 190, 540), m = ease(t, 28.05, 28.5);
    pessoa('menino', PX + 0.1, 0, { e: 'alegre', blink: false, look: -0.8, cima: 0.5 }, L);
    pessoa('pedroV', PX - 0.38, 0.15, { e: fala(t, 26.9, 29.2, 'falaFeliz', 'alegre'), blink: false, look: 0.6, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, maoAte('pedroV', 1, om), m) }, L);
  } else if (t < 33.05) {
    // ——— S16 · "isso não é só pra existir, é pra virar um sacerdócio santo": três crianças sentadas no tronco, à toa; em "virar" levantam;
    //           em "sacerdócio santo" erguem as mãos em louvor diante do altar, com a luz quente em cima ———
    L = ambiente(AMB.dia);
    if (t < 31.5) camAt([AX, 0.72, 4.1], [AX, 0.62, 0.3], 40); else camAt([AX + 0.45, 1.3, 6.6], [AX + 0.25, 0.8, 0], 42);
    const lev = ease(t, 30.95, 31.5), lou = ease(t, 31.55, 32.05), lz = ease(t, 31.5, 32.2);
    glow(ALTAR.x, 1.3 + 0.5 * lz, ALTAR.z - 0.3, 1.2 + 2.2 * lz, 0.6 * lz);
    const K = [['menino', -0.47, 'tired', QUEIXO], ['menina', 0.0, 'neutral', SOLTO], ['menino2', 0.47, 'tired', SOLTO]];
    // sentados ATRÁS do tronco (z −0,13, 0,12 atrás da face de trás; o tronco esconde as pernas); em "virar" levantam ali mesmo (atravessar o tronco não pode)
    K.forEach(([k, x, e0, P0], i) => pessoa(k, AX + x, -0.13, { e: lou > 0.3 ? 'serenoSorri' : lev > 0.1 ? 'alegre' : e0, blink: lev > 0 ? false : B(i + 2), look: lev > 0.1 ? 0.6 : Math.sin(t * 0.9 + i * 2) * 0.7, cima: 0.5 * lou,
      ajoelhado: 1 - lev, ...misturaPose(misturaPose(P0, SOLTO, lev), LOUVA, lou) }, L, -0.17 * (1 - lev)));   // sentados baixo atrás do tronco (a parte de baixo fica escondida por ele); a cabeça sobe ~16% do quadro
  } else if (t < 36.5) {
    // ——— S17 · "oferecendo sacrifícios que não são de fumaça e sangue": a fumaça sobe do altar; em "não são" o menino balança a cabeça com a palma de "não"; a fumaça vai sumindo ———
    L = ambiente(AMB.dia);
    camAt([AX + 0.6, 1.25, 4.6], [AX + 0.6, 1.15, -0.4], 40);
    fumaca(t, 1 - ease(t, 34.9, 36.0));
    const n = ease(t, 34.45, 34.75) * (1 - ease(t, 35.7, 36.1));
    pessoa('menino', AX + 0.15, 0.6, { e: t < 34.5 ? 'confuso' : t < 35.8 ? 'firme' : 'calmo', blink: false, look: 0.7, nega: nega(t, 34.5, 35.4), ...misturaPose(SOLTO, NAO, n), palmas: n > 0.5 }, L);
  } else if (t < 37.5) {
    // ——— S18 · "mas de vida": a menina entrega o pão, com as duas mãos, para a velhinha sentada, que o recebe sorrindo ———
    L = ambiente(AMB.dia);
    camAt([AX - 0.33, 1.0, 4.5], [AX - 0.33, 0.75, 0.3], 38);
    poe('menina', AX + 0.08, 0.55); poe('velha', AX - 0.62, 0.36);
    const T = V3(AX - 0.3, 0.55, 0.6), est = ease(t, 36.5, 36.85), rec = ease(t, 36.75, 37.1);
    const mE = maoAte('menina', -1, V3(T.x - 0.05, T.y, T.z)), mD = maoAte('menina', 1, V3(T.x + 0.05, T.y, T.z));
    pessoa('menina', AX + 0.08, 0.55, { e: 'alegre', blink: false, look: -0.7, ...misturaPose(MAOS, { ...mE, ...mD }, est), pao: 'inteiro' }, L);
    pessoa('velha', AX - 0.62, 0.36, { e: 'alegre', blink: false, look: 0.6, sentado: 1, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, maoAte('velha', 1, V3(T.x - 0.08, T.y - 0.02, 0.36), 150), rec) }, L);
  } else if (t < 38.62) {
    // ——— S19 · "de intenção": o menino de joelhos, mãos postas, olhos fechados; uma luz quente acende no peito ———
    L = ambiente(AMB.dia);
    camAt([AX - 1.2, 0.95, 4.2], [AX - 1.2, 0.75, 1.6], 36);
    glow(AX - 1.2, 1.6, 0.8, 2.2, 0.4);
    pessoa('menino2', AX - 1.2, 1.6, { e: 'serenoSorri', blink: false, look: 0, ajoelhado: 1, ...MAOS }, L);
    glowPeito('menino2', 0.8 * ease(t, 37.6, 38.3), 1.8);
  } else if (t < 39.78) {
    // ——— S20 · "de coração": a menina segura um coração de luz no peito e o oferece para a frente e para o alto ———
    L = ambiente(AMB.dia);
    camAt([AX + 3.0, 1.0, 2.6], [AX + 3.0, 0.82, 0], 36);
    const lev = ease(t, 39.0, 39.6);
    glow(AX + 3.0, 1.75, -0.8, 2.4, 0.35 + 0.25 * lev);
    pessoa('menina', AX + 3.0, 0, { e: 'alegre', blink: false, look: 0, cima: 0.4 * lev, ...misturaPose({ ...ik(-1, 240, 600), ...ik(1, 360, 600) }, { ...ik(-1, 235, 545), ...ik(1, 365, 545) }, lev), coracao: ease(t, 38.65, 38.95) }, L);
  } else if (t < 41.05) {
    // ——— S21 · "e ele cita a parada da": Pedro, sentado, lê o rolo em voz alta ———
    L = ambiente(AMB.dia);
    MESA.visible = true;
    camAt([PX - 0.1, 1.2, 3.0], [PX - 0.1, 0.98, 0], 32);
    pessoa('pedroV', PX - 0.1, -0.22, { e: fala(t, 39.8, 41.0, 'falaCalmo', 'calmo'), blink: false, look: 0.3, sentado: 1, armL: 0.3, bendL: -0.3, armR: 0.55, bendR: -1.75, pergaminho: 1 }, L);
  } else if (t < 42.88) {
    // ——— S22 · "pedra angular em Sião": close na pedra dourada no canto da casa; a câmera sobe e recua até mostrar o monte com a casa e a cidadezinha ———
    L = ambiente(AMB.dia);
    casaNivel(3, 0.16); pedraBrilho(0.75); pedraGlow(P_CANTO, 1.5, 0.4); estrelas(P_CANTO, 0.6 * (1 - ease(t, 41.8, 42.2)), t, 0.55);
    camMove(t, 41.55, 42.85, [P_CANTO.x + 0.25, 0.62, P_CANTO.z + 2.0], [HX + 12, 11, FZc + 30], [P_CANTO.x, 0.35, P_CANTO.z], [HX, -2.2, HZ - 1], 40, 46);
  } else if (t < 45.35) {
    // ——— S23 · "quem confia nela não vai passar vergonha": a menina encostada, tranquila, com a mão na pedra angular; em "vergonha" ergue o queixo e sorri ———
    L = ambiente(AMB.dia);
    casaNivel(3, 0.16); pedraBrilho(0.65); pedraGlow(P_CANTO, 1.3, 0.3);
    const gx = P_CANTO.x - 0.5, gz = FZc + 0.6;
    camAt([P_CANTO.x - 0.3, 0.95, gz + 2.9], [P_CANTO.x - 0.3, 0.7, gz], 38);
    poe('menina', gx, gz);
    const cq = ease(t, 44.6, 45.0);
    pessoa('menina', gx, gz, { e: t < 44.65 ? 'serenoSorri' : 'alegre', blink: false, look: 0, cima: 0.5 * cq, ...maoAte('menina', 1, V3(P_CANTO.x - 0.16, 0.5, P_CANTO.z + 0.36)), ...PEITO_E }, L);
  } else if (t < 48.5) {
    // ——— S24 · "só que quem não confia tropeça justamente nela": o homem orgulhoso passa de braços cruzados, olhando para o outro lado (câmera fixa);
    //           em "tropeça" o pé bate na pedra angular, ele cai para a frente e apoia as mãos e os joelhos no chão; em "justamente nela" olha para trás, para a pedra ———
    L = ambiente(AMB.dia);
    casaNivel(3, 0.16); pedraBrilho(0.6);
    const z = FZc + 0.75;   // NA FRENTE da pedra (a pedra fica atrás das pernas; ele nunca a atravessa)
    camAt([P_CANTO.x - 0.15, 1.0, z + 3.6], [P_CANTO.x - 0.15, 0.9, z], 38);
    // entra pela direita a ~1 m/s; o pé para na face da pedra em "tropeça" (46,72); cai para a frente e para a esquerda, de joelhos e mãos no chão
    const anda = clamp((t - 45.4) / (46.72 - 45.4)), tr = ease(t, 46.72, 47.1), aj = ease(t, 46.95, 47.4), mc = ease(t, 47.05, 47.45);
    const x = t < 46.72 ? lerp(P_CANTO.x + 1.5, P_CANTO.x + 0.42, anda) : lerp(P_CANTO.x + 0.42, P_CANTO.x - 0.35, sm((t - 46.72) / 0.6));   // o pé da frente para na face direita da pedra
    const lean = t < 46.72 ? 0 : -26 * tr * (1 - 0.7 * aj);
    const olhaTras = ease(t, 47.45, 47.75);
    const pose = t < 46.72 ? { cruza: true } : mc > 0 ? { maosChao: mc } : misturaPose({ cruza: false, ...SOLTO }, AMORT, tr);
    pessoa('orgulhoso', x, z, { e: t < 46.72 ? 'firme' : olhaTras > 0.5 ? 'confuso' : 'choque', blink: false, look: t < 46.72 ? 0.9 : olhaTras > 0 ? lerp(-0.6, 1, olhaTras) : -0.6, cima: t < 46.72 ? 0.4 : 0,
      lean, ajoelhado: aj, ...pose, ...(t > 45.42 && t < 46.72 ? passo(t, 8) : {}) }, L);
  } else if (t < 50.45) {
    // ——— S25 · "porque rejeitou a mensagem": Pedro estende o rolo; o orgulhoso vira o rosto, balança a cabeça, palma de "não" e cruza os braços ———
    L = ambiente(AMB.dia);
    camAt([PX, 1.4, 5.0], [PX, 1.05, 0], 38);
    const est = ease(t, 48.55, 48.9), n = ease(t, 48.8, 49.05), cr = ease(t, 49.3, 49.6);
    pessoa('pedroV', PX - 0.45, 0, { e: 'calmo', blink: false, look: 0.7, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.55, bendR: -1.75 }, ik(1, 480, 520), est), pergaminho: 1 }, L);
    pessoa('orgulhoso', PX + 0.48, 0.05, { e: 'firme', blink: false, look: 0.9, nega: nega(t, 48.85, 49.5), ...(cr > 0.5 ? { cruza: true } : misturaPose(SOLTO, NAO, n)) }, L);
  } else if (t < 52.88) {
    // ——— S26 · "daí Pedro vira a chave e lembra:": Pedro olhava para o lado; em "vira a chave" volta-se para nós com um sorriso grande; em "lembra" ergue o dedo ———
    L = ambiente(AMB.dia);
    camMove(t, 50.45, 52.88, [PX - 0.25, 1.5, 2.7], [PX - 0.25, 1.5, 2.45], [PX - 0.25, 1.35, 0], [PX - 0.25, 1.35, 0], 38);
    const vira = ease(t, 51.2, 51.55), dd = ease(t, 52.1, 52.45);
    pessoa('pedroV', PX - 0.25, 0, { e: t < 51.45 ? 'calmo' : 'alegre', blink: false, look: lerp(0.8, 0, vira), lean: 2 * (1 - vira), armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, DEDO, dd), dedo: dd > 0.6 }, L);
  } else if (t < 54.88) {
    // ——— S27 · "vocês são geração escolhida": um povo de todas as idades (10 pessoas); em "escolhida" a luz desce sobre eles e todos olham para o alto, sorrindo ———
    const lz = ease(t, 53.9, 54.6);
    L = ambiente(AMB.dia, AMB.gloria, lz * 0.6);
    camMove(t, 52.88, 54.88, [CX, 1.45, 8.9], [CX, 1.45, 8.4], [CX, 1.15, -0.4], [CX, 1.25, -0.4], 42);
    luzCeu(lz * 0.75, V3(CX, 12, -9), CX, -2.6, null, 0, 0.3, 5, 0.7);
    ROCHA_C.visible = ROCHA_T.visible = false;
    povo(t, L, lz, null);
  } else if (t < 56.28) {
    // ——— S28 · "sacerdócio real": Jesus põe uma coroinha dourada na cabeça do menino, que sorri para ele ———
    L = ambiente(AMB.gloria);
    const jx = CX + 2.6, kx = CX + 3.15;
    camAt([CX + 2.78, 1.2, 3.7], [CX + 2.78, 1.0, 0], 38);
    luzCeu(0.5, V3(CX + 2.8, 12, -9), CX + 2.8, -2.5, null, 0, 0, 5, 0.6);
    poe('menino', kx, 0); poe('jesus', jx, 0.12);
    const cab = doCartao('menino', 300, 168).add(V3(0, 0, 0.0)), ini = doCartao('jesus', 400, 640).add(V3(0, 0, 0.12));
    const k = ease(t, 54.95, 55.65), solta = ease(t, 55.8, 56.2);
    const ini2 = V3(kx - 0.15, cab.y + 0.24, cab.z + 0.15), alto2 = cab.clone().add(V3(0, 0.22, 0.05));   // já erguida, à esquerda e acima da cabeça do menino (fora dos dois rostos)
    const P = k < 0.5 ? ini2.clone().lerp(alto2, sm(k / 0.5)) : alto2.clone().lerp(cab, sm((k - 0.5) / 0.5));
    COROA.visible = true; COROA.position.copy(P); COROA.rotation.set(0.12, 0, 0);
    const mao = maoAte('jesus', 1, V3(P.x, P.y + 0.05, P.z + 0.1));
    pessoa('menino', kx, 0, { e: 'alegre', blink: false, look: -0.6, cima: 0.4 }, L);
    pessoa('jesus', jx, 0.12, { e: 'alegre', blink: false, look: 0.6, armL: 0.3, bendL: -0.3, ...misturaPose(mao, { armR: 0.3, bendR: -0.3 }, solta) }, L);
  } else if (t < 59.72) {
    // ——— S29 · "nação santa, povo que pertence a Deus": o povo (agora com o menino de coroa) ergue os braços; em "povo que pertence" todos se dão as mãos
    //           e, em "Deus", olham para a luz que fica mais forte ———
    const lz = 0.75 + 0.25 * ease(t, 58.8, 59.5);
    L = ambiente(AMB.gloria);
    camMove(t, 56.28, 59.72, [CX + 0.6, 1.1, 9.6], [CX + 0.4, 1.15, 9.0], [CX, 1.45, -0.4], [CX, 1.5, -0.4], 44);
    luzCeu(lz, V3(CX, 12, -9), CX, -2.6, null, 0, 0.3, 5, 0.7);
    ROCHA_C.visible = ROCHA_T.visible = false;
    povo(t, L, 1, { sobe: ease(t, 56.35, 56.8) * (1 - ease(t, 57.65, 58.0)), maos: ease(t, 57.8, 58.25), olha: ease(t, 58.6, 59.0) });
  } else if (t < 63.72) {
    // ——— S30 · "chamados pra sair do escuro e cair numa luz absurda": no vale escuro, quatro pessoas andam (câmera fixa) da rocha escura para a direita,
    //           para uma luz quente que chama; em "luz absurda" tudo clareia numa rampa suave de ~1,3 s ———
    const lz = ease(t, 61.6, 62.9);
    L = ambiente(AMB.noite, AMB.gloria, lz);
    camAt([VX + 0.1, 1.3, 7.0], [VX + 0.1, 1.05, 0], 42);
    glow(VX + 2.4, 1.6, -6, 5 + 9 * lz, 0.5 + 0.4 * lz);
    const k = clamp((t - 59.75) / 3.8), anda = t > 59.75 && t < 63.55;
    const G = [['h1', -2.2, 0.0, -0.6], ['velho', -1.9, 0.25, -0.1], ['m1', -1.5, 0.8, -0.45], ['menina', -1.2, 1.2, 0.4]];
    G.forEach(([n, x0, x1, z], i) => pessoa(n, VX + lerp(x0, x1, k), z, { e: lz > 0.5 ? 'alegre' : 'calmo', blink: false, look: 0.8, cima: 0.3 * lz, ...(n === 'velho' ? { armL: 0.3, bendL: -0.3, ...ik(1, 430, 640), cajado: true } : SOLTO), ...(anda ? passo(t, 7, i * 1.3) : {}) }, L));
  } else if (t < 66.38) {
    // ——— S31 · "e fecha num negócio que aperta o peito": Pedro, close, leva a mão ao peito; uma luz quente acende ali ———
    L = ambiente(AMB.tarde);
    camMove(t, 63.72, 66.38, [PX - 0.25, 1.5, 3.0], [PX - 0.25, 1.5, 2.75], [PX - 0.25, 1.3, 0], [PX - 0.25, 1.3, 0], 38);
    const m = ease(t, 64.85, 65.3);
    pessoa('pedroV', PX - 0.25, 0, { e: t < 65.1 ? 'calmo' : 'serenoSorri', blink: false, look: 0, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, PEITO, m) }, L);
    glowPeito('pedroV', 0.7 * ease(t, 65.1, 66.0), 1.9);
  } else if (t < 69.1) {
    // ——— S32 · "antes você nem se sentia parte de nada": a menina sozinha, sentada na pedra, triste; lá atrás, um grupinho conversa e ri ———
    L = ambiente(AMB.tarde);
    camMove(t, 66.38, 69.1, [CX - 0.75, 1.15, 4.6], [CX - 0.75, 1.1, 4.3], [CX - 0.35, 0.8, -2], [CX - 0.35, 0.8, -2], 42);
    pessoa('menina2', CX - 0.95, 0.55, { e: 'sad', blink: B(7), look: 0.8, sentado: 1, ...ik(-1, 250, 640), ...ik(1, 350, 640) }, L);
    const G = [['h1', 0.15, -5.2], ['m1', 0.75, -5.6], ['menino2', 0.45, -4.6], ['h3', 1.3, -5.0]];
    G.forEach(([n, x, z], i) => pessoa(n, CX + x, z, { e: 'alegre', blink: B(i + 9), look: i % 2 ? -0.6 : 0.6, ...(i % 2 ? misturaPose(SOLTO, LOUVA, 0.45 + 0.1 * Math.sin(t * 3 + i)) : SOLTO) }, L));
  } else if (t < 70.92) {
    // ——— S33 · "mas agora é povo": a outra menina chega e estende a mão; ela pega, levanta e entra no abraço do grupo ———
    L = ambiente(AMB.tarde);
    camAt([CX - 0.6, 1.1, 4.9], [CX - 0.6, 0.8, 0], 40);
    const ax = CX - 0.95, bx = lerp(CX - 0.06, CX - 0.42, clamp((t - 69.1) / 0.45));
    const pega = ease(t, 69.3, 69.55), lev = ease(t, 69.55, 70.1), ab = ease(t, 69.9, 70.3);
    poe('menina2', ax, 0.55); poe('menina', bx, 0.6);
    const ys = lerp(0.47, 0.58, lev), T = V3((ax + bx) / 2, ys, 0.59);
    pessoa('menina2', ax, 0.55, { e: t < 70.0 ? 'calmo' : 'alegre', blink: false, look: 0.7, sentado: 1 - lev, armL: 0.3, bendL: -0.3, ...misturaPose({ ...ik(1, 350, 640) }, maoAte('menina2', 1, T, 150 * (1 - lev)), pega) }, L);
    pessoa('menina', bx, 0.6, { e: 'alegre', blink: false, look: -0.7, armR: 0.3, bendR: -0.3, ...maoAte('menina', -1, T), ...(t < 69.5 ? passo(t, 11) : {}) }, L);
    pessoa('m1', CX - 0.7, -0.78, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, ABRE, ab) }, L);
    pessoa('menino2', CX - 0.12, -0.35, { e: 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, LOUVA, ab) }, L);
  } else {
    // ——— S34–S35 · "antes parecia que não tinha misericórdia pra você, mas agora tem": o menino sozinho, triste, debaixo de uma nuvenzinha de chuva;
    //              Jesus vem chegando; em "mas agora" põe a mão no ombro dele, a nuvem sai do quadro, a luz esquenta e o menino olha para cima, sorrindo ———
    const sol = ease(t, 73.9, 75.0);
    L = ambiente(AMB.nublado, AMB.tarde, sol);
    camMove(t, 70.92, DUR, [NX - 0.2, 1.2, 4.5], [NX - 0.2, 1.2, 4.2], [NX - 0.2, 0.95, 0], [NX - 0.2, 0.95, 0], 40);
    const nv = ease(t, 73.85, 74.9), NB = V3(NX - 0.45 - 2.4 * nv, 1.6 + 1.6 * nv, -0.5);
    NUVEM.visible = true; NUVEM.position.copy(NB); NUVEM.scale.setScalar(0.8); chuva(t, NB, 73.9);
    glow(NX - 0.2, 1.8, -1.2, 3.5 * sol + 0.1, 0.5 * sol);
    const jx = lerp(NX + 1.6, NX + 0.05, clamp((t - 72.6) / 1.2)), andaJ = t > 72.6 && t < 73.8;
    poe('menino2', NX - 0.45, 0); poe('jesus', jx, 0.12);
    const om = doCartao('menino2', 410, 540), m = ease(t, 73.85, 74.3), olha = ease(t, 74.0, 74.4);
    pessoa('menino2', NX - 0.45, 0, { e: olha > 0.5 ? 'alegre' : 'sad', blink: false, look: lerp(-0.2, 0.7, olha), cima: 0.45 * olha, ...SOLTO, lean: -2 * (1 - olha) }, L);
    pessoa('jesus', jx, 0.12, { e: 'alegre', blink: false, look: -0.7, armR: 0.3, bendR: -0.3, ...misturaPose({ armL: 0.3, bendL: -0.3 }, maoAte('jesus', -1, om), m), ...(andaJ ? passo(t, 6) : {}) }, mixc(L, '#fff6e6', 0.3));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

// o bloco azul na mão do menino (S9/S10): centro em (u, v) do cartão, um pouco à frente
function blocoNaMao(k, u, v, brilho) { const P = doCartao(k, u, v); SLOT.A.visible = true; SLOT.A.position.set(P.x, P.y, P.z + 0.22); MAT_A.emissiveIntensity = brilho; }
// colocar o bloco no lugar: a pessoa segura o bloco no peito e o leva até o encaixe (lado = braço que vai na frente); bloco e mãos andam juntos
function colocar(k, x, z, lado, bloco, a, b, t, L, o) {
  poe(k, x, z);
  const u = bloco.userData, peito = doCartao(k, 300, 600); peito.z += 0.3;
  const f = ease(t, a, b), P = peito.clone().lerp(V3(u.x, u.y, u.z), f);
  bloco.visible = true; bloco.position.copy(P);
  if (t > b) { const fl = ease(t, b, b + 0.12) * (1 - ease(t, b + 0.2, b + 0.8)); bloco.material.emissiveIntensity = Math.max(bloco.material.emissiveIntensity, 0.14 + 0.5 * fl); }
  const solta = ease(t, b + 0.05, b + 0.45);
  const hd = BW / 2 + 0.02, fz = 0.23;
  const mE = maoAte(k, -1, V3(P.x - hd, P.y - 0.04, P.z + fz)), mD = maoAte(k, 1, V3(P.x + hd, P.y - 0.04, P.z + fz));
  pessoa(k, x, z, { e: o.e, blink: false, look: o.look, ...misturaPose({ ...mE, ...mD }, SOLTO, solta), ...(k === 'velho' ? {} : {}) }, L);
}
// o povo (S27/S29): 6 adultos atrás, 4–5 crianças na frente; o = { sobe, maos, olha } (null = só a luz chegando)
function povo(t, L, lz, o) {
  const tras = [['h1', -1.5], ['m1', -0.9], ['velho', -0.3], ['m2', 0.3], ['h3', 0.9], ['velha', 1.5]];
  const frente = o ? [['menina', -1.05], ['menino', -0.35], ['menino2', 0.35], ['menina2', 1.05]] : [['menina', -1.05], ['menino', -0.35], ['menino2', 0.35], ['menina2', 1.05]];
  const fila = (lista, z) => {
    lista.forEach(([k, x]) => poe(k, CX + x, z));
    lista.forEach(([k, x], i) => {
      let pose = SOLTO;
      if (o) {
        const viz = (j, side) => { const [k2, x2] = lista[j]; const a = doCartao(k, side > 0 ? 386 : 214, 455), b2 = doCartao(k2, side > 0 ? 214 : 386, 455); return V3((a.x + b2.x) / 2, Math.min(a.y, b2.y) - 0.32, z + 0.02); };
        const dE = i > 0 ? maoAte(k, -1, viz(i - 1, -1)) : { armL: 0.3, bendL: -0.3 }, dD = i < lista.length - 1 ? maoAte(k, 1, viz(i + 1, 1)) : { armR: 0.3, bendR: -0.3 };
        pose = misturaPose(misturaPose(SOLTO, LOUVA, o.sobe), { ...dE, ...dD }, o.maos);
      }
      const ol = o ? o.olha : lz;
      pessoa(k, CX + x, z, { e: (o || lz > 0.3) ? 'alegre' : 'calmo', blink: false, look: x < 0 ? 0.25 : -0.25, cima: 0.55 * ol, ...pose }, L);
    });
  };
  fila(tras, -0.9); fila(frente, 0.25);
  if (o) { const P = doCartao('menino', 300, 168); COROA.visible = true; COROA.position.copy(P); COROA.rotation.set(0.12, 0, 0); }
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { render(t); return auditoria(); };
render(0);
window.READY = true;
