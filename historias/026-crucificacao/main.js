// 023 · Crucificação e ressurreição — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz; o anjo = silhueta de luz sem rosto.
// Para todas as idades: NADA de sangue, pregos, chicote ou ferimento. A cruz só aparece de LONGE, como silhueta escura no monte contra o céu
// que escurece devagar; a morte é sugerida pela escuridão e pelo silêncio. Ressurreição: pedra já rolada, túmulo vazio com luz quente, Jesus sereno e sorrindo.
// Sem pisca-pisca: céu e luz mudam de forma contínua. Linha do tempo = narração (023_crucificacao-ressurreicao.mp3).
// Lugares: Getsêmani à noite (x = 0), pátio de Pilatos (x = -200), Gólgota (x = 200, cruzes em GZ = -50) e a cidade (x = 240), jardim do túmulo (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 57.6;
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
// o sol nascendo (só no último plano, depois do anjo)
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshBasicMaterial({ color: '#ffe6a0', fog: false, transparent: true, opacity: 1 })), 0, 0, 0, 0);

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

// ——— GETSÊMANI (x = 0): jardim de oliveiras à noite, pedra grande com lamparina, muralha da cidade ao longe ———
let LAMP_G;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#9a9a6a', 40) })), 0, 0.0, -20, 0);
  for (const [x, z, s] of [[-2.6, -3.2, 1.3], [2.9, -3.6, 1.2], [-5.5, -1.6, 1.1], [5.6, -1.4, 1.2], [-8, -5, 1.3], [8.4, -5.4, 1.1], [0.2, -6.5, 1.4], [-4.4, 2.6, 1.0], [-11, -2, 1.2]]) oliveira(x, z, s);
  rocha(1.35, -0.7, 0.62, 1, 0.75);
  rocha(-1.9, -2.0, 0.5, 2, 0.6); rocha(-0.9, -2.5, 0.45, 3, 0.6);
  add(scene, new THREE.Mesh(esfera(0.1, 10, 8), toon('#c8683a')), 1.35, 0.68, -0.55, 0.015).scale.set(1.5, 0.6, 1);
  LAMP_G = new THREE.PointLight('#ffb860', 0, 8, 1.2); LAMP_G.position.set(1.3, 1.2, 0.2); scene.add(LAMP_G);
  for (const [x, z, s] of [[-3.4, 1.0, 0.7], [3.4, 0.8, 0.7], [-6, 0.4, 0.8]]) arbusto(x, z, s);
  // muralha de Jerusalém ao longe
  add(scene, new THREE.Mesh(box(80, 5, 2), toon('#b8a080')), 0, 2.5, -48, 0.06);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(3, 7, 3), toon('#c0a888')), -30 + i * 10, 3.5, -47.5, 0.06);
}

// ——— PÁTIO DE PILATOS (x = -200): piso de pedra, colunas, plataforma com o assento do governador ———
const PX = -200;
{
  const piso = textura('#d8ccb4', g => { g.strokeStyle = 'rgba(120,100,80,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 30);
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: piso })), PX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(40, 6, 0.6), toon('#efe4cc')), PX, 3, -4.5, 0.05);
  for (let i = 0; i < 11; i++) { const x = PX - 10 + i * 2; add(scene, new THREE.Mesh(cil(0.28, 0.32, 5, 14), toon('#f6efe0')), x, 2.5, -3.6, 0.03); add(scene, new THREE.Mesh(box(0.8, 0.25, 0.8), toon('#e2d6bc')), x, 5.1, -3.6, 0.02); }
  add(scene, new THREE.Mesh(box(22, 0.4, 1.2), toon('#e2d6bc')), PX, 5.4, -3.6, 0.03);
  // a plataforma do julgamento (à direita) com degraus e o assento
  add(scene, new THREE.Mesh(box(3.0, 0.9, 2.0), toon('#d0c0a0')), PX + 1.4, 0.45, -2.2, 0.04);
  add(scene, new THREE.Mesh(box(3.0, 0.3, 0.5), toon('#c4b494')), PX + 1.4, 0.15, -1.0, 0.03);
  add(scene, new THREE.Mesh(box(0.9, 1.2, 0.2), toon('#8a3a6a')), PX + 1.4, 1.5, -2.95, 0.03);
  add(scene, new THREE.Mesh(box(0.9, 0.4, 0.7), toon('#a8743a')), PX + 1.4, 1.1, -2.6, 0.03);
  for (const x of [-6, 6]) palmeira(PX + x, -5.5, 4.6);
}

// ——— GÓLGOTA (x = 200): o monte com três cruzes (só silhuetas escuras, sempre de longe) ———
const GX = 200, GZ = -50;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#a89a70', 40) })), GX, 0, -20, 0);
  const monte = add(scene, new THREE.Mesh(esfera(30, 40, 20), toon('#8a7a5c')), GX, 0, GZ, 0.0); monte.scale.set(1.6, 0.4, 0.9);
  const sil = new THREE.MeshBasicMaterial({ color: '#221a26', fog: false });
  for (const [dx, h] of [[-6.5, 4.4], [0, 5.2], [6.5, 4.4]]) {
    const y0 = 12 * Math.sqrt(1 - (dx / 48) ** 2) - 0.3, x = GX + dx, z = GZ;
    add(scene, new THREE.Mesh(box(0.34, h, 0.34), sil), x, y0 + h / 2, z, 0);
    add(scene, new THREE.Mesh(box(h * 0.6, 0.3, 0.3), sil), x, y0 + h * 0.76, z, 0);
    // silhueta simples, sem detalhe nenhum: cabeça e túnica
    add(scene, new THREE.Mesh(esfera(0.24, 14, 10), sil), x, y0 + h * 0.76 + 0.32, z + 0.18, 0);
    add(scene, new THREE.Mesh(cil(0.26, 0.2, 1.5, 10), sil), x, y0 + h * 0.76 - 0.6, z + 0.18, 0);
  }
  for (let i = 0; i < 9; i++) rocha(GX - 12 + i * 3 + rnd(i) * 1.5, -6 - rnd(i * 3) * 6, 0.5 + rnd(i * 5) * 0.5, i, 0.6);
  for (let i = 0; i < 6; i++) arbusto(GX - 9 + i * 3.6, -2 - rnd(i) * 3, 0.7);
}
// a cidade (x = 240): muralha e casas com janelinhas acesas, atrás de quem está de luto
const CDX = 240;
{
  add(scene, new THREE.Mesh(box(90, 0.06, 140), toon('#ffffff', { map: chaoTx('#a89a70', 30) })), CDX + 10, 0.002, -20, 0);
  add(scene, new THREE.Mesh(box(60, 5, 2), toon('#b8a080')), CDX, 2.5, -40, 0.06);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(box(3, 7.5, 3), toon('#c0a888')), CDX - 25 + i * 10, 3.75, -39.5, 0.06);
  for (let i = 0; i < 14; i++) { const x = CDX - 22 + i * 3.4, h = 3 + rnd(i * 5) * 3; casa(x, -44 - rnd(i) * 3, 3, h + 3, 3, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  for (let i = 0; i < 16; i++) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), CDX - 24 + i * 3.1 + rnd(i) * 1.2, 5.6 + rnd(i * 3) * 2.2, -42.4, 0);
  oliveira(CDX - 3.5, -3, 1.2); oliveira(CDX + 3.8, -3.4, 1.1);
  for (const [x, z] of [[-2.4, -1.4], [2.6, -1.8]]) rocha(CDX + x, z, 0.5, Math.round(x * 3), 0.6);
}

// ——— O TÚMULO (x = 400): paredão de pedra, boca da gruta com banco e lençol dobrado lá dentro, pedra redonda que rola ———
const CX = 400, CZ = -2.2, BW = 2.2, BH = 2.4, PR = 1.5;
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
  // o banco de pedra lá dentro, com o lençol dobrado (o túmulo vazio)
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
  for (const [x, z] of [[-3.6, 0.4], [4.8, 0.8], [-5.5, 1.4], [6.2, 1.6]]) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), toon('#6a9a44')), CX + x, 0.3, CZ + z, 0.03).scale.y = 0.7;
  // flores do jardim
  for (let i = 0; i < 16; i++) { const x = CX - 9 + rnd(i * 3) * 4, z = 1 + rnd(i * 7) * 2.5; add(scene, new THREE.Mesh(cil(0.012, 0.012, 0.3, 4), toon('#4a7a3a')), x, 0.15, z, 0); add(scene, new THREE.Mesh(esfera(0.07, 8, 6), toon(['#f2f0f6', '#e8d040', '#d88aa8'][i % 3])), x, 0.32, z, 0.01); }
  oliveira(CX - 9.6, -2.6, 1.2); oliveira(CX - 5.6, 3.6, 1.0); oliveira(CX - 16, -2.4, 1.2); oliveira(CX - 12, -4.6, 1.1);
  for (const [x, z, s] of [[-14.5, -1.2, 0.8], [-10.6, 0.8, 0.7], [-18.5, -0.6, 0.8]]) arbusto(CX + x, z, s);
  for (let i = 0; i < 8; i++) { const x = -40 + i * 12, r = 10 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8a478', '#ac986c'][i % 2])), CX + x, -r * 0.55, -36 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}
const PEDRA_FECHA = CX, PEDRA_ABRE = CX + BW / 2 + PR + 0.05;
function pedra(x) { PEDRA.position.set(x, PR, CZ + 0.3); PEDRA.rotation.set(0, 0, -(x - PEDRA_ABRE) / PR); }
// o selo: uma corda esticada de um lado ao outro da pedra, com um lacre vermelho no meio
const SELO = new THREE.Group(); scene.add(SELO);
{
  const corda = add(SELO, new THREE.Mesh(cil(0.035, 0.035, 3.6, 8), toon('#c8a060')), 0, 0, 0, 0.012); corda.rotation.z = Math.PI / 2;
  const lacre = add(SELO, new THREE.Mesh(cil(0.2, 0.2, 0.06, 20), toon('#c8202a')), 0, 0, 0.04, 0.015); lacre.rotation.x = Math.PI / 2;
  SELO.position.set(CX, 1.55, CZ + 0.6);
}
const GLOWS = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// facho de luz suave que desce das nuvens (Deus só como luz)
const FACHO = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,226,160,1)'); gr.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const h = g.getImageData(0, 0, 64, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) { const k = 1 - Math.abs(x - 31.5) / 32; h.data[(y * 64 + x) * 4 + 3] *= k * k; } g.putImageData(h, 0, 0);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; })();
const LUZ_TUMULO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(BW + 0.4, BH + 0.4), new THREE.MeshBasicMaterial({ color: '#ffe6a8', transparent: true, opacity: 0, fog: false })), CX, BH / 2, CZ - 3.95, 0);

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  jesusR: { pele: '#e2b98f', manto: '#fdfaf2', barra: '#e8c060', faixa: '#e8c060', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },   // ressuscitado: túnica branca e dourada
  judas: { pele: '#d0a07a', manto: '#c08a3a', faixa: '#6a4a22', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  guarda1: { pele: '#d9a87e', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  guarda2: { pele: '#c99a72', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  pilatos: { pele: '#e8c09a', manto: '#f4eee0', barra: '#7a3a8a', capa: '#7a3a8a', cabelo: '#8a8680', estilo: 'curto' },
  sacerdote: { pele: '#d9a87e', manto: '#3a5aa0', barra: '#e8c060', faixa: '#e8c060', turbante: '#f2ecdc', turbante2: '#e8c060', turbanteAlto: true, cabelo: '#8a8680', estilo: 'curto', barba: '#b8b4ac' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a4a4a', faixa: '#3a2a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#6a5a4a' },
  maria: { pele: '#d9a87e', manto: '#3a6ab0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#2a4a8a', cilios: true },
  madalena: { pele: '#e2b48c', manto: '#b04a6a', barra: '#f2e6c8', faixa: '#7a2a42', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#f2e6c8', cilios: true },
  mulher2: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  mulher3: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  jose: { pele: '#d9a87e', manto: '#5a5060', faixa: '#3a3240', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#4a4252' },
  nico: { pele: '#c99a72', manto: '#4a6a7a', faixa: '#2a3a4a', cabelo: '#8a8680', estilo: 'curto', barba: '#c8c4bc' },
  anjo: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const HD = { jesus: 2, jesusR: 2, judas: 2.5, madalena: 2, maria: 1.7, anjo: 1 };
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
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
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
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v, dy); };
// lança erguida reta (mão direita perto do corpo)
const LANCA = { armR: 0.35, bendR: -1.2, lanca: 0.05 };

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  noite: { top: '#101a40', hor: '#3a4878', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#ffd8a8', ki: 1.3, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  tarde: { top: '#5a64b8', hor: '#f6a878', hs: '#ffd8b4', hg: '#6a4a48', hi: 2.1, kc: '#ffb070', ki: 1.8, luz: '#ffe8d4', fog: '#e8b898', nuv: '#ffe0d0' },
  sombrio: { top: '#34304c', hor: '#a8706a', hs: '#dccccc', hg: '#5a4a4a', hi: 1.9, kc: '#e8b090', ki: 1.2, luz: '#efe2dc', fog: '#7a6070', nuv: '#8a7a88' },
  trevas: { top: '#12121e', hor: '#3a3242', hs: '#b0a8c0', hg: '#3a3038', hi: 1.6, kc: '#c8b8c8', ki: 0.9, luz: '#ddd4dc', fog: '#2a2838', nuv: '#3a3848' },
  crepusc: { top: '#2a2c60', hor: '#d88a6a', hs: '#ecd6d4', hg: '#5a4a50', hi: 2.0, kc: '#ffb888', ki: 1.4, luz: '#f4e4de', fog: '#8a6a78', nuv: '#c89a9a' },
  aurora: { top: '#5a6ac0', hor: '#ffc89a', hs: '#fff0e4', hg: '#8a7068', hi: 2.3, kc: '#ffd0a0', ki: 1.9, luz: '#fff4ea', fog: '#f0c8b0', nuv: '#fff0e8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0; LAMP_G.intensity = 0; LAMP_T.intensity = 0; LUZ_TUMULO.material.opacity = 0; FACHO.material.opacity = 0;
  LUA.visible = false; SOL.visible = false; SELO.visible = false; FUNDO.material.color.set('#1e140e');
  pedra(PEDRA_FECHA);
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.64) {
    // ——— 1 · "senta que lá vem história… Jesus tava na dele": o jardim das oliveiras à noite; a câmera chega em Jesus, ajoelhado orando junto à pedra ———
    L = ambiente(AMB.noite); LUA.visible = true; LAMP_G.intensity = 1.6; glow(1.35, 0.85, -0.5, 0.9, 0.35);
    camMove(t, 0, 2.0, [-0.6, 2.2, 7.6], [0.15, 1.3, 3.9], [-0.6, 1.1, -1.0], [0.15, 0.95, -0.5], 44);
    pessoa('jesus', 0.25, -0.35, { e: 'sereno', blink: false, look: 0.3, cima: 0.6, ajoelhado: true, ...ORA }, L);
    pessoa('pedro', -2.05, -2.3, { e: 'sleep', blink: true, look: 0, sentado: true, ...MAOS, aceno: 10 }, L);
    pessoa('joao', -1.35, -2.8, { e: 'sleep', blink: true, look: 0, sentado: true, ...MAOS, aceno: 12 }, L);
  } else if (t < 7.24) {
    // ——— 2 · "do nada Judas chega com beijo e entrega tudo": Judas vem, cumprimenta Jesus com um beijo no rosto, depois aponta para ele; os guardas com tocha atrás ———
    L = ambiente(AMB.noite); LUA.visible = true; LAMP_G.intensity = 1.2;
    camAt([0.05, 1.55, 6.3], [0.05, 1.2, -0.6], 42);
    const xj = 0.5;
    const chega = ease(t, 3.7, 5.1), xd = lerp(-1.2, xj - 0.62, chega), anda = t < 5.1;
    const beijo = t >= 5.3 && t < 6.05, recua = ease(t, 6.05, 6.45), xd2 = beijo || t < 5.3 ? xd : lerp(xj - 0.62, xj - 0.95, recua);
    cards.jesus.m.position.set(xj, 0, 0); cards.judas.m.position.set(xd2, 0, 0.12); cam.updateMatrixWorld();
    pessoa('jesus', xj, 0, { e: 'sad', blink: false, look: -0.8, ...SOLTO }, L);
    const pj = beijo ? { e: 'sereno', look: 0.8, lean: 6 * ease(t, 5.3, 5.5), ...maoAte('judas', 1, doCartao('jesus', 222, 452)), armL: 0.3, bendL: -0.3 }
      : t >= 6.05 ? { e: 'disfarca', look: -1, armL: 0.3, bendL: -0.3, armR: 1.6, bendR: -0.05 }
      : { e: 'happy', look: 0.8, ...SOLTO, ...(anda ? passo(t, 7) : {}) };
    pessoa('judas', xd2, 0.12, { blink: false, ...pj }, L);
    cards.judas.m.renderOrder = 2;
    const vem = ease(t, 6.3, 7.2);
    for (const [k, x0, x1, z0, z1, s] of [['guarda1', -1.3, -1.2, -2.6, -1.6, 7], ['guarda2', 1.35, 1.35, -3.0, -1.9, 8]]) {
      const x = lerp(x0, x1, vem), z = lerp(z0, z1, vem);
      pessoa(k, x, z, { e: 'focus', blink: B(s), look: x < 0 ? 0.8 : -0.8, ...(k === 'guarda1' ? { tochaL: true, armL: 0.6, bendL: -1.6, ...LANCA } : LANCA), ...(vem > 0 && vem < 1 ? passo(t, 6, s) : {}) }, L);
    }
  } else if (t < 10.16) {
    // ——— 3 · "tipo assim, por umas moedas, juro": Judas sozinho, com a bolsinha e as moedas na mão, disfarçando ———
    L = ambiente(AMB.noite); LUA.visible = true;
    const mostra = t >= 8.2;
    cards.judas.m.position.set(-7.2, 0, 1.0); cam.updateMatrixWorld();
    if (!mostra) camAt([-7.2, 1.5, 4.7], [-7.2, 1.38, 1.0], 40);
    else { const m = doCartao('judas', 330, 470); camMove(t, 8.2, 10.16, [m.x, m.y + 0.05, m.z + 2.75], [m.x, m.y + 0.05, m.z + 2.55], [m.x, m.y, m.z], [m.x, m.y, m.z], 40); }
    pessoa('judas', -7.2, 1.0, { e: mostra ? 'disfarca' : 'focus', blink: false, look: mostra ? 0.6 : 0, bolsa: 'e', armL: 0.35, bendL: -1.3, ...(mostra ? { ...ik(1, 400, 600), moedas: 'd', moedasK: 2.2 } : SOLTO) }, L);
    LAMP_G.intensity = 0;
  } else if (t < 11.3) {
    // ——— 4a · "aí levam Jesus preso": no jardim, os dois guardas seguram Jesus pelo braço (sem violência) e o levam andando ———
    L = ambiente(AMB.noite); LUA.visible = true;
    const xj = lerp(-0.2, 0.75, ease(t, 10.3, 11.3)), anda = t >= 10.3;
    camAt([0.3, 1.5, 6.2], [0.3, 1.2, -0.5], 42);
    cards.jesus.m.position.set(xj, 0, 0); cards.guarda1.m.position.set(xj - 0.7, 0, 0.15); cards.guarda2.m.position.set(xj + 0.7, 0, 0.15); cam.updateMatrixWorld();
    pessoa('jesus', xj, 0, { e: 'sereno', blink: false, look: 0, ...ik(-1, 282, 650), ...ik(1, 318, 650), ...(anda ? passo(t, 6) : {}) }, L);
    pessoa('guarda1', xj - 0.7, 0.15, { e: 'focus', blink: false, look: 0.8, tochaL: true, armL: 0.6, bendL: -1.6, ...maoAte('guarda1', 1, doCartao('jesus', 200, 560)), ...(anda ? passo(t, 6, 1) : {}) }, L);
    pessoa('guarda2', xj + 0.7, 0.15, { e: 'focus', blink: false, look: -0.8, armR: 0.3, bendR: -0.3, ...maoAte('guarda2', -1, doCartao('jesus', 400, 560)), ...(anda ? passo(t, 6, 2) : {}) }, L);
  } else if (t < 13.28) {
    // ——— 4b · "julgamento todo torto": no pátio, os guardas trazem Jesus até Pilatos, que dá de ombros ———
    L = ambiente(AMB.dia);
    const xj = lerp(PX - 1.3, PX - 0.2, ease(t, 11.3, 12.1)), anda = t < 12.05;
    const cx = xj + 0.3;
    camAt([cx, 1.7, 7.4], [cx, 1.3, -0.5], 42);
    const AMARRA = { ...ik(-1, 282, 650), ...ik(1, 318, 650) };
    pessoa('jesus', xj, 0, { e: 'sereno', blink: false, look: 0, ...AMARRA, ...(anda ? passo(t, 6) : {}) }, L);
    pessoa('guarda1', xj - 0.72, -0.45, { e: 'focus', blink: B(7), look: 0.8, ...LANCA, armL: 0.3, bendL: -0.3, ...(anda ? passo(t, 6, 1) : {}) }, L);
    pessoa('guarda2', xj + 0.72, -0.45, { e: 'focus', blink: B(8), look: 0.8, ...LANCA, armL: 0.3, bendL: -0.3, ...(anda ? passo(t, 6, 2) : {}) }, L);
    const julga = t >= 12.3;
    pessoa('pilatos', PX + 1.4, -2.3, { e: julga ? 'confuso' : 'neutral', blink: B(9), look: -0.8, sentado: true, ...(julga ? { armL: 1.2, bendL: -0.9, armR: 1.2, bendR: -0.9 } : MAOS) }, L, 0.9);
  } else if (t < 15.24) {
    // ——— 5 · "gente gritando": a multidão brava aponta o dedo e grita; Jesus em pé, calmo, no mesmo quadro ———
    L = ambiente(AMB.dia);
    camMove(t, 13.28, 15.24, [PX + 9.9, 3.3, 7.0], [PX + 9.9, 3.2, 6.7], [PX + 9.9, 1.25, -1.3], [PX + 9.9, 1.25, -1.3], 42);
    pessoa('jesus', PX + 10.7, 1.1, { e: 'sereno', blink: false, look: -0.4, ...MAOS }, L);
    const P = [['sacerdote', 9.35, 0.6, 0], ['povo1', 10.15, -0.6, 1], ['povo2', 8.85, -1.0, 2], ['povo3', 9.6, -2.0, 3], ['povo4', 10.55, -2.4, 4], ['povo5', 8.75, -3.1, 5], ['povo6', 9.2, -3.2, 6]];
    for (const [k, x, z, i] of P) {
      const w = Math.sin(t * (10 + i) + i * 1.7);
      const br = k === 'sacerdote' ? { armL: 0.3, bendL: -0.3, armR: 1.7 + w * 0.08, bendR: -0.05 }
        : i % 2 ? { armL: 2.3 + w * 0.15, bendL: -0.25, armR: 2.3 - w * 0.15, bendR: -0.25 } : { armL: 0.3, bendL: -0.3, armR: 1.9 + w * 0.15, bendR: -0.1 };
      pessoa(k, PX + x, z, { e: 'bravo', blink: false, look: 1, rubor: 1, ...br }, L);
    }
  } else if (t < 19.44) {
    // ——— 6 · "e no fim colocam na cruz…": de LONGE, três cruzes no alto do monte, silhuetas contra o céu da tarde que vai escurecendo ———
    L = ambiente(AMB.tarde, AMB.sombrio, ease(t, 15.4, 19.4));
    camMove(t, 15.24, 19.44, [GX, 1.4, 16], [GX, 2.2, 8], [GX, 9.5, GZ], [GX, 10.5, GZ], 42);
  } else if (t < 24.52) {
    // ——— 7 · "no meio da dor ele ainda fala com Deus… e quando morre": a cruz do meio ainda de longe; um facho de luz suave desce das nuvens e,
    //     na palavra "morre", a luz se recolhe devagar e o céu escurece; a câmera recua em silêncio até as três cruzes ———
    const esc = ease(t, 22.64, 24.4);
    L = ambiente(AMB.sombrio, AMB.trevas, esc);
    if (t < 22.64) camMove(t, 19.44, 22.6, [GX, 10.2, GZ + 45], [GX, 10.3, GZ + 42], [GX, 15.5, GZ], [GX, 15.6, GZ], 42);
    else camMove(t, 22.64, 24.52, [GX, 10.3, GZ + 42], [GX, 6.5, GZ + 58], [GX, 15.6, GZ], [GX, 11.5, GZ], 42);
    const luz = ease(t, 20.9, 21.7) * (1 - ease(t, 22.7, 24.0));
    glow(GX, 31, GZ - 14, 11, 0.5 * luz);
    FACHO.material.opacity = 0.32 * luz; FACHO.position.set(GX, 22, GZ - 8); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(4.5, 18, 1);
  } else if (t < 29.36) {
    // ——— 8 · "parece que o ar pesa… como se a cidade inteira tivesse sentido": Maria, João e Madalena de luto em plano médio; a câmera abre e mostra a cidade no escuro ———
    L = ambiente(AMB.trevas);
    camMove(t, 26.3, 29.3, [CDX - 0.05, 1.5, 5.5], [CDX, 3.2, 10], [CDX, 1.25, 0], [CDX, 2.6, -20], 42);
    cards.maria.m.position.set(CDX - 0.05, 0, 0); cards.joao.m.position.set(CDX + 0.72, 0, -0.1); cam.updateMatrixWorld();
    pessoa('maria', CDX - 0.05, 0, { e: 'sad', blink: false, look: 0.2, ...MAOS, lagrima: 1, aceno: 8 }, L);
    pessoa('joao', CDX + 0.72, -0.1, { e: 'sad', blink: B(4), look: -0.6, armR: 0.3, bendR: -0.3, ...maoAte('joao', -1, doCartao('maria', 395, 450)) }, L);
    pessoa('madalena', CDX - 0.8, -0.2, { e: 'sad', blink: false, look: 0.4, ...ROSTO, lagrima: 1 }, L);
  } else if (t < 30.45) {
    // ——— 9a · "enterram rapidinho": José e Nicodemos levam um pano de linho branco dobrado (nada dentro) para dentro da gruta ———
    L = ambiente(AMB.crepusc);
    camAt([CX, 1.5, CZ + 6.2], [CX, 1.15, CZ - 0.5], 42);
    const k = ease(t, 29.36, 30.4), z = lerp(CZ + 2.4, CZ - 1.4, k);
    pedra(PEDRA_ABRE);
    for (const [k2, dx, dz] of [['jose', -0.42, 0], ['nico', 0.42, 0.35]]) {
      cards[k2].m.position.set(CX + dx, 0, z + dz); cam.updateMatrixWorld();
      pessoa(k2, CX + dx, z + dz, { e: 'sad', blink: false, look: 0, ...ik(-1, 250, 640), ...ik(1, 350, 640), pano: true, ...passo(t, 5, dz * 4) }, L);
    }
  } else if (t < 34.96) {
    // ——— 9b · "selam o túmulo e ainda botam guarda… 'agora acabou'": os dois rolam a pedra; a corda do selo se estica com o lacre; dois guardas chegam ———
    const noite = ease(t, 31.5, 34.9);
    L = ambiente(AMB.crepusc, AMB.noite, noite);
    camAt([CX + 0.35, 2.2, CZ + 15.0], [CX + 0.35, 1.55, CZ + 0.3], 46);
    const k = ease(t, 30.5, 31.3), px = lerp(PEDRA_ABRE, PEDRA_FECHA, k);
    pedra(px);
    const corda = ease(t, 31.35, 31.9);
    if (corda > 0) { SELO.visible = true; SELO.scale.set(Math.max(0.02, corda), 1, 1); SELO.position.x = CX - 1.8 * (1 - corda); }
    const sai = ease(t, 31.35, 32.2);
    for (const [k2, dz, dx] of [['jose', 0.7, 0], ['nico', 1.1, 0.5]]) {
      let x, z = CZ + dz + 0.3, pp;
      if (t < 31.35) { x = px + 0.7 + dx * 1.1; cards[k2].m.position.set(x, 0, z); cam.updateMatrixWorld();
        const alvo = V3(x - 0.42, 1.15, CZ + 0.6);
        pp = { e: 'sad', blink: false, look: -0.8, ...maoAte(k2, -1, alvo), ...maoAte(k2, 1, alvo.clone().add(V3(-0.05, -0.3, 0))), lean: -10, ...(k > 0.02 && k < 0.98 ? passo(t, 6) : {}) };
      } else { x = lerp(CX + 0.7 + dx * 1.1, CX + 1.95 + dx * 1.3, sai); z = lerp(z, CZ + 1.8 + dx, sai);
        pp = { e: 'sad', blink: B(11), look: -0.5, ...MAOS, aceno: 10, ...(sai > 0 && sai < 1 ? passo(t, 6) : {}) }; }
      pessoa(k2, x, z, pp, L);
    }
    const vem = ease(t, 31.8, 32.7);
    if (t >= 31.6) {
      const cruza = t >= 33.4;
      for (const [k2, x1, s] of [['guarda1', CX - 1.95, 7], ['guarda2', CX - 1.15, 8]]) {
        const x = lerp(x1 - 3.2, x1, vem);
        pessoa(k2, x, CZ + 1.6, { e: cruza ? 'happy' : 'focus', blink: B(s), look: 0.6, ...(cruza ? { ...MAOS, lanca: 0.05, armR: 0.55, bendR: -2.75 } : LANCA), armL: cruza ? 0.55 : 0.3, bendL: cruza ? -2.75 : -0.3, aceno: cruza ? 6 * ease(t, 33.4, 33.7) : 0, ...(vem > 0 && vem < 1 ? passo(t, 6, s) : {}) }, L);
      }
    }
  } else if (t < 38.32) {
    // ——— 10 · "só que no terceiro dia, as pessoas chegam lá": a noite vira madrugada devagar; as mulheres caminham pelo jardim com os frascos de perfume ———
    L = ambiente(AMB.noite, AMB.aurora, ease(t, 34.96, 36.9));
    const k = (t - 35.3) / 3.0, x0 = CX - 18.2 + 3.6 * clamp(k, 0, 1.02);
    camAt([x0 + 0.85, 1.55, 6.8], [x0 + 0.85, 1.2, -0.4], 42);
    const anda = t >= 35.3;
    pessoa('madalena', x0 + 0.85, 0.4, { e: 'sad', blink: B(3), look: 0.8, armL: 0.3, bendL: -0.3, ...ik(1, 400, 640), frasco: 0, ...(anda ? passo(t, 6.5) : {}) }, L);
    pessoa('mulher2', x0, -0.2, { e: 'sad', blink: B(4), look: 0.8, armR: 0.3, bendR: -0.3, lanterna: 0.6, armL: 0.25, bendL: -0.6, ...(anda ? passo(t, 6.5, 1.4) : {}) }, L);
    pessoa('mulher3', x0 + 1.75, -0.6, { e: 'sad', blink: B(5), look: 0.8, armL: 0.3, bendL: -0.3, ...ik(1, 400, 640), frasco: 0, ...(anda ? passo(t, 6.5, 2.6) : {}) }, L);
  } else if (t < 41.24) {
    // ——— 11 · "e a pedra tá fora do lugar, o túmulo vazio": a pedra já está rolada de lado; as mulheres param, espantadas; a câmera entra até ver o banco vazio e o lençol dobrado, com luz quente ———
    L = ambiente(AMB.aurora);
    pedra(PEDRA_ABRE);
    const luz = ease(t, 38.4, 39.6);
    LUZ_TUMULO.material.opacity = 0.75 * luz; LAMP_T.intensity = 2.2 * luz; FUNDO.material.color.set(mixc('#1e140e', '#8a6a40', luz));
    glow(CX, 1.3, CZ - 2.0, 2.6, 0.35 * luz);
    if (t < 39.92) {
      camAt([CX + 0.5, 1.9, CZ + 15.5], [CX + 0.5, 1.3, CZ + 0.5], 48);
      pessoa('madalena', CX - 0.8, CZ + 4.4, { e: 'surprised', blink: false, look: 1, ...ROSTO }, L);
      pessoa('mulher2', CX - 2.0, CZ + 3.9, { e: 'surprised', blink: false, look: 1, ...PEITO, ...PEITO_E }, L);
      pessoa('mulher3', CX - 1.4, CZ + 3.4, { e: 'surprised', blink: false, look: 1, ...ROSTO }, L);
    } else camMove(t, 39.92, 41.24, [CX, 1.35, CZ + 3.2], [CX, 1.3, CZ + 2.5], [CX, 0.9, CZ - 3.4], [CX, 0.9, CZ - 3.4], 42);
  } else if (t < 44.64) {
    // ——— 12 · "e o medo vira choque… e o mais doido?": um anjo — silhueta de luz, sem rosto — aparece na frente da gruta; as mulheres, com medo, depois espantadas ———
    L = ambiente(AMB.aurora);
    pedra(PEDRA_ABRE); FUNDO.material.color.set('#1e140e');
    camAt([CX - 0.65, 1.55, CZ + 9.6], [CX - 0.65, 1.25, CZ + 1.0], 42);
    const ap = ease(t, 41.3, 42.0);
    pessoa('anjo', CX + 0.1, CZ + 1.5, { look: 0, armL: 0.75, bendL: -0.3, armR: 0.75, bendR: -0.3 }, '#ffffff', 0, ap);
    cards.anjo.m.renderOrder = 3;
    glow(CX + 0.1, 1.3, CZ + 1.2, 3.0, 0.3 * ap);
    const ch = t >= 42.4;
    pessoa('madalena', CX - 1.2, CZ + 2.8, { e: ch ? 'surprised' : 'medo', blink: false, look: 1, ...ROSTO }, L);
    pessoa('mulher2', CX - 1.95, CZ + 2.4, { e: ch ? 'surprised' : 'medo', blink: false, look: 1, ...PEITO, ...PEITO_E }, L);
  } else if (t < 47.0) {
    // ——— 13 · "Jesus aparece vivo de novo": no jardim, ao nascer do sol, Jesus — túnica branca, luz suave atrás — sorrindo, sereno ———
    L = ambiente(AMB.aurora);
    camMove(t, 44.64, 47.0, [CX - 13.5, 1.45, 4.0], [CX - 13.5, 1.45, 3.4], [CX - 13.5, 1.3, 0.3], [CX - 13.5, 1.33, 0.3], 40);
    glow(CX - 13.5, 1.55, -0.4, 3.6, 0.5);
    pessoa('jesusR', CX - 13.5, 0.3, { e: 'happy', blink: false, look: 0, brilho: 0.8, armL: 0.7, bendL: -0.35, armR: 0.7, bendR: -0.35 }, L);
  } else if (t < 49.3) {
    // ——— 14a · "fica aquela sensação…": Madalena o reconhece — espanto que vira alegria ———
    L = ambiente(AMB.aurora);
    camAt([CX - 13.75, 1.45, 5.3], [CX - 13.75, 1.2, 0.3], 40);
    glow(CX - 13.25, 1.55, -0.4, 3.2, 0.4);
    const rec = t >= 47.55;
    pessoa('jesusR', CX - 13.25, 0.25, { e: 'happy', blink: false, look: -0.7, brilho: 0.6, armL: 0.75, bendL: -0.35, armR: 0.3, bendR: -0.3 }, L);
    pessoa('madalena', CX - 14.15, 0.45, { e: rec ? 'happy' : 'surprised', blink: false, look: 0.8, ...(rec ? { ...PEITO, ...PEITO_E } : ROSTO), lagrima: rec ? 1 : 0 }, L);
  } else if (t < 51.6) {
    // ——— 14b · "…nem a morte conseguiu segurar o que era pra continuar": Madalena ajoelhada de alegria; Jesus põe a mão no ombro dela ———
    L = ambiente(AMB.aurora);
    camAt([CX - 13.6, 1.35, 5.0], [CX - 13.6, 1.05, 0.3], 40);
    glow(CX - 13.25, 1.55, -0.4, 3.2, 0.4);
    cards.jesusR.m.position.set(CX - 13.25, 0, 0.25); cards.madalena.m.position.set(CX - 13.95, 0, 0.45); cam.updateMatrixWorld();
    pessoa('madalena', CX - 13.95, 0.45, { e: 'happy', blink: false, look: 0.8, cima: 0.4, ajoelhado: true, ...ORA, lagrima: 1 }, L);
    pessoa('jesusR', CX - 13.25, 0.25, { e: 'happy', blink: false, look: -0.8, brilho: 0.6, armR: 0.3, bendR: -0.3, ...maoAte('jesusR', -1, doCartao('madalena', 380, 670)) }, L);
  } else if (t < 54.68) {
    // ——— 15 · "no fim, dá um frio no peito": Madalena em plano médio, mão no peito, sorrindo de olhos fechados, com lágrima de alegria ———
    L = ambiente(AMB.aurora);
    camMove(t, 51.6, 54.68, [CX - 14.1, 1.5, 3.1], [CX - 14.1, 1.5, 2.8], [CX - 14.1, 1.4, 0.45], [CX - 14.1, 1.42, 0.45], 40);
    glow(CX - 13.4, 1.8, -0.8, 2.6, 0.3);
    pessoa('madalena', CX - 14.1, 0.45, { e: t < 52.7 ? 'happy' : 'sereno', blink: false, look: 0, ...PEITO, armL: 0.3, bendL: -0.3, lagrima: 0.8, aceno: 6 * ease(t, 52.7, 53.3) }, L);
  } else {
    // ——— 16 · "porque tem coisas que mudam tudo sem fazer barulho": o sol nasce atrás do jardim; Jesus com as mulheres, o túmulo aberto e iluminado ao lado; a câmera recua devagar ———
    L = ambiente(AMB.aurora, AMB.dia, ease(t, 54.68, 57.6) * 0.5);
    pedra(PEDRA_ABRE); LUZ_TUMULO.material.opacity = 0.6; LAMP_T.intensity = 1.6; FUNDO.material.color.set('#8a6a40');
    const fx = CX - 1.3, fz = CZ + 2.6;
    camMove(t, 54.68, 57.6, [fx, 1.5, fz + 5.4], [fx, 1.6, fz + 6.2], [fx, 1.22, fz], [fx, 1.25, fz], 40);
    glow(CX, 1.3, CZ - 2.0, 2.4, 0.3);
    glow(fx, 1.55, fz - 0.5, 2.6, 0.35);
    pessoa('jesusR', fx, fz, { e: 'happy', blink: false, look: 0, brilho: 0.6, armL: 0.9, bendL: -0.3, armR: 0.9, bendR: -0.3 }, L);
    pessoa('madalena', fx - 0.78, fz + 0.2, { e: 'happy', blink: false, look: 0.8, ...PEITO, ...PEITO_E, lagrima: 0.7 }, L);
    pessoa('mulher2', fx + 0.78, fz + 0.2, { e: 'happy', blink: B(4), look: -0.8, ...ORA }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
