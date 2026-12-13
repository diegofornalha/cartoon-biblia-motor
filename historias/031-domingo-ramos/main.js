// 028 · Domingo de Ramos — estilo Cartoon 3D. Sem texto, letras ou números. Para todas as idades.
// Linha do tempo = narração (028_domingo-de-ramos.mp3); cada evento cai no segundo da palavra dele.
// Lugares: o Monte das Oliveiras com Jerusalém ao longe (x = 0); a aldeia de Betfagé com a jumenta e o jumentinho (x = -200);
// a estrada da entrada, com palmeiras e o povo (x = 200); dentro da cidade, junto à porta da muralha (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, desenhaRamo, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.8;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b, ph = 0) => t >= a && t < b && Math.floor(t * 7.5 + ph) % 3 !== 2;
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
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
const encara = m => { m.quaternion.copy(cam.quaternion); };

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
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 1.5) * 40 + rnd(i) * 10, 46 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1);
const pedraTx4 = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 4);
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const arco = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); s.closePath(); return s; };
const porta = (x, y, z, w, h, ry = 0) => { const a = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(w + 0.2, h + 0.1)), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), x, y, z, 0); a.rotation.y = ry;
  const b = add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(w, h)), new THREE.MeshBasicMaterial({ color: '#3a2414' })), x + Math.sin(ry) * 0.01, y, z + Math.cos(ry) * 0.01, 0); b.rotation.y = ry; };

// ——— Jerusalém ao longe: muralha com torres, casas claras e o templo branco e dourado ———
function jerusalemLonge(cx, cz, s = 1) {
  const mound = add(scene, new THREE.Mesh(esfera(40 * s, 30, 14), toon('#c8a87a')), cx, -26 * s, cz - 6 * s, 0.0); mound.scale.set(1.5, 0.9, 0.6);
  add(scene, new THREE.Mesh(box(56 * s, 6 * s, 2 * s), toon('#d8bf90', { map: pedraTx })), cx, 6 * s, cz, 0.08);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(box(3.4 * s, 9 * s, 3.4 * s), toon('#dcc498')), cx - 26 * s + i * 7.4 * s, 7.5 * s, cz + 0.4 * s, 0.08);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(1.4 * s, 1.2 * s, 2.4 * s), toon('#c8ac7c')), cx - 24 * s + i * 6 * s, 9.6 * s, cz, 0.05);
  for (let i = 0; i < 18; i++) { const x = cx - 26 * s + i * 3.1 * s + rnd(i) * s, h = (3 + rnd(i * 5) * 4) * s; add(scene, new THREE.Mesh(box(2.8 * s, h, 2.8 * s), toon(['#f2e8d4', '#e6dcc4', '#efe4cc'][i % 3])), x, 8 * s + h / 2, cz - (4 + rnd(i * 3) * 6) * s, 0.06); }
  // o templo: plataforma, o santuário alto, branco, com o friso dourado
  add(scene, new THREE.Mesh(box(22 * s, 4 * s, 12 * s), toon('#e8dcc0')), cx + 6 * s, 10 * s, cz - 8 * s, 0.07);
  add(scene, new THREE.Mesh(box(9 * s, 12 * s, 8 * s), toon('#fbf6ea')), cx + 6 * s, 18 * s, cz - 9 * s, 0.08);
  add(scene, new THREE.Mesh(box(9.6 * s, 1.0 * s, 8.6 * s), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), cx + 6 * s, 24.5 * s, cz - 9 * s, 0.06);
  add(scene, new THREE.Mesh(box(4 * s, 6 * s, 0.4 * s), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.25 })), cx + 6 * s, 15.5 * s, cz - 4.8 * s, 0.04);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.35 * s, 0.35 * s, 3.2 * s, 10), toon('#fbf6ea')), cx - 2.5 * s + i * 3.3 * s, 13.6 * s, cz - 2.4 * s, 0.03);
}

// ——— MONTE DAS OLIVEIRAS (x = 0): estrada de terra, oliveiras, Betfagé ao lado, Jerusalém ao longe ———
const MX = 0;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 160), toon('#ffffff', { map: chaoTx('#c8b880', 50) })), MX, 0, -30, 0);
  const terra = textura('#d8bf8a', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1);
  terra.repeat.set(20, 1); add(scene, new THREE.Mesh(box(80, 0.07, 2.6), toon('#ffffff', { map: terra })), MX, 0.005, 0, 0);
  for (const [x, z, s] of [[-6, -3.4, 1.1], [-2.6, -4.2, 1.2], [1.4, -3.6, 1.0], [4.6, -4.4, 1.2], [8.2, -3.2, 1.0], [-9.5, -4.0, 1.2], [-13, -3.2, 1.0], [11.6, -4.6, 1.1], [-4.4, -7.4, 1.3], [3.0, -7.8, 1.3], [7.6, -8.4, 1.2], [-8.5, -9, 1.3], [-12, 3.6, 1.0], [12, 3.8, 1.1]]) oliveira(MX + x, z, s);
  for (const [x, z, s] of [[-3.6, -2.0, 0.7], [0.6, -2.2, 0.6], [3.6, -2.0, 0.7], [6.6, -2.3, 0.6], [-7.6, -2.1, 0.7]]) arbusto(MX + x, z, s);
  // Betfagé: casinhas no alto do caminho, à direita
  for (const [x, z, w, h, c] of [[10.5, -6.5, 3.2, 2.8, '#efe4cc'], [14, -7.2, 3.6, 3.4, '#e6dcc4'], [17.4, -6.2, 3.0, 2.6, '#f2e8d4']]) casa(MX + x, z, w, h, w * 0.8, c);
  // colinas ao lado e Jerusalém ao longe
  for (let i = 0; i < 6; i++) { const x = -90 + i * 36, r = 16 + rnd(i * 4) * 6; if (Math.abs(x) < 20) continue; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#b8ac78', '#aca06c', '#c0b080'][i % 3])), MX + x, -r * 0.55, -60 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
  jerusalemLonge(MX + 4, -95, 1.0);
}

// ——— BETFAGÉ (x = -200): casa com porta, poste de madeira, a jumenta e o jumentinho amarrados ———
const VX = -200;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d6bd84', 40) })), VX, 0, -20, 0);
  const pm = toon('#ffffff', { map: pedraTx });
  add(scene, new THREE.Mesh(box(6.4, 3.2, 3), pm), VX - 0.8, 1.6, -3.6, 0.05);
  add(scene, new THREE.Mesh(box(6.8, 0.22, 3.4), toon('#a8784a')), VX - 0.8, 3.31, -3.6, 0.03);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.45, 6), toon('#6a4628')), VX - 3.4 + i * 1.04, 3.0, -2.05, 0.012).rotation.x = Math.PI / 2;
  porta(VX - 1.5, 0, -2.08, 1.1, 2.1);
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.05), new THREE.MeshBasicMaterial({ color: '#4a2e1a' })), VX + 0.9, 1.9, -2.08, 0.02);
  // poste com argola e um cocho de água
  add(scene, new THREE.Mesh(cil(0.08, 0.1, 1.3, 10), toon('#7a5232')), VX + 1.6, 0.65, -0.35, 0.02);
  add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12), toon('#5a5a60')), VX + 1.6, 1.05, -0.26, 0.0);
  add(scene, new THREE.Mesh(box(1.1, 0.3, 0.4), toon('#8a6040')), VX - 1.9, 0.15, -1.2, 0.02);
  add(scene, new THREE.Mesh(box(0.95, 0.04, 0.28), toon('#6aa0d0')), VX - 1.9, 0.29, -1.2, 0);
  // vizinhança
  for (const [x, z, w, h, c] of [[-7.5, -5.2, 4, 3.4, '#efe4cc'], [6.5, -5.5, 4.2, 3.0, '#e6dcc4'], [-4, -9, 4, 4.4, '#f2e8d4'], [3.4, -9.5, 4.4, 4.0, '#efe4cc']]) casa(VX + x, z, w, h, w * 0.8, c);
  palmeira(VX + 4.4, -3.2, 3.8); oliveira(VX - 5.4, -1.8, 1.0); arbusto(VX + 3.2, -1.6, 0.7); arbusto(VX - 3.6, -1.4, 0.6);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 22, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), VX + x, -r * 0.55, -45 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— A ESTRADA DA ENTRADA (x = 200): estrada ao longo de x, mureta com terraço atrás (para a fileira de trás), palmeiras, a muralha ao fundo ———
const SX = 200, TZ = -2.75, TH = 0.4;   // terraço atrás da estrada: centro em z = TZ, altura TH
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d2bc8c', 40) })), SX, 0, -20, 0);
  const terra = textura('#e0c898', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1);
  terra.repeat.set(20, 1); add(scene, new THREE.Mesh(box(60, 0.07, 2.4), toon('#ffffff', { map: terra })), SX, 0.005, 0, 0);
  // terraço de pedra baixo, atrás da estrada
  add(scene, new THREE.Mesh(box(40, TH, 1.5), toon('#ffffff', { map: pedraTx4 })), SX, TH / 2, TZ, 0.03);
  // palmeiras atrás, de um lado e do outro
  for (const x of [-9, -5.6, -2.4, 1.2, 4.4, 7.8, 11]) palmeira(SX + x, -4.6 - (x > 0 ? 0.3 : 0), 4.2 + rnd(x) * 0.8);
  for (const x of [-7.4, -4, -0.6, 2.8, 6.2, 9.6]) arbusto(SX + x, -3.9, 0.6);
  // a muralha de Jerusalém ao fundo, com a porta e o templo
  jerusalemLonge(SX + 2, -60, 0.8);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 24, r = 14 + rnd(i * 4) * 6; if (Math.abs(x) < 22) continue; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), SX + x, -r * 0.55, -42 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— DENTRO DA CIDADE (x = 400): a muralha com a porta em arco (z = GZ), praça de lajes, casas de teto plano dos dois lados ———
const CX = 400, GZ = -6, GW = 2.6, GH = 3.6;
const TETO = { e: [CX - 3.6, 3.2, -1.6], d: [CX + 3.6, 3.6, -2.0] };   // onde ficam as pessoas nos telhados: x, altura, z
{
  const lajes = textura('#e0caa0', g => { g.strokeStyle = 'rgba(130,100,70,.4)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); g.beginPath(); g.moveTo(i * 64 + (i % 2) * 30, 0); g.lineTo(i * 64 + (i % 2) * 30, 512); g.stroke(); } }, 30);
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: lajes })), CX, 0, -20, 0);
  // muralha com a porta em arco (forma extrudada com o vão)
  const sh = new THREE.Shape(); sh.moveTo(-22, 0); sh.lineTo(22, 0); sh.lineTo(22, 6.5); sh.lineTo(-22, 6.5); sh.closePath();
  sh.holes.push(new THREE.Path(arco(GW, GH).getPoints(30)));
  const pt2 = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 0.25);
  const muro = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }), toon('#ffffff', { map: pt2 }));
  add(scene, muro, CX, 0, GZ - 0.6, 0);
  // moldura escura do arco
  const mold = new THREE.Shape(); mold.moveTo(-GW / 2 - 0.3, 0); mold.lineTo(-GW / 2 - 0.3, GH - GW / 2); mold.absarc(0, GH - GW / 2, GW / 2 + 0.3, Math.PI, 0, true); mold.lineTo(GW / 2 + 0.3, 0); mold.closePath();
  mold.holes.push(new THREE.Path(arco(GW, GH).getPoints(30)));
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(mold), toon('#a88a60')), CX, 0, GZ + 0.62, 0);
  for (let i = 0; i < 12; i++) add(scene, new THREE.Mesh(box(1.1, 0.8, 1.3), toon('#c8ac7c')), CX - 20 + i * 3.6, 6.9, GZ, 0.03);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(3.4, 8.6, 2.2), toon('#dcc498', { map: pedraTx })), CX + s * 3.6, 4.3, GZ, 0.05); add(scene, new THREE.Mesh(box(3.8, 0.4, 2.6), toon('#c8ac7c')), CX + s * 3.6, 8.8, GZ, 0.03); }
  // lá fora, pela porta: a estrada e palmeiras
  palmeira(CX - 1.6, GZ - 7, 4.0); palmeira(CX + 2.2, GZ - 9, 4.4); palmeira(CX + 0.4, GZ - 14, 4.2);
  // casas dos dois lados da praça (teto plano, com gente em cima)
  for (const s of [-1, 1]) {
    const x = CX + s * 4.6;
    casa(x, -1.0, 3.0, s < 0 ? 3.0 : 3.4, 3.4, s < 0 ? '#efe4cc' : '#e6dcc4');
    casa(x + s * 0.4, 3.0, 3.4, s < 0 ? 3.6 : 2.8, 3.2, '#f2e8d4');
    porta(x - s * 1.51, 0, -0.4, 0.9, 1.8, s * -Math.PI / 2);
  }
  // casarios atrás das casas da praça (vistos dos telhados)
  for (const [x, z, w, h, c] of [[-9, -1.5, 4, 5.4, '#e6dcc4'], [-9.5, 3, 4, 6.2, '#f2e8d4'], [-13.5, 0.5, 4.4, 7.2, '#efe4cc'], [-13, -4.5, 4, 6.0, '#e6dcc4'], [9, -1.5, 4, 5.8, '#efe4cc'], [13, 1.5, 4.4, 6.6, '#f2e8d4']]) casa(CX + x, z, w, h, w * 0.8, c);
  for (const [x, z, c] of [[2.9, 0.4, '#c8683a'], [3.2, 0.9, '#b85a30']]) { const j = add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), CX + x, 0.3, z, 0.02); j.scale.y = 1.3; }
}

// ——— animais 3D: jumenta e jumentinho (de frente para +x), com manta opcional no lombo ———
const SOMBRA_TX = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,.45)'); gr.addColorStop(1, 'rgba(30,20,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
const listrado = (cor, cor2) => { const c = canvas(128, 128), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 128, 128); g.fillStyle = cor2; g.fillRect(0, 14, 128, 12); g.fillRect(0, 102, 128, 12); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 56, 128, 6); return tex(c); };
function burro(cor = '#8e8a96') {
  const G = new THREE.Group(); scene.add(G);
  const T = { rx: 0.62, ry: 0.32, rz: 0.29, legH: 0.6, legR: 0.075, cor, claro: '#e2dee6', escuro: '#4a4452' };
  const mc = toon(T.cor), claro = toon(T.claro), escuro = toon(T.escuro);
  const by = T.legH + T.ry * 0.75;
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.9), new THREE.MeshBasicMaterial({ map: SOMBRA_TX, transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.045; G.add(sombra);
  const corpo = new THREE.Group(); corpo.position.y = by; G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 22, 14), mc), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
  add(corpo, new THREE.Mesh(esfera(1, 18, 10), claro), 0, -T.ry * 0.35, 0, 0).scale.set(T.rx * 0.85, T.ry * 0.7, T.rz * 0.92);
  add(corpo, new THREE.Mesh(box(0.5, 0.06, 0.05), escuro), 0, T.ry * 0.98, 0, 0);
  add(corpo, new THREE.Mesh(box(0.05, 0.06, 0.6), escuro), T.rx * 0.45, T.ry * 0.9, 0, 0);
  // mantas no lombo (duas, de cores diferentes), cada uma: tampo + abas dos dois lados
  const mantas = [['#c0402a', '#f2c230'], ['#2a6ab0', '#f2e6c8']].map(([c1, c2], i) => {
    const M = new THREE.Group(); corpo.add(M); const mat = toon('#ffffff', { map: listrado(c1, c2) });
    const w = 0.62 - i * 0.1, dz = T.rz + 0.025 + i * 0.012, top = T.ry * 0.93 + i * 0.03;
    add(M, new THREE.Mesh(box(w, 0.04, dz * 2), mat), -0.02, top, 0, 0.012);
    for (const s of [-1, 1]) { const a = add(M, new THREE.Mesh(box(w, 0.36, 0.025), mat), -0.02, top - 0.18, s * dz, 0.012); a.rotation.x = s * 0.18; }
    M.visible = false; return M;
  });
  const pernas = [];
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const p = new THREE.Group(); p.position.set(sx * T.rx * 0.6, T.legH + 0.05, sz * T.rz * 0.55); G.add(p);
    add(p, new THREE.Mesh(cil(T.legR, T.legR * 0.9, T.legH, 10), mc), 0, -T.legH / 2, 0, 0.025);
    add(p, new THREE.Mesh(cil(T.legR * 1.15, T.legR * 1.2, 0.08, 10), escuro), 0, -T.legH + 0.04, 0, 0.02);
    pernas.push({ p, fase: (sx > 0) === (sz > 0) ? 0 : Math.PI });
  }
  const rabo = new THREE.Group(); rabo.position.set(-T.rx * 0.95, by + T.ry * 0.3, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(cil(0.025, 0.03, 0.55, 6), mc), 0, -0.28, 0, 0.015); add(rabo, new THREE.Mesh(esfera(0.07, 8, 6), escuro), 0, -0.56, 0, 0.015).scale.y = 1.6; rabo.rotation.z = -0.25;
  const Hd = new THREE.Group(); Hd.position.set(T.rx * 0.78, by + T.ry * 0.35, 0); G.add(Hd);
  const olho = (x, y, z, r) => { add(Hd, new THREE.Mesh(esfera(r, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x, y, z, 0.012);
    add(Hd, new THREE.Mesh(esfera(r * 0.6, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), x + r * 0.35, y, z + Math.sign(z) * r * 0.45, 0);
    add(Hd, new THREE.Mesh(esfera(r * 0.2, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x + r * 0.55, y + r * 0.25, z + Math.sign(z) * r * 0.7, 0); };
  const pes = add(Hd, new THREE.Mesh(cil(0.14, 0.18, 0.62, 10), mc), 0.12, 0.22, 0, 0.025); pes.rotation.z = -0.6;
  add(Hd, new THREE.Mesh(box(0.5, 0.1, 0.06), escuro), 0.1, 0.42, 0, 0).rotation.z = -0.6;
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), mc), 0.38, 0.5, 0, 0.03).scale.set(0.3, 0.2, 0.18);
  add(Hd, new THREE.Mesh(esfera(1, 14, 10), claro), 0.62, 0.43, 0, 0.025).scale.set(0.16, 0.14, 0.15);
  add(Hd, new THREE.Mesh(esfera(0.025, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.76, 0.46, 0.06, 0);
  add(Hd, new THREE.Mesh(esfera(0.025, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.76, 0.46, -0.06, 0);
  for (const s of [-1, 1]) { const o = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 8), mc), 0.3, 0.84, s * 0.1, 0.02); o.rotation.set(s * 0.35, 0, 0.25); o.scale.z = 0.6;
    const oi = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.3, 6), escuro), 0.315, 0.82, s * 0.12, 0); oi.rotation.set(s * 0.35, 0, 0.25); }
  for (const s of [-1, 1]) olho(0.42, 0.58, s * 0.14, 0.055);
  // cabresto de corda
  add(Hd, new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 6, 16), toon('#c8a060')), 0.55, 0.46, 0, 0).rotation.y = Math.PI / 2;
  return { G, H: Hd, pernas, rabo, corpo, mantas, by };
}
// pose: walk = fase do passo (ou null), cab = cabeça baixa (0..1), ry = rumo, s = escala, mantas = quantas mantas no lombo
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, y = 0, s = 1, mantas = 0 } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s);
  a.pernas.forEach(({ p, fase }) => p.rotation.z = walk === null ? 0 : Math.sin(walk + fase) * 0.45);
  a.corpo.position.y = a.by + (walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02);
  a.H.rotation.set(0, 0, -0.75 * cab + (walk === null ? Math.sin(t * 1.3 + x) * 0.04 : Math.sin(walk * 2) * 0.05));
  a.rabo.rotation.x = Math.sin(t * 2.2 + x) * 0.3;
  a.mantas.forEach((m, i) => m.visible = mantas > i);
}
const JUMENTA = burro('#8a8290'), POTRO = burro('#a09aa8');
const SP = 0.72, SJ = 1.08;   // escala do jumentinho e da jumenta

// ——— cordas ———
const CORDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(cil(0.02, 0.02, 1, 6), toon('#c8a060')); scene.add(m); return m; });
let _ci = 0;
function corda(a, b) { const m = CORDAS[_ci++]; if (!m) return; const d = b.clone().sub(a); m.visible = true; m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
const focinho = (a, x, z, ry, s) => V3(x + Math.cos(ry) * 1.12 * s, 1.08 * s, z - Math.sin(ry) * 1.12 * s);

// ——— mantos no chão (e voando, quando jogados) ———
const MANTO_CORES = [['#c0402a', '#f2c230'], ['#2a6ab0', '#f2e6c8'], ['#4f8a5a', '#e6d3b0'], ['#7a4a8a', '#f2c230'], ['#e8a030', '#c0402a'], ['#3a8a8a', '#f2e6c8'], ['#b04a6a', '#f2e6c8'], ['#8a7a3a', '#3a2a20'], ['#c0703a', '#5a3a22'], ['#5a6a8a', '#e6d3b0']];
const MANTOS = MANTO_CORES.map(([a, b]) => { const m = new THREE.Mesh(box(0.95, 0.025, 0.72), toon('#ffffff', { map: listrado(a, b) })); scene.add(m); contorno(m, 0.012); return m; });
// ramos de palmeira deitados (plano com o desenho do ramo)
const RAMO_TX = (() => { const c = canvas(512, 200), g = c.getContext('2d'); desenhaRamo(g, 10, 100, Math.PI / 2, 520, 0); return tex(c); })();
const RAMOS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.43), toon('#ffffff', { map: RAMO_TX, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })); scene.add(m); return m; });
// mantos que os da multidão jogam: [x, z final, rotação, tempo, quem joga (posição da mão)]
function mantoChao(i, x, z, r, y = 0.056) { const m = MANTOS[i]; m.visible = true; m.position.set(x, y, z); m.rotation.set(0, r, 0); }
function mantoVoa(i, a, b, k, r, t = 0) { // de a (abaixo do queixo) até b (chão), em arco baixo, ondulando como pano e abrindo as abas
  const m = MANTOS[i]; m.visible = true; const p = a.clone().lerp(b, k); p.y += Math.sin(Math.PI * k) * 0.18; m.position.copy(p);
  const o = (1 - k) * Math.sin(t * 22 + i * 2);
  m.rotation.set((1 - k) * 0.7 + o * 0.35, r * k, (1 - k) * 0.25 + Math.sin(t * 17 + i) * 0.2 * (1 - k)); m.scale.set(1, 1 + 3 * Math.abs(o), 0.55 + 0.45 * k);
}
function ramoChao(i, x, z, r, y = 0.075) { const m = RAMOS[i]; m.visible = true; m.position.set(x, y, z); m.rotation.set(-Math.PI / 2, 0, r); }
function ramoVoa(i, a, b, k, r) { const m = RAMOS[i]; m.visible = true; const p = a.clone().lerp(b, k); p.y += Math.sin(Math.PI * k) * 0.2; m.position.copy(p); m.rotation.set(-Math.PI / 2 * k - 0.4 * (1 - k), 0, r * k + (1 - k) * 1.2); }

// ——— folhinhas no ar (fim) ———
const FOLHA_TX = (() => { const c = canvas(64, 64), g = c.getContext('2d'); g.translate(32, 32); g.rotate(0.6); g.beginPath(); g.ellipse(0, 0, 12, 26, 0, 0, 7); g.fillStyle = '#7ab84a'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(0, -22); g.lineTo(0, 22); g.lineWidth = 2; g.stroke(); return tex(c); })();
const PETALA_TX = (() => { const c = canvas(64, 64), g = c.getContext('2d'); g.beginPath(); g.ellipse(32, 32, 8, 27, 0.5, 0, 7); g.fillStyle = '#a8c040'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); return tex(c); })();
const FOLHAS = Array.from({ length: 18 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: i % 3 ? FOLHA_TX : PETALA_TX, transparent: true, alphaTest: 0.1, fog: false, depthWrite: false })); m.renderOrder = 4; scene.add(m); return m; });
function folhas(t, cx, cz, v, t0) {
  FOLHAS.forEach((m, i) => {
    const per = 4 + rnd(i) * 2, k = ((t - t0) / per + rnd(i * 3)) % 1;
    m.visible = v > 0.02; m.position.set(cx - 3.2 + k * 6.4, 0.8 + rnd(i * 5) * 3.4 + Math.sin(t * 1.4 + i) * 0.25, cz - 1.5 + rnd(i * 7) * 3.5); encara(m); m.rotateZ(t * (1 + rnd(i)) + i);
    m.scale.setScalar(0.48 * v * Math.sin(Math.PI * k) ** 0.3);
  });
}

// ——— brilho suave ———
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const GLOWS = Array.from({ length: 2 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(255, 220, 150)), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); encara(m); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  andre: { pele: '#d9a87e', manto: '#4f8a5a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  tiago: { pele: '#c99a72', manto: '#c0703a', barra: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  mateus: { pele: '#e2b98f', manto: '#7a4a8a', faixa: '#f2c230', cabelo: '#6b4a30', estilo: 'curto' },
  tome: { pele: '#d0a078', manto: '#8a7a3a', faixa: '#4a3a20', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  dono: { pele: '#c99a72', manto: '#7a6a4a', faixa: '#3a2a20', cabelo: '#8a8680', estilo: 'curto', barba: '#b8b4ac', turbante: '#e6d3b0', turbante2: '#a8784a' },
  // o povo que acompanha (estrada)
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#3a8ad0', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a4a4a', faixa: '#3a2a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#6a5a4a' },
  mulher2: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  mulher3: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  velho: { pele: '#c99a72', manto: '#8a5a8a', faixa: '#e6d3b0', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc', turbante: '#3a6ab0', turbante2: '#e8e4dc' },
  moco: { pele: '#e8c09a', manto: '#7ab86a', barra: '#f2e6c8', cabelo: '#6b4a30', estilo: 'curto' },
  mulher4: { pele: '#a87a52', manto: '#e8a030', barra: '#c0402a', cabelo: '#1e1612', estilo: 'longo', capuz: '#2a6ab0', cilios: true },
  povo7: { pele: '#7a5038', manto: '#c8a878', faixa: '#c0402a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  // crianças
  kid1: { pele: '#e2b98f', manto: '#f2c230', faixa: '#c0402a', cabelo: '#4a2c1a', estilo: 'curto' },
  kid2: { pele: '#c99a72', manto: '#e86e8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  kid3: { pele: '#b98a62', manto: '#4a9ad0', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto' },
  // gente da cidade
  cid1: { pele: '#e8c09a', manto: '#4a5a9a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ecdc', turbante2: '#c0402a' },
  cid2: { pele: '#d9a87e', manto: '#a8503a', barra: '#f2d070', cabelo: '#2a1d16', estilo: 'longo', capuz: '#f2e6c8', cilios: true },
  cid3: { pele: '#c99a72', manto: '#6a7a3a', faixa: '#3a3a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#5a4a3a' },
  cid4: { pele: '#e2b48c', manto: '#3a6a5a', barra: '#e6d3b0', cabelo: '#6b4a30', estilo: 'curto' },
  cid5: { pele: '#d0a078', manto: '#b8302a', barra: '#f2e6c8', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8b830', cilios: true },
  cid6: { pele: '#c99a72', manto: '#5a5060', faixa: '#c8a060', cabelo: '#8a8680', estilo: 'curto', barba: '#c8c4bc' },
};
const KIDS = ['kid1', 'kid2', 'kid3'];
const HD = { jesus: 2, pedro: 1.6, joao: 1.6, andre: 1.4, tiago: 1.4, dono: 1.5, cid1: 1.5, cid2: 1.5, mulher2: 1.5, kid1: 1.3, kid2: 1.3, kid3: 1.3 };
const ALTO = 400;   // espaço extra acima do desenho (os ramos erguidos não são cortados)
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.0, c = canvas(800 * q, (1000 + ALTO) * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0 + ALTO * 0.002); geo.translate(0, (2.0 + ALTO * 0.002) / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, (1000 + ALTO) * c.q); c.g.scale(c.q, c.q); c.g.translate(100, ALTO); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// ponto do mundo de um ponto do desenho (u, v) do cartão (cartão já posicionado e câmera atualizada)
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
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
const AMBAS_PEITO = { ...PEITO, ...PEITO_E };
const SEGURA = { ...ik(-1, 236, 600), ...ik(1, 364, 600) };          // as duas mãos na frente da barriga (segurando o manto)
// abanando o ramo de palmeira no alto (mão direita ou esquerda), com o braço balançando
const ABANA = (t, i, lado = 1) => { const w = Math.sin(t * 6 + i * 1.7); return lado > 0 ? { armR: 2.45 + w * 0.15, bendR: 0.25, ramoR: 0.25 + w * 0.35, ramoBalanco: w * 0.4 } : { armL: 2.45 + w * 0.15, bendL: 0.25, ramoL: 0.25 + w * 0.35, ramoBalanco: w * 0.4 }; };
const ACENA = (t, i) => ({ armR: 2.5 + Math.sin(t * 7 + i) * 0.25, bendR: 0.3 + Math.sin(t * 7 + i) * 0.3 });

// ——— Jesus montado no jumentinho (o cartão fica entre o animal e a câmera, sentado) ———
function montado(t, xb, z, ry, L, anda, pj = {}, mantas = 2) {
  const w = anda ? t * 6 : null;
  bicho(POTRO, xb, z, ry, t, { walk: w, cab: 0.1, s: SP, mantas });
  cam.updateMatrixWorld();
  const dx = cam.position.x - xb, dz = cam.position.z - z, d = Math.hypot(dx, dz) || 1;
  const yb = anda ? Math.abs(Math.sin(t * 6)) * 0.016 : 0;
  const px = xb - Math.cos(ry) * 0.06 + dx / d * 0.3, pz = z + Math.sin(ry) * 0.06 + dz / d * 0.3;
  pessoa('jesus', px, pz, { e: 'happy', blink: false, look: 0.3, sentado: true, semSombra: true, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3, ...pj }, L, 0.6 * SP + yb);
}

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  ouro: { top: '#4a7ad0', hor: '#ffd8a0', hs: '#fff0d8', hg: '#8a6a48', hi: 2.35, kc: '#ffd8a0', ki: 2.05, luz: '#fff2e0', fog: '#f0d0a8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— o grupo no monte: Jesus e cinco discípulos ———
const GRUPO = [['jesus', 0, 0.25], ['pedro', 0.85, 0.35], ['joao', 1.6, 0.2], ['andre', -0.75, -0.55], ['tiago', 0.2, -0.65], ['mateus', 1.1, -0.6]];
// a estrada: onde está o jumentinho (centro) em cada instante
const xEstrada = t => SX - 2.6 + 0.3 * (t - 35.2);
// os mantos que a multidão joga: índice, x final, z final, rotação, instante, quem joga
const X10 = xEstrada(38.0) + 1.0;
const JOGA = [[0, X10 - 0.3, 0.05, 0.12, 38.88, 'povo3'], [1, X10 + 0.3, -0.1, -0.1, 39.1, 'povo2'], [2, X10 + 0.9, 0.1, 0.18, 39.3, 'povo1'], [3, X10 + 1.5, -0.05, -0.2, 39.5, 'mulher2'], [4, X10 + 2.1, 0.15, 0.3, 39.75, 'povo4']];
const MANTOS_FIXOS = [[5, SX - 1.75, 0.05, -0.15], [6, SX - 2.45, -0.1, 0.2], [7, SX + 2.0, 0.1, -0.1], [8, SX + 2.75, -0.05, 0.25], [9, SX + 3.5, 0.05, -0.2]];
const RAMOS_CHAO = [[0, SX - 0.2, 0.35, 0.5, 41.7], [1, SX + 0.6, -0.4, -0.4, 41.9], [2, SX + 1.5, 0.3, 0.3, 42.1], [3, SX + 2.4, -0.35, -0.6, 42.3], [4, SX + 1.0, 0.5, 1.2, 42.5], [5, SX - 1.0, -0.4, -0.9, 42.7], [6, SX + 3.2, 0.4, 0.8, 99], [7, SX + 4.1, -0.3, -0.3, 99], [8, SX - 1.8, 0.4, 0.6, 99], [9, SX + 2.0, 0.55, -1.0, 99]];
function chaoEstrada(t) {
  // mantos já jogados (e os que vão chegando) e ramos espalhados
  const depois = t >= 43.1;
  for (const [i, x, z, r, t0] of JOGA) if (t >= t0 + 0.55) mantoChao(i, x, z, r);
  if (t >= 40.4) for (const [i, x, z, r] of MANTOS_FIXOS) mantoChao(i, x, z, r);
  for (const [i, x, z, r, t0] of RAMOS_CHAO) if (t >= t0 + 0.45 || (depois && t0 > 90)) ramoChao(i, x, z, r);
}

// a multidão da estrada (posições relativas a um centro X0): fileira de trás no terraço, fileira do meio atrás da estrada, e as pontas da frente
const MULT = [
  ['povo6', -2.0, TZ, 1], ['velho', -0.95, TZ, 1], ['mulher4', 0.05, TZ, 1], ['moco', 1.05, TZ, 1], ['povo7', 2.05, TZ, 1],
  ['povo3', -1.5, -1.55, 0], ['povo2', -0.5, -1.6, 0], ['povo1', 0.5, -1.55, 0], ['mulher2', 1.5, -1.6, 0], ['povo4', 2.45, -1.5, 0],
  ['mulher3', -2.15, 1.75, 0], ['povo5', 2.15, 1.8, 0]];

// a aldeia: a jumenta e o jumentinho lado a lado, na mesma profundidade, amarrados ao poste
function vila(t, solta) {
  bicho(JUMENTA, VX - 0.85, -0.2, 0, t, { s: SJ, cab: 0.2 + 0.15 * Math.sin(t * 0.9) });
  bicho(POTRO, VX + 0.55, -0.2, 0, t, { s: SP, cab: 0.05 });
  if (!solta) corda(focinho(JUMENTA, VX - 0.85, -0.2, 0, SJ), V3(VX + 1.6, 1.05, -0.3));
  corda(focinho(POTRO, VX + 0.55, -0.2, 0, SP), solta ? V3(VX + 1.42, 0.95, 0.75) : V3(VX + 1.6, 1.0, -0.3));
}
// a palmeira baixa (~2,3 m) do plano do corte, e o ramo 3D preso na copa (pivô na base do ramo)
const PALMA = new THREE.Group(); scene.add(PALMA);
{
  const x = SX + 1.3 + 1.4, z = -1.9, h = 2.3;
  for (let i = 0; i < 5; i++) { const k = i / 5, m = new THREE.Mesh(cil(0.15, 0.19, h / 5 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')); m.position.set(x + Math.sin(k) * 0.12, h * k + h / 10, z); PALMA.add(m); contorno(m, 0.02); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.4; if (Math.cos(a) < -0.6 && Math.sin(a) > 0) continue;
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.6, 4), toon('#4f8a3a')); f.position.set(x + 0.12 + Math.cos(a) * 0.62, h + 0.05, z + Math.sin(a) * 0.62); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; PALMA.add(f); contorno(f, 0.025); }
}
const RAMO_P = new THREE.Group(); scene.add(RAMO_P);
{ const g = new THREE.PlaneGeometry(1.1, 0.43); g.translate(0.55, 0, 0); RAMO_P.add(new THREE.Mesh(g, toon('#ffffff', { map: RAMO_TX, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }))); }
// ponto do mundo → ponto do desenho do cartão (u, v)
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0; CORDAS.forEach(m => m.visible = false); _ci = 0;
  MANTOS.forEach(m => { m.visible = false; m.scale.set(1, 1, 1); }); RAMOS.forEach(m => m.visible = false); FOLHAS.forEach(m => m.visible = false); PALMA.visible = false; RAMO_P.visible = false;
  for (const a of [JUMENTA, POTRO]) a.G.visible = false;
  const fim = t >= 62.8;
  const L = fim ? ambiente(AMB.dia, AMB.ouro, ease(t, 63.0, 66.2)) : ambiente(AMB.dia);
  const chave = (t >= 8.4 && t < 9.6) || (t >= 29.9 && t < 31.5) || (t >= 55.0);
  const B = s => !chave && blinkAt(t, s);

  if (t < 5.8) {
    // ——— 1 · "quando chegaram perto de Jerusalém, lá em Betfagé, no Monte das Oliveiras": Jerusalém ao longe; a câmera desce até o grupo andando na estrada do monte ———
    const k = ease(t, 1.6, 5.7), gx = MX - 1.6 + 0.4 * t;
    camAt([lerp(MX + 1.5, gx + 0.7, k), lerp(5.2, 2.3, k), lerp(16, 8.6, k)], [lerp(MX + 3, gx + 0.7, k), lerp(4.6, 1.3, k), lerp(-60, 0, k)], 42);
    GRUPO.forEach(([kk, dx, z], i) => pessoa(kk, gx + dx, z, { e: kk === 'jesus' ? 'happy' : i % 2 ? 'happy' : 'neutral', blink: B(i), look: 0.7, ...SOLTO, ...passo(t, 6, i * 0.9) }, L));
  } else if (t < 10.5) {
    // ——— 2 · "Jesus vira pra dois discípulos e manda: vai ali na frente…": Jesus se vira para Pedro e João e aponta adiante, para a aldeia ———
    const gx = MX - 1.6 + 0.4 * 5.8;
    camMove(t, 5.8, 10.5, [gx + 0.42, 1.8, 7.2], [gx + 0.45, 1.75, 6.8], [gx + 0.42, 1.2, 0], [gx + 0.45, 1.2, 0], 42);
    const vira = t >= 6.0, aponta = t >= 8.64, olham = t >= 8.9;
    GRUPO.forEach(([kk, dx, z], i) => {
      if (kk === 'jesus') pessoa(kk, gx + dx, z, { e: talk(t, 7.76, 10.5) ? 'talk' : 'happy', blink: B(1), look: vira ? 0.8 : 0.3, ...(aponta ? { armL: 0.3, bendL: -0.3, armR: 1.55, bendR: -0.05 } : SOLTO) }, L);
      else if (kk === 'pedro' || kk === 'joao') pessoa(kk, gx + dx, z, { e: olham ? 'surprised' : 'focus', blink: false, look: olham ? 0.9 : -0.8, ...SOLTO }, L);
      else pessoa(kk, gx + dx, z, { e: 'neutral', blink: B(i + 3), look: 0.4, ...SOLTO }, L);
    });
  } else if (t < 13.8) {
    // ——— 3 · "…vão achar uma jumenta amarrada com um jumentinho, traz pra mim": na aldeia, os dois bichos amarrados ao poste, lado a lado (mãe maior, filhote menor) ———
    camMove(t, 10.5, 13.8, [VX - 0.05, 1.75, 8.4], [VX, 1.6, 7.6], [VX - 0.05, 0.95, -0.3], [VX, 0.9, -0.3], 42);
    vila(t, false);
  } else if (t < 17.0) {
    // ——— 4a · "e o mais doido? ele já deixa o roteiro pronto": Jesus explica, dedo erguido; Pedro e João atentos ———
    const gx = MX - 1.6 + 0.4 * 5.8;
    camMove(t, 13.8, 17.0, [gx + 0.8, 1.6, 5.6], [gx + 0.8, 1.6, 5.3], [gx + 0.8, 1.25, 0], [gx + 0.8, 1.25, 0], 42);
    const ex = t >= 15.04;
    pessoa('jesus', gx, 0.25, { e: talk(t, 15.04, 17.0) ? 'talk' : 'happy', blink: B(1), look: 0.7, armL: 0.3, bendL: -0.3, ...(ex ? { armR: 1.1, bendR: 1.6 } : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('pedro', gx + 0.85, 0.35, { e: t < 15.0 ? 'surprised' : 'focus', blink: false, look: -0.8, ...SOLTO }, L);
    pessoa('joao', gx + 1.6, 0.2, { e: t < 15.0 ? 'surprised' : 'focus', blink: B(3), look: -0.8, ...(t < 15.0 ? SOLTO : PEITO_E), armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 21.3) {
    // ——— 4b · "se alguém perguntar, fala que o Senhor precisa, e a pessoa vai liberar": mãos abertas → mão no peito → abre as mãos; os dois assentem ———
    const gx = MX - 1.6 + 0.4 * 5.8;
    camMove(t, 17.0, 21.3, [gx + 0.48, 1.6, 4.2], [gx + 0.48, 1.6, 3.9], [gx + 0.5, 1.3, 0], [gx + 0.5, 1.3, 0], 42);
    const fase = t < 18.28 ? 0 : t < 19.88 ? 1 : 2;
    const pj = fase === 0 ? { armL: 0.3, bendL: -0.3, armR: 0.95, bendR: -1.0 } : fase === 1 ? { ...PEITO, armL: 0.3, bendL: -0.3 } : ABRE;
    pessoa('jesus', gx, 0.25, { e: talk(t, 17.07, 20.9) ? 'talk' : 'happy', blink: B(1), look: 0.7, ...pj }, L);
    const as = t >= 20.48 ? Math.max(0, Math.sin((t - 20.48) * 8)) * 9 : 0;
    pessoa('pedro', gx + 0.95, 0.35, { e: t >= 20.48 ? 'happy' : 'focus', blink: B(2), look: -0.8, ...SOLTO, aceno: as }, L);
  } else if (t < 24.2) {
    // ——— 5 · "eles vão, acontece exatamente isso": na aldeia, o dono sai à porta e pergunta; Pedro responde com a mão no peito; o dono sorri e libera; João desamarra ———
    camAt([VX + 0.45, 1.7, 9.4], [VX + 0.45, 1.3, -0.5], 42);
    const k = ease(t, 21.3, 22.1), anda = t < 22.1;
    vila(t, t >= 23.0);
    pessoa('pedro', lerp(VX + 2.1, VX + 1.85, k), 1.4, { e: talk(t, 22.28, 23.4) ? 'talk' : 'happy', blink: B(1), look: -0.8, ...(t >= 22.28 ? { ...PEITO, armL: 0.3, bendL: -0.3 } : SOLTO), ...(anda ? passo(t, 7) : {}) }, L);
    pessoa('joao', lerp(VX + 1.55, VX + 1.3, k), 0.6, { e: 'happy', blink: B(2), look: t > 22.6 ? 0.5 : -0.6, ...(t >= 22.6 ? { armL: 0.3, bendL: -0.3, armR: 1.2, bendR: -0.6 } : SOLTO), ...(anda ? passo(t, 7, 1) : {}) }, L);
    const libera = t >= 22.88;
    pessoa('dono', VX - 1.5, -1.75, { e: libera ? 'happy' : 'confuso', blink: B(3), look: 0.8, ...(libera ? { armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.25 } : ABRE), aceno: libera ? Math.max(0, Math.sin((t - 22.88) * 8)) * 8 : 0 }, L);
  } else if (t < 28.2) {
    // ——— 6 · "e voltam com os bichinhos, como se fosse a coisa mais normal do mundo": Pedro e João puxam os dois pela corda, tranquilos; Jesus espera sorrindo ———
    const xp = MX - 3.2 + 0.35 * (t - 24.2), xj = MX - 3.9 + 0.35 * (t - 24.2);
    const ccx = lerp(MX - 2.6, MX - 0.4, ease(t, 24.2, 28.2));
    camAt([ccx, 1.7, 9.0], [ccx, 1.3, -0.3], 42);
    bicho(JUMENTA, xj, -0.85, 0, t, { s: SJ, walk: t * 6, cab: 0.15 });
    bicho(POTRO, xp, 0.35, 0, t, { s: SP, walk: t * 6 + 1, cab: 0.1 });
    const hx = 214 + Math.sin(-1.25) * 120 + Math.sin(-1.35) * 120, hy = 455 + Math.cos(1.25) * 120 + Math.cos(1.35) * 120;
    pessoa('joao', xp + 1.3, 0.45, { e: talk(t, 25.0, 26.5) ? 'talk' : 'happy', blink: B(2), look: -0.3, armL: 1.25, bendL: -0.1, armR: 0.3, bendR: -0.3, ...passo(t, 6, 1) }, L);
    pessoa('pedro', xj + 1.75, -0.35, { e: 'happy', blink: B(1), look: 0.4, armL: 1.25, bendL: -0.1, armR: 0.3, bendR: -0.3, ...passo(t, 6, 2) }, L);
    corda(doCartao('joao', hx, hy), focinho(POTRO, xp, 0.35, 0, SP));
    corda(doCartao('pedro', hx, hy), focinho(JUMENTA, xj, -0.85, 0, SJ));
    const abre = t >= 27.0;
    pessoa('jesus', MX + 0.6, 0.25, { e: 'happy', blink: B(3), look: -0.8, ...(abre ? ABRE : MAOS) }, L);
    pessoa('andre', MX + 1.0, -0.6, { e: 'happy', blink: B(4), look: -0.8, ...SOLTO }, L);
  } else if (t < 29.9) {
    // ——— 7 · "aí colocam os mantos em cima": André e Tiago, atrás do jumentinho, estendem os mantos no lombo; Jesus olha ———
    camAt([MX + 0.85, 1.7, 6.8], [MX + 0.85, 1.0, -0.2], 42);
    const t1 = 28.75, t2 = 29.3;
    bicho(POTRO, MX + 0.3, 0, 0, t, { s: SP, cab: 0.05, mantas: t >= t2 ? 2 : t >= t1 ? 1 : 0 });
    const pose = (t0, cor) => {
      const k = ease(t, t0 - 0.5, t0);   // as mãos descem por cima do lombo
      return t < t0 ? { ...ik(-1, 200, lerp(440, 500, k)), ...ik(1, 400, lerp(440, 500, k)), pano: cor, panoQueda: 70 } : { ...ik(-1, 225, 520), ...ik(1, 375, 520) };
    };
    pessoa('andre', MX - 0.1, -0.6, { e: 'happy', blink: B(1), look: 0.4, ...pose(t1, '#c0402a') }, L);
    pessoa('tiago', MX + 0.55, -0.6, { e: 'happy', blink: B(2), look: -0.3, ...pose(t2, '#2a6ab0') }, L);
    pessoa('jesus', MX + 1.75, 0.6, { e: 'happy', blink: B(3), look: -0.8, ...MAOS }, L);
  } else if (t < 30.9) {
    // ——— 7b · "Jesus monta": André, inclinado, faz degrau com as mãos junto ao pé de Jesus; Tiago o segura pelo cotovelo; Jesus pisa no degrau e salta em arco até ficar sentado no lombo ———
    camAt([MX + 1.0, 1.6, 6.4], [MX + 1.0, 1.1, -0.1], 42);
    bicho(POTRO, MX + 0.3, 0, 0, t, { s: SP, cab: 0.05, mantas: 2 });
    const k = clamp((t - 30.3) / 0.55), pisa = ease(t, 30.0, 30.3);
    const sent = k >= 0.7;
    const jx = lerp(MX + 0.85, MX + 0.3, sm(k)), jz = lerp(0.42, 0.4, k);
    const jy = sent ? 0.6 * SP : 0.15 * pisa * (1 - k) + 0.5 * Math.sin(Math.PI * k);
    const pj = sent ? { sentado: true, semSombra: true, armL: 0.45, bendL: -1.3, armR: 0.45, bendR: -1.3 } : { armL: 0.9, bendL: -0.5, armR: 0.9, bendR: -0.5, semSombra: k > 0.05 };
    pessoa('jesus', jx, jz, { e: 'happy', blink: false, look: 0.2, ...pj }, L, jy);
    cards.jesus.m.rotation.set(0, yawDe(cards.jesus.m), 0);
    // André em pé, inclinado, mãos em degrau na altura do pé de Jesus
    pessoa('andre', MX + 1.45, 0.5, { e: 'focus', blink: false, look: -0.7, lean: -12, ajoelhado: true, ...ik(-1, 60, 700), ...ik(1, 150, 700) }, L);
    // Tiago, do outro lado, com a mão no cotovelo de Jesus
    cards.tiago.m.position.set(MX + 2.0, 0, 0.1); cards.tiago.m.rotation.set(0, yawDe(cards.tiago.m), 0);
    const cot = doCartao('jesus', sent ? 470 : 480, sent ? 545 : 530), [u, v] = paraCartao('tiago', cot);
    pessoa('tiago', MX + 2.0, 0.1, { e: 'happy', blink: false, look: -0.7, ...ik(-1, u, v), armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 33.0) {
    // ——— 8a · "e começa a entrar na cidade": já montado no jumentinho com os mantos; começa a andar; os discípulos atrás ———
    const anda = t >= 31.5, xb = MX + 0.3 + (anda ? 0.32 * (t - 31.5) : 0);
    camAt([MX + 0.5, 2.0, 7.6], [MX + 0.5, 1.15, -0.4], 42);
    const assenta = 0.05 * (1 - ease(t, 30.9, 31.2));
    montado(t, xb, 0, 0, L, anda, { e: 'happy', look: 0.4, bob: -assenta });
    pessoa('pedro', xb + 1.3, 0.15, { e: 'happy', blink: B(1), look: -0.7, ...SOLTO, ...(anda ? passo(t, 6, 1) : {}) }, L);
    [['joao', -0.9, -0.75], ['andre', 0.0, -0.85], ['tiago', 0.9, -0.8]].forEach(([k, dx, z], i) =>
      pessoa(k, xb + dx, z, { e: 'happy', blink: B(i + 2), look: 0.5, ...SOLTO, ...(anda ? passo(t, 6, i) : {}) }, L));
  } else if (t < 35.2) {
    // ——— 8b · "daquele jeito simples, sem pompa": de perto, Jesus no jumentinho, manso, sorrindo; a cidade lá no fundo ———
    const xb = MX + 0.3 + 0.32 * (t - 31.5);
    camAt([xb + 0.15, 1.5, 3.7], [xb + 0.05, 1.25, -0.3], 42);
    montado(t, xb, 0, 0, L, true, { e: t < 34.12 ? 'happy' : 'calmo', look: 0.2 });
  } else if (t < 37.0) {
    // ——— 9a · "do nada, vira um caos lindo": na estrada, o povo vem correndo na diagonal, de braços para cima; Jesus chega no jumentinho ———
    const xb = xEstrada(t), X0 = SX - 1.2;
    camAt([X0, 4.3, 13.0], [X0, 1.5, -1.0], 42);
    montado(t, xb, 0, 0, L, true, { e: 'happy', look: 0.3 });
    pessoa('pedro', xb - 1.35, -0.55, { e: 'happy', blink: B(1), look: 0.5, ...SOLTO, ...passo(t, 6) }, L);
    const corre = ease(t, 35.3, 36.9);
    MULT.slice(0, 10).forEach(([k, dx, z, terr], i) => {
      const lado = dx < 0 ? -1 : 1, anda = corre > 0.02 && corre < 0.98;
      const ox = terr ? lado * 1.5 * (1 - corre) : lado * 1.2 * (1 - corre), oz = terr ? 0 : 1.0 * (1 - corre);   // o povo corre 1,5 m na diagonal até a beira da estrada
      const alegre = t >= 36.56;
      pessoa(k, X0 + dx * (terr ? 0.85 : 1) + ox, z + oz, { e: alegre ? 'festa' : 'surprised', blink: false, look: -lado * 0.6, ...(alegre ? (i % 2 ? ACENA(t, i) : ABRE) : SOLTO), ...(anda ? passo(t, 9, i) : {}), lean: anda ? -lado * 5 : 0 }, L, terr ? TH : 0);
    });
  } else if (t < 38.0) {
    // ——— 9b · o povo em festa em volta: Jesus em plano médio, sorrindo, no jumentinho; atrás, braços erguidos ———
    const xb = xEstrada(t);
    camAt([xb + 0.2, 1.7, 4.8], [xb + 0.1, 1.35, -0.6], 42);
    montado(t, xb, 0, 0, L, true, { e: 'happy', look: 0.3 });
    [['povo2', -0.75, -1.55], ['povo1', 0.4, -1.6], ['mulher2', 1.2, -1.55]].forEach(([k, dx, z], i) => pessoa(k, xb + dx, z, { e: 'festa', blink: false, look: dx < 0 ? 0.5 : -0.5, ...(i % 2 ? ACENA(t, i) : ABRE) }, L));
  } else if (t < 40.4) {
    // ——— 10 · "uma multidão jogando mantos no chão": cada um tira o manto e joga na estrada, na frente do jumentinho ———
    const xb = xEstrada(t), X0 = X10;
    camAt([X0, 4.4, 11.4], [X0, 1.1, -1.0], 42);
    montado(t, xb, 0, 0, L, true, { e: 'happy', look: 0.4 });
    chaoEstrada(t);
    const quem = Object.fromEntries(JOGA.map(j => [j[5], j]));
    MULT.slice(0, 10).forEach(([k, dx, z, terr], i) => {
      const x = X0 + dx, j = quem[k];
      if (j) {
        const [mi, mx, mz, mr, t0] = j, joga = t >= t0 - 0.25;
        pessoa(k, x, z, { e: 'festa', blink: false, look: 0, ...(joga ? { armL: 1.0, bendL: -0.4, armR: 1.0, bendR: -0.4, lean: 4 } : { ...SEGURA, pano: MANTO_CORES[mi][0], panoQueda: 130 }) }, L, terr ? TH : 0);
        if (t >= t0 - 0.25 && t < t0 + 0.55) mantoVoa(mi, V3(x, 0.8, z + 0.3), V3(mx, 0.056, mz), ease(t, t0 - 0.25, t0 + 0.55), mr, t);
      } else pessoa(k, x, z, { e: 'festa', blink: false, look: dx < 0 ? 0.6 : -0.6, ...(i % 2 ? ACENA(t, i) : ABRE) }, L, terr ? TH : 0);
    });
  } else if (t < 41.6) {
    // ——— 11a · "gente cortando ramos": junto a uma palmeira baixa, um homem segura um ramo preso na copa, puxa (o ramo dobra) e ele se solta com um tranco ———
    const X0 = SX + 1.3;
    camAt([X0 + 1.2, 2.0, 5.2], [X0 + 1.2, 1.5, -1.6], 42);
    chaoEstrada(t);
    PALMA.visible = true;
    const PV = V3(X0 + 1.4, 2.28, -1.55);      // onde o ramo se prende, na frente da copa
    const solto = t >= 41.05, dobra = ease(t, 40.7, 41.0) * 20;
    const ang = (60 + dobra) * Math.PI / 180, preso = PV.clone().add(V3(-Math.cos(ang) * 0.93, -Math.sin(ang) * 0.93, 0));
    pessoa('povo6', X0 + 1.4 - Math.cos(60 * Math.PI / 180) * 0.93 - 0.3, -1.4, { e: 'focus', blink: false, look: 0.6, armL: 0.3, bendL: -0.3 }, L);
    cam.updateMatrixWorld(); cards.povo6.m.rotation.set(0, yawDe(cards.povo6.m), 0);
    if (!solto) {
      RAMO_P.visible = true; RAMO_P.position.copy(PV); RAMO_P.rotation.set(0, 0, Math.PI + ang);
      const [u, v] = paraCartao('povo6', preso);
      pessoa('povo6', cards.povo6.m.position.x, -1.4, { e: 'focus', blink: false, look: 0.7, lean: -3 * ease(t, 40.7, 41.0), armL: 0.3, bendL: -0.3, ...ik(1, u, v) }, L);
    } else {
      const tr = ease(t, 41.05, 41.2) * (1 - ease(t, 41.2, 41.45));   // o tranco: o corpo vai para trás e volta
      const ergue = ease(t, 41.2, 41.5);
      pessoa('povo6', cards.povo6.m.position.x, -1.4, { e: ergue > 0.5 ? 'festa' : 'surprised', blink: false, look: 0.6, lean: -9 * tr, armL: 0.3, bendL: -0.3, armR: lerp(1.6, 2.4, ergue), bendR: lerp(0.4, 0.25, ergue), ramoR: lerp(2.3, 0.4, ergue) }, L);
      // duas ou três folhinhas caindo da copa
      [0, 1, 2].forEach(i => { const m = FOLHAS[i], k = clamp((t - 41.05 - i * 0.08) / 0.9); if (k <= 0 || k >= 1) return; m.visible = true;
        m.position.set(PV.x - 0.2 + i * 0.2 + Math.sin(k * 6 + i) * 0.15, PV.y - k * 1.9, PV.z + 0.15); encara(m); m.rotateZ(k * 5 + i); m.scale.setScalar(0.22); });
    }
    pessoa('kid1', X0 + 0.15, 0.4, { e: 'festa', blink: false, look: 0.6, ...ABANA(t, 3) }, L, Math.abs(Math.sin(t * 5)) * 0.08, 0.62);
  } else if (t < 43.1) {
    // ——— 11b · "e espalhando pelo caminho": duas pessoas deitam ramos na estrada; o homem abana o ramo que cortou ———
    const X0 = SX + 1.3;
    camAt([X0, 2.6, 7.4], [X0, 1.3, -1.2], 42);
    chaoEstrada(t);
    pessoa('povo6', X0 + 1.1, -1.4, { e: 'festa', blink: false, look: -0.5, ...ABANA(t, 6) }, L);
    [['mulher3', -0.85, -1.2, 1, 41.7], ['povo5', 0.15, -1.25, 2, 41.9], ['povo1', -1.6, -1.3, 0, 0]].forEach(([k, dx, z, ri, t0], i) => {
      if (k === 'povo1') { pessoa(k, X0 + dx, z, { e: 'festa', blink: false, look: 0.5, ...ABANA(t, i) }, L); return; }
      const solta = t >= t0;
      const [, rx, rz, rr] = RAMOS_CHAO[ri];
      pessoa(k, X0 + dx, z, { e: 'festa', blink: false, look: 0.3, lean: solta ? 7 : 3, ...(solta ? { armL: 0.7, bendL: -0.2, armR: 0.9, bendR: -0.2 } : { armL: 0.3, bendL: -0.3, armR: 0.9, bendR: -0.2, ramoR: 1.9 }) }, L);
      if (t >= t0 && t < t0 + 0.45) ramoVoa(ri, V3(X0 + dx + 0.5, 0.9, z + 0.15), V3(rx, 0.075, rz), ease(t, t0, t0 + 0.45), rr);
    });
    pessoa('kid1', X0 - 0.5, 1.2, { e: 'festa', blink: false, look: 0.4, ...ABANA(t, 3) }, L, Math.abs(Math.sin(t * 5)) * 0.08, 0.62);
  } else if (t < 45.8) {
    // ——— 12 · "e todo mundo gritando: Hosana!": a multidão inteira abana ramos e grita de alegria; Jesus passa sobre os mantos ———
    const xb = xEstrada(t), X0 = xb + 0.4;
    camMove(t, 43.1, 45.8, [X0, 4.6, 12.2], [X0, 4.2, 11.4], [X0, 1.15, -1.0], [X0, 1.2, -1.0], 42);
    chaoEstrada(t);
    montado(t, xb, 0, 0, L, true, { e: 'happy', look: 0.2, ...ACENA(t, 0), armL: 0.45, bendL: -1.3 });
    pessoa('pedro', xb - 1.3, -0.6, { e: 'happy', blink: false, look: 0.5, ...SOLTO, ...passo(t, 6) }, L);
    MULT.slice(0, 10).forEach(([k, dx, z, terr], i) => {
      const grita = t >= 44.64 - 0.15 * (i % 3);
      pessoa(k, X0 + dx, z, { e: grita ? 'festa' : 'happy', blink: false, look: dx < 0 ? 0.5 : -0.5, ...ABANA(t, i, i % 3 === 2 ? -1 : 1), ...(i % 3 === 2 ? { armR: 0.3, bendR: -0.3 } : { armL: 0.3, bendL: -0.3 }) }, L, terr ? TH : 0);
    });
    KIDS.forEach((k, i) => pessoa(k, X0 + [-1.3, 0.9, 1.6][i], [1.5, 1.35, 1.2][i], { e: 'festa', blink: false, look: [0.5, -0.4, -0.6][i], ...ABANA(t, i + 5, i === 1 ? -1 : 1) }, L, Math.abs(Math.sin(t * 5 + i * 1.3)) * 0.12, 0.62));
  } else if (t < 47.5) {
    // ——— 13 · "bendito o que vem!": de perto, as crianças pulam com ramos e gritam; Jesus passando ao lado ———
    const xb = xEstrada(t);
    camAt([xb - 0.2, 1.35, 4.8], [xb - 0.2, 1.05, -0.2], 42);
    chaoEstrada(t);
    montado(t, xb + 0.2, -0.5, 0, L, true, { e: 'happy', look: -0.5, ...ACENA(t, 0), armL: 0.45, bendL: -1.3 });
    pessoa('kid1', xb - 0.95, 0.9, { e: 'festa', blink: false, look: 0.6, ...ABANA(t, 1) }, L, Math.abs(Math.sin(t * 5)) * 0.14, 0.62);
    pessoa('kid2', xb - 0.4, 1.0, { e: 'festa', blink: false, look: 0.6, ...ABANA(t, 2, -1), ...ACENA(t, 3) }, L, Math.abs(Math.sin(t * 5 + 1.4)) * 0.14, 0.62);
    pessoa('mulher2', xb - 1.0, -0.1, { e: 'festa', blink: false, look: 0.6, ...ABANA(t, 4), armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 49.1) {
    // ——— 14 · "quando ele pisa em Jerusalém": de dentro da cidade, Jesus passa pela porta da muralha; o povo atrás, com ramos ———
    const k = clamp((t - 47.5) / 1.6), bz = lerp(GZ - 1.6, GZ + 0.9, k), bx = CX - 0.5;
    camAt([CX + 2.3, 1.8, GZ + 5.2], [CX - 0.5, 1.5, GZ - 0.2], 44);
    montado(t, bx, bz, -Math.PI / 2, L, true, { e: 'happy', look: 0.3 });
    pessoa('pedro', bx + 0.75, bz - 1.4, { e: 'happy', blink: false, look: 0.6, ...SOLTO, ...passo(t, 6) }, L);
    pessoa('povo2', bx - 0.5, bz - 2.6, { e: 'festa', blink: false, look: 0.5, ...ABANA(t, 1) }, L);
    pessoa('povo4', bx + 0.4, bz - 3.0, { e: 'festa', blink: false, look: 0.5, ...ABANA(t, 2, -1) }, L);
  } else if (t < 50.2) {
    // ——— 15a · "a cidade inteira fica agitada": de perto, gente no telhado aponta e se espanta ———
    camAt([CX + 1.6, 4.0, -0.4], [CX - 4.4, 3.95, -0.4], 42);
    pessoa('cid1', CX - 4.0, -1.15, { e: 'surprised', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, armR: 1.75, bendR: -0.05 }, L, TETO.e[1]);
    pessoa('cid2', CX - 3.6, 0.3, { e: 'surprised', blink: false, look: 0.7, ...ik(-1, 240, 380), ...ik(1, 360, 380) }, L, TETO.e[1]);
    pessoa('cid4', CX - 5.1, -0.45, { e: 'surprised', blink: false, look: 0.8, armL: 1.9, bendL: 0.1, armR: 0.5, bendR: -0.6 }, L, TETO.e[1]);
  } else if (t < 51.3) {
    // ——— 15b · a praça: Jesus entra no jumentinho; gente corre para ver, aponta, põe a mão no rosto ———
    camAt([CX - 0.45, 2.3, 4.0], [CX - 0.5, 1.3, -4.2], 42);
    montado(t, CX - 0.6, GZ + 1.6 + 0.2 * (t - 50.2), -0.35, L, true, { e: 'happy', look: 0.2 });
    const P = [['cid5', -1.6, -3.4, 'surpresa'], ['mulher4', -1.4, -2.3, 'corre'], ['cid6', 1.1, -3.4, 'aponta'], ['moco', 0.95, -2.2, 'corre']];
    P.forEach(([k, dx, z, a], i) => {
      const dir = dx < -0.6 ? 1 : -1, x = CX + dx + (a === 'corre' ? dir * 0.25 * ease(t, 50.2, 51.2) : 0), anda = a === 'corre' && t < 51.2;
      const br = a === 'aponta' ? (dir > 0 ? { armL: 0.3, bendL: -0.3, armR: 1.4, bendR: -0.05 } : { armR: 0.3, bendR: -0.3, armL: 2.2, bendL: 0.1 }) : a === 'surpresa' ? { ...ik(-1, 240, 380), ...ik(1, 360, 380) } : { armL: 0.7, bendL: -0.6, armR: 0.7, bendR: -0.6 };
      pessoa(k, x, z, { e: 'surprised', blink: false, look: dir * 0.7, ...br, ...(anda ? passo(t, 9, i) : {}) }, L);
    });
  } else if (t < 53.0) {
    // ——— 16 · "tipo: quem é esse?": um homem da cidade, intrigado, mãos abertas; a mulher ao lado aponta Jesus, que passa no jumentinho ———
    camAt([CX - 0.85, 1.6, 5.1], [CX - 0.65, 1.25, -1.0], 42);
    montado(t, CX + 0.8, -2.3 + 0.25 * (t - 51.3), -0.35, L, true, { e: 'happy', look: -0.3 });
    pessoa('cid1', CX - 1.3, 1.2, { e: talk(t, 51.84, 52.6) ? 'talk' : 'confuso', blink: false, look: 0.8, ...ABRE, nega: Math.sin(t * 3) * 3 }, L);
    pessoa('cid2', CX - 0.8, 0.85, { e: 'confuso', blink: false, look: 0.9, armL: 0.3, bendL: -0.3, armR: 1.0, bendR: -0.1 }, L);
  } else if (t < 55.0) {
    // ——— 17 · "e a galera responde na lata": uma mulher do povo, com o ramo, responde feliz e mostra Jesus com a mão aberta ———
    camAt([CX - 0.55, 1.6, 5.2], [CX - 0.3, 1.25, -1.0], 42);
    montado(t, CX + 0.8, -2.3 + 0.25 * (t - 51.3), -0.35, L, true, { e: 'happy', look: -0.3 });
    pessoa('cid1', CX - 1.1, 1.2, { e: t >= 54.24 ? 'surprised' : 'confuso', blink: false, look: 0.8, ...SOLTO }, L);
    pessoa('mulher2', CX - 0.5, 0.9, { e: 'festa', blink: false, look: -0.6, armL: 2.4, bendL: 0.25, ramoL: 0.3, armR: 0.85, bendR: -0.15, aceno: talk(t, 53.2, 55.0) ? 4 : 0 }, L);
  } else if (t < 58.5) {
    // ——— 18 · "é Jesus, o profeta de Nazaré da Galileia": Jesus no jumentinho, de perto, sorrindo e acenando; ramos ao redor ———
    const xb = CX - 0.2 + 0.22 * (t - 55.0);
    camAt([xb + 0.1, 1.6, 4.1], [xb + 0.05, 1.4, -0.6], 42);
    montado(t, xb, -0.6, 0, L, true, { e: 'happy', look: 0, ...(t >= 56.04 ? ACENA(t, 0) : { armR: 0.45, bendR: -1.3 }) });
    pessoa('povo2', xb - 1.05, -1.6, { e: 'festa', blink: false, look: 0.5, ...ABANA(t, 1) }, L);
    pessoa('povo3', xb + 1.15, -1.7, { e: 'festa', blink: false, look: -0.5, ...ABANA(t, 2, -1) }, L);
  } else if (t < 62.8) {
    // ——— 19 · "aquela sensação estranha e forte de ver alguém chegando humilde": de lado, devagar, o jumentinho pequeno; a gente da cidade olha quieta, mão no peito ———
    const xb = CX - 1.8 + 0.25 * (t - 58.5);
    camMove(t, 58.5, 62.8, [xb + 0.4, 1.35, 6.2], [xb + 0.4, 1.4, 5.6], [xb + 0.4, 1.15, -0.5], [xb + 0.4, 1.2, -0.5], 42);
    montado(t, xb, 0, 0, L, true, { e: 'calmo', look: 0 });
    [['cid1', -1.4, -1.3], ['cid2', -0.5, -1.45], ['cid3', 0.5, -1.4], ['cid5', 1.4, -1.35]].forEach(([k, dx, z], i) => {
      const peito = t >= 59.68 + i * 0.25;
      pessoa(k, xb + 0.4 + dx, z, { e: peito ? 'focus' : 'surprised', blink: B(i + 5), look: dx < 0 ? 0.4 : -0.4, ...(peito ? (i % 2 ? AMBAS_PEITO : { ...PEITO, armL: 0.3, bendL: -0.3 }) : SOLTO) }, L);
    });
  } else {
    // ——— 20 · "mas mexendo com todo mundo por dentro, como se o ar tivesse mudado": todos param, mão no peito, sorrindo; a luz fica dourada e folhas leves passam no ar ———
    const xb = CX - 0.15 + 0.12 * (t - 62.8);
    camMove(t, 62.8, DUR, [CX, 3.1, 10.5], [CX, 3.5, 11.0], [CX, 1.35, -1.0], [CX, 1.5, -1.2], 42);
    montado(t, xb, -0.4, 0, L, t < 64.5, { e: t >= 64.0 ? 'happy' : 'calmo', look: 0 });
    folhas(t, CX, 0, ease(t, 65.3, 66.3), 62.8);
    const P = [['cid1', -1.6, 0.9], ['cid2', -0.85, 1.2], ['cid3', 1.6, 1.0], ['cid5', 0.85, 1.3], ['pedro', -1.35, -1.5], ['joao', 1.45, -1.55], ['povo2', -1.75, -0.4], ['mulher2', 1.75, -0.5], ['cid4', -0.55, -2.4], ['cid6', 0.55, -2.4], ['velho', 1.5, -2.6], ['moco', -1.5, -2.6]];
    P.forEach(([k, dx, z], i) => {
      const peito = t >= 63.04 + (i % 4) * 0.2, sorri = t >= 64.48 + (i % 3) * 0.15;
      pessoa(k, CX + dx, z, { e: sorri ? 'happy' : 'calmo', blink: false, look: dx < 0 ? 0.4 : -0.4, ...(peito ? (i % 2 ? AMBAS_PEITO : { ...PEITO, armL: 0.3, bendL: -0.3 }) : SOLTO) }, L);
    });
    glow(xb, 1.8, -0.6, 2.6, 0.22 * ease(t, 65.4, 66.6));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
